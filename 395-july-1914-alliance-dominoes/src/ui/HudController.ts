import EventEmitter from 'eventemitter3';
import { MOBILIZATION_LABELS, POWER_ORDER } from '../data/scenario';
import type { GameState, PowerId } from '../types';

export interface HudCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onSelectPower: (id: PowerId) => void;
  onCoolingOff: () => void;
  onDeescalate: () => void;
  onDeterrence: () => void;
  onRailwayOrder: () => void;
  onEmergencySummit: () => void;
  onPublicPressure: (mode: 'censor' | 'appease' | 'reshuffle') => void;
  onAdvanceDay: () => void;
  onToggleMute: () => boolean;
}

export class HudController {
  private callbacks: HudCallbacks;
  private legendOpen = false;
  private toastTimer: number | null = null;

  // Cached DOM references
  private titleOverlay: HTMLElement;
  private startBtn: HTMLButtonElement;
  private hudRoot: HTMLElement;
  private dayCounter: HTMLElement;
  private tensionBar: HTMLElement;
  private tensionVal: HTMLElement;
  private stabilityBar: HTMLElement;
  private stabilityVal: HTMLElement;
  private prestigeVal: HTMLElement;
  private apPips: HTMLElement;
  private treatiesVal: HTMLElement;
  private muteBtn: HTMLButtonElement;
  private legendBtn: HTMLButtonElement;

  private calMonth: HTMLElement;
  private calNum: HTMLElement;
  private calDay: HTMLElement;
  private calFreezeBadge: HTMLElement;

  private dispatchTag: HTMLElement;
  private dispatchCause: HTMLElement;
  private dispatchHeadline: HTMLElement;
  private dispatchBody: HTMLElement;
  private defianceStrip: HTMLElement;

  private powerTabs: HTMLElement;
  private selectedTitle: HTMLElement;
  private selectedStatus: HTMLElement;
  private selectedHint: HTMLElement;

  private btnCooling: HTMLButtonElement;
  private btnDeescalate: HTMLButtonElement;
  private btnDeterrence: HTMLButtonElement;
  private btnRail: HTMLButtonElement;
  private btnSummit: HTMLButtonElement;
  private btnCensor: HTMLButtonElement;
  private btnAppease: HTMLButtonElement;
  private btnReshuffle: HTMLButtonElement;
  private btnAdvance: HTMLButtonElement;

  private legendModal: HTMLElement;
  private legendClose: HTMLButtonElement;
  private gameoverModal: HTMLElement;
  private gameoverStamp: HTMLElement;
  private gameoverTitle: HTMLElement;
  private gameoverSummary: HTMLElement;
  private gameoverStats: HTMLElement;
  private restartBtn: HTMLButtonElement;
  private toastEl: HTMLElement;

  constructor(bus: EventEmitter, callbacks: HudCallbacks) {
    this.callbacks = callbacks;

    this.titleOverlay = document.getElementById('title-overlay')!;
    this.startBtn = document.getElementById('btn-start') as HTMLButtonElement;
    this.hudRoot = document.getElementById('hud-root')!;

    this.dayCounter = document.getElementById('hud-day')!;
    this.tensionBar = document.getElementById('hud-tension-bar')!;
    this.tensionVal = document.getElementById('hud-tension-val')!;
    this.stabilityBar = document.getElementById('hud-stability-bar')!;
    this.stabilityVal = document.getElementById('hud-stability-val')!;
    this.prestigeVal = document.getElementById('hud-prestige-val')!;
    this.apPips = document.getElementById('hud-ap-pips')!;
    this.treatiesVal = document.getElementById('hud-treaties-val')!;
    this.muteBtn = document.getElementById('btn-mute') as HTMLButtonElement;
    this.legendBtn = document.getElementById('btn-legend') as HTMLButtonElement;

    this.calMonth = document.getElementById('cal-month')!;
    this.calNum = document.getElementById('cal-num')!;
    this.calDay = document.getElementById('cal-day')!;
    this.calFreezeBadge = document.getElementById('cal-freeze')!;

    this.dispatchTag = document.getElementById('dispatch-tag')!;
    this.dispatchCause = document.getElementById('dispatch-cause')!;
    this.dispatchHeadline = document.getElementById('dispatch-headline')!;
    this.dispatchBody = document.getElementById('dispatch-body')!;
    this.defianceStrip = document.getElementById('defiance-strip')!;

    this.powerTabs = document.getElementById('power-tabs')!;
    this.selectedTitle = document.getElementById('selected-power-title')!;
    this.selectedStatus = document.getElementById('selected-power-status')!;
    this.selectedHint = document.getElementById('selected-power-hint')!;

    this.btnCooling = document.getElementById('act-cooling') as HTMLButtonElement;
    this.btnDeescalate = document.getElementById('act-deescalate') as HTMLButtonElement;
    this.btnDeterrence = document.getElementById('act-deterrence') as HTMLButtonElement;
    this.btnRail = document.getElementById('act-rail') as HTMLButtonElement;
    this.btnSummit = document.getElementById('act-summit') as HTMLButtonElement;
    this.btnCensor = document.getElementById('act-censor') as HTMLButtonElement;
    this.btnAppease = document.getElementById('act-appease') as HTMLButtonElement;
    this.btnReshuffle = document.getElementById('act-reshuffle') as HTMLButtonElement;
    this.btnAdvance = document.getElementById('btn-advance') as HTMLButtonElement;

    this.legendModal = document.getElementById('legend-modal')!;
    this.legendClose = document.getElementById('btn-legend-close') as HTMLButtonElement;
    this.gameoverModal = document.getElementById('gameover-modal')!;
    this.gameoverStamp = document.getElementById('gameover-stamp')!;
    this.gameoverTitle = document.getElementById('gameover-title')!;
    this.gameoverSummary = document.getElementById('gameover-summary')!;
    this.gameoverStats = document.getElementById('gameover-stats')!;
    this.restartBtn = document.getElementById('btn-restart') as HTMLButtonElement;
    this.toastEl = document.getElementById('telegraph-toast')!;

    this.bindEvents(bus);
  }

  private bindEvents(bus: EventEmitter): void {
    this.startBtn.addEventListener('click', () => this.callbacks.onStart());
    this.restartBtn.addEventListener('click', () => this.callbacks.onRestart());

    this.btnCooling.addEventListener('click', () => this.callbacks.onCoolingOff());
    this.btnDeescalate.addEventListener('click', () => this.callbacks.onDeescalate());
    this.btnDeterrence.addEventListener('click', () => this.callbacks.onDeterrence());
    this.btnRail.addEventListener('click', () => this.callbacks.onRailwayOrder());
    this.btnSummit.addEventListener('click', () => this.callbacks.onEmergencySummit());
    this.btnCensor.addEventListener('click', () => this.callbacks.onPublicPressure('censor'));
    this.btnAppease.addEventListener('click', () => this.callbacks.onPublicPressure('appease'));
    this.btnReshuffle.addEventListener('click', () => this.callbacks.onPublicPressure('reshuffle'));
    this.btnAdvance.addEventListener('click', () => this.callbacks.onAdvanceDay());

    this.muteBtn.addEventListener('click', () => {
      const muted = this.callbacks.onToggleMute();
      this.muteBtn.textContent = muted ? 'AUDIO: OFF' : 'AUDIO: ON';
      this.muteBtn.setAttribute('aria-pressed', String(muted));
    });

    this.legendBtn.addEventListener('click', () => this.toggleLegend());
    this.legendClose.addEventListener('click', () => this.toggleLegend(false));
    this.legendModal.addEventListener('click', (e) => {
      if (e.target === this.legendModal) this.toggleLegend(false);
    });

    bus.on('toast', (msg: string) => this.showToast(msg));
  }

  setSceneReady(ready: boolean): void {
    this.startBtn.disabled = !ready;
    if (ready) {
      this.startBtn.textContent = 'OPEN TELEGRAPH DESK';
    }
  }

  toggleLegend(force?: boolean): void {
    this.legendOpen = force !== undefined ? force : !this.legendOpen;
    this.legendModal.classList.toggle('hidden', !this.legendOpen);
  }

  showToast(message: string): void {
    this.toastEl.textContent = message;
    this.toastEl.classList.add('visible');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, 2400);
  }

  render(state: GameState): void {
    const isTitle = state.screen === 'title';
    const isGameOver = state.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudRoot.classList.toggle('hidden', isTitle);
    this.gameoverModal.classList.toggle('hidden', !isGameOver);

    // Top HUD counters
    this.dayCounter.textContent = `DAY ${state.day} / ${state.maxDays}`;
    this.tensionVal.textContent = `${state.tension}%`;
    this.tensionBar.style.width = `${state.tension}%`;
    this.tensionBar.dataset.danger = state.tension >= 75 ? 'high' : state.tension >= 45 ? 'med' : 'low';

    this.stabilityVal.textContent = `${state.stability}%`;
    this.stabilityBar.style.width = `${state.stability}%`;
    this.stabilityBar.dataset.danger = state.stability <= 25 ? 'high' : state.stability <= 50 ? 'med' : 'low';

    this.prestigeVal.textContent = String(state.prestige);
    this.treatiesVal.textContent = `${state.deterrenceCount}/${state.deterrenceGoal}`;

    // AP Pips
    let pipsHtml = '';
    for (let i = 0; i < state.maxAp; i++) {
      pipsHtml += `<span class="ap-pip ${i < state.ap ? 'filled' : ''}"></span>`;
    }
    this.apPips.innerHTML = pipsHtml;

    // Corner Calendar Page
    this.calMonth.textContent = state.monthLabel;
    this.calNum.textContent = state.dayNumberLabel;
    this.calDay.textContent = `DAY ${state.day} OF ${state.maxDays}`;
    this.calFreezeBadge.classList.toggle('hidden', state.summitFreezeTurns === 0);

    // Incoming Dispatch Slip
    const d = state.currentDispatch;
    this.dispatchTag.textContent = d.tag;
    this.dispatchTag.dataset.tone = d.tone;
    if (d.cause) {
      this.dispatchCause.textContent = d.cause;
      this.dispatchCause.classList.remove('hidden');
    } else {
      this.dispatchCause.classList.add('hidden');
    }
    this.dispatchHeadline.textContent = d.headline;
    this.dispatchBody.textContent = d.body;

    if (state.defianceBanner) {
      this.defianceStrip.textContent = `DEFIANCE: ${state.defianceBanner.headline} — ${state.defianceBanner.body}`;
      this.defianceStrip.classList.remove('hidden');
    } else {
      this.defianceStrip.classList.add('hidden');
    }

    // Power quick-select strip
    if (this.powerTabs.children.length === 0) {
      for (const id of POWER_ORDER) {
        const p = state.powers[id];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'power-tab';
        btn.dataset.power = id;
        btn.addEventListener('click', () => this.callbacks.onSelectPower(id));
        this.powerTabs.appendChild(btn);
      }
    }

    Array.from(this.powerTabs.children).forEach((el) => {
      const btn = el as HTMLButtonElement;
      const id = btn.dataset.power as PowerId;
      const p = state.powers[id];
      const active = state.selectedPower === id;
      btn.classList.toggle('active', active);
      btn.classList.toggle('primed', p.primedNextTurn && state.summitFreezeTurns === 0);
      btn.classList.toggle('war', p.level >= 3);
      const shortName = p.id === 'austria' ? 'Austria' : p.name;
      btn.innerHTML = `<span class="pt-name">${shortName}</span><span class="pt-lvl lvl-${p.level}">${p.level}</span>`;
    });

    // Selected Power Action Desk
    const sp = state.powers[state.selectedPower];
    this.selectedTitle.textContent = `${sp.name} (${sp.capital})`;
    this.selectedStatus.textContent = `DIAL ${sp.level}: ${MOBILIZATION_LABELS[sp.level]}`;
    this.selectedStatus.className = `status-pill lvl-${sp.level}`;

    if (sp.deterrenceSigned) {
      this.selectedHint.textContent = 'Permanent Deterrence Treaty ratified — locked out of war dominoes.';
    } else if (sp.primedNextTurn && state.summitFreezeTurns === 0) {
      const sources = sp.primedBy.map((id) => state.powers[id].name).join(', ');
      this.selectedHint.textContent = `WARNING: Allied wire from ${sources} will escalate ${sp.name} tomorrow unless sealed!`;
    } else if (sp.level === 2) {
      this.selectedHint.textContent =
        sp.coolingOffTurns > 0
          ? `Cooling-Off Seal active (${sp.coolingOffTurns}d). Rail timetable paused.`
          : 'Fixed rail timetable active! Halt rails or de-escalate before Full War.';
    } else if (sp.coolingOffTurns > 0) {
      this.selectedHint.textContent = `Cooling-Off Wax Seal active for ${sp.coolingOffTurns} more day(s).`;
    } else {
      this.selectedHint.textContent = 'Select a telegraph action or advance the calendar day.';
    }

    // Button states & dynamic labels
    this.btnCooling.disabled =
      state.ap < 1 || sp.deterrenceSigned || sp.coolingOffTurns >= 2;

    this.btnDeescalate.disabled =
      state.ap < 2 || sp.level === 0 || (sp.level === 3 && state.summitFreezeTurns === 0);

    this.btnDeterrence.disabled =
      state.ap < 3 || sp.deterrenceSigned || sp.level > 1;

    if (sp.level === 2) {
      this.btnRail.innerHTML = `<span>Halt Rail Schedule</span><small>1 AP • Pause War</small>`;
      this.btnRail.disabled = state.ap < 1;
    } else {
      this.btnRail.innerHTML = `<span>Show of Force</span><small>1 AP • +Stab / +Dial</small>`;
      this.btnRail.disabled = state.ap < 1 || sp.level >= 2 || sp.deterrenceSigned;
    }

    this.btnSummit.disabled =
      state.ap < 2 || state.summitFreezeTurns > 0 || state.summitCooldown > 0;
    this.btnSummit.innerHTML =
      state.summitFreezeTurns > 0
        ? `<span>Summit Active</span><small>Troops Frozen</small>`
        : state.summitCooldown > 0
        ? `<span>Emergency Summit</span><small>Wait ${state.summitCooldown}d</small>`
        : `<span>Emergency Summit</span><small>2 AP • Freeze 1d</small>`;

    this.btnCensor.disabled = state.ap < 1;
    this.btnAppease.disabled = state.ap < 1;
    this.btnReshuffle.disabled = state.ap < 2;

    this.btnAdvance.textContent =
      state.day >= state.maxDays - 1 ? 'FINAL DAY ->' : `ADVANCE TO DAY ${state.day + 1} ->`;

    // Game Over Modal
    if (isGameOver) {
      const isWin =
        state.outcome === 'victory_peace' || state.outcome === 'victory_deterrence';
      this.gameoverStamp.textContent = isWin ? 'PEACE PRESERVED' : 'CRISIS LOST';
      this.gameoverStamp.dataset.win = String(isWin);
      this.gameoverTitle.textContent = state.outcomeTitle;
      this.gameoverSummary.textContent = state.outcomeSummary;
      this.gameoverStats.innerHTML = `
        <div><span>Date Reached</span><strong>${state.dateLabel} (Day ${state.day})</strong></div>
        <div><span>Deterrence Accords</span><strong>${state.deterrenceCount} / ${state.deterrenceGoal}</strong></div>
        <div><span>Global Tension</span><strong>${state.tension}%</strong></div>
        <div><span>Diplomatic Score</span><strong>${state.score}</strong></div>
      `;
    }
  }
}
