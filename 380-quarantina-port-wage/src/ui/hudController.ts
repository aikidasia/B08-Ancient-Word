import { QuarantinaSim } from '../sim/simulation';
import { SoundManager } from '../audio/soundManager';
import { LaborPolicy, QuarantinePolicy, SimEvent } from '../types';
import { EMERGENCY_GRAIN_COST } from '../data/historicalData';

export class HudController {
  private sim: QuarantinaSim;
  private soundMgr: SoundManager;

  private hudTop = document.getElementById('hud-top')!;
  private hudBody = document.getElementById('hud-body')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private gameoverOverlay = document.getElementById('gameover-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private statDate = document.getElementById('stat-date')!;
  private statPop = document.getElementById('stat-pop')!;
  private statInf = document.getElementById('stat-inf')!;
  private statCoin = document.getElementById('stat-coin')!;
  private statGrain = document.getElementById('stat-grain')!;
  private statWage = document.getElementById('stat-wage')!;

  private eventBanner = document.getElementById('event-banner')!;
  private manifestCard = document.getElementById('manifest-card')!;
  private manifestName = document.getElementById('manifest-ship-name')!;
  private manifestBadge = document.getElementById('manifest-badge')!;
  private manifestMeta = document.getElementById('manifest-meta')!;
  private manifestRumor = document.getElementById('manifest-rumor')!;
  private manifestActions = document.getElementById('manifest-actions')!;

  private ledgerPanel = document.getElementById('ledger-panel')!;
  private btnLedgerToggle = document.getElementById('btn-ledger-toggle') as HTMLButtonElement;
  private btnEmergencyGrain = document.getElementById('btn-emergency-grain') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private kvHeld = document.getElementById('kv-held')!;
  private kvSmugglers = document.getElementById('kv-smugglers')!;
  private kvLabor = document.getElementById('kv-labor')!;
  private kvWageDemand = document.getElementById('kv-wage-demand')!;
  private kvPayroll = document.getElementById('kv-payroll')!;
  private kvHarvest = document.getElementById('kv-harvest')!;

  private atlasChart = document.getElementById('atlas-chart')!;
  private chronicleList = document.getElementById('chronicle-list')!;

  private endSubtitle = document.getElementById('end-subtitle')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endSummary = document.getElementById('end-summary')!;

  private bannerTimer: number | null = null;
  private activeTab: 'port' | 'wage' | 'graph' = 'port';
  private lastRenderedManifestId: number | null = -1;
  private lastHistoryCount = -1;

  constructor(sim: QuarantinaSim, soundMgr: SoundManager) {
    this.sim = sim;
    this.soundMgr = soundMgr;
    this.bindEvents();
    this.sim.on('stateChanged', () => this.render());
    this.sim.on('event', (ev: SimEvent) => this.handleSimEvent(ev));
  }

  public setReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Start — Assume Office';
    this.render();
  }

  private bindEvents(): void {
    const triggerStart = () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.playBell();
      this.sim.startGame();
    };
    this.btnStart.addEventListener('click', triggerStart);
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        triggerStart();
      }
    });

    this.btnRestart.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.playBell();
      this.sim.reset(true);
    });

    // Speed controls
    ([0, 1, 2] as const).forEach((spd) => {
      const btn = document.getElementById(`btn-speed-${spd}`);
      btn?.addEventListener('click', () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playQuill();
        this.sim.setSpeed(spd);
      });
    });

    // Mute toggle
    this.btnMute.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      const muted = this.soundMgr.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    // Mobile ledger drawer toggle
    this.btnLedgerToggle.addEventListener('click', () => {
      this.soundMgr.playQuill();
      const collapsed = this.ledgerPanel.classList.toggle('collapsed-mobile');
      this.btnLedgerToggle.classList.toggle('active', !collapsed);
    });

    // Ledger tabs
    document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.soundMgr.playQuill();
        const tab = btn.dataset.tab as 'port' | 'wage' | 'graph';
        this.activeTab = tab;
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-port')!.classList.toggle('hidden', tab !== 'port');
        document.getElementById('tab-wage')!.classList.toggle('hidden', tab !== 'wage');
        document.getElementById('tab-graph')!.classList.toggle('hidden', tab !== 'graph');
        if (tab === 'graph') {
          this.renderGraphAndChronicle(true);
        }
      });
    });

    // Quarantine policy buttons
    document.querySelectorAll<HTMLButtonElement>('[data-policy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playBell();
        this.sim.setQuarantinePolicy(btn.dataset.policy as QuarantinePolicy);
      });
    });

    // Labor policy buttons
    document.querySelectorAll<HTMLButtonElement>('[data-labor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playQuill();
        this.sim.setLaborPolicy(btn.dataset.labor as LaborPolicy);
      });
    });

    // Emergency grain button
    this.btnEmergencyGrain.addEventListener('click', () => {
      this.soundMgr.unlockAndStartBgm();
      this.sim.buyEmergencyGrain();
    });
  }

  private handleSimEvent(ev: SimEvent): void {
    if (
      ev.message &&
      (ev.type === 'outbreak_slip' ||
        ev.type === 'smuggler_landed' ||
        ev.type === 'smuggler_intercepted' ||
        ev.type === 'emergency_grain' ||
        ev.type === 'policy_changed' ||
        ev.type === 'chronicle')
    ) {
      const isPlague = ev.type === 'outbreak_slip' || ev.type === 'smuggler_landed' || ev.positive === false;
      this.showBanner(ev.message, isPlague);
    }
  }

  private showBanner(text: string, isPlague: boolean): void {
    this.eventBanner.textContent = text;
    this.eventBanner.classList.toggle('plague', isPlague);
    this.eventBanner.classList.add('visible');
    if (this.bannerTimer !== null) {
      window.clearTimeout(this.bannerTimer);
    }
    this.bannerTimer = window.setTimeout(() => {
      this.eventBanner.classList.remove('visible');
    }, 3400);
  }

  public render(): void {
    const st = this.sim.getPublicState();

    // Screen visibility
    this.titleOverlay.classList.toggle('hidden', st.screen !== 'title');
    this.gameoverOverlay.classList.toggle('hidden', st.screen !== 'gameover');
    this.hudTop.classList.toggle('hidden', st.screen === 'title');
    this.hudBody.classList.toggle('hidden', st.screen !== 'playing');

    if (st.screen === 'gameover') {
      this.renderGameOver();
    }

    // Top HUD stats
    this.statDate.textContent = st.dateLabel;
    this.statPop.textContent = st.population.toLocaleString();
    this.statPop.className = `stat-val ${st.population < 50000 ? 'danger' : st.population < 75000 ? 'warn' : ''}`;

    this.statInf.textContent = `${st.infectionRate.toFixed(1)}%`;
    this.statInf.className = `stat-val ${st.infectionRate >= 8 ? 'danger' : st.infectionRate >= 2 ? 'warn' : 'good'}`;

    this.statCoin.textContent = `${st.treasury}d`;
    this.statCoin.className = `stat-val ${st.treasury < 0 ? 'danger' : st.treasury < 140 ? 'warn' : ''}`;

    this.statGrain.textContent = `${st.grainMonths.toFixed(1)} mo`;
    this.statGrain.className = `stat-val ${st.grainMonths < 1.5 ? 'danger' : st.grainMonths < 3 ? 'warn' : 'good'}`;

    this.statWage.textContent = `${st.wageIndex}%`;
    this.statWage.className = `stat-val ${st.wageIndex >= 165 ? 'danger' : st.wageIndex >= 125 ? 'warn' : ''}`;

    // Speed buttons
    ([0, 1, 2] as const).forEach((spd) => {
      document.getElementById(`btn-speed-${spd}`)?.classList.toggle('active', st.speed === spd);
    });
    this.btnMute.textContent = this.soundMgr.isMuted() ? 'Sound: Off' : 'Sound: On';

    // Policy active cards
    document.querySelectorAll<HTMLButtonElement>('[data-policy]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.policy === st.quarantinePolicy);
    });
    document.querySelectorAll<HTMLButtonElement>('[data-labor]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.labor === st.laborPolicy);
    });

    // Port & Wage ledger readouts
    const heldCount = this.sim.ships.filter((s) => s.status === 'quarantined').length;
    this.kvHeld.textContent = String(heldCount);
    this.kvSmugglers.textContent = this.sim.getSmugglerThreatLabel();
    this.btnEmergencyGrain.disabled = st.treasury < EMERGENCY_GRAIN_COST;

    this.kvLabor.textContent = `${st.laborPoolPct}%`;
    this.kvWageDemand.textContent = `${st.wageIndex}% of 1347`;
    this.kvPayroll.textContent = `${this.sim.getMonthlyPayroll()} Ducats`;
    this.kvHarvest.textContent = `${this.sim.getMonthlyLocalHarvest().toFixed(2)} mo/mo`;

    // Ship Manifest Inspector
    this.renderManifest();

    // Graph & Chronicle
    if (this.activeTab === 'graph' || this.sim.history.length !== this.lastHistoryCount) {
      this.renderGraphAndChronicle(false);
    }
  }

  private renderManifest(): void {
    const ship = this.sim.getShipById(this.sim.selectedShipId);
    if (!ship) {
      this.manifestCard.classList.add('hidden');
      this.lastRenderedManifestId = null;
      return;
    }

    this.manifestCard.classList.remove('hidden');
    const originPort = this.sim.ports[ship.origin];
    this.manifestName.textContent = ship.name;

    if (ship.isSmuggler) {
      this.manifestBadge.textContent = 'Smuggler';
      this.manifestBadge.className = 'badge plague';
    } else if (originPort.plagueIntensity >= 0.45) {
      this.manifestBadge.textContent = 'High Risk';
      this.manifestBadge.className = 'badge plague';
    } else if (originPort.plagueIntensity >= 0.15) {
      this.manifestBadge.textContent = 'Watch';
      this.manifestBadge.className = 'badge suspect';
    } else {
      this.manifestBadge.textContent = 'Clear Port';
      this.manifestBadge.className = 'badge clean';
    }

    const cargoCap = ship.cargo.charAt(0).toUpperCase() + ship.cargo.slice(1);
    const holdText =
      ship.status === 'quarantined'
        ? `<br/><strong>Lazzaretto Hold:</strong> ${Math.ceil(ship.holdDaysRemaining)} days left`
        : '';
    this.manifestMeta.innerHTML = `
      <strong>Origin:</strong> ${originPort.name} (${originPort.region})<br/>
      <strong>Cargo:</strong> ${cargoCap} &bull; <strong>Tariff:</strong> ${ship.tariffValue}d &bull; <strong>Grain:</strong> +${ship.grainYield.toFixed(1)} mo${holdText}
    `;
    this.manifestRumor.textContent = `“${ship.rumor}”`;

    // Rebuild action buttons only when selected ship changes
    if (this.lastRenderedManifestId !== ship.id) {
      this.lastRenderedManifestId = ship.id;
      this.manifestActions.innerHTML = '';
      if (ship.isSmuggler) {
        const btn = document.createElement('button');
        btn.className = 'btn-ink crimson';
        btn.style.gridColumn = '1 / -1';
        btn.textContent = 'Intercept Smuggler (+35d)';
        btn.onclick = () => this.sim.interceptSmuggler(ship.id);
        this.manifestActions.appendChild(btn);
      } else {
        const orders: Array<{ label: string; order: 'admit' | 'hold14' | 'hold40' | 'turnaway'; cls?: string }> = [
          { label: 'Admit Now', order: 'admit' },
          { label: 'Hold 14d', order: 'hold14' },
          { label: 'Quarantina 40d', order: 'hold40', cls: 'crimson' },
          { label: 'Turn Away', order: 'turnaway' },
        ];
        for (const o of orders) {
          const btn = document.createElement('button');
          btn.className = `btn-ink ${o.cls ?? ''}`;
          btn.textContent = o.label;
          btn.onclick = () => {
            this.soundMgr.playQuill();
            this.sim.issueShipOrder(ship.id, o.order);
          };
          this.manifestActions.appendChild(btn);
        }
      }
    }
  }

  private renderGraphAndChronicle(force: boolean): void {
    if (!force && this.sim.history.length === this.lastHistoryCount) return;
    this.lastHistoryCount = this.sim.history.length;

    const pts = this.sim.history;
    const W = 280;
    const H = 120;
    const padL = 24;
    const padR = 8;
    const padT = 10;
    const padB = 18;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxX = Math.max(12, pts.length - 1);
    const toX = (idx: number) => padL + (idx / maxX) * plotW;

    const popPath = pts
      .map((p, i) => {
        const x = toX(i);
        const y = padT + plotH * (1 - Math.max(0, Math.min(1, p.population / 100000)));
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

    const wagePath = pts
      .map((p, i) => {
        const x = toX(i);
        const norm = Math.max(0, Math.min(1, (p.wageIndex - 80) / 180));
        const y = padT + plotH * (1 - norm);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

    const coinPath = pts
      .map((p, i) => {
        const x = toX(i);
        const norm = Math.max(0, Math.min(1, (p.treasury + 200) / 1200));
        const y = padT + plotH * (1 - norm);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

    this.atlasChart.innerHTML = `
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#9f8a69" stroke-width="1"/>
      <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#9f8a69" stroke-width="1"/>
      <line x1="${padL}" y1="${padT + plotH * 0.5}" x2="${W - padR}" y2="${padT + plotH * 0.5}" stroke="#9f8a69" stroke-width="0.6" stroke-dasharray="3,3"/>
      <text x="2" y="${padT + 4}" font-size="9" fill="#5c4b3b">100k</text>
      <text x="5" y="${H - padB}" font-size="9" fill="#5c4b3b">0</text>
      <text x="${padL}" y="${H - 4}" font-size="9" fill="#5c4b3b">1347</text>
      <text x="${W - 28}" y="${H - 4}" font-size="9" fill="#5c4b3b">1351</text>
      <path d="${coinPath}" fill="none" stroke="#9a6b28" stroke-width="1.6" stroke-dasharray="3,2"/>
      <path d="${popPath}" fill="none" stroke="#3c4f59" stroke-width="2.2"/>
      <path d="${wagePath}" fill="none" stroke="#8b2e26" stroke-width="2.2"/>
    `;

    this.chronicleList.innerHTML = this.sim.chronicle
      .slice(0, 8)
      .map(
        (c) =>
          `<li class="${c.severity === 'plague' ? 'plague' : ''}"><strong>${c.dateLabel}:</strong> ${c.text}</li>`
      )
      .join('');
  }

  private renderGameOver(): void {
    const st = this.sim.getPublicState();
    this.endSubtitle.textContent = st.victory ? 'Venetian Chronicle • 1347–1351' : 'Ledger Closed Early';
    this.endTitle.textContent = st.victory ? 'Venice Endures the Pestilence' : 'The Lagoon Falters';
    this.endDesc.textContent = st.endReason;
    this.endSummary.innerHTML = `
      <div class="pillar"><strong>Surviving Population</strong>${st.population.toLocaleString()} / 100,000</div>
      <div class="pillar"><strong>Final Peasant Wage</strong>${st.wageIndex}% of 1347 baseline</div>
      <div class="pillar"><strong>Treasury Balance</strong>${st.treasury} Ducats</div>
      <div class="pillar"><strong>Smugglers Intercepted</strong>${st.smugglersIntercepted} vessels</div>
    `;
  }
}
