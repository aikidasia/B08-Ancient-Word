import type { CourtEvent, ProvinceConfig, TaxFarmLevel, TradeRouteDef } from './types';

export const MAX_TURNS = 12;
export const START_YEAR = 1540;
export const YEARS_PER_TURN = 5;

export const COSTS = {
  modernizePort: 85,
  modernizeArtillery: 80,
  covertIntrigue: 55,
  sendEnvoys: 65,
  marchArtilleryCost: 25,
  marchArtilleryReq: 30,
  economicBlockade: 20,
} as const;

export const TAX_FARM_LABELS: Record<TaxFarmLevel, string> = {
  0: 'Light Tithe',
  1: 'Standard',
  2: 'Heavy Lease',
  3: 'Extortionate',
};

export const TAX_FARM_MULTIPLIER: Record<TaxFarmLevel, number> = {
  0: 0.72,
  1: 1.0,
  2: 1.38,
  3: 1.78,
};

export const TAX_FARM_LOYALTY_DELTA: Record<TaxFarmLevel, number> = {
  0: 4,
  1: 0,
  2: -6,
  3: -14,
};

export const INITIAL_PROVINCES: ProvinceConfig[] = [
  {
    id: 'rumelia',
    name: 'Rumelia',
    title: 'Danube & Balkan March',
    continent: 'Europe',
    mapX: 0.35,
    mapY: 0.23,
    coastal: true,
    frontier: true,
    baseTax: 36,
    baseOverlandTrade: 24,
    baseMaritimeTrade: 18,
    initialLoyalty: 66,
    initialProsperity: 72,
    initialTaxFarm: 1,
    initialCharter: 'tolerant',
    initialPortModernized: false,
    initialArtilleryBattery: true,
    initialMeddling: false,
    lore: 'European heartland of Balkan guilds, Orthodox & Jewish millets, and Danubian artillery fortresses.',
  },
  {
    id: 'anatolia',
    name: 'Anatolia',
    title: 'Imperial Heartland',
    continent: 'Asia',
    mapX: 0.57,
    mapY: 0.30,
    coastal: true,
    frontier: false,
    baseTax: 42,
    baseOverlandTrade: 30,
    baseMaritimeTrade: 16,
    initialLoyalty: 78,
    initialProsperity: 78,
    initialTaxFarm: 1,
    initialCharter: 'tolerant',
    initialPortModernized: false,
    initialArtilleryBattery: false,
    initialMeddling: false,
    lore: 'Silk-road caravanserais, imperial foundries, and loyal provincial cavalry estates anchoring the realm.',
  },
  {
    id: 'levant',
    name: 'Levant',
    title: 'Crossroads of Spice & Silk',
    continent: 'Asia',
    mapX: 0.71,
    mapY: 0.54,
    coastal: true,
    frontier: false,
    baseTax: 32,
    baseOverlandTrade: 36,
    baseMaritimeTrade: 26,
    initialLoyalty: 62,
    initialProsperity: 74,
    initialTaxFarm: 1,
    initialCharter: 'tolerant',
    initialPortModernized: false,
    initialArtilleryBattery: false,
    initialMeddling: false,
    lore: 'Bustling entrepôt linking Damascus caravans with Mediterranean galleys; deeply exposed to Atlantic trade shifts.',
  },
  {
    id: 'mesopotamia',
    name: 'Mesopotamia',
    title: 'Tigris-Euphrates Frontier',
    continent: 'Asia',
    mapX: 0.86,
    mapY: 0.44,
    coastal: false,
    frontier: true,
    baseTax: 30,
    baseOverlandTrade: 38,
    baseMaritimeTrade: 8,
    initialLoyalty: 54,
    initialProsperity: 66,
    initialTaxFarm: 2,
    initialCharter: 'centralized',
    initialPortModernized: false,
    initialArtilleryBattery: false,
    initialMeddling: true,
    lore: 'Rich riverine trade cities along the eastern frontier where rival gunpowder empires contest influence.',
  },
  {
    id: 'egypt',
    name: 'Egypt',
    title: 'Nile Granary & Red Sea',
    continent: 'Africa',
    mapX: 0.59,
    mapY: 0.78,
    coastal: true,
    frontier: false,
    baseTax: 44,
    baseOverlandTrade: 22,
    baseMaritimeTrade: 32,
    initialLoyalty: 64,
    initialProsperity: 82,
    initialTaxFarm: 1,
    initialCharter: 'tolerant',
    initialPortModernized: false,
    initialArtilleryBattery: false,
    initialMeddling: false,
    lore: 'Wealthy Nile treasury and Alexandria-Red Sea port network vital to imperial grain and maritime customs.',
  },
  {
    id: 'maghreb',
    name: 'Maghreb Frontier',
    title: 'Western Sea Corsair Coast',
    continent: 'Africa',
    mapX: 0.21,
    mapY: 0.70,
    coastal: true,
    frontier: true,
    baseTax: 24,
    baseOverlandTrade: 14,
    baseMaritimeTrade: 28,
    initialLoyalty: 56,
    initialProsperity: 60,
    initialTaxFarm: 1,
    initialCharter: 'tolerant',
    initialPortModernized: false,
    initialArtilleryBattery: false,
    initialMeddling: false,
    lore: 'Autonomous naval regencies guarding western Mediterranean shipping lanes against rival armadas.',
  },
];

export const TRADE_ROUTES: TradeRouteDef[] = [
  { from: 'mesopotamia', to: 'levant', kind: 'overland', curveOffset: -22 },
  { from: 'levant', to: 'anatolia', kind: 'overland', curveOffset: 20 },
  { from: 'anatolia', to: 'rumelia', kind: 'overland', curveOffset: -18 },
  { from: 'egypt', to: 'levant', kind: 'maritime', curveOffset: -26 },
  { from: 'egypt', to: 'maghreb', kind: 'maritime', curveOffset: -42 },
  { from: 'maghreb', to: 'rumelia', kind: 'maritime', curveOffset: -36 },
  { from: 'rumelia', to: 'egypt', kind: 'maritime', curveOffset: 24 },
];

export const COURT_EVENTS: CourtEvent[] = [
  {
    id: 'palace_intrigue',
    title: 'Whispers in the Divan Corridor',
    category: 'Palace Intrigue',
    description:
      'Your palace scribes uncover coded correspondence linking a clique of provincial tax-farmers to foreign envoys plotting to undermine your authority.',
    choices: [
      {
        id: 'purge_conspirators',
        label: 'Root Out the Conspirators',
        summary: 'Dispatch imperial guards to seize their ledgers and estates.',
        effectsText: '-30 Gold · +10 Stability · Clears Corruption',
        apply: (state) => {
          state.treasury -= 30;
          state.stability = Math.min(100, state.stability + 10);
          for (const p of state.provinces) {
            p.corruptTaxFarm = false;
            if (p.foreignMeddling) {
              p.loyalty = Math.min(100, p.loyalty + 6);
            }
          }
          return 'Conspirators arrested; tax-farm ledgers audited and court stability restored.';
        },
      },
      {
        id: 'double_agents',
        label: 'Turn Them as Double Agents',
        summary: 'Feed false troop dispositions to rival courts through the cabal.',
        effectsText: '-45 Gold · Clears 1 Foreign Meddling · +6 Artillery',
        apply: (state) => {
          state.treasury -= 45;
          state.artilleryStrength = Math.min(100, state.artilleryStrength + 6);
          const meddled = state.provinces.find((p) => p.foreignMeddling);
          if (meddled) {
            meddled.foreignMeddling = false;
            meddled.loyalty = Math.min(100, meddled.loyalty + 8);
          }
          return 'False intelligence baffled rival courts and neutralized foreign intrigue.';
        },
      },
      {
        id: 'quiet_fine',
        label: 'Levy a Quiet Fine',
        summary: 'Extract gold in silence to avoid alarming the court.',
        effectsText: '+65 Gold · -6 Stability',
        apply: (state) => {
          state.treasury += 65;
          state.stability = Math.max(0, state.stability - 6);
          return 'Quiet fines filled the coffers, though whispers linger in the divan.';
        },
      },
    ],
  },
  {
    id: 'scholarly_debate',
    title: 'Assembly of Visiting Philosophers',
    category: 'Scholarly Debate',
    description:
      'Astronomers, jurists, and cartographers from Samarkand, Venice, and Cairo gather at the palace seeking patronage for a grand academy of governance and navigation.',
    choices: [
      {
        id: 'patronize_academy',
        label: 'Patronize the Grand Academy',
        summary: 'Fund maritime charts, legal treatises, and tolerant discourse.',
        effectsText: '-50 Gold · +8 Stability · +6 Loyalty (All)',
        apply: (state) => {
          state.treasury -= 50;
          state.stability = Math.min(100, state.stability + 8);
          for (const p of state.provinces) {
            p.loyalty = Math.min(100, p.loyalty + 6);
          }
          return 'Scholars praised the Divan’s wisdom across all three continents.';
        },
      },
      {
        id: 'fund_ballistics',
        label: 'Commission Ballistics Treatises',
        summary: 'Direct mathematicians to refine bronze casting and siege tables.',
        effectsText: '-40 Gold · +14 Artillery Strength',
        apply: (state) => {
          state.treasury -= 40;
          state.artilleryStrength = Math.min(100, state.artilleryStrength + 14);
          return 'Foundry masters adopted new ballistic calculations, boosting imperial artillery.';
        },
      },
      {
        id: 'decline_patronage',
        label: 'Conserve the Treasury',
        summary: 'Offer polite hospitality without imperial grants.',
        effectsText: '+20 Gold · -3 Stability',
        apply: (state) => {
          state.treasury += 20;
          state.stability = Math.max(0, state.stability - 3);
          return 'The scholars departed respectfully for rival courts.';
        },
      },
    ],
  },
  {
    id: 'millet_petition',
    title: 'Petition of the Millet Elders',
    category: 'Provincial Petition',
    description:
      'Patriarchs, rabbis, and merchant elders from Rumelia and the Levant request formal confirmation of their autonomous courts and guild protections.',
    choices: [
      {
        id: 'confirm_charters',
        label: 'Seal Tolerant Charters',
        summary: 'Reaffirm communal autonomy and tax fairness across the provinces.',
        effectsText: '-25 Gold · +10 Loyalty (Rumelia & Levant) · +6 Stability',
        apply: (state) => {
          state.treasury -= 25;
          state.stability = Math.min(100, state.stability + 6);
          for (const p of state.provinces) {
            if (p.id === 'rumelia' || p.id === 'levant') {
              p.charter = 'tolerant';
              p.loyalty = Math.min(100, p.loyalty + 10);
            }
          }
          return 'Imperial seals confirmed millet autonomy, cementing provincial harmony.';
        },
      },
      {
        id: 'demand_contribution',
        label: 'Tie Charters to a War Contribution',
        summary: 'Grant protections in exchange for an immediate guild levy.',
        effectsText: '+75 Gold · -7 Loyalty (All)',
        apply: (state) => {
          state.treasury += 75;
          for (const p of state.provinces) {
            p.loyalty = Math.max(0, p.loyalty - 7);
          }
          return 'Guilds paid the levy reluctantly, straining communal goodwill.';
        },
      },
    ],
  },
  {
    id: 'atlantic_caravels',
    title: 'Cape Route Spices Flood Western Ports',
    category: 'Trade & Diplomacy',
    description:
      'Envoys report that Atlantic carracks rounding Africa are undercutting overland silk and spice caravans. Caravan masters beg for relief while coastal admirals seek dockyard funds.',
    choices: [
      {
        id: 'subsidize_dockyards',
        label: 'Invest in Maritime Customs',
        summary: 'Upgrade a coastal port immediately to capture sea trade.',
        effectsText: '-55 Gold · Modernizes 1 Trade Port · +5 Prosperity (Coastal)',
        apply: (state) => {
          state.treasury -= 55;
          const unmod = state.provinces.find((p) => p.coastal && !p.portModernized);
          if (unmod) {
            unmod.portModernized = true;
          }
          for (const p of state.provinces) {
            if (p.coastal) p.prosperity = Math.min(100, p.prosperity + 5);
          }
          return unmod
            ? `Modernized the port of ${unmod.name} to counter Atlantic ocean routes.`
            : 'Coastal customs houses expanded their maritime fleets.';
        },
      },
      {
        id: 'caravan_rebates',
        label: 'Grant Overland Toll Rebates',
        summary: 'Keep inland merchants loyal during the trade contraction.',
        effectsText: '-30 Gold · +9 Loyalty (Anatolia & Mesopotamia)',
        apply: (state) => {
          state.treasury -= 30;
          for (const p of state.provinces) {
            if (p.id === 'anatolia' || p.id === 'mesopotamia') {
              p.loyalty = Math.min(100, p.loyalty + 9);
            }
          }
          return 'Caravanserai guilds praised your relief measures along the inland roads.';
        },
      },
    ],
  },
  {
    id: 'devshirme_reform',
    title: 'Meritocratic Bureaucracy Audit',
    category: 'Palace Intrigue',
    description:
      'Senior palace tutors propose expanding merit-based administrative training for provincial governors to curb hereditary tax-farm abuses.',
    choices: [
      {
        id: 'expand_meritocracy',
        label: 'Expand Meritocratic Appointments',
        summary: 'Replace corrupt local collectors with palace-trained scribes.',
        effectsText: '-40 Gold · +8 Stability · +6 Prosperity (All)',
        apply: (state) => {
          state.treasury -= 40;
          state.stability = Math.min(100, state.stability + 8);
          for (const p of state.provinces) {
            p.corruptTaxFarm = false;
            p.prosperity = Math.min(100, p.prosperity + 6);
          }
          return 'Palace-trained administrators modernized provincial ledgers and curbed graft.';
        },
      },
      {
        id: 'auction_offices',
        label: 'Auction Senior Tax Leases',
        summary: 'Raise rapid cash from wealthy provincial notables.',
        effectsText: '+95 Gold · -8 Stability · -5 Loyalty (All)',
        apply: (state) => {
          state.treasury += 95;
          state.stability = Math.max(0, state.stability - 8);
          for (const p of state.provinces) {
            p.loyalty = Math.max(0, p.loyalty - 5);
          }
          return 'The auction swelled the treasury at the cost of rising provincial cynicism.';
        },
      },
    ],
  },
  {
    id: 'artillery_foundry',
    title: 'Great Cannon Foundry Demonstration',
    category: 'Trade & Diplomacy',
    description:
      'Master gunsmiths unveil lighter bronze field culverins capable of rapid deployment across mountain passes and coastal bastions.',
    choices: [
      {
        id: 'cast_culverins',
        label: 'Cast New Imperial Batteries',
        summary: 'Equip frontier regiments with modernized bronze ordnance.',
        effectsText: '-50 Gold · +15 Artillery Strength · +4 Stability',
        apply: (state) => {
          state.treasury -= 50;
          state.artilleryStrength = Math.min(100, state.artilleryStrength + 15);
          state.stability = Math.min(100, state.stability + 4);
          return 'Rival ambassadors watched the thunderous foundry trials with alarm.';
        },
      },
      {
        id: 'sell_surplus',
        label: 'License Foundry Iron to Guilds',
        summary: 'Channel bronze and ironwork into commercial shipbuilding.',
        effectsText: '+60 Gold · +5 Prosperity (All)',
        apply: (state) => {
          state.treasury += 60;
          for (const p of state.provinces) {
            p.prosperity = Math.min(100, p.prosperity + 5);
          }
          return 'Commercial workshops thrived on imperial iron contracts.';
        },
      },
    ],
  },
];
