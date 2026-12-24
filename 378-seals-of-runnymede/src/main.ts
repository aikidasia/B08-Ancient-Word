import Phaser from 'phaser';
import { RunnymedeAudio } from './audioManager';
import { GameController } from './gameController';
import { PavilionScene } from './scenes/PavilionScene';
import { UIManager } from './uiManager';

async function boot(): Promise<void> {
  // Wait for bundled local OFL fonts before rendering canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const audio = new RunnymedeAudio();
  void audio.preload();

  const controller = new GameController();
  const ui = new UIManager(controller, audio);

  const pavilionScene = new PavilionScene(() => {
    ui.setSceneReady();
    ui.render(controller.state);
  });

  // Wire simulation events -> Phaser visuals + audio
  controller.on('clauseSealed', (article, cloutGain) => {
    pavilionScene.stampWaxSeal(article);
    audio.playSfx('wax_stamp', 0.85);
    if (cloutGain > 0) {
      window.setTimeout(() => audio.playSfx('clout', 0.65), 180);
    }
  });

  controller.on('crisisStarted', () => {
    pavilionScene.setCrisisMode(true);
    audio.playSfx('crisis_horn', 0.8);
  });

  controller.on('crisisResolved', usedClout => {
    pavilionScene.setCrisisMode(false);
    audio.playSfx(usedClout > 0 ? 'clout' : 'parchment', 0.78);
  });

  controller.on('gameEnded', state => {
    if (state.outcome === 'victory') {
      pavilionScene.playVictoryCelebration();
      audio.playSfx('victory', 0.85);
    } else {
      pavilionScene.setCrisisMode(true);
      audio.playSfx('defeat', 0.85);
    }
  });

  // Clear table seals on fresh run
  const origStart = controller.startGame.bind(controller);
  controller.startGame = () => {
    pavilionScene.clearSeals();
    origStart();
  };

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1a110a',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [pavilionScene],
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', ev => {
        ev.preventDefault();
      });
    }
  });

  // Register deterministic window.game handle
  window.game = {
    get state() {
      return controller.state;
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        pavilionScene.stepVisuals(dt);
      }
    },
    pause() {
      game.scene.pause('PavilionScene');
    },
    resume() {
      game.scene.resume('PavilionScene');
    },
    startGame() {
      controller.startGame();
    },
    selectClause(index: number) {
      controller.selectClause(index);
    },
    resolveCrisis(choiceIndex: number) {
      controller.resolveCrisis(choiceIndex);
    },
    restartGame() {
      controller.restartGame();
    },
  };
}

void boot();
