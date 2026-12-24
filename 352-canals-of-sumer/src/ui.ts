import { sumerAudio } from './audio';
import { COSTS, SEASON_CONFIGS, WatershedSimulation } from './simulation';
import { TaxRate, ToolId } from './types';

export class UIController {
  private sim: WatershedSimulation;
  private onStart: () => void;
  private onRestart: () => void;

  private topHud = document.getElementById('top-hud')!;
  private bottomHud = document.getElementById('bottom-hud')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;
  private alertBanner = document.getElementById('alert-banner')!;

  private hudBarley = document.getElementById('hud-barley')!;
  private hudLabor = document.getElementById('hud-labor')!;
  private hudSeason = document.getElementById('hud-season')!;
  private seasonDot = document.getElementById('season-dot')!;
  private hudTensionVal = document.getElementById('hud-tension-val')!;
  private tensionFill = document.getElementById('tension-fill')!;
  private hudIntegrityVal = document.getElementById('hud-integrity-val')!;
  private integrityFill = document.getElementById('integrity-fill')!;

  private inspectorTitle = document.getElementById('inspector-title')!;
  private inspectorBody = document.getElementById('inspector-body')!;
  private titleRecord = document.getElementById('title-record')!;

  private endTitle = document.getElementById('end-title')!;
  private endSubtitle = document.getElementById('end-subtitle')!;
  private endReason = document.getElementById('end-reason')!;
  private endScore = document.getElementById('end-score')!;
  private endHarvested = document.getElementById('end-harvested')!;
  private endYears = document.getElementById('end-years')!;
  private endBest = document.getElementById('end-best')!;

  private btnSpeed = document.getElementById('btn-speed')!;
  private btnMute = document.getElementById('btn-mute')!;
  private toolButtons: HTMLButtonElement[] = [];
  private taxButtons: HTMLButtonElement[] = [];

  private bannerTimer: number | null = null;
  private isCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  private lastScreen = '';

  constructor(sim: WatershedSimulation, onStart: () => void, onRestart: () => void) {
    this.sim = sim;
    this.onStart = onStart;
    this.onRestart = onRestart;

    this.toolButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.tool-btn'));
    this.taxButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-tax]'));

    this.bindControls();
    this.sync();
  }

  private bindControls(): void {
    const startBtn = document.getElementById('start-btn')!;
    const restartBtn = document.getElementById('restart-btn')!;

    startBtn.addEventListener('click', () => {
      sumerAudio.unlockAndStartBgm();
      sumerAudio.play('click', 0.7);
      this.onStart();
    });

    restartBtn.addEventListener('click', () => {
      sumerAudio.unlockAndStartBgm();
      sumerAudio.play('click', 0.7);
      this.onRestart();
    });

    for (const btn of this.toolButtons) {
      btn.addEventListener('click', () => {
        sumerAudio.unlockAndStartBgm();
        sumerAudio.play('click', 0.55);
        const tool = btn.dataset.tool as ToolId;
        this.sim.selectTool(tool);
        this.sync();
      });
    }

    for (const btn of this.taxButtons) {
      btn.addEventListener('click', () => {
        sumerAudio.unlockAndStartBgm();
        sumerAudio.play('click', 0.55);
        const rate = btn.dataset.tax as TaxRate;
        this.sim.setTaxRate(rate);
        this.sync();
      });
    }

    this.btnSpeed.addEventListener('click', () => {
      sumerAudio.play('click', 0.5);
      this.sim.speedMultiplier = this.sim.speedMultiplier === 1 ? 2 : 1;
      this.sync();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = sumerAudio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'SFX';
    });

    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') {
        if (e.key === 'Enter' || e.key === ' ') {
          if (this.sim.screen === 'title') {
            sumerAudio.unlockAndStartBgm();
            this.onStart();
          }
        }
        return;
      }

      const keyMap: Record<string, ToolId> = {
        '1': 'SURVEY',
        '2': 'GATE',
        '3': 'LEVEE',
        '4': 'SILT_CREW',
        '5': 'SPEARMAN',
        '6': 'PAYOFF',
      };
      if (keyMap[e.key]) {
        this.sim.selectTool(keyMap[e.key]);
        this.sync();
        return;
      }

      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        this.sim.moveOverseerBy(0, -1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        this.sim.moveOverseerBy(0, 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        this.sim.moveOverseerBy(-1, 0);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        this.sim.moveOverseerBy(1, 0);
      } else if (e.key === 'Enter' || e.key === 'e' || e.key === 'E') {
        if (this.sim.selectedTile) {
          this.sim.applyToolAt(this.sim.selectedTile.col, this.sim.selectedTile.row);
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        this.sim.paused = !this.sim.paused;
        this.showBanner(this.sim.paused ? 'Stewardship Paused' : 'Stewardship Resumed', false);
      } else if (e.key === 'm' || e.key === 'M') {
        const muted = sumerAudio.toggleMute();
        this.btnMute.textContent = muted ? 'Muted' : 'SFX';
      }
      this.sync();
    });
  }

  public showBanner(text: string, danger = false): void {
    this.alertBanner.textContent = text;
    this.alertBanner.classList.toggle('danger', danger);
    this.alertBanner.classList.add('visible');

    if (this.bannerTimer !== null) {
      window.clearTimeout(this.bannerTimer);
    }
    this.bannerTimer = window.setTimeout(() => {
      this.alertBanner.classList.remove('visible');
    }, 4200);
  }

  public sync(): void {
    const snap = this.sim.getSnapshot();

    // Screen transitions
    if (snap.screen !== this.lastScreen) {
      this.lastScreen = snap.screen;
      const isPlaying = snap.screen === 'playing';
      this.topHud.classList.toggle('hud-hidden', !isPlaying);
      this.bottomHud.classList.toggle('hud-hidden', !isPlaying);
      this.titleOverlay.classList.toggle('hud-hidden', snap.screen !== 'title');
      this.endOverlay.classList.toggle('hud-hidden', snap.screen !== 'gameover');

      if (snap.screen === 'gameover') {
        this.endTitle.textContent = snap.victory ? 'STEWARDSHIP COMPLETE' : 'STEWARDSHIP ENDED';
        this.endSubtitle.textContent = snap.victory
          ? 'The Canals of Sumer Flourish'
          : 'The Rivers Claimed the Harvest';
        this.endReason.textContent = snap.endReason;
        this.endScore.textContent = String(snap.score);
        this.endHarvested.textContent = `${snap.totalHarvested} Barley`;
        this.endYears.textContent = `${snap.year} / ${snap.maxYears}`;
        this.endBest.textContent = String(snap.highScore);
      }
    }

    if (snap.screen === 'title') {
      this.titleRecord.textContent =
        this.sim.highScore > 0
          ? `Best Stewardship Score: ${this.sim.highScore} · Guide Sumer through 4 flood years.`
          : 'Guide Sumer through 4 flood years to complete your stewardship.';
      return;
    }

    // Top HUD values
    this.hudBarley.textContent = String(snap.barley);
    this.hudBarley.classList.toggle('warn', snap.barley < 35);
    this.hudBarley.classList.toggle('good', snap.barley >= 140);

    this.hudLabor.textContent = String(snap.labor);
    const sCfg = SEASON_CONFIGS[snap.season];
    this.hudSeason.textContent = `Yr ${snap.year}/${snap.maxYears} · ${sCfg.label}`;
    this.seasonDot.style.backgroundColor = sCfg.color;

    this.hudTensionVal.textContent = `${snap.tension}%`;
    this.tensionFill.style.width = `${snap.tension}%`;

    this.hudIntegrityVal.textContent = `${snap.cityIntegrity}%`;
    this.integrityFill.style.width = `${snap.cityIntegrity}%`;

    this.btnSpeed.textContent = `${snap.speedMultiplier}×`;
    this.btnMute.textContent = sumerAudio.isMuted() ? 'Muted' : 'SFX';

    // Active tax button
    for (const btn of this.taxButtons) {
      btn.classList.toggle('active', btn.dataset.tax === snap.taxRate);
    }

    // Active tool button + Payoff highlight when raiders active or tension high
    for (const btn of this.toolButtons) {
      const tid = btn.dataset.tool as ToolId;
      btn.classList.toggle('active', tid === snap.selectedTool);
      if (tid === 'PAYOFF') {
        const urgent = (snap.activeRaiders > 0 || snap.tension >= 65) && snap.barley >= COSTS.PAYOFF_BARLEY;
        btn.classList.toggle('payoff-ready', urgent);
      }
    }

    // Update Tile Inspector
    this.updateInspector();
  }

  private updateInspector(): void {
    const sel = this.sim.selectedTile;
    const verb = this.isCoarse ? 'Tap' : 'Click';
    if (!sel) {
      this.inspectorTitle.textContent = "Overseer's Tablet";
      this.inspectorBody.textContent = `${verb} any tile to survey water flow, canal silt, or barley crops.`;
      return;
    }

    const tile = this.sim.getTile(sel.col, sel.row);
    if (!tile) return;

    if (tile.type === 'GATE' || tile.type === 'FRONTIER_GATE') {
      const label = tile.type === 'FRONTIER_GATE' ? 'Frontier Sluice Gate' : 'Irrigation Sluice Gate';
      this.inspectorTitle.textContent = `${label} · ${tile.gateState}`;
      this.inspectorBody.textContent =
        tile.gateState === 'BROKEN'
          ? `Smashed by raiders! Use Gate tool (${COSTS.REPAIR_GATE_LABOR} Labor) to repair.`
          : `Flow: ${Math.round(tile.waterLevel * 100)}% · Silt: ${Math.round(tile.silt)}%. Use Gate tool to cycle Open / Divert / Closed.`;
    } else if (tile.type === 'CANAL' || tile.type === 'RIVER_SOURCE') {
      this.inspectorTitle.textContent =
        tile.type === 'RIVER_SOURCE' ? 'River Headwaters' : `${tile.basin === 'UPSTREAM' ? 'Upstream' : 'Downstream'} Canal`;
      this.inspectorBody.textContent =
        tile.silt >= 65
          ? `Silt: ${Math.round(tile.silt)}% (FLOOD RISK!) · Dispatch Silt Crew (${COSTS.SILT_LABOR} Labor).`
          : `Water: ${Math.round(tile.waterLevel * 100)}% · Silt: ${Math.round(tile.silt)}%. Clear silt before it overflows.`;
    } else if (tile.type === 'FARM') {
      const state = tile.flooded
        ? 'FLOODED'
        : tile.moisture < 24
          ? 'PARCHED'
          : tile.cropGrowth > 78
            ? 'RIPE BARLEY'
            : 'IRRIGATED';
      this.inspectorTitle.textContent = `${tile.basin === 'UPSTREAM' ? 'Upstream' : 'Downstream'} Plot · ${state}`;
      this.inspectorBody.textContent = `Moisture: ${Math.round(tile.moisture)}% · Barley: ${Math.round(tile.cropGrowth)}% · Morale: ${Math.round(this.sim.morale)}%.`;
    } else if (tile.type === 'BANK') {
      this.inspectorTitle.textContent = tile.hasLevee ? `Mudbrick Levee (${Math.round(tile.leveeHp)}%)` : 'Clay Canal Bank';
      this.inspectorBody.textContent = tile.hasLevee
        ? 'Shields nearby plots & city from canal overflow. Can station a Spearman.'
        : `Build Levee (${COSTS.LEVEE_LABOR} Labor) to block floods, or station a Spearman.`;
    } else if (tile.type === 'ZIGGURAT') {
      this.inspectorTitle.textContent = 'Ziggurat & Granary Storehouse';
      this.inspectorBody.textContent = `Integrity: ${Math.round(this.sim.cityIntegrity)}% · Downstream Outflow: ${Math.round(this.sim.downstreamFlow * 100)}% (Treaty: ${Math.round(this.sim.targetFlow * 100)}%).`;
    } else {
      this.inspectorTitle.textContent = 'Alluvial Clay Edge';
      this.inspectorBody.textContent = `Tax Morale: ${Math.round(this.sim.morale)}%. Station Spearmen along eastern banks to intercept raiders.`;
    }
  }
}
