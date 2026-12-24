export type GoodType = 'timber' | 'amber' | 'herring' | 'wool';

export type PortId = 'bruges' | 'bergen' | 'novgorod' | 'london';

export type PaymentMethod = 'bullion' | 'bill_of_exchange';

export type FleetSize = 1 | 2 | 3;

export type GameScreen = 'title' | 'playing' | 'gameover';

export type SimPhase = 'planning' | 'sailing' | 'victory' | 'bankruptcy';

export type FolioTab = 'inspect' | 'voyages' | 'ledger';

export interface GoodMeta {
  id: GoodType;
  name: string;
  unit: string;
  baseValue: number;
  sprite: string;
  textureKey: string;
}

export interface PortMeta {
  id: PortId;
  name: string;
  region: string;
  preferredGoods: GoodType[];
  basePayoutMult: number;
  stormRisk: number;   // 0..1
  pirateRisk: number;  // 0..1
  mapX: number;        // normalized 0..1 on harbor canvas
  mapY: number;        // normalized 0..1 on harbor canvas
}

export interface ApprenticeBatch {
  id: string;
  good: GoodType;
  apprenticeName: string;
  units: number;
  isHighQuality: boolean;
  inspectionNote: string;
  status: 'pending' | 'approved' | 'reworked';
}

export interface PortContract {
  id: string;
  portId: PortId;
  good: GoodType;
  unitsRequired: number;
  grossPayout: number;
  stormRisk: number;
  pirateRisk: number;
  dispatched: boolean;
}

export interface ActiveVoyage {
  id: string;
  contractId: string;
  portId: PortId;
  good: GoodType;
  units: number;
  grossPayout: number;
  cargoBookValue: number;
  payment: PaymentMethod;
  ships: FleetSize;
  insured: boolean;
  insurancePremium: number;
  charterCost: number;
  stormRisk: number;
  pirateRisk: number;
  // Runtime sailing state
  progress: number;          // 0..1 (0..0.5 outbound, 0.5..1.0 return)
  stormHit: boolean;
  stormTriggered: boolean;
  pirateHit: boolean;
  pirateTriggered: boolean;
  resolved: boolean;
  payoutReceived: number;
  insuranceClaimPaid: number;
  outcomeSummary: string;
  pierIndex: number;         // 0, 1, 2
}

export interface LedgerEntry {
  id: number;
  season: number;
  description: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  isWarning?: boolean;
}

export interface SeasonEvent {
  title: string;
  description: string;
  isDevaluation: boolean;
  stormBonus: number;
  payoutBonus: number;
}

export interface SimSnapshot {
  screen: GameScreen;
  phase: SimPhase;
  season: number;
  maxSeasons: number;
  cash: number;
  creditDebt: number;
  creditLimit: number;
  reputation: number;
  netEquity: number;
  targetEquity: number;
  targetReputation: number;
  inventoryValue: number;
  billsReceivable: number;
  fleetValue: number;
  devaluationActive: boolean;
  currentEvent: SeasonEvent;
  inventory: Record<GoodType, number>;
  pendingBatches: ApprenticeBatch[];
  contracts: PortContract[];
  activeVoyages: ActiveVoyage[];
  ledger: LedgerEntry[];
  endReason: string;
  score: number;
  lives: number;
  player: { x: number; y: number };
}

export interface GameHandle {
  state: SimSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
  inspectBatch(batchId: string, decision: 'approve' | 'rework'): void;
  dispatchVoyage(
    contractId: string,
    payment: PaymentMethod,
    ships: FleetSize,
    insured: boolean
  ): boolean;
  sailSeason(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
