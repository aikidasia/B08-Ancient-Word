export type ScreenState = 'title' | 'playing' | 'gameover';

export type BuildingType =
  | 'empty'
  | 'cottage'
  | 'waterwheel'
  | 'steam'
  | 'canal'
  | 'railway'
  | 'tenement'
  | 'park';

export type ToolType = 'inspect' | 'cottage' | 'canal' | 'tenement' | 'park' | 'demolish';

export type ReformId =
  | 'arbitration'
  | 'public_health_act'
  | 'factory_act'
  | 'smoke_abatement'
  | 'paved_walkways';

export interface TileData {
  col: number;
  row: number;
  isRiver: boolean;
  building: BuildingType;
  builtTick: number;
}

export interface BuildingConfig {
  type: BuildingType;
  label: string;
  shortDesc: string;
  cost: number;
  upkeep: number;
  textileOutput: number;
  jobs: number;
  housing: number;
  airPollution: number;
  waterPollution: number;
  sanitation: number;
  transportBonus: number;
  requiresRiver?: boolean;
  forbidsRiver?: boolean;
  upgradeTo?: BuildingType;
  upgradeCost?: number;
  spriteKey?: string;
}

export interface ReformConfig {
  id: ReformId;
  name: string;
  cost: number;
  repeatable?: boolean;
  description: string;
  effectSummary: string;
}

export interface ActiveCrisis {
  smogBlackout: boolean;
  smogTicksLeft: number;
  tenementDisease: boolean;
  generalStrike: boolean;
  cleanAirSurgeTicks: number;
}

export interface TownSnapshot {
  screen: ScreenState;
  endlessMode: boolean;
  outcome: 'none' | 'victory' | 'bankruptcy' | 'epidemic';
  year: number;
  tick: number;
  speed: 0 | 1 | 2;
  treasury: number;
  netIncome: number;
  textileOutput: number;
  outputGoal: number;
  workforceHoused: number;
  workforceNeeded: number;
  airQuality: number;
  publicHealth: number;
  workerMorale: number;
  transportMultiplier: number;
  crises: ActiveCrisis;
  enactedReforms: ReformId[];
  marginTrimTicks: number;
  score: number;
  tiles: TileData[];
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    treasury: number;
    textileOutput: number;
    airQuality: number;
    publicHealth: number;
    workerMorale: number;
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
