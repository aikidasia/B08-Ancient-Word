import EventEmitter from 'eventemitter3';
import { APPRENTICE_NAMES, GOOD_ORDER, GOODS, PORTS, QUALITY_NOTES, SEASON_EVENTS } from './data';
import {
  ActiveVoyage,
  ApprenticeBatch,
  FleetSize,
  GameScreen,
  GoodType,
  LedgerEntry,
  PaymentMethod,
  PortContract,
  PortId,
  SimPhase,
  SimSnapshot,
} from './types';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface VoyageQuote {
  charterCost: number;
  bullionSurcharge: number;
  billFee: number;
  insurancePremium: number;
  totalUpfront: number;
  canUseBill: boolean;
  canAffordWithCredit: boolean;
  needsCreditDraw: number;
  cargoBookValue: number;
  effectivePirateRisk: number;
  stormLossPreview: string;
}

export class GuildEconomy extends EventEmitter {
  private rng = mulberry32(1379);
  private nextLedgerId = 1;
  private batchCounter = 1;
  private contractCounter = 1;
  private voyageCounter = 1;

  public screen: GameScreen = 'title';
  public phase: SimPhase = 'planning';
  public season = 1;
  public readonly maxSeasons = 8;
  public readonly targetEquity = 950;
  public readonly targetReputation = 75;

  public cash = 180;
  public creditDebt = 0;
  public reputation = 55;
  public fleetValue = 120;
  public inventory: Record<GoodType, number> = {
    timber: 1,
    amber: 1,
    herring: 1,
    wool: 1,
  };

  public pendingBatches: ApprenticeBatch[] = [];
  public contracts: PortContract[] = [];
  public activeVoyages: ActiveVoyage[] = [];
  public ledger: LedgerEntry[] = [];
  public endReason = '';
  public paused = false;

  constructor() {
    super();
    this.reset(false);
  }

  public reset(startPlaying: boolean): void {
    this.rng = mulberry32(1379 + Math.floor(Math.random() * 1000));
    this.nextLedgerId = 1;
    this.batchCounter = 1;
    this.contractCounter = 1;
    this.voyageCounter = 1;

    this.screen = startPlaying ? 'playing' : 'title';
    this.phase = 'planning';
    this.season = 1;
    this.cash = 180;
    this.creditDebt = 0;
    this.reputation = 55;
    this.fleetValue = 120;
    this.inventory = { timber: 1, amber: 1, herring: 1, wool: 1 };
    this.pendingBatches = [];
    this.contracts = [];
    this.activeVoyages = [];
    this.ledger = [];
    this.endReason = '';
    this.paused = false;

    this.recordLedger(
      'Opening Lübeck Warehouse Capital',
      'Silver Coin & Fleet',
      'Merchant Equity',
      this.cash + this.fleetValue + this.getInventoryValue()
    );

    this.generateSeasonContent();
    this.emit('change', this.getSnapshot());
  }

  public startGame(): void {
    if (this.screen === 'title') {
      this.screen = 'playing';
      this.emit('change', this.getSnapshot());
    }
  }

  public getCurrentEvent() {
    const idx = Math.min(this.season - 1, SEASON_EVENTS.length - 1);
    return SEASON_EVENTS[idx];
  }

  public getCreditLimit(): number {
    // Credit line expands with Guild Reputation
    return Math.max(80, Math.round(90 + this.reputation * 2.2));
  }

  public getInventoryValue(): number {
    let total = 0;
    for (const g of GOOD_ORDER) {
      total += this.inventory[g] * GOODS[g].baseValue;
    }
    return total;
  }

  public getBillsReceivable(): number {
    let total = 0;
    for (const v of this.activeVoyages) {
      if (!v.resolved && v.payment === 'bill_of_exchange') {
        total += v.grossPayout;
      }
    }
    return total;
  }

  public getNetEquity(): number {
    return Math.round(
      this.cash +
        this.getInventoryValue() +
        this.getBillsReceivable() +
        this.fleetValue -
        this.creditDebt
    );
  }

  public getSnapshot(): SimSnapshot {
    const evt = this.getCurrentEvent();
    const equity = this.getNetEquity();
    const creditLimit = this.getCreditLimit();
    return {
      screen: this.screen,
      phase: this.phase,
      season: this.season,
      maxSeasons: this.maxSeasons,
      cash: Math.round(this.cash),
      creditDebt: Math.round(this.creditDebt),
      creditLimit,
      reputation: Math.round(this.reputation),
      netEquity: equity,
      targetEquity: this.targetEquity,
      targetReputation: this.targetReputation,
      inventoryValue: this.getInventoryValue(),
      billsReceivable: this.getBillsReceivable(),
      fleetValue: this.fleetValue,
      devaluationActive: evt.isDevaluation,
      currentEvent: evt,
      inventory: { ...this.inventory },
      pendingBatches: this.pendingBatches.map((b) => ({ ...b })),
      contracts: this.contracts.map((c) => ({ ...c })),
      activeVoyages: this.activeVoyages.map((v) => ({ ...v })),
      ledger: this.ledger.slice(0, 24),
      endReason: this.endReason,
      score: equity,
      lives: this.phase === 'bankruptcy' ? 0 : Math.max(1, Math.ceil((creditLimit - this.creditDebt) / 60)),
      player: { x: 260, y: 360 },
    };
  }

  private recordLedger(
    description: string,
    debitAccount: string,
    creditAccount: string,
    amount: number,
    isWarning = false
  ): void {
    this.ledger.unshift({
      id: this.nextLedgerId++,
      season: this.season,
      description,
      debitAccount,
      creditAccount,
      amount: Math.round(amount),
      isWarning,
    });
    if (this.ledger.length > 40) {
      this.ledger.length = 40;
    }
  }

  private generateSeasonContent(): void {
    const evt = this.getCurrentEvent();

    // 3 Apprentice batches per season (always at least 1 high quality and 1 flawed)
    this.pendingBatches = [];
    const qualities = [true, false, this.rng() > 0.45];
    // Shuffle qualities deterministically
    for (let i = qualities.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      [qualities[i], qualities[j]] = [qualities[j], qualities[i]];
    }

    for (let i = 0; i < 3; i++) {
      const good = GOOD_ORDER[(this.season + i) % GOOD_ORDER.length];
      const isHighQuality = qualities[i];
      const notes = isHighQuality ? QUALITY_NOTES[good].good : QUALITY_NOTES[good].flawed;
      const note = notes[Math.floor(this.rng() * notes.length)];
      const apprentice = APPRENTICE_NAMES[Math.floor(this.rng() * APPRENTICE_NAMES.length)];
      this.pendingBatches.push({
        id: `batch_${this.batchCounter++}`,
        good,
        apprenticeName: apprentice,
        units: isHighQuality ? (this.rng() > 0.55 ? 2 : 1) : 1,
        isHighQuality,
        inspectionNote: note,
        status: 'pending',
      });
    }

    // 3 Port contracts per season
    const portIds: PortId[] = ['bruges', 'bergen', 'novgorod', 'london'];
    this.contracts = [];
    for (let i = 0; i < 3; i++) {
      const portId = portIds[(this.season + i - 1) % portIds.length];
      const port = PORTS[portId];
      const good = port.preferredGoods[i % port.preferredGoods.length];
      const unitsRequired = this.season >= 4 && i === 0 ? 2 : 1;
      const repBonus = 1 + Math.max(0, this.reputation - 50) * 0.005;
      const grossPayout = Math.round(
        GOODS[good].baseValue * unitsRequired * port.basePayoutMult * (1 + evt.payoutBonus) * repBonus
      );
      this.contracts.push({
        id: `contract_${this.contractCounter++}`,
        portId,
        good,
        unitsRequired,
        grossPayout,
        stormRisk: Math.min(0.75, +(port.stormRisk + evt.stormBonus).toFixed(2)),
        pirateRisk: port.pirateRisk,
        dispatched: false,
      });
    }
  }

  public inspectBatch(batchId: string, decision: 'approve' | 'rework'): void {
    if (this.screen !== 'playing' || this.phase !== 'planning') return;
    const batch = this.pendingBatches.find((b) => b.id === batchId && b.status === 'pending');
    if (!batch) return;

    const goodMeta = GOODS[batch.good];

    if (decision === 'approve') {
      batch.status = 'approved';
      this.inventory[batch.good] += batch.units;
      if (batch.isHighQuality) {
        this.reputation = Math.min(100, this.reputation + 6);
        this.recordLedger(
          `Guild Seal: ${batch.units} ${goodMeta.name}`,
          'Export Inventory',
          'Apprentice Guild Intake',
          batch.units * goodMeta.baseValue
        );
        this.emit('feedback', {
          type: 'good',
          sfx: 'wax_seal',
          worldText: `+6 Rep · ${goodMeta.name} Sealed`,
          toast: `Approved fine ${goodMeta.name} (+${batch.units} stock, +6 Guild Rep).`,
        });
      } else {
        this.reputation = Math.max(0, this.reputation - 9);
        const fine = 15;
        this.spendMarks(fine, 'Guild Quality Fine (Flawed Export)', 'Quality Penalty', true);
        this.emit('feedback', {
          type: 'bad',
          sfx: 'reject_thud',
          worldText: `-9 Rep · Flawed Batch!`,
          toast: `Flawed ${goodMeta.name} slipped past! Foreign buyers fined you 15 Mk (-9 Guild Rep).`,
        });
      }
    } else {
      batch.status = 'reworked';
      const reworkFee = 12;
      this.spendMarks(reworkFee, `Rework ${goodMeta.name} to Guild Standard`, 'Craft Rework Expense', false);
      this.inventory[batch.good] += batch.units;
      if (!batch.isHighQuality) {
        this.reputation = Math.min(100, this.reputation + 7);
        this.emit('feedback', {
          type: 'good',
          sfx: 'quill',
          worldText: `+7 Rep · Standards Enforced`,
          toast: `Caught flawed ${goodMeta.name}! Reworked to Hansa grade (-12 Mk, +7 Guild Rep).`,
        });
      } else {
        this.reputation = Math.max(0, this.reputation - 2);
        this.emit('feedback', {
          type: 'bad',
          sfx: 'reject_thud',
          worldText: `-2 Rep · Already Prime`,
          toast: `${goodMeta.name} was already prime grade; rework cost 12 Mk (-2 Guild Rep).`,
        });
      }
    }

    this.checkBankruptcy();
    this.emit('change', this.getSnapshot());
  }

  public quoteVoyage(
    contractId: string,
    payment: PaymentMethod,
    ships: FleetSize,
    insured: boolean
  ): VoyageQuote | null {
    const contract = this.contracts.find((c) => c.id === contractId);
    if (!contract) return null;

    const evt = this.getCurrentEvent();
    const cargoBookValue = GOODS[contract.good].baseValue * contract.unitsRequired;
    const charterCost = ships === 1 ? 15 : ships === 2 ? 28 : 40;
    const canUseBill = this.reputation >= 40;
    const bullionSurcharge =
      payment === 'bullion' && evt.isDevaluation ? Math.round(cargoBookValue * 0.35) : 0;
    const billFee = payment === 'bill_of_exchange' ? Math.max(5, Math.round(contract.grossPayout * 0.04)) : 0;
    const insuranceRate = this.reputation >= 70 ? 0.11 : 0.14;
    const insurancePremium = insured ? Math.max(8, Math.round(cargoBookValue * insuranceRate)) : 0;
    const totalUpfront = charterCost + bullionSurcharge + billFee + insurancePremium;
    const availableCredit = Math.max(0, this.getCreditLimit() - this.creditDebt);
    const needsCreditDraw = Math.max(0, totalUpfront - this.cash);
    const canAffordWithCredit = needsCreditDraw <= availableCredit;

    let stormLossPreview = 'Catastrophic (100% loss + salvage)';
    if (ships === 1 && insured) stormLossPreview = 'Protected (85% cargo insured)';
    if (ships === 2 && !insured) stormLossPreview = 'Pooled (55% cargo survives)';
    if (ships === 3 && !insured) stormLossPreview = 'Convoy (72% cargo survives)';
    if (ships >= 2 && insured) stormLossPreview = 'Well-Protected (~92% recovered)';

    return {
      charterCost,
      bullionSurcharge,
      billFee,
      insurancePremium,
      totalUpfront,
      canUseBill,
      canAffordWithCredit,
      needsCreditDraw,
      cargoBookValue,
      effectivePirateRisk: payment === 'bill_of_exchange' ? 0 : contract.pirateRisk,
      stormLossPreview,
    };
  }

  public dispatchVoyage(
    contractId: string,
    payment: PaymentMethod,
    ships: FleetSize,
    insured: boolean
  ): boolean {
    if (this.screen !== 'playing' || this.phase !== 'planning') return false;
    const contract = this.contracts.find((c) => c.id === contractId && !c.dispatched);
    if (!contract) return false;

    if (this.inventory[contract.good] < contract.unitsRequired) {
      this.emit('feedback', {
        type: 'bad',
        sfx: 'reject_thud',
        toast: `Not enough inspected ${GOODS[contract.good].name} in warehouse!`,
      });
      return false;
    }

    const quote = this.quoteVoyage(contractId, payment, ships, insured);
    if (!quote) return false;

    if (payment === 'bill_of_exchange' && !quote.canUseBill) {
      this.emit('feedback', {
        type: 'bad',
        sfx: 'reject_thud',
        toast: 'Guild Reputation must be at least 40 to issue Bills of Exchange.',
      });
      return false;
    }

    if (!quote.canAffordWithCredit) {
      this.emit('feedback', {
        type: 'bad',
        sfx: 'reject_thud',
        toast: 'Insufficient silver marks and guild credit for this charter.',
      });
      return false;
    }

    // Deduct stock & upfront fees
    this.inventory[contract.good] -= contract.unitsRequired;
    contract.dispatched = true;

    const port = PORTS[contract.portId];
    this.spendMarks(
      quote.totalUpfront,
      `Dispatch ${ships} Cog${ships > 1 ? 's' : ''} to ${port.name} (${payment === 'bill_of_exchange' ? 'Bill of Exchange' : 'Gold Bullion'})`,
      insured ? 'Charter & Marine Insurance' : 'Voyage Charter Expense',
      quote.needsCreditDraw > 0
    );

    if (payment === 'bill_of_exchange') {
      this.recordLedger(
        `Bill of Exchange Drawn on ${port.name}`,
        'Bills Receivable',
        'Export Sales Pending',
        contract.grossPayout
      );
    }

    const pierIndex = this.activeVoyages.length % 3;
    const stormHit = this.rng() < contract.stormRisk;
    const pirateHit = payment === 'bullion' && this.rng() < contract.pirateRisk;

    const voyage: ActiveVoyage = {
      id: `voyage_${this.voyageCounter++}`,
      contractId: contract.id,
      portId: contract.portId,
      good: contract.good,
      units: contract.unitsRequired,
      grossPayout: contract.grossPayout,
      cargoBookValue: quote.cargoBookValue,
      payment,
      ships,
      insured,
      insurancePremium: quote.insurancePremium,
      charterCost: quote.charterCost,
      stormRisk: contract.stormRisk,
      pirateRisk: quote.effectivePirateRisk,
      progress: 0,
      stormHit,
      stormTriggered: false,
      pirateHit,
      pirateTriggered: false,
      resolved: false,
      payoutReceived: 0,
      insuranceClaimPaid: 0,
      outcomeSummary: '',
      pierIndex,
    };

    this.activeVoyages.push(voyage);
    this.emit('voyage_dispatched', voyage);
    this.emit('feedback', {
      type: 'good',
      sfx: 'harbor_bell',
      worldText: `${ships} Cog${ships > 1 ? 's' : ''} -> ${port.name}`,
      toast: `Dispatched ${ships} cog${ships > 1 ? 's' : ''} to ${port.name}${insured ? ' (Insured)' : ' (Uninsured)'}.`,
    });
    this.emit('change', this.getSnapshot());
    return true;
  }

  public borrowCredit(amount: number): boolean {
    if (this.screen !== 'playing' || this.phase !== 'planning') return false;
    const headroom = this.getCreditLimit() - this.creditDebt;
    const draw = Math.min(Math.max(0, Math.round(amount)), headroom);
    if (draw <= 0) return false;
    this.creditDebt += draw;
    this.cash += draw;
    this.recordLedger(
      'Credit Line Drawn (Lübeck Bank)',
      'Silver Coin',
      'Bank Credit Payable',
      draw,
      true
    );
    this.emit('feedback', {
      type: 'bad',
      sfx: 'quill',
      toast: `Drew ${draw} Mk from Lübeck Banking House (red-ink debt).`,
    });
    this.emit('change', this.getSnapshot());
    return true;
  }

  public repayCredit(amount: number): boolean {
    if (this.screen !== 'playing' || this.phase !== 'planning') return false;
    const pay = Math.min(Math.max(0, Math.round(amount)), this.creditDebt, this.cash);
    if (pay <= 0) return false;
    this.creditDebt -= pay;
    this.cash -= pay;
    this.recordLedger(
      'Bank Credit Repaid',
      'Bank Credit Payable',
      'Silver Coin',
      pay,
      false
    );
    this.emit('feedback', {
      type: 'good',
      sfx: 'coin_clink',
      toast: `Repaid ${pay} Mk of bank debt!`,
    });
    this.emit('change', this.getSnapshot());
    return true;
  }

  private spendMarks(
    amount: number,
    description: string,
    debitAccount: string,
    warnIfCredit: boolean
  ): void {
    const cost = Math.round(amount);
    if (cost <= 0) return;
    if (this.cash >= cost) {
      this.cash -= cost;
      this.recordLedger(description, debitAccount, 'Silver Coin', cost, warnIfCredit && this.creditDebt > 0);
    } else {
      const shortfall = cost - this.cash;
      this.cash = 0;
      this.creditDebt += shortfall;
      this.recordLedger(
        `${description} (Credit Draw ${shortfall} Mk)`,
        debitAccount,
        'Bank Credit Payable',
        cost,
        true
      );
    }
  }

  public startSailingSeason(): void {
    if (this.screen !== 'playing' || this.phase !== 'planning') return;
    this.phase = 'sailing';
    this.emit('feedback', {
      type: 'good',
      sfx: 'harbor_bell',
      toast:
        this.activeVoyages.length > 0
          ? `Season ${this.season} fleet sets sail across the Baltic & North Sea!`
          : `Season ${this.season} closes without outbound voyages.`,
    });
    this.emit('change', this.getSnapshot());

    if (this.activeVoyages.length === 0) {
      this.finishSailingSeason();
    }
  }

  public step(dtSeconds: number): void {
    if (this.paused || this.screen !== 'playing' || this.phase !== 'sailing') return;

    const voyageDuration = 4.0; // seconds for full round-trip animation
    let allResolved = true;

    for (const v of this.activeVoyages) {
      if (v.resolved) continue;
      v.progress = Math.min(1, v.progress + dtSeconds / voyageDuration);

      // Mid-voyage storm trigger
      if (v.stormHit && !v.stormTriggered && v.progress >= 0.38) {
        v.stormTriggered = true;
        this.emit('voyage_storm', v);
      }

      // Return-leg pirate trigger (only if Gold Bullion!)
      if (v.pirateHit && !v.pirateTriggered && v.progress >= 0.66) {
        v.pirateTriggered = true;
        this.emit('voyage_pirates', v);
      }

      if (v.progress >= 1) {
        this.resolveVoyage(v);
      } else {
        allResolved = false;
      }
    }

    if (allResolved) {
      this.finishSailingSeason();
    }
  }

  private resolveVoyage(v: ActiveVoyage): void {
    v.resolved = true;
    const port = PORTS[v.portId];
    let payout = v.grossPayout;
    let insurancePaid = 0;
    let salvagePenalty = 0;
    const notes: string[] = [];

    if (v.stormHit) {
      if (v.ships === 1) {
        if (v.insured) {
          payout = 0;
          insurancePaid = Math.round(v.cargoBookValue * 0.85);
          notes.push(`North Sea storm wrecked cog; underwriters paid ${insurancePaid} Mk`);
        } else {
          payout = 0;
          salvagePenalty = 35;
          notes.push('Uninsured single cog lost in North Sea storm! (-35 Mk salvage)');
        }
      } else if (v.ships === 2) {
        payout = Math.round(v.grossPayout * 0.55);
        if (v.insured) {
          insurancePaid = Math.round(v.cargoBookValue * 0.42);
          notes.push(`Storm damaged 1 of 2 cogs; convoy & insurance saved ${payout + insurancePaid} Mk`);
        } else {
          notes.push(`Storm damaged 1 of 2 cogs; pooled vessel delivered ${payout} Mk`);
        }
      } else {
        payout = Math.round(v.grossPayout * 0.72);
        if (v.insured) {
          insurancePaid = Math.round(v.cargoBookValue * 0.3);
          notes.push(`3-cog convoy weathered storm; insurance & fleet saved ${payout + insurancePaid} Mk`);
        } else {
          notes.push(`3-cog convoy absorbed storm; delivered ${payout} Mk`);
        }
      }
    }

    if (v.pirateHit && payout > 0) {
      const stolen = Math.round(payout * 0.62);
      payout -= stolen;
      notes.push(`Baltic pirates seized ${stolen} Mk of Gold Bullion!`);
    }

    const totalInflow = payout + insurancePaid;
    v.payoutReceived = payout;
    v.insuranceClaimPaid = insurancePaid;

    if (totalInflow > 0) {
      this.cash += totalInflow;
      this.reputation = Math.min(100, this.reputation + (v.payment === 'bill_of_exchange' ? 4 : 2));
      this.recordLedger(
        `${port.name} ${v.payment === 'bill_of_exchange' ? 'Bill Settled' : 'Voyage Return'}`,
        'Silver Coin',
        v.payment === 'bill_of_exchange' ? 'Bills Receivable' : 'Voyage Revenue',
        totalInflow,
        false
      );
    }

    if (salvagePenalty > 0) {
      this.reputation = Math.max(0, this.reputation - 5);
      this.spendMarks(
        salvagePenalty,
        `Uninsured Shipwreck Salvage (${port.name})`,
        'Storm Loss Expense',
        true
      );
    }

    v.outcomeSummary =
      notes.length > 0
        ? notes.join(' ')
        : `Smooth voyage to ${port.name}! Settled +${totalInflow} Mk.`;

    this.emit('voyage_resolved', v);
    this.emit('feedback', {
      type: totalInflow > 0 && salvagePenalty === 0 ? 'good' : 'bad',
      sfx: totalInflow > 0 && salvagePenalty === 0 ? 'coin_clink' : 'storm_waves',
      worldText:
        salvagePenalty > 0
          ? `WRECKED! -${salvagePenalty} Mk`
          : `+${totalInflow} Mk Settled`,
      toast: v.outcomeSummary,
    });
  }

  private finishSailingSeason(): void {
    // Seasonal bank interest on red-ink debt + Lübeck warehouse upkeep
    if (this.creditDebt > 0) {
      const interest = Math.max(5, Math.round(this.creditDebt * 0.1));
      this.creditDebt += interest;
      this.recordLedger(
        `Bank Credit Interest (10%)`,
        'Interest Expense',
        'Bank Credit Payable',
        interest,
        true
      );
    }

    const upkeep = 18;
    this.spendMarks(upkeep, 'Lübeck Warehouse & Wharf Upkeep', 'Harbor Upkeep Expense', this.creditDebt > 0);

    // Check Bankruptcy first
    if (this.checkBankruptcy()) {
      this.emit('change', this.getSnapshot());
      return;
    }

    // Check Early Victory
    const equity = this.getNetEquity();
    if (equity >= this.targetEquity && this.reputation >= this.targetReputation) {
      this.phase = 'victory';
      this.screen = 'gameover';
      this.endReason = `Your Lübeck merchant house reached ${equity} Marks Net Equity and ${Math.round(this.reputation)} Guild Standing, earning a seat on the Hanseatic Kontor Council!`;
      this.emit('feedback', { type: 'good', sfx: 'victory_chime' });
      this.emit('change', this.getSnapshot());
      return;
    }

    // Check Final Season completion
    if (this.season >= this.maxSeasons) {
      if (equity >= 800 && this.creditDebt <= this.getCreditLimit()) {
        this.phase = 'victory';
        this.screen = 'gameover';
        this.endReason = `After 8 seasons of Baltic trade, your house stands solvent with ${equity} Marks Net Equity and ${Math.round(this.reputation)} Guild Standing!`;
        this.emit('feedback', { type: 'good', sfx: 'victory_chime' });
      } else {
        this.phase = 'bankruptcy';
        this.screen = 'gameover';
        this.endReason = `Season 8 ended with ${equity} Marks Net Equity (short of the 800 Mk Hanseatic charter threshold). Balance guild quality, bills of exchange, and insurance to prosper!`;
        this.emit('feedback', { type: 'bad', sfx: 'reject_thud' });
      }
      this.emit('change', this.getSnapshot());
      return;
    }

    // Advance to next season
    this.season += 1;
    this.activeVoyages = [];
    this.phase = 'planning';
    this.generateSeasonContent();

    const nextEvt = this.getCurrentEvent();
    if (nextEvt.isDevaluation) {
      this.emit('feedback', {
        type: 'bad',
        sfx: 'harbor_bell',
        toast: `${nextEvt.title} Rely on Bills of Exchange & Guild Credit!`,
      });
    }
    this.emit('change', this.getSnapshot());
  }

  private checkBankruptcy(): boolean {
    if (this.creditDebt > this.getCreditLimit()) {
      this.phase = 'bankruptcy';
      this.screen = 'gameover';
      this.endReason = `Red-ink debt (${Math.round(this.creditDebt)} Mk) exceeded your Lübeck Guild credit limit (${this.getCreditLimit()} Mk). Creditors sealed the warehouse—pool multi-ship risk and buy marine insurance to stay solvent!`;
      this.emit('feedback', { type: 'bad', sfx: 'storm_waves' });
      return true;
    }
    return false;
  }
}
