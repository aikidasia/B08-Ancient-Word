import {
  createInitialLinks,
  createInitialNations,
  formatDate,
  getScheduledCrisis,
  NATION_ORDER,
} from './data';
import type {
  FiscalPolicy,
  MonetaryPolicy,
  NationId,
  SimulationState,
  TariffPolicy,
  TickerItem,
} from './types';

let alertCounter = 1;

export const POLICY_SHIFT_COST = 10;

export function createInitialState(): SimulationState {
  const nations = createInitialNations();
  const links = createInitialLinks();
  const state: SimulationState = {
    screen: 'title',
    year: 1929,
    month: 10,
    monthsElapsed: 0,
    maxMonths: 86, // Oct 1929 -> Dec 1936
    paused: false,
    speed: 1,
    influence: 100,
    globalTrade: 100,
    avgUnemployment: 6.9,
    globalStability: 75,
    commodityIndex: 100,
    selectedNation: 'USA',
    nations,
    links,
    activeCrisis: null,
    triggeredEvents: [],
    score: 0,
    grade: 'B',
    verdict: '',
    collapseReason: null,
    ticker: [
      { text: 'OCT 1929 · WALL STREET CRASHES — DJIA PLUNGES AS MARGIN CALLS SWEEP NEW YORK', tone: 'crit' },
      { text: 'GENEVA DESK · LEAGUE OF NATIONS MONITORS GERMAN WAR-DEBT LOANS & ATLANTIC TRADE', tone: 'neutral' },
      { text: 'COMMODITIES · WHEAT & COFFEE MARKETS BRACE FOR FALLING IMPORT DEMAND', tone: 'neutral' },
      { text: 'GOLD STANDARD · LONDON & PARIS DEFEND BULLION PARITY AMID CREDIT TIGHTENING', tone: 'neutral' },
    ],
    lastAlert: null,
  };
  recomputeAggregates(state);
  return state;
}

export function pushTicker(state: SimulationState, text: string, tone: TickerItem['tone'] = 'neutral'): void {
  state.ticker.unshift({ text, tone });
  if (state.ticker.length > 10) {
    state.ticker.length = 10;
  }
}

export function setAlert(state: SimulationState, text: string, crit = false): void {
  state.lastAlert = { text, crit, id: alertCounter++ };
}

export function applyPolicyChange(
  state: SimulationState,
  nationId: NationId,
  lever: 'tariff' | 'monetary' | 'fiscal',
  value: TariffPolicy | MonetaryPolicy | FiscalPolicy
): { ok: boolean; reason?: string } {
  const nation = state.nations[nationId];
  if (!nation) return { ok: false, reason: 'Unknown nation' };
  if (nation.collapsed) {
    setAlert(state, `${nation.name} government collapsed — policy locked (${nation.collapseLockMonths}m)`, true);
    return { ok: false, reason: 'Government collapsed' };
  }
  if (nation.policy[lever] === value) {
    return { ok: false, reason: 'Already active' };
  }
  if (state.influence < POLICY_SHIFT_COST) {
    setAlert(state, `Need ${POLICY_SHIFT_COST} League Influence to shift policy`, false);
    return { ok: false, reason: 'Insufficient influence' };
  }

  state.influence = Math.max(0, state.influence - POLICY_SHIFT_COST);

  if (lever === 'tariff') {
    nation.policy.tariff = value as TariffPolicy;
    const label = value === 'wall' ? 'TARIFF WALL' : value === 'open' ? 'OPEN TRADE' : 'MODERATE TARIFFS';
    pushTicker(
      state,
      `${formatDate(state.year, state.month)} · ${nation.shortName} ADOPTS ${label}`,
      value === 'wall' ? 'crit' : value === 'open' ? 'good' : 'neutral'
    );
  } else if (lever === 'monetary') {
    nation.policy.monetary = value as MonetaryPolicy;
    const label = value === 'gold' ? 'RIGID GOLD STANDARD' : value === 'devalue' ? 'OFF-GOLD DEVALUATION' : 'MANAGED FLOAT';
    pushTicker(
      state,
      `${formatDate(state.year, state.month)} · ${nation.shortName} SHIFTS TO ${label}`,
      value === 'devalue' ? 'good' : value === 'gold' ? 'crit' : 'neutral'
    );
  } else {
    nation.policy.fiscal = value as FiscalPolicy;
    const label = value === 'works' ? 'PUBLIC WORKS STIMULUS' : value === 'austerity' ? 'BUDGET AUSTERITY' : 'NEUTRAL BUDGET';
    pushTicker(
      state,
      `${formatDate(state.year, state.month)} · ${nation.shortName} ENACTS ${label}`,
      value === 'works' ? 'good' : value === 'austerity' ? 'crit' : 'neutral'
    );
  }

  recomputeAggregates(state);
  return { ok: true };
}

export function resolveCrisis(state: SimulationState, choiceIndex: number): boolean {
  if (!state.activeCrisis) return false;
  const choice = state.activeCrisis.choices[choiceIndex];
  if (!choice) return false;

  const headline = choice.apply(state);
  pushTicker(state, `${formatDate(state.year, state.month)} · ${headline}`, 'neutral');
  setAlert(state, headline, false);
  state.activeCrisis = null;
  state.paused = false;
  recomputeAggregates(state);
  return true;
}

export function stepMonth(state: SimulationState): {
  crisisTriggered: boolean;
  collapseTriggered: boolean;
  ended: boolean;
} {
  if (state.screen !== 'playing' || state.activeCrisis) {
    return { crisisTriggered: false, collapseTriggered: false, ended: false };
  }

  // Advance calendar
  state.monthsElapsed += 1;
  state.month += 1;
  if (state.month > 12) {
    state.month = 1;
    state.year += 1;
  }

  // Regenerate League diplomatic influence
  state.influence = Math.min(100, state.influence + 5.5);

  // Macro shockwave wave: sharp contraction 1929-1932, gradually moderating if policies stabilize
  const t = state.monthsElapsed;
  const shockIntensity =
    t <= 18 ? 1.05 :
    t <= 36 ? 0.85 :
    t <= 54 ? 0.50 :
    0.28;

  // Count global policy stances for cross-border contagion
  let wallCount = 0;
  let devalueCount = 0;
  let openCount = 0;
  for (const id of NATION_ORDER) {
    const p = state.nations[id].policy;
    if (p.tariff === 'wall') wallCount++;
    if (p.tariff === 'open') openCount++;
    if (p.monetary === 'devalue') devalueCount++;
  }

  // Update Commodity Index (hit hard by tariff walls & high global unemployment)
  const commodityTarget = clamp(
    102 - wallCount * 14 + openCount * 5 - (state.avgUnemployment - 7) * 1.4 - shockIntensity * 14,
    20,
    120
  );
  state.commodityIndex += (commodityTarget - state.commodityIndex) * 0.14;

  // Update bilateral Trade Links
  for (const link of state.links) {
    const a = state.nations[link.from];
    const b = state.nations[link.to];

    let tariffFactor = 1.0;
    if (a.policy.tariff === 'wall') tariffFactor *= 0.54;
    else if (a.policy.tariff === 'open') tariffFactor *= 1.09;
    if (b.policy.tariff === 'wall') tariffFactor *= 0.54;
    else if (b.policy.tariff === 'open') tariffFactor *= 1.09;

    const collapsePenalty = (a.collapsed ? 0.65 : 1) * (b.collapsed ? 0.65 : 1);
    const demandFactor = clamp(1.12 - ((a.unemployment + b.unemployment) / 2) * 0.015, 0.45, 1.15);
    const commodityBoost = (link.from === 'LAT' || link.to === 'LAT') ? (state.commodityIndex / 100) : 1.0;

    const targetVol = clamp(100 * tariffFactor * collapsePenalty * demandFactor * commodityBoost, 8, 125);
    link.volume += (targetVol - link.volume) * 0.22;
    link.blocked = a.policy.tariff === 'wall' || b.policy.tariff === 'wall';
  }

  // Update each nation's macro indicators
  let collapseTriggered = false;
  const usa = state.nations.USA;

  for (const id of NATION_ORDER) {
    const n = state.nations[id];

    // Average trade link health for this nation
    const myLinks = state.links.filter((l) => l.from === id || l.to === id);
    const avgLinkVol = myLinks.reduce((sum, l) => sum + l.volume, 0) / Math.max(1, myLinks.length);

    // Trade output tracks bilateral links + monetary competitiveness
    let exportBonus = 0;
    if (n.policy.monetary === 'devalue') exportBonus += 8;
    else if (n.policy.monetary === 'gold' && devalueCount >= 2) exportBonus -= 11; // Golden Fetters squeeze!
    const tradeTarget = clamp(avgLinkVol + exportBonus, 15, 125);
    n.tradeOutput += (tradeTarget - n.tradeOutput) * 0.2;

    // Unemployment delta
    let dUnemp = shockIntensity * 0.72; // underlying 1929 shockwave pressure

    // Trade contagion
    if (n.tradeOutput < 75) {
      dUnemp += (75 - n.tradeOutput) * 0.018;
    } else if (n.tradeOutput > 88) {
      dUnemp -= (n.tradeOutput - 88) * 0.016;
    }

    // Wall Street -> Germany war-debt credit contagion
    if (id === 'DEU' && (usa.policy.monetary === 'gold' || usa.unemployment > 16)) {
      dUnemp += 0.36;
      n.debtStress = clamp(n.debtStress + 0.8, 0, 100);
    }

    // Commodity price contagion -> Latin America
    if (id === 'LAT' && state.commodityIndex < 72) {
      dUnemp += (72 - state.commodityIndex) * 0.014;
    }

    // Monetary policy effects
    if (n.policy.monetary === 'gold') {
      dUnemp += 0.42 + (devalueCount >= 2 ? 0.35 : 0);
      n.debtStress = clamp(n.debtStress + 0.45, 0, 100);
    } else if (n.policy.monetary === 'managed') {
      dUnemp -= 0.08;
      n.debtStress = clamp(n.debtStress - 0.15, 0, 100);
    } else {
      // Off Gold / Devalue
      dUnemp -= 0.62;
      n.debtStress = clamp(n.debtStress - 0.55, 0, 100);
    }

    // Fiscal policy effects (synergy when paired with Off Gold!)
    if (n.policy.fiscal === 'austerity') {
      dUnemp += 0.48;
      n.debtStress = clamp(n.debtStress - 0.6, 0, 100);
    } else if (n.policy.fiscal === 'works') {
      const synergy = n.policy.monetary === 'devalue' ? 1.35 : n.policy.monetary === 'gold' ? 0.65 : 1.0;
      dUnemp -= 0.78 * synergy;
      n.debtStress = clamp(n.debtStress + 0.35, 0, 100);
    }

    // Tariff short-run vs long-run: tiny shield if alone, heavy drag when global walls rise
    if (n.policy.tariff === 'wall') {
      dUnemp += wallCount >= 2 ? 0.28 : -0.06;
    } else if (n.policy.tariff === 'open') {
      dUnemp -= 0.12;
    }

    n.unemployment = clamp(n.unemployment + dUnemp, 2.5, 42);

    // Political Stability delta
    let dStab = 0;
    if (n.unemployment > 22) dStab -= (n.unemployment - 22) * 0.19;
    else if (n.unemployment > 14) dStab -= (n.unemployment - 14) * 0.09;
    else if (n.unemployment < 10) dStab += 0.75;

    if (n.policy.fiscal === 'works') dStab += 0.55;
    if (n.policy.fiscal === 'austerity' && n.unemployment > 14) dStab -= 0.55;
    if (n.tradeOutput < 55) dStab -= 0.5;
    if (n.debtStress > 75) dStab -= 0.35;

    if (n.collapsed) {
      n.collapseLockMonths = Math.max(0, n.collapseLockMonths - 1);
      if (n.collapseLockMonths === 0) {
        n.collapsed = false;
        n.stability = 26;
        pushTicker(state, `${formatDate(state.year, state.month)} · ${n.name.toUpperCase()} FORMS EMERGENCY COALITION GOVERNMENT`, 'neutral');
      }
    } else {
      n.stability = clamp(n.stability + dStab, 0, 100);

      // Radicalized border closure warning below 24 stability
      if (n.stability < 24 && n.stability > 0 && n.policy.tariff !== 'wall' && state.monthsElapsed % 6 === 0) {
        n.policy.tariff = 'wall';
        setAlert(state, `${n.name}: Radical pressure forces border tariff closure!`, true);
        pushTicker(state, `${formatDate(state.year, state.month)} · ${n.shortName} RADICAL FACTIONS FORCE BORDER TARIFF WALL`, 'crit');
      }

      // Government Collapse at 0 stability
      if (n.stability <= 0) {
        n.collapsed = true;
        n.collapseLockMonths = 18;
        n.policy.tariff = 'wall';
        n.policy.fiscal = 'austerity';
        collapseTriggered = true;
        setAlert(state, `GOVERNMENT COLLAPSE IN ${n.name.toUpperCase()}! Autarky imposed.`, true);
        pushTicker(state, `${formatDate(state.year, state.month)} · CRISIS: ${n.name.toUpperCase()} GOVERNMENT COLLAPSES INTO RADICAL AUTARKY`, 'crit');
      }
    }
  }

  recomputeAggregates(state);

  // Check early cascading global collapse (3+ nations collapsed at once)
  const collapsedCount = NATION_ORDER.filter((id) => state.nations[id].collapsed).length;
  if (collapsedCount >= 3) {
    state.collapseReason = 'Three major economies collapsed into radical autarky, shattering the interwar international order.';
    finalizeGame(state);
    return { crisisTriggered: false, collapseTriggered, ended: true };
  }

  // Check end of 1936 timeline
  if (state.monthsElapsed >= state.maxMonths) {
    finalizeGame(state);
    return { crisisTriggered: false, collapseTriggered, ended: true };
  }

  // Check scheduled/systemic crisis dispatch
  const crisis = getScheduledCrisis(state);
  if (crisis) {
    state.triggeredEvents.push(crisis.id);
    state.activeCrisis = crisis;
    state.paused = true;
    return { crisisTriggered: true, collapseTriggered, ended: false };
  }

  return { crisisTriggered: false, collapseTriggered, ended: false };
}

export function recomputeAggregates(state: SimulationState): void {
  const linkSum = state.links.reduce((acc, l) => acc + l.volume * l.baseWeight, 0);
  const weightSum = state.links.reduce((acc, l) => acc + l.baseWeight, 0);
  state.globalTrade = Math.round(clamp(linkSum / Math.max(0.01, weightSum), 0, 130));

  let unempSum = 0;
  let stabSum = 0;
  for (const id of NATION_ORDER) {
    unempSum += state.nations[id].unemployment;
    stabSum += state.nations[id].stability;
  }
  state.avgUnemployment = Math.round((unempSum / NATION_ORDER.length) * 10) / 10;
  state.globalStability = Math.round(stabSum / NATION_ORDER.length);

  // Live analyst score
  const intactCount = NATION_ORDER.filter((id) => !state.nations[id].collapsed).length;
  const rawScore =
    state.globalTrade * 4.5 +
    state.globalStability * 4.0 +
    Math.max(0, 32 - state.avgUnemployment) * 9.0 +
    intactCount * 45;
  state.score = Math.max(0, Math.round(rawScore));
}

export function finalizeGame(state: SimulationState): void {
  recomputeAggregates(state);
  state.screen = 'gameover';
  state.paused = true;

  const intactCount = NATION_ORDER.filter((id) => !state.nations[id].collapsed).length;
  if (state.collapseReason || intactCount <= 2) {
    state.grade = 'F';
    state.verdict = 'Systemic Global Collapse';
  } else if (state.score >= 920 && state.globalTrade >= 85 && intactCount === 5) {
    state.grade = 'S';
    state.verdict = 'Golden Recovery & Open Trade';
  } else if (state.score >= 800 && state.globalTrade >= 70 && intactCount >= 4) {
    state.grade = 'A';
    state.verdict = 'Coordinated Stabilization';
  } else if (state.score >= 670 && intactCount >= 4) {
    state.grade = 'B';
    state.verdict = 'Uneven Interwar Recovery';
  } else if (state.score >= 520) {
    state.grade = 'C';
    state.verdict = 'Fragmented Trade Blocs';
  } else {
    state.grade = 'D';
    state.verdict = 'Deepening Depression';
  }
}

export function buildPolicyLesson(state: SimulationState): string {
  const offGold = NATION_ORDER.filter((id) => state.nations[id].policy.monetary === 'devalue').length;
  const works = NATION_ORDER.filter((id) => state.nations[id].policy.fiscal === 'works').length;
  const walls = NATION_ORDER.filter((id) => state.nations[id].policy.tariff === 'wall').length;

  if (walls >= 2) {
    return 'Historical Lesson: Beggar-thy-neighbor tariff walls (like Smoot-Hawley) triggered retaliatory trade contraction, starving exporters of revenue and deepening unemployment worldwide.';
  }
  if (offGold >= 3 && works >= 2) {
    return 'Historical Lesson: Breaking the "Golden Fetters" of the Gold Standard while pairing currency devaluation with counter-cyclical public works and open trade proved the fastest path out of the 1930s slump.';
  }
  if (offGold <= 1) {
    return 'Historical Lesson: Clinging to rigid Gold-Standard austerity transmitted deflation across borders and prevented central banks from halting bank runs and mass unemployment.';
  }
  return 'Historical Lesson: Managing the 1930s crisis required balancing monetary flexibility (leaving Gold), domestic stimulus (Public Works), and international trade cooperation to preserve democratic stability.';
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
