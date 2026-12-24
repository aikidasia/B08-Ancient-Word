import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { GameAudio } from './audio';
import { GizaScene } from './scene';
import { PyramidSim } from './sim';
import { UiController } from './ui';
import type { PyramidStyle, SiteId } from './types';

async function boot(): Promise<void> {
  // Wait for local offline fonts before initializing canvas text
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fallback to system fonts if unavailable
    }
  }

  const sim = new PyramidSim();
  const audio = new GameAudio();
  void audio.preload();

  // Hydrate persistent best score safely
  const savedBest = await loadState<number>('pyramid_best_score', 0);
  sim.setBestScore(savedBest);

  const ui = new UiController(sim, audio);
  const scene = new GizaScene();

  scene.configure(sim, {
    onReady: () => {
      ui.markSceneReady();
      ui.render(sim.getSnapshot());
    },
    onSiteClicked: (site: SiteId) => {
      audio.unlockAndStartBgm();
      const snap = sim.getSnapshot();
      if (snap.screen !== 'playing') return;
      audio.play('click');
      sim.selectSite(site);
    },
  });

  // Wire audio feedback to simulation events
  sim.on('stateChanged', (snap) => {
    ui.render(snap);
    syncWindowGameHandle();
  });
  sim.on('bargeArrived', () => audio.play('splash', { volume: 0.6 }));
  sim.on('blockPlaced', () => audio.play('chisel', { volume: 0.42, minGapMs: 320 }));
  sim.on('tierCompleted', () => audio.play('tier', { volume: 0.72 }));
  sim.on('sandstormStarted', () => audio.play('sandstorm', { volume: 0.7 }));
  sim.on('floodStarted', () => audio.play('splash', { volume: 0.75 }));
  sim.on('warning', () => audio.play('warning', { volume: 0.55, minGapMs: 1800 }));
  sim.on('inspectionResult', (passed) => {
    audio.play(passed ? 'fanfare' : 'warning', { volume: 0.75 });
  });
  sim.on('gameOver', (_victory, snap) => {
    audio.play(snap.victory ? 'fanfare' : 'warning', { volume: 0.8 });
    void saveState('pyramid_best_score', snap.bestScore);
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#d8b577',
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
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sim.setPaused(true);
  });

  function syncWindowGameHandle(): void {
    const snap = sim.getSnapshot();
    window.game = {
      state: {
        screen: snap.screen,
        score: snap.score,
        lives: snap.morale,
        player: {
          x: 1245,
          y: 565,
          selectedSite: snap.selectedSite,
        },
        sim: snap,
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        syncWindowGameHandle();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startGame(style?: PyramidStyle) {
        sim.startNewRun(style ?? snap.style);
      },
      assignCrew(site: SiteId, delta: number) {
        return sim.assignCrew(site, delta);
      },
      dispatchBarge() {
        return sim.dispatchBarge();
      },
      toggleEmergencyRations() {
        return sim.toggleEmergencyRations();
      },
    };
  }

  syncWindowGameHandle();
}

void boot();
