import Phaser from 'phaser';
import type { PyramidSim } from './sim';
import type { SimSnapshot, SiteId } from './types';

const WORLD_W = 2048;
const WORLD_H = 1024;

interface SiteVisual {
  id: SiteId;
  x: number;
  y: number;
  sprite: Phaser.GameObjects.Image;
  halo: Phaser.GameObjects.Ellipse;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
}

interface WorkerHauler {
  route: 'quarry' | 'harbor' | 'bakery';
  sprite: Phaser.GameObjects.Image;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  t: number;
  dir: 1 | -1;
  speed: number;
  phase: number;
}

interface BargeVisual {
  id: number;
  sprite: Phaser.GameObjects.Image;
  wake: Phaser.GameObjects.Ellipse;
  cargoText: Phaser.GameObjects.Text;
}

export class GizaScene extends Phaser.Scene {
  private sim!: PyramidSim;
  private onReadyCallback?: () => void;
  private onSiteClicked?: (site: SiteId) => void;

  private sites: Map<SiteId, SiteVisual> = new Map();
  private pyramidSprite!: Phaser.GameObjects.Image;
  private architectSprite!: Phaser.GameObjects.Image;
  private campSprite!: Phaser.GameObjects.Image;
  private campBadgeBg!: Phaser.GameObjects.Rectangle;
  private campBadgeText!: Phaser.GameObjects.Text;

  private haulers: WorkerHauler[] = [];
  private bargeVisuals: Map<number, BargeVisual> = new Map();

  private floodOverlay!: Phaser.GameObjects.Graphics;
  private sandstormOverlay!: Phaser.GameObjects.Rectangle;
  private sandStreaks: Phaser.GameObjects.Rectangle[] = [];
  private dustParticles: Array<{
    obj: Phaser.GameObjects.Arc;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
  }> = [];

  private lastSnap: SimSnapshot | null = null;
  private animTime = 0;
  private dustTimer = 0;

  constructor() {
    super({ key: 'GizaScene' });
  }

  configure(
    sim: PyramidSim,
    opts: { onReady?: () => void; onSiteClicked?: (site: SiteId) => void }
  ): void {
    this.sim = sim;
    this.onReadyCallback = opts.onReady;
    this.onSiteClicked = opts.onSiteClicked;
  }

  preload(): void {
    this.load.image('bg_giza', 'assets/backgrounds/giza_plateau.png');
    this.load.spritesheet('pyramid_stepped', 'assets/sprites/pyramid_stepped_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.image('pyramid_smooth', 'assets/sprites/pyramid_smooth.png');
    this.load.image('quarry', 'assets/sprites/quarry.png');
    this.load.image('bakery', 'assets/sprites/bakery.png');
    this.load.image('harbor', 'assets/sprites/harbor.png');
    this.load.image('camp', 'assets/sprites/camp.png');
    this.load.image('barge', 'assets/sprites/barge.png');
    this.load.image('architect', 'assets/sprites/architect.png');
    this.load.image('worker_team', 'assets/sprites/worker_team.png');
  }

  create(): void {
    this.sites.clear();
    this.haulers = [];
    this.bargeVisuals.clear();
    this.sandStreaks = [];
    this.dustParticles = [];
    this.animTime = 0;
    this.dustTimer = 0;

    // 1. Background terrain
    const bg = this.add.image(WORLD_W / 2, WORLD_H / 2, 'bg_giza');
    bg.setDisplaySize(WORLD_W, WORLD_H);
    bg.setDepth(0);

    // Subtle dusty hauling trails drawn directly onto the plateau
    const trails = this.add.graphics();
    trails.setDepth(2);
    trails.lineStyle(18, 0xc9a05d, 0.34);
    trails.beginPath();
    trails.moveTo(500, 355);
    trails.lineTo(940, 470);
    trails.moveTo(1430, 640);
    trails.lineTo(1030, 485);
    trails.moveTo(580, 650);
    trails.lineTo(880, 760);
    trails.lineTo(950, 520);
    trails.strokePath();

    // 2. Flood water shimmer layer over the Nile & low quarry
    this.floodOverlay = this.add.graphics();
    this.floodOverlay.setDepth(3);
    this.floodOverlay.setAlpha(0);

    // 3. Interactive Isometric Buildings
    this.createSiteBuilding('quarry', 460, 325, 'quarry', 0.92, 'Quarry');
    this.createSiteBuilding('bakery', 515, 655, 'bakery', 0.90, 'Bakery');
    this.createSiteBuilding('harbor', 1465, 635, 'harbor', 0.90, 'Nile Harbor');

    // Pyramid Construction Site (center plateau)
    const pyrHalo = this.add
      .ellipse(965, 495, 360, 180, 0xffd978, 0.16)
      .setStrokeStyle(3, 0xffd978, 0.75)
      .setDepth(4);
    this.pyramidSprite = this.add
      .image(965, 435, 'pyramid_stepped', 0)
      .setScale(1.02)
      .setDepth(10)
      .setInteractive({ useHandCursor: true });
    this.pyramidSprite.on('pointerdown', () => this.onSiteClicked?.('pyramid'));

    const pyrBadgeBg = this.add
      .rectangle(965, 295, 168, 30, 0x22180f, 0.88)
      .setStrokeStyle(1.5, 0xeab949, 0.8)
      .setDepth(40);
    const pyrBadgeText = this.add
      .text(965, 295, 'Pyramid • 0%', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '15px',
        color: '#ffd978',
      })
      .setOrigin(0.5)
      .setDepth(41);

    this.sites.set('pyramid', {
      id: 'pyramid',
      x: 965,
      y: 435,
      sprite: this.pyramidSprite,
      halo: pyrHalo,
      badgeBg: pyrBadgeBg,
      badgeText: pyrBadgeText,
    });

    // Worker Camp (resting crews)
    this.campSprite = this.add.image(895, 775, 'camp').setScale(0.86).setDepth(14);
    this.campBadgeBg = this.add
      .rectangle(895, 682, 150, 26, 0x22180f, 0.84)
      .setStrokeStyle(1, 0xeab949, 0.65)
      .setDepth(38);
    this.campBadgeText = this.add
      .text(895, 682, 'Camp • 2 Resting', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '14px',
        color: '#f7ead1',
      })
      .setOrigin(0.5)
      .setDepth(39);

    // Master Chief Architect on Wooden Scaffold overlooking Nile & Pyramid
    this.architectSprite = this.add
      .image(1245, 565, 'architect')
      .setScale(0.52)
      .setDepth(22);

    // 4. Animated Worker Teams hauling limestone blocks
    this.createHauler('quarry', 540, 365, 835, 465, 0.14, 0.0);
    this.createHauler('harbor', 1375, 625, 1085, 495, 0.15, 0.45);
    this.createHauler('bakery', 605, 665, 830, 745, 0.12, 0.25);

    // 5. Sandstorm Surge visual layer (screen-covering dust & wind streaks)
    this.sandstormOverlay = this.add
      .rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W + 200, WORLD_H + 200, 0xd8923c, 0)
      .setDepth(55);
    for (let i = 0; i < 18; i++) {
      const streak = this.add
        .rectangle(
          Phaser.Math.Between(0, WORLD_W),
          Phaser.Math.Between(0, WORLD_H),
          Phaser.Math.Between(140, 340),
          Phaser.Math.Between(4, 10),
          0xf7d294,
          0
        )
        .setAngle(-14)
        .setDepth(56);
      this.sandStreaks.push(streak);
    }

    // 6. Responsive Camera Framing
    this.updateCameraLayout(this.scale.width, this.scale.height);
    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.updateCameraLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);

    // Wire sim events for floating feedback pops
    const onBargeArrived = (cargo: number) => {
      this.spawnFloatText(1465, 565, `+${cargo} Stone`, '#7ae596');
    };
    const onTierCompleted = (tier: number) => {
      this.spawnFloatText(965, 345, `Tier ${tier + 1} Raised!`, '#ffd978');
      this.cameras.main.shake(180, 0.0025);
    };
    const onInspection = (passed: boolean) => {
      this.spawnFloatText(
        1245,
        475,
        passed ? 'Royal Approval!' : 'Vizier Warning!',
        passed ? '#7ae596' : '#ff6b57'
      );
    };

    this.sim.on('bargeArrived', onBargeArrived);
    this.sim.on('tierCompleted', onTierCompleted);
    this.sim.on('inspectionResult', onInspection);

    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      this.sim.off('bargeArrived', onBargeArrived);
      this.sim.off('tierCompleted', onTierCompleted);
      this.sim.off('inspectionResult', onInspection);
    });

    this.applySnapshot(this.sim.getSnapshot());
    this.onReadyCallback?.();
  }

  private createSiteBuilding(
    id: SiteId,
    x: number,
    y: number,
    texture: string,
    scale: number,
    label: string
  ): void {
    const halo = this.add
      .ellipse(x, y + 36, 230, 118, 0xffd978, 0.12)
      .setStrokeStyle(3, 0xffd978, 0.65)
      .setDepth(4);
    const sprite = this.add
      .image(x, y, texture)
      .setScale(scale)
      .setDepth(12)
      .setInteractive({ useHandCursor: true });

    sprite.on('pointerdown', () => this.onSiteClicked?.(id));

    const badgeBg = this.add
      .rectangle(x, y - 92, 154, 28, 0x22180f, 0.86)
      .setStrokeStyle(1.2, 0xeab949, 0.7)
      .setDepth(38);
    const badgeText = this.add
      .text(x, y - 92, label, {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '14px',
        color: '#f7ead1',
      })
      .setOrigin(0.5)
      .setDepth(39);

    this.sites.set(id, { id, x, y, sprite, halo, badgeBg, badgeText });
  }

  private createHauler(
    route: 'quarry' | 'harbor' | 'bakery',
    ax: number,
    ay: number,
    bx: number,
    by: number,
    speed: number,
    startT: number
  ): void {
    const x = Phaser.Math.Linear(ax, bx, startT);
    const y = Phaser.Math.Linear(ay, by, startT);
    const sprite = this.add
      .image(x, y, 'worker_team')
      .setScale(0.36)
      .setDepth(18);
    this.haulers.push({
      route,
      sprite,
      ax,
      ay,
      bx,
      by,
      t: startT,
      dir: 1,
      speed,
      phase: startT * Math.PI * 2,
    });
  }

  private updateCameraLayout(width: number, height: number): void {
    const cam = this.cameras?.main;
    if (!cam || width <= 0 || height <= 0) return;
    // Cover viewport cleanly while keeping all 5 key worksites comfortably inside the frame
    const fitW = width / 1720;
    const fitH = height / 940;
    const coverW = width / WORLD_W;
    const coverH = height / WORLD_H;
    const zoom = Math.max(Math.min(fitW, fitH), Math.max(coverW, coverH) * 0.96);
    cam.setZoom(zoom);
    cam.centerOn(1015, 530);
  }

  private spawnFloatText(x: number, y: number, msg: string, color: string): void {
    const txt = this.add
      .text(x, y, msg, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '22px',
        color,
        stroke: '#1c1208',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(65);
    this.tweens.add({
      targets: txt,
      y: y - 54,
      alpha: 0,
      duration: 1500,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  applySnapshot(snap: SimSnapshot): void {
    this.lastSnap = snap;
    if (!this.pyramidSprite || !this.pyramidSprite.active) return;

    // Update Pyramid Visual (Stepped 4 stages or Smooth-Cased finale)
    if (snap.style === 'smooth' && snap.completionPct >= 95) {
      if (this.pyramidSprite.texture.key !== 'pyramid_smooth') {
        this.pyramidSprite.setTexture('pyramid_smooth');
      }
    } else {
      if (this.pyramidSprite.texture.key !== 'pyramid_stepped') {
        this.pyramidSprite.setTexture('pyramid_stepped', 0);
      }
      const frame =
        snap.completionPct >= 95
          ? 3
          : snap.completionPct >= 62
          ? 2
          : snap.completionPct >= 26
          ? 1
          : 0;
      if (this.pyramidSprite.frame.name !== String(frame)) {
        this.pyramidSprite.setFrame(frame);
      }
    }

    // Update Site Badges & Selection Halos
    const isFlood = snap.season === 'akhet' || snap.activeEvent.type === 'flood';
    const isSandstorm = snap.activeEvent.type === 'sandstorm';
    const showBadges = snap.screen === 'playing';

    for (const [id, vis] of this.sites.entries()) {
      const selected = snap.selectedSite === id && showBadges;
      vis.halo.setAlpha(selected ? 0.34 : 0.08);
      vis.halo.setStrokeStyle(selected ? 4 : 2, selected ? 0xffd978 : 0xeab949, selected ? 0.95 : 0.4);
      vis.badgeBg.setVisible(showBadges);
      vis.badgeText.setVisible(showBadges);

      if (id === 'quarry') {
        const tag = isSandstorm
          ? 'STORM HALT'
          : isFlood
          ? 'FLOODED'
          : `${snap.crews.quarry} Crews`;
        vis.badgeText.setText(`Quarry • ${tag}`);
        vis.badgeText.setColor(isSandstorm || isFlood ? '#ffad42' : '#f7ead1');
      } else if (id === 'harbor') {
        const tag = isSandstorm
          ? 'STORM HALT'
          : isFlood
          ? `${snap.crews.harbor} Crews (+Fast)`
          : `${snap.crews.harbor} Crews`;
        vis.badgeText.setText(`Harbor • ${tag}`);
        vis.badgeText.setColor(isFlood ? '#7ae5ff' : isSandstorm ? '#ffad42' : '#f7ead1');
      } else if (id === 'bakery') {
        const tag = snap.emergencyRations ? 'SEED RATION' : `${snap.crews.bakery} Crews`;
        vis.badgeText.setText(`Bakery • ${tag}`);
        vis.badgeText.setColor(snap.emergencyRations ? '#ffad42' : '#f7ead1');
      } else if (id === 'pyramid') {
        const tag = snap.haulersHalted ? 'HALTED!' : `${snap.completionPct}%`;
        vis.badgeText.setText(`Pyramid • ${tag}`);
        vis.badgeText.setColor(snap.haulersHalted ? '#ff6b57' : '#ffd978');
        const badgeY = snap.completionPct >= 62 ? 270 : snap.completionPct >= 26 ? 300 : 335;
        vis.badgeBg.setY(badgeY);
        vis.badgeText.setY(badgeY);
      }

      const fittedW = Math.max(146, Math.ceil(vis.badgeText.width) + 24);
      vis.badgeBg.setSize(fittedW, 28);
    }

    if (this.campBadgeText) {
      this.campBadgeBg.setVisible(showBadges);
      this.campBadgeText.setVisible(showBadges);
      this.campBadgeText.setText(`Camp • ${snap.restingCrews} Resting`);
    }

    // Sync Nile Barges
    const activeIds = new Set<number>();
    for (const b of snap.barges) {
      activeIds.add(b.id);
      let vis = this.bargeVisuals.get(b.id);
      if (!vis) {
        const wake = this.add
          .ellipse(0, 0, 128, 42, 0xffffff, 0.25)
          .setAngle(-28)
          .setDepth(15);
        const sprite = this.add
          .image(0, 0, 'barge')
          .setScale(0.46)
          .setDepth(16)
          .setInteractive({ useHandCursor: true });
        sprite.on('pointerdown', () => this.onSiteClicked?.('harbor'));
        const cargoText = this.add
          .text(0, 0, `+${b.cargo}`, {
            fontFamily: 'VarelaRound, sans-serif',
            fontSize: '13px',
            color: '#fff4d2',
            stroke: '#1b140d',
            strokeThickness: 3,
          })
          .setOrigin(0.5)
          .setDepth(26);
        vis = { id: b.id, sprite, wake, cargoText };
        this.bargeVisuals.set(b.id, vis);
      }

      // River path centered in turquoise Nile channel: (2050, 445) -> harbor (1570, 735) -> exit (980, 1055)
      const p = b.progress;
      let bx: number;
      let by: number;
      if (p <= 1.0) {
        bx = Phaser.Math.Linear(2050, 1570, p);
        by = Phaser.Math.Linear(445, 735, p);
      } else {
        bx = Phaser.Math.Linear(1570, 980, p - 1.0);
        by = Phaser.Math.Linear(735, 1055, p - 1.0);
      }
      const bob = Math.sin(this.animTime * 3.4 + b.id * 1.7) * 4;
      vis.sprite.setPosition(bx, by + bob);
      vis.wake.setPosition(bx + 18, by + 22 + bob * 0.5);
      vis.cargoText.setPosition(bx, by - 46 + bob);
      vis.cargoText.setVisible(!b.delivered && snap.screen === 'playing');
    }

    for (const [id, vis] of this.bargeVisuals.entries()) {
      if (!activeIds.has(id)) {
        vis.sprite.destroy();
        vis.wake.destroy();
        vis.cargoText.destroy();
        this.bargeVisuals.delete(id);
      }
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    // Step simulation
    this.sim.step(dt);
    const snap = this.sim.getSnapshot();
    this.applySnapshot(snap);

    // Subtle breathing / inspection bob for Chief Architect on scaffold
    if (this.architectSprite) {
      this.architectSprite.y = 565 + Math.sin(this.animTime * 2.1) * 1.5;
    }

    // Animate Worker Hauler Teams
    const isSandstorm = snap.activeEvent.type === 'sandstorm';
    const isFlood = snap.season === 'akhet' || snap.activeEvent.type === 'flood';
    const simRunning = snap.screen === 'playing' && !snap.paused;
    const speedMult = simRunning ? snap.speedMultiplier : 0.45;

    for (const h of this.haulers) {
      const crewCount =
        h.route === 'quarry'
          ? snap.crews.quarry
          : h.route === 'harbor'
          ? snap.crews.harbor
          : snap.crews.bakery;
      const outdoorHalted = h.route !== 'bakery' && (isSandstorm || snap.rations <= 0.2);
      const active =
        snap.screen === 'title' || (simRunning && crewCount > 0 && !outdoorHalted);

      h.sprite.setVisible(crewCount > 0 || snap.screen === 'title');

      if (active) {
        h.t += dt * h.speed * speedMult * h.dir;
        if (h.t >= 1) {
          h.t = 1;
          h.dir = -1;
        } else if (h.t <= 0) {
          h.t = 0;
          h.dir = 1;
        }
        const x = Phaser.Math.Linear(h.ax, h.bx, h.t);
        const y = Phaser.Math.Linear(h.ay, h.by, h.t);
        const stepBob = Math.abs(Math.sin(this.animTime * 8.5 + h.phase)) * 4.5;
        h.sprite.setPosition(x, y - stepBob);

        // Worker sprite faces left-down naturally; flip horizontally when moving right
        const movingRight = (h.bx - h.ax) * h.dir > 0;
        h.sprite.setFlipX(movingRight);

        // Spawn tiny golden dust puffs behind active haulers
        this.dustTimer += dt;
        if (this.dustTimer > 0.35 && this.dustParticles.length < 18) {
          this.dustTimer = 0;
          const puff = this.add
            .circle(x, y + 14, Phaser.Math.Between(3, 6), 0xe6c78c, 0.55)
            .setDepth(17);
          this.dustParticles.push({
            obj: puff,
            vx: Phaser.Math.FloatBetween(-14, 14),
            vy: Phaser.Math.FloatBetween(-16, -6),
            life: 0,
            maxLife: 0.7,
          });
        }
      }
    }

    // Update dust particles
    for (let i = this.dustParticles.length - 1; i >= 0; i--) {
      const p = this.dustParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.obj.destroy();
        this.dustParticles.splice(i, 1);
      } else {
        p.obj.x += p.vx * dt;
        p.obj.y += p.vy * dt;
        p.obj.setAlpha(0.55 * (1 - p.life / p.maxLife));
      }
    }

    // Nile Flood Visual Overlay (shimmering blue water edge & quarry flood puddle)
    this.floodOverlay.clear();
    if (isFlood) {
      const pulse = 0.22 + Math.sin(this.animTime * 3.0) * 0.06;
      this.floodOverlay.fillStyle(0x2fb5db, pulse);
      this.floodOverlay.fillEllipse(460, 355, 190, 92); // Low quarry flooded pool
      this.floodOverlay.lineStyle(18, 0x6ce0ff, pulse * 0.85);
      this.floodOverlay.beginPath();
      this.floodOverlay.moveTo(2040, 410);
      this.floodOverlay.lineTo(940, 1020);
      this.floodOverlay.strokePath();
      this.floodOverlay.setAlpha(1);
    } else {
      this.floodOverlay.setAlpha(0);
    }

    // Sandstorm Surge Visual Overlay
    if (isSandstorm) {
      this.sandstormOverlay.setAlpha(0.32 + Math.sin(this.animTime * 7) * 0.05);
      for (const s of this.sandStreaks) {
        s.setAlpha(0.45);
        s.x -= dt * 980;
        s.y += dt * 240;
        if (s.x < -220 || s.y > WORLD_H + 120) {
          s.x = Phaser.Math.Between(WORLD_W - 100, WORLD_W + 300);
          s.y = Phaser.Math.Between(-150, WORLD_H - 120);
        }
      }
    } else {
      this.sandstormOverlay.setAlpha(0);
      for (const s of this.sandStreaks) {
        s.setAlpha(0);
      }
    }
  }
}
