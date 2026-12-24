import { EraId, InvestmentDef, InvestmentKey, ProvinceConfig, ProvinceId, RoadEdge, Season } from '../types';

export const SEASONS: Season[] = ['Spring', 'Monsoon', 'Harvest', 'Winter'];

export const ERA_INFO: Record<EraId, { title: string; subtitle: string; unlockText: string }> = {
  1: {
    title: 'Era I · Post-Kalinga Pivot',
    subtitle: 'Healing the Realm after Conquest',
    unlockText: 'Carve 3 Pillar Edicts & reach 62% Avg Stability for Era II',
  },
  2: {
    title: 'Era II · Dhamma & Welfare',
    subtitle: 'Shaded Roads & Tolerance Decrees',
    unlockText: 'Reach 68% Avg Stability & 4 Edicts to unlock Gupta Academies',
  },
  3: {
    title: 'Era III · Gupta Renaissance',
    subtitle: 'Astronomy & Zero-Math Golden Age',
    unlockText: 'Build 3 Gupta Academies & hold all 5 provinces at 75%+ Stability',
  },
};

export const VICTORY_MIN_STABILITY = 75;
export const VICTORY_ACADEMIES_REQUIRED = 3;
export const MONSOON_GAMBLE_COST = 35;

export const PROVINCES: ProvinceConfig[] = [
  {
    id: 'magadha',
    name: 'Magadha (Pataliputra)',
    shortName: 'Magadha',
    region: 'Imperial Heartland',
    lore: 'Emperor Ashoka’s river-girt capital on the Ganges, anchor of the Grand Trunk Road and Mauryan treasury.',
    nx: 0.65,
    ny: 0.36,
    baseTribute: 24,
    initialStability: 72,
    baseDecay: 3,
    initialLevels: { roads: 1, clinics: 0, edicts: 0, academy: 0 },
  },
  {
    id: 'kalinga',
    name: 'Kalinga',
    shortName: 'Kalinga',
    region: 'Eastern Coast',
    lore: 'Deeply scarred by the recent Kalinga campaign. Urgent clinics and sandstone Pillar Edicts are needed to restore trust.',
    nx: 0.67,
    ny: 0.66,
    baseTribute: 16,
    initialStability: 26,
    baseDecay: 6,
    initialLevels: { roads: 0, clinics: 0, edicts: 0, academy: 0 },
  },
  {
    id: 'taxila',
    name: 'Taxila',
    shortName: 'Taxila',
    region: 'Northwestern Frontier',
    lore: 'Famed gateway of learning and caravan trade at the western terminus of the Grand Trunk Road.',
    nx: 0.28,
    ny: 0.25,
    baseTribute: 20,
    initialStability: 58,
    baseDecay: 4,
    initialLevels: { roads: 1, clinics: 0, edicts: 0, academy: 0 },
  },
  {
    id: 'ujjain',
    name: 'Ujjain',
    shortName: 'Ujjain',
    region: 'Western Crossroads',
    lore: 'Prosperous trade crossroads of Malwa and future meridian of Gupta astronomy and zero-math scholarship.',
    nx: 0.37,
    ny: 0.55,
    baseTribute: 20,
    initialStability: 60,
    baseDecay: 4,
    initialLevels: { roads: 0, clinics: 0, edicts: 0, academy: 0 },
  },
  {
    id: 'suvarnagiri',
    name: 'Suvarnagiri',
    shortName: 'Suvarnagiri',
    region: 'Southern Deccan',
    lore: 'Distant gold-bearing southern viceroyalty. Relies on multilingual Pillar Edicts and steady highways to stay united.',
    nx: 0.45,
    ny: 0.80,
    baseTribute: 18,
    initialStability: 46,
    baseDecay: 5,
    initialLevels: { roads: 0, clinics: 0, edicts: 0, academy: 0 },
  },
];

export const PROVINCE_BY_ID: Record<ProvinceId, ProvinceConfig> = PROVINCES.reduce(
  (acc, p) => {
    acc[p.id] = p;
    return acc;
  },
  {} as Record<ProvinceId, ProvinceConfig>,
);

export const ROAD_EDGES: RoadEdge[] = [
  { from: 'taxila', to: 'magadha', cx: 0.47, cy: 0.28, isGrandTrunk: true },
  { from: 'taxila', to: 'ujjain', cx: 0.31, cy: 0.40, isGrandTrunk: true },
  { from: 'ujjain', to: 'magadha', cx: 0.51, cy: 0.46, isGrandTrunk: true },
  { from: 'magadha', to: 'kalinga', cx: 0.69, cy: 0.51, isGrandTrunk: true },
  { from: 'ujjain', to: 'suvarnagiri', cx: 0.39, cy: 0.69, isGrandTrunk: false },
  { from: 'kalinga', to: 'suvarnagiri', cx: 0.57, cy: 0.76, isGrandTrunk: false },
];

export const INVESTMENTS: Record<InvestmentKey, InvestmentDef> = {
  roads: {
    key: 'roads',
    name: 'Shaded Trade Roads & Wells',
    shortName: 'Roads & Wells',
    maxLevel: 3,
    costs: [30, 45, 65],
    tributeBonus: [14, 24, 36],
    stabilityInstant: [4, 5, 6],
    effectSummary: '+Tribute/season · +Monsoon Odds',
    description: 'Plant banyan shade trees, rest houses, and stepwells along the Grand Trunk Road to attract voluntary caravan trade.',
    actionVerb: 'Build',
  },
  clinics: {
    key: 'clinics',
    name: 'Veterinary & Human Clinics',
    shortName: 'Healing Clinics',
    maxLevel: 3,
    costs: [35, 50, 65],
    tributeBonus: [4, 8, 12],
    stabilityInstant: [16, 18, 20],
    effectSummary: '+Stability · Halts Unrest & Flood Loss',
    description: 'Establish herbal hospitals for travelers and livestock, stabilizing provinces and shielding harvests from harsh monsoons.',
    actionVerb: 'Build',
  },
  edicts: {
    key: 'edicts',
    name: 'Multilingual Pillar Edicts',
    shortName: 'Pillar Edicts',
    maxLevel: 3,
    costs: [40, 55, 75],
    tributeBonus: [6, 12, 18],
    stabilityInstant: [14, 15, 16],
    effectSummary: '+14% Local · +6% All Other Provinces',
    description: 'Carve sandstone Ashokan pillars in Brahmi, Kharosthi, Greek & Aramaic proclaiming religious tolerance (Dhamma) and peace.',
    actionVerb: 'Carve',
  },
  academy: {
    key: 'academy',
    name: 'Gupta Astronomy & Zero-Math Academy',
    shortName: 'Gupta Academy',
    maxLevel: 2,
    costs: [75, 105],
    tributeBonus: [32, 50],
    stabilityInstant: [10, 12],
    effectSummary: '+32–50 Tribute · Golden Age Goal',
    description: 'Found a luminous observatory advancing the numeral Zero (0), decimal arithmetic, and planetary astronomy.',
    actionVerb: 'Found',
  },
};

export const INVESTMENT_ORDER: InvestmentKey[] = ['roads', 'clinics', 'edicts', 'academy'];

export const HISTORICAL_DISPATCHES: string[] = [
  'Travelers rest beneath newly planted banyan groves along the Grand Trunk Road.',
  'Caravans from Taxila bring lapis and parchment to Pataliputra’s river markets.',
  'Veterinary physicians tend draft oxen free of charge at provincial clinics.',
  'Merchants praise the carved sandstone Pillar Edicts honoring all faiths in peace.',
  'Pilgrims and artisans journey safely between Ujjain and Suvarnagiri.',
  'Gupta astronomers chart lunar eclipses and formalize the decimal numeral Zero (0).',
];
