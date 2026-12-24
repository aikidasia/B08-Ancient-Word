import Phaser from 'phaser';
import { SoundController } from './audio';
import { HarborScene } from './scenes/HarborScene';
import { GuildEconomy } from './sim';
import { FleetSize, PaymentMethod } from './types';
import { ParchmentUI } from './ui';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const economy = new GuildEconomy();
  const sound = new SoundController();
  void sound.preload();

  const ui = new ParchmentUI(economy, sound);

  // Unlock WebAudio on first gesture anywhere
  const unlockOnce = () => {
    sound.unlockAndStartMusic();
    window.removeEventListener('pointerdown', unlockOnce);
    window.removeEventListener('keydown', unlockOnce);
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('keydown', unlockOnce, { passive: true });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#23333d',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [],
  };

  const game = new Phaser.Game(config);
  game.scene.add('HarborScene', HarborScene, true, {
    economy,
    onOpenTab: (tab: 'inspect' | 'voyages' | 'ledger') => ui.openTab(tab),
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    game.canvas?.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });
  });

  // Expose deterministic window.game debug/playtest handle
  window.game = {
    get state() {
      return economy.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        economy.step(dt);
      }
    },
    pause() {
      economy.paused = true;
    },
    resume() {
      economy.paused = false;
    },
    startGame() {
      economy.startGame();
    },
    restartGame() {
      economy.reset(true);
    },
    inspectBatch(batchId: string, decision: 'approve' | 'rework') {
      economy.inspectBatch(batchId, decision);
    },
    dispatchVoyage(
      contractId: string,
      payment: PaymentMethod,
      ships: FleetSize,
      insured: boolean
    ) {
      return economy.dispatchVoyage(contractId, payment, ships, insured);
    },
    sailSeason() {
      economy.startSailingSeason();
    },
  };
}

void bootstrap();
