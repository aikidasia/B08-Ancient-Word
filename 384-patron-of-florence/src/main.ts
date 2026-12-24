import Phaser from 'phaser';
import { FlorenceAudio } from './audio';
import { CourtyardScene } from './scenes/CourtyardScene';
import { GameSimulation } from './simulation';
import { UIManager } from './ui';

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed cleanly even if font API is unavailable
  }

  const audio = new FlorenceAudio();
  void audio.init();

  const sim = new GameSimulation();
  const ui = new UIManager(sim, audio);
  const scene = new CourtyardScene();
  scene.bindExternal(sim, () => ui.openCommissionsModal());

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'phaser-container',
    backgroundColor: '#2b1d12',
    width: window.innerWidth,
    height: window.innerHeight,
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  window.game = {
    get state() {
      return sim.state;
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        phaserGame.step(performance.now() + i * 16.67, 16.67);
      }
    },
    pause() {
      phaserGame.scene.pause('CourtyardScene');
    },
    resume() {
      phaserGame.scene.resume('CourtyardScene');
    },
    startGame() {
      audio.unlockAndStartBgm();
      sim.startNewGame();
    },
    advanceQuarter() {
      sim.advanceQuarter();
    },
    openPuzzle(commissionId: string) {
      ui.openPuzzleModal(commissionId);
    },
    completeActivePuzzle() {
      ui.puzzle.autoSolveForTest();
    },
  };
}

void boot();
