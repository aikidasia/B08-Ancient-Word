export type GameScreen = 'title' | 'playing' | 'victory' | 'gameover';

export type PlotState = 'forest' | 'cleared' | 'growing' | 'harvestable' | 'fallow';

export type SeasonKind = 'dry' | 'early_rain' | 'monsoon' | 'late_rain';

export type DroughtSeverity = 'none' | 'mild' | 'severe';

export type SelectionTarget =
  | { kind: 'observatory' }
  | { kind: 'reservoir' }
  | { kind: 'chultun'; index: number }
  | { kind: 'plot'; id: number };

export interface MilpaPlot {
  id: number;
  name: string;
  x: number; // world coordinates relative to center (0,0)
  y: number;
  state: PlotState;
  soilFertility: number; // 0..100
  growth: number; // 0..100 when growing
  fallowProgress: number; // 0..100 when fallow
  consecutiveCrops: number;
  zenithBlessed: boolean;
  hydration: number; // 0..100
}

export interface Polity {
  id: string;
  name: string;
  specialty: string;
  trust: number; // 0..100
  importDaysLeft: number;
  foodPerImport: number;
  waterBonusPerImport: number;
  brokenWarningSent: boolean;
}

export interface CalendarInfo {
  totalDay: number; // 0-indexed day since start
  year: number; // 1..5
  dayOfYear: number; // 0..364
  tzolkinNumber: number; // 1..13
  tzolkinDayName: string;
  tzolkinIndex: number; // 0..259
  haabDay: number; // 0..19 (or 0..4 for Wayeb')
  haabMonthName: string;
  season: SeasonKind;
  seasonLabel: string;
  isZenith: boolean;
  daysToNextZenith: number;
  daysToNextRain: number;
  droughtSeverity: DroughtSeverity;
  forecastText: string;
}

export interface SimEvent {
  type: 'toast' | 'floating' | 'sfx' | 'end';
  text?: string;
  x?: number;
  y?: number;
  color?: string;
  sfx?: string;
  outcome?: 'victory' | 'gameover';
}

export interface SimSnapshot {
  screen: GameScreen;
  paused: boolean;
  speed: 1 | 2 | 4;
  population: number;
  maxPopulationReached: number;
  food: number;
  reservoirWater: number;
  reservoirCapacity: number;
  chultunWater: number;
  chultunCapacity: number;
  divertRunoff: boolean;
  waterRationing: boolean;
  jadePrestige: number;
  avgSoilHealth: number;
  score: number;
  dredgeCooldownDays: number;
  totalHarvests: number;
  calendar: CalendarInfo;
  plots: MilpaPlot[];
  polities: Polity[];
  selection: SelectionTarget;
  endReason: string;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    population: number;
    food: number;
    water: number;
    day: number;
    year: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
