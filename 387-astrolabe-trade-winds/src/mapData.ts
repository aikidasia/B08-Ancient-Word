import type { LandPolygon, PortDef, ReefDef, Vec2, WindSample } from './types';

export const WORLD_WIDTH = 2400;
export const WORLD_HEIGHT = 2800;

/** Starting coordinates off the coast of Lisbon / Lagos, Portugal */
export const START_POS: Vec2 = { x: 1485, y: 265 };
export const START_HEADING = 2.25; // SW-ish (radians: 0 = East, PI/2 = South, PI = West)

/** Cape of Good Hope promontory & finish beacon */
export const CAPE_TIP: Vec2 = { x: 1995, y: 2510 };
export const CAPE_FINISH_X = 2025;
export const CAPE_FINISH_MIN_Y = 2500;

/** Convert world Y to latitude in degrees (+North, -South) */
export function worldYToLatitude(y: number): number {
  const t = Math.max(0, Math.min(1, y / WORLD_HEIGHT));
  return 45 - t * 87; // 45°N at top, 42°S at bottom
}

export function latitudeToWorldY(latDeg: number): number {
  return ((45 - latDeg) / 87) * WORLD_HEIGHT;
}

export function formatLatitude(latDeg: number): string {
  const hemi = latDeg >= 0 ? 'N' : 'S';
  const abs = Math.abs(latDeg);
  const deg = Math.floor(abs);
  const min = Math.round((abs - deg) * 60);
  if (min === 60) return `${deg + 1}°00'${hemi}`;
  return `${deg}°${String(min).padStart(2, '0')}'${hemi}`;
}

/** Decorative compass rose placements on the chart */
export const COMPASS_ROSES: Array<{ x: number; y: number; scale: number; primary?: boolean }> = [
  { x: 760, y: 740, scale: 0.72, primary: true },
  { x: 960, y: 1980, scale: 0.82, primary: true },
  { x: 1640, y: 1580, scale: 0.56 },
  { x: 1480, y: 2560, scale: 0.62 },
];

/** Landmass polygons (Iberia, Africa, Brazil, Atlantic Islands) */
export const LAND_POLYGONS: LandPolygon[] = [
  {
    name: 'IBERIA',
    labelX: 1760,
    labelY: 165,
    points: [
      { x: 1580, y: 0 },
      { x: 2400, y: 0 },
      { x: 2400, y: 315 },
      { x: 1840, y: 345 },
      { x: 1690, y: 340 },
      { x: 1595, y: 315 },
      { x: 1560, y: 245 },
      { x: 1570, y: 135 },
      { x: 1545, y: 55 },
    ],
  },
  {
    name: 'AFRICA',
    labelX: 2040,
    labelY: 880,
    points: [
      { x: 1675, y: 390 },
      { x: 1840, y: 385 },
      { x: 2400, y: 390 },
      { x: 2400, y: 2480 },
      { x: 2210, y: 2495 },
      { x: 2095, y: 2515 },
      { x: 1995, y: 2520 }, // Cape of Good Hope promontory
      { x: 1945, y: 2455 },
      { x: 1910, y: 2335 },
      { x: 1875, y: 2170 },
      { x: 1850, y: 1985 },
      { x: 1875, y: 1805 },
      { x: 1925, y: 1645 },
      { x: 1960, y: 1485 },
      { x: 1940, y: 1355 }, // Gulf of Guinea east
      { x: 1795, y: 1315 },
      { x: 1625, y: 1300 },
      { x: 1475, y: 1215 },
      { x: 1390, y: 1110 },
      { x: 1355, y: 985 }, // Cape Verde / Dakar bulge
      { x: 1395, y: 865 },
      { x: 1435, y: 730 },
      { x: 1495, y: 610 }, // Cape Bojador
      { x: 1575, y: 495 },
    ],
  },
  {
    name: 'TERRA DE SANTA CRUZ',
    labelX: 165,
    labelY: 1880,
    points: [
      { x: 0, y: 1510 },
      { x: 215, y: 1575 },
      { x: 385, y: 1690 },
      { x: 405, y: 1815 },
      { x: 350, y: 1965 },
      { x: 255, y: 2125 },
      { x: 115, y: 2280 },
      { x: 0, y: 2350 },
    ],
  },
  {
    name: 'MADEIRA',
    points: [
      { x: 1278, y: 416 },
      { x: 1296, y: 404 },
      { x: 1320, y: 406 },
      { x: 1334, y: 418 },
      { x: 1322, y: 432 },
      { x: 1298, y: 436 },
      { x: 1280, y: 428 },
    ],
  },
  {
    name: 'CANARY IS.',
    points: [
      { x: 1348, y: 556 },
      { x: 1368, y: 540 },
      { x: 1396, y: 538 },
      { x: 1416, y: 550 },
      { x: 1412, y: 568 },
      { x: 1388, y: 576 },
      { x: 1360, y: 572 },
    ],
  },
  {
    name: 'CAPE VERDE',
    points: [
      { x: 1102, y: 966 },
      { x: 1120, y: 948 },
      { x: 1148, y: 946 },
      { x: 1168, y: 960 },
      { x: 1162, y: 982 },
      { x: 1138, y: 992 },
      { x: 1112, y: 986 },
    ],
  },
  {
    name: 'ST. HELENA',
    points: [
      { x: 1404, y: 1954 },
      { x: 1420, y: 1938 },
      { x: 1442, y: 1940 },
      { x: 1456, y: 1956 },
      { x: 1446, y: 1976 },
      { x: 1422, y: 1982 },
      { x: 1406, y: 1970 },
    ],
  },
];

/** Historical Supply Ports along the Atlantic route */
export const PORTS: PortDef[] = [
  {
    id: 'madeira',
    name: 'Funchal, Madeira',
    region: 'North Atlantic Outpost',
    x: 1272,
    y: 422,
    radius: 82,
    desc: 'Fresh mountain spring water and sweet oranges before the long southern crossing.',
  },
  {
    id: 'cape_verde',
    name: 'Ribeira Grande, Cape Verde',
    region: 'Gateway to the Gyre',
    x: 1096,
    y: 974,
    radius: 86,
    desc: 'Stock citrus and casks here before swinging west across the Equatorial Doldrums.',
  },
  {
    id: 'sao_tome',
    name: 'São Tomé Anchorage',
    region: 'Gulf of Guinea',
    x: 1848,
    y: 1390,
    radius: 84,
    desc: 'Emergency tropical anchorage for ships trapped by coastal headwinds.',
  },
  {
    id: 'st_helena',
    name: 'Jamestown Bay, St. Helena',
    region: 'Mid-Atlantic Sanctuary',
    x: 1396,
    y: 1962,
    radius: 90,
    desc: 'A vital island refuge in the South Atlantic gyre with fresh water and wild lemons.',
  },
  {
    id: 'walvis',
    name: 'Angra Pequena',
    region: 'Skeleton Coast',
    x: 1825,
    y: 2225,
    radius: 82,
    desc: 'Rugged southern anchorage; watch for hidden coastal shoals on approach.',
  },
];

/** Hidden Shallow Reefs — concentrated along the African coast, Cape Bojador, and Cape approaches */
export const REEFS: ReefDef[] = [
  // Moroccan & Cape Bojador shoals
  { id: 'r1', x: 1505, y: 515, radius: 34 },
  { id: 'r2', x: 1445, y: 635, radius: 36 },
  { id: 'r3', x: 1385, y: 765, radius: 36 },
  // Banc d'Arguin & Senegal reefs
  { id: 'r4', x: 1325, y: 895, radius: 38 },
  { id: 'r5', x: 1300, y: 1030, radius: 36 },
  { id: 'r6', x: 1370, y: 1165, radius: 34 },
  // Gulf of Guinea coastal shoals
  { id: 'r7', x: 1510, y: 1270, radius: 36 },
  { id: 'r8', x: 1685, y: 1345, radius: 36 },
  { id: 'r9', x: 1895, y: 1475, radius: 34 },
  // Angolan & Namibian coastal hazards (punishes hugging the coast)
  { id: 'r10', x: 1860, y: 1625, radius: 38 },
  { id: 'r11', x: 1810, y: 1775, radius: 38 },
  { id: 'r12', x: 1785, y: 1935, radius: 38 },
  { id: 'r13', x: 1795, y: 2085, radius: 36 },
  { id: 'r14', x: 1835, y: 2310, radius: 38 },
  // Mid-ocean volcanic rocks (sparse)
  { id: 'r15', x: 1010, y: 1210, radius: 32 },
  { id: 'r16', x: 790, y: 1675, radius: 32 },
  { id: 'r17', x: 1190, y: 2340, radius: 34 },
  // Cape of Good Hope approaches (requires careful heading)
  { id: 'r18', x: 1890, y: 2450, radius: 34 },
  { id: 'r19', x: 1945, y: 2565, radius: 34 },
  { id: 'r20', x: 1755, y: 2530, radius: 34 },
];

/**
 * Samples the authentic 15th-century Atlantic Ocean wind vector field (Volta do Mar).
 * - North of 8°N: Strong NE Trade Winds blowing SW.
 * - Equatorial belt (6°N to 2°S): Equatorial Doldrums (calm, wider/stronger near Africa, narrower in the West).
 * - Hugging West Africa south of 2°S: Persistent Southerly Benguela Headwinds blowing NNW!
 * - Central & Western South Atlantic (4°S to 26°S): SE Trade Winds & Brazil Current sweeping SW/S into the gyre.
 * - South of 26°S: Powerful Roaring Westerlies blowing straight East toward the Cape of Good Hope!
 */
export function sampleWind(x: number, y: number): WindSample {
  const lat = worldYToLatitude(y);
  const nx = x / WORLD_WIDTH; // 0 = West (Brazil), 1 = East (Africa)

  // 1. Equatorial Doldrums (ITCZ)
  // Narrower in the west (~lat -1 to 4), wider & deadlier in the Gulf of Guinea (~lat -3 to 7)
  const doldrumCenter = 2.0;
  const doldrumHalfWidth = 2.6 + Math.max(0, nx - 0.35) * 6.2;
  const distFromDoldrum = Math.abs(lat - doldrumCenter);
  if (distFromDoldrum < doldrumHalfWidth) {
    const calmFactor = 1 - distFromDoldrum / doldrumHalfWidth;
    const strength = 0.16 + (1 - calmFactor) * 0.34;
    // Slight westward drift in western doldrums so swinging west crosses faster
    const angle = nx < 0.48 ? 2.15 : 1.75;
    return {
      angle,
      strength,
      zoneName: 'Equatorial Doldrums',
      isDoldrums: true,
      isHeadwindBelt: false,
    };
  }

  // 2. Northern Hemisphere: Northeast Trade Winds (blowing SW: ~135° / 2.35 rad)
  if (lat > doldrumCenter) {
    if (lat > 32 && nx < 0.42) {
      // Azores High / North Atlantic Westerlies returning north-east
      return {
        angle: -0.35,
        strength: 1.05,
        zoneName: 'Azores Westerlies',
        isDoldrums: false,
        isHeadwindBelt: false,
      };
    }
    // Strong NE Trade Winds blowing SW (angle ~2.18 rad = SSW-SW)
    const tradeStrength = 1.05 + Math.sin(((lat - 6) / 34) * Math.PI) * 0.32;
    const angle = 2.05 + (nx - 0.5) * 0.35; // pushes gently SW away from Africa
    return {
      angle,
      strength: tradeStrength,
      zoneName: 'NE Trade Winds',
      isDoldrums: false,
      isHeadwindBelt: false,
    };
  }

  // 3. Southern Hemisphere: African Coastal Headwind Belt (Benguela Southerlies)
  // Hugging the African coast (x > 1420) between 2°S and 32°S hits relentless NNW headwinds!
  if (lat < -2 && lat > -32 && x > 1420) {
    const coastFactor = Math.min(1, (x - 1420) / 360);
    // Blows North-Northwest (-1.75 rad) directly against southbound ships!
    const angle = -1.78 - coastFactor * 0.12;
    const strength = 0.85 + coastFactor * 0.45;
    return {
      angle,
      strength,
      zoneName: 'Coastal Headwinds',
      isDoldrums: false,
      isHeadwindBelt: true,
    };
  }

  // 4. South Atlantic Westerlies (Roaring Forties, south of 25°S)
  // Sweeps strongly East-Southeast straight around the Cape of Good Hope!
  if (lat <= -25) {
    const beltT = Math.min(1, (-25 - lat) / 11);
    const angle = 0.14 - beltT * 0.14; // ESE -> pure East (0 rad)
    const strength = 1.15 + beltT * 0.45;
    return {
      angle,
      strength,
      zoneName: 'South Westerlies',
      isDoldrums: false,
      isHeadwindBelt: false,
    };
  }

  // 5. South Atlantic Gyre (Volta do Mar): SE Trades curving SW -> South -> SE
  // Between 2°S and 25°S in the central/western Atlantic
  const gyreT = Math.max(0, Math.min(1, (-lat - 2) / 23)); // 0 near equator, 1 near 25°S
  // In the west (x < 1050), wind curves strongly southward then southeastward!
  const westBoost = Math.max(0, 1 - x / 1350);
  // Angle transitions smoothly from SW (2.25) -> South (1.57) -> SE (0.55)
  const angle = 2.25 * (1 - gyreT) + 0.42 * gyreT - westBoost * 0.25 * (1 - gyreT);
  const strength = 1.0 + westBoost * 0.42 + gyreT * 0.18;
  return {
    angle,
    strength,
    zoneName: westBoost > 0.3 ? 'Volta do Mar Gyre' : 'SE Trade Winds',
    isDoldrums: false,
    isHeadwindBelt: false,
  };
}

/** Point-in-polygon raycast test */
export function pointInPolygon(x: number, y: number, pts: Vec2[]): boolean {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x;
    const yi = pts[i].y;
    const xj = pts[j].x;
    const yj = pts[j].y;
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/** Shortest distance & push-out normal from a point to a polygon's edges */
export function distanceToPolygonEdge(x: number, y: number, pts: Vec2[]): { dist: number; nx: number; ny: number } {
  let bestDistSq = Infinity;
  let bestPx = x;
  let bestPy = y;

  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const ax = pts[j].x;
    const ay = pts[j].y;
    const bx = pts[i].x;
    const by = pts[i].y;
    const abx = bx - ax;
    const aby = by - ay;
    const lenSq = abx * abx + aby * aby || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * abx + (y - ay) * aby) / lenSq));
    const px = ax + t * abx;
    const py = ay + t * aby;
    const dx = x - px;
    const dy = y - py;
    const dSq = dx * dx + dy * dy;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestPx = px;
      bestPy = py;
    }
  }

  const dist = Math.sqrt(bestDistSq);
  const nx = dist > 1e-4 ? (x - bestPx) / dist : 0;
  const ny = dist > 1e-4 ? (y - bestPy) / dist : -1;
  return { dist, nx, ny };
}

/**
 * Checks if ship circle (x, y, radius) collides with any landmass.
 * Returns push-out vector { x, y } if colliding, or null.
 */
export function resolveLandCollision(x: number, y: number, shipRadius: number): Vec2 | null {
  for (const poly of LAND_POLYGONS) {
    const inside = pointInPolygon(x, y, poly.points);
    const edge = distanceToPolygonEdge(x, y, poly.points);
    if (inside) {
      // Push outward opposite to edge vector
      return {
        x: -edge.nx * (edge.dist + shipRadius + 2),
        y: -edge.ny * (edge.dist + shipRadius + 2),
      };
    }
    if (edge.dist < shipRadius) {
      const push = shipRadius - edge.dist + 1;
      return {
        x: edge.nx * push,
        y: edge.ny * push,
      };
    }
  }
  return null;
}
