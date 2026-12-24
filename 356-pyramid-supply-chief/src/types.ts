export type ScreenState = 'title' | 'playing' | 'gameover';

export type PyramidStyle = 'stepped' | 'smooth';

export type SiteId = 'quarry' | 'harbor' | 'bakery' | 'pyramid';

export type SeasonId = 'akhet' | 'peret' | 'shemu';

export type ActiveEventType = 'none' | 'flood' | 'sandstorm' | 'inspection';

export interface ActiveEvent {
  type: ActiveEventType;
  title: string;
  detail: string;
  remainingSeconds: number;
}

export interface CrewAllocation {
  quarry: number;
  harbor: number;
  bakery: number;
  pyramid: number;
}

export interface BargeEntity {
  id: number;
  progress: number; // 0 (upriver top-right) -> 1 (harbor dock) -> 2 (exited downriver)
  cargo: number;
  delivered: boolean;
  express: boolean;
}

export interface SimSnapshot {
  screen: ScreenState;
  style: PyramidStyle;
  paused: boolean;
  speedMultiplier: 1 | 2;
  day: number;
  maxDays: number;
  daysLeft: number;
  season: SeasonId;
  seasonLabel: string;
  seasonEffect: string;
  stone: number;
  rations: number;
  morale: number;
  totalCrews: number;
  crews: CrewAllocation;
  restingCrews: number;
  blocksPlaced: number;
  blocksRequired: number;
  completionPct: number;
  pyramidTier: number; // 0..4
  emergencyRations: boolean;
  bargeCooldown: number;
  haulersHalted: boolean;
  haltReason: string;
  activeEvent: ActiveEvent;
  inspectionsPassed: number;
  inspectionsTotal: number;
  score: number;
  bestScore: number;
  victory: boolean;
  endReason: string;
  barges: BargeEntity[];
  selectedSite: SiteId;
  rates: {
    quarryStonePerDay: number;
    harborStonePerDay: number;
    bakeryRationsPerDay: number;
    rationDrainPerDay: number;
    pyramidBlocksPerDay: number;
  };
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    player: {
      x: number;
      y: number;
      selectedSite: SiteId;
    };
    sim: SimSnapshot;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(style?: PyramidStyle): void;
  assignCrew(site: SiteId, delta: number): boolean;
  dispatchBarge(): boolean;
  toggleEmergencyRations(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
