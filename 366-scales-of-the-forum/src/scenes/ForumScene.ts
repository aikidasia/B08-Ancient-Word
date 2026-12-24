import Phaser from 'phaser';
import type { ForumSimulation } from '../systems/simulation';
import type { ForumReaction, SimulationState } from '../types';

export class ForumScene extends Phaser.Scene {
  private sim!: ForumSimulation;
  private bg!: Phaser.GameObjects.Image;
  private skyTint!: Phaser.GameObjects.Rectangle;
  private dictatorAura!: Phaser.GameObjects.Arc;

  private magistrate!: Phaser.GameObjects.Image;
  private senator!: Phaser.GameObjects.Image;
  private tribune!: Phaser.GameObjects.Image;
  private consulLeft!: Phaser.GameObjects.Image;
  private consulRight!: Phaser.GameObjects.Image;

  private shadows: Phaser.GameObjects.Ellipse[] = [];
  private dustMotes: Array<{ g: Phaser.GameObjects.Arc; vx: number; vy: number; baseAlpha: number }> = [];

  // Live animated Bronze Scales of the Forum
  private scalesContainer!: Phaser.GameObjects.Container;
  private scalesBeam!: Phaser.GameObjects.Graphics;
  private leftPanContainer!: Phaser.GameObjects.Container;
  private rightPanContainer!: Phaser.GameObjects.Container;
  private balanceGlow!: Phaser.GameObjects.Arc;
  private currentTilt = 0;
  private targetTilt = 0;

  private elapsed = 0;
  private isDictatorSprite = false;

  private onStateBound!: (s: SimulationState) => void;
  private onReactionBound!: (r: ForumReaction) => void;
  private onResizeBound!: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super('ForumScene');
  }

  init(data: { sim: ForumSimulation }): void {
    this.sim = data.sim;
    this.elapsed = 0;
    this.currentTilt = 0;
    this.targetTilt = 0;
    this.isDictatorSprite = false;
  }

  preload(): void {
    this.load.image('roman_forum', 'assets/backgrounds/roman_forum.png');
    this.load.image('magistrate', 'assets/sprites/magistrate.png');
    this.load.image('magistrate_dictator', 'assets/sprites/magistrate_dictator.png');
    this.load.image('senator', 'assets/sprites/senator.png');
    this.load.image('tribune', 'assets/sprites/tribune.png');
    this.load.image('consul', 'assets/sprites/consul.png');
    this.load.image('scales_emblem', 'assets/sprites/scales_emblem.png');
  }

  create(): void {
    this.bg = this.add.image(0, 0, 'roman_forum').setOrigin(0.5, 0.5).setDepth(0);

    // Subtle atmospheric sunlight / storm-dusk overlay as Autocracy Drift rises
    this.skyTint = this.add
      .rectangle(0, 0, 1280, 720, 0x6b1420, 0)
      .setOrigin(0.5, 0.5)
      .setDepth(1);

    // Ground shadows
    this.shadows = [];
    for (let i = 0; i < 5; i++) {
      this.shadows.push(this.add.ellipse(0, 0, 90, 22, 0x1e140c, 0.34).setDepth(3));
    }

    // Dictator aura behind the Magistrate
    this.dictatorAura = this.add
      .circle(0, 0, 88, 0x8e1e23, 0)
      .setDepth(4);

    // Dual Consuls flanking the upper Rostra
    this.consulLeft = this.add.image(0, 0, 'consul').setOrigin(0.5, 0.96).setDepth(5);
    this.consulRight = this.add
      .image(0, 0, 'consul')
      .setOrigin(0.5, 0.96)
      .setFlipX(true)
      .setDepth(5);

    // Patrician Senator (left) & Plebeian Tribune (right)
    this.senator = this.add.image(0, 0, 'senator').setOrigin(0.5, 0.96).setDepth(6);
    this.tribune = this.add.image(0, 0, 'tribune').setOrigin(0.5, 0.96).setDepth(6);

    // Magistrate standing prominently on the Rostra
    this.magistrate = this.add.image(0, 0, 'magistrate').setOrigin(0.5, 0.96).setDepth(8);

    // Build live animated Scales of the Forum
    this.createAnimatedScales();

    // Floating sunlit Mediterranean dust motes
    this.dustMotes = [];
    for (let i = 0; i < 22; i++) {
      const mote = this.add
        .circle(
          Phaser.Math.Between(0, this.scale.width),
          Phaser.Math.Between(0, this.scale.height),
          Phaser.Math.FloatBetween(1.5, 3.2),
          0xffe6a8,
          Phaser.Math.FloatBetween(0.15, 0.45)
        )
        .setDepth(9);
      this.dustMotes.push({
        g: mote,
        vx: Phaser.Math.FloatBetween(5, 16),
        vy: Phaser.Math.FloatBetween(-6, 4),
        baseAlpha: mote.alpha,
      });
    }

    this.layoutScene(this.scale.width, this.scale.height);

    // Subscribe to simulation and resize events
    this.onStateBound = (s) => this.syncFromState(s);
    this.onReactionBound = (r) => this.playReaction(r);
    this.onResizeBound = (size) => this.layoutScene(size.width, size.height);

    this.sim.on('state-change', this.onStateBound);
    this.sim.on('forum-reaction', this.onReactionBound);
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      this.sim.off('state-change', this.onStateBound);
      this.sim.off('forum-reaction', this.onReactionBound);
      this.scale.off('resize', this.onResizeBound);
    });

    this.syncFromState(this.sim.state);
  }

  private createAnimatedScales(): void {
    this.scalesContainer = this.add.container(0, 0).setDepth(7);

    this.balanceGlow = this.add.circle(0, -40, 62, 0xf2c96b, 0.16);
    this.scalesContainer.add(this.balanceGlow);

    // Central marble pillar + bronze finial
    const pillar = this.add.graphics();
    pillar.fillStyle(0xede1ca, 1);
    pillar.lineStyle(2, 0x5c4427, 1);
    pillar.fillRoundedRect(-24, 18, 48, 22, 4);
    pillar.strokeRoundedRect(-24, 18, 48, 22, 4);
    pillar.fillStyle(0xb5863d, 1);
    pillar.fillRect(-5, -52, 10, 72);
    pillar.strokeRect(-5, -52, 10, 72);
    pillar.fillStyle(0xdcb056, 1);
    pillar.fillCircle(0, -56, 9);
    pillar.strokeCircle(0, -56, 9);
    this.scalesContainer.add(pillar);

    // Tilting bronze beam
    this.scalesBeam = this.add.graphics();
    this.scalesBeam.setPosition(0, -48);
    this.scalesBeam.fillStyle(0xc99642, 1);
    this.scalesBeam.lineStyle(2, 0x4d3518, 1);
    this.scalesBeam.fillRoundedRect(-76, -4, 152, 8, 4);
    this.scalesBeam.strokeRoundedRect(-76, -4, 152, 8, 4);
    this.scalesBeam.fillStyle(0xf0c96b, 1);
    this.scalesBeam.fillCircle(-72, 0, 5);
    this.scalesBeam.fillCircle(72, 0, 5);
    this.scalesContainer.add(this.scalesBeam);

    // Left Pan (Senate)
    this.leftPanContainer = this.createScalePan('SENATE', 0x7b2869);
    // Right Pan (Plebs)
    this.rightPanContainer = this.createScalePan('PLEBS', 0xb64926);
    this.scalesContainer.add([this.leftPanContainer, this.rightPanContainer]);
  }

  private createScalePan(label: string, accentColor: number): Phaser.GameObjects.Container {
    const c = this.add.container(0, 0);
    const g = this.add.graphics();
    g.lineStyle(2, 0x7a5726, 1);
    g.lineBetween(0, 0, -22, 34);
    g.lineBetween(0, 0, 22, 34);
    g.fillStyle(0xc89543, 1);
    g.lineStyle(2, 0x4d3518, 1);
    g.fillEllipse(0, 36, 52, 14);
    g.strokeEllipse(0, 36, 52, 14);
    g.fillStyle(accentColor, 0.92);
    g.fillCircle(0, 33, 8);
    c.add(g);

    const txt = this.add
      .text(0, 50, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fff8e8',
        stroke: '#2a1d12',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);
    c.add(txt);
    return c;
  }

  private layoutScene(w: number, h: number): void {
    const cx = w * 0.5;
    // Shift focal stage slightly upward so the bottom Law Drafting Deck never obscures the characters
    const stageY = h * 0.56;

    // Cover scaling for Roman Forum backdrop with slight overscan so no edge gaps ever appear
    const bgScale = Math.max(w / 2048, h / 1024) * 1.04;
    this.bg.setPosition(cx, h * 0.5).setScale(bgScale);
    this.skyTint.setPosition(cx, h * 0.5).setSize(w, h);

    // Character scale relative to viewport height
    const charScale = Phaser.Math.Clamp(h / 1200, 0.34, 0.72);
    const spread = Math.min(w * 0.34, 380);

    // Magistrate center-front on the Rostra
    this.magistrate.setPosition(cx, stageY + 26 * charScale).setScale(charScale * 1.04);

    // Dual Consuls flanking slightly behind
    this.consulLeft
      .setPosition(cx - spread * 0.52, stageY + 2 * charScale)
      .setScale(charScale * 0.92);
    this.consulRight
      .setPosition(cx + spread * 0.52, stageY + 2 * charScale)
      .setScale(charScale * 0.92);

    // Patrician Senator on left, Plebeian Tribune on right
    this.senator.setPosition(cx - spread * 0.98, stageY + 20 * charScale).setScale(charScale);
    this.tribune.setPosition(cx + spread * 0.98, stageY + 20 * charScale).setScale(charScale);

    // Position shadows beneath each character
    const chars = [this.magistrate, this.consulLeft, this.consulRight, this.senator, this.tribune];
    chars.forEach((ch, idx) => {
      this.shadows[idx]
        .setPosition(ch.x, ch.y - 4)
        .setDisplaySize(96 * ch.scaleX, 22 * ch.scaleY);
    });

    this.dictatorAura.setPosition(this.magistrate.x, this.magistrate.y - 120 * charScale);
    this.dictatorAura.setScale(charScale * 1.15);

    // Live Bronze Scales centered cleanly above the Magistrate and Rostra
    const scalesScale = Phaser.Math.Clamp(h / 860, 0.52, 0.84);
    this.scalesContainer.setPosition(cx, Math.max(96, h * 0.20)).setScale(scalesScale);
  }

  private syncFromState(s: SimulationState): void {
    // Tilt scales based on Senate Influence (left) vs Plebeian Trust (right)
    const diff = s.meters.plebs - s.meters.senate; // positive -> right pan heavier
    this.targetTilt = Phaser.Math.Clamp(diff * 0.0085, -0.34, 0.34);

    // Shift atmosphere toward stormy crimson dusk as maxStability erodes
    const erosion = (100 - s.meters.maxStability) / 100;
    this.skyTint.setAlpha(erosion * 0.34);

    // Transform Magistrate into Dictator sprite when Autocracy Level >= 2
    const wantDictator = s.autocracyLevel >= 2;
    if (wantDictator !== this.isDictatorSprite) {
      this.isDictatorSprite = wantDictator;
      this.magistrate.setTexture(wantDictator ? 'magistrate_dictator' : 'magistrate');
      if (wantDictator) {
        this.cameras.main.shake(260, 0.006);
      }
    }

    this.dictatorAura.setAlpha(s.autocracyLevel >= 2 ? 0.32 : s.autocracyLevel === 1 ? 0.14 : 0);

    // Glow green/gold when balanced, red when critically tilted
    const balanced = Math.abs(diff) <= 15 && s.meters.stability >= 50;
    this.balanceGlow.setFillStyle(
      s.autocracyLevel >= 2 ? 0x9e1b24 : balanced ? 0xf2c96b : 0xd98a3c,
      balanced ? 0.26 : 0.14
    );
  }

  private playReaction(reaction: ForumReaction): void {
    let targetX = this.scale.width * 0.5;
    let targetY = this.scale.height * 0.36;
    let sprite: Phaser.GameObjects.Image | null = null;

    if (reaction.actor === 'magistrate') sprite = this.magistrate;
    else if (reaction.actor === 'senator') sprite = this.senator;
    else if (reaction.actor === 'tribune') sprite = this.tribune;
    else if (reaction.actor === 'consul') sprite = this.consulLeft;

    if (sprite) {
      targetX = sprite.x;
      targetY = sprite.y - sprite.displayHeight * 0.85;
      this.tweens.add({
        targets: sprite,
        y: sprite.y - 12,
        duration: 140,
        yoyo: true,
        ease: 'Quad.easeOut',
      });
    } else if (reaction.actor === 'scales') {
      targetX = this.scalesContainer.x;
      targetY = this.scalesContainer.y - 46;
    }

    if (reaction.tone === 'decree') {
      this.cameras.main.shake(280, 0.007);
      this.cameras.main.flash(260, 142, 30, 35, false);
    }

    const bgHex =
      reaction.tone === 'positive'
        ? '#285e36'
        : reaction.tone === 'negative'
          ? '#9e1e23'
          : reaction.tone === 'decree'
            ? '#591c4e'
            : '#3d2f22';

    const badge = this.add
      .text(targetX, targetY, ` ${reaction.text} `, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#fff8eb',
        backgroundColor: bgHex,
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(20);

    this.tweens.add({
      targets: badge,
      y: targetY - 34,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.easeOut',
      onComplete: () => badge.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.elapsed += dt;
    this.sim.step(dt);

    // Smoothly animate Scales of the Forum tilt + gentle sway
    const sway = Math.sin(this.elapsed * 1.9) * 0.025;
    this.currentTilt = Phaser.Math.Linear(this.currentTilt, this.targetTilt + sway, Math.min(1, dt * 5));
    this.scalesBeam.setRotation(this.currentTilt);

    const armLen = 72;
    const lx = -Math.cos(this.currentTilt) * armLen;
    const ly = -48 - Math.sin(this.currentTilt) * armLen;
    const rx = Math.cos(this.currentTilt) * armLen;
    const ry = -48 + Math.sin(this.currentTilt) * armLen;

    this.leftPanContainer.setPosition(lx, ly);
    this.rightPanContainer.setPosition(rx, ry);

    // Subtle idle breathing for characters
    const breath = Math.sin(this.elapsed * 2.2) * 0.008;
    this.magistrate.scaleY = Math.abs(this.magistrate.scaleX) * (1 + breath);
    this.senator.scaleY = Math.abs(this.senator.scaleX) * (1 - breath * 0.7);
    this.tribune.scaleY = Math.abs(this.tribune.scaleX) * (1 + breath * 0.8);

    // Drift warm sunlit dust motes
    const w = this.scale.width;
    const h = this.scale.height;
    for (const m of this.dustMotes) {
      m.g.x += m.vx * dt;
      m.g.y += m.vy * dt;
      m.g.alpha = m.baseAlpha * (0.65 + 0.35 * Math.sin(this.elapsed * 2 + m.g.x * 0.02));
      if (m.g.x > w + 10) m.g.x = -10;
      if (m.g.y < -10) m.g.y = h + 10;
      if (m.g.y > h + 10) m.g.y = -10;
    }
  }
}
