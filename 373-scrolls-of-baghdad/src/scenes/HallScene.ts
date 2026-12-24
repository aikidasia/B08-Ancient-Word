import Phaser from 'phaser';
import { TRADITION_META, TRADITIONS } from '../data';
import { HallSimulation } from '../state';
import { SoundController } from '../audio';
import { Manuscript, Tradition } from '../types';

interface DeskVisual {
  tradition: Tradition;
  container: Phaser.GameObjects.Container;
  archGlow: Phaser.GameObjects.Graphics;
  sprite: Phaser.GameObjects.Image;
  hitZone: Phaser.GameObjects.Zone;
  namePlate: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  staminaBg: Phaser.GameObjects.Rectangle;
  staminaFill: Phaser.GameObjects.Rectangle;
  progressBg: Phaser.GameObjects.Rectangle;
  progressFill: Phaser.GameObjects.Rectangle;
  restBtn: Phaser.GameObjects.Container;
  restBg: Phaser.GameObjects.Graphics;
  restLabel: Phaser.GameObjects.Text;
  alertChip: Phaser.GameObjects.Container;
  alertBg: Phaser.GameObjects.Graphics;
  alertText: Phaser.GameObjects.Text;
  baseY: number;
  baseScale: number;
}

interface ScrollCardVisual {
  manuscript: Manuscript;
  container: Phaser.GameObjects.Container;
  bg: Phaser.GameObjects.Graphics;
  icon: Phaser.GameObjects.Image;
  tagBg: Phaser.GameObjects.Graphics;
  tagText: Phaser.GameObjects.Text;
  titleText: Phaser.GameObjects.Text;
  homeX: number;
  homeY: number;
}

export interface HallSceneCallbacks {
  onOpenPaperMill: () => void;
  onOpenBreakthroughs: () => void;
  onOpenCourtyard: () => void;
  onOpenVisitor: () => void;
  onOpenDebate: (tradition: Tradition) => void;
  onToast: (msg: string) => void;
}

export class HallScene extends Phaser.Scene {
  private sim!: HallSimulation;
  private sfx!: SoundController;
  private cb!: HallSceneCallbacks;

  private bgImage!: Phaser.GameObjects.Image;
  private dryOverlay!: Phaser.GameObjects.Rectangle;
  private tetherGfx!: Phaser.GameObjects.Graphics;

  private deskVisuals = {} as Record<Tradition, DeskVisual>;
  private archivePanel!: Phaser.GameObjects.Container;
  private archiveBg!: Phaser.GameObjects.Graphics;
  private archiveTitle!: Phaser.GameObjects.Text;
  private scrollCards: ScrollCardVisual[] = [];

  private astrolabeContainer!: Phaser.GameObjects.Container;
  private astrolabeAura!: Phaser.GameObjects.Graphics;
  private astrolabeSprite!: Phaser.GameObjects.Image;
  private astrolabeBadge!: Phaser.GameObjects.Container;
  private astrolabeBadgeText!: Phaser.GameObjects.Text;
  private courtyardBtn!: Phaser.GameObjects.Container;
  private courtyardBtnLabel!: Phaser.GameObjects.Text;
  private visitorBtn!: Phaser.GameObjects.Container;

  private millContainer!: Phaser.GameObjects.Container;
  private millSprite!: Phaser.GameObjects.Image;
  private millLabel!: Phaser.GameObjects.Text;
  private pressBtn!: Phaser.GameObjects.Container;
  private pressBtnLabel!: Phaser.GameObjects.Text;
  private millModalBtn!: Phaser.GameObjects.Container;

  private selectedScrollId: string | null = null;
  private draggingScrollId: string | null = null;
  private dragPointerPos = { x: 0, y: 0 };
  private animTime = 0;

  private dustParticles: Array<{
    circle: Phaser.GameObjects.Arc;
    vx: number;
    vy: number;
    phase: number;
  }> = [];

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'HallScene' });
  }

  configure(sim: HallSimulation, sfx: SoundController, cb: HallSceneCallbacks): void {
    this.sim = sim;
    this.sfx = sfx;
    this.cb = cb;
  }

  preload(): void {
    this.load.image('hall_bg', 'assets/backgrounds/hall_bg.png');
    this.load.image('scholar_greek', 'assets/sprites/scholar_greek.png');
    this.load.image('scholar_indian', 'assets/sprites/scholar_indian.png');
    this.load.image('scholar_persian', 'assets/sprites/scholar_persian.png');
    this.load.image('scholar_arab', 'assets/sprites/scholar_arab.png');
    this.load.image('paper_mill', 'assets/sprites/paper_mill.png');
    this.load.image('astrolabe_pedestal', 'assets/sprites/astrolabe_pedestal.png');
    this.load.image('scroll_icon', 'assets/sprites/scroll_icon.png');
  }

  create(): void {
    this.selectedScrollId = null;
    this.draggingScrollId = null;
    this.scrollCards = [];
    this.dustParticles = [];

    // Background
    this.bgImage = this.add.image(0, 0, 'hall_bg').setOrigin(0.5, 0.5).setDepth(0);

    // Subtle warm sunbeam dust motes
    for (let i = 0; i < 18; i++) {
      const c = this.add
        .circle(
          Phaser.Math.Between(40, Math.max(80, this.scale.width - 40)),
          Phaser.Math.Between(60, Math.max(120, this.scale.height - 60)),
          Phaser.Math.FloatBetween(1.8, 3.6),
          0xffe6a3,
          Phaser.Math.FloatBetween(0.18, 0.45)
        )
        .setDepth(2);
      this.dustParticles.push({
        circle: c,
        vx: Phaser.Math.FloatBetween(-5, 9),
        vy: Phaser.Math.FloatBetween(-6, -14),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Dry season desert-amber wash
    this.dryOverlay = this.add
      .rectangle(0, 0, this.scale.width, this.scale.height, 0xd97a2b, 0)
      .setOrigin(0, 0)
      .setDepth(3);

    // 4 Translation Desks
    this.buildDesks();

    // Lower Courtyard Stations
    this.buildArchivePanel();
    this.buildAstrolabeStation();
    this.buildPaperMillStation();

    // Drag tether graphics
    this.tetherGfx = this.add.graphics().setDepth(30);

    // Pointer drag/drop handlers
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.dragPointerPos.x = pointer.x;
      this.dragPointerPos.y = pointer.y;
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (this.draggingScrollId) {
        this.finishScrollDrag(pointer.x, pointer.y);
      }
    });

    // Listen to simulation events for juicy feedback
    this.bindSimEvents();

    // Initial layout & resize subscription
    this.layoutAll(this.scale.width, this.scale.height);
    this.rebuildScrollCards();

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutAll(gameSize.width, gameSize.height);
      this.rebuildScrollCards();
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      this.unbindSimEvents();
    });
  }

  private simListeners: Array<{ event: string; fn: (...args: any[]) => void }> = [];

  private onSim(event: string, fn: (...args: any[]) => void): void {
    this.sim.on(event, fn);
    this.simListeners.push({ event, fn });
  }

  private unbindSimEvents(): void {
    for (const l of this.simListeners) {
      this.sim.off(l.event, l.fn);
    }
    this.simListeners = [];
  }

  private bindSimEvents(): void {
    this.unbindSimEvents();

    this.onSim('scrollArrived', () => {
      this.rebuildScrollCards();
    });

    this.onSim('manuscriptAssigned', ({ deskTradition }: { deskTradition: Tradition }) => {
      this.sfx.play('quill', { jitter: 0.08 });
      this.rebuildScrollCards();
      const dv = this.deskVisuals[deskTradition];
      if (dv) {
        this.spawnGoldBurst(dv.container.x, dv.container.y - 50, TRADITION_META[deskTradition].accentInt, 10);
      }
    });

    this.onSim(
      'translationCompleted',
      ({ deskTradition, earned, smudged }: { deskTradition: Tradition; earned: number; smudged: boolean }) => {
        this.sfx.play('complete');
        const dv = this.deskVisuals[deskTradition];
        if (dv) {
          this.spawnGoldBurst(dv.container.x, dv.container.y - 60, smudged ? 0xf4a261 : 0xffe08a, 18);
          this.spawnFloatingText(
            dv.container.x,
            dv.container.y - 90,
            smudged ? `+${earned} KP (Smudged)` : `+${earned} KP • +1 Codex!`,
            smudged ? '#f4a261' : '#ffe08a'
          );
        }
      }
    );

    this.onSim('debateStarted', ({ deskTradition }: { deskTradition: Tradition }) => {
      this.sfx.play('alert');
      const dv = this.deskVisuals[deskTradition];
      if (dv) {
        this.spawnFloatingText(dv.container.x, dv.container.y - 110, 'Scholarly Debate!', '#ffb74d');
      }
    });

    this.onSim('debateResolved', ({ deskTradition, bonusKnowledge }: { deskTradition: Tradition; bonusKnowledge: number }) => {
      this.sfx.play('complete');
      const dv = this.deskVisuals[deskTradition];
      if (dv) {
        this.spawnGoldBurst(dv.container.x, dv.container.y - 65, 0x33b5ad, 14);
        this.spawnFloatingText(dv.container.x, dv.container.y - 95, `+${bonusKnowledge} KP • Restored!`, '#70f0ce');
      }
    });

    this.onSim('paperPressed', ({ gained }: { gained: number }) => {
      this.sfx.play('press');
      if (this.millContainer) {
        this.spawnGoldBurst(this.millContainer.x, this.millContainer.y - 55, 0xf7eed6, 12);
        this.spawnFloatingText(this.millContainer.x, this.millContainer.y - 95, `+${gained} Paper!`, '#f7eed6');
      }
    });

    this.onSim('pactDelivered', ({ delivered }: { delivered: number }) => {
      if (this.millContainer) {
        this.spawnFloatingText(this.millContainer.x, this.millContainer.y - 115, `Pact: +${delivered} Paper`, '#a8e0dc');
      }
    });

    this.onSim('breakthroughUnlocked', (def: { title: string }) => {
      this.sfx.play('breakthrough');
      if (this.astrolabeContainer) {
        this.spawnGoldBurst(this.astrolabeContainer.x, this.astrolabeContainer.y - 65, 0xffe08a, 32);
        this.spawnFloatingText(this.astrolabeContainer.x, this.astrolabeContainer.y - 115, `Breakthrough: ${def.title}!`, '#ffe08a');
      }
    });

    this.onSim('visitorArrived', () => {
      this.sfx.play('alert', { rate: 1.15 });
      if (this.astrolabeContainer) {
        this.spawnFloatingText(this.astrolabeContainer.x, this.astrolabeContainer.y - 105, 'Visiting Scholar Arrived!', '#ffe08a');
      }
    });

    this.onSim('stateChanged', () => {
      this.rebuildScrollCards();
    });
  }

  private buildDesks(): void {
    for (const t of TRADITIONS) {
      const meta = TRADITION_META[t];
      const container = this.add.container(0, 0).setDepth(10);

      const archGlow = this.add.graphics();
      const sprite = this.add.image(0, 0, meta.spriteKey).setOrigin(0.5, 0.96);

      const hitZone = this.add
        .zone(0, -60, 145, 165)
        .setInteractive({ useHandCursor: true });

      hitZone.on('pointerdown', () => {
        this.sfx.unlockAndStartBgm();
        const desk = this.sim.desks[t];
        if (desk.debate) {
          this.sfx.play('click');
          this.cb.onOpenDebate(t);
          return;
        }
        if (this.selectedScrollId) {
          const res = this.sim.assignManuscript(this.selectedScrollId, t);
          if (res.ok) {
            this.selectedScrollId = null;
          } else if (res.reason) {
            this.sfx.play('alert', { volume: 0.45 });
            this.cb.onToast(res.reason);
          }
        } else if (desk.waitingForPaper) {
          this.cb.onOpenPaperMill();
        }
      });

      const namePlate = this.add.graphics();
      const nameText = this.add
        .text(0, 11, meta.deskName, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#f7eed6',
        })
        .setOrigin(0.5, 0.5);

      const staminaBg = this.add.rectangle(0, 27, 94, 8, 0x0b1a2b).setStrokeStyle(1, 0xe6b85c, 0.8);
      const staminaFill = this.add.rectangle(-46, 27, 92, 6, 0x33b5ad).setOrigin(0, 0.5);

      const progressBg = this.add
        .rectangle(0, 39, 94, 7, 0x0b1a2b)
        .setStrokeStyle(1, 0xffe08a, 0.8)
        .setVisible(false);
      const progressFill = this.add
        .rectangle(-46, 39, 0, 5, 0xffe08a)
        .setOrigin(0, 0.5)
        .setVisible(false);

      // Rest toggle button
      const restBtn = this.add.container(0, 56);
      const restBg = this.add.graphics();
      const restLabel = this.add
        .text(0, 0, 'Rest', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#ffe08a',
        })
        .setOrigin(0.5, 0.5);
      restBtn.add([restBg, restLabel]);
      restBtn.setSize(68, 26).setInteractive({ useHandCursor: true });
      restBtn.on('pointerdown', (_p: any, _x: any, _y: any, ev: Phaser.Types.Input.EventData) => {
        ev.stopPropagation();
        this.sfx.unlockAndStartBgm();
        this.sfx.play('click');
        this.sim.toggleRest(t);
      });

      // Floating alert chip (Debate / Need Paper / Fatigued)
      const alertChip = this.add.container(0, -135).setVisible(false);
      const alertBg = this.add.graphics();
      const alertText = this.add
        .text(0, 0, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#1b1106',
        })
        .setOrigin(0.5, 0.5);
      alertChip.add([alertBg, alertText]);
      alertChip.setSize(120, 30).setInteractive({ useHandCursor: true });
      alertChip.on('pointerdown', (_p: any, _x: any, _y: any, ev: Phaser.Types.Input.EventData) => {
        ev.stopPropagation();
        this.sfx.unlockAndStartBgm();
        this.sfx.play('click');
        const d = this.sim.desks[t];
        if (d.debate) {
          this.cb.onOpenDebate(t);
        } else if (d.waitingForPaper) {
          this.cb.onOpenPaperMill();
        } else {
          this.sim.toggleRest(t);
        }
      });

      container.add([
        archGlow,
        sprite,
        hitZone,
        namePlate,
        nameText,
        staminaBg,
        staminaFill,
        progressBg,
        progressFill,
        restBtn,
        alertChip,
      ]);

      this.deskVisuals[t] = {
        tradition: t,
        container,
        archGlow,
        sprite,
        hitZone,
        namePlate,
        nameText,
        staminaBg,
        staminaFill,
        progressBg,
        progressFill,
        restBtn,
        restBg,
        restLabel,
        alertChip,
        alertBg,
        alertText,
        baseY: 0,
        baseScale: 0.42,
      };
    }
  }

  private buildArchivePanel(): void {
    this.archivePanel = this.add.container(0, 0).setDepth(14);
    this.archiveBg = this.add.graphics();
    this.archiveTitle = this.add
      .text(0, 0, 'ENTRANCE ARCHIVE • Drag or Tap Scrolls', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffe08a',
      })
      .setOrigin(0.5, 0.5);
    this.archivePanel.add([this.archiveBg, this.archiveTitle]);
  }

  private buildAstrolabeStation(): void {
    this.astrolabeContainer = this.add.container(0, 0).setDepth(13);
    this.astrolabeAura = this.add.graphics();
    this.astrolabeSprite = this.add
      .image(0, 0, 'astrolabe_pedestal')
      .setOrigin(0.5, 0.96)
      .setInteractive({ useHandCursor: true });

    this.astrolabeSprite.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.cb.onOpenBreakthroughs();
    });

    // Combine / Grand Hall badge above astrolabe
    this.astrolabeBadge = this.add.container(0, -125);
    const badgeBg = this.add.graphics();
    badgeBg.fillStyle(0x102a46, 0.94);
    badgeBg.lineStyle(2, 0xe6b85c, 1);
    badgeBg.fillRoundedRect(-68, -14, 136, 28, 10);
    badgeBg.strokeRoundedRect(-68, -14, 136, 28, 10);
    this.astrolabeBadgeText = this.add
      .text(0, 0, 'Grand Hall', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffe08a',
      })
      .setOrigin(0.5, 0.5);
    this.astrolabeBadge.add([badgeBg, this.astrolabeBadgeText]);
    this.astrolabeBadge.setSize(136, 28).setInteractive({ useHandCursor: true });
    this.astrolabeBadge.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.cb.onOpenBreakthroughs();
    });

    // Courtyard Workshop Test Theory button
    this.courtyardBtn = this.makePillButton(0, 18, 126, 30, 0x1a5e63, 'Test Theory', () => {
      if (this.sim.screen !== 'playing') return;
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.cb.onOpenCourtyard();
    });
    this.courtyardBtnLabel = this.courtyardBtn.getAt(1) as Phaser.GameObjects.Text;

    // Visiting Scholar button (shown only when visitor present)
    this.visitorBtn = this.makePillButton(0, -160, 146, 30, 0xc98f2e, 'Visiting Scholar!', () => {
      if (this.sim.screen !== 'playing') return;
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.cb.onOpenVisitor();
    }).setVisible(false);

    this.astrolabeContainer.add([
      this.astrolabeAura,
      this.astrolabeSprite,
      this.astrolabeBadge,
      this.courtyardBtn,
      this.visitorBtn,
    ]);
  }

  private buildPaperMillStation(): void {
    this.millContainer = this.add.container(0, 0).setDepth(13);
    this.millSprite = this.add
      .image(0, 0, 'paper_mill')
      .setOrigin(0.5, 0.96)
      .setInteractive({ useHandCursor: true });

    this.millSprite.on('pointerdown', () => {
      if (this.sim.screen !== 'playing') return;
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.cb.onOpenPaperMill();
    });

    const titleBg = this.add.graphics();
    titleBg.fillStyle(0x102a46, 0.92);
    titleBg.lineStyle(1.5, 0xe6b85c, 0.95);
    titleBg.fillRoundedRect(-72, -138, 144, 26, 8);
    titleBg.strokeRoundedRect(-72, -138, 144, 26, 8);

    this.millLabel = this.add
      .text(0, -125, 'Samarkand Mill', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#ffe08a',
      })
      .setOrigin(0.5, 0.5);

    this.pressBtn = this.makePillButton(-42, 18, 90, 30, 0xc98f2e, 'Press +6', () => {
      if (this.sim.screen !== 'playing') return;
      this.sfx.unlockAndStartBgm();
      const res = this.sim.pressPaper();
      if (!res.ok && res.reason) {
        this.sfx.play('alert', { volume: 0.4 });
        this.cb.onToast(res.reason);
        this.cb.onOpenPaperMill();
      }
    });
    this.pressBtnLabel = this.pressBtn.getAt(1) as Phaser.GameObjects.Text;

    this.millModalBtn = this.makePillButton(48, 18, 84, 30, 0x16395c, 'Mill & Pacts', () => {
      if (this.sim.screen !== 'playing') return;
      this.sfx.unlockAndStartBgm();
      this.sfx.play('click');
      this.cb.onOpenPaperMill();
    });

    this.millContainer.add([
      this.millSprite,
      titleBg,
      this.millLabel,
      this.pressBtn,
      this.millModalBtn,
    ]);
  }

  private makePillButton(
    x: number,
    y: number,
    w: number,
    h: number,
    fillColor: number,
    label: string,
    onClick: () => void
  ): Phaser.GameObjects.Container {
    const c = this.add.container(x, y);
    const g = this.add.graphics();
    g.fillStyle(fillColor, 0.96);
    g.lineStyle(1.5, 0xffe08a, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 9);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 9);

    const textColor = fillColor === 0xc98f2e ? '#1c1207' : '#f7eed6';
    const txt = this.add
      .text(0, 0, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12.5px',
        fontStyle: 'bold',
        color: textColor,
      })
      .setOrigin(0.5, 0.5);

    c.add([g, txt]);
    c.setSize(w, h).setInteractive({ useHandCursor: true });
    c.on('pointerdown', (_p: any, _lx: any, _ly: any, ev: Phaser.Types.Input.EventData) => {
      ev.stopPropagation();
      onClick();
    });
    return c;
  }

  private layoutAll(w: number, h: number): void {
    // Cover-fit background
    const bgScale = Math.max(w / 2048, h / 1024);
    this.bgImage.setPosition(w / 2, h / 2).setScale(bgScale);
    this.dryOverlay.setSize(w, h);

    const compact = h < 500 || w < 860;
    const deskY = compact ? h * 0.51 : h * 0.54;
    const stationY = compact ? h * 0.90 : h * 0.91;

    // Uniform scale derived from opaque body height (~315px)
    const targetDeskHeight = Phaser.Math.Clamp(h * (compact ? 0.27 : 0.25), 95, 168);
    const spriteScale = targetDeskHeight / 315;

    const leftPad = Math.max(70, w * 0.14);
    const rightPad = w - leftPad;
    const stepX = (rightPad - leftPad) / 3;

    TRADITIONS.forEach((t, idx) => {
      const dv = this.deskVisuals[t];
      const dx = leftPad + stepX * idx;
      dv.container.setPosition(dx, deskY);
      dv.baseY = deskY;
      dv.baseScale = spriteScale;
      dv.sprite.setScale(spriteScale);

      const meta = TRADITION_META[t];
      dv.namePlate.clear();
      dv.namePlate.fillStyle(meta.colorInt, 0.92);
      dv.namePlate.lineStyle(1.5, 0xe6b85c, 1);
      dv.namePlate.fillRoundedRect(-52, 0, 104, 22, 7);
      dv.namePlate.strokeRoundedRect(-52, 0, 104, 22, 7);

      dv.restBg.clear();
      dv.restBg.fillStyle(0x122c4a, 0.92);
      dv.restBg.lineStyle(1.2, 0xe6b85c, 0.9);
      dv.restBg.fillRoundedRect(-34, -12, 68, 24, 7);
      dv.restBg.strokeRoundedRect(-34, -12, 68, 24, 7);

      dv.alertChip.setPosition(0, -targetDeskHeight - 10);
    });

    // Bottom-left Entrance Archive tray
    const trayW = Phaser.Math.Clamp(w * 0.38, 260, 440);
    const trayH = compact ? 92 : 112;
    const trayX = Math.max(trayW / 2 + 14, w * 0.23);
    const trayY = stationY - trayH / 2 + 12;

    this.archivePanel.setPosition(trayX, trayY);
    this.archiveBg.clear();
    this.archiveBg.fillStyle(0x0d223a, 0.88);
    this.archiveBg.lineStyle(2, 0xe6b85c, 0.95);
    this.archiveBg.fillRoundedRect(-trayW / 2, -trayH / 2, trayW, trayH, 12);
    this.archiveBg.strokeRoundedRect(-trayW / 2, -trayH / 2, trayW, trayH, 12);
    this.archiveTitle.setPosition(0, -trayH / 2 + 13);
    this.archivePanel.setData('trayW', trayW);
    this.archivePanel.setData('trayH', trayH);

    // Bottom-center Grand Hall Astrolabe (centered over floor star medallion)
    const astroScale = spriteScale * 0.88;
    this.astrolabeContainer.setPosition(w * 0.54, stationY - 10);
    this.astrolabeSprite.setScale(astroScale);
    const astroH = 318 * astroScale;
    this.astrolabeBadge.setPosition(0, -astroH - 8);
    this.visitorBtn.setPosition(0, -astroH - 42);

    // Bottom-right Samarkand Paper Mill
    const millScale = spriteScale * 0.94;
    this.millContainer.setPosition(w * 0.84, stationY - 12);
    this.millSprite.setScale(millScale);
  }

  private rebuildScrollCards(): void {
    for (const c of this.scrollCards) {
      c.container.destroy();
    }
    this.scrollCards = [];

    if (!this.archivePanel) return;
    const trayW = (this.archivePanel.getData('trayW') as number) || 340;
    const trayH = (this.archivePanel.getData('trayH') as number) || 104;
    const slotCount = 4;
    const cardW = Math.floor((trayW - 26) / slotCount) - 4;
    const cardH = trayH - 30;
    const startX = -trayW / 2 + 13 + cardW / 2;

    this.sim.queue.forEach((ms, idx) => {
      const meta = TRADITION_META[ms.tradition];
      const cx = this.archivePanel.x + startX + idx * (cardW + 4);
      const cy = this.archivePanel.y + 10;

      const container = this.add.container(cx, cy).setDepth(20);
      const bg = this.add.graphics();
      const icon = this.add.image(0, -10, 'scroll_icon').setScale(Math.min(0.18, cardH / 420));

      const tagBg = this.add.graphics();
      tagBg.fillStyle(meta.colorInt, 0.96);
      tagBg.fillRoundedRect(-cardW / 2 + 4, 8, cardW - 8, 17, 5);

      const tagText = this.add
        .text(0, 16.5, meta.label.toUpperCase(), {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '10.5px',
          fontStyle: 'bold',
          color: '#ffffff',
        })
        .setOrigin(0.5, 0.5);

      const titleText = this.add
        .text(0, 31, ms.topic, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '10px',
          color: '#241a10',
        })
        .setOrigin(0.5, 0.5);

      container.add([bg, icon, tagBg, tagText, titleText]);
      container.setSize(cardW, cardH).setInteractive({ useHandCursor: true });

      container.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        this.sfx.unlockAndStartBgm();
        this.sfx.play('parchment');
        this.selectedScrollId = ms.id;
        this.draggingScrollId = ms.id;
        this.dragPointerPos.x = pointer.x;
        this.dragPointerPos.y = pointer.y;
        container.setDepth(35);
      });

      this.scrollCards.push({
        manuscript: ms,
        container,
        bg,
        icon,
        tagBg,
        tagText,
        titleText,
        homeX: cx,
        homeY: cy,
      });
    });
  }

  private finishScrollDrag(px: number, py: number): void {
    const id = this.draggingScrollId;
    this.draggingScrollId = null;
    if (!id) return;

    // Find closest desk within drop radius
    let bestTradition: Tradition | null = null;
    let bestDist = 115;
    for (const t of TRADITIONS) {
      const dv = this.deskVisuals[t];
      const dist = Phaser.Math.Distance.Between(px, py, dv.container.x, dv.container.y - 55);
      if (dist < bestDist) {
        bestDist = dist;
        bestTradition = t;
      }
    }

    if (bestTradition) {
      const res = this.sim.assignManuscript(id, bestTradition);
      if (res.ok) {
        this.selectedScrollId = null;
      } else if (res.reason) {
        this.sfx.play('alert', { volume: 0.45 });
        this.cb.onToast(res.reason);
      }
    }

    // Snap remaining cards home
    for (const c of this.scrollCards) {
      c.container.setPosition(c.homeX, c.homeY).setDepth(20);
    }
  }

  selectFirstScroll(): boolean {
    if (this.sim.queue.length === 0) return false;
    this.selectedScrollId = this.sim.queue[0].id;
    return true;
  }

  private spawnGoldBurst(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Phaser.Math.FloatBetween(-0.2, 0.2);
      const speed = Phaser.Math.FloatBetween(35, 110);
      const p = this.add.circle(x, y, Phaser.Math.FloatBetween(2.5, 5), color, 0.95).setDepth(40);
      this.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * speed,
        y: y + Math.sin(angle) * speed - 18,
        alpha: 0,
        scale: 0.2,
        duration: Phaser.Math.Between(480, 820),
        ease: 'Cubic.easeOut',
        onComplete: () => p.destroy(),
      });
    }
  }

  private spawnFloatingText(x: number, y: number, message: string, color: string): void {
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        stroke: '#0d1b2a',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(45);

    this.tweens.add({
      targets: txt,
      y: y - 42,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    // Advance deterministic simulation
    this.sim.step(dt);

    // Ambient sunbeam dust motes
    for (const d of this.dustParticles) {
      d.circle.x += (d.vx + Math.sin(this.animTime + d.phase) * 4) * dt;
      d.circle.y += d.vy * dt;
      if (d.circle.y < 30) {
        d.circle.y = this.scale.height - 20;
        d.circle.x = Phaser.Math.Between(30, Math.max(60, this.scale.width - 30));
      }
      if (d.circle.x < 10) d.circle.x = this.scale.width - 10;
      if (d.circle.x > this.scale.width - 10) d.circle.x = 10;
    }

    // Dry season golden-amber atmospheric tint
    const targetDryAlpha = this.sim.getSeason() === 'dry' ? 0.14 : 0;
    this.dryOverlay.alpha += (targetDryAlpha - this.dryOverlay.alpha) * Math.min(1, dt * 3);

    // Selected scroll tradition (for matching arch highlight)
    const activeScroll = this.sim.queue.find((m) => m.id === this.selectedScrollId);

    // Update 4 Translation Desks
    for (const t of TRADITIONS) {
      const desk = this.sim.desks[t];
      const dv = this.deskVisuals[t];
      const meta = TRADITION_META[t];

      // Subtle scholar life animation
      if (desk.activeManuscript && !desk.waitingForPaper && !desk.resting && !desk.debate) {
        const bob = Math.sin(this.animTime * 6.5 + TRADITIONS.indexOf(t)) * 0.018;
        dv.sprite.setScale(dv.baseScale * (1 + bob * 0.5), dv.baseScale * (1 - bob));
      } else if (desk.resting) {
        dv.sprite.setScale(dv.baseScale * 0.98, dv.baseScale * 0.96);
      } else {
        const idle = Math.sin(this.animTime * 2.1 + TRADITIONS.indexOf(t)) * 0.008;
        dv.sprite.setScale(dv.baseScale, dv.baseScale * (1 + idle));
      }

      // Highlight arch if matching scroll is selected/dragged
      dv.archGlow.clear();
      if (activeScroll && activeScroll.tradition === t && !desk.activeManuscript && !desk.debate) {
        const pulse = 0.45 + 0.35 * Math.sin(this.animTime * 7);
        dv.archGlow.fillStyle(meta.accentInt, pulse * 0.25);
        dv.archGlow.lineStyle(3, 0xffe08a, pulse);
        dv.archGlow.fillRoundedRect(-72, -148, 144, 152, 24);
        dv.archGlow.strokeRoundedRect(-72, -148, 144, 152, 24);
      } else if (this.sim.inspiredTimer > 0) {
        dv.archGlow.lineStyle(2, 0xffe08a, 0.45);
        dv.archGlow.strokeRoundedRect(-68, -144, 136, 146, 22);
      }

      // Stamina bar
      const ratio = Phaser.Math.Clamp(desk.stamina / 100, 0, 1);
      dv.staminaFill.width = 92 * ratio;
      dv.staminaFill.fillColor = ratio > 0.55 ? 0x33b5ad : ratio > 0.3 ? 0xe6b85c : 0xd94848;

      // Translation progress bar
      if (desk.activeManuscript) {
        dv.progressBg.setVisible(true);
        dv.progressFill.setVisible(true);
        dv.progressFill.width = 92 * Phaser.Math.Clamp(desk.progress, 0, 1);
      } else {
        dv.progressBg.setVisible(false);
        dv.progressFill.setVisible(false);
      }

      // Rest button label
      dv.restLabel.setText(desk.resting ? 'Resume' : 'Rest');

      // Alert chip (Debate / Need Paper / Fatigued / Resting)
      if (desk.debate) {
        this.showDeskAlert(dv, 'Debate! Mediate', 0xffc857, '#1b1106');
      } else if (desk.waitingForPaper) {
        this.showDeskAlert(dv, 'Need Paper!', 0xe76f51, '#ffffff');
      } else if (desk.resting) {
        this.showDeskAlert(dv, 'Resting...', 0x2a9d8f, '#ffffff');
      } else if (desk.stamina < 30 && desk.activeManuscript) {
        this.showDeskAlert(dv, 'Fatigued! Rest', 0xd94848, '#ffffff');
      } else {
        dv.alertChip.setVisible(false);
      }
    }

    // Update Scroll Cards & Drag Tether
    this.tetherGfx.clear();
    for (const c of this.scrollCards) {
      const isSelected = c.manuscript.id === this.selectedScrollId;
      const isDragging = c.manuscript.id === this.draggingScrollId;
      const w = c.container.width;
      const h = c.container.height;

      c.bg.clear();
      c.bg.fillStyle(0xf7eed6, 0.96);
      c.bg.lineStyle(isSelected ? 3 : 1.5, isSelected ? 0xffe08a : 0x9c742b, 1);
      c.bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
      c.bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);

      if (isDragging) {
        c.container.setPosition(this.dragPointerPos.x, this.dragPointerPos.y);
        const targetDesk = this.deskVisuals[c.manuscript.tradition];
        if (targetDesk) {
          this.tetherGfx.lineStyle(3, 0xffe08a, 0.7);
          this.tetherGfx.beginPath();
          this.tetherGfx.moveTo(this.dragPointerPos.x, this.dragPointerPos.y);
          this.tetherGfx.lineTo(targetDesk.container.x, targetDesk.container.y - 55);
          this.tetherGfx.strokePath();
        }
      }
    }

    // Astrolabe Breakthrough glow & badges
    const readyCount = this.sim.getReadyBreakthroughs().length;
    this.astrolabeAura.clear();
    if (readyCount > 0) {
      const p = 0.4 + 0.35 * Math.sin(this.animTime * 5.5);
      this.astrolabeAura.fillStyle(0xffe08a, p * 0.25);
      this.astrolabeAura.lineStyle(3, 0xffe08a, p);
      this.astrolabeAura.fillCircle(0, -64, 58);
      this.astrolabeAura.strokeCircle(0, -64, 58);
      this.astrolabeBadgeText.setText(`Combine! (${readyCount})`);
    } else {
      this.astrolabeBadgeText.setText(`Grand Hall (${this.sim.unlockedBreakthroughs.size}/6)`);
    }

    if (this.sim.courtyardCooldown > 0) {
      this.courtyardBtnLabel.setText(`Workshop (${Math.ceil(this.sim.courtyardCooldown)}s)`);
    } else if (this.sim.inspiredTimer > 0) {
      this.courtyardBtnLabel.setText(`Inspired! ${Math.ceil(this.sim.inspiredTimer)}s`);
    } else {
      this.courtyardBtnLabel.setText('Test Theory');
    }

    this.visitorBtn.setVisible(Boolean(this.sim.activeVisitor));
    if (this.sim.activeVisitor) {
      this.visitorBtn.scale = 1 + 0.04 * Math.sin(this.animTime * 6);
    }

    // Paper Mill live label
    this.pressBtnLabel.setText(`Press +${this.sim.getPaperPerPress()}`);
    this.millLabel.setText(
      `Mill • ${this.sim.paper} Paper${this.sim.tradePacts > 0 ? ` • ${this.sim.tradePacts}P` : ''}`
    );
  }

  private showDeskAlert(dv: DeskVisual, label: string, bgHex: number, textHex: string): void {
    dv.alertChip.setVisible(true);
    dv.alertText.setText(label).setColor(textHex);
    const w = Math.max(96, dv.alertText.width + 20);
    dv.alertBg.clear();
    dv.alertBg.fillStyle(bgHex, 0.96);
    dv.alertBg.lineStyle(1.5, 0xfff3c4, 1);
    dv.alertBg.fillRoundedRect(-w / 2, -14, w, 28, 9);
    dv.alertBg.strokeRoundedRect(-w / 2, -14, w, 28, 9);
    dv.alertChip.setSize(w, 28);
    dv.alertChip.y = -dv.baseScale * 315 - 12 + Math.sin(this.animTime * 6) * 2.5;
  }
}
