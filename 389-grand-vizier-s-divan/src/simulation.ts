import {
  COSTS,
  COURT_EVENTS,
  INITIAL_PROVINCES,
  MAX_TURNS,
  START_YEAR,
  TAX_FARM_LOYALTY_DELTA,
  TAX_FARM_MULTIPLIER,
  YEARS_PER_TURN,
} from './data';
import type {
  CharterType,
  EmpireGameState,
  ProvinceState,
  TaxFarmLevel,
  TurnSummary,
  UprisingAction,
  VictoryEvaluation,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function createInitialState(): EmpireGameState {
  const provinces: ProvinceState[] = INITIAL_PROVINCES.map((cfg) => ({
    ...cfg,
    loyalty: cfg.initialLoyalty,
    prosperity: cfg.initialProsperity,
    taxFarm: cfg.initialTaxFarm,
    charter: cfg.initialCharter,
    portModernized: cfg.initialPortModernized,
    artilleryBattery: cfg.initialArtilleryBattery,
    uprising: false,
    blockadeTurns: 0,
    foreignMeddling: cfg.initialMeddling,
    corruptTaxFarm: false,
    actedThisTurn: false,
  }));

  return {
    screen: 'title',
    turn: 1,
    maxTurns: MAX_TURNS,
    year: START_YEAR,
    treasury: 220,
    stability: 76,
    artilleryStrength: 42,
    atlanticShiftPct: 5,
    score: 0,
    selectedProvinceId: null,
    provinces,
    activeEvent: null,
    usedEventIds: [],
    lastTurnSummary: null,
    victory: null,
    paused: false,
  };
}

export function calcProvinceIncome(
  p: ProvinceState,
  atlanticShiftPct: number
): { tax: number; overland: number; maritime: number; total: number } {
  if (p.uprising) {
    return { tax: 0, overland: 0, maritime: 0, total: 0 };
  }
  const prosperityFactor = 0.55 + (p.prosperity / 100) * 0.65;
  const charterTaxBonus = p.charter === 'centralized' ? 1.2 : 0.96;
  const corruptionPenalty = p.corruptTaxFarm ? 0.72 : 1.0;
  const tax = Math.round(
    p.baseTax * TAX_FARM_MULTIPLIER[p.taxFarm] * prosperityFactor * charterTaxBonus * corruptionPenalty
  );

  const overlandFactor = 1 - atlanticShiftPct / 100;
  const blockadeFactor = p.blockadeTurns > 0 ? 0.3 : 1.0;
  const overland = Math.round(p.baseOverlandTrade * overlandFactor * prosperityFactor * blockadeFactor);

  const portBonus = p.portModernized ? 1.9 : 1.0;
  const maritime = Math.round(p.baseMaritimeTrade * portBonus * prosperityFactor * blockadeFactor);

  return { tax, overland, maritime, total: tax + overland + maritime };
}

export function calcProjectedEconomy(state: EmpireGameState): {
  taxIncome: number;
  overlandIncome: number;
  maritimeIncome: number;
  tradeIncome: number;
  upkeep: number;
  netGold: number;
} {
  let taxIncome = 0;
  let overlandIncome = 0;
  let maritimeIncome = 0;
  let batteries = 0;
  let ports = 0;

  for (const p of state.provinces) {
    const inc = calcProvinceIncome(p, state.atlanticShiftPct);
    taxIncome += inc.tax;
    overlandIncome += inc.overland;
    maritimeIncome += inc.maritime;
    if (p.artilleryBattery) batteries += 1;
    if (p.portModernized) ports += 1;
  }

  const upkeep = 395 + batteries * 10 + ports * 6 + Math.round(state.artilleryStrength * 0.65);
  const tradeIncome = overlandIncome + maritimeIncome;
  const netGold = taxIncome + tradeIncome - upkeep;

  return { taxIncome, overlandIncome, maritimeIncome, tradeIncome, upkeep, netGold };
}

export function getProvince(state: EmpireGameState, id: string | null): ProvinceState | null {
  if (!id) return null;
  return state.provinces.find((p) => p.id === id) ?? null;
}

export function setTaxFarm(
  state: EmpireGameState,
  provinceId: string,
  level: TaxFarmLevel
): { ok: boolean; message: string } {
  const p = getProvince(state, provinceId);
  if (!p) return { ok: false, message: 'Province not found.' };
  if (p.taxFarm === level) return { ok: false, message: 'Tax farm already at this level.' };
  const prev = p.taxFarm;
  p.taxFarm = level;
  if (level > prev) {
    p.loyalty = clamp(p.loyalty - 3, 0, 100);
  } else {
    p.loyalty = clamp(p.loyalty + 3, 0, 100);
    if (level <= 1) p.corruptTaxFarm = false;
  }
  return { ok: true, message: `Updated ${p.name} tax farm.` };
}

export function setCharter(
  state: EmpireGameState,
  provinceId: string,
  charter: CharterType
): { ok: boolean; message: string } {
  const p = getProvince(state, provinceId);
  if (!p) return { ok: false, message: 'Province not found.' };
  if (p.charter === charter) return { ok: false, message: 'Charter already active.' };
  p.charter = charter;
  if (charter === 'tolerant') {
    p.loyalty = clamp(p.loyalty + 6, 0, 100);
    state.stability = clamp(state.stability + 2, 0, 100);
    return { ok: true, message: `Sealed Tolerant Millet Charter in ${p.name}.` };
  } else {
    p.loyalty = clamp(p.loyalty - 6, 0, 100);
    return { ok: true, message: `Imposed Centralized Decree in ${p.name}.` };
  }
}

export function modernizePort(
  state: EmpireGameState,
  provinceId: string
): { ok: boolean; message: string } {
  const p = getProvince(state, provinceId);
  if (!p) return { ok: false, message: 'Province not found.' };
  if (!p.coastal) return { ok: false, message: `${p.name} is landlocked.` };
  if (p.portModernized) return { ok: false, message: 'Trade port already modernized.' };
  if (p.uprising) return { ok: false, message: 'Pacify uprising before modernizing.' };
  if (state.treasury < COSTS.modernizePort) {
    return { ok: false, message: `Requires ${COSTS.modernizePort} Gold.` };
  }
  state.treasury -= COSTS.modernizePort;
  p.portModernized = true;
  p.prosperity = clamp(p.prosperity + 8, 0, 100);
  p.loyalty = clamp(p.loyalty + 5, 0, 100);
  state.score += 120;
  return { ok: true, message: `Modernized maritime trade port in ${p.name}!` };
}

export function modernizeArtillery(
  state: EmpireGameState,
  provinceId: string
): { ok: boolean; message: string } {
  const p = getProvince(state, provinceId);
  if (!p) return { ok: false, message: 'Province not found.' };
  if (p.artilleryBattery) return { ok: false, message: 'Frontier artillery battery already stationed.' };
  if (p.uprising) return { ok: false, message: 'Pacify uprising before fortifying.' };
  if (state.treasury < COSTS.modernizeArtillery) {
    return { ok: false, message: `Requires ${COSTS.modernizeArtillery} Gold.` };
  }
  state.treasury -= COSTS.modernizeArtillery;
  p.artilleryBattery = true;
  state.artilleryStrength = clamp(state.artilleryStrength + 15, 0, 100);
  if (p.foreignMeddling) {
    p.foreignMeddling = false;
  }
  state.score += 120;
  return { ok: true, message: `Established Imperial Artillery Battery in ${p.name}!` };
}

export function deployCovertIntrigue(
  state: EmpireGameState,
  provinceId: string
): { ok: boolean; message: string } {
  const p = getProvince(state, provinceId);
  if (!p) return { ok: false, message: 'Province not found.' };
  if (!p.foreignMeddling) return { ok: false, message: 'No foreign meddling detected here.' };
  if (state.treasury < COSTS.covertIntrigue) {
    return { ok: false, message: `Requires ${COSTS.covertIntrigue} Gold.` };
  }
  state.treasury -= COSTS.covertIntrigue;
  p.foreignMeddling = false;
  p.loyalty = clamp(p.loyalty + 10, 0, 100);
  state.stability = clamp(state.stability + 4, 0, 100);
  state.score += 90;
  return { ok: true, message: `Regional proxies expelled foreign agents from ${p.name}!` };
}

export function resolveUprising(
  state: EmpireGameState,
  provinceId: string,
  action: UprisingAction
): { ok: boolean; message: string; sfx: 'seal' | 'cannon' | 'scroll' } {
  const p = getProvince(state, provinceId);
  if (!p) return { ok: false, message: 'Province not found.', sfx: 'seal' };
  if (!p.uprising) return { ok: false, message: 'Province is not in uprising.', sfx: 'seal' };

  if (action === 'envoys') {
    if (state.treasury < COSTS.sendEnvoys) {
      return { ok: false, message: `Requires ${COSTS.sendEnvoys} Gold.`, sfx: 'seal' };
    }
    state.treasury -= COSTS.sendEnvoys;
    p.uprising = false;
    p.blockadeTurns = 0;
    p.loyalty = clamp(p.loyalty + 35, 0, 100);
    p.charter = 'tolerant';
    state.stability = clamp(state.stability + 5, 0, 100);
    state.score += 100;
    return {
      ok: true,
      message: `Diplomatic envoys restored peaceful harmony in ${p.name}.`,
      sfx: 'seal',
    };
  }

  if (action === 'artillery') {
    if (state.artilleryStrength < COSTS.marchArtilleryReq) {
      return {
        ok: false,
        message: `Requires Artillery Strength ≥ ${COSTS.marchArtilleryReq}.`,
        sfx: 'seal',
      };
    }
    if (state.treasury < COSTS.marchArtilleryCost) {
      return { ok: false, message: `Requires ${COSTS.marchArtilleryCost} Gold.`, sfx: 'seal' };
    }
    state.treasury -= COSTS.marchArtilleryCost;
    state.artilleryStrength = clamp(state.artilleryStrength - 8, 0, 100);
    p.uprising = false;
    p.blockadeTurns = 0;
    p.loyalty = clamp(p.loyalty + 24, 0, 100);
    p.prosperity = clamp(p.prosperity - 14, 20, 100);
    state.score += 75;
    return {
      ok: true,
      message: `Imperial artillery crushed the rebellion in ${p.name}, scarring local prosperity.`,
      sfx: 'cannon',
    };
  }

  // Economic blockade
  if (state.treasury < COSTS.economicBlockade) {
    return { ok: false, message: `Requires ${COSTS.economicBlockade} Gold.`, sfx: 'seal' };
  }
  if (p.blockadeTurns > 0) {
    return { ok: false, message: `${p.name} is already under economic blockade.`, sfx: 'scroll' };
  }
  state.treasury -= COSTS.economicBlockade;
  p.blockadeTurns = 2;
  p.loyalty = clamp(p.loyalty + 10, 0, 100);
  return {
    ok: true,
    message: `Enforced economic blockade on ${p.name}; rebellion will starve out over 2 turns.`,
    sfx: 'scroll',
  };
}

export function evaluateEndgame(state: EmpireGameState, won: boolean, reason: string): VictoryEvaluation {
  const modernizedPorts = state.provinces.filter((p) => p.portModernized).length;
  const artilleryBatteries = state.provinces.filter((p) => p.artilleryBattery).length;
  const tolerantProvinces = state.provinces.filter((p) => p.charter === 'tolerant').length;
  const avgLoyalty =
    state.provinces.reduce((sum, p) => sum + p.loyalty, 0) / state.provinces.length;

  const legitimacyScore = Math.round(
    state.stability * 8 +
      avgLoyalty * 6 +
      modernizedPorts * 160 +
      artilleryBatteries * 120 +
      tolerantProvinces * 55 +
      Math.max(0, state.treasury) * 1.5
  );

  let grade: VictoryEvaluation['grade'] = 'F';
  if (won) {
    if (legitimacyScore >= 1850) grade = 'S';
    else if (legitimacyScore >= 1500) grade = 'A';
    else if (legitimacyScore >= 1150) grade = 'B';
    else grade = 'C';
  }

  state.score = Math.max(state.score, legitimacyScore);
  return {
    won,
    reason,
    grade,
    legitimacyScore,
    modernizedPorts,
    artilleryBatteries,
    tolerantProvinces,
  };
}

export function advanceTurn(state: EmpireGameState): TurnSummary {
  const econ = calcProjectedEconomy(state);
  const headlines: string[] = [];

  state.treasury += econ.netGold;

  let stabilityDelta = 0;
  let activeUprisings = 0;

  for (const p of state.provinces) {
    p.actedThisTurn = false;
    let loyaltyDelta = TAX_FARM_LOYALTY_DELTA[p.taxFarm];

    // Charter effects
    if (p.charter === 'tolerant') {
      loyaltyDelta += 4;
    } else {
      loyaltyDelta -= 5;
    }

    // Foreign meddling erosion
    if (p.foreignMeddling) {
      loyaltyDelta -= 7;
      stabilityDelta -= 2;
    }

    // Corruption check for high tax farms
    if (p.taxFarm >= 2 && !p.corruptTaxFarm) {
      const chance = p.taxFarm === 3 ? 0.55 : 0.25;
      if (Math.random() < chance) {
        p.corruptTaxFarm = true;
        headlines.push(`Tax-farm corruption erupted in ${p.name}, siphoning revenue and angering locals.`);
      }
    }
    if (p.corruptTaxFarm) {
      loyaltyDelta -= 5;
    }

    // Blockade resolution
    if (p.blockadeTurns > 0) {
      p.blockadeTurns -= 1;
      loyaltyDelta += 16;
      p.prosperity = clamp(p.prosperity - 4, 20, 100);
      if (p.blockadeTurns === 0 && p.uprising) {
        p.uprising = false;
        p.loyalty = clamp(Math.max(p.loyalty + 18, 38), 0, 100);
        headlines.push(`Economic blockade pacified the uprising in ${p.name}.`);
      }
    }

    p.loyalty = clamp(p.loyalty + loyaltyDelta, 0, 100);

    // Prosperity drift
    if (!p.uprising && p.charter === 'tolerant' && p.taxFarm <= 1) {
      p.prosperity = clamp(p.prosperity + 2, 20, 100);
    } else if (p.taxFarm === 3) {
      p.prosperity = clamp(p.prosperity - 3, 20, 100);
    }

    // Uprising check
    if (!p.uprising && p.loyalty < 25) {
      p.uprising = true;
      headlines.push(`UPRISING! ${p.name} has risen in rebellion over plummeting loyalty!`);
    }

    if (p.uprising) {
      activeUprisings += 1;
      stabilityDelta -= 7;
    }
  }

  // Stability adjustment from harmony & treasury
  const avgLoyalty =
    state.provinces.reduce((sum, p) => sum + p.loyalty, 0) / state.provinces.length;
  if (avgLoyalty >= 68 && activeUprisings === 0) {
    stabilityDelta += 3;
  } else if (avgLoyalty < 45) {
    stabilityDelta -= 4;
  }
  if (state.treasury < 0) {
    stabilityDelta -= 6;
    headlines.push('Imperial treasury is in deficit! Creditors and regiments grow restless.');
  }

  state.stability = clamp(state.stability + stabilityDelta, 0, 100);

  // Advance turn & year
  state.turn += 1;
  state.year = START_YEAR + (state.turn - 1) * YEARS_PER_TURN;

  // Escalate Atlantic ocean trade shift (5% -> 65%)
  state.atlanticShiftPct = clamp(5 + (state.turn - 1) * 5 + (state.turn > 5 ? 5 : 0), 5, 65);

  // Spawn occasional foreign meddling on undefended frontiers
  const candidates = state.provinces.filter(
    (p) => !p.foreignMeddling && !p.uprising && !p.artilleryBattery && (p.frontier || state.turn >= 5)
  );
  if (candidates.length > 0 && state.turn % 2 === 1 && state.artilleryStrength < 80) {
    const target = candidates[Math.floor(Math.random() * candidates.length)];
    target.foreignMeddling = true;
    headlines.push(`Foreign envoys are sowing covert meddling in ${target.name}!`);
  }

  // Score accumulation
  state.score += Math.max(0, Math.round(state.stability * 2 + econ.tradeIncome * 0.5));

  // Check defeat conditions
  if (state.stability <= 0) {
    state.screen = 'gameover';
    state.victory = evaluateEndgame(
      state,
      false,
      'Imperial Stability collapsed to zero as provincial unrest overwhelmed the Divan.'
    );
  } else if (state.treasury < -100) {
    state.screen = 'gameover';
    state.victory = evaluateEndgame(
      state,
      false,
      'The Imperial Treasury fell into ruinous bankruptcy (-100 Gold), halting state governance.'
    );
  } else if (state.turn > state.maxTurns) {
    state.turn = state.maxTurns;
    state.screen = 'gameover';
    state.victory = evaluateEndgame(
      state,
      true,
      'You steered the three-continent empire through a century of shifting trade routes and frontier rivalries!'
    );
  } else {
    // Trigger Palace Divan Court Event on turns 2, 4, 6, 8, 10, 11
    const eventTurns = new Set([2, 4, 6, 8, 10, 11]);
    if (eventTurns.has(state.turn)) {
      const unused = COURT_EVENTS.filter((e) => !state.usedEventIds.includes(e.id));
      if (unused.length > 0) {
        const picked = unused[Math.floor(Math.random() * unused.length)];
        state.activeEvent = picked;
        state.usedEventIds.push(picked.id);
      }
    }
  }

  if (headlines.length === 0) {
    headlines.push(
      `Year ${state.year} CE: Imperial seals held steady across all three continents.`
    );
  }

  const summary: TurnSummary = {
    turn: state.turn,
    year: state.year,
    taxIncome: econ.taxIncome,
    overlandIncome: econ.overlandIncome,
    maritimeIncome: econ.maritimeIncome,
    upkeep: econ.upkeep,
    netGold: econ.netGold,
    headlines,
  };
  state.lastTurnSummary = summary;
  return summary;
}
