import Phaser from 'phaser';
import { gameAudio } from './audio/sfx';
import { MapScene } from './scenes/MapScene';
import { gameStore } from './state/gameStore';
import { HudController } from './ui/hud';
import type { PillarKey } from './types';

async function bootstrap(): Promise<void> {
  // Wait briefly for offline @font-face fonts so Phaser canvas text renders crisp
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 600)),
    ]);
  } catch {
    // Proceed cleanly if document.fonts is unavailable
  }

  // Start preloading BGM & SFX (playback unlocks on first gesture)
  void gameAudio.preload();

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#E8DEC8',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [MapScene],
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Initialize modernist poster HUD overlay
  new HudController();

  // Expose deterministic window.game handle for playtesting and inspection
  const syncWindowGame = () => {
    const s = gameStore.state;
    window.game = {
      state: {
        screen: s.screen,
        score: s.score,
        lives: Math.max(0, Math.min(s.sovereignty, s.civicTrust)),
        player: { x: 0.515, y: 0.465 },
        year: s.year,
        sovereignty: s.sovereignty,
        civicTrust: s.civicTrust,
        treasury: s.treasury,
        tradeResilience: s.tradeResilience,
        actionsLeft: s.actionsLeft,
        pactsForged: gameStore.getActivePactCount(),
        modalOpen: Boolean(s.activeEvent),
        victory: s.victory,
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          game.step(performance.now(), 16.666);
        }
      },
      pause() {
        game.scene.pause('MapScene');
      },
      resume() {
        game.scene.resume('MapScene');
      },
      startGame() {
        gameStore.startGame();
      },
      advanceYear() {
        gameStore.advanceYear();
      },
      investPillar(pillar: PillarKey) {
        return gameStore.investPillar(pillar);
      },
      forgePact(partnerId: string) {
        return gameStore.forgePact(partnerId);
      },
      resolveEventChoice(choiceId: string) {
        return gameStore.resolveEventChoice(choiceId);
      },
    };
  };

  syncWindowGame();
  gameStore.on('change', syncWindowGame);
}

void bootstrap();
