export type MeterKey = 'barons' | 'merchants' | 'church' | 'authority' | 'defense';

export type FactionKey = 'barons' | 'merchants' | 'church';

export interface Meters {
  barons: number;     // 0-100: 0 triggers Crisis Summit
  merchants: number;  // 0-100: 0 triggers Crisis Summit
  church: number;     // 0-100: 0 triggers Crisis Summit
  authority: number;  // 0-100: 100 = Unchecked Tyranny -> Civil War (Loss)
  defense: number;    // 0-100: 0 = Treasury / Realm Defense Collapsed (Loss)
}

export type MeterDelta = Partial<Record<MeterKey, number>>;

export type ClauseStance = 'barons' | 'compromise' | 'crown' | 'church';

export interface ClauseOption {
  id: string;
  title: string;
  stance: ClauseStance;
  stanceLabel: string;
  description: string;
  effects: MeterDelta;
  cloutGain: number;
  tag: string;
}

export interface NegotiationRound {
  roundNumber: number;
  articleNumeral: string;
  title: string;
  prompt: string;
  options: [ClauseOption, ClauseOption, ClauseOption];
}

export interface CrisisChoice {
  id: string;
  title: string;
  description: string;
  cloutCost: number;
  effects: MeterDelta;
}

export interface CrisisEvent {
  id: string;
  kicker: string;
  title: string;
  description: string;
  triggerFaction?: FactionKey;
  choices: CrisisChoice[];
}

export interface SealedArticle {
  roundNumber: number;
  articleNumeral: string;
  clauseId: string;
  clauseTitle: string;
  stance: ClauseStance;
  tag: string;
}

export type GameScreen = 'title' | 'playing' | 'crisis' | 'gameover';

export type OutcomeType = 'none' | 'victory' | 'civil_war' | 'defense_collapse';

export interface EpilogueEntry {
  faction: string;
  icon: string;
  text: string;
}

export interface EpilogueReport {
  kicker: string;
  title: string;
  subtitle: string;
  entries: EpilogueEntry[];
  historyNote: string;
}

export interface GameState {
  screen: GameScreen;
  outcome: OutcomeType;
  roundIndex: number; // 0..6
  totalRounds: number;
  meters: Meters;
  clout: number;
  score: number;
  bestScore: number;
  lives: number; // 1 while active, 0 on defeat (for standard playtest contract)
  crisesResolved: number;
  sealedArticles: SealedArticle[];
  activeCrisis: CrisisEvent | null;
  player: {
    role: string;
    clausesSealed: number;
    clout: number;
  };
}

export interface GameHandle {
  state: GameState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectClause(index: number): void;
  resolveCrisis(choiceIndex: number): void;
  restartGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
