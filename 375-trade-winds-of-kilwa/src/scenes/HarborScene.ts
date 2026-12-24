import Phaser from 'phaser';
import {
  BERTH_LAYOUT,
  FORT_POS,
  GOODS,
  WAREHOUSE_POS,
  WORLD_H,
  WORLD_W,
  getSeasonMeta,
} from '../data';
import { HarborSimulation } from '../simulation';
import { DhowEntity, GoodId } from '../types';
import { HarborUI } from '../ui';

interface WindRibbon {
  x: number;
  y: number;
  length: number;
  phase: number;
  speed: number;
  alpha: number;
}

interface DhowVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  selectRing: Phaser.GameObjects.Arc;
  bobOffset: number;
}

interface FloatingCrateVfx {
  gfx: Phaser.GameObjects.Text;
  vx: number;
  vy: number;
  life: number;
}

export class HarborScene extends Phaser.Scene {
  private sim!: HarborSimulation;
  private ui!: HarborUI;

  private seaTile!: Phaser.GameObjects.TileSprite;
  private landTile!: Phaser.GameObjects.TileSprite;
  private seawallGfx!: Phaser.GameObjects.Graphics;
  private windGfx!: Phaser.GameObjects.Graphics;
  private wakeGfx!: Phaser.GameObjects.Graphics;
  private vaneContainer!: Phaser.GameObjects.Container;
  private vaneArrow!: Phaser.GameObjects.Graphics;
  private vaneCurrentAngle = -Math.PI / 4;

  private warehouseLabel!: Phaser.GameObjects.Text;
  private dhowVisuals = new Map<string, DhowVisual>();
  private ribbons: WindRibbon[] = [];
  private floatingCrates: FloatingCrateVfx[] = [];
  private elapsed = 0;

  private onResizeBound!: () => void;
  private onDamageBound!: (p: { dhowId: string; x: number; y: number; good: GoodId | null }) => void;

  constructor() {
    super({ key: 'HarborScene' });
  }

  public bindContext(sim: HarborSimulation, ui: HarborUI): void {
    this.sim = sim;
    this.ui = ui;
  }

  public preload(): void {
    this.load.image('sea_tile', 'assets/backgrounds/sea_tile.png');
    this.load.image('coral_ground', 'assets/backgrounds/coral_ground_tile.png');
    this.load.image('coral_fort', 'assets/sprites/coral_fort.png');
    this.load.image('warehouse', 'assets/sprites/warehouse.png');
    this.load.image('pier', 'assets/sprites/pier.png');
    this.load.image('dhow_merchant', 'assets/sprites/dhow_merchant.png');
    this.load.image('dhow_arabian', 'assets/sprites/dhow_arabian.png');
    this.load.image('dhow_eastern', 'assets/sprites/dhow_eastern.png');
  }

  public create(): void {
    this.dhowVisuals.clear();
    this.floatingCrates = [];
    this.elapsed = 0;

    // 1. Seamless turquoise Indian Ocean TileSprite
    this.seaTile = this.add
      .tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W + 400, WORLD_H + 400, 'sea_tile')
      .setTileScale(0.42, 0.42)
      .setDepth(0);

    // 2. Sunlit Coral-Stone Harbor Quay on the left
    this.landTile = this.add
      .tileSprite(155, WORLD_H / 2, 340, WORLD_H + 300, 'coral_ground')
      .setTileScale(0.32, 0.32)
      .setDepth(2);

    // Seawall embankment & lapping turquoise foam edge
    this.seawallGfx = this.add.graphics().setDepth(3);
    this.drawSeawall(0);

    // 3. Coral-Stone Fort & Animated Rooftop Wind Vane
    const fort = this.add
      .image(FORT_POS.x, FORT_POS.y, 'coral_fort')
      .setScale(0.46)
      .setDepth(6);
    fort.setInteractive({ useHandCursor: true });
    fort.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      const meta = getSeasonMeta(this.sim.getCurrentSeason());
      this.ui.pushToast(`Fort Wind Vane: ${meta.label} — ${meta.hint}`, 'good');
    });

    this.createFortWindVane();

    // 4. Port Warehouse (clickable to upgrade)
    const wh = this.add
      .image(WAREHOUSE_POS.x, WAREHOUSE_POS.y, 'warehouse')
      .setScale(0.56)
      .setDepth(6);
    wh.setInteractive({ useHandCursor: true });
    wh.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      this.sim.upgradeWarehouse();
    });

    this.warehouseLabel = this.add
      .text(WAREHOUSE_POS.x, WAREHOUSE_POS.y + 84, 'Warehouse Lv.1', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#f6ead4',
        backgroundColor: 'rgba(34, 24, 18, 0.82)',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(8);

    // 5. Four Teak & Coral-Stone Harbor Piers
    BERTH_LAYOUT.forEach((b, idx) => {
      this.add.image(b.pierX, b.pierY, 'pier').setScale(0.42).setDepth(5);
      this.add
        .text(b.pierX - 58, b.pierY, b.label, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#f6ead4',
          backgroundColor: 'rgba(34, 24, 18, 0.72)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5)
        .setDepth(7);

      // Subtle berth mooring indicator
      const berthHit = this.add
        .rectangle(b.dockX, b.dockY, 130, 68, 0xf0b94b, 0.04)
        .setStrokeStyle(1, 0xf0b94b, 0.22)
        .setDepth(4);
      berthHit.setInteractive({ useHandCursor: true });
      berthHit.on('pointerdown', () => {
        const docked = this.sim.dhows.find((d) => d.berthIndex === idx);
        if (docked) this.ui.selectDhow(docked.id);
      });
    });

    // 6. Sea Lane Directional Labels on the open Indian Ocean
    this.add
      .text(WORLD_W - 155, 118, '↗ Arabia, India & China\n   (Sail on SW Monsoon ↗)', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#dffcf8',
        backgroundColor: 'rgba(19, 64, 72, 0.72)',
        padding: { x: 8, y: 5 },
      })
      .setOrigin(0.5)
      .setDepth(7);

    this.add
      .text(WORLD_W - 155, WORLD_H - 118, '↙ Sofala & South Coast\n   (Sail on NE Monsoon ↙)', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffefc7',
        backgroundColor: 'rgba(42, 30, 20, 0.72)',
        padding: { x: 8, y: 5 },
      })
      .setOrigin(0.5)
      .setDepth(7);

    // 7. Wake & Monsoon Wind Ribbon Graphics Layers
    this.wakeGfx = this.add.graphics().setDepth(8);
    this.windGfx = this.add.graphics().setDepth(16);
    this.initWindRibbons();

    // Tap empty ocean to close dhow panel
    this.input.on('pointerdown', (_ptr: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (currentlyOver.length === 0 && this.sim.selectedDhowId) {
        this.ui.selectDhow(null);
      }
    });

    // Damage VFX listener
    this.onDamageBound = (payload) => {
      const vis = this.dhowVisuals.get(payload.dhowId);
      if (vis) {
        vis.sprite.setTint(0xff4433).setTintMode(Phaser.TintModes.FILL);
        this.time.delayedCall(380, () => {
          if (vis.sprite.active) {
            vis.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
          }
        });
      }
      if (payload.good) {
        const icon = this.add
          .text(payload.x, payload.y, `${GOODS[payload.good].icon} -1`, {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '18px',
            fontStyle: 'bold',
            color: '#ffd2c8',
            stroke: '#2c120d',
            strokeThickness: 4,
          })
          .setOrigin(0.5)
          .setDepth(20);
        this.floatingCrates.push({ gfx: icon, vx: -14, vy: -28, life: 1.9 });
      }
    };
    this.sim.on('dhow-damaged', this.onDamageBound);

    // Responsive camera framing
    this.onResizeBound = () => this.updateCameraLayout();
    this.updateCameraLayout();
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.onResizeBound);
      this.sim.off('dhow-damaged', this.onDamageBound);
    });

    this.ui.setReadyToStart();
  }

  private createFortWindVane(): void {
    this.vaneContainer = this.add.container(FORT_POS.x, FORT_POS.y - 4).setDepth(12);

    // Brass compass ring on the watchtower
    const ring = this.add.graphics();
    ring.fillStyle(0x231710, 0.85);
    ring.fillCircle(0, 0, 26);
    ring.lineStyle(2.5, 0xf0b94b, 1);
    ring.strokeCircle(0, 0, 26);
    this.vaneContainer.add(ring);

    const nLabel = this.add
      .text(0, -18, 'N', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#ffe4a3',
      })
      .setOrigin(0.5);
    this.vaneContainer.add(nLabel);

    this.vaneArrow = this.add.graphics();
    this.vaneArrow.fillStyle(0xf5c85c, 1);
    this.vaneArrow.lineStyle(1.5, 0x3a2210, 1);
    // Arrow pointing right (angle = 0)
    this.vaneArrow.beginPath();
    this.vaneArrow.moveTo(19, 0);
    this.vaneArrow.lineTo(-4, -7);
    this.vaneArrow.lineTo(-1, 0);
    this.vaneArrow.lineTo(-4, 7);
    this.vaneArrow.closePath();
    this.vaneArrow.fillPath();
    this.vaneArrow.strokePath();
    this.vaneArrow.lineStyle(2.5, 0xf5c85c, 1);
    this.vaneArrow.lineBetween(-15, 0, 6, 0);
    this.vaneContainer.add(this.vaneArrow);

    this.add
      .text(FORT_POS.x, FORT_POS.y + 102, 'Kilwa Fort & Vane', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#f6ead4',
        backgroundColor: 'rgba(34, 24, 18, 0.82)',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(8);
  }

  private drawSeawall(time: number): void {
    const g = this.seawallGfx;
    g.clear();
    // Coral-stone masonry edge at x = 322
    g.fillStyle(0xb58d63, 1);
    g.fillRect(312, -120, 16, WORLD_H + 240);
    g.fillStyle(0x7c5c3e, 1);
    g.fillRect(326, -120, 5, WORLD_H + 240);

    // Gentle animated turquoise seafoam along the quay wall
    g.lineStyle(3, 0xdffcf8, 0.48);
    g.beginPath();
    for (let y = -40; y <= WORLD_H + 40; y += 22) {
      const waveX = 334 + Math.sin(time * 2.4 + y * 0.04) * 3.5;
      if (y === -40) g.moveTo(waveX, y);
      else g.lineTo(waveX, y);
    }
    g.strokePath();
  }

  private initWindRibbons(): void {
    this.ribbons = [];
    for (let i = 0; i < 20; i++) {
      this.ribbons.push({
        x: 360 + Math.random() * (WORLD_W - 360),
        y: 60 + Math.random() * (WORLD_H - 120),
        length: 65 + Math.random() * 55,
        phase: Math.random() * Math.PI * 2,
        speed: 72 + Math.random() * 48,
        alpha: 0.25 + Math.random() * 0.3,
      });
    }
  }

  private updateCameraLayout(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    const zoom = Math.min(vw / WORLD_W, vh / WORLD_H);
    cam.setZoom(Math.max(0.45, zoom));
    cam.centerOn(WORLD_W / 2, WORLD_H / 2);
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);
    this.elapsed += dt;

    // Advance simulation
    this.sim.step(dt);

    // Animate sea currents & seawall foam
    const season = this.sim.getCurrentSeason();
    const meta = getSeasonMeta(season);
    const driftSpeed = season === 'doldrums' ? 6 : 22;
    const driftAngle = season === 'doldrums' ? this.elapsed * 0.25 : meta.windAngleRad;
    this.seaTile.tilePositionX -= Math.cos(driftAngle) * driftSpeed * dt;
    this.seaTile.tilePositionY -= Math.sin(driftAngle) * driftSpeed * dt;
    this.drawSeawall(this.elapsed);

    // Rotate fort wind vane smoothly
    const targetVane =
      season === 'doldrums' ? Math.sin(this.elapsed * 1.4) * 1.4 : meta.windAngleRad;
    this.vaneCurrentAngle = Phaser.Math.Angle.RotateTo(
      this.vaneCurrentAngle,
      targetVane,
      dt * 2.6
    );
    this.vaneArrow.setRotation(this.vaneCurrentAngle);

    // Update warehouse badge
    this.warehouseLabel.setText(
      `Warehouse Lv.${this.sim.stats.warehouseLevel} (${this.sim.warehouse.length}/${this.sim.stats.warehouseCapacity})`
    );

    // Sync Dhow Sprites & Wakes
    this.syncDhows(dt);

    // Draw Animated Monsoon Wind Ribbons
    this.drawWindRibbons(dt, season, meta.windAngleRad);

    // Update floating damage cargo VFX
    for (let i = this.floatingCrates.length - 1; i >= 0; i--) {
      const fc = this.floatingCrates[i];
      fc.life -= dt;
      fc.gfx.x += fc.vx * dt;
      fc.gfx.y += fc.vy * dt;
      fc.gfx.setAlpha(Math.max(0, Math.min(1, fc.life)));
      if (fc.life <= 0) {
        fc.gfx.destroy();
        this.floatingCrates.splice(i, 1);
      }
    }
  }

  private syncDhows(_dt: number): void {
    const activeIds = new Set(this.sim.dhows.map((d) => d.id));
    for (const [id, vis] of this.dhowVisuals.entries()) {
      if (!activeIds.has(id)) {
        vis.container.destroy();
        this.dhowVisuals.delete(id);
      }
    }

    this.wakeGfx.clear();

    for (const dhow of this.sim.dhows) {
      let vis = this.dhowVisuals.get(dhow.id);
      if (!vis) {
        vis = this.createDhowVisual(dhow);
        this.dhowVisuals.set(dhow.id, vis);
      }

      const bob = Math.sin(this.elapsed * 2.6 + vis.bobOffset) * 2.2;
      vis.container.setPosition(dhow.x, dhow.y + bob);
      vis.sprite.setRotation(dhow.angle);

      const isSelected = this.sim.selectedDhowId === dhow.id;
      vis.selectRing.setVisible(isSelected);
      if (isSelected) {
        vis.selectRing.setScale(1 + Math.sin(this.elapsed * 5) * 0.05);
      }

      // Status badge
      const badgeInfo = this.getDhowBadge(dhow);
      if (badgeInfo) {
        vis.badgeBg.setVisible(true);
        vis.badgeText.setVisible(true);
        vis.badgeText.setText(badgeInfo.text);
        vis.badgeBg.setFillStyle(badgeInfo.bg, 0.92);
        vis.badgeBg.setSize(Math.max(76, vis.badgeText.width + 14), 22);
      } else {
        vis.badgeBg.setVisible(false);
        vis.badgeText.setVisible(false);
      }

      // Water wake behind moving ships
      if (dhow.phase === 'approaching' || dhow.phase === 'departing') {
        const backX = dhow.x - Math.cos(dhow.angle) * 46;
        const backY = dhow.y - Math.sin(dhow.angle) * 46;
        const perpX = -Math.sin(dhow.angle);
        const perpY = Math.cos(dhow.angle);
        this.wakeGfx.lineStyle(2.5, 0xe8fffd, 0.45);
        this.wakeGfx.lineBetween(
          backX + perpX * 8,
          backY + perpY * 8,
          backX - Math.cos(dhow.angle) * 34 + perpX * 18,
          backY - Math.sin(dhow.angle) * 34 + perpY * 18
        );
        this.wakeGfx.lineBetween(
          backX - perpX * 8,
          backY - perpY * 8,
          backX - Math.cos(dhow.angle) * 34 - perpX * 18,
          backY - Math.sin(dhow.angle) * 34 - perpY * 18
        );
      }
    }
  }

  private getDhowBadge(dhow: DhowEntity): { text: string; bg: number } | null {
    switch (dhow.phase) {
      case 'docked_customs':
        return { text: '! Customs', bg: 0xc97b1e };
      case 'docked_ready':
        return {
          text: dhow.outboundCargo ? `⚓ Loaded (${dhow.outboundCargo.qty})` : '⚓ Load & Sail',
          bg: 0x1d6f6a,
        };
      case 'queued_monsoon':
        return { text: '⏳ Queued', bg: 0x3b5998 };
      case 'holding_offshore':
        return { text: '⚠ Offshore', bg: 0xb83b2a };
      default:
        return null;
    }
  }

  private createDhowVisual(dhow: DhowEntity): DhowVisual {
    const container = this.add.container(dhow.x, dhow.y).setDepth(10);

    const selectRing = this.add
      .circle(0, 0, 62, 0xf0b94b, 0.14)
      .setStrokeStyle(2.5, 0xffe4a3, 0.95)
      .setVisible(false);

    // Match 1:1 pixel scale across base (512x256) and forked (512x128) dhows
    const sprite = this.add.image(0, 0, dhow.textureKey).setScale(0.36);
    sprite.setInteractive({ useHandCursor: true });
    sprite.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      this.ui.selectDhow(dhow.id);
    });

    const badgeBg = this.add
      .rectangle(0, -40, 86, 22, 0x231710, 0.9)
      .setStrokeStyle(1.2, 0xf0b94b, 0.9);
    const badgeText = this.add
      .text(0, -40, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#fff6e3',
      })
      .setOrigin(0.5);

    container.add([selectRing, sprite, badgeBg, badgeText]);

    return {
      container,
      sprite,
      badgeBg,
      badgeText,
      selectRing,
      bobOffset: Math.random() * Math.PI * 2,
    };
  }

  private drawWindRibbons(dt: number, season: string, angleRad: number): void {
    const g = this.windGfx;
    g.clear();

    const isDoldrums = season === 'doldrums';
    const color =
      season === 'sw_monsoon' ? 0xd9fff9 : season === 'ne_monsoon' ? 0xfff0c4 : 0xffcfc4;

    const dirX = Math.cos(angleRad);
    const dirY = Math.sin(angleRad);
    const perpX = -dirY;
    const perpY = dirX;

    for (const r of this.ribbons) {
      r.phase += dt * 3.2;

      if (isDoldrums) {
        // Gentle lazy swirling eddies
        r.x += Math.cos(r.phase * 0.5) * 14 * dt;
        r.y += Math.sin(r.phase * 0.5) * 14 * dt;
        g.lineStyle(2, color, r.alpha * 0.65);
        g.beginPath();
        const rad = 18;
        for (let i = 0; i <= 10; i++) {
          const a = r.phase + (i / 10) * Math.PI * 1.3;
          const px = r.x + Math.cos(a) * rad;
          const py = r.y + Math.sin(a) * rad;
          if (i === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.strokePath();
      } else {
        r.x += dirX * r.speed * dt;
        r.y += dirY * r.speed * dt;

        // Wrap around the sea area cleanly
        if (r.x > WORLD_W + 80) r.x = 340;
        if (r.x < 330) r.x = WORLD_W + 60;
        if (r.y < -40) r.y = WORLD_H + 40;
        if (r.y > WORLD_H + 40) r.y = -40;

        g.lineStyle(2.4, color, r.alpha);
        g.beginPath();
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const along = (t - 0.5) * r.length;
          const wave = Math.sin(t * Math.PI * 2 + r.phase) * 5.5;
          const px = r.x + dirX * along + perpX * wave;
          const py = r.y + dirY * along + perpY * wave;
          if (i === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.strokePath();

        // Small arrowhead tip at front of ribbon
        const tipX = r.x + dirX * (r.length * 0.5);
        const tipY = r.y + dirY * (r.length * 0.5);
        g.lineStyle(2, color, r.alpha * 1.15);
        g.lineBetween(tipX, tipY, tipX - dirX * 7 + perpX * 4, tipY - dirY * 7 + perpY * 4);
        g.lineBetween(tipX, tipY, tipX - dirX * 7 - perpX * 4, tipY - dirY * 7 - perpY * 4);
      }
    }
  }
}
