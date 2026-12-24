export type ProvinceId = 'magadha' | 'kalinga' | 'taxila' | 'ujjain' | 'suvarnagiri';

export type InvestmentKey = 'roads' | 'clinics' | 'edicts' | 'academy';

export type Season = 'Spring' | 'Monsoon' | 'Harvest' | 'Winter';

export type EraId = 1 | 2 | 3;

export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';

export interface ProvinceConfig {
  id: ProvinceId;
  name: string;
  shortName: string;
  region: string;
  lore: string;
  /** Normalized map position (0..1) on the 2048x1024 subcontinent map */
  nx: number;
  ny: number;
  baseTribute: number;
  initialStability: number;
  baseDecay: number;
  initialLevels: Record<InvestmentKey, number>;
}

export interface RoadEdge {
  from: ProvinceId;
  to: ProvinceId;
  /** Optional midpoint control (normalized 0..1) for graceful curved routes */
  cx: number;
  cy: number;
  isGrandTrunk: boolean;
}

export interface InvestmentDef {
  key: InvestmentKey;
  name: string;
  shortName: string;
  maxLevel: number;
  costs: number[];
  tributeBonus: number[];
  stabilityInstant: number[];
  effectSummary: string;
  description: string;
  actionVerb: string;
}

export interface ProvinceState {
  id: ProvinceId;
  stability: number;
  levels: Record<InvestmentKey, number>;
}

export interface MonsoonOutcome {
  gambled: boolean;
  succeeded: boolean;
  goldDelta: number;
  stabilityDelta: number;
  message: string;
}

export interface SavePayload {
  schemaVersion: number;
  turn: number;
  year: number;
  seasonIndex: number;
  revenue: number;
  totalTribute: number;
  era: EraId;
  provinces: Record<ProvinceId, ProvinceState>;
  selectedProvince: ProvinceId | null;
  monsoonPending: boolean;
  lastChronicle: string;
}

export interface LifetimeRecords {
  bestScore: number;
  victories: number;
  fastestYears: number | null;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    revenue: number;
    avgStability: number;
    era: EraId;
    turn: number;
    year: number;
    season: Season;
    academiesBuilt: number;
    edictsBuilt: number;
    monsoonPending: boolean;
    selectedProvince: ProvinceId | null;
    player: { x: number; y: number; province: ProvinceId };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  selectProvince(id: ProvinceId): void;
  invest(id: ProvinceId, key: InvestmentKey): boolean;
  nextSeason(): void;
  resolveMonsoon(gamble: boolean): void;
  startNewGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
