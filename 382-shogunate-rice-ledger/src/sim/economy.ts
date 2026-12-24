import {
  BudgetAllocation,
  BudgetPreview,
  DomainEvent,
  DomainState,
  TurnResolution,
} from '../types';
import { buildDomainEvents } from '../data/events';

const MAX_DEBT_LIMIT = 2400;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export function getTownTier(commerceLevel: number): number {
  if (commerceLevel >= 72) return 3;
  if (commerceLevel >= 38) return 2;
  return 1;
}

export function createInitialState(): DomainState {
  return {
    screen: 'title',
    year: 1,
    targetYears: 10,
    endlessMode: false,
    season: 'Spring',
    isEdoYear: false, // Even years (2, 4, 6, 8, 10) are grand Edo Departure years

    kokuReserve: 620,
    lastHarvest: 540,
    lastCommerceIncome: 80,
    merchantDebt: 0,

    paddyHealth: 82,
    irrigationLevel: 1,
    commerceLevel: 24,

    shogunateFavor: 76,
    samuraiLoyalty: 78,
    peasantMorale: 76,

    typhoonActive: false,
    festivalActive: false,
    lastBannerText: 'Year 1 Spring — Set your first annual koku ledger.',

    allocation: {
      samurai: 200,
      irrigation: 160,
      sankin: 120,
      town: 100,
    },

    activeEvent: null,
    gameOverReason: null,
    score: 0,
    historyLog: [],
  };
}

export function computeSamuraiRequired(state: DomainState): number {
  // Base samurai stipend rises slightly as the domain matures
  return 180 + Math.floor((state.year - 1) / 3) * 20;
}

export function computeSankinRequired(state: DomainState): number {
  // Alternate attendance (sankin-kotai): even years require a full Edo procession!
  return state.isEdoYear ? 220 : 100;
}

export function computeIrrigationMaintenance(state: DomainState): number {
  return 120 + (state.irrigationLevel - 1) * 20;
}

export function computeProjectedHarvest(state: DomainState): number {
  const base = 420 + (state.irrigationLevel - 1) * 75;
  const healthFactor = 0.45 + (state.paddyHealth / 100) * 0.7;
  const moraleFactor = 0.85 + (state.peasantMorale / 100) * 0.25;
  return Math.round((base * healthFactor * moraleFactor) / 10) * 10;
}

export function computeProjectedCommerce(state: DomainState): number {
  const tier = getTownTier(state.commerceLevel);
  const tierBonus = (tier - 1) * 45;
  return Math.round((45 + state.commerceLevel * 2.1 + tierBonus) / 10) * 10;
}

export function computeBudgetPreview(state: DomainState): BudgetPreview {
  const alloc = state.allocation;
  const totalAllocated = alloc.samurai + alloc.irrigation + alloc.sankin + alloc.town;
  const availableKoku = state.kokuReserve;
  const netBalance = availableKoku - totalAllocated;

  return {
    availableKoku,
    totalAllocated,
    netBalance,
    projectedHarvest: computeProjectedHarvest(state),
    projectedCommerce: computeProjectedCommerce(state),
    samuraiRequired: computeSamuraiRequired(state),
    sankinRequired: computeSankinRequired(state),
    irrigationMaintenance: computeIrrigationMaintenance(state),
  };
}

export function setAllocationValue(
  state: DomainState,
  key: keyof BudgetAllocation,
  value: number
): void {
  state.allocation[key] = clamp(Math.round(value / 20) * 20, 0, 500);
}

export function repayMerchantDebt(state: DomainState, amount = 100): number {
  if (state.merchantDebt <= 0 || state.kokuReserve <= 0) return 0;
  const payable = Math.min(amount, state.merchantDebt, state.kokuReserve);
  state.merchantDebt -= payable;
  state.kokuReserve -= payable;
  state.shogunateFavor = clamp(state.shogunateFavor + 2, 0, 100);
  recomputeScore(state);
  return payable;
}

export function recomputeScore(state: DomainState): void {
  const pillarScore =
    state.shogunateFavor * 6 + state.samuraiLoyalty * 5 + state.peasantMorale * 5;
  const infraScore = state.paddyHealth * 4 + state.commerceLevel * 7 + state.irrigationLevel * 90;
  const wealthScore = Math.floor(state.kokuReserve * 0.5) - Math.floor(state.merchantDebt * 0.8);
  const yearBonus = (state.year - 1) * 120;
  state.score = Math.max(0, pillarScore + infraScore + wealthScore + yearBonus);
}

export function checkFailureCondition(state: DomainState): string | null {
  if (state.shogunateFavor <= 0) {
    return 'Domain Confiscation (Kaieki): Your failure to uphold Shogunate expectations and Edo duties led the Bakufu to strip your lord of this domain.';
  }
  if (state.peasantMorale <= 0) {
    return 'Peasant Uprising (Hyakusho Ikki): Exhausted by harsh levies and neglected terraces, villagers marched on the castle gates, forcing Shogunate intervention.';
  }
  if (state.samuraiLoyalty <= 0) {
    return 'Retainer Mutiny: Unpaid samurai retainers abandoned the castle keep, plunging the domain into disorder.';
  }
  if (state.merchantDebt >= MAX_DEBT_LIMIT) {
    return 'Merchant Bankruptcy: Compounding loans from Osaka rice brokers exceeded 2,400 koku, forcing creditors to seize the domain granaries.';
  }
  return null;
}

export function evaluateDomainRank(state: DomainState): {
  rank: 'S' | 'A' | 'B' | 'C';
  title: string;
  summary: string;
} {
  recomputeScore(state);
  const avgPillars = (state.shogunateFavor + state.samuraiLoyalty + state.peasantMorale) / 3;
  if (avgPillars >= 78 && state.merchantDebt === 0 && state.commerceLevel >= 65) {
    return {
      rank: 'S',
      title: 'Grand Steward of the Tokugawa Peace',
      summary:
        'Your terraced paddies overflow with golden rice, the jokamachi sparkles with artisan guilds, and your Edo processions drew the Shogun’s personal praise—all without a single koku of debt.',
    };
  }
  if (avgPillars >= 62 && state.merchantDebt <= 300) {
    return {
      rank: 'A',
      title: 'Honored Domain Administrator',
      summary:
        'A steady soroban hand! Your domain weathered typhoons, honored its alternate-attendance duties, and grew a thriving castle-town.',
    };
  }
  if (avgPillars >= 45) {
    return {
      rank: 'B',
      title: 'Steadfast Steward',
      summary:
        'You guided the domain safely through ten demanding years, though careful attention to irrigation and merchant debt will strengthen future harvests.',
    };
  }
  return {
    rank: 'C',
    title: 'Weary Keeper of the Ledger',
    summary:
      'The domain endured its ten-year trial, yet unrest and strained granaries leave the next decade precarious.',
  };
}

function pickAnnualEvent(state: DomainState): DomainEvent {
  const pool = buildDomainEvents();
  // Guarantee a dramatic typhoon around Year 3 and Year 7 so players experience storm recovery
  if (state.year === 3 || state.year === 7) {
    const typhoon = pool.find((e) => e.id === 'autumn_typhoon');
    if (typhoon) return typhoon;
  }
  // Rotate deterministically with slight variety based on year + domain state
  if (state.peasantMorale < 55) {
    const petition = pool.find((e) => e.id === 'peasant_petition');
    if (petition && state.year % 2 === 1) return petition;
  }
  if (state.merchantDebt > 250) {
    const osaka = pool.find((e) => e.id === 'osaka_rice_surge');
    if (osaka && state.year % 2 === 0) return osaka;
  }
  const index = (state.year * 3 + Math.floor(state.commerceLevel / 15)) % pool.length;
  return pool[index];
}

export function resolveAnnualTurn(state: DomainState): TurnResolution {
  const prevTier = getTownTier(state.commerceLevel);
  const alloc = state.allocation;
  const totalSpent = alloc.samurai + alloc.irrigation + alloc.sankin + alloc.town;

  // 1. Pay expenses from koku reserve; borrow shortfall from Osaka merchants
  let debtAdded = 0;
  if (totalSpent <= state.kokuReserve) {
    state.kokuReserve -= totalSpent;
  } else {
    debtAdded = totalSpent - state.kokuReserve;
    state.kokuReserve = 0;
    state.merchantDebt += debtAdded;
  }

  // 2. Apply Samurai Stipends effect
  const samReq = computeSamuraiRequired(state);
  if (alloc.samurai >= samReq + 40) {
    state.samuraiLoyalty = clamp(state.samuraiLoyalty + 8, 0, 100);
  } else if (alloc.samurai >= samReq) {
    state.samuraiLoyalty = clamp(state.samuraiLoyalty + 3, 0, 100);
  } else {
    const deficitRatio = (samReq - alloc.samurai) / Math.max(1, samReq);
    state.samuraiLoyalty = clamp(state.samuraiLoyalty - Math.ceil(deficitRatio * 24), 0, 100);
    state.peasantMorale = clamp(state.peasantMorale - 4, 0, 100);
  }

  // 3. Apply Irrigation & Terraces effect
  const irrReq = computeIrrigationMaintenance(state);
  if (alloc.irrigation >= irrReq + 80) {
    state.paddyHealth = clamp(state.paddyHealth + 14, 0, 100);
    if (state.irrigationLevel < 5 && state.paddyHealth >= 88) {
      state.irrigationLevel += 1;
    }
  } else if (alloc.irrigation >= irrReq) {
    state.paddyHealth = clamp(state.paddyHealth + 6, 0, 100);
  } else {
    const deficit = irrReq - alloc.irrigation;
    state.paddyHealth = clamp(state.paddyHealth - Math.ceil(deficit / 10), 15, 100);
  }

  // 4. Apply Sankin-Kotai (Edo Procession) effect
  const sankinReq = computeSankinRequired(state);
  if (alloc.sankin >= sankinReq + 60) {
    state.shogunateFavor = clamp(state.shogunateFavor + 10, 0, 100);
  } else if (alloc.sankin >= sankinReq) {
    state.shogunateFavor = clamp(state.shogunateFavor + 3, 0, 100);
  } else {
    const deficitRatio = (sankinReq - alloc.sankin) / Math.max(1, sankinReq);
    state.shogunateFavor = clamp(state.shogunateFavor - Math.ceil(deficitRatio * 26), 0, 100);
  }

  // 5. Apply Jokamachi & Festivals effect
  let festivalTriggered = false;
  if (alloc.town >= 160) {
    state.commerceLevel = clamp(state.commerceLevel + 13, 0, 100);
    state.peasantMorale = clamp(state.peasantMorale + 9, 0, 100);
    festivalTriggered = true;
  } else if (alloc.town >= 100) {
    state.commerceLevel = clamp(state.commerceLevel + 7, 0, 100);
    state.peasantMorale = clamp(state.peasantMorale + 4, 0, 100);
  } else if (alloc.town >= 40) {
    state.commerceLevel = clamp(state.commerceLevel + 2, 0, 100);
  } else {
    state.peasantMorale = clamp(state.peasantMorale - 5, 0, 100);
  }

  // 6. Merchant Debt Annual Interest (15%)
  let interestCharged = 0;
  if (state.merchantDebt > 0) {
    interestCharged = Math.round((state.merchantDebt * 0.15) / 10) * 10;
    if (interestCharged < 10) interestCharged = 10;
    state.merchantDebt += interestCharged;
    if (state.merchantDebt > 700) {
      state.shogunateFavor = clamp(state.shogunateFavor - 4, 0, 100);
    }
  }

  // 7. Compute Harvest & Commerce Income for the year
  const harvestEarned = computeProjectedHarvest(state);
  const commerceEarned = computeProjectedCommerce(state);
  state.lastHarvest = harvestEarned;
  state.lastCommerceIncome = commerceEarned;
  state.kokuReserve += harvestEarned + commerceEarned;

  // 8. Check Town Tier upgrade
  const newTier = getTownTier(state.commerceLevel);
  const townTierChanged = newTier > prevTier ? newTier : 0;

  // 9. Advance Year & Pick Annual Event
  state.year += 1;
  state.isEdoYear = state.year % 2 === 0;
  state.season = 'Spring';
  state.festivalActive = festivalTriggered;

  // Adjust default sankin slider gently to help guide player on Edo years without overriding their choices
  if (state.isEdoYear && state.allocation.sankin < 200) {
    state.allocation.sankin = 220;
  } else if (!state.isEdoYear && state.allocation.sankin > 160) {
    state.allocation.sankin = 100;
  }

  recomputeScore(state);

  // Check game over or 10-year evaluation
  const failure = checkFailureCondition(state);
  if (failure) {
    state.gameOverReason = failure;
    state.screen = 'gameover';
    state.activeEvent = null;
    state.typhoonActive = false;
    return {
      harvestEarned,
      commerceEarned,
      interestCharged,
      debtAdded,
      typhoonTriggered: false,
      festivalTriggered,
      townTierChanged,
      summaryBanner: `Harvest +${harvestEarned} koku · Commerce +${commerceEarned} koku`,
      nextEvent: null,
    };
  }

  if (!state.endlessMode && state.year > state.targetYears) {
    state.screen = 'evaluating';
    state.activeEvent = null;
    state.typhoonActive = false;
    return {
      harvestEarned,
      commerceEarned,
      interestCharged,
      debtAdded,
      typhoonTriggered: false,
      festivalTriggered,
      townTierChanged,
      summaryBanner: `Ten-Year Stewardship Complete!`,
      nextEvent: null,
    };
  }

  const nextEvent = pickAnnualEvent(state);
  const typhoonTriggered = Boolean(nextEvent.isTyphoon);
  state.typhoonActive = typhoonTriggered;
  state.activeEvent = nextEvent;
  state.screen = 'event';

  const summaryBanner = `Harvest +${harvestEarned} koku · Commerce +${commerceEarned} koku${
    debtAdded > 0 ? ` · Borrowed ${debtAdded}` : ''
  }`;
  state.lastBannerText = summaryBanner;
  state.historyLog.push(`Year ${state.year - 1}: ${summaryBanner}`);

  return {
    harvestEarned,
    commerceEarned,
    interestCharged,
    debtAdded,
    typhoonTriggered,
    festivalTriggered,
    townTierChanged,
    summaryBanner,
    nextEvent,
  };
}

export function applyActiveEventChoice(state: DomainState, choiceIndex: number): string {
  if (!state.activeEvent) return '';
  const choice = state.activeEvent.choices[choiceIndex] ?? state.activeEvent.choices[0];
  const outcome = choice.apply(state);
  state.activeEvent = null;
  state.typhoonActive = false;
  state.lastBannerText = outcome;
  recomputeScore(state);

  const failure = checkFailureCondition(state);
  if (failure) {
    state.gameOverReason = failure;
    state.screen = 'gameover';
  } else {
    state.screen = 'playing';
  }
  return outcome;
}
