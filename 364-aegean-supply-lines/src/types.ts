export type ScreenState = 'title' | 'playing' | 'gameover';

export type SeasonName = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export type HexTerrain = 'sea' | 'land' | 'athens' | 'sparta' | 'peloponnese' | 'island' | 'grain_port';

export type TributeLevel = 'light' | 'standard' | 'heavy';

export type IslandStatus = 'loyal' | 'unrest' | 'revolt' | 'defected';

export interface HexCell {
  col: number;
  row: number;
  id: string;
  terrain: HexTerrain;
  name: string;
  isGrainLane: boolean;
  // Island-specific fields (when terrain === 'island')
  islandId?: string;
  loyalty?: number;
  tribute?: TributeLevel;
  status?: IslandStatus;
  baseSilver?: number;
}

export type FleetFaction = 'athens' | 'sparta';
export type FleetKind = 'trireme' | 'supply' | 'raider' | 'hoplite';

export interface UnitToken {
  id: string;
  name: string;
  faction: FleetFaction;
  kind: FleetKind;
  col: number;
  row: number;
  strength: number;     // 0 - 100
  maxMoves: number;
  movesLeft: number;
  isOverextended?: boolean;
}

export interface SeasonalEvent {
  id: string;
  title: string;
  description: string;
  windModifier: number; // Applied to naval movement (e.g., -1 or +1)
  isTremor: boolean;
}

export interface LogEntry {
  text: string;
  tone: 'info' | 'warn' | 'good';
}

export interface CampaignState {
  screen: ScreenState;
  seasonIndex: number; // 1..12
  year: number;        // 1..3
  season: SeasonName;
  silver: number;
  grain: number;
  manpower: number;
  walls: number;
  hegemony: number;
  targetHegemony: number;
  maxSeasons: number;
  grainRouteOpen: boolean;
  blockedLaneIds: string[];
  activeEvent: SeasonalEvent;
  selectedHexId: string | null;
  selectedUnitId: string | null;
  victory: boolean;
  endReason: string;
  logs: LogEntry[];
  hexes: HexCell[];
  units: UnitToken[];
  score: number;
  lives: number;
  player: {
    fleets: number;
    loyalIslands: number;
    walls: number;
  };
}

export interface GameHandle {
  state: CampaignState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  endSeason(): void;
  startCampaign(): void;
  selectHex(col: number, row: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
