import type { CrisisEvent, ImperialState } from '../types';

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

export const CRISIS_EVENTS: CrisisEvent[] = [
  {
    id: 'danube_goths',
    title: 'Gothic Confederation at the Danube',
    provinceId: 'illyricum',
    description:
      'Envoys of the Gothic confederation ride to Ravenna, demanding gold subsidies or fertile estates along the Illyrian frontier before winter.',
    choices: [
      {
        label: 'Pay Annual Gold Tribute',
        effectSummary: 'Treasury -60 • Illyricum Threat -28 • Stability +3',
        apply: (s: ImperialState) => {
          s.treasury -= 60;
          s.provinces.illyricum.threat = clamp(s.provinces.illyricum.threat - 28, 0, 100);
          s.stability = clamp(s.stability + 3, 0, 100);
          return 'Gold chests quiet the Danube chieftains for now.';
        },
      },
      {
        label: 'Settle Them as Foederati Allies',
        effectSummary: 'Illyricum Threat -20 • Illyricum Loyalty -12 • Mercenary Reliance +12',
        apply: (s: ImperialState) => {
          s.provinces.illyricum.threat = clamp(s.provinces.illyricum.threat - 20, 0, 100);
          s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty - 12, 0, 100);
          s.mercenaryReliance = clamp(s.mercenaryReliance + 12, 0, 100);
          return 'Federate warriors guard the passes, though Roman garrisons grumble.';
        },
      },
      {
        label: 'Refuse & Fortify the Passes',
        effectSummary: 'Treasury -25 • Illyricum Threat +14 • Loyalty +8',
        apply: (s: ImperialState) => {
          s.treasury -= 25;
          s.provinces.illyricum.threat = clamp(s.provinces.illyricum.threat + 14, 0, 100);
          s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty + 8, 0, 100);
          return 'The legions cheer Imperial resolve, bracing for border raids.';
        },
      },
    ],
  },
  {
    id: 'rhine_crossing',
    title: 'Frozen Rhine Crossing',
    provinceId: 'gallia',
    description:
      'A bitter freeze has bridged the Rhine. Migrating warbands pour into Gallia, burning villas and scattering tax collectors.',
    choices: [
      {
        label: 'Dispatch Ravenna Field Army',
        effectSummary: 'Treasury -55 • Gallia Threat -24 • Italia Loyalty -6',
        apply: (s: ImperialState) => {
          s.treasury -= 55;
          s.provinces.gallia.threat = clamp(s.provinces.gallia.threat - 24, 0, 100);
          s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty - 6, 0, 100);
          return 'The comitatenses drive raiders back across the Rhine.';
        },
      },
      {
        label: 'Recall Legions from Britannia',
        effectSummary: 'Gallia Threat -22 • Britannia Loyalty -22 • Britannia Threat +15',
        apply: (s: ImperialState) => {
          s.provinces.gallia.threat = clamp(s.provinces.gallia.threat - 22, 0, 100);
          s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty - 22, 0, 100);
          s.provinces.britannia.threat = clamp(s.provinces.britannia.threat + 15, 0, 100);
          return 'Gallia holds, but abandoned garrisons in Britannia whisper of secession.';
        },
      },
      {
        label: 'Let Local Estates Fend for Themselves',
        effectSummary: 'Gallia Loyalty -14 • Gallia Threat +12 • Stability -5',
        apply: (s: ImperialState) => {
          s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 14, 0, 100);
          s.provinces.gallia.threat = clamp(s.provinces.gallia.threat + 12, 0, 100);
          s.stability = clamp(s.stability - 5, 0, 100);
          return 'Gallic nobles fortify private estates and withhold Imperial taxes.';
        },
      },
    ],
  },
  {
    id: 'carthage_grain',
    title: 'Carthage Grain Fleet Stalled',
    provinceId: 'africa',
    description:
      'North African governors hold back the grain ships bound for Rome, protesting harsh levies and debased silver coins.',
    choices: [
      {
        label: 'Grant Tax Relief in Africa',
        effectSummary: 'Africa Tax -> Low • Africa Loyalty +18 • Stability +4',
        apply: (s: ImperialState) => {
          s.provinces.africa.taxLevel = 'low';
          s.provinces.africa.loyalty = clamp(s.provinces.africa.loyalty + 18, 0, 100);
          s.stability = clamp(s.stability + 4, 0, 100);
          return 'Grain sails again for Ostia, easing bread riots in Italia.';
        },
      },
      {
        label: 'Pay Merchants in Pure Gold Solidi',
        effectSummary: 'Treasury -50 • Inflation -5% • Africa Loyalty +10',
        apply: (s: ImperialState) => {
          s.treasury -= 50;
          s.inflation = clamp(s.inflation - 5, 5, 100);
          s.provinces.africa.loyalty = clamp(s.provinces.africa.loyalty + 10, 0, 100);
          return 'Trusted gold restores confidence along the Carthage docks.';
        },
      },
      {
        label: 'Seize Senatorial Granaries by Force',
        effectSummary: 'Treasury +30 • Africa Loyalty -18 • Stability -6',
        apply: (s: ImperialState) => {
          s.treasury += 30;
          s.provinces.africa.loyalty = clamp(s.provinces.africa.loyalty - 18, 0, 100);
          s.stability = clamp(s.stability - 6, 0, 100);
          return 'The fleet sails under armed guard, leaving bitter resentment in Africa.';
        },
      },
    ],
  },
  {
    id: 'silver_mines',
    title: 'Hispanian Silver Mines Flooding',
    provinceId: 'hispania',
    description:
      'Water has flooded the deep shafts of Hispania. Without fresh silver bullion, the imperial mints cannot strike pure coinage.',
    choices: [
      {
        label: 'Fund Hydraulic Drainage Works',
        effectSummary: 'Treasury -55 • Coin Silver +6% • Inflation -5%',
        apply: (s: ImperialState) => {
          s.treasury -= 55;
          s.silverContent = clamp(s.silverContent + 6, 10, 100);
          s.inflation = clamp(s.inflation - 5, 5, 100);
          return 'Roman engineers clear the shafts, restoring pure silver bullion.';
        },
      },
      {
        label: 'Blend Copper into the Mint',
        effectSummary: 'Treasury +75 • Coin Silver -8% • Inflation +10%',
        apply: (s: ImperialState) => {
          s.treasury += 75;
          s.silverContent = clamp(s.silverContent - 8, 10, 100);
          s.inflation = clamp(s.inflation + 10, 5, 100);
          return 'Copper-core coins fill the coffers, but merchants immediately raise prices.';
        },
      },
    ],
  },
  {
    id: 'britannia_usurper',
    title: 'Purple Cloak in Britannia',
    provinceId: 'britannia',
    description:
      'Disgruntled legions along the northern wall have acclaimed their commander Augustus, threatening to cross the Channel.',
    choices: [
      {
        label: 'Send Gold Donative to Loyal Tribunes',
        effectSummary: 'Treasury -60 • Britannia Loyalty +22 • Stability +3',
        apply: (s: ImperialState) => {
          s.treasury -= 60;
          s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty + 22, 0, 100);
          s.stability = clamp(s.stability + 3, 0, 100);
          return 'Loyal officers arrest the pretender before his fleet can sail.';
        },
      },
      {
        label: 'Negotiate Autonomous Command',
        effectSummary: 'Britannia Loyalty +10 • Stability -6 • Gallia Loyalty -6',
        apply: (s: ImperialState) => {
          s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty + 10, 0, 100);
          s.stability = clamp(s.stability - 6, 0, 100);
          s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 6, 0, 100);
          return 'A fragile truce holds, though imperial authority weakens in the West.';
        },
      },
      {
        label: 'Condemn the Pretender Publicly',
        effectSummary: 'Britannia Loyalty -20 • Italia Loyalty +6 • Stability -4',
        apply: (s: ImperialState) => {
          s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty - 20, 0, 100);
          s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty + 6, 0, 100);
          s.stability = clamp(s.stability - 4, 0, 100);
          return 'Ravenna refuses compromise; British garrisons edge toward open revolt.';
        },
      },
    ],
  },
  {
    id: 'palace_succession',
    title: 'Succession Intrigue in Ravenna',
    provinceId: 'italia',
    description:
      'Rival court factions contest the regency inside the palace marshes. Rumors of a palace coup shake provincial governors.',
    choices: [
      {
        label: 'Pay Palatine Guard Donative',
        effectSummary: 'Treasury -50 • Stability +10 • Italia Loyalty +10',
        apply: (s: ImperialState) => {
          s.treasury -= 50;
          s.stability = clamp(s.stability + 10, 0, 100);
          s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty + 10, 0, 100);
          return 'Silver donatives secure the Palatine guards and silence court intrigue.';
        },
      },
      {
        label: 'Purge Rival Courtiers',
        effectSummary: 'Stability +4 • All Frontier Loyalty -7',
        apply: (s: ImperialState) => {
          s.stability = clamp(s.stability + 4, 0, 100);
          s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 7, 0, 100);
          s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty - 7, 0, 100);
          s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty - 7, 0, 100);
          return 'Order returns to Ravenna, but frontier generals fear they are next.';
        },
      },
    ],
  },
  {
    id: 'barter_markets',
    title: 'Cities Abandon Silver Coinage',
    description:
      'Merchants in major markets refuse thin imperial silver, demanding grain, olive oil, and cloth in direct barter instead.',
    choices: [
      {
        label: 'Recall & Restrike Pure Siliquae',
        effectSummary: 'Treasury -70 • Coin Silver +10% • Inflation -12%',
        apply: (s: ImperialState) => {
          s.treasury -= 70;
          s.silverContent = clamp(s.silverContent + 10, 10, 100);
          s.inflation = clamp(s.inflation - 12, 5, 100);
          return 'Fresh silver coinage revives urban markets across the West.';
        },
      },
      {
        label: 'Accept Taxes in Kind (Grain & Cloaks)',
        effectSummary: 'Treasury +20 • Inflation +6% • Stability -3',
        apply: (s: ImperialState) => {
          s.treasury += 20;
          s.inflation = clamp(s.inflation + 6, 5, 100);
          s.stability = clamp(s.stability - 3, 0, 100);
          return 'Wagons of grain feed troops, but cash tax receipts shrink further.';
        },
      },
    ],
  },
  {
    id: 'mercenary_arrears',
    title: 'Mercenary Foederati Demand Arrears',
    provinceId: 'gallia',
    description:
      'Hired frontier cavalry refuse to march until paid in unclipped gold, threatening to plunder the towns they were hired to protect.',
    choices: [
      {
        label: 'Pay Full Gold Arrears',
        effectSummary: 'Treasury -65 • Gallia Threat -15 • Mercenary Reliance -10',
        apply: (s: ImperialState) => {
          s.treasury -= 65;
          s.provinces.gallia.threat = clamp(s.provinces.gallia.threat - 15, 0, 100);
          s.mercenaryReliance = clamp(s.mercenaryReliance - 10, 0, 100);
          return 'Paid in full, the horsemen return to patrolling the frontier.';
        },
      },
      {
        label: 'Grant Them Abandoned Frontier Farms',
        effectSummary: 'Gallia Loyalty -14 • Illyricum Loyalty -8 • Stability -4',
        apply: (s: ImperialState) => {
          s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 14, 0, 100);
          s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty - 8, 0, 100);
          s.stability = clamp(s.stability - 4, 0, 100);
          return 'Land grants avert mutiny, but local taxpayers resent the new lords.';
        },
      },
      {
        label: 'Refuse Their Demands',
        effectSummary: 'Gallia Threat +20 • Gallia Loyalty -10 • Stability -5',
        apply: (s: ImperialState) => {
          s.provinces.gallia.threat = clamp(s.provinces.gallia.threat + 20, 0, 100);
          s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 10, 0, 100);
          s.stability = clamp(s.stability - 5, 0, 100);
          return 'Enraged mercenaries raid Gallic supply depots along the roads.';
        },
      },
    ],
  },
  {
    id: 'po_famine',
    title: 'Blight in the Po Valley',
    provinceId: 'italia',
    description:
      'Unseasonal floods ruin harvests across northern Italia. Refugees crowd Ravenna demanding imperial bread.',
    choices: [
      {
        label: 'Open Imperial Emergency Granaries',
        effectSummary: 'Treasury -45 • Italia Loyalty +14 • Stability +6',
        apply: (s: ImperialState) => {
          s.treasury -= 45;
          s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty + 14, 0, 100);
          s.stability = clamp(s.stability + 6, 0, 100);
          return 'Imperial relief calms the crowds and honors the purple.';
        },
      },
      {
        label: 'Levy Emergency Grain from Hispania',
        effectSummary: 'Hispania Loyalty -14 • Italia Loyalty +6',
        apply: (s: ImperialState) => {
          s.provinces.hispania.loyalty = clamp(s.provinces.hispania.loyalty - 14, 0, 100);
          s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty + 6, 0, 100);
          return 'Hispanian convoys feed Ravenna at the cost of Iberian goodwill.';
        },
      },
    ],
  },
  {
    id: 'senate_levy',
    title: 'Senators Resist War Contribution',
    provinceId: 'italia',
    description:
      'Wealthy Roman senators shelter their gold on country estates while frontier garrisons beg for pay.',
    choices: [
      {
        label: 'Enforce Imperial Wealth Levy',
        effectSummary: 'Treasury +85 • Italia Loyalty -10 • Stability -5',
        apply: (s: ImperialState) => {
          s.treasury += 85;
          s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty - 10, 0, 100);
          s.stability = clamp(s.stability - 5, 0, 100);
          return 'Tax agents collect chestfuls of gold from reluctant senators.';
        },
      },
      {
        label: 'Offer Honors for Voluntary Loans',
        effectSummary: 'Treasury +40 • Stability +4',
        apply: (s: ImperialState) => {
          s.treasury += 40;
          s.stability = clamp(s.stability + 4, 0, 100);
          return 'A modest sum arrives in exchange for honorary consulships.';
        },
      },
    ],
  },
  {
    id: 'pyrenees_raids',
    title: 'Confederate Warbands Eye Hispania',
    provinceId: 'hispania',
    description:
      'Fast-moving confederate columns probe the Pyrenees passes, threatening Hispania’s unguarded cities and silver mines.',
    choices: [
      {
        label: 'Fortify the Pyrenees Passes',
        effectSummary: 'Treasury -45 • Hispania Threat -16 • Hispania Loyalty +10',
        apply: (s: ImperialState) => {
          s.treasury -= 45;
          s.provinces.hispania.threat = clamp(s.provinces.hispania.threat - 16, 0, 100);
          s.provinces.hispania.loyalty = clamp(s.provinces.hispania.loyalty + 10, 0, 100);
          return 'Mountain garrisons seal the passes before raiders can descend.';
        },
      },
      {
        label: 'Pay Safe-Passage Ransom',
        effectSummary: 'Treasury -30 • Hispania Threat +8 • Inflation +4%',
        apply: (s: ImperialState) => {
          s.treasury -= 30;
          s.provinces.hispania.threat = clamp(s.provinces.hispania.threat + 8, 0, 100);
          s.inflation = clamp(s.inflation + 4, 5, 100);
          return 'Gold buys a brief pause, though warbands linger near the passes.';
        },
      },
    ],
  },
  {
    id: 'eastern_envoy',
    title: 'Envoy from Constantinople',
    description:
      'The Eastern Court offers an emergency shipment of gold solidi—if Ravenna cedes border customs along Illyricum.',
    choices: [
      {
        label: 'Accept Eastern Gold Shipment',
        effectSummary: 'Treasury +95 • Illyricum Loyalty -12 • Stability -3',
        apply: (s: ImperialState) => {
          s.treasury += 95;
          s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty - 12, 0, 100);
          s.stability = clamp(s.stability - 3, 0, 100);
          return 'Constantinople’s solidi refill the Ravenna treasury.';
        },
      },
      {
        label: 'Decline & Assert Western Sovereignty',
        effectSummary: 'Stability +7 • Illyricum Loyalty +8',
        apply: (s: ImperialState) => {
          s.stability = clamp(s.stability + 7, 0, 100);
          s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty + 8, 0, 100);
          return 'Provincial governors applaud Ravenna’s proud independence.';
        },
      },
    ],
  },
];
