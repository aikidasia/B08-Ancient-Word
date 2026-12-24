export type GoodId = 'purple_dye' | 'cedar_timber' | 'silver_ore';

export type WeatherKind = 'clear' | 'fog' | 'gale_warning' | 'gale';

export type GameScreen = 'title' | 'playing' | 'port' | 'victory' | 'gameover';

export interface GoodConfig {
  id: GoodId;
  name: string;
  weight: number;
  basePrice: number;
  icon: string;
  desc: string;
}

export interface PortConfig {
  id: string;
  name: string;
  x: number;
  y: number;
  spriteKey: 'port_city' | 'carthage_colony';
  scale: number;
  dockRadius: number;
  shelterRadius: number;
  isCarthage?: boolean;
  description: string;
  priceMultipliers: Record<GoodId, number>;
  lighthouseOffset: { x: number; y: number };
}

export interface CoveConfig {
  id: string;
  name: string;
  x: number;
  y: number;
  scale: number;
  shelterRadius: number;
  beaconOffset: { x: number; y: number };
}

export interface ReefConfig {
  x: number;
  y: number;
  scale: number;
  radius: number;
}

export interface Contract {
  id: string;
  destinationPortId: string;
  destinationName: string;
  goodId: GoodId;
  quantity: number;
  rewardSilver: number;
  rivalName: string;
  rivalProgress: number; // 0..100
  rivalRatePerSec: number;
  completed: boolean;
}

export interface CarthageTierConfig {
  tier: number;
  title: string;
  silverCost: number;
  cargoReq: Partial<Record<GoodId, number>>;
  bonusHoldCapacity: number;
  routeBanner: string;
}

export interface PhoenicianLetter {
  glyph: string;
  name: string;
  sound: string;
}

export interface PlayerCargo {
  purple_dye: number;
  cedar_timber: number;
  silver_ore: number;
}

export interface HudSnapshot {
  screen: GameScreen;
  silver: number;
  bestSilver: number;
  hull: number;
  maxHull: number;
  cargo: PlayerCargo;
  cargoWeight: number;
  cargoCapacity: number;
  piracyRisk: 'low' | 'med' | 'high';
  alphabetPorts: string[];
  totalPorts: number;
  carthageTier: number;
  contractsWon: number;
  weather: WeatherKind;
  weatherTimer: number;
  shelteredAt: string | null;
  nearbyPortId: string | null;
  nearbyPortName: string | null;
  activePortId: string | null;
  activeContract: Contract | null;
  playerX: number;
  playerY: number;
}

export interface GameHandle {
  state: {
    screen: string;
    score: number;
    lives: number;
    player: { x: number; y: number; hull: number; silver: number; cargoWeight: number };
    carthageTier: number;
    alphabetCount: number;
    weather: WeatherKind;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  dockNearest(): boolean;
  setWeather(kind: WeatherKind): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
