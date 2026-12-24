import Phaser from 'phaser';
import {
  GRID_COLS,
  GRID_ROWS,
  isInBounds,
  TILE_SIZE,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../mapData';
import { EmpireSimulation } from '../simulation';
import { CityData, TileData } from '../types';

const ELEVATION_COLORS: Record<number, number> = {
  1: 0xe7d2a4, // Sunlit coastal plain (warm ochre-parchment)
  2: 0xd5c48c, // Rolling Mediterranean olive hills
  3: 0xc5a875, // Sun-baked highland plateau
  4: 0xb2966c, // Travertine foothills
  5: 0xc9bea9, // Pale alpine limestone ridge
};

const ELEVATION_SHADOWS: Record<number, number> = {
  1: 0xd3ba86,
  2: 0xbda971,
  3: 0xa98c5b,
  4: 0x957a52,
  5: 0xa99e89,
};

export class GameScene extends Phaser.Scene {
  private sim!: EmpireSimulation;
  private onStateChanged?: () => void;

  private seaTile!: Phaser.GameObjects.TileSprite;
  private terrainGfx!: Phaser.GameObjects.Graphics;
  private infraGfx!: Phaser.GameObjects.Graphics;
  private dynamicGfx!: Phaser.GameObjects.Graphics;
  private hoverGfx!: Phaser.GameObjects.Graphics;

  private citySprites = new Map<string, Phaser.GameObjects.Image>();
  private cityLabels = new Map<string, Phaser.GameObjects.Text>();
  private springSprites = new Map<string, Phaser.GameObjects.Image>();
  private elevLabels: Phaser.GameObjects.Text[][] = [];
  private provinceLabels: Phaser.GameObjects.Text[] = [];

  private cartSprites = new Map<number, Phaser.GameObjects.Image>();
  private guardSprites = new Map<number, Phaser.GameObjects.Image>();
  private noticeTexts = new Map<number, Phaser.GameObjects.Text>();

  private hoverTile: { col: number; row: number } | null = null;
  private isDragging = false;
  private lastDragKey = '';
  private animTime = 0;
  private unsubSim?: () => void;

  constructor() {
    super('GameScene');
  }

  public init(data: { sim: EmpireSimulation; onStateChanged?: () => void }): void {
    this.sim = data.sim;
    this.onStateChanged = data.onStateChanged;
    this.hoverTile = null;
    this.isDragging = false;
    this.lastDragKey = '';
  }

  public preload(): void {
    if (!this.textures.exists('sea_bg')) {
      this.load.image('sea_bg', 'assets/backgrounds/mediterranean_sea.png');
    }
    if (!this.textures.exists('city_rome')) {
      this.load.image('city_rome', 'assets/sprites/city_rome.png');
    }
    if (!this.textures.exists('city_province')) {
      this.load.image('city_province', 'assets/sprites/city_province.png');
    }
    if (!this.textures.exists('water_spring')) {
      this.load.image('water_spring', 'assets/sprites/water_spring.png');
    }
    if (!this.textures.exists('cart_trade')) {
      this.load.image('cart_trade', 'assets/sprites/cart_trade.png');
    }
    if (!this.textures.exists('guard_unit')) {
      this.load.image('guard_unit', 'assets/sprites/guard_unit.png');
    }
  }

  public create(): void {
    this.citySprites.clear();
    this.cityLabels.clear();
    this.springSprites.clear();
    this.cartSprites.clear();
    this.guardSprites.clear();
    this.noticeTexts.clear();
    this.elevLabels = [];
    this.provinceLabels = [];

    // 1. Mediterranean Sea backdrop (padded around world so edges never show empty canvas)
    this.seaTile = this.add
      .tileSprite(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH + 1600, WORLD_HEIGHT + 1200, 'sea_bg')
      .setTileScale(0.32, 0.32)
      .setTint(0xd7f1f7)
      .setDepth(0);

    // 2. Layered Graphics
    this.terrainGfx = this.add.graphics().setDepth(2);
    this.infraGfx = this.add.graphics().setDepth(5);
    this.dynamicGfx = this.add.graphics().setDepth(9);
    this.hoverGfx = this.add.graphics().setDepth(18);

    // 3. Elevation survey labels (shown subtly or prominently in Groma/Aqueduct mode)
    for (let r = 0; r < GRID_ROWS; r++) {
      const rowLabels: Phaser.GameObjects.Text[] = [];
      for (let c = 0; c < GRID_COLS; c++) {
        const lbl = this.add
          .text(c * TILE_SIZE + 5, r * TILE_SIZE + 3, '', {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#4a3520',
            stroke: '#f8eed6',
            strokeThickness: 3,
          })
          .setDepth(12)
          .setVisible(false);
        rowLabels.push(lbl);
      }
      this.elevLabels.push(rowLabels);
    }

    // 4. Subtle cartographic province headers
    const regions = [
      { text: 'BRITANNIA', x: 2.5 * TILE_SIZE, y: 0.55 * TILE_SIZE },
      { text: 'GALLIA', x: 5.5 * TILE_SIZE, y: 2.9 * TILE_SIZE },
      { text: 'ITALIA', x: 9.5 * TILE_SIZE, y: 4.9 * TILE_SIZE },
      { text: 'ACHAEA', x: 13.5 * TILE_SIZE, y: 6.1 * TILE_SIZE },
      { text: 'SYRIA', x: 17.5 * TILE_SIZE, y: 7.9 * TILE_SIZE },
      { text: 'MARE NOSTRUM', x: 6.2 * TILE_SIZE, y: 9.2 * TILE_SIZE },
    ];
    for (const reg of regions) {
      const isSea = reg.text === 'MARE NOSTRUM';
      const t = this.add
        .text(reg.x, reg.y, reg.text, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: isSea ? '18px' : '12px',
          fontStyle: 'bold',
          color: isSea ? 'rgba(246, 238, 220, 0.52)' : 'rgba(72, 48, 26, 0.42)',
          letterSpacing: 3,
        })
        .setOrigin(0.5)
        .setDepth(4);
      this.provinceLabels.push(t);
    }

    // 5. Mountain Springs & Cities
    for (const spring of this.sim.springs) {
      const cx = (spring.col + 0.5) * TILE_SIZE;
      const cy = (spring.row + 0.5) * TILE_SIZE;
      const img = this.add
        .image(cx, cy, 'water_spring')
        .setDisplaySize(TILE_SIZE * 0.96, TILE_SIZE * 0.96)
        .setDepth(8);
      this.springSprites.set(spring.id, img);
    }

    for (const city of this.sim.cities) {
      const cx = (city.col + 0.5) * TILE_SIZE;
      const cy = (city.row + 0.5) * TILE_SIZE;
      const key = city.isCapital ? 'city_rome' : 'city_province';
      const size = city.isCapital ? TILE_SIZE * 1.28 : TILE_SIZE * 1.06;
      const img = this.add.image(cx, cy, key).setDisplaySize(size, size).setDepth(11);
      this.citySprites.set(city.id, img);

      const label = this.add
        .text(cx, cy + size * 0.52, city.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: city.isCapital ? '15px' : '13px',
          fontStyle: 'bold',
          color: '#fff8ea',
          backgroundColor: 'rgba(54, 34, 20, 0.82)',
          padding: { left: 5, right: 5, top: 1, bottom: 1 },
        })
        .setOrigin(0.5, 0)
        .setDepth(16);
      this.cityLabels.set(city.id, label);
    }

    // 6. Camera & Resize layout
    this.fitCamera();
    this.scale.on('resize', this.fitCamera, this);

    // 7. Pointer Input (Click & Drag painting on grid)
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.sim.screen !== 'playing' || this.sim.paused) return;
      const cell = this.pointerToGrid(pointer);
      this.isDragging = true;
      this.lastDragKey = '';
      if (cell) {
        this.hoverTile = cell;
        this.applyAtCell(cell.col, cell.row);
      }
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const cell = this.pointerToGrid(pointer);
      this.hoverTile = cell;
      if (this.isDragging && cell && this.sim.screen === 'playing' && !this.sim.paused) {
        // Allow drag-painting for road, aqueduct, and repair tools
        if (
          this.sim.selectedTool === 'road' ||
          this.sim.selectedTool === 'aqueduct' ||
          this.sim.selectedTool === 'repair'
        ) {
          this.applyAtCell(cell.col, cell.row);
        }
      }
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
      this.lastDragKey = '';
    });

    // 8. Subscribe to simulation quake events for camera shake
    this.unsubSim = this.sim.onEvent((ev) => {
      if (ev.type === 'quake') {
        this.cameras.main.shake(480, 0.011);
      }
    });

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.fitCamera, this);
      this.unsubSim?.();
    });

    this.redrawStaticTerrain();
    this.redrawInfrastructure();
  }

  private applyAtCell(col: number, row: number): void {
    const key = `${col},${row}`;
    if (key === this.lastDragKey) return;
    this.lastDragKey = key;
    if (this.sim.applyToolAt(col, row)) {
      this.redrawStaticTerrain();
      this.redrawInfrastructure();
      this.onStateChanged?.();
    }
  }

  private pointerToGrid(pointer: Phaser.Input.Pointer): { col: number; row: number } | null {
    const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
    const col = Math.floor(worldPt.x / TILE_SIZE);
    const row = Math.floor(worldPt.y / TILE_SIZE);
    if (!isInBounds(col, row)) return null;
    return { col, row };
  }

  private fitCamera(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Reserve safe vertical room for top ledger and bottom tool bar
    const topSafe = vh < 500 ? 54 : 74;
    const bottomSafe = vh < 500 ? 78 : 104;
    const availW = Math.max(240, vw - 24);
    const availH = Math.max(160, vh - topSafe - bottomSafe);

    const zoom = Math.min(availW / WORLD_WIDTH, availH / WORLD_HEIGHT);
    cam.setZoom(Math.max(0.32, Math.min(1.45, zoom)));

    // Shift center slightly downward/upward to balance top vs bottom HUD bars
    const verticalOffsetWorld = ((bottomSafe - topSafe) * 0.5) / cam.zoom;
    cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2 + verticalOffsetWorld);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.animTime += dt;

    // Gentle Mediterranean sea drift
    this.seaTile.tilePositionX += dt * 7;
    this.seaTile.tilePositionY += dt * 3;

    this.sim.step(dt);

    // Redraw terrain + infrastructure cleanly
    this.redrawStaticTerrain();
    this.redrawInfrastructure();
    this.redrawDynamicOverlays();
    this.syncEntities();
    this.redrawHoverCursor();
    this.onStateChanged?.();
  }

  private redrawStaticTerrain(): void {
    const g = this.terrainGfx;
    g.clear();

    const showNums = this.sim.showContours || this.sim.selectedTool === 'aqueduct';

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.sim.tiles[r][c];
        const x = c * TILE_SIZE;
        const y = r * TILE_SIZE;

        if (t.isWater) {
          // Subtle coastal shoal glow if adjacent to land
          const touchesLand =
            (r > 0 && !this.sim.tiles[r - 1][c].isWater) ||
            (r < GRID_ROWS - 1 && !this.sim.tiles[r + 1][c].isWater) ||
            (c > 0 && !this.sim.tiles[r][c - 1].isWater) ||
            (c < GRID_COLS - 1 && !this.sim.tiles[r][c + 1].isWater);
          if (touchesLand) {
            g.fillStyle(0x74c6d4, 0.28);
            g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
          }
          this.elevLabels[r][c].setVisible(false);
          continue;
        }

        // Base sunlit elevation fill
        const fill = ELEVATION_COLORS[t.elevation] ?? 0xe7d2a4;
        g.fillStyle(fill, 1);
        g.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // Subtle southern slope bevel for crisp 2D cartographic relief
        const shade = ELEVATION_SHADOWS[t.elevation] ?? 0xd3ba86;
        g.fillStyle(shade, 0.45);
        g.fillRect(x, y + TILE_SIZE - 5, TILE_SIZE, 5);

        // Subtle surveyor grid lines
        g.lineStyle(1, 0x7c613e, showNums ? 0.24 : 0.11);
        g.strokeRect(x, y, TILE_SIZE, TILE_SIZE);

        // Crisp elevation contour borders where neighboring tile differs
        this.drawContourEdge(g, t, x, y);

        // Quake tremor flash highlight
        if (t.quakeFlash > 0) {
          g.fillStyle(0xe63946, Math.min(0.45, t.quakeFlash * 0.3));
          g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
        }

        // Elevation survey numerals
        const lbl = this.elevLabels[r][c];
        if (showNums && !t.cityId && !t.springId) {
          lbl.setText(`${t.elevation}`);
          lbl.setVisible(true);
        } else {
          lbl.setVisible(false);
        }
      }
    }
  }

  private drawContourEdge(g: Phaser.GameObjects.Graphics, t: TileData, x: number, y: number): void {
    const { col: c, row: r, elevation: e } = t;
    const checks: Array<{ nc: number; nr: number; x1: number; y1: number; x2: number; y2: number }> = [
      { nc: c, nr: r - 1, x1: x, y1: y, x2: x + TILE_SIZE, y2: y },
      { nc: c, nr: r + 1, x1: x, y1: y + TILE_SIZE, x2: x + TILE_SIZE, y2: y + TILE_SIZE },
      { nc: c - 1, nr: r, x1: x, y1: y, x2: x, y2: y + TILE_SIZE },
      { nc: c + 1, nr: r, x1: x + TILE_SIZE, y1: y, x2: x + TILE_SIZE, y2: y + TILE_SIZE },
    ];

    for (const ch of checks) {
      const nb = isInBounds(ch.nc, ch.nr) ? this.sim.tiles[ch.nr][ch.nc] : null;
      if (!nb || nb.isWater) {
        // Coastline parchment shore outline
        g.lineStyle(3, 0xf4e4be, 0.9);
        g.lineBetween(ch.x1, ch.y1, ch.x2, ch.y2);
        g.lineStyle(1.5, 0x5c4429, 0.75);
        g.lineBetween(ch.x1, ch.y1, ch.x2, ch.y2);
      } else if (nb.elevation < e) {
        // Crisp contour line on downhill step
        g.lineStyle(2, 0x6f4e2a, 0.55);
        g.lineBetween(ch.x1, ch.y1, ch.x2, ch.y2);
      }
    }
  }

  private redrawInfrastructure(): void {
    const g = this.infraGfx;
    g.clear();

    // Pass 1: Paved Stone Trunk Roads + Roman Mile-Markers (Miliaria)
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.sim.tiles[r][c];
        if (!t.hasRoad) continue;
        const cx = (c + 0.5) * TILE_SIZE;
        const cy = (r + 0.5) * TILE_SIZE;
        const half = TILE_SIZE / 2;

        const nUp = r > 0 && this.sim.tiles[r - 1][c].hasRoad;
        const nDown = r < GRID_ROWS - 1 && this.sim.tiles[r + 1][c].hasRoad;
        const nLeft = c > 0 && this.sim.tiles[r][c - 1].hasRoad;
        const nRight = c < GRID_COLS - 1 && this.sim.tiles[r][c + 1].hasRoad;

        const kerbColor = t.roadDamaged ? 0x6b2d22 : 0x6c5947;
        const stoneColor = t.roadDamaged ? 0xa38571 : 0xd8cdb8;

        // Draw kerb & stone paving segments
        const drawSeg = (x2: number, y2: number) => {
          g.lineStyle(16, kerbColor, 1);
          g.lineBetween(cx, cy, x2, y2);
          g.lineStyle(11, stoneColor, 1);
          g.lineBetween(cx, cy, x2, y2);
        };

        if (nUp) drawSeg(cx, cy - half);
        if (nDown) drawSeg(cx, cy + half);
        if (nLeft) drawSeg(cx - half, cy);
        if (nRight) drawSeg(cx + half, cy);

        // Center basalt hub
        g.fillStyle(kerbColor, 1);
        g.fillCircle(cx, cy, 8);
        g.fillStyle(stoneColor, 1);
        g.fillCircle(cx, cy, 5.5);

        // Roman Mile-Marker (Miliarium) column every 3rd road tile
        if (!t.cityId && !t.roadDamaged && (c + r) % 3 === 0) {
          g.fillStyle(0x4a3728, 0.35);
          g.fillCircle(cx + 12, cy + 12, 4.5);
          g.fillStyle(0xf7efe0, 1);
          g.lineStyle(1.2, 0x7c5d3b, 1);
          g.fillCircle(cx + 11, cy + 11, 3.8);
          g.strokeCircle(cx + 11, cy + 11, 3.8);
        }

        // Cracked road fissure visual
        if (t.roadDamaged) {
          g.lineStyle(2.2, 0x3b1510, 0.95);
          g.lineBetween(cx - 7, cy - 5, cx + 1, cy + 1);
          g.lineBetween(cx + 1, cy + 1, cx + 8, cy - 4);
          g.lineBetween(cx + 1, cy + 1, cx - 3, cy + 8);
        }
      }
    }

    // Pass 2: Gravity-Fed Stone Aqueducts & Sweeping Raised Arches
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.sim.tiles[r][c];
        if (!t.hasAqueduct || t.springId) continue;
        const cx = (c + 0.5) * TILE_SIZE;
        const cy = (r + 0.5) * TILE_SIZE;
        const half = TILE_SIZE / 2;

        const nUp = r > 0 && this.sim.tiles[r - 1][c].hasAqueduct;
        const nDown = r < GRID_ROWS - 1 && this.sim.tiles[r + 1][c].hasAqueduct;
        const nLeft = c > 0 && this.sim.tiles[r][c - 1].hasAqueduct;
        const nRight = c < GRID_COLS - 1 && this.sim.tiles[r][c + 1].hasAqueduct;

        // Sweeping stone arch shadow when crossing lower terrain valley
        if (t.isArch) {
          g.fillStyle(0x2d1e12, 0.25);
          g.fillRoundedRect(cx - 12, cy - 6, 26, 22, 6);
        }

        const masonryBorder = t.aqueductDamaged ? 0x7d2922 : t.aqueductStalled ? 0xb85b1c : 0x7b654c;
        const masonryTop = t.aqueductDamaged ? 0xc09b88 : 0xf4ebd8;
        const channelColor = t.aqueductFlowing ? 0x2fa8cc : t.aqueductStalled ? 0xd9822b : 0xa39582;

        const drawAqSeg = (x2: number, y2: number) => {
          g.lineStyle(14, masonryBorder, 1);
          g.lineBetween(cx, cy, x2, y2);
          g.lineStyle(10, masonryTop, 1);
          g.lineBetween(cx, cy, x2, y2);
          g.lineStyle(5, channelColor, 1);
          g.lineBetween(cx, cy, x2, y2);
        };

        if (nUp) drawAqSeg(cx, cy - half);
        if (nDown) drawAqSeg(cx, cy + half);
        if (nLeft) drawAqSeg(cx - half, cy);
        if (nRight) drawAqSeg(cx + half, cy);

        // Stone arch pier / keystone
        g.fillStyle(masonryBorder, 1);
        g.fillCircle(cx, cy, t.isArch ? 8.5 : 7);
        g.fillStyle(masonryTop, 1);
        g.fillCircle(cx, cy, t.isArch ? 6 : 5);
        g.fillStyle(channelColor, 1);
        g.fillCircle(cx, cy, 3);

        // Animated water shimmer pulse on flowing aqueducts
        if (t.aqueductFlowing && !t.aqueductDamaged) {
          const pulse = 0.45 + 0.55 * Math.sin(this.animTime * 5.2 - (c + r) * 0.9);
          g.fillStyle(0xbbf1ff, pulse * 0.85);
          g.fillCircle(cx, cy, 2.6);
        }

        // Shattered aqueduct indicator
        if (t.aqueductDamaged) {
          g.lineStyle(2.5, 0xb32828, 1);
          g.lineBetween(cx - 8, cy - 8, cx + 8, cy + 8);
          g.lineBetween(cx + 8, cy - 8, cx - 8, cy + 8);
        }

        // Stalled uphill warning triangle
        if (t.aqueductStalled && !t.aqueductDamaged) {
          const blink = 0.55 + 0.45 * Math.sin(this.animTime * 6.5);
          g.fillStyle(0xe85d04, blink);
          g.fillTriangle(cx, cy - 13, cx - 8, cy - 2, cx + 8, cy - 2);
        }
      }
    }
  }

  private redrawDynamicOverlays(): void {
    const g = this.dynamicGfx;
    g.clear();

    // City diegetic water, grain, and unrest bars above each city
    for (const city of this.sim.cities) {
      this.drawCityGauges(g, city);
    }
  }

  private drawCityGauges(g: Phaser.GameObjects.Graphics, city: CityData): void {
    const cx = (city.col + 0.5) * TILE_SIZE;
    const cy = (city.row + 0.5) * TILE_SIZE;
    const barW = 42;
    const bx = cx - barW / 2;
    const by = cy - TILE_SIZE * 0.64;

    // Backing plate
    g.fillStyle(0x281b12, 0.84);
    g.fillRoundedRect(bx - 3, by - 3, barW + 6, city.unrest > 8 ? 17 : 12, 3);

    // Water bar (Azure)
    g.fillStyle(0x1f3b4d, 1);
    g.fillRect(bx, by, barW, 4);
    g.fillStyle(city.hasWater ? 0x38bdf8 : 0x7dd3fc, 1);
    g.fillRect(bx, by, (barW * city.waterLevel) / 100, 4);

    // Grain bar (Warm Gold)
    g.fillStyle(0x4a3818, 1);
    g.fillRect(bx, by + 5, barW, 4);
    g.fillStyle(city.grainLevel < 26 ? 0xf97316 : 0xfacc15, 1);
    g.fillRect(bx, by + 5, (barW * city.grainLevel) / 100, 4);

    // Unrest bar (Crimson) if rising
    if (city.unrest > 8) {
      g.fillStyle(0x451212, 1);
      g.fillRect(bx, by + 10, barW, 4);
      g.fillStyle(0xef4444, 1);
      g.fillRect(bx, by + 10, (barW * city.unrest) / 100, 4);
    }

    // Riot pulsing crimson ring around city
    if (city.rioting) {
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 8);
      g.lineStyle(3.5, 0xef233c, 0.55 + pulse * 0.45);
      g.strokeCircle(cx, cy, TILE_SIZE * (0.58 + pulse * 0.08));
    } else if (city.hasWater && city.roadConnectedToRome) {
      // Subtle golden Pax Romana laurel halo for fully supplied cities
      g.lineStyle(2, 0xeab84d, 0.65);
      g.strokeCircle(cx, cy, TILE_SIZE * 0.57);
    }
  }

  private syncEntities(): void {
    // 1. Sync Trade & Grain Carts
    const activeCartIds = new Set<number>();
    for (const cart of this.sim.carts) {
      activeCartIds.add(cart.id);
      let sprite = this.cartSprites.get(cart.id);
      if (!sprite) {
        sprite = this.add
          .image(0, 0, 'cart_trade')
          .setDisplaySize(34, 24)
          .setDepth(13);
        if (cart.kind === 'grain') {
          sprite.setTint(0xffe999);
        }
        this.cartSprites.set(cart.id, sprite);
      }
      sprite.setPosition((cart.x + 0.5) * TILE_SIZE, (cart.y + 0.5) * TILE_SIZE);
      sprite.setRotation(cart.angle);
    }
    for (const [id, sprite] of this.cartSprites.entries()) {
      if (!activeCartIds.has(id)) {
        sprite.destroy();
        this.cartSprites.delete(id);
      }
    }

    // 2. Sync Auxiliary Guards
    const activeGuardIds = new Set<number>();
    for (const guard of this.sim.guards) {
      activeGuardIds.add(guard.id);
      let sprite = this.guardSprites.get(guard.id);
      if (!sprite) {
        sprite = this.add
          .image(0, 0, 'guard_unit')
          .setDisplaySize(30, 30)
          .setDepth(14);
        this.guardSprites.set(guard.id, sprite);
      }
      sprite.setPosition((guard.x + 0.5) * TILE_SIZE, (guard.y + 0.5) * TILE_SIZE);
      sprite.setRotation(guard.angle);
    }
    for (const [id, sprite] of this.guardSprites.entries()) {
      if (!activeGuardIds.has(id)) {
        sprite.destroy();
        this.guardSprites.delete(id);
      }
    }

    // 3. Sync Floating Notices
    const activeNoticeIds = new Set<number>();
    for (const n of this.sim.notices) {
      activeNoticeIds.add(n.id);
      let txt = this.noticeTexts.get(n.id);
      if (!txt) {
        txt = this.add
          .text((n.col + 0.5) * TILE_SIZE, (n.row + 0.25) * TILE_SIZE, n.text, {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '14px',
            fontStyle: 'bold',
            color: n.color,
            stroke: '#24160c',
            strokeThickness: 4,
          })
          .setOrigin(0.5)
          .setDepth(20);
        this.noticeTexts.set(n.id, txt);
      }
      const progress = n.age / n.duration;
      txt.setY((n.row + 0.25) * TILE_SIZE - progress * 26);
      txt.setAlpha(Math.max(0, 1 - progress * progress));
    }
    for (const [id, txt] of this.noticeTexts.entries()) {
      if (!activeNoticeIds.has(id)) {
        txt.destroy();
        this.noticeTexts.delete(id);
      }
    }
  }

  private redrawHoverCursor(): void {
    const g = this.hoverGfx;
    g.clear();
    if (!this.hoverTile || this.sim.screen !== 'playing' || this.sim.paused) return;

    const { col, row } = this.hoverTile;
    const x = col * TILE_SIZE;
    const y = row * TILE_SIZE;
    const toolColor: Record<string, number> = {
      road: 0xf4e4be,
      aqueduct: 0x38bdf8,
      repair: 0x86efac,
      grain: 0xfacc15,
      guards: 0xf87171,
    };

    g.lineStyle(3, toolColor[this.sim.selectedTool] ?? 0xffffff, 0.95);
    g.strokeRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
  }
}
