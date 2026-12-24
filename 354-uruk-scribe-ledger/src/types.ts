export type CommodityId = 'barley' | 'wool' | 'silver';

export type WritingEra = 1 | 2 | 3; // 1: Pictograph, 2: Proto-Cuneiform, 3: Cuneiform

export type GameScreen = 'title' | 'playing' | 'gameover';

export type PlayPhase =
  | 'evolution'     // Brief pictograph-to-cuneiform evolution overlay
  | 'ledger'        // Main clay tablet manifest compression
  | 'arbitration'   // Merchant dispute arbitration minigame
  | 'rationing'     // Drought emergency rationing portion calculator
  | 'season_end';   // Between-season summary & temple progress

export interface ManifestItem {
  commodity: CommodityId;
  amount: number;
}

export interface CaravanManifest {
  id: string;
  caravanName: string;
  merchantName: string;
  flavor: string;
  items: ManifestItem[];
  requiresDecree?: boolean;
  triggersDispute?: boolean;
  baseTimeSec: number;
  taxReward: {
    barley: number;
    wool: number;
    silver: number;
    temple: number;
  };
}

export interface SeasonConfig {
  season: number;
  title: string;
  subtitle: string;
  era: WritingEra;
  eraLabel: string;
  evolutionNote: string;
  isDrought: boolean;
  caravans: CaravanManifest[];
  rationingChallenge?: {
    households: number;
    daysRemaining: number;
    minSafeRation: number; // per household per day
    maxSafeRation: number; // per household per day
    narrative: string;
  };
}

export interface LedgerRow {
  commodity: CommodityId | null;
  tens: number;
  fives: number;
  ones: number;
}

export interface ArbitrationCase {
  merchantName: string;
  caravanName: string;
  prompt: string;
  warehouseTokens: Record<CommodityId, number>;
  merchantClaim: Record<CommodityId, number>;
  discrepancy: CommodityId | 'none'; // 'none' means ledger is accurate
  timeLimitSec: number;
  timeRemainingSec: number;
}

export interface RationingState {
  households: number;
  daysRemaining: number;
  barleyAvailable: number;
  rationPerHousehold: number; // 1..6
  minSafeRation: number;
  maxSafeRation: number;
  narrative: string;
  decreeCarved: boolean;
}

export interface Reserves {
  barley: number;
  wool: number;
  silver: number;
}

export interface GameStats {
  manifestsPerfect: number;
  manifestsTotal: number;
  disputesWon: number;
  disputesTotal: number;
  decreesCarved: number;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  phase: PlayPhase;
  score: number;
  lives: number;
  victory: boolean;
  endReason: string;
  seasonIndex: number; // 0-based
  seasonNumber: number; // 1-based
  caravanIndex: number;
  caravansInSeason: number;
  era: WritingEra;
  reserves: Reserves;
  reputation: number; // 0..100
  templeProgress: number; // 0..100
  decreeUnlocked: boolean;
  decreeStamped: boolean;
  activeRowIndex: number;
  rows: LedgerRow[];
  caravanTimeRemaining: number;
  caravanTimeTotal: number;
  currentManifest: CaravanManifest | null;
  arbitration: ArbitrationCase | null;
  rationing: RationingState | null;
  stats: GameStats;
  paused: boolean;
  player: {
    season: number;
    era: WritingEra;
    reputation: number;
    templeProgress: number;
    reserves: Reserves;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
