import { CalendarInfo, DroughtSeverity, SeasonKind } from './types';

export const TOTAL_YEARS = 5;
export const DAYS_PER_YEAR = 365;
export const TOTAL_GOAL_DAYS = TOTAL_YEARS * DAYS_PER_YEAR; // 1825 days

export const TZOLKIN_NAMES = [
  'Imix', "Ik'", "Ak'b'al", "K'an", 'Chikchan',
  'Kimi', "Manik'", 'Lamat', 'Muluk', 'Ok',
  'Chuwen', "Eb'", "B'en", 'Ix', 'Men',
  "K'ib'", "Kab'an", "Etz'nab'", 'Kawak', 'Ajaw',
];

export const HAAB_MONTHS = [
  'Pop', "Wo'", 'Sip', "Sotz'", 'Sek',
  'Xul', "Yaxk'in", 'Mol', "Ch'en", 'Yax',
  'Sak', 'Keh', 'Mak', "K'ank'in", 'Muwan',
  'Pax', "K'ayab'", "Kumk'u", "Wayeb'",
];

// Seasonal windows within the 365-day Haab' solar year:
// Day 0..84   (85 days):  Dry Season (ideal for clearing forest & dredging)
// Day 85..149 (65 days):  Early Rains (ideal planting window + 1st Zenith at day 125..134)
// Day 150..249 (100 days): Peak Monsoon (reservoir & chultunes fill; 2nd Zenith at day 215..224)
// Day 250..309 (60 days): Late Rains (harvest & fallow rotation)
// Day 310..364 (55 days): Dry Season returning

export const RAIN_START_DAY = 85;
export const MONSOON_START_DAY = 150;
export const LATE_RAIN_START_DAY = 250;
export const DRY_RETURN_DAY = 310;

export const ZENITH_WINDOWS: [number, number][] = [
  [124, 133],
  [214, 223],
];

export function getDroughtSeverityForDay(totalDay: number): DroughtSeverity {
  const year = Math.floor(totalDay / DAYS_PER_YEAR) + 1;
  const dayOfYear = totalDay % DAYS_PER_YEAR;

  // Year 1: Abundant rains — learn milpa & reservoir rhythm
  if (year === 1) return 'none';

  // Year 2: Mild dry spell during late dry season & delayed early rains
  if (year === 2) {
    if (dayOfYear >= 50 && dayOfYear < 135) return 'mild';
    return 'none';
  }

  // Year 3: Multi-year drought begins — severe dry period & weak monsoon
  if (year === 3) {
    if (dayOfYear >= 20 && dayOfYear < 185) return 'severe';
    if (dayOfYear >= 260) return 'mild';
    return 'none';
  }

  // Year 4: Peak of the Great Multi-Year Drought (tests chultunes, rationing, & trade!)
  if (year === 4) {
    if (dayOfYear < 210) return 'severe';
    if (dayOfYear < 275) return 'mild';
    return 'none';
  }

  // Year 5: Recovery & Final Zenith Harvest
  if (year === 5) {
    if (dayOfYear < 70) return 'mild';
    return 'none';
  }

  return 'none';
}

export function computeCalendar(totalDayInput: number): CalendarInfo {
  const totalDay = Math.max(0, Math.floor(totalDayInput));
  const year = Math.floor(totalDay / DAYS_PER_YEAR) + 1;
  const dayOfYear = totalDay % DAYS_PER_YEAR;

  // 260-day Tzolk'in
  const tzolkinIndex = totalDay % 260;
  const tzolkinNumber = (tzolkinIndex % 13) + 1;
  const tzolkinDayName = TZOLKIN_NAMES[tzolkinIndex % 20];

  // 365-day Haab'
  const haabMonthIdx = Math.min(18, Math.floor(dayOfYear / 20));
  const haabDay = dayOfYear - haabMonthIdx * 20;
  const haabMonthName = HAAB_MONTHS[haabMonthIdx];

  let season: SeasonKind = 'dry';
  let seasonLabel = 'Dry Season';
  if (dayOfYear >= RAIN_START_DAY && dayOfYear < MONSOON_START_DAY) {
    season = 'early_rain';
    seasonLabel = 'Early Rains';
  } else if (dayOfYear >= MONSOON_START_DAY && dayOfYear < LATE_RAIN_START_DAY) {
    season = 'monsoon';
    seasonLabel = 'Peak Monsoon';
  } else if (dayOfYear >= LATE_RAIN_START_DAY && dayOfYear < DRY_RETURN_DAY) {
    season = 'late_rain';
    seasonLabel = 'Late Rains';
  }

  const isZenith = ZENITH_WINDOWS.some(([a, b]) => dayOfYear >= a && dayOfYear <= b);

  // Days to next zenith
  let daysToNextZenith = 999;
  for (const [start] of ZENITH_WINDOWS) {
    const diff = start >= dayOfYear ? start - dayOfYear : DAYS_PER_YEAR - dayOfYear + start;
    if (diff < daysToNextZenith) daysToNextZenith = diff;
  }
  if (isZenith) daysToNextZenith = 0;

  // Days to next rain window
  let daysToNextRain = 0;
  if (season === 'dry') {
    daysToNextRain = dayOfYear < RAIN_START_DAY
      ? RAIN_START_DAY - dayOfYear
      : DAYS_PER_YEAR - dayOfYear + RAIN_START_DAY;
  }

  const droughtSeverity = getDroughtSeverityForDay(totalDay);

  // Forecast message
  let forecastText = '';
  if (droughtSeverity === 'severe') {
    forecastText = 'SEVERE DROUGHT · Ration water & rely on chultunes!';
  } else if (droughtSeverity === 'mild') {
    forecastText = 'Dry Spell Active · Conserve water & maintain trade.';
  } else if (isZenith) {
    forecastText = 'Zenith Alignment! +20% yield on newly planted milpas.';
  } else if (year === 2 && dayOfYear >= 280) {
    forecastText = 'Astronomers warn: Multi-year drought looms in Year 3!';
  } else if (season === 'dry') {
    forecastText = `Rains in ${daysToNextRain}d · Good window to Clear & Dredge.`;
  } else if (season === 'early_rain') {
    forecastText = `Planting Window · Next Zenith in ${daysToNextZenith}d.`;
  } else if (season === 'monsoon') {
    forecastText = 'Heavy Monsoon · Divert plaza runoff to fill chultunes.';
  } else {
    forecastText = 'Late Rains · Harvest crops & rest worn plots Fallow.';
  }

  return {
    totalDay,
    year,
    dayOfYear,
    tzolkinNumber,
    tzolkinDayName,
    tzolkinIndex,
    haabDay,
    haabMonthName,
    season,
    seasonLabel,
    isZenith,
    daysToNextZenith,
    daysToNextRain,
    droughtSeverity,
    forecastText,
  };
}
