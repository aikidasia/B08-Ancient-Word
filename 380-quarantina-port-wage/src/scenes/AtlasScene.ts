import Phaser from 'phaser';
import { QuarantinaSim } from '../sim/simulation';
import { SoundManager } from '../audio/soundManager';
import { PortId, SimEvent } from '../types';
import { SMUGGLER_WAYPOINTS, VENICE_POS } from '../data/historicalData';

interface MapTransform {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface FloatingCallout {
  text: Phaser.GameObjects.Text;
  age: number;
  duration: number;
  startY: number;
}

export class AtlasScene extends Phaser.Scene {
  private sim!: QuarantinaSim;
  private soundMgr!: SoundManager;

  private mapImage!: Phaser.GameObjects.Image;
  private frameGraphics!: Phaser.GameObjects.Graphics;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private haloGraphics!: Phaser.GameObjects.Graphics;
  private vignetteGraphics!: Phaser.GameObjects.Graphics;
  private legendText!: Phaser.GameObjects.Text;

  private portLabels = new Map<PortId, Phaser.GameObjects.Text>();
  private shipSprites = new Map<number, Phaser.GameObjects.Image>();
  private callouts: FloatingCallout[] = [];

  private mapRect: MapTransform = { x: 0, y: 0, w: 1280, h: 720 };
  private pulseTime = 0;
  private outbreakFlash = 0;
  private onSimEventBound!: (ev: SimEvent) => void;
  private onResizeBound!: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'AtlasScene' });
  }

  public attach(sim: QuarantinaSim, soundMgr: SoundManager): void {
    this.sim = sim;
    this.soundMgr = soundMgr;
  }

  preload(): void {
    this.load.image('atlas_map', 'assets/backgrounds/mediterranean_atlas.png');
    this.load.image('merchant_ship', 'assets/sprites/merchant_ship.png');
    this.load.image('smuggler_boat', 'assets/sprites/smuggler_boat.png');
    this.load.image('port_crest', 'assets/sprites/port_crest_venice.png');
  }

  create(): void {
    this.portLabels.clear();
    this.shipSprites.clear();
    this.callouts = [];
    this.pulseTime = 0;
    this.outbreakFlash = 0;

    this.cameras.main.setBackgroundColor('#d6cab2');

    this.mapImage = this.add.image(0, 0, 'atlas_map').setOrigin(0, 0).setDepth(0);
    this.frameGraphics = this.add.graphics().setDepth(1);
    this.routeGraphics = this.add.graphics().setDepth(2);
    this.haloGraphics = this.add.graphics().setDepth(3);
    this.vignetteGraphics = this.add.graphics().setDepth(20);

    this.legendText = this.add
      .text(0, 0, 'Ochre: Grain Route   •   Crimson: Silk & Spice Route   •   Tap ships to inspect manifest or intercept smugglers', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        color: '#46382b',
        backgroundColor: 'rgba(242, 233, 213, 0.88)',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5, 0)
      .setDepth(6);

    // Create crisp historical cartographic port labels
    const portIds = Object.keys(this.sim.ports) as PortId[];
    for (const pid of portIds) {
      const p = this.sim.ports[pid];
      const isVenice = pid === 'venice';
      const label = this.add
        .text(0, 0, isVenice ? 'VENICE' : p.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: isVenice ? '15px' : '13px',
          fontStyle: 'bold',
          color: isVenice ? '#7a1f18' : '#2b2118',
          backgroundColor: 'rgba(242, 233, 213, 0.86)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 0)
        .setDepth(6);
      this.portLabels.set(pid, label);
    }

    // Background click clears ship selection
    this.input.on('pointerdown', (_pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      this.soundMgr.unlockAndStartBgm();
      if (currentlyOver.length === 0 && this.sim.selectedShipId !== null) {
        this.sim.selectShip(null);
      }
    });

    this.onSimEventBound = (ev: SimEvent) => this.handleSimEvent(ev);
    this.sim.on('event', this.onSimEventBound);

    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutMap(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      this.sim.off('event', this.onSimEventBound);
      this.scale.off('resize', this.onResizeBound);
    });

    this.layoutMap(this.scale.width, this.scale.height);
  }

  private layoutMap(viewW: number, viewH: number): void {
    const topPad = viewH > 460 ? 58 : 44;
    const rightPad = viewW > 900 ? 332 : 8;
    const leftPad = viewW > 900 ? 12 : 8;
    const bottomPad = viewH > 460 ? 30 : 12;
    const availW = Math.max(300, viewW - rightPad - leftPad);
    const availH = Math.max(220, viewH - topPad - bottomPad);

    const mapAspect = 2048 / 1024;
    let drawW = availW;
    let drawH = drawW / mapAspect;
    if (drawH > availH) {
      drawH = availH;
      drawW = drawH * mapAspect;
    }

    const offsetX = leftPad + (availW - drawW) * 0.5;
    const offsetY = topPad + (availH - drawH) * 0.5;

    this.mapRect = { x: offsetX, y: offsetY, w: drawW, h: drawH };
    this.mapImage.setPosition(offsetX, offsetY).setDisplaySize(drawW, drawH);

    // Draw engraved double folio border around atlas map
    this.frameGraphics.clear();
    this.frameGraphics.lineStyle(2.5, 0x5c4b3b, 0.9);
    this.frameGraphics.strokeRect(offsetX - 2, offsetY - 2, drawW + 4, drawH + 4);
    this.frameGraphics.lineStyle(1, 0x8f7a5c, 0.7);
    this.frameGraphics.strokeRect(offsetX - 6, offsetY - 6, drawW + 12, drawH + 12);

    this.legendText.setPosition(offsetX + drawW * 0.5, offsetY + drawH + 9);
    this.legendText.setVisible(viewH > 450 && drawW > 540);

    // Reposition port labels
    for (const [pid, txt] of this.portLabels.entries()) {
      const p = this.sim.ports[pid];
      const pos = this.normToWorld(p.nx, p.ny);
      const yOffset = pid === 'alexandria' ? -24 : 11;
      txt.setPosition(pos.x, pos.y + yOffset);
    }
  }

  private normToWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + nx * this.mapRect.w,
      y: this.mapRect.y + ny * this.mapRect.h,
    };
  }

  private handleSimEvent(ev: SimEvent): void {
    if (ev.type === 'outbreak_slip' || ev.type === 'smuggler_landed') {
      this.outbreakFlash = 1.0;
      this.soundMgr.playRodentScuttle();
      if (ev.nx !== undefined && ev.ny !== undefined) {
        this.spawnCallout(ev.nx, ev.ny, 'OUTBREAK!', '#8b2e26');
      }
    } else if (ev.type === 'smuggler_intercepted') {
      this.soundMgr.playIntercept();
      if (ev.nx !== undefined && ev.ny !== undefined) {
        this.spawnCallout(ev.nx, ev.ny, `Intercepted +${ev.value ?? 35}d`, '#2f5a3a');
      }
    } else if (ev.type === 'ship_cleared') {
      this.soundMgr.playCoin();
      if (ev.nx !== undefined && ev.ny !== undefined && ev.value) {
        this.spawnCallout(ev.nx, ev.ny, `+${ev.value} Ducats`, '#6e4c1a');
      }
    } else if (ev.type === 'ship_quarantined') {
      this.soundMgr.playBell();
    } else if (ev.type === 'emergency_grain') {
      this.soundMgr.playCoin();
      if (ev.nx !== undefined && ev.ny !== undefined) {
        this.spawnCallout(ev.nx, ev.ny, '+Grain Convoy', '#2f5a3a');
      }
    }
  }

  private spawnCallout(nx: number, ny: number, label: string, color: string): void {
    // Keep at most 2 active callouts so fast simulation jumps never stack overlapping text
    while (this.callouts.length >= 2) {
      const oldest = this.callouts.shift();
      oldest?.text.destroy();
    }
    const pos = this.normToWorld(nx, ny);
    const staggerY = this.callouts.length * 22;
    const txt = this.add
      .text(pos.x, pos.y - 12 - staggerY, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color,
        backgroundColor: 'rgba(246, 238, 220, 0.92)',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(15);
    this.callouts.push({ text: txt, age: 0, duration: 1.5, startY: pos.y - 12 - staggerY });
  }

  update(_time: number, delta: number): void {
    const dtSec = Math.min(0.1, delta / 1000);
    this.pulseTime += dtSec;

    // Advance simulation in real time when playing
    if (this.sim.screen === 'playing') {
      this.sim.step(dtSec);
    }

    this.drawRoutesAndHalos();
    this.syncShipSprites();
    this.updateCallouts(dtSec);
    this.drawOutbreakVignette(dtSec);
  }

  private drawRoutesAndHalos(): void {
    const g = this.routeGraphics;
    const h = this.haloGraphics;
    g.clear();
    h.clear();

    const portIds = Object.keys(this.sim.ports) as PortId[];
    for (const pid of portIds) {
      if (pid === 'venice') continue;
      const port = this.sim.ports[pid];
      const isGrain = port.routeType === 'grain';
      const baseColor = isGrain ? 0x9a6b28 : 0x7b3330;
      const pulseAlpha = 0.34 + 0.18 * Math.sin(this.pulseTime * 2.2 + port.plagueOnsetMonth);

      g.lineStyle(2.2, baseColor, pulseAlpha + port.plagueIntensity * 0.25);
      g.beginPath();
      port.waypoints.forEach((wp, idx) => {
        const pt = this.normToWorld(wp.nx, wp.ny);
        if (idx === 0) g.moveTo(pt.x, pt.y);
        else g.lineTo(pt.x, pt.y);
      });
      g.strokePath();

      // Animated directional bead pulsing along the trade route toward Venice
      const beadT = (this.pulseTime * 0.14 + port.plagueOnsetMonth * 0.17) % 1;
      const segIdx = Math.min(
        port.waypoints.length - 2,
        Math.floor(beadT * (port.waypoints.length - 1))
      );
      const localT = beadT * (port.waypoints.length - 1) - segIdx;
      const a = this.normToWorld(port.waypoints[segIdx].nx, port.waypoints[segIdx].ny);
      const b = this.normToWorld(port.waypoints[segIdx + 1].nx, port.waypoints[segIdx + 1].ny);
      g.fillStyle(baseColor, 0.72);
      g.fillCircle(a.x + (b.x - a.x) * localT, a.y + (b.y - a.y) * localT, 3.2);
    }

    // Subtle dashed shadow path for smugglers along Dalmatian coast
    g.lineStyle(1.4, 0x3b312a, 0.28);
    for (let i = 0; i < SMUGGLER_WAYPOINTS.length - 1; i++) {
      const a = this.normToWorld(SMUGGLER_WAYPOINTS[i].nx, SMUGGLER_WAYPOINTS[i].ny);
      const b = this.normToWorld(SMUGGLER_WAYPOINTS[i + 1].nx, SMUGGLER_WAYPOINTS[i + 1].ny);
      g.lineBetween(a.x, a.y, b.x, b.y);
    }

    // Port markers & pulsing crimson plague rings
    for (const pid of portIds) {
      const p = this.sim.ports[pid];
      const pt = this.normToWorld(p.nx, p.ny);

      if (pid === 'venice') {
        const ringColor =
          this.sim.quarantinePolicy === 'quarantina40'
            ? 0x8b2e26
            : this.sim.quarantinePolicy === 'inspect14'
            ? 0x9a6b28
            : 0x3d5a45;
        const ringRadius = 15 + Math.sin(this.pulseTime * 3) * 2.5;
        h.lineStyle(2.5, ringColor, 0.85);
        h.strokeCircle(pt.x, pt.y, ringRadius);
        h.fillStyle(0x8b2e26, 0.95);
        h.fillCircle(pt.x, pt.y, 5.5);
        h.lineStyle(1.5, 0xf3ead6, 0.95);
        h.strokeCircle(pt.x, pt.y, 5.5);
      } else {
        if (p.plagueIntensity > 0.08) {
          const r = 8 + p.plagueIntensity * 18 + Math.sin(this.pulseTime * 3.1 + p.plagueOnsetMonth) * 3.5;
          h.fillStyle(0x8b2e26, 0.16 + p.plagueIntensity * 0.22);
          h.fillCircle(pt.x, pt.y, r);
          h.lineStyle(1.5, 0x8b2e26, 0.55);
          h.strokeCircle(pt.x, pt.y, r);
        }
        h.fillStyle(0x3a2c22, 0.95);
        h.fillCircle(pt.x, pt.y, 4.5);
        h.lineStyle(1.2, 0xf3ead6, 0.9);
        h.strokeCircle(pt.x, pt.y, 4.5);
      }
    }
  }

  private syncShipSprites(): void {
    const activeIds = new Set<number>();
    const shipScale = Math.max(0.14, Math.min(0.21, this.mapRect.w / 5400));

    for (const ship of this.sim.ships) {
      activeIds.add(ship.id);
      let sprite = this.shipSprites.get(ship.id);
      if (!sprite) {
        const key = ship.isSmuggler ? 'smuggler_boat' : 'merchant_ship';
        sprite = this.add.image(0, 0, key).setDepth(10);
        sprite.setInteractive({ useHandCursor: true, hitArea: new Phaser.Geom.Circle(128, 128, 128), hitAreaCallback: Phaser.Geom.Circle.Contains });
        const capturedId = ship.id;
        sprite.on('pointerdown', () => {
          this.soundMgr.unlockAndStartBgm();
          const current = this.sim.getShipById(capturedId);
          if (!current) return;
          if (current.isSmuggler) {
            this.sim.interceptSmuggler(capturedId);
          } else {
            this.soundMgr.playQuill();
            this.sim.selectShip(capturedId);
          }
        });
        this.shipSprites.set(ship.id, sprite);
      }

      const pt = this.normToWorld(ship.nx, ship.ny);
      const bob = Math.sin(this.pulseTime * 3.2 + ship.id) * 2.2;
      sprite.setPosition(pt.x, pt.y + bob);
      sprite.setScale(shipScale);
      sprite.setFlipX(Math.cos(ship.heading) < 0);

      // Draw selection ring or smuggler alert halo
      if (this.sim.selectedShipId === ship.id) {
        this.haloGraphics.lineStyle(2.4, 0x2b2118, 0.95);
        this.haloGraphics.strokeCircle(pt.x, pt.y + bob, 22);
      } else if (ship.isSmuggler) {
        const pulse = 18 + Math.sin(this.pulseTime * 7) * 4;
        this.haloGraphics.lineStyle(2.2, 0x8b2e26, 0.9);
        this.haloGraphics.strokeCircle(pt.x, pt.y + bob, pulse);
      } else if (ship.status === 'quarantined') {
        this.haloGraphics.lineStyle(1.8, 0x9a6b28, 0.85);
        this.haloGraphics.strokeCircle(pt.x, pt.y + bob, 16);
      }
    }

    // Destroy departed sprites
    for (const [id, sprite] of this.shipSprites.entries()) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.shipSprites.delete(id);
      }
    }
  }

  private updateCallouts(dtSec: number): void {
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.age += dtSec;
      const t = c.age / c.duration;
      if (t >= 1) {
        c.text.destroy();
        this.callouts.splice(i, 1);
      } else {
        c.text.setY(c.startY - t * 28);
        c.text.setAlpha(1 - t * t);
      }
    }
  }

  private drawOutbreakVignette(dtSec: number): void {
    this.vignetteGraphics.clear();
    if (this.outbreakFlash <= 0.01) return;
    this.outbreakFlash = Math.max(0, this.outbreakFlash - dtSec * 0.85);
    const w = this.scale.width;
    const h = this.scale.height;
    this.vignetteGraphics.lineStyle(18, 0x7c221b, this.outbreakFlash * 0.45);
    this.vignetteGraphics.strokeRect(0, 0, w, h);
  }
}
