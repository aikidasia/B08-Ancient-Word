import Phaser from 'phaser';
import { JUPITER_NIGHTS, VENUS_PHASES } from '../data';
import { sound } from '../audio';
import { LabState, VenusPhaseId } from '../types';

interface Scratch {
  x: number;
  y: number;
  len: number;
  angle: number;
  alpha: number;
}

interface Star {
  nx: number;
  ny: number;
  size: number;
  phase: number;
  speed: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: number;
  size: number;
}

interface PulseRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: number;
}

export class ObservatoryScene extends Phaser.Scene {
  private labState!: LabState;
  private onStateChanged!: () => void;
  private onToast!: (msg: string) => void;

  private bgWorkshop!: Phaser.GameObjects.Image;
  private bgNight!: Phaser.GameObjects.Image;
  private jupiterSprite!: Phaser.GameObjects.Image;
  private gfx!: Phaser.GameObjects.Graphics;
  private fgGfx!: Phaser.GameObjects.Graphics;
  private labelTexts: Phaser.GameObjects.Text[] = [];
  private insetLabel!: Phaser.GameObjects.Text;
  private insetSubLabel!: Phaser.GameObjects.Text;

  private stars: Star[] = [];
  private scratches: Scratch[] = [];
  private sparks: Spark[] = [];
  private pulses: PulseRing[] = [];

  private elapsed = 0;
  private fogClock = 0; // starts in clear crisp air!
  private wasFoggy = false;
  private isPointerDown = false;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private polishPadX = 0;
  private polishPadY = 0;
  private polishPadVisible = false;

  // Workspace bounds computed on resize
  private wsX = 420;
  private wsY = 360;
  private wsR = 200;

  // Cached moon hit targets inside eyepiece
  private moonPositions: { x: number; y: number; index: number }[] = [];

  // Cached predicted phase from orbital model
  public currentModelPhase: VenusPhaseId | 'new' = 'crescent';
  public currentModelIllum = 0.25;
  public currentModelDistNorm = 0.5;

  private boundResize?: () => void;

  constructor() {
    super('ObservatoryScene');
  }

  public bindCallbacks(
    state: LabState,
    onStateChanged: () => void,
    onToast: (msg: string) => void
  ): void {
    this.labState = state;
    this.onStateChanged = onStateChanged;
    this.onToast = onToast;
  }

  preload(): void {
    this.load.image('bg_workshop', 'assets/bg_workshop.png');
    this.load.image('bg_night', 'assets/bg_night_sky.png');
    this.load.image('jupiter', 'assets/jupiter.png');
    this.load.image('wax_seal', 'assets/wax_seal.png');
  }

  create(): void {
    this.elapsed = 0;
    this.fogClock = 0.6;
    this.wasFoggy = false;
    this.isPointerDown = false;
    this.sparks = [];
    this.pulses = [];
    this.labelTexts = [];

    this.bgWorkshop = this.add.image(0, 0, 'bg_workshop').setOrigin(0.5, 0.5).setDepth(0);
    this.bgNight = this.add.image(0, 0, 'bg_night').setOrigin(0.5, 0.5).setDepth(0);

    this.gfx = this.add.graphics().setDepth(2);
    this.jupiterSprite = this.add.image(0, 0, 'jupiter').setOrigin(0.5, 0.5).setDepth(3).setVisible(false);
    this.fgGfx = this.add.graphics().setDepth(4);

    // Orbital diagram labels (reused cleanly)
    const labelStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#f5e6c4',
      stroke: '#090e1c',
      strokeThickness: 4
    };
    for (let i = 0; i < 4; i++) {
      const t = this.add.text(0, 0, '', labelStyle).setOrigin(0.5, 0.5).setDepth(6).setVisible(false);
      this.labelTexts.push(t);
    }

    this.insetLabel = this.add
      .text(0, 0, 'View from Earth', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffdf73',
        stroke: '#090e1c',
        strokeThickness: 3
      })
      .setOrigin(0.5, 0.5)
      .setDepth(6)
      .setVisible(false);

    this.insetSubLabel = this.add
      .text(0, 0, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#f7ead0',
        stroke: '#090e1c',
        strokeThickness: 3
      })
      .setOrigin(0.5, 0.5)
      .setDepth(6)
      .setVisible(false);

    this.initStars();
    this.initScratches();
    this.updateLayout();

    this.boundResize = () => this.updateLayout();
    this.scale.on('resize', this.boundResize);
    this.events.once('shutdown', () => {
      if (this.boundResize) {
        this.scale.off('resize', this.boundResize);
      }
    });

    // Pointer input for lens grinding, clicking Jupiter's moons, and dragging Venus orbit
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      sound.initAndUnlock().catch(() => {});
      this.isPointerDown = true;
      this.lastPointerX = pointer.x;
      this.lastPointerY = pointer.y;
      this.handlePointerDown(pointer.x, pointer.y);
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isPointerDown) return;
      this.handlePointerMove(pointer.x, pointer.y);
      this.lastPointerX = pointer.x;
      this.lastPointerY = pointer.y;
    });

    this.input.on('pointerup', () => {
      this.isPointerDown = false;
      this.polishPadVisible = false;
    });
  }

  private initStars(): void {
    this.stars = [];
    for (let i = 0; i < 85; i++) {
      // Deterministic pseudo-random stars
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 19341.231;
      const nx = s1 - Math.floor(s1);
      const ny = s2 - Math.floor(s2);
      this.stars.push({
        nx,
        ny,
        size: 1 + (i % 3) * 0.75,
        phase: (i * 0.9) % (Math.PI * 2),
        speed: 1.2 + (i % 5) * 0.45
      });
    }
  }

  public initScratches(): void {
    this.scratches = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + (i % 3) * 0.35;
      const dist = 0.14 + ((i * 37) % 68) / 100;
      this.scratches.push({
        x: Math.cos(a) * dist,
        y: Math.sin(a) * dist,
        len: 0.18 + ((i * 19) % 24) / 100,
        angle: a + 0.65 + (i % 4) * 0.3,
        alpha: 0.78
      });
    }
  }

  public updateLayout(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    // Cover-scale backgrounds
    for (const bg of [this.bgWorkshop, this.bgNight]) {
      if (!bg) continue;
      bg.setPosition(w * 0.5, h * 0.5);
      const scale = Math.max(w / bg.width, h / bg.height);
      bg.setScale(scale);
    }

    // Determine workspace center clear of top HUD & right notebook panel
    const isPortrait = w <= 640 && h > w;
    if (this.labState?.screen === 'title') {
      this.wsX = w * 0.5;
      this.wsY = h * 0.5;
      this.wsR = Math.min(w, h) * 0.36;
    } else if (isPortrait) {
      const topPad = 56;
      const availH = h * 0.48 - topPad;
      this.wsX = w * 0.5;
      this.wsY = topPad + availH * 0.56;
      this.wsR = Math.max(84, Math.min(w * 0.36, availH * 0.44));
    } else {
      const panelW = w <= 900 ? 295 : 356;
      const topPad = h <= 460 ? 98 : 88;
      const availW = Math.max(240, w - panelW - 16);
      const availH = Math.max(180, h - topPad - 12);
      this.wsX = availW * 0.5 + 8;
      this.wsY = topPad + availH * 0.52;
      this.wsR = Math.max(88, Math.min(availW * 0.37, availH * 0.43, 220));
    }
  }

  public triggerGoldenPulse(x?: number, y?: number, maxR?: number): void {
    const px = x ?? this.wsX;
    const py = y ?? this.wsY;
    const mr = maxR ?? this.wsR * 1.15;
    this.pulses.push({ x: px, y: py, r: 16, maxR: mr, alpha: 0.95, color: 0xffdf73 });
    for (let i = 0; i < 20; i++) {
      const ang = (i / 20) * Math.PI * 2 + Math.random() * 0.2;
      const spd = 45 + Math.random() * 110;
      this.sparks.push({
        x: px,
        y: py,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.45,
        color: i % 2 === 0 ? 0xffdf73 : 0xfff5d1,
        size: 2 + Math.random() * 2.5
      });
    }
  }

  public clearCanalFogNow(): void {
    // Jump fog clock cleanly to start of a calm crisp-air pocket
    this.fogClock = 0.2;
    this.labState.fogDensity = 0;
    this.labState.isCrispAir = true;
    sound.brass();
    this.onToast('Calm pocket of crisp air — sketch now!');
    this.onStateChanged();
  }

  public stepSimulation(dtSeconds: number): void {
    const dt = Math.min(Math.max(dtSeconds, 0), 0.1);
    this.elapsed += dt;

    // Update sparks & pulse rings
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.life += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vx *= 0.96;
      sp.vy *= 0.96;
      if (sp.life >= sp.maxLife) this.sparks.splice(i, 1);
    }
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const p = this.pulses[i];
      p.r += (p.maxR - p.r) * Math.min(1, dt * 4.5);
      p.alpha -= dt * 1.15;
      if (p.alpha <= 0) this.pulses.splice(i, 1);
    }

    if (!this.labState) return;

    // Stage 2: Canal fog cycle (9.5s total: ~6.0s crisp clear air, ~3.5s rolling canal fog)
    if (this.labState.screen === 'playing' && this.labState.stage === 'observe') {
      this.fogClock = (this.fogClock + dt) % 9.5;
      let density = 0;
      if (this.fogClock < 5.6) {
        density = 0.05 + 0.05 * Math.sin(this.fogClock * 1.1);
      } else if (this.fogClock < 6.5) {
        density = (this.fogClock - 5.6) / 0.9;
      } else if (this.fogClock < 8.4) {
        density = 0.88 + 0.1 * Math.sin(this.fogClock * 3.0);
      } else {
        density = Math.max(0, 1 - (this.fogClock - 8.4) / 1.1);
      }
      this.labState.fogDensity = Phaser.Math.Clamp(density, 0, 1);
      const isCrisp = this.labState.fogDensity < 0.32;
      if (!isCrisp && !this.wasFoggy) {
        sound.fog();
      }
      this.wasFoggy = !isCrisp;
      if (isCrisp !== this.labState.isCrispAir) {
        this.labState.isCrispAir = isCrisp;
        this.onStateChanged();
      }
    }

    // Stage 3: Orbital model animation
    if (this.labState.screen === 'playing' && this.labState.stage === 'models') {
      if (this.labState.modelPlaying) {
        this.labState.orbitAngle = (this.labState.orbitAngle + dt * 0.85) % (Math.PI * 2);
      }
      this.updateOrbitalPhaseTelemetry();
    }
  }

  private handlePointerDown(x: number, y: number): void {
    if (!this.labState || this.labState.screen !== 'playing') return;

    if (this.labState.stage === 'lens') {
      const d = Phaser.Math.Distance.Between(x, y, this.wsX, this.wsY);
      if (d <= this.wsR * 0.95) {
        this.polishPadVisible = true;
        this.polishPadX = x;
        this.polishPadY = y;
        this.applyLensPolish(x, y, 4.2);
      }
    } else if (this.labState.stage === 'observe') {
      if (this.labState.skyTarget === 'jupiter') {
        const d = Phaser.Math.Distance.Between(x, y, this.wsX, this.wsY);
        if (d <= this.wsR * 0.98) {
          this.trySketchMoonAt(x, y);
        }
      }
    } else if (this.labState.stage === 'models') {
      const d = Phaser.Math.Distance.Between(x, y, this.wsX, this.wsY);
      if (d <= this.wsR * 1.15) {
        this.labState.modelPlaying = false;
        this.setOrbitAngleFromPointer(x, y);
      }
    }
  }

  private handlePointerMove(x: number, y: number): void {
    if (!this.labState || this.labState.screen !== 'playing') return;

    if (this.labState.stage === 'lens') {
      const d = Phaser.Math.Distance.Between(x, y, this.wsX, this.wsY);
      if (d <= this.wsR * 0.95) {
        const moveDist = Phaser.Math.Distance.Between(x, y, this.lastPointerX, this.lastPointerY);
        this.polishPadVisible = true;
        this.polishPadX = x;
        this.polishPadY = y;
        if (moveDist > 2) {
          this.applyLensPolish(x, y, Math.min(moveDist * 0.16, 4.5));
        }
      }
    } else if (this.labState.stage === 'models') {
      const d = Phaser.Math.Distance.Between(x, y, this.wsX, this.wsY);
      if (d <= this.wsR * 1.25) {
        this.setOrbitAngleFromPointer(x, y);
      }
    }
  }

  private setOrbitAngleFromPointer(x: number, y: number): void {
    const ang = Math.atan2(y - this.wsY, x - this.wsX);
    this.labState.orbitAngle = (ang + Math.PI * 2) % (Math.PI * 2);
    this.updateOrbitalPhaseTelemetry();
    this.onStateChanged();
  }

  private applyLensPolish(x: number, y: number, amount: number): void {
    if (this.labState.lensComplete) return;
    this.labState.lensClarity = Math.min(100, this.labState.lensClarity + amount);
    sound.grind();

    // Fade nearby scratches
    const nx = (x - this.wsX) / (this.wsR * 0.85);
    const ny = (y - this.wsY) / (this.wsR * 0.85);
    for (const sc of this.scratches) {
      const dist = Phaser.Math.Distance.Between(nx, ny, sc.x, sc.y);
      if (dist < 0.55) {
        sc.alpha = Math.max(0, sc.alpha - amount * 0.035);
      } else {
        sc.alpha = Math.max(0, sc.alpha - amount * 0.008);
      }
    }

    // Glass-dust sparkles
    for (let i = 0; i < 3; i++) {
      this.sparks.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 18,
        vx: (Math.random() - 0.5) * 48,
        vy: (Math.random() - 0.5) * 48,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.25,
        color: 0xf6ebd2,
        size: 1.5 + Math.random() * 1.8
      });
    }

    if (this.labState.lensClarity >= 100 && !this.labState.lensComplete) {
      this.labState.lensComplete = true;
      this.labState.score += 150;
      for (const sc of this.scratches) sc.alpha = 0;
      sound.discovery();
      this.triggerGoldenPulse(this.wsX, this.wsY, this.wsR * 1.25);
      this.onToast('Lens polished to 20× clarity! Ready for Night Sky Log.');
    }
    this.onStateChanged();
  }

  private trySketchMoonAt(x: number, y: number): void {
    if (!this.labState.isCrispAir) {
      sound.error();
      this.onToast('Canal fog blurs the sky — wait for a crisp air pocket!');
      return;
    }

    const nightIdx = this.labState.jupiterNightIndex;
    const sketched = this.labState.jupiterSketched[nightIdx];

    let bestIdx = -1;
    let bestDist = 42; // generous touch/click target
    for (const m of this.moonPositions) {
      if (sketched[m.index]) continue;
      const dist = Phaser.Math.Distance.Between(x, y, m.x, m.y);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = m.index;
      }
    }

    if (bestIdx >= 0) {
      this.sketchJupiterMoon(nightIdx, bestIdx);
    } else {
      // If clicking inside eyepiece near any unsketched moon, give gentle hint
      const remaining = sketched.filter((v) => !v).length;
      if (remaining > 0) {
        this.onToast('Click directly on a glowing gold-ringed moon beside Jupiter!');
      }
    }
  }

  public sketchJupiterMoon(nightIdx: number, moonIdx: number): void {
    if (!this.labState.isCrispAir) {
      sound.error();
      this.onToast('Canal fog obscures the view — wait for crisp air!');
      return;
    }
    const sketched = this.labState.jupiterSketched[nightIdx];
    if (sketched[moonIdx]) return;

    sketched[moonIdx] = true;
    this.labState.score += 25;
    sound.ink();

    const pos = this.moonPositions.find((m) => m.index === moonIdx);
    if (pos) {
      this.triggerGoldenPulse(pos.x, pos.y, 44);
    }

    if (sketched.every(Boolean)) {
      this.labState.score += 50;
      sound.discovery();
      this.triggerGoldenPulse(this.wsX, this.wsY, this.wsR * 1.1);
      const allNightsDone = this.labState.jupiterSketched.every((arr) => arr.every(Boolean));
      if (allNightsDone) {
        this.labState.jupiterComplete = true;
        this.onToast('All 4 nights logged! Jupiter’s moons orbit Jupiter — now observe Venus.');
      } else {
        const nextNight = this.labState.jupiterSketched.findIndex((arr) => !arr.every(Boolean));
        if (nextNight >= 0) {
          this.labState.jupiterNightIndex = nextNight;
          this.onToast(`Night ${nightIdx + 1} recorded! Advancing to ${JUPITER_NIGHTS[nextNight].label}.`);
        }
      }
    }
    this.onStateChanged();
  }

  private computeOrbitalGeometry(): {
    sunX: number;
    sunY: number;
    earthX: number;
    earthY: number;
    venusX: number;
    venusY: number;
    epicycleCenterX: number;
    epicycleCenterY: number;
    epicycleR: number;
    illumination: number;
    distNorm: number;
    phaseId: VenusPhaseId | 'new';
  } {
    const cx = this.wsX;
    const cy = this.wsY;
    const R = this.wsR * 0.88;
    const a = this.labState.orbitAngle;

    let sunX = cx;
    let sunY = cy;
    let earthX = cx;
    let earthY = cy;
    let venusX = cx;
    let venusY = cy;
    let epicycleCenterX = cx;
    let epicycleCenterY = cy;
    let epicycleR = R * 0.28;

    if (this.labState.activeModel === 'ptolemaic') {
      // Earth at center; Sun slowly orbits or sits at fixed right-upper angle so epicycle stays strictly between Earth & Sun
      earthX = cx;
      earthY = cy;
      const sunAngle = -Math.PI * 0.15;
      sunX = cx + Math.cos(sunAngle) * R * 0.92;
      sunY = cy + Math.sin(sunAngle) * R * 0.92;

      // Epicycle center locked on Earth-Sun line (Ptolemaic bound elongation)
      epicycleCenterX = cx + Math.cos(sunAngle) * R * 0.48;
      epicycleCenterY = cy + Math.sin(sunAngle) * R * 0.48;
      epicycleR = R * 0.26;
      venusX = epicycleCenterX + Math.cos(a) * epicycleR;
      venusY = epicycleCenterY + Math.sin(a) * epicycleR;
    } else {
      // Copernican Heliocentric: Sun at center, Venus inner orbit, Earth outer orbit
      sunX = cx;
      sunY = cy;
      earthX = cx - R * 0.86;
      earthY = cy + R * 0.12;
      const venusOrbitR = R * 0.46;
      venusX = cx + Math.cos(a) * venusOrbitR;
      venusY = cy + Math.sin(a) * venusOrbitR;
    }

    // Physical phase angle: angle at Venus between vector to Sun and vector to Earth
    const vsx = sunX - venusX;
    const vsy = sunY - venusY;
    const vex = earthX - venusX;
    const vey = earthY - venusY;
    const vsLen = Math.hypot(vsx, vsy) || 1;
    const veLen = Math.hypot(vex, vey) || 1;
    const cosPhase = Phaser.Math.Clamp((vsx * vex + vsy * vey) / (vsLen * veLen), -1, 1);
    const illumination = (1 + cosPhase) * 0.5;

    // Distance normalization for apparent size
    const distNorm = Phaser.Math.Clamp(veLen / (R * 1.4), 0.25, 1.0);

    let phaseId: VenusPhaseId | 'new' = 'crescent';
    if (illumination < 0.08) phaseId = 'new';
    else if (illumination < 0.38) phaseId = 'crescent';
    else if (illumination < 0.62) phaseId = 'quarter';
    else if (illumination < 0.88) phaseId = 'gibbous';
    else phaseId = 'full';

    return {
      sunX,
      sunY,
      earthX,
      earthY,
      venusX,
      venusY,
      epicycleCenterX,
      epicycleCenterY,
      epicycleR,
      illumination,
      distNorm,
      phaseId
    };
  }

  private updateOrbitalPhaseTelemetry(): void {
    const geom = this.computeOrbitalGeometry();
    this.currentModelPhase = geom.phaseId;
    this.currentModelIllum = geom.illumination;
    this.currentModelDistNorm = geom.distNorm;

    if (geom.phaseId !== 'new') {
      const arr =
        this.labState.activeModel === 'ptolemaic'
          ? this.labState.ptolemaicObservedPhases
          : this.labState.copernicanObservedPhases;
      if (!arr.includes(geom.phaseId)) {
        arr.push(geom.phaseId);
        if (this.labState.activeModel === 'copernican' && (geom.phaseId === 'gibbous' || geom.phaseId === 'full')) {
          this.triggerGoldenPulse(geom.venusX, geom.venusY, 55);
        }
        this.onStateChanged();
      }
    }

    const degEl = document.getElementById('orbit-deg-label');
    const predEl = document.getElementById('orbit-pred-label');
    const sliderEl = document.getElementById('orbit-slider') as HTMLInputElement | null;
    const deg = Math.round((this.labState.orbitAngle * 180) / Math.PI);
    const phaseName =
      geom.phaseId === 'new'
        ? 'New'
        : geom.phaseId.charAt(0).toUpperCase() + geom.phaseId.slice(1);
    if (degEl) degEl.textContent = `Venus Orbit: ${deg}°`;
    if (predEl) predEl.textContent = `Predicted: ${phaseName} (${Math.round(geom.illumination * 100)}%)`;
    if (sliderEl && this.labState.modelPlaying) sliderEl.value = String(deg);
  }

  update(_time: number, delta: number): void {
    this.stepSimulation(delta / 1000);
    this.renderFrame();
  }

  private renderFrame(): void {
    this.gfx.clear();
    this.fgGfx.clear();
    this.jupiterSprite.setVisible(false);
    this.insetLabel.setVisible(false);
    this.insetSubLabel.setVisible(false);
    for (const t of this.labelTexts) t.setVisible(false);

    if (!this.labState) return;

    const isWorkshop = this.labState.screen === 'playing' && this.labState.stage === 'lens';
    this.bgWorkshop.setVisible(isWorkshop);
    this.bgNight.setVisible(!isWorkshop);

    if (this.labState.screen === 'title' || this.labState.stage === 'defense') {
      this.renderStarfieldAndAstrolabe();
    } else if (this.labState.stage === 'lens') {
      this.renderLensWorkshop();
    } else if (this.labState.stage === 'observe') {
      this.renderNightTelescope();
    } else if (this.labState.stage === 'models') {
      this.renderOrbitalModels();
    }

    this.renderSparksAndPulses();
  }

  private renderStarfieldAndAstrolabe(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    // Twinkling stars across night sky
    for (const st of this.stars) {
      const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(this.elapsed * st.speed + st.phase));
      this.gfx.fillStyle(0xffefc2, alpha);
      this.gfx.fillCircle(st.nx * w, st.ny * h * 0.78, st.size);
    }

    // Subtle rotating golden astrolabe arcs
    const cx = w * 0.5;
    const cy = h * 0.46;
    const r = Math.min(w, h) * 0.38;
    this.gfx.lineStyle(1.5, 0xf0c96e, 0.24);
    this.gfx.strokeCircle(cx, cy, r);
    this.gfx.strokeCircle(cx, cy, r * 0.68);
    const rot = this.elapsed * 0.12;
    this.gfx.beginPath();
    this.gfx.moveTo(cx + Math.cos(rot) * r, cy + Math.sin(rot) * r);
    this.gfx.lineTo(cx - Math.cos(rot) * r, cy - Math.sin(rot) * r);
    this.gfx.moveTo(cx + Math.cos(rot + Math.PI * 0.5) * r, cy + Math.sin(rot + Math.PI * 0.5) * r);
    this.gfx.lineTo(cx - Math.cos(rot + Math.PI * 0.5) * r, cy - Math.sin(rot + Math.PI * 0.5) * r);
    this.gfx.strokePath();
  }

  private renderLensWorkshop(): void {
    const cx = this.wsX;
    const cy = this.wsY;
    const r = this.wsR * 0.84;
    const clarity = this.labState.lensClarity / 100;

    // Soft cast shadow on workbench
    this.gfx.fillStyle(0x0b0704, 0.46);
    this.gfx.fillCircle(cx + 8, cy + 12, r + 22);

    // Outer brass & walnut lens grinding jig
    this.gfx.fillStyle(0x4a3019, 1);
    this.gfx.fillCircle(cx, cy, r + 22);
    this.gfx.lineStyle(4, 0xc9973b, 1);
    this.gfx.strokeCircle(cx, cy, r + 20);
    this.gfx.fillStyle(0x8c6426, 1);
    this.gfx.fillCircle(cx, cy, r + 11);
    this.gfx.lineStyle(2, 0xf5d47a, 0.9);
    this.gfx.strokeCircle(cx, cy, r + 10);

    // Engraved brass tick marks
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      const r1 = r + 11;
      const r2 = r + (i % 3 === 0 ? 19 : 15);
      this.gfx.lineStyle(1.5, 0x2a1a0c, 0.65);
      this.gfx.beginPath();
      this.gfx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      this.gfx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
      this.gfx.strokePath();
    }

    // Glass disc interior: transitions from frosted hazy grey-blue to crystal deep sapphire-amber clarity
    this.gfx.fillStyle(0x162540, 0.42 + clarity * 0.42);
    this.gfx.fillCircle(cx, cy, r);

    // Subtle magnified starlight peeking through as lens clears!
    if (clarity > 0.25) {
      const starAlpha = (clarity - 0.25) * 0.95;
      for (let i = 0; i < 14; i++) {
        const a = i * 2.3999;
        const d = ((i * 29) % 78) / 100 * r * 0.85;
        const sx = cx + Math.cos(a) * d;
        const sy = cy + Math.sin(a) * d;
        this.gfx.fillStyle(0xffefc2, starAlpha * (0.5 + 0.5 * Math.sin(this.elapsed * 3 + i)));
        this.gfx.fillCircle(sx, sy, 1.5 + (i % 2));
      }
    }

    // Frosted grinding haze that clears with polish
    const hazeAlpha = Math.max(0, (1 - clarity) * 0.62);
    if (hazeAlpha > 0.01) {
      this.gfx.fillStyle(0xe8dec5, hazeAlpha);
      this.gfx.fillCircle(cx, cy, r - 2);
    }

    // Glass specular highlight curve
    this.gfx.lineStyle(6, 0xffffff, 0.14 + clarity * 0.26);
    this.gfx.beginPath();
    this.gfx.arc(cx, cy, r * 0.76, -Math.PI * 0.78, -Math.PI * 0.34);
    this.gfx.strokePath();

    // Remaining scratches on glass
    for (const sc of this.scratches) {
      if (sc.alpha <= 0.02) continue;
      const sx = cx + sc.x * r * 0.82;
      const sy = cy + sc.y * r * 0.82;
      const half = sc.len * r * 0.5;
      const dx = Math.cos(sc.angle) * half;
      const dy = Math.sin(sc.angle) * half;
      this.fgGfx.lineStyle(2, 0xf6ebd2, sc.alpha);
      this.fgGfx.beginPath();
      this.fgGfx.moveTo(sx - dx, sy - dy);
      this.fgGfx.lineTo(sx + dx, sy + dy);
      this.fgGfx.strokePath();
    }

    // Subtle prompt on untouched lens so players immediately know to rub the glass
    if (this.labState.lensClarity < 2) {
      this.labelTexts[0]
        .setText('Rub Glass to Polish')
        .setPosition(cx, cy + r * 0.56)
        .setVisible(true);
    }

    // Golden completion halo
    if (this.labState.lensComplete) {
      const pulse = 0.55 + 0.45 * Math.sin(this.elapsed * 4);
      this.fgGfx.lineStyle(4, 0xffdf73, pulse);
      this.fgGfx.strokeCircle(cx, cy, r + 4);
    }

    // Leather polishing pad while dragging
    if (this.polishPadVisible && !this.labState.lensComplete) {
      this.fgGfx.fillStyle(0x6e4322, 0.9);
      this.fgGfx.fillCircle(this.polishPadX, this.polishPadY, 24);
      this.fgGfx.lineStyle(2, 0xd8a852, 0.9);
      this.fgGfx.strokeCircle(this.polishPadX, this.polishPadY, 24);
      this.fgGfx.fillStyle(0xfff5dc, 0.35);
      this.fgGfx.fillCircle(this.polishPadX - 6, this.polishPadY - 6, 8);
    }
  }

  private renderNightTelescope(): void {
    const cx = this.wsX;
    const cy = this.wsY;
    const r = this.wsR * 0.86;

    // Outer leather-wrapped brass telescope bezel
    this.gfx.fillStyle(0x060912, 0.6);
    this.gfx.fillCircle(cx + 6, cy + 10, r + 28);

    // Aged leather sleeve ring
    this.gfx.fillStyle(0x3a2414, 1);
    this.gfx.fillCircle(cx, cy, r + 26);
    this.gfx.lineStyle(2, 0x6b4728, 0.85);
    this.gfx.strokeCircle(cx, cy, r + 22);

    // Burnished brass eyepiece rim
    this.gfx.fillStyle(0xb5852f, 1);
    this.gfx.fillCircle(cx, cy, r + 13);
    this.gfx.lineStyle(3, this.labState.isCrispAir ? 0xffdf73 : 0x7c6e58, 0.95);
    this.gfx.strokeCircle(cx, cy, r + 13);

    // Deep midnight sky aperture
    this.gfx.fillStyle(0x060b18, 1);
    this.gfx.fillCircle(cx, cy, r);

    // Subtle brass crosshair reticle
    this.gfx.lineStyle(1, 0xc9973b, 0.22);
    this.gfx.beginPath();
    this.gfx.moveTo(cx - r + 6, cy);
    this.gfx.lineTo(cx + r - 6, cy);
    this.gfx.moveTo(cx, cy - r + 6);
    this.gfx.lineTo(cx, cy + r - 6);
    this.gfx.strokePath();

    // Stars inside eyepiece
    const turb = this.labState.fogDensity * 3.5;
    for (let i = 0; i < 36; i++) {
      const ang = i * 2.3999;
      const d = Math.sqrt((i + 1) / 38) * (r - 12);
      const sx = cx + Math.cos(ang) * d + Math.sin(this.elapsed * 9 + i) * turb * 0.5;
      const sy = cy + Math.sin(ang) * d;
      const alpha = (1 - this.labState.fogDensity * 0.78) * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(this.elapsed * 2.5 + i)));
      this.gfx.fillStyle(0xfff1c9, alpha);
      this.gfx.fillCircle(sx, sy, 1 + (i % 2) * 0.7);
    }

    const jitterX = Math.sin(this.elapsed * 13) * turb;
    const jitterY = Math.cos(this.elapsed * 11) * turb * 0.6;

    if (this.labState.skyTarget === 'jupiter') {
      // Render Jupiter sprite in center
      const jupSize = Math.max(38, r * 0.28);
      this.jupiterSprite
        .setVisible(true)
        .setPosition(cx + jitterX, cy + jitterY)
        .setDisplaySize(jupSize, jupSize)
        .setAlpha(Math.max(0.22, 1 - this.labState.fogDensity * 0.72));

      // Render Jupiter's 4 moons for the current night
      const nightIdx = this.labState.jupiterNightIndex;
      const night = JUPITER_NIGHTS[nightIdx];
      const sketched = this.labState.jupiterSketched[nightIdx];
      this.moonPositions = [];

      // Faint equatorial guide line
      this.fgGfx.lineStyle(1, 0xf0c96e, 0.16);
      this.fgGfx.beginPath();
      this.fgGfx.moveTo(cx - r * 0.88, cy);
      this.fgGfx.lineTo(cx + r * 0.88, cy);
      this.fgGfx.strokePath();

      night.moons.forEach((normOffset, idx) => {
        const mx = cx + normOffset * (r * 0.82) + jitterX;
        const my = cy + (idx % 2 === 0 ? -2 : 2) + jitterY;
        this.moonPositions.push({ x: mx, y: my, index: idx });

        const isSketched = sketched[idx];
        const visAlpha = Math.max(0.18, 1 - this.labState.fogDensity * 0.82);

        // Soft starlight glow
        this.fgGfx.fillStyle(isSketched ? 0xffdf73 : 0xeef5ff, visAlpha * 0.35);
        this.fgGfx.fillCircle(mx, my, isSketched ? 11 : 8);
        // Core moon dot
        this.fgGfx.fillStyle(isSketched ? 0xffef9e : 0xffffff, visAlpha);
        this.fgGfx.fillCircle(mx, my, 4.2);

        // Pulsing reticle on unsketched moons during Crisp Air
        if (!isSketched && this.labState.isCrispAir) {
          const pulseR = 12 + Math.sin(this.elapsed * 5 + idx) * 3;
          this.fgGfx.lineStyle(1.8, 0xffdf73, 0.82);
          this.fgGfx.strokeCircle(mx, my, pulseR);
        } else if (isSketched) {
          this.fgGfx.lineStyle(2, 0xffdf73, 0.9);
          this.fgGfx.strokeCircle(mx, my, 9);
        }
      });

      // West / East eyepiece cardinal labels
      this.labelTexts[0].setText('W').setPosition(cx - r + 18, cy - 14).setVisible(true);
      this.labelTexts[1].setText('E').setPosition(cx + r - 18, cy - 14).setVisible(true);
    } else {
      // Render Venus with accurate phase & apparent diameter!
      const phaseData = VENUS_PHASES[this.labState.venusCycleIndex];
      const scaleFactor = r / 170;
      const vRadius = Math.max(14, phaseData.apparentRadius * scaleFactor);
      const visAlpha = Math.max(0.2, 1 - this.labState.fogDensity * 0.75);

      this.drawVenusPhaseDisc(
        this.fgGfx,
        cx + jitterX,
        cy + jitterY,
        vRadius,
        phaseData.illumination,
        visAlpha
      );

      if (this.labState.venusRecorded[phaseData.id]) {
        const pulse = 0.55 + 0.45 * Math.sin(this.elapsed * 4);
        this.fgGfx.lineStyle(2.5, 0xffdf73, pulse);
        this.fgGfx.strokeCircle(cx, cy, vRadius + 14);
      }
    }

    // Rolling Venetian canal fog clouds clipped nicely inside eyepiece circle
    if (this.labState.fogDensity > 0.08) {
      const fd = this.labState.fogDensity;
      for (let i = 0; i < 6; i++) {
        const drift = ((this.elapsed * (18 + i * 5) + i * 73) % (r * 2.2)) - r * 1.1;
        const fy = cy + ((i - 2.5) / 3) * r * 0.72;
        const fx = cx + drift * 0.55;
        const cloudR = Math.min(r * 0.55, r - Math.hypot(fx - cx, fy - cy) + 28);
        if (cloudR > 16) {
          this.fgGfx.fillStyle(0xa8b6c9, fd * 0.34);
          this.fgGfx.fillCircle(fx, fy, cloudR * 0.65);
        }
      }
      // Overall milky veil inside lens
      this.fgGfx.fillStyle(0x94a3b8, fd * 0.36);
      this.fgGfx.fillCircle(cx, cy, r - 2);
    }

    // Eyepiece crisp-air glowing brass rim indicator
    if (this.labState.isCrispAir) {
      const glow = 0.4 + 0.35 * Math.sin(this.elapsed * 4.5);
      this.fgGfx.lineStyle(3, 0xffdf73, glow);
      this.fgGfx.strokeCircle(cx, cy, r + 4);
    }
  }

  private drawVenusPhaseDisc(
    graphics: Phaser.GameObjects.Graphics,
    cx: number,
    cy: number,
    radius: number,
    illumination: number,
    alpha: number
  ): void {
    // Subtle outer glow
    graphics.fillStyle(0xffefc2, alpha * 0.16);
    graphics.fillCircle(cx, cy, radius * 1.38);

    // Dark unlit night side of Venus
    graphics.fillStyle(0x131d35, alpha);
    graphics.fillCircle(cx, cy, radius);

    // Lit side rendered via horizontal scanline chords for exact astronomical terminator!
    // illumination in [0..1]: right limb is sunlit; terminator x = radius * (1 - 2 * illumination) * cos(theta)
    const k = 1 - 2 * Phaser.Math.Clamp(illumination, 0, 1);
    graphics.fillStyle(0xfff1c4, alpha);
    const steps = Math.max(18, Math.round(radius * 1.6));
    for (let i = -steps; i <= steps; i++) {
      const ny = i / steps;
      const halfW = Math.sqrt(Math.max(0, 1 - ny * ny));
      const xRight = cx + halfW * radius;
      const xLeft = cx + k * halfW * radius;
      if (xRight > xLeft) {
        graphics.fillRect(xLeft, cy + ny * radius - 0.8, xRight - xLeft, 1.8);
      }
    }

    // Delicate limb outline
    graphics.lineStyle(1.5, 0xf0c96e, alpha * 0.65);
    graphics.strokeCircle(cx, cy, radius);
  }

  private renderOrbitalModels(): void {
    const cx = this.wsX;
    const cy = this.wsY;
    const R = this.wsR * 0.88;
    const geom = this.computeOrbitalGeometry();

    // Parchment-edged celestial chart circle
    this.gfx.fillStyle(0x091022, 0.88);
    this.gfx.fillCircle(cx, cy, R + 24);
    this.gfx.lineStyle(2.5, 0xc9973b, 0.9);
    this.gfx.strokeCircle(cx, cy, R + 24);
    this.gfx.lineStyle(1, 0xf0c96e, 0.25);
    this.gfx.strokeCircle(cx, cy, R + 16);

    if (this.labState.activeModel === 'ptolemaic') {
      // Sun's deferent around Earth
      this.gfx.lineStyle(1.5, 0xf0c96e, 0.35);
      this.gfx.strokeCircle(cx, cy, R * 0.92);
      // Deferent of Venus's epicycle center
      this.gfx.lineStyle(1.5, 0x8ea9d8, 0.35);
      this.gfx.strokeCircle(cx, cy, R * 0.48);
      // Earth-Sun alignment line
      this.gfx.lineStyle(1.2, 0xf0c96e, 0.35);
      this.gfx.beginPath();
      this.gfx.moveTo(geom.earthX, geom.earthY);
      this.gfx.lineTo(geom.sunX, geom.sunY);
      this.gfx.strokePath();
      // Venus's Epicycle circle
      this.gfx.lineStyle(2, 0xffdf73, 0.72);
      this.gfx.strokeCircle(geom.epicycleCenterX, geom.epicycleCenterY, geom.epicycleR);
      this.gfx.fillStyle(0xf0c96e, 0.75);
      this.gfx.fillCircle(geom.epicycleCenterX, geom.epicycleCenterY, 3);
    } else {
      // Copernican concentric orbits around Sun
      this.gfx.lineStyle(2, 0xffdf73, 0.78);
      this.gfx.strokeCircle(cx, cy, R * 0.46); // Venus orbit
      this.gfx.lineStyle(1.8, 0x6ea6d8, 0.55);
      this.gfx.strokeCircle(cx, cy, R * 0.87); // Earth orbit
    }

    // Sunlight ray (Sun -> Venus) and Sightline (Earth -> Venus)
    this.fgGfx.lineStyle(1.8, 0xffdf73, 0.52);
    this.fgGfx.beginPath();
    this.fgGfx.moveTo(geom.sunX, geom.sunY);
    this.fgGfx.lineTo(geom.venusX, geom.venusY);
    this.fgGfx.strokePath();

    this.fgGfx.lineStyle(1.8, 0x7bc2ff, 0.65);
    this.fgGfx.beginPath();
    this.fgGfx.moveTo(geom.earthX, geom.earthY);
    this.fgGfx.lineTo(geom.venusX, geom.venusY);
    this.fgGfx.strokePath();

    // Draw Sun
    this.fgGfx.fillStyle(0xffdf73, 0.25);
    this.fgGfx.fillCircle(geom.sunX, geom.sunY, 26);
    this.fgGfx.fillStyle(0xf5b83d, 1);
    this.fgGfx.fillCircle(geom.sunX, geom.sunY, 16);
    this.fgGfx.fillStyle(0xfff5c0, 1);
    this.fgGfx.fillCircle(geom.sunX - 3, geom.sunY - 3, 7);

    // Draw Earth
    this.fgGfx.fillStyle(0x3a78b5, 1);
    this.fgGfx.fillCircle(geom.earthX, geom.earthY, 12);
    this.fgGfx.fillStyle(0x63a668, 0.9);
    this.fgGfx.fillCircle(geom.earthX - 3, geom.earthY - 2, 4.5);
    this.fgGfx.fillCircle(geom.earthX + 4, geom.earthY + 3, 3.5);
    this.fgGfx.lineStyle(1.5, 0xa8d8ff, 0.85);
    this.fgGfx.strokeCircle(geom.earthX, geom.earthY, 12);

    // Draw Venus with sunlit hemisphere facing the Sun!
    const sunDir = Math.atan2(geom.sunY - geom.venusY, geom.sunX - geom.venusX);
    this.fgGfx.fillStyle(0x162038, 1);
    this.fgGfx.fillCircle(geom.venusX, geom.venusY, 10);
    this.fgGfx.fillStyle(0xfff0be, 1);
    this.fgGfx.slice(geom.venusX, geom.venusY, 10, sunDir - Math.PI * 0.5, sunDir + Math.PI * 0.5, false);
    this.fgGfx.fillPath();
    this.fgGfx.lineStyle(1.8, 0xffdf73, 0.95);
    this.fgGfx.strokeCircle(geom.venusX, geom.venusY, 10);

    // Golden starlight pulse around proven Copernican gibbous/full alignment
    if (
      this.labState.activeModel === 'copernican' &&
      (geom.phaseId === 'gibbous' || geom.phaseId === 'full')
    ) {
      const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 6);
      this.fgGfx.lineStyle(3, 0xffdf73, pulse);
      this.fgGfx.strokeCircle(geom.venusX, geom.venusY, 17 + pulse * 5);
    }

    // Labels for Sun, Earth, Venus
    this.labelTexts[0].setText('Sun').setPosition(geom.sunX, geom.sunY + 26).setVisible(true);
    this.labelTexts[1].setText('Earth').setPosition(geom.earthX, geom.earthY + 22).setVisible(true);
    this.labelTexts[2].setText('Venus').setPosition(geom.venusX, geom.venusY - 19).setVisible(true);

    // Predicted View from Earth mini-eyepiece inset (bottom-left of workspace)
    const insetR = Math.max(32, Math.min(44, this.wsR * 0.22));
    const insetX = Math.max(insetR + 18, cx - R - 18);
    const insetY = Math.min(this.scale.height - insetR - 30, cy + R - 10);

    this.fgGfx.fillStyle(0x080e1d, 0.95);
    this.fgGfx.fillCircle(insetX, insetY, insetR);
    this.fgGfx.lineStyle(2.5, 0xc9973b, 1);
    this.fgGfx.strokeCircle(insetX, insetY, insetR);

    const apparentR = Phaser.Math.Clamp((1.15 - geom.distNorm) * insetR * 0.62, 8, insetR * 0.58);
    this.drawVenusPhaseDisc(this.fgGfx, insetX, insetY, apparentR, geom.illumination, 1);

    const phaseName =
      geom.phaseId === 'new'
        ? 'New'
        : geom.phaseId.charAt(0).toUpperCase() + geom.phaseId.slice(1);
    this.insetLabel.setPosition(insetX, insetY - insetR - 12).setVisible(true);
    this.insetSubLabel
      .setText(`${phaseName} (${Math.round(geom.illumination * 100)}%)`)
      .setPosition(insetX, insetY + insetR + 13)
      .setVisible(true);
  }

  private renderSparksAndPulses(): void {
    for (const p of this.pulses) {
      this.fgGfx.lineStyle(3, p.color, Math.max(0, p.alpha));
      this.fgGfx.strokeCircle(p.x, p.y, p.r);
    }
    for (const sp of this.sparks) {
      const a = 1 - sp.life / sp.maxLife;
      this.fgGfx.fillStyle(sp.color, a);
      this.fgGfx.fillCircle(sp.x, sp.y, sp.size);
    }
  }
}
