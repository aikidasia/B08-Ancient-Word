import Phaser from 'phaser';
import { MAP_NODES, MAP_REF_HEIGHT, MAP_REF_WIDTH, ROUTES } from '../config';
import type { CaravanSimulation } from '../simulation';
import type { CaravanEntity, FloatingToast, NodeId, RouteId } from '../types';

interface NodeVisual {
  id: NodeId;
  sprite: Phaser.GameObjects.Image;
  shadow: Phaser.GameObjects.Ellipse;
  ring: Phaser.GameObjects.Arc;
  labelBg: Phaser.GameObjects.Graphics;
  titleText: Phaser.GameObjects.Text;
  subText: Phaser.GameObjects.Text;
}

interface CaravanVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  badgeBg: Phaser.GameObjects.Arc;
  badgeText: Phaser.GameObjects.Text;
  shadow: Phaser.GameObjects.Ellipse;
  bobPhase: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: CaravanSimulation;
  private onNodeClick!: (nodeId: NodeId) => void;

  private mapImage!: Phaser.GameObjects.Image;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private cairoMeterGraphics!: Phaser.GameObjects.Graphics;
  private stormGraphics!: Phaser.GameObjects.Graphics;
  private hazeOverlay!: Phaser.GameObjects.Rectangle;

  private nodeVisuals: Partial<Record<NodeId, NodeVisual>> = {};
  private caravanVisuals = new Map<number, CaravanVisual>();

  // Projection transform for responsive map framing
  private mapLeft = 0;
  private mapTop = 0;
  private mapDisplayW = 1280;
  private mapDisplayH = 640;
  private mapScale = 1;
  private animTime = 0;
  private hoveredNode: NodeId | null = null;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private toastListener?: (toast: FloatingToast) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSimulation(
    sim: CaravanSimulation,
    onNodeClick: (nodeId: NodeId) => void,
  ): void {
    this.sim = sim;
    this.onNodeClick = onNodeClick;
  }

  public preload(): void {
    this.load.image('sahara_map', 'assets/backgrounds/sahara_map.png');
    this.load.image('node_timbuktu', 'assets/sprites/node_timbuktu.png');
    this.load.image('node_taghaza', 'assets/sprites/node_taghaza.png');
    this.load.image('node_goldfields', 'assets/sprites/node_goldfields.png');
    this.load.image('node_cairo', 'assets/sprites/node_cairo.png');
    this.load.image('caravan_touareg', 'assets/sprites/caravan_touareg.png');
    this.load.image('caravan_royal', 'assets/sprites/caravan_royal.png');
  }

  public create(): void {
    this.caravanVisuals.clear();
    this.nodeVisuals = {};

    // Base desert map background
    this.mapImage = this.add.image(0, 0, 'sahara_map').setOrigin(0, 0).setDepth(0);

    // Route lines layer
    this.routeGraphics = this.add.graphics().setDepth(2);

    // Build all 4 interactive trade nodes
    (Object.keys(MAP_NODES) as NodeId[]).forEach((id) => {
      const cfg = MAP_NODES[id];
      const shadow = this.add
        .ellipse(0, 0, 120, 48, 0x221006, 0.34)
        .setDepth(3);

      const ring = this.add
        .circle(0, 0, 56, 0xf8d46b, 0.0)
        .setStrokeStyle(2.5, 0xf8d46b, 0.65)
        .setDepth(4);

      const sprite = this.add
        .image(0, 0, cfg.spriteKey)
        .setOrigin(cfg.originX, cfg.originY)
        .setDepth(5)
        .setInteractive({ useHandCursor: true });

      sprite.on('pointerover', () => {
        this.hoveredNode = id;
      });
      sprite.on('pointerout', () => {
        if (this.hoveredNode === id) this.hoveredNode = null;
      });
      sprite.on('pointerdown', () => {
        this.tweens.add({
          targets: sprite,
          scaleX: sprite.scaleX * 1.09,
          scaleY: sprite.scaleY * 1.09,
          duration: 95,
          yoyo: true,
          ease: 'Quad.easeOut',
        });
        this.onNodeClick(id);
      });

      const labelBg = this.add.graphics().setDepth(14);
      const titleText = this.add
        .text(0, 0, cfg.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#f8e9cb',
          stroke: '#1f1006',
          strokeThickness: 3,
        })
        .setOrigin(0.5, 0.5)
        .setDepth(15);

      const subText = this.add
        .text(0, 0, cfg.subtitle, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          color: cfg.accentColor,
          stroke: '#1f1006',
          strokeThickness: 2,
        })
        .setOrigin(0.5, 0.5)
        .setDepth(15);

      this.nodeVisuals[id] = {
        id,
        sprite,
        shadow,
        ring,
        labelBg,
        titleText,
        subText,
      };
    });

    // Diegetic luminous coin-value meter beside Cairo
    this.cairoMeterGraphics = this.add.graphics().setDepth(16);

    // Sandstorm swirl & Harmattan haze layers
    this.stormGraphics = this.add.graphics().setDepth(22);
    this.hazeOverlay = this.add
      .rectangle(0, 0, this.scale.width, this.scale.height, 0xd8a354, 0)
      .setOrigin(0, 0)
      .setDepth(20);

    // Listen to floating transaction toasts
    this.toastListener = (toast: FloatingToast) => this.spawnFloatingToast(toast);
    this.sim.on('toast', this.toastListener);

    // Responsive layout
    this.updateLayout(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.updateLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      if (this.toastListener) this.sim.off('toast', this.toastListener);
      this.caravanVisuals.clear();
    });
  }

  private updateLayout(viewW: number, viewH: number): void {
    // Cover the viewport cleanly while keeping all 4 trade nodes inside safe HUD bounds
    const scaleCover = Math.max(viewW / MAP_REF_WIDTH, viewH / MAP_REF_HEIGHT);
    const scaleFit = Math.min(viewW / MAP_REF_WIDTH, viewH / MAP_REF_HEIGHT);
    // Blend slightly toward cover so there are never black letterbox bars, while keeping nodes framed
    this.mapScale = Math.max(scaleCover, scaleFit);
    this.mapDisplayW = MAP_REF_WIDTH * this.mapScale;
    this.mapDisplayH = MAP_REF_HEIGHT * this.mapScale;
    this.mapLeft = (viewW - this.mapDisplayW) * 0.5;
    this.mapTop = (viewH - this.mapDisplayH) * 0.5;

    this.mapImage
      .setPosition(this.mapLeft, this.mapTop)
      .setDisplaySize(this.mapDisplayW, this.mapDisplayH);

    this.hazeOverlay.setSize(viewW, viewH);

    // Position nodes
    const compact = viewW < 900 || viewH < 480;
    const nodeScaleFactor = this.mapScale * (compact ? 0.85 : 1.0);

    (Object.keys(MAP_NODES) as NodeId[]).forEach((id) => {
      const cfg = MAP_NODES[id];
      const vis = this.nodeVisuals[id];
      if (!vis) return;
      const pt = this.normToScreen(cfg.nx, cfg.ny);

      vis.sprite.setPosition(pt.x, pt.y).setScale(cfg.baseScale * nodeScaleFactor);
      vis.shadow
        .setPosition(pt.x, pt.y + 24 * nodeScaleFactor)
        .setScale(nodeScaleFactor);
      vis.ring.setPosition(pt.x, pt.y + 8 * nodeScaleFactor).setScale(nodeScaleFactor);

      const labelY = pt.y + (id === 'goldfields' ? -72 : 66) * nodeScaleFactor;
      vis.titleText
        .setPosition(pt.x, labelY - 7)
        .setFontSize(compact ? '13px' : '15px');
      vis.subText
        .setPosition(pt.x, labelY + 9)
        .setFontSize(compact ? '10px' : '11px');

      const pillW = Math.max(vis.titleText.width, vis.subText.width) + 22;
      const pillH = 34;
      vis.labelBg.clear();
      vis.labelBg.fillStyle(0x26140a, 0.84);
      vis.labelBg.fillRoundedRect(pt.x - pillW / 2, labelY - pillH / 2, pillW, pillH, 8);
      vis.labelBg.lineStyle(1.4, 0xe8b558, 0.72);
      vis.labelBg.strokeRoundedRect(pt.x - pillW / 2, labelY - pillH / 2, pillW, pillH, 8);
    });
  }

  /**
   * Maps normalized [0..1] map coordinates to screen coordinates, clamping slightly
   * inside safe HUD margins so all 4 cities stay clickable on every viewport ratio.
   */
  private normToScreen(nx: number, ny: number): { x: number; y: number } {
    const viewW = this.scale.width;
    const viewH = this.scale.height;
    const rawX = this.mapLeft + nx * this.mapDisplayW;
    const rawY = this.mapTop + ny * this.mapDisplayH;
    const padX = Math.max(64, viewW * 0.08);
    const padTop = Math.max(82, viewH * 0.16);
    const padBot = Math.max(96, viewH * 0.19);
    return {
      x: Phaser.Math.Clamp(rawX, padX, viewW - padX),
      y: Phaser.Math.Clamp(rawY, padTop, viewH - padBot),
    };
  }

  private sampleRoutePoint(
    routeId: RouteId,
    from: NodeId,
    to: NodeId,
    t: number,
  ): { x: number; y: number; dx: number; dy: number } {
    const def = ROUTES[routeId];
    const p0 = this.normToScreen(MAP_NODES[from].nx, MAP_NODES[from].ny);
    const p2 = this.normToScreen(MAP_NODES[to].nx, MAP_NODES[to].ny);
    const p1 = this.normToScreen(def.cx, def.cy);

    const inv = 1 - t;
    const x = inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x;
    const y = inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y;
    const dx = 2 * inv * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
    const dy = 2 * inv * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
    return { x, y, dx, dy };
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.1, delta / 1000);
    this.animTime += dt;

    // Advance simulation
    this.sim.step(dt);

    // Draw animated trade routes
    this.drawRoutes();

    // Pulse node rings
    (Object.keys(MAP_NODES) as NodeId[]).forEach((id) => {
      const vis = this.nodeVisuals[id];
      if (!vis) return;
      const isHover = this.hoveredNode === id;
      const pulse = 0.55 + 0.35 * Math.sin(this.animTime * 2.8 + (id === 'timbuktu' ? 0 : 1.4));
      vis.ring.setAlpha(isHover ? 0.95 : pulse * 0.45);
      vis.ring.setStrokeStyle(isHover ? 3.5 : 2, isHover ? 0xffe89e : 0xd89b3c, isHover ? 0.95 : 0.55);
    });

    // Draw diegetic luminous Cairo Coin-Value arc right over Cairo
    this.drawDiegeticCairoMeter();

    // Sync caravan sprites
    this.syncCaravans(dt);

    // Weather VFX
    this.drawWeatherVfx();
  }

  private drawRoutes(): void {
    const g = this.routeGraphics;
    g.clear();

    const stormRoute =
      this.sim.activeEvent?.kind === 'sandstorm' ? this.sim.activeEvent.affectedRoute : null;

    (Object.keys(ROUTES) as RouteId[]).forEach((routeId) => {
      const def = ROUTES[routeId];
      const isStorm = stormRoute === routeId;
      const baseColor = isStorm ? 0xe05538 : 0xf2c66d;
      const steps = 26;

      // Soft warm underglow path
      g.lineStyle(6 * this.mapScale, 0x3b200d, 0.34);
      g.beginPath();
      for (let i = 0; i <= steps; i++) {
        const pt = this.sampleRoutePoint(routeId, def.from, def.to, i / steps);
        if (i === 0) g.moveTo(pt.x, pt.y);
        else g.lineTo(pt.x, pt.y);
      }
      g.strokePath();

      // Animated marching golden dashes
      const offset = (this.animTime * 0.35) % 1;
      for (let i = 0; i < 18; i++) {
        const t0 = (i / 18 + offset * (1 / 18)) % 1;
        const t1 = Math.min(1, t0 + 0.028);
        const a = this.sampleRoutePoint(routeId, def.from, def.to, t0);
        const b = this.sampleRoutePoint(routeId, def.from, def.to, t1);
        g.lineStyle(2.6 * this.mapScale, baseColor, isStorm ? 0.85 : 0.78);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
      }
    });
  }

  private drawDiegeticCairoMeter(): void {
    const g = this.cairoMeterGraphics;
    g.clear();
    const pt = this.normToScreen(MAP_NODES.cairo.nx, MAP_NODES.cairo.ny);
    const val = this.sim.cairoValue;
    const frac = Phaser.Math.Clamp(val / 115, 0.05, 1);

    const barW = 86 * this.mapScale;
    const barH = 9 * this.mapScale;
    const x = pt.x - barW / 2;
    const y = pt.y - 76 * this.mapScale;

    const color = val >= 75 ? 0x7ef0a6 : val >= 55 ? 0xffba49 : 0xff5a42;
    const glowAlpha = 0.25 + 0.2 * Math.sin(this.animTime * (val < 65 ? 7 : 2.5));

    // Luminous halo
    g.fillStyle(color, glowAlpha);
    g.fillRoundedRect(x - 4, y - 4, barW + 8, barH + 8, 8);

    // Backing plate
    g.fillStyle(0x1c0e06, 0.9);
    g.fillRoundedRect(x, y, barW, barH, 5);

    // Fill bar
    g.fillStyle(color, 1);
    g.fillRoundedRect(x + 1.5, y + 1.5, (barW - 3) * frac, barH - 3, 4);

    g.lineStyle(1.2, 0xf8d46b, 0.8);
    g.strokeRoundedRect(x, y, barW, barH, 5);
  }

  private syncCaravans(dt: number): void {
    const activeIds = new Set<number>();
    const compact = this.scale.width < 900 || this.scale.height < 480;
    const baseCaravanScale = this.mapScale * (compact ? 0.36 : 0.42);

    for (const c of this.sim.caravans) {
      activeIds.add(c.id);
      let vis = this.caravanVisuals.get(c.id);
      if (!vis) {
        vis = this.createCaravanVisual(c);
        this.caravanVisuals.set(c.id, vis);
      }

      const pt = this.sampleRoutePoint(c.routeId, c.from, c.to, c.progress);
      vis.bobPhase += dt * (c.kind === 'royal_pilgrimage' ? 5.2 : 7.5);
      const bobY = Math.abs(Math.sin(vis.bobPhase)) * 4.5 * this.mapScale;

      vis.container.setPosition(pt.x, pt.y - bobY);
      vis.container.setDepth(8 + Math.floor(pt.y * 0.01));

      const isRoyal = c.kind === 'royal_pilgrimage';
      const spriteScale = isRoyal ? baseCaravanScale * 0.68 : baseCaravanScale;
      vis.sprite.setScale(spriteScale);
      vis.sprite.setFlipX(pt.dx < -1);

      // Update cargo icon badge
      const iconMap: Record<CaravanEntity['cargoIcon'], { char: string; color: number }> = {
        salt: { char: '🧂', color: 0x3b5fa8 },
        gold: { char: '✨', color: 0xb8701b },
        dinars: { char: '🪙', color: 0x2f8a57 },
        royal: { char: '👑', color: 0x8f2238 },
        mixed: { char: '🐪', color: 0x4d331f },
      };
      const badge = iconMap[c.cargoIcon];
      vis.badgeBg.setFillStyle(badge.color, 0.94);
      vis.badgeText.setText(badge.char);
    }

    // Cleanup completed caravans
    for (const [id, vis] of this.caravanVisuals.entries()) {
      if (!activeIds.has(id)) {
        vis.container.destroy(true);
        this.caravanVisuals.delete(id);
      }
    }
  }

  private createCaravanVisual(c: CaravanEntity): CaravanVisual {
    const isRoyal = c.kind === 'royal_pilgrimage';
    const container = this.add.container(0, 0).setDepth(10);

    const shadow = this.add.ellipse(0, 6, isRoyal ? 54 : 38, 16, 0x1e0e04, 0.36);
    const sprite = this.add
      .image(0, 0, isRoyal ? 'caravan_royal' : 'caravan_touareg')
      .setOrigin(0.5, isRoyal ? 0.94 : 0.92);

    const badgeY = isRoyal ? -58 : -44;
    const badgeBg = this.add
      .circle(0, badgeY, 13, 0x2d4b8e, 0.94)
      .setStrokeStyle(1.6, 0xf8d46b, 0.95);
    const badgeText = this.add
      .text(0, badgeY, '🐪', { fontSize: '13px' })
      .setOrigin(0.5, 0.5);

    container.add([shadow, sprite, badgeBg, badgeText]);

    return {
      container,
      sprite,
      badgeBg,
      badgeText,
      shadow,
      bobPhase: Math.random() * Math.PI * 2,
    };
  }

  private drawWeatherVfx(): void {
    const g = this.stormGraphics;
    g.clear();

    const ev = this.sim.activeEvent;
    // Harmattan haze veil
    const targetHazeAlpha = ev?.kind === 'harmattan' ? 0.24 : 0;
    this.hazeOverlay.fillAlpha = Phaser.Math.Linear(this.hazeOverlay.fillAlpha, targetHazeAlpha, 0.06);

    // Sandstorm swirling vortex on affected route
    if (ev?.kind === 'sandstorm' && ev.affectedRoute) {
      const def = ROUTES[ev.affectedRoute];
      const mid = this.sampleRoutePoint(ev.affectedRoute, def.from, def.to, 0.5);
      const radius = 64 * this.mapScale;

      for (let i = 0; i < 4; i++) {
        const angle = this.animTime * (3.2 + i * 0.5) + i * 1.57;
        const r = radius * (0.45 + i * 0.18);
        g.lineStyle(4 * this.mapScale, 0xe8a856, 0.55 - i * 0.1);
        g.beginPath();
        g.arc(mid.x, mid.y, r, angle, angle + Math.PI * 1.15);
        g.strokePath();
      }
      g.fillStyle(0xc87432, 0.22);
      g.fillCircle(mid.x, mid.y, radius * 0.72);
    }
  }

  private spawnFloatingToast(toast: FloatingToast): void {
    const cfg = MAP_NODES[toast.nodeId];
    if (!cfg) return;
    const pt = this.normToScreen(cfg.nx, cfg.ny);
    const txt = this.add
      .text(pt.x + (Math.random() * 26 - 13), pt.y - 36, toast.text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: toast.color,
        stroke: '#1b0d05',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(30);

    this.tweens.add({
      targets: txt,
      y: txt.y - 46,
      alpha: 0,
      duration: 1550,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }
}
