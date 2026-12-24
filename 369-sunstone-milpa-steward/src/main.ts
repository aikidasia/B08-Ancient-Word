import Phaser from 'phaser';
import { GameAudio } from './audio';
import { WorldScene } from './scenes/WorldScene';
import { OBSERVATORY_POS, Simulation } from './simulation';
import { HudController } from './ui/HudController';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => unknown } })?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite') as
    | { _renderOptions: { wrapFrame: boolean } }
    | undefined;
  const texturer = nodes?.getNode?.('TexturerTileSprite') as
    | {
        _hwRepeatPatched?: boolean;
        run: (ctx: unknown, go: { isCropped?: boolean }, el: unknown) => void;
        frame?: {
          source?: { glTexture?: { wrapS?: number; wrapT?: number } };
          u0: number;
          v0: number;
          u1: number;
          v1: number;
        };
        uvMatrix: { quad: number[] };
      }
    | undefined;

  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (ctx, go, el) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f &&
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
    await document.fonts.ready.catch(() => {});
  }

  const sim = new Simulation();
  const audio = new GameAudio();
  audio.preload().catch(() => {});

  const worldScene = new WorldScene();
  const hud = new HudController(sim, audio, () => {
    worldScene.updateCameraLayout();
  });
  worldScene.bindExternal(sim, hud, audio);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#132117',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat,
    },
    scene: [worldScene],
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    canvas?.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      sim.paused = true;
    });
    canvas?.addEventListener('webglcontextrestored', () => {
      sim.paused = false;
    });
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      if (sim.screen === 'playing') {
        e.preventDefault();
        sim.togglePause();
        hud.render(sim.getSnapshot(), true);
      }
    } else if (e.key === '1') {
      if (sim.screen === 'playing') {
        sim.setSpeed(1);
        hud.render(sim.getSnapshot(), true);
      }
    } else if (e.key === '2') {
      if (sim.screen === 'playing') {
        sim.setSpeed(2);
        hud.render(sim.getSnapshot(), true);
      }
    } else if (e.key === '3' || e.key === '4') {
      if (sim.screen === 'playing') {
        sim.setSpeed(4);
        hud.render(sim.getSnapshot(), true);
      }
    } else if (e.key === 'm' || e.key === 'M') {
      const muted = audio.toggleMute();
      const btn = document.getElementById('btn-mute');
      if (btn) btn.textContent = muted ? 'Muted' : 'SFX On';
    } else if (e.key === 'r' || e.key === 'R') {
      if (sim.screen === 'playing') {
        sim.toggleWaterRationing();
        hud.render(sim.getSnapshot(), true);
      }
    }
  });

  // Expose deterministic window.game handle for automated playtests
  window.game = {
    get state() {
      const snap = sim.getSnapshot();
      return {
        screen: snap.screen,
        score: snap.score,
        lives: snap.population,
        population: snap.population,
        food: snap.food,
        water: snap.reservoirWater + snap.chultunWater,
        day: snap.calendar.totalDay,
        year: snap.calendar.year,
        player: { x: OBSERVATORY_POS.x, y: OBSERVATORY_POS.y },
      };
    },
    sim(seconds: number) {
      sim.advanceBySecondsDeterministic(seconds);
      const snap = sim.getSnapshot();
      hud.syncScreenVisibility(snap);
      hud.render(snap, true);
    },
    pause() {
      sim.paused = true;
      hud.render(sim.getSnapshot(), true);
    },
    resume() {
      sim.paused = false;
      hud.render(sim.getSnapshot(), true);
    },
    start() {
      sim.reset('playing');
      const snap = sim.getSnapshot();
      hud.syncScreenVisibility(snap);
      hud.render(snap, true);
    },
    restart() {
      sim.reset('playing');
      const snap = sim.getSnapshot();
      hud.syncScreenVisibility(snap);
      hud.render(snap, true);
    },
  };
}

boot();
