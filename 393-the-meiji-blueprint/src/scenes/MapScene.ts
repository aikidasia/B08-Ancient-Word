import Phaser from 'phaser';
import { PREFECTURES, PREFECTURE_MAP, RAIL_LINKS } from '../data';
import type { MeijiSimulation } from '../simulation';
import type { GameState, MapEffectEvent, PrefectureId } from '../types';

interface NodeVisual {
  id: PrefectureId;
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Arc;
  core: Phaser.GameObjects.Arc;
  pulseRing: Phaser.GameObjects.Arc;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  pipsText: Phaser.GameObjects.Text;
  railIcon: Phaser.GameObjects.Image;
  schoolIcon: Phaser.GameObjects.Image;
  indIcon: Phaser.GameObjects.Image;
}

interface TrainToken {
  linkIndex: number;
  t: number;
  dir: 1 | -1;
  speed: number;
  sprite: Phaser.GameObjects.Image;
  steamTimer: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: MeijiSimulation;
  private bgImage!: Phaser.GameObjects.Image;
  private gridGraphics!: Phaser.GameObjects.Graphics;
  private railGraphics!: Phaser.GameObjects.Graphics;
  private telegraphGraphics!: Phaser.GameObjects.Graphics;
  private nodes = new Map<PrefectureId, NodeVisual>();
  private trains: TrainToken[] = [];
  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private elapsedSec = 0;

  private onStateBound?: (s: GameState) => void;
  private onEffectBound?: (e: MapEffectEvent) => void;
  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public setSimulation(sim: MeijiSimulation): void {
    this.sim = sim;
  }

  preload(): void {
    this.load.image('archipelago_map', 'assets/backgrounds/archipelago_map.png');
    this.load.image('icon_rail', 'assets/sprites/icon_rail.png');
    this.load.image('icon_school', 'assets/sprites/icon_school.png');
    this.load.image('icon_industry', 'assets/sprites/icon_industry.png');
    this.load.image('icon_shipyard', 'assets/sprites/icon_shipyard.png');
    this.load.image('seal_crest', 'assets/sprites/seal_crest.png');
  }

  create(): void {
    this.nodes.clear();
    this.trains = [];
    this.elapsedSec = 0;

    this.cameras.main.setBackgroundColor('#173756');

    this.bgImage = this.add.image(0, 0, 'archipelago_map').setOrigin(0.5, 0.5).setDepth(0);
    this.gridGraphics = this.add.graphics().setDepth(2);
    this.railGraphics = this.add.graphics().setDepth(4);
    this.telegraphGraphics = this.add.graphics().setDepth(5);

    this.createPrefectureNodes();
    this.createTrainTokens();

    this.layout(this.scale.width, this.scale.height);

    this.onResizeBound = (size: Phaser.Structs.Size) => {
      this.layout(size.width, size.height);
    };
    this.scale.on('resize', this.onResizeBound);

    if (this.sim) {
      this.onStateBound = (state: GameState) => this.syncFromState(state);
      this.onEffectBound = (ev: MapEffectEvent) => this.spawnFloatingEffect(ev);
      this.sim.on('stateChange', this.onStateBound);
      this.sim.on('mapEffect', this.onEffectBound);
      this.syncFromState(this.sim.state);
    }

    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
      if (this.sim && this.onStateBound) {
        this.sim.off('stateChange', this.onStateBound);
      }
      if (this.sim && this.onEffectBound) {
        this.sim.off('mapEffect', this.onEffectBound);
      }
    });
  }

  private createPrefectureNodes(): void {
    for (const cfg of PREFECTURES) {
      const container = this.add.container(0, 0).setDepth(10);

      const pulseRing = this.add
        .circle(0, 0, 26, 0xd4a843, 0.22)
        .setStrokeStyle(2, 0xd4a843, 0.85);
      const ring = this.add
        .circle(0, 0, 17, 0x16324f, 0.95)
        .setStrokeStyle(2.5, 0xf4ecd8, 1);
      const core = this.add.circle(0, 0, 8, 0xc83e37, 1);

      // Orbiting miniature icons for upgrades built at this hub
      const railIcon = this.add
        .image(-26, -20, 'icon_rail')
        .setDisplaySize(26, 26)
        .setVisible(false);
      const schoolIcon = this.add
        .image(26, -20, 'icon_school')
        .setDisplaySize(26, 26)
        .setVisible(false);
      const indKey = cfg.industryKind === 'shipyard' ? 'icon_shipyard' : 'icon_industry';
      const indIcon = this.add
        .image(0, -34, indKey)
        .setDisplaySize(26, 26)
        .setVisible(false);

      const labelBg = this.add
        .rectangle(0, 27, 108, 22, 0x0e2238, 0.9)
        .setStrokeStyle(1, 0xd4a843, 0.75);

      const labelText = this.add
        .text(0, 26, cfg.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#F4ECD8',
        })
        .setOrigin(0.5, 0.5);

      const pipsText = this.add
        .text(0, 44, '', {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          color: '#E8CA7A',
          backgroundColor: 'rgba(14,34,56,0.82)',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 0.5);

      container.add([
        pulseRing,
        ring,
        core,
        railIcon,
        schoolIcon,
        indIcon,
        labelBg,
        labelText,
        pipsText,
      ]);

      // Generous hit area for comfortable mouse and mobile touch tapping
      const hitZone = this.add
        .zone(0, 0, 68, 68)
        .setInteractive({ useHandCursor: true });
      container.add(hitZone);

      hitZone.on('pointerdown', () => {
        if (this.sim && this.sim.state.screen === 'playing') {
          this.sim.selectPrefecture(cfg.id);
        }
      });

      hitZone.on('pointerover', () => {
        this.tweens.add({
          targets: ring,
          scale: 1.15,
          duration: 120,
          ease: 'Sine.easeOut',
        });
      });

      hitZone.on('pointerout', () => {
        this.tweens.add({
          targets: ring,
          scale: 1.0,
          duration: 120,
          ease: 'Sine.easeOut',
        });
      });

      this.nodes.set(cfg.id, {
        id: cfg.id,
        container,
        ring,
        core,
        pulseRing,
        labelBg,
        labelText,
        pipsText,
        railIcon,
        schoolIcon,
        indIcon,
      });
    }
  }

  private createTrainTokens(): void {
    RAIL_LINKS.forEach((_, idx) => {
      const sprite = this.add
        .image(0, 0, 'icon_rail')
        .setDisplaySize(24, 24)
        .setDepth(8)
        .setVisible(false);
      this.trains.push({
        linkIndex: idx,
        t: (idx * 0.23) % 1,
        dir: idx % 2 === 0 ? 1 : -1,
        speed: 0.16 + (idx % 3) * 0.03,
        sprite,
        steamTimer: 0,
      });
    });
  }

  private layout(width: number, height: number): void {
    if (!this.bgImage) return;
    const imgW = 2048;
    const imgH = 1024;

    const topSafe = 60;
    const bottomSafe = 46;
    const drawersOpenDesktop = width > 900;
    const leftSafe = drawersOpenDesktop ? 278 : 20;
    const rightSafe = drawersOpenDesktop ? 296 : 20;

    const availW = Math.max(260, width - leftSafe - rightSafe);
    const availH = Math.max(220, height - topSafe - bottomSafe);

    // Active archipelago span in normalized image coords: x in [0.13, 0.83], y in [0.20, 0.78]
    const spanX = 0.70;
    const spanY = 0.62;
    const scaleByW = availW / (imgW * spanX);
    const scaleByH = availH / (imgH * spanY);
    const useScale = Math.min(scaleByW, scaleByH);

    const dispW = imgW * useScale;
    const dispH = imgH * useScale;

    // Center the archipelago midpoint (nx=0.475, ny=0.49) inside the available central region
    const targetCx = leftSafe + availW * 0.5;
    const targetCy = topSafe + availH * 0.5;
    const imgCx = targetCx + (0.5 - 0.475) * dispW;
    const imgCy = targetCy + (0.5 - 0.49) * dispH;

    this.bgImage.setPosition(imgCx, imgCy).setDisplaySize(dispW, dispH);
    this.mapRect = {
      x: imgCx - dispW / 2,
      y: imgCy - dispH / 2,
      w: dispW,
      h: dispH,
    };

    const compactNodes = width <= 900 || availW < 620;
    for (const cfg of PREFECTURES) {
      const vis = this.nodes.get(cfg.id);
      if (!vis) continue;
      const pt = this.normToScreen(cfg.nx, cfg.ny);
      vis.container.setPosition(pt.x, pt.y);
      vis.container.setScale(compactNodes ? 0.86 : 1.0);
      const widthNeeded = Math.max(84, vis.labelText.width + 14);
      vis.labelBg.setSize(widthNeeded, 21);
    }

    this.drawBlueprintGrid(width, height);
    if (this.sim) {
      this.drawRailNetwork(this.sim.state);
    }
  }

  private normToScreen(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + nx * this.mapRect.w,
      y: this.mapRect.y + ny * this.mapRect.h,
    };
  }

  private drawBlueprintGrid(width: number, height: number): void {
    const g = this.gridGraphics;
    g.clear();
    g.lineStyle(1, 0xd4a843, 0.09);
    const step = 64;
    for (let x = step; x < width; x += step) {
      g.lineBetween(x, 0, x, height);
    }
    for (let y = step; y < height; y += step) {
      g.lineBetween(0, y, width, y);
    }
  }

  private syncFromState(state: GameState): void {
    for (const cfg of PREFECTURES) {
      const vis = this.nodes.get(cfg.id);
      const ps = state.prefectures[cfg.id];
      if (!vis || !ps) continue;

      const selected = state.selectedPrefecture === cfg.id && state.screen === 'playing';
      vis.pulseRing.setVisible(selected);
      vis.ring.setStrokeStyle(
        selected ? 3.5 : 2,
        selected ? 0xd4a843 : 0xf4ecd8,
        1
      );
      vis.core.setFillStyle(selected ? 0xd4a843 : 0xc83e37, 1);

      vis.railIcon.setVisible(ps.rail > 0);
      vis.schoolIcon.setVisible(ps.school > 0);
      vis.indIcon.setVisible(ps.industry > 0);

      vis.pipsText.setText(`R${ps.rail} S${ps.school} I${ps.industry}`);
    }

    this.drawRailNetwork(state);
  }

  private drawRailNetwork(state: GameState): void {
    const g = this.railGraphics;
    g.clear();

    for (const link of RAIL_LINKS) {
      const aCfg = PREFECTURE_MAP[link.from];
      const bCfg = PREFECTURE_MAP[link.to];
      const aPt = this.normToScreen(aCfg.nx, aCfg.ny);
      const bPt = this.normToScreen(bCfg.nx, bCfg.ny);

      const aState = state.prefectures[link.from];
      const bState = state.prefectures[link.to];
      const built = aState.rail >= 1 && bState.rail >= 1;
      const express = aState.rail >= 2 && bState.rail >= 2;

      if (!built) {
        // Dashed blueprint route preview
        this.drawDashedLine(g, aPt.x, aPt.y, bPt.x, bPt.y, 8, 8, 0xf4ecd8, 0.28, 1.5);
      } else {
        // Ink sleeper underlay
        g.lineStyle(express ? 7 : 5, 0x0e2238, 0.9);
        g.lineBetween(aPt.x, aPt.y, bPt.x, bPt.y);
        // Vermilion or gold rail line
        g.lineStyle(express ? 3.5 : 2.5, express ? 0xd4a843 : 0xc83e37, 1);
        g.lineBetween(aPt.x, aPt.y, bPt.x, bPt.y);
      }
    }
  }

  private drawDashedLine(
    g: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dashLen: number,
    gapLen: number,
    color: number,
    alpha: number,
    width: number
  ): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 1) return;
    const ux = dx / dist;
    const uy = dy / dist;
    g.lineStyle(width, color, alpha);
    let pos = 0;
    while (pos < dist) {
      const end = Math.min(dist, pos + dashLen);
      g.lineBetween(x1 + ux * pos, y1 + uy * pos, x1 + ux * end, y1 + uy * end);
      pos += dashLen + gapLen;
    }
  }

  private spawnFloatingEffect(ev: MapEffectEvent): void {
    const cfg = PREFECTURE_MAP[ev.prefectureId];
    if (!cfg) return;
    const pt = this.normToScreen(cfg.nx, cfg.ny);
    const txt = this.add
      .text(pt.x, pt.y - 24, ev.text, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#F4ECD8',
        backgroundColor: ev.color,
        padding: { x: 6, y: 3 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(30);

    this.tweens.add({
      targets: txt,
      y: pt.y - 74,
      alpha: 0,
      duration: 1400,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  public stepVisuals(dtSec: number): void {
    this.elapsedSec += dtSec;
    if (!this.sim) return;

    const state = this.sim.state;

    // Pulse selected prefecture ring
    const sel = this.nodes.get(state.selectedPrefecture);
    if (sel && sel.pulseRing.visible) {
      const s = 1 + Math.sin(this.elapsedSec * 4.2) * 0.14;
      sel.pulseRing.setScale(s);
    }

    // Animate miniature steam trains & golden telegraph pulses on active rail lines
    const tg = this.telegraphGraphics;
    tg.clear();

    for (const token of this.trains) {
      const link = RAIL_LINKS[token.linkIndex];
      const aState = state.prefectures[link.from];
      const bState = state.prefectures[link.to];
      const built = aState.rail >= 1 && bState.rail >= 1;

      if (!built) {
        token.sprite.setVisible(false);
        continue;
      }

      token.sprite.setVisible(true);
      token.t += token.speed * dtSec * token.dir;
      if (token.t >= 1) {
        token.t = 1;
        token.dir = -1;
      } else if (token.t <= 0) {
        token.t = 0;
        token.dir = 1;
      }

      const aCfg = PREFECTURE_MAP[link.from];
      const bCfg = PREFECTURE_MAP[link.to];
      const aPt = this.normToScreen(aCfg.nx, aCfg.ny);
      const bPt = this.normToScreen(bCfg.nx, bCfg.ny);

      const tx = Phaser.Math.Linear(aPt.x, bPt.x, token.t);
      const ty = Phaser.Math.Linear(aPt.y, bPt.y, token.t);
      token.sprite.setPosition(tx, ty - 6);
      token.sprite.setFlipX(token.dir < 0);

      // Telegraph pulse dot moving briskly along the wire
      const pulseT = (this.elapsedSec * 0.65 + token.linkIndex * 0.31) % 1;
      const px = Phaser.Math.Linear(aPt.x, bPt.x, pulseT);
      const py = Phaser.Math.Linear(aPt.y, bPt.y, pulseT);
      tg.fillStyle(0xf2d388, 0.95);
      tg.fillCircle(px, py, 3.5);
    }
  }

  update(_time: number, delta: number): void {
    this.stepVisuals(Math.min(delta / 1000, 0.1));
  }
}
