import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import {
  AUTHENTIC_SCROLLS,
  BREAKTHROUGHS,
  FORGED_SCROLLS,
  REGIONS,
  SUBJECT_WINGS,
  WILDCARDS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  getBreakthroughForWing,
  getWingDef,
} from '../data/knowledge';
import { AudioSystem } from '../systems/audio';
import {
  DiscoveryEvent,
  GameStateDebug,
  HudSnapshot,
  RegionId,
  ScreenState,
  ScrollInstance,
  ScrollTemplate,
  SubjectId,
  SubjectWingDef,
  TooltipInfo,
} from '../types';

export interface LibrarySceneCallbacks {
  audio: AudioSystem;
  onReady: () => void;
  onHudUpdate: (snap: HudSnapshot) => void;
  onDiscovery: (ev: DiscoveryEvent) => void;
  onTooltip: (info: TooltipInfo | null) => void;
}

interface BerthDef {
  index: number;
  x: number;
  dockY: number;
  waterY: number;
  pierX: number;
  pierTopY: number;
}

interface ShipEntity {
  id: string;
  berthIndex: number;
  scroll: ScrollInstance;
  state: 'arriving' | 'docked' | 'inspecting' | 'departing';
  patience: number;
  maxPatience: number;
  container: Phaser.GameObjects.Container;
  shipSprite: Phaser.GameObjects.Image;
  patienceArc: Phaser.GameObjects.Graphics;
  bobPhase: number;
}

interface CopyistEntity {
  id: number;
  state: 'idle' | 'to_ship' | 'copying' | 'to_desk';
  homeX: number;
  homeY: number;
  targetShipId: string | null;
  carrying: ScrollInstance | null;
  copyTimer: number;
  sprite: Phaser.GameObjects.Sprite;
  badge: Phaser.GameObjects.Container;
  currentAnim: string;
}

interface WingRuntime {
  def: SubjectWingDef;
  scrolls: ScrollInstance[];
  breakthroughDone: boolean;
  container: Phaser.GameObjects.Container;
  highlightRing: Phaser.GameObjects.Graphics;
  statusText: Phaser.GameObjects.Text;
  slotNodes: Phaser.GameObjects.Container[];
}

interface ConnectionBeam {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  color: number;
  life: number;
  maxLife: number;
  permanent: boolean;
}

interface AnimMeta {
  origin: [number, number];
  cycleSeconds: number;
  strideHeights: number;
}

const BERTHS: BerthDef[] = [
  { index: 0, x: 245, dockY: 742, waterY: 910, pierX: 245, pierTopY: 635 },
  { index: 1, x: 545, dockY: 742, waterY: 910, pierX: 545, pierTopY: 635 },
  { index: 2, x: 895, dockY: 742, waterY: 910, pierX: 895, pierTopY: 635 },
  { index: 3, x: 1195, dockY: 742, waterY: 910, pierX: 1195, pierTopY: 635 },
];

const ROTUNDA_X = 720;
const ROTUNDA_Y = 335;
const DESK_X = 720;
const DESK_Y = 425;
const BRAZIER_X = 910;
const BRAZIER_Y = 445;

const ARCHIVIST_SPEED = 270;
const COPYIST_SPEED = 235;
const LECTURE_COOLDOWN = 16;

export class LibraryScene extends Phaser.Scene {
  private callbacks!: LibrarySceneCallbacks;

  // Game state
  private sceneReady = false;
  private pendingStart = false;
  private screen: ScreenState = 'title';
  private modalPaused = false;
  private paused = false;
  private pressure = 10;
  private prestige = 0;
  private bestPrestige = 0;
  private breakthroughsUnlocked: string[] = [];
  private wildcardsUnlocked = 0;
  private forgeriesDebunked = 0;
  private victory = false;
  private endlessMode = false;
  private lectureCooldown = 0;
  private shipSpawnTimer = 1.0;
  private scrollCounter = 0;
  private elapsedTime = 0;
  private hudSyncTimer = 0;
  private hintText = 'Click a docked ship to dispatch a copyist, then catalog scrolls into Subject Wings!';

  // Entities
  private playerSprite!: Phaser.GameObjects.Sprite;
  private playerCarriedBadge!: Phaser.GameObjects.Container;
  private playerCarriedScroll: ScrollInstance | null = null;
  private playerMoveTarget: { x: number; y: number } | null = null;
  private playerAnim = 'archivist_idle';
  private playerActionTimer = 0;
  private playerFacingLeft = false;

  private copyists: CopyistEntity[] = [];
  private ships: ShipEntity[] = [];
  private wings: Map<SubjectId, WingRuntime> = new Map();
  private deskScrolls: ScrollInstance[] = [];
  private deskScrollNodes: Phaser.GameObjects.Container[] = [];
  private beams: ConnectionBeam[] = [];

  // Visual helpers
  private beamGraphics!: Phaser.GameObjects.Graphics;
  private waveGraphics!: Phaser.GameObjects.Graphics;
  private dustMotes: { x: number; y: number; r: number; vx: number; vy: number; a: number }[] = [];
  private moteGraphics!: Phaser.GameObjects.Graphics;
  private dragGhost: Phaser.GameObjects.Container | null = null;
  private draggingScroll: { scroll: ScrollInstance; fromWing?: SubjectId } | null = null;
  private brazierRing!: Phaser.GameObjects.Graphics;
  private lecturePulseRadius = 0;
  private lecturePulseAlpha = 0;

  // Input
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private keyW?: Phaser.Input.Keyboard.Key;
  private keyA?: Phaser.Input.Keyboard.Key;
  private keyS?: Phaser.Input.Keyboard.Key;
  private keyD?: Phaser.Input.Keyboard.Key;
  private keyE?: Phaser.Input.Keyboard.Key;
  private keySpace?: Phaser.Input.Keyboard.Key;
  private keyL?: Phaser.Input.Keyboard.Key;

  private animMeta: Record<string, AnimMeta> = {};
  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'LibraryScene' });
  }

  setCallbacks(callbacks: LibrarySceneCallbacks): void {
    this.callbacks = callbacks;
  }

  preload(): void {
    this.load.image('bg_library', 'assets/backgrounds/library_hall.png');
    this.load.image('sprite_archivist_static', 'assets/archivist_idle.png');
    this.load.image('sprite_copyist_static', 'assets/copyist_idle.png');
    this.load.image('sprite_ship', 'assets/sprites/merchant_ship.png');
    this.load.image('sprite_shelf', 'assets/sprites/scroll_shelf.png');
    this.load.image('sprite_column', 'assets/sprites/marble_column.png');
    this.load.image('sprite_lectern', 'assets/sprites/lectern_desk.png');
    this.load.image('sprite_scroll', 'assets/sprites/scroll_item.png');

    // Load animated character packs
    const packs = [
      'archivist_idle',
      'archivist_walk',
      'archivist_lecture',
      'copyist_idle',
      'copyist_walk',
    ];
    for (const key of packs) {
      this.load.pack(`${key}_pack`, `assets/${key}/pack.json`);
    }
  }

  init(): void {
    this.sceneReady = false;
    this.screen = 'title';
    this.modalPaused = false;
    this.paused = false;
    this.pressure = 10;
    this.prestige = 0;
    this.breakthroughsUnlocked = [];
    this.wildcardsUnlocked = 0;
    this.forgeriesDebunked = 0;
    this.victory = false;
    this.endlessMode = false;
    this.lectureCooldown = 0;
    this.shipSpawnTimer = 1.2;
    this.scrollCounter = 0;
    this.elapsedTime = 0;
    this.hudSyncTimer = 0;
    this.playerCarriedScroll = null;
    this.playerMoveTarget = null;
    this.playerAnim = 'archivist_idle';
    this.playerActionTimer = 0;
    this.playerFacingLeft = false;
    this.copyists = [];
    this.ships = [];
    this.wings = new Map();
    this.deskScrolls = [];
    this.deskScrollNodes = [];
    this.beams = [];
    this.draggingScroll = null;
    this.dragGhost = null;
    this.lecturePulseRadius = 0;
    this.lecturePulseAlpha = 0;
    this.hintText = 'Click a docked ship to dispatch a copyist, then catalog scrolls into Subject Wings!';
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#16395c');
    this.readAnimationMetadata();

    // Load persisted best prestige
    loadState<{ bestPrestige: number }>('scrolls_of_alexandria_stats', { bestPrestige: 0 }).then((saved) => {
      if (saved && typeof saved.bestPrestige === 'number') {
        this.bestPrestige = Math.max(this.bestPrestige, saved.bestPrestige);
      }
    });

    // 1. Background image mapped to 1440 x 860 world
    const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'bg_library');
    bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
    bg.setDepth(0);

    // 2. Ambient water shimmer & sunlit dust motes
    this.waveGraphics = this.add.graphics().setDepth(2);
    this.moteGraphics = this.add.graphics().setDepth(45);
    this.dustMotes = [];
    for (let i = 0; i < 28; i++) {
      this.dustMotes.push({
        x: Math.random() * WORLD_WIDTH,
        y: Math.random() * 600,
        r: 1.4 + Math.random() * 2.4,
        vx: 6 + Math.random() * 10,
        vy: 3 + Math.random() * 7,
        a: 0.2 + Math.random() * 0.45,
      });
    }

    // 3. Decorative sunlit marble columns flanking the hall
    const colPositions = [
      { x: 470, y: 120 },
      { x: 970, y: 120 },
      { x: 470, y: 550 },
      { x: 970, y: 550 },
    ];
    for (const p of colPositions) {
      const col = this.add.image(p.x, p.y, 'sprite_column');
      col.setScale(0.46);
      col.setOrigin(0.5, 0.85);
      col.setDepth(Math.floor(p.y));
    }

    // 4. Connection beams layer (under characters, above floor)
    this.beamGraphics = this.add.graphics().setDepth(60);

    // 5. Central Receiving Desk & Lecture Podium + Discard Brazier
    this.buildCentralDesk();
    this.buildDiscardBrazier();

    // 6. Four Subject Wings
    for (const def of SUBJECT_WINGS) {
      this.buildWing(def);
    }

    // 7. Three Copyists
    this.buildCopyists();

    // 8. Chief Archivist (Player)
    this.buildPlayer();

    // 9. Input bindings
    this.setupInput();

    // 10. Responsive camera framing
    this.layoutCamera(this.scale.width, this.scale.height);
    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);
    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
    });

    // Spawn 2 initial ships in the background so the live title world feels vibrant!
    this.spawnShip(0, AUTHENTIC_SCROLLS[0]); // Eratosthenes Shadow-Angle (Greece)
    this.spawnShip(2, AUTHENTIC_SCROLLS[1]); // Syene Royal Pace (Egypt)

    this.sceneReady = true;
    this.callbacks?.onReady();
    if (this.pendingStart) {
      this.pendingStart = false;
      this.beginPlay();
    } else {
      this.emitHud();
    }
  }

  private readAnimationMetadata(): void {
    const keys = [
      'archivist_idle',
      'archivist_walk',
      'archivist_lecture',
      'copyist_idle',
      'copyist_walk',
    ];
    for (const k of keys) {
      const json = this.cache.json.get(`${k}__anims`);
      if (json) {
        this.animMeta[k] = {
          origin: Array.isArray(json.origin) ? [json.origin[0], json.origin[1]] : [0.5, 0.92],
          cycleSeconds: typeof json.cycleSeconds === 'number' ? json.cycleSeconds : 0.9,
          strideHeights: typeof json.strideHeights === 'number' ? json.strideHeights : 0.9,
        };
      }
    }
  }

  private playEntityAnim(
    sprite: Phaser.GameObjects.Sprite,
    animKey: string,
    fallbackKey: string,
    speedPx = 0,
    bodyHeight = 90
  ): void {
    if (this.anims.exists(animKey)) {
      const meta = this.animMeta[animKey];
      if (meta) {
        sprite.setOrigin(meta.origin[0], meta.origin[1]);
      } else {
        sprite.setOrigin(0.5, 0.92);
      }
      if (sprite.anims.currentAnim?.key !== animKey || !sprite.anims.isPlaying) {
        sprite.play(animKey);
      }
      if (animKey.endsWith('_walk') && speedPx > 10) {
        const cycle = meta?.cycleSeconds ?? 0.85;
        const stride = meta?.strideHeights ?? 0.9;
        const rate = Phaser.Math.Clamp((speedPx * cycle) / (stride * bodyHeight), 0.7, 1.85);
        sprite.anims.timeScale = rate;
      } else {
        sprite.anims.timeScale = 1;
      }
    } else {
      sprite.setTexture(fallbackKey);
      sprite.setOrigin(0.5, 0.92);
    }
  }

  private layoutCamera(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam || viewW <= 0 || viewH <= 0) return;
    const zoom = Math.min(viewW / WORLD_WIDTH, viewH / WORLD_HEIGHT);
    cam.setZoom(zoom);
    cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
  }

  private buildCentralDesk(): void {
    const desk = this.add.image(DESK_X, DESK_Y, 'sprite_lectern');
    desk.setScale(0.56);
    desk.setOrigin(0.5, 0.72);
    desk.setDepth(DESK_Y);

    const lblBg = this.add.graphics().setDepth(DESK_Y + 2);
    lblBg.fillStyle(0x16243b, 0.86);
    lblBg.fillRoundedRect(DESK_X - 88, DESK_Y + 34, 176, 24, 6);
    lblBg.lineStyle(1.5, 0xd4a13e, 0.9);
    lblBg.strokeRoundedRect(DESK_X - 88, DESK_Y + 34, 176, 24, 6);

    this.add
      .text(DESK_X, DESK_Y + 46, 'RECEIVING DESK', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#f7d273',
      })
      .setOrigin(0.5)
      .setDepth(DESK_Y + 3);
  }

  private buildDiscardBrazier(): void {
    this.brazierRing = this.add.graphics().setDepth(BRAZIER_Y - 5);
    this.drawBrazier(false);

    const zone = this.add.zone(BRAZIER_X, BRAZIER_Y, 96, 80).setInteractive({ useHandCursor: true }).setDepth(BRAZIER_Y + 10);
    zone.on('pointerover', () => {
      this.drawBrazier(true);
      this.callbacks.onTooltip({
        title: 'Forgery Brazier (Discard)',
        body: 'Click or drop a suspected Forged Text here to burn it! Catching fakes earns +60 Prestige and lowers Pressure.',
      });
    });
    zone.on('pointerout', () => {
      this.drawBrazier(false);
      this.callbacks.onTooltip(null);
    });
    zone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      pointer.event?.stopPropagation();
      if (this.screen !== 'playing' || this.modalPaused) return;
      if (this.playerCarriedScroll) {
        this.discardScroll(this.playerCarriedScroll);
        this.playerCarriedScroll = null;
        this.refreshPlayerBadge();
        this.emitHud();
      }
    });

    this.add
      .text(BRAZIER_X, BRAZIER_Y + 32, 'BURN FAKE', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#ffd7b0',
        backgroundColor: 'rgba(65, 22, 16, 0.85)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(BRAZIER_Y + 6);
  }

  private drawBrazier(highlight: boolean): void {
    const g = this.brazierRing;
    g.clear();
    g.fillStyle(highlight ? 0x6b2214 : 0x3b1b15, 0.85);
    g.fillCircle(BRAZIER_X, BRAZIER_Y, 30);
    g.lineStyle(highlight ? 3 : 2, highlight ? 0xffa64d : 0xd4853e, 1);
    g.strokeCircle(BRAZIER_X, BRAZIER_Y, 30);
    // Warm ember glow
    g.fillStyle(0xff6b2b, 0.9);
    g.fillCircle(BRAZIER_X, BRAZIER_Y - 2, 14);
    g.fillStyle(0xffd269, 0.95);
    g.fillCircle(BRAZIER_X, BRAZIER_Y - 5, 7);
  }

  private buildWing(def: SubjectWingDef): void {
    const container = this.add.container(def.x, def.y).setDepth(def.y);

    // Highlight floor plate
    const highlightRing = this.add.graphics();
    container.add(highlightRing);

    // Shelf sprite
    const shelf = this.add.image(0, -10, 'sprite_shelf');
    shelf.setScale(0.54);
    shelf.setOrigin(0.5, 0.5);
    container.add(shelf);

    // Wing nameplate
    const plate = this.add.graphics();
    plate.fillStyle(0x16243b, 0.9);
    plate.fillRoundedRect(-102, -96, 204, 30, 8);
    plate.lineStyle(2, def.accentColor, 1);
    plate.strokeRoundedRect(-102, -96, 204, 30, 8);
    container.add(plate);

    const titleTxt = this.add
      .text(0, -81, def.name.toUpperCase(), {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#f8f1df',
      })
      .setOrigin(0.5);
    container.add(titleTxt);

    // Regional recipe badge below shelf
    const r1 = REGIONS[def.requiredRegions[0]];
    const r2 = REGIONS[def.requiredRegions[1]];
    const statusText = this.add
      .text(0, 74, `Pair: ${r1.shortName} + ${r2.shortName}`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#f7d273',
        backgroundColor: 'rgba(18, 28, 46, 0.88)',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5);
    container.add(statusText);

    // Interactive drop/click hit area
    const hitZone = this.add.zone(0, 0, 210, 170).setInteractive({ useHandCursor: true });
    container.add(hitZone);

    hitZone.on('pointerover', () => {
      this.drawWingHighlight(def.id, true);
      const bt = getBreakthroughForWing(def.id);
      const wing = this.wings.get(def.id)!;
      const status = wing.breakthroughDone
        ? 'Breakthrough unlocked! Mix any 2 different regions of other subjects here for Wildcard bonuses.'
        : `Goal: File authentic ${r1.shortName} + ${r2.shortName} scrolls here to unlock "${bt?.title}".`;
      this.callbacks.onTooltip({
        title: `${def.name} Wing`,
        body: status,
      });
    });

    hitZone.on('pointerout', () => {
      this.drawWingHighlight(def.id, false);
      this.callbacks.onTooltip(null);
    });

    hitZone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      pointer.event?.stopPropagation();
      if (this.screen !== 'playing' || this.modalPaused) return;
      if (this.playerCarriedScroll) {
        const scroll = this.playerCarriedScroll;
        this.playerCarriedScroll = null;
        this.refreshPlayerBadge();
        this.fileScrollInWing(scroll, def.id);
      } else {
        // Walk archivist to wing
        this.playerMoveTarget = { x: def.x + (def.x < WORLD_WIDTH / 2 ? 120 : -120), y: def.y + 30 };
      }
    });

    const runtime: WingRuntime = {
      def,
      scrolls: [],
      breakthroughDone: false,
      container,
      highlightRing,
      statusText,
      slotNodes: [],
    };
    this.wings.set(def.id, runtime);
    this.drawWingHighlight(def.id, false);
  }

  private drawWingHighlight(id: SubjectId, hover: boolean): void {
    const w = this.wings.get(id);
    if (!w) return;
    const g = w.highlightRing;
    g.clear();
    const alpha = hover ? 0.32 : w.breakthroughDone ? 0.2 : 0.12;
    g.fillStyle(w.breakthroughDone ? 0x3ec988 : w.def.accentColor, alpha);
    g.fillRoundedRect(-108, -72, 216, 140, 16);
    g.lineStyle(hover ? 3 : 2, w.breakthroughDone ? 0x5df2a8 : w.def.accentColor, hover ? 0.95 : 0.55);
    g.strokeRoundedRect(-108, -72, 216, 140, 16);
  }

  private buildCopyists(): void {
    const homes = [
      { x: 615, y: 525 },
      { x: 720, y: 545 },
      { x: 825, y: 525 },
    ];
    for (let i = 0; i < homes.length; i++) {
      const h = homes[i];
      const texKey = this.anims.exists('copyist_idle') ? 'copyist_idle__f000' : 'sprite_copyist_static';
      const sprite = this.add.sprite(h.x, h.y, texKey);
      sprite.setDepth(h.y);
      this.playEntityAnim(sprite, 'copyist_idle', 'sprite_copyist_static');

      const badge = this.add.container(h.x, h.y - 78).setDepth(h.y + 20).setVisible(false);
      const scrollIcon = this.add.image(0, 0, 'sprite_scroll').setScale(0.18);
      badge.add(scrollIcon);

      this.copyists.push({
        id: i,
        state: 'idle',
        homeX: h.x,
        homeY: h.y,
        targetShipId: null,
        carrying: null,
        copyTimer: 0,
        sprite,
        badge,
        currentAnim: 'copyist_idle',
      });
    }
  }

  private buildPlayer(): void {
    const texKey = this.anims.exists('archivist_idle') ? 'archivist_idle__f000' : 'sprite_archivist_static';
    this.playerSprite = this.add.sprite(ROTUNDA_X, ROTUNDA_Y, texKey);
    this.playerSprite.setDepth(ROTUNDA_Y);
    this.playEntityAnim(this.playerSprite, 'archivist_idle', 'sprite_archivist_static');

    this.playerCarriedBadge = this.add.container(ROTUNDA_X, ROTUNDA_Y - 96).setDepth(900).setVisible(false);
  }

  private refreshPlayerBadge(): void {
    this.playerCarriedBadge.removeAll(true);
    if (!this.playerCarriedScroll) {
      this.playerCarriedBadge.setVisible(false);
      return;
    }
    const s = this.playerCarriedScroll;
    const reg = REGIONS[s.region];
    const bg = this.add.graphics();
    bg.fillStyle(s.isForgery ? 0x6b1d1d : 0x16243b, 0.94);
    bg.fillRoundedRect(-64, -22, 128, 36, 8);
    bg.lineStyle(2, s.isForgery ? 0xe84c3d : reg.color, 1);
    bg.strokeRoundedRect(-64, -22, 128, 36, 8);

    const icon = this.add.image(-42, -4, 'sprite_scroll').setScale(0.16);
    const txt = this.add
      .text(8, -4, `${reg.shortName}\n${getWingDef(s.subject).shortName}`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#f8f1df',
        align: 'center',
        lineSpacing: -2,
      })
      .setOrigin(0.5);

    this.playerCarriedBadge.add([bg, icon, txt]);
    this.playerCarriedBadge.setVisible(true);
  }

  private setupInput(): void {
    const kb = this.input.keyboard;
    if (kb) {
      this.cursors = kb.createCursorKeys();
      this.keyW = kb.addKey(Phaser.Input.Keyboard.KeyCodes.W);
      this.keyA = kb.addKey(Phaser.Input.Keyboard.KeyCodes.A);
      this.keyS = kb.addKey(Phaser.Input.Keyboard.KeyCodes.S);
      this.keyD = kb.addKey(Phaser.Input.Keyboard.KeyCodes.D);
      this.keyE = kb.addKey(Phaser.Input.Keyboard.KeyCodes.E);
      this.keySpace = kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
      this.keyL = kb.addKey(Phaser.Input.Keyboard.KeyCodes.L);

      this.keyL.on('down', () => {
        if (this.screen === 'playing' && !this.modalPaused) {
          this.hostPublicLecture();
        }
      });

      const handleInteract = () => {
        if (this.screen === 'playing' && !this.modalPaused) {
          this.interactNearby();
        }
      };
      this.keyE.on('down', handleInteract);
      this.keySpace.on('down', handleInteract);
    }

    // Floor click-to-move
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (this.screen !== 'playing' || this.modalPaused) return;
      this.callbacks.audio.unlockAndStartBgm();
      if (currentlyOver.length === 0) {
        const wx = Phaser.Math.Clamp(pointer.worldX, 110, WORLD_WIDTH - 110);
        const wy = Phaser.Math.Clamp(pointer.worldY, 120, 610);
        this.playerMoveTarget = { x: wx, y: wy };
      }
    });

    // Global drag tracking for scrolls
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.draggingScroll && this.dragGhost) {
        this.dragGhost.setPosition(pointer.worldX, pointer.worldY);
      }
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (!this.draggingScroll) return;
      const { scroll, fromWing } = this.draggingScroll;
      this.draggingScroll = null;
      if (this.dragGhost) {
        this.dragGhost.destroy();
        this.dragGhost = null;
      }

      // Check drop on Brazier
      if (Phaser.Math.Distance.Between(pointer.worldX, pointer.worldY, BRAZIER_X, BRAZIER_Y) < 62) {
        this.removeScrollFromOrigin(scroll, fromWing);
        this.discardScroll(scroll);
        this.emitHud();
        return;
      }

      // Check drop on any Subject Wing
      for (const wing of this.wings.values()) {
        if (
          Math.abs(pointer.worldX - wing.def.x) < 118 &&
          Math.abs(pointer.worldY - wing.def.y) < 92
        ) {
          if (fromWing !== wing.def.id) {
            this.removeScrollFromOrigin(scroll, fromWing);
            this.fileScrollInWing(scroll, wing.def.id);
          }
          return;
        }
      }

      // Otherwise treat as click-to-pickup onto Archivist
      if (!fromWing && !this.playerCarriedScroll) {
        this.removeScrollFromOrigin(scroll, undefined);
        this.playerCarriedScroll = scroll;
        scroll.location = 'player';
        this.callbacks.audio.play('scroll', 0.65);
        this.refreshPlayerBadge();
        this.hintText = `Carrying ${REGIONS[scroll.region].shortName} (${getWingDef(scroll.subject).shortName}). Click a Subject Wing or Burn Fake!`;
        this.emitHud();
      }
    });
  }

  private removeScrollFromOrigin(scroll: ScrollInstance, fromWing?: SubjectId): void {
    if (fromWing) {
      const w = this.wings.get(fromWing);
      if (w) {
        w.scrolls = w.scrolls.filter((s) => s.id !== scroll.id);
        this.refreshWingSlots(fromWing);
      }
    } else {
      this.deskScrolls = this.deskScrolls.filter((s) => s.id !== scroll.id);
      this.refreshDeskScrolls();
    }
  }

  // Public lifecycle API
  startNewGame(): void {
    this.callbacks.audio.unlockAndStartBgm();
    this.callbacks.audio.play('click', 0.7);
    if (!this.sceneReady) {
      this.pendingStart = true;
      return;
    }
    if (this.screen === 'gameover') {
      this.pendingStart = true;
      this.scene.restart();
      return;
    }
    this.beginPlay();
  }

  private beginPlay(): void {
    this.screen = 'playing';
    this.modalPaused = false;
    this.paused = false;
    this.pressure = 10;
    this.prestige = 0;
    this.breakthroughsUnlocked = [];
    this.wildcardsUnlocked = 0;
    this.forgeriesDebunked = 0;
    this.victory = false;
    this.endlessMode = false;
    this.lectureCooldown = 0;
    this.shipSpawnTimer = 2.5;
    this.hintText = 'Click a docked ship to send a copyist, then carry or drag scrolls to the Subject Wings!';
    this.emitHud();
  }

  continueEndless(): void {
    this.endlessMode = true;
    this.screen = 'playing';
    this.modalPaused = false;
    this.pressure = Math.min(this.pressure, 30);
    this.hintText = 'Endless Curation Mode! Chase Wildcard Breakthroughs and new Prestige records!';
    this.emitHud();
  }

  setModalPaused(open: boolean): void {
    this.modalPaused = open;
  }

  setPaused(p: boolean): void {
    this.paused = p;
  }

  // Deterministic step for both Phaser update and window.game.sim(seconds)
  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  sim(seconds: number): void {
    const step = 1 / 60;
    let rem = Math.max(0, seconds);
    while (rem > 0.0001) {
      const dt = Math.min(step, rem);
      this.stepSimulation(dt);
      rem -= dt;
    }
  }

  private stepSimulation(dt: number): void {
    this.elapsedTime += dt;
    this.renderAmbientEffects(dt);
    this.renderBeams(dt);

    if (this.paused || this.modalPaused) return;
    if (this.screen !== 'playing') {
      // Gently animate docked ships on title screen
      this.updateShips(dt, false);
      return;
    }

    // Cooldowns
    if (this.lectureCooldown > 0) {
      this.lectureCooldown = Math.max(0, this.lectureCooldown - dt);
    }

    // Player movement
    this.updatePlayer(dt);

    // Copyists
    this.updateCopyists(dt);

    // Merchant ships
    this.updateShips(dt, true);

    // Ship spawning
    this.shipSpawnTimer -= dt;
    if (this.shipSpawnTimer <= 0) {
      this.spawnSmartShip();
      this.shipSpawnTimer = Phaser.Math.FloatBetween(5.2, 7.6);
    }

    // Forged texts in library slowly raise political pressure
    const forgeries = this.countForgeriesInLibrary();
    if (forgeries > 0) {
      this.addPressure(forgeries * 1.45 * dt);
    } else if (this.deskScrolls.length >= 5) {
      // Desk overflowing slowly adds mild pressure
      this.addPressure(0.9 * dt);
    }

    // Periodic HUD refresh
    this.hudSyncTimer += dt;
    if (this.hudSyncTimer >= 0.15) {
      this.hudSyncTimer = 0;
      this.emitHud();
    }
  }

  private updatePlayer(dt: number): void {
    if (this.playerActionTimer > 0) {
      this.playerActionTimer = Math.max(0, this.playerActionTimer - dt);
      if (this.playerActionTimer <= 0) {
        this.playEntityAnim(this.playerSprite, 'archivist_idle', 'sprite_archivist_static');
      }
      this.playerCarriedBadge.setPosition(this.playerSprite.x, this.playerSprite.y - 96);
      return;
    }

    let vx = 0;
    let vy = 0;

    if (this.cursors?.left.isDown || this.keyA?.isDown) vx -= 1;
    if (this.cursors?.right.isDown || this.keyD?.isDown) vx += 1;
    if (this.cursors?.up.isDown || this.keyW?.isDown) vy -= 1;
    if (this.cursors?.down.isDown || this.keyS?.isDown) vy += 1;

    // Hardware gamepad support
    const pads = navigator.getGamepads?.();
    if (pads && pads[0]) {
      const gx = pads[0].axes[0] || 0;
      const gy = pads[0].axes[1] || 0;
      if (Math.abs(gx) > 0.2) vx += gx;
      if (Math.abs(gy) > 0.2) vy += gy;
    }

    if (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05) {
      this.playerMoveTarget = null;
      const len = Math.hypot(vx, vy);
      vx = (vx / len) * ARCHIVIST_SPEED;
      vy = (vy / len) * ARCHIVIST_SPEED;
    } else if (this.playerMoveTarget) {
      const dx = this.playerMoveTarget.x - this.playerSprite.x;
      const dy = this.playerMoveTarget.y - this.playerSprite.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 10) {
        vx = (dx / dist) * ARCHIVIST_SPEED;
        vy = (dy / dist) * ARCHIVIST_SPEED;
      } else {
        this.playerMoveTarget = null;
      }
    }

    const speed = Math.hypot(vx, vy);
    if (speed > 8) {
      this.playerSprite.x = Phaser.Math.Clamp(this.playerSprite.x + vx * dt, 90, WORLD_WIDTH - 90);
      this.playerSprite.y = Phaser.Math.Clamp(this.playerSprite.y + vy * dt, 115, 615);
      this.playerSprite.setDepth(Math.floor(this.playerSprite.y));
      if (vx < -10) this.playerFacingLeft = true;
      else if (vx > 10) this.playerFacingLeft = false;
      this.playerSprite.setFlipX(this.playerFacingLeft);
      this.playEntityAnim(this.playerSprite, 'archivist_walk', 'sprite_archivist_static', speed, 96);
    } else {
      this.playEntityAnim(this.playerSprite, 'archivist_idle', 'sprite_archivist_static');
    }

    this.playerCarriedBadge.setPosition(this.playerSprite.x, this.playerSprite.y - 96);
  }

  private interactNearby(): void {
    const px = this.playerSprite.x;
    const py = this.playerSprite.y;

    // 1. If carrying scroll and near a wing, file it
    if (this.playerCarriedScroll) {
      for (const wing of this.wings.values()) {
        if (Phaser.Math.Distance.Between(px, py, wing.def.x, wing.def.y) < 165) {
          const s = this.playerCarriedScroll;
          this.playerCarriedScroll = null;
          this.refreshPlayerBadge();
          this.fileScrollInWing(s, wing.def.id);
          return;
        }
      }
      if (Phaser.Math.Distance.Between(px, py, BRAZIER_X, BRAZIER_Y) < 110) {
        const s = this.playerCarriedScroll;
        this.playerCarriedScroll = null;
        this.refreshPlayerBadge();
        this.discardScroll(s);
        this.emitHud();
        return;
      }
    } else {
      // 2. If near receiving desk and desk has scrolls, pick up first
      if (Phaser.Math.Distance.Between(px, py, DESK_X, DESK_Y) < 150 && this.deskScrolls.length > 0) {
        const s = this.deskScrolls.shift()!;
        this.playerCarriedScroll = s;
        s.location = 'player';
        this.callbacks.audio.play('scroll', 0.65);
        this.refreshDeskScrolls();
        this.refreshPlayerBadge();
        this.emitHud();
        return;
      }
    }

    // 3. Otherwise dispatch copyist to nearest docked ship
    const docked = this.ships.find((sh) => sh.state === 'docked');
    if (docked) {
      this.dispatchCopyistToShip(docked);
    }
  }

  private spawnSmartShip(): void {
    const occupied = new Set(this.ships.map((s) => s.berthIndex));
    const freeBerths = BERTHS.filter((b) => !occupied.has(b.index));
    if (freeBerths.length === 0) return;

    const berth = Phaser.Utils.Array.GetRandom(freeBerths);

    // Choose scroll intelligently: ~20% forgery (once prestige >= 40), else prioritize regions needed for remaining breakthroughs
    let template: ScrollTemplate;
    if (this.prestige >= 40 && Math.random() < 0.22 && this.countForgeriesInLibrary() < 2) {
      template = Phaser.Utils.Array.GetRandom(FORGED_SCROLLS);
    } else {
      const remaining = BREAKTHROUGHS.filter((b) => !this.breakthroughsUnlocked.includes(b.id));
      if (remaining.length > 0 && Math.random() < 0.72) {
        const targetBt = Phaser.Utils.Array.GetRandom(remaining);
        const wing = this.wings.get(targetBt.wingId);
        const existingRegions = new Set(
          (wing?.scrolls || []).filter((s) => !s.isForgery).map((s) => s.region)
        );
        const missingRegions = targetBt.regions.filter((r) => !existingRegions.has(r));
        const desiredRegion =
          missingRegions.length > 0
            ? Phaser.Utils.Array.GetRandom(missingRegions)
            : Phaser.Utils.Array.GetRandom(targetBt.regions);

        const candidates = AUTHENTIC_SCROLLS.filter(
          (t) => t.subject === targetBt.wingId && t.region === desiredRegion
        );
        template =
          candidates.length > 0
            ? Phaser.Utils.Array.GetRandom(candidates)
            : Phaser.Utils.Array.GetRandom(AUTHENTIC_SCROLLS);
      } else {
        template = Phaser.Utils.Array.GetRandom(AUTHENTIC_SCROLLS);
      }
    }

    this.spawnShip(berth.index, template);
    if (this.screen === 'playing') {
      this.callbacks.audio.play('ship', 0.45);
    }
  }

  private spawnShip(berthIndex: number, template: ScrollTemplate): void {
    const berth = BERTHS[berthIndex];
    const scrollId = `scroll_${++this.scrollCounter}`;
    const scroll: ScrollInstance = {
      id: scrollId,
      templateId: template.templateId,
      title: template.title,
      scholar: template.scholar,
      region: template.region,
      subject: template.subject,
      fact: template.fact,
      isForgery: template.isForgery,
      clue: template.clue,
      location: 'ship',
    };

    const container = this.add.container(berth.x, berth.waterY).setDepth(750);
    const shipSprite = this.add.image(0, 0, 'sprite_ship').setScale(0.55);
    shipSprite.setTint(REGIONS[scroll.region].sailTint);

    // Region & subject banner
    const reg = REGIONS[scroll.region];
    const banner = this.add.graphics();
    banner.fillStyle(0x132036, 0.92);
    banner.fillRoundedRect(-64, -74, 128, 36, 8);
    banner.lineStyle(2, reg.color, 1);
    banner.strokeRoundedRect(-64, -74, 128, 36, 8);

    const lbl = this.add
      .text(0, -56, `${reg.shortName}\n${getWingDef(scroll.subject).shortName}`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11.5px',
        fontStyle: 'bold',
        color: '#f8f1df',
        align: 'center',
        lineSpacing: -2,
      })
      .setOrigin(0.5);

    const patienceArc = this.add.graphics();

    const hit = this.add.zone(0, -10, 145, 130).setInteractive({ useHandCursor: true });
    container.add([shipSprite, banner, lbl, patienceArc, hit]);

    const entity: ShipEntity = {
      id: `ship_${this.scrollCounter}`,
      berthIndex,
      scroll,
      state: 'arriving',
      patience: 26,
      maxPatience: 26,
      container,
      shipSprite,
      patienceArc,
      bobPhase: Math.random() * Math.PI * 2,
    };

    hit.on('pointerover', () => {
      shipSprite.setScale(0.59);
      this.callbacks.onTooltip({
        title: `Merchant Ship from ${reg.originPort}`,
        region: scroll.region,
        body: `Cargo: "${scroll.title}" (${getWingDef(scroll.subject).name}). Click to dispatch a copyist!`,
      });
    });

    hit.on('pointerout', () => {
      shipSprite.setScale(0.55);
      this.callbacks.onTooltip(null);
    });

    hit.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      pointer.event?.stopPropagation();
      if (this.screen !== 'playing' || this.modalPaused) return;
      this.callbacks.audio.unlockAndStartBgm();
      this.dispatchCopyistToShip(entity);
    });

    this.ships.push(entity);
  }

  private dispatchCopyistToShip(ship: ShipEntity): void {
    if (ship.state !== 'docked') return;
    if (this.deskScrolls.length >= 6) {
      this.callbacks.audio.play('warning', 0.6);
      this.spawnFloatingText(DESK_X, DESK_Y - 50, 'Receiving Desk Full!', '#ff7659');
      return;
    }

    const free = this.copyists.find((c) => c.state === 'idle');
    if (!free) {
      this.callbacks.audio.play('warning', 0.55);
      this.spawnFloatingText(ship.container.x, ship.container.y - 60, 'All Copyists Busy!', '#ffd06b');
      return;
    }

    ship.state = 'inspecting';
    free.state = 'to_ship';
    free.targetShipId = ship.id;
    this.callbacks.audio.play('dispatch', 0.68);
    this.spawnFloatingText(free.sprite.x, free.sprite.y - 75, 'Dispatching!', '#f7d273');
    this.emitHud();
  }

  private updateShips(dt: number, tickPatience: boolean): void {
    for (let i = this.ships.length - 1; i >= 0; i--) {
      const sh = this.ships[i];
      const berth = BERTHS[sh.berthIndex];
      sh.bobPhase += dt * 2.4;

      if (sh.state === 'arriving') {
        sh.container.y = Phaser.Math.Linear(sh.container.y, berth.dockY, Math.min(1, dt * 3.2));
        if (Math.abs(sh.container.y - berth.dockY) < 3) {
          sh.container.y = berth.dockY;
          sh.state = 'docked';
        }
      } else if (sh.state === 'docked' || sh.state === 'inspecting') {
        sh.container.y = berth.dockY + Math.sin(sh.bobPhase) * 3.5;
        if (tickPatience && sh.state === 'docked') {
          sh.patience -= dt;
          if (sh.patience <= 0) {
            sh.state = 'departing';
            this.addPressure(11);
            this.callbacks.audio.play('warning', 0.65);
            this.spawnFloatingText(berth.x, berth.dockY - 70, 'Ship Left! +11% Pressure', '#ff6e57');
          }
        }
      } else if (sh.state === 'departing') {
        sh.container.y += 140 * dt;
        sh.container.alpha = Math.max(0, sh.container.alpha - dt * 0.9);
        if (sh.container.y > berth.waterY + 40) {
          sh.container.destroy();
          this.ships.splice(i, 1);
          continue;
        }
      }

      // Draw patience ring
      sh.patienceArc.clear();
      if (sh.state === 'docked') {
        const frac = Phaser.Math.Clamp(sh.patience / sh.maxPatience, 0, 1);
        const col = frac > 0.45 ? 0x4be38a : frac > 0.22 ? 0xf5c542 : 0xff4936;
        sh.patienceArc.lineStyle(4, 0x0f1a2b, 0.7);
        sh.patienceArc.strokeCircle(50, -56, 12);
        sh.patienceArc.lineStyle(4, col, 1);
        sh.patienceArc.beginPath();
        sh.patienceArc.arc(50, -56, 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac, false);
        sh.patienceArc.strokePath();
      } else if (sh.state === 'inspecting') {
        sh.patienceArc.fillStyle(0xf7d273, 0.95);
        sh.patienceArc.fillCircle(50, -56, 7);
      }
    }
  }

  private updateCopyists(dt: number): void {
    for (const c of this.copyists) {
      if (c.state === 'idle') {
        const dx = c.homeX - c.sprite.x;
        const dy = c.homeY - c.sprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 6) {
          c.sprite.x += (dx / dist) * COPYIST_SPEED * dt;
          c.sprite.y += (dy / dist) * COPYIST_SPEED * dt;
          c.sprite.setFlipX(dx < -5);
          c.sprite.setDepth(Math.floor(c.sprite.y));
          this.playEntityAnim(c.sprite, 'copyist_walk', 'sprite_copyist_static', COPYIST_SPEED, 80);
        } else {
          this.playEntityAnim(c.sprite, 'copyist_idle', 'sprite_copyist_static');
        }
        c.badge.setVisible(false);
        continue;
      }

      if (c.state === 'to_ship') {
        const ship = this.ships.find((s) => s.id === c.targetShipId);
        if (!ship || ship.state === 'departing') {
          c.state = 'idle';
          c.targetShipId = null;
          continue;
        }
        const berth = BERTHS[ship.berthIndex];
        const dx = berth.pierX - c.sprite.x;
        const dy = berth.pierTopY - c.sprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 10) {
          c.sprite.x += (dx / dist) * COPYIST_SPEED * dt;
          c.sprite.y += (dy / dist) * COPYIST_SPEED * dt;
          c.sprite.setFlipX(dx < -5);
          c.sprite.setDepth(Math.floor(c.sprite.y));
          this.playEntityAnim(c.sprite, 'copyist_walk', 'sprite_copyist_static', COPYIST_SPEED, 80);
        } else {
          c.state = 'copying';
          c.copyTimer = 0.85;
          this.playEntityAnim(c.sprite, 'copyist_idle', 'sprite_copyist_static');
          this.callbacks.audio.play('scroll', 0.55);
          this.spawnFloatingText(c.sprite.x, c.sprite.y - 68, 'Copying Scroll...', '#ffe596');
        }
      } else if (c.state === 'copying') {
        c.copyTimer -= dt;
        if (c.copyTimer <= 0) {
          const ship = this.ships.find((s) => s.id === c.targetShipId);
          if (ship) {
            c.carrying = ship.scroll;
            c.carrying.location = 'copyist';
            ship.state = 'departing';
          }
          c.targetShipId = null;
          c.state = 'to_desk';
        }
      } else if (c.state === 'to_desk') {
        const tx = DESK_X + (c.id - 1) * 40;
        const ty = DESK_Y + 60;
        const dx = tx - c.sprite.x;
        const dy = ty - c.sprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 10) {
          c.sprite.x += (dx / dist) * COPYIST_SPEED * dt;
          c.sprite.y += (dy / dist) * COPYIST_SPEED * dt;
          c.sprite.setFlipX(dx < -5);
          c.sprite.setDepth(Math.floor(c.sprite.y));
          this.playEntityAnim(c.sprite, 'copyist_walk', 'sprite_copyist_static', COPYIST_SPEED, 80);
          c.badge.setPosition(c.sprite.x, c.sprite.y - 78).setVisible(true);
        } else {
          if (c.carrying) {
            this.deliverScrollToDesk(c.carrying);
            c.carrying = null;
          }
          c.badge.setVisible(false);
          c.state = 'idle';
          this.emitHud();
        }
      }
    }
  }

  private deliverScrollToDesk(scroll: ScrollInstance): void {
    scroll.location = 'desk';
    this.deskScrolls.push(scroll);
    this.callbacks.audio.play('catalog', 0.55);
    this.refreshDeskScrolls();

    if (scroll.isForgery) {
      this.spawnFloatingText(DESK_X, DESK_Y - 58, 'Suspicious Scroll Arrived!', '#ff9671');
      this.hintText = 'Inspect scrolls carefully! Burn suspected fakes at the Brazier or host a Public Lecture.';
    } else {
      this.spawnFloatingText(DESK_X, DESK_Y - 58, `${REGIONS[scroll.region].shortName} Scroll Ready!`, '#9ef5c7');
      this.hintText = 'Click or drag scrolls from the Receiving Desk into a Subject Wing!';
    }
    this.emitHud();
  }

  private refreshDeskScrolls(): void {
    for (const node of this.deskScrollNodes) {
      node.destroy();
    }
    this.deskScrollNodes = [];

    const count = this.deskScrolls.length;
    const spacing = 74;
    const startX = DESK_X - ((count - 1) * spacing) / 2;

    this.deskScrolls.forEach((scroll, idx) => {
      const sx = startX + idx * spacing;
      const sy = DESK_Y - 38;
      const node = this.createScrollChip(scroll, sx, sy, undefined);
      this.deskScrollNodes.push(node);
    });
  }

  private createScrollChip(
    scroll: ScrollInstance,
    x: number,
    y: number,
    fromWing?: SubjectId
  ): Phaser.GameObjects.Container {
    const reg = REGIONS[scroll.region];
    const node = this.add.container(x, y).setDepth(700);

    const card = this.add.graphics();
    const borderCol = scroll.isForgery ? 0xc75436 : reg.color;
    card.fillStyle(scroll.isForgery ? 0xf6dfd4 : 0xfbf2dc, 0.96);
    card.fillRoundedRect(-32, -26, 64, 52, 9);
    card.lineStyle(2.5, borderCol, 1);
    card.strokeRoundedRect(-32, -26, 64, 52, 9);

    const icon = this.add.image(0, -8, 'sprite_scroll').setScale(0.18);
    if (scroll.isForgery) {
      icon.setTint(0xffcab8);
    }

    const tag = this.add
      .text(0, 14, `${reg.shortName.slice(0, 3).toUpperCase()}·${getWingDef(scroll.subject).shortName.slice(0, 3).toUpperCase()}`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#1b263b',
      })
      .setOrigin(0.5);

    const hit = this.add.zone(0, 0, 68, 56).setInteractive({ useHandCursor: true });
    node.add([card, icon, tag, hit]);

    hit.on('pointerover', () => {
      node.setScale(1.08);
      const clueText = scroll.isForgery && scroll.clue ? ` ⚠ ${scroll.clue}` : '';
      this.callbacks.onTooltip({
        title: `${scroll.title} — ${scroll.scholar}`,
        region: scroll.region,
        body: `[${getWingDef(scroll.subject).name}] ${scroll.fact}${clueText}`,
      });
    });

    hit.on('pointerout', () => {
      node.setScale(1);
      this.callbacks.onTooltip(null);
    });

    hit.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      pointer.event?.stopPropagation();
      if (this.screen !== 'playing' || this.modalPaused) return;
      this.callbacks.audio.unlockAndStartBgm();
      this.startScrollDrag(scroll, pointer.worldX, pointer.worldY, fromWing);
    });

    return node;
  }

  private startScrollDrag(
    scroll: ScrollInstance,
    wx: number,
    wy: number,
    fromWing?: SubjectId
  ): void {
    this.draggingScroll = { scroll, fromWing };
    const ghost = this.add.container(wx, wy).setDepth(980);
    const reg = REGIONS[scroll.region];
    const bg = this.add.graphics();
    bg.fillStyle(0x16243b, 0.92);
    bg.fillRoundedRect(-44, -22, 88, 44, 9);
    bg.lineStyle(2, reg.color, 1);
    bg.strokeRoundedRect(-44, -22, 88, 44, 9);
    const icon = this.add.image(-24, 0, 'sprite_scroll').setScale(0.16);
    const txt = this.add
      .text(12, 0, reg.shortName, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#f8f1df',
      })
      .setOrigin(0.5);
    ghost.add([bg, icon, txt]);
    this.dragGhost = ghost;
    this.callbacks.audio.play('scroll', 0.5);
  }

  private fileScrollInWing(scroll: ScrollInstance, wingId: SubjectId): void {
    const wing = this.wings.get(wingId);
    if (!wing) return;

    // Keep max 3 cubbies per wing (rotate oldest out if full)
    if (wing.scrolls.length >= 3) {
      wing.scrolls.shift();
    }

    scroll.location = 'wing';
    scroll.wingId = wingId;
    wing.scrolls.push(scroll);
    this.refreshWingSlots(wingId);

    if (scroll.isForgery) {
      this.addPressure(8);
      this.callbacks.audio.play('warning', 0.65);
      this.spawnFloatingText(wing.def.x, wing.def.y - 65, 'Forged Text Shelved! +8% Pressure', '#ff644e');
      this.hintText = 'A Forged Text is polluting a wing! Host a Public Lecture [L] or drag it to the Brazier!';
      this.emitHud();
      return;
    }

    // Authentic scroll filed!
    const matchesSubject = scroll.subject === wingId;
    this.addPrestige(matchesSubject ? 45 : 30);
    this.addPressure(-3);
    this.callbacks.audio.play('catalog', 0.72);
    this.spawnFloatingText(
      wing.def.x,
      wing.def.y - 68,
      matchesSubject ? '+45 Prestige!' : '+30 Wildcard Mix!',
      '#8ff5c1'
    );

    // Check for Breakthrough or Wildcard!
    this.checkWingSynthesis(wingId);
    this.emitHud();
  }

  private refreshWingSlots(wingId: SubjectId): void {
    const wing = this.wings.get(wingId);
    if (!wing) return;

    for (const n of wing.slotNodes) {
      n.destroy();
    }
    wing.slotNodes = [];

    const offsets = [-68, 0, 68];
    wing.scrolls.forEach((scroll, i) => {
      const sx = wing.def.x + offsets[i];
      const sy = wing.def.y + 34;
      const chip = this.createScrollChip(scroll, sx, sy, wingId);
      wing.slotNodes.push(chip);
    });
  }

  private checkWingSynthesis(wingId: SubjectId): void {
    const wing = this.wings.get(wingId);
    if (!wing) return;

    // Forged texts block synthesis in this wing
    if (wing.scrolls.some((s) => s.isForgery)) {
      return;
    }

    const authentic = wing.scrolls.filter((s) => !s.isForgery);
    const bt = getBreakthroughForWing(wingId);

    // 1. Check Major Hellenistic Breakthrough
    if (bt && !wing.breakthroughDone) {
      const [reqA, reqB] = bt.regions;
      const hasA = authentic.some((s) => s.region === reqA);
      const hasB = authentic.some((s) => s.region === reqB);
      if (hasA && hasB) {
        wing.breakthroughDone = true;
        this.breakthroughsUnlocked.push(bt.id);
        this.addPrestige(bt.prestigeBonus);
        this.addPressure(-16);

        // Clear the consumed scrolls from wing
        wing.scrolls = [];
        this.refreshWingSlots(wingId);
        wing.statusText.setText('✓ BREAKTHROUGH UNLOCKED');
        wing.statusText.setColor('#7effb6');
        this.drawWingHighlight(wingId, false);

        // Add permanent glowing scholar-connection beam to Central Rotunda!
        this.beams.push({
          fromX: wing.def.x,
          fromY: wing.def.y,
          toX: ROTUNDA_X,
          toY: ROTUNDA_Y,
          color: 0xf7d273,
          life: 9999,
          maxLife: 9999,
          permanent: true,
        });

        // Archivist celebratory gesture
        this.triggerArchivistLecturePose();
        this.callbacks.audio.play('breakthrough', 0.85);
        this.cameras.main.flash(360, 255, 238, 175, false);

        this.callbacks.onDiscovery({
          title: bt.title,
          kicker: `Hellenistic Breakthrough (${this.breakthroughsUnlocked.length} / ${BREAKTHROUGHS.length})`,
          regions: bt.regions,
          fact: bt.fact,
          prestigeBonus: bt.prestigeBonus,
          isWildcard: false,
        });

        if (this.breakthroughsUnlocked.length >= BREAKTHROUGHS.length && !this.endlessMode) {
          this.victory = true;
          this.screen = 'gameover';
          this.saveBestPrestige();
        }
        return;
      }
    }

    // 2. Check Optional Wildcard Breakthrough (2 authentic scrolls of different regions with at least one mismatched subject!)
    if (authentic.length >= 2) {
      const mismatched = authentic.some((s) => s.subject !== wingId);
      const uniqueRegions = Array.from(new Set(authentic.map((s) => s.region)));
      if (mismatched && uniqueRegions.length >= 2) {
        const wc = WILDCARDS[this.wildcardsUnlocked % WILDCARDS.length];
        this.wildcardsUnlocked += 1;
        this.addPrestige(wc.prestigeBonus);
        this.addPressure(-10);

        wing.scrolls = [];
        this.refreshWingSlots(wingId);

        this.beams.push({
          fromX: wing.def.x,
          fromY: wing.def.y,
          toX: ROTUNDA_X,
          toY: ROTUNDA_Y,
          color: 0x4de8e8,
          life: 4.5,
          maxLife: 4.5,
          permanent: false,
        });

        this.triggerArchivistLecturePose();
        this.callbacks.audio.play('wildcard', 0.8);

        this.callbacks.onDiscovery({
          title: wc.title,
          kicker: 'Wildcard Cross-Wing Breakthrough!',
          regions: uniqueRegions.slice(0, 2) as RegionId[],
          fact: wc.fact,
          prestigeBonus: wc.prestigeBonus,
          isWildcard: true,
        });
      }
    }
  }

  private discardScroll(scroll: ScrollInstance): void {
    if (scroll.isForgery) {
      this.forgeriesDebunked += 1;
      this.addPrestige(60);
      this.addPressure(-8);
      this.callbacks.audio.play('forgery', 0.78);
      this.spawnFloatingText(BRAZIER_X, BRAZIER_Y - 45, 'Forgery Burned! +60 Prestige', '#7effb6');
    } else {
      this.addPrestige(-10);
      this.callbacks.audio.play('warning', 0.55);
      this.spawnFloatingText(BRAZIER_X, BRAZIER_Y - 45, 'Authentic Scroll Lost! -10', '#ff9d76');
    }
  }

  hostPublicLecture(): boolean {
    if (this.screen !== 'playing' || this.modalPaused || this.lectureCooldown > 0.1) {
      return false;
    }

    this.lectureCooldown = LECTURE_COOLDOWN;
    this.triggerArchivistLecturePose();
    this.callbacks.audio.play('lecture', 0.85);

    // Expanding golden shockwave
    this.lecturePulseRadius = 30;
    this.lecturePulseAlpha = 1;

    let purged = 0;

    // Purge forged scrolls from Receiving Desk
    const keptDesk: ScrollInstance[] = [];
    for (const s of this.deskScrolls) {
      if (s.isForgery) {
        purged += 1;
      } else {
        keptDesk.push(s);
      }
    }
    this.deskScrolls = keptDesk;
    this.refreshDeskScrolls();

    // Purge forged scroll if carried
    if (this.playerCarriedScroll?.isForgery) {
      purged += 1;
      this.playerCarriedScroll = null;
      this.refreshPlayerBadge();
    }

    // Purge forged scrolls from all wings
    for (const [id, w] of this.wings.entries()) {
      const before = w.scrolls.length;
      w.scrolls = w.scrolls.filter((s) => !s.isForgery);
      const removed = before - w.scrolls.length;
      if (removed > 0) {
        purged += removed;
        this.refreshWingSlots(id);
        this.spawnFloatingText(w.def.x, w.def.y - 50, `Debunked ${removed} Forgery!`, '#ffd76b');
      }
    }

    this.forgeriesDebunked += purged;
    const bonus = 35 + purged * 75;
    this.addPrestige(bonus);
    this.addPressure(-(20 + purged * 6));

    this.spawnFloatingText(
      ROTUNDA_X,
      ROTUNDA_Y - 70,
      purged > 0 ? `Public Lecture! ${purged} Fake(s) Debunked (+${bonus})` : `Public Lecture! Patronage Restored (+${bonus})`,
      '#ffe580'
    );
    this.emitHud();
    return true;
  }

  private triggerArchivistLecturePose(): void {
    this.playerActionTimer = 0.85;
    this.playEntityAnim(this.playerSprite, 'archivist_lecture', 'sprite_archivist_static');
  }

  private countForgeriesInLibrary(): number {
    let count = this.deskScrolls.filter((s) => s.isForgery).length;
    if (this.playerCarriedScroll?.isForgery) count += 1;
    for (const w of this.wings.values()) {
      count += w.scrolls.filter((s) => s.isForgery).length;
    }
    return count;
  }

  private addPrestige(delta: number): void {
    this.prestige = Math.max(0, this.prestige + delta);
    if (this.prestige > this.bestPrestige) {
      this.bestPrestige = this.prestige;
    }
  }

  private saveBestPrestige(): void {
    saveState('scrolls_of_alexandria_stats', { bestPrestige: this.bestPrestige }).catch(() => {});
  }

  private addPressure(delta: number): void {
    this.pressure = Phaser.Math.Clamp(this.pressure + delta, 0, 100);
    if (this.pressure >= 100 && this.screen === 'playing') {
      this.victory = false;
      this.screen = 'gameover';
      this.callbacks.audio.play('warning', 0.9);
      this.saveBestPrestige();
      this.emitHud();
    }
  }

  private renderAmbientEffects(dt: number): void {
    // Gentle Mediterranean water shimmer
    const wg = this.waveGraphics;
    wg.clear();
    wg.lineStyle(2, 0xcdf6ff, 0.34);
    for (let i = 0; i < 12; i++) {
      const y = 695 + (i % 4) * 42;
      const x = ((i * 155 + this.elapsedTime * 18) % (WORLD_WIDTH + 120)) - 60;
      const len = 34 + Math.sin(this.elapsedTime * 2 + i) * 12;
      wg.lineBetween(x, y, x + len, y);
    }

    // Sunlit golden dust motes drifting diagonally
    const mg = this.moteGraphics;
    mg.clear();
    for (const m of this.dustMotes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.x > WORLD_WIDTH) m.x = 0;
      if (m.y > 620) m.y = 10;
      const pulse = m.a * (0.65 + 0.35 * Math.sin(this.elapsedTime * 2.2 + m.x * 0.02));
      mg.fillStyle(0xffe9a3, pulse);
      mg.fillCircle(m.x, m.y, m.r);
    }
  }

  private renderBeams(dt: number): void {
    const g = this.beamGraphics;
    g.clear();

    // Expanding Public Lecture shockwave
    if (this.lecturePulseAlpha > 0.01) {
      this.lecturePulseRadius += 720 * dt;
      this.lecturePulseAlpha = Math.max(0, this.lecturePulseAlpha - dt * 1.15);
      g.lineStyle(6, 0xffdf78, this.lecturePulseAlpha);
      g.strokeCircle(ROTUNDA_X, ROTUNDA_Y, this.lecturePulseRadius);
      g.lineStyle(2, 0xffffff, this.lecturePulseAlpha * 0.7);
      g.strokeCircle(ROTUNDA_X, ROTUNDA_Y, this.lecturePulseRadius * 0.92);
    }

    // Glowing scholar-connection lines
    for (let i = this.beams.length - 1; i >= 0; i--) {
      const b = this.beams[i];
      if (!b.permanent) {
        b.life -= dt;
        if (b.life <= 0) {
          this.beams.splice(i, 1);
          continue;
        }
      }
      const alpha = b.permanent ? 0.65 + 0.2 * Math.sin(this.elapsedTime * 3.5) : Math.min(1, b.life / 1.5);
      g.lineStyle(8, b.color, alpha * 0.28);
      g.lineBetween(b.fromX, b.fromY, b.toX, b.toY);
      g.lineStyle(3, b.color, alpha * 0.9);
      g.lineBetween(b.fromX, b.fromY, b.toX, b.toY);

      // Travelling luminous spark along beam
      const t = (this.elapsedTime * 0.55 + i * 0.33) % 1;
      const sx = Phaser.Math.Linear(b.fromX, b.toX, t);
      const sy = Phaser.Math.Linear(b.fromY, b.toY, t);
      g.fillStyle(0xffffff, alpha);
      g.fillCircle(sx, sy, 5);
    }
  }

  private spawnFloatingText(x: number, y: number, message: string, color: string): void {
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        stroke: '#141c2b',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(950);

    this.tweens.add({
      targets: txt,
      y: y - 44,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private emitHud(): void {
    if (!this.callbacks) return;
    this.callbacks.onHudUpdate({
      screen: this.screen,
      pressure: this.pressure,
      prestige: this.prestige,
      bestPrestige: this.bestPrestige,
      breakthroughsUnlocked: [...this.breakthroughsUnlocked],
      wildcardsUnlocked: this.wildcardsUnlocked,
      forgeriesDebunked: this.forgeriesDebunked,
      forgeriesInLibrary: this.countForgeriesInLibrary(),
      copyistsAvailable: this.copyists.filter((c) => c.state === 'idle').length,
      copyistsTotal: this.copyists.length,
      lectureCooldown: this.lectureCooldown,
      lectureMaxCooldown: LECTURE_COOLDOWN,
      carriedScroll: this.playerCarriedScroll,
      victory: this.victory,
      endlessMode: this.endlessMode,
      hint: this.hintText,
    });
  }

  getDebugState(): GameStateDebug {
    return {
      screen: this.screen,
      score: this.prestige,
      lives: Math.max(0, Math.ceil((100 - this.pressure) / 25)),
      pressure: Math.round(this.pressure),
      breakthroughs: this.breakthroughsUnlocked.length,
      wildcards: this.wildcardsUnlocked,
      forgeriesDebunked: this.forgeriesDebunked,
      copyistsAvailable: this.copyists.filter((c) => c.state === 'idle').length,
      shipsDocked: this.ships.filter((s) => s.state === 'docked').length,
      deskScrolls: this.deskScrolls.length,
      player: {
        x: Math.round(this.playerSprite?.x ?? ROTUNDA_X),
        y: Math.round(this.playerSprite?.y ?? ROTUNDA_Y),
        carrying: this.playerCarriedScroll?.title ?? null,
      },
      victory: this.victory,
    };
  }
}
