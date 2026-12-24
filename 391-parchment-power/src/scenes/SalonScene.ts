import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { CONDUITS, MODULE_BY_ID, MODULES, SLOTS } from '../data';
import { ConstitutionSim } from '../simulation';
import { CrisisDef, ModuleId, SlotDef, SlotId } from '../types';

interface SlotVisual {
  def: SlotDef;
  x: number;
  y: number;
  radius: number;
  hitZone: Phaser.GameObjects.Zone;
  labelText: Phaser.GameObjects.Text;
  subText: Phaser.GameObjects.Text;
  sprite: Phaser.GameObjects.Image | null;
  placedId: ModuleId | null;
}

interface CrisisPulse {
  from: SlotId;
  to: SlotId;
  t: number;
  speed: number;
  color: number;
  radius: number;
}

interface FloatingCallout {
  text: Phaser.GameObjects.Text;
  life: number;
  maxLife: number;
  vy: number;
}

export interface SalonSceneDeps {
  sim: ConstitutionSim;
  bus: EventEmitter;
}

export class SalonScene extends Phaser.Scene {
  private sim!: ConstitutionSim;
  private bus!: EventEmitter;

  private bgImage!: Phaser.GameObjects.Image;
  private candleLeft!: Phaser.GameObjects.Graphics;
  private candleRight!: Phaser.GameObjects.Graphics;
  private blueprintGfx!: Phaser.GameObjects.Graphics;
  private flowGfx!: Phaser.GameObjects.Graphics;
  private slotGfx!: Phaser.GameObjects.Graphics;
  private sealSprite!: Phaser.GameObjects.Image;

  private slotVisuals: Map<SlotId, SlotVisual> = new Map();
  private pulses: CrisisPulse[] = [];
  private callouts: FloatingCallout[] = [];
  private selectedModule: ModuleId | null = null;
  private hoveredSlot: SlotId | null = null;
  private draggingFromSlot: SlotId | null = null;
  private dragGhost: Phaser.GameObjects.Image | null = null;

  private flowTime = 0;
  private shakeTimer = 0;
  private shakeIntensity = 0;
  private paused = false;
  private playRect = { x: 0, y: 0, w: 800, h: 450 };

  constructor(deps: SalonSceneDeps) {
    super({ key: 'SalonScene' });
    this.sim = deps.sim;
    this.bus = deps.bus;
  }

  public init(data?: Partial<SalonSceneDeps>): void {
    if (data?.sim) this.sim = data.sim;
    if (data?.bus) this.bus = data.bus;
    this.slotVisuals.clear();
    this.pulses = [];
    this.callouts = [];
    this.selectedModule = null;
    this.hoveredSlot = null;
    this.draggingFromSlot = null;
    this.dragGhost = null;
    this.flowTime = 0;
    this.shakeTimer = 0;
    this.paused = false;
  }

  public preload(): void {
    this.load.image('salon_desk', 'assets/backgrounds/salon_desk.png');
    this.load.image('wax_seal', 'assets/sprites/wax_seal.png');
    for (const mod of MODULES) {
      this.load.image(mod.spriteKey, mod.spritePath);
    }
  }

  public create(): void {
    this.bgImage = this.add.image(0, 0, 'salon_desk').setOrigin(0.5, 0.5).setDepth(0);

    // Subtle candlelit flicker overlays in top corners
    this.candleLeft = this.add.graphics().setDepth(1);
    this.candleRight = this.add.graphics().setDepth(1);

    // Blueprint engraved guides & conduits
    this.blueprintGfx = this.add.graphics().setDepth(2);
    this.flowGfx = this.add.graphics().setDepth(3);
    this.slotGfx = this.add.graphics().setDepth(4);

    // Create interactive slots
    for (const def of SLOTS) {
      const hitZone = this.add.zone(0, 0, 90, 90).setInteractive({ useHandCursor: true }).setDepth(10);
      const labelText = this.add
        .text(0, 0, def.label, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#3a2414',
          backgroundColor: 'rgba(246, 236, 212, 0.86)',
          padding: { x: 6, y: 2 }
        })
        .setOrigin(0.5, 0)
        .setDepth(8);

      const subText = this.add
        .text(0, 0, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          color: '#5f432c'
        })
        .setOrigin(0.5, 0)
        .setDepth(8);

      const sv: SlotVisual = {
        def,
        x: 0,
        y: 0,
        radius: 40,
        hitZone,
        labelText,
        subText,
        sprite: null,
        placedId: null
      };
      this.slotVisuals.set(def.id, sv);

      hitZone.on('pointerover', () => {
        this.hoveredSlot = def.id;
        const placed = this.sim.slots[def.id];
        if (placed) {
          this.bus.emit('ui:hoverModule', placed);
        }
      });

      hitZone.on('pointerout', () => {
        if (this.hoveredSlot === def.id) {
          this.hoveredSlot = null;
        }
      });

      hitZone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        if (this.sim.screen !== 'playing') return;
        const current = this.sim.slots[def.id];
        if (this.selectedModule) {
          // Place selected module into this slot
          this.bus.emit('action:placeModule', { slotId: def.id, moduleId: this.selectedModule });
          this.selectedModule = null;
          this.bus.emit('ui:selectModule', null);
          return;
        }
        if (current) {
          // Begin potential drag from slot; if released on same slot without moving, remove module
          this.draggingFromSlot = def.id;
          this.dragGhost?.destroy();
          const modDef = MODULE_BY_ID[current];
          this.dragGhost = this.add
            .image(pointer.x, pointer.y, modDef.spriteKey)
            .setDisplaySize(sv.radius * 1.9, sv.radius * 1.9)
            .setAlpha(0.85)
            .setDepth(25);
          this.bus.emit('ui:hoverModule', current);
        }
      });
    }

    // Pointer move / up for dragging between slots
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.dragGhost && this.draggingFromSlot) {
        this.dragGhost.setPosition(pointer.x, pointer.y);
      }
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (!this.draggingFromSlot) return;
      const fromSlot = this.draggingFromSlot;
      const movedMod = this.sim.slots[fromSlot];
      this.draggingFromSlot = null;
      this.dragGhost?.destroy();
      this.dragGhost = null;

      if (!movedMod || this.sim.screen !== 'playing') return;
      const targetSlot = this.findNearestSlot(pointer.x, pointer.y, 1.35);
      if (targetSlot && targetSlot !== fromSlot) {
        this.bus.emit('action:placeModule', { slotId: targetSlot, moduleId: movedMod });
      } else if (!targetSlot || targetSlot === fromSlot) {
        // Click/tap on a placed slot removes it so players can immediately test removing checks!
        this.bus.emit('action:placeModule', { slotId: fromSlot, moduleId: null });
      }
    });

    // Wax seal sprite for ratification stamp animation
    this.sealSprite = this.add
      .image(0, 0, 'wax_seal')
      .setDepth(22)
      .setVisible(false)
      .setAlpha(0);

    // Bus listeners from UI / main
    const onSelect = (modId: ModuleId | null) => {
      this.selectedModule = modId;
    };
    const onSync = () => {
      this.syncSlotSprites();
    };
    const onCrisisEffect = (payload: { crisis: CrisisDef; held: boolean }) => {
      this.triggerCrisisPulses(payload.crisis, payload.held);
    };
    const onRatified = () => {
      this.playWaxSealAnimation();
    };
    const onDropFromTray = (payload: { clientX: number; clientY: number; moduleId: ModuleId }) => {
      const rect = this.game.canvas.getBoundingClientRect();
      const x = ((payload.clientX - rect.left) / rect.width) * this.scale.width;
      const y = ((payload.clientY - rect.top) / rect.height) * this.scale.height;
      const slot = this.findNearestSlot(x, y, 1.65);
      if (slot) {
        this.bus.emit('action:placeModule', { slotId: slot, moduleId: payload.moduleId });
        this.selectedModule = null;
        this.bus.emit('ui:selectModule', null);
      }
    };

    this.bus.on('ui:selectModule', onSelect);
    this.bus.on('sim:updated', onSync);
    this.bus.on('fx:crisis', onCrisisEffect);
    this.bus.on('fx:ratified', onRatified);
    this.bus.on('ui:dropFromTray', onDropFromTray);

    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);

    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      this.bus.off('ui:selectModule', onSelect);
      this.bus.off('sim:updated', onSync);
      this.bus.off('fx:crisis', onCrisisEffect);
      this.bus.off('fx:ratified', onRatified);
      this.bus.off('ui:dropFromTray', onDropFromTray);
    });

    this.layout(this.scale.width, this.scale.height);
    this.syncSlotSprites();
    this.bus.emit('scene:ready');
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public stepManual(dtSeconds: number): void {
    this.advanceVisuals(dtSeconds);
  }

  public findNearestSlot(x: number, y: number, radiusMult = 1.3): SlotId | null {
    let best: SlotId | null = null;
    let bestDist = Infinity;
    for (const [id, sv] of this.slotVisuals) {
      const d = Phaser.Math.Distance.Between(x, y, sv.x, sv.y);
      if (d <= sv.radius * radiusMult && d < bestDist) {
        bestDist = d;
        best = id;
      }
    }
    return best;
  }

  public layout(width: number, height: number): void {
    if (!this.bgImage) return;

    // Cover-scale salon desk background
    const texW = 2048;
    const texH = 1024;
    const scale = Math.max(width / texW, height / texH);
    this.bgImage.setPosition(width / 2, height / 2).setScale(scale);

    // Safe playfield between Top HUD bar and Bottom Tooltip + Module Tray
    const compactH = height < 480;
    const topSafe = compactH ? 48 : 74;
    const bottomSafe = compactH ? 116 : 182;
    const sideSafe = Math.max(24, width * 0.08);

    const availW = Math.max(300, width - sideSafe * 2);
    const availH = Math.max(170, height - topSafe - bottomSafe);
    const boardW = Math.min(availW, availH * 2.05, 920);
    const boardH = availH;

    this.playRect = {
      x: (width - boardW) / 2,
      y: topSafe,
      w: boardW,
      h: boardH
    };

    const slotRadius = Phaser.Math.Clamp(Math.min(boardW * 0.052, boardH * 0.11), 22, 42);
    const labelSize = compactH ? '10px' : width < 900 ? '11px' : '13px';

    for (const [, sv] of this.slotVisuals) {
      sv.x = this.playRect.x + sv.def.nx * this.playRect.w;
      sv.y = this.playRect.y + sv.def.ny * this.playRect.h;
      sv.radius = slotRadius;

      sv.hitZone.setPosition(sv.x, sv.y);
      sv.hitZone.setSize(slotRadius * 2.3, slotRadius * 2.3);

      sv.labelText
        .setFontSize(labelSize)
        .setPosition(sv.x, sv.y + slotRadius + (compactH ? 3 : 6));
      sv.subText
        .setPosition(sv.x, sv.y + slotRadius + (compactH ? 16 : 24))
        .setVisible(!compactH);

      if (sv.sprite) {
        sv.sprite.setPosition(sv.x, sv.y).setDisplaySize(slotRadius * 1.92, slotRadius * 1.92);
      }
    }

    if (this.sealSprite) {
      this.sealSprite.setPosition(width / 2, this.playRect.y + this.playRect.h * 0.48);
    }

    this.drawStaticBlueprint();
  }

  public syncSlotSprites(): void {
    if (!this.slotVisuals.size) return;
    for (const [slotId, sv] of this.slotVisuals) {
      const modId = this.sim.slots[slotId];
      if (sv.placedId === modId) continue;

      sv.placedId = modId;
      if (sv.sprite) {
        sv.sprite.destroy();
        sv.sprite = null;
      }

      if (modId) {
        const mod = MODULE_BY_ID[modId];
        const img = this.add
          .image(sv.x, sv.y, mod.spriteKey)
          .setDisplaySize(sv.radius * 1.92, sv.radius * 1.92)
          .setDepth(7);

        // Tactile brass snap-in pop tween
        const targetScaleX = img.scaleX;
        const targetScaleY = img.scaleY;
        img.setScale(targetScaleX * 1.24, targetScaleY * 1.24);
        this.tweens.add({
          targets: img,
          scaleX: targetScaleX,
          scaleY: targetScaleY,
          duration: 180,
          ease: 'Back.easeOut'
        });

        sv.sprite = img;
        sv.subText.setText(mod.shortName);
      } else {
        sv.subText.setText('');
      }
    }
  }

  private drawStaticBlueprint(): void {
    this.blueprintGfx.clear();
    const { x, y, w, h } = this.playRect;
    const cx = x + w * 0.5;
    const cy = y + h * 0.48;

    // Subtle neoclassical architectural drafting rings & brass dividers
    this.blueprintGfx.lineStyle(1.5, 0x8b6733, 0.28);
    this.blueprintGfx.strokeCircle(cx, cy, Math.min(w, h) * 0.41);
    this.blueprintGfx.lineStyle(1, 0x6e4e1c, 0.22);
    this.blueprintGfx.strokeCircle(cx, cy, Math.min(w, h) * 0.24);

    // Subtle architectural framing lines connecting the 3-branch triangle
    const exec = this.slotVisuals.get('exec');
    const leg = this.slotVisuals.get('leg');
    const jud = this.slotVisuals.get('jud');
    if (exec && leg && jud) {
      this.blueprintGfx.lineStyle(1.5, 0x7c5b2b, 0.24);
      this.blueprintGfx.beginPath();
      this.blueprintGfx.moveTo(exec.x, exec.y);
      this.blueprintGfx.lineTo(leg.x, leg.y);
      this.blueprintGfx.lineTo(jud.x, jud.y);
      this.blueprintGfx.closePath();
      this.blueprintGfx.strokePath();
    }
  }

  private triggerCrisisPulses(crisis: CrisisDef, held: boolean): void {
    const color = held ? 0x2e9468 : 0xd4382c;
    for (const target of crisis.targetSlots) {
      for (let i = 0; i < 3; i++) {
        this.pulses.push({
          from: crisis.sourceSlot,
          to: target,
          t: -i * 0.22,
          speed: held ? 1.15 : 1.55,
          color,
          radius: held ? 7 : 10
        });
      }
    }

    if (!held) {
      this.shakeTimer = 0.42;
      this.shakeIntensity = 6;
    }

    const core = this.slotVisuals.get('core');
    if (core) {
      this.spawnCallout(
        core.x,
        core.y - core.radius - 12,
        held ? 'CHECKS HELD!' : 'POWER SURGE!',
        held ? '#1f6e4c' : '#b8251c'
      );
    }
  }

  public spawnCallout(x: number, y: number, message: string, colorHex: string): void {
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: colorHex,
        backgroundColor: 'rgba(249, 240, 218, 0.92)',
        padding: { x: 8, y: 3 }
      })
      .setOrigin(0.5, 0.5)
      .setDepth(20);
    this.callouts.push({ text: txt, life: 0, maxLife: 1.45, vy: -26 });
  }

  private playWaxSealAnimation(): void {
    if (!this.sealSprite) return;
    this.sealSprite
      .setVisible(true)
      .setAlpha(0)
      .setScale(1.6)
      .setAngle(-14);
    this.tweens.add({
      targets: this.sealSprite,
      alpha: 0.92,
      scale: 0.65,
      angle: 0,
      duration: 380,
      ease: 'Cubic.easeOut'
    });
  }

  public hideWaxSeal(): void {
    if (this.sealSprite) {
      this.sealSprite.setVisible(false).setAlpha(0);
    }
  }

  public update(_time: number, deltaMs: number): void {
    if (this.paused) return;
    const dt = Math.min(0.05, deltaMs / 1000);
    this.sim.step(dt);
    this.advanceVisuals(dt);
  }

  private advanceVisuals(dt: number): void {
    this.flowTime += dt;

    // Camera micro-shake on failed crisis shock
    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      const amp = (this.shakeTimer / 0.42) * this.shakeIntensity;
      this.cameras.main.setScroll(
        Math.sin(this.flowTime * 55) * amp,
        Math.cos(this.flowTime * 48) * amp
      );
    } else if (this.cameras.main.scrollX !== 0 || this.cameras.main.scrollY !== 0) {
      this.cameras.main.setScroll(0, 0);
    }

    // Warm candlelight flicker
    this.drawCandlelight();

    // Animated power-flow conduits & arrows
    this.drawPowerFlows();

    // Interactive slot brass frames & highlights
    this.drawSlots();

    // Update crisis shockwave pulses
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const p = this.pulses[i];
      p.t += dt * p.speed;
      if (p.t >= 1) {
        this.pulses.splice(i, 1);
      } else if (p.t >= 0) {
        const a = this.slotVisuals.get(p.from);
        const b = this.slotVisuals.get(p.to);
        if (a && b) {
          const px = Phaser.Math.Linear(a.x, b.x, p.t);
          const py = Phaser.Math.Linear(a.y, b.y, p.t);
          this.flowGfx.fillStyle(p.color, 0.35);
          this.flowGfx.fillCircle(px, py, p.radius * 1.9);
          this.flowGfx.fillStyle(p.color, 0.95);
          this.flowGfx.fillCircle(px, py, p.radius);
        }
      }
    }

    // Update floating callouts
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.life += dt;
      c.text.y += c.vy * dt;
      c.text.setAlpha(Math.max(0, 1 - c.life / c.maxLife));
      if (c.life >= c.maxLife) {
        c.text.destroy();
        this.callouts.splice(i, 1);
      }
    }
  }

  private drawCandlelight(): void {
    const w = this.scale.width;
    const flick1 = 0.08 + Math.sin(this.flowTime * 5.2) * 0.018 + Math.sin(this.flowTime * 11.7) * 0.01;
    const flick2 = 0.08 + Math.cos(this.flowTime * 4.6) * 0.018 + Math.sin(this.flowTime * 9.3) * 0.01;

    this.candleLeft.clear();
    this.candleLeft.fillStyle(0xffb84d, flick1);
    this.candleLeft.fillCircle(w * 0.04, 30, Math.min(w * 0.24, 240));

    this.candleRight.clear();
    this.candleRight.fillStyle(0xffb84d, flick2);
    this.candleRight.fillCircle(w * 0.96, 30, Math.min(w * 0.24, 240));
  }

  private drawPowerFlows(): void {
    this.flowGfx.clear();
    const tyrannySurge = this.sim.uncheckedTyranny || this.sim.gauges.executive >= 75;
    const balanced =
      !tyrannySurge &&
      this.sim.gauges.liberty >= 60 &&
      this.sim.gauges.executive >= 28 &&
      this.sim.gauges.executive <= 68;

    for (const conduit of CONDUITS) {
      const a = this.slotVisuals.get(conduit.from);
      const b = this.slotVisuals.get(conduit.to);
      if (!a || !b) continue;

      const fromWired = this.sim.slots[conduit.from] !== null;
      const toWired = this.sim.slots[conduit.to] !== null;
      const active = fromWired || toWired;

      let color = 0x7c6038;
      let width = 2.2;
      let speed = 0.35;
      let alpha = active ? 0.68 : 0.26;

      if (conduit.kind === 'executive') {
        if (tyrannySurge) {
          color = 0xc92c24;
          width = 4.2;
          speed = 0.95;
          alpha = 0.88;
        } else {
          color = active ? 0x2a5a96 : 0x8f6b3e;
          width = active ? 3.0 : 2.0;
          speed = 0.45;
        }
      } else if (conduit.kind === 'check') {
        color = active ? 0x234f82 : 0x7c6038;
        width = active ? 3.0 : 2.0;
        speed = active ? 0.52 : 0.25;
      } else if (conduit.kind === 'civic') {
        color = active ? 0x236b4e : 0x7c6038;
        width = active ? 3.0 : 2.0;
        speed = active ? 0.5 : 0.25;
      } else if (conduit.kind === 'keystone') {
        color = balanced ? 0xc59638 : tyrannySurge ? 0xb5332a : 0x8b6733;
        width = balanced || tyrannySurge ? 3.6 : 2.4;
        speed = tyrannySurge ? 0.85 : 0.5;
      }

      // Line from edge of slot A to edge of slot B
      const angle = Phaser.Math.Angle.Between(a.x, a.y, b.x, b.y);
      const sx = a.x + Math.cos(angle) * (a.radius + 4);
      const sy = a.y + Math.sin(angle) * (a.radius + 4);
      const ex = b.x - Math.cos(angle) * (b.radius + 4);
      const ey = b.y - Math.sin(angle) * (b.radius + 4);

      this.flowGfx.lineStyle(width, color, alpha);
      this.flowGfx.beginPath();
      this.flowGfx.moveTo(sx, sy);
      this.flowGfx.lineTo(ex, ey);
      this.flowGfx.strokePath();

      // Traveling directional chevrons / power-flow arrowheads
      const count = tyrannySurge && conduit.kind === 'executive' ? 3 : 2;
      for (let i = 0; i < count; i++) {
        const u = (this.flowTime * speed + i / count) % 1;
        const px = Phaser.Math.Linear(sx, ex, u);
        const py = Phaser.Math.Linear(sy, ey, u);
        const arrowLen = width * 2.5 + 3;
        const spread = 0.55;

        this.flowGfx.fillStyle(color, Math.min(1, alpha + 0.22));
        this.flowGfx.fillTriangle(
          px + Math.cos(angle) * arrowLen,
          py + Math.sin(angle) * arrowLen,
          px - Math.cos(angle - spread) * arrowLen * 0.8,
          py - Math.sin(angle - spread) * arrowLen * 0.8,
          px - Math.cos(angle + spread) * arrowLen * 0.8,
          py - Math.sin(angle + spread) * arrowLen * 0.8
        );
      }
    }
  }

  private drawSlots(): void {
    this.slotGfx.clear();
    const pulse = 0.5 + 0.5 * Math.sin(this.flowTime * 5);

    for (const [slotId, sv] of this.slotVisuals) {
      const placed = this.sim.slots[slotId];
      const isHovered = this.hoveredSlot === slotId;
      const preferredForSelected =
        this.selectedModule !== null &&
        MODULE_BY_ID[this.selectedModule].preferredSlots.includes(slotId);
      const harmonized =
        placed !== null && MODULE_BY_ID[placed].preferredSlots.includes(slotId);

      // Parchment recessed plate
      this.slotGfx.fillStyle(placed ? 0xf6ebd2 : 0xefe0be, placed ? 0.92 : 0.78);
      this.slotGfx.fillCircle(sv.x, sv.y, sv.radius);

      // Outer antique brass ring
      const ringColor = isHovered
        ? 0xd44238
        : preferredForSelected
          ? 0xd9a838
          : harmonized
            ? 0x2e855e
            : sv.def.accentColor;

      this.slotGfx.lineStyle(isHovered || preferredForSelected ? 3.5 : 2.5, ringColor, 0.92);
      this.slotGfx.strokeCircle(sv.x, sv.y, sv.radius);

      // Inner engraved dotted compass ring when empty
      if (!placed) {
        this.slotGfx.lineStyle(1.2, 0x7c5a2b, 0.45);
        this.slotGfx.strokeCircle(sv.x, sv.y, sv.radius * 0.72);
        // Subtle '+' placement marker
        const m = sv.radius * 0.22;
        this.slotGfx.lineStyle(2, 0x8b6733, 0.45 + (this.selectedModule ? pulse * 0.4 : 0));
        this.slotGfx.beginPath();
        this.slotGfx.moveTo(sv.x - m, sv.y);
        this.slotGfx.lineTo(sv.x + m, sv.y);
        this.slotGfx.moveTo(sv.x, sv.y - m);
        this.slotGfx.lineTo(sv.x, sv.y + m);
        this.slotGfx.strokePath();
      }

      // Highlight glow ring when a module is selected in the tray
      if (preferredForSelected) {
        this.slotGfx.lineStyle(2.5, 0xe0b963, 0.45 + pulse * 0.45);
        this.slotGfx.strokeCircle(sv.x, sv.y, sv.radius + 5 + pulse * 3);
      }

      // Warning crimson pulse on Executive Seat when unchecked tyranny looms
      if (slotId === 'exec' && this.sim.uncheckedTyranny && this.sim.screen === 'playing') {
        this.slotGfx.lineStyle(3, 0xd4382c, 0.35 + pulse * 0.55);
        this.slotGfx.strokeCircle(sv.x, sv.y, sv.radius + 6 + pulse * 4);
      }
    }
  }
}
