import Phaser from 'phaser';
import { initAudio, playSfx, sound } from './audio';
import { HudController } from './hud';
import {
  buildAdjacency,
  COSTS,
  findBestPath,
  HORSE_STAMINA_RADIUS,
  MAP_EDGES,
  MAP_NODES,
  PROSPERITY_GOAL,
  REGION_CENTERS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from './mapData';
import {
  BanditEntity,
  BlizzardState,
  CourierEntity,
  DispatchType,
  GameScreen,
  HudSnapshot,
  RegionId,
  RepairCrewEntity,
  SeasonName,
  StationState,
} from './types';

const SEASONS: SeasonName[] = ['Spring', 'Summer', 'Autumn', 'Winter'];
const SEASON_DURATION = 32; // seconds per season

interface NodeVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  siteRing: Phaser.GameObjects.Graphics;
  bars: Phaser.GameObjects.Graphics;
  label: Phaser.GameObjects.Text;
  warnText: Phaser.GameObjects.Text;
}

interface CourierVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  badge: Phaser.GameObjects.Text;
}

interface DustPuff {
  x: number;
  y: number;
  r: number;
  alpha: number;
  color: number;
}

interface SnowFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

export class YamScene extends Phaser.Scene {
  private screen: GameScreen = 'title';
  private silver = 160;
  private prosperity = 0;
  private mandate = 100;
  private seasonIndex = 0;
  private year = 1;
  private seasonTimer = 0;
  private deliveredCount = 0;
  private missedCount = 0;
  private paused = false;
  private speedMultiplier = 1;
  private tutorialStep = 0;
  private endlessMode = false;

  private nodes = new Map<string, StationState>();
  private adjacency = buildAdjacency();
  private couriers: CourierEntity[] = [];
  private repairCrews: RepairCrewEntity[] = [];
  private bandits: BanditEntity[] = [];
  private blizzard: BlizzardState = {
    active: false,
    region: 'east',
    x: 1185,
    y: 470,
    radius: 310,
    timeLeft: 0,
    duration: 14,
  };

  private selectedNodeId: string | null = null;
  private hoveredNodeId: string | null = null;
  private selectedBanditId: string | null = null;

  private nextCourierId = 1;
  private nextCrewId = 1;
  private nextBanditId = 1;
  private dispatchSpawnTimer = 2.0;
  private banditSpawnTimer = 18.0;
  private blizzardCooldown = 14.0;
  private dustTimer = 0;
  private hudSyncTimer = 0;
  private pulseTime = 0;

  // Display objects recreated each create()
  private roadGfx!: Phaser.GameObjects.Graphics;
  private rangeGfx!: Phaser.GameObjects.Graphics;
  private particleGfx!: Phaser.GameObjects.Graphics;
  private weatherGfx!: Phaser.GameObjects.Graphics;
  private nodeVisuals = new Map<string, NodeVisual>();
  private courierVisuals = new Map<string, CourierVisual>();
  private crewVisuals = new Map<string, Phaser.GameObjects.Image>();
  private banditVisuals = new Map<string, Phaser.GameObjects.Container>();
  private dustPuffs: DustPuff[] = [];
  private snowFlakes: SnowFlake[] = [];

  private hud!: HudController;

  constructor() {
    super({ key: 'YamScene' });
  }

  public preload(): void {
    this.load.image('steppe_map', 'assets/backgrounds/steppe_map.png');
    this.load.image('hub_capital', 'assets/sprites/hub_capital.png');
    this.load.image('hub_city', 'assets/sprites/hub_city.png');
    this.load.image('yam_station', 'assets/sprites/yam_station.png');
    this.load.image('courier_rider', 'assets/sprites/courier_rider.png');
    this.load.image('caravan_wagon', 'assets/sprites/caravan_wagon.png');
    this.load.image('repair_crew', 'assets/sprites/repair_crew.png');
    this.load.image('bandit_raider', 'assets/sprites/bandit_raider.png');
  }

  public init(): void {
    this.resetSimulation('title');
  }

  public create(): void {
    this.nodeVisuals.clear();
    this.courierVisuals.clear();
    this.crewVisuals.clear();
    this.banditVisuals.clear();
    this.dustPuffs = [];
    this.snowFlakes = Array.from({ length: 75 }, () => ({
      x: Math.random() * WORLD_WIDTH,
      y: Math.random() * WORLD_HEIGHT,
      vx: -95 - Math.random() * 65,
      vy: 45 + Math.random() * 40,
      size: 2 + Math.random() * 2.5,
    }));

    // Steppe panorama backdrop
    const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'steppe_map');
    bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
    bg.setDepth(0);

    // Subtle warm cartographic vignette border
    const border = this.add.graphics().setDepth(1);
    border.lineStyle(4, 0x6b4a26, 0.55);
    border.strokeRect(4, 4, WORLD_WIDTH - 8, WORLD_HEIGHT - 8);

    // Road, range, and dust layers
    this.roadGfx = this.add.graphics().setDepth(2);
    this.rangeGfx = this.add.graphics().setDepth(3);
    this.particleGfx = this.add.graphics().setDepth(4);

    // Create interactive map nodes
    this.createNodeVisuals();

    // Weather overlay layer
    this.weatherGfx = this.add.graphics().setDepth(30);

    // Click empty steppe to clear selection
    this.input.on('pointerdown', (_ptr: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (this.screen !== 'playing') return;
      if (currentlyOver.length === 0) {
        this.selectedNodeId = null;
        this.selectedBanditId = null;
        this.syncHud();
      }
    });

    // Bind HUD once
    if (!this.hud) {
      this.hud = new HudController({
        onStart: () => this.startGame(),
        onRestart: () => this.restartGame(),
        onContinueEndless: () => {
          this.endlessMode = true;
          this.screen = 'playing';
          this.paused = false;
          playSfx('click', 0.5);
          this.syncHud();
        },
        onTogglePause: () => {
          this.paused = !this.paused;
          playSfx('click', 0.45);
          this.syncHud();
        },
        onToggleSpeed: () => {
          this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
          playSfx('click', 0.45);
          this.syncHud();
        },
        onToggleMute: () => {
          sound.toggleMute();
          this.syncHud();
        },
        onDismissHint: () => {
          this.tutorialStep = 3;
          playSfx('click', 0.35);
        },
        onCloseInspector: () => {
          this.selectedNodeId = null;
          this.selectedBanditId = null;
          this.syncHud();
        },
        onBuildStation: (id) => this.buildStation(id),
        onRestockFodder: (id) => this.restockFodder(id),
        onStokeWarmth: (id) => this.stokeWarmth(id),
        onDispatchRepair: (id) => this.dispatchRepairCrew(id),
        onUpgradeStation: (id) => this.upgradeStation(id),
        onIssuePaiza: (cid) => this.issuePaiza(cid),
        onFocusCourier: (cid) => this.focusCourier(cid),
        onPatrolBandit: (bid) => this.patrolBandit(bid),
      });
    }

    // Keyboard shortcuts
    this.input.keyboard?.on('keydown-SPACE', () => {
      if (this.screen === 'title') {
        this.startGame();
      } else if (this.screen === 'playing') {
        this.paused = !this.paused;
        this.syncHud();
      }
    });
    this.input.keyboard?.on('keydown-ENTER', () => {
      if (this.screen === 'title') {
        this.startGame();
      }
    });

    // Responsive camera framing
    this.handleResize(this.scale.gameSize);
    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.scale.off('resize', this.handleResize, this);
    });

    // Spawn 2 ambient couriers so the title screen is alive with motion
    this.spawnDispatch('decree', 'karakorum', 'samarkand');
    this.spawnDispatch('caravan', 'tabriz', 'samarkand');

    this.drawRoads();
    this.syncHud();
    this.publishWindowState();
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    const cam = this.cameras?.main;
    if (!cam) return;
    const w = Math.max(1, gameSize.width);
    const h = Math.max(1, gameSize.height);
    const zoom = Math.min(w / WORLD_WIDTH, h / WORLD_HEIGHT);
    cam.setZoom(zoom);
    cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
  }

  private resetSimulation(targetScreen: GameScreen): void {
    this.screen = targetScreen;
    this.silver = 160;
    this.prosperity = 0;
    this.mandate = 100;
    this.seasonIndex = 0;
    this.year = 1;
    this.seasonTimer = 0;
    this.deliveredCount = 0;
    this.missedCount = 0;
    this.paused = false;
    this.speedMultiplier = 1;
    this.tutorialStep = 0;
    this.endlessMode = false;
    this.selectedNodeId = null;
    this.hoveredNodeId = null;
    this.selectedBanditId = null;
    this.dispatchSpawnTimer = 2.5;
    this.banditSpawnTimer = 18.0;
    this.blizzardCooldown = 14.0;
    this.blizzard.active = false;

    this.nodes.clear();
    for (const cfg of MAP_NODES) {
      const built = Boolean(cfg.startBuilt);
      this.nodes.set(cfg.id, {
        id: cfg.id,
        name: cfg.name,
        subtitle: cfg.subtitle,
        x: cfg.x,
        y: cfg.y,
        kind: cfg.kind,
        region: cfg.region,
        built,
        level: 1,
        fodder: built ? 100 : 0,
        maxFodder: 100,
        warmth: built ? 100 : 0,
        underBlizzard: false,
        repairIncoming: false,
      });
    }

    this.couriers = [];
    this.repairCrews = [];
    this.bandits = [];
  }

  public startGame(): void {
    void initAudio();
    playSfx('decree', 0.65);
    this.clearDynamicVisuals();
    this.resetSimulation('playing');
    this.hud?.resetTutorialVisibility();

    // Opening dispatches: one decree from Karakorum -> Sarai, one caravan Tabriz -> Karakorum
    this.spawnDispatch('decree', 'karakorum', 'sarai');
    this.spawnDispatch('caravan', 'tabriz', 'samarkand');
    this.selectedNodeId = 'dzungaria'; // pre-highlight Dzungaria Pass for instant first action!

    this.refreshAllNodeVisuals();
    this.drawRoads();
    this.syncHud();
    this.publishWindowState();
  }

  public restartGame(): void {
    this.startGame();
  }

  private clearDynamicVisuals(): void {
    for (const v of this.courierVisuals.values()) v.container.destroy();
    this.courierVisuals.clear();
    for (const v of this.crewVisuals.values()) v.destroy();
    this.crewVisuals.clear();
    for (const v of this.banditVisuals.values()) v.destroy();
    this.banditVisuals.clear();
  }

  private createNodeVisuals(): void {
    for (const node of this.nodes.values()) {
      const container = this.add.container(node.x, node.y).setDepth(10);
      const siteRing = this.add.graphics();

      const texKey =
        node.kind === 'capital' ? 'hub_capital' : node.kind === 'hub' ? 'hub_city' : 'yam_station';
      const sprite = this.add.image(0, 0, texKey);
      const targetSize = node.kind === 'capital' ? 98 : node.kind === 'hub' ? 86 : 70;
      sprite.setDisplaySize(targetSize, targetSize);

      const bars = this.add.graphics();

      const label = this.add
        .text(0, targetSize * 0.52 + 8, node.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: node.kind === 'yam' ? '15px' : '18px',
          fontStyle: 'bold',
          color: node.kind === 'yam' ? '#fff2d2' : '#ffe28a',
          backgroundColor: 'rgba(28, 18, 10, 0.78)',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5, 0);

      const warnText = this.add
        .text(0, -targetSize * 0.56 - 10, '', {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#fff4e0',
          backgroundColor: 'rgba(176, 38, 28, 0.92)',
          padding: { x: 5, y: 1 },
        })
        .setOrigin(0.5, 1)
        .setVisible(false);

      container.add([siteRing, sprite, bars, label, warnText]);
      container.setSize(targetSize + 18, targetSize + 18);
      container.setInteractive({ useHandCursor: true });

      container.on('pointerover', () => {
        this.hoveredNodeId = node.id;
      });
      container.on('pointerout', () => {
        if (this.hoveredNodeId === node.id) this.hoveredNodeId = null;
      });
      container.on('pointerdown', () => {
        if (this.screen !== 'playing') return;
        this.selectedBanditId = null;
        this.selectedNodeId = node.id;
        playSfx('click', 0.45);
        this.syncHud();
      });

      this.nodeVisuals.set(node.id, { container, sprite, siteRing, bars, label, warnText });
    }
    this.refreshAllNodeVisuals();
  }

  private refreshAllNodeVisuals(): void {
    for (const node of this.nodes.values()) {
      this.refreshNodeVisual(node);
    }
  }

  private refreshNodeVisual(node: StationState): void {
    const vis = this.nodeVisuals.get(node.id);
    if (!vis) return;

    vis.siteRing.clear();
    vis.bars.clear();

    const isSelected = this.selectedNodeId === node.id;
    const isHovered = this.hoveredNodeId === node.id;

    if (node.kind === 'yam' && !node.built) {
      vis.sprite.setVisible(false);
      // Draw dashed golden buildable Yam site marker
      const pulse = 1 + Math.sin(this.pulseTime * 3.5) * 0.08;
      const r = 24 * pulse;
      vis.siteRing.fillStyle(0x2d1e12, 0.62);
      vis.siteRing.fillCircle(0, 0, r);
      vis.siteRing.lineStyle(isSelected ? 3.5 : 2.5, isSelected || isHovered ? 0xffe68a : 0xe5b34b, 0.95);
      vis.siteRing.strokeCircle(0, 0, r);
      // Plus sign inside
      vis.siteRing.lineStyle(3, 0xffe68a, 0.95);
      vis.siteRing.beginPath();
      vis.siteRing.moveTo(-8, 0);
      vis.siteRing.lineTo(8, 0);
      vis.siteRing.moveTo(0, -8);
      vis.siteRing.lineTo(0, 8);
      vis.siteRing.strokePath();
      vis.warnText.setVisible(false);
      return;
    }

    vis.sprite.setVisible(true);

    if (isSelected || isHovered) {
      const r = node.kind === 'capital' ? 54 : node.kind === 'hub' ? 48 : 38;
      vis.siteRing.lineStyle(isSelected ? 3.5 : 2, 0xffe49b, isSelected ? 0.95 : 0.65);
      vis.siteRing.strokeCircle(0, 0, r);
    }

    if (node.kind === 'yam' && node.built) {
      // Draw Fodder & Warmth bars directly below yurt
      const barW = 56;
      const bx = -barW / 2;
      const by = 26;

      // Backing plate
      vis.bars.fillStyle(0x1b120b, 0.85);
      vis.bars.fillRoundedRect(bx - 3, by - 3, barW + 6, 17, 4);

      // Fodder bar (gold)
      const fRatio = Math.max(0, Math.min(1, node.fodder / node.maxFodder));
      vis.bars.fillStyle(0x3a2a1a, 1);
      vis.bars.fillRect(bx, by, barW, 5);
      vis.bars.fillStyle(fRatio < 0.25 ? 0xff5a4f : 0xf2c652, 1);
      vis.bars.fillRect(bx, by, barW * fRatio, 5);

      // Warmth bar (amber/ice)
      const wRatio = Math.max(0, Math.min(1, node.warmth / 100));
      vis.bars.fillStyle(0x3a2a1a, 1);
      vis.bars.fillRect(bx, by + 6, barW, 5);
      vis.bars.fillStyle(node.underBlizzard ? 0x76c7ff : wRatio < 0.25 ? 0xff5a4f : 0xf27d3b, 1);
      vis.bars.fillRect(bx, by + 6, barW * wRatio, 5);

      // Warning pill
      if (node.fodder < 18) {
        vis.warnText.setText('LOW FODDER').setVisible(true);
      } else if (node.warmth < 22) {
        vis.warnText.setText('FREEZING!').setVisible(true);
      } else if (node.repairIncoming) {
        vis.warnText.setText('CREW EN ROUTE').setBackgroundColor('rgba(40, 86, 122, 0.92)').setVisible(true);
      } else {
        vis.warnText.setVisible(false);
      }
      if (node.fodder < 18 || node.warmth < 22) {
        vis.warnText.setBackgroundColor('rgba(176, 38, 28, 0.92)');
      }

      vis.label.setText(node.level > 1 ? `${node.name} ★` : node.name);
    } else {
      vis.warnText.setVisible(false);
    }
  }

  private drawRoads(): void {
    this.roadGfx.clear();

    for (const edge of MAP_EDGES) {
      const a = this.nodes.get(edge.from)!;
      const b = this.nodes.get(edge.to)!;
      const bothActive = a.built && b.built;
      const hasBandit = this.bandits.some(
        (bd) =>
          (bd.edgeFrom === edge.from && bd.edgeTo === edge.to) ||
          (bd.edgeFrom === edge.to && bd.edgeTo === edge.from),
      );

      // Outer shadow roadbed
      this.roadGfx.lineStyle(bothActive ? 9 : 6, 0x3b2715, bothActive ? 0.5 : 0.28);
      this.roadGfx.beginPath();
      this.roadGfx.moveTo(a.x, a.y);
      this.roadGfx.lineTo(b.x, b.y);
      this.roadGfx.strokePath();

      // Inner trail
      const color = hasBandit ? 0xe0483e : bothActive ? 0xf2d184 : 0xc2a878;
      const alpha = hasBandit ? 0.9 : bothActive ? 0.85 : 0.45;
      this.drawDashedLine(this.roadGfx, a.x, a.y, b.x, b.y, bothActive ? 18 : 10, bothActive ? 7 : 10, color, alpha, bothActive ? 4 : 2.5);
    }
  }

  private drawDashedLine(
    gfx: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dashLen: number,
    gapLen: number,
    color: number,
    alpha: number,
    width: number,
  ): void {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const dx = (x2 - x1) / dist;
    const dy = (y2 - y1) / dist;
    gfx.lineStyle(width, color, alpha);
    let d = 0;
    while (d < dist) {
      const segEnd = Math.min(dist, d + dashLen);
      gfx.beginPath();
      gfx.moveTo(x1 + dx * d, y1 + dy * d);
      gfx.lineTo(x1 + dx * segEnd, y1 + dy * segEnd);
      gfx.strokePath();
      d += dashLen + gapLen;
    }
  }

  private drawStaminaRadius(): void {
    this.rangeGfx.clear();
    const targetId = this.hoveredNodeId ?? this.selectedNodeId;
    if (!targetId) return;
    const node = this.nodes.get(targetId);
    if (!node) return;

    this.rangeGfx.fillStyle(0xffe184, 0.08);
    this.rangeGfx.fillCircle(node.x, node.y, HORSE_STAMINA_RADIUS);
    this.rangeGfx.lineStyle(2, 0xffe184, 0.55);
    this.rangeGfx.strokeCircle(node.x, node.y, HORSE_STAMINA_RADIUS);
  }

  // ---- Player Actions ----

  private buildStation(nodeId: string): void {
    const node = this.nodes.get(nodeId);
    if (!node || node.kind !== 'yam' || node.built) return;
    if (this.silver < COSTS.buildStation) {
      this.hud.showToast('Not enough Imperial Silver!', 'warn');
      return;
    }
    this.silver -= COSTS.buildStation;
    node.built = true;
    node.fodder = 100;
    node.warmth = 100;
    this.prosperity += 35;

    playSfx('build', 0.7);
    this.spawnFloatingText(node.x, node.y - 36, 'Yam Station Built! +35', '#ffe89c');
    this.burstDust(node.x, node.y, 12, 0xf2d184);

    if (this.tutorialStep === 0) this.tutorialStep = 1;
    this.refreshNodeVisual(node);
    this.drawRoads();
    this.syncHud();
  }

  private restockFodder(nodeId: string): void {
    const node = this.nodes.get(nodeId);
    if (!node || !node.built || node.kind !== 'yam') return;
    if (this.silver < COSTS.restockFodder) {
      this.hud.showToast('Not enough Imperial Silver!', 'warn');
      return;
    }
    this.silver -= COSTS.restockFodder;
    node.fodder = Math.min(node.maxFodder, node.fodder + 55);
    playSfx('restock', 0.65);
    this.spawnFloatingText(node.x, node.y - 34, '+55 Fodder', '#f5d26b');
    if (this.tutorialStep === 2) this.tutorialStep = 3;
    this.refreshNodeVisual(node);
    this.syncHud();
  }

  private stokeWarmth(nodeId: string): void {
    const node = this.nodes.get(nodeId);
    if (!node || !node.built || node.kind !== 'yam') return;
    if (this.silver < COSTS.stokeWarmth) {
      this.hud.showToast('Not enough Imperial Silver!', 'warn');
      return;
    }
    this.silver -= COSTS.stokeWarmth;
    node.warmth = Math.min(100, node.warmth + 60);
    playSfx('restock', 0.6);
    this.spawnFloatingText(node.x, node.y - 34, 'Hearth Stoked!', '#ffaa5c');
    if (this.tutorialStep === 2) this.tutorialStep = 3;
    this.refreshNodeVisual(node);
    this.syncHud();
  }

  private upgradeStation(nodeId: string): void {
    const node = this.nodes.get(nodeId);
    if (!node || !node.built || node.kind !== 'yam' || node.level >= 2) return;
    if (this.silver < COSTS.upgradeStation) {
      this.hud.showToast('Not enough Imperial Silver!', 'warn');
      return;
    }
    this.silver -= COSTS.upgradeStation;
    node.level = 2;
    node.maxFodder = 150;
    node.fodder = 150;
    node.warmth = 100;
    this.prosperity += 45;
    playSfx('build', 0.75);
    this.spawnFloatingText(node.x, node.y - 40, 'Yam Upgraded ★ +45', '#ffe89c');
    this.refreshNodeVisual(node);
    this.syncHud();
  }

  private dispatchRepairCrew(targetNodeId: string): void {
    const target = this.nodes.get(targetNodeId);
    if (!target || !target.built || target.kind !== 'yam' || target.repairIncoming) return;
    if (this.silver < COSTS.dispatchRepair) {
      this.hud.showToast('Not enough Imperial Silver!', 'warn');
      return;
    }
    this.silver -= COSTS.dispatchRepair;
    target.repairIncoming = true;

    // Pick nearest major hub
    const hubs = ['karakorum', 'samarkand', 'tabriz', 'sarai'];
    let nearestHub = 'samarkand';
    let bestDist = Infinity;
    for (const h of hubs) {
      const hn = this.nodes.get(h)!;
      const d = Math.hypot(hn.x - target.x, hn.y - target.y);
      if (d < bestDist) {
        bestDist = d;
        nearestHub = h;
      }
    }

    const path = findBestPath(nearestHub, targetNodeId, this.nodes, this.adjacency);
    const startNode = this.nodes.get(path[0])!;
    const crew: RepairCrewEntity = {
      id: `crew_${this.nextCrewId++}`,
      path,
      segmentIndex: 0,
      segmentProgress: 0,
      x: startNode.x,
      y: startNode.y,
      angle: 0,
      targetNodeId,
      speed: 118,
    };
    this.repairCrews.push(crew);

    const spr = this.add.image(crew.x, crew.y, 'repair_crew').setDepth(16);
    spr.setDisplaySize(54, 27);
    this.crewVisuals.set(crew.id, spr);

    playSfx('restock', 0.6);
    this.spawnFloatingText(startNode.x, startNode.y - 36, 'Repair Crew Dispatched!', '#9ed2ff');
    if (this.tutorialStep === 2) this.tutorialStep = 3;
    this.refreshNodeVisual(target);
    this.syncHud();
  }

  private issuePaiza(courierId: string): void {
    const c = this.couriers.find((x) => x.id === courierId);
    if (!c || c.hasPaiza) return;
    if (this.silver < COSTS.issuePaiza) {
      this.hud.showToast('Need 25 Silver to stamp a Paiza!', 'warn');
      return;
    }
    this.silver -= COSTS.issuePaiza;
    c.hasPaiza = true;
    c.stamina = Math.min(100, c.stamina + 35);
    c.exhausted = false;
    playSfx('paiza', 0.72);
    this.spawnFloatingText(c.x, c.y - 28, 'Silver Paiza Sealed!', '#e2ecf5');
    if (this.tutorialStep === 1) this.tutorialStep = 2;
    this.syncHud();
  }

  private focusCourier(courierId: string): void {
    const c = this.couriers.find((x) => x.id === courierId);
    if (!c) return;
    this.burstDust(c.x, c.y, 8, 0xffe49b);
  }

  private patrolBandit(banditId: string): void {
    const idx = this.bandits.findIndex((b) => b.id === banditId);
    if (idx === -1) return;
    if (this.silver < COSTS.patrolBandit) {
      this.hud.showToast('Need 20 Silver to dispatch a patrol!', 'warn');
      return;
    }
    const b = this.bandits[idx];
    this.silver -= COSTS.patrolBandit;
    this.prosperity += 30;
    this.removeBandit(idx);
    this.selectedBanditId = null;
    playSfx('paiza', 0.65);
    this.spawnFloatingText(b.x, b.y - 28, 'Bandits Routed! +30', '#9be89b');
    this.drawRoads();
    this.syncHud();
  }

  // ---- Spawners ----

  private spawnDispatch(forcedType?: DispatchType, forcedStart?: string, forcedEnd?: string): void {
    const hubs = ['karakorum', 'samarkand', 'tabriz', 'sarai'];
    const roll = Math.random();
    const type: DispatchType = forcedType ?? (roll < 0.36 ? 'decree' : roll < 0.68 ? 'caravan' : 'intel');

    let startId = forcedStart ?? 'karakorum';
    let endId = forcedEnd ?? 'sarai';
    if (!forcedStart || !forcedEnd) {
      if (type === 'decree') {
        startId = 'karakorum';
        endId = Math.random() < 0.5 ? 'sarai' : 'tabriz';
      } else if (type === 'intel') {
        startId = Math.random() < 0.5 ? 'sarai' : 'tabriz';
        endId = 'karakorum';
      } else {
        startId = hubs[Math.floor(Math.random() * hubs.length)];
        const others = hubs.filter((h) => h !== startId);
        endId = others[Math.floor(Math.random() * others.length)];
      }
    }

    const path = findBestPath(startId, endId, this.nodes, this.adjacency);
    let totalLen = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const a = this.nodes.get(path[i])!;
      const b = this.nodes.get(path[i + 1])!;
      totalLen += Math.hypot(b.x - a.x, b.y - a.y);
    }

    const baseSpeed = type === 'caravan' ? 68 : type === 'decree' ? 105 : 112;
    const idealSeconds = totalLen / baseSpeed;
    const timeLimit = Math.round(idealSeconds * (type === 'caravan' ? 2.15 : 1.75) + 10);

    const startNode = this.nodes.get(path[0])!;
    const courier: CourierEntity = {
      id: `c_${this.nextCourierId++}`,
      type,
      label:
        type === 'decree' ? 'Imperial Decree' : type === 'intel' ? 'Coded Intel' : 'Silk Caravan',
      path,
      segmentIndex: 0,
      segmentProgress: 0,
      x: startNode.x,
      y: startNode.y,
      angle: 0,
      stamina: 100,
      baseSpeed,
      timeLeft: timeLimit,
      maxTime: timeLimit,
      hasPaiza: false,
      rewardSilver: type === 'caravan' ? 75 : type === 'decree' ? 50 : 60,
      rewardProsperity: type === 'caravan' ? 60 : type === 'decree' ? 85 : 95,
      penaltyMandate: type === 'caravan' ? 10 : type === 'decree' ? 16 : 18,
      exhausted: false,
      ambushedTimer: 0,
    };

    this.couriers.push(courier);
    this.createCourierVisual(courier);

    if (this.screen === 'playing' && type !== 'caravan') {
      playSfx('decree', 0.45);
    }
  }

  private createCourierVisual(c: CourierEntity): void {
    const container = this.add.container(c.x, c.y).setDepth(18);
    const ring = this.add.graphics();
    const tex = c.type === 'caravan' ? 'caravan_wagon' : 'courier_rider';
    const sprite = this.add.image(0, 0, tex);
    sprite.setDisplaySize(c.type === 'caravan' ? 56 : 48, c.type === 'caravan' ? 28 : 24);

    const badge = this.add
      .text(0, -22, '', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fff8e2',
        backgroundColor: 'rgba(30, 20, 12, 0.85)',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5, 1);

    container.add([ring, sprite, badge]);
    container.setSize(58, 42);
    container.setInteractive({ useHandCursor: true });
    container.on('pointerdown', () => {
      if (this.screen !== 'playing') return;
      if (!c.hasPaiza) {
        this.issuePaiza(c.id);
      } else {
        this.spawnFloatingText(c.x, c.y - 26, 'Protected by Paiza', '#e2ecf5');
      }
    });

    this.courierVisuals.set(c.id, { container, sprite, ring, badge });
  }

  private spawnBandit(): void {
    if (this.bandits.length >= 2) return;
    // Prefer edges touching an unbuilt or low-supply Yam station
    const riskyEdges = MAP_EDGES.filter((e) => {
      const a = this.nodes.get(e.from)!;
      const b = this.nodes.get(e.to)!;
      const alreadyHas = this.bandits.some((bd) => bd.edgeFrom === e.from && bd.edgeTo === e.to);
      if (alreadyHas) return false;
      return !a.built || !b.built || a.fodder < 30 || b.fodder < 30;
    });
    const pool = riskyEdges.length > 0 ? riskyEdges : MAP_EDGES;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const a = this.nodes.get(chosen.from)!;
    const b = this.nodes.get(chosen.to)!;
    const t = 0.5;
    const bandit: BanditEntity = {
      id: `b_${this.nextBanditId++}`,
      edgeFrom: chosen.from,
      edgeTo: chosen.to,
      t,
      dir: 1,
      x: Phaser.Math.Linear(a.x, b.x, t),
      y: Phaser.Math.Linear(a.y, b.y, t),
      angle: Math.atan2(b.y - a.y, b.x - a.x),
      ttl: 28,
    };
    this.bandits.push(bandit);

    const container = this.add.container(bandit.x, bandit.y).setDepth(19);
    const halo = this.add.graphics();
    halo.lineStyle(2.5, 0xe84a3f, 0.85);
    halo.strokeCircle(0, 0, 26);
    const spr = this.add.image(0, 0, 'bandit_raider');
    spr.setDisplaySize(50, 25);
    const tag = this.add
      .text(0, -24, 'BANDITS', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#ffe5e0',
        backgroundColor: 'rgba(155, 28, 22, 0.92)',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5, 1);

    container.add([halo, spr, tag]);
    container.setSize(56, 46);
    container.setInteractive({ useHandCursor: true });
    container.on('pointerdown', () => {
      if (this.screen !== 'playing') return;
      this.selectedNodeId = null;
      this.selectedBanditId = bandit.id;
      playSfx('click', 0.45);
      this.syncHud();
    });

    this.banditVisuals.set(bandit.id, container);
    playSfx('bandit', 0.62);
    this.hud.showToast('Bandit raiders spotted on an unguarded steppe road!', 'warn');
    this.drawRoads();
  }

  private removeBandit(index: number): void {
    const b = this.bandits[index];
    this.banditVisuals.get(b.id)?.destroy();
    this.banditVisuals.delete(b.id);
    this.bandits.splice(index, 1);
  }

  private triggerBlizzard(): void {
    const regions: RegionId[] = ['west', 'center', 'east'];
    const region = regions[Math.floor(Math.random() * regions.length)];
    const center = REGION_CENTERS[region];
    this.blizzard = {
      active: true,
      region,
      x: center.x,
      y: center.y,
      radius: 325,
      timeLeft: 14,
      duration: 14,
    };
    playSfx('blizzard', 0.6);
    this.hud.showToast(`Winter Blizzard sweeping ${center.name}! Stoke station hearths.`, 'info');
  }

  // ---- Main Simulation Step ----

  public update(_time: number, deltaMs: number): void {
    const rawDt = Math.min(deltaMs / 1000, 0.05);
    this.pulseTime += rawDt;

    if (this.screen === 'title') {
      // Animate ambient couriers on title screen
      this.stepAmbientTitle(rawDt);
      return;
    }

    if (this.screen !== 'playing' || this.paused) {
      this.drawStaminaRadius();
      this.refreshAllNodeVisuals();
      return;
    }

    this.stepSimulation(rawDt * this.speedMultiplier);
  }

  private stepAmbientTitle(dt: number): void {
    this.stepCouriers(dt, true);
    this.updateDust(dt);
    this.drawStaminaRadius();
    if (this.couriers.length < 2) {
      this.spawnDispatch('decree', 'karakorum', 'sarai');
    }
  }

  public stepSimulation(dt: number): void {
    // 1. Season progression
    this.seasonTimer += dt;
    if (this.seasonTimer >= SEASON_DURATION) {
      this.seasonTimer -= SEASON_DURATION;
      this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
      if (this.seasonIndex === 0) {
        this.year += 1;
      }
      const season = SEASONS[this.seasonIndex];
      this.hud?.showToast(`${season} of Year ${this.year} begins across the steppe.`, 'info');
      if (season === 'Winter') {
        this.triggerBlizzard();
      }
    }

    // 2. Blizzard lifecycle
    const currentSeason = SEASONS[this.seasonIndex];
    if (this.blizzard.active) {
      this.blizzard.timeLeft -= dt;
      if (this.blizzard.timeLeft <= 0) {
        this.blizzard.active = false;
        this.blizzardCooldown = currentSeason === 'Winter' ? 10 : 22;
      }
    } else if (currentSeason === 'Winter' || currentSeason === 'Autumn') {
      this.blizzardCooldown -= dt;
      if (this.blizzardCooldown <= 0) {
        this.triggerBlizzard();
      }
    }

    // 3. Station warmth & blizzard drain
    for (const node of this.nodes.values()) {
      if (node.kind !== 'yam' || !node.built) {
        node.underBlizzard = false;
        continue;
      }
      const inStorm =
        this.blizzard.active &&
        Math.hypot(node.x - this.blizzard.x, node.y - this.blizzard.y) <= this.blizzard.radius;
      node.underBlizzard = inStorm;

      const drainScale = node.level > 1 ? 0.65 : 1.0;
      if (inStorm) {
        node.warmth = Math.max(0, node.warmth - 6.8 * drainScale * dt);
      } else if (currentSeason === 'Winter') {
        node.warmth = Math.max(0, node.warmth - 1.6 * drainScale * dt);
      } else {
        node.warmth = Math.min(100, node.warmth + 2.2 * dt);
      }
    }

    // 4. Spawn dispatches
    this.dispatchSpawnTimer -= dt;
    const maxConcurrent = Math.min(4, 2 + Math.floor(this.year));
    if (this.dispatchSpawnTimer <= 0 && this.couriers.length < maxConcurrent) {
      this.spawnDispatch();
      this.dispatchSpawnTimer = Math.max(5.5, 9.5 - this.year * 0.7);
    }

    // 5. Spawn bandits on unguarded roads
    this.banditSpawnTimer -= dt;
    if (this.banditSpawnTimer <= 0) {
      this.spawnBandit();
      this.banditSpawnTimer = Math.max(15, 24 - this.year * 2);
    }

    // 6. Step entities
    this.stepCouriers(dt, false);
    this.stepRepairCrews(dt);
    this.stepBandits(dt);
    this.updateDust(dt);
    this.drawWeather(dt);
    this.drawStaminaRadius();
    this.refreshAllNodeVisuals();

    // 7. Win / Loss checks
    if (this.mandate <= 0) {
      this.mandate = 0;
      this.screen = 'gameover';
      this.syncHud();
      this.publishWindowState();
      return;
    }

    if (!this.endlessMode && this.prosperity >= PROSPERITY_GOAL) {
      this.screen = 'victory';
      playSfx('deliver', 0.85);
      this.syncHud();
      this.publishWindowState();
      return;
    }

    this.hudSyncTimer += dt;
    if (this.hudSyncTimer >= 0.16) {
      this.hudSyncTimer = 0;
      this.syncHud();
      this.publishWindowState();
    }
  }

  private stepCouriers(dt: number, ambient: boolean): void {
    this.dustTimer += dt;
    const emitDust = this.dustTimer >= 0.14;
    if (emitDust) this.dustTimer = 0;

    for (let i = this.couriers.length - 1; i >= 0; i--) {
      const c = this.couriers[i];
      if (!ambient) {
        c.timeLeft -= dt;
        if (c.timeLeft <= 0) {
          this.mandate = Math.max(0, this.mandate - c.penaltyMandate);
          this.missedCount += 1;
          this.spawnFloatingText(c.x, c.y - 24, `Dispatch Expired! -${c.penaltyMandate}%`, '#ff6b61');
          playSfx('bandit', 0.55);
          this.destroyCourier(i);
          continue;
        }
      }

      const fromNode = this.nodes.get(c.path[c.segmentIndex])!;
      const toNode = this.nodes.get(c.path[c.segmentIndex + 1])!;
      const segLen = Math.max(1, Math.hypot(toNode.x - fromNode.x, toNode.y - fromNode.y));

      // Speed modifiers
      let speed = c.baseSpeed;
      if (c.hasPaiza) speed *= 1.3;
      if (c.stamina <= 0) {
        c.exhausted = true;
        speed *= 0.38;
      } else {
        c.exhausted = false;
      }
      if (c.ambushedTimer > 0) {
        c.ambushedTimer -= dt;
        speed *= 0.25;
      }
      if (
        this.blizzard.active &&
        Math.hypot(c.x - this.blizzard.x, c.y - this.blizzard.y) <= this.blizzard.radius
      ) {
        speed *= 0.72;
      }

      const distMoved = speed * dt;
      c.segmentProgress += distMoved / segLen;
      c.stamina = Math.max(0, c.stamina - distMoved * 0.34);

      if (c.segmentProgress >= 1) {
        c.segmentProgress = 0;
        c.segmentIndex += 1;
        const arrivedNode = this.nodes.get(c.path[c.segmentIndex])!;

        // Check final destination
        if (c.segmentIndex >= c.path.length - 1) {
          if (!ambient) {
            this.silver += c.rewardSilver;
            this.prosperity += c.rewardProsperity;
            this.mandate = Math.min(100, this.mandate + 4);
            this.deliveredCount += 1;
            playSfx('deliver', 0.72);
            this.spawnFloatingText(
              arrivedNode.x,
              arrivedNode.y - 42,
              `+${c.rewardSilver} Ag  +${c.rewardProsperity} Prosp`,
              '#9be89b',
            );
          }
          this.destroyCourier(i);
          continue;
        }

        // Passing intermediate hub or Yam station -> horse swap check
        if (arrivedNode.kind !== 'yam') {
          c.stamina = 100;
          c.exhausted = false;
        } else if (arrivedNode.built && arrivedNode.fodder >= 12 && arrivedNode.warmth >= 15) {
          arrivedNode.fodder = Math.max(0, arrivedNode.fodder - 14);
          c.stamina = 100;
          c.exhausted = false;
          if (!ambient) {
            playSfx('swap', 0.55);
            this.spawnFloatingText(arrivedNode.x, arrivedNode.y - 32, 'Fresh Horse!', '#ffe89c');
            this.burstDust(arrivedNode.x, arrivedNode.y, 7, 0xf2d184);
          }
        } else if (!ambient && arrivedNode.kind === 'yam') {
          const reason = !arrivedNode.built
            ? 'No Yam Station!'
            : arrivedNode.fodder < 12
              ? 'Out of Fodder!'
              : 'Station Frozen!';
          this.spawnFloatingText(arrivedNode.x, arrivedNode.y - 32, reason, '#ff7d6b');
        }
      }

      // Interpolate position
      const curA = this.nodes.get(c.path[c.segmentIndex])!;
      const curB = this.nodes.get(c.path[c.segmentIndex + 1])!;
      c.x = Phaser.Math.Linear(curA.x, curB.x, c.segmentProgress);
      c.y = Phaser.Math.Linear(curA.y, curB.y, c.segmentProgress);
      c.angle = Math.atan2(curB.y - curA.y, curB.x - curA.x);

      // Update visuals
      const vis = this.courierVisuals.get(c.id);
      if (vis) {
        vis.container.setPosition(c.x, c.y);
        vis.sprite.setRotation(c.angle);
        vis.ring.clear();
        const ringColor = c.hasPaiza
          ? 0xd9ecff
          : c.type === 'decree'
            ? 0xe84a3f
            : c.type === 'intel'
              ? 0x59a9ff
              : 0x57c97a;
        vis.ring.lineStyle(c.hasPaiza ? 3 : 2, ringColor, 0.9);
        vis.ring.strokeCircle(0, 0, c.type === 'caravan' ? 24 : 20);

        if (c.hasPaiza) {
          vis.badge.setText('PAIZA').setColor('#e8f4ff');
        } else if (c.exhausted) {
          vis.badge.setText('TIRED').setColor('#ff8075');
        } else {
          vis.badge.setText(`${Math.ceil(c.timeLeft)}s`).setColor('#ffe8a3');
        }
      }

      if (emitDust && !c.exhausted) {
        this.dustPuffs.push({
          x: c.x - Math.cos(c.angle) * 16,
          y: c.y - Math.sin(c.angle) * 16,
          r: 3.5 + Math.random() * 2.5,
          alpha: 0.55,
          color: 0xe6c88a,
        });
      }
    }
  }

  private destroyCourier(index: number): void {
    const c = this.couriers[index];
    this.courierVisuals.get(c.id)?.container.destroy();
    this.courierVisuals.delete(c.id);
    this.couriers.splice(index, 1);
  }

  private stepRepairCrews(dt: number): void {
    for (let i = this.repairCrews.length - 1; i >= 0; i--) {
      const crew = this.repairCrews[i];
      const a = this.nodes.get(crew.path[crew.segmentIndex])!;
      const b = this.nodes.get(crew.path[crew.segmentIndex + 1])!;
      const segLen = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));

      crew.segmentProgress += (crew.speed * dt) / segLen;
      if (crew.segmentProgress >= 1) {
        crew.segmentProgress = 0;
        crew.segmentIndex += 1;
        const arrived = this.nodes.get(crew.path[crew.segmentIndex])!;
        if (arrived.kind === 'yam' && arrived.built) {
          arrived.fodder = arrived.maxFodder;
          arrived.warmth = 100;
          arrived.repairIncoming = false;
          this.refreshNodeVisual(arrived);
        }

        if (crew.segmentIndex >= crew.path.length - 1) {
          playSfx('restock', 0.7);
          this.spawnFloatingText(arrived.x, arrived.y - 36, 'Fully Restocked!', '#9be89b');
          this.crewVisuals.get(crew.id)?.destroy();
          this.crewVisuals.delete(crew.id);
          this.repairCrews.splice(i, 1);
          continue;
        }
      }

      const curA = this.nodes.get(crew.path[crew.segmentIndex])!;
      const curB = this.nodes.get(crew.path[crew.segmentIndex + 1])!;
      crew.x = Phaser.Math.Linear(curA.x, curB.x, crew.segmentProgress);
      crew.y = Phaser.Math.Linear(curA.y, curB.y, crew.segmentProgress);
      crew.angle = Math.atan2(curB.y - curA.y, curB.x - curA.x);

      const spr = this.crewVisuals.get(crew.id);
      if (spr) {
        spr.setPosition(crew.x, crew.y).setRotation(crew.angle);
      }
    }
  }

  private stepBandits(dt: number): void {
    for (let i = this.bandits.length - 1; i >= 0; i--) {
      const b = this.bandits[i];
      b.ttl -= dt;
      if (b.ttl <= 0) {
        this.removeBandit(i);
        this.drawRoads();
        continue;
      }

      const a = this.nodes.get(b.edgeFrom)!;
      const to = this.nodes.get(b.edgeTo)!;
      b.t += b.dir * dt * 0.14;
      if (b.t > 0.72) {
        b.t = 0.72;
        b.dir = -1;
      } else if (b.t < 0.28) {
        b.t = 0.28;
        b.dir = 1;
      }
      b.x = Phaser.Math.Linear(a.x, to.x, b.t);
      b.y = Phaser.Math.Linear(a.y, to.y, b.t);
      b.angle = Math.atan2((to.y - a.y) * b.dir, (to.x - a.x) * b.dir);

      const cont = this.banditVisuals.get(b.id);
      if (cont) {
        cont.setPosition(b.x, b.y);
        const spr = cont.list[1] as Phaser.GameObjects.Image;
        spr?.setRotation(b.angle);
      }

      // Check collision with couriers
      for (const c of this.couriers) {
        if (Math.hypot(c.x - b.x, c.y - b.y) < 34) {
          if (c.hasPaiza) {
            // Paiza scatters bandits!
            this.prosperity += 25;
            this.spawnFloatingText(b.x, b.y - 30, 'Paiza Deterred Bandits! +25', '#e2ecf5');
            playSfx('paiza', 0.65);
            this.removeBandit(i);
            this.drawRoads();
            break;
          } else if (c.ambushedTimer <= 0) {
            c.ambushedTimer = 3.2;
            c.stamina = Math.max(0, c.stamina - 35);
            this.mandate = Math.max(0, this.mandate - 6);
            this.spawnFloatingText(c.x, c.y - 30, 'Ambushed! Issue Paiza!', '#ff6b61');
            playSfx('bandit', 0.65);
          }
        }
      }
    }
  }

  private burstDust(x: number, y: number, count: number, color: number): void {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count;
      const dist = 8 + Math.random() * 14;
      this.dustPuffs.push({
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist,
        r: 4 + Math.random() * 3,
        alpha: 0.7,
        color,
      });
    }
  }

  private updateDust(dt: number): void {
    this.particleGfx.clear();
    for (let i = this.dustPuffs.length - 1; i >= 0; i--) {
      const p = this.dustPuffs[i];
      p.alpha -= dt * 0.9;
      p.r += dt * 5;
      if (p.alpha <= 0) {
        this.dustPuffs.splice(i, 1);
        continue;
      }
      this.particleGfx.fillStyle(p.color, p.alpha);
      this.particleGfx.fillCircle(p.x, p.y, p.r);
    }
  }

  private drawWeather(dt: number): void {
    this.weatherGfx.clear();
    if (!this.blizzard.active) return;

    // Translucent icy storm circle
    this.weatherGfx.fillStyle(0xcceaff, 0.22);
    this.weatherGfx.fillCircle(this.blizzard.x, this.blizzard.y, this.blizzard.radius);
    this.weatherGfx.lineStyle(3, 0xe8f7ff, 0.55);
    this.weatherGfx.strokeCircle(this.blizzard.x, this.blizzard.y, this.blizzard.radius);

    // Swirling snow streaks inside blizzard radius
    this.weatherGfx.fillStyle(0xffffff, 0.8);
    for (const s of this.snowFlakes) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.x < 0) s.x += WORLD_WIDTH;
      if (s.y > WORLD_HEIGHT) s.y -= WORLD_HEIGHT;
      if (Math.hypot(s.x - this.blizzard.x, s.y - this.blizzard.y) <= this.blizzard.radius) {
        this.weatherGfx.fillCircle(s.x, s.y, s.size);
      }
    }
  }

  private spawnFloatingText(x: number, y: number, msg: string, color: string): void {
    const txt = this.add
      .text(x, y, msg, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '14px',
        fontStyle: 'bold',
        color,
        stroke: '#1f140c',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(40);

    this.tweens.add({
      targets: txt,
      y: y - 34,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private syncHud(): void {
    if (!this.hud) return;
    let builtStations = 0;
    let totalYamSites = 0;
    for (const n of this.nodes.values()) {
      if (n.kind === 'yam') {
        totalYamSites += 1;
        if (n.built) builtStations += 1;
      }
    }

    const snap: HudSnapshot = {
      screen: this.screen,
      silver: this.silver,
      prosperity: this.prosperity,
      prosperityGoal: PROSPERITY_GOAL,
      mandate: this.mandate,
      season: SEASONS[this.seasonIndex],
      year: this.year,
      seasonProgress: this.seasonTimer / SEASON_DURATION,
      deliveredCount: this.deliveredCount,
      missedCount: this.missedCount,
      builtStations,
      totalYamSites,
      paused: this.paused,
      speedMultiplier: this.speedMultiplier,
      muted: sound.isMuted(),
      tutorialStep: this.tutorialStep,
      endlessMode: this.endlessMode,
      blizzardActive: this.blizzard.active,
      blizzardRegion: this.blizzard.active ? this.blizzard.region : null,
      couriers: this.couriers,
      selectedNode: this.selectedNodeId ? (this.nodes.get(this.selectedNodeId) ?? null) : null,
      selectedBandit: this.selectedBanditId
        ? (this.bandits.find((b) => b.id === this.selectedBanditId) ?? null)
        : null,
    };

    this.hud.render(snap);
  }

  public publishWindowState(): void {
    let builtStations = 0;
    for (const n of this.nodes.values()) {
      if (n.kind === 'yam' && n.built) builtStations += 1;
    }

    const activeNode = this.selectedNodeId
      ? this.nodes.get(this.selectedNodeId)
      : this.nodes.get('samarkand');

    if (window.game) {
      window.game.state = {
        screen: this.screen,
        score: Math.round(this.prosperity),
        lives: Math.round(this.mandate),
        silver: Math.round(this.silver),
        mandate: Math.round(this.mandate),
        season: SEASONS[this.seasonIndex],
        year: this.year,
        builtStations,
        activeCouriers: this.couriers.length,
        activeBandits: this.bandits.length,
        player: {
          x: Math.round(activeNode?.x ?? WORLD_WIDTH / 2),
          y: Math.round(activeNode?.y ?? WORLD_HEIGHT / 2),
        },
      };
    }
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.syncHud();
  }
}
