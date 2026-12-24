import EventEmitter from 'eventemitter3';
import {
  CargoType,
  ChronicleEntry,
  HistoryPoint,
  LaborPolicy,
  PortId,
  PortNode,
  PublicGameState,
  QuarantinePolicy,
  ScreenState,
  ShipEntity,
  ShipOrder,
  SimEvent,
  Waypoint,
} from '../types';
import {
  CLEAN_RUMORS,
  createInitialPorts,
  EMERGENCY_GRAIN_COST,
  EMERGENCY_GRAIN_YIELD,
  formatSimDate,
  HISTORICAL_DISPATCHES,
  INFECTED_RUMORS,
  INITIAL_GRAIN,
  INITIAL_POPULATION,
  INITIAL_TREASURY,
  LABOR_CONFIG,
  QUARANTINE_CONFIG,
  SECONDS_PER_MONTH,
  SHIP_NAMES,
  SMUGGLER_NAMES,
  SMUGGLER_WAYPOINTS,
  TOTAL_MONTHS,
  VENICE_POS,
} from '../data/historicalData';

const ORIGIN_PORTS: PortId[] = [
  'caffa',
  'constantinople',
  'alexandria',
  'ragusa',
  'genoa',
];

function samplePolyline(points: Waypoint[], t: number): { nx: number; ny: number; heading: number } {
  if (points.length <= 1) {
    return { nx: points[0].nx, ny: points[0].ny, heading: 0 };
  }
  const clamped = Math.max(0, Math.min(1, t));
  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1].nx - points[i].nx;
    const dy = points[i + 1].ny - points[i].ny;
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }
  if (total <= 0.00001) {
    return { nx: points[0].nx, ny: points[0].ny, heading: 0 };
  }
  let dist = clamped * total;
  for (let i = 0; i < segLengths.length; i++) {
    const len = segLengths[i];
    if (dist <= len || i === segLengths.length - 1) {
      const localT = len > 0 ? Math.min(1, Math.max(0, dist / len)) : 0;
      const a = points[i];
      const b = points[i + 1];
      return {
        nx: a.nx + (b.nx - a.nx) * localT,
        ny: a.ny + (b.ny - a.ny) * localT,
        heading: Math.atan2(b.ny - a.ny, b.nx - a.nx),
      };
    }
    dist -= len;
  }
  const last = points[points.length - 1];
  return { nx: last.nx, ny: last.ny, heading: 0 };
}

export class QuarantinaSim extends EventEmitter<{
  event: (ev: SimEvent) => void;
  stateChanged: () => void;
}> {
  public screen: ScreenState = 'title';
  public speed: 0 | 1 | 2 = 1;
  public monthFloat = 0;
  public lastRecordedMonth = -1;

  public population = INITIAL_POPULATION;
  public mortalityTotal = 0;
  public infectionRate = 0; // 0..100
  public treasury = INITIAL_TREASURY;
  public grainMonths = INITIAL_GRAIN;
  public wageIndex = 100;
  public laborPoolPct = 100;
  public unrest = 0;

  public quarantinePolicy: QuarantinePolicy = 'open';
  public laborPolicy: LaborPolicy = 'feudal';
  public selectedShipId: number | null = null;

  public ports: Record<PortId, PortNode> = createInitialPorts();
  public ships: ShipEntity[] = [];
  public history: HistoryPoint[] = [];
  public chronicle: ChronicleEntry[] = [];

  public victory = false;
  public endReason = '';
  public smugglersIntercepted = 0;
  public shipsCleared = 0;
  public outbreakSlips = 0;

  private rngState = 13471351;
  private nextShipId = 1;
  private shipSpawnCooldown = 0.6;
  private smugglerCooldown = 3.2;
  private triggeredDispatches = new Set<number>();

  constructor() {
    super();
    this.reset(false);
  }

  private rand(): number {
    // Mulberry32 deterministic step
    let t = (this.rngState += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  public reset(startPlaying: boolean): void {
    this.screen = startPlaying ? 'playing' : 'title';
    this.speed = 1;
    this.monthFloat = 0;
    this.lastRecordedMonth = -1;

    this.population = INITIAL_POPULATION;
    this.mortalityTotal = 0;
    this.infectionRate = 0;
    this.treasury = INITIAL_TREASURY;
    this.grainMonths = INITIAL_GRAIN;
    this.wageIndex = 100;
    this.laborPoolPct = 100;
    this.unrest = 0;

    this.quarantinePolicy = 'open';
    this.laborPolicy = 'feudal';
    this.selectedShipId = null;

    this.ports = createInitialPorts();
    this.ships = [];
    this.history = [];
    this.chronicle = [];

    this.victory = false;
    this.endReason = '';
    this.smugglersIntercepted = 0;
    this.shipsCleared = 0;
    this.outbreakSlips = 0;

    this.rngState = 13471351;
    this.nextShipId = 1;
    this.shipSpawnCooldown = 0.35;
    this.smugglerCooldown = 3.6;
    this.triggeredDispatches.clear();

    this.recordHistoryPoint(0);
    this.triggerDispatches(0);

    // Spawn 2 initial ships already en route so the atlas feels alive immediately
    this.spawnMerchantShip('caffa', 0.32);
    this.spawnMerchantShip('ragusa', 0.18);

    this.emit('stateChanged');
  }

  public startGame(): void {
    if (this.screen === 'title') {
      this.screen = 'playing';
      this.speed = 1;
      this.emit('stateChanged');
    } else if (this.screen === 'gameover') {
      this.reset(true);
    }
  }

  public setSpeed(speed: 0 | 1 | 2): void {
    this.speed = speed;
    this.emit('stateChanged');
  }

  public setQuarantinePolicy(policy: QuarantinePolicy): void {
    if (this.quarantinePolicy === policy) return;
    this.quarantinePolicy = policy;
    this.emit('event', {
      type: 'policy_changed',
      message: `Port Decree updated: ${QUARANTINE_CONFIG[policy].label}`,
    });
    this.emit('stateChanged');
  }

  public setLaborPolicy(policy: LaborPolicy): void {
    if (this.laborPolicy === policy) return;
    this.laborPolicy = policy;
    this.emit('event', {
      type: 'policy_changed',
      message: `Estate Charter set: ${LABOR_CONFIG[policy].label}`,
    });
    this.emit('stateChanged');
  }

  public buyEmergencyGrain(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.treasury < EMERGENCY_GRAIN_COST) return false;
    this.treasury -= EMERGENCY_GRAIN_COST;
    this.grainMonths = Math.min(12, this.grainMonths + EMERGENCY_GRAIN_YIELD);
    this.addChronicle(
      `Imported clean northern grain (+${EMERGENCY_GRAIN_YIELD.toFixed(1)} mo) for ${EMERGENCY_GRAIN_COST} Ducats.`,
      'economic'
    );
    this.emit('event', {
      type: 'emergency_grain',
      message: `Emergency grain convoy arrived (+${EMERGENCY_GRAIN_YIELD.toFixed(1)} mo)`,
      nx: VENICE_POS.nx,
      ny: VENICE_POS.ny,
      positive: true,
    });
    this.emit('stateChanged');
    return true;
  }

  public selectShip(shipId: number | null): void {
    this.selectedShipId = shipId;
    this.emit('stateChanged');
  }

  public getShipById(shipId: number | null): ShipEntity | undefined {
    if (shipId === null) return undefined;
    return this.ships.find((s) => s.id === shipId);
  }

  public issueShipOrder(shipId: number, order: ShipOrder): void {
    const ship = this.getShipById(shipId);
    if (!ship) return;
    if (ship.isSmuggler) {
      this.interceptSmuggler(shipId);
      return;
    }
    ship.order = order;
    if (order === 'turnaway') {
      ship.status = 'turned_away';
      this.addChronicle(`Turned away ${ship.name} (${this.ports[ship.origin].name}) from the lagoon.`, 'info');
      this.selectedShipId = null;
    } else if (ship.status === 'quarantined') {
      if (order === 'admit') {
        ship.holdDaysRemaining = 0;
        this.clearShipIntoVenice(ship, 'open');
      } else if (order === 'hold14') {
        ship.holdDaysRemaining = Math.min(ship.holdDaysRemaining, 14);
      } else if (order === 'hold40') {
        ship.holdDaysRemaining = Math.max(ship.holdDaysRemaining, 40);
      }
    }
    this.emit('event', { type: 'policy_changed' });
    this.emit('stateChanged');
  }

  public interceptSmuggler(shipId: number): boolean {
    const ship = this.getShipById(shipId);
    if (!ship || !ship.isSmuggler || ship.status !== 'sailing') return false;
    ship.status = 'intercepted';
    this.smugglersIntercepted += 1;
    const reward = 35;
    this.treasury += reward;
    this.addChronicle(
      `Harbor patrol intercepted ${ship.name}; seized contraband (+${reward} Ducats).`,
      'info'
    );
    this.emit('event', {
      type: 'smuggler_intercepted',
      message: `Smuggler intercepted! (+${reward} Ducats)`,
      nx: ship.nx,
      ny: ship.ny,
      value: reward,
      positive: true,
    });
    if (this.selectedShipId === shipId) {
      this.selectedShipId = null;
    }
    this.emit('stateChanged');
    return true;
  }

  public getMonthlyPayroll(): number {
    const laborCfg = LABOR_CONFIG[this.laborPolicy];
    const baseEstateCost = 36;
    const wageFactor = this.wageIndex / 100;
    return Math.round(baseEstateCost * wageFactor * laborCfg.cashCostFactor);
  }

  public getMonthlyLocalHarvest(): number {
    const laborCfg = LABOR_CONFIG[this.laborPolicy];
    // When labor pool drops, feudal dues suffer steeply from peasant flight
    const scarcity = Math.max(0, 1 - this.laborPoolPct / 100);
    let retention = laborCfg.harvestRetention;
    if (this.laborPolicy === 'feudal') {
      retention = Math.max(0.22, 0.92 - scarcity * 1.35);
    } else if (this.laborPolicy === 'mixed') {
      retention = Math.max(0.55, 0.96 - scarcity * 0.55);
    } else {
      retention = Math.min(1.08, 1.0 - scarcity * 0.15);
    }
    return Number((0.88 * (this.laborPoolPct / 100) * retention).toFixed(2));
  }

  public getSmugglerThreatLabel(): string {
    const activeSmugglers = this.ships.filter((s) => s.isSmuggler && s.status === 'sailing').length;
    if (activeSmugglers > 0) return `Active (${activeSmugglers})`;
    if (this.quarantinePolicy === 'quarantina40') return 'High';
    if (this.quarantinePolicy === 'inspect14') return 'Moderate';
    return 'Low';
  }

  public step(dtSeconds: number): void {
    if (this.screen !== 'playing' || this.speed === 0) return;

    // Sub-step large sim jumps deterministically
    const maxChunk = 0.25;
    let remaining = dtSeconds * this.speed;
    while (remaining > 0.0001) {
      const chunk = Math.min(maxChunk, remaining);
      this.stepChunk(chunk);
      remaining -= chunk;
      if (this.screen !== 'playing') break;
    }
  }

  private stepChunk(dtSec: number): void {
    const dtMonths = dtSec / SECONDS_PER_MONTH;
    const dtDays = dtMonths * 30;
    this.monthFloat += dtMonths;

    // 1. Update regional plague waves across Mediterranean ports
    this.updatePortPlagueWaves();

    // 2. Spawn ships and smugglers
    this.shipSpawnCooldown -= dtMonths;
    if (this.shipSpawnCooldown <= 0) {
      const activeMerchants = this.ships.filter((s) => !s.isSmuggler && s.status === 'sailing').length;
      if (activeMerchants < 5) {
        const origin = ORIGIN_PORTS[Math.floor(this.rand() * ORIGIN_PORTS.length)];
        this.spawnMerchantShip(origin, 0);
      }
      this.shipSpawnCooldown = 0.72 + this.rand() * 0.55;
    }

    const qCfg = QUARANTINE_CONFIG[this.quarantinePolicy];
    this.smugglerCooldown -= dtMonths * (0.65 + qCfg.smugglerPressure);
    if (this.smugglerCooldown <= 0 && this.monthFloat >= 1.5 && this.monthFloat < 44) {
      const activeSmugglers = this.ships.filter((s) => s.isSmuggler && s.status === 'sailing').length;
      if (activeSmugglers < 2) {
        this.spawnSmugglerBoat();
      }
      this.smugglerCooldown = 3.1 + this.rand() * 2.4;
    }

    // 3. Advance ships along trade routes & quarantine hold timers
    for (const ship of this.ships) {
      if (ship.status === 'sailing') {
        ship.progress += ship.speed * dtMonths;
        const pts = ship.isSmuggler ? SMUGGLER_WAYPOINTS : this.ports[ship.origin].waypoints;
        const pos = samplePolyline(pts, Math.min(1, ship.progress));
        ship.nx = pos.nx;
        ship.ny = pos.ny;
        ship.heading = pos.heading;

        if (ship.progress >= 1) {
          if (ship.isSmuggler) {
            this.handleSmugglerArrival(ship);
          } else {
            this.handleMerchantArrival(ship);
          }
        }
      } else if (ship.status === 'quarantined') {
        ship.holdDaysRemaining -= dtDays;
        // Orbit subtly around Venice Lazzaretto island
        const angle = this.monthFloat * 1.4 + ship.id * 1.7;
        ship.nx = VENICE_POS.nx + Math.cos(angle) * 0.022;
        ship.ny = VENICE_POS.ny + 0.026 + Math.sin(angle) * 0.015;
        if (ship.holdDaysRemaining <= 0) {
          const effPolicy: QuarantinePolicy =
            ship.order === 'hold40'
              ? 'quarantina40'
              : ship.order === 'hold14'
              ? 'inspect14'
              : this.quarantinePolicy;
          this.clearShipIntoVenice(ship, effPolicy);
        }
      }
    }

    // Clean up resolved ships
    this.ships = this.ships.filter(
      (s) => s.status === 'sailing' || s.status === 'quarantined'
    );
    if (this.selectedShipId !== null && !this.getShipById(this.selectedShipId)) {
      this.selectedShipId = null;
    }

    // 4. Urban mortality, infection dynamics, grain consumption, and labor/wage shift
    this.updateCityEconomyAndHealth(dtMonths);

    // 5. Record monthly history point & historical dispatches
    const wholeMonth = Math.floor(this.monthFloat);
    if (wholeMonth > this.lastRecordedMonth) {
      this.recordHistoryPoint(wholeMonth);
      this.triggerDispatches(wholeMonth);
    }

    // 6. Evaluate Win/Loss
    this.checkEndConditions();
    this.emit('stateChanged');
  }

  private updatePortPlagueWaves(): void {
    const m = this.monthFloat;
    for (const pid of ORIGIN_PORTS) {
      const p = this.ports[pid];
      if (m < p.plagueOnsetMonth) {
        p.plagueIntensity = 0;
      } else {
        const distFromPeak = Math.abs(m - p.plaguePeakMonth);
        const width = m < p.plaguePeakMonth ? 5.5 : 15.0;
        const wave = Math.exp(-(distFromPeak * distFromPeak) / (2 * width * width));
        p.plagueIntensity = Math.max(0.04, Math.min(1, wave * 0.95));
      }
    }
  }

  private spawnMerchantShip(origin: PortId, initialProgress: number): void {
    const port = this.ports[origin];
    const cargoRoll = this.rand();
    let cargo: CargoType = port.routeType === 'grain' ? 'grain' : 'silk';
    if (cargoRoll > 0.62) {
      cargo = port.routeType === 'grain' ? 'spices' : 'grain';
    }

    const tariffValue =
      cargo === 'silk'
        ? 58 + Math.floor(this.rand() * 32)
        : cargo === 'spices'
        ? 50 + Math.floor(this.rand() * 26)
        : 30 + Math.floor(this.rand() * 18);

    const grainYield = cargo === 'grain' ? Number((0.62 + this.rand() * 0.42).toFixed(2)) : 0.08;

    const infectChance = Math.min(0.88, port.plagueIntensity * 0.85);
    const infected = this.rand() < infectChance;
    const infectionLoad = infected ? 0.35 + port.plagueIntensity * 0.55 : 0;

    // Rumor gives truthful clues most of the time, with occasional ambiguity
    const rumorPool = infected
      ? this.rand() < 0.82
        ? INFECTED_RUMORS
        : CLEAN_RUMORS
      : this.rand() < 0.9
      ? CLEAN_RUMORS
      : INFECTED_RUMORS;
    const rumor = rumorPool[Math.floor(this.rand() * rumorPool.length)];

    const pos = samplePolyline(port.waypoints, initialProgress);
    const ship: ShipEntity = {
      id: this.nextShipId++,
      name: SHIP_NAMES[Math.floor(this.rand() * SHIP_NAMES.length)],
      origin,
      cargo,
      tariffValue,
      grainYield,
      isSmuggler: false,
      infected,
      infectionLoad,
      rumor,
      progress: initialProgress,
      speed: 0.24 + this.rand() * 0.08,
      status: 'sailing',
      holdDaysRemaining: 0,
      order: 'auto',
      nx: pos.nx,
      ny: pos.ny,
      heading: pos.heading,
    };
    this.ships.push(ship);
    this.emit('event', { type: 'ship_spawned' });
  }

  private spawnSmugglerBoat(): void {
    const pos = samplePolyline(SMUGGLER_WAYPOINTS, 0);
    const ship: ShipEntity = {
      id: this.nextShipId++,
      name: SMUGGLER_NAMES[Math.floor(this.rand() * SMUGGLER_NAMES.length)],
      origin: 'ragusa',
      cargo: 'silk',
      tariffValue: 0,
      grainYield: 0,
      isSmuggler: true,
      infected: true,
      infectionLoad: 0.72,
      rumor: 'Running dark without lantern or notary seal along the Dalmatian reefs.',
      progress: 0,
      speed: 0.36 + this.rand() * 0.08,
      status: 'sailing',
      holdDaysRemaining: 0,
      order: 'auto',
      nx: pos.nx,
      ny: pos.ny,
      heading: pos.heading,
    };
    this.ships.push(ship);
    this.emit('event', {
      type: 'ship_spawned',
      message: 'Unmarked smuggler vessel sighted near the Adriatic reefs!',
      nx: pos.nx,
      ny: pos.ny,
    });
  }

  private handleMerchantArrival(ship: ShipEntity): void {
    let effPolicy: QuarantinePolicy = this.quarantinePolicy;
    if (ship.order === 'admit') effPolicy = 'open';
    else if (ship.order === 'hold14') effPolicy = 'inspect14';
    else if (ship.order === 'hold40') effPolicy = 'quarantina40';
    else if (ship.order === 'turnaway') {
      ship.status = 'turned_away';
      return;
    }

    const qCfg = QUARANTINE_CONFIG[effPolicy];
    if (qCfg.holdDays > 0) {
      ship.status = 'quarantined';
      ship.holdDaysRemaining = qCfg.holdDays;
      this.emit('event', {
        type: 'ship_quarantined',
        nx: VENICE_POS.nx,
        ny: VENICE_POS.ny,
      });
    } else {
      this.clearShipIntoVenice(ship, 'open');
    }
  }

  private clearShipIntoVenice(ship: ShipEntity, effPolicy: QuarantinePolicy): void {
    ship.status = 'cleared';
    this.shipsCleared += 1;

    const qCfg = QUARANTINE_CONFIG[effPolicy];
    const earned = Math.round(ship.tariffValue * qCfg.tariffMult);
    this.treasury += earned;
    this.grainMonths = Math.min(12, this.grainMonths + ship.grainYield);

    if (ship.infected) {
      const slipRisk = ship.infectionLoad * qCfg.transmissionMult;
      if (this.rand() < slipRisk) {
        const spike = 3.2 + ship.infectionLoad * 6.5 * qCfg.transmissionMult;
        this.infectionRate = Math.min(45, this.infectionRate + spike);
        this.outbreakSlips += 1;
        this.addChronicle(
          `Contagion slipped past harbor watch from ${ship.name} (${this.ports[ship.origin].name}).`,
          'plague'
        );
        this.emit('event', {
          type: 'outbreak_slip',
          message: `Plague outbreak slipped ashore from ${ship.name}!`,
          nx: VENICE_POS.nx,
          ny: VENICE_POS.ny,
          positive: false,
        });
        return;
      }
    }

    this.emit('event', {
      type: 'ship_cleared',
      message: `${ship.name} cleared (+${earned} Ducats)`,
      nx: VENICE_POS.nx,
      ny: VENICE_POS.ny,
      value: earned,
      positive: true,
    });
  }

  private handleSmugglerArrival(ship: ShipEntity): void {
    ship.status = 'cleared';
    this.outbreakSlips += 1;
    const spike = 6.5 + this.rand() * 4.5;
    this.infectionRate = Math.min(48, this.infectionRate + spike);
    this.addChronicle(
      `Illicit smuggler (${ship.name}) slipped past checkpoints—rats and fever spread through the docks!`,
      'plague'
    );
    this.emit('event', {
      type: 'smuggler_landed',
      message: 'Smuggler slipped past checkpoints! Rodent scuttles echo in the warehouse district.',
      nx: VENICE_POS.nx,
      ny: VENICE_POS.ny,
      positive: false,
    });
  }

  private updateCityEconomyAndHealth(dtMonths: number): void {
    // Active infection naturally decays slowly with quarantine discipline, faster once waves subside
    const decayRate =
      this.quarantinePolicy === 'quarantina40'
        ? 3.8
        : this.quarantinePolicy === 'inspect14'
        ? 2.7
        : 1.7;
    if (this.infectionRate > 0) {
      // Mortality proportional to active infection rate
      const deaths = this.population * (this.infectionRate / 100) * 0.16 * dtMonths;
      this.population = Math.max(0, this.population - deaths);
      this.mortalityTotal += deaths;
      this.infectionRate = Math.max(0, this.infectionRate - decayRate * dtMonths);
    }

    // Grain consumption vs local estate harvest
    const localHarvest = this.getMonthlyLocalHarvest();
    const consumption = 1.05 * (0.45 + 0.55 * (this.population / INITIAL_POPULATION));
    this.grainMonths = Math.max(0, Math.min(12, this.grainMonths + (localHarvest - consumption) * dtMonths));

    // Famine mortality if grain reaches 0
    if (this.grainMonths <= 0.05) {
      const famineDeaths = this.population * 0.045 * dtMonths;
      this.population = Math.max(0, this.population - famineDeaths);
      this.mortalityTotal += famineDeaths;
    }

    // Post-plague labor shortage & rising peasant wages
    this.laborPoolPct = Math.max(10, Math.min(100, (this.population / INITIAL_POPULATION) * 100));
    const scarcityRatio = (100 - this.laborPoolPct) / 100;
    // As labor shrinks, peasant wages rise steeply (historically doubling or more after 1348-1350)
    const targetWage = 100 + scarcityRatio * 215 + (this.monthFloat > 15 ? 12 : 0);
    this.wageIndex += (targetWage - this.wageIndex) * Math.min(1, dtMonths * 1.4);

    // Estate payroll vs base urban civic tax
    const payroll = this.getMonthlyPayroll();
    const civicTax = 26 * (this.population / INITIAL_POPULATION);
    this.treasury += (civicTax - payroll) * dtMonths;
  }

  private recordHistoryPoint(monthIdx: number): void {
    this.lastRecordedMonth = monthIdx;
    this.history.push({
      monthIndex: monthIdx,
      label: formatSimDate(monthIdx),
      population: Math.round(this.population),
      wageIndex: Math.round(this.wageIndex),
      treasury: Math.round(this.treasury),
      infectionRate: Number(this.infectionRate.toFixed(1)),
    });
  }

  private triggerDispatches(monthIdx: number): void {
    for (const d of HISTORICAL_DISPATCHES) {
      if (monthIdx >= d.month && !this.triggeredDispatches.has(d.month)) {
        this.triggeredDispatches.add(d.month);
        this.addChronicle(d.text, d.severity);
        if (monthIdx > 0) {
          this.emit('event', {
            type: 'chronicle',
            message: d.text,
            positive: d.severity !== 'plague',
          });
        }
      }
    }
  }

  private addChronicle(text: string, severity: 'info' | 'plague' | 'economic'): void {
    this.chronicle.unshift({
      dateLabel: formatSimDate(this.monthFloat),
      text,
      severity,
    });
    if (this.chronicle.length > 24) {
      this.chronicle.length = 24;
    }
  }

  private checkEndConditions(): void {
    if (this.population < 30000) {
      this.screen = 'gameover';
      this.victory = false;
      this.endReason =
        'Venice’s population fell below 30,000. Without laborers or merchants, the Serenissima could no longer sustain its lagoon.';
      this.emit('event', { type: 'gameover', message: this.endReason, positive: false });
      return;
    }
    if (this.treasury < -300) {
      this.screen = 'gameover';
      this.victory = false;
      this.endReason =
        'The Venetian treasury collapsed into insolvency below −300 Ducats, halting both grain imports and harbor patrols.';
      this.emit('event', { type: 'gameover', message: this.endReason, positive: false });
      return;
    }
    if (this.monthFloat >= TOTAL_MONTHS) {
      this.screen = 'gameover';
      this.victory = true;
      this.endReason =
        'By January 1352, the great pestilence has receded. Your quarantines preserved the city, and Venice enters a new era of wage labor.';
      this.emit('event', { type: 'gameover', message: this.endReason, positive: true });
    }
  }

  public getPublicState(): PublicGameState {
    const score = Math.max(
      0,
      Math.round(
        this.population * 0.04 +
          Math.max(0, this.treasury) * 2 +
          this.smugglersIntercepted * 120 +
          Math.floor(this.monthFloat) * 25
      )
    );
    const lives = Math.max(0, Math.min(3, Math.ceil((this.population - 30000) / 23334)));
    return {
      screen: this.screen,
      score,
      lives,
      monthIndex: Math.floor(this.monthFloat),
      dateLabel: formatSimDate(this.monthFloat),
      population: Math.round(this.population),
      initialPopulation: INITIAL_POPULATION,
      mortalityTotal: Math.round(this.mortalityTotal),
      infectionRate: Number(this.infectionRate.toFixed(1)),
      treasury: Math.round(this.treasury),
      grainMonths: Number(this.grainMonths.toFixed(1)),
      wageIndex: Math.round(this.wageIndex),
      laborPoolPct: Math.round(this.laborPoolPct),
      quarantinePolicy: this.quarantinePolicy,
      laborPolicy: this.laborPolicy,
      speed: this.speed,
      selectedShipId: this.selectedShipId,
      victory: this.victory,
      endReason: this.endReason,
      shipsActive: this.ships.length,
      smugglersIntercepted: this.smugglersIntercepted,
      player: {
        x: VENICE_POS.nx,
        y: VENICE_POS.ny,
        quarantinePolicy: this.quarantinePolicy,
        laborPolicy: this.laborPolicy,
      },
    };
  }
}
