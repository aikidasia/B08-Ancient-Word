import { NATION_ORDER } from './data';
import type { NationId, NationState, SimulationState, TradeLink } from './types';

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

// Crop window of assets/art_deco_map_bg.png focused on the Atlantic World (Americas + Europe)
const CROP = { x0: 0.22, y0: 0.08, x1: 0.94, y1: 0.94 };

export class MapRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bgImg: HTMLImageElement;
  private bgLoaded = false;
  private cssW = 800;
  private cssH = 500;
  private dpr = 1;
  private mapRect: Rect = { x: 0, y: 0, w: 800, h: 500 };
  private nodePositions: Record<NationId, { x: number; y: number; r: number }> = {
    USA: { x: 0, y: 0, r: 34 },
    DEU: { x: 0, y: 0, r: 34 },
    GBR: { x: 0, y: 0, r: 34 },
    FRA: { x: 0, y: 0, r: 34 },
    LAT: { x: 0, y: 0, r: 34 },
  };
  private hoverNation: NationId | null = null;
  private onSelect: (id: NationId) => void;
  private resizeObserver: ResizeObserver | null = null;

  constructor(canvas: HTMLCanvasElement, onSelect: (id: NationId) => void) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas context unavailable');
    this.ctx = ctx;
    this.onSelect = onSelect;

    this.bgImg = new Image();
    this.bgImg.onload = () => {
      this.bgLoaded = true;
    };
    this.bgImg.src = 'assets/art_deco_map_bg.png';

    this.bindEvents();
    this.resize();
  }

  private bindEvents(): void {
    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
    this.canvas.addEventListener('pointermove', this.handlePointerMove);
    this.canvas.addEventListener('pointerleave', this.handlePointerLeave);
    window.addEventListener('resize', this.resize);
    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.canvas.parentElement);
    }
  }

  public dispose(): void {
    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
    this.canvas.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('pointerleave', this.handlePointerLeave);
    window.removeEventListener('resize', this.resize);
    this.resizeObserver?.disconnect();
  }

  public resize = (): void => {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    this.cssW = Math.max(200, Math.floor(rect.width));
    this.cssH = Math.max(180, Math.floor(rect.height));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.floor(this.cssW * this.dpr);
    this.canvas.height = Math.floor(this.cssH * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // Safe inner frame for map nodes so dials never clip edges
    const padX = Math.max(36, this.cssW * 0.06);
    const padY = Math.max(34, this.cssH * 0.07);
    this.mapRect = {
      x: padX,
      y: padY,
      w: Math.max(120, this.cssW - padX * 2),
      h: Math.max(120, this.cssH - padY * 2 - 16), // leave room for bottom-left legend
    };
  };

  private hitTest(clientX: number, clientY: number): NationId | null {
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    let best: NationId | null = null;
    let bestDist = Infinity;

    for (const id of NATION_ORDER) {
      const p = this.nodePositions[id];
      const hitRadius = Math.max(p.r + 12, 44);
      const d = Math.hypot(x - p.x, y - p.y);
      if (d <= hitRadius && d < bestDist) {
        best = id;
        bestDist = d;
      }
    }
    return best;
  }

  private handlePointerDown = (e: PointerEvent): void => {
    const hit = this.hitTest(e.clientX, e.clientY);
    if (hit) {
      this.onSelect(hit);
    }
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const hit = this.hitTest(e.clientX, e.clientY);
    this.hoverNation = hit;
    this.canvas.style.cursor = hit ? 'pointer' : 'default';
  };

  private handlePointerLeave = (): void => {
    this.hoverNation = null;
    this.canvas.style.cursor = 'default';
  };

  public render(state: SimulationState, animTimeSec: number): void {
    const ctx = this.ctx;
    const w = this.cssW;
    const h = this.cssH;

    // 1. Background Art-Deco Map
    ctx.fillStyle = '#0b121e';
    ctx.fillRect(0, 0, w, h);

    if (this.bgLoaded && this.bgImg.naturalWidth > 0) {
      const iw = this.bgImg.naturalWidth;
      const ih = this.bgImg.naturalHeight;
      const sx = iw * CROP.x0;
      const sy = ih * CROP.y0;
      const sw = iw * (CROP.x1 - CROP.x0);
      const sh = ih * (CROP.y1 - CROP.y0);

      // Cover scaling so there are no empty black bars
      const srcAspect = sw / sh;
      const dstAspect = w / h;
      let drawW = w;
      let drawH = h;
      let drawX = 0;
      let drawY = 0;
      if (dstAspect > srcAspect) {
        drawW = w;
        drawH = w / srcAspect;
        drawY = (h - drawH) * 0.5;
      } else {
        drawH = h;
        drawW = h * srcAspect;
        drawX = (w - drawW) * 0.5;
      }
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.drawImage(this.bgImg, sx, sy, sw, sh, drawX, drawY, drawW, drawH);
      ctx.restore();
    }

    // Subtle dark vignette & Art-Deco brass inner frame
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    vig.addColorStop(0, 'rgba(11, 18, 30, 0.04)');
    vig.addColorStop(1, 'rgba(6, 10, 18, 0.55)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(201, 162, 75, 0.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(8.5, 8.5, w - 17, h - 17);

    // 2. Compute responsive dial radius & positions
    const dialR = Math.max(24, Math.min(36, Math.min(w, h) * 0.072));
    for (const id of NATION_ORDER) {
      const n = state.nations[id];
      this.nodePositions[id] = {
        x: this.mapRect.x + n.mapX * this.mapRect.w,
        y: this.mapRect.y + n.mapY * this.mapRect.h,
        r: dialR,
      };
    }

    // 3. Draw animated Trade Arcs
    for (const link of state.links) {
      this.drawTradeArc(ctx, link, state, animTimeSec);
    }

    // 4. Draw Brass Nation Dials
    for (const id of NATION_ORDER) {
      const n = state.nations[id];
      const pos = this.nodePositions[id];
      const isSelected = state.selectedNation === id;
      const isHover = this.hoverNation === id;
      this.drawNationDial(ctx, n, pos.x, pos.y, pos.r, isSelected, isHover, animTimeSec);
    }
  }

  private drawTradeArc(
    ctx: CanvasRenderingContext2D,
    link: TradeLink,
    state: SimulationState,
    t: number
  ): void {
    const a = this.nodePositions[link.from];
    const b = this.nodePositions[link.to];
    const mx = (a.x + b.x) * 0.5;
    const my = (a.y + b.y) * 0.5;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1;
    // Perpendicular offset for graceful Art-Deco curve
    const nx = -dy / dist;
    const ny = dx / dist;
    const cpx = mx + nx * dist * link.arcCurve;
    const cpy = my + ny * dist * link.arcCurve;

    const isHighlighted = state.selectedNation === link.from || state.selectedNation === link.to;
    const normVol = Math.max(0.08, Math.min(1.2, link.volume / 100));

    let color = '#38c998'; // healthy emerald
    let glow = 'rgba(56, 201, 152, 0.24)';
    if (link.blocked || link.volume < 42) {
      color = '#e04a3f'; // tariff wall / freeze
      glow = 'rgba(224, 74, 63, 0.25)';
    } else if (link.volume < 74) {
      color = '#e8b84b'; // strained gold/amber
      glow = 'rgba(232, 184, 75, 0.24)';
    }

    const lineW = (1.6 + normVol * 3.4) * (isHighlighted ? 1.2 : 0.92);

    ctx.save();
    // Soft outer glow
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(cpx, cpy, b.x, b.y);
    ctx.strokeStyle = glow;
    ctx.lineWidth = lineW + 4;
    ctx.stroke();

    // Main trade arc
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(cpx, cpy, b.x, b.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineW;
    ctx.globalAlpha = isHighlighted ? 0.96 : 0.68;
    if (link.blocked) {
      ctx.setLineDash([7, 6]);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Animated trade pulses along curve
    const pulseCount = link.blocked ? 1 : 2;
    const speed = (0.14 + normVol * 0.22) * (state.paused ? 0.25 : 1);
    for (let i = 0; i < pulseCount; i++) {
      const u = (t * speed + i / pulseCount + (link.from.charCodeAt(0) % 7) * 0.13) % 1;
      const inv = 1 - u;
      const px = inv * inv * a.x + 2 * inv * u * cpx + u * u * b.x;
      const py = inv * inv * a.y + 2 * inv * u * cpy + u * u * b.y;

      ctx.beginPath();
      ctx.arc(px, py, isHighlighted ? 3.5 : 2.6, 0, Math.PI * 2);
      ctx.fillStyle = link.blocked ? '#ff9c94' : '#fff4d4';
      ctx.globalAlpha = isHighlighted ? 0.95 : 0.78;
      ctx.fill();
    }

    // Tariff wall barrier tick at midpoint when blocked
    if (link.blocked) {
      const midX = 0.25 * a.x + 0.5 * cpx + 0.25 * b.x;
      const midY = 0.25 * a.y + 0.5 * cpy + 0.25 * b.y;
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = '#5e1411';
      ctx.strokeStyle = '#ff7a70';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.rect(midX - 6, midY - 6, 12, 12);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(midX - 3, midY - 3);
      ctx.lineTo(midX + 3, midY + 3);
      ctx.moveTo(midX + 3, midY - 3);
      ctx.lineTo(midX - 3, midY + 3);
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawNationDial(
    ctx: CanvasRenderingContext2D,
    n: NationState,
    x: number,
    y: number,
    r: number,
    isSelected: boolean,
    isHover: boolean,
    t: number
  ): void {
    ctx.save();

    // Pulsing selection halo
    if (isSelected || isHover) {
      const pulse = isSelected ? 1 + Math.sin(t * 4) * 0.08 : 1.03;
      ctx.beginPath();
      ctx.arc(x, y, (r + 9) * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = isSelected ? 'rgba(232, 199, 117, 0.85)' : 'rgba(232, 199, 117, 0.42)';
      ctx.lineWidth = isSelected ? 2.2 : 1.4;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Drop shadow
    ctx.beginPath();
    ctx.arc(x, y + 3, r + 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
    ctx.fill();

    // Dark Art-Deco medallion base
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = n.collapsed ? '#2a1013' : '#111b2b';
    ctx.fill();
    ctx.strokeStyle = isSelected ? '#f4d98d' : n.collapsed ? '#e04a3f' : '#c9a24b';
    ctx.lineWidth = isSelected ? 2.6 : 1.8;
    ctx.stroke();

    // Outer Stability Ring (top-clockwise arc)
    const startAngle = -Math.PI * 0.5;
    const stabFrac = Math.max(0.02, n.stability / 100);
    const stabColor = n.stability < 30 ? '#e04a3f' : n.stability < 55 ? '#e8b84b' : '#38c998';
    ctx.beginPath();
    ctx.arc(x, y, r - 4, startAngle, startAngle + Math.PI * 2 * stabFrac);
    ctx.strokeStyle = stabColor;
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // Inner Unemployment Barometer Arc (bottom sweep)
    const unempFrac = Math.min(1, n.unemployment / 35);
    const unempColor = n.unemployment > 22 ? '#e04a3f' : n.unemployment > 13 ? '#e8b84b' : '#7ac9b0';
    ctx.beginPath();
    ctx.arc(x, y, r - 9, Math.PI * 0.78, Math.PI * 0.78 + Math.PI * 1.44 * unempFrac);
    ctx.strokeStyle = unempColor;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Center Nation Code & Unemployment %
    ctx.fillStyle = '#f3ead6';
    ctx.font = `700 ${Math.round(r * 0.42)}px SpaceMono, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.shortName, x, y - r * 0.14);

    ctx.fillStyle = unempColor;
    ctx.font = `700 ${Math.round(r * 0.30)}px SpaceMono, monospace`;
    ctx.fillText(`${n.unemployment.toFixed(0)}%`, x, y + r * 0.27);

    // Compact Policy / Crisis Tag Plate below dial
    const tags: string[] = [];
    if (n.collapsed) {
      tags.push('COLLAPSED');
    } else {
      if (n.policy.tariff === 'wall') tags.push('WALL');
      if (n.policy.monetary === 'gold') tags.push('GOLD');
      else if (n.policy.monetary === 'devalue') tags.push('FLOAT');
      if (n.policy.fiscal === 'works') tags.push('WORKS');
    }
    const tagText = tags.slice(0, 2).join(' · ') || 'NEUTRAL';
    ctx.font = '700 9.5px SpaceMono, monospace';
    const textW = ctx.measureText(tagText).width;
    const pillW = textW + 12;
    const pillH = 15;
    const pillX = x - pillW * 0.5;
    const pillY = y + r + 5;

    ctx.fillStyle = n.collapsed
      ? 'rgba(130, 24, 20, 0.94)'
      : n.policy.tariff === 'wall'
      ? 'rgba(92, 34, 24, 0.92)'
      : 'rgba(12, 20, 34, 0.88)';
    ctx.strokeStyle = n.collapsed ? '#ff7a70' : 'rgba(201, 162, 75, 0.65)';
    ctx.lineWidth = 1;
    ctx.fillRect(pillX, pillY, pillW, pillH);
    ctx.strokeRect(pillX, pillY, pillW, pillH);

    ctx.fillStyle = n.collapsed ? '#ffdedc' : '#f3ead6';
    ctx.fillText(tagText, x, pillY + pillH * 0.5 + 0.5);

    ctx.restore();
  }
}
