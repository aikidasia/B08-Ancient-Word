import EventEmitter from 'eventemitter3';
import { COMMISSIONS, RENOWNED_SCHOLARS, WORKSHOP_ORDER, createInitialWorkshops } from './data';
import { CommissionDef, GameState, WorkshopId } from './types';

export interface SimEvents {
  change: (state: GameState) => void;
  toast: (msg: string) => void;
  floatText: (payload: { target: WorkshopId | 'plinth'; text: string; color: string }) => void;
  sfx: (name: 'coin' | 'parchment' | 'chisel' | 'snap' | 'fanfare' | 'warning' | 'bell') => void;
  eventModal: () => void;
  plinthUpgrade: (stage: number) => void;
  workshopSelect: (id: WorkshopId) => void;
}

export class GameSimulation extends EventEmitter<SimEvents> {
  public state: GameState;

  constructor() {
    super();
    this.state = this.createFreshState('title');
  }

  private createFreshState(screen: GameState['screen']): GameState {
    const commissions: GameState['commissions'] = {};
    for (const c of COMMISSIONS) {
      commissions[c.id] = {
        id: c.id,
        progress: c.id === 'loggia' ? 35 : 0,
        completed: false,
      };
    }

    return {
      screen,
      outcome: 'none',
      quarter: 1,
      maxQuarters: 12,
      florins: 420,
      prestige: 15,
      targetPrestige: 100,
      scholarship: 12,
      selectedWorkshop: null,
      activeCommissionId: 'loggia',
      workshops: createInitialWorkshops(),
      commissions,
      loan: {
        active: false,
        principal: 200,
        repaymentAmount: 260,
        quartersLeft: 0,
      },
      pendingEvent: null,
      scholarsAttracted: [],
      wageMilestonesTriggered: [],
      plinthStage: 0,
      score: 15,
      lives: 1,
      player: { x: 0, y: 0 },
    };
  }

  public startNewGame(): void {
    this.state = this.createFreshState('playing');
    this.emit('sfx', 'bell');
    this.emit('plinthUpgrade', 0);
    this.emit('change', this.state);
  }

  public selectWorkshop(id: WorkshopId | null): void {
    this.state.selectedWorkshop = id;
    if (id) {
      this.emit('sfx', 'parchment');
      this.emit('workshopSelect', id);
    }
    this.emit('change', this.state);
  }

  public setActiveCommission(id: string): void {
    const def = COMMISSIONS.find((c) => c.id === id);
    if (!def || this.state.commissions[id]?.completed) return;
    if (this.state.scholarship < def.requiredScholarship) {
      this.emit('toast', `Requires ${def.requiredScholarship} Humanist Scholarship first.`);
      return;
    }
    this.state.activeCommissionId = id;
    this.emit('sfx', 'parchment');
    this.emit('toast', `Active commission: ${def.title}`);
    this.emit('change', this.state);
  }

  public getWorkshopQuarterCost(id: WorkshopId): number {
    const ws = this.state.workshops[id];
    return ws.baseCost + (ws.level - 1) * 20 + ws.scholar.stipend;
  }

  public toggleWorkshopFunding(id: WorkshopId): void {
    if (this.state.screen !== 'playing') return;
    const ws = this.state.workshops[id];
    if (ws.poachedQuarters > 0) {
      this.emit('toast', `${ws.name} is under House Ferranti's contract for ${ws.poachedQuarters} more quarter(s).`);
      return;
    }
    ws.funded = !ws.funded;
    this.emit('sfx', 'parchment');
    this.emit('change', this.state);
  }

  public boostWorkshop(id: WorkshopId): void {
    if (this.state.screen !== 'playing') return;
    const ws = this.state.workshops[id];
    if (ws.poachedQuarters > 0) {
      this.emit('toast', `${ws.name} is currently poached by House Ferranti.`);
      return;
    }
    const cost = 50;
    if (this.state.florins < cost) {
      this.emit('toast', 'Not enough Florins! Consider an Emergency Loan.');
      this.emit('sfx', 'warning');
      return;
    }

    this.state.florins -= cost;
    const activeDef = this.getActiveCommissionDef();
    const activeState = this.state.commissions[activeDef.id];
    const matches = activeDef.primaryWorkshops.includes(id);
    const gain = matches ? 28 + ws.level * 6 : 14 + ws.level * 4;

    if (!activeState.completed) {
      activeState.progress = Math.min(100, activeState.progress + gain);
    }

    if (id === 'translation' || id === 'anatomy') {
      const schGain = 4 + ws.level;
      this.state.scholarship += schGain;
      this.emit('floatText', { target: id, text: `+${gain}% · +${schGain} Sch`, color: '#2b5e4e' });
    } else if (id === 'sculpture') {
      const presGain = 3 + ws.level;
      this.state.prestige += presGain;
      this.emit('floatText', { target: id, text: `+${gain}% · +${presGain} Prs`, color: '#8f3a1b' });
    } else {
      this.emit('floatText', { target: id, text: `+${gain}% Progress`, color: '#8f3a1b' });
    }

    this.emit('sfx', 'chisel');
    this.syncScore();
    if (activeState.progress >= 100 && !activeState.completed) {
      this.emit('toast', `${activeDef.title} blueprint is ready to solve!`);
    }
    this.emit('change', this.state);
  }

  public upgradeWorkshop(id: WorkshopId): void {
    if (this.state.screen !== 'playing') return;
    const ws = this.state.workshops[id];
    if (ws.level >= 3) {
      this.emit('toast', `${ws.name} is already at Master Level 3.`);
      return;
    }
    const cost = ws.upgradeCosts[ws.level - 1];
    if (this.state.florins < cost) {
      this.emit('toast', `Need ${cost} Florins to upgrade ${ws.name}.`);
      this.emit('sfx', 'warning');
      return;
    }
    this.state.florins -= cost;
    ws.level += 1;
    ws.funded = true;
    this.state.prestige += 4;
    this.emit('sfx', 'coin');
    this.emit('floatText', { target: id, text: `Lv.${ws.level}! +4 Prestige`, color: '#b87414' });
    this.emit('toast', `${ws.name} expanded to Level ${ws.level}!`);
    this.syncScore();
    this.emit('change', this.state);
  }

  public getActiveCommissionDef(): CommissionDef {
    return COMMISSIONS.find((c) => c.id === this.state.activeCommissionId) || COMMISSIONS[0];
  }

  public getReadyCommission(): CommissionDef | null {
    for (const def of COMMISSIONS) {
      const st = this.state.commissions[def.id];
      if (!st.completed && st.progress >= 100 && this.state.scholarship >= def.requiredScholarship) {
        return def;
      }
    }
    return null;
  }

  public completeCommission(commissionId: string): void {
    const def = COMMISSIONS.find((c) => c.id === commissionId);
    const st = this.state.commissions[commissionId];
    if (!def || !st || st.completed) return;

    st.progress = 100;
    st.completed = true;

    this.state.florins += def.rewardFlorins;
    this.state.prestige += def.rewardPrestige;
    this.state.scholarship += def.rewardScholarship;
    this.state.plinthStage = Math.max(this.state.plinthStage, def.plinthStage);

    const renowned = RENOWNED_SCHOLARS[def.attractedScholarId];
    if (renowned && !this.state.scholarsAttracted.includes(renowned.id)) {
      this.state.scholarsAttracted.push(renowned.id);
      this.state.workshops[renowned.specialty].scholar = { ...renowned };
      this.emit('toast', `${renowned.name} (${renowned.origin}) joined your ${this.state.workshops[renowned.specialty].name} workshop!`);
    }

    // Select next uncompleted commission automatically
    const nextDef = COMMISSIONS.find((c) => !this.state.commissions[c.id].completed);
    if (nextDef) {
      this.state.activeCommissionId = nextDef.id;
    }

    this.emit('sfx', 'fanfare');
    this.emit('plinthUpgrade', this.state.plinthStage);
    this.emit('floatText', {
      target: 'plinth',
      text: `+${def.rewardFlorins} Fl · +${def.rewardPrestige} Prestige`,
      color: '#a3640a',
    });

    this.syncScore();
    this.checkWinOrLoss();
    this.emit('change', this.state);
  }

  public takeEmergencyLoan(): void {
    if (this.state.screen !== 'playing' || this.state.loan.active) return;
    this.state.loan = {
      active: true,
      principal: 200,
      repaymentAmount: 260,
      quartersLeft: 3,
    };
    this.state.florins += 200;
    this.emit('sfx', 'coin');
    this.emit('toast', 'Emergency Loan accepted: +200 Florins (repay 260 Fl within 3 quarters).');
    this.emit('floatText', { target: 'plinth', text: '+200 Fl Loan', color: '#8f2424' });
    this.emit('change', this.state);
  }

  public repayLoan(): void {
    if (!this.state.loan.active) return;
    if (this.state.florins < this.state.loan.repaymentAmount) {
      this.emit('toast', `Need ${this.state.loan.repaymentAmount} Florins to repay the syndicate.`);
      this.emit('sfx', 'warning');
      return;
    }
    this.state.florins -= this.state.loan.repaymentAmount;
    this.state.loan.active = false;
    this.state.loan.quartersLeft = 0;
    this.state.prestige += 5;
    this.emit('sfx', 'coin');
    this.emit('toast', 'Emergency loan repaid in full! +5 Civic Prestige.');
    this.syncScore();
    this.emit('change', this.state);
  }

  public resolveRivalBid(choice: 'counter' | 'prestige' | 'concede'): void {
    const ev = this.state.pendingEvent;
    if (!ev || ev.type !== 'rival_bid') return;
    const ws = this.state.workshops[ev.workshopId];

    if (choice === 'counter') {
      if (this.state.florins < ev.counterCost) {
        this.emit('toast', 'Not enough Florins to counter-bid!');
        return;
      }
      this.state.florins -= ev.counterCost;
      this.state.prestige += 8;
      this.emit('sfx', 'coin');
      this.emit('toast', `Counter-bid succeeded! Kept ${ws.name} (+8 Prestige).`);
    } else if (choice === 'prestige') {
      if (this.state.prestige < ev.prestigeCost) {
        this.emit('toast', 'Not enough Civic Prestige to sway the guild!');
        return;
      }
      this.state.prestige -= ev.prestigeCost;
      this.emit('sfx', 'parchment');
      this.emit('toast', `Guild council upheld your contract for ${ws.name}.`);
    } else {
      ws.poachedQuarters = 2;
      ws.funded = false;
      this.emit('sfx', 'warning');
      this.emit('toast', `House Ferranti poached ${ws.name} for 2 quarters!`);
    }

    this.state.pendingEvent = null;
    this.syncScore();
    this.emit('change', this.state);
  }

  public resolveWageDemand(grant: boolean): void {
    const ev = this.state.pendingEvent;
    if (!ev || ev.type !== 'wage_demand') return;
    const ws = this.state.workshops[ev.workshopId];

    if (grant) {
      ws.scholar.stipend += ev.raiseAmount;
      this.state.prestige += 4;
      this.emit('sfx', 'coin');
      this.emit('toast', `Granted ${ev.scholarName} +${ev.raiseAmount} Fl/qtr stipend (+4 Prestige).`);
    } else {
      ws.scholar.bonusProgress = Math.max(12, Math.floor(ws.scholar.bonusProgress * 0.72));
      ws.funded = false;
      this.emit('sfx', 'warning');
      this.emit('toast', `${ev.scholarName} scaled back work in ${ws.name}.`);
    }

    this.state.pendingEvent = null;
    this.syncScore();
    this.emit('change', this.state);
  }

  public advanceQuarter(): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.pendingEvent) {
      this.emit('eventModal');
      return;
    }

    // 1. Banking house income
    const bankIncome = Math.round(95 + this.state.prestige * 0.9);
    let totalExpenses = 0;
    let scholarshipGained = 0;
    let prestigeGained = 0;

    const activeDef = this.getActiveCommissionDef();
    const activeComm = this.state.commissions[activeDef.id];
    let progressGain = 0;

    for (const id of WORKSHOP_ORDER) {
      const ws = this.state.workshops[id];
      if (ws.poachedQuarters > 0) {
        ws.poachedQuarters -= 1;
        continue;
      }
      if (!ws.funded) continue;

      const cost = this.getWorkshopQuarterCost(id);
      totalExpenses += cost;

      const levelMult = 1 + (ws.level - 1) * 0.45;
      const wsSch = Math.round(ws.scholar.bonusScholarship * levelMult);
      const wsPres = Math.round(ws.scholar.bonusPrestige * levelMult);
      scholarshipGained += wsSch;
      prestigeGained += wsPres;

      const matches = activeDef.primaryWorkshops.includes(id);
      const wsProg = Math.round(ws.scholar.bonusProgress * levelMult * (matches ? 1.15 : 0.35));
      progressGain += wsProg;

      this.emit('floatText', {
        target: id,
        text: `-${cost} Fl · +${wsProg}%`,
        color: '#5a3818',
      });
    }

    const netFlorins = bankIncome - totalExpenses;
    this.state.florins += netFlorins;
    this.state.scholarship += scholarshipGained;
    this.state.prestige += prestigeGained;

    if (!activeComm.completed && progressGain > 0) {
      activeComm.progress = Math.min(100, activeComm.progress + progressGain);
    }

    this.state.quarter += 1;
    this.emit('sfx', 'bell');

    // 2. Loan countdown
    if (this.state.loan.active) {
      this.state.loan.quartersLeft -= 1;
      if (this.state.loan.quartersLeft <= 0) {
        if (this.state.florins >= this.state.loan.repaymentAmount) {
          this.state.florins -= this.state.loan.repaymentAmount;
          this.state.loan.active = false;
          this.emit('toast', `Emergency loan auto-repaid (-${this.state.loan.repaymentAmount} Fl).`);
        } else {
          this.state.screen = 'gameover';
          this.state.outcome = 'foreclosure';
          this.state.lives = 0;
          this.emit('sfx', 'warning');
          this.syncScore();
          this.emit('change', this.state);
          return;
        }
      }
    }

    // 3. Check bankruptcy or win/time expiry
    this.syncScore();
    if (this.checkWinOrLoss()) {
      this.emit('change', this.state);
      return;
    }

    // 4. Trigger Wage Demands or House Ferranti Buyout
    const wageMilestones = [35, 65, 90];
    let triggered = false;
    for (const m of wageMilestones) {
      if (this.state.prestige >= m && !this.state.wageMilestonesTriggered.includes(m)) {
        this.state.wageMilestonesTriggered.push(m);
        const fundedIds = WORKSHOP_ORDER.filter((id) => this.state.workshops[id].funded);
        const targetId = fundedIds[0] || 'architecture';
        const ws = this.state.workshops[targetId];
        this.state.pendingEvent = {
          type: 'wage_demand',
          workshopId: targetId,
          scholarName: ws.scholar.name,
          raiseAmount: 15 + Math.floor(m / 6),
        };
        this.emit('sfx', 'warning');
        this.emit('eventModal');
        triggered = true;
        break;
      }
    }

    if (!triggered && this.state.quarter >= 3 && this.state.quarter % 2 === 1) {
      const candidates = WORKSHOP_ORDER.filter((id) => this.state.workshops[id].poachedQuarters === 0);
      if (candidates.length > 0) {
        const pick = candidates[(this.state.quarter + this.state.prestige) % candidates.length];
        this.state.pendingEvent = {
          type: 'rival_bid',
          workshopId: pick,
          counterCost: 85 + this.state.workshops[pick].level * 20,
          prestigeCost: 12,
        };
        this.emit('sfx', 'warning');
        this.emit('eventModal');
      }
    }

    this.emit(
      'toast',
      `Quarter ${this.state.quarter}: Bank +${bankIncome} Fl, Workshops -${totalExpenses} Fl (${netFlorins >= 0 ? '+' : ''}${netFlorins} Fl).`
    );

    if (activeComm.progress >= 100 && !activeComm.completed) {
      this.emit('toast', `Blueprint ready: ${activeDef.title}! Click Commissions to solve.`);
    }

    this.emit('change', this.state);
  }

  private checkWinOrLoss(): boolean {
    const cupolaDone = this.state.commissions.cupola?.completed;
    if (cupolaDone && this.state.prestige >= this.state.targetPrestige) {
      this.state.screen = 'gameover';
      this.state.outcome = 'victory';
      this.emit('sfx', 'fanfare');
      return true;
    }

    if (this.state.florins < 0) {
      this.state.screen = 'gameover';
      this.state.outcome = 'bankruptcy';
      this.state.lives = 0;
      this.emit('sfx', 'warning');
      return true;
    }

    if (this.state.quarter > this.state.maxQuarters) {
      this.state.screen = 'gameover';
      this.state.outcome = cupolaDone && this.state.prestige >= 85 ? 'victory' : 'expired';
      if (this.state.outcome !== 'victory') {
        this.state.lives = 0;
        this.emit('sfx', 'warning');
      }
      return true;
    }

    return false;
  }

  private syncScore(): void {
    const completedCount = Object.values(this.state.commissions).filter((c) => c.completed).length;
    this.state.score = this.state.prestige + this.state.scholarship + completedCount * 50;
  }
}
