export type ScreenState = 'title' | 'playing' | 'gameover';

export type PlayPhase =
  | 'drafting'
  | 'checking'
  | 'blocked'
  | 'resolved'
  | 'trial';

export type MeterKey =
  | 'senate'
  | 'plebs'
  | 'consuls'
  | 'treasury'
  | 'stability';

export interface Meters {
  senate: number;     // Senate Influence (0..100)
  plebs: number;      // Plebeian Trust (0..100)
  consuls: number;    // Consular Unity (0..100)
  treasury: number;   // Treasury Denarii (0..100)
  stability: number;  // Republic Stability (0..maxStability)
  maxStability: number; // Permanently reduced by Emergency Decrees (Autocracy Drift)
}

export type PolicyLean = 'patrician' | 'plebeian' | 'compromise' | 'infrastructure';

export interface PolicyOption {
  id: string;
  label: string;
  lean: PolicyLean;
  summary: string;
  effects: Partial<Record<MeterKey, number>>;
  /** Risk modifiers: higher means more likely to pass check cleanly */
  tribunePassBias: number;
  senatePassBias: number;
  assemblyPassBias: number;
  /** Cost/adjustment if player compromises when blocked */
  compromiseEffects: Partial<Record<MeterKey, number>>;
  compromiseNote: string;
}

export interface Crisis {
  id: string;
  category: string;
  title: string;
  description: string;
  options: PolicyOption[];
}

export type CheckKind = 'tribune' | 'senate' | 'assembly';
export type CheckStatus = 'pending' | 'active' | 'passed' | 'blocked' | 'bypassed';

export interface CheckRecord {
  kind: CheckKind;
  title: string;
  status: CheckStatus;
  reason: string;
}

export interface TrialChoice {
  id: string;
  label: string;
  tag: string;
  summary: string;
  isDecree?: boolean;
  effects: Partial<Record<MeterKey, number>>;
  maxStabilityPenalty?: number;
  outcomeText: string;
}

export interface TrialEvent {
  title: string;
  accuser: string;
  charge: string;
  choices: TrialChoice[];
}

export type EndingKind =
  | 'true_republican'
  | 'fragile_republic'
  | 'autocracy'
  | 'impeached';

export interface EndingInfo {
  kind: EndingKind;
  title: string;
  subtitle: string;
  verdict: string;
}

export interface SimulationState {
  screen: ScreenState;
  phase: PlayPhase;
  turn: number;
  maxTurns: number;
  score: number;
  lives: number;
  meters: Meters;
  rank: string;
  autocracyLevel: number; // 0 = Republic, 1 = Strained, 2 = Autocrat, 3 = Dictator
  decreesBypassed: number;
  vetoesRespected: number;
  lawsPassed: number;
  trialsSurvived: number;
  currentCrisis: Crisis | null;
  selectedPolicy: PolicyOption | null;
  checks: CheckRecord[];
  activeCheckIndex: number;
  lastOutcomeText: string;
  currentTrial: TrialEvent | null;
  ending: EndingInfo | null;
  twelveTablesOpen: boolean;
  muted: boolean;
}

export interface ForumReaction {
  actor: 'magistrate' | 'senator' | 'tribune' | 'consul' | 'scales';
  text: string;
  tone: 'positive' | 'negative' | 'decree' | 'neutral';
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    phase: PlayPhase;
    score: number;
    lives: number;
    turn: number;
    maxTurns: number;
    meters: Meters;
    rank: string;
    autocracyLevel: number;
    decreesBypassed: number;
    ending: EndingKind | null;
    player: { rank: string; autocracyLevel: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
  selectPolicy(index: number): void;
  resolveBlocked(action: 'compromise' | 'bypass' | 'withdraw'): void;
  nextTurn(): void;
  resolveTrial(choiceIndex: number): void;
  toggleTwelveTables(open?: boolean): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
