import { AudioController } from '../audio';
import { PORTS, RATION_EFFECTS } from '../data';
import { GameSimulation } from '../simulation';
import {
  CargoType,
  FormationType,
  IndustrialAllocation,
  LaneId,
  RationLevel,
  SimEvent,
  TheaterId,
  Vec2,
} from '../types';

export class HudController {
  public selectedTheater: TheaterId = 'UK';
  public selectedLane: LaneId = 'CENTER';
  public selectedCargo: CargoType = 'SUPPLIES';
  public selectedEscorts = 1;
  public selectedFormation: FormationType = 'TIGHT';
  public reconMode = false;
  public selectedConvoyId: number | null = null;

  private activeTab: 'dispatch' | 'cipher' | 'homefront' | 'theaters' = 'dispatch';
  private lastUiSync = 0;

  constructor(
    private readonly sim: GameSimulation,
    private readonly audio: AudioController
  ) {
    this.bindDomControls();
    this.sim.on('stateChanged', () => this.render(false));
    this.sim.on('event', (ev: SimEvent) => this.handleSimEvent(ev));
    this.render(true);
  }

  private el<T extends HTMLElement>(id: string): T {
    return document.getElementById(id) as T;
  }

  private bindDomControls(): void {
    // Title / Start
    const startAction = () => {
      this.sim.startGame();
      this.render(true);
      void this.audio.initAndUnlock().then(() => {
        this.audio.playSfx('wood_clack');
      });
    };
    this.el('btn-start-game').addEventListener('click', startAction);

    // Restart
    this.el('btn-restart-game').addEventListener('click', () => {
      this.audio.playSfx('paper_rustle');
      this.reconMode = false;
      this.selectedConvoyId = null;
      this.sim.reset('playing');
      this.render(true);
    });

    // Help modal
    this.el('btn-help').addEventListener('click', () => {
      this.audio.playSfx('paper_rustle');
      this.el('help-modal').classList.remove('hidden');
    });
    this.el('btn-close-help').addEventListener('click', () => {
      this.audio.playSfx('paper_rustle');
      this.el('help-modal').classList.add('hidden');
    });

    // Mute toggle
    this.el('btn-mute').addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.el('btn-mute').textContent = muted ? 'MUTE' : 'SFX';
    });

    // Speed controls
    this.el('btn-pause').addEventListener('click', () => {
      this.audio.playSfx('cipher_click');
      this.sim.setPaused(!this.sim.paused);
    });
    this.el('btn-speed-1').addEventListener('click', () => {
      this.audio.playSfx('cipher_click');
      this.sim.setSpeed(1);
    });
    this.el('btn-speed-2').addEventListener('click', () => {
      this.audio.playSfx('cipher_click');
      this.sim.setSpeed(2);
    });

    // Desk tabs
    document.querySelectorAll<HTMLButtonElement>('.desk-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab as typeof this.activeTab;
        if (!tab) return;
        this.audio.playSfx('paper_rustle', { volume: 0.45 });
        this.setActiveTab(tab);
      });
    });

    // Mobile drawer toggle
    const desk = this.el('ops-desk');
    this.el('desk-toggle-mobile').addEventListener('click', () => {
      this.audio.playSfx('paper_rustle', { volume: 0.5 });
      desk.classList.toggle('drawer-open');
    });

    // Theater selection
    this.bindButtonGroup('theater-select-group', 'theater', (val) => {
      this.setSelectedTheater(val as TheaterId);
    });

    // Lane selection
    this.bindButtonGroup('lane-select-group', 'lane', (val) => {
      this.setSelectedLane(val as LaneId);
    });

    // Cargo selection
    this.bindButtonGroup('cargo-select-group', 'cargo', (val) => {
      this.selectedCargo = val as CargoType;
      this.audio.playSfx('wood_clack', { volume: 0.45 });
      this.render(true);
    });

    // Escort count
    this.bindButtonGroup('escort-select-group', 'escorts', (val) => {
      this.selectedEscorts = Number(val);
      this.audio.playSfx('wood_clack', { volume: 0.45 });
      this.render(true);
    });

    // Formation
    this.bindButtonGroup('formation-select-group', 'formation', (val) => {
      this.selectedFormation = val as FormationType;
      this.audio.playSfx('wood_clack', { volume: 0.45 });
      this.render(true);
    });

    // Dispatch convoy
    this.el('btn-dispatch-convoy').addEventListener('click', () => {
      const convoy = this.sim.dispatchConvoy(
        this.selectedTheater,
        this.selectedLane,
        this.selectedCargo,
        this.selectedEscorts,
        this.selectedFormation
      );
      if (convoy) {
        this.audio.playSfx('wood_clack');
        this.el('ops-desk').classList.remove('drawer-open');
      } else {
        this.audio.playSfx('alert_chime', { volume: 0.45 });
      }
      this.render(true);
    });

    // Recon flight targeting
    this.el('btn-recon-flight').addEventListener('click', () => {
      if (this.sim.reconCooldown > 0) return;
      this.reconMode = !this.reconMode;
      this.selectedConvoyId = null;
      this.audio.playSfx('radar_ping', { volume: 0.5 });
      if (this.reconMode) {
        this.el('ops-desk').classList.remove('drawer-open');
      }
      this.render(true);
    });

    this.el('btn-cancel-mode').addEventListener('click', () => {
      this.reconMode = false;
      this.selectedConvoyId = null;
      this.render(true);
    });

    // Rationing selection
    this.bindButtonGroup('ration-select-group', 'ration', (val) => {
      this.audio.playSfx('cipher_click');
      this.sim.setRationLevel(val as RationLevel);
      this.render(true);
    });

    // Industrial sliders
    const sliders: Array<{ id: string; key: keyof IndustrialAllocation }> = [
      { id: 'alloc-munitions', key: 'munitions' },
      { id: 'alloc-ships', key: 'ships' },
      { id: 'alloc-escorts', key: 'escorts' },
      { id: 'alloc-intel', key: 'intel' },
    ];
    for (const s of sliders) {
      this.el<HTMLInputElement>(s.id).addEventListener('input', (e) => {
        const val = Number((e.target as HTMLInputElement).value);
        this.sim.setAllocation(s.key, val);
      });
    }

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.sim.setPaused(!this.sim.paused);
      } else if (e.key === '1') {
        this.sim.setSpeed(1);
      } else if (e.key === '2') {
        this.sim.setSpeed(2);
      } else if (e.key.toLowerCase() === 'r' && this.sim.reconCooldown <= 0) {
        this.reconMode = !this.reconMode;
        this.render(true);
      } else if (e.key === 'Escape') {
        this.reconMode = false;
        this.selectedConvoyId = null;
        this.el('help-modal').classList.add('hidden');
        this.render(true);
      }
    });
  }

  private bindButtonGroup(
    containerId: string,
    dataAttr: string,
    onSelect: (value: string) => void
  ): void {
    const group = this.el(containerId);
    group.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset[dataAttr];
        if (val !== undefined) onSelect(val);
      });
    });
  }

  public setActiveTab(tab: typeof this.activeTab): void {
    this.activeTab = tab;
    document.querySelectorAll<HTMLButtonElement>('.desk-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tab);
    });
    document.querySelectorAll<HTMLElement>('.tab-pane').forEach((p) => {
      p.classList.toggle('active', p.id === `pane-${tab}`);
    });
  }

  public setSelectedTheater(theater: TheaterId): void {
    this.selectedTheater = theater;
    this.audio.playSfx('wood_clack', { volume: 0.45 });
    this.render(true);
  }

  public setSelectedLane(lane: LaneId): void {
    this.selectedLane = lane;
    this.audio.playSfx('wood_clack', { volume: 0.45 });
    this.render(true);
  }

  public handleReconTarget(pos: Vec2): void {
    if (this.sim.dispatchReconFlight(pos)) {
      this.reconMode = false;
      this.audio.playSfx('radar_ping');
      this.render(true);
    }
  }

  public setSelectedConvoy(convoyId: number | null): void {
    this.selectedConvoyId = convoyId;
    if (convoyId !== null) {
      this.audio.playSfx('wood_clack', { volume: 0.5 });
    }
    this.render(true);
  }

  private handleSimEvent(ev: SimEvent): void {
    if (ev.type === 'convoy_arrived' || ev.type === 'quota_completed') {
      this.audio.playSfx('convoy_arrive');
    } else if (ev.type === 'convoy_attacked' || ev.type === 'convoy_sunk') {
      this.audio.playSfx('torpedo_hit');
    } else if (ev.type === 'intercept_arrived') {
      this.audio.playSfx('cipher_click');
    } else if (ev.type === 'intercept_decrypted' || ev.type === 'recon_ping') {
      this.audio.playSfx('radar_ping');
    } else if (ev.type === 'suspicion_spike' || ev.type === 'cipher_blackout' || ev.type === 'quota_failed') {
      this.audio.playSfx('alert_chime');
    }
  }

  public render(force = false): void {
    const now = performance.now();
    if (!force && now - this.lastUiSync < 120) return;
    this.lastUiSync = now;

    const st = this.sim.getSnapshot();

    // Screen visibility
    this.el('title-modal').classList.toggle('hidden', st.screen !== 'title');
    this.el('hud-root').classList.toggle('hud-hidden', st.screen === 'title');
    this.el('gameover-modal').classList.toggle('hidden', st.screen !== 'gameover');

    if (st.screen === 'gameover') {
      this.el('gameover-stamp').textContent = st.victory ? 'VICTORY // 1945' : 'OPERATIONS HALTED';
      this.el('gameover-title').textContent = st.victory
        ? 'ALLIED VICTORY — MAY 1945'
        : 'LOGISTICS LINE COLLAPSED';
      this.el('gameover-reason').textContent = st.gameOverReason;
      this.el('go-score').textContent = String(st.score);
      this.el('go-arrived').textContent = String(st.stats.convoysArrived);
      this.el('go-quotas').textContent = String(st.stats.quotasCompleted);
      this.el('go-decrypted').textContent = String(st.stats.interceptsDecrypted);
    }

    // Top bar stats
    this.el('hud-date').textContent = st.dateLabel;
    this.el('hud-phase').textContent = st.phaseName;
    this.el('hud-morale').textContent = `${st.morale}%`;
    const moraleBar = this.el('bar-morale');
    moraleBar.style.width = `${st.morale}%`;
    moraleBar.style.backgroundColor =
      st.morale > 50 ? '#69a86d' : st.morale > 25 ? '#d99b38' : '#c9473b';

    this.el('hud-suspicion').textContent =
      st.cipherBlackoutTimer > 0 ? `BLK ${st.cipherBlackoutTimer}s` : `${st.suspicion}%`;
    const suspBar = this.el('bar-suspicion');
    suspBar.style.width = `${st.cipherBlackoutTimer > 0 ? 100 : st.suspicion}%`;
    suspBar.style.backgroundColor =
      st.cipherBlackoutTimer > 0 || st.suspicion >= 75 ? '#c9473b' : '#d99b38';

    this.el('hud-supplies').textContent = String(st.supplies);
    this.el('hud-ships').textContent = String(st.merchantShips);
    this.el('hud-escorts').textContent = String(st.escorts);
    this.el('hud-landing').textContent = String(st.landingCraft);
    this.el('dispatch-stock-mini').textContent = `SUP ${st.supplies} | SHP ${st.merchantShips} | LST ${st.landingCraft}`;
    this.el('escort-range-label').textContent = `Reach: ${st.escortFuelRange}%`;
    this.el('hud-score').textContent = `SCORE ${st.score}`;

    // Speed buttons
    this.el('btn-pause').classList.toggle('active', st.paused);
    this.el('btn-speed-1').classList.toggle('active', !st.paused && st.speed === 1);
    this.el('btn-speed-2').classList.toggle('active', !st.paused && st.speed === 2);

    // Contextual Map Banner (Recon or Reroute or Blackout)
    const banner = this.el('mode-banner');
    const bannerText = this.el('mode-banner-text');
    const cancelBtn = this.el('btn-cancel-mode');
    if (this.reconMode) {
      banner.className = 'visible recon-mode';
      bannerText.textContent = 'RECON FLIGHT: TAP ANY SEA SECTOR OR WOLFPACK TO SWEEP';
      cancelBtn.style.display = 'inline-block';
    } else if (this.selectedConvoyId !== null) {
      const convoy = st.convoys.find((c) => c.id === this.selectedConvoyId);
      if (convoy) {
        banner.className = 'visible recon-mode';
        bannerText.textContent = `REROUTING ${convoy.codeName}: TAP A LANE WAYPOINT NODE`;
        cancelBtn.style.display = 'inline-block';
      } else {
        this.selectedConvoyId = null;
        banner.className = '';
      }
    } else if (st.cipherBlackoutTimer > 0) {
      banner.className = 'visible';
      bannerText.textContent = `CIPHER BLACKOUT (${st.cipherBlackoutTimer}s) — ENEMY ROTORS CHANGED!`;
      cancelBtn.style.display = 'none';
    } else {
      banner.className = '';
    }

    // Selection highlights in Dispatch tab
    this.syncGroupSelected('theater-select-group', 'theater', this.selectedTheater);
    this.syncGroupSelected('lane-select-group', 'lane', this.selectedLane);
    this.syncGroupSelected('cargo-select-group', 'cargo', this.selectedCargo);
    this.syncGroupSelected('escort-select-group', 'escorts', String(this.selectedEscorts));
    this.syncGroupSelected('formation-select-group', 'formation', this.selectedFormation);
    this.syncGroupSelected('ration-select-group', 'ration', st.rationLevel);

    const dispatchCheck = this.sim.canDispatch(this.selectedCargo, this.selectedEscorts);
    const dispatchBtn = this.el<HTMLButtonElement>('btn-dispatch-convoy');
    dispatchBtn.disabled = !dispatchCheck.ok;
    dispatchBtn.textContent = dispatchCheck.ok
      ? `DISPATCH TO ${PORTS[this.selectedTheater].shortLabel}`
      : dispatchCheck.reason ?? 'UNAVAILABLE';

    const reconBtn = this.el<HTMLButtonElement>('btn-recon-flight');
    reconBtn.disabled = st.reconCooldown > 0;
    reconBtn.classList.toggle('active', this.reconMode);
    this.el('recon-cd-label').textContent = st.reconCooldown > 0 ? `${st.reconCooldown}s` : 'READY';

    // Cipher tab status & intercepts
    const pendingIntercepts = st.intercepts.filter((i) => !i.decrypted);
    const cipherBadge = this.el('badge-cipher');
    cipherBadge.textContent = String(pendingIntercepts.length);
    cipherBadge.classList.toggle('show', pendingIntercepts.length > 0);

    this.el('hud-tab-lvl').textContent = String(st.tabulatorLevel);
    this.el('hud-blackout').textContent =
      st.cipherBlackoutTimer > 0 ? `${st.cipherBlackoutTimer}s` : 'NONE';
    this.el('cipher-status-tag').textContent =
      st.cipherBlackoutTimer > 0 ? 'BLACKOUT' : 'ONLINE';

    this.renderInterceptList(st.intercepts, st.cipherBlackoutTimer > 0);

    // Home Front sliders
    this.el('ration-effect-label').textContent = RATION_EFFECTS[st.rationLevel].label;
    this.el<HTMLInputElement>('alloc-munitions').value = String(st.allocation.munitions);
    this.el<HTMLInputElement>('alloc-ships').value = String(st.allocation.ships);
    this.el<HTMLInputElement>('alloc-escorts').value = String(st.allocation.escorts);
    this.el<HTMLInputElement>('alloc-intel').value = String(st.allocation.intel);
    this.el('val-alloc-munitions').textContent = `${st.allocation.munitions}%`;
    this.el('val-alloc-ships').textContent = `${st.allocation.ships}%`;
    this.el('val-alloc-escorts').textContent = `${st.allocation.escorts}%`;
    this.el('val-alloc-intel').textContent = `${st.allocation.intel}%`;

    // Theater Quotas
    const urgentCount = st.quotas.filter((q) => q.timeRemaining < 18).length;
    const quotaBadge = this.el('badge-theaters');
    quotaBadge.textContent = String(st.quotas.length);
    quotaBadge.classList.toggle('show', st.quotas.length > 0);
    quotaBadge.style.backgroundColor = urgentCount > 0 ? '#c9473b' : '#8e6c2e';
    this.renderQuotaList(st.quotas);

    // Ops Teleprinter Log
    const logContainer = this.el('ops-log');
    logContainer.innerHTML = st.logs
      .slice(0, 3)
      .map((l) => `<div class="log-line ${l.tone}">${l.text}</div>`)
      .join('');
  }

  private syncGroupSelected(containerId: string, dataAttr: string, activeValue: string): void {
    const group = this.el(containerId);
    group.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset[dataAttr] === activeValue);
    });
  }

  private renderInterceptList(
    intercepts: ReturnType<GameSimulation['getSnapshot']>['intercepts'],
    blackout: boolean
  ): void {
    const container = this.el('intercept-list');
    const pending = intercepts.filter((i) => !i.decrypted);
    if (pending.length === 0) {
      container.innerHTML = `<div class="dossier-card"><div class="helper-text">No undecrypted radio signals on desk. Monitoring North Atlantic frequencies...</div></div>`;
      return;
    }

    container.innerHTML = '';
    for (const item of pending) {
      const card = document.createElement('div');
      card.className = 'intercept-item';
      const pct = Math.round(item.progress);
      card.innerHTML = `
        <div class="card-title"><span>${item.source} INTERCEPT #${item.id}</span><span>${Math.ceil(item.ttl)}s</span></div>
        <div class="intercept-code">${item.codeText}</div>
        <div class="intercept-bar"><div class="intercept-bar-fill" style="width:${pct}%"></div></div>
      `;
      const btn = document.createElement('button');
      btn.className = 'decrypt-btn';
      btn.disabled = blackout;
      btn.textContent = item.decrypting ? `BOOST ROTORS (${pct}%)` : 'RUN TABULATOR DECRYPT';
      btn.addEventListener('click', () => {
        this.audio.playSfx('cipher_click');
        this.sim.startDecrypting(item.id);
        this.render(true);
      });
      card.appendChild(btn);
      container.appendChild(card);
    }
  }

  private renderQuotaList(quotas: ReturnType<GameSimulation['getSnapshot']>['quotas']): void {
    const container = this.el('quota-list');
    if (quotas.length === 0) {
      container.innerHTML = `<div class="dossier-card"><div class="helper-text">All current theater quotas satisfied! Awaiting High Command orders.</div></div>`;
      return;
    }
    container.innerHTML = quotas
      .map((q) => {
        const supPct = q.requiredSupplies > 0 ? q.deliveredSupplies / q.requiredSupplies : 1;
        const lstPct = q.requiredLanding > 0 ? q.deliveredLanding / q.requiredLanding : 1;
        const pct = Math.round(((supPct + lstPct) / 2) * 100);
        const urgent = q.timeRemaining < 18;
        return `
          <div class="quota-item ${urgent ? 'urgent' : ''}">
            <div class="quota-head">
              <span>${q.operationName}</span>
              <span class="quota-timer">${Math.ceil(q.timeRemaining)}s</span>
            </div>
            <div class="helper-text" style="color:#d9cfb8;">
              Theater: <b>${PORTS[q.theater].shortLabel}</b> &bull;
              SUP ${q.deliveredSupplies}/${q.requiredSupplies}${
                q.requiredLanding > 0 ? ` &bull; LST ${q.deliveredLanding}/${q.requiredLanding}` : ''
              }
            </div>
            <div class="quota-bar"><div class="quota-bar-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      })
      .join('');
  }
}
