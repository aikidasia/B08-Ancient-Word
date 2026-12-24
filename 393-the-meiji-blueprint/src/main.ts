import Phaser from 'phaser';
import {
  deleteState,
  loadState,
  registerAutoSave,
  saveState,
} from '@pillowfort/web-kit/platform';
import { GameAudio } from './audio';
import { PREFECTURES } from './data';
import { MapScene } from './scenes/MapScene';
import { MeijiSimulation } from './simulation';
import type { GameState } from './types';
import { HudController } from './ui/HudController';

const SAVE_KEY = 'meiji_blueprint_save_v1';
const HIGH_SCORE_KEY = 'meiji_blueprint_best_score';

async function bootstrap(): Promise<void> {
  // Ensure offline OFL fonts are ready before Phaser renders map labels
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed gracefully if font API is unavailable
    }
  }

  const audio = new GameAudio();
  void audio.init();

  const sim = new MeijiSimulation();
  const mapScene = new MapScene();
  mapScene.setSimulation(sim);

  // Wire audio events from simulation
  sim.on('sfx', (key) => audio.play(key));

  // Load saved game (if any) without blocking boot
  let savedRun: Partial<GameState> | null = null;
  let bestScore = 0;

  const hud = new HudController(sim, audio, {
    onRestart: () => {
      void deleteState(SAVE_KEY);
      sim.startNewGame();
    },
    onContinue: () => {
      if (savedRun && sim.hydrateState(savedRun)) {
        hud.showToast(`Resumed Meiji Cabinet in ${sim.state.year}.`);
      } else {
        sim.startNewGame();
      }
    },
  });

  // When a prefecture is selected by clicking the map, reveal its drawer cleanly
  let lastSelected = sim.state.selectedPrefecture;
  sim.on('stateChange', (st) => {
    if (st.screen === 'playing' && st.selectedPrefecture !== lastSelected) {
      lastSelected = st.selectedPrefecture;
      hud.showPrefectureDrawer();
    }
    if (st.screen === 'gameover') {
      bestScore = Math.max(bestScore, st.score);
      void saveState(HIGH_SCORE_KEY, bestScore);
      void deleteState(SAVE_KEY);
    }
  });

  // Hydrate storage asynchronously
  loadState<Partial<GameState> | null>(SAVE_KEY, null).then((loaded) => {
    if (loaded && loaded.screen === 'playing') {
      savedRun = loaded;
      hud.setContinueAvailable(true);
    }
  });
  loadState<number>(HIGH_SCORE_KEY, 0).then((score) => {
    if (typeof score === 'number' && Number.isFinite(score)) {
      bestScore = score;
    }
  });

  // Auto-save active run periodically & on tab close
  registerAutoSave(
    () => {
      if (sim.state.screen === 'playing') {
        return {
          [SAVE_KEY]: sim.state,
          [HIGH_SCORE_KEY]: Math.max(bestScore, sim.state.score),
        };
      }
      return {
        [HIGH_SCORE_KEY]: Math.max(bestScore, sim.state.score),
      };
    },
    { intervalMs: 12000 }
  );

  // Initialize Phaser 4
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0E2238',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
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

  // Keyboard shortcuts for desktop players
  window.addEventListener('keydown', (e) => {
    if (sim.state.screen !== 'playing') return;
    if (sim.state.pendingEventId) {
      if (e.key === '1') {
        sim.resolveEventChoice(0);
      } else if (e.key === '2') {
        sim.resolveEventChoice(1);
      }
      return;
    }
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      audio.unlockAndStartBgm();
      sim.advanceTurn();
    } else if (e.key.toLowerCase() === 'm') {
      audio.toggleMute();
      hud.render(sim.state);
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      const idx = PREFECTURES.findIndex((p) => p.id === sim.state.selectedPrefecture);
      const next = PREFECTURES[(idx + 1) % PREFECTURES.length];
      sim.selectPrefecture(next.id);
    } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      const idx = PREFECTURES.findIndex((p) => p.id === sim.state.selectedPrefecture);
      const prev = PREFECTURES[(idx - 1 + PREFECTURES.length) % PREFECTURES.length];
      sim.selectPrefecture(prev.id);
    } else if (e.key >= '1' && e.key <= '6') {
      const idx = parseInt(e.key, 10) - 1;
      if (PREFECTURES[idx]) {
        sim.selectPrefecture(PREFECTURES[idx].id);
      }
    }
  });

  // Expose typed window.game handle for deterministic inspection and playtesting
  const syncWindowState = () => {
    if (!window.game) return;
    window.game.state = {
      screen: sim.state.screen,
      score: sim.state.score,
      lives: sim.state.stability,
      year: sim.state.year,
      treasury: sim.state.treasury,
      debtRatio: sim.state.debtRatio,
      sovereignty: sim.state.sovereignty,
      stability: sim.state.stability,
      player: { selectedPrefecture: sim.state.selectedPrefecture },
    };
  };

  window.game = {
    state: {
      screen: sim.state.screen,
      score: sim.state.score,
      lives: sim.state.stability,
      year: sim.state.year,
      treasury: sim.state.treasury,
      debtRatio: sim.state.debtRatio,
      sovereignty: sim.state.sovereignty,
      stability: sim.state.stability,
      player: { selectedPrefecture: sim.state.selectedPrefecture },
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 30));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        mapScene.stepVisuals(dt);
      }
      syncWindowState();
    },
    pause() {
      game.scene.pause('MapScene');
    },
    resume() {
      game.scene.resume('MapScene');
    },
    startNewGame() {
      sim.startNewGame();
    },
    advanceTurn() {
      sim.advanceTurn();
    },
    selectPrefecture(id) {
      sim.selectPrefecture(id);
    },
    upgradePrefecture(id, type) {
      return sim.upgradePrefecture(id, type);
    },
    borrowForeignLoan() {
      sim.borrowForeignLoan();
    },
    repayForeignLoan() {
      sim.repayForeignLoan();
    },
  };

  sim.on('stateChange', syncWindowState);
  syncWindowState();
}

void bootstrap();
