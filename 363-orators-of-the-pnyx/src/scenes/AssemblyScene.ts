import Phaser from 'phaser';
import { FactionId, GameStateSnapshot } from '../types';

interface CrowdMember {
  container: Phaser.GameObjects.Container;
  faction: FactionId;
  nx: number; // normalized 0..1 position
  ny: number;
  baseScale: number;
  phaseOffset: number;
  arm: Phaser.GameObjects.Graphics;
  isYes: boolean;
}

export class AssemblyScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private orator!: Phaser.GameObjects.Image;
  private urnGraphic!: Phaser.GameObjects.Graphics;
  private crowd: CrowdMember[] = [];
  private sunMotes: { g: Phaser.GameObjects.Arc; vx: number; vy: number; baseAlpha: number }[] = [];
  private elapsed = 0;
  private oratorGestureTimer = 0;
  private latestState: GameStateSnapshot | null = null;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'AssemblyScene' });
  }

  preload(): void {
    this.load.image('pnyx_bg', 'assets/backgrounds/pnyx_backdrop.png');
    this.load.image('orator', 'assets/sprites/orator.png');
    this.load.image('klepsydra', 'assets/sprites/klepsydra.png');
    this.load.image('ostrakon', 'assets/sprites/ostrakon.png');
  }

  create(): void {
    this.crowd = [];
    this.sunMotes = [];
    this.elapsed = 0;
    this.oratorGestureTimer = 0;

    // 1. Sunlit Pnyx Hill Backdrop
    this.bg = this.add.image(0, 0, 'pnyx_bg').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Warm Aegean Sunbeam Dust Motes
    for (let i = 0; i < 24; i++) {
      const mote = this.add
        .circle(
          Phaser.Math.Between(0, this.scale.width),
          Phaser.Math.Between(0, Math.round(this.scale.height * 0.65)),
          Phaser.Math.FloatBetween(1.5, 3.8),
          0xfdf2d0,
          0.35
        )
        .setDepth(2);
      this.sunMotes.push({
        g: mote,
        vx: Phaser.Math.FloatBetween(-10, -2),
        vy: Phaser.Math.FloatBetween(3, 10),
        baseAlpha: Phaser.Math.FloatBetween(0.18, 0.48),
      });
    }

    // 3. Central Bronze Voting Urn (Kados) near the Bema
    this.urnGraphic = this.add.graphics().setDepth(8);
    this.drawVotingUrn();

    // 4. Athenian Orator holding the Bronze Klepsydra at the Bema podium
    this.orator = this.add.image(0, 0, 'orator').setOrigin(0.5, 0.92).setDepth(12);

    // 5. Live Voting Assembly Crowd (36 Attic-vase citizens across terraced slopes)
    this.buildCrowd();

    // Responsive layout
    this.layoutScene(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
    });

    if (this.latestState) {
      this.syncState(this.latestState);
    }

    this.game.events.emit('assembly-scene-ready', this);
  }

  private drawVotingUrn(): void {
    const g = this.urnGraphic;
    g.clear();
    // Terracotta & bronze voting urn silhouette
    g.fillStyle(0x1b1612, 0.35);
    g.fillEllipse(0, 26, 46, 12);
    g.fillStyle(0x9b4623, 1);
    g.fillRoundedRect(-18, -12, 36, 36, 10);
    g.lineStyle(2.5, 0x1b1612, 1);
    g.strokeRoundedRect(-18, -12, 36, 36, 10);
    // Bronze rim
    g.fillStyle(0xe4b45c, 1);
    g.fillRoundedRect(-22, -18, 44, 9, 4);
    g.strokeRoundedRect(-22, -18, 44, 9, 4);
    // Greek key band
    g.fillStyle(0x1b1612, 1);
    g.fillRect(-17, 2, 34, 5);
    g.fillStyle(0xe4b45c, 1);
    for (let x = -14; x <= 10; x += 8) {
      g.fillRect(x, 3, 4, 3);
    }
  }

  private buildCrowd(): void {
    const factionOrder: FactionId[] = ['merchants', 'sailors', 'farmers'];
    const factionColors: Record<FactionId, number> = {
      merchants: 0xe4b45c,
      sailors: 0x2e6f9e,
      farmers: 0xc85a32,
    };

    // 3 rows of 12 citizens seated on the rocky Pnyx terraces (center-right)
    const rows = [
      { count: 12, ny: 0.56, scale: 0.72, xMin: 0.37, xMax: 0.80 },
      { count: 12, ny: 0.63, scale: 0.86, xMin: 0.35, xMax: 0.83 },
      { count: 12, ny: 0.71, scale: 1.0, xMin: 0.34, xMax: 0.86 },
    ];

    let idx = 0;
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let c = 0; c < row.count; c++) {
        const t = c / (row.count - 1);
        // Group visually into 3 faction blocs (left: Merchants, center: Sailors, right: Farmers)
        const fIdx = Math.min(2, Math.floor(t * 3));
        const faction = factionOrder[fIdx];
        const color = factionColors[faction];

        const container = this.add.container(0, 0).setDepth(5 + r);

        // Attic-vase stylized citizen figure
        const body = this.add.graphics();
        // Shadow
        body.fillStyle(0x1b1612, 0.25);
        body.fillEllipse(0, 2, 22, 7);
        // Tunic / Chiton
        body.fillStyle(color, 1);
        body.fillRoundedRect(-10, -28, 20, 28, 6);
        body.lineStyle(2, 0x1b1612, 1);
        body.strokeRoundedRect(-10, -28, 20, 28, 6);
        // Cream shoulder drape
        body.fillStyle(0xf5efe2, 0.92);
        body.fillTriangle(-9, -27, 8, -27, -9, -11);
        body.lineStyle(1.5, 0x1b1612, 1);
        body.strokeTriangle(-9, -27, 8, -27, -9, -11);
        // Head & dark Attic beard/hair
        body.fillStyle(0xd99b6c, 1);
        body.fillCircle(0, -36, 7.5);
        body.lineStyle(2, 0x1b1612, 1);
        body.strokeCircle(0, -36, 7.5);
        body.fillStyle(0x1b1612, 1);
        body.fillEllipse(0, -40, 14, 6);

        const arm = this.add.graphics();
        this.drawCitizenArm(arm, false, color);

        container.add([body, arm]);

        const jitterX = ((idx * 17) % 11 - 5) * 0.002;
        const jitterY = ((idx * 13) % 7 - 3) * 0.003;

        this.crowd.push({
          container,
          faction,
          nx: row.xMin + t * (row.xMax - row.xMin) + jitterX,
          ny: row.ny + jitterY,
          baseScale: row.scale,
          phaseOffset: idx * 0.45,
          arm,
          isYes: idx % 2 === 0,
        });
        idx++;
      }
    }
  }

  private drawCitizenArm(g: Phaser.GameObjects.Graphics, raised: boolean, color: number): void {
    g.clear();
    if (raised) {
      // Raised voting hand (cheirotonia — show of hands on the Pnyx!)
      g.lineStyle(4, 0x1b1612, 1);
      g.beginPath();
      g.moveTo(8, -22);
      g.lineTo(14, -44);
      g.strokePath();
      g.lineStyle(2.5, 0xd99b6c, 1);
      g.beginPath();
      g.moveTo(8, -22);
      g.lineTo(14, -44);
      g.strokePath();
      // White voting pebble / raised palm highlight
      g.fillStyle(0xf5efe2, 1);
      g.fillCircle(14, -46, 3.2);
      g.lineStyle(1.5, 0x1b1612, 1);
      g.strokeCircle(14, -46, 3.2);
    } else {
      // Resting arm
      g.lineStyle(4, 0x1b1612, 1);
      g.beginPath();
      g.moveTo(8, -22);
      g.lineTo(12, -10);
      g.strokePath();
      g.lineStyle(2.2, color, 1);
      g.beginPath();
      g.moveTo(8, -22);
      g.lineTo(12, -10);
      g.strokePath();
    }
  }

  private layoutScene(width: number, height: number): void {
    if (!this.bg || !this.orator) return;

    // Cover-fit background
    const scaleX = width / this.bg.width;
    const scaleY = height / this.bg.height;
    const coverScale = Math.max(scaleX, scaleY);
    this.bg.setPosition(width * 0.5, height * 0.5).setScale(coverScale);

    // Position Orator on the left Bema stone podium
    const oratorScale = Phaser.Math.Clamp((height * 0.46) / 512, 0.34, 0.82);
    this.orator.setPosition(width * 0.16, height * 0.72).setScale(oratorScale);

    // Position Bronze Voting Urn between orator and crowd
    const urnScale = Phaser.Math.Clamp(height / 720, 0.65, 1.15);
    this.urnGraphic.setPosition(width * 0.28, height * 0.66).setScale(urnScale);

    // Position live Assembly Crowd on the rocky terraces
    const crowdGlobalScale = Phaser.Math.Clamp(height / 720, 0.58, 1.12);
    for (const m of this.crowd) {
      m.container.setPosition(width * m.nx, height * m.ny);
      m.container.setScale(m.baseScale * crowdGlobalScale);
    }
  }

  syncState(state: GameStateSnapshot): void {
    this.latestState = state;
    if (!this.crowd.length) return;

    const factionColors: Record<FactionId, number> = {
      merchants: 0xe4b45c,
      sailors: 0x2e6f9e,
      farmers: 0xc85a32,
    };

    const yesRatio = state.projectedYesPct / 100;
    const yesCount = Math.round(this.crowd.length * yesRatio);

    this.crowd.forEach((m, i) => {
      const f = state.factions[m.faction];
      // Deterministic mix so each faction reflects its own support + bill bias
      const isYes =
        state.phase === 'deliberation' || state.phase === 'result'
          ? i < yesCount
          : f.support >= 52;
      if (m.isYes !== isYes) {
        m.isYes = isYes;
        this.drawCitizenArm(m.arm, isYes, factionColors[m.faction]);
      }
      m.container.setAlpha(f.exiledSeasons > 0 ? 0.55 : 1.0);
    });
  }

  triggerOratorGesture(): void {
    this.oratorGestureTimer = 0.65;
  }

  launchVotePebbles(passed: boolean): void {
    if (!this.urnGraphic) return;
    const targetX = this.urnGraphic.x;
    const targetY = this.urnGraphic.y - 16;

    // Launch 18 flying voting pebbles (white for YES, dark obsidian for NO) from crowd to urn
    const sampleStep = Math.max(1, Math.floor(this.crowd.length / 18));
    for (let i = 0; i < this.crowd.length; i += sampleStep) {
      const m = this.crowd[i];
      const pebbleColor = m.isYes ? 0xf7f1e3 : 0x2b211a;
      const p = this.add
        .circle(m.container.x, m.container.y - 34, 4.5, pebbleColor, 1)
        .setStrokeStyle(1.5, 0x1b1612)
        .setDepth(20);

      const midX = (m.container.x + targetX) * 0.5;
      const midY = Math.min(m.container.y, targetY) - Phaser.Math.Between(55, 115);

      this.tweens.add({
        targets: p,
        x: targetX + Phaser.Math.Between(-10, 10),
        y: targetY,
        duration: Phaser.Math.Between(380, 650),
        delay: Phaser.Math.Between(0, 220),
        ease: 'Quad.easeIn',
        onUpdate: (tw) => {
          const prog = tw.progress;
          // Parabolic arc overlay
          const arcOffset = Math.sin(prog * Math.PI) * (midY - targetY) * 0.45;
          p.y += arcOffset * 0.04;
        },
        onComplete: () => {
          p.destroy();
        },
      });
    }

    // Floating vote banner pulse above urn
    const label = this.add
      .text(targetX, targetY - 36, passed ? 'PASSED!' : 'REJECTED!', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: passed ? '#F5EFE2' : '#FFD4CC',
        backgroundColor: passed ? '#4B7A34' : '#9E2A2B',
        padding: { x: 10, y: 4 },
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.tweens.add({
      targets: label,
      y: targetY - 82,
      alpha: 0,
      duration: 1150,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    });
  }

  launchOstrakaShards(banished: boolean): void {
    if (!this.urnGraphic) return;
    const targetX = this.urnGraphic.x;
    const targetY = this.urnGraphic.y - 14;

    for (let i = 0; i < 12; i++) {
      const m = this.crowd[(i * 3) % this.crowd.length];
      const shard = this.add
        .image(m.container.x, m.container.y - 30, 'ostrakon')
        .setScale(0.14)
        .setDepth(22);

      this.tweens.add({
        targets: shard,
        x: targetX + Phaser.Math.Between(-14, 14),
        y: targetY,
        angle: Phaser.Math.Between(-240, 240),
        duration: Phaser.Math.Between(420, 720),
        delay: i * 30,
        ease: 'Quad.easeIn',
        onComplete: () => shard.destroy(),
      });
    }

    if (banished) {
      this.cameras.main.shake(260, 0.006);
    }
  }

  triggerSpartanShake(): void {
    this.cameras.main.shake(320, 0.008);
  }

  stepSimulation(dtSeconds: number): void {
    this.elapsed += dtSeconds;

    // Gentle Orator breathing + gesture bounce
    if (this.orator) {
      const baseY = this.scale.height * 0.72;
      const breathe = Math.sin(this.elapsed * 2.2) * 2.5;
      let gestureBounce = 0;
      if (this.oratorGestureTimer > 0) {
        this.oratorGestureTimer = Math.max(0, this.oratorGestureTimer - dtSeconds);
        gestureBounce = -Math.sin((this.oratorGestureTimer / 0.65) * Math.PI) * 14;
      }
      this.orator.y = baseY + breathe + gestureBounce;
    }

    // Live crowd bobbing
    const h = this.scale.height;
    for (const m of this.crowd) {
      const bobSpeed = m.isYes ? 4.4 : 2.1;
      const bobAmp = m.isYes ? 3.2 : 1.2;
      m.container.y = h * m.ny + Math.sin(this.elapsed * bobSpeed + m.phaseOffset) * bobAmp;
    }

    // Sunbeam motes drift
    for (const sm of this.sunMotes) {
      sm.g.x += sm.vx * dtSeconds;
      sm.g.y += sm.vy * dtSeconds;
      sm.g.alpha = sm.baseAlpha + Math.sin(this.elapsed * 1.8 + sm.g.x * 0.02) * 0.14;
      if (sm.g.x < -10) sm.g.x = this.scale.width + 10;
      if (sm.g.y > this.scale.height * 0.72) {
        sm.g.y = -8;
        sm.g.x = Phaser.Math.Between(0, this.scale.width);
      }
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }
}
