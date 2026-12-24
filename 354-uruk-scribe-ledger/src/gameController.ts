import EventEmitter from 'eventemitter3';
import { ARBITRATION_CASES, SEASONS } from './data';
import type {
  ArbitrationCase,
  CommodityId,
  GameStateSnapshot,
  LedgerRow,
  PlayPhase,
  RationingState,
  Reserves,
} from './types';

export interface ToastPayload {
  message: string;
  tone: 'good' | 'warn' | 'bad' | 'info';
}

export interface ControllerEvents {
  stateChanged: (state: GameStateSnapshot) => void;
  toast: (payload: ToastPayload) => void;
  stylusPress: (rowIndex: number, progress: number) => void;
  sealStamp: (isDecree: boolean) => void;
  tabletSwap: () => void;
  sfx: (key: 'stylus' | 'stamp' | 'bell' | 'success' | 'buzz' | 'clear' | 'decree') => void;
}

function makeEmptyRows(): LedgerRow[] {
  return [
    { commodity: null, tens: 0, fives: 0, ones: 0 },
    { commodity: null, tens: 0, fives: 0, ones: 0 },
    { commodity: null, tens: 0, fives: 0, ones: 0 },
  ];
}

export class GameController extends EventEmitter<ControllerEvents> {
  private state: GameStateSnapshot;
  private arbitrationPoolIndex = 0;

  constructor() {
    super();
    this.state = this.createInitialState();
  }

  private createInitialState(): GameStateSnapshot {
    const reserves: Reserves = { barley: 80, wool: 35, silver: 20 };
    return {
      screen: 'title',
      phase: 'evolution',
      score: 0,
      lives: 5,
      victory: false,
      endReason: '',
      seasonIndex: 0,
      seasonNumber: 1,
      caravanIndex: 0,
      caravansInSeason: SEASONS[0].caravans.length,
      era: 1,
      reserves,
      reputation: 70,
      templeProgress: 10,
      decreeUnlocked: false,
      decreeStamped: false,
      activeRowIndex: 0,
      rows: makeEmptyRows(),
      caravanTimeRemaining: SEASONS[0].caravans[0].baseTimeSec,
      caravanTimeTotal: SEASONS[0].caravans[0].baseTimeSec,
      currentManifest: null,
      arbitration: null,
      rationing: null,
      stats: {
        manifestsPerfect: 0,
        manifestsTotal: 0,
        disputesWon: 0,
        disputesTotal: 0,
        decreesCarved: 0,
      },
      paused: false,
      player: {
        season: 1,
        era: 1,
        reputation: 70,
        templeProgress: 10,
        reserves: { ...reserves },
      },
    };
  }

  public getState(): GameStateSnapshot {
    return this.state;
  }

  public startNewGame(): void {
    this.arbitrationPoolIndex = 0;
    this.state = this.createInitialState();
    this.state.screen = 'playing';
    this.beginSeason(0);
    this.emit('sfx', 'bell');
  }

  public pause(): void {
    this.state.paused = true;
    this.syncAndEmit();
  }

  public resume(): void {
    this.state.paused = false;
    this.syncAndEmit();
  }

  public sim(seconds: number): void {
    if (this.state.screen !== 'playing' || this.state.paused) return;
    const step = 0.05;
    let remaining = Math.max(0, seconds);
    while (remaining > 0.0001) {
      const dt = Math.min(step, remaining);
      this.tick(dt);
      remaining -= dt;
      if (this.state.screen !== 'playing') break;
    }
  }

  public tick(dt: number): void {
    if (this.state.screen !== 'playing' || this.state.paused) return;

    if (this.state.phase === 'ledger' && this.state.currentManifest) {
      this.state.caravanTimeRemaining = Math.max(0, this.state.caravanTimeRemaining - dt);
      if (this.state.caravanTimeRemaining <= 0) {
        this.handleCaravanTimeout();
      } else {
        this.syncAndEmit();
      }
    } else if (this.state.phase === 'arbitration' && this.state.arbitration) {
      this.state.arbitration.timeRemainingSec = Math.max(0, this.state.arbitration.timeRemainingSec - dt);
      if (this.state.arbitration.timeRemainingSec <= 0) {
        this.resolveArbitrationTimeout();
      } else {
        this.syncAndEmit();
      }
    }
  }

  public acknowledgeEvolution(): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'evolution') return;
    const season = SEASONS[this.state.seasonIndex];
    if (season.isDrought && season.rationingChallenge && !this.state.decreeUnlocked) {
      this.openRationingPhase();
    } else {
      this.loadCaravan(0);
    }
  }

  public selectRow(rowIndex: number): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'ledger') return;
    if (rowIndex < 0 || rowIndex >= this.state.rows.length) return;
    this.state.activeRowIndex = rowIndex;
    this.emit('sfx', 'stylus');
    this.syncAndEmit();
  }

  public stampCommodity(commodity: CommodityId): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'ledger') return;

    // If active row already has a DIFFERENT commodity and has wedges, auto-advance to first empty row if available
    const current = this.state.rows[this.state.activeRowIndex];
    if (current.commodity && current.commodity !== commodity && (current.tens + current.fives + current.ones) > 0) {
      const emptyIdx = this.state.rows.findIndex((r) => r.commodity === null);
      if (emptyIdx !== -1) {
        this.state.activeRowIndex = emptyIdx;
      }
    }

    const row = this.state.rows[this.state.activeRowIndex];
    row.commodity = commodity;
    this.emit('sfx', 'stylus');
    this.emit('stylusPress', this.state.activeRowIndex, 0.08);
    this.syncAndEmit();
  }

  public stampWedge(value: 10 | 5 | 1): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'ledger') return;
    const row = this.state.rows[this.state.activeRowIndex];
    const totalWedges = row.tens + row.fives + row.ones;
    if (totalWedges >= 12) {
      this.emit('toast', { message: 'Row full—smooth clay or switch rows.', tone: 'warn' });
      return;
    }

    if (value === 10) row.tens += 1;
    else if (value === 5) row.fives += 1;
    else row.ones += 1;

    this.emit('sfx', 'stylus');
    this.emit('stylusPress', this.state.activeRowIndex, Math.min(0.92, 0.24 + (totalWedges + 1) * 0.07));
    this.syncAndEmit();
  }

  public clearActiveRow(): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'ledger') return;
    this.state.rows[this.state.activeRowIndex] = { commodity: null, tens: 0, fives: 0, ones: 0 };
    this.emit('sfx', 'clear');
    this.syncAndEmit();
  }

  public stampDecree(): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'ledger') return;
    if (!this.state.decreeUnlocked) {
      this.emit('toast', { message: 'Royal Decree Stamp unlocks during the Season III Drought.', tone: 'info' });
      return;
    }
    this.state.decreeStamped = !this.state.decreeStamped;
    if (this.state.decreeStamped) {
      this.emit('sfx', 'decree');
      this.emit('sealStamp', true);
      this.emit('toast', { message: 'Royal Drought Decree stamped onto the clay!', tone: 'good' });
    } else {
      this.emit('sfx', 'clear');
    }
    this.syncAndEmit();
  }

  public sealAndDispatch(): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'ledger' || !this.state.currentManifest) return;

    const manifest = this.state.currentManifest;
    this.state.stats.manifestsTotal += 1;

    // Aggregate recorded amounts by commodity from the 3 clay rows
    const recorded: Record<CommodityId, number> = { barley: 0, wool: 0, silver: 0 };
    let hasAmbiguousRow = false;
    for (const r of this.state.rows) {
      const sum = r.tens * 10 + r.fives * 5 + r.ones;
      if (r.commodity === null && sum > 0) {
        hasAmbiguousRow = true;
      } else if (r.commodity !== null && sum > 0) {
        recorded[r.commodity] += sum;
      }
    }

    // Expected amounts from manifest
    const expected: Record<CommodityId, number> = { barley: 0, wool: 0, silver: 0 };
    for (const item of manifest.items) {
      expected[item.commodity] += item.amount;
    }

    const countsMatch =
      !hasAmbiguousRow &&
      recorded.barley === expected.barley &&
      recorded.wool === expected.wool &&
      recorded.silver === expected.silver;

    const decreeOk = !manifest.requiresDecree || this.state.decreeStamped;
    const isPerfect = countsMatch && decreeOk;

    this.emit('sealStamp', false);

    if (isPerfect) {
      this.state.stats.manifestsPerfect += 1;
      const timeBonus = Math.round(this.state.caravanTimeRemaining * 4);
      this.state.score += 150 + timeBonus;
      this.state.reserves.barley += manifest.taxReward.barley;
      this.state.reserves.wool += manifest.taxReward.wool;
      this.state.reserves.silver += manifest.taxReward.silver;
      this.state.templeProgress = Math.min(100, this.state.templeProgress + manifest.taxReward.temple);
      this.state.reputation = Math.min(100, this.state.reputation + 5);
      this.emit('sfx', 'success');
      this.emit('toast', {
        message: `Sealed accurately! +${150 + timeBonus} pts · Temple +${manifest.taxReward.temple}%`,
        tone: 'good',
      });

      if (manifest.triggersDispute) {
        this.openArbitration(manifest.caravanName, manifest.merchantName);
        return;
      }
    } else {
      // Shortfall or missing decree
      const reason = !decreeOk
        ? 'Missing Royal Decree Stamp!'
        : hasAmbiguousRow
        ? 'Ambiguous tally (missing commodity sign)!'
        : 'Tally mismatch caused a tax shortfall!';
      this.state.reputation = Math.max(0, this.state.reputation - 18);
      this.state.reserves.barley = Math.max(0, this.state.reserves.barley - 10);
      this.state.score = Math.max(0, this.state.score - 40);
      this.emit('sfx', 'buzz');
      this.emit('toast', { message: `${reason} Reputation -18`, tone: 'bad' });

      if (this.checkDefeat()) return;

      // Trigger merchant dispute arbitration on mismatch or flagged manifest
      if (manifest.triggersDispute || this.state.seasonNumber >= 2) {
        this.openArbitration(manifest.caravanName, manifest.merchantName);
        return;
      }
    }

    this.advanceAfterCaravan();
  }

  public submitArbitrationVerdict(choice: CommodityId | 'none'): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'arbitration' || !this.state.arbitration) return;
    const arb = this.state.arbitration;
    this.state.stats.disputesTotal += 1;

    if (choice === arb.discrepancy) {
      this.state.stats.disputesWon += 1;
      const bonus = 120 + Math.round(arb.timeRemainingSec * 5);
      this.state.score += bonus;
      this.state.reputation = Math.min(100, this.state.reputation + 14);
      this.state.templeProgress = Math.min(100, this.state.templeProgress + 5);
      this.emit('sfx', 'success');
      this.emit('toast', {
        message: `Dispute resolved! Merchant Reputation +14 · +${bonus} pts`,
        tone: 'good',
      });
    } else {
      this.state.reputation = Math.max(0, this.state.reputation - 16);
      this.state.reserves.silver = Math.max(0, this.state.reserves.silver - 4);
      this.emit('sfx', 'buzz');
      this.emit('toast', {
        message:
          arb.discrepancy === 'none'
            ? 'Wrong call—the merchant’s ledger was actually accurate! Rep -16'
            : `Missed shortfall in ${arb.discrepancy.toUpperCase()}! Rep -16`,
        tone: 'bad',
      });
      if (this.checkDefeat()) return;
    }

    this.state.arbitration = null;
    this.advanceAfterCaravan();
  }

  public adjustRation(delta: number): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'rationing' || !this.state.rationing) return;
    const next = Math.max(1, Math.min(6, this.state.rationing.rationPerHousehold + delta));
    this.state.rationing.rationPerHousehold = next;
    this.emit('sfx', 'stylus');
    this.syncAndEmit();
  }

  public carveDroughtDecree(): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'rationing' || !this.state.rationing) return;
    const rat = this.state.rationing;
    const totalNeeded = rat.rationPerHousehold * rat.households * rat.daysRemaining;

    if (totalNeeded > rat.barleyAvailable) {
      this.emit('sfx', 'buzz');
      this.emit('toast', {
        message: `Granary shortfall! ${totalNeeded} barley needed exceeds ${rat.barleyAvailable} in reserve. Lower rations!`,
        tone: 'bad',
      });
      return;
    }

    if (rat.rationPerHousehold < rat.minSafeRation) {
      this.emit('sfx', 'buzz');
      this.emit('toast', {
        message: 'Too meager! Households will starve at 1 ration/day. Raise daily rations.',
        tone: 'warn',
      });
      return;
    }

    // Balanced decree! Deduct emergency rations, unlock Royal Decree Stamp, reward player
    this.state.reserves.barley = Math.max(10, this.state.reserves.barley - totalNeeded);
    this.state.decreeUnlocked = true;
    this.state.stats.decreesCarved += 1;
    this.state.score += 200;
    this.state.reputation = Math.min(100, this.state.reputation + 10);
    this.state.templeProgress = Math.min(100, this.state.templeProgress + 8);
    this.state.rationing = null;

    this.emit('sfx', 'decree');
    this.emit('sealStamp', true);
    this.emit('toast', {
      message: 'Drought Decree carved! Royal Stamp unlocked for Season III–IV tablets.',
      tone: 'good',
    });

    this.loadCaravan(0);
  }

  public continueNextSeason(): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'season_end') return;
    const nextIdx = this.state.seasonIndex + 1;
    if (nextIdx >= SEASONS.length) {
      this.triggerEndGame(true, 'Uruk’s Great Ziggurat stands complete, funded by your flawless cuneiform ledgers!');
      return;
    }
    this.beginSeason(nextIdx);
  }

  private beginSeason(seasonIndex: number): void {
    const season = SEASONS[seasonIndex];
    this.state.seasonIndex = seasonIndex;
    this.state.seasonNumber = season.season;
    this.state.era = season.era;
    this.state.caravanIndex = 0;
    this.state.caravansInSeason = season.caravans.length;
    this.state.rows = makeEmptyRows();
    this.state.decreeStamped = false;
    this.state.activeRowIndex = 0;
    this.state.currentManifest = null;

    if (seasonIndex === 0) {
      // Immediately playable on first click: jump straight into Caravan 1 ledger
      this.loadCaravan(0);
      this.emit('toast', {
        message: 'Era I Pictographs: Stamp Barley & Wool wedges, then Seal!',
        tone: 'info',
      });
    } else {
      this.state.phase = 'evolution';
      this.syncAndEmit();
    }
  }

  private openRationingPhase(): void {
    const season = SEASONS[this.state.seasonIndex];
    const cfg = season.rationingChallenge!;
    // Ensure granary has a realistic drought reserve that makes 2..3 rations solvable
    const minNeededForTwo = cfg.households * cfg.daysRemaining * cfg.minSafeRation;
    const capForThree = cfg.households * cfg.daysRemaining * cfg.maxSafeRation + 18;
    const barleyAvailable = Math.max(minNeededForTwo + 16, Math.min(this.state.reserves.barley, capForThree));
    this.state.reserves.barley = barleyAvailable;

    const rationing: RationingState = {
      households: cfg.households,
      daysRemaining: cfg.daysRemaining,
      barleyAvailable,
      rationPerHousehold: 4, // Starts too high so player actively balances it!
      minSafeRation: cfg.minSafeRation,
      maxSafeRation: cfg.maxSafeRation,
      narrative: cfg.narrative,
      decreeCarved: false,
    };
    this.state.rationing = rationing;
    this.state.phase = 'rationing';
    this.emit('sfx', 'bell');
    this.syncAndEmit();
  }

  private loadCaravan(caravanIdx: number): void {
    const season = SEASONS[this.state.seasonIndex];
    const manifest = season.caravans[caravanIdx];
    // High reputation grants merchants punctuality bonus time
    const repBonusSec = this.state.reputation >= 80 ? 8 : this.state.reputation >= 60 ? 4 : 0;
    const totalTime = manifest.baseTimeSec + repBonusSec;

    this.state.caravanIndex = caravanIdx;
    this.state.currentManifest = manifest;
    this.state.caravanTimeTotal = totalTime;
    this.state.caravanTimeRemaining = totalTime;
    this.state.rows = makeEmptyRows();
    this.state.activeRowIndex = 0;
    this.state.decreeStamped = false;
    this.state.phase = 'ledger';

    this.emit('sfx', 'bell');
    this.emit('tabletSwap');
    this.syncAndEmit();
  }

  private handleCaravanTimeout(): void {
    this.state.stats.manifestsTotal += 1;
    this.state.reputation = Math.max(0, this.state.reputation - 20);
    this.state.reserves.barley = Math.max(0, this.state.reserves.barley - 12);
    this.emit('sfx', 'buzz');
    this.emit('toast', { message: 'Caravan departed before the tablet was sealed! Reputation -20', tone: 'bad' });

    if (this.checkDefeat()) return;
    this.advanceAfterCaravan();
  }

  private openArbitration(caravanName: string, merchantName: string): void {
    const template = ARBITRATION_CASES[this.arbitrationPoolIndex % ARBITRATION_CASES.length];
    this.arbitrationPoolIndex += 1;
    const arb: ArbitrationCase = {
      ...template,
      caravanName: caravanName || template.caravanName,
      merchantName: merchantName || template.merchantName,
      warehouseTokens: { ...template.warehouseTokens },
      merchantClaim: { ...template.merchantClaim },
      timeRemainingSec: template.timeLimitSec,
    };
    this.state.arbitration = arb;
    this.state.phase = 'arbitration';
    this.emit('sfx', 'bell');
    this.syncAndEmit();
  }

  private resolveArbitrationTimeout(): void {
    this.state.stats.disputesTotal += 1;
    this.state.reputation = Math.max(0, this.state.reputation - 16);
    this.state.arbitration = null;
    this.emit('sfx', 'buzz');
    this.emit('toast', { message: 'Arbitration timer expired! Merchant walked out. Rep -16', tone: 'bad' });
    if (this.checkDefeat()) return;
    this.advanceAfterCaravan();
  }

  private advanceAfterCaravan(): void {
    const season = SEASONS[this.state.seasonIndex];
    const nextCaravan = this.state.caravanIndex + 1;
    if (nextCaravan < season.caravans.length) {
      this.loadCaravan(nextCaravan);
    } else {
      // End of season!
      if (this.state.seasonIndex === SEASONS.length - 1) {
        // Final season complete!
        this.state.templeProgress = Math.max(this.state.templeProgress, 100);
        this.triggerEndGame(true, 'Uruk’s Great Ziggurat stands complete, funded by your master cuneiform ledgers!');
      } else {
        this.state.phase = 'season_end';
        this.state.currentManifest = null;
        this.emit('sfx', 'success');
        this.syncAndEmit();
      }
    }
  }

  private checkDefeat(): boolean {
    if (this.state.reputation <= 0) {
      this.triggerEndGame(false, 'Merchant trust collapsed after repeated tax shortfalls, stalling temple construction.');
      return true;
    }
    if (this.state.reserves.barley <= 0) {
      this.triggerEndGame(false, 'The temple barley granary ran dry before harvest could arrive.');
      return true;
    }
    return false;
  }

  private triggerEndGame(victory: boolean, reason: string): void {
    this.state.screen = 'gameover';
    this.state.victory = victory;
    this.state.endReason = reason;
    this.state.currentManifest = null;
    this.state.arbitration = null;
    this.state.rationing = null;
    this.emit('sfx', victory ? 'decree' : 'buzz');
    this.syncAndEmit();
  }

  private syncAndEmit(): void {
    this.state.lives = this.state.screen === 'gameover' && !this.state.victory
      ? 0
      : Math.max(1, Math.ceil(this.state.reputation / 20));
    this.state.player = {
      season: this.state.seasonNumber,
      era: this.state.era,
      reputation: this.state.reputation,
      templeProgress: this.state.templeProgress,
      reserves: { ...this.state.reserves },
    };
    this.emit('stateChanged', this.state);
  }
}
