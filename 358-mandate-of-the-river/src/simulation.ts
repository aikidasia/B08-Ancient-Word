import {
  DecreeDef,
  DecreeId,
  HazardType,
  PillarAllocations,
  PillarId,
  RunState,
  Season,
  SeasonReport,
} from './types';

export const SEASONS: Season[] = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const TARGET_VICTORY_TURNS = 12;

export const PILLAR_COSTS: Record<PillarId, { bronzePerTier: number; grainPerTier: number }> = {
  flood: { bronzePerTier: 20, grainPerTier: 10 },
  frontier: { bronzePerTier: 20, grainPerTier: 10 },
  relief: { bronzePerTier: 10, grainPerTier: 20 },
};

export const DECREES: Record<DecreeId, DecreeDef> = {
  inspectors: {
    id: 'inspectors',
    name: 'Imperial Inspectors',
    shortDesc: 'Curb corruption, +18 Bronze, +3 Mandate',
    bronzeCost: 10,
    grainCost: 0,
  },
  river_rite: {
    id: 'river_rite',
    name: 'Bronze River Rite',
    shortDesc: 'Calm Water Spirit panic, +10 Dikes, +5 Morale',
    bronzeCost: 15,
    grainCost: 5,
  },
  fair_tax: {
    id: 'fair_tax',
    name: 'Fair Grain Levy',
    shortDesc: '+32 Bronze, +26 Grain (-4 Morale if low)',
    bronzeCost: 0,
    grainCost: 0,
  },
  noble_alliance: {
    id: 'noble_alliance',
    name: 'Noble Alliance',
    shortDesc: '+16 Frontier, +4 Mandate (20 Bronze)',
    bronzeCost: 20,
    grainCost: 0,
  },
  open_granaries: {
    id: 'open_granaries',
    name: 'Open Granaries',
    shortDesc: '+18 Morale, +4 Mandate (22 Grain)',
    bronzeCost: 0,
    grainCost: 22,
  },
  corvee_levees: {
    id: 'corvee_levees',
    name: 'Reinforce Levees',
    shortDesc: '+18 Dikes (15 Grain, -4 Morale)',
    bronzeCost: 5,
    grainCost: 15,
  },
};

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function getSeasonName(seasonIndex: number): Season {
  return SEASONS[((seasonIndex % 4) + 4) % 4];
}

export function computeForecast(turn: number, seasonIndex: number, panic: number): {
  hazard: HazardType;
  label: string;
} {
  const season = getSeasonName(seasonIndex);
  if (season === 'Spring') {
    if (turn >= 5 || panic >= 30) {
      return { hazard: 'water_spirit', label: 'Water-Spirit Rumors' };
    }
    return { hazard: 'river_thaw', label: 'Spring Thaw & Planting' };
  }
  if (season === 'Summer') {
    if (turn >= 6) {
      return { hazard: 'great_monsoon', label: 'Great Summer Monsoon!' };
    }
    return { hazard: 'monsoon', label: 'Summer Monsoon Floods' };
  }
  if (season === 'Autumn') {
    if (turn % 2 === 1) {
      return { hazard: 'drought', label: 'Loess Drought Threat' };
    }
    return { hazard: 'golden_harvest', label: 'Autumn Harvest Watch' };
  }
  return { hazard: 'rival_raids', label: 'Rival States at Pass' };
}

export function pickDecreesForSeason(hazard: HazardType): DecreeId[] {
  switch (hazard) {
    case 'monsoon':
    case 'great_monsoon':
      return ['river_rite', 'corvee_levees', 'fair_tax'];
    case 'drought':
      return ['open_granaries', 'inspectors', 'fair_tax'];
    case 'rival_raids':
      return ['noble_alliance', 'inspectors', 'fair_tax'];
    case 'water_spirit':
      return ['river_rite', 'inspectors', 'corvee_levees'];
    default:
      return ['inspectors', 'river_rite', 'fair_tax'];
  }
}

export function createInitialRunState(): RunState {
  const fc = computeForecast(1, 0, 18);
  const decrees = pickDecreesForSeason(fc.hazard);
  return {
    schemaVersion: 1,
    screen: 'title',
    turn: 1,
    year: 1,
    seasonIndex: 0,
    endless: false,

    mandate: 62,
    lastMandateDelta: 0,
    bronze: 120,
    grain: 110,

    dikes: 68,
    morale: 66,
    frontier: 64,
    corruption: 14,
    panic: 18,

    floodStain: 0,
    score: 0,
    breachesSuffered: 0,
    seasonsSurvived: 0,

    forecast: fc.hazard,
    forecastLabel: fc.label,
    availableDecrees: decrees,
    selectedDecree: decrees[0],
    allocations: { flood: 1, frontier: 1, relief: 1 },
    lastReport: null,
  };
}

export function hydrateRunState(raw: unknown): RunState | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<RunState>;
  if (r.screen === 'gameover') return null;
  const base = createInitialRunState();
  const num = (v: unknown, fallback: number, min = 0, max = 99999) =>
    typeof v === 'number' && Number.isFinite(v) ? clamp(v, min, max) : fallback;

  const turn = num(r.turn, base.turn, 1, 999);
  const seasonIndex = num(r.seasonIndex, (turn - 1) % 4, 0, 3);
  const panic = num(r.panic, base.panic, 0, 100);
  const fc = computeForecast(turn, seasonIndex, panic);
  const decrees = pickDecreesForSeason(fc.hazard);
  const selectedDecree =
    r.selectedDecree && decrees.includes(r.selectedDecree) ? r.selectedDecree : decrees[0];

  const alloc = r.allocations && typeof r.allocations === 'object' ? r.allocations : base.allocations;

  return {
    ...base,
    screen: 'playing',
    turn,
    year: Math.floor((turn - 1) / 4) + 1,
    seasonIndex,
    endless: Boolean(r.endless),
    mandate: num(r.mandate, base.mandate, 1, 100),
    lastMandateDelta: num(r.lastMandateDelta, 0, -100, 100),
    bronze: num(r.bronze, base.bronze, 0, 999),
    grain: num(r.grain, base.grain, 0, 999),
    dikes: num(r.dikes, base.dikes, 0, 100),
    morale: num(r.morale, base.morale, 0, 100),
    frontier: num(r.frontier, base.frontier, 0, 100),
    corruption: num(r.corruption, base.corruption, 0, 100),
    panic,
    floodStain: num(r.floodStain, 0, 0, 1),
    score: num(r.score, 0, 0, 999999),
    breachesSuffered: num(r.breachesSuffered, 0, 0, 999),
    seasonsSurvived: num(r.seasonsSurvived, Math.max(0, turn - 1), 0, 999),
    forecast: fc.hazard,
    forecastLabel: fc.label,
    availableDecrees: decrees,
    selectedDecree,
    allocations: {
      flood: num(alloc.flood, 1, 0, 3),
      frontier: num(alloc.frontier, 1, 0, 3),
      relief: num(alloc.relief, 1, 0, 3),
    },
    lastReport: null,
  };
}

export function getTotalCosts(allocations: PillarAllocations, decreeId: DecreeId): {
  bronze: number;
  grain: number;
} {
  const dec = DECREES[decreeId];
  const bronze =
    allocations.flood * PILLAR_COSTS.flood.bronzePerTier +
    allocations.frontier * PILLAR_COSTS.frontier.bronzePerTier +
    allocations.relief * PILLAR_COSTS.relief.bronzePerTier +
    dec.bronzeCost;
  const grain =
    allocations.flood * PILLAR_COSTS.flood.grainPerTier +
    allocations.frontier * PILLAR_COSTS.frontier.grainPerTier +
    allocations.relief * PILLAR_COSTS.relief.grainPerTier +
    dec.grainCost;
  return { bronze, grain };
}

export function canAfford(
  state: RunState,
  allocations: PillarAllocations,
  decreeId: DecreeId
): boolean {
  const costs = getTotalCosts(allocations, decreeId);
  return costs.bronze <= state.bronze && costs.grain <= state.grain;
}

export function trimAllocationsToBudget(state: RunState): void {
  const pillars: PillarId[] = ['flood', 'frontier', 'relief'];
  let guard = 20;
  while (!canAfford(state, state.allocations, state.selectedDecree) && guard-- > 0) {
    // Reduce highest tier pillar first
    pillars.sort((a, b) => state.allocations[b] - state.allocations[a]);
    const highest = pillars[0];
    if (state.allocations[highest] > 0) {
      state.allocations[highest] -= 1;
    } else {
      // Fall back to fair_tax or cheapest decree
      state.selectedDecree = 'fair_tax';
      break;
    }
  }
}

export function resolveSeason(state: RunState): SeasonReport {
  trimAllocationsToBudget(state);
  const season = getSeasonName(state.seasonIndex);
  const hazard = state.forecast;
  const costs = getTotalCosts(state.allocations, state.selectedDecree);

  let bronze = state.bronze - costs.bronze;
  let grain = state.grain - costs.grain;
  let dikes = state.dikes;
  let morale = state.morale;
  let frontier = state.frontier;
  let corruption = state.corruption;
  let panic = state.panic;
  let mandate = state.mandate;
  let floodStain = state.floodStain;

  const startMandate = state.mandate;
  const startDikes = state.dikes;
  const startMorale = state.morale;
  const startFrontier = state.frontier;

  // 1. Apply Pillar Investments
  const panicPenalty = panic >= 45 ? 0.72 : 1.0;
  dikes += Math.round(state.allocations.flood * 11 * panicPenalty) - 7;
  if (state.allocations.flood >= 2) panic -= 8;
  else if (state.allocations.flood === 0) panic += 9;

  frontier += state.allocations.frontier * 11 - 6;
  morale += state.allocations.relief * 11 - 6;

  // 2. Apply Seasonal Decree
  let decreeNote = '';
  switch (state.selectedDecree) {
    case 'inspectors':
      corruption -= 10;
      bronze += 18;
      mandate += 3;
      decreeNote = 'Imperial Inspectors audited local magistrates and recovered embezzled bronze.';
      break;
    case 'river_rite':
      panic -= 24;
      dikes += 10;
      morale += 5;
      decreeNote = 'Bronze ding vessels resounded along the banks, calming rumors of the River Spirit.';
      break;
    case 'fair_tax':
      bronze += 32;
      grain += 26;
      if (morale < 55) morale -= 5;
      else morale -= 2;
      decreeNote = 'Measured grain levies replenished the royal storehouses.';
      break;
    case 'noble_alliance':
      frontier += 16;
      mandate += 4;
      decreeNote = 'Vassal lords pledged chariots and spears to guard the northern passes.';
      break;
    case 'open_granaries':
      morale += 18;
      mandate += 4;
      decreeNote = 'Royal granaries opened to the counties, quieting hunger and unrest.';
      break;
    case 'corvee_levees':
      dikes += 18;
      morale -= 4;
      decreeNote = 'Labor battalions reinforced the earthen levees with timber pilings.';
      break;
  }

  // 3. Evaluate Seasonal Hazard
  let headline = `${season} Council Concluded`;
  let narrative = decreeNote;
  let dikeBreached = false;

  if (hazard === 'monsoon' || hazard === 'great_monsoon') {
    const threshold = hazard === 'great_monsoon' ? 68 : 56;
    const riverSurge = hazard === 'great_monsoon' ? 18 : 13;
    if (dikes < threshold) {
      dikeBreached = true;
      state.breachesSuffered += 1;
      const deficit = threshold - dikes;
      dikes -= Math.round(riverSurge * 0.8);
      grain = Math.max(0, grain - (22 + Math.round(deficit * 0.4)));
      morale -= 14;
      mandate -= hazard === 'great_monsoon' ? 16 : 12;
      panic += 18;
      floodStain = clamp(Math.max(floodStain, 0.58 + deficit * 0.012), 0.55, 1.0);
      headline = 'Dikes Breached by Summer Monsoon!';
      narrative = `Rushing yellow floodwaters tore through underfunded levees, staining the valley records in dark ink and sweeping away granary stores. ${decreeNote}`;
    } else {
      dikes -= Math.round(riverSurge * 0.55);
      mandate += 5;
      floodStain = Math.max(0, floodStain - 0.35);
      headline = 'Monsoon Contained — Dikes Held Firm';
      narrative = `Swollen summer currents battered the embankments, yet Zhou timber and stone revetments held fast. ${decreeNote}`;
    }
  } else if (hazard === 'drought') {
    if (state.allocations.relief === 0 && state.selectedDecree !== 'open_granaries') {
      morale -= 16;
      grain = Math.max(0, grain - 16);
      mandate -= 11;
      headline = 'Loess Drought & Peasant Unrest';
      narrative = `Parched fields cracked beneath dry winds; neglected relief sparked rebellious murmurs across the valley. ${decreeNote}`;
    } else {
      grain = Math.max(0, grain - 6);
      morale += 3;
      mandate += 3;
      headline = 'Drought Weathered Through Relief';
      narrative = `Though autumn rains failed, timely grain distribution kept the counties loyal to Zhou. ${decreeNote}`;
    }
    floodStain = Math.max(0, floodStain - 0.3);
  } else if (hazard === 'rival_raids') {
    const passThreshold = 58;
    if (frontier < passThreshold) {
      frontier -= 10;
      bronze = Math.max(0, bronze - 18);
      morale -= 7;
      mandate -= 11;
      headline = 'Rival States Raided the Frontier!';
      narrative = `Sensing weakness at the mountain passes, rival lords raided border towns and questioned Zhou's Mandate. ${decreeNote}`;
    } else {
      frontier -= 5;
      mandate += 5;
      headline = 'Frontier Passes Held Secure';
      narrative = `Watchtower beacons and disciplined garrisons deterred rival states from crossing the border. ${decreeNote}`;
    }
    floodStain = Math.max(0, floodStain - 0.25);
  } else if (hazard === 'water_spirit') {
    if (panic > 38) {
      morale -= 9;
      dikes -= 6;
      mandate -= 6;
      headline = 'Water-Spirit Legends Spark Panic';
      narrative = `Rumors of an angered River Spirit frightened levee crews away from the banks. ${decreeNote}`;
    } else {
      mandate += 3;
      headline = 'River Valley Calm & Orderly';
      narrative = `Orderly rites and steady stewardship quelled superstitions along the dikes. ${decreeNote}`;
    }
    floodStain = Math.max(0, floodStain - 0.25);
  } else {
    // river_thaw or golden_harvest
    if (hazard === 'golden_harvest') {
      const bonusGrain = dikes >= 55 ? 28 : 12;
      grain += bonusGrain;
      mandate += 4;
      headline = 'Bountiful Autumn Harvest';
      narrative = `Intact levees protected the terraced loess fields, filling imperial granaries with +${bonusGrain} Grain. ${decreeNote}`;
    } else {
      mandate += 2;
      headline = 'Spring Planting Along the Yellow River';
      narrative = `Snowmelt swelled the river gently as farmers sowed millet along the valley terraces. ${decreeNote}`;
    }
    floodStain = Math.max(0, floodStain - 0.25);
  }

  // 4. Passive Equilibrium & Seasonal Income
  dikes = clamp(dikes, 0, 100);
  morale = clamp(morale, 0, 100);
  frontier = clamp(frontier, 0, 100);
  corruption = clamp(corruption + (state.selectedDecree === 'inspectors' ? 0 : 2), 0, 60);
  panic = clamp(panic, 0, 100);

  // Mandate equilibrium drift based on the 3 pillars
  const avgStability = (dikes + morale + frontier) / 3;
  if (avgStability >= 70) mandate += 4;
  else if (avgStability < 45) mandate -= 6;
  if (morale < 35) mandate -= 5; // Rebellion risk
  if (corruption > 35) mandate -= 3;

  mandate = clamp(Math.round(mandate), 0, 100);

  // Seasonal Treasury & Granary replenishment
  const bronzeIncome = Math.max(22, Math.round(44 * (1 - corruption / 140) + (morale >= 60 ? 8 : 0)));
  const grainIncome = season === 'Autumn' ? 54 : season === 'Winter' ? 24 : 38;
  bronze = clamp(Math.round(bronze + bronzeIncome), 0, 320);
  grain = clamp(Math.round(grain + grainIncome), 0, 320);

  const mandateDelta = mandate - startMandate;
  state.mandate = mandate;
  state.lastMandateDelta = mandateDelta;
  state.bronze = bronze;
  state.grain = grain;
  state.dikes = dikes;
  state.morale = morale;
  state.frontier = frontier;
  state.corruption = corruption;
  state.panic = panic;
  state.floodStain = floodStain;
  state.seasonsSurvived += 1;
  state.score += Math.max(0, mandate * 10 + (dikeBreached ? 0 : 120));

  const fmt = (n: number) => (n >= 0 ? `+${n}` : `${n}`);
  const deltas: SeasonReport['deltas'] = [
    { label: 'Mandate', value: fmt(mandateDelta), positive: mandateDelta >= 0 },
    { label: 'Dikes', value: `${fmt(dikes - startDikes)}%`, positive: dikes >= startDikes },
    { label: 'Morale', value: `${fmt(morale - startMorale)}%`, positive: morale >= startMorale },
    { label: 'Frontier', value: `${fmt(frontier - startFrontier)}%`, positive: frontier >= startFrontier },
    { label: 'Income', value: `+${bronzeIncome}B +${grainIncome}G`, positive: true },
  ];

  const report: SeasonReport = {
    turn: state.turn,
    year: state.year,
    season,
    headline,
    narrative,
    hazard,
    dikeBreached,
    mandateDelta,
    deltas,
  };
  state.lastReport = report;

  // Check end conditions or advance turn
  if (state.mandate <= 0) {
    state.screen = 'gameover';
  } else if (!state.endless && state.turn >= TARGET_VICTORY_TURNS) {
    state.screen = 'victory';
  } else {
    state.turn += 1;
    state.seasonIndex = (state.seasonIndex + 1) % 4;
    state.year = Math.floor((state.turn - 1) / 4) + 1;
    const nextFc = computeForecast(state.turn, state.seasonIndex, state.panic);
    state.forecast = nextFc.hazard;
    state.forecastLabel = nextFc.label;
    state.availableDecrees = pickDecreesForSeason(nextFc.hazard);
    state.selectedDecree = state.availableDecrees[0];
    trimAllocationsToBudget(state);
    state.screen = 'chronicle';
  }

  return report;
}
