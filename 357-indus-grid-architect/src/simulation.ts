import {
  BuildingType,
  CitySnapshot,
  DRY_DURATION,
  GameScreen,
  GRID_SIZE,
  MONSOON_DURATION,
  SeasonPhase,
  TARGET_PROSPERITY,
  TileData,
  TOOL_COSTS,
  ToolType,
  TradeBarge,
} from './types';

export interface SimEvent {
  type: 'toast' | 'sfx' | 'floatingText' | 'end';
  text?: string;
  tone?: 'info' | 'good' | 'warn';
  sfx?: 'brick' | 'water' | 'dredge' | 'seal' | 'trade' | 'flood' | 'error' | 'ui';
  gx?: number;
  gy?: number;
  color?: string;
  outcome?: 'victory' | 'gameover';
}

export class CitySimulation {
  public grid: TileData[][] = [];
  public canalPath: { gx: number; gy: number }[] = [];
  public barges: TradeBarge[] = [];

  public screen: GameScreen = 'title';
  public score = 0; // Trade Prosperity
  public health = 85;
  public bricks = 185;
  public population = 0;
  public monsoonCycle = 1;
  public season: SeasonPhase = 'dry';
  public seasonTimer = DRY_DURATION;
  public weightTier = 1; // 1..3
  public brickCompliance = 80;
  public contourOn = false;
  public selectedTool: ToolType = 'residential';
  public paused = false;
  public endless = false;
  public hoverTile: { gx: number; gy: number } = { gx: 5, gy: 5 };

  private nextBargeId = 1;
  private bargeSpawnTimer = 3.5;
  private incomeTimer = 0;
  private floodAlertCooldown = 0;
  private events: SimEvent[] = [];

  constructor() {
    this.reset('title');
  }

  public reset(initialScreen: GameScreen = 'playing'): void {
    this.screen = initialScreen;
    this.score = 0;
    this.health = 85;
    this.bricks = 185;
    this.population = 0;
    this.monsoonCycle = 1;
    this.season = 'dry';
    this.seasonTimer = DRY_DURATION;
    this.weightTier = 1;
    this.brickCompliance = 82;
    this.paused = false;
    this.endless = false;
    this.barges = [];
    this.bargeSpawnTimer = 2.5;
    this.incomeTimer = 0;
    this.floodAlertCooldown = 0;
    this.events = [];

    this.buildTerrain();
    this.seedStarterCity();
    this.recomputeNetworks();
    this.spawnBarge();
  }

  private buildTerrain(): void {
    this.grid = [];
    this.canalPath = [];

    for (let gy = 0; gy < GRID_SIZE; gy++) {
      const row: TileData[] = [];
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const isRiver = gx === GRID_SIZE - 1 || gy === GRID_SIZE - 1;
        let elevation = 1;
        if (isRiver) {
          elevation = 0;
        } else if (gx <= 3 && gy <= 4) {
          elevation = 3; // Elevated Citadel Mound
        } else if (gx <= 7 && gy <= 8) {
          elevation = 2; // Middle Residential Terrace
        } else {
          elevation = 1; // Lower Alluvial Ward
        }

        row.push({
          gx,
          gy,
          elevation,
          isRiver,
          building: 'none',
          silt: isRiver ? ((gx + gy) % 4 === 0 ? 28 : 10) : 0,
          floodLevel: 0,
          hasWater: false,
          isDrained: false,
          flowDir: null,
          stamped: false,
        });
      }
      this.grid.push(row);
    }

    // Trade barge route: West-to-East along South Canal (matches SE barge prow), then North along East Canal
    for (let gx = 0; gx < GRID_SIZE; gx++) {
      this.canalPath.push({ gx, gy: GRID_SIZE - 1 });
    }
    for (let gy = GRID_SIZE - 2; gy >= 0; gy--) {
      this.canalPath.push({ gx: GRID_SIZE - 1, gy });
    }
  }

  private seedStarterCity(): void {
    // Elevated Citadel Granary on E3 mound
    this.grid[2][2].building = 'granary';
    this.grid[2][2].stamped = true;

    // Two starter Residential Blocks on E2 middle terrace
    this.grid[5][5].building = 'residential';
    this.grid[5][5].stamped = true;
    this.grid[5][7].building = 'residential';

    // Starter Communal Brick Well
    this.grid[4][6].building = 'well';

    // Starter gravity-fed Covered Brick Drain running east from E2 (5,6) -> E1 -> E0 canal
    for (let gx = 5; gx <= 10; gx++) {
      this.grid[6][gx].building = 'drain';
    }

    // Two starter embankment walls along outer E1 bank
    this.grid[8][10].building = 'wall';
    this.grid[9][10].building = 'wall';
  }

  public getTile(gx: number, gy: number): TileData | null {
    if (gx < 0 || gy < 0 || gx >= GRID_SIZE || gy >= GRID_SIZE) return null;
    return this.grid[gy][gx];
  }

  public consumeEvents(): SimEvent[] {
    if (this.events.length === 0) return [];
    const copy = this.events;
    this.events = [];
    return copy;
  }

  private emit(ev: SimEvent): void {
    this.events.push(ev);
  }

  public getWeightUpgradeCost(): number {
    return this.weightTier === 1 ? 65 : this.weightTier === 2 ? 110 : 0;
  }

  public getWeightScore(): number {
    let granaries = 0;
    let stampedCount = 0;
    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const t = this.grid[gy][gx];
        if (t.building === 'granary') granaries++;
        if (t.stamped) stampedCount++;
      }
    }
    return this.weightTier * 10 + granaries * 4 + Math.min(12, stampedCount * 2);
  }

  public recomputeNetworks(): void {
    const dirs = [
      { dx: 1, dy: 0 },
      { dx: -1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: 0, dy: -1 },
    ];

    // 1. Reset flags & compute natural downhill slope vector for every land tile
    const wells: TileData[] = [];
    let pop = 0;
    let totalBuilt = 0;
    let stampedBuilt = 0;

    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const t = this.grid[gy][gx];
        t.hasWater = false;
        t.isDrained = false;
        t.flowDir = null;

        if (t.building === 'well') wells.push(t);
        if (t.building === 'residential') pop += 20;
        if (t.building !== 'none') {
          totalBuilt++;
          if (t.stamped) stampedBuilt++;
        }

        if (!t.isRiver) {
          // Best natural downhill neighbor (prefer lower elev, then closer to SE canal)
          let bestDir: { dx: number; dy: number } | null = null;
          let bestScore = t.elevation * 100 - (gx + gy);
          for (const d of dirs) {
            const n = this.getTile(gx + d.dx, gy + d.dy);
            if (!n) continue;
            const nScore = n.elevation * 100 - (n.gx + n.gy);
            if (n.elevation < t.elevation || (n.elevation === t.elevation && nScore < bestScore)) {
              if (nScore < bestScore) {
                bestScore = nScore;
                bestDir = d;
              }
            }
          }
          t.flowDir = bestDir;
        }
      }
    }

    this.population = pop;
    this.brickCompliance =
      totalBuilt === 0 ? 100 : Math.min(100, Math.round(70 + (stampedBuilt / totalBuilt) * 30));

    // 2. Well water coverage (Manhattan distance <= 2)
    for (const w of wells) {
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          if (Math.abs(dx) + Math.abs(dy) > 2) continue;
          const n = this.getTile(w.gx + dx, w.gy + dy);
          if (n && !n.isRiver) n.hasWater = true;
        }
      }
    }

    // 3. Reverse BFS from unblocked river/canal tiles (silt < 75) through Covered Brick Drains
    const queue: TileData[] = [];
    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const t = this.grid[gy][gx];
        if (t.isRiver && t.silt < 75) {
          t.isDrained = true;
          queue.push(t);
        }
      }
    }

    let head = 0;
    while (head < queue.length) {
      const cur = queue[head++];
      for (const d of dirs) {
        const up = this.getTile(cur.gx + d.dx, cur.gy + d.dy);
        if (!up || up.isRiver || up.isDrained) continue;
        // Gravity-fed: upstream drain must be at >= elevation of downstream drain/canal
        if (up.building === 'drain' && up.elevation >= cur.elevation) {
          up.isDrained = true;
          up.flowDir = { dx: cur.gx - up.gx, dy: cur.gy - up.gy };
          queue.push(up);
        }
      }
    }

    // 4. Mark land tiles adjacent to a drained drain (at <= elevation) or clear river as drained
    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const t = this.grid[gy][gx];
        if (t.isRiver || t.building === 'drain') continue;
        for (const d of dirs) {
          const n = this.getTile(gx + d.dx, gy + d.dy);
          if (!n) continue;
          if (n.isDrained && n.elevation <= t.elevation && (n.building === 'drain' || n.isRiver)) {
            t.isDrained = true;
            break;
          }
        }
      }
    }
  }

  public applyTool(gx: number, gy: number): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const t = this.getTile(gx, gy);
    if (!t) return false;

    const tool = this.selectedTool;

    if (tool === 'rod') {
      this.hoverTile = { gx, gy };
      this.emit({ type: 'sfx', sfx: 'ui' });
      return true;
    }

    if (tool === 'demolish') {
      if (t.isRiver || t.building === 'none') {
        this.emit({ type: 'sfx', sfx: 'error' });
        return false;
      }
      const refundMap: Record<BuildingType, number> = {
        none: 0,
        residential: 15,
        well: 20,
        drain: 8,
        granary: 38,
        wall: 10,
      };
      const refund = refundMap[t.building] || 0;
      t.building = 'none';
      t.stamped = false;
      this.bricks += refund;
      this.recomputeNetworks();
      this.emit({ type: 'sfx', sfx: 'brick' });
      this.emit({ type: 'floatingText', gx, gy, text: `+${refund}🧱`, color: '#f4b668' });
      return true;
    }

    if (tool === 'dredge') {
      const cost = TOOL_COSTS.dredge;
      if (t.isRiver) {
        if (t.silt <= 5) {
          this.emit({ type: 'toast', text: 'This canal section is already clear.', tone: 'info' });
          this.emit({ type: 'sfx', sfx: 'ui' });
          return false;
        }
        if (this.bricks < cost) {
          this.emit({ type: 'toast', text: `Need ${cost} bricks to dredge canal.`, tone: 'warn' });
          this.emit({ type: 'sfx', sfx: 'error' });
          return false;
        }
        this.bricks -= cost;
        // Dredge this tile and its immediate canal neighbors slightly for satisfying sweep
        t.silt = 0;
        const n1 = this.getTile(gx + 1, gy);
        const n2 = this.getTile(gx - 1, gy);
        const n3 = this.getTile(gx, gy + 1);
        const n4 = this.getTile(gx, gy - 1);
        [n1, n2, n3, n4].forEach((n) => {
          if (n && n.isRiver) n.silt = Math.max(0, n.silt - 35);
        });
        this.recomputeNetworks();
        this.emit({ type: 'sfx', sfx: 'dredge' });
        this.emit({ type: 'floatingText', gx, gy, text: 'Dredged!', color: '#5fd1ce' });
        return true;
      } else {
        // Place outer brick embankment wall on empty E1 tile bordering river
        if (t.building !== 'none') {
          this.emit({ type: 'toast', text: 'Click a silted canal tile to dredge, or empty bank for wall.', tone: 'info' });
          this.emit({ type: 'sfx', sfx: 'error' });
          return false;
        }
        if (this.bricks < cost) {
          this.emit({ type: 'toast', text: `Need ${cost} bricks for embankment wall.`, tone: 'warn' });
          this.emit({ type: 'sfx', sfx: 'error' });
          return false;
        }
        this.bricks -= cost;
        t.building = 'wall';
        t.floodLevel = Math.max(0, t.floodLevel - 30);
        this.recomputeNetworks();
        this.emit({ type: 'sfx', sfx: 'brick' });
        this.emit({ type: 'floatingText', gx, gy, text: 'Bank Wall', color: '#f3e2c3' });
        return true;
      }
    }

    if (tool === 'seal') {
      // If clicking a trade barge tile or canal with an unstamped barge, stamp it for free!
      for (const b of this.barges) {
        const seg = this.canalPath[Math.min(this.canalPath.length - 1, Math.floor(b.pathIndex))];
        if (seg && Math.abs(seg.gx - gx) <= 1 && Math.abs(seg.gy - gy) <= 1 && !b.stamped) {
          b.stamped = true;
          this.emit({ type: 'sfx', sfx: 'seal' });
          this.emit({ type: 'floatingText', gx: seg.gx, gy: seg.gy, text: 'Seal Stamped!', color: '#f7cb6a' });
          this.emit({ type: 'toast', text: 'Trade barge stamped with official Harappan weights (+6 Bid Power)!', tone: 'good' });
          return true;
        }
      }

      // If clicking an unstamped building, stamp it to enforce 1:2:4 brick ratio
      if (!t.isRiver && t.building !== 'none' && !t.stamped) {
        const stampCost = 20;
        if (this.bricks < stampCost) {
          this.emit({ type: 'toast', text: `Need ${stampCost} bricks to inspect & stamp 1:2:4 bricks.`, tone: 'warn' });
          this.emit({ type: 'sfx', sfx: 'error' });
          return false;
        }
        this.bricks -= stampCost;
        t.stamped = true;
        this.recomputeNetworks();
        this.emit({ type: 'sfx', sfx: 'seal' });
        this.emit({ type: 'floatingText', gx, gy, text: '1:2:4 Sealed', color: '#f7cb6a' });
        return true;
      }

      // Otherwise upgrade city-wide Stone Weight Tier
      const upCost = this.getWeightUpgradeCost();
      if (upCost === 0) {
        this.emit({ type: 'toast', text: 'Stone Weights are at Max Tier III! Stamp buildings or passing barges.', tone: 'info' });
        this.emit({ type: 'sfx', sfx: 'ui' });
        return false;
      }
      if (this.bricks < upCost) {
        this.emit({ type: 'toast', text: `Need ${upCost} bricks to upgrade Stone Weights to Tier ${this.weightTier + 1}.`, tone: 'warn' });
        this.emit({ type: 'sfx', sfx: 'error' });
        return false;
      }
      this.bricks -= upCost;
      this.weightTier++;
      this.emit({ type: 'sfx', sfx: 'seal' });
      this.emit({ type: 'floatingText', gx, gy, text: `Weights Tier ${this.weightTier}!`, color: '#f7cb6a' });
      this.emit({
        type: 'toast',
        text: `Standardized Stone Weights upgraded to Tier ${this.weightTier}! Outbid tougher rival traders.`,
        tone: 'good',
      });
      return true;
    }

    // Building placement tools: residential, well, drain, granary
    if (t.isRiver) {
      this.emit({ type: 'toast', text: 'Cannot build on the river! Use Dredge (5) on canal tiles.', tone: 'warn' });
      this.emit({ type: 'sfx', sfx: 'error' });
      return false;
    }

    if (t.building !== 'none') {
      this.emit({ type: 'toast', text: 'Tile occupied. Use Clear (8) first.', tone: 'warn' });
      this.emit({ type: 'sfx', sfx: 'error' });
      return false;
    }

    const cost = TOOL_COSTS[tool];
    if (this.bricks < cost) {
      this.emit({ type: 'toast', text: `Not enough bricks (need ${cost}🧱).`, tone: 'warn' });
      this.emit({ type: 'sfx', sfx: 'error' });
      return false;
    }

    this.bricks -= cost;
    t.building = tool as BuildingType;
    t.stamped = false;

    this.recomputeNetworks();

    if (tool === 'drain' || tool === 'well') {
      this.emit({ type: 'sfx', sfx: 'water' });
    } else {
      this.emit({ type: 'sfx', sfx: 'brick' });
    }

    if (tool === 'granary' && t.elevation < 2) {
      this.emit({
        type: 'toast',
        text: 'Tip: Granaries work best on E2–E3 high ground above monsoon floods!',
        tone: 'info',
      });
    } else if (tool === 'drain' && !t.isDrained) {
      this.emit({
        type: 'toast',
        text: 'Connect drains downhill toward the E0 canal so water flows out by gravity!',
        tone: 'info',
      });
    }

    this.emit({ type: 'floatingText', gx, gy, text: `-${cost}🧱`, color: '#f3e2c3' });
    return true;
  }

  public spawnBarge(): void {
    if (this.barges.length >= 3) return;
    const rivalBase = 10 + this.monsoonCycle * 4 + Math.floor(Math.random() * 5);
    this.barges.push({
      id: this.nextBargeId++,
      pathIndex: 0,
      speed: 1.15,
      baseValue: 95 + this.monsoonCycle * 20,
      rivalBid: rivalBase,
      stamped: false,
      resolved: false,
      outbidWon: false,
      x: this.canalPath[0].gx,
      y: this.canalPath[0].gy,
    });
  }

  public triggerMonsoonNow(): void {
    this.season = 'monsoon';
    this.seasonTimer = MONSOON_DURATION;
    this.emit({
      type: 'toast',
      text: `Monsoon Cycle ${this.monsoonCycle} arrives! Gravity drains are now under heavy rain test.`,
      tone: 'warn',
    });
  }

  public step(dt: number): void {
    // Allow barges to gently sail on title screen for live world motion
    if (this.screen === 'title') {
      this.updateBarges(dt, true);
      return;
    }

    if (this.screen !== 'playing' || this.paused) return;

    this.floodAlertCooldown = Math.max(0, this.floodAlertCooldown - dt);

    // 1. Season & Monsoon Timer
    this.seasonTimer -= dt;
    if (this.seasonTimer <= 0) {
      if (this.season === 'dry') {
        this.season = 'monsoon';
        this.seasonTimer = MONSOON_DURATION;
        this.emit({
          type: 'toast',
          text: `Monsoon Cycle ${this.monsoonCycle} has begun! Keep drains flowing & canals dredged.`,
          tone: 'warn',
        });
      } else {
        this.season = 'dry';
        this.monsoonCycle++;
        this.seasonTimer = DRY_DURATION;
        const cycleBonus = 40 + this.monsoonCycle * 10;
        this.bricks += cycleBonus;
        this.emit({
          type: 'toast',
          text: `Monsoon passed! Dry Season Cycle ${this.monsoonCycle} (+${cycleBonus}🧱 harvest).`,
          tone: 'good',
        });
        this.emit({ type: 'sfx', sfx: 'trade' });
      }
    }

    // 2. Canal silting, Flooding & City Health
    let floodingTiles = 0;
    let healthyHouses = 0;
    let totalHouses = 0;
    let granariesHigh = 0;
    let siltChanged = false;

    const isMonsoon = this.season === 'monsoon';

    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const t = this.grid[gy][gx];

        if (t.isRiver) {
          const prevBlocked = t.silt >= 75;
          const siltRate = isMonsoon ? 2.4 : 0.75;
          // Mild variation across canal segments so player sees distinct shoals
          const segFactor = ((gx * 3 + gy * 5) % 3 === 0) ? 1.35 : 0.7;
          t.silt = Math.min(100, t.silt + siltRate * segFactor * dt);
          if (!prevBlocked && t.silt >= 75) siltChanged = true;
          continue;
        }

        if (t.building === 'granary' && t.elevation >= 2) {
          granariesHigh++;
        }

        // Check nearby embankment wall protection on E1 tiles
        const hasWallProtect =
          t.elevation > 1 ||
          t.building === 'wall' ||
          this.hasAdjacentBuilding(gx, gy, 'wall');

        if (isMonsoon) {
          if (t.isDrained) {
            t.floodLevel = Math.max(0, t.floodLevel - 10 * dt);
          } else if (t.building === 'residential') {
            const elevFactor = t.elevation === 1 ? (hasWallProtect ? 0.9 : 1.45) : 0.85;
            t.floodLevel = Math.min(100, t.floodLevel + 13 * elevFactor * dt);
          } else if (t.elevation === 1 && !hasWallProtect && t.building !== 'none') {
            t.floodLevel = Math.min(100, t.floodLevel + 8 * dt);
          } else {
            t.floodLevel = Math.max(0, t.floodLevel - 4 * dt);
          }
        } else {
          // Dry season: drained tiles dry quickly; undrained houses build mild standing waste
          if (t.isDrained) {
            t.floodLevel = Math.max(0, t.floodLevel - 18 * dt);
          } else if (t.building === 'residential') {
            t.floodLevel = Math.min(34, t.floodLevel + 2.2 * dt);
          } else {
            t.floodLevel = Math.max(0, t.floodLevel - 12 * dt);
          }
        }

        if (t.floodLevel >= 30) {
          floodingTiles++;
        }

        if (t.building === 'residential') {
          totalHouses++;
          if (t.hasWater && t.isDrained && t.floodLevel < 25) {
            healthyHouses++;
          }
        }
      }
    }

    if (siltChanged) {
      this.recomputeNetworks();
    }

    // Health delta
    const resilience = Math.max(0.45, 1 - granariesHigh * 0.14);
    if (floodingTiles > 0) {
      this.health = Math.max(0, this.health - floodingTiles * 1.15 * resilience * dt);
      if (this.floodAlertCooldown <= 0 && isMonsoon) {
        this.floodAlertCooldown = 6;
        this.emit({ type: 'sfx', sfx: 'flood' });
        this.emit({
          type: 'toast',
          text: `${floodingTiles} ward tile(s) flooding! Build downhill Covered Drains to the E0 canal.`,
          tone: 'warn',
        });
      }
    } else if (healthyHouses > 0) {
      this.health = Math.min(100, this.health + (0.9 + healthyHouses * 0.25) * dt);
    }

    // 3. Steady civic brick tax every 4 seconds
    this.incomeTimer += dt;
    if (this.incomeTimer >= 4) {
      this.incomeTimer -= 4;
      const brickIncome = 6 + healthyHouses * 4 + (totalHouses - healthyHouses) * 1;
      this.bricks += brickIncome;
    }

    // 4. Trade Barges
    this.bargeSpawnTimer -= dt;
    if (this.bargeSpawnTimer <= 0) {
      this.bargeSpawnTimer = isMonsoon ? 13 : 9;
      this.spawnBarge();
    }
    this.updateBarges(dt, false);

    // 5. Win / Lose checks
    if (this.health <= 0) {
      this.health = 0;
      this.screen = 'gameover';
      this.emit({ type: 'end', outcome: 'gameover' });
    } else if (!this.endless && this.score >= TARGET_PROSPERITY) {
      this.screen = 'victory';
      this.emit({ type: 'end', outcome: 'victory' });
    }
  }

  private hasAdjacentBuilding(gx: number, gy: number, type: BuildingType): boolean {
    const dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    for (const [dx, dy] of dirs) {
      const n = this.getTile(gx + dx, gy + dy);
      if (n && n.building === type) return true;
    }
    return false;
  }

  private updateBarges(dt: number, ambientOnly: boolean): void {
    const maxIdx = this.canalPath.length - 1;
    const remaining: TradeBarge[] = [];

    for (const b of this.barges) {
      const idx = Math.min(maxIdx, Math.floor(b.pathIndex));
      const tile = this.getTile(this.canalPath[idx].gx, this.canalPath[idx].gy);
      const silt = tile ? tile.silt : 0;

      // Silted canals slow barges down; severely silted canals stall them
      let speedMult = 1;
      if (!ambientOnly) {
        if (silt >= 75) speedMult = 0.08;
        else if (silt >= 45) speedMult = 0.45;
      }

      b.pathIndex += b.speed * speedMult * dt;

      if (b.pathIndex >= maxIdx) {
        if (ambientOnly) {
          b.pathIndex = 0;
          remaining.push(b);
        }
        continue;
      }

      // Interpolate grid position smoothly
      const i0 = Math.floor(b.pathIndex);
      const i1 = Math.min(maxIdx, i0 + 1);
      const frac = b.pathIndex - i0;
      b.x = this.canalPath[i0].gx + (this.canalPath[i1].gx - this.canalPath[i0].gx) * frac;
      b.y = this.canalPath[i0].gy + (this.canalPath[i1].gy - this.canalPath[i0].gy) * frac;

      // Resolve trade bid when passing the harbor bend (index ~11)
      if (!ambientOnly && !b.resolved && b.pathIndex >= 10.5) {
        b.resolved = true;
        const myScore = this.getWeightScore() + (b.stamped ? 6 : 0);
        const granaryBonus = 1 + this.countBuilding('granary') * 0.25;
        const complianceMult = this.brickCompliance / 100;

        if (myScore >= b.rivalBid) {
          b.outbidWon = true;
          const prosperityGain = Math.round(b.baseValue * granaryBonus * complianceMult);
          const brickGain = Math.round(32 + this.weightTier * 14);
          this.score += prosperityGain;
          this.bricks += brickGain;
          this.emit({ type: 'sfx', sfx: 'trade' });
          this.emit({
            type: 'floatingText',
            gx: Math.round(b.x),
            gy: Math.round(b.y),
            text: `+${prosperityGain} Trade · +${brickGain}🧱`,
            color: '#f7cb6a',
          });
          this.emit({
            type: 'toast',
            text: `Outbid Rival (${myScore} vs ${b.rivalBid})! Seal-stamped barge earned +${prosperityGain} Prosperity.`,
            tone: 'good',
          });
        } else {
          const partial = Math.round(b.baseValue * 0.35);
          this.score += partial;
          this.bricks += 15;
          this.emit({
            type: 'floatingText',
            gx: Math.round(b.x),
            gy: Math.round(b.y),
            text: `Outbid! +${partial} Trade`,
            color: '#e2c598',
          });
          this.emit({
            type: 'toast',
            text: `Rival outbid you (${myScore} vs ${b.rivalBid}). Upgrade Stone Weights or Stamp Barges (7)!`,
            tone: 'info',
          });
        }
      }

      remaining.push(b);
    }

    this.barges = remaining;
  }

  public countBuilding(type: BuildingType): number {
    let c = 0;
    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        if (this.grid[gy][gx].building === type) c++;
      }
    }
    return c;
  }

  public getSnapshot(): CitySnapshot {
    let floodingCount = 0;
    let siltedCount = 0;
    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const t = this.grid[gy][gx];
        if (t.floodLevel >= 30) floodingCount++;
        if (t.isRiver && t.silt >= 55) siltedCount++;
      }
    }
    return {
      screen: this.screen,
      score: this.score,
      lives: Math.ceil(this.health),
      health: Math.round(this.health),
      bricks: Math.floor(this.bricks),
      population: this.population,
      monsoonCycle: this.monsoonCycle,
      season: this.season,
      seasonTimer: Math.max(0, Math.ceil(this.seasonTimer)),
      weightTier: this.weightTier,
      brickCompliance: this.brickCompliance,
      floodingCount,
      siltedCount,
      contourOn: this.contourOn,
      selectedTool: this.selectedTool,
      paused: this.paused,
      endless: this.endless,
      player: {
        gx: this.hoverTile.gx,
        gy: this.hoverTile.gy,
        tool: this.selectedTool,
      },
    };
  }
}
