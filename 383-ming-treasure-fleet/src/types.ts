export type PortId = 'nanjing' | 'malacca' | 'calicut' | 'hormuz' | 'malindi';

export type MonsoonSeason = 'NE' | 'SW';

export type GamePhase =
  | 'title'
  | 'court_debate'
  | 'outfitting'
  | 'chart'
  | 'sailing'
  | 'encounter'
  | 'port'
  | 'voyage_summary'
  | 'victory'
  | 'gameover';

export type UpgradeId = 'compass' | 'starboard' | 'bulkheads';

export type TributeId = 'envoys' | 'giraffes' | 'aromatics' | 'gemstones';

export interface PortConfig {
  id: PortId;
  name: string;
  region: string;
  title: string;
  bgKey: string;
  nx: number; // Normalized X on maritime_chart.png (0..1)
  ny: number; // Normalized Y on maritime_chart.png (0..1)
  unlockVoyage: number;
  rulerName: string;
  greeting: string;
  waterRefillCost: number;
  trades: TradeOffer[];
}

export interface TradeOffer {
  id: string;
  label: string;
  description: string;
  costPorcelain: number;
  costSilk: number;
  rewardType: TributeId;
  rewardAmount: number;
  prestigeBonus: number;
  featured?: boolean;
  spritePath?: string;
}

export interface CourtDebateConfig {
  voyage: number;
  year: number;
  ministerTitle: string;
  quote: string;
  baseSilverGrant: number;
  silkBribeCost: number;
  favorInvokeCost: number;
  frontierConcedeSilverLoss: number;
}

export interface ActiveEncounter {
  kind: 'squall' | 'raiders';
  title: string;
  description: string;
  fromPort: PortId;
  toPort: PortId;
  /** For squall timing mini-challenge (0..1 oscillating needle) */
  needlePos: number;
  needleDir: number;
  sweetMin: number;
  sweetMax: number;
  resolved: boolean;
  outcomeText?: string;
}

export interface SailingState {
  fromPort: PortId;
  toPort: PortId;
  progress: number; // 0..1
  durationSec: number;
  favorableWind: boolean;
  waterCost: number;
  encounterTriggered: boolean;
  encounterPoint: number;
  pendingEncounterKind: 'squall' | 'raiders' | null;
}

export interface VoyageSummaryData {
  voyage: number;
  year: number;
  envoysReturned: number;
  giraffesReturned: number;
  aromaticsReturned: number;
  gemstonesReturned: number;
  prestigeEarned: number;
  favorEarned: number;
  scoreEarned: number;
  summaryNote: string;
}

export interface FleetState {
  screen: 'title' | 'playing' | 'gameover';
  phase: GamePhase;
  voyage: number; // 1..7
  maxVoyages: number;
  year: number;
  score: number;
  silver: number;
  favor: number; // 0..100
  maritimePrestige: number; // 0..100
  frontierDefense: number; // 0..100
  porcelain: number;
  silk: number;
  water: number;
  maxWater: number;
  hull: number; // 0..100
  upgrades: Record<UpgradeId, boolean>;
  monsoon: MonsoonSeason;
  currentPort: PortId;
  visitedPortsThisVoyage: PortId[];
  completedTradesThisVoyage: string[];
  cargoTributes: Record<TributeId, number>;
  totalTributes: Record<TributeId, number>;
  sailing: SailingState | null;
  encounter: ActiveEncounter | null;
  lastSummary: VoyageSummaryData | null;
  toast: string | null;
  gameoverReason: string | null;
  muted: boolean;
  player: {
    x: number;
    y: number;
    port: PortId;
  };
}

export interface GameHandle {
  state: FleetState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startVoyage(): void;
  selectPort(portId: PortId): void;
  toggleMute(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
