import { TWELVE_TABLES_GUIDE } from '../data/crises';
import type { ForumAudio } from '../systems/audio';
import type { ForumSimulation } from '../systems/simulation';
import type { MeterKey, PolicyOption, SimulationState } from '../types';

const METER_META: Array<{
  key: MeterKey;
  label: string;
  color: string;
  tip: string;
}> = [
  {
    key: 'senate',
    label: 'Senate',
    color: '#7b2869',
    tip: 'Patrician Senate Influence. Controls Treasury funding & ratifies bills. At 0, the Senate impeaches you.',
  },
  {
    key: 'plebs',
    label: 'Plebeians',
    color: '#c25128',
    tip: 'Plebeian Citizen Trust. Low trust triggers Tribune Vetoes and Assembly rejections.',
  },
  {
    key: 'consuls',
    label: 'Consuls',
    color: '#346894',
    tip: 'Dual Consular Unity. Keeps legions and executive commands working in harmony.',
  },
  {
    key: 'treasury',
    label: 'Treasury',
    color: '#b88628',
    tip: 'Roman Treasury (Denarii). Funds grain doles, armies, and public infrastructure projects.',
  },
  {
    key: 'stability',
    label: 'Stability',
    color: '#2f6b3e',
    tip: 'Republic Stability. Bypassing checks via Emergency Decrees permanently lowers the max cap toward Autocracy.',
  },
];

function formatEffects(effects: Partial<Record<MeterKey, number>>): string {
  const labels: Record<MeterKey, string> = {
    senate: 'Senate',
    plebs: 'Plebs',
    consuls: 'Consuls',
    treasury: 'Treasury',
    stability: 'Stability',
  };
  return (Object.keys(effects) as MeterKey[])
    .filter((k) => effects[k] && effects[k] !== 0)
    .map((k) => {
      const val = effects[k]!;
      const cls = val > 0 ? 'pos' : 'neg';
      const sign = val > 0 ? '+' : '';
      return `<span class="chip ${cls}">${labels[k]} ${sign}${val}</span>`;
    })
    .join('');
}

function leanLabel(lean: PolicyOption['lean']): string {
  switch (lean) {
    case 'patrician':
      return 'Patrician';
    case 'plebeian':
      return 'Plebeian';
    case 'compromise':
      return 'Compromise';
    case 'infrastructure':
      return 'Public Works';
  }
}

export class ForumUI {
  private readonly root: HTMLElement;
  private readonly sim: ForumSimulation;
  private readonly audio: ForumAudio;

  constructor(root: HTMLElement, sim: ForumSimulation, audio: ForumAudio) {
    this.root = root;
    this.sim = sim;
    this.audio = audio;

    this.sim.on('state-change', (state) => this.render(state));
    this.bindKeyboard();
    this.render(this.sim.state);
  }

  private bindKeyboard(): void {
    window.addEventListener('keydown', (e) => {
      const s = this.sim.state;
      if (e.key === 'm' || e.key === 'M') {
        const muted = this.audio.toggleMute();
        this.sim.setMutedFlag(muted);
        return;
      }
      if (s.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.audio.unlockAndStartBgm();
        this.sim.startNewGame();
        return;
      }
      if (s.screen === 'playing') {
        if (e.key === 't' || e.key === 'T') {
          this.sim.toggleTwelveTables();
          return;
        }
        if (s.twelveTablesOpen && e.key === 'Escape') {
          this.sim.toggleTwelveTables(false);
          return;
        }
        if (s.phase === 'drafting') {
          const idx = Number(e.key) - 1;
          if (idx >= 0 && idx <= 3) {
            this.sim.selectPolicy(idx);
          }
        } else if (s.phase === 'resolved' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          this.sim.nextTurn();
        }
      }
    });
  }

  render(s: SimulationState): void {
    if (s.screen === 'title') {
      this.root.innerHTML = this.renderTitleOverlay();
      this.wireTitleEvents();
      return;
    }

    const hudHtml = this.renderTopHud(s);
    const deckHtml = s.screen === 'playing' ? this.renderBottomDeck(s) : '';
    const tablesModal = s.twelveTablesOpen ? this.renderTwelveTablesModal() : '';
    const endingModal = s.screen === 'gameover' && s.ending ? this.renderEndingModal(s) : '';

    this.root.innerHTML = `${hudHtml}${deckHtml}${tablesModal}${endingModal}`;
    this.wireGameplayEvents(s);
  }

  private renderTitleOverlay(): string {
    return `
      <div class="overlay-backdrop" id="title-overlay">
        <div class="overlay-card">
          <div class="roman-eyebrow">SPQR • Roman Republic Strategy</div>
          <h1 class="title-heading">Scales of the Forum</h1>
          <p class="title-subtitle">
            Stand upon the Rostra as a Roman civic magistrate. Draft laws through eight crises while balancing Patrician Senators, Plebeian Tribunes, and Dual Consuls.
          </p>
          <div class="how-to-grid">
            <div class="how-to-item">
              <strong>1. Draft Laws</strong>
              Resolve land reform, grain shortages, and war levies via compromise or public works.
            </div>
            <div class="how-to-item">
              <strong>2. Pass Checks</strong>
              Survive Tribune Vetoes, Senate Treasury approval, and Public Assembly votes.
            </div>
            <div class="how-to-item">
              <strong>3. Guard the Republic</strong>
              Emergency Decrees force laws through—but permanently erode Stability toward Dictatorship.
            </div>
          </div>
          <button class="btn btn-primary start-btn" id="btn-start-game" type="button">
            Enter the Forum
          </button>
        </div>
      </div>
    `;
  }

  private renderTopHud(s: SimulationState): string {
    const metersHtml = METER_META.map((meta) => {
      const val = s.meters[meta.key];
      const critical = val <= 25 ? 'critical' : '';
      const lostCap = meta.key === 'stability' ? 100 - s.meters.maxStability : 0;
      const capHtml =
        lostCap > 0
          ? `<div class="meter-cap-lost" style="width:${lostCap}%" title="Permanent Autocracy Drift"></div>`
          : '';
      const valLabel =
        meta.key === 'stability' && lostCap > 0
          ? `${val}/${s.meters.maxStability}`
          : `${val}`;

      return `
        <div class="meter-pill ${critical}" tabindex="0">
          <div class="meter-header">
            <span class="meter-label">${meta.label}</span>
            <span class="meter-val">${valLabel}</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill" style="width:${val}%;background:${meta.color};"></div>
            ${capHtml}
          </div>
          <div class="meter-tooltip">${meta.tip}</div>
        </div>
      `;
    }).join('');

    const autocratCls = s.autocracyLevel >= 2 ? 'autocrat' : '';
    const muteLabel = s.muted ? 'Sound: Off' : 'Sound: On';

    return `
      <header class="hud-top">
        <div class="hud-identity">
          <span class="rank-badge ${autocratCls}">${s.rank}</span>
          <span class="term-counter">Crisis ${s.turn} / ${s.maxTurns}</span>
        </div>
        <div class="hud-meters">${metersHtml}</div>
        <div class="hud-actions">
          <button class="icon-btn" id="btn-tables" type="button">XII Tables</button>
          <button class="icon-btn" id="btn-mute" type="button">${muteLabel}</button>
        </div>
      </header>
    `;
  }

  private renderBottomDeck(s: SimulationState): string {
    if (s.phase === 'trial' && s.currentTrial) {
      const t = s.currentTrial;
      const choicesHtml = t.choices
        .map(
          (c, i) => `
          <button class="policy-card" data-trial-idx="${i}" type="button">
            <div>
              <div class="policy-card-top">
                <span class="policy-tag ${c.isDecree ? 'patrician' : 'compromise'}">${c.tag}</span>
              </div>
              <div class="policy-name">${c.label}</div>
              <div class="policy-summary">${c.summary}</div>
            </div>
            <div class="effect-chips">
              ${formatEffects(c.effects)}
              ${c.isDecree ? '<span class="chip neg">Max Stability -22</span>' : ''}
            </div>
          </button>
        `
        )
        .join('');

      return `
        <section class="deck-wrapper">
          <div class="deck-header">
            <div>
              <div class="crisis-kicker">Emergency Trial • ${t.accuser}</div>
              <h2 class="crisis-title">${t.title}</h2>
            </div>
          </div>
          <p class="crisis-desc">${t.charge}</p>
          <div class="policy-grid">${choicesHtml}</div>
        </section>
      `;
    }

    const crisis = s.currentCrisis;
    if (!crisis) return '';

    if (s.phase === 'drafting') {
      const cards = crisis.options
        .map(
          (opt, idx) => `
          <button class="policy-card" data-policy-idx="${idx}" type="button">
            <div>
              <div class="policy-card-top">
                <span class="policy-tag ${opt.lean}">${leanLabel(opt.lean)}</span>
                <span class="chip neu">#${idx + 1}</span>
              </div>
              <div class="policy-name">${opt.label}</div>
              <div class="policy-summary">${opt.summary}</div>
            </div>
            <div class="effect-chips">${formatEffects(opt.effects)}</div>
          </button>
        `
        )
        .join('');

      return `
        <section class="deck-wrapper">
          <div class="deck-header">
            <div>
              <div class="crisis-kicker">${crisis.category}</div>
              <h2 class="crisis-title">${crisis.title}</h2>
            </div>
            <span class="chip neu">Score: ${s.score}</span>
          </div>
          <p class="crisis-desc">${crisis.description}</p>
          <div class="policy-grid">${cards}</div>
        </section>
      `;
    }

    // Checking / Blocked / Resolved pipeline view
    const checksHtml = s.checks
      .map(
        (c) => `
        <div class="check-node ${c.status}">
          <span>${c.title}</span>
          <span class="check-status-badge">${c.status}</span>
        </div>
      `
      )
      .join('');

    let actionsHtml = '';
    if (s.phase === 'blocked' && s.selectedPolicy) {
      actionsHtml = `
        <button class="btn btn-compromise" id="btn-compromise" type="button" title="${s.selectedPolicy.compromiseNote}">
          Amend & Compromise
        </button>
        <button class="btn btn-decree" id="btn-bypass" type="button">
          Bypass Check (Decree -24 Max Stability)
        </button>
        <button class="btn btn-secondary" id="btn-withdraw" type="button">
          Withdraw Bill
        </button>
      `;
    } else if (s.phase === 'resolved') {
      actionsHtml = `
        <button class="btn btn-primary" id="btn-next-turn" type="button">
          ${s.turn >= s.maxTurns ? 'Conclude Term' : 'Next Crisis'}
        </button>
      `;
    }

    const compromiseHint =
      s.phase === 'blocked' && s.selectedPolicy
        ? `<br><small style="color:var(--ink-muted)">Compromise term: ${s.selectedPolicy.compromiseNote}</small>`
        : '';

    return `
      <section class="deck-wrapper">
        <div class="deck-header">
          <div>
            <div class="crisis-kicker">Constitutional Review • ${crisis.title}</div>
            <h2 class="crisis-title">${s.selectedPolicy?.label ?? ''}</h2>
          </div>
          <span class="chip neu">Score: ${s.score}</span>
        </div>
        <div class="checks-strip">${checksHtml}</div>
        <div class="resolution-box">
          <div class="resolution-text">${s.lastOutcomeText}${compromiseHint}</div>
          <div class="resolution-actions">${actionsHtml}</div>
        </div>
      </section>
    `;
  }

  private renderTwelveTablesModal(): string {
    const entries = TWELVE_TABLES_GUIDE.map(
      (a) => `
      <div class="table-entry">
        <h4>${a.roman} — ${a.title}</h4>
        <p>${a.body}</p>
      </div>
    `
    ).join('');

    return `
      <div class="overlay-backdrop" id="tables-modal">
        <div class="overlay-card wide">
          <div class="roman-eyebrow">Constitutional Reference</div>
          <h2 class="crisis-title">The Twelve Tables &amp; Checks of the Republic</h2>
          <div class="tables-list">${entries}</div>
          <div style="text-align:right">
            <button class="btn btn-primary" id="btn-close-tables" type="button">Return to Forum</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderEndingModal(s: SimulationState): string {
    const e = s.ending!;
    return `
      <div class="overlay-backdrop" id="ending-overlay">
        <div class="overlay-card">
          <div class="roman-eyebrow">${e.subtitle}</div>
          <h2 class="title-heading">${e.title}</h2>
          <p class="title-subtitle">${e.verdict}</p>
          <div class="ending-stats">
            <div class="stat-box"><span>Final Title</span><strong>${s.rank.split(' ')[0]}</strong></div>
            <div class="stat-box"><span>Stability</span><strong>${s.meters.stability}/${s.meters.maxStability}</strong></div>
            <div class="stat-box"><span>Laws Passed</span><strong>${s.lawsPassed}</strong></div>
            <div class="stat-box"><span>Decrees Used</span><strong>${s.decreesBypassed}</strong></div>
            <div class="stat-box"><span>Score</span><strong>${s.score}</strong></div>
          </div>
          <button class="btn btn-primary start-btn" id="btn-restart-game" type="button">
            Begin New Term
          </button>
        </div>
      </div>
    `;
  }

  private wireTitleEvents(): void {
    const startBtn = this.root.querySelector<HTMLButtonElement>('#btn-start-game');
    startBtn?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.startNewGame();
    });
  }

  private wireGameplayEvents(s: SimulationState): void {
    this.root.querySelector('#btn-tables')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.toggleTwelveTables();
    });

    this.root.querySelector('#btn-close-tables')?.addEventListener('click', () => {
      this.sim.toggleTwelveTables(false);
    });

    this.root.querySelector('#btn-mute')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.sim.setMutedFlag(muted);
    });

    if (s.phase === 'drafting') {
      this.root.querySelectorAll<HTMLButtonElement>('[data-policy-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.audio.unlockAndStartBgm();
          const idx = Number(btn.dataset.policyIdx);
          this.sim.selectPolicy(idx);
        });
      });
    } else if (s.phase === 'blocked') {
      this.root.querySelector('#btn-compromise')?.addEventListener('click', () => {
        this.sim.resolveBlocked('compromise');
      });
      this.root.querySelector('#btn-bypass')?.addEventListener('click', () => {
        this.sim.resolveBlocked('bypass');
      });
      this.root.querySelector('#btn-withdraw')?.addEventListener('click', () => {
        this.sim.resolveBlocked('withdraw');
      });
    } else if (s.phase === 'resolved') {
      this.root.querySelector('#btn-next-turn')?.addEventListener('click', () => {
        this.sim.nextTurn();
      });
    } else if (s.phase === 'trial') {
      this.root.querySelectorAll<HTMLButtonElement>('[data-trial-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.trialIdx);
          this.sim.resolveTrial(idx);
        });
      });
    }

    this.root.querySelector('#btn-restart-game')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.startNewGame();
    });
  }
}
