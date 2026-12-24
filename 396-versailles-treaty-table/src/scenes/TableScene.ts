import Phaser from 'phaser';
import { CLAUSES, CRISES } from '../data/treatyData';
import { TreatySimulation } from '../simulation/engine';
import { SimulationState } from '../types';

interface ClausePinVisual {
  clauseId: string;
  mapX: number;
  mapY: number;
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Arc;
  dot: Phaser.GameObjects.Arc;
  sealSprite: Phaser.GameObjects.Image;
  label: Phaser.GameObjects.Text;
}

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

export interface TableSceneCallbacks {
  onSelectClause: (clauseId: string) => void;
  onClickCrisis: (crisisId: string) => void;
  onReady: () => void;
}

export class TableScene extends Phaser.Scene {
  private sim!: TreatySimulation;
  private callbacks!: TableSceneCallbacks;

  private bgImage!: Phaser.GameObjects.Image;
  private quillProp!: Phaser.GameObjects.Image;
  private compassProp!: Phaser.GameObjects.Image;
  private centerpieceSeal!: Phaser.GameObjects.Image;

  private scorchGraphics!: Phaser.GameObjects.Graphics;
  private emberGraphics!: Phaser.GameObjects.Graphics;
  private pulseGraphics!: Phaser.GameObjects.Graphics;
  private embers: EmberParticle[] = [];

  private pins: Map<string, ClausePinVisual> = new Map();
  private crisisContainer: Phaser.GameObjects.Container | null = null;
  private crisisSprite: Phaser.GameObjects.Image | null = null;
  private crisisRing: Phaser.GameObjects.Arc | null = null;
  private crisisLabel: Phaser.GameObjects.Text | null = null;

  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private elapsedSec = 0;
  private currentResentment = 34;
  private unsubSim: (() => void) | null = null;
  private resizeHandler: ((gameSize: Phaser.Structs.Size) => void) | null = null;

  constructor() {
    super({ key: 'TableScene' });
  }

  public bind(sim: TreatySimulation, callbacks: TableSceneCallbacks): void {
    this.sim = sim;
    this.callbacks = callbacks;
  }

  public preload(): void {
    this.load.image('treaty_table_bg', 'assets/backgrounds/treaty_table_bg.png');
    this.load.image('wax_seal_stamp', 'assets/sprites/wax_seal_stamp.png');
    this.load.image('quill_inkwell', 'assets/sprites/quill_inkwell.png');
    this.load.image('brass_compass', 'assets/sprites/brass_compass.png');
    this.load.image('crisis_marker', 'assets/sprites/crisis_marker.png');
  }

  public create(): void {
    this.elapsedSec = 0;
    this.pins.clear();
    this.embers = [];

    // 1. Background Grand Treaty Table
    this.bgImage = this.add.image(0, 0, 'treaty_table_bg').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Ambient pulse & parchment scorch layers
    this.scorchGraphics = this.add.graphics().setDepth(5);
    this.pulseGraphics = this.add.graphics().setDepth(6);
    this.emberGraphics = this.add.graphics().setDepth(18);

    // 3. Tabletop props positioned on the mahogany/navy table frame
    this.quillProp = this.add
      .image(0, 0, 'quill_inkwell')
      .setOrigin(0.5, 0.5)
      .setDepth(8)
      .setAlpha(0.96);

    this.compassProp = this.add
      .image(0, 0, 'brass_compass')
      .setOrigin(0.5, 0.5)
      .setDepth(8)
      .setAlpha(0.96);

    // 4. Geographic Clause Pins on the Parchment Map
    for (const clause of CLAUSES) {
      const container = this.add.container(0, 0).setDepth(10);

      const ring = this.add.circle(0, 0, 18, 0xc8a24a, 0.22);
      ring.setStrokeStyle(2, 0xb88b2e, 0.92);

      const dot = this.add.circle(0, 0, 7, 0x1d3557, 1);
      dot.setStrokeStyle(2, 0xf4e8ce, 1);

      const sealSprite = this.add
        .image(0, 0, 'wax_seal_stamp')
        .setOrigin(0.5, 0.5)
        .setScale(0.16)
        .setVisible(false);

      const label = this.add
        .text(0, 22, clause.regionName, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#f7edd8',
          backgroundColor: 'rgba(24, 34, 52, 0.82)',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5, 0);

      container.add([ring, dot, sealSprite, label]);
      container.setInteractive(
        new Phaser.Geom.Circle(0, 0, 26),
        Phaser.Geom.Circle.Contains
      );
      if (container.input) {
        container.input.cursor = 'pointer';
      }

      container.on('pointerdown', () => {
        this.callbacks?.onSelectClause(clause.id);
      });

      this.pins.set(clause.id, {
        clauseId: clause.id,
        mapX: clause.mapX,
        mapY: clause.mapY,
        container,
        ring,
        dot,
        sealSprite,
        label,
      });
    }

    // 5. Crisis Flashpoint Marker (hidden until active)
    this.crisisContainer = this.add.container(0, 0).setDepth(15).setVisible(false);
    this.crisisRing = this.add.circle(0, 0, 28, 0xb5242e, 0.24);
    this.crisisRing.setStrokeStyle(3, 0xe63946, 0.95);
    this.crisisSprite = this.add.image(0, 0, 'crisis_marker').setOrigin(0.5, 0.5).setScale(0.22);
    this.crisisLabel = this.add
      .text(0, 28, 'UPRISING!', {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#fff6e6',
        backgroundColor: 'rgba(139, 24, 34, 0.94)',
        padding: { x: 7, y: 2 },
      })
      .setOrigin(0.5, 0);
    this.crisisContainer.add([this.crisisRing, this.crisisSprite, this.crisisLabel]);
    this.crisisContainer.setInteractive(
      new Phaser.Geom.Circle(0, 0, 32),
      Phaser.Geom.Circle.Contains
    );
    if (this.crisisContainer.input) {
      this.crisisContainer.input.cursor = 'pointer';
    }
    this.crisisContainer.on('pointerdown', () => {
      const activeId = this.sim?.getState().activeCrisisId;
      if (activeId) {
        this.callbacks?.onClickCrisis(activeId);
      }
    });

    // 6. Grand Centerpiece Ratification Seal (hidden until final ratification)
    this.centerpieceSeal = this.add
      .image(0, 0, 'wax_seal_stamp')
      .setOrigin(0.5, 0.5)
      .setDepth(20)
      .setVisible(false);

    // 7. Initial layout + resize listener
    this.layout(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    // 8. Subscribe to simulation updates
    if (this.sim) {
      this.unsubSim = this.sim.subscribe((state) => this.syncFromState(state));
      this.syncFromState(this.sim.getState());
    }

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = null;
      }
      if (this.unsubSim) {
        this.unsubSim();
        this.unsubSim = null;
      }
    });

    this.callbacks?.onReady();
  }

  private layout(width: number, height: number): void {
    const cx = width * 0.5;
    const cy = height * 0.5;

    // Cover viewport cleanly while preserving map aspect ratio (2048x1024 = 2:1)
    const imgW = 2048;
    const imgH = 1024;
    const yOffset = width < 920 ? -height * 0.04 : -height * 0.03;
    const scaleCover = Math.max(width / imgW, (height + Math.abs(yOffset) * 2) / imgH);
    const displayW = imgW * scaleCover;
    const displayH = imgH * scaleCover;

    this.bgImage.setPosition(cx, cy + yOffset).setDisplaySize(displayW, displayH);

    this.mapRect = {
      x: cx - displayW * 0.5,
      y: cy + yOffset - displayH * 0.5,
      w: displayW,
      h: displayH,
    };

    // Place decorative props cleanly along the map table corners
    const propScale = Phaser.Math.Clamp(scaleCover * 0.54, 0.24, 0.44);
    this.quillProp
      .setPosition(this.mapRect.x + this.mapRect.w * 0.22, this.mapRect.y + this.mapRect.h * 0.66)
      .setScale(propScale)
      .setRotation(-0.18);

    this.compassProp
      .setPosition(this.mapRect.x + this.mapRect.w * 0.78, this.mapRect.y + this.mapRect.h * 0.34)
      .setScale(propScale * 0.92)
      .setRotation(0.14);

    this.centerpieceSeal.setPosition(cx, cy + yOffset);

    // Reposition all clause pins
    for (const pin of this.pins.values()) {
      const px = this.mapRect.x + this.mapRect.w * pin.mapX;
      const py = this.mapRect.y + this.mapRect.h * pin.mapY;
      pin.container.setPosition(px, py);
    }

    // Reposition crisis marker if active
    const activeCrisis = this.sim?.getActiveCrisis();
    if (activeCrisis && this.crisisContainer) {
      this.crisisContainer.setPosition(
        this.mapRect.x + this.mapRect.w * activeCrisis.mapX,
        this.mapRect.y + this.mapRect.h * activeCrisis.mapY
      );
    }

    this.redrawScorchOverlay();
  }

  public syncFromState(state: SimulationState): void {
    this.currentResentment = state.revisionistResentment;
    const showPins = state.screen !== 'title';

    for (const [clauseId, pin] of this.pins.entries()) {
      pin.container.setVisible(showPins);
      const isSealed = Boolean(state.sealedClauses[clauseId]);
      const isSelected = state.selectedClauseId === clauseId && state.screen === 'playing';

      pin.sealSprite.setVisible(isSealed);
      pin.dot.setVisible(!isSealed);

      if (isSelected) {
        pin.ring.setFillStyle(0xd9a841, 0.36);
        pin.ring.setStrokeStyle(3, 0xf2c94c, 1);
        pin.label.setStyle({
          backgroundColor: 'rgba(139, 38, 53, 0.95)',
          color: '#fff9eb',
        });
      } else if (isSealed) {
        pin.ring.setFillStyle(0x8b2635, 0.14);
        pin.ring.setStrokeStyle(2, 0xc89b3c, 0.7);
        pin.label.setStyle({
          backgroundColor: 'rgba(28, 39, 58, 0.78)',
          color: '#e8dcc4',
        });
      } else {
        pin.ring.setFillStyle(0xc8a24a, 0.18);
        pin.ring.setStrokeStyle(2, 0xb88b2e, 0.85);
        pin.label.setStyle({
          backgroundColor: 'rgba(24, 34, 52, 0.84)',
          color: '#f7edd8',
        });
      }
    }

    // Active crisis flashpoint pin
    const activeCrisis = this.sim.getActiveCrisis();
    if (activeCrisis && this.crisisContainer && this.crisisLabel && state.screen === 'playing') {
      this.crisisContainer.setVisible(true);
      this.crisisContainer.setPosition(
        this.mapRect.x + this.mapRect.w * activeCrisis.mapX,
        this.mapRect.y + this.mapRect.h * activeCrisis.mapY
      );
      this.crisisLabel.setText(`! ${activeCrisis.regionName}`);
    } else if (this.crisisContainer) {
      this.crisisContainer.setVisible(false);
    }

    if (state.screen === 'playing') {
      this.centerpieceSeal.setVisible(false);
    }

    this.redrawScorchOverlay();
  }

  /**
   * Tactile wax seal plunge animation right on the map table at the clause's coordinates.
   */
  public animateWaxSealStamp(clauseId: string): void {
    const pin = this.pins.get(clauseId);
    if (!pin) return;

    pin.sealSprite.setVisible(true);
    pin.sealSprite.setScale(0.46);
    pin.sealSprite.setAlpha(0.2);

    this.tweens.killTweensOf(pin.sealSprite);
    this.tweens.add({
      targets: pin.sealSprite,
      scale: 0.175,
      alpha: 1,
      duration: 210,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.cameras.main.shake(120, 0.0028);
        this.spawnSealBurst(pin.container.x, pin.container.y);
      },
    });
  }

  public animateGrandRatification(): void {
    const cx = this.scale.width * 0.5;
    const cy = this.scale.height * 0.46;
    this.centerpieceSeal
      .setPosition(cx, cy)
      .setVisible(true)
      .setScale(0.95)
      .setAlpha(0.2);

    this.tweens.killTweensOf(this.centerpieceSeal);
    this.tweens.add({
      targets: this.centerpieceSeal,
      scale: 0.42,
      alpha: 0.96,
      duration: 320,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.cameras.main.shake(180, 0.0045);
        this.spawnSealBurst(cx, cy, 1.8);
      },
    });
  }

  private spawnSealBurst(x: number, y: number, mult = 1): void {
    const ring = this.add.circle(x, y, 12 * mult, 0x8b2635, 0.35).setDepth(19);
    ring.setStrokeStyle(3, 0xd8a848, 0.95);
    this.tweens.add({
      targets: ring,
      scale: 2.8,
      alpha: 0,
      duration: 420,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  private redrawScorchOverlay(): void {
    if (!this.scorchGraphics) return;
    this.scorchGraphics.clear();

    const w = this.scale.width;
    const h = this.scale.height;
    // Subtle parchment burn/scorch tinting kicks in above 45% Revisionist Resentment
    const intensity = Phaser.Math.Clamp((this.currentResentment - 42) / 52, 0, 1);
    if (intensity <= 0.01) return;

    // Warm dark-amber & charcoal scorched border bands around the viewport edges
    const bands = 6;
    for (let i = 0; i < bands; i++) {
      const frac = 1 - i / bands;
      const pad = i * 18;
      const alpha = intensity * 0.085 * frac;
      this.scorchGraphics.lineStyle(22, i < 2 ? 0x2b130a : 0x7c2d12, alpha);
      this.scorchGraphics.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    }

    // Subtle warm crimson-sepia heat tint across the map when tension is severe (>65%)
    if (intensity > 0.42) {
      this.scorchGraphics.fillStyle(0x6e1f11, (intensity - 0.42) * 0.18);
      this.scorchGraphics.fillRect(0, 0, w, h);
    }
  }

  public stepSimulation(dtSeconds: number): void {
    this.elapsedSec += dtSeconds;

    // Pulse selected clause pin & crisis marker
    this.pulseGraphics.clear();
    const state = this.sim?.getState();
    if (state && state.screen === 'playing') {
      const selectedPin = this.pins.get(state.selectedClauseId);
      if (selectedPin && selectedPin.container.visible) {
        const p = (Math.sin(this.elapsedSec * 4.2) + 1) * 0.5;
        this.pulseGraphics.lineStyle(2.5, 0xf2c94c, 0.25 + p * 0.55);
        this.pulseGraphics.strokeCircle(
          selectedPin.container.x,
          selectedPin.container.y,
          20 + p * 9
        );
      }

      if (this.crisisContainer && this.crisisContainer.visible) {
        const p = (Math.sin(this.elapsedSec * 6.5) + 1) * 0.5;
        this.crisisRing?.setScale(1 + p * 0.28);
        this.crisisSprite?.setScale(0.21 + p * 0.03);
      }
    }

    // Rising ember/ash motes when Revisionist Resentment is elevated (> 50)
    const scorchLevel = Phaser.Math.Clamp((this.currentResentment - 48) / 48, 0, 1);
    if (scorchLevel > 0.05 && this.embers.length < Math.floor(scorchLevel * 28)) {
      if (Math.random() < scorchLevel * 0.45) {
        this.embers.push({
          x: Math.random() * this.scale.width,
          y: this.scale.height * (0.65 + Math.random() * 0.35),
          vx: (Math.random() - 0.5) * 26,
          vy: -(18 + Math.random() * 34),
          life: 0,
          maxLife: 1.8 + Math.random() * 2.2,
          size: 1.8 + Math.random() * 2.4,
        });
      }
    }

    this.emberGraphics.clear();
    for (let i = this.embers.length - 1; i >= 0; i--) {
      const e = this.embers[i];
      e.life += dtSeconds;
      if (e.life >= e.maxLife) {
        this.embers.splice(i, 1);
        continue;
      }
      e.x += e.vx * dtSeconds + Math.sin(this.elapsedSec * 3 + i) * 8 * dtSeconds;
      e.y += e.vy * dtSeconds;
      const alpha = Math.sin((e.life / e.maxLife) * Math.PI) * 0.72 * scorchLevel;
      this.emberGraphics.fillStyle(i % 2 === 0 ? 0xe85d22 : 0xf4a261, alpha);
      this.emberGraphics.fillCircle(e.x, e.y, e.size);
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.stepSimulation(dt);
  }
}
