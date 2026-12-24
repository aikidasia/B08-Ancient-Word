import Phaser from 'phaser';
import { GameAudio } from './audio';
import { TownScene } from './scenes/TownScene';
import { TownSimulation } from './simulation';
import { HudController } from './ui';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as any)?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (this: any, ctx: any, go: any, el: any) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const sim = new TownSimulation();
  const audio = new GameAudio();
  audio.preload().catch(() => {});

  const townScene = new TownScene();
  const hud = new HudController(sim, townScene, audio);
  townScene.bindSimulation(sim, (tile) => hud.onTileSelected(tile));

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0f1c2e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat,
    },
    scene: [townScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting and inspection
  const syncWindowState = () => {
    const snap = sim.getSnapshot();
    window.game = {
      state: {
        screen: snap.screen,
        score: snap.score,
        lives: snap.publicHealth,
        treasury: snap.treasury,
        textileOutput: snap.textileOutput,
        airQuality: snap.airQuality,
        publicHealth: snap.publicHealth,
        workerMorale: snap.workerMorale,
        year: snap.year,
        player: { x: 0, y: 0 },
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        syncWindowState();
      },
      pause() {
        sim.setSpeed(0);
      },
      resume() {
        sim.setSpeed(1);
      },
      start() {
        audio.unlockAndStartBgm();
        sim.startGame();
      },
      restart() {
        sim.resetWorld('playing');
      },
    };
  };

  sim.on('stateChanged', syncWindowState);
  syncWindowState();
}

boot();
