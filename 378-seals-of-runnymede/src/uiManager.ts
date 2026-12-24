import { RunnymedeAudio } from './audioManager';
import { buildEpilogueReport } from './data/charterData';
import { GameController } from './gameController';
import { ClauseOption, GameState, MeterDelta, MeterKey } from './types';

const METER_LABELS: Record<MeterKey, string> = {
  barons: 'Barons',
  merchants: 'Merchants',
  church: 'Church',
  authority: 'Crown Power',
  defense: 'Defense',
};

export class UIManager {
  private controller: GameController;
  private audio: RunnymedeAudio;

  private hudTop = document.getElementById('hud-top')!;
  private articleBanner = document.getElementById('article-banner')!;
  private articleTitle = document.getElementById('article-title')!;
  private articlePrompt = document.getElementById('article-prompt')!;
  private clauseTray = document.getElementById('clause-tray')!;
  private hudRound = document.getElementById('hud-round')!;
  private hudClout = document.getElementById('hud-clout')!;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;

  private crisisOverlay = document.getElementById('crisis-overlay')!;
  private crisisKicker = document.getElementById('crisis-kicker')!;
  private crisisTitle = document.getElementById('crisis-title')!;
  private crisisDesc = document.getElementById('crisis-desc')!;
  private crisisClout = document.getElementById('crisis-clout')!;
  private crisisChoices = document.getElementById('crisis-choices')!;

  private epilogueOverlay = document.getElementById('epilogue-overlay')!;
  private epilogueKicker = document.getElementById('epilogue-kicker')!;
  private epilogueTitle = document.getElementById('epilogue-title')!;
  private epilogueSubtitle = document.getElementById('epilogue-subtitle')!;
  private epilogueGrid = document.getElementById('epilogue-grid')!;
  private epilogueHistory = document.getElementById('epilogue-history')!;
  private epilogueScore = document.getElementById('epilogue-score')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private toastBanner = document.getElementById('toast-banner')!;
  private toastTimer: number | null = null;
  private selectedCardIndex: number | null = null;
  private sceneReady = false;

  constructor(controller: GameController, audio: RunnymedeAudio) {
    this.controller = controller;
    this.audio = audio;
    this.bindEvents();
    this.syncMuteButton();
  }

  public setSceneReady(): void {
    this.sceneReady = true;
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Enter the Pavilion';
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      if (!this.sceneReady) return;
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('parchment', 0.75);
      this.controller.startGame();
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('parchment', 0.75);
      this.controller.restartGame();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.toggleMute();
      this.syncMuteButton();
    });

    window.addEventListener('keydown', (ev: KeyboardEvent) => {
      if (ev.key === 'm' || ev.key === 'M') {
        this.audio.toggleMute();
        this.syncMuteButton();
        return;
      }

      const screen = this.controller.state.screen;
      if (screen === 'title' && (ev.key === 'Enter' || ev.key === ' ')) {
        if (this.sceneReady) {
          ev.preventDefault();
          this.btnStart.click();
        }
        return;
      }

      if (screen === 'playing') {
        if (ev.key === '1' || ev.key === '2' || ev.key === '3') {
          const idx = Number(ev.key) - 1;
          this.highlightCard(idx);
          this.audio.playSfx('click', 0.5);
        } else if ((ev.key === 'Enter' || ev.key === ' ') && this.selectedCardIndex !== null) {
          ev.preventDefault();
          this.controller.selectClause(this.selectedCardIndex);
        }
      }
    });

    this.controller.on('stateChanged', state => this.render(state));
    this.controller.on('toast', msg => this.showToast(msg));
  }

  private syncMuteButton(): void {
    const muted = this.audio.isMuted();
    this.btnMute.textContent = muted ? '🔇' : '🔊';
    this.btnMute.setAttribute('aria-label', muted ? 'Unmute Audio' : 'Mute Audio');
  }

  public render(state: GameState): void {
    const isTitle = state.screen === 'title';
    const isPlaying = state.screen === 'playing';
    const isCrisis = state.screen === 'crisis';
    const isGameOver = state.screen === 'gameover';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudTop.classList.toggle('hidden', isTitle);
    this.articleBanner.classList.toggle('hidden', !isPlaying);
    this.clauseTray.classList.toggle('hidden', !isPlaying);
    this.crisisOverlay.classList.toggle('hidden', !isCrisis);
    this.epilogueOverlay.classList.toggle('hidden', !isGameOver);

    this.renderMeters(state);
    this.clearDeltaPreviews();

    if (isPlaying) {
      this.renderRound(state);
    } else if (isCrisis) {
      this.renderCrisis(state);
    } else if (isGameOver) {
      this.renderEpilogue(state);
    }
  }

  private renderMeters(state: GameState): void {
    const keys: MeterKey[] = ['barons', 'merchants', 'church', 'authority', 'defense'];
    for (const key of keys) {
      const val = state.meters[key];
      const valEl = document.getElementById(`val-${key}`);
      const fillEl = document.getElementById(`fill-${key}`);
      const itemEl = document.querySelector(`.meter-item[data-meter="${key}"]`);
      if (valEl) valEl.textContent = String(val);
      if (fillEl) fillEl.style.width = `${val}%`;
      if (itemEl) {
        const isWarning = key === 'authority' ? val >= 80 : val <= 20;
        itemEl.classList.toggle('warning', isWarning);
      }
    }

    const displayRound = Math.min(state.roundIndex + 1, state.totalRounds);
    this.hudRound.textContent = `${displayRound} / ${state.totalRounds}`;
    this.hudClout.textContent = String(state.clout);
  }

  private renderRound(state: GameState): void {
    const round = this.controller.getCurrentRound();
    if (!round) return;

    this.selectedCardIndex = null;
    this.articleTitle.textContent = round.title;
    this.articlePrompt.textContent = round.prompt;
    this.clauseTray.innerHTML = '';

    round.options.forEach((opt, idx) => {
      const card = this.createClauseCard(opt, idx);
      this.clauseTray.appendChild(card);
    });
  }

  private createClauseCard(opt: ClauseOption, idx: number): HTMLElement {
    const card = document.createElement('div');
    card.className = 'clause-card';
    card.dataset.index = String(idx);

    const effectsHtml = (Object.keys(opt.effects) as MeterKey[])
      .map(k => {
        const d = opt.effects[k] ?? 0;
        if (d === 0) return '';
        const good = k === 'authority' ? d < 0 : d > 0;
        const sign = d > 0 ? `+${d}` : String(d);
        return `<span class="effect-chip ${good ? 'pos' : 'neg'}">${METER_LABELS[k]} ${sign}</span>`;
      })
      .join('');

    const cloutHtml = opt.cloutGain > 0
      ? `<span class="clout-pill">+${opt.cloutGain} Clout</span>`
      : '';

    card.innerHTML = `
      <div>
        <div class="clause-top">
          <span class="clause-stance stance-${opt.stance}">${opt.stanceLabel}</span>
          ${cloutHtml}
        </div>
        <h3 class="clause-name">${opt.title}</h3>
        <p class="clause-desc">${opt.description}</p>
      </div>
      <div style="display:flex; flex-direction:column; gap:7px;">
        <div class="effects-row">${effectsHtml}</div>
        <button class="seal-btn" type="button">
          <img src="assets/sprites/wax_seal.png" alt="" />
          <span>Seal Clause</span>
        </button>
      </div>
    `;

    card.addEventListener('mouseenter', () => {
      this.previewDeltas(opt.effects);
    });
    card.addEventListener('mouseleave', () => {
      if (this.selectedCardIndex === null) {
        this.clearDeltaPreviews();
      } else {
        const round = this.controller.getCurrentRound();
        if (round) this.previewDeltas(round.options[this.selectedCardIndex].effects);
      }
    });

    card.addEventListener('click', (ev: MouseEvent) => {
      const target = ev.target as HTMLElement;
      if (target.closest('.seal-btn')) {
        this.audio.unlockAndStartBgm();
        this.controller.selectClause(idx);
        return;
      }
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('quill', 0.45);
      this.highlightCard(idx);
    });

    return card;
  }

  private highlightCard(idx: number): void {
    const round = this.controller.getCurrentRound();
    if (!round || !round.options[idx]) return;
    this.selectedCardIndex = idx;

    const cards = this.clauseTray.querySelectorAll('.clause-card');
    cards.forEach((el, i) => {
      el.classList.toggle('selected', i === idx);
    });
    this.previewDeltas(round.options[idx].effects);
  }

  private previewDeltas(effects: MeterDelta): void {
    const keys: MeterKey[] = ['barons', 'merchants', 'church', 'authority', 'defense'];
    for (const k of keys) {
      const el = document.getElementById(`delta-${k}`);
      if (!el) continue;
      const d = effects[k] ?? 0;
      if (d === 0) {
        el.textContent = '';
        el.className = 'meter-delta';
      } else {
        const good = k === 'authority' ? d < 0 : d > 0;
        el.textContent = d > 0 ? `+${d}` : String(d);
        el.className = `meter-delta visible ${good ? 'good' : 'bad'}`;
      }
    }
  }

  private clearDeltaPreviews(): void {
    const keys: MeterKey[] = ['barons', 'merchants', 'church', 'authority', 'defense'];
    for (const k of keys) {
      const el = document.getElementById(`delta-${k}`);
      if (el) {
        el.textContent = '';
        el.className = 'meter-delta';
      }
    }
  }

  private renderCrisis(state: GameState): void {
    const crisis = state.activeCrisis;
    if (!crisis) return;

    this.crisisKicker.textContent = crisis.kicker;
    this.crisisTitle.textContent = crisis.title;
    this.crisisDesc.textContent = crisis.description;
    this.crisisClout.textContent = String(state.clout);
    this.crisisChoices.innerHTML = '';

    crisis.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'crisis-btn';
      const affordable = state.clout >= choice.cloutCost;
      btn.disabled = !affordable;

      const effectsHtml = (Object.keys(choice.effects) as MeterKey[])
        .map(k => {
          const d = choice.effects[k] ?? 0;
          if (d === 0) return '';
          const good = k === 'authority' ? d < 0 : d > 0;
          const sign = d > 0 ? `+${d}` : String(d);
          return `<span class="effect-chip ${good ? 'pos' : 'neg'}">${METER_LABELS[k]} ${sign}</span>`;
        })
        .join('');

      const costBadge = choice.cloutCost > 0
        ? `<span class="clout-pill">Cost: ${choice.cloutCost} Clout</span>`
        : `<span class="clause-stance stance-crown">No Clout Cost</span>`;

      btn.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:5px;">
            <span class="crisis-btn-title">${choice.title}</span>
          </div>
          <div style="margin-bottom:6px;">${costBadge}</div>
          <div class="crisis-btn-desc">${choice.description}</div>
        </div>
        <div class="effects-row" style="margin-top:6px;">${effectsHtml}</div>
      `;

      btn.addEventListener('mouseenter', () => {
        if (affordable) this.previewDeltas(choice.effects);
      });
      btn.addEventListener('mouseleave', () => this.clearDeltaPreviews());
      btn.addEventListener('click', () => {
        if (!affordable) return;
        this.audio.unlockAndStartBgm();
        this.controller.resolveCrisis(idx);
      });

      this.crisisChoices.appendChild(btn);
    });
  }

  private renderEpilogue(state: GameState): void {
    const report = buildEpilogueReport(state);
    this.epilogueKicker.textContent = report.kicker;
    this.epilogueTitle.textContent = report.title;
    this.epilogueSubtitle.textContent = report.subtitle;
    this.epilogueHistory.textContent = report.historyNote;
    this.epilogueScore.textContent = `Charter Score: ${state.score}  •  Best: ${state.bestScore}`;

    this.epilogueGrid.innerHTML = report.entries
      .map(
        entry => `
        <div class="epilogue-card">
          <div class="epilogue-card-head">
            <img src="${entry.icon}" alt="${entry.faction}" />
            <h3>${entry.faction}</h3>
          </div>
          <p>${entry.text}</p>
        </div>
      `
      )
      .join('');
  }

  private showToast(message: string): void {
    this.toastBanner.textContent = message;
    this.toastBanner.classList.add('show');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('show');
      this.toastTimer = null;
    }, 2400);
  }
}
