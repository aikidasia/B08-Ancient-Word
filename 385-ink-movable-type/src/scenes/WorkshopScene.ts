import Phaser from 'phaser';
import { FLOOR_Y, STATIONS, WORLD_HEIGHT, WORLD_WIDTH } from '../config';
import { FloatingTextEvent, WorkshopSim } from '../simulation';
import { WorkshopAudio } from '../audio';
import { StationId } from '../types';

interface AnimMeta {
  origin: [number, number];
  cycleSeconds?: number;
  strideHeights?: number;
}

const ANIM_KEYS = [
  'printer_idle',
  'printer_walk',
  'printer_work',
  'apprentice_idle',
  'apprentice_walk',
  'inspector_idle',
  'inspector_walk',
] as const;

export class WorkshopScene extends Phaser.Scene {
  private sim!: WorkshopSim;
  private audio!: WorkshopAudio;

  private bgTile!: Phaser.GameObjects.TileSprite;
  private stationSprites = new Map<StationId, Phaser.GameObjects.Image>();
  private stationBadges = new Map<StationId, Phaser.GameObjects.Container>();
  private stationGlow!: Phaser.GameObjects.Ellipse;

  private printerSprite!: Phaser.GameObjects.Sprite;
  private apprenticeSprite!: Phaser.GameObjects.Sprite;
  private inspectorSprite!: Phaser.GameObjects.Sprite;

  private animMeta = new Map<string, AnimMeta>();
  private currentPrinterAnim = '';
  private currentApprenticeAnim = '';
  private currentInspectorAnim = '';

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keyA!: Phaser.Input.Keyboard.Key;
  private keyD!: Phaser.Input.Keyboard.Key;
  private keySpace!: Phaser.Input.Keyboard.Key;
  private keyE!: Phaser.Input.Keyboard.Key;
  private keyM!: Phaser.Input.Keyboard.Key;

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private floatHandler?: (ev: FloatingTextEvent) => void;
  private vfxHandler?: (ev: { type: string; x: number }) => void;

  private candleGlows: Phaser.GameObjects.Arc[] = [];
  private dustMotes: { obj: Phaser.GameObjects.Arc; vx: number; vy: number; phase: number }[] = [];

  constructor(sim: WorkshopSim, audio: WorkshopAudio) {
    super('WorkshopScene');
    this.sim = sim;
    this.audio = audio;
  }

  public init(): void {
    this.currentPrinterAnim = '';
    this.currentApprenticeAnim = '';
    this.currentInspectorAnim = '';
    this.stationSprites.clear();
    this.stationBadges.clear();
    this.candleGlows = [];
    this.dustMotes = [];
  }

  public preload(): void {
    this.load.image('workshop_bg', 'assets/backgrounds/workshop_bg.png');
    for (const st of STATIONS) {
      this.load.image(st.spriteKey, `assets/sprites/${st.spriteKey}.png`);
    }
    for (const key of ANIM_KEYS) {
      this.load.pack(`${key}_pack`, `assets/${key}/pack.json`);
    }
  }

  public create(): void {
    // Parse animation.json origins & gait timings
    for (const key of ANIM_KEYS) {
      const data = this.cache.json.get(`${key}__anims`) as
        | { origin?: [number, number]; cycleSeconds?: number; strideHeights?: number }
        | undefined;
      this.animMeta.set(key, {
        origin: data?.origin ?? [0.5, 0.9844],
        cycleSeconds: data?.cycleSeconds,
        strideHeights: data?.strideHeights,
      });
    }

    // Create soft particle texture if not already created
    if (!this.textures.exists('soft_spark')) {
      const tex = this.textures.createCanvas('soft_spark', 16, 16);
      if (tex) {
        const ctx = tex.getContext();
        const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 8);
        grad.addColorStop(0, 'rgba(255, 244, 200, 1)');
        grad.addColorStop(0.5, 'rgba(240, 170, 60, 0.7)');
        grad.addColorStop(1, 'rgba(240, 120, 20, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
        tex.refresh();
      }
    }

    // 1. Horizontally seamless workshop background aligned to FLOOR_Y
    const bgScale = WORLD_HEIGHT / 1024;
    this.add.rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT - 40, WORLD_WIDTH, 220, 0x22150c).setDepth(0);
    this.bgTile = this.add
      .tileSprite(0, -68, WORLD_WIDTH, WORLD_HEIGHT, 'workshop_bg')
      .setOrigin(0, 0)
      .setTileScale(bgScale, bgScale)
      .setDepth(0);

    // Subtle warm candlelight ambient pools
    const candleXs = [215, 620, 1020, 1460, 1840];
    for (const cx of candleXs) {
      const glow = this.add.circle(cx, 305, 88, 0xffb84d, 0.11).setBlendMode(Phaser.BlendModes.ADD).setDepth(1);
      this.candleGlows.push(glow);
    }

    // Floating sunlit dust motes
    for (let i = 0; i < 28; i++) {
      const mote = this.add
        .circle(
          Phaser.Math.Between(80, WORLD_WIDTH - 80),
          Phaser.Math.Between(110, FLOOR_Y - 60),
          Phaser.Math.FloatBetween(1.4, 2.8),
          0xf8e3b0,
          Phaser.Math.FloatBetween(0.18, 0.42)
        )
        .setDepth(12);
      this.dustMotes.push({
        obj: mote,
        vx: Phaser.Math.FloatBetween(-6, 10),
        vy: Phaser.Math.FloatBetween(-4, 5),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Active station warm floor highlight
    this.stationGlow = this.add
      .ellipse(STATIONS[0].worldX, FLOOR_Y + 6, 230, 34, 0xf2c85b, 0.28)
      .setDepth(2);

    // 2. Interactive Workshop Stations
    for (const st of STATIONS) {
      const img = this.add.image(st.worldX, FLOOR_Y + 4, st.spriteKey).setOrigin(0.5, 1).setDepth(3);
      // Scale uniformly based on opaque visual height approximation
      const rawH = img.height || 512;
      const scale = (st.displayHeight / rawH) * (st.spriteKey === 'supply_chest' ? 1.08 : 1.38);
      img.setScale(scale);
      img.setInteractive({ useHandCursor: true });
      img.on('pointerdown', () => {
        if (this.sim.state.screen !== 'playing') return;
        this.audio.unlockAndStartBgm();
        this.sim.walkToStation(st.id);
      });
      this.stationSprites.set(st.id, img);

      // Diegetic woodcut sign plaque above station
      const plaqueBg = this.add.rectangle(0, 0, 142, 26, 0x2b1b10, 0.88).setStrokeStyle(1.5, 0xd8b16a);
      const plaqueTxt = this.add
        .text(0, 0, st.shortName, {
          fontFamily: 'MedievalSharp, Georgia, serif',
          fontSize: '15px',
          color: '#f6e7c5',
        })
        .setOrigin(0.5);
      const badge = this.add.container(st.worldX, FLOOR_Y - st.displayHeight - 28, [plaqueBg, plaqueTxt]).setDepth(14);
      this.stationBadges.set(st.id, badge);
    }

    // 3. Animated Cast (uniform scale = 1, origin synced from animation.json)
    this.apprenticeSprite = this.add.sprite(this.sim.state.apprentice.x, FLOOR_Y + 4, 'apprentice_idle__f000').setDepth(6);
    this.playCharAnim(this.apprenticeSprite, 'apprentice_idle', 'apprentice');

    this.inspectorSprite = this.add.sprite(this.sim.state.inspector.x, FLOOR_Y + 8, 'inspector_idle__f000').setDepth(7);
    this.inspectorSprite.setVisible(false);
    this.playCharAnim(this.inspectorSprite, 'inspector_idle', 'inspector');

    this.printerSprite = this.add.sprite(this.sim.state.player.x, FLOOR_Y + 12, 'printer_idle__f000').setDepth(9);
    this.playCharAnim(this.printerSprite, 'printer_idle', 'printer');

    // Click floor to walk anywhere in the workshop
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (this.sim.state.screen !== 'playing' || this.sim.state.mapOpen) return;
      if (currentlyOver.length > 0) return;
      this.audio.unlockAndStartBgm();
      this.sim.walkToX(pointer.worldX);
    });

    // Keyboard bindings
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
      this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
      this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
      this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
      this.keyM = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.M);

      this.keyM.on('down', () => {
        if (this.sim.state.screen === 'playing') {
          this.sim.toggleMap();
        }
      });

      const handleActionDown = () => {
        if (this.sim.state.screen !== 'playing' || this.sim.state.mapOpen) return;
        this.audio.unlockAndStartBgm();
        const st = this.sim.state.player.activeStation;
        if (st === 'press') {
          this.sim.startPressPull();
        } else if (st === 'foundry') {
          this.sim.castSorts();
        } else if (st === 'composing') {
          this.sim.lockFrame();
        } else if (st === 'hiding') {
          this.sim.mixInLatin();
        }
      };

      const handleActionUp = () => {
        if (this.sim.state.pressPull.holding) {
          this.sim.releasePressPull(false);
        }
      };

      this.keySpace.on('down', handleActionDown);
      this.keySpace.on('up', handleActionUp);
      this.keyE.on('down', handleActionDown);
      this.keyE.on('up', handleActionUp);
    }

    // Camera setup & responsive layout
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.cameras.main.startFollow(this.printerSprite, true, 0.1, 0.1, 0, 20);
    this.updateCameraLayout(this.scale.width, this.scale.height);

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.updateCameraLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    // Simulation event hooks for floating text & tactile VFX
    this.floatHandler = (ev: FloatingTextEvent) => this.spawnFloatingText(ev);
    this.vfxHandler = (ev: { type: string; x: number }) => this.spawnWorkshopVfx(ev.type, ev.x);
    this.sim.on('floatingText', this.floatHandler);
    this.sim.on('vfx', this.vfxHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) this.scale.off('resize', this.resizeHandler);
      if (this.floatHandler) this.sim.off('floatingText', this.floatHandler);
      if (this.vfxHandler) this.sim.off('vfx', this.vfxHandler);
    });

    this.game.events.emit('workshopReady');
  }

  private updateCameraLayout(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    // Scale vertically to fit the 720px workshop cleanly with slight breathing room
    const zoom = Math.max(0.55, Math.min(1.45, viewH / WORLD_HEIGHT));
    cam.setZoom(zoom);
    cam.setViewport(0, 0, viewW, viewH);
  }

  private playCharAnim(
    sprite: Phaser.GameObjects.Sprite,
    animKey: string,
    role: 'printer' | 'apprentice' | 'inspector',
    timeScale = 1
  ): void {
    const cur =
      role === 'printer'
        ? this.currentPrinterAnim
        : role === 'apprentice'
        ? this.currentApprenticeAnim
        : this.currentInspectorAnim;

    if (cur !== animKey) {
      if (role === 'printer') this.currentPrinterAnim = animKey;
      else if (role === 'apprentice') this.currentApprenticeAnim = animKey;
      else this.currentInspectorAnim = animKey;

      const meta = this.animMeta.get(animKey);
      const origin = meta?.origin ?? [0.5, 0.9844];
      sprite.setOrigin(origin[0], origin[1]);
      sprite.play(animKey);
    }
    sprite.anims.timeScale = timeScale;
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);
    const s = this.sim.state;

    // Keyboard & hardware gamepad directional input
    let dir = 0;
    if (s.screen === 'playing' && !s.mapOpen) {
      if (this.cursors?.left?.isDown || this.keyA?.isDown) dir -= 1;
      if (this.cursors?.right?.isDown || this.keyD?.isDown) dir += 1;

      // Hardware gamepad polling
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads[0];
      if (pad) {
        if (pad.axes[0] < -0.3 || pad.buttons[14]?.pressed) dir = -1;
        else if (pad.axes[0] > 0.3 || pad.buttons[15]?.pressed) dir = 1;
      }
    }
    this.sim.setMoveInput(dir);

    // Step simulation
    this.sim.step(dt);

    // Update Meister Kaspar sprite
    this.printerSprite.setPosition(s.player.x, FLOOR_Y + 12);
    this.printerSprite.setFlipX(s.player.facing < 0);
    if (s.player.workTimer > 0) {
      this.playCharAnim(this.printerSprite, 'printer_work', 'printer', 1);
    } else if (s.player.moving) {
      const meta = this.animMeta.get('printer_walk');
      const cycle = meta?.cycleSeconds ?? 1.5;
      const stride = meta?.strideHeights ?? 0.9;
      const rate = Phaser.Math.Clamp((290 * cycle) / (stride * 215), 0.6, 2.0);
      this.playCharAnim(this.printerSprite, 'printer_walk', 'printer', rate);
    } else {
      this.playCharAnim(this.printerSprite, 'printer_idle', 'printer', 1);
    }

    // Update Apprentice sprite
    const app = s.apprentice;
    this.apprenticeSprite.setVisible(app.status !== 'away');
    this.apprenticeSprite.setPosition(app.x, FLOOR_Y + 6);
    this.apprenticeSprite.setFlipX(app.facing < 0);
    if (app.status === 'departing' || app.status === 'returning') {
      const meta = this.animMeta.get('apprentice_walk');
      const cycle = meta?.cycleSeconds ?? 1.4;
      const stride = meta?.strideHeights ?? 0.66;
      const rate = Phaser.Math.Clamp((240 * cycle) / (stride * 182), 0.6, 2.0);
      this.playCharAnim(this.apprenticeSprite, 'apprentice_walk', 'apprentice', rate);
    } else {
      this.playCharAnim(this.apprenticeSprite, 'apprentice_idle', 'apprentice', 1);
    }

    // Update Church Inspector sprite
    const insp = s.inspector;
    this.inspectorSprite.setVisible(insp.active);
    if (insp.active) {
      this.inspectorSprite.setPosition(insp.x, FLOOR_Y + 10);
      this.inspectorSprite.setFlipX(insp.facing < 0);
      if (insp.phase === 'entering' || insp.phase === 'leaving') {
        const meta = this.animMeta.get('inspector_walk');
        const cycle = meta?.cycleSeconds ?? 1.4;
        const stride = meta?.strideHeights ?? 0.9;
        const rate = Phaser.Math.Clamp((145 * cycle) / (stride * 224), 0.6, 2.0);
        this.playCharAnim(this.inspectorSprite, 'inspector_walk', 'inspector', rate);
      } else {
        this.playCharAnim(this.inspectorSprite, 'inspector_idle', 'inspector', 1);
      }
    }

    // Active station floor glow
    const activeCfg = STATIONS.find((st) => st.id === s.player.activeStation);
    if (activeCfg) {
      this.stationGlow.x = Phaser.Math.Linear(this.stationGlow.x, activeCfg.worldX, 0.16);
      this.stationGlow.alpha = 0.24 + Math.sin(this.time.now * 0.005) * 0.07;
    }

    // Subtle candlelight flicker & floating sunlit dust motes
    for (let i = 0; i < this.candleGlows.length; i++) {
      this.candleGlows[i].alpha = 0.1 + Math.sin(this.time.now * 0.006 + i * 1.7) * 0.03;
    }
    for (const m of this.dustMotes) {
      m.obj.x += m.vx * dt;
      m.obj.y += (m.vy + Math.sin(this.time.now * 0.002 + m.phase) * 4) * dt;
      if (m.obj.x > WORLD_WIDTH - 40) m.obj.x = 40;
      if (m.obj.x < 40) m.obj.x = WORLD_WIDTH - 40;
      if (m.obj.y < 90) m.obj.y = FLOOR_Y - 70;
      if (m.obj.y > FLOOR_Y - 50) m.obj.y = 100;
    }
  }

  private spawnFloatingText(ev: FloatingTextEvent): void {
    const txt = this.add
      .text(ev.x, ev.y, ev.text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: ev.color,
        stroke: '#1d120a',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.tweens.add({
      targets: txt,
      y: ev.y - 54,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.Out',
      onComplete: () => txt.destroy(),
    });
  }

  private spawnWorkshopVfx(type: string, x: number): void {
    if (type === 'press') {
      // Tactile camera micro-thud and flying cream parchment impression sheets
      this.cameras.main.shake(120, 0.003);
      const pressImg = this.stationSprites.get('press');
      if (pressImg) {
        const baseScaleY = pressImg.scaleY;
        this.tweens.add({
          targets: pressImg,
          scaleY: baseScaleY * 0.94,
          duration: 85,
          yoyo: true,
          ease: 'Quad.Out',
        });
      }
      for (let i = 0; i < 6; i++) {
        const page = this.add
          .rectangle(x + Phaser.Math.Between(-25, 25), FLOOR_Y - 125, 16, 20, 0xf6e9cc)
          .setStrokeStyle(1, 0x3a2415)
          .setDepth(20);
        this.tweens.add({
          targets: page,
          x: page.x + Phaser.Math.Between(-65, 65),
          y: page.y - Phaser.Math.Between(45, 95),
          angle: Phaser.Math.Between(-45, 45),
          alpha: 0,
          duration: 750,
          ease: 'Cubic.Out',
          onComplete: () => page.destroy(),
        });
      }
    } else if (type === 'foundry') {
      // Warm molten crucible sparks
      for (let i = 0; i < 10; i++) {
        const spark = this.add
          .image(x - 35 + Phaser.Math.Between(-18, 18), FLOOR_Y - 115, 'soft_spark')
          .setScale(Phaser.Math.FloatBetween(0.5, 1.1))
          .setBlendMode(Phaser.BlendModes.ADD)
          .setDepth(20);
        this.tweens.add({
          targets: spark,
          x: spark.x + Phaser.Math.Between(-35, 35),
          y: spark.y - Phaser.Math.Between(35, 85),
          alpha: 0,
          duration: Phaser.Math.Between(450, 750),
          ease: 'Quad.Out',
          onComplete: () => spark.destroy(),
        });
      }
    }
  }
}
