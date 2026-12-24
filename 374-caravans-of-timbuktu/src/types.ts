export type ScreenState = 'title' | 'playing' | 'victory' | 'gameover';

export type NodeId = 'taghaza' | 'timbuktu' | 'goldfields' | 'cairo';

export type RouteId = 'north' | 'south' | 'east';

export type TaxLevel = 'low' | 'fair' | 'high';

export type CaravanKind =
  | 'salt_run'
  | 'silent_barter'
  | 'cairo_export'
  | 'transit_merchant'
  | 'royal_pilgrimage';

export type CargoIcon = 'salt' | 'gold' | 'dinars' | 'royal' | 'mixed';

export interface CaravanEntity {
  id: number;
  kind: CaravanKind;
  routeId: RouteId;
  from: NodeId;
  to: NodeId;
  /** 0..1 progress along current leg */
  progress: number;
  /** Whether caravan is on its return leg back to Timbuktu */
  returning: boolean;
  /** Base speed in progress-units per second */
  speed: number;
  cargoAmount: number;
  cargoIcon: CargoIcon;
  stormHit: boolean;
}

export interface ManuscriptDef {
  id: string;
  title: string;
  cost: number;
  prestigeGain: number;
  bonusText: string;
  effectKey:
    | 'caravan_speed'
    | 'storm_shield'
    | 'inflation_recovery'
    | 'barter_yield'
    | 'tax_harmony';
}

export type EventKind =
  | 'sandstorm'
  | 'harmattan'
  | 'rival_merchants'
  | 'mansa_musa';

export interface ActiveEvent {
  kind: EventKind;
  title: string;
  description: string;
  remainingSec: number;
  durationSec: number;
  affectedRoute?: RouteId;
}

export interface FloatingToast {
  id: number;
  nodeId: NodeId;
  text: string;
  color: string;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  score: number;
  treasury: number;
  salt: number;
  gold: number;
  prestige: number;
  cairoValue: number;
  inflationActive: boolean;
  taxLevel: TaxLevel;
  year: number;
  elapsedSec: number;
  speedMultiplier: 1 | 2;
  paused: boolean;
  caravans: CaravanEntity[];
  commissionedIds: string[];
  activeEvent: ActiveEvent | null;
  pilgrimageTriggered: boolean;
  pilgrimageArrived: boolean;
  caravansCompleted: number;
  lossReason: string | null;
  // Required by pf-playtest handle contract
  lives: number;
  player: { x: number; y: number; activeCaravans: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restart(): void;
  dispatch(kind: 'salt_run' | 'silent_barter' | 'cairo_export'): boolean;
  setTax(level: TaxLevel): void;
  commission(manuscriptId: string): boolean;
  endowScholars(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
