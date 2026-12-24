import type { AudioManager } from '@pillowfort/web-kit/audio';
import {
  GOOD_ORDER,
  GOODS,
  MONTHS,
  PARTNERS,
  WAREHOUSE_UPGRADES,
  evaluateWind,
  getSeasonForMonth,
  getSeasonMeta,
} from './data';
import { HarborSimulation } from './simulation';
import { DhowEntity, DisputeEvent } from './types';

export class HarborUI {
  private sim: HarborSimulation;
  private audio: AudioManager;

  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private titleRecord = document.getElementById('title-record')!;

  private statGold = document.getElementById('stat-gold')!;
  private statRep = document.getElementById('stat-rep')!;
  private statRepBar = document.getElementById('stat-rep-bar')!;
  private statVol = document.getElementById('stat-vol')!;

  private monsoonDate = document.getElementById('monsoon-date')!;
  private monsoonBadge = document.getElementById('monsoon-badge')!;
  private monsoonHint = document.getElementById('monsoon-hint')!;
  private monthStrip = document.getElementById('month-strip')!;

  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed1 = document.getElementById('btn-speed-1') as HTMLButtonElement;
  private btnSpeed2 = document.getElementById('btn-speed-2') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private whCap = document.getElementById('wh-cap')!;
  private goodsList = document.getElementById('goods-list')!;
  private btnUpgradeWh = document.getElementById('btn-upgrade-wh') as HTMLButtonElement;

  private dhowPanel = document.getElementById('dhow-panel')!;
  private disputeModal = document.getElementById('dispute-modal')!;
  private disputeContent = document.getElementById('dispute-content')!;
  private helpModal = document.getElementById('help-modal')!;
  private endModal = document.getElementById('end-modal')!;
  private endContent = document.getElementById('end-content')!;
  private toastArea = document.getElementById('toast-area')!;

  constructor(sim: HarborSimulation, audio: AudioManager) {
    this.sim = sim;
    this.audio = audio;

    this.buildMonthStrip();
    this.bindControls();
    this.bindSimEvents();
  }

  private buildMonthStrip(): void {
    this.monthStrip.innerHTML = '';
    MONTHS.forEach((m, idx) => {
      const s = getSeasonForMonth(idx);
      const cls = s === 'sw_monsoon' ? 'sw' : s === 'ne_monsoon' ? 'ne' : 'doldrums';
      const el = document.createElement('div');
      el.className = `month-pip ${cls}`;
      el.dataset.month = String(idx);
      el.textContent = m[0];
      el.title = `${m} (${getSeasonMeta(s).label})`;
      this.monthStrip.appendChild(el);
    });
  }

  public setReadyToStart(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Play — Open Harbor';
    this.renderRecords();
  }

  public renderRecords(): void {
    const r = this.sim.records;
    if (r.bestVolume > 0) {
      this.titleRecord.textContent = `Best Charter: ${r.bestVolume} Trade Volume • ${r.bestGold}g Peak Treasury`;
    } else {
      this.titleRecord.textContent = 'Tap docked ships to clear customs, load cargo & ride the monsoons';
    }
  }

  private startFromTitle(): void {
    if (this.btnStart.disabled || this.sim.screen !== 'title') return;
    this.audio.unlock();
    this.audio.playSfx('bell', { volume: 0.55 });
    this.audio.playBgm('bgm', { loop: true, volume: 0.32, fadeMs: 600 });
    this.titleOverlay.classList.add('hidden');
    this.hudTop.classList.remove('hidden');
    this.hudBottom.classList.remove('hidden');
    this.sim.startNewGame();
    this.renderAll();
  }

  private bindControls(): void {
    this.btnStart.addEventListener('click', (e) => {
      e.stopPropagation();
      this.startFromTitle();
    });
    this.titleOverlay.addEventListener('click', () => {
      this.startFromTitle();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.paused = !this.sim.paused;
      this.updateSpeedButtons();
    });

    this.btnSpeed1.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.paused = false;
      this.sim.speedMultiplier = 1;
      this.updateSpeedButtons();
    });

    this.btnSpeed2.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.paused = false;
      this.sim.speedMultiplier = 2;
      this.updateSpeedButtons();
    });

    this.btnHelp.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.modalPaused = true;
      this.helpModal.classList.remove('hidden');
    });

    const closeHelp = () => {
      this.audio.playSfx('click');
      this.helpModal.classList.add('hidden');
      if (!this.sim.activeDispute && this.sim.screen === 'playing') {
        this.sim.modalPaused = false;
      }
    };
    document.getElementById('btn-close-help')!.addEventListener('click', closeHelp);
    document.getElementById('btn-close-help-2')!.addEventListener('click', closeHelp);

    this.btnMute.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.toggleMute();
      this.btnMute.textContent = this.audio.isMuted() ? 'MUTE' : 'SFX';
      this.btnMute.classList.toggle('active', this.audio.isMuted());
    });

    this.btnUpgradeWh.addEventListener('click', () => {
      this.sim.upgradeWarehouse();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('state-changed', () => this.renderAll());
    this.sim.on('toast', (payload: { text: string; tone?: 'good' | 'warn' | 'danger' }) => {
      this.pushToast(payload.text, payload.tone ?? 'good');
    });
    this.sim.on('sfx', (key: string) => {
      this.audio.playSfx(key, { volume: key === 'damage' ? 0.65 : 0.5 });
    });
    this.sim.on('dispute-opened', (dispute: DisputeEvent) => {
      this.renderDisputeModal(dispute);
    });
    this.sim.on('milestone-reached', () => {
      this.renderMilestoneModal();
    });
    this.sim.on('gameover', (payload: { reason: string }) => {
      this.renderGameOverModal(payload.reason);
    });
  }

  private updateSpeedButtons(): void {
    this.btnPause.classList.toggle('active', this.sim.paused);
    this.btnSpeed1.classList.toggle('active', !this.sim.paused && this.sim.speedMultiplier === 1);
    this.btnSpeed2.classList.toggle('active', !this.sim.paused && this.sim.speedMultiplier === 2);
  }

  public pushToast(text: string, tone: 'good' | 'warn' | 'danger' = 'good'): void {
    const el = document.createElement('div');
    el.className = `toast ${tone}`;
    el.textContent = text;
    this.toastArea.appendChild(el);
    while (this.toastArea.children.length > 3) {
      this.toastArea.firstChild?.remove();
    }
    window.setTimeout(() => el.remove(), 4600);
  }

  public selectDhow(dhowId: string | null): void {
    this.sim.selectedDhowId = dhowId;
    if (dhowId) this.audio.playSfx('click', { volume: 0.4 });
    this.renderDhowPanel();
  }

  public renderAll(): void {
    const s = this.sim.stats;
    this.statGold.textContent = `${s.gold}g`;
    this.statGold.className = `stat-value ${s.gold < 40 ? 'danger' : 'gold'}`;

    this.statRep.textContent = `${s.reputation}`;
    this.statRep.className = `stat-value ${
      s.reputation >= 60 ? 'good' : s.reputation >= 30 ? 'warn' : 'danger'
    }`;
    this.statRepBar.style.width = `${Math.max(0, Math.min(100, s.reputation))}%`;
    this.statVol.textContent = `${s.tradeVolume}`;

    // Seasonal Dial
    const season = this.sim.getCurrentSeason();
    const meta = getSeasonMeta(season);
    this.monsoonDate.textContent = `${this.sim.getMonthName()} • Year ${s.year}`;
    this.monsoonBadge.textContent = meta.label;
    this.monsoonBadge.className = `monsoon-badge ${meta.badgeClass}`;
    this.monsoonHint.textContent = meta.hint;

    const pips = this.monthStrip.querySelectorAll('.month-pip');
    pips.forEach((pip, idx) => {
      pip.classList.toggle('active', idx === s.monthIndex);
    });

    this.updateSpeedButtons();
    this.renderWarehouse();
    this.renderDhowPanel();
  }

  private renderWarehouse(): void {
    const s = this.sim.stats;
    const summary = this.sim.getWarehouseSummary();
    this.whCap.textContent = `${this.sim.warehouse.length} / ${s.warehouseCapacity}`;

    this.goodsList.innerHTML = '';
    for (const gid of GOOD_ORDER) {
      const def = GOODS[gid];
      const info = summary[gid];
      const chip = document.createElement('div');
      const lowFresh = def.perishableRate > 0 && info.count > 0 && info.minFreshness <= 40;
      chip.className = `good-chip${lowFresh ? ' spoil-warn' : ''}`;
      const freshHtml =
        def.perishableRate > 0 && info.count > 0
          ? `<span class="good-fresh">(${Math.round(info.minFreshness)}%)</span>`
          : '';
      chip.innerHTML = `<span>${def.icon} ${def.name}</span> <span class="good-count">${info.count}</span> ${freshHtml}`;
      this.goodsList.appendChild(chip);
    }

    const nextUp = WAREHOUSE_UPGRADES.find((u) => u.level === s.warehouseLevel + 1);
    if (nextUp) {
      const gain = nextUp.capacity - s.warehouseCapacity;
      this.btnUpgradeWh.textContent = `Upgrade (+${gain} • ${nextUp.cost}g)`;
      this.btnUpgradeWh.disabled = s.gold < nextUp.cost;
      this.btnUpgradeWh.classList.remove('hidden');
    } else {
      this.btnUpgradeWh.textContent = 'Max Warehouse';
      this.btnUpgradeWh.disabled = true;
    }
  }

  private renderDhowPanel(): void {
    if (this.sim.screen !== 'playing' || !this.sim.selectedDhowId) {
      this.dhowPanel.classList.add('hidden');
      return;
    }
    const dhow = this.sim.dhows.find((d) => d.id === this.sim.selectedDhowId);
    if (!dhow || dhow.phase === 'departing') {
      this.dhowPanel.classList.add('hidden');
      return;
    }

    this.dhowPanel.classList.remove('hidden');
    const partner = PARTNERS[dhow.partnerId];
    const season = this.sim.getCurrentSeason();

    let bodyHtml = '';

    if (dhow.phase === 'holding_offshore') {
      const wind = evaluateWind(season, dhow.lane, 'arrive');
      const calloutClass =
        wind === 'favorable' ? 'favorable' : wind === 'doldrums' ? 'risky' : 'danger';
      const calloutText =
        wind === 'favorable'
          ? '✓ Favorable Tailwind — Safe to enter harbor!'
          : wind === 'doldrums'
          ? '⚠ Doldrums — Entering risks hull scrape & cargo loss.'
          : '✖ Opposing Monsoon — Severe hull & cargo damage risk!';

      bodyHtml = `
        <div class="panel-section">
          <b>Holding Offshore</b> • Cargo: ${
            dhow.inboundCargo
              ? `${dhow.inboundCargo.qty}× ${GOODS[dhow.inboundCargo.good].icon} ${GOODS[dhow.inboundCargo.good].name}`
              : 'None'
          }
        </div>
        <div class="wind-callout ${calloutClass}">${calloutText}</div>
        <div class="btn-row">
          <button id="act-wave-in" class="primary-btn">${
            wind === 'favorable' ? 'Wave Into Berth' : 'Wave In (Risky)'
          }</button>
          <button id="act-leave-hold" class="secondary-btn">Hold Offshore</button>
        </div>
      `;
    } else if (dhow.phase === 'approaching') {
      bodyHtml = `
        <div class="panel-section">
          Sailing into berth… Hull: <b>${Math.round(dhow.hull)}%</b>.
        </div>
      `;
    } else if (dhow.phase === 'docked_customs') {
      const cargo = dhow.inboundCargo;
      const val = cargo ? GOODS[cargo.good].baseValue * cargo.qty : 60;
      const d5 = Math.round(val * 0.05);
      const d12 = Math.round(val * 0.12);
      const d22 = Math.round(val * 0.22);

      bodyHtml = `
        <div class="panel-section">
          <b>Customs Inspection Required</b><br/>
          Declared Cargo: ${
            cargo
              ? `<b>${cargo.qty}× ${GOODS[cargo.good].icon} ${GOODS[cargo.good].name}</b> (${val}g value)`
              : 'Ballast'
          }<br/>
          Hull Condition: <b>${Math.round(dhow.hull)}%</b>
        </div>
        <div style="font-size:13px;color:var(--coral-muted);margin-bottom:4px;">Select Customs Duty Rate:</div>
        <div class="btn-col">
          <button class="secondary-btn good-btn" data-tariff="0.05">Generous 5% (+${d5}g • +4 Rep)</button>
          <button class="primary-btn" data-tariff="0.12">Fair 12% (+${d12}g • +1 Rep)</button>
          <button class="secondary-btn danger-btn" data-tariff="0.22">Steep 22% (+${d22}g • Dispute Risk)</button>
        </div>
      `;
    } else if (dhow.phase === 'docked_ready' || dhow.phase === 'queued_monsoon') {
      const wind = evaluateWind(season, dhow.lane, 'depart');
      const calloutClass =
        wind === 'favorable' ? 'favorable' : wind === 'doldrums' ? 'risky' : 'danger';
      const laneName = dhow.lane === 'ne' ? 'NE toward Arabia/India/China' : 'SW toward Sofala';
      const calloutText =
        wind === 'favorable'
          ? `✓ Tailwind ${dhow.lane === 'ne' ? '↗' : '↙'} — Optimal to sail ${laneName}!`
          : wind === 'doldrums'
          ? `⚠ Doldrums ⟳ — Sailing now risks squall damage.`
          : `✖ Opposing Wind — Sailing ${laneName} will damage hull & drop cargo!`;

      const summary = this.sim.getWarehouseSummary();
      const wantedNames = partner.wants.map((g) => GOODS[g].name).join(', ');
      let cargoButtons = '';
      for (const gid of GOOD_ORDER) {
        const available =
          summary[gid].count + (dhow.outboundCargo?.good === gid ? dhow.outboundCargo.qty : 0);
        if (available <= 0) continue;
        const isSel = dhow.outboundCargo?.good === gid;
        const wanted = partner.wants.includes(gid);
        cargoButtons += `
          <button class="cargo-pick-btn ${isSel ? 'selected' : ''}" data-load-good="${gid}">
            <span>${GOODS[gid].icon} ${GOODS[gid].name} (${available} avail)</span>
            <span style="font-size:12px;color:${wanted ? '#9ff5ec' : 'var(--coral-muted)'};">
              ${isSel ? `Loaded ${dhow.outboundCargo!.qty}` : wanted ? 'High Demand ★' : 'Load'}
            </span>
          </button>
        `;
      }
      if (!cargoButtons) {
        cargoButtons = `<div style="font-size:12.5px;color:var(--coral-muted);">Warehouse empty — clear incoming ships or sail in ballast.</div>`;
      }

      bodyHtml = `
        <div class="panel-section">
          <b>Load Export Cargo</b> • Wants: <span style="color:#9ff5ec;">${wantedNames}</span>
          <div class="btn-col">${cargoButtons}</div>
        </div>
        <div class="wind-callout ${calloutClass}">${calloutText}</div>
        <div class="btn-row">
          <button id="act-dispatch" class="${
            wind === 'favorable' ? 'primary-btn' : 'secondary-btn danger-btn'
          }">${wind === 'favorable' ? 'Dispatch Now' : 'Force Sail (Risky)'}</button>
          ${
            wind !== 'favorable' && dhow.phase !== 'queued_monsoon'
              ? `<button id="act-queue" class="primary-btn">Queue for Monsoon</button>`
              : dhow.phase === 'queued_monsoon'
              ? `<span style="font-size:13px;color:#9ff5ec;align-self:center;">⏳ Queued for Tailwind</span>`
              : ''
          }
        </div>
      `;
    }

    this.dhowPanel.innerHTML = `
      <div class="panel-header">
        <div class="portrait-frame"><img src="assets/sprites/captain_portrait.png" alt="Captain" /></div>
        <div class="panel-title-wrap">
          <div class="panel-title">${dhow.name}</div>
          <div class="panel-sub">${dhow.captainName} • ${partner.name}</div>
        </div>
        <button id="btn-close-dhow" class="close-x">✕</button>
      </div>
      ${bodyHtml}
    `;

    this.wireDhowPanelActions(dhow);
  }

  private wireDhowPanelActions(dhow: DhowEntity): void {
    document.getElementById('btn-close-dhow')?.addEventListener('click', () => {
      this.selectDhow(null);
    });

    document.getElementById('act-wave-in')?.addEventListener('click', () => {
      this.sim.waveInHoldingDhow(dhow.id);
    });

    document.getElementById('act-leave-hold')?.addEventListener('click', () => {
      this.selectDhow(null);
    });

    this.dhowPanel.querySelectorAll<HTMLButtonElement>('[data-tariff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = Number(btn.dataset.tariff) as 0.05 | 0.12 | 0.22;
        this.sim.applyCustomsTariff(dhow.id, rate);
      });
    });

    this.dhowPanel.querySelectorAll<HTMLButtonElement>('[data-load-good]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.loadGood as typeof GOOD_ORDER[number];
        this.sim.loadExportCargo(dhow.id, gid);
      });
    });

    document.getElementById('act-dispatch')?.addEventListener('click', () => {
      this.sim.dispatchDhow(dhow.id);
      this.selectDhow(null);
    });

    document.getElementById('act-queue')?.addEventListener('click', () => {
      this.sim.queueForMonsoon(dhow.id);
    });
  }

  private renderDisputeModal(dispute: DisputeEvent): void {
    this.disputeModal.classList.remove('hidden');
    const enforceGold = dispute.lawfulDuty + Math.round(dispute.lawfulDuty * 0.45);
    const negGold = Math.round(dispute.lawfulDuty * 0.85);

    this.disputeContent.innerHTML = `
      <div class="dispute-portraits">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="portrait-frame"><img src="assets/sprites/captain_portrait.png" alt="Captain" /></div>
          <div>
            <div class="panel-title">Tariff Dispute &amp; Bribe!</div>
            <div class="panel-sub">${dispute.captainName} • ${dispute.shipName}</div>
          </div>
        </div>
        <div class="portrait-frame"><img src="assets/sprites/harbor_master.png" alt="Harbor Master" /></div>
      </div>
      <div class="panel-section" style="font-size:14.5px;">
        ${dispute.description}
      </div>
      <div class="btn-col">
        <button id="dispute-enforce" class="primary-btn">
          Enforce Kilwa Law (+${enforceGold}g Duty &amp; Fine • +6 Rep)
        </button>
        <button id="dispute-negotiate" class="secondary-btn good-btn">
          Negotiate Fair Compromise (+${negGold}g • +2 Rep)
        </button>
        <button id="dispute-bribe" class="secondary-btn danger-btn">
          Accept Guard Bribe (+${dispute.bribeOffer}g Windfall • -12 Rep)
        </button>
      </div>
    `;

    const finish = (choice: 'enforce' | 'negotiate' | 'bribe') => {
      this.disputeModal.classList.add('hidden');
      this.sim.resolveDispute(choice);
    };

    document.getElementById('dispute-enforce')!.addEventListener('click', () => finish('enforce'));
    document.getElementById('dispute-negotiate')!.addEventListener('click', () => finish('negotiate'));
    document.getElementById('dispute-bribe')!.addEventListener('click', () => finish('bribe'));
  }

  private renderMilestoneModal(): void {
    const s = this.sim.stats;
    this.endModal.classList.remove('hidden');
    this.endContent.innerHTML = `
      <div style="text-align:center;">
        <div class="game-title" style="font-size:32px;">Golden Age of Kilwa!</div>
        <div class="game-subtitle">Master of the Indian Ocean Monsoons</div>
        <p style="font-size:14.5px;margin-bottom:10px;">
          Under your watchful eye atop the coral-stone fort, Kilwa thrives as the jewel of the Swahili Coast!
        </p>
      </div>
      <div class="summary-grid">
        <div class="summary-stat"><div class="stat-label">Treasury</div><div class="stat-value gold">${s.gold}g</div></div>
        <div class="summary-stat"><div class="stat-label">Trade Volume</div><div class="stat-value">${s.tradeVolume} Crates</div></div>
        <div class="summary-stat"><div class="stat-label">Reputation</div><div class="stat-value good">${s.reputation}</div></div>
        <div class="summary-stat"><div class="stat-label">Disputes Resolved</div><div class="stat-value">${s.disputesResolved}</div></div>
      </div>
      <div class="btn-row" style="justify-content:center;">
        <button id="btn-continue-endless" class="primary-btn">Continue Endless Trade</button>
        <button id="btn-new-charter" class="secondary-btn">New Charter</button>
      </div>
    `;

    document.getElementById('btn-continue-endless')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.endModal.classList.add('hidden');
      this.sim.stats.milestoneDismissed = true;
      this.sim.modalPaused = false;
    });

    document.getElementById('btn-new-charter')!.addEventListener('click', () => {
      this.audio.playSfx('bell');
      this.endModal.classList.add('hidden');
      this.sim.startNewGame();
    });
  }

  private renderGameOverModal(reason: string): void {
    const s = this.sim.stats;
    this.endModal.classList.remove('hidden');
    this.endContent.innerHTML = `
      <div style="text-align:center;">
        <div class="game-title" style="font-size:32px;color:var(--danger);">Harbor Charter Ended</div>
        <div class="game-subtitle" style="color:var(--coral-muted);">${reason}</div>
      </div>
      <div class="summary-grid">
        <div class="summary-stat"><div class="stat-label">Years Served</div><div class="stat-value">Year ${s.year}</div></div>
        <div class="summary-stat"><div class="stat-label">Trade Volume</div><div class="stat-value">${s.tradeVolume} Crates</div></div>
        <div class="summary-stat"><div class="stat-label">Peak Treasury</div><div class="stat-value gold">${s.peakGold}g</div></div>
        <div class="summary-stat"><div class="stat-label">Ships Dispatched</div><div class="stat-value">${s.shipsDispatched}</div></div>
      </div>
      <div class="btn-row" style="justify-content:center;">
        <button id="btn-play-again" class="primary-btn start-cta">Play Again</button>
      </div>
    `;

    document.getElementById('btn-play-again')!.addEventListener('click', () => {
      this.audio.playSfx('bell');
      this.endModal.classList.add('hidden');
      this.sim.startNewGame();
    });
  }
}
