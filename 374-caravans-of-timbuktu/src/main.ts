import Phaser from 'phaser';
import { GameAudio } from './audio';
import { MapScene } from './scenes/MapScene';
import { CaravanSimulation } from './simulation';
import { HudController } from './ui/HudController';
import type { NodeId, TaxLevel } from './types';

async function bootstrap(): Promise<void> {
  // Wait for local Spectral @font-face to load before Canvas text renders
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed gracefully with fallback serif
    }
  }

  const audio = new GameAudio();
  void audio.preload();

  const sim = new CaravanSimulation();
  const hud = new HudController(sim, audio);
  const mapScene = new MapScene();

  const handleNodeClick = (nodeId: NodeId) => {
    audio.unlockAndStartBgm();
    if (sim.screen !== 'playing') return;
    if (nodeId === 'taghaza') {
      sim.dispatch('salt_run');
    } else if (nodeId === 'goldfields') {
      sim.dispatch('silent_barter');
    } else if (nodeId === 'cairo') {
      sim.dispatch('cairo_export');
    } else if (nodeId === 'timbuktu') {
      audio.playSfx('click');
      hud.toggleSankoreDrawer();
    }
  };

  mapScene.bindSimulation(sim, handleNodeClick);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#23140b',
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
    scene: [mapScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Register deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startGame() {
      sim.startGame();
    },
    restart() {
      sim.restart();
    },
    dispatch(kind: 'salt_run' | 'silent_barter' | 'cairo_export') {
      return sim.dispatch(kind);
    },
    setTax(level: TaxLevel) {
      sim.setTax(level);
    },
    commission(manuscriptId: string) {
      return sim.commission(manuscriptId);
    },
    endowScholars() {
      return sim.endowScholars();
    },
  };
}

void bootstrap();
