import {
  EARLY_DRY_END,
  FESTIVAL_COOLDOWN_SEC,
  FESTIVAL_DURATION_SEC,
  FESTIVAL_MORALE_REQ,
  FESTIVAL_WATER_REQ,
  GRID_COLS,
  GRID_ROWS,
  HARVEST_GOAL_PER_YEAR,
  INITIAL_MAP,
  MONSOON_END,
  OFFERING_COOLDOWN_SEC,
  OFFERING_WATER_COST,
  SEASON_INFO,
  TILE_CAPACITIES,
  TOOL_COSTS,
  TRIUMPH_POP_GOAL,
  YEAR_DURATION_SEC,
  charToTileType,
} from './constants';
import type {
  FestivalBoat,
  GameStateSnapshot,
  ScreenMode,
  SeasonId,
  SimEvent,
  TileData,
  TileType,
  ToolId,
} from './types';

const DIRS: ReadonlyArray<[number, number]> = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

const PLOTS_PER_ROYAL_HARVEST = 8;

export class AngkorSimulation {
  public grid: TileData[][] = [];
  public screen: ScreenMode = 'title';
  public year = 1;
  public yearTimer = 0;
  public season: SeasonId = 'monsoon';

  public harvestsThisYear = 0;
  public totalHarvests = 0;
  private harvestPlotCounter = 0;

  public population = 180;
  public morale = 78;
  public stone = 140;
  public score = 0;

  public paused = false;
  public speed: 1 | 2 = 1;
  public selectedTool: ToolId = 'canal';

  public siltSurgeTimer = 0;
  public siltSurgeCleared = 0;
  private nextSiltSurgeIn = 18;

  public offeringCooldown = 0;
  public festivalCooldown = 0;
  public festivalTimer = 0;
  public boats: FestivalBoat[] = [];
  private nextBoatId = 1;

  public triumphShown = false;
  private floodWarnCooldown = 0;

  public events: SimEvent[] = [];

  constructor() {
    this.reset('title');
  }

  public reset(screen: ScreenMode = 'playing'): void {
    this.screen = screen;
    this.year = 1;
    this.yearTimer = 0;
    this.season = 'monsoon';
    this.harvestsThisYear = 0;
    this.totalHarvests = 0;
    this.harvestPlotCounter = 0;
    this.population = 180;
    this.morale = 78;
    this.stone = 140;
    this.score = 0;
    this.paused = false;
    this.speed = 1;
    this.selectedTool = 'canal';
    this.siltSurgeTimer = 0;
    this.siltSurgeCleared = 0;
    this.nextSiltSurgeIn = 18;
    this.offeringCooldown = 0;
    this.festivalCooldown = 0;
    this.festivalTimer = 0;
    this.boats = [];
    this.triumphShown = false;
    this.floodWarnCooldown = 0;
    this.events = [];

    this.grid = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      const row: TileData[] = [];
      const line = INITIAL_MAP[r] ?? '.'.repeat(GRID_COLS);
      for (let c = 0; c < GRID_COLS; c++) {
        const type = charToTileType(line[c] ?? '.');
        const cap = TILE_CAPACITIES[type];
        const initialWater =
          type === 'river_source'
            ? cap * 0.85
            : type === 'canal' || type === 'sluice'
              ? cap * 0.48
              : type === 'baray'
                ? cap * 0.32
                : type === 'temple'
                  ? cap * 0.55
                  : 0;
        row.push({
          col: c,
          row: r,
          type,
          water: initialWater,
          capacity: cap,
          silt: type === 'canal' && r <= 2 ? 12 : 0,
          gateOpen: true,
          moisture: type === 'paddy' ? 42 : 0,
          growth: type === 'paddy' ? 22 + ((c * 7 + r * 11) % 30) : 0,
          floodAlert: 0,
          templeHealth: type === 'temple' ? 88 : 100,
          flowX: 0,
          flowY: 0,
        });
      }
      this.grid.push(row);
    }
  }

  public getTile(col: number, row: number): TileData | null {
    if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) return null;
    return this.grid[row][col];
  }

  public isWaterway(tile: TileData): boolean {
    return (
      tile.type === 'river_source' ||
      tile.type === 'canal' ||
      tile.type === 'baray' ||
      tile.type === 'sluice'
    );
  }

  public canFlowThrough(tile: TileData): boolean {
    if (tile.type === 'sluice') return tile.gateOpen;
    return (
      tile.type === 'river_source' ||
      tile.type === 'canal' ||
      tile.type === 'baray' ||
      tile.type === 'temple'
    );
  }

  public getTotalWaterReserves(): number {
    let total = 0;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if (t.type === 'canal' || t.type === 'baray' || t.type === 'sluice') {
          total += t.water;
        }
      }
    }
    return Math.round(total);
  }

  public applyTool(
    col: number,
    row: number,
    tool: ToolId = this.selectedTool,
    isDrag = false
  ): { ok: boolean; action: string; message?: string } {
    if (this.screen !== 'playing') return { ok: false, action: 'none' };
    const tile = this.getTile(col, row);
    if (!tile) return { ok: false, action: 'none' };

    // Clicking an existing sluice gate with canal or sluice tool toggles it (only on fresh click, not drag)
    if (!isDrag && tile.type === 'sluice' && (tool === 'sluice' || tool === 'canal')) {
      tile.gateOpen = !tile.gateOpen;
      return {
        ok: true,
        action: 'toggle_sluice',
        message: tile.gateOpen ? 'Sluice Opened' : 'Sluice Closed',
      };
    }

    if (tool === 'dredge') {
      if (
        (tile.type === 'canal' || tile.type === 'baray' || tile.type === 'sluice') &&
        tile.silt >= 6
      ) {
        const heavy = tile.silt >= 35;
        tile.silt = 0;
        tile.floodAlert = Math.max(0, tile.floodAlert - 0.5);
        if (heavy) {
          this.stone += 4;
          this.score += 10;
        }
        if (this.siltSurgeTimer > 0) {
          this.siltSurgeCleared++;
          if (this.siltSurgeCleared >= 3) {
            this.siltSurgeTimer = 0;
            this.siltSurgeCleared = 0;
            this.stone += 20;
            this.morale = Math.min(100, this.morale + 6);
            this.score += 60;
            this.pushEvent({
              type: 'silt_cleared',
              message: 'Northern channels dredged! Upstream silt surge contained (+20 Stone, +6% Morale).',
              severity: 'celebrate',
            });
          }
        }
        return { ok: true, action: 'dredge', message: heavy ? 'Dredged! +4 Stone' : 'Silt Cleared' };
      }
      return { ok: false, action: 'none' };
    }

    if (tool === 'demolish') {
      if (tile.type === 'canal' || tile.type === 'baray' || tile.type === 'sluice') {
        const refund = Math.floor(TOOL_COSTS[tile.type] * 0.5);
        tile.type = 'meadow';
        tile.water = 0;
        tile.capacity = 0;
        tile.silt = 0;
        tile.gateOpen = true;
        tile.floodAlert = 0;
        this.stone += refund;
        return { ok: true, action: 'demolish', message: `+${refund} Stone` };
      }
      return { ok: false, action: 'none' };
    }

    // Build tools: canal, baray, sluice
    const cost = TOOL_COSTS[tool];
    const canReplace =
      tile.type === 'meadow' ||
      (tool === 'sluice' && tile.type === 'canal') ||
      (tool === 'baray' && tile.type === 'canal');

    if (!canReplace) return { ok: false, action: 'none' };
    if (this.stone < cost) {
      return { ok: false, action: 'no_stone', message: `Need ${cost} Stone` };
    }

    const preserveWater = tile.water;
    const preserveSilt = tile.silt * 0.5;
    tile.type = tool;
    tile.capacity = TILE_CAPACITIES[tool];
    tile.water = Math.min(tile.capacity, preserveWater);
    tile.silt = preserveSilt;
    tile.gateOpen = true;
    tile.floodAlert = 0;
    this.stone -= cost;
    this.score += 5;

    return {
      ok: true,
      action: `build_${tool}`,
      message: tool === 'baray' ? 'Baray Built' : tool === 'sluice' ? 'Sluice Gate Built' : undefined,
    };
  }

  public triggerOffering(): boolean {
    if (this.screen !== 'playing' || this.offeringCooldown > 0) return false;
    const reserves = this.getTotalWaterReserves();
    if (reserves < OFFERING_WATER_COST) return false;

    this.consumeWater(OFFERING_WATER_COST);
    this.offeringCooldown = OFFERING_COOLDOWN_SEC;
    this.morale = Math.min(100, this.morale + 18);
    this.stone += 25;
    this.score += 80;

    // Hydrate temple moats
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if (t.type === 'temple') {
          t.water = Math.min(t.capacity, t.water + 40);
          t.templeHealth = Math.min(100, t.templeHealth + 15);
        }
      }
    }

    this.pushEvent({
      type: 'offering',
      message: 'Temple Offering blessed Angkor! +18% Morale, +25 Stone.',
      severity: 'celebrate',
    });
    return true;
  }

  public triggerFestival(): boolean {
    if (this.screen !== 'playing' || this.festivalCooldown > 0) return false;
    const reserves = this.getTotalWaterReserves();
    if (reserves < FESTIVAL_WATER_REQ || this.morale < FESTIVAL_MORALE_REQ) return false;

    this.consumeWater(90);
    this.festivalCooldown = FESTIVAL_COOLDOWN_SEC;
    this.festivalTimer = FESTIVAL_DURATION_SEC;
    this.morale = Math.min(100, this.morale + 20);
    this.population += 120;
    this.stone += 60;
    this.score += 250;

    this.spawnFestivalBoats();

    this.pushEvent({
      type: 'festival',
      message: 'Water Festival Boat Races unite the districts! +120 Pop, +20% Morale, +60 Stone!',
      severity: 'celebrate',
    });
    return true;
  }

  private consumeWater(amount: number): void {
    const total = this.getTotalWaterReserves();
    if (total <= 0) return;
    const ratio = Math.min(1, amount / total);
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if (t.type === 'canal' || t.type === 'baray' || t.type === 'sluice') {
          t.water = Math.max(0, t.water * (1 - ratio));
        }
      }
    }
  }

  private spawnFestivalBoats(): void {
    this.boats = [];
    // Find connected waterway paths for racing boats
    const waterways: TileData[] = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if ((t.type === 'canal' || t.type === 'baray' || t.type === 'sluice') && t.water > 10) {
          waterways.push(t);
        }
      }
    }
    if (waterways.length === 0) return;

    // Build up to 3 distinct walks through connected waterways
    const boatCount = Math.min(3, Math.max(1, Math.floor(waterways.length / 4)));
    for (let b = 0; b < boatCount; b++) {
      const start = waterways[(b * 5) % waterways.length];
      const path: Array<{ col: number; row: number }> = [{ col: start.col, row: start.row }];
      let curr = start;
      let prevKey = '';
      for (let step = 0; step < 26; step++) {
        const neighbors: TileData[] = [];
        for (const [dc, dr] of DIRS) {
          const n = this.getTile(curr.col + dc, curr.row + dr);
          if (n && (n.type === 'canal' || n.type === 'baray' || (n.type === 'sluice' && n.gateOpen))) {
            neighbors.push(n);
          }
        }
        if (neighbors.length === 0) break;
        const filtered = neighbors.filter((n) => `${n.col},${n.row}` !== prevKey);
        const pool = filtered.length > 0 ? filtered : neighbors;
        const next = pool[(step + b * 3) % pool.length];
        prevKey = `${curr.col},${curr.row}`;
        path.push({ col: next.col, row: next.row });
        curr = next;
      }
      if (path.length >= 2) {
        this.boats.push({
          id: this.nextBoatId++,
          path,
          progress: 0,
          speed: 2.2 + b * 0.35,
          x: path[0].col,
          y: path[0].row,
          angle: 0,
        });
      }
    }
  }

  public step(rawDt: number): void {
    const dt = Math.min(0.1, Math.max(0, rawDt));
    if (dt <= 0) return;

    // Animate title screen gently in background without changing win/loss
    if (this.screen === 'title') {
      this.stepHydraulics(dt * 0.55, true);
      return;
    }

    if (this.screen !== 'playing' || this.paused) return;

    const simDt = dt * this.speed;

    // Cooldowns
    this.offeringCooldown = Math.max(0, this.offeringCooldown - simDt);
    this.festivalCooldown = Math.max(0, this.festivalCooldown - simDt);
    this.floodWarnCooldown = Math.max(0, this.floodWarnCooldown - simDt);

    if (this.festivalTimer > 0) {
      this.festivalTimer = Math.max(0, this.festivalTimer - simDt);
      this.updateBoats(simDt);
      if (this.festivalTimer <= 0) {
        this.boats = [];
      }
    }

    // Seasonal clock
    this.yearTimer += simDt;
    if (this.yearTimer >= YEAR_DURATION_SEC) {
      this.yearTimer -= YEAR_DURATION_SEC;
      this.completeYear();
    }

    const progress = this.yearTimer / YEAR_DURATION_SEC;
    if (progress < MONSOON_END) {
      this.season = 'monsoon';
    } else if (progress < EARLY_DRY_END) {
      this.season = 'early_dry';
    } else {
      this.season = 'late_dry';
    }

    // Upstream Deforestation / Silt Surge events
    if (this.siltSurgeTimer > 0) {
      this.siltSurgeTimer = Math.max(0, this.siltSurgeTimer - simDt);
    } else {
      this.nextSiltSurgeIn -= simDt;
      if (this.nextSiltSurgeIn <= 0 && this.season === 'monsoon') {
        this.siltSurgeTimer = 14;
        this.siltSurgeCleared = 0;
        this.nextSiltSurgeIn = 34;
        this.pushEvent({
          type: 'silt_surge',
          message: 'Upstream Deforestation! Heavy silt entering northern canals — use Dredge!',
          severity: 'alert',
        });
      }
    }

    // Hydraulic & Statecraft step
    this.stepHydraulics(simDt, false);
    this.stepPaddiesAndTemples(simDt);

    // Check Triumph milestone (once per run, allows endless play)
    if (!this.triumphShown && this.population >= TRIUMPH_POP_GOAL && this.totalHarvests >= 3) {
      this.triumphShown = true;
      this.score += 500;
      this.pushEvent({
        type: 'triumph',
        message: 'Royal Triumph! Angkor flourishes as a grand hydraulic metropolis!',
        severity: 'celebrate',
      });
    }

    // Check Game Over
    if (this.morale <= 0) {
      this.morale = 0;
      this.screen = 'gameover';
      this.pushEvent({
        type: 'gameover',
        message: 'Citizen morale collapsed. The reservoirs of Angkor have run silent.',
        severity: 'alert',
      });
    }
  }

  private completeYear(): void {
    const metGoal = this.harvestsThisYear >= HARVEST_GOAL_PER_YEAR;
    if (metGoal) {
      this.stone += 50;
      this.population += 65;
      this.morale = Math.min(100, this.morale + 10);
      this.score += 300;
      this.pushEvent({
        type: 'year_complete',
        message: `Year ${this.year} Mandate Fulfilled! (${this.harvestsThisYear}/3 Harvests) +50 Stone, +65 Pop!`,
        severity: 'celebrate',
      });
    } else {
      this.morale = Math.max(0, this.morale - 12);
      this.stone += 15;
      this.pushEvent({
        type: 'year_complete',
        message: `Year ${this.year} ended with ${this.harvestsThisYear}/3 Harvests. Store more Baray water for the Dry Season!`,
        severity: 'alert',
      });
    }
    this.year += 1;
    this.harvestsThisYear = 0;
  }

  private stepHydraulics(dt: number, titleDemo: boolean): void {
    const seasonCfg = SEASON_INFO[this.season];
    const surgeMult = this.siltSurgeTimer > 0 ? 3.2 : 1.0;

    // 1. River inflow & evaporation & silt accumulation
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        t.flowX *= 0.85;
        t.flowY *= 0.85;
        t.floodAlert = Math.max(0, t.floodAlert - dt * 0.45);

        if (t.type === 'river_source') {
          t.water = Math.min(t.capacity * 1.15, t.water + seasonCfg.inflowPerSource * dt);
        } else if (t.type === 'canal' || t.type === 'baray' || t.type === 'sluice') {
          // Evaporation
          t.water = Math.max(0, t.water - seasonCfg.evaporation * dt);

          // South edge spillway drainage
          if (r === GRID_ROWS - 1 && (t.type === 'canal' || (t.type === 'sluice' && t.gateOpen))) {
            if (t.water > t.capacity * 0.45) {
              const vent = (t.water - t.capacity * 0.45) * 2.2 * dt;
              t.water -= vent;
              t.flowY += 0.4;
            }
          }

          // Silt accumulation (heavier near north catchment rivers and during monsoon/surges)
          if (!titleDemo && t.water > 12) {
            const northFactor = Math.max(0.35, 1.35 - r * 0.11);
            const rate = seasonCfg.siltRate * northFactor * surgeMult * (t.type === 'baray' ? 0.45 : 1.0);
            t.silt = Math.min(100, t.silt + rate * dt);
          }
        }
      }
    }

    // 2. Water diffusion between orthogonally connected waterways
    const delta: number[][] = Array.from({ length: GRID_ROWS }, () => new Array(GRID_COLS).fill(0));

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const a = this.grid[r][c];
        if (!this.canFlowThrough(a) || a.capacity <= 0) continue;

        const aRatio = a.water / a.capacity;
        const aConduct = Math.max(0.18, 1 - a.silt / 125);

        // Only check right and down neighbors to avoid double-counting pairs
        const pairs: Array<[number, number]> = [
          [1, 0],
          [0, 1],
        ];
        for (const [dc, dr] of pairs) {
          const b = this.getTile(c + dc, r + dr);
          if (!b || !this.canFlowThrough(b) || b.capacity <= 0) continue;

          const bRatio = b.water / b.capacity;
          const bConduct = Math.max(0.18, 1 - b.silt / 125);
          const diff = aRatio - bRatio;
          if (Math.abs(diff) < 0.002) continue;

          const conduct = Math.min(aConduct, bConduct);
          const flowSpeed = 3.2 * conduct;
          const transfer = diff * Math.min(a.capacity, b.capacity) * flowSpeed * dt;

          // Clamp transfer so neither goes negative
          const clamped =
            transfer > 0
              ? Math.min(transfer, a.water * 0.45)
              : Math.max(transfer, -b.water * 0.45);

          delta[r][c] -= clamped;
          delta[r + dr][c + dc] += clamped;

          const dirSign = Math.sign(clamped);
          a.flowX += dc * dirSign * 0.35;
          a.flowY += dr * dirSign * 0.35;
          b.flowX += dc * dirSign * 0.35;
          b.flowY += dr * dirSign * 0.35;
        }
      }
    }

    // Apply deltas and check for flood overflow
    let floodTriggered = false;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        t.water = Math.max(0, t.water + delta[r][c]);

        if (!titleDemo && (t.type === 'canal' || t.type === 'sluice')) {
          const effectiveCap = t.capacity * (1 - (t.silt / 100) * 0.42);
          if (t.water > effectiveCap * 1.04) {
            const excess = t.water - effectiveCap;
            t.water = effectiveCap;
            t.floodAlert = 1.0;
            floodTriggered = true;

            // Cascading flood damage to adjacent paddies & temples
            for (const [dc, dr] of DIRS) {
              const nb = this.getTile(c + dc, r + dr);
              if (!nb) continue;
              if (nb.type === 'paddy') {
                nb.growth = Math.max(0, nb.growth - excess * 0.55);
                nb.floodAlert = 0.9;
              } else if (nb.type === 'temple') {
                nb.templeHealth = Math.max(10, nb.templeHealth - excess * 0.25);
                nb.floodAlert = 0.85;
              }
            }
            this.morale = Math.max(0, this.morale - 0.8 * dt * 4);
          }
        } else if (t.capacity > 0 && t.water > t.capacity) {
          t.water = t.capacity;
        }
      }
    }

    if (floodTriggered && this.floodWarnCooldown <= 0) {
      this.floodWarnCooldown = 7;
      this.pushEvent({
        type: 'flood',
        message: 'Monsoon Flood Overflow! Dredge silted canals, build Barays, or open a south Spillway!',
        severity: 'alert',
      });
    }
  }

  private stepPaddiesAndTemples(dt: number): void {
    let hydratedTemples = 0;
    let totalTemples = 0;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];

        if (t.type === 'paddy') {
          // Absorb moisture from adjacent waterways or wet paddies
          let incoming = 0;
          for (const [dc, dr] of DIRS) {
            const nb = this.getTile(c + dc, r + dr);
            if (!nb) continue;
            if (
              (nb.type === 'canal' ||
                nb.type === 'baray' ||
                nb.type === 'river_source' ||
                nb.type === 'temple' ||
                (nb.type === 'sluice' && nb.gateOpen)) &&
              nb.water > 5
            ) {
              const draw = Math.min(nb.water * 0.15, 7.5 * dt);
              nb.water -= draw;
              incoming += draw * 3.1;
            } else if (nb.type === 'paddy' && nb.moisture > t.moisture + 12) {
              incoming += (nb.moisture - t.moisture) * 0.16 * dt;
            }
          }

          const evap = SEASON_INFO[this.season].evaporation * 1.45 * dt;
          t.moisture = Math.max(0, Math.min(100, t.moisture + incoming - evap));

          // Grow rice if healthy moisture and not actively flooded
          if (t.moisture >= 20 && t.floodAlert < 0.3) {
            const moistureBonus = t.moisture >= 45 ? 1.25 : 0.85;
            t.growth += 3.8 * moistureBonus * dt;
            if (t.growth >= 100) {
              t.growth = 5;
              this.onPlotHarvested(c, r);
            }
          } else if (t.moisture < 10) {
            t.growth = Math.max(0, t.growth - 1.5 * dt);
          }
        } else if (t.type === 'temple') {
          totalTemples++;
          // Temples consume moat water to sustain urban population
          const consumption = 2.6 * dt;
          if (t.water >= consumption) {
            t.water -= consumption;
            t.templeHealth = Math.min(100, t.templeHealth + 4.5 * dt);
            hydratedTemples++;
          } else {
            t.water = 0;
            t.templeHealth = Math.max(0, t.templeHealth - 4.0 * dt);
          }
        }
      }
    }

    // Population & Morale drift based on Temple hydration
    if (totalTemples > 0) {
      const ratio = hydratedTemples / totalTemples;
      if (ratio >= 0.66) {
        this.population += (2.4 + ratio * 2.2) * dt;
        this.morale = Math.min(100, this.morale + 0.55 * dt);
        this.stone += 0.65 * dt;
      } else if (ratio >= 0.33) {
        this.population += 0.6 * dt;
        this.morale = Math.max(0, this.morale - 0.45 * dt);
        this.stone += 0.3 * dt;
      } else {
        this.population = Math.max(50, this.population - 1.8 * dt);
        this.morale = Math.max(0, this.morale - 1.8 * dt);
      }
    }

    this.score = Math.max(
      this.score,
      Math.round(this.population + this.totalHarvests * 120 + (this.year - 1) * 200)
    );
  }

  private onPlotHarvested(col: number, row: number): void {
    this.stone += 12;
    this.population += 8;
    this.score += 35;
    this.harvestPlotCounter += 1;

    if (this.harvestPlotCounter >= PLOTS_PER_ROYAL_HARVEST) {
      this.harvestPlotCounter = 0;
      this.harvestsThisYear += 1;
      this.totalHarvests += 1;
      this.morale = Math.min(100, this.morale + 4);
      this.stone += 18;
      this.pushEvent({
        type: 'harvest',
        col,
        row,
        message: `Rice Harvest #${this.harvestsThisYear} gathered! (+18 Stone, +4% Morale)`,
        severity: 'celebrate',
      });
    } else {
      this.pushEvent({
        type: 'harvest',
        col,
        row,
        message: '+12 Stone',
        severity: 'info',
      });
    }
  }

  private updateBoats(dt: number): void {
    for (const boat of this.boats) {
      if (boat.path.length < 2) continue;
      boat.progress = (boat.progress + boat.speed * dt) % (boat.path.length - 1);
      const idx = Math.floor(boat.progress);
      const frac = boat.progress - idx;
      const a = boat.path[idx];
      const b = boat.path[idx + 1] ?? boat.path[0];
      boat.x = a.col + (b.col - a.col) * frac;
      boat.y = a.row + (b.row - a.row) * frac;
      boat.angle = Math.atan2(b.row - a.row, b.col - a.col);
    }
  }

  private pushEvent(ev: SimEvent): void {
    this.events.push(ev);
  }

  public drainEvents(): SimEvent[] {
    if (this.events.length === 0) return [];
    const copy = this.events;
    this.events = [];
    return copy;
  }

  public getSnapshot(): GameStateSnapshot {
    return {
      screen: this.screen,
      score: Math.round(this.score),
      lives: Math.max(0, Math.ceil(this.morale / 34)),
      year: this.year,
      season: this.season,
      seasonName: SEASON_INFO[this.season].name,
      yearProgress: this.yearTimer / YEAR_DURATION_SEC,
      harvestsThisYear: this.harvestsThisYear,
      totalHarvests: this.totalHarvests,
      population: Math.round(this.population),
      waterReserves: this.getTotalWaterReserves(),
      morale: Math.round(this.morale),
      stone: Math.floor(this.stone),
      paused: this.paused,
      speed: this.speed,
      selectedTool: this.selectedTool,
      siltSurgeActive: this.siltSurgeTimer > 0,
      festivalActive: this.festivalTimer > 0,
      festivalCooldown: Math.ceil(this.festivalCooldown),
      offeringCooldown: Math.ceil(this.offeringCooldown),
      triumphShown: this.triumphShown,
      player: {
        selectedTool: this.selectedTool,
        stone: Math.floor(this.stone),
        morale: Math.round(this.morale),
      },
    };
  }
}
