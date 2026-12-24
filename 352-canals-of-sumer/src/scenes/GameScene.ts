import Phaser from 'phaser';
import { sumerAudio } from '../audio';
import { GRID_COLS, GRID_ROWS, isWaterTile } from '../mapLayout';
import { WatershedSimulation } from '../simulation';
import { SimEvent, TileData } from '../types';

const TILE_BASE = 72; // Base world pixel size per grid cell before camera zoom

interface FloatingPopup {
  text: Phaser.GameObjects.Text;
  age: number;
  maxAge: number;
}

export class GameScene extends Phaser.Scene {
  private sim!: WatershedSimulation;
  private onStateSync?: () => void;
  private onBanner?: (text: string, danger: boolean) => void;

  private bgTile!: Phaser.GameObjects.TileSprite;
  private boardContainer!: Phaser.GameObjects.Container;
  private terrainGfx!: Phaser.GameObjects.Graphics;
  private waterGfx!: Phaser.GameObjects.Graphics;
  private cropGfx!: Phaser.GameObjects.Graphics;
  private highlightGfx!: Phaser.GameObjects.Graphics;

  private zigguratSprite!: Phaser.GameObjects.Image;
  private overseerSprite!: Phaser.GameObjects.Image;
  private gateSprites = new Map<string, Phaser.GameObjects.Sprite>();
  private leveeSprites = new Map<string, Phaser.GameObjects.Image>();
  private spearmanSprites = new Map<number, Phaser.GameObjects.Image>();
  private raiderSprites = new Map<number, Phaser.GameObjects.Image>();
  private crewSprites = new Map<number, Phaser.GameObjects.Image>();
  private unitHpGfx!: Phaser.GameObjects.Graphics;
  private popups: FloatingPopup[] = [];

  private boardOriginX = 0;
  private boardOriginY = 0;
  private boardScale = 1;
  private animTime = 0;
  private resizeHandler?: () => void;
  private hoveredCell: { col: number; row: number } | null = null;

  constructor() {
    super({ key: 'GameScene' });
  }

  public bindSimulation(
    sim: WatershedSimulation,
    onStateSync: () => void,
    onBanner: (text: string, danger: boolean) => void,
  ): void {
    this.sim = sim;
    this.onStateSync = onStateSync;
    this.onBanner = onBanner;
  }

  public preload(): void {
    this.load.image('sumer_terrain', 'assets/backgrounds/sumer_terrain.png');
    this.load.image('overseer', 'assets/sprites/overseer.png');
    this.load.image('spearman', 'assets/sprites/spearman.png');
    this.load.image('raider', 'assets/sprites/raider.png');
    this.load.image('silt_crew', 'assets/sprites/silt_crew.png');
    this.load.image('ziggurat', 'assets/sprites/ziggurat.png');
    this.load.image('levee_wall', 'assets/sprites/levee_wall.png');
    this.load.spritesheet('gate_states', 'assets/sprites/gate_states_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  public create(): void {
    // Reset per-create display object maps safely (Phaser singleton scene safeguard)
    this.gateSprites.clear();
    this.leveeSprites.clear();
    this.spearmanSprites.clear();
    this.raiderSprites.clear();
    this.crewSprites.clear();
    this.popups = [];
    this.hoveredCell = null;

    // Seamless sun-baked clay terrain backdrop
    this.bgTile = this.add
      .tileSprite(0, 0, this.scale.width, this.scale.height, 'sumer_terrain')
      .setOrigin(0, 0)
      .setTint(0xdcb47e);

    this.boardContainer = this.add.container(0, 0);

    // Layered graphics for Mesopotamian relief map
    this.terrainGfx = this.add.graphics();
    this.waterGfx = this.add.graphics();
    this.cropGfx = this.add.graphics();
    this.highlightGfx = this.add.graphics();
    this.unitHpGfx = this.add.graphics();

    this.boardContainer.add([
      this.terrainGfx,
      this.waterGfx,
      this.cropGfx,
    ]);

    // Create static/stateful gate sprites for every GATE and FRONTIER_GATE
    this.rebuildStaticSprites();

    // Ziggurat & Granary Silos spanning (11,4) and (12,4)
    const zigX = 12 * TILE_BASE;
    const zigY = 4.45 * TILE_BASE;
    this.zigguratSprite = this.add
      .image(zigX, zigY, 'ziggurat')
      .setOrigin(0.5, 0.62)
      .setScale(0.36);
    this.boardContainer.add(this.zigguratSprite);

    // Sumerian Irrigation Overseer carrying reed surveying rod
    this.overseerSprite = this.add
      .image(6.5 * TILE_BASE, 4.5 * TILE_BASE, 'overseer')
      .setOrigin(0.5, 0.85)
      .setScale(0.28);
    this.boardContainer.add(this.overseerSprite);

    this.boardContainer.add([this.unitHpGfx, this.highlightGfx]);

    // River inflow & rival border labels inside the board
    this.addWorldLabels();

    // Pointer interaction on the grid
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const cell = this.screenToCell(pointer.x, pointer.y);
      this.hoveredCell = cell;
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.sim.screen !== 'playing') return;
      sumerAudio.unlockAndStartBgm();
      const cell = this.screenToCell(pointer.x, pointer.y);
      if (cell) {
        this.sim.applyToolAt(cell.col, cell.row);
        this.onStateSync?.();
      }
    });

    // Layout & resize handling
    this.updateLayout();
    this.resizeHandler = () => this.updateLayout();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });
  }

  private addWorldLabels(): void {
    const labelStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '15px',
      fontStyle: 'bold',
      color: '#f8ebd2',
      backgroundColor: '#2c1b10cc',
      padding: { x: 6, y: 2 },
    };

    const tigris = this.add.text(6, 1 * TILE_BASE - 24, 'TIGRIS →', labelStyle).setOrigin(0, 0);
    const euphrates = this.add.text(6, 7 * TILE_BASE + TILE_BASE + 4, 'EUPHRATES →', labelStyle).setOrigin(0, 0);
    const rivalNorth = this.add
      .text(GRID_COLS * TILE_BASE - 6, 1 * TILE_BASE - 24, 'TO KISHAR →', {
        ...labelStyle,
        color: '#ffd0a8',
      })
      .setOrigin(1, 0);
    const rivalSouth = this.add
      .text(GRID_COLS * TILE_BASE - 6, 7 * TILE_BASE + TILE_BASE + 4, 'TO KISHAR →', {
        ...labelStyle,
        color: '#ffd0a8',
      })
      .setOrigin(1, 0);

    this.boardContainer.add([tigris, euphrates, rivalNorth, rivalSouth]);
  }

  private rebuildStaticSprites(): void {
    for (const s of this.gateSprites.values()) s.destroy();
    this.gateSprites.clear();

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        if (tile.type === 'GATE' || tile.type === 'FRONTIER_GATE') {
          const cx = (c + 0.5) * TILE_BASE;
          const cy = (r + 0.55) * TILE_BASE;
          const sprite = this.add
            .sprite(cx, cy, 'gate_states', 0)
            .setOrigin(0.5, 0.55)
            .setScale(0.27);
          this.boardContainer.add(sprite);
          this.gateSprites.set(`${c},${r}`, sprite);
        }
      }
    }
  }

  private updateLayout(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    this.bgTile.setSize(w, h);

    const compact = w <= 960 || h <= 480;
    const topSafe = compact ? 50 : 66;
    const bottomSafe = compact ? 64 : 84;
    const sideSafe = compact ? 10 : 20;

    const availW = Math.max(200, w - sideSafe * 2);
    const availH = Math.max(160, h - topSafe - bottomSafe);

    const boardW = GRID_COLS * TILE_BASE;
    const boardH = GRID_ROWS * TILE_BASE;

    this.boardScale = Math.min(availW / boardW, availH / boardH);
    this.boardOriginX = Math.floor((w - boardW * this.boardScale) * 0.5);
    this.boardOriginY = Math.floor(topSafe + (availH - boardH * this.boardScale) * 0.5);

    this.boardContainer.setPosition(this.boardOriginX, this.boardOriginY);
    this.boardContainer.setScale(this.boardScale);
  }

  private screenToCell(px: number, py: number): { col: number; row: number } | null {
    const lx = (px - this.boardOriginX) / this.boardScale;
    const ly = (py - this.boardOriginY) / this.boardScale;
    const col = Math.floor(lx / TILE_BASE);
    const row = Math.floor(ly / TILE_BASE);
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
    return { col, row };
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.08);
    this.animTime += dt;

    this.sim.step(dt);
    this.handleSimEvents(this.sim.consumeEvents());

    this.renderBoard();
    this.syncDynamicSprites();
    this.updatePopups(dt);
    this.onStateSync?.();
  }

  private handleSimEvents(events: SimEvent[]): void {
    for (const ev of events) {
      switch (ev.type) {
        case 'HARVEST':
          sumerAudio.play('harvest', 0.55);
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnPopup(ev.col, ev.row, ev.text ?? '+Barley', '#ffe17d');
          }
          break;
        case 'GATE_TOGGLE':
          sumerAudio.play('gate', 0.72);
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnPopup(ev.col, ev.row, ev.text ?? 'Gate', '#7deeff');
          }
          break;
        case 'LEVEE_BUILT':
          sumerAudio.play('build', 0.75);
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnPopup(ev.col, ev.row, 'Levee Built', '#f3d5a5');
          }
          break;
        case 'SILT_DISPATCH':
          sumerAudio.play('silt', 0.65);
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnPopup(ev.col, ev.row, 'Dredging...', '#9be3de');
          }
          break;
        case 'SILT_CLEARED':
          sumerAudio.play('silt', 0.55);
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnPopup(ev.col, ev.row, 'Silt Cleared!', '#7deeff');
          }
          break;
        case 'SPEARMAN_PLACED':
          sumerAudio.play('build', 0.65);
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnPopup(ev.col, ev.row, 'Spearman Ready', '#f7c873');
          }
          break;
        case 'RAID_START':
          sumerAudio.play('raid_horn', 0.8);
          break;
        case 'CLASH':
          sumerAudio.play('clash', 0.58);
          break;
        case 'RAIDER_DEFEATED':
          sumerAudio.play('clash', 0.65);
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnPopup(ev.col, ev.row, 'Repelled!', '#a6e376');
          }
          break;
        case 'GATE_BROKEN':
          sumerAudio.play('flood', 0.8);
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnPopup(ev.col, ev.row, 'Gate Smashed!', '#ff7666');
          }
          break;
        case 'PAYOFF':
          sumerAudio.play('payoff', 0.75);
          if (ev.col !== undefined && ev.row !== undefined) {
            this.spawnPopup(ev.col, ev.row, 'Tribute Sent', '#ffe17d');
          }
          break;
        case 'FLOOD_WARN':
          if (ev.danger) sumerAudio.play('flood', 0.52);
          break;
        case 'SEASON_CHANGE':
          if (ev.danger) sumerAudio.play('flood', 0.6);
          break;
        default:
          break;
      }

      if (ev.text && ev.type !== 'HARVEST' && ev.type !== 'GATE_TOGGLE' && ev.type !== 'SILT_CLEARED') {
        this.onBanner?.(ev.text, Boolean(ev.danger));
      }
    }
  }

  private spawnPopup(col: number, row: number, label: string, color: string): void {
    const x = (col + 0.5) * TILE_BASE;
    const y = (row + 0.25) * TILE_BASE;
    const txt = this.add
      .text(x, y, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color,
        stroke: '#23150c',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5);
    this.boardContainer.add(txt);
    this.popups.push({ text: txt, age: 0, maxAge: 1.25 });
  }

  private updatePopups(dt: number): void {
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.age += dt;
      p.text.y -= 26 * dt;
      p.text.setAlpha(Math.max(0, 1 - p.age / p.maxAge));
      if (p.age >= p.maxAge) {
        p.text.destroy();
        this.popups.splice(i, 1);
      }
    }
  }

  private renderBoard(): void {
    const tg = this.terrainGfx;
    const wg = this.waterGfx;
    const cg = this.cropGfx;
    const hg = this.highlightGfx;

    tg.clear();
    wg.clear();
    cg.clear();
    hg.clear();

    const boardW = GRID_COLS * TILE_BASE;
    const boardH = GRID_ROWS * TILE_BASE;

    // Carved clay tablet border frame around the watershed
    tg.fillStyle(0x2c1b10, 0.58);
    tg.fillRoundedRect(-10, -10, boardW + 20, boardH + 20, 14);
    tg.lineStyle(3, 0xd9a566, 0.9);
    tg.strokeRoundedRect(-8, -8, boardW + 16, boardH + 16, 12);

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        const x = c * TILE_BASE;
        const y = r * TILE_BASE;

        this.drawBaseTile(tg, tile, x, y);

        if (isWaterTile(tile.type)) {
          this.drawWaterTile(wg, tile, x, y);
        } else if (tile.type === 'FARM') {
          this.drawFarmTile(cg, tile, x, y);
        }
      }
    }

    // Draw hover & selection highlights
    if (this.hoveredCell && this.sim.screen === 'playing') {
      const hx = this.hoveredCell.col * TILE_BASE;
      const hy = this.hoveredCell.row * TILE_BASE;
      hg.lineStyle(3, 0xfff0c2, 0.7);
      hg.strokeRoundedRect(hx + 2, hy + 2, TILE_BASE - 4, TILE_BASE - 4, 6);
    }

    if (this.sim.selectedTile && this.sim.screen === 'playing') {
      const sx = this.sim.selectedTile.col * TILE_BASE;
      const sy = this.sim.selectedTile.row * TILE_BASE;
      hg.lineStyle(3.5, 0x5ce1e6, 0.95);
      hg.strokeRoundedRect(sx + 2, sy + 2, TILE_BASE - 4, TILE_BASE - 4, 6);
    }
  }

  private drawBaseTile(g: Phaser.GameObjects.Graphics, tile: TileData, x: number, y: number): void {
    const pad = 1;
    if (tile.type === 'DESERT') {
      g.fillStyle(0xc58d4d, 0.85);
      g.fillRect(x + pad, y + pad, TILE_BASE - pad * 2, TILE_BASE - pad * 2);
    } else if (tile.type === 'BANK') {
      g.fillStyle(0xd39c5d, 0.92);
      g.fillRect(x + pad, y + pad, TILE_BASE - pad * 2, TILE_BASE - pad * 2);
      // Subtle relief bevel on banks
      g.lineStyle(1, 0x6b4123, 0.35);
      g.strokeRect(x + 2, y + 2, TILE_BASE - 4, TILE_BASE - 4);
    } else if (tile.type === 'ZIGGURAT') {
      g.fillStyle(0xb97b42, 0.96);
      g.fillRect(x, y, TILE_BASE, TILE_BASE);
      g.lineStyle(2, 0xe6b84c, 0.65);
      g.strokeRect(x + 2, y + 2, TILE_BASE - 4, TILE_BASE - 4);
    } else if (tile.type === 'FARM') {
      // Base soil color depends on moisture: cracked parched ochre -> rich dark clay -> flooded mud
      let soilColor = 0xb5804d; // parched
      if (tile.flooded) soilColor = 0x3b6e78;
      else if (tile.moisture >= 30) soilColor = 0x7c5531; // moist fertile loam
      else if (tile.moisture >= 20) soilColor = 0x996a3d;
      g.fillStyle(soilColor, 0.95);
      g.fillRoundedRect(x + 2, y + 2, TILE_BASE - 4, TILE_BASE - 4, 5);
      g.lineStyle(1.5, 0x4b2e19, 0.55);
      g.strokeRoundedRect(x + 2, y + 2, TILE_BASE - 4, TILE_BASE - 4, 5);
    } else {
      // Carved stone/clay canal bed underneath water
      g.fillStyle(0x4b3321, 0.95);
      g.fillRect(x, y, TILE_BASE, TILE_BASE);
    }
  }

  private drawWaterTile(g: Phaser.GameObjects.Graphics, tile: TileData, x: number, y: number): void {
    const level = Phaser.Math.Clamp(tile.waterLevel, 0, 1.4);
    const margin = 5;
    const inner = TILE_BASE - margin * 2;

    // Turquoise water fill (deeper lapis when full, muddy ochre tint as silt builds)
    const waterColor = tile.overflowing
      ? 0x3ad1d6
      : level > 0.75
        ? 0x2496ad
        : level > 0.3
          ? 0x2d8194
          : 0x5c685e;

    g.fillStyle(waterColor, 0.94);
    g.fillRect(x + margin, y + margin, inner, inner);

    // Connect smoothly to adjacent water tiles so canals read as continuous turquoise waterways
    const adj = [
      { dc: 1, dr: 0, rx: x + TILE_BASE - margin, ry: y + margin, rw: margin + 1, rh: inner },
      { dc: -1, dr: 0, rx: x - 1, ry: y + margin, rw: margin + 1, rh: inner },
      { dc: 0, dr: 1, rx: x + margin, ry: y + TILE_BASE - margin, rw: inner, rh: margin + 1 },
      { dc: 0, dr: -1, rx: x + margin, ry: y - 1, rw: inner, rh: margin + 1 },
    ];
    for (const a of adj) {
      const n = this.sim.getTile(tile.col + a.dc, tile.row + a.dr);
      if (n && isWaterTile(n.type)) {
        g.fillRect(a.rx, a.ry, a.rw, a.rh);
      }
    }

    // Animated flowing current lines (moving east)
    if (level > 0.2) {
      const flowSpeed = tile.gateState === 'CLOSED' ? 6 : 26 + level * 22;
      const offset = (this.animTime * flowSpeed + tile.col * 17 + tile.row * 13) % (inner - 10);
      g.lineStyle(2, 0x8ef2f5, 0.55);
      g.beginPath();
      g.moveTo(x + margin + offset, y + TILE_BASE * 0.36);
      g.lineTo(x + margin + Math.min(inner - 2, offset + 14), y + TILE_BASE * 0.36);
      g.moveTo(x + margin + ((offset + 22) % (inner - 10)), y + TILE_BASE * 0.64);
      g.lineTo(x + margin + Math.min(inner - 2, ((offset + 22) % (inner - 10)) + 12), y + TILE_BASE * 0.64);
      g.strokePath();
    }

    // Silt sediment buildup overlay (muddy ochre-brown bars along canal banks)
    if (tile.silt > 18) {
      const siltAlpha = Phaser.Math.Clamp((tile.silt - 15) / 85, 0.15, 0.88);
      const siltThick = Math.round((tile.silt / 100) * 16);
      g.fillStyle(0x8c5a2b, siltAlpha);
      g.fillRect(x + margin, y + margin, inner, siltThick);
      g.fillRect(x + margin, y + TILE_BASE - margin - siltThick, inner, siltThick);

      // High silt warning outline
      if (tile.silt >= 68) {
        const pulse = 0.45 + 0.45 * Math.sin(this.animTime * 7);
        g.lineStyle(2.5, 0xff8c42, pulse);
        g.strokeRect(x + 4, y + 4, TILE_BASE - 8, TILE_BASE - 8);
      }
    }

    // Overflow splash halo
    if (tile.overflowing) {
      const pulse = 0.35 + 0.35 * Math.sin(this.animTime * 9);
      g.lineStyle(3, 0x7df9ff, pulse);
      g.strokeRoundedRect(x + 1, y + 1, TILE_BASE - 2, TILE_BASE - 2, 6);
    }

    // Gate status indicator badge ring
    if (tile.type === 'GATE' || tile.type === 'FRONTIER_GATE') {
      const badgeColor =
        tile.gateState === 'OPEN'
          ? 0x4de3e8
          : tile.gateState === 'DIVERT'
            ? 0xf4c542
            : tile.gateState === 'CLOSED'
              ? 0xe05246
              : 0x3b2316;
      g.fillStyle(badgeColor, 0.92);
      g.fillCircle(x + TILE_BASE - 12, y + 12, 7);
      g.lineStyle(1.5, 0x23150c, 1);
      g.strokeCircle(x + TILE_BASE - 12, y + 12, 7);
    }
  }

  private drawFarmTile(g: Phaser.GameObjects.Graphics, tile: TileData, x: number, y: number): void {
    if (tile.flooded) {
      // Flooded muddy turquoise water sheen
      g.fillStyle(0x2ca3b5, 0.58);
      g.fillRoundedRect(x + 5, y + 5, TILE_BASE - 10, TILE_BASE - 10, 4);
      const waveY = y + 26 + Math.sin(this.animTime * 5 + tile.col) * 3;
      g.lineStyle(2, 0x9cf4f7, 0.75);
      g.beginPath();
      g.moveTo(x + 14, waveY);
      g.lineTo(x + TILE_BASE - 14, waveY);
      g.moveTo(x + 20, waveY + 14);
      g.lineTo(x + TILE_BASE - 20, waveY + 14);
      g.strokePath();
      return;
    }

    if (tile.moisture < 24) {
      // Cracked parched dry earth lines
      g.lineStyle(1.5, 0x6b3e22, 0.72);
      g.beginPath();
      g.moveTo(x + 14, y + 16);
      g.lineTo(x + 30, y + 28);
      g.lineTo(x + 22, y + 48);
      g.moveTo(x + 30, y + 28);
      g.lineTo(x + 54, y + 22);
      g.moveTo(x + 42, y + 42);
      g.lineTo(x + 56, y + 56);
      g.strokePath();
    }

    // Irrigated barley crop rows!
    if (tile.cropGrowth > 8) {
      const stage = tile.cropGrowth / 100;
      const cropColor = stage > 0.78 ? 0xe8bc43 : stage > 0.4 ? 0x7cb342 : 0x558b2f;
      const stalkH = Math.max(5, Math.round(stage * 14));
      g.fillStyle(cropColor, 0.96);

      for (let row = 0; row < 3; row++) {
        const ry = y + 15 + row * 18;
        g.fillRoundedRect(x + 9, ry, TILE_BASE - 18, stalkH * 0.65, 3);
      }

      // Golden sheen when nearly ready to harvest
      if (stage > 0.78) {
        g.lineStyle(1.5, 0xfff0a6, 0.85);
        g.strokeRoundedRect(x + 6, y + 6, TILE_BASE - 12, TILE_BASE - 12, 4);
      }
    }
  }

  private syncDynamicSprites(): void {
    // 1. Update Gate sprite frames (0=OPEN, 1=DIVERT, 2=CLOSED)
    for (const [key, sprite] of this.gateSprites.entries()) {
      const [cStr, rStr] = key.split(',');
      const tile = this.sim.grid[Number(rStr)][Number(cStr)];
      if (tile.gateState === 'OPEN') {
        sprite.setFrame(0).clearTint().setAlpha(1);
      } else if (tile.gateState === 'DIVERT') {
        sprite.setFrame(1).clearTint().setAlpha(1);
      } else if (tile.gateState === 'CLOSED') {
        sprite.setFrame(2).clearTint().setAlpha(1);
      } else {
        // BROKEN
        sprite.setFrame(0).setTint(0x6b3a2e).setAlpha(0.75);
      }
    }

    // 2. Sync Levee Wall sprites
    const activeLevees = new Set<string>();
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        if (tile.hasLevee) {
          const key = `${c},${r}`;
          activeLevees.add(key);
          let img = this.leveeSprites.get(key);
          if (!img) {
            img = this.add
              .image((c + 0.5) * TILE_BASE, (r + 0.52) * TILE_BASE, 'levee_wall')
              .setOrigin(0.5, 0.55)
              .setScale(0.24);
            this.boardContainer.add(img);
            this.leveeSprites.set(key, img);
          }
          img.setAlpha(0.65 + (tile.leveeHp / 100) * 0.35);
        }
      }
    }
    for (const [key, img] of this.leveeSprites.entries()) {
      if (!activeLevees.has(key)) {
        img.destroy();
        this.leveeSprites.delete(key);
      }
    }

    // 3. Overseer position & gentle surveying bob
    const ov = this.sim.overseer;
    const bob = Math.sin(this.animTime * 5.2) * 2.2;
    this.overseerSprite.setPosition(
      (ov.x + 0.5) * TILE_BASE,
      (ov.y + 0.78) * TILE_BASE + bob,
    );
    this.overseerSprite.setFlipX(ov.facing < 0);
    const scaleBoost = ov.actionTimer > 0 ? 0.31 : 0.28;
    this.overseerSprite.setScale(scaleBoost);

    // 4. Silt Crews
    const activeCrewIds = new Set<number>();
    for (const crew of this.sim.siltCrews) {
      activeCrewIds.add(crew.id);
      let img = this.crewSprites.get(crew.id);
      if (!img) {
        img = this.add
          .image((crew.col + 0.5) * TILE_BASE, (crew.row + 0.72) * TILE_BASE, 'silt_crew')
          .setOrigin(0.5, 0.82)
          .setScale(0.25);
        this.boardContainer.add(img);
        this.crewSprites.set(crew.id, img);
      }
      const digRock = Math.sin(this.animTime * 14 + crew.id) * 0.12;
      img.setRotation(digRock);
    }
    for (const [id, img] of this.crewSprites.entries()) {
      if (!activeCrewIds.has(id)) {
        img.destroy();
        this.crewSprites.delete(id);
      }
    }

    // 5. Spearmen
    const activeSpearmenIds = new Set<number>();
    this.unitHpGfx.clear();

    for (const sp of this.sim.spearmen) {
      activeSpearmenIds.add(sp.id);
      let img = this.spearmanSprites.get(sp.id);
      if (!img) {
        img = this.add
          .image((sp.col + 0.5) * TILE_BASE, (sp.row + 0.76) * TILE_BASE, 'spearman')
          .setOrigin(0.5, 0.84)
          .setScale(0.26);
        this.boardContainer.add(img);
        this.spearmanSprites.set(sp.id, img);
      }
      const lungeX = sp.lungeTimer > 0 ? 7 : 0;
      img.setPosition((sp.col + 0.5) * TILE_BASE + lungeX, (sp.row + 0.76) * TILE_BASE);
      if (sp.hp < sp.maxHp) {
        this.drawMiniBar((sp.col + 0.5) * TILE_BASE, (sp.row + 0.14) * TILE_BASE, sp.hp / sp.maxHp, 0x6ce37c);
      }
    }
    for (const [id, img] of this.spearmanSprites.entries()) {
      if (!activeSpearmenIds.has(id)) {
        img.destroy();
        this.spearmanSprites.delete(id);
      }
    }

    // 6. Raiders
    const activeRaiderIds = new Set<number>();
    for (const r of this.sim.raiders) {
      activeRaiderIds.add(r.id);
      let img = this.raiderSprites.get(r.id);
      if (!img) {
        img = this.add
          .image((r.x + 0.5) * TILE_BASE, (r.y + 0.74) * TILE_BASE, 'raider')
          .setOrigin(0.5, 0.84)
          .setScale(0.26);
        this.boardContainer.add(img);
        this.raiderSprites.set(r.id, img);
      }
      const marchBob = Math.abs(Math.sin(this.animTime * 9 + r.id)) * 3.5;
      img.setPosition((r.x + 0.5) * TILE_BASE, (r.y + 0.74) * TILE_BASE - marchBob);
      img.setFlipX(!r.retreating); // Raiders march west (left) unless retreating east
      this.drawMiniBar((r.x + 0.5) * TILE_BASE, (r.y + 0.1) * TILE_BASE, r.hp / r.maxHp, 0xff5a4e);
    }
    for (const [id, img] of this.raiderSprites.entries()) {
      if (!activeRaiderIds.has(id)) {
        img.destroy();
        this.raiderSprites.delete(id);
      }
    }

    // Ensure overseer and overlays stay above terrain/gates
    this.boardContainer.bringToTop(this.zigguratSprite);
    this.boardContainer.bringToTop(this.overseerSprite);
    this.boardContainer.bringToTop(this.unitHpGfx);
    this.boardContainer.bringToTop(this.highlightGfx);
  }

  private drawMiniBar(cx: number, cy: number, ratio: number, color: number): void {
    const w = 34;
    const h = 5;
    this.unitHpGfx.fillStyle(0x1b0f08, 0.85);
    this.unitHpGfx.fillRect(cx - w / 2 - 1, cy - 1, w + 2, h + 2);
    this.unitHpGfx.fillStyle(color, 1);
    this.unitHpGfx.fillRect(cx - w / 2, cy, w * Phaser.Math.Clamp(ratio, 0, 1), h);
  }
}
