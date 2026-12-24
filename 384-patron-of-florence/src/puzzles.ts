import { CommissionDef } from './types';

type DomePart = 'rib' | 'chain' | 'buttress';

interface DomePartSpec {
  id: DomePart;
  label: string;
  stability: number;
  thrustDelta: number; // negative reduces outward thrust
  weight: number;
  maxLoadBonus: number;
  color: string;
}

const DOME_PARTS: Record<DomePart, DomePartSpec> = {
  rib: {
    id: 'rib',
    label: 'Herringbone Rib',
    stability: 28,
    thrustDelta: -10,
    weight: 14,
    maxLoadBonus: 0,
    color: '#b84b2a',
  },
  chain: {
    id: 'chain',
    label: 'Iron Tension Chain',
    stability: 18,
    thrustDelta: -26,
    weight: 7,
    maxLoadBonus: 0,
    color: '#4f5d6b',
  },
  buttress: {
    id: 'buttress',
    label: 'Marble Buttress',
    stability: 24,
    thrustDelta: -12,
    weight: 20,
    maxLoadBonus: 24,
    color: '#9c7c48',
  },
};

export class BlueprintPuzzleController {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private gaugesEl: HTMLElement;
  private paletteEl: HTMLElement;
  private verifyBtn: HTMLButtonElement;
  private onSolved: (commissionId: string) => void;
  private onSfx: (name: 'snap' | 'chisel' | 'warning' | 'fanfare') => void;

  private activeDef: CommissionDef | null = null;
  private showHint = false;

  // Perspective puzzle state (normalized 0..1 coordinates)
  private targetHorizonY = 0.42;
  private targetVPX = 0.5;
  private horizonY = 0.62;
  private vpX = 0.32;
  private leftRayY = 0.24; // left cornice handle at x=0.14
  private rightRayY = 0.28; // right cornice handle at x=0.86
  private targetLeftY = 0.14;
  private targetRightY = 0.14;
  private dragging: 'horizon' | 'vp' | 'left' | 'right' | null = null;
  private lockedFlags = { horizon: false, vp: false, rays: false };

  // Dome puzzle state
  private selectedPart: DomePart = 'rib';
  private domeSlots: Array<DomePart | null> = [null, null, null, null, null, null];
  private domeSlotCoords: Array<{ x: number; y: number; zone: string }> = [];

  constructor(
    canvas: HTMLCanvasElement,
    gaugesEl: HTMLElement,
    paletteEl: HTMLElement,
    verifyBtn: HTMLButtonElement,
    onSolved: (commissionId: string) => void,
    onSfx: (name: 'snap' | 'chisel' | 'warning' | 'fanfare') => void
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.gaugesEl = gaugesEl;
    this.paletteEl = paletteEl;
    this.verifyBtn = verifyBtn;
    this.onSolved = onSolved;
    this.onSfx = onSfx;

    this.bindPointerEvents();
  }

  public open(def: CommissionDef): void {
    this.activeDef = def;
    this.showHint = false;
    this.resizeCanvas();

    if (def.puzzleKind === 'perspective') {
      this.setupPerspective(def.puzzleVariant);
    } else {
      this.setupDome(def.puzzleVariant);
    }
    this.render();
  }

  public triggerHint(): void {
    this.showHint = true;
    this.onSfx('snap');
    this.render();
  }

  public resizeCanvas(): void {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(rect.width * dpr));
    const h = Math.max(180, Math.floor(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }

  private setupPerspective(variant: number): void {
    this.targetHorizonY = variant === 0 ? 0.44 : 0.38;
    this.targetVPX = variant === 0 ? 0.5 : 0.54;
    this.targetLeftY = variant === 0 ? 0.14 : 0.12;
    this.targetRightY = variant === 0 ? 0.14 : 0.16;

    this.horizonY = variant === 0 ? 0.64 : 0.62;
    this.vpX = variant === 0 ? 0.28 : 0.3;
    this.leftRayY = 0.32;
    this.rightRayY = 0.34;
    this.lockedFlags = { horizon: false, vp: false, rays: false };

    this.paletteEl.innerHTML = `<span style="font-size:13px;color:#5a402c;">Drag the <strong>Horizon</strong>, <strong>Vanishing Point (VP)</strong>, and <strong>Cornice Rays</strong> to align the blueprint.</span>`;
    this.updatePerspectiveUI();
  }

  private setupDome(variant: number): void {
    this.selectedPart = 'rib';
    this.domeSlots = [null, null, null, null, null, null];
    if (variant === 0) {
      // Piazza Statue Arch & Plinth
      this.domeSlotCoords = [
        { x: 0.34, y: 0.34, zone: 'Upper Arch L' },
        { x: 0.66, y: 0.34, zone: 'Upper Arch R' },
        { x: 0.27, y: 0.56, zone: 'Tie-Ring L' },
        { x: 0.73, y: 0.56, zone: 'Tie-Ring R' },
        { x: 0.22, y: 0.78, zone: 'Plinth Base L' },
        { x: 0.78, y: 0.78, zone: 'Plinth Base R' },
      ];
    } else {
      // Grand Cathedral Octagonal Cupola
      this.domeSlotCoords = [
        { x: 0.36, y: 0.28, zone: 'Crown Rib L' },
        { x: 0.64, y: 0.28, zone: 'Crown Rib R' },
        { x: 0.26, y: 0.52, zone: 'Drum Chain L' },
        { x: 0.74, y: 0.52, zone: 'Drum Chain R' },
        { x: 0.21, y: 0.76, zone: 'Pier Base L' },
        { x: 0.79, y: 0.76, zone: 'Pier Base R' },
      ];
    }
    this.buildDomePalette();
    this.updateDomeUI();
  }

  private buildDomePalette(): void {
    this.paletteEl.innerHTML = '';
    (['rib', 'chain', 'buttress'] as DomePart[]).forEach((partId) => {
      const spec = DOME_PARTS[partId];
      const btn = document.createElement('button');
      btn.className = `btn palette-btn ${this.selectedPart === partId ? 'selected' : ''}`;
      btn.textContent = spec.label;
      btn.addEventListener('click', () => {
        this.selectedPart = partId;
        this.onSfx('chisel');
        this.buildDomePalette();
      });
      this.paletteEl.appendChild(btn);
    });
  }

  private computeDomeMetrics(): {
    stability: number;
    thrust: number;
    weight: number;
    maxLoad: number;
    filled: number;
    solved: boolean;
  } {
    const isGrand = this.activeDef?.puzzleVariant === 1;
    let stability = 0;
    let thrust = isGrand ? 92 : 76;
    let weight = 0;
    let maxLoad = isGrand ? 74 : 70;
    let filled = 0;

    this.domeSlots.forEach((p, idx) => {
      if (!p) return;
      filled += 1;
      const spec = DOME_PARTS[p];
      // Zone synergy bonus for architectural accuracy!
      const zoneBonus =
        (idx < 2 && p === 'rib') || (idx >= 2 && idx < 4 && p === 'chain') || (idx >= 4 && p === 'buttress') ? 6 : 0;
      stability += spec.stability + zoneBonus;
      thrust += spec.thrustDelta - (idx >= 2 && idx < 4 && p === 'chain' ? 4 : 0);
      weight += spec.weight;
      maxLoad += spec.maxLoadBonus;
    });

    thrust = Math.max(0, thrust);
    const targetStability = isGrand ? 115 : 100;
    const maxThrust = 20;
    const solved = filled >= 4 && stability >= targetStability && thrust <= maxThrust && weight <= maxLoad;
    return { stability, thrust, weight, maxLoad, filled, solved };
  }

  private updatePerspectiveUI(): void {
    const hOk = Math.abs(this.horizonY - this.targetHorizonY) <= 0.045;
    const vpOk = Math.abs(this.vpX - this.targetVPX) <= 0.045 && hOk;
    const raysOk =
      Math.abs(this.leftRayY - this.targetLeftY) <= 0.055 &&
      Math.abs(this.rightRayY - this.targetRightY) <= 0.055;

    if (hOk && !this.lockedFlags.horizon) this.onSfx('snap');
    if (vpOk && !this.lockedFlags.vp) this.onSfx('snap');
    if (raysOk && !this.lockedFlags.rays) this.onSfx('snap');
    this.lockedFlags = { horizon: hOk, vp: vpOk, rays: raysOk };

    const accuracy = Math.round(
      (hOk ? 34 : Math.max(0, 34 - Math.abs(this.horizonY - this.targetHorizonY) * 140)) +
        (vpOk ? 33 : Math.max(0, 33 - Math.abs(this.vpX - this.targetVPX) * 130)) +
        (raysOk
          ? 33
          : Math.max(
              0,
              33 - (Math.abs(this.leftRayY - this.targetLeftY) + Math.abs(this.rightRayY - this.targetRightY)) * 90
            ))
    );

    this.gaugesEl.innerHTML = `
      <div class="gauge-item">Horizon: <strong style="color:${hOk ? '#3b6b28' : '#8f2424'}">${hOk ? 'Aligned ✓' : 'Adjust'}</strong></div>
      <div class="gauge-item">Vanishing Pt: <strong style="color:${vpOk ? '#3b6b28' : '#8f2424'}">${vpOk ? 'Locked ✓' : 'Adjust'}</strong></div>
      <div class="gauge-item">Cornice Rays: <strong style="color:${raysOk ? '#3b6b28' : '#8f2424'}">${raysOk ? 'Converged ✓' : 'Adjust'}</strong></div>
      <div class="gauge-item">Precision: <strong>${Math.min(100, accuracy)}%</strong></div>
    `;

    const allOk = hOk && vpOk && raysOk;
    this.verifyBtn.textContent = allOk ? 'Seal Perspective Blueprint ✓' : 'Align All Guides';
    this.verifyBtn.disabled = !allOk;
  }

  private updateDomeUI(): void {
    const m = this.computeDomeMetrics();
    const targetStability = this.activeDef?.puzzleVariant === 1 ? 115 : 100;
    const stabOk = m.stability >= targetStability;
    const thrustOk = m.thrust <= 20;
    const weightOk = m.weight <= m.maxLoad;

    this.gaugesEl.innerHTML = `
      <div class="gauge-item">Stability: <strong style="color:${stabOk ? '#3b6b28' : '#8f2424'}">${m.stability}/${targetStability}</strong></div>
      <div class="gauge-item">Outward Thrust: <strong style="color:${thrustOk ? '#3b6b28' : '#8f2424'}">${m.thrust}% (≤20%)</strong></div>
      <div class="gauge-item">Weight Load: <strong style="color:${weightOk ? '#3b6b28' : '#8f2424'}">${m.weight}/${m.maxLoad}</strong></div>
    `;
    this.verifyBtn.textContent = m.solved ? 'Verify & Seal Engineering ✓' : 'Balance Dome Forces';
    this.verifyBtn.disabled = !m.solved;
  }

  public verifyAndComplete(): void {
    if (!this.activeDef) return;
    if (this.activeDef.puzzleKind === 'perspective') {
      if (this.lockedFlags.horizon && this.lockedFlags.vp && this.lockedFlags.rays) {
        this.onSolved(this.activeDef.id);
      } else {
        this.onSfx('warning');
      }
    } else {
      const m = this.computeDomeMetrics();
      if (m.solved) {
        this.onSolved(this.activeDef.id);
      } else {
        this.onSfx('warning');
      }
    }
  }

  public autoSolveForTest(): void {
    if (!this.activeDef) return;
    if (this.activeDef.puzzleKind === 'perspective') {
      this.horizonY = this.targetHorizonY;
      this.vpX = this.targetVPX;
      this.leftRayY = this.targetLeftY;
      this.rightRayY = this.targetRightY;
      this.updatePerspectiveUI();
    } else {
      this.domeSlots = ['rib', 'rib', 'chain', 'chain', 'buttress', 'buttress'];
      this.updateDomeUI();
    }
    this.render();
    this.verifyAndComplete();
  }

  private bindPointerEvents(): void {
    const getNorm = (e: PointerEvent) => {
      const r = this.canvas.getBoundingClientRect();
      return {
        x: Math.max(0.04, Math.min(0.96, (e.clientX - r.left) / r.width)),
        y: Math.max(0.06, Math.min(0.94, (e.clientY - r.top) / r.height)),
      };
    };

    this.canvas.addEventListener('pointerdown', (e) => {
      if (!this.activeDef) return;
      this.canvas.setPointerCapture(e.pointerId);
      const pt = getNorm(e);

      if (this.activeDef.puzzleKind === 'perspective') {
        const dVP = Math.hypot(pt.x - this.vpX, pt.y - this.horizonY);
        const dLeft = Math.hypot(pt.x - 0.14, pt.y - this.leftRayY);
        const dRight = Math.hypot(pt.x - 0.86, pt.y - this.rightRayY);
        const dHor = Math.abs(pt.y - this.horizonY);

        if (dVP < 0.075) this.dragging = 'vp';
        else if (dLeft < 0.085) this.dragging = 'left';
        else if (dRight < 0.085) this.dragging = 'right';
        else if (dHor < 0.06) this.dragging = 'horizon';
        else {
          // Click directly to move closest handle for effortless touch play
          if (pt.x < 0.28) {
            this.leftRayY = pt.y;
            this.dragging = 'left';
          } else if (pt.x > 0.72) {
            this.rightRayY = pt.y;
            this.dragging = 'right';
          } else {
            this.vpX = pt.x;
            this.horizonY = pt.y;
            this.dragging = 'vp';
          }
          this.updatePerspectiveUI();
          this.render();
        }
      } else {
        // Dome slot click
        for (let i = 0; i < this.domeSlotCoords.length; i++) {
          const sc = this.domeSlotCoords[i];
          if (Math.hypot(pt.x - sc.x, pt.y - sc.y) < 0.085) {
            this.domeSlots[i] = this.domeSlots[i] === this.selectedPart ? null : this.selectedPart;
            this.onSfx('chisel');
            this.updateDomeUI();
            this.render();
            break;
          }
        }
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.dragging || !this.activeDef || this.activeDef.puzzleKind !== 'perspective') return;
      const pt = getNorm(e);
      if (this.dragging === 'vp') {
        this.vpX = Math.max(0.24, Math.min(0.76, pt.x));
        this.horizonY = Math.max(0.22, Math.min(0.74, pt.y));
      } else if (this.dragging === 'horizon') {
        this.horizonY = Math.max(0.22, Math.min(0.74, pt.y));
      } else if (this.dragging === 'left') {
        this.leftRayY = Math.max(0.08, Math.min(0.45, pt.y));
      } else if (this.dragging === 'right') {
        this.rightRayY = Math.max(0.08, Math.min(0.45, pt.y));
      }
      this.updatePerspectiveUI();
      this.render();
    });

    const endDrag = () => {
      this.dragging = null;
    };
    this.canvas.addEventListener('pointerup', endDrag);
    this.canvas.addEventListener('pointercancel', endDrag);
  }

  public render(): void {
    if (!this.activeDef) return;
    this.resizeCanvas();
    const { ctx, canvas } = this;
    const W = canvas.width;
    const H = canvas.height;

    // Warm sepia parchment paper + subtle drafting grid
    ctx.fillStyle = '#f2e3c2';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(130, 92, 50, 0.14)';
    ctx.lineWidth = 1;
    const step = Math.max(24, Math.round(W / 24));
    for (let x = step; x < W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = step; y < H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Sepia drafting border
    ctx.strokeStyle = 'rgba(92, 60, 28, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, W - 20, H - 20);

    if (this.activeDef.puzzleKind === 'perspective') {
      this.drawPerspectiveBlueprint(W, H);
    } else {
      this.drawDomeBlueprint(W, H);
    }
  }

  private drawPerspectiveBlueprint(W: number, H: number): void {
    const ctx = this.ctx;
    const tvx = this.targetVPX * W;
    const tvy = this.targetHorizonY * H;
    const lx = 0.14 * W;
    const rx = 0.86 * W;
    const tly = this.targetLeftY * H;
    const tryY = this.targetRightY * H;

    // Draw architectural receding Florentine colonnade & travertine floor in sepia ink
    ctx.strokeStyle = 'rgba(72, 46, 24, 0.72)';
    ctx.lineWidth = 2;

    // Floor perspective tiles converging on true target VP
    for (let i = 0; i <= 6; i++) {
      const fx = W * (0.08 + (i / 6) * 0.84);
      ctx.beginPath();
      ctx.moveTo(fx, H * 0.94);
      ctx.lineTo(tvx + (fx - tvx) * 0.25, tvy + (H * 0.94 - tvy) * 0.25);
      ctx.stroke();
    }
    // Horizontal floor courses
    for (let row = 1; row <= 4; row++) {
      const t = row / 5;
      const y = tvy + (H * 0.94 - tvy) * (0.28 + t * 0.72);
      ctx.beginPath();
      ctx.moveTo(W * 0.08, y);
      ctx.lineTo(W * 0.92, y);
      ctx.stroke();
    }

    // Left and right receding colonnade pillars & arches
    const drawArcadeSide = (startX: number, topY: number, dir: number) => {
      const baseBottom = H * 0.88;
      // Top cornice line (target guide)
      ctx.strokeStyle = 'rgba(110, 68, 32, 0.85)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(startX, topY);
      ctx.lineTo(tvx + (startX - tvx) * 0.22, tvy + (topY - tvy) * 0.22);
      ctx.stroke();

      // Pillars at receding depths
      [0.0, 0.24, 0.46, 0.64].forEach((depth) => {
        const px = startX + (tvx - startX) * depth;
        const pyTop = topY + (tvy - topY) * depth;
        const pyBot = baseBottom + (tvy - baseBottom) * depth;
        const colW = Math.max(5, 16 * (1 - depth * 0.72));
        ctx.fillStyle = 'rgba(186, 152, 108, 0.45)';
        ctx.fillRect(px - colW / 2, pyTop, colW, pyBot - pyTop);
        ctx.strokeStyle = 'rgba(72, 46, 24, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(px - colW / 2, pyTop, colW, pyBot - pyTop);
      });

      // Target cornice anchor ring (subtle ink mark)
      ctx.strokeStyle = this.showHint ? '#2f7a2c' : 'rgba(140, 82, 34, 0.45)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(startX + dir * 0, topY, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    drawArcadeSide(lx, tly, 1);
    drawArcadeSide(rx, tryY, -1);

    // Optional Scholar Hint ghost crosshairs
    if (this.showHint) {
      ctx.strokeStyle = 'rgba(47, 122, 44, 0.65)';
      ctx.setLineDash([6, 5]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(20, tvy);
      ctx.lineTo(W - 20, tvy);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(tvx, tvy, 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Player's Horizon Line
    const hy = this.horizonY * H;
    const vx = this.vpX * W;
    const ply = this.leftRayY * H;
    const pry = this.rightRayY * H;

    ctx.strokeStyle = this.lockedFlags.horizon ? '#3b7a2c' : '#b84b2a';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.moveTo(18, hy);
    ctx.lineTo(W - 18, hy);
    ctx.stroke();
    ctx.setLineDash([]);

    // Player's Orthogonal Perspective Rays from Left/Right Cornices to VP
    ctx.strokeStyle = this.lockedFlags.rays && this.lockedFlags.vp ? '#3b7a2c' : '#c9861c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, ply);
    ctx.lineTo(vx, hy);
    ctx.lineTo(rx, pry);
    ctx.stroke();

    // Draw interactive brass handles
    const drawHandle = (x: number, y: number, label: string, locked: boolean) => {
      ctx.fillStyle = locked ? '#4a8a36' : '#c95633';
      ctx.beginPath();
      ctx.arc(x, y, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff6e0';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#2b190d';
      ctx.font = `700 ${Math.max(12, Math.round(W * 0.017))}px Spectral, Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y - 18);
    };

    drawHandle(vx, hy, 'VP / Horizon', this.lockedFlags.vp);
    drawHandle(lx, ply, 'Left Cornice', Math.abs(this.leftRayY - this.targetLeftY) <= 0.055);
    drawHandle(rx, pry, 'Right Cornice', Math.abs(this.rightRayY - this.targetRightY) <= 0.055);
  }

  private drawDomeBlueprint(W: number, H: number): void {
    const ctx = this.ctx;
    const m = this.computeDomeMetrics();
    const cx = W * 0.5;

    // Draw octagonal dome cross-section in sepia ink
    ctx.strokeStyle = '#4a3019';
    ctx.lineWidth = 3;

    // Base drum & piers
    ctx.beginPath();
    ctx.moveTo(W * 0.16, H * 0.88);
    ctx.lineTo(W * 0.16, H * 0.56);
    ctx.quadraticCurveTo(W * 0.24, H * 0.14, cx, H * 0.11);
    ctx.quadraticCurveTo(W * 0.76, H * 0.14, W * 0.84, H * 0.56);
    ctx.lineTo(W * 0.84, H * 0.88);
    ctx.stroke();

    // Inner shell
    ctx.strokeStyle = 'rgba(74, 48, 25, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W * 0.25, H * 0.88);
    ctx.lineTo(W * 0.25, H * 0.58);
    ctx.quadraticCurveTo(W * 0.31, H * 0.24, cx, H * 0.2);
    ctx.quadraticCurveTo(W * 0.69, H * 0.24, W * 0.75, H * 0.58);
    ctx.lineTo(W * 0.75, H * 0.88);
    ctx.stroke();

    // Lantern atop cupola
    ctx.strokeStyle = '#4a3019';
    ctx.strokeRect(cx - W * 0.035, H * 0.04, W * 0.07, H * 0.07);

    // Outward thrust stress arrows
    const thrustColor = m.thrust > 20 ? '#b82b2b' : '#4a8a36';
    const arrowLen = Math.max(18, Math.min(72, m.thrust * 0.85));
    ctx.strokeStyle = thrustColor;
    ctx.fillStyle = thrustColor;
    ctx.lineWidth = 3;
    [
      { x: W * 0.23, y: H * 0.53, dir: -1 },
      { x: W * 0.77, y: H * 0.53, dir: 1 },
    ].forEach(({ x, y, dir }) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dir * arrowLen, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + dir * arrowLen, y);
      ctx.lineTo(x + dir * (arrowLen - 10), y - 6);
      ctx.lineTo(x + dir * (arrowLen - 10), y + 6);
      ctx.closePath();
      ctx.fill();
    });

    // Hint text on blueprint if requested
    if (this.showHint) {
      ctx.fillStyle = '#2d6a27';
      ctx.font = `700 ${Math.max(13, Math.round(W * 0.018))}px Spectral, Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.fillText('Tip: Herringbone Ribs at Crown · Iron Chains at Drum · Marble Buttresses at Base', cx, H * 0.94);
    }

    // Draw 6 interactive structural slots
    this.domeSlotCoords.forEach((sc, idx) => {
      const sx = sc.x * W;
      const sy = sc.y * H;
      const placed = this.domeSlots[idx];
      const spec = placed ? DOME_PARTS[placed] : null;

      ctx.fillStyle = spec ? spec.color : 'rgba(255, 248, 230, 0.85)';
      ctx.beginPath();
      ctx.arc(sx, sy, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = spec ? '#fff5dc' : '#7d562d';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = spec ? '#fff8ea' : '#5a402c';
      ctx.font = `700 ${Math.max(11, Math.round(W * 0.015))}px Spectral, Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const shortCode = spec ? (spec.id === 'rib' ? 'RIB' : spec.id === 'chain' ? 'CHN' : 'BTR') : '+';
      ctx.fillText(shortCode, sx, sy);

      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#2c1e14';
      ctx.font = `700 ${Math.max(11, Math.round(W * 0.014))}px Spectral, Georgia, serif`;
      ctx.fillText(sc.zone, sx, sy + 36);
    });
  }
}
