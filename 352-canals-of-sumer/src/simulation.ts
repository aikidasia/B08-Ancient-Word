import { createInitialGrid, GRID_COLS, GRID_ROWS, isWaterTile } from './mapLayout';
import {
  GameStateSnapshot,
  GateState,
  OverseerState,
  RaiderEntity,
  ScreenState,
  SeasonId,
  SiltCrewEntity,
  SimEvent,
  SpearmanEntity,
  TaxRate,
  TileData,
  ToolId,
} from './types';

export const COSTS = {
  LEVEE_LABOR: 12,
  SILT_LABOR: 10,
  SPEARMAN_LABOR: 18,
  SPEARMAN_BARLEY: 15,
  PAYOFF_BARLEY: 45,
  REPAIR_GATE_LABOR: 10,
};

const SEASONS: SeasonId[] = ['SPRING', 'SUMMER', 'AUTUMN', 'WINTER'];
const SEASON_DURATION_SEC = 20; // 20s per season = 80s per year, 4 years = ~5.3 min (faster at 2x)
const MAX_YEARS = 4;
const MAX_SPEARMEN = 6;

export interface SeasonConfig {
  id: SeasonId;
  label: string;
  inflow: number;
  siltRate: number;
  evapRate: number;
  cropMult: number;
  rivalDemand: number;
  color: string;
}

export const SEASON_CONFIGS: Record<SeasonId, SeasonConfig> = {
  SPRING: {
    id: 'SPRING',
    label: 'Spring Flood',
    inflow: 1.24,
    siltRate: 3.1,
    evapRate: 2.2,
    cropMult: 1.0,
    rivalDemand: 0.42,
    color: '#4de3e8',
  },
  SUMMER: {
    id: 'SUMMER',
    label: 'Summer Growth',
    inflow: 0.96,
    siltRate: 1.4,
    evapRate: 4.1,
    cropMult: 1.38,
    rivalDemand: 0.48,
    color: '#e6b84c',
  },
  AUTUMN: {
    id: 'AUTUMN',
    label: 'Autumn Harvest',
    inflow: 0.74,
    siltRate: 0.9,
    evapRate: 3.4,
    cropMult: 1.15,
    rivalDemand: 0.36,
    color: '#d97a36',
  },
  WINTER: {
    id: 'WINTER',
    label: 'Winter Prep',
    inflow: 0.85,
    siltRate: 0.65,
    evapRate: 1.8,
    cropMult: 0.6,
    rivalDemand: 0.28,
    color: '#88b8d6',
  },
};

export class WatershedSimulation {
  public screen: ScreenState = 'title';
  public victory = false;
  public endReason = '';
  public paused = false;
  public speedMultiplier = 1;

  public grid: TileData[][] = createInitialGrid();
  public overseer: OverseerState = {
    col: 6,
    row: 4,
    targetCol: 6,
    targetRow: 4,
    x: 6,
    y: 4,
    facing: 1,
    actionTimer: 0,
  };

  public spearmen: SpearmanEntity[] = [];
  public raiders: RaiderEntity[] = [];
  public siltCrews: SiltCrewEntity[] = [];

  public barley = 140;
  public totalHarvested = 0;
  public labor = 48;
  public taxRate: TaxRate = 'BALANCED';
  public morale = 78; // 20..100
  public tension = 16; // 0..100
  public cityIntegrity = 100; // 0..100
  public highScore = 0;

  public year = 1;
  public seasonIndex = 0;
  public seasonTimer = 0;
  public downstreamFlow = 0.65;
  public targetFlow = 0.42;

  public selectedTool: ToolId = 'SURVEY';
  public selectedTile: { col: number; row: number } | null = { col: 6, row: 4 };

  private nextEntityId = 1;
  private raidCooldown = 14;
  private floodWarnCooldown = 0;
  private elapsedTotal = 0;
  private pendingEvents: SimEvent[] = [];

  constructor() {
    this.resetWorld('title');
  }

  public resetWorld(nextScreen: ScreenState = 'playing'): void {
    this.screen = nextScreen;
    this.victory = false;
    this.endReason = '';
    this.paused = false;
    this.speedMultiplier = 1;
    this.grid = createInitialGrid();

    this.overseer = {
      col: 6,
      row: 4,
      targetCol: 6,
      targetRow: 4,
      x: 6,
      y: 4,
      facing: 1,
      actionTimer: 0,
    };

    // Start with 1 seasoned Spearman guarding the eastern approach
    this.spearmen = [
      {
        id: this.nextEntityId++,
        col: 12,
        row: 2,
        hp: 100,
        maxHp: 100,
        attackCooldown: 0,
        lungeTimer: 0,
      },
    ];
    this.raiders = [];
    this.siltCrews = [];

    this.barley = 140;
    this.totalHarvested = 0;
    this.labor = 48;
    this.taxRate = 'BALANCED';
    this.morale = 78;
    this.tension = 16;
    this.cityIntegrity = 100;

    this.year = 1;
    this.seasonIndex = 0;
    this.seasonTimer = 0;
    this.downstreamFlow = 0.65;
    this.targetFlow = SEASON_CONFIGS.SPRING.rivalDemand;

    this.selectedTool = 'SURVEY';
    this.selectedTile = { col: 6, row: 4 };
    this.raidCooldown = 16;
    this.floodWarnCooldown = 0;
    this.elapsedTotal = 0;
    this.pendingEvents = [];

    if (nextScreen === 'playing') {
      this.pushEvent({
        type: 'SEASON_CHANGE',
        text: 'Year 1 · Spring Flood — Tigris & Euphrates surge!',
      });
    }
  }

  public get currentSeason(): SeasonConfig {
    return SEASON_CONFIGS[SEASONS[this.seasonIndex]];
  }

  public consumeEvents(): SimEvent[] {
    if (this.pendingEvents.length === 0) return [];
    const copy = this.pendingEvents;
    this.pendingEvents = [];
    return copy;
  }

  private pushEvent(ev: SimEvent): void {
    this.pendingEvents.push(ev);
  }

  public getTile(col: number, row: number): TileData | null {
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
    return this.grid[row][col];
  }

  public getScore(): number {
    const seasonBonus = ((this.year - 1) * 4 + this.seasonIndex) * 75;
    const integrityBonus = Math.round(this.cityIntegrity * 4);
    const peaceBonus = Math.round((100 - this.tension) * 2);
    return Math.max(0, Math.round(this.totalHarvested * 3 + this.barley + seasonBonus + integrityBonus + peaceBonus));
  }

  public getSnapshot(): GameStateSnapshot {
    const score = this.getScore();
    return {
      screen: this.screen,
      victory: this.victory,
      endReason: this.endReason,
      score,
      highScore: Math.max(this.highScore, score),
      barley: Math.floor(this.barley),
      totalHarvested: Math.floor(this.totalHarvested),
      labor: Math.floor(this.labor),
      taxRate: this.taxRate,
      morale: Math.round(this.morale),
      tension: Math.round(this.tension),
      cityIntegrity: Math.round(this.cityIntegrity),
      year: this.year,
      maxYears: MAX_YEARS,
      season: SEASONS[this.seasonIndex],
      seasonProgress: Math.min(1, this.seasonTimer / SEASON_DURATION_SEC),
      downstreamFlow: Number(this.downstreamFlow.toFixed(2)),
      targetFlow: this.targetFlow,
      selectedTool: this.selectedTool,
      selectedTile: this.selectedTile ? { ...this.selectedTile } : null,
      speedMultiplier: this.speedMultiplier,
      activeRaiders: this.raiders.length,
      spearmanCount: this.spearmen.length,
      lives: Math.max(0, Math.ceil(this.cityIntegrity / 34)),
      player: {
        col: this.overseer.col,
        row: this.overseer.row,
        x: Number(this.overseer.x.toFixed(2)),
        y: Number(this.overseer.y.toFixed(2)),
      },
    };
  }

  public setTaxRate(rate: TaxRate): void {
    this.taxRate = rate;
  }

  public selectTool(tool: ToolId): void {
    if (tool === 'PAYOFF') {
      this.triggerPayoff();
      return;
    }
    this.selectedTool = tool;
  }

  public moveOverseerBy(dCol: number, dRow: number): void {
    const nc = Math.max(0, Math.min(GRID_COLS - 1, this.overseer.targetCol + dCol));
    const nr = Math.max(0, Math.min(GRID_ROWS - 1, this.overseer.targetRow + dRow));
    this.overseer.targetCol = nc;
    this.overseer.targetRow = nr;
    this.selectedTile = { col: nc, row: nr };
    if (dCol !== 0) this.overseer.facing = dCol > 0 ? 1 : -1;
  }

  public triggerPayoff(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.barley < COSTS.PAYOFF_BARLEY) {
      this.pushEvent({
        type: 'FLOOD_WARN',
        text: `Need ${COSTS.PAYOFF_BARLEY} Barley to send tribute!`,
        danger: true,
      });
      return false;
    }
    if (this.raiders.length === 0 && this.tension < 20) {
      this.pushEvent({
        type: 'PAYOFF',
        text: 'Rival city-state is already at peace.',
      });
      return false;
    }

    this.barley -= COSTS.PAYOFF_BARLEY;
    this.tension = Math.max(0, this.tension - 38);
    let repelled = 0;
    for (const r of this.raiders) {
      if (!r.retreating) {
        r.retreating = true;
        repelled++;
      }
    }
    this.pushEvent({
      type: 'PAYOFF',
      col: 12,
      row: 4,
      value: COSTS.PAYOFF_BARLEY,
      text:
        repelled > 0
          ? `Barley tribute accepted! ${repelled} raiders retreat.`
          : 'Barley tribute eases diplomatic tension.',
    });
    return true;
  }

  public applyToolAt(col: number, row: number): boolean {
    const tile = this.getTile(col, row);
    if (!tile) return false;

    this.selectedTile = { col, row };
    if (col !== this.overseer.targetCol) {
      this.overseer.facing = col > this.overseer.targetCol ? 1 : -1;
    }
    this.overseer.targetCol = col;
    this.overseer.targetRow = row;
    this.overseer.actionTimer = 0.45;

    if (this.screen !== 'playing') return true;

    const tool = this.selectedTool;

    if (tool === 'SURVEY') {
      // Smart convenience: clicking a gate while in Survey still inspects, or double-action via Gate tool
      return true;
    }

    if (tool === 'GATE') {
      if (tile.type !== 'GATE' && tile.type !== 'FRONTIER_GATE') {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: 'Select a Sluice Gate or Frontier Gate to toggle.',
        });
        return false;
      }
      if (tile.gateState === 'BROKEN') {
        if (this.labor < COSTS.REPAIR_GATE_LABOR) {
          this.pushEvent({
            type: 'FLOOD_WARN',
            text: `Need ${COSTS.REPAIR_GATE_LABOR} Labor to repair broken gate!`,
            danger: true,
          });
          return false;
        }
        this.labor -= COSTS.REPAIR_GATE_LABOR;
        tile.gateState = 'OPEN';
        tile.gateHp = 100;
        this.pushEvent({
          type: 'GATE_TOGGLE',
          col,
          row,
          text: 'Sluice gate repaired & opened!',
        });
        return true;
      }
      const order: GateState[] = ['OPEN', 'DIVERT', 'CLOSED'];
      const nextIdx = (order.indexOf(tile.gateState) + 1) % order.length;
      tile.gateState = order[nextIdx];
      this.pushEvent({
        type: 'GATE_TOGGLE',
        col,
        row,
        text: `Gate set to ${tile.gateState}`,
      });
      return true;
    }

    if (tool === 'LEVEE') {
      if (tile.type !== 'BANK') {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: 'Levee walls can only be built on clay bank tiles.',
        });
        return false;
      }
      if (tile.hasLevee && tile.leveeHp >= 95) {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: 'This mudbrick levee is already intact.',
        });
        return false;
      }
      if (this.labor < COSTS.LEVEE_LABOR) {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: `Need ${COSTS.LEVEE_LABOR} Labor to build a Levee Wall.`,
          danger: true,
        });
        return false;
      }
      this.labor -= COSTS.LEVEE_LABOR;
      tile.hasLevee = true;
      tile.leveeHp = 100;
      this.pushEvent({
        type: 'LEVEE_BUILT',
        col,
        row,
        text: 'Mudbrick Levee fortified!',
      });
      return true;
    }

    if (tool === 'SILT_CREW') {
      if (!isWaterTile(tile.type) || tile.type === 'RIVER_SOURCE') {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: 'Dispatch Silt Crews onto canal or gate tiles.',
        });
        return false;
      }
      if (tile.siltWorkRemaining > 0) {
        return false;
      }
      if (this.labor < COSTS.SILT_LABOR) {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: `Need ${COSTS.SILT_LABOR} Labor to dispatch a Silt Crew.`,
          danger: true,
        });
        return false;
      }
      this.labor -= COSTS.SILT_LABOR;
      tile.siltWorkRemaining = 2.4;
      this.siltCrews.push({
        id: this.nextEntityId++,
        col,
        row,
        remaining: 2.4,
        duration: 2.4,
      });
      this.pushEvent({
        type: 'SILT_DISPATCH',
        col,
        row,
        text: 'Silt-clearing crew dredging canal!',
      });
      return true;
    }

    if (tool === 'SPEARMAN') {
      if (tile.type !== 'BANK' && tile.type !== 'DESERT') {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: 'Station Spearmen on clay banks beside canals.',
        });
        return false;
      }
      if (this.spearmen.some((s) => s.col === col && s.row === row)) {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: 'A Spearman is already stationed here.',
        });
        return false;
      }
      if (this.spearmen.length >= MAX_SPEARMEN) {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: `Maximum ${MAX_SPEARMEN} Spearmen stationed.`,
        });
        return false;
      }
      if (this.labor < COSTS.SPEARMAN_LABOR || this.barley < COSTS.SPEARMAN_BARLEY) {
        this.pushEvent({
          type: 'FLOOD_WARN',
          text: `Need ${COSTS.SPEARMAN_LABOR} Labor & ${COSTS.SPEARMAN_BARLEY} Barley for a Spearman.`,
          danger: true,
        });
        return false;
      }
      this.labor -= COSTS.SPEARMAN_LABOR;
      this.barley -= COSTS.SPEARMAN_BARLEY;
      this.spearmen.push({
        id: this.nextEntityId++,
        col,
        row,
        hp: 100,
        maxHp: 100,
        attackCooldown: 0,
        lungeTimer: 0,
      });
      this.pushEvent({
        type: 'SPEARMAN_PLACED',
        col,
        row,
        text: 'Spearman stationed along canal!',
      });
      return true;
    }

    return false;
  }

  public step(rawDt: number): void {
    const dt = Math.min(rawDt, 0.1);
    this.elapsedTotal += dt;

    // Smooth overseer movement even on title screen
    this.updateOverseer(dt);

    if (this.screen === 'title') {
      // Gentle living water animation on title backdrop
      this.stepAmbientTitle(dt);
      return;
    }

    if (this.screen !== 'playing' || this.paused) return;

    const simDt = dt * this.speedMultiplier;

    this.updateSeason(simDt);
    this.updateEconomyAndTaxes(simDt);
    this.updateHydraulicsAndSilt(simDt);
    this.updateSiltCrews(simDt);
    this.updateFarms(simDt);
    this.updateDiplomacyAndRaids(simDt);
    this.updateCombat(simDt);
    this.checkWinLoss();
  }

  private stepAmbientTitle(dt: number): void {
    const wave = 0.72 + Math.sin(this.elapsedTotal * 1.4) * 0.12;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if (isWaterTile(t.type)) {
          t.waterLevel = wave;
        }
      }
    }
  }

  private updateOverseer(dt: number): void {
    const speed = 7.5;
    const dx = this.overseer.targetCol - this.overseer.x;
    const dy = this.overseer.targetRow - this.overseer.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 0.02) {
      const stepDist = Math.min(dist, speed * dt);
      this.overseer.x += (dx / dist) * stepDist;
      this.overseer.y += (dy / dist) * stepDist;
      this.overseer.col = Math.round(this.overseer.x);
      this.overseer.row = Math.round(this.overseer.y);
    } else {
      this.overseer.x = this.overseer.targetCol;
      this.overseer.y = this.overseer.targetRow;
      this.overseer.col = this.overseer.targetCol;
      this.overseer.row = this.overseer.targetRow;
    }
    if (this.overseer.actionTimer > 0) {
      this.overseer.actionTimer = Math.max(0, this.overseer.actionTimer - dt);
    }
  }

  private updateSeason(dt: number): void {
    this.seasonTimer += dt;
    if (this.seasonTimer >= SEASON_DURATION_SEC) {
      this.seasonTimer -= SEASON_DURATION_SEC;
      this.seasonIndex++;
      if (this.seasonIndex >= SEASONS.length) {
        this.seasonIndex = 0;
        this.year++;
        if (this.year > MAX_YEARS) {
          this.year = MAX_YEARS;
          this.seasonIndex = SEASONS.length - 1;
          this.finishGame(true, 'You guided Sumer through four Tigris-Euphrates flood cycles with thriving granaries!');
          return;
        }
      }
      const cfg = this.currentSeason;
      this.targetFlow = cfg.rivalDemand;
      this.pushEvent({
        type: 'SEASON_CHANGE',
        text: `Year ${this.year} · ${cfg.label}${cfg.id === 'SPRING' ? ' — Flood surge incoming!' : ''}`,
        danger: cfg.id === 'SPRING',
      });
    }
  }

  private updateEconomyAndTaxes(dt: number): void {
    const season = this.currentSeason;
    const winterLaborBonus = season.id === 'WINTER' ? 1.3 : 1.0;

    let laborGain = 3.8;
    let barleyTax = 0.25;
    let moraleTarget = 76;

    if (this.taxRate === 'LOW') {
      laborGain = 2.2;
      barleyTax = 0;
      moraleTarget = 96;
    } else if (this.taxRate === 'HEAVY') {
      laborGain = 6.2;
      barleyTax = 0.85;
      moraleTarget = 42;
    }

    this.labor = Math.min(120, this.labor + laborGain * winterLaborBonus * dt);
    this.morale += (moraleTarget - this.morale) * Math.min(1, dt * 0.18);

    // City consumption + small spearman upkeep
    const cityConsumption = 1.05 + this.spearmen.length * 0.24;
    this.barley = Math.max(0, this.barley + (barleyTax - cityConsumption) * dt);
  }

  private updateHydraulicsAndSilt(dt: number): void {
    const season = this.currentSeason;
    const surgePulse =
      season.id === 'SPRING' ? 1.0 + 0.16 * Math.sin(this.elapsedTotal * 1.1) : 1.0;
    const baseInflow = season.inflow * surgePulse;

    // Reset overflow flags
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        this.grid[r][c].overflowing = false;
      }
    }

    // Set river source heads
    this.grid[1][0].waterLevel = baseInflow;
    this.grid[7][0].waterLevel = baseInflow;

    // Propagate water west-to-east along Tigris (row 1) and Euphrates (row 7)
    for (const mainRow of [1, 7]) {
      let flow = baseInflow;
      for (let col = 1; col < GRID_COLS; col++) {
        const tile = this.grid[mainRow][col];
        // Silt restricts flow and backs up pressure
        const siltFactor = 1 - (tile.silt / 100) * 0.48;
        let gatePass = 1.0;

        if (tile.type === 'GATE' || tile.type === 'FRONTIER_GATE') {
          if (tile.gateState === 'CLOSED') gatePass = 0.06;
          else if (tile.gateState === 'DIVERT') gatePass = 0.52;
          else if (tile.gateState === 'BROKEN') gatePass = 1.15;
        }

        // Local water height rises when silt or closed gate backs up incoming flow
        const localHeight = flow * (1 + (tile.silt / 100) * 0.42 + (tile.gateState === 'CLOSED' ? 0.22 : 0));
        tile.waterLevel += (localHeight - tile.waterLevel) * Math.min(1, dt * 3.5);

        // Accumulate silt when water is flowing
        if (tile.type !== 'RIVER_SOURCE' && tile.siltWorkRemaining <= 0) {
          const siltAdd = season.siltRate * (0.45 + flow * 0.55) * dt;
          tile.silt = Math.min(100, tile.silt + siltAdd);
        }

        // Overflow check: high silt or heavy backed-up flood surge causes bank spillover
        if (tile.waterLevel > 1.38 || (tile.silt >= 72 && tile.waterLevel > 0.8)) {
          tile.overflowing = true;
        }

        // Flow continues downstream
        flow = Math.max(0, flow * siltFactor * gatePass * 0.985);
      }
    }

    // Propagate vertical cross-canals (cols 3, 7, 10) & central royal canal (row 4)
    const crossCols = [3, 7, 10];
    for (const col of crossCols) {
      const northHead = this.grid[1][col].waterLevel;
      const southHead = this.grid[7][col].waterLevel;
      // Check if adjacent upstream gate is diverting (boosts cross-canal!)
      const leftNorth = this.getTile(col - 1, 1);
      const leftSouth = this.getTile(col - 1, 7);
      const divertBoost =
        (leftNorth?.gateState === 'DIVERT' ? 0.28 : 0) +
        (leftSouth?.gateState === 'DIVERT' ? 0.28 : 0);

      for (let row = 2; row <= 6; row++) {
        const tile = this.grid[row][col];
        if (!isWaterTile(tile.type)) continue;
        const distN = row - 1;
        const distS = 7 - row;
        const rawLevel =
          Math.max(northHead * (1 - distN * 0.1), southHead * (1 - distS * 0.1)) + divertBoost * 0.5;
        const siltBack = rawLevel * (1 + (tile.silt / 100) * 0.32);
        tile.waterLevel += (siltBack - tile.waterLevel) * Math.min(1, dt * 3.0);

        if (tile.siltWorkRemaining <= 0) {
          tile.silt = Math.min(100, tile.silt + season.siltRate * 0.78 * (0.4 + tile.waterLevel * 0.5) * dt);
        }
        if (tile.waterLevel > 1.22 || (tile.silt >= 76 && tile.waterLevel > 0.72)) {
          tile.overflowing = true;
        }
      }
    }

    // Central Royal Canal (row 4, cols 3..10)
    for (let col = 4; col <= 9; col++) {
      const tile = this.grid[4][col];
      if (!isWaterTile(tile.type)) continue;
      const left = this.grid[4][col - 1];
      const right = this.grid[4][col + 1];
      let target = Math.max(left.waterLevel, right.waterLevel) * 0.94;
      if (tile.type === 'GATE' && tile.gateState === 'CLOSED') {
        target *= 0.25;
      }
      tile.waterLevel += (target - tile.waterLevel) * Math.min(1, dt * 3.0);
      if (tile.siltWorkRemaining <= 0) {
        tile.silt = Math.min(100, tile.silt + season.siltRate * 0.7 * dt);
      }
      if (tile.waterLevel > 1.22 || (tile.silt >= 76 && tile.waterLevel > 0.72)) {
        tile.overflowing = true;
      }
    }

    // Measure downstream outflow at the two Frontier Gates (col 13, rows 1 & 7)
    const northOut = this.grid[1][13];
    const southOut = this.grid[7][13];
    const gateMult = (t: TileData) =>
      t.gateState === 'CLOSED' ? 0.05 : t.gateState === 'DIVERT' ? 0.55 : 1.0;
    this.downstreamFlow =
      (northOut.waterLevel * gateMult(northOut) + southOut.waterLevel * gateMult(southOut)) * 0.5;

    // Apply overflow flooding & levee protection
    if (this.floodWarnCooldown > 0) this.floodWarnCooldown -= dt;
    let anyFloodThisTick = false;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.grid[r][c];
        if (!tile.overflowing) continue;

        const neighbors = [
          this.getTile(c, r - 1),
          this.getTile(c, r + 1),
          this.getTile(c - 1, r),
          this.getTile(c + 1, r),
        ];

        for (const n of neighbors) {
          if (!n) continue;
          if (n.type === 'BANK' && n.hasLevee) {
            // Levee absorbs flood surge!
            n.leveeHp = Math.max(0, n.leveeHp - 4.5 * dt);
            if (n.leveeHp <= 0) {
              n.hasLevee = false;
              this.pushEvent({
                type: 'FLOOD_WARN',
                col: n.col,
                row: n.row,
                text: 'A mudbrick levee crumbled under floodwaters!',
                danger: true,
              });
            }
          } else if (n.type === 'FARM') {
            // Check if a neighboring bank levee shields this farm? Direct canal adjacency floods unless silt cleared
            n.moisture = Math.min(125, n.moisture + 24 * dt);
            n.flooded = true;
            anyFloodThisTick = true;
          } else if (n.type === 'ZIGGURAT') {
            // Floodwater reaches Ziggurat storehouse!
            this.cityIntegrity = Math.max(0, this.cityIntegrity - 3.8 * dt);
            anyFloodThisTick = true;
          }
        }
      }
    }

    if (anyFloodThisTick && this.floodWarnCooldown <= 0) {
      this.floodWarnCooldown = 7.5;
      this.pushEvent({
        type: 'FLOOD_WARN',
        text: 'Silted canals are overflowing! Dispatch Silt Crews or build Levees.',
        danger: true,
      });
    }
  }

  private updateSiltCrews(dt: number): void {
    for (let i = this.siltCrews.length - 1; i >= 0; i--) {
      const crew = this.siltCrews[i];
      crew.remaining -= dt;
      const tile = this.getTile(crew.col, crew.row);
      if (tile) {
        tile.siltWorkRemaining = Math.max(0, crew.remaining);
        tile.silt = Math.max(0, tile.silt - 38 * dt);
      }

      if (crew.remaining <= 0) {
        // Clear target tile and reduce adjacent canal silt
        if (tile) {
          tile.silt = 0;
          tile.siltWorkRemaining = 0;
          const adj = [
            this.getTile(crew.col - 1, crew.row),
            this.getTile(crew.col + 1, crew.row),
            this.getTile(crew.col, crew.row - 1),
            this.getTile(crew.col, crew.row + 1),
          ];
          for (const a of adj) {
            if (a && isWaterTile(a.type) && a.type !== 'RIVER_SOURCE') {
              a.silt = Math.max(0, a.silt - 48);
            }
          }
        }
        this.pushEvent({
          type: 'SILT_CLEARED',
          col: crew.col,
          row: crew.row,
          text: 'Canal dredged!',
        });
        this.siltCrews.splice(i, 1);
      }
    }
  }

  private updateFarms(dt: number): void {
    const season = this.currentSeason;
    const moraleMult = 0.65 + (this.morale / 100) * 0.6;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.grid[r][c];
        if (tile.type !== 'FARM') continue;

        // Gather water seepage from orthogonal + diagonal nearby canals/gates
        let irrigation = 0;
        const dirs = [
          [0, -1],
          [0, 1],
          [-1, 0],
          [1, 0],
        ];
        for (const [dc, dr] of dirs) {
          const n = this.getTile(c + dc, r + dr);
          if (!n || !isWaterTile(n.type)) continue;
          const divertBonus = n.gateState === 'DIVERT' ? 1.85 : n.gateState === 'CLOSED' ? 0.35 : 1.0;
          irrigation += n.waterLevel * divertBonus * 5.2;
        }
        // Also gentle seepage from diagonal diverting gates
        for (const [dc, dr] of [
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ]) {
          const n = this.getTile(c + dc, r + dr);
          if (n && (n.type === 'GATE' || n.type === 'CANAL')) {
            const mult = n.gateState === 'DIVERT' ? 2.4 : 0.7;
            irrigation += n.waterLevel * mult;
          }
        }

        const drain = tile.flooded ? season.evapRate * 2.2 : season.evapRate;
        tile.moisture = Math.max(0, Math.min(120, tile.moisture + (irrigation - drain) * dt));

        if (tile.moisture > 96) {
          tile.flooded = true;
        } else if (tile.moisture < 84) {
          tile.flooded = false;
        }

        if (tile.flooded) {
          // Standing floodwater damages crops
          tile.cropGrowth = Math.max(0, tile.cropGrowth - 12 * dt);
        } else if (tile.moisture >= 28 && tile.moisture <= 90) {
          // Lush irrigated growth!
          const growthRate = 4.6 * season.cropMult * moraleMult;
          tile.cropGrowth += growthRate * dt;
          if (tile.cropGrowth >= 100) {
            tile.cropGrowth = 8;
            const harvestYield = Math.round((season.id === 'AUTUMN' ? 24 : 18) * (0.85 + (this.morale / 100) * 0.3));
            this.barley += harvestYield;
            this.totalHarvested += harvestYield;
            this.pushEvent({
              type: 'HARVEST',
              col: c,
              row: r,
              value: harvestYield,
              text: `+${harvestYield} Barley`,
            });
          }
        } else if (tile.moisture < 24) {
          // Parched earth withers crops
          tile.cropGrowth = Math.max(0, tile.cropGrowth - 4.2 * dt);
        }
      }
    }
  }

  private updateDiplomacyAndRaids(dt: number): void {
    const deficit = this.targetFlow - this.downstreamFlow;
    if (deficit > 0.04) {
      // Hoarding water upstream angers rival city-state!
      this.tension = Math.min(100, this.tension + deficit * 14.5 * dt);
    } else {
      // Generous downstream flow eases tension
      const surplus = Math.min(0.4, -deficit + 0.05);
      this.tension = Math.max(0, this.tension - surplus * 6.5 * dt);
    }

    if (this.raidCooldown > 0) {
      this.raidCooldown -= dt;
    }

    // Spawn a raiding party if tension is high
    if (this.tension >= 72 && this.raidCooldown <= 0 && this.raiders.length < 4) {
      this.raidCooldown = 22;
      const laneRow = this.year % 2 === 1 ? 1 : 7;
      const count = this.year >= 3 ? 3 : 2;
      for (let i = 0; i < count; i++) {
        this.raiders.push({
          id: this.nextEntityId++,
          x: GRID_COLS - 0.1 + i * 0.55,
          y: laneRow + (i % 2 === 0 ? -0.18 : 0.18),
          laneRow,
          hp: 65 + this.year * 10,
          maxHp: 65 + this.year * 10,
          retreating: false,
          attackCooldown: 0,
          targetCol: GRID_COLS - 1,
          targetRow: laneRow,
        });
      }
      this.pushEvent({
        type: 'RAID_START',
        col: GRID_COLS - 1,
        row: laneRow,
        text: 'Rival raiders march on your frontier gates! Defend or Payoff!',
        danger: true,
      });
    }
  }

  private updateCombat(dt: number): void {
    // Update spearmen cooldowns and lunge timers
    for (const sp of this.spearmen) {
      if (sp.attackCooldown > 0) sp.attackCooldown = Math.max(0, sp.attackCooldown - dt);
      if (sp.lungeTimer > 0) sp.lungeTimer = Math.max(0, sp.lungeTimer - dt);
    }

    for (let i = this.raiders.length - 1; i >= 0; i--) {
      const r = this.raiders[i];
      if (r.attackCooldown > 0) r.attackCooldown = Math.max(0, r.attackCooldown - dt);

      if (r.retreating) {
        r.x += 1.65 * dt;
        if (r.x > GRID_COLS + 0.6) {
          this.raiders.splice(i, 1);
        }
        continue;
      }

      // Check for nearby Spearman engagement
      let nearestSpearman: SpearmanEntity | null = null;
      let bestDist = 1.75;
      for (const sp of this.spearmen) {
        const d = Math.hypot(sp.col - r.x, sp.row - r.y);
        if (d < bestDist) {
          bestDist = d;
          nearestSpearman = sp;
        }
      }

      if (nearestSpearman) {
        // Engage in melee
        if (nearestSpearman.attackCooldown <= 0) {
          nearestSpearman.attackCooldown = 0.75;
          nearestSpearman.lungeTimer = 0.25;
          r.hp -= 28;
          this.pushEvent({
            type: 'CLASH',
            col: Math.round(r.x),
            row: Math.round(r.y),
          });
        }
        if (r.attackCooldown <= 0) {
          r.attackCooldown = 1.05;
          nearestSpearman.hp -= 12;
        }

        if (nearestSpearman.hp <= 0) {
          this.spearmen = this.spearmen.filter((s) => s.id !== nearestSpearman!.id);
        }
        if (r.hp <= 0) {
          this.raiders.splice(i, 1);
          this.tension = Math.max(0, this.tension - 8);
          this.pushEvent({
            type: 'RAIDER_DEFEATED',
            col: Math.round(r.x),
            row: Math.round(r.y),
            text: 'Raider repelled!',
          });
          continue;
        }
        continue;
      }

      // Otherwise march west along the canal toward frontier gate -> inner gate -> ziggurat
      const targetGate = this.findRaiderTarget(r);
      const dx = targetGate.col - r.x;
      const dy = targetGate.row - r.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 0.35) {
        const moveSpeed = 0.92;
        r.x += (dx / dist) * moveSpeed * dt;
        r.y += (dy / dist) * moveSpeed * dt;
      } else {
        // Attack target gate or ziggurat!
        if (r.attackCooldown <= 0) {
          r.attackCooldown = 1.0;
          const targetTile = this.getTile(targetGate.col, targetGate.row);
          if (targetTile && (targetTile.type === 'FRONTIER_GATE' || targetTile.type === 'GATE')) {
            targetTile.gateHp = Math.max(0, targetTile.gateHp - 26);
            this.pushEvent({
              type: 'CLASH',
              col: targetTile.col,
              row: targetTile.row,
            });
            if (targetTile.gateHp <= 0) {
              targetTile.gateState = 'BROKEN';
              this.cityIntegrity = Math.max(0, this.cityIntegrity - 10);
              this.pushEvent({
                type: 'GATE_BROKEN',
                col: targetTile.col,
                row: targetTile.row,
                text: 'Raiders smashed a sluice gate!',
                danger: true,
              });
            }
          } else if (targetTile && targetTile.type === 'ZIGGURAT') {
            this.cityIntegrity = Math.max(0, this.cityIntegrity - 12);
            this.barley = Math.max(0, this.barley - 14);
            this.pushEvent({
              type: 'CLASH',
              col: targetTile.col,
              row: targetTile.row,
              text: 'Raiders pillage the granary!',
              danger: true,
            });
          }
        }
      }
    }
  }

  private findRaiderTarget(r: RaiderEntity): { col: number; row: number } {
    // First smash frontier gate on their lane if intact
    const frontier = this.getTile(GRID_COLS - 1, r.laneRow);
    if (frontier && frontier.gateState !== 'BROKEN') {
      return { col: frontier.col, row: frontier.row };
    }
    // Next smash inner gate at col 12 or col 8 on their lane
    for (const c of [12, 8, 6]) {
      const g = this.getTile(c, r.laneRow);
      if (g && g.type === 'GATE' && g.gateState !== 'BROKEN') {
        return { col: g.col, row: g.row };
      }
    }
    // Finally march on the Ziggurat storehouse
    return { col: 12, row: 4 };
  }

  private checkWinLoss(): void {
    if (this.barley <= 0) {
      this.finishGame(false, 'The city barley storehouses ran dry. Famine ended your stewardship.');
      return;
    }
    if (this.cityIntegrity <= 0) {
      this.finishGame(false, 'Floodwaters and raiders overwhelmed the ziggurat storehouse.');
      return;
    }
  }

  private finishGame(victory: boolean, reason: string): void {
    this.screen = 'gameover';
    this.victory = victory;
    this.endReason = reason;
    const finalScore = this.getScore();
    if (finalScore > this.highScore) {
      this.highScore = finalScore;
    }
    this.pushEvent({
      type: 'GAME_END',
      text: reason,
      danger: !victory,
    });
  }
}
