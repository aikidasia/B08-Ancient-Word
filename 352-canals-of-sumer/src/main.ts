import Phaser from 'phaser';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { sumerAudio } from './audio';
import { GameScene } from './scenes/GameScene';
import { WatershedSimulation } from './simulation';
import { TaxRate, ToolId } from './types';
import { UIController } from './ui';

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
  // Wait for offline Spectral fonts so canvas labels render cleanly
  try {
    await document.fonts.ready;
  } catch {
    // ignore
  }

  const sim = new WatershedSimulation();

  // Hydrate persistent high score safely via @pillowfort/web-kit/platform
  const savedHigh = await loadState<number>('canals_of_sumer_high_score', 0);
  if (Number.isFinite(savedHigh) && savedHigh > 0) {
    sim.highScore = savedHigh;
  }

  // Kick off audio preloading in background (plays after first user gesture)
  void sumerAudio.preload();

  const gameScene = new GameScene();

  const ui = new UIController(
    sim,
    () => {
      sim.resetWorld('playing');
      ui.sync();
    },
    () => {
      sim.resetWorld('playing');
      ui.sync();
    },
  );

  let lastSavedHigh = sim.highScore;

  gameScene.bindSimulation(
    sim,
    () => {
      ui.sync();
      const score = sim.getScore();
      if (score > lastSavedHigh && sim.screen === 'gameover') {
        lastSavedHigh = score;
        sim.highScore = score;
        void saveState('canals_of_sumer_high_score', score);
      }
    },
    (text, danger) => {
      ui.showBanner(text, danger);
    },
  );

  // Expose deterministic window.game handle before Phaser boot
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      ui.sync();
    },
    pause() {
      sim.paused = true;
    },
    resume() {
      sim.paused = false;
    },
    startGame() {
      sim.resetWorld('playing');
      ui.sync();
    },
    selectTool(tool: ToolId) {
      sim.selectTool(tool);
      ui.sync();
    },
    applyToolAt(col: number, row: number) {
      const ok = sim.applyToolAt(col, row);
      ui.sync();
      return ok;
    },
    setTaxRate(rate: TaxRate) {
      sim.setTaxRate(rate);
      ui.sync();
    },
    triggerPayoff() {
      const ok = sim.triggerPayoff();
      ui.sync();
      return ok;
    },
  };

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#23150c',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    callbacks: {
      postBoot: (game) => {
        enableTileSpriteHardwareRepeat(game);
      },
    },
    scene: [gameScene],
  };

  const phaserGame = new Phaser.Game(config);

  // WebGL context loss safeguard
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sim.paused = true;
  });
  phaserGame.canvas?.addEventListener('webglcontextrestored', () => {
    sim.paused = false;
  });

  // Auto-save high score on tab close / periodic checkpoint
  registerAutoSave(
    () => ({
      canals_of_sumer_high_score: Math.max(sim.highScore, sim.getScore()),
    }),
    { intervalMs: 15000 },
  );
}

void boot();
