import Phaser from 'phaser';
import { AtlasSimulation } from './sim/AtlasSimulation';
import { SoundController } from './audio/SoundController';
import { AtlasScene } from './scenes/AtlasScene';
import { HudController } from './ui/HudController';

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts if browser delays font load
    }
  }

  const sim = new AtlasSimulation();
  const soundCtrl = new SoundController();
  void soundCtrl.preload();

  const atlasScene = new AtlasScene();
  atlasScene.bindSystems(sim, soundCtrl);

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
    scene: [atlasScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  const hud = new HudController(sim, soundCtrl, () => {
    const s = game.scene.getScene('AtlasScene') as AtlasScene | null;
    return s && s.sys?.isActive() ? s : null;
  });

  // Expose deterministic window.game handle for automated playtesting & inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      hud.render();
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    start() {
      sim.startGame();
      hud.render();
    },
    restart() {
      sim.reset('playing');
      hud.render();
    },
    selectCity(cityId) {
      sim.selectCity(cityId);
    },
    selectTool(tool) {
      sim.selectTool(tool);
    },
    applyTool(tool, cityId) {
      return sim.applyTool(tool, cityId);
    },
    chooseEvent(choiceIndex) {
      sim.chooseEvent(choiceIndex);
    },
  };
}

void boot();
