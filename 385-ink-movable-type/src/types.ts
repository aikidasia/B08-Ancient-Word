export type StationId = 'foundry' | 'composing' | 'press' | 'supplies' | 'hiding';
export type EditionType = 'latin' | 'vernacular';
export type ScreenState = 'title' | 'playing' | 'gameover' | 'victory';
export type SupplyType = 'metal' | 'paper' | 'ink';

export interface StationConfig {
  id: StationId;
  name: string;
  shortName: string;
  desc: string;
  worldX: number;
  spriteKey: string;
  displayHeight: number;
}

export interface CityNode {
  id: string;
  name: string;
  /** Normalized 0..1 coordinates on the European map canvas */
  nx: number;
  ny: number;
  literacy: number; // 0..100
  isOrigin?: boolean;
  neighbors: string[];
  unlockedMilestone?: string;
}

export interface DiffusionWave {
  id: number;
  fromId: string;
  toId: string;
  edition: EditionType;
  progress: number; // 0..1
  speed: number;
  power: number;
  hop: number;
}

export interface ApprenticeState {
  status: 'idle' | 'departing' | 'away' | 'returning';
  x: number;
  facing: 1 | -1;
  order: SupplyType | null;
  timer: number;
  duration: number;
}

export interface InspectorState {
  active: boolean;
  phase: 'absent' | 'entering' | 'inspecting' | 'leaving';
  x: number;
  facing: 1 | -1;
  timer: number;
  cooldown: number;
  fineApplied: boolean;
}

export interface UpgradesState {
  castingMold: number; // 0..3
  oilInk: number;      // 0..3
  oakScrew: number;    // 0..3
}

export interface PressPullState {
  holding: boolean;
  charge: number; // 0..1
  lastQuality: 'none' | 'good' | 'perfect' | 'over';
  cooldown: number;
}

export interface WorkshopState {
  screen: ScreenState;
  week: number;
  weekTimer: number;
  florins: number;
  metal: number;
  paper: number;
  ink: number;
  sorts: number;
  lockedFrame: EditionType | null;
  frameDurability: number; // impressions left on current locked frame
  selectedEdition: EditionType;
  booksPrinted: number;
  latinPrinted: number;
  vernacularPrinted: number;
  efficiency: number; // 1.0 .. 12.0+
  bookCost: number;   // starts at 120, drops down to ~4
  costHistory: number[];
  suspicion: number;  // 0..100
  hiddenBlocks: boolean;
  europeLiteracy: number; // 0..100 avg across cities
  score: number;
  tutorialStep: number; // 0: cast, 1: compose, 2: press, 3: map, 4: done
  victoryShown: boolean;
  mapOpen: boolean;
  player: {
    x: number;
    targetX: number | null;
    facing: 1 | -1;
    moving: boolean;
    workTimer: number;
    activeStation: StationId;
  };
  apprentice: ApprenticeState;
  inspector: InspectorState;
  upgrades: UpgradesState;
  pressPull: PressPullState;
  cities: CityNode[];
  waves: DiffusionWave[];
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    player: { x: number; station: StationId };
    florins: number;
    bookCost: number;
    europeLiteracy: number;
    booksPrinted: number;
    suspicion: number;
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  toggleMap(open?: boolean): void;
  doAction(action: string, arg?: string): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
