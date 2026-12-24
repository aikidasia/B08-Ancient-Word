import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { AudioController } from './audio/sfx';
import { POWER_ORDER } from './data/scenario';
import { MapScene } from './scenes/MapScene';
import {
  actionCoolingOff,
  actionDeescalate,
  actionDeterrenceTreaty,
  actionEmergencySummit,
  actionPublicPressure,
  actionRailwayOrder,
  advanceDay,
  createInitialState,
  type ActionFeedback,
} from './sim/engine';
import { HudController } from './ui/HudController';
import type { GameState, PowerId } from './types';

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed if fonts API is unavailable
  }

  const bus = new EventEmitter();
  const audio = new AudioController();
  let state: GameState = createInitialState();

  const syncWindowHandle = () => {
    if (!window.game) return;
    const p = state.powers[state.selectedPower];
    window.game.state.screen = state.screen;
    window.game.state.score = state.score;
    window.game.state.lives = Math.max(0, Math.round(state.stability / 25));
    window.game.state.day = state.day;
    window.game.state.tension = state.tension;
    window.game.state.stability = state.stability;
    window.game.state.prestige = state.prestige;
    window.game.state.ap = state.ap;
    window.game.state.deterrenceCount = state.deterrenceCount;
    window.game.state.outcome = state.outcome;
    window.game.state.selectedPower = state.selectedPower;
    window.game.state.player = { x: p.nx, y: p.ny };
  };

  const applyFeedback = (fb: ActionFeedback, shakeOnEscalation = false) => {
    audio.play(fb.sfx);
    if (!fb.ok) {
      bus.emit('toast', fb.message);
      return;
    }
    const shouldShake =
      shakeOnEscalation &&
      Boolean(fb.defiance || (fb.escalatedPowers && fb.escalatedPowers.length > 0));
    hud.render(state);
    syncWindowHandle();
    bus.emit('state:changed', { shake: shouldShake });
    if (fb.defiance) {
      bus.emit('toast', fb.message);
    }
  };

  const startGame = () => {
    void audio.unlockAndStart();
    if (state.screen === 'title') {
      state.screen = 'playing';
      audio.play('stamp');
      hud.render(state);
      syncWindowHandle();
      bus.emit('state:changed', { shake: false });
    }
  };

  const restartGame = () => {
    void audio.unlockAndStart();
    state = createInitialState(19140628 + Math.floor(Math.random() * 1000));
    state.screen = 'playing';
    audio.play('pageTurn');
    hud.render(state);
    syncWindowHandle();
    bus.emit('state:changed', { shake: false });
  };

  const selectPower = (id: PowerId) => {
    void audio.unlockAndStart();
    if (state.selectedPower === id) return;
    state.selectedPower = id;
    audio.play('click', { rate: 1.05 });
    hud.render(state);
    syncWindowHandle();
    bus.emit('state:changed', { shake: false });
  };

  const doAdvanceDay = () => {
    void audio.unlockAndStart();
    const fb = advanceDay(state);
    applyFeedback(fb, true);
  };

  const hud = new HudController(bus, {
    onStart: startGame,
    onRestart: restartGame,
    onSelectPower: selectPower,
    onCoolingOff: () => {
      void audio.unlockAndStart();
      applyFeedback(actionCoolingOff(state, state.selectedPower));
    },
    onDeescalate: () => {
      void audio.unlockAndStart();
      applyFeedback(actionDeescalate(state, state.selectedPower), true);
    },
    onDeterrence: () => {
      void audio.unlockAndStart();
      applyFeedback(actionDeterrenceTreaty(state, state.selectedPower));
    },
    onRailwayOrder: () => {
      void audio.unlockAndStart();
      applyFeedback(actionRailwayOrder(state, state.selectedPower), true);
    },
    onEmergencySummit: () => {
      void audio.unlockAndStart();
      applyFeedback(actionEmergencySummit(state));
    },
    onPublicPressure: (mode) => {
      void audio.unlockAndStart();
      applyFeedback(actionPublicPressure(state, mode));
    },
    onAdvanceDay: doAdvanceDay,
    onToggleMute: () => {
      void audio.unlockAndStart();
      return audio.toggleMute();
    },
  });

  bus.on('power:select', (id: PowerId) => {
    if (state.screen === 'playing') {
      selectPower(id);
    }
  });

  bus.on('scene:ready', () => {
    hud.setSceneReady(true);
    hud.render(state);
    syncWindowHandle();
  });

  // Keyboard shortcuts for crisp desktop play
  window.addEventListener('keydown', (ev) => {
    if (ev.repeat) return;
    if (state.screen === 'title') {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        startGame();
      }
      return;
    }
    if (state.screen === 'gameover') {
      if (ev.key === 'Enter' || ev.key === 'r' || ev.key === 'R') {
        ev.preventDefault();
        restartGame();
      }
      return;
    }
    if (ev.key === ' ' || ev.key === 'Enter') {
      if (document.activeElement?.tagName !== 'BUTTON') {
        ev.preventDefault();
        doAdvanceDay();
      }
    } else if (ev.key >= '1' && ev.key <= '6') {
      const idx = Number(ev.key) - 1;
      const pid = POWER_ORDER[idx];
      if (pid) selectPower(pid);
    } else if (ev.key === 'm' || ev.key === 'M') {
      audio.toggleMute();
    } else if (ev.key === '?' || ev.key === 'h' || ev.key === 'H') {
      hud.toggleLegend();
    } else if (ev.key === 'Escape') {
      hud.toggleLegend(false);
    }
  });

  // Create Phaser 4 WebGL game
  const container = document.getElementById('game-canvas-wrap')!;
  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    backgroundColor: '#1a130d',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      roundPixels: false,
    },
    scene: [],
  });

  phaserGame.scene.add('MapScene', MapScene, true, {
    bus,
    getState: () => state,
  });

  // Handle WebGL context loss gracefully
  phaserGame.events.once('ready', () => {
    const canvas = phaserGame.canvas;
    if (canvas) {
      canvas.style.touchAction = 'none';
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Expose deterministic window.game handle for pf-inspect / pf-playtest
  window.game = {
    state: {
      screen: state.screen,
      score: state.score,
      lives: 3,
      day: state.day,
      tension: state.tension,
      stability: state.stability,
      prestige: state.prestige,
      ap: state.ap,
      deterrenceCount: state.deterrenceCount,
      outcome: state.outcome,
      selectedPower: state.selectedPower,
      player: { x: state.powers.austria.nx, y: state.powers.austria.ny },
    },
    sim(seconds: number) {
      // Deterministic simulation step: advance 1 calendar day per 2 simulated seconds if playing
      const steps = Math.max(0, Math.floor(seconds / 2));
      for (let i = 0; i < steps && state.screen === 'playing'; i++) {
        advanceDay(state);
      }
      hud.render(state);
      syncWindowHandle();
      bus.emit('state:changed', { shake: false });
    },
    pause() {
      state.paused = true;
      phaserGame.scene.pause('MapScene');
    },
    resume() {
      state.paused = false;
      phaserGame.scene.resume('MapScene');
    },
    startGame,
    restart: restartGame,
    selectPower,
    advanceDay: doAdvanceDay,
    getFullState: () => state,
  };

  hud.render(state);
  syncWindowHandle();
}

void boot();
