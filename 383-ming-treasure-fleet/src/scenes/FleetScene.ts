import Phaser from 'phaser';
import { PORTS, PORT_ORDER, SEA_LANES, getLaneWaypoints } from '../data';
import type { FleetController } from '../state';
import type { FleetState, PortId } from '../types';

interface WindRibbon {
  nx: number;
  ny: number;
  speed: number;
  length: number;
  alpha: number;
}

interface PortMarker {
  id: PortId;
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Arc;
  dot: Phaser.GameObjects.Arc;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
}

export class FleetScene extends Phaser.Scene {
  private controller!: FleetController;
  private chartBg!: Phaser.GameObjects.Image;
  private dioramaBg!: Phaser.GameObjects.Image;
  private laneGfx!: Phaser.GameObjects.Graphics;
  private windGfx!: Phaser.GameObjects.Graphics;
  private wakeGfx!: Phaser.GameObjects.Graphics;
  private stormGfx!: Phaser.GameObjects.Graphics;
  private shipSprite!: Phaser.GameObjects.Image;
  private raiderSprite!: Phaser.GameObjects.Image;
  private portMarkers: Map<PortId, PortMarker> = new Map();

  private windRibbons: WindRibbon[] = [];
  private wakePoints: Array<{ x: number; y: number; alpha: number }> = [];
  private simTime = 0;
  private viewRect = { x: 0, y: 0, w: 1280, h: 720 };
  private currentBgKey = 'port_nanjing';
  private isChartVisible = true;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private stateChangeHandler?: (state: FleetState) => void;

  constructor() {
    super({ key: 'FleetScene' });
  }

  public setController(controller: FleetController): void {
    this.controller = controller;
  }

  preload(): void {
    this.load.image('maritime_chart', 'assets/backgrounds/maritime_chart.png');
    this.load.image('port_nanjing', 'assets/backgrounds/port_nanjing.png');
    this.load.image('port_malacca', 'assets/backgrounds/port_malacca.png');
    this.load.image('port_calicut', 'assets/backgrounds/port_calicut.png');
    this.load.image('port_hormuz', 'assets/backgrounds/port_hormuz.png');
    this.load.image('port_malindi', 'assets/backgrounds/port_malindi.png');
    this.load.image('treasure_junk', 'assets/sprites/treasure_junk.png');
    this.load.image('raider_junk', 'assets/sprites/raider_junk.png');
  }

  create(): void {
    this.simTime = 0;
    this.wakePoints = [];
    this.portMarkers.clear();
    this.windRibbons = [];

    for (let i = 0; i < 26; i++) {
      this.windRibbons.push({
        nx: (i * 0.043 + 0.07) % 1,
        ny: 0.14 + ((i * 0.19) % 0.74),
        speed: 0.035 + (i % 5) * 0.008,
        length: 0.045 + (i % 3) * 0.018,
        alpha: 0.18 + (i % 4) * 0.06,
      });
    }

    // 1. Maritime Chart background (always rendered beneath)
    this.chartBg = this.add.image(0, 0, 'maritime_chart').setOrigin(0.5, 0.5).setDepth(1);

    // 2. Sea lanes, monsoon wind ribbons, and wake graphics
    this.laneGfx = this.add.graphics().setDepth(3);
    this.windGfx = this.add.graphics().setDepth(4);
    this.wakeGfx = this.add.graphics().setDepth(5);

    // 3. Port markers on the chart
    for (const pid of PORT_ORDER) {
      const cfg = PORTS[pid];
      const container = this.add.container(0, 0).setDepth(8);
      const ring = this.add.circle(0, 0, 16, 0x3c7b72, 0.25).setStrokeStyle(2.5, 0xe9c16b, 0.95);
      const dot = this.add.circle(0, 0, 7, 0xa82e24, 1).setStrokeStyle(2, 0xfdf3e1, 1);
      const labelText = this.add
        .text(0, 22, cfg.name, {
          fontFamily: 'MingSerif, Georgia, serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#fdf3e1',
          stroke: '#1d140c',
          strokeThickness: 3,
        })
        .setOrigin(0.5, 0.5);
      const labelBg = this.add
        .rectangle(0, 22, labelText.width + 14, 22, 0x1d2e34, 0.84)
        .setStrokeStyle(1, 0xc79434, 0.85);

      const hitZone = this.add.zone(0, 4, 58, 58).setInteractive({ useHandCursor: true });
      hitZone.on('pointerdown', () => {
        if (this.controller.state.phase === 'chart') {
          this.controller.sailToPort(pid);
        }
      });

      container.add([ring, dot, labelBg, labelText, hitZone]);
      this.portMarkers.set(pid, { id: pid, container, ring, dot, labelBg, labelText, hitZone });
    }

    // 4. Treasure Junk & Raider sprites on the chart
    this.shipSprite = this.add.image(0, 0, 'treasure_junk').setOrigin(0.5, 0.62).setDepth(12);
    this.raiderSprite = this.add
      .image(0, 0, 'raider_junk')
      .setOrigin(0.5, 0.62)
      .setDepth(11)
      .setVisible(false);

    // 5. Storm squall overlay graphics
    this.stormGfx = this.add.graphics().setDepth(14);

    // 6. Port Diorama backdrop (shown smoothly when in port/shipyard/court/summary)
    this.dioramaBg = this.add
      .image(0, 0, 'port_nanjing')
      .setOrigin(0.5, 0.5)
      .setDepth(20)
      .setAlpha(0);

    // Layout once immediately and subscribe to resize
    this.layoutScene(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.stateChangeHandler = (state: FleetState) => {
      this.syncFromState(state);
    };
    this.controller.on('change', this.stateChangeHandler);
    this.syncFromState(this.controller.state);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      if (this.stateChangeHandler) this.controller.off('change', this.stateChangeHandler);
    });
  }

  private layoutScene(width: number, height: number): void {
    const w = Math.max(width, 320);
    const h = Math.max(height, 240);

    // Cover-scale 2048x1024 backgrounds cleanly without distortion
    const texW = 2048;
    const texH = 1024;
    const scale = Math.max(w / texW, h / texH);
    const drawW = texW * scale;
    const drawH = texH * scale;

    this.chartBg.setPosition(w * 0.5, h * 0.5).setDisplaySize(drawW, drawH);
    this.dioramaBg.setPosition(w * 0.5, h * 0.5).setDisplaySize(drawW * 1.04, drawH * 1.04);

    // Compute visible chart rectangle so normalized (nx, ny) map cleanly onto the rendered chart
    this.viewRect = {
      x: (w - drawW) * 0.5,
      y: (h - drawH) * 0.5,
      w: drawW,
      h: drawH,
    };

    const shipScale = Phaser.Math.Clamp(Math.min(w, h) / 2600, 0.14, 0.24);
    this.shipSprite.setScale(shipScale);
    this.raiderSprite.setScale(shipScale * 1.15);

    this.redrawSeaLanes();
    this.positionPortMarkers();
  }

  private normToWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.viewRect.x + nx * this.viewRect.w,
      y: this.viewRect.y + ny * this.viewRect.h,
    };
  }

  private redrawSeaLanes(): void {
    this.laneGfx.clear();
    const state = this.controller.state;

    for (const [key, pts] of Object.entries(SEA_LANES)) {
      const [, toId] = key.split('->') as [PortId, PortId];
      const unlocked = PORTS[toId].unlockVoyage <= state.voyage;
      const color = unlocked ? 0xe9c16b : 0x7d8c8a;
      const alpha = unlocked ? 0.65 : 0.25;

      this.laneGfx.lineStyle(unlocked ? 2.5 : 1.5, color, alpha);
      const worldPts = pts.map((p) => this.normToWorld(p.nx, p.ny));

      // Draw dashed Ming chart ink-and-gold route curve
      for (let i = 0; i < worldPts.length - 1; i++) {
        const a = worldPts[i];
        const b = worldPts[i + 1];
        const dist = Phaser.Math.Distance.Between(a.x, a.y, b.x, b.y);
        const steps = Math.max(4, Math.floor(dist / 14));
        for (let s = 0; s < steps; s += 2) {
          const t0 = s / steps;
          const t1 = Math.min(1, (s + 1) / steps);
          this.laneGfx.beginPath();
          this.laneGfx.moveTo(Phaser.Math.Linear(a.x, b.x, t0), Phaser.Math.Linear(a.y, b.y, t0));
          this.laneGfx.lineTo(Phaser.Math.Linear(a.x, b.x, t1), Phaser.Math.Linear(a.y, b.y, t1));
          this.laneGfx.strokePath();
        }
      }
    }
  }

  private positionPortMarkers(): void {
    const state = this.controller.state;
    const reachable = state.phase === 'chart' ? this.controller.getReachablePorts() : [];

    for (const pid of PORT_ORDER) {
      const marker = this.portMarkers.get(pid);
      if (!marker) continue;
      const cfg = PORTS[pid];
      const pos = this.normToWorld(cfg.nx, cfg.ny);
      marker.container.setPosition(pos.x, pos.y);

      const unlocked = cfg.unlockVoyage <= state.voyage;
      const isCurrent = state.currentPort === pid;
      const isReachable = reachable.includes(pid);

      marker.container.setAlpha(unlocked ? 1 : 0.42);
      marker.dot.setFillStyle(isCurrent ? 0xe9c16b : isReachable ? 0x63a499 : 0xa82e24, 1);
      marker.ring.setStrokeStyle(isReachable ? 3 : 2, isReachable ? 0x8ad4c7 : 0xe9c16b, isReachable ? 1 : 0.7);
      marker.ring.setScale(isReachable ? 1.15 : 1);
    }
  }

  private syncFromState(state: FleetState): void {
    const showChart =
      state.phase === 'title' ||
      state.phase === 'chart' ||
      state.phase === 'sailing' ||
      state.phase === 'encounter';

    this.isChartVisible = showChart;

    const targetBg = PORTS[state.currentPort].bgKey;
    if (this.currentBgKey !== targetBg) {
      this.currentBgKey = targetBg;
      this.dioramaBg.setTexture(targetBg);
      this.layoutScene(this.scale.width, this.scale.height);
    }

    this.tweens.killTweensOf(this.dioramaBg);
    this.tweens.add({
      targets: this.dioramaBg,
      alpha: showChart ? 0 : 1,
      duration: 380,
      ease: 'Sine.easeInOut',
    });

    this.redrawSeaLanes();
    this.positionPortMarkers();

    // Show raider sprite during raider encounter
    const isRaider = state.phase === 'encounter' && state.encounter?.kind === 'raiders';
    this.raiderSprite.setVisible(isRaider);
  }

  private samplePolyline(pts: Array<{ nx: number; ny: number }>, t: number): { nx: number; ny: number; dx: number } {
    if (pts.length < 2) return { nx: pts[0].nx, ny: pts[0].ny, dx: -1 };
    const clamped = Phaser.Math.Clamp(t, 0, 1);
    const segCount = pts.length - 1;
    const scaled = clamped * segCount;
    const idx = Math.min(segCount - 1, Math.floor(scaled));
    const localT = scaled - idx;
    const a = pts[idx];
    const b = pts[idx + 1];
    return {
      nx: Phaser.Math.Linear(a.nx, b.nx, localT),
      ny: Phaser.Math.Linear(a.ny, b.ny, localT),
      dx: b.nx - a.nx,
    };
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.simTime += dt;
    this.controller.step(dt);

    const state = this.controller.state;

    // Gentle ambient parallax on diorama when visible
    if (!this.isChartVisible && this.dioramaBg.alpha > 0.05) {
      this.dioramaBg.x = this.scale.width * 0.5 + Math.sin(this.simTime * 0.25) * 10;
      this.dioramaBg.y = this.scale.height * 0.5 + Math.cos(this.simTime * 0.2) * 5;
    }

    // Pulse reachable port rings
    if (this.isChartVisible) {
      const reachable = state.phase === 'chart' ? this.controller.getReachablePorts() : [];
      for (const pid of reachable) {
        const m = this.portMarkers.get(pid);
        if (m) {
          m.ring.setScale(1.12 + Math.sin(this.simTime * 4.2) * 0.16);
        }
      }
    }

    // Update ship position
    let shipPos: { x: number; y: number };
    let facingRight = false;

    if (state.phase === 'title') {
      // Live animated voyage preview loop on title screen
      const loopT = (this.simTime * 0.055) % 1;
      const pts = SEA_LANES['malacca->calicut'];
      const sample = this.samplePolyline(pts, loopT);
      shipPos = this.normToWorld(sample.nx, sample.ny);
      facingRight = sample.dx > 0;
    } else if ((state.phase === 'sailing' || state.phase === 'encounter') && state.sailing) {
      const pts = getLaneWaypoints(state.sailing.fromPort, state.sailing.toPort);
      const sample = this.samplePolyline(pts, state.sailing.progress);
      shipPos = this.normToWorld(sample.nx, sample.ny);
      facingRight = sample.dx > 0;
      state.player.x = sample.nx;
      state.player.y = sample.ny;
    } else {
      const port = PORTS[state.currentPort];
      shipPos = this.normToWorld(port.nx, port.ny);
      shipPos.y -= 26;
      facingRight = state.monsoon === 'SW';
    }

    const bob = Math.sin(this.simTime * 2.8) * 3.5;
    const rock = Math.sin(this.simTime * 2.1) * 0.04;
    this.shipSprite.setPosition(shipPos.x, shipPos.y + bob);
    this.shipSprite.setRotation(rock);
    this.shipSprite.setFlipX(facingRight); // treasure_junk faces left natively

    // Position raider next to ship during raider encounter
    if (this.raiderSprite.visible) {
      this.raiderSprite.setPosition(
        shipPos.x + (facingRight ? 68 : -68),
        shipPos.y + 8 + Math.cos(this.simTime * 3.4) * 4
      );
      this.raiderSprite.setFlipX(!facingRight); // raider_junk faces right natively
    }

    // Emit wake ripples while sailing or on title screen
    if (state.phase === 'sailing' || state.phase === 'title') {
      if (Math.floor(this.simTime * 18) !== Math.floor((this.simTime - dt) * 18)) {
        this.wakePoints.push({ x: shipPos.x, y: shipPos.y + 16, alpha: 0.65 });
        if (this.wakePoints.length > 22) this.wakePoints.shift();
      }
    }

    this.wakeGfx.clear();
    for (let i = this.wakePoints.length - 1; i >= 0; i--) {
      const wp = this.wakePoints[i];
      wp.alpha -= dt * 0.45;
      if (wp.alpha <= 0) {
        this.wakePoints.splice(i, 1);
      } else {
        this.wakeGfx.lineStyle(2, 0xeef5ec, wp.alpha);
        this.wakeGfx.strokeCircle(wp.x, wp.y, (1 - wp.alpha) * 16 + 4);
      }
    }

    // Draw Monsoon Wind Ribbons across the ocean
    this.windGfx.clear();
    if (this.isChartVisible) {
      const dirX = state.monsoon === 'NE' ? -1 : 1;
      const dirY = state.monsoon === 'NE' ? 0.35 : -0.35;
      const color = state.monsoon === 'NE' ? 0xa5d8f3 : 0x9ce3d3;

      for (const r of this.windRibbons) {
        r.nx = (r.nx + dirX * r.speed * dt + 1) % 1;
        r.ny = 0.12 + ((r.ny - 0.12 + dirY * r.speed * dt + 0.78) % 0.78);
        const p0 = this.normToWorld(r.nx, r.ny);
        const p1 = this.normToWorld(r.nx + dirX * r.length, r.ny + dirY * r.length);
        this.windGfx.lineStyle(1.8, color, r.alpha);
        this.windGfx.beginPath();
        this.windGfx.moveTo(p0.x, p0.y);
        this.windGfx.lineTo(p1.x, p1.y);
        this.windGfx.strokePath();
      }
    }

    // Draw Monsoon Squall rain/cloud visual effect during squall encounter
    this.stormGfx.clear();
    if (state.phase === 'encounter' && state.encounter?.kind === 'squall') {
      this.stormGfx.fillStyle(0x13222e, 0.34);
      this.stormGfx.fillRect(0, 0, this.scale.width, this.scale.height);
      this.stormGfx.lineStyle(1.5, 0xcbe4f5, 0.45);
      for (let i = 0; i < 42; i++) {
        const rx = ((i * 97 + this.simTime * 420) % (this.scale.width + 120)) - 60;
        const ry = ((i * 63 + this.simTime * 680) % (this.scale.height + 120)) - 60;
        this.stormGfx.beginPath();
        this.stormGfx.moveTo(rx, ry);
        this.stormGfx.lineTo(rx - 14, ry + 26);
        this.stormGfx.strokePath();
      }
    }
  }
}
