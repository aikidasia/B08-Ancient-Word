import Phaser from 'phaser';
import {
  CROP_CONFIGS,
  CropType,
  SaveData,
  ScreenState,
  TileData,
  ToolType,
} from '../types';
import {
  GRID_COLS,
  GRID_ROWS,
  INTERACT_RANGE_PX,
  LakeSimulation,
  TILE_SIZE,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../simulation';
import { GameAudio } from '../audio';
import { CodexUI } from '../ui';

interface TileVisual {
  base?: Phaser.GameObjects.Image;
  crop?: Phaser.GameObjects.Sprite;
  badge?: Phaser.GameObjects.Arc;
  lastKind: string;
  lastCropKey: string;
}

interface RippleParticle {
  gfx: Phaser.GameObjects.Arc;
  life: number;
  maxLife: number;
}

export class GameScene extends Phaser.Scene {
  public sim!: LakeSimulation;
  public audio!: GameAudio;
  public ui!: CodexUI;
  public screen: ScreenState = 'title';
  public bestScore = 0;
  public onSaveNeeded?: (score: number, days: number) => void;

  private waterTileSprite!: Phaser.GameObjects.TileSprite;
  private waterOverlayGfx!: Phaser.GameObjects.Graphics;
  private cursorGfx!: Phaser.GameObjects.Graphics;
  private templeSprite!: Phaser.GameObjects.Image;
  private tileVisuals: TileVisual[][] = [];

  private playerSprite!: Phaser.GameObjects.Image;
  public playerX = 10.5 * TILE_SIZE;
  public playerY = 10.5 * TILE_SIZE;
  private playerVx = 0;
  private playerVy = 0;
  private playerAngle = 0;
  private navTarget: { x: number; y: number } | null = null;
  private rippleTimer = 0;
  private ripples: RippleParticle[] = [];

  private hoverGx = -1;
  private hoverGy = -1;
  private keys!: {
    w: Phaser.Input.Keyboard.Key;
    a: Phaser.Input.Keyboard.Key;
    s: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
    e: Phaser.Input.Keyboard.Key;
    m: Phaser.Input.Keyboard.Key;
    one: Phaser.Input.Keyboard.Key;
    two: Phaser.Input.Keyboard.Key;
    three: Phaser.Input.Keyboard.Key;
    four: Phaser.Input.Keyboard.Key;
    five: Phaser.Input.Keyboard.Key;
  };

  private animTime = 0;
  private hudSyncTimer = 0;
  private waterRedrawNeeded = true;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super('GameScene');
  }

  public configure(audio: GameAudio, ui: CodexUI, saveData: SaveData, onSaveNeeded: (score: number, days: number) => void): void {
    this.audio = audio;
    this.ui = ui;
    this.bestScore = saveData.bestScore || 0;
    this.onSaveNeeded = onSaveNeeded;
  }

  preload(): void {
    this.load.image('lake_water', 'assets/backgrounds/lake_water.png');
    this.load.image('canoe_engineer', 'assets/sprites/canoe_engineer.png');
    this.load.image('temple_island', 'assets/sprites/temple_island.png');
    this.load.image('chinampa_plot', 'assets/sprites/chinampa_plot.png');
    this.load.image('spring_fountain', 'assets/sprites/spring_fountain.png');
    this.load.spritesheet('crops_sheet', 'assets/sprites/crops_sheet_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('dike_sluice_sheet', 'assets/sprites/dike_sluice_sheet_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
  }

  create(): void {
    this.sim = new LakeSimulation();
    this.screen = 'title';
    this.animTime = 0;
    this.hudSyncTimer = 0;
    this.waterRedrawNeeded = true;
    this.ripples = [];
    this.navTarget = null;
    this.hoverGx = -1;
    this.hoverGy = -1;
    this.resetPlayerPosition();

    // Water TileSprite background
    this.waterTileSprite = this.add
      .tileSprite(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH, WORLD_HEIGHT, 'lake_water')
      .setDepth(0);

    // Per-tile water salinity & canal visual overlay
    this.waterOverlayGfx = this.add.graphics().setDepth(1);

    // Tenochtitlan Templo Mayor centered on gx 9..11, gy 6..8
    const templeCenterX = 10.5 * TILE_SIZE;
    const templeCenterY = 7.5 * TILE_SIZE;
    this.templeSprite = this.add
      .image(templeCenterX, templeCenterY, 'temple_island')
      .setDisplaySize(3 * TILE_SIZE * (512 / 384), 3 * TILE_SIZE * (512 / 384))
      .setDepth(4);

    // Build tile visual pool
    this.tileVisuals = [];
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      const row: TileVisual[] = [];
      for (let gx = 0; gx < GRID_COLS; gx++) {
        row.push({ lastKind: '', lastCropKey: '' });
      }
      this.tileVisuals.push(row);
    }

    // Cursor highlight graphics
    this.cursorGfx = this.add.graphics().setDepth(18);

    // Player canoe sprite
    this.playerSprite = this.add
      .image(this.playerX, this.playerY, 'canoe_engineer')
      .setScale(0.27)
      .setDepth(20);

    // Camera setup
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.handleResize(this.scale.width, this.scale.height);
    this.cameras.main.centerOn(templeCenterX, templeCenterY + 32);

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.handleResize(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    this.setupInput();
    this.syncWorldVisuals();
    this.drawWaterOverlay();

    this.ui.setScreen('title');
    this.ui.setMuted(this.audio.isMuted());
    this.ui.syncHud(this.sim);
  }

  private resetPlayerPosition(): void {
    this.playerX = 9.5 * TILE_SIZE;
    this.playerY = 10.5 * TILE_SIZE;
    this.playerVx = 0;
    this.playerVy = 0;
    this.playerAngle = 0;
    this.navTarget = null;
  }

  private handleResize(width: number, height: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    cam.setViewport(0, 0, width, height);
    // Keep a generous view of Tenochtitlan canals on both desktop and phone
    const minDim = Math.min(width, height);
    const zoom = Phaser.Math.Clamp(minDim / 640, 0.72, 1.15);
    cam.setZoom(zoom);
  }

  private setupInput(): void {
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = {
        w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        s: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        down: kb.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        e: kb.addKey(Phaser.Input.Keyboard.KeyCodes.E),
        m: kb.addKey(Phaser.Input.Keyboard.KeyCodes.M),
        one: kb.addKey(Phaser.Input.Keyboard.KeyCodes.ONE),
        two: kb.addKey(Phaser.Input.Keyboard.KeyCodes.TWO),
        three: kb.addKey(Phaser.Input.Keyboard.KeyCodes.THREE),
        four: kb.addKey(Phaser.Input.Keyboard.KeyCodes.FOUR),
        five: kb.addKey(Phaser.Input.Keyboard.KeyCodes.FIVE),
      };

      kb.on('keydown-ONE', () => this.selectTool('harvest'));
      kb.on('keydown-TWO', () => this.selectTool('chinampa'));
      kb.on('keydown-THREE', () => {
        if (this.sim.selectedTool === 'plant') {
          const order: CropType[] = ['maize', 'marigold', 'herbs'];
          const next = order[(order.indexOf(this.sim.selectedSeed) + 1) % order.length];
          this.selectSeed(next);
        } else {
          this.selectTool('plant');
        }
      });
      kb.on('keydown-FOUR', () => this.selectTool('dike'));
      kb.on('keydown-FIVE', () => this.selectTool('sluice'));
      kb.on('keydown-M', () => {
        if (this.screen === 'playing') this.toggleMarket();
      });
      kb.on('keydown-ESC', () => {
        if (this.ui.marketOpen) this.toggleMarket(false);
      });
      kb.on('keydown-SPACE', () => {
        if (this.screen === 'playing' && !this.ui.marketOpen) {
          this.interactInFront();
        }
      });
      kb.on('keydown-E', () => {
        if (this.screen === 'playing' && !this.ui.marketOpen) {
          this.interactInFront();
        }
      });
    }

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing' || this.ui.marketOpen) return;
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const gx = Math.floor(worldPt.x / TILE_SIZE);
      const gy = Math.floor(worldPt.y / TILE_SIZE);
      if (gx !== this.hoverGx || gy !== this.hoverGy) {
        this.hoverGx = gx;
        this.hoverGy = gy;
        const t = this.sim.getTile(gx, gy);
        if (t) this.ui.setInspectorText(this.sim.describeTile(t));
      }
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing' || this.ui.marketOpen) return;
      this.audio.unlockAndStartBgm();

      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const gx = Math.floor(worldPt.x / TILE_SIZE);
      const gy = Math.floor(worldPt.y / TILE_SIZE);
      const tile = this.sim.getTile(gx, gy);
      if (!tile) return;

      this.hoverGx = gx;
      this.hoverGy = gy;
      const tileCenterX = (gx + 0.5) * TILE_SIZE;
      const tileCenterY = (gy + 0.5) * TILE_SIZE;
      const dist = Phaser.Math.Distance.Between(this.playerX, this.playerY, tileCenterX, tileCenterY);

      // If tile is within reach and actionable with current tool, act on it
      const isActionableHere =
        dist <= INTERACT_RANGE_PX &&
        (this.sim.selectedTool !== 'harvest' ||
          tile.kind === 'chinampa' ||
          tile.kind === 'sluice_open' ||
          tile.kind === 'sluice_closed');

      if (isActionableHere) {
        this.performToolAt(gx, gy);
      } else if (this.sim.isNavigable(gx, gy)) {
        // Pole canoe toward clicked canal tile
        this.navTarget = { x: tileCenterX, y: tileCenterY };
        this.ui.setInspectorText(this.sim.describeTile(tile));
        this.spawnRipple(tileCenterX, tileCenterY, 0x34d1cf);
      } else {
        // Too far from non-navigable tile: move toward it and inform player
        this.navTarget = { x: tileCenterX, y: tileCenterY };
        this.ui.setInspectorText(`Poling closer to interact — ${this.sim.describeTile(tile)}`);
      }
    });
  }

  public startGame(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playSfx('click');
    this.screen = 'playing';
    this.ui.setScreen('playing');
    this.ui.syncHud(this.sim);
    this.cameras.main.startFollow(this.playerSprite, true, 0.1, 0.1);
    this.ui.setInspectorText(
      'Pole your canoe with WASD/Arrows or click water. Harvest the ripe golden Maize (Key 1) northwest of the temple!'
    );
  }

  public restartGame(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playSfx('click');
    this.sim.reset();
    this.resetPlayerPosition();
    this.playerSprite.setPosition(this.playerX, this.playerY).setRotation(0);
    this.waterRedrawNeeded = true;
    this.screen = 'playing';
    this.ui.setScreen('playing');
    this.syncWorldVisuals();
    this.drawWaterOverlay();
    this.ui.syncHud(this.sim);
    this.cameras.main.startFollow(this.playerSprite, true, 0.1, 0.1);
  }

  public continueEndless(): void {
    this.sim.endlessMode = true;
    this.sim.gameOver = false;
    this.screen = 'playing';
    this.ui.setScreen('playing');
    this.ui.syncHud(this.sim);
  }

  public selectTool(tool: ToolType): void {
    if (this.screen !== 'playing') return;
    this.sim.selectedTool = tool;
    this.audio.playSfx('click');
    this.ui.syncHud(this.sim);
  }

  public selectSeed(seed: CropType): void {
    if (this.screen !== 'playing') return;
    this.sim.selectedTool = 'plant';
    this.sim.selectedSeed = seed;
    this.audio.playSfx('click');
    this.ui.syncHud(this.sim);
  }

  public toggleMarket(force?: boolean): void {
    if (this.screen !== 'playing') return;
    const next = force !== undefined ? force : !this.ui.marketOpen;
    this.audio.playSfx('click');
    this.ui.setMarketOpen(next, this.sim);
  }

  private interactInFront(): void {
    // Prefer hovered tile if in range; otherwise tile directly in front of canoe
    if (this.hoverGx >= 0 && this.hoverGy >= 0) {
      const cx = (this.hoverGx + 0.5) * TILE_SIZE;
      const cy = (this.hoverGy + 0.5) * TILE_SIZE;
      if (Phaser.Math.Distance.Between(this.playerX, this.playerY, cx, cy) <= INTERACT_RANGE_PX) {
        this.performToolAt(this.hoverGx, this.hoverGy);
        return;
      }
    }
    const lookX = this.playerX + Math.sin(this.playerAngle) * TILE_SIZE * 0.9;
    const lookY = this.playerY - Math.cos(this.playerAngle) * TILE_SIZE * 0.9;
    const gx = Math.floor(lookX / TILE_SIZE);
    const gy = Math.floor(lookY / TILE_SIZE);
    this.performToolAt(gx, gy);
  }

  private performToolAt(gx: number, gy: number): void {
    // Prevent building a solid structure directly on top of the player's current tile
    const pgx = Math.floor(this.playerX / TILE_SIZE);
    const pgy = Math.floor(this.playerY / TILE_SIZE);
    if (
      gx === pgx &&
      gy === pgy &&
      (this.sim.selectedTool === 'chinampa' || this.sim.selectedTool === 'dike')
    ) {
      this.ui.setInspectorText('Move your canoe to an adjacent tile before building here.');
      this.audio.playSfx('error');
      return;
    }

    const res = this.sim.useToolOnTile(gx, gy);
    if (res.sfx) this.audio.playSfx(res.sfx);
    this.ui.setInspectorText(res.message);

    if (res.ok) {
      this.waterRedrawNeeded = true;
      this.syncWorldVisuals();
      this.drawWaterOverlay();
      this.ui.syncHud(this.sim);
      if (res.floatingText) {
        this.spawnFloatingText(
          (gx + 0.5) * TILE_SIZE,
          (gy + 0.35) * TILE_SIZE,
          res.floatingText,
          res.floatingColor || '#f5c242'
        );
      }
      if (this.sim.score > this.bestScore) {
        this.bestScore = this.sim.score;
        this.onSaveNeeded?.(this.bestScore, this.sim.day);
      }
    }
  }

  public spawnFloatingText(x: number, y: number, text: string, color = '#f5c242'): void {
    const txt = this.add
      .text(x, y, text, {
        fontFamily: 'CodexUI, sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        stroke: '#1a1410',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(30);

    this.tweens.add({
      targets: txt,
      y: y - 34,
      alpha: 0,
      duration: 950,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private spawnRipple(x: number, y: number, color = 0xbef9ff): void {
    const circle = this.add.circle(x, y, 6, color, 0).setStrokeStyle(2, color, 0.65).setDepth(3);
    this.ripples.push({ gfx: circle, life: 0, maxLife: 0.65 });
  }

  public stepSimulation(dtSeconds: number): void {
    if (this.screen !== 'playing' || this.ui.marketOpen) return;

    this.sim.step(dtSeconds);

    // Pop any event banners
    while (this.sim.pendingPopups.length > 0) {
      const popup = this.sim.pendingPopups.shift()!;
      this.ui.showEventPopup(popup);
      this.audio.playSfx('event');
      this.waterRedrawNeeded = true;
    }

    if (this.sim.gameOver) {
      this.screen = 'gameover';
      if (this.sim.score > this.bestScore) {
        this.bestScore = this.sim.score;
      }
      this.onSaveNeeded?.(this.bestScore, this.sim.day);
      this.ui.showGameOver(this.sim, this.bestScore);
      return;
    }

    if (this.waterRedrawNeeded) {
      this.drawWaterOverlay();
      this.waterRedrawNeeded = false;
    }
    this.syncWorldVisuals();
    this.ui.syncHud(this.sim);
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.animTime += dt;

    // Gentle scrolling lake water animation
    this.waterTileSprite.tilePositionX += dt * 11;
    this.waterTileSprite.tilePositionY += dt * 6;

    // Update water ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.life += dt;
      const t = r.life / r.maxLife;
      if (t >= 1) {
        r.gfx.destroy();
        this.ripples.splice(i, 1);
      } else {
        r.gfx.setScale(1 + t * 2.8);
        r.gfx.setAlpha((1 - t) * 0.65);
      }
    }

    if (this.screen === 'title') {
      // Gentle living showcase orbit over Tenochtitlan
      const cx = 10.5 * TILE_SIZE + Math.cos(this.animTime * 0.35) * 48;
      const cy = 8.2 * TILE_SIZE + Math.sin(this.animTime * 0.28) * 32;
      this.cameras.main.centerOn(cx, cy);
      this.playerSprite.setPosition(
        this.playerX + Math.sin(this.animTime * 1.1) * 5,
        this.playerY + Math.cos(this.animTime * 0.9) * 3
      );
      return;
    }

    if (this.screen !== 'playing') return;

    if (!this.ui.marketOpen) {
      this.updatePlayerMovement(dt);
      this.sim.step(dt);

      while (this.sim.pendingPopups.length > 0) {
        const popup = this.sim.pendingPopups.shift()!;
        this.ui.showEventPopup(popup);
        this.audio.playSfx('event');
        this.waterRedrawNeeded = true;
      }

      if (this.sim.gameOver) {
        this.screen = 'gameover';
        if (this.sim.score > this.bestScore) this.bestScore = this.sim.score;
        this.onSaveNeeded?.(this.bestScore, this.sim.day);
        this.ui.showGameOver(this.sim, this.bestScore);
        return;
      }

      if (this.waterRedrawNeeded) {
        this.drawWaterOverlay();
        this.waterRedrawNeeded = false;
      }

      this.syncWorldVisuals();
      this.drawCursor();

      this.hudSyncTimer += dt;
      if (this.hudSyncTimer >= 0.15) {
        this.hudSyncTimer = 0;
        this.ui.syncHud(this.sim);
      }
    }
  }

  private updatePlayerMovement(dt: number): void {
    let ix = 0;
    let iy = 0;

    if (this.keys) {
      if (this.keys.a.isDown || this.keys.left.isDown) ix -= 1;
      if (this.keys.d.isDown || this.keys.right.isDown) ix += 1;
      if (this.keys.w.isDown || this.keys.up.isDown) iy -= 1;
      if (this.keys.s.isDown || this.keys.down.isDown) iy += 1;
    }

    // Hardware gamepad support
    const pads = navigator.getGamepads?.();
    if (pads) {
      for (const pad of pads) {
        if (!pad) continue;
        if (Math.abs(pad.axes[0] || 0) > 0.22) ix += pad.axes[0];
        if (Math.abs(pad.axes[1] || 0) > 0.22) iy += pad.axes[1];
        break;
      }
    }

    if (ix !== 0 || iy !== 0) {
      this.navTarget = null;
      const len = Math.hypot(ix, iy);
      ix /= len;
      iy /= len;
    } else if (this.navTarget) {
      const dx = this.navTarget.x - this.playerX;
      const dy = this.navTarget.y - this.playerY;
      const dist = Math.hypot(dx, dy);
      if (dist < 14) {
        this.navTarget = null;
      } else {
        ix = dx / dist;
        iy = dy / dist;
      }
    }

    const accel = 760;
    const drag = 4.6;
    const maxSpeed = 205;

    this.playerVx += ix * accel * dt;
    this.playerVy += iy * accel * dt;

    this.playerVx *= Math.max(0, 1 - drag * dt);
    this.playerVy *= Math.max(0, 1 - drag * dt);

    const speed = Math.hypot(this.playerVx, this.playerVy);
    if (speed > maxSpeed) {
      this.playerVx = (this.playerVx / speed) * maxSpeed;
      this.playerVy = (this.playerVy / speed) * maxSpeed;
    }

    // Separate-axis tile collision against non-navigable tiles
    const radius = 17;
    const nextX = Phaser.Math.Clamp(this.playerX + this.playerVx * dt, radius, WORLD_WIDTH - radius);
    if (this.canCanoeOccupy(nextX, this.playerY, radius)) {
      this.playerX = nextX;
    } else {
      this.playerVx = 0;
    }

    const nextY = Phaser.Math.Clamp(this.playerY + this.playerVy * dt, radius, WORLD_HEIGHT - radius);
    if (this.canCanoeOccupy(this.playerX, nextY, radius)) {
      this.playerY = nextY;
    } else {
      this.playerVy = 0;
    }

    if (speed > 14) {
      const targetAngle = Math.atan2(this.playerVy, this.playerVx) + Math.PI / 2;
      this.playerAngle = Phaser.Math.Angle.RotateTo(this.playerAngle, targetAngle, dt * 8.5);

      this.rippleTimer += dt;
      if (this.rippleTimer >= 0.24) {
        this.rippleTimer = 0;
        const sternX = this.playerX - Math.sin(this.playerAngle) * 20;
        const sternY = this.playerY + Math.cos(this.playerAngle) * 20;
        this.spawnRipple(sternX, sternY, 0xd4ffff);
        this.audio.playSfx('ripple', { volume: 0.22, jitter: 0.12 });
      }
    }

    this.playerSprite.setPosition(this.playerX, this.playerY);
    this.playerSprite.setRotation(this.playerAngle);
  }

  private canCanoeOccupy(x: number, y: number, r: number): boolean {
    const pts: Array<[number, number]> = [
      [x - r, y - r],
      [x + r, y - r],
      [x - r, y + r],
      [x + r, y + r],
    ];
    for (const [px, py] of pts) {
      const gx = Math.floor(px / TILE_SIZE);
      const gy = Math.floor(py / TILE_SIZE);
      if (!this.sim.isNavigable(gx, gy)) return false;
    }
    return true;
  }

  private drawWaterOverlay(): void {
    const g = this.waterOverlayGfx;
    g.clear();

    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        const t = this.sim.tiles[gy][gx];
        const x = gx * TILE_SIZE;
        const y = gy * TILE_SIZE;

        if (t.kind === 'water' || t.kind === 'sluice_open') {
          if (t.water === 'brackish') {
            // Deep brackish outer lake tint
            g.fillStyle(0x0b323c, 0.56);
            g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
          } else if (t.water === 'dry') {
            // Low dry basin
            g.fillStyle(0x7c6844, 0.45);
            g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
          } else {
            // Vibrant turquoise freshwater highlight
            g.fillStyle(0x36e6de, 0.14);
            g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
          }
          // Subtle codex grid hint
          g.lineStyle(1, t.water === 'fresh' ? 0x8ef9f3 : 0x164a54, 0.18);
          g.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
        }
      }
    }
  }

  private syncWorldVisuals(): void {
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        const t = this.sim.tiles[gy][gx];
        const v = this.tileVisuals[gy][gx];
        const cx = (gx + 0.5) * TILE_SIZE;
        const cy = (gy + 0.5) * TILE_SIZE;

        // Sync base structure sprite when kind changes
        if (v.lastKind !== t.kind) {
          v.base?.destroy();
          v.base = undefined;
          v.lastKind = t.kind;

          if (t.kind === 'spring') {
            v.base = this.add.image(cx, cy, 'spring_fountain').setScale(TILE_SIZE / 236).setDepth(6);
          } else if (t.kind === 'chinampa') {
            v.base = this.add.image(cx, cy, 'chinampa_plot').setScale(TILE_SIZE / 212).setDepth(5);
          } else if (t.kind === 'dike') {
            v.base = this.add.image(cx, cy, 'dike_sluice_sheet', 0).setScale(TILE_SIZE / 192).setDepth(7);
          } else if (t.kind === 'sluice_closed') {
            v.base = this.add.image(cx, cy, 'dike_sluice_sheet', 1).setScale(TILE_SIZE / 192).setDepth(7);
          } else if (t.kind === 'sluice_open') {
            v.base = this.add.image(cx, cy, 'dike_sluice_sheet', 2).setScale(TILE_SIZE / 192).setDepth(7);
          }
        }

        // Chinampa hydration tint & crop sprites
        if (t.kind === 'chinampa' && v.base) {
          if (t.hydration === 'withered') {
            v.base.setTint(0x8c7758);
          } else if (t.hydration === 'stressed') {
            v.base.setTint(0xd4b68c);
          } else {
            v.base.clearTint();
          }

          const cropKey = t.crop ? `${t.crop}_${t.growth >= 1 ? 'ripe' : 'grow'}` : 'none';
          if (v.lastCropKey !== cropKey) {
            v.crop?.destroy();
            v.crop = undefined;
            v.lastCropKey = cropKey;

            if (t.crop) {
              const frame = t.growth >= 1 ? CROP_CONFIGS[t.crop].frameIndex : 0;
              v.crop = this.add.sprite(cx, cy, 'crops_sheet', frame).setDepth(8);
            }
          }

          if (v.crop && t.crop) {
            const s = t.growth >= 1 ? 0.195 + Math.sin(this.animTime * 4 + gx + gy) * 0.008 : 0.12 + t.growth * 0.065;
            v.crop.setScale(s);
          }

          // Status badge: golden pulse when ripe, coral warning when stressed/withered
          const needsBadge = (t.crop && t.growth >= 1) || t.hydration === 'stressed' || t.hydration === 'withered';
          if (needsBadge) {
            if (!v.badge) {
              v.badge = this.add.circle(cx + 18, cy - 18, 6, 0xf5c242, 1).setStrokeStyle(2, 0x1a1410).setDepth(12);
            }
            if (t.hydration === 'stressed' || t.hydration === 'withered') {
              v.badge.setFillStyle(0xff6b4a, 1);
            } else {
              v.badge.setFillStyle(0xf5c242, 1);
            }
            v.badge.setScale(0.9 + Math.sin(this.animTime * 5 + gx) * 0.18);
          } else if (v.badge) {
            v.badge.destroy();
            v.badge = undefined;
          }
        } else {
          if (v.crop) {
            v.crop.destroy();
            v.crop = undefined;
            v.lastCropKey = '';
          }
          if (v.badge) {
            v.badge.destroy();
            v.badge = undefined;
          }
        }
      }
    }
  }

  private drawCursor(): void {
    const g = this.cursorGfx;
    g.clear();
    if (this.hoverGx < 0 || this.hoverGy < 0 || this.hoverGx >= GRID_COLS || this.hoverGy >= GRID_ROWS) return;

    const x = this.hoverGx * TILE_SIZE;
    const y = this.hoverGy * TILE_SIZE;
    const dist = Phaser.Math.Distance.Between(
      this.playerX,
      this.playerY,
      x + TILE_SIZE / 2,
      y + TILE_SIZE / 2
    );
    const inRange = dist <= INTERACT_RANGE_PX;
    const color = inRange ? 0xf5c242 : 0x34d1cf;

    g.lineStyle(3, color, inRange ? 0.92 : 0.55);
    g.strokeRoundedRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4, 6);
  }
}
