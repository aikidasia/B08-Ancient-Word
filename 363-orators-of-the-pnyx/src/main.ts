import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { AssemblyScene } from './scenes/AssemblyScene';
import { AudioController } from './systems/audio';
import { AssemblySim } from './systems/simulation';
import { SaveRecord } from './types';
import { HudController } from './ui/HudController';

const DEFAULT_RECORD: SaveRecord = { bestScore: 0, termsCompleted: 0 };

async function boot(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const audio = new AudioController();
  void audio.preload();

  const sim = new AssemblySim();
  let saveRecord = await loadState<SaveRecord>('orators_pnyx_record', DEFAULT_RECORD);
  if (!saveRecord || typeof saveRecord !== 'object') {
    saveRecord = { ...DEFAULT_RECORD };
  }

  let activeScene: AssemblyScene | null = null;
  let paused = false;

  const hud = new HudController(sim, audio, () => {
    sim.startNewTerm();
  });
  hud.setBestScore(saveRecord);

  // Phaser 4 Game Configuration
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1B1612',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [AssemblyScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  game.events.on('assembly-scene-ready', (scene: AssemblyScene) => {
    activeScene = scene;
    scene.syncState(sim.getSnapshot());
  });

  // Sync simulation events -> Phaser scene + Audio + HUD + Persistent Storage
  sim.on('stateChanged', (snap) => {
    hud.render(snap);
    activeScene?.syncState(snap);

    if (snap.screen === 'gameover') {
      const newBest = Math.max(saveRecord.bestScore, snap.score);
      const terms = saveRecord.termsCompleted + (snap.victory ? 1 : 0);
      if (newBest !== saveRecord.bestScore || terms !== saveRecord.termsCompleted) {
        saveRecord = { bestScore: newBest, termsCompleted: terms };
        hud.setBestScore(saveRecord);
        void saveState('orators_pnyx_record', saveRecord);
      }
    }
  });

  sim.on('tacticUsed', () => {
    activeScene?.triggerOratorGesture();
  });

  sim.on('voteResolved', ({ passed, isNavalFail, isPopulistCrisis }) => {
    activeScene?.triggerOratorGesture();
    activeScene?.launchVotePebbles(passed);
    if (isNavalFail) {
      audio.play('spartan', 0.85);
      activeScene?.triggerSpartanShake();
    } else if (isPopulistCrisis) {
      audio.play('murmur', 0.85);
      activeScene?.triggerSpartanShake();
    } else if (passed) {
      audio.play('cheer', 0.78);
    } else {
      audio.play('murmur', 0.75);
    }
  });

  sim.on('ostracismResolved', ({ banished }) => {
    activeScene?.launchOstrakaShards(Boolean(banished));
    if (banished) {
      audio.play('murmur', 0.82);
    } else {
      audio.play('cheer', 0.72);
    }
  });

  sim.on('spartanAlert', () => {
    activeScene?.triggerSpartanShake();
  });

  sim.on('coinSpent', () => {
    audio.play('coin', 0.65);
  });

  // Keyboard shortcuts for desktop accessibility
  window.addEventListener('keydown', (e) => {
    const snap = sim.getSnapshot();
    if (snap.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      audio.unlockAndStartBgm();
      audio.play('klepsydra', 0.8);
      sim.startNewTerm();
    } else if (snap.screen === 'playing' && snap.phase === 'result' && e.key === 'Enter') {
      e.preventDefault();
      audio.play('klepsydra', 0.7);
      sim.nextTurn();
    } else if (snap.screen === 'playing' && snap.phase === 'agenda') {
      if (e.key === '1' || e.key === '2' || e.key === '3') {
        audio.play('click', 0.65);
        sim.selectPolicy(Number(e.key) - 1);
      }
    }
  });

  // Render initial title screen
  hud.render(sim.getSnapshot());

  // Expose typed window.game handle for deterministic testing & inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      if (paused) return;
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        activeScene?.stepSimulation(dt);
      }
    },
    pause() {
      paused = true;
      game.scene.pause('AssemblyScene');
    },
    resume() {
      paused = false;
      game.scene.resume('AssemblyScene');
    },
    startGame() {
      sim.startNewTerm();
    },
    selectPolicy(index: number) {
      sim.selectPolicy(index);
    },
    callVote() {
      sim.callVote();
    },
    nextTurn() {
      sim.nextTurn();
    },
  };
}

void boot();
