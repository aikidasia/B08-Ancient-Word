import { FlorenceAudio } from './audio';
import { COMMISSIONS, WORKSHOP_ORDER } from './data';
import { BlueprintPuzzleController } from './puzzles';
import { GameSimulation } from './simulation';
import { CommissionDef, GameState } from './types';

export class UIManager {
  private sim: GameSimulation;
  private audio: FlorenceAudio;
  public puzzle: BlueprintPuzzleController;

  private hudFlorins = document.getElementById('hud-florins')!;
  private hudPrestige = document.getElementById('hud-prestige')!;
  private hudScholarship = document.getElementById('hud-scholarship')!;
  private hudQuarter = document.getElementById('hud-quarter')!;
  private objectiveStrip = document.getElementById('objective-strip')!;
  private toastArea = document.getElementById('toast-area')!;

  private btnCommissions = document.getElementById('btn-commissions') as HTMLButtonElement;
  private btnLoan = document.getElementById('btn-loan') as HTMLButtonElement;
  private btnNextQuarter = document.getElementById('btn-next-quarter') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private drawerEl = document.getElementById('workshop-drawer')!;
  private quickDockEl = document.getElementById('quick-dock')!;

  private modalTitle = document.getElementById('modal-title')!;
  private modalCommissions = document.getElementById('modal-commissions')!;
  private commissionsList = document.getElementById('commissions-list')!;
  private modalPuzzle = document.getElementById('modal-puzzle')!;
  private puzzleTitle = document.getElementById('puzzle-title')!;
  private puzzleInstructions = document.getElementById('puzzle-instructions')!;
  private modalEvent = document.getElementById('modal-event')!;
  private eventTitle = document.getElementById('event-title')!;
  private eventSubtitle = document.getElementById('event-subtitle')!;
  private eventBody = document.getElementById('event-body')!;
  private eventActions = document.getElementById('event-actions')!;
  private btnEventClose = document.getElementById('btn-event-close') as HTMLButtonElement;

  private modalEndgame = document.getElementById('modal-endgame')!;
  private endgameCrest = document.getElementById('endgame-crest')!;
  private endgameTitle = document.getElementById('endgame-title')!;
  private endgameDesc = document.getElementById('endgame-desc')!;
  private endgameStats = document.getElementById('endgame-stats')!;

  constructor(sim: GameSimulation, audio: FlorenceAudio) {
    this.sim = sim;
    this.audio = audio;

    this.puzzle = new BlueprintPuzzleController(
      document.getElementById('puzzle-canvas') as HTMLCanvasElement,
      document.getElementById('puzzle-gauges')!,
      document.getElementById('puzzle-palette')!,
      document.getElementById('btn-puzzle-verify') as HTMLButtonElement,
      (commissionId) => {
        this.modalPuzzle.classList.add('hidden');
        this.sim.completeCommission(commissionId);
      },
      (sfx) => this.playSfx(sfx)
    );

    this.bindControls();
    this.bindSimEvents();
    this.render(this.sim.state);
  }

  private playSfx(name: 'coin' | 'parchment' | 'chisel' | 'snap' | 'fanfare' | 'warning' | 'bell'): void {
    switch (name) {
      case 'coin':
        this.audio.playCoin();
        break;
      case 'parchment':
        this.audio.playParchment();
        break;
      case 'chisel':
        this.audio.playChisel();
        break;
      case 'snap':
        this.audio.playSnap();
        break;
      case 'fanfare':
        this.audio.playFanfare();
        break;
      case 'warning':
        this.audio.playWarning();
        break;
      case 'bell':
        this.audio.playBell();
        break;
    }
  }

  private bindControls(): void {
    const startBtn = document.getElementById('btn-start-game') as HTMLButtonElement;
    startBtn.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.startNewGame();
    });

    const playAgainBtn = document.getElementById('btn-play-again') as HTMLButtonElement;
    playAgainBtn.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.modalEndgame.classList.add('hidden');
      this.sim.startNewGame();
    });

    this.btnCommissions.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.openCommissionsModal();
    });

    this.btnLoan.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.openLoanModal();
    });

    this.btnNextQuarter.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.advanceQuarter();
    });

    this.btnHelp.addEventListener('click', () => {
      this.openHelpModal();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '✕♪' : '♪';
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-close-modal');
        if (id) document.getElementById(id)?.classList.add('hidden');
      });
    });

    document.getElementById('btn-close-puzzle')!.addEventListener('click', () => {
      this.modalPuzzle.classList.add('hidden');
    });
    document.getElementById('btn-puzzle-hint')!.addEventListener('click', () => {
      this.puzzle.triggerHint();
    });
    document.getElementById('btn-puzzle-verify')!.addEventListener('click', () => {
      this.puzzle.verifyAndComplete();
    });

    this.btnEventClose.addEventListener('click', () => {
      if (!this.sim.state.pendingEvent) {
        this.modalEvent.classList.add('hidden');
      }
    });

    window.addEventListener('resize', () => {
      if (!this.modalPuzzle.classList.contains('hidden')) {
        this.puzzle.render();
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('change', (state) => this.render(state));
    this.sim.on('sfx', (name) => this.playSfx(name));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.sim.on('eventModal', () => this.showPendingEventModal());
  }

  public showToast(msg: string): void {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    this.toastArea.appendChild(el);
    window.setTimeout(() => {
      el.remove();
    }, 3400);
  }

  public openCommissionsModal(): void {
    this.audio.playParchment();
    this.renderCommissionsList();
    this.modalCommissions.classList.remove('hidden');
  }

  public openPuzzleModal(commissionId: string): void {
    const def = COMMISSIONS.find((c) => c.id === commissionId);
    if (!def) return;
    this.modalCommissions.classList.add('hidden');
    this.puzzleTitle.textContent = `${def.title} — ${def.subtitle}`;
    this.puzzleInstructions.textContent =
      def.puzzleKind === 'perspective'
        ? 'Drag the Horizon, Vanishing Point (VP), and Left/Right Cornice rays so all orthogonal lines converge accurately.'
        : 'Select structural pieces below and tap the 6 blueprint slots to stabilize the dome while keeping outward thrust ≤ 20% and weight within load limits.';
    this.modalPuzzle.classList.remove('hidden');
    requestAnimationFrame(() => {
      this.puzzle.open(def);
    });
  }

  private openLoanModal(): void {
    const loan = this.sim.state.loan;
    this.eventTitle.textContent = 'Lombard Banking Syndicate';
    this.eventSubtitle.textContent = 'Emergency Credit & Repayment Ledger';
    this.btnEventClose.style.display = '';
    this.eventActions.innerHTML = '';

    if (loan.active) {
      this.eventBody.innerHTML = `
        <p>You currently owe <strong>${loan.repaymentAmount} Florins</strong> to the syndicate, due in <strong>${loan.quartersLeft} quarter(s)</strong>.</p>
        <p>Failing to repay before the deadline triggers immediate <strong>Foreclosure</strong>.</p>
      `;
      const repayBtn = document.createElement('button');
      repayBtn.className = 'btn btn-primary';
      repayBtn.textContent = `Repay ${loan.repaymentAmount} Fl`;
      repayBtn.disabled = this.sim.state.florins < loan.repaymentAmount;
      repayBtn.addEventListener('click', () => {
        this.sim.repayLoan();
        this.modalEvent.classList.add('hidden');
      });
      this.eventActions.appendChild(repayBtn);
    } else {
      this.eventBody.innerHTML = `
        <p>Need urgent capital to fund workshops or counter House Ferranti?</p>
        <p>Borrow <strong>+200 Florins</strong> immediately. You must repay <strong>260 Florins</strong> (30% interest) within <strong>3 quarters</strong> or face foreclosure.</p>
      `;
      const borrowBtn = document.createElement('button');
      borrowBtn.className = 'btn btn-danger';
      borrowBtn.textContent = 'Borrow +200 Florins';
      borrowBtn.addEventListener('click', () => {
        this.sim.takeEmergencyLoan();
        this.modalEvent.classList.add('hidden');
      });
      this.eventActions.appendChild(borrowBtn);
    }

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'btn';
    cancelBtn.textContent = 'Close';
    cancelBtn.addEventListener('click', () => this.modalEvent.classList.add('hidden'));
    this.eventActions.appendChild(cancelBtn);
    this.modalEvent.classList.remove('hidden');
  }

  private openHelpModal(): void {
    this.eventTitle.textContent = 'Patron’s Handbook';
    this.eventSubtitle.textContent = 'How to Triumph in Renaissance Florence';
    this.btnEventClose.style.display = '';
    this.eventBody.innerHTML = `
      <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
        <li><strong>Goal:</strong> Complete the <em>Grand Cathedral Cupola</em> and reach <strong>100 Civic Prestige</strong> within 12 Quarters without going bankrupt.</li>
        <li><strong>Workshops:</strong> Click any courtyard pavilion (or bottom pill) to Fund, Boost (+50 Fl), or Upgrade it.</li>
        <li><strong>Commissions &amp; Puzzles:</strong> Once a commission reaches 100%, open <em>Commissions</em> (or click the central marble plinth) to solve its hands-on Perspective or Dome blueprint!</li>
        <li><strong>Scholars &amp; Rivals:</strong> Rising Prestige brings Scholar Wage Demands and House Ferranti buyouts. Use Emergency Loans wisely!</li>
      </ul>
    `;
    this.eventActions.innerHTML = '';
    const ok = document.createElement('button');
    ok.className = 'btn btn-primary';
    ok.textContent = 'Understood';
    ok.addEventListener('click', () => this.modalEvent.classList.add('hidden'));
    this.eventActions.appendChild(ok);
    this.modalEvent.classList.remove('hidden');
  }

  private showPendingEventModal(): void {
    const ev = this.sim.state.pendingEvent;
    if (!ev) return;
    this.btnEventClose.style.display = 'none';
    this.eventActions.innerHTML = '';

    if (ev.type === 'rival_bid') {
      const ws = this.sim.state.workshops[ev.workshopId];
      this.eventTitle.textContent = 'House Ferranti Buyout Attempt!';
      this.eventSubtitle.textContent = `Rival Banking House Targets ${ws.name}`;
      this.eventBody.innerHTML = `
        <p>Envoys from <strong>House Ferranti</strong> have offered double wages to poach your <strong>${ws.name}</strong> contract (${ws.scholar.name}).</p>
        <p>How will your banking house respond?</p>
      `;

      const bCounter = document.createElement('button');
      bCounter.className = 'btn btn-primary';
      bCounter.textContent = `Counter-Bid (-${ev.counterCost} Fl, +8 Prs)`;
      bCounter.disabled = this.sim.state.florins < ev.counterCost;
      bCounter.addEventListener('click', () => {
        this.sim.resolveRivalBid('counter');
        this.modalEvent.classList.add('hidden');
      });

      const bPres = document.createElement('button');
      bPres.className = 'btn btn-gold';
      bPres.textContent = `Guild Influence (-${ev.prestigeCost} Prs)`;
      bPres.disabled = this.sim.state.prestige < ev.prestigeCost;
      bPres.addEventListener('click', () => {
        this.sim.resolveRivalBid('prestige');
        this.modalEvent.classList.add('hidden');
      });

      const bConcede = document.createElement('button');
      bConcede.className = 'btn';
      bConcede.textContent = 'Concede (Poached 2 Qtrs)';
      bConcede.addEventListener('click', () => {
        this.sim.resolveRivalBid('concede');
        this.modalEvent.classList.add('hidden');
      });

      this.eventActions.append(bConcede, bPres, bCounter);
    } else {
      const ws = this.sim.state.workshops[ev.workshopId];
      this.eventTitle.textContent = 'Scholar Stipend Demand';
      this.eventSubtitle.textContent = `${ev.scholarName} · ${ws.name}`;
      this.eventBody.innerHTML = `
        <p>As Florence's fame spreads across Italy, <strong>${ev.scholarName}</strong> has received rival offers from Venice and Rome.</p>
        <p>They request a permanent stipend raise of <strong>+${ev.raiseAmount} Florins/quarter</strong>.</p>
      `;

      const bDecline = document.createElement('button');
      bDecline.className = 'btn';
      bDecline.textContent = 'Decline (-Output)';
      bDecline.addEventListener('click', () => {
        this.sim.resolveWageDemand(false);
        this.modalEvent.classList.add('hidden');
      });

      const bGrant = document.createElement('button');
      bGrant.className = 'btn btn-primary';
      bGrant.textContent = `Grant +${ev.raiseAmount} Fl/qtr (+4 Prs)`;
      bGrant.addEventListener('click', () => {
        this.sim.resolveWageDemand(true);
        this.modalEvent.classList.add('hidden');
      });

      this.eventActions.append(bDecline, bGrant);
    }

    this.modalEvent.classList.remove('hidden');
  }

  private renderCommissionsList(): void {
    const st = this.sim.state;
    this.commissionsList.innerHTML = '';

    for (const def of COMMISSIONS) {
      const cs = st.commissions[def.id];
      const isActive = st.activeCommissionId === def.id && !cs.completed;
      const locked = st.scholarship < def.requiredScholarship && !cs.completed;
      const ready = !cs.completed && cs.progress >= 100 && !locked;

      const card = document.createElement('div');
      card.className = `comm-card ${cs.completed ? 'done' : isActive ? 'active' : ''}`;
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <h3 class="comm-name">${def.title}</h3>
          <span class="tag ${cs.completed ? 'funded' : ''}">${cs.completed ? 'Completed' : `${cs.progress}%`}</span>
        </div>
        <p class="comm-desc">${def.description}</p>
        <div style="font-size:12px;color:#5a402c;">
          Workshops: <strong>${def.primaryWorkshops.map((w) => st.workshops[w].name).join(' + ')}</strong> ·
          Min Scholarship: <strong>${def.requiredScholarship}</strong>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${cs.progress}%"></div></div>
        <div style="font-size:12px;font-weight:700;color:#6e4315;">
          Reward: +${def.rewardFlorins} Fl · +${def.rewardPrestige} Prestige · +${def.rewardScholarship} Scholarship
        </div>
      `;

      const row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:flex-end;gap:6px;margin-top:4px;';

      if (cs.completed) {
        row.innerHTML = `<span style="font-size:12px;font-weight:700;color:#345e22;">✓ Installed in Florence</span>`;
      } else if (ready) {
        const solveBtn = document.createElement('button');
        solveBtn.className = 'btn btn-primary pulse-badge';
        solveBtn.textContent = 'Solve Blueprint Puzzle';
        solveBtn.addEventListener('click', () => this.openPuzzleModal(def.id));
        row.appendChild(solveBtn);
      } else if (locked) {
        const lockBtn = document.createElement('button');
        lockBtn.className = 'btn';
        lockBtn.disabled = true;
        lockBtn.textContent = `Need ${def.requiredScholarship} Scholarship`;
        row.appendChild(lockBtn);
      } else if (!isActive) {
        const focusBtn = document.createElement('button');
        focusBtn.className = 'btn btn-gold';
        focusBtn.textContent = 'Prioritize Commission';
        focusBtn.addEventListener('click', () => {
          this.sim.setActiveCommission(def.id);
          this.renderCommissionsList();
        });
        row.appendChild(focusBtn);
      } else {
        row.innerHTML = `<span style="font-size:12px;font-weight:700;color:#9c381b;">Active — Fund Workshops to 100%</span>`;
      }

      card.appendChild(row);
      this.commissionsList.appendChild(card);
    }
  }

  private renderWorkshopDrawer(st: GameState): void {
    if (!st.selectedWorkshop || st.screen !== 'playing') {
      this.drawerEl.classList.add('hidden');
      return;
    }
    const ws = st.workshops[st.selectedWorkshop];
    const qCost = this.sim.getWorkshopQuarterCost(ws.id);
    const upgCost = ws.level < 3 ? ws.upgradeCosts[ws.level - 1] : null;
    const tagClass = ws.poachedQuarters > 0 ? 'poached' : ws.funded ? 'funded' : '';
    const tagLabel = ws.poachedQuarters > 0 ? `Poached (${ws.poachedQuarters}q)` : ws.funded ? 'Funded' : 'Idle';

    this.drawerEl.classList.remove('hidden');
    this.drawerEl.innerHTML = `
      <div class="ws-info">
        <div class="ws-title-row">
          <h3 class="ws-title">${ws.name} (Lv.${ws.level})</h3>
          <span class="tag ${tagClass}">${tagLabel}</span>
        </div>
        <div class="ws-meta"><strong>${ws.scholar.name}</strong> (${ws.scholar.origin}) · Cost: <strong>${qCost} Fl/qtr</strong> · ${ws.description}</div>
      </div>
      <div class="ws-controls" id="drawer-btns"></div>
    `;

    const controls = this.drawerEl.querySelector('#drawer-btns')!;

    const fundBtn = document.createElement('button');
    fundBtn.className = `btn ${ws.funded ? 'btn-olive' : 'btn-gold'}`;
    fundBtn.textContent = ws.funded ? 'Funded ✓' : 'Fund Workshop';
    fundBtn.disabled = ws.poachedQuarters > 0;
    fundBtn.addEventListener('click', () => this.sim.toggleWorkshopFunding(ws.id));

    const boostBtn = document.createElement('button');
    boostBtn.className = 'btn btn-primary';
    boostBtn.textContent = 'Boost (-50 Fl)';
    boostBtn.disabled = ws.poachedQuarters > 0 || st.florins < 50;
    boostBtn.addEventListener('click', () => this.sim.boostWorkshop(ws.id));

    const upgBtn = document.createElement('button');
    upgBtn.className = 'btn';
    upgBtn.textContent = upgCost ? `Upgrade (-${upgCost} Fl)` : 'Max Level';
    upgBtn.disabled = !upgCost || st.florins < upgCost;
    upgBtn.addEventListener('click', () => this.sim.upgradeWorkshop(ws.id));

    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn btn-icon';
    closeBtn.textContent = '✕';
    closeBtn.addEventListener('click', () => this.sim.selectWorkshop(null));

    controls.append(fundBtn, boostBtn, upgBtn, closeBtn);
  }

  private renderQuickDock(st: GameState): void {
    this.quickDockEl.innerHTML = '';
    if (st.screen !== 'playing') return;

    for (const id of WORKSHOP_ORDER) {
      const ws = st.workshops[id];
      const btn = document.createElement('button');
      btn.className = `btn dock-pill ${st.selectedWorkshop === id ? 'active' : ''}`;
      const dot = ws.poachedQuarters > 0 ? '●' : ws.funded ? '◆' : '◇';
      btn.textContent = `${dot} ${ws.name} Lv.${ws.level}`;
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.sim.selectWorkshop(st.selectedWorkshop === id ? null : id);
      });
      this.quickDockEl.appendChild(btn);
    }
  }

  private renderEndgame(st: GameState): void {
    if (st.screen !== 'gameover') {
      this.modalEndgame.classList.add('hidden');
      return;
    }

    const completed = Object.values(st.commissions).filter((c) => c.completed).length;
    if (st.outcome === 'victory') {
      this.endgameCrest.textContent = 'Triumph of the Renaissance';
      this.endgameTitle.textContent = 'Premier Patron of Florence';
      this.endgameDesc.textContent =
        'Your sunlit cupola crowns the skyline of Florence, and humanist scholars from across Europe gather in your courtyard.';
    } else if (st.outcome === 'foreclosure') {
      this.endgameCrest.textContent = 'Syndicate Foreclosure';
      this.endgameTitle.textContent = 'Loan Defaulted';
      this.endgameDesc.textContent =
        'The Lombard Syndicate seized your banking house when the emergency loan went unpaid.';
    } else if (st.outcome === 'bankruptcy') {
      this.endgameCrest.textContent = 'Treasury Exhausted';
      this.endgameTitle.textContent = 'Banking House Bankrupt';
      this.endgameDesc.textContent =
        'Rising workshop stipends drained your Florins below zero. Balance solvency and patronage on your next run!';
    } else {
      this.endgameCrest.textContent = 'Twelve Quarters Elapsed';
      this.endgameTitle.textContent = 'The Civic Council Moves On';
      this.endgameDesc.textContent =
        'The twelve-quarter charter ended before the Grand Cathedral Cupola and 100 Civic Prestige were achieved.';
    }

    this.endgameStats.innerHTML = `
      <div><strong>Final Civic Prestige:</strong> ${st.prestige} / ${st.targetPrestige}</div>
      <div><strong>Humanist Scholarship:</strong> ${st.scholarship}</div>
      <div><strong>Commissions Completed:</strong> ${completed} / ${COMMISSIONS.length}</div>
      <div><strong>Renowned Scholars Attracted:</strong> ${st.scholarsAttracted.length}</div>
      <div><strong>Treasury Remaining:</strong> ${st.florins} Florins</div>
    `;
    this.modalEndgame.classList.remove('hidden');
  }

  public render(st: GameState): void {
    // Title screen visibility (hide HUD layer behind title modal)
    const uiLayer = document.getElementById('ui-layer');
    uiLayer?.classList.toggle('hidden', st.screen === 'title');
    this.modalTitle.classList.toggle('hidden', st.screen !== 'title');

    // Top stats
    this.hudFlorins.textContent = `${st.florins} Fl`;
    this.hudFlorins.className = `stat-val ${st.florins < 90 ? 'low' : ''}`;
    this.hudPrestige.textContent = `${st.prestige}/${st.targetPrestige}`;
    this.hudPrestige.className = `stat-val ${st.prestige >= st.targetPrestige ? 'good' : ''}`;
    this.hudScholarship.textContent = `${st.scholarship}`;
    this.hudQuarter.textContent = `${Math.min(st.quarter, st.maxQuarters)}/${st.maxQuarters}`;

    // Loan button
    if (st.loan.active) {
      this.btnLoan.className = 'btn btn-danger pulse-badge';
      this.btnLoan.textContent = `Loan: ${st.loan.repaymentAmount} Fl (${st.loan.quartersLeft}q)`;
    } else {
      this.btnLoan.className = 'btn';
      this.btnLoan.textContent = 'Bank Loan';
    }

    // Commissions button badge
    const ready: CommissionDef | null = this.sim.getReadyCommission();
    if (ready) {
      this.btnCommissions.className = 'btn btn-gold pulse-badge';
      this.btnCommissions.textContent = 'Solve Blueprint!';
    } else {
      this.btnCommissions.className = 'btn btn-gold';
      this.btnCommissions.textContent = 'Commissions';
    }

    // Objective strip
    const activeDef = this.sim.getActiveCommissionDef();
    const activeSt = st.commissions[activeDef.id];
    if (ready) {
      this.objectiveStrip.innerHTML = `<span><strong>${ready.title}</strong> is ready — open <strong>Solve Blueprint!</strong> or click the central plinth!</span>`;
    } else {
      this.objectiveStrip.innerHTML = `<span>Active: <strong>${activeDef.title}</strong> (${activeSt.progress}%) · Goal: <strong>Grand Cupola</strong> &amp; <strong>100 Prestige</strong></span>`;
    }

    this.renderWorkshopDrawer(st);
    this.renderQuickDock(st);
    this.renderEndgame(st);

    if (!this.modalCommissions.classList.contains('hidden')) {
      this.renderCommissionsList();
    }
  }
}
