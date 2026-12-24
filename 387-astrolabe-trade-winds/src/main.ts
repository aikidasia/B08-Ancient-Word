import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { VoyageAudio } from './audioManager';
import { VoyageScene } from './scenes/VoyageScene';
import { UIController } from './uiController';
import type { SaveRecord } from './types';

const SAVE_KEY = 'astrolabe_trade_winds_record_v1';
const DEFAULT_RECORD: SaveRecord = {
  schemaVersion: 1,
  bestScore: 0,
  bestDays: null,
  victories: 0,
};

/**
 * Phaser 4 TileSprite hardware-repeat UV patch so trilinear mipmapping
 * does not flash 1-2px seams across tiled ocean parchment borders.
 */
function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => Record<string, unknown> } })
    ?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite') as
    | { _renderOptions: { wrapFrame: boolean } }
    | undefined;
  const texturer = nodes?.getNode?.('TexturerTileSprite') as
    | {
        _hwRepeatPatched?: boolean;
        run: (ctx: unknown, go: { isCropped?: boolean }, el: unknown) => void;
        frame?: {
          u0: number;
          v0: number;
          u1: number;
          v1: number;
          source?: { glTexture?: { wrapS: number; wrapT: number } };
        };
        uvMatrix: { quad: number[] };
      }
    | undefined;
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (ctx, go, el) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f?.u0 === 0 &&
      f?.v0 === 1 &&
      f?.u1 === 1 &&
      f?.v1 === 0;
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
  // Wait for Spectral OFL fonts before rendering canvas cartographic text
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 1200)),
      ]);
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const rawRecord = await loadState<SaveRecord>(SAVE_KEY, DEFAULT_RECORD);
  const record: SaveRecord = {
    schemaVersion: 1,
    bestScore: Number.isFinite(rawRecord?.bestScore) ? rawRecord.bestScore : 0,
    bestDays: Number.isFinite(rawRecord?.bestDays) ? rawRecord.bestDays : null,
    victories: Number.isFinite(rawRecord?.victories) ? rawRecord.victories : 0,
  };

  const audio = new VoyageAudio();
  const scene = new VoyageScene();
  const ui = new UIController(scene, audio);

  scene.configure(
    audio,
    {
      onReady: () => {
        ui.setSceneReady(record.bestScore, record.bestDays);
      },
      onHudUpdate: (snap) => ui.updateHud(snap),
      onToast: (msg) => ui.showToast(msg),
      onOpenAstrolabe: () => ui.openAstrolabe(),
      onOpenPort: (port) => ui.openPort(port),
      onEndVoyage: (victory, snap) => {
        if (victory) {
          record.victories += 1;
          record.bestScore = Math.max(record.bestScore, snap.score);
          record.bestDays = record.bestDays === null ? snap.day : Math.min(record.bestDays, snap.day);
          void saveState(SAVE_KEY, record);
        }
        ui.showEndScreen(victory, snap);
      },
    },
    record.bestScore,
    record.bestDays,
  );

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#dfd2b5',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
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
    scene.setManualPaused(true);
  });
  game.canvas?.addEventListener('webglcontextrestored', () => {
    scene.setManualPaused(false);
  });

  // Expose deterministic window.game debug & playtest handle
  window.game = {
    get state() {
      const snap = scene.getHudSnapshot();
      return {
        screen: snap.screen === 'victory' ? 'gameover' : snap.screen,
        score: snap.score,
        lives: Math.ceil(snap.hull / 25),
        player: {
          x: Math.round(scene.shipX),
          y: Math.round(scene.shipY),
          heading: Number(scene.heading.toFixed(3)),
          sailAngle: Number(scene.sailAngle.toFixed(3)),
          speedKnots: snap.speedKnots,
          water: snap.water,
          citrus: snap.citrus,
          morale: snap.morale,
          hull: snap.hull,
          gold: snap.gold,
          day: snap.day,
          latitudeDeg: Number(snap.latitudeDeg.toFixed(2)),
          latitudeLocked: snap.latitudeLocked,
        },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds / (1 / 60)));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
      }
    },
    pause() {
      scene.setManualPaused(true);
    },
    resume() {
      scene.setManualPaused(false);
    },
    startVoyage() {
      ui.handleStartVoyage();
    },
    restartVoyage() {
      ui.handleStartVoyage();
    },
  };
}

void boot();
