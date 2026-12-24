import { GoodDef, GoodId, LaneDirection, PartnerDef, SeasonType, TradePartnerId } from './types';

export const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

export const MONTH_DURATION_SEC = 10.5;

export function getSeasonForMonth(monthIndex: number): SeasonType {
  // Apr(3)..Sep(8) => Southwest Monsoon (blows NE)
  if (monthIndex >= 3 && monthIndex <= 8) return 'sw_monsoon';
  // Nov(10), Dec(11), Jan(0), Feb(1) => Northeast Monsoon (blows SW)
  if (monthIndex === 10 || monthIndex === 11 || monthIndex === 0 || monthIndex === 1) {
    return 'ne_monsoon';
  }
  // Mar(2), Oct(9) => Doldrums / shifting winds
  return 'doldrums';
}

export function getSeasonMeta(season: SeasonType): {
  label: string;
  shortArrow: string;
  badgeClass: 'sw' | 'ne' | 'doldrums';
  hint: string;
  windAngleRad: number; // direction wind blows TOWARD in screen coords (x right, y down)
} {
  switch (season) {
    case 'sw_monsoon':
      return {
        label: 'SW Monsoon ↗',
        shortArrow: '↗',
        badgeClass: 'sw',
        hint: 'Winds blow NE — Sail to Arabia, India & China; arrivals from Sofala',
        windAngleRad: -Math.PI / 4, // up-right (NE)
      };
    case 'ne_monsoon':
      return {
        label: 'NE Monsoon ↙',
        shortArrow: '↙',
        badgeClass: 'ne',
        hint: 'Winds blow SW — Arrivals from Arabia, India & China; sail to Sofala',
        windAngleRad: (3 * Math.PI) / 4, // down-left (SW)
      };
    case 'doldrums':
      return {
        label: 'Doldrums ⟳',
        shortArrow: '⟳',
        badgeClass: 'doldrums',
        hint: 'Shifting calm winds — Stockpile goods & hold departures until monsoon returns',
        windAngleRad: 0,
      };
  }
}

/**
 * Evaluate wind favorability for a ship moving along a sea lane.
 * - Arriving from NE (Arabia/India/China) sails SW => favorable in NE Monsoon (wind blows SW).
 * - Departing to NE (Arabia/India/China) sails NE => favorable in SW Monsoon (wind blows NE).
 * - Arriving from SW (Sofala) sails NE => favorable in SW Monsoon (wind blows NE).
 * - Departing to SW (Sofala) sails SW => favorable in NE Monsoon (wind blows SW).
 */
export function evaluateWind(
  season: SeasonType,
  lane: LaneDirection,
  direction: 'arrive' | 'depart'
): 'favorable' | 'doldrums' | 'opposing' {
  if (season === 'doldrums') return 'doldrums';
  const sailingToward: LaneDirection =
    direction === 'depart' ? lane : lane === 'ne' ? 'sw' : 'ne';
  const windBlowsToward: LaneDirection = season === 'sw_monsoon' ? 'ne' : 'sw';
  return sailingToward === windBlowsToward ? 'favorable' : 'opposing';
}

export const GOODS: Record<GoodId, GoodDef> = {
  ivory: {
    id: 'ivory',
    name: 'Ivory',
    icon: '🐘',
    baseValue: 48,
    perishableRate: 0,
    origin: 'south',
  },
  gold: {
    id: 'gold',
    name: 'Gold',
    icon: '🪙',
    baseValue: 64,
    perishableRate: 0,
    origin: 'south',
  },
  spices: {
    id: 'spices',
    name: 'Spices',
    icon: '🌶️',
    baseValue: 56,
    perishableRate: 24, // spoils in ~4 months!
    origin: 'north',
  },
  textiles: {
    id: 'textiles',
    name: 'Textiles',
    icon: '🧵',
    baseValue: 44,
    perishableRate: 14, // damp-sensitive (~7 months)
    origin: 'north',
  },
  porcelain: {
    id: 'porcelain',
    name: 'Porcelain',
    icon: '🏺',
    baseValue: 60,
    perishableRate: 0,
    origin: 'north',
  },
};

export const GOOD_ORDER: GoodId[] = ['ivory', 'gold', 'spices', 'textiles', 'porcelain'];

export const PARTNERS: Record<TradePartnerId, PartnerDef> = {
  arabia: {
    id: 'arabia',
    name: 'Oman & Aden',
    regionLabel: 'Arabian Sea (NE)',
    lane: 'ne',
    dhowTexture: 'dhow_arabian',
    brings: ['textiles', 'spices'],
    wants: ['ivory', 'gold'],
    sailAccent: 0xe68a2e,
  },
  india: {
    id: 'india',
    name: 'Calicut & Gujarat',
    regionLabel: 'Malabar Coast (NE)',
    lane: 'ne',
    dhowTexture: 'dhow_eastern',
    brings: ['spices', 'textiles'],
    wants: ['gold', 'ivory'],
    sailAccent: 0x3b6cb7,
  },
  china: {
    id: 'china',
    name: 'Quanzhou Merchants',
    regionLabel: 'Eastern Sea (NE)',
    lane: 'ne',
    dhowTexture: 'dhow_eastern',
    brings: ['porcelain', 'spices'],
    wants: ['ivory', 'gold'],
    sailAccent: 0x2a548d,
  },
  sofala: {
    id: 'sofala',
    name: 'Sofala & Mombasa',
    regionLabel: 'Swahili South (SW)',
    lane: 'sw',
    dhowTexture: 'dhow_merchant',
    brings: ['ivory', 'gold'],
    wants: ['textiles', 'porcelain', 'spices'],
    sailAccent: 0xf4e3be,
  },
};

export const WAREHOUSE_UPGRADES = [
  { level: 1, capacity: 12, cost: 0 },
  { level: 2, capacity: 20, cost: 140 },
  { level: 3, capacity: 30, cost: 240 },
  { level: 4, capacity: 44, cost: 380 },
];

export const SHIP_NAMES: Record<TradePartnerId, string[]> = {
  arabia: ['Al-Bahr Star', 'Muscat Dawn', 'Saffron Crescent', 'Aden Breeze'],
  india: ['Malabar Pearl', 'Clove Runner', 'Gujarat Sun', 'Monsoon Crown'],
  china: ['Celadon Wave', 'Jade Horizon', 'Eastern Lantern', 'Porcelain Wing'],
  sofala: ['Kilwa Pride', 'Zambezi Gold', 'Coral Horizon', 'Swahili Swift'],
};

export const CAPTAIN_NAMES = [
  'Capt. Rashid', 'Capt. Halima', 'Capt. Tariq', 'Capt. Devraj',
  'Capt. Juma', 'Capt. Lin Wei', 'Capt. Amina', 'Capt. Suleiman',
];

export const BERTH_LAYOUT = [
  { pierX: 356, pierY: 205, dockX: 468, dockY: 205, label: 'Berth I' },
  { pierX: 356, pierY: 325, dockX: 468, dockY: 325, label: 'Berth II' },
  { pierX: 356, pierY: 445, dockX: 468, dockY: 445, label: 'Berth III' },
  { pierX: 356, pierY: 565, dockX: 468, dockY: 565, label: 'Berth IV' },
] as const;

export const FORT_POS = { x: 148, y: 245 };
export const WAREHOUSE_POS = { x: 158, y: 478 };
export const WORLD_W = 1280;
export const WORLD_H = 720;
