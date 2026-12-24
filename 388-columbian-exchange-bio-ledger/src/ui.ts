import { CARGOES, REGION_ORDER, REGIONS } from './data';
import { Simulation } from './simulation';
import { AudioController } from './audio';
import { CargoId, GameMode, RegionId, SimEvent } from './types';

type DrawerTab = 'demographics' | 'chronicle' | 'milestones';

export class UIController {
  private sim: Simulation;
  private audio: AudioController;
  private activeTab: DrawerTab = 'demographics';
  private ledgerOpen = false;
  private lastLedgerRenderAt = 0;

  // Cached DOM references
  private titleOverlay = document.getElementById('title-overlay')!;
  private uiLayer = document.getElementById('ui-layer')!;
  private hudYear = document.getElementById('hud-year')!;
  private hudCoins = document.getElementById('hud-coins')!;
  private hudMilestones = document.getElementById('hud-milestones')!;
  private objectiveText = document.getElementById('objective-text')!;
  private btnPause = document.getElementById('btn-pause')!;
  private btnSpeed1 = document.getElementById('btn-speed1')!;
  private btnSpeed2 = document.getElementById('btn-speed2')!;
  private btnStep = document.getElementById('btn-step')!;
  private btnLedger = document.getElementById('btn-ledger')!;
  private btnMute = document.getElementById('btn-mute')!;
  private dockInstruction = document.getElementById('dock-instruction')!;
  private cargoStrip = document.getElementById('cargo-strip')!;
  private btnQuarantine = document.getElementById('btn-quarantine')!;
  private btnCancelRoute = document.getElementById('btn-cancel-route')!;
  private toastArea = document.getElementById('toast-area')!;
  private ledgerDrawer = document.getElementById('ledger-drawer')!;
  private drawerBody = document.getElementById('drawer-body')!;
  private reportModal = document.getElementById('report-modal')!;

  private lastDockSignature = '';

  constructor(sim: Simulation, audio: AudioController) {
    this.sim = sim;
    this.audio = audio;
    this.bindEvents();
    this.render();
  }

  private bindEvents(): void {
    document.getElementById('start-btn')!.addEventListener('click', () => {
      this.start('expedition');
    });

    document.getElementById('sandbox-btn')!.addEventListener('click', () => {
      this.start('sandbox');
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.play('parchment', 0.5);
      this.sim.togglePause();
    });

    this.btnSpeed1.addEventListener('click', () => {
      this.audio.play('parchment', 0.45);
      this.sim.setSpeed(1);
    });

    this.btnSpeed2.addEventListener('click', () => {
      this.audio.play('parchment', 0.45);
      this.sim.setSpeed(2);
    });

    this.btnStep.addEventListener('click', () => {
      this.audio.play('parchment', 0.55);
      this.sim.stepYears(5);
    });

    this.btnLedger.addEventListener('click', () => {
      this.toggleLedger();
    });

    document.getElementById('btn-close-ledger')!.addEventListener('click', () => {
      this.toggleLedger(false);
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.innerHTML = muted ? '&#128263;' : '&#128266;';
    });

    this.btnQuarantine.addEventListener('click', () => {
      this.audio.play('parchment', 0.5);
      this.sim.toggleQuarantine();
    });

    this.btnCancelRoute.addEventListener('click', () => {
      this.audio.play('parchment', 0.4);
      this.sim.selectOrigin(null);
    });

    document.querySelectorAll('.drawer-tab').forEach((el) => {
      el.addEventListener('click', () => {
        const tab = (el as HTMLElement).dataset.tab as DrawerTab;
        if (!tab) return;
        this.activeTab = tab;
        this.audio.play('parchment', 0.45);
        document.querySelectorAll('.drawer-tab').forEach((t) => t.classList.remove('active'));
        el.classList.add('active');
        this.renderDrawer();
      });
    });

    document.getElementById('btn-restart')!.addEventListener('click', () => {
      this.reportModal.classList.add('hidden');
      this.start('expedition');
    });

    document.getElementById('btn-continue-sandbox')!.addEventListener('click', () => {
      this.reportModal.classList.add('hidden');
      this.sim.mode = 'sandbox';
      this.sim.screen = 'playing';
      this.sim.paused = false;
      this.sim.emit('change');
    });

    this.sim.on('change', () => this.render());
    this.sim.on('event', (ev) => this.handleSimEvent(ev));
  }

  public start(mode: GameMode): void {
    this.audio.unlockAndStartBgm();
    this.audio.play('bell', 0.6);
    this.titleOverlay.classList.add('hidden');
    this.reportModal.classList.add('hidden');
    this.uiLayer.style.display = 'flex';
    this.sim.reset(mode);
  }

  public toggleLedger(force?: boolean): void {
    this.ledgerOpen = force ?? !this.ledgerOpen;
    this.audio.play('parchment', 0.6);
    document.body.classList.toggle('ledger-open', this.ledgerOpen);
    if (this.ledgerOpen) {
      this.ledgerDrawer.classList.add('open');
      this.renderDrawer();
    } else {
      this.ledgerDrawer.classList.remove('open');
    }
  }

  public handleRegionClick(regionId: RegionId): void {
    if (this.sim.screen !== 'playing') return;

    // If origin + cargo are selected and user clicks a different region, dispatch!
    if (this.sim.selectedOrigin && this.sim.selectedCargo && this.sim.selectedOrigin !== regionId) {
      const ok = this.sim.dispatchRoute(
        this.sim.selectedOrigin,
        regionId,
        this.sim.selectedCargo
      );
      if (ok) {
        this.audio.play('bell', 0.55);
        this.audio.play('splash', 0.55);
      } else {
        this.audio.play('alert', 0.45);
      }
      return;
    }

    // Otherwise select this region as origin
    this.audio.play('parchment', 0.5);
    this.sim.selectOrigin(regionId);
  }

  private handleSimEvent(ev: SimEvent): void {
    if (ev.type === 'voyage_arrived') {
      this.audio.play('stamp', 0.65);
      this.pushToast(ev.title, ev.detail, ev.tone);
    } else if (ev.type === 'epidemic') {
      this.audio.play('alert', 0.72);
      this.pushToast(ev.title, ev.detail, 'alert');
    } else if (ev.type === 'milestone') {
      this.audio.play('milestone', 0.75);
      this.pushToast(ev.title, ev.detail, 'milestone');
    } else if (ev.type === 'expedition_end') {
      this.audio.play('milestone', 0.8);
      this.showReportModal();
    } else if (ev.type === 'market_shift') {
      this.pushToast(ev.title, ev.detail, ev.tone);
    }
  }

  private pushToast(title: string, detail: string, tone: SimEvent['tone']): void {
    const el = document.createElement('div');
    el.className = `toast ${tone === 'alert' ? 'alert' : tone === 'milestone' ? 'milestone' : ''}`;
    el.innerHTML = `<strong>${title}</strong><br/><span>${detail}</span>`;
    this.toastArea.appendChild(el);
    while (this.toastArea.children.length > 2) {
      this.toastArea.firstElementChild?.remove();
    }
    window.setTimeout(() => {
      el.style.transition = 'opacity 0.35s ease';
      el.style.opacity = '0';
      window.setTimeout(() => el.remove(), 360);
    }, 4400);
  }

  private render(): void {
    this.hudYear.textContent = String(this.sim.year);
    this.hudCoins.textContent = String(Math.floor(this.sim.coins));
    this.hudMilestones.textContent = `${this.sim.getMilestonesCompletedCount()}/${this.sim.milestones.length}`;

    this.btnPause.innerHTML = this.sim.paused ? '&#9654;' : '&#9646;&#9646;';
    this.btnPause.classList.toggle('active', this.sim.paused);
    this.btnSpeed1.classList.toggle('active', !this.sim.paused && this.sim.speed === 1);
    this.btnSpeed2.classList.toggle('active', !this.sim.paused && this.sim.speed === 2);

    const nextM = this.sim.getNextMilestone();
    this.objectiveText.textContent = nextM
      ? `${nextM.title} — ${nextM.description}`
      : 'All milestones charted! Continue modeling until 1700.';

    // Quarantine button state
    this.btnQuarantine.textContent = this.sim.quarantineEnabled
      ? 'Quarantine: ON (+12)'
      : 'Quarantine: OFF';
    this.btnQuarantine.classList.toggle('on', this.sim.quarantineEnabled);
    this.btnQuarantine.classList.toggle('off', !this.sim.quarantineEnabled);

    this.renderDispatchDock();

    // Throttle live ledger drawer re-renders to ~3 Hz while open
    if (this.ledgerOpen && performance.now() - this.lastLedgerRenderAt > 320) {
      this.lastLedgerRenderAt = performance.now();
      this.renderDrawer();
    }
  }

  private renderDispatchDock(): void {
    const origin = this.sim.selectedOrigin;
    const cargo = this.sim.selectedCargo;
    const speciesList = origin ? this.sim.regions[origin].species : [];
    const sig = `${origin}|${cargo}|${this.sim.quarantineEnabled}|${speciesList.join(',')}`;

    if (sig === this.lastDockSignature) return;
    this.lastDockSignature = sig;

    this.btnCancelRoute.style.display = origin ? 'inline-flex' : 'none';

    if (!origin) {
      this.dockInstruction.innerHTML = `<span class="step-badge">Step 1</span><span>Tap any region on the map (or below) to load biological cargo</span>`;
      this.cargoStrip.innerHTML = '';
      for (const id of REGION_ORDER) {
        const cfg = REGIONS[id];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-sm';
        btn.textContent = cfg.shortName;
        btn.addEventListener('click', () => {
          this.audio.play('parchment', 0.45);
          this.sim.selectOrigin(id);
        });
        this.cargoStrip.appendChild(btn);
      }
      return;
    }

    const originCfg = REGIONS[origin];
    if (!cargo) {
      this.dockInstruction.innerHTML = `<span class="step-badge">Step 2</span><span>Loading in <strong>${originCfg.name}</strong> — pick a medallion to ship</span>`;
    } else {
      const cargoCfg = CARGOES[cargo];
      this.dockInstruction.innerHTML = `<span class="step-badge">Step 3</span><span>Shipping <strong>${cargoCfg.name}</strong> from ${originCfg.shortName} — tap a destination region on the map</span>`;
    }

    this.cargoStrip.innerHTML = '';
    for (const cId of speciesList) {
      const c = CARGOES[cId];
      const cost = this.sim.getRouteCost(cId, this.sim.quarantineEnabled);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `cargo-card ${cargo === cId ? 'selected' : ''} ${c.category === 'pathogen' ? 'pathogen' : ''}`;
      card.innerHTML = `
        <img src="${c.imagePath}" alt="${c.name}" />
        <span class="cargo-name">${c.name}</span>
        <span class="cargo-tag">${cost > 0 ? `${cost}c · ` : ''}${c.shortEffect}</span>
      `;
      card.addEventListener('click', () => {
        this.audio.play('stamp', 0.45);
        this.sim.selectCargo(cId);
      });
      this.cargoStrip.appendChild(card);
    }
  }

  private renderDrawer(): void {
    this.drawerBody.innerHTML = '';
    if (this.activeTab === 'demographics') {
      this.renderDemographicsTab();
    } else if (this.activeTab === 'chronicle') {
      this.renderChronicleTab();
    } else {
      this.renderMilestonesTab();
    }
  }

  private renderDemographicsTab(): void {
    const totals = this.sim.getHemisphereTotals();

    // Multi-line SVG sparkline chart comparing Western vs Eastern Hemisphere trends
    const chartBox = document.createElement('div');
    chartBox.className = 'chart-box';
    chartBox.innerHTML = `
      <div class="chart-title">
        <span>Regional Population Curves (Millions)</span>
        <span style="font-size:12px; color:var(--ink-muted);">W: ${totals.westernM}M &bull; E: ${totals.easternM}M</span>
      </div>
      ${this.buildPopulationSvg()}
      <div class="chart-legend">
        ${REGION_ORDER.map(
          (id) =>
            `<span class="legend-item"><span class="legend-dot" style="background:${REGIONS[id].color}"></span>${REGIONS[id].shortName}</span>`
        ).join('')}
      </div>
    `;
    this.drawerBody.appendChild(chartBox);

    // Individual region cards
    for (const id of REGION_ORDER) {
      const r = this.sim.regions[id];
      const cfg = REGIONS[id];
      const deltaPct = Math.round(((r.populationM - r.initialPopulationM) / r.initialPopulationM) * 100);
      const deltaSign = deltaPct >= 0 ? `+${deltaPct}%` : `${deltaPct}%`;
      const deltaColor = deltaPct >= 0 ? 'var(--sage)' : 'var(--crimson)';

      const card = document.createElement('div');
      card.className = 'region-ledger-card';
      card.innerHTML = `
        <div class="region-ledger-top">
          <span class="region-ledger-name">${cfg.name}</span>
          <span class="region-ledger-pop">${r.populationM.toFixed(1)}M <small style="color:${deltaColor};">(${deltaSign})</small></span>
        </div>
        <div class="meter-row">
          <span>Calories</span>
          <div class="meter-track"><div class="meter-fill" style="width:${Math.min(100, (r.calories / 140) * 100)}%; background:#c89643;"></div></div>
          <strong>${Math.round(r.calories)}</strong>
        </div>
        <div class="meter-row">
          <span>Eco Health</span>
          <div class="meter-track"><div class="meter-fill" style="width:${Math.round(r.ecoHealth)}%; background:${r.ecoHealth >= 65 ? '#4a6b4e' : '#9e3128'};"></div></div>
          <strong>${Math.round(r.ecoHealth)}</strong>
        </div>
        <div class="meter-row">
          <span>Mobility</span>
          <div class="meter-track"><div class="meter-fill" style="width:${Math.round(r.mobility)}%; background:#2e4b66;"></div></div>
          <strong>${Math.round(r.mobility)}</strong>
        </div>
        <div style="font-size:11px; color:var(--ink-muted);">Market: <strong>${r.marketLabel}</strong> (${Math.round(r.marketDemand * 100)}%)${r.pathogenSeverity > 0.1 ? ' &bull; <strong style="color:var(--crimson);">Epidemic Active</strong>' : ''}${r.plantationShift ? ' &bull; <strong style="color:var(--crimson);">Plantation Shift</strong>' : ''}</div>
        <div class="species-row">
          ${r.species
            .filter((s) => s !== 'pathogen')
            .map(
              (s) =>
                `<span class="species-chip"><img src="${CARGOES[s].imagePath}" alt="${CARGOES[s].name}"/>${CARGOES[s].name}</span>`
            )
            .join('')}
        </div>
      `;
      this.drawerBody.appendChild(card);
    }
  }

  private buildPopulationSvg(): string {
    const w = 360;
    const h = 116;
    const padL = 12;
    const padR = 12;
    const padT = 10;
    const padB = 18;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const lines: string[] = [];
    // Plot normalized % change (0% to 180% of 1492 baseline) so Americas & Asia are both legible on one chart!
    for (const id of REGION_ORDER) {
      const r = this.sim.regions[id];
      const hist = r.popHistory;
      if (hist.length < 1) continue;
      const pts = hist.map((pt, idx) => {
        const x =
          hist.length === 1
            ? padL + plotW * 0.05
            : padL + (idx / Math.max(1, hist.length - 1)) * plotW;
        const ratio = pt.pop / r.initialPopulationM; // 0.15 .. 2.0
        const normY = Math.max(0, Math.min(1, (ratio - 0.1) / 1.7));
        const y = padT + (1 - normY) * plotH;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      });
      lines.push(
        `<polyline fill="none" stroke="${REGIONS[id].color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(' ')}" />`
      );
    }

    // Baseline 100% dashed reference line
    const baseNorm = (1.0 - 0.1) / 1.7;
    const baseY = padT + (1 - baseNorm) * plotH;

    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="116" style="display:block;">
        <line x1="${padL}" y1="${baseY.toFixed(1)}" x2="${w - padR}" y2="${baseY.toFixed(1)}" stroke="#9a805d" stroke-dasharray="4 3" stroke-width="1" opacity="0.65" />
        <text x="${padL + 2}" y="${(baseY - 3).toFixed(1)}" font-size="9" fill="#5c4936">1492 Baseline (100%)</text>
        ${lines.join('')}
        <text x="${padL}" y="${h - 4}" font-size="9" fill="#5c4936">1492</text>
        <text x="${w - padR - 24}" y="${h - 4}" font-size="9" fill="#5c4936">${this.sim.year}</text>
      </svg>
    `;
  }

  private renderChronicleTab(): void {
    for (const entry of this.sim.ledger) {
      const el = document.createElement('div');
      el.className = `log-entry ${entry.tone}`;
      el.innerHTML = `
        <div class="log-year">Year ${entry.year}</div>
        <strong>${entry.title}</strong>
        <div style="color:var(--ink-muted); margin-top:2px;">${entry.detail}</div>
      `;
      this.drawerBody.appendChild(el);
    }
  }

  private renderMilestonesTab(): void {
    for (const m of this.sim.milestones) {
      const el = document.createElement('div');
      el.className = `milestone-item ${m.completed ? 'done' : ''}`;
      el.innerHTML = `
        <span class="milestone-check">${m.completed ? '&#10003;' : ''}</span>
        <div>
          <strong style="font-size:14px;">${m.title}</strong>
          ${m.completedYear ? `<span style="font-size:11px; color:var(--sage); font-weight:700;"> (${m.completedYear})</span>` : ''}
          <div style="font-size:12px; color:var(--ink-muted); margin-top:2px;">${m.description}</div>
        </div>
      `;
      this.drawerBody.appendChild(el);
    }
  }

  private showReportModal(): void {
    const totals = this.sim.getHemisphereTotals();
    document.getElementById('rep-transfers')!.textContent = String(this.sim.transfersCompleted);
    document.getElementById('rep-milestones')!.textContent =
      `${this.sim.getMilestonesCompletedCount()}/${this.sim.milestones.length}`;
    document.getElementById('rep-score')!.textContent = String(this.sim.score);

    document.getElementById('report-summary')!.textContent =
      `By year ${this.sim.year}, your modeled biological exchange reshaped global food webs—leaving the Western Hemisphere at ${totals.westernM}M and Afro-Eurasia at ${totals.easternM}M.`;

    const takeaways = document.getElementById('report-takeaways')!;
    takeaways.innerHTML = `
      <div class="log-entry positive"><strong>New World Calories:</strong> Potatoes and maize multiplied Afro-Eurasian harvests and stabilized population growth.</div>
      <div class="log-entry positive"><strong>Old World Livestock:</strong> Horses transformed North American Plains mobility, hunting, and trade.</div>
      <div class="log-entry alert"><strong>Pathogens &amp; Labor Shifts:</strong> Old World diseases caused steep Indigenous demographic collapse, intertwining with sugarcane plantations to drive forced-labor shifts.</div>
    `;

    this.reportModal.classList.remove('hidden');
  }
}
