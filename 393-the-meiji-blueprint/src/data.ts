import type {
  BuildType,
  GameEvent,
  MissionConfig,
  MissionId,
  PrefectureConfig,
  PrefectureId,
  RailLink,
  SamuraiPolicyId,
  TaxLevel,
} from './types';

export const START_YEAR = 1868;
export const END_YEAR = 1912;
export const YEARS_PER_TURN = 2;

export const PREFECTURES: PrefectureConfig[] = [
  {
    id: 'nagasaki',
    name: 'Nagasaki',
    region: 'Kyushu',
    nx: 0.168,
    ny: 0.625,
    traitTitle: 'Treaty Port & Drydocks',
    traitDesc: '-20% Shipyard cost, +25% maritime export revenue.',
    industryKind: 'shipyard',
    railCostMult: 1.0,
    schoolCostMult: 1.0,
    industryCostMult: 0.8,
    exportMult: 1.25,
    unrestPressure: 1.5,
  },
  {
    id: 'kansai',
    name: 'Osaka–Kyoto',
    region: 'Kansai',
    nx: 0.405,
    ny: 0.655,
    traitTitle: 'Merchant & Silk Heartland',
    traitDesc: '+20% textile export revenue, strong banking heritage.',
    industryKind: 'mill',
    railCostMult: 0.95,
    schoolCostMult: 0.95,
    industryCostMult: 0.95,
    exportMult: 1.2,
    unrestPressure: 0.6,
  },
  {
    id: 'nagoya',
    name: 'Nagoya',
    region: 'Chubu',
    nx: 0.492,
    ny: 0.695,
    traitTitle: 'Central Rail & Silk Nexus',
    traitDesc: '-15% Rail cost; bridges Kanto and Kansai trade.',
    industryKind: 'mill',
    railCostMult: 0.85,
    schoolCostMult: 1.0,
    industryCostMult: 1.0,
    exportMult: 1.1,
    unrestPressure: 0.5,
  },
  {
    id: 'tokyo',
    name: 'Tokyo–Yokohama',
    region: 'Kanto',
    nx: 0.585,
    ny: 0.680,
    traitTitle: 'Imperial Capital',
    traitDesc: 'Cabinet seat; starts with Japan’s first rail & school.',
    industryKind: 'shipyard',
    railCostMult: 0.9,
    schoolCostMult: 0.9,
    industryCostMult: 1.0,
    exportMult: 1.15,
    unrestPressure: 0.4,
  },
  {
    id: 'sendai',
    name: 'Sendai',
    region: 'Tohoku',
    nx: 0.672,
    ny: 0.505,
    traitTitle: 'Northern Samurai Domain',
    traitDesc: 'Higher samurai unrest unless calmed by schools & reform.',
    industryKind: 'mill',
    railCostMult: 1.05,
    schoolCostMult: 0.9,
    industryCostMult: 1.0,
    exportMult: 1.0,
    unrestPressure: 2.0,
  },
  {
    id: 'sapporo',
    name: 'Sapporo',
    region: 'Hokkaido',
    nx: 0.775,
    ny: 0.275,
    traitTitle: 'Northern Development Frontier',
    traitDesc: 'Frontier coal & rail hub; +20% export once linked by rail.',
    industryKind: 'shipyard',
    railCostMult: 1.1,
    schoolCostMult: 1.0,
    industryCostMult: 0.9,
    exportMult: 1.2,
    unrestPressure: 0.3,
  },
];

export const PREFECTURE_MAP: Record<PrefectureId, PrefectureConfig> =
  PREFECTURES.reduce((acc, p) => {
    acc[p.id] = p;
    return acc;
  }, {} as Record<PrefectureId, PrefectureConfig>);

export const RAIL_LINKS: RailLink[] = [
  { from: 'nagasaki', to: 'kansai', name: 'Western Sea & Sanyo Line' },
  { from: 'kansai', to: 'nagoya', name: 'Tokaido West Line' },
  { from: 'nagoya', to: 'tokyo', name: 'Tokaido Trunk Line' },
  { from: 'tokyo', to: 'sendai', name: 'Tohoku Main Line' },
  { from: 'sendai', to: 'sapporo', name: 'Tsugaru Ferry & Rail' },
];

export const BUILD_BASE_COSTS: Record<BuildType, [number, number, number]> = {
  rail: [190, 270, 360],
  school: [160, 230, 310],
  industry: [200, 280, 380],
};

export const BUILD_META: Record<
  BuildType,
  {
    name: string;
    icon: string;
    levels: [string, string, string];
    desc: string;
  }
> = {
  rail: {
    name: 'Rail & Telegraph',
    icon: 'assets/sprites/icon_rail.png',
    levels: ['Telegraph & Track', 'Double Trunk Line', 'Express Network'],
    desc: 'Connects adjacent hubs, boosts tax efficiency & trade exports.',
  },
  school: {
    name: 'Public Schools',
    icon: 'assets/sprites/icon_school.png',
    levels: ['Primary Academies', 'Normal Colleges', 'Imperial Institute'],
    desc: 'Raises literacy, unlocks Constitutional Reform, calms unrest.',
  },
  industry: {
    name: 'Silk Mill / Shipyard',
    icon: 'assets/sprites/icon_industry.png',
    levels: ['Steam Workshop', 'Export Complex', 'Heavy Industrial Hub'],
    desc: 'Generates foreign export Yen and expands safe debt capacity.',
  },
};

export const TAX_CONFIG: Record<
  TaxLevel,
  { label: string; mult: number; stabilityDelta: number; hint: string }
> = {
  low: {
    label: 'Low (2%)',
    mult: 0.78,
    stabilityDelta: 3,
    hint: 'Eases rural & samurai burden (+3 Stability/turn)',
  },
  balanced: {
    label: 'Balanced (3%)',
    mult: 1.0,
    stabilityDelta: 0,
    hint: 'Standard Meiji Land Tax Reform (0 Stability)',
  },
  heavy: {
    label: 'Heavy (4.5%)',
    mult: 1.28,
    stabilityDelta: -6,
    hint: 'High revenue but sparks unrest (-6 Stability/turn)',
  },
};

export const SAMURAI_POLICIES: Record<
  SamuraiPolicyId,
  {
    name: string;
    upkeep: number;
    stabilityBonus: number;
    integrationRate: number;
    desc: string;
  }
> = {
  pensions: {
    name: 'Pension Stipends',
    upkeep: 65,
    stabilityBonus: 4,
    integrationRate: 5,
    desc: 'Converts hereditary rice stipends into government bonds.',
  },
  police: {
    name: 'Modern Police Corps',
    upkeep: 55,
    stabilityBonus: 3,
    integrationRate: 6,
    desc: 'Recruits former samurai as salaried municipal officers.',
  },
  vocational: {
    name: 'Vocational Retraining',
    upkeep: 70,
    stabilityBonus: 2,
    integrationRate: 9,
    desc: 'Trains samurai in banking, engineering, and civil administration.',
  },
};

export const MISSIONS: MissionConfig[] = [
  {
    id: 'iwakura',
    name: 'Iwakura Study Mission',
    subtitle: 'US & Europe Diplomatic Tour',
    cost: 220,
    turns: 2,
    description:
      'Dispatch senior statesmen abroad to study schools, law, and treaty revision.',
    effectText: '-20% School costs, +10 Sovereignty, +8 Education.',
  },
  {
    id: 'british_shipyards',
    name: 'British Shipyard & Rail Team',
    subtitle: 'Glasgow & London Engineers',
    cost: 260,
    turns: 2,
    description:
      'Send industrial engineers to British shipyards and rail workshops.',
    effectText: '-25% Rail & Industry costs, +15% export revenue, +8 Sovereignty.',
  },
  {
    id: 'prussian_banking',
    name: 'Central Banking Reform',
    subtitle: 'Bank of Japan & Fiscal Audit',
    cost: 240,
    turns: 2,
    description:
      'Establish a central yen bank to stabilize credit and reduce foreign loan risk.',
    effectText: 'Loan interest drops 8%→5%, +¥350 debt capacity, +8 Sovereignty.',
  },
  {
    id: 'constitution',
    name: 'Enact Meiji Constitution',
    subtitle: 'Imperial Diet & Rule of Law',
    cost: 300,
    turns: 1,
    description:
      'Promulgate a modern constitution to end unequal treaties and secure sovereignty.',
    effectText: '+20 Sovereignty, +10 Stability. Required for early Victory.',
    requiresEducation: 50,
    requiresStability: 50,
    requiresMission: 'iwakura',
  },
];

export const MISSION_MAP: Record<MissionId, MissionConfig> = MISSIONS.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<MissionId, MissionConfig>
);

export const HISTORICAL_EVENTS: GameEvent[] = [
  {
    id: 'treaty_port_tariff',
    title: 'Treaty Port Tariff Pressure',
    description:
      'Foreign consuls in Yokohama demand lower import duties on textiles, threatening domestic silk workshops unless the Cabinet responds.',
    minYear: 1872,
    maxYear: 1882,
    choices: [
      {
        label: 'Subsidize Domestic Silk Reels (-¥120)',
        effectHint: '-¥120 Treasury, +6 Sovereignty, +5 Industry',
        apply: (s) => {
          s.treasury = Math.max(0, s.treasury - 120);
          s.sovereignty = Math.min(100, s.sovereignty + 6);
          s.industry = Math.min(100, s.industry + 5);
          return 'Domestic silk mills expanded with Cabinet backing.';
        },
      },
      {
        label: 'Accept Temporary Concession (+¥140)',
        effectHint: '+¥140 Treasury, -5 Sovereignty',
        apply: (s) => {
          s.treasury += 140;
          s.sovereignty = Math.max(0, s.sovereignty - 5);
          return 'Trade revenue rose, though treaty revision is delayed.';
        },
      },
    ],
  },
  {
    id: 'samurai_discontent',
    title: 'Samurai Stipend Protest in Kyushu',
    description:
      'Displaced retainers in western domains protest the abolition of hereditary sword privileges and rice stipends.',
    minYear: 1874,
    maxYear: 1886,
    condition: (s) => s.samuraiIntegrated < 65,
    choices: [
      {
        label: 'Issue Emergency Transition Bonds (-¥140)',
        effectHint: '-¥140 Treasury, +10 Stability, +8% Samurai Integration',
        apply: (s) => {
          s.treasury = Math.max(0, s.treasury - 140);
          s.stability = Math.min(100, s.stability + 10);
          s.samuraiIntegrated = Math.min(100, s.samuraiIntegrated + 8);
          return 'Retainers accepted salaried posts and bond stipends.';
        },
      },
      {
        label: 'Deploy Modern Garrison',
        effectHint: '-9 Stability, +4 Sovereignty',
        apply: (s) => {
          s.stability = Math.max(0, s.stability - 9);
          s.sovereignty = Math.min(100, s.sovereignty + 4);
          return 'Order was restored, but resentment lingers in the domains.';
        },
      },
    ],
  },
  {
    id: 'european_silk_boom',
    title: 'European Raw Silk Boom',
    description:
      'Blight in European silkworm farms spikes demand in Lyon and London for high-grade Japanese reeled silk.',
    minYear: 1878,
    maxYear: 1898,
    choices: [
      {
        label: 'Export Surplus for Hard Currency',
        effectHint: '+¥240 Treasury, +4 Sovereignty',
        apply: (s) => {
          s.treasury += 240;
          s.sovereignty = Math.min(100, s.sovereignty + 4);
          return 'Silk exports poured ¥240 of gold-backed currency into the Treasury!';
        },
      },
      {
        label: 'Reinvest Profits into Debt Reduction',
        effectHint: '-¥220 Foreign Debt (or +¥160 if debt-free)',
        apply: (s) => {
          if (s.debt > 0) {
            const paid = Math.min(s.debt, 220);
            s.debt -= paid;
            return `Silk profits retired ¥${paid} of foreign debt.`;
          }
          s.treasury += 160;
          return 'Debt-free surplus added ¥160 to the Treasury.';
        },
      },
    ],
  },
  {
    id: 'foreign_advisors_offer',
    title: 'Foreign Technical Advisors (Oyatoi Gaikokujin)',
    description:
      'A cohort of British rail engineers and American educators offers to train Japanese apprentices on fixed 3-year contracts.',
    minYear: 1876,
    maxYear: 1894,
    choices: [
      {
        label: 'Hire Advisors to Train Local Engineers (-¥150)',
        effectHint: '-¥150 Treasury, +8 Education, +6 Industry, +4 Sovereignty',
        apply: (s) => {
          s.treasury = Math.max(0, s.treasury - 150);
          s.education = Math.min(100, s.education + 8);
          s.industry = Math.min(100, s.industry + 6);
          s.sovereignty = Math.min(100, s.sovereignty + 4);
          return 'Japanese apprentices rapidly mastered rail and steam engineering.';
        },
      },
      {
        label: 'Rely on Domestic Graduates Only',
        effectHint: '+4 Stability, +¥60 saved',
        apply: (s) => {
          s.stability = Math.min(100, s.stability + 4);
          s.treasury += 60;
          return 'Domestic pride rose, keeping Treasury reserves intact.';
        },
      },
    ],
  },
  {
    id: 'telegraph_expansion',
    title: 'Archipelago Telegraph Charter',
    description:
      'Merchants in Osaka and Tokyo petition to open public telegraph lines alongside the railway right-of-way.',
    minYear: 1882,
    maxYear: 1902,
    choices: [
      {
        label: 'Charter Public Telegraph Network (-¥100)',
        effectHint: '-¥100 Treasury, +6 Sovereignty, +5 Stability',
        apply: (s) => {
          s.treasury = Math.max(0, s.treasury - 100);
          s.sovereignty = Math.min(100, s.sovereignty + 6);
          s.stability = Math.min(100, s.stability + 5);
          return 'Instant dispatches now link ports, banks, and prefectural offices.';
        },
      },
      {
        label: 'Reserve Lines for Cabinet Only',
        effectHint: '+¥80 Treasury',
        apply: (s) => {
          s.treasury += 80;
          return 'State telegraph maintenance costs stayed low.';
        },
      },
    ],
  },
  {
    id: 'constitutional_petition',
    title: 'Freedom & People’s Rights Petition',
    description:
      'Educated citizens and former samurai submit a nationwide petition calling for a representative Diet and constitutional law.',
    minYear: 1886,
    maxYear: 1906,
    condition: (s) => !s.completedMissions.includes('constitution'),
    choices: [
      {
        label: 'Promise Constitutional Assembly',
        effectHint: '+8 Stability, +5 Sovereignty',
        apply: (s) => {
          s.stability = Math.min(100, s.stability + 8);
          s.sovereignty = Math.min(100, s.sovereignty + 5);
          return 'Public confidence surged in anticipation of the Meiji Constitution.';
        },
      },
      {
        label: 'Delay Assembly Until Industry Matures',
        effectHint: '+¥130 Treasury, -7 Stability',
        apply: (s) => {
          s.treasury += 130;
          s.stability = Math.max(0, s.stability - 7);
          return 'Funds stayed focused on infrastructure, though reformers grew restless.';
        },
      },
    ],
  },
];
