import Phaser from 'phaser';
import { FleetAudio } from './audio';
import { FleetScene } from './scenes/FleetScene';
import { FleetController } from './state';
import { ScrollUI } from './ui/ScrollUI';
import type { PortId } from './types';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fallback font renders gracefully if fonts.ready rejects
    }
  }

  const controller = new FleetController();
  const audio = new FleetAudio();
  controller.setMuted(audio.isMuted());

  void audio.preload();

  controller.on('sfx', (key) => {
    audio.playSfx(key);
  });

  const fleetScene = new FleetScene();
  fleetScene.setController(controller);

  const gameRoot = document.getElementById('game-root');
  const uiRoot = document.getElementById('ui-overlay');
  if (!gameRoot || !uiRoot) {
    throw new Error('Missing #game-root or #ui-overlay in index.html');
  }

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: gameRoot,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#173438',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [fleetScene],
  });

  // Handle WebGL context loss gracefully
  game.events.once(Phaser.Core.Events.READY, () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (ev) => {
        ev.preventDefault();
      });
    }
  });

  const unlockAudio = (): void => {
    audio.unlockAndStartBgm();
  };

  const toggleMute = (): void => {
    const muted = audio.toggleMute();
    controller.setMuted(muted);
  };

  const ui = new ScrollUI(uiRoot, controller, {
    onUserGesture: unlockAudio,
    onToggleMute: toggleMute,
  });

  // Smoothly sync squall needle at 60 Hz without re-rendering full DOM
  const syncLoop = (): void => {
    ui.syncNeedle();
    requestAnimationFrame(syncLoop);
  };
  requestAnimationFrame(syncLoop);

  // Keyboard shortcuts for desktop accessibility
  window.addEventListener('keydown', (e) => {
    if (e.key === 'm' || e.key === 'M') {
      toggleMute();
      return;
    }
    if (e.key === ' ' || e.key === 'Enter') {
      unlockAudio();
      const s = controller.state;
      if (s.phase === 'title') {
        e.preventDefault();
        controller.startNewCampaign();
      } else if (s.phase === 'encounter' && s.encounter?.kind === 'squall' && !s.encounter.resolved) {
        e.preventDefault();
        controller.resolveSquallAction('trim');
      } else if (s.phase === 'encounter' && s.encounter?.resolved) {
        e.preventDefault();
        controller.continueAfterEncounter();
      }
    }
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return controller.state;
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        controller.step(dt);
      }
      ui.syncNeedle();
    },
    pause() {
      controller.setPaused(true);
      game.scene.pause('FleetScene');
    },
    resume() {
      controller.setPaused(false);
      game.scene.resume('FleetScene');
    },
    startVoyage() {
      controller.startNewCampaign();
    },
    selectPort(portId: PortId) {
      controller.sailToPort(portId);
    },
    toggleMute,
  };
}

void bootstrap();
