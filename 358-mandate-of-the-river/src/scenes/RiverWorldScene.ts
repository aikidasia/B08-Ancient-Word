import Phaser from 'phaser';
import { PillarId, RunState, Season } from '../types';
import { getSeasonName } from '../simulation';

interface RiverParticle {
  t: number; // 0..1 progress along river
  lane: number; // -1..1 cross-river offset
  speed: number;
  length: number;
  alpha: number;
}

interface WeatherDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface InkTendril {
  edge: number; // 0=top, 1=right, 2=bottom, 3=left
  pos: number; // 0..1 along edge
  radius: number;
  phase: number;
}

export class RiverWorldScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private riverGraphics!: Phaser.GameObjects.Graphics;
  private weatherGraphics!: Phaser.GameObjects.Graphics;
  private stainGraphics!: Phaser.GameObjects.Graphics;

  private counselor!: Phaser.GameObjects.Image;
  private granary!: Phaser.GameObjects.Image;
  private frontier!: Phaser.GameObjects.Image;
  private dikes: Phaser.GameObjects.Sprite[] = [];

  private labels: {
    dike?: Phaser.GameObjects.Text;
    granary?: Phaser.GameObjects.Text;
    frontier?: Phaser.GameObjects.Text;
    court?: Phaser.GameObjects.Text;
  } = {};

  private riverParticles: RiverParticle[] = [];
  private weatherDrops: WeatherDrop[] = [];
  private inkTendrils: InkTendril[] = [];

  private currentState: RunState | null = null;
  private onPillarFocus: ((pillar: PillarId) => void) | null = null;
  private onReady: (() => void) | null = null;

  private simTime = 0;
  private floodPulse = 0;
  private boundResize?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'RiverWorldScene' });
  }

  setCallbacks(
    onPillarFocus: (pillar: PillarId) => void,
    onReady: () => void
  ): void {
    this.onPillarFocus = onPillarFocus;
    this.onReady = onReady;
  }

  preload(): void {
    this.load.image('yellow_river_map', 'assets/backgrounds/yellow_river_map.png');
    this.load.image('counselor_court', 'assets/sprites/counselor_court.png');
    this.load.image('village_granary', 'assets/sprites/village_granary.png');
    this.load.image('frontier_tower', 'assets/sprites/frontier_tower.png');
    this.load.spritesheet('dike_states', 'assets/sprites/dike_states_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
  }

  create(): void {
    this.simTime = 0;
    this.floodPulse = 0;
    this.dikes = [];
    this.labels = {};

    this.bg = this.add.image(0, 0, 'yellow_river_map').setOrigin(0.5, 0.5).setDepth(0);

    this.riverGraphics = this.add.graphics().setDepth(2);

    // Dike sprites along the Yellow River bends
    for (let i = 0; i < 3; i++) {
      const dike = this.add
        .sprite(0, 0, 'dike_states', 0)
        .setOrigin(0.5, 0.65)
        .setDepth(5)
        .setInteractive({ useHandCursor: true });
      dike.on('pointerdown', () => this.onPillarFocus?.('flood'));
      this.dikes.push(dike);
    }

    this.granary = this.add
      .image(0, 0, 'village_granary')
      .setOrigin(0.5, 0.5)
      .setDepth(6)
      .setInteractive({ useHandCursor: true });
    this.granary.on('pointerdown', () => this.onPillarFocus?.('relief'));

    this.frontier = this.add
      .image(0, 0, 'frontier_tower')
      .setOrigin(0.5, 0.62)
      .setDepth(6)
      .setInteractive({ useHandCursor: true });
    this.frontier.on('pointerdown', () => this.onPillarFocus?.('frontier'));

    this.counselor = this.add
      .image(0, 0, 'counselor_court')
      .setOrigin(0.5, 0.65)
      .setDepth(7);

    // Subtle diegetic map labels
    const labelStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '13px',
      fontStyle: 'bold',
      color: '#261e16',
      backgroundColor: 'rgba(244, 234, 212, 0.86)',
      padding: { x: 6, y: 2 },
    };

    this.labels.dike = this.add.text(0, 0, 'Yellow River Dikes', labelStyle).setOrigin(0.5, 0).setDepth(9);
    this.labels.granary = this.add.text(0, 0, 'Loess Granaries', labelStyle).setOrigin(0.5, 0).setDepth(9);
    this.labels.frontier = this.add.text(0, 0, 'Northern Pass', labelStyle).setOrigin(0.5, 0).setDepth(9);
    this.labels.court = this.add.text(0, 0, 'Royal Zhou Court', labelStyle).setOrigin(0.5, 0).setDepth(9);

    this.weatherGraphics = this.add.graphics().setDepth(12);
    this.stainGraphics = this.add.graphics().setDepth(14);

    this.initParticles();
    this.layout(this.scale.width, this.scale.height);

    this.boundResize = (gameSize: Phaser.Structs.Size) => {
      this.layout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.boundResize);

    this.events.once('shutdown', () => {
      if (this.boundResize) {
        this.scale.off('resize', this.boundResize);
      }
    });

    if (this.currentState) {
      this.syncState(this.currentState, false);
    }
    this.onReady?.();
  }

  private initParticles(): void {
    this.riverParticles = [];
    for (let i = 0; i < 42; i++) {
      this.riverParticles.push({
        t: (i / 42 + Math.random() * 0.03) % 1,
        lane: (Math.random() - 0.5) * 1.6,
        speed: 0.032 + Math.random() * 0.025,
        length: 18 + Math.random() * 28,
        alpha: 0.24 + Math.random() * 0.25,
      });
    }

    this.weatherDrops = [];
    for (let i = 0; i < 56; i++) {
      this.weatherDrops.push({
        x: Math.random(),
        y: Math.random(),
        vx: -0.04 - Math.random() * 0.05,
        vy: 0.16 + Math.random() * 0.22,
        size: 1.5 + Math.random() * 2.5,
        alpha: 0.22 + Math.random() * 0.35,
      });
    }

    this.inkTendrils = [];
    for (let i = 0; i < 28; i++) {
      this.inkTendrils.push({
        edge: i % 4,
        pos: (Math.floor(i / 4) + 0.5) / 7 + (Math.random() - 0.5) * 0.08,
        radius: 36 + Math.random() * 68,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  private layout(width: number, height: number): void {
    if (!this.bg || width <= 0 || height <= 0) return;

    // Cover viewport cleanly with the 2048x1024 parchment map
    const scaleX = width / 2048;
    const scaleY = height / 1024;
    const bgScale = Math.max(scaleX, scaleY);
    this.bg.setPosition(width * 0.5, height * 0.48).setScale(bgScale);

    // Compact height factor for phone landscape so sprites stay clear of top bar & bottom ledger
    const compact = height < 460;
    const baseUnit = Math.min(width, height) / 720;
    const spriteScale = Phaser.Math.Clamp(baseUnit * (compact ? 0.92 : 1.0), 0.42, 1.15);

    // Keep landmarks in the scenic middle band (y between 0.25 and 0.58)
    const bandTop = compact ? 0.22 : 0.25;
    const bandMid = compact ? 0.40 : 0.45;
    const bandLow = compact ? 0.48 : 0.55;

    this.granary.setPosition(width * 0.19, height * (bandTop + 0.12)).setScale(0.36 * spriteScale);
    this.frontier.setPosition(width * 0.82, height * (bandTop + 0.07)).setScale(0.35 * spriteScale);
    this.counselor.setPosition(width * 0.48, height * bandLow).setScale(0.33 * spriteScale);

    const dikeCoords = [
      { x: 0.34, y: bandMid - 0.02 },
      { x: 0.56, y: bandMid - 0.05 },
      { x: 0.70, y: bandMid + 0.01 },
    ];
    this.dikes.forEach((dike, idx) => {
      const pt = dikeCoords[idx];
      dike.setPosition(width * pt.x, height * pt.y).setScale(0.24 * spriteScale);
    });

    const showLabels = height >= 410;
    const fontSize = width < 860 ? '11px' : '13px';
    const setLabel = (
      lbl: Phaser.GameObjects.Text | undefined,
      x: number,
      y: number
    ) => {
      if (!lbl) return;
      lbl.setVisible(showLabels).setFontSize(fontSize).setPosition(x, y);
    };

    setLabel(this.labels.granary, this.granary.x, this.granary.y + 42 * spriteScale);
    setLabel(this.labels.frontier, this.frontier.x, this.frontier.y + 46 * spriteScale);
    setLabel(this.labels.dike, this.dikes[1].x, this.dikes[1].y + 34 * spriteScale);
    setLabel(this.labels.court, this.counselor.x, this.counselor.y + 46 * spriteScale);
  }

  syncState(state: RunState, animateEvent = false): void {
    this.currentState = state;
    if (!this.dikes.length) return;

    const breached = Boolean(state.lastReport?.dikeBreached) || state.dikes < 30;
    const frameIndex = breached ? 2 : state.dikes < 55 ? 1 : 0;

    this.dikes.forEach((dike, idx) => {
      // Middle dike shows breach most dramatically; others show weathered or breached
      const f = idx === 1 ? frameIndex : Math.min(frameIndex, state.dikes < 42 ? 2 : frameIndex);
      dike.setFrame(f);
    });

    const showLabels = this.scale.height >= 410 && state.screen !== 'title';
    this.labels.dike?.setVisible(showLabels);
    this.labels.granary?.setVisible(showLabels);
    this.labels.frontier?.setVisible(showLabels);
    this.labels.court?.setVisible(showLabels);

    if (this.labels.dike) {
      this.labels.dike.setText(`River Dikes • ${state.dikes}%`);
    }
    if (this.labels.granary) {
      this.labels.granary.setText(`Granaries • ${state.morale}%`);
    }
    if (this.labels.frontier) {
      this.labels.frontier.setText(`Frontier Pass • ${state.frontier}%`);
    }

    // Subtle visual tinting for drought / unrest / siege
    if (state.morale < 40) {
      this.granary.setTint(0xd9a78b);
    } else {
      this.granary.clearTint();
    }

    if (state.frontier < 45) {
      this.frontier.setTint(0xd99b8c);
    } else {
      this.frontier.clearTint();
    }

    if (animateEvent && breached) {
      this.floodPulse = 1.0;
      this.cameras.main.shake(380, 0.0045);
    } else if (animateEvent) {
      this.cameras.main.flash(220, 245, 232, 200, false);
    }
  }

  getCounselorPosition(): { x: number; y: number } {
    return {
      x: Math.round(this.counselor?.x ?? 0),
      y: Math.round(this.counselor?.y ?? 0),
    };
  }

  stepSimulation(dtSec: number): void {
    this.simTime += dtSec;
    if (this.floodPulse > 0) {
      this.floodPulse = Math.max(0, this.floodPulse - dtSec * 0.45);
    }
    this.drawRiverCurrents(dtSec);
    this.drawWeather(dtSec);
    this.drawInkStains();
  }

  update(_time: number, delta: number): void {
    const dtSec = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dtSec);
  }

  private riverCenterY(t: number, height: number): number {
    // Follows the winding Yellow River S-curve across the painted parchment map
    const base = height * 0.50;
    const wave = Math.sin(t * Math.PI * 3.1 - 0.5) * height * 0.055;
    return base + wave;
  }

  private drawRiverCurrents(dtSec: number): void {
    const w = this.scale.width;
    const h = this.scale.height;
    if (!this.riverGraphics || w <= 0 || h <= 0) return;

    this.riverGraphics.clear();
    const season: Season = this.currentState
      ? getSeasonName(this.currentState.seasonIndex)
      : 'Spring';
    const stain = this.currentState?.floodStain ?? 0;
    const isSurging = season === 'Summer' || stain > 0.35;
    const speedMul = isSurging ? 2.1 : season === 'Winter' ? 0.55 : 1.0;
    const strokeColor = stain > 0.35 ? 0x1d262b : season === 'Summer' ? 0x6f5732 : 0x9c7b43;

    for (const p of this.riverParticles) {
      p.t = (p.t + p.speed * speedMul * dtSec) % 1;
      const x1 = p.t * w;
      const y1 = this.riverCenterY(p.t, h) + p.lane * (h * 0.026);
      const t2 = Math.min(1, p.t + p.length / Math.max(w, 600));
      const x2 = t2 * w;
      const y2 = this.riverCenterY(t2, h) + p.lane * (h * 0.026);

      this.riverGraphics.lineStyle(
        isSurging ? 2.4 : 1.6,
        strokeColor,
        p.alpha * (isSurging ? 1.25 : 0.85)
      );
      this.riverGraphics.beginPath();
      this.riverGraphics.moveTo(x1, y1);
      this.riverGraphics.lineTo(x2, y2);
      this.riverGraphics.strokePath();
    }

    // Subtle rising incense wisps above the royal bronze ding vessel
    if (this.counselor) {
      const baseX = this.counselor.x + 12;
      const baseY = this.counselor.y - 16;
      for (let i = 0; i < 4; i++) {
        const phase = (this.simTime * 0.45 + i * 0.25) % 1;
        const wx = baseX + Math.sin(this.simTime * 2.1 + i * 1.7) * (5 + phase * 10);
        const wy = baseY - phase * 42;
        const alpha = (1 - phase) * 0.28;
        this.riverGraphics.fillStyle(0x4b443b, alpha);
        this.riverGraphics.fillCircle(wx, wy, 2.2 + phase * 4.2);
      }
    }
  }

  private drawWeather(dtSec: number): void {
    const w = this.scale.width;
    const h = this.scale.height;
    if (!this.weatherGraphics || w <= 0 || h <= 0) return;

    this.weatherGraphics.clear();
    const season: Season = this.currentState
      ? getSeasonName(this.currentState.seasonIndex)
      : 'Spring';

    for (const d of this.weatherDrops) {
      const speedMul = season === 'Summer' ? 2.4 : season === 'Winter' ? 0.45 : 0.65;
      d.x = (d.x + d.vx * speedMul * dtSec + 1) % 1;
      d.y = (d.y + d.vy * speedMul * dtSec) % 1;

      const px = d.x * w;
      const py = d.y * h;

      if (season === 'Summer') {
        // Slanted ink-wash monsoon rain streaks
        this.weatherGraphics.lineStyle(1.3, 0x263238, d.alpha * 0.85);
        this.weatherGraphics.beginPath();
        this.weatherGraphics.moveTo(px, py);
        this.weatherGraphics.lineTo(px - 7, py + 16);
        this.weatherGraphics.strokePath();
      } else if (season === 'Autumn') {
        // Drifting golden loess leaves
        this.weatherGraphics.fillStyle(0xb57c2e, d.alpha * 0.85);
        this.weatherGraphics.fillEllipse(px, py, d.size * 2.2, d.size);
      } else if (season === 'Winter') {
        // Soft ink-wash snow motes
        this.weatherGraphics.fillStyle(0xf9f5eb, d.alpha * 0.95);
        this.weatherGraphics.fillCircle(px, py, d.size * 0.9);
      } else {
        // Spring blossoms & river mist motes
        this.weatherGraphics.fillStyle(0xd8a39d, d.alpha * 0.65);
        this.weatherGraphics.fillCircle(px, py, d.size * 0.85);
      }
    }
  }

  private drawInkStains(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    if (!this.stainGraphics || w <= 0 || h <= 0) return;

    this.stainGraphics.clear();
    const stain = Math.min(1, (this.currentState?.floodStain ?? 0) + this.floodPulse * 0.35);
    if (stain <= 0.02) return;

    // Organic sumi-e ink bleeds creeping in from the parchment edges
    for (const t of this.inkTendrils) {
      const wobble = 1 + Math.sin(this.simTime * 1.4 + t.phase) * 0.1;
      const r = t.radius * (0.45 + stain * 0.95) * wobble;
      let cx = 0;
      let cy = 0;
      if (t.edge === 0) {
        cx = t.pos * w;
        cy = -r * 0.25;
      } else if (t.edge === 1) {
        cx = w + r * 0.25;
        cy = t.pos * h;
      } else if (t.edge === 2) {
        cx = t.pos * w;
        cy = h + r * 0.25;
      } else {
        cx = -r * 0.25;
        cy = t.pos * h;
      }

      this.stainGraphics.fillStyle(0x141a1e, stain * 0.24);
      this.stainGraphics.fillCircle(cx, cy, r);
      this.stainGraphics.fillStyle(0x1f282e, stain * 0.16);
      this.stainGraphics.fillCircle(cx, cy, r * 1.38);
    }
  }
}
