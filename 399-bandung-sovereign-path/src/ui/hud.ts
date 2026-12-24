import { PILLAR_CONFIG } from '../data/content';
import { gameAudio } from '../audio/sfx';
import { gameStore } from '../state/gameStore';
import type { EventChoice, GameState, PillarKey } from '../types';

function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing DOM element #${id}`);
  return node as T;
}

export class HudController {
  private hudTop = el<HTMLElement>('hud-top');
  private hudBottom = el<HTMLElement>('hud-bottom');
  private statusBanner = el<HTMLElement>('status-banner');
  private titleOverlay = el<HTMLElement>('title-overlay');
  private eventOverlay = el<HTMLElement>('event-overlay');
  private endOverlay = el<HTMLElement>('end-overlay');
  private nationPopover = el<HTMLElement>('nation-popover');

  private hudYear = el<HTMLElement>('hud-year');
  private hudSov = el<HTMLElement>('hud-sov');
  private hudTrust = el<HTMLElement>('hud-trust');
  private hudTreasury = el<HTMLElement>('hud-treasury');
  private hudIncome = el<HTMLElement>('hud-income');
  private hudTrade = el<HTMLElement>('hud-trade');
  private barSov = el<HTMLElement>('bar-sov');
  private barTrust = el<HTMLElement>('bar-trust');
  private barTrade = el<HTMLElement>('bar-trade');

  private btnMute = el<HTMLButtonElement>('btn-mute');
  private btnStart = el<HTMLButtonElement>('btn-start');
  private btnPlayAgain = el<HTMLButtonElement>('btn-play-again');
  private btnNextYear = el<HTMLButtonElement>('btn-next-year');
  private apDots = el<HTMLElement>('ap-dots');

  private btnSchools = el<HTMLButtonElement>('btn-schools');
  private btnClinics = el<HTMLButtonElement>('btn-clinics');
  private btnIndustry = el<HTMLButtonElement>('btn-industry');
  private lvlSchools = el<HTMLElement>('lvl-schools');
  private lvlClinics = el<HTMLElement>('lvl-clinics');
  private lvlIndustry = el<HTMLElement>('lvl-industry');
  private metaSchools = el<HTMLElement>('meta-schools');
  private metaClinics = el<HTMLElement>('meta-clinics');
  private metaIndustry = el<HTMLElement>('meta-industry');

  private popRegion = el<HTMLElement>('pop-region');
  private popName = el<HTMLElement>('pop-name');
  private popTier = el<HTMLElement>('pop-tier');
  private popDesc = el<HTMLElement>('pop-desc');
  private popClose = el<HTMLButtonElement>('pop-close');
  private popActionBtn = el<HTMLButtonElement>('pop-action-btn');

  private eventBadge = el<HTMLElement>('event-badge');
  private eventTitle = el<HTMLElement>('event-title');
  private eventDesc = el<HTMLElement>('event-desc');
  private eventChoices = el<HTMLElement>('event-choices');

  private endKicker = el<HTMLElement>('end-kicker');
  private endTitle = el<HTMLElement>('end-title');
  private endDesc = el<HTMLElement>('end-desc');
  private endSummary = el<HTMLElement>('end-summary');
  private endRankNote = el<HTMLElement>('end-rank-note');
  private titleHint = el<HTMLElement>('title-hint');

  private lastEventId: string | null = null;

  constructor() {
    this.bindEvents();
    this.updateDeviceCopy();
    gameStore.on('change', (state) => this.render(state));
    this.render(gameStore.state);
  }

  private updateDeviceCopy(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    this.titleHint.textContent = isCoarse
      ? 'Tap nations & dossiers to play'
      : 'Click nations on the table & dossiers to play';
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      gameStore.startGame();
    });

    this.btnPlayAgain.addEventListener('click', () => {
      gameStore.startGame();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = gameAudio.toggleMute();
      this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
    });

    this.btnSchools.addEventListener('click', () => gameStore.investPillar('schools'));
    this.btnClinics.addEventListener('click', () => gameStore.investPillar('clinics'));
    this.btnIndustry.addEventListener('click', () => gameStore.investPillar('industry'));

    this.btnNextYear.addEventListener('click', () => gameStore.advanceYear());

    this.popClose.addEventListener('click', () => gameStore.selectPartner(null));
    this.popActionBtn.addEventListener('click', () => {
      const id = gameStore.state.selectedPartnerId;
      if (id) gameStore.forgePact(id);
    });

    // Keyboard shortcuts for desktop players
    window.addEventListener('keydown', (e) => {
      if (gameStore.state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        gameStore.startGame();
      } else if (
        gameStore.state.screen === 'playing' &&
        !gameStore.state.activeEvent &&
        e.key === 'Enter'
      ) {
        e.preventDefault();
        gameStore.advanceYear();
      } else if (e.key === 'Escape' && gameStore.state.selectedPartnerId) {
        gameStore.selectPartner(null);
      }
    });
  }

  public render(state: GameState): void {
    const isTitle = state.screen === 'title';
    const isPlaying = state.screen === 'playing';
    const isEnd = state.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudTop.classList.toggle('hidden', isTitle);
    this.hudBottom.classList.toggle('hidden', !isPlaying);
    this.statusBanner.classList.toggle('hidden', !isPlaying);
    this.endOverlay.classList.toggle('hidden', !isEnd);

    this.btnMute.textContent = gameAudio.isMuted() ? 'MUTE' : 'SFX';

    // Top stats
    this.hudYear.textContent = `${state.year}`;
    this.hudSov.textContent = `${state.sovereignty}%`;
    this.hudTrust.textContent = `${state.civicTrust}%`;
    this.hudTreasury.textContent = `${state.treasury}`;
    this.hudIncome.textContent = `+${gameStore.getYearlyIncome()}/yr`;
    this.hudTrade.textContent = `${state.tradeResilience}`;

    this.barSov.style.width = `${state.sovereignty}%`;
    this.barSov.classList.toggle('fill-low', state.sovereignty <= 25);

    this.barTrust.style.width = `${state.civicTrust}%`;
    this.barTrust.classList.toggle('fill-low', state.civicTrust <= 25);

    this.barTrade.style.width = `${state.tradeResilience}%`;

    this.statusBanner.textContent = state.lastTicker;

    // Domestic pillars
    this.renderPillarBtn('schools', this.btnSchools, this.lvlSchools, this.metaSchools, state);
    this.renderPillarBtn('clinics', this.btnClinics, this.lvlClinics, this.metaClinics, state);
    this.renderPillarBtn('industry', this.btnIndustry, this.lvlIndustry, this.metaIndustry, state);

    // AP dots
    this.apDots.innerHTML = '';
    for (let i = 0; i < state.maxActions; i++) {
      const dot = document.createElement('span');
      dot.className = 'ap-dot' + (i >= state.actionsLeft ? ' spent' : '');
      this.apDots.appendChild(dot);
    }

    this.btnNextYear.disabled = !isPlaying || Boolean(state.activeEvent);
    this.btnNextYear.textContent =
      state.year + 1 >= state.targetYear ? 'Reach 1965 →' : `Advance to ${state.year + 1} →`;

    // Nation popover
    this.renderNationPopover(state);

    // Event modal
    this.renderEventModal(state);

    // Victory / Defeat modal
    if (isEnd) {
      this.renderEndModal(state);
    }
  }

  private renderPillarBtn(
    key: PillarKey,
    btn: HTMLButtonElement,
    lvlEl: HTMLElement,
    metaEl: HTMLElement,
    state: GameState,
  ): void {
    const cfg = PILLAR_CONFIG[key];
    const lvl = state[key];
    const cost = gameStore.getPillarCost(key);
    const maxed = lvl >= cfg.maxLevel;
    lvlEl.textContent = maxed ? 'MAX' : `Lv.${lvl}`;
    metaEl.textContent = maxed ? 'Fully Established' : `${cost} Tr · ${cfg.summary}`;
    btn.disabled =
      maxed ||
      state.actionsLeft <= 0 ||
      state.treasury < cost ||
      Boolean(state.activeEvent) ||
      state.screen !== 'playing';
  }

  private renderNationPopover(state: GameState): void {
    const partner = gameStore.getPartner(state.selectedPartnerId);
    if (!partner || state.screen !== 'playing' || state.activeEvent) {
      this.nationPopover.classList.add('hidden');
      return;
    }

    this.nationPopover.classList.remove('hidden');
    this.popRegion.textContent = partner.region;
    this.popName.textContent = partner.name;
    this.popDesc.textContent = `${partner.flavor} Specialty: ${partner.specialty}.`;

    if (partner.tier === 0) {
      this.popTier.textContent = 'Observing Delegate';
      const canAfford = state.treasury >= partner.tier1Cost && state.actionsLeft > 0;
      this.popActionBtn.disabled = !canAfford;
      this.popActionBtn.textContent = `Forge Trade Accord (${partner.tier1Cost} Tr)`;
    } else if (partner.tier === 1) {
      this.popTier.textContent = '★ Trade Accord Active (+4 Tr/yr)';
      const canAfford = state.treasury >= partner.tier2Cost && state.actionsLeft > 0;
      this.popActionBtn.disabled = !canAfford;
      this.popActionBtn.textContent = `Ratify Solidarity Pact (${partner.tier2Cost} Tr)`;
    } else {
      this.popTier.textContent = '★★ Bandung Solidarity Pact (+10 Tr/yr)';
      this.popActionBtn.disabled = true;
      this.popActionBtn.textContent = 'Full Solidarity Achieved';
    }
  }

  private renderEventModal(state: GameState): void {
    const ev = state.activeEvent;
    if (!ev || state.screen !== 'playing') {
      this.eventOverlay.classList.add('hidden');
      this.lastEventId = null;
      return;
    }

    this.eventOverlay.classList.remove('hidden');
    if (this.lastEventId === ev.id) return;
    this.lastEventId = ev.id;

    this.eventBadge.textContent = ev.kicker;
    this.eventBadge.className =
      'event-badge ' +
      (ev.kind === 'superpower'
        ? 'badge-superpower'
        : ev.kind === 'summit'
          ? 'badge-summit'
          : 'badge-crisis');

    this.eventTitle.textContent = ev.title;
    this.eventDesc.textContent = ev.description;

    this.eventChoices.innerHTML = '';
    const pacts = gameStore.getActivePactCount();

    for (const choice of ev.choices) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';

      const cost = gameStore.getEffectiveChoiceCost(choice);
      const needsPacts = choice.minPacts ? pacts < choice.minPacts : false;
      const lacksFunds = cost > state.treasury;
      btn.disabled = needsPacts || lacksFunds;

      const labelEl = document.createElement('div');
      labelEl.className = 'choice-label';
      labelEl.textContent = choice.label;

      const detailEl = document.createElement('div');
      detailEl.className = 'choice-detail';
      detailEl.textContent = needsPacts
        ? `Requires at least ${choice.minPacts} active Bandung Pact(s).`
        : choice.detail;

      const effectsEl = document.createElement('div');
      effectsEl.className = 'choice-effects';
      this.appendEffectPills(effectsEl, choice, cost);

      btn.appendChild(labelEl);
      btn.appendChild(detailEl);
      btn.appendChild(effectsEl);

      btn.addEventListener('click', () => {
        gameStore.resolveEventChoice(choice.id);
      });

      this.eventChoices.appendChild(btn);
    }
  }

  private appendEffectPills(container: HTMLElement, choice: EventChoice, cost: number): void {
    const addPill = (text: string, cls: 'eff-pos' | 'eff-neg' | 'eff-neu') => {
      const s = document.createElement('span');
      s.className = `eff-pill ${cls}`;
      s.textContent = text;
      container.appendChild(s);
    };

    if (cost > 0) {
      addPill(`-${cost} Treasury`, 'eff-neu');
    }
    const d = choice.delta;
    if (d.treasury) addPill(`${d.treasury > 0 ? '+' : ''}${d.treasury} Treasury`, d.treasury > 0 ? 'eff-pos' : 'eff-neg');
    if (d.sovereignty) addPill(`${d.sovereignty > 0 ? '+' : ''}${d.sovereignty}% Sovereignty`, d.sovereignty > 0 ? 'eff-pos' : 'eff-neg');
    if (d.civicTrust) addPill(`${d.civicTrust > 0 ? '+' : ''}${d.civicTrust}% Civic Trust`, d.civicTrust > 0 ? 'eff-pos' : 'eff-neg');
    if (d.tradeResilience) addPill(`${d.tradeResilience > 0 ? '+' : ''}${d.tradeResilience} Trade`, d.tradeResilience > 0 ? 'eff-pos' : 'eff-neg');
    if (d.industry) addPill(`+${d.industry} Industry Lv`, 'eff-pos');
    if (d.schools) addPill(`+${d.schools} Schools Lv`, 'eff-pos');
    if (d.nonAlignedPoints) addPill(`+${d.nonAlignedPoints} Non-Aligned`, 'eff-pos');
  }

  private renderEndModal(state: GameState): void {
    const pacts = gameStore.getActivePactCount();
    if (state.victory) {
      this.endKicker.textContent = '1965 · Victory & Diplomatic Legacy';
      if (state.sovereignty >= 75 && state.civicTrust >= 75 && pacts >= 3) {
        this.endTitle.textContent = 'Architect of Non-Alignment';
        this.endRankNote.textContent = 'Rank S · Bandung Pioneer';
      } else if (state.sovereignty >= 55 && state.civicTrust >= 55) {
        this.endTitle.textContent = 'Sovereign Beacon';
        this.endRankNote.textContent = 'Rank A · Independent Republic';
      } else {
        this.endTitle.textContent = 'Resilient Republic';
        this.endRankNote.textContent = 'Rank B · Hard-Won Autonomy';
      }
    } else {
      this.endKicker.textContent = `${state.year} · Diplomatic Debrief`;
      this.endTitle.textContent =
        state.sovereignty <= 0 ? 'Sovereignty Compromised' : 'Constitutional Collapse';
      this.endRankNote.textContent = 'History invites another path';
    }

    this.endDesc.textContent = state.endReason;

    const boxes = [
      { label: 'Sovereignty', val: `${state.sovereignty}%` },
      { label: 'Civic Trust', val: `${state.civicTrust}%` },
      { label: 'Trade Resil.', val: `${state.tradeResilience}` },
      { label: 'Bandung Pacts', val: `${pacts}/5` },
      { label: 'Aid Declined', val: `${state.offersDeclined}` },
      { label: 'Legacy Score', val: `${state.score}` },
    ];

    this.endSummary.innerHTML = boxes
      .map(
        (b) =>
          `<div class="summary-box"><div class="s-label">${b.label}</div><div class="s-val">${b.val}</div></div>`,
      )
      .join('');
  }
}
