export type ProvinceId =
  | 'italia'
  | 'gallia'
  | 'hispania'
  | 'britannia'
  | 'africa'
  | 'illyricum';

export type TaxLevel = 'low' | 'normal' | 'high';
export type EconomicState = 'coinage' | 'strained' | 'barter';
export type SeasonName = 'Spring' | 'Summer' | 'Autumn' | 'Winter';
export type GameScreen = 'title' | 'playing' | 'gameover';

export interface ProvinceConfig {
  id: ProvinceId;
  name: string;
  subtitle: string;
  nx: number; // Normalized X on 2048x1024 map
  ny: number; // Normalized Y on 2048x1024 map
  neighbors: ProvinceId[];
  baseTax: number;
  baseUpkeep: number;
  initialLoyalty: number;
  initialThreat: number;
  isFrontier: boolean;
  /** Normalized polygon points around the province for subtle mosaic tint */
  polygon: Array<[number, number]>;
}

export interface ProvinceState {
  id: ProvinceId;
  name: string;
  subtitle: string;
  taxLevel: TaxLevel;
  loyalty: number; // 0..100
  threat: number; // 0..100
  seceded: boolean;
  rebelStrength: number; // 0..100 when seceded
  economicState: EconomicState;
  reinforcedThisSeason: boolean;
  bribedThisSeason: boolean;
  subversionProgress: number; // 0..100
}

export interface CrisisChoice {
  label: string;
  effectSummary: string;
  apply: (state: ImperialState) => string;
}

export interface CrisisEvent {
  id: string;
  title: string;
  provinceId?: ProvinceId;
  description: string;
  choices: CrisisChoice[];
}

export interface ImperialState {
  screen: GameScreen;
  seasonIndex: number; // 0..15 (16 seasons total)
  maxSeasons: number;
  year: number;
  seasonName: SeasonName;
  treasury: number;
  silverContent: number; // 10..100
  inflation: number; // 5..100
  stability: number; // 0..100
  mercenaryReliance: number; // 0..100
  debasedThisSeason: boolean;
  mercenariesThisSeason: boolean;
  selectedProvince: ProvinceId;
  provinces: Record<ProvinceId, ProvinceState>;
  activeCrisis: CrisisEvent | null;
  usedEventIds: string[];
  lastMessage: string;
  lastMessageAlert: boolean;
  victory: boolean;
  endReason: string;
  score: number;
}

export interface MapToastEvent {
  provinceId: ProvinceId;
  text: string;
  color: string;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    seasonIndex: number;
    treasury: number;
    silverContent: number;
    inflation: number;
    stability: number;
    selectedProvince: ProvinceId;
    secededCount: number;
    hasActiveCrisis: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectProvince(id: ProvinceId): void;
  advanceSeason(): void;
  debaseCoinage(): void;
  recruitMercenaries(): void;
  chooseCrisis(index: number): void;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
