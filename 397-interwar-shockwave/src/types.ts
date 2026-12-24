export type NationId = 'USA' | 'DEU' | 'GBR' | 'FRA' | 'LAT';

export type TariffPolicy = 'open' | 'moderate' | 'wall';
export type MonetaryPolicy = 'gold' | 'managed' | 'devalue';
export type FiscalPolicy = 'austerity' | 'neutral' | 'works';

export interface PolicySet {
  tariff: TariffPolicy;
  monetary: MonetaryPolicy;
  fiscal: FiscalPolicy;
}

export interface NationState {
  id: NationId;
  name: string;
  shortName: string;
  role: string;
  /** Normalized coordinates (0..1) inside the Atlantic World map frame */
  mapX: number;
  mapY: number;
  unemployment: number;   // 0..45 (%)
  stability: number;      // 0..100
  tradeOutput: number;    // 0..130 (Oct 1929 = 100)
  debtStress: number;     // 0..100
  policy: PolicySet;
  collapsed: boolean;
  collapseLockMonths: number;
  brief: string;
}

export interface TradeLink {
  id: string;
  from: NationId;
  to: NationId;
  label: string;
  baseWeight: number;
  volume: number;         // 0..120
  blocked: boolean;
  arcCurve: number;       // perpendicular curve offset
}

export interface CrisisChoice {
  id: string;
  label: string;
  effectSummary: string;
  apply: (state: SimulationState) => string; // returns ticker headline
}

export interface CrisisEvent {
  id: string;
  title: string;
  dateLabel: string;
  body: string;
  choices: CrisisChoice[];
}

export interface TickerItem {
  text: string;
  tone: 'neutral' | 'good' | 'crit';
}

export interface SimulationState {
  screen: 'title' | 'playing' | 'gameover';
  year: number;
  month: number;           // 1..12
  monthsElapsed: number;   // 0 (Oct 1929) to 86 (Dec 1936)
  maxMonths: number;       // 86
  paused: boolean;
  speed: 1 | 2;
  influence: number;       // 0..100 League diplomatic influence
  globalTrade: number;     // 0..130
  avgUnemployment: number; // %
  globalStability: number; // 0..100
  commodityIndex: number;  // 0..130
  selectedNation: NationId;
  nations: Record<NationId, NationState>;
  links: TradeLink[];
  activeCrisis: CrisisEvent | null;
  triggeredEvents: string[];
  score: number;
  grade: string;
  verdict: string;
  collapseReason: string | null;
  ticker: TickerItem[];
  lastAlert: { text: string; crit: boolean; id: number } | null;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    player: { selectedNation: NationId; influence: number };
    year: number;
    month: number;
    globalTrade: number;
    avgUnemployment: number;
    globalStability: number;
    paused: boolean;
    activeCrisisId: string | null;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  reset(): void;
  selectNation(id: NationId): void;
  setPolicy(
    id: NationId,
    lever: 'tariff' | 'monetary' | 'fiscal',
    value: TariffPolicy | MonetaryPolicy | FiscalPolicy
  ): boolean;
  resolveCrisis(choiceIndex: number): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
