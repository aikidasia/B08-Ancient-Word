import { OratoryTactic, PolicyCard, PowerVacuumEvent } from '../types';

export const POLICY_POOL: PolicyCard[] = [
  {
    id: 'naval_expedition_aegean',
    title: 'Aegean Trireme Expedition',
    category: 'naval',
    cost: 12,
    summary: 'Dispatch 40 triremes to secure island trade lanes and deter Spartan raids.',
    historicalNote: 'Athens relied on citizen rowers (thetes) and naval leagues to counter Sparta’s land hoplite army.',
    isNavalExpedition: true,
    factionBias: { merchants: 14, sailors: 22, farmers: -10 },
    onPass: { fleet: 16, sparta: -12, merchants: 8, sailors: 10, farmers: -4 },
    onFail: { fleet: -14, grain: -14, sparta: 15, merchants: -8, sailors: -8 },
  },
  {
    id: 'naval_expedition_corinth',
    title: 'Corinthian Gulf Naval Sweep',
    category: 'naval',
    cost: 14,
    summary: 'Project Athenian naval power near Peloponnesian harbors to protect grain convoys.',
    historicalNote: 'When the Athenian Assembly refused fleet funding, Spartan allies swiftly cut off maritime commerce.',
    isNavalExpedition: true,
    factionBias: { merchants: 12, sailors: 20, farmers: -12 },
    onPass: { fleet: 18, grain: 6, sparta: -14, sailors: 12, merchants: 6, farmers: -5 },
    onFail: { fleet: -15, grain: -14, sparta: 16, merchants: -10, farmers: -6 },
  },
  {
    id: 'naval_shipyards',
    title: 'Piraeus Dockyard Refit',
    category: 'naval',
    cost: 10,
    summary: 'Fund timber imports and shipwright wages to keep trireme hulls seaworthy.',
    historicalNote: 'The fortified harbor of Piraeus linked Athens directly to Aegean trade and grain shipments.',
    factionBias: { merchants: 14, sailors: 16, farmers: -4 },
    onPass: { fleet: 14, merchants: 6, sailors: 8, sparta: -6 },
  },
  {
    id: 'grain_pontic_convoy',
    title: 'Black Sea Grain Convoy',
    category: 'grain',
    cost: 10,
    summary: 'Escort merchant grain ships from the Pontus to refill Athens’ public granaries.',
    historicalNote: 'Attica’s rocky soil could not feed Athens alone; imported Black Sea grain was vital for survival.',
    factionBias: { merchants: 16, sailors: 8, farmers: 4 },
    onPass: { grain: 22, fleet: 4, merchants: 8, sailors: 6 },
  },
  {
    id: 'grain_eleusis_reserve',
    title: 'Eleusis Harvest Reserve',
    category: 'grain',
    cost: 8,
    summary: 'Pay Attic farmers fair silver rates to store surplus barley for winter shortages.',
    historicalNote: 'Supporting local Attic smallholders stabilized food prices and strengthened farmer loyalty.',
    factionBias: { merchants: -4, sailors: 4, farmers: 22 },
    onPass: { grain: 18, farmers: 12, sailors: 4 },
  },
  {
    id: 'grain_price_commission',
    title: 'Sitophylakes Grain Wardens',
    category: 'grain',
    cost: 5,
    summary: 'Appoint elected grain wardens to curb hoarding and stabilize bread prices.',
    historicalNote: 'Athenian democracy used elected market officials (sitophylakes) to prevent grain profiteering.',
    factionBias: { merchants: -10, sailors: 14, farmers: 12 },
    onPass: { grain: 14, sailors: 8, farmers: 6, merchants: -6 },
  },
  {
    id: 'festival_dionysia',
    title: 'Grand City Dionysia',
    category: 'festival',
    cost: 14,
    summary: 'Sponsor tragic plays, choruses, and public feasts—huge crowd appeal, risky if grain is low.',
    historicalNote: 'Civic festivals united the demos, but lavish spending without grain security emptied the treasury.',
    isPopulist: true,
    factionBias: { merchants: 8, sailors: 18, farmers: 14 },
    onPass: { merchants: 8, sailors: 12, farmers: 10, sparta: 4 },
  },
  {
    id: 'festival_panathenaea',
    title: 'Panathenaic Games & Banquet',
    category: 'festival',
    cost: 16,
    summary: 'Celebrate Athena with athletic prizes and olive-oil amphorae for all citizens.',
    historicalNote: 'Populist banquets won swift applause on the Pnyx, yet drained silver needed for grain and ships.',
    isPopulist: true,
    factionBias: { merchants: 10, sailors: 16, farmers: 16 },
    onPass: { merchants: 10, sailors: 12, farmers: 12, grain: -4 },
  },
  {
    id: 'festival_theoric',
    title: 'Theoric Theater Stipend',
    category: 'festival',
    cost: 11,
    summary: 'Distribute two-obol theater grants so poorer citizens can attend civic performances.',
    historicalNote: 'Debates over spending surplus silver on theater funds vs. naval defense defined Athenian politics.',
    isPopulist: true,
    factionBias: { merchants: -4, sailors: 22, farmers: 10 },
    onPass: { sailors: 14, farmers: 8, fleet: -4 },
  },
  {
    id: 'civic_metic_charter',
    title: 'Metic Merchant Trade Charter',
    category: 'civic',
    cost: 0,
    summary: 'Lower harbor dues for resident foreigners (metics) without extending Assembly voting rights.',
    historicalNote: 'In Athens, only adult male citizens voted at the Pnyx; metics paid taxes and drove commerce.',
    factionBias: { merchants: 22, sailors: 2, farmers: -10 },
    onPass: { treasury: 16, fleet: 6, merchants: 12, farmers: -6 },
  },
  {
    id: 'civic_citizenship_roll',
    title: 'Strict Citizenship Scrutiny',
    category: 'civic',
    cost: 4,
    summary: 'Affirm that only men with two Athenian-born parents may vote on the Pnyx.',
    historicalNote: 'Historical Athenian democracy was direct for citizens, yet excluded women, metics, and enslaved people.',
    factionBias: { merchants: -12, sailors: 6, farmers: 20 },
    onPass: { treasury: 6, farmers: 12, sailors: 4, merchants: -10 },
  },
  {
    id: 'civic_silver_mines',
    title: 'Laurion Silver Lease',
    category: 'civic',
    cost: 0,
    summary: 'Auction fresh silver-mining leases at Laurion to replenish the state treasury.',
    historicalNote: 'Laurion’s silver veins funded both Athens’ trireme navy and its marble civic monuments.',
    factionBias: { merchants: 14, sailors: 4, farmers: 2 },
    onPass: { treasury: 20, merchants: 6, farmers: -4, sparta: 4 },
  },
  {
    id: 'civic_harbor_tariff',
    title: 'Aegean Port Levy',
    category: 'civic',
    cost: 0,
    summary: 'Collect a 2% customs duty on luxury amphorae and wine entering Piraeus.',
    historicalNote: 'Unlike Sparta’s iron-bar isolation, Athens financed democracy through bustling maritime tariffs.',
    factionBias: { merchants: -14, sailors: 10, farmers: 10 },
    onPass: { treasury: 18, merchants: -8, sailors: 4, farmers: 4 },
  },
  {
    id: 'sparta_long_walls',
    title: 'Reinforce the Long Walls',
    category: 'sparta',
    cost: 12,
    summary: 'Strengthen the stone corridor linking Athens to Piraeus against Spartan land sieges.',
    historicalNote: 'The Long Walls let Athens survive Spartan invasions as long as its fleet kept grain ships flowing.',
    factionBias: { merchants: 8, sailors: 12, farmers: -6 },
    onPass: { sparta: -15, fleet: 6, grain: 6, farmers: -4 },
  },
  {
    id: 'sparta_diplomacy_envoy',
    title: 'Envoy to the Spartan Gerousia',
    category: 'sparta',
    cost: 6,
    summary: 'Negotiate a seasonal olive-harvest truce with Sparta’s council of 28 elders.',
    historicalNote: 'While Athens voted openly in the Assembly, Spartan policy was controlled by two kings, Ephors, and the Gerousia.',
    factionBias: { merchants: 8, sailors: -12, farmers: 20 },
    onPass: { sparta: -14, grain: 8, farmers: 10, sailors: -8 },
  },
  {
    id: 'naval_blockade_relief',
    title: 'Trireme Convoy Escort',
    category: 'naval',
    cost: 11,
    summary: 'Send fast triremes to break Spartan-allied privateers and keep maritime trade open.',
    historicalNote: 'Naval consensus kept Athens’ commercial lifelines open when land roads were threatened.',
    isNavalExpedition: true,
    factionBias: { merchants: 18, sailors: 16, farmers: -6 },
    onPass: { fleet: 15, grain: 10, sparta: -10, merchants: 10, sailors: 8 },
    onFail: { fleet: -14, grain: -14, sparta: 14, merchants: -10 },
  },
];

export const ORATORY_TACTICS: OratoryTactic[] = [
  {
    id: 'appeal_demos',
    label: 'Appeal to the Demos',
    cost: 0,
    waterCost: 1,
    desc: 'Rally citizens who favor this decree (+12% Yes).',
    apply: (policy) => {
      let best: 'merchants' | 'sailors' | 'farmers' = 'merchants';
      let maxB = -999;
      (['merchants', 'sailors', 'farmers'] as const).forEach((f) => {
        if (policy.factionBias[f] > maxB) {
          maxB = policy.factionBias[f];
          best = f;
        }
      });
      return {
        yesBonus: 12,
        favoredFaction: best,
        feedback: `Your speech rallies the ${best} on the Pnyx (+12% Yes).`,
      };
    },
  },
  {
    id: 'civic_stipend',
    label: 'Assembly Stipend',
    cost: 8,
    waterCost: 1,
    desc: 'Pay 8 Drachmae to sway undecided citizens (+17% Yes).',
    apply: () => ({
      yesBonus: 17,
      feedback: 'Assembly attendance stipends draw eager voters (+17% Yes).',
    }),
  },
  {
    id: 'solon_law',
    label: "Invoke Solon's Law",
    cost: 0,
    waterCost: 1,
    desc: 'Appeal to constitutional balance (+10% Yes, -3 Spartan Threat).',
    apply: () => ({
      yesBonus: 10,
      spartaDelta: -3,
      feedback: 'Citing Solon’s balanced laws calms factional anger (+10% Yes).',
    }),
  },
  {
    id: 'contrast_sparta',
    label: 'Challenge Sparta',
    cost: 0,
    waterCost: 1,
    desc: 'Contrast Athenian liberty with Spartan oligarchy (+15% on Naval/Sparta, +8% else).',
    apply: (policy) => {
      const strong = policy.category === 'naval' || policy.category === 'sparta';
      return {
        yesBonus: strong ? 15 : 8,
        spartaDelta: -4,
        feedback: strong
          ? 'Citizens roar in defense of Athenian liberty against Sparta (+15% Yes)!'
          : 'Pride in open debate lifts the Assembly (+8% Yes).',
      };
    },
  },
];

export const POWER_VACUUM_EVENTS: PowerVacuumEvent[] = [
  {
    title: 'Power Vacuum After Ostracism!',
    description:
      'With a prominent leader exiled by pottery shards, an ambitious young demagogue demands emergency authority over the Pnyx agenda.',
    choices: [
      {
        label: 'Share Council Oversight',
        desc: 'Pay 10 Drachmae to form a rotating citizen committee (+6 all factions).',
        effects: { treasury: -10, merchants: 6, sailors: 6, farmers: 6 },
        resultText: 'Rotating citizen committees steady the Assembly and curb demagoguery.',
      },
      {
        label: 'Let Rival Factions Compete',
        desc: 'Save silver, but fierce debate slows defenses (+8 Spartan Threat, +6 Treasury).',
        effects: { treasury: 6, sparta: 8, sailors: -5, farmers: -5 },
        resultText: 'Factional rivalry fills the void; Spartan scouts note Athens’ distraction.',
      },
    ],
  },
  {
    title: 'Unexpected Leadership Demand',
    description:
      'Following the ostracism, the vacated faction demands immediate grain guarantees before cooperating with rival blocs.',
    choices: [
      {
        label: 'Release Emergency Grain',
        desc: 'Distribute 10 Grain from reserves to restore civic trust (+8 all factions).',
        effects: { grain: -10, merchants: 8, sailors: 8, farmers: 8 },
        resultText: 'Generous grain rations heal the Assembly rift after the banishment.',
      },
      {
        label: 'Stand Firm on Procedure',
        desc: 'Preserve grain, but rivals press harder (+6 Fleet, -8 Farmers, -6 Sailors).',
        effects: { fleet: 6, farmers: -8, sailors: -6 },
        resultText: 'Strict adherence to Assembly rules holds the granary, though tempers simmer.',
      },
    ],
  },
];

export const ATHENS_VS_SPARTA_NOTES: string[] = [
  'Direct Democracy: Adult male citizens debated and voted directly on the Pnyx—no elected representatives stood between them and law.',
  'Spartan Oligarchy: Sparta vested power in two hereditary kings, five Ephors, and a 28-elder Gerousia chosen for life.',
  'Citizenship Limits: Athenian democracy was revolutionary yet limited—women, resident metics, and enslaved people could not vote.',
  'Ostracism Safeguard: Athenians scratched names on pottery shards (ostraka) to exile any leader suspected of aiming for tyranny.',
  'Sea Power vs. Land Power: Athens relied on trireme fleets and Black Sea grain; Sparta relied on land hoplites and helot agriculture.',
];
