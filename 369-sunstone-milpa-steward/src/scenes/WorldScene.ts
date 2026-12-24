import Phaser from 'phaser';
import { GameAudio } from '../audio';
import {
  CHULTUN_POSITIONS,
  OBSERVATORY_POS,
  RESERVOIR_POS,
  Simulation,
} from '../simulation';
import { MilpaPlot, SimSnapshot } from '../types';
import { HudController } from '../ui/HudController';

interface PlotVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  fertBarBg: Phaser.GameObjects.Rectangle;
  fertBarFill: Phaser.GameObjects.Rectangle;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
}

export class WorldScene extends Phaser.Scene {
  private sim!: Simulation;
  private hud!: HudController;
  private audio!: GameAudio;

  private groundTile!: Phaser.GameObjects.TileSprite;
  private waterGraphics!: Phaser.GameObjects.Graphics;
  private weatherGraphics!: Phaser.GameObjects.Graphics;
  private selectionGraphics!: Phaser.GameObjects.Graphics;
  private droughtTintRect!: Phaser.GameObjects.Rectangle;

  private observatorySprite!: Phaser.GameObjects.Image;
  private zenithGlow!: Phaser.GameObjects.Arc;
  private reservoirSprite!: Phaser.GameObjects.Image;
  private reservoirLabel!: Phaser.GameObjects.Text;
  private chultunSprites: Phaser.GameObjects.Image[] = [];
  private chultunLabel!: Phaser.GameObjects.Text;
  private housingSprites: Phaser.GameObjects.Image[] = [];
  private plotVisuals: PlotVisual[] = [];

  private rainDrops: RainDrop[] = [];
  private animTime = 0;
  private hudSyncTimer = 0;
  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'WorldScene' });
  }

  public bindExternal(sim: Simulation, hud: HudController, audio: GameAudio): void {
    this.sim = sim;
    this.hud = hud;
    this.audio = audio;
  }

  preload(): void {
    this.load.image('rainforest_ground', 'assets/backgrounds/rainforest_ground.png');
    this.load.image('observatory', 'assets/sprites/observatory.png');
    this.load.image('milpa_fallow', 'assets/sprites/milpa_fallow.png');
    this.load.image('chultun', 'assets/sprites/chultun.png');
    this.load.image('housing_cluster', 'assets/sprites/housing_cluster.png');
    this.load.image('stela', 'assets/sprites/stela.png');
    this.load.spritesheet('reservoir_states', 'assets/sprites/reservoir_states_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
    this.load.spritesheet('milpa_states', 'assets/sprites/milpa_states_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  create(): void {
    this.plotVisuals = [];
    this.chultunSprites = [];
    this.housingSprites = [];
    this.animTime = 0;
    this.hudSyncTimer = 0;

    // 1. Seamless rainforest ground
    this.groundTile = this.add.tileSprite(0, 0, 2600, 1800, 'rainforest_ground');
    this.groundTile.setDepth(0);
    this.groundTile.setTint(0xdce8d5);

    // 2. Dynamic riverbed & plaza runoff channels
    this.waterGraphics = this.add.graphics().setDepth(2);

    // 3. Carved limestone stelae framing the ceremonial avenue
    const stelaPositions = [
      { x: -125, y: -130 },
      { x: 125, y: -130 },
    ];
    for (const sp of stelaPositions) {
      this.add.image(sp.x, sp.y, 'stela').setDisplaySize(54, 54).setDepth(4);
    }

    // 4. Traditional Maya housing clusters around the plaza
    const houseCoords = [
      { x: -165, y: -35, angle: 8 },
      { x: -95, y: 185, angle: -12 },
      { x: 42, y: 185, angle: 14 },
      { x: 15, y: -195, angle: -6 },
    ];
    for (const hc of houseCoords) {
      const h = this.add
        .image(hc.x, hc.y, 'housing_cluster')
        .setDisplaySize(96, 96)
        .setAngle(hc.angle)
        .setDepth(5);
      this.housingSprites.push(h);
    }

    // 5. Central Stepped Limestone Observatory & Plaza Courtyard
    this.observatorySprite = this.add
      .image(OBSERVATORY_POS.x, OBSERVATORY_POS.y, 'observatory')
      .setDisplaySize(210, 210)
      .setDepth(6)
      .setInteractive({ useHandCursor: true });
    this.observatorySprite.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      this.sim.setSelection({ kind: 'observatory' });
      this.hud.render(this.sim.getSnapshot(), true);
    });

    this.zenithGlow = this.add
      .circle(OBSERVATORY_POS.x, OBSERVATORY_POS.y, 44, 0xf2c14e, 0)
      .setStrokeStyle(3, 0xfff0a0, 0)
      .setDepth(7);

    // 6. Limestone Reservoir (3-state spritesheet: 0=full, 1=low, 2=dry cracked mud)
    this.reservoirSprite = this.add
      .image(RESERVOIR_POS.x, RESERVOIR_POS.y, 'reservoir_states', 0)
      .setDisplaySize(148, 148)
      .setDepth(6)
      .setInteractive({ useHandCursor: true });
    this.reservoirSprite.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      this.sim.setSelection({ kind: 'reservoir' });
      this.hud.render(this.sim.getSnapshot(), true);
    });

    this.reservoirLabel = this.add
      .text(RESERVOIR_POS.x, RESERVOIR_POS.y + 60, 'Reservoir 77%', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#e6faff',
        backgroundColor: 'rgba(15, 25, 22, 0.82)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(12);

    // 7. Two Underground Chultunes flanking the southern courtyard
    CHULTUN_POSITIONS.forEach((pos, idx) => {
      const ch = this.add
        .image(pos.x, pos.y, 'chultun')
        .setDisplaySize(76, 76)
        .setDepth(6)
        .setInteractive({ useHandCursor: true });
      ch.on('pointerdown', () => {
        if (this.sim.screen !== 'playing') return;
        this.sim.setSelection({ kind: 'chultun', index: idx });
        this.hud.render(this.sim.getSnapshot(), true);
      });
      this.chultunSprites.push(ch);
    });

    this.chultunLabel = this.add
      .text(0, 128, 'Chultunes 47%', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#b8ffea',
        backgroundColor: 'rgba(15, 25, 22, 0.82)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(12);

    // 8. Eight Interactive Milpa Plots
    const snap = this.sim.getSnapshot();
    for (const plot of snap.plots) {
      this.createPlotVisual(plot);
    }

    // 9. Selection highlight ring layer
    this.selectionGraphics = this.add.graphics().setDepth(14);

    // 10. Weather & drought atmosphere overlay
    this.droughtTintRect = this.add
      .rectangle(0, 0, 2600, 1800, 0xd96b27, 0)
      .setDepth(18);
    this.weatherGraphics = this.add.graphics().setDepth(20);

    // Seed raindrops
    this.rainDrops = [];
    for (let i = 0; i < 85; i++) {
      this.rainDrops.push({
        x: Phaser.Math.Between(-640, 640),
        y: Phaser.Math.Between(-420, 420),
        len: Phaser.Math.Between(14, 26),
        speed: Phaser.Math.Between(360, 560),
      });
    }

    // Responsive camera framing
    this.updateCameraLayout();
    this.resizeHandler = () => this.updateCameraLayout();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    // Initial visual sync
    this.syncWorldVisuals(snap);
  }

  private createPlotVisual(plot: MilpaPlot): void {
    const container = this.add.container(plot.x, plot.y).setDepth(8);
    const sprite = this.add.image(0, 0, 'milpa_states', 0).setDisplaySize(114, 114);
    const ring = this.add.graphics();

    const badgeBg = this.add.rectangle(0, -52, 86, 20, 0x131d17, 0.85);
    badgeBg.setStrokeStyle(1, 0x8c7a56, 0.8);
    const badgeText = this.add
      .text(0, -52, 'Forest', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#f4eedc',
      })
      .setOrigin(0.5);

    // Compact soil fertility bar along the bottom edge of each plot
    const fertBarBg = this.add.rectangle(0, 52, 76, 6, 0x0d1410, 0.85);
    const fertBarFill = this.add.rectangle(-38, 52, 76, 6, 0x38c99a, 1).setOrigin(0, 0.5);

    container.add([sprite, ring, badgeBg, badgeText, fertBarBg, fertBarFill]);

    sprite.setInteractive({ useHandCursor: true });
    sprite.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      const currentPlot = this.sim.plots[plot.id];
      this.sim.setSelection({ kind: 'plot', id: plot.id });
      // Convenient quick-harvest when clicking a ready golden plot!
      if (currentPlot.state === 'harvestable') {
        this.sim.harvestPlot(plot.id);
      }
      this.hud.render(this.sim.getSnapshot(), true);
    });

    sprite.on('pointerover', () => {
      if (this.sim.screen === 'playing') {
        sprite.setScale(sprite.scaleX * 1.04);
      }
    });
    sprite.on('pointerout', () => {
      sprite.setDisplaySize(114, 114);
    });

    this.plotVisuals.push({
      container,
      sprite,
      ring,
      badgeBg,
      badgeText,
      fertBarBg,
      fertBarFill,
    });
  }

  public updateCameraLayout(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const w = this.scale.width;
    const h = this.scale.height;

    // World extents needed: ~960 wide x ~660 tall, with top/bottom HUD clearance
    const usableW = Math.max(320, w - 32);
    const usableH = Math.max(240, h - 190);
    const zoomX = usableW / 940;
    const zoomY = usableH / 610;
    const zoom = Phaser.Math.Clamp(Math.min(zoomX, zoomY), 0.42, 1.35);

    cam.setZoom(zoom);
    // Offset slightly upward so bottom calendar/inspector dock doesn't obscure south plots
    cam.centerOn(0, 18);
  }

  public spawnFloatingText(x: number, y: number, text: string, color = '#f2c14e'): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color,
        stroke: '#0d1510',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.tweens.add({
      targets: t,
      y: y - 42,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.Out',
      onComplete: () => t.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    // Advance simulation
    const dayAdvanced = this.sim.step(dt);

    // Process simulation events (toasts, floating labels, SFX, win/loss)
    const events = this.sim.drainEvents();
    for (const ev of events) {
      if (ev.type === 'toast' && ev.text) {
        this.hud.showToast(ev.text);
      } else if (ev.type === 'floating' && ev.text) {
        this.spawnFloatingText(ev.x ?? 0, ev.y ?? 0, ev.text, ev.color ?? '#f2c14e');
      } else if (ev.type === 'sfx' && ev.sfx) {
        this.audio.playSfx(ev.sfx);
      } else if (ev.type === 'end') {
        this.hud.showEndScreen(this.sim.getSnapshot());
      }
    }

    const snap = this.sim.getSnapshot();
    this.syncWorldVisuals(snap);
    this.drawRiverAndChannels(snap);
    this.drawWeather(snap, dt);

    this.hudSyncTimer += dt;
    if (dayAdvanced || this.hudSyncTimer >= 0.25) {
      this.hudSyncTimer = 0;
      this.hud.render(snap);
    }
  }

  private syncWorldVisuals(snap: SimSnapshot): void {
    // 1. Reservoir 3-state frame swap (0 = full turquoise, 1 = half muddy, 2 = dry cracked mud)
    const resPct = snap.reservoirWater / Math.max(1, snap.reservoirCapacity);
    const resFrame = resPct > 0.48 ? 0 : resPct > 0.14 ? 1 : 2;
    this.reservoirSprite.setFrame(resFrame);
    this.reservoirLabel.setText(`Reservoir ${Math.round(resPct * 100)}%`);
    this.reservoirLabel.setColor(resPct < 0.2 ? '#ff998a' : '#e6faff');

    // Chultun label
    const chPct = Math.round((snap.chultunWater / Math.max(1, snap.chultunCapacity)) * 100);
    this.chultunLabel.setText(
      snap.divertRunoff ? `Chultunes ${chPct}% · Runoff ON` : `Chultunes ${chPct}%`
    );

    // 2. Zenith Sun Alignment glow over observatory dial
    if (snap.calendar.isZenith) {
      const pulse = 0.25 + 0.18 * Math.sin(this.animTime * 4.5);
      this.zenithGlow.setFillStyle(0xf2c14e, pulse);
      this.zenithGlow.setStrokeStyle(3, 0xfff4ad, 0.85);
      this.zenithGlow.setScale(1 + 0.08 * Math.sin(this.animTime * 4.5));
    } else {
      this.zenithGlow.setFillStyle(0xf2c14e, 0);
      this.zenithGlow.setStrokeStyle(3, 0xfff4ad, 0);
    }

    // 3. Housing vitality reflects population (dims slightly during depopulation)
    const popAlpha = Phaser.Math.Clamp(0.45 + (snap.population / 220) * 0.55, 0.45, 1);
    for (const h of this.housingSprites) {
      h.setAlpha(popAlpha);
    }

    // 4. Milpa Plots
    for (let i = 0; i < snap.plots.length; i++) {
      const p = snap.plots[i];
      const v = this.plotVisuals[i];
      if (!v) continue;

      if (p.state === 'fallow') {
        if (v.sprite.texture.key !== 'milpa_fallow') {
          v.sprite.setTexture('milpa_fallow');
          v.sprite.setDisplaySize(114, 114);
        }
      } else {
        const frameMap: Record<Exclude<MilpaPlot['state'], 'fallow'>, number> = {
          forest: 0,
          cleared: 1,
          growing: 2,
          harvestable: 3,
        };
        const targetFrame = frameMap[p.state];
        if (v.sprite.texture.key !== 'milpa_states' || Number(v.sprite.frame.name) !== targetFrame) {
          v.sprite.setTexture('milpa_states', targetFrame);
          v.sprite.setDisplaySize(114, 114);
        }
      }

      // Badge copy & highlight
      if (p.state === 'harvestable') {
        v.badgeText.setText('★ HARVEST');
        v.badgeText.setColor('#ffe88a');
        v.badgeBg.setFillStyle(0x4d3a10, 0.94);
        v.badgeBg.setStrokeStyle(1.5, 0xf2c14e, 1);
      } else if (p.state === 'growing') {
        v.badgeText.setText(`Growing ${Math.round(p.growth)}%`);
        v.badgeText.setColor('#b8ffea');
        v.badgeBg.setFillStyle(0x142c22, 0.88);
        v.badgeBg.setStrokeStyle(1, 0x38c99a, 0.8);
      } else if (p.state === 'fallow') {
        v.badgeText.setText(`Fallow ${Math.round(p.fallowProgress)}%`);
        v.badgeText.setColor('#c9f7b5');
        v.badgeBg.setFillStyle(0x1a2618, 0.86);
        v.badgeBg.setStrokeStyle(1, 0x7ee081, 0.7);
      } else if (p.state === 'cleared') {
        v.badgeText.setText('Cleared');
        v.badgeText.setColor('#e5d8b8');
        v.badgeBg.setFillStyle(0x262119, 0.86);
        v.badgeBg.setStrokeStyle(1, 0xb8a172, 0.75);
      } else {
        v.badgeText.setText('Forest');
        v.badgeText.setColor('#b7d9c0');
        v.badgeBg.setFillStyle(0x132117, 0.82);
        v.badgeBg.setStrokeStyle(1, 0x5c7a62, 0.65);
      }

      // Soil fertility bar
      const fertPct = Phaser.Math.Clamp(p.soilFertility / 100, 0.05, 1);
      v.fertBarFill.width = 76 * fertPct;
      v.fertBarFill.fillColor =
        p.soilFertility < 45 ? 0xe05a47 : p.soilFertility < 72 ? 0xe68a2e : 0x38c99a;
    }

    // 5. Selection ring
    this.selectionGraphics.clear();
    if (snap.screen === 'playing') {
      const sel = snap.selection;
      const pulse = 0.7 + 0.3 * Math.sin(this.animTime * 5);
      this.selectionGraphics.lineStyle(3.5, 0x38c99a, pulse);
      if (sel.kind === 'plot') {
        const p = snap.plots[sel.id];
        this.selectionGraphics.strokeRoundedRect(p.x - 60, p.y - 60, 120, 120, 12);
      } else if (sel.kind === 'reservoir') {
        this.selectionGraphics.strokeRoundedRect(
          RESERVOIR_POS.x - 76,
          RESERVOIR_POS.y - 58,
          152,
          116,
          12
        );
      } else if (sel.kind === 'chultun') {
        const c = CHULTUN_POSITIONS[sel.index];
        this.selectionGraphics.strokeCircle(c.x, c.y, 44);
      } else {
        this.selectionGraphics.strokeRoundedRect(
          OBSERVATORY_POS.x - 108,
          OBSERVATORY_POS.y - 108,
          216,
          216,
          14
        );
      }
    }
  }

  private drawRiverAndChannels(snap: SimSnapshot): void {
    const g = this.waterGraphics;
    g.clear();

    const resPct = snap.reservoirWater / Math.max(1, snap.reservoirCapacity);
    const isDry = snap.calendar.droughtSeverity === 'severe' || resPct < 0.22;
    const isLow = !isDry && (snap.calendar.droughtSeverity === 'mild' || resPct < 0.5);

    // Riverbank stone/mud bed curving along eastern side feeding Reservoir
    const riverPts = [
      { x: 255, y: -440 },
      { x: 245, y: -250 },
      { x: 245, y: -115 },
      { x: 245, y: -20 },
      { x: 250, y: 120 },
      { x: 270, y: 280 },
      { x: 310, y: 440 },
    ];

    // Outer mud/limestone bank
    g.lineStyle(38, isDry ? 0x7d6142 : 0x5c533c, 0.92);
    this.strokePolyline(g, riverPts);

    // Inner riverbed: lush turquoise water vs shallow muddy trickle vs dry cracked clay
    const bedColor = isDry ? 0x9c7b52 : isLow ? 0x4b878c : 0x2fa8bf;
    const bedWidth = isDry ? 26 : isLow ? 22 : 28;
    g.lineStyle(bedWidth, bedColor, 0.95);
    this.strokePolyline(g, riverPts);

    if (isDry) {
      // Draw parched cracked-mud fissures across the dry riverbed!
      g.lineStyle(2, 0x4a3520, 0.85);
      for (let y = -360; y <= 360; y += 34) {
        const cx = y > 100 ? 252 + (y - 100) * 0.14 : 246;
        g.beginPath();
        g.moveTo(cx - 10, y - 6);
        g.lineTo(cx, y + 2);
        g.lineTo(cx + 11, y - 4);
        g.moveTo(cx, y + 2);
        g.lineTo(cx - 4, y + 12);
        g.strokePath();
      }
    } else {
      // Flowing water shimmer streaks
      const offset = (this.animTime * 42) % 36;
      g.lineStyle(2.5, 0xa3f3ff, isLow ? 0.35 : 0.65);
      for (let y = -380 + offset; y <= 380; y += 36) {
        const cx = y > 100 ? 252 + (y - 100) * 0.14 : 246;
        g.beginPath();
        g.moveTo(cx - 4, y);
        g.lineTo(cx - 4, y + 14);
        g.strokePath();
      }
    }

    // Carved limestone drainage channels from Observatory plaza to Chultunes & Reservoir
    const chFlowColor = isDry
      ? 0x876c4c
      : snap.divertRunoff
      ? 0x38d9b4
      : 0x3ca6bd;

    // Channel to Reservoir
    g.lineStyle(14, 0x998b6d, 0.95);
    g.lineBetween(OBSERVATORY_POS.x + 95, OBSERVATORY_POS.y, RESERVOIR_POS.x - 62, RESERVOIR_POS.y);
    g.lineStyle(7, isDry ? 0x7d6142 : 0x3ca6bd, 0.95);
    g.lineBetween(OBSERVATORY_POS.x + 95, OBSERVATORY_POS.y, RESERVOIR_POS.x - 62, RESERVOIR_POS.y);

    // Channels to both underground Chultunes
    for (const c of CHULTUN_POSITIONS) {
      g.lineStyle(12, 0x998b6d, 0.95);
      g.lineBetween(OBSERVATORY_POS.x, OBSERVATORY_POS.y + 82, c.x, c.y);
      g.lineStyle(6, chFlowColor, 0.95);
      g.lineBetween(OBSERVATORY_POS.x, OBSERVATORY_POS.y + 82, c.x, c.y);
    }
  }

  private strokePolyline(g: Phaser.GameObjects.Graphics, pts: Array<{ x: number; y: number }>): void {
    g.beginPath();
    g.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      g.lineTo(pts[i].x, pts[i].y);
    }
    g.strokePath();
  }

  private drawWeather(snap: SimSnapshot, dt: number): void {
    this.weatherGraphics.clear();

    // Drought warm amber atmospheric tint
    let targetAlpha = 0;
    if (snap.calendar.droughtSeverity === 'severe') targetAlpha = 0.22;
    else if (snap.calendar.droughtSeverity === 'mild') targetAlpha = 0.09;
    this.droughtTintRect.fillAlpha = Phaser.Math.Linear(this.droughtTintRect.fillAlpha, targetAlpha, 0.06);

    // Animated tropical rain during Rainy Season (if not in severe drought)
    const isRaining =
      snap.calendar.season !== 'dry' && snap.calendar.droughtSeverity !== 'severe';
    if (!isRaining) return;

    const intensity =
      snap.calendar.season === 'monsoon'
        ? 85
        : snap.calendar.droughtSeverity === 'mild'
        ? 28
        : 52;

    this.weatherGraphics.lineStyle(1.8, 0xbfefff, 0.42);
    for (let i = 0; i < intensity; i++) {
      const d = this.rainDrops[i];
      if (!snap.paused) {
        d.x -= d.speed * 0.22 * dt;
        d.y += d.speed * dt;
        if (d.y > 430) {
          d.y = -430;
          d.x = Phaser.Math.Between(-640, 640);
        }
      }
      this.weatherGraphics.lineBetween(d.x, d.y, d.x - d.len * 0.22, d.y + d.len);
    }
  }
}
