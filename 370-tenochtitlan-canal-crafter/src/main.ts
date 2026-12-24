import Phaser from 'phaser';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { SaveData } from './types';
import { GameAudio } from './audio';
import { CodexUI } from './ui';
import { GameScene } from './scenes/GameScene';
import { TILE_SIZE } from './simulation';

const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  bestScore: 0,
  bestDays: 1,
};

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (name: string) => any } })?.renderNodes;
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

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const loaded = await loadState<SaveData>('tenochtitlan_records', DEFAULT_SAVE);
  const saveData: SaveData = {
    schemaVersion: 1,
    bestScore: Number.isFinite(loaded?.bestScore) ? loaded.bestScore : 0,
    bestDays: Number.isFinite(loaded?.bestDays) ? loaded.bestDays : 1,
  };

  const audio = new GameAudio();
  void audio.init();

  const scene = new GameScene();

  const ui = new CodexUI({
    onStart: () => scene.startGame(),
    onRestart: () => scene.restartGame(),
    onContinueEndless: () => scene.continueEndless(),
    onSelectTool: (tool) => scene.selectTool(tool),
    onSelectSeed: (seed) => scene.selectSeed(seed),
    onToggleMarket: (open) => scene.toggleMarket(open),
    onToggleMute: () => {
      const muted = audio.toggleMute();
      ui.setMuted(muted);
    },
    onSell: (item) => {
      const res = scene.sim.sellItem(item);
      if (res.sfx) audio.playSfx(res.sfx);
      ui.setInspectorText(res.message);
      ui.syncHud(scene.sim);
    },
    onBuySeeds: (crop) => {
      const res = scene.sim.buySeeds(crop, 3);
      if (res.sfx) audio.playSfx(res.sfx);
      ui.setInspectorText(res.message);
      ui.syncHud(scene.sim);
    },
    onSetStance: (townId, stance) => {
      const res = scene.sim.setAltepetlStance(townId, stance);
      if (res.sfx) audio.playSfx(res.sfx);
      ui.setInspectorText(res.message);
      ui.syncHud(scene.sim);
    },
    onGiftTown: (townId) => {
      const res = scene.sim.giftAltepetl(townId);
      if (res.sfx) audio.playSfx(res.sfx);
      ui.setInspectorText(res.message);
      ui.syncHud(scene.sim);
    },
  });

  scene.configure(audio, ui, saveData, (score, days) => {
    saveData.bestScore = Math.max(saveData.bestScore, score);
    saveData.bestDays = Math.max(saveData.bestDays, days);
    void saveState('tenochtitlan_records', saveData);
  });

  registerAutoSave(
    () => ({
      tenochtitlan_records: {
        schemaVersion: 1,
        bestScore: Math.max(saveData.bestScore, scene.sim?.score || 0),
        bestDays: Math.max(saveData.bestDays, scene.sim?.day || 1),
      },
    }),
    { intervalMs: 12000 }
  );

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#123c45',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: (g: Phaser.Game) => {
        enableTileSpriteHardwareRepeat(g);
        const canvas = g.canvas;
        canvas?.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
        });
      },
    },
    scene: [scene],
  });

  // Expose deterministic window.game handle for playtesting & state inspection
  window.game = {
    get state() {
      const sim = scene.sim;
      return {
        screen: scene.screen,
        score: sim ? sim.score : 0,
        lives: sim ? Math.ceil(sim.stability / 25) : 4,
        day: sim ? sim.day : 1,
        cacao: sim ? sim.cacao : 80,
        stability: sim ? sim.stability : 100,
        activeEvent: sim ? sim.activeEvent.id : 'calm',
        selectedTool: sim ? sim.selectedTool : 'harvest',
        selectedSeed: sim ? sim.selectedSeed : 'maize',
        chinampaCount: sim ? sim.getChinampaCount() : 0,
        dikeCount: sim ? sim.getDikeCount() : 0,
        alliedCount: sim ? sim.getAlliedCount() : 0,
        rivalCount: sim ? sim.getRivalCount() : 0,
        marketOpen: ui.marketOpen,
        player: {
          x: Math.round(scene.playerX),
          y: Math.round(scene.playerY),
          gx: Math.floor(scene.playerX / TILE_SIZE),
          gy: Math.floor(scene.playerY / TILE_SIZE),
        },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
      }
    },
    pause() {
      game.scene.pause('GameScene');
    },
    resume() {
      game.scene.resume('GameScene');
    },
    openMarket() {
      scene.toggleMarket(true);
    },
    closeMarket() {
      scene.toggleMarket(false);
    },
  };
}

void bootstrap();
