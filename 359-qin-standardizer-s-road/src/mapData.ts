import type { QuotaConfig, QuotaMode, RankTier, RoadNode, RoadStretchDef } from './types';

export const WORLD_W = 1600;
export const WORLD_H = 900;
export const CONVOYS_GOAL = 18;
export const MAX_AUDITS = 3;

export const ROAD_NODES: RoadNode[] = [
  // Northern Wall Garrisons
  { id: 'gar_west', name: 'Lintao Garrison', kind: 'garrison', x: 340, y: 142, stateLabel: 'NORTH WALL' },
  { id: 'gar_center', name: 'Jiuyuan Garrison', kind: 'garrison', x: 800, y: 132, stateLabel: 'NORTH WALL' },
  { id: 'gar_east', name: 'Liaodong Garrison', kind: 'garrison', x: 1260, y: 142, stateLabel: 'NORTH WALL' },

  // Imperial Capital Hub
  { id: 'xianyang', name: 'Xianyang Capital', kind: 'capital', x: 800, y: 492, stateLabel: 'QIN HUB' },

  // Former Warring States Regional Depots
  { id: 'zhao', name: 'Zhao Depot', kind: 'depot', x: 420, y: 342, stateLabel: 'ZHAO' },
  { id: 'yan', name: 'Yan Depot', kind: 'depot', x: 1180, y: 342, stateLabel: 'YAN' },
  { id: 'wei', name: 'Wei Depot', kind: 'depot', x: 255, y: 618, stateLabel: 'WEI' },
  { id: 'han', name: 'Han Depot', kind: 'depot', x: 560, y: 745, stateLabel: 'HAN' },
  { id: 'chu', name: 'Chu Depot', kind: 'depot', x: 1040, y: 745, stateLabel: 'CHU' },
  { id: 'qi', name: 'Qi Depot', kind: 'depot', x: 1345, y: 618, stateLabel: 'QI' },
];

export const ROAD_STRETCHES: RoadStretchDef[] = [
  {
    id: 'stretch_wei',
    name: 'Western Wei Causeway',
    fromNodeId: 'wei',
    toNodeId: 'zhao',
    points: [
      { x: 255, y: 618 },
      { x: 320, y: 478 },
      { x: 420, y: 342 },
    ],
    requiredConversions: 3,
    targetGarrisonId: 'gar_west',
    convoyPath: [
      { x: 255, y: 618 },
      { x: 320, y: 478 },
      { x: 420, y: 342 },
      { x: 375, y: 235 },
      { x: 340, y: 142 },
    ],
  },
  {
    id: 'stretch_zhao',
    name: 'Lintao Frontier Spur',
    fromNodeId: 'zhao',
    toNodeId: 'gar_west',
    points: [
      { x: 420, y: 342 },
      { x: 375, y: 235 },
      { x: 340, y: 142 },
    ],
    requiredConversions: 3,
    targetGarrisonId: 'gar_west',
    convoyPath: [
      { x: 420, y: 342 },
      { x: 375, y: 235 },
      { x: 340, y: 142 },
    ],
  },
  {
    id: 'stretch_han',
    name: 'Han-Xianyang Trunk',
    fromNodeId: 'han',
    toNodeId: 'xianyang',
    points: [
      { x: 560, y: 745 },
      { x: 675, y: 620 },
      { x: 800, y: 492 },
    ],
    requiredConversions: 3,
    targetGarrisonId: 'gar_center',
    convoyPath: [
      { x: 560, y: 745 },
      { x: 675, y: 620 },
      { x: 800, y: 492 },
      { x: 800, y: 312 },
      { x: 800, y: 132 },
    ],
  },
  {
    id: 'stretch_straight',
    name: 'Imperial Straight Road',
    fromNodeId: 'xianyang',
    toNodeId: 'gar_center',
    points: [
      { x: 800, y: 492 },
      { x: 800, y: 312 },
      { x: 800, y: 132 },
    ],
    requiredConversions: 3,
    targetGarrisonId: 'gar_center',
    convoyPath: [
      { x: 800, y: 492 },
      { x: 800, y: 312 },
      { x: 800, y: 132 },
    ],
  },
  {
    id: 'stretch_chu',
    name: 'Southern Chu Highway',
    fromNodeId: 'chu',
    toNodeId: 'xianyang',
    points: [
      { x: 1040, y: 745 },
      { x: 925, y: 620 },
      { x: 800, y: 492 },
    ],
    requiredConversions: 3,
    targetGarrisonId: 'gar_center',
    convoyPath: [
      { x: 1040, y: 745 },
      { x: 925, y: 620 },
      { x: 800, y: 492 },
      { x: 800, y: 312 },
      { x: 800, y: 132 },
    ],
  },
  {
    id: 'stretch_qi_yan',
    name: 'Eastern Qi-Yan Turnpike',
    fromNodeId: 'qi',
    toNodeId: 'gar_east',
    points: [
      { x: 1345, y: 618 },
      { x: 1260, y: 475 },
      { x: 1180, y: 342 },
      { x: 1222, y: 235 },
      { x: 1260, y: 142 },
    ],
    requiredConversions: 4,
    targetGarrisonId: 'gar_east',
    convoyPath: [
      { x: 1345, y: 618 },
      { x: 1260, y: 475 },
      { x: 1180, y: 342 },
      { x: 1222, y: 235 },
      { x: 1260, y: 142 },
    ],
  },
];

// Cross-links drawn on the map so the inspector can traverse laterally cleanly
export const CROSS_ROADS: Array<Array<{ x: number; y: number }>> = [
  [
    { x: 420, y: 342 },
    { x: 610, y: 418 },
    { x: 800, y: 492 },
  ],
  [
    { x: 800, y: 492 },
    { x: 990, y: 418 },
    { x: 1180, y: 342 },
  ],
  [
    { x: 560, y: 745 },
    { x: 800, y: 765 },
    { x: 1040, y: 745 },
  ],
];

export const QUOTA_CONFIGS: Record<QuotaMode, QuotaConfig> = {
  lenient: {
    mode: 'lenient',
    label: 'Lenient',
    convoySpeedMult: 0.85,
    stampTimeMult: 1.15,
    unrestPerSec: -1.8,
    stampUnrestDelta: -1.5,
    spawnRateMult: 0.85,
    scoreMult: 0.9,
  },
  standard: {
    mode: 'standard',
    label: 'Standard',
    convoySpeedMult: 1.15,
    stampTimeMult: 1.0,
    unrestPerSec: 0.45,
    stampUnrestDelta: 1.4,
    spawnRateMult: 1.05,
    scoreMult: 1.0,
  },
  harsh: {
    mode: 'harsh',
    label: 'Harsh Legalist',
    convoySpeedMult: 1.65,
    stampTimeMult: 0.65,
    unrestPerSec: 2.85,
    stampUnrestDelta: 4.5,
    spawnRateMult: 1.32,
    scoreMult: 1.25,
  },
};

export const RANK_TIERS: RankTier[] = [
  { minScore: 0, title: 'Junior Road Warden' },
  { minScore: 900, title: 'Bronze Gauge Overseer' },
  { minScore: 2000, title: 'Highway Intendant' },
  { minScore: 3400, title: 'Imperial Standardizer' },
  { minScore: 5200, title: 'Grand Chancellor of Roads' },
];

export function getRankForScore(score: number): string {
  let rank = RANK_TIERS[0].title;
  for (const tier of RANK_TIERS) {
    if (score >= tier.minScore) {
      rank = tier.title;
    }
  }
  return rank;
}

export function samplePolyline(
  points: Array<{ x: number; y: number }>,
  t: number
): { x: number; y: number; angle: number } {
  if (points.length < 2) {
    return { x: points[0]?.x ?? 0, y: points[0]?.y ?? 0, angle: -Math.PI / 2 };
  }
  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }
  const targetDist = Math.max(0, Math.min(1, t)) * total;
  let acc = 0;
  for (let i = 0; i < segLengths.length; i++) {
    const segLen = segLengths[i];
    if (acc + segLen >= targetDist || i === segLengths.length - 1) {
      const localT = segLen > 0 ? (targetDist - acc) / segLen : 0;
      const p0 = points[i];
      const p1 = points[i + 1];
      return {
        x: p0.x + (p1.x - p0.x) * localT,
        y: p0.y + (p1.y - p0.y) * localT,
        angle: Math.atan2(p1.y - p0.y, p1.x - p0.x),
      };
    }
    acc += segLen;
  }
  const last = points[points.length - 1];
  return { x: last.x, y: last.y, angle: -Math.PI / 2 };
}
