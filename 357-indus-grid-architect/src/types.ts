export type ToolType =
  | 'residential'
  | 'well'
  | 'drain'
  | 'granary'
  | 'dredge'
  | 'rod'
  | 'seal'
  | 'demolish';

export type BuildingType = 'none' | 'residential' | 'well' | 'drain' | 'granary' | 'wall';

export type SeasonPhase = 'dry' | 'monsoon';

export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';

export interface TileData {
  gx: number;
  gy: number;
  elevation: number; // 0 = river/canal, 1 = lower ward, 2 = middle terrace, 3 = citadel mound
  isRiver: boolean;
  building: BuildingType;
  silt: number; // 0..100 on river/canal tiles
  floodLevel: number; // 0..100 on land tiles
  hasWater: boolean; // covered by a nearby well
  isDrained: boolean; // connected downhill via drains to an unblocked canal/river
  flowDir: { dx: number; dy: number } | null; // downhill flow vector for drains/contours
  stamped: boolean; // surveyed with 1:2:4 brick seal
}

export interface TradeBarge {
  id: number;
  pathIndex: number; // float index along canal path
  speed: number;
  baseValue: number;
  rivalBid: number;
  stamped: boolean;
  resolved: boolean;
  outbidWon: boolean;
  x: number;
  y: number;
}

export interface CitySnapshot {
  screen: GameScreen;
  score: number; // Trade Prosperity
  lives: number; // Rounded City Health for contract checks
  health: number; // 0..100
  bricks: number;
  population: number;
  monsoonCycle: number;
  season: SeasonPhase;
  seasonTimer: number;
  weightTier: number; // 1..3
  brickCompliance: number; // 0..100%
  floodingCount: number;
  siltedCount: number;
  contourOn: boolean;
  selectedTool: ToolType;
  paused: boolean;
  endless: boolean;
  player: { gx: number; gy: number; tool: ToolType };
}

export interface GameHandle {
  state: CitySnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
  selectTool(tool: ToolType): void;
  toggleContour(): void;
  placeAt(gx: number, gy: number): boolean;
  triggerMonsoon(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export const GRID_SIZE = 12;
export const TARGET_PROSPERITY = 1000;
export const DRY_DURATION = 34;
export const MONSOON_DURATION = 16;

export const TOOL_COSTS: Record<ToolType, number> = {
  residential: 30,
  well: 40,
  drain: 15,
  granary: 75,
  dredge: 20,
  rod: 0,
  seal: 45,
  demolish: 0,
};
