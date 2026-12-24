export type Tradition = 'greek' | 'indian' | 'persian' | 'arab';

export type SeasonType = 'lush' | 'harvest' | 'dry';

export type ScreenMode = 'title' | 'playing' | 'victory';

export interface Manuscript {
  id: string;
  tradition: Tradition;
  title: string;
  topic: string;
  durationSec: number;
  baseKnowledge: number;
}

export interface DebatePrompt {
  id: string;
  tradition: Tradition;
  question: string;
  options: [string, string];
  bestIndex: 0 | 1;
  explanation: string;
}

export interface DeskState {
  tradition: Tradition;
  scholarTitle: string;
  stamina: number; // 0..100
  resting: boolean;
  activeManuscript: Manuscript | null;
  progress: number; // 0..1
  copyErrors: number; // accumulated while fatigued
  waitingForPaper: boolean;
  debate: DebatePrompt | null;
  completedCount: number;
}

export interface BreakthroughDef {
  id: string;
  title: string;
  traditions: [Tradition, Tradition];
  eraNote: string;
  networkImpact: string;
  bonusLabel: string;
  bonusType: 'speed' | 'stamina' | 'paper' | 'knowledge' | 'rag' | 'debate';
}

export interface VisitingQuestion {
  id: string;
  visitorOrigin: string;
  question: string;
  choices: string[];
  correctIndex: number;
  insight: string;
}

export interface CourtyardExperiment {
  id: string;
  title: string;
  discipline: string;
  instruction: string;
  rewardText: string;
}

export interface HallStateSnapshot {
  screen: ScreenMode;
  score: number;
  knowledge: number;
  paper: number;
  rags: number;
  tradePacts: number;
  day: number;
  season: SeasonType;
  dayProgress: number;
  breakthroughsUnlocked: number;
  totalBreakthroughs: number;
  codices: Record<Tradition, number>;
  queueCount: number;
  inspiredTimer: number;
  visitorPresent: boolean;
  ragGatherCooldown: number;
  courtyardCooldown: number;
  desks: Record<Tradition, {
    stamina: number;
    resting: boolean;
    busy: boolean;
    progress: number;
    waitingForPaper: boolean;
    hasDebate: boolean;
    fatigued: boolean;
  }>;
  highScore: number;
}

export interface GameHandle {
  state: HallStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  assignFirstScroll?(): boolean;
  unlockBreakthrough?(id: string): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
