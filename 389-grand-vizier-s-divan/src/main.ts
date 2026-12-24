import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { divanAudio } from './audio';
import { MapScene } from './MapScene';
import {
  advanceTurn,
  createInitialState,
  deployCovertIntrigue,
  modernizeArtillery,
  modernizePort,
  resolveUprising,
  setCharter,
  setTaxFarm,
} from './simulation';
import type { CharterType, EmpireGameState, TaxFarmLevel, UprisingAction } from './types';
import { DivanUI } from './ui';

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Fallback if fonts API unavailable
  }

  const bus = new EventEmitter();
  let state: EmpireGameState = createInitialState();

  const getState = (): EmpireGameState => state;

  const emitChange = (): void => {
    syncWindowHandle();
    bus.emit('stateChanged');
  };

  const handleStart = (): void => {
    void divanAudio.initAndUnlock().then(() => {
      divanAudio.play('chime');
    });
    state.screen = 'playing';
    state.selectedProvinceId = null;
    emitChange();
    bus.emit('toast', 'The Divan convenes. Tap any provincial seal to inspect and issue decrees.');
  };

  const handleRestart = (): void => {
    divanAudio.play('seal');
    state = createInitialState();
    state.screen = 'playing';
    emitChange();
    bus.emit('toast', 'A new reign begins in 1540 CE.');
  };

  const handleSelectProvince = (id: string | null): void => {
    if (state.screen !== 'playing' || state.activeEvent) return;
    state.selectedProvinceId = id;
    if (id) {
      divanAudio.play('scroll');
      bus.emit('provincePulse', { provinceId: id, color: 0xd4af37 });
    }
    emitChange();
  };

  const handleSetTaxFarm = (provinceId: string, level: TaxFarmLevel): void => {
    const res = setTaxFarm(state, provinceId, level);
    if (res.ok) {
      divanAudio.play('coin');
      bus.emit('provincePulse', { provinceId, color: 0xe6c15a });
      bus.emit('toast', res.message);
      emitChange();
    }
  };

  const handleSetCharter = (provinceId: string, charter: CharterType): void => {
    const res = setCharter(state, provinceId, charter);
    if (res.ok) {
      divanAudio.play('seal');
      bus.emit('provincePulse', {
        provinceId,
        color: charter === 'tolerant' ? 0x3eb489 : 0x9e2a2b,
      });
      bus.emit('toast', res.message);
      emitChange();
    }
  };

  const handleModernizePort = (provinceId: string): void => {
    const res = modernizePort(state, provinceId);
    if (res.ok) {
      divanAudio.play('chime');
      bus.emit('provincePulse', { provinceId, color: 0x60c5f1 });
      bus.emit('toast', res.message);
      emitChange();
    } else {
      bus.emit('toast', res.message);
    }
  };

  const handleModernizeArtillery = (provinceId: string): void => {
    const res = modernizeArtillery(state, provinceId);
    if (res.ok) {
      divanAudio.play('cannon');
      bus.emit('provincePulse', { provinceId, color: 0xd4af37 });
      bus.emit('toast', res.message);
      emitChange();
    } else {
      bus.emit('toast', res.message);
    }
  };

  const handleDeployIntrigue = (provinceId: string): void => {
    const res = deployCovertIntrigue(state, provinceId);
    if (res.ok) {
      divanAudio.play('scroll');
      bus.emit('provincePulse', { provinceId, color: 0x9b72f2 });
      bus.emit('toast', res.message);
      emitChange();
    } else {
      bus.emit('toast', res.message);
    }
  };

  const handleResolveUprising = (provinceId: string, action: UprisingAction): void => {
    const res = resolveUprising(state, provinceId, action);
    if (res.ok) {
      divanAudio.play(res.sfx);
      bus.emit('provincePulse', {
        provinceId,
        color: action === 'artillery' ? 0xd93b3b : 0x3eb489,
      });
      bus.emit('toast', res.message);
      emitChange();
    } else {
      bus.emit('toast', res.message);
    }
  };

  const handleEndTurn = (): void => {
    if (state.screen !== 'playing' || state.activeEvent) return;
    const summary = advanceTurn(state);
    const hasCrisis = state.provinces.some((p) => p.uprising || p.foreignMeddling);

    if (state.victory) {
      divanAudio.play(state.victory.won ? 'chime' : 'alert');
    } else if (state.activeEvent) {
      divanAudio.play('scroll');
    } else if (hasCrisis) {
      divanAudio.play('alert');
    } else {
      divanAudio.play('seal');
    }

    state.selectedProvinceId = null;
    emitChange();
    if (summary.headlines.length > 0 && !state.victory) {
      bus.emit('toast', summary.headlines[0]);
    }
  };

  const handleChooseEvent = (choiceId: string): void => {
    if (!state.activeEvent) return;
    const choice = state.activeEvent.choices.find((c) => c.id === choiceId);
    if (!choice) return;
    const outcome = choice.apply(state);
    state.activeEvent = null;
    divanAudio.play('seal');
    emitChange();
    bus.emit('toast', outcome);
  };

  bus.on('selectProvince', (id: string | null) => handleSelectProvince(id));

  const ui = new DivanUI(bus, getState, {
    onStart: handleStart,
    onRestart: handleRestart,
    onSelectProvince: handleSelectProvince,
    onSetTaxFarm: handleSetTaxFarm,
    onSetCharter: handleSetCharter,
    onModernizePort: handleModernizePort,
    onModernizeArtillery: handleModernizeArtillery,
    onDeployIntrigue: handleDeployIntrigue,
    onResolveUprising: handleResolveUprising,
    onEndTurn: handleEndTurn,
    onChooseEvent: handleChooseEvent,
    onToggleMute: () => divanAudio.toggleMute(),
  });
  ui.updateMuteButton(divanAudio.isMuted());

  const container = document.getElementById('game-container')!;
  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#112647',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [MapScene],
  });

  // Pass bus & state getter when starting MapScene
  phaserGame.scene.start('MapScene', { bus, getState });

  // WebGL context loss guard
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  const handle = {
    state: {
      screen: state.screen,
      score: state.score,
      lives: state.stability,
      turn: state.turn,
      treasury: state.treasury,
      stability: state.stability,
      artilleryStrength: state.artilleryStrength,
      selectedProvinceId: state.selectedProvinceId,
      activeEventId: state.activeEvent?.id ?? null,
      player: { x: 0.5, y: 0.5 },
    },
    sim(seconds: number): void {
      const scene = phaserGame.scene.getScene('MapScene') as MapScene | undefined;
      if (!scene) return;
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
      }
      syncWindowHandle();
    },
    pause(): void {
      state.paused = true;
      emitChange();
    },
    resume(): void {
      state.paused = false;
      emitChange();
    },
    startGame(): void {
      handleStart();
    },
    restart(): void {
      handleRestart();
    },
    selectProvince(id: string | null): void {
      handleSelectProvince(id);
    },
    endTurn(): void {
      handleEndTurn();
    },
  };

  function syncWindowHandle(): void {
    handle.state.screen = state.screen;
    handle.state.score = state.score;
    handle.state.lives = state.stability;
    handle.state.turn = state.turn;
    handle.state.treasury = state.treasury;
    handle.state.stability = state.stability;
    handle.state.artilleryStrength = state.artilleryStrength;
    handle.state.selectedProvinceId = state.selectedProvinceId;
    handle.state.activeEventId = state.activeEvent?.id ?? null;
  }

  window.game = handle;
  syncWindowHandle();
}

void boot();
