import type { BasinId, GameState, PublicWorkId, RationLevel } from '../types';
import {
  BANQUET_COST,
  BASIN_IDS,
  PUBLIC_WORK_IDS,
  RATION_CONFIG,
  getFloodBand,
  type NileSimulation,
} from '../simulation';
import type { AudioController } from '../audio';

const SEASON_INFO = {
  akhet: { label: 'Akhet • Inundation', dialDeg: 60, nextCta: 'Advance to Peret →' },
  peret: { label: 'Peret • Planting', dialDeg: 180, nextCta: 'Advance to Shemu →' },
  shemu: { label: 'Shemu • Harvest', dialDeg: 300, nextCta: 'End Year & Next Flood →' },
} as const;

export class HudController {
  private sim: NileSimulation;
  private audio: AudioController;
  private toastTimeout: number | null = null;

  // Cached DOM references
  private topBar = document.getElementById('top-bar')!;
  private hudMiddle = document.getElementById('hud-middle')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private titleHighScore = document.getElementById('title-highscore')!;
  private helpOverlay = document.getElementById('help-overlay')!;
  private eventOverlay = document.getElementById('event-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;

  private dialNeedle = document.getElementById('season-dial-needle')!;
  private hudYear = document.getElementById('hud-year')!;
  private hudSeasonSub = document.getElementById('hud-season-sub')!;
  private statGrain = document.getElementById('stat-grain')!;
  private statLoyalty = document.getElementById('stat-loyalty')!;
  private statDikes = document.getElementById('stat-dikes')!;
  private statFavor = document.getElementById('stat-favor')!;
  private statScore = document.getElementById('stat-score')!;

  private nilometerFill = document.getElementById('nilometer-water-fill')!;
  private nilometerCubits = document.getElementById('nilometer-cubits')!;
  private nilometerStatus = document.getElementById('nilometer-status')!;
  private vizierTip = document.getElementById('vizier-tip')!;

  private actionTitle = document.getElementById('action-title')!;
  private workersBadge = document.getElementById('workers-badge')!;
  private actionBody = document.getElementById('action-body')!;
  private btnAdvance = document.getElementById('btn-advance') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private chronicleToast = document.getElementById('chronicle-toast')!;

  private eventKicker = document.getElementById('event-kicker')!;
  private eventHeading = document.getElementById('event-heading')!;
  private eventDesc = document.getElementById('event-desc')!;
  private eventChoices = document.getElementById('event-choices')!;

  private endKicker = document.getElementById('end-kicker')!;
  private endHeading = document.getElementById('end-heading')!;
  private endSummary = document.getElementById('end-summary')!;
  private endStats = document.getElementById('end-stats')!;
  private btnEndless = document.getElementById('btn-endless') as HTMLButtonElement;

  constructor(sim: NileSimulation, audio: AudioController) {
    this.sim = sim;
    this.audio = audio;
    this.bindStaticButtons();
    this.sim.on('change', (state) => this.render(state));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.render(this.sim.state);
  }

  private bindStaticButtons(): void {
    const startAction = () => {
      void this.audio.unlockAndStartBgm();
      this.sim.startNewGame();
    };

    document.getElementById('btn-start')?.addEventListener('click', startAction);
    document.getElementById('btn-restart')?.addEventListener('click', startAction);
    document.getElementById('btn-endless')?.addEventListener('click', () => {
      void this.audio.unlockAndStartBgm();
      this.sim.continueEndless();
    });

    const openHelp = () => {
      void this.audio.unlockAndStartBgm();
      this.audio.playSfx('stone_click', 0.5);
      this.helpOverlay.classList.remove('hidden');
    };
    const closeHelp = () => {
      this.audio.playSfx('stone_click', 0.5);
      this.helpOverlay.classList.add('hidden');
    };

    document.getElementById('btn-help')?.addEventListener('click', openHelp);
    document.getElementById('btn-title-help')?.addEventListener('click', openHelp);
    document.getElementById('btn-help-close')?.addEventListener('click', closeHelp);
    document.getElementById('btn-help-ok')?.addEventListener('click', closeHelp);

    this.btnMute.addEventListener('click', () => {
      void this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    this.btnAdvance.addEventListener('click', () => {
      void this.audio.unlockAndStartBgm();
      this.sim.advanceSeason();
    });

    // Keyboard shortcuts: Enter/Space to start or advance, H for help, M for mute
    window.addEventListener('keydown', (e) => {
      if (e.key === 'm' || e.key === 'M') {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? '🔇' : '🔊';
      } else if (e.key === 'Escape' && !this.helpOverlay.classList.contains('hidden')) {
        closeHelp();
      } else if (e.key === 'Enter' && this.sim.state.screen === 'title' && this.helpOverlay.classList.contains('hidden')) {
        startAction();
      }
    });
  }

  private showToast(msg: string): void {
    this.chronicleToast.textContent = msg;
    this.chronicleToast.classList.remove('hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.chronicleToast.classList.add('hidden');
    }, 5200);
  }

  public render(s: GameState): void {
    this.btnMute.textContent = this.audio.isMuted() ? '🔇' : '🔊';

    // Screen visibility
    const isTitle = s.screen === 'title';
    const isPlaying = s.screen === 'playing';
    const isEnd = s.screen === 'victory' || s.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.topBar.classList.toggle('hidden', isTitle);
    this.hudMiddle.classList.toggle('hidden', isTitle);
    this.endOverlay.classList.toggle('hidden', !isEnd);

    if (s.highScore > 0) {
      this.titleHighScore.textContent = `Best Stewardship Score: ${s.highScore}`;
      this.titleHighScore.classList.remove('hidden');
    }

    if (isTitle) return;

    // Top bar stats
    const info = SEASON_INFO[s.season];
    this.dialNeedle.style.transform = `translate(-50%, -100%) rotate(${info.dialDeg}deg)`;
    this.hudYear.textContent = s.endless ? `Year ${s.year} (Endless)` : `Year ${s.year} / ${s.targetYears}`;
    this.hudSeasonSub.textContent = info.label;

    this.statGrain.textContent = `${s.grain} / ${s.maxGrain}`;
    this.statLoyalty.textContent = `${s.loyalty}%`;
    this.statDikes.textContent = `${s.dikes}%`;
    this.statFavor.textContent = `${s.favor}%`;
    this.statScore.textContent = `${s.score}`;

    this.setPillWarn(this.statGrain, s.grain < 60);
    this.setPillWarn(this.statLoyalty, s.loyalty < 35);
    this.setPillWarn(this.statDikes, s.dikes < 35);
    this.setPillWarn(this.statFavor, s.favor < 35);

    // Left Nilometer gauge
    const pct = Math.max(4, Math.min(100, ((s.cubits - 10) / 12) * 100));
    this.nilometerFill.style.height = `${pct}%`;
    this.nilometerCubits.innerHTML = `${s.cubits.toFixed(1)} <small>cubits</small>`;

    const band = getFloodBand(s.cubits);
    this.nilometerStatus.className = `cubit-badge badge-${band}`;
    this.nilometerStatus.textContent =
      band === 'drought' ? 'Low • Drought Risk' : band === 'deluge' ? 'High • Deluge Risk' : 'Ideal Flood';

    this.vizierTip.textContent = this.sim.getVizierTip();

    // Right Action Scroll
    this.btnAdvance.textContent = info.nextCta;
    this.btnAdvance.disabled = !isPlaying || Boolean(s.activeEvent);

    if (s.season === 'akhet') {
      this.renderAkhetControls(s);
    } else if (s.season === 'peret') {
      this.renderPeretControls(s);
    } else {
      this.renderShemuControls(s);
    }

    // Event Modal
    this.renderEventModal(s);

    // End Modal
    if (isEnd) {
      this.renderEndModal(s);
    }
  }

  private setPillWarn(el: HTMLElement, warn: boolean): void {
    el.closest('.stat-pill')?.classList.toggle('stat-warn', warn);
  }

  private renderAkhetControls(s: GameState): void {
    const preview = this.sim.computeAkhetPreview();
    const idle = this.sim.getIdleWorkers();
    this.actionTitle.textContent = 'Akhet • Flood Control';
    this.workersBadge.textContent = `Idle: ${idle} / ${s.totalFarmers}`;

    let html = `<div class="section-label">Basin Sluices &amp; Spillway</div><div class="akhet-grid">`;

    for (const id of BASIN_IDS) {
      const b = s.basins[id];
      const silt = preview.basinProjectedSilt[id];
      const shortName = b.name.replace(' Basin', '');
      html += `
        <div class="control-card card-tile">
          <div class="control-row">
            <span class="control-name">${shortName}</span>
            <span class="tile-stat">${silt}%</span>
          </div>
          <div class="mini-bar-wrap"><div class="mini-bar-fill bar-silt" style="width:${silt}%"></div></div>
          <button type="button" class="toggle-btn tile-btn ${b.sluiceOpen ? 'is-open' : 'is-closed'}" data-sluice="${id}">
            ${b.sluiceOpen ? 'OPEN' : 'CLOSED'}
          </button>
        </div>
      `;
    }

    const dikeDeltaStr =
      preview.projectedDikeDelta >= 0 ? `+${preview.projectedDikeDelta}%` : `${preview.projectedDikeDelta}%`;
    html += `
      <div class="control-card card-tile ${preview.dikeRiskWarning ? 'card-alert' : ''}">
        <div class="control-row">
          <span class="control-name">Spillway</span>
          <span class="tile-stat">Dike ${dikeDeltaStr}</span>
        </div>
        <div class="control-meta">Eff. ${preview.effectiveCubits.toFixed(1)} cubits</div>
        <button type="button" class="toggle-btn tile-btn ${s.spillwayOpen ? 'is-spillway-open' : 'is-closed'}" data-spillway="1">
          ${s.spillwayOpen ? 'VENTING' : 'SEALED'}
        </button>
      </div>
    </div>`;

    const shortWorks: Record<PublicWorkId, { name: string; bonus: string }> = {
      dikes: { name: 'Dikes', bonus: '+10% Integrity' },
      canals: { name: 'Canals', bonus: '+14% Silt Flow' },
      granary: { name: 'Granary', bonus: '+45 Grain Cap' },
      temple: { name: 'Temple', bonus: '+5 Favor/+3 Loy' },
    };

    html += `<div class="section-label">Public Works (Idle Farmers)</div><div class="akhet-grid">`;
    for (const wid of PUBLIC_WORK_IDS) {
      const meta = shortWorks[wid];
      const assigned = s.publicWorks[wid];
      html += `
        <div class="control-card card-tile">
          <div class="control-name">${meta.name}</div>
          <div class="control-meta">${meta.bonus}</div>
          <div class="stepper tile-stepper">
            <button type="button" class="step-btn" data-work="${wid}" data-delta="-1" ${assigned <= 0 ? 'disabled' : ''}>−</button>
            <span class="step-val">${assigned}</span>
            <button type="button" class="step-btn" data-work="${wid}" data-delta="1" ${idle <= 0 ? 'disabled' : ''}>+</button>
          </div>
        </div>
      `;
    }
    html += `</div>`;

    this.actionBody.innerHTML = html;

    this.actionBody.querySelectorAll<HTMLButtonElement>('[data-sluice]').forEach((btn) => {
      btn.addEventListener('click', () => this.sim.toggleSluice(btn.dataset.sluice as BasinId));
    });
    this.actionBody.querySelector('[data-spillway]')?.addEventListener('click', () => {
      this.sim.toggleSpillway();
    });
    this.actionBody.querySelectorAll<HTMLButtonElement>('[data-work]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sim.adjustPublicWork(btn.dataset.work as PublicWorkId, Number(btn.dataset.delta));
      });
    });
  }

  private renderPeretControls(s: GameState): void {
    const preview = this.sim.computePeretPreview();
    const idle = this.sim.getIdleWorkers();
    this.actionTitle.textContent = 'Peret • Basin Planting';
    this.workersBadge.textContent = `Idle: ${idle} / ${s.totalFarmers}`;

    let html = `<div class="section-label">Assign Farmers to Kemet Silt</div>`;
    for (const id of BASIN_IDS) {
      const b = s.basins[id];
      const yld = preview.basinProjectedYield[id];
      html += `
        <div class="control-card ${b.damaged ? 'card-alert' : ''}">
          <div class="control-row">
            <div>
              <div class="control-name">${b.name} (${b.silt}% Silt)</div>
              <div class="control-meta">Est. Harvest: <strong>+${yld} Grain</strong>${b.damaged ? ' • Eroded' : ''}</div>
            </div>
            <div class="stepper">
              <button type="button" class="step-btn" data-basin="${id}" data-delta="-1" ${b.farmers <= 0 ? 'disabled' : ''}>−</button>
              <span class="step-val">${b.farmers}</span>
              <button type="button" class="step-btn" data-basin="${id}" data-delta="1" ${idle <= 0 ? 'disabled' : ''}>+</button>
            </div>
          </div>
          <div class="mini-bar-wrap"><div class="mini-bar-fill bar-silt" style="width:${b.silt}%"></div></div>
        </div>
      `;
    }

    html += `
      <div class="control-card">
        <div class="control-row">
          <span class="control-name">Projected Shemu Harvest</span>
          <strong style="color: var(--emerald)">+${preview.totalProjectedYield} Grain</strong>
        </div>
        <div class="control-meta">Tip: Place more farmers in high-silt basins for maximum yield.</div>
      </div>
    `;

    this.actionBody.innerHTML = html;

    this.actionBody.querySelectorAll<HTMLButtonElement>('[data-basin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sim.adjustBasinFarmers(btn.dataset.basin as BasinId, Number(btn.dataset.delta));
      });
    });
  }

  private renderShemuControls(s: GameState): void {
    const preview = this.sim.computeShemuPreview();
    this.actionTitle.textContent = 'Shemu • Harvest & Rations';
    this.workersBadge.textContent = `Harvest: +${preview.harvestedThisSeason}`;

    let html = `
      <div class="control-card">
        <div class="control-row">
          <span class="control-name">Pharaoh’s Royal Tribute</span>
          <strong>−${preview.tributeDue} Grain</strong>
        </div>
        <div class="control-meta">Paid from granaries at year’s end (+4 Favor).</div>
      </div>

      <div class="section-label">Populace Grain Rations</div>
      <div class="ration-grid">
    `;

    (['scant', 'standard', 'generous'] as RationLevel[]).forEach((lvl) => {
      const cfg = RATION_CONFIG[lvl];
      const active = s.rationLevel === lvl ? 'active' : '';
      const loy = cfg.loyaltyDelta >= 0 ? `+${cfg.loyaltyDelta}` : `${cfg.loyaltyDelta}`;
      html += `
        <button type="button" class="ration-btn ${active}" data-ration="${lvl}">
          <span>${cfg.label}</span>
          <small>−${cfg.grain} 🌾</small>
          <small>${loy}% Loy</small>
        </button>
      `;
    });

    html += `</div>`;

    const canAffordBanquet = s.grain >= preview.tributeDue + preview.rationCost + BANQUET_COST;
    html += `
      <div class="section-label">Harvest Festival</div>
      <div class="control-card">
        <div class="control-row">
          <div>
            <div class="control-name">Banquet of Hathor</div>
            <div class="control-meta">−${BANQUET_COST} Grain → +18% Loyalty, +6% Favor</div>
          </div>
          <button type="button" class="toggle-btn ${s.hostBanquet ? 'is-open' : 'is-closed'}" data-banquet="1" ${!canAffordBanquet && !s.hostBanquet ? 'disabled' : ''}>
            ${s.hostBanquet ? 'HOSTING' : 'SKIP'}
          </button>
        </div>
      </div>

      <div class="control-card ${preview.projectedGrain < 40 ? 'card-alert' : ''}">
        <div class="control-row">
          <span class="control-name">Granary After Year End</span>
          <strong>${preview.projectedGrain} / ${s.maxGrain}</strong>
        </div>
        <div class="mini-bar-wrap"><div class="mini-bar-fill bar-wheat" style="width:${Math.round((preview.projectedGrain / s.maxGrain) * 100)}%"></div></div>
      </div>
    `;

    this.actionBody.innerHTML = html;

    this.actionBody.querySelectorAll<HTMLButtonElement>('[data-ration]').forEach((btn) => {
      btn.addEventListener('click', () => this.sim.setRationLevel(btn.dataset.ration as RationLevel));
    });
    this.actionBody.querySelector('[data-banquet]')?.addEventListener('click', () => {
      this.sim.toggleBanquet();
    });
  }

  private renderEventModal(s: GameState): void {
    const ev = s.activeEvent;
    if (!ev) {
      this.eventOverlay.classList.add('hidden');
      return;
    }
    this.eventKicker.textContent = ev.kicker;
    this.eventHeading.textContent = ev.title;
    this.eventDesc.textContent = ev.description;

    this.eventChoices.innerHTML = ev.choices
      .map(
        (c) => `
        <button type="button" class="event-choice-btn" data-choice="${c.id}" ${c.canAfford ? '' : 'disabled'}>
          <span class="choice-title">${c.label}</span>
          <span class="choice-effect">${c.effectText}</span>
        </button>
      `
      )
      .join('');

    this.eventChoices.querySelectorAll<HTMLButtonElement>('[data-choice]').forEach((btn) => {
      btn.addEventListener('click', () => this.sim.resolveEventChoice(btn.dataset.choice!));
    });

    this.eventOverlay.classList.remove('hidden');
  }

  private renderEndModal(s: GameState): void {
    const isWin = s.screen === 'victory';
    this.endKicker.textContent = isWin ? 'Seven-Year Cycle Complete' : 'Stewardship Ended';
    this.endHeading.textContent = isWin ? 'Grand Vizier of the Two Lands!' : 'Dynasty in Crisis';
    this.endSummary.textContent = isWin
      ? 'You mastered Akhet, Peret, and Shemu — keeping Egypt fed through both surging floods and the lean drought years.'
      : s.gameOverReason;

    this.endStats.innerHTML = `
      <div class="end-stat"><span>Years Stewards</span><strong>${s.year}</strong></div>
      <div class="end-stat"><span>Final Score</span><strong>${s.score}</strong></div>
      <div class="end-stat"><span>Droughts Survived</span><strong>${s.droughtsSurvived}</strong></div>
      <div class="end-stat"><span>Banquets Hosted</span><strong>${s.banquetsHosted}</strong></div>
      <div class="end-stat"><span>Monuments Built</span><strong>${s.monumentsBuilt}</strong></div>
      <div class="end-stat"><span>Best Score</span><strong>${s.highScore}</strong></div>
    `;

    this.btnEndless.classList.toggle('hidden', !isWin);
  }
}
