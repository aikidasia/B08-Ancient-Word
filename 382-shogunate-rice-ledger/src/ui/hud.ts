import {
  BudgetAllocation,
  DomainEvent,
  DomainState,
  LandmarkId,
} from '../types';
import {
  computeBudgetPreview,
  evaluateDomainRank,
  getTownTier,
} from '../sim/economy';
import { TOKUGAWA_GLOSSARY } from '../data/events';

export interface HudCallbacks {
  onStartGame: () => void;
  onAllocationChange: (key: keyof BudgetAllocation, value: number) => void;
  onSealYear: () => void;
  onRepayDebt: () => void;
  onEventChoice: (choiceIndex: number) => void;
  onToggleMute: () => boolean;
  onContinueEndless: () => void;
  onRestart: () => void;
}

export class HudController {
  private cb: HudCallbacks;
  private bannerTimer: number | null = null;
  private ledgerCollapsed = false;

  // Core DOM refs
  private titleOverlay = document.getElementById('title-overlay')!;
  private topHud = document.getElementById('top-hud')!;
  private ledgerDock = document.getElementById('ledger-dock')!;
  private ledgerPanel = document.getElementById('ledger-panel')!;
  private btnToggleLedger = document.getElementById('btn-toggle-ledger') as HTMLButtonElement;

  private hudYear = document.getElementById('hud-year')!;
  private hudSeason = document.getElementById('hud-season')!;
  private hudDuty = document.getElementById('hud-duty')!;
  private hudKoku = document.getElementById('hud-koku')!;
  private hudDebt = document.getElementById('hud-debt')!;
  private hudFavor = document.getElementById('hud-favor')!;
  private hudLoyalty = document.getElementById('hud-loyalty')!;
  private hudMorale = document.getElementById('hud-morale')!;

  private seasonBanner = document.getElementById('season-banner')!;
  private landmarkCard = document.getElementById('landmark-card')!;
  private landmarkTitle = document.getElementById('landmark-title')!;
  private landmarkMeta = document.getElementById('landmark-meta')!;
  private landmarkDesc = document.getElementById('landmark-desc')!;

  private sliders: Record<keyof BudgetAllocation, HTMLInputElement> = {
    samurai: document.getElementById('slider-samurai') as HTMLInputElement,
    irrigation: document.getElementById('slider-irrigation') as HTMLInputElement,
    sankin: document.getElementById('slider-sankin') as HTMLInputElement,
    town: document.getElementById('slider-town') as HTMLInputElement,
  };

  private valLabels: Record<keyof BudgetAllocation, HTMLElement> = {
    samurai: document.getElementById('val-samurai')!,
    irrigation: document.getElementById('val-irrigation')!,
    sankin: document.getElementById('val-sankin')!,
    town: document.getElementById('val-town')!,
  };

  private hintLabels: Record<keyof BudgetAllocation, HTMLElement> = {
    samurai: document.getElementById('hint-samurai')!,
    irrigation: document.getElementById('hint-irrigation')!,
    sankin: document.getElementById('hint-sankin')!,
    town: document.getElementById('hint-town')!,
  };

  private sumAvailable = document.getElementById('sum-available')!;
  private sumAllocated = document.getElementById('sum-allocated')!;
  private sumBalanceRow = document.getElementById('sum-balance-row')!;
  private sumBalanceLabel = document.getElementById('sum-balance-label')!;
  private sumBalance = document.getElementById('sum-balance')!;
  private btnRepay = document.getElementById('btn-repay') as HTMLButtonElement;
  private btnSeal = document.getElementById('btn-seal') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private eventModal = document.getElementById('event-modal')!;
  private eventTag = document.getElementById('event-tag')!;
  private eventTitle = document.getElementById('event-title')!;
  private eventBody = document.getElementById('event-body')!;
  private eventHistory = document.getElementById('event-history')!;
  private eventChoices = document.getElementById('event-choices')!;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryGrid = document.getElementById('glossary-grid')!;

  private endModal = document.getElementById('end-modal')!;
  private endTag = document.getElementById('end-tag')!;
  private endTitle = document.getElementById('end-title')!;
  private endRank = document.getElementById('end-rank')!;
  private endBody = document.getElementById('end-body')!;
  private endStats = document.getElementById('end-stats')!;
  private btnContinueEndless = document.getElementById('btn-continue-endless') as HTMLButtonElement;

  constructor(cb: HudCallbacks) {
    this.cb = cb;
    this.bindEvents();
    this.populateGlossary();
  }

  private bindEvents(): void {
    const startBtn = document.getElementById('btn-start')!;
    startBtn.addEventListener('click', () => this.cb.onStartGame());

    this.btnSeal.addEventListener('click', () => this.cb.onSealYear());
    this.btnRepay.addEventListener('click', () => this.cb.onRepayDebt());

    this.btnMute.addEventListener('click', () => {
      const muted = this.cb.onToggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    // Glossary open/close
    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      this.glossaryModal.classList.remove('hidden');
    });
    document.getElementById('btn-close-glossary')!.addEventListener('click', () => {
      this.glossaryModal.classList.add('hidden');
    });
    document.getElementById('btn-glossary-ok')!.addEventListener('click', () => {
      this.glossaryModal.classList.add('hidden');
    });

    // Landmark callout close
    document.getElementById('btn-close-landmark')!.addEventListener('click', () => {
      this.landmarkCard.classList.add('hidden');
    });

    // Compact mobile ledger collapse toggle
    this.btnToggleLedger.addEventListener('click', () => {
      this.ledgerCollapsed = !this.ledgerCollapsed;
      this.ledgerPanel.classList.toggle('hidden', this.ledgerCollapsed);
      this.btnToggleLedger.textContent = this.ledgerCollapsed ? 'Show Ledger' : 'Hide Ledger';
    });

    // End modal buttons
    this.btnContinueEndless.addEventListener('click', () => this.cb.onContinueEndless());
    document.getElementById('btn-restart')!.addEventListener('click', () => this.cb.onRestart());

    // Allocation sliders
    (Object.keys(this.sliders) as Array<keyof BudgetAllocation>).forEach((key) => {
      this.sliders[key].addEventListener('input', () => {
        const val = parseInt(this.sliders[key].value, 10);
        this.cb.onAllocationChange(key, val);
      });
    });

    // Soroban - / + step buttons
    document.querySelectorAll<HTMLButtonElement>('.step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.key as keyof BudgetAllocation;
        const delta = parseInt(btn.dataset.delta || '0', 10);
        const current = parseInt(this.sliders[key].value, 10);
        this.cb.onAllocationChange(key, current + delta);
      });
    });
  }

  private populateGlossary(): void {
    this.glossaryGrid.innerHTML = '';
    TOKUGAWA_GLOSSARY.forEach((entry) => {
      const div = document.createElement('div');
      div.className = 'glossary-item';
      div.innerHTML = `<h4>${entry.term}</h4><p>${entry.definition}</p>`;
      this.glossaryGrid.appendChild(div);
    });
  }

  showBanner(text: string, durationMs = 3400): void {
    this.seasonBanner.textContent = text;
    this.seasonBanner.classList.remove('hidden');
    if (this.bannerTimer !== null) {
      window.clearTimeout(this.bannerTimer);
    }
    this.bannerTimer = window.setTimeout(() => {
      this.seasonBanner.classList.add('hidden');
      this.bannerTimer = null;
    }, durationMs);
  }

  showLandmarkInfo(id: LandmarkId, state: DomainState): void {
    const tier = getTownTier(state.commerceLevel);
    const infoMap: Record<LandmarkId, { title: string; meta: string; desc: string }> = {
      castle: {
        title: 'Castle Keep (Tenshukaku)',
        meta: `Samurai Loyalty: ${state.samuraiLoyalty}/100 · Shogunate Favor: ${state.shogunateFavor}/100`,
        desc: 'Seat of the daimyo and salaried samurai retainers. Under Tokugawa Peace, samurai govern the domain and rely on annual rice stipends from the castle granary.',
      },
      paddies: {
        title: 'Terraced Rice Paddies',
        meta: `Paddy Health: ${state.paddyHealth}% · Irrigation Tier ${state.irrigationLevel}/5`,
        desc: 'Stepped paddies fed by mountain canals produce your annual koku harvest. Neglect or typhoon floods crack the dikes and reduce rice yield until repaired.',
      },
      town: {
        title: 'Jokamachi Castle-Town',
        meta: `Prosperity Tier ${tier}/3 · Commerce ${state.commerceLevel}/100`,
        desc: 'Artisans, tea merchants, and rice brokers gather beneath the castle walls. Investing in the town adds workshops, grows trade income, and raises peasant morale.',
      },
      gate: {
        title: 'Edo Highway Gate (Sekisho)',
        meta: state.isEdoYear
          ? 'This Year: Grand Edo Departure (220 koku target)'
          : 'This Year: Home Domain Duty (100 koku upkeep)',
        desc: 'Every second year, sankin-kotai requires an impressive samurai procession along this highway to Edo—expensive, yet vital for Shogunate Favor.',
      },
    };
    const info = infoMap[id];
    this.seasonBanner.classList.add('hidden');
    this.landmarkTitle.textContent = info.title;
    this.landmarkMeta.textContent = info.meta;
    this.landmarkDesc.textContent = info.desc;
    this.landmarkCard.classList.remove('hidden');
  }

  render(state: DomainState): void {
    // 1. Visibility of top-level screens
    const isTitle = state.screen === 'title';
    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.topHud.classList.toggle('hidden', isTitle);
    this.ledgerDock.classList.toggle('hidden', isTitle || state.screen === 'gameover' || state.screen === 'evaluating');

    // 2. Top Scroll Bar stats
    this.hudYear.textContent = state.endlessMode
      ? `Year ${state.year} (Endless)`
      : `Year ${Math.min(state.year, state.targetYears)} / ${state.targetYears}`;
    this.hudSeason.textContent = `${state.season} Ledger`;
    this.hudDuty.textContent = state.isEdoYear ? 'Edo Departure' : 'Home Year';
    this.hudDuty.className = `duty-pill ${state.isEdoYear ? 'edo' : 'home'}`;

    this.hudKoku.textContent = `${state.kokuReserve}`;
    this.hudDebt.textContent = `${state.merchantDebt}`;
    this.hudDebt.className = `stat-value ${state.merchantDebt > 0 ? 'warn' : ''}`;

    this.setPillarValue(this.hudFavor, state.shogunateFavor);
    this.setPillarValue(this.hudLoyalty, state.samuraiLoyalty);
    this.setPillarValue(this.hudMorale, state.peasantMorale);

    // 3. Soroban Allocation Controls & Preview
    const preview = computeBudgetPreview(state);
    (Object.keys(this.sliders) as Array<keyof BudgetAllocation>).forEach((key) => {
      const val = state.allocation[key];
      this.sliders[key].value = String(val);
      this.valLabels[key].textContent = `${val} koku`;
    });

    this.hintLabels.samurai.textContent = `Target: ${preview.samuraiRequired} koku · Retainer loyalty`;
    this.hintLabels.irrigation.textContent = `Paddy ${state.paddyHealth}% · Est. harvest ~${preview.projectedHarvest}`;
    this.hintLabels.sankin.textContent = `Target: ${preview.sankinRequired} koku · ${
      state.isEdoYear ? 'Edo Procession Year!' : 'Edo Residence Upkeep'
    }`;
    const townTier = getTownTier(state.commerceLevel);
    this.hintLabels.town.textContent = `Tier ${townTier} Town · Est. trade ~${preview.projectedCommerce}`;

    this.sumAvailable.textContent = `${preview.availableKoku} koku`;
    this.sumAllocated.textContent = `${preview.totalAllocated} koku`;

    if (preview.netBalance >= 0) {
      this.sumBalanceRow.className = 'summary-row surplus';
      this.sumBalanceLabel.textContent = 'Surplus Saved';
      this.sumBalance.textContent = `+${preview.netBalance}`;
    } else {
      this.sumBalanceRow.className = 'summary-row debt-warn';
      this.sumBalanceLabel.textContent = 'Merchant Loan';
      this.sumBalance.textContent = `+${Math.abs(preview.netBalance)} debt`;
    }

    this.btnRepay.disabled = state.merchantDebt <= 0 || state.kokuReserve < 20;
    this.btnSeal.disabled = state.screen !== 'playing';

    // 4. Event Modal
    if (state.screen === 'event' && state.activeEvent) {
      this.renderEventModal(state.activeEvent);
      this.eventModal.classList.remove('hidden');
    } else {
      this.eventModal.classList.add('hidden');
    }

    // 5. Evaluation or Game Over Modal
    if (state.screen === 'evaluating' || state.screen === 'gameover') {
      this.renderEndModal(state);
      this.endModal.classList.remove('hidden');
    } else {
      this.endModal.classList.add('hidden');
    }
  }

  private setPillarValue(el: HTMLElement, value: number): void {
    el.textContent = `${value}`;
    if (value <= 30) {
      el.className = 'stat-value warn';
    } else if (value >= 75) {
      el.className = 'stat-value good';
    } else {
      el.className = 'stat-value';
    }
  }

  private renderEventModal(ev: DomainEvent): void {
    this.eventTag.textContent = ev.tag;
    this.eventTag.className = `event-tag ${ev.isTyphoon ? 'typhoon' : ''}`;
    this.eventTitle.textContent = ev.title;
    this.eventBody.textContent = ev.description;
    this.eventHistory.innerHTML = ev.historyNote;

    this.eventChoices.innerHTML = '';
    ev.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `<span class="choice-label">${choice.label}</span><span class="choice-effect">${choice.effectText}</span>`;
      btn.addEventListener('click', () => this.cb.onEventChoice(idx));
      this.eventChoices.appendChild(btn);
    });
  }

  private renderEndModal(state: DomainState): void {
    const isGameOver = state.screen === 'gameover';
    if (isGameOver) {
      this.endTag.textContent = 'Shogunate Decree';
      this.endTag.className = 'event-tag typhoon';
      this.endTitle.textContent = 'Stewardship Ended';
      this.endRank.textContent = '×';
      this.endBody.textContent = state.gameOverReason || 'The domain fell into crisis.';
      this.btnContinueEndless.classList.add('hidden');
    } else {
      const evalRes = evaluateDomainRank(state);
      this.endTag.textContent = '10-Year Shogunate Evaluation';
      this.endTag.className = 'event-tag';
      this.endTitle.textContent = evalRes.title;
      this.endRank.textContent = evalRes.rank;
      this.endBody.textContent = evalRes.summary;
      this.btnContinueEndless.classList.remove('hidden');
    }

    const tier = getTownTier(state.commerceLevel);
    this.endStats.innerHTML = `
      <div class="eval-stat"><span>Years Served</span><strong>${Math.max(1, state.year - 1)}</strong></div>
      <div class="eval-stat"><span>Koku Reserve</span><strong>${state.kokuReserve}</strong></div>
      <div class="eval-stat"><span>Merchant Debt</span><strong>${state.merchantDebt}</strong></div>
      <div class="eval-stat"><span>Shogunate Favor</span><strong>${state.shogunateFavor}</strong></div>
      <div class="eval-stat"><span>Jokamachi Tier</span><strong>Tier ${tier}</strong></div>
      <div class="eval-stat"><span>Ledger Score</span><strong>${state.score}</strong></div>
    `;
  }
}
