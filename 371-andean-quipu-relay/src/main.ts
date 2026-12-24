import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { GameScene } from './scenes/GameScene';
import { GameHandle } from './types';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font load errors in headless environments
    }
  }

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#131b32',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [BootScene, GameScene],
  };

  const game = new Phaser.Game(config);

  const getScene = (): GameScene | null => {
    const s = game.scene.getScene('GameScene');
    return s && s.scene.isActive() ? (s as GameScene) : null;
  };

  const handle: GameHandle = {
    get state() {
      const s = getScene();
      if (s) return s.getSnapshot();
      return {
        screen: 'title' as const,
        score: 0,
        highScore: 0,
        season: 1,
        seasonName: 'Harvest Equilibrium',
        isElNino: false,
        deliveriesCompleted: 0,
        seasonDeliveries: 0,
        seasonTarget: 3,
        accurateDeliveries: 0,
        totalDispatches: 0,
        accuracyPct: 100,
        streak: 0,
        bestStreak: 0,
        reserves: { coast: 82, terraces: 82, highlands: 82 },
        activeOrdersCount: 0,
        activeRunnersCount: 0,
        unlockedShortcuts: [],
        lives: 3,
        player: { x: 640, y: 360 },
      };
    },
    sim(seconds: number): void {
      const s = getScene();
      if (!s) return;
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        s.stepSimulation(dt);
      }
    },
    pause(): void {
      getScene()?.setPaused(true);
    },
    resume(): void {
      getScene()?.setPaused(false);
    },
    startGame(): void {
      getScene()?.startGame();
    },
    openFirstOrder(): void {
      getScene()?.openFirstWaitingOrder();
    },
    dispatchCurrentOrder(exact = true): void {
      getScene()?.dispatchOpenOrderForTest(exact);
    },
  };

  window.game = handle;

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });
}

void bootstrap();
