import Phaser from 'phaser';
import { drawCarvedCommodity, drawCarvedWedge } from './glyphs';
import type { GameStateSnapshot, LedgerRow, WritingEra } from './types';

export interface TabletSceneCallbacks {
  onSelectRow: (rowIndex: number) => void;
  onReady: () => void;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

interface ClayCrumb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: number;
}

export class TabletScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private tablet!: Phaser.GameObjects.Image;
  private tabletShadow!: Phaser.GameObjects.Graphics;
  private impressionsGfx!: Phaser.GameObjects.Graphics;
  private rowHighlightsGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private stylus!: Phaser.GameObjects.Image;
  private seal!: Phaser.GameObjects.Image;
  private decreeBadgeGfx!: Phaser.GameObjects.Graphics;
  private rowTexts: Phaser.GameObjects.Text[] = [];
  private rowZones: Phaser.GameObjects.Zone[] = [];

  private dustMotes: DustMote[] = [];
  private crumbs: ClayCrumb[] = [];

  private latestState: GameStateSnapshot | null = null;
  private callbacks: TabletSceneCallbacks;

  // Computed tablet rectangle in screen pixels
  private tabletCx = 640;
  private tabletCy = 360;
  private tabletDispW = 500;
  private tabletDispH = 360;
  private stylusRestX = 950;
  private stylusRestY = 480;
  private sealRestX = 1020;
  private sealRestY = 230;

  private boundResize!: (gameSize: Phaser.Structs.Size) => void;
  private isReady = false;

  constructor(callbacks: TabletSceneCallbacks) {
    super({ key: 'TabletScene' });
    this.callbacks = callbacks;
  }

  preload(): void {
    this.load.image('desk_bg', 'assets/backgrounds/scribe_desk_bg.png');
    this.load.image('clay_tablet', 'assets/sprites/clay_tablet.png');
    this.load.image('reed_stylus', 'assets/sprites/reed_stylus.png');
    this.load.image('cylinder_seal', 'assets/sprites/cylinder_seal.png');
  }

  create(): void {
    this.isReady = false;
    this.crumbs = [];
    this.rowTexts = [];
    this.rowZones = [];

    // 1. Background desk
    this.bg = this.add.image(0, 0, 'desk_bg').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Soft drop shadow beneath clay tablet
    this.tabletShadow = this.add.graphics().setDepth(2);

    // 3. Damp terracotta clay tablet
    this.tablet = this.add.image(0, 0, 'clay_tablet').setOrigin(0.5, 0.5).setDepth(3);

    // 4. Row selection highlight & carved impressions layers
    this.rowHighlightsGfx = this.add.graphics().setDepth(4);
    this.impressionsGfx = this.add.graphics().setDepth(5);
    this.decreeBadgeGfx = this.add.graphics().setDepth(6);

    // 5. Subtle row labels & interactive hit zones (3 ledger rows)
    for (let i = 0; i < 3; i++) {
      const txt = this.add
        .text(0, 0, '', {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#3f200e',
        })
        .setOrigin(1, 0.5)
        .setDepth(6)
        .setAlpha(0.72);
      this.rowTexts.push(txt);

      const zone = this.add
        .zone(0, 0, 100, 50)
        .setOrigin(0.5, 0.5)
        .setInteractive({ useHandCursor: true })
        .setDepth(7);
      const rowIdx = i;
      zone.on('pointerdown', () => {
        this.callbacks.onSelectRow(rowIdx);
      });
      this.rowZones.push(zone);
    }

    // 6. Particles / dust motes layer
    this.fxGfx = this.add.graphics().setDepth(8);

    // 7. Reed stylus & royal lapis-lazuli stamp seal
    // Reed stylus tip is at bottom-left (~0.08, 0.90 of 256x256)
    this.stylus = this.add
      .image(0, 0, 'reed_stylus')
      .setOrigin(0.08, 0.9)
      .setDepth(10);

    this.seal = this.add
      .image(0, 0, 'cylinder_seal')
      .setOrigin(0.5, 0.5)
      .setDepth(9)
      .setAlpha(0.95);

    // Initialize ambient sunbeam dust motes
    this.dustMotes = [];
    for (let i = 0; i < 24; i++) {
      this.dustMotes.push({
        x: Math.random() * this.scale.width,
        y: Math.random() * this.scale.height,
        r: 1.2 + Math.random() * 2.2,
        vx: 4 + Math.random() * 8,
        vy: -2 + Math.random() * 4,
        alpha: 0.14 + Math.random() * 0.24,
      });
    }

    // Layout immediately and subscribe to resize cleanly
    this.layoutScene(this.scale.width, this.scale.height);
    this.boundResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
      this.redrawImpressions();
    };
    this.scale.on('resize', this.boundResize);

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.boundResize);
      this.isReady = false;
    });

    this.isReady = true;
    if (this.latestState) {
      this.redrawImpressions();
    }
    this.callbacks.onReady();
  }

  public syncState(state: GameStateSnapshot): void {
    const prevScreen = this.latestState?.screen;
    this.latestState = state;
    if (!this.isReady) return;
    if (prevScreen !== state.screen) {
      this.layoutScene(this.scale.width, this.scale.height);
    }
    this.redrawImpressions();
  }

  public playStylusPress(rowIndex: number, wedgeProgress = 0.45): void {
    if (!this.isReady) return;
    const rowY = this.getRowCenterY(rowIndex);
    const targetX = this.tabletCx - this.tabletDispW * 0.28 + wedgeProgress * this.tabletDispW * 0.58;
    const targetY = rowY;

    this.tweens.killTweensOf(this.stylus);
    this.stylus.setPosition(targetX + 34, targetY - 44).setAngle(-10).setScale(this.getStylusScale() * 1.06);

    this.tweens.add({
      targets: this.stylus,
      x: targetX,
      y: targetY,
      angle: 0,
      scale: this.getStylusScale() * 0.96,
      duration: 75,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        this.spawnClayCrumbs(targetX, targetY, 8);
        this.cameras.main.shake(55, 0.0022);
        this.tweens.add({
          targets: this.stylus,
          x: this.stylusRestX,
          y: this.stylusRestY,
          angle: 8,
          scale: this.getStylusScale(),
          duration: 240,
          delay: 55,
          ease: 'Cubic.easeOut',
        });
      },
    });
  }

  public playSealStamp(isDecree: boolean): void {
    if (!this.isReady) return;
    const targetX = isDecree
      ? this.tabletCx + this.tabletDispW * 0.34
      : this.tabletCx;
    const targetY = isDecree
      ? this.tabletCy - this.tabletDispH * 0.32
      : this.tabletCy;

    this.tweens.killTweensOf(this.seal);
    const baseScale = this.getSealScale();
    this.seal.setPosition(targetX, targetY - 58).setScale(baseScale * 1.24).setAlpha(1);

    this.tweens.add({
      targets: this.seal,
      y: targetY,
      scale: baseScale * 0.92,
      duration: 110,
      ease: 'Back.easeIn',
      onComplete: () => {
        this.spawnClayCrumbs(targetX, targetY, 16, isDecree ? 0x2a5fa8 : 0x8a4722);
        this.cameras.main.shake(120, 0.005);
        this.tweens.add({
          targets: this.seal,
          x: this.sealRestX,
          y: this.sealRestY,
          scale: baseScale,
          duration: 320,
          delay: 140,
          ease: 'Cubic.easeOut',
        });
      },
    });
  }

  public playTabletSwap(): void {
    if (!this.isReady) return;
    this.tweens.killTweensOf(this.tablet);
    const targetY = this.tabletCy;
    this.tablet.setY(targetY + 30).setAlpha(0.65);
    this.tweens.add({
      targets: this.tablet,
      y: targetY,
      alpha: 1,
      duration: 260,
      ease: 'Cubic.easeOut',
    });
  }

  update(_time: number, delta: number): void {
    if (!this.isReady) return;
    const dt = Math.min(delta / 1000, 0.05);
    const w = this.scale.width;
    const h = this.scale.height;

    this.fxGfx.clear();

    // Gentle sunlit dust motes drifting across the temple desk
    for (const m of this.dustMotes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.x > w + 10) m.x = -10;
      if (m.y < -10) m.y = h + 10;
      if (m.y > h + 10) m.y = -10;
      this.fxGfx.fillStyle(0xffe9b8, m.alpha);
      this.fxGfx.fillCircle(m.x, m.y, m.r);
    }

    // Terracotta clay crumb particles
    for (let i = this.crumbs.length - 1; i >= 0; i--) {
      const c = this.crumbs[i];
      c.life -= dt;
      if (c.life <= 0) {
        this.crumbs.splice(i, 1);
        continue;
      }
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.vy += 260 * dt;
      const a = Math.max(0, c.life / c.maxLife);
      this.fxGfx.fillStyle(c.color, a * 0.9);
      this.fxGfx.fillCircle(c.x, c.y, c.size);
    }
  }

  private getStylusScale(): number {
    return Phaser.Math.Clamp(this.tabletDispW / 560, 0.48, 0.92);
  }

  private getSealScale(): number {
    return Phaser.Math.Clamp(this.tabletDispW / 760, 0.36, 0.66);
  }

  private getRowCenterY(rowIndex: number): number {
    // Three ruled ledger bands inside the damp clay tablet body
    const topBand = this.tabletCy - this.tabletDispH * 0.25;
    const bandStep = this.tabletDispH * 0.255;
    return topBand + rowIndex * bandStep;
  }

  private spawnClayCrumbs(x: number, y: number, count: number, color = 0x6b3214): void {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 35 + Math.random() * 95;
      this.crumbs.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        life: 0.25 + Math.random() * 0.22,
        maxLife: 0.45,
        size: 1.8 + Math.random() * 2.5,
        color,
      });
    }
  }

  private layoutScene(width: number, height: number): void {
    // Cover-scale desk background
    const bgScale = Math.max(width / 2048, height / 1024);
    this.bg.setPosition(width * 0.5, height * 0.5).setScale(bgScale);

    const isTitle = !this.latestState || this.latestState.screen === 'title';
    const isCompact = height < 480 || width < 900;

    // Reserve space for Top HUD, Bottom Toolbar, and Left Manifest panel during gameplay
    const topSafe = isCompact ? 50 : 62;
    const bottomSafe = isCompact ? 68 : 88;
    const leftManifestW = isTitle ? 0 : Math.min(350, Math.max(245, width * 0.34));
    const rightMargin = isCompact ? 18 : 34;

    const availW = Math.max(240, width - leftManifestW - rightMargin * 2);
    const availH = Math.max(180, height - topSafe - bottomSafe);

    // Clay tablet sprite is 512x512 with opaque body 504x364 (~1.38 aspect)
    const maxW = availW * (isTitle ? 0.62 : 0.88);
    const maxH = availH * (isTitle ? 0.72 : 0.92);
    const scaleFromW = maxW / 504;
    const scaleFromH = maxH / 364;
    const tabletScale = Phaser.Math.Clamp(Math.min(scaleFromW, scaleFromH), 0.42, 1.32);

    this.tabletCx = isTitle
      ? width * 0.5
      : leftManifestW + rightMargin + availW * 0.5;
    this.tabletCy = topSafe + availH * 0.5;
    this.tabletDispW = 504 * tabletScale;
    this.tabletDispH = 364 * tabletScale;

    this.tablet.setPosition(this.tabletCx, this.tabletCy).setScale(tabletScale);

    // Draw soft grounded shadow under tablet
    this.tabletShadow.clear();
    this.tabletShadow.fillStyle(0x1f0e06, 0.34);
    this.tabletShadow.fillRoundedRect(
      this.tabletCx - this.tabletDispW * 0.49 + 8,
      this.tabletCy - this.tabletDispH * 0.48 + 12,
      this.tabletDispW * 0.98,
      this.tabletDispH * 0.96,
      24 * tabletScale
    );

    // Resting positions for reed stylus and royal stamp seal on desk margin outside tablet bevel
    this.stylusRestX = Math.min(width - 36, this.tabletCx + this.tabletDispW * 0.55);
    this.stylusRestY = Math.min(height - bottomSafe - 14, this.tabletCy + this.tabletDispH * 0.42);
    this.stylus.setPosition(this.stylusRestX, this.stylusRestY).setScale(this.getStylusScale()).setAngle(8);

    this.sealRestX = Math.min(width - 48, this.tabletCx + this.tabletDispW * 0.58);
    this.sealRestY = Math.max(topSafe + 48, this.tabletCy - this.tabletDispH * 0.14);
    this.seal.setPosition(this.sealRestX, this.sealRestY).setScale(this.getSealScale());

    // Position row hit zones and subtle sum labels
    const rowH = this.tabletDispH * 0.24;
    const rowW = this.tabletDispW * 0.84;
    const fontSize = Math.max(12, Math.round(16 * tabletScale));
    for (let i = 0; i < 3; i++) {
      const cy = this.getRowCenterY(i);
      this.rowZones[i].setPosition(this.tabletCx, cy).setSize(rowW, rowH);
      this.rowTexts[i]
        .setPosition(this.tabletCx + this.tabletDispW * 0.41, cy)
        .setFontSize(fontSize);
    }
  }

  private redrawImpressions(): void {
    this.rowHighlightsGfx.clear();
    this.impressionsGfx.clear();
    this.decreeBadgeGfx.clear();

    const state = this.latestState;
    if (!state || state.screen === 'title') {
      for (const txt of this.rowTexts) txt.setText('');
      this.seal.setVisible(true).setAlpha(0.85);
      return;
    }

    this.seal.setVisible(true).setAlpha(state.decreeUnlocked ? 1 : 0.45);

    const era: WritingEra = state.era;
    const rowW = this.tabletDispW * 0.84;
    const rowH = this.tabletDispH * 0.22;
    const leftX = this.tabletCx - rowW * 0.5;
    const glyphR = Math.max(14, this.tabletDispH * 0.072);
    const wedgeSize = Math.max(14, this.tabletDispH * 0.068);

    // Draw each of the 3 ledger rows on the clay tablet
    state.rows.forEach((row: LedgerRow, idx: number) => {
      const cy = this.getRowCenterY(idx);
      const isActive = state.phase === 'ledger' && idx === state.activeRowIndex;

      // Subtle recessed border for active row
      if (isActive) {
        this.rowHighlightsGfx.fillStyle(0x4b230d, 0.14);
        this.rowHighlightsGfx.fillRoundedRect(leftX, cy - rowH * 0.5, rowW, rowH, 10);
        this.rowHighlightsGfx.lineStyle(2, 0xf2c97d, 0.72);
        this.rowHighlightsGfx.strokeRoundedRect(leftX, cy - rowH * 0.5, rowW, rowH, 10);
      } else {
        this.rowHighlightsGfx.lineStyle(1, 0x5c2e14, 0.26);
        this.rowHighlightsGfx.strokeRoundedRect(leftX, cy - rowH * 0.5, rowW, rowH, 8);
      }

      // Draw carved commodity sign on the left of the row
      const glyphCx = leftX + glyphR * 1.45;
      if (row.commodity) {
        // Warm highlight rim (offset +1.5px down-right for incised depth)
        drawCarvedCommodity(this.impressionsGfx, row.commodity, era, glyphCx + 1.5, cy + 1.5, glyphR, 0xe7a76c);
        // Deep dark-umber clay depression
        drawCarvedCommodity(this.impressionsGfx, row.commodity, era, glyphCx, cy, glyphR, 0x3b1b0a);
      } else if (isActive) {
        this.impressionsGfx.lineStyle(1.5, 0x5d2e14, 0.35);
        this.impressionsGfx.strokeCircle(glyphCx, cy, glyphR * 0.7);
      }

      // Draw vertical divider tick between commodity & quantity wedges
      const divX = leftX + glyphR * 2.85;
      this.impressionsGfx.lineStyle(1.5, 0x5b2d14, 0.35);
      this.impressionsGfx.beginPath();
      this.impressionsGfx.moveTo(divX, cy - rowH * 0.34);
      this.impressionsGfx.lineTo(divX, cy + rowH * 0.34);
      this.impressionsGfx.strokePath();

      // Draw carved quantity wedges left-to-right: 10s, then 5s, then 1s
      let cursorX = divX + wedgeSize * 0.9;
      const maxX = leftX + rowW - wedgeSize * 2.2;
      const step10 = wedgeSize * 1.05;
      const step5 = wedgeSize * 1.08;
      const step1 = wedgeSize * 0.66;

      const drawWithRim = (val: 10 | 5 | 1, x: number) => {
        if (x > maxX) return;
        drawCarvedWedge(this.impressionsGfx, val, x + 1.3, cy + 1.3, wedgeSize, 0xe7a76c);
        drawCarvedWedge(this.impressionsGfx, val, x, cy, wedgeSize, 0x3b1b0a);
      };

      for (let t = 0; t < row.tens; t++) {
        drawWithRim(10, cursorX);
        cursorX += step10;
      }
      for (let f = 0; f < row.fives; f++) {
        drawWithRim(5, cursorX);
        cursorX += step5;
      }
      for (let o = 0; o < row.ones; o++) {
        drawWithRim(1, cursorX);
        cursorX += step1;
      }

      // Display crisp total tally on the right edge of each stamped row
      const total = row.tens * 10 + row.fives * 5 + row.ones;
      if (row.commodity || total > 0) {
        this.rowTexts[idx].setText(total > 0 ? `= ${total}` : '—');
      } else {
        this.rowTexts[idx].setText(isActive ? 'Row ' + (idx + 1) : '');
      }
    });

    // If Royal Drought Decree is stamped on this tablet, draw a carved lapis-gold seal impression in the top-right corner!
    if (state.decreeStamped) {
      const sx = this.tabletCx + this.tabletDispW * 0.36;
      const sy = this.tabletCy - this.tabletDispH * 0.34;
      const sr = Math.max(16, this.tabletDispH * 0.085);
      this.decreeBadgeGfx.fillStyle(0x1f497d, 0.85);
      this.decreeBadgeGfx.fillCircle(sx, sy, sr);
      this.decreeBadgeGfx.lineStyle(2.5, 0xf2c97d, 0.95);
      this.decreeBadgeGfx.strokeCircle(sx, sy, sr);
      this.decreeBadgeGfx.lineStyle(1.5, 0xf2c97d, 0.85);
      this.decreeBadgeGfx.strokeCircle(sx, sy, sr * 0.62);
      // Sun rays inside decree stamp
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        this.decreeBadgeGfx.beginPath();
        this.decreeBadgeGfx.moveTo(sx + Math.cos(a) * sr * 0.25, sy + Math.sin(a) * sr * 0.25);
        this.decreeBadgeGfx.lineTo(sx + Math.cos(a) * sr * 0.56, sy + Math.sin(a) * sr * 0.56);
        this.decreeBadgeGfx.strokePath();
      }
    }
  }
}
