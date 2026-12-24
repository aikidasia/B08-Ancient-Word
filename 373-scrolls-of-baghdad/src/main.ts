import Phaser from 'phaser';
import { SoundController } from './audio';
import { HallScene } from './scenes/HallScene';
import { HallSimulation } from './state';
import { HallUI } from './ui';

async function bootstrap(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Continue if Font Loading API is unavailable
  }

  const sim = new HallSimulation();
  const sfx = new SoundController();
  const ui = new HallUI(sim, sfx);

  void sfx.preload();
  await sim.initStorage();
  ui.refreshContinueButton();
  ui.syncHUD();

  const hallScene = new HallScene();
  hallScene.configure(sim, sfx, {
    onOpenPaperMill: () => ui.openPaperMill(),
    onOpenBreakthroughs: () => ui.openBreakthroughs(),
    onOpenCourtyard: () => ui.openCourtyard(),
    onOpenVisitor: () => ui.openVisitor(),
    onOpenDebate: (tradition) => ui.openDebate(tradition),
    onToast: (msg) => ui.showToast(msg),
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#0b1a2b',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [hallScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sim.paused = true;
  });
  game.canvas?.addEventListener('webglcontextrestored', () => {
    sim.paused = false;
  });

  // Expose deterministic window.game handle for playtesting & inspection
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
      ui.syncHUD();
    },
    pause() {
      sim.paused = true;
    },
    resume() {
      sim.paused = false;
    },
    start() {
      sfx.unlockAndStartBgm();
      sim.startNewRun();
      ui.syncHUD();
    },
    assignFirstScroll() {
      if (sim.queue.length === 0) return false;
      const ms = sim.queue[0];
      const res = sim.assignManuscript(ms.id, ms.tradition);
      return res.ok;
    },
    unlockBreakthrough(id: string) {
      return sim.unlockBreakthrough(id).ok;
    },
  };
}

void bootstrap();
