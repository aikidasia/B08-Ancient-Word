import Phaser from 'phaser';
import { PROVINCE_CONFIGS, PROVINCE_ORDER } from '../data/provinces';
import type { ImperialSimulation } from '../systems/simulation';
import type { ImperialState, MapToastEvent, ProvinceId } from '../types';

interface ProvinceVisual {
  id: ProvinceId;
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Arc;
  token: Phaser.GameObjects.Image;
  raiderBadge: Phaser.GameObjects.Image;
  plaqueBg: Phaser.GameObjects.Rectangle;
  nameText: Phaser.GameObjects.Text;
  loyaltyFill: Phaser.GameObjects.Rectangle;
  econPip: Phaser.GameObjects.Arc;
}

export class MapScene extends Phaser.Scene {
  private sim!: ImperialSimulation;
  private mapImage!: Phaser.GameObjects.Image;
  private territoryGfx!: Phaser.GameObjects.Graphics;
  private roadsGfx!: Phaser.GameObjects.Graphics;
  private vignetteGfx!: Phaser.GameObjects.Graphics;
  private dustMotes: Array<{ sprite: Phaser.GameObjects.Arc; vx: number; vy: number; phase: number }> = [];
  private visuals = new Map<ProvinceId, ProvinceVisual>();
  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private elapsed = 0;

  // Bound listener refs for clean shutdown
  private onStateChangedBound!: (s: ImperialState) => void;
  private onMapToastBound!: (t: MapToastEvent) => void;
  private onCameraShakeBound!: (intensity: number) => void;
  private onResizeBound!: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public setSimulation(sim: ImperialSimulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('empire_map', 'assets/backgrounds/empire_map.png');
    this.load.image('imperial_eagle', 'assets/sprites/imperial_eagle.png');
    this.load.image('rebel_standard', 'assets/sprites/rebel_standard.png');
    this.load.image('frontier_raiders', 'assets/sprites/frontier_raiders.png');
    this.load.image('silver_coin', 'assets/sprites/silver_coin.png');
  }

  public create(): void {
    this.elapsed = 0;
    this.visuals.clear();
    this.dustMotes = [];

    // 1. Background parchment map
    this.mapImage = this.add.image(0, 0, 'empire_map').setOrigin(0, 0).setDepth(0);

    // 2. Mosaic territory highlights & Roman roads
    this.territoryGfx = this.add.graphics().setDepth(2);
    this.roadsGfx = this.add.graphics().setDepth(3);

    // 3. Province interactive tokens
    for (const id of PROVINCE_ORDER) {
      this.createProvinceVisual(id);
    }

    // 4. Warm Ravenna candlelight vignette & ambient dust motes
    this.vignetteGfx = this.add.graphics().setDepth(20);
    for (let i = 0; i < 24; i++) {
      const mote = this.add
        .circle(
          Phaser.Math.Between(40, this.scale.width - 40),
          Phaser.Math.Between(40, this.scale.height - 40),
          Phaser.Math.FloatBetween(1.2, 2.8),
          0xd4af37,
          Phaser.Math.FloatBetween(0.08, 0.25)
        )
        .setDepth(21);
      this.dustMotes.push({
        sprite: mote,
        vx: Phaser.Math.FloatBetween(-6, 6),
        vy: Phaser.Math.FloatBetween(-9, -2),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // 5. Subscribe to simulation & resize events
    this.onStateChangedBound = (s) => this.syncFromState(s);
    this.onMapToastBound = (t) => this.spawnFloatingToast(t);
    this.onCameraShakeBound = (intensity) => this.cameras.main.shake(220, intensity);
    this.onResizeBound = () => this.layoutMap();

    if (this.sim) {
      this.sim.on('stateChanged', this.onStateChangedBound);
      this.sim.on('mapToast', this.onMapToastBound);
      this.sim.on('cameraShake', this.onCameraShakeBound);
    }
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.onResizeBound);
      if (this.sim) {
        this.sim.off('stateChanged', this.onStateChangedBound);
        this.sim.off('mapToast', this.onMapToastBound);
        this.sim.off('cameraShake', this.onCameraShakeBound);
      }
    });

    this.layoutMap();
    if (this.sim) {
      this.syncFromState(this.sim.state);
    }
  }

  private createProvinceVisual(id: ProvinceId): void {
    const cfg = PROVINCE_CONFIGS[id];
    const container = this.add.container(0, 0).setDepth(10);

    const ring = this.add.circle(0, 0, 32, 0xd4af37, 0.16);
    ring.setStrokeStyle(3, 0xd4af37, 0.95);

    const token = this.add.image(0, 0, 'imperial_eagle').setDisplaySize(54, 54);
    token.setInteractive({ useHandCursor: true });
    token.on('pointerdown', () => {
      if (this.sim && this.sim.state.screen === 'playing' && !this.sim.state.activeCrisis) {
        this.sim.selectProvince(id);
      }
    });

    const raiderBadge = this.add
      .image(24, -22, 'frontier_raiders')
      .setDisplaySize(28, 28)
      .setVisible(false);

    const plaqueBg = this.add.rectangle(0, 36, 106, 24, 0x1e1126, 0.92);
    plaqueBg.setStrokeStyle(1.5, 0xc5a059, 0.9);
    plaqueBg.setInteractive({ useHandCursor: true });
    plaqueBg.on('pointerdown', () => {
      if (this.sim && this.sim.state.screen === 'playing' && !this.sim.state.activeCrisis) {
        this.sim.selectProvince(id);
      }
    });

    const nameText = this.add
      .text(-5, 33, cfg.name.toUpperCase(), {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#E8DCC4',
      })
      .setOrigin(0.5, 0.5);

    const loyaltyTrack = this.add.rectangle(0, 44, 88, 4, 0x3b2a44, 0.95);
    const loyaltyFill = this.add
      .rectangle(-44, 44, 88, 4, 0x59b387, 1)
      .setOrigin(0, 0.5);

    const econPip = this.add.circle(44, 33, 4.5, 0xd4af37, 1);
    econPip.setStrokeStyle(1, 0x1e1126, 1);

    container.add([
      ring,
      token,
      raiderBadge,
      plaqueBg,
      nameText,
      loyaltyTrack,
      loyaltyFill,
      econPip,
    ]);

    this.visuals.set(id, {
      id,
      container,
      ring,
      token,
      raiderBadge,
      plaqueBg,
      nameText,
      loyaltyFill,
      econPip,
    });
  }

  private layoutMap(): void {
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Reserve space for top HUD and right inspector panel during gameplay
    const isCompact = vw <= 920 || vh <= 520;
    const topPad = isCompact ? 48 : 62;
    const rightPad = isCompact ? 256 : 318;

    const availW = Math.max(320, vw - rightPad);
    const availH = Math.max(240, vh - topPad);

    // Map source is 2048x1024 (2:1), Western provinces span nx in [0.14..0.74], ny in [0.04..0.95]
    // Fit the Western Empire (0.76 of map width) cleanly into availW x availH
    const scaleX = availW / (2048 * 0.72);
    const scaleY = availH / 1024;
    const scale = Math.max(Math.min(scaleX, scaleY), Math.max(vw / 2048, vh / 1024) * 0.95);

    const mapW = 2048 * scale;
    const mapH = 1024 * scale;

    // Center the Western provinces (centered at nx=0.43, ny=0.50) inside the visible playfield
    const targetCenterX = availW * 0.5;
    const targetCenterY = topPad + availH * 0.5;
    let mapX = targetCenterX - mapW * 0.43;
    let mapY = targetCenterY - mapH * 0.5;

    // Clamp so no blank void appears on edges
    mapX = Math.min(0, Math.max(vw - mapW, mapX));
    mapY = Math.min(topPad * 0.3, Math.max(vh - mapH, mapY));

    this.mapRect = { x: mapX, y: mapY, w: mapW, h: mapH };
    this.mapImage.setPosition(mapX, mapY).setDisplaySize(mapW, mapH);

    // Reposition province tokens
    const tokenScale = Phaser.Math.Clamp(Math.min(availW, availH) / 680, 0.72, 1.05);
    for (const id of PROVINCE_ORDER) {
      const cfg = PROVINCE_CONFIGS[id];
      const vis = this.visuals.get(id);
      if (!vis) continue;
      vis.container.setPosition(mapX + cfg.nx * mapW, mapY + cfg.ny * mapH);
      vis.container.setScale(tokenScale);
    }

    // Redraw subtle candlelit vignette border
    this.vignetteGfx.clear();
    this.vignetteGfx.fillStyle(0x140a1a, 0.34);
    this.vignetteGfx.fillRect(0, 0, vw, topPad);
    this.vignetteGfx.lineStyle(3, 0xc5a059, 0.35);
    this.vignetteGfx.strokeRect(2, topPad, vw - 4, vh - topPad - 2);

    if (this.sim) {
      this.redrawTerritoriesAndRoads(this.sim.state);
    }
  }

  public syncFromState(state: ImperialState): void {
    this.redrawTerritoriesAndRoads(state);

    for (const id of PROVINCE_ORDER) {
      const p = state.provinces[id];
      const vis = this.visuals.get(id);
      if (!vis) continue;

      const isSelected = state.selectedProvince === id && state.screen === 'playing';
      vis.ring.setVisible(isSelected || p.seceded);
      if (p.seceded) {
        vis.ring.setStrokeStyle(3, 0xc83e3f, 0.95);
        vis.ring.setFillStyle(0x9e2a2b, isSelected ? 0.3 : 0.16);
      } else {
        vis.ring.setStrokeStyle(3, 0xd4af37, 0.98);
        vis.ring.setFillStyle(0xd4af37, 0.18);
      }

      const targetKey = p.seceded ? 'rebel_standard' : 'imperial_eagle';
      if (vis.token.texture.key !== targetKey) {
        vis.token.setTexture(targetKey).setDisplaySize(54, 54);
      }

      vis.raiderBadge.setVisible(!p.seceded && p.threat >= 50);
      vis.plaqueBg.setStrokeStyle(
        isSelected ? 2.5 : 1.5,
        p.seceded ? 0xc83e3f : isSelected ? 0xffdf78 : 0xc5a059,
        1
      );

      // Loyalty bar
      const pct = Phaser.Math.Clamp(p.loyalty / 100, 0, 1);
      vis.loyaltyFill.width = Math.max(2, Math.round(88 * pct));
      const barColor = p.seceded
        ? 0xc83e3f
        : p.loyalty >= 60
        ? 0x59b387
        : p.loyalty >= 30
        ? 0xd4af37
        : 0xc83e3f;
      vis.loyaltyFill.setFillStyle(barColor, 1);

      // Economic state pip
      const econColor =
        p.economicState === 'coinage'
          ? 0xd4af37
          : p.economicState === 'strained'
          ? 0xe09a3a
          : 0xc83e3f;
      vis.econPip.setFillStyle(econColor, 1);
    }
  }

  private redrawTerritoriesAndRoads(state: ImperialState): void {
    this.territoryGfx.clear();
    this.roadsGfx.clear();

    const { x, y, w, h } = this.mapRect;

    // 1. Subtle mosaic territory fills
    for (const id of PROVINCE_ORDER) {
      const cfg = PROVINCE_CONFIGS[id];
      const p = state.provinces[id];
      const isSelected = state.selectedProvince === id && state.screen === 'playing';

      const fillColor = p.seceded ? 0x9e2a2b : isSelected ? 0x4a2545 : 0x2e1a36;
      const fillAlpha = p.seceded ? 0.28 : isSelected ? 0.22 : 0.1;
      const lineColor = p.seceded ? 0xc83e3f : isSelected ? 0xd4af37 : 0xc5a059;
      const lineAlpha = p.seceded ? 0.72 : isSelected ? 0.75 : 0.28;

      this.territoryGfx.fillStyle(fillColor, fillAlpha);
      this.territoryGfx.lineStyle(isSelected ? 2.5 : 1.5, lineColor, lineAlpha);
      this.territoryGfx.beginPath();
      cfg.polygon.forEach(([px, py], idx) => {
        const sx = x + px * w;
        const sy = y + py * h;
        if (idx === 0) this.territoryGfx.moveTo(sx, sy);
        else this.territoryGfx.lineTo(sx, sy);
      });
      this.territoryGfx.closePath();
      this.territoryGfx.fillPath();
      this.territoryGfx.strokePath();
    }

    // 2. Imperial Roman roads connecting neighboring provinces
    const drawn = new Set<string>();
    for (const id of PROVINCE_ORDER) {
      const cfg = PROVINCE_CONFIGS[id];
      const p1 = state.provinces[id];
      for (const nid of cfg.neighbors) {
        const key = [id, nid].sort().join('-');
        if (drawn.has(key)) continue;
        drawn.add(key);

        const ncfg = PROVINCE_CONFIGS[nid];
        const p2 = state.provinces[nid];
        const severed = p1.seceded || p2.seceded;

        this.roadsGfx.lineStyle(
          severed ? 2.5 : 2,
          severed ? 0xc83e3f : 0xc5a059,
          severed ? 0.7 : 0.45
        );
        this.roadsGfx.beginPath();
        this.roadsGfx.moveTo(x + cfg.nx * w, y + cfg.ny * h);
        this.roadsGfx.lineTo(x + ncfg.nx * w, y + ncfg.ny * h);
        this.roadsGfx.strokePath();
      }
    }
  }

  private spawnFloatingToast(toast: MapToastEvent): void {
    const vis = this.visuals.get(toast.provinceId);
    if (!vis) return;
    const label = this.add
      .text(vis.container.x, vis.container.y - 34, toast.text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: toast.color,
        stroke: '#140A1A',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(30);

    this.tweens.add({
      targets: label,
      y: label.y - 36,
      alpha: 0,
      duration: 1250,
      ease: 'Cubic.Out',
      onComplete: () => label.destroy(),
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.elapsed += dt;

    // Gentle pulse on selected ring & raider warning badges
    const pulse = 1 + Math.sin(this.elapsed * 3.6) * 0.08;
    const baseRaiderScale = 28 / 256;
    const raiderPulse = baseRaiderScale * (0.96 + Math.sin(this.elapsed * 5.0) * 0.08);
    for (const vis of this.visuals.values()) {
      if (vis.ring.visible) {
        vis.ring.setScale(pulse);
      }
      if (vis.raiderBadge.visible) {
        vis.raiderBadge.setScale(raiderPulse);
      }
    }

    // Candlelight dust motes drifting across the war room
    const vw = this.scale.width;
    const vh = this.scale.height;
    for (const m of this.dustMotes) {
      m.sprite.x += (m.vx + Math.sin(this.elapsed + m.phase) * 4) * dt;
      m.sprite.y += m.vy * dt;
      if (m.sprite.y < -10) {
        m.sprite.y = vh + 10;
        m.sprite.x = Phaser.Math.Between(20, Math.max(40, vw - 20));
      }
      if (m.sprite.x < -10) m.sprite.x = vw + 10;
      if (m.sprite.x > vw + 10) m.sprite.x = -10;
    }
  }
}
