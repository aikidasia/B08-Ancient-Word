import { TileData, TileType } from './types';

export const GRID_COLS = 14;
export const GRID_ROWS = 9;

// Legend:
// S = RIVER_SOURCE (Tigris north, Euphrates south)
// C = CANAL
// G = GATE (internal sluice gate)
// F = FRONTIER_GATE (east border to rival city-state)
// P = FARM (upstream/downstream barley plot)
// B = BANK (clay embankment; can build Levee or station Spearman)
// Z = ZIGGURAT (City temple & barley storehouse)
// D = DESERT (outer sun-baked clay edge)
const LAYOUT_ROWS: string[] = [
  'DDBBGBBGBBGBBD', // row 0: northern rim / banks
  'SCGCCCGCGCCCGF', // row 1: Tigris Main Canal (west -> east to Frontier Gate)
  'DBPPBPPBPPBPPB', // row 2: upper farm terrace
  'DBPPBPPBPPBPPB', // row 3: upper-mid farm terrace
  'DBBGCCCGCBBZZB', // row 4: Central Royal Canal feeding mid-basin & Ziggurat
  'DBPPBPPBPPBPPB', // row 5: lower-mid farm terrace
  'DBPPBPPBPPBPPB', // row 6: lower farm terrace
  'SCGCCCGCGCCCGF', // row 7: Euphrates Main Canal (west -> east to Frontier Gate)
  'DDBBBBBBBBBBBD', // row 8: southern rim / banks
];

// Refine vertical cross-canals so water genuinely connects row 1 <-> row 4 <-> row 7
const CROSS_CANAL_COLS = [3, 7, 10];

export function createInitialGrid(): TileData[][] {
  const grid: TileData[][] = [];

  for (let row = 0; row < GRID_ROWS; row++) {
    const rowArr: TileData[] = [];
    for (let col = 0; col < GRID_COLS; col++) {
      let ch = LAYOUT_ROWS[row][col];

      // Carve vertical feeder canals at cols 3, 7, 10 connecting rows 1..7
      if (CROSS_CANAL_COLS.includes(col) && row >= 2 && row <= 6 && ch !== 'Z') {
        ch = 'C';
      }
      // Keep row 0 as clean bank/desert (no gates on row 0)
      if (row === 0 && ch === 'G') {
        ch = 'B';
      }

      const type = charToTileType(ch);
      const basin = getBasin(col, row, type);

      // Starting gate configuration: mostly OPEN, two mid gates set to DIVERT so crops start irrigated!
      let gateState: TileData['gateState'] = 'OPEN';
      if (type === 'GATE' && (col === 2 || col === 6)) {
        gateState = 'DIVERT';
      }

      const isWater =
        type === 'RIVER_SOURCE' || type === 'CANAL' || type === 'GATE' || type === 'FRONTIER_GATE';

      // Pre-place two protective mudbrick levees shielding the Ziggurat
      const preLevee = type === 'BANK' && col === 10 && (row === 3 || row === 5);

      rowArr.push({
        col,
        row,
        type,
        basin,
        waterLevel: isWater ? 0.72 : 0,
        silt: isWater && type !== 'RIVER_SOURCE' ? 12 + ((col * 3 + row * 5) % 14) : 0,
        gateState,
        gateHp: 100,
        hasLevee: preLevee,
        leveeHp: preLevee ? 100 : 0,
        moisture: type === 'FARM' ? 52 : 0,
        cropGrowth: type === 'FARM' ? 25 + ((col * 11 + row * 7) % 30) : 0,
        flooded: false,
        overflowing: false,
        siltWorkRemaining: 0,
      });
    }
    grid.push(rowArr);
  }

  // Ensure bank tile directly west of Ziggurat (col 10, row 4 is canal; col 11, row 4 is Z; col 9, row 4 is bank/gate)
  // Actually let's make (9,4) a CANAL, (10,4) a GATE or BANK? Let's verify row 4:
  // 'DBBGCCCGCBBZZB' ->
  // col 0:D, 1:B, 2:B, 3:G(vertical cross), 4:C, 5:C, 6:C, 7:G(vertical cross), 8:C, 9:B, 10:B(->C from cross), 11:Z, 12:Z, 13:B
  // Let's make (10,4) a CANAL so the east cross-canal connects north-south smoothly, and (11,3) & (11,5) levees can protect Ziggurat!
  grid[4][9].type = 'CANAL';
  grid[4][9].waterLevel = 0.68;
  grid[4][10].type = 'CANAL';
  grid[4][10].waterLevel = 0.65;

  // Give col 11 row 3 and row 5 banks next to Ziggurat? Right now col 11 row 3 is P (farm) and col 11 row 4 is Z.
  // Let's make (11,4) and (12,4) Ziggurat; (11,3) and (11,5) BANKs so players can fortify around the Ziggurat!
  grid[3][11].type = 'BANK';
  grid[3][11].moisture = 0;
  grid[3][11].cropGrowth = 0;
  grid[3][11].hasLevee = true;
  grid[3][11].leveeHp = 100;

  grid[5][11].type = 'BANK';
  grid[5][11].moisture = 0;
  grid[5][11].cropGrowth = 0;
  grid[5][11].hasLevee = true;
  grid[5][11].leveeHp = 100;

  return grid;
}

function charToTileType(ch: string): TileType {
  switch (ch) {
    case 'S':
      return 'RIVER_SOURCE';
    case 'C':
      return 'CANAL';
    case 'G':
      return 'GATE';
    case 'F':
      return 'FRONTIER_GATE';
    case 'P':
      return 'FARM';
    case 'Z':
      return 'ZIGGURAT';
    case 'D':
      return 'DESERT';
    default:
      return 'BANK';
  }
}

function getBasin(col: number, row: number, type: TileType): TileData['basin'] {
  if (type === 'ZIGGURAT') return 'CITY';
  if (col === 0 || col === GRID_COLS - 1 || row === 0 || row === GRID_ROWS - 1) return 'BORDER';
  return col <= 6 ? 'UPSTREAM' : 'DOWNSTREAM';
}

export function isWaterTile(type: TileType): boolean {
  return type === 'RIVER_SOURCE' || type === 'CANAL' || type === 'GATE' || type === 'FRONTIER_GATE';
}
