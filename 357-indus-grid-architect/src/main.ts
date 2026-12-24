import Phaser from 'phaser';
import { IndusAudio } from './audio';
import { HudController } from './hud';
import { CityScene } from './scenes/CityScene';
import { CitySimulation } from './simulation';
import { ToolType } from './types';

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font loading errors and proceed with fallback
    }
  }

  const sim = new CitySimulation();
  const audio = new IndusAudio();

  let sceneRef: CityScene | null = null;

  const hud = new HudController({
    onStart: () => {
      audio.unlockAndStart().catch(() => {});
      sim.screen = 'playing';
      hud.setMuted(audio.isMuted());
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      hud.showToast(
        'Build Houses (1), Wells (2), and downhill Covered Drains (3) to the E0 Canal!',
        'info'
      );
    },
    onRestart: () => {
      audio.unlockAndStart().catch(() => {});
      sim.reset('playing');
      sceneRef?.syncSprites();
      sceneRef?.fitCameraToCity();
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      hud.showToast('New Harappan city grid ready! Plan for the Monsoon.', 'info');
    },
    onContinueEndless: () => {
      sim.endless = true;
      sim.screen = 'playing';
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      hud.showToast('Endless Civic Planner mode active — expand your Indus metropolis!', 'good');
    },
    onSelectTool: (tool: ToolType) => {
      sim.selectedTool = tool;
      audio.playUiClick();
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      if (tool === 'rod') {
        hud.showToast('Copper Leveling Rod: Hover or tap any tile to inspect elevation & flow.', 'info');
      } else if (tool === 'seal') {
        hud.showToast('Surveyor Seal: Click a barge or building to stamp, or empty tile to upgrade Weights.', 'info');
      }
    },
    onToggleContour: () => {
      sim.contourOn = !sim.contourOn;
      audio.playUiClick();
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
    },
    onTogglePause: () => {
      sim.paused = !sim.paused;
      audio.playUiClick();
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
    },
    onToggleMute: () => {
      const muted = audio.toggleMute();
      hud.setMuted(muted);
    },
  });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#4a3121',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [CityScene],
  };

  const game = new Phaser.Game(config);
  game.registry.set('sim', sim);
  game.registry.set('audio', audio);
  game.registry.set('hud', hud);

  game.events.once('ready', () => {
    sceneRef = game.scene.getScene('CityScene') as CityScene;
  });

  // Handle WebGL context loss gracefully
  window.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds * 20));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        if (sceneRef) {
          sceneRef.stepSimulation(dt);
        } else {
          sim.step(dt);
        }
      }
    },
    pause() {
      sim.paused = true;
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
    },
    resume() {
      sim.paused = false;
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
    },
    startGame() {
      sim.screen = 'playing';
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
    },
    restartGame() {
      sim.reset('playing');
      sceneRef?.syncSprites();
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
    },
    selectTool(tool: ToolType) {
      sim.selectedTool = tool;
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
    },
    toggleContour() {
      sim.contourOn = !sim.contourOn;
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
    },
    placeAt(gx: number, gy: number) {
      const ok = sim.applyTool(gx, gy);
      sceneRef?.syncSprites();
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      return ok;
    },
    triggerMonsoon() {
      sim.triggerMonsoonNow();
      sceneRef?.syncSprites();
      hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
    },
  };
}

boot();
