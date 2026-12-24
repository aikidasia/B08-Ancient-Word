import EventEmitter from 'eventemitter3';
import { COSTS, TAX_FARM_LABELS } from './data';
import { calcProjectedEconomy, calcProvinceIncome, getProvince } from './simulation';
import type { CharterType, EmpireGameState, TaxFarmLevel, UprisingAction } from './types';

export interface UiCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onSelectProvince: (id: string | null) => void;
  onSetTaxFarm: (provinceId: string, level: TaxFarmLevel) => void;
  onSetCharter: (provinceId: string, charter: CharterType) => void;
  onModernizePort: (provinceId: string) => void;
  onModernizeArtillery: (provinceId: string) => void;
  onDeployIntrigue: (provinceId: string) => void;
  onResolveUprising: (provinceId: string, action: UprisingAction) => void;
  onEndTurn: () => void;
  onChooseEvent: (choiceId: string) => void;
  onToggleMute: () => boolean;
}

export class DivanUI {
  private bus: EventEmitter;
  private getState: () => EmpireGameState;
  private cb: UiCallbacks;
  private toastTimer: number | null = null;
  private rulesOpen = false;
  private sceneReady = false;

  // DOM refs
  private hudBar = document.getElementById('hud-bar')!;
  private bottomBar = document.getElementById('bottom-bar')!;
  private valTreasury = document.getElementById('val-treasury')!;
  private valTreasuryDelta = document.getElementById('val-treasury-delta')!;
  private valStability = document.getElementById('val-stability')!;
  private stabilityFill = document.getElementById('stability-fill')!;
  private valArtillery = document.getElementById('val-artillery')!;
  private valTrade = document.getElementById('val-trade')!;
  private valAtlantic = document.getElementById('val-atlantic')!;
  private valTurn = document.getElementById('val-turn')!;

  private btnRules = document.getElementById('btn-rules') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnEndTurn = document.getElementById('btn-end-turn') as HTMLButtonElement;
  private endTurnSub = document.getElementById('end-turn-sub')!;
  private crisisSummary = document.getElementById('crisis-summary')!;

  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;

  private provinceDrawer = document.getElementById('province-drawer')!;
  private provinceBody = document.getElementById('province-body')!;
  private btnCloseDrawer = document.getElementById('btn-close-drawer') as HTMLButtonElement;

  private eventModal = document.getElementById('event-modal')!;
  private eventCategory = document.getElementById('event-category')!;
  private eventTitle = document.getElementById('event-title')!;
  private eventDesc = document.getElementById('event-desc')!;
  private eventChoices = document.getElementById('event-choices')!;

  private rulesModal = document.getElementById('rules-modal')!;
  private btnCloseRules = document.getElementById('btn-close-rules') as HTMLButtonElement;

  private gameoverModal = document.getElementById('gameover-modal')!;
  private gameoverBadge = document.getElementById('gameover-badge')!;
  private gameoverTitle = document.getElementById('gameover-title')!;
  private gameoverReason = document.getElementById('gameover-reason')!;
  private gameoverStats = document.getElementById('gameover-stats')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private toastEl = document.getElementById('divan-toast')!;

  constructor(bus: EventEmitter, getState: () => EmpireGameState, cb: UiCallbacks) {
    this.bus = bus;
    this.getState = getState;
    this.cb = cb;

    this.bindStaticEvents();
    this.bus.on('sceneReady', () => {
      this.sceneReady = true;
      this.btnStart.disabled = false;
    });
    this.bus.on('stateChanged', () => this.render());
    this.bus.on('toast', (msg: string) => this.showToast(msg));

    this.render();
  }

  private bindStaticEvents(): void {
    this.btnStart.addEventListener('click', () => {
      if (!this.sceneReady) return;
      this.cb.onStart();
    });

    this.btnRestart.addEventListener('click', () => {
      this.cb.onRestart();
    });

    this.btnEndTurn.addEventListener('click', () => {
      this.cb.onEndTurn();
    });

    this.btnCloseDrawer.addEventListener('click', () => {
      this.cb.onSelectProvince(null);
    });

    this.btnRules.addEventListener('click', () => {
      this.rulesOpen = !this.rulesOpen;
      this.render();
    });

    this.btnCloseRules.addEventListener('click', () => {
      this.rulesOpen = false;
      this.render();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.cb.onToggleMute();
      this.updateMuteButton(muted);
    });

    window.addEventListener('keydown', (e) => {
      const st = this.getState();
      if (e.key === 'Escape') {
        if (this.rulesOpen) {
          this.rulesOpen = false;
          this.render();
        } else if (st.selectedProvinceId) {
          this.cb.onSelectProvince(null);
        }
      } else if ((e.key === 'Enter' || e.key === ' ') && st.screen === 'title' && this.sceneReady) {
        e.preventDefault();
        this.cb.onStart();
      } else if (e.key.toLowerCase() === 'm') {
        const muted = this.cb.onToggleMute();
        this.updateMuteButton(muted);
      } else if (st.screen === 'playing' && !st.activeEvent && !this.rulesOpen) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < st.provinces.length) {
          this.cb.onSelectProvince(st.provinces[idx].id);
        }
      }
    });
  }

  public updateMuteButton(muted: boolean): void {
    this.btnMute.textContent = muted ? '× Muted' : '♪ Sound';
    this.btnMute.setAttribute('aria-pressed', String(muted));
  }

  public showToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('visible');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, 3400);
  }

  public render(): void {
    const st = this.getState();
    const econ = calcProjectedEconomy(st);

    // Visibility of main layers
    const playing = st.screen === 'playing';
    this.titleOverlay.classList.toggle('hidden', st.screen !== 'title');
    this.hudBar.classList.toggle('hidden', !playing);
    this.bottomBar.classList.toggle('hidden', !playing);
    this.rulesModal.classList.toggle('hidden', !this.rulesOpen);
    this.gameoverModal.classList.toggle('hidden', st.screen !== 'gameover');

    // Top HUD values
    this.valTreasury.textContent = `${st.treasury}g`;
    this.valTreasury.classList.toggle('danger-text', st.treasury < 0);
    const sign = econ.netGold >= 0 ? '+' : '';
    this.valTreasuryDelta.textContent = `${sign}${econ.netGold}g/turn`;
    this.valTreasuryDelta.className = `hud-sub ${econ.netGold >= 0 ? 'good-text' : 'danger-text'}`;

    this.valStability.textContent = `${st.stability}%`;
    this.stabilityFill.style.width = `${st.stability}%`;
    this.stabilityFill.style.background =
      st.stability < 30 ? '#d93b3b' : st.stability < 55 ? '#e8a838' : '#3eb489';

    this.valArtillery.textContent = `${st.artilleryStrength}`;
    this.valTrade.textContent = `+${econ.tradeIncome}g`;
    this.valAtlantic.textContent = `Atlantic -${st.atlanticShiftPct}%`;
    this.valTurn.textContent = `Turn ${st.turn}/${st.maxTurns} · ${st.year} CE`;

    // Bottom bar alerts & End Turn CTA
    const uprisings = st.provinces.filter((p) => p.uprising);
    const meddling = st.provinces.filter((p) => p.foreignMeddling);
    if (uprisings.length > 0) {
      this.crisisSummary.textContent = `⚠ Uprising in ${uprisings.map((p) => p.name).join(', ')} — Tap seal to respond`;
      this.crisisSummary.className = 'crisis-pill alert';
    } else if (meddling.length > 0) {
      this.crisisSummary.textContent = `🕵 Foreign Meddling in ${meddling.map((p) => p.name).join(', ')}`;
      this.crisisSummary.className = 'crisis-pill warn';
    } else {
      this.crisisSummary.textContent = 'Select any provincial seal on the map to issue imperial decrees';
      this.crisisSummary.className = 'crisis-pill calm';
    }

    this.btnEndTurn.disabled = Boolean(st.activeEvent) || !playing;
    this.endTurnSub.textContent = `${sign}${econ.netGold}g net`;

    // Province Dossier Drawer
    const selected = playing && !st.activeEvent ? getProvince(st, st.selectedProvinceId) : null;
    this.provinceDrawer.classList.toggle('hidden', !selected);
    if (selected) {
      this.renderProvinceDrawer(st, selected);
    }

    // Court Event Modal
    const ev = playing ? st.activeEvent : null;
    this.eventModal.classList.toggle('hidden', !ev);
    if (ev) {
      this.eventCategory.textContent = ev.category;
      this.eventTitle.textContent = ev.title;
      this.eventDesc.textContent = ev.description;
      this.eventChoices.innerHTML = '';
      for (const ch of ev.choices) {
        const btn = document.createElement('button');
        btn.className = 'event-choice-btn';
        btn.innerHTML = `
          <div class="choice-title">${ch.label}</div>
          <div class="choice-summary">${ch.summary}</div>
          <div class="choice-effects">${ch.effectsText}</div>
        `;
        btn.addEventListener('click', () => this.cb.onChooseEvent(ch.id));
        this.eventChoices.appendChild(btn);
      }
    }

    // Victory / Defeat Chronicle
    if (st.screen === 'gameover' && st.victory) {
      const v = st.victory;
      this.gameoverBadge.textContent = v.won ? `Imperial Grade: ${v.grade}` : 'Divan Dissolved';
      this.gameoverBadge.className = `chronicle-badge ${v.won ? 'won' : 'lost'}`;
      this.gameoverTitle.textContent = v.won
        ? 'A Century of Imperial Harmony'
        : 'The Empire Fractures';
      this.gameoverReason.textContent = v.reason;
      this.gameoverStats.innerHTML = `
        <div class="stat-box"><span>Legitimacy Score</span><strong>${v.legitimacyScore}</strong></div>
        <div class="stat-box"><span>Final Stability</span><strong>${st.stability}%</strong></div>
        <div class="stat-box"><span>Treasury</span><strong>${st.treasury}g</strong></div>
        <div class="stat-box"><span>Modernized Ports</span><strong>${v.modernizedPorts} / 5</strong></div>
        <div class="stat-box"><span>Artillery Batteries</span><strong>${v.artilleryBatteries} / 6</strong></div>
        <div class="stat-box"><span>Tolerant Millets</span><strong>${v.tolerantProvinces} / 6</strong></div>
      `;
    }
  }

  private renderProvinceDrawer(st: EmpireGameState, p: ReturnType<typeof getProvince> & {}): void {
    const inc = calcProvinceIncome(p, st.atlanticShiftPct);
    const loyaltyColor =
      p.uprising || p.loyalty < 25 ? '#d93b3b' : p.loyalty < 50 ? '#e8a838' : '#3eb489';

    let html = `
      <div class="prov-header">
        <div>
          <div class="prov-continent">${p.continent} · ${p.title}</div>
          <h2 class="prov-name">${p.name}</h2>
        </div>
        <div class="prov-income-chip">+${inc.total}g/turn</div>
      </div>
      <p class="prov-lore">${p.lore}</p>

      <div class="prov-metrics">
        <div class="metric-row">
          <span>Provincial Loyalty</span>
          <strong style="color:${loyaltyColor}">${p.loyalty}%</strong>
        </div>
        <div class="meter-track"><div class="meter-fill" style="width:${p.loyalty}%;background:${loyaltyColor}"></div></div>
        <div class="metric-mini-grid">
          <span>Prosperity: <b>${p.prosperity}%</b></span>
          <span>Tax: <b>+${inc.tax}g</b></span>
          <span>Overland: <b>+${inc.overland}g</b></span>
          <span>Maritime: <b>+${inc.maritime}g</b></span>
        </div>
      </div>
    `;

    // Active status banners
    if (p.corruptTaxFarm) {
      html += `<div class="alert-strip warn">⚠ Corrupt Tax-Farmers siphoning 28% tax & eroding loyalty. Lower Tax Farm to Standard or Light to purge.</div>`;
    }
    if (p.foreignMeddling) {
      html += `<div class="alert-strip intrigue">🕵 Foreign Meddling active (-7 Loyalty/turn). Deploy Covert Intrigue or build an Artillery Battery!</div>`;
    }

    // Uprising Crisis Resolution
    if (p.uprising) {
      const canEnvoys = st.treasury >= COSTS.sendEnvoys;
      const canArtillery =
        st.artilleryStrength >= COSTS.marchArtilleryReq && st.treasury >= COSTS.marchArtilleryCost;
      const canBlockade = st.treasury >= COSTS.economicBlockade && p.blockadeTurns === 0;
      html += `
        <div class="crisis-box">
          <div class="section-label danger-text">🔥 Active Uprising — Choose Resolution</div>
          <button class="action-btn" data-uprising="envoys" ${canEnvoys ? '' : 'disabled'}>
            <span>🕊 Send Diplomatic Envoys</span>
            <small>-${COSTS.sendEnvoys}g · +35 Loyalty · Peaceful</small>
          </button>
          <button class="action-btn danger" data-uprising="artillery" ${canArtillery ? '' : 'disabled'}>
            <span>💣 March Imperial Artillery</span>
            <small>-${COSTS.marchArtilleryCost}g · Req ${COSTS.marchArtilleryReq} Art. · Fast, -14 Prosperity</small>
          </button>
          <button class="action-btn" data-uprising="blockade" ${canBlockade ? '' : 'disabled'}>
            <span>⚓ Enforce Economic Blockade</span>
            <small>${p.blockadeTurns > 0 ? `Active (${p.blockadeTurns} turns left)` : `-${COSTS.economicBlockade}g · Resolves in 2 turns, cuts trade`}</small>
          </button>
        </div>
      `;
    }

    // Tax Farm Allocation
    html += `
      <div class="control-group">
        <div class="section-label">Imperial Tax Farm (${TAX_FARM_LABELS[p.taxFarm]})</div>
        <div class="seg-row">
          ${([0, 1, 2, 3] as TaxFarmLevel[])
            .map(
              (lvl) => `
            <button class="seg-btn ${p.taxFarm === lvl ? 'active' : ''}" data-tax="${lvl}">
              ${lvl === 0 ? 'Light' : lvl === 1 ? 'Std' : lvl === 2 ? 'Heavy' : 'Max'}
            </button>`
            )
            .join('')}
        </div>
      </div>
    `;

    // Administrative Charter (Millet Autonomy)
    html += `
      <div class="control-group">
        <div class="section-label">Administrative Charter (Millet)</div>
        <div class="seg-row two">
          <button class="seg-btn ${p.charter === 'tolerant' ? 'active' : ''}" data-charter="tolerant">
            Tolerant Millet<br><small>+Loyalty & Harmony</small>
          </button>
          <button class="seg-btn ${p.charter === 'centralized' ? 'active' : ''}" data-charter="centralized">
            Centralized Decree<br><small>+20% Tax · -Loyalty</small>
          </button>
        </div>
      </div>
    `;

    // Modernization & Covert Actions
    const canPort = p.coastal && !p.portModernized && !p.uprising && st.treasury >= COSTS.modernizePort;
    const canArt = !p.artilleryBattery && !p.uprising && st.treasury >= COSTS.modernizeArtillery;
    const canIntrigue = p.foreignMeddling && st.treasury >= COSTS.covertIntrigue;

    html += `
      <div class="control-group">
        <div class="section-label">Imperial Investments & Intrigue</div>
        <button class="action-btn" id="btn-mod-port" ${canPort ? '' : 'disabled'}>
          <span>⛵ ${p.portModernized ? 'Trade Port Modernized' : p.coastal ? 'Modernize Trade Port' : 'Inland Province'}</span>
          <small>${p.portModernized ? '+90% Maritime Trade active' : p.coastal ? `-${COSTS.modernizePort}g · Counters Atlantic Shift` : 'No coastal harbor'}</small>
        </button>
        <button class="action-btn" id="btn-mod-art" ${canArt ? '' : 'disabled'}>
          <span>🛡 ${p.artilleryBattery ? 'Artillery Battery Stationed' : 'Modernize Frontier Artillery'}</span>
          <small>${p.artilleryBattery ? 'Deters foreign meddling' : `-${COSTS.modernizeArtillery}g · +15 Artillery · Deters spies`}</small>
        </button>
        ${
          p.foreignMeddling
            ? `<button class="action-btn intrigue" id="btn-intrigue" ${canIntrigue ? '' : 'disabled'}>
                <span>🗡 Deploy Covert Intrigue</span>
                <small>-${COSTS.covertIntrigue}g · Sponsor proxies, expel meddling</small>
              </button>`
            : ''
        }
      </div>
    `;

    this.provinceBody.innerHTML = html;

    // Bind dynamic buttons
    this.provinceBody.querySelectorAll<HTMLButtonElement>('[data-tax]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.tax) as TaxFarmLevel;
        this.cb.onSetTaxFarm(p.id, lvl);
      });
    });

    this.provinceBody.querySelectorAll<HTMLButtonElement>('[data-charter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ch = btn.dataset.charter as CharterType;
        this.cb.onSetCharter(p.id, ch);
      });
    });

    this.provinceBody.querySelectorAll<HTMLButtonElement>('[data-uprising]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.uprising as UprisingAction;
        this.cb.onResolveUprising(p.id, act);
      });
    });

    this.provinceBody.querySelector('#btn-mod-port')?.addEventListener('click', () => {
      this.cb.onModernizePort(p.id);
    });
    this.provinceBody.querySelector('#btn-mod-art')?.addEventListener('click', () => {
      this.cb.onModernizeArtillery(p.id);
    });
    this.provinceBody.querySelector('#btn-intrigue')?.addEventListener('click', () => {
      this.cb.onDeployIntrigue(p.id);
    });
  }
}
