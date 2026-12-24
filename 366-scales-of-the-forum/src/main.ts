import Phaser from 'phaser';
import { ForumScene } from './scenes/ForumScene';
import { ForumAudio } from './systems/audio';
import { ForumSimulation } from './systems/simulation';
import type { GameHandle } from './types';
import { ForumUI } from './ui/ForumUI';

function bootstrap(): void {
  const sim = new ForumSimulation();
  const audio = new ForumAudio();
  void audio.init();

  sim.setMutedFlag(audio.isMuted());

  sim.on('sfx', (kind) => {
    switch (kind) {
      case 'click':
        audio.playClick();
        break;
      case 'scroll':
        audio.playScroll();
        break;
      case 'stamp':
        audio.playStamp();
        break;
      case 'scale':
        audio.playScaleClink();
        break;
      case 'veto':
        audio.playVetoHorn();
        break;
      case 'cheer':
        audio.playCheer();
        break;
      case 'decree':
        audio.playDecreeDrum();
        break;
      case 'trial':
        audio.playTrialBell();
        break;
    }
  });

  const uiRoot = document.getElementById('ui-root');
  if (uiRoot) {
    new ForumUI(uiRoot, sim, audio);
  }

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#231a12',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [],
  };

  const phaserGame = new Phaser.Game(config);
  phaserGame.scene.add('ForumScene', ForumScene, true, { sim });

  // Handle WebGL context loss gracefully
  phaserGame.events.once('ready', () => {
    phaserGame.canvas?.addEventListener('webglcontextlost', (ev) => {
      ev.preventDefault();
    });
  });

  // Expose deterministic window.game handle for inspection & playtesting
  const handle: GameHandle = {
    get state() {
      const s = sim.state;
      return {
        screen: s.screen,
        phase: s.phase,
        score: s.score,
        lives: s.lives,
        turn: s.turn,
        maxTurns: s.maxTurns,
        meters: { ...s.meters },
        rank: s.rank,
        autocracyLevel: s.autocracyLevel,
        decreesBypassed: s.decreesBypassed,
        ending: s.ending?.kind ?? null,
        player: { rank: s.rank, autocracyLevel: s.autocracyLevel },
      };
    },
    sim(seconds: number) {
      const stepDt = 1 / 60;
      const steps = Math.max(1, Math.round(seconds / stepDt));
      for (let i = 0; i < steps; i++) {
        sim.step(stepDt);
      }
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startNewGame() {
      sim.startNewGame();
    },
    selectPolicy(index: number) {
      sim.selectPolicy(index);
    },
    resolveBlocked(action) {
      sim.resolveBlocked(action);
    },
    nextTurn() {
      sim.nextTurn();
    },
    resolveTrial(choiceIndex: number) {
      sim.resolveTrial(choiceIndex);
    },
    toggleTwelveTables(open?: boolean) {
      sim.toggleTwelveTables(open);
    },
  };

  window.game = handle;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
