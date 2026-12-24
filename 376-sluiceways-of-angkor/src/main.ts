import Phaser from 'phaser';
import { AngkorAudio } from './audio';
import { HudController } from './hud';
import { AngkorScene } from './scenes/AngkorScene';
import { AngkorSimulation } from './simulation';
import type { ToolId } from './types';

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

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font loading timeout
    }
  }

  const sim = new AngkorSimulation();
  const audio = new AngkorAudio();
  const scene = new AngkorScene();

  const hud = new HudController(
    sim,
    audio,
    () => {
      sim.reset('playing');
      scene.rebuildTileSprites();
      hud.sync(sim.getSnapshot());
      hud.showBanner('Monsoon rains arrive! Connect rivers to Barays & Rice Paddies.', 'info');
    },
    () => {
      sim.reset('playing');
      scene.rebuildTileSprites();
      hud.sync(sim.getSnapshot());
      hud.showBanner('New Kingdom founded. Channel the waters of Angkor!', 'info');
    }
  );

  scene.setDependencies(sim, audio, hud);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#151b14',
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
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
    sim.paused = true;
  });
  game.canvas?.addEventListener('webglcontextrestored', () => {
    sim.paused = false;
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      hud.sync(sim.getSnapshot());
    },
    pause() {
      sim.paused = true;
      hud.sync(sim.getSnapshot());
    },
    resume() {
      sim.paused = false;
      hud.sync(sim.getSnapshot());
    },
    start() {
      sim.reset('playing');
      scene.rebuildTileSprites();
      hud.sync(sim.getSnapshot());
    },
    restart() {
      sim.reset('playing');
      scene.rebuildTileSprites();
      hud.sync(sim.getSnapshot());
    },
    setTool(tool: ToolId) {
      hud.selectTool(tool);
    },
    triggerOffering() {
      const ok = sim.triggerOffering();
      hud.sync(sim.getSnapshot());
      return ok;
    },
    triggerFestival() {
      const ok = sim.triggerFestival();
      hud.sync(sim.getSnapshot());
      return ok;
    },
  };
}

bootstrap();
