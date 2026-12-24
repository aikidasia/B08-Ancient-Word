import {
  BUILD_META,
  MISSIONS,
  MISSION_MAP,
  PREFECTURE_MAP,
  RAIL_LINKS,
  SAMURAI_POLICIES,
  START_YEAR,
  TAX_CONFIG,
  YEARS_PER_TURN,
} from '../data';
import type { GameAudio } from '../audio';
import type { MeijiSimulation } from '../simulation';
import type {
  BuildType,
  GameState,
  SamuraiPolicyId,
  TaxLevel,
} from '../types';

type CabinetTab = 'fiscal' | 'samurai' | 'missions';

export class HudController {
  private sim: MeijiSimulation;
  private audio: GameAudio;
  private activeTab: CabinetTab = 'fiscal';
  private onRestartCallback: () => void;
  private onContinueCallback: () => void;

  // Cached DOM references
  private elYear = document.getElementById('hud-year')!;
  private elEra = document.getElementById('hud-era')!;
  private elTreasury = document.getElementById('hud-treasury')!;
  private elIncome = document.getElementById('hud-income')!;
  private elDebt = document.getElementById('hud-debt')!;
  private elSovereignty = document.getElementById('hud-sovereignty')!;
  private elStability = document.getElementById('hud-stability')!;
  private elEdu = document.getElementById('hud-edu')!;
  private elInd = document.getElementById('hud-ind')!;
  private elPillDebt = document.getElementById('pill-debt')!;
  private elPillStability = document.getElementById('pill-stability')!;
  private elMissionStatus = document.getElementById('hud-mission-status')!;

  private elPrefDrawer = document.getElementById('prefecture-drawer')!;
  private elPrefName = document.getElementById('pref-name')!;
  private elPrefTrait = document.getElementById('pref-trait')!;
  private elPrefBody = document.getElementById('pref-body')!;

  private elCabDrawer = document.getElementById('cabinet-drawer')!;
  private elCabBody = document.getElementById('cab-body')!;

  private elTitleOverlay = document.getElementById('title-overlay')!;
  private elBtnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private elBtnContinue = document.getElementById('btn-continue') as HTMLButtonElement;
  private elBtnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private elBtnNext = document.getElementById('btn-next-turn') as HTMLButtonElement;

  private elEventModal = document.getElementById('event-modal')!;
  private elEventBadge = document.getElementById('event-year-badge')!;
  private elEventTitle = document.getElementById('event-title')!;
  private elEventDesc = document.getElementById('event-desc')!;
  private elEventChoices = document.getElementById('event-choices')!;

  private elEndModal = document.getElementById('end-modal')!;
  private elEndBadge = document.getElementById('end-badge')!;
  private elEndTitle = document.getElementById('end-title')!;
  private elEndDesc = document.getElementById('end-desc')!;
  private elEndStats = document.getElementById('end-stats')!;
  private elBtnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private elToastStack = document.getElementById('toast-stack')!;

  constructor(
    sim: MeijiSimulation,
    audio: GameAudio,
    callbacks: { onRestart: () => void; onContinue: () => void }
  ) {
    this.sim = sim;
    this.audio = audio;
    this.onRestartCallback = callbacks.onRestart;
    this.onContinueCallback = callbacks.onContinue;

    this.bindStaticControls();

    // Collapse side drawers initially on compact/phone widths so the archipelago map shines
    if (window.innerWidth <= 900) {
      this.elPrefDrawer.classList.add('drawer-collapsed');
      this.elCabDrawer.classList.add('drawer-collapsed');
    }

    this.sim.on('stateChange', (s) => this.render(s));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.render(this.sim.state);
  }

  public setContinueAvailable(available: boolean): void {
    this.elBtnContinue.classList.toggle('hidden', !available);
  }

  private bindStaticControls(): void {
    this.elBtnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.startNewGame();
    });

    this.elBtnContinue.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.onContinueCallback();
    });

    this.elBtnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.onRestartCallback();
    });

    this.elBtnNext.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.advanceTurn();
    });

    this.elBtnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.elBtnMute.textContent = muted ? 'Muted' : 'SFX On';
    });

    document.getElementById('btn-close-pref')?.addEventListener('click', () => {
      this.elPrefDrawer.classList.add('drawer-collapsed');
    });

    document.getElementById('btn-close-cab')?.addEventListener('click', () => {
      this.elCabDrawer.classList.add('drawer-collapsed');
    });

    document.getElementById('btn-toggle-pref')?.addEventListener('click', () => {
      const wasHidden = this.elPrefDrawer.classList.contains('drawer-collapsed');
      this.elPrefDrawer.classList.toggle('drawer-collapsed', !wasHidden);
      if (wasHidden && window.innerWidth <= 900) {
        this.elCabDrawer.classList.add('drawer-collapsed');
      }
    });

    document.getElementById('btn-toggle-cab')?.addEventListener('click', () => {
      const wasHidden = this.elCabDrawer.classList.contains('drawer-collapsed');
      this.elCabDrawer.classList.toggle('drawer-collapsed', !wasHidden);
      if (wasHidden && window.innerWidth <= 900) {
        this.elPrefDrawer.classList.add('drawer-collapsed');
      }
    });

    document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab as CabinetTab;
        if (!tab) return;
        this.activeTab = tab;
        document.querySelectorAll('.tab-btn').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        this.renderCabinetPanel(this.sim.state);
      });
    });

    // Open Prefecture panel automatically when user clicks a map hub on narrow screens
    this.sim.on('stateChange', () => {
      // Handled smoothly inside render
    });
  }

  public showPrefectureDrawer(): void {
    this.elPrefDrawer.classList.remove('drawer-collapsed');
    if (window.innerWidth <= 900) {
      this.elCabDrawer.classList.add('drawer-collapsed');
    }
  }

  public showToast(message: string): void {
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = message;
    this.elToastStack.appendChild(div);
    setTimeout(() => {
      div.style.opacity = '0';
      div.style.transition = 'opacity 0.25s';
      setTimeout(() => div.remove(), 260);
    }, 2800);
  }

  public render(state: GameState): void {
    // Title overlay visibility & clean title backdrop
    const isTitle = state.screen === 'title';
    this.elTitleOverlay.classList.toggle('hidden', !isTitle);
    document.getElementById('ui-root')?.classList.toggle('ui-hidden-on-title', isTitle);
    if (isTitle || state.pendingEventId || state.screen === 'gameover') {
      this.elToastStack.innerHTML = '';
    }

    // Mute button sync
    this.elBtnMute.textContent = this.audio.isMuted() ? 'Muted' : 'SFX On';

    // Top HUD values
    const meijiYear = state.year - START_YEAR + 1;
    this.elYear.textContent = String(state.year);
    this.elEra.textContent = `Meiji Year ${meijiYear}`;
    this.elTreasury.textContent = `¥${state.treasury}`;

    const net = state.lastDelta.netIncome;
    this.elIncome.textContent = net >= 0 ? `+${net}` : `${net}`;
    this.elIncome.className = `stat-delta ${net >= 0 ? 'delta-pos' : 'delta-neg'}`;

    this.elDebt.textContent = `${state.debtRatio}%`;
    this.elPillDebt.classList.toggle('warn', state.debtRatio >= 55 && state.debtRatio < 75);
    this.elPillDebt.classList.toggle('danger', state.debtRatio >= 75);

    this.elSovereignty.textContent = String(state.sovereignty);
    this.elStability.textContent = `${state.stability}%`;
    this.elPillStability.classList.toggle('warn', state.stability <= 40 && state.stability > 25);
    this.elPillStability.classList.toggle('danger', state.stability <= 25);

    this.elEdu.textContent = String(state.education);
    this.elInd.textContent = String(state.industry);

    this.elBtnNext.disabled = state.screen !== 'playing' || Boolean(state.pendingEventId);

    // Bottom mission status chip
    if (state.activeMission) {
      const m = MISSION_MAP[state.activeMission.id];
      const yrsLeft = state.activeMission.turnsRemaining * YEARS_PER_TURN;
      this.elMissionStatus.textContent = `Mission Abroad: ${m.name} (${yrsLeft} yrs left)`;
    } else if (state.completedMissions.includes('constitution')) {
      this.elMissionStatus.textContent = 'Meiji Constitution Enacted • Aim for 85+ Sovereignty';
    } else {
      this.elMissionStatus.textContent = `Active Rails: ${this.sim.getActiveRailCount()}/${RAIL_LINKS.length} • Samurai Integrated: ${state.samuraiIntegrated}%`;
    }

    this.renderPrefecturePanel(state);
    this.renderCabinetPanel(state);
    this.renderEventModal(state);
    this.renderEndModal(state);
  }

  private renderPrefecturePanel(state: GameState): void {
    const cfg = PREFECTURE_MAP[state.selectedPrefecture];
    const ps = state.prefectures[state.selectedPrefecture];
    this.elPrefName.textContent = `${cfg.name} (${cfg.region})`;
    this.elPrefTrait.textContent = cfg.traitTitle;

    this.elPrefBody.innerHTML = '';

    const traitBox = document.createElement('div');
    traitBox.className = 'card-desc';
    traitBox.style.padding = '2px 2px 4px';
    traitBox.textContent = cfg.traitDesc;
    this.elPrefBody.appendChild(traitBox);

    const buildTypes: BuildType[] = ['rail', 'school', 'industry'];
    for (const type of buildTypes) {
      const lv = ps[type];
      const meta = BUILD_META[type];
      const cost = this.sim.getUpgradeCost(cfg.id, type);
      const isShipyard = type === 'industry' && cfg.industryKind === 'shipyard';
      const iconPath = isShipyard ? 'assets/sprites/icon_shipyard.png' : meta.icon;
      const title = isShipyard ? 'Naval Shipyard' : meta.name;

      const card = document.createElement('div');
      card.className = 'card';

      const top = document.createElement('div');
      top.className = 'card-top';
      top.innerHTML = `
        <img class="card-icon" src="${iconPath}" alt="${title}" />
        <div class="card-title-row">
          <span class="card-title">${title}</span>
          <span class="level-tag">Lv ${lv}/3</span>
        </div>
      `;

      const desc = document.createElement('div');
      desc.className = 'card-desc';
      desc.textContent =
        lv < 3 ? `Next: ${meta.levels[lv]} — ${meta.desc}` : 'Fully modernized in this prefecture.';

      const footer = document.createElement('div');
      footer.className = 'card-footer';

      const costEl = document.createElement('span');
      costEl.className = 'cost-tag';
      costEl.textContent = lv < 3 ? `¥${cost}` : 'MAXED';

      const btn = document.createElement('button');
      btn.className = lv < 3 ? 'btn btn-ink' : 'btn btn-parchment';
      btn.textContent = lv < 3 ? (lv === 0 ? 'Build' : 'Upgrade') : 'Complete';
      btn.disabled =
        lv >= 3 ||
        state.treasury < cost ||
        state.screen !== 'playing' ||
        Boolean(state.pendingEventId);
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.sim.upgradePrefecture(cfg.id, type);
      });

      footer.append(costEl, btn);
      card.append(top, desc, footer);
      this.elPrefBody.appendChild(card);
    }
  }

  private renderCabinetPanel(state: GameState): void {
    this.elCabBody.innerHTML = '';

    if (this.activeTab === 'fiscal') {
      const d = state.lastDelta;

      // Tax card
      const taxCard = document.createElement('div');
      taxCard.className = 'card';
      taxCard.innerHTML = `
        <div class="card-title-row">
          <span class="card-title">Land-Tax Reform Rate</span>
          <span class="level-tag">+¥${d.taxIncome}/turn</span>
        </div>
        <div class="card-desc">${TAX_CONFIG[state.taxLevel].hint}</div>
      `;

      const taxRow = document.createElement('div');
      taxRow.className = 'tax-group';
      (['low', 'balanced', 'heavy'] as TaxLevel[]).forEach((lvl) => {
        const b = document.createElement('button');
        b.className = `tax-btn ${state.taxLevel === lvl ? 'active' : ''}`;
        b.textContent = TAX_CONFIG[lvl].label;
        b.addEventListener('click', () => this.sim.setTaxLevel(lvl));
        taxRow.appendChild(b);
      });
      taxCard.appendChild(taxRow);
      this.elCabBody.appendChild(taxCard);

      // Foreign Debt card
      const debtCard = document.createElement('div');
      debtCard.className = 'card';
      const fillColor =
        state.debtRatio >= 75
          ? '#C83E37'
          : state.debtRatio >= 50
          ? '#D4A843'
          : '#4A7C59';
      debtCard.innerHTML = `
        <div class="card-title-row">
          <span class="card-title">Foreign Loans &amp; Tariff Risk</span>
          <span class="level-tag">¥${state.debt} / ¥${state.debtCapacity}</span>
        </div>
        <div class="meter-bar">
          <div class="meter-fill" style="width:${Math.min(100, state.debtRatio)}%; background:${fillColor};"></div>
          <div class="meter-threshold" title="75% Danger Threshold"></div>
        </div>
        <div class="card-desc">
          Interest: <strong>-¥${d.debtInterest}/turn</strong>. Exceeding 100% triggers foreign customs seizure!
        </div>
      `;

      const loanActions = document.createElement('div');
      loanActions.className = 'card-footer';

      const btnBorrow = document.createElement('button');
      btnBorrow.className = 'btn btn-parchment';
      btnBorrow.textContent = 'Borrow +¥400';
      btnBorrow.disabled = state.screen !== 'playing' || Boolean(state.pendingEventId);
      btnBorrow.addEventListener('click', () => this.sim.borrowForeignLoan());

      const btnRepay = document.createElement('button');
      btnRepay.className = 'btn btn-ink';
      btnRepay.textContent = 'Repay ¥250';
      btnRepay.disabled =
        state.debt <= 0 ||
        state.treasury <= 0 ||
        state.screen !== 'playing' ||
        Boolean(state.pendingEventId);
      btnRepay.addEventListener('click', () => this.sim.repayForeignLoan());

      loanActions.append(btnBorrow, btnRepay);
      debtCard.appendChild(loanActions);
      this.elCabBody.appendChild(debtCard);

      // Budget summary card
      const budgetCard = document.createElement('div');
      budgetCard.className = 'card';
      budgetCard.innerHTML = `
        <div class="card-title">Projected Turn Ledger</div>
        <div class="card-desc">
          Land Tax: <strong>+¥${d.taxIncome}</strong> • Exports: <strong>+¥${d.exportIncome}</strong><br/>
          Samurai Programs: <strong>-¥${d.policyUpkeep}</strong> • Interest: <strong>-¥${d.debtInterest}</strong><br/>
          Net Balance: <strong>${d.netIncome >= 0 ? '+' : ''}¥${d.netIncome}</strong> • Stability: <strong>${d.stabilityChange >= 0 ? '+' : ''}${d.stabilityChange}%</strong>
        </div>
      `;
      this.elCabBody.appendChild(budgetCard);
    } else if (this.activeTab === 'samurai') {
      const progCard = document.createElement('div');
      progCard.className = 'card';
      progCard.innerHTML = `
        <div class="card-title-row">
          <span class="card-title">Samurai Civil Integration</span>
          <span class="level-tag">${state.samuraiIntegrated}%</span>
        </div>
        <div class="meter-bar">
          <div class="meter-fill" style="width:${state.samuraiIntegrated}%; background:#4A7C59;"></div>
        </div>
        <div class="card-desc">
          Transitioning feudal retainers into salaried civil servants reduces unrest and raises tax efficiency.
        </div>
      `;
      this.elCabBody.appendChild(progCard);

      (Object.keys(SAMURAI_POLICIES) as SamuraiPolicyId[]).forEach((pid) => {
        const pol = SAMURAI_POLICIES[pid];
        const active = state.samuraiPolicies[pid];
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <div class="card-title-row">
            <span class="card-title">${pol.name}</span>
            <span class="cost-tag">-¥${pol.upkeep}/turn</span>
          </div>
          <div class="card-desc">${pol.desc} (+${pol.stabilityBonus} Stability, +${pol.integrationRate}% Integration)</div>
        `;
        const footer = document.createElement('div');
        footer.className = 'policy-toggle';
        const status = document.createElement('span');
        status.className = 'level-tag';
        status.textContent = active ? 'FUNDED' : 'INACTIVE';

        const btn = document.createElement('button');
        btn.className = active ? 'btn btn-primary' : 'btn btn-ink';
        btn.textContent = active ? 'Suspend' : 'Fund Program';
        btn.addEventListener('click', () => this.sim.toggleSamuraiPolicy(pid));

        footer.append(status, btn);
        card.appendChild(footer);
        this.elCabBody.appendChild(card);
      });
    } else {
      // Overseas Study Missions & Constitutional Reform
      for (const m of MISSIONS) {
        const completed = state.completedMissions.includes(m.id);
        const active = state.activeMission?.id === m.id;
        const check = this.sim.canStartMission(m.id);

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <div class="card-title-row">
            <span class="card-title">${m.name}</span>
            <span class="level-tag">${completed ? 'ENACTED' : active ? `${state.activeMission!.turnsRemaining * YEARS_PER_TURN} yrs` : `¥${m.cost}`}</span>
          </div>
          <div class="card-desc"><strong>${m.subtitle}</strong> — ${m.description}</div>
          <div class="card-desc" style="color:#355C41; font-weight:700;">${m.effectText}</div>
        `;

        const footer = document.createElement('div');
        footer.className = 'card-footer';
        const reqText = document.createElement('span');
        reqText.className = 'card-desc';
        reqText.textContent = completed
          ? 'Permanent reform active'
          : active
          ? 'Delegation currently abroad'
          : check.ok
          ? `Duration: ${m.turns * YEARS_PER_TURN} yrs`
          : check.reason || '';

        const btn = document.createElement('button');
        btn.className =
          m.id === 'constitution' ? 'btn btn-gold' : 'btn btn-ink';
        btn.textContent = completed
          ? 'Done'
          : active
          ? 'In Progress'
          : m.id === 'constitution'
          ? 'Promulgate'
          : 'Dispatch';
        btn.disabled = completed || active || !check.ok || Boolean(state.pendingEventId);
        btn.addEventListener('click', () => this.sim.startMission(m.id));

        footer.append(reqText, btn);
        card.appendChild(footer);
        this.elCabBody.appendChild(card);
      }
    }
  }

  private renderEventModal(state: GameState): void {
    const ev = this.sim.getPendingEvent();
    if (!ev || state.screen !== 'playing') {
      this.elEventModal.classList.add('hidden');
      return;
    }

    this.elEventModal.classList.remove('hidden');
    this.elEventBadge.textContent = `CABINET DISPATCH • ${state.year}`;
    this.elEventTitle.textContent = ev.title;
    this.elEventDesc.textContent = ev.description;

    this.elEventChoices.innerHTML = '';
    ev.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.className = 'btn choice-btn';
      btn.innerHTML = `
        <span>${choice.label}</span>
        <span class="choice-effect">${choice.effectHint}</span>
      `;
      btn.addEventListener('click', () => this.sim.resolveEventChoice(idx));
      this.elEventChoices.appendChild(btn);
    });
  }

  private renderEndModal(state: GameState): void {
    if (state.screen !== 'gameover') {
      this.elEndModal.classList.add('hidden');
      return;
    }
    this.elEndModal.classList.remove('hidden');
    this.elEndBadge.textContent = state.victory
      ? 'SOVEREIGNTY SECURED'
      : 'CABINET DISSOLVED';
    this.elEndBadge.style.background = state.victory ? '#4A7C59' : '#C83E37';
    this.elEndTitle.textContent = state.victory
      ? 'The Meiji Blueprint Succeeded'
      : 'Modernization Halted';
    this.elEndDesc.textContent = state.endReason;

    const activeRails = this.sim.getActiveRailCount();
    const constStatus = state.completedMissions.includes('constitution')
      ? 'Enacted'
      : 'Not Enacted';

    this.elEndStats.innerHTML = `
      <div class="summary-box"><div class="k">Final Year</div><div class="v">${state.year}</div></div>
      <div class="summary-box"><div class="k">Sovereignty Index</div><div class="v">${state.sovereignty}/100</div></div>
      <div class="summary-box"><div class="k">Rail Network</div><div class="v">${activeRails}/${RAIL_LINKS.length} Lines</div></div>
      <div class="summary-box"><div class="k">Education / Industry</div><div class="v">${state.education} / ${state.industry}</div></div>
      <div class="summary-box"><div class="k">Peak Foreign Debt</div><div class="v">${state.peakDebtRatio}%</div></div>
      <div class="summary-box"><div class="k">Constitution</div><div class="v">${constStatus}</div></div>
    `;
  }
}
