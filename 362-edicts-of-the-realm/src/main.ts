import Phaser from 'phaser';
import { deleteState, loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { SoundController } from './audio/SoundController';
import { PROVINCES } from './data/realmData';
import { MapScene } from './scenes/MapScene';
import { RealmSimulation } from './sim/RealmSimulation';
import { InvestmentKey, LifetimeRecords, ProvinceId, SavePayload } from './types';
import { HudController } from './ui/HudController';

const SAVE_KEY = 'edicts_realm_save_v1';
const RECORDS_KEY = 'edicts_realm_records_v1';

const DEFAULT_RECORDS: LifetimeRecords = {
  bestScore: 0,
  victories: 0,
  fastestYears: null,
};

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => {});
  }

  const sim = new RealmSimulation();
  const sound = new SoundController();
  void sound.preload();

  let savedRun: SavePayload | null = null;
  let records: LifetimeRecords = { ...DEFAULT_RECORDS };

  const mapScene = new MapScene();
  let hud!: HudController;

  const startNewGame = () => {
    void deleteState(SAVE_KEY);
    savedRun = null;
    hud.setHasSavedRun(false);
    sim.startNewGame();
  };

  const continueSavedGame = () => {
    if (savedRun) {
      sim.hydrateFromSave(savedRun);
    } else {
      startNewGame();
    }
  };

  hud = new HudController(sim, sound, {
    onStartNew: startNewGame,
    onContinueSaved: continueSavedGame,
    getRecords: () => records,
  });
  hud.setStartEnabled(false);

  mapScene.configure(
    sim,
    (id: ProvinceId) => {
      if (sim.screen !== 'playing') return;
      sound.unlockAndStartBgm();
      sound.play('click');
      sim.selectProvince(id);
    },
    () => {
      hud.setStartEnabled(true);
    },
  );

  // Phaser 4 responsive full-viewport config
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1b4e57',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  });

  // WebGL context loss safeguard
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Load persisted records & active save
  const [loadedRecords, loadedSave] = await Promise.all([
    loadState<LifetimeRecords>(RECORDS_KEY, DEFAULT_RECORDS),
    loadState<SavePayload | null>(SAVE_KEY, null),
  ]);
  if (loadedRecords && typeof loadedRecords === 'object') {
    records = {
      bestScore: Number.isFinite(loadedRecords.bestScore) ? loadedRecords.bestScore : 0,
      victories: Number.isFinite(loadedRecords.victories) ? loadedRecords.victories : 0,
      fastestYears:
        loadedRecords.fastestYears !== null && Number.isFinite(loadedRecords.fastestYears)
          ? loadedRecords.fastestYears
          : null,
    };
  }
  if (loadedSave && typeof loadedSave === 'object' && loadedSave.schemaVersion === 1) {
    savedRun = loadedSave;
    hud.setHasSavedRun(true);
  }

  // Event-driven checkpoints + periodic/tab-close auto-save
  const persistCheckpoint = () => {
    if (sim.screen === 'playing') {
      void saveState(SAVE_KEY, sim.toSavePayload());
    }
  };
  sim.on('invested', persistCheckpoint);
  sim.on('seasonAdvanced', persistCheckpoint);
  sim.on('monsoonResolved', persistCheckpoint);
  sim.on('gameEnded', (result) => {
    const score = sim.getScore();
    records.bestScore = Math.max(records.bestScore, score);
    if (result === 'victory') {
      records.victories += 1;
      if (records.fastestYears === null || sim.year < records.fastestYears) {
        records.fastestYears = sim.year;
      }
    }
    void saveState(RECORDS_KEY, records);
    void deleteState(SAVE_KEY);
    savedRun = null;
    hud.setHasSavedRun(false);
  });

  registerAutoSave(
    () => {
      if (sim.screen !== 'playing') return undefined;
      return {
        [SAVE_KEY]: sim.toSavePayload(),
        [RECORDS_KEY]: records,
      };
    },
    { intervalMs: 12000 },
  );

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (sim.screen === 'title' && (e.code === 'Space' || e.code === 'Enter')) {
      e.preventDefault();
      sound.unlockAndStartBgm();
      sound.play('click');
      startNewGame();
      return;
    }
    if (e.code === 'KeyM') {
      sound.unlockAndStartBgm();
      sound.toggleMute();
      hud.syncMuteIcon();
      return;
    }
    if (sim.screen !== 'playing') return;

    if (e.code === 'Escape') {
      sim.selectProvince(null);
      return;
    }
    if (e.code === 'Space' && !sim.monsoonPending) {
      e.preventDefault();
      sound.unlockAndStartBgm();
      sim.nextSeason();
      return;
    }
    const digitMatch = /^Digit([1-5])$/.exec(e.code);
    if (digitMatch) {
      const idx = Number(digitMatch[1]) - 1;
      if (PROVINCES[idx]) {
        sound.unlockAndStartBgm();
        sound.play('click');
        sim.selectProvince(PROVINCES[idx].id);
      }
    }
  });

  // Expose deterministic window.game handle for playtesting & inspection
  const syncGameHandle = () => {
    const emPos = mapScene.getEmissaryWorldPos();
    const avgStab = sim.getAverageStability();
    window.game = {
      state: {
        screen: sim.screen,
        score: sim.getScore(),
        lives: avgStab <= 0 ? 0 : Math.max(1, Math.ceil(avgStab / 20)),
        revenue: sim.revenue,
        avgStability: avgStab,
        era: sim.era,
        turn: sim.turn,
        year: sim.year,
        season: sim.getSeason(),
        academiesBuilt: sim.getTotalLevel('academy'),
        edictsBuilt: sim.getTotalLevel('edicts'),
        monsoonPending: sim.monsoonPending,
        selectedProvince: sim.selectedProvince,
        player: { x: emPos.x, y: emPos.y, province: sim.emissaryProvince },
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          mapScene.stepSimulation(dt);
        }
        syncGameHandle();
      },
      pause() {
        mapScene.setPaused(true);
      },
      resume() {
        mapScene.setPaused(false);
      },
      selectProvince(id: ProvinceId) {
        sim.selectProvince(id);
      },
      invest(id: ProvinceId, key: InvestmentKey) {
        return sim.invest(id, key);
      },
      nextSeason() {
        sim.nextSeason();
      },
      resolveMonsoon(gamble: boolean) {
        sim.resolveMonsoon(gamble);
      },
      startNewGame() {
        startNewGame();
      },
    };
  };

  sim.on('stateChanged', syncGameHandle);
  syncGameHandle();
  hud.render();
}

void bootstrap();
