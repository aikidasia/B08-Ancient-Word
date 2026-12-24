export type PrefectureId =
  | 'nagasaki'
  | 'kansai'
  | 'nagoya'
  | 'tokyo'
  | 'sendai'
  | 'sapporo';

export type BuildType = 'rail' | 'school' | 'industry';

export type TaxLevel = 'low' | 'balanced' | 'heavy';

export type SamuraiPolicyId = 'pensions' | 'police' | 'vocational';

export type MissionId =
  | 'iwakura'
  | 'british_shipyards'
  | 'prussian_banking'
  | 'constitution';

export type GameScreen = 'title' | 'playing' | 'gameover';

export interface PrefectureConfig {
  id: PrefectureId;
  name: string;
  region: string;
  nx: number;
  ny: number;
  traitTitle: string;
  traitDesc: string;
  industryKind: 'mill' | 'shipyard';
  railCostMult: number;
  schoolCostMult: number;
  industryCostMult: number;
  exportMult: number;
  unrestPressure: number;
}

export interface PrefectureState {
  id: PrefectureId;
  rail: number; // 0..3
  school: number; // 0..3
  industry: number; // 0..3
}

export interface RailLink {
  from: PrefectureId;
  to: PrefectureId;
  name: string;
}

export interface MissionConfig {
  id: MissionId;
  name: string;
  subtitle: string;
  cost: number;
  turns: number;
  description: string;
  effectText: string;
  requiresEducation?: number;
  requiresStability?: number;
  requiresMission?: MissionId;
}

export interface ActiveMission {
  id: MissionId;
  turnsRemaining: number;
}

export interface GameEventChoice {
  label: string;
  effectHint: string;
  apply: (state: GameState) => string;
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  minYear: number;
  maxYear: number;
  condition?: (state: GameState) => boolean;
  choices: GameEventChoice[];
}

export interface TurnDelta {
  netIncome: number;
  taxIncome: number;
  exportIncome: number;
  policyUpkeep: number;
  debtInterest: number;
  stabilityChange: number;
}

export interface GameState {
  screen: GameScreen;
  year: number;
  turn: number;
  treasury: number;
  debt: number;
  debtCapacity: number;
  debtRatio: number; // 0..100+
  stability: number; // 0..100
  samuraiIntegrated: number; // 0..100
  education: number; // 0..100
  industry: number; // 0..100
  sovereignty: number; // 0..100
  taxLevel: TaxLevel;
  samuraiPolicies: Record<SamuraiPolicyId, boolean>;
  prefectures: Record<PrefectureId, PrefectureState>;
  selectedPrefecture: PrefectureId;
  activeMission: ActiveMission | null;
  completedMissions: MissionId[];
  triggeredEvents: string[];
  pendingEventId: string | null;
  peakDebtRatio: number;
  totalProjectsBuilt: number;
  victory: boolean;
  endReason: string;
  score: number;
  lastDelta: TurnDelta;
}

export interface MapEffectEvent {
  prefectureId: PrefectureId;
  text: string;
  color: string;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    year: number;
    treasury: number;
    debtRatio: number;
    sovereignty: number;
    stability: number;
    player: { selectedPrefecture: PrefectureId };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
  advanceTurn(): void;
  selectPrefecture(id: PrefectureId): void;
  upgradePrefecture(id: PrefectureId, type: BuildType): boolean;
  borrowForeignLoan(): void;
  repayForeignLoan(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
