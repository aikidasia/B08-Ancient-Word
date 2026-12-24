import Phaser from 'phaser';
import { AudioController } from './audio';
import { PlottingTableScene } from './scenes/PlottingTableScene';
import { GameSimulation } from './simulation';
import { HudController } from './ui/HudController';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const sim = new GameSimulation();
  const audio = new AudioController();
  const hud = new HudController(sim, audio);

  const scene = new PlottingTableScene();
  scene.bind(sim, {
    getSelectedTheater: () => hud.selectedTheater,
    getSelectedLane: () => hud.selectedLane,
    isReconMode: () => hud.reconMode,
    onMapClickPort: (theater) => hud.setSelectedTheater(theater),
    onMapClickLane: (lane) => hud.setSelectedLane(lane),
    onMapClickRecon: (pos) => hud.handleReconTarget(pos),
    onSelectConvoy: (id) => hud.setSelectedConvoy(id),
    getSelectedConvoyId: () => hud.selectedConvoyId,
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#161c20',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & debugging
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
      hud.render(true);
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    start() {
      sim.startGame();
      hud.render(true);
    },
    restart() {
      sim.reset('playing');
      hud.render(true);
    },
  };
}

bootstrap();
