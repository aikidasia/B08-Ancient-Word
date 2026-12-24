import { LaneId, PortDef, RationLevel, TheaterId, Vec2 } from './types';

export const MONTHS = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
] as const;

export const START_YEAR = 1941;
export const START_MONTH_OFFSET = 4; // May 1941 (0-indexed)
export const TOTAL_CAMPAIGN_MONTHS = 48; // May 1941 -> May 1945
export const SECONDS_PER_MONTH = 4.2; // ~3.3 minutes at 1x, ~1.7 min at 2x

export const PORTS: Record<string, PortDef> = {
  HAL: {
    id: 'HAL',
    name: 'Halifax Assembly',
    shortLabel: 'HALIFAX',
    pos: { x: 0.22, y: 0.56 },
    kind: 'source',
  },
  NYC: {
    id: 'NYC',
    name: 'New York Yard',
    shortLabel: 'NEW YORK',
    pos: { x: 0.13, y: 0.71 },
    kind: 'source',
  },
  UK: {
    id: 'UK',
    name: 'Liverpool (Britain)',
    shortLabel: 'BRITAIN',
    pos: { x: 0.80, y: 0.35 },
    kind: 'theater',
    theaterId: 'UK',
  },
  EUR: {
    id: 'EUR',
    name: 'Normandy (Europe)',
    shortLabel: 'EUROPE',
    pos: { x: 0.83, y: 0.47 },
    kind: 'theater',
    theaterId: 'EUR',
  },
  MED: {
    id: 'MED',
    name: 'Gibraltar (Med)',
    shortLabel: 'MEDITERRANEAN',
    pos: { x: 0.79, y: 0.77 },
    kind: 'theater',
    theaterId: 'MED',
  },
  PAC: {
    id: 'PAC',
    name: 'Panama / Pacific',
    shortLabel: 'PACIFIC CANAL',
    pos: { x: 0.12, y: 0.89 },
    kind: 'theater',
    theaterId: 'PAC',
  },
};

export const LANE_WAYPOINTS: Record<LaneId, Vec2[]> = {
  NORTH: [
    { x: 0.22, y: 0.56 },
    { x: 0.36, y: 0.39 },
    { x: 0.53, y: 0.28 },
    { x: 0.69, y: 0.27 },
  ],
  CENTER: [
    { x: 0.22, y: 0.56 },
    { x: 0.38, y: 0.51 },
    { x: 0.53, y: 0.47 },
    { x: 0.68, y: 0.43 },
  ],
  SOUTH: [
    { x: 0.13, y: 0.71 },
    { x: 0.32, y: 0.72 },
    { x: 0.50, y: 0.70 },
    { x: 0.66, y: 0.73 },
  ],
  PACIFIC: [
    { x: 0.13, y: 0.71 },
    { x: 0.17, y: 0.80 },
    { x: 0.12, y: 0.89 },
  ],
};

export function buildRouteWaypoints(theater: TheaterId, lane: LaneId): Vec2[] {
  if (theater === 'PAC') {
    return LANE_WAYPOINTS.PACIFIC.map((p) => ({ ...p }));
  }
  const effectiveLane: LaneId = lane === 'PACIFIC' ? 'CENTER' : lane;
  const base = LANE_WAYPOINTS[effectiveLane].map((p) => ({ ...p }));
  const dest = PORTS[theater].pos;

  // Smooth transition from final sea waypoint to destination port
  if (effectiveLane === 'NORTH' && theater === 'MED') {
    base.push({ x: 0.72, y: 0.55 });
  } else if (effectiveLane === 'SOUTH' && (theater === 'UK' || theater === 'EUR')) {
    base.push({ x: 0.73, y: 0.54 });
  }
  base.push({ ...dest });
  return base;
}

export interface WarPhaseDef {
  index: number;
  startMonth: number;
  name: string;
  wolfpackCap: number;
  wolfpackSpawnSec: number;
}

export const WAR_PHASES: WarPhaseDef[] = [
  {
    index: 0,
    startMonth: 0,
    name: 'PHASE I: ATLANTIC LIFELINE',
    wolfpackCap: 3,
    wolfpackSpawnSec: 17,
  },
  {
    index: 1,
    startMonth: 12, // May 1942
    name: 'PHASE II: TORCH & DRUMBEAT',
    wolfpackCap: 4,
    wolfpackSpawnSec: 14,
  },
  {
    index: 2,
    startMonth: 26, // Jul 1943
    name: 'PHASE III: OVERLORD BUILDUP',
    wolfpackCap: 5,
    wolfpackSpawnSec: 12,
  },
  {
    index: 3,
    startMonth: 38, // Jul 1944
    name: 'PHASE IV: FINAL VICTORY PUSH',
    wolfpackCap: 4,
    wolfpackSpawnSec: 13,
  },
];

export const RATION_EFFECTS: Record<
  RationLevel,
  { label: string; outputMult: number; moralePerSec: number }
> = {
  LIGHT: { label: '+Morale / -20% Output', outputMult: 0.8, moralePerSec: 0.65 },
  STANDARD: { label: 'Balanced Output', outputMult: 1.0, moralePerSec: 0.1 },
  STRICT: { label: '+25% Output / -Morale', outputMult: 1.25, moralePerSec: -0.45 },
  TOTAL_WAR: { label: '+55% Output / --Morale', outputMult: 1.55, moralePerSec: -1.1 },
};

export const WOLFPACK_NAMES = [
  'HECHT', 'WEST', 'STIER', 'PANTHER', 'VORWARTS',
  'DRAUFGANGER', 'SEERAUBER', 'NEBEL', 'EISBAR', 'DELPHIN',
];

export const INTERCEPT_SNIPPETS: Record<LaneId, string[]> = {
  NORTH: [
    'ENIGMA TRITON // GRID AK-41 // PACK FORMING SOUTH OF ICELAND',
    'ENIGMA SHARK // NORTHERN APPROACHES // 5 BOATS ON PATROL',
  ],
  CENTER: [
    'ENIGMA SHARK // GRID BD-28 // MID-ATLANTIC GAP PATROL LINE',
    'ENIGMA TRITON // CENTRAL LANE // WOLFPACK CLOSING ON GAP',
  ],
  SOUTH: [
    'ENIGMA HYDRA // AZORES SECTOR // INTERCEPTING GIBRALTAR LANE',
    'ENIGMA SHARK // SOUTHERN CORRIDOR // SURFACE REFUELING',
  ],
  PACIFIC: [
    'MAGIC SIGNAL // COASTAL APPROACH // RAIDER NEAR CANAL ROUTE',
    'ENIGMA DRUMBEAT // WESTERN SEABOARD // SUBMARINE SIGHTED',
  ],
};

export interface QuotaTemplate {
  theater: TheaterId;
  operationName: string;
  minPhase: number;
  supplies: number;
  landing: number;
  durationSec: number;
}

export const QUOTA_TEMPLATES: QuotaTemplate[] = [
  {
    theater: 'UK',
    operationName: 'Atlantic Lifeline (Britain)',
    minPhase: 0,
    supplies: 80,
    landing: 0,
    durationSec: 46,
  },
  {
    theater: 'PAC',
    operationName: 'Pacific Coral Buildup',
    minPhase: 0,
    supplies: 40,
    landing: 1,
    durationSec: 52,
  },
  {
    theater: 'MED',
    operationName: 'Operation Torch (Med)',
    minPhase: 1,
    supplies: 80,
    landing: 2,
    durationSec: 54,
  },
  {
    theater: 'UK',
    operationName: 'Bomber Command Stockpile',
    minPhase: 1,
    supplies: 120,
    landing: 0,
    durationSec: 50,
  },
  {
    theater: 'PAC',
    operationName: 'Island-Hopping Assault',
    minPhase: 1,
    supplies: 60,
    landing: 2,
    durationSec: 54,
  },
  {
    theater: 'EUR',
    operationName: 'Operation Overlord Prep',
    minPhase: 2,
    supplies: 120,
    landing: 3,
    durationSec: 58,
  },
  {
    theater: 'MED',
    operationName: 'Italian Campaign Supply',
    minPhase: 2,
    supplies: 80,
    landing: 1,
    durationSec: 52,
  },
  {
    theater: 'EUR',
    operationName: 'Rhine Breakout Sustainment',
    minPhase: 3,
    supplies: 140,
    landing: 2,
    durationSec: 54,
  },
  {
    theater: 'PAC',
    operationName: 'Okinawa Amphibious Fleet',
    minPhase: 3,
    supplies: 80,
    landing: 3,
    durationSec: 56,
  },
];

export function formatCampaignDate(monthIndex: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_CAMPAIGN_MONTHS, Math.floor(monthIndex)));
  const totalMonths = START_MONTH_OFFSET + clamped;
  const year = START_YEAR + Math.floor(totalMonths / 12);
  const month = MONTHS[totalMonths % 12];
  return `${month} ${year}`;
}
