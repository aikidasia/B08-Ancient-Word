import Phaser from 'phaser';
import { PLAYER_MAP_POS } from '../data/content';
import { gameStore } from '../state/gameStore';
import type { GameState, MapEffectPayload, NationPartner } from '../types';

interface PartnerVisual {
  id: string;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  nameBg: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  tierText: Phaser.GameObjects.Text;
}

interface TradePacket {
  partnerId: string;
  t: number;
  speed: number;
  tier: 1 | 2;
}

export class MapScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private routeGfx!: Phaser.GameObjects.Graphics;
  private packetGfx!: Phaser.GameObjects.Graphics;
  private playerContainer!: Phaser.GameObjects.Container;
  private playerSprite!: Phaser.GameObjects.Image;
  private playerHalo!: Phaser.GameObjects.Graphics;
  private partnerVisuals = new Map<string, PartnerVisual>();
  private tradePackets: TradePacket[] = [];
  private pulseTime = 0;

  // Cached map image transform for coordinate projection
  private mapRect = { x: 0, y: 0, w: 1280, h: 640 };

  private onStoreChange?: (s: GameState) => void;
  private onStoreEffect?: (p: MapEffectPayload) => void;
  private onScaleResize?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public preload(): void {
    this.load.image('bandung_hall', 'assets/backgrounds/bandung_hall.png');
    this.load.image('player_emblem', 'assets/sprites/player_emblem.png');
    this.load.image('nation_archipelago', 'assets/sprites/nation_archipelago.png');
    this.load.image('nation_riverland', 'assets/sprites/nation_riverland.png');
    this.load.image('nation_delta', 'assets/sprites/nation_delta.png');
    this.load.image('nation_savanna', 'assets/sprites/nation_savanna.png');
    this.load.image('nation_highland', 'assets/sprites/nation_highland.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
  }

  public create(): void {
    this.partnerVisuals.clear();
    this.tradePackets = [];
    this.pulseTime = 0;

    // Background conference table
    this.bg = this.add.image(0, 0, 'bandung_hall').setOrigin(0.5, 0.5).setDepth(0);

    // Animated trade network curves & moving packets
    this.routeGfx = this.add.graphics().setDepth(5);
    this.packetGfx = this.add.graphics().setDepth(6);

    // Clicking empty table clears selection
    this.input.on('pointerdown', (_pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (currentlyOver.length === 0 && gameStore.state.selectedPartnerId) {
        gameStore.selectPartner(null);
      }
    });

    // Player central sovereign emblem
    this.playerContainer = this.add.container(0, 0).setDepth(14);
    this.playerHalo = this.add.graphics();
    this.playerSprite = this.add.image(0, 0, 'player_emblem').setOrigin(0.5, 0.5);
    const playerTagBg = this.add.graphics();
    playerTagBg.fillStyle(0x1f2428, 0.92);
    playerTagBg.fillRoundedRect(-64, 34, 128, 22, 4);
    playerTagBg.lineStyle(1.5, 0xe2a83b, 1);
    playerTagBg.strokeRoundedRect(-64, 34, 128, 22, 4);
    const playerLabel = this.add
      .text(0, 45, 'YOUR REPUBLIC', {
        fontFamily: 'SpaceMonoBold, monospace',
        fontSize: '11px',
        color: '#F4EBDC',
      })
      .setOrigin(0.5, 0.5);
    this.playerContainer.add([this.playerHalo, this.playerSprite, playerTagBg, playerLabel]);

    // Partner nation emblems
    for (const p of gameStore.state.partners) {
      this.createPartnerVisual(p);
    }

    // Bind store listeners
    this.onStoreChange = (state: GameState) => this.syncFromState(state);
    this.onStoreEffect = (payload: MapEffectPayload) => this.playMapEffect(payload);
    gameStore.on('change', this.onStoreChange);
    gameStore.on('effect', this.onStoreEffect);

    // Responsive resize
    this.onScaleResize = (gameSize: Phaser.Structs.Size) => {
      this.layout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onScaleResize);

    // Clean up listeners on shutdown
    this.events.once('shutdown', () => {
      if (this.onStoreChange) gameStore.off('change', this.onStoreChange);
      if (this.onStoreEffect) gameStore.off('effect', this.onStoreEffect);
      if (this.onScaleResize) this.scale.off('resize', this.onScaleResize);
    });

    this.layout(this.scale.width, this.scale.height);
    this.syncFromState(gameStore.state);
  }

  private createPartnerVisual(partner: NationPartner): void {
    const container = this.add.container(0, 0).setDepth(12);
    const ring = this.add.graphics();
    const sprite = this.add
      .image(0, 0, partner.spriteKey)
      .setOrigin(0.5, 0.5)
      .setInteractive({ useHandCursor: true });

    const nameBg = this.add.graphics();
    const nameText = this.add
      .text(0, 38, partner.name, {
        fontFamily: 'SpectralBold, Georgia, serif',
        fontSize: '13px',
        color: '#1F2428',
      })
      .setOrigin(0.5, 0.5);

    const tierText = this.add
      .text(0, -37, 'TAP TO PACT', {
        fontFamily: 'SpaceMonoBold, monospace',
        fontSize: '10px',
        color: '#F4EBDC',
        backgroundColor: '#1A5E63',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5, 0.5);

    container.add([ring, sprite, nameBg, nameText, tierText]);

    sprite.on('pointerover', () => {
      this.tweens.add({
        targets: sprite,
        scale: sprite.getData('baseScale') * 1.12,
        duration: 120,
        ease: 'Back.easeOut',
      });
    });

    sprite.on('pointerout', () => {
      this.tweens.add({
        targets: sprite,
        scale: sprite.getData('baseScale') || 0.25,
        duration: 120,
        ease: 'Sine.easeOut',
      });
    });

    sprite.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      pointer.event?.stopPropagation?.();
      gameStore.selectPartner(partner.id);
    });

    this.partnerVisuals.set(partner.id, {
      id: partner.id,
      container,
      sprite,
      ring,
      nameBg,
      nameText,
      tierText,
    });
  }

  private project(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + nx * this.mapRect.w,
      y: this.mapRect.y + ny * this.mapRect.h,
    };
  }

  public layout(width: number, height: number): void {
    const texW = 2048;
    const texH = 1024;
    // Cover viewport generously while keeping the central oval table fully visible between HUD bars
    const scaleCover = Math.max(width / texW, height / texH);
    const scaleFitOval = Math.min((width * 1.18) / texW, (height * 1.12) / texH);
    const finalScale = Math.max(scaleCover, scaleFitOval * 0.96);

    const drawW = texW * finalScale;
    const drawH = texH * finalScale;
    const cx = width * 0.5;
    const cy = height * 0.505;

    this.bg.setPosition(cx, cy).setDisplaySize(drawW, drawH);
    this.mapRect = {
      x: cx - drawW * 0.5,
      y: cy - drawH * 0.5,
      w: drawW,
      h: drawH,
    };

    // Scale emblems proportionally to viewport
    const minDim = Math.min(width, height);
    const tokenPx = Phaser.Math.Clamp(minDim * 0.115, 48, 76);
    const playerPx = Phaser.Math.Clamp(minDim * 0.132, 56, 86);

    const pPos = this.project(PLAYER_MAP_POS.nx, PLAYER_MAP_POS.ny);
    this.playerContainer.setPosition(pPos.x, pPos.y);
    const pScale = playerPx / 256;
    this.playerSprite.setScale(pScale);

    const baseScale = tokenPx / 256;
    for (const partner of gameStore.state.partners) {
      const vis = this.partnerVisuals.get(partner.id);
      if (!vis) continue;
      const pos = this.project(partner.nx, partner.ny);
      vis.container.setPosition(pos.x, pos.y);
      vis.sprite.setScale(baseScale).setData('baseScale', baseScale);

      const labelY = tokenPx * 0.5 + 14;
      vis.nameText.setPosition(0, labelY);
      vis.tierText.setPosition(0, -(tokenPx * 0.5 + 12));

      const padW = Math.max(96, vis.nameText.width + 16);
      vis.nameBg.clear();
      vis.nameBg.fillStyle(0xf4ebdc, 0.95);
      vis.nameBg.fillRoundedRect(-padW * 0.5, labelY - 10, padW, 20, 4);
      vis.nameBg.lineStyle(1.5, 0x1f2428, 1);
      vis.nameBg.strokeRoundedRect(-padW * 0.5, labelY - 10, padW, 20, 4);
    }

    this.redrawRoutes();
  }

  private syncFromState(state: GameState): void {
    // Sync trade packets with active pacts
    const desiredIds = new Set(state.partners.filter((p) => p.tier > 0).map((p) => p.id));
    this.tradePackets = this.tradePackets.filter((pk) => desiredIds.has(pk.partnerId));

    for (const partner of state.partners) {
      if (partner.tier > 0) {
        const existing = this.tradePackets.filter((pk) => pk.partnerId === partner.id);
        const targetCount = partner.tier === 2 ? 3 : 2;
        for (let i = existing.length; i < targetCount; i++) {
          this.tradePackets.push({
            partnerId: partner.id,
            t: i / targetCount,
            speed: partner.tier === 2 ? 0.24 : 0.16,
            tier: partner.tier as 1 | 2,
          });
        }
        for (const pk of existing) {
          pk.tier = partner.tier as 1 | 2;
          pk.speed = partner.tier === 2 ? 0.24 : 0.16;
        }
      }

      const vis = this.partnerVisuals.get(partner.id);
      if (!vis) continue;
      if (partner.tier === 0) {
        vis.tierText.setText('OBSERVING');
        vis.tierText.setBackgroundColor('#3B4248');
      } else if (partner.tier === 1) {
        vis.tierText.setText('★ TRADE ACCORD');
        vis.tierText.setBackgroundColor('#B57F1F');
      } else {
        vis.tierText.setText('★★ BANDUNG PACT');
        vis.tierText.setBackgroundColor('#1A5E63');
      }
    }

    this.redrawRoutes();
  }

  private getCurveControlPoint(
    p0: { x: number; y: number },
    p2: { x: number; y: number },
  ): { x: number; y: number } {
    const mx = (p0.x + p2.x) * 0.5;
    const my = (p0.y + p2.y) * 0.5;
    const dx = p2.x - p0.x;
    const dy = p2.y - p0.y;
    // Gentle arc curving upward/outward on the oval table
    return {
      x: mx - dy * 0.14,
      y: my + dx * 0.08 - 18,
    };
  }

  private sampleQuad(
    p0: { x: number; y: number },
    p1: { x: number; y: number },
    p2: { x: number; y: number },
    t: number,
  ): { x: number; y: number } {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
    };
  }

  private redrawRoutes(): void {
    this.routeGfx.clear();
    const origin = this.project(PLAYER_MAP_POS.nx, PLAYER_MAP_POS.ny);

    for (const partner of gameStore.state.partners) {
      const target = this.project(partner.nx, partner.ny);
      const ctrl = this.getCurveControlPoint(origin, target);
      const curve = new Phaser.Curves.QuadraticBezier(
        new Phaser.Math.Vector2(origin.x, origin.y),
        new Phaser.Math.Vector2(ctrl.x, ctrl.y),
        new Phaser.Math.Vector2(target.x, target.y),
      );

      if (partner.tier === 0) {
        // Subtle dashed potential diplomatic line
        const pts = curve.getPoints(18);
        this.routeGfx.lineStyle(2, 0xf4ebdc, 0.35);
        for (let i = 0; i < pts.length - 1; i += 2) {
          this.routeGfx.beginPath();
          this.routeGfx.moveTo(pts[i].x, pts[i].y);
          this.routeGfx.lineTo(pts[i + 1].x, pts[i + 1].y);
          this.routeGfx.strokePath();
        }
      } else if (partner.tier === 1) {
        // Warm golden Trade Accord arc
        this.routeGfx.lineStyle(7, 0x1f2428, 0.35);
        curve.draw(this.routeGfx, 28);
        this.routeGfx.lineStyle(4, 0xe2a83b, 0.95);
        curve.draw(this.routeGfx, 28);
      } else {
        // Luminous double-beamed Bandung Solidarity Pact corridor
        this.routeGfx.lineStyle(10, 0x1a5e63, 0.45);
        curve.draw(this.routeGfx, 32);
        this.routeGfx.lineStyle(5, 0xf4ebdc, 0.95);
        curve.draw(this.routeGfx, 32);
        this.routeGfx.lineStyle(2.5, 0xe2a83b, 1);
        curve.draw(this.routeGfx, 32);
      }
    }
  }

  private playMapEffect(payload: MapEffectPayload): void {
    let fxPos = this.project(PLAYER_MAP_POS.nx, PLAYER_MAP_POS.ny);
    if (payload.partnerId) {
      const partner = gameStore.getPartner(payload.partnerId);
      if (partner) {
        fxPos = this.project(partner.nx, partner.ny);
      }
    }

    // Stamp wax seal on pact or treaty resolution
    if (payload.kind === 'pact' || payload.kind === 'seal') {
      const seal = this.add
        .image(fxPos.x, fxPos.y, 'wax_seal')
        .setDepth(24)
        .setScale(0.55)
        .setAlpha(0.95);
      this.tweens.add({
        targets: seal,
        scale: 0.28,
        duration: 170,
        ease: 'Back.easeOut',
        onComplete: () => {
          this.cameras.main.shake(110, 0.0025);
          this.tweens.add({
            targets: seal,
            alpha: 0,
            scale: 0.34,
            delay: 520,
            duration: 380,
            onComplete: () => seal.destroy(),
          });
        },
      });
    }

    // Floating feedback label
    if (payload.label) {
      const banner = this.add
        .text(fxPos.x, fxPos.y - 44, payload.label, {
          fontFamily: 'SpaceMonoBold, monospace',
          fontSize: '13px',
          color: '#F4EBDC',
          backgroundColor: payload.color ?? '#C85A32',
          padding: { x: 8, y: 4 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(26);

      this.tweens.add({
        targets: banner,
        y: fxPos.y - 88,
        alpha: 0,
        duration: 1450,
        ease: 'Cubic.easeOut',
        onComplete: () => banner.destroy(),
      });
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.pulseTime += dt;

    // Gentle breathing halo on player sovereign emblem
    const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 2.6);
    this.playerHalo.clear();
    this.playerHalo.lineStyle(3, 0xe2a83b, 0.45 + pulse * 0.45);
    this.playerHalo.strokeCircle(0, 0, 38 + pulse * 6);

    // Selection & pact ring highlights on partner tokens
    const selectedId = gameStore.state.selectedPartnerId;
    for (const partner of gameStore.state.partners) {
      const vis = this.partnerVisuals.get(partner.id);
      if (!vis) continue;
      vis.ring.clear();
      const isSelected = partner.id === selectedId;
      if (isSelected) {
        vis.ring.lineStyle(4, 0xc85a32, 0.95);
        vis.ring.strokeCircle(0, 0, 34 + pulse * 5);
      } else if (partner.tier === 2) {
        vis.ring.lineStyle(3, 0x1a5e63, 0.8);
        vis.ring.strokeCircle(0, 0, 33);
      } else if (partner.tier === 1) {
        vis.ring.lineStyle(2.5, 0xe2a83b, 0.75);
        vis.ring.strokeCircle(0, 0, 32);
      }
    }

    // Animate glowing trade packets traveling along forged routes
    this.packetGfx.clear();
    if (this.tradePackets.length > 0) {
      const origin = this.project(PLAYER_MAP_POS.nx, PLAYER_MAP_POS.ny);
      for (const pk of this.tradePackets) {
        pk.t = (pk.t + pk.speed * dt) % 1;
        const partner = gameStore.getPartner(pk.partnerId);
        if (!partner) continue;
        const target = this.project(partner.nx, partner.ny);
        const ctrl = this.getCurveControlPoint(origin, target);
        const pt = this.sampleQuad(origin, ctrl, target, pk.t);

        this.packetGfx.fillStyle(0x1f2428, 0.6);
        this.packetGfx.fillCircle(pt.x, pt.y, pk.tier === 2 ? 6.5 : 5);
        this.packetGfx.fillStyle(pk.tier === 2 ? 0xf4ebdc : 0xe2a83b, 1);
        this.packetGfx.fillCircle(pt.x, pt.y, pk.tier === 2 ? 4.5 : 3.5);
      }
    }
  }
}
