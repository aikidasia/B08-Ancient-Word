export type ScreenState = 'title' | 'playing' | 'gameover';

export type TileType =
  | 'RIVER_SOURCE'
  | 'CANAL'
  | 'GATE'
  | 'FRONTIER_GATE'
  | 'FARM'
  | 'BANK'
  | 'ZIGGURAT'
  | 'DESERT';

export type GateState = 'OPEN' | 'DIVERT' | 'CLOSED' | 'BROKEN';

export type ToolId = 'SURVEY' | 'GATE' | 'LEVEE' | 'SILT_CREW' | 'SPEARMAN' | 'PAYOFF';

export type TaxRate = 'LOW' | 'BALANCED' | 'HEAVY';

export type SeasonId = 'SPRING' | 'SUMMER' | 'AUTUMN' | 'WINTER';

export interface TileData {
  col: number;
  row: number;
  type: TileType;
  basin: 'UPSTREAM' | 'DOWNSTREAM' | 'CITY' | 'BORDER';
  waterLevel: number;     // 0..1.6
  silt: number;           // 0..100 (canals & gates)
  gateState: GateState;   // for GATE & FRONTIER_GATE
  gateHp: number;         // 0..100
  hasLevee: boolean;      // for BANK tiles
  leveeHp: number;        // 0..100
  moisture: number;       // 0..100 (FARM)
  cropGrowth: number;     // 0..100 (FARM)
  flooded: boolean;       // true if submerged by excess water
  overflowing: boolean;   // true if canal is spilling over banks
  siltWorkRemaining: number; // >0 if crew is dredging here
}

export interface OverseerState {
  col: number;
  row: number;
  targetCol: number;
  targetRow: number;
  x: number;
  y: number;
  facing: number; // 1 right, -1 left
  actionTimer: number;
}

export interface SpearmanEntity {
  id: number;
  col: number;
  row: number;
  hp: number;
  maxHp: number;
  attackCooldown: number;
  lungeTimer: number;
}

export interface RaiderEntity {
  id: number;
  x: number; // in grid col float units
  y: number; // in grid row float units
  laneRow: number;
  hp: number;
  maxHp: number;
  retreating: boolean;
  attackCooldown: number;
  targetCol: number;
  targetRow: number;
}

export interface SiltCrewEntity {
  id: number;
  col: number;
  row: number;
  remaining: number;
  duration: number;
}

export interface SimEvent {
  type:
    | 'HARVEST'
    | 'GATE_TOGGLE'
    | 'LEVEE_BUILT'
    | 'SILT_DISPATCH'
    | 'SILT_CLEARED'
    | 'SPEARMAN_PLACED'
    | 'RAID_START'
    | 'CLASH'
    | 'RAIDER_DEFEATED'
    | 'GATE_BROKEN'
    | 'PAYOFF'
    | 'FLOOD_WARN'
    | 'SEASON_CHANGE'
    | 'GAME_END';
  col?: number;
  row?: number;
  value?: number;
  text?: string;
  danger?: boolean;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  victory: boolean;
  endReason: string;
  score: number;
  highScore: number;
  barley: number;
  totalHarvested: number;
  labor: number;
  taxRate: TaxRate;
  morale: number;
  tension: number;
  cityIntegrity: number;
  year: number;
  maxYears: number;
  season: SeasonId;
  seasonProgress: number; // 0..1
  downstreamFlow: number;
  targetFlow: number;
  selectedTool: ToolId;
  selectedTile: { col: number; row: number } | null;
  speedMultiplier: number;
  activeRaiders: number;
  spearmanCount: number;
  lives: number;
  player: { col: number; row: number; x: number; y: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectTool(tool: ToolId): void;
  applyToolAt(col: number, row: number): boolean;
  setTaxRate(rate: TaxRate): void;
  triggerPayoff(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
