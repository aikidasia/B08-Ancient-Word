export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type CropType = 'wheat' | 'oats' | 'fallow';
export type MillFeeTier = 'low' | 'medium' | 'high';
export type LaborTier = 2 | 3 | 4;
export type WinterRationChoice = 'full' | 'half' | 'none';
export type ScreenState = 'title' | 'playing' | 'victory' | 'gameover';
export type InteractableId = 'field_north' | 'field_west' | 'field_south' | 'watermill' | 'manor_hall' | 'cottages';

export interface FieldState {
  id: 'field_north' | 'field_west' | 'field_south';
  name: string;
  crop: CropType;
  nitrogen: number; // 0..100
  consecutiveCrops: number; // years planted without fallow
  lastYield: number;
}

export interface ChronicleEntry {
  year: number;
  season: Season;
  text: string;
  tone: 'good' | 'warn' | 'bad' | 'info';
}

export interface SeasonEventSummary {
  headline: string;
  details: string[];
  harvestTotal: number;
  quotaPaid: boolean;
  serfsFled: number;
  tone: 'good' | 'warn' | 'bad' | 'info';
}

export interface ManorState {
  screen: ScreenState;
  year: number;
  targetYears: number;
  endlessMode: boolean;
  season: Season;
  grain: number;
  serfs: number;
  maxSerfs: number;
  loyalty: number; // 0..100
  millCondition: number; // 0..100
  millFee: MillFeeTier;
  laborDays: LaborTier;
  lordQuota: number;
  lordStrikes: number; // 2 strikes = bailiff office revoked
  score: number;
  feastHeldThisAutumn: boolean;
  winterRationsAllocated: boolean;
  winterChoice: WinterRationChoice | null;
  fields: [FieldState, FieldState, FieldState];
  chronicle: ChronicleEntry[];
  lastSummary: SeasonEventSummary | null;
  gameOverReason: string;
}

export interface CropSpec {
  id: CropType;
  label: string;
  shortLabel: string;
  baseYield: number;
  nitrogenDelta: number;
  summary: string;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    year: number;
    season: Season;
    grain: number;
    serfs: number;
    loyalty: number;
    millCondition: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  advanceSeason(): void;
  openInspector(id: InteractableId | null): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
