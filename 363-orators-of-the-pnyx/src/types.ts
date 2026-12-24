export type FactionId = 'merchants' | 'sailors' | 'farmers';

export type SeasonName = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export type PolicyCategory = 'naval' | 'grain' | 'festival' | 'civic' | 'sparta';

export type GameScreen = 'title' | 'playing' | 'gameover';

export type TurnPhase =
  | 'wage_demand'
  | 'power_vacuum'
  | 'agenda'
  | 'deliberation'
  | 'voting'
  | 'result'
  | 'ostracism';

export interface FactionState {
  id: FactionId;
  name: string;
  leaderName: string;
  roleDesc: string;
  colorHex: string;
  colorInt: number;
  avatarPath: string;
  support: number; // 0..100
  exiledSeasons: number; // > 0 when ostracized
}

export interface PolicyEffects {
  treasury?: number;
  grain?: number;
  fleet?: number;
  sparta?: number;
  merchants?: number;
  sailors?: number;
  farmers?: number;
}

export interface PolicyCard {
  id: string;
  title: string;
  category: PolicyCategory;
  cost: number; // Drachmae spent if passed
  summary: string;
  historicalNote: string;
  isNavalExpedition?: boolean;
  isPopulist?: boolean;
  factionBias: Record<FactionId, number>; // -25 to +25 base vote sway
  onPass: PolicyEffects;
  onFail?: PolicyEffects;
}

export interface OratoryTactic {
  id: string;
  label: string;
  cost: number;
  waterCost: number;
  desc: string;
  apply: (policy: PolicyCard) => {
    yesBonus: number;
    spartaDelta?: number;
    favoredFaction?: FactionId;
    feedback: string;
  };
}

export interface PowerVacuumChoice {
  label: string;
  desc: string;
  effects: PolicyEffects;
  resultText: string;
}

export interface PowerVacuumEvent {
  title: string;
  description: string;
  choices: [PowerVacuumChoice, PowerVacuumChoice];
}

export interface TurnResult {
  badgeText: string;
  badgeType: 'pass' | 'fail' | 'ostracism';
  headline: string;
  details: string;
  civicNote: string;
  yesPct?: number;
}

export interface SaveRecord {
  bestScore: number;
  termsCompleted: number;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  phase: TurnPhase;
  seasonIndex: number; // 1..12
  maxSeasons: number;
  year: number;
  seasonName: SeasonName;
  treasury: number;
  grain: number;
  fleet: number;
  sparta: number;
  score: number;
  lives: number;
  policySurcharge: number;
  surchargeSeasons: number;
  waterMeasures: number;
  maxWaterMeasures: number;
  projectedYesPct: number;
  passedBills: number;
  ostracismsCount: number;
  victory: boolean;
  endReason: string;
  factions: Record<FactionId, FactionState>;
  currentAgenda: PolicyCard[];
  selectedPolicy: PolicyCard | null;
  usedTactics: string[];
  pendingVacuum: PowerVacuumEvent | null;
  lastResult: TurnResult | null;
  activeAlerts: { text: string; crisis: boolean }[];
  player: { x: number; y: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectPolicy(index: number): void;
  callVote(): void;
  nextTurn(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
