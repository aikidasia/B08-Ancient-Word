export type ScreenState = 'title' | 'playing' | 'gameover';

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Dry Winter';

export type Role = 'foraging' | 'farming' | 'herding' | 'toolmaking';

export type ToolId = 'sickles' | 'axes' | 'irrigation';
export type ArtisanId = 'potters' | 'weavers';

export interface FarmPlotState {
  id: number;
  fertility: number; // 0..100
  isFallow: boolean;
  /** 0 = fallow, 1 = sprouting, 2 = ripe wheat, 3 = depleted cracked */
  visualFrame: number;
}

export interface RoleAllocation {
  foraging: number;
  farming: number;
  herding: number;
  toolmaking: number;
}

export interface UnlocksState {
  potters: boolean;
  weavers: boolean;
  sickles: boolean;
  axes: boolean;
  irrigation: boolean;
}

export interface YieldEvent {
  source: Role | 'winter' | 'hearth' | 'fallow';
  amount: number;
  label: string;
  color: string;
}

export interface AlertMessage {
  id: number;
  text: string;
  kind: 'info' | 'warn' | 'unlock';
}

export interface SimulationState {
  screen: ScreenState;
  paused: boolean;
  speed: 1 | 2;
  year: number;
  decade: number;
  seasonIndex: number; // 0..3
  season: Season;
  seasonProgress: number; // 0..1
  population: number;
  maxPopulation: number;
  peakPopulation: number;
  roles: RoleAllocation;
  food: number;
  maxFood: number;
  winterNeed: number;
  laborTime: number;
  nextToolThreshold: number | null;
  nextToolName: string | null;
  plots: FarmPlotState[];
  avgSoilHealth: number;
  famineWarning: boolean;
  starvationTimer: number;
  unlocks: UnlocksState;
  score: number;
  decadeMilestoneShown: boolean;
  hutsCount: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    year: number;
    season: Season;
    food: number;
    winterNeed: number;
    avgSoilHealth: number;
    population: number;
    roles: RoleAllocation;
    unlocks: UnlocksState;
    player: { x: number; y: number; population: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
  assignRole(role: Role, delta: number): void;
  togglePlotFallow(plotId: number): void;
  rotateFallow(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
