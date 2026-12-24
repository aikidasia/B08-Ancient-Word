import type { ManuscriptDef, NodeId, RouteId, TaxLevel } from './types';

export interface MapNodeConfig {
  id: NodeId;
  name: string;
  subtitle: string;
  /** Normalized coordinates on the 2048x1024 sahara_map.png */
  nx: number;
  ny: number;
  spriteKey: string;
  /** Normalized origin matching opaque body center */
  originX: number;
  originY: number;
  /** Scale relative to 2048px reference map width */
  baseScale: number;
  accentColor: string;
}

export const MAP_REF_WIDTH = 2048;
export const MAP_REF_HEIGHT = 1024;

export const MAP_NODES: Record<NodeId, MapNodeConfig> = {
  taghaza: {
    id: 'taghaza',
    name: 'Taghaza',
    subtitle: 'Salt Mines',
    nx: 0.24,
    ny: 0.25,
    spriteKey: 'node_taghaza',
    originX: 0.5,
    originY: 0.57,
    baseScale: 0.85,
    accentColor: '#e8eff7',
  },
  timbuktu: {
    id: 'timbuktu',
    name: 'Timbuktu',
    subtitle: 'Sankore & Treasury',
    nx: 0.48,
    ny: 0.53,
    spriteKey: 'node_timbuktu',
    originX: 0.5,
    originY: 0.71,
    baseScale: 0.68,
    accentColor: '#f8d46b',
  },
  goldfields: {
    id: 'goldfields',
    name: 'Southern Goldfields',
    subtitle: 'Silent Barter',
    nx: 0.34,
    ny: 0.82,
    spriteKey: 'node_goldfields',
    originX: 0.5,
    originY: 0.65,
    baseScale: 0.86,
    accentColor: '#ffcb47',
  },
  cairo: {
    id: 'cairo',
    name: 'Cairo & Mediterranean',
    subtitle: 'Foreign Gold Market',
    nx: 0.80,
    ny: 0.26,
    spriteKey: 'node_cairo',
    originX: 0.5,
    originY: 0.72,
    baseScale: 0.64,
    accentColor: '#6ad1c8',
  },
};

export interface RouteDef {
  id: RouteId;
  from: NodeId;
  to: NodeId;
  /** Quadratic Bezier control point in normalized map coordinates */
  cx: number;
  cy: number;
  label: string;
}

export const ROUTES: Record<RouteId, RouteDef> = {
  north: {
    id: 'north',
    from: 'timbuktu',
    to: 'taghaza',
    cx: 0.31,
    cy: 0.42,
    label: 'Taghaza Salt Road',
  },
  south: {
    id: 'south',
    from: 'timbuktu',
    to: 'goldfields',
    cx: 0.46,
    cy: 0.72,
    label: 'Niger Goldfields Trail',
  },
  east: {
    id: 'east',
    from: 'timbuktu',
    to: 'cairo',
    cx: 0.65,
    cy: 0.35,
    label: 'Cairo Caravan Highway',
  },
};

export interface TaxConfig {
  label: string;
  ratePct: number;
  transitSpawnSec: number;
  goldPerTransit: number;
  prestigePerMin: number;
}

export const TAX_CONFIG: Record<TaxLevel, TaxConfig> = {
  low: {
    label: 'Low (5%)',
    ratePct: 5,
    transitSpawnSec: 6.5,
    goldPerTransit: 14,
    prestigePerMin: 2.4,
  },
  fair: {
    label: 'Fair (12%)',
    ratePct: 12,
    transitSpawnSec: 8.5,
    goldPerTransit: 26,
    prestigePerMin: 1.4,
  },
  high: {
    label: 'High (24%)',
    ratePct: 24,
    transitSpawnSec: 13.5,
    goldPerTransit: 40,
    prestigePerMin: -3.2,
  },
};

export const MANUSCRIPTS: ManuscriptDef[] = [
  {
    id: 'route_atlas',
    title: 'Saharan Caravan Atlas',
    cost: 120,
    prestigeGain: 14,
    bonusText: 'Caravans travel +22% faster across all desert roads.',
    effectKey: 'caravan_speed',
  },
  {
    id: 'weather_almanac',
    title: 'Harmattan & Dune Almanac',
    cost: 150,
    prestigeGain: 15,
    bonusText: 'Sandstorm cargo losses reduced by 55%.',
    effectKey: 'storm_shield',
  },
  {
    id: 'silent_barter_codex',
    title: 'Codex of Silent Barter',
    cost: 185,
    prestigeGain: 16,
    bonusText: 'Southern Goldfields yield +25% more gold per salt barter.',
    effectKey: 'barter_yield',
  },
  {
    id: 'treatise_coinage',
    title: 'Treatise on Cairo Coinage',
    cost: 220,
    prestigeGain: 18,
    bonusText: 'Cairo gold market recovers from inflation +65% faster.',
    effectKey: 'inflation_recovery',
  },
  {
    id: 'tarikh_chronicle',
    title: 'Grand Chronicle of Timbuktu',
    cost: 270,
    prestigeGain: 22,
    bonusText: 'Transit caravan taxes yield +30% extra dinars & +prestige.',
    effectKey: 'tax_harmony',
  },
];

export const ECONOMY = {
  startTreasury: 185,
  startSalt: 24,
  startGold: 14,
  startPrestige: 20,
  startCairoValue: 100,

  saltRunCost: 15,
  saltRunYield: 20,

  barterSaltCost: 14,
  barterGoldYield: 18,

  cairoGoldAmount: 14,
  cairoBasePricePerGold: 14,
  cairoInflationDropPerShipment: 18,
  cairoInflationThreshold: 65,
  cairoMinValue: 22,
  cairoMaxValue: 115,
  cairoBaseRecoveryPerSec: 2.3,

  endowCost: 130,
  endowPrestigeGain: 9,

  maxActivePlayerCaravans: 6,
  /** Gentle royal city upkeep per second so player must keep trade moving */
  cityUpkeepPerSec: 1.35,
  /** Seconds per historical year */
  secPerYear: 18,
  /** Time after which Mansa Musa's 1324 pilgrimage launches */
  pilgrimageTriggerSec: 36,
};
