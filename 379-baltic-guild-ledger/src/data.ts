import { GoodMeta, GoodType, PortId, PortMeta, SeasonEvent } from './types';

export const GOODS: Record<GoodType, GoodMeta> = {
  timber: {
    id: 'timber',
    name: 'Baltic Timber',
    unit: 'lasts',
    baseValue: 45,
    sprite: 'assets/sprites/goods_timber.png',
    textureKey: 'goods_timber',
  },
  amber: {
    id: 'amber',
    name: 'Baltic Amber',
    unit: 'crates',
    baseValue: 65,
    sprite: 'assets/sprites/goods_amber.png',
    textureKey: 'goods_amber',
  },
  herring: {
    id: 'herring',
    name: 'Salted Herring',
    unit: 'barrels',
    baseValue: 40,
    sprite: 'assets/sprites/goods_herring.png',
    textureKey: 'goods_herring',
  },
  wool: {
    id: 'wool',
    name: 'Woven Wool',
    unit: 'bales',
    baseValue: 55,
    sprite: 'assets/sprites/goods_wool.png',
    textureKey: 'goods_wool',
  },
};

export const GOOD_ORDER: GoodType[] = ['timber', 'amber', 'herring', 'wool'];

export const PORTS: Record<PortId, PortMeta> = {
  bruges: {
    id: 'bruges',
    name: 'Bruges Kontor',
    region: 'Flanders · North Sea',
    preferredGoods: ['amber', 'wool'],
    basePayoutMult: 1.75,
    stormRisk: 0.38,
    pirateRisk: 0.28,
    mapX: 0.89,
    mapY: 0.72,
  },
  bergen: {
    id: 'bergen',
    name: 'Bergen Wharf',
    region: 'Norway · North Sea',
    preferredGoods: ['herring', 'timber'],
    basePayoutMult: 1.65,
    stormRisk: 0.44,
    pirateRisk: 0.22,
    mapX: 0.86,
    mapY: 0.22,
  },
  novgorod: {
    id: 'novgorod',
    name: 'Novgorod Yard',
    region: 'East Baltic',
    preferredGoods: ['wool', 'amber'],
    basePayoutMult: 1.7,
    stormRisk: 0.28,
    pirateRisk: 0.34,
    mapX: 0.91,
    mapY: 0.42,
  },
  london: {
    id: 'london',
    name: 'London Steelyard',
    region: 'Thames · North Sea',
    preferredGoods: ['timber', 'herring'],
    basePayoutMult: 1.85,
    stormRisk: 0.48,
    pirateRisk: 0.32,
    mapX: 0.84,
    mapY: 0.86,
  },
};

export const APPRENTICE_NAMES = [
  'Hans of Wismar',
  'Greta von Rostock',
  'Dietrich the Cooper',
  'Klara of Stralsund',
  'Matthias the Weaver',
  'Lukas of Danzig',
];

export const QUALITY_NOTES: Record<GoodType, { good: string[]; flawed: string[] }> = {
  timber: {
    good: [
      'Kiln-seasoned oak heartwood; straight grain and true Lübeck ell measure.',
      'Tight-ringed Baltic pine spars; clean adze work and dry bark-free cuts.',
    ],
    flawed: [
      'Green damp sapwood with hairline splits; beams warp under guild straightedge.',
      'Short-cut logs mixed with knotty softwood; fails Hanseatic mast standard.',
    ],
  },
  amber: {
    good: [
      'Clear honey-gold Baltic amber; warm static charge and uniform grading.',
      'Polished translucent nodules weighed cleanly on the guild balance.',
    ],
    flawed: [
      'Cloudy resin chunks with brittle surface cracks and uncleaned sea grit.',
      'Light underweight crate padded with dull pebble fragments.',
    ],
  },
  herring: {
    good: [
      'Tight oak staves, crisp Lüneburg salt brine, bright silver Scanian catch.',
      'Properly gutted and layered barrels bearing the fresh cooperage brand.',
    ],
    flawed: [
      'Weak brine seeping from loose barrel hoops; sour odor near the lid.',
      'Crowded undersized fish packed unevenly with coarse damp salt.',
    ],
  },
  wool: {
    good: [
      'Long-staple combed fleece, even weave, clean crimson guild cordage.',
      'Dry full-weight cloth bales dyed evenly with zero moth blemishes.',
    ],
    flawed: [
      'Matted short-staple wool with damp corners and frayed selvage edges.',
      'Uneven thread count and greasy unwashed fleece hidden inside the bale.',
    ],
  },
};

export const SEASON_EVENTS: SeasonEvent[] = [
  {
    title: 'Spring Thaw in Lübeck',
    description: 'Ice clears from the Trave estuary. Inspect apprentice goods and dispatch your first cogs.',
    isDevaluation: false,
    stormBonus: 0,
    payoutBonus: 0,
  },
  {
    title: 'Scanian Herring Fair',
    description: 'Brisk northern trade winds lift foreign demand across the Baltic and North Sea.',
    isDevaluation: false,
    stormBonus: 0.04,
    payoutBonus: 0.1,
  },
  {
    title: 'Silver Coin Devaluation!',
    description: 'Debased foreign coinage triggers a bullion shortage! Gold Bullion voyages cost +35% more—use Bills of Exchange and Guild Credit.',
    isDevaluation: true,
    stormBonus: 0.06,
    payoutBonus: 0.05,
  },
  {
    title: 'Autumn North Sea Gales',
    description: 'Fierce squalls sweep the Kattegat and North Sea. Uninsured single-cog cargoes face grave peril!',
    isDevaluation: false,
    stormBonus: 0.16,
    payoutBonus: 0.12,
  },
  {
    title: 'Hanseatic Diet Charter',
    description: 'Lübeck aldermen reward respected guilds with lower underwriting fees and rich Kontor contracts.',
    isDevaluation: false,
    stormBonus: 0.05,
    payoutBonus: 0.15,
  },
  {
    title: 'Royal Mint Shortage (Devaluation!)',
    description: 'Silver bullion hoarding freezes coin markets! Rely on paper Bills of Exchange and manage your red-ink credit line carefully.',
    isDevaluation: true,
    stormBonus: 0.1,
    payoutBonus: 0.12,
  },
  {
    title: 'Winter Storm Front',
    description: 'Heavy North Sea swells and bold sea rovers test every merchant house. Pool ships and insure cargo!',
    isDevaluation: false,
    stormBonus: 0.18,
    payoutBonus: 0.18,
  },
  {
    title: 'Grand Hansa Reckoning',
    description: 'Final trading season! Settle your bills of exchange, clear debts, and secure Hanseatic Kontor Master standing.',
    isDevaluation: false,
    stormBonus: 0.1,
    payoutBonus: 0.2,
  },
];
