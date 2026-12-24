import { CityData, GridCoord, SpringData, TileData } from './types';

export const GRID_COLS = 20;
export const GRID_ROWS = 12;
export const TILE_SIZE = 56;
export const WORLD_WIDTH = GRID_COLS * TILE_SIZE;
export const WORLD_HEIGHT = GRID_ROWS * TILE_SIZE;

// Elevation map (0 = Mediterranean/Atlantic Sea, 1 = Coastal Plain, 2 = Olive Hills,
// 3 = Highland Plateau, 4 = Mountain Foothills, 5 = Alpine Peak)
// Spans Britain (NW) -> Gaul -> Italia (Roma) -> Greece (Athenae) -> Syria (Antiochia)
const BASE_ELEVATION: number[][] = [
  [0, 0, 2, 3, 2, 0, 0, 2, 3, 4, 4, 3, 2, 3, 4, 3, 2, 3, 3, 2],
  [0, 1, 2, 4, 2, 1, 3, 4, 4, 3, 3, 2, 2, 3, 3, 2, 2, 3, 4, 3],
  [0, 1, 1, 2, 2, 2, 5, 4, 3, 2, 3, 2, 1, 2, 3, 2, 1, 2, 3, 2],
  [0, 0, 1, 1, 2, 3, 3, 3, 2, 2, 4, 3, 2, 2, 3, 2, 1, 2, 3, 2],
  [0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 3, 2, 1, 2, 5, 3, 2, 3, 3, 2],
  [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 1, 1, 2, 3, 2, 2, 4, 3, 2],
  [0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 2, 1, 0, 1, 2, 2, 2, 3, 2, 2],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 2, 1, 1, 2, 2, 2],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1, 2, 3, 2],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
];

export const INITIAL_CITIES: Array<Omit<CityData, 'hasWater' | 'roadConnectedToRome' | 'waterLevel' | 'grainLevel' | 'unrest' | 'rioting' | 'tradeCooldown'>> = [
  { id: 'londinium', name: 'Londinium', province: 'Britannia', col: 2, row: 2, isCapital: false },
  { id: 'lugdunum', name: 'Lugdunum', province: 'Gallia', col: 5, row: 4, isCapital: false },
  { id: 'roma', name: 'Roma', province: 'Italia', col: 9, row: 6, isCapital: true },
  { id: 'athenae', name: 'Athenae', province: 'Achaea', col: 13, row: 7, isCapital: false },
  { id: 'antiochia', name: 'Antiochia', province: 'Syria', col: 17, row: 9, isCapital: false },
];

export const INITIAL_SPRINGS: SpringData[] = [
  { id: 'spring_brit', name: 'Pennine Spring', col: 3, row: 1 },
  { id: 'spring_alps', name: 'Alpine Spring', col: 6, row: 2 },
  { id: 'spring_apennine', name: 'Apennine Spring', col: 10, row: 3 },
  { id: 'spring_olympus', name: 'Olympus Spring', col: 14, row: 4 },
  { id: 'spring_taurus', name: 'Taurus Spring', col: 17, row: 5 },
];

export function createInitialGrid(): { tiles: TileData[][]; cities: CityData[]; springs: SpringData[] } {
  const tiles: TileData[][] = [];
  for (let row = 0; row < GRID_ROWS; row++) {
    const rowArr: TileData[] = [];
    for (let col = 0; col < GRID_COLS; col++) {
      const elev = BASE_ELEVATION[row][col];
      rowArr.push({
        col,
        row,
        elevation: elev,
        isWater: elev === 0,
        hasRoad: false,
        roadDamaged: false,
        roadWear: 0,
        hasAqueduct: false,
        aqueductDamaged: false,
        aqueductFlowing: false,
        aqueductStalled: false,
        aqueductHead: 0,
        isArch: false,
        cityId: null,
        springId: null,
        quakeFlash: 0,
      });
    }
    tiles.push(rowArr);
  }

  const cities: CityData[] = INITIAL_CITIES.map((c) => ({
    ...c,
    hasWater: false,
    roadConnectedToRome: c.isCapital,
    waterLevel: c.isCapital ? 92 : 66,
    grainLevel: c.isCapital ? 92 : 68,
    unrest: 0,
    rioting: false,
    tradeCooldown: c.isCapital ? 3 : 4 + (c.col % 4),
  }));

  for (const city of cities) {
    const t = tiles[city.row][city.col];
    t.cityId = city.id;
    t.hasRoad = true;
  }

  const springs: SpringData[] = INITIAL_SPRINGS.map((s) => ({ ...s }));
  for (const spring of springs) {
    const t = tiles[spring.row][spring.col];
    t.springId = spring.id;
    t.hasAqueduct = true;
    t.aqueductFlowing = true;
    t.aqueductHead = t.elevation;
  }

  // Starter Roman engineering works:
  // 1) Aqua Appia feeding Roma from the Apennine Spring so the player sees live flowing aqueduct arches immediately!
  const starterAqueduct: GridCoord[] = [
    { col: 10, row: 4 },
    { col: 10, row: 5 },
    { col: 9, row: 5 },
  ];
  for (const p of starterAqueduct) {
    tiles[p.row][p.col].hasAqueduct = true;
  }

  // 2) Initial Via Appia / Via Flaminia road linking Roma partway toward Lugdunum
  const starterRoad: GridCoord[] = [
    { col: 8, row: 6 },
    { col: 8, row: 5 },
    { col: 7, row: 5 },
    { col: 6, row: 5 },
    { col: 6, row: 4 },
  ];
  for (const p of starterRoad) {
    tiles[p.row][p.col].hasRoad = true;
  }

  return { tiles, cities, springs };
}

export function isInBounds(col: number, row: number): boolean {
  return col >= 0 && col < GRID_COLS && row >= 0 && row < GRID_ROWS;
}

export function getNeighbors(col: number, row: number): GridCoord[] {
  const dirs = [
    { col: col + 1, row },
    { col: col - 1, row },
    { col, row: row + 1 },
    { col, row: row - 1 },
  ];
  return dirs.filter((d) => isInBounds(d.col, d.row));
}

// Weighted A* pathfinder for trade carts & auxiliary guards
export function findPath(
  tiles: TileData[][],
  start: GridCoord,
  goal: GridCoord,
  preferPaved: boolean
): GridCoord[] | null {
  const key = (c: number, r: number) => r * GRID_COLS + c;
  const open: Array<{ col: number; row: number; f: number; g: number }> = [
    { col: start.col, row: start.row, f: 0, g: 0 },
  ];
  const cameFrom = new Map<number, GridCoord>();
  const gScore = new Map<number, number>();
  gScore.set(key(start.col, start.row), 0);

  while (open.length > 0) {
    let bestIdx = 0;
    for (let i = 1; i < open.length; i++) {
      if (open[i].f < open[bestIdx].f) bestIdx = i;
    }
    const current = open.splice(bestIdx, 1)[0];
    if (current.col === goal.col && current.row === goal.row) {
      const path: GridCoord[] = [];
      let cur: GridCoord | undefined = { col: current.col, row: current.row };
      while (cur) {
        path.push(cur);
        cur = cameFrom.get(key(cur.col, cur.row));
      }
      path.reverse();
      return path;
    }

    for (const nb of getNeighbors(current.col, current.row)) {
      const tile = tiles[nb.row][nb.col];
      // Can only cross water if a stone causeway road is paved there
      if (tile.isWater && !tile.hasRoad) continue;

      let stepCost = 5.5; // unpaved frontier land
      if (tile.hasRoad) {
        if (tile.roadDamaged) {
          stepCost = preferPaved ? 4.2 : 3.0;
        } else {
          stepCost = 1.0; // smooth Roman trunk road
        }
      } else {
        // steeper terrain slows unpaved carts further
        stepCost += tile.elevation * 0.5;
      }

      const curKey = key(current.col, current.row);
      const nbKey = key(nb.col, nb.row);
      const tentativeG = (gScore.get(curKey) ?? Infinity) + stepCost;
      if (tentativeG < (gScore.get(nbKey) ?? Infinity)) {
        cameFrom.set(nbKey, { col: current.col, row: current.row });
        gScore.set(nbKey, tentativeG);
        const h = Math.abs(nb.col - goal.col) + Math.abs(nb.row - goal.row);
        open.push({ col: nb.col, row: nb.row, g: tentativeG, f: tentativeG + h });
      }
    }
  }
  return null;
}

export function isPavedConnected(tiles: TileData[][], start: GridCoord, goal: GridCoord): boolean {
  const visited = new Set<number>();
  const queue: GridCoord[] = [start];
  visited.add(start.row * GRID_COLS + start.col);

  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur.col === goal.col && cur.row === goal.row) return true;
    for (const nb of getNeighbors(cur.col, cur.row)) {
      const id = nb.row * GRID_COLS + nb.col;
      if (visited.has(id)) continue;
      const t = tiles[nb.row][nb.col];
      if (t.hasRoad && !t.roadDamaged) {
        visited.add(id);
        queue.push(nb);
      }
    }
  }
  return false;
}
