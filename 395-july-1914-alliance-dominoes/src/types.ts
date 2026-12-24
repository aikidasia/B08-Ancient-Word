export type PowerId =
  | 'britain'
  | 'france'
  | 'germany'
  | 'austria'
  | 'serbia'
  | 'russia';

export type AllianceBlock = 'entente' | 'central' | 'balkan';

export type MainCause =
  | 'MILITARISM'
  | 'ALLIANCES'
  | 'IMPERIALISM'
  | 'NATIONALISM';

/** 0 = Peace, 1 = Alert, 2 = Partial Mobilization (Rail Timetable), 3 = Full Mobilization / War */
export type MobilizationLevel = 0 | 1 | 2 | 3;

export interface PowerConfig {
  id: PowerId;
  name: string;
  capital: string;
  block: AllianceBlock;
  /** Normalized map coordinates on europe_table.png (0..1) */
  nx: number;
  ny: number;
  initialLevel: MobilizationLevel;
  accentColor: number;
  badgeHex: string;
}

export interface PowerState {
  id: PowerId;
  name: string;
  capital: string;
  block: AllianceBlock;
  nx: number;
  ny: number;
  level: MobilizationLevel;
  /** Turns remaining on a Cooling-Off Clause wax seal (blocks incoming dominoes & rail advance) */
  coolingOffTurns: number;
  /** Consecutive turns spent at Partial Mobilization (at 2, rail timetable forces Full War) */
  railTurns: number;
  /** Whether a permanent Deterrence Treaty has been negotiated with this power */
  deterrenceSigned: boolean;
  /** Whether rival defiance occurred recently on this power */
  defiedToday: boolean;
  /** True if an alliance wire will trigger escalation next turn unless interrupted */
  primedNextTurn: boolean;
  /** Source power IDs threatening to pull this power up next turn */
  primedBy: PowerId[];
  accentColor: number;
  badgeHex: string;
}

export type TreatyKind = 'visible' | 'secret' | 'flashpoint';

export interface TreatyEdge {
  id: string;
  from: PowerId;
  to: PowerId;
  label: string;
  kind: TreatyKind;
  /** Secret treaties start dashed/hidden until leaked or triggered */
  revealed: boolean;
  /** Minimum dial level on `from` (or either side if bidirectional) that primes the domino */
  triggerLevel: MobilizationLevel;
  bidirectional: boolean;
  /** Runtime visual flag: currently pulsing with an active escalation domino */
  primed: boolean;
  /** Runtime visual flag: fired on the most recent day transition */
  firedLastTurn: boolean;
}

export interface CrisisEvent {
  id: string;
  day?: number;
  headline: string;
  body: string;
  cause: MainCause;
  targetPower: PowerId;
  tensionDelta: number;
  stabilityDelta: number;
  dialDelta: number;
  revealTreatyId?: string;
}

export type DefianceKind =
  | 'prestige_penalty'
  | 'accelerated_mobilization'
  | 'secret_backchannel'
  | 'severed_trade';

export interface DispatchNotice {
  id: number;
  day: number;
  dateLabel: string;
  tag: string;
  cause?: MainCause;
  headline: string;
  body: string;
  tone: 'crisis' | 'diplomacy' | 'defiance' | 'summit' | 'chain';
}

export type ScreenState = 'title' | 'playing' | 'gameover';
export type OutcomeKind =
  | null
  | 'victory_peace'
  | 'victory_deterrence'
  | 'defeat_war'
  | 'defeat_collapse';

export interface GameState {
  screen: ScreenState;
  outcome: OutcomeKind;
  outcomeTitle: string;
  outcomeSummary: string;
  day: number;
  maxDays: number;
  dateLabel: string;
  monthLabel: string;
  dayNumberLabel: string;
  /** 0..100 Global War Risk */
  tension: number;
  /** 0..100 Domestic Public Stability */
  stability: number;
  /** 0..100 Diplomatic Prestige */
  prestige: number;
  /** Action Points (Telegraph Bandwidth) remaining today */
  ap: number;
  maxAp: number;
  /** Bonus or penalty AP queued for next turn (from Reshuffle or Severed Trade) */
  nextTurnApMod: number;
  /** Emergency Arbitration Summit freeze turns remaining (blocks all troop movement & chains) */
  summitFreezeTurns: number;
  /** Cooldown before another Emergency Summit can be convened */
  summitCooldown: number;
  /** Number of permanent deterrence treaties signed (4 = Deterrence Victory) */
  deterrenceCount: number;
  deterrenceGoal: number;
  /** Total score computed from peace days, deterrence treaties, prestige & low tension */
  score: number;
  selectedPower: PowerId;
  powers: Record<PowerId, PowerState>;
  treaties: TreatyEdge[];
  currentDispatch: DispatchNotice;
  defianceBanner: DispatchNotice | null;
  history: DispatchNotice[];
  /** Deterministic PRNG seed state */
  rngState: number;
  nextNoticeId: number;
  usedEventIds: string[];
  paused: boolean;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    day: number;
    tension: number;
    stability: number;
    prestige: number;
    ap: number;
    deterrenceCount: number;
    outcome: OutcomeKind;
    selectedPower: PowerId;
    player: { x: number; y: number };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restart(): void;
  selectPower(id: PowerId): void;
  advanceDay(): void;
  getFullState(): GameState;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
