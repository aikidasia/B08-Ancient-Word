import { CourtDebateConfig, PortConfig, PortId, UpgradeId } from './types';

export const PORT_ORDER: PortId[] = ['nanjing', 'malacca', 'calicut', 'hormuz', 'malindi'];

export const PORTS: Record<PortId, PortConfig> = {
  nanjing: {
    id: 'nanjing',
    name: 'Nanjing',
    region: 'Longjiang Imperial Shipyard',
    title: 'Imperial Capital & Grand Drydocks',
    bgKey: 'port_nanjing',
    nx: 0.875,
    ny: 0.165,
    unlockVoyage: 1,
    rulerName: 'Imperial Court',
    greeting: 'The Longjiang drydocks await your manifest. Equip the treasure junks wisely before the northeast monsoon peaks.',
    waterRefillCost: 0,
    trades: [],
  },
  malacca: {
    id: 'malacca',
    name: 'Malacca',
    region: 'Strait of Malacca',
    title: 'Crossroads of the Spice Straits',
    bgKey: 'port_malacca',
    nx: 0.742,
    ny: 0.545,
    unlockVoyage: 1,
    rulerName: 'Sultanate of Malacca',
    greeting: 'Your towering sails bring peace to the straits. Our warehouses overflow with fragrant resins, camphor, and royal envoys.',
    waterRefillCost: 25,
    trades: [
      {
        id: 'malacca_aromatics',
        label: 'Rare Aromatics & Camphor',
        description: 'Trade fine celadon porcelain for fragrant frankincense, benzoin, and medicinal roots.',
        costPorcelain: 2,
        costSilk: 0,
        rewardType: 'aromatics',
        rewardAmount: 2,
        prestigeBonus: 6,
      },
      {
        id: 'malacca_envoys',
        label: 'Malacca Tributary Envoy',
        description: 'Present imperial silk bolts to escort a Malaccan royal embassy back to Nanjing.',
        costPorcelain: 1,
        costSilk: 2,
        rewardType: 'envoys',
        rewardAmount: 1,
        prestigeBonus: 10,
      },
    ],
  },
  calicut: {
    id: 'calicut',
    name: 'Calicut',
    region: 'Malabar Coast, India',
    title: 'Emporium of Pepper & Gems',
    bgKey: 'port_calicut',
    nx: 0.458,
    ny: 0.375,
    unlockVoyage: 1,
    rulerName: 'Zamorin of Calicut',
    greeting: 'Honored Quartermaster, the Malabar Guilds welcome the Ming fleet with black pepper, medicinal roots, and sapphires.',
    waterRefillCost: 30,
    trades: [
      {
        id: 'calicut_aromatics',
        label: 'Malabar Spices & Roots',
        description: 'Acquire rare cardamom, cinnamon bark, and healing roots prized by imperial physicians.',
        costPorcelain: 2,
        costSilk: 1,
        rewardType: 'aromatics',
        rewardAmount: 3,
        prestigeBonus: 8,
      },
      {
        id: 'calicut_gems',
        label: 'Sapphires & Polished Gems',
        description: 'Exchange imperial silk and porcelain for glittering Malabar gemstones.',
        costPorcelain: 2,
        costSilk: 2,
        rewardType: 'gemstones',
        rewardAmount: 2,
        prestigeBonus: 12,
      },
      {
        id: 'calicut_envoys',
        label: 'Malabar Court Delegation',
        description: 'Seal a formal treaty of friendship and carry the Zamorin’s envoys to the Dragon Throne.',
        costPorcelain: 1,
        costSilk: 2,
        rewardType: 'envoys',
        rewardAmount: 1,
        prestigeBonus: 12,
      },
    ],
  },
  hormuz: {
    id: 'hormuz',
    name: 'Hormuz',
    region: 'Persian Gulf Citadel',
    title: 'Citadel of Pearls & Cobalt',
    bgKey: 'port_hormuz',
    nx: 0.242,
    ny: 0.155,
    unlockVoyage: 3,
    rulerName: 'Prince of Hormuz',
    greeting: 'Welcome to the jewel of the gulf. Bring forth your blue-and-white porcelain and fine silk for our finest pearls and envoys.',
    waterRefillCost: 35,
    trades: [
      {
        id: 'hormuz_pearls',
        label: 'Gulf Pearls & Rubies',
        description: 'Trade blue-and-white porcelain and silk for lustrous Persian Gulf pearls and rubies.',
        costPorcelain: 2,
        costSilk: 2,
        rewardType: 'gemstones',
        rewardAmount: 3,
        prestigeBonus: 16,
      },
      {
        id: 'hormuz_envoys',
        label: 'Hormuz Royal Embassy',
        description: 'Host Persian astronomers and ambassadors bearing tribute for the Ming court.',
        costPorcelain: 2,
        costSilk: 2,
        rewardType: 'envoys',
        rewardAmount: 2,
        prestigeBonus: 16,
      },
      {
        id: 'hormuz_aromatics',
        label: 'Myrrh & Ambergris',
        description: 'Procure rare gulf aromatics and desert medicinal resins.',
        costPorcelain: 2,
        costSilk: 0,
        rewardType: 'aromatics',
        rewardAmount: 2,
        prestigeBonus: 9,
      },
    ],
  },
  malindi: {
    id: 'malindi',
    name: 'Malindi',
    region: 'East African Swahili Coast',
    title: 'Coral Palaces of the Western Ocean',
    bgKey: 'port_malindi',
    nx: 0.115,
    ny: 0.565,
    unlockVoyage: 5,
    rulerName: 'Sultan of Malindi',
    greeting: 'Your colossal treasure junks have crossed the whole Western Ocean! Behold the auspicious Qilin—the gentle giraffe—for your Emperor.',
    waterRefillCost: 30,
    trades: [
      {
        id: 'malindi_giraffe',
        label: 'Majestic Giraffe (Qilin)',
        description: 'Present lavish silk and porcelain to bring a live giraffe aboard the treasure fleet—an omen of heavenly Mandate!',
        costPorcelain: 3,
        costSilk: 3,
        rewardType: 'giraffes',
        rewardAmount: 1,
        prestigeBonus: 26,
        featured: true,
        spritePath: 'assets/sprites/giraffe_tribute.png',
      },
      {
        id: 'malindi_envoys',
        label: 'Swahili Coast Envoys',
        description: 'Escort East African dignitaries bearing ivory carvings and diplomatic letters to Nanjing.',
        costPorcelain: 2,
        costSilk: 2,
        rewardType: 'envoys',
        rewardAmount: 2,
        prestigeBonus: 18,
      },
      {
        id: 'malindi_gems',
        label: 'Coral Pearls & Gold',
        description: 'Exchange imperial silk for East African coastal gems and rare amber.',
        costPorcelain: 1,
        costSilk: 2,
        rewardType: 'gemstones',
        rewardAmount: 2,
        prestigeBonus: 14,
      },
    ],
  },
};

/**
 * Curved sea-lane waypoints (normalized 0..1 on maritime_chart.png) between adjacent ports.
 * Ordered East -> West; reversed automatically when sailing Eastward.
 */
export const SEA_LANES: Record<string, Array<{ nx: number; ny: number }>> = {
  'nanjing->malacca': [
    { nx: 0.875, ny: 0.165 },
    { nx: 0.855, ny: 0.305 },
    { nx: 0.805, ny: 0.445 },
    { nx: 0.742, ny: 0.545 },
  ],
  'malacca->calicut': [
    { nx: 0.742, ny: 0.545 },
    { nx: 0.655, ny: 0.495 },
    { nx: 0.545, ny: 0.545 },
    { nx: 0.458, ny: 0.375 },
  ],
  'calicut->hormuz': [
    { nx: 0.458, ny: 0.375 },
    { nx: 0.365, ny: 0.255 },
    { nx: 0.295, ny: 0.175 },
    { nx: 0.242, ny: 0.155 },
  ],
  'hormuz->malindi': [
    { nx: 0.242, ny: 0.155 },
    { nx: 0.295, ny: 0.245 },
    { nx: 0.235, ny: 0.435 },
    { nx: 0.115, ny: 0.565 },
  ],
};

export interface UpgradeConfig {
  id: UpgradeId;
  name: string;
  cost: number;
  shortBenefit: string;
  description: string;
}

export const UPGRADES: Record<UpgradeId, UpgradeConfig> = {
  compass: {
    id: 'compass',
    name: 'Magnetic Compass (Luopan)',
    cost: 120,
    shortBenefit: '-20% Water Use & Evade Raiders',
    description: 'Water-floated magnetized needles keep true bearings through overcast skies and narrow straits.',
  },
  starboard: {
    id: 'starboard',
    name: 'Star-Altitude Boards (Qianxingban)',
    cost: 140,
    shortBenefit: 'Wider Squall Safe-Zone & Fast Sight',
    description: 'Twelve ebony plates measure Polaris altitude over the horizon for precise open-ocean latitude.',
  },
  bulkheads: {
    id: 'bulkheads',
    name: 'Watertight Bulkheads',
    cost: 160,
    shortBenefit: '-50% Squall & Raider Hull Damage',
    description: 'Compartmentalized teak hulls keep treasure junks afloat even when tempest waves breach a chamber.',
  },
};

export const COURT_DEBATES: CourtDebateConfig[] = [
  {
    voyage: 1,
    year: 1405,
    ministerTitle: 'Minister of Revenue',
    quote: '“Quartermaster! Outfitting colossal treasure junks drains the silver vaults while the northern frontier garrisons clamor for grain. How do you justify this first grand voyage?”',
    baseSilverGrant: 240,
    silkBribeCost: 2,
    favorInvokeCost: 12,
    frontierConcedeSilverLoss: 60,
  },
  {
    voyage: 2,
    year: 1407,
    ministerTitle: 'Censor of the Northern Passes',
    quote: '“Our envoys returned from Calicut, yet border watchtowers still need masonry. Shall we trim the fleet’s silver stipend for frontier defense?”',
    baseSilverGrant: 260,
    silkBribeCost: 2,
    favorInvokeCost: 14,
    frontierConcedeSilverLoss: 70,
  },
  {
    voyage: 3,
    year: 1409,
    ministerTitle: 'Grand Secretary of Rites',
    quote: '“Sailing onward to the Gulf of Hormuz requires deeper water reserves and richer gifts. The Court of Rites questions whether distant kingdoms merit such expense.”',
    baseSilverGrant: 280,
    silkBribeCost: 3,
    favorInvokeCost: 15,
    frontierConcedeSilverLoss: 75,
  },
  {
    voyage: 4,
    year: 1413,
    ministerTitle: 'Minister of War',
    quote: '“Cavalry patrols along the northern steppe cost mountains of silver. Prove that the Persian Gulf route brings unmatched glory—or yield part of your budget!”',
    baseSilverGrant: 300,
    silkBribeCost: 3,
    favorInvokeCost: 16,
    frontierConcedeSilverLoss: 80,
  },
  {
    voyage: 5,
    year: 1417,
    ministerTitle: 'Chief Imperial Censor',
    quote: '“You propose reaching East Africa’s Malindi coast! Skeptics whisper that only an auspicious beast like the legendary giraffe could silence the court’s fiscal doubts.”',
    baseSilverGrant: 320,
    silkBribeCost: 3,
    favorInvokeCost: 16,
    frontierConcedeSilverLoss: 85,
  },
  {
    voyage: 6,
    year: 1421,
    ministerTitle: 'Minister of Public Works',
    quote: '“Moving the capital northward strains every granary and shipyard. Many officials demand we halt the voyages unless you appease the ministries.”',
    baseSilverGrant: 330,
    silkBribeCost: 4,
    favorInvokeCost: 18,
    frontierConcedeSilverLoss: 90,
  },
  {
    voyage: 7,
    year: 1431,
    ministerTitle: 'Senior Grand Councilor',
    quote: '“This seventh and final expedition will echo through the dynastic annals. Secure the treasury one last time and crown the Ming maritime legacy!”',
    baseSilverGrant: 360,
    silkBribeCost: 4,
    favorInvokeCost: 18,
    frontierConcedeSilverLoss: 95,
  },
];

export const SUPPLY_PRICES = {
  porcelain: 35,
  silk: 45,
  water: 20, // +25 fresh water
  hullRepair: 30, // +25 hull
};

export function getPortIndex(portId: PortId): number {
  return PORT_ORDER.indexOf(portId);
}

export function getLaneWaypoints(from: PortId, to: PortId): Array<{ nx: number; ny: number }> {
  const forwardKey = `${from}->${to}`;
  if (SEA_LANES[forwardKey]) {
    return SEA_LANES[forwardKey];
  }
  const reverseKey = `${to}->${from}`;
  if (SEA_LANES[reverseKey]) {
    return [...SEA_LANES[reverseKey]].reverse();
  }
  const a = PORTS[from];
  const b = PORTS[to];
  return [
    { nx: a.nx, ny: a.ny },
    { nx: (a.nx + b.nx) * 0.5, ny: (a.ny + b.ny) * 0.5 + 0.04 },
    { nx: b.nx, ny: b.ny },
  ];
}
