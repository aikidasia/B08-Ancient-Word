import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { MOBILIZATION_LABELS, POWER_ORDER } from '../data/scenario';
import type { GameState, PowerId, PowerState, TreatyEdge } from '../types';

interface PowerNodeVisual {
  id: PowerId;
  container: Phaser.GameObjects.Container;
  dialSprite: Phaser.GameObjects.Image;
  needle: Phaser.GameObjects.Container;
  halo: Phaser.GameObjects.Arc;
  statusRing: Phaser.GameObjects.Arc;
  waxSeal: Phaser.GameObjects.Image;
  treatyCrest: Phaser.GameObjects.Image;
  namePlateBg: Phaser.GameObjects.Rectangle;
  nameText: Phaser.GameObjects.Text;
  levelText: Phaser.GameObjects.Text;
  warnBadge: Phaser.GameObjects.Text;
  currentAngle: number;
  targetAngle: number;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

const LEVEL_ANGLES_DEG: Record<0 | 1 | 2 | 3, number> = {
  0: -58,
  1: -20,
  2: 20,
  3: 58,
};

const LEVEL_COLORS: Record<0 | 1 | 2 | 3, number> = {
  0: 0x6f9e73,
  1: 0xdca13a,
  2: 0xd96426,
  3: 0xc92c2c,
};

export class MapScene extends Phaser.Scene {
  private bus!: EventEmitter;
  private getState!: () => GameState;

  private bgImage!: Phaser.GameObjects.Image;
  private vignetteOverlay!: Phaser.GameObjects.Graphics;
  private wireGraphics!: Phaser.GameObjects.Graphics;
  private sparkGraphics!: Phaser.GameObjects.Graphics;
  private moteGraphics!: Phaser.GameObjects.Graphics;
  private nodes = {} as Record<PowerId, PowerNodeVisual>;
  private motes: DustMote[] = [];

  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private elapsed = 0;
  private ready = false;
  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  init(data: { bus: EventEmitter; getState: () => GameState }): void {
    this.bus = data.bus;
    this.getState = data.getState;
    this.ready = false;
  }

  preload(): void {
    this.load.image('europe_table', 'assets/backgrounds/europe_table.png');
    this.load.image('brass_dial', 'assets/sprites/brass_dial.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
    this.load.image('treaty_crest', 'assets/sprites/treaty_crest.png');
  }

  create(): void {
    this.bgImage = this.add.image(0, 0, 'europe_table').setOrigin(0.5, 0.5);
    this.vignetteOverlay = this.add.graphics().setDepth(2);
    this.wireGraphics = this.add.graphics().setDepth(5);
    this.sparkGraphics = this.add.graphics().setDepth(6);
    this.moteGraphics = this.add.graphics().setDepth(30);

    // Warm tungsten desk lamp dust motes
    this.motes = [];
    for (let i = 0; i < 24; i++) {
      this.motes.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.006,
        vy: -0.002 - Math.random() * 0.004,
        r: 1 + Math.random() * 1.6,
        alpha: 0.12 + Math.random() * 0.2,
      });
    }

    const state = this.getState();
    this.nodes = {} as Record<PowerId, PowerNodeVisual>;

    for (const id of POWER_ORDER) {
      const p = state.powers[id];
      this.nodes[id] = this.createPowerNode(p);
    }

    this.layoutScene();
    this.syncFromState(state, false);

    this.resizeHandler = () => this.layoutScene();
    this.scale.on('resize', this.resizeHandler);

    const onStateChanged = (payload?: { shake?: boolean }) => {
      this.syncFromState(this.getState(), true);
      if (payload?.shake) {
        this.cameras.main.shake(220, 0.0045);
      }
    };

    this.bus.on('state:changed', onStateChanged);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      this.bus.off('state:changed', onStateChanged);
    });

    this.ready = true;
    this.bus.emit('scene:ready');
  }

  private createPowerNode(p: PowerState): PowerNodeVisual {
    const container = this.add.container(0, 0).setDepth(12);

    const halo = this.add
      .circle(0, 0, 50, 0xf2c96d, 0.16)
      .setStrokeStyle(3, 0xf5d27a, 0.92);

    const statusRing = this.add
      .circle(0, 0, 41, 0x000000, 0)
      .setStrokeStyle(4, LEVEL_COLORS[p.level], 0.92);

    const dialSprite = this.add
      .image(0, 0, 'brass_dial')
      .setDisplaySize(76, 76);

    // Brass-and-crimson indicator needle pivoted at center
    const needle = this.add.container(0, 0);
    const needleStem = this.add.rectangle(0, -13, 3.2, 26, 0x9c1f1f).setOrigin(0.5, 1);
    const needleTip = this.add.triangle(0, -29, 0, -5, -4, 4, 4, 4, 0xd83232);
    const needleCap = this.add.circle(0, 0, 5, 0xc79a44).setStrokeStyle(1.5, 0x452d12);
    needle.add([needleStem, needleTip, needleCap]);

    const initialAngle = LEVEL_ANGLES_DEG[p.level];
    needle.setAngle(initialAngle);

    // Cooling-off wax seal badge (top-right of dial)
    const waxSeal = this.add
      .image(30, -28, 'wax_seal')
      .setDisplaySize(32, 32)
      .setVisible(false);

    // Permanent deterrence treaty medallion (top-left of dial)
    const treatyCrest = this.add
      .image(-30, -28, 'treaty_crest')
      .setDisplaySize(34, 34)
      .setVisible(false);

    // Diegetic dark-brass nameplate below dial
    const namePlateBg = this.add
      .rectangle(0, 48, 126, 34, 0x1a140f, 0.92)
      .setStrokeStyle(1.5, 0xb88b4a, 0.85);

    const nameText = this.add
      .text(0, 40, p.name.toUpperCase(), {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#f3e5c8',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    const levelText = this.add
      .text(0, 55, MOBILIZATION_LABELS[p.level], {
        fontFamily: '"SpaceMono", monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#d9c59e',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    const warnBadge = this.add
      .text(0, -48, 'CHAIN NEXT', {
        fontFamily: '"SpaceMono", monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#fff4d4',
        backgroundColor: '#a8261e',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5, 0.5)
      .setVisible(false);

    container.add([
      halo,
      statusRing,
      dialSprite,
      needle,
      waxSeal,
      treatyCrest,
      namePlateBg,
      nameText,
      levelText,
      warnBadge,
    ]);

    // Generous circular hit area for both mouse and touch
    dialSprite.setInteractive({ useHandCursor: true });
    namePlateBg.setInteractive({ useHandCursor: true });

    const onSelect = () => {
      this.bus.emit('power:select', p.id);
    };
    dialSprite.on('pointerdown', onSelect);
    namePlateBg.on('pointerdown', onSelect);

    return {
      id: p.id,
      container,
      dialSprite,
      needle,
      halo,
      statusRing,
      waxSeal,
      treatyCrest,
      namePlateBg,
      nameText,
      levelText,
      warnBadge,
      currentAngle: initialAngle,
      targetAngle: initialAngle,
    };
  }

  private layoutScene(): void {
    const w = this.scale.width || 1280;
    const h = this.scale.height || 720;

    // Cover-fit europe_table.png (2048x1024, 2:1) while keeping Europe centered
    const texAspect = 2.0;
    const viewAspect = w / Math.max(1, h);

    let drawW: number;
    let drawH: number;
    if (viewAspect > texAspect) {
      drawW = w;
      drawH = w / texAspect;
    } else {
      drawH = h;
      drawW = h * texAspect;
    }

    // Shift map upward slightly so all 6 powers (including Serbia) sit above the bottom dispatch/action bar
    const isShort = h < 480;
    const centerX = w * 0.48;
    const centerY = isShort ? h * 0.37 : h * 0.41;

    this.bgImage.setPosition(centerX, centerY).setDisplaySize(drawW, drawH);

    this.mapRect = {
      x: centerX - drawW * 0.5,
      y: centerY - drawH * 0.5,
      w: drawW,
      h: drawH,
    };

    // Subtle warm lamp vignette around viewport edges
    this.vignetteOverlay.clear();
    this.vignetteOverlay.fillStyle(0x110b06, 0.24);
    this.vignetteOverlay.fillRect(0, 0, w, 58);
    this.vignetteOverlay.fillStyle(0x110b06, 0.22);
    this.vignetteOverlay.fillRect(0, h - 108, w, 108);

    // Responsive node scale
    const nodeScale = Phaser.Math.Clamp(Math.min(w / 1280, h / 720), 0.54, 0.96);
    const state = this.getState();

    for (const id of POWER_ORDER) {
      const node = this.nodes[id];
      if (!node) continue;
      const pos = this.getPowerScreenPos(state.powers[id]);
      node.container.setPosition(pos.x, pos.y).setScale(nodeScale);
    }
  }

  private getPowerScreenPos(p: PowerState): { x: number; y: number } {
    return {
      x: this.mapRect.x + p.nx * this.mapRect.w,
      y: this.mapRect.y + p.ny * this.mapRect.h,
    };
  }

  private syncFromState(state: GameState, animate: boolean): void {
    for (const id of POWER_ORDER) {
      const p = state.powers[id];
      const node = this.nodes[id];
      if (!node) continue;

      const isSelected = state.selectedPower === id;
      node.halo.setVisible(isSelected);
      node.statusRing.setStrokeStyle(4, LEVEL_COLORS[p.level], 0.95);
      node.targetAngle = LEVEL_ANGLES_DEG[p.level];

      if (!animate) {
        node.currentAngle = node.targetAngle;
        node.needle.setAngle(node.currentAngle);
      }

      node.waxSeal.setVisible(p.coolingOffTurns > 0);
      node.treatyCrest.setVisible(p.deterrenceSigned);

      const levelColorHex =
        p.level === 0
          ? '#9ed49e'
          : p.level === 1
          ? '#f2c36b'
          : p.level === 2
          ? '#ff934f'
          : '#ff6b6b';

      const extraTag = p.deterrenceSigned
        ? ' • TREATY'
        : p.coolingOffTurns > 0
        ? ` • SEAL ${p.coolingOffTurns}D`
        : p.level === 2
        ? ' • RAIL!'
        : '';

      node.levelText
        .setText(`${MOBILIZATION_LABELS[p.level]}${extraTag}`)
        .setColor(levelColorHex);

      node.warnBadge.setVisible(p.primedNextTurn && state.summitFreezeTurns === 0);
      node.namePlateBg.setStrokeStyle(
        isSelected ? 2.5 : 1.5,
        isSelected ? 0xf5d27a : 0xb88b4a,
        isSelected ? 1 : 0.8
      );
    }
  }

  update(_time: number, delta: number): void {
    if (!this.ready) return;
    const dt = Math.min(delta / 1000, 0.05);
    this.elapsed += dt;

    const state = this.getState();

    // Smooth needle spring + selected halo pulse
    for (const id of POWER_ORDER) {
      const node = this.nodes[id];
      if (!node) continue;
      const diff = node.targetAngle - node.currentAngle;
      if (Math.abs(diff) > 0.1) {
        node.currentAngle += diff * Math.min(1, dt * 11);
        node.needle.setAngle(node.currentAngle);
      }
      if (node.halo.visible) {
        const pulse = 1 + Math.sin(this.elapsed * 4.5) * 0.055;
        node.halo.setScale(pulse);
      }
      if (node.warnBadge.visible) {
        node.warnBadge.setAlpha(0.72 + Math.sin(this.elapsed * 7) * 0.28);
      }
    }

    this.drawBrassWires(state);
    this.drawDustMotes(dt);
  }

  private drawBrassWires(state: GameState): void {
    this.wireGraphics.clear();
    this.sparkGraphics.clear();

    const frozen = state.summitFreezeTurns > 0;

    for (const edge of state.treaties) {
      const a = state.powers[edge.from];
      const b = state.powers[edge.to];
      const pa = this.getPowerScreenPos(a);
      const pb = this.getPowerScreenPos(b);

      const bothPeacefulTreaty = a.deterrenceSigned || b.deterrenceSigned;

      // Determine wire color and thickness
      let color = 0xc89a45; // Burnished brass
      let alpha = 0.78;
      let width = 3.2;

      if (bothPeacefulTreaty) {
        color = 0x6ea88b;
        alpha = 0.45;
        width = 2.2;
      } else if (frozen) {
        color = 0x7cb8cc;
        alpha = 0.72;
        width = 3;
      } else if (edge.firedLastTurn) {
        color = 0xff3b2f;
        alpha = 0.98;
        width = 4.6;
      } else if (edge.primed) {
        color = 0xff8433;
        alpha = 0.95;
        width = 4.2;
      } else if (edge.kind === 'flashpoint') {
        color = 0xb84234;
        alpha = 0.82;
        width = 3.4;
      } else if (edge.kind === 'secret' && !edge.revealed) {
        color = 0x9c8357;
        alpha = 0.48;
        width = 2.2;
      }

      // Draw subtle dark wire shadow underneath for 3D brass depth
      this.wireGraphics.lineStyle(width + 2.4, 0x160f0a, 0.45);
      this.drawEdgePath(this.wireGraphics, pa, pb, edge.kind === 'secret' && !edge.revealed);

      // Draw main brass wire
      this.wireGraphics.lineStyle(width, color, alpha);
      this.drawEdgePath(this.wireGraphics, pa, pb, edge.kind === 'secret' && !edge.revealed);

      // Draw animated telegraph sparks traveling along primed or active wires
      if ((edge.primed || edge.firedLastTurn) && !frozen && !bothPeacefulTreaty) {
        const sparkCount = 3;
        const forward = a.level >= b.level;
        for (let i = 0; i < sparkCount; i++) {
          let t = (this.elapsed * 0.75 + i / sparkCount) % 1;
          if (!forward) t = 1 - t;
          const sx = Phaser.Math.Linear(pa.x, pb.x, t);
          const sy = Phaser.Math.Linear(pa.y, pb.y, t);
          this.sparkGraphics.fillStyle(0xffe7a3, 0.95);
          this.sparkGraphics.fillCircle(sx, sy, 4.4);
          this.sparkGraphics.fillStyle(edge.firedLastTurn ? 0xff3829 : 0xff8c2b, 0.45);
          this.sparkGraphics.fillCircle(sx, sy, 9.5);
        }
      } else if (edge.revealed && !bothPeacefulTreaty) {
        // Gentle idle brass telegraph pulse
        const t = (this.elapsed * 0.22 + (edge.id.length % 5) * 0.2) % 1;
        const sx = Phaser.Math.Linear(pa.x, pb.x, t);
        const sy = Phaser.Math.Linear(pa.y, pb.y, t);
        this.sparkGraphics.fillStyle(frozen ? 0xa9e4f5 : 0xf2d07e, 0.5);
        this.sparkGraphics.fillCircle(sx, sy, 2.6);
      }
    }
  }

  private drawEdgePath(
    g: Phaser.GameObjects.Graphics,
    a: { x: number; y: number },
    b: { x: number; y: number },
    dashed: boolean
  ): void {
    if (!dashed) {
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.strokePath();
      return;
    }

    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    const dashLen = 10;
    const gapLen = 8;
    const steps = Math.floor(dist / (dashLen + gapLen));

    for (let i = 0; i <= steps; i++) {
      const t0 = (i * (dashLen + gapLen)) / Math.max(1, dist);
      const t1 = Math.min(1, (i * (dashLen + gapLen) + dashLen) / Math.max(1, dist));
      if (t0 >= 1) break;
      g.beginPath();
      g.moveTo(a.x + dx * t0, a.y + dy * t0);
      g.lineTo(a.x + dx * t1, a.y + dy * t1);
      g.strokePath();
    }
  }

  private drawDustMotes(dt: number): void {
    const w = this.scale.width || 1280;
    const h = this.scale.height || 720;
    this.moteGraphics.clear();

    for (const m of this.motes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < -0.02) {
        m.y = 1.02;
        m.x = Math.random();
      }
      if (m.x < -0.02) m.x = 1.02;
      if (m.x > 1.02) m.x = -0.02;

      this.moteGraphics.fillStyle(0xf5dc9d, m.alpha);
      this.moteGraphics.fillCircle(m.x * w, m.y * h, m.r);
    }
  }
}
