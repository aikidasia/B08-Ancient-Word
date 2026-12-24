import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { MapScene } from './scenes/MapScene';
import { SimulationEngine } from './simulation';
import { ScenarioId } from './types';
import { UIController } from './ui';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => any } })?.renderNodes;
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
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready.catch(() => undefined);
  }

  const sim = new SimulationEngine('congo');

  const audio = createAudio({
    bgmVolume: 0.36,
    sfxVolume: 0.65,
    muteStorageKey: 'borders_of_extraction_muted'
  });

  audio.load({
    bgm: 'assets/audio/atlas_theme.mp3',
    click: 'assets/audio/sfx_click.wav',
    rail: 'assets/audio/sfx_rail.wav',
    local: 'assets/audio/sfx_local.wav',
    stamp: 'assets/audio/sfx_stamp.wav',
    unrest: 'assets/audio/sfx_unrest.wav',
    turn: 'assets/audio/sfx_turn.wav',
    victory: 'assets/audio/sfx_victory.wav'
  }).catch(() => undefined);

  sim.on('sfx', (key: string) => {
    audio.playSfx(key);
  });

  const mapScene = new MapScene();
  mapScene.bindSimulation(sim);

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#dfd2b6',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR'
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat
    },
    scene: [mapScene]
  });

  // Handle WebGL context loss gracefully
  phaserGame.events.once('ready', () => {
    const canvas = phaserGame.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  new UIController(sim, audio, () => mapScene);

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      const s = sim.state;
      const selected = s.selectedNodeId ? sim.getNode(s.selectedNodeId) : s.nodes[0];
      return {
        screen: s.screen,
        score: s.score,
        lives: Math.max(0, Math.ceil(s.sovereignty / 25)),
        player: { x: selected?.x ?? 600, y: selected?.y ?? 380 },
        year: s.year,
        epoch: s.epoch,
        scenarioId: s.scenarioId,
        sovereignty: s.sovereignty,
        unrest: s.unrest,
        treasury: s.treasury,
        diplomacy: s.diplomacy,
        extractiveLines: s.edges.filter((e) => e.network === 'extractive').length,
        localLines: s.edges.filter((e) => e.network === 'local').length,
        layers: { ...s.layers }
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        mapScene.update(i * 16.67, 16.67);
      }
    },
    pause() {
      phaserGame.scene.pause('MapScene');
    },
    resume() {
      phaserGame.scene.resume('MapScene');
    },
    startScenario(id: ScenarioId) {
      sim.loadScenario(id, true);
    },
    advanceTurn() {
      sim.advanceEpoch();
    }
  };
}

bootstrap();
