export type ToolType = 'road' | 'aqueduct' | 'repair' | 'grain' | 'guards';

export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface GridCoord {
  col: number;
  row: number;
}

export interface TileData {
  col: number;
  row: number;
  elevation: number; // 0 = sea, 1..5 = land elevation contours
  isWater: boolean;
  hasRoad: boolean;
  roadDamaged: boolean;
  roadWear: number; // 0..100
  hasAqueduct: boolean;
  aqueductDamaged: boolean;
  aqueductFlowing: boolean;
  aqueductStalled: boolean;
  aqueductHead: number; // hydraulic elevation head
  isArch: boolean; // raised stone arch across lower valley
  cityId: string | null;
  springId: string | null;
  quakeFlash: number; // visual flash timer
}

export interface CityData {
  id: string;
  name: string;
  province: string;
  col: number;
  row: number;
  isCapital: boolean;
  hasWater: boolean;
  roadConnectedToRome: boolean;
  waterLevel: number; // 0..100
  grainLevel: number; // 0..100
  unrest: number; // 0..100
  rioting: boolean;
  tradeCooldown: number;
}

export interface SpringData {
  id: string;
  name: string;
  col: number;
  row: number;
}

export interface CartEntity {
  id: number;
  kind: 'trade' | 'grain';
  fromCityId: string;
  toCityId: string;
  path: GridCoord[];
  pathIndex: number;
  progress: number; // 0..1 between current and next tile
  x: number; // grid col float
  y: number; // grid row float
  angle: number;
  pavedSteps: number;
  totalSteps: number;
  halted: boolean;
}

export interface GuardEntity {
  id: number;
  targetCityId: string;
  path: GridCoord[];
  pathIndex: number;
  progress: number;
  x: number;
  y: number;
  angle: number;
}

export interface FloatingNotice {
  id: number;
  col: number;
  row: number;
  text: string;
  color: string;
  age: number;
  duration: number;
}

export interface SimEvent {
  type:
    | 'pave'
    | 'aqueduct'
    | 'repair'
    | 'coin'
    | 'quake_warn'
    | 'quake'
    | 'riot'
    | 'calmed'
    | 'dispatch'
    | 'error'
    | 'victory'
    | 'defeat'
    | 'stalled';
  message?: string;
  col?: number;
  row?: number;
  amount?: number;
}

export interface GameStateSnapshot {
  screen: ScreenMode;
  paused: boolean;
  victory: boolean;
  score: number;
  lives: number;
  denarii: number;
  prosperity: number; // 0..100
  stability: number; // 0..100
  yearLabel: string;
  citiesSupplied: number;
  totalCities: number;
  selectedTool: ToolType;
  showContours: boolean;
  totalDenariiEarned: number;
  totalBuilt: number;
  riotsCalmed: number;
  player: {
    tool: ToolType;
    denarii: number;
    prosperity: number;
    stability: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  start(): void;
  restart(): void;
  pause(): void;
  resume(): void;
  selectTool(tool: ToolType): void;
  applyToolAt(col: number, row: number): boolean;
  triggerQuake(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
