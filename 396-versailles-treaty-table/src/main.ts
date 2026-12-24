import Phaser from 'phaser';
import { CLAUSES } from './data/treatyData';
import { TreatySimulation } from './simulation/engine';
import { SoundManager } from './audio/soundManager';
import { TableScene } from './scenes/TableScene';
import { HudController } from './ui/hudController';
import { DelegationId, GameHandle } from './types';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback serif if font loading fails
    }
  }

  const sim = new TreatySimulation();
  const sound = new SoundManager();
  void sound.preload();

  const tableScene = new TableScene();
  const uiRoot = document.getElementById('ui-root');
  if (!uiRoot) {
    throw new Error('Missing #ui-root container');
  }

  let paused = false;

  const hud = new HudController(uiRoot, sim, sound, {
    onStartGame: () => {
      sound.unlockAndStartBgm();
      sound.playSfx('wax_stamp', 0.72);
      sim.startGame();
    },
    onSealClause: (clauseId: string, choiceId: string) => {
      sound.unlockAndStartBgm();
      const res = sim.sealClause(clauseId, choiceId);
      if (res.ok) {
        sound.playSfx('wax_stamp', 0.85);
        tableScene.animateWaxSealStamp(clauseId);
        if (res.crisisTriggered) {
          window.setTimeout(() => {
            sound.playSfx('crisis', 0.78);
          }, 260);
        }
      } else {
        sound.playSfx('click', 0.5);
      }
    },
    onBackroomDeal: (delegationId: DelegationId) => {
      sound.unlockAndStartBgm();
      const ok = sim.executeBackroomDeal(delegationId);
      sound.playSfx(ok ? 'deal' : 'click', ok ? 0.75 : 0.45);
    },
    onResolveCrisis: (optionId: string) => {
      sound.unlockAndStartBgm();
      const ok = sim.resolveCrisis(optionId);
      sound.playSfx(ok ? 'deal' : 'click', ok ? 0.8 : 0.45);
    },
    onRatifyTreaty: () => {
      sound.unlockAndStartBgm();
      if (sim.ratifyTreaty()) {
        sound.playSfx('ratify', 0.88);
        tableScene.animateGrandRatification();
      }
    },
    onRestart: () => {
      sound.unlockAndStartBgm();
      sim.restart();
    },
  });

  tableScene.bind(sim, {
    onSelectClause: (clauseId: string) => {
      sound.unlockAndStartBgm();
      sound.playSfx('quill', 0.55);
      sim.selectClause(clauseId);
    },
    onClickCrisis: () => {
      sound.unlockAndStartBgm();
      hud.openCrisisModal();
    },
    onReady: () => {
      hud.setSceneReady(true);
    },
  });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#261a12',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      powerPreference: 'high-performance',
    },
    scene: [tableScene],
  };

  const game = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting and inspection
  const handle: GameHandle = {
    get state() {
      const s = sim.getState();
      const activeClause = sim.getClause(s.selectedClauseId) ?? CLAUSES[0];
      return {
        screen: s.screen,
        score: sim.computeLiveScore(),
        lives: Math.min(...Object.values(s.delegations)),
        sealedCount: sim.getSealedCount(),
        totalClauses: CLAUSES.length,
        politicalCapital: s.politicalCapital,
        economicStability: s.economicStability,
        democraticResilience: s.democraticResilience,
        revisionistResentment: s.revisionistResentment,
        delegations: { ...s.delegations },
        activeCrisisId: s.activeCrisisId,
        player: {
          x: Math.round(activeClause.mapX * 1000),
          y: Math.round(activeClause.mapY * 1000),
        },
      };
    },
    sim(seconds: number) {
      if (paused) return;
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        tableScene.stepSimulation(dt);
      }
    },
    pause() {
      paused = true;
      game.scene.pause('TableScene');
    },
    resume() {
      paused = false;
      game.scene.resume('TableScene');
    },
    startGame() {
      sim.startGame();
    },
    selectClause(clauseId: string) {
      sim.selectClause(clauseId);
    },
    sealClause(clauseId: string, choiceId: string) {
      const res = sim.sealClause(clauseId, choiceId);
      if (res.ok) {
        tableScene.animateWaxSealStamp(clauseId);
      }
      return res.ok;
    },
    resolveCrisis(optionId: string) {
      return sim.resolveCrisis(optionId);
    },
    ratifyTreaty() {
      const ok = sim.ratifyTreaty();
      if (ok) {
        tableScene.animateGrandRatification();
      }
      return ok;
    },
    restart() {
      sim.restart();
    },
  };

  window.game = handle;
}

void bootstrap();
