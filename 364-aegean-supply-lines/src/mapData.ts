import { HexCell, UnitToken } from './types';

export const MAP_COLS = 11;
export const MAP_ROWS = 7;

export function hexId(col: number, row: number): string {
  return `${col},${row}`;
}

export function oddRToAxial(col: number, row: number): { q: number; r: number } {
  const q = col - ((row - (row & 1)) >> 1);
  return { q, r: row };
}

export function hexDistance(c1: number, r1: number, c2: number, r2: number): number {
  const a = oddRToAxial(c1, r1);
  const b = oddRToAxial(c2, r2);
  return (
    Math.abs(a.q - b.q) +
    Math.abs(a.q + a.r - b.q - b.r) +
    Math.abs(a.r - b.r)
  ) / 2;
}

const EVEN_ROW_DIRS: Array<[number, number]> = [
  [+1, 0], [0, -1], [-1, -1], [-1, 0], [-1, +1], [0, +1],
];
const ODD_ROW_DIRS: Array<[number, number]> = [
  [+1, 0], [+1, -1], [0, -1], [-1, 0], [0, +1], [+1, +1],
];

export function getNeighborCoords(col: number, row: number): Array<{ col: number; row: number }> {
  const dirs = (row & 1) === 1 ? ODD_ROW_DIRS : EVEN_ROW_DIRS;
  const out: Array<{ col: number; row: number }> = [];
  for (const [dc, dr] of dirs) {
    const nc = col + dc;
    const nr = row + dr;
    if (nc >= 0 && nc < MAP_COLS && nr >= 0 && nr < MAP_ROWS) {
      out.push({ col: nc, row: nr });
    }
  }
  return out;
}

/** Ordered Black Sea Grain Route from Hellespont (NE) to Athens (Piraeus) */
export const GRAIN_LANE_COORDS: Array<{ col: number; row: number }> = [
  { col: 9, row: 0 },
  { col: 8, row: 1 },
  { col: 7, row: 1 },
  { col: 6, row: 1 },
  { col: 5, row: 1 },
  { col: 4, row: 2 },
  { col: 3, row: 2 },
  { col: 2, row: 2 },
];

export const ATHENS_COORD = { col: 2, row: 2 };
export const SPARTA_COORD = { col: 1, row: 4 };
export const HELLESPONT_COORD = { col: 9, row: 0 };

const LAND_HEXES = new Set([
  '0,0', '1,0', '2,0', '3,0', // Macedonia / Thrace
  '0,1', '1,1',               // Thessaly
  '0,2', '1,2',               // Boeotia
  '10,0', '10,1', '10,2', '10,3', '10,4', '10,5', // Asia Minor / Anatolia
  '3,6', '4,6', '5,6',        // Crete
]);

const PELOPONNESE_HEXES = new Set([
  '0,3', '1,3', // Corinth & Megara (bordering Attica)
  '0,4',        // Arcadia
  '0,5', '1,5', // Laconia / Messenia
]);

interface IslandSpec {
  col: number;
  row: number;
  id: string;
  name: string;
  loyalty: number;
  baseSilver: number;
}

const ISLAND_SPECS: IslandSpec[] = [
  { col: 8, row: 2, id: 'lesbos', name: 'Lesbos', loyalty: 74, baseSilver: 14 },
  { col: 8, row: 3, id: 'chios', name: 'Chios', loyalty: 80, baseSilver: 13 },
  { col: 5, row: 4, id: 'naxos', name: 'Naxos', loyalty: 68, baseSilver: 12 },
  { col: 8, row: 4, id: 'samos', name: 'Samos', loyalty: 72, baseSilver: 15 },
  { col: 9, row: 6, id: 'rhodes', name: 'Rhodes', loyalty: 76, baseSilver: 18 },
];

export function createInitialHexes(): HexCell[] {
  const grainSet = new Set(GRAIN_LANE_COORDS.map((c) => hexId(c.col, c.row)));
  const islandMap = new Map<string, IslandSpec>();
  for (const isl of ISLAND_SPECS) {
    islandMap.set(hexId(isl.col, isl.row), isl);
  }

  const hexes: HexCell[] = [];
  for (let row = 0; row < MAP_ROWS; row++) {
    for (let col = 0; col < MAP_COLS; col++) {
      const id = hexId(col, row);
      const isGrainLane = grainSet.has(id);

      if (col === ATHENS_COORD.col && row === ATHENS_COORD.row) {
        hexes.push({
          col, row, id,
          terrain: 'athens',
          name: 'Athens & Long Walls',
          isGrainLane: true,
        });
      } else if (col === SPARTA_COORD.col && row === SPARTA_COORD.row) {
        hexes.push({
          col, row, id,
          terrain: 'sparta',
          name: 'Sparta (Peloponnese)',
          isGrainLane: false,
        });
      } else if (col === HELLESPONT_COORD.col && row === HELLESPONT_COORD.row) {
        hexes.push({
          col, row, id,
          terrain: 'grain_port',
          name: 'Hellespont Grain Gate',
          isGrainLane: true,
        });
      } else if (islandMap.has(id)) {
        const spec = islandMap.get(id)!;
        hexes.push({
          col, row, id,
          terrain: 'island',
          name: spec.name,
          isGrainLane,
          islandId: spec.id,
          loyalty: spec.loyalty,
          tribute: 'standard',
          status: 'loyal',
          baseSilver: spec.baseSilver,
        });
      } else if (PELOPONNESE_HEXES.has(id)) {
        const regionNames: Record<string, string> = {
          '0,3': 'Corinth',
          '1,3': 'Megara Isthmus',
          '0,4': 'Arcadia',
          '0,5': 'Messenia',
          '1,5': 'Laconia Coast',
        };
        hexes.push({
          col, row, id,
          terrain: 'peloponnese',
          name: regionNames[id] || 'Peloponnese',
          isGrainLane: false,
        });
      } else if (LAND_HEXES.has(id)) {
        let name = 'Aegean Coast';
        if (row === 0 && col <= 3) name = 'Thrace & Macedonia';
        else if (col === 10) name = 'Ionian Coast (Asia Minor)';
        else if (row === 6) name = 'Crete';
        else name = 'Mainland Greece';
        hexes.push({
          col, row, id,
          terrain: 'land',
          name,
          isGrainLane: false,
        });
      } else {
        const seaName = isGrainLane ? 'Black Sea Grain Lane' : 'Aegean Sea';
        hexes.push({
          col, row, id,
          terrain: 'sea',
          name: seaName,
          isGrainLane,
        });
      }
    }
  }
  return hexes;
}

export function createInitialUnits(): UnitToken[] {
  return [
    {
      id: 'fleet_piraeus',
      name: '1st Trireme Squadron',
      faction: 'athens',
      kind: 'trireme',
      col: 3,
      row: 2,
      strength: 100,
      maxMoves: 3,
      movesLeft: 3,
      isOverextended: false,
    },
    {
      id: 'fleet_aegean',
      name: '2nd Delian Squadron',
      faction: 'athens',
      kind: 'trireme',
      col: 6,
      row: 3,
      strength: 100,
      maxMoves: 3,
      movesLeft: 3,
      isOverextended: false,
    },
    {
      id: 'supply_convoy_1',
      name: 'Black Sea Grain Convoy',
      faction: 'athens',
      kind: 'supply',
      col: 6,
      row: 1,
      strength: 80,
      maxMoves: 2,
      movesLeft: 2,
      isOverextended: false,
    },
    {
      id: 'sparta_phalanx',
      name: 'Spartan Hoplite Phalanx',
      faction: 'sparta',
      kind: 'hoplite',
      col: 1,
      row: 3,
      strength: 100,
      maxMoves: 1,
      movesLeft: 1,
    },
    {
      id: 'sparta_raider_1',
      name: 'Corinthian Raider Galley',
      faction: 'sparta',
      kind: 'raider',
      col: 3,
      row: 5,
      strength: 70,
      maxMoves: 2,
      movesLeft: 2,
    },
  ];
}
