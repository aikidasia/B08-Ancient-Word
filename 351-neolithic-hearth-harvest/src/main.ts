import Phaser from 'phaser';
import { GameAudio } from './audio';
import { HudController } from './hud';
import { VillageScene } from './scenes/VillageScene';
import { SettlementSim } from './simulation';
import type { Role } from './types';

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font load errors in headless environments
    }
  }

  const sim = new SettlementSim();
  const audio = new GameAudio();
  void audio.init();

  const hud = new HudController(sim, audio);
  const villageScene = new VillageScene();

  villageScene.bindController(
    sim,
    (plotId: number) => {
      audio.unlockAndStartBgm();
      if (sim.togglePlotFallow(plotId)) {
        audio.play('fallow');
      }
    },
    () => {
      // Scene ready
    }
  );

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#2b2118',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [villageScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for automated playtesting and inspection
  window.game = {
    get state() {
      const s = sim.state;
      return {
        screen: s.screen,
        score: Math.floor(s.score),
        lives: s.population,
        year: s.year,
        season: s.season,
        food: Math.round(s.food * 10) / 10,
        winterNeed: s.winterNeed,
        avgSoilHealth: s.avgSoilHealth,
        population: s.population,
        roles: { ...s.roles },
        unlocks: { ...s.unlocks },
        player: { x: 780, y: 615, population: s.population },
      };
    },
    sim(seconds: number) {
      const stepSize = 0.1;
      let remaining = Math.max(0, seconds);
      while (remaining > 0) {
        const dt = Math.min(stepSize, remaining);
        sim.step(dt);
        remaining -= dt;
      }
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    start() {
      hud.startPlaying();
    },
    restart() {
      hud.startPlaying();
    },
    assignRole(role: Role, delta: number) {
      sim.assignRole(role, delta);
    },
    togglePlotFallow(plotId: number) {
      sim.togglePlotFallow(plotId);
    },
    rotateFallow() {
      sim.rotateFallow();
    },
  };
}

void boot();
