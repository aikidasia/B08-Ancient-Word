import Phaser from 'phaser';
import { WORLD_HEIGHT, WORLD_WIDTH } from './mapData';
import { YamScene } from './YamScene';

async function boot(): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font loading timeout
    }
  }

  const yamScene = new YamScene();

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth || WORLD_WIDTH,
    height: window.innerHeight || WORLD_HEIGHT,
    backgroundColor: '#1c140e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [yamScene],
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    canvas?.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      yamScene.setPaused(true);
    });
    canvas?.addEventListener('webglcontextrestored', () => {
      yamScene.setPaused(false);
    });
  });

  window.game = {
    state: {
      screen: 'title',
      score: 0,
      lives: 100,
      silver: 160,
      mandate: 100,
      season: 'Spring',
      year: 1,
      builtStations: 3,
      activeCouriers: 0,
      activeBandits: 0,
      player: { x: 815, y: 490 },
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        yamScene.stepSimulation(dt);
      }
      yamScene.publishWindowState();
    },
    pause() {
      yamScene.setPaused(true);
    },
    resume() {
      yamScene.setPaused(false);
    },
    startGame() {
      yamScene.startGame();
    },
    restartGame() {
      yamScene.restartGame();
    },
  };
}

void boot();
