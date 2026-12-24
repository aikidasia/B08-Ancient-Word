import Phaser from 'phaser';
import type { BasinId, GameState } from '../types';
import { BASIN_IDS, type NileSimulation } from '../simulation';

interface BasinVisual {
  id: BasinId;
  // Normalized map coords (0..1 of the background image)
  rectLeft: { x: number; y: number; w: number; h: number };
  rectRight: { x: number; y: number; w: number; h: number };
  sluicePos: { x: number; y: number };
  labelPos: { x: number; y: number };
}

const BASIN_LAYOUT: Record<BasinId, BasinVisual> = {
  north: {
    id: 'north',
    rectLeft: { x: 0.255, y: 0.145, w: 0.175, h: 0.175 },
    rectRight: { x: 0.565, y: 0.15, w: 0.17, h: 0.165 },
    sluicePos: { x: 0.435, y: 0.23 },
    labelPos: { x: 0.34, y: 0.22 },
  },
  central: {
    id: 'central',
    rectLeft: { x: 0.205, y: 0.355, w: 0.205, h: 0.24 },
    rectRight: { x: 0.575, y: 0.355, w: 0.21, h: 0.24 },
    sluicePos: { x: 0.415, y: 0.47 },
    labelPos: { x: 0.31, y: 0.46 },
  },
  south: {
    id: 'south',
    rectLeft: { x: 0.245, y: 0.655, w: 0.185, h: 0.215 },
    rectRight: { x: 0.58, y: 0.66, w: 0.2, h: 0.21 },
    sluicePos: { x: 0.44, y: 0.76 },
    labelPos: { x: 0.34, y: 0.75 },
  },
};

const SPILLWAY_POS = { x: 0.225, y: 0.54 };
const GRANARY_POS = { x: 0.705, y: 0.27 };

interface FeluccaActor {
  sprite: Phaser.GameObjects.Image;
  progress: number;
  speed: number;
  dir: 1 | -1;
  laneOffset: number;
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: number;
  size: number;
}

export class NileValleyScene extends Phaser.Scene {
  private sim!: NileSimulation;
  private bg!: Phaser.GameObjects.Image;
  private waterOverlay!: Phaser.GameObjects.Graphics;
  private basinOverlay!: Phaser.GameObjects.Graphics;
  private fxOverlay!: Phaser.GameObjects.Graphics;
  private granarySprite!: Phaser.GameObjects.Image;
  private feluccas: FeluccaActor[] = [];
  private basinLabels: Partial<Record<BasinId, Phaser.GameObjects.Text>> = {};
  private sluiceMarkers: Partial<Record<BasinId, Phaser.GameObjects.Container>> = {};
  private spillwayMarker!: Phaser.GameObjects.Container;
  private particles: FloatingParticle[] = [];
  private animTime = 0;
  private locustTimer = 0;

  // Map transform metrics
  private mapX = 0;
  private mapY = 0;
  private mapW = 1280;
  private mapH = 720;

  private onSimChange?: (state: GameState) => void;
  private onSimPulse?: (kind: string) => void;
  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'NileValleyScene' });
  }

  public bindSimulation(sim: NileSimulation): void {
    this.sim = sim;
  }

  preload(): void {
    this.load.image('nile_valley', 'assets/backgrounds/nile_valley.png');
    this.load.image('granary', 'assets/sprites/granary.png');
    this.load.image('felucca', 'assets/sprites/felucca.png');
  }

  create(): void {
    this.animTime = 0;
    this.particles = [];
    this.feluccas = [];
    this.basinLabels = {};
    this.sluiceMarkers = {};

    this.bg = this.add.image(0, 0, 'nile_valley').setOrigin(0.5, 0.5).setDepth(0);

    // Dynamic graphics layers
    this.waterOverlay = this.add.graphics().setDepth(2);
    this.basinOverlay = this.add.graphics().setDepth(3);
    this.fxOverlay = this.add.graphics().setDepth(8);

    // Royal Granary landmark on the east high bank
    this.granarySprite = this.add.image(0, 0, 'granary').setOrigin(0.5, 0.5).setDepth(5);

    // Sailing Nile Feluccas
    for (let i = 0; i < 3; i++) {
      const sp = this.add.image(0, 0, 'felucca').setOrigin(0.5, 0.5).setDepth(6);
      const dir: 1 | -1 = i % 2 === 0 ? -1 : 1;
      sp.setRotation(dir === -1 ? 0 : Math.PI);
      this.feluccas.push({
        sprite: sp,
        progress: (i * 0.34 + 0.15) % 1,
        speed: 0.022 + i * 0.006,
        dir,
        laneOffset: (i - 1) * 0.022,
      });
    }

    // Create clickable Basin Labels & Sluice Gate buttons right on the map
    for (const id of BASIN_IDS) {
      const label = this.add
        .text(0, 0, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#fdf5df',
          backgroundColor: 'rgba(35, 22, 12, 0.78)',
          padding: { x: 7, y: 3 },
          align: 'center',
        })
        .setOrigin(0.5, 0.5)
        .setDepth(10)
        .setInteractive({ useHandCursor: true });

      label.on('pointerdown', () => {
        if (!this.sim || this.sim.state.screen !== 'playing') return;
        if (this.sim.state.season === 'akhet') {
          this.sim.toggleSluice(id);
          this.spawnSplash(BASIN_LAYOUT[id].sluicePos.x, BASIN_LAYOUT[id].sluicePos.y, 0x43e5ec, 14);
        } else if (this.sim.state.season === 'peret') {
          if (this.sim.getIdleWorkers() > 0) {
            this.sim.adjustBasinFarmers(id, 1);
          } else {
            this.sim.adjustBasinFarmers(id, -1);
          }
        }
      });
      this.basinLabels[id] = label;

      // Sluice Gate marker on the riverbank
      const marker = this.createGateMarker(() => {
        if (!this.sim || this.sim.state.screen !== 'playing') return;
        if (this.sim.state.season === 'akhet') {
          this.sim.toggleSluice(id);
          this.spawnSplash(BASIN_LAYOUT[id].sluicePos.x, BASIN_LAYOUT[id].sluicePos.y, 0x43e5ec, 16);
        }
      });
      this.sluiceMarkers[id] = marker;
    }

    // Emergency Spillway marker on the west outflow canal
    this.spillwayMarker = this.createGateMarker(() => {
      if (!this.sim || this.sim.state.screen !== 'playing') return;
      if (this.sim.state.season === 'akhet') {
        this.sim.toggleSpillway();
        this.spawnSplash(SPILLWAY_POS.x, SPILLWAY_POS.y, 0xf27d42, 18);
      }
    });

    // Subscribe to simulation updates
    if (this.sim) {
      this.onSimChange = () => this.refreshSceneFromState();
      this.onSimPulse = (kind) => this.handlePulse(kind);
      this.sim.on('change', this.onSimChange);
      this.sim.on('visualPulse', this.onSimPulse);
    }

    // Responsive layout
    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);
    this.layoutScene(this.scale.width, this.scale.height);
    this.refreshSceneFromState();

    this.events.once('shutdown', () => {
      if (this.sim && this.onSimChange) this.sim.off('change', this.onSimChange);
      if (this.sim && this.onSimPulse) this.sim.off('visualPulse', this.onSimPulse);
      if (this.onResizeBound) this.scale.off('resize', this.onResizeBound);
    });
  }

  private createGateMarker(onClick: () => void): Phaser.GameObjects.Container {
    const container = this.add.container(0, 0).setDepth(11);
    const circle = this.add.circle(0, 0, 14, 0x1ba4ad, 0.95).setStrokeStyle(2.5, 0x2b1d12);
    const icon = this.add
      .text(0, 0, '≋', {
        fontFamily: 'Spectral, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5, 0.5);
    container.add([circle, icon]);
    container.setData('circle', circle);
    container.setData('icon', icon);
    circle.setInteractive({ useHandCursor: true });
    circle.on('pointerdown', onClick);
    return container;
  }

  private mapToWorld(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapX + (nx - 0.5) * this.mapW,
      y: this.mapY + (ny - 0.5) * this.mapH,
    };
  }

  private layoutScene(width: number, height: number): void {
    if (!this.bg) return;
    const texW = 2048;
    const texH = 1024;
    const scale = Math.max(width / texW, height / texH);
    this.mapW = texW * scale;
    this.mapH = texH * scale;
    this.mapX = width * 0.5;
    this.mapY = height * 0.52;

    this.bg.setPosition(this.mapX, this.mapY).setDisplaySize(this.mapW, this.mapH);

    // Position Granary landmark
    const gPos = this.mapToWorld(GRANARY_POS.x, GRANARY_POS.y);
    const granarySize = Math.max(54, Math.min(96, this.mapW * 0.065));
    this.granarySprite.setPosition(gPos.x, gPos.y).setDisplaySize(granarySize, granarySize);

    // Scale Feluccas
    const boatSize = Math.max(26, Math.min(46, this.mapW * 0.032));
    for (const f of this.feluccas) {
      f.sprite.setDisplaySize(boatSize, boatSize);
    }

    // Position Basin labels & Sluice markers
    for (const id of BASIN_IDS) {
      const cfg = BASIN_LAYOUT[id];
      const lPos = this.mapToWorld(cfg.labelPos.x, cfg.labelPos.y);
      this.basinLabels[id]?.setPosition(lPos.x, lPos.y);

      const sPos = this.mapToWorld(cfg.sluicePos.x, cfg.sluicePos.y);
      this.sluiceMarkers[id]?.setPosition(sPos.x, sPos.y);
    }

    const spPos = this.mapToWorld(SPILLWAY_POS.x, SPILLWAY_POS.y);
    this.spillwayMarker.setPosition(spPos.x, spPos.y);
  }

  private handlePulse(kind: string): void {
    if (kind === 'harvest') {
      for (const id of BASIN_IDS) {
        const c = BASIN_LAYOUT[id].labelPos;
        this.spawnSplash(c.x, c.y, 0xf2c84b, 14);
      }
    } else if (kind === 'locusts') {
      this.locustTimer = 5.0;
    } else if (kind === 'caravan') {
      this.spawnSplash(0.84, 0.48, 0xe8b64c, 16);
    }
  }

  private spawnSplash(nx: number, ny: number, color: number, count: number): void {
    const p = this.mapToWorld(nx, ny);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 28 + Math.random() * 65;
      this.particles.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35,
        color,
        size: 3 + Math.random() * 3.5,
      });
    }
  }

  private refreshSceneFromState(): void {
    if (!this.sim || !this.spillwayMarker) return;
    const s = this.sim.state;
    const inPlay = s.screen === 'playing';
    const previewAkhet = this.sim.computeAkhetPreview();
    const previewPeret = this.sim.computePeretPreview();

    for (const id of BASIN_IDS) {
      const b = s.basins[id];
      const label = this.basinLabels[id];
      const marker = this.sluiceMarkers[id];
      if (!label || !marker) continue;

      label.setVisible(inPlay);
      marker.setVisible(inPlay && s.season === 'akhet');

      if (s.season === 'akhet') {
        const silt = previewAkhet.basinProjectedSilt[id];
        label.setText(`${b.name}\n${b.sluiceOpen ? `OPEN • Silt ${silt}%` : 'CLOSED'}`);
        const circle = marker.getData('circle') as Phaser.GameObjects.Arc;
        const icon = marker.getData('icon') as Phaser.GameObjects.Text;
        circle.setFillStyle(b.sluiceOpen ? 0x1ba4ad : 0x8a7554, 0.96);
        icon.setText(b.sluiceOpen ? '≋' : '✕');
      } else if (s.season === 'peret') {
        const yld = previewPeret.basinProjectedYield[id];
        label.setText(`${b.name}\nSilt ${b.silt}% • ${b.farmers}👷 (+${yld})`);
      } else {
        label.setText(`${b.name}\nHarvested +${b.lastHarvest} 🌾`);
      }
    }

    // Spillway marker
    this.spillwayMarker.setVisible(inPlay && s.season === 'akhet');
    const spCircle = this.spillwayMarker.getData('circle') as Phaser.GameObjects.Arc;
    const spIcon = this.spillwayMarker.getData('icon') as Phaser.GameObjects.Text;
    if (s.spillwayOpen) {
      spCircle.setFillStyle(0xd85a32, 0.96);
      spIcon.setText('⇇');
    } else if (s.cubits > 19) {
      spCircle.setFillStyle(0xc93b2b, 0.96);
      spIcon.setText('!');
    } else {
      spCircle.setFillStyle(0x7c6749, 0.9);
      spIcon.setText('⇇');
    }
  }

  public stepVisuals(dtSec: number): void {
    this.animTime += dtSec;
    if (this.locustTimer > 0) {
      this.locustTimer = Math.max(0, this.locustTimer - dtSec);
    }

    // Move felucca sailboats gently along the winding Nile center
    for (const f of this.feluccas) {
      f.progress += f.speed * dtSec * f.dir;
      if (f.progress < 0.04) f.progress = 0.96;
      if (f.progress > 0.96) f.progress = 0.04;
      const riverCenterX = 0.495 + Math.sin(f.progress * Math.PI * 2.2) * 0.025 + f.laneOffset;
      const pos = this.mapToWorld(riverCenterX, f.progress);
      f.sprite.setPosition(pos.x, pos.y);
    }

    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life += dtSec;
      if (pt.life >= pt.maxLife) {
        this.particles.splice(i, 1);
      } else {
        pt.x += pt.vx * dtSec;
        pt.y += pt.vy * dtSec;
        pt.vx *= 0.95;
        pt.vy *= 0.95;
      }
    }

    this.drawDynamicOverlays();
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepVisuals(dt);
  }

  private drawDynamicOverlays(): void {
    if (!this.waterOverlay || !this.basinOverlay || !this.fxOverlay || !this.sim) return;
    const s = this.sim.state;

    this.waterOverlay.clear();
    this.basinOverlay.clear();
    this.fxOverlay.clear();

    // 1. Animated Nile River shimmer & flood surge bands
    const floodNorm = Phaser.Math.Clamp((s.cubits - 10) / 12, 0, 1);
    const surgeAlpha = s.season === 'akhet' ? 0.22 + floodNorm * 0.26 : 0.12;
    const riverColor = s.season === 'akhet' && s.cubits > 19 ? 0x1689a3 : 0x26c6d0;

    for (let i = 0; i < 14; i++) {
      const t = ((i / 14) + this.animTime * (s.season === 'akhet' ? 0.08 : 0.04)) % 1;
      const cx = 0.495 + Math.sin(t * Math.PI * 2.2) * 0.025;
      const pos = this.mapToWorld(cx, t);
      const waveW = this.mapW * (0.045 + floodNorm * 0.028);
      this.waterOverlay.fillStyle(riverColor, surgeAlpha);
      this.waterOverlay.fillEllipse(pos.x, pos.y, waveW, 12);
      this.waterOverlay.fillStyle(0xd8ffff, surgeAlpha * 0.65);
      this.waterOverlay.fillEllipse(pos.x + Math.sin(this.animTime * 2 + i) * 8, pos.y, waveW * 0.5, 4);
    }

    // Emergency spillway active water rush visual
    if (s.season === 'akhet' && s.spillwayOpen) {
      const p1 = this.mapToWorld(0.24, 0.53);
      const p2 = this.mapToWorld(0.02, 0.515);
      this.waterOverlay.lineStyle(10, 0x2fd0d8, 0.78);
      this.waterOverlay.lineBetween(p1.x, p1.y, p2.x, p2.y);
      this.waterOverlay.lineStyle(3, 0xe8ffff, 0.85);
      const offset = (this.animTime * 45) % 24;
      this.waterOverlay.lineBetween(p1.x - offset, p1.y, p2.x, p2.y);
    }

    // 2. Seasonal Basin overlays (Akhet turquoise water, Peret dark Kemet silt + green sprouts, Shemu golden wheat)
    const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 3.2);
    for (const id of BASIN_IDS) {
      const b = s.basins[id];
      const cfg = BASIN_LAYOUT[id];
      const rects = [cfg.rectLeft, cfg.rectRight];

      for (const r of rects) {
        const tl = this.mapToWorld(r.x, r.y);
        const w = r.w * this.mapW;
        const h = r.h * this.mapH;

        if (s.season === 'akhet') {
          if (b.sluiceOpen) {
            const isDeluge = s.cubits > 19 && !s.spillwayOpen;
            const col = isDeluge ? 0x167894 : 0x1ec2cc;
            const alpha = isDeluge ? 0.52 + pulse * 0.14 : 0.36 + (b.waterLevel / 100) * 0.2;
            this.basinOverlay.fillStyle(col, alpha);
            this.basinOverlay.fillRoundedRect(tl.x, tl.y, w, h, 8);
            this.basinOverlay.lineStyle(2, isDeluge ? 0xff7755 : 0xbcfaff, 0.75);
            this.basinOverlay.strokeRoundedRect(tl.x, tl.y, w, h, 8);
          } else {
            // Dry ochre parched overlay when sluice is closed
            this.basinOverlay.fillStyle(0xc8a464, 0.34);
            this.basinOverlay.fillRoundedRect(tl.x, tl.y, w, h, 8);
          }
        } else if (s.season === 'peret') {
          // Fertile dark black silt (Kemet) base + emerald sprouts for farmers
          const siltAlpha = Phaser.Math.Clamp((b.silt / 100) * 0.42, 0.06, 0.42);
          this.basinOverlay.fillStyle(0x2a2016, siltAlpha);
          this.basinOverlay.fillRoundedRect(tl.x, tl.y, w, h, 8);

          if (b.farmers > 0) {
            const greenAlpha = Phaser.Math.Clamp(0.18 + b.farmers * 0.1, 0.18, 0.52);
            this.basinOverlay.fillStyle(0x2fa354, greenAlpha);
            this.basinOverlay.fillRoundedRect(tl.x + 4, tl.y + 4, w - 8, h - 8, 6);
          }
        } else {
          // Shemu golden wheat harvest shimmer
          if (b.lastHarvest > 0) {
            this.basinOverlay.fillStyle(0xe8b63a, 0.44 + pulse * 0.1);
            this.basinOverlay.fillRoundedRect(tl.x, tl.y, w, h, 8);
            this.basinOverlay.lineStyle(2, 0xfff0a8, 0.7);
            this.basinOverlay.strokeRoundedRect(tl.x, tl.y, w, h, 8);
          }
        }
      }
    }

    // 3. Particles & Locust Swarm cloud
    for (const pt of this.particles) {
      const a = 1 - pt.life / pt.maxLife;
      this.fxOverlay.fillStyle(pt.color, a);
      this.fxOverlay.fillCircle(pt.x, pt.y, pt.size * a);
    }

    if (this.locustTimer > 0 || s.activeEvent?.kind === 'locusts') {
      this.fxOverlay.fillStyle(0x3a2a16, 0.72);
      for (let i = 0; i < 36; i++) {
        const lx = this.mapX + Math.sin(this.animTime * 2.4 + i * 1.7) * this.mapW * 0.24;
        const ly = this.mapY + Math.cos(this.animTime * 3.1 + i * 2.3) * this.mapH * 0.26;
        this.fxOverlay.fillEllipse(lx, ly, 6, 3);
      }
    }
  }
}
