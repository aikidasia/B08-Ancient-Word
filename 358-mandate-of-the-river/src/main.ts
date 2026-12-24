import Phaser from 'phaser';
import {
  deleteState,
  loadState,
  registerAutoSave,
  saveState,
} from '@pillowfort/web-kit/platform';
import {
  DecreeId,
  LifetimeRecords,
  PillarId,
  RunState,
} from './types';
import {
  canAfford,
  createInitialRunState,
  getSeasonName,
  hydrateRunState,
  resolveSeason,
  trimAllocationsToBudget,
} from './simulation';
import { GameAudio } from './audio';
import { RiverWorldScene } from './scenes/RiverWorldScene';
import { HudController } from './ui/HudController';

const SAVE_KEY = 'mandate_river_run_v1';
const RECORDS_KEY = 'mandate_river_records_v1';

const DEFAULT_RECORDS: LifetimeRecords = {
  bestScore: 0,
  goldenAges: 0,
  longestReign: 0,
};

async function bootstrap(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed cleanly even if fonts.ready is unsupported
  }

  const audio = new GameAudio();
  void audio.init();

  let state: RunState = createInitialRunState();
  let savedRun: RunState | null = null;
  let records: LifetimeRecords = { ...DEFAULT_RECORDS };
  let isPaused = false;

  const worldScene = new RiverWorldScene();

  const persistRecords = () => {
    records.bestScore = Math.max(records.bestScore, state.score);
    records.longestReign = Math.max(records.longestReign, state.seasonsSurvived);
    void saveState(RECORDS_KEY, records);
  };

  const persistActiveRun = () => {
    if (state.screen === 'playing' || state.screen === 'chronicle') {
      void saveState(SAVE_KEY, state);
    } else if (state.screen === 'gameover') {
      void deleteState(SAVE_KEY);
    }
  };

  const syncAll = (animateEvent = false) => {
    hud.render(state);
    worldScene.syncState(state, animateEvent);
    syncWindowHandle();
  };

  const startNewRun = () => {
    audio.unlockAndStartBgm();
    audio.playGong();
    void deleteState(SAVE_KEY);
    savedRun = null;
    state = createInitialRunState();
    state.screen = 'playing';
    hud.setRecords(records, false);
    syncAll(false);
    persistActiveRun();
  };

  const continueSavedRun = () => {
    audio.unlockAndStartBgm();
    audio.playChime();
    if (savedRun) {
      state = savedRun;
      state.screen = 'playing';
    } else {
      state = createInitialRunState();
      state.screen = 'playing';
    }
    syncAll(false);
  };

  const adjustPillar = (pillar: PillarId, delta: number) => {
    if (state.screen !== 'playing') return;
    audio.unlockAndStartBgm();
    const nextVal = Math.max(0, Math.min(3, state.allocations[pillar] + delta));
    const nextAlloc = { ...state.allocations, [pillar]: nextVal };
    if (nextVal !== state.allocations[pillar] && canAfford(state, nextAlloc, state.selectedDecree)) {
      state.allocations = nextAlloc;
      audio.playClick();
      syncAll(false);
    }
  };

  const selectDecree = (decreeId: DecreeId) => {
    if (state.screen !== 'playing') return;
    audio.unlockAndStartBgm();
    state.selectedDecree = decreeId;
    trimAllocationsToBudget(state);
    audio.playClick();
    syncAll(false);
  };

  const sealSeason = () => {
    if (state.screen !== 'playing') return;
    audio.unlockAndStartBgm();
    audio.playSeal();

    const report = resolveSeason(state);
    const nextScreen = state.screen as string;

    if (report.dikeBreached) {
      audio.playFlood();
    } else if (report.hazard === 'drought') {
      audio.playDrought();
    } else if (nextScreen === 'victory' || nextScreen === 'gameover' || Math.abs(report.mandateDelta) >= 8) {
      audio.playGong();
    } else {
      audio.playChime();
    }

    if (nextScreen === 'victory') {
      records.goldenAges += 1;
    }
    persistRecords();
    persistActiveRun();
    syncAll(true);
  };

  const dismissChronicle = () => {
    if (state.screen !== 'chronicle') return;
    audio.unlockAndStartBgm();
    audio.playClick();
    state.screen = 'playing';
    persistActiveRun();
    syncAll(false);
  };

  const continueEndless = () => {
    if (state.screen !== 'victory') return;
    audio.unlockAndStartBgm();
    audio.playGong();
    state.endless = true;
    state.turn += 1;
    state.seasonIndex = (state.seasonIndex + 1) % 4;
    state.year = Math.floor((state.turn - 1) / 4) + 1;
    state.screen = 'playing';
    persistActiveRun();
    syncAll(false);
  };

  const hud = new HudController({
    onStartNew: startNewRun,
    onContinue: continueSavedRun,
    onAdjustPillar: adjustPillar,
    onSelectDecree: selectDecree,
    onSealSeason: sealSeason,
    onDismissChronicle: dismissChronicle,
    onContinueEndless: continueEndless,
    onToggleMute: () => audio.toggleMute(),
  });

  hud.setMuteLabel(audio.isMuted());

  worldScene.setCallbacks(
    (pillar) => {
      audio.unlockAndStartBgm();
      audio.playClick();
      hud.focusPillar(pillar);
    },
    () => {
      syncAll(false);
    }
  );

  // Load persisted records & run asynchronously
  const [rawRecords, rawSave] = await Promise.all([
    loadState<Partial<LifetimeRecords>>(RECORDS_KEY, DEFAULT_RECORDS),
    loadState<unknown>(SAVE_KEY, null),
  ]);

  if (rawRecords && typeof rawRecords === 'object') {
    records = {
      bestScore: Number.isFinite(rawRecords.bestScore) ? Number(rawRecords.bestScore) : 0,
      goldenAges: Number.isFinite(rawRecords.goldenAges) ? Number(rawRecords.goldenAges) : 0,
      longestReign: Number.isFinite(rawRecords.longestReign) ? Number(rawRecords.longestReign) : 0,
    };
  }
  savedRun = hydrateRunState(rawSave);
  hud.setRecords(records, Boolean(savedRun));

  registerAutoSave(
    () => {
      const payload: Record<string, unknown> = {
        [RECORDS_KEY]: records,
      };
      if (state.screen === 'playing' || state.screen === 'chronicle') {
        payload[SAVE_KEY] = state;
      }
      return payload;
    },
    { intervalMs: 12000 }
  );

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#e9dcc0',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    scene: [worldScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Keyboard shortcuts for snappy desktop play & accessibility
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (e.code === 'Enter' || e.code === 'Space') {
      if (state.screen === 'title') {
        e.preventDefault();
        startNewRun();
      } else if (state.screen === 'playing') {
        e.preventDefault();
        sealSeason();
      } else if (state.screen === 'chronicle') {
        e.preventDefault();
        dismissChronicle();
      }
    } else if (state.screen === 'playing') {
      if (e.key === '1') selectDecree(state.availableDecrees[0]);
      else if (e.key === '2' && state.availableDecrees[1]) selectDecree(state.availableDecrees[1]);
      else if (e.key === '3' && state.availableDecrees[2]) selectDecree(state.availableDecrees[2]);
    }
  });

  // Light hardware gamepad polling for A/Enter confirm
  let prevConfirm = false;
  window.setInterval(() => {
    const pads = navigator.getGamepads?.();
    const pad = pads?.[0];
    const confirmPressed = Boolean(pad?.buttons?.[0]?.pressed);
    if (confirmPressed && !prevConfirm) {
      if (state.screen === 'title') startNewRun();
      else if (state.screen === 'playing') sealSeason();
      else if (state.screen === 'chronicle') dismissChronicle();
    }
    prevConfirm = confirmPressed;
  }, 100);

  const syncWindowHandle = () => {
    const mappedScreen =
      state.screen === 'chronicle'
        ? 'playing'
        : state.screen === 'victory'
        ? 'gameover'
        : state.screen;

    window.game = {
      state: {
        screen: mappedScreen,
        score: state.score,
        lives: state.mandate,
        mandate: state.mandate,
        turn: state.turn,
        year: state.year,
        season: getSeasonName(state.seasonIndex),
        bronze: state.bronze,
        grain: state.grain,
        dikes: state.dikes,
        morale: state.morale,
        frontier: state.frontier,
        floodStain: state.floodStain,
        player: worldScene.getCounselorPosition(),
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.round(seconds * 30));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          worldScene.stepSimulation(dt);
        }
      },
      pause() {
        isPaused = true;
        game.loop.sleep();
      },
      resume() {
        if (isPaused) {
          isPaused = false;
          game.loop.wake();
        }
      },
      startNewRun,
      resolveTurn: sealSeason,
    };
  };

  syncAll(false);
}

void bootstrap();
