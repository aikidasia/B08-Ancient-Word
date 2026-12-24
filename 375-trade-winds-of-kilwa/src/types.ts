export type SeasonType = 'sw_monsoon' | 'ne_monsoon' | 'doldrums';

export type GoodId = 'ivory' | 'gold' | 'spices' | 'textiles' | 'porcelain';

export type TradePartnerId = 'arabia' | 'india' | 'china' | 'sofala';

export type LaneDirection = 'ne' | 'sw';

export type DhowPhase =
  | 'approaching'
  | 'holding_offshore'
  | 'docked_customs'
  | 'docked_ready'
  | 'queued_monsoon'
  | 'departing';

export interface GoodDef {
  id: GoodId;
  name: string;
  icon: string;
  baseValue: number;
  perishableRate: number; // freshness lost per month (0 = non-perishable)
  origin: 'south' | 'north';
}

export interface PartnerDef {
  id: TradePartnerId;
  name: string;
  regionLabel: string;
  lane: LaneDirection; // 'ne' for Arabia/India/China, 'sw' for Sofala
  dhowTexture: 'dhow_merchant' | 'dhow_arabian' | 'dhow_eastern';
  brings: GoodId[];
  wants: GoodId[];
  sailAccent: number;
}

export interface WarehouseCrate {
  id: string;
  good: GoodId;
  freshness: number; // 0..100
}

export interface DhowEntity {
  id: string;
  name: string;
  captainName: string;
  partnerId: TradePartnerId;
  lane: LaneDirection;
  textureKey: 'dhow_merchant' | 'dhow_arabian' | 'dhow_eastern';
  phase: DhowPhase;
  berthIndex: number; // -1 if offshore
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  angle: number;
  hull: number; // 0..100
  inboundCargo: { good: GoodId; qty: number } | null;
  outboundCargo: { good: GoodId; qty: number; avgFreshness: number } | null;
  customsCleared: boolean;
  tariffApplied: number;
  damagedThisTrip: boolean;
  waitMonths: number;
  speed: number;
}

export interface DisputeEvent {
  dhowId: string;
  captainName: string;
  shipName: string;
  partnerName: string;
  goodName: string;
  cargoValue: number;
  lawfulDuty: number;
  bribeOffer: number;
  description: string;
}

export interface HarborStats {
  gold: number;
  reputation: number;
  tradeVolume: number;
  year: number;
  monthIndex: number; // 0 = Jan .. 11 = Dec
  monthProgress: number; // 0..1
  warehouseLevel: number;
  warehouseCapacity: number;
  disputesResolved: number;
  shipsDispatched: number;
  shipsDamaged: number;
  peakGold: number;
  milestoneReached: boolean;
  milestoneDismissed: boolean;
}

export interface SavedRecords {
  bestVolume: number;
  bestGold: number;
  bestYears: number;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    gold: number;
    reputation: number;
    tradeVolume: number;
    month: string;
    year: number;
    season: SeasonType;
    berthsOccupied: number;
    warehouseUsed: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  setSpeed(mult: number): void;
  triggerSampleDispute(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
