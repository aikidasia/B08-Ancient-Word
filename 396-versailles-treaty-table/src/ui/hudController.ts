import { CATEGORY_META, CATEGORY_ORDER, CLAUSES, DELEGATIONS } from '../data/treatyData';
import { TreatySimulation } from '../simulation/engine';
import { SoundManager } from '../audio/soundManager';
import { CategoryId, DelegationId, MetricDelta, PolicyChoice, SimulationState } from '../types';

export interface HudCallbacks {
  onStartGame: () => void;
  onSealClause: (clauseId: string, choiceId: string) => void;
  onBackroomDeal: (delegationId: DelegationId) => void;
  onResolveCrisis: (optionId: string) => void;
  onRatifyTreaty: () => void;
  onRestart: () => void;
}

export class HudController {
  private root: HTMLElement;
  private sim: TreatySimulation;
  private sound: SoundManager;
  private callbacks: HudCallbacks;
  private sceneReady = false;
  private crisisModalOpen = false;
  private lastOpenedCrisisId: string | null = null;
  private keydownHandler: (e: KeyboardEvent) => void;

  constructor(
    root: HTMLElement,
    sim: TreatySimulation,
    sound: SoundManager,
    callbacks: HudCallbacks
  ) {
    this.root = root;
    this.sim = sim;
    this.sound = sound;
    this.callbacks = callbacks;

    this.keydownHandler = (e: KeyboardEvent) => this.handleKeydown(e);
    window.addEventListener('keydown', this.keydownHandler);

    this.sim.subscribe((state) => {
      if (state.activeCrisisId && state.activeCrisisId !== this.lastOpenedCrisisId) {
        this.lastOpenedCrisisId = state.activeCrisisId;
        this.crisisModalOpen = true;
      }
      if (!state.activeCrisisId) {
        this.crisisModalOpen = false;
      }
      this.render(state);
    });

    this.render(this.sim.getState());
  }

  public setSceneReady(ready: boolean): void {
    this.sceneReady = ready;
    this.render(this.sim.getState());
  }

  public openCrisisModal(): void {
    if (this.sim.getState().activeCrisisId) {
      this.crisisModalOpen = true;
      this.sound.playSfx('parchment', 0.6);
      this.render(this.sim.getState());
    }
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.keydownHandler);
  }

  private handleKeydown(e: KeyboardEvent): void {
    const state = this.sim.getState();
    if (e.key === 'm' || e.key === 'M') {
      this.sound.toggleMute();
      this.render(state);
      return;
    }
    if (state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      if (this.sceneReady) {
        e.preventDefault();
        this.callbacks.onStartGame();
      }
      return;
    }
    if (state.screen === 'playing' && !this.crisisModalOpen) {
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        this.sound.playSfx('parchment', 0.5);
        this.sim.setCategory(CATEGORY_ORDER[idx]);
      }
    }
  }

  private formatDeltaChip(label: string, val: number | undefined, invertGood = false): string {
    if (!val) return '';
    const isGood = invertGood ? val < 0 : val > 0;
    const sign = val > 0 ? '+' : '';
    const cls = isGood ? 'chip-pos' : 'chip-neg';
    return `<span class="impact-chip ${cls}">${label} ${sign}${val}</span>`;
  }

  private renderProjectionSvg(
    series: Array<{ year: number; economic: number; democratic: number; resentment: number }>
  ): string {
    const W = 216;
    const H = 68;
    const padX = 10;
    const padY = 8;
    const plotW = W - padX * 2;
    const plotH = H - padY * 2;

    const toPath = (key: 'economic' | 'democratic' | 'resentment'): string =>
      series
        .map((pt, i) => {
          const x = padX + (i / (series.length - 1)) * plotW;
          const y = padY + (1 - pt[key] / 100) * plotH;
          return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(' ');

    return `
      <svg class="proj-svg" viewBox="0 0 ${W} ${H}" aria-label="1919 to 1939 projection chart">
        <line x1="${padX}" y1="${padY + plotH * 0.5}" x2="${W - padX}" y2="${padY + plotH * 0.5}" stroke="rgba(90,72,46,0.28)" stroke-dasharray="3,3" stroke-width="1"/>
        <path d="${toPath('economic')}" fill="none" stroke="#2d7a53" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${toPath('democratic')}" fill="none" stroke="#254a7c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${toPath('resentment')}" fill="none" stroke="#a62639" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div class="proj-years">
        <span>1919</span><span>1924</span><span>1929</span><span>1934</span><span>1939</span>
      </div>
    `;
  }

  public render(state: SimulationState): void {
    if (state.screen === 'title') {
      this.renderTitleScreen();
      return;
    }

    if (state.screen === 'gameover' && state.verdict) {
      this.renderVerdictScreen(state);
      return;
    }

    this.renderPlayingHud(state);
  }

  private renderTitleScreen(): void {
    const disabledAttr = this.sceneReady ? '' : 'disabled';
    const btnLabel = this.sceneReady ? 'OPEN CONFERENCE' : 'PREPARING TABLE...';

    this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-dossier">
          <div class="title-seal-badge">
            <img src="assets/sprites/wax_seal_stamp.png" alt="Versailles Wax Seal" />
          </div>
          <div class="title-kicker">PARIS PEACE CONFERENCE · 1919</div>
          <h1 class="title-heading">Versailles Treaty Table 1919</h1>
          <p class="title-subtitle">
            Draft territorial borders, reparations, collective security, and colonial mandates while keeping competing delegations at the table—and project Europe's fate from 1919 to 1939.
          </p>
          <div class="title-pillars">
            <div class="pillar-pill"><strong>4 Delegations</strong><span>Prevent walkouts via diplomacy &amp; backroom deals</span></div>
            <div class="pillar-pill"><strong>8 Treaty Clauses</strong><span>Stamp wax seals on binding historical trade-offs</span></div>
            <div class="pillar-pill"><strong>1919–1939 Engine</strong><span>Simulate stability, democracy &amp; resentment</span></div>
          </div>
          <div class="title-actions">
            <button id="btn-start-game" class="btn-wax-primary" ${disabledAttr}>${btnLabel}</button>
          </div>
        </div>
      </div>
    `;

    const startBtn = this.root.querySelector('#btn-start-game') as HTMLButtonElement | null;
    startBtn?.addEventListener('click', () => {
      if (!this.sceneReady) return;
      this.callbacks.onStartGame();
    });
  }

  private renderPlayingHud(state: SimulationState): void {
    const selectedClause = this.sim.getClause(state.selectedClauseId) ?? CLAUSES[0];
    const sealedCount = this.sim.getSealedCount();
    const canRatify = this.sim.canRatify();
    const activeCrisis = this.sim.getActiveCrisis();

    // Determine hovered choice preview delta
    let previewDelta: MetricDelta | null = null;
    if (state.hoveredChoiceId) {
      const hoveredChoice = selectedClause.choices.find((c) => c.id === state.hoveredChoiceId);
      if (hoveredChoice && state.sealedClauses[selectedClause.id] !== hoveredChoice.id) {
        previewDelta = hoveredChoice.effects;
      }
    }
    const preview = this.sim.previewEffects(previewDelta);
    const projSeries = this.sim.computeProjectionSeries({
      economicStability: preview.economicStability,
      democraticResilience: preview.democraticResilience,
      revisionistResentment: preview.revisionistResentment,
    });

    const isMuted = this.sound.isMuted();
    const highTension = state.revisionistResentment >= 56;

    // Delegations HTML
    const delegationsHtml = DELEGATIONS.map((d) => {
      const val = state.delegations[d.id];
      const nextVal = preview.delegations[d.id];
      const diff = nextVal - val;
      const warn = val < 28;
      const canDeal = state.politicalCapital >= d.backroomDeal.capitalCost && !activeCrisis;
      const diffBadge =
        diff !== 0
          ? `<span class="meter-delta ${diff > 0 ? 'pos' : 'neg'}">${diff > 0 ? '+' : ''}${diff}</span>`
          : '';
      return `
        <div class="delegation-row ${warn ? 'walkout-warn' : ''}">
          <div class="del-head">
            <span class="del-name"><span class="del-dot" style="background:${d.colorHex}"></span>${d.name}</span>
            <span class="del-val">${val}% ${diffBadge}</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill" style="width:${val}%; background:${warn ? '#c1292e' : d.colorHex}"></div>
          </div>
          <div class="del-foot">
            <span class="del-priority">${warn ? 'Walkout risk!' : d.priority}</span>
            <button
              class="btn-deal"
              data-deal="${d.id}"
              title="${d.backroomDeal.title}: ${d.backroomDeal.description} (Cost: ${d.backroomDeal.capitalCost} Cap)"
              ${canDeal ? '' : 'disabled'}
            >Deal (-${d.backroomDeal.capitalCost})</button>
          </div>
        </div>
      `;
    }).join('');

    // Projection meters HTML
    const renderProjMeter = (
      label: string,
      cur: number,
      nxt: number,
      color: string,
      invertGood = false
    ) => {
      const diff = nxt - cur;
      const isGood = invertGood ? diff < 0 : diff > 0;
      const diffSpan =
        diff !== 0
          ? `<span class="meter-delta ${isGood ? 'pos' : 'neg'}">${diff > 0 ? '+' : ''}${diff}</span>`
          : '';
      return `
        <div class="proj-meter">
          <div class="proj-meter-head">
            <span>${label}</span>
            <strong>${cur}% ${diffSpan}</strong>
          </div>
          <div class="meter-track">
            <div class="meter-fill" style="width:${cur}%; background:${color}"></div>
          </div>
        </div>
      `;
    };

    // Category tabs HTML
    const tabsHtml = CATEGORY_ORDER.map((catId: CategoryId, idx: number) => {
      const meta = CATEGORY_META[catId];
      const catClauses = CLAUSES.filter((c) => c.category === catId);
      const catSealed = catClauses.filter((c) => Boolean(state.sealedClauses[c.id])).length;
      const isActive = state.activeCategory === catId;
      return `
        <button class="cat-tab ${isActive ? 'active' : ''}" data-cat="${catId}">
          <span class="cat-roman">${meta.roman}.</span> ${meta.shortLabel}
          <span class="cat-count ${catSealed === catClauses.length ? 'done' : ''}">${catSealed}/${catClauses.length}</span>
          <span class="sr-only">Key ${idx + 1}</span>
        </button>
      `;
    }).join('');

    // Clauses inside active category
    const activeCatClauses = CLAUSES.filter((c) => c.category === state.activeCategory);
    const clausePillsHtml = activeCatClauses
      .map((c) => {
        const isSelected = c.id === selectedClause.id;
        const isSealed = Boolean(state.sealedClauses[c.id]);
        return `
          <button class="clause-pill ${isSelected ? 'active' : ''} ${isSealed ? 'sealed' : ''}" data-clause="${c.id}">
            ${isSealed ? '<span class="wax-mini">●</span> ' : ''}${c.title}
          </button>
        `;
      })
      .join('');

    // Policy choices HTML
    const currentSealedChoiceId = state.sealedClauses[selectedClause.id];
    const choicesHtml = selectedClause.choices
      .map((ch: PolicyChoice) => {
        const isSealedChoice = currentSealedChoiceId === ch.id;
        const isAmending = Boolean(currentSealedChoiceId) && !isSealedChoice;
        const stanceLabel =
          ch.stance === 'harsh'
            ? 'Hardline'
            : ch.stance === 'moderate'
              ? 'Compromise'
              : 'Fourteen Points';

        const chips = [
          this.formatDeltaChip('Econ', ch.effects.economic),
          this.formatDeltaChip('Dem', ch.effects.democratic),
          this.formatDeltaChip('Resent', ch.effects.resentment, true),
          ch.effects.delegations?.us ? this.formatDeltaChip('US', ch.effects.delegations.us) : '',
          ch.effects.delegations?.france ? this.formatDeltaChip('FR', ch.effects.delegations.france) : '',
          ch.effects.delegations?.britain ? this.formatDeltaChip('UK', ch.effects.delegations.britain) : '',
          ch.effects.delegations?.colonial ? this.formatDeltaChip('COL', ch.effects.delegations.colonial) : '',
        ]
          .filter(Boolean)
          .join('');

        const btnText = isSealedChoice
          ? 'Sealed ✓'
          : isAmending
            ? 'Amend (-15 Cap)'
            : 'Stamp & Seal';
        const disabled =
          isSealedChoice ||
          Boolean(activeCrisis) ||
          (isAmending && state.politicalCapital < 15);

        return `
          <div class="policy-card stance-${ch.stance} ${isSealedChoice ? 'is-sealed' : ''}" data-hover-choice="${ch.id}">
            <div class="policy-head">
              <span class="stance-tag stance-${ch.stance}">${stanceLabel}</span>
              <strong class="policy-title">${ch.label}</strong>
            </div>
            <p class="policy-summary">${ch.summary}</p>
            <div class="policy-chips">${chips}</div>
            <button
              class="btn-seal ${isSealedChoice ? 'sealed-btn' : ''}"
              data-seal-clause="${selectedClause.id}"
              data-seal-choice="${ch.id}"
              ${disabled ? 'disabled' : ''}
            >${btnText}</button>
          </div>
        `;
      })
      .join('');

    // Active crisis modal HTML
    const crisisModalHtml =
      activeCrisis && this.crisisModalOpen
        ? `
      <div class="modal-backdrop">
        <div class="crisis-modal">
          <div class="crisis-header">
            <img src="assets/sprites/crisis_marker.png" alt="Crisis" class="crisis-icon" />
            <div>
              <div class="crisis-kicker">REGIONAL BORDER FLASHPOINT · ${activeCrisis.regionName.toUpperCase()}</div>
              <h2 class="crisis-title">${activeCrisis.title}</h2>
            </div>
          </div>
          <p class="crisis-desc">${activeCrisis.description}</p>
          <div class="crisis-options">
            ${activeCrisis.options
              .map((opt) => {
                const canAfford = state.politicalCapital >= opt.capitalCost;
                const chips = [
                  this.formatDeltaChip('Econ', opt.effects.economic),
                  this.formatDeltaChip('Dem', opt.effects.democratic),
                  this.formatDeltaChip('Resent', opt.effects.resentment, true),
                  opt.effects.delegations?.us ? this.formatDeltaChip('US', opt.effects.delegations.us) : '',
                  opt.effects.delegations?.france ? this.formatDeltaChip('FR', opt.effects.delegations.france) : '',
                  opt.effects.delegations?.britain ? this.formatDeltaChip('UK', opt.effects.delegations.britain) : '',
                  opt.effects.delegations?.colonial ? this.formatDeltaChip('COL', opt.effects.delegations.colonial) : '',
                ]
                  .filter(Boolean)
                  .join('');
                return `
                  <button class="crisis-opt-btn" data-crisis-opt="${opt.id}" ${canAfford ? '' : 'disabled'}>
                    <div class="crisis-opt-top">
                      <strong>${opt.label}</strong>
                      <span class="cap-cost">${opt.capitalCost > 0 ? `-${opt.capitalCost} Cap` : 'No Cap Cost'}</span>
                    </div>
                    <div class="crisis-opt-desc">${opt.description}</div>
                    <div class="policy-chips">${chips}</div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `
        : '';

    this.root.innerHTML = `
      <div class="hud-shell ${highTension ? 'tension-high' : ''}">
        <!-- TOP DIPLOMATIC BAR -->
        <header class="hud-topbar">
          <div class="top-left">
            <span class="top-crest">VERSAILLES 1919</span>
            <span class="top-progress">Clauses Sealed: <strong>${sealedCount} / ${CLAUSES.length}</strong></span>
          </div>
          <div class="top-center">
            ${
              activeCrisis
                ? `<button id="btn-open-crisis" class="btn-crisis-alert">! FLASHPOINT: ${activeCrisis.title} — Respond</button>`
                : `<span class="dispatch-ticker">${state.lastEventMessage}</span>`
            }
          </div>
          <div class="top-right">
            <span class="capital-pill" title="Political Capital used for Backroom Deals, Crisis Responses & Amendments">
              Capital: <strong>${state.politicalCapital}</strong>
            </span>
            <button id="btn-mute" class="btn-icon" title="Toggle Audio (M)">${isMuted ? 'Audio: Off' : 'Audio: On'}</button>
            <button id="btn-restart" class="btn-icon" title="Restart Conference">Reset</button>
          </div>
        </header>

        <!-- MIDDLE WORKSPACE: LEFT DELEGATIONS + RIGHT PROJECTION -->
        <div class="hud-middle">
          <aside class="panel panel-left">
            <div class="panel-title">Delegations &amp; Deals</div>
            <div class="delegation-list">${delegationsHtml}</div>
          </aside>

          <aside class="panel panel-right ${highTension ? 'panel-scorch' : ''}">
            <div class="panel-title">1919–1939 Projection</div>
            <div class="proj-meters">
              ${renderProjMeter('Economic Stability', state.economicStability, preview.economicStability, '#2d7a53')}
              ${renderProjMeter('Democratic Resilience', state.democraticResilience, preview.democraticResilience, '#254a7c')}
              ${renderProjMeter('Revisionist Resentment', state.revisionistResentment, preview.revisionistResentment, '#a62639', true)}
            </div>
            <div class="proj-chart-wrap">
              ${this.renderProjectionSvg(projSeries)}
            </div>
            <div class="outlook-banner ${highTension ? 'danger' : ''}">${this.sim.getOutlookHeadline()}</div>
            <button id="btn-ratify" class="btn-ratify ${canRatify ? 'ready' : ''}" ${canRatify ? '' : 'disabled'}>
              ${canRatify ? 'RATIFY TREATY (1919–1939)' : `Seal ${CLAUSES.length - sealedCount} More Clause${CLAUSES.length - sealedCount === 1 ? '' : 's'}`}
            </button>
          </aside>
        </div>

        <!-- BOTTOM DRAFTING DESK -->
        <section class="panel panel-bottom">
          <div class="desk-nav">
            <div class="cat-tabs">${tabsHtml}</div>
            <div class="clause-pills">${clausePillsHtml}</div>
          </div>
          <div class="clause-header">
            <div class="clause-title-group">
              <span class="clause-region">${selectedClause.regionName}</span>
              <h2 class="clause-title">${selectedClause.title}</h2>
            </div>
            <p class="clause-context">${selectedClause.context}</p>
          </div>
          <div class="policy-grid">${choicesHtml}</div>
        </section>
      </div>
      ${crisisModalHtml}
    `;

    this.bindPlayingEvents();
  }

  private bindPlayingEvents(): void {
    this.root.querySelector('#btn-mute')?.addEventListener('click', () => {
      this.sound.toggleMute();
      this.render(this.sim.getState());
    });

    this.root.querySelector('#btn-restart')?.addEventListener('click', () => {
      this.sound.playSfx('click', 0.6);
      this.callbacks.onRestart();
    });

    this.root.querySelector('#btn-open-crisis')?.addEventListener('click', () => {
      this.openCrisisModal();
    });

    this.root.querySelector('#btn-ratify')?.addEventListener('click', () => {
      this.callbacks.onRatifyTreaty();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.cat as CategoryId;
        this.sound.playSfx('parchment', 0.55);
        this.sim.setCategory(cat);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-clause]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.clause!;
        this.sound.playSfx('quill', 0.5);
        this.sim.selectClause(cid);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-deal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delId = btn.dataset.deal as DelegationId;
        this.callbacks.onBackroomDeal(delId);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-seal-clause]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const clauseId = btn.dataset.sealClause!;
        const choiceId = btn.dataset.sealChoice!;
        this.callbacks.onSealClause(clauseId, choiceId);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-hover-choice]').forEach((card) => {
      const choiceId = card.dataset.hoverChoice!;
      card.addEventListener('mouseenter', () => this.sim.setHoveredChoice(choiceId));
      card.addEventListener('mouseleave', () => this.sim.setHoveredChoice(null));
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-crisis-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const optId = btn.dataset.crisisOpt!;
        this.callbacks.onResolveCrisis(optId);
      });
    });
  }

  private renderVerdictScreen(state: SimulationState): void {
    const v = state.verdict!;
    const series = this.sim.computeProjectionSeries();
    const end = series[series.length - 1];

    const milestonesHtml = v.milestones
      .map(
        (m) => `
      <div class="milestone-card tone-${m.tone}">
        <div class="milestone-year">${m.year}</div>
        <div class="milestone-body">
          <strong>${m.headline}</strong>
          <p>${m.detail}</p>
        </div>
      </div>
    `
      )
      .join('');

    this.root.innerHTML = `
      <div class="modal-backdrop verdict-backdrop">
        <div class="verdict-ledger">
          <div class="verdict-top">
            <div class="grade-seal grade-${v.grade}">
              <span class="grade-letter">${v.grade}</span>
              <span class="grade-sub">VERDICT</span>
            </div>
            <div class="verdict-head-text">
              <div class="crisis-kicker">1919–1939 HISTORICAL PROJECTION LEDGER</div>
              <h1 class="verdict-title">${v.title}</h1>
              <p class="verdict-summary">${v.summary}</p>
            </div>
            <div class="verdict-score-box">
              <span>Peace Index</span>
              <strong>${v.finalScore}</strong>
            </div>
          </div>

          <div class="verdict-stats-row">
            <div class="v-stat"><span>1939 Economic Stability</span><strong class="pos">${end.economic}%</strong></div>
            <div class="v-stat"><span>1939 Democratic Resilience</span><strong class="pos">${end.democratic}%</strong></div>
            <div class="v-stat"><span>1939 Revisionist Resentment</span><strong class="${end.resentment > 50 ? 'neg' : 'pos'}">${end.resentment}%</strong></div>
          </div>

          <div class="milestone-grid">${milestonesHtml}</div>

          <div class="historical-note-box">
            <strong>Historical Comparison (1919):</strong> ${v.historicalComparison}
          </div>

          <div class="verdict-actions">
            <button id="btn-replay" class="btn-wax-primary">DRAFT NEW TREATY</button>
          </div>
        </div>
      </div>
    `;

    this.root.querySelector('#btn-replay')?.addEventListener('click', () => {
      this.sound.playSfx('parchment', 0.65);
      this.callbacks.onRestart();
    });
  }
}
