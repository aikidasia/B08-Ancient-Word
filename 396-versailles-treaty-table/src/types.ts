export type DelegationId = 'us' | 'france' | 'britain' | 'colonial';

export type CategoryId = 'territorial' | 'reparations' | 'security' | 'colonial';

export type GameScreen = 'title' | 'playing' | 'gameover';

export interface MetricDelta {
  economic?: number;
  democratic?: number;
  resentment?: number;
  capital?: number;
  delegations?: Partial<Record<DelegationId, number>>;
}

export interface PolicyChoice {
  id: string;
  label: string;
  stance: 'harsh' | 'moderate' | 'idealist';
  summary: string;
  historicalNote: string;
  effects: MetricDelta;
}

export interface ClauseDef {
  id: string;
  category: CategoryId;
  title: string;
  regionName: string;
  mapX: number; // Normalized 0..1 on treaty_table_bg.png
  mapY: number; // Normalized 0..1 on treaty_table_bg.png
  context: string;
  choices: [PolicyChoice, PolicyChoice, PolicyChoice];
}

export interface DelegationDef {
  id: DelegationId;
  name: string;
  shortName: string;
  priority: string;
  colorHex: string;
  initialApproval: number;
  backroomDeal: {
    id: string;
    title: string;
    description: string;
    capitalCost: number;
    effects: MetricDelta;
  };
}

export interface CrisisOption {
  id: string;
  label: string;
  description: string;
  capitalCost: number;
  effects: MetricDelta;
}

export interface CrisisDef {
  id: string;
  triggerAfterSealed: number;
  title: string;
  regionName: string;
  mapX: number;
  mapY: number;
  description: string;
  options: [CrisisOption, CrisisOption, CrisisOption];
}

export interface ProjectionPoint {
  year: number;
  economic: number;
  democratic: number;
  resentment: number;
}

export interface TimelineMilestone {
  year: number;
  headline: string;
  detail: string;
  tone: 'positive' | 'mixed' | 'negative';
}

export interface RatificationVerdict {
  grade: 'S' | 'A' | 'B' | 'C' | 'D' | 'F';
  title: string;
  summary: string;
  collapsedBy?: DelegationId;
  finalScore: number;
  milestones: TimelineMilestone[];
  historicalComparison: string;
}

export interface SimulationState {
  screen: GameScreen;
  politicalCapital: number;
  delegations: Record<DelegationId, number>;
  economicStability: number;
  democraticResilience: number;
  revisionistResentment: number;
  sealedClauses: Record<string, string>; // clauseId -> choiceId
  activeCategory: CategoryId;
  selectedClauseId: string;
  hoveredChoiceId: string | null;
  activeCrisisId: string | null;
  resolvedCrisisIds: string[];
  dealsUsed: Record<DelegationId, number>;
  turnCount: number;
  verdict: RatificationVerdict | null;
  lastEventMessage: string;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    sealedCount: number;
    totalClauses: number;
    politicalCapital: number;
    economicStability: number;
    democraticResilience: number;
    revisionistResentment: number;
    delegations: Record<DelegationId, number>;
    activeCrisisId: string | null;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectClause(clauseId: string): void;
  sealClause(clauseId: string, choiceId: string): boolean;
  resolveCrisis(optionId: string): boolean;
  ratifyTreaty(): boolean;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
