export type TheaterId = 'UK' | 'EUR' | 'MED' | 'PAC';
export type LaneId = 'NORTH' | 'CENTER' | 'SOUTH' | 'PACIFIC';
export type CargoType = 'SUPPLIES' | 'LANDING';
export type FormationType = 'TIGHT' | 'SCATTERED';
export type RationLevel = 'LIGHT' | 'STANDARD' | 'STRICT' | 'TOTAL_WAR';
export type ScreenState = 'title' | 'playing' | 'gameover';

export interface Vec2 {
  x: number; // Normalized 0..1 on Atlantic chart
  y: number;
}

export interface PortDef {
  id: string;
  name: string;
  shortLabel: string;
  pos: Vec2;
  kind: 'source' | 'theater';
  theaterId?: TheaterId;
}

export interface Convoy {
  id: number;
  codeName: string;
  theater: TheaterId;
  lane: LaneId;
  cargo: CargoType;
  cargoAmount: number;
  escorts: number;
  formation: FormationType;
  waypoints: Vec2[];
  waypointIndex: number;
  pos: Vec2;
  angle: number;
  progress: number; // 0..1 overall
  inStorm: boolean;
  underAttack: boolean;
  hp: number; // 100 max
  escortInRange: boolean;
  avoidedCheckedPacks: number[];
}

export interface Wolfpack {
  id: number;
  codeName: string;
  pos: Vec2;
  radius: number; // normalized map radius
  laneHint: LaneId;
  strength: number; // 1..3
  revealedByCipher: boolean;
  coveredByRecon: boolean;
  ttl: number; // seconds remaining
  attackCooldown: number;
}

export interface Storm {
  id: number;
  pos: Vec2;
  radius: number;
  vel: Vec2;
  rotation: number;
  ttl: number;
}

export interface Intercept {
  id: number;
  codeText: string;
  source: 'ENIGMA' | 'MAGIC';
  targetWolfpackId: number;
  progress: number; // 0..100
  decrypting: boolean;
  decrypted: boolean;
  ttl: number;
}

export interface ReconFlight {
  id: number;
  start: Vec2;
  target: Vec2;
  pos: Vec2;
  angle: number;
  progress: number; // 0..1
  pinged: boolean;
}

export interface TheaterQuota {
  id: number;
  theater: TheaterId;
  operationName: string;
  requiredSupplies: number;
  deliveredSupplies: number;
  requiredLanding: number;
  deliveredLanding: number;
  timeRemaining: number;
  totalTime: number;
  completed: boolean;
  failed: boolean;
}

export interface IndustrialAllocation {
  munitions: number; // 0..100, sum = 100
  ships: number;
  escorts: number;
  intel: number;
}

export interface OpsLogEntry {
  id: number;
  text: string;
  tone: 'info' | 'warn' | 'danger' | 'good';
}

export interface SimEvent {
  type:
    | 'convoy_dispatched'
    | 'convoy_arrived'
    | 'convoy_attacked'
    | 'convoy_sunk'
    | 'intercept_arrived'
    | 'intercept_decrypted'
    | 'recon_ping'
    | 'suspicion_spike'
    | 'cipher_blackout'
    | 'quota_completed'
    | 'quota_failed'
    | 'phase_changed'
    | 'gameover';
  pos?: Vec2;
  message?: string;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  victory: boolean;
  gameOverReason: string;
  score: number;
  lives: number;
  player: { x: number; y: number };
  monthIndex: number; // 0 = May 1941 .. 48 = May 1945
  dateLabel: string;
  phaseIndex: number;
  phaseName: string;
  paused: boolean;
  speed: number;
  morale: number;
  suspicion: number;
  cipherBlackoutTimer: number;
  supplies: number;
  merchantShips: number;
  escorts: number;
  landingCraft: number;
  tabulatorLevel: number;
  escortFuelRange: number;
  reconCooldown: number;
  rationLevel: RationLevel;
  allocation: IndustrialAllocation;
  convoys: Convoy[];
  wolfpacks: Wolfpack[];
  storms: Storm[];
  intercepts: Intercept[];
  reconFlights: ReconFlight[];
  quotas: TheaterQuota[];
  logs: OpsLogEntry[];
  stats: {
    convoysArrived: number;
    convoysLost: number;
    quotasCompleted: number;
    quotasFailed: number;
    interceptsDecrypted: number;
    reconFlightsSent: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
