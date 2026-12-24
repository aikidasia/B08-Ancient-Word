import Phaser from 'phaser';
import {
  CONVOYS_GOAL,
  CROSS_ROADS,
  getRankForScore,
  MAX_AUDITS,
  QUOTA_CONFIGS,
  ROAD_NODES,
  ROAD_STRETCHES,
  samplePolyline,
  WORLD_H,
  WORLD_W,
} from '../mapData';
import type {
  BottleneckKind,
  HudSnapshot,
  QuotaMode,
  RoadStretchDef,
  ScreenState,
  Vec2,
} from '../types';
import type { QinAudio } from '../audio';

interface AnimMeta {
  origin?: [number, number];
  cycleSeconds?: number;
  strideHeights?: number;
  durationSeconds?: number;
}

interface StretchRuntime {
  def: RoadStretchDef;
  conversions: number;
  completed: boolean;
}

interface BottleneckObj {
  id: number;
  kind: BottleneckKind;
  stretchIndex: number;
  t: number;
  x: number;
  y: number;
  age: number;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  converting: boolean;
}

interface ConvoyObj {
  id: number;
  path: Vec2[];
  t: number;
  speed: number;
  garrisonId: string;
  sprite: Phaser.GameObjects.Image;
  dustTimer: number;
}

interface CensorObj {
  sprite: Phaser.GameObjects.Sprite | Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
  label: Phaser.GameObjects.Text;
  speed: number;
  leaving: boolean;
  exitTarget: Vec2;
  dockApplied: boolean;
}

export interface GameSceneBridge {
  audio: QinAudio;
  onHudUpdate: (snap: HudSnapshot) => void;
  onBanner: (text: string, tone?: 'crimson' | 'gold', durationMs?: number) => void;
  onSceneReady: () => void;
  onGameOver: (victory: boolean, score: number, rank: string) => void;
}

const INSPECTOR_BASE_SPEED = 245;
const INTERACT_RADIUS = 96;

export class GameScene extends Phaser.Scene {
  private bridge!: GameSceneBridge;

  // Screen & simulation state
  public screen: ScreenState = 'title';
  public score = 0;
  public rank = getRankForScore(0);
  public convoysDelivered = 0;
  public unrest = 15;
  public audits = 0;
  public quota: QuotaMode = 'standard';
  public reliefCharges = 1;
  public victory = false;
  public standardizedCount = 0;

  private paused = false;
  private elapsedTime = 0;
  private spawnTimer = 0;
  private nextEntityId = 1;
  private lastUnrestWarnAt = -10;
  private gongCooldown = 0;

  // World display objects
  private mapBg!: Phaser.GameObjects.Image;
  private roadGraphics!: Phaser.GameObjects.Graphics;
  private fxGraphics!: Phaser.GameObjects.Graphics;
  private garrisonSprites = new Map<string, Phaser.GameObjects.Image>();
  private garrisonBeacons = new Map<string, Phaser.GameObjects.Arc>();
  private stretchProgressLabels = new Map<string, Phaser.GameObjects.Text>();

  // Player inspector
  private inspector!: Phaser.GameObjects.Sprite;
  private inspectorShadow!: Phaser.GameObjects.Ellipse;
  private targetRing!: Phaser.GameObjects.Arc;
  private promptPill!: Phaser.GameObjects.Container;
  private promptText!: Phaser.GameObjects.Text;
  private playerX = 800;
  private playerY = 492;
  private playerHeading = -Math.PI / 2;
  private moveTarget: Vec2 | null = null;
  private queuedBottleneckId: number | null = null;
  private stampLockTimer = 0;
  private currentAnim = '';
  private waypointMarker!: Phaser.GameObjects.Arc;

  // Entities
  private stretches: StretchRuntime[] = [];
  private bottlenecks: BottleneckObj[] = [];
  private convoys: ConvoyObj[] = [];
  private censor: CensorObj | null = null;

  // Animation availability flags
  private animsReady = {
    inspector_idle: false,
    inspector_walk: false,
    inspector_stamp: false,
    censor_walk: false,
  };
  private animMeta: Record<string, AnimMeta> = {};

  // Input
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
    SPACE: Phaser.Input.Keyboard.Key;
    E: Phaser.Input.Keyboard.Key;
    R: Phaser.Input.Keyboard.Key;
    M: Phaser.Input.Keyboard.Key;
    ONE: Phaser.Input.Keyboard.Key;
    TWO: Phaser.Input.Keyboard.Key;
    THREE: Phaser.Input.Keyboard.Key;
  };
  private prevGamepadA = false;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'GameScene' });
  }

  setBridge(bridge: GameSceneBridge): void {
    this.bridge = bridge;
  }

  preload(): void {
    this.load.image('map_terrain', 'assets/backgrounds/map_terrain.png');
    this.load.image('inspector_static', 'assets/sprites/inspector.png');
    this.load.image('cart_unstd', 'assets/sprites/cart_unstd.png');
    this.load.image('cart_std', 'assets/sprites/cart_std.png');
    this.load.image('chest_unstd', 'assets/sprites/chest_unstd.png');
    this.load.image('decree_unstd', 'assets/sprites/decree_unstd.png');
    this.load.image('garrison', 'assets/sprites/garrison.png');
    this.load.image('censor_static', 'assets/sprites/censor.png');
    this.load.image('bronze_seal', 'assets/sprites/bronze_seal.png');

    // Load video-generated animation packs (gracefully ignored if unavailable)
    this.load.pack('inspector_idle_pack', 'assets/inspector_idle/pack.json');
    this.load.pack('inspector_walk_pack', 'assets/inspector_walk/pack.json');
    this.load.pack('inspector_stamp_pack', 'assets/inspector_stamp/pack.json');
    this.load.pack('censor_walk_pack', 'assets/censor_walk/pack.json');

    this.load.on('loaderror', () => {
      // Optional animation pack fallback handled cleanly in create()
    });
  }

  create(): void {
    // Reset singleton state on restart
    this.screen = 'title';
    this.score = 0;
    this.rank = getRankForScore(0);
    this.convoysDelivered = 0;
    this.unrest = 15;
    this.audits = 0;
    this.quota = 'standard';
    this.reliefCharges = 1;
    this.victory = false;
    this.standardizedCount = 0;
    this.paused = false;
    this.elapsedTime = 0;
    this.spawnTimer = 1.2;
    this.nextEntityId = 1;
    this.lastUnrestWarnAt = -10;
    this.gongCooldown = 0;
    this.playerX = 800;
    this.playerY = 492;
    this.playerHeading = -Math.PI / 2;
    this.moveTarget = null;
    this.queuedBottleneckId = null;
    this.stampLockTimer = 0;
    this.currentAnim = '';
    this.bottlenecks = [];
    this.convoys = [];
    this.censor = null;
    this.garrisonSprites.clear();
    this.garrisonBeacons.clear();
    this.stretchProgressLabels.clear();

    this.stretches = ROAD_STRETCHES.map((def) => ({
      def,
      conversions: 0,
      completed: false,
    }));

    this.inspectAnimations();

    // Background historical parchment map
    this.mapBg = this.add.image(WORLD_W / 2, WORLD_H / 2, 'map_terrain');
    this.mapBg.setDisplaySize(WORLD_W, WORLD_H);
    this.mapBg.setDepth(0);

    // Subtle warm paper vignette border
    const borderGfx = this.add.graphics().setDepth(1);
    borderGfx.lineStyle(12, 0x5c1212, 0.72);
    borderGfx.strokeRect(10, 10, WORLD_W - 20, WORLD_H - 20);
    borderGfx.lineStyle(3, 0xc89d54, 0.85);
    borderGfx.strokeRect(20, 20, WORLD_W - 40, WORLD_H - 40);

    // Dynamic road network graphics
    this.roadGraphics = this.add.graphics().setDepth(2);
    this.fxGraphics = this.add.graphics().setDepth(12);

    this.drawNorthernWall();
    this.drawCompassRose();
    this.redrawRoads();
    this.createNodesAndGarrisons();

    // Waypoint ripple marker
    this.waypointMarker = this.add
      .circle(this.playerX, this.playerY, 16, 0xc89d54, 0)
      .setStrokeStyle(3, 0xc89d54, 0.9)
      .setDepth(14)
      .setVisible(false);

    // Proximity bronze target highlight ring
    this.targetRing = this.add
      .circle(0, 0, 38, 0xc89d54, 0.14)
      .setStrokeStyle(3, 0xe5c17b, 0.95)
      .setDepth(15)
      .setVisible(false);

    // Inspector shadow + sprite
    this.inspectorShadow = this.add
      .ellipse(this.playerX, this.playerY + 12, 42, 22, 0x1a140e, 0.32)
      .setDepth(19);

    const startTex = this.animsReady.inspector_idle
      ? 'inspector_idle__f000'
      : 'inspector_static';
    this.inspector = this.add.sprite(this.playerX, this.playerY, startTex).setDepth(20);
    if (!this.animsReady.inspector_idle) {
      this.inspector.setScale(68 / 256);
    }
    this.playInspectorAnim('inspector_idle');

    // Floating in-world action prompt pill
    this.promptPill = this.add.container(0, 0).setDepth(35).setVisible(false);
    const pillBg = this.add
      .rectangle(0, 0, 118, 24, 0x221b15, 0.88)
      .setStrokeStyle(1.5, 0xc89d54, 0.95);
    this.promptText = this.add
      .text(0, 0, 'SPACE · SEAL', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#F3E8D2',
      })
      .setOrigin(0.5);
    this.promptPill.add([pillBg, this.promptText]);

    // Seed initial lively map state (visible behind the title overlay!)
    this.spawnInitialBottlenecks();

    // Input setup
    this.setupInput();

    // Responsive camera framing
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.layoutViewport(this.scale.width, this.scale.height);

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutViewport(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
    });

    this.pushHud();
    this.bridge?.onSceneReady();
  }

  private inspectAnimations(): void {
    const keys = [
      'inspector_idle',
      'inspector_walk',
      'inspector_stamp',
      'censor_walk',
    ] as const;
    for (const k of keys) {
      const exists = this.anims.exists(k);
      this.animsReady[k] = exists;
      const meta = this.cache.json.get(`${k}__anims`) as AnimMeta | undefined;
      if (meta) {
        this.animMeta[k] = meta;
      }
    }
  }

  private playInspectorAnim(
    animKey: 'inspector_idle' | 'inspector_walk' | 'inspector_stamp',
    speedRate = 1
  ): void {
    if (!this.animsReady[animKey]) {
      this.inspector.setOrigin(0.5, 0.5);
      this.inspector.setScale(68 / 256);
      return;
    }
    if (this.currentAnim !== animKey) {
      this.currentAnim = animKey;
      const meta = this.animMeta[animKey];
      const ox = meta?.origin?.[0] ?? 0.5;
      const oy = meta?.origin?.[1] ?? 0.5;
      this.inspector.setOrigin(ox, oy);
      this.inspector.setScale(1);
      this.inspector.play(animKey, true);
    }
    this.inspector.anims.timeScale =
      animKey === 'inspector_walk' ? Phaser.Math.Clamp(speedRate, 0.65, 1.9) : 1;
  }

  private drawNorthernWall(): void {
    const g = this.add.graphics().setDepth(3);
    // Stone rampart line connecting the three Northern Wall Garrisons
    g.lineStyle(22, 0x2c323a, 0.92);
    g.beginPath();
    g.moveTo(40, 146);
    g.lineTo(340, 142);
    g.lineTo(800, 132);
    g.lineTo(1260, 142);
    g.lineTo(1560, 146);
    g.strokePath();

    g.lineStyle(14, 0x5c6672, 0.95);
    g.beginPath();
    g.moveTo(40, 146);
    g.lineTo(340, 142);
    g.lineTo(800, 132);
    g.lineTo(1260, 142);
    g.lineTo(1560, 146);
    g.strokePath();

    // Crenellations along the wall
    g.fillStyle(0x7c8794, 0.9);
    for (let x = 60; x <= 1540; x += 26) {
      const t = x / WORLD_W;
      const y = 146 - Math.sin(t * Math.PI) * 14;
      g.fillRect(x - 6, y - 10, 12, 6);
    }
  }

  private drawCompassRose(): void {
    const cx = 112;
    const cy = 798;
    const g = this.add.graphics().setDepth(4);
    g.lineStyle(2, 0x8c6a2e, 0.72);
    g.strokeCircle(cx, cy, 38);
    g.strokeCircle(cx, cy, 32);

    // 4 cardinal points
    const pts = [
      { dx: 0, dy: -46, color: 0x8b1e1e },
      { dx: 42, dy: 0, color: 0x4b3e31 },
      { dx: 0, dy: 42, color: 0x4b3e31 },
      { dx: -42, dy: 0, color: 0x4b3e31 },
    ];
    for (const p of pts) {
      g.fillStyle(p.color, 0.85);
      const px = -p.dy * 0.2;
      const py = p.dx * 0.2;
      g.fillTriangle(cx + p.dx, cy + p.dy, cx + px, cy + py, cx - px, cy - py);
    }
    g.fillStyle(0xc89d54, 1);
    g.fillCircle(cx, cy, 5);

    this.add
      .text(cx, cy - 56, 'N', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#8B1E1E',
      })
      .setOrigin(0.5)
      .setDepth(4);
  }

  private redrawRoads(): void {
    const g = this.roadGraphics;
    g.clear();

    // 1. Cross-roads (secondary slate causeways)
    for (const poly of CROSS_ROADS) {
      this.strokePolyline(g, poly, 30, 0x2c2620, 0.55);
      this.strokePolyline(g, poly, 24, 0x6f685c, 0.78);
      this.strokeDashedCenter(g, poly, 0xd8c8a8, 0.35);
    }

    // 2. Main Imperial Highway Stretches
    for (const s of this.stretches) {
      const pts = s.def.points;
      if (s.completed) {
        // Pristine Standardized Qin Slate-Stone Highway with bronze curbing!
        this.strokePolyline(g, pts, 44, 0xc89d54, 0.92);
        this.strokePolyline(g, pts, 38, 0x2a3038, 0.95);
        this.strokePolyline(g, pts, 32, 0x49535f, 0.98);
        // Parallel standardized axle tracks
        this.strokeDashedCenter(g, pts, 0xe5c17b, 0.72);
      } else {
        // Rough unstandardized regional stone road
        this.strokePolyline(g, pts, 40, 0x3b2d22, 0.65);
        this.strokePolyline(g, pts, 32, 0x7a6c5a, 0.85);
        this.strokePolyline(g, pts, 26, 0x5c5852, 0.75);
        this.strokeDashedCenter(g, pts, 0x2b241e, 0.35);
      }

      // Lacquer-red mile markers along each stretch
      for (const t of [0.28, 0.72]) {
        const sample = samplePolyline(pts, t);
        const nx = -Math.sin(sample.angle) * 26;
        const ny = Math.cos(sample.angle) * 26;
        g.fillStyle(s.completed ? 0xc89d54 : 0x8b1e1e, 0.92);
        g.fillRect(sample.x + nx - 4, sample.y + ny - 4, 8, 8);
        g.lineStyle(1, 0x221b15, 0.9);
        g.strokeRect(sample.x + nx - 4, sample.y + ny - 4, 8, 8);
      }
    }
  }

  private strokePolyline(
    g: Phaser.GameObjects.Graphics,
    pts: Vec2[],
    width: number,
    color: number,
    alpha: number
  ): void {
    g.lineStyle(width, color, alpha);
    g.beginPath();
    g.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      g.lineTo(pts[i].x, pts[i].y);
    }
    g.strokePath();
  }

  private strokeDashedCenter(
    g: Phaser.GameObjects.Graphics,
    pts: Vec2[],
    color: number,
    alpha: number
  ): void {
    g.lineStyle(2, color, alpha);
    const steps = 16;
    for (let i = 0; i < steps; i += 2) {
      const a = samplePolyline(pts, i / steps);
      const b = samplePolyline(pts, Math.min(1, (i + 1) / steps));
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.strokePath();
    }
  }

  private createNodesAndGarrisons(): void {
    const gfx = this.add.graphics().setDepth(5);

    for (const node of ROAD_NODES) {
      if (node.kind === 'garrison') {
        const spr = this.add.image(node.x, node.y, 'garrison').setDepth(8);
        spr.setDisplaySize(104, 104);
        this.garrisonSprites.set(node.id, spr);

        const beacon = this.add
          .circle(node.x, node.y - 16, 12, 0xffa73b, 0.35)
          .setDepth(9);
        this.garrisonBeacons.set(node.id, beacon);

        this.createMapPlaque(node.x, node.y + 56, node.name, '#F3E8D2', '#8B1E1E');
      } else if (node.kind === 'capital') {
        gfx.fillStyle(0x3e4650, 0.95);
        gfx.fillCircle(node.x, node.y, 38);
        gfx.lineStyle(4, 0xc89d54, 1);
        gfx.strokeCircle(node.x, node.y, 38);
        gfx.lineStyle(2, 0x8b1e1e, 0.9);
        gfx.strokeCircle(node.x, node.y, 31);

        const seal = this.add
          .image(node.x, node.y, 'bronze_seal')
          .setDisplaySize(44, 44)
          .setAlpha(0.92)
          .setDepth(6);
        seal.setAngle(0);

        this.createMapPlaque(node.x, node.y + 46, 'Xianyang Capital', '#FFF4DC', '#5C1212');
      } else {
        // Former Warring State Depot medallion
        gfx.fillStyle(0xf3e8d2, 0.95);
        gfx.fillCircle(node.x, node.y, 24);
        gfx.lineStyle(3, 0x8b1e1e, 0.92);
        gfx.strokeCircle(node.x, node.y, 24);
        gfx.lineStyle(1.5, 0xc89d54, 0.9);
        gfx.strokeCircle(node.x, node.y, 19);

        this.add
          .text(node.x, node.y, node.stateLabel ?? '', {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#5C1212',
          })
          .setOrigin(0.5)
          .setDepth(7);

        this.createMapPlaque(node.x, node.y + 34, node.name, '#221B15', '#E8D9BE');
      }
    }

    // Small stretch progress tags near midpoints
    for (const s of this.stretches) {
      const mid = samplePolyline(s.def.points, 0.5);
      const nx = -Math.sin(mid.angle) * 34;
      const ny = Math.cos(mid.angle) * 34;
      const lbl = this.add
        .text(mid.x + nx, mid.y + ny, `0/${s.def.requiredConversions}`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#F3E8D2',
          backgroundColor: 'rgba(62,70,80,0.82)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5)
        .setDepth(7);
      this.stretchProgressLabels.set(s.def.id, lbl);
    }
  }

  private createMapPlaque(
    x: number,
    y: number,
    label: string,
    textColor: string,
    bgHex: string
  ): void {
    const bgInt = parseInt(bgHex.replace('#', ''), 16);
    const txt = this.add
      .text(x, y, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: textColor,
      })
      .setOrigin(0.5)
      .setDepth(10);

    const padX = 14;
    const bg = this.add
      .rectangle(x, y, txt.width + padX, 22, bgInt, 0.92)
      .setStrokeStyle(1.5, 0xc89d54, 0.9)
      .setDepth(9);
    bg.setOrigin(0.5);
  }

  private setupInput(): void {
    const kb = this.input.keyboard;
    if (kb) {
      this.cursors = kb.createCursorKeys();
      this.keys = {
        W: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        A: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        S: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        D: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        SPACE: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        E: kb.addKey(Phaser.Input.Keyboard.KeyCodes.E),
        R: kb.addKey(Phaser.Input.Keyboard.KeyCodes.R),
        M: kb.addKey(Phaser.Input.Keyboard.KeyCodes.M),
        ONE: kb.addKey(Phaser.Input.Keyboard.KeyCodes.ONE),
        TWO: kb.addKey(Phaser.Input.Keyboard.KeyCodes.TWO),
        THREE: kb.addKey(Phaser.Input.Keyboard.KeyCodes.THREE),
      };

      kb.on('keydown-SPACE', () => {
        if (this.screen === 'playing') this.tryStandardizeNearest();
      });
      kb.on('keydown-E', () => {
        if (this.screen === 'playing') this.tryStandardizeNearest();
      });
      kb.on('keydown-ONE', () => {
        if (this.screen === 'playing') this.setQuota('lenient');
      });
      kb.on('keydown-TWO', () => {
        if (this.screen === 'playing') this.setQuota('standard');
      });
      kb.on('keydown-THREE', () => {
        if (this.screen === 'playing') this.setQuota('harsh');
      });
      kb.on('keydown-R', () => {
        if (this.screen === 'playing') this.triggerRelief();
      });
      kb.on('keydown-M', () => {
        this.toggleMute();
      });
    }

    // Click / Tap to move or click directly on a bottleneck to walk + standardize
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing' || this.paused) return;
      this.bridge?.audio.unlockAndStartBgm();

      const wx = Phaser.Math.Clamp(pointer.worldX, 60, WORLD_W - 60);
      const wy = Phaser.Math.Clamp(pointer.worldY, 130, WORLD_H - 60);

      // Check if player tapped a bottleneck
      let tapped: BottleneckObj | null = null;
      let bestDist = 56;
      for (const b of this.bottlenecks) {
        if (b.converting) continue;
        const d = Phaser.Math.Distance.Between(wx, wy, b.x, b.y);
        if (d < bestDist) {
          bestDist = d;
          tapped = b;
        }
      }

      if (tapped) {
        const distToPlayer = Phaser.Math.Distance.Between(
          this.playerX,
          this.playerY,
          tapped.x,
          tapped.y
        );
        if (distToPlayer <= INTERACT_RADIUS + 14) {
          this.moveTarget = null;
          this.queuedBottleneckId = null;
          this.convertBottleneck(tapped);
        } else {
          this.moveTarget = { x: tapped.x, y: tapped.y };
          this.queuedBottleneckId = tapped.id;
          this.showWaypointRipple(tapped.x, tapped.y);
        }
      } else {
        this.queuedBottleneckId = null;
        this.moveTarget = { x: wx, y: wy };
        this.showWaypointRipple(wx, wy);
      }
    });
  }

  private showWaypointRipple(x: number, y: number): void {
    this.waypointMarker.setPosition(x, y).setVisible(true).setScale(0.6).setAlpha(0.95);
    this.tweens.killTweensOf(this.waypointMarker);
    this.tweens.add({
      targets: this.waypointMarker,
      scale: 1.35,
      alpha: 0.25,
      duration: 420,
      ease: 'Quad.easeOut',
    });
  }

  private layoutViewport(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam || viewW <= 0 || viewH <= 0) return;

    // Fit full imperial map nicely on desktop; slightly zoom in on small/phone screens so sprites stay crisp
    const fitZoom = Math.min(viewW / WORLD_W, viewH / WORLD_H);
    const minReadableZoom = viewW < 760 ? 0.66 : fitZoom;
    const zoom = Math.max(fitZoom, minReadableZoom);
    cam.setZoom(zoom);

    if (zoom <= fitZoom + 0.02) {
      cam.stopFollow();
      cam.centerOn(WORLD_W / 2, WORLD_H / 2);
    } else {
      cam.startFollow(this.inspector, true, 0.12, 0.12);
    }
  }

  // Public API called by HUD and window.game
  public startGame(): void {
    if (this.screen === 'playing') return;
    this.bridge?.audio.unlockAndStartBgm();
    this.bridge?.audio.playClick();
    this.screen = 'playing';
    this.pushHud();
    this.bridge?.onBanner(
      'Stamp bronze seals on regional bottlenecks to supply the Northern Wall!',
      'gold',
      3200
    );
  }

  public restartGame(): void {
    this.bridge?.audio.unlockAndStartBgm();
    this.bridge?.audio.playClick();
    this.scene.restart();
    // Auto-enter playing state right after restart completes
    this.time.delayedCall(30, () => {
      this.screen = 'playing';
      this.pushHud();
    });
  }

  public setQuota(mode: QuotaMode): void {
    if (this.quota === mode) return;
    this.quota = mode;
    this.bridge?.audio.unlockAndStartBgm();
    this.bridge?.audio.playClick();
    const cfg = QUOTA_CONFIGS[mode];
    if (mode === 'harsh') {
      this.bridge?.onBanner(
        `Harsh Legalist Quota: +25% Score & Fast Convoys — Unrest rising!`,
        'crimson',
        2200
      );
    } else if (mode === 'lenient') {
      this.bridge?.onBanner(
        `Lenient Pace: Calming Regional Unrest, slower convoy dispatch.`,
        'gold',
        2000
      );
    } else {
      this.bridge?.onBanner(`Standard Imperial Quota active (${cfg.label}).`, 'gold', 1800);
    }
    this.pushHud();
  }

  public triggerRelief(): void {
    if (this.screen !== 'playing' || this.reliefCharges <= 0 || this.unrest <= 5) return;
    this.bridge?.audio.unlockAndStartBgm();
    this.reliefCharges--;
    this.unrest = Math.max(0, this.unrest - 24);
    this.bridge?.audio.playRelief();
    this.bridge?.onBanner('Laborer Relief Granted! Regional Unrest reduced by 24%.', 'gold', 2400);
    this.spawnFloatingText(this.playerX, this.playerY - 36, 'LABORER RELIEF -24% UNREST', '#5BE09B');
    this.pushHud();
  }

  public toggleMute(): void {
    this.bridge?.audio.toggleMute();
    this.pushHud();
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public sim(seconds: number): void {
    const step = 1 / 60;
    let remaining = Math.max(0, seconds);
    while (remaining > 0.0001) {
      const dt = Math.min(step, remaining);
      this.stepSimulation(dt);
      remaining -= dt;
    }
    this.pushHud();
  }

  update(_time: number, delta: number): void {
    if (this.paused) return;
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  private stepSimulation(dt: number): void {
    this.elapsedTime += dt;
    if (this.gongCooldown > 0) this.gongCooldown -= dt;

    // Gentle beacon flicker on Northern Garrisons even on title screen
    for (const beacon of this.garrisonBeacons.values()) {
      const pulse = 0.28 + 0.16 * Math.sin(this.elapsedTime * 5 + beacon.x * 0.02);
      beacon.setAlpha(pulse);
    }

    // Pulse bottleneck rings
    for (const b of this.bottlenecks) {
      if (b.converting) continue;
      b.age += dt;
      const pulse = 1 + 0.12 * Math.sin(this.elapsedTime * 5.2 + b.id);
      b.ring.setScale(pulse);
    }

    if (this.screen !== 'playing') {
      return;
    }

    this.updateInspector(dt);
    this.updateSpawning(dt);
    this.updateConvoys(dt);
    this.updateUnrestAndCensor(dt);
    this.updateProximityHighlight();
    this.pushHud();
  }

  private updateInspector(dt: number): void {
    if (this.stampLockTimer > 0) {
      this.stampLockTimer -= dt;
      if (this.stampLockTimer <= 0) {
        this.stampLockTimer = 0;
      }
    }

    let vx = 0;
    let vy = 0;

    if (this.cursors && this.keys) {
      if (this.cursors.left.isDown || this.keys.A.isDown) vx -= 1;
      if (this.cursors.right.isDown || this.keys.D.isDown) vx += 1;
      if (this.cursors.up.isDown || this.keys.W.isDown) vy -= 1;
      if (this.cursors.down.isDown || this.keys.S.isDown) vy += 1;
    }

    // Hardware gamepad support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      const ax = Math.abs(pad.axes[0] ?? 0) > 0.2 ? pad.axes[0] : 0;
      const ay = Math.abs(pad.axes[1] ?? 0) > 0.2 ? pad.axes[1] : 0;
      if (ax !== 0 || ay !== 0) {
        vx += ax;
        vy += ay;
      }
      const btnA = Boolean(pad.buttons[0]?.pressed);
      if (btnA && !this.prevGamepadA) {
        this.tryStandardizeNearest();
      }
      this.prevGamepadA = btnA;
    }

    // Keyboard/gamepad overrides click-to-move
    if (Math.hypot(vx, vy) > 0.1) {
      this.moveTarget = null;
      this.queuedBottleneckId = null;
      this.waypointMarker.setVisible(false);
    } else if (this.moveTarget) {
      const dx = this.moveTarget.x - this.playerX;
      const dy = this.moveTarget.y - this.playerY;
      const dist = Math.hypot(dx, dy);
      if (dist < 14) {
        this.moveTarget = null;
        this.waypointMarker.setVisible(false);
        if (this.queuedBottleneckId !== null) {
          const targetB = this.bottlenecks.find((b) => b.id === this.queuedBottleneckId);
          this.queuedBottleneckId = null;
          if (targetB && !targetB.converting) {
            this.convertBottleneck(targetB);
          }
        }
      } else {
        vx = dx / dist;
        vy = dy / dist;
      }
    }

    // Check if queued bottleneck is now within reach while walking toward it
    if (this.queuedBottleneckId !== null) {
      const targetB = this.bottlenecks.find((b) => b.id === this.queuedBottleneckId);
      if (!targetB || targetB.converting) {
        this.queuedBottleneckId = null;
      } else if (
        Phaser.Math.Distance.Between(this.playerX, this.playerY, targetB.x, targetB.y) <=
        INTERACT_RADIUS - 12
      ) {
        this.moveTarget = null;
        this.queuedBottleneckId = null;
        this.waypointMarker.setVisible(false);
        this.convertBottleneck(targetB);
        vx = 0;
        vy = 0;
      }
    }

    const mag = Math.hypot(vx, vy);
    const quotaCfg = QUOTA_CONFIGS[this.quota];
    const speed = INSPECTOR_BASE_SPEED * (this.quota === 'harsh' ? 1.12 : 1.0);

    if (mag > 0.05 && this.stampLockTimer <= 0) {
      const nx = vx / mag;
      const ny = vy / mag;
      this.playerX = Phaser.Math.Clamp(this.playerX + nx * speed * dt, 56, WORLD_W - 56);
      this.playerY = Phaser.Math.Clamp(this.playerY + ny * speed * dt, 130, WORLD_H - 56);
      this.playerHeading = Math.atan2(ny, nx);

      // Rotate overhead sprite toward heading (reference faces up = -PI/2)
      const targetRot = this.playerHeading + Math.PI / 2;
      this.inspector.rotation = Phaser.Math.Angle.RotateTo(
        this.inspector.rotation,
        targetRot,
        dt * 12
      );

      // Gait speed synchronization
      const meta = this.animMeta.inspector_walk;
      const cycleSec = meta?.cycleSeconds ?? 0.65;
      const stride = meta?.strideHeights ?? 0.9;
      const rate = (speed * cycleSec) / (stride * 68);
      this.playInspectorAnim('inspector_walk', rate);
    } else if (this.stampLockTimer <= 0) {
      this.playInspectorAnim('inspector_idle');
    }

    // Subtle bonus speed feedback isn't needed on shadow, just follow player
    this.inspector.setPosition(this.playerX, this.playerY);
    this.inspectorShadow.setPosition(this.playerX, this.playerY + 14);
    void quotaCfg;
  }

  private spawnInitialBottlenecks(): void {
    this.spawnBottleneckOnStretch(0, 0.45, 'cart');
    this.spawnBottleneckOnStretch(2, 0.52, 'chest');
    this.spawnBottleneckOnStretch(3, 0.48, 'decree');
    this.spawnBottleneckOnStretch(4, 0.55, 'cart');
    this.spawnBottleneckOnStretch(5, 0.42, 'chest');
  }

  private updateSpawning(dt: number): void {
    const cfg = QUOTA_CONFIGS[this.quota];
    this.spawnTimer -= dt * cfg.spawnRateMult;
    const maxBottlenecks = 8;

    if (this.spawnTimer <= 0) {
      this.spawnTimer = Phaser.Math.FloatBetween(3.1, 4.4);
      if (this.bottlenecks.length < maxBottlenecks) {
        this.spawnRandomBottleneck();
      }
    }
  }

  private spawnRandomBottleneck(): void {
    // Prefer stretches that aren't yet completed, but still allow traffic anywhere
    const incompleteIndices = this.stretches
      .map((s, idx) => ({ s, idx }))
      .filter((x) => !x.s.completed)
      .map((x) => x.idx);

    const pool =
      incompleteIndices.length > 0 && Math.random() < 0.78
        ? incompleteIndices
        : this.stretches.map((_, i) => i);

    const stretchIdx = pool[Math.floor(Math.random() * pool.length)];
    const t = Phaser.Math.FloatBetween(0.22, 0.78);
    const pos = samplePolyline(this.stretches[stretchIdx].def.points, t);

    // Avoid spawning right on top of an existing bottleneck
    for (const b of this.bottlenecks) {
      if (Phaser.Math.Distance.Between(pos.x, pos.y, b.x, b.y) < 76) {
        return;
      }
    }

    const kinds: BottleneckKind[] = ['cart', 'chest', 'decree'];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    this.spawnBottleneckOnStretch(stretchIdx, t, kind);
  }

  private spawnBottleneckOnStretch(
    stretchIndex: number,
    t: number,
    kind: BottleneckKind
  ): void {
    const stretch = this.stretches[stretchIndex];
    const sample = samplePolyline(stretch.def.points, t);
    const texKey =
      kind === 'cart' ? 'cart_unstd' : kind === 'chest' ? 'chest_unstd' : 'decree_unstd';
    const labelStr = kind === 'cart' ? 'AXLE' : kind === 'chest' ? 'COINS' : 'SCRIPT';

    const ring = this.add
      .circle(sample.x, sample.y, 31, 0xa52a2a, 0.16)
      .setStrokeStyle(2.5, 0xa52a2a, 0.85)
      .setDepth(11);

    const sprite = this.add.image(sample.x, sample.y, texKey).setDepth(13);
    sprite.setDisplaySize(54, 54);
    if (kind === 'cart') {
      sprite.setRotation(sample.angle + Math.PI / 2 + 0.22); // noticeably crooked axle!
    }

    const badgeBg = this.add
      .rectangle(sample.x, sample.y + 30, 52, 16, 0x8b1e1e, 0.92)
      .setStrokeStyle(1, 0xc89d54, 0.9)
      .setDepth(14);
    const badgeText = this.add
      .text(sample.x, sample.y + 30, labelStr, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#FFF3DA',
      })
      .setOrigin(0.5)
      .setDepth(15);

    // Pop-in entrance
    sprite.setScale(0.05);
    this.tweens.add({
      targets: sprite,
      scale: 54 / 256,
      duration: 240,
      ease: 'Back.easeOut',
    });

    this.bottlenecks.push({
      id: this.nextEntityId++,
      kind,
      stretchIndex,
      t,
      x: sample.x,
      y: sample.y,
      age: 0,
      sprite,
      ring,
      badgeBg,
      badgeText,
      converting: false,
    });
  }

  private findNearestBottleneck(maxDist: number): BottleneckObj | null {
    let nearest: BottleneckObj | null = null;
    let best = maxDist;
    for (const b of this.bottlenecks) {
      if (b.converting) continue;
      const d = Phaser.Math.Distance.Between(this.playerX, this.playerY, b.x, b.y);
      if (d < best) {
        best = d;
        nearest = b;
      }
    }
    return nearest;
  }

  private updateProximityHighlight(): void {
    const nearest = this.findNearestBottleneck(INTERACT_RADIUS);
    if (nearest) {
      this.targetRing.setPosition(nearest.x, nearest.y).setVisible(true);
      this.promptPill.setPosition(nearest.x, nearest.y - 42).setVisible(true);
      this.promptText.setText(
        nearest.kind === 'cart'
          ? 'SEAL AXLE'
          : nearest.kind === 'chest'
            ? 'MINT COINS'
            : 'SEAL SCRIPT'
      );
    } else {
      this.targetRing.setVisible(false);
      this.promptPill.setVisible(false);
    }
  }

  private tryStandardizeNearest(): void {
    if (this.stampLockTimer > 0) return;
    const nearest = this.findNearestBottleneck(INTERACT_RADIUS);
    if (nearest) {
      this.bridge?.audio.unlockAndStartBgm();
      this.convertBottleneck(nearest);
    }
  }

  private convertBottleneck(b: BottleneckObj): void {
    if (b.converting) return;
    b.converting = true;

    // Face the bottleneck and play one-shot stamp animation
    const angle = Math.atan2(b.y - this.playerY, b.x - this.playerX);
    this.playerHeading = angle;
    this.inspector.rotation = angle + Math.PI / 2;
    const stampDur = this.animMeta.inspector_stamp?.durationSeconds ?? 0.42;
    this.stampLockTimer = Math.min(0.42, stampDur) * QUOTA_CONFIGS[this.quota].stampTimeMult;
    this.playInspectorAnim('inspector_stamp');

    // Audio feedback
    if (b.kind === 'chest') {
      this.bridge?.audio.playCoin();
    } else {
      this.bridge?.audio.playSeal();
    }
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(15);
    }

    // Bronze seal stamp VFX
    this.playBronzeSealStamp(b.x, b.y);

    // Score & Unrest adjustment
    const cfg = QUOTA_CONFIGS[this.quota];
    const pts = Math.round(150 * cfg.scoreMult);
    this.addScore(pts);
    this.standardizedCount++;
    this.unrest = Phaser.Math.Clamp(this.unrest + cfg.stampUnrestDelta, 0, 100);

    const floatLabel =
      b.kind === 'cart'
        ? `+${pts} AXLE GAUGE`
        : b.kind === 'chest'
          ? `+${pts} BANLIANG COINS`
          : `+${pts} SMALL SEAL`;
    this.spawnFloatingText(b.x, b.y - 26, floatLabel, '#E5C17B');

    // Advance road stretch standardization
    const stretch = this.stretches[b.stretchIndex];
    if (!stretch.completed) {
      stretch.conversions++;
      const lbl = this.stretchProgressLabels.get(stretch.def.id);
      if (stretch.conversions >= stretch.def.requiredConversions) {
        stretch.completed = true;
        this.redrawRoads();
        if (lbl) {
          lbl.setText('QIN STD ✓');
          lbl.setStyle({
            color: '#FFF4DC',
            backgroundColor: 'rgba(139, 30, 30, 0.92)',
          });
        }
        // Economic bonus, laborer relief & promotion check
        this.addScore(350);
        this.reliefCharges++;
        this.unrest = Math.max(0, this.unrest - 12);
        this.bridge?.audio.playPromotion();
        this.bridge?.onBanner(
          `${stretch.def.name} Standardized! +350 pts · -12% Unrest · +1 Relief`,
          'gold',
          3200
        );
      } else if (lbl) {
        lbl.setText(`${stretch.conversions}/${stretch.def.requiredConversions}`);
      }
    }

    // Dispatch a standardized Qin supply convoy northward!
    this.dispatchConvoy(b.stretchIndex, b.x, b.y);

    // Clean up bottleneck objects
    b.sprite.destroy();
    b.ring.destroy();
    b.badgeBg.destroy();
    b.badgeText.destroy();
    this.bottlenecks = this.bottlenecks.filter((item) => item.id !== b.id);
  }

  private playBronzeSealStamp(x: number, y: number): void {
    const seal = this.add.image(x, y, 'bronze_seal').setDepth(30);
    seal.setDisplaySize(96, 96);
    seal.setAlpha(0.95);
    seal.setScale(0.45);

    const ring = this.add
      .circle(x, y, 20, 0xc89d54, 0.22)
      .setStrokeStyle(3, 0xe5c17b, 0.95)
      .setDepth(29);

    this.tweens.add({
      targets: seal,
      scale: 60 / 256,
      duration: 130,
      ease: 'Back.easeIn',
      onComplete: () => {
        this.tweens.add({
          targets: seal,
          alpha: 0,
          duration: 420,
          delay: 140,
          onComplete: () => seal.destroy(),
        });
      },
    });

    this.tweens.add({
      targets: ring,
      scale: 2.6,
      alpha: 0,
      duration: 460,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  private dispatchConvoy(stretchIndex: number, startX: number, startY: number): void {
    const def = this.stretches[stretchIndex].def;
    // Find closest point along convoyPath so convoy starts right where we stamped
    let bestT = 0;
    let bestDist = Infinity;
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const p = samplePolyline(def.convoyPath, t);
      const d = Phaser.Math.Distance.Between(startX, startY, p.x, p.y);
      if (d < bestDist) {
        bestDist = d;
        bestT = t;
      }
    }

    const spr = this.add.image(startX, startY, 'cart_std').setDepth(16);
    spr.setDisplaySize(48, 48);

    this.bridge?.audio.playDispatch();

    this.convoys.push({
      id: this.nextEntityId++,
      path: def.convoyPath,
      t: bestT,
      speed: 0.145, // fraction of path per second
      garrisonId: def.targetGarrisonId,
      sprite: spr,
      dustTimer: 0,
    });
  }

  private updateConvoys(dt: number): void {
    const quotaCfg = QUOTA_CONFIGS[this.quota];
    const completedBonus = 1 + this.stretches.filter((s) => s.completed).length * 0.05;

    for (let i = this.convoys.length - 1; i >= 0; i--) {
      const c = this.convoys[i];
      const curPos = samplePolyline(c.path, c.t);

      // Slow down if passing near an unconverted bottleneck
      let jammed = false;
      for (const b of this.bottlenecks) {
        if (Phaser.Math.Distance.Between(curPos.x, curPos.y, b.x, b.y) < 58) {
          jammed = true;
          break;
        }
      }

      const effectiveSpeed =
        c.speed * quotaCfg.convoySpeedMult * completedBonus * (jammed ? 0.35 : 1.0);
      c.t += effectiveSpeed * dt;

      const nextPos = samplePolyline(c.path, Math.min(1, c.t));
      c.sprite.setPosition(nextPos.x, nextPos.y);
      c.sprite.setRotation(nextPos.angle + Math.PI / 2);

      if (c.t >= 1) {
        this.onConvoyDelivered(c);
        c.sprite.destroy();
        this.convoys.splice(i, 1);
      }
    }
  }

  private onConvoyDelivered(c: ConvoyObj): void {
    this.convoysDelivered++;
    const bonus = Math.round(120 * QUOTA_CONFIGS[this.quota].scoreMult);
    this.addScore(bonus);

    // Every 5 convoys grants an extra Laborer Relief charge
    if (this.convoysDelivered % 5 === 0) {
      this.reliefCharges++;
    }

    const gar = this.garrisonSprites.get(c.garrisonId);
    if (gar) {
      this.tweens.add({
        targets: gar,
        scaleX: (104 / 512) * 1.12,
        scaleY: (104 / 512) * 1.12,
        duration: 140,
        yoyo: true,
      });
      this.spawnFloatingText(gar.x, gar.y - 42, `SUPPLY +1 (+${bonus})`, '#FFE29A');
    }

    this.bridge?.audio.playCoin();

    if (this.convoysDelivered >= CONVOYS_GOAL) {
      this.finishGame(true);
    }
  }

  private updateUnrestAndCensor(dt: number): void {
    const cfg = QUOTA_CONFIGS[this.quota];

    // Bottleneck congestion adds gradual unrest pressure
    const congestionPressure = Math.max(0, this.bottlenecks.length - 3) * 0.45;
    const netUnrest = cfg.unrestPerSec + congestionPressure;
    this.unrest = Phaser.Math.Clamp(this.unrest + netUnrest * dt, 0, 100);

    // Warning gong at >= 75% unrest
    if (this.unrest >= 75 && this.gongCooldown <= 0 && this.elapsedTime - this.lastUnrestWarnAt > 8) {
      this.lastUnrestWarnAt = this.elapsedTime;
      this.gongCooldown = 6;
      this.bridge?.audio.playGong();
      this.bridge?.onBanner(
        'Warning: Regional Unrest critical! Ease Quota or grant Laborer Relief!',
        'crimson',
        2600
      );
    }

    // Trigger Imperial Censor when unrest hits 100%
    if (this.unrest >= 100 && !this.censor) {
      this.spawnImperialCensor();
    }

    // Update active Imperial Censor
    if (this.censor) {
      const target = this.censor.leaving
        ? this.censor.exitTarget
        : { x: this.playerX, y: this.playerY };
      const dx = target.x - this.censor.sprite.x;
      const dy = target.y - this.censor.sprite.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 10) {
        const vx = (dx / dist) * this.censor.speed * dt;
        const vy = (dy / dist) * this.censor.speed * dt;
        this.censor.sprite.x += vx;
        this.censor.sprite.y += vy;
        // Censor reference faces downward (+PI/2)
        const angle = Math.atan2(dy, dx);
        this.censor.sprite.rotation = angle - Math.PI / 2;
      }

      this.censor.ring.setPosition(this.censor.sprite.x, this.censor.sprite.y);
      this.censor.label.setPosition(this.censor.sprite.x, this.censor.sprite.y - 42);

      if (!this.censor.leaving && dist < 44 && !this.censor.dockApplied) {
        this.applyCensorPenalty();
      } else if (this.censor.leaving && dist < 24) {
        this.censor.sprite.destroy();
        this.censor.ring.destroy();
        this.censor.label.destroy();
        this.censor = null;
      }
    }
  }

  private spawnImperialCensor(): void {
    const startX = 800;
    const startY = 148;
    const ring = this.add
      .circle(startX, startY, 34, 0xc92020, 0.22)
      .setStrokeStyle(3, 0xe02424, 0.95)
      .setDepth(21);

    let spr: Phaser.GameObjects.Sprite | Phaser.GameObjects.Image;
    if (this.animsReady.censor_walk) {
      const s = this.add.sprite(startX, startY, 'censor_walk__f000').setDepth(22);
      const meta = this.animMeta.censor_walk;
      s.setOrigin(meta?.origin?.[0] ?? 0.5, meta?.origin?.[1] ?? 0.5);
      s.play('censor_walk');
      spr = s;
    } else {
      spr = this.add
        .image(startX, startY, 'censor_static')
        .setScale(68 / 256)
        .setDepth(22);
    }

    const label = this.add
      .text(startX, startY - 42, 'IMPERIAL CENSOR', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#FFF3DA',
        backgroundColor: 'rgba(139, 30, 30, 0.95)',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(23);

    this.censor = {
      sprite: spr,
      ring,
      label,
      speed: 225,
      leaving: false,
      exitTarget: { x: 800, y: 120 },
      dockApplied: false,
    };

    this.bridge?.audio.playGong();
    this.bridge?.onBanner(
      'Laborer Unrest reached 100%! Imperial Censor arriving to audit your bureau!',
      'crimson',
      3000
    );
  }

  private applyCensorPenalty(): void {
    if (!this.censor) return;
    this.censor.dockApplied = true;
    this.censor.leaving = true;

    this.audits++;
    this.score = Math.max(0, this.score - 300);
    this.rank = getRankForScore(this.score);
    this.unrest = 64; // Cool down slightly after punitive audit

    this.bridge?.audio.playCensorDock();
    this.cameras.main.shake(220, 0.008);
    this.spawnFloatingText(
      this.playerX,
      this.playerY - 44,
      `CENSOR AUDIT (${this.audits}/${MAX_AUDITS}) · -300 PTS`,
      '#FF6B6B'
    );

    if (this.audits >= MAX_AUDITS) {
      this.finishGame(false);
    } else {
      this.bridge?.onBanner(
        `Imperial Censor docked -300 pts! (${this.audits}/${MAX_AUDITS} Audits) — Ease quotas!`,
        'crimson',
        3200
      );
    }
  }

  private addScore(delta: number): void {
    const prevRank = this.rank;
    this.score = Math.max(0, this.score + delta);
    this.rank = getRankForScore(this.score);
    if (this.rank !== prevRank && delta > 0) {
      this.bridge?.audio.playPromotion();
      this.bridge?.onBanner(`Imperial Promotion! Promoted to ${this.rank}!`, 'gold', 3000);
      this.spawnFloatingText(this.playerX, this.playerY - 52, `PROMOTED: ${this.rank}`, '#FFE29A');
    }
  }

  private finishGame(victory: boolean): void {
    this.victory = victory;
    this.screen = 'gameover';
    this.moveTarget = null;
    if (victory) {
      this.addScore(500);
      this.bridge?.audio.playPromotion();
    } else {
      this.bridge?.audio.playCensorDock();
    }
    this.pushHud();
    this.bridge?.onGameOver(victory, this.score, this.rank);
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const txt = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color,
        stroke: '#1A140E',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(40);

    this.tweens.add({
      targets: txt,
      y: y - 42,
      alpha: 0,
      duration: 1150,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private pushHud(): void {
    this.bridge?.onHudUpdate({
      screen: this.screen,
      score: this.score,
      rank: this.rank,
      convoysDelivered: this.convoysDelivered,
      convoysGoal: CONVOYS_GOAL,
      stretchesCompleted: this.stretches.filter((s) => s.completed).length,
      stretchesTotal: this.stretches.length,
      unrest: this.unrest,
      audits: this.audits,
      maxAudits: MAX_AUDITS,
      quota: this.quota,
      reliefCharges: this.reliefCharges,
      muted: this.bridge?.audio.isMuted() ?? false,
      victory: this.victory,
      standardizedCount: this.standardizedCount,
    });
  }

  public getDebugState() {
    return {
      screen: this.screen,
      score: this.score,
      lives: Math.max(0, MAX_AUDITS - this.audits),
      rank: this.rank,
      unrest: Math.round(this.unrest),
      convoysDelivered: this.convoysDelivered,
      convoysGoal: CONVOYS_GOAL,
      stretchesCompleted: this.stretches.filter((s) => s.completed).length,
      quota: this.quota,
      audits: this.audits,
      reliefCharges: this.reliefCharges,
      bottleneckCount: this.bottlenecks.length,
      convoyCount: this.convoys.length,
      censorActive: this.censor !== null,
      player: {
        x: Math.round(this.playerX),
        y: Math.round(this.playerY),
      },
    };
  }
}
