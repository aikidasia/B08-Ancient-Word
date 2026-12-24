import {
  DYNAMIC_CRISES,
  INITIAL_POWERS,
  INITIAL_TREATIES,
  MOBILIZATION_LABELS,
  POWER_ORDER,
  SCHEDULED_CRISES,
  formatCrisisDate,
} from '../data/scenario';
import type {
  DefianceKind,
  DispatchNotice,
  GameState,
  MobilizationLevel,
  PowerId,
  PowerState,
} from '../types';

export interface ActionFeedback {
  ok: boolean;
  sfx: 'telegraph' | 'stamp' | 'dialClunk' | 'alarm' | 'summit' | 'pageTurn' | 'click';
  message: string;
  defiance?: DefianceKind;
  escalatedPowers?: PowerId[];
  firedTreaties?: string[];
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function nextRand(state: GameState): number {
  // Deterministic Mulberry32 step
  let t = (state.rngState += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function pushNotice(
  state: GameState,
  notice: Omit<DispatchNotice, 'id' | 'day' | 'dateLabel'>,
  setAsCurrent = true
): DispatchNotice {
  const full: DispatchNotice = {
    id: state.nextNoticeId++,
    day: state.day,
    dateLabel: state.dateLabel,
    ...notice,
  };
  state.history.unshift(full);
  if (state.history.length > 24) state.history.pop();
  if (setAsCurrent) {
    state.currentDispatch = full;
  }
  return full;
}

export function computeScore(state: GameState): number {
  const peaceDaysBonus = (state.day - 1) * 45;
  const deterrenceBonus = state.deterrenceCount * 350;
  const prestigeBonus = Math.round(state.prestige * 4);
  const stabilityBonus = Math.round(state.stability * 3);
  const lowTensionBonus = Math.round((100 - state.tension) * 5);
  const victoryBonus =
    state.outcome === 'victory_deterrence'
      ? 1200
      : state.outcome === 'victory_peace'
      ? 900
      : 0;
  return Math.max(
    0,
    peaceDaysBonus +
      deterrenceBonus +
      prestigeBonus +
      stabilityBonus +
      lowTensionBonus +
      victoryBonus
  );
}

/**
 * Recomputes which treaty wires are currently primed to trigger an alliance
 * domino on the next day transition, so the map can visually telegraph them.
 */
export function recomputePrimedChains(state: GameState): void {
  for (const id of POWER_ORDER) {
    const p = state.powers[id];
    p.primedNextTurn = false;
    p.primedBy = [];
  }

  for (const edge of state.treaties) {
    edge.primed = false;
    if (state.summitFreezeTurns > 0) continue;

    const a = state.powers[edge.from];
    const b = state.powers[edge.to];

    // Check from -> to
    if (
      a.level >= edge.triggerLevel &&
      b.level < Math.min(3, a.level) &&
      b.coolingOffTurns === 0 &&
      !b.deterrenceSigned
    ) {
      edge.primed = true;
      b.primedNextTurn = true;
      if (!b.primedBy.includes(a.id)) b.primedBy.push(a.id);
    }

    // Check to -> from if bidirectional
    if (
      edge.bidirectional &&
      b.level >= edge.triggerLevel &&
      a.level < Math.min(3, b.level) &&
      a.coolingOffTurns === 0 &&
      !a.deterrenceSigned
    ) {
      edge.primed = true;
      a.primedNextTurn = true;
      if (!a.primedBy.includes(b.id)) a.primedBy.push(b.id);
    }
  }
}

export function createInitialState(seed = 19140628): GameState {
  const powers = {} as Record<PowerId, PowerState>;
  for (const cfg of INITIAL_POWERS) {
    powers[cfg.id] = {
      id: cfg.id,
      name: cfg.name,
      capital: cfg.capital,
      block: cfg.block,
      nx: cfg.nx,
      ny: cfg.ny,
      level: cfg.initialLevel,
      coolingOffTurns: 0,
      railTurns: 0,
      deterrenceSigned: false,
      defiedToday: false,
      primedNextTurn: false,
      primedBy: [],
      accentColor: cfg.accentColor,
      badgeHex: cfg.badgeHex,
    };
  }

  const dateInfo = formatCrisisDate(1);
  const opening = SCHEDULED_CRISES[0];

  const initialDispatch: DispatchNotice = {
    id: 1,
    day: 1,
    dateLabel: dateInfo.dateLabel,
    tag: 'INCOMING WIRE',
    cause: opening.cause,
    headline: opening.headline,
    body: opening.body,
    tone: 'crisis',
  };

  const state: GameState = {
    screen: 'title',
    outcome: null,
    outcomeTitle: '',
    outcomeSummary: '',
    day: 1,
    maxDays: 37,
    dateLabel: dateInfo.dateLabel,
    monthLabel: dateInfo.monthLabel,
    dayNumberLabel: dateInfo.dayNumberLabel,
    tension: 26,
    stability: 74,
    prestige: 65,
    ap: 3,
    maxAp: 3,
    nextTurnApMod: 0,
    summitFreezeTurns: 0,
    summitCooldown: 0,
    deterrenceCount: 0,
    deterrenceGoal: 4,
    score: 0,
    selectedPower: 'austria',
    powers,
    treaties: INITIAL_TREATIES.map((t) => ({ ...t })),
    currentDispatch: initialDispatch,
    defianceBanner: null,
    history: [initialDispatch],
    rngState: seed,
    nextNoticeId: 2,
    usedEventIds: [opening.id],
    paused: false,
  };

  recomputePrimedChains(state);
  state.score = computeScore(state);
  return state;
}

function checkEndConditions(state: GameState): void {
  if (state.screen !== 'playing') return;

  // Victory 1: Permanent Deterrence Treaties
  if (state.deterrenceCount >= state.deterrenceGoal) {
    state.screen = 'gameover';
    state.outcome = 'victory_deterrence';
    state.outcomeTitle = 'PERMANENT DETERRENCE ACHIEVED';
    state.outcomeSummary = `By ${state.dateLabel}, you forged ${state.deterrenceCount} binding deterrence accords across Europe’s rival blocs—permanently snapping the alliance dominoes before the trains could roll.`;
    state.score = computeScore(state);
    return;
  }

  // Defeat 1: Cabinet Collapse
  if (state.stability <= 0) {
    state.screen = 'gameover';
    state.outcome = 'defeat_collapse';
    state.outcomeTitle = 'FOREIGN OFFICE OVERTHROWN';
    state.outcomeSummary = `On ${state.dateLabel}, domestic war-fever and sensational press outrage toppled the moderate cabinet. Hardliners seized the telegraph desk and ordered general mobilization.`;
    state.score = computeScore(state);
    return;
  }

  // Defeat 2: Continent-wide War
  const fullWarPowers = POWER_ORDER.filter((id) => state.powers[id].level >= 3);
  const ententeAtWar =
    state.powers.russia.level >= 3 ||
    state.powers.france.level >= 3 ||
    state.powers.britain.level >= 3;
  const centralAtWar =
    state.powers.germany.level >= 3 || state.powers.austria.level >= 3;

  if (
    fullWarPowers.length >= 4 ||
    (state.tension >= 100 && fullWarPowers.length >= 3) ||
    (fullWarPowers.length >= 3 && ententeAtWar && centralAtWar && state.tension >= 88)
  ) {
    state.screen = 'gameover';
    state.outcome = 'defeat_war';
    state.outcomeTitle = 'THE LAMPS GO OUT ACROSS EUROPE';
    state.outcomeSummary = `By ${state.dateLabel}, rigid railway timetables and interlocking treaties pulled ${fullWarPowers.length} powers into Full Mobilization. A regional Balkan crisis escalated into continent-wide war.`;
    state.score = computeScore(state);
    return;
  }

  // Victory 2: Survived to Day 37 Deadline
  if (state.day >= state.maxDays) {
    state.screen = 'gameover';
    state.outcome = 'victory_peace';
    state.outcomeTitle = 'CRISIS DEFUSED — PEACE PRESERVED';
    state.outcomeSummary = `August 3, 1914 passes without continent-wide war! Through steady telegraph diplomacy, cooling-off seals, and emergency summits, you held the European concert together across all 37 days.`;
    state.score = computeScore(state);
  }
}

function triggerRivalDefiance(state: GameState, target: PowerState): DefianceKind {
  target.defiedToday = true;
  const roll = nextRand(state);
  let kind: DefianceKind;
  let headline: string;
  let body: string;

  if (roll < 0.28) {
    kind = 'prestige_penalty';
    state.prestige = clamp(state.prestige - 10, 0, 100);
    headline = `${target.name} Rejects Foreign Office Wire`;
    body = `${target.capital} dismisses your appeal as meddling, costing -10 Diplomatic Prestige.`;
  } else if (roll < 0.56) {
    kind = 'accelerated_mobilization';
    if (target.level < 3 && state.summitFreezeTurns === 0) {
      target.level = (target.level + 1) as MobilizationLevel;
      if (target.level === 2) target.railTurns = 1;
    }
    state.tension = clamp(state.tension + 7, 0, 100);
    headline = `${target.name} Defies De-Escalation!`;
    body = `Hawkish ministers in ${target.capital} accelerate railway readiness to ${MOBILIZATION_LABELS[target.level]} (+7 Tension).`;
  } else if (roll < 0.80) {
    kind = 'secret_backchannel';
    const hidden = state.treaties.find((t) => !t.revealed);
    if (hidden) {
      hidden.revealed = true;
      headline = `Secret Backchannel Leak: ${hidden.label}`;
      body = `${target.name} quietly invokes ${hidden.label}! The hidden brass wire is now exposed on the map.`;
    } else {
      state.tension = clamp(state.tension + 6, 0, 100);
      headline = `${target.name} Sends Secret Ally Appeal`;
      body = `${target.capital} dispatches coded pleas to its bloc partners (+6 Global Tension).`;
    }
  } else {
    kind = 'severed_trade';
    state.stability = clamp(state.stability - 9, 0, 100);
    state.nextTurnApMod = Math.max(-1, state.nextTurnApMod - 1);
    headline = `${target.name} Severs Frontier Trade Links`;
    body = `Cross-border rail commerce halts in retaliation (-9 Public Stability, -1 AP tomorrow).`;
  }

  state.defianceBanner = pushNotice(
    state,
    {
      tag: 'RIVAL DEFIANCE',
      cause: 'ALLIANCES',
      headline,
      body,
      tone: 'defiance',
    },
    false
  );
  return kind;
}

/** 1A. Send Telegram: Cooling-Off Clause (1 AP) */
export function actionCoolingOff(state: GameState, powerId: PowerId): ActionFeedback {
  if (state.screen !== 'playing') {
    return { ok: false, sfx: 'click', message: 'Crisis not active.' };
  }
  const p = state.powers[powerId];
  if (state.ap < 1) {
    return { ok: false, sfx: 'click', message: 'Not enough Diplomatic Capital (1 AP needed).' };
  }
  if (p.deterrenceSigned) {
    return { ok: false, sfx: 'click', message: `${p.name} already has a permanent Deterrence Treaty.` };
  }
  if (p.coolingOffTurns >= 2) {
    return { ok: false, sfx: 'click', message: `${p.name} already holds a fresh Cooling-Off Seal.` };
  }

  state.ap -= 1;
  p.coolingOffTurns = 2;
  state.tension = clamp(state.tension - 3, 0, 100);
  state.prestige = clamp(state.prestige + 2, 0, 100);
  state.defianceBanner = null;

  pushNotice(state, {
    tag: 'COOLING-OFF SEAL',
    cause: 'ALLIANCES',
    headline: `Cooling-Off Clause Stamped for ${p.name}`,
    body: `${p.capital} agrees to a 2-day telegraph pause. Incoming alliance dominoes and rail escalations are blocked.`,
    tone: 'diplomacy',
  });

  recomputePrimedChains(state);
  state.score = computeScore(state);
  return { ok: true, sfx: 'stamp', message: `Cooling-Off Seal applied to ${p.name}.` };
}

/** 1B. Send Telegram: De-escalate Dispatch (2 AP) */
export function actionDeescalate(state: GameState, powerId: PowerId): ActionFeedback {
  if (state.screen !== 'playing') {
    return { ok: false, sfx: 'click', message: 'Crisis not active.' };
  }
  const p = state.powers[powerId];
  if (state.ap < 2) {
    return { ok: false, sfx: 'click', message: 'Needs 2 AP to send a De-escalation Dispatch.' };
  }
  if (p.level === 0) {
    return { ok: false, sfx: 'click', message: `${p.name} is already at Peace (0).` };
  }
  if (p.level === 3 && state.summitFreezeTurns === 0) {
    return {
      ok: false,
      sfx: 'click',
      message: `${p.name} is at Full War! Convene an Emergency Summit first to pull back.`,
    };
  }

  state.ap -= 2;
  state.defianceBanner = null;

  // Risk of Rival Defiance when global tension is high and no cooling-off/summit cover
  const defianceChance =
    state.summitFreezeTurns > 0 || p.coolingOffTurns > 0
      ? 0.04
      : clamp((state.tension - 48) / 140, 0, 0.38);

  if (nextRand(state) < defianceChance) {
    const kind = triggerRivalDefiance(state, p);
    recomputePrimedChains(state);
    checkEndConditions(state);
    state.score = computeScore(state);
    return {
      ok: true,
      sfx: 'alarm',
      message: `${p.name} defied the de-escalation wire!`,
      defiance: kind,
    };
  }

  p.level = (p.level - 1) as MobilizationLevel;
  p.railTurns = 0;
  state.tension = clamp(state.tension - 8, 0, 100);
  state.prestige = clamp(state.prestige + 4, 0, 100);

  pushNotice(state, {
    tag: 'TELEGRAPH SENT',
    cause: 'MILITARISM',
    headline: `${p.name} Steps Down to ${MOBILIZATION_LABELS[p.level]}`,
    body: `Direct cipher wires to ${p.capital} stand down frontline railway cadres (-8 Tension, +4 Prestige).`,
    tone: 'diplomacy',
  });

  recomputePrimedChains(state);
  state.score = computeScore(state);
  return { ok: true, sfx: 'telegraph', message: `${p.name} reduced to ${MOBILIZATION_LABELS[p.level]}.` };
}

/** 1C. Negotiate Permanent Deterrence Treaty (3 AP, Power at Level 0-1) */
export function actionDeterrenceTreaty(state: GameState, powerId: PowerId): ActionFeedback {
  if (state.screen !== 'playing') {
    return { ok: false, sfx: 'click', message: 'Crisis not active.' };
  }
  const p = state.powers[powerId];
  if (state.ap < 3) {
    return { ok: false, sfx: 'click', message: 'Needs 3 AP to negotiate a Permanent Deterrence Treaty.' };
  }
  if (p.deterrenceSigned) {
    return { ok: false, sfx: 'click', message: `${p.name} has already signed a Deterrence Treaty.` };
  }
  if (p.level > 1) {
    return {
      ok: false,
      sfx: 'click',
      message: `De-escalate ${p.name} to Alert (1) or Peace (0) before signing a treaty.`,
    };
  }

  state.ap -= 3;
  p.deterrenceSigned = true;
  p.level = 0;
  p.railTurns = 0;
  p.coolingOffTurns = 0;
  state.deterrenceCount += 1;
  state.tension = clamp(state.tension - 12, 0, 100);
  state.prestige = clamp(state.prestige + 10, 0, 100);
  state.defianceBanner = null;

  pushNotice(state, {
    tag: 'DETERRENCE TREATY',
    cause: 'ALLIANCES',
    headline: `Permanent Deterrence Accord Signed with ${p.name}!`,
    body: `${p.capital} ratifies a binding arbitration pact (${state.deterrenceCount}/${state.deterrenceGoal} toward Diplomatic Victory).`,
    tone: 'summit',
  });

  recomputePrimedChains(state);
  checkEndConditions(state);
  state.score = computeScore(state);
  return { ok: true, sfx: 'summit', message: `Deterrence Treaty signed with ${p.name}!` };
}

/** 2. Emergency Arbitration Summit (2 AP, 3-day cooldown) */
export function actionEmergencySummit(state: GameState): ActionFeedback {
  if (state.screen !== 'playing') {
    return { ok: false, sfx: 'click', message: 'Crisis not active.' };
  }
  if (state.ap < 2) {
    return { ok: false, sfx: 'click', message: 'Needs 2 AP to convene an Emergency Summit.' };
  }
  if (state.summitFreezeTurns > 0) {
    return { ok: false, sfx: 'click', message: 'An Emergency Summit freeze is already active.' };
  }
  if (state.summitCooldown > 0) {
    return {
      ok: false,
      sfx: 'click',
      message: `Arbitration delegations need ${state.summitCooldown} more day(s) to reconvene.`,
    };
  }

  state.ap -= 2;
  state.summitFreezeTurns = 1;
  state.summitCooldown = 3;
  state.tension = clamp(state.tension - 7, 0, 100);
  state.prestige = clamp(state.prestige + 5, 0, 100);
  state.defianceBanner = null;

  pushNotice(state, {
    tag: 'EMERGENCY SUMMIT',
    cause: 'ALLIANCES',
    headline: 'European Arbitration Summit Freezes All Troops',
    body: 'Envoys convene under neutral mediation. All troop movements, rail timetables, and alliance dominoes are frozen for 1 full turn.',
    tone: 'summit',
  });

  recomputePrimedChains(state);
  state.score = computeScore(state);
  return { ok: true, sfx: 'summit', message: 'Emergency Summit convened — all movements frozen for 1 turn!' };
}

/** 3. Railway Mobilization Orders (1 AP): Halt Rail Schedule or Deterrent Show of Force */
export function actionRailwayOrder(state: GameState, powerId: PowerId): ActionFeedback {
  if (state.screen !== 'playing') {
    return { ok: false, sfx: 'click', message: 'Crisis not active.' };
  }
  const p = state.powers[powerId];
  if (state.ap < 1) {
    return { ok: false, sfx: 'click', message: 'Needs 1 AP for Railway Orders.' };
  }

  state.defianceBanner = null;

  if (p.level === 2) {
    // Halt fixed rail schedule for 1 turn
    state.ap -= 1;
    p.railTurns = 0;
    p.coolingOffTurns = Math.max(p.coolingOffTurns, 1);
    state.stability = clamp(state.stability - 4, 0, 100);
    pushNotice(state, {
      tag: 'RAILWAY ORDER',
      cause: 'MILITARISM',
      headline: `${p.name} Troop Trains Held at Marshaling Yards`,
      body: `You override fixed rail timetables in ${p.capital}, pausing automatic Full War escalation for 1 day (-4 Public Stability).`,
      tone: 'diplomacy',
    });
    recomputePrimedChains(state);
    state.score = computeScore(state);
    return { ok: true, sfx: 'dialClunk', message: `${p.name} rail timetable paused.` };
  }

  if (p.level < 2 && !p.deterrenceSigned) {
    // Controlled show of force: raises dial +1 to appease hawks & gain prestige, but risks lighting alliance wires!
    state.ap -= 1;
    p.level = (p.level + 1) as MobilizationLevel;
    if (p.level === 2) p.railTurns = 1;
    state.prestige = clamp(state.prestige + 7, 0, 100);
    state.stability = clamp(state.stability + 8, 0, 100);
    state.tension = clamp(state.tension + 6, 0, 100);
    pushNotice(state, {
      tag: 'RAILWAY MOBILIZATION',
      cause: 'MILITARISM',
      headline: `Rail Readiness Ordered in ${p.name} (${MOBILIZATION_LABELS[p.level]})`,
      body: `Military brass and hawkish papers applaud the show of resolve (+8 Stability, +7 Prestige), but alliance wires tighten (+6 Tension).`,
      tone: 'crisis',
    });
    recomputePrimedChains(state);
    checkEndConditions(state);
    state.score = computeScore(state);
    return {
      ok: true,
      sfx: 'dialClunk',
      message: `${p.name} moved to ${MOBILIZATION_LABELS[p.level]}.`,
      escalatedPowers: [powerId],
    };
  }

  return { ok: false, sfx: 'click', message: `No railway order available for ${p.name} right now.` };
}

/** 4. Manage Public Pressure: Censor Press, Appease Generals, or Reshuffle Cabinet */
export function actionPublicPressure(
  state: GameState,
  mode: 'censor' | 'appease' | 'reshuffle'
): ActionFeedback {
  if (state.screen !== 'playing') {
    return { ok: false, sfx: 'click', message: 'Crisis not active.' };
  }
  const cost = mode === 'reshuffle' ? 2 : 1;
  if (state.ap < cost) {
    return { ok: false, sfx: 'click', message: `Needs ${cost} AP for this domestic action.` };
  }

  state.ap -= cost;
  state.defianceBanner = null;

  if (mode === 'censor') {
    state.stability = clamp(state.stability + 14, 0, 100);
    state.prestige = clamp(state.prestige - 4, 0, 100);
    state.tension = clamp(state.tension - 3, 0, 100);
    pushNotice(state, {
      tag: 'PRESS CENSORSHIP',
      cause: 'NATIONALISM',
      headline: 'Sensationalist War Editions Suppressed',
      body: 'Emergency press notices pull incendiary headlines off newsstands (+14 Public Stability, -3 Tension, -4 Prestige).',
      tone: 'diplomacy',
    });
    state.score = computeScore(state);
    return { ok: true, sfx: 'stamp', message: 'Sensational press censored (+14 Stability).' };
  }

  if (mode === 'appease') {
    state.stability = clamp(state.stability + 12, 0, 100);
    // Grant limited troop movement to a low-tier power if any is at 0
    const candidate = POWER_ORDER.find(
      (id) => state.powers[id].level === 0 && !state.powers[id].deterrenceSigned
    );
    if (candidate) {
      state.powers[candidate].level = 1;
    }
    state.tension = clamp(state.tension + 4, 0, 100);
    pushNotice(state, {
      tag: 'GENERALS APPEASED',
      cause: 'MILITARISM',
      headline: 'Limited Frontier Drills Granted to General Staff',
      body: candidate
        ? `Military commanders accept modest border deployments in ${state.powers[candidate].name} (+12 Stability, ${state.powers[candidate].name} -> Alert).`
        : 'Commanders accept limited reserve inspections (+12 Stability, +4 Tension).',
      tone: 'crisis',
    });
    recomputePrimedChains(state);
    state.score = computeScore(state);
    return { ok: true, sfx: 'dialClunk', message: 'Generals appeased (+12 Stability).' };
  }

  // Reshuffle Cabinet (2 AP)
  state.stability = clamp(state.stability + 18, 0, 100);
  state.tension = clamp(state.tension - 9, 0, 100);
  state.nextTurnApMod = Math.min(1, state.nextTurnApMod + 1);
  pushNotice(state, {
    tag: 'CABINET RESHUFFLE',
    cause: 'ALLIANCES',
    headline: 'Moderate Diplomats Appointed to Foreign Office',
    body: 'Veteran peacemakers take key chairs (+18 Stability, -9 Tension, +1 Bonus AP tomorrow).',
    tone: 'summit',
  });
  state.score = computeScore(state);
  return { ok: true, sfx: 'stamp', message: 'Cabinet reshuffled (+18 Stability, +1 AP tomorrow).' };
}

/** Advance to the next calendar day: resolve rail schedules, alliance dominoes, and new crisis wire */
export function advanceDay(state: GameState): ActionFeedback {
  if (state.screen !== 'playing') {
    return { ok: false, sfx: 'click', message: 'Crisis not active.' };
  }

  state.defianceBanner = null;
  for (const t of state.treaties) t.firedLastTurn = false;
  for (const id of POWER_ORDER) state.powers[id].defiedToday = false;

  const escalatedPowers: PowerId[] = [];
  const firedTreaties: string[] = [];

  const wasFrozen = state.summitFreezeTurns > 0;

  // 1. Resolve alliance domino chains & fixed railway schedules (unless Summit Freeze is active!)
  if (!wasFrozen) {
    // Snapshot current levels so simultaneous chain reactions resolve cleanly
    const levelSnapshot: Record<PowerId, MobilizationLevel> = {
      britain: state.powers.britain.level,
      france: state.powers.france.level,
      germany: state.powers.germany.level,
      austria: state.powers.austria.level,
      serbia: state.powers.serbia.level,
      russia: state.powers.russia.level,
    };

    const pendingBump = new Set<PowerId>();

    // Alliance wire dominoes
    for (const edge of state.treaties) {
      const aLevel = levelSnapshot[edge.from];
      const bLevel = levelSnapshot[edge.to];
      const a = state.powers[edge.from];
      const b = state.powers[edge.to];

      if (
        aLevel >= edge.triggerLevel &&
        bLevel < Math.min(3, aLevel) &&
        b.coolingOffTurns === 0 &&
        !b.deterrenceSigned
      ) {
        edge.revealed = true;
        edge.firedLastTurn = true;
        firedTreaties.push(edge.id);
        pendingBump.add(b.id);
      }

      if (
        edge.bidirectional &&
        bLevel >= edge.triggerLevel &&
        aLevel < Math.min(3, bLevel) &&
        a.coolingOffTurns === 0 &&
        !a.deterrenceSigned
      ) {
        edge.revealed = true;
        edge.firedLastTurn = true;
        firedTreaties.push(edge.id);
        pendingBump.add(a.id);
      }
    }

    // Fixed Railway Timetables: 2 turns at Partial Mobilization (2) forces Full War (3)
    for (const id of POWER_ORDER) {
      const p = state.powers[id];
      if (p.level === 2 && p.coolingOffTurns === 0 && !p.deterrenceSigned) {
        p.railTurns += 1;
        if (p.railTurns >= 2) {
          pendingBump.add(id);
        }
      } else if (p.level < 2) {
        p.railTurns = 0;
      }
    }

    for (const id of pendingBump) {
      const p = state.powers[id];
      if (p.level < 3) {
        p.level = (p.level + 1) as MobilizationLevel;
        if (p.level === 2) p.railTurns = 1;
        escalatedPowers.push(id);
      }
    }

    if (escalatedPowers.length > 0) {
      state.tension = clamp(state.tension + escalatedPowers.length * 7, 0, 100);
      state.stability = clamp(state.stability - escalatedPowers.length * 3, 0, 100);
    }
  } else {
    state.summitFreezeTurns = Math.max(0, state.summitFreezeTurns - 1);
  }

  // 2. Tick cooldowns and cooling-off seals
  if (state.summitCooldown > 0) state.summitCooldown -= 1;
  for (const id of POWER_ORDER) {
    if (state.powers[id].coolingOffTurns > 0) {
      state.powers[id].coolingOffTurns -= 1;
    }
  }

  // 3. Advance calendar day
  state.day += 1;
  const dateInfo = formatCrisisDate(state.day);
  state.dateLabel = dateInfo.dateLabel;
  state.monthLabel = dateInfo.monthLabel;
  state.dayNumberLabel = dateInfo.dayNumberLabel;

  // 4. Refill Diplomatic Capital (AP)
  const baseAp = state.prestige >= 75 ? 4 : 3;
  state.maxAp = clamp(baseAp + state.nextTurnApMod, 2, 5);
  state.ap = state.maxAp;
  state.nextTurnApMod = 0;

  // 5. Passive tension drift based on mobilized powers
  const highPowers = POWER_ORDER.filter((id) => state.powers[id].level >= 2).length;
  if (highPowers === 0) {
    state.tension = clamp(state.tension - 3, 0, 100);
  } else if (!wasFrozen) {
    state.tension = clamp(state.tension + highPowers * 2, 0, 100);
  }

  // 6. Trigger Daily Crisis Event (scheduled historical anchor or dynamic wire)
  const scheduled = SCHEDULED_CRISES.find((e) => e.day === state.day);
  let event = scheduled;

  if (!event && state.day % 2 === 0 && !wasFrozen) {
    const unused = DYNAMIC_CRISES.filter((e) => !state.usedEventIds.includes(e.id));
    const pool = unused.length > 0 ? unused : DYNAMIC_CRISES;
    event = pool[Math.floor(nextRand(state) * pool.length)];
  }

  if (escalatedPowers.length > 0) {
    const names = escalatedPowers.map((id) => state.powers[id].name).join(', ');
    pushNotice(state, {
      tag: 'ALLIANCE DOMINO',
      cause: 'ALLIANCES',
      headline: `Chain Reaction! ${names} Escalated`,
      body: `Interlocking treaty wires and fixed railway timetables pulled ${names} higher on the mobilization dial!`,
      tone: 'chain',
    });
  }

  if (event) {
    if (!state.usedEventIds.includes(event.id)) {
      state.usedEventIds.push(event.id);
    }
    const target = state.powers[event.targetPower];
    if (event.revealTreatyId) {
      const tr = state.treaties.find((t) => t.id === event.revealTreatyId);
      if (tr) tr.revealed = true;
    }

    state.tension = clamp(state.tension + event.tensionDelta, 0, 100);
    state.stability = clamp(state.stability + event.stabilityDelta, 0, 100);

    if (
      event.dialDelta > 0 &&
      !wasFrozen &&
      target.coolingOffTurns === 0 &&
      !target.deterrenceSigned &&
      target.level < 3
    ) {
      target.level = clamp(target.level + event.dialDelta, 0, 3) as MobilizationLevel;
      if (target.level === 2) target.railTurns = 1;
      if (!escalatedPowers.includes(target.id)) escalatedPowers.push(target.id);
    }

    pushNotice(state, {
      tag: 'INCOMING WIRE',
      cause: event.cause,
      headline: event.headline,
      body: event.body,
      tone: 'crisis',
    });
  } else if (escalatedPowers.length === 0) {
    pushNotice(state, {
      tag: wasFrozen ? 'SUMMIT PAUSE' : 'MORNING WIRE',
      cause: 'ALLIANCES',
      headline: wasFrozen
        ? 'Arbitration Pause Holds Across All Fronts'
        : 'Telegraph Lines Quiet — Diplomats Confer',
      body: wasFrozen
        ? 'No troop trains departed overnight under the Emergency Summit freeze. Use today to stamp cooling-off seals or de-escalate.'
        : 'Chancelleries exchange cautious notes across Europe. Watch glowing brass wires for primed alliance chains.',
      tone: wasFrozen ? 'summit' : 'diplomacy',
    });
  }

  recomputePrimedChains(state);
  checkEndConditions(state);
  state.score = computeScore(state);

  return {
    ok: true,
    sfx: escalatedPowers.length > 0 ? 'alarm' : 'pageTurn',
    message: `Advanced to ${state.dateLabel}.`,
    escalatedPowers,
    firedTreaties,
  };
}
