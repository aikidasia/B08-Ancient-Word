import Phaser from 'phaser';
import {
  CAPE_FINISH_MIN_Y,
  CAPE_FINISH_X,
  CAPE_TIP,
  COMPASS_ROSES,
  LAND_POLYGONS,
  PORTS,
  REEFS,
  resolveLandCollision,
  sampleWind,
  START_HEADING,
  START_POS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  worldYToLatitude,
} from '../mapData';
import { CHART_TEXTURE_KEY, ensurePortolanChartTexture } from '../chartRenderer';
import type { VoyageAudio } from '../audioManager';
import type { GameScreen, HudSnapshot, PortDef, SailEfficiencyLabel, WindSample } from '../types';

interface WindStreamline {
  x: number;
  y: number;
  life: number;
  maxLife: number;
}

interface WakeDot {
  x: number;
  y: number;
  life: number;
}

interface ReefRuntime {
  x: number;
  y: number;
  radius: number;
  sprite: Phaser.GameObjects.Image;
}

export interface SceneCallbacks {
  onReady: () => void;
  onHudUpdate: (snap: HudSnapshot) => void;
  onToast: (msg: string) => void;
  onOpenAstrolabe: () => void;
  onOpenPort: (port: PortDef) => void;
  onEndVoyage: (victory: boolean, snap: HudSnapshot) => void;
}

function normalizeAngle(rad: number): number {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class VoyageScene extends Phaser.Scene {
  private audio!: VoyageAudio;
  private callbacks!: SceneCallbacks;

  // Screen & simulation state
  public screen: GameScreen = 'title';
  private modalPaused = false;
  private manualPaused = false;

  // Ship state
  public shipX = START_POS.x;
  public shipY = START_POS.y;
  public heading = START_HEADING;
  public sailAngle = 0.25; // relative to hull centerline (-1.22 .. +1.22 rad)
  public speedKnots = 0;
  public sailEfficiency: SailEfficiencyLabel = 'Optimal';

  // Resources
  public water = 100;
  public citrus = 100;
  public morale = 100;
  public hull = 100;
  public gold = 120;
  public day = 1;
  private dayAccumulator = 0;
  public score = 0;
  public sightingsCount = 0;
  public endReason = '';
  public bestScore = 0;
  public bestDays: number | null = null;

  // Astrolabe latitude lock
  public latitudeLockTimer = 20; // Start with initial Lisbon bearing locked for 20s
  private reefHitCooldown = 0;
  private sailSfxCooldown = 0;
  private alertCooldown = 0;
  private hudEmitAccum = 0;
  private simTime = 0;

  // Current wind & port
  private currentWind: WindSample = sampleWind(START_POS.x, START_POS.y);
  private nearbyPort: PortDef | null = null;

  // Input flags (keyboard + touch HUD + gamepad)
  public inputHold = {
    left: false,
    right: false,
    trimIn: false,
    trimOut: false,
  };
  private keys!: {
    a: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    w: Phaser.Input.Keyboard.Key;
    s: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
    e: Phaser.Input.Keyboard.Key;
  };

  // Display objects
  private oceanTile!: Phaser.GameObjects.TileSprite;
  private windGraphics!: Phaser.GameObjects.Graphics;
  private wakeGraphics!: Phaser.GameObjects.Graphics;
  private shipContainer!: Phaser.GameObjects.Container;
  private hullSprite!: Phaser.GameObjects.Image;
  private mainSailSprite!: Phaser.GameObjects.Image;
  private mizzenSailSprite!: Phaser.GameObjects.Image;
  private capeBeacon!: Phaser.GameObjects.Arc;
  private minimapGraphics!: Phaser.GameObjects.Graphics;

  private streamlines: WindStreamline[] = [];
  private wakeDots: WakeDot[] = [];
  private reefs: ReefRuntime[] = [];
  private resizeHandler?: () => void;

  constructor() {
    super('VoyageScene');
  }

  public configure(audio: VoyageAudio, callbacks: SceneCallbacks, bestScore: number, bestDays: number | null): void {
    this.audio = audio;
    this.callbacks = callbacks;
    this.bestScore = bestScore;
    this.bestDays = bestDays;
  }

  public preload(): void {
    this.load.image('ocean_vellum', 'assets/backgrounds/ocean_vellum.png');
    this.load.image('caravel_hull', 'assets/sprites/caravel_hull.png');
    this.load.image('lateen_sail', 'assets/sprites/lateen_sail.png');
    this.load.image('compass_rose', 'assets/sprites/compass_rose.png');
    this.load.image('port_town', 'assets/sprites/port_town.png');
    this.load.image('reef_shoal', 'assets/sprites/reef_shoal.png');
  }

  public create(): void {
    this.resetVoyageState();
    this.screen = 'title';

    // 1. Seamless aged vellum ocean background
    this.oceanTile = this.add.tileSprite(0, 0, WORLD_WIDTH, WORLD_HEIGHT, 'ocean_vellum').setOrigin(0, 0).setDepth(0);

    // 2. Portolan chart land, coastlines, rhumb lines, parallels
    ensurePortolanChartTexture(this);
    this.add.image(0, 0, CHART_TEXTURE_KEY).setOrigin(0, 0).setDepth(2);

    // 3. Decorative Compass Roses
    for (const rose of COMPASS_ROSES) {
      this.add
        .image(rose.x, rose.y, 'compass_rose')
        .setScale(rose.scale)
        .setAlpha(0.84)
        .setDepth(3);
    }

    // 4. Wind current streamlines graphics layer (below landmasses so arrows stay on ocean)
    this.windGraphics = this.add.graphics().setDepth(1);
    this.initStreamlines();

    // 5. Supply Ports
    for (const port of PORTS) {
      this.add.image(port.x, port.y, 'port_town').setScale(0.28).setDepth(5);
      this.add
        .circle(port.x, port.y, port.radius, 0xb88934, 0.06)
        .setStrokeStyle(1.6, 0x8f5e08, 0.45)
        .setDepth(4);
      this.add
        .text(port.x, port.y - 40, port.name.split(',')[0], {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#2b1d12',
          backgroundColor: 'rgba(246, 236, 212, 0.82)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 1)
        .setDepth(6);
    }

    // 6. Hidden Shallow Reefs
    this.reefs = REEFS.map((r) => {
      const sprite = this.add
        .image(r.x, r.y, 'reef_shoal')
        .setScale((r.radius * 2.15) / 256)
        .setAlpha(0.08)
        .setDepth(5);
      return { x: r.x, y: r.y, radius: r.radius, sprite };
    });

    // 7. Pulsing Cape of Good Hope Beacon
    this.capeBeacon = this.add
      .circle(CAPE_TIP.x + 15, CAPE_TIP.y + 45, 24, 0xd4a138, 0.28)
      .setStrokeStyle(3, 0xa83226, 0.85)
      .setDepth(6);

    // 8. Wake & Ship indicators graphics
    this.wakeGraphics = this.add.graphics().setDepth(7);

    // 9. Miniature Wooden Caravel with animated dual Lateen Sails
    this.shipContainer = this.add.container(this.shipX, this.shipY).setDepth(8);
    this.hullSprite = this.add.image(0, 0, 'caravel_hull').setScale(0.36);
    this.mainSailSprite = this.add.image(0, -6, 'lateen_sail').setScale(0.26).setOrigin(0.5, 0.16);
    this.mizzenSailSprite = this.add.image(0, 17, 'lateen_sail').setScale(0.16).setOrigin(0.5, 0.16);
    this.shipContainer.add([this.hullSprite, this.mizzenSailSprite, this.mainSailSprite]);

    // 10. Diegetic Portolan Minimap (screen-fixed)
    this.minimapGraphics = this.add.graphics().setScrollFactor(0).setDepth(20);

    // 11. Camera setup
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.cameras.main.startFollow(this.shipContainer, true, 0.09, 0.09);

    // 12. Keyboard bindings
    if (this.input.keyboard) {
      this.keys = {
        a: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        d: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        w: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        s: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        e: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
      };

      this.input.keyboard.on('keydown-SPACE', () => {
        if (this.screen === 'playing' && !this.modalPaused) {
          this.callbacks?.onOpenAstrolabe();
        }
      });

      this.input.keyboard.on('keydown-E', () => {
        if (this.screen === 'playing' && !this.modalPaused && this.nearbyPort) {
          this.callbacks?.onOpenPort(this.nearbyPort);
        }
      });
    }

    // 13. Responsive layout & cleanup
    this.applyResponsiveZoom();
    this.resizeHandler = () => this.applyResponsiveZoom();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    this.syncShipVisuals();
    this.renderMinimap();
    this.callbacks?.onHudUpdate(this.getHudSnapshot());
    this.callbacks?.onReady();
  }

  private applyResponsiveZoom(): void {
    const cam = this.cameras?.main;
    if (!cam) return;
    const minDim = Math.min(this.scale.width, this.scale.height);
    // Keep chart comfortably zoomed on phones and desktop
    const zoom = minDim < 460 ? 0.72 : minDim < 680 ? 0.86 : 1.0;
    cam.setZoom(zoom);
  }

  public resetVoyageState(): void {
    this.shipX = START_POS.x;
    this.shipY = START_POS.y;
    this.heading = START_HEADING;
    this.sailAngle = 0.28;
    this.speedKnots = 0;
    this.sailEfficiency = 'Optimal';
    this.water = 100;
    this.citrus = 100;
    this.morale = 100;
    this.hull = 100;
    this.gold = 120;
    this.day = 1;
    this.dayAccumulator = 0;
    this.score = 0;
    this.sightingsCount = 0;
    this.endReason = '';
    this.latitudeLockTimer = 22;
    this.reefHitCooldown = 0;
    this.sailSfxCooldown = 0;
    this.alertCooldown = 0;
    this.modalPaused = false;
    this.manualPaused = false;
    this.wakeDots = [];
    this.currentWind = sampleWind(this.shipX, this.shipY);
    this.nearbyPort = null;
    this.inputHold = { left: false, right: false, trimIn: false, trimOut: false };
    if (this.hullSprite) {
      this.hullSprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    }
    this.syncShipVisuals();
  }

  public startVoyage(): void {
    this.resetVoyageState();
    this.screen = 'playing';
    this.callbacks?.onHudUpdate(this.getHudSnapshot());
    this.callbacks?.onToast('Ride the NE Trade Winds SW — swing west into the Atlantic Gyre!');
  }

  public setModalPaused(paused: boolean): void {
    this.modalPaused = paused;
  }

  public setManualPaused(paused: boolean): void {
    this.manualPaused = paused;
  }

  public applyAstrolabeSighting(accuracy01: number): { perfect: boolean; latDeg: number } {
    const perfect = accuracy01 >= 0.75;
    this.sightingsCount += 1;
    this.latitudeLockTimer = perfect ? 55 : 35;
    this.morale = Math.min(100, this.morale + (perfect ? 10 : 5));
    this.score += perfect ? 150 : 80;
    this.audio?.playSfx('astrolabeLock');
    this.callbacks?.onHudUpdate(this.getHudSnapshot());
    return { perfect, latDeg: worldYToLatitude(this.shipY) };
  }

  public spendEmergencyGold(): boolean {
    if (this.screen !== 'playing' || this.gold < 25) return false;
    this.gold -= 25;
    this.morale = Math.min(100, this.morale + 22);
    this.citrus = Math.min(100, this.citrus + 22);
    this.water = Math.min(100, this.water + 10);
    this.audio?.playSfx('resupply');
    this.callbacks?.onToast('Issued reserve citrus & gold bonus: +22 Morale, +22 Citrus, +10 Water!');
    this.callbacks?.onHudUpdate(this.getHudSnapshot());
    return true;
  }

  public buyPortSupply(kind: 'water' | 'citrus' | 'hull'): boolean {
    if (this.screen !== 'playing') return false;
    if (kind === 'water' && this.gold >= 20 && this.water < 100) {
      this.gold -= 20;
      this.water = Math.min(100, this.water + 40);
      this.audio?.playSfx('resupply');
      this.callbacks?.onHudUpdate(this.getHudSnapshot());
      return true;
    }
    if (kind === 'citrus' && this.gold >= 25 && (this.citrus < 100 || this.morale < 100)) {
      this.gold -= 25;
      this.citrus = Math.min(100, this.citrus + 40);
      this.morale = Math.min(100, this.morale + 15);
      this.audio?.playSfx('resupply');
      this.callbacks?.onHudUpdate(this.getHudSnapshot());
      return true;
    }
    if (kind === 'hull' && this.gold >= 30 && this.hull < 100) {
      this.gold -= 30;
      this.hull = Math.min(100, this.hull + 35);
      this.audio?.playSfx('resupply');
      this.callbacks?.onHudUpdate(this.getHudSnapshot());
      return true;
    }
    return false;
  }

  public getHudSnapshot(): HudSnapshot {
    return {
      screen: this.screen,
      water: Math.round(this.water),
      citrus: Math.round(this.citrus),
      morale: Math.round(this.morale),
      hull: Math.round(this.hull),
      gold: Math.round(this.gold),
      day: this.day,
      speedKnots: Number(this.speedKnots.toFixed(1)),
      sailEfficiency: this.sailEfficiency,
      latitudeDeg: worldYToLatitude(this.shipY),
      latitudeLocked: this.latitudeLockTimer > 0,
      latitudeLockTimer: Math.max(0, this.latitudeLockTimer),
      zoneName: this.currentWind.zoneName,
      nearbyPort: this.nearbyPort,
      score: Math.round(this.score),
      sightingsCount: this.sightingsCount,
      endReason: this.endReason,
      bestScore: this.bestScore,
      bestDays: this.bestDays,
    };
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.stepSimulation(dt);
  }

  /** Deterministic simulation step (also invoked by window.game.sim) */
  public stepSimulation(dt: number): void {
    this.simTime += dt;

    // Always animate wind streamlines and Cape beacon even on Title screen
    this.updateStreamlines(dt);
    if (this.capeBeacon) {
      const pulse = 1 + Math.sin(this.simTime * 3.2) * 0.18;
      this.capeBeacon.setScale(pulse);
    }

    if (this.screen !== 'playing' || this.modalPaused || this.manualPaused) {
      this.syncShipVisuals();
      this.renderMinimap();
      return;
    }

    // 1. Poll keyboard + touch HUD + hardware gamepad
    let turnInput = 0;
    let trimInput = 0;

    if (this.inputHold.left || this.keys?.a.isDown || this.keys?.left.isDown) turnInput -= 1;
    if (this.inputHold.right || this.keys?.d.isDown || this.keys?.right.isDown) turnInput += 1;
    if (this.inputHold.trimIn || this.keys?.w.isDown || this.keys?.up.isDown) trimInput -= 1;
    if (this.inputHold.trimOut || this.keys?.s.isDown || this.keys?.down.isDown) trimInput += 1;

    // Hardware gamepad support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      if (Math.abs(pad.axes[0] || 0) > 0.22) turnInput += pad.axes[0];
      if (Math.abs(pad.axes[1] || 0) > 0.22) trimInput += pad.axes[1];
    }

    turnInput = Phaser.Math.Clamp(turnInput, -1, 1);
    trimInput = Phaser.Math.Clamp(trimInput, -1, 1);

    // 2. Steer rudder & trim lateen sail
    const scurvyPenalty = this.citrus < 25 ? 0.75 : 1.0;
    this.heading = normalizeAngle(this.heading + turnInput * 1.48 * dt);

    if (Math.abs(trimInput) > 0.05) {
      this.sailAngle = Phaser.Math.Clamp(this.sailAngle + trimInput * 1.55 * scurvyPenalty * dt, -1.22, 1.22);
      if (this.sailSfxCooldown <= 0) {
        this.audio?.playSfx('sailTrim', { volume: 0.45, jitter: 0.08 });
        this.sailSfxCooldown = 0.42;
      }
    }
    this.sailSfxCooldown = Math.max(0, this.sailSfxCooldown - dt);

    // 3. Sample Atlantic Gyre Wind & compute lateen sail aerodynamics
    this.currentWind = sampleWind(this.shipX, this.shipY);
    const windRel = normalizeAngle(this.currentWind.angle - this.heading); // 0 = dead tailwind, ±PI = headwind
    const absWindRel = Math.abs(windRel);

    // Ideal lateen sail trim angle relative to centerline for current point of sail
    const windSide = windRel >= 0 ? 1 : -1;
    let idealSailAngle = 0;
    if (absWindRel < 0.75) {
      // Running downwind: sail angled broadly to catch wind
      idealSailAngle = windSide * 0.15;
    } else if (absWindRel < 2.15) {
      // Broad/beam reach: angle lateen sail diagonally
      idealSailAngle = -windSide * (0.35 + ((absWindRel - 0.75) / 1.4) * 0.55);
    } else {
      // Close-hauled tacking: sheet lateen sail tight
      idealSailAngle = -windSide * 0.95;
    }

    const trimError = Math.abs(this.sailAngle - idealSailAngle);
    const trimMatch = Math.max(0.32, Math.cos(Math.min(Math.PI / 2, trimError * 0.85)));

    let pointOfSailFactor = 1.0;
    if (this.currentWind.isDoldrums) {
      pointOfSailFactor = 0.55;
      this.sailEfficiency = 'Doldrums';
    } else if (absWindRel > 2.66) {
      // Dead into the wind ("in irons" — within ~27° of headwind)
      pointOfSailFactor = 0.18;
      this.sailEfficiency = 'Luffing';
    } else if (absWindRel > 2.0) {
      // Close-hauled tacking — lateen sail shines here!
      pointOfSailFactor = 0.52 + (2.66 - absWindRel) * 0.42;
      this.sailEfficiency = trimMatch > 0.65 ? 'Tacking' : 'Luffing';
    } else {
      // Reaching & running with the trade winds / Volta do Mar gyre
      pointOfSailFactor = 0.86 + Math.sin((absWindRel / 2.0) * Math.PI) * 0.28;
      this.sailEfficiency = trimMatch > 0.68 ? 'Optimal' : 'Tacking';
    }

    // Low morale slightly reduces sailing speed
    const moraleFactor = this.morale < 25 ? 0.78 : 1.0;
    const rawSpeedKnots = Math.max(
      0.8,
      this.currentWind.strength * 9.8 * pointOfSailFactor * (0.45 + 0.55 * trimMatch) * moraleFactor,
    );
    this.speedKnots = Phaser.Math.Linear(this.speedKnots, rawSpeedKnots, Math.min(1, dt * 4.5));

    // Move ship (1 knot ≈ 10.5 world px/s for brisk, rewarding voyage pacing)
    const worldSpeed = this.speedKnots * 10.5;
    this.shipX += Math.cos(this.heading) * worldSpeed * dt;
    this.shipY += Math.sin(this.heading) * worldSpeed * dt;

    // Keep inside world ocean bounds
    this.shipX = Phaser.Math.Clamp(this.shipX, 24, WORLD_WIDTH - 24);
    this.shipY = Phaser.Math.Clamp(this.shipY, 24, WORLD_HEIGHT - 24);

    // 4. Coastline collision deflection
    const push = resolveLandCollision(this.shipX, this.shipY, 18);
    if (push) {
      this.shipX += push.x;
      this.shipY += push.y;
      this.speedKnots *= 0.55;
    }

    // 5. Hidden Shallow Reef detection & collision
    this.reefHitCooldown = Math.max(0, this.reefHitCooldown - dt);
    const revealDist = this.latitudeLockTimer > 0 ? 330 : 175;
    for (const reef of this.reefs) {
      const dist = Phaser.Math.Distance.Between(this.shipX, this.shipY, reef.x, reef.y);
      const targetAlpha = dist < revealDist ? Phaser.Math.Clamp(1 - (dist - 85) / (revealDist - 75), 0.12, 0.96) : 0.06;
      reef.sprite.setAlpha(Phaser.Math.Linear(reef.sprite.alpha, targetAlpha, Math.min(1, dt * 6)));

      if (dist < reef.radius + 14 && this.reefHitCooldown <= 0) {
        this.reefHitCooldown = 1.6;
        this.hull = Math.max(0, this.hull - 22);
        this.morale = Math.max(0, this.morale - 6);
        // Push ship away from reef
        const ang = Math.atan2(this.shipY - reef.y, this.shipX - reef.x);
        this.shipX += Math.cos(ang) * 28;
        this.shipY += Math.sin(ang) * 28;
        this.speedKnots *= 0.35;

        this.audio?.playSfx('reefHit');
        this.cameras.main.shake(220, 0.008);
        this.hullSprite.setTint(0xd93829).setTintMode(Phaser.TintModes.FILL);
        this.time.delayedCall(200, () => {
          if (this.hullSprite && this.hullSprite.active) {
            this.hullSprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
          }
        });
        this.callbacks?.onToast('Struck a hidden shallow reef! -22 Hull Integrity');
        if (this.hull <= 0) {
          this.triggerEnd(false, 'Your caravel shattered on the coastal shoals and sank beneath the waves.');
          return;
        }
      }
    }

    // 6. Nearby Supply Port check
    let foundPort: PortDef | null = null;
    for (const port of PORTS) {
      if (Phaser.Math.Distance.Between(this.shipX, this.shipY, port.x, port.y) <= port.radius) {
        foundPort = port;
        break;
      }
    }
    this.nearbyPort = foundPort;

    // 7. Provisions, Astrolabe drift, & Voyage Day progression
    this.latitudeLockTimer = Math.max(0, this.latitudeLockTimer - dt);
    this.alertCooldown = Math.max(0, this.alertCooldown - dt);

    const daysDelta = dt / 2.6;
    this.dayAccumulator += daysDelta;
    if (this.dayAccumulator >= 1) {
      const wholeDays = Math.floor(this.dayAccumulator);
      this.day += wholeDays;
      this.dayAccumulator -= wholeDays;
    }

    // Deplete water & citrus (faster in doldrums)
    const waterDrain = (this.currentWind.isDoldrums ? 2.15 : 1.25) * daysDelta;
    const citrusDrain = 0.95 * daysDelta;
    this.water = Math.max(0, this.water - waterDrain);
    this.citrus = Math.max(0, this.citrus - citrusDrain);

    // Morale dynamics
    let moraleDelta = 0;
    if (this.citrus < 25) moraleDelta -= 2.3 * daysDelta;
    if (this.water < 20) moraleDelta -= 3.0 * daysDelta;
    if (this.currentWind.isDoldrums || this.speedKnots < 2.2) moraleDelta -= 1.2 * daysDelta;
    if (this.citrus >= 45 && this.water >= 40 && this.speedKnots >= 6.5) moraleDelta += 0.55 * daysDelta;
    this.morale = Phaser.Math.Clamp(this.morale + moraleDelta, 0, 100);

    // Contextual warnings
    if (this.alertCooldown <= 0) {
      if (this.currentWind.isHeadwindBelt && Math.sin(this.heading) > 0.35) {
        this.callbacks?.onToast('Coastal headwinds! Swing west into the Atlantic Gyre (Volta do Mar).');
        this.alertCooldown = 14;
      } else if (this.currentWind.isDoldrums) {
        this.callbacks?.onToast('Equatorial Doldrums! Water drains faster in the calm heat.');
        this.alertCooldown = 14;
      } else if (this.citrus < 25) {
        this.callbacks?.onToast('Scurvy warning! Buy citrus at a port or spend 25 Gold for emergency rations.');
        this.alertCooldown = 12;
      }
    }

    // Score ticks up as the ship progresses south toward the Cape
    const southProgress = Math.max(0, Math.round((this.shipY - START_POS.y) * 0.4));
    this.score = Math.max(this.score, southProgress + this.sightingsCount * 100);

    // 8. Check Loss Conditions
    if (this.water <= 0) {
      this.triggerEnd(false, 'Fresh water casks ran dry in the open Atlantic. The voyage could not continue.');
      return;
    }
    if (this.citrus <= 0) {
      this.triggerEnd(false, 'Scurvy overcame the crew after Vitamin C stores were exhausted.');
      return;
    }
    if (this.morale <= 0) {
      this.triggerEnd(false, 'Exhausted and demoralized, the crew mutinied and turned the caravel back for Lisbon.');
      return;
    }

    // 9. Check Victory Condition: Round the Cape of Good Hope!
    if (this.shipX >= CAPE_FINISH_X && this.shipY >= CAPE_FINISH_MIN_Y) {
      const speedBonus = Math.max(0, (120 - this.day) * 25);
      const supplyBonus = Math.round((this.water + this.citrus + this.morale + this.hull + this.gold) * 2);
      this.score += 1000 + speedBonus + supplyBonus;
      this.triggerEnd(
        true,
        `You harnessed the Volta do Mar gyre and rounded the Cape of Good Hope in ${this.day} days!`,
      );
      return;
    }

    // 10. Wake trail update
    if (this.speedKnots > 1.5 && Math.random() < dt * 16) {
      this.wakeDots.push({
        x: this.shipX - Math.cos(this.heading) * 22,
        y: this.shipY - Math.sin(this.heading) * 22,
        life: 1.0,
      });
    }
    for (let i = this.wakeDots.length - 1; i >= 0; i--) {
      this.wakeDots[i].life -= dt * 0.9;
      if (this.wakeDots[i].life <= 0) this.wakeDots.splice(i, 1);
    }

    this.syncShipVisuals();
    this.renderMinimap();

    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.12) {
      this.hudEmitAccum = 0;
      this.callbacks?.onHudUpdate(this.getHudSnapshot());
    }
  }

  private triggerEnd(victory: boolean, reason: string): void {
    this.screen = victory ? 'victory' : 'gameover';
    this.endReason = reason;
    this.audio?.playSfx(victory ? 'victory' : 'gameover');
    if (victory) {
      if (this.score > this.bestScore) this.bestScore = Math.round(this.score);
      if (this.bestDays === null || this.day < this.bestDays) this.bestDays = this.day;
    }
    const snap = this.getHudSnapshot();
    this.callbacks?.onHudUpdate(snap);
    this.callbacks?.onEndVoyage(victory, snap);
  }

  private syncShipVisuals(): void {
    if (!this.shipContainer) return;
    this.shipContainer.setPosition(this.shipX, this.shipY);
    // caravel_hull points North (-PI/2), so add PI/2 to align with heading (0 = East)
    this.shipContainer.setRotation(this.heading + Math.PI / 2);

    // Lateen sails rotate to sailAngle and billow gently with wind strength
    const flutter = Math.sin(this.simTime * (5 + this.currentWind.strength * 4)) * 0.04;
    const billow = 0.85 + Math.min(0.35, this.speedKnots * 0.03) + flutter;
    this.mainSailSprite.setRotation(this.sailAngle);
    this.mainSailSprite.setScale(0.26, 0.26 * billow);
    this.mizzenSailSprite.setRotation(this.sailAngle * 0.9);
    this.mizzenSailSprite.setScale(0.16, 0.16 * billow);

    // Draw wake foam, local wind vector arrow, Cape bearing chevron, and uncertainty ring
    this.wakeGraphics.clear();

    // Wake foam dots
    for (const d of this.wakeDots) {
      this.wakeGraphics.fillStyle(0xfdf7e6, d.life * 0.65);
      this.wakeGraphics.fillCircle(d.x, d.y, 2 + (1 - d.life) * 5);
    }

    // Dead-reckoning uncertainty ring when Astrolabe lock has expired
    if (this.latitudeLockTimer <= 0 && this.screen === 'playing') {
      const pulseR = 46 + Math.sin(this.simTime * 3) * 4;
      this.wakeGraphics.lineStyle(2, 0xa83226, 0.45);
      this.wakeGraphics.strokeCircle(this.shipX, this.shipY, pulseR);
    }

    // Local wind direction indicator ring around ship
    const wAng = this.currentWind.angle;
    const wColor = this.currentWind.isHeadwindBelt
      ? 0xa83226
      : this.currentWind.isDoldrums
        ? 0x9e8c66
        : 0x26657c;
    const ax1 = this.shipX + Math.cos(wAng) * 38;
    const ay1 = this.shipY + Math.sin(wAng) * 38;
    const ax2 = this.shipX + Math.cos(wAng) * (54 + this.currentWind.strength * 14);
    const ay2 = this.shipY + Math.sin(wAng) * (54 + this.currentWind.strength * 14);
    this.wakeGraphics.lineStyle(2.6, wColor, 0.8);
    this.wakeGraphics.lineBetween(ax1, ay1, ax2, ay2);
    // Arrowhead
    this.wakeGraphics.lineBetween(
      ax2,
      ay2,
      ax2 - Math.cos(wAng - 0.5) * 9,
      ay2 - Math.sin(wAng - 0.5) * 9,
    );
    this.wakeGraphics.lineBetween(
      ax2,
      ay2,
      ax2 - Math.cos(wAng + 0.5) * 9,
      ay2 - Math.sin(wAng + 0.5) * 9,
    );

    // Subtle golden Cape of Good Hope bearing pip
    const capeAng = Math.atan2(CAPE_TIP.y + 45 - this.shipY, CAPE_TIP.x + 15 - this.shipX);
    const cx = this.shipX + Math.cos(capeAng) * 66;
    const cy = this.shipY + Math.sin(capeAng) * 66;
    this.wakeGraphics.fillStyle(0xd4a138, this.latitudeLockTimer > 0 ? 0.95 : 0.45);
    this.wakeGraphics.fillCircle(cx, cy, 4.5);
  }

  private initStreamlines(): void {
    this.streamlines = [];
    for (let i = 0; i < 150; i++) {
      this.streamlines.push({
        x: Math.random() * WORLD_WIDTH,
        y: Math.random() * WORLD_HEIGHT,
        life: Math.random() * 2.4,
        maxLife: 1.8 + Math.random() * 1.4,
      });
    }
  }

  private updateStreamlines(dt: number): void {
    if (!this.windGraphics) return;
    this.windGraphics.clear();

    const cam = this.cameras.main;
    const view = cam.worldView;
    const pad = 120;

    for (const s of this.streamlines) {
      s.life += dt;
      if (
        s.life >= s.maxLife ||
        s.x < view.x - pad ||
        s.x > view.right + pad ||
        s.y < view.y - pad ||
        s.y > view.bottom + pad
      ) {
        s.x = view.x - pad * 0.5 + Math.random() * (view.width + pad);
        s.y = view.y - pad * 0.5 + Math.random() * (view.height + pad);
        s.life = 0;
        s.maxLife = 1.6 + Math.random() * 1.4;
      }

      const w = sampleWind(s.x, s.y);
      const spd = 22 + w.strength * 58;
      const nx = s.x + Math.cos(w.angle) * spd * dt;
      const ny = s.y + Math.sin(w.angle) * spd * dt;

      const fade = Math.sin((s.life / s.maxLife) * Math.PI);
      const len = 16 + w.strength * 28;
      const tx = nx - Math.cos(w.angle) * len;
      const ty = ny - Math.sin(w.angle) * len;

      const color = w.isHeadwindBelt ? 0xa83a28 : w.isDoldrums ? 0x9c8b68 : 0x2a6d85;
      const alpha = fade * (w.isDoldrums ? 0.28 : 0.52);

      this.windGraphics.lineStyle(w.isDoldrums ? 1.5 : 2.1, color, alpha);
      this.windGraphics.lineBetween(tx, ty, nx, ny);

      // Tiny wind chevron at tip
      if (!w.isDoldrums) {
        this.windGraphics.lineBetween(
          nx,
          ny,
          nx - Math.cos(w.angle - 0.55) * 6,
          ny - Math.sin(w.angle - 0.55) * 6,
        );
        this.windGraphics.lineBetween(
          nx,
          ny,
          nx - Math.cos(w.angle + 0.55) * 6,
          ny - Math.sin(w.angle + 0.55) * 6,
        );
      }

      s.x = nx;
      s.y = ny;
    }
  }

  private renderMinimap(): void {
    if (!this.minimapGraphics) return;
    this.minimapGraphics.clear();
    if (this.screen !== 'playing') return;

    // Hide minimap on very tiny screens if crowded, otherwise anchor right side below top HUD
    const sw = this.scale.width;
    const sh = this.scale.height;
    if (sh < 360) return;

    const mapW = sw < 700 ? 78 : 108;
    const mapH = Math.round(mapW * (WORLD_HEIGHT / WORLD_WIDTH));
    const mx = sw - mapW - 14;
    const my = sh < 500 ? 58 : 68;

    // Parchment frame
    this.minimapGraphics.fillStyle(0xf4e7cb, 0.88);
    this.minimapGraphics.fillRoundedRect(mx - 4, my - 4, mapW + 8, mapH + 8, 6);
    this.minimapGraphics.lineStyle(2, 0x7a5519, 0.92);
    this.minimapGraphics.strokeRoundedRect(mx - 4, my - 4, mapW + 8, mapH + 8, 6);

    const sx = mapW / WORLD_WIDTH;
    const sy = mapH / WORLD_HEIGHT;

    // Draw simplified landmasses
    this.minimapGraphics.fillStyle(0xc9ad7a, 0.95);
    for (const poly of LAND_POLYGONS) {
      this.minimapGraphics.beginPath();
      poly.points.forEach((p, idx) => {
        const px = mx + p.x * sx;
        const py = my + p.y * sy;
        if (idx === 0) this.minimapGraphics.moveTo(px, py);
        else this.minimapGraphics.lineTo(px, py);
      });
      this.minimapGraphics.closePath();
      this.minimapGraphics.fillPath();
    }

    // Ports as tiny blue dots
    this.minimapGraphics.fillStyle(0x2d667e, 0.9);
    for (const port of PORTS) {
      this.minimapGraphics.fillCircle(mx + port.x * sx, my + port.y * sy, 2.2);
    }

    // Cape of Good Hope beacon
    this.minimapGraphics.fillStyle(0xa83226, 1);
    this.minimapGraphics.fillCircle(mx + (CAPE_TIP.x + 15) * sx, my + (CAPE_TIP.y + 45) * sy, 3.6);

    // Player Caravel gold pip
    this.minimapGraphics.fillStyle(0xd4a138, 1);
    this.minimapGraphics.lineStyle(1.4, 0x2b1d12, 1);
    this.minimapGraphics.fillCircle(mx + this.shipX * sx, my + this.shipY * sy, 3.8);
    this.minimapGraphics.strokeCircle(mx + this.shipX * sx, my + this.shipY * sy, 3.8);
  }
}
