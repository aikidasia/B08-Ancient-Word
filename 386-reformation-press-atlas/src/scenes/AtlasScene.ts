import Phaser from 'phaser';
import { AtlasSimulation } from '../sim/AtlasSimulation';
import { SoundController } from '../audio/SoundController';
import { ActionFeedback, CityId, CityState } from '../types';
import { MAP_HEIGHT, MAP_WIDTH } from '../data/atlasData';

interface CityVisuals {
  container: Phaser.GameObjects.Container;
  halo: Phaser.GameObjects.Graphics;
  ring: Phaser.GameObjects.Graphics;
  nameBg: Phaser.GameObjects.Rectangle;
  nameText: Phaser.GameObjects.Text;
  pressIcon: Phaser.GameObjects.Image;
  undergroundIcon: Phaser.GameObjects.Image;
  uniIcon: Phaser.GameObjects.Image;
  collegeIcon: Phaser.GameObjects.Image;
  treatyIcon: Phaser.GameObjects.Image;
  embargoIcon: Phaser.GameObjects.Image;
  hitZone: Phaser.GameObjects.Zone;
}

export class AtlasScene extends Phaser.Scene {
  private sim!: AtlasSimulation;
  private soundCtrl!: SoundController;

  private routeGfx!: Phaser.GameObjects.Graphics;
  private territoryGfx!: Phaser.GameObjects.Graphics;
  private routeEmbargoIcons = new Map<string, Phaser.GameObjects.Image>();
  private cityVisuals = new Map<CityId, CityVisuals>();
  private packetSprites = new Map<number, Phaser.GameObjects.Image>();

  private hoveredCity: CityId | null = null;
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartScrollX = 0;
  private camStartScrollY = 0;
  private didDragMove = false;
  private baseZoom = 0.65;
  private pulseTime = 0;

  constructor() {
    super('AtlasScene');
  }

  public bindSystems(sim: AtlasSimulation, soundCtrl: SoundController): void {
    this.sim = sim;
    this.soundCtrl = soundCtrl;
  }

  preload(): void {
    this.load.image('europe_atlas', 'assets/backgrounds/europe_atlas.png');
    this.load.image('press', 'assets/sprites/press.png');
    this.load.image('underground_press', 'assets/sprites/underground_press.png');
    this.load.image('university', 'assets/sprites/university.png');
    this.load.image('college', 'assets/sprites/college.png');
    this.load.image('embargo', 'assets/sprites/embargo.png');
    this.load.image('treaty_seal', 'assets/sprites/treaty_seal.png');
    this.load.image('pamphlet', 'assets/sprites/pamphlet.png');
  }

  create(): void {
    this.cityVisuals.clear();
    this.routeEmbargoIcons.clear();
    this.packetSprites.clear();
    this.hoveredCity = null;
    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartScrollX = 0;
    this.camStartScrollY = 0;
    this.didDragMove = false;
    this.pulseTime = 0;

    // Engraved parchment atlas background
    this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, 'europe_atlas').setDepth(0);

    // Soft color-coded territory shifts layer
    this.territoryGfx = this.add.graphics().setDepth(2);

    // Trade & river routes layer
    this.routeGfx = this.add.graphics().setDepth(4);

    // Embargo icons positioned at route midpoints
    for (const route of this.sim.routes) {
      const a = this.sim.cities[route.from];
      const b = this.sim.cities[route.to];
      const icon = this.add
        .image((a.x + b.x) / 2, (a.y + b.y) / 2, 'embargo')
        .setDisplaySize(38, 38)
        .setDepth(14)
        .setVisible(false);
      this.routeEmbargoIcons.set(route.id, icon);
    }

    // Build interactive city nodes
    for (const city of Object.values(this.sim.cities)) {
      this.createCityNode(city);
    }

    // Camera bounds & responsive framing
    this.cameras.main.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT);
    this.resetCameraView();

    // Pan & wheel zoom controls
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.soundCtrl.unlockAndStartBgm();
      this.isDragging = true;
      this.didDragMove = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartScrollX = this.cameras.main.scrollX;
      this.camStartScrollY = this.cameras.main.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const dx = pointer.x - this.dragStartX;
      const dy = pointer.y - this.dragStartY;
      if (Math.hypot(dx, dy) > 8) {
        this.didDragMove = true;
      }
      if (this.didDragMove) {
        const z = this.cameras.main.zoom;
        this.cameras.main.scrollX = this.camStartScrollX - dx / z;
        this.cameras.main.scrollY = this.camStartScrollY - dy / z;
      }
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    this.input.on('wheel', (_pointer: Phaser.Input.Pointer, _gos: unknown, _dx: number, dy: number) => {
      const delta = dy > 0 ? -0.1 : 0.1;
      this.adjustZoom(delta);
    });

    const onResize = () => {
      this.resetCameraView();
    };
    this.scale.on('resize', onResize);

    const onFeedback = (fb: ActionFeedback) => {
      this.soundCtrl.playSfx(fb.sfx);
      this.spawnFloatingBanner(fb.cityId, fb.text, fb.color);
    };
    const onEmbargo = () => {
      this.soundCtrl.playSfx('embargo_bell');
    };
    const onPacket = (cityId: CityId, creed: 'catholic' | 'reformed') => {
      this.spawnArrivalRipple(cityId, creed === 'reformed' ? 0x1f6b7a : 0x9e2a2b);
    };

    this.sim.on('feedback', onFeedback);
    this.sim.on('embargoTriggered', onEmbargo);
    this.sim.on('packetArrived', onPacket);

    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      this.sim.off('feedback', onFeedback);
      this.sim.off('embargoTriggered', onEmbargo);
      this.sim.off('packetArrived', onPacket);
    });
  }

  private createCityNode(city: CityState): void {
    const container = this.add.container(city.x, city.y).setDepth(10);
    const halo = this.add.graphics();
    const ring = this.add.graphics();

    const pressIcon = this.add.image(-36, -24, 'press').setDisplaySize(34, 34).setVisible(false);
    const undergroundIcon = this.add.image(-36, 16, 'underground_press').setDisplaySize(32, 32).setVisible(false);
    const uniIcon = this.add.image(36, -24, 'university').setDisplaySize(34, 34).setVisible(false);
    const collegeIcon = this.add.image(36, 16, 'college').setDisplaySize(34, 34).setVisible(false);
    const treatyIcon = this.add.image(0, -44, 'treaty_seal').setDisplaySize(22, 42).setVisible(false);
    const embargoIcon = this.add.image(0, -4, 'embargo').setDisplaySize(42, 42).setVisible(false);

    const nameText = this.add
      .text(0, 34, city.name, {
        fontFamily: 'MedievalSharp, Spectral, Georgia, serif',
        fontSize: '18px',
        color: '#2a1d13',
        stroke: '#f8ecd2',
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    const nameBg = this.add
      .rectangle(0, 34, nameText.width + 16, 24, 0xf7ebd1, 0.92)
      .setStrokeStyle(1.5, 0x6f4d2c, 0.95);

    const hitZone = this.add.zone(0, 0, 96, 92).setInteractive({ useHandCursor: true });

    hitZone.on('pointerover', () => {
      this.hoveredCity = city.id;
    });
    hitZone.on('pointerout', () => {
      if (this.hoveredCity === city.id) this.hoveredCity = null;
    });
    hitZone.on('pointerup', () => {
      if (this.didDragMove) return;
      this.soundCtrl.unlockAndStartBgm();
      if (this.sim.screen !== 'playing') return;
      if (this.sim.selectedTool === 'select') {
        this.soundCtrl.playSfx('ui_click');
        this.sim.selectCity(city.id);
      } else {
        this.sim.applyTool(this.sim.selectedTool, city.id);
      }
    });

    container.add([
      halo,
      ring,
      pressIcon,
      undergroundIcon,
      uniIcon,
      collegeIcon,
      treatyIcon,
      embargoIcon,
      nameBg,
      nameText,
      hitZone,
    ]);

    this.cityVisuals.set(city.id, {
      container,
      halo,
      ring,
      nameBg,
      nameText,
      pressIcon,
      undergroundIcon,
      uniIcon,
      collegeIcon,
      treatyIcon,
      embargoIcon,
      hitZone,
    });
  }

  public adjustZoom(delta: number): void {
    const cam = this.cameras.main;
    const minZoom = Math.max(0.45, this.baseZoom * 0.85);
    const maxZoom = Math.max(1.5, this.baseZoom * 2.2);
    cam.setZoom(Phaser.Math.Clamp(cam.zoom + delta, minZoom, maxZoom));
  }

  public resetCameraView(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Frame all 10 Central European cities cleanly clear of top bar, toolbar, and side panels
    const targetSpanW = vw >= 920 ? 1620 : 1440;
    const targetSpanH = 840;
    const zoomX = vw / targetSpanW;
    const zoomY = vh / targetSpanH;
    this.baseZoom = Phaser.Math.Clamp(Math.min(zoomX, zoomY), 0.44, 1.2);

    cam.setZoom(this.baseZoom);
    const offsetX = vw >= 920 ? 95 : 0;
    cam.centerOn(985 + offsetX, 620);
  }

  private spawnFloatingBanner(cityId: CityId, message: string, colorHex: string): void {
    const city = this.sim.cities[cityId];
    if (!city) return;
    const txt = this.add
      .text(city.x, city.y - 46, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: colorHex,
        backgroundColor: '#fbf2dc',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(30);

    this.tweens.add({
      targets: txt,
      y: city.y - 96,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private spawnArrivalRipple(cityId: CityId, colorInt: number): void {
    const city = this.sim.cities[cityId];
    if (!city) return;
    const circle = this.add.circle(city.x, city.y, 18, colorInt, 0).setStrokeStyle(3, colorInt, 0.85).setDepth(9);
    this.tweens.add({
      targets: circle,
      radius: 56,
      alpha: 0,
      duration: 650,
      ease: 'Quad.easeOut',
      onComplete: () => circle.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = delta / 1000;
    this.pulseTime += dt;
    this.sim.step(dt);
    this.renderAtlas();
  }

  private renderAtlas(): void {
    this.renderTerritories();
    this.renderRoutes();
    this.renderCities();
    this.renderPackets();
  }

  private renderTerritories(): void {
    this.territoryGfx.clear();
    for (const city of Object.values(this.sim.cities)) {
      const refRatio = city.reformedPct / 100;
      const isContested = !city.treatySigned && city.reformedPct >= 34 && city.reformedPct <= 66;

      // Hand-tinted watercolor wash radius scaled by literacy
      const radius = 84 + city.literacy * 0.55;
      const color = isContested ? 0xb58940 : refRatio >= 0.5 ? 0x1f6b7a : 0x9e2a2b;

      this.territoryGfx.fillStyle(color, 0.14);
      this.territoryGfx.fillCircle(city.x, city.y, radius);
      this.territoryGfx.fillStyle(color, 0.18);
      this.territoryGfx.fillCircle(city.x, city.y, radius * 0.62);

      // Subtle engraved hatching lines for contested zones
      if (isContested) {
        this.territoryGfx.lineStyle(1.4, 0x6f4a24, 0.34);
        for (let offset = -54; offset <= 54; offset += 16) {
          this.territoryGfx.lineBetween(city.x + offset - 20, city.y - 38, city.x + offset + 20, city.y + 38);
        }
      }
    }
  }

  private renderRoutes(): void {
    this.routeGfx.clear();
    for (const route of this.sim.routes) {
      const a = this.sim.cities[route.from];
      const b = this.sim.cities[route.to];
      const bothTreaty = a.treatySigned && b.treatySigned;

      if (route.embargoed) {
        this.routeGfx.lineStyle(4.5, 0x9e2a2b, 0.85);
      } else if (bothTreaty) {
        this.routeGfx.lineStyle(3.5, 0x2c6e49, 0.78);
      } else {
        this.routeGfx.lineStyle(2.8, 0x5c3f26, 0.55);
      }

      this.drawDashedLine(this.routeGfx, a.x, a.y, b.x, b.y, route.embargoed ? 10 : 14, 8);

      const embIcon = this.routeEmbargoIcons.get(route.id);
      if (embIcon) {
        embIcon.setVisible(route.embargoed);
        if (route.embargoed) {
          const s = 1 + Math.sin(this.pulseTime * 5) * 0.06;
          embIcon.setScale((38 / 256) * s);
        }
      }
    }
  }

  private drawDashedLine(
    gfx: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dashLen: number,
    gapLen: number
  ): void {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.floor(dist / (dashLen + gapLen)));
    const ux = (x2 - x1) / dist;
    const uy = (y2 - y1) / dist;

    for (let i = 0; i <= steps; i++) {
      const start = i * (dashLen + gapLen);
      const end = Math.min(dist, start + dashLen);
      if (start >= dist) break;
      gfx.lineBetween(x1 + ux * start, y1 + uy * start, x1 + ux * end, y1 + uy * end);
    }
  }

  private renderCities(): void {
    for (const city of Object.values(this.sim.cities)) {
      const vis = this.cityVisuals.get(city.id);
      if (!vis) continue;

      const isSelected = this.sim.selectedCity === city.id;
      const isHovered = this.hoveredCity === city.id;

      vis.halo.clear();
      if (isSelected || isHovered) {
        const pulse = isSelected ? 34 + Math.sin(this.pulseTime * 4) * 3 : 32;
        vis.halo.lineStyle(isSelected ? 3.5 : 2.5, isSelected ? 0xd4a147 : 0x3b2615, 0.95);
        vis.halo.strokeCircle(0, 0, pulse);
      }

      // Medallion showing Catholic vs Reformed confessional arc
      vis.ring.clear();
      vis.ring.fillStyle(0xfaf0d7, 0.96);
      vis.ring.fillCircle(0, 0, 21);

      const refRad = (city.reformedPct / 100) * Math.PI * 2;
      // Catholic crimson arc
      vis.ring.lineStyle(6.5, 0x9e2a2b, 1);
      vis.ring.beginPath();
      vis.ring.arc(0, 0, 17, -Math.PI / 2 + refRad, -Math.PI / 2 + Math.PI * 2, false);
      vis.ring.strokePath();

      // Reformed teal arc
      if (city.reformedPct > 1) {
        vis.ring.lineStyle(6.5, 0x1f6b7a, 1);
        vis.ring.beginPath();
        vis.ring.arc(0, 0, 17, -Math.PI / 2, -Math.PI / 2 + refRad, false);
        vis.ring.strokePath();
      }

      // Outer sepia ink ring (or treaty emerald border)
      vis.ring.lineStyle(2.2, city.treatySigned ? 0x2c6e49 : 0x3b2615, 1);
      vis.ring.strokeCircle(0, 0, 22);

      // Center stability dot
      const stabColor = city.stability < 35 ? 0x9e2a2b : city.stability < 60 ? 0xc27821 : 0x2c6e49;
      vis.ring.fillStyle(stabColor, 1);
      vis.ring.fillCircle(0, 0, 6);

      // Toggle structure stamp sprites
      vis.pressIcon.setVisible(city.hasPress);
      vis.undergroundIcon.setVisible(city.hasUnderground);
      vis.uniIcon.setVisible(city.hasUniversity);
      vis.collegeIcon.setVisible(city.hasCollege);
      vis.treatyIcon.setVisible(city.treatySigned);
      vis.embargoIcon.setVisible(city.embargoed);

      vis.nameBg.setStrokeStyle(isSelected ? 2.2 : 1.4, isSelected ? 0x9e2a2b : 0x6f4d2c, 0.98);
    }
  }

  private renderPackets(): void {
    const activeIds = new Set<number>();
    for (const p of this.sim.packets) {
      activeIds.add(p.id);
      const a = this.sim.cities[p.from];
      const b = this.sim.cities[p.to];
      const x = Phaser.Math.Linear(a.x, b.x, p.progress);
      const y = Phaser.Math.Linear(a.y, b.y, p.progress) - Math.sin(p.progress * Math.PI) * 14;

      let sprite = this.packetSprites.get(p.id);
      if (!sprite) {
        sprite = this.add.image(x, y, 'pamphlet').setDisplaySize(24, 24).setDepth(16);
        this.packetSprites.set(p.id, sprite);
      }
      sprite.setPosition(x, y);
      sprite.setTint(p.creed === 'reformed' ? 0xbdeaf5 : 0xf7ccc6);
      sprite.setRotation(Math.sin(p.progress * Math.PI * 2) * 0.16);
    }

    for (const [id, sprite] of this.packetSprites.entries()) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.packetSprites.delete(id);
      }
    }
  }
}
