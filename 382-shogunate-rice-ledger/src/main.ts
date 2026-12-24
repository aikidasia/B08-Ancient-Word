import Phaser from 'phaser';
import { BudgetAllocation, DomainState, GameHandle, LandmarkId } from './types';
import { DomainAudio } from './audio/sound';
import { DomainScene } from './scenes/DomainScene';
import { HudController } from './ui/hud';
import {
  applyActiveEventChoice,
  createInitialState,
  recomputeScore,
  repayMerchantDebt,
  resolveAnnualTurn,
  setAllocationValue,
} from './sim/economy';

const audio = new DomainAudio();
let state: DomainState = createInitialState();
let sceneReady = false;
let isPaused = false;

const domainScene = new DomainScene();

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game-container',
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#dfd3b8',
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.NO_CENTER,
  },
  render: {
    antialias: true,
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
  },
  scene: [domainScene],
});

// Handle WebGL context loss gracefully
game.canvas?.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
});

const hud = new HudController({
  onStartGame: () => startGame(),
  onAllocationChange: (key: keyof BudgetAllocation, value: number) => {
    if (state.screen !== 'playing') return;
    audio.initAndUnlock();
    setAllocationValue(state, key, value);
    audio.playAbacusClick();
    hud.render(state);
    syncWindowGameState();
  },
  onSealYear: () => sealYear(),
  onRepayDebt: () => {
    if (state.screen !== 'playing') return;
    audio.initAndUnlock();
    const repaid = repayMerchantDebt(state, 100);
    if (repaid > 0) {
      audio.playCoinClink();
      hud.showBanner(`Repaid ${repaid} koku of Merchant Debt!`);
      hud.render(state);
      syncWindowGameState();
    }
  },
  onEventChoice: (choiceIndex: number) => resolveEventChoice(choiceIndex),
  onToggleMute: () => {
    audio.initAndUnlock();
    return audio.toggleMute();
  },
  onContinueEndless: () => {
    audio.initAndUnlock();
    audio.playFestivalChime();
    state.endlessMode = true;
    state.screen = 'playing';
    hud.showBanner('Endless Reign Begins — Steward the domain through the ages!');
    domainScene.syncState(state);
    hud.render(state);
    syncWindowGameState();
  },
  onRestart: () => restartGame(),
});

domainScene.setCallbacks(
  (landmarkId: LandmarkId) => {
    if (state.screen === 'title') return;
    audio.initAndUnlock();
    audio.playAbacusClick();
    hud.showLandmarkInfo(landmarkId, state);
  },
  () => {
    sceneReady = true;
    domainScene.syncState(state);
    hud.render(state);
    syncWindowGameState();
  }
);

function startGame(): void {
  if (state.screen !== 'title') return;
  audio.initAndUnlock();
  audio.playWoodblockClack();
  state.screen = 'playing';
  recomputeScore(state);
  if (sceneReady) {
    domainScene.syncState(state);
  }
  hud.render(state);
  hud.showBanner('Year 1 Spring — Balance your koku across the four pillars.');
  syncWindowGameState();
}

function sealYear(): void {
  if (state.screen !== 'playing') return;
  audio.initAndUnlock();
  audio.playWoodblockClack();

  const wasEdoYear = state.isEdoYear;
  const result = resolveAnnualTurn(state);

  if (sceneReady) {
    domainScene.playYearTransition(
      result.harvestEarned,
      result.commerceEarned,
      wasEdoYear,
      result.townTierChanged
    );
    domainScene.syncState(state);
  }

  if (result.typhoonTriggered) {
    audio.playTyphoonWind();
  } else if (result.townTierChanged > 0 || result.festivalTriggered) {
    audio.playFestivalChime();
  } else if (result.debtAdded > 0 || state.shogunateFavor <= 30 || state.peasantMorale <= 30) {
    audio.playWarningGong();
  }

  hud.showBanner(result.summaryBanner, 3800);
  hud.render(state);
  syncWindowGameState();
}

function resolveEventChoice(index: number): void {
  if (state.screen !== 'event') return;
  audio.initAndUnlock();
  audio.playAbacusClick();
  const outcome = applyActiveEventChoice(state, index);

  if ((state as DomainState).screen === 'gameover') {
    audio.playWarningGong();
  } else if (state.peasantMorale >= 80 && state.shogunateFavor >= 80) {
    audio.playFestivalChime();
  }

  if (sceneReady) {
    domainScene.syncState(state);
  }
  hud.showBanner(outcome, 3600);
  hud.render(state);
  syncWindowGameState();
}

function restartGame(): void {
  audio.initAndUnlock();
  audio.playWoodblockClack();
  state = createInitialState();
  state.screen = 'playing';
  recomputeScore(state);
  if (sceneReady) {
    domainScene.syncState(state);
  }
  hud.render(state);
  hud.showBanner('New Ledger Opened — Year 1 Spring.');
  syncWindowGameState();
}

// Keyboard accessibility: Enter/Space starts from title, Enter seals year
window.addEventListener('keydown', (e) => {
  if (state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    startGame();
  }
});

// Deterministic window.game handle for playtesting and inspection
const gameHandle: GameHandle = {
  state: {
    screen: state.screen,
    score: state.score,
    lives: 3,
    year: state.year,
    season: state.season,
    kokuReserve: state.kokuReserve,
    merchantDebt: state.merchantDebt,
    shogunateFavor: state.shogunateFavor,
    samuraiLoyalty: state.samuraiLoyalty,
    peasantMorale: state.peasantMorale,
    paddyHealth: state.paddyHealth,
    commerceLevel: state.commerceLevel,
    typhoonActive: state.typhoonActive,
    player: { x: 0.305, y: 0.215 },
  },
  sim(seconds: number): void {
    const steps = Math.max(1, Math.round(seconds * 60));
    const dt = 1000 / 60;
    for (let i = 0; i < steps; i++) {
      if (!isPaused && sceneReady) {
        domainScene.update(performance.now(), dt);
      }
    }
    syncWindowGameState();
  },
  pause(): void {
    isPaused = true;
    game.loop.sleep();
  },
  resume(): void {
    isPaused = false;
    game.loop.wake();
  },
  startGame,
  sealYear,
  resolveEventChoice,
  restart: restartGame,
};

function syncWindowGameState(): void {
  const s = gameHandle.state;
  s.screen = state.screen;
  s.score = state.score;
  s.year = state.year;
  s.season = state.season;
  s.kokuReserve = state.kokuReserve;
  s.merchantDebt = state.merchantDebt;
  s.shogunateFavor = state.shogunateFavor;
  s.samuraiLoyalty = state.samuraiLoyalty;
  s.peasantMorale = state.peasantMorale;
  s.paddyHealth = state.paddyHealth;
  s.commerceLevel = state.commerceLevel;
  s.typhoonActive = state.typhoonActive;
  s.lives = state.screen === 'gameover' ? 0 : Math.max(1, Math.ceil(Math.min(state.shogunateFavor, state.samuraiLoyalty, state.peasantMorale) / 34));
}

window.game = gameHandle;

// Render initial title state once fonts are ready
document.fonts?.ready.then(() => {
  hud.render(state);
});
hud.render(state);
