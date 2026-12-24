export type Continent = 'Europe' | 'Asia' | 'Africa';

export type TaxFarmLevel = 0 | 1 | 2 | 3; // 0: Light, 1: Standard, 2: Heavy, 3: Extortionate

export type CharterType = 'tolerant' | 'centralized';

export type UprisingAction = 'envoys' | 'artillery' | 'blockade';

export type ScreenState = 'title' | 'playing' | 'gameover';

export interface ProvinceConfig {
  id: string;
  name: string;
  title: string;
  continent: Continent;
  /** Normalized position on the 2048x1024 map image [0..1] */
  mapX: number;
  mapY: number;
  coastal: boolean;
  frontier: boolean;
  baseTax: number;
  baseOverlandTrade: number;
  baseMaritimeTrade: number;
  initialLoyalty: number;
  initialProsperity: number;
  initialTaxFarm: TaxFarmLevel;
  initialCharter: CharterType;
  initialPortModernized: boolean;
  initialArtilleryBattery: boolean;
  initialMeddling: boolean;
  lore: string;
}

export interface ProvinceState extends ProvinceConfig {
  loyalty: number; // 0-100
  prosperity: number; // 0-100
  taxFarm: TaxFarmLevel;
  charter: CharterType;
  portModernized: boolean;
  artilleryBattery: boolean;
  uprising: boolean;
  blockadeTurns: number;
  foreignMeddling: boolean;
  corruptTaxFarm: boolean;
  actedThisTurn: boolean;
}

export interface EventChoice {
  id: string;
  label: string;
  summary: string;
  effectsText: string;
  apply: (state: EmpireGameState) => string;
}

export interface CourtEvent {
  id: string;
  title: string;
  category: 'Palace Intrigue' | 'Scholarly Debate' | 'Trade & Diplomacy' | 'Provincial Petition';
  description: string;
  choices: EventChoice[];
}

export interface TurnSummary {
  turn: number;
  year: number;
  taxIncome: number;
  overlandIncome: number;
  maritimeIncome: number;
  upkeep: number;
  netGold: number;
  headlines: string[];
}

export interface VictoryEvaluation {
  won: boolean;
  reason: string;
  grade: 'S' | 'A' | 'B' | 'C' | 'F';
  legitimacyScore: number;
  modernizedPorts: number;
  artilleryBatteries: number;
  tolerantProvinces: number;
}

export interface EmpireGameState {
  screen: ScreenState;
  turn: number;
  maxTurns: number;
  year: number;
  treasury: number;
  stability: number; // 0-100
  artilleryStrength: number; // 0-100
  atlanticShiftPct: number; // 0-65% reduction in overland tolls
  score: number;
  selectedProvinceId: string | null;
  provinces: ProvinceState[];
  activeEvent: CourtEvent | null;
  usedEventIds: string[];
  lastTurnSummary: TurnSummary | null;
  victory: VictoryEvaluation | null;
  paused: boolean;
}

export interface TradeRouteDef {
  from: string;
  to: string;
  kind: 'overland' | 'maritime';
  curveOffset: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    turn: number;
    treasury: number;
    stability: number;
    artilleryStrength: number;
    selectedProvinceId: string | null;
    activeEventId: string | null;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restart(): void;
  selectProvince(id: string | null): void;
  endTurn(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
