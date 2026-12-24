import { MapEdgeConfig, MapNodeConfig, RegionId } from './types';

export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 900;

export const HORSE_STAMINA_RADIUS = 275;
export const PROSPERITY_GOAL = 800;

export const COSTS = {
  buildStation: 55,
  restockFodder: 20,
  stokeWarmth: 20,
  dispatchRepair: 30,
  upgradeStation: 70,
  issuePaiza: 25,
  patrolBandit: 20,
} as const;

export const MAP_NODES: MapNodeConfig[] = [
  // 4 Major Imperial Hubs
  {
    id: 'karakorum',
    name: 'Karakorum',
    subtitle: 'Imperial Capital',
    x: 1420,
    y: 445,
    kind: 'capital',
    region: 'east',
    startBuilt: true,
  },
  {
    id: 'samarkand',
    name: 'Samarkand',
    subtitle: 'Silk Road Oasis',
    x: 815,
    y: 490,
    kind: 'hub',
    region: 'center',
    startBuilt: true,
  },
  {
    id: 'tabriz',
    name: 'Tabriz',
    subtitle: 'Persia Hub',
    x: 215,
    y: 635,
    kind: 'hub',
    region: 'west',
    startBuilt: true,
  },
  {
    id: 'sarai',
    name: 'Sarai',
    subtitle: 'Eastern Europe Hub',
    x: 205,
    y: 225,
    kind: 'hub',
    region: 'west',
    startBuilt: true,
  },

  // Eastern Steppe Corridor (Karakorum <-> Samarkand)
  {
    id: 'orkhon',
    name: 'Orkhon Crossing',
    subtitle: 'East Steppe Yam',
    x: 1215,
    y: 425,
    kind: 'yam',
    region: 'east',
    startBuilt: true,
  },
  {
    id: 'dzungaria',
    name: 'Dzungaria Pass',
    subtitle: 'Highland Relay Site',
    x: 1015,
    y: 455,
    kind: 'yam',
    region: 'east',
    startBuilt: false,
  },
  {
    id: 'tianshan',
    name: 'Tian Shan Post',
    subtitle: 'Southern Bypass',
    x: 1110,
    y: 615,
    kind: 'yam',
    region: 'east',
    startBuilt: false,
  },

  // Northwestern Corridor (Samarkand <-> Sarai)
  {
    id: 'syrdarya',
    name: 'Syr Darya Ford',
    subtitle: 'River Relay Yam',
    x: 615,
    y: 375,
    kind: 'yam',
    region: 'center',
    startBuilt: true,
  },
  {
    id: 'kipchak',
    name: 'Kipchak Steppe',
    subtitle: 'Western Plains Site',
    x: 410,
    y: 295,
    kind: 'yam',
    region: 'west',
    startBuilt: false,
  },
  {
    id: 'uralpost',
    name: 'Ural River Post',
    subtitle: 'Northern Frontier Site',
    x: 520,
    y: 195,
    kind: 'yam',
    region: 'west',
    startBuilt: false,
  },

  // Southwestern Silk Road Corridor (Samarkand <-> Tabriz)
  {
    id: 'amudarya',
    name: 'Amu Darya Oasis',
    subtitle: 'Oasis Relay Yam',
    x: 615,
    y: 610,
    kind: 'yam',
    region: 'center',
    startBuilt: true,
  },
  {
    id: 'merv',
    name: 'Merv Caravanserai',
    subtitle: 'Desert Silk Site',
    x: 415,
    y: 625,
    kind: 'yam',
    region: 'west',
    startBuilt: false,
  },
  {
    id: 'caspian',
    name: 'Caspian Gate',
    subtitle: 'Cross-Steppe Link',
    x: 345,
    y: 485,
    kind: 'yam',
    region: 'west',
    startBuilt: false,
  },
];

export const MAP_EDGES: MapEdgeConfig[] = [
  // East corridor
  { from: 'karakorum', to: 'orkhon' },
  { from: 'orkhon', to: 'dzungaria' },
  { from: 'dzungaria', to: 'samarkand' },
  { from: 'orkhon', to: 'tianshan' },
  { from: 'tianshan', to: 'samarkand' },

  // Northwest corridor
  { from: 'samarkand', to: 'syrdarya' },
  { from: 'syrdarya', to: 'kipchak' },
  { from: 'kipchak', to: 'sarai' },
  { from: 'syrdarya', to: 'uralpost' },
  { from: 'uralpost', to: 'sarai' },

  // Southwest corridor
  { from: 'samarkand', to: 'amudarya' },
  { from: 'amudarya', to: 'merv' },
  { from: 'merv', to: 'tabriz' },

  // Cross-steppe links
  { from: 'kipchak', to: 'caspian' },
  { from: 'merv', to: 'caspian' },
  { from: 'caspian', to: 'tabriz' },
  { from: 'caspian', to: 'sarai' },
];

export const REGION_CENTERS: Record<RegionId, { x: number; y: number; name: string }> = {
  west: { x: 350, y: 455, name: 'Western Steppe' },
  center: { x: 760, y: 485, name: 'Central Oasis' },
  east: { x: 1185, y: 470, name: 'Eastern Highlands' },
};

export function buildAdjacency(): Map<string, string[]> {
  const adj = new Map<string, string[]>();
  for (const n of MAP_NODES) {
    adj.set(n.id, []);
  }
  for (const e of MAP_EDGES) {
    adj.get(e.from)?.push(e.to);
    adj.get(e.to)?.push(e.from);
  }
  return adj;
}

/**
 * Shortest-path routing that prefers built Yam stations with fodder,
 * while still allowing passage through unbuilt sites at higher cost.
 */
export function findBestPath(
  startId: string,
  endId: string,
  nodes: Map<string, { x: number; y: number; built: boolean; fodder: number; warmth: number; kind: string }>,
  adj: Map<string, string[]>,
): string[] {
  const dist = new Map<string, number>();
  const prev = new Map<string, string | null>();
  const visited = new Set<string>();

  for (const id of nodes.keys()) {
    dist.set(id, Infinity);
    prev.set(id, null);
  }
  dist.set(startId, 0);

  while (visited.size < nodes.size) {
    let u: string | null = null;
    let best = Infinity;
    for (const [id, d] of dist.entries()) {
      if (!visited.has(id) && d < best) {
        best = d;
        u = id;
      }
    }
    if (!u || u === endId) break;
    visited.add(u);

    const nodeU = nodes.get(u)!;
    const neighbors = adj.get(u) ?? [];
    for (const v of neighbors) {
      if (visited.has(v)) continue;
      const nodeV = nodes.get(v)!;
      const segLen = Math.hypot(nodeV.x - nodeU.x, nodeV.y - nodeU.y);
      let weight = segLen;
      if (v !== endId && nodeV.kind === 'yam') {
        if (!nodeV.built) weight *= 1.65;
        else if (nodeV.fodder < 15 || nodeV.warmth < 15) weight *= 1.35;
      }
      const alt = best + weight;
      if (alt < (dist.get(v) ?? Infinity)) {
        dist.set(v, alt);
        prev.set(v, u);
      }
    }
  }

  const path: string[] = [];
  let cur: string | null = endId;
  while (cur) {
    path.unshift(cur);
    cur = prev.get(cur) ?? null;
  }
  return path[0] === startId ? path : [startId, endId];
}
