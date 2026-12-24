export type TileType =
  | 'meadow'
  | 'river_source'
  | 'canal'
  | 'baray'
  | 'sluice'
  | 'temple'
  | 'paddy'
  | 'jungle';

export type SeasonId = 'monsoon' | 'early_dry' | 'late_dry';

export type ToolId = 'canal' | 'baray' | 'sluice' | 'dredge' | 'demolish';

export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface TileData {
  col: number;
  row: number;
  type: TileType;
  /** Current water volume stored in this tile (0..capacity) */
  water: number;
  /** Max water volume capacity */
  capacity: number;
  /** Silt buildup (0..100); slows flow and raises flood risk */
  silt: number;
  /** For sluice gates: true = open (water flows), false = closed (blocks flow) */
  gateOpen: boolean;
  /** For rice paddies: soil moisture (0..100) */
  moisture: number;
  /** For rice paddies: crop growth progress (0..100, harvests at 100) */
  growth: number;
  /** Flood damage timer / intensity (0..1) for visual feedback */
  floodAlert: number;
  /** Temple hydration health (0..100) */
  templeHealth: number;
  /** Flow direction vector for subtle animated ripples */
  flowX: number;
  flowY: number;
}

export interface FestivalBoat {
  id: number;
  path: Array<{ col: number; row: number }>;
  progress: number; // continuous index along path
  speed: number;
  x: number;
  y: number;
  angle: number;
}

export interface SimEvent {
  type:
    | 'harvest'
    | 'year_complete'
    | 'flood'
    | 'silt_surge'
    | 'silt_cleared'
    | 'offering'
    | 'festival'
    | 'triumph'
    | 'gameover';
  message: string;
  col?: number;
  row?: number;
  severity?: 'info' | 'alert' | 'celebrate';
}

export interface SaveRecord {
  schemaVersion: number;
  bestPopulation: number;
  bestHarvests: number;
  bestYear: number;
}

export interface GameStateSnapshot {
  screen: ScreenMode;
  score: number;
  lives: number;
  year: number;
  season: SeasonId;
  seasonName: string;
  yearProgress: number; // 0..1
  harvestsThisYear: number;
  totalHarvests: number;
  population: number;
  waterReserves: number;
  morale: number;
  stone: number;
  paused: boolean;
  speed: 1 | 2;
  selectedTool: ToolId;
  siltSurgeActive: boolean;
  festivalActive: boolean;
  festivalCooldown: number;
  offeringCooldown: number;
  triumphShown: boolean;
  player: {
    selectedTool: ToolId;
    stone: number;
    morale: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  setTool(tool: ToolId): void;
  triggerOffering(): boolean;
  triggerFestival(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
