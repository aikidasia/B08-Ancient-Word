import { MAP_NODES, RESOURCE_INFO, ZONE_IDS } from '../data/worldConfig';
import { GameStateSnapshot, RouteOption, TradeOrder, ZoneId } from '../types';
import { sound } from './sound';

export interface HudCallbacks {
  onStartGame: () => void;
  onRestartGame: () => void;
  onContinueEndless: () => void;
  onSelectOrder: (orderId: number) => void;
  onCloseQuipu: () => void;
  onSelectRoute: (routeId: string) => void;
  onDispatch: (encodedQty: number, routeId: string) => void;
  onPauseChange: (paused: boolean) => void;
}

export class HudController {
  private callbacks: HudCallbacks;
  private activeOrder: TradeOrder | null = null;
  private activeRoutes: RouteOption[] = [];
  private selectedRouteId = '';
  private digits = { hundreds: 0, tens: 0, ones: 0 };
  private toastTimer: number | null = null;
  private boundKeyHandler: (e: KeyboardEvent) => void;

  // Cached DOM nodes
  private titleOverlay = document.getElementById('title-overlay')!;
  private helpOverlay = document.getElementById('help-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;
  private hudTop = document.getElementById('hud-top')!;
  private bottomBar = document.getElementById('bottom-bar')!;
  private quipuDrawer = document.getElementById('quipu-drawer')!;
  private eventToast = document.getElementById('event-toast')!;

  private seasonPill = document.getElementById('season-pill')!;
  private seasonTitle = document.getElementById('season-title')!;
  private seasonProgress = document.getElementById('season-progress')!;
  private hudScore = document.getElementById('hud-score')!;
  private hudAccuracy = document.getElementById('hud-accuracy')!;
  private hudStreak = document.getElementById('hud-streak')!;
  private ordersDock = document.getElementById('orders-dock')!;
  private shortcutText = document.getElementById('shortcut-text')!;
  private btnMute = document.getElementById('btn-mute')!;

  private quipuOrderTitle = document.getElementById('quipu-order-title')!;
  private quipuOrderSub = document.getElementById('quipu-order-sub')!;
  private quipuTargetVal = document.getElementById('quipu-target-val')!;
  private quipuEncodedVal = document.getElementById('quipu-encoded-val')!;
  private routeOptionsEl = document.getElementById('route-options')!;

  private endCrest = document.getElementById('end-crest')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endScore = document.getElementById('end-score')!;
  private endBest = document.getElementById('end-best')!;
  private endAccuracy = document.getElementById('end-accuracy')!;
  private endDeliveries = document.getElementById('end-deliveries')!;
  private btnEndless = document.getElementById('btn-endless')!;

  constructor(callbacks: HudCallbacks) {
    this.callbacks = callbacks;
    this.boundKeyHandler = this.handleKeyDown.bind(this);
    this.bindEvents();
  }

  private bindEvents(): void {
    document.getElementById('btn-start')?.addEventListener('click', () => {
      void sound.initAndPlayBgm();
      sound.play('ui', 0.7);
      this.callbacks.onStartGame();
    });

    document.getElementById('btn-restart')?.addEventListener('click', () => {
      void sound.initAndPlayBgm();
      sound.play('ui', 0.7);
      this.callbacks.onRestartGame();
    });

    this.btnEndless.addEventListener('click', () => {
      sound.play('ui', 0.7);
      this.callbacks.onContinueEndless();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = sound.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
      sound.play('ui', 0.6);
      this.helpOverlay.classList.remove('hidden');
      this.callbacks.onPauseChange(true);
    });

    document.getElementById('btn-close-help')?.addEventListener('click', () => {
      sound.play('ui', 0.6);
      this.helpOverlay.classList.add('hidden');
      this.callbacks.onPauseChange(false);
    });

    document.getElementById('btn-close-quipu')?.addEventListener('click', () => {
      sound.play('ui', 0.6);
      this.closeQuipuDrawer();
      this.callbacks.onCloseQuipu();
    });

    document.getElementById('btn-dispatch')?.addEventListener('click', () => {
      this.triggerDispatch();
    });

    // Knot +/- buttons
    document.querySelectorAll<HTMLButtonElement>('.knot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tier = btn.dataset.tier as 'hundreds' | 'tens' | 'ones';
        const delta = Number(btn.dataset.delta || '0');
        this.adjustDigit(tier, delta);
      });
    });

    // Direct tap on bead strip adds a knot (wraps 9 -> 0)
    (['hundreds', 'tens', 'ones'] as const).forEach((tier) => {
      document.getElementById(`beads-${tier}`)?.addEventListener('click', () => {
        const next = (this.digits[tier] + 1) % 10;
        const delta = next - this.digits[tier];
        this.adjustDigit(tier, delta);
      });
    });

    window.addEventListener('keydown', this.boundKeyHandler);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (this.quipuDrawer.classList.contains('hidden') || !this.activeOrder) return;
    const key = e.key.toLowerCase();
    if (key === 'q') this.adjustDigit('hundreds', 1);
    else if (key === 'a') this.adjustDigit('hundreds', -1);
    else if (key === 'w') this.adjustDigit('tens', 1);
    else if (key === 's') this.adjustDigit('tens', -1);
    else if (key === 'e') this.adjustDigit('ones', 1);
    else if (key === 'd') this.adjustDigit('ones', -1);
    else if (key === 'enter' || key === ' ') {
      e.preventDefault();
      this.triggerDispatch();
    } else if (key === 'escape') {
      this.closeQuipuDrawer();
      this.callbacks.onCloseQuipu();
    }
  }

  private adjustDigit(tier: 'hundreds' | 'tens' | 'ones', delta: number): void {
    const prev = this.digits[tier];
    const next = Math.max(0, Math.min(9, prev + delta));
    if (next === prev) return;
    this.digits[tier] = next;
    sound.play(next > prev ? 'knot_tie' : 'knot_untie', 0.78, 0.06);
    if (navigator.vibrate) navigator.vibrate(10);
    this.renderQuipuCord();
  }

  public setEncodedDigitsForTest(value: number): void {
    const clamped = Math.max(0, Math.min(999, Math.round(value)));
    this.digits.hundreds = Math.floor(clamped / 100);
    this.digits.tens = Math.floor((clamped % 100) / 10);
    this.digits.ones = clamped % 10;
    this.renderQuipuCord();
  }

  public triggerDispatch(): void {
    if (!this.activeOrder) return;
    const chosen = this.activeRoutes.find((r) => r.id === this.selectedRouteId);
    if (!chosen || chosen.blocked) {
      this.showToast('Selected bridge is collapsed! Choose a Tambo detour or shortcut.', 'warn');
      sound.play('deliver_bad', 0.65);
      return;
    }
    const encoded = this.digits.hundreds * 100 + this.digits.tens * 10 + this.digits.ones;
    this.callbacks.onDispatch(encoded, chosen.id);
    this.closeQuipuDrawer();
  }

  public showTitle(): void {
    this.titleOverlay.classList.remove('hidden');
    this.hudTop.classList.add('hidden');
    this.bottomBar.classList.add('hidden');
    this.endOverlay.classList.add('hidden');
    this.helpOverlay.classList.add('hidden');
    this.closeQuipuDrawer();
  }

  public showPlaying(): void {
    this.titleOverlay.classList.add('hidden');
    this.endOverlay.classList.add('hidden');
    this.helpOverlay.classList.add('hidden');
    this.hudTop.classList.remove('hidden');
    this.bottomBar.classList.remove('hidden');
    this.btnMute.textContent = sound.isMuted() ? '🔇' : '🔊';
  }

  public showEndScreen(victory: boolean, state: GameStateSnapshot, reason: string): void {
    this.closeQuipuDrawer();
    this.endOverlay.classList.remove('hidden');
    if (victory) {
      this.endCrest.textContent = 'Master Quipucamayoc Commendation';
      this.endTitle.textContent = 'Andes Sustained Through El Niño!';
      this.endDesc.textContent = reason;
      this.btnEndless.classList.remove('hidden');
    } else {
      this.endCrest.textContent = 'Provincial Famine Report';
      this.endTitle.textContent = 'Storehouse Reserves Exhausted';
      this.endDesc.textContent = reason;
      this.btnEndless.classList.add('hidden');
    }
    this.endScore.textContent = String(state.score);
    this.endBest.textContent = String(state.highScore);
    this.endAccuracy.textContent = `${state.accuracyPct}%`;
    this.endDeliveries.textContent = `${state.deliveriesCompleted} / ${state.bestStreak}`;
  }

  public openQuipuDrawer(order: TradeOrder, routes: RouteOption[]): void {
    this.activeOrder = order;
    this.activeRoutes = routes;
    this.digits = { hundreds: 0, tens: 0, ones: 0 };

    // Auto-select fastest non-blocked route
    const bestOpen = routes
      .filter((r) => !r.blocked)
      .sort((a, b) => a.effectiveSeconds - b.effectiveSeconds)[0];
    this.selectedRouteId = bestOpen ? bestOpen.id : (routes[0]?.id ?? '');

    const fromNode = MAP_NODES[order.from];
    const toNode = MAP_NODES[order.to];
    const res = RESOURCE_INFO[order.resource];
    this.quipuOrderTitle.textContent = `Quipu Cord #${order.id}`;
    this.quipuOrderSub.textContent = `${fromNode.shortName} → ${toNode.shortName} · ${res.name}`;
    this.quipuTargetVal.textContent = String(order.targetQty);

    this.renderQuipuCord();
    this.renderRouteOptions();
    this.quipuDrawer.classList.remove('hidden');
    if (this.selectedRouteId) {
      this.callbacks.onSelectRoute(this.selectedRouteId);
    }
  }

  public refreshOpenRoutes(routes: RouteOption[]): void {
    if (!this.activeOrder || this.quipuDrawer.classList.contains('hidden')) return;
    this.activeRoutes = routes;
    const current = routes.find((r) => r.id === this.selectedRouteId);
    if (!current || current.blocked) {
      const bestOpen = routes
        .filter((r) => !r.blocked)
        .sort((a, b) => a.effectiveSeconds - b.effectiveSeconds)[0];
      if (bestOpen) {
        this.selectedRouteId = bestOpen.id;
        this.callbacks.onSelectRoute(bestOpen.id);
      }
    }
    this.renderRouteOptions();
  }

  public closeQuipuDrawer(): void {
    this.activeOrder = null;
    this.activeRoutes = [];
    this.quipuDrawer.classList.add('hidden');
  }

  public isQuipuOpen(): boolean {
    return !this.quipuDrawer.classList.contains('hidden');
  }

  private renderQuipuCord(): void {
    const encoded = this.digits.hundreds * 100 + this.digits.tens * 10 + this.digits.ones;
    this.quipuEncodedVal.textContent = String(encoded).padStart(3, '0');
    const isExact = this.activeOrder !== null && encoded === this.activeOrder.targetQty;
    this.quipuEncodedVal.classList.toggle('exact-match', isExact);

    (['hundreds', 'tens', 'ones'] as const).forEach((tier) => {
      const count = this.digits[tier];
      const digitEl = document.getElementById(`digit-${tier}`);
      if (digitEl) digitEl.textContent = String(count);

      const beadsEl = document.getElementById(`beads-${tier}`);
      if (!beadsEl) return;
      beadsEl.innerHTML = '';
      if (count === 0) {
        const empty = document.createElement('span');
        empty.className = 'knot-empty';
        empty.textContent = '0 (un-knotted)';
        beadsEl.appendChild(empty);
      } else {
        for (let i = 0; i < count; i++) {
          const bead = document.createElement('span');
          bead.className = `knot-bead ${tier}`;
          beadsEl.appendChild(bead);
        }
      }
    });
  }

  private renderRouteOptions(): void {
    this.routeOptionsEl.innerHTML = '';
    for (const route of this.activeRoutes) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'route-option';
      if (route.id === this.selectedRouteId) btn.classList.add('selected');
      if (route.blocked) btn.classList.add('blocked');

      const left = document.createElement('span');
      left.textContent = `${route.label} (${route.effectiveSeconds.toFixed(1)}s)`;
      const tag = document.createElement('span');
      tag.className = `route-tag ${route.statusClass}`;
      tag.textContent = route.statusTag;

      btn.appendChild(left);
      btn.appendChild(tag);

      btn.addEventListener('click', () => {
        if (route.blocked) {
          sound.play('deliver_bad', 0.55);
          this.showToast('Bridge collapsed! Pick a Tambo detour or shortcut.', 'warn');
          return;
        }
        sound.play('ui', 0.6);
        this.selectedRouteId = route.id;
        this.renderRouteOptions();
        this.callbacks.onSelectRoute(route.id);
      });

      this.routeOptionsEl.appendChild(btn);
    }
  }

  public updateHud(state: GameStateSnapshot, orders: TradeOrder[]): void {
    this.seasonTitle.textContent = `Season ${state.season} · ${state.seasonName}`;
    this.seasonProgress.textContent = `${state.seasonDeliveries} / ${state.seasonTarget}`;
    this.seasonPill.classList.toggle('el-nino', state.isElNino);

    this.hudScore.textContent = String(state.score);
    this.hudAccuracy.textContent = `${state.accuracyPct}%`;
    this.hudStreak.textContent = String(state.streak);

    for (const z of ZONE_IDS) {
      const pct = Math.max(0, Math.min(100, Math.round(state.reserves[z])));
      const valEl = document.getElementById(`res-${z}`);
      const barEl = document.getElementById(`bar-${z}`);
      const gaugeEl = document.querySelector<HTMLElement>(`.zone-gauge[data-zone="${z}"]`);
      if (valEl) valEl.textContent = `${pct}%`;
      if (barEl) {
        barEl.style.width = `${pct}%`;
        barEl.style.background =
          pct <= 25 ? '#e04838' : pct <= 50 ? '#e2a738' : MAP_NODES[z].accentColor;
      }
      if (gaugeEl) {
        gaugeEl.classList.toggle('critical', pct <= 25);
      }
    }

    // Shortcut progress indicator
    if (state.unlockedShortcuts.length === 0) {
      this.shortcutText.textContent = `Streak ${state.streak}/2: Unlock High Ridge Shortcut`;
    } else if (state.unlockedShortcuts.length === 1) {
      this.shortcutText.textContent = `High Ridge Open · Streak ${state.streak}/4: Condor Pass`;
    } else {
      this.shortcutText.textContent = 'All Secret Andean Shortcuts Open!';
    }

    // Active orders dock (only show orders not yet in transit)
    const waitingOrders = orders.filter((o) => !o.inTransit);
    this.ordersDock.innerHTML = '';
    if (waitingOrders.length === 0) {
      const calm = document.createElement('div');
      calm.className = 'andean-card';
      calm.style.padding = '8px 12px';
      calm.style.fontSize = '12px';
      calm.style.color = '#c8d3e6';
      calm.textContent = 'Chasquis en route · Next Qollqa request arriving soon...';
      this.ordersDock.appendChild(calm);
    } else {
      for (const order of waitingOrders) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'order-chip';
        if (order.urgent || order.timeLeft <= 12) chip.classList.add('urgent');
        if (this.activeOrder?.id === order.id) chip.classList.add('selected');

        const qty = document.createElement('span');
        qty.className = 'order-qty-badge';
        qty.textContent = String(order.targetQty);

        const meta = document.createElement('div');
        meta.className = 'order-meta';
        const routeLbl = document.createElement('span');
        routeLbl.className = 'order-route-lbl';
        routeLbl.textContent = `${MAP_NODES[order.from].shortName} → ${MAP_NODES[order.to].shortName}`;
        const timerLbl = document.createElement('span');
        timerLbl.className = 'order-timer-lbl';
        timerLbl.textContent = `${RESOURCE_INFO[order.resource].name} · ${Math.ceil(order.timeLeft)}s`;

        meta.appendChild(routeLbl);
        meta.appendChild(timerLbl);
        chip.appendChild(qty);
        chip.appendChild(meta);

        chip.addEventListener('click', () => {
          sound.play('ui', 0.65);
          this.callbacks.onSelectOrder(order.id);
        });

        this.ordersDock.appendChild(chip);
      }
    }
  }

  public showToast(msg: string, tone: 'good' | 'warn' | 'info' = 'info'): void {
    this.eventToast.textContent = msg;
    this.eventToast.className = `visible toast-${tone}`;
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.eventToast.classList.remove('visible');
    }, 3400);
  }

  public destroy(): void {
    window.removeEventListener('keydown', this.boundKeyHandler);
  }
}
