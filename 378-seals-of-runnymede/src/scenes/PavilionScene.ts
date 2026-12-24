import Phaser from 'phaser';
import { SealedArticle } from '../types';

interface DustMote {
  sprite: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  baseAlpha: number;
  phase: number;
}

export class PavilionScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private scrollGroup!: Phaser.GameObjects.Container;
  private charterScroll!: Phaser.GameObjects.Image;
  private scrollHeading!: Phaser.GameObjects.Text;
  private scrollSubheading!: Phaser.GameObjects.Text;
  private quillSprite!: Phaser.GameObjects.Image;
  private candleLeft!: Phaser.GameObjects.Arc;
  private candleRight!: Phaser.GameObjects.Arc;
  private crisisTint!: Phaser.GameObjects.Rectangle;
  private sealSlots: Phaser.GameObjects.Arc[] = [];
  private sealedSprites: Phaser.GameObjects.Container[] = [];
  private dustMotes: DustMote[] = [];
  private elapsed = 0;
  private crisisMode = false;
  private onReadyCallback?: () => void;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor(onReady?: () => void) {
    super({ key: 'PavilionScene' });
    this.onReadyCallback = onReady;
  }

  public preload(): void {
    this.load.image('pavilion_table', 'assets/backgrounds/pavilion_table.png');
    this.load.image('charter_scroll', 'assets/sprites/charter_scroll.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
    this.load.image('quill_inkwell', 'assets/sprites/quill_inkwell.png');
  }

  public create(): void {
    this.elapsed = 0;
    this.crisisMode = false;
    this.sealSlots = [];
    this.sealedSprites = [];
    this.dustMotes = [];

    // 1. Background oak drafting table
    this.bg = this.add.image(0, 0, 'pavilion_table').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Warm flickering candlelight glows near upper candlesticks
    this.candleLeft = this.add.circle(0, 0, 140, 0xffb84d, 0.14).setBlendMode(Phaser.BlendModes.ADD).setDepth(1);
    this.candleRight = this.add.circle(0, 0, 140, 0xffb84d, 0.14).setBlendMode(Phaser.BlendModes.ADD).setDepth(1);

    // 3. Central Royal Charter Scroll container
    this.scrollGroup = this.add.container(0, 0).setDepth(3);
    this.charterScroll = this.add.image(0, 0, 'charter_scroll').setOrigin(0.5, 0.5);
    this.scrollGroup.add(this.charterScroll);

    this.scrollHeading = this.add.text(0, -100, 'MAGNA CARTA • 1215', {
      fontFamily: 'MedievalSharp, Georgia, serif',
      fontSize: '17px',
      color: '#4a2614',
      align: 'center',
    }).setOrigin(0.5, 0.5);
    this.scrollGroup.add(this.scrollHeading);

    this.scrollSubheading = this.add.text(0, -79, 'Seven Articles of the Great Charter', {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '12.5px',
      color: '#6e4a2b',
      align: 'center',
    }).setOrigin(0.5, 0.5);
    this.scrollGroup.add(this.scrollSubheading);

    // 7 faint seal target medallions arranged cleanly in 2 rows (4 top, 3 bottom)
    const slotCoords = this.getSealSlotCoords();
    for (let i = 0; i < slotCoords.length; i++) {
      const { x, y } = slotCoords[i];
      const ring = this.add.circle(x, y, 27, 0x8f2222, 0.08);
      ring.setStrokeStyle(1.5, 0x9c7432, 0.45);
      this.scrollGroup.add(ring);
      this.sealSlots.push(ring);

      const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][i];
      const lbl = this.add.text(x, y, roman, {
        fontFamily: 'MedievalSharp, Georgia, serif',
        fontSize: '15px',
        color: '#8c693a',
      }).setOrigin(0.5, 0.5).setAlpha(0.65);
      this.scrollGroup.add(lbl);
    }

    // 4. Quill & Inkwell prop on the table to the right of the charter
    this.quillSprite = this.add.image(0, 0, 'quill_inkwell').setOrigin(0.5, 0.5).setDepth(4);

    // 5. Floating candlelit dust motes
    for (let i = 0; i < 18; i++) {
      const m = this.add.circle(
        Phaser.Math.Between(40, Math.max(400, this.scale.width - 40)),
        Phaser.Math.Between(40, Math.max(300, this.scale.height - 40)),
        Phaser.Math.FloatBetween(1.4, 3.0),
        0xffe2a8,
        0.22
      ).setDepth(5);
      this.dustMotes.push({
        sprite: m,
        vx: Phaser.Math.FloatBetween(-6, 6),
        vy: Phaser.Math.FloatBetween(-9, -2),
        baseAlpha: Phaser.Math.FloatBetween(0.12, 0.34),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // 6. Crisis crimson vignette overlay
    this.crisisTint = this.add.rectangle(0, 0, 100, 100, 0x7d0e0e, 0).setOrigin(0.5, 0.5).setDepth(6);

    // Initial layout & resize listener
    this.layout(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
    });

    this.onReadyCallback?.();
  }

  private getSealSlotCoords(): Array<{ x: number; y: number }> {
    return [
      { x: -120, y: -22 },
      { x: -40, y: -22 },
      { x: 40, y: -22 },
      { x: 120, y: -22 },
      { x: -80, y: 52 },
      { x: 0, y: 52 },
      { x: 80, y: 52 },
    ];
  }

  private layout(width: number, height: number): void {
    if (!this.bg || !this.scrollGroup) return;

    const cx = width * 0.5;
    const cy = height * 0.5;

    // Cover-scale background table
    const bgScale = Math.max(width / 2048, height / 1024);
    this.bg.setPosition(cx, cy).setScale(bgScale);

    // Candlelight glows aligned with top-left & top-right candlesticks
    this.candleLeft.setPosition(width * 0.08, height * 0.14);
    this.candleRight.setPosition(width * 0.92, height * 0.14);

    // Position the charter scroll cleanly in the open band between #article-banner and #clause-tray
    const isShort = height < 500;
    const scrollY = isShort ? height * 0.45 : height * 0.46;
    const targetScrollW = Math.min(width * 0.40, height * (isShort ? 0.46 : 0.47));
    const scrollScale = Phaser.Math.Clamp(targetScrollW / 512, 0.34, 0.88);

    this.scrollGroup.setPosition(cx, scrollY).setScale(scrollScale);

    // Place quill & inkwell cleanly to the right of the wooden scroll roller
    const quillX = cx + 325 * scrollScale;
    const quillY = scrollY + 32 * scrollScale;
    this.quillSprite.setPosition(quillX, quillY).setScale(scrollScale * 0.62);
    this.quillSprite.setVisible(width > 680 && height > 440);

    // Crisis tint covers entire viewport
    this.crisisTint.setPosition(cx, cy).setSize(width, height);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.stepVisuals(dt);
  }

  public stepVisuals(dt: number): void {
    this.elapsed += dt;

    // Subtle candlelight flicker
    if (this.candleLeft && this.candleRight) {
      const f1 = 0.13 + Math.sin(this.elapsed * 5.2) * 0.025 + Math.cos(this.elapsed * 11.7) * 0.012;
      const f2 = 0.13 + Math.cos(this.elapsed * 4.8) * 0.025 + Math.sin(this.elapsed * 10.3) * 0.012;
      this.candleLeft.setAlpha(f1);
      this.candleRight.setAlpha(f2);
    }

    // Drift dust motes
    const w = this.scale.width;
    const h = this.scale.height;
    for (const m of this.dustMotes) {
      m.sprite.x += m.vx * dt;
      m.sprite.y += m.vy * dt;
      m.sprite.setAlpha(m.baseAlpha * (0.65 + 0.35 * Math.sin(this.elapsed * 1.8 + m.phase)));
      if (m.sprite.y < -10) {
        m.sprite.y = h + 10;
        m.sprite.x = Phaser.Math.Between(20, Math.max(100, w - 20));
      }
      if (m.sprite.x < -10) m.sprite.x = w + 10;
      if (m.sprite.x > w + 10) m.sprite.x = -10;
    }

    // Crisis crimson pulse
    if (this.crisisTint) {
      if (this.crisisMode) {
        this.crisisTint.setAlpha(0.16 + 0.08 * Math.sin(this.elapsed * 5.5));
      } else {
        this.crisisTint.setAlpha(Math.max(0, this.crisisTint.alpha - dt * 0.8));
      }
    }
  }

  public clearSeals(): void {
    for (const s of this.sealedSprites) {
      s.destroy();
    }
    this.sealedSprites = [];
    this.crisisMode = false;
  }

  public playQuillFlourish(): void {
    if (!this.quillSprite) return;
    this.tweens.killTweensOf(this.quillSprite);
    this.tweens.add({
      targets: this.quillSprite,
      angle: { from: 0, to: -10 },
      duration: 120,
      yoyo: true,
      ease: 'Sine.easeInOut',
    });
  }

  public stampWaxSeal(article: SealedArticle): void {
    const idx = article.roundNumber - 1;
    const coords = this.getSealSlotCoords()[idx];
    if (!coords || !this.scrollGroup) return;

    const sealWrap = this.add.container(coords.x, coords.y);
    const wax = this.add.image(0, 0, 'wax_seal').setOrigin(0.5, 0.5).setScale(0.24);
    const roman = this.add.text(0, 26, article.articleNumeral, {
      fontFamily: 'MedievalSharp, Georgia, serif',
      fontSize: '13px',
      color: '#fdf2d6',
      stroke: '#3a110a',
      strokeThickness: 3,
    }).setOrigin(0.5, 0.5);

    sealWrap.add([wax, roman]);
    sealWrap.setScale(2.1).setAlpha(0);
    this.scrollGroup.add(sealWrap);
    this.sealedSprites.push(sealWrap);

    // Tactile stamp slam tween
    this.tweens.add({
      targets: sealWrap,
      scale: 1,
      alpha: 1,
      duration: 240,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.cameras.main.shake(110, 0.004);
        this.spawnSealSparkles(coords.x, coords.y);
      },
    });

    this.playQuillFlourish();
  }

  private spawnSealSparkles(localX: number, localY: number): void {
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 * i) / 10 + Phaser.Math.FloatBetween(-0.2, 0.2);
      const dist = Phaser.Math.FloatBetween(26, 52);
      const p = this.add.circle(localX, localY, Phaser.Math.FloatBetween(2.2, 4.2), 0xf3ce74, 0.95);
      this.scrollGroup.add(p);
      this.tweens.add({
        targets: p,
        x: localX + Math.cos(angle) * dist,
        y: localY + Math.sin(angle) * dist,
        alpha: 0,
        scale: 0.2,
        duration: 420,
        ease: 'Cubic.easeOut',
        onComplete: () => p.destroy(),
      });
    }
  }

  public setCrisisMode(active: boolean): void {
    this.crisisMode = active;
    if (active) {
      this.cameras.main.shake(180, 0.006);
    }
  }

  public playVictoryCelebration(): void {
    this.crisisMode = false;
    if (!this.scrollGroup) return;
    for (let i = 0; i < 24; i++) {
      const px = Phaser.Math.Between(-200, 200);
      const py = Phaser.Math.Between(-120, 120);
      const p = this.add.circle(px, py, Phaser.Math.FloatBetween(3, 5.5), i % 2 === 0 ? 0xf5d47a : 0xd64545, 0.95);
      this.scrollGroup.add(p);
      this.tweens.add({
        targets: p,
        y: py - Phaser.Math.Between(40, 110),
        alpha: 0,
        duration: Phaser.Math.Between(650, 1100),
        delay: Phaser.Math.Between(0, 350),
        ease: 'Cubic.easeOut',
        onComplete: () => p.destroy(),
      });
    }
  }
}
