import Phaser from 'phaser';
import { LibraryScene } from './scenes/LibraryScene';
import { AudioSystem } from './systems/audio';
import { HudController } from './ui/hud';
import { GameHandle } from './types';

async function bootstrap(): Promise<void> {
  // Wait for offline Spectral fonts before rendering Canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const audio = new AudioSystem();
  audio.init();

  const libraryScene = new LibraryScene();

  const hud = new HudController({
    onStartGame: () => {
      libraryScene.startNewGame();
    },
    onReplay: () => {
      libraryScene.startNewGame();
    },
    onContinueEndless: () => {
      libraryScene.continueEndless();
    },
    onHostLecture: () => {
      libraryScene.hostPublicLecture();
    },
    onToggleMute: () => audio.toggleMute(),
    onModalToggle: (open: boolean) => {
      libraryScene.setModalPaused(open);
    },
  });

  hud.setMutedLabel(audio.isMuted());

  libraryScene.setCallbacks({
    audio,
    onReady: () => hud.setReady(),
    onHudUpdate: (snap) => hud.update(snap),
    onDiscovery: (ev) => hud.showDiscovery(ev),
    onTooltip: (info) => hud.showTooltip(info),
  });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#16395c',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [libraryScene],
  };

  const game = new Phaser.Game(config);

  // WebGL context loss safeguard
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  const handle: GameHandle = {
    get state() {
      return libraryScene.getDebugState();
    },
    sim(seconds: number) {
      libraryScene.sim(seconds);
    },
    pause() {
      libraryScene.setPaused(true);
    },
    resume() {
      libraryScene.setPaused(false);
    },
    startNewGame() {
      libraryScene.startNewGame();
    },
    hostLecture() {
      return libraryScene.hostPublicLecture();
    },
  };

  window.game = handle;
}

bootstrap();
