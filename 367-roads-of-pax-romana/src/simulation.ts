import {
  createInitialGrid,
  findPath,
  getNeighbors,
  GRID_COLS,
  GRID_ROWS,
  isInBounds,
  isPavedConnected,
} from './mapData';
import {
  CartEntity,
  CityData,
  FloatingNotice,
  GameStateSnapshot,
  GuardEntity,
  ScreenMode,
  SimEvent,
  SpringData,
  TileData,
  ToolType,
} from './types';

export const TOOL_COSTS: Record<ToolType, number> = {
  road: 12,
  aqueduct: 18,
  repair: 10,
  grain: 30,
  guards: 35,
};

export class EmpireSimulation {
  public tiles: TileData[][] = [];
  public cities: CityData[] = [];
  public springs: SpringData[] = [];
  public carts: CartEntity[] = [];
  public guards: GuardEntity[] = [];
  public notices: FloatingNotice[] = [];

  public screen: ScreenMode = 'title';
  public paused = false;
  public victory = false;

  public denarii = 220;
  public prosperity = 0; // 0..100 (target 100 = Pax Romana!)
  public stability = 100; // 0..100 (0 = empire collapse)
  public elapsedSeconds = 0;
  public selectedTool: ToolType = 'road';
  public showContours = false;

  public totalDenariiEarned = 0;
  public totalBuilt = 0;
  public riotsCalmed = 0;

  private nextEntityId = 1;
  private quakeTimer = 36;
  private quakeWarned = false;
  private passiveTaxTimer = 0;
  private listeners: Array<(ev: SimEvent) => void> = [];

  constructor() {
    this.reset('title');
  }

  public onEvent(cb: (ev: SimEvent) => void): () => void {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((fn) => fn !== cb);
    };
  }

  private emit(ev: SimEvent): void {
    for (const cb of this.listeners) cb(ev);
  }

  public reset(screen: ScreenMode = 'playing'): void {
    const init = createInitialGrid();
    this.tiles = init.tiles;
    this.cities = init.cities;
    this.springs = init.springs;
    this.carts = [];
    this.guards = [];
    this.notices = [];

    this.screen = screen;
    this.paused = false;
    this.victory = false;
    this.denarii = 220;
    this.prosperity = 0;
    this.stability = 100;
    this.elapsedSeconds = 0;
    this.selectedTool = 'road';
    this.showContours = false;

    this.totalDenariiEarned = 0;
    this.totalBuilt = 0;
    this.riotsCalmed = 0;
    this.quakeTimer = 36;
    this.quakeWarned = false;
    this.passiveTaxTimer = 0;

    this.recomputeNetworks();
    // Spawn two lively initial carts so the live world behind title & start feels alive immediately
    this.spawnTradeCart('lugdunum', 'roma');
    this.spawnTradeCart('roma', 'athenae');
  }

  public startGame(): void {
    if (this.screen === 'title') {
      this.screen = 'playing';
      this.paused = false;
    } else if (this.screen === 'gameover') {
      this.reset('playing');
    }
  }

  public selectTool(tool: ToolType): void {
    this.selectedTool = tool;
    this.emit({ type: 'pave', message: undefined });
  }

  public toggleContours(): boolean {
    this.showContours = !this.showContours;
    return this.showContours;
  }

  public getCityById(id: string): CityData | undefined {
    return this.cities.find((c) => c.id === id);
  }

  public getCapital(): CityData {
    return this.cities.find((c) => c.isCapital) ?? this.cities[0];
  }

  public addNotice(col: number, row: number, text: string, color = '#fff5d6'): void {
    this.notices.push({
      id: this.nextEntityId++,
      col,
      row,
      text,
      color,
      age: 0,
      duration: 1.8,
    });
  }

  // Recomputes aqueduct gravity-fed water flow, valley arches, stalled uphill segments, and road links to Roma
  public recomputeNetworks(): void {
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.tiles[r][c];
        t.aqueductFlowing = false;
        t.aqueductStalled = false;
        t.aqueductHead = 0;
        t.isArch = false;
      }
    }

    // Priority queue (max hydraulic head first) from all mountain springs
    const queue: Array<{ col: number; row: number; head: number }> = [];
    for (const s of this.springs) {
      const st = this.tiles[s.row][s.col];
      st.hasAqueduct = true;
      st.aqueductDamaged = false;
      st.aqueductFlowing = true;
      st.aqueductHead = st.elevation;
      queue.push({ col: s.col, row: s.row, head: st.elevation });
    }

    while (queue.length > 0) {
      // Pick highest hydraulic head
      let bestIdx = 0;
      for (let i = 1; i < queue.length; i++) {
        if (queue[i].head > queue[bestIdx].head) bestIdx = i;
      }
      const cur = queue.splice(bestIdx, 1)[0];
      const curTile = this.tiles[cur.row][cur.col];
      if (cur.head < curTile.aqueductHead) continue;

      for (const nb of getNeighbors(cur.col, cur.row)) {
        const nt = this.tiles[nb.row][nb.col];
        if (!nt.hasAqueduct || nt.aqueductDamaged) continue;

        // Gravity check: water cannot flow uphill above incoming hydraulic head!
        if (nt.elevation > cur.head + 0.01) {
          if (!nt.aqueductFlowing) {
            nt.aqueductStalled = true;
          }
          continue;
        }

        // Gentle gravity grade across valleys (raised stone arches carry water level across lower terrain)
        const nextHead = Math.max(nt.elevation, cur.head - 0.12);
        if (nextHead > nt.aqueductHead + 0.001) {
          nt.aqueductFlowing = true;
          nt.aqueductStalled = false;
          nt.aqueductHead = nextHead;
          nt.isArch = nt.elevation < nextHead - 0.35;
          queue.push({ col: nb.col, row: nb.row, head: nextHead });
        }
      }
    }

    // Mark any isolated or dry intact aqueducts adjacent to flowing ones as stalled if uphill
    // Update city water & road connectivity
    const rome = this.getCapital();
    for (const city of this.cities) {
      let watered = false;
      const centerTile = this.tiles[city.row][city.col];
      if (centerTile.aqueductFlowing) watered = true;
      for (const nb of getNeighbors(city.col, city.row)) {
        const nt = this.tiles[nb.row][nb.col];
        if (nt.hasAqueduct && nt.aqueductFlowing && !nt.aqueductDamaged) {
          // Ensure aqueduct head can deliver into city elevation
          if (nt.aqueductHead + 0.01 >= centerTile.elevation) {
            watered = true;
            break;
          }
        }
      }
      city.hasWater = watered;
      city.roadConnectedToRome = city.isCapital
        ? true
        : isPavedConnected(this.tiles, { col: city.col, row: city.row }, { col: rome.col, row: rome.row });
    }
  }

  public applyToolAt(col: number, row: number): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    if (!isInBounds(col, row)) return false;

    const tile = this.tiles[row][col];
    const cost = TOOL_COSTS[this.selectedTool];

    if (this.selectedTool === 'road') {
      if (tile.cityId || tile.springId) return false;
      if (tile.hasRoad && !tile.roadDamaged) return false;
      if (tile.hasRoad && tile.roadDamaged) {
        // Conveniently repair damaged road if clicking with road tool
        if (this.denarii < TOOL_COSTS.repair) {
          this.addNotice(col, row, 'Need 10 Denarii', '#ffb4a2');
          this.emit({ type: 'error' });
          return false;
        }
        this.denarii -= TOOL_COSTS.repair;
        tile.roadDamaged = false;
        tile.roadWear = 0;
        this.recomputeNetworks();
        this.addNotice(col, row, 'Road Repaired', '#d8f3dc');
        this.emit({ type: 'repair', col, row });
        return true;
      }
      // Allow paving on land, or on coastal water tiles adjacent to land (Roman stone causeway)
      if (tile.isWater) {
        const touchesLand = getNeighbors(col, row).some((n) => !this.tiles[n.row][n.col].isWater);
        if (!touchesLand) {
          this.addNotice(col, row, 'Deep Sea', '#ffd6a5');
          this.emit({ type: 'error' });
          return false;
        }
      }
      if (this.denarii < cost) {
        this.addNotice(col, row, `Need ${cost} Denarii`, '#ffb4a2');
        this.emit({ type: 'error' });
        return false;
      }
      this.denarii -= cost;
      tile.hasRoad = true;
      tile.roadDamaged = false;
      tile.roadWear = 0;
      this.totalBuilt += 1;
      this.recomputeNetworks();
      this.addNotice(col, row, `-${cost}d`, '#f5deb3');
      this.emit({ type: 'pave', col, row });
      return true;
    }

    if (this.selectedTool === 'aqueduct') {
      if (tile.cityId || tile.springId) return false;
      if (tile.isWater) {
        this.addNotice(col, row, 'Cannot span deep sea', '#ffd6a5');
        this.emit({ type: 'error' });
        return false;
      }
      if (tile.hasAqueduct && !tile.aqueductDamaged) return false;
      if (tile.hasAqueduct && tile.aqueductDamaged) {
        if (this.denarii < TOOL_COSTS.repair) {
          this.addNotice(col, row, 'Need 10 Denarii', '#ffb4a2');
          this.emit({ type: 'error' });
          return false;
        }
        this.denarii -= TOOL_COSTS.repair;
        tile.aqueductDamaged = false;
        this.recomputeNetworks();
        this.addNotice(col, row, 'Arch Repaired', '#bde0fe');
        this.emit({ type: 'repair', col, row });
        return true;
      }
      if (this.denarii < cost) {
        this.addNotice(col, row, `Need ${cost} Denarii`, '#ffb4a2');
        this.emit({ type: 'error' });
        return false;
      }
      this.denarii -= cost;
      tile.hasAqueduct = true;
      tile.aqueductDamaged = false;
      this.totalBuilt += 1;
      this.recomputeNetworks();
      if (tile.aqueductStalled) {
        this.addNotice(col, row, 'Uphill! Flow Stalled', '#ff9f1c');
        this.emit({
          type: 'stalled',
          col,
          row,
          message: 'Aqueduct stalled! Water flows downhill from mountain springs (elev 4–5) or across lower valleys.',
        });
      } else {
        this.addNotice(col, row, tile.isArch ? 'Stone Arch!' : `-${cost}d`, '#a8dadc');
        this.emit({ type: 'aqueduct', col, row });
      }
      return true;
    }

    if (this.selectedTool === 'repair') {
      if (!tile.roadDamaged && !tile.aqueductDamaged) return false;
      if (this.denarii < cost) {
        this.addNotice(col, row, `Need ${cost} Denarii`, '#ffb4a2');
        this.emit({ type: 'error' });
        return false;
      }
      this.denarii -= cost;
      tile.roadDamaged = false;
      tile.roadWear = 0;
      tile.aqueductDamaged = false;
      this.recomputeNetworks();
      this.addNotice(col, row, 'Repaired!', '#d8f3dc');
      this.emit({ type: 'repair', col, row });
      return true;
    }

    if (this.selectedTool === 'grain') {
      const targetCity = this.findNearestCityToTile(col, row, 1);
      if (!targetCity) {
        this.addNotice(col, row, 'Click a city for Grain', '#ffe5b4');
        this.emit({ type: 'error' });
        return false;
      }
      if (this.denarii < cost) {
        this.addNotice(col, row, `Need ${cost} Denarii`, '#ffb4a2');
        this.emit({ type: 'error' });
        return false;
      }
      const source = this.findDispatchOrigin(targetCity.id);
      const path = findPath(this.tiles, { col: source.col, row: source.row }, { col: targetCity.col, row: targetCity.row }, true);
      if (!path || path.length < 2) {
        // Direct emergency resupply if Roma itself clicked
        this.denarii -= cost;
        targetCity.grainLevel = Math.min(100, targetCity.grainLevel + 65);
        targetCity.unrest = Math.max(0, targetCity.unrest - 25);
        this.addNotice(targetCity.col, targetCity.row, '+Grain Delivered!', '#ffe066');
        this.emit({ type: 'dispatch', message: `Emergency grain distributed in ${targetCity.name}!` });
        return true;
      }
      this.denarii -= cost;
      this.carts.push({
        id: this.nextEntityId++,
        kind: 'grain',
        fromCityId: source.id,
        toCityId: targetCity.id,
        path,
        pathIndex: 0,
        progress: 0,
        x: source.col,
        y: source.row,
        angle: 0,
        pavedSteps: 0,
        totalSteps: path.length - 1,
        halted: false,
      });
      this.addNotice(targetCity.col, targetCity.row, 'Grain Cart Rushed!', '#ffe066');
      this.emit({ type: 'dispatch', message: `Emergency grain cart dispatched from ${source.name} to ${targetCity.name}!` });
      return true;
    }

    if (this.selectedTool === 'guards') {
      const targetCity = this.findNearestCityToTile(col, row, 1);
      if (!targetCity) {
        this.addNotice(col, row, 'Click a city for Guards', '#ffe5b4');
        this.emit({ type: 'error' });
        return false;
      }
      if (this.denarii < cost) {
        this.addNotice(col, row, `Need ${cost} Denarii`, '#ffb4a2');
        this.emit({ type: 'error' });
        return false;
      }
      const source = this.findDispatchOrigin(targetCity.id);
      const path = findPath(this.tiles, { col: source.col, row: source.row }, { col: targetCity.col, row: targetCity.row }, true);
      this.denarii -= cost;
      if (!path || path.length < 2) {
        this.calmCity(targetCity);
        return true;
      }
      this.guards.push({
        id: this.nextEntityId++,
        targetCityId: targetCity.id,
        path,
        pathIndex: 0,
        progress: 0,
        x: source.col,
        y: source.row,
        angle: 0,
      });
      this.addNotice(targetCity.col, targetCity.row, 'Auxiliaries Marching!', '#ffccd5');
      this.emit({ type: 'dispatch', message: `Auxiliary cohort dispatched to restore order in ${targetCity.name}!` });
      return true;
    }

    return false;
  }

  private findNearestCityToTile(col: number, row: number, maxDist: number): CityData | null {
    let best: CityData | null = null;
    let bestD = Infinity;
    for (const c of this.cities) {
      const d = Math.abs(c.col - col) + Math.abs(c.row - row);
      if (d <= maxDist && d < bestD) {
        best = c;
        bestD = d;
      }
    }
    return best;
  }

  private findDispatchOrigin(excludeCityId: string): CityData {
    const rome = this.getCapital();
    if (rome.id !== excludeCityId && !rome.rioting) return rome;
    const calm = this.cities.find((c) => c.id !== excludeCityId && !c.rioting);
    return calm ?? rome;
  }

  private calmCity(city: CityData): void {
    const wasRioting = city.rioting;
    city.rioting = false;
    city.unrest = Math.max(0, city.unrest - 70);
    if (wasRioting) {
      this.riotsCalmed += 1;
      this.stability = Math.min(100, this.stability + 4);
    }
    this.addNotice(city.col, city.row, 'Order Restored!', '#d8f3dc');
    this.emit({ type: 'calmed', message: `Auxiliary guards restored peace in ${city.name}!` });
  }

  private spawnTradeCart(fromId: string, toId: string): void {
    const from = this.getCityById(fromId);
    const to = this.getCityById(toId);
    if (!from || !to || from.id === to.id) return;
    if (this.carts.length >= 14) return;
    const path = findPath(this.tiles, { col: from.col, row: from.row }, { col: to.col, row: to.row }, true);
    if (!path || path.length < 2) return;

    this.carts.push({
      id: this.nextEntityId++,
      kind: 'trade',
      fromCityId: from.id,
      toCityId: to.id,
      path,
      pathIndex: 0,
      progress: 0,
      x: from.col,
      y: from.row,
      angle: 0,
      pavedSteps: 0,
      totalSteps: path.length - 1,
      halted: false,
    });
  }

  public triggerEarthquake(): void {
    // Pick a land epicenter away from cities & springs
    const candidates: TileData[] = [];
    for (let r = 1; r < GRID_ROWS - 1; r++) {
      for (let c = 1; c < GRID_COLS - 1; c++) {
        const t = this.tiles[r][c];
        if (!t.isWater && !t.cityId && !t.springId) {
          candidates.push(t);
        }
      }
    }
    if (candidates.length === 0) return;

    // Prefer an area near built infrastructure so quakes feel meaningful
    const infraTiles = candidates.filter((t) => t.hasRoad || t.hasAqueduct);
    const pool = infraTiles.length > 0 ? infraTiles : candidates;
    const center = pool[Math.floor((this.elapsedSeconds * 13 + pool.length) % pool.length)];

    let damagedCount = 0;
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const nc = center.col + dc;
        const nr = center.row + dr;
        if (!isInBounds(nc, nr)) continue;
        const t = this.tiles[nr][nc];
        if (t.isWater || t.cityId || t.springId) continue;

        const dist = Math.abs(dc) + Math.abs(dr);
        if (dist <= 2) {
          t.quakeFlash = 1.6;
          if (dist <= 1 && damagedCount < 3) {
            if (t.hasAqueduct && !t.aqueductDamaged) {
              t.aqueductDamaged = true;
              damagedCount++;
            } else if (t.hasRoad && !t.roadDamaged) {
              t.roadDamaged = true;
              damagedCount++;
            }
          }
          // Shift terrain contour by ±1 on one or two tiles
          if (dist === 0) {
            t.elevation = t.elevation >= 4 ? t.elevation - 1 : t.elevation + 1;
          }
        }
      }
    }

    this.recomputeNetworks();
    this.addNotice(center.col, center.row, 'EARTHQUAKE!', '#ff6b6b');
    this.emit({
      type: 'quake',
      col: center.col,
      row: center.row,
      message:
        damagedCount > 0
          ? `Earthquake shifted terrain contours and cracked ${damagedCount} imperial structure${damagedCount > 1 ? 's' : ''}! Use Repair [3].`
          : 'Earthquake shifted provincial terrain contours! Check your aqueduct grades [E].',
    });
  }

  public step(dt: number): void {
    // Update floating notices even on title screen
    for (let i = this.notices.length - 1; i >= 0; i--) {
      this.notices[i].age += dt;
      if (this.notices[i].age >= this.notices[i].duration) {
        this.notices.splice(i, 1);
      }
    }

    // Decay quake tile flash
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (this.tiles[r][c].quakeFlash > 0) {
          this.tiles[r][c].quakeFlash = Math.max(0, this.tiles[r][c].quakeFlash - dt);
        }
      }
    }

    // On title screen, animate carts gently so the live world breathes
    if (this.screen === 'title') {
      this.stepCarts(dt * 0.75, false);
      if (this.carts.length < 2) {
        this.spawnTradeCart('lugdunum', 'roma');
      }
      return;
    }

    if (this.screen !== 'playing' || this.paused) return;

    this.elapsedSeconds += dt;

    // 1. Periodic Imperial Base Stipend (keeps player from ever deadlocking)
    this.passiveTaxTimer += dt;
    if (this.passiveTaxTimer >= 5.0) {
      this.passiveTaxTimer -= 5.0;
      const calmCities = this.cities.filter((c) => !c.rioting).length;
      const stipend = 6 + calmCities * 2;
      this.denarii += stipend;
      this.totalDenariiEarned += stipend;
    }

    // 2. Step Cities (Water, Grain, Unrest, Riots, Trade Carts)
    const rome = this.getCapital();
    let riotingCount = 0;
    let suppliedCount = 0;

    for (const city of this.cities) {
      // Water supply
      if (city.hasWater) {
        city.waterLevel = Math.min(100, city.waterLevel + dt * 9.5);
      } else {
        city.waterLevel = Math.max(0, city.waterLevel - dt * 1.45);
      }

      // Grain supply (Roma has imperial granaries, others need carts)
      if (city.isCapital) {
        city.grainLevel = Math.min(100, city.grainLevel + dt * 2.4);
      } else {
        const drainRate = city.roadConnectedToRome ? 0.65 : 1.35;
        city.grainLevel = Math.max(0, city.grainLevel - dt * drainRate);
      }

      // Unrest calculation
      const waterShortage = city.waterLevel < 26;
      const grainShortage = city.grainLevel < 26;
      if (waterShortage || grainShortage) {
        const rise = (waterShortage ? 3.8 : 0) + (grainShortage ? 3.4 : 0);
        city.unrest = Math.min(100, city.unrest + dt * rise);
      } else {
        city.unrest = Math.max(0, city.unrest - dt * 4.5);
        if (city.rioting && city.unrest <= 25) {
          city.rioting = false;
          this.riotsCalmed += 1;
          this.addNotice(city.col, city.row, 'Calm Restored', '#d8f3dc');
        }
      }

      if (!city.rioting && city.unrest >= 100) {
        city.rioting = true;
        this.addNotice(city.col, city.row, 'RIOT!', '#ff595e');
        this.emit({
          type: 'riot',
          col: city.col,
          row: city.row,
          message: `Riot in ${city.name}! Customs halted — rush Grain [4], restore Water, or send Guards [5]!`,
        });
      }

      if (city.rioting) riotingCount++;
      if (city.hasWater && city.roadConnectedToRome && !city.rioting) suppliedCount++;

      // Spawn provincial trade carts
      city.tradeCooldown -= dt;
      if (city.tradeCooldown <= 0 && !city.rioting) {
        city.tradeCooldown = city.roadConnectedToRome ? 7.0 : 12.0;
        if (!city.isCapital) {
          this.spawnTradeCart(city.id, rome.id);
        } else {
          // Roma sends supply cart to a random provincial city needing grain
          const target = this.cities
            .filter((c) => !c.isCapital)
            .sort((a, b) => a.grainLevel - b.grainLevel)[0];
          if (target) this.spawnTradeCart(rome.id, target.id);
        }
      }
    }

    // 3. Step Trade Carts & Auxiliary Guards
    this.stepCarts(dt, true);
    this.stepGuards(dt);

    // 4. Periodic Earthquakes
    this.quakeTimer -= dt;
    if (!this.quakeWarned && this.quakeTimer <= 3.0) {
      this.quakeWarned = true;
      this.emit({
        type: 'quake_warn',
        message: 'Seismic tremors felt across the provinces! Brace stone aqueducts and highways...',
      });
    }
    if (this.quakeTimer <= 0) {
      this.quakeTimer = 38 + Math.floor(this.elapsedSeconds % 12);
      this.quakeWarned = false;
      this.triggerEarthquake();
    }

    // 5. Pax Romana Prosperity & Empire Stability
    const wateredCount = this.cities.filter((c) => c.hasWater).length;
    const pavedLinks = this.cities.filter((c) => !c.isCapital && c.roadConnectedToRome).length;
    const prosperityRate =
      suppliedCount * 0.42 +
      wateredCount * 0.14 +
      pavedLinks * 0.16 -
      riotingCount * 0.35;

    if (prosperityRate > 0) {
      this.prosperity = Math.min(100, this.prosperity + dt * prosperityRate);
    }

    if (riotingCount > 0) {
      this.stability = Math.max(0, this.stability - dt * (1.85 * riotingCount));
    } else {
      this.stability = Math.min(100, this.stability + dt * 0.65);
    }

    // 6. Victory / Defeat Check
    if (this.prosperity >= 100) {
      this.prosperity = 100;
      this.victory = true;
      this.screen = 'gameover';
      this.emit({ type: 'victory', message: 'Pax Romana Achieved!' });
    } else if (this.stability <= 0) {
      this.stability = 0;
      this.victory = false;
      this.screen = 'gameover';
      this.emit({ type: 'defeat', message: 'Imperial Stability Collapsed!' });
    }
  }

  private stepCarts(dt: number, applyEconomy: boolean): void {
    for (let i = this.carts.length - 1; i >= 0; i--) {
      const cart = this.carts[i];
      const curCoord = cart.path[cart.pathIndex];
      const nextCoord = cart.path[cart.pathIndex + 1];
      if (!curCoord || !nextCoord) {
        this.carts.splice(i, 1);
        continue;
      }

      const curTile = this.tiles[curCoord.row][curCoord.col];
      const nextTile = this.tiles[nextCoord.row][nextCoord.col];

      // Speed depends on paved vs cracked vs unpaved frontier
      let speed = 0.82; // unpaved frontier
      cart.halted = false;
      if (nextTile.hasRoad) {
        if (nextTile.roadDamaged) {
          speed = 0.35; // cracked road nearly halts supply carts!
          cart.halted = true;
        } else {
          speed = cart.kind === 'grain' ? 3.8 : 2.65;
        }
      } else if (cart.kind === 'grain') {
        speed = 1.45;
      }

      cart.progress += dt * speed;
      if (cart.progress >= 1) {
        cart.progress -= 1;
        cart.pathIndex += 1;
        if (nextTile.hasRoad && !nextTile.roadDamaged) {
          cart.pavedSteps += 1;
          // Slight road wear from heavy trade carts
          if (applyEconomy && !nextTile.cityId) {
            nextTile.roadWear += 4.2;
            if (nextTile.roadWear >= 100) {
              nextTile.roadWear = 0;
              nextTile.roadDamaged = true;
              this.recomputeNetworks();
              this.addNotice(nextTile.col, nextTile.row, 'Road Cracked!', '#ffadad');
            }
          }
        }

        // Check arrival
        if (cart.pathIndex >= cart.path.length - 1) {
          if (applyEconomy) {
            this.onCartArrived(cart);
          }
          this.carts.splice(i, 1);
          continue;
        }
      }

      const a = cart.path[cart.pathIndex];
      const b = cart.path[cart.pathIndex + 1] ?? a;
      cart.x = a.col + (b.col - a.col) * cart.progress;
      cart.y = a.row + (b.row - a.row) * cart.progress;
      cart.angle = Math.atan2(b.row - a.row, b.col - a.col);
    }
  }

  private onCartArrived(cart: CartEntity): void {
    const dest = this.getCityById(cart.toCityId);
    if (!dest) return;

    if (cart.kind === 'grain') {
      dest.grainLevel = Math.min(100, dest.grainLevel + 72);
      dest.unrest = Math.max(0, dest.unrest - 32);
      this.addNotice(dest.col, dest.row, '+Grain Supplied!', '#ffe066');
      this.emit({ type: 'coin', col: dest.col, row: dest.row });
      return;
    }

    // Trade cart arrival: replenish grain & collect provincial customs denarii
    dest.grainLevel = Math.min(100, dest.grainLevel + 34);
    const fromCity = this.getCityById(cart.fromCityId);
    if (fromCity) {
      fromCity.grainLevel = Math.min(100, fromCity.grainLevel + 14);
    }

    if (dest.rioting || (fromCity && fromCity.rioting)) {
      this.addNotice(dest.col, dest.row, 'Customs Blocked (Riot)', '#ff9f1c');
      return;
    }

    const pavedRatio = cart.totalSteps > 0 ? cart.pavedSteps / cart.totalSteps : 0;
    const baseTariff = 16 + Math.min(18, cart.totalSteps * 2);
    const pavedBonus = Math.round(baseTariff * 0.9 * pavedRatio);
    const frontierPenalty = pavedRatio < 0.5 ? -6 : 0;
    const payout = Math.max(10, baseTariff + pavedBonus + frontierPenalty);

    this.denarii += payout;
    this.totalDenariiEarned += payout;
    this.addNotice(dest.col, dest.row, `+${payout} Denarii`, '#ffe066');
    this.emit({ type: 'coin', col: dest.col, row: dest.row, amount: payout });
  }

  private stepGuards(dt: number): void {
    for (let i = this.guards.length - 1; i >= 0; i--) {
      const g = this.guards[i];
      const nextCoord = g.path[g.pathIndex + 1];
      if (!nextCoord) {
        this.guards.splice(i, 1);
        continue;
      }
      const nextTile = this.tiles[nextCoord.row][nextCoord.col];
      const speed = nextTile.hasRoad && !nextTile.roadDamaged ? 4.2 : 1.9;
      g.progress += dt * speed;
      if (g.progress >= 1) {
        g.progress -= 1;
        g.pathIndex += 1;
        if (g.pathIndex >= g.path.length - 1) {
          const target = this.getCityById(g.targetCityId);
          if (target) this.calmCity(target);
          this.guards.splice(i, 1);
          continue;
        }
      }
      const a = g.path[g.pathIndex];
      const b = g.path[g.pathIndex + 1] ?? a;
      g.x = a.col + (b.col - a.col) * g.progress;
      g.y = a.row + (b.row - a.row) * g.progress;
      g.angle = Math.atan2(b.row - a.row, b.col - a.col);
    }
  }

  public getYearLabel(): string {
    // Pax Romana era: 27 BC -> 180 AD (~207 years mapped to prosperity/time)
    const rawYear = Math.floor(-27 + this.prosperity * 2.07 + this.elapsedSeconds * 0.18);
    if (rawYear < 0) return `${Math.abs(rawYear)} BC`;
    if (rawYear === 0) return '1 AD';
    return `${rawYear} AD`;
  }

  public getSnapshot(): GameStateSnapshot {
    const citiesSupplied = this.cities.filter((c) => c.hasWater && c.roadConnectedToRome && !c.rioting).length;
    return {
      screen: this.screen,
      paused: this.paused,
      victory: this.victory,
      score: Math.round(this.totalDenariiEarned + this.prosperity * 10),
      lives: Math.max(0, Math.ceil(this.stability / 20)),
      denarii: Math.floor(this.denarii),
      prosperity: Math.round(this.prosperity),
      stability: Math.round(this.stability),
      yearLabel: this.getYearLabel(),
      citiesSupplied,
      totalCities: this.cities.length,
      selectedTool: this.selectedTool,
      showContours: this.showContours,
      totalDenariiEarned: Math.floor(this.totalDenariiEarned),
      totalBuilt: this.totalBuilt,
      riotsCalmed: this.riotsCalmed,
      player: {
        tool: this.selectedTool,
        denarii: Math.floor(this.denarii),
        prosperity: Math.round(this.prosperity),
        stability: Math.round(this.stability),
      },
    };
  }
}
