import { ORATORY_TACTICS } from '../data/policies';
import { AudioController } from '../systems/audio';
import { AssemblySim } from '../systems/simulation';
import { FactionId, GameStateSnapshot, SaveRecord } from '../types';

export class HudController {
  private topHud = document.getElementById('top-hud')!;
  private midRow = document.getElementById('mid-row')!;
  private bottomDock = document.getElementById('bottom-dock')!;
  private dockContent = document.getElementById('dock-content')!;
  private alertStack = document.getElementById('alert-stack')!;
  private factionPanel = document.getElementById('faction-panel')!;

  private titleOverlay = document.getElementById('title-overlay')!;
  private helpOverlay = document.getElementById('help-overlay')!;
  private gameoverOverlay = document.getElementById('gameover-overlay')!;
  private gameoverBody = document.getElementById('gameover-body')!;
  private bestScoreBadge = document.getElementById('best-score-badge')!;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnCloseHelp = document.getElementById('btn-close-help') as HTMLButtonElement;

  private seasonTitle = document.getElementById('season-title')!;
  private seasonSub = document.getElementById('season-sub')!;

  private onStartRequested: () => void;
  private tacticToast = '';

  constructor(
    private sim: AssemblySim,
    private audio: AudioController,
    onStartRequested: () => void
  ) {
    this.onStartRequested = onStartRequested;

    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('klepsydra', 0.8);
      this.onStartRequested();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    this.btnHelp.addEventListener('click', () => {
      this.audio.play('click', 0.6);
      this.helpOverlay.classList.remove('hidden');
    });

    this.btnCloseHelp.addEventListener('click', () => {
      this.audio.play('click', 0.6);
      this.helpOverlay.classList.add('hidden');
    });

    this.sim.on('tacticUsed', ({ feedback }) => {
      this.tacticToast = feedback;
    });
  }

  setBestScore(record: SaveRecord): void {
    this.bestScoreBadge.textContent =
      record.bestScore > 0
        ? `Best Legacy Score: ${record.bestScore} (${record.termsCompleted} terms)`
        : 'Best Legacy Score: —';
  }

  render(state: GameStateSnapshot): void {
    this.btnMute.textContent = this.audio.isMuted() ? '🔇' : '🔊';

    if (state.screen === 'title') {
      this.titleOverlay.classList.remove('hidden');
      this.gameoverOverlay.classList.add('hidden');
      this.topHud.classList.add('hidden');
      this.midRow.classList.add('hidden');
      this.bottomDock.classList.add('hidden');
      return;
    }

    this.titleOverlay.classList.add('hidden');
    this.topHud.classList.remove('hidden');
    this.midRow.classList.remove('hidden');

    // Update Season Badge
    const seasonsUntilOstracism = 4 - (state.seasonIndex % 4);
    const ostracismLabel =
      state.seasonIndex % 4 === 0
        ? 'Ostracism Session!'
        : `Ostracism in ${seasonsUntilOstracism}`;
    this.seasonTitle.textContent = `Year ${state.year} · ${state.seasonName}`;
    this.seasonSub.textContent = `Session ${state.seasonIndex} / ${state.maxSeasons} · ${ostracismLabel}`;

    // Update Resource Meters
    this.updateMeter('treasury', state.treasury, state.treasury <= 20);
    this.updateMeter('grain', state.grain, state.grain < 35);
    this.updateMeter('fleet', state.fleet, state.fleet < 35);
    this.updateMeter('sparta', state.sparta, state.sparta >= 70);

    // Update Alerts / Civic Notes
    this.alertStack.innerHTML = '';
    for (const a of state.activeAlerts) {
      const div = document.createElement('div');
      div.className = `status-pill${a.crisis ? ' crisis' : ''}`;
      div.textContent = a.text;
      this.alertStack.appendChild(div);
    }

    // Update Faction Support Cards
    this.renderFactions(state);

    if (state.screen === 'gameover') {
      this.bottomDock.classList.add('hidden');
      this.renderGameOver(state);
      return;
    }

    this.gameoverOverlay.classList.add('hidden');
    this.bottomDock.classList.remove('hidden');

    // Render Bottom Assembly Dock for current phase
    switch (state.phase) {
      case 'agenda':
        this.tacticToast = '';
        this.renderAgendaDock(state);
        break;
      case 'deliberation':
        this.renderDeliberationDock(state);
        break;
      case 'ostracism':
        this.renderOstracismDock(state);
        break;
      case 'wage_demand':
        this.renderWageDemandDock(state);
        break;
      case 'power_vacuum':
        this.renderPowerVacuumDock(state);
        break;
      case 'result':
        this.renderResultDock(state);
        break;
      default:
        break;
    }
  }

  private updateMeter(key: string, value: number, danger: boolean): void {
    const valEl = document.getElementById(`val-${key}`);
    const barEl = document.getElementById(`bar-${key}`);
    const boxEl = document.getElementById(`meter-${key}`);
    if (valEl) valEl.textContent = String(value);
    if (barEl) barEl.style.width = `${Math.max(0, Math.min(100, value))}%`;
    if (boxEl) boxEl.classList.toggle('danger', danger);
  }

  private renderFactions(state: GameStateSnapshot): void {
    this.factionPanel.innerHTML = '';
    const ids: FactionId[] = ['merchants', 'sailors', 'farmers'];
    for (const id of ids) {
      const f = state.factions[id];
      const card = document.createElement('div');
      card.className = `faction-card${f.exiledSeasons > 0 ? ' exiled' : ''}`;
      const statusTag =
        f.exiledSeasons > 0
          ? `<span style="color:#9E2A2B;font-size:11px;">Exiled (${f.exiledSeasons})</span>`
          : `<span>${f.support}%</span>`;

      card.innerHTML = `
        <img class="faction-avatar" src="${f.avatarPath}" alt="${f.name}" />
        <div class="faction-info">
          <div class="faction-name">
            <span>${f.name}</span>
            ${statusTag}
          </div>
          <div class="faction-leader">${f.leaderName}</div>
          <div class="faction-bar-track">
            <div class="faction-bar-fill" style="width:${f.support}%; background:${f.colorHex};"></div>
          </div>
        </div>
      `;
      this.factionPanel.appendChild(card);
    }
  }

  private renderAgendaDock(state: GameStateSnapshot): void {
    const surchargeNote =
      state.policySurcharge > 0
        ? ` (+${state.policySurcharge} Drachmae Ostracism surcharge active)`
        : '';

    this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title">Assembly Agenda · Choose a Proposal to Champion</div>
        <div class="dock-hint">Select 1 decree to debate before the citizens of Athens${surchargeNote}</div>
      </div>
      <div class="policy-grid" id="policy-grid"></div>
    `;

    const grid = document.getElementById('policy-grid')!;
    state.currentAgenda.forEach((p, idx) => {
      const effCost = this.sim.getEffectivePolicyCost(p);
      const projYes = this.sim.computeProjectedYesPct(p);
      const btn = document.createElement('button');
      btn.className = 'policy-card';
      btn.dataset.policyIndex = String(idx);

      const warnText =
        p.isPopulist && state.grain < 40
          ? `Est. ${projYes}% · ⚠ Low Grain Risk`
          : p.isNavalExpedition
            ? `Est. ${projYes}% · ⚓ Fail = Blockade`
            : `Est. Vote: ${projYes}% YES`;

      btn.innerHTML = `
        <div class="policy-top">
          <span class="cat-tag ${p.category}">${p.category}</span>
          <span class="cost-tag">${effCost > 0 ? `${effCost} Drachmae` : 'Revenue / Free'}</span>
        </div>
        <div class="policy-name">${p.title}</div>
        <div class="policy-desc">${p.summary}</div>
        <div class="policy-meta">
          <span>${warnText}</span>
          <span style="color:#8F3718;">Debate →</span>
        </div>
      `;

      btn.addEventListener('click', () => {
        this.audio.play('click', 0.65);
        this.sim.selectPolicy(idx);
      });
      grid.appendChild(btn);
    });
  }

  private renderDeliberationDock(state: GameStateSnapshot): void {
    const p = state.selectedPolicy;
    if (!p) return;
    const effCost = this.sim.getEffectivePolicyCost(p);
    const pipsHtml = Array.from({ length: state.maxWaterMeasures }, (_, i) => {
      const full = i < state.waterMeasures;
      return `<div class="water-pip${full ? ' full' : ''}"></div>`;
    }).join('');

    this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title">Debating: ${p.title} <span style="font-size:13px;color:#8F3718;">(${effCost > 0 ? `${effCost} Drachmae` : 'No Cost'})</span></div>
        <div class="dock-hint">${this.tacticToast || 'Spend Klepsydra water measures to sway the live Assembly before calling the vote.'}</div>
      </div>
      <div class="delib-layout">
        <div class="klepsydra-box">
          <img class="klepsydra-img" src="assets/sprites/klepsydra.png" alt="Klepsydra Water-Clock" />
          <div class="klepsydra-info">
            <div style="font-size:13px;font-weight:700;">Klepsydra Clock</div>
            <div style="font-size:11.5px;color:#554334;">${state.waterMeasures} / ${state.maxWaterMeasures} measures left</div>
            <div class="water-pips">${pipsHtml}</div>
            ${
              state.usedTactics.length === 0
                ? '<button id="btn-back-agenda" class="secondary-btn" style="min-height:32px;padding:3px 8px;font-size:12px;margin-top:4px;">← Change Decree</button>'
                : ''
            }
          </div>
        </div>

        <div class="tactics-grid" id="tactics-grid"></div>

        <div class="vote-action-box">
          <div>
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:4px;">
              <span>Projected Vote</span>
              <span style="color:${state.projectedYesPct >= 50 ? '#3E6B29' : '#9E2A2B'}">${state.projectedYesPct}% YES</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-yes" style="width:${state.projectedYesPct}%"></div>
              <div class="vote-bar-mid"></div>
            </div>
          </div>
          <button id="btn-call-vote" class="primary-btn">Call the Vote</button>
        </div>
      </div>
    `;

    const backBtn = document.getElementById('btn-back-agenda');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        this.audio.play('click', 0.55);
        this.sim.backToAgenda();
      });
    }

    const tacticsGrid = document.getElementById('tactics-grid')!;
    for (const t of ORATORY_TACTICS) {
      const used = state.usedTactics.includes(t.id);
      const disabled =
        used || state.waterMeasures < t.waterCost || (t.cost > 0 && state.treasury < t.cost);
      const btn = document.createElement('button');
      btn.className = 'tactic-btn';
      btn.disabled = disabled;
      btn.innerHTML = `
        <div class="tactic-title">
          <span>${t.label}</span>
          <span style="color:#8F3718;">${t.cost > 0 ? `-${t.cost} Dr` : '1 Water'}</span>
        </div>
        <div class="tactic-sub">${used ? 'Spoken this session' : t.desc}</div>
      `;
      btn.addEventListener('click', () => {
        this.audio.play('klepsydra', 0.72);
        this.sim.useTactic(t.id);
      });
      tacticsGrid.appendChild(btn);
    }

    const callVoteBtn = document.getElementById('btn-call-vote')!;
    callVoteBtn.addEventListener('click', () => {
      this.audio.play('pebble', 0.8);
      this.sim.callVote();
    });
  }

  private renderOstracismDock(state: GameStateSnapshot): void {
    this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title">Annual Ostracism Vote · Scratch a Name on Terracotta Shards</div>
        <div class="dock-hint">Banishing a leader boosts rivals (+10), raises policy costs (+6 for 2 seasons), and sparks a power vacuum.</div>
      </div>
      <div class="ostracism-grid" id="ostracism-grid"></div>
    `;

    const grid = document.getElementById('ostracism-grid')!;
    const ids: FactionId[] = ['merchants', 'sailors', 'farmers'];
    for (const id of ids) {
      const f = state.factions[id];
      const btn = document.createElement('button');
      btn.className = 'ostrakon-card';
      btn.innerHTML = `
        <img src="assets/sprites/ostrakon.png" alt="Ostrakon Shard" />
        <div style="font-size:14px;font-weight:700;">Banish ${f.leaderName}</div>
        <div style="font-size:12px;color:#554334;">${f.name} (${f.support}%)</div>
        <div style="font-size:11.5px;font-weight:700;color:#9E2A2B;">Cast Ostrakon →</div>
      `;
      btn.addEventListener('click', () => {
        this.audio.play('ostrakon', 0.85);
        this.sim.resolveOstracism(id);
      });
      grid.appendChild(btn);
    }

    const defendBtn = document.createElement('button');
    defendBtn.className = 'ostrakon-card';
    defendBtn.style.background = '#F3EAD7';
    defendBtn.innerHTML = `
      <img src="assets/sprites/klepsydra.png" alt="Defend Unity" />
      <div style="font-size:14px;font-weight:700;">Defend Civic Unity</div>
      <div style="font-size:12px;color:#554334;">Pay 6 Drachmae · No Exile</div>
      <div style="font-size:11.5px;font-weight:700;color:#4B7A34;">Calm Assembly →</div>
    `;
    defendBtn.addEventListener('click', () => {
      this.audio.play('klepsydra', 0.75);
      this.sim.resolveOstracism('defend');
    });
    grid.appendChild(defendBtn);
  }

  private renderWageDemandDock(state: GameStateSnapshot): void {
    this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title" style="color:#9E2A2B;">Grain Shortage! Sailors Demand Higher Wages</div>
        <div class="dock-hint">With Grain at ${state.grain}, citizen trireme rowers demand extra silver to stay at their oars.</div>
      </div>
      <div class="result-row">
        <button id="btn-pay-sailors" class="primary-btn" style="flex:1;">Pay +8 Drachmae Hazard Wages (+6 Sailors)</button>
        <button id="btn-refuse-sailors" class="secondary-btn" style="flex:1;">Refuse Demand (-14 Fleet, -12 Sailors, +6 Sparta)</button>
      </div>
    `;
    document.getElementById('btn-pay-sailors')!.addEventListener('click', () => {
      this.audio.play('coin', 0.8);
      this.sim.resolveWageDemand(true);
    });
    document.getElementById('btn-refuse-sailors')!.addEventListener('click', () => {
      this.audio.play('spartan', 0.8);
      this.sim.resolveWageDemand(false);
    });
  }

  private renderPowerVacuumDock(state: GameStateSnapshot): void {
    const ev = state.pendingVacuum;
    if (!ev) return;
    this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title" style="color:#8F3718;">${ev.title}</div>
        <div class="dock-hint">${ev.description}</div>
      </div>
      <div class="result-row">
        <button id="btn-vac-0" class="primary-btn" style="flex:1;text-align:left;">
          <div>${ev.choices[0].label}</div>
          <div style="font-size:12px;font-weight:400;opacity:0.92;">${ev.choices[0].desc}</div>
        </button>
        <button id="btn-vac-1" class="secondary-btn" style="flex:1;text-align:left;">
          <div>${ev.choices[1].label}</div>
          <div style="font-size:12px;font-weight:400;">${ev.choices[1].desc}</div>
        </button>
      </div>
    `;
    document.getElementById('btn-vac-0')!.addEventListener('click', () => {
      this.audio.play('click', 0.75);
      this.sim.resolvePowerVacuum(0);
    });
    document.getElementById('btn-vac-1')!.addEventListener('click', () => {
      this.audio.play('click', 0.75);
      this.sim.resolvePowerVacuum(1);
    });
  }

  private renderResultDock(state: GameStateSnapshot): void {
    const r = state.lastResult;
    if (!r) return;
    const isFinal = state.seasonIndex >= state.maxSeasons;
    this.dockContent.innerHTML = `
      <div class="result-row">
        <div class="result-copy">
          <span class="result-badge ${r.badgeType}">${r.badgeText}</span>
          <div style="font-size:16px;font-weight:700;color:#1B1612;">${r.headline}</div>
          <div style="font-size:13px;color:#3D3024;margin-top:2px;">${r.details}</div>
          <div class="civic-note">${r.civicNote}</div>
        </div>
        <button id="btn-next-season" class="primary-btn" style="min-width:175px;">
          ${isFinal ? 'View Civic Legacy →' : 'Next Season →'}
        </button>
      </div>
    `;

    document.getElementById('btn-next-season')!.addEventListener('click', () => {
      this.audio.play('klepsydra', 0.7);
      this.sim.nextTurn();
    });
  }

  private renderGameOver(state: GameStateSnapshot): void {
    this.gameoverOverlay.classList.remove('hidden');
    const rank = !state.victory
      ? 'Democracy Imperiled'
      : state.score >= 1450
        ? 'Periclean Statesman'
        : state.score >= 1200
          ? 'Pillar of the Pnyx'
          : 'Steadfast Citizen-Orator';

    this.gameoverBody.innerHTML = `
      <div class="title-eyebrow">${state.victory ? 'Term Complete · Athenian Legacy' : 'Assembly Crisis · Term Ended'}</div>
      <h2 class="game-title" style="font-size:32px;">${rank}</h2>
      <p class="title-sub">${state.endReason}</p>
      <div class="summary-grid">
        <div class="summary-stat"><span>Legacy Score</span><strong>${state.score}</strong></div>
        <div class="summary-stat"><span>Seasons Led</span><strong>${state.seasonIndex} / ${state.maxSeasons}</strong></div>
        <div class="summary-stat"><span>Treasury / Grain</span><strong>${state.treasury} / ${state.grain}</strong></div>
        <div class="summary-stat"><span>Fleet / Sparta Threat</span><strong>${state.fleet} / ${state.sparta}</strong></div>
        <div class="summary-stat"><span>Decrees Passed</span><strong>${state.passedBills}</strong></div>
        <div class="summary-stat"><span>Ostracisms Enacted</span><strong>${state.ostracismsCount}</strong></div>
      </div>
      <div class="civic-note" style="font-size:13.5px;">
        <strong>Athens vs. Sparta Comparison:</strong> Where Sparta enforced stability through a rigid military oligarchy (two kings, Ephors, and a 28-elder Gerousia), Athens entrusted war, grain, and law to open citizen debate on the Pnyx—demanding constant coalition-building, fiscal discipline, and vigilance against both famine and faction.
      </div>
      <div style="display:flex;justify-content:center;margin-top:4px;">
        <button id="btn-restart" class="primary-btn" style="min-width:220px;">Begin New Assembly Term</button>
      </div>
    `;

    document.getElementById('btn-restart')!.addEventListener('click', () => {
      this.audio.play('klepsydra', 0.8);
      this.sim.startNewTerm();
    });
  }
}
