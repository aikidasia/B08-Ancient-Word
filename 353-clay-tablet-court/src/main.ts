import Phaser from 'phaser';
import { CourtAudio } from './audio';
import { CourtroomScene } from './scenes/CourtroomScene';
import { CourtUI } from './ui/CourtUI';

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const audio = new CourtAudio();
  void audio.preload();

  const courtroomScene = new CourtroomScene();
  const ui = new CourtUI(courtroomScene, audio);

  courtroomScene.setReadyCallback(() => {
    ui.markSceneReady();
  });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#0d121c',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [courtroomScene],
  };

  const phaserGame = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  phaserGame.events.once('ready', () => {
    const canvas = phaserGame.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  window.game = {
    get state() {
      return ui.state;
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        courtroomScene.stepSimulation(dt);
      }
    },
    pause() {
      phaserGame.scene.pause('CourtroomScene');
    },
    resume() {
      phaserGame.scene.resume('CourtroomScene');
    },
    startCourt() {
      ui.startCourt();
    },
    selectRuling(optionIndex: number) {
      ui.selectRuling(optionIndex);
    },
    nextCase() {
      ui.nextCase();
    },
    restart() {
      ui.restart();
    },
  };
}

void boot();
