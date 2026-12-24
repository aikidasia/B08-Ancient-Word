import type { CommodityId, WritingEra } from './types';

export interface CommodityMeta {
  id: CommodityId;
  label: string;
  sumerianName: string;
  tokenPath: string;
  accentColor: string;
  eraDescriptions: Record<WritingEra, string>;
}

export const COMMODITIES: Record<CommodityId, CommodityMeta> = {
  barley: {
    id: 'barley',
    label: 'Barley',
    sumerianName: 'ŠE',
    tokenPath: 'assets/sprites/token_barley.png',
    accentColor: '#d49a3a',
    eraDescriptions: {
      1: 'Curved stalk of bearded barley grain',
      2: 'Straightened stalk with 3 angled grain strokes',
      3: 'Streamlined 3-wedge horizontal cuneiform sign',
    },
  },
  wool: {
    id: 'wool',
    label: 'Wool',
    sumerianName: 'SÍG',
    tokenPath: 'assets/sprites/token_wool.png',
    accentColor: '#c9a678',
    eraDescriptions: {
      1: 'Looped fleece tuft tied with cross-strands',
      2: 'Boxed diamond grid with twin cross-cuts',
      3: 'Crisp crossed-wedge comb impression',
    },
  },
  silver: {
    id: 'silver',
    label: 'Silver',
    sumerianName: 'KÙ.BABBAR',
    tokenPath: 'assets/sprites/token_silver.png',
    accentColor: '#9eb2bf',
    eraDescriptions: {
      1: 'Hammered temple silver ring with radiant notch',
      2: 'Faceted hexagonal ring with twin glint lines',
      3: 'Twin opposing arrowheads flanking a central wedge',
    },
  },
};

export const COMMODITY_ORDER: CommodityId[] = ['barley', 'wool', 'silver'];

/**
 * Returns crisp inline SVG markup for a commodity sign at a given writing era.
 * Uses warm carved-clay stroke styling that inherits `currentColor`.
 */
export function getCommoditySvg(commodity: CommodityId, era: WritingEra, size = 36): string {
  const s = size;
  if (commodity === 'barley') {
    if (era === 1) {
      // Era 1: Organic pictograph of a curved barley stalk with grains
      return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 41 C24 30, 24 18, 24 8" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M24 16 C17 15, 14 11, 15 7 C19 8, 23 11, 24 16Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 16 C31 15, 34 11, 33 7 C29 8, 25 11, 24 16Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 25 C16 24, 13 20, 14 16 C18 17, 22 20, 24 25Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 25 C32 24, 35 20, 34 16 C30 17, 26 20, 24 25Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 34 C17 33, 14 29, 15 25 C19 26, 22 29, 24 34Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 34 C31 33, 34 29, 33 25 C29 26, 26 29, 24 34Z" fill="currentColor" opacity="0.88"/>
      </svg>`;
    }
    if (era === 2) {
      // Era 2: Proto-cuneiform simplified straight strokes rotated slightly
      return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M8 24 L40 24" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M14 24 L20 13 M23 24 L29 13 M32 24 L38 13" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M14 24 L20 35 M23 24 L29 35 M32 24 L38 35" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`;
    }
    // Era 3: Streamlined wedge-shaped cuneiform ŠE
    return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="7,24 14,19 42,24 14,29" fill="currentColor"/>
      <polygon points="15,10 21,11 19,22" fill="currentColor"/>
      <polygon points="25,10 31,11 29,22" fill="currentColor"/>
      <polygon points="15,38 21,37 19,26" fill="currentColor"/>
      <polygon points="25,38 31,37 29,26" fill="currentColor"/>
    </svg>`;
  }

  if (commodity === 'wool') {
    if (era === 1) {
      // Era 1: Fleece tuft pictograph
      return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M15 31 C10 31, 9 23, 14 20 C13 14, 20 10, 25 13 C30 9, 38 14, 36 21 C40 24, 38 32, 32 32 Z" stroke="currentColor" stroke-width="2.6" fill="none"/>
        <path d="M16 14 L32 35 M32 14 L16 35" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
    }
    if (era === 2) {
      // Era 2: Angular diamond loom frame
      return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="24,8 40,24 24,40 8,24" stroke="currentColor" stroke-width="2.8" fill="none"/>
        <path d="M15 15 L33 33 M33 15 L15 33" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
    }
    // Era 3: Crisp cuneiform wedge-comb SÍG
    return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="8,14 14,10 14,38 8,34" fill="currentColor"/>
      <polygon points="15,17 40,14 15,21" fill="currentColor"/>
      <polygon points="15,24 41,24 15,28" fill="currentColor"/>
      <polygon points="15,31 40,34 15,35" fill="currentColor"/>
      <polygon points="27,10 33,10 30,38" fill="currentColor" opacity="0.9"/>
    </svg>`;
  }

  // Silver
  if (era === 1) {
    // Era 1: Hammered silver ring with radiant notch
    return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="25" r="13" stroke="currentColor" stroke-width="3.4"/>
      <circle cx="24" cy="25" r="5" stroke="currentColor" stroke-width="2.2"/>
      <path d="M24 6 L24 11 M16 8 L19 12 M32 8 L29 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }
  if (era === 2) {
    // Era 2: Angular faceted ingot ring
    return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="24,10 37,18 37,32 24,40 11,32 11,18" stroke="currentColor" stroke-width="3" fill="none"/>
      <path d="M18 25 L30 25 M24 19 L24 31" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;
  }
  // Era 3: Streamlined cuneiform KÙ.BABBAR (opposing chevrons + central wedge)
  return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="8,24 19,12 16,24 19,36" fill="currentColor"/>
    <polygon points="40,24 29,12 32,24 29,36" fill="currentColor"/>
    <polygon points="21,11 27,11 24,38" fill="currentColor"/>
  </svg>`;
}

/**
 * Returns crisp SVG markup for cuneiform quantity wedges: 10 (chevron), 5 (hand-cluster), 1 (vertical wedge).
 */
export function getWedgeSvg(value: 10 | 5 | 1, size = 28): string {
  const s = size;
  if (value === 10) {
    // Classic Sumerian "U" / Winkelhaken corner wedge (10)
    return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="7,18 26,6 20,18 26,30" fill="currentColor"/>
    </svg>`;
  }
  if (value === 5) {
    // Cluster of 5 crisp mini-wedges (3 top, 2 bottom)
    return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="6,6 12,6 9,17" fill="currentColor"/>
      <polygon points="15,6 21,6 18,17" fill="currentColor"/>
      <polygon points="24,6 30,6 27,17" fill="currentColor"/>
      <polygon points="10,20 16,20 13,31" fill="currentColor"/>
      <polygon points="20,20 26,20 23,31" fill="currentColor"/>
    </svg>`;
  }
  // Single vertical reed wedge (1)
  return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="12,6 24,6 18,31" fill="currentColor"/>
  </svg>`;
}

/**
 * Draws a carved commodity glyph directly onto a Phaser Graphics object
 * in damp-clay recessed style (dark umber interior + warm highlight rim).
 */
export function drawCarvedCommodity(
  g: Phaser.GameObjects.Graphics,
  commodity: CommodityId,
  era: WritingEra,
  cx: number,
  cy: number,
  radius: number,
  color = 0x3b1f0e
): void {
  const r = radius;
  g.lineStyle(Math.max(2, r * 0.14), color, 0.92);
  g.fillStyle(color, 0.9);

  if (commodity === 'barley') {
    if (era === 1) {
      // Stalk + 3 pairs of angled grain pods
      g.beginPath();
      g.moveTo(cx, cy + r * 0.85);
      g.lineTo(cx, cy - r * 0.85);
      g.strokePath();
      for (const dy of [-0.45, 0.0, 0.45]) {
        const y = cy + dy * r;
        g.fillTriangle(cx, y, cx - r * 0.6, y - r * 0.35, cx - r * 0.25, y - r * 0.45);
        g.fillTriangle(cx, y, cx + r * 0.6, y - r * 0.35, cx + r * 0.25, y - r * 0.45);
      }
    } else if (era === 2) {
      g.beginPath();
      g.moveTo(cx - r * 0.85, cy);
      g.lineTo(cx + r * 0.85, cy);
      for (const dx of [-0.4, 0.05, 0.5]) {
        const x = cx + dx * r;
        g.moveTo(x, cy);
        g.lineTo(x + r * 0.25, cy - r * 0.55);
        g.moveTo(x, cy);
        g.lineTo(x + r * 0.25, cy + r * 0.55);
      }
      g.strokePath();
    } else {
      // Streamlined cuneiform horizontal wedge + 4 small wedges
      g.fillTriangle(cx - r * 0.85, cy, cx - r * 0.4, cy - r * 0.26, cx + r * 0.9, cy);
      g.fillTriangle(cx - r * 0.85, cy, cx - r * 0.4, cy + r * 0.26, cx + r * 0.9, cy);
      for (const dx of [-0.28, 0.22]) {
        g.fillTriangle(cx + dx * r - r * 0.16, cy - r * 0.72, cx + dx * r + r * 0.16, cy - r * 0.72, cx + dx * r, cy - r * 0.14);
        g.fillTriangle(cx + dx * r - r * 0.16, cy + r * 0.72, cx + dx * r + r * 0.16, cy + r * 0.72, cx + dx * r, cy + r * 0.14);
      }
    }
    return;
  }

  if (commodity === 'wool') {
    if (era === 1) {
      g.strokeCircle(cx, cy, r * 0.66);
      g.beginPath();
      g.moveTo(cx - r * 0.58, cy - r * 0.58);
      g.lineTo(cx + r * 0.58, cy + r * 0.58);
      g.moveTo(cx + r * 0.58, cy - r * 0.58);
      g.lineTo(cx - r * 0.58, cy + r * 0.58);
      g.strokePath();
    } else if (era === 2) {
      g.beginPath();
      g.moveTo(cx, cy - r * 0.82);
      g.lineTo(cx + r * 0.82, cy);
      g.lineTo(cx, cy + r * 0.82);
      g.lineTo(cx - r * 0.82, cy);
      g.closePath();
      g.strokePath();
      g.beginPath();
      g.moveTo(cx - r * 0.45, cy - r * 0.45);
      g.lineTo(cx + r * 0.45, cy + r * 0.45);
      g.moveTo(cx + r * 0.45, cy - r * 0.45);
      g.lineTo(cx - r * 0.45, cy + r * 0.45);
      g.strokePath();
    } else {
      // Cuneiform comb wedges
      g.fillRect(cx - r * 0.75, cy - r * 0.65, r * 0.26, r * 1.3);
      for (const dy of [-0.45, 0, 0.45]) {
        g.fillTriangle(cx - r * 0.42, cy + dy * r - r * 0.14, cx - r * 0.42, cy + dy * r + r * 0.14, cx + r * 0.85, cy + dy * r);
      }
      g.fillTriangle(cx + r * 0.12, cy - r * 0.75, cx + r * 0.44, cy - r * 0.75, cx + r * 0.28, cy + r * 0.75);
    }
    return;
  }

  // Silver
  if (era === 1) {
    g.strokeCircle(cx, cy + r * 0.08, r * 0.62);
    g.strokeCircle(cx, cy + r * 0.08, r * 0.24);
    g.beginPath();
    g.moveTo(cx, cy - r * 0.85);
    g.lineTo(cx, cy - r * 0.58);
    g.strokePath();
  } else if (era === 2) {
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      const px = cx + Math.cos(a) * r * 0.75;
      const py = cy + Math.sin(a) * r * 0.75;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.strokePath();
    g.beginPath();
    g.moveTo(cx - r * 0.35, cy);
    g.lineTo(cx + r * 0.35, cy);
    g.moveTo(cx, cy - r * 0.35);
    g.lineTo(cx, cy + r * 0.35);
    g.strokePath();
  } else {
    // Opposing chevrons + central vertical wedge
    g.fillTriangle(cx - r * 0.85, cy, cx - r * 0.26, cy - r * 0.62, cx - r * 0.4, cy);
    g.fillTriangle(cx - r * 0.85, cy, cx - r * 0.26, cy + r * 0.62, cx - r * 0.4, cy);
    g.fillTriangle(cx + r * 0.85, cy, cx + r * 0.26, cy - r * 0.62, cx + r * 0.4, cy);
    g.fillTriangle(cx + r * 0.85, cy, cx + r * 0.26, cy + r * 0.62, cx + r * 0.4, cy);
    g.fillTriangle(cx - r * 0.18, cy - r * 0.7, cx + r * 0.18, cy - r * 0.7, cx, cy + r * 0.78);
  }
}

/**
 * Draws a single carved quantity wedge (10, 5, or 1) onto a Phaser Graphics object.
 */
export function drawCarvedWedge(
  g: Phaser.GameObjects.Graphics,
  value: 10 | 5 | 1,
  cx: number,
  cy: number,
  size: number,
  color = 0x3b1f0e
): void {
  const s = size;
  g.fillStyle(color, 0.92);
  if (value === 10) {
    // Corner chevron wedge (Winkelhaken)
    g.fillTriangle(cx - s * 0.52, cy, cx + s * 0.42, cy - s * 0.56, cx + s * 0.08, cy);
    g.fillTriangle(cx - s * 0.52, cy, cx + s * 0.42, cy + s * 0.56, cx + s * 0.08, cy);
  } else if (value === 5) {
    // 3 over 2 mini-wedges
    const w = s * 0.26;
    const h = s * 0.42;
    for (const dx of [-0.34, 0, 0.34]) {
      g.fillTriangle(cx + dx * s - w / 2, cy - h, cx + dx * s + w / 2, cy - h, cx + dx * s, cy - 1);
    }
    for (const dx of [-0.18, 0.18]) {
      g.fillTriangle(cx + dx * s - w / 2, cy + 2, cx + dx * s + w / 2, cy + 2, cx + dx * s, cy + h + 1);
    }
  } else {
    // Vertical reed wedge
    g.fillTriangle(cx - s * 0.26, cy - s * 0.54, cx + s * 0.26, cy - s * 0.54, cx, cy + s * 0.56);
  }
}
