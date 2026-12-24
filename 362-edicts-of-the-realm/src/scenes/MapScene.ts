import Phaser from 'phaser';
import { PROVINCE_BY_ID, PROVINCES, ROAD_EDGES } from '../data/realmData';
import { RealmSimulation } from '../sim/RealmSimulation';
import { InvestmentKey, ProvinceId } from '../types';

interface ProvinceVisual {
  id: ProvinceId;
  container: Phaser.GameObjects.Container;
  hitZone: Phaser.GameObjects.Arc;
  selectRing: Phaser.GameObjects.Arc;
  auraRing: Phaser.GameObjects.Arc;
  capitalSprite: Phaser.GameObjects.Image;
  pillarSprite: Phaser.GameObjects.Image;
  clinicSprite: Phaser.GameObjects.Image;
  academySprite: Phaser.GameObjects.Image;
  namePlateBg: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  stabBarBg: Phaser.GameObjects.Rectangle;
  stabBarFill: Phaser.GameObjects.Rectangle;
  stabLabel: Phaser.GameObjects.Text;
}

interface CaravanAgent {
  sprite: Phaser.GameObjects.Image;
  edgeIndex: number;
  t: number;
  dir: 1 | -1;
  speed: number;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: RealmSimulation;
  private onProvinceClick!: (id: ProvinceId) => void;
  private onReadyCallback?: () => void;

  private mapImage!: Phaser.GameObjects.Image;
  private roadGraphics!: Phaser.GameObjects.Graphics;
  private rainGraphics!: Phaser.GameObjects.Graphics;
  private ambientParticlesGraphics!: Phaser.GameObjects.Graphics;

  private provinceVisuals = new Map<ProvinceId, ProvinceVisual>();
  private emissarySprite!: Phaser.GameObjects.Image;
  private emissaryPos = { x: 0, y: 0 };
  private emissaryTarget = { x: 0, y: 0 };

  private caravans: CaravanAgent[] = [];
  private raindrops: RainDrop[] = [];
  private goldMotes: { x: number; y: number; vx: number; vy: number; alpha: number; r: number }[] = [];

  private mapRect = { x: 0, y: 0, w: 1280, h: 720, scale: 1 };
  private elapsed = 0;
  private isPaused = false;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super('MapScene');
  }

  public configure(
    sim: RealmSimulation,
    onProvinceClick: (id: ProvinceId) => void,
    onReady?: () => void,
  ): void {
    this.sim = sim;
    this.onProvinceClick = onProvinceClick;
    this.onReadyCallback = onReady;
  }

  public preload(): void {
    this.load.image('subcontinent_map', 'assets/backgrounds/subcontinent_map.png');
    this.load.image('province_capital', 'assets/sprites/province_capital.png');
    this.load.image('pillar_edict', 'assets/sprites/pillar_edict.png');
    this.load.image('clinic_pavilion', 'assets/sprites/clinic_pavilion.png');
    this.load.image('gupta_academy', 'assets/sprites/gupta_academy.png');
    this.load.image('emissary_rider', 'assets/sprites/emissary_rider.png');
    this.load.image('trade_caravan', 'assets/sprites/trade_caravan.png');
  }

  public create(): void {
    this.elapsed = 0;
    this.isPaused = false;
    this.provinceVisuals.clear();
    this.caravans = [];
    this.raindrops = [];
    this.goldMotes = [];

    // 1. Subcontinent parchment map background
    this.mapImage = this.add.image(0, 0, 'subcontinent_map').setOrigin(0, 0).setDepth(0);

    // 2. Road network graphics (drawn above map, below landmarks)
    this.roadGraphics = this.add.graphics().setDepth(2);

    // 3. Trade caravans traveling along Grand Trunk Road & arteries
    for (let i = 0; i < ROAD_EDGES.length; i++) {
      const sprite = this.add.image(0, 0, 'trade_caravan').setOrigin(0.5, 0.72).setDepth(6);
      this.caravans.push({
        sprite,
        edgeIndex: i,
        t: (i * 0.23) % 1,
        dir: i % 2 === 0 ? 1 : -1,
        speed: 0.055 + (i % 3) * 0.012,
      });
    }

    // 4. Province landmark nodes
    for (const cfg of PROVINCES) {
      const container = this.add.container(0, 0).setDepth(10);

      const auraRing = this.add.circle(0, 4, 42, 0xffb338, 0.14);
      auraRing.setStrokeStyle(2, 0xffd37a, 0.5);

      const selectRing = this.add.circle(0, 4, 48, 0x249ca1, 0.18);
      selectRing.setStrokeStyle(3.5, 0xffc44d, 0.95);
      selectRing.setVisible(false);

      const capitalSprite = this.add.image(0, -4, 'province_capital').setOrigin(0.5, 0.58);
      const pillarSprite = this.add.image(-36, -12, 'pillar_edict').setOrigin(0.5, 0.78).setVisible(false);
      const clinicSprite = this.add.image(38, -2, 'clinic_pavilion').setOrigin(0.5, 0.62).setVisible(false);
      const academySprite = this.add.image(0, -42, 'gupta_academy').setOrigin(0.5, 0.62).setVisible(false);

      // Diegetic nameplate under the city
      const namePlateBg = this.add.graphics();
      const nameText = this.add
        .text(0, 31, cfg.shortName, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#fff6e2',
          stroke: '#261508',
          strokeThickness: 2,
        })
        .setOrigin(0.5, 0.5);

      const stabBarBg = this.add.rectangle(-16, 44, 54, 6, 0x241509, 0.9);
      const stabBarFill = this.add.rectangle(-42, 44, 34, 4, 0x249ca1, 1).setOrigin(0, 0.5);
      const stabLabel = this.add
        .text(16, 44, '60%', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#ffdf96',
          stroke: '#201105',
          strokeThickness: 2,
        })
        .setOrigin(0, 0.5);

      const hitZone = this.add.circle(0, 0, 52, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
      hitZone.on('pointerdown', () => {
        this.onProvinceClick(cfg.id);
      });
      hitZone.on('pointerover', () => {
        if (this.sim.selectedProvince !== cfg.id) {
          this.tweens.add({ targets: capitalSprite, scale: capitalSprite.scale * 1.07, duration: 110 });
        }
      });
      hitZone.on('pointerout', () => {
        this.updateProvinceScales();
      });

      container.add([
        auraRing,
        selectRing,
        academySprite,
        capitalSprite,
        pillarSprite,
        clinicSprite,
        namePlateBg,
        nameText,
        stabBarBg,
        stabBarFill,
        stabLabel,
        hitZone,
      ]);

      this.provinceVisuals.set(cfg.id, {
        id: cfg.id,
        container,
        hitZone,
        selectRing,
        auraRing,
        capitalSprite,
        pillarSprite,
        clinicSprite,
        academySprite,
        namePlateBg,
        nameText,
        stabBarBg,
        stabBarFill,
        stabLabel,
      });
    }

    // 5. Royal Emissary rider token
    this.emissarySprite = this.add.image(0, 0, 'emissary_rider').setOrigin(0.5, 0.72).setDepth(18);

    // 6. Weather & Golden Age ambient overlay graphics
    this.rainGraphics = this.add.graphics().setDepth(25);
    this.ambientParticlesGraphics = this.add.graphics().setDepth(24);
    for (let i = 0; i < 65; i++) {
      this.raindrops.push({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        len: 14 + Math.random() * 14,
        speed: 380 + Math.random() * 200,
      });
    }
    for (let i = 0; i < 28; i++) {
      this.goldMotes.push({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        vx: (Math.random() - 0.5) * 18,
        vy: -10 - Math.random() * 18,
        alpha: 0.25 + Math.random() * 0.45,
        r: 1.5 + Math.random() * 2.2,
      });
    }

    // 7. Initial responsive layout + resize listener
    this.layoutScene(this.scale.width, this.scale.height);
    const startPt = this.normToWorld(PROVINCE_BY_ID[this.sim.emissaryProvince].nx, PROVINCE_BY_ID[this.sim.emissaryProvince].ny);
    this.emissaryPos.x = startPt.x + 28;
    this.emissaryPos.y = startPt.y + 12;
    this.emissaryTarget.x = this.emissaryPos.x;
    this.emissaryTarget.y = this.emissaryPos.y;
    this.emissarySprite.setPosition(this.emissaryPos.x, this.emissaryPos.y);

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    // 8. Wire simulation events
    const onStateChanged = () => this.syncFromSim();
    const onInvested = (payload: { provinceId: ProvinceId; key: InvestmentKey; level: number }) => {
      this.playInvestmentEffect(payload.provinceId, payload.key);
    };
    const onSeasonAdvanced = (payload: { tributeCollected: number }) => {
      this.playSeasonTributePopups(payload.tributeCollected);
    };

    this.sim.on('stateChanged', onStateChanged);
    this.sim.on('invested', onInvested);
    this.sim.on('seasonAdvanced', onSeasonAdvanced);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      this.sim.off('stateChanged', onStateChanged);
      this.sim.off('invested', onInvested);
      this.sim.off('seasonAdvanced', onSeasonAdvanced);
    });

    this.syncFromSim();
    if (this.onReadyCallback) {
      this.onReadyCallback();
    }
  }

  public setPaused(paused: boolean): void {
    this.isPaused = paused;
  }

  public stepSimulation(dtSeconds: number): void {
    if (this.isPaused) return;
    this.elapsed += dtSeconds;

    // Smooth emissary glide toward target province
    const dx = this.emissaryTarget.x - this.emissaryPos.x;
    const dy = this.emissaryTarget.y - this.emissaryPos.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 1.5) {
      const step = Math.min(dist, Math.max(140, dist * 4.5) * dtSeconds);
      this.emissaryPos.x += (dx / dist) * step;
      this.emissaryPos.y += (dy / dist) * step;
      this.emissarySprite.setFlipX(dx < -2);
    }
    const bob = Math.sin(this.elapsed * 4.2) * 2.2;
    this.emissarySprite.setPosition(this.emissaryPos.x, this.emissaryPos.y + bob);

    // Pulse selection ring & pillar aura
    for (const [id, vis] of this.provinceVisuals) {
      const p = this.sim.provinces[id];
      const pulse = 1 + Math.sin(this.elapsed * 3.2 + (id.charCodeAt(0) % 5)) * 0.06;
      if (vis.selectRing.visible) {
        vis.selectRing.setScale(pulse);
      }
      if (p.levels.edicts > 0) {
        vis.auraRing.setAlpha(0.18 + Math.sin(this.elapsed * 2.4) * 0.08);
      }
    }

    // Move trade caravans along roads
    const roadLevelSum = this.sim.getTotalLevel('roads');
    for (let i = 0; i < this.caravans.length; i++) {
      const c = this.caravans[i];
      const edge = ROAD_EDGES[c.edgeIndex];
      const fromLvl = this.sim.provinces[edge.from].levels.roads;
      const toLvl = this.sim.provinces[edge.to].levels.roads;
      const active = edge.isGrandTrunk || fromLvl > 0 || toLvl > 0 || roadLevelSum >= 4;
      c.sprite.setVisible(active);
      if (!active) continue;

      const speedMult = 1 + (fromLvl + toLvl) * 0.14;
      c.t += c.dir * c.speed * speedMult * dtSeconds;
      if (c.t >= 1) {
        c.t = 1;
        c.dir = -1;
      } else if (c.t <= 0) {
        c.t = 0;
        c.dir = 1;
      }
      const prevPt = this.evalEdgePoint(edge, Math.max(0, Math.min(1, c.t - c.dir * 0.02)));
      const pt = this.evalEdgePoint(edge, c.t);
      c.sprite.setPosition(pt.x, pt.y);
      c.sprite.setFlipX(pt.x < prevPt.x);
    }

    // Weather & Golden Age ambient effects
    this.renderWeatherAndMotes(dtSeconds);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.stepSimulation(dt);
  }

  public getEmissaryWorldPos(): { x: number; y: number } {
    return { x: Math.round(this.emissaryPos.x), y: Math.round(this.emissaryPos.y) };
  }

  private normToWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + nx * this.mapRect.w,
      y: this.mapRect.y + ny * this.mapRect.h,
    };
  }

  private evalEdgePoint(edge: (typeof ROAD_EDGES)[number], t: number): { x: number; y: number } {
    const p0 = this.normToWorld(PROVINCE_BY_ID[edge.from].nx, PROVINCE_BY_ID[edge.from].ny);
    const p1 = this.normToWorld(edge.cx, edge.cy);
    const p2 = this.normToWorld(PROVINCE_BY_ID[edge.to].nx, PROVINCE_BY_ID[edge.to].ny);
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
    };
  }

  private layoutScene(viewW: number, viewH: number): void {
    const texW = 2048;
    const texH = 1024;
    const isCompact = viewW < 900 || viewH < 460;

    // Cover viewport while guaranteeing the province region (nx 0.22..0.78, ny 0.18..0.88) stays inside safe bounds
    const coverScale = Math.max(viewW / texW, viewH / texH);
    const safeH = Math.max(240, viewH - (isCompact ? 92 : 126));
    const safeW = Math.max(300, viewW - (isCompact ? 40 : 80));
    const provSpanW = 0.58 * texW;
    const provSpanH = 0.72 * texH;
    const fitProvScale = Math.min(safeW / provSpanW, safeH / provSpanH);
    const scale = Math.max(coverScale * 0.92, Math.min(coverScale, fitProvScale));

    const w = texW * scale;
    const h = texH * scale;
    // Center around the subcontinent center (nx=0.49, ny=0.51)
    let x = viewW * 0.48 - 0.49 * w;
    let y = (viewH + (isCompact ? 20 : 24)) * 0.5 - 0.51 * h;

    // Clamp so map edges don't leave empty ocean strips if avoidable
    if (w >= viewW) {
      x = Math.min(0, Math.max(viewW - w, x));
    } else {
      x = (viewW - w) * 0.5;
    }
    if (h >= viewH) {
      y = Math.min(0, Math.max(viewH - h, y));
    } else {
      y = (viewH - h) * 0.5;
    }

    this.mapRect = { x, y, w, h, scale };
    this.mapImage.setPosition(x, y).setDisplaySize(w, h);

    // Reposition provinces
    for (const cfg of PROVINCES) {
      const vis = this.provinceVisuals.get(cfg.id);
      if (!vis) continue;
      const pt = this.normToWorld(cfg.nx, cfg.ny);
      vis.container.setPosition(pt.x, pt.y);
    }

    this.updateProvinceScales();
    this.drawRoads();

    // Update emissary target
    const emCfg = PROVINCE_BY_ID[this.sim.emissaryProvince];
    const emPt = this.normToWorld(emCfg.nx, emCfg.ny);
    this.emissaryTarget.x = emPt.x + 30 * this.getNodeScale();
    this.emissaryTarget.y = emPt.y + 16 * this.getNodeScale();
    if (this.emissaryPos.x === 0 && this.emissaryPos.y === 0) {
      this.emissaryPos.x = this.emissaryTarget.x;
      this.emissaryPos.y = this.emissaryTarget.y;
    }
  }

  private getNodeScale(): number {
    return Phaser.Math.Clamp(this.mapRect.scale * 1.45, 0.62, 1.12);
  }

  private updateProvinceScales(): void {
    const ns = this.getNodeScale();
    for (const [, vis] of this.provinceVisuals) {
      vis.capitalSprite.setScale(0.28 * ns);
      vis.pillarSprite.setScale(0.24 * ns).setPosition(-34 * ns, -10 * ns);
      vis.clinicSprite.setScale(0.22 * ns).setPosition(36 * ns, 2 * ns);
      vis.academySprite.setScale(0.23 * ns).setPosition(2 * ns, -38 * ns);
      vis.selectRing.setRadius(48 * ns);
      vis.auraRing.setRadius(42 * ns);
      vis.hitZone.setRadius(Math.max(46, 54 * ns));
    }
    this.emissarySprite.setScale(0.22 * ns);
    for (const c of this.caravans) {
      c.sprite.setScale(0.17 * ns);
    }
  }

  private drawRoads(): void {
    this.roadGraphics.clear();
    const ns = this.getNodeScale();

    for (const edge of ROAD_EDGES) {
      const fromLvl = this.sim.provinces[edge.from].levels.roads;
      const toLvl = this.sim.provinces[edge.to].levels.roads;
      const roadTier = Math.min(3, Math.floor((fromLvl + toLvl + 1) / 2));

      // Outer warm shadow
      this.roadGraphics.lineStyle((edge.isGrandTrunk ? 6.5 : 4.5) * ns + roadTier * 1.3, 0x5c3614, 0.45);
      this.strokeQuadratic(edge);

      // Inner ochre/gold highway
      const roadColor = roadTier >= 2 ? 0xffcb66 : edge.isGrandTrunk ? 0xe5a446 : 0xc78d4e;
      this.roadGraphics.lineStyle((edge.isGrandTrunk ? 3.5 : 2.3) * ns + roadTier * 0.8, roadColor, 0.9);
      this.strokeQuadratic(edge);

      // Shaded banyan tree dots along upgraded roads
      if (roadTier >= 1) {
        const steps = 6 + roadTier * 2;
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const pt = this.evalEdgePoint(edge, t);
          const offset = (i % 2 === 0 ? 1 : -1) * (8.5 * ns);
          this.roadGraphics.fillStyle(0x2f6b3c, 0.82);
          this.roadGraphics.fillCircle(pt.x + offset * 0.5, pt.y + offset, (3.2 + roadTier * 0.5) * ns);
        }
      }
    }
  }

  private strokeQuadratic(edge: (typeof ROAD_EDGES)[number]): void {
    this.roadGraphics.beginPath();
    const steps = 22;
    for (let i = 0; i <= steps; i++) {
      const pt = this.evalEdgePoint(edge, i / steps);
      if (i === 0) this.roadGraphics.moveTo(pt.x, pt.y);
      else this.roadGraphics.lineTo(pt.x, pt.y);
    }
    this.roadGraphics.strokePath();
  }

  public syncFromSim(): void {
    const ns = this.getNodeScale();
    this.drawRoads();

    for (const cfg of PROVINCES) {
      const vis = this.provinceVisuals.get(cfg.id);
      if (!vis) continue;
      const p = this.sim.provinces[cfg.id];
      const isSelected = this.sim.selectedProvince === cfg.id;

      vis.selectRing.setVisible(isSelected);
      vis.pillarSprite.setVisible(p.levels.edicts > 0);
      vis.clinicSprite.setVisible(p.levels.clinics > 0);
      vis.academySprite.setVisible(p.levels.academy > 0);

      // Aura color reflects stability or Gupta academy shimmer
      if (p.levels.academy > 0) {
        vis.auraRing.setFillStyle(0x249ca1, 0.22);
        vis.auraRing.setStrokeStyle(2.5, 0x79e2e6, 0.8);
      } else if (p.stability < 35) {
        vis.auraRing.setFillStyle(0xb5382a, 0.22);
        vis.auraRing.setStrokeStyle(2, 0xe86454, 0.75);
      } else if (p.levels.edicts > 0) {
        vis.auraRing.setFillStyle(0xffb338, 0.16);
        vis.auraRing.setStrokeStyle(2, 0xffd37a, 0.65);
      } else {
        vis.auraRing.setFillStyle(0xc58b32, 0.1);
        vis.auraRing.setStrokeStyle(1.5, 0xe2c799, 0.35);
      }

      // Nameplate background
      vis.namePlateBg.clear();
      const plateW = Math.max(110, vis.nameText.width + 26);
      vis.namePlateBg.fillStyle(0x26160b, 0.86);
      vis.namePlateBg.fillRoundedRect(-plateW * 0.5, 22, plateW, 31, 7);
      vis.namePlateBg.lineStyle(1.4, isSelected ? 0xffcc5c : 0xc58b32, 0.9);
      vis.namePlateBg.strokeRoundedRect(-plateW * 0.5, 22, plateW, 31, 7);

      // Stability mini-bar
      const ratio = Phaser.Math.Clamp(p.stability / 100, 0, 1);
      const barColor = p.stability >= 75 ? 0x249ca1 : p.stability >= 45 ? 0xe68a1e : 0xc84333;
      vis.stabBarFill.setFillStyle(barColor, 1);
      vis.stabBarFill.width = Math.max(2, 52 * ratio);
      vis.stabLabel.setText(`${p.stability}%`);
      vis.stabLabel.setColor(p.stability < 35 ? '#ff9688' : p.stability >= 75 ? '#8ff2f2' : '#ffdf96');
    }

    // Move emissary target to active province
    const emCfg = PROVINCE_BY_ID[this.sim.emissaryProvince];
    const emPt = this.normToWorld(emCfg.nx, emCfg.ny);
    this.emissaryTarget.x = emPt.x + 30 * ns;
    this.emissaryTarget.y = emPt.y + 16 * ns;
  }

  private playInvestmentEffect(id: ProvinceId, key: InvestmentKey): void {
    const cfg = PROVINCE_BY_ID[id];
    const pt = this.normToWorld(cfg.nx, cfg.ny);

    const color = key === 'academy' ? 0x45d6dc : key === 'edicts' ? 0xffc84d : 0xf5a638;
    const ripple = this.add.circle(pt.x, pt.y, 18, color, 0.28).setDepth(22);
    ripple.setStrokeStyle(3, color, 0.95);
    this.tweens.add({
      targets: ripple,
      radius: key === 'edicts' ? 130 : 75,
      alpha: 0,
      duration: key === 'edicts' ? 750 : 480,
      ease: 'Cubic.easeOut',
      onComplete: () => ripple.destroy(),
    });

    const label =
      key === 'edicts'
        ? 'Pillar Edict Carved!'
        : key === 'academy'
          ? 'Gupta Academy Founded!'
          : key === 'clinics'
            ? '+Clinic Stability'
            : '+Shaded Highway';
    this.spawnFloatingText(pt.x, pt.y - 38, label, key === 'academy' ? '#8ff6fa' : '#ffe394');
  }

  private playSeasonTributePopups(totalTribute: number): void {
    for (const cfg of PROVINCES) {
      const pt = this.normToWorld(cfg.nx, cfg.ny);
      const trib = this.sim.getProvinceTribute(cfg.id);
      this.spawnFloatingText(pt.x, pt.y - 26, `+${trib}g`, '#ffd86b');
    }
    if (totalTribute > 0) {
      const mag = this.normToWorld(PROVINCE_BY_ID.magadha.nx, PROVINCE_BY_ID.magadha.ny);
      this.spawnFloatingText(mag.x, mag.y - 54, `Realm +${totalTribute} Gold`, '#fff2c2');
    }
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        stroke: '#261406',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(28);

    this.tweens.add({
      targets: t,
      y: y - 34,
      alpha: 0,
      duration: 1150,
      ease: 'Cubic.easeOut',
      onComplete: () => t.destroy(),
    });
  }

  private renderWeatherAndMotes(dt: number): void {
    this.rainGraphics.clear();
    this.ambientParticlesGraphics.clear();

    const viewW = this.scale.width;
    const viewH = this.scale.height;

    if (this.sim.getSeason() === 'Monsoon') {
      this.rainGraphics.fillStyle(0x10444d, 0.16);
      this.rainGraphics.fillRect(0, 0, viewW, viewH);
      this.rainGraphics.lineStyle(1.4, 0x9ce8ee, 0.52);
      for (const drop of this.raindrops) {
        drop.x -= drop.speed * 0.25 * dt;
        drop.y += drop.speed * dt;
        if (drop.y > viewH + 20) {
          drop.y = -20;
          drop.x = Math.random() * (viewW + 160);
        }
        if (drop.x < -20) {
          drop.x = viewW + 20;
        }
        this.rainGraphics.lineBetween(drop.x, drop.y, drop.x - drop.len * 0.25, drop.y + drop.len);
      }
    }

    // Gentle sunlit golden dust motes (richer in Era III Golden Age)
    const moteCount = this.sim.era === 3 ? this.goldMotes.length : 12;
    for (let i = 0; i < moteCount; i++) {
      const m = this.goldMotes[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < -10) {
        m.y = viewH + 10;
        m.x = Math.random() * viewW;
      }
      if (m.x < -10) m.x = viewW + 10;
      if (m.x > viewW + 10) m.x = -10;
      const color = this.sim.era === 3 && i % 3 === 0 ? 0x7ef0f5 : 0xffd67a;
      this.ambientParticlesGraphics.fillStyle(color, m.alpha);
      this.ambientParticlesGraphics.fillCircle(m.x, m.y, m.r);
    }
  }
}
