export type ScreenState = 'title' | 'playing' | 'gameover';

export type QuotaMode = 'lenient' | 'standard' | 'harsh';

export type BottleneckKind = 'cart' | 'chest' | 'decree';

export interface Vec2 {
  x: number;
  y: number;
}

export interface RoadNode {
  id: string;
  name: string;
  kind: 'garrison' | 'capital' | 'depot' | 'junction';
  x: number;
  y: number;
  stateLabel?: string;
}

export interface RoadStretchDef {
  id: string;
  name: string;
  fromNodeId: string;
  toNodeId: string;
  points: Vec2[];
  requiredConversions: number;
  targetGarrisonId: string;
  convoyPath: Vec2[];
}

export interface QuotaConfig {
  mode: QuotaMode;
  label: string;
  convoySpeedMult: number;
  stampTimeMult: number;
  unrestPerSec: number;
  stampUnrestDelta: number;
  spawnRateMult: number;
  scoreMult: number;
}

export interface RankTier {
  minScore: number;
  title: string;
}

export interface SaveRecord {
  bestScore: number;
  bestRank: string;
  victories: number;
}

export interface HudSnapshot {
  screen: ScreenState;
  score: number;
  rank: string;
  convoysDelivered: number;
  convoysGoal: number;
  stretchesCompleted: number;
  stretchesTotal: number;
  unrest: number;
  audits: number;
  maxAudits: number;
  quota: QuotaMode;
  reliefCharges: number;
  muted: boolean;
  victory: boolean;
  standardizedCount: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    rank: string;
    unrest: number;
    convoysDelivered: number;
    convoysGoal: number;
    stretchesCompleted: number;
    quota: QuotaMode;
    audits: number;
    reliefCharges: number;
    bottleneckCount: number;
    convoyCount: number;
    censorActive: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  startGame(): void;
  restartGame(): void;
  setQuota(mode: QuotaMode): void;
  triggerRelief(): void;
  pause(): void;
  resume(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
