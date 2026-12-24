import Phaser from 'phaser';
import { DomainState, LandmarkId, SeasonName } from '../types';
import { getTownTier } from '../sim/economy';

interface MapTransform {
  x: number;
  y: number;
  width: number;
  height: number;
  scale: number;
}

interface AmbientParticle {
  gfx: Phaser.GameObjects.Arc | Phaser.GameObjects.Rectangle;
  vx: number;
  vy: number;
  phase: number;
  baseAlpha: number;
}

const MAP_W = 2048;
const MAP_H = 1024;

// Normalized coordinates on assets/backgrounds/domain_map.png
const PADDY_SPOTS: Array<{ nx: number; ny: number; s: number }> = [
  { nx: 0.30, ny: 0.41, s: 0.72 },
  { nx: 0.43, ny: 0.41, s: 0.68 },
  { nx: 0.24, ny: 0.54, s: 0.78 },
  { nx: 0.38, ny: 0.57, s: 0.76 },
  { nx: 0.44, ny: 0.72, s: 0.80 },
];

export class DomainScene extends Phaser.Scene {
  private mapBg!: Phaser.GameObjects.Image;
  private castleSprite!: Phaser.GameObjects.Image;
  private paddySprites: Phaser.GameObjects.Sprite[] = [];
  private townMain!: Phaser.GameObjects.Sprite;
  private townEast!: Phaser.GameObjects.Sprite;
  private townSouth!: Phaser.GameObjects.Sprite;
  private edoGateSprite!: Phaser.GameObjects.Image;
  private processionSprite!: Phaser.GameObjects.Image;

  private seasonTintRect!: Phaser.GameObjects.Rectangle;
  private typhoonOverlay!: Phaser.GameObjects.Rectangle;
  private particles: AmbientParticle[] = [];
  private rainLines: Array<{ gfx: Phaser.GameObjects.Line; speed: number }> = [];
  private lanternGlows: Phaser.GameObjects.Arc[] = [];
  private labelBadges: Array<{
    container: Phaser.GameObjects.Container;
    nx: number;
    ny: number;
  }> = [];

  private mapTx: MapTransform = { x: 0, y: 0, width: MAP_W, height: MAP_H, scale: 1 };
  private currentState: DomainState | null = null;
  private onLandmarkClick: ((id: LandmarkId) => void) | null = null;
  private onReadyCallback: (() => void) | null = null;
  private processionTween: Phaser.Tweens.Tween | null = null;
  private ambientTime = 0;

  constructor() {
    super('DomainScene');
  }

  setCallbacks(
    onLandmarkClick: (id: LandmarkId) => void,
    onReady: () => void
  ): void {
    this.onLandmarkClick = onLandmarkClick;
    this.onReadyCallback = onReady;
  }

  preload(): void {
    this.load.image('domain_map', 'assets/backgrounds/domain_map.png');
    this.load.image('castle_keep', 'assets/sprites/castle_keep.png');
    this.load.spritesheet('paddy_states', 'assets/sprites/paddy_states_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
    this.load.spritesheet('town_district', 'assets/sprites/town_district_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.image('edo_gate', 'assets/sprites/edo_gate.png');
    this.load.image('procession', 'assets/sprites/procession.png');
  }

  create(): void {
    this.paddySprites = [];
    this.particles = [];
    this.rainLines = [];
    this.lanternGlows = [];
    this.labelBadges = [];

    // 1. Base Ukiyo-e Domain Map
    this.mapBg = this.add.image(0, 0, 'domain_map').setOrigin(0, 0).setDepth(0);

    // 2. Terraced Rice Paddies (5 clusters along the west bank)
    for (let i = 0; i < PADDY_SPOTS.length; i++) {
      const paddy = this.add
        .sprite(0, 0, 'paddy_states', 0)
        .setOrigin(0.5, 0.5)
        .setDepth(10 + i)
        .setInteractive({ useHandCursor: true });
      paddy.on('pointerdown', () => this.emitLandmark('paddies', paddy));
      paddy.on('pointerover', () => paddy.setTint(0xfff5d6));
      paddy.on('pointerout', () => paddy.clearTint());
      this.paddySprites.push(paddy);
    }

    // 3. Castle Keep (Tenshukaku) on the upper-left stone plateau
    this.castleSprite = this.add
      .image(0, 0, 'castle_keep')
      .setOrigin(0.5, 0.85)
      .setDepth(20)
      .setInteractive({ useHandCursor: true });
    this.castleSprite.on('pointerdown', () => this.emitLandmark('castle', this.castleSprite));
    this.castleSprite.on('pointerover', () => this.castleSprite.setTint(0xfff5d6));
    this.castleSprite.on('pointerout', () => this.castleSprite.clearTint());

    // 4. Growing Jokamachi (Castle-Town Merchant & Artisan District)
    this.townMain = this.add
      .sprite(0, 0, 'town_district', 0)
      .setOrigin(0.5, 0.65)
      .setDepth(25)
      .setInteractive({ useHandCursor: true });
    this.townEast = this.add
      .sprite(0, 0, 'town_district', 0)
      .setOrigin(0.5, 0.65)
      .setDepth(26)
      .setVisible(false)
      .setInteractive({ useHandCursor: true });
    this.townSouth = this.add
      .sprite(0, 0, 'town_district', 1)
      .setOrigin(0.5, 0.65)
      .setDepth(27)
      .setVisible(false)
      .setInteractive({ useHandCursor: true });

    [this.townMain, this.townEast, this.townSouth].forEach((s) => {
      s.on('pointerdown', () => this.emitLandmark('town', s));
      s.on('pointerover', () => s.setTint(0xfff5d6));
      s.on('pointerout', () => s.clearTint());
    });

    // Festival lantern glow orbs around the jokamachi
    for (let i = 0; i < 6; i++) {
      const glow = this.add
        .circle(0, 0, 7, 0xff7b42, 0.55)
        .setDepth(28)
        .setVisible(false);
      this.lanternGlows.push(glow);
    }

    // 5. Edo Highway Gate (Sekisho) on the bottom-right road
    this.edoGateSprite = this.add
      .image(0, 0, 'edo_gate')
      .setOrigin(0.5, 0.82)
      .setDepth(30)
      .setInteractive({ useHandCursor: true });
    this.edoGateSprite.on('pointerdown', () => this.emitLandmark('gate', this.edoGateSprite));
    this.edoGateSprite.on('pointerover', () => this.edoGateSprite.setTint(0xfff5d6));
    this.edoGateSprite.on('pointerout', () => this.edoGateSprite.clearTint());

    // 6. Sankin-Kotai Procession (animated along the highway)
    this.processionSprite = this.add
      .image(0, 0, 'procession')
      .setOrigin(0.5, 0.82)
      .setDepth(32)
      .setVisible(false);

    // 7. Subtle Ukiyo-e Map Landmark Plates (small diegetic calligraphy pills)
    this.createLandmarkBadge('Castle Keep', 0.305, 0.288);
    this.createLandmarkBadge('Rice Terraces', 0.33, 0.61);
    this.createLandmarkBadge('Jokamachi', 0.71, 0.495);
    this.createLandmarkBadge('Edo Gate', 0.865, 0.735);

    // 8. Seasonal & Typhoon Atmospheric Overlays
    this.seasonTintRect = this.add
      .rectangle(0, 0, 100, 100, 0xffe4b5, 0)
      .setOrigin(0, 0)
      .setDepth(40);
    this.typhoonOverlay = this.add
      .rectangle(0, 0, 100, 100, 0x162438, 0)
      .setOrigin(0, 0)
      .setDepth(42);

    // 9. Ambient seasonal particles (petals / fireflies / leaves / snow)
    for (let i = 0; i < 28; i++) {
      const p = this.add.circle(
        Phaser.Math.Between(0, this.scale.width),
        Phaser.Math.Between(0, this.scale.height),
        Phaser.Math.FloatBetween(2.2, 4.5),
        0xf7b7c6,
        0.75
      );
      p.setDepth(45);
      this.particles.push({
        gfx: p,
        vx: Phaser.Math.FloatBetween(12, 34),
        vy: Phaser.Math.FloatBetween(10, 26),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
        baseAlpha: Phaser.Math.FloatBetween(0.45, 0.85),
      });
    }

    // 10. Typhoon rain streaks (hidden until storm)
    for (let i = 0; i < 55; i++) {
      const line = this.add
        .line(0, 0, 0, 0, -14, 34, 0xc9dff2, 0.55)
        .setDepth(48)
        .setVisible(false);
      this.rainLines.push({
        gfx: line,
        speed: Phaser.Math.FloatBetween(420, 680),
      });
    }

    this.layoutWorld(this.scale.width, this.scale.height);

    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutWorld(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
    });

    if (this.currentState) {
      this.syncState(this.currentState);
    }
    this.onReadyCallback?.();
  }

  private createLandmarkBadge(text: string, nx: number, ny: number): void {
    const label = this.add
      .text(0, 0, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#1e232a',
        padding: { x: 7, y: 2 },
      })
      .setOrigin(0.5, 0.5);

    const bg = this.add
      .rectangle(0, 0, label.width + 8, label.height + 2, 0xf6efde, 0.86)
      .setStrokeStyle(1.2, 0x203a5c, 0.75);

    const container = this.add.container(0, 0, [bg, label]).setDepth(35);
    this.labelBadges.push({ container, nx, ny });
  }

  private emitLandmark(id: LandmarkId, target: Phaser.GameObjects.GameObject): void {
    this.tweens.add({
      targets: target,
      scaleX: (target as Phaser.GameObjects.Image).scaleX * 1.07,
      scaleY: (target as Phaser.GameObjects.Image).scaleY * 1.07,
      duration: 95,
      yoyo: true,
      ease: 'Sine.easeOut',
    });
    this.onLandmarkClick?.(id);
  }

  private toWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapTx.x + nx * this.mapTx.width,
      y: this.mapTx.y + ny * this.mapTx.height,
    };
  }

  private layoutWorld(viewW: number, viewH: number): void {
    if (!this.mapBg) return;

    // Cover viewport cleanly while keeping key landmarks centered and above the bottom ledger bar
    const scale = Math.max(viewW / MAP_W, viewH / MAP_H);
    const width = MAP_W * scale;
    const height = MAP_H * scale;
    const x = (viewW - width) * 0.5;
    // Slight upward bias so bottom ledger doesn't hide the Edo gate or lower paddies
    const y = Math.min(0, (viewH - height) * 0.42);

    this.mapTx = { x, y, width, height, scale };

    this.mapBg.setPosition(x, y).setDisplaySize(width, height);

    // Castle Keep sits atop the upper-left stone retaining wall plateau, fully clear of top HUD
    const castlePos = this.toWorld(0.305, 0.252);
    this.castleSprite.setPosition(castlePos.x, castlePos.y).setScale(0.62 * scale);

    // 5 Terraced Rice Paddies along the hillside terraces
    PADDY_SPOTS.forEach((spot, i) => {
      const pos = this.toWorld(spot.nx, spot.ny);
      this.paddySprites[i]?.setPosition(pos.x, pos.y).setScale(spot.s * scale);
    });

    // Jokamachi Town Clusters on the right riverfront clearing
    const tMain = this.toWorld(0.70, 0.56);
    this.townMain.setPosition(tMain.x, tMain.y).setScale(0.68 * scale);

    const tEast = this.toWorld(0.80, 0.575);
    this.townEast.setPosition(tEast.x, tEast.y).setScale(0.48 * scale);

    const tSouth = this.toWorld(0.625, 0.60);
    this.townSouth.setPosition(tSouth.x, tSouth.y).setScale(0.45 * scale);

    // Lantern glow coordinates around town
    const lanternOffsets = [
      { nx: 0.67, ny: 0.53 },
      { nx: 0.72, ny: 0.51 },
      { nx: 0.76, ny: 0.55 },
      { nx: 0.64, ny: 0.58 },
      { nx: 0.79, ny: 0.56 },
      { nx: 0.70, ny: 0.59 },
    ];
    lanternOffsets.forEach((o, i) => {
      const p = this.toWorld(o.nx, o.ny);
      this.lanternGlows[i]?.setPosition(p.x, p.y);
    });

    // Edo Highway Gate straddling the lower-right cedar road
    const gatePos = this.toWorld(0.865, 0.69);
    this.edoGateSprite.setPosition(gatePos.x, gatePos.y).setScale(0.56 * scale);

    // Procession scale
    this.processionSprite.setScale(0.52 * scale);

    // Landmark badges
    this.labelBadges.forEach((b) => {
      const p = this.toWorld(b.nx, b.ny);
      b.container.setPosition(p.x, p.y);
      b.container.setScale(Math.max(0.82, Math.min(1.08, scale * 1.1)));
    });

    // Atmospheric overlays
    this.seasonTintRect.setPosition(0, 0).setSize(viewW, viewH);
    this.typhoonOverlay.setPosition(0, 0).setSize(viewW, viewH);
  }

  /** Sync visual domain map with current simulation state */
  syncState(state: DomainState): void {
    this.currentState = state;
    if (!this.mapBg || !this.paddySprites.length) return;

    // 1. Update Rice Paddy visual frames: 0=Lush Green, 1=Golden Harvest, 2=Parched/Damaged
    const damagedCount =
      state.paddyHealth < 40 ? 5 : state.paddyHealth < 60 ? 3 : state.paddyHealth < 74 ? 1 : 0;

    this.paddySprites.forEach((sprite, idx) => {
      if (idx < damagedCount) {
        sprite.setFrame(2); // Storm-damaged / dry cracked paddy
      } else if (state.season === 'Autumn' || state.paddyHealth >= 90) {
        sprite.setFrame(1); // Lush golden harvest paddy
      } else {
        sprite.setFrame(0); // Emerald irrigated paddy
      }
    });

    // 2. Update Jokamachi Castle-Town growth tiers
    const tier = getTownTier(state.commerceLevel);
    if (tier === 1) {
      this.townMain.setFrame(0).setVisible(true);
      this.townEast.setVisible(false);
      this.townSouth.setVisible(false);
    } else if (tier === 2) {
      this.townMain.setFrame(1).setVisible(true);
      this.townEast.setFrame(0).setVisible(true);
      this.townSouth.setVisible(false);
    } else {
      this.townMain.setFrame(2).setVisible(true);
      this.townEast.setFrame(1).setVisible(true);
      this.townSouth.setFrame(1).setVisible(true);
    }

    // Festival lantern glow visibility
    const showLanterns = state.festivalActive || tier === 3;
    this.lanternGlows.forEach((g) => g.setVisible(showLanterns));

    // 3. Seasonal tint & particle palette
    this.applySeasonAtmosphere(state.season, state.typhoonActive);
  }

  private applySeasonAtmosphere(season: SeasonName, typhoon: boolean): void {
    const tintMap: Record<SeasonName, { color: number; alpha: number; particleColor: number }> = {
      Spring: { color: 0xffe4ec, alpha: 0.05, particleColor: 0xf7b2c4 },
      Summer: { color: 0xe6f5c9, alpha: 0.04, particleColor: 0xfff08a },
      Autumn: { color: 0xffc278, alpha: 0.09, particleColor: 0xd94e2a },
      Winter: { color: 0xcfe2f5, alpha: 0.11, particleColor: 0xffffff },
    };
    const cfg = tintMap[season];
    this.seasonTintRect.setFillStyle(cfg.color, cfg.alpha);
    this.particles.forEach((p) => {
      (p.gfx as Phaser.GameObjects.Arc).setFillStyle(cfg.particleColor, p.baseAlpha);
    });

    this.typhoonOverlay.setFillStyle(0x16263a, typhoon ? 0.34 : 0);
    this.rainLines.forEach((r) => {
      r.gfx.setVisible(typhoon);
      if (typhoon) {
        r.gfx.setPosition(
          Phaser.Math.Between(0, this.scale.width),
          Phaser.Math.Between(0, this.scale.height)
        );
      }
    });

    if (typhoon) {
      this.cameras.main.shake(420, 0.0045);
    }
  }

  /** Play animated seasonal transition + departing Sankin-Kotai procession */
  playYearTransition(
    harvestEarned: number,
    commerceEarned: number,
    isEdoDeparture: boolean,
    townUpgraded: number
  ): void {
    if (!this.mapBg) return;

    // Briefly flash golden Autumn harvest on paddies
    this.paddySprites.forEach((p, idx) => {
      if (this.currentState && this.currentState.paddyHealth >= 45) {
        p.setFrame(1);
      }
      this.tweens.add({
        targets: p,
        y: p.y - 4,
        duration: 180,
        delay: idx * 45,
        yoyo: true,
        ease: 'Sine.easeInOut',
      });
    });

    // Floating harvest callout over paddies
    const paddyPos = this.toWorld(0.36, 0.48);
    this.spawnFloatingText(paddyPos.x, paddyPos.y, `+${harvestEarned} koku`, '#b87614');

    // Floating commerce callout over town
    const townPos = this.toWorld(0.71, 0.50);
    this.time.delayedCall(220, () => {
      this.spawnFloatingText(
        townPos.x,
        townPos.y,
        townUpgraded > 0 ? `Jokamachi Tier ${townUpgraded}!` : `+${commerceEarned} trade`,
        '#203a5c'
      );
    });

    // Animate Sankin-Kotai procession marching toward the Edo Gate
    this.playProcessionMarch(isEdoDeparture);
  }

  private playProcessionMarch(isGrand: boolean): void {
    if (this.processionTween) {
      this.processionTween.stop();
      this.processionTween = null;
    }
    const start = this.toWorld(0.68, 0.63);
    const mid = this.toWorld(0.84, 0.72);
    const end = this.toWorld(0.99, 0.84);

    this.processionSprite
      .setPosition(start.x, start.y)
      .setAlpha(0)
      .setScale((isGrand ? 0.62 : 0.48) * this.mapTx.scale)
      .setVisible(true);

    this.processionTween = this.tweens.add({
      targets: this.processionSprite,
      x: [mid.x, end.x],
      y: [mid.y, end.y],
      alpha: { value: 1, duration: 280 },
      duration: isGrand ? 2200 : 1500,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        this.processionSprite.setVisible(false);
      },
    });
  }

  spawnFloatingText(x: number, y: number, message: string, colorHex: string): void {
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: colorHex,
        stroke: '#f7f0de',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(60);

    this.tweens.add({
      targets: txt,
      y: y - 48,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.ambientTime += dt;
    const w = this.scale.width;
    const h = this.scale.height;

    // Gentle drift of seasonal petals / fireflies / autumn leaves / snow
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.gfx.x += (p.vx + Math.sin(this.ambientTime * 1.8 + p.phase) * 14) * dt;
      p.gfx.y += p.vy * dt;
      if (p.gfx.x > w + 12) p.gfx.x = -12;
      if (p.gfx.y > h + 12) {
        p.gfx.y = -12;
        p.gfx.x = Phaser.Math.Between(0, w);
      }
    }

    // Festival lantern subtle warm pulse
    for (let i = 0; i < this.lanternGlows.length; i++) {
      const g = this.lanternGlows[i];
      if (g.visible) {
        g.setAlpha(0.35 + 0.25 * Math.sin(this.ambientTime * 3.4 + i * 1.1));
      }
    }

    // Typhoon driving rain streaks
    if (this.currentState?.typhoonActive) {
      for (let i = 0; i < this.rainLines.length; i++) {
        const r = this.rainLines[i];
        r.gfx.x -= r.speed * 0.42 * dt;
        r.gfx.y += r.speed * dt;
        if (r.gfx.y > h + 40 || r.gfx.x < -40) {
          r.gfx.x = Phaser.Math.Between(-40, w + 160);
          r.gfx.y = -30;
        }
      }
    }
  }
}
