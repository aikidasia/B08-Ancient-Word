import type { GameAudio } from './audio';
import type { SettlementSim } from './simulation';
import type { AlertMessage, Role, Season, SimulationState } from './types';

const SEASON_COLORS: Record<Season, string> = {
  Spring: '#77b85a',
  Summer: '#e3ac34',
  Autumn: '#c96a2b',
  'Dry Winter': '#5b8fb8',
};

export class HudController {
  private sim: SettlementSim;
  private audio: GameAudio;
  private toastTimeout: number | null = null;
  private guideDismissed = false;

  // Cached DOM references
  private topBar = document.getElementById('top-bar')!;
  private bottomDock = document.getElementById('bottom-dock')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;
  private guideBanner = document.getElementById('guide-banner')!;
  private toastBanner = document.getElementById('toast-banner')!;

  private seasonDot = document.getElementById('season-dot')!;
  private seasonName = document.getElementById('season-name')!;
  private yearLabel = document.getElementById('year-label')!;
  private seasonProgFill = document.getElementById('season-prog-fill')!;

  private foodVal = document.getElementById('food-val')!;
  private foodFill = document.getElementById('food-fill')!;
  private winterMarker = document.getElementById('winter-marker')!;
  private soilVal = document.getElementById('soil-val')!;
  private scoreVal = document.getElementById('score-val')!;

  private popVal = document.getElementById('pop-val')!;
  private idleVal = document.getElementById('idle-val')!;
  private laborVal = document.getElementById('labor-val')!;

  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
  private btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;
  private btnRotateFallow = document.getElementById('btn-rotate-fallow') as HTMLButtonElement;
  private guideClose = document.getElementById('guide-close') as HTMLButtonElement;

  private roleCounts: Record<Role, HTMLElement> = {
    foraging: document.getElementById('count-foraging')!,
    farming: document.getElementById('count-farming')!,
    herding: document.getElementById('count-herding')!,
    toolmaking: document.getElementById('count-toolmaking')!,
  };

  private chipPotters = document.getElementById('chip-potters')!;
  private chipWeavers = document.getElementById('chip-weavers')!;
  private chipSickles = document.getElementById('chip-sickles')!;
  private chipAxes = document.getElementById('chip-axes')!;
  private chipIrrigation = document.getElementById('chip-irrigation')!;

  private endTitle = document.getElementById('end-title')!;
  private endSubtitle = document.getElementById('end-subtitle')!;
  private endYears = document.getElementById('end-years')!;
  private endScore = document.getElementById('end-score')!;
  private endPop = document.getElementById('end-pop')!;
  private endUnlocks = document.getElementById('end-unlocks')!;

  constructor(sim: SettlementSim, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindControls();
    this.bindSimEvents();
    this.render(this.sim.state);
  }

  private bindControls(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('unlock', { volume: 0.55 });
      this.startPlaying();
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('assign');
      this.endOverlay.classList.add('hud-hidden');
      this.sim.startNewGame();
    });

    this.btnContinue.addEventListener('click', () => {
      this.audio.play('assign');
      this.endOverlay.classList.add('hud-hidden');
      this.sim.setPaused(false);
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('assign', { volume: 0.45 });
      this.sim.togglePause();
    });

    this.btnSpeed.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('assign', { volume: 0.45 });
      this.sim.toggleSpeed();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Sound';
      this.btnMute.classList.toggle('active', muted);
    });

    this.btnHelp.addEventListener('click', () => {
      this.audio.play('assign', { volume: 0.4 });
      this.guideDismissed = false;
      this.guideBanner.classList.remove('hud-hidden');
    });

    this.guideClose.addEventListener('click', () => {
      this.guideDismissed = true;
      this.guideBanner.classList.add('hud-hidden');
    });

    this.btnRotateFallow.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('fallow');
      this.sim.rotateFallow();
      this.showToast({
        id: Date.now(),
        text: 'Rotated Fallow plot — resting soil recovers fertility while healthy plots grow wheat.',
        kind: 'info',
      });
    });

    // Role +/- buttons
    document.querySelectorAll<HTMLButtonElement>('.role-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        const role = btn.dataset.role as Role;
        const delta = Number(btn.dataset.delta);
        if (this.sim.assignRole(role, delta)) {
          this.audio.play('assign');
        }
      });
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.state.screen === 'title' && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        this.audio.unlockAndStartBgm();
        this.startPlaying();
        return;
      }
      if (this.sim.state.screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.sim.togglePause();
      } else if (e.key === 'f' || e.key === 'F') {
        this.audio.play('fallow');
        this.sim.rotateFallow();
      } else if (e.key === '1') {
        if (this.sim.assignRole('foraging', 1)) this.audio.play('assign');
      } else if (e.key === '2') {
        if (this.sim.assignRole('farming', 1)) this.audio.play('assign');
      } else if (e.key === '3') {
        if (this.sim.assignRole('herding', 1)) this.audio.play('assign');
      } else if (e.key === '4') {
        if (this.sim.assignRole('toolmaking', 1)) this.audio.play('assign');
      } else if (e.key === 'm' || e.key === 'M') {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? 'Muted' : 'Sound';
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', (state) => this.render(state));
    this.sim.on('alert', (alert) => this.showToast(alert));
    this.sim.on('seasonChanged', (season) => {
      if (season === 'Dry Winter') {
        this.audio.play('winter_alert', { volume: 0.72 });
      } else if (season === 'Autumn') {
        this.audio.play('harvest', { volume: 0.65 });
      } else {
        this.audio.play('season', { volume: 0.6 });
      }
    });
    this.sim.on('unlock', () => {
      this.audio.play('unlock', { volume: 0.75 });
    });
    this.sim.on('milestone', (year) => {
      this.audio.play('unlock', { volume: 0.85 });
      this.sim.setPaused(true);
      this.showEndModal(true, year);
    });
    this.sim.on('gameover', () => {
      this.audio.play('gameover', { volume: 0.8 });
      this.showEndModal(false, this.sim.state.year);
    });
  }

  public startPlaying(): void {
    this.titleOverlay.classList.add('hud-hidden');
    this.endOverlay.classList.add('hud-hidden');
    this.topBar.classList.remove('hud-hidden');
    this.bottomDock.classList.remove('hud-hidden');
    if (!this.guideDismissed) {
      this.guideBanner.classList.remove('hud-hidden');
    }
    this.sim.startNewGame();
  }

  private showEndModal(isMilestone: boolean, year: number): void {
    const s = this.sim.state;
    const unlockedCount = Object.values(s.unlocks).filter(Boolean).length;
    if (isMilestone) {
      this.endTitle.textContent = 'A Thriving Neolithic Decade!';
      this.endSubtitle.textContent =
        'Your nomadic band has flourished into a permanent river-valley settlement with granaries, domesticated herds, and skilled artisans.';
      this.btnContinue.classList.remove('hud-hidden');
    } else {
      this.endTitle.textContent = 'The Hearth Grew Cold';
      this.endSubtitle.textContent =
        'Dry Winter claimed the last of the settlement. Rotate fallow farm plots and build grain surplus above the Winter line before the cold arrives.';
      this.btnContinue.classList.add('hud-hidden');
    }
    this.endYears.textContent = `Year ${year}`;
    this.endScore.textContent = `${Math.floor(s.score)}`;
    this.endPop.textContent = `${s.peakPopulation} Clan`;
    this.endUnlocks.textContent = `${unlockedCount} / 5`;
    this.endOverlay.classList.remove('hud-hidden');
  }

  private showToast(alert: AlertMessage): void {
    this.toastBanner.textContent = alert.text;
    this.toastBanner.classList.remove('hud-hidden', 'warn', 'unlock');
    if (alert.kind === 'warn') this.toastBanner.classList.add('warn');
    if (alert.kind === 'unlock') this.toastBanner.classList.add('unlock');

    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.toastBanner.classList.add('hud-hidden');
      this.toastTimeout = null;
    }, 5200);
  }

  private render(s: SimulationState): void {
    // Visibility sync
    const playing = s.screen === 'playing';
    this.topBar.classList.toggle('hud-hidden', !playing);
    this.bottomDock.classList.toggle('hud-hidden', !playing);
    if (s.screen === 'title') {
      this.titleOverlay.classList.remove('hud-hidden');
    } else {
      this.titleOverlay.classList.add('hud-hidden');
    }

    // Season & Year
    this.seasonName.textContent = s.season;
    this.seasonDot.style.background = SEASON_COLORS[s.season];
    this.yearLabel.textContent = `Year ${s.year} · Decade ${s.decade}`;
    this.seasonProgFill.style.width = `${Math.round(s.seasonProgress * 100)}%`;
    this.seasonProgFill.style.background = SEASON_COLORS[s.season];

    // Granary & Winter Need meter
    const foodInt = Math.floor(s.food);
    this.foodVal.textContent = `${foodInt} / ${s.winterNeed} win`;
    const pct = Math.min(100, (s.food / s.maxFood) * 100);
    const winterPct = Math.min(96, (s.winterNeed / s.maxFood) * 100);
    this.foodFill.style.width = `${pct.toFixed(1)}%`;
    this.winterMarker.style.left = `${winterPct.toFixed(1)}%`;
    this.foodFill.classList.toggle('safe', s.food >= s.winterNeed);
    this.foodFill.classList.toggle('danger', s.food < s.winterNeed * 0.45);

    // Soil Health & Score
    this.soilVal.textContent = `${s.avgSoilHealth}%`;
    this.soilVal.style.color = s.famineWarning
      ? '#b53a2a'
      : s.avgSoilHealth >= 70
      ? '#3f6e3b'
      : '#9e621c';
    this.scoreVal.textContent = `${Math.floor(s.score)}`;

    // Controls
    this.btnPause.textContent = s.paused ? 'Resume' : 'Pause';
    this.btnPause.classList.toggle('active', s.paused);
    this.btnSpeed.textContent = `${s.speed}x`;
    this.btnSpeed.classList.toggle('active', s.speed === 2);

    // Population & Roles
    this.popVal.textContent = `${s.population} / ${s.maxPopulation}`;
    const idle = this.sim.getIdleCount();
    this.idleVal.textContent = idle > 0 ? `${idle} idle` : 'All working';

    (['foraging', 'farming', 'herding', 'toolmaking'] as Role[]).forEach((r) => {
      this.roleCounts[r].textContent = `${s.roles[r]}`;
    });

    // Unlocks & Labor progress
    this.chipPotters.classList.toggle('unlocked', s.unlocks.potters);
    this.chipWeavers.classList.toggle('unlocked', s.unlocks.weavers);
    this.chipSickles.classList.toggle('unlocked', s.unlocks.sickles);
    this.chipAxes.classList.toggle('unlocked', s.unlocks.axes);
    this.chipIrrigation.classList.toggle('unlocked', s.unlocks.irrigation);

    if (s.nextToolThreshold !== null) {
      this.laborVal.textContent = `${Math.floor(s.laborTime)}/${s.nextToolThreshold}`;
    } else {
      this.laborVal.textContent = 'Maxed';
    }
  }
}
