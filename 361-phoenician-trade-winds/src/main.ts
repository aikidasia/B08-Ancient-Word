import Phaser from 'phaser';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { SeaScene } from './scenes/SeaScene';
import { gameAudio } from './systems/audio';
import { gameBus } from './systems/events';
import { WeatherKind } from './types';
import { HudController } from './ui/hud';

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
  // Wait for local OFL Spectral fonts before rendering Canvas text
  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => {});
  }

  // Preload audio buffers
  void gameAudio.init();

  // Mount DOM HUD controller
  new HudController();

  const bestSilverSaved = await loadState<number>('best_silver', 180);

  const seaScene = new SeaScene();

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#0e3b5c',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: '100%',
      height: '100%',
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat,
    },
    scene: [seaScene],
  });

  // Handle WebGL context loss cleanly
  game.events.once(Phaser.Core.Events.READY, () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (ev) => {
        ev.preventDefault();
      });
    }
  });

  gameBus.on('scene-ready', () => {
    seaScene.bestSilver = Math.max(seaScene.bestSilver, Number.isFinite(bestSilverSaved) ? bestSilverSaved : 180);
  });

  registerAutoSave(
    () => ({
      best_silver: Math.max(seaScene.bestSilver, seaScene.silver),
    }),
    { intervalMs: 12000 }
  );

  gameBus.on('game-ended', ({ snapshot }) => {
    void saveState('best_silver', Math.max(snapshot.bestSilver, snapshot.silver));
  });

  // Expose typed window.game handle for deterministic playtesting
  window.game = {
    get state() {
      const snap = seaScene.buildSnapshot();
      const mappedScreen =
        snap.screen === 'title'
          ? 'title'
          : snap.screen === 'gameover'
            ? 'gameover'
            : 'playing';
      return {
        screen: mappedScreen,
        score: snap.silver + snap.carthageTier * 250 + snap.alphabetPorts.length * 100,
        lives: snap.hull > 0 ? 1 : 0,
        player: {
          x: snap.playerX,
          y: snap.playerY,
          hull: snap.hull,
          silver: snap.silver,
          cargoWeight: snap.cargoWeight,
        },
        carthageTier: snap.carthageTier,
        alphabetCount: snap.alphabetPorts.length,
        weather: snap.weather,
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        seaScene.stepSimulation(dt);
      }
    },
    pause() {
      game.scene.pause('SeaScene');
    },
    resume() {
      game.scene.resume('SeaScene');
    },
    dockNearest() {
      return seaScene.dockNearest();
    },
    setWeather(kind: WeatherKind) {
      seaScene.weather = kind;
      seaScene.weatherTimer = 18;
      seaScene.stepSimulation(0.016);
    },
  };
}

void boot();
