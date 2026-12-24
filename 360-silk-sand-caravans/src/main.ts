import Phaser from 'phaser';
import { SilkRoadSimulation } from './systems/simulation';
import { GameAudio } from './systems/audio';
import { OverlayUI } from './ui/overlay';
import { MapScene } from './scenes/MapScene';
import { COMMODITIES, COMMODITY_ORDER } from './data/world';
import { CityId, CommodityId } from './types';

function preloadDomImages(): void {
  const urls = [
    'assets/sprites/caravan_master.png',
    ...COMMODITY_ORDER.map((id) => COMMODITIES[id].icon),
  ];
  for (const url of urls) {
    const img = new Image();
    img.src = url;
  }
}

async function boot(): Promise<void> {
  preloadDomImages();
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fallback font renders gracefully
    }
  }

  const sim = new SilkRoadSimulation();
  const audio = new GameAudio();
  const ui = new OverlayUI(sim, audio);
  const mapScene = new MapScene();
  mapScene.bindDependencies(sim, (cityId: CityId) => {
    void audio.unlockAndStartBgm();
    audio.play('click');
    ui.openRouteByCity(cityId);
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#23170d',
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

  // Handle WebGL context loss cleanly
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        sim.paused = true;
      });
      canvas.addEventListener('webglcontextrestored', () => {
        sim.paused = false;
      });
    }
  });

  // Expose typed window.game handle for deterministic playtest & inspection
  window.game = {
    get state() {
      const s = sim.stats;
      return {
        screen: sim.screen,
        score: sim.getCurrentWealthEstimate(),
        lives: s.camels,
        player: {
          city: s.currentCity,
          gold: s.gold,
          water: s.water,
          camels: s.camels,
          day: s.day,
          load: sim.getLoad(),
          comfortableCapacity: sim.getComfortableCapacity(),
          culturalScore: s.culturalScore,
          traveling: s.traveling,
        },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.update(dt);
      }
      ui.render();
    },
    pause() {
      sim.paused = true;
    },
    resume() {
      sim.paused = false;
    },
    openBazaar() {
      ui.openBazaar();
    },
    closeModal() {
      ui.closeModal();
    },
    dispatchTo(cityId: CityId, hireGuide = false) {
      return sim.dispatchTo(cityId, hireGuide);
    },
    buyGood(id: CommodityId) {
      return sim.buyGood(id);
    },
    sellGood(id: CommodityId) {
      return sim.sellGood(id);
    },
    refillWater() {
      return sim.refillWater();
    },
  };
}

void boot();
