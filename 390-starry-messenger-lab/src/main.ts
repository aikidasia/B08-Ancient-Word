import Phaser from 'phaser';
import { DEFENSE_QUESTIONS, VENUS_PHASES } from './data';
import { sound } from './audio';
import { ObservatoryScene } from './scenes/ObservatoryScene';
import { LabState, ModelType, SkyTarget, StageId, VenusPhaseId } from './types';
import { NotebookUI } from './ui';

function createInitialState(): LabState {
  return {
    screen: 'title',
    stage: 'lens',
    score: 0,
    lensClarity: 0,
    lensComplete: false,
    skyTarget: 'jupiter',
    jupiterNightIndex: 0,
    jupiterSketched: [
      [false, false, false, false],
      [false, false, false, false],
      [false, false, false, false],
      [false, false, false, false]
    ],
    jupiterComplete: false,
    venusCycleIndex: 0,
    venusRecorded: {
      crescent: false,
      quarter: false,
      gibbous: false,
      full: false
    },
    venusComplete: false,
    fogDensity: 0.05,
    isCrispAir: true,
    activeModel: 'ptolemaic',
    modelPlaying: true,
    orbitAngle: 0.4,
    ptolemaicObservedPhases: [],
    copernicanObservedPhases: [],
    proofJupiter: false,
    proofPtolemaicFails: false,
    proofCopernicanMatches: false,
    defenseStep: 0,
    defenseFeedback: '',
    victory: false
  };
}

let state: LabState = createInitialState();
const scene = new ObservatoryScene();
let ui: NotebookUI;

function syncUI(): void {
  if (ui) ui.render(state);
  syncWindowHandle();
}

function syncWindowHandle(): void {
  const proofsCount =
    (state.proofJupiter ? 1 : 0) +
    (state.proofPtolemaicFails ? 1 : 0) +
    (state.proofCopernicanMatches ? 1 : 0);

  if (window.game) {
    window.game.state = {
      screen: state.screen,
      stage: state.stage,
      score: state.score,
      lives: 3,
      lensClarity: Math.round(state.lensClarity),
      proofsCount,
      victory: state.victory,
      player: {
        stage: state.stage,
        skyTarget: state.skyTarget,
        activeModel: state.activeModel
      }
    };
  }
}

ui = new NotebookUI({
  onStartGame: () => {
    state.screen = 'playing';
    state.stage = 'lens';
    scene.updateLayout();
    syncUI();
  },

  onSelectStage: (stage: StageId) => {
    state.stage = stage;
    scene.updateLayout();
    syncUI();
  },

  onSelectSkyTarget: (target: SkyTarget) => {
    state.skyTarget = target;
    syncUI();
  },

  onSelectJupiterNight: (idx: number) => {
    state.jupiterNightIndex = Phaser.Math.Clamp(idx, 0, 3);
    syncUI();
  },

  onSketchJupiterMoon: (nightIdx: number, moonIdx: number) => {
    scene.sketchJupiterMoon(nightIdx, moonIdx);
  },

  onSelectVenusPhaseAnswer: (phase: VenusPhaseId) => {
    if (!state.isCrispAir) {
      sound.error();
      ui.showToast('Canal fog blurs Venus — wait for crisp air!');
      return;
    }
    const targetPhase = VENUS_PHASES[state.venusCycleIndex];
    if (phase === targetPhase.id) {
      if (!state.venusRecorded[phase]) {
        state.venusRecorded[phase] = true;
        state.score += 60;
        sound.ink();
        scene.triggerGoldenPulse();

        const nextIdx = VENUS_PHASES.findIndex((p) => !state.venusRecorded[p.id]);
        if (nextIdx >= 0) {
          state.venusCycleIndex = nextIdx;
          ui.showToast(`${targetPhase.label} recorded! Observing ${VENUS_PHASES[nextIdx].date}.`);
        } else {
          state.venusComplete = true;
          state.score += 100;
          sound.discovery();
          ui.showToast('Full cycle of Venus logged! Ready for Orbital Models.');
        }
      }
    } else {
      sound.error();
      ui.showToast(`Look closely at the lit portion of Venus — that is not ${phase}!`);
    }
    syncUI();
  },

  onClearFog: () => {
    scene.clearCanalFogNow();
  },

  onSelectModel: (model: ModelType) => {
    state.activeModel = model;
    state.orbitAngle = model === 'ptolemaic' ? 0.5 : 0.25;
    state.modelPlaying = true;
    syncUI();
  },

  onToggleModelPlay: () => {
    state.modelPlaying = !state.modelPlaying;
    syncUI();
  },

  onStepOrbit: () => {
    state.modelPlaying = false;
    state.orbitAngle = (state.orbitAngle + Math.PI / 4) % (Math.PI * 2);
    scene.stepSimulation(0.016);
    syncUI();
  },

  onSetOrbitAngle: (angleRad: number) => {
    state.modelPlaying = false;
    state.orbitAngle = angleRad;
    scene.stepSimulation(0.016);
    syncUI();
  },

  onLogProof: (proof) => {
    if (proof === 'jupiter' && !state.proofJupiter) {
      state.proofJupiter = true;
      state.score += 120;
      sound.discovery();
      scene.triggerGoldenPulse();
      ui.showToast('Proof I sealed in golden ink: Jupiter carries its own moons!');
    } else if (proof === 'ptolemaic' && !state.proofPtolemaicFails) {
      state.proofPtolemaicFails = true;
      state.score += 120;
      sound.discovery();
      scene.triggerGoldenPulse();
      ui.showToast('Proof II sealed: Ptolemaic epicycle cannot produce Gibbous or Full Venus!');
    } else if (proof === 'copernican' && !state.proofCopernicanMatches) {
      state.proofCopernicanMatches = true;
      state.score += 150;
      sound.discovery();
      scene.triggerGoldenPulse();
      ui.showToast('Proof III sealed: Copernican heliocentric orbit matches every phase!');
    }
    syncUI();
  },

  onAnswerDefense: (optionId: string) => {
    const q = DEFENSE_QUESTIONS[state.defenseStep];
    if (!q) return;
    const chosen = q.options.find((o) => o.id === optionId);
    if (!chosen) return;

    if (chosen.correct) {
      state.defenseFeedback = '';
      state.score += 150;
      sound.discovery();
      scene.triggerGoldenPulse();
      ui.showToast(chosen.feedback);
      state.defenseStep += 1;
      if (state.defenseStep >= DEFENSE_QUESTIONS.length) {
        state.victory = true;
        state.screen = 'gameover';
      }
    } else {
      sound.error();
      state.defenseFeedback = chosen.feedback;
    }
    syncUI();
  },

  onRestart: () => {
    state = createInitialState();
    state.screen = 'playing';
    scene.bindCallbacks(state, syncUI, (msg) => ui.showToast(msg));
    scene.initScratches();
    scene.updateLayout();
    syncUI();
  },

  getModelReadout: () => {
    const p = scene.currentModelPhase;
    return {
      phase: p.charAt(0).toUpperCase() + p.slice(1),
      illumination: scene.currentModelIllum
    };
  }
});

scene.bindCallbacks(state, syncUI, (msg) => ui.showToast(msg));

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  backgroundColor: '#070b17',
  scale: {
    mode: Phaser.Scale.RESIZE,
    width: window.innerWidth,
    height: window.innerHeight
  },
  render: {
    antialias: true,
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR'
  },
  scene: [scene]
};

const phaserGame = new Phaser.Game(config);

// Handle WebGL context loss gracefully
phaserGame.events.once('ready', () => {
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });
});

// Expose typed window.game handle for deterministic playtesting
window.game = {
  state: {
    screen: 'title',
    stage: 'lens',
    score: 0,
    lives: 3,
    lensClarity: 0,
    proofsCount: 0,
    victory: false,
    player: { stage: 'lens', skyTarget: 'jupiter', activeModel: 'ptolemaic' }
  },
  sim(seconds: number): void {
    const steps = Math.max(1, Math.ceil(seconds / 0.05));
    const dt = seconds / steps;
    for (let i = 0; i < steps; i++) {
      scene.stepSimulation(dt);
    }
    syncUI();
  },
  pause(): void {
    phaserGame.loop.sleep();
  },
  resume(): void {
    phaserGame.loop.wake();
  },
  setStage(stage: StageId): void {
    state.screen = 'playing';
    state.stage = stage;
    scene.updateLayout();
    syncUI();
  },
  completeLens(): void {
    state.lensClarity = 100;
    state.lensComplete = true;
    state.score = Math.max(state.score, 150);
    syncUI();
  },
  completeObservations(): void {
    state.lensClarity = 100;
    state.lensComplete = true;
    state.jupiterSketched = [
      [true, true, true, true],
      [true, true, true, true],
      [true, true, true, true],
      [true, true, true, true]
    ];
    state.jupiterComplete = true;
    state.venusRecorded = { crescent: true, quarter: true, gibbous: true, full: true };
    state.venusComplete = true;
    syncUI();
  },
  completeModels(): void {
    state.proofJupiter = true;
    state.proofPtolemaicFails = true;
    state.proofCopernicanMatches = true;
    syncUI();
  }
};

// Wait for Spectral offline fonts then render initial UI
document.fonts.ready.then(() => {
  syncUI();
});
