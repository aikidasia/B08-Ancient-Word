import { gameAudio } from './audio';
import { SEASONS } from './data';
import type { GameController, ToastPayload } from './gameController';
import { COMMODITIES, COMMODITY_ORDER, getCommoditySvg, getWedgeSvg } from './glyphs';
import type { CommodityId, GameStateSnapshot, WritingEra } from './types';

export class GameUI {
  private controller: GameController;
  private isTouchDevice: boolean;
  private glyphKeyOpen = false;
  private toastTimeout: number | null = null;

  // Cached DOM nodes
  private titleOverlay: HTMLElement;
  private startBtn: HTMLButtonElement;
  private hudBar: HTMLElement;
  private manifestPanel: HTMLElement;
  private toolbar: HTMLElement;
  private modalBackdrop: HTMLElement;
  private modalContent: HTMLElement;
  private toastEl: HTMLElement;
  private glyphDrawer: HTMLElement;

  // HUD elements
  private hudSeason: HTMLElement;
  private hudBarley: HTMLElement;
  private hudWool: HTMLElement;
  private hudSilver: HTMLElement;
  private hudRepVal: HTMLElement;
  private hudRepFill: HTMLElement;
  private hudTempleVal: HTMLElement;
  private hudTempleFill: HTMLElement;
  private muteBtn: HTMLButtonElement;
  private keyBtn: HTMLButtonElement;

  // Manifest elements
  private manifestCaravan: HTMLElement;
  private manifestMerchant: HTMLElement;
  private manifestTimerText: HTMLElement;
  private manifestTimerFill: HTMLElement;
  private manifestList: HTMLElement;
  private manifestDecreeTag: HTMLElement;
  private manifestHint: HTMLElement;

  // Toolbar buttons
  private commodityBtns: Record<CommodityId, HTMLButtonElement>;
  private wedgeBtns: Record<10 | 5 | 1, HTMLButtonElement>;
  private smoothBtn: HTMLButtonElement;
  private decreeBtn: HTMLButtonElement;
  private sealBtn: HTMLButtonElement;

  private lastPhaseKey = '';

  constructor(controller: GameController) {
    this.controller = controller;
    this.isTouchDevice = window.matchMedia?.('(pointer: coarse)').matches ?? false;

    this.titleOverlay = this.req('#title-overlay');
    this.startBtn = this.req('#start-btn') as HTMLButtonElement;
    this.hudBar = this.req('#hud-bar');
    this.manifestPanel = this.req('#manifest-panel');
    this.toolbar = this.req('#stylus-toolbar');
    this.modalBackdrop = this.req('#modal-backdrop');
    this.modalContent = this.req('#modal-content');
    this.toastEl = this.req('#toast-banner');
    this.glyphDrawer = this.req('#glyph-drawer');

    this.hudSeason = this.req('#hud-season');
    this.hudBarley = this.req('#hud-barley');
    this.hudWool = this.req('#hud-wool');
    this.hudSilver = this.req('#hud-silver');
    this.hudRepVal = this.req('#hud-rep-val');
    this.hudRepFill = this.req('#hud-rep-fill');
    this.hudTempleVal = this.req('#hud-temple-val');
    this.hudTempleFill = this.req('#hud-temple-fill');
    this.muteBtn = this.req('#btn-mute') as HTMLButtonElement;
    this.keyBtn = this.req('#btn-glyph-key') as HTMLButtonElement;

    this.manifestCaravan = this.req('#manifest-caravan');
    this.manifestMerchant = this.req('#manifest-merchant');
    this.manifestTimerText = this.req('#manifest-timer-text');
    this.manifestTimerFill = this.req('#manifest-timer-fill');
    this.manifestList = this.req('#manifest-list');
    this.manifestDecreeTag = this.req('#manifest-decree-tag');
    this.manifestHint = this.req('#manifest-hint');

    this.commodityBtns = {
      barley: this.req('#btn-comm-barley') as HTMLButtonElement,
      wool: this.req('#btn-comm-wool') as HTMLButtonElement,
      silver: this.req('#btn-comm-silver') as HTMLButtonElement,
    };
    this.wedgeBtns = {
      10: this.req('#btn-wedge-10') as HTMLButtonElement,
      5: this.req('#btn-wedge-5') as HTMLButtonElement,
      1: this.req('#btn-wedge-1') as HTMLButtonElement,
    };
    this.smoothBtn = this.req('#btn-smooth') as HTMLButtonElement;
    this.decreeBtn = this.req('#btn-decree') as HTMLButtonElement;
    this.sealBtn = this.req('#btn-seal') as HTMLButtonElement;

    this.bindEvents();
    this.renderWedgeIcons();
    this.renderGlyphDrawer();
  }

  public setReady(ready: boolean): void {
    this.startBtn.disabled = !ready;
    this.startBtn.textContent = ready ? 'BEGIN SCRIBING' : 'PREPARING CLAY...';
  }

  private req(selector: string): HTMLElement {
    const el = document.querySelector(selector);
    if (!el) throw new Error(`Missing required UI element: ${selector}`);
    return el as HTMLElement;
  }

  private bindEvents(): void {
    const startAction = () => {
      if (this.startBtn.disabled) return;
      gameAudio.unlockAndStartBgm();
      this.controller.startNewGame();
    };

    this.startBtn.addEventListener('click', startAction);

    // Allow tapping anywhere on title backdrop to start cleanly
    this.titleOverlay.addEventListener('click', (e) => {
      if (e.target === this.titleOverlay) startAction();
    });

    this.muteBtn.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      const muted = gameAudio.toggleMute();
      this.muteBtn.textContent = muted ? 'Muted' : 'Audio';
      this.muteBtn.setAttribute('aria-pressed', String(muted));
    });

    this.keyBtn.addEventListener('click', () => {
      this.glyphKeyOpen = !this.glyphKeyOpen;
      this.glyphDrawer.classList.toggle('hidden', !this.glyphKeyOpen);
      this.keyBtn.setAttribute('aria-expanded', String(this.glyphKeyOpen));
    });

    const closeDrawerBtn = document.querySelector('#btn-close-drawer');
    closeDrawerBtn?.addEventListener('click', () => {
      this.glyphKeyOpen = false;
      this.glyphDrawer.classList.add('hidden');
      this.keyBtn.setAttribute('aria-expanded', 'false');
    });

    for (const comm of COMMODITY_ORDER) {
      this.commodityBtns[comm].addEventListener('click', () => {
        gameAudio.unlockAndStartBgm();
        this.controller.stampCommodity(comm);
      });
    }

    for (const val of [10, 5, 1] as const) {
      this.wedgeBtns[val].addEventListener('click', () => {
        gameAudio.unlockAndStartBgm();
        this.controller.stampWedge(val);
      });
    }

    this.smoothBtn.addEventListener('click', () => {
      this.controller.clearActiveRow();
    });

    this.decreeBtn.addEventListener('click', () => {
      this.controller.stampDecree();
    });

    this.sealBtn.addEventListener('click', () => {
      this.controller.sealAndDispatch();
    });

    // Keyboard shortcuts for snappy desktop play
    window.addEventListener('keydown', (e) => {
      const st = this.controller.getState();
      if (st.screen === 'title') {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          startAction();
        }
        return;
      }

      if (st.screen === 'playing' && st.phase === 'ledger') {
        if (e.key === '1') this.controller.stampCommodity('barley');
        else if (e.key === '2') this.controller.stampCommodity('wool');
        else if (e.key === '3') this.controller.stampCommodity('silver');
        else if (e.key === 'q' || e.key === 'Q') this.controller.stampWedge(10);
        else if (e.key === 'w' || e.key === 'W') this.controller.stampWedge(5);
        else if (e.key === 'e' || e.key === 'E') this.controller.stampWedge(1);
        else if (e.key === 'Backspace' || e.key === 'Delete') {
          e.preventDefault();
          this.controller.clearActiveRow();
        } else if (e.key === 'd' || e.key === 'D') {
          this.controller.stampDecree();
        } else if (e.key === 'Tab') {
          e.preventDefault();
          this.controller.selectRow((st.activeRowIndex + 1) % 3);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.controller.sealAndDispatch();
        }
      }
    });
  }

  private renderWedgeIcons(): void {
    for (const val of [10, 5, 1] as const) {
      const iconHost = this.wedgeBtns[val].querySelector('.btn-glyph');
      if (iconHost) {
        iconHost.innerHTML = getWedgeSvg(val, 24);
      }
    }
  }

  private renderGlyphDrawer(): void {
    const body = document.querySelector('#glyph-drawer-body');
    if (!body) return;
    const rowsHtml = COMMODITY_ORDER.map((comm) => {
      const meta = COMMODITIES[comm];
      return `
        <div class="glyph-key-row">
          <div class="glyph-key-name">
            <img src="${meta.tokenPath}" alt="${meta.label}" class="mini-token"/>
            <span>${meta.label} <small>(${meta.sumerianName})</small></span>
          </div>
          <div class="glyph-key-eras">
            <div class="era-chip"><span class="era-tag">I</span>${getCommoditySvg(comm, 1, 28)}</div>
            <span class="era-arrow">→</span>
            <div class="era-chip"><span class="era-tag">II</span>${getCommoditySvg(comm, 2, 28)}</div>
            <span class="era-arrow">→</span>
            <div class="era-chip"><span class="era-tag">III</span>${getCommoditySvg(comm, 3, 28)}</div>
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      ${rowsHtml}
      <div class="glyph-key-wedges">
        <span><strong>Quantity Wedges:</strong></span>
        <span class="wedge-legend">${getWedgeSvg(10, 20)} = 10</span>
        <span class="wedge-legend">${getWedgeSvg(5, 20)} = 5</span>
        <span class="wedge-legend">${getWedgeSvg(1, 20)} = 1</span>
      </div>
    `;
  }

  public showToast(payload: ToastPayload): void {
    this.toastEl.textContent = payload.message;
    this.toastEl.className = `toast-banner toast-${payload.tone}`;
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.toastEl.classList.add('hidden');
    }, 3200);
  }

  public render(state: GameStateSnapshot): void {
    // 1. Toggle primary screen layers
    const isTitle = state.screen === 'title';
    const isPlaying = state.screen === 'playing';
    const isLedger = isPlaying && state.phase === 'ledger';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudBar.classList.toggle('hidden', isTitle);
    this.manifestPanel.classList.toggle('hidden', !isLedger);
    this.toolbar.classList.toggle('hidden', !isLedger);

    // 2. Update HUD counters
    if (!isTitle) {
      const season = SEASONS[state.seasonIndex];
      const droughtTag = season?.isDrought ? ' · DROUGHT' : '';
      this.hudSeason.textContent = `S${state.seasonNumber} · ${Math.min(state.caravanIndex + 1, state.caravansInSeason)}/${state.caravansInSeason}${droughtTag}`;
      this.hudBarley.textContent = String(state.reserves.barley);
      this.hudWool.textContent = String(state.reserves.wool);
      this.hudSilver.textContent = String(state.reserves.silver);

      this.hudRepVal.textContent = `${state.reputation}%`;
      this.hudRepFill.style.width = `${state.reputation}%`;
      this.hudRepFill.dataset.level = state.reputation < 35 ? 'low' : state.reputation >= 75 ? 'high' : 'mid';

      this.hudTempleVal.textContent = `${state.templeProgress}%`;
      this.hudTempleFill.style.width = `${state.templeProgress}%`;

      this.muteBtn.textContent = gameAudio.isMuted() ? 'Muted' : 'Audio';
    }

    // 3. Update Manifest Slip & Stylus Toolbar when in main ledger phase
    if (isLedger && state.currentManifest) {
      const m = state.currentManifest;
      this.manifestCaravan.textContent = m.caravanName;
      this.manifestMerchant.textContent = m.merchantName;

      const secs = Math.ceil(state.caravanTimeRemaining);
      const pct = Math.max(0, Math.min(100, (state.caravanTimeRemaining / state.caravanTimeTotal) * 100));
      this.manifestTimerText.textContent = `${secs}s`;
      this.manifestTimerFill.style.width = `${pct}%`;
      this.manifestTimerFill.dataset.urgency = secs <= 8 ? 'critical' : secs <= 16 ? 'warn' : 'ok';

      this.manifestDecreeTag.classList.toggle('hidden', !m.requiresDecree);
      this.manifestDecreeTag.classList.toggle('stamped', Boolean(m.requiresDecree && state.decreeStamped));
      this.manifestDecreeTag.textContent = state.decreeStamped
        ? '✓ Royal Drought Decree Stamped'
        : '★ Requires Royal Decree Stamp';

      // Build manifest rows with live match indicator
      const recorded: Record<CommodityId, number> = { barley: 0, wool: 0, silver: 0 };
      for (const r of state.rows) {
        if (r.commodity) {
          recorded[r.commodity] += r.tens * 10 + r.fives * 5 + r.ones;
        }
      }

      this.manifestList.innerHTML = m.items
        .map((item) => {
          const meta = COMMODITIES[item.commodity];
          const matched = recorded[item.commodity] === item.amount;
          return `
            <div class="manifest-item ${matched ? 'is-matched' : ''}">
              <img src="${meta.tokenPath}" alt="${meta.label}" class="manifest-token"/>
              <div class="manifest-item-info">
                <span class="manifest-item-name">${meta.label}</span>
                <span class="manifest-item-sub">${meta.sumerianName}</span>
              </div>
              <div class="manifest-item-qty">${item.amount}</div>
            </div>
          `;
        })
        .join('');

      this.manifestHint.textContent = this.isTouchDevice
        ? 'Tap clay row · Stamp sign + wedges · Seal'
        : 'Click clay row (Tab) · Keys 1-3, Q/W/E · Enter to Seal';

      // Update commodity button glyphs for current writing era
      const activeRow = state.rows[state.activeRowIndex];
      for (const comm of COMMODITY_ORDER) {
        const btn = this.commodityBtns[comm];
        const glyphHost = btn.querySelector('.btn-glyph');
        if (glyphHost && glyphHost.getAttribute('data-era') !== String(state.era)) {
          glyphHost.innerHTML = getCommoditySvg(comm, state.era, 26);
          glyphHost.setAttribute('data-era', String(state.era));
        }
        btn.classList.toggle('active-stamp', activeRow?.commodity === comm);
      }

      this.decreeBtn.classList.toggle('locked', !state.decreeUnlocked);
      this.decreeBtn.classList.toggle('active-decree', state.decreeStamped);
      this.decreeBtn.querySelector('.btn-label')!.textContent = state.decreeUnlocked
        ? state.decreeStamped
          ? 'Stamped'
          : 'Decree'
        : 'Locked';
    }

    // 4. Render contextual modals (Evolution, Arbitration, Rationing, Season End, Game Over)
    const modalKey = this.computeModalKey(state);
    if (modalKey !== this.lastPhaseKey) {
      this.lastPhaseKey = modalKey;
      this.renderModal(state);
    } else if (state.screen === 'playing' && state.phase === 'arbitration' && state.arbitration) {
      // Lightweight timer bar update inside arbitration modal
      const fill = this.modalContent.querySelector('#arb-timer-fill') as HTMLElement | null;
      const txt = this.modalContent.querySelector('#arb-timer-text') as HTMLElement | null;
      if (fill && txt) {
        const pct = Math.max(0, (state.arbitration.timeRemainingSec / state.arbitration.timeLimitSec) * 100);
        fill.style.width = `${pct}%`;
        txt.textContent = `${Math.ceil(state.arbitration.timeRemainingSec)}s`;
      }
    } else if (state.screen === 'playing' && state.phase === 'rationing' && state.rationing) {
      this.updateRationingModalValues(state);
    }
  }

  private computeModalKey(state: GameStateSnapshot): string {
    if (state.screen === 'title') return 'none';
    if (state.screen === 'gameover') return `gameover_${state.victory}_${state.score}`;
    if (state.phase === 'ledger') return 'none';
    if (state.phase === 'evolution') return `evo_${state.seasonIndex}`;
    if (state.phase === 'arbitration') return `arb_${state.arbitration?.merchantName}_${state.stats.disputesTotal}`;
    if (state.phase === 'rationing') return `rat_${state.seasonIndex}`;
    if (state.phase === 'season_end') return `end_${state.seasonIndex}`;
    return 'none';
  }

  private renderModal(state: GameStateSnapshot): void {
    if (state.screen === 'title' || (state.screen === 'playing' && state.phase === 'ledger')) {
      this.modalBackdrop.classList.add('hidden');
      this.modalContent.innerHTML = '';
      return;
    }

    this.modalBackdrop.classList.remove('hidden');

    if (state.screen === 'gameover') {
      const accuracy =
        state.stats.manifestsTotal > 0
          ? Math.round((state.stats.manifestsPerfect / state.stats.manifestsTotal) * 100)
          : 100;
      this.modalContent.innerHTML = `
        <div class="modal-card ${state.victory ? 'modal-victory' : 'modal-defeat'}">
          <div class="modal-eyebrow">${state.victory ? 'ZIGGURAT DEDICATED' : 'TEMPLE LEDGER CLOSED'}</div>
          <h2 class="modal-title">${state.victory ? 'Master Scribe of Uruk!' : 'Construction Stalled'}</h2>
          <p class="modal-desc">${state.endReason}</p>
          <div class="summary-grid">
            <div class="summary-stat"><span>Final Score</span><strong>${state.score}</strong></div>
            <div class="summary-stat"><span>Ledger Accuracy</span><strong>${accuracy}%</strong></div>
            <div class="summary-stat"><span>Disputes Resolved</span><strong>${state.stats.disputesWon}/${state.stats.disputesTotal}</strong></div>
            <div class="summary-stat"><span>Temple Progress</span><strong>${state.templeProgress}%</strong></div>
          </div>
          <button id="modal-play-again" class="btn-primary-clay">PLAY AGAIN</button>
        </div>
      `;
      this.modalContent.querySelector('#modal-play-again')?.addEventListener('click', () => {
        gameAudio.unlockAndStartBgm();
        this.controller.startNewGame();
      });
      return;
    }

    if (state.phase === 'evolution') {
      const season = SEASONS[state.seasonIndex];
      const era: WritingEra = season.era;
      const cards = COMMODITY_ORDER.map((comm) => {
        const meta = COMMODITIES[comm];
        const prevEra = Math.max(1, era - 1) as WritingEra;
        const showMorph = era > 1;
        return `
          <div class="evo-glyph-card">
            <div class="evo-glyph-title">${meta.label} <small>(${meta.sumerianName})</small></div>
            <div class="evo-glyph-visual">
              ${showMorph ? `<span class="evo-old">${getCommoditySvg(comm, prevEra, 32)}</span><span class="evo-arrow">→</span>` : ''}
              <span class="evo-new">${getCommoditySvg(comm, era, 40)}</span>
            </div>
            <div class="evo-glyph-caption">${meta.eraDescriptions[era]}</div>
          </div>
        `;
      }).join('');

      this.modalContent.innerHTML = `
        <div class="modal-card ${season.isDrought ? 'modal-drought' : ''}">
          <div class="modal-eyebrow">${season.subtitle}${season.isDrought ? ' · EMERGENCY' : ''}</div>
          <h2 class="modal-title">${season.title}</h2>
          <p class="modal-desc">${season.evolutionNote}</p>
          <div class="evo-grid">${cards}</div>
          <button id="modal-evo-continue" class="btn-primary-clay">
            ${season.isDrought && !state.decreeUnlocked ? 'OPEN RATION CALCULATOR' : 'OPEN TABLET LEDGER'}
          </button>
        </div>
      `;
      this.modalContent.querySelector('#modal-evo-continue')?.addEventListener('click', () => {
        this.controller.acknowledgeEvolution();
      });
      return;
    }

    if (state.phase === 'arbitration' && state.arbitration) {
      const arb = state.arbitration;
      const makeRows = (record: Record<CommodityId, number>) =>
        COMMODITY_ORDER.map((c) => {
          const meta = COMMODITIES[c];
          return `
            <div class="arb-row">
              <img src="${meta.tokenPath}" alt="${meta.label}" class="mini-token"/>
              <span>${meta.label}</span>
              <strong>${record[c]}</strong>
            </div>
          `;
        }).join('');

      this.modalContent.innerHTML = `
        <div class="modal-card modal-arbitration">
          <div class="modal-header-row">
            <div>
              <div class="modal-eyebrow">MERCHANT DISPUTE ARBITRATION</div>
              <h2 class="modal-title">${arb.merchantName}</h2>
            </div>
            <div class="arb-timer-box">
              <span id="arb-timer-text">${Math.ceil(arb.timeRemainingSec)}s</span>
              <div class="timer-track"><div id="arb-timer-fill" class="timer-fill" style="width:100%"></div></div>
            </div>
          </div>
          <p class="modal-desc">${arb.prompt}</p>
          <div class="arb-compare">
            <div class="arb-col">
              <div class="arb-col-title">Warehouse Clay Tokens</div>
              ${makeRows(arb.warehouseTokens)}
            </div>
            <div class="arb-col">
              <div class="arb-col-title">Merchant’s Claimed Ledger</div>
              ${makeRows(arb.merchantClaim)}
            </div>
          </div>
          <div class="arb-actions">
            <button class="btn-arb btn-arb-ok" data-choice="none">✓ Accurate Ledger</button>
            <button class="btn-arb btn-arb-warn" data-choice="barley">Shortfall: Barley</button>
            <button class="btn-arb btn-arb-warn" data-choice="wool">Shortfall: Wool</button>
            <button class="btn-arb btn-arb-warn" data-choice="silver">Shortfall: Silver</button>
          </div>
        </div>
      `;

      this.modalContent.querySelectorAll<HTMLButtonElement>('.btn-arb').forEach((btn) => {
        btn.addEventListener('click', () => {
          const choice = btn.dataset.choice as CommodityId | 'none';
          this.controller.submitArbitrationVerdict(choice);
        });
      });
      return;
    }

    if (state.phase === 'rationing' && state.rationing) {
      const rat = state.rationing;
      this.modalContent.innerHTML = `
        <div class="modal-card modal-drought">
          <div class="modal-eyebrow">DROUGHT EMERGENCY RATIONING</div>
          <h2 class="modal-title">Clay Portion Calculator</h2>
          <p class="modal-desc">${rat.narrative}</p>
          <div class="ration-calc-box">
            <div class="ration-equation">
              <div class="eq-item"><span>Households</span><strong>${rat.households}</strong></div>
              <span class="eq-op">×</span>
              <div class="eq-item"><span>Days</span><strong>${rat.daysRemaining}</strong></div>
              <span class="eq-op">×</span>
              <div class="eq-item eq-control">
                <span>Daily Ration</span>
                <div class="ration-stepper">
                  <button id="btn-rat-minus" class="btn-step" aria-label="Decrease ration">−</button>
                  <strong id="rat-val">${rat.rationPerHousehold}</strong>
                  <button id="btn-rat-plus" class="btn-step" aria-label="Increase ration">+</button>
                </div>
              </div>
              <span class="eq-op">=</span>
              <div class="eq-item"><span>Total Barley</span><strong id="rat-total">0</strong></div>
            </div>
            <div class="ration-meter-wrap">
              <div class="ration-meter-labels">
                <span id="rat-status-label">Checking granary...</span>
                <span>Granary Reserve: <strong>${rat.barleyAvailable}</strong></span>
              </div>
              <div class="ration-track"><div id="rat-meter-fill" class="ration-fill"></div></div>
            </div>
          </div>
          <button id="btn-carve-decree" class="btn-primary-clay btn-lapis">
            CARVE ROYAL DROUGHT DECREE
          </button>
        </div>
      `;

      this.modalContent.querySelector('#btn-rat-minus')?.addEventListener('click', () => {
        this.controller.adjustRation(-1);
      });
      this.modalContent.querySelector('#btn-rat-plus')?.addEventListener('click', () => {
        this.controller.adjustRation(1);
      });
      this.modalContent.querySelector('#btn-carve-decree')?.addEventListener('click', () => {
        this.controller.carveDroughtDecree();
      });

      this.updateRationingModalValues(state);
      return;
    }

    if (state.phase === 'season_end') {
      const season = SEASONS[state.seasonIndex];
      this.modalContent.innerHTML = `
        <div class="modal-card">
          <div class="modal-eyebrow">SEASON COMPLETE</div>
          <h2 class="modal-title">${season.title} Cleared!</h2>
          <p class="modal-desc">Your clay tablets have been baked and archived in the Eanna Temple vault. The Ziggurat rises higher.</p>
          <div class="summary-grid">
            <div class="summary-stat"><span>Score</span><strong>${state.score}</strong></div>
            <div class="summary-stat"><span>Temple Built</span><strong>${state.templeProgress}%</strong></div>
            <div class="summary-stat"><span>Reputation</span><strong>${state.reputation}%</strong></div>
            <div class="summary-stat"><span>Barley Reserve</span><strong>${state.reserves.barley}</strong></div>
          </div>
          <button id="modal-next-season" class="btn-primary-clay">ADVANCE TO NEXT SEASON</button>
        </div>
      `;
      this.modalContent.querySelector('#modal-next-season')?.addEventListener('click', () => {
        this.controller.continueNextSeason();
      });
    }
  }

  private updateRationingModalValues(state: GameStateSnapshot): void {
    const rat = state.rationing;
    if (!rat) return;
    const total = rat.households * rat.daysRemaining * rat.rationPerHousehold;
    const valEl = this.modalContent.querySelector('#rat-val');
    const totEl = this.modalContent.querySelector('#rat-total');
    const statusEl = this.modalContent.querySelector('#rat-status-label');
    const fillEl = this.modalContent.querySelector('#rat-meter-fill') as HTMLElement | null;

    if (valEl) valEl.textContent = String(rat.rationPerHousehold);
    if (totEl) totEl.textContent = String(total);
    if (fillEl) {
      const pct = Math.min(100, Math.round((total / Math.max(1, rat.barleyAvailable)) * 100));
      fillEl.style.width = `${pct}%`;
      if (total > rat.barleyAvailable) {
        fillEl.dataset.state = 'over';
        if (statusEl) statusEl.textContent = `Granary Depleted! (${total - rat.barleyAvailable} short)`;
      } else if (rat.rationPerHousehold < rat.minSafeRation) {
        fillEl.dataset.state = 'low';
        if (statusEl) statusEl.textContent = 'Too low — households risk famine unrest!';
      } else {
        fillEl.dataset.state = 'ok';
        if (statusEl) statusEl.textContent = `Balanced! ${rat.barleyAvailable - total} barley remains in reserve.`;
      }
    }
  }
}
