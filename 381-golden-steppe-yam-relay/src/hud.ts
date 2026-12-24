import { COSTS } from './mapData';
import { BanditEntity, CourierEntity, HudSnapshot, StationState } from './types';

export interface HudCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onContinueEndless: () => void;
  onTogglePause: () => void;
  onToggleSpeed: () => void;
  onToggleMute: () => void;
  onDismissHint: () => void;
  onCloseInspector: () => void;
  onBuildStation: (nodeId: string) => void;
  onRestockFodder: (nodeId: string) => void;
  onStokeWarmth: (nodeId: string) => void;
  onDispatchRepair: (nodeId: string) => void;
  onUpgradeStation: (nodeId: string) => void;
  onIssuePaiza: (courierId: string) => void;
  onFocusCourier: (courierId: string) => void;
  onPatrolBandit: (banditId: string) => void;
}

const TUTORIAL_STEPS = [
  'Click a dashed Yam site on the steppe (like Dzungaria Pass) to build a horse-exchange station (55 Ag).',
  'Click a courier or click "Paiza (25 Ag)" on a dispatch card for +30% speed and bandit immunity.',
  'Watch station Fodder & Winter Warmth — click any Yam station to restock, stoke hearths, or send a Repair Crew!',
];

export class HudController {
  private cb: HudCallbacks;
  private uiLayer = document.getElementById('ui-layer')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;
  private statSilver = document.getElementById('stat-silver')!;
  private statProsperity = document.getElementById('stat-prosperity')!;
  private statMandate = document.getElementById('stat-mandate')!;
  private statSeason = document.getElementById('stat-season')!;
  private seasonBar = document.getElementById('season-bar')!;
  private btnSpeed = document.getElementById('btn-speed')!;
  private btnPause = document.getElementById('btn-pause')!;
  private btnMute = document.getElementById('btn-mute')!;
  private hintBanner = document.getElementById('hint-banner')!;
  private hintStepTag = document.getElementById('hint-step-tag')!;
  private hintText = document.getElementById('hint-text')!;
  private alertToast = document.getElementById('alert-toast')!;
  private dispatchList = document.getElementById('dispatch-list')!;
  private inspectorCard = document.getElementById('inspector-card')!;
  private inspTitle = document.getElementById('insp-title')!;
  private inspSub = document.getElementById('insp-sub')!;
  private inspMeters = document.getElementById('insp-meters')!;
  private inspActions = document.getElementById('insp-actions')!;

  private endCrest = document.getElementById('end-crest')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endProsperity = document.getElementById('end-prosperity')!;
  private endDelivered = document.getElementById('end-delivered')!;
  private endStations = document.getElementById('end-stations')!;
  private btnEndless = document.getElementById('btn-endless')!;

  private toastTimeout: number | null = null;
  private hintDismissed = false;
  private lastDispatchKey = '';
  private lastInspectorKey = '';

  constructor(callbacks: HudCallbacks) {
    this.cb = callbacks;
    this.bindEvents();
  }

  private bindEvents(): void {
    const startBtn = document.getElementById('btn-start')!;
    startBtn.addEventListener('click', () => this.cb.onStart());

    document.getElementById('btn-restart')!.addEventListener('click', () => this.cb.onRestart());
    this.btnEndless.addEventListener('click', () => this.cb.onContinueEndless());
    this.btnPause.addEventListener('click', () => this.cb.onTogglePause());
    this.btnSpeed.addEventListener('click', () => this.cb.onToggleSpeed());
    this.btnMute.addEventListener('click', () => this.cb.onToggleMute());
    document.getElementById('hint-close')!.addEventListener('click', () => {
      this.hintDismissed = true;
      this.hintBanner.classList.add('hud-hidden');
      this.cb.onDismissHint();
    });
    document.getElementById('insp-close')!.addEventListener('click', () => this.cb.onCloseInspector());
  }

  public resetTutorialVisibility(): void {
    this.hintDismissed = false;
  }

  public showToast(message: string, kind: 'warn' | 'info' | 'success' = 'warn'): void {
    this.alertToast.textContent = message;
    this.alertToast.className = `visible ${kind === 'warn' ? '' : kind}`.trim();
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.alertToast.classList.remove('visible');
    }, 3200);
  }

  public render(snap: HudSnapshot): void {
    if (snap.screen === 'title') {
      this.titleOverlay.classList.remove('hud-hidden');
      this.uiLayer.classList.add('hud-hidden');
      this.endOverlay.classList.add('hud-hidden');
      return;
    }

    this.titleOverlay.classList.add('hud-hidden');
    this.uiLayer.classList.remove('hud-hidden');

    if (snap.screen === 'victory' || snap.screen === 'gameover') {
      this.endOverlay.classList.remove('hud-hidden');
      if (snap.screen === 'victory') {
        this.endCrest.textContent = 'Imperial Victory';
        this.endTitle.textContent = 'Pax Mongolica Achieved!';
        this.endDesc.textContent =
          'Your Yam relay unites Eurasia in rapid intelligence and booming Silk Road trade.';
        this.btnEndless.classList.remove('hud-hidden');
      } else {
        this.endCrest.textContent = 'Mandate Collapsed';
        this.endTitle.textContent = 'The Yam Has Fallen Silent';
        this.endDesc.textContent =
          'Supply gaps and banditry broke the imperial relay. Rebuild stronger stations and guard urgent decrees.';
        this.btnEndless.classList.add('hud-hidden');
      }
      this.endProsperity.textContent = String(Math.round(snap.prosperity));
      this.endDelivered.textContent = String(snap.deliveredCount);
      this.endStations.textContent = `${snap.builtStations}/${snap.totalYamSites}`;
    } else {
      this.endOverlay.classList.add('hud-hidden');
    }

    // Top bar stats
    this.statSilver.textContent = `${Math.floor(snap.silver)} Ag`;
    this.statProsperity.textContent = snap.endlessMode
      ? `${Math.floor(snap.prosperity)}`
      : `${Math.floor(snap.prosperity)} / ${snap.prosperityGoal}`;
    this.statMandate.textContent = `${Math.round(snap.mandate)}%`;
    this.statMandate.className =
      'stat-value ' +
      (snap.mandate >= 60 ? 'mandate-ok' : snap.mandate >= 30 ? 'mandate-warn' : 'mandate-crit');

    const blizzardTag = snap.blizzardActive ? ' ❄' : '';
    this.statSeason.textContent = `${snap.season} Y${snap.year}${blizzardTag}`;
    this.seasonBar.style.width = `${Math.round(snap.seasonProgress * 100)}%`;

    this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
    this.btnSpeed.classList.toggle('active', snap.speedMultiplier > 1);
    this.btnPause.textContent = snap.paused ? 'Resume' : 'Pause';
    this.btnPause.classList.toggle('active', snap.paused);
    this.btnMute.textContent = snap.muted ? 'Muted' : 'Sound';
    this.btnMute.classList.toggle('active', snap.muted);

    // Tutorial banner
    if (!this.hintDismissed && snap.tutorialStep < TUTORIAL_STEPS.length && snap.screen === 'playing') {
      this.hintBanner.classList.remove('hud-hidden');
      this.hintStepTag.textContent = `STEP ${snap.tutorialStep + 1}/3`;
      this.hintText.textContent = TUTORIAL_STEPS[snap.tutorialStep];
    } else {
      this.hintBanner.classList.add('hud-hidden');
    }

    this.renderDispatches(snap.couriers, snap.silver);
    this.renderInspector(snap.selectedNode, snap.selectedBandit, snap.silver);
  }

  private renderDispatches(couriers: CourierEntity[], silver: number): void {
    const key = couriers
      .map((c) => `${c.id}:${Math.ceil(c.timeLeft)}:${c.hasPaiza ? 1 : 0}:${c.exhausted ? 1 : 0}:${silver >= COSTS.issuePaiza ? 1 : 0}`)
      .join('|');
    if (key === this.lastDispatchKey) return;
    this.lastDispatchKey = key;

    this.dispatchList.innerHTML = '';
    if (couriers.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'dispatch-card';
      empty.innerHTML = '<div class="dispatch-route">Awaiting next imperial dispatch...</div>';
      this.dispatchList.appendChild(empty);
      return;
    }

    for (const c of couriers.slice(0, 4)) {
      const card = document.createElement('div');
      card.className = `dispatch-card ${c.type}`;

      const head = document.createElement('div');
      head.className = 'dispatch-head';
      const title = document.createElement('span');
      title.textContent = c.label;
      const timer = document.createElement('span');
      timer.className = `dispatch-timer ${c.timeLeft < 12 ? 'urgent' : ''}`;
      timer.textContent = `${Math.ceil(c.timeLeft)}s`;
      head.append(title, timer);

      const route = document.createElement('div');
      route.className = 'dispatch-route';
      const destId = c.path[c.path.length - 1] ?? '';
      const destName = destId.charAt(0).toUpperCase() + destId.slice(1);
      route.textContent = c.exhausted
        ? `Tired horse -> ${destName}`
        : `To ${destName} (${Math.round(c.stamina)}% stam)`;

      const btn = document.createElement('button');
      btn.className = `dispatch-btn ${c.hasPaiza ? 'issued' : ''}`;
      if (c.hasPaiza) {
        btn.textContent = 'Silver Paiza Active';
        btn.disabled = true;
      } else {
        btn.textContent = `Issue Paiza (${COSTS.issuePaiza} Ag)`;
        btn.disabled = silver < COSTS.issuePaiza;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.cb.onIssuePaiza(c.id);
        });
      }

      card.addEventListener('click', () => this.cb.onFocusCourier(c.id));
      card.append(head, route, btn);
      this.dispatchList.appendChild(card);
    }
  }

  private renderInspector(node: StationState | null, bandit: BanditEntity | null, silver: number): void {
    const key = node
      ? `N:${node.id}:${node.built}:${node.level}:${Math.round(node.fodder)}:${Math.round(node.warmth)}:${node.repairIncoming}:${node.underBlizzard}:${Math.floor(silver / 5)}`
      : bandit
        ? `B:${bandit.id}:${Math.floor(silver / 5)}`
        : 'NONE';

    if (key === this.lastInspectorKey) return;
    this.lastInspectorKey = key;

    if (!node && !bandit) {
      this.inspectorCard.classList.add('hud-hidden');
      return;
    }

    this.inspectorCard.classList.remove('hud-hidden');
    this.inspMeters.innerHTML = '';
    this.inspActions.innerHTML = '';

    if (bandit) {
      this.inspTitle.textContent = 'Steppe Bandit Raiders';
      this.inspSub.textContent = 'Ambushes couriers without a Silver Paiza';
      const btn = this.makeBtn(`Send Patrol (${COSTS.patrolBandit} Ag)`, 'danger', silver < COSTS.patrolBandit, () =>
        this.cb.onPatrolBandit(bandit.id),
      );
      this.inspActions.appendChild(btn);
      return;
    }

    if (!node) return;
    this.inspTitle.textContent = node.name + (node.level > 1 ? ' ★' : '');

    if (node.kind !== 'yam') {
      this.inspSub.textContent = `${node.subtitle} • Unlimited fresh horses & repair crews`;
      return;
    }

    if (!node.built) {
      this.inspSub.textContent = `${node.subtitle} • Unbuilt Yam Relay Site`;
      const buildBtn = this.makeBtn(`Build Yam (${COSTS.buildStation} Ag)`, '', silver < COSTS.buildStation, () =>
        this.cb.onBuildStation(node.id),
      );
      this.inspActions.appendChild(buildBtn);
      return;
    }

    this.inspSub.textContent = node.underBlizzard
      ? `${node.subtitle} • Blizzard! Warmth dropping`
      : `${node.subtitle} • Level ${node.level} Yam Relay`;

    const fodderPct = Math.round((node.fodder / node.maxFodder) * 100);
    const warmthPct = Math.round(node.warmth);

    this.inspMeters.appendChild(this.makeMeter('Fodder', fodderPct, 'fodder'));
    this.inspMeters.appendChild(this.makeMeter('Warmth', warmthPct, 'warmth'));

    const fodderBtn = this.makeBtn(
      `Fodder (${COSTS.restockFodder} Ag)`,
      '',
      silver < COSTS.restockFodder || node.fodder >= node.maxFodder - 2,
      () => this.cb.onRestockFodder(node.id),
    );
    const hearthBtn = this.makeBtn(
      `Hearth (${COSTS.stokeWarmth} Ag)`,
      '',
      silver < COSTS.stokeWarmth || node.warmth >= 98,
      () => this.cb.onStokeWarmth(node.id),
    );
    const repairBtn = this.makeBtn(
      node.repairIncoming ? 'Crew En Route' : `Repair Crew (${COSTS.dispatchRepair} Ag)`,
      'secondary',
      silver < COSTS.dispatchRepair || node.repairIncoming,
      () => this.cb.onDispatchRepair(node.id),
    );

    this.inspActions.append(fodderBtn, hearthBtn, repairBtn);

    if (node.level === 1) {
      const upBtn = this.makeBtn(`Upgrade (${COSTS.upgradeStation} Ag)`, 'secondary', silver < COSTS.upgradeStation, () =>
        this.cb.onUpgradeStation(node.id),
      );
      this.inspActions.appendChild(upBtn);
    }
  }

  private makeMeter(label: string, pct: number, cls: string): HTMLElement {
    const row = document.createElement('div');
    row.className = 'meter-row';
    row.innerHTML = `
      <span class="meter-label">${label}</span>
      <div class="meter-track"><div class="meter-fill ${cls}" style="width:${Math.max(0, Math.min(100, pct))}%"></div></div>
      <span class="meter-num">${pct}%</span>
    `;
    return row;
  }

  private makeBtn(label: string, extraClass: string, disabled: boolean, onClick: () => void): HTMLButtonElement {
    const b = document.createElement('button');
    b.className = `cmd-btn ${extraClass}`.trim();
    b.textContent = label;
    b.disabled = disabled;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick();
    });
    return b;
  }
}
