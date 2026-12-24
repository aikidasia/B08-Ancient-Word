import {
  CarthageTierConfig,
  Contract,
  CoveConfig,
  GoodConfig,
  GoodId,
  PhoenicianLetter,
  PortConfig,
  ReefConfig,
} from '../types';

export const WORLD_WIDTH = 3000;
export const WORLD_HEIGHT = 1800;

export const GOODS: Record<GoodId, GoodConfig> = {
  purple_dye: {
    id: 'purple_dye',
    name: 'Tyrian Purple Dye',
    weight: 1,
    basePrice: 55,
    icon: '🟣',
    desc: 'Prized royal murex dye sought across western courts.',
  },
  cedar_timber: {
    id: 'cedar_timber',
    name: 'Cedar Timber',
    weight: 2,
    basePrice: 40,
    icon: '🪵',
    desc: 'Fragrant Levantine cedar for shipyards and colony halls.',
  },
  silver_ore: {
    id: 'silver_ore',
    name: 'Iberian Silver',
    weight: 1,
    basePrice: 65,
    icon: '🪙',
    desc: 'Refined western silver bullion coveted in Tyre.',
  },
};

export const GOOD_LIST: GoodConfig[] = [
  GOODS.purple_dye,
  GOODS.cedar_timber,
  GOODS.silver_ore,
];

export const PORTS: PortConfig[] = [
  {
    id: 'tyre',
    name: 'Tyre',
    x: 2630,
    y: 940,
    spriteKey: 'port_city',
    scale: 0.56,
    dockRadius: 155,
    shelterRadius: 215,
    description: 'Home port of Phoenicia: abundant Tyrian Purple Dye & Cedar Timber; pays top silver for western Silver.',
    priceMultipliers: {
      purple_dye: 0.72,
      cedar_timber: 0.75,
      silver_ore: 1.48,
    },
    lighthouseOffset: { x: 46, y: -74 },
  },
  {
    id: 'cyprus',
    name: 'Cyprus',
    x: 2140,
    y: 540,
    spriteKey: 'port_city',
    scale: 0.50,
    dockRadius: 145,
    shelterRadius: 200,
    description: 'Timber-rich copper island linking the Levant to the Aegean.',
    priceMultipliers: {
      purple_dye: 1.05,
      cedar_timber: 0.80,
      silver_ore: 1.18,
    },
    lighthouseOffset: { x: 42, y: -66 },
  },
  {
    id: 'crete',
    name: 'Crete',
    x: 1570,
    y: 1180,
    spriteKey: 'port_city',
    scale: 0.52,
    dockRadius: 148,
    shelterRadius: 205,
    description: 'Bustling central Mediterranean crossroads between east and west.',
    priceMultipliers: {
      purple_dye: 1.24,
      cedar_timber: 1.18,
      silver_ore: 0.96,
    },
    lighthouseOffset: { x: 44, y: -68 },
  },
  {
    id: 'sicily',
    name: 'Sicily',
    x: 960,
    y: 590,
    spriteKey: 'port_city',
    scale: 0.52,
    dockRadius: 148,
    shelterRadius: 205,
    description: 'Western market gateway hungry for Purple Dye and Cedar Timber.',
    priceMultipliers: {
      purple_dye: 1.42,
      cedar_timber: 1.32,
      silver_ore: 0.78,
    },
    lighthouseOffset: { x: 44, y: -68 },
  },
  {
    id: 'carthage',
    name: 'Carthage',
    x: 370,
    y: 1090,
    spriteKey: 'carthage_colony',
    scale: 0.58,
    dockRadius: 165,
    shelterRadius: 225,
    isCarthage: true,
    description: 'Your rising western colony! Deliver Timber, Dye & Silver to upgrade its grand Cothon harbor.',
    priceMultipliers: {
      purple_dye: 1.56,
      cedar_timber: 1.46,
      silver_ore: 0.70,
    },
    lighthouseOffset: { x: 76, y: -62 },
  },
];

export const COVES: CoveConfig[] = [
  {
    id: 'cove_levant',
    name: 'Cedar Lagoon Cove',
    x: 2080,
    y: 1260,
    scale: 0.44,
    shelterRadius: 155,
    beaconOffset: { x: 30, y: -44 },
  },
  {
    id: 'cove_aegean',
    name: 'Aegean Refuge Cove',
    x: 1480,
    y: 560,
    scale: 0.44,
    shelterRadius: 155,
    beaconOffset: { x: 30, y: -44 },
  },
  {
    id: 'cove_syrte',
    name: 'Syrte Crescent Cove',
    x: 920,
    y: 1320,
    scale: 0.44,
    shelterRadius: 155,
    beaconOffset: { x: 30, y: -44 },
  },
];

export const REEFS: ReefConfig[] = [
  // Eastern archipelago between Tyre, Cyprus & Cedar Lagoon
  { x: 2380, y: 740, scale: 0.42, radius: 44 },
  { x: 2420, y: 1260, scale: 0.46, radius: 48 },
  { x: 2310, y: 1040, scale: 0.36, radius: 38 },
  // Central Aegean uncharted island chain
  { x: 1850, y: 840, scale: 0.48, radius: 50 },
  { x: 1760, y: 940, scale: 0.38, radius: 40 },
  { x: 1820, y: 420, scale: 0.44, radius: 46 },
  { x: 1620, y: 840, scale: 0.40, radius: 42 },
  // Western channels toward Sicily & Carthage
  { x: 1260, y: 890, scale: 0.50, radius: 52 },
  { x: 1180, y: 1010, scale: 0.38, radius: 40 },
  { x: 1240, y: 410, scale: 0.44, radius: 46 },
  { x: 720, y: 880, scale: 0.46, radius: 48 },
  { x: 640, y: 780, scale: 0.36, radius: 38 },
  { x: 610, y: 1410, scale: 0.45, radius: 47 },
  { x: 1310, y: 1440, scale: 0.42, radius: 44 },
];

export const CARTHAGE_TIERS: CarthageTierConfig[] = [
  {
    tier: 1,
    title: 'Found Carthage Trading Post',
    silverCost: 220,
    cargoReq: { cedar_timber: 2 },
    bonusHoldCapacity: 4,
    routeBanner: 'Tyre–Carthage Trade Route Opened! (+4 Cargo Hold)',
  },
  {
    tier: 2,
    title: 'Expand Grand Colony Harbor',
    silverCost: 420,
    cargoReq: { purple_dye: 2, cedar_timber: 2 },
    bonusHoldCapacity: 4,
    routeBanner: 'Carthage Colony Flourishes! (+4 Cargo Hold)',
  },
  {
    tier: 3,
    title: 'Crown the Tyrian Metropolis',
    silverCost: 650,
    cargoReq: { purple_dye: 3, cedar_timber: 2 },
    bonusHoldCapacity: 6,
    routeBanner: 'Carthage Metropolis Complete! Master of the Sea!',
  },
];

// Authentic subset of the 22-letter Phoenician phonetic alphabet for port manifest inscriptions
export const PHOENICIAN_LETTERS: PhoenicianLetter[] = [
  { glyph: '𐤀', name: 'Aleph', sound: 'A' },
  { glyph: '𐤁', name: 'Beth', sound: 'B' },
  { glyph: '𐤂', name: 'Gimel', sound: 'G' },
  { glyph: '𐤃', name: 'Daleth', sound: 'D' },
  { glyph: '𐤊', name: 'Kaph', sound: 'K' },
  { glyph: '𐤋', name: 'Lamedh', sound: 'L' },
  { glyph: '𐤌', name: 'Mem', sound: 'M' },
  { glyph: '𐤍', name: 'Nun', sound: 'N' },
  { glyph: '𐤓', name: 'Resh', sound: 'R' },
  { glyph: '𐤔', name: 'Shin', sound: 'S' },
  { glyph: '𐤕', name: 'Taw', sound: 'T' },
];

export function getPortPrice(port: PortConfig, goodId: GoodId): number {
  const base = GOODS[goodId].basePrice;
  const mult = port.priceMultipliers[goodId];
  return Math.round(base * mult);
}

const RIVAL_NAMES = ['Capt. Hanno', 'Capt. Bodashtart'];

const CONTRACT_TEMPLATES: Array<{
  destinationPortId: string;
  goodId: GoodId;
  quantity: number;
  rewardSilver: number;
}> = [
  { destinationPortId: 'crete', goodId: 'purple_dye', quantity: 2, rewardSilver: 165 },
  { destinationPortId: 'sicily', goodId: 'purple_dye', quantity: 2, rewardSilver: 210 },
  { destinationPortId: 'carthage', goodId: 'cedar_timber', quantity: 2, rewardSilver: 240 },
  { destinationPortId: 'tyre', goodId: 'silver_ore', quantity: 2, rewardSilver: 220 },
  { destinationPortId: 'carthage', goodId: 'purple_dye', quantity: 3, rewardSilver: 310 },
  { destinationPortId: 'cyprus', goodId: 'silver_ore', quantity: 2, rewardSilver: 190 },
];

export function createContract(index: number): Contract {
  const tpl = CONTRACT_TEMPLATES[index % CONTRACT_TEMPLATES.length];
  const port = PORTS.find((p) => p.id === tpl.destinationPortId) ?? PORTS[0];
  return {
    id: `contract_${index}_${Date.now()}`,
    destinationPortId: port.id,
    destinationName: port.name,
    goodId: tpl.goodId,
    quantity: tpl.quantity,
    rewardSilver: tpl.rewardSilver,
    rivalName: RIVAL_NAMES[index % RIVAL_NAMES.length],
    rivalProgress: 0,
    rivalRatePerSec: 1.05 + (index % 3) * 0.18,
    completed: false,
  };
}
