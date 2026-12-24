import type {
  ChronicleEntry,
  CropSpec,
  CropType,
  FieldState,
  LaborTier,
  ManorState,
  MillFeeTier,
  Season,
  SeasonEventSummary,
  WinterRationChoice,
} from './types';

export const SEASONS_ORDER: Season[] = ['spring', 'summer', 'autumn', 'winter'];

export const SEASON_LABELS: Record<Season, string> = {
  spring: 'Spring',
  summer: 'Summer',
  autumn: 'Autumn',
  winter: 'Winter',
};

export const SEASON_COLORS: Record<Season, string> = {
  spring: '#5ea84f',
  summer: '#e0a938',
  autumn: '#c45b28',
  winter: '#7fb3d5',
};

export const CROP_SPECS: Record<CropType, CropSpec> = {
  wheat: {
    id: 'wheat',
    label: 'Winter Wheat',
    shortLabel: 'Wheat',
    baseYield: 46,
    nitrogenDelta: -30,
    summary: 'High grain yield (~46 bu), drains -30% soil nitrogen.',
  },
  oats: {
    id: 'oats',
    label: 'Spring Oats & Legumes',
    shortLabel: 'Oats/Legumes',
    baseYield: 28,
    nitrogenDelta: 10,
    summary: 'Steady grain (~28 bu), legumes restore +10% nitrogen.',
  },
  fallow: {
    id: 'fallow',
    label: 'Fallow Pasture',
    shortLabel: 'Fallow',
    baseYield: 0,
    nitrogenDelta: 38,
    summary: 'Rested grazing pasture: restores +38% nitrogen & resets fatigue.',
  },
};

export const MILL_FEE_SPECS: Record<MillFeeTier, { label: string; rateText: string; bonusGrain: number; loyaltyPerSeason: number }> = {
  low: { label: 'Low', rateText: '5% toll', bonusGrain: 4, loyaltyPerSeason: 4 },
  medium: { label: 'Fair', rateText: '15% toll', bonusGrain: 12, loyaltyPerSeason: -2 },
  high: { label: 'Steep', rateText: '30% toll', bonusGrain: 22, loyaltyPerSeason: -10 },
};

export const LABOR_SPECS: Record<LaborTier, { label: string; mult: number; loyaltyPerSeason: number }> = {
  2: { label: '2 days/wk', mult: 0.88, loyaltyPerSeason: 4 },
  3: { label: '3 days/wk', mult: 1.05, loyaltyPerSeason: -2 },
  4: { label: '4 days/wk', mult: 1.22, loyaltyPerSeason: -9 },
};

export const REPAIR_COST_GRAIN = 12;
export const REPAIR_GAIN = 40;
export const FEAST_COST_GRAIN = 20;
export const FEAST_LOYALTY_GAIN = 18;

export function getLordQuotaForYear(year: number): number {
  return 45 + year * 5; // Year 1: 50, Year 2: 55, Year 3: 60, Year 4: 65, Year 5: 70
}

export function createInitialState(): ManorState {
  return {
    screen: 'title',
    year: 1,
    targetYears: 5,
    endlessMode: false,
    season: 'spring',
    grain: 65,
    serfs: 12,
    maxSerfs: 16,
    loyalty: 76,
    millCondition: 90,
    millFee: 'medium',
    laborDays: 3,
    lordQuota: getLordQuotaForYear(1),
    lordStrikes: 0,
    score: 0,
    feastHeldThisAutumn: false,
    winterRationsAllocated: false,
    winterChoice: null,
    fields: [
      { id: 'field_north', name: 'North Field', crop: 'wheat', nitrogen: 85, consecutiveCrops: 0, lastYield: 0 },
      { id: 'field_west', name: 'West Field', crop: 'oats', nitrogen: 70, consecutiveCrops: 1, lastYield: 0 },
      { id: 'field_south', name: 'South Field', crop: 'fallow', nitrogen: 48, consecutiveCrops: 2, lastYield: 0 },
    ],
    chronicle: [
      {
        year: 1,
        season: 'spring',
        text: 'You take up the wooden tally stick as Bailiff of Oakhaven Manor. Assign crops across the three fields before Summer.',
        tone: 'info',
      },
    ],
    lastSummary: null,
    gameOverReason: '',
  };
}

export function isFieldExhausted(field: FieldState): boolean {
  if (field.crop === 'fallow') return false;
  return field.nitrogen < 40 || field.consecutiveCrops >= 2;
}

export function getConsecutivePenalty(consecutiveCrops: number): number {
  if (consecutiveCrops <= 1) return 1.0;
  if (consecutiveCrops === 2) return 0.72;
  if (consecutiveCrops === 3) return 0.45;
  return 0.25;
}

export function getProjectedFieldYield(state: ManorState, field: FieldState): number {
  const spec = CROP_SPECS[field.crop];
  if (spec.baseYield === 0) return 0;

  const nitrogenFactor = Math.max(0.25, Math.min(1.1, 0.25 + (field.nitrogen / 100) * 0.85));
  const fatigueFactor = getConsecutivePenalty(field.consecutiveCrops);
  const laborFactor = LABOR_SPECS[state.laborDays].mult * Math.min(1.15, Math.max(0.35, state.serfs / 11));
  const millFactor = 0.55 + (state.millCondition / 100) * 0.45;

  return Math.max(4, Math.round(spec.baseYield * nitrogenFactor * fatigueFactor * laborFactor * millFactor));
}

export function getProjectedTotalHarvest(state: ManorState): number {
  const fieldSum = state.fields.reduce((acc, f) => acc + getProjectedFieldYield(state, f), 0);
  const feeBonus = MILL_FEE_SPECS[state.millFee].bonusGrain;
  return fieldSum + feeBonus;
}

export function getWinterRationCost(state: ManorState, choice: WinterRationChoice): number {
  if (choice === 'full') return state.serfs * 2;
  if (choice === 'half') return state.serfs;
  return 0;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function pushChronicle(state: ManorState, text: string, tone: ChronicleEntry['tone']): void {
  state.chronicle.unshift({
    year: state.year,
    season: state.season,
    text,
    tone,
  });
  if (state.chronicle.length > 36) {
    state.chronicle.length = 36;
  }
}

export function assignFieldCrop(state: ManorState, fieldId: FieldState['id'], crop: CropType): boolean {
  const field = state.fields.find((f) => f.id === fieldId);
  if (!field) return false;
  if (state.season !== 'spring') return false;
  field.crop = crop;
  return true;
}

export function setMillFee(state: ManorState, tier: MillFeeTier): void {
  state.millFee = tier;
}

export function setLaborDays(state: ManorState, days: LaborTier): void {
  state.laborDays = days;
}

export function repairWatermill(state: ManorState): { ok: boolean; message: string } {
  if (state.millCondition >= 100) {
    return { ok: false, message: 'The watermill wheel is already in fine repair.' };
  }
  if (state.grain < REPAIR_COST_GRAIN) {
    return { ok: false, message: `Need ${REPAIR_COST_GRAIN} bu of grain to fund timber & millstone repairs.` };
  }
  state.grain -= REPAIR_COST_GRAIN;
  state.millCondition = clamp(state.millCondition + REPAIR_GAIN, 0, 100);
  pushChronicle(state, `Repaired the stone watermill (${state.millCondition}% condition) for ${REPAIR_COST_GRAIN} bu grain.`, 'good');
  return { ok: true, message: `Watermill repaired to ${state.millCondition}%!` };
}

export function hostHarvestBanquet(state: ManorState): { ok: boolean; message: string } {
  if (state.season !== 'autumn') {
    return { ok: false, message: 'Harvest Banquets are held in Autumn after the fields are reaped.' };
  }
  if (state.feastHeldThisAutumn) {
    return { ok: false, message: 'A Harvest Banquet has already been celebrated this Autumn.' };
  }
  if (state.grain < FEAST_COST_GRAIN) {
    return { ok: false, message: `Need ${FEAST_COST_GRAIN} bu of surplus grain for a Harvest Banquet.` };
  }
  state.grain -= FEAST_COST_GRAIN;
  state.loyalty = clamp(state.loyalty + FEAST_LOYALTY_GAIN, 0, 100);
  state.feastHeldThisAutumn = true;
  state.score += 120;
  pushChronicle(state, `Hosted a joyful Harvest Banquet! Serf loyalty rose to ${state.loyalty}%.`, 'good');
  return { ok: true, message: `Harvest Banquet held! Loyalty +${FEAST_LOYALTY_GAIN}%.` };
}

export function allocateWinterRations(state: ManorState, choice: WinterRationChoice): { ok: boolean; message: string } {
  if (state.season !== 'winter') {
    return { ok: false, message: 'Emergency granary reserves are allocated during Winter blizzards.' };
  }
  const cost = getWinterRationCost(state, choice);
  if (state.grain < cost) {
    return { ok: false, message: `Not enough grain in the granary (need ${cost} bu).` };
  }
  state.grain -= cost;
  state.winterRationsAllocated = true;
  state.winterChoice = choice;

  if (choice === 'full') {
    state.loyalty = clamp(state.loyalty + 8, 0, 100);
    pushChronicle(state, `Distributed full winter granary rations (${cost} bu). Cottages stayed warm and loyal.`, 'good');
    return { ok: true, message: `Full winter rations distributed (${cost} bu). Loyalty +8%!` };
  }
  if (choice === 'half') {
    state.loyalty = clamp(state.loyalty - 9, 0, 100);
    pushChronicle(state, `Issued half winter rations (${cost} bu). Serfs shivered through the frost (-9% loyalty).`, 'warn');
    return { ok: true, message: `Half rations issued (${cost} bu). Loyalty -9%.` };
  }
  state.loyalty = clamp(state.loyalty - 24, 0, 100);
  pushChronicle(state, `Withheld winter granary reserves! Hungry serfs resent the manor (-24% loyalty).`, 'bad');
  return { ok: true, message: `Granary withheld! Loyalty -24%.` };
}

export function advanceSeason(state: ManorState): SeasonEventSummary {
  const details: string[] = [];
  let harvestTotal = 0;
  let quotaPaid = true;
  let serfsFled = 0;
  let tone: SeasonEventSummary['tone'] = 'info';
  let headline = '';

  const currentSeason = state.season;

  // Loyalty drift from fees & labor
  const feeLoyalty = MILL_FEE_SPECS[state.millFee].loyaltyPerSeason;
  const laborLoyalty = LABOR_SPECS[state.laborDays].loyaltyPerSeason;
  const hasFallow = state.fields.some((f) => f.crop === 'fallow');
  const grazingBonus = hasFallow ? 2 : -2;
  const totalLoyaltyDelta = feeLoyalty + laborLoyalty + grazingBonus;

  if (currentSeason === 'spring') {
    // Spring -> Summer: lock planting, update consecutive crop counters
    state.loyalty = clamp(state.loyalty + totalLoyaltyDelta, 0, 100);
    for (const f of state.fields) {
      if (f.crop === 'fallow') {
        f.consecutiveCrops = 0;
      } else {
        f.consecutiveCrops += 1;
      }
    }
    state.season = 'summer';
    headline = `Summer arrives in Year ${state.year}`;
    details.push(`Crops sprout across North, West, and South Fields.`);
    if (!hasFallow) {
      details.push(`Warning: No field was left Fallow — soil fatigue will hurt yields!`);
      tone = 'warn';
    } else {
      details.push(`Livestock graze the Fallow Pasture, restoring soil fertility.`);
    }
    if (totalLoyaltyDelta !== 0) {
      details.push(`Feudal dues & labor shifted Serf Loyalty by ${totalLoyaltyDelta > 0 ? '+' : ''}${totalLoyaltyDelta}%.`);
    }
    pushChronicle(state, details.join(' '), tone);
  } else if (currentSeason === 'summer') {
    // Summer -> Autumn: Harvest!
    state.loyalty = clamp(state.loyalty + totalLoyaltyDelta, 0, 100);
    state.feastHeldThisAutumn = false;

    for (const f of state.fields) {
      const y = getProjectedFieldYield(state, f);
      f.lastYield = y;
      harvestTotal += y;
      // Apply soil nitrogen change
      const delta = CROP_SPECS[f.crop].nitrogenDelta;
      f.nitrogen = clamp(f.nitrogen + delta, 5, 100);
    }

    const millToll = MILL_FEE_SPECS[state.millFee].bonusGrain;
    harvestTotal += millToll;
    state.grain += harvestTotal;
    state.millCondition = clamp(state.millCondition - 16, 15, 100);

    // Pay Lord's annual feudal grain quota
    if (state.grain >= state.lordQuota) {
      state.grain -= state.lordQuota;
      quotaPaid = true;
      state.score += 180 + Math.round(harvestTotal * 2) + state.loyalty;
      details.push(`Reaped ${harvestTotal} bu (incl. ${millToll} bu mill toll).`);
      details.push(`Delivered the Lord's ${state.lordQuota} bu feudal grain quota in full.`);
      tone = 'good';
    } else {
      quotaPaid = false;
      state.grain = 0;
      state.lordStrikes += 1;
      details.push(`Reaped ${harvestTotal} bu — short of the Lord's ${state.lordQuota} bu quota!`);
      details.push(`The Knight issues a stern feudal warning (${state.lordStrikes}/2 strikes).`);
      tone = 'bad';
    }

    // Check serf flight if loyalty is very low
    serfsFled = checkCharterTownFlight(state, details);

    state.season = 'autumn';
    headline = `Autumn Harvest — ${harvestTotal} bu Reaped`;
    pushChronicle(state, details.join(' '), tone);
  } else if (currentSeason === 'autumn') {
    // Autumn -> Winter: Blizzard begins
    state.loyalty = clamp(state.loyalty + Math.round(totalLoyaltyDelta * 0.5), 0, 100);
    state.winterRationsAllocated = false;
    state.winterChoice = null;
    state.millCondition = clamp(state.millCondition - 8, 10, 100);
    serfsFled = checkCharterTownFlight(state, details);

    state.season = 'winter';
    headline = `Winter Blizzard Strikes Year ${state.year}`;
    details.push(`Snow buries the lanes. Visit the Manor Hall to allocate emergency granary reserves!`);
    tone = serfsFled > 0 ? 'bad' : 'warn';
    pushChronicle(state, details.join(' '), tone);
  } else {
    // Winter -> Next Year Spring
    if (!state.winterRationsAllocated) {
      // Auto-resolve if player somehow skipped
      const halfCost = getWinterRationCost(state, 'half');
      if (state.grain >= halfCost) {
        allocateWinterRations(state, 'half');
      } else {
        allocateWinterRations(state, 'none');
      }
    }

    serfsFled = checkCharterTownFlight(state, details);

    // High loyalty attracts a new peasant family
    if (state.loyalty >= 82 && state.serfs < state.maxSerfs && serfsFled === 0) {
      state.serfs += 1;
      details.push(`Word of your fair stewardship drew +1 new serf household to the cottages.`);
      tone = 'good';
    }

    state.year += 1;
    state.season = 'spring';
    state.lordQuota = getLordQuotaForYear(state.year);
    state.winterRationsAllocated = false;
    state.winterChoice = null;
    state.feastHeldThisAutumn = false;
    state.score += 100 + state.serfs * 12;

    headline = `Spring Dawns — Year ${state.year}`;
    details.unshift(`Frost thaws across the estate. Rotate your three fields for Year ${state.year}!`);
    pushChronicle(state, details.join(' '), tone);
  }

  // Check defeat / victory conditions
  if (state.lordStrikes >= 2) {
    state.screen = 'gameover';
    state.gameOverReason = 'You failed to meet the Lord\'s feudal grain quota twice. Your wooden tally stick and bailiff office have been revoked.';
  } else if (state.serfs <= 0) {
    state.screen = 'gameover';
    state.gameOverReason = 'Every serf fled to the growing charter towns. Without laborers, the manor fields lie abandoned.';
  } else if (!state.endlessMode && state.year > state.targetYears && state.screen === 'playing') {
    state.screen = 'victory';
    state.score += state.grain * 3 + state.loyalty * 5 + state.serfs * 25;
  }

  const summary: SeasonEventSummary = {
    headline,
    details,
    harvestTotal,
    quotaPaid,
    serfsFled,
    tone,
  };
  state.lastSummary = summary;
  return summary;
}

function checkCharterTownFlight(state: ManorState, details: string[]): number {
  let fled = 0;
  if (state.loyalty < 20) {
    fled = Math.min(state.serfs, 2);
  } else if (state.loyalty < 36) {
    fled = Math.min(state.serfs, 1);
  }
  if (fled > 0) {
    state.serfs -= fled;
    details.push(`${fled} serf${fled > 1 ? 's' : ''} fled down the south road to the growing Charter Towns!`);
  }
  return fled;
}

export function continueEndlessMode(state: ManorState): void {
  state.endlessMode = true;
  state.screen = 'playing';
}
