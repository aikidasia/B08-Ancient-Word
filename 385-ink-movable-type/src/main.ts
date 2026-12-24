import Phaser from 'phaser';
import { WorkshopAudio } from './audio';
import { EuropeMapRenderer } from './mapRenderer';
import { WorkshopScene } from './scenes/WorkshopScene';
import { WorkshopSim } from './simulation';
import { WorkshopUI } from './ui';
import { EditionType, StationId, SupplyType } from './types';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (name: string) => unknown } })?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite') as { _renderOptions?: { wrapFrame: boolean } } | undefined;
  const texturer = nodes?.getNode?.('TexturerTileSprite') as
    | {
        _hwRepeatPatched?: boolean;
        run: (ctx: unknown, go: { isCropped?: boolean }, el: unknown) => void;
        frame?: {
          source?: { glTexture?: { wrapS: number; wrapT: number } };
          u0: number;
          v0: number;
          u1: number;
          v1: number;
        };
        uvMatrix?: { quad: number[] };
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
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    if (submitter._renderOptions) {
      submitter._renderOptions.wrapFrame = !hwRepeat;
    }
    if (hwRepeat && this.uvMatrix) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

async function boot(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const audio = new WorkshopAudio();
  void audio.preload();

  const sim = new WorkshopSim();
  sim.on('sfx', (key: 'sizzle' | 'clink' | 'press' | 'parchment' | 'coin' | 'bell' | 'wave' | 'click') => {
    audio.playSfx(key);
  });

  const ui = new WorkshopUI(sim, audio);
  const mapCanvas = document.getElementById('europe-map-canvas') as HTMLCanvasElement;
  const mapRenderer = new EuropeMapRenderer(mapCanvas);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1c120b',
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
      postBoot: (g) => {
        enableTileSpriteHardwareRepeat(g);
        g.canvas?.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
        });
      },
    },
    scene: [new WorkshopScene(sim, audio)],
  });

  game.events.on('workshopReady', () => {
    const startBtn = document.getElementById('btn-start') as HTMLButtonElement | null;
    if (startBtn) {
      startBtn.disabled = false;
      startBtn.textContent = 'Enter the Workshop';
    }
  });

  // Drive UI banner timer and live Europe map canvas when open
  let lastTime = performance.now();
  const overlayLoop = (now: number) => {
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    ui.tick(dt);
    if (sim.state.mapOpen) {
      mapRenderer.render(sim.state, dt);
    }
    requestAnimationFrame(overlayLoop);
  };
  requestAnimationFrame(overlayLoop);

  // Expose typed window.game handle for deterministic playtest & inspection
  const stateProxy = {
    get screen() {
      return sim.state.screen;
    },
    get score() {
      return sim.state.score;
    },
    get lives() {
      return Math.max(0, Math.round(100 - sim.state.suspicion));
    },
    get player() {
      return { x: Math.round(sim.state.player.x), station: sim.state.player.activeStation };
    },
    get florins() {
      return sim.state.florins;
    },
    get bookCost() {
      return sim.state.bookCost;
    },
    get europeLiteracy() {
      return sim.state.europeLiteracy;
    },
    get booksPrinted() {
      return sim.state.booksPrinted;
    },
    get suspicion() {
      return Math.round(sim.state.suspicion);
    },
  };

  window.game = {
    state: stateProxy,
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      if (sim.state.mapOpen) {
        mapRenderer.render(sim.state, seconds);
      }
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    start() {
      sim.startGame();
    },
    toggleMap(open?: boolean) {
      sim.toggleMap(open);
      if (sim.state.mapOpen) {
        mapRenderer.render(sim.state, 0.016);
      }
    },
    doAction(action: string, arg?: string) {
      if (action === 'walk' && arg) sim.walkToStation(arg as StationId);
      else if (action === 'cast') sim.castSorts();
      else if (action === 'compose') sim.lockFrame((arg as EditionType) || 'vernacular');
      else if (action === 'press') sim.releasePressPull(true);
      else if (action === 'dispatch' && arg) sim.dispatchApprentice(arg as SupplyType);
      else if (action === 'mix') sim.mixInLatin();
      else if (action === 'hide') sim.toggleHideBlocks();
    },
  };
}

void boot();
