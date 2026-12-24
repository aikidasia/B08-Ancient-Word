import Phaser from 'phaser';
import { gameAudio } from './audio';
import { GameController } from './gameController';
import { TabletScene } from './tabletScene';
import { GameUI } from './ui';

async function boot(): Promise<void> {
  // Wait for local OFL Spectral fonts before rendering Canvas/UI text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Non-fatal fallback
    }
  }

  // Kick off audio preload asynchronously
  gameAudio.preload().catch(() => {});

  const controller = new GameController();
  const ui = new GameUI(controller);
  ui.setReady(false);

  let sceneReady = false;
  const tabletScene = new TabletScene({
    onSelectRow: (rowIndex) => controller.selectRow(rowIndex),
    onReady: () => {
      sceneReady = true;
      ui.setReady(true);
      tabletScene.syncState(controller.getState());
    },
  });

  const gameContainer = document.getElementById('phaser-root');
  if (!gameContainer) throw new Error('Missing #phaser-root container');

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: gameContainer,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#2c180e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    scene: [tabletScene],
  });

  // Handle WebGL context loss gracefully
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Wire controller events to Phaser scene, UI, and Audio
  controller.on('stateChanged', (state) => {
    ui.render(state);
    if (sceneReady) {
      tabletScene.syncState(state);
    }
    if (window.game) {
      window.game.state = state;
    }
  });

  controller.on('toast', (payload) => {
    ui.showToast(payload);
  });

  controller.on('stylusPress', (rowIndex, progress) => {
    tabletScene.playStylusPress(rowIndex, progress);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(12);
    }
  });

  controller.on('sealStamp', (isDecree) => {
    tabletScene.playSealStamp(isDecree);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(25);
    }
  });

  controller.on('tabletSwap', () => {
    tabletScene.playTabletSwap();
  });

  controller.on('sfx', (key) => {
    gameAudio.playSfx(key);
  });

  // Initial UI sync
  ui.render(controller.getState());

  // Main requestAnimationFrame loop driving simulation timers
  let lastTime = performance.now();
  const loop = (now: number) => {
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    controller.tick(dt);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // Expose deterministic window.game handle for playtesting and inspection
  window.game = {
    state: controller.getState(),
    sim(seconds: number) {
      controller.sim(seconds);
    },
    pause() {
      controller.pause();
    },
    resume() {
      controller.resume();
    },
    startNewGame() {
      gameAudio.unlockAndStartBgm();
      controller.startNewGame();
    },
  };
}

boot();
