import EventEmitter from 'eventemitter3';
import {
  BERTH_LAYOUT,
  CAPTAIN_NAMES,
  GOOD_ORDER,
  GOODS,
  MONTH_DURATION_SEC,
  MONTHS,
  PARTNERS,
  SHIP_NAMES,
  WAREHOUSE_UPGRADES,
  WORLD_H,
  WORLD_W,
  evaluateWind,
  getSeasonForMonth,
} from './data';
import {
  DhowEntity,
  DisputeEvent,
  GoodId,
  HarborStats,
  LaneDirection,
  SavedRecords,
  SeasonType,
  TradePartnerId,
  WarehouseCrate,
} from './types';

export interface FloatingCargoDrop {
  x: number;
  y: number;
  good: GoodId;
}

export class HarborSimulation extends EventEmitter {
  public screen: 'title' | 'playing' | 'gameover' = 'title';
  public speedMultiplier = 1;
  public paused = false;
  public modalPaused = false;

  public stats: HarborStats = this.createInitialStats();
  public warehouse: WarehouseCrate[] = [];
  public dhows: DhowEntity[] = [];
  public selectedDhowId: string | null = null;
  public activeDispute: DisputeEvent | null = null;
  public records: SavedRecords = { bestVolume: 0, bestGold: 0, bestYears: 1 };

  private nextId = 1;
  private spawnTimer = 0;
  private rngSeed = 1337;

  constructor() {
    super();
    this.setupDemoHarbor();
  }

  private rand(): number {
    // Deterministic LCG for predictable sim & playtesting
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 0x100000000;
  }

  private pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.rand() * arr.length)];
  }

  private createInitialStats(): HarborStats {
    return {
      gold: 250,
      reputation: 75,
      tradeVolume: 0,
      year: 1,
      monthIndex: 3, // Start in April (SW Monsoon ↗)
      monthProgress: 0,
      warehouseLevel: 1,
      warehouseCapacity: WAREHOUSE_UPGRADES[0].capacity,
      disputesResolved: 0,
      shipsDispatched: 0,
      shipsDamaged: 0,
      peakGold: 250,
      milestoneReached: false,
      milestoneDismissed: false,
    };
  }

  public setupDemoHarbor(): void {
    this.screen = 'title';
    this.dhows = [];
    this.warehouse = [];
    this.activeDispute = null;
    this.selectedDhowId = null;
    this.stats = this.createInitialStats();
    // Place two scenic dhows in berths for the live title backdrop
    this.spawnInitialDockedDhow('arabia', 0, 'docked_ready', null);
    this.spawnInitialDockedDhow('sofala', 2, 'docked_customs', { good: 'ivory', qty: 3 });
  }

  public startNewGame(): void {
    this.rngSeed = 4207;
    this.nextId = 1;
    this.screen = 'playing';
    this.paused = false;
    this.modalPaused = false;
    this.speedMultiplier = 1;
    this.stats = this.createInitialStats();
    this.warehouse = [];
    this.dhows = [];
    this.activeDispute = null;
    this.selectedDhowId = null;
    this.spawnTimer = 4.0;

    // Seed starter warehouse stock so player can immediately load an outbound dhow!
    this.addCratesToWarehouse('ivory', 3, 100);
    this.addCratesToWarehouse('gold', 2, 100);
    this.addCratesToWarehouse('spices', 2, 85);

    // Berth 0: An Arabian dhow ready to load Ivory/Gold and catch the active SW Monsoon ↗!
    this.spawnInitialDockedDhow('arabia', 0, 'docked_ready', null);
    // Berth 2: A Sofala dhow just arrived awaiting customs clearance!
    this.spawnInitialDockedDhow('sofala', 2, 'docked_customs', { good: 'ivory', qty: 2 });

    this.emit('state-changed');
    this.emit('toast', {
      text: 'Welcome to Kilwa! SW Monsoon blows NE (↗). Tap a docked dhow to clear customs or dispatch!',
      tone: 'good',
    });
  }

  private spawnInitialDockedDhow(
    partnerId: TradePartnerId,
    berthIndex: number,
    phase: 'docked_customs' | 'docked_ready',
    inboundCargo: { good: GoodId; qty: number } | null
  ): void {
    const partner = PARTNERS[partnerId];
    const berth = BERTH_LAYOUT[berthIndex];
    const id = `dhow_${this.nextId++}`;
    this.dhows.push({
      id,
      name: this.pick(SHIP_NAMES[partnerId]),
      captainName: this.pick(CAPTAIN_NAMES),
      partnerId,
      lane: partner.lane,
      textureKey: partner.dhowTexture,
      phase,
      berthIndex,
      x: berth.dockX,
      y: berth.dockY,
      targetX: berth.dockX,
      targetY: berth.dockY,
      angle: 0,
      hull: 100,
      inboundCargo,
      outboundCargo: null,
      customsCleared: phase === 'docked_ready',
      tariffApplied: phase === 'docked_ready' ? 0.12 : 0,
      damagedThisTrip: false,
      waitMonths: 0,
      speed: 95,
    });
  }

  public getCurrentSeason(): SeasonType {
    return getSeasonForMonth(this.stats.monthIndex);
  }

  public getMonthName(): string {
    return MONTHS[this.stats.monthIndex];
  }

  public isEffectivePaused(): boolean {
    return this.screen !== 'playing' || this.paused || this.modalPaused;
  }

  public step(dtSec: number): void {
    if (this.screen === 'title') {
      // Gentle idle animation time only; no calendar progression
      return;
    }
    if (this.isEffectivePaused()) return;

    const dt = dtSec * this.speedMultiplier;

    // 1. Advance Calendar
    this.stats.monthProgress += dt / MONTH_DURATION_SEC;
    while (this.stats.monthProgress >= 1) {
      this.stats.monthProgress -= 1;
      this.advanceMonth();
      if (this.screen !== 'playing') return;
    }

    // 2. Spawn incoming dhows periodically
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.trySpawnIncomingDhow();
      this.spawnTimer = 7.5 + this.rand() * 4.5;
    }

    // 3. Move active dhows (approaching / departing)
    const season = this.getCurrentSeason();
    const toRemove: string[] = [];

    for (const dhow of this.dhows) {
      if (dhow.phase === 'approaching' || dhow.phase === 'departing') {
        const dx = dhow.targetX - dhow.x;
        const dy = dhow.targetY - dhow.y;
        const dist = Math.hypot(dx, dy);

        const windCheck = evaluateWind(
          season,
          dhow.lane,
          dhow.phase === 'approaching' ? 'arrive' : 'depart'
        );
        const speedFactor =
          windCheck === 'favorable' ? 1.15 : windCheck === 'doldrums' ? 0.55 : 0.45;
        const moveStep = dhow.speed * speedFactor * dt;

        // Check mid-passage hull damage if sailing into bad winds
        if (
          !dhow.damagedThisTrip &&
          windCheck !== 'favorable' &&
          dhow.x > 540 &&
          dhow.x < WORLD_W - 140
        ) {
          this.inflictMonsoonDamage(dhow, windCheck);
        }

        if (dist <= moveStep + 4) {
          dhow.x = dhow.targetX;
          dhow.y = dhow.targetY;
          if (dhow.phase === 'approaching') {
            this.onDhowDocked(dhow);
          } else {
            this.onDhowDepartedComplete(dhow);
            toRemove.push(dhow.id);
          }
        } else {
          dhow.x += (dx / dist) * moveStep;
          dhow.y += (dy / dist) * moveStep;
          dhow.angle = Math.atan2(dy, dx);
        }
      }
    }

    if (toRemove.length > 0) {
      this.dhows = this.dhows.filter((d) => !toRemove.includes(d.id));
      if (this.selectedDhowId && toRemove.includes(this.selectedDhowId)) {
        this.selectedDhowId = null;
      }
      this.emit('state-changed');
    }
  }

  private advanceMonth(): void {
    const prevSeason = this.getCurrentSeason();
    this.stats.monthIndex = (this.stats.monthIndex + 1) % 12;
    if (this.stats.monthIndex === 0) {
      this.stats.year += 1;
      // Modest annual harbor upkeep
      const upkeep = 25 + this.stats.warehouseLevel * 10;
      this.stats.gold -= upkeep;
      this.emit('toast', {
        text: `Year ${this.stats.year} begins! Fort & pier upkeep: -${upkeep}g.`,
        tone: 'warn',
      });
    }

    const newSeason = this.getCurrentSeason();
    if (newSeason !== prevSeason) {
      this.emit('season-shift', newSeason);
      const seasonLabel =
        newSeason === 'sw_monsoon'
          ? 'SW Monsoon (↗) has arrived! Sail NE to Arabia, India & China.'
          : newSeason === 'ne_monsoon'
          ? 'NE Monsoon (↙) has arrived! Northern fleets inbound; sail SW to Sofala.'
          : 'Doldrums (⟳) have begun! Winds are shifting—stockpile goods in port.';
      this.emit('toast', { text: seasonLabel, tone: newSeason === 'doldrums' ? 'warn' : 'good' });
    }

    // Degrade perishable warehouse goods
    let spoiledCount = 0;
    const surviving: WarehouseCrate[] = [];
    for (const crate of this.warehouse) {
      const def = GOODS[crate.good];
      if (def.perishableRate > 0) {
        crate.freshness = Math.max(0, crate.freshness - def.perishableRate);
        if (crate.freshness <= 0) {
          spoiledCount++;
          continue;
        }
      }
      surviving.push(crate);
    }
    this.warehouse = surviving;
    if (spoiledCount > 0) {
      this.emit('sfx', 'damage');
      this.emit('toast', {
        text: `${spoiledCount} perishable crate${spoiledCount > 1 ? 's' : ''} spoiled in port storage!`,
        tone: 'danger',
      });
    }

    // Auto-dispatch queued dhows if wind is now favorable!
    for (const dhow of this.dhows) {
      if (dhow.phase === 'queued_monsoon') {
        const check = evaluateWind(newSeason, dhow.lane, 'depart');
        if (check === 'favorable') {
          this.dispatchDhow(dhow.id, true);
        }
      } else if (dhow.phase === 'holding_offshore') {
        const check = evaluateWind(newSeason, dhow.lane, 'arrive');
        if (check === 'favorable') {
          const freeBerth = this.findFreeBerth();
          if (freeBerth !== -1) {
            this.waveInHoldingDhow(dhow.id);
          }
        } else {
          dhow.waitMonths += 1;
          if (dhow.waitMonths >= 3) {
            // Captain sails on after waiting too long
            this.dhows = this.dhows.filter((d) => d.id !== dhow.id);
            this.emit('toast', {
              text: `${dhow.name} departed offshore anchorage after waiting out the winds.`,
              tone: 'warn',
            });
          }
        }
      }
    }

    this.checkWinLoss();
    this.emit('state-changed');
  }

  private findFreeBerth(): number {
    const occupied = new Set(
      this.dhows.filter((d) => d.berthIndex >= 0).map((d) => d.berthIndex)
    );
    for (let i = 0; i < BERTH_LAYOUT.length; i++) {
      if (!occupied.has(i)) return i;
    }
    return -1;
  }

  private trySpawnIncomingDhow(): void {
    const activeCount = this.dhows.length;
    if (activeCount >= 5) return;

    const season = this.getCurrentSeason();
    // Pick partner: mostly favorable monsoon traffic, occasionally an off-season risky captain
    let partnerId: TradePartnerId;
    const roll = this.rand();
    if (season === 'ne_monsoon') {
      // NE monsoon brings Arabia, India, China from NE
      partnerId = roll < 0.34 ? 'arabia' : roll < 0.67 ? 'india' : roll < 0.9 ? 'china' : 'sofala';
    } else if (season === 'sw_monsoon') {
      // SW monsoon brings Sofala from SW, plus occasional off-season northern trader
      partnerId = roll < 0.72 ? 'sofala' : roll < 0.86 ? 'arabia' : 'india';
    } else {
      // Doldrums: rare cautious ship testing the harbor
      if (roll > 0.55) return;
      partnerId = roll < 0.28 ? 'sofala' : 'arabia';
    }

    const partner = PARTNERS[partnerId];
    const windCheck = evaluateWind(season, partner.lane, 'arrive');
    const freeBerth = this.findFreeBerth();
    if (freeBerth === -1 && windCheck === 'favorable') return;

    const spawnX = partner.lane === 'ne' ? WORLD_W + 70 : WORLD_W + 60;
    const spawnY = partner.lane === 'ne' ? 110 + this.rand() * 140 : 500 + this.rand() * 150;
    const holdX = WORLD_W - 140;
    const holdY = partner.lane === 'ne' ? 170 + this.rand() * 120 : 480 + this.rand() * 120;

    const good = this.pick(partner.brings);
    const qty = 2 + Math.floor(this.rand() * 3); // 2..4 crates

    const id = `dhow_${this.nextId++}`;
    const isFavorableAndFree = windCheck === 'favorable' && freeBerth !== -1;

    const dhow: DhowEntity = {
      id,
      name: this.pick(SHIP_NAMES[partnerId]),
      captainName: this.pick(CAPTAIN_NAMES),
      partnerId,
      lane: partner.lane,
      textureKey: partner.dhowTexture,
      phase: isFavorableAndFree ? 'approaching' : 'holding_offshore',
      berthIndex: isFavorableAndFree ? freeBerth : -1,
      x: isFavorableAndFree ? spawnX : holdX,
      y: isFavorableAndFree ? spawnY : holdY,
      targetX: isFavorableAndFree ? BERTH_LAYOUT[freeBerth].dockX : holdX,
      targetY: isFavorableAndFree ? BERTH_LAYOUT[freeBerth].dockY : holdY,
      angle: Math.PI,
      hull: 100,
      inboundCargo: { good, qty },
      outboundCargo: null,
      customsCleared: false,
      tariffApplied: 0,
      damagedThisTrip: false,
      waitMonths: 0,
      speed: 95 + this.rand() * 18,
    };

    this.dhows.push(dhow);
    this.emit('sfx', 'bell');
    if (dhow.phase === 'holding_offshore') {
      this.emit('toast', {
        text: `${dhow.name} (${partner.name}) hails offshore—winds are unfavorable! Tap ship to hold or wave in.`,
        tone: 'warn',
      });
    } else {
      this.emit('toast', {
        text: `${dhow.name} approaches from ${partner.name} on favorable winds!`,
        tone: 'good',
      });
    }
    this.emit('state-changed');
  }

  public waveInHoldingDhow(dhowId: string): boolean {
    const dhow = this.dhows.find((d) => d.id === dhowId);
    if (!dhow || dhow.phase !== 'holding_offshore') return false;
    const freeBerth = this.findFreeBerth();
    if (freeBerth === -1) {
      this.emit('toast', { text: 'All 4 harbor berths are full! Dispatch a ship first.', tone: 'warn' });
      return false;
    }
    dhow.berthIndex = freeBerth;
    dhow.phase = 'approaching';
    dhow.targetX = BERTH_LAYOUT[freeBerth].dockX;
    dhow.targetY = BERTH_LAYOUT[freeBerth].dockY;
    this.emit('sfx', 'bell');
    this.emit('state-changed');
    return true;
  }

  private inflictMonsoonDamage(dhow: DhowEntity, windState: 'doldrums' | 'opposing'): void {
    dhow.damagedThisTrip = true;
    const hullLoss = windState === 'opposing' ? 45 : 25;
    dhow.hull = Math.max(15, dhow.hull - hullLoss);
    this.stats.shipsDamaged += 1;

    let droppedGood: GoodId | null = null;
    if (dhow.phase === 'approaching' && dhow.inboundCargo && dhow.inboundCargo.qty > 1) {
      dhow.inboundCargo.qty -= 1;
      droppedGood = dhow.inboundCargo.good;
    } else if (dhow.phase === 'departing' && dhow.outboundCargo && dhow.outboundCargo.qty > 1) {
      dhow.outboundCargo.qty -= 1;
      droppedGood = dhow.outboundCargo.good;
    }

    const repPenalty = windState === 'opposing' ? 12 : 6;
    const goldPenalty = windState === 'opposing' ? 35 : 15;
    this.stats.reputation = Math.max(0, this.stats.reputation - repPenalty);
    this.stats.gold -= goldPenalty;

    this.emit('sfx', 'damage');
    this.emit('dhow-damaged', {
      dhowId: dhow.id,
      x: dhow.x,
      y: dhow.y,
      good: droppedGood,
    });
    this.emit('toast', {
      text:
        windState === 'opposing'
          ? `${dhow.name} fought opposing monsoon winds! Hull damaged, cargo lost (-${goldPenalty}g, -${repPenalty} Rep).`
          : `${dhow.name} hit shifting Doldrums squalls! Hull scraped (-${goldPenalty}g, -${repPenalty} Rep).`,
      tone: 'danger',
    });

    this.checkWinLoss();
    this.emit('state-changed');
  }

  private onDhowDocked(dhow: DhowEntity): void {
    dhow.phase = 'docked_customs';
    dhow.angle = 0; // Face open sea ready for eventual departure
    this.emit('sfx', 'bell');
    this.emit('state-changed');
  }

  public applyCustomsTariff(dhowId: string, rate: 0.05 | 0.12 | 0.22): void {
    const dhow = this.dhows.find((d) => d.id === dhowId);
    if (!dhow || dhow.phase !== 'docked_customs') return;

    const cargo = dhow.inboundCargo;
    const cargoValue = cargo ? GOODS[cargo.good].baseValue * cargo.qty : 60;
    const duty = Math.round(cargoValue * rate);

    // Check for Tariff Dispute / Bribe Attempt (higher chance at steep 22%, occasional at 12%)
    const disputeChance = rate === 0.22 ? 0.62 : rate === 0.12 ? 0.26 : 0.06;
    if (cargo && this.rand() < disputeChance && !this.activeDispute) {
      const partner = PARTNERS[dhow.partnerId];
      const bribe = Math.round(duty * 1.45 + 18);
      this.activeDispute = {
        dhowId: dhow.id,
        captainName: dhow.captainName,
        shipName: dhow.name,
        partnerName: partner.name,
        goodName: GOODS[cargo.good].name,
        cargoValue,
        lawfulDuty: duty,
        bribeOffer: bribe,
        description: `${dhow.captainName} of ${dhow.name} protests your ${Math.round(
          rate * 100
        )}% customs duty on ${cargo.qty} crates of ${GOODS[cargo.good].name} and quietly offers a ${bribe}g purse to your harbor guards to look the other way.`,
      };
      dhow.tariffApplied = rate;
      this.modalPaused = true;
      this.emit('sfx', 'dispute');
      this.emit('dispute-opened', this.activeDispute);
      this.emit('state-changed');
      return;
    }

    this.finalizeCustomsClearance(dhow, duty, rate === 0.05 ? 4 : rate === 0.12 ? 1 : -3);
  }

  public resolveDispute(choice: 'enforce' | 'negotiate' | 'bribe'): void {
    const dispute = this.activeDispute;
    if (!dispute) return;
    const dhow = this.dhows.find((d) => d.id === dispute.dhowId);
    this.activeDispute = null;
    this.modalPaused = false;
    this.stats.disputesResolved += 1;

    if (!dhow) {
      this.emit('state-changed');
      return;
    }

    if (choice === 'enforce') {
      const fine = Math.round(dispute.lawfulDuty * 0.45);
      this.finalizeCustomsClearance(dhow, dispute.lawfulDuty + fine, 6);
      this.emit('toast', {
        text: `Law enforced on ${dhow.name}! Collected ${dispute.lawfulDuty + fine}g duty & fine (+6 Rep).`,
        tone: 'good',
      });
    } else if (choice === 'negotiate') {
      const fairDuty = Math.round(dispute.lawfulDuty * 0.85);
      this.finalizeCustomsClearance(dhow, fairDuty, 2);
      this.emit('toast', {
        text: `Fair compromise reached with ${dhow.captainName}: +${fairDuty}g (+2 Rep).`,
        tone: 'good',
      });
    } else {
      // Accept bribe
      this.finalizeCustomsClearance(dhow, dispute.bribeOffer, -12);
      this.emit('toast', {
        text: `Bribe accepted (+${dispute.bribeOffer}g), but merchants whisper of corruption (-12 Rep).`,
        tone: 'danger',
      });
    }
  }

  private finalizeCustomsClearance(dhow: DhowEntity, goldEarned: number, repDelta: number): void {
    this.stats.gold += goldEarned;
    this.stats.peakGold = Math.max(this.stats.peakGold, this.stats.gold);
    this.stats.reputation = Math.max(0, Math.min(100, this.stats.reputation + repDelta));
    dhow.customsCleared = true;
    dhow.phase = 'docked_ready';

    // Unload inbound cargo into warehouse (overflow sold to local bazaar)
    if (dhow.inboundCargo) {
      const { good, qty } = dhow.inboundCargo;
      const space = this.stats.warehouseCapacity - this.warehouse.length;
      const stored = Math.min(qty, Math.max(0, space));
      const overflow = qty - stored;
      if (stored > 0) {
        this.addCratesToWarehouse(good, stored, 100);
      }
      if (overflow > 0) {
        const bazaarGold = Math.round(GOODS[good].baseValue * overflow * 0.55);
        this.stats.gold += bazaarGold;
        this.emit('toast', {
          text: `Warehouse full! ${overflow} ${GOODS[good].name} sold locally for ${bazaarGold}g.`,
          tone: 'warn',
        });
      }
      this.stats.tradeVolume += qty;
      dhow.inboundCargo = null;
    }

    this.emit('sfx', 'coin');
    this.checkWinLoss();
    this.emit('state-changed');
  }

  public addCratesToWarehouse(good: GoodId, qty: number, freshness = 100): void {
    for (let i = 0; i < qty; i++) {
      if (this.warehouse.length >= this.stats.warehouseCapacity) break;
      this.warehouse.push({
        id: `crate_${this.nextId++}`,
        good,
        freshness,
      });
    }
  }

  public getWarehouseSummary(): Record<GoodId, { count: number; minFreshness: number }> {
    const summary = {} as Record<GoodId, { count: number; minFreshness: number }>;
    for (const id of GOOD_ORDER) {
      summary[id] = { count: 0, minFreshness: 100 };
    }
    for (const c of this.warehouse) {
      summary[c.good].count += 1;
      if (c.freshness < summary[c.good].minFreshness) {
        summary[c.good].minFreshness = c.freshness;
      }
    }
    return summary;
  }

  public loadExportCargo(dhowId: string, good: GoodId): boolean {
    const dhow = this.dhows.find((d) => d.id === dhowId);
    if (!dhow || (dhow.phase !== 'docked_ready' && dhow.phase !== 'queued_monsoon')) return false;

    // Return any previously loaded cargo back to warehouse first
    if (dhow.outboundCargo) {
      this.addCratesToWarehouse(
        dhow.outboundCargo.good,
        dhow.outboundCargo.qty,
        dhow.outboundCargo.avgFreshness
      );
      dhow.outboundCargo = null;
    }

    // Take up to 3 crates (freshest or most urgent perishables first -> lowest freshness first!)
    const matching = this.warehouse
      .filter((c) => c.good === good)
      .sort((a, b) => a.freshness - b.freshness);
    if (matching.length === 0) return false;

    const toTake = matching.slice(0, Math.min(3, matching.length));
    const takeIds = new Set(toTake.map((c) => c.id));
    this.warehouse = this.warehouse.filter((c) => !takeIds.has(c.id));

    const avgFresh =
      toTake.reduce((sum, c) => sum + c.freshness, 0) / Math.max(1, toTake.length);
    dhow.outboundCargo = { good, qty: toTake.length, avgFreshness: avgFresh };

    this.emit('sfx', 'click');
    this.emit('state-changed');
    return true;
  }

  public queueForMonsoon(dhowId: string): void {
    const dhow = this.dhows.find((d) => d.id === dhowId);
    if (!dhow || dhow.phase !== 'docked_ready') return;
    const windCheck = evaluateWind(this.getCurrentSeason(), dhow.lane, 'depart');
    if (windCheck === 'favorable') {
      this.dispatchDhow(dhowId);
      return;
    }
    dhow.phase = 'queued_monsoon';
    this.emit('sfx', 'click');
    this.emit('toast', {
      text: `${dhow.name} queued in port—will sail automatically when the favorable monsoon returns.`,
      tone: 'good',
    });
    this.emit('state-changed');
  }

  public dispatchDhow(dhowId: string, autoQueued = false): void {
    const dhow = this.dhows.find((d) => d.id === dhowId);
    if (!dhow || (dhow.phase !== 'docked_ready' && dhow.phase !== 'queued_monsoon')) return;

    dhow.phase = 'departing';
    dhow.berthIndex = -1;
    dhow.damagedThisTrip = false;
    dhow.targetX = WORLD_W + 90;
    dhow.targetY = dhow.lane === 'ne' ? 95 : WORLD_H - 95;

    this.emit('sfx', 'wind');
    if (autoQueued) {
      this.emit('toast', {
        text: `${dhow.name} caught the favorable monsoon and set sail!`,
        tone: 'good',
      });
    }
    this.emit('state-changed');
  }

  private onDhowDepartedComplete(dhow: DhowEntity): void {
    const partner = PARTNERS[dhow.partnerId];
    this.stats.shipsDispatched += 1;

    if (dhow.outboundCargo) {
      const { good, qty, avgFreshness } = dhow.outboundCargo;
      const wantedBonus = partner.wants.includes(good) ? 1.35 : 0.85;
      const freshMult = 0.5 + 0.5 * (avgFreshness / 100);
      const hullMult = dhow.hull / 100;
      const profit = Math.round(GOODS[good].baseValue * qty * wantedBonus * freshMult * hullMult);
      this.stats.gold += profit;
      this.stats.peakGold = Math.max(this.stats.peakGold, this.stats.gold);
      this.stats.tradeVolume += qty;

      if (!dhow.damagedThisTrip) {
        this.stats.reputation = Math.min(100, this.stats.reputation + 4);
      }

      this.emit('sfx', 'coin');
      this.emit('toast', {
        text: `${dhow.name} delivered ${qty} ${GOODS[good].name} to ${partner.name}: +${profit}g!`,
        tone: 'good',
      });
    } else {
      // Sailed in ballast (cleared berth)
      const portFee = 15;
      this.stats.gold += portFee;
      this.emit('toast', {
        text: `${dhow.name} cleared harbor in ballast (+${portFee}g harbor fee).`,
        tone: 'good',
      });
    }

    this.checkWinLoss();
    this.emit('state-changed');
  }

  public upgradeWarehouse(): boolean {
    const next = WAREHOUSE_UPGRADES.find((u) => u.level === this.stats.warehouseLevel + 1);
    if (!next) return false;
    if (this.stats.gold < next.cost) {
      this.emit('toast', { text: `Need ${next.cost}g to expand the coral-stone warehouse!`, tone: 'warn' });
      return false;
    }
    this.stats.gold -= next.cost;
    this.stats.warehouseLevel = next.level;
    this.stats.warehouseCapacity = next.capacity;
    this.emit('sfx', 'upgrade');
    this.emit('toast', {
      text: `Warehouse upgraded to Level ${next.level} (Capacity: ${next.capacity} crates)!`,
      tone: 'good',
    });
    this.emit('state-changed');
    return true;
  }

  public triggerSampleDispute(): void {
    const docked = this.dhows.find((d) => d.phase === 'docked_customs' || d.phase === 'docked_ready');
    if (!docked || this.activeDispute) return;
    const partner = PARTNERS[docked.partnerId];
    this.activeDispute = {
      dhowId: docked.id,
      captainName: docked.captainName,
      shipName: docked.name,
      partnerName: partner.name,
      goodName: 'Spices',
      cargoValue: 168,
      lawfulDuty: 34,
      bribeOffer: 68,
      description: `${docked.captainName} of ${docked.name} protests your customs inspection and quietly offers 68g to your harbor guards to under-declare his cargo.`,
    };
    this.modalPaused = true;
    this.emit('dispute-opened', this.activeDispute);
    this.emit('state-changed');
  }

  private checkWinLoss(): void {
    if (this.screen !== 'playing') return;

    // Update lifetime records
    this.records.bestVolume = Math.max(this.records.bestVolume, this.stats.tradeVolume);
    this.records.bestGold = Math.max(this.records.bestGold, this.stats.peakGold);
    this.records.bestYears = Math.max(this.records.bestYears, this.stats.year);
    this.emit('save-records', this.records);

    if (this.stats.reputation <= 0 || this.stats.gold < 0) {
      this.screen = 'gameover';
      this.modalPaused = true;
      const reason =
        this.stats.reputation <= 0
          ? 'Port Reputation fell to 0 — merchants abandoned Kilwa for rival harbors.'
          : 'The Harbor Treasury went bankrupt — Kilwa could no longer maintain its piers.';
      this.emit('gameover', { reason });
      return;
    }

    if (
      !this.stats.milestoneReached &&
      ((this.stats.gold >= 1200 && this.stats.tradeVolume >= 28) ||
        (this.stats.year >= 3 && this.stats.reputation >= 60))
    ) {
      this.stats.milestoneReached = true;
      this.modalPaused = true;
      this.emit('sfx', 'upgrade');
      this.emit('milestone-reached');
    }
  }
}
