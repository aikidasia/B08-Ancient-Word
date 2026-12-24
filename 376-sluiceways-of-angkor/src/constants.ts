import type { SeasonId, TileType, ToolId } from './types';

export const GRID_COLS = 14;
export const GRID_ROWS = 10;

export const YEAR_DURATION_SEC = 60;
export const MONSOON_END = 0.4; // 0..24s
export const EARLY_DRY_END = 0.7; // 24..42s

export const SEASON_INFO: Record<
  SeasonId,
  { name: string; inflowPerSource: number; evaporation: number; siltRate: number; tintHex: number }
> = {
  monsoon: {
    name: 'Wet Monsoon',
    inflowPerSource: 44,
    evaporation: 0.4,
    siltRate: 2.2,
    tintHex: 0x20404c,
  },
  early_dry: {
    name: 'Early Dry',
    inflowPerSource: 16,
    evaporation: 1.4,
    siltRate: 0.7,
    tintHex: 0xffe4a0,
  },
  late_dry: {
    name: 'Late Dry',
    inflowPerSource: 5,
    evaporation: 2.5,
    siltRate: 0.35,
    tintHex: 0xffb86c,
  },
};

export const TOOL_COSTS: Record<ToolId, number> = {
  canal: 10,
  baray: 35,
  sluice: 20,
  dredge: 0,
  demolish: 0,
};

export const TILE_CAPACITIES: Record<TileType, number> = {
  meadow: 0,
  jungle: 0,
  river_source: 140,
  canal: 100,
  baray: 520,
  sluice: 100,
  temple: 120,
  paddy: 0,
};

export const TOOL_HINTS: Record<ToolId, string> = {
  canal: 'Click or drag to carve sandstone canals (10 Stone). Connect south edge for a spillway.',
  baray: 'Place Baray Reservoirs (35 Stone) to store 5× monsoon water for the dry season.',
  sluice: 'Place Sluice Gates (20 Stone). Click any Sluice Gate to toggle Open / Closed.',
  dredge: 'Click or drag over muddy silted canals & gates to clear silt and prevent floods.',
  demolish: 'Click player-built canals, barays, or sluices to reclaim 50% Stone.',
};

export const OFFERING_WATER_COST = 120;
export const OFFERING_COOLDOWN_SEC = 10;

export const FESTIVAL_WATER_REQ = 250;
export const FESTIVAL_MORALE_REQ = 65;
export const FESTIVAL_COOLDOWN_SEC = 28;
export const FESTIVAL_DURATION_SEC = 12;

export const HARVEST_GOAL_PER_YEAR = 3;
export const TRIUMPH_POP_GOAL = 900;

/**
 * Initial 14x10 Angkor Valley layout:
 *  R = Catchment River Source (north edge)
 *  J = Lush Jungle Foothills
 *  T = Monumental Temple Hub
 *  P = Fertile Terraced Rice Paddy
 *  C = Starter Canal
 *  B = Starter Baray Reservoir
 *  S = Starter Sluice Gate
 *  . = Fertile Meadow
 */
export const INITIAL_MAP: string[] = [
  'JJJRJJJJJJRJJJ',
  'J..C......C..J',
  '...C.PP..PC...',
  '..PC.PP...CP..',
  '..PBC.T...CP..',
  '...S..C...S...',
  '..T...C...PT..',
  '..PP..PP..PP..',
  '....PP..PP....',
  '..............',
];

export function charToTileType(ch: string): TileType {
  switch (ch) {
    case 'R':
      return 'river_source';
    case 'J':
      return 'jungle';
    case 'T':
      return 'temple';
    case 'P':
      return 'paddy';
    case 'C':
      return 'canal';
    case 'B':
      return 'baray';
    case 'S':
      return 'sluice';
    default:
      return 'meadow';
  }
}
