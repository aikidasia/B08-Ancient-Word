import { DEFENSE_QUESTIONS, JUPITER_NIGHTS, VENUS_PHASES } from './data';
import { sound } from './audio';
import { LabState, ModelType, SkyTarget, StageId, VenusPhaseId } from './types';

export interface UIActions {
  onStartGame: () => void;
  onSelectStage: (stage: StageId) => void;
  onSelectSkyTarget: (target: SkyTarget) => void;
  onSelectJupiterNight: (idx: number) => void;
  onSketchJupiterMoon: (nightIdx: number, moonIdx: number) => void;
  onSelectVenusPhaseAnswer: (phase: VenusPhaseId) => void;
  onClearFog: () => void;
  onSelectModel: (model: ModelType) => void;
  onToggleModelPlay: () => void;
  onStepOrbit: () => void;
  onSetOrbitAngle: (angleRad: number) => void;
  onLogProof: (proof: 'jupiter' | 'ptolemaic' | 'copernican') => void;
  onAnswerDefense: (optionId: string) => void;
  onRestart: () => void;
  getModelReadout: () => { phase: string; illumination: number };
}

export class NotebookUI {
  private titleOverlay = document.getElementById('title-overlay')!;
  private uiRoot = document.getElementById('ui-root')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private scorePill = document.getElementById('score-pill')!;
  private objectiveBanner = document.getElementById('objective-banner')!;
  private toastBanner = document.getElementById('toast-banner')!;
  private defenseSlot = document.getElementById('defense-stage-slot')!;
  private notebookTitle = document.getElementById('notebook-title')!;
  private notebookDate = document.getElementById('notebook-date')!;
  private notebookBody = document.getElementById('notebook-body')!;
  private stageTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.stage-tab'));

  private toastTimer: number | null = null;
  private actions: UIActions;

  constructor(actions: UIActions) {
    this.actions = actions;

    this.btnStart.addEventListener('click', () => {
      sound.initAndUnlock().catch(() => {});
      sound.page();
      this.actions.onStartGame();
    });

    this.btnMute.addEventListener('click', () => {
      sound.initAndUnlock().catch(() => {});
      const muted = sound.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    for (const tab of this.stageTabs) {
      tab.addEventListener('click', () => {
        const stage = tab.dataset.stage as StageId;
        if (!stage) return;
        sound.page();
        this.actions.onSelectStage(stage);
      });
    }
  }

  public showToast(msg: string): void {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.add('visible');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('visible');
    }, 2800);
  }

  public render(state: LabState): void {
    // Title vs Active HUD
    if (state.screen === 'title') {
      this.titleOverlay.classList.remove('hidden');
      this.uiRoot.classList.add('hidden');
      return;
    }

    this.titleOverlay.classList.add('hidden');
    this.uiRoot.classList.remove('hidden');

    const proofsCount =
      (state.proofJupiter ? 1 : 0) +
      (state.proofPtolemaicFails ? 1 : 0) +
      (state.proofCopernicanMatches ? 1 : 0);

    this.scorePill.textContent = `Proofs: ${proofsCount} / 3 • ${state.score} pts`;
    this.btnMute.textContent = sound.isMuted() ? 'Sound: Off' : 'Sound: On';

    // Update top tabs
    for (const tab of this.stageTabs) {
      const s = tab.dataset.stage as StageId;
      tab.classList.toggle('active', state.stage === s);
      const isDone =
        (s === 'lens' && state.lensComplete) ||
        (s === 'observe' && state.jupiterComplete && state.venusComplete) ||
        (s === 'models' && proofsCount === 3) ||
        (s === 'defense' && state.victory);
      tab.classList.toggle('done', isDone);

      // Unlock progression smoothly
      const unlocked =
        s === 'lens' ||
        (s === 'observe' && state.lensComplete) ||
        (s === 'models' && (state.jupiterComplete || state.venusComplete)) ||
        (s === 'defense' && proofsCount === 3);
      tab.disabled = !unlocked;
    }

    this.defenseSlot.innerHTML = '';

    if (state.stage === 'lens') {
      this.renderLensStage(state);
    } else if (state.stage === 'observe') {
      this.renderObserveStage(state);
    } else if (state.stage === 'models') {
      this.renderModelsStage(state, proofsCount);
    } else if (state.stage === 'defense') {
      this.renderDefenseStage(state);
    }
  }

  private renderLensStage(state: LabState): void {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    this.objectiveBanner.innerHTML = state.lensComplete
      ? '<strong>Lens Ready!</strong> Your 20× objective glass is spotless. Advance to the <strong>Night Sky Log</strong>.'
      : `<strong>Workshop Goal:</strong> ${isTouch ? 'Rub your finger' : 'Click and drag'} across the glass lens disc to polish away scratches before nightfall.`;

    this.notebookTitle.textContent = 'I. Lens Workshop';
    this.notebookDate.textContent = 'Daytime • Padua';

    const clarity = Math.round(state.lensClarity);
    const mag = (3 + (clarity / 100) * 17).toFixed(1);

    this.notebookBody.innerHTML = `
      <div class="nb-section">
        <div class="nb-section-title"><span>Optical Clarity</span><span>${clarity}%</span></div>
        <div class="meter-track"><div class="meter-fill ${clarity >= 100 ? 'crisp' : ''}" style="width:${clarity}%"></div></div>
        <div class="row-between">
          <span>Magnification: ${mag}×</span>
          <span>${clarity >= 100 ? '★ Crystal Clear' : 'Grinding Glass...'}</span>
        </div>
      </div>
      <div class="nb-section">
        <div class="nb-section-title"><span>Natural Philosopher’s Note</span></div>
        <p class="nb-copy">
          Ordinary spyglasses magnify barely 3×. By hand-polishing our Venetian glass disc to 20× power, Jupiter’s faint companions and Venus’s hidden phases will come into crisp focus tonight.
        </p>
      </div>
      ${
        state.lensComplete
          ? `<button id="nb-next-night" class="btn-primary btn-gold" type="button">Mount Lens & Observe Night Sky →</button>`
          : ''
      }
    `;

    const nextBtn = document.getElementById('nb-next-night');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        sound.page();
        this.actions.onSelectStage('observe');
      });
    }
  }

  private renderObserveStage(state: LabState): void {
    const airPct = Math.round((1 - state.fogDensity) * 100);
    const airStatus = state.isCrispAir ? 'CRISP AIR — SKETCH NOW' : 'CANAL FOG — WAIT';

    this.notebookTitle.textContent = 'II. Night Sky Log';
    this.notebookDate.textContent =
      state.skyTarget === 'jupiter'
        ? JUPITER_NIGHTS[state.jupiterNightIndex].date
        : VENUS_PHASES[state.venusCycleIndex].date;

    if (state.skyTarget === 'jupiter') {
      const rem = state.jupiterSketched[state.jupiterNightIndex].filter((v) => !v).length;
      this.objectiveBanner.innerHTML = state.jupiterComplete
        ? '<strong>Jupiter Complete!</strong> Switch target to <strong>Venus</strong> to record its phases.'
        : state.isCrispAir
        ? `<strong>Crisp Air Window!</strong> Click the <strong>${rem} glowing moon${rem === 1 ? '' : 's'}</strong> inside the eyepiece (or click below) to ink ${JUPITER_NIGHTS[state.jupiterNightIndex].label}.`
        : '<strong>Canal Fog Rolling In:</strong> Wait for crisp air (or tap Wait for Clear Air) before sketching.';
    } else {
      const curPhase = VENUS_PHASES[state.venusCycleIndex];
      this.objectiveBanner.innerHTML = state.venusComplete
        ? '<strong>All Observations Logged!</strong> Open <strong>III. Orbital Models</strong> to test Ptolemy vs. Copernicus.'
        : state.isCrispAir
        ? `<strong>Crisp Air Window!</strong> Inspect Venus (${curPhase.date}) and stamp its matching phase in your notebook.`
        : '<strong>Canal Fog Rolling In:</strong> Wait for a calm pocket of crisp air to record Venus’s phase.';
    }

    let targetHtml = '';
    if (state.skyTarget === 'jupiter') {
      const rows = JUPITER_NIGHTS.map((n, idx) => {
        const sketched = state.jupiterSketched[idx];
        const done = sketched.every(Boolean);
        const active = idx === state.jupiterNightIndex;
        const dots = n.moons
          .map((offset, mIdx) => {
            if (!sketched[mIdx]) return '';
            const leftPct = 50 + offset * 44;
            return `<span class="night-strip-moon" style="left:${leftPct}%"></span>`;
          })
          .join('');
        return `
          <div class="night-row ${active ? 'active' : ''} ${done ? 'proven' : ''}" data-night="${idx}">
            <span style="font-size:12px;font-weight:700;min-width:52px">${n.label}</span>
            <div class="night-strip">
              <span class="night-strip-jup"></span>
              ${dots}
            </div>
            <span style="font-size:12px;font-weight:700;min-width:28px;text-align:right">${done ? '★' : `${sketched.filter(Boolean).length}/4`}</span>
          </div>
        `;
      }).join('');

      const curSketched = state.jupiterSketched[state.jupiterNightIndex];
      const nextMoonIdx = curSketched.findIndex((v) => !v);

      targetHtml = `
        <div class="nb-section">
          <div class="nb-section-title"><span>Jupiter’s 4 Moons</span><span>${state.jupiterSketched.filter((a) => a.every(Boolean)).length}/4 Nights</span></div>
          ${rows}
          ${
            !state.jupiterComplete && nextMoonIdx >= 0
              ? `<button id="nb-ink-moon" class="btn-secondary" style="width:100%;margin-top:4px" type="button">Ink Next Moon in Eyepiece (${nextMoonIdx + 1}/4)</button>`
              : `<p class="nb-copy" style="margin-top:4px;font-weight:700;color:#7a4e0c">★ Finding: The 4 moons shift nightly around Jupiter—not Earth!</p>`
          }
        </div>
      `;
    } else {
      const curPhase = VENUS_PHASES[state.venusCycleIndex];
      const recordedCount = Object.values(state.venusRecorded).filter(Boolean).length;
      const buttons = VENUS_PHASES.map((p) => {
        const rec = state.venusRecorded[p.id];
        return `
          <button class="phase-btn ${rec ? 'recorded' : ''}" data-phase="${p.id}" type="button">
            <span>${p.label}${rec ? ' ✓' : ''}</span>
          </button>
        `;
      }).join('');

      targetHtml = `
        <div class="nb-section">
          <div class="nb-section-title"><span>Phases of Venus</span><span>${recordedCount}/4 Logged</span></div>
          <p class="nb-copy" style="margin-bottom:6px">${state.venusComplete ? '★ Complete cycle logged: Crescent, Quarter, Gibbous, and Full!' : `Observing <strong>${curPhase.date}</strong>: Select the matching phase seen in the eyepiece.`}</p>
          <div class="phase-grid">${buttons}</div>
        </div>
      `;
    }

    const bothDone = state.jupiterComplete && state.venusComplete;

    this.notebookBody.innerHTML = `
      <div class="nb-section">
        <div class="nb-section-title"><span>Telescope Target</span></div>
        <div class="btn-group">
          <button id="tgt-jupiter" class="btn-secondary ${state.skyTarget === 'jupiter' ? 'active' : ''}" type="button">Jupiter ${state.jupiterComplete ? '★' : ''}</button>
          <button id="tgt-venus" class="btn-secondary ${state.skyTarget === 'venus' ? 'active' : ''}" type="button">Venus ${state.venusComplete ? '★' : ''}</button>
        </div>
      </div>

      <div class="nb-section">
        <div class="nb-section-title"><span>Atmospheric Seeing</span><span style="color:${state.isCrispAir ? '#2a6e4c' : '#6c778a'}">${airStatus}</span></div>
        <div class="meter-track"><div class="meter-fill ${state.isCrispAir ? 'crisp' : 'fog'}" style="width:${airPct}%"></div></div>
        ${
          !state.isCrispAir
            ? `<button id="nb-wait-clear" class="btn-secondary" style="width:100%;margin-top:4px" type="button">Wait for Calm Air</button>`
            : ''
        }
      </div>

      ${targetHtml}

      ${
        bothDone
          ? `<button id="nb-goto-models" class="btn-primary btn-gold" type="button">Test Planetary Models →</button>`
          : state.jupiterComplete && state.skyTarget === 'jupiter'
          ? `<button id="nb-switch-venus" class="btn-primary" type="button">Aim Telescope at Venus →</button>`
          : ''
      }
    `;

    document.getElementById('tgt-jupiter')?.addEventListener('click', () => {
      sound.brass();
      this.actions.onSelectSkyTarget('jupiter');
    });
    document.getElementById('tgt-venus')?.addEventListener('click', () => {
      sound.brass();
      this.actions.onSelectSkyTarget('venus');
    });
    document.getElementById('nb-wait-clear')?.addEventListener('click', () => {
      this.actions.onClearFog();
    });
    document.getElementById('nb-switch-venus')?.addEventListener('click', () => {
      sound.brass();
      this.actions.onSelectSkyTarget('venus');
    });
    document.getElementById('nb-goto-models')?.addEventListener('click', () => {
      sound.page();
      this.actions.onSelectStage('models');
    });

    this.notebookBody.querySelectorAll<HTMLElement>('.night-row').forEach((row) => {
      row.addEventListener('click', () => {
        const idx = Number(row.dataset.night);
        if (!Number.isNaN(idx)) {
          sound.brass();
          this.actions.onSelectJupiterNight(idx);
        }
      });
    });

    document.getElementById('nb-ink-moon')?.addEventListener('click', () => {
      const idx = state.jupiterNightIndex;
      const nextMoon = state.jupiterSketched[idx].findIndex((v) => !v);
      if (nextMoon >= 0) this.actions.onSketchJupiterMoon(idx, nextMoon);
    });

    this.notebookBody.querySelectorAll<HTMLButtonElement>('.phase-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const phase = btn.dataset.phase as VenusPhaseId;
        if (phase) this.actions.onSelectVenusPhaseAnswer(phase);
      });
    });
  }

  private renderModelsStage(state: LabState, proofsCount: number): void {
    this.notebookTitle.textContent = 'III. Orbital Models';
    this.notebookDate.textContent = 'Empirical Test';

    const readout = this.actions.getModelReadout();
    const deg = Math.round((state.orbitAngle * 180) / Math.PI);

    this.objectiveBanner.innerHTML =
      proofsCount === 3
        ? '<strong>All 3 Empirical Proofs Sealed!</strong> Present your notebook in <strong>IV. Thesis Defense</strong>.'
        : '<strong>Model Test:</strong> Run both the <strong>Ptolemaic</strong> and <strong>Copernican</strong> orbits to see which model physically reproduces Venus’s Gibbous & Full phases!';

    const ptolTested = state.ptolemaicObservedPhases.length > 0;
    const copHasGibbousOrFull =
      state.copernicanObservedPhases.includes('gibbous') ||
      state.copernicanObservedPhases.includes('full');

    this.notebookBody.innerHTML = `
      <div class="nb-section">
        <div class="nb-section-title"><span>Select Planetary Model</span></div>
        <div class="btn-group">
          <button id="mdl-ptol" class="btn-secondary ${state.activeModel === 'ptolemaic' ? 'active' : ''}" type="button">Ptolemaic (Geocentric)</button>
          <button id="mdl-cop" class="btn-secondary ${state.activeModel === 'copernican' ? 'active' : ''}" type="button">Copernican (Heliocentric)</button>
        </div>
        <div class="row-between" style="margin-top:8px">
          <span id="orbit-deg-label">Venus Orbit: ${deg}°</span>
          <span id="orbit-pred-label">Predicted: ${readout.phase} (${Math.round(readout.illumination * 100)}%)</span>
        </div>
        <input id="orbit-slider" class="brass-slider" type="range" min="0" max="360" value="${deg}">
        <div class="btn-group" style="margin-top:4px">
          <button id="mdl-play" class="btn-secondary" type="button">${state.modelPlaying ? 'Pause Orbit' : 'Play Orbit'}</button>
          <button id="mdl-step" class="btn-secondary" type="button">Step +45°</button>
        </div>
      </div>

      <div class="nb-section">
        <div class="nb-section-title"><span>Empirical Evidence Checklist</span><span>${proofsCount}/3</span></div>

        <div class="evidence-item ${state.proofJupiter ? 'proven' : ''}">
          <div class="evidence-check">${state.proofJupiter ? '★' : '1'}</div>
          <div style="flex:1">
            <strong>Jupiter’s Moons:</strong> 4 moons orbit Jupiter across 4 nights.
            ${
              !state.proofJupiter
                ? `<div style="margin-top:4px"><button id="btn-proof-jup" class="btn-secondary" style="width:100%" type="button" ${state.jupiterComplete ? '' : 'disabled'}>Seal Proof: Not All Bodies Orbit Earth</button></div>`
                : ''
            }
          </div>
        </div>

        <div class="evidence-item ${state.proofPtolemaicFails ? 'proven' : ''}">
          <div class="evidence-check">${state.proofPtolemaicFails ? '★' : '2'}</div>
          <div style="flex:1">
            <strong>Ptolemaic Test:</strong> Epicycle stays between Earth & Sun — produces Crescent/New only.
            ${
              !state.proofPtolemaicFails
                ? `<div style="margin-top:4px"><button id="btn-proof-ptol" class="btn-secondary" style="width:100%" type="button" ${ptolTested ? '' : 'disabled'}>Seal Proof: Ptolemaic Fails Gibbous/Full</button></div>`
                : ''
            }
          </div>
        </div>

        <div class="evidence-item ${state.proofCopernicanMatches ? 'proven' : ''}">
          <div class="evidence-check">${state.proofCopernicanMatches ? '★' : '3'}</div>
          <div style="flex:1">
            <strong>Copernican Test:</strong> Venus passes behind Sun — reproduces Gibbous & Full!
            ${
              !state.proofCopernicanMatches
                ? `<div style="margin-top:4px"><button id="btn-proof-cop" class="btn-secondary" style="width:100%" type="button" ${copHasGibbousOrFull ? '' : 'disabled'}>${copHasGibbousOrFull ? 'Seal Proof: Copernican Matches Sky!' : 'Run Copernican to Gibbous/Full'}</button></div>`
                : ''
            }
          </div>
        </div>
      </div>

      ${
        proofsCount === 3
          ? `<button id="nb-goto-defense" class="btn-primary btn-gold" type="button">Defend Your Notebook →</button>`
          : ''
      }
    `;

    document.getElementById('mdl-ptol')?.addEventListener('click', () => {
      sound.brass();
      this.actions.onSelectModel('ptolemaic');
    });
    document.getElementById('mdl-cop')?.addEventListener('click', () => {
      sound.brass();
      this.actions.onSelectModel('copernican');
    });
    document.getElementById('mdl-play')?.addEventListener('click', () => {
      sound.brass();
      this.actions.onToggleModelPlay();
    });
    document.getElementById('mdl-step')?.addEventListener('click', () => {
      sound.brass();
      this.actions.onStepOrbit();
    });
    const slider = document.getElementById('orbit-slider') as HTMLInputElement | null;
    if (slider) {
      slider.addEventListener('input', () => {
        const rad = (Number(slider.value) * Math.PI) / 180;
        this.actions.onSetOrbitAngle(rad);
      });
    }

    document.getElementById('btn-proof-jup')?.addEventListener('click', () => this.actions.onLogProof('jupiter'));
    document.getElementById('btn-proof-ptol')?.addEventListener('click', () => this.actions.onLogProof('ptolemaic'));
    document.getElementById('btn-proof-cop')?.addEventListener('click', () => this.actions.onLogProof('copernican'));
    document.getElementById('nb-goto-defense')?.addEventListener('click', () => {
      sound.page();
      this.actions.onSelectStage('defense');
    });
  }

  private renderDefenseStage(state: LabState): void {
    this.notebookTitle.textContent = 'IV. Thesis Defense';
    this.notebookDate.textContent = 'University of Padua';

    this.notebookBody.innerHTML = `
      <div class="nb-section">
        <div class="nb-section-title"><span>Your Sealed Evidence</span><span>3/3 ★</span></div>
        <div class="evidence-item proven"><div class="evidence-check">★</div><div><strong>Jupiter’s 4 Moons:</strong> Orbit Jupiter nightly—proving Earth is not the sole center of motion.</div></div>
        <div class="evidence-item proven"><div class="evidence-check">★</div><div><strong>Ptolemaic Failure:</strong> Geocentric epicycle only yields Crescent & New Venus.</div></div>
        <div class="evidence-item proven"><div class="evidence-check">★</div><div><strong>Copernican Match:</strong> Heliocentric orbit reproduces full Crescent → Full Venus phases.</div></div>
      </div>
    `;

    if (state.victory) {
      this.objectiveBanner.innerHTML =
        '<strong>Empirical Triumph!</strong> Your Padua observations have overturned the ancient geocentric model.';
      this.defenseSlot.innerHTML = `
        <div class="defense-card">
          <div class="defense-speaker">
            <img class="victory-seal" src="assets/wax_seal.png" alt="Golden Astronomy Seal">
            <div>
              <div class="title-kicker">Starry Messenger Published • 1610</div>
              <h2 style="margin:2px 0 6px;font-size:24px;color:var(--ink)">Heliocentric Model Proven!</h2>
              <p class="nb-copy">Your empirical sketches and orbital tests convinced fellow scholars across Europe. Score: <strong>${state.score} pts</strong>.</p>
            </div>
          </div>
          <div class="nb-section" style="margin-bottom:12px">
            <div class="nb-section-title"><span>What You Proved</span></div>
            <p class="nb-copy">1. <strong>Empirical Method:</strong> Repeated telescopic observations beat ancient authority.<br>
            2. <strong>Jupiter’s Moons:</strong> Celestial bodies can orbit centers other than Earth.<br>
            3. <strong>Phases of Venus:</strong> Observing Gibbous & Full Venus proves Venus orbits the Sun.</p>
          </div>
          <button id="btn-play-again" class="btn-primary btn-gold" type="button">Begin New Observatory Run</button>
        </div>
      `;
      document.getElementById('btn-play-again')?.addEventListener('click', () => {
        sound.page();
        this.actions.onRestart();
      });
      return;
    }

    const q = DEFENSE_QUESTIONS[Math.min(state.defenseStep, DEFENSE_QUESTIONS.length - 1)];
    this.objectiveBanner.innerHTML = `<strong>Academic Debate (${state.defenseStep + 1} / ${DEFENSE_QUESTIONS.length}):</strong> Present the right empirical evidence to refute the Aristotelian professor.`;

    const choicesHtml = q.options
      .map(
        (opt) =>
          `<button class="defense-choice-btn" data-opt="${opt.id}" type="button">${opt.label}</button>`
      )
      .join('');

    this.defenseSlot.innerHTML = `
      <div class="defense-card">
        <div class="defense-speaker">
          <div class="speaker-avatar"><img src="assets/professor_portrait.png" alt="Aristotelian Professor"></div>
          <div>
            <div class="title-kicker">Skeptical Aristotelian Professor</div>
            <p class="nb-copy" style="font-style:italic;font-size:15px">${q.objection}</p>
          </div>
        </div>
        ${
          state.defenseFeedback
            ? `<div class="nb-section" style="margin-bottom:8px;border-color:var(--crimson);background:rgba(143,45,36,0.08)"><p class="nb-copy" style="color:var(--crimson);font-weight:700">${state.defenseFeedback}</p></div>`
            : ''
        }
        <div class="defense-choices">${choicesHtml}</div>
      </div>
    `;

    this.defenseSlot.querySelectorAll<HTMLButtonElement>('.defense-choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const optId = btn.dataset.opt;
        if (optId) this.actions.onAnswerDefense(optId);
      });
    });
  }
}
