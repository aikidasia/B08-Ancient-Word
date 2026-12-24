import Phaser from 'phaser';
import { IndusAudio } from '../audio';
import { HudController } from '../hud';
import { CitySimulation } from '../simulation';
import { GRID_SIZE, TileData, ToolType } from '../types';

const TILE_W = 86;
const TILE_H = 43;
const ELEV_STEP = 14;

interface FloatingMsg {
  text: Phaser.GameObjects.Text;
  life: number;
  maxLife: number;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
}

export class CityScene extends Phaser.Scene {
  public sim!: CitySimulation;
  public audio!: IndusAudio;
  public hud!: HudController;

  private terrainGfx!: Phaser.GameObjects.Graphics;
  private overlayGfx!: Phaser.GameObjects.Graphics;
  private rainGfx!: Phaser.GameObjects.Graphics;

  private buildingSprites = new Map<string, Phaser.GameObjects.Image>();
  private bargeSprites = new Map<number, Phaser.GameObjects.Image>();
  private contourTexts: Phaser.GameObjects.Text[] = [];
  private floodBadges = new Map<string, Phaser.GameObjects.Container>();
  private floatingMsgs: FloatingMsg[] = [];

  private rainDrops: RainDrop[] = [];
  private animTime = 0;

  // Camera pan/drag state
  private isDragging = false;
  private dragMoved = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;
  private hoverTile: { gx: number; gy: number } | null = null;
  private keys!: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
    UP: Phaser.Input.Keyboard.Key;
    DOWN: Phaser.Input.Keyboard.Key;
    LEFT: Phaser.Input.Keyboard.Key;
    RIGHT: Phaser.Input.Keyboard.Key;
  };
  private resizeHandler?: () => void;

  constructor() {
    super('CityScene');
  }

  public preload(): void {
    this.load.image('residential', 'assets/sprites/residential.png');
    this.load.image('well', 'assets/sprites/well.png');
    this.load.image('granary', 'assets/sprites/granary.png');
    this.load.image('barge', 'assets/sprites/barge.png');
    this.load.image('seal_stamp', 'assets/sprites/seal_stamp.png');
  }

  public create(): void {
    this.buildingSprites.clear();
    this.bargeSprites.clear();
    this.contourTexts = [];
    this.floodBadges.clear();
    this.floatingMsgs = [];
    this.animTime = 0;
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;
    this.hoverTile = null;

    this.sim = this.registry.get('sim') as CitySimulation;
    this.audio = this.registry.get('audio') as IndusAudio;
    this.hud = this.registry.get('hud') as HudController;

    this.cameras.main.setBackgroundColor('#4a3121');

    // Layers
    this.terrainGfx = this.add.graphics().setDepth(1);
    this.overlayGfx = this.add.graphics().setDepth(200);
    this.rainGfx = this.add.graphics().setDepth(500).setScrollFactor(0);

    // Pre-create contour elevation labels (hidden unless Contour Overlay is on)
    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const t = this.sim.grid[gy][gx];
        const pos = this.gridToScreen(gx, gy, t.elevation);
        const lbl = this.add
          .text(pos.x, pos.y - 2, `E${t.elevation}`, {
            fontFamily: 'VarelaUI, sans-serif',
            fontSize: '12px',
            fontStyle: 'bold',
            color: t.isRiver ? '#bdf7f5' : '#fff8e8',
            stroke: '#2a1a12',
            strokeThickness: 3,
          })
          .setOrigin(0.5, 0.5)
          .setDepth(220)
          .setVisible(false);
        this.contourTexts.push(lbl);
      }
    }

    // Rain particle pool
    this.rainDrops = [];
    for (let i = 0; i < 85; i++) {
      this.rainDrops.push({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        len: 14 + Math.random() * 14,
        speed: 480 + Math.random() * 220,
      });
    }

    this.setupInput();
    this.fitCameraToCity();

    this.resizeHandler = () => this.fitCameraToCity();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    this.syncSprites();
    this.renderWorld();
    this.hud.setReady();
    this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
  }

  public fitCameraToCity(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const w = this.scale.width;
    const h = this.scale.height;

    // City isometric span: width ~ 12 * 86 = 1032px, height ~ 12 * 43 + 80 = 596px
    const cityW = GRID_SIZE * TILE_W + 90;
    const cityH = GRID_SIZE * TILE_H + 170;
    const zoom = Phaser.Math.Clamp(Math.min((w - 24) / cityW, (h - 90) / cityH), 0.52, 1.25);

    const centerPos = this.gridToScreen((GRID_SIZE - 1) / 2, (GRID_SIZE - 1) / 2, 1);
    cam.setZoom(zoom);
    cam.centerOn(centerPos.x, centerPos.y - 8);
  }

  private setupInput(): void {
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = {
        W: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        A: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        S: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        D: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        UP: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        DOWN: kb.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        LEFT: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        RIGHT: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
      };

      const toolKeys: [string, ToolType][] = [
        ['ONE', 'residential'],
        ['TWO', 'well'],
        ['THREE', 'drain'],
        ['FOUR', 'granary'],
        ['FIVE', 'dredge'],
        ['SIX', 'rod'],
        ['SEVEN', 'seal'],
        ['EIGHT', 'demolish'],
      ];
      toolKeys.forEach(([k, tool]) => {
        kb.on(`keydown-${k}`, () => {
          if (this.sim.screen !== 'playing') return;
          this.sim.selectedTool = tool;
          this.audio.playUiClick();
          this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
        });
      });

      kb.on('keydown-C', () => {
        if (this.sim.screen !== 'playing') return;
        this.sim.contourOn = !this.sim.contourOn;
        this.audio.playUiClick();
        this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
      });

      kb.on('keydown-SPACE', () => {
        if (this.sim.screen !== 'playing') return;
        this.sim.paused = !this.sim.paused;
        this.audio.playUiClick();
        this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
      });

      kb.on('keydown-M', () => {
        const muted = this.audio.toggleMute();
        this.hud.setMuted(muted);
      });
    }

    this.input.on('pointerdown', (ptr: Phaser.Input.Pointer) => {
      if (this.sim.screen !== 'playing') return;
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartX = ptr.x;
      this.dragStartY = ptr.y;
      this.camStartX = this.cameras.main.scrollX;
      this.camStartY = this.cameras.main.scrollY;
    });

    this.input.on('pointermove', (ptr: Phaser.Input.Pointer) => {
      if (this.sim.screen !== 'playing') return;
      if (this.isDragging && ptr.isDown) {
        const dx = ptr.x - this.dragStartX;
        const dy = ptr.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 8) {
          this.dragMoved = true;
          const zoom = this.cameras.main.zoom;
          this.cameras.main.scrollX = this.camStartX - dx / zoom;
          this.cameras.main.scrollY = this.camStartY - dy / zoom;
        }
      }

      const worldPt = this.cameras.main.getWorldPoint(ptr.x, ptr.y);
      const picked = this.screenToGrid(worldPt.x, worldPt.y);
      this.hoverTile = picked;
      if (picked) {
        this.sim.hoverTile = picked;
      }
      const showInsp = this.sim.selectedTool === 'rod' || this.sim.contourOn;
      const tile = picked ? this.sim.getTile(picked.gx, picked.gy) : null;
      this.hud.updateInspector(tile, showInsp && !!tile);
    });

    this.input.on('pointerup', (ptr: Phaser.Input.Pointer) => {
      if (this.sim.screen !== 'playing') {
        this.isDragging = false;
        return;
      }
      if (!this.dragMoved) {
        const worldPt = this.cameras.main.getWorldPoint(ptr.x, ptr.y);
        const picked = this.screenToGrid(worldPt.x, worldPt.y);
        if (picked) {
          this.hoverTile = picked;
          this.sim.hoverTile = picked;
          this.sim.applyTool(picked.gx, picked.gy);
          this.processSimEvents();
          this.syncSprites();
          this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
          const tile = this.sim.getTile(picked.gx, picked.gy);
          this.hud.updateInspector(tile, this.sim.selectedTool === 'rod' || this.sim.contourOn);
        }
      }
      this.isDragging = false;
      this.dragMoved = false;
    });

    this.input.on(
      'wheel',
      (_ptr: Phaser.Input.Pointer, _objs: unknown, _dx: number, dy: number) => {
        if (this.sim.screen !== 'playing') return;
        const cam = this.cameras.main;
        const nextZoom = Phaser.Math.Clamp(cam.zoom - dy * 0.0008, 0.5, 1.55);
        cam.setZoom(nextZoom);
      }
    );
  }

  public gridToScreen(gx: number, gy: number, elev: number): { x: number; y: number } {
    return {
      x: (gx - gy) * (TILE_W / 2),
      y: (gx + gy) * (TILE_H / 2) - elev * ELEV_STEP,
    };
  }

  public screenToGrid(wx: number, wy: number): { gx: number; gy: number } | null {
    // Check front-to-back so elevated tiles occlude tiles behind them accurately
    for (let sum = (GRID_SIZE - 1) * 2; sum >= 0; sum--) {
      for (let gx = Math.min(sum, GRID_SIZE - 1); gx >= 0; gx--) {
        const gy = sum - gx;
        if (gy < 0 || gy >= GRID_SIZE) continue;
        const t = this.sim.grid[gy][gx];
        const c = this.gridToScreen(gx, gy, t.elevation);
        const dx = Math.abs(wx - c.x) / (TILE_W / 2);
        const dy = Math.abs(wy - c.y) / (TILE_H / 2);
        if (dx + dy <= 1.02) {
          return { gx, gy };
        }
      }
    }
    return null;
  }

  public stepSimulation(dt: number): void {
    this.sim.step(dt);
    this.processSimEvents();
    this.syncSprites();
    this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.animTime += dt;

    // Camera keyboard & gamepad panning
    if (this.sim.screen === 'playing' && this.keys) {
      const panSpeed = 360 / this.cameras.main.zoom;
      let vx = 0;
      let vy = 0;
      if (this.keys.A.isDown || this.keys.LEFT.isDown) vx -= 1;
      if (this.keys.D.isDown || this.keys.RIGHT.isDown) vx += 1;
      if (this.keys.W.isDown || this.keys.UP.isDown) vy -= 1;
      if (this.keys.S.isDown || this.keys.DOWN.isDown) vy += 1;

      // Hardware gamepad support
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads[0];
      if (pad) {
        if (Math.abs(pad.axes[0]) > 0.2) vx += pad.axes[0];
        if (Math.abs(pad.axes[1]) > 0.2) vy += pad.axes[1];
      }

      if (vx !== 0 || vy !== 0) {
        this.cameras.main.scrollX += vx * panSpeed * dt;
        this.cameras.main.scrollY += vy * panSpeed * dt;
      }
    }

    this.stepSimulation(dt);
    this.audio.setMonsoonRain(this.sim.screen === 'playing' && !this.sim.paused && this.sim.season === 'monsoon');

    this.updateFloatingMsgs(dt);
    this.renderWorld();
    this.renderMonsoonRain(dt);
  }

  private processSimEvents(): void {
    const events = this.sim.consumeEvents();
    for (const ev of events) {
      if (ev.type === 'toast' && ev.text) {
        this.hud.showToast(ev.text, ev.tone || 'info');
      } else if (ev.type === 'sfx') {
        switch (ev.sfx) {
          case 'brick':
            this.audio.playBrickPlace();
            break;
          case 'water':
            this.audio.playWaterPlace();
            break;
          case 'dredge':
            this.audio.playDredge();
            break;
          case 'seal':
            this.audio.playSealStamp();
            break;
          case 'trade':
            this.audio.playTradeWin();
            break;
          case 'flood':
            this.audio.playFloodAlert();
            break;
          case 'error':
            this.audio.playError();
            break;
          case 'ui':
            this.audio.playUiClick();
            break;
        }
      } else if (ev.type === 'floatingText' && ev.gx !== undefined && ev.gy !== undefined && ev.text) {
        this.spawnFloatingText(ev.gx, ev.gy, ev.text, ev.color || '#fff6e5');
      } else if (ev.type === 'end' && ev.outcome) {
        this.hud.showEndScreen(ev.outcome, this.sim.getSnapshot());
      }
    }
  }

  private spawnFloatingText(gx: number, gy: number, text: string, color: string): void {
    const t = this.sim.getTile(gx, gy);
    const pos = this.gridToScreen(gx, gy, t ? t.elevation : 1);
    const txt = this.add
      .text(pos.x, pos.y - 26, text, {
        fontFamily: 'VarelaUI, sans-serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color,
        stroke: '#2a1a12',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(350);
    this.floatingMsgs.push({ text: txt, life: 1.35, maxLife: 1.35 });
  }

  private updateFloatingMsgs(dt: number): void {
    const kept: FloatingMsg[] = [];
    for (const m of this.floatingMsgs) {
      m.life -= dt;
      if (m.life <= 0) {
        m.text.destroy();
      } else {
        m.text.y -= 24 * dt;
        m.text.alpha = Math.min(1, m.life / (m.maxLife * 0.45));
        kept.push(m);
      }
    }
    this.floatingMsgs = kept;
  }

  public syncSprites(): void {
    // 1. Buildings (residential, well, granary)
    const activeKeys = new Set<string>();
    const activeFloods = new Set<string>();

    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const t = this.sim.grid[gy][gx];
        const key = `${gx},${gy}`;
        const pos = this.gridToScreen(gx, gy, t.elevation);
        const depthBase = 20 + (gx + gy) * 6;

        if (t.building === 'residential' || t.building === 'well' || t.building === 'granary') {
          activeKeys.add(key);
          let spr = this.buildingSprites.get(key);
          if (!spr || spr.texture.key !== t.building) {
            if (spr) spr.destroy();
            spr = this.add.image(pos.x, pos.y + 6, t.building);
            spr.setOrigin(0.5, 0.78);
            const scale = t.building === 'granary' ? 0.37 : t.building === 'well' ? 0.28 : 0.33;
            spr.setScale(scale);
            this.buildingSprites.set(key, spr);
          }
          spr.setPosition(pos.x, pos.y + (t.building === 'well' ? 8 : 10));
          spr.setDepth(depthBase + 3);
        }

        // Flood warning tile icon over flooding blocks
        if (t.floodLevel >= 30) {
          activeFloods.add(key);
          let badge = this.floodBadges.get(key);
          if (!badge) {
            const bg = this.add.circle(0, 0, 12, 0xd94a38, 0.95);
            bg.setStrokeStyle(2, 0xfff5e0);
            const ico = this.add
              .text(0, 0, '💧!', {
                fontFamily: 'VarelaUI, sans-serif',
                fontSize: '11px',
                fontStyle: 'bold',
                color: '#ffffff',
              })
              .setOrigin(0.5, 0.5);
            badge = this.add.container(pos.x, pos.y - 34, [bg, ico]);
            this.floodBadges.set(key, badge);
          }
          const bob = Math.sin(this.animTime * 6 + gx + gy) * 3.5;
          badge.setPosition(pos.x, pos.y - 36 + bob);
          badge.setDepth(300 + gx + gy);
        }
      }
    }

    for (const [k, spr] of this.buildingSprites.entries()) {
      if (!activeKeys.has(k)) {
        spr.destroy();
        this.buildingSprites.delete(k);
      }
    }

    for (const [k, badge] of this.floodBadges.entries()) {
      if (!activeFloods.has(k)) {
        badge.destroy();
        this.floodBadges.delete(k);
      }
    }

    // 2. Trade Barges
    const activeBargeIds = new Set<number>();
    for (const b of this.sim.barges) {
      activeBargeIds.add(b.id);
      let spr = this.bargeSprites.get(b.id);
      if (!spr) {
        spr = this.add.image(0, 0, 'barge');
        spr.setOrigin(0.5, 0.65);
        spr.setScale(0.28);
        this.bargeSprites.set(b.id, spr);
      }
      const pos = this.gridToScreen(b.x, b.y, 0);
      const bob = Math.sin(this.animTime * 4 + b.id) * 2;
      spr.setPosition(pos.x, pos.y + 4 + bob);
      // Barge sprite faces SE naturally along gy=11; keep upright and gently angle when turning NE
      spr.setFlipX(false);
      spr.setAngle(b.pathIndex >= GRID_SIZE - 1 ? -14 : 0);
      spr.setDepth(24 + (b.x + b.y) * 6 + 4);
      if (b.stamped) {
        spr.setTint(0xfff1c9);
      } else {
        spr.clearTint();
      }
    }

    for (const [id, spr] of this.bargeSprites.entries()) {
      if (!activeBargeIds.has(id)) {
        spr.destroy();
        this.bargeSprites.delete(id);
      }
    }

    // 3. Contour labels visibility
    for (let i = 0; i < this.contourTexts.length; i++) {
      this.contourTexts[i].setVisible(this.sim.contourOn);
    }
  }

  private renderWorld(): void {
    const g = this.terrainGfx;
    const ov = this.overlayGfx;
    g.clear();
    ov.clear();

    const isMonsoon = this.sim.season === 'monsoon';
    const hw = TILE_W / 2;
    const hh = TILE_H / 2;

    // Draw isometric tiles back-to-front
    for (let sum = 0; sum <= (GRID_SIZE - 1) * 2; sum++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const gy = sum - gx;
        if (gy < 0 || gy >= GRID_SIZE) continue;
        const t = this.sim.grid[gy][gx];
        const c = this.gridToScreen(gx, gy, t.elevation);

        if (t.isRiver) {
          this.drawCanalTile(g, t, c.x, c.y, hw, hh, isMonsoon);
        } else {
          this.drawLandTile(g, t, c.x, c.y, hw, hh, isMonsoon);
        }

        // Covered Brick Drain or Embankment Wall
        if (t.building === 'drain') {
          this.drawDrainTile(g, t, c.x, c.y, hw, hh, isMonsoon);
        } else if (t.building === 'wall') {
          this.drawWallTile(g, c.x, c.y, hw, hh);
        }

        // Flood water sheen on land tiles
        if (!t.isRiver && t.floodLevel > 8) {
          const alpha = Phaser.Math.Clamp((t.floodLevel / 100) * 0.65, 0.12, 0.65);
          ov.fillStyle(0x2d94b5, alpha);
          ov.beginPath();
          ov.moveTo(c.x, c.y - hh);
          ov.lineTo(c.x + hw, c.y);
          ov.lineTo(c.x, c.y + hh);
          ov.lineTo(c.x - hw, c.y);
          ov.closePath();
          ov.fillPath();
        }

        // Stamped 1:2:4 brick seal golden corner pip
        if (t.stamped && t.building !== 'none') {
          ov.fillStyle(0xf7cb6a, 0.95);
          ov.fillCircle(c.x, c.y + hh - 8, 4);
          ov.lineStyle(1.5, 0x422b1e, 1);
          ov.strokeCircle(c.x, c.y + hh - 8, 4);
        }

        // Missing well water subtle droplet indicator on residential blocks
        if (t.building === 'residential' && !t.hasWater && t.floodLevel < 30) {
          ov.fillStyle(0xf5c258, 0.9);
          ov.fillCircle(c.x + 18, c.y - 26, 6);
          ov.lineStyle(1.5, 0x2a1a12, 1);
          ov.strokeCircle(c.x + 18, c.y - 26, 6);
        }

        // Contour Overlay slope arrows
        if (this.sim.contourOn && !t.isRiver && t.flowDir) {
          this.drawSlopeArrow(ov, c.x, c.y, t.flowDir.dx, t.flowDir.dy, t.isDrained ? 0x5fd1ce : 0xf4b668);
        }
      }
    }

    // Hover highlight & Well coverage preview
    if (this.hoverTile && this.sim.screen === 'playing') {
      const ht = this.sim.getTile(this.hoverTile.gx, this.hoverTile.gy);
      if (ht) {
        const hc = this.gridToScreen(ht.gx, ht.gy, ht.elevation);
        const tool = this.sim.selectedTool;

        // If placing a Well, preview its 2-tile water radius
        if (tool === 'well') {
          for (let dy = -2; dy <= 2; dy++) {
            for (let dx = -2; dx <= 2; dx++) {
              if (Math.abs(dx) + Math.abs(dy) > 2) continue;
              const nt = this.sim.getTile(ht.gx + dx, ht.gy + dy);
              if (!nt || nt.isRiver) continue;
              const nc = this.gridToScreen(nt.gx, nt.gy, nt.elevation);
              ov.fillStyle(0x5fd1ce, 0.2);
              ov.beginPath();
              ov.moveTo(nc.x, nc.y - hh);
              ov.lineTo(nc.x + hw, nc.y);
              ov.lineTo(nc.x, nc.y + hh);
              ov.lineTo(nc.x - hw, nc.y);
              ov.closePath();
              ov.fillPath();
            }
          }
        }

        ov.lineStyle(2.5, tool === 'demolish' ? 0xff7c6b : 0xfff3d1, 0.95);
        ov.beginPath();
        ov.moveTo(hc.x, hc.y - hh);
        ov.lineTo(hc.x + hw, hc.y);
        ov.lineTo(hc.x, hc.y + hh);
        ov.lineTo(hc.x - hw, hc.y);
        ov.closePath();
        ov.strokePath();
      }
    }
  }

  private drawLandTile(
    g: Phaser.GameObjects.Graphics,
    t: TileData,
    x: number,
    y: number,
    hw: number,
    hh: number,
    isMonsoon: boolean
  ): void {
    const baseDepth = t.elevation * ELEV_STEP + 14;
    const topColors = isMonsoon
      ? [0x3b6c6e, 0xa88454, 0xb89662, 0xc7a774]
      : [0x2b8a8e, 0xd4a96e, 0xe2bc84, 0xedd09c];

    const topCol = topColors[t.elevation] || 0xe2bc84;
    const leftCol = isMonsoon ? 0x8f5534 : 0xb56e43;
    const rightCol = isMonsoon ? 0x693720 : 0x8a492b;

    // Left extruded brick cliff face
    g.fillStyle(leftCol, 1);
    g.beginPath();
    g.moveTo(x - hw, y);
    g.lineTo(x, y + hh);
    g.lineTo(x, y + hh + baseDepth);
    g.lineTo(x - hw, y + baseDepth);
    g.closePath();
    g.fillPath();

    // Right extruded brick cliff face
    g.fillStyle(rightCol, 1);
    g.beginPath();
    g.moveTo(x, y + hh);
    g.lineTo(x + hw, y);
    g.lineTo(x + hw, y + baseDepth);
    g.lineTo(x, y + hh + baseDepth);
    g.closePath();
    g.fillPath();

    // Top sandstone/terracotta diamond face
    g.fillStyle(topCol, 1);
    g.beginPath();
    g.moveTo(x, y - hh);
    g.lineTo(x + hw, y);
    g.lineTo(x, y + hh);
    g.lineTo(x - hw, y);
    g.closePath();
    g.fillPath();

    // Crisp right-angle Harappan grid avenue border
    g.lineStyle(1, 0x9c6d44, 0.45);
    g.strokePath();
  }

  private drawCanalTile(
    g: Phaser.GameObjects.Graphics,
    t: TileData,
    x: number,
    y: number,
    hw: number,
    hh: number,
    isMonsoon: boolean
  ): void {
    const depth = 12;
    const waterCol = isMonsoon ? 0x206f7a : 0x2c8e94;
    const waveShift = Math.sin(this.animTime * 2.8 + t.gx * 0.7 + t.gy * 0.7) * 2.5;

    // Outer canal wall sides
    g.fillStyle(0x6b452d, 1);
    g.beginPath();
    g.moveTo(x - hw, y);
    g.lineTo(x, y + hh);
    g.lineTo(x, y + hh + depth);
    g.lineTo(x - hw, y + depth);
    g.closePath();
    g.fillPath();

    g.fillStyle(0x4f311e, 1);
    g.beginPath();
    g.moveTo(x, y + hh);
    g.lineTo(x + hw, y);
    g.lineTo(x + hw, y + depth);
    g.lineTo(x, y + hh + depth);
    g.closePath();
    g.fillPath();

    // Water surface
    g.fillStyle(waterCol, 1);
    g.beginPath();
    g.moveTo(x, y - hh);
    g.lineTo(x + hw, y);
    g.lineTo(x, y + hh);
    g.lineTo(x - hw, y);
    g.closePath();
    g.fillPath();

    // Silt shoal overlay proportional to t.silt
    if (t.silt > 18) {
      const siltAlpha = Phaser.Math.Clamp((t.silt - 15) / 85, 0.12, 0.85);
      g.fillStyle(0xb88649, siltAlpha);
      g.fillEllipse(x, y, hw * 1.15 * (t.silt / 100), hh * 1.05 * (t.silt / 100));
    }

    // Animated turquoise shimmer line
    g.lineStyle(1.5, 0x7ce3e0, 0.48);
    g.beginPath();
    g.moveTo(x - 14 + waveShift, y - 3);
    g.lineTo(x + 12 + waveShift, y + 4);
    g.strokePath();

    // High-silt warning ring so player knows to Dredge
    if (t.silt >= 65) {
      g.lineStyle(2, 0xf4b668, 0.85);
      g.strokeCircle(x, y, 10);
    }
  }

  private drawDrainTile(
    g: Phaser.GameObjects.Graphics,
    t: TileData,
    x: number,
    y: number,
    hw: number,
    hh: number,
    isMonsoon: boolean
  ): void {
    // Covered terracotta brick channel plate
    g.fillStyle(0x9c4829, 0.95);
    g.beginPath();
    g.moveTo(x, y - hh * 0.56);
    g.lineTo(x + hw * 0.56, y);
    g.lineTo(x, y + hh * 0.56);
    g.lineTo(x - hw * 0.56, y);
    g.closePath();
    g.fillPath();

    // Connect channels to orthogonal neighbor drains or rivers
    const dirs: [number, number, number, number][] = [
      [1, 0, hw * 0.5, hh * 0.5],
      [-1, 0, -hw * 0.5, -hh * 0.5],
      [0, 1, -hw * 0.5, hh * 0.5],
      [0, -1, hw * 0.5, -hh * 0.5],
    ];

    const waterColor = t.isDrained ? (isMonsoon ? 0x62f0eb : 0x3ec2bf) : 0x6e4a38;
    g.lineStyle(7, 0x7a341c, 1);
    for (const [dx, dy, ox, oy] of dirs) {
      const n = this.sim.getTile(t.gx + dx, t.gy + dy);
      if (n && (n.building === 'drain' || n.isRiver)) {
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + ox, y + oy);
        g.strokePath();
      }
    }

    // Inner flowing water channel
    g.lineStyle(3.5, waterColor, 0.95);
    for (const [dx, dy, ox, oy] of dirs) {
      const n = this.sim.getTile(t.gx + dx, t.gy + dy);
      if (n && (n.building === 'drain' || n.isRiver)) {
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + ox, y + oy);
        g.strokePath();
      }
    }

    // Animated flow bead moving along flowDir when drained
    if (t.isDrained && t.flowDir) {
      const pulse = (this.animTime * (isMonsoon ? 2.6 : 1.3) + (t.gx + t.gy) * 0.25) % 1;
      const sx = (t.flowDir.dx - t.flowDir.dy) * (hw * 0.5);
      const sy = (t.flowDir.dx + t.flowDir.dy) * (hh * 0.5);
      g.fillStyle(0xc4fffe, 0.95);
      g.fillCircle(x + sx * (pulse - 0.35), y + sy * (pulse - 0.35), 2.8);
    } else if (!t.isDrained) {
      // Blocked/disconnected drain indicator
      g.fillStyle(0xf5a642, 0.95);
      g.fillCircle(x, y, 4);
    }
  }

  private drawWallTile(
    g: Phaser.GameObjects.Graphics,
    x: number,
    y: number,
    hw: number,
    hh: number
  ): void {
    const h = 14;
    // Left wall face
    g.fillStyle(0xb85233, 1);
    g.beginPath();
    g.moveTo(x - hw * 0.72, y);
    g.lineTo(x, y + hh * 0.72);
    g.lineTo(x, y + hh * 0.72 - h);
    g.lineTo(x - hw * 0.72, y - h);
    g.closePath();
    g.fillPath();

    // Right wall face
    g.fillStyle(0x87381f, 1);
    g.beginPath();
    g.moveTo(x, y + hh * 0.72);
    g.lineTo(x + hw * 0.72, y);
    g.lineTo(x + hw * 0.72, y - h);
    g.lineTo(x, y + hh * 0.72 - h);
    g.closePath();
    g.fillPath();

    // Top brick cap
    g.fillStyle(0xd98752, 1);
    g.beginPath();
    g.moveTo(x, y - hh * 0.72 - h);
    g.lineTo(x + hw * 0.72, y - h);
    g.lineTo(x, y + hh * 0.72 - h);
    g.lineTo(x - hw * 0.72, y - h);
    g.closePath();
    g.fillPath();
  }

  private drawSlopeArrow(
    g: Phaser.GameObjects.Graphics,
    x: number,
    y: number,
    dx: number,
    dy: number,
    color: number
  ): void {
    const vx = (dx - dy) * 14;
    const vy = (dx + dy) * 7;
    const ex = x + vx;
    const ey = y + vy + 8;
    g.lineStyle(2, color, 0.9);
    g.beginPath();
    g.moveTo(x, y + 8);
    g.lineTo(ex, ey);
    g.strokePath();
    g.fillStyle(color, 0.95);
    g.fillCircle(ex, ey, 2.5);
  }

  private renderMonsoonRain(dt: number): void {
    const g = this.rainGfx;
    g.clear();
    if (this.sim.season !== 'monsoon' || this.sim.screen !== 'playing') return;

    const w = this.scale.width;
    const h = this.scale.height;

    // Subtle cool monsoon cloud veil
    g.fillStyle(0x163847, 0.14);
    g.fillRect(0, 0, w, h);

    g.lineStyle(1.4, 0xb8f0ff, 0.45);
    for (const r of this.rainDrops) {
      if (!this.sim.paused) {
        r.y += r.speed * dt;
        r.x -= r.speed * 0.22 * dt;
        if (r.y > h + 20) {
          r.y = -20;
          r.x = Math.random() * (w + 180);
        }
        if (r.x < -30) {
          r.x = w + 30;
        }
      }
      g.beginPath();
      g.moveTo(r.x, r.y);
      g.lineTo(r.x - r.len * 0.22, r.y + r.len);
      g.strokePath();
    }
  }
}
