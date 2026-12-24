import EventEmitter from 'eventemitter3';
import {
  BUILDINGS,
  GRID_COLS,
  GRID_ROWS,
  OUTPUT_GOAL,
  REFORMS,
  RIVER_ROW,
  STARTER_LAYOUT,
  STARTING_TREASURY,
  TICK_INTERVAL_SEC,
} from './config';
import {
  ActiveCrisis,
  BuildingType,
  ReformId,
  ScreenState,
  TileData,
  TownSnapshot,
} from './types';

export interface SimEvents {
  stateChanged: (snapshot: TownSnapshot) => void;
  tileChanged: (tile: TileData, action: 'build' | 'upgrade' | 'demolish') => void;
  tickComplete: (snapshot: TownSnapshot) => void;
  sfx: (key: 'build' | 'upgrade' | 'steam' | 'whistle' | 'coin' | 'reform' | 'alert' | 'click') => void;
  toast: (message: string, kind: 'info' | 'crisis' | 'surge') => void;
}

export class TownSimulation extends EventEmitter<SimEvents> {
  private screen: ScreenState = 'title';
  private endlessMode = false;
  private outcome: 'none' | 'victory' | 'bankruptcy' | 'epidemic' = 'none';
  private year = 1820;
  private tick = 0;
  private speed: 0 | 1 | 2 = 1;
  private accumulator = 0;

  private treasury = STARTING_TREASURY;
  private netIncome = 0;
  private textileOutput = 0;
  private workforceHoused = 0;
  private workforceNeeded = 0;
  private airQuality = 88;
  private publicHealth = 86;
  private workerMorale = 82;
  private transportMultiplier = 1;
  private marginTrimTicks = 0;
  private smogCooldown = 0;
  private strikeCooldown = 0;

  private crises: ActiveCrisis = {
    smogBlackout: false,
    smogTicksLeft: 0,
    tenementDisease: false,
    generalStrike: false,
    cleanAirSurgeTicks: 0,
  };

  private enactedReforms = new Set<ReformId>();
  private tiles: TileData[] = [];

  constructor() {
    super();
    this.resetWorld('title');
  }

  public resetWorld(initialScreen: ScreenState = 'playing'): void {
    this.screen = initialScreen;
    this.endlessMode = false;
    this.outcome = 'none';
    this.year = 1820;
    this.tick = 0;
    this.speed = 1;
    this.accumulator = 0;
    this.treasury = STARTING_TREASURY;
    this.airQuality = 88;
    this.publicHealth = 86;
    this.workerMorale = 82;
    this.marginTrimTicks = 0;
    this.smogCooldown = 4;
    this.strikeCooldown = 6;
    this.enactedReforms.clear();
    this.crises = {
      smogBlackout: false,
      smogTicksLeft: 0,
      tenementDisease: false,
      generalStrike: false,
      cleanAirSurgeTicks: 0,
    };

    this.tiles = [];
    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        this.tiles.push({
          col,
          row,
          isRiver: row === RIVER_ROW,
          building: 'empty',
          builtTick: 0,
        });
      }
    }

    for (const item of STARTER_LAYOUT) {
      const tile = this.getTile(item.col, item.row);
      if (tile) tile.building = item.building;
    }

    this.recomputeMetrics();
    this.emit('stateChanged', this.getSnapshot());
  }

  public startGame(): void {
    if (this.screen === 'playing') return;
    this.screen = 'playing';
    this.outcome = 'none';
    this.speed = 1;
    this.recomputeMetrics();
    this.emit('stateChanged', this.getSnapshot());
  }

  public continueEndless(): void {
    this.endlessMode = true;
    this.outcome = 'none';
    this.screen = 'playing';
    this.speed = 1;
    this.emit('stateChanged', this.getSnapshot());
  }

  public setSpeed(speed: 0 | 1 | 2): void {
    this.speed = speed;
    this.emit('stateChanged', this.getSnapshot());
  }

  public getTile(col: number, row: number): TileData | undefined {
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return undefined;
    return this.tiles[row * GRID_COLS + col];
  }

  public hasReform(id: ReformId): boolean {
    return this.enactedReforms.has(id);
  }

  public canPlace(col: number, row: number, type: BuildingType): { ok: boolean; reason?: string } {
    const tile = this.getTile(col, row);
    if (!tile) return { ok: false, reason: 'Out of bounds' };
    if (tile.building !== 'empty') return { ok: false, reason: 'Lot already occupied' };
    const cfg = BUILDINGS[type];
    if (cfg.requiresRiver && !tile.isRiver) {
      return { ok: false, reason: 'Canals & Railways must sit on the River Corridor (Row 4).' };
    }
    if (cfg.forbidsRiver && tile.isRiver) {
      return { ok: false, reason: 'River Corridor is reserved for Canals & Railways.' };
    }
    if (this.treasury < cfg.cost) {
      return { ok: false, reason: `Need £${cfg.cost} in Treasury.` };
    }
    return { ok: true };
  }

  public placeBuilding(col: number, row: number, type: BuildingType): { ok: boolean; reason?: string } {
    if (this.screen !== 'playing') return { ok: false, reason: 'Start the survey first.' };
    const check = this.canPlace(col, row, type);
    if (!check.ok) return check;
    const tile = this.getTile(col, row)!;
    const cfg = BUILDINGS[type];
    this.treasury -= cfg.cost;
    tile.building = type;
    tile.builtTick = this.tick;

    this.recomputeMetrics();
    this.emit('tileChanged', tile, 'build');
    this.emit('sfx', 'build');
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true };
  }

  public canUpgrade(col: number, row: number): { ok: boolean; target?: BuildingType; cost?: number; reason?: string } {
    const tile = this.getTile(col, row);
    if (!tile) return { ok: false, reason: 'Invalid tile' };
    const cfg = BUILDINGS[tile.building];
    if (!cfg.upgradeTo || cfg.upgradeCost === undefined) {
      return { ok: false, reason: 'Maximum tier reached' };
    }
    if (this.treasury < cfg.upgradeCost) {
      return { ok: false, target: cfg.upgradeTo, cost: cfg.upgradeCost, reason: `Need £${cfg.upgradeCost}` };
    }
    return { ok: true, target: cfg.upgradeTo, cost: cfg.upgradeCost };
  }

  public upgradeTile(col: number, row: number): { ok: boolean; reason?: string } {
    if (this.screen !== 'playing') return { ok: false, reason: 'Start the survey first.' };
    const check = this.canUpgrade(col, row);
    if (!check.ok || !check.target || check.cost === undefined) return check;
    const tile = this.getTile(col, row)!;
    this.treasury -= check.cost;
    tile.building = check.target;
    tile.builtTick = this.tick;

    this.recomputeMetrics();
    this.emit('tileChanged', tile, 'upgrade');
    if (check.target === 'steam') {
      this.emit('sfx', 'steam');
    } else if (check.target === 'railway') {
      this.emit('sfx', 'whistle');
    } else {
      this.emit('sfx', 'upgrade');
    }
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true };
  }

  public demolishTile(col: number, row: number): { ok: boolean; reason?: string } {
    if (this.screen !== 'playing') return { ok: false, reason: 'Start the survey first.' };
    const tile = this.getTile(col, row);
    if (!tile || tile.building === 'empty') return { ok: false, reason: 'Lot is already empty.' };
    const refund = Math.floor(BUILDINGS[tile.building].cost * 0.5);
    this.treasury += refund;
    tile.building = 'empty';
    this.recomputeMetrics();
    this.emit('tileChanged', tile, 'demolish');
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true };
  }

  public enactReform(id: ReformId): { ok: boolean; reason?: string } {
    if (this.screen !== 'playing') return { ok: false, reason: 'Not playing' };
    const cfg = REFORMS.find((r) => r.id === id);
    if (!cfg) return { ok: false, reason: 'Unknown reform' };
    if (!cfg.repeatable && this.enactedReforms.has(id)) {
      return { ok: false, reason: 'Already enacted' };
    }
    if (this.treasury < cfg.cost) {
      return { ok: false, reason: `Need £${cfg.cost}` };
    }

    this.treasury -= cfg.cost;

    if (id === 'arbitration') {
      this.crises.generalStrike = false;
      this.strikeCooldown = 8;
      this.workerMorale = Math.min(100, this.workerMorale + 24);
      this.emit('toast', 'Compulsory Arbitration settled wage disputes. Mills resume!', 'surge');
    } else {
      this.enactedReforms.add(id);
      if (id === 'public_health_act') {
        this.publicHealth = Math.min(100, this.publicHealth + 16);
        this.crises.tenementDisease = false;
        this.crises.cleanAirSurgeTicks = Math.max(this.crises.cleanAirSurgeTicks, 14);
        this.crises.smogBlackout = false;
        this.marginTrimTicks = Math.max(this.marginTrimTicks, 12);
        this.emit('toast', 'Public Health Act passed! Clean Air Surge & waterworks active.', 'surge');
      } else if (id === 'factory_act') {
        this.workerMorale = Math.min(100, this.workerMorale + 22);
        this.crises.generalStrike = false;
        this.strikeCooldown = 10;
        this.marginTrimTicks = Math.max(this.marginTrimTicks, 10);
        this.emit('toast', 'Factory Act passed! 10-hour day stabilizes long-term morale.', 'surge');
      } else if (id === 'smoke_abatement') {
        this.airQuality = Math.min(100, this.airQuality + 18);
        this.crises.smogBlackout = false;
        this.crises.cleanAirSurgeTicks = Math.max(this.crises.cleanAirSurgeTicks, 16);
        this.emit('toast', 'Smoke Abatement Act enacted! Blue steam replaces coal soot.', 'surge');
      } else if (id === 'paved_walkways') {
        this.publicHealth = Math.min(100, this.publicHealth + 10);
        this.workerMorale = Math.min(100, this.workerMorale + 10);
        this.emit('toast', 'Brick Walkways paved! Citizens stroll safely across Manchester.', 'surge');
      }
    }

    this.recomputeMetrics();
    this.emit('sfx', 'reform');
    this.emit('stateChanged', this.getSnapshot());
    return { ok: true };
  }

  public step(dtSeconds: number): void {
    if (this.screen !== 'playing' || this.speed === 0) return;
    this.accumulator += dtSeconds * this.speed;
    while (this.accumulator >= TICK_INTERVAL_SEC) {
      this.accumulator -= TICK_INTERVAL_SEC;
      this.advanceTick();
      if (this.screen !== 'playing') break;
    }
  }

  private advanceTick(): void {
    this.tick += 1;
    if (this.tick % 4 === 0) {
      this.year = Math.min(1899, this.year + 1);
    }

    if (this.marginTrimTicks > 0) this.marginTrimTicks -= 1;
    if (this.smogCooldown > 0) this.smogCooldown -= 1;
    if (this.strikeCooldown > 0) this.strikeCooldown -= 1;

    if (this.crises.cleanAirSurgeTicks > 0) {
      this.crises.cleanAirSurgeTicks -= 1;
    }

    if (this.crises.smogBlackout) {
      this.crises.smogTicksLeft -= 1;
      if (this.crises.smogTicksLeft <= 0 || this.airQuality >= 62) {
        this.crises.smogBlackout = false;
        this.smogCooldown = 7;
        this.emit('toast', 'Smog Blackout has lifted over the mills.', 'info');
      }
    }

    // Aggregate pollution, sanitation, housing, jobs
    let totalAirPoll = 0;
    let totalWaterPoll = 0;
    let totalSanitation = 0;
    let steamCount = 0;
    let parkCount = 0;
    let tenementCount = 0;

    for (const t of this.tiles) {
      if (t.building === 'empty') continue;
      const cfg = BUILDINGS[t.building];
      let air = cfg.airPollution;
      if (t.building === 'steam') {
        steamCount++;
        if (this.hasReform('smoke_abatement')) air *= 0.55;
      }
      if (t.building === 'park') parkCount++;
      if (t.building === 'tenement') tenementCount++;
      totalAirPoll += air;
      totalWaterPoll += cfg.waterPollution;
      totalSanitation += cfg.sanitation;
    }

    if (this.hasReform('public_health_act')) {
      totalSanitation += 14;
      totalWaterPoll *= 0.55;
    }
    if (this.hasReform('paved_walkways')) {
      totalSanitation += 6;
    }

    // Smooth target convergence for Air Quality, Public Health, Worker Morale
    const surgeAirBoost = this.crises.cleanAirSurgeTicks > 0 ? 14 : 0;
    const targetAir = Math.max(8, Math.min(100, 96 - totalAirPoll * 1.45 + surgeAirBoost));
    this.airQuality = this.approach(this.airQuality, targetAir, 3.8);

    const diseasePenalty = this.crises.tenementDisease ? 12 : 0;
    const targetHealth = Math.max(
      0,
      Math.min(100, 82 + totalSanitation * 1.35 - totalWaterPoll * 1.15 - (100 - this.airQuality) * 0.35 - diseasePenalty)
    );
    this.publicHealth = this.approach(this.publicHealth, targetHealth, 3.2);

    const factoryMoraleBonus = this.hasReform('factory_act') ? 16 : 0;
    const walkwayMoraleBonus = this.hasReform('paved_walkways') ? 8 : 0;
    const steamGrindPenalty = this.hasReform('factory_act') ? steamCount * 2.5 : steamCount * 6.5;
    const housingShortage = Math.max(0, this.workforceNeeded - this.workforceHoused);
    const targetMorale = Math.max(
      10,
      Math.min(
        100,
        74 +
          factoryMoraleBonus +
          walkwayMoraleBonus +
          parkCount * 4 -
          steamGrindPenalty -
          housingShortage * 0.45 -
          (100 - this.publicHealth) * 0.32
      )
    );
    this.workerMorale = this.approach(this.workerMorale, targetMorale, 3.5);

    // Check Smog Blackout trigger
    if (!this.crises.smogBlackout && this.smogCooldown === 0 && this.crises.cleanAirSurgeTicks === 0 && this.airQuality < 42) {
      this.crises.smogBlackout = true;
      this.crises.smogTicksLeft = 6;
      this.emit('sfx', 'alert');
      this.emit('toast', 'SMOG BLACKOUT! Coal soot chokes transport & cuts mill output.', 'crisis');
    }

    // Check Tenement Disease trigger / recovery
    const diseaseThreshold = this.hasReform('public_health_act') ? 36 : 52;
    if (!this.crises.tenementDisease && tenementCount > 0 && this.publicHealth < diseaseThreshold) {
      this.crises.tenementDisease = true;
      this.emit('sfx', 'alert');
      this.emit('toast', 'TENEMENT DISEASE! Poor sanitation lowers workforce efficiency.', 'crisis');
    } else if (this.crises.tenementDisease && this.publicHealth >= diseaseThreshold + 10) {
      this.crises.tenementDisease = false;
      this.emit('toast', 'Sanitation measures contained the tenement outbreak.', 'info');
    }

    // Check General Strike trigger / recovery
    const strikeThreshold = this.hasReform('factory_act') ? 26 : 40;
    if (!this.crises.generalStrike && this.strikeCooldown === 0 && this.workerMorale < strikeThreshold) {
      this.crises.generalStrike = true;
      this.emit('sfx', 'alert');
      this.emit('toast', 'GENERAL STRIKE! Factories halted—enact Arbitration or raise morale.', 'crisis');
    } else if (this.crises.generalStrike && this.workerMorale >= 58 && this.airQuality >= 52) {
      this.crises.generalStrike = false;
      this.strikeCooldown = 8;
      this.emit('toast', 'Workers returned to the looms as conditions improved.', 'surge');
    }

    // Natural Clean Air Surge when town balances steam + parks cleanly
    if (this.crises.cleanAirSurgeTicks === 0 && steamCount >= 1 && parkCount >= 2 && this.airQuality >= 84 && this.tick % 16 === 0) {
      this.crises.cleanAirSurgeTicks = 8;
      this.emit('toast', 'CLEAN AIR SURGE! Blue steam rises over bustling brick walkways.', 'surge');
    }

    // Recompute output & net income, apply to treasury
    this.recomputeMetrics();
    this.treasury = Math.round(this.treasury + this.netIncome);

    if (this.netIncome > 0 && this.tick % 3 === 0) {
      this.emit('sfx', 'coin');
    }

    // Check Victory / Defeat
    if (this.treasury < -50) {
      this.outcome = 'bankruptcy';
      this.screen = 'gameover';
      this.emit('sfx', 'alert');
    } else if (this.publicHealth <= 2) {
      this.outcome = 'epidemic';
      this.screen = 'gameover';
      this.emit('sfx', 'alert');
    } else if (
      !this.endlessMode &&
      this.textileOutput >= OUTPUT_GOAL &&
      this.airQuality >= 45 &&
      this.publicHealth >= 55 &&
      !this.crises.generalStrike
    ) {
      this.outcome = 'victory';
      this.screen = 'gameover';
      this.emit('sfx', 'reform');
    }

    const snap = this.getSnapshot();
    this.emit('tickComplete', snap);
    this.emit('stateChanged', snap);
  }

  private approach(current: number, target: number, maxStep: number): number {
    const diff = target - current;
    if (Math.abs(diff) <= maxStep) return Math.round(target);
    return Math.round(current + Math.sign(diff) * maxStep);
  }

  public recomputeMetrics(): void {
    let rawOutput = 0;
    let totalUpkeep = 0;
    let jobs = 0;
    let housing = 0;
    let transportBonus = 0;

    for (const t of this.tiles) {
      if (t.building === 'empty') continue;
      const cfg = BUILDINGS[t.building];
      let out = cfg.textileOutput;
      // Riverside hydropower bonus for Waterwheel Mills adjacent to River Row
      if (t.building === 'waterwheel' && Math.abs(t.row - RIVER_ROW) === 1) {
        out = Math.round(out * 1.18);
      }
      rawOutput += out;
      totalUpkeep += cfg.upkeep;
      jobs += cfg.jobs;
      housing += cfg.housing;
      transportBonus += cfg.transportBonus;
    }

    if (this.hasReform('paved_walkways')) {
      transportBonus += 0.1;
    }

    this.workforceNeeded = jobs;
    this.workforceHoused = housing;

    const workforceRatio = jobs === 0 ? 1 : Math.min(1, housing / jobs);
    const activeTransport = this.crises.smogBlackout ? 1.0 : 1 + Math.min(1.5, transportBonus);
    this.transportMultiplier = activeTransport;

    let efficiency = 0.35 + 0.65 * workforceRatio;
    if (this.crises.tenementDisease) efficiency *= 0.72;
    if (this.crises.smogBlackout) efficiency *= 0.55;
    if (this.crises.cleanAirSurgeTicks > 0) efficiency *= 1.12;
    if (this.hasReform('factory_act') && this.marginTrimTicks === 0) efficiency *= 1.18;
    if (this.marginTrimTicks > 0) efficiency *= 0.88;

    if (this.crises.generalStrike) {
      this.textileOutput = 0;
    } else {
      this.textileOutput = Math.round(rawOutput * activeTransport * efficiency);
    }

    const grossRevenue = Math.round(this.textileOutput * 0.42);
    this.netIncome = grossRevenue - totalUpkeep;
  }

  public getSnapshot(): TownSnapshot {
    const score = Math.round(
      this.textileOutput * 2 +
        Math.max(0, this.treasury) +
        (this.airQuality + this.publicHealth + this.workerMorale) * 2 +
        this.enactedReforms.size * 150
    );
    return {
      screen: this.screen,
      endlessMode: this.endlessMode,
      outcome: this.outcome,
      year: this.year,
      tick: this.tick,
      speed: this.speed,
      treasury: this.treasury,
      netIncome: this.netIncome,
      textileOutput: this.textileOutput,
      outputGoal: OUTPUT_GOAL,
      workforceHoused: this.workforceHoused,
      workforceNeeded: this.workforceNeeded,
      airQuality: this.airQuality,
      publicHealth: this.publicHealth,
      workerMorale: this.workerMorale,
      transportMultiplier: this.transportMultiplier,
      crises: { ...this.crises },
      enactedReforms: Array.from(this.enactedReforms),
      marginTrimTicks: this.marginTrimTicks,
      score,
      tiles: this.tiles.map((t) => ({ ...t })),
    };
  }
}
