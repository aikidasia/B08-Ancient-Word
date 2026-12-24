import Phaser from 'phaser';
import { CARGOES, REGION_ORDER, REGIONS } from './data';
import { Simulation } from './simulation';
import { AudioController } from './audio';
import { ActiveVoyage, CargoId, RegionId } from './types';

interface RegionPinVisual {
  id: RegionId;
  container: Phaser.GameObjects.Container;
  outerRing: Phaser.GameObjects.Arc;
  pulseRing: Phaser.GameObjects.Arc;
  innerPlate: Phaser.GameObjects.Arc;
  popText: Phaser.GameObjects.Text;
  namePlate: Phaser.GameObjects.Rectangle;
  nameText: Phaser.GameObjects.Text;
  ecoBarBg: Phaser.GameObjects.Rectangle;
  ecoBarFill: Phaser.GameObjects.Rectangle;
  speciesGroup: Phaser.GameObjects.Container;
  lastSpeciesKey: string;
}

interface VoyageVisual {
  id: string;
  container: Phaser.GameObjects.Container;
  ship: Phaser.GameObjects.Image;
  badge: Phaser.GameObjects.Image;
  hazardRing?: Phaser.GameObjects.Arc;
}

export class MapScene extends Phaser.Scene {
  private sim!: Simulation;
  private audio!: AudioController;
  private onRegionClickCb!: (id: RegionId) => void;

  private mapImage!: Phaser.GameObjects.Image;
  private laneGraphics!: Phaser.GameObjects.Graphics;
  private previewGraphics!: Phaser.GameObjects.Graphics;
  private pinVisuals = new Map<RegionId, RegionPinVisual>();
  private voyageVisuals = new Map<string, VoyageVisual>();

  // Map transform rect in viewport coordinates
  private mapX = 0;
  private mapY = 0;
  private mapW = 1280;
  private mapH = 720;
  private mapScale = 1;

  private pointerWorld = { x: 0, y: 0 };
  private hoveredRegion: RegionId | null = null;
  private animTime = 0;

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private arrivalHandler?: (v: ActiveVoyage, triggeredPathogen: boolean) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSystems(
    sim: Simulation,
    audio: AudioController,
    onRegionClick: (id: RegionId) => void
  ): void {
    this.sim = sim;
    this.audio = audio;
    this.onRegionClickCb = onRegionClick;
  }

  public preload(): void {
    this.load.image('atlas_map', 'assets/backgrounds/atlas_map.png');
    this.load.image('trade_ship', 'assets/sprites/trade_ship.png');
    for (const cargo of Object.values(CARGOES)) {
      this.load.image(cargo.textureKey, cargo.imagePath);
    }
  }

  public create(): void {
    this.pinVisuals.clear();
    this.voyageVisuals.clear();
    this.hoveredRegion = null;
    this.animTime = 0;

    // 1. Background antique atlas map
    this.mapImage = this.add.image(0, 0, 'atlas_map').setOrigin(0, 0).setDepth(0);

    // 2. Shipping lane graphics layer
    this.laneGraphics = this.add.graphics().setDepth(5);
    this.previewGraphics = this.add.graphics().setDepth(6);

    // 3. Create interactive region pins
    for (const id of REGION_ORDER) {
      this.createRegionPin(id);
    }

    // 4. Pointer tracking for route preview line
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      this.pointerWorld.x = p.x;
      this.pointerWorld.y = p.y;
    });

    // 5. Listen to arrivals for arrival particle burst & floating callout
    this.arrivalHandler = (v: ActiveVoyage, triggeredPathogen: boolean) => {
      this.spawnArrivalFeedback(v, triggeredPathogen);
    };
    this.sim.on('voyage_arrived', this.arrivalHandler);

    // 6. Responsive layout
    this.layoutMap(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutMap(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      if (this.arrivalHandler) this.sim.off('voyage_arrived', this.arrivalHandler);
    });
  }

  private createRegionPin(id: RegionId): void {
    const cfg = REGIONS[id];
    const container = this.add.container(0, 0).setDepth(15);

    const pulseRing = this.add.circle(0, 0, 28, cfg.colorHex, 0.16);
    pulseRing.setStrokeStyle(2, cfg.colorHex, 0.55);

    const outerRing = this.add.circle(0, 0, 22, 0xf8f1e1, 0.96);
    outerRing.setStrokeStyle(3, cfg.colorHex, 1);

    const innerPlate = this.add.circle(0, 0, 17, 0xfffaf0, 1);
    innerPlate.setStrokeStyle(1, 0xa97c38, 0.7);

    const popText = this.add
      .text(0, -1, `${cfg.initialPopulationM.toFixed(0)}M`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#2c2117'
      })
      .setOrigin(0.5, 0.5);

    // Nameplate below pin
    const nameText = this.add
      .text(0, 31, cfg.shortName, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#2c2117'
      })
      .setOrigin(0.5, 0.5);

    const padW = Math.max(82, nameText.width + 14);
    const namePlate = this.add
      .rectangle(0, 31, padW, 20, 0xf7efde, 0.93)
      .setStrokeStyle(1.2, 0x9a805d, 0.9);

    // Mini ecological health bar tucked right beneath nameplate
    const ecoBarBg = this.add.rectangle(0, 44, 56, 5, 0x3d2e1e, 0.25);
    const ecoBarFill = this.add.rectangle(-28, 44, 56, 5, 0x4a6b4e, 0.95).setOrigin(0, 0.5);

    const speciesGroup = this.add.container(0, 0);

    container.add([
      pulseRing,
      outerRing,
      innerPlate,
      popText,
      namePlate,
      nameText,
      ecoBarBg,
      ecoBarFill,
      speciesGroup
    ]);

    // Generous 68px diameter hit area for effortless desktop & touch tapping
    const hitCircle = new Phaser.Geom.Circle(0, 4, 34);
    container.setInteractive(hitCircle, Phaser.Geom.Circle.Contains);
    container.input!.cursor = 'pointer';

    container.on('pointerover', () => {
      this.hoveredRegion = id;
      this.tweens.add({
        targets: container,
        scale: 1.09,
        duration: 130,
        ease: 'Quad.easeOut'
      });
    });

    container.on('pointerout', () => {
      if (this.hoveredRegion === id) this.hoveredRegion = null;
      this.tweens.add({
        targets: container,
        scale: 1.0,
        duration: 130,
        ease: 'Quad.easeOut'
      });
    });

    container.on('pointerdown', () => {
      this.audio.unlockAndStartBgm();
      this.onRegionClickCb(id);
    });

    this.pinVisuals.set(id, {
      id,
      container,
      outerRing,
      pulseRing,
      innerPlate,
      popText,
      namePlate,
      nameText,
      ecoBarBg,
      ecoBarFill,
      speciesGroup,
      lastSpeciesKey: ''
    });
  }

  private uvToScreen(u: number, v: number): { x: number; y: number } {
    return {
      x: this.mapX + u * this.mapW,
      y: this.mapY + v * this.mapH
    };
  }

  private layoutMap(viewW: number, viewH: number): void {
    const texW = 2048;
    const texH = 1024;
    // Cover-with-gentle-fit so the entire Atlantic + Asia map stays visible without black bars
    const scaleX = viewW / texW;
    const scaleY = viewH / texH;
    // Use cover on wide screens, slightly zoomed-in contain on narrow screens so all 6 pins stay inside safe margins
    const minScale = Math.min(scaleX, scaleY);
    const maxScale = Math.max(scaleX, scaleY);
    this.mapScale = Math.min(maxScale, minScale * 1.12);
    this.mapW = texW * this.mapScale;
    this.mapH = texH * this.mapScale;
    this.mapX = (viewW - this.mapW) * 0.5;
    this.mapY = (viewH - this.mapH) * 0.5;

    this.mapImage.setPosition(this.mapX, this.mapY).setDisplaySize(this.mapW, this.mapH);

    // Reposition all region pins cleanly inside the viewport
    const compact = viewH < 460 || viewW < 760;
    for (const id of REGION_ORDER) {
      const pin = this.pinVisuals.get(id);
      if (!pin) continue;
      const pos = this.uvToScreen(REGIONS[id].pin.u, REGIONS[id].pin.v);
      const padX = compact ? 52 : 68;
      const padTop = compact ? 58 : 78;
      const padBot = compact ? 136 : 134;
      const cx = Phaser.Math.Clamp(pos.x, padX, viewW - padX);
      const cy = Phaser.Math.Clamp(pos.y, padTop, viewH - padBot);
      pin.container.setPosition(cx, cy);
      pin.container.setScale(compact ? 0.84 : 1.0);
    }
  }

  private getCurvePoints(fromId: RegionId, toId: RegionId): Phaser.Math.Vector2[] {
    const p0Raw = this.uvToScreen(REGIONS[fromId].port.u, REGIONS[fromId].port.v);
    const p2Raw = this.uvToScreen(REGIONS[toId].port.u, REGIONS[toId].port.v);
    const p0 = new Phaser.Math.Vector2(p0Raw.x, p0Raw.y);
    const p2 = new Phaser.Math.Vector2(p2Raw.x, p2Raw.y);

    // Route Asia <-> Atlantic via Cape of Good Hope ocean curve!
    if (fromId === 'asia' || toId === 'asia') {
      const capeRaw = this.uvToScreen(0.62, 0.90);
      const c1 = new Phaser.Math.Vector2(capeRaw.x, Math.min(this.scale.height - 84, capeRaw.y));
      return [p0, c1, p2];
    }

    const midX = (p0.x + p2.x) * 0.5;
    const midY = (p0.y + p2.y) * 0.5;
    const dx = p2.x - p0.x;
    const dy = p2.y - p0.y;
    const dist = Math.hypot(dx, dy);
    // Gentle maritime arc
    const arcLift = Math.min(72, dist * 0.18);
    const c1 = new Phaser.Math.Vector2(midX, midY - arcLift);
    return [p0, c1, p2];
  }

  private sampleQuadratic(pts: Phaser.Math.Vector2[], t: number): { x: number; y: number; angle: number } {
    const [p0, p1, p2] = pts;
    const inv = 1 - t;
    const x = inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x;
    const y = inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y;
    const tx = 2 * inv * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
    const ty = 2 * inv * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
    return { x, y, angle: Math.atan2(ty, tx) };
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    // Step simulation
    this.sim.step(dt);

    // Update pins, sea lanes, and active ships
    this.updatePins();
    this.drawSeaLanes();
    this.updateVoyageSprites();
  }

  private updatePins(): void {
    const pulse = 1 + Math.sin(this.animTime * 3.2) * 0.08;

    for (const id of REGION_ORDER) {
      const pin = this.pinVisuals.get(id);
      const st = this.sim.regions[id];
      const cfg = REGIONS[id];
      if (!pin || !st) continue;

      pin.popText.setText(`${st.populationM.toFixed(1)}M`);

      // Ecological health bar width & color
      const ecoRatio = Phaser.Math.Clamp(st.ecoHealth / 100, 0, 1);
      pin.ecoBarFill.width = 56 * ecoRatio;
      const ecoColor = st.ecoHealth >= 70 ? 0x4a6b4e : st.ecoHealth >= 50 ? 0xc89643 : 0x9e3128;
      pin.ecoBarFill.setFillStyle(ecoColor, 0.95);

      // Highlight selected origin, valid destination, or active epidemic
      const isOrigin = this.sim.selectedOrigin === id;
      const isDestCandidate =
        this.sim.selectedOrigin !== null &&
        this.sim.selectedCargo !== null &&
        this.sim.selectedOrigin !== id;

      if (st.pathogenSeverity > 0.12) {
        pin.pulseRing.setFillStyle(0x9e3128, 0.28);
        pin.pulseRing.setStrokeStyle(2.5, 0x9e3128, 0.9);
        pin.pulseRing.setScale(1.06 + Math.sin(this.animTime * 6.5) * 0.16);
      } else if (isOrigin) {
        pin.pulseRing.setFillStyle(0x2e4b66, 0.25);
        pin.pulseRing.setStrokeStyle(3, 0x2e4b66, 0.95);
        pin.pulseRing.setScale(1.12 + Math.sin(this.animTime * 4.5) * 0.08);
      } else if (isDestCandidate) {
        pin.pulseRing.setFillStyle(0xc89643, 0.24);
        pin.pulseRing.setStrokeStyle(2.5, 0xc89643, 0.92);
        pin.pulseRing.setScale(1.08 + Math.sin(this.animTime * 5.0) * 0.1);
      } else {
        pin.pulseRing.setFillStyle(cfg.colorHex, 0.13);
        pin.pulseRing.setStrokeStyle(1.5, cfg.colorHex, 0.45);
        pin.pulseRing.setScale(pulse);
      }

      // Sync tiny orbiting species medallions around top arc of pin
      const speciesKey = st.species.filter((s) => s !== 'pathogen').join(',');
      if (pin.lastSpeciesKey !== speciesKey) {
        pin.lastSpeciesKey = speciesKey;
        pin.speciesGroup.removeAll(true);
        const displaySpecies = st.species.filter((s) => s !== 'pathogen').slice(0, 6);
        const count = displaySpecies.length;
        displaySpecies.forEach((cargoId: CargoId, idx: number) => {
          const spread = Math.min(Math.PI * 0.85, (count - 1) * 0.46);
          const angle = -Math.PI / 2 - spread / 2 + (count > 1 ? (spread * idx) / (count - 1) : 0);
          const rad = 32;
          const sx = Math.cos(angle) * rad;
          const sy = Math.sin(angle) * rad;
          const icon = this.add
            .image(sx, sy, CARGOES[cargoId].textureKey)
            .setDisplaySize(21, 21)
            .setOrigin(0.5);
          pin.speciesGroup.add(icon);
        });
      }
    }
  }

  private drawSeaLanes(): void {
    this.laneGraphics.clear();
    this.previewGraphics.clear();

    // Draw dashed ink curves for active voyages
    for (const v of this.sim.voyages) {
      const pts = this.getCurvePoints(v.from, v.to);
      const isRisky = v.hasHitchhikerPathogen || v.cargo === 'pathogen';
      const color = isRisky ? 0x9e3128 : 0x2e4b66;
      this.drawDashedCurve(this.laneGraphics, pts, color, 2.5, 0.72);
    }

    // Draw interactive preview lane when player has selected Origin + Cargo
    if (this.sim.selectedOrigin && this.sim.selectedCargo) {
      const targetId =
        this.hoveredRegion && this.hoveredRegion !== this.sim.selectedOrigin
          ? this.hoveredRegion
          : null;
      if (targetId) {
        const pts = this.getCurvePoints(this.sim.selectedOrigin, targetId);
        this.drawDashedCurve(this.previewGraphics, pts, 0xc89643, 3.2, 0.92);
      } else if (this.pointerWorld.x > 0 && this.pointerWorld.y > 0) {
        const p0Raw = this.uvToScreen(
          REGIONS[this.sim.selectedOrigin].port.u,
          REGIONS[this.sim.selectedOrigin].port.v
        );
        const p0 = new Phaser.Math.Vector2(p0Raw.x, p0Raw.y);
        const p2 = new Phaser.Math.Vector2(this.pointerWorld.x, this.pointerWorld.y);
        const mid = new Phaser.Math.Vector2((p0.x + p2.x) * 0.5, (p0.y + p2.y) * 0.5 - 32);
        this.drawDashedCurve(this.previewGraphics, [p0, mid, p2], 0xa97c38, 2.2, 0.65);
      }
    }
  }

  private drawDashedCurve(
    g: Phaser.GameObjects.Graphics,
    pts: Phaser.Math.Vector2[],
    color: number,
    width: number,
    alpha: number
  ): void {
    g.lineStyle(width, color, alpha);
    const segments = 26;
    for (let i = 0; i < segments; i += 2) {
      const t0 = i / segments;
      const t1 = Math.min(1, (i + 1.15) / segments);
      const a = this.sampleQuadratic(pts, t0);
      const b = this.sampleQuadratic(pts, t1);
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.strokePath();
    }
  }

  private updateVoyageSprites(): void {
    const activeIds = new Set<string>();

    for (const v of this.sim.voyages) {
      activeIds.add(v.id);
      let vis = this.voyageVisuals.get(v.id);
      if (!vis) {
        const container = this.add.container(0, 0).setDepth(22);
        const ship = this.add.image(0, 0, 'trade_ship').setDisplaySize(54, 54).setOrigin(0.5);
        const badge = this.add
          .image(14, -18, CARGOES[v.cargo].textureKey)
          .setDisplaySize(28, 28)
          .setOrigin(0.5);

        let hazardRing: Phaser.GameObjects.Arc | undefined;
        if (v.hasHitchhikerPathogen || v.cargo === 'pathogen') {
          hazardRing = this.add.circle(0, 0, 26, 0x9e3128, 0.14);
          hazardRing.setStrokeStyle(2, 0x9e3128, 0.85);
          container.add(hazardRing);
        }

        container.add([ship, badge]);
        vis = { id: v.id, container, ship, badge, hazardRing };
        this.voyageVisuals.set(v.id, vis);
      }

      const pts = this.getCurvePoints(v.from, v.to);
      const sample = this.sampleQuadratic(pts, Phaser.Math.Clamp(v.progress, 0, 1));
      const bobY = Math.sin(this.animTime * 5.2 + v.progress * 10) * 2.5;
      vis.container.setPosition(sample.x, sample.y + bobY);

      // Flip caravel horizontally to match sailing direction (sprite naturally faces right)
      const sailingLeft = Math.cos(sample.angle) < 0;
      vis.ship.setFlipX(sailingLeft);
      vis.badge.setPosition(sailingLeft ? -14 : 14, -18);

      if (vis.hazardRing) {
        vis.hazardRing.setScale(0.95 + Math.sin(this.animTime * 8) * 0.14);
      }
    }

    // Remove completed voyage sprites
    for (const [id, vis] of this.voyageVisuals.entries()) {
      if (!activeIds.has(id)) {
        vis.container.destroy(true);
        this.voyageVisuals.delete(id);
      }
    }
  }

  private spawnArrivalFeedback(v: ActiveVoyage, triggeredPathogen: boolean): void {
    const pin = this.pinVisuals.get(v.to);
    if (!pin) return;
    const x = pin.container.x;
    const y = pin.container.y;

    // Expanding botanical ring ripple
    const ringColor = triggeredPathogen ? 0x9e3128 : 0x4a6b4e;
    const ripple = this.add.circle(x, y, 22, ringColor, 0.25).setDepth(25);
    ripple.setStrokeStyle(3, ringColor, 0.9);
    this.tweens.add({
      targets: ripple,
      scale: 2.6,
      alpha: 0,
      duration: 750,
      ease: 'Cubic.easeOut',
      onComplete: () => ripple.destroy()
    });

    // Floating medallion stamp
    const medal = this.add
      .image(x, y - 10, triggeredPathogen ? 'medallion_pathogen' : CARGOES[v.cargo].textureKey)
      .setDisplaySize(38, 38)
      .setDepth(26);
    this.tweens.add({
      targets: medal,
      y: y - 54,
      alpha: 0,
      scale: 1.15,
      duration: 1050,
      ease: 'Quad.easeOut',
      onComplete: () => medal.destroy()
    });
  }
}
