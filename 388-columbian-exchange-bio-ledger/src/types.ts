export type RegionId =
  | 'plains'
  | 'meso_andes'
  | 'carib_brazil'
  | 'europe'
  | 'africa'
  | 'asia';

export type Hemisphere = 'western' | 'eastern';

export type CargoCategory = 'crop' | 'livestock' | 'pathogen';

export type CargoId =
  | 'potato'
  | 'maize'
  | 'sugarcane'
  | 'wheat'
  | 'cacao'
  | 'horse'
  | 'cattle'
  | 'pig'
  | 'pathogen';

export interface RegionConfig {
  id: RegionId;
  name: string;
  shortName: string;
  hemisphere: Hemisphere;
  color: string;
  colorHex: number;
  /** Normalized map coordinates [0..1] on atlas_map.png */
  pin: { u: number; v: number };
  /** Coastal departure/arrival point [0..1] */
  port: { u: number; v: number };
  initialPopulationM: number;
  initialCalories: number;
  initialEcoHealth: number;
  initialMobility: number;
  nativeCargoes: CargoId[];
  description: string;
}

export interface CargoConfig {
  id: CargoId;
  name: string;
  category: CargoCategory;
  textureKey: string;
  imagePath: string;
  cost: number;
  originHemisphere: Hemisphere;
  shortEffect: string;
  historicalNote: string;
}

export interface RegionState {
  id: RegionId;
  populationM: number;
  initialPopulationM: number;
  calories: number; // 0..150
  ecoHealth: number; // 0..100
  mobility: number; // 0..100
  marketDemand: number; // 0.7..1.6 multiplier
  marketLabel: string;
  species: CargoId[];
  pathogenExposed: boolean;
  pathogenSeverity: number; // 0..1 active epidemic shock
  plantationShift: boolean;
  popHistory: { year: number; pop: number }[];
}

export interface ActiveVoyage {
  id: string;
  from: RegionId;
  to: RegionId;
  cargo: CargoId;
  quarantined: boolean;
  hasHitchhikerPathogen: boolean;
  progress: number; // 0..1
  durationSec: number;
  departedYear: number;
}

export interface LedgerEntry {
  id: string;
  year: number;
  title: string;
  detail: string;
  tone: 'positive' | 'alert' | 'neutral';
  regionId?: RegionId;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  completedYear?: number;
}

export type GameMode = 'expedition' | 'sandbox';
export type ScreenState = 'title' | 'playing' | 'gameover';

export interface SimEvent {
  type: 'voyage_launched' | 'voyage_arrived' | 'epidemic' | 'milestone' | 'market_shift' | 'expedition_end';
  title: string;
  detail: string;
  tone: 'positive' | 'alert' | 'milestone' | 'neutral';
  regionId?: RegionId;
  cargoId?: CargoId;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    mode: GameMode;
    year: number;
    score: number;
    coins: number;
    paused: boolean;
    speed: number;
    transfers: number;
    milestonesDone: number;
    selectedOrigin: RegionId | null;
    selectedCargo: CargoId | null;
    quarantineEnabled: boolean;
    activeVoyages: number;
    regions: Record<RegionId, { pop: number; calories: number; eco: number; speciesCount: number }>;
    lives: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startExpedition(mode?: GameMode): void;
  dispatchRoute(from: RegionId, to: RegionId, cargo: CargoId, quarantined?: boolean): boolean;
  toggleLedger(force?: boolean): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
