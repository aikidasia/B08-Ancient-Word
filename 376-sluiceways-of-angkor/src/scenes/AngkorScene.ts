import Phaser from 'phaser';
import { GRID_COLS, GRID_ROWS } from '../constants';
import type { AngkorAudio } from '../audio';
import type { HudController } from '../hud';
import type { AngkorSimulation } from '../simulation';
import type { TileData } from '../types';

interface FloatingLabel {
  text: Phaser.GameObjects.Text;
  vy: number;
  life: number;
  maxLife: number;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
}

export class AngkorScene extends Phaser.Scene {
  private sim!: AngkorSimulation;
  private audio!: AngkorAudio;
  private hud!: HudController;

  private bgTile!: Phaser.GameObjects.TileSprite;
  private canalGfx!: Phaser.GameObjects.Graphics;
  private overlayGfx!: Phaser.GameObjects.Graphics;
  private weatherGfx!: Phaser.GameObjects.Graphics;
  private hoverGfx!: Phaser.GameObjects.Graphics;

  private tileSprites: (Phaser.GameObjects.Image | null)[][] = [];
  private boatSprites: Map<number, Phaser.GameObjects.Image> = new Map();
  private floatingLabels: FloatingLabel[] = [];
  private rainDrops: RainDrop[] = [];

  private gridOriginX = 0;
  private gridOriginY = 0;
  private tileSize = 56;

  private hoverCol = -1;
  private hoverRow = -1;
  private isPointerDown = false;
  private lastDragKey = '';
  private animTime = 0;
  private hudSyncAccum = 0;

  constructor() {
    super({ key: 'AngkorScene' });
  }

  public setDependencies(sim: AngkorSimulation, audio: AngkorAudio, hud: HudController): void {
    this.sim = sim;
    this.audio = audio;
    this.hud = hud;
  }

  public preload(): void {
    this.load.image('terrain', 'assets/backgrounds/angkor_terrain.png');
    this.load.image('temple_hub', 'assets/sprites/temple_hub.png');
    this.load.image('baray_basin', 'assets/sprites/baray_basin.png');
    this.load.image('sluice_gate', 'assets/sprites/sluice_gate.png');
    this.load.image('rice_paddy', 'assets/sprites/rice_paddy.png');
    this.load.image('rice_paddy_ripe', 'assets/sprites/rice_paddy_ripe.png');
    this.load.image('jungle_canopy', 'assets/sprites/jungle_canopy.png');
    this.load.image('festival_boat', 'assets/sprites/festival_boat.png');
  }

  public create(): void {
    this.tileSprites = Array.from({ length: GRID_ROWS }, () => new Array(GRID_COLS).fill(null));
    this.boatSprites = new Map();
    this.floatingLabels = [];
    this.rainDrops = [];
    this.isPointerDown = false;
    this.lastDragKey = '';
    this.hoverCol = -1;
    this.hoverRow = -1;

    // Seamless lush Angkor valley meadow background
    this.bgTile = this.add.tileSprite(0, 0, this.scale.width, this.scale.height, 'terrain');
    this.bgTile.setOrigin(0, 0);
    this.bgTile.setTileScale(0.32, 0.32);
    this.bgTile.setDepth(0);

    // Dynamic canals, river sources, lotus moats, water fills
    this.canalGfx = this.add.graphics().setDepth(2);

    // Build static/dynamic raster tile sprites layer (depth 4)
    this.rebuildTileSprites();

    // Overlay graphics: silt buildup, flood ripples, sluice badges, paddy progress bars (depth 7)
    this.overlayGfx = this.add.graphics().setDepth(7);

    // Hover highlight (depth 9)
    this.hoverGfx = this.add.graphics().setDepth(9);

    // Weather (monsoon rain streaks & sunlight tint) (depth 12)
    this.weatherGfx = this.add.graphics().setDepth(12);

    // Init rain drops
    for (let i = 0; i < 64; i++) {
      this.rainDrops.push({
        x: Math.random() * 1400,
        y: Math.random() * 800,
        len: 14 + Math.random() * 16,
        speed: 440 + Math.random() * 220,
      });
    }

    // Layout & resize listener
    this.updateLayout(this.scale.width, this.scale.height);
    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.updateLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
    });

    // Pointer input
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const cell = this.screenToGrid(pointer.x, pointer.y);
      this.hoverCol = cell.col;
      this.hoverRow = cell.row;
      if (this.isPointerDown && cell.col >= 0 && cell.row >= 0) {
        const key = `${cell.col},${cell.row}`;
        if (key !== this.lastDragKey) {
          this.lastDragKey = key;
          this.handleTileInteraction(cell.col, cell.row, true);
        }
      }
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.audio.unlockAndStart();
      if (this.sim.screen !== 'playing') return;
      const cell = this.screenToGrid(pointer.x, pointer.y);
      this.hoverCol = cell.col;
      this.hoverRow = cell.row;
      if (cell.col >= 0 && cell.row >= 0) {
        this.isPointerDown = true;
        this.lastDragKey = `${cell.col},${cell.row}`;
        this.handleTileInteraction(cell.col, cell.row, false);
      }
    });

    this.input.on('pointerup', () => {
      this.isPointerDown = false;
      this.lastDragKey = '';
    });

    this.hud.sync(this.sim.getSnapshot());
  }

  public rebuildTileSprites(): void {
    // Clear existing sprites
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        this.tileSprites[r]?.[c]?.destroy();
        if (this.tileSprites[r]) this.tileSprites[r][c] = null;
      }
    }
    for (const s of this.boatSprites.values()) s.destroy();
    this.boatSprites.clear();

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        this.syncTileSprite(c, r);
      }
    }
  }

  private syncTileSprite(col: number, row: number): void {
    const tile = this.sim.getTile(col, row);
    if (!tile) return;

    const existing = this.tileSprites[row][col];
    let desiredKey: string | null = null;
    if (tile.type === 'temple') desiredKey = 'temple_hub';
    else if (tile.type === 'baray') desiredKey = 'baray_basin';
    else if (tile.type === 'sluice') desiredKey = 'sluice_gate';
    else if (tile.type === 'paddy') desiredKey = tile.growth >= 72 ? 'rice_paddy_ripe' : 'rice_paddy';
    else if (tile.type === 'jungle') desiredKey = 'jungle_canopy';

    if (!desiredKey) {
      if (existing) {
        existing.destroy();
        this.tileSprites[row][col] = null;
      }
      return;
    }

    const pos = this.gridToScreenCenter(col, row);
    const scaleFactor =
      tile.type === 'jungle'
        ? (this.tileSize * 1.18) / 256
        : tile.type === 'temple'
          ? (this.tileSize * 1.08) / 256
          : (this.tileSize * 0.96) / 256;

    if (existing) {
      if (existing.texture.key !== desiredKey) {
        existing.setTexture(desiredKey);
      }
      existing.setPosition(pos.x, pos.y);
      existing.setScale(scaleFactor);
    } else {
      const img = this.add.image(pos.x, pos.y, desiredKey);
      img.setDepth(tile.type === 'temple' || tile.type === 'jungle' ? 5 : 4);
      img.setScale(scaleFactor);
      this.tileSprites[row][col] = img;
    }
  }

  private updateLayout(w: number, h: number): void {
    if (!this.bgTile) return;
    this.bgTile.setSize(w, h);

    // Reserve safe top & bottom margins for HUD
    const isCompact = w <= 920 || h <= 480;
    const topSafe = isCompact ? 54 : 74;
    const bottomSafe = isCompact ? 62 : 76;
    const sidePad = isCompact ? 12 : 24;

    const availW = Math.max(200, w - sidePad * 2);
    const availH = Math.max(160, h - topSafe - bottomSafe);

    this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
    const gridW = this.tileSize * GRID_COLS;
    const gridH = this.tileSize * GRID_ROWS;

    this.gridOriginX = Math.floor((w - gridW) / 2);
    this.gridOriginY = Math.floor(topSafe + (availH - gridH) / 2);

    // Reposition all tile sprites
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        this.syncTileSprite(c, r);
      }
    }
  }

  private gridToScreenCenter(col: number, row: number): { x: number; y: number } {
    return {
      x: this.gridOriginX + (col + 0.5) * this.tileSize,
      y: this.gridOriginY + (row + 0.5) * this.tileSize,
    };
  }

  private screenToGrid(x: number, y: number): { col: number; row: number } {
    const col = Math.floor((x - this.gridOriginX) / this.tileSize);
    const row = Math.floor((y - this.gridOriginY) / this.tileSize);
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) {
      return { col: -1, row: -1 };
    }
    return { col, row };
  }

  private handleTileInteraction(col: number, row: number, isDrag: boolean): void {
    const res = this.sim.applyTool(col, row, this.sim.selectedTool, isDrag);
    if (!res.ok) {
      if (res.action === 'no_stone' && !isDrag && res.message) {
        this.spawnFloatingText(col, row, res.message, '#ff9c8a');
      }
      return;
    }

    this.syncTileSprite(col, row);

    if (res.action === 'build_canal') {
      this.audio.playSfx('canal', 0.65);
    } else if (res.action === 'build_baray' || res.action === 'build_sluice') {
      this.audio.playSfx('place', 0.78);
    } else if (res.action === 'toggle_sluice') {
      this.audio.playSfx('sluice', 0.75);
    } else if (res.action === 'dredge') {
      this.audio.playSfx('dredge', 0.72);
    } else if (res.action === 'demolish') {
      this.audio.playSfx('demolish', 0.68);
    }

    if (res.message) {
      const color =
        res.action === 'toggle_sluice'
          ? '#6ee7eb'
          : res.action === 'dredge'
            ? '#8ef5a8'
            : '#f6d67a';
      this.spawnFloatingText(col, row, res.message, color);
    }

    this.hud.sync(this.sim.getSnapshot());
  }

  private spawnFloatingText(col: number, row: number, msg: string, color = '#f4ebd0'): void {
    if (this.floatingLabels.length >= 5) {
      const oldest = this.floatingLabels.shift();
      oldest?.text.destroy();
    }
    const pos = this.gridToScreenCenter(col, row);
    const text = this.add.text(pos.x, pos.y - this.tileSize * 0.25, msg, {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: `${Math.max(13, Math.round(this.tileSize * 0.25))}px`,
      fontStyle: 'bold',
      color,
      stroke: '#121810',
      strokeThickness: 4,
    });
    text.setOrigin(0.5, 0.5).setDepth(14);
    this.floatingLabels.push({ text, vy: -34, life: 0, maxLife: 1.25 });
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(0.05, deltaMs / 1000);
    this.animTime += dt;

    this.sim.step(dt);
    this.processSimEvents();

    // Update paddy ripe texture swaps & visual rendering
    this.renderWaterways();
    this.renderOverlays();
    this.renderBoats();
    this.renderHover();
    this.renderWeather(dt);
    this.updateFloatingLabels(dt);

    this.hudSyncAccum += dt;
    if (this.hudSyncAccum >= 0.12) {
      this.hudSyncAccum = 0;
      this.hud.sync(this.sim.getSnapshot());
    }
  }

  private processSimEvents(): void {
    const events = this.sim.drainEvents();
    for (const ev of events) {
      if (ev.type === 'harvest') {
        this.audio.playSfx('harvest', 0.62, 0.05);
        if (ev.severity === 'celebrate') {
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnFloatingText(ev.col, ev.row, 'Royal Harvest!', '#ffe066');
          }
          this.hud.showBanner(ev.message, 'celebrate');
          this.hud.persistRecord();
        }
      } else if (ev.type === 'flood') {
        this.audio.playSfx('flood', 0.65);
        this.hud.showBanner(ev.message, 'alert');
      } else if (ev.type === 'silt_surge') {
        this.audio.playSfx('flood', 0.55);
        this.hud.showBanner(ev.message, 'alert');
      } else if (ev.type === 'silt_cleared' || ev.type === 'year_complete' || ev.type === 'offering' || ev.type === 'festival') {
        this.hud.showBanner(ev.message, ev.severity ?? 'info');
        if (ev.type === 'year_complete') this.hud.persistRecord();
      } else if (ev.type === 'triumph') {
        this.audio.playSfx('festival', 0.9);
        this.hud.showEndModal('triumph', this.sim.getSnapshot());
      } else if (ev.type === 'gameover') {
        this.hud.showEndModal('gameover', this.sim.getSnapshot());
      }
    }
  }

  private renderWaterways(): void {
    const g = this.canalGfx;
    g.clear();
    const s = this.tileSize;
    const gx = this.gridOriginX;
    const gy = this.gridOriginY;

    // Subtle valley board frame + south Tonle Sap outflow border
    g.lineStyle(2, 0xd4af5f, 0.32);
    g.strokeRect(gx - 2, gy - 2, GRID_COLS * s + 4, GRID_ROWS * s + 4);

    // Subtle grid lines so placement is effortless
    g.lineStyle(1, 0x1b2b18, 0.18);
    for (let c = 1; c < GRID_COLS; c++) {
      g.lineBetween(gx + c * s, gy, gx + c * s, gy + GRID_ROWS * s);
    }
    for (let r = 1; r < GRID_ROWS; r++) {
      g.lineBetween(gx, gy + r * s, gx + GRID_COLS * s, gy + r * s);
    }

    // South spillway edge shimmer hint
    g.fillStyle(0x28848c, 0.24);
    g.fillRect(gx, gy + GRID_ROWS * s - 4, GRID_COLS * s, 7);

    // Draw connected canals, river sources, and temple moats
    const chanW = Math.max(12, Math.floor(s * 0.54));
    const bankW = chanW + Math.max(6, Math.floor(s * 0.14));

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.sim.grid[r][c];

        // Keep paddy texture synced with growth
        if (t.type === 'paddy') {
          const img = this.tileSprites[r][c];
          const want = t.growth >= 72 ? 'rice_paddy_ripe' : 'rice_paddy';
          if (img && img.texture.key !== want) {
            img.setTexture(want);
          }
          // Tint parched paddies slightly warm/dry
          if (img) {
            if (t.moisture < 18) img.setTint(0xd7be82);
            else img.clearTint();
          }
          continue;
        }

        const isWaterTile =
          t.type === 'canal' ||
          t.type === 'river_source' ||
          t.type === 'sluice' ||
          t.type === 'baray' ||
          t.type === 'temple';

        if (!isWaterTile) continue;

        const cx = gx + (c + 0.5) * s;
        const cy = gy + (r + 0.5) * s;
        const fillRatio = t.capacity > 0 ? Math.min(1, t.water / t.capacity) : 0;

        // Water color blends from muddy shallow teal to rich turquoise-jade
        const waterColor =
          t.silt > 50
            ? 0x6f7349
            : fillRatio > 0.65
              ? 0x26b9bf
              : fillRatio > 0.2
                ? 0x228f96
                : 0x3b584d;

        // Sandstone embankments for canals, river sources, sluices
        if (t.type === 'canal' || t.type === 'river_source' || t.type === 'sluice') {
          // Outer sandstone walls
          g.fillStyle(0x9a8960, 0.95);
          g.fillRoundedRect(cx - bankW / 2, cy - bankW / 2, bankW, bankW, 5);

          // Connect to adjacent waterway/temple tiles
          const conns = this.getWaterConnections(c, r);
          if (conns.n) g.fillRect(cx - bankW / 2, gy + r * s, bankW, s * 0.5);
          if (conns.s) g.fillRect(cx - bankW / 2, cy, bankW, s * 0.5);
          if (conns.w) g.fillRect(gx + c * s, cy - bankW / 2, s * 0.5, bankW);
          if (conns.e) g.fillRect(cx, cy - bankW / 2, s * 0.5, bankW);

          // Inner water channel
          g.fillStyle(waterColor, 0.95);
          g.fillRoundedRect(cx - chanW / 2, cy - chanW / 2, chanW, chanW, 3);
          if (conns.n) g.fillRect(cx - chanW / 2, gy + r * s, chanW, s * 0.5);
          if (conns.s) g.fillRect(cx - chanW / 2, cy, chanW, s * 0.5);
          if (conns.w) g.fillRect(gx + c * s, cy - chanW / 2, s * 0.5, chanW);
          if (conns.e) g.fillRect(cx, cy - chanW / 2, s * 0.5, chanW);

          // Shimmering animated water ripple highlights
          if (fillRatio > 0.15) {
            const phase = (this.animTime * 2.2 + c * 0.7 + r * 0.9) % 1;
            const shimmerAlpha = 0.25 + 0.25 * Math.sin(phase * Math.PI * 2);
            g.fillStyle(0xa8f5f2, shimmerAlpha);
            const rx = cx + Math.sin(this.animTime * 2 + r) * (chanW * 0.16);
            const ry = cy + ((phase - 0.5) * chanW * 0.6);
            g.fillEllipse(rx, ry, chanW * 0.42, 3);
          }

          // River source foaming waterfall crest on north edge
          if (t.type === 'river_source') {
            g.fillStyle(0xbcf9ff, 0.65);
            const wave = Math.sin(this.animTime * 5 + c) * 2;
            g.fillEllipse(cx, gy + 8 + wave, chanW * 0.9, 7);
          }
        } else if (t.type === 'temple') {
          // Lotus-filled moat halo under temple hub
          const moatAlpha = 0.35 + fillRatio * 0.55;
          g.fillStyle(fillRatio > 0.15 ? 0x26b2b8 : 0x5c5c44, moatAlpha);
          g.fillRoundedRect(gx + c * s + 1, gy + r * s + 1, s - 2, s - 2, 6);
        }
      }
    }
  }

  private getWaterConnections(c: number, r: number): { n: boolean; s: boolean; e: boolean; w: boolean } {
    const check = (nc: number, nr: number) => {
      const nb = this.sim.getTile(nc, nr);
      if (!nb) return nr >= GRID_ROWS; // Connect to south spillway edge!
      return (
        nb.type === 'canal' ||
        nb.type === 'river_source' ||
        nb.type === 'baray' ||
        nb.type === 'sluice' ||
        nb.type === 'temple'
      );
    };
    const isSource = this.sim.grid[r][c].type === 'river_source';
    return {
      n: isSource || check(c, r - 1),
      s: check(c, r + 1),
      e: check(c + 1, r),
      w: check(c - 1, r),
    };
  }

  private renderOverlays(): void {
    const g = this.overlayGfx;
    g.clear();
    const s = this.tileSize;
    const gx = this.gridOriginX;
    const gy = this.gridOriginY;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.sim.grid[r][c];
        const cx = gx + (c + 0.5) * s;
        const cy = gy + (r + 0.5) * s;

        // Baray water fill gauge inside the basin
        if (t.type === 'baray') {
          const ratio = Math.min(1, t.water / t.capacity);
          const poolSize = s * 0.48;
          g.fillStyle(ratio > 0.15 ? 0x1fc4cc : 0x4b4a3a, 0.4 + ratio * 0.55);
          g.fillRect(cx - poolSize / 2, cy - poolSize / 2, poolSize, poolSize);

          // Tiny water level bar at bottom of baray
          const barW = s * 0.68;
          g.fillStyle(0x111712, 0.78);
          g.fillRect(cx - barW / 2, gy + (r + 1) * s - 8, barW, 5);
          g.fillStyle(0x52e5ec, 0.95);
          g.fillRect(cx - barW / 2 + 1, gy + (r + 1) * s - 7, (barW - 2) * ratio, 3);
        }

        // Sluice gate Open/Closed indicator badge
        if (t.type === 'sluice') {
          const badgeColor = t.gateOpen ? 0x4ee89a : 0xf05d4d;
          g.fillStyle(0x161c14, 0.88);
          g.fillCircle(cx, cy - s * 0.26, Math.max(5, s * 0.12));
          g.fillStyle(badgeColor, 1);
          g.fillCircle(cx, cy - s * 0.26, Math.max(3.5, s * 0.085));
        }

        // Muddy silt buildup visual indicator
        if (t.silt >= 20) {
          const siltAlpha = Math.min(0.82, (t.silt - 15) / 95);
          g.fillStyle(0x8a6434, siltAlpha);
          g.fillCircle(cx - s * 0.12, cy + s * 0.08, s * 0.18);
          g.fillCircle(cx + s * 0.14, cy - s * 0.06, s * 0.14);
          if (t.silt >= 55) {
            // Pulsing amber silt warning ring
            const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 7);
            g.lineStyle(2, 0xf2a541, 0.45 + pulse * 0.5);
            g.strokeCircle(cx, cy, s * 0.34);
          }
        }

        // Flood overflow foam pulse
        if (t.floodAlert > 0.05) {
          const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 11);
          g.lineStyle(3, 0xff624e, t.floodAlert * (0.55 + pulse * 0.45));
          g.strokeRoundedRect(gx + c * s + 2, gy + r * s + 2, s - 4, s - 4, 6);
        }

        // Rice paddy growth bar (subtle emerald -> gold bar)
        if (t.type === 'paddy') {
          const barW = s * 0.64;
          const barY = gy + (r + 1) * s - 7;
          g.fillStyle(0x131911, 0.72);
          g.fillRect(cx - barW / 2, barY, barW, 4);
          const fillCol = t.growth >= 72 ? 0xf5cf5b : t.moisture < 20 ? 0xc47b47 : 0x5ae085;
          g.fillStyle(fillCol, 0.95);
          g.fillRect(cx - barW / 2 + 1, barY + 1, (barW - 2) * Math.min(1, t.growth / 100), 2);
        }

        // Temple moat health bar
        if (t.type === 'temple') {
          const barW = s * 0.7;
          const barY = gy + (r + 1) * s - 7;
          g.fillStyle(0x131911, 0.78);
          g.fillRect(cx - barW / 2, barY, barW, 5);
          const col = t.templeHealth > 55 ? 0x52e5ec : 0xf0654c;
          g.fillStyle(col, 0.95);
          g.fillRect(cx - barW / 2 + 1, barY + 1, (barW - 2) * (t.templeHealth / 100), 3);
        }
      }
    }
  }

  private renderBoats(): void {
    const activeIds = new Set<number>();
    for (const boat of this.sim.boats) {
      activeIds.add(boat.id);
      let sprite = this.boatSprites.get(boat.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, 'festival_boat').setDepth(8);
        this.boatSprites.set(boat.id, sprite);
      }
      const x = this.gridOriginX + (boat.x + 0.5) * this.tileSize;
      const y = this.gridOriginY + (boat.y + 0.5) * this.tileSize;
      sprite.setPosition(x, y);
      sprite.setRotation(boat.angle);
      sprite.setScale((this.tileSize * 0.92) / 256);

      // Shimmering wake behind boat
      this.overlayGfx.fillStyle(0xc8fbff, 0.55);
      this.overlayGfx.fillCircle(
        x - Math.cos(boat.angle) * this.tileSize * 0.35,
        y - Math.sin(boat.angle) * this.tileSize * 0.35,
        4
      );
    }

    for (const [id, sprite] of this.boatSprites.entries()) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.boatSprites.delete(id);
      }
    }
  }

  private renderHover(): void {
    const g = this.hoverGfx;
    g.clear();
    if (this.sim.screen !== 'playing' || this.hoverCol < 0 || this.hoverRow < 0) return;

    const x = this.gridOriginX + this.hoverCol * this.tileSize;
    const y = this.gridOriginY + this.hoverRow * this.tileSize;
    const color =
      this.sim.selectedTool === 'demolish'
        ? 0xef6351
        : this.sim.selectedTool === 'dredge'
          ? 0x6ee7eb
          : 0xf0c96e;

    g.lineStyle(2.5, color, 0.92);
    g.strokeRoundedRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4, 6);
    g.fillStyle(color, 0.14);
    g.fillRoundedRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4, 6);
  }

  private renderWeather(dt: number): void {
    const g = this.weatherGfx;
    g.clear();
    const w = this.scale.width;
    const h = this.scale.height;

    if (this.sim.season === 'monsoon') {
      // Cool monsoon atmosphere glaze
      g.fillStyle(0x163846, 0.14);
      g.fillRect(0, 0, w, h);

      // Diagonal monsoon rain streaks
      g.lineStyle(1.4, 0xb6eef7, 0.34);
      for (const d of this.rainDrops) {
        d.x -= d.speed * 0.24 * dt;
        d.y += d.speed * dt;
        if (d.y > h + 20) {
          d.y = -20;
          d.x = Math.random() * (w + 180);
        }
        if (d.x < -40) d.x += w + 180;
        g.lineBetween(d.x, d.y, d.x - d.len * 0.24, d.y + d.len);
      }
    } else if (this.sim.season === 'late_dry') {
      // Warm golden-ochre dry season sunlight wash
      g.fillStyle(0xffb554, 0.11);
      g.fillRect(0, 0, w, h);
    } else {
      // Subtle early dry golden-hour glow
      g.fillStyle(0xffe699, 0.05);
      g.fillRect(0, 0, w, h);
    }
  }

  private updateFloatingLabels(dt: number): void {
    for (let i = this.floatingLabels.length - 1; i >= 0; i--) {
      const fl = this.floatingLabels[i];
      fl.life += dt;
      fl.text.y += fl.vy * dt;
      fl.text.setAlpha(Math.max(0, 1 - fl.life / fl.maxLife));
      if (fl.life >= fl.maxLife) {
        fl.text.destroy();
        this.floatingLabels.splice(i, 1);
      }
    }
  }
}
