import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import {
  FESTIVAL_MORALE_REQ,
  FESTIVAL_WATER_REQ,
  HARVEST_GOAL_PER_YEAR,
  OFFERING_WATER_COST,
  TOOL_HINTS,
} from './constants';
import type { AngkorAudio } from './audio';
import type { AngkorSimulation } from './simulation';
import type { GameStateSnapshot, SaveRecord, ToolId } from './types';

const SAVE_KEY = 'angkor_records_v1';
const DEFAULT_RECORD: SaveRecord = {
  schemaVersion: 1,
  bestPopulation: 180,
  bestHarvests: 0,
  bestYear: 1,
};

export class HudController {
  private sim: AngkorSimulation;
  private audio: AngkorAudio;
  private onStartCb: () => void;
  private onRestartCb: () => void;

  private hudRoot = document.getElementById('hud-root')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private helpOverlay = document.getElementById('help-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;

  private statHarvests = document.getElementById('stat-harvests')!;
  private statPop = document.getElementById('stat-pop')!;
  private statWater = document.getElementById('stat-water')!;
  private statMorale = document.getElementById('stat-morale')!;
  private statStone = document.getElementById('stat-stone')!;

  private seasonName = document.getElementById('season-name')!;
  private yearLabel = document.getElementById('year-label')!;
  private seasonFill = document.getElementById('season-fill')!;

  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private btnOffering = document.getElementById('btn-offering') as HTMLButtonElement;
  private btnFestival = document.getElementById('btn-festival') as HTMLButtonElement;
  private hintPill = document.getElementById('hint-pill')!;
  private eventBanner = document.getElementById('event-banner')!;

  private titleBest = document.getElementById('title-best')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnHelpClose = document.getElementById('btn-help-close') as HTMLButtonElement;

  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endStats = document.getElementById('end-stats')!;
  private btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;
  private btnEndRestart = document.getElementById('btn-end-restart') as HTMLButtonElement;

  private toolButtons: HTMLButtonElement[] = [];
  private bannerTimeout: number | null = null;
  private record: SaveRecord = { ...DEFAULT_RECORD };
  private unsubscribeAutoSave: (() => void) | null = null;

  constructor(
    sim: AngkorSimulation,
    audio: AngkorAudio,
    onStart: () => void,
    onRestart: () => void
  ) {
    this.sim = sim;
    this.audio = audio;
    this.onStartCb = onStart;
    this.onRestartCb = onRestart;

    this.toolButtons = Array.from(
      document.querySelectorAll<HTMLButtonElement>('#build-toolbar .tool-btn')
    );

    this.bindEvents();
    this.initStorage();
  }

  private async initStorage(): Promise<void> {
    try {
      const loaded = await loadState<SaveRecord>(SAVE_KEY, DEFAULT_RECORD);
      if (loaded && typeof loaded === 'object') {
        this.record = {
          schemaVersion: 1,
          bestPopulation: Number.isFinite(loaded.bestPopulation) ? loaded.bestPopulation : 180,
          bestHarvests: Number.isFinite(loaded.bestHarvests) ? loaded.bestHarvests : 0,
          bestYear: Number.isFinite(loaded.bestYear) ? loaded.bestYear : 1,
        };
      }
      this.renderBestRecord();
      this.unsubscribeAutoSave = registerAutoSave(
        () => ({ [SAVE_KEY]: this.buildCurrentRecord() }),
        { intervalMs: 12000 }
      );
    } catch {
      // ignore storage failure
    }
  }

  private buildCurrentRecord(): SaveRecord {
    const snap = this.sim.getSnapshot();
    this.record.bestPopulation = Math.max(this.record.bestPopulation, snap.population);
    this.record.bestHarvests = Math.max(this.record.bestHarvests, snap.totalHarvests);
    this.record.bestYear = Math.max(this.record.bestYear, snap.year);
    return { ...this.record };
  }

  public persistRecord(): void {
    const rec = this.buildCurrentRecord();
    saveState(SAVE_KEY, rec).catch(() => {});
    this.renderBestRecord();
  }

  private renderBestRecord(): void {
    if (this.record.bestHarvests > 0 || this.record.bestPopulation > 180) {
      this.titleBest.textContent = `Royal Record: ${this.record.bestPopulation} Population · ${this.record.bestHarvests} Harvests · Year ${this.record.bestYear}`;
    } else {
      this.titleBest.textContent = '';
    }
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.playSfx('click', 0.65);
      this.onStartCb();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.sim.paused = !this.sim.paused;
      this.audio.playSfx('click', 0.55);
      this.sync(this.sim.getSnapshot());
    });

    this.btnSpeed.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.sim.speed = this.sim.speed === 1 ? 2 : 1;
      this.audio.playSfx('click', 0.55);
      this.sync(this.sim.getSnapshot());
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.toggleMute();
      this.sync(this.sim.getSnapshot());
    });

    this.btnHelp.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.playSfx('click', 0.55);
      this.helpOverlay.classList.remove('hud-hidden');
    });

    this.btnHelpClose.addEventListener('click', () => {
      this.audio.playSfx('click', 0.55);
      this.helpOverlay.classList.add('hud-hidden');
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.playSfx('click', 0.65);
      this.onRestartCb();
    });

    this.btnContinue.addEventListener('click', () => {
      this.audio.playSfx('click', 0.6);
      this.endOverlay.classList.add('hud-hidden');
      this.sim.paused = false;
    });

    this.btnEndRestart.addEventListener('click', () => {
      this.audio.playSfx('click', 0.65);
      this.endOverlay.classList.add('hud-hidden');
      this.onRestartCb();
    });

    for (const btn of this.toolButtons) {
      btn.addEventListener('click', () => {
        this.audio.unlockAndStart();
        const tool = btn.dataset.tool as ToolId;
        if (tool) {
          this.selectTool(tool);
          this.audio.playSfx('click', 0.55);
        }
      });
    }

    this.btnOffering.addEventListener('click', () => {
      this.audio.unlockAndStart();
      if (this.sim.triggerOffering()) {
        this.audio.playSfx('offering', 0.85, 0.02);
        this.sync(this.sim.getSnapshot());
      }
    });

    this.btnFestival.addEventListener('click', () => {
      this.audio.unlockAndStart();
      if (this.sim.triggerFestival()) {
        this.audio.playSfx('festival', 0.9, 0.02);
        this.sync(this.sim.getSnapshot());
      }
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') return;
      if (e.key === '1') this.selectTool('canal');
      else if (e.key === '2') this.selectTool('baray');
      else if (e.key === '3') this.selectTool('sluice');
      else if (e.key === '4') this.selectTool('dredge');
      else if (e.key === '5') this.selectTool('demolish');
      else if (e.key === 'q' || e.key === 'Q') {
        if (this.sim.triggerOffering()) this.audio.playSfx('offering', 0.85, 0.02);
      } else if (e.key === 'e' || e.key === 'E') {
        if (this.sim.triggerFestival()) this.audio.playSfx('festival', 0.9, 0.02);
      } else if (e.key === ' ') {
        e.preventDefault();
        this.sim.paused = !this.sim.paused;
        this.sync(this.sim.getSnapshot());
      } else if (e.key === 'Escape') {
        this.helpOverlay.classList.add('hud-hidden');
      }
    });
  }

  public selectTool(tool: ToolId): void {
    this.sim.selectedTool = tool;
    for (const btn of this.toolButtons) {
      btn.classList.toggle('selected', btn.dataset.tool === tool);
    }
    this.hintPill.textContent = TOOL_HINTS[tool];
  }

  public showBanner(message: string, severity: 'info' | 'alert' | 'celebrate' = 'info'): void {
    this.eventBanner.textContent = message;
    this.eventBanner.classList.remove('alert', 'celebrate');
    if (severity === 'alert') this.eventBanner.classList.add('alert');
    if (severity === 'celebrate') this.eventBanner.classList.add('celebrate');
    this.eventBanner.classList.add('visible');

    if (this.bannerTimeout !== null) {
      window.clearTimeout(this.bannerTimeout);
    }
    this.bannerTimeout = window.setTimeout(() => {
      this.eventBanner.classList.remove('visible');
    }, 4400);
  }

  public showEndModal(mode: 'triumph' | 'gameover', snap: GameStateSnapshot): void {
    this.persistRecord();
    if (mode === 'triumph') {
      this.endTitle.textContent = 'Royal Triumph of Angkor!';
      this.endDesc.textContent =
        'Your baray reservoirs and sluiceways have conquered both monsoon floods and dry-season drought, uniting the Khmer Empire in golden abundance.';
      this.btnContinue.classList.remove('hud-hidden');
      this.sim.paused = true;
    } else {
      this.endTitle.textContent = 'The Sluices Run Dry';
      this.endDesc.textContent =
        'Citizen morale fell to zero. Capture more wet-season monsoon water in Baray reservoirs, clear heavy silt, and keep the Temple moats flowing.';
      this.btnContinue.classList.add('hud-hidden');
    }
    this.endStats.textContent = `Year ${snap.year} · Population ${snap.population} · Total Harvests ${snap.totalHarvests} · Score ${snap.score}`;
    this.endOverlay.classList.remove('hud-hidden');
  }

  public sync(snap: GameStateSnapshot): void {
    const isTitle = snap.screen === 'title';
    this.titleOverlay.classList.toggle('hud-hidden', !isTitle);
    this.hudRoot.classList.toggle('hud-hidden', isTitle);

    if (isTitle) return;

    this.statHarvests.textContent = `${snap.harvestsThisYear} / ${HARVEST_GOAL_PER_YEAR}`;
    this.statHarvests.className =
      snap.harvestsThisYear >= HARVEST_GOAL_PER_YEAR
        ? 'stat-value emerald'
        : 'stat-value gold';

    this.statPop.textContent = `${snap.population}`;
    this.statWater.textContent = `${snap.waterReserves}`;
    this.statMorale.textContent = `${snap.morale}%`;
    this.statMorale.className =
      snap.morale <= 30
        ? 'stat-value danger'
        : snap.morale >= 65
          ? 'stat-value emerald'
          : 'stat-value gold';
    this.statStone.textContent = `${snap.stone}`;

    this.seasonName.textContent = snap.seasonName;
    this.yearLabel.textContent = `Year ${snap.year}`;
    this.seasonFill.style.width = `${Math.round(snap.yearProgress * 100)}%`;

    this.btnPause.textContent = snap.paused ? '▶' : 'II';
    this.btnPause.classList.toggle('active', snap.paused);
    this.btnSpeed.textContent = `${snap.speed}x`;
    this.btnSpeed.classList.toggle('active', snap.speed === 2);
    this.btnMute.textContent = this.audio.isMuted() ? 'MUTE' : 'SFX';
    this.btnMute.classList.toggle('active', this.audio.isMuted());

    // Offering button state
    const canOffer = snap.waterReserves >= OFFERING_WATER_COST && snap.offeringCooldown <= 0;
    this.btnOffering.disabled = !canOffer;
    this.btnOffering.classList.toggle('ready', canOffer);
    const offerSub = this.btnOffering.querySelector('.tool-cost');
    if (offerSub) {
      offerSub.textContent =
        snap.offeringCooldown > 0 ? `${snap.offeringCooldown}s` : `${OFFERING_WATER_COST} Water`;
    }

    // Festival button state
    const canFest =
      snap.waterReserves >= FESTIVAL_WATER_REQ &&
      snap.morale >= FESTIVAL_MORALE_REQ &&
      snap.festivalCooldown <= 0;
    this.btnFestival.disabled = !canFest;
    this.btnFestival.classList.toggle('ready', canFest);
    const festSub = this.btnFestival.querySelector('.tool-cost');
    if (festSub) {
      festSub.textContent =
        snap.festivalActive
          ? 'Racing!'
          : snap.festivalCooldown > 0
            ? `${snap.festivalCooldown}s`
            : `${FESTIVAL_WATER_REQ}W · ${FESTIVAL_MORALE_REQ}%M`;
    }

    // Keep tool highlight in sync if changed via window.game
    for (const btn of this.toolButtons) {
      btn.classList.toggle('selected', btn.dataset.tool === snap.selectedTool);
    }
  }

  public dispose(): void {
    this.unsubscribeAutoSave?.();
  }
}
