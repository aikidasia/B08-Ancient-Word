export type CityId =
  | 'wittenberg'
  | 'mainz'
  | 'nuremberg'
  | 'augsburg'
  | 'strasbourg'
  | 'basel'
  | 'geneva'
  | 'prague'
  | 'vienna'
  | 'cologne';

export type ToolId =
  | 'select'
  | 'press'
  | 'translation'
  | 'disputation'
  | 'underground'
  | 'college'
  | 'treaty';

export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface ResourceCost {
  ink: number;
  ducats: number;
  influence: number;
}

export interface ToolDefinition {
  id: ToolId;
  name: string;
  shortName: string;
  cost: ResourceCost;
  hint: string;
}

export interface CityState {
  id: CityId;
  name: string;
  region: string;
  x: number; // world coordinates on 2048x1024 map
  y: number;
  reformedPct: number; // 0 = 100% Catholic/Imperial, 100 = 100% Reformed/Protestant
  literacy: number; // 0..100 pamphlet reach & conversion velocity
  stability: number; // 0..100 local political stability
  hasPress: boolean;
  hasUnderground: boolean;
  hasUniversity: boolean;
  hasCollege: boolean;
  translationLevel: number; // 0..2
  treatySigned: boolean;
  treatyCreed: 'catholic' | 'reformed' | null;
  embargoed: boolean;
  embargoTimer: number;
  disputationCooldown: number;
}

export interface RouteState {
  id: string;
  from: CityId;
  to: CityId;
  name: string;
  embargoed: boolean;
  embargoTimer: number;
}

export interface PamphletPacket {
  id: number;
  from: CityId;
  to: CityId;
  progress: number; // 0..1
  speed: number;
  creed: 'catholic' | 'reformed';
  strength: number;
  clandestine: boolean;
}

export interface LogEntry {
  year: number;
  text: string;
  kind: 'info' | 'alert' | 'treaty';
}

export interface EventChoice {
  label: string;
  effectText: string;
  apply: (sim: SimulationContext) => void;
}

export interface HistoricalEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  choices: EventChoice[];
}

export interface SimulationContext {
  cities: Record<CityId, CityState>;
  routes: RouteState[];
  ink: number;
  ducats: number;
  influence: number;
  addLog: (text: string, kind?: 'info' | 'alert' | 'treaty') => void;
  imposeEmbargo: (preferredCity?: CityId) => void;
  clearAllEmbargoes: () => void;
  setTreatyDiscount: (amount: number) => void;
}

export interface AtlasSnapshot {
  screen: ScreenMode;
  year: number;
  paused: boolean;
  speed: 1 | 2;
  ink: number;
  ducats: number;
  influence: number;
  catholicPct: number;
  reformedPct: number;
  stability: number;
  treatiesSigned: number;
  targetTreaties: number;
  activePresses: number;
  targetPresses: number;
  selectedCity: CityId;
  selectedTool: ToolId;
  activeEvent: HistoricalEvent | null;
  victory: boolean;
  endReason: string;
  score: number;
  lives: number;
  player: { city: CityId; tool: ToolId };
}

export interface ActionFeedback {
  cityId: CityId;
  text: string;
  color: string;
  sfx: string;
}

export interface GameHandle {
  state: AtlasSnapshot;
  sim: (seconds: number) => void;
  pause: () => void;
  resume: () => void;
  start: () => void;
  restart: () => void;
  selectCity: (cityId: CityId) => void;
  selectTool: (tool: ToolId) => void;
  applyTool: (tool: ToolId, cityId: CityId) => boolean;
  chooseEvent: (choiceIndex: number) => void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
