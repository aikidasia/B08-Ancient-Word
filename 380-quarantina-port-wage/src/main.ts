import Phaser from 'phaser';
import { QuarantinaSim } from './sim/simulation';
import { SoundManager } from './audio/soundManager';
import { AtlasScene } from './scenes/AtlasScene';
import { HudController } from './ui/hudController';
import { LaborPolicy, QuarantinePolicy } from './types';

async function bootstrap(): Promise<void> {
  // Wait for local Spectral OFL fonts before rendering canvas labels
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const sim = new QuarantinaSim();
  const soundMgr = new SoundManager();
  soundMgr.preload().catch(() => {
    // Non-fatal if audio decode is deferred until gesture
  });

  const hud = new HudController(sim, soundMgr);
  const atlasScene = new AtlasScene();
  atlasScene.attach(sim, soundMgr);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#c9beaa',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [atlasScene],
    callbacks: {
      postBoot: () => {
        hud.setReady();
      },
    },
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return sim.getPublicState();
    },
    sim(seconds: number) {
      if (sim.screen === 'title') {
        sim.startGame();
      }
      sim.step(seconds);
      hud.render();
    },
    pause() {
      sim.setSpeed(0);
    },
    resume() {
      sim.setSpeed(1);
    },
    setQuarantine(policy: QuarantinePolicy) {
      sim.setQuarantinePolicy(policy);
    },
    setLabor(policy: LaborPolicy) {
      sim.setLaborPolicy(policy);
    },
    buyEmergencyGrain() {
      return sim.buyEmergencyGrain();
    },
    startGame() {
      sim.startGame();
    },
    restartGame() {
      sim.reset(true);
    },
  };
}

bootstrap();
