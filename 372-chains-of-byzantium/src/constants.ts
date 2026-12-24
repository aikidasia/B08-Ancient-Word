import { DecreeId, TariffLevel, Vec2 } from './types';

export const WORLD_WIDTH = 1280;
export const WORLD_HEIGHT = 720;

// Sea Tower battlement where the Byzantine Prefect stands & catapult launches
export const SEA_TOWER_POS: Vec2 = { x: 266, y: 552 };
export const PREFECT_POS: Vec2 = { x: 266, y: 530 };

// Giant Iron Harbor Chain anchored across the Bosphorus / Golden Horn chokepoint
export const CHAIN_START: Vec2 = { x: 718, y: 344 };
export const CHAIN_END: Vec2 = { x: 976, y: 224 };

// Trade Route splines across the Bosphorus Strait (matching bosphorus_map.png water)
// Route 0: Black Sea -> South-East Bosphorus (Black Sea Grain Ships)
export const ROUTE_BLACKSEA: Vec2[] = [
  { x: 495, y: 12 },
  { x: 650, y: 145 },
  { x: 848, y: 274 }, // Chain / Toll Line
  { x: 985, y: 425 },
  { x: 1295, y: 565 },
];

// Route 1: Venetian Mediterranean -> North Bosphorus (Venetian Silk Cogs)
export const ROUTE_VENETIAN: Vec2[] = [
  { x: 1295, y: 615 },
  { x: 950, y: 465 },
  { x: 870, y: 264 }, // Chain / Toll Line
  { x: 690, y: 162 },
  { x: 535, y: 12 },
];

// Route 2: Golden Horn Local Harbor (approaches from strait into Golden Horn)
export const ROUTE_GOLDEN_HORN: Vec2[] = [
  { x: 1295, y: 485 },
  { x: 1015, y: 380 },
  { x: 836, y: 278 }, // Chain / Toll Line
  { x: 645, y: 210 },
  { x: 350, y: 235 },
];

// Raider attack paths targeting Theodosian Sea Walls
export const RAIDER_PATHS: Vec2[][] = [
  [
    { x: 1300, y: 520 },
    { x: 1040, y: 460 },
    { x: 845, y: 425 }, // Targets Eastern Sea Wall
  ],
  [
    { x: 1260, y: 660 },
    { x: 960, y: 560 },
    { x: 745, y: 525 }, // Targets South-East Sea Wall
  ],
  [
    { x: 515, y: 10 },
    { x: 690, y: 165 },
    { x: 855, y: 268 }, // Must cross Harbor Chain!
    { x: 825, y: 395 }, // Targets North-East Sea Wall
  ],
  [
    { x: 1120, y: 710 },
    { x: 830, y: 630 },
    { x: 610, y: 595 }, // Targets Southern Sea Wall
  ],
];

export const DROMON_SPAWN: Vec2 = { x: 745, y: 245 };
export const DROMON_PATROL_CENTER: Vec2 = { x: 890, y: 410 };

export interface TariffConfig {
  label: string;
  ratePct: number;
  baseGold: number;
  refusalChance: number;
  frustrationDelta: number; // per ship
  moraleDelta: number;
}

export const TARIFF_CONFIGS: Record<TariffLevel, TariffConfig> = {
  low: {
    label: '5% Low',
    ratePct: 5,
    baseGold: 14,
    refusalChance: 0.0,
    frustrationDelta: -10,
    moraleDelta: 2,
  },
  balanced: {
    label: '15% Fair',
    ratePct: 15,
    baseGold: 26,
    refusalChance: 0.14,
    frustrationDelta: 3,
    moraleDelta: 0.5,
  },
  high: {
    label: '30% High',
    ratePct: 30,
    baseGold: 46,
    refusalChance: 0.42,
    frustrationDelta: 17,
    moraleDelta: -2.5,
  },
};

export interface DecreeConfig {
  id: DecreeId;
  name: string;
  baseCost: number;
  maxLevel: number;
  effectText: string;
}

export const DECREE_CONFIGS: Record<DecreeId, DecreeConfig> = {
  granary: {
    id: 'granary',
    name: 'Granary',
    baseCost: 40,
    maxLevel: 3,
    effectText: '+22% Morale',
  },
  cistern: {
    id: 'cistern',
    name: 'Cistern',
    baseCost: 50,
    maxLevel: 3,
    effectText: '+25% Walls',
  },
  code: {
    id: 'code',
    name: 'Justinian Code',
    baseCost: 60,
    maxLevel: 3,
    effectText: '-Unrest +Gold',
  },
  dromon: {
    id: 'dromon',
    name: 'Dromon',
    baseCost: 45,
    maxLevel: 99,
    effectText: 'Warship',
  },
};

export const JUSTINIAN_REFORM_NAMES = [
  'Standardized Weights & Measures',
  'Imperial Maritime Fair Court',
  'Corpus Juris Civilis Charter',
];

export interface DayConfig {
  day: number;
  durationSec: number;
  merchantIntervalSec: number;
  raidAtSec: number;
  raiderCount: number;
  raiderHp: number;
  raiderSpeed: number;
  title: string;
}

export const DAY_CONFIGS: DayConfig[] = [
  {
    day: 1,
    durationSec: 42,
    merchantIntervalSec: 4.4,
    raidAtSec: 22,
    raiderCount: 2,
    raiderHp: 60,
    raiderSpeed: 42,
    title: 'Spring Trade Winds',
  },
  {
    day: 2,
    durationSec: 46,
    merchantIntervalSec: 3.9,
    raidAtSec: 21,
    raiderCount: 3,
    raiderHp: 75,
    raiderSpeed: 46,
    title: 'Venetian Silk Convoy',
  },
  {
    day: 3,
    durationSec: 48,
    merchantIntervalSec: 3.5,
    raidAtSec: 20,
    raiderCount: 4,
    raiderHp: 90,
    raiderSpeed: 50,
    title: 'Black Sea Grain Rush',
  },
  {
    day: 4,
    durationSec: 50,
    merchantIntervalSec: 3.2,
    raidAtSec: 18,
    raiderCount: 5,
    raiderHp: 105,
    raiderSpeed: 54,
    title: 'Corsair Blockade',
  },
  {
    day: 5,
    durationSec: 54,
    merchantIntervalSec: 3.0,
    raidAtSec: 16,
    raiderCount: 6,
    raiderHp: 120,
    raiderSpeed: 56,
    title: 'Grand Armada Siege',
  },
];

export const MAX_DAYS = DAY_CONFIGS.length;
export const CATAPULT_COOLDOWN_SEC = 0.65;
export const BOULDER_FLIGHT_SEC = 0.62;
export const BOULDER_DAMAGE = 55;
export const BOULDER_SPLASH_RADIUS = 82;
export const MAX_ACTIVE_DROMONS = 3;
