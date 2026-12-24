import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import {
  CANDIDATE_PATHS,
  getEdgeById,
  MAP_NODES,
  RESOURCE_INFO,
  ROAD_EDGES,
  SEASONS,
  ZONE_IDS,
} from '../data/worldConfig';
import { HudController } from '../systems/hudController';
import { sound } from '../systems/sound';
import {
  ActiveRunner,
  GameStateSnapshot,
  NodeId,
  RouteOption,
  ScreenState,
  SeasonConfig,
  TradeOrder,
  ZoneId,
} from '../types';

interface StationVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  orderBadge: Phaser.GameObjects.Container;
  orderBadgeText: Phaser.GameObjects.Text;
  orderBadgeBg: Phaser.GameObjects.Graphics;
  reserveBar: Phaser.GameObjects.Graphics;
}

export class GameScene extends Phaser.Scene {
  private hud!: HudController;

  // Layout transform for the 2048x1024 map
  private mapBg!: Phaser.GameObjects.Image;
  private mapLeft = 0;
  private mapTop = 0;
  private mapW = 1280;
  private mapH = 640;

  // Dynamic map graphics layers
  private roadGraphics!: Phaser.GameObjects.Graphics;
  private hazardGraphics!: Phaser.GameObjects.Graphics;
  private stations = new Map<NodeId, StationVisual>();
  private fogPuffs: { x: number; y: number; r: number; phase: number; edgeId: string }[] = [];

  // Chasqui animation metadata from animation.json
  private chasquiHasAnim = false;
  private chasquiOrigin: [number, number] = [0.5, 0.92];
  private chasquiCycleSec = 0.65;
  private chasquiStrideHeights = 1.8;

  // Core simulation state
  private screenState: ScreenState = 'title';
  private paused = false;
  private endlessMode = false;
  private simTime = 0;
  private score = 0;
  private highScore = 0;
  private seasonIndex = 0;
  private seasonDeliveries = 0;
  private deliveriesCompleted = 0;
  private accurateDeliveries = 0;
  private totalDispatches = 0;
  private streak = 0;
  private bestStreak = 0;
  private reserves: Record<ZoneId, number> = { coast: 82, terraces: 82, highlands: 82 };
  private unlockedShortcuts = new Set<string>();

  private orders: TradeOrder[] = [];
  private nextOrderId = 1;
  private orderSpawnTimer = 1.5;
  private selectedOrderId: number | null = null;
  private highlightedRouteEdgeIds: string[] = [];

  private runners: ActiveRunner[] = [];
  private nextRunnerId = 1;

  // Hazards: edgeId -> remaining seconds
  private collapsedBridges = new Map<string, number>();
  private foggedEdges = new Map<string, number>();
  private hazardRollTimer = 8;
  private famineWarnCooldown = 0;

  private boundResizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'GameScene' });
  }

  init(): void {
    this.screenState = 'title';
    this.paused = false;
    this.endlessMode = false;
    this.simTime = 0;
    this.score = 0;
    this.seasonIndex = 0;
    this.seasonDeliveries = 0;
    this.deliveriesCompleted = 0;
    this.accurateDeliveries = 0;
    this.totalDispatches = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.reserves = { coast: 82, terraces: 82, highlands: 82 };
    this.unlockedShortcuts.clear();
    this.orders = [];
    this.runners = [];
    this.collapsedBridges.clear();
    this.foggedEdges.clear();
    this.selectedOrderId = null;
    this.highlightedRouteEdgeIds = [];
    this.nextOrderId = 1;
    this.nextRunnerId = 1;
    this.orderSpawnTimer = 1.2;
    this.hazardRollTimer = 9;
    this.famineWarnCooldown = 0;
  }

  create(): void {
    // Load persistent high score safely
    void loadState<number>('andean_quipu_high_score', 0).then((val) => {
      if (Number.isFinite(val) && val > this.highScore) {
        this.highScore = val;
      }
    });

    // Read animation metadata if pack loaded
    const animMeta = this.cache.json.get('chasqui_run__anims') as
      | { origin?: [number, number]; cycleSeconds?: number; strideHeights?: number }
      | undefined;
    if (this.anims.exists('chasqui_run')) {
      this.chasquiHasAnim = true;
      if (Array.isArray(animMeta?.origin) && animMeta.origin.length === 2) {
        this.chasquiOrigin = animMeta.origin;
      }
      if (typeof animMeta?.cycleSeconds === 'number' && animMeta.cycleSeconds > 0) {
        this.chasquiCycleSec = animMeta.cycleSeconds;
      }
      if (typeof animMeta?.strideHeights === 'number' && animMeta.strideHeights > 0) {
        this.chasquiStrideHeights = animMeta.strideHeights;
      }
    }

    // Background map
    this.mapBg = this.add.image(0, 0, 'andean_map').setOrigin(0.5, 0.5).setDepth(0);

    // Road and hazard layers
    this.roadGraphics = this.add.graphics().setDepth(5);
    this.hazardGraphics = this.add.graphics().setDepth(18);

    // Build station visuals
    this.stations.clear();
    for (const node of Object.values(MAP_NODES)) {
      const container = this.add.container(0, 0).setDepth(10);

      // Subtle warm shadow ellipse under station
      const shadow = this.add.ellipse(0, 22, 74, 26, 0x0b1120, 0.44);
      const sprite = this.add.image(0, 0, node.spriteKey).setOrigin(0.5, 0.6);
      const targetScale = node.isQollqa ? 0.34 : 0.25;
      sprite.setScale(targetScale);

      // Station nameplate below sprite
      const plateW = node.isQollqa ? 114 : 90;
      const plateBg = this.add.graphics();
      plateBg.fillStyle(0x131b32, 0.86);
      plateBg.lineStyle(1.5, Phaser.Display.Color.HexStringToColor(node.accentColor).color, 0.95);
      plateBg.fillRoundedRect(-plateW / 2, 26, plateW, node.isQollqa ? 30 : 22, 6);
      plateBg.strokeRoundedRect(-plateW / 2, 26, plateW, node.isQollqa ? 30 : 22, 6);

      const label = this.add
        .text(0, node.isQollqa ? 34 : 37, node.shortName, {
          fontFamily: 'SpectralTitle, Georgia, serif',
          fontSize: node.isQollqa ? '13px' : '11px',
          color: '#f5ebd6',
        })
        .setOrigin(0.5, 0.5);

      const reserveBar = this.add.graphics();

      // Pulsing order badge above Qollqa
      const orderBadge = this.add.container(0, -56).setVisible(false);
      const orderBadgeBg = this.add.graphics();
      const orderBadgeText = this.add
        .text(0, 0, '145', {
          fontFamily: 'SpectralTitle, Georgia, serif',
          fontSize: '15px',
          color: '#ffffff',
        })
        .setOrigin(0.5, 0.5);
      orderBadge.add([orderBadgeBg, orderBadgeText]);

      container.add([shadow, sprite, plateBg, label, reserveBar, orderBadge]);

      // Make Qollqas clickable to open their waiting order
      if (node.isQollqa) {
        sprite.setInteractive({ useHandCursor: true });
        sprite.on('pointerdown', () => {
          if (this.screenState !== 'playing') return;
          const matchingOrder = this.orders.find(
            (o) => !o.inTransit && (o.to === node.id || o.from === node.id),
          );
          if (matchingOrder) {
            sound.play('ui', 0.65);
            this.openOrderInQuipu(matchingOrder.id);
          }
        });
      }

      this.stations.set(node.id, {
        container,
        sprite,
        orderBadge,
        orderBadgeText,
        orderBadgeBg,
        reserveBar,
      });
    }

    // Build ambient fog puff templates
    this.fogPuffs = [];
    for (const edge of ROAD_EDGES) {
      for (let i = 0; i < 6; i++) {
        this.fogPuffs.push({
          x: 0.2 + (i / 5) * 0.6,
          y: ((i % 2) * 2 - 1) * 14,
          r: 22 + (i % 3) * 10,
          phase: i * 1.15,
          edgeId: edge.id,
        });
      }
    }

    // Bind HUD controller
    this.hud = new HudController({
      onStartGame: () => this.startGame(),
      onRestartGame: () => this.restartGame(),
      onContinueEndless: () => this.continueEndless(),
      onSelectOrder: (orderId) => this.openOrderInQuipu(orderId),
      onCloseQuipu: () => {
        this.selectedOrderId = null;
        this.highlightedRouteEdgeIds = [];
      },
      onSelectRoute: (routeId) => this.highlightRoute(routeId),
      onDispatch: (encodedQty, routeId) => this.dispatchRunner(encodedQty, routeId),
      onPauseChange: (paused) => {
        this.paused = paused;
      },
    });

    this.hud.showTitle();

    // Initial responsive layout + resize listener
    this.layoutWorld(this.scale.width, this.scale.height);
    this.boundResizeHandler = (size: Phaser.Structs.Size) => {
      this.layoutWorld(size.width, size.height);
    };
    this.scale.on('resize', this.boundResizeHandler);

    this.events.once('shutdown', () => {
      if (this.boundResizeHandler) {
        this.scale.off('resize', this.boundResizeHandler);
      }
      this.hud.destroy();
    });

    // Draw initial world roads for live animated title backdrop
    this.redrawMapOverlays();
  }

  private layoutWorld(viewW: number, viewH: number): void {
    const mapAspect = 2048 / 1024;
    const viewAspect = viewW / Math.max(1, viewH);

    // Fill viewport cleanly so the Andean terrain covers the screen with zero black bars
    if (viewAspect > mapAspect) {
      this.mapW = viewW;
      this.mapH = viewW / mapAspect;
    } else {
      this.mapH = viewH;
      this.mapW = viewH * mapAspect;
    }

    this.mapBg.setPosition(viewW / 2, viewH / 2);
    this.mapBg.setDisplaySize(this.mapW, this.mapH);

    // Keep playable node bounds comfortably inside visible viewport safe margins
    const padX = Math.max(58, viewW * 0.08);
    const padTop = Math.max(82, viewH * 0.16);
    const padBottom = Math.max(82, viewH * 0.17);
    this.mapLeft = padX;
    this.mapTop = padTop;
    const playW = Math.max(240, viewW - padX * 2);
    const playH = Math.max(180, viewH - padTop - padBottom);

    const spriteScaleBoost = Phaser.Math.Clamp(Math.min(viewW / 1280, viewH / 720), 0.68, 1.05);

    for (const node of Object.values(MAP_NODES)) {
      const vis = this.stations.get(node.id);
      if (!vis) continue;
      // Remap normalized coordinates [0.20..0.82] into the safe visible playfield
      const rx = (node.nx - 0.18) / 0.66;
      const ry = (node.ny - 0.16) / 0.70;
      const sx = this.mapLeft + Phaser.Math.Clamp(rx, 0.04, 0.96) * playW;
      const sy = this.mapTop + Phaser.Math.Clamp(ry, 0.06, 0.94) * playH;
      vis.container.setPosition(sx, sy);
      vis.container.setScale(spriteScaleBoost);
    }

    this.redrawMapOverlays();
  }

  private getNodePos(id: NodeId): { x: number; y: number } {
    const vis = this.stations.get(id);
    if (!vis) return { x: this.scale.width / 2, y: this.scale.height / 2 };
    return { x: vis.container.x, y: vis.container.y };
  }

  private getEdgeControlPoint(edgeId: string): { x: number; y: number } {
    const edge = getEdgeById(edgeId);
    const a = this.getNodePos(edge.from);
    const b = this.getNodePos(edge.to);
    const midX = (a.x + b.x) / 2;
    const midY = (a.y + b.y) / 2;
    if (edge.ctrlNx === undefined || edge.ctrlNy === undefined) {
      return { x: midX, y: midY };
    }
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    // Slight deterministic curve perpendicular to segment
    const sign = edge.ctrlNy < (MAP_NODES[edge.from].ny + MAP_NODES[edge.to].ny) / 2 ? -1 : 1;
    const bend = edge.isSecret ? len * 0.24 : edge.isBridge ? len * 0.08 : len * 0.16;
    const nx = -dy / len;
    const ny = dx / len;
    const offsetSign = ny * sign >= 0 ? sign : -sign;
    return {
      x: midX + nx * bend * offsetSign,
      y: midY + ny * bend * offsetSign,
    };
  }

  private sampleEdgePoint(
    edgeId: string,
    fromNode: NodeId,
    t: number,
  ): { x: number; y: number; dx: number; dy: number } {
    const edge = getEdgeById(edgeId);
    const reversed = edge.to === fromNode;
    const u = reversed ? 1 - t : t;
    const p0 = this.getNodePos(edge.from);
    const p1 = this.getEdgeControlPoint(edgeId);
    const p2 = this.getNodePos(edge.to);
    const inv = 1 - u;
    const x = inv * inv * p0.x + 2 * inv * u * p1.x + u * u * p2.x;
    const y = inv * inv * p0.y + 2 * inv * u * p1.y + u * u * p2.y;
    let dx = 2 * inv * (p1.x - p0.x) + 2 * u * (p2.x - p1.x);
    let dy = 2 * inv * (p1.y - p0.y) + 2 * u * (p2.y - p1.y);
    if (reversed) {
      dx = -dx;
      dy = -dy;
    }
    return { x, y, dx, dy };
  }

  public startGame(): void {
    this.init();
    this.screenState = 'playing';
    this.hud.showPlaying();
    this.spawnOrder();
    this.spawnOrder();
    this.hud.showToast('Season 1: Tie accurate Base-10 Quipu cords to feed the Andes!', 'info');
    this.syncHud();
  }

  public restartGame(): void {
    // Clean up existing runners
    for (const r of this.runners) {
      r.sprite?.destroy();
      r.badge?.destroy();
    }
    this.startGame();
  }

  public continueEndless(): void {
    this.endlessMode = true;
    this.screenState = 'playing';
    this.hud.showPlaying();
    this.hud.showToast('Endless Imperial Administration: How long can you hold the Andes?', 'info');
    this.syncHud();
  }

  private getCurrentSeason(): SeasonConfig {
    const idx = Math.min(this.seasonIndex, SEASONS.length - 1);
    return SEASONS[idx];
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.stepSimulation(dt);
  }

  public stepSimulation(dtSec: number): void {
    this.simTime += dtSec;

    if (this.screenState !== 'playing' || this.paused) {
      this.redrawMapOverlays();
      return;
    }

    // Slow down world clock to 28% while player is actively knotting a quipu cord
    const timeScale = this.hud.isQuipuOpen() ? 0.28 : 1.0;
    const simDt = dtSec * timeScale;
    const season = this.getCurrentSeason();

    // 1. Drain Qollqa food reserves
    let lowestZone: ZoneId = 'coast';
    let lowestVal = 100;
    for (const z of ZONE_IDS) {
      const endlessBoost = this.endlessMode ? 1.18 : 1.0;
      this.reserves[z] = Math.max(0, this.reserves[z] - season.drainPerSec[z] * endlessBoost * simDt);
      if (this.reserves[z] < lowestVal) {
        lowestVal = this.reserves[z];
        lowestZone = z;
      }
    }

    // Critical famine warning sound
    if (this.famineWarnCooldown > 0) this.famineWarnCooldown -= dtSec;
    if (lowestVal > 0 && lowestVal <= 22 && this.famineWarnCooldown <= 0) {
      this.famineWarnCooldown = 7.5;
      sound.play('famine_warn', 0.7);
      this.hud.showToast(`Famine Alert! ${MAP_NODES[lowestZone].name} reserves critical (${Math.ceil(lowestVal)}%)!`, 'warn');
    }

    // Check game over
    if (lowestVal <= 0) {
      this.triggerEnd(false, `${MAP_NODES[lowestZone].name} ran out of food during ${season.name}.`);
      return;
    }

    // 2. Tick active orders
    for (let i = this.orders.length - 1; i >= 0; i--) {
      const ord = this.orders[i];
      if (ord.inTransit) continue;
      ord.timeLeft -= simDt;
      if (ord.timeLeft <= 0) {
        this.reserves[ord.to] = Math.max(0, this.reserves[ord.to] - 12);
        this.streak = 0;
        if (this.selectedOrderId === ord.id) {
          this.selectedOrderId = null;
          this.highlightedRouteEdgeIds = [];
          this.hud.closeQuipuDrawer();
        }
        this.orders.splice(i, 1);
        sound.play('deliver_bad', 0.7);
        this.hud.showToast(`Missed order to ${MAP_NODES[ord.to].shortName}! (-12% food)`, 'warn');
      }
    }

    // 3. Spawn new trade orders
    this.orderSpawnTimer -= simDt;
    const waitingCount = this.orders.filter((o) => !o.inTransit).length;
    if (this.orderSpawnTimer <= 0 && waitingCount < 3) {
      this.spawnOrder();
      this.orderSpawnTimer = season.orderIntervalSec;
    }

    // 4. Tick hazards (collapsed suspension bridges & mountain fog)
    let hazardsChanged = false;
    for (const [edgeId, rem] of Array.from(this.collapsedBridges.entries())) {
      const next = rem - simDt;
      if (next <= 0) {
        this.collapsedBridges.delete(edgeId);
        hazardsChanged = true;
        this.hud.showToast(`${getEdgeById(edgeId).label} rebuilt by mit'a workers!`, 'info');
      } else {
        this.collapsedBridges.set(edgeId, next);
      }
    }
    for (const [edgeId, rem] of Array.from(this.foggedEdges.entries())) {
      const next = rem - simDt;
      if (next <= 0) {
        this.foggedEdges.delete(edgeId);
        hazardsChanged = true;
      } else {
        this.foggedEdges.set(edgeId, next);
      }
    }

    this.hazardRollTimer -= simDt;
    if (this.hazardRollTimer <= 0) {
      this.hazardRollTimer = 11 + Math.random() * 5;
      this.rollDynamicHazards(season);
      hazardsChanged = true;
    }

    if (hazardsChanged && this.selectedOrderId !== null) {
      const ord = this.orders.find((o) => o.id === this.selectedOrderId);
      if (ord) {
        this.hud.refreshOpenRoutes(this.buildRouteOptions(ord.from, ord.to));
      }
    }

    // 5. Move active Chasqui runners
    for (let i = this.runners.length - 1; i >= 0; i--) {
      const runner = this.runners[i];
      const edgeId = runner.routeEdgeIds[runner.segmentIndex];
      const edge = getEdgeById(edgeId);
      const fromNode = runner.routeNodes[runner.segmentIndex];

      const fogPenalty = this.foggedEdges.has(edgeId) ? 0.52 : 1.0;
      const segDuration = edge.travelSeconds / (runner.speedBoost * fogPenalty);
      runner.segmentProgress += dtSec / Math.max(0.4, segDuration);

      if (runner.segmentProgress >= 1) {
        runner.segmentIndex++;
        runner.segmentProgress = 0;
        if (runner.segmentIndex >= runner.routeEdgeIds.length) {
          this.completeDelivery(runner);
          this.runners.splice(i, 1);
          continue;
        }
      }

      // Update runner sprite position & facing
      const curEdgeId = runner.routeEdgeIds[runner.segmentIndex];
      const curFrom = runner.routeNodes[runner.segmentIndex];
      const sample = this.sampleEdgePoint(curEdgeId, curFrom, runner.segmentProgress);
      if (runner.sprite) {
        runner.sprite.setPosition(sample.x, sample.y);
        runner.sprite.setFlipX(sample.dx < -0.5);
        if (this.chasquiHasAnim) {
          const speedPx = (Math.hypot(sample.dx, sample.dy) / Math.max(0.4, segDuration));
          const onScreenH = 54;
          const rate = Phaser.Math.Clamp(
            (speedPx * this.chasquiCycleSec) / (this.chasquiStrideHeights * onScreenH),
            0.75,
            1.85,
          );
          runner.sprite.anims.timeScale = rate;
        }
      }
      if (runner.badge) {
        runner.badge.setPosition(sample.x, sample.y - 82);
      }
    }

    this.redrawMapOverlays();
    this.syncHud();
  }

  private rollDynamicHazards(season: SeasonConfig): void {
    // Suspension bridge collapse hazard
    if (season.bridgeHazardChance > 0 && Math.random() < season.bridgeHazardChance) {
      const bridges = ['bridge_west', 'bridge_east'].filter((id) => !this.collapsedBridges.has(id));
      if (bridges.length > 0 && this.collapsedBridges.size < 1) {
        const chosen = bridges[Math.floor(Math.random() * bridges.length)];
        this.collapsedBridges.set(chosen, 14);
        sound.play('bridge_collapse', 0.78);
        this.hud.showToast(
          `Hazard! ${getEdgeById(chosen).label} collapsed — detour via Tambo!`,
          'warn',
        );
      }
    }

    // Shifting mountain fog hazard
    if (season.fogHazardChance > 0 && Math.random() < season.fogHazardChance) {
      const fogCandidates = ['bridge_east', 'detour_tn', 'detour_nh', 'bridge_west'].filter(
        (id) => !this.foggedEdges.has(id) && !this.collapsedBridges.has(id),
      );
      if (fogCandidates.length > 0 && this.foggedEdges.size < 2) {
        const chosen = fogCandidates[Math.floor(Math.random() * fogCandidates.length)];
        this.foggedEdges.set(chosen, 15);
        sound.play('fog', 0.65);
        this.hud.showToast(`Mountain Fog drifting over ${getEdgeById(chosen).label}!`, 'info');
      }
    }
  }

  private spawnOrder(): void {
    const season = this.getCurrentSeason();
    // Prioritize zones with lower food reserves that do not already have a waiting order
    const busyTargets = new Set(this.orders.filter((o) => !o.inTransit).map((o) => o.to));
    const availableZones = ZONE_IDS.filter((z) => !busyTargets.has(z));
    const pool = availableZones.length > 0 ? availableZones : ZONE_IDS;
    const sortedZones = [...pool].sort((a, b) => this.reserves[a] - this.reserves[b]);
    const to: ZoneId = sortedZones[0];
    const fromCandidates = ZONE_IDS.filter((z) => z !== to);
    const from = fromCandidates[Math.floor(Math.random() * fromCandidates.length)];
    const resource = MAP_NODES[from].produces!;

    // Generate pedagogical base-10 target number scaled by season
    let targetQty: number;
    if (season.season === 1) {
      const h = 1 + Math.floor(Math.random() * 3); // 1-3
      const t = 1 + Math.floor(Math.random() * 5); // 1-5
      const o = 1 + Math.floor(Math.random() * 5); // 1-5
      targetQty = h * 100 + t * 10 + o;
    } else if (season.season <= 3) {
      const h = 1 + Math.floor(Math.random() * 5);
      const t = Math.floor(Math.random() * 9);
      const o = Math.floor(Math.random() * 9);
      targetQty = h * 100 + t * 10 + o;
    } else {
      // Include tricky zeros like 307, 450, 209
      const h = 1 + Math.floor(Math.random() * 7);
      const zeroMid = Math.random() < 0.45;
      const t = zeroMid ? 0 : 1 + Math.floor(Math.random() * 8);
      const o = zeroMid ? 1 + Math.floor(Math.random() * 9) : Math.random() < 0.35 ? 0 : 1 + Math.floor(Math.random() * 8);
      targetQty = h * 100 + t * 10 + o;
    }

    const order: TradeOrder = {
      id: this.nextOrderId++,
      from,
      to,
      resource,
      targetQty,
      timeLeft: season.orderDurationSec,
      maxTime: season.orderDurationSec,
      urgent: this.reserves[to] <= 45 || season.isElNino,
      inTransit: false,
    };

    this.orders.push(order);
  }

  public buildRouteOptions(from: ZoneId, to: ZoneId): RouteOption[] {
    const key = `${from}->${to}`;
    const candidates = CANDIDATE_PATHS[key] ?? [];
    const options: RouteOption[] = [];

    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      const isSecret = c.edgeIds.some((id) => getEdgeById(id).isSecret);
      if (isSecret) {
        const secretEdge = c.edgeIds.find((id) => getEdgeById(id).isSecret)!;
        if (!this.unlockedShortcuts.has(secretEdge)) continue;
      }

      const blocked = c.edgeIds.some((id) => this.collapsedBridges.has(id));
      const fogged = c.edgeIds.some((id) => this.foggedEdges.has(id));

      let baseSeconds = 0;
      let effectiveSeconds = 0;
      for (const id of c.edgeIds) {
        const e = getEdgeById(id);
        baseSeconds += e.travelSeconds;
        effectiveSeconds += this.foggedEdges.has(id) ? e.travelSeconds / 0.52 : e.travelSeconds;
      }

      let statusTag = 'Direct · Fast';
      let statusClass: RouteOption['statusClass'] = 'tag-fast';
      if (blocked) {
        statusTag = 'Bridge Out!';
        statusClass = 'tag-blocked';
      } else if (isSecret) {
        statusTag = fogged ? 'Shortcut · Fog' : 'Secret Express';
        statusClass = fogged ? 'tag-fog' : 'tag-secret';
      } else if (fogged) {
        statusTag = 'Fog · Slow';
        statusClass = 'tag-fog';
      } else if (c.edgeIds.length > 1 && !c.edgeIds.every((id) => getEdgeById(id).isBridge)) {
        statusTag = 'Tambo · Safe';
        statusClass = 'tag-safe';
      }

      options.push({
        id: `${key}_${i}`,
        label: c.label,
        nodes: c.nodes,
        edgeIds: c.edgeIds,
        baseSeconds,
        effectiveSeconds,
        blocked,
        fogged,
        isSecret,
        statusTag,
        statusClass,
      });
    }

    return options;
  }

  public openOrderInQuipu(orderId: number): void {
    const order = this.orders.find((o) => o.id === orderId && !o.inTransit);
    if (!order) return;
    this.selectedOrderId = order.id;
    const routes = this.buildRouteOptions(order.from, order.to);
    this.hud.openQuipuDrawer(order, routes);
  }

  private highlightRoute(routeId: string): void {
    if (this.selectedOrderId === null) return;
    const ord = this.orders.find((o) => o.id === this.selectedOrderId);
    if (!ord) return;
    const routes = this.buildRouteOptions(ord.from, ord.to);
    const chosen = routes.find((r) => r.id === routeId);
    this.highlightedRouteEdgeIds = chosen ? chosen.edgeIds : [];
  }

  private dispatchRunner(encodedQty: number, routeId: string): void {
    if (this.selectedOrderId === null) return;
    const order = this.orders.find((o) => o.id === this.selectedOrderId && !o.inTransit);
    if (!order) return;

    const routes = this.buildRouteOptions(order.from, order.to);
    const chosen = routes.find((r) => r.id === routeId);
    if (!chosen || chosen.blocked) return;

    order.inTransit = true;
    this.totalDispatches++;
    this.selectedOrderId = null;
    this.highlightedRouteEdgeIds = [];

    const exact = encodedQty === order.targetQty;
    const speedBoost = exact ? 1.25 : 0.92;

    const startPos = this.getNodePos(order.from);
    let sprite: Phaser.GameObjects.Sprite;
    if (this.chasquiHasAnim) {
      sprite = this.add
        .sprite(startPos.x, startPos.y, 'chasqui_run__f000')
        .setOrigin(this.chasquiOrigin[0], this.chasquiOrigin[1])
        .setDepth(14)
        .play('chasqui_run');
    } else {
      sprite = this.add
        .sprite(startPos.x, startPos.y, 'chasqui_idle')
        .setOrigin(0.5, 0.9)
        .setDepth(14);
    }

    // Small resource + quipu badge floating cleanly above runner head
    const badge = this.add.container(startPos.x, startPos.y - 82).setDepth(15);
    const pill = this.add.graphics();
    pill.fillStyle(exact ? 0x1e4d3b : 0x5c2c22, 0.92);
    pill.lineStyle(1.5, exact ? 0x7ef2a9 : 0xf4d27a, 1);
    pill.fillRoundedRect(-28, -12, 56, 22, 6);
    pill.strokeRoundedRect(-28, -12, 56, 22, 6);

    const icon = this.add
      .image(-16, -1, 'resources', RESOURCE_INFO[order.resource].frame)
      .setScale(0.08);
    const qtyTxt = this.add
      .text(8, -1, String(encodedQty), {
        fontFamily: 'VarelaUI, sans-serif',
        fontSize: '12px',
        color: '#f5ebd6',
      })
      .setOrigin(0.5, 0.5);
    badge.add([pill, icon, qtyTxt]);

    const runner: ActiveRunner = {
      id: this.nextRunnerId++,
      orderId: order.id,
      from: order.from,
      to: order.to,
      resource: order.resource,
      targetQty: order.targetQty,
      encodedQty,
      routeNodes: chosen.nodes,
      routeEdgeIds: chosen.edgeIds,
      segmentIndex: 0,
      segmentProgress: 0,
      speedBoost,
      sprite,
      badge,
    };

    this.runners.push(runner);
    sound.play('conch', 0.72);
    if (navigator.vibrate) navigator.vibrate(18);
    this.syncHud();
  }

  private completeDelivery(runner: ActiveRunner): void {
    const destPos = this.getNodePos(runner.to);
    runner.sprite?.destroy();
    runner.badge?.destroy();

    // Remove the completed order
    const idx = this.orders.findIndex((o) => o.id === runner.orderId);
    if (idx !== -1) this.orders.splice(idx, 1);

    const exact = runner.encodedQty === runner.targetQty;
    const diff = runner.encodedQty - runner.targetQty;

    if (exact) {
      this.accurateDeliveries++;
      this.deliveriesCompleted++;
      this.seasonDeliveries++;
      this.streak++;
      this.bestStreak = Math.max(this.bestStreak, this.streak);

      const reserveBoost = 28 + Math.min(10, this.streak * 2);
      this.reserves[runner.to] = Math.min(100, this.reserves[runner.to] + reserveBoost);
      // Accurate vertical swap also gives a small surplus bonus to the sending zone
      this.reserves[runner.from] = Math.min(100, this.reserves[runner.from] + 6);

      const pts = 150 + this.streak * 35 + this.seasonIndex * 40;
      this.score += pts;
      this.checkHighScore();

      sound.play('deliver_ok', 0.8);
      this.spawnFloatingText(destPos.x, destPos.y - 48, `+${pts} · Exact Quipu!`, '#7ef2a9');
      this.hud.showToast(
        `Exact Quipu (${runner.targetQty}) delivered to ${MAP_NODES[runner.to].shortName}! +${reserveBoost}% Food`,
        'good',
      );

      // Check secret shortcut unlocks
      if (this.streak >= 2 && !this.unlockedShortcuts.has('secret_ridge')) {
        this.unlockedShortcuts.add('secret_ridge');
        sound.play('unlock', 0.82);
        this.hud.showToast('Secret Shortcut Unlocked: High Ridge Trail (Coast ↔ N. Tambo)!', 'good');
      } else if (this.streak >= 4 && !this.unlockedShortcuts.has('secret_condor')) {
        this.unlockedShortcuts.add('secret_condor');
        sound.play('unlock', 0.82);
        this.hud.showToast('Secret Shortcut Unlocked: Condor Pass (S. Tambo ↔ Highlands)!', 'good');
      }

      // Check season progression
      const season = this.getCurrentSeason();
      if (this.seasonDeliveries >= season.targetDeliveries) {
        if (!this.endlessMode && this.seasonIndex >= SEASONS.length - 1) {
          this.triggerEnd(
            true,
            `You mastered the Qhapaq Ñan through all 5 seasons with ${this.getAccuracyPct()}% Quipu accuracy!`,
          );
          return;
        }
        this.seasonIndex++;
        this.seasonDeliveries = 0;
        const nextSeason = this.getCurrentSeason();
        sound.play('unlock', 0.85);
        this.hud.showToast(
          `Season ${nextSeason.season}: ${nextSeason.name} — ${nextSeason.elNinoNote}`,
          nextSeason.isElNino ? 'warn' : 'info',
        );
      }
    } else {
      // Misallocated famine relief!
      this.streak = 0;
      this.deliveriesCompleted++;
      const absErr = Math.abs(diff);
      if (diff < 0) {
        // Under-supplied
        const partial = absErr <= 20 ? 11 : 5;
        this.reserves[runner.to] = Math.min(100, this.reserves[runner.to] + partial);
        this.score = Math.max(0, this.score + 20);
        this.spawnFloatingText(destPos.x, destPos.y - 48, `Short by ${absErr}!`, '#ff9c90');
        this.hud.showToast(
          `Quipu Misread! Tied ${runner.encodedQty} instead of ${runner.targetQty} (${absErr} short — weak relief).`,
          'warn',
        );
      } else {
        // Over-allocated: wastes source Qollqa reserves!
        const waste = Math.min(18, Math.max(8, Math.round(absErr / 8)));
        this.reserves[runner.to] = Math.min(100, this.reserves[runner.to] + 14);
        this.reserves[runner.from] = Math.max(0, this.reserves[runner.from] - waste);
        this.spawnFloatingText(destPos.x, destPos.y - 48, `Over by ${absErr}!`, '#f4d27a');
        this.hud.showToast(
          `Quipu Over-tallied (${runner.encodedQty} vs ${runner.targetQty})! Wasted ${waste}% at ${MAP_NODES[runner.from].shortName}.`,
          'warn',
        );
      }
      sound.play('deliver_bad', 0.78);
    }

    this.syncHud();
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const label = this.add
      .text(x, y, text, {
        fontFamily: 'SpectralTitle, Georgia, serif',
        fontSize: '18px',
        color,
        stroke: '#131b32',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(25);

    this.tweens.add({
      targets: label,
      y: y - 34,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.Out',
      onComplete: () => label.destroy(),
    });
  }

  private checkHighScore(): void {
    if (this.score > this.highScore) {
      this.highScore = this.score;
      void saveState('andean_quipu_high_score', this.highScore);
    }
  }

  private triggerEnd(victory: boolean, reason: string): void {
    this.screenState = victory ? 'victory' : 'gameover';
    this.checkHighScore();
    this.hud.showEndScreen(victory, this.getSnapshot(), reason);
    if (victory) {
      sound.play('unlock', 0.9);
    } else {
      sound.play('famine_warn', 0.9);
    }
  }

  private redrawMapOverlays(): void {
    this.roadGraphics.clear();
    this.hazardGraphics.clear();

    // Draw Qhapaq Nan stone roads & suspension bridges
    for (const edge of ROAD_EDGES) {
      if (edge.isSecret && !this.unlockedShortcuts.has(edge.id)) continue;

      const p0 = this.getNodePos(edge.from);
      const p1 = this.getEdgeControlPoint(edge.id);
      const p2 = this.getNodePos(edge.to);
      const isHighlighted = this.highlightedRouteEdgeIds.includes(edge.id);
      const isCollapsed = this.collapsedBridges.has(edge.id);
      const isFogged = this.foggedEdges.has(edge.id);

      const curve = new Phaser.Curves.QuadraticBezier(
        new Phaser.Math.Vector2(p0.x, p0.y),
        new Phaser.Math.Vector2(p1.x, p1.y),
        new Phaser.Math.Vector2(p2.x, p2.y),
      );

      // Swaying offset for suspension bridges
      const sway = edge.isBridge && !isCollapsed ? Math.sin(this.simTime * 3.4) * 3.5 : 0;
      const swayCurve = new Phaser.Curves.QuadraticBezier(
        new Phaser.Math.Vector2(p0.x, p0.y),
        new Phaser.Math.Vector2(p1.x, p1.y + sway),
        new Phaser.Math.Vector2(p2.x, p2.y),
      );

      // Shadow / stone road bed
      if (isCollapsed) {
        this.roadGraphics.lineStyle(6, 0x7a2118, 0.75);
        swayCurve.draw(this.roadGraphics, 24);
        // Draw broken bridge chasm X at midpoint
        const mid = swayCurve.getPoint(0.5);
        const rem = this.collapsedBridges.get(edge.id) ?? 0;
        const repairPct = 1 - rem / 14;
        this.hazardGraphics.fillStyle(0x2b1210, 0.92);
        this.hazardGraphics.fillCircle(mid.x, mid.y, 18);
        this.hazardGraphics.lineStyle(3, 0xff6b57, 1);
        this.hazardGraphics.strokeCircle(mid.x, mid.y, 18);
        // Repair arc
        this.hazardGraphics.lineStyle(3, 0xf4d27a, 1);
        this.hazardGraphics.beginPath();
        this.hazardGraphics.arc(
          mid.x,
          mid.y,
          22,
          -Math.PI / 2,
          -Math.PI / 2 + Math.PI * 2 * repairPct,
          false,
        );
        this.hazardGraphics.strokePath();
        // X icon
        this.hazardGraphics.lineStyle(3, 0xff9c90, 1);
        this.hazardGraphics.lineBetween(mid.x - 7, mid.y - 7, mid.x + 7, mid.y + 7);
        this.hazardGraphics.lineBetween(mid.x + 7, mid.y - 7, mid.x - 7, mid.y + 7);
      } else {
        const outerColor = isHighlighted
          ? 0xf4d27a
          : edge.isSecret
            ? 0x2c9b9b
            : edge.isBridge
              ? 0x6b4423
              : 0x3b352e;
        const innerColor = isHighlighted
          ? 0xfff3c4
          : edge.isSecret
            ? 0x7ef2e8
            : edge.isBridge
              ? 0xd4a359
              : 0xdccbb1;

        this.roadGraphics.lineStyle(isHighlighted ? 11 : 8, outerColor, 0.9);
        swayCurve.draw(this.roadGraphics, 28);
        this.roadGraphics.lineStyle(isHighlighted ? 5 : 4, innerColor, 0.95);
        swayCurve.draw(this.roadGraphics, 28);

        // Bridge wooden slats visual accent
        if (edge.isBridge) {
          this.roadGraphics.lineStyle(2, 0x5c3718, 0.9);
          for (let s = 1; s <= 7; s++) {
            const pt = swayCurve.getPoint(s / 8);
            this.roadGraphics.lineBetween(pt.x, pt.y - 6, pt.x, pt.y + 6);
          }
        }
      }

      // Drifting mountain fog clouds over fogged edges
      if (isFogged) {
        const puffs = this.fogPuffs.filter((p) => p.edgeId === edge.id);
        for (const puff of puffs) {
          const pt = curve.getPoint(puff.x);
          const driftX = Math.sin(this.simTime * 1.1 + puff.phase) * 10;
          const driftY = Math.cos(this.simTime * 0.8 + puff.phase) * 6;
          this.hazardGraphics.fillStyle(0xd8e6f5, 0.44);
          this.hazardGraphics.fillCircle(pt.x + driftX, pt.y + puff.y + driftY, puff.r);
        }
      }
    }

    // Update Qollqa in-world reserve bars & pulsing order badges
    const pulse = 1 + Math.sin(this.simTime * 5.2) * 0.08;
    for (const z of ZONE_IDS) {
      const vis = this.stations.get(z);
      if (!vis) continue;

      // Mini reserve bar inside nameplate
      const pct = Phaser.Math.Clamp(this.reserves[z] / 100, 0, 1);
      vis.reserveBar.clear();
      vis.reserveBar.fillStyle(0x0b1120, 0.85);
      vis.reserveBar.fillRoundedRect(-44, 44, 88, 6, 3);
      const barColor = pct <= 0.25 ? 0xe04838 : pct <= 0.5 ? 0xe2a738 : 0x5ee694;
      vis.reserveBar.fillStyle(barColor, 1);
      vis.reserveBar.fillRoundedRect(-44, 44, Math.max(4, 88 * pct), 6, 3);

      // Show pulsing badge if this Qollqa has an active waiting order destined for it
      const waitingOrder = this.orders.find((o) => !o.inTransit && o.to === z);
      if (waitingOrder && this.screenState === 'playing') {
        vis.orderBadge.setVisible(true);
        vis.orderBadge.setScale(pulse);
        vis.orderBadgeText.setText(`${waitingOrder.targetQty}`);
        vis.orderBadgeBg.clear();
        const isUrgent = waitingOrder.urgent || waitingOrder.timeLeft <= 12;
        vis.orderBadgeBg.fillStyle(isUrgent ? 0xc83a2b : 0xc85232, 0.96);
        vis.orderBadgeBg.lineStyle(2, 0xf4d27a, 1);
        vis.orderBadgeBg.fillRoundedRect(-30, -15, 60, 30, 8);
        vis.orderBadgeBg.strokeRoundedRect(-30, -15, 60, 30, 8);
      } else {
        vis.orderBadge.setVisible(false);
      }
    }
  }

  private getAccuracyPct(): number {
    if (this.deliveriesCompleted === 0) return 100;
    return Math.round((this.accurateDeliveries / this.deliveriesCompleted) * 100);
  }

  public getSnapshot(): GameStateSnapshot {
    const season = this.getCurrentSeason();
    const minReserve = Math.min(this.reserves.coast, this.reserves.terraces, this.reserves.highlands);
    return {
      screen: this.screenState,
      score: this.score,
      highScore: this.highScore,
      season: season.season,
      seasonName: season.name,
      isElNino: season.isElNino,
      deliveriesCompleted: this.deliveriesCompleted,
      seasonDeliveries: this.seasonDeliveries,
      seasonTarget: season.targetDeliveries,
      accurateDeliveries: this.accurateDeliveries,
      totalDispatches: this.totalDispatches,
      accuracyPct: this.getAccuracyPct(),
      streak: this.streak,
      bestStreak: this.bestStreak,
      reserves: {
        coast: Math.round(this.reserves.coast),
        terraces: Math.round(this.reserves.terraces),
        highlands: Math.round(this.reserves.highlands),
      },
      activeOrdersCount: this.orders.filter((o) => !o.inTransit).length,
      activeRunnersCount: this.runners.length,
      unlockedShortcuts: Array.from(this.unlockedShortcuts),
      lives: Math.ceil(minReserve / 34),
      player: {
        x: Math.round(this.getNodePos('terraces').x),
        y: Math.round(this.getNodePos('terraces').y),
      },
    };
  }

  private syncHud(): void {
    this.hud.updateHud(this.getSnapshot(), this.orders);
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
  }

  public openFirstWaitingOrder(): void {
    const first = this.orders.find((o) => !o.inTransit);
    if (first) this.openOrderInQuipu(first.id);
  }

  public dispatchOpenOrderForTest(exact = true): void {
    if (this.selectedOrderId === null) {
      this.openFirstWaitingOrder();
    }
    const ord = this.orders.find((o) => o.id === this.selectedOrderId);
    if (!ord) return;
    this.hud.setEncodedDigitsForTest(exact ? ord.targetQty : Math.max(0, ord.targetQty - 10));
    this.hud.triggerDispatch();
  }
}
