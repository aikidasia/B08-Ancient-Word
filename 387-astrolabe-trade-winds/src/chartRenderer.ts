import Phaser from 'phaser';
import {
  CAPE_FINISH_MIN_Y,
  CAPE_FINISH_X,
  CAPE_TIP,
  COMPASS_ROSES,
  LAND_POLYGONS,
  latitudeToWorldY,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from './mapData';

export const CHART_TEXTURE_KEY = 'portolan_chart_overlay';

/**
 * Renders the 15th-century portolan coastlines, coastal water ripple hatching,
 * rhumb lines, latitude parallels, mountain strokes, and Cape of Good Hope beacon
 * onto a cached Phaser canvas texture.
 */
export function ensurePortolanChartTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists(CHART_TEXTURE_KEY)) return;

  const canvasTex = scene.textures.createCanvas(CHART_TEXTURE_KEY, WORLD_WIDTH, WORLD_HEIGHT);
  if (!canvasTex) return;
  const ctx = canvasTex.getContext();
  ctx.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  // 1. Delicate portolan rhumb lines radiating from primary compass roses
  ctx.save();
  for (const rose of COMPASS_ROSES) {
    const rays = rose.primary ? 16 : 8;
    for (let i = 0; i < rays; i++) {
      const ang = (i / rays) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(rose.x, rose.y);
      ctx.lineTo(rose.x + Math.cos(ang) * 2600, rose.y + Math.sin(ang) * 2600);
      if (i % 4 === 0) {
        ctx.strokeStyle = 'rgba(138, 44, 34, 0.14)'; // Cardinal vermilion rhumb
        ctx.lineWidth = 1.4;
      } else if (i % 2 === 0) {
        ctx.strokeStyle = 'rgba(42, 92, 74, 0.12)'; // Half-wind green rhumb
        ctx.lineWidth = 1.0;
      } else {
        ctx.strokeStyle = 'rgba(65, 44, 24, 0.10)'; // Quarter-wind sepia rhumb
        ctx.lineWidth = 0.8;
      }
      ctx.stroke();
    }
  }
  ctx.restore();

  // 2. Latitude parallels (Tropic of Cancer, Equator, Tropic of Capricorn, Cape 34°S)
  const parallels = [
    { lat: 23.5, label: 'TROPIC OF CANCER · 23.5°N', color: 'rgba(92, 62, 34, 0.25)', dash: [10, 8] },
    { lat: 0, label: 'EQUATOR · 0° (DOLDRUMS)', color: 'rgba(168, 50, 38, 0.34)', dash: [14, 6] },
    { lat: -23.5, label: 'TROPIC OF CAPRICORN · 23.5°S', color: 'rgba(92, 62, 34, 0.25)', dash: [10, 8] },
    { lat: -34.4, label: 'CAPE LATITUDE · 34°S', color: 'rgba(45, 102, 126, 0.36)', dash: [8, 6] },
  ];

  ctx.save();
  ctx.font = '700 16px Spectral, Georgia, serif';
  for (const p of parallels) {
    const py = latitudeToWorldY(p.lat);
    ctx.beginPath();
    ctx.setLineDash(p.dash);
    ctx.moveTo(0, py);
    ctx.lineTo(WORLD_WIDTH, py);
    ctx.strokeStyle = p.color;
    ctx.lineWidth = p.lat === 0 ? 2.0 : 1.3;
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.fillStyle = p.color.replace(/[\d.]+\)$/, '0.78)');
    ctx.fillText(p.label, 42, py - 8);
  }
  ctx.restore();

  // 3. Subtle Volta do Mar dashed guide arc in the South Atlantic (cartographic hint)
  ctx.save();
  ctx.beginPath();
  ctx.setLineDash([12, 12]);
  ctx.moveTo(1460, 310);
  ctx.bezierCurveTo(1080, 720, 620, 1480, 660, 2120);
  ctx.bezierCurveTo(700, 2500, 1340, 2610, 2060, 2595);
  ctx.strokeStyle = 'rgba(45, 102, 126, 0.24)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = '700 18px Spectral, Georgia, serif';
  ctx.fillStyle = 'rgba(45, 102, 126, 0.45)';
  ctx.fillText('VOLTA DO MAR · ATLANTIC GYRE', 540, 2190);
  ctx.restore();

  // 4. Coastal water ripple aura & hand-inked parchment landmasses
  for (const poly of LAND_POLYGONS) {
    const tracePoly = () => {
      ctx.beginPath();
      poly.points.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath();
    };

    // Outer coastal turquoise/sepia ripple rings
    ctx.save();
    tracePoly();
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(45, 102, 126, 0.16)';
    ctx.lineWidth = 28;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(45, 102, 126, 0.24)';
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(110, 82, 46, 0.35)';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Landmass warm vellum gradient fill
    const grad = ctx.createLinearGradient(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    grad.addColorStop(0, '#e9d6ad');
    grad.addColorStop(0.5, '#dfc694');
    grad.addColorStop(1, '#d5b983');
    ctx.fillStyle = grad;
    ctx.fill();

    // Inner sepia shadow border
    ctx.strokeStyle = '#4e351c';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // Clip inside landmass for subtle cartographic texture & hill strokes
    ctx.clip();
    ctx.strokeStyle = 'rgba(92, 62, 34, 0.22)';
    ctx.lineWidth = 1.6;
    if (poly.name === 'AFRICA') {
      // Stylized Atlas & Drakensberg mountain ridge chevrons
      drawMountainChain(ctx, 1690, 470, 1980, 520, 7);
      drawMountainChain(ctx, 2020, 1850, 2160, 2380, 10);
      // Sahara stipple dunes
      ctx.fillStyle = 'rgba(138, 98, 48, 0.16)';
      for (let i = 0; i < 95; i++) {
        const dx = 1520 + ((i * 73) % 780);
        const dy = 560 + ((i * 47) % 520);
        ctx.beginPath();
        ctx.arc(dx, dy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (poly.name === 'IBERIA') {
      drawMountainChain(ctx, 1660, 130, 1960, 150, 6);
    } else if (poly.name === 'TERRA DE SANTA CRUZ') {
      drawMountainChain(ctx, 80, 1680, 220, 2050, 6);
    }
    ctx.restore();

    // Cartographic region title
    if (poly.labelX !== undefined && poly.labelY !== undefined) {
      ctx.save();
      ctx.font = '700 26px Spectral, Georgia, serif';
      ctx.fillStyle = 'rgba(68, 44, 22, 0.72)';
      ctx.textAlign = 'center';
      ctx.fillText(poly.name, poly.labelX, poly.labelY);
      ctx.restore();
    }
  }

  // 5. Key coastal landmark labels
  const landmarks = [
    { text: 'Lisbon', x: 1595, y: 255 },
    { text: 'Cape Bojador', x: 1545, y: 622 },
    { text: 'Gulf of Guinea', x: 1690, y: 1415 },
    { text: 'CAPE OF GOOD HOPE', x: 2050, y: 2470, highlight: true },
  ];
  ctx.save();
  for (const lm of landmarks) {
    ctx.font = lm.highlight ? '700 20px Spectral, Georgia, serif' : '700 15px Spectral, Georgia, serif';
    ctx.fillStyle = lm.highlight ? '#8f2419' : 'rgba(56, 36, 18, 0.8)';
    ctx.fillText(lm.text, lm.x, lm.y);
  }
  ctx.restore();

  // 6. Cape of Good Hope Golden Finish Meridian Line
  ctx.save();
  ctx.beginPath();
  ctx.setLineDash([12, 8]);
  ctx.moveTo(CAPE_FINISH_X, CAPE_FINISH_MIN_Y);
  ctx.lineTo(CAPE_FINISH_X, WORLD_HEIGHT - 20);
  ctx.strokeStyle = 'rgba(184, 137, 52, 0.9)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.setLineDash([]);

  // Golden beacon ring at Cape tip
  ctx.beginPath();
  ctx.arc(CAPE_TIP.x + 15, CAPE_TIP.y + 45, 22, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(168, 50, 38, 0.85)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.font = '700 17px Spectral, Georgia, serif';
  ctx.fillStyle = '#7a4f0a';
  ctx.fillText('FINISH · ROUND THE CAPE →', CAPE_FINISH_X + 14, CAPE_FINISH_MIN_Y + 95);
  ctx.restore();

  canvasTex.refresh();
}

function drawMountainChain(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  count: number,
): void {
  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count - 1);
    const mx = x1 + (x2 - x1) * t + ((i % 2) * 14 - 7);
    const my = y1 + (y2 - y1) * t;
    ctx.beginPath();
    ctx.moveTo(mx - 14, my + 10);
    ctx.lineTo(mx, my - 10);
    ctx.lineTo(mx + 14, my + 10);
    ctx.stroke();
  }
}
