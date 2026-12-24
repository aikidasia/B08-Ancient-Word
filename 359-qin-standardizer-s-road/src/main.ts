import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { QinAudio } from './audio';
import { HudController } from './hud';
import { GameScene } from './scenes/GameScene';
import type { SaveRecord } from './types';

const SAVE_KEY = 'qin_standardizers_road_record_v1';
const DEFAULT_RECORD: SaveRecord = {
  bestScore: 0,
  bestRank: 'Junior Road Warden',
  victories: 0,
};

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback serif if font loading fails
    }
  }

  const audio = new QinAudio();
  void audio.preload();

  let record: SaveRecord = await loadState<SaveRecord>(SAVE_KEY, DEFAULT_RECORD);

  const scene = new GameScene();

  const hud = new HudController({
    onStart: () => scene.startGame(),
    onRestart: () => scene.restartGame(),
    onQuotaChange: (mode) => scene.setQuota(mode),
    onRelief: () => scene.triggerRelief(),
    onToggleMute: () => scene.toggleMute(),
  });

  scene.setBridge({
    audio,
    onHudUpdate: (snap) => hud.update(snap),
    onBanner: (text, tone, durationMs) => hud.showBanner(text, tone, durationMs),
    onSceneReady: () => hud.setReady(record),
    onGameOver: (victory, score, rank) => {
      if (score > record.bestScore || victory) {
        record = {
          bestScore: Math.max(record.bestScore, score),
          bestRank: score >= record.bestScore ? rank : record.bestRank,
          victories: record.victories + (victory ? 1 : 0),
        };
        void saveState(SAVE_KEY, record);
      }
    },
  });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#2B241E',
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
  };

  const game = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        scene.setPaused(true);
      });
      canvas.addEventListener('webglcontextrestored', () => {
        scene.setPaused(false);
      });
    }
  });

  // Expose typed window.game handle for playtesting and inspection
  window.game = {
    get state() {
      return scene.getDebugState();
    },
    sim(seconds: number) {
      scene.sim(seconds);
    },
    startGame() {
      scene.startGame();
    },
    restartGame() {
      scene.restartGame();
    },
    setQuota(mode) {
      scene.setQuota(mode);
    },
    triggerRelief() {
      scene.triggerRelief();
    },
    pause() {
      scene.setPaused(true);
    },
    resume() {
      scene.setPaused(false);
    },
  };
}

void boot();
