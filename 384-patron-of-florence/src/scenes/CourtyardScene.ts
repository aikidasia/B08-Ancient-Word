import Phaser from 'phaser';
import { GameSimulation } from '../simulation';
import { WORKSHOP_ORDER } from '../data';
import { WorkshopId } from '../types';

interface WorkshopVisual {
  id: WorkshopId;
  sprite: Phaser.GameObjects.Image;
  shadow: Phaser.GameObjects.Ellipse;
  ring: Phaser.GameObjects.Ellipse;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  nx: number;
  ny: number;
}

export class CourtyardScene extends Phaser.Scene {
  private sim!: GameSimulation;
  private onOpenCommissions!: () => void;

  private bg!: Phaser.GameObjects.Image;
  private plinth!: Phaser.GameObjects.Sprite;
  private plinthBadge!: Phaser.GameObjects.Container;
  private patron!: Phaser.GameObjects.Image;
  private patronShadow!: Phaser.GameObjects.Ellipse;
  private workshops: Partial<Record<WorkshopId, WorkshopVisual>> = {};
  private dustMotes: Array<{ obj: Phaser.GameObjects.Arc; vx: number; vy: number; phase: number }> = [];
  private patronTarget = { nx: 0.5, ny: 0.62 };
  private patronPos = { nx: 0.5, ny: 0.62 };

  private unbindFns: Array<() => void> = [];

  constructor() {
    super({ key: 'CourtyardScene' });
  }

  public bindExternal(sim: GameSimulation, onOpenCommissions: () => void): void {
    this.sim = sim;
    this.onOpenCommissions = onOpenCommissions;
  }

  public preload(): void {
    this.load.image('courtyard', 'assets/backgrounds/courtyard.png');
    this.load.image('ws_architecture', 'assets/sprites/ws_architecture.png');
    this.load.image('ws_anatomy', 'assets/sprites/ws_anatomy.png');
    this.load.image('ws_translation', 'assets/sprites/ws_translation.png');
    this.load.image('ws_sculpture', 'assets/sprites/ws_sculpture.png');
    this.load.image('patron', 'assets/sprites/patron.png');
    this.load.spritesheet('plinth_model', 'assets/sprites/plinth_model_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
  }

  public create(): void {
    this.workshops = {};
    this.dustMotes = [];
    this.patronPos = { nx: 0.5, ny: 0.63 };
    this.patronTarget = { nx: 0.5, ny: 0.63 };

    // Sunlit Florentine courtyard background
    this.bg = this.add.image(0, 0, 'courtyard').setOrigin(0.5, 0.5).setDepth(0);

    // 4 Renaissance Workshops positioned on the 4 sunlit marble quadrants
    const placements: Record<WorkshopId, { nx: number; ny: number; tex: string }> = {
      architecture: { nx: 0.25, ny: 0.34, tex: 'ws_architecture' },
      anatomy: { nx: 0.75, ny: 0.34, tex: 'ws_anatomy' },
      translation: { nx: 0.25, ny: 0.68, tex: 'ws_translation' },
      sculpture: { nx: 0.75, ny: 0.68, tex: 'ws_sculpture' },
    };

    for (const id of WORKSHOP_ORDER) {
      const p = placements[id];
      const shadow = this.add.ellipse(0, 0, 170, 76, 0x2b1a0c, 0.26).setDepth(2);
      const ring = this.add.ellipse(0, 0, 195, 92, 0xe7b94c, 0).setStrokeStyle(3, 0xe7b94c, 0).setDepth(3);
      const sprite = this.add.image(0, 0, p.tex).setOrigin(0.5, 0.62).setDepth(5).setInteractive({ useHandCursor: true });

      const labelBg = this.add
        .rectangle(0, 0, 146, 26, 0x2c1e14, 0.84)
        .setStrokeStyle(1.5, 0xc9922c, 0.9)
        .setDepth(12);
      const labelText = this.add
        .text(0, 0, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#f8ecd2',
        })
        .setOrigin(0.5, 0.5)
        .setDepth(13);

      sprite.on('pointerover', () => {
        ring.setStrokeStyle(3, 0xe7b94c, 0.95);
      });
      sprite.on('pointerout', () => {
        const isSel = this.sim?.state.selectedWorkshop === id;
        ring.setStrokeStyle(3, 0xe7b94c, isSel ? 1 : 0);
      });
      sprite.on('pointerdown', () => {
        if (!this.sim || this.sim.state.screen !== 'playing') return;
        this.sim.selectWorkshop(id);
      });

      this.workshops[id] = { id, sprite, shadow, ring, labelBg, labelText, nx: p.nx, ny: p.ny };
    }

    // Central Octagonal Plinth Model (frames 0, 1, 2)
    this.plinth = this.add
      .sprite(0, 0, 'plinth_model', 0)
      .setOrigin(0.5, 0.62)
      .setDepth(6)
      .setInteractive({ useHandCursor: true });
    this.plinth.on('pointerdown', () => {
      if (!this.sim || this.sim.state.screen !== 'playing') return;
      this.patronTarget = { nx: 0.5, ny: 0.63 };
      this.onOpenCommissions?.();
    });

    const badgeBg = this.add.rectangle(0, 0, 148, 26, 0xb84b2a, 0.94).setStrokeStyle(1.5, 0xf7e3b5, 1);
    const badgeTxt = this.add
      .text(0, 0, 'Blueprint Ready!', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#fff8ea',
      })
      .setOrigin(0.5, 0.5);
    this.plinthBadge = this.add.container(0, 0, [badgeBg, badgeTxt]).setDepth(14).setVisible(false);

    // Florentine Civic Patron strolling around the courtyard
    this.patronShadow = this.add.ellipse(0, 0, 34, 14, 0x2b1a0c, 0.32).setDepth(7);
    this.patron = this.add.image(0, 0, 'patron').setOrigin(0.5, 0.92).setDepth(9);

    // Warm sunlit dust motes drifting across the courtyard
    for (let i = 0; i < 18; i++) {
      const arc = this.add
        .circle(
          Phaser.Math.Between(40, Math.max(200, this.scale.width - 40)),
          Phaser.Math.Between(40, Math.max(200, this.scale.height - 40)),
          Phaser.Math.FloatBetween(1.8, 3.6),
          0xfff0c2,
          Phaser.Math.FloatBetween(0.25, 0.55)
        )
        .setDepth(11);
      this.dustMotes.push({
        obj: arc,
        vx: Phaser.Math.FloatBetween(6, 16),
        vy: Phaser.Math.FloatBetween(-6, 4),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Bind simulation listeners
    if (this.sim) {
      const onChange = () => this.refreshWorkshopVisuals();
      const onPlinth = (stage: number) => {
        if (this.plinth && this.plinth.active) {
          this.plinth.setFrame(Phaser.Math.Clamp(stage, 0, 2));
        }
      };
      const onSelect = (id: WorkshopId) => {
        const w = this.workshops[id];
        if (w) {
          this.patronTarget = {
            nx: w.nx + (w.nx < 0.5 ? 0.08 : -0.08),
            ny: w.ny + 0.08,
          };
        }
      };
      const onFloat = (payload: { target: WorkshopId | 'plinth'; text: string; color: string }) => {
        this.spawnFloatingText(payload.target, payload.text, payload.color);
      };

      this.sim.on('change', onChange);
      this.sim.on('plinthUpgrade', onPlinth);
      this.sim.on('workshopSelect', onSelect);
      this.sim.on('floatText', onFloat);

      this.unbindFns = [
        () => this.sim.off('change', onChange),
        () => this.sim.off('plinthUpgrade', onPlinth),
        () => this.sim.off('workshopSelect', onSelect),
        () => this.sim.off('floatText', onFloat),
      ];
    }

    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutScene(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      this.unbindFns.forEach((fn) => fn());
      this.unbindFns = [];
    });

    this.layoutScene(this.scale.width, this.scale.height);
    this.refreshWorkshopVisuals();
  }

  private layoutScene(w: number, h: number): void {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const coverScale = Math.max(w / 2048, h / 1024);
    this.bg.setPosition(cx, cy).setScale(coverScale);

    const unit = Math.min(w, h);
    const wsScale = Phaser.Math.Clamp((unit * 0.29) / 320, 0.32, 0.72);
    const plinthScale = Phaser.Math.Clamp((unit * 0.22) / 256, 0.28, 0.62);
    const patronScale = Phaser.Math.Clamp((unit * 0.14) / 200, 0.25, 0.52);

    for (const id of WORKSHOP_ORDER) {
      const vis = this.workshops[id];
      if (!vis) continue;
      const x = w * vis.nx;
      const y = h * vis.ny;
      vis.sprite.setPosition(x, y).setScale(wsScale);
      vis.shadow.setPosition(x, y + 34 * wsScale).setScale(wsScale * 1.15);
      vis.ring.setPosition(x, y + 34 * wsScale).setScale(wsScale * 1.18);
      vis.labelBg.setPosition(x, y + 132 * wsScale);
      vis.labelText.setPosition(x, y + 132 * wsScale);
    }

    this.plinth.setPosition(cx, cy - h * 0.01).setScale(plinthScale);
    this.plinthBadge.setPosition(cx, cy - h * 0.01 - 125 * plinthScale);
    this.patron.setScale(patronScale);
    this.patronShadow.setScale(patronScale * 1.4);
  }

  private refreshWorkshopVisuals(): void {
    if (!this.sim) return;
    const st = this.sim.state;
    for (const id of WORKSHOP_ORDER) {
      const vis = this.workshops[id];
      const ws = st.workshops[id];
      if (!vis || !ws) continue;

      const status = ws.poachedQuarters > 0 ? 'Poached' : ws.funded ? 'Funded' : 'Idle';
      vis.labelText.setText(`${ws.name} Lv.${ws.level} · ${status}`);
      const pillW = Math.max(148, Math.ceil(vis.labelText.width) + 22);
      vis.labelBg.setSize(pillW, 26);
      vis.labelBg.updateDisplayOrigin();

      const isSel = st.selectedWorkshop === id;
      vis.ring.setStrokeStyle(3, ws.poachedQuarters > 0 ? 0xb83232 : 0xe7b94c, isSel ? 1 : ws.funded ? 0.45 : 0);

      if (ws.poachedQuarters > 0) {
        vis.sprite.setTint(0xd4a5a5);
      } else {
        vis.sprite.clearTint();
      }
    }

    const ready = this.sim.getReadyCommission();
    this.plinthBadge.setVisible(Boolean(ready) && st.screen === 'playing');
    this.plinth.setFrame(Phaser.Math.Clamp(st.plinthStage, 0, 2));
  }

  private spawnFloatingText(target: WorkshopId | 'plinth', text: string, color: string): void {
    let x = this.scale.width * 0.5;
    let y = this.scale.height * 0.45;
    if (target !== 'plinth' && this.workshops[target]) {
      x = this.workshops[target]!.sprite.x;
      y = this.workshops[target]!.sprite.y - 44;
    }

    const txt = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color,
        stroke: '#fff7e5',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(20);

    this.tweens.add({
      targets: txt,
      y: y - 48,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.Out',
      onComplete: () => txt.destroy(),
    });
  }

  public update(time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    const w = this.scale.width;
    const h = this.scale.height;

    // Smoothly walk Patron toward inspected workshop or central plinth
    const dx = this.patronTarget.nx - this.patronPos.nx;
    const dy = this.patronTarget.ny - this.patronPos.ny;
    const dist = Math.hypot(dx, dy);
    if (dist > 0.004) {
      const speed = 0.28 * dt;
      const step = Math.min(dist, speed);
      this.patronPos.nx += (dx / dist) * step;
      this.patronPos.ny += (dy / dist) * step;
      if (Math.abs(dx) > 0.002) {
        this.patron.setFlipX(dx < 0);
      }
    }

    const walkBob = dist > 0.004 ? Math.abs(Math.sin(time * 0.014)) * 5 : Math.sin(time * 0.003) * 1.5;
    const px = this.patronPos.nx * w;
    const py = this.patronPos.ny * h;
    this.patron.setPosition(px, py - walkBob);
    this.patronShadow.setPosition(px, py - 2);

    if (this.sim) {
      this.sim.state.player.x = Math.round(px);
      this.sim.state.player.y = Math.round(py);
    }

    // Gentle pulse on plinth ready badge
    if (this.plinthBadge.visible) {
      this.plinthBadge.setScale(1 + Math.sin(time * 0.005) * 0.045);
    }

    // Drift golden sunlit dust motes
    for (const m of this.dustMotes) {
      m.obj.x += m.vx * dt;
      m.obj.y += (m.vy + Math.sin(time * 0.0015 + m.phase) * 5) * dt;
      if (m.obj.x > w + 12) m.obj.x = -12;
      if (m.obj.y < -12) m.obj.y = h + 12;
      if (m.obj.y > h + 12) m.obj.y = -12;
    }
  }
}
