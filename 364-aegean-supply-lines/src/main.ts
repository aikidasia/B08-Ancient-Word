import Phaser from 'phaser';
import { AegeanAudio } from './audio';
import { MapScene } from './scenes/MapScene';
import { CampaignSimulation } from './simulation';
import { GameUI } from './ui';

async function boot(): Promise<void> {
  // Ensure offline Spectral fonts are ready before canvas labels render
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const sim = new CampaignSimulation();
  const audio = new AegeanAudio();
  let mapScene: MapScene | null = null;

  const ui = new GameUI({
    onStart: () => {
      audio.unlockAndStartBgm();
      audio.playSeasonChime();
      sim.startNewCampaign();
      mapScene?.refreshAll();
    },
    onRestart: () => {
      audio.unlockAndStartBgm();
      audio.playSeasonChime();
      sim.startNewCampaign();
      mapScene?.refreshAll();
    },
    onEndSeason: () => {
      audio.unlockAndStartBgm();
      const res = sim.endSeason();
      mapScene?.applyActionFeedback(res);
    },
    onToggleMute: () => {
      return audio.toggleMute();
    },
    onSetTribute: (hexId, level) => {
      audio.unlockAndStartBgm();
      const res = sim.setIslandTribute(hexId, level);
      mapScene?.applyActionFeedback(res);
    },
    onSendAid: (hexId) => {
      audio.unlockAndStartBgm();
      const res = sim.sendIslandAid(hexId);
      mapScene?.applyActionFeedback(res);
    },
    onQuellRevolt: (hexId) => {
      audio.unlockAndStartBgm();
      const res = sim.quellIslandRevolt(hexId);
      mapScene?.applyActionFeedback(res);
    },
    onReinforceWalls: () => {
      audio.unlockAndStartBgm();
      const res = sim.reinforceLongWalls();
      mapScene?.applyActionFeedback(res);
    },
    onCommissionTrireme: () => {
      audio.unlockAndStartBgm();
      const res = sim.commissionTrireme();
      mapScene?.applyActionFeedback(res);
    },
    onRepairFleet: (unitId) => {
      audio.unlockAndStartBgm();
      const res = sim.repairFleet(unitId);
      mapScene?.applyActionFeedback(res);
    },
  });

  const sceneInstance = new MapScene();
  mapScene = sceneInstance;

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#2a3d45',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [sceneInstance],
  });

  // Pass shared simulation, audio, and UI into MapScene
  game.scene.start('MapScene', { sim, audio, ui });

  // Handle WebGL context loss gracefully
  game.canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Initial UI render (Title screen over live animated Aegean map)
  ui.render(sim);

  // Expose deterministic debug/playtest handle on window.game
  window.game = {
    get state() {
      return sim.state;
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        mapScene?.update(performance.now(), 16.67);
      }
    },
    pause() {
      game.scene.pause('MapScene');
    },
    resume() {
      game.scene.resume('MapScene');
    },
    endSeason() {
      const res = sim.endSeason();
      mapScene?.applyActionFeedback(res);
    },
    startCampaign() {
      sim.startNewCampaign();
      mapScene?.refreshAll();
    },
    selectHex(col: number, row: number) {
      const res = sim.selectHex(col, row);
      mapScene?.applyActionFeedback(res);
    },
  };
}

boot();
