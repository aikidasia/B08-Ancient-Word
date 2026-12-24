export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export type PillarId = 'flood' | 'frontier' | 'relief';

export type DecreeId =
  | 'inspectors'
  | 'river_rite'
  | 'fair_tax'
  | 'noble_alliance'
  | 'open_granaries'
  | 'corvee_levees';

export type GameScreen = 'title' | 'playing' | 'chronicle' | 'victory' | 'gameover';

export type HazardType =
  | 'river_thaw'
  | 'water_spirit'
  | 'monsoon'
  | 'great_monsoon'
  | 'drought'
  | 'rival_raids'
  | 'golden_harvest';

export interface DecreeDef {
  id: DecreeId;
  name: string;
  shortDesc: string;
  bronzeCost: number;
  grainCost: number;
}

export interface PillarAllocations {
  flood: number; // 0..3
  frontier: number; // 0..3
  relief: number; // 0..3
}

export interface SeasonReport {
  turn: number;
  year: number;
  season: Season;
  headline: string;
  narrative: string;
  hazard: HazardType;
  dikeBreached: boolean;
  mandateDelta: number;
  deltas: Array<{ label: string; value: string; positive: boolean }>;
}

export interface RunState {
  schemaVersion: number;
  screen: GameScreen;
  turn: number; // 1..12+ (12 = 3 years Golden Age milestone)
  year: number;
  seasonIndex: number; // 0=Spring, 1=Summer, 2=Autumn, 3=Winter
  endless: boolean;

  mandate: number; // 0..100
  lastMandateDelta: number;
  bronze: number;
  grain: number;

  dikes: number; // 0..100
  morale: number; // 0..100
  frontier: number; // 0..100
  corruption: number; // 0..100
  panic: number; // 0..100 (Water Spirit panic)

  floodStain: number; // 0..1 visual ink stain intensity
  score: number;
  breachesSuffered: number;
  seasonsSurvived: number;

  forecast: HazardType;
  forecastLabel: string;
  availableDecrees: DecreeId[];
  selectedDecree: DecreeId;
  allocations: PillarAllocations;
  lastReport: SeasonReport | null;
}

export interface LifetimeRecords {
  bestScore: number;
  goldenAges: number;
  longestReign: number;
}

export interface GameHandle {
  state: {
    screen: string;
    score: number;
    lives: number;
    mandate: number;
    turn: number;
    year: number;
    season: Season;
    bronze: number;
    grain: number;
    dikes: number;
    morale: number;
    frontier: number;
    floodStain: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewRun(): void;
  resolveTurn(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
