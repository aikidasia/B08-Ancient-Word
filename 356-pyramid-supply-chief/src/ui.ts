import type { GameAudio } from './audio';
import type { PyramidSim } from './sim';
import type { PyramidStyle, SimSnapshot, SiteId } from './types';

export class UiController {
  private sim: PyramidSim;
  private audio: GameAudio;
  private selectedStyle: PyramidStyle = 'stepped';
  private sceneReady = false;

  // Cached DOM nodes
  private topHud = document.getElementById('top-hud')!;
  private bottomArea = document.getElementById('bottom-area')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private helpOverlay = document.getElementById('help-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private optStepped = document.getElementById('opt-stepped')!;
  private optSmooth = document.getElementById('opt-smooth')!;
  private controlHint = document.getElementById('control-hint')!;

  private seasonDot = document.getElementById('season-dot')!;
  private seasonName = document.getElementById('season-name')!;
  private seasonEffect = document.getElementById('season-effect')!;
  private statDays = document.getElementById('stat-days')!;
  private statProgress = document.getElementById('stat-progress')!;
  private progressFill = document.getElementById('progress-fill')!;
  private statStone = document.getElementById('stat-stone')!;
  private statRations = document.getElementById('stat-rations')!;
  private statMorale = document.getElementById('stat-morale')!;
  private statIdle = document.getElementById('stat-idle')!;

  private eventBanner = document.getElementById('event-banner')!;
  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnCloseHelp = document.getElementById('btn-close-help') as HTMLButtonElement;

  private btnBarge = document.getElementById('btn-barge') as HTMLButtonElement;
  private bargeSub = document.getElementById('barge-sub')!;
  private btnRation = document.getElementById('btn-ration') as HTMLButtonElement;
  private rationSub = document.getElementById('ration-sub')!;

  private endKicker = document.getElementById('end-kicker')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private sumScore = document.getElementById('sum-score')!;
  private sumBest = document.getElementById('sum-best')!;
  private sumDays = document.getElementById('sum-days')!;
  private sumInsp = document.getElementById('sum-insp')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  constructor(sim: PyramidSim, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;
    this.adaptControlHint();
    this.bindEvents();
  }

  private adaptControlHint(): void {
    const isTouch = window.matchMedia?.('(pointer: coarse)').matches;
    if (isTouch) {
      this.controlHint.textContent =
        'Tap buildings or dock buttons to assign crews, send barges, and manage rations';
    }
  }

  markSceneReady(): void {
    this.sceneReady = true;
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin Construction';
  }

  private bindEvents(): void {
    // Style selector on title screen
    const selectStyle = (style: PyramidStyle) => {
      this.selectedStyle = style;
      this.optStepped.classList.toggle('selected', style === 'stepped');
      this.optSmooth.classList.toggle('selected', style === 'smooth');
      this.sim.setStyle(style);
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
    };
    this.optStepped.addEventListener('click', () => selectStyle('stepped'));
    this.optSmooth.addEventListener('click', () => selectStyle('smooth'));

    // Start CTA
    this.btnStart.addEventListener('click', () => {
      if (!this.sceneReady) return;
      this.audio.unlockAndStartBgm();
      this.audio.play('fanfare', { volume: 0.55 });
      this.sim.startNewRun(this.selectedStyle);
    });

    // Restart CTA
    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.sim.startNewRun(this.selectedStyle);
    });

    // Top HUD controls
    this.btnSpeed.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.sim.toggleSpeed();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click');
      this.sim.togglePause();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'SFX';
      this.btnMute.classList.toggle('active', muted);
    });

    this.btnHelp.addEventListener('click', () => {
      this.audio.play('click');
      this.sim.setPaused(true);
      this.helpOverlay.classList.remove('hidden');
    });

    this.btnCloseHelp.addEventListener('click', () => {
      this.audio.play('click');
      this.helpOverlay.classList.add('hidden');
      this.sim.setPaused(false);
    });

    // Site dock cards & +/- buttons
    document.querySelectorAll<HTMLElement>('.site-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.closest('.step-btn')) return;
        const site = card.dataset.site as SiteId | undefined;
        if (site) {
          this.audio.play('click');
          this.sim.selectSite(site);
        }
      });
    });

    document.querySelectorAll<HTMLButtonElement>('.step-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.unlockAndStartBgm();
        const site = btn.dataset.site as SiteId | undefined;
        const action = btn.dataset.action;
        if (!site || !action) return;
        const ok = this.sim.assignCrew(site, action === 'inc' ? 1 : -1);
        if (ok) this.audio.play('click');
      });
    });

    // Quick Actions
    this.btnBarge.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      if (this.sim.dispatchBarge()) {
        this.audio.play('splash');
      }
    });

    this.btnRation.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const on = this.sim.toggleEmergencyRations();
      this.audio.play(on ? 'warning' : 'click');
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      const snap = this.sim.getSnapshot();
      if (snap.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        if (this.sceneReady) {
          e.preventDefault();
          this.btnStart.click();
        }
        return;
      }
      if (snap.screen !== 'playing') return;

      if (e.key === ' ') {
        e.preventDefault();
        this.sim.togglePause();
      } else if (e.key === '1') {
        this.sim.selectSite('quarry');
      } else if (e.key === '2') {
        this.sim.selectSite('harbor');
      } else if (e.key === '3') {
        this.sim.selectSite('bakery');
      } else if (e.key === '4') {
        this.sim.selectSite('pyramid');
      } else if (e.key === '+' || e.key === '=' || e.key === 'ArrowUp') {
        if (this.sim.assignCrew(snap.selectedSite, 1)) this.audio.play('click');
      } else if (e.key === '-' || e.key === '_' || e.key === 'ArrowDown') {
        if (this.sim.assignCrew(snap.selectedSite, -1)) this.audio.play('click');
      } else if (e.key.toLowerCase() === 'b') {
        if (this.sim.dispatchBarge()) this.audio.play('splash');
      } else if (e.key.toLowerCase() === 'e') {
        const on = this.sim.toggleEmergencyRations();
        this.audio.play(on ? 'warning' : 'click');
      }
    });
  }

  render(snap: SimSnapshot): void {
    const isPlaying = snap.screen === 'playing';
    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.topHud.classList.toggle('hidden', !isPlaying);
    this.bottomArea.classList.toggle('hidden', !isPlaying);
    this.endOverlay.classList.toggle('hidden', snap.screen !== 'gameover');

    if (snap.screen === 'gameover') {
      this.endKicker.textContent = snap.victory ? 'Pharaoh’s Jubilee Triumph' : 'Project Halted';
      this.endTitle.textContent = snap.victory ? 'Monument Complete!' : 'Jubilee Missed';
      this.endDesc.textContent = snap.endReason;
      this.sumScore.textContent = String(snap.score);
      this.sumBest.textContent = String(snap.bestScore);
      this.sumDays.textContent = `${snap.daysLeft}d`;
      this.sumInsp.textContent = `${snap.inspectionsPassed}/${snap.inspectionsTotal}`;
      return;
    }

    if (!isPlaying) return;

    // Season & Jubilee
    this.seasonName.textContent = snap.seasonLabel;
    this.seasonEffect.textContent = snap.seasonEffect;
    this.seasonDot.style.background =
      snap.season === 'akhet'
        ? '#34a8c7'
        : snap.season === 'peret'
        ? '#4da866'
        : '#eab949';
    this.statDays.textContent = `${snap.daysLeft}d`;
    this.statDays.className = `stat-val ${snap.daysLeft <= 15 ? 'danger' : ''}`;

    // Progress
    this.statProgress.textContent = `${snap.completionPct}%`;
    this.progressFill.style.width = `${snap.completionPct}%`;

    // Resources
    this.statStone.textContent = String(snap.stone);
    this.statStone.className = `stat-val ${snap.stone < 10 ? 'warn' : ''}`;

    this.statRations.textContent = String(snap.rations);
    this.statRations.className = `stat-val ${
      snap.rations <= 5 ? 'danger' : snap.rations < 20 ? 'warn' : ''
    }`;

    this.statMorale.textContent = `${snap.morale}%`;
    this.statMorale.className = `stat-val ${
      snap.morale < 35 ? 'danger' : snap.morale < 60 ? 'warn' : 'good'
    }`;

    this.statIdle.textContent = `${snap.restingCrews}/${snap.totalCrews}`;

    // Controls
    this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
    this.btnSpeed.classList.toggle('active', snap.speedMultiplier === 2);
    this.btnPause.textContent = snap.paused ? 'Resume' : 'Pause';
    this.btnPause.classList.toggle('active', snap.paused);
    const muted = this.audio.isMuted();
    this.btnMute.textContent = muted ? 'Muted' : 'SFX';
    this.btnMute.classList.toggle('active', muted);

    // Event / Warning Banner
    if (snap.activeEvent.type !== 'none') {
      this.eventBanner.className = snap.activeEvent.type;
      this.eventBanner.textContent = `${snap.activeEvent.title} — ${snap.activeEvent.detail}`;
      this.eventBanner.classList.remove('hidden');
    } else if (snap.haulersHalted) {
      this.eventBanner.className = 'alert';
      this.eventBanner.textContent = `ALERT: ${snap.haltReason}!`;
      this.eventBanner.classList.remove('hidden');
    } else {
      this.eventBanner.classList.add('hidden');
    }

    // Site Cards
    const sites: SiteId[] = ['quarry', 'harbor', 'bakery', 'pyramid'];
    for (const s of sites) {
      const card = document.querySelector<HTMLElement>(`.site-card[data-site="${s}"]`);
      if (card) {
        card.classList.toggle('selected', snap.selectedSite === s);
        const halted =
          (s === 'pyramid' && snap.haulersHalted) ||
          (s !== 'bakery' && snap.activeEvent.type === 'sandstorm');
        card.classList.toggle('halted', halted);
      }
      const countEl = document.getElementById(`crew-${s}`);
      if (countEl) countEl.textContent = String(snap.crews[s]);

      const statusEl = document.getElementById(`status-${s}`);
      if (statusEl) {
        if (s === 'quarry') statusEl.textContent = `+${snap.rates.quarryStonePerDay}/d`;
        else if (s === 'harbor') statusEl.textContent = `+${snap.rates.harborStonePerDay}/d`;
        else if (s === 'bakery') {
          const net =
            Math.round((snap.rates.bakeryRationsPerDay - snap.rates.rationDrainPerDay) * 10) /
            10;
          statusEl.textContent = `${net >= 0 ? '+' : ''}${net}/d`;
        } else {
          statusEl.textContent = `Tier ${snap.pyramidTier + 1}/5`;
        }
      }

      const incBtn = document.querySelector<HTMLButtonElement>(
        `.step-btn[data-site="${s}"][data-action="inc"]`
      );
      const decBtn = document.querySelector<HTMLButtonElement>(
        `.step-btn[data-site="${s}"][data-action="dec"]`
      );
      if (incBtn) incBtn.disabled = snap.restingCrews <= 0;
      if (decBtn) decBtn.disabled = snap.crews[s] <= 0;
    }

    // Action buttons
    const isSandstorm = snap.activeEvent.type === 'sandstorm';
    const bargeReady = snap.bargeCooldown <= 0 && !isSandstorm;
    this.btnBarge.disabled = !bargeReady;
    this.btnBarge.classList.toggle('barge-ready', bargeReady);
    this.bargeSub.textContent = isSandstorm
      ? 'Storm Halt'
      : bargeReady
      ? 'Ready (+Stone)'
      : `Wait ${snap.bargeCooldown}s`;

    this.btnRation.classList.toggle('ration-on', snap.emergencyRations);
    this.rationSub.textContent = snap.emergencyRations ? 'ACTIVE (-Morale)' : 'OFF (Emergency)';
  }
}
