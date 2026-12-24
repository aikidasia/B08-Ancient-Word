import {
  DecreeId,
  LifetimeRecords,
  PillarId,
  RunState,
  SeasonReport,
} from '../types';
import {
  DECREES,
  PILLAR_COSTS,
  TARGET_VICTORY_TURNS,
  canAfford,
  getSeasonName,
  getTotalCosts,
} from '../simulation';

export interface HudCallbacks {
  onStartNew: () => void;
  onContinue: () => void;
  onAdjustPillar: (pillar: PillarId, delta: number) => void;
  onSelectDecree: (decreeId: DecreeId) => void;
  onSealSeason: () => void;
  onDismissChronicle: () => void;
  onContinueEndless: () => void;
  onToggleMute: () => boolean;
}

export class HudController {
  private callbacks: HudCallbacks;

  private topBar = document.getElementById('top-bar')!;
  private ledgerDock = document.getElementById('ledger-dock')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private modalOverlay = document.getElementById('modal-overlay')!;
  private inkStainOverlay = document.getElementById('ink-stain-overlay')!;

  private seasonSeal = document.getElementById('season-seal')!;
  private seasonTitle = document.getElementById('season-title')!;
  private forecastTag = document.getElementById('forecast-tag')!;
  private mandateValue = document.getElementById('mandate-value')!;
  private mandateDelta = document.getElementById('mandate-delta')!;
  private mandateBarFill = document.getElementById('mandate-bar-fill')!;
  private bronzeTotal = document.getElementById('bronze-total')!;
  private bronzeRemain = document.getElementById('bronze-remain')!;
  private grainTotal = document.getElementById('grain-total')!;
  private grainRemain = document.getElementById('grain-remain')!;

  private statDikes = document.getElementById('stat-dikes')!;
  private barDikes = document.getElementById('bar-dikes')!;
  private allocFlood = document.getElementById('alloc-flood')!;
  private costFlood = document.getElementById('cost-flood')!;

  private statFrontier = document.getElementById('stat-frontier')!;
  private barFrontier = document.getElementById('bar-frontier')!;
  private allocFrontier = document.getElementById('alloc-frontier')!;
  private costFrontier = document.getElementById('cost-frontier')!;

  private statMorale = document.getElementById('stat-morale')!;
  private barMorale = document.getElementById('bar-morale')!;
  private allocRelief = document.getElementById('alloc-relief')!;
  private costRelief = document.getElementById('cost-relief')!;

  private decreesContainer = document.getElementById('decrees-container')!;
  private sealBtn = document.getElementById('seal-season-btn') as HTMLButtonElement;
  private sealSub = document.getElementById('seal-sub')!;

  private startBtn = document.getElementById('start-btn') as HTMLButtonElement;
  private continueBtn = document.getElementById('continue-btn') as HTMLButtonElement;
  private titleRecord = document.getElementById('title-record')!;

  private muteBtn = document.getElementById('mute-btn') as HTMLButtonElement;
  private helpBtn = document.getElementById('help-btn') as HTMLButtonElement;

  private modalKicker = document.getElementById('modal-kicker')!;
  private modalTitle = document.getElementById('modal-title')!;
  private modalBody = document.getElementById('modal-body')!;
  private modalDeltas = document.getElementById('modal-deltas')!;
  private modalFooter = document.getElementById('modal-footer')!;

  private guideOpen = false;
  private lastRenderedState: RunState | null = null;
  private records: LifetimeRecords = { bestScore: 0, goldenAges: 0, longestReign: 0 };

  constructor(callbacks: HudCallbacks) {
    this.callbacks = callbacks;
    this.bindEvents();
  }

  private bindEvents(): void {
    this.startBtn.addEventListener('click', () => this.callbacks.onStartNew());
    this.continueBtn.addEventListener('click', () => this.callbacks.onContinue());
    this.sealBtn.addEventListener('click', () => this.callbacks.onSealSeason());

    this.muteBtn.addEventListener('click', () => {
      const muted = this.callbacks.onToggleMute();
      this.muteBtn.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.helpBtn.addEventListener('click', () => {
      this.openGuideModal();
    });

    document.querySelectorAll<HTMLButtonElement>('.step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pillar = btn.dataset.pillar as PillarId;
        const dir = Number(btn.dataset.dir);
        if (pillar && Number.isFinite(dir)) {
          this.callbacks.onAdjustPillar(pillar, dir);
        }
      });
    });
  }

  setMuteLabel(muted: boolean): void {
    this.muteBtn.textContent = muted ? 'Sound: Off' : 'Sound: On';
  }

  setRecords(records: LifetimeRecords, hasSavedRun: boolean): void {
    this.records = records;
    this.continueBtn.classList.toggle('hidden', !hasSavedRun);
    if (records.bestScore > 0) {
      this.titleRecord.textContent = `Best Mandate Score: ${records.bestScore} • Golden Ages: ${records.goldenAges}`;
    } else {
      this.titleRecord.textContent = 'Preserve the Mandate across 12 Seasons to reach a Golden Age.';
    }
  }

  focusPillar(pillar: PillarId): void {
    const slips = document.querySelectorAll<HTMLElement>('.pillar-slip');
    slips.forEach((s) => s.classList.remove('focused'));
    const target = document.getElementById(`slip-${pillar}`);
    if (target) {
      target.classList.add('focused');
      window.setTimeout(() => target.classList.remove('focused'), 1400);
    }
  }

  render(state: RunState): void {
    this.lastRenderedState = state;
    const season = getSeasonName(state.seasonIndex);

    // Ink-wash flood border stain
    this.inkStainOverlay.style.opacity = String(Math.max(0, Math.min(0.95, state.floodStain)));

    // Visibility per screen
    const onTitle = state.screen === 'title';
    const hasModal =
      this.guideOpen ||
      state.screen === 'chronicle' ||
      state.screen === 'victory' ||
      state.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !onTitle);
    this.topBar.classList.toggle('hidden', onTitle || hasModal);
    this.ledgerDock.classList.toggle('hidden', onTitle || hasModal);

    if (onTitle) {
      this.modalOverlay.classList.add('hidden');
      this.guideOpen = false;
      return;
    }

    // Top Imperial Bar
    this.seasonSeal.textContent = `Y${state.year}`;
    this.seasonTitle.textContent = `Year ${state.year} • ${season} (${state.turn}/${state.endless ? '∞' : TARGET_VICTORY_TURNS})`;
    this.forecastTag.textContent = `Forecast: ${state.forecastLabel}`;
    const isCalm = state.forecast === 'river_thaw' || state.forecast === 'golden_harvest';
    this.forecastTag.classList.toggle('calm', isCalm);

    this.mandateValue.textContent = `${state.mandate}`;
    this.mandateBarFill.style.width = `${state.mandate}%`;
    if (state.lastMandateDelta === 0) {
      this.mandateDelta.textContent = 'Balanced';
      this.mandateDelta.className = 'pos';
    } else if (state.lastMandateDelta > 0) {
      this.mandateDelta.textContent = `+${state.lastMandateDelta}`;
      this.mandateDelta.className = 'pos';
    } else {
      this.mandateDelta.textContent = `${state.lastMandateDelta}`;
      this.mandateDelta.className = 'neg';
    }

    const costs = getTotalCosts(state.allocations, state.selectedDecree);
    const remBronze = state.bronze - costs.bronze;
    const remGrain = state.grain - costs.grain;
    this.bronzeTotal.textContent = `${state.bronze}`;
    this.bronzeRemain.textContent = `${remBronze} left`;
    this.bronzeRemain.classList.toggle('low', remBronze < 15);
    this.grainTotal.textContent = `${state.grain}`;
    this.grainRemain.textContent = `${remGrain} left`;
    this.grainRemain.classList.toggle('low', remGrain < 15);

    // Pillars
    this.renderMeter(this.statDikes, this.barDikes, `Dikes ${state.dikes}%`, state.dikes);
    this.renderMeter(this.statFrontier, this.barFrontier, `Pass ${state.frontier}%`, state.frontier);
    this.renderMeter(this.statMorale, this.barMorale, `Morale ${state.morale}%`, state.morale);

    this.allocFlood.textContent = `Tier ${state.allocations.flood}`;
    this.costFlood.textContent = `${state.allocations.flood * PILLAR_COSTS.flood.bronzePerTier}B • ${state.allocations.flood * PILLAR_COSTS.flood.grainPerTier}G`;

    this.allocFrontier.textContent = `Tier ${state.allocations.frontier}`;
    this.costFrontier.textContent = `${state.allocations.frontier * PILLAR_COSTS.frontier.bronzePerTier}B • ${state.allocations.frontier * PILLAR_COSTS.frontier.grainPerTier}G`;

    this.allocRelief.textContent = `Tier ${state.allocations.relief}`;
    this.costRelief.textContent = `${state.allocations.relief * PILLAR_COSTS.relief.bronzePerTier}B • ${state.allocations.relief * PILLAR_COSTS.relief.grainPerTier}G`;

    // Enable/disable +/- buttons based on 0..3 bounds and budget
    document.querySelectorAll<HTMLButtonElement>('.step-btn').forEach((btn) => {
      const pillar = btn.dataset.pillar as PillarId;
      const dir = Number(btn.dataset.dir);
      const cur = state.allocations[pillar];
      if (dir < 0) {
        btn.disabled = cur <= 0;
      } else {
        const nextAlloc = { ...state.allocations, [pillar]: cur + 1 };
        btn.disabled = cur >= 3 || !canAfford(state, nextAlloc, state.selectedDecree);
      }
    });

    // Decrees
    this.decreesContainer.innerHTML = '';
    for (const decId of state.availableDecrees) {
      const def = DECREES[decId];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `decree-btn${state.selectedDecree === decId ? ' selected' : ''}`;
      btn.innerHTML = `<span class="decree-name">${def.name}</span><span class="decree-desc">${def.shortDesc}</span>`;
      btn.addEventListener('click', () => this.callbacks.onSelectDecree(decId));
      this.decreesContainer.appendChild(btn);
    }

    this.sealSub.textContent = `End ${season}`;

    // Modals (Chronicle / Victory / Game Over)
    if (this.guideOpen) {
      return;
    }

    if (state.screen === 'chronicle' && state.lastReport) {
      this.showChronicleModal(state.lastReport);
    } else if (state.screen === 'victory') {
      this.showEndModal(state, true);
    } else if (state.screen === 'gameover') {
      this.showEndModal(state, false);
    } else {
      this.modalOverlay.classList.add('hidden');
    }
  }

  private renderMeter(
    labelEl: HTMLElement,
    barEl: HTMLElement,
    text: string,
    val: number
  ): void {
    labelEl.textContent = text;
    barEl.style.width = `${val}%`;
    const cls = val < 40 ? 'danger' : val < 58 ? 'warn' : '';
    labelEl.className = `pillar-stat ${cls}`.trim();
    barEl.className = `mini-meter-fill ${cls}`.trim();
  }

  private showChronicleModal(report: SeasonReport): void {
    this.modalKicker.textContent = `Year ${report.year} • ${report.season} Chronicle`;
    this.modalKicker.className = `chronicle-kicker${report.mandateDelta >= 0 && !report.dikeBreached ? ' triumph' : ''}`;
    this.modalTitle.textContent = report.headline;
    this.modalBody.textContent = report.narrative;

    this.modalDeltas.innerHTML = '';
    for (const d of report.deltas) {
      const pill = document.createElement('span');
      pill.className = `delta-pill ${d.positive ? 'pos' : 'neg'}`;
      pill.textContent = `${d.label}: ${d.value}`;
      this.modalDeltas.appendChild(pill);
    }

    this.modalFooter.innerHTML = '';
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'primary-seal-btn';
    nextBtn.textContent = 'Next Season';
    nextBtn.addEventListener('click', () => this.callbacks.onDismissChronicle());
    this.modalFooter.appendChild(nextBtn);

    this.modalOverlay.classList.remove('hidden');
  }

  private showEndModal(state: RunState, victory: boolean): void {
    this.modalKicker.textContent = victory ? 'Golden Age of Zhou Secured' : 'The Mandate of Heaven Has Passed';
    this.modalKicker.className = `chronicle-kicker${victory ? ' triumph' : ''}`;
    this.modalTitle.textContent = victory
      ? 'Dynastic Triumph Along the Yellow River'
      : 'Rival States Claim the Mandate';
    this.modalBody.textContent = victory
      ? `Through three full years of monsoons, droughts, and border vigilance, your wise stewardship kept the dikes unbroken and the people loyal. Scribes carve your name onto bronze ritual vessels.`
      : `After ${state.seasonsSurvived} seasons, floods, hunger, and frontier strife eroded confidence in Zhou rule. Rival dukes proclaim a new dynasty as the Yellow River flows on.`;

    this.modalDeltas.innerHTML = '';
    const summary = [
      { label: 'Final Mandate', value: `${state.mandate}/100`, positive: victory },
      { label: 'Seasons Ruled', value: `${state.seasonsSurvived}`, positive: true },
      { label: 'Dike Breaches', value: `${state.breachesSuffered}`, positive: state.breachesSuffered === 0 },
      { label: 'Score', value: `${state.score}`, positive: true },
      { label: 'Best Score', value: `${Math.max(this.records.bestScore, state.score)}`, positive: true },
    ];
    for (const item of summary) {
      const pill = document.createElement('span');
      pill.className = `delta-pill ${item.positive ? 'pos' : 'neg'}`;
      pill.textContent = `${item.label}: ${item.value}`;
      this.modalDeltas.appendChild(pill);
    }

    this.modalFooter.innerHTML = '';
    if (victory) {
      const endlessBtn = document.createElement('button');
      endlessBtn.type = 'button';
      endlessBtn.className = 'secondary-btn';
      endlessBtn.textContent = 'Continue Endless Reign';
      endlessBtn.addEventListener('click', () => this.callbacks.onContinueEndless());
      this.modalFooter.appendChild(endlessBtn);
    }

    const restartBtn = document.createElement('button');
    restartBtn.type = 'button';
    restartBtn.className = 'primary-seal-btn';
    restartBtn.textContent = 'Begin New Reign';
    restartBtn.addEventListener('click', () => this.callbacks.onStartNew());
    this.modalFooter.appendChild(restartBtn);

    this.modalOverlay.classList.remove('hidden');
  }

  private openGuideModal(): void {
    this.guideOpen = true;
    this.topBar.classList.add('hidden');
    this.ledgerDock.classList.add('hidden');
    this.modalKicker.textContent = 'Royal Counselor Guide';
    this.modalKicker.className = 'chronicle-kicker triumph';
    this.modalTitle.textContent = 'Preserving the Mandate of Heaven';
    this.modalBody.textContent =
      'Each season, invest Treasury Bronze and Granary Grain across Flood Control, Frontier Defense, and Famine Relief, then select one Royal Decree and press Issue Royal Seal. Summer Monsoons test Dike Integrity (breaches stain the map in dark ink!), Autumn Droughts demand Famine Relief, and Winter invites Rival States at the Northern Pass.';

    this.modalDeltas.innerHTML = '';
    const tips = [
      'Flood Control: Protects against Summer Monsoons',
      'Frontier Defense: Stops Winter Rival Raids',
      'Famine Relief: Prevents Drought Rebellion',
      'Water Spirit Panic: Calm with Bronze River Rite',
    ];
    for (const t of tips) {
      const pill = document.createElement('span');
      pill.className = 'delta-pill pos';
      pill.textContent = t;
      this.modalDeltas.appendChild(pill);
    }

    this.modalFooter.innerHTML = '';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'primary-seal-btn';
    closeBtn.textContent = 'Return to Court';
    closeBtn.addEventListener('click', () => {
      this.guideOpen = false;
      this.modalOverlay.classList.add('hidden');
      if (this.lastRenderedState) {
        this.render(this.lastRenderedState);
      }
    });
    this.modalFooter.appendChild(closeBtn);

    this.modalOverlay.classList.remove('hidden');
  }
}
