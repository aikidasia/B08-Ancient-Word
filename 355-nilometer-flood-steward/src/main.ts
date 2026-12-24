import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { NileSimulation } from './simulation';
import { NileValleyScene } from './scene/NileValleyScene';
import { HudController } from './ui/HudController';
import { AudioController } from './audio';
import type { GameHandle } from './types';

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed even if font readiness rejects in headless environments
  }

  const savedHighScore = await loadState<number>('nilometer_high_score', 0);
  const safeHighScore = Number.isFinite(savedHighScore) ? savedHighScore : 0;

  const sim = new NileSimulation(safeHighScore);
  const audio = new AudioController();
  const valleyScene = new NileValleyScene();
  valleyScene.bindSimulation(sim);

  // Wire audio & persistent high score
  sim.on('sfx', (key) => audio.playSfx(key));
  let lastSavedScore = safeHighScore;
  sim.on('change', (state) => {
    if (state.highScore > lastSavedScore) {
      lastSavedScore = state.highScore;
      void saveState('nilometer_high_score', state.highScore);
    }
  });

  // Unlock audio on first pointer or keyboard gesture anywhere
  const unlockOnce = () => {
    void audio.unlockAndStartBgm();
  };
  window.addEventListener('pointerdown', unlockOnce, { once: true });
  window.addEventListener('keydown', unlockOnce, { once: true });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#d9b677',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    scene: [valleyScene],
  };

  const phaserGame = new Phaser.Game(config);
  const hud = new HudController(sim, audio);
  void hud;

  // Handle WebGL context loss gracefully
  phaserGame.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
  });

  // Expose deterministic window.game handle for automated inspection & playtesting
  const gameHandle: GameHandle = {
    get state() {
      const s = sim.state;
      return {
        screen: s.screen === 'victory' ? 'gameover' : s.screen,
        rawScreen: s.screen,
        score: s.score,
        lives: s.dikes > 0 && s.loyalty > 0 && s.favor > 0 ? 1 : 0,
        year: s.year,
        season: s.season,
        cubits: s.cubits,
        grain: s.grain,
        loyalty: s.loyalty,
        dikes: s.dikes,
        favor: s.favor,
        player: { x: 0, y: 0 },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 30));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        valleyScene.stepVisuals(dt);
      }
    },
    pause() {
      phaserGame.scene.pause('NileValleyScene');
    },
    resume() {
      phaserGame.scene.resume('NileValleyScene');
    },
    startGame() {
      sim.startNewGame();
    },
    advanceSeason() {
      if (sim.state.activeEvent) {
        const firstAffordable = sim.state.activeEvent.choices.find((c) => c.canAfford);
        if (firstAffordable) sim.resolveEventChoice(firstAffordable.id);
      }
      sim.advanceSeason();
    },
  };

  window.game = gameHandle;
}

void boot();
