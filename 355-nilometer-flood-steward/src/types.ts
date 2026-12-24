export type SeasonId = 'akhet' | 'peret' | 'shemu';

export type BasinId = 'north' | 'central' | 'south';

export type PublicWorkId = 'dikes' | 'canals' | 'granary' | 'temple';

export type RationLevel = 'scant' | 'standard' | 'generous';

export type FloodBand = 'drought' | 'ideal' | 'deluge';

export type ScreenState = 'title' | 'playing' | 'victory' | 'gameover';

export interface BasinState {
  id: BasinId;
  name: string;
  subtitle: string;
  sluiceOpen: boolean;
  silt: number; // 0..100 fertile black silt (Kemet)
  waterLevel: number; // 0..100 visual water fill
  farmers: number; // assigned during Peret
  lastHarvest: number;
  damaged: boolean;
}

export interface EventChoice {
  id: string;
  label: string;
  effectText: string;
  canAfford: boolean;
}

export interface ActiveEvent {
  id: string;
  kind: 'locusts' | 'caravan' | 'audit';
  kicker: string;
  title: string;
  description: string;
  choices: EventChoice[];
}

export interface AkhetPreview {
  effectiveCubits: number;
  floodBand: FloodBand;
  basinProjectedSilt: Record<BasinId, number>;
  projectedDikeDelta: number;
  dikeRiskWarning: boolean;
  siltWarning: boolean;
}

export interface PeretPreview {
  basinProjectedYield: Record<BasinId, number>;
  totalProjectedYield: number;
}

export interface ShemuPreview {
  harvestedThisSeason: number;
  tributeDue: number;
  rationCost: number;
  rationLoyaltyDelta: number;
  banquetCost: number;
  netGrainDelta: number;
  projectedGrain: number;
}

export interface GameState {
  screen: ScreenState;
  year: number;
  targetYears: number;
  endless: boolean;
  season: SeasonId;
  cubits: number;
  grain: number;
  maxGrain: number;
  loyalty: number; // 0..100
  dikes: number; // 0..100
  favor: number; // 0..100
  score: number;
  highScore: number;
  totalFarmers: number;
  spillwayOpen: boolean;
  basins: Record<BasinId, BasinState>;
  publicWorks: Record<PublicWorkId, number>;
  rationLevel: RationLevel;
  hostBanquet: boolean;
  harvestedThisYear: number;
  lastChronicle: string;
  activeEvent: ActiveEvent | null;
  gameOverReason: string;
  monumentsBuilt: number;
  droughtsSurvived: number;
  banquetsHosted: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    year: number;
    season: SeasonId;
    cubits: number;
    grain: number;
    loyalty: number;
    dikes: number;
    favor: number;
    player: { x: number; y: number };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  advanceSeason?: () => void;
  startGame?: () => void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
