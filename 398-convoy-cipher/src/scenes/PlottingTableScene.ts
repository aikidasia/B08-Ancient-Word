import Phaser from 'phaser';
import { buildRouteWaypoints, LANE_WAYPOINTS, PORTS } from '../data';
import { GameSimulation } from '../simulation';
import { LaneId, SimEvent, TheaterId, Vec2 } from '../types';

export interface PlottingCallbacks {
  getSelectedTheater: () => TheaterId;
  getSelectedLane: () => LaneId;
  isReconMode: () => boolean;
  onMapClickPort: (theater: TheaterId) => void;
  onMapClickLane: (lane: LaneId) => void;
  onMapClickRecon: (pos: Vec2) => void;
  onSelectConvoy: (convoyId: number | null) => void;
  getSelectedConvoyId: () => number | null;
}

interface BurstEffect {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: number;
  alpha: number;
}

export class PlottingTableScene extends Phaser.Scene {
  private sim!: GameSimulation;
  private cb!: PlottingCallbacks;

  private chartImage!: Phaser.GameObjects.Image;
  private gridGfx!: Phaser.GameObjects.Graphics;
  private laneGfx!: Phaser.GameObjects.Graphics;
  private radarGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;

  private portLabels: Map<string, Phaser.GameObjects.Text> = new Map();
  private convoySprites: Map<
    number,
    {
      container: Phaser.GameObjects.Container;
      ship: Phaser.GameObjects.Image;
      escort1: Phaser.GameObjects.Image;
      escort2: Phaser.GameObjects.Image;
      label: Phaser.GameObjects.Text;
    }
  > = new Map();
  private wolfpackSprites: Map<
    number,
    { container: Phaser.GameObjects.Container; icon: Phaser.GameObjects.Image; label: Phaser.GameObjects.Text }
  > = new Map();
  private stormSprites: Map<number, Phaser.GameObjects.Image> = new Map();
  private reconSprites: Map<number, Phaser.GameObjects.Image> = new Map();

  private bursts: BurstEffect[] = [];
  private radarAngle = 0;

  // Chart screen-space bounds
  private mapRect = { x: 0, y: 0, w: 800, h: 450 };

  private simEventHandler?: (ev: SimEvent) => void;
  private resizeHandler?: () => void;

  constructor() {
    super('PlottingTableScene');
  }

  public bind(sim: GameSimulation, cb: PlottingCallbacks): void {
    this.sim = sim;
    this.cb = cb;
  }

  preload(): void {
    this.load.image('atlantic_chart', 'assets/backgrounds/atlantic_chart.png');
    this.load.image('convoy_block', 'assets/sprites/convoy_block.png');
    this.load.image('escort_block', 'assets/sprites/escort_block.png');
    this.load.image('uboat_token', 'assets/sprites/uboat_token.png');
    this.load.image('recon_plane', 'assets/sprites/recon_plane.png');
    this.load.image('storm_cloud', 'assets/sprites/storm_cloud.png');
  }

  create(): void {
    // Reset per-run collections safely on scene create/restart
    this.portLabels.clear();
    this.convoySprites.clear();
    this.wolfpackSprites.clear();
    this.stormSprites.clear();
    this.reconSprites.clear();
    this.bursts = [];
    this.radarAngle = 0;

    this.cameras.main.setBackgroundColor('#161c20');

    this.chartImage = this.add.image(0, 0, 'atlantic_chart').setOrigin(0.5, 0.5).setDepth(0);
    this.gridGfx = this.add.graphics().setDepth(2);
    this.laneGfx = this.add.graphics().setDepth(4);
    this.radarGfx = this.add.graphics().setDepth(6);
    this.fxGfx = this.add.graphics().setDepth(25);

    // Port markers & crisp backed labels
    for (const port of Object.values(PORTS)) {
      const label = this.add
        .text(0, 0, port.shortLabel, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '11px',
          fontStyle: 'bold',
          color: port.kind === 'source' ? '#f5e7c4' : '#ffe29c',
          backgroundColor: 'rgba(18, 24, 22, 0.82)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 0)
        .setDepth(18);
      this.portLabels.set(port.id, label);
    }

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.handlePointerDown(pointer.x, pointer.y);
    });

    this.simEventHandler = (ev: SimEvent) => this.handleSimEvent(ev);
    this.sim.on('event', this.simEventHandler);

    this.resizeHandler = () => this.layoutMap();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      if (this.simEventHandler) this.sim.off('event', this.simEventHandler);
    });

    this.layoutMap();
  }

  private lastLayoutScreen: string = '';

  private layoutMap(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    this.lastLayoutScreen = this.sim.screen;

    const isTitle = this.sim.screen === 'title';
    const compact = w <= 760 || h <= 440;
    const topBarH = isTitle ? 0 : w <= 960 ? (compact ? 44 : 48) : 54;
    const deskW = isTitle || compact ? 0 : w <= 960 ? 292 : 332;

    const availW = Math.max(240, w - deskW);
    const availH = Math.max(200, h - topBarH);

    // Fit 2:1 chart cleanly while filling the plotting table generously
    const chartAspect = 2048 / 1024;
    let drawW = availW;
    let drawH = drawW / chartAspect;
    if (drawH < availH) {
      drawH = availH;
      drawW = drawH * chartAspect;
    }
    // Clamp horizontal overflow so both North America & Europe stay fully visible
    if (drawW > availW * 1.04) {
      drawW = availW;
      drawH = drawW / chartAspect;
    }

    const cx = availW * 0.5;
    const cy = topBarH + availH * 0.5;

    this.chartImage.setPosition(cx, cy).setDisplaySize(drawW, drawH);
    this.mapRect = {
      x: cx - drawW * 0.5,
      y: cy - drawH * 0.5,
      w: drawW,
      h: drawH,
    };

    for (const [id, label] of this.portLabels.entries()) {
      const p = this.toScreen(PORTS[id].pos);
      label.setPosition(p.x, p.y + 10);
    }
  }

  private toScreen(pos: Vec2): { x: number; y: number } {
    return {
      x: this.mapRect.x + pos.x * this.mapRect.w,
      y: this.mapRect.y + pos.y * this.mapRect.h,
    };
  }

  private toNormalized(sx: number, sy: number): Vec2 {
    return {
      x: (sx - this.mapRect.x) / Math.max(1, this.mapRect.w),
      y: (sy - this.mapRect.y) / Math.max(1, this.mapRect.h),
    };
  }

  private handlePointerDown(sx: number, sy: number): void {
    if (this.sim.screen !== 'playing') return;
    if (sx < this.mapRect.x || sx > this.mapRect.x + this.mapRect.w) return;
    if (sy < this.mapRect.y || sy > this.mapRect.y + this.mapRect.h) return;

    const norm = this.toNormalized(sx, sy);

    // 1. Recon targeting mode
    if (this.cb.isReconMode()) {
      this.cb.onMapClickRecon(norm);
      return;
    }

    // 2. Click on a theater port to switch destination
    for (const port of Object.values(PORTS)) {
      if (port.kind === 'theater' && port.theaterId) {
        const sp = this.toScreen(port.pos);
        if (Math.hypot(sp.x - sx, sp.y - sy) < 32) {
          this.cb.onMapClickPort(port.theaterId);
          return;
        }
      }
    }

    // 3. Click on an active convoy to select it for mid-voyage rerouting
    for (const c of this.sim.convoys) {
      const sp = this.toScreen(c.pos);
      if (Math.hypot(sp.x - sx, sp.y - sy) < 28) {
        this.cb.onSelectConvoy(c.id);
        return;
      }
    }

    // 4. Click on a lane waypoint node: reroute selected convoy or select lane
    const lanes: LaneId[] = ['NORTH', 'CENTER', 'SOUTH'];
    for (const lane of lanes) {
      const pts = LANE_WAYPOINTS[lane];
      for (let i = 1; i < pts.length; i++) {
        const sp = this.toScreen(pts[i]);
        if (Math.hypot(sp.x - sx, sp.y - sy) < 26) {
          const selConvoy = this.cb.getSelectedConvoyId();
          if (selConvoy !== null) {
            this.sim.rerouteConvoy(selConvoy, pts[i]);
            this.cb.onSelectConvoy(null);
          } else {
            this.cb.onMapClickLane(lane);
          }
          return;
        }
      }
    }

    this.cb.onSelectConvoy(null);
  }

  private handleSimEvent(ev: SimEvent): void {
    if (!ev.pos) return;
    const sp = this.toScreen(ev.pos);
    if (ev.type === 'recon_ping') {
      this.bursts.push({ x: sp.x, y: sp.y, radius: 6, maxRadius: 88, color: 0x7fd8ff, alpha: 0.9 });
    } else if (ev.type === 'convoy_attacked' || ev.type === 'convoy_sunk') {
      this.bursts.push({
        x: sp.x,
        y: sp.y,
        radius: 5,
        maxRadius: ev.type === 'convoy_sunk' ? 56 : 36,
        color: 0xe35244,
        alpha: 0.95,
      });
    } else if (ev.type === 'convoy_arrived' || ev.type === 'quota_completed') {
      this.bursts.push({ x: sp.x, y: sp.y, radius: 6, maxRadius: 48, color: 0x8be08f, alpha: 0.9 });
    } else if (ev.type === 'intercept_decrypted') {
      this.bursts.push({ x: sp.x, y: sp.y, radius: 8, maxRadius: 64, color: 0xf2b84b, alpha: 0.9 });
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.sim.step(dt);
    if (this.lastLayoutScreen !== this.sim.screen) {
      this.layoutMap();
    }

    this.radarAngle += dt * 0.9;
    this.drawGridAndRadar();
    this.drawSeaLanes();
    this.syncStorms();
    this.syncWolfpacks();
    this.syncConvoys();
    this.syncReconFlights();
    this.drawBursts(dt);
  }

  private drawGridAndRadar(): void {
    this.gridGfx.clear();
    this.radarGfx.clear();

    // Escort Fuel Coverage arcs from Halifax & Britain
    const hal = this.toScreen(PORTS.HAL.pos);
    const uk = this.toScreen(PORTS.UK.pos);
    const reachPx = (0.12 + this.sim.escortFuelRange * 0.25) * this.mapRect.w;

    this.gridGfx.lineStyle(1.5, 0x89b399, 0.28);
    this.gridGfx.strokeCircle(hal.x, hal.y, reachPx);
    this.gridGfx.strokeCircle(uk.x, uk.y, reachPx);

    // Subtle radar ring sweeping in central Atlantic
    const center = this.toScreen({ x: 0.52, y: 0.52 });
    const radarR = Math.min(this.mapRect.w, this.mapRect.h) * 0.34;
    this.radarGfx.lineStyle(1, 0xc9a45c, 0.14);
    this.radarGfx.strokeCircle(center.x, center.y, radarR * 0.5);
    this.radarGfx.strokeCircle(center.x, center.y, radarR);

    this.radarGfx.lineStyle(2, 0x99d9a4, 0.22);
    this.radarGfx.beginPath();
    this.radarGfx.moveTo(center.x, center.y);
    this.radarGfx.lineTo(
      center.x + Math.cos(this.radarAngle) * radarR,
      center.y + Math.sin(this.radarAngle) * radarR
    );
    this.radarGfx.strokePath();

    // Port pins
    for (const port of Object.values(PORTS)) {
      const sp = this.toScreen(port.pos);
      const isSelected = port.theaterId && port.theaterId === this.cb.getSelectedTheater();
      this.gridGfx.fillStyle(port.kind === 'source' ? 0xd9c28b : isSelected ? 0xf5cf6b : 0xc9a45c, 1);
      this.gridGfx.fillCircle(sp.x, sp.y, isSelected ? 7 : 5);
      this.gridGfx.lineStyle(2, 0x1a1e1c, 0.9);
      this.gridGfx.strokeCircle(sp.x, sp.y, isSelected ? 7 : 5);
    }
  }

  private drawSeaLanes(): void {
    this.laneGfx.clear();

    const selTheater = this.cb.getSelectedTheater();
    const selLane = this.cb.getSelectedLane();
    const lanes: LaneId[] = ['NORTH', 'CENTER', 'SOUTH', 'PACIFIC'];

    for (const lane of lanes) {
      const pts = LANE_WAYPOINTS[lane];
      const isActive =
        (selTheater === 'PAC' && lane === 'PACIFIC') ||
        (selTheater !== 'PAC' && lane === selLane);
      this.laneGfx.lineStyle(isActive ? 2.5 : 1.3, isActive ? 0xf2d184 : 0xc2d4d8, isActive ? 0.72 : 0.22);

      const fullPts =
        lane === 'PACIFIC'
          ? pts
          : isActive
            ? buildRouteWaypoints(selTheater, lane)
            : pts;

      for (let i = 0; i < fullPts.length - 1; i++) {
        const a = this.toScreen(fullPts[i]);
        const b = this.toScreen(fullPts[i + 1]);
        this.drawDashedLine(this.laneGfx, a.x, a.y, b.x, b.y, isActive ? 10 : 7, 6);
      }

      // Clickable waypoint brass rings
      if (lane !== 'PACIFIC') {
        for (let i = 1; i < pts.length; i++) {
          const sp = this.toScreen(pts[i]);
          this.laneGfx.fillStyle(isActive ? 0xf2d184 : 0x6f8791, isActive ? 0.9 : 0.45);
          this.laneGfx.fillCircle(sp.x, sp.y, isActive ? 5 : 3.5);
        }
      }
    }

    // Active convoy routes
    const selConvoyId = this.cb.getSelectedConvoyId();
    for (const c of this.sim.convoys) {
      const selected = c.id === selConvoyId;
      this.laneGfx.lineStyle(selected ? 2.5 : 1.5, selected ? 0x8ef59b : 0xefe3c2, selected ? 0.85 : 0.45);
      let prev = this.toScreen(c.pos);
      for (let i = c.waypointIndex; i < c.waypoints.length; i++) {
        const next = this.toScreen(c.waypoints[i]);
        this.laneGfx.beginPath();
        this.laneGfx.moveTo(prev.x, prev.y);
        this.laneGfx.lineTo(next.x, next.y);
        this.laneGfx.strokePath();
        prev = next;
      }
    }
  }

  private drawDashedLine(
    g: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dash: number,
    gap: number
  ): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1) return;
    const steps = Math.floor(len / (dash + gap));
    const ux = dx / len;
    const uy = dy / len;
    for (let i = 0; i <= steps; i++) {
      const start = i * (dash + gap);
      const end = Math.min(len, start + dash);
      g.beginPath();
      g.moveTo(x1 + ux * start, y1 + uy * start);
      g.lineTo(x1 + ux * end, y1 + uy * end);
      g.strokePath();
    }
  }

  private syncStorms(): void {
    const alive = new Set<number>();
    const scale = Math.max(0.26, Math.min(0.45, this.mapRect.w / 2400));

    for (const s of this.sim.storms) {
      alive.add(s.id);
      let sprite = this.stormSprites.get(s.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, 'storm_cloud').setDepth(8).setAlpha(0.76);
        this.stormSprites.set(s.id, sprite);
      }
      const sp = this.toScreen(s.pos);
      sprite.setPosition(sp.x, sp.y).setRotation(s.rotation).setScale(scale);
    }

    for (const [id, sprite] of this.stormSprites.entries()) {
      if (!alive.has(id)) {
        sprite.destroy();
        this.stormSprites.delete(id);
      }
    }
  }

  private syncWolfpacks(): void {
    const alive = new Set<number>();
    const tokenScale = Math.max(0.18, Math.min(0.28, this.mapRect.w / 3800));

    for (const wp of this.sim.wolfpacks) {
      const visible = wp.revealedByCipher || wp.coveredByRecon;
      if (!visible) continue;

      alive.add(wp.id);
      let entry = this.wolfpackSprites.get(wp.id);
      if (!entry) {
        const container = this.add.container(0, 0).setDepth(12);
        const icon = this.add.image(0, 0, 'uboat_token').setScale(tokenScale);
        const label = this.add
          .text(0, 18, '', {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '10px',
            fontStyle: 'bold',
            color: '#ffd6cf',
            backgroundColor: 'rgba(60, 16, 14, 0.85)',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5, 0);
        container.add([icon, label]);
        entry = { container, icon, label };
        this.wolfpackSprites.set(wp.id, entry);
      }

      const sp = this.toScreen(wp.pos);
      entry.container.setPosition(sp.x, sp.y);
      entry.icon.setScale(tokenScale);
      const tag = wp.coveredByRecon ? `PACK ${wp.codeName} [RECON]` : `PACK ${wp.codeName} [CIPHER]`;
      entry.label.setText(tag);
      entry.label.setColor(wp.coveredByRecon ? '#b8f5bf' : '#ffd27a');

      // Draw danger patrol ring
      const rPx = wp.radius * this.mapRect.w;
      this.radarGfx.lineStyle(2, wp.coveredByRecon ? 0x73c97b : 0xe09b3d, 0.72);
      this.radarGfx.strokeCircle(sp.x, sp.y, rPx);
      this.radarGfx.fillStyle(wp.coveredByRecon ? 0x73c97b : 0xc9473b, 0.13);
      this.radarGfx.fillCircle(sp.x, sp.y, rPx);
    }

    for (const [id, entry] of this.wolfpackSprites.entries()) {
      if (!alive.has(id)) {
        entry.container.destroy();
        this.wolfpackSprites.delete(id);
      }
    }
  }

  private syncConvoys(): void {
    const alive = new Set<number>();
    const shipScale = Math.max(0.18, Math.min(0.28, this.mapRect.w / 3700));
    const escortScale = shipScale * 0.72;
    const selConvoyId = this.cb.getSelectedConvoyId();

    for (const c of this.sim.convoys) {
      alive.add(c.id);
      let entry = this.convoySprites.get(c.id);
      if (!entry) {
        const container = this.add.container(0, 0).setDepth(15);
        const ship = this.add.image(0, 0, 'convoy_block');
        const escort1 = this.add.image(-6, -15, 'escort_block');
        const escort2 = this.add.image(-6, 15, 'escort_block');
        const label = this.add
          .text(0, 16, c.codeName, {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '10px',
            fontStyle: 'bold',
            color: '#f5ecd5',
            backgroundColor: 'rgba(18, 26, 22, 0.82)',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5, 0);
        container.add([escort1, escort2, ship, label]);
        entry = { container, ship, escort1, escort2, label };
        this.convoySprites.set(c.id, entry);
      }

      const sp = this.toScreen(c.pos);
      entry.container.setPosition(sp.x, sp.y);
      entry.ship.setScale(shipScale).setRotation(c.angle);

      const showE1 = c.escorts >= 1;
      const showE2 = c.escorts >= 2;
      entry.escort1
        .setVisible(showE1)
        .setScale(escortScale)
        .setRotation(c.angle)
        .setAlpha(c.escortInRange ? 1 : 0.35);
      entry.escort2
        .setVisible(showE2)
        .setScale(escortScale)
        .setRotation(c.angle)
        .setAlpha(c.escortInRange ? 1 : 0.35);

      const hpStr = c.hp < 100 ? ` ${Math.max(0, Math.round(c.hp))}%` : '';
      entry.label.setText(`${c.codeName}${hpStr}`);

      if (c.underAttack) {
        entry.ship.setTint(0xff6b5c);
      } else if (c.id === selConvoyId) {
        entry.ship.setTint(0xa8ffb0);
      } else {
        entry.ship.clearTint();
      }
    }

    for (const [id, entry] of this.convoySprites.entries()) {
      if (!alive.has(id)) {
        entry.container.destroy();
        this.convoySprites.delete(id);
      }
    }
  }

  private syncReconFlights(): void {
    const alive = new Set<number>();
    const scale = Math.max(0.16, Math.min(0.24, this.mapRect.w / 4200));

    for (const rf of this.sim.reconFlights) {
      alive.add(rf.id);
      let sprite = this.reconSprites.get(rf.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, 'recon_plane').setDepth(22);
        this.reconSprites.set(rf.id, sprite);
      }
      const sp = this.toScreen(rf.pos);
      sprite.setPosition(sp.x, sp.y).setRotation(rf.angle).setScale(scale);
    }

    for (const [id, sprite] of this.reconSprites.entries()) {
      if (!alive.has(id)) {
        sprite.destroy();
        this.reconSprites.delete(id);
      }
    }
  }

  private drawBursts(dt: number): void {
    this.fxGfx.clear();
    for (const b of this.bursts) {
      b.radius += dt * 95;
      b.alpha = Math.max(0, 1 - b.radius / b.maxRadius);
      this.fxGfx.lineStyle(2.5, b.color, b.alpha);
      this.fxGfx.strokeCircle(b.x, b.y, b.radius);
    }
    this.bursts = this.bursts.filter((b) => b.radius < b.maxRadius);
  }
}
