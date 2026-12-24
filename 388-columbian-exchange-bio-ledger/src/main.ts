import Phaser from 'phaser';
import { AudioController } from './audio';
import { REGION_ORDER } from './data';
import { MapScene } from './MapScene';
import { Simulation } from './simulation';
import { CargoId, GameMode, RegionId } from './types';
import { UIController } from './ui';

async function boot(): Promise<void> {
  // Wait briefly for offline Spectral font so Canvas/Phaser text uses it immediately
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 1200))
      ]);
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const sim = new Simulation();
  const audio = new AudioController();
  void audio.preload();

  const ui = new UIController(sim, audio);
  const mapScene = new MapScene();
  mapScene.bindSystems(sim, audio, (regionId: RegionId) => {
    ui.handleRegionClick(regionId);
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#e9ddc4',
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER
    },
    scene: [mapScene]
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Keyboard shortcuts for desktop convenience
  window.addEventListener('keydown', (e) => {
    if (sim.screen !== 'playing') {
      if (e.code === 'Enter' || e.code === 'Space') {
        if (sim.screen === 'title') ui.start('expedition');
      }
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      sim.togglePause();
    } else if (e.code === 'KeyL') {
      ui.toggleLedger();
    } else if (e.code === 'Digit1') {
      sim.setSpeed(1);
    } else if (e.code === 'Digit2') {
      sim.setSpeed(2);
    } else if (e.code === 'Escape') {
      sim.selectOrigin(null);
      ui.toggleLedger(false);
    }
  });

  // Expose deterministic window.game handle for automated playtests & inspection
  const buildState = () => {
    const regionSummary = {} as Record<
      RegionId,
      { pop: number; calories: number; eco: number; speciesCount: number }
    >;
    for (const id of REGION_ORDER) {
      const r = sim.regions[id];
      regionSummary[id] = {
        pop: Number(r.populationM.toFixed(1)),
        calories: Math.round(r.calories),
        eco: Math.round(r.ecoHealth),
        speciesCount: r.species.length
      };
    }
    return {
      screen: sim.screen,
      mode: sim.mode,
      year: sim.year,
      score: sim.score,
      coins: Math.floor(sim.coins),
      paused: sim.paused,
      speed: sim.speed,
      transfers: sim.transfersCompleted,
      milestonesDone: sim.getMilestonesCompletedCount(),
      selectedOrigin: sim.selectedOrigin,
      selectedCargo: sim.selectedCargo,
      quarantineEnabled: sim.quarantineEnabled,
      activeVoyages: sim.voyages.length,
      regions: regionSummary,
      lives: 1,
      player: { x: 0, y: 0 }
    };
  };

  window.game = {
    get state() {
      return buildState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds * 30));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause() {
      if (!sim.paused) sim.togglePause();
    },
    resume() {
      if (sim.paused) sim.togglePause();
    },
    startExpedition(mode: GameMode = 'expedition') {
      ui.start(mode);
    },
    dispatchRoute(from: RegionId, to: RegionId, cargo: CargoId, quarantined?: boolean) {
      return sim.dispatchRoute(from, to, cargo, quarantined);
    },
    toggleLedger(force?: boolean) {
      ui.toggleLedger(force);
    }
  };
}

void boot();
