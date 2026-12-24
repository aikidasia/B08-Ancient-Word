export type CommodityId = 'silk' | 'paper' | 'horses' | 'glass' | 'spices' | 'compass';

export type CityId =
  | 'changan'
  | 'dunhuang'
  | 'turpan'
  | 'khotan'
  | 'kashgar'
  | 'samarkand'
  | 'antioch';

export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface CommodityDef {
  id: CommodityId;
  name: string;
  weight: number;
  basePrice: number;
  icon: string;
  culturalItem?: boolean;
  shortDesc: string;
}

export interface CityDef {
  id: CityId;
  name: string;
  region: string;
  subtitle: string;
  xNorm: number; // 0..1 on 2048x1024 map
  yNorm: number;
  spriteKey: 'imperial_city' | 'oasis_city';
  waterCostPerUnit: number;
  camelCost: number;
  priceMultipliers: Record<CommodityId, number>;
  culturalHub?: {
    bonusPerPaper: number;
    bonusPerCompass: number;
    goldPerItem: number;
    flavorTitle: string;
    flavorBody: string;
  };
}

export interface RouteDef {
  id: string;
  from: CityId;
  to: CityId;
  label: string;
  branchTag: string;
  days: number;
  baseWaterPerDay: number;
  banditRisk: number; // 0..1
  stormRisk: number;  // 0..1
  guideCost: number;
  waypoints: Array<[number, number]>; // normalized [x, y] control points between cities
  terrainNote: string;
}

export interface ActiveEventChoice {
  id: string;
  label: string;
  detail: string;
  disabled?: boolean;
  resolve: () => string;
}

export interface ActiveEvent {
  id: string;
  title: string;
  kicker: string;
  body: string;
  portrait?: string;
  choices: ActiveEventChoice[];
}

export interface RunStats {
  gold: number;
  water: number;
  maxWater: number;
  camels: number;
  day: number;
  culturalScore: number;
  currentCity: CityId;
  visitedCities: CityId[];
  cargo: Record<CommodityId, number>;
  marketBooms: Partial<Record<CityId, CommodityId>>;
  culturalClaimed: Partial<Record<CityId, boolean>>;
  traveling: boolean;
  activeRoute: RouteDef | null;
  travelProgress: number; // 0..1
  hiredGuideForRoute: boolean;
  outcome: 'none' | 'victory' | 'defeat';
  defeatReason: string;
  finalWealth: number;
  eventsResolved: number;
  goodsTraded: number;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    player: {
      city: CityId;
      gold: number;
      water: number;
      camels: number;
      day: number;
      load: number;
      comfortableCapacity: number;
      culturalScore: number;
      traveling: boolean;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  openBazaar(): void;
  closeModal(): void;
  dispatchTo(cityId: CityId, hireGuide?: boolean): boolean;
  buyGood(id: CommodityId): boolean;
  sellGood(id: CommodityId): boolean;
  refillWater(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
