import { AudioManager } from '@pillowfort/web-kit/audio';
import { SimulationEngine } from './simulation';
import { MapScene } from './scenes/MapScene';
import { LayerState, QuotaLevel, ScenarioId, SimulationState } from './types';

export class UIController {
  private sim: SimulationEngine;
  private audio: AudioManager;
  private getScene: () => MapScene | null;
  private activeTab: 'node' | 'diplomacy' = 'node';
  private audioStarted = false;

  // Cached DOM references
  private titleOverlay = document.getElementById('title-overlay')!;
  private topBar = document.getElementById('top-bar')!;
  private midRow = document.getElementById('mid-row')!;
  private bottomBar = document.getElementById('bottom-bar')!;
  private rightPanel = document.getElementById('right-panel')!;
  private inspectorBody = document.getElementById('inspector-body')!;
  private legendModal = document.getElementById('legend-modal')!;
  private reportModal = document.getElementById('report-modal')!;

  private hudYear = document.getElementById('hud-year')!;
  private hudTheater = document.getElementById('hud-theater')!;
  private hudEpoch = document.getElementById('hud-epoch')!;
  private hudSov = document.getElementById('hud-sovereignty')!;
  private barSov = document.getElementById('bar-sovereignty')!;
  private hudUnrest = document.getElementById('hud-unrest')!;
  private barUnrest = document.getElementById('bar-unrest')!;
  private hudTreasury = document.getElementById('hud-treasury')!;
  private hudDiplomacy = document.getElementById('hud-diplomacy')!;
  private demRubber = document.getElementById('dem-rubber')!;
  private demCopper = document.getElementById('dem-copper')!;
  private demPalm = document.getElementById('dem-palm')!;
  private dispatchTag = document.getElementById('dispatch-tag')!;
  private dispatchText = document.getElementById('dispatch-text')!;
  private muteBtn = document.getElementById('btn-mute')!;

  constructor(sim: SimulationEngine, audio: AudioManager, getScene: () => MapScene | null) {
    this.sim = sim;
    this.audio = audio;
    this.getScene = getScene;

    this.bindEvents();
    this.sim.on('stateChanged', (st: SimulationState) => this.render(st));
    this.render(this.sim.state);
  }

  private unlockAudioOnce(): void {
    if (this.audioStarted) return;
    this.audioStarted = true;
    this.audio.unlock();
    this.audio.playBgm('bgm', { loop: true, volume: 0.38, fadeMs: 600 });
  }

  private bindEvents(): void {
    // Scenario selector cards on Title
    document.querySelectorAll<HTMLElement>('.scenario-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.scenario as ScenarioId;
        if (!id) return;
        document.querySelectorAll('.scenario-card').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
        this.sim.loadScenario(id, false);
      });
    });

    // Begin Survey CTA
    document.getElementById('start-btn')?.addEventListener('click', () => {
      this.unlockAudioOnce();
      this.sim.startGame();
    });

    // Legend / Guide modal
    const openLegend = () => {
      this.legendModal.classList.add('open');
      this.audio.playSfx('click');
    };
    const closeLegend = () => {
      this.legendModal.classList.remove('open');
      this.audio.playSfx('click');
    };
    document.getElementById('title-legend-btn')?.addEventListener('click', openLegend);
    document.getElementById('btn-legend')?.addEventListener('click', openLegend);
    document.getElementById('close-legend-btn')?.addEventListener('click', closeLegend);
    document.getElementById('legend-ok-btn')?.addEventListener('click', closeLegend);

    // Mute toggle
    this.muteBtn.addEventListener('click', () => {
      this.unlockAudioOnce();
      this.audio.toggleMute();
      this.muteBtn.textContent = this.audio.isMuted() ? '✕' : '♪';
    });

    // Advance Epoch
    document.getElementById('btn-next-turn')?.addEventListener('click', () => {
      this.unlockAudioOnce();
      this.sim.advanceEpoch();
    });

    // Layer toggles
    document.querySelectorAll<HTMLButtonElement>('.layer-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const layer = btn.dataset.layer as keyof LayerState;
        if (layer) this.sim.toggleLayer(layer);
      });
    });

    // Build mode buttons
    document.querySelectorAll<HTMLButtonElement>('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode as 'inspect' | 'extractive' | 'local';
        if (mode) this.sim.setBuildMode(mode);
      });
    });

    // Inspector tabs
    document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = (btn.dataset.tab as 'node' | 'diplomacy') || 'node';
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderInspector(this.sim.state);
      });
    });

    // Mobile drawer toggle
    document.getElementById('mobile-drawer-toggle')?.addEventListener('click', () => {
      this.rightPanel.classList.toggle('mobile-open');
    });

    // Zoom & Theater Switch
    document.getElementById('btn-zoom-in')?.addEventListener('click', () => this.getScene()?.zoomBy(1.18));
    document.getElementById('btn-zoom-out')?.addEventListener('click', () => this.getScene()?.zoomBy(0.84));
    document.getElementById('btn-zoom-reset')?.addEventListener('click', () => this.getScene()?.resetView());
    document.getElementById('btn-theater-switch')?.addEventListener('click', () => this.sim.returnToTitle());

    // Report actions
    document.getElementById('btn-replay')?.addEventListener('click', () => {
      this.reportModal.classList.remove('open');
      this.sim.loadScenario(this.sim.state.scenarioId, true);
    });
    document.getElementById('btn-change-theater')?.addEventListener('click', () => {
      this.reportModal.classList.remove('open');
      this.sim.returnToTitle();
    });
  }

  public render(state: SimulationState): void {
    const playing = state.screen === 'playing';
    this.titleOverlay.classList.toggle('hidden', state.screen !== 'title');
    this.topBar.classList.toggle('visible', state.screen !== 'title');
    this.midRow.classList.toggle('visible', state.screen !== 'title');
    this.bottomBar.classList.toggle('visible', state.screen !== 'title');

    // Sync scenario card highlight
    document.querySelectorAll<HTMLElement>('.scenario-card').forEach((c) => {
      c.classList.toggle('selected', c.dataset.scenario === state.scenarioId);
    });

    // Top HUD telemetry
    this.hudYear.textContent = String(state.year);
    this.hudTheater.textContent = this.sim.scenario.name;
    this.hudEpoch.textContent = `Epoch ${state.epoch} / ${state.maxEpochs}`;
    this.hudSov.textContent = String(state.sovereignty);
    this.barSov.style.width = `${state.sovereignty}%`;
    this.barSov.style.background = state.sovereignty < 30 ? '#9e2f28' : '#246662';

    this.hudUnrest.textContent = String(state.unrest);
    this.barUnrest.style.width = `${state.unrest}%`;
    this.barUnrest.style.background = state.unrest >= 60 ? '#c92a22' : '#b87e28';

    this.hudTreasury.textContent = String(state.treasury);
    this.hudDiplomacy.textContent = String(state.diplomacy);

    this.demRubber.textContent = `${state.demandMet.rubber}%`;
    this.demCopper.textContent = `${state.demandMet.copper}%`;
    this.demPalm.textContent = `${state.demandMet.palm_oil}%`;

    // Layer toggle states
    document.querySelectorAll<HTMLButtonElement>('.layer-toggle').forEach((btn) => {
      const layer = btn.dataset.layer as keyof LayerState;
      const on = state.layers[layer];
      btn.classList.toggle('active', on);
      const st = btn.querySelector('.layer-status');
      if (st) st.textContent = on ? 'ON' : 'OFF';
    });

    // Build mode states
    const mInsp = document.getElementById('mode-inspect')!;
    const mExt = document.getElementById('mode-extractive')!;
    const mLoc = document.getElementById('mode-local')!;
    mInsp.classList.toggle('active-inspect', state.buildMode === 'inspect');
    mExt.classList.toggle('active-extractive', state.buildMode === 'extractive');
    mLoc.classList.toggle('active-local', state.buildMode === 'local');

    // Bottom dispatch
    this.dispatchTag.textContent = state.latestEvent.tag;
    this.dispatchText.textContent = state.latestEvent.message;
    this.dispatchTag.style.background =
      state.latestEvent.tag === 'Unrest' || state.latestEvent.tag === 'Depletion'
        ? '#9e2f28'
        : state.latestEvent.tag === 'Treaty' || state.latestEvent.tag === 'Defense'
          ? '#246662'
          : '#b87e28';

    if (playing) {
      this.renderInspector(state);
    }

    // Historical Report modal
    if (state.screen === 'gameover' && state.report) {
      this.renderReport(state);
      this.reportModal.classList.add('open');
    } else {
      this.reportModal.classList.remove('open');
    }
  }

  private renderInspector(state: SimulationState): void {
    if (this.activeTab === 'diplomacy') {
      this.renderDiplomacyTab(state);
      return;
    }

    const node = state.selectedNodeId ? this.sim.getNode(state.selectedNodeId) : undefined;
    if (!node) {
      this.inspectorBody.innerHTML = `<p style="color:var(--ink-secondary)">Click any map medallion to inspect reserves, labor stability, fortifications, or rail links.</p>`;
      return;
    }

    const edges = this.sim.getConnectedEdges(node.id);
    const kindLabel = node.kind.replace('_', ' ').toUpperCase();

    let html = `
      <div class="insp-heading">
        <span>${node.name}</span>
        <span class="stat-mono" style="font-size:10px;color:var(--ink-secondary)">${kindLabel}</span>
      </div>
      <div class="insp-sub">${node.polity} • Terrain: <b>${node.terrain}</b></div>
      <p style="margin:0 0 8px 0;font-size:12.5px;color:var(--ink-secondary)">${node.description}</p>
      <div class="stat-row"><span>Defense Rating</span><span class="stat-mono">${node.defenseBonus}${node.fortified ? ' (Fortified)' : ''}</span></div>
    `;

    if (node.resource !== 'none') {
      html += `
        <div class="stat-row"><span>Commodity</span><span class="stat-mono">${node.resource.replace('_', ' ').toUpperCase()}</span></div>
        <div class="stat-row"><span>Remaining Reserves</span><span class="stat-mono" style="color:${node.reserves <= 20 ? '#9e2f28' : '#246662'}">${node.reserves}%</span></div>
      `;
    }

    html += `<div class="action-stack">`;

    // Strike alert actions
    if (node.unrestStrike) {
      html += `
        <div class="action-card" style="border-color:#9e2f28;background:rgba(158,47,40,0.09)">
          <div class="action-card-head" style="color:#9e2f28"><span>⚠ Labor Strike Active</span></div>
          <div class="action-card-desc">Extractive rail output is halted until resolved.</div>
          <div style="display:flex;gap:5px">
            <button class="btn btn-teal" style="flex:1;font-size:11.5px" data-act="reform" data-id="${node.id}">Reform (£22)</button>
            <button class="btn btn-primary" style="flex:1;font-size:11.5px" data-act="suppress" data-id="${node.id}">Suppress (£15)</button>
          </div>
        </div>
      `;
    }

    // Extraction Quota control
    if (node.resource !== 'none') {
      const q = node.quota;
      html += `
        <div class="action-card">
          <div class="action-card-head"><span>Extraction Quota</span><span class="stat-mono">${q.toUpperCase()}</span></div>
          <div class="action-card-desc">Forced quotas boost European export &amp; £ but rapidly deplete reserves and spark strikes.</div>
          <div class="quota-group">
            <button class="btn quota-btn ${q === 'low' ? 'active' : ''}" data-quota="low" data-id="${node.id}">Low</button>
            <button class="btn quota-btn ${q === 'standard' ? 'active' : ''}" data-quota="standard" data-id="${node.id}">Std</button>
            <button class="btn quota-btn ${q === 'forced' ? 'active' : ''}" data-quota="forced" data-id="${node.id}">Forced</button>
          </div>
        </div>
      `;
    }

    // Fortify / Military Resistance
    if (!node.fortified && node.kind !== 'port') {
      const cost = node.terrain === 'highlands' ? 28 : 36;
      html += `
        <div class="action-card">
          <div class="action-card-head"><span>Highland / Military Defense</span><span class="stat-mono">£${cost}</span></div>
          <div class="action-card-desc">Deploy modernized arms &amp; bastion works to repel colonial incursions (+${node.terrain === 'highlands' ? 25 : 15} Def).</div>
          <button class="btn btn-teal" style="width:100%" data-act="fortify" data-id="${node.id}">Fortify Position (£${cost})</button>
        </div>
      `;
    }

    // Diplomatic Modernization on Capitals
    if (node.kind === 'city' && !node.modernized) {
      html += `
        <div class="action-card">
          <div class="action-card-head"><span>Diplomatic Modernization</span><span class="stat-mono">£35</span></div>
          <div class="action-card-desc">Modernize ministries &amp; envoys (+2 Seals ⚷, +8% Sovereignty, −5% Unrest).</div>
          <button class="btn btn-teal" style="width:100%" data-act="modernize" data-id="${node.id}">Modernize Capital (£35)</button>
        </div>
      `;
    }

    // Corridor connections from this node
    html += `<div class="dock-title" style="margin-top:6px"><span>Connected Corridors</span><span>${edges.length}</span></div>`;
    for (const edge of edges) {
      const otherId = edge.from === node.id ? edge.to : edge.from;
      const other = this.sim.getNode(otherId);
      if (!other) continue;
      const statusText =
        edge.network === 'extractive'
          ? 'Extractive Rail'
          : edge.network === 'local'
            ? 'Local Network'
            : 'Unbuilt';

      html += `
        <div class="action-card">
          <div class="action-card-head">
            <span>↔ ${other.name}</span>
            <span class="stat-mono" style="font-size:10.5px">${statusText}</span>
          </div>
          <div style="display:flex;gap:5px;margin-top:4px">
            <button class="btn btn-primary" style="flex:1;font-size:11px;min-height:30px;padding:4px"
              data-edge="${edge.id}" data-kind="extractive" ${edge.network === 'extractive' ? 'disabled' : ''}>
              ═ Rail £${edge.costExtractive}
            </button>
            <button class="btn btn-teal" style="flex:1;font-size:11px;min-height:30px;padding:4px"
              data-edge="${edge.id}" data-kind="local" ${edge.network === 'local' ? 'disabled' : ''}>
              ∿ Local £${edge.costLocal}
            </button>
          </div>
        </div>
      `;
    }

    html += `</div>`;
    this.inspectorBody.innerHTML = html;

    // Bind dynamic inspector buttons
    this.inspectorBody.querySelectorAll<HTMLButtonElement>('[data-quota]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sim.setNodeQuota(btn.dataset.id!, btn.dataset.quota as QuotaLevel);
      });
    });
    this.inspectorBody.querySelectorAll<HTMLButtonElement>('[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.act;
        const id = btn.dataset.id!;
        if (act === 'reform') this.sim.resolveStrike(id, 'reform');
        else if (act === 'suppress') this.sim.resolveStrike(id, 'suppress');
        else if (act === 'fortify') this.sim.fortifyNode(id);
        else if (act === 'modernize') this.sim.modernizeCapital(id);
      });
    });
    this.inspectorBody.querySelectorAll<HTMLButtonElement>('[data-edge]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sim.buildCorridor(btn.dataset.edge!, btn.dataset.kind as 'extractive' | 'local');
      });
    });
  }

  private renderDiplomacyTab(state: SimulationState): void {
    let html = `
      <div class="insp-heading"><span>Imperial Powers &amp; Treaties</span><span class="stat-mono">${state.diplomacy} ⚷</span></div>
      <div class="insp-sub">Exploit inter-imperial rivalries or sign buffer-state treaties to lock contested borders.</div>
      <div class="action-stack">
    `;

    for (const rival of state.rivals) {
      html += `
        <div class="action-card">
          <div class="action-card-head">
            <span style="color:${rival.color}">${rival.name}</span>
            <span class="stat-mono">${rival.treatySigned ? 'TREATY' : `Pressure ${rival.pressure}%`}</span>
          </div>
          <div class="action-card-desc">
            Sphere: ${rival.sphere}<br>
            Rival: <b>${rival.rivalryWith}</b>
          </div>
          <div style="display:flex;gap:5px">
            <button class="btn" style="flex:1;font-size:11px;min-height:30px;padding:4px"
              data-rival-act="exploit" data-rival-id="${rival.id}" ${state.diplomacy < 1 ? 'disabled' : ''}>
              Exploit Rivalry (1⚷)
            </button>
            <button class="btn btn-teal" style="flex:1;font-size:11px;min-height:30px;padding:4px"
              data-rival-act="treaty" data-rival-id="${rival.id}" ${rival.treatySigned || state.diplomacy < 2 || state.treasury < 20 ? 'disabled' : ''}>
              ${rival.treatySigned ? 'Ratified ✓' : 'Buffer Treaty (2⚷ £20)'}
            </button>
          </div>
        </div>
      `;
    }

    html += `</div>`;
    this.inspectorBody.innerHTML = html;

    this.inspectorBody.querySelectorAll<HTMLButtonElement>('[data-rival-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.rivalAct;
        const id = btn.dataset.rivalId!;
        if (act === 'exploit') this.sim.exploitRivalry(id);
        else if (act === 'treaty') this.sim.signBufferTreaty(id);
      });
    });
  }

  private renderReport(state: SimulationState): void {
    const r = state.report;
    if (!r) return;
    document.getElementById('report-title')!.textContent = r.title;
    document.getElementById('report-grade')!.textContent = r.grade;
    document.getElementById('report-summary')!.textContent = r.summary;
    document.getElementById('report-takeaway')!.textContent = r.takeaway;

    document.getElementById('report-stats')!.innerHTML = `
      <div class="report-stat-box">
        <div class="report-stat-label">Final Sovereignty</div>
        <div class="report-stat-val" style="color:#246662">${r.sovereignty}%</div>
      </div>
      <div class="report-stat-box">
        <div class="report-stat-label">Labor Unrest</div>
        <div class="report-stat-val" style="color:#9e2f28">${r.unrest}%</div>
      </div>
      <div class="report-stat-box">
        <div class="report-stat-label">Rail Topology</div>
        <div class="report-stat-val">${r.extractiveCount} Ext / ${r.localCount} Loc</div>
      </div>
      <div class="report-stat-box">
        <div class="report-stat-label">Industrial Demand Met</div>
        <div class="report-stat-val">${r.avgDemandMet}%</div>
      </div>
    `;
  }
}
