export type ScreenMode = 'title' | 'playing' | 'event' | 'evaluating' | 'gameover';

export type SeasonName = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export type LandmarkId = 'castle' | 'paddies' | 'town' | 'gate';

export interface BudgetAllocation {
  samurai: number;
  irrigation: number;
  sankin: number;
  town: number;
}

export interface DomainEventChoice {
  id: string;
  label: string;
  effectText: string;
  apply: (state: DomainState) => string;
}

export interface DomainEvent {
  id: string;
  title: string;
  tag: string;
  isTyphoon?: boolean;
  isFestival?: boolean;
  description: string;
  historyNote: string;
  choices: DomainEventChoice[];
}

export interface DomainState {
  screen: ScreenMode;
  year: number;
  targetYears: number;
  endlessMode: boolean;
  season: SeasonName;
  isEdoYear: boolean;

  // Economy (in koku)
  kokuReserve: number;
  lastHarvest: number;
  lastCommerceIncome: number;
  merchantDebt: number;

  // Domain Infrastructure (0-100)
  paddyHealth: number;
  irrigationLevel: number; // 1..5
  commerceLevel: number;   // 0..100 (tiers: 0-39 = 1, 40-74 = 2, 75+ = 3)

  // Political & Social Pillars (0-100)
  shogunateFavor: number;
  samuraiLoyalty: number;
  peasantMorale: number;

  // Active weather & banners
  typhoonActive: boolean;
  festivalActive: boolean;
  lastBannerText: string;

  // Current annual allocation
  allocation: BudgetAllocation;

  // Active event or game over info
  activeEvent: DomainEvent | null;
  gameOverReason: string | null;
  score: number;
  historyLog: string[];
}

export interface BudgetPreview {
  availableKoku: number;
  totalAllocated: number;
  netBalance: number; // positive = saved surplus, negative = new merchant debt
  projectedHarvest: number;
  projectedCommerce: number;
  samuraiRequired: number;
  sankinRequired: number;
  irrigationMaintenance: number;
}

export interface TurnResolution {
  harvestEarned: number;
  commerceEarned: number;
  interestCharged: number;
  debtAdded: number;
  typhoonTriggered: boolean;
  festivalTriggered: boolean;
  townTierChanged: number; // 0 if unchanged, else new tier 1..3
  summaryBanner: string;
  nextEvent: DomainEvent | null;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    year: number;
    season: SeasonName;
    kokuReserve: number;
    merchantDebt: number;
    shogunateFavor: number;
    samuraiLoyalty: number;
    peasantMorale: number;
    paddyHealth: number;
    commerceLevel: number;
    typhoonActive: boolean;
    player: { x: number; y: number };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  sealYear(): void;
  resolveEventChoice(index: number): void;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
