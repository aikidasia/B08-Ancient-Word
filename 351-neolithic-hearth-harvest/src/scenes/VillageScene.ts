import Phaser from 'phaser';
import type { SettlementSim } from '../simulation';
import type { Role, Season, SimulationState, YieldEvent } from '../types';

const WORLD_W = 1600;
const WORLD_H = 900;

interface VillagerAgent {
  sprite: Phaser.GameObjects.Image;
  shadow: Phaser.GameObjects.Ellipse;
  role: Role | 'idle';
  homeX: number;
  homeY: number;
  targetX: number;
  targetY: number;
  goingToWork: boolean;
  waitTimer: number;
  bobPhase: number;
  speed: number;
}

interface FloatingPopup {
  text: Phaser.GameObjects.Text;
  vy: number;
  life: number;
  maxLife: number;
}

interface AmbientParticle {
  gfx: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  swayPhase: number;
  swayAmp: number;
}

const PLOT_POSITIONS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 985, y: 565 },
  { x: 1110, y: 625 },
  { x: 890, y: 632 },
  { x: 1015, y: 692 },
];

const HUT_POSITIONS: ReadonlyArray<{ x: number; y: number; scale: number }> = [
  { x: 455, y: 558, scale: 0.38 },
  { x: 625, y: 515, scale: 0.36 },
  { x: 335, y: 635, scale: 0.37 },
  { x: 525, y: 690, scale: 0.39 },
];

const STATION_POSITIONS = {
  hearth: { x: 780, y: 615 },
  granary: { x: 810, y: 505 },
  foraging: { x: 255, y: 530 },
  herding: { x: 1275, y: 545 },
  toolmaking: { x: 660, y: 725 },
  potters: { x: 725, y: 452 },
  weavers: { x: 1155, y: 492 },
};

const SEASON_THEMES: Record<
  Season,
  { overlayColor: number; overlayAlpha: number; particleColor: number; windX: number; fallY: number }
> = {
  Spring: { overlayColor: 0x9de090, overlayAlpha: 0.06, particleColor: 0xfff2f5, windX: 18, fallY: 22 },
  Summer: { overlayColor: 0xffd269, overlayAlpha: 0.08, particleColor: 0xffe885, windX: 12, fallY: 8 },
  Autumn: { overlayColor: 0xd97d32, overlayAlpha: 0.13, particleColor: 0xd96b27, windX: 28, fallY: 32 },
  'Dry Winter': { overlayColor: 0x628fb8, overlayAlpha: 0.22, particleColor: 0xdcebf7, windX: 55, fallY: 28 },
};

export class VillageScene extends Phaser.Scene {
  private sim!: SettlementSim;
  private onPlotClick?: (plotId: number) => void;
  private onReady?: () => void;

  private worldContainer!: Phaser.GameObjects.Container;
  private seasonOverlay!: Phaser.GameObjects.Rectangle;
  private hearthGlow!: Phaser.GameObjects.Arc;
  private irrigationGfx!: Phaser.GameObjects.Graphics;
  private riverRippleGfx!: Phaser.GameObjects.Graphics;

  private hutSprites: Phaser.GameObjects.Image[] = [];
  private plotSprites: Phaser.GameObjects.Sprite[] = [];
  private plotLabels: Phaser.GameObjects.Text[] = [];
  private potterSprite!: Phaser.GameObjects.Sprite;
  private weaverSprite!: Phaser.GameObjects.Sprite;
  private granarySprite!: Phaser.GameObjects.Image;
  private hearthSprite!: Phaser.GameObjects.Image;

  private villagers: VillagerAgent[] = [];
  private popups: FloatingPopup[] = [];
  private particles: AmbientParticle[] = [];
  private emberParticles: AmbientParticle[] = [];

  private elapsed = 0;
  private lastUnlockedPotters = false;
  private lastUnlockedWeavers = false;
  private lastHutsCount = 2;

  constructor() {
    super({ key: 'VillageScene' });
  }

  public bindController(
    sim: SettlementSim,
    onPlotClick: (plotId: number) => void,
    onReady: () => void
  ): void {
    this.sim = sim;
    this.onPlotClick = onPlotClick;
    this.onReady = onReady;
  }

  preload(): void {
    this.load.image('valley_bg', 'assets/backgrounds/valley_diorama.png');
    this.load.image('mudbrick_hut', 'assets/sprites/mudbrick_hut.png');
    this.load.image('hearth_fire', 'assets/sprites/hearth_fire.png');
    this.load.image('granary', 'assets/sprites/granary.png');
    this.load.image('animal_pen', 'assets/sprites/animal_pen.png');
    this.load.image('forage_grove', 'assets/sprites/forage_grove.png');
    this.load.image('tool_camp', 'assets/sprites/tool_camp.png');
    this.load.image('villager', 'assets/sprites/villager.png');

    this.load.spritesheet('wheat_plots', 'assets/sprites/wheat_plot_states_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('artisan_workshops', 'assets/sprites/artisan_workshops_2x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
  }

  create(): void {
    this.hutSprites = [];
    this.plotSprites = [];
    this.plotLabels = [];
    this.villagers = [];
    this.popups = [];
    this.particles = [];
    this.emberParticles = [];
    this.lastUnlockedPotters = false;
    this.lastUnlockedWeavers = false;
    this.lastHutsCount = 2;

    this.worldContainer = this.add.container(0, 0);

    // 1. Background Valley Diorama
    const bg = this.add.image(WORLD_W / 2, WORLD_H / 2, 'valley_bg');
    bg.setDisplaySize(WORLD_W, WORLD_H);
    this.worldContainer.add(bg);

    // Subtle animated river ripples layer
    this.riverRippleGfx = this.add.graphics();
    this.worldContainer.add(this.riverRippleGfx);

    // Irrigation channels graphic (drawn once unlocked)
    this.irrigationGfx = this.add.graphics();
    this.worldContainer.add(this.irrigationGfx);

    // 2. Static & Unlockable Diorama Structures (sorted back-to-front by Y)
    // Artisan workshops (hidden until unlocked)
    this.potterSprite = this.add
      .sprite(STATION_POSITIONS.potters.x, STATION_POSITIONS.potters.y, 'artisan_workshops', 0)
      .setScale(0.32)
      .setOrigin(0.5, 0.72)
      .setVisible(false);
    this.worldContainer.add(this.potterSprite);

    this.weaverSprite = this.add
      .sprite(STATION_POSITIONS.weavers.x, STATION_POSITIONS.weavers.y, 'artisan_workshops', 1)
      .setScale(0.32)
      .setOrigin(0.5, 0.72)
      .setVisible(false);
    this.worldContainer.add(this.weaverSprite);

    // Granary
    this.granarySprite = this.add
      .image(STATION_POSITIONS.granary.x, STATION_POSITIONS.granary.y, 'granary')
      .setScale(0.35)
      .setOrigin(0.5, 0.75);
    this.worldContainer.add(this.granarySprite);

    // Forage Grove
    const grove = this.add
      .image(STATION_POSITIONS.foraging.x, STATION_POSITIONS.foraging.y, 'forage_grove')
      .setScale(0.45)
      .setOrigin(0.5, 0.72);
    this.worldContainer.add(grove);

    // Animal Pen
    const pen = this.add
      .image(STATION_POSITIONS.herding.x, STATION_POSITIONS.herding.y, 'animal_pen')
      .setScale(0.46)
      .setOrigin(0.5, 0.65);
    this.worldContainer.add(pen);

    // Mudbrick Huts (2 visible initially, up to 4 as clan grows)
    HUT_POSITIONS.forEach((pos, idx) => {
      const hut = this.add
        .image(pos.x, pos.y, 'mudbrick_hut')
        .setScale(pos.scale)
        .setOrigin(0.5, 0.75)
        .setVisible(idx < 2);
      this.hutSprites.push(hut);
      this.worldContainer.add(hut);
    });

    // 4 Interactive Wheat Farm Plots
    PLOT_POSITIONS.forEach((pos, idx) => {
      const plot = this.add
        .sprite(pos.x, pos.y, 'wheat_plots', idx === 3 ? 0 : 1)
        .setScale(0.38)
        .setOrigin(0.5, 0.68)
        .setInteractive({ useHandCursor: true });

      plot.on('pointerover', () => {
        plot.setScale(0.41);
      });
      plot.on('pointerout', () => {
        plot.setScale(0.38);
      });
      plot.on('pointerdown', () => {
        this.onPlotClick?.(idx);
      });

      const label = this.add
        .text(pos.x, pos.y + 38, '95%', {
          fontFamily: 'VarelaUI, sans-serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#fff8e7',
          backgroundColor: 'rgba(54, 32, 16, 0.76)',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5, 0.5);

      this.plotSprites.push(plot);
      this.plotLabels.push(label);
      this.worldContainer.add([plot, label]);
    });

    // Hearthfire glow + sprite
    this.hearthGlow = this.add
      .circle(STATION_POSITIONS.hearth.x, STATION_POSITIONS.hearth.y - 6, 78, 0xff9b33, 0.22)
      .setBlendMode(Phaser.BlendModes.ADD);
    this.hearthSprite = this.add
      .image(STATION_POSITIONS.hearth.x, STATION_POSITIONS.hearth.y, 'hearth_fire')
      .setScale(0.34)
      .setOrigin(0.5, 0.66);
    this.worldContainer.add([this.hearthGlow, this.hearthSprite]);

    // Toolmaking Camp
    const toolCamp = this.add
      .image(STATION_POSITIONS.toolmaking.x, STATION_POSITIONS.toolmaking.y, 'tool_camp')
      .setScale(0.37)
      .setOrigin(0.5, 0.72);
    this.worldContainer.add(toolCamp);

    // 3. Seasonal Atmospheric Overlay & Ambient Particles
    this.seasonOverlay = this.add
      .rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 0x9de090, 0.06)
      .setDepth(50);
    this.worldContainer.add(this.seasonOverlay);

    for (let i = 0; i < 24; i++) {
      const p = this.add.circle(
        Phaser.Math.Between(0, WORLD_W),
        Phaser.Math.Between(0, WORLD_H),
        Phaser.Math.FloatBetween(2.2, 4.2),
        0xfff2f5,
        0.55
      );
      this.worldContainer.add(p);
      this.particles.push({
        gfx: p,
        vx: 16,
        vy: 20,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: Phaser.Math.FloatBetween(10, 24),
      });
    }

    // Hearth rising sparks
    for (let i = 0; i < 8; i++) {
      const ember = this.add.circle(
        STATION_POSITIONS.hearth.x + Phaser.Math.Between(-12, 12),
        STATION_POSITIONS.hearth.y - Phaser.Math.Between(8, 42),
        Phaser.Math.FloatBetween(1.8, 3.0),
        0xffc14d,
        0.75
      );
      this.worldContainer.add(ember);
      this.emberParticles.push({
        gfx: ember,
        vx: Phaser.Math.FloatBetween(-6, 6),
        vy: Phaser.Math.FloatBetween(-26, -16),
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 8,
      });
    }

    // Bind simulation events
    if (this.sim) {
      this.syncFromState(this.sim.state);
      this.sim.on('stateChanged', this.handleStateChanged, this);
      this.sim.on('yieldPopup', this.handleYieldPopup, this);
    }

    // Responsive layout
    this.layoutViewport(this.scale.width, this.scale.height);
    this.scale.off('resize', this.handleResize, this);
    this.scale.on('resize', this.handleResize, this);

    this.events.once('shutdown', () => {
      if (this.sim) {
        this.sim.off('stateChanged', this.handleStateChanged, this);
        this.sim.off('yieldPopup', this.handleYieldPopup, this);
      }
      this.scale.off('resize', this.handleResize, this);
    });

    this.onReady?.();
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    this.layoutViewport(gameSize.width, gameSize.height);
  }

  private layoutViewport(viewW: number, viewH: number): void {
    if (!this.worldContainer || viewW <= 0 || viewH <= 0) return;
    // Cover the viewport cleanly while centering on the village clearing (x=780, y=565)
    const scaleX = viewW / WORLD_W;
    const scaleY = viewH / WORLD_H;
    const scale = Math.max(scaleX, scaleY);
    this.worldContainer.setScale(scale);

    const worldScaledW = WORLD_W * scale;
    const worldScaledH = WORLD_H * scale;
    // Bias slightly upward so bottom HUD dock leaves the entire village clearing crisp and unobstructed
    const offsetX = (viewW - worldScaledW) * 0.5;
    const offsetY = Math.min(0, Math.max(viewH - worldScaledH, (viewH - worldScaledH) * 0.58));
    this.worldContainer.setPosition(offsetX, offsetY);
  }

  private handleStateChanged(state: SimulationState): void {
    this.syncFromState(state);
  }

  private syncFromState(state: SimulationState): void {
    if (!this.plotSprites.length) return;

    // 1. Update farm plots
    state.plots.forEach((p, idx) => {
      const sprite = this.plotSprites[idx];
      const label = this.plotLabels[idx];
      if (!sprite || !label) return;
      sprite.setFrame(p.visualFrame);
      const fert = Math.round(p.fertility);
      if (p.isFallow) {
        label.setText(`FALLOW ${fert}%`);
        label.setColor('#b6f29c');
      } else if (fert < 30) {
        label.setText(`DRY ${fert}%`);
        label.setColor('#ff9d87');
      } else {
        label.setText(`SOIL ${fert}%`);
        label.setColor('#fff5d6');
      }
    });

    // 2. Update huts
    if (state.hutsCount !== this.lastHutsCount) {
      for (let i = 0; i < this.hutSprites.length; i++) {
        const shouldShow = i < state.hutsCount;
        if (shouldShow && !this.hutSprites[i].visible) {
          this.popInStructure(this.hutSprites[i], HUT_POSITIONS[i].scale);
        } else if (!shouldShow) {
          this.hutSprites[i].setVisible(false);
        }
      }
      this.lastHutsCount = state.hutsCount;
    }

    // 3. Update unlocked artisans
    if (state.unlocks.potters && !this.lastUnlockedPotters) {
      this.lastUnlockedPotters = true;
      this.popInStructure(this.potterSprite, 0.32);
    } else if (!state.unlocks.potters) {
      this.lastUnlockedPotters = false;
      this.potterSprite.setVisible(false);
    }

    if (state.unlocks.weavers && !this.lastUnlockedWeavers) {
      this.lastUnlockedWeavers = true;
      this.popInStructure(this.weaverSprite, 0.32);
    } else if (!state.unlocks.weavers) {
      this.lastUnlockedWeavers = false;
      this.weaverSprite.setVisible(false);
    }

    // 4. Draw irrigation channels if unlocked
    this.irrigationGfx.clear();
    if (state.unlocks.irrigation) {
      this.irrigationGfx.lineStyle(5, 0x5ca4b8, 0.72);
      this.irrigationGfx.beginPath();
      this.irrigationGfx.moveTo(930, 420);
      this.irrigationGfx.lineTo(955, 555);
      this.irrigationGfx.lineTo(1080, 618);
      this.irrigationGfx.moveTo(955, 555);
      this.irrigationGfx.lineTo(860, 622);
      this.irrigationGfx.strokePath();
    }

    // 5. Sync villager agents count & roles
    this.syncVillagers(state);
  }

  private popInStructure(obj: Phaser.GameObjects.Image | Phaser.GameObjects.Sprite, targetScale: number): void {
    obj.setVisible(true);
    obj.setScale(targetScale * 0.2);
    this.tweens.add({
      targets: obj,
      scaleX: targetScale,
      scaleY: targetScale,
      duration: 520,
      ease: 'Back.Out',
    });
  }

  private syncVillagers(state: SimulationState): void {
    const desiredRoles: Array<Role | 'idle'> = [];
    for (let i = 0; i < state.roles.foraging; i++) desiredRoles.push('foraging');
    for (let i = 0; i < state.roles.farming; i++) desiredRoles.push('farming');
    for (let i = 0; i < state.roles.herding; i++) desiredRoles.push('herding');
    for (let i = 0; i < state.roles.toolmaking; i++) desiredRoles.push('toolmaking');
    while (desiredRoles.length < state.population) desiredRoles.push('idle');

    // Add missing villagers
    while (this.villagers.length < desiredRoles.length) {
      const idx = this.villagers.length;
      const hx = STATION_POSITIONS.hearth.x + Phaser.Math.Between(-45, 45);
      const hy = STATION_POSITIONS.hearth.y + Phaser.Math.Between(-25, 35);
      const shadow = this.add.ellipse(hx, hy + 4, 24, 10, 0x26160a, 0.35);
      const sprite = this.add
        .image(hx, hy, 'villager')
        .setScale(0.24)
        .setOrigin(0.5, 0.92);
      this.worldContainer.add([shadow, sprite]);
      const role = desiredRoles[idx];
      const dest = this.getDestinationForRole(role, idx);
      this.villagers.push({
        sprite,
        shadow,
        role,
        homeX: hx,
        homeY: hy,
        targetX: dest.x,
        targetY: dest.y,
        goingToWork: true,
        waitTimer: Phaser.Math.FloatBetween(0.2, 1.5),
        bobPhase: Math.random() * Math.PI * 2,
        speed: Phaser.Math.FloatBetween(54, 72),
      });
    }

    // Remove extra villagers if population dropped
    while (this.villagers.length > desiredRoles.length) {
      const v = this.villagers.pop();
      if (v) {
        v.sprite.destroy();
        v.shadow.destroy();
      }
    }

    // Update role assignments
    for (let i = 0; i < this.villagers.length; i++) {
      const v = this.villagers[i];
      const newRole = desiredRoles[i];
      if (v.role !== newRole) {
        v.role = newRole;
        const dest = this.getDestinationForRole(newRole, i);
        v.targetX = dest.x;
        v.targetY = dest.y;
        v.goingToWork = true;
        v.waitTimer = 0;
      }
    }
  }

  private getDestinationForRole(role: Role | 'idle', seed: number): { x: number; y: number } {
    const jitterX = ((seed * 37) % 44) - 22;
    const jitterY = ((seed * 29) % 30) - 15;
    if (role === 'foraging') {
      return { x: STATION_POSITIONS.foraging.x + 25 + jitterX, y: STATION_POSITIONS.foraging.y + 18 + jitterY };
    }
    if (role === 'farming') {
      const activePlots = this.sim?.state.plots.filter((p) => !p.isFallow) ?? [];
      const chosen = activePlots.length > 0 ? activePlots[seed % activePlots.length].id : seed % 4;
      const pos = PLOT_POSITIONS[chosen] ?? PLOT_POSITIONS[0];
      return { x: pos.x + jitterX * 0.7, y: pos.y + 8 + jitterY * 0.6 };
    }
    if (role === 'herding') {
      return { x: STATION_POSITIONS.herding.x - 15 + jitterX, y: STATION_POSITIONS.herding.y + 24 + jitterY };
    }
    if (role === 'toolmaking') {
      return { x: STATION_POSITIONS.toolmaking.x + jitterX, y: STATION_POSITIONS.toolmaking.y + 10 + jitterY };
    }
    return { x: STATION_POSITIONS.hearth.x + jitterX * 1.4, y: STATION_POSITIONS.hearth.y + 16 + jitterY };
  }

  private handleYieldPopup(ev: YieldEvent): void {
    // Prevent stacked overlapping text from the same station during fast sim or bursts
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const existing = this.popups[i];
      if (existing.life < 0.7 && existing.text.getData('source') === ev.source) {
        existing.text.destroy();
        this.popups.splice(i, 1);
      }
    }

    let x = STATION_POSITIONS.hearth.x;
    let y = STATION_POSITIONS.hearth.y - 30;
    if (ev.source === 'foraging') {
      x = STATION_POSITIONS.foraging.x;
      y = STATION_POSITIONS.foraging.y - 45;
    } else if (ev.source === 'farming' || ev.source === 'fallow') {
      x = 1005;
      y = 595;
    } else if (ev.source === 'herding') {
      x = STATION_POSITIONS.herding.x;
      y = STATION_POSITIONS.herding.y - 40;
    } else if (ev.source === 'winter') {
      x = STATION_POSITIONS.granary.x;
      y = STATION_POSITIONS.granary.y - 55;
    }

    const txt = this.add
      .text(x + Phaser.Math.Between(-18, 18), y, ev.label, {
        fontFamily: 'VarelaUI, sans-serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: ev.color,
        stroke: '#2e1a0d',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(60)
      .setData('source', ev.source);

    this.worldContainer.add(txt);
    this.popups.push({ text: txt, vy: -34, life: 0, maxLife: 1.75 });
  }

  update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.1);
    this.elapsed += dt;

    if (this.sim) {
      this.sim.step(dt);
    }

    const season: Season = this.sim?.state.season ?? 'Spring';
    const theme = SEASON_THEMES[season];

    // 1. Seasonal light shift overlay
    this.seasonOverlay.setFillStyle(theme.overlayColor, theme.overlayAlpha);

    // 2. Warm hearthfire flicker (stronger in Dry Winter!)
    const winterBoost = season === 'Dry Winter' ? 1.35 : 1.0;
    const pulse = 0.2 + Math.sin(this.elapsed * 7.2) * 0.045 + Math.cos(this.elapsed * 13.1) * 0.025;
    this.hearthGlow.setAlpha(pulse * winterBoost);
    this.hearthGlow.setScale(0.95 + Math.sin(this.elapsed * 5.4) * 0.06);

    // 3. Subtle river shimmer
    this.riverRippleGfx.clear();
    this.riverRippleGfx.lineStyle(2, 0xd8f3f7, 0.38);
    for (let i = 0; i < 6; i++) {
      const prog = (this.elapsed * 0.18 + i * 0.17) % 1;
      const rx = 280 + prog * 960;
      const ry = 230 + Math.sin(prog * 3.1 + i) * 32 + prog * 140;
      this.riverRippleGfx.beginPath();
      this.riverRippleGfx.moveTo(rx - 18, ry);
      this.riverRippleGfx.lineTo(rx + 18, ry + 4);
      this.riverRippleGfx.strokePath();
    }

    // 4. Update villagers walking between hearth and work stations
    const animMult = this.sim?.state.paused ? 0 : (this.sim?.state.speed ?? 1);
    const vdt = dt * animMult;
    for (let i = 0; i < this.villagers.length; i++) {
      const v = this.villagers[i];
      if (v.waitTimer > 0) {
        v.waitTimer -= vdt;
        continue;
      }
      const dx = v.targetX - v.sprite.x;
      const dy = v.targetY - v.sprite.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 6) {
        v.waitTimer = Phaser.Math.FloatBetween(1.1, 2.6);
        v.goingToWork = !v.goingToWork;
        if (v.goingToWork) {
          const dest = this.getDestinationForRole(v.role, i);
          v.targetX = dest.x;
          v.targetY = dest.y;
        } else {
          v.targetX = v.homeX;
          v.targetY = v.homeY;
        }
      } else if (vdt > 0) {
        const step = Math.min(dist, v.speed * vdt);
        v.sprite.x += (dx / dist) * step;
        v.sprite.y += (dy / dist) * step;
        v.sprite.setFlipX(dx < -1);
        v.bobPhase += vdt * 11;
        const bob = Math.abs(Math.sin(v.bobPhase)) * 4.5;
        v.shadow.setPosition(v.sprite.x, v.sprite.y + 2);
        v.sprite.setOrigin(0.5, 0.92 + bob * 0.008);
      }
    }

    // 5. Update ambient seasonal particles
    for (const p of this.particles) {
      p.gfx.setFillStyle(theme.particleColor, season === 'Dry Winter' ? 0.65 : 0.48);
      p.swayPhase += dt * 1.8;
      p.gfx.x += (theme.windX + Math.sin(p.swayPhase) * p.swayAmp) * dt;
      p.gfx.y += theme.fallY * dt;
      if (p.gfx.x > WORLD_W + 20) p.gfx.x = -20;
      if (p.gfx.y > WORLD_H + 20) {
        p.gfx.y = -15;
        p.gfx.x = Phaser.Math.Between(0, WORLD_W);
      }
    }

    // 6. Update hearth sparks
    for (const e of this.emberParticles) {
      e.swayPhase += dt * 4.5;
      e.gfx.x += (e.vx + Math.sin(e.swayPhase) * 8) * dt;
      e.gfx.y += e.vy * dt;
      if (e.gfx.y < STATION_POSITIONS.hearth.y - 58) {
        e.gfx.x = STATION_POSITIONS.hearth.x + Phaser.Math.Between(-14, 14);
        e.gfx.y = STATION_POSITIONS.hearth.y - 6;
      }
    }

    // 7. Update floating yield popups
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.life += dt;
      pop.text.y += pop.vy * dt;
      const alpha = Math.max(0, 1 - pop.life / pop.maxLife);
      pop.text.setAlpha(alpha);
      if (pop.life >= pop.maxLife) {
        pop.text.destroy();
        this.popups.splice(i, 1);
      }
    }
  }
}
