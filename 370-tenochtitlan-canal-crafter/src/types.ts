export type ScreenState = 'title' | 'playing' | 'gameover';

export type ToolType = 'harvest' | 'chinampa' | 'plant' | 'dike' | 'sluice';

export type CropType = 'maize' | 'marigold' | 'herbs';

export type TileKind = 'water' | 'temple' | 'spring' | 'chinampa' | 'dike' | 'sluice_open' | 'sluice_closed';

export type WaterState = 'fresh' | 'brackish' | 'dry';

export type TributeStance = 'fair' | 'balanced' | 'heavy';

export type EventId =
  | 'calm'
  | 'bonus_harvest'
  | 'drought_stress'
  | 'maize_feast'
  | 'codex_equinox'
  | 'tribute_jubilee'
  | 'rival_coalition';

export interface CropConfig {
  id: CropType;
  name: string;
  growSeconds: number;
  seedCost: number;
  baseSellPrice: number;
  scoreValue: number;
  frameIndex: number; // in crops_sheet_4x1.png
}

export const CROP_CONFIGS: Record<CropType, CropConfig> = {
  maize: {
    id: 'maize',
    name: 'Maize',
    growSeconds: 13,
    seedCost: 4,
    baseSellPrice: 12,
    scoreValue: 25,
    frameIndex: 1,
  },
  marigold: {
    id: 'marigold',
    name: 'Marigold',
    growSeconds: 16,
    seedCost: 7,
    baseSellPrice: 20,
    scoreValue: 40,
    frameIndex: 2,
  },
  herbs: {
    id: 'herbs',
    name: 'Rare Herbs',
    growSeconds: 20,
    seedCost: 14,
    baseSellPrice: 38,
    scoreValue: 75,
    frameIndex: 3,
  },
};

export const TOOL_COSTS: Record<ToolType, number> = {
  harvest: 0,
  chinampa: 12,
  plant: 0,
  dike: 10,
  sluice: 16,
};

export interface TileData {
  gx: number;
  gy: number;
  kind: TileKind;
  water: WaterState;
  freshDist: number;
  brackishDist: number;
  crop: CropType | null;
  growth: number; // 0..1
  health: number; // 0..100
  hydration: 'thriving' | 'healthy' | 'stressed' | 'withered';
}

export interface AltepetlTown {
  id: string;
  name: string;
  specialty: string;
  relation: number; // 0..100
  stance: TributeStance;
  status: 'allied' | 'neutral' | 'rival';
}

export interface ActiveEvent {
  id: EventId;
  title: string;
  shortLabel: string;
  description: string;
  tone: 'normal' | 'drought' | 'festival';
  daysRemaining: number;
}

export interface SimActionResult {
  ok: boolean;
  message: string;
  sfx?: string;
  floatingText?: string;
  floatingColor?: string;
  gx?: number;
  gy?: number;
}

export interface SimEventPopup {
  title: string;
  description: string;
  tone: 'normal' | 'drought' | 'festival';
}

export interface SaveData {
  schemaVersion: number;
  bestScore: number;
  bestDays: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    day: number;
    cacao: number;
    stability: number;
    activeEvent: EventId;
    selectedTool: ToolType;
    selectedSeed: CropType;
    chinampaCount: number;
    dikeCount: number;
    alliedCount: number;
    rivalCount: number;
    marketOpen: boolean;
    player: { x: number; y: number; gx: number; gy: number };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  openMarket?(): void;
  closeMarket?(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
