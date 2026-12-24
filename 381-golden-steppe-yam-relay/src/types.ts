export type GameScreen = 'title' | 'playing' | 'victory' | 'gameover';

export type SeasonName = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export type NodeKind = 'capital' | 'hub' | 'yam';

export type RegionId = 'west' | 'center' | 'east';

export interface MapNodeConfig {
  id: string;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  kind: NodeKind;
  region: RegionId;
  startBuilt?: boolean;
}

export interface MapEdgeConfig {
  from: string;
  to: string;
}

export interface StationState {
  id: string;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  kind: NodeKind;
  region: RegionId;
  built: boolean;
  level: number; // 1 or 2
  fodder: number; // 0..maxFodder
  maxFodder: number;
  warmth: number; // 0..100
  underBlizzard: boolean;
  repairIncoming: boolean;
}

export type DispatchType = 'decree' | 'intel' | 'caravan';

export interface CourierEntity {
  id: string;
  type: DispatchType;
  label: string;
  path: string[]; // node IDs
  segmentIndex: number;
  segmentProgress: number; // 0..1
  x: number;
  y: number;
  angle: number;
  stamina: number; // 0..100
  baseSpeed: number; // px/sec
  timeLeft: number;
  maxTime: number;
  hasPaiza: boolean;
  rewardSilver: number;
  rewardProsperity: number;
  penaltyMandate: number;
  exhausted: boolean;
  ambushedTimer: number;
}

export interface RepairCrewEntity {
  id: string;
  path: string[];
  segmentIndex: number;
  segmentProgress: number;
  x: number;
  y: number;
  angle: number;
  targetNodeId: string;
  speed: number;
}

export interface BanditEntity {
  id: string;
  edgeFrom: string;
  edgeTo: string;
  t: number; // position along edge 0.25..0.75
  dir: number;
  x: number;
  y: number;
  angle: number;
  ttl: number;
}

export interface BlizzardState {
  active: boolean;
  region: RegionId;
  x: number;
  y: number;
  radius: number;
  timeLeft: number;
  duration: number;
}

export interface HudSnapshot {
  screen: GameScreen;
  silver: number;
  prosperity: number;
  prosperityGoal: number;
  mandate: number;
  season: SeasonName;
  year: number;
  seasonProgress: number;
  deliveredCount: number;
  missedCount: number;
  builtStations: number;
  totalYamSites: number;
  paused: boolean;
  speedMultiplier: number;
  muted: boolean;
  tutorialStep: number; // 0,1,2 active; 3 done
  endlessMode: boolean;
  blizzardActive: boolean;
  blizzardRegion: RegionId | null;
  couriers: CourierEntity[];
  selectedNode: StationState | null;
  selectedBandit: BanditEntity | null;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    silver: number;
    mandate: number;
    season: SeasonName;
    year: number;
    builtStations: number;
    activeCouriers: number;
    activeBandits: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
