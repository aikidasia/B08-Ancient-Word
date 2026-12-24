import Phaser from 'phaser';
import { playSfx, unlockAndStartBgm, toggleAudioMute, isAudioMuted } from '../audio';
import { ManorHud } from '../hud';
import {
  CROP_SPECS,
  advanceSeason,
  allocateWinterRations,
  assignFieldCrop,
  continueEndlessMode,
  createInitialState,
  hostHarvestBanquet,
  isFieldExhausted,
  repairWatermill,
  setLaborDays,
  setMillFee,
} from '../sim';
import type { CropType, FieldState, InteractableId, LaborTier, ManorState, MillFeeTier, Season, WinterRationChoice } from '../types';

interface AnimMeta {
  origin: [number, number];
  cycleSeconds: number;
  strideHeights: number;
}

interface LandmarkConfig {
  id: InteractableId;
  label: string;
  x: number;
  y: number;
  interactX: number;
  interactY: number;
  radius: number;
}

interface SerfAgent {
  sprite: Phaser.GameObjects.Sprite;
  homeX: number;
  homeY: number;
  targetX: number;
  targetY: number;
  waitTimer: number;
  fleeing: boolean;
  speed: number;
}

interface WeatherMote {
  gfx: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  swayPhase: number;
}

const WORLD_W = 1600;
const WORLD_H = 1040;
const BAILIFF_SPEED = 205;
const BAILIFF_HEIGHT = 86;
const SERF_HEIGHT = 78;

const SEASON_GROUND_TINT: Record<Season, number> = {
  spring: 0xf4fce8,
  summer: 0xfff3cc,
  autumn: 0xf2c997,
  winter: 0xdbeaf7,
};

const SEASON_TREE_TINT: Record<Season, number> = {
  spring: 0xe6f8d4,
  summer: 0xffffff,
  autumn: 0xf09b54,
  winter: 0xc2d8eb,
};

const LANDMARKS: LandmarkConfig[] = [
  { id: 'manor_hall', label: 'Manor Hall & Granary', x: 790, y: 235, interactX: 790, interactY: 365, radius: 135 },
  { id: 'watermill', label: 'Stone Watermill', x: 1295, y: 465, interactX: 1175, interactY: 525, radius: 125 },
  { id: 'cottages', label: 'Peasant Cottages', x: 285, y: 470, interactX: 395, interactY: 530, radius: 125 },
  { id: 'field_north', label: 'North Field', x: 425, y: 245, interactX: 545, interactY: 335, radius: 130 },
  { id: 'field_west', label: 'West Field', x: 430, y: 760, interactX: 550, interactY: 695, radius: 130 },
  { id: 'field_south', label: 'South Field', x: 960, y: 765, interactX: 935, interactY: 660, radius: 130 },
];

export class ManorScene extends Phaser.Scene {
  private manorState!: ManorState;
  private hud!: ManorHud;

  private meadowTile!: Phaser.GameObjects.TileSprite;
  private seasonOverlay!: Phaser.GameObjects.Rectangle;
  private streamGraphics!: Phaser.GameObjects.Graphics;
  private streamPhase = 0;

  private bailiff!: Phaser.GameObjects.Sprite;
  private bailiffShadow!: Phaser.GameObjects.Ellipse;
  private bailiffFacing: 'down' | 'up' | 'right' | 'left' = 'down';
  private bailiffCurrentAnim = '';
  private tallyTimer = 0;
  private stepSfxTimer = 0;

  private walkTarget: { x: number; y: number; pendingInteract?: InteractableId } | null = null;
  private targetRing!: Phaser.GameObjects.Arc;

  private animMeta: Record<string, AnimMeta> = {};
  private fieldPatchSprites: Record<FieldState['id'], Phaser.GameObjects.Sprite[]> = {
    field_north: [],
    field_west: [],
    field_south: [],
  };
  private fieldSignTexts: Record<FieldState['id'], Phaser.GameObjects.Text> = {} as Record<FieldState['id'], Phaser.GameObjects.Text>;
  private fieldBars: Record<FieldState['id'], Phaser.GameObjects.Graphics> = {} as Record<FieldState['id'], Phaser.GameObjects.Graphics>;
  private oakTrees: Phaser.GameObjects.Image[] = [];
  private serfs: SerfAgent[] = [];
  private weatherMotes: WeatherMote[] = [];

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
    E: Phaser.Input.Keyboard.Key;
    SPACE: Phaser.Input.Keyboard.Key;
    L: Phaser.Input.Keyboard.Key;
    M: Phaser.Input.Keyboard.Key;
    ESC: Phaser.Input.Keyboard.Key;
  };

  private paused = false;
  private lastGamepadInteract = false;
  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'ManorScene' });
  }

  public init(): void {
    this.manorState = createInitialState();
    this.walkTarget = null;
    this.tallyTimer = 0;
    this.stepSfxTimer = 0;
    this.bailiffFacing = 'down';
    this.bailiffCurrentAnim = '';
    this.paused = false;
    this.serfs = [];
    this.oakTrees = [];
    this.weatherMotes = [];
    this.fieldPatchSprites = { field_north: [], field_west: [], field_south: [] };
  }

  public preload(): void {
    // Load animation packs before any setPath
    const packs = [
      'bailiff_idle',
      'bailiff_walk_side',
      'bailiff_walk_down',
      'bailiff_walk_up',
      'bailiff_tally',
      'serf_idle',
      'serf_walk_side',
    ];
    for (const p of packs) {
      this.load.pack(`${p}_pack`, `assets/${p}/pack.json`);
    }

    this.load.image('meadow_tile', 'assets/backgrounds/meadow_tile.png');
    this.load.image('manor_hall', 'assets/sprites/manor_hall.png');
    this.load.image('watermill', 'assets/sprites/watermill.png');
    this.load.image('cottage', 'assets/sprites/cottage.png');
    this.load.image('oak_tree', 'assets/sprites/oak_tree.png');
    this.load.spritesheet('crops_sheet', 'assets/sprites/crops_sheet_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  public create(): void {
    this.readAnimMetadata();
    this.buildWorldGround();
    this.buildStreamAndBridge();
    this.buildFields();
    this.buildBuildingsAndTrees();
    this.buildBailiff();
    this.buildSerfs();
    this.buildWeatherMotes();
    this.setupCameraAndInput();
    this.setupHud();
    this.applySeasonVisuals();
    this.registerWindowHandle();

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
      this.hud?.destroy();
    });
  }

  private readAnimMetadata(): void {
    const names = [
      'bailiff_idle',
      'bailiff_walk_side',
      'bailiff_walk_down',
      'bailiff_walk_up',
      'bailiff_tally',
      'serf_idle',
      'serf_walk_side',
    ];
    for (const name of names) {
      const json = this.cache.json.get(`${name}__anims`) as
        | { origin?: [number, number]; cycleSeconds?: number; strideHeights?: number }
        | undefined;
      this.animMeta[name] = {
        origin: json?.origin ?? [0.5, 0.96],
        cycleSeconds: json?.cycleSeconds ?? 0.85,
        strideHeights: json?.strideHeights ?? 0.9,
      };
    }
  }

  private buildWorldGround(): void {
    // Seamless meadow tile using hardware repeat
    const tex = this.textures.get('meadow_tile');
    tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
    this.meadowTile = this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 'meadow_tile').setDepth(0);

    // Stone cobblestone lanes connecting Manor Hall, Fields, Cottages, Watermill, and South Charter Road
    const lanes = this.add.graphics().setDepth(2);

    const drawStoneRoad = (points: [number, number][], width: number) => {
      // Outer earthy shoulder
      lanes.lineStyle(width + 14, 0x8b6f47, 0.72);
      lanes.beginPath();
      lanes.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) lanes.lineTo(points[i][0], points[i][1]);
      lanes.strokePath();

      // Main warm cobblestone bed
      lanes.lineStyle(width, 0xcab896, 0.92);
      lanes.beginPath();
      lanes.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) lanes.lineTo(points[i][0], points[i][1]);
      lanes.strokePath();

      // Subtle inner highlight stones
      lanes.lineStyle(Math.max(6, width - 16), 0xded0b2, 0.55);
      lanes.beginPath();
      lanes.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) lanes.lineTo(points[i][0], points[i][1]);
      lanes.strokePath();
    };

    // Central spine: Manor Hall -> Crossroads -> South Road (to Charter Towns)
    drawStoneRoad([[790, 340], [790, 520], [740, 620], [740, 1030]], 44);
    // West lane: Crossroads -> Cottages & North/West Fields
    drawStoneRoad([[790, 520], [560, 520], [390, 520]], 38);
    drawStoneRoad([[560, 520], [545, 340]], 32);
    drawStoneRoad([[560, 520], [555, 690]], 32);
    // East lane: Crossroads -> Bridge -> Watermill & South Field
    drawStoneRoad([[790, 520], [1195, 520]], 38);
    drawStoneRoad([[740, 620], [935, 650]], 32);

    // Scatter stone cobble pebbles along main crossroads
    lanes.fillStyle(0x9a886b, 0.45);
    for (let i = 0; i < 65; i++) {
      const px = 410 + ((i * 173) % 780);
      const py = 504 + ((i * 47) % 32);
      lanes.fillCircle(px, py, 2.5 + (i % 3));
    }

    // Charter Town signpost at the south exit
    this.add
      .text(740, 995, '↓ South Road to Charter Towns', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#fdf5e1',
        backgroundColor: '#4b331d',
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5)
      .setDepth(5);
  }

  private buildStreamAndBridge(): void {
    this.streamGraphics = this.add.graphics().setDepth(3);
    this.drawStream(0);

    // Stone arch footbridge over the stream on the east lane (x ~ 1150, y ~ 520)
    const bridge = this.add.graphics().setDepth(4);
    bridge.fillStyle(0x7d6b54, 1);
    bridge.fillRoundedRect(1085, 488, 120, 64, 8);
    bridge.fillStyle(0xc9b898, 1);
    bridge.fillRoundedRect(1092, 496, 106, 48, 5);
    bridge.lineStyle(3, 0x4f3e2b, 0.9);
    bridge.strokeRoundedRect(1085, 488, 120, 64, 8);
    // Bridge parapet notches
    bridge.fillStyle(0x8e7c64, 1);
    bridge.fillRect(1090, 486, 110, 7);
    bridge.fillRect(1090, 547, 110, 7);
  }

  private drawStream(phase: number): void {
    const g = this.streamGraphics;
    g.clear();

    const isWinter = this.manorState.season === 'winter';
    const bankColor = isWinter ? 0x9aaec0 : 0x79684a;
    const waterColor = isWinter ? 0x9dc7e3 : 0x4e8fb8;
    const rippleColor = isWinter ? 0xeaf6ff : 0xa5d8f0;

    // Gentle winding eastern millstream passing under the left waterwheel of the watermill (x ~ 1145)
    const pts: [number, number][] = [
      [1175, -20],
      [1140, 210],
      [1155, 465],
      [1145, 720],
      [1190, 1060],
    ];

    g.lineStyle(86, bankColor, 0.85);
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.strokePath();

    g.lineStyle(66, waterColor, 0.95);
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.strokePath();

    // Animated water ripples
    g.lineStyle(2.5, rippleColor, isWinter ? 0.45 : 0.65);
    for (let i = 0; i < 16; i++) {
      const y = ((i * 70 + phase * 38) % (WORLD_H + 60)) - 30;
      const x = 1148 + Math.sin(y * 0.012) * 14 + ((i % 3) - 1) * 12;
      g.beginPath();
      g.moveTo(x - 6, y);
      g.lineTo(x + 6, y + 10);
      g.strokePath();
    }
  }

  private buildFields(): void {
    const fieldCoords: { id: FieldState['id']; cx: number; cy: number; title: string }[] = [
      { id: 'field_north', cx: 385, cy: 235, title: 'North Field' },
      { id: 'field_west', cx: 390, cy: 775, title: 'West Field' },
      { id: 'field_south', cx: 955, cy: 785, title: 'South Field' },
    ];

    for (const fc of fieldCoords) {
      // Wooden fence / earth border backing
      const border = this.add.graphics().setDepth(4);
      border.fillStyle(0x6b4e2e, 0.45);
      border.fillRoundedRect(fc.cx - 178, fc.cy - 102, 356, 204, 14);
      border.lineStyle(3, 0x5c3e20, 0.85);
      border.strokeRoundedRect(fc.cx - 178, fc.cy - 102, 356, 204, 14);

      // 3x2 grid of strip-farmed crop sprites (from crops_sheet 4x1)
      const patches: Phaser.GameObjects.Sprite[] = [];
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 3; col++) {
          const px = fc.cx - 106 + col * 106;
          const py = fc.cy - 44 + row * 88;
          const sp = this.add.sprite(px, py, 'crops_sheet', 0).setScale(0.45).setDepth(5 + row * 0.1);
          patches.push(sp);
        }
      }
      this.fieldPatchSprites[fc.id] = patches;

      // Interactive hit zone for clicking the field
      const hitZone = this.add
        .zone(fc.cx, fc.cy, 350, 200)
        .setInteractive({ useHandCursor: true })
        .setDepth(15);
      hitZone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        pointer.event.stopPropagation();
        this.walkAndInspect(fc.id);
      });

      // Parchment signpost badge above field
      const signBg = this.add.graphics().setDepth(16);
      signBg.fillStyle(0xf5ead2, 0.94);
      signBg.fillRoundedRect(fc.cx - 98, fc.cy - 134, 196, 42, 7);
      signBg.lineStyle(2, 0x7b5629, 1);
      signBg.strokeRoundedRect(fc.cx - 98, fc.cy - 134, 196, 42, 7);

      const signText = this.add
        .text(fc.cx, fc.cy - 122, fc.title, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13.5px',
          fontStyle: 'bold',
          color: '#2b1d12',
        })
        .setOrigin(0.5, 0)
        .setDepth(17);
      this.fieldSignTexts[fc.id] = signText;

      const bar = this.add.graphics().setDepth(17);
      this.fieldBars[fc.id] = bar;
    }

    this.refreshFieldVisuals();
  }

  private buildBuildingsAndTrees(): void {
    // Manor Hall & Granary (center-north)
    const hall = this.add.image(790, 225, 'manor_hall').setScale(0.54).setDepth(10).setInteractive({ useHandCursor: true });
    hall.on('pointerdown', (p: Phaser.Input.Pointer) => {
      p.event.stopPropagation();
      this.walkAndInspect('manor_hall');
    });
    this.addLandmarkBadge(790, 95, 'Manor Hall & Granary');

    // Stone Watermill (east, wheel overhanging the millstream)
    const mill = this.add.image(1285, 445, 'watermill').setScale(0.52).setDepth(11).setInteractive({ useHandCursor: true });
    mill.on('pointerdown', (p: Phaser.Input.Pointer) => {
      p.event.stopPropagation();
      this.walkAndInspect('watermill');
    });
    this.addLandmarkBadge(1285, 322, 'Stone Watermill');

    // Peasant Cottages (west village cluster: 2 cozy cottages)
    const c1 = this.add.image(250, 445, 'cottage').setScale(0.46).setDepth(10).setInteractive({ useHandCursor: true });
    const c2 = this.add.image(350, 520, 'cottage').setScale(0.42).setFlipX(true).setDepth(11).setInteractive({ useHandCursor: true });
    const onCottageClick = (p: Phaser.Input.Pointer) => {
      p.event.stopPropagation();
      this.walkAndInspect('cottages');
    };
    c1.on('pointerdown', onCottageClick);
    c2.on('pointerdown', onCottageClick);
    this.addLandmarkBadge(250, 366, 'Peasant Cottages');

    // Decorative Oak Trees framing the manor perimeter
    const treeCoords: [number, number, number][] = [
      [115, 130, 0.44],
      [635, 110, 0.38],
      [1015, 125, 0.43],
      [1425, 155, 0.45],
      [100, 560, 0.42],
      [125, 920, 0.46],
      [1435, 765, 0.44],
      [1355, 925, 0.40],
      [620, 945, 0.36],
    ];
    for (const [tx, ty, sc] of treeCoords) {
      const tree = this.add.image(tx, ty, 'oak_tree').setScale(sc).setDepth(9 + ty * 0.004);
      this.oakTrees.push(tree);
    }

    // Subtle full-world seasonal tint overlay
    this.seasonOverlay = this.add
      .rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 0x000000, 0)
      .setDepth(45);
  }

  private addLandmarkBadge(x: number, y: number, text: string): void {
    this.add
      .text(x, y, text, {
        fontFamily: 'MedievalSharp, Georgia, serif',
        fontSize: '15px',
        color: '#2b1d12',
        backgroundColor: '#f5ead2',
        padding: { x: 9, y: 4 },
      })
      .setOrigin(0.5)
      .setDepth(18);
  }

  private buildBailiff(): void {
    this.targetRing = this.add.circle(0, 0, 14, 0xf0cf7b, 0.25).setStrokeStyle(2.5, 0x8f2424, 0.85).setVisible(false).setDepth(12);

    this.bailiffShadow = this.add.ellipse(790, 468, 34, 14, 0x23160b, 0.32).setDepth(19);
    this.bailiff = this.add.sprite(790, 468, 'bailiff_idle__f000').setDepth(20);
    this.playBailiffAnim('bailiff_idle', false);
  }

  private playBailiffAnim(key: string, flipX: boolean, speedPx = 0): void {
    this.bailiff.setFlipX(flipX);
    if (this.bailiffCurrentAnim !== key) {
      this.bailiffCurrentAnim = key;
      const meta = this.animMeta[key] ?? { origin: [0.5, 0.96], cycleSeconds: 0.85, strideHeights: 0.9 };
      this.bailiff.setOrigin(meta.origin[0], meta.origin[1]);
      if (this.anims.exists(key)) {
        this.bailiff.play(key, true);
      }
    }

    if (speedPx > 1 && key.includes('walk')) {
      const meta = this.animMeta[key] ?? { origin: [0.5, 0.96], cycleSeconds: 0.85, strideHeights: 0.9 };
      const rate = Phaser.Math.Clamp((speedPx * meta.cycleSeconds) / (meta.strideHeights * BAILIFF_HEIGHT), 0.7, 1.85);
      this.bailiff.anims.timeScale = rate;
    } else {
      this.bailiff.anims.timeScale = 1;
    }
  }

  private buildSerfs(): void {
    // 4 visible peasant serf NPCs strolling between cottages, fields, and mill
    const waypoints: [number, number][] = [
      [435, 530],
      [540, 355],
      [545, 685],
      [940, 650],
      [1135, 520],
    ];
    for (let i = 0; i < 4; i++) {
      const start = waypoints[i % waypoints.length];
      const sprite = this.add.sprite(start[0], start[1], 'serf_idle__f000').setDepth(19);
      const meta = this.animMeta['serf_idle'] ?? { origin: [0.5, 0.95], cycleSeconds: 1, strideHeights: 0.9 };
      sprite.setOrigin(meta.origin[0], meta.origin[1]);
      if (this.anims.exists('serf_idle')) sprite.play('serf_idle');

      this.serfs.push({
        sprite,
        homeX: start[0],
        homeY: start[1],
        targetX: waypoints[(i + 1) % waypoints.length][0],
        targetY: waypoints[(i + 1) % waypoints.length][1],
        waitTimer: 1.2 + i * 0.8,
        fleeing: false,
        speed: 68 + i * 8,
      });
    }
  }

  private buildWeatherMotes(): void {
    for (let i = 0; i < 36; i++) {
      const x = Phaser.Math.Between(0, WORLD_W);
      const y = Phaser.Math.Between(0, WORLD_H);
      const gfx = this.add.circle(x, y, Phaser.Math.Between(2, 4), 0xffffff, 0.65).setDepth(46);
      this.weatherMotes.push({
        gfx,
        vx: Phaser.Math.FloatBetween(-18, 22),
        vy: Phaser.Math.FloatBetween(18, 45),
        swayPhase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }
  }

  private setupCameraAndInput(): void {
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.cameras.main.startFollow(this.bailiff, true, 0.1, 0.1);

    const applyLayout = () => {
      const w = this.scale.width;
      const h = this.scale.height;
      // Fit estate comfortably across desktop, editor pane, and mobile landscape
      const zoom = Phaser.Math.Clamp(Math.min(w / 1180, h / 690), 0.62, 1.15);
      this.cameras.main.setZoom(zoom);
    };
    applyLayout();
    this.resizeHandler = applyLayout;
    this.scale.on('resize', applyLayout);

    // Ground click/tap-to-walk
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.manorState.screen !== 'playing' || this.hud.isModalOpen()) return;
      unlockAndStartBgm();
      const wx = Phaser.Math.Clamp(pointer.worldX, 90, WORLD_W - 90);
      const wy = Phaser.Math.Clamp(pointer.worldY, 110, WORLD_H - 70);
      this.walkTarget = { x: wx, y: wy };
      this.targetRing.setPosition(wx, wy).setVisible(true);
    });

    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = {
        W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        E: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
        SPACE: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        L: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.L),
        M: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.M),
        ESC: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC),
      };

      this.wasd.E.on('down', () => this.tryInteractNearest());
      this.wasd.SPACE.on('down', () => {
        if (this.manorState.screen === 'title') {
          this.startGame();
        } else if (this.manorState.screen === 'playing' && !this.hud.isModalOpen()) {
          this.tryInteractNearest();
        }
      });
      this.wasd.L.on('down', () => {
        if (this.manorState.screen === 'playing') {
          playSfx('ui');
          this.hud.toggleLedger();
        }
      });
      this.wasd.M.on('down', () => {
        const muted = toggleAudioMute();
        this.hud.setMutedLabel(muted);
      });
      this.wasd.ESC.on('down', () => {
        if (this.hud.isModalOpen()) {
          this.hud.toggleLedger(false);
        } else if (this.hud.getInspector()) {
          this.hud.setInspector(null);
        }
      });
    }
  }

  private setupHud(): void {
    this.hud = new ManorHud({
      onStart: () => this.startGame(),
      onRestart: () => {
        playSfx('ui');
        this.scene.restart();
      },
      onContinueEndless: () => {
        playSfx('feast');
        continueEndlessMode(this.manorState);
        this.hud.sync(this.manorState);
        this.hud.showToast('Endless Chronicle unlocked! Keep Oakhaven Manor flourishing.');
      },
      onAdvanceSeason: () => this.handleAdvanceSeason(),
      onAssignCrop: (fieldId, crop) => this.handleAssignCrop(fieldId, crop),
      onSetMillFee: (tier) => this.handleSetMillFee(tier),
      onSetLaborDays: (days) => this.handleSetLaborDays(days),
      onRepairMill: () => this.handleRepairMill(),
      onHostBanquet: () => this.handleHostBanquet(),
      onAllocateWinter: (choice) => this.handleAllocateWinter(choice),
      onSelectLocation: (id) => {
        if (id) {
          this.walkAndInspect(id);
        } else {
          playSfx('ui', { volume: 0.45 });
          this.hud.setInspector(null);
        }
      },
      onToggleMute: () => toggleAudioMute(),
    });
    this.hud.setMutedLabel(isAudioMuted());
    this.hud.sync(this.manorState);
  }

  private startGame(): void {
    if (this.manorState.screen !== 'title') return;
    unlockAndStartBgm();
    playSfx('tally');
    this.manorState.screen = 'playing';
    this.hud.sync(this.manorState);
    this.hud.showToast('Year 1 Spring: Inspect your three fields to assign crops, then advance to Summer!');
  }

  private walkAndInspect(id: InteractableId): void {
    if (this.manorState.screen !== 'playing') return;
    unlockAndStartBgm();
    const lm = LANDMARKS.find((l) => l.id === id);
    if (!lm) return;

    const dist = Phaser.Math.Distance.Between(this.bailiff.x, this.bailiff.y, lm.interactX, lm.interactY);
    if (dist <= 95) {
      this.openInspectorWithTally(id);
    } else {
      this.walkTarget = { x: lm.interactX, y: lm.interactY, pendingInteract: id };
      this.targetRing.setPosition(lm.interactX, lm.interactY).setVisible(true);
      this.hud.setInspector(id);
      playSfx('ui', { volume: 0.5 });
    }
  }

  private openInspectorWithTally(id: InteractableId): void {
    this.triggerTallyAnim();
    playSfx('tally');
    this.hud.setInspector(id);
  }

  private triggerTallyAnim(): void {
    this.tallyTimer = 0.7;
    this.playBailiffAnim('bailiff_tally', false);
  }

  private tryInteractNearest(): void {
    let best: LandmarkConfig | null = null;
    let bestDist = Infinity;
    for (const lm of LANDMARKS) {
      const d = Phaser.Math.Distance.Between(this.bailiff.x, this.bailiff.y, lm.x, lm.y);
      if (d < lm.radius + 75 && d < bestDist) {
        best = lm;
        bestDist = d;
      }
    }
    if (best) {
      this.openInspectorWithTally(best.id);
    }
  }

  private handleAssignCrop(fieldId: FieldState['id'], crop: CropType): void {
    if (assignFieldCrop(this.manorState, fieldId, crop)) {
      this.triggerTallyAnim();
      playSfx('tally');
      this.refreshFieldVisuals();
      this.hud.sync(this.manorState);
      const f = this.manorState.fields.find((x) => x.id === fieldId)!;
      this.spawnFloatingText(this.bailiff.x, this.bailiff.y - 60, `${f.name}: ${CROP_SPECS[crop].shortLabel}`, '#2e5d34');
    }
  }

  private handleSetMillFee(tier: MillFeeTier): void {
    setMillFee(this.manorState, tier);
    this.triggerTallyAnim();
    playSfx('mill', { volume: 0.45 });
    this.hud.sync(this.manorState);
  }

  private handleSetLaborDays(days: LaborTier): void {
    setLaborDays(this.manorState, days);
    this.triggerTallyAnim();
    playSfx('tally');
    this.hud.sync(this.manorState);
  }

  private handleRepairMill(): void {
    const res = repairWatermill(this.manorState);
    if (res.ok) {
      this.triggerTallyAnim();
      playSfx('mill');
      this.spawnFloatingText(1275, 420, '+40% Mill Repair!', '#2e5d34');
    } else {
      playSfx('warn', { volume: 0.45 });
    }
    this.hud.showToast(res.message);
    this.hud.sync(this.manorState);
  }

  private handleHostBanquet(): void {
    const res = hostHarvestBanquet(this.manorState);
    if (res.ok) {
      this.triggerTallyAnim();
      playSfx('feast');
      this.spawnFloatingText(790, 290, 'Harvest Banquet! +18% Loyalty', '#a63232');
    } else {
      playSfx('warn', { volume: 0.45 });
    }
    this.hud.showToast(res.message);
    this.hud.sync(this.manorState);
  }

  private handleAllocateWinter(choice: WinterRationChoice): void {
    const res = allocateWinterRations(this.manorState, choice);
    if (res.ok) {
      this.triggerTallyAnim();
      playSfx(choice === 'full' ? 'feast' : choice === 'half' ? 'tally' : 'warn');
      this.spawnFloatingText(790, 290, choice === 'full' ? 'Full Winter Rations!' : choice === 'half' ? 'Half Rations Issued' : 'Reserves Withheld!', choice === 'none' ? '#9c1f1f' : '#2e5d34');
    }
    this.hud.showToast(res.message);
    this.hud.sync(this.manorState);
  }

  private handleAdvanceSeason(): void {
    if (this.manorState.screen !== 'playing') return;
    unlockAndStartBgm();

    // If winter and rations haven't been allocated yet, guide player to Manor Hall immediately
    if (this.manorState.season === 'winter' && !this.manorState.winterRationsAllocated) {
      playSfx('winter');
      this.walkAndInspect('manor_hall');
      this.hud.showToast('Winter Blizzard: Choose emergency granary rations at the Manor Hall first!');
      return;
    }

    const summary = advanceSeason(this.manorState);

    if (this.manorState.season === 'autumn') {
      playSfx(summary.quotaPaid ? 'harvest' : 'warn');
      this.spawnFloatingText(790, 310, `+${summary.harvestTotal} bu Harvested!`, '#c68d2c');
    } else if (this.manorState.season === 'winter') {
      playSfx('winter');
      this.hud.setInspector('manor_hall');
    } else if (this.manorState.season === 'spring') {
      playSfx('feast', { volume: 0.45 });
    } else {
      playSfx('tally');
    }

    if (summary.serfsFled > 0) {
      playSfx('warn');
      this.triggerSerfFlightVisual();
    }

    this.applySeasonVisuals();
    this.refreshFieldVisuals();
    this.hud.sync(this.manorState);
    this.hud.showToast(`${summary.headline} \u2014 ${summary.details[0] ?? ''}`, 4600);
  }

  private triggerSerfFlightVisual(): void {
    const walker = this.serfs.find((s) => !s.fleeing);
    if (walker) {
      walker.fleeing = true;
      walker.targetX = 740;
      walker.targetY = WORLD_H + 60;
      this.spawnFloatingText(walker.sprite.x, walker.sprite.y - 50, 'Fleeing to Charter Town!', '#9c1f1f');
    }
  }

  private spawnFloatingText(x: number, y: number, message: string, color: string): void {
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color,
        backgroundColor: '#faf2df',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(50);

    this.tweens.add({
      targets: txt,
      y: y - 48,
      alpha: 0,
      duration: 1550,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private refreshFieldVisuals(): void {
    const isWinter = this.manorState.season === 'winter';
    for (const f of this.manorState.fields) {
      const exhausted = isFieldExhausted(f);
      // Frame 0: wheat, 1: oats/legumes, 2: fallow pasture, 3: wilted dull brown exhausted soil
      let frame = 0;
      if (exhausted) {
        frame = 3;
      } else if (f.crop === 'wheat') {
        frame = 0;
      } else if (f.crop === 'oats') {
        frame = 1;
      } else {
        frame = 2;
      }

      for (const sp of this.fieldPatchSprites[f.id]) {
        sp.setFrame(frame);
        if (isWinter) {
          sp.setTint(0xd0e4f2);
        } else if (exhausted) {
          sp.setTint(0xb59c7e);
        } else {
          sp.clearTint();
        }
      }

      const sign = this.fieldSignTexts[f.id];
      if (sign) {
        sign.setText(`${f.name} \u2022 ${CROP_SPECS[f.crop].shortLabel}`);
      }

      const bar = this.fieldBars[f.id];
      if (bar && sign) {
        bar.clear();
        const bx = sign.x - 84;
        const by = sign.y + 20;
        bar.fillStyle(0x4a331d, 0.25);
        bar.fillRoundedRect(bx, by, 168, 7, 3);
        const col = f.nitrogen >= 60 ? 0x3b823f : f.nitrogen >= 38 ? 0xc98a22 : 0xa82c2c;
        bar.fillStyle(col, 1);
        bar.fillRoundedRect(bx, by, Math.max(4, (168 * f.nitrogen) / 100), 7, 3);
      }
    }
  }

  private applySeasonVisuals(): void {
    const s = this.manorState.season;
    this.meadowTile.setTint(SEASON_GROUND_TINT[s]);

    for (const tree of this.oakTrees) {
      tree.setTint(SEASON_TREE_TINT[s]);
    }

    if (s === 'winter') {
      this.seasonOverlay.setFillStyle(0xa8cde8, 0.16);
    } else if (s === 'autumn') {
      this.seasonOverlay.setFillStyle(0xd47e2c, 0.08);
    } else if (s === 'summer') {
      this.seasonOverlay.setFillStyle(0xffd25a, 0.06);
    } else {
      this.seasonOverlay.setFillStyle(0x9be070, 0.04);
    }

    // Retint seasonal weather particles
    for (const m of this.weatherMotes) {
      if (s === 'spring') {
        m.gfx.setFillStyle(0xffeaf2, 0.72);
        m.vx = Phaser.Math.FloatBetween(8, 22);
        m.vy = Phaser.Math.FloatBetween(12, 26);
      } else if (s === 'summer') {
        m.gfx.setFillStyle(0xfff0a3, 0.55);
        m.vx = Phaser.Math.FloatBetween(-10, 10);
        m.vy = Phaser.Math.FloatBetween(-12, 12);
      } else if (s === 'autumn') {
        m.gfx.setFillStyle(0xd96b27, 0.78);
        m.vx = Phaser.Math.FloatBetween(-26, -10);
        m.vy = Phaser.Math.FloatBetween(24, 48);
      } else {
        m.gfx.setFillStyle(0xf5fbff, 0.88);
        m.vx = Phaser.Math.FloatBetween(-65, -35);
        m.vy = Phaser.Math.FloatBetween(65, 110);
      }
    }

    this.drawStream(this.streamPhase);
  }

  public update(_time: number, delta: number): void {
    if (this.paused) return;
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  private stepSimulation(dt: number): void {
    // Animate stream ripples
    this.streamPhase += dt;
    this.drawStream(this.streamPhase);

    // Animate weather motes
    for (const m of this.weatherMotes) {
      m.swayPhase += dt * 2.2;
      m.gfx.x += (m.vx + Math.sin(m.swayPhase) * 14) * dt;
      m.gfx.y += m.vy * dt;
      if (m.gfx.x < -10) m.gfx.x = WORLD_W + 10;
      if (m.gfx.x > WORLD_W + 10) m.gfx.x = -10;
      if (m.gfx.y < -10) m.gfx.y = WORLD_H + 10;
      if (m.gfx.y > WORLD_H + 10) m.gfx.y = -10;
    }

    // Update strolling serfs
    this.updateSerfs(dt);

    // Update bailiff movement & animations
    if (this.manorState.screen === 'playing' && !this.hud.isModalOpen()) {
      this.updateBailiff(dt);
    } else if (this.tallyTimer <= 0) {
      this.playBailiffAnim('bailiff_idle', false);
    }

    this.syncWindowHandle();
  }

  private updateBailiff(dt: number): void {
    if (this.tallyTimer > 0) {
      this.tallyTimer -= dt;
      if (this.tallyTimer <= 0) {
        this.playBailiffAnim('bailiff_idle', false);
      }
      return;
    }

    let vx = 0;
    let vy = 0;

    if (this.cursors && this.wasd) {
      if (this.cursors.left.isDown || this.wasd.A.isDown) vx -= 1;
      if (this.cursors.right.isDown || this.wasd.D.isDown) vx += 1;
      if (this.cursors.up.isDown || this.wasd.W.isDown) vy -= 1;
      if (this.cursors.down.isDown || this.wasd.S.isDown) vy += 1;
    }

    // Hardware gamepad support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (pad) {
      if (Math.abs(pad.axes[0] ?? 0) > 0.25) vx += pad.axes[0];
      if (Math.abs(pad.axes[1] ?? 0) > 0.25) vy += pad.axes[1];
      const interactDown = Boolean(pad.buttons[0]?.pressed);
      if (interactDown && !this.lastGamepadInteract) {
        this.tryInteractNearest();
      }
      this.lastGamepadInteract = interactDown;
    }

    if (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05) {
      // Manual input cancels click-to-walk target
      this.walkTarget = null;
      this.targetRing.setVisible(false);
    } else if (this.walkTarget) {
      const dx = this.walkTarget.x - this.bailiff.x;
      const dy = this.walkTarget.y - this.bailiff.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 10) {
        const pending = this.walkTarget.pendingInteract;
        this.walkTarget = null;
        this.targetRing.setVisible(false);
        if (pending) {
          this.openInspectorWithTally(pending);
        }
      } else {
        vx = dx / dist;
        vy = dy / dist;
      }
    }

    const mag = Math.hypot(vx, vy);
    if (mag > 0.05) {
      const nx = vx / Math.max(1, mag);
      const ny = vy / Math.max(1, mag);
      this.bailiff.x = Phaser.Math.Clamp(this.bailiff.x + nx * BAILIFF_SPEED * dt, 75, WORLD_W - 75);
      this.bailiff.y = Phaser.Math.Clamp(this.bailiff.y + ny * BAILIFF_SPEED * dt, 105, WORLD_H - 50);
      this.bailiffShadow.setPosition(this.bailiff.x, this.bailiff.y - 2);
      this.bailiff.setDepth(20 + this.bailiff.y * 0.005);

      if (Math.abs(nx) >= Math.abs(ny)) {
        this.bailiffFacing = nx >= 0 ? 'right' : 'left';
        this.playBailiffAnim('bailiff_walk_side', this.bailiffFacing === 'left', BAILIFF_SPEED);
      } else if (ny > 0) {
        this.bailiffFacing = 'down';
        this.playBailiffAnim('bailiff_walk_down', false, BAILIFF_SPEED);
      } else {
        this.bailiffFacing = 'up';
        this.playBailiffAnim('bailiff_walk_up', false, BAILIFF_SPEED);
      }

      this.stepSfxTimer -= dt;
      if (this.stepSfxTimer <= 0) {
        this.stepSfxTimer = 0.34;
        playSfx('step', { volume: 0.28, jitter: 0.12 });
      }
    } else {
      this.playBailiffAnim('bailiff_idle', false);
    }
  }

  private updateSerfs(dt: number): void {
    const waypoints: [number, number][] = [
      [355, 555],
      [540, 350],
      [545, 685],
      [935, 650],
      [1135, 520],
      [790, 420],
    ];

    for (const s of this.serfs) {
      if (s.fleeing) {
        const dx = s.targetX - s.sprite.x;
        const dy = s.targetY - s.sprite.y;
        const d = Math.hypot(dx, dy);
        if (d < 12) {
          // Reset back to cottages if still serfs left, representing remaining villagers
          s.fleeing = false;
          s.sprite.setPosition(340, 540);
          s.waitTimer = 2.0;
        } else {
          s.sprite.x += (dx / d) * 115 * dt;
          s.sprite.y += (dy / d) * 115 * dt;
          this.setSerfAnim(s, 'serf_walk_side', dx < 0, 115);
        }
        continue;
      }

      if (s.waitTimer > 0) {
        s.waitTimer -= dt;
        this.setSerfAnim(s, 'serf_idle', s.sprite.flipX, 0);
        if (s.waitTimer <= 0) {
          const pick = waypoints[Phaser.Math.Between(0, waypoints.length - 1)];
          s.targetX = pick[0] + Phaser.Math.Between(-24, 24);
          s.targetY = pick[1] + Phaser.Math.Between(-18, 18);
        }
      } else {
        const dx = s.targetX - s.sprite.x;
        const dy = s.targetY - s.sprite.y;
        const d = Math.hypot(dx, dy);
        if (d < 10) {
          s.waitTimer = Phaser.Math.FloatBetween(1.8, 4.0);
        } else {
          s.sprite.x += (dx / d) * s.speed * dt;
          s.sprite.y += (dy / d) * s.speed * dt;
          s.sprite.setDepth(19 + s.sprite.y * 0.005);
          this.setSerfAnim(s, 'serf_walk_side', dx < 0, s.speed);
        }
      }
    }
  }

  private setSerfAnim(agent: SerfAgent, key: string, flipX: boolean, speedPx: number): void {
    agent.sprite.setFlipX(flipX);
    if (agent.sprite.anims.currentAnim?.key !== key) {
      const meta = this.animMeta[key] ?? { origin: [0.5, 0.95], cycleSeconds: 0.9, strideHeights: 0.9 };
      agent.sprite.setOrigin(meta.origin[0], meta.origin[1]);
      if (this.anims.exists(key)) {
        agent.sprite.play(key, true);
      }
    }
    if (speedPx > 1 && key === 'serf_walk_side') {
      const meta = this.animMeta[key] ?? { origin: [0.5, 0.95], cycleSeconds: 0.9, strideHeights: 0.9 };
      agent.sprite.anims.timeScale = Phaser.Math.Clamp((speedPx * meta.cycleSeconds) / (meta.strideHeights * SERF_HEIGHT), 0.65, 1.7);
    } else {
      agent.sprite.anims.timeScale = 1;
    }
  }

  private registerWindowHandle(): void {
    window.game = {
      state: {
        screen: this.manorState.screen,
        score: this.manorState.score,
        lives: Math.max(0, 2 - this.manorState.lordStrikes),
        year: this.manorState.year,
        season: this.manorState.season,
        grain: this.manorState.grain,
        serfs: this.manorState.serfs,
        loyalty: this.manorState.loyalty,
        millCondition: this.manorState.millCondition,
        player: { x: Math.round(this.bailiff.x), y: Math.round(this.bailiff.y) },
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(dt);
        }
      },
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      advanceSeason: () => {
        this.handleAdvanceSeason();
      },
      openInspector: (id: InteractableId | null) => {
        this.hud.setInspector(id);
      },
    };
  }

  private syncWindowHandle(): void {
    if (!window.game) return;
    const st = window.game.state;
    st.screen = this.manorState.screen;
    st.score = this.manorState.score;
    st.lives = Math.max(0, 2 - this.manorState.lordStrikes);
    st.year = this.manorState.year;
    st.season = this.manorState.season;
    st.grain = this.manorState.grain;
    st.serfs = this.manorState.serfs;
    st.loyalty = this.manorState.loyalty;
    st.millCondition = this.manorState.millCondition;
    st.player.x = Math.round(this.bailiff.x);
    st.player.y = Math.round(this.bailiff.y);
  }
}
