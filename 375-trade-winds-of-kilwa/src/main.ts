import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { FORT_POS, WORLD_H, WORLD_W } from './data';
import { HarborScene } from './scenes/HarborScene';
import { HarborSimulation } from './simulation';
import { SavedRecords } from './types';
import { HarborUI } from './ui';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as any)?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (this: any, ctx: any, go: any, el: any) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

async function boot(): Promise<void> {
  // Wait briefly for local Spectral font before Phaser renders canvas text
  if (document.fonts?.ready) {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 400))]);
  }

  const audio = createAudio({
    bgmVolume: 0.35,
    sfxVolume: 0.65,
    muteStorageKey: 'kilwa_muted',
  });

  // Load audio assets in the background (played after user gesture)
  audio.load({
    bgm: 'assets/audio/bgm_kilwa.mp3',
    click: 'assets/audio/sfx_click.wav',
    coin: 'assets/audio/sfx_coin.wav',
    bell: 'assets/audio/sfx_bell.wav',
    wind: 'assets/audio/sfx_wind.wav',
    damage: 'assets/audio/sfx_damage.wav',
    dispute: 'assets/audio/sfx_dispute.wav',
    upgrade: 'assets/audio/sfx_upgrade.wav',
  });

  const sim = new HarborSimulation();

  // Hydrate persistent lifetime records safely
  const saved = await loadState<SavedRecords>('kilwa_records', {
    bestVolume: 0,
    bestGold: 0,
    bestYears: 1,
  });
  if (saved && typeof saved === 'object') {
    sim.records = {
      bestVolume: Number.isFinite(saved.bestVolume) ? saved.bestVolume : 0,
      bestGold: Number.isFinite(saved.bestGold) ? saved.bestGold : 0,
      bestYears: Number.isFinite(saved.bestYears) ? saved.bestYears : 1,
    };
  }

  sim.on('save-records', (rec: SavedRecords) => {
    saveState('kilwa_records', rec).catch(() => {});
  });

  const ui = new HarborUI(sim, audio);
  const scene = new HarborScene();
  scene.bindContext(sim, ui);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#145e66',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
      width: '100%',
      height: '100%',
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat,
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sim.paused = true;
  });
  game.canvas?.addEventListener('webglcontextrestored', () => {
    sim.paused = false;
  });

  // Keyboard shortcuts (Space pause, 1/2 speed, Esc close panel)
  window.addEventListener('keydown', (e) => {
    if (sim.screen !== 'playing') return;
    if (e.code === 'Space') {
      e.preventDefault();
      sim.paused = !sim.paused;
      ui.renderAll();
    } else if (e.key === '1') {
      sim.paused = false;
      sim.speedMultiplier = 1;
      ui.renderAll();
    } else if (e.key === '2') {
      sim.paused = false;
      sim.speedMultiplier = 2;
      ui.renderAll();
    } else if (e.key === 'Escape') {
      ui.selectDhow(null);
    }
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return {
        screen: sim.screen,
        score: sim.stats.tradeVolume * 10 + sim.stats.gold,
        lives: sim.stats.reputation,
        gold: sim.stats.gold,
        reputation: sim.stats.reputation,
        tradeVolume: sim.stats.tradeVolume,
        month: sim.getMonthName(),
        year: sim.stats.year,
        season: sim.getCurrentSeason(),
        berthsOccupied: sim.dhows.filter((d) => d.berthIndex >= 0).length,
        warehouseUsed: sim.warehouse.length,
        player: { x: FORT_POS.x, y: FORT_POS.y },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      ui.renderAll();
    },
    pause() {
      sim.paused = true;
      ui.renderAll();
    },
    resume() {
      sim.paused = false;
      ui.renderAll();
    },
    setSpeed(mult: number) {
      sim.speedMultiplier = mult;
      ui.renderAll();
    },
    triggerSampleDispute() {
      sim.triggerSampleDispute();
    },
  };

  void WORLD_W;
  void WORLD_H;
}

boot();
