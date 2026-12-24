import Phaser from 'phaser';
import { CITIES, ROUTES } from '../data/world';
import { CityId, RouteDef } from '../types';
import { SilkRoadSimulation } from '../systems/simulation';

interface CityNodeVisual {
  id: CityId;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  labelBg: Phaser.GameObjects.Graphics;
  label: Phaser.GameObjects.Text;
  boomStar: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private sim!: SilkRoadSimulation;
  private onCityClick!: (cityId: CityId) => void;

  private mapImage!: Phaser.GameObjects.Image;
  private trailGraphics!: Phaser.GameObjects.Graphics;
  private activeTrailGraphics!: Phaser.GameObjects.Graphics;
  private cityNodes: Map<CityId, CityNodeVisual> = new Map();
  private caravanSprite!: Phaser.GameObjects.Sprite;
  private dustEmitter?: Phaser.GameObjects.Particles.ParticleEmitter;

  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private pulseTime = 0;
  private hasWalkAnim = false;
  private hasIdleAnim = false;
  private lastCaravanAnim: 'idle' | 'walk' | '' = '';

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindDependencies(sim: SilkRoadSimulation, onCityClick: (cityId: CityId) => void): void {
    this.sim = sim;
    this.onCityClick = onCityClick;
  }

  public preload(): void {
    this.load.image('silk_road_map', 'assets/backgrounds/silk_road_map.png');
    this.load.image('oasis_city', 'assets/sprites/oasis_city.png');
    this.load.image('imperial_city', 'assets/sprites/imperial_city.png');
    this.load.image('caravan_fallback', 'assets/sprites/caravan_idle.png');

    // Load animated caravan frame packs if present
    this.load.pack('caravan_walk_pack', 'assets/caravan_walk/pack.json');
    this.load.pack('caravan_idle_pack', 'assets/caravan_idle/pack.json');
  }

  public create(): void {
    this.cityNodes.clear();
    this.lastCaravanAnim = '';

    // Create a tiny soft dust texture for desert travel particles
    if (!this.textures.exists('sand_mote')) {
      const g = this.add.graphics();
      g.fillStyle(0xf2d399, 0.85);
      g.fillCircle(6, 6, 5);
      g.generateTexture('sand_mote', 12, 12);
      g.destroy();
    }

    this.mapImage = this.add.image(0, 0, 'silk_road_map').setOrigin(0, 0);
    this.trailGraphics = this.add.graphics();
    this.activeTrailGraphics = this.add.graphics();

    // Create city nodes
    (Object.keys(CITIES) as CityId[]).forEach((cityId) => {
      const def = CITIES[cityId];
      const container = this.add.container(0, 0);
      const ring = this.add.graphics();
      const sprite = this.add.image(0, 0, def.spriteKey).setOrigin(0.5, 0.5);
      sprite.setScale(0.32);

      const labelBg = this.add.graphics();
      const label = this.add
        .text(0, 42, def.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#2c1808',
        })
        .setOrigin(0.5, 0.5);

      const boomStar = this.add
        .text(28, -28, '★ 2×', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#4a2600',
          backgroundColor: '#f7c948',
          padding: { x: 4, y: 2 },
        })
        .setOrigin(0.5, 0.5)
        .setVisible(false);

      container.add([ring, sprite, labelBg, label, boomStar]);
      container.setDepth(5);

      sprite.setInteractive({ useHandCursor: true });
      sprite.on('pointerdown', () => {
        if (this.onCityClick) this.onCityClick(cityId);
      });
      sprite.on('pointerover', () => {
        this.tweens.add({ targets: sprite, scale: 0.36, duration: 130, ease: 'Sine.easeOut' });
      });
      sprite.on('pointerout', () => {
        this.tweens.add({ targets: sprite, scale: 0.32, duration: 130, ease: 'Sine.easeOut' });
      });

      this.cityNodes.set(cityId, { id: cityId, container, sprite, ring, labelBg, label, boomStar });
    });

    // Dust particle emitter behind caravan
    this.dustEmitter = this.add.particles(0, 0, 'sand_mote', {
      speed: { min: 6, max: 22 },
      scale: { start: 0.7, end: 0 },
      alpha: { start: 0.55, end: 0 },
      lifespan: 700,
      frequency: 110,
      emitting: false,
    });
    this.dustEmitter.setDepth(8);

    // Check if animated caravan packs loaded
    this.hasWalkAnim = this.anims.exists('caravan_walk') && this.textures.exists('caravan_walk__f000');
    this.hasIdleAnim = this.anims.exists('caravan_idle') && this.textures.exists('caravan_idle__f000');

    const initTex = this.hasIdleAnim
      ? 'caravan_idle__f000'
      : this.hasWalkAnim
        ? 'caravan_walk__f000'
        : 'caravan_fallback';

    this.caravanSprite = this.add.sprite(0, 0, initTex).setDepth(10);
    this.applyCaravanAnimation('idle');

    // Sync layout initially and on resize
    this.layoutAll(this.scale.width, this.scale.height);
    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutAll(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);

    const onStateChanged = () => {
      this.refreshCityVisuals();
      this.drawTrails();
    };
    this.sim.on('state-changed', onStateChanged);

    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      this.sim.off('state-changed', onStateChanged);
    });

    this.refreshCityVisuals();
    this.drawTrails();
  }

  private applyCaravanAnimation(mode: 'idle' | 'walk'): void {
    if (this.lastCaravanAnim === mode) return;
    this.lastCaravanAnim = mode;

    if (mode === 'walk' && this.hasWalkAnim) {
      const meta = this.cache.json.get('caravan_walk__anims');
      const origin = meta?.origin ?? [0.5, 0.88];
      this.caravanSprite.setOrigin(origin[0], origin[1]);
      this.caravanSprite.setScale(1);
      this.caravanSprite.play('caravan_walk');
    } else if (mode === 'idle' && this.hasIdleAnim) {
      const meta = this.cache.json.get('caravan_idle__anims');
      const origin = meta?.origin ?? [0.5, 0.88];
      this.caravanSprite.setOrigin(origin[0], origin[1]);
      this.caravanSprite.setScale(1);
      this.caravanSprite.play('caravan_idle');
    } else {
      this.caravanSprite.setOrigin(0.5, 0.88);
      this.caravanSprite.setScale(1);
    }
  }

  private normToWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + nx * this.mapRect.w,
      y: this.mapRect.y + ny * this.mapRect.h,
    };
  }

  private layoutAll(viewW: number, viewH: number): void {
    // Cover-fit map while keeping central Silk Road corridor cleanly visible
    const mapAspect = 2048 / 1024;
    const viewAspect = viewW / Math.max(1, viewH);

    let w = viewW;
    let h = viewH;
    if (viewAspect > mapAspect) {
      w = viewW;
      h = viewW / mapAspect;
    } else {
      h = viewH;
      w = viewH * mapAspect;
    }

    // Clamp so all city nodes [0.14..0.87] stay inside safe viewport margins
    const minVisibleSpan = Math.min(viewW / 0.84, (viewH - 130) / 0.62);
    if (w < minVisibleSpan && viewAspect < mapAspect) {
      // Keep aspect fit when narrow
      w = viewW;
      h = viewW / mapAspect;
      if (h < viewH) {
        h = viewH;
        w = viewH * mapAspect;
      }
    }

    const x = (viewW - w) * 0.5;
    const y = (viewH - h) * 0.5;
    this.mapRect = { x, y, w, h };

    this.mapImage.setPosition(x, y).setDisplaySize(w, h);

    // Reposition city nodes
    const cityScale = Phaser.Math.Clamp(Math.min(viewW, viewH) / 1850, 0.24, 0.36);
    this.cityNodes.forEach((node) => {
      const def = CITIES[node.id];
      const pos = this.normToWorld(def.xNorm, def.yNorm);
      node.container.setPosition(pos.x, pos.y);
      node.sprite.setScale(cityScale);
      node.label.setY(Math.round(cityScale * 135) + 8);
      this.drawCityLabelPlate(node);
    });

    this.drawTrails();
    this.updateCaravanPosition();
  }

  private drawCityLabelPlate(node: CityNodeVisual): void {
    const padX = 9;
    const padY = 4;
    const w = node.label.width + padX * 2;
    const h = node.label.height + padY * 2;
    const y = node.label.y;
    node.labelBg.clear();
    node.labelBg.fillStyle(0xf8ecd3, 0.92);
    node.labelBg.lineStyle(1.5, 0x7d511c, 0.95);
    node.labelBg.fillRoundedRect(-w / 2, y - h / 2, w, h, 6);
    node.labelBg.strokeRoundedRect(-w / 2, y - h / 2, w, h, 6);
  }

  private refreshCityVisuals(): void {
    const s = this.sim.stats;
    const outgoingTargets = new Set(this.sim.getOutgoingRoutes().map((r) => r.to));

    this.cityNodes.forEach((node) => {
      const isCurrent = node.id === s.currentCity;
      const isReachable = outgoingTargets.has(node.id) && !s.traveling;
      const isVisited = s.visitedCities.includes(node.id);

      node.ring.clear();
      if (isCurrent) {
        node.ring.lineStyle(4, 0x1d8a8c, 0.95);
        node.ring.strokeCircle(0, 0, 44);
      } else if (isReachable) {
        node.ring.lineStyle(3, 0xe9b949, 0.95);
        node.ring.strokeCircle(0, 0, 40);
      } else if (isVisited) {
        node.ring.lineStyle(2, 0x6b4b29, 0.55);
        node.ring.strokeCircle(0, 0, 36);
      }

      const hasBoom = Boolean(s.marketBooms[node.id]) && (isCurrent || isReachable);
      node.boomStar.setVisible(hasBoom);
    });
  }

  private getRouteCurve(route: RouteDef): Phaser.Curves.Spline {
    const start = CITIES[route.from];
    const end = CITIES[route.to];
    const pts: Phaser.Math.Vector2[] = [];
    const p0 = this.normToWorld(start.xNorm, start.yNorm);
    pts.push(new Phaser.Math.Vector2(p0.x, p0.y));
    for (const [wx, wy] of route.waypoints) {
      const wp = this.normToWorld(wx, wy);
      pts.push(new Phaser.Math.Vector2(wp.x, wp.y));
    }
    const pEnd = this.normToWorld(end.xNorm, end.yNorm);
    pts.push(new Phaser.Math.Vector2(pEnd.x, pEnd.y));
    return new Phaser.Curves.Spline(pts);
  }

  private drawTrails(): void {
    this.trailGraphics.clear();
    const s = this.sim.stats;
    const outgoingIds = new Set(this.sim.getOutgoingRoutes().map((r) => r.id));

    for (const route of ROUTES) {
      const curve = this.getRouteCurve(route);
      const isOutgoing = outgoingIds.has(route.id) && !s.traveling;
      const isActive = s.activeRoute?.id === route.id;

      const samples = 26;
      const points = curve.getPoints(samples);

      // Subtle parchment ink shadow underneath
      this.trailGraphics.lineStyle(isActive || isOutgoing ? 6 : 4, 0x3b230f, isActive ? 0.55 : 0.32);
      this.trailGraphics.beginPath();
      this.trailGraphics.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        this.trailGraphics.lineTo(points[i].x, points[i].y);
      }
      this.trailGraphics.strokePath();

      // Dashed caravan track dots
      for (let i = 0; i < points.length - 1; i += 2) {
        const a = points[i];
        const b = points[Math.min(i + 1, points.length - 1)];
        const color = isActive ? 0x22c4c0 : isOutgoing ? 0xf5c851 : 0x7c5326;
        const alpha = isActive || isOutgoing ? 0.95 : 0.72;
        this.trailGraphics.lineStyle(isActive || isOutgoing ? 3.5 : 2.5, color, alpha);
        this.trailGraphics.beginPath();
        this.trailGraphics.moveTo(a.x, a.y);
        this.trailGraphics.lineTo(b.x, b.y);
        this.trailGraphics.strokePath();
      }
    }
  }

  private updateCaravanPosition(): void {
    const s = this.sim.stats;
    if (s.traveling && s.activeRoute) {
      const curve = this.getRouteCurve(s.activeRoute);
      const t = Phaser.Math.Clamp(s.travelProgress, 0, 1);
      const pos = curve.getPoint(t);
      const nextPos = curve.getPoint(Math.min(1, t + 0.02));
      this.caravanSprite.setPosition(pos.x, pos.y - 6);
      // Reference sprite faces right; flipX = true when traveling westward (left)
      if (Math.abs(nextPos.x - pos.x) > 0.1) {
        this.caravanSprite.setFlipX(nextPos.x < pos.x);
      }
      this.applyCaravanAnimation('walk');
      if (this.dustEmitter) {
        this.dustEmitter.setPosition(pos.x + (this.caravanSprite.flipX ? 20 : -20), pos.y + 4);
        if (!this.dustEmitter.emitting) this.dustEmitter.start();
      }
    } else {
      const city = CITIES[s.currentCity];
      const pos = this.normToWorld(city.xNorm, city.yNorm);
      this.caravanSprite.setPosition(pos.x - 16, pos.y + 4);
      this.caravanSprite.setFlipX(true); // Facing west toward Antioch
      this.applyCaravanAnimation('idle');
      if (this.dustEmitter && this.dustEmitter.emitting) {
        this.dustEmitter.stop();
      }
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.pulseTime += dt;

    this.sim.update(dt);
    this.updateCaravanPosition();

    // Subtle animated pulsing dots on outgoing reachable routes
    this.activeTrailGraphics.clear();
    if (this.sim.screen === 'playing' && !this.sim.stats.traveling) {
      const outgoing = this.sim.getOutgoingRoutes();
      const phase = (this.pulseTime * 0.35) % 1;
      for (const route of outgoing) {
        const curve = this.getRouteCurve(route);
        const pt = curve.getPoint(phase);
        this.activeTrailGraphics.fillStyle(0x22d1cc, 0.9);
        this.activeTrailGraphics.fillCircle(pt.x, pt.y, 4.5);
      }
    }
  }
}
