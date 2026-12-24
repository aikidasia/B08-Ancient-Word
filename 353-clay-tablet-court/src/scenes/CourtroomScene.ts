import Phaser from 'phaser';
import type { RulingOutcomeType, SpriteRole } from '../types';

interface TorchGlow {
  halo: Phaser.GameObjects.Arc;
  core: Phaser.GameObjects.Arc;
  normX: number;
  normY: number;
  phase: number;
}

interface DustMote {
  dot: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  baseAlpha: number;
  phase: number;
}

export class CourtroomScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private stele!: Phaser.GameObjects.Image;
  private magistrate!: Phaser.GameObjects.Image;
  private plaintiffShadow!: Phaser.GameObjects.Ellipse;
  private defendantShadow!: Phaser.GameObjects.Ellipse;
  private plaintiffSprite!: Phaser.GameObjects.Image;
  private defendantSprite!: Phaser.GameObjects.Image;
  private sealSprite!: Phaser.GameObjects.Image;
  private unrestOverlay!: Phaser.GameObjects.Rectangle;

  private torches: TorchGlow[] = [];
  private dustMotes: DustMote[] = [];
  private elapsed = 0;
  private unrestFlash = 0;
  private stelePulse = 0;
  private readyCallback?: () => void;

  private bgRect = { x: 0, y: 0, w: 1280, h: 720, scale: 1 };
  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'CourtroomScene' });
  }

  public setReadyCallback(cb: () => void): void {
    this.readyCallback = cb;
  }

  public preload(): void {
    this.load.image('courtroom_bg', 'assets/backgrounds/courtroom_bg.png');
    this.load.image('magistrate', 'assets/sprites/magistrate.png');
    this.load.image('basalt_stele', 'assets/sprites/basalt_stele.png');
    this.load.image('noble_awilu', 'assets/sprites/noble_awilu.png');
    this.load.image('commoner_mushkenu', 'assets/sprites/commoner_mushkenu.png');
    this.load.image('merchant', 'assets/sprites/merchant.png');
    this.load.image('enslaved_wardu', 'assets/sprites/enslaved_wardu.png');
    this.load.image('royal_seal', 'assets/sprites/royal_seal.png');
  }

  public create(): void {
    this.elapsed = 0;
    this.unrestFlash = 0;
    this.stelePulse = 0;
    this.torches = [];
    this.dustMotes = [];

    this.bg = this.add.image(0, 0, 'courtroom_bg').setOrigin(0.5, 0.5).setDepth(0);

    // Warm torchlight glows over the two courtroom braziers
    const torchCoords = [
      { normX: 0.456, normY: 0.165, phase: 0 },
      { normX: 0.778, normY: 0.305, phase: 2.1 },
    ];
    for (const tc of torchCoords) {
      const halo = this.add
        .circle(0, 0, 120, 0xffa63d, 0.22)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(2);
      const core = this.add
        .circle(0, 0, 44, 0xffdf85, 0.34)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(3);
      this.torches.push({ halo, core, ...tc });
    }

    // Carved Basalt Stele & Royal Magistrate on the raised dais
    this.stele = this.add.image(0, 0, 'basalt_stele').setOrigin(0.5, 1).setDepth(5);
    this.magistrate = this.add.image(0, 0, 'magistrate').setOrigin(0.5, 1).setDepth(6);

    // Litigant ground shadows & sprites
    this.plaintiffShadow = this.add
      .ellipse(0, 0, 74, 22, 0x0c0805, 0.42)
      .setDepth(7)
      .setVisible(false);
    this.defendantShadow = this.add
      .ellipse(0, 0, 74, 22, 0x0c0805, 0.42)
      .setDepth(7)
      .setVisible(false);

    this.plaintiffSprite = this.add
      .image(0, 0, 'noble_awilu')
      .setOrigin(0.5, 1)
      .setDepth(8)
      .setVisible(false);

    this.defendantSprite = this.add
      .image(0, 0, 'commoner_mushkenu')
      .setOrigin(0.5, 1)
      .setDepth(8)
      .setVisible(false);

    // Royal seal stamp overlay (hidden until ruling)
    this.sealSprite = this.add
      .image(0, 0, 'royal_seal')
      .setOrigin(0.5, 0.5)
      .setDepth(14)
      .setAlpha(0)
      .setVisible(false);

    // Subtle atmospheric dust motes drifting in torchlight
    for (let i = 0; i < 24; i++) {
      const dot = this.add
        .circle(
          Phaser.Math.Between(0, this.scale.width),
          Phaser.Math.Between(0, this.scale.height),
          Phaser.Math.FloatBetween(1.4, 3.0),
          0xf8d78c,
          0.35
        )
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(9);
      this.dustMotes.push({
        dot,
        vx: Phaser.Math.FloatBetween(-6, 8),
        vy: Phaser.Math.FloatBetween(-10, -3),
        baseAlpha: Phaser.Math.FloatBetween(0.18, 0.42),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Red-orange flash tint overlay on public unrest
    this.unrestOverlay = this.add
      .rectangle(0, 0, this.scale.width, this.scale.height, 0xc82820, 0)
      .setOrigin(0, 0)
      .setDepth(12);

    this.layoutScene(this.scale.width, this.scale.height);

    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
    });

    if (this.readyCallback) {
      this.readyCallback();
    }
  }

  public stepSimulation(dtSeconds: number): void {
    this.elapsed += dtSeconds;

    // Flicker torchlight halos
    for (const torch of this.torches) {
      const flicker =
        Math.sin(this.elapsed * 7.2 + torch.phase) * 0.08 +
        Math.sin(this.elapsed * 13.7 + torch.phase * 1.7) * 0.05;
      torch.halo.setScale(1 + flicker);
      torch.halo.setAlpha(0.2 + flicker * 0.5);
      torch.core.setScale(1 + flicker * 1.2);
      torch.core.setAlpha(0.32 + flicker * 0.6);
    }

    // Subtle idle breathing on magistrate & litigants
    const breath = Math.sin(this.elapsed * 2.1) * 0.012;
    if (this.magistrate) {
      const baseScale = this.magistrate.getData('baseScale') || 0.45;
      this.magistrate.setScale(baseScale, baseScale * (1 + breath));
    }

    // Stele golden highlight pulse when player checks laws
    if (this.stelePulse > 0) {
      this.stelePulse = Math.max(0, this.stelePulse - dtSeconds * 1.8);
      const glow = 1 + this.stelePulse * 0.06;
      const baseScale = this.stele.getData('baseScale') || 0.46;
      this.stele.setScale(baseScale * glow);
    }

    // Unrest flash decay
    if (this.unrestFlash > 0) {
      this.unrestFlash = Math.max(0, this.unrestFlash - dtSeconds * 1.4);
      this.unrestOverlay.setFillStyle(0xc82820, this.unrestFlash * 0.34);
    }

    // Drift dust motes
    const w = this.scale.width;
    const h = this.scale.height;
    for (const mote of this.dustMotes) {
      mote.dot.x += mote.vx * dtSeconds;
      mote.dot.y += mote.vy * dtSeconds;
      if (mote.dot.y < -10) mote.dot.y = h + 10;
      if (mote.dot.x < -10) mote.dot.x = w + 10;
      if (mote.dot.x > w + 10) mote.dot.x = -10;
      mote.dot.setAlpha(mote.baseAlpha * (0.65 + 0.35 * Math.sin(this.elapsed * 2.4 + mote.phase)));
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.stepSimulation(dt);
  }

  public setLitigants(plaintiffKey: SpriteRole, defendantKey: SpriteRole): void {
    if (!this.plaintiffSprite || !this.defendantSprite) return;

    this.plaintiffSprite.setTexture(plaintiffKey).setVisible(true);
    this.defendantSprite.setTexture(defendantKey).setVisible(true);
    this.plaintiffShadow.setVisible(true);
    this.defendantShadow.setVisible(true);

    // Flip plaintiff subtly to face toward center-right, defendant toward center-left
    this.plaintiffSprite.setFlipX(false);
    this.defendantSprite.setFlipX(true);

    this.positionCharacters();

    // Smooth entrance slide
    const pTargetX = this.plaintiffSprite.x;
    const dTargetX = this.defendantSprite.x;
    this.plaintiffSprite.setX(pTargetX - 42).setAlpha(0);
    this.defendantSprite.setX(dTargetX + 42).setAlpha(0);

    this.tweens.killTweensOf([this.plaintiffSprite, this.defendantSprite]);
    this.tweens.add({
      targets: this.plaintiffSprite,
      x: pTargetX,
      alpha: 1,
      duration: 320,
      ease: 'Cubic.easeOut',
    });
    this.tweens.add({
      targets: this.defendantSprite,
      x: dTargetX,
      alpha: 1,
      duration: 320,
      ease: 'Cubic.easeOut',
    });
  }

  public hideLitigants(): void {
    if (!this.plaintiffSprite) return;
    this.plaintiffSprite.setVisible(false);
    this.defendantSprite.setVisible(false);
    this.plaintiffShadow.setVisible(false);
    this.defendantShadow.setVisible(false);
  }

  public pulseStele(): void {
    this.stelePulse = 1.0;
  }

  public playRulingEffect(outcome: RulingOutcomeType): void {
    if (!this.sealSprite) return;

    // Position royal seal in upper center courtroom window
    const cx = this.scale.width * 0.5;
    const cy = Math.max(92, this.scale.height * 0.2);

    this.tweens.killTweensOf(this.sealSprite);
    this.sealSprite
      .setPosition(cx, cy)
      .setVisible(true)
      .setAlpha(0)
      .setScale(1.1)
      .setRotation(-0.18);

    if (outcome === 'exact') {
      this.sealSprite.clearTint();
    } else if (outcome === 'arbitrary') {
      this.sealSprite.setTint(0xff7766);
      this.unrestFlash = 1.0;
      this.cameras.main.shake(320, 0.009);
    } else {
      this.sealSprite.setTint(0xffcf77);
      this.cameras.main.shake(160, 0.004);
    }

    const targetScale = Math.min(0.46, (this.scale.height * 0.16) / 256);
    this.tweens.add({
      targets: this.sealSprite,
      alpha: 0.96,
      scale: targetScale,
      rotation: 0,
      duration: 240,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: this.sealSprite,
          alpha: 0,
          delay: 650,
          duration: 350,
          ease: 'Sine.easeIn',
          onComplete: () => {
            this.sealSprite.setVisible(false);
          },
        });
      },
    });
  }

  private layoutScene(width: number, height: number): void {
    if (!this.bg) return;

    // Cover viewport while biasing slightly upward so the dais and braziers stay visible above the UI panels
    const texW = 2048;
    const texH = 1024;
    const scale = Math.max(width / texW, height / texH);
    const drawW = texW * scale;
    const drawH = texH * scale;
    const centerX = width * 0.5;
    const centerY = Math.min(height * 0.58, drawH * 0.5);

    this.bg.setPosition(centerX, centerY).setScale(scale);
    this.bgRect = {
      x: centerX - drawW * 0.5,
      y: centerY - drawH * 0.5,
      w: drawW,
      h: drawH,
      scale,
    };

    this.unrestOverlay.setSize(width, height);

    for (const torch of this.torches) {
      const tx = this.bgRect.x + this.bgRect.w * torch.normX;
      const ty = this.bgRect.y + this.bgRect.h * torch.normY;
      torch.halo.setPosition(tx, ty).setRadius(110 * scale);
      torch.core.setPosition(tx, ty).setRadius(38 * scale);
    }

    this.positionCharacters();
  }

  private positionCharacters(): void {
    const s = this.bgRect.scale;
    // Scale sprites proportionally to courtroom background
    const steleScale = 0.42 * s;
    const magScale = 0.44 * s;
    const litScale = 0.48 * s;

    // Dais positions (upper center-right of courtroom_bg.png)
    const steleX = this.bgRect.x + this.bgRect.w * 0.535;
    const steleY = this.bgRect.y + this.bgRect.h * 0.305;
    this.stele.setPosition(steleX, steleY).setScale(steleScale).setData('baseScale', steleScale);

    const magX = this.bgRect.x + this.bgRect.w * 0.625;
    const magY = this.bgRect.y + this.bgRect.h * 0.315;
    this.magistrate.setPosition(magX, magY).setScale(magScale).setData('baseScale', magScale);

    // Litigants standing prominently in the sunlit courtroom stage in front of the dais
    const pX = this.bgRect.x + this.bgRect.w * 0.31;
    const pY = this.bgRect.y + this.bgRect.h * 0.355;
    this.plaintiffSprite.setPosition(pX, pY).setScale(litScale * 0.94);
    this.plaintiffShadow.setPosition(pX, pY - 5 * s).setScale(s * 0.9);

    const dX = this.bgRect.x + this.bgRect.w * 0.415;
    const dY = this.bgRect.y + this.bgRect.h * 0.365;
    this.defendantSprite.setPosition(dX, dY).setScale(litScale * 0.94);
    this.defendantShadow.setPosition(dX, dY - 5 * s).setScale(s * 0.9);
  }
}
