import type { HistoricalEvent, NationPartner, PillarKey } from '../types';

export const PLAYER_MAP_POS = { nx: 0.515, ny: 0.465 };

export const PILLAR_CONFIG: Record<
  PillarKey,
  {
    name: string;
    shortName: string;
    maxLevel: number;
    baseCost: number;
    costStep: number;
    summary: string;
  }
> = {
  schools: {
    name: 'Public Schools',
    shortName: 'Schools',
    maxLevel: 5,
    baseCost: 20,
    costStep: 5,
    summary: '+6 Trust · +2 Trust/yr',
  },
  clinics: {
    name: 'Rural Clinics',
    shortName: 'Rural Clinics',
    maxLevel: 5,
    baseCost: 18,
    costStep: 5,
    summary: '+7 Trust · Crisis Shield',
  },
  industry: {
    name: 'Import-Substitution Industry',
    shortName: 'ISI Industry',
    maxLevel: 5,
    baseCost: 24,
    costStep: 6,
    summary: '+8 Tr/yr · +5 Trade',
  },
};

export function createInitialPartners(): NationPartner[] {
  return [
    {
      id: 'nusantara',
      name: 'Nusantara Republic',
      region: 'Maritime Southeast Asia',
      spriteKey: 'nation_archipelago',
      nx: 0.675,
      ny: 0.575,
      specialty: 'Spice, rubber & inter-island shipping',
      flavor:
        'Host of the 1955 Bandung hall. Eager to anchor an Afro-Asian maritime shipping and cultural accord.',
      tier: 0,
      tier1Cost: 16,
      tier2Cost: 22,
    },
    {
      id: 'lotus',
      name: 'Lotus Union',
      region: 'Mainland Asia',
      spriteKey: 'nation_riverland',
      nx: 0.615,
      ny: 0.345,
      specialty: 'Textiles, rice surpluses & civil engineering',
      flavor:
        'Champion of constitutional panchsheel coexistence and cooperative technical exchanges.',
      tier: 0,
      tier1Cost: 18,
      tier2Cost: 24,
    },
    {
      id: 'delta',
      name: 'Nile Delta Republic',
      region: 'North Africa',
      spriteKey: 'nation_delta',
      nx: 0.365,
      ny: 0.365,
      specialty: 'Canal transit, cotton & non-aligned broadcasting',
      flavor:
        'Steward of a vital maritime canal seeking collective diplomatic backing against foreign intervention.',
      tier: 0,
      tier1Cost: 18,
      tier2Cost: 24,
    },
    {
      id: 'volta',
      name: 'Volta Free State',
      region: 'West Africa',
      spriteKey: 'nation_savanna',
      nx: 0.265,
      ny: 0.525,
      specialty: 'Cocoa cooperatives & hydroelectric vision',
      flavor:
        'Pioneer of Pan-African independence aiming to pool raw commodity pricing with fellow republics.',
      tier: 0,
      tier1Cost: 16,
      tier2Cost: 22,
    },
    {
      id: 'rift',
      name: 'Rift Valley Federation',
      region: 'East Africa',
      spriteKey: 'nation_highland',
      nx: 0.39,
      ny: 0.625,
      specialty: 'Highland coffee, rail links & rural literacy',
      flavor:
        'Linking Indian Ocean ports to inland highlands through shared rail and public health networks.',
      tier: 0,
      tier1Cost: 16,
      tier2Cost: 22,
    },
  ];
}

export const HISTORICAL_EVENTS: Record<number, HistoricalEvent> = {
  1948: {
    id: 'crisis_constitution',
    year: 1948,
    kind: 'crisis',
    kicker: '1948 · Domestic Crisis',
    title: 'Constitutional Drafting Deadlock',
    description:
      'Provincial delegates are deadlocked over parliamentary representation and minority protections in the new charter. Without consensus, civic confidence will falter.',
    choices: [
      {
        id: 'committee',
        label: 'Convene Local Citizen Committees',
        detail: 'Hold town-hall hearings across districts to co-author a federal bill of rights.',
        costTreasury: 14,
        synergyPillar: 'schools',
        delta: { civicTrust: 10, sovereignty: 4 },
        sfx: 'seal',
      },
      {
        id: 'regional',
        label: 'Invite Afro-Asian Legal Observers',
        detail: 'Share constitutional models with Bandung partners to broker a fair compromise.',
        minPacts: 1,
        delta: { civicTrust: 6, sovereignty: 3, tradeResilience: 4 },
        sfx: 'pact',
      },
      {
        id: 'decree',
        label: 'Issue Interim Executive Charter',
        detail: 'Bypass provincial debate to save funds, risking public disillusionment.',
        delta: { civicTrust: -11, sovereignty: -3 },
        sfx: 'stamp',
      },
    ],
  },

  1949: {
    id: 'aid_western_steel',
    year: 1949,
    kind: 'superpower',
    kicker: '1949 · Superpower Telegram',
    title: 'Western Industrial Bloc Credit Line',
    description:
      'Envoys from the Western Industrial Bloc offer immediate hard currency and factory blueprints—on the condition that you grant exclusive mineral leases and sign a mutual defense pledge.',
    choices: [
      {
        id: 'decline',
        label: 'Politely Decline — Stay Non-Aligned',
        detail: 'Affirm full control over national resources and foreign policy.',
        delta: { sovereignty: 8, civicTrust: 5, nonAlignedPoints: 2 },
        sfx: 'decline',
      },
      {
        id: 'accept',
        label: 'Accept Credit Line (Strings Attached)',
        detail: 'Rapidly fund domestic industry, but surrender diplomatic autonomy.',
        delta: { treasury: 34, industry: 1, sovereignty: -18, civicTrust: -5 },
        sfx: 'stamp',
      },
    ],
  },

  1950: {
    id: 'crisis_monsoon_health',
    year: 1950,
    kind: 'crisis',
    kicker: '1950 · Domestic Crisis',
    title: 'Monsoon Rural Health Outbreak',
    description:
      'Heavy seasonal floods have contaminated rural wells. Villages urgently need mobile sanitation teams and medicine before confidence in the new republic erodes.',
    choices: [
      {
        id: 'committee',
        label: 'Mobilize Village Health Committees',
        detail: 'Dispatch rural medics and local volunteers with clean-water kits.',
        costTreasury: 15,
        synergyPillar: 'clinics',
        delta: { civicTrust: 11, sovereignty: 3 },
        sfx: 'seal',
      },
      {
        id: 'regional',
        label: 'Coordinate Regional Medical Airlift',
        detail: 'Pool quinine and sanitation supplies through your regional trade pacts.',
        minPacts: 1,
        costTreasury: 6,
        delta: { civicTrust: 8, tradeResilience: 5 },
        sfx: 'pact',
      },
      {
        id: 'decree',
        label: 'Ration Urban Hospital Reserves',
        detail: 'Preserve the treasury while rural districts endure severe shortages.',
        delta: { civicTrust: -13, sovereignty: -2 },
        sfx: 'stamp',
      },
    ],
  },

  1951: {
    id: 'aid_eastern_hydro',
    year: 1951,
    kind: 'superpower',
    kicker: '1951 · Superpower Telegram',
    title: 'Eastern Command Bloc Turbine Offer',
    description:
      'The Eastern Command Bloc proposes financing a grand river dam and heavy machinery plant—requiring political advisors inside your planning ministry and aligned UN votes.',
    choices: [
      {
        id: 'decline',
        label: 'Decline Strings — Guard Independence',
        detail: 'Keep your planning ministry strictly answerable to your own parliament.',
        delta: { sovereignty: 8, civicTrust: 4, nonAlignedPoints: 2 },
        sfx: 'decline',
      },
      {
        id: 'accept',
        label: 'Sign Bloc Turbine Treaty',
        detail: 'Gain immediate capital and industrial capacity at a steep sovereignty cost.',
        delta: { treasury: 36, tradeResilience: 6, sovereignty: -19, civicTrust: -4 },
        sfx: 'stamp',
      },
    ],
  },

  1952: {
    id: 'crisis_currency',
    year: 1952,
    kind: 'crisis',
    kicker: '1952 · Domestic Crisis',
    title: 'Import Currency Crunch',
    description:
      'Former colonial clearinghouses have tightened foreign exchange, stalling imported spare parts for railways and mills.',
    choices: [
      {
        id: 'committee',
        label: 'Form Cooperative Workshop Boards',
        detail: 'Fund local machinists and import-substitution guilds to fabricate spare parts.',
        costTreasury: 16,
        synergyPillar: 'industry',
        delta: { tradeResilience: 10, civicTrust: 7, sovereignty: 4 },
        sfx: 'build',
      },
      {
        id: 'regional',
        label: 'Establish Barter Clearing With Partners',
        detail: 'Trade agricultural goods directly with pact partners, bypassing foreign currency.',
        minPacts: 2,
        delta: { tradeResilience: 12, treasury: 8, sovereignty: 5 },
        sfx: 'pact',
      },
      {
        id: 'decree',
        label: 'Freeze Wages & Import Quotas',
        detail: 'Weather the shortfall cheaply, though workers protest rising prices.',
        delta: { civicTrust: -12, tradeResilience: -4 },
        sfx: 'stamp',
      },
    ],
  },

  1953: {
    id: 'crisis_literacy',
    year: 1953,
    kind: 'crisis',
    kicker: '1953 · Domestic Crisis',
    title: 'National Literacy & Press Drive',
    description:
      'Millions of newly enfranchised citizens still lack primary textbooks in local languages, hampering upcoming municipal elections.',
    choices: [
      {
        id: 'committee',
        label: 'Launch Local Literacy Brigades',
        detail: 'Empower district school committees to print primers and open night classes.',
        costTreasury: 15,
        synergyPillar: 'schools',
        delta: { civicTrust: 12, sovereignty: 4 },
        sfx: 'seal',
      },
      {
        id: 'decree',
        label: 'Delay Rural Printing Until Next Budget',
        detail: 'Conserve treasury now, leaving rural towns underserved.',
        delta: { civicTrust: -10 },
        sfx: 'stamp',
      },
    ],
  },

  1954: {
    id: 'aid_western_port',
    year: 1954,
    kind: 'superpower',
    kicker: '1954 · Superpower Telegram',
    title: 'Deep-Water Naval & Port Grant',
    description:
      'The Western Industrial Bloc offers to modernize your primary harbor for free—provided their naval fleet receives permanent refueling and docking rights.',
    choices: [
      {
        id: 'decline',
        label: 'Refuse Foreign Naval Bases',
        detail: 'Uphold regional neutrality ahead of the upcoming Bandung Conference.',
        delta: { sovereignty: 9, civicTrust: 5, nonAlignedPoints: 2 },
        sfx: 'decline',
      },
      {
        id: 'accept',
        label: 'Accept Port Modernization (Naval Strings)',
        detail: 'Boosts treasury and maritime trade, but compromises non-aligned credibility.',
        delta: { treasury: 32, tradeResilience: 10, sovereignty: -20, civicTrust: -6 },
        sfx: 'stamp',
      },
    ],
  },

  1955: {
    id: 'summit_bandung',
    year: 1955,
    kind: 'summit',
    kicker: '1955 · Historic Milestone',
    title: 'The Bandung Asian-African Conference',
    description:
      'Delegates from 29 newly independent nations gather beneath one roof to adopt the Ten Principles of Bandung (Dasasila). Which pillar will your delegation champion in the Final Communiqué?',
    choices: [
      {
        id: 'sovereignty_charter',
        label: 'Champion Sovereign Non-Interference',
        detail: 'Lead the pledge against Cold War military pacts and foreign bases.',
        delta: { sovereignty: 14, civicTrust: 6, nonAlignedPoints: 3 },
        sfx: 'seal',
      },
      {
        id: 'trade_solidarity',
        label: 'Champion Afro-Asian Trade Solidarity',
        detail: 'Establish joint shipping, technical training, and commodity stabilization.',
        delta: { tradeResilience: 16, treasury: 16, sovereignty: 6, nonAlignedPoints: 2 },
        sfx: 'pact',
      },
      {
        id: 'cultural_civic',
        label: 'Champion Education & Civic Renewal',
        detail: 'Launch cross-continental university exchanges and public health charters.',
        delta: { civicTrust: 14, schools: 1, sovereignty: 6, nonAlignedPoints: 2 },
        sfx: 'build',
      },
    ],
  },

  1956: {
    id: 'crisis_maritime',
    year: 1956,
    kind: 'crisis',
    kicker: '1956 · Regional Shock',
    title: 'Maritime Canal & Freight Bottleneck',
    description:
      'Geopolitical tension over a major intercontinental canal has spiked global shipping rates, threatening vital imports and export revenues.',
    choices: [
      {
        id: 'regional',
        label: 'Activate Bandung Merchant Pool',
        detail: 'Reroute freight through your Afro-Asian pact partners at cooperative tariffs.',
        minPacts: 2,
        delta: { tradeResilience: 10, sovereignty: 6, civicTrust: 6 },
        sfx: 'pact',
      },
      {
        id: 'committee',
        label: 'Form Domestic Port & Ration Committee',
        detail: 'Coordinate port workers and merchants to stabilize domestic supply chains.',
        costTreasury: 16,
        synergyPillar: 'industry',
        delta: { civicTrust: 8, tradeResilience: 6 },
        sfx: 'seal',
      },
      {
        id: 'decree',
        label: 'Pass Freight Surcharges to Consumers',
        detail: 'Avoid public spending at the cost of household hardship.',
        delta: { civicTrust: -12, tradeResilience: -6 },
        sfx: 'stamp',
      },
    ],
  },

  1957: {
    id: 'aid_eastern_machinery',
    year: 1957,
    kind: 'superpower',
    kicker: '1957 · Superpower Telegram',
    title: 'Eastern Heavy Machinery Consortium',
    description:
      'The Eastern Command Bloc offers tractor factories and cheap steel—in exchange for exclusive ten-year export quotas and ideological media agreements.',
    choices: [
      {
        id: 'decline',
        label: 'Decline Exclusive Quotas',
        detail: 'Keep your exports diversified across non-aligned partners.',
        delta: { sovereignty: 9, civicTrust: 4, nonAlignedPoints: 2 },
        sfx: 'decline',
      },
      {
        id: 'accept',
        label: 'Accept Consortium Deal (Strings Attached)',
        detail: 'Substantial industrial injection, but narrows diplomatic freedom.',
        delta: { treasury: 34, industry: 1, sovereignty: -19, civicTrust: -5 },
        sfx: 'stamp',
      },
    ],
  },

  1958: {
    id: 'crisis_harvest',
    year: 1958,
    kind: 'crisis',
    kicker: '1958 · Domestic Crisis',
    title: 'Regional Grain Harvest Shortfall',
    description:
      'An erratic dry season has cut staple grain yields across inland provinces. Prompt civic action is needed to prevent urban price spikes.',
    choices: [
      {
        id: 'committee',
        label: 'Empower Village Granary Committees',
        detail: 'Purchase and distribute regional reserves transparently with local elders.',
        costTreasury: 17,
        synergyPillar: 'clinics',
        delta: { civicTrust: 11, sovereignty: 3 },
        sfx: 'seal',
      },
      {
        id: 'regional',
        label: 'Invoke Bandung Grain Reserve Swap',
        detail: 'Import surplus rice and grain from partner republics on zero-interest terms.',
        minPacts: 2,
        costTreasury: 6,
        delta: { civicTrust: 9, tradeResilience: 6 },
        sfx: 'pact',
      },
      {
        id: 'decree',
        label: 'Impose Strict Urban Ration Cards',
        detail: 'Conserve treasury, though long breadlines test public patience.',
        delta: { civicTrust: -13 },
        sfx: 'stamp',
      },
    ],
  },

  1959: {
    id: 'crisis_grid',
    year: 1959,
    kind: 'crisis',
    kicker: '1959 · Domestic Crisis',
    title: 'Industrial Power Grid Strain',
    description:
      'Growing domestic workshops and night schools are outpacing colonial-era generators, causing rolling evening blackouts.',
    choices: [
      {
        id: 'committee',
        label: 'Fund Municipal Micro-Hydro Co-ops',
        detail: 'Pair local engineers with district councils to expand community power.',
        costTreasury: 18,
        synergyPillar: 'industry',
        delta: { civicTrust: 8, tradeResilience: 8, sovereignty: 4 },
        sfx: 'build',
      },
      {
        id: 'decree',
        label: 'Curtail Residential Evening Power',
        detail: 'Keep factories running cheaply, but frustrate households and schools.',
        delta: { civicTrust: -11 },
        sfx: 'stamp',
      },
    ],
  },

  1960: {
    id: 'aid_western_agri',
    year: 1960,
    kind: 'superpower',
    kicker: '1960 · Superpower Telegram',
    title: 'Western Surplus Food & Credit Package',
    description:
      'The Year of Africa brings heightened Cold War competition. Western delegates offer generous grain credits—if you endorse their regional security pact.',
    choices: [
      {
        id: 'decline',
        label: 'Decline Security Pact — Stay Non-Aligned',
        detail: 'Stand with newly independent African republics in full neutrality.',
        delta: { sovereignty: 10, civicTrust: 5, nonAlignedPoints: 2 },
        sfx: 'decline',
      },
      {
        id: 'accept',
        label: 'Accept Credit Package (Strings Attached)',
        detail: 'Fills the treasury quickly, but undercuts Non-Aligned Movement standing.',
        delta: { treasury: 38, civicTrust: 2, sovereignty: -20 },
        sfx: 'stamp',
      },
    ],
  },

  1961: {
    id: 'crisis_belgrade',
    year: 1961,
    kind: 'summit',
    kicker: '1961 · Non-Aligned Movement',
    title: 'Founding of the Non-Aligned Movement',
    description:
      'Six years after Bandung, non-aligned states convene to formalize a permanent movement for peaceful coexistence and economic self-determination.',
    choices: [
      {
        id: 'founding_pledge',
        label: 'Co-Sign the Non-Aligned Charter',
        detail: 'Commit diplomatic resources to permanent Afro-Asian coordination.',
        costTreasury: 12,
        delta: { sovereignty: 12, civicTrust: 8, tradeResilience: 8, nonAlignedPoints: 3 },
        sfx: 'seal',
      },
      {
        id: 'observer_seat',
        label: 'Attend as Careful Observer',
        detail: 'Maintain modest representation without extra fiscal outlay.',
        delta: { sovereignty: 5, civicTrust: 3, nonAlignedPoints: 1 },
        sfx: 'pact',
      },
    ],
  },

  1962: {
    id: 'crisis_staffing',
    year: 1962,
    kind: 'crisis',
    kicker: '1962 · Domestic Crisis',
    title: 'Teacher & Rural Medic Staffing Gap',
    description:
      'Rapid expansion of public services has outstripped trained staff in remote provinces. Communities call for a national civic fellowship.',
    choices: [
      {
        id: 'committee',
        label: 'Establish Civic Service Training Boards',
        detail: 'Train local graduates as community teachers and mobile clinic nurses.',
        costTreasury: 18,
        synergyPillar: 'schools',
        delta: { civicTrust: 12, sovereignty: 4 },
        sfx: 'seal',
      },
      {
        id: 'regional',
        label: 'Launch Bandung Technical Exchange',
        detail: 'Swap educators and physicians with your Solidarity Pact partners.',
        minPacts: 3,
        delta: { civicTrust: 10, tradeResilience: 6, sovereignty: 5 },
        sfx: 'pact',
      },
      {
        id: 'decree',
        label: 'Consolidate Distant Rural Posts',
        detail: 'Save funds by closing smaller provincial stations.',
        delta: { civicTrust: -12 },
        sfx: 'stamp',
      },
    ],
  },

  1963: {
    id: 'aid_eastern_telecom',
    year: 1963,
    kind: 'superpower',
    kicker: '1963 · Superpower Telegram',
    title: 'Bloc Telecommunications & Broadcast Deal',
    description:
      'Superpower negotiators offer a nationwide radio and telegraph backbone—requiring joint editorial oversight of international news relays.',
    choices: [
      {
        id: 'decline',
        label: 'Decline Editorial Strings',
        detail: 'Protect an independent national press and non-aligned broadcast voice.',
        delta: { sovereignty: 10, civicTrust: 6, nonAlignedPoints: 2 },
        sfx: 'decline',
      },
      {
        id: 'accept',
        label: 'Accept Broadcast Deal (Strings Attached)',
        detail: 'Gain immediate funds and trade reach, but lose sovereign autonomy.',
        delta: { treasury: 36, tradeResilience: 8, sovereignty: -21, civicTrust: -5 },
        sfx: 'stamp',
      },
    ],
  },

  1964: {
    id: 'crisis_referendum',
    year: 1964,
    kind: 'crisis',
    kicker: '1964 · Domestic Milestone',
    title: 'Decade Constitutional Review',
    description:
      'On the eve of Bandung’s tenth anniversary, citizens review your nation’s democratic institutions, local cooperatives, and self-reliance charter.',
    choices: [
      {
        id: 'committee',
        label: 'Host Open Civic Assembly & Audit',
        detail: 'Invite local committees to ratify long-term protections for schools and clinics.',
        costTreasury: 16,
        synergyPillar: 'clinics',
        delta: { civicTrust: 12, sovereignty: 6 },
        sfx: 'seal',
      },
      {
        id: 'decree',
        label: 'Postpone Review Until After 1965',
        detail: 'Keep the treasury full, though civic reformers express disappointment.',
        delta: { civicTrust: -9, sovereignty: -2 },
        sfx: 'stamp',
      },
    ],
  },
};
