import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { HOTSPOTS } from '../data/crises';
import { DefconLevel, HotspotId } from '../types';

export interface TelemetryVisualState {
  activeHotspot: HotspotId;
  secondaryHotspot?: HotspotId;
  defcon: DefconLevel;
  science: number;
  alarmActive: boolean;
}

interface HotspotNode {
  id: HotspotId;
  container: Phaser.GameObjects.Container;
  coreDot: Phaser.GameObjects.Arc;
  pulseRing: Phaser.GameObjects.Arc;
  label: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
}

export class TelemetryMapScene extends Phaser.Scene {
  private bus!: EventEmitter;
  private mapImage!: Phaser.GameObjects.Image;
  private orbitGraphics!: Phaser.GameObjects.Graphics;
  private arcGraphics!: Phaser.GameObjects.Graphics;
  private reticleGraphics!: Phaser.GameObjects.Graphics;
  private satelliteSprite!: Phaser.GameObjects.Image;
  private capsuleSprite!: Phaser.GameObjects.Image;
  private hotspots = new Map<HotspotId, HotspotNode>();

  private mapRect = { x: 0, y: 0, width: 1280, height: 640 };
  private elapsed = 0;
  private pulsePhase = 0;
  private visualState: TelemetryVisualState = {
    activeHotspot: 'berlin',
    secondaryHotspot: 'moscow',
    defcon: 4,
    science: 10,
    alarmActive: false,
  };

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private syncHandler?: (next: TelemetryVisualState) => void;
  private pingHandler?: (hotspotId: HotspotId, color: number) => void;
  private activePings: Array<{ id: HotspotId; age: number; color: number }> = [];

  constructor() {
    super({ key: 'TelemetryMapScene' });
  }

  public init(data?: { bus?: EventEmitter; initialState?: TelemetryVisualState }): void {
    if (data?.bus) {
      this.bus = data.bus;
    }
    if (data?.initialState) {
      this.visualState = { ...data.initialState };
    }
    this.elapsed = 0;
    this.pulsePhase = 0;
    this.activePings = [];
    this.hotspots.clear();
  }

  public preload(): void {
    this.load.image('world_map', 'assets/backgrounds/world_telemetry_map.png');
    this.load.image('satellite_blip', 'assets/sprites/satellite_blip.png');
    this.load.image('orbital_capsule', 'assets/sprites/orbital_capsule.png');
  }

  public create(): void {
    this.cameras.main.setBackgroundColor('#0b1117');

    // Background world telemetry map
    this.mapImage = this.add.image(0, 0, 'world_map').setOrigin(0.5, 0.5).setDepth(1);

    // Dynamic vector layers
    this.orbitGraphics = this.add.graphics().setDepth(3);
    this.arcGraphics = this.add.graphics().setDepth(4);
    this.reticleGraphics = this.add.graphics().setDepth(6);

    // Moving orbital spacecraft sprites
    this.satelliteSprite = this.add
      .image(0, 0, 'satellite_blip')
      .setDepth(5)
      .setScale(0.14);

    this.capsuleSprite = this.add
      .image(0, 0, 'orbital_capsule')
      .setDepth(5)
      .setScale(0.15);

    // Build interactive hotspot nodes
    (Object.keys(HOTSPOTS) as HotspotId[]).forEach((id) => {
      const def = HOTSPOTS[id];
      const container = this.add.container(0, 0).setDepth(7);

      const pulseRing = this.add.circle(0, 0, 14, 0x38bdf8, 0.14).setStrokeStyle(1.5, 0x38bdf8, 0.75);
      const coreDot = this.add.circle(0, 0, 5, 0x38bdf8, 1).setStrokeStyle(1.5, 0xffffff, 0.9);
      const label = this.add
        .text(10, -14, def.name, {
          fontFamily: '"SpaceMono", monospace',
          fontSize: '11px',
          color: '#cbd5e1',
          backgroundColor: 'rgba(11, 17, 23, 0.78)',
          padding: { x: 4, y: 2 },
        })
        .setOrigin(0, 0.5);

      const hitZone = this.add
        .zone(0, 0, 44, 44)
        .setInteractive({ useHandCursor: true });

      hitZone.on('pointerdown', () => {
        this.activePings.push({ id, age: 0, color: 0x38bdf8 });
        this.bus?.emit('hotspot-selected', id);
      });

      container.add([pulseRing, coreDot, label, hitZone]);
      this.hotspots.set(id, { id, container, coreDot, pulseRing, label, hitZone });
    });

    // Layout once immediately and subscribe to Phaser resize
    this.layoutBoard(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutBoard(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    // Subscribe to game bus updates
    this.syncHandler = (next: TelemetryVisualState) => {
      this.visualState = { ...next };
      this.updateHotspotStyles();
    };
    this.pingHandler = (hotspotId: HotspotId, color: number) => {
      this.activePings.push({ id: hotspotId, age: 0, color });
    };
    this.bus?.on('telemetry-sync', this.syncHandler);
    this.bus?.on('telemetry-ping', this.pingHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      if (this.syncHandler) {
        this.bus?.off('telemetry-sync', this.syncHandler);
      }
      if (this.pingHandler) {
        this.bus?.off('telemetry-ping', this.pingHandler);
      }
    });

    this.updateHotspotStyles();
    this.bus?.emit('scene-ready');
  }

  public advanceSim(seconds: number): void {
    this.stepVisuals(seconds);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.stepVisuals(dt);
  }

  private stepVisuals(dt: number): void {
    this.elapsed += dt;
    this.pulsePhase = (this.pulsePhase + dt * 1.6) % (Math.PI * 2);

    // Update pings
    for (let i = this.activePings.length - 1; i >= 0; i--) {
      this.activePings[i].age += dt;
      if (this.activePings[i].age > 1.4) {
        this.activePings.splice(i, 1);
      }
    }

    this.drawOrbitsAndSpacecraft();
    this.drawTacticalArcsAndReticle();
    this.animateHotspots();
  }

  private layoutBoard(width: number, height: number): void {
    if (!this.mapImage) return;
    const safeW = Math.max(width, 320);
    const safeH = Math.max(height, 240);

    // Frame the 2:1 world map so it fills the upper/full viewport cleanly while keeping hotspots visible
    const mapAspect = 2048 / 1024;
    const viewAspect = safeW / safeH;

    let drawW: number;
    let drawH: number;
    if (viewAspect > mapAspect) {
      drawW = safeW;
      drawH = safeW / mapAspect;
    } else {
      drawH = safeH;
      drawW = safeH * mapAspect;
    }

    // Slight upward offset on desktop so the lower crisis dock does not hide key northern-hemisphere hotspots
    const centerY = safeH * 0.48;
    const centerX = safeW * 0.5;

    this.mapImage.setPosition(centerX, centerY);
    this.mapImage.setDisplaySize(drawW, drawH);

    this.mapRect = {
      x: centerX - drawW * 0.5,
      y: centerY - drawH * 0.5,
      width: drawW,
      height: drawH,
    };

    const compact = safeW < 900 || safeH < 480;
    const spriteScale = compact ? 0.1 : 0.14;
    this.satelliteSprite?.setScale(spriteScale);
    this.capsuleSprite?.setScale(spriteScale * 1.08);

    this.hotspots.forEach((node, id) => {
      const pos = this.uvToScreen(HOTSPOTS[id].u, HOTSPOTS[id].v);
      node.container.setPosition(pos.x, pos.y);
      node.label.setFontSize(compact ? '10px' : '11px');
      // Place western hemisphere labels neatly to the left if close to another marker
      if (id === 'cuba') {
        node.label.setOrigin(0, 0).setPosition(10, 6);
      } else if (id === 'geneva') {
        node.label.setOrigin(1, 0).setPosition(-10, 8);
      } else {
        node.label.setOrigin(0, 0.5).setPosition(10, -12);
      }
    });
  }

  private uvToScreen(u: number, v: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + u * this.mapRect.width,
      y: this.mapRect.y + v * this.mapRect.height,
    };
  }

  private updateHotspotStyles(): void {
    this.hotspots.forEach((node, id) => {
      const isPrimary = id === this.visualState.activeHotspot;
      const isSecondary = id === this.visualState.secondaryHotspot;
      const accent = this.visualState.alarmActive
        ? 0xef4444
        : isPrimary
          ? 0xf59e0b
          : isSecondary
            ? 0x10b981
            : 0x38bdf8;

      node.coreDot.setFillStyle(accent, 1);
      node.pulseRing.setFillStyle(accent, isPrimary ? 0.22 : 0.1);
      node.pulseRing.setStrokeStyle(isPrimary ? 2 : 1.2, accent, isPrimary ? 0.9 : 0.55);
      node.label.setColor(isPrimary ? '#fef08a' : isSecondary ? '#a7f3d0' : '#94a3b8');
    });
  }

  private animateHotspots(): void {
    const pulse = 0.5 + 0.5 * Math.sin(this.pulsePhase);
    this.hotspots.forEach((node, id) => {
      const isPrimary = id === this.visualState.activeHotspot;
      const scale = isPrimary ? 1.05 + pulse * 0.45 : 0.85 + pulse * 0.18;
      node.pulseRing.setScale(scale);
      node.pulseRing.setAlpha(isPrimary ? 0.9 - pulse * 0.45 : 0.5 - pulse * 0.2);
    });
  }

  private drawOrbitsAndSpacecraft(): void {
    this.orbitGraphics.clear();

    // Primary Sputnik / Amber orbital ground track
    const t1 = (this.elapsed * 0.045) % 1;
    const satPos = this.drawSinusoidalOrbit(0.37, 0.17, 0.18, 0xf59e0b, 0.42, t1);
    this.satelliteSprite.setPosition(satPos.x, satPos.y);
    this.satelliteSprite.setRotation(this.elapsed * 0.5);

    // Secondary Apollo / Cyan orbital ground track (brighter as science rises)
    const t2 = (this.elapsed * 0.036 + 0.52) % 1;
    const cyanAlpha = 0.28 + (this.visualState.science / 100) * 0.42;
    const capPos = this.drawSinusoidalOrbit(0.41, 0.14, 0.65, 0x38bdf8, cyanAlpha, t2);
    this.capsuleSprite.setPosition(capPos.x, capPos.y);
    this.capsuleSprite.setRotation(capPos.angle + Math.PI / 2);
    this.capsuleSprite.setAlpha(0.65 + (this.visualState.science / 100) * 0.35);
  }

  private drawSinusoidalOrbit(
    centerV: number,
    ampV: number,
    phaseOffset: number,
    color: number,
    alpha: number,
    craftT: number
  ): { x: number; y: number; angle: number } {
    const steps = 64;
    this.orbitGraphics.lineStyle(1.4, color, alpha);

    for (let i = 0; i < steps; i += 2) {
      const u0 = i / steps;
      const u1 = (i + 1) / steps;
      const v0 = centerV + Math.sin((u0 + phaseOffset) * Math.PI * 2) * ampV;
      const v1 = centerV + Math.sin((u1 + phaseOffset) * Math.PI * 2) * ampV;
      const p0 = this.uvToScreen(u0, v0);
      const p1 = this.uvToScreen(u1, v1);
      this.orbitGraphics.lineBetween(p0.x, p0.y, p1.x, p1.y);
    }

    const vNow = centerV + Math.sin((craftT + phaseOffset) * Math.PI * 2) * ampV;
    const vNext = centerV + Math.sin((craftT + 0.01 + phaseOffset) * Math.PI * 2) * ampV;
    const pNow = this.uvToScreen(craftT, vNow);
    const pNext = this.uvToScreen(craftT + 0.01, vNext);
    return {
      x: pNow.x,
      y: pNow.y,
      angle: Math.atan2(pNext.y - pNow.y, pNext.x - pNow.x),
    };
  }

  private drawTacticalArcsAndReticle(): void {
    this.arcGraphics.clear();
    this.reticleGraphics.clear();

    const primaryDef = HOTSPOTS[this.visualState.activeHotspot];
    const p1 = this.uvToScreen(primaryDef.u, primaryDef.v);

    // Draw curved telemetry link to secondary hotspot if present
    if (this.visualState.secondaryHotspot) {
      const secDef = HOTSPOTS[this.visualState.secondaryHotspot];
      const p2 = this.uvToScreen(secDef.u, secDef.v);
      const midX = (p1.x + p2.x) * 0.5;
      const midY = Math.min(p1.y, p2.y) - Math.max(36, Math.abs(p2.x - p1.x) * 0.18);

      const arcColor = this.visualState.alarmActive
        ? 0xef4444
        : this.visualState.defcon <= 2
          ? 0xf97316
          : 0x10b981;

      const curve = new Phaser.Curves.QuadraticBezier(
        new Phaser.Math.Vector2(p1.x, p1.y),
        new Phaser.Math.Vector2(midX, midY),
        new Phaser.Math.Vector2(p2.x, p2.y)
      );

      this.arcGraphics.lineStyle(2, arcColor, 0.55);
      curve.draw(this.arcGraphics, 28);

      // Animated signal pulse traveling along the link arc
      const sigT = (this.elapsed * 0.45) % 1;
      const sigPt = curve.getPoint(sigT);
      this.arcGraphics.fillStyle(arcColor, 0.95);
      this.arcGraphics.fillCircle(sigPt.x, sigPt.y, 3.5);
    }

    // Active targeting reticle around the primary crisis hotspot
    const reticleColor = this.visualState.alarmActive
      ? 0xef4444
      : this.visualState.defcon <= 2
        ? 0xf97316
        : 0xf59e0b;
    const radius = 24 + Math.sin(this.elapsed * 3.2) * 3;
    const rot = this.elapsed * 0.65;

    this.reticleGraphics.lineStyle(1.8, reticleColor, 0.85);
    for (let k = 0; k < 4; k++) {
      const a0 = rot + (k * Math.PI) / 2 - 0.28;
      const a1 = rot + (k * Math.PI) / 2 + 0.28;
      this.reticleGraphics.beginPath();
      this.reticleGraphics.arc(p1.x, p1.y, radius, a0, a1);
      this.reticleGraphics.strokePath();
    }

    // Subtle radar sweep beam around primary hotspot
    const sweepAngle = this.elapsed * 1.4;
    const sweepLen = 58;
    this.reticleGraphics.lineStyle(1.4, reticleColor, 0.42);
    this.reticleGraphics.lineBetween(
      p1.x,
      p1.y,
      p1.x + Math.cos(sweepAngle) * sweepLen,
      p1.y + Math.sin(sweepAngle) * sweepLen
    );

    // Expanding telemetry ping rings
    for (const ping of this.activePings) {
      const def = HOTSPOTS[ping.id];
      const pos = this.uvToScreen(def.u, def.v);
      const t = ping.age / 1.4;
      const r = 10 + t * 64;
      this.reticleGraphics.lineStyle(2, ping.color, Math.max(0, 1 - t));
      this.reticleGraphics.strokeCircle(pos.x, pos.y, r);
    }
  }
}
