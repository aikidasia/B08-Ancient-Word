export type ScenarioId = 'congo' | 'ethiopia' | 'siam';

export type NodeKind = 'mine_copper' | 'rubber' | 'palm_oil' | 'port' | 'city' | 'fort';

export type ResourceType = 'rubber' | 'copper' | 'palm_oil' | 'none';

export type TerrainType = 'plains' | 'jungle' | 'highlands' | 'river' | 'coast';

export type QuotaLevel = 'low' | 'standard' | 'forced';

export type NetworkKind = 'none' | 'extractive' | 'local';

export type BuildMode = 'inspect' | 'extractive' | 'local';

export interface LayerState {
  indigenous: boolean;
  colonial: boolean;
  flows: boolean;
  terrain: boolean;
}

export interface MapNode {
  id: string;
  name: string;
  polity: string;
  kind: NodeKind;
  resource: ResourceType;
  terrain: TerrainType;
  /** Normalized map world coordinates in 1200x760 atlas space */
  x: number;
  y: number;
  /** Remaining resource reserve 0-100 (for resource nodes) */
  reserves: number;
  /** Base output per epoch when connected to an export port */
  baseOutput: number;
  quota: QuotaLevel;
  fortified: boolean;
  modernized: boolean;
  unrestStrike: boolean;
  defenseBonus: number;
  description: string;
}

export interface CorridorEdge {
  id: string;
  from: string;
  to: string;
  terrain: TerrainType;
  network: NetworkKind;
  /** Which resource flows along this corridor when extractive */
  flowResource: ResourceType;
  costExtractive: number;
  costLocal: number;
}

export interface IndigenousRegion {
  id: string;
  name: string;
  color: number;
  points: Array<[number, number]>;
  labelX: number;
  labelY: number;
}

export interface ColonialBorderLine {
  id: string;
  label: string;
  powers: string;
  color: number;
  points: Array<[number, number]>;
  contested: boolean;
  treatyLocked: boolean;
}

export interface ImperialRival {
  id: string;
  name: string;
  sphere: string;
  pressure: number; // 0-100
  rivalryWith: string;
  treatySigned: boolean;
  color: string;
}

export interface TopographicFeature {
  kind: 'landmass' | 'river' | 'mountain' | 'jungle' | 'lake';
  points: Array<[number, number]>;
  label?: string;
}

export interface ScenarioData {
  id: ScenarioId;
  name: string;
  subtitle: string;
  startYear: number;
  endYear: number;
  maxEpochs: number;
  initialTreasury: number;
  initialDiplomacy: number;
  initialSovereignty: number;
  initialUnrest: number;
  demandTargets: {
    rubber: number;
    copper: number;
    palm_oil: number;
  };
  historicalContext: string;
  topography: TopographicFeature[];
  indigenousRegions: IndigenousRegion[];
  colonialBorders: ColonialBorderLine[];
  rivals: ImperialRival[];
  nodes: MapNode[];
  edges: CorridorEdge[];
}

export interface SimEventLog {
  year: number;
  tag: 'Dispatch' | 'Unrest' | 'Treaty' | 'Depletion' | 'Defense';
  message: string;
}

export interface GameReport {
  title: string;
  grade: string;
  summary: string;
  takeaway: string;
  sovereignty: number;
  unrest: number;
  extractiveCount: number;
  localCount: number;
  avgDemandMet: number;
  depletedNodes: number;
  victory: boolean;
}

export interface SimulationState {
  screen: 'title' | 'playing' | 'gameover';
  scenarioId: ScenarioId;
  year: number;
  epoch: number;
  maxEpochs: number;
  treasury: number;
  diplomacy: number;
  sovereignty: number;
  unrest: number;
  score: number;
  demandMet: {
    rubber: number;
    copper: number;
    palm_oil: number;
  };
  layers: LayerState;
  buildMode: BuildMode;
  selectedNodeId: string | null;
  pendingFromNodeId: string | null;
  nodes: MapNode[];
  edges: CorridorEdge[];
  colonialBorders: ColonialBorderLine[];
  rivals: ImperialRival[];
  latestEvent: SimEventLog;
  report: GameReport | null;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    player: { x: number; y: number };
    year: number;
    epoch: number;
    scenarioId: ScenarioId;
    sovereignty: number;
    unrest: number;
    treasury: number;
    diplomacy: number;
    extractiveLines: number;
    localLines: number;
    layers: LayerState;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startScenario(id: ScenarioId): void;
  advanceTurn(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
