export type ScreenState = 'title' | 'playing' | 'gameover';

export type PortId =
  | 'venice'
  | 'ragusa'
  | 'genoa'
  | 'constantinople'
  | 'caffa'
  | 'alexandria';

export type CargoType = 'grain' | 'silk' | 'spices';

export type QuarantinePolicy = 'open' | 'inspect14' | 'quarantina40';

export type LaborPolicy = 'feudal' | 'mixed' | 'wages';

export type ShipOrder = 'auto' | 'admit' | 'hold14' | 'hold40' | 'turnaway';

export interface Waypoint {
  nx: number;
  ny: number;
}

export interface PortNode {
  id: PortId;
  name: string;
  region: string;
  nx: number;
  ny: number;
  routeType: 'grain' | 'silk';
  plagueOnsetMonth: number; // Month index (0 = Oct 1347) when outbreak begins
  plaguePeakMonth: number;
  plagueIntensity: number; // 0..1 current outbreak severity
  waypoints: Waypoint[];
}

export interface ShipEntity {
  id: number;
  name: string;
  origin: PortId;
  cargo: CargoType;
  tariffValue: number;
  grainYield: number;
  isSmuggler: boolean;
  infected: boolean;
  infectionLoad: number; // 0..1
  rumor: string;
  progress: number; // 0..1 along route
  speed: number; // progress per sim-month
  status: 'sailing' | 'quarantined' | 'cleared' | 'turned_away' | 'intercepted';
  holdDaysRemaining: number;
  order: ShipOrder;
  nx: number;
  ny: number;
  heading: number;
}

export interface HistoryPoint {
  monthIndex: number;
  label: string;
  population: number;
  wageIndex: number;
  treasury: number;
  infectionRate: number;
}

export interface ChronicleEntry {
  dateLabel: string;
  text: string;
  severity: 'info' | 'plague' | 'economic';
}

export interface SimEvent {
  type:
    | 'ship_spawned'
    | 'ship_cleared'
    | 'ship_quarantined'
    | 'smuggler_landed'
    | 'smuggler_intercepted'
    | 'outbreak_slip'
    | 'emergency_grain'
    | 'policy_changed'
    | 'chronicle'
    | 'gameover';
  message?: string;
  nx?: number;
  ny?: number;
  value?: number;
  positive?: boolean;
}

export interface PublicGameState {
  screen: ScreenState;
  score: number;
  lives: number;
  monthIndex: number;
  dateLabel: string;
  population: number;
  initialPopulation: number;
  mortalityTotal: number;
  infectionRate: number; // 0..100%
  treasury: number;
  grainMonths: number;
  wageIndex: number; // 100 = 1347 baseline
  laborPoolPct: number; // 0..100
  quarantinePolicy: QuarantinePolicy;
  laborPolicy: LaborPolicy;
  speed: 0 | 1 | 2;
  selectedShipId: number | null;
  victory: boolean;
  endReason: string;
  shipsActive: number;
  smugglersIntercepted: number;
  player: {
    x: number;
    y: number;
    quarantinePolicy: QuarantinePolicy;
    laborPolicy: LaborPolicy;
  };
}

export interface GameHandle {
  state: PublicGameState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  setQuarantine(policy: QuarantinePolicy): void;
  setLabor(policy: LaborPolicy): void;
  buyEmergencyGrain(): boolean;
  startGame(): void;
  restartGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
