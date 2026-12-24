import { WorkshopState } from './types';

export class EuropeMapRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private pulseTime = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not acquire 2D context for Europe map');
    this.ctx = ctx;
  }

  public render(state: WorkshopState, dt: number): void {
    this.pulseTime += dt;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // 1. Aged parchment ocean & land backdrop
    const bgGrad = ctx.createRadialGradient(w * 0.48, h * 0.45, 40, w * 0.5, h * 0.5, w * 0.65);
    bgGrad.addColorStop(0, '#f4e4bf');
    bgGrad.addColorStop(1, '#d3b581');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle cartographic rhumb lines
    ctx.save();
    ctx.strokeStyle = 'rgba(92, 58, 34, 0.12)';
    ctx.lineWidth = 1;
    const cx = w * 0.49;
    const cy = h * 0.44;
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * w, cy + Math.sin(ang) * w);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Stylized 15th-century Western/Central Europe landmass silhouette
    ctx.save();
    ctx.fillStyle = '#ead5a6';
    ctx.strokeStyle = '#6c492b';
    ctx.lineWidth = 2.2;

    // Continental Europe
    ctx.beginPath();
    ctx.moveTo(w * 0.08, h * 0.72);
    ctx.lineTo(w * 0.14, h * 0.56);
    ctx.lineTo(w * 0.22, h * 0.46);
    ctx.lineTo(w * 0.34, h * 0.26);
    ctx.lineTo(w * 0.48, h * 0.14);
    ctx.lineTo(w * 0.74, h * 0.14);
    ctx.lineTo(w * 0.88, h * 0.32);
    ctx.lineTo(w * 0.86, h * 0.76);
    ctx.lineTo(w * 0.72, h * 0.88);
    ctx.lineTo(w * 0.60, h * 0.86);
    ctx.lineTo(w * 0.56, h * 0.72);
    ctx.lineTo(w * 0.44, h * 0.75);
    ctx.lineTo(w * 0.28, h * 0.80);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Britain island
    ctx.beginPath();
    ctx.moveTo(w * 0.09, h * 0.34);
    ctx.lineTo(w * 0.14, h * 0.12);
    ctx.lineTo(w * 0.22, h * 0.18);
    ctx.lineTo(w * 0.22, h * 0.33);
    ctx.lineTo(w * 0.12, h * 0.36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rhine & Danube river strokes
    ctx.strokeStyle = 'rgba(72, 110, 128, 0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.36, h * 0.31);
    ctx.quadraticCurveTo(w * 0.47, h * 0.39, w * 0.49, h * 0.44);
    ctx.quadraticCurveTo(w * 0.46, h * 0.52, w * 0.44, h * 0.62);
    ctx.stroke();
    ctx.restore();

    // 3. Trade & Print Network Routes
    ctx.save();
    for (const city of state.cities) {
      const x1 = city.nx * w;
      const y1 = city.ny * h;
      for (const nId of city.neighbors) {
        const nb = state.cities.find((c) => c.id === nId);
        if (!nb) continue;
        const x2 = nb.nx * w;
        const y2 = nb.ny * h;
        ctx.strokeStyle = 'rgba(58, 36, 21, 0.42)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }
    ctx.setLineDash([]);
    ctx.restore();

    // 4. Concentric literacy ripple from Mainz
    const mainz = state.cities.find((c) => c.id === 'mainz');
    if (mainz) {
      const mx = mainz.nx * w;
      const my = mainz.ny * h;
      for (let i = 0; i < 3; i++) {
        const phase = (this.pulseTime * 0.35 + i * 0.33) % 1;
        const r = 18 + phase * (160 + state.europeLiteracy * 2.2);
        ctx.strokeStyle = `rgba(184, 56, 47, ${(1 - phase) * 0.42})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(mx, my, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 5. Active Idea & Literacy Waves traveling along edges
    for (const wave of state.waves) {
      const from = state.cities.find((c) => c.id === wave.fromId);
      const to = state.cities.find((c) => c.id === wave.toId);
      if (!from || !to) continue;
      const x = (from.nx + (to.nx - from.nx) * wave.progress) * w;
      const y = (from.ny + (to.ny - from.ny) * wave.progress) * h;
      const color = wave.edition === 'vernacular' ? '#2f7a41' : '#b8382f';

      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fdf3d6';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Trailing glow ring
      ctx.strokeStyle = wave.edition === 'vernacular' ? 'rgba(47, 122, 65, 0.45)' : 'rgba(184, 56, 47, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 13 + Math.sin(this.pulseTime * 8) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 6. City Nodes & Literacy Progress Rings
    for (const city of state.cities) {
      const x = city.nx * w;
      const y = city.ny * h;
      const radius = city.isOrigin ? 18 : 14;

      // Base disc
      ctx.fillStyle = city.isOrigin ? '#8f241e' : '#3a2415';
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Literacy progress arc
      const pct = Math.min(1, city.literacy / 100);
      ctx.strokeStyle = city.literacy >= 50 ? '#4ca85d' : '#e9b244';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(x, y, radius + 4, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
      ctx.stroke();

      // Inner dot
      ctx.fillStyle = '#f8ecd0';
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // City Name + Literacy % plate
      const label = `${city.name} (${Math.round(city.literacy)}%)`;
      ctx.font = '700 13px Spectral, Georgia, serif';
      const tw = ctx.measureText(label).width;
      const px = x - tw / 2 - 6;
      const py = y + radius + 10;

      ctx.fillStyle = 'rgba(246, 233, 204, 0.92)';
      ctx.strokeStyle = '#3a2415';
      ctx.lineWidth = 1.4;
      ctx.fillRect(px, py, tw + 12, 20);
      ctx.strokeRect(px, py, tw + 12, 20);

      ctx.fillStyle = '#24180f';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x, py + 10.5);
    }

    // 7. Mini Per-Book Cost Plunge Inset (bottom-left of map)
    this.drawCostChart(ctx, state, 16, h - 118, 215, 102);

    // 8. Ornate Woodcut Border
    ctx.strokeStyle = '#3a2415';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);
  }

  private drawCostChart(
    ctx: CanvasRenderingContext2D,
    state: WorkshopState,
    x: number,
    y: number,
    w: number,
    h: number
  ): void {
    ctx.save();
    ctx.fillStyle = 'rgba(246, 233, 204, 0.94)';
    ctx.strokeStyle = '#3a2415';
    ctx.lineWidth = 2;
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);

    ctx.fillStyle = '#24180f';
    ctx.font = '700 12px Spectral, Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('Per-Book Cost (Florins)', x + 8, y + 15);

    const hist = state.costHistory;
    const gx = x + 12;
    const gy = y + 26;
    const gw = w - 24;
    const gh = h - 42;

    // Baseline grid
    ctx.strokeStyle = 'rgba(58, 36, 21, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // Plot curve
    ctx.strokeStyle = '#8f241e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i < hist.length; i++) {
      const px = gx + (hist.length === 1 ? 0 : (i / (hist.length - 1)) * gw);
      const py = gy + gh - (Math.min(120, hist[i]) / 120) * gh;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.fillStyle = '#553b27';
    ctx.font = '700 11px Spectral, Georgia, serif';
    ctx.fillText(`120 fl. -> ${state.bookCost} fl.`, x + 8, y + h - 6);
    ctx.restore();
  }
}
