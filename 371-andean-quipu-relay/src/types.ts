export type ZoneId = 'coast' | 'terraces' | 'highlands';
export type NodeId = ZoneId | 'tambo_north' | 'tambo_south';
export type ResourceType = 'fish' | 'potatoes' | 'wool';
export type ScreenState = 'title' | 'playing' | 'gameover' | 'victory';

export interface MapNodeConfig {
  id: NodeId;
  name: string;
  shortName: string;
  elevationLabel: string;
  isQollqa: boolean;
  produces?: ResourceType;
  /** Normalized coordinates [0..1] on the 2048x1024 Andean map */
  nx: number;
  ny: number;
  spriteKey: string;
  accentColor: string;
}

export interface RoadEdgeConfig {
  id: string;
  from: NodeId;
  to: NodeId;
  label: string;
  isBridge: boolean;
  isSecret?: boolean;
  unlockStreak?: number;
  travelSeconds: number;
  /** Optional curved control point in normalized coordinates */
  ctrlNx?: number;
  ctrlNy?: number;
}

export interface RouteOption {
  id: string;
  label: string;
  nodes: NodeId[];
  edgeIds: string[];
  baseSeconds: number;
  effectiveSeconds: number;
  blocked: boolean;
  fogged: boolean;
  isSecret: boolean;
  statusTag: string;
  statusClass: 'tag-fast' | 'tag-fog' | 'tag-blocked' | 'tag-safe' | 'tag-secret';
}

export interface TradeOrder {
  id: number;
  from: ZoneId;
  to: ZoneId;
  resource: ResourceType;
  targetQty: number;
  timeLeft: number;
  maxTime: number;
  urgent: boolean;
  inTransit: boolean;
}

export interface SeasonConfig {
  season: number;
  name: string;
  isElNino: boolean;
  elNinoNote: string;
  targetDeliveries: number;
  drainPerSec: Record<ZoneId, number>;
  orderIntervalSec: number;
  orderDurationSec: number;
  bridgeHazardChance: number;
  fogHazardChance: number;
}

export interface ActiveRunner {
  id: number;
  orderId: number;
  from: ZoneId;
  to: ZoneId;
  resource: ResourceType;
  targetQty: number;
  encodedQty: number;
  routeNodes: NodeId[];
  routeEdgeIds: string[];
  segmentIndex: number;
  segmentProgress: number;
  speedBoost: number;
  sprite?: Phaser.GameObjects.Sprite;
  badge?: Phaser.GameObjects.Container;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  score: number;
  highScore: number;
  season: number;
  seasonName: string;
  isElNino: boolean;
  deliveriesCompleted: number;
  seasonDeliveries: number;
  seasonTarget: number;
  accurateDeliveries: number;
  totalDispatches: number;
  accuracyPct: number;
  streak: number;
  bestStreak: number;
  reserves: Record<ZoneId, number>;
  activeOrdersCount: number;
  activeRunnersCount: number;
  unlockedShortcuts: string[];
  lives: number;
  player: { x: number; y: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  openFirstOrder(): void;
  dispatchCurrentOrder(exact?: boolean): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
