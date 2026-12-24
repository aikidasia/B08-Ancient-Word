import Phaser from 'phaser';
import { GOODS, PORTS } from '../data';
import { GuildEconomy } from '../sim';
import { ActiveVoyage, FolioTab, GoodType, PortId, SimSnapshot } from '../types';

interface PierAnchor {
  nx: number;
  ny: number;
}

interface VoyageVisual {
  voyageId: string;
  ships: Phaser.GameObjects.Image[];
  routeLine: Phaser.GameObjects.Graphics;
  stormSprite?: Phaser.GameObjects.Image;
}

const PIER_ANCHORS: PierAnchor[] = [
  { nx: 0.44, ny: 0.19 },
  { nx: 0.41, ny: 0.46 },
  { nx: 0.45, ny: 0.87 },
];

export class HarborScene extends Phaser.Scene {
  private economy!: GuildEconomy;
  private onOpenTab!: (tab: FolioTab) => void;

  private bg!: Phaser.GameObjects.Image;
  private merchant!: Phaser.GameObjects.Image;
  private idleCogs: Phaser.GameObjects.Image[] = [];
  private stockIcons: Partial<Record<GoodType, Phaser.GameObjects.Image>> = {};
  private portLabels: Partial<Record<PortId, Phaser.GameObjects.Container>> = {};
  private hotspotBadges: {
    inspect?: Phaser.GameObjects.Container;
    inspectCountText?: Phaser.GameObjects.Text;
    ledger?: Phaser.GameObjects.Container;
    ledgerBg?: Phaser.GameObjects.Graphics;
  } = {};
  private waveGraphics!: Phaser.GameObjects.Graphics;
  private voyageVisuals = new Map<string, VoyageVisual>();

  private elapsed = 0;
  private bgRect = { x: 0, y: 0, w: 1280, h: 720 };

  constructor() {
    super({ key: 'HarborScene' });
  }

  public init(data: { economy: GuildEconomy; onOpenTab: (tab: FolioTab) => void }): void {
    this.economy = data.economy;
    this.onOpenTab = data.onOpenTab;
    this.idleCogs = [];
    this.stockIcons = {};
    this.portLabels = {};
    this.hotspotBadges = {};
    this.voyageVisuals.clear();
    this.elapsed = 0;
  }

  public preload(): void {
    this.load.image('lubeck_harbor', 'assets/backgrounds/lubeck_harbor.png');
    this.load.image('cog_ship', 'assets/sprites/cog_ship.png');
    this.load.image('merchant', 'assets/sprites/merchant.png');
    this.load.image('goods_timber', 'assets/sprites/goods_timber.png');
    this.load.image('goods_amber', 'assets/sprites/goods_amber.png');
    this.load.image('goods_herring', 'assets/sprites/goods_herring.png');
    this.load.image('goods_wool', 'assets/sprites/goods_wool.png');
    this.load.image('storm_cloud', 'assets/sprites/storm_cloud.png');
  }

  public create(): void {
    // Background harbor watercolor
    this.bg = this.add.image(0, 0, 'lubeck_harbor').setOrigin(0.5, 0.5).setDepth(0);

    // Subtle animated Baltic wave shimmer layer
    this.waveGraphics = this.add.graphics().setDepth(2);

    // Docked Hanseatic cogs waiting at the 3 wooden piers
    for (let i = 0; i < 3; i++) {
      const cog = this.add
        .image(0, 0, 'cog_ship')
        .setOrigin(0.5, 0.5)
        .setDepth(5)
        .setInteractive({ useHandCursor: true });
      cog.on('pointerdown', () => this.onOpenTab('voyages'));
      this.idleCogs.push(cog);
    }

    // Guild Merchant inspecting ledgers at the timbered Lübeck quay
    this.merchant = this.add
      .image(0, 0, 'merchant')
      .setOrigin(0.5, 0.85)
      .setDepth(8)
      .setInteractive({ useHandCursor: true });
    this.merchant.on('pointerdown', () => this.onOpenTab('inspect'));

    // Warehouse quay commodity crates (scaled by inventory count)
    const goods: GoodType[] = ['timber', 'amber', 'herring', 'wool'];
    for (const g of goods) {
      const icon = this.add
        .image(0, 0, GOODS[g].textureKey)
        .setOrigin(0.5, 0.5)
        .setDepth(7)
        .setInteractive({ useHandCursor: true });
      icon.on('pointerdown', () => this.onOpenTab('inspect'));
      this.stockIcons[g] = icon;
    }

    // Eastern sea destination port markers
    (Object.keys(PORTS) as PortId[]).forEach((portId) => {
      const port = PORTS[portId];
      const container = this.add.container(0, 0).setDepth(6);
      const plate = this.add.graphics();
      plate.fillStyle(0xf5ebd6, 0.92);
      plate.lineStyle(1.5, 0x2b1d12, 0.95);
      plate.fillRoundedRect(-64, -14, 128, 28, 5);
      plate.strokeRoundedRect(-64, -14, 128, 28, 5);
      const label = this.add
        .text(0, 0, port.name, {
          fontFamily: 'MedievalSharp, Georgia, serif',
          fontSize: '13px',
          color: '#2b1d12',
        })
        .setOrigin(0.5, 0.5);
      container.add([plate, label]);
      container.setSize(128, 28);
      container.setInteractive({ useHandCursor: true });
      container.on('pointerdown', () => this.onOpenTab('voyages'));
      this.portLabels[portId] = container;
    });

    // Interactive world badges on Lübeck quay (Warehouse Inspect & Counting House Ledger)
    this.createWorldHotspots();

    // Wire economy events
    const onStateChange = (snap: SimSnapshot) => this.syncFromState(snap);
    const onVoyageDispatched = (v: ActiveVoyage) => this.spawnVoyageVisual(v);
    const onVoyageStorm = (v: ActiveVoyage) => this.triggerStormVisual(v);
    const onFeedback = (fb: { type: string; worldText?: string }) => {
      if (fb.worldText) {
        const pt = this.normToWorld(0.24, 0.44);
        this.spawnFloatingText(pt.x, pt.y - 26, fb.worldText, fb.type === 'bad' ? '#9e241b' : '#2f543a');
      }
    };

    this.economy.on('change', onStateChange);
    this.economy.on('voyage_dispatched', onVoyageDispatched);
    this.economy.on('voyage_storm', onVoyageStorm);
    this.economy.on('feedback', onFeedback);

    // Responsive layout
    const onResize = () => this.layoutWorld();
    this.scale.on('resize', onResize);

    this.events.once('shutdown', () => {
      this.economy.off('change', onStateChange);
      this.economy.off('voyage_dispatched', onVoyageDispatched);
      this.economy.off('voyage_storm', onVoyageStorm);
      this.economy.off('feedback', onFeedback);
      this.scale.off('resize', onResize);
    });

    this.layoutWorld();
    this.syncFromState(this.economy.getSnapshot());
  }

  private createWorldHotspots(): void {
    // 1. Warehouse Inspection badge
    const inspectContainer = this.add.container(0, 0).setDepth(12);
    const bg = this.add.graphics();
    bg.fillStyle(0xf6ecd6, 0.96);
    bg.lineStyle(2, 0x2b1d12, 1);
    bg.fillRoundedRect(-70, -16, 140, 32, 6);
    bg.strokeRoundedRect(-70, -16, 140, 32, 6);
    const txt = this.add
      .text(-8, 0, 'Inspect Goods', {
        fontFamily: 'MedievalSharp, Georgia, serif',
        fontSize: '13px',
        color: '#2b1d12',
      })
      .setOrigin(0.5, 0.5);
    const badgeCircle = this.add.circle(54, 0, 10, 0x8c1f19);
    const countTxt = this.add
      .text(54, 0, '3', {
        fontFamily: 'Spectral, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#fff6e8',
      })
      .setOrigin(0.5, 0.5);
    inspectContainer.add([bg, txt, badgeCircle, countTxt]);
    inspectContainer.setSize(140, 32);
    inspectContainer.setInteractive({ useHandCursor: true });
    inspectContainer.on('pointerdown', () => this.onOpenTab('inspect'));
    this.hotspotBadges.inspect = inspectContainer;
    this.hotspotBadges.inspectCountText = countTxt;

    // 2. Counting House Ledger badge
    const ledgerContainer = this.add.container(0, 0).setDepth(12);
    const lbg = this.add.graphics();
    lbg.fillStyle(0xf6ecd6, 0.96);
    lbg.lineStyle(2, 0x2b1d12, 1);
    lbg.fillRoundedRect(-64, -15, 128, 30, 6);
    lbg.strokeRoundedRect(-64, -15, 128, 30, 6);
    const ltxt = this.add
      .text(0, 0, 'Guild Ledger', {
        fontFamily: 'MedievalSharp, Georgia, serif',
        fontSize: '13px',
        color: '#2b1d12',
      })
      .setOrigin(0.5, 0.5);
    ledgerContainer.add([lbg, ltxt]);
    ledgerContainer.setSize(128, 30);
    ledgerContainer.setInteractive({ useHandCursor: true });
    ledgerContainer.on('pointerdown', () => this.onOpenTab('ledger'));
    this.hotspotBadges.ledger = ledgerContainer;
    this.hotspotBadges.ledgerBg = lbg;
  }

  private normToWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.bgRect.x + nx * this.bgRect.w,
      y: this.bgRect.y + ny * this.bgRect.h,
    };
  }

  private layoutWorld(): void {
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Cover viewport cleanly while keeping Lübeck quay visible on the left
    const texW = 2048;
    const texH = 1024;
    const scale = Math.max(vw / texW, vh / texH);
    const drawW = texW * scale;
    const drawH = texH * scale;
    // Anchor slightly toward the left so the stepped-gable warehouses & piers never crop off
    const leftX = Math.min(0, (vw - drawW) * 0.2);
    const topY = (vh - drawH) * 0.5;

    this.bgRect = { x: leftX, y: topY, w: drawW, h: drawH };
    this.bg.setPosition(leftX + drawW * 0.5, topY + drawH * 0.5).setDisplaySize(drawW, drawH);

    const spriteScale = Math.max(0.24, Math.min(0.42, drawH / 2200));

    // Merchant standing on the stone quay near the central stepped-gable warehouse
    const mPos = this.normToWorld(0.215, 0.56);
    this.merchant.setPosition(mPos.x, mPos.y).setScale(spriteScale * 1.18);

    // Warehouse crates lined along the cobblestone wharf
    const goods: GoodType[] = ['timber', 'amber', 'herring', 'wool'];
    goods.forEach((g, idx) => {
      const icon = this.stockIcons[g];
      if (!icon) return;
      const p = this.normToWorld(0.185 + (idx % 2) * 0.045, 0.65 + Math.floor(idx / 2) * 0.075);
      icon.setPosition(p.x, p.y).setScale(spriteScale * 0.72);
    });

    // Docked cogs at the 3 wooden piers
    this.idleCogs.forEach((cog, idx) => {
      const anchor = PIER_ANCHORS[idx];
      const p = this.normToWorld(anchor.nx, anchor.ny);
      cog.setPosition(p.x, p.y).setScale(spriteScale * 0.92);
    });

    // Port markers along the eastern Baltic/North Sea edge (stay clear of top HUD & right folio)
    (Object.keys(PORTS) as PortId[]).forEach((portId) => {
      const container = this.portLabels[portId];
      if (!container) return;
      const port = PORTS[portId];
      const p = this.normToWorld(port.mapX, port.mapY);
      // Clamp inside visible screen comfortably
      const clampedX = Phaser.Math.Clamp(p.x, vw * 0.52, vw - 76);
      const clampedY = Phaser.Math.Clamp(p.y, 84, vh - 40);
      container.setPosition(clampedX, clampedY);
    });

    // Quay badges
    if (this.hotspotBadges.inspect) {
      const p = this.normToWorld(0.215, 0.42);
      this.hotspotBadges.inspect.setPosition(Math.max(82, p.x), Math.max(90, p.y));
    }
    if (this.hotspotBadges.ledger) {
      const p = this.normToWorld(0.15, 0.25);
      this.hotspotBadges.ledger.setPosition(Math.max(76, p.x), Math.max(90, p.y));
    }
  }

  private syncFromState(snap: SimSnapshot): void {
    // Update stock crate visibility/opacity
    const goods: GoodType[] = ['timber', 'amber', 'herring', 'wool'];
    for (const g of goods) {
      const icon = this.stockIcons[g];
      if (!icon) continue;
      const qty = snap.inventory[g];
      icon.setAlpha(qty > 0 ? 1 : 0.28);
    }

    // Update pending inspection badge
    const pendingCount = snap.pendingBatches.filter((b) => b.status === 'pending').length;
    if (this.hotspotBadges.inspectCountText) {
      this.hotspotBadges.inspectCountText.setText(String(pendingCount));
    }
    if (this.hotspotBadges.inspect) {
      this.hotspotBadges.inspect.setVisible(snap.screen === 'playing');
    }
    if (this.hotspotBadges.ledger) {
      this.hotspotBadges.ledger.setVisible(snap.screen === 'playing');
    }

    // Clear old voyage visuals when a new planning season begins
    if (snap.phase === 'planning' && snap.activeVoyages.length === 0) {
      this.clearVoyageVisuals();
    }

    // Hide docked cogs whose pier currently has an active outbound voyage
    const busyPiers = new Set(snap.activeVoyages.map((v) => v.pierIndex));
    this.idleCogs.forEach((cog, idx) => {
      cog.setVisible(!busyPiers.has(idx));
    });
  }

  private clearVoyageVisuals(): void {
    for (const vis of this.voyageVisuals.values()) {
      vis.ships.forEach((s) => s.destroy());
      vis.routeLine.destroy();
      vis.stormSprite?.destroy();
    }
    this.voyageVisuals.clear();
  }

  private spawnVoyageVisual(v: ActiveVoyage): void {
    if (this.voyageVisuals.has(v.id)) return;
    const anchor = PIER_ANCHORS[v.pierIndex % PIER_ANCHORS.length];
    const start = this.normToWorld(anchor.nx, anchor.ny);
    const portContainer = this.portLabels[v.portId];
    const end = portContainer
      ? { x: portContainer.x - 40, y: portContainer.y }
      : this.normToWorld(PORTS[v.portId].mapX, PORTS[v.portId].mapY);

    // Dotted antique ink sea route
    const routeLine = this.add.graphics().setDepth(4);
    routeLine.lineStyle(2, 0x2b1d12, 0.45);
    const steps = 16;
    for (let i = 0; i < steps; i += 2) {
      const t0 = i / steps;
      const t1 = Math.min(1, (i + 1) / steps);
      routeLine.lineBetween(
        Phaser.Math.Linear(start.x, end.x, t0),
        Phaser.Math.Linear(start.y, end.y, t0),
        Phaser.Math.Linear(start.x, end.x, t1),
        Phaser.Math.Linear(start.y, end.y, t1)
      );
    }

    const shipScale = Math.max(0.22, Math.min(0.36, this.bgRect.h / 2450));
    const ships: Phaser.GameObjects.Image[] = [];
    for (let i = 0; i < v.ships; i++) {
      const ship = this.add
        .image(start.x, start.y, 'cog_ship')
        .setOrigin(0.5, 0.5)
        .setScale(shipScale)
        .setDepth(9);
      ships.push(ship);
    }

    this.voyageVisuals.set(v.id, { voyageId: v.id, ships, routeLine });
  }

  private triggerStormVisual(v: ActiveVoyage): void {
    const vis = this.voyageVisuals.get(v.id);
    if (!vis || vis.stormSprite) return;

    const lead = vis.ships[0];
    if (!lead) return;

    const storm = this.add
      .image(lead.x + 12, lead.y - 6, 'storm_cloud')
      .setOrigin(0.5, 0.5)
      .setScale(0.1)
      .setAlpha(0)
      .setDepth(14);
    vis.stormSprite = storm;

    this.tweens.add({
      targets: storm,
      scale: 0.44,
      alpha: 0.92,
      angle: 140,
      duration: 900,
      ease: 'Sine.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: storm,
          alpha: 0,
          angle: 260,
          duration: 1200,
          delay: 600,
          onComplete: () => storm.destroy(),
        });
      },
    });

    // Brief camera shake + floating storm alert
    this.cameras.main.shake(260, 0.004);
    this.spawnFloatingText(lead.x, lead.y - 30, 'North Sea Storm!', '#9e241b');
  }

  private spawnFloatingText(x: number, y: number, message: string, color: string): void {
    const text = this.add
      .text(x, y, message, {
        fontFamily: 'MedievalSharp, Georgia, serif',
        fontSize: '16px',
        color,
        backgroundColor: '#f5ebd6',
        padding: { x: 6, y: 3 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(20);

    this.tweens.add({
      targets: text,
      y: y - 34,
      alpha: 0,
      duration: 1700,
      ease: 'Cubic.easeOut',
      onComplete: () => text.destroy(),
    });
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(0.05, deltaMs / 1000);
    this.elapsed += dt;

    // Step simulation during sailing phase
    this.economy.step(dt);

    // Gentle Baltic wave glints on water
    this.waveGraphics.clear();
    this.waveGraphics.lineStyle(1.4, 0xf5ebd6, 0.24);
    for (let i = 0; i < 10; i++) {
      const nx = 0.48 + ((i * 0.053 + this.elapsed * 0.008) % 0.46);
      const ny = 0.14 + ((i * 0.091) % 0.76);
      const p = this.normToWorld(nx, ny);
      const waveLen = 18 + Math.sin(this.elapsed * 2 + i) * 5;
      this.waveGraphics.lineBetween(p.x - waveLen, p.y, p.x + waveLen, p.y);
    }

    // Gentle bobbing for docked cogs & merchant breathing
    this.idleCogs.forEach((cog, idx) => {
      const anchor = PIER_ANCHORS[idx];
      const base = this.normToWorld(anchor.nx, anchor.ny);
      cog.y = base.y + Math.sin(this.elapsed * 2.1 + idx * 1.4) * 3;
      cog.rotation = Math.sin(this.elapsed * 1.5 + idx) * 0.04;
    });

    // Pulse Counting House badge red when carrying debt
    if (this.hotspotBadges.ledgerBg) {
      const hasDebt = this.economy.creditDebt > 0;
      const pulse = hasDebt ? 0.5 + 0.5 * Math.sin(this.elapsed * 5.2) : 0;
      this.hotspotBadges.ledgerBg.clear();
      this.hotspotBadges.ledgerBg.fillStyle(hasDebt ? 0xfbe5df : 0xf6ecd6, 0.96);
      this.hotspotBadges.ledgerBg.lineStyle(
        hasDebt ? 2.5 : 2,
        hasDebt ? 0xb5241a : 0x2b1d12,
        hasDebt ? 0.6 + pulse * 0.4 : 1
      );
      this.hotspotBadges.ledgerBg.fillRoundedRect(-64, -15, 128, 30, 6);
      this.hotspotBadges.ledgerBg.strokeRoundedRect(-64, -15, 128, 30, 6);
    }

    // Animate active sailing voyages along their routes
    for (const v of this.economy.activeVoyages) {
      const vis = this.voyageVisuals.get(v.id);
      if (!vis) continue;

      const anchor = PIER_ANCHORS[v.pierIndex % PIER_ANCHORS.length];
      const start = this.normToWorld(anchor.nx, anchor.ny);
      const portContainer = this.portLabels[v.portId];
      const end = portContainer
        ? { x: portContainer.x - 40, y: portContainer.y }
        : this.normToWorld(PORTS[v.portId].mapX, PORTS[v.portId].mapY);

      const outbound = v.progress <= 0.5;
      const legT = outbound ? v.progress * 2 : (1 - v.progress) * 2;
      const baseX = Phaser.Math.Linear(start.x, end.x, legT);
      const baseY = Phaser.Math.Linear(start.y, end.y, legT);

      // V-formation offsets for multi-ship pooled convoys
      const offsets =
        v.ships === 1
          ? [{ dx: 0, dy: 0 }]
          : v.ships === 2
            ? [
                { dx: 0, dy: -16 },
                { dx: -16, dy: 16 },
              ]
            : [
                { dx: 8, dy: 0 },
                { dx: -16, dy: -22 },
                { dx: -16, dy: 22 },
              ];

      vis.ships.forEach((ship, idx) => {
        const off = offsets[idx] || { dx: 0, dy: 0 };
        ship.setPosition(
          baseX + off.dx,
          baseY + off.dy + Math.sin(this.elapsed * 5 + idx) * 2.5
        );
        ship.setFlipX(!outbound);
        // Hide wrecked single-cog if uninsured storm hit
        if (v.stormTriggered && v.ships === 1 && !v.insured) {
          ship.setAlpha(0.35);
          ship.setTint(0x6b2019);
        }
      });
    }
  }
}
