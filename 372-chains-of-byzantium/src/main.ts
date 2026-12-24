import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { ByzantineAudio } from './audio';
import { HarborScene } from './scenes/HarborScene';
import { UIController } from './ui';
import { DecreeId, GameHandle, TariffLevel } from './types';

async function boot(): Promise<void> {
  // Ensure offline Spectral fonts are ready before rendering Canvas text
  try {
    await document.fonts.ready;
  } catch {
    // Fallback gracefully if fonts API is unavailable
  }

  const audio = new ByzantineAudio();
  void audio.init();

  const savedBest = await loadState<number>('chains_of_byzantium_best_score', 0);
  const bestScore = Number.isFinite(savedBest) ? savedBest : 0;

  const scene = new HarborScene();

  const ui = new UIController({
    onStart: () => scene.startNewRun(),
    onRestart: () => scene.startNewRun(),
    onSetTariff: (level: TariffLevel) => scene.setTariff(level),
    onToggleChain: () => scene.toggleChain(),
    onDecree: (id: DecreeId) => {
      scene.triggerDecree(id);
    },
    onToggleMute: () => audio.toggleMute(),
    onInspectShip: (shipId: number) => scene.inspectAndFineShip(shipId),
    onBanShipGuild: (shipId: number) => scene.banShipGuild(shipId),
    onClosePopover: () => {},
    onGuideOpenChange: (open: boolean) => {
      if (scene.getStateSnapshot().screen === 'playing') {
        scene.setPaused(open);
      }
    },
  });

  ui.setReady(false);
  ui.updateMuteLabel(audio.isMuted());

  scene.configure(
    {
      audio,
      onStateChange: (snapshot) => {
        ui.renderState(snapshot);
        if (window.game) {
          window.game.state = snapshot;
        }
      },
      onBanner: (text, variant, durationMs) => ui.showBanner(text, variant, durationMs),
      onShipSelect: (ship) => ui.showShipPopover(ship),
      onShipDeselect: () => ui.hideShipPopover(),
      onScoreMilestone: (newBest) => {
        void saveState('chains_of_byzantium_best_score', newBest);
      },
      onReady: () => {
        ui.setReady(true);
      },
    },
    bestScore
  );

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#0c1b36',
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
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  const handle: GameHandle = {
    state: scene.getStateSnapshot(),
    sim(seconds: number): void {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
      }
      handle.state = scene.getStateSnapshot();
    },
    pause(): void {
      scene.setPaused(true);
    },
    resume(): void {
      scene.setPaused(false);
    },
    startGame(): void {
      scene.startNewRun();
    },
    setTariff(level: TariffLevel): void {
      scene.setTariff(level);
    },
    toggleChain(): void {
      scene.toggleChain();
    },
    triggerDecree(id: DecreeId): boolean {
      return scene.triggerDecree(id);
    },
    fireBoulderAt(worldX: number, worldY: number): boolean {
      return scene.fireBoulderAt(worldX, worldY);
    },
    spawnTestRaid(): void {
      scene.spawnTestRaid();
    },
  };

  window.game = handle;
}

void boot();
