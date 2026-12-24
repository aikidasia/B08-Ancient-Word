import Phaser from 'phaser';
import { PROVINCE_ORDER } from './data/provinces';
import { MapScene } from './scenes/MapScene';
import { WarRoomAudio } from './systems/audio';
import { ImperialSimulation } from './systems/simulation';
import type { ProvinceId } from './types';
import { WarRoomUI } from './ui/WarRoomUI';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback serif if font loading fails
    }
  }

  const sim = new ImperialSimulation();
  const audio = new WarRoomAudio();
  const mapScene = new MapScene();
  mapScene.setSimulation(sim);

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'phaser-container',
    backgroundColor: '#1E1126',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  });

  // Handle WebGL context loss gracefully
  phaserGame.events.once('ready', () => {
    const canvas = phaserGame.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Mount diegetic HTML/CSS war-room HUD
  new WarRoomUI(sim, audio);

  // Expose deterministic handle for automated playtests & inspection
  window.game = {
    get state() {
      const s = sim.state;
      const secededCount = PROVINCE_ORDER.filter((id) => s.provinces[id].seceded).length;
      return {
        screen: s.screen,
        score: s.score,
        lives: s.stability,
        seasonIndex: s.seasonIndex,
        treasury: s.treasury,
        silverContent: s.silverContent,
        inflation: s.inflation,
        stability: s.stability,
        selectedProvince: s.selectedProvince,
        secededCount,
        hasActiveCrisis: Boolean(s.activeCrisis),
        player: { x: 0, y: 0 },
      };
    },
    sim(seconds: number) {
      // Advance Phaser scene animation deterministically
      const frames = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < frames; i++) {
        mapScene.update(i * 16.67, 16.67);
      }
    },
    pause() {
      phaserGame.scene.pause('MapScene');
    },
    resume() {
      phaserGame.scene.resume('MapScene');
    },
    startGame() {
      sim.startGame();
    },
    selectProvince(id: ProvinceId) {
      sim.selectProvince(id);
    },
    advanceSeason() {
      sim.advanceSeason();
    },
    debaseCoinage() {
      sim.debaseCoinage();
    },
    recruitMercenaries() {
      sim.recruitMercenaries();
    },
    chooseCrisis(index: number) {
      sim.chooseCrisis(index);
    },
    restart() {
      sim.restart();
    },
  };
}

void bootstrap();
