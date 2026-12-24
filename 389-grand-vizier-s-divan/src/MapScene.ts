import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { TRADE_ROUTES } from './data';
import type { EmpireGameState, ProvinceState } from './types';

interface SealNode {
  id: string;
  container: Phaser.GameObjects.Container;
  halo: Phaser.GameObjects.Graphics;
  sealSprite: Phaser.GameObjects.Image;
  ringGfx: Phaser.GameObjects.Graphics;
  portBadge: Phaser.GameObjects.Image;
  cannonBadge: Phaser.GameObjects.Image;
  uprisingBadge: Phaser.GameObjects.Image;
  intrigueBadge: Phaser.GameObjects.Image;
  namePlate: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  subText: Phaser.GameObjects.Text;
  baseScale: number;
}

interface RouteTraveler {
  fromId: string;
  toId: string;
  kind: 'overland' | 'maritime';
  curveOffset: number;
  t: number;
  speed: number;
}

export class MapScene extends Phaser.Scene {
  private bus!: EventEmitter;
  private getState!: () => EmpireGameState;

  private mapImage!: Phaser.GameObjects.Image;
  private vignetteGfx!: Phaser.GameObjects.Graphics;
  private routeGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private sealNodes = new Map<string, SealNode>();
  private travelers: RouteTraveler[] = [];
  private ripples: Array<{ x: number; y: number; radius: number; maxRadius: number; color: number; alpha: number }> = [];

  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private elapsed = 0;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private stateHandler?: () => void;
  private pulseHandler?: (payload: { provinceId: string; color: number }) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  init(data: { bus: EventEmitter; getState: () => EmpireGameState }): void {
    this.bus = data.bus;
    this.getState = data.getState;
    this.sealNodes.clear();
    this.travelers = [];
    this.ripples = [];
    this.elapsed = 0;
  }

  preload(): void {
    this.load.image('empire_map', 'assets/backgrounds/empire_map.png');
    this.load.image('seal_medallion', 'assets/sprites/seal_medallion.png');
    this.load.image('icon_cannon', 'assets/sprites/icon_cannon.png');
    this.load.image('icon_port', 'assets/sprites/icon_port.png');
    this.load.image('icon_uprising', 'assets/sprites/icon_uprising.png');
    this.load.image('icon_intrigue', 'assets/sprites/icon_intrigue.png');
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#112647');

    // Background map image
    this.mapImage = this.add.image(0, 0, 'empire_map').setOrigin(0.5, 0.5).setDepth(0);

    // Subtle warm cartography vignette & frame
    this.vignetteGfx = this.add.graphics().setDepth(2);

    // Trade routes layer
    this.routeGfx = this.add.graphics().setDepth(5);

    // Ripple / action FX layer
    this.fxGfx = this.add.graphics().setDepth(18);

    // Initialize travelers along each trade route
    for (let i = 0; i < TRADE_ROUTES.length; i++) {
      const r = TRADE_ROUTES[i];
      this.travelers.push({
        fromId: r.from,
        toId: r.to,
        kind: r.kind,
        curveOffset: r.curveOffset,
        t: (i * 0.17) % 1,
        speed: r.kind === 'maritime' ? 0.085 : 0.065,
      });
    }

    // Build interactive provincial seals
    const state = this.getState();
    for (const p of state.provinces) {
      this.createSealNode(p);
    }

    // Click empty map to deselect province
    this.input.on('pointerdown', (_pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (currentlyOver.length === 0) {
        const st = this.getState();
        if (st.screen === 'playing' && st.selectedProvinceId && !st.activeEvent) {
          this.bus.emit('selectProvince', null);
        }
      }
    });

    // Layout & state sync
    this.layoutScene(this.scale.width, this.scale.height);
    this.syncProvinces();

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
      this.syncProvinces();
    };
    this.scale.on('resize', this.resizeHandler);

    this.stateHandler = () => {
      this.syncProvinces();
    };
    this.bus.on('stateChanged', this.stateHandler);

    this.pulseHandler = ({ provinceId, color }) => {
      const node = this.sealNodes.get(provinceId);
      if (!node) return;
      this.ripples.push({
        x: node.container.x,
        y: node.container.y,
        radius: 20,
        maxRadius: 96,
        color,
        alpha: 0.92,
      });
      this.tweens.add({
        targets: node.sealSprite,
        scaleX: node.baseScale * 1.24,
        scaleY: node.baseScale * 1.24,
        duration: 120,
        yoyo: true,
        ease: 'Quad.easeOut',
      });
    };
    this.bus.on('provincePulse', this.pulseHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      if (this.stateHandler) this.bus.off('stateChanged', this.stateHandler);
      if (this.pulseHandler) this.bus.off('provincePulse', this.pulseHandler);
    });

    this.bus.emit('sceneReady');
  }

  private createSealNode(p: ProvinceState): void {
    const container = this.add.container(0, 0).setDepth(10);

    const halo = this.add.graphics();
    const ringGfx = this.add.graphics();

    const sealSprite = this.add.image(0, 0, 'seal_medallion').setOrigin(0.5, 0.5);
    sealSprite.setInteractive({ useHandCursor: true });

    const portBadge = this.add.image(-30, -24, 'icon_port').setOrigin(0.5, 0.5);
    const cannonBadge = this.add.image(30, -24, 'icon_cannon').setOrigin(0.5, 0.5);
    const uprisingBadge = this.add.image(0, -38, 'icon_uprising').setOrigin(0.5, 0.5);
    const intrigueBadge = this.add.image(34, 16, 'icon_intrigue').setOrigin(0.5, 0.5);

    const namePlate = this.add.graphics();
    const nameText = this.add
      .text(0, 35, p.name, {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#F4ECD8',
        stroke: '#0F2240',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    const subText = this.add
      .text(0, 52, '', {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#EBD38E',
      })
      .setOrigin(0.5, 0.5);

    container.add([
      halo,
      ringGfx,
      sealSprite,
      portBadge,
      cannonBadge,
      uprisingBadge,
      intrigueBadge,
      namePlate,
      nameText,
      subText,
    ]);

    const node: SealNode = {
      id: p.id,
      container,
      halo,
      sealSprite,
      ringGfx,
      portBadge,
      cannonBadge,
      uprisingBadge,
      intrigueBadge,
      namePlate,
      nameText,
      subText,
      baseScale: 0.24,
    };

    sealSprite.on('pointerover', () => {
      if (this.getState().screen !== 'playing') return;
      this.tweens.add({
        targets: sealSprite,
        scaleX: node.baseScale * 1.12,
        scaleY: node.baseScale * 1.12,
        duration: 110,
        ease: 'Quad.easeOut',
      });
    });

    sealSprite.on('pointerout', () => {
      this.tweens.add({
        targets: sealSprite,
        scaleX: node.baseScale,
        scaleY: node.baseScale,
        duration: 130,
        ease: 'Quad.easeOut',
      });
    });

    sealSprite.on('pointerdown', () => {
      const st = this.getState();
      if (st.screen !== 'playing' || st.activeEvent) return;
      this.bus.emit('selectProvince', p.id);
    });

    this.sealNodes.set(p.id, node);
  }

  private layoutScene(width: number, height: number): void {
    if (!this.mapImage) return;

    const topSafe = width < 720 ? 58 : 74;
    const bottomSafe = width < 720 ? 54 : 64;
    const availW = Math.max(320, width);
    const availH = Math.max(240, height - topSafe - bottomSafe);

    // Cover viewport with 2:1 map while keeping all 6 provinces well inside safe bounds
    const imgAspect = 2048 / 1024;
    let drawW = availW;
    let drawH = drawW / imgAspect;
    if (drawH < height) {
      drawH = height;
      drawW = drawH * imgAspect;
    }

    // Ensure horizontal span of provinces (0.21..0.86) fits within visible width with margin
    const maxMapWForPins = (availW - 90) / 0.72;
    if (drawW > maxMapWForPins && width < 960) {
      drawW = Math.max(availW, maxMapWForPins);
      drawH = drawW / imgAspect;
    }

    const cx = width * 0.5;
    const cy = topSafe + availH * 0.5;

    this.mapImage.setPosition(cx, cy);
    this.mapImage.setDisplaySize(drawW, drawH);

    this.mapRect = {
      x: cx - drawW * 0.5,
      y: cy - drawH * 0.5,
      w: drawW,
      h: drawH,
    };

    // Subtle dark cobalt border vignette
    this.vignetteGfx.clear();
    this.vignetteGfx.lineStyle(4, 0xd4af37, 0.45);
    this.vignetteGfx.strokeRect(8, 8, width - 16, height - 16);

    const compact = width < 820 || height < 500;
    const sealScale = compact ? 0.18 : 0.23;
    const badgeScale = compact ? 0.11 : 0.135;

    const state = this.getState();
    for (const p of state.provinces) {
      const node = this.sealNodes.get(p.id);
      if (!node) continue;

      const px = Phaser.Math.Clamp(this.mapRect.x + p.mapX * this.mapRect.w, 64, width - 64);
      const py = Phaser.Math.Clamp(
        this.mapRect.y + p.mapY * this.mapRect.h,
        topSafe + 42,
        height - bottomSafe - 46
      );

      node.container.setPosition(px, py);
      node.baseScale = sealScale;
      node.sealSprite.setScale(sealScale);
      node.portBadge.setScale(badgeScale).setPosition(compact ? -22 : -30, compact ? -18 : -24);
      node.cannonBadge.setScale(badgeScale).setPosition(compact ? 22 : 30, compact ? -18 : -24);
      node.uprisingBadge.setScale(badgeScale * 1.18).setPosition(0, compact ? -28 : -36);
      node.intrigueBadge.setScale(badgeScale * 1.08).setPosition(compact ? 26 : 34, compact ? 12 : 16);

      node.nameText.setFontSize(compact ? '13px' : '15px').setY(compact ? 28 : 36);
      node.subText.setFontSize(compact ? '11px' : '12px').setY(compact ? 43 : 53);
    }
  }

  private syncProvinces(): void {
    const state = this.getState();
    const compact = this.scale.width < 820 || this.scale.height < 500;

    for (const p of state.provinces) {
      const node = this.sealNodes.get(p.id);
      if (!node) continue;

      node.portBadge.setVisible(p.portModernized);
      node.cannonBadge.setVisible(p.artilleryBattery);
      node.uprisingBadge.setVisible(p.uprising);
      node.intrigueBadge.setVisible(p.foreignMeddling);

      const charterShort = p.charter === 'tolerant' ? 'Millet' : 'Decree';
      const statusSuffix = p.uprising
        ? 'REBELLION'
        : p.blockadeTurns > 0
          ? `Blockade (${p.blockadeTurns}t)`
          : `${p.loyalty}% · ${charterShort}`;

      node.subText.setText(statusSuffix);
      node.subText.setColor(
        p.uprising ? '#FF8B8B' : p.loyalty < 40 ? '#F7C97E' : '#EBD38E'
      );

      // Nameplate backdrop
      const plateW = Math.max(node.nameText.width, node.subText.width) + 22;
      const plateH = compact ? 34 : 38;
      const plateY = compact ? 19 : 26;
      node.namePlate.clear();
      node.namePlate.fillStyle(p.uprising ? 0x5c1418 : 0x12284c, 0.9);
      node.namePlate.lineStyle(
        state.selectedProvinceId === p.id ? 2 : 1.2,
        state.selectedProvinceId === p.id ? 0xf6d878 : 0xd4af37,
        0.95
      );
      node.namePlate.fillRoundedRect(-plateW / 2, plateY, plateW, plateH, 7);
      node.namePlate.strokeRoundedRect(-plateW / 2, plateY, plateW, plateH, 7);

      // Loyalty circular gauge around seal
      const ringRadius = compact ? 25 : 32;
      const loyaltyColor =
        p.uprising || p.loyalty < 25
          ? 0xd93b3b
          : p.loyalty < 50
            ? 0xe8a838
            : 0x3eb489;

      node.ringGfx.clear();
      node.ringGfx.lineStyle(4, 0x0e1e38, 0.78);
      node.ringGfx.strokeCircle(0, 0, ringRadius);

      const startAngle = -Math.PI / 2;
      const endAngle = startAngle + (Math.PI * 2 * Math.max(4, p.loyalty)) / 100;
      node.ringGfx.lineStyle(4, loyaltyColor, 0.96);
      node.ringGfx.beginPath();
      node.ringGfx.arc(0, 0, ringRadius, startAngle, endAngle, false);
      node.ringGfx.strokePath();
    }
  }

  public stepSimulation(dtSeconds: number): void {
    this.elapsed += dtSeconds;
    const state = this.getState();

    // Draw trade routes and moving travelers
    this.routeGfx.clear();
    const overlandAlpha = Phaser.Math.Clamp(0.68 - state.atlanticShiftPct * 0.007, 0.16, 0.68);

    for (const tr of this.travelers) {
      const a = this.sealNodes.get(tr.fromId);
      const b = this.sealNodes.get(tr.toId);
      if (!a || !b) continue;

      const pA = state.provinces.find((p) => p.id === tr.fromId);
      const pB = state.provinces.find((p) => p.id === tr.toId);
      const boostedMaritime =
        tr.kind === 'maritime' && Boolean(pA?.portModernized || pB?.portModernized);

      const ax = a.container.x;
      const ay = a.container.y;
      const bx = b.container.x;
      const by = b.container.y;
      const mx = (ax + bx) * 0.5;
      const my = (ay + by) * 0.5 + tr.curveOffset;

      const lineColor = tr.kind === 'maritime' ? (boostedMaritime ? 0xf6d878 : 0x7bc2e8) : 0xd4a455;
      const lineAlpha =
        tr.kind === 'maritime' ? (boostedMaritime ? 0.72 : 0.34) : overlandAlpha;

      // Quadratic curve sampled into crisp segments
      const segments = 18;
      this.routeGfx.lineStyle(boostedMaritime ? 2.6 : 1.7, lineColor, lineAlpha);
      for (let s = 0; s < segments; s++) {
        if (tr.kind === 'overland' && s % 2 === 1) continue;
        const t0 = s / segments;
        const t1 = (s + 1) / segments;
        const x0 = (1 - t0) * (1 - t0) * ax + 2 * (1 - t0) * t0 * mx + t0 * t0 * bx;
        const y0 = (1 - t0) * (1 - t0) * ay + 2 * (1 - t0) * t0 * my + t0 * t0 * by;
        const x1 = (1 - t1) * (1 - t1) * ax + 2 * (1 - t1) * t1 * mx + t1 * t1 * bx;
        const y1 = (1 - t1) * (1 - t1) * ay + 2 * (1 - t1) * t1 * my + t1 * t1 * by;
        this.routeGfx.lineBetween(x0, y0, x1, y1);
      }

      // Advance moving caravan/galley dot
      if (!state.paused) {
        const speedMult = boostedMaritime ? 1.45 : 1.0;
        tr.t = (tr.t + tr.speed * speedMult * dtSeconds) % 1;
      }
      const t = tr.t;
      const tx = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * mx + t * t * bx;
      const ty = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * my + t * t * by;
      this.routeGfx.fillStyle(boostedMaritime ? 0xfff0b3 : lineColor, Math.min(1, lineAlpha + 0.28));
      this.routeGfx.fillCircle(tx, ty, boostedMaritime ? 4.2 : 3.0);
    }

    // Animate selection / alert halos on province seals
    const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 4.5);
    const compact = this.scale.width < 820 || this.scale.height < 500;
    const baseR = compact ? 30 : 38;

    for (const p of state.provinces) {
      const node = this.sealNodes.get(p.id);
      if (!node) continue;
      node.halo.clear();

      if (state.selectedProvinceId === p.id) {
        node.halo.fillStyle(0xd4af37, 0.22 + pulse * 0.14);
        node.halo.fillCircle(0, 0, baseR + 7 + pulse * 4);
        node.halo.lineStyle(2.5, 0xf8df82, 0.9);
        node.halo.strokeCircle(0, 0, baseR + 5 + pulse * 3);
      } else if (p.uprising) {
        node.halo.fillStyle(0xc82828, 0.22 + pulse * 0.22);
        node.halo.fillCircle(0, 0, baseR + 6 + pulse * 6);
        node.halo.lineStyle(2.2, 0xff6b6b, 0.85);
        node.halo.strokeCircle(0, 0, baseR + 4 + pulse * 5);
      } else if (p.foreignMeddling) {
        node.halo.lineStyle(2, 0x9b72f2, 0.55 + pulse * 0.35);
        node.halo.strokeCircle(0, 0, baseR + 3 + pulse * 4);
      }
    }

    // Update ripple FX
    this.fxGfx.clear();
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.radius += dtSeconds * 165;
      r.alpha = Math.max(0, 1 - r.radius / r.maxRadius);
      if (r.alpha <= 0.02) {
        this.ripples.splice(i, 1);
      } else {
        this.fxGfx.lineStyle(3.2, r.color, r.alpha);
        this.fxGfx.strokeCircle(r.x, r.y, r.radius);
      }
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }
}
