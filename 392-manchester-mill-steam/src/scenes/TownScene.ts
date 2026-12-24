import Phaser from 'phaser';
import { BUILDINGS, GRID_COLS, GRID_ROWS, RIVER_ROW } from '../config';
import { TownSimulation } from '../simulation';
import { BuildingType, TileData, ToolType, TownSnapshot } from '../types';

interface SmokePuff {
  gfx: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  startRadius: number;
  endRadius: number;
}

interface CitizenDot {
  gfx: Phaser.GameObjects.Container;
  x: number;
  y: number;
  vx: number;
  vy: number;
  turnTimer: number;
}

export class TownScene extends Phaser.Scene {
  private sim!: TownSimulation;
  private selectedTool: ToolType = 'inspect';
  private selectedCoord: { col: number; row: number } | null = null;
  private hoverCoord: { col: number; row: number } | null = null;

  private bgTile!: Phaser.GameObjects.TileSprite;
  private boardOriginX = 0;
  private boardOriginY = 0;
  private tileSize = 64;

  private boardGraphics!: Phaser.GameObjects.Graphics;
  private riverAnimGraphics!: Phaser.GameObjects.Graphics;
  private hoverGraphics!: Phaser.GameObjects.Graphics;
  private smogOverlay!: Phaser.GameObjects.Rectangle;
  private buildingSprites = new Map<string, Phaser.GameObjects.Image>();
  private badgeTexts = new Map<string, Phaser.GameObjects.Text>();
  private labelObjects: Phaser.GameObjects.Text[] = [];

  private puffs: SmokePuff[] = [];
  private citizens: CitizenDot[] = [];
  private transportVehicles: { gfx: Phaser.GameObjects.Container; isTrain: boolean; xNorm: number; speed: number }[] = [];

  private smokeSpawnTimer = 0;
  private waterPhase = 0;
  private onTileSelectCb?: (tile: TileData | null) => void;
  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'TownScene' });
  }

  public bindSimulation(sim: TownSimulation, onTileSelect: (tile: TileData | null) => void): void {
    this.sim = sim;
    this.onTileSelectCb = onTileSelect;
  }

  public setTool(tool: ToolType): void {
    this.selectedTool = tool;
    this.drawHoverAndSelection();
  }

  public getSelectedTile(): TileData | null {
    if (!this.selectedCoord || !this.sim) return null;
    return this.sim.getTile(this.selectedCoord.col, this.selectedCoord.row) ?? null;
  }

  public preload(): void {
    this.load.image('blueprint_paper', 'assets/backgrounds/blueprint_paper.png');
    this.load.image('cottage_loom', 'assets/sprites/cottage_loom.png');
    this.load.image('waterwheel_mill', 'assets/sprites/waterwheel_mill.png');
    this.load.image('steam_mill', 'assets/sprites/steam_mill.png');
    this.load.image('tenement', 'assets/sprites/tenement.png');
    this.load.image('sanitation_park', 'assets/sprites/sanitation_park.png');
    this.load.image('canal_tile', 'assets/sprites/canal_tile.png');
    this.load.image('railway_tile', 'assets/sprites/railway_tile.png');
  }

  public create(): void {
    this.buildingSprites.clear();
    this.badgeTexts.clear();
    this.labelObjects = [];
    this.puffs = [];
    this.citizens = [];
    this.transportVehicles = [];

    // Seamless blueprint drafting paper background
    this.bgTile = this.add.tileSprite(0, 0, this.scale.width, this.scale.height, 'blueprint_paper');
    this.bgTile.setOrigin(0, 0).setDepth(0);

    this.boardGraphics = this.add.graphics().setDepth(2);
    this.riverAnimGraphics = this.add.graphics().setDepth(3);
    this.hoverGraphics = this.add.graphics().setDepth(25);

    this.smogOverlay = this.add
      .rectangle(0, 0, this.scale.width, this.scale.height, 0x1a1510, 0)
      .setOrigin(0, 0)
      .setDepth(28);

    // Coordinate labels along top (A-J) and left (1-7)
    const cols = 'ABCDEFGHIJ';
    for (let c = 0; c < GRID_COLS; c++) {
      const txt = this.add
        .text(0, 0, cols[c], {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '11px',
          color: '#c89b54',
        })
        .setOrigin(0.5)
        .setDepth(5);
      this.labelObjects.push(txt);
    }
    for (let r = 0; r < GRID_ROWS; r++) {
      const txt = this.add
        .text(0, 0, String(r + 1), {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '11px',
          color: r === RIVER_ROW ? '#66c7f4' : '#c89b54',
        })
        .setOrigin(0.5)
        .setDepth(5);
      this.labelObjects.push(txt);
    }

    this.layoutBoard();
    this.rebuildAllSprites();
    this.rebuildVehicles();
    this.syncCitizens();

    // Pointer interactions
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const coord = this.screenToGrid(pointer.x, pointer.y);
      this.hoverCoord = coord;
      this.drawHoverAndSelection();
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (!this.sim) return;
      const snap = this.sim.getSnapshot();
      if (snap.screen !== 'playing') return;
      const coord = this.screenToGrid(pointer.x, pointer.y);
      if (!coord) return;
      this.handleTileTap(coord.col, coord.row);
    });

    // Listen to simulation updates
    if (this.sim) {
      this.sim.on('tileChanged', this.onTileChanged, this);
      this.sim.on('tickComplete', this.onTickComplete, this);
      this.sim.on('stateChanged', this.onStateChanged, this);
    }

    this.resizeHandler = () => {
      this.layoutBoard();
      this.positionAllSprites();
      this.drawHoverAndSelection();
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      if (this.sim) {
        this.sim.off('tileChanged', this.onTileChanged, this);
        this.sim.off('tickComplete', this.onTickComplete, this);
        this.sim.off('stateChanged', this.onStateChanged, this);
      }
    });
  }

  private onTileChanged(tile: TileData, action: 'build' | 'upgrade' | 'demolish'): void {
    this.syncSingleTileSprite(tile);
    this.rebuildVehicles();
    this.spawnBuildRing(tile.col, tile.row, action === 'upgrade' ? 0x66c7f4 : 0xe5c07b);
    if (this.selectedCoord && this.selectedCoord.col === tile.col && this.selectedCoord.row === tile.row) {
      this.onTileSelectCb?.(tile);
    }
  }

  private onTickComplete(snap: TownSnapshot): void {
    this.syncCitizens();
    this.updateCrisisBadges(snap);
    // Spawn subtle floating income number over a random active mill
    if (snap.netIncome !== 0) {
      const mills = snap.tiles.filter(
        (t) => t.building === 'cottage' || t.building === 'waterwheel' || t.building === 'steam'
      );
      if (mills.length > 0) {
        const pick = mills[snap.tick % mills.length];
        const pos = this.gridToCenter(pick.col, pick.row);
        const sign = snap.netIncome > 0 ? '+' : '';
        const color = snap.netIncome > 0 ? '#8ef0a8' : '#f28b82';
        this.spawnFloatingText(pos.x, pos.y - this.tileSize * 0.35, `${sign}£${snap.netIncome}`, color);
      }
    }
  }

  private onStateChanged(snap: TownSnapshot): void {
    if (snap.tick === 0) {
      this.rebuildAllSprites();
      this.rebuildVehicles();
    }
    this.drawBoard();
    this.updateCrisisBadges(snap);
    this.syncCitizens();
  }

  private handleTileTap(col: number, row: number): void {
    const tile = this.sim.getTile(col, row);
    if (!tile) return;

    this.selectedCoord = { col, row };

    if (this.selectedTool === 'inspect') {
      this.onTileSelectCb?.(tile);
      this.drawHoverAndSelection();
      return;
    }

    if (this.selectedTool === 'demolish') {
      if (tile.building !== 'empty') {
        this.sim.demolishTile(col, row);
      }
      this.onTileSelectCb?.(this.sim.getTile(col, row) ?? null);
      this.drawHoverAndSelection();
      return;
    }

    // Placement tool selected
    const placeType: BuildingType = this.selectedTool;
    if (tile.building === 'empty') {
      const res = this.sim.placeBuilding(col, row, placeType);
      if (!res.ok && res.reason) {
        const pos = this.gridToCenter(col, row);
        this.spawnFloatingText(pos.x, pos.y - 10, res.reason, '#ffb4a9');
      }
    } else {
      // Clicking an occupied tile inspects it even with a build tool active
      this.onTileSelectCb?.(tile);
    }
    this.drawHoverAndSelection();
  }

  public layoutBoard(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    this.bgTile.setSize(w, h);
    this.smogOverlay.setSize(w, h);

    // Reserve clean vertical room for top HUD and bottom dock
    const compactH = h < 460;
    const topReserve = compactH ? 52 : w < 900 ? 74 : 88;
    const bottomReserve = compactH ? 58 : w < 900 ? 76 : 94;
    const sideReserve = compactH ? 24 : 34;

    const availW = Math.max(240, w - sideReserve * 2);
    const availH = Math.max(180, h - topReserve - bottomReserve);

    this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
    const boardW = this.tileSize * GRID_COLS;
    const boardH = this.tileSize * GRID_ROWS;

    this.boardOriginX = Math.floor((w - boardW) / 2);
    this.boardOriginY = Math.floor(topReserve + (availH - boardH) / 2);

    // Position coordinate labels
    for (let c = 0; c < GRID_COLS; c++) {
      const lbl = this.labelObjects[c];
      if (lbl) lbl.setPosition(this.boardOriginX + (c + 0.5) * this.tileSize, this.boardOriginY - 12);
    }
    for (let r = 0; r < GRID_ROWS; r++) {
      const lbl = this.labelObjects[GRID_COLS + r];
      if (lbl) lbl.setPosition(this.boardOriginX - 14, this.boardOriginY + (r + 0.5) * this.tileSize);
    }

    this.drawBoard();
  }

  private drawBoard(): void {
    const g = this.boardGraphics;
    g.clear();

    const boardW = this.tileSize * GRID_COLS;
    const boardH = this.tileSize * GRID_ROWS;
    const x0 = this.boardOriginX;
    const y0 = this.boardOriginY;

    // Drafting plate drop shadow & brass frame
    g.fillStyle(0x07111f, 0.55);
    g.fillRoundedRect(x0 - 8, y0 - 8, boardW + 16, boardH + 16, 6);

    // River Irwell Corridor across RIVER_ROW
    const riverY = y0 + RIVER_ROW * this.tileSize;
    g.fillStyle(0x16425b, 0.88);
    g.fillRect(x0, riverY, boardW, this.tileSize);

    // Subtle stone embankments above and below the river
    g.lineStyle(2, 0x8eaec4, 0.45);
    g.lineBetween(x0, riverY + 2, x0 + boardW, riverY + 2);
    g.lineBetween(x0, riverY + this.tileSize - 2, x0 + boardW, riverY + this.tileSize - 2);

    // Paved Brick Walkways visual upgrade if enacted or clean air surge
    const paved = this.sim?.hasReform('paved_walkways') || (this.sim?.getSnapshot().crises.cleanAirSurgeTicks ?? 0) > 0;
    if (paved) {
      g.lineStyle(3, 0xb86248, 0.45);
      for (let r = 1; r < GRID_ROWS; r++) {
        if (r === RIVER_ROW || r === RIVER_ROW + 1) continue;
        g.lineBetween(x0, y0 + r * this.tileSize, x0 + boardW, y0 + r * this.tileSize);
      }
    }

    // Crisp blueprint grid lines
    g.lineStyle(1, 0x7cb8d9, 0.28);
    for (let c = 0; c <= GRID_COLS; c++) {
      g.lineBetween(x0 + c * this.tileSize, y0, x0 + c * this.tileSize, y0 + boardH);
    }
    for (let r = 0; r <= GRID_ROWS; r++) {
      g.lineBetween(x0, y0 + r * this.tileSize, x0 + boardW, y0 + r * this.tileSize);
    }

    // Brass corner brackets & outer border
    g.lineStyle(2, 0xc89b54, 0.9);
    g.strokeRect(x0, y0, boardW, boardH);
    const bLen = 14;
    g.lineStyle(3, 0xe5c07b, 1);
    // Top-left
    g.lineBetween(x0 - 4, y0 - 4, x0 + bLen, y0 - 4);
    g.lineBetween(x0 - 4, y0 - 4, x0 - 4, y0 + bLen);
    // Top-right
    g.lineBetween(x0 + boardW + 4, y0 - 4, x0 + boardW - bLen, y0 - 4);
    g.lineBetween(x0 + boardW + 4, y0 - 4, x0 + boardW + 4, y0 + bLen);
    // Bottom-left
    g.lineBetween(x0 - 4, y0 + boardH + 4, x0 + bLen, y0 + boardH + 4);
    g.lineBetween(x0 - 4, y0 + boardH + 4, x0 - 4, y0 + boardH - bLen);
    // Bottom-right
    g.lineBetween(x0 + boardW + 4, y0 + boardH + 4, x0 + boardW - bLen, y0 + boardH + 4);
    g.lineBetween(x0 + boardW + 4, y0 + boardH + 4, x0 + boardW + 4, y0 + boardH - bLen);
  }

  private drawHoverAndSelection(): void {
    const g = this.hoverGraphics;
    g.clear();

    if (this.hoverCoord && this.sim?.getSnapshot().screen === 'playing') {
      const { col, row } = this.hoverCoord;
      const rx = this.boardOriginX + col * this.tileSize;
      const ry = this.boardOriginY + row * this.tileSize;
      let strokeColor = 0xe5c07b;
      if (this.selectedTool !== 'inspect' && this.selectedTool !== 'demolish') {
        const ok = this.sim.canPlace(col, row, this.selectedTool).ok;
        strokeColor = ok ? 0x5dc283 : 0xe2554c;
      } else if (this.selectedTool === 'demolish') {
        strokeColor = 0xe2554c;
      }
      g.fillStyle(strokeColor, 0.16);
      g.fillRect(rx + 1, ry + 1, this.tileSize - 2, this.tileSize - 2);
      g.lineStyle(2, strokeColor, 0.85);
      g.strokeRect(rx + 1, ry + 1, this.tileSize - 2, this.tileSize - 2);
    }

    if (this.selectedCoord) {
      const { col, row } = this.selectedCoord;
      const rx = this.boardOriginX + col * this.tileSize;
      const ry = this.boardOriginY + row * this.tileSize;
      g.lineStyle(2.5, 0xf6ddb0, 1);
      g.strokeRect(rx + 2, ry + 2, this.tileSize - 4, this.tileSize - 4);
    }
  }

  private rebuildAllSprites(): void {
    for (const sp of this.buildingSprites.values()) sp.destroy();
    this.buildingSprites.clear();
    if (!this.sim) return;
    for (const tile of this.sim.getSnapshot().tiles) {
      this.syncSingleTileSprite(tile);
    }
  }

  private syncSingleTileSprite(tile: TileData): void {
    const key = `${tile.col},${tile.row}`;
    const existing = this.buildingSprites.get(key);
    if (existing) {
      existing.destroy();
      this.buildingSprites.delete(key);
    }

    if (tile.building === 'empty') return;
    const cfg = BUILDINGS[tile.building];
    if (!cfg.spriteKey) return;

    const pos = this.gridToCenter(tile.col, tile.row);
    const img = this.add.image(pos.x, pos.y, cfg.spriteKey).setDepth(10);
    this.scaleSpriteToTile(img, tile.building);
    this.buildingSprites.set(key, img);
  }

  private positionAllSprites(): void {
    if (!this.sim) return;
    for (const tile of this.sim.getSnapshot().tiles) {
      const key = `${tile.col},${tile.row}`;
      const img = this.buildingSprites.get(key);
      if (!img) continue;
      const pos = this.gridToCenter(tile.col, tile.row);
      img.setPosition(pos.x, pos.y);
      this.scaleSpriteToTile(img, tile.building);
    }
  }

  private scaleSpriteToTile(img: Phaser.GameObjects.Image, type: BuildingType): void {
    const padFactor = type === 'canal' || type === 'railway' ? 1.02 : 0.92;
    const target = this.tileSize * padFactor;
    const maxDim = Math.max(img.width, img.height);
    const scale = target / maxDim;
    img.setScale(scale);
  }

  private rebuildVehicles(): void {
    for (const v of this.transportVehicles) v.gfx.destroy();
    this.transportVehicles = [];
    if (!this.sim) return;

    const tiles = this.sim.getSnapshot().tiles;
    const hasRail = tiles.some((t) => t.building === 'railway');
    const hasCanal = tiles.some((t) => t.building === 'canal');

    if (hasCanal) {
      const barge = this.add.container(0, 0).setDepth(14);
      const hull = this.add.rectangle(0, 0, 22, 8, 0x6b3e26).setStrokeStyle(1, 0xd9b37c);
      const cargo = this.add.rectangle(-2, 0, 10, 5, 0xe8dcc2);
      barge.add([hull, cargo]);
      this.transportVehicles.push({ gfx: barge, isTrain: false, xNorm: 0.2, speed: 0.055 });
    }

    if (hasRail) {
      const train = this.add.container(0, 0).setDepth(15);
      const loco = this.add.rectangle(8, 0, 16, 8, 0x222a33).setStrokeStyle(1, 0xe5c07b);
      const boiler = this.add.circle(13, 0, 2.5, 0xc04d3a);
      const car1 = this.add.rectangle(-8, 0, 13, 7, 0x8f392a).setStrokeStyle(1, 0xd4a96a);
      const car2 = this.add.rectangle(-23, 0, 13, 7, 0x3b536b).setStrokeStyle(1, 0xd4a96a);
      train.add([car2, car1, loco, boiler]);
      this.transportVehicles.push({ gfx: train, isTrain: true, xNorm: 0.1, speed: 0.14 });
    }
  }

  private syncCitizens(): void {
    if (!this.sim) return;
    const snap = this.sim.getSnapshot();
    const paved = this.sim.hasReform('paved_walkways');
    const surge = snap.crises.cleanAirSurgeTicks > 0;
    const desiredCount =
      snap.publicHealth < 45
        ? 0
        : Math.min(18, Math.floor((paved ? 8 : 3) + (surge ? 6 : 0) + snap.publicHealth / 25));

    while (this.citizens.length < desiredCount) {
      const container = this.add.container(0, 0).setDepth(16);
      const coatColors = [0x3b6ea5, 0xc05c48, 0x4f8a6e, 0xd9a84e, 0x8a6494];
      const coat = this.add.circle(0, 0, 3.2, coatColors[this.citizens.length % coatColors.length]);
      const hat = this.add.circle(0, -1, 1.8, 0xf2e6d0);
      container.add([coat, hat]);

      const rx = this.boardOriginX + Math.random() * (GRID_COLS * this.tileSize);
      const ry = this.boardOriginY + (Math.random() < 0.5 ? 2 : 5) * this.tileSize;
      container.setPosition(rx, ry);
      this.citizens.push({
        gfx: container,
        x: rx,
        y: ry,
        vx: (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 10),
        vy: 0,
        turnTimer: 2 + Math.random() * 3,
      });
    }

    while (this.citizens.length > desiredCount) {
      const c = this.citizens.pop();
      c?.gfx.destroy();
    }
  }

  private updateCrisisBadges(snap: TownSnapshot): void {
    for (const txt of this.badgeTexts.values()) txt.destroy();
    this.badgeTexts.clear();

    for (const t of snap.tiles) {
      const isMill = t.building === 'cottage' || t.building === 'waterwheel' || t.building === 'steam';
      if (snap.crises.generalStrike && isMill) {
        const pos = this.gridToCenter(t.col, t.row);
        const badge = this.add
          .text(pos.x, pos.y - this.tileSize * 0.28, 'STRIKE', {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '10px',
            color: '#fff0ee',
            backgroundColor: '#a62620',
            padding: { x: 4, y: 2 },
          })
          .setOrigin(0.5)
          .setDepth(22);
        this.badgeTexts.set(`${t.col},${t.row}`, badge);
      } else if (snap.crises.tenementDisease && t.building === 'tenement') {
        const pos = this.gridToCenter(t.col, t.row);
        const badge = this.add
          .text(pos.x, pos.y - this.tileSize * 0.25, 'ILLNESS', {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '10px',
            color: '#eaffdc',
            backgroundColor: '#3a6627',
            padding: { x: 4, y: 2 },
          })
          .setOrigin(0.5)
          .setDepth(22);
        this.badgeTexts.set(`${t.col},${t.row}`, badge);
      }
    }
  }

  private spawnBuildRing(col: number, row: number, color: number): void {
    const pos = this.gridToCenter(col, row);
    const ring = this.add.circle(pos.x, pos.y, this.tileSize * 0.25, color, 0.2).setStrokeStyle(2.5, color).setDepth(24);
    this.tweens.add({
      targets: ring,
      scale: 2.0,
      alpha: 0,
      duration: 380,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '12px',
        color,
        stroke: '#09111c',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(26);
    this.tweens.add({
      targets: t,
      y: y - 24,
      alpha: 0,
      duration: 950,
      ease: 'Cubic.easeOut',
      onComplete: () => t.destroy(),
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    if (!this.sim) return;

    this.sim.step(dt);
    const snap = this.sim.getSnapshot();

    // Animate River water shimmer
    this.waterPhase += dt * 22;
    this.riverAnimGraphics.clear();
    const riverY = this.boardOriginY + RIVER_ROW * this.tileSize;
    const boardW = GRID_COLS * this.tileSize;
    this.riverAnimGraphics.lineStyle(1.5, 0x8be0ff, 0.24);
    for (let i = 0; i < 12; i++) {
      const lx = this.boardOriginX + (((i * 92 + this.waterPhase) % (boardW - 24)) + 4);
      const ly = riverY + 12 + (i % 3) * ((this.tileSize - 24) / 2);
      this.riverAnimGraphics.lineBetween(lx, ly, lx + 18, ly);
    }

    // Dynamic Smog Darkness overlay
    const smogAlpha = snap.crises.smogBlackout
      ? 0.44
      : Math.max(0, (70 - snap.airQuality) / 70) * 0.28;
    this.smogOverlay.setAlpha(smogAlpha);

    // Spawn rising soot or clean blue steam plumes
    this.smokeSpawnTimer += dt;
    if (this.smokeSpawnTimer >= 0.22) {
      this.smokeSpawnTimer = 0;
      const isCleanSteam = snap.crises.cleanAirSurgeTicks > 0 || this.sim.hasReform('smoke_abatement');
      for (const tile of snap.tiles) {
        if (tile.building === 'steam' && !snap.crises.generalStrike) {
          const pos = this.gridToCenter(tile.col, tile.row);
          this.spawnPuff(
            pos.x + this.tileSize * 0.18,
            pos.y - this.tileSize * 0.22,
            isCleanSteam ? 0x8fdcff : 0x26262a,
            isCleanSteam ? 0.62 : 0.72,
            5,
            15
          );
        } else if (tile.building === 'waterwheel' && !snap.crises.generalStrike && Math.random() < 0.35) {
          const pos = this.gridToCenter(tile.col, tile.row);
          this.spawnPuff(pos.x, pos.y - this.tileSize * 0.15, 0x9bdcf5, 0.45, 3, 9);
        } else if (tile.building === 'cottage' && !snap.crises.generalStrike && Math.random() < 0.22) {
          const pos = this.gridToCenter(tile.col, tile.row);
          this.spawnPuff(pos.x, pos.y - this.tileSize * 0.18, 0xcfd6de, 0.35, 3, 8);
        }
      }
    }

    // Update smoke/steam puffs
    for (let i = this.puffs.length - 1; i >= 0; i--) {
      const p = this.puffs[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.gfx.destroy();
        this.puffs.splice(i, 1);
        continue;
      }
      const u = p.life / p.maxLife;
      p.gfx.x += p.vx * dt;
      p.gfx.y += p.vy * dt;
      p.gfx.setRadius(p.startRadius + (p.endRadius - p.startRadius) * u);
      p.gfx.setAlpha((1 - u) * 0.65);
    }

    // Animate Canal Barges & Steam Locomotives
    const stalled = snap.crises.smogBlackout;
    for (const v of this.transportVehicles) {
      if (!stalled) {
        v.xNorm = (v.xNorm + v.speed * dt) % 1;
      }
      const vx = this.boardOriginX + v.xNorm * boardW;
      const vy = riverY + this.tileSize * (v.isTrain ? 0.34 : 0.62);
      v.gfx.setPosition(vx, vy);
      if (v.isTrain && !stalled && Math.random() < 0.22) {
        this.spawnPuff(vx + 10, vy - 4, 0xd8f1ff, 0.5, 2.5, 7);
      }
    }

    // Animate Strolling Victorian Citizens
    const minX = this.boardOriginX + 8;
    const maxX = this.boardOriginX + boardW - 8;
    for (const c of this.citizens) {
      c.x += c.vx * dt;
      if (c.x < minX) {
        c.x = minX;
        c.vx = Math.abs(c.vx);
      } else if (c.x > maxX) {
        c.x = maxX;
        c.vx = -Math.abs(c.vx);
      }
      c.gfx.setPosition(c.x, c.y + Math.sin(this.waterPhase * 0.25 + c.x * 0.1) * 1.2);
    }
  }

  private spawnPuff(
    x: number,
    y: number,
    color: number,
    alpha: number,
    startR: number,
    endR: number
  ): void {
    if (this.puffs.length > 90) return;
    const gfx = this.add.circle(x, y, startR, color, alpha).setDepth(19);
    this.puffs.push({
      gfx,
      vx: 10 + Math.random() * 12,
      vy: -(16 + Math.random() * 14),
      life: 0,
      maxLife: 1.4 + Math.random() * 0.6,
      startRadius: startR,
      endRadius: endR,
    });
  }

  private gridToCenter(col: number, row: number): { x: number; y: number } {
    return {
      x: this.boardOriginX + (col + 0.5) * this.tileSize,
      y: this.boardOriginY + (row + 0.5) * this.tileSize,
    };
  }

  private screenToGrid(x: number, y: number): { col: number; row: number } | null {
    const col = Math.floor((x - this.boardOriginX) / this.tileSize);
    const row = Math.floor((y - this.boardOriginY) / this.tileSize);
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
    return { col, row };
  }
}
