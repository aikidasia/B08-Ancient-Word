import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { SoundController } from './audio';
import {
  FISCAL_HINTS,
  formatDate,
  MONETARY_HINTS,
  NATION_ORDER,
  TARIFF_HINTS,
} from './data';
import { MapRenderer } from './mapRenderer';
import {
  applyPolicyChange,
  buildPolicyLesson,
  createInitialState,
  resolveCrisis,
  stepMonth,
} from './simulation';
import type {
  FiscalPolicy,
  MonetaryPolicy,
  NationId,
  SimulationState,
  TariffPolicy,
} from './types';

const SECONDS_PER_MONTH_1X = 2.0;

class InterwarShockwaveApp {
  private state: SimulationState;
  private renderer: MapRenderer;
  private sound: SoundController;
  private rafId = 0;
  private lastFrameMs = 0;
  private animTimeSec = 0;
  private monthAccumSec = 0;
  private tickerOffsetPx = 0;
  private tickerKey = '';
  private bestScore = 0;
  private toastTimeout: number | null = null;
  private lastAlertId = 0;

  // Cached DOM references
  private elDate = document.getElementById('hud-date')!;
  private elTrade = document.getElementById('hud-trade')!;
  private elUnemp = document.getElementById('hud-unemp')!;
  private elStability = document.getElementById('hud-stability')!;
  private elInfluence = document.getElementById('hud-influence')!;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed1 = document.getElementById('btn-speed-1') as HTMLButtonElement;
  private btnSpeed2 = document.getElementById('btn-speed-2') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnReset = document.getElementById('btn-reset') as HTMLButtonElement;

  private elNationTabs = document.getElementById('nation-tabs')!;
  private elDossierName = document.getElementById('dossier-name')!;
  private elDossierRole = document.getElementById('dossier-role')!;
  private elDossierBadge = document.getElementById('dossier-badge')!;
  private elDossierBrief = document.getElementById('dossier-brief')!;
  private elBaroUnempVal = document.getElementById('baro-unemp-val')!;
  private elBaroUnempFill = document.getElementById('baro-unemp-fill')!;
  private elBaroStabVal = document.getElementById('baro-stab-val')!;
  private elBaroStabFill = document.getElementById('baro-stab-fill')!;
  private elBaroTradeVal = document.getElementById('baro-trade-val')!;
  private elBaroTradeFill = document.getElementById('baro-trade-fill')!;
  private elHintTariff = document.getElementById('hint-tariff')!;
  private elHintMonetary = document.getElementById('hint-monetary')!;
  private elHintFiscal = document.getElementById('hint-fiscal')!;

  private elTickerTrack = document.getElementById('ticker-track')!;
  private elAlertToast = document.getElementById('alert-toast')!;

  private elTitleOverlay = document.getElementById('title-overlay')!;
  private elBestScoreBadge = document.getElementById('best-score-badge')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;

  private elDispatchOverlay = document.getElementById('dispatch-overlay')!;
  private elDispatchDate = document.getElementById('dispatch-date')!;
  private elDispatchTitle = document.getElementById('dispatch-title')!;
  private elDispatchBody = document.getElementById('dispatch-body')!;
  private elDispatchChoices = document.getElementById('dispatch-choices')!;

  private elReportOverlay = document.getElementById('report-overlay')!;
  private elReportKicker = document.getElementById('report-kicker')!;
  private elReportGrade = document.getElementById('report-grade')!;
  private elReportVerdict = document.getElementById('report-verdict')!;
  private elReportSummary = document.getElementById('report-summary')!;
  private elRepTrade = document.getElementById('rep-trade')!;
  private elRepUnemp = document.getElementById('rep-unemp')!;
  private elRepGovs = document.getElementById('rep-govs')!;
  private elRepScore = document.getElementById('rep-score')!;
  private elReportLesson = document.getElementById('report-lesson')!;
  private btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

  constructor() {
    this.state = createInitialState();
    this.sound = new SoundController();
    const canvas = document.getElementById('map-canvas') as HTMLCanvasElement;
    this.renderer = new MapRenderer(canvas, (id) => this.selectNation(id));

    this.buildNationTabs();
    this.bindUI();
    this.exposeWindowHandle();
    this.syncUI();

    void this.initAsync();
    this.lastFrameMs = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private async initAsync(): Promise<void> {
    await Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      this.sound.preload(),
      loadState<number>('high_score', 0).then((v) => {
        if (Number.isFinite(v) && v > 0) {
          this.bestScore = v;
          this.elBestScoreBadge.textContent = `BEST ANALYST SCORE: ${this.bestScore}`;
          this.elBestScoreBadge.classList.remove('hidden');
        }
      }),
    ]);
    this.updateMuteIcon();
  }

  private buildNationTabs(): void {
    this.elNationTabs.innerHTML = '';
    for (const id of NATION_ORDER) {
      const btn = document.createElement('button');
      btn.className = 'nation-tab';
      btn.dataset.nation = id;
      btn.textContent = id;
      btn.setAttribute('role', 'tab');
      btn.addEventListener('click', () => this.selectNation(id));
      this.elNationTabs.appendChild(btn);
    }
  }

  private bindUI(): void {
    this.btnStart.addEventListener('click', () => this.startGame());
    this.btnPlayAgain.addEventListener('click', () => this.resetGame(true));
    this.btnReset.addEventListener('click', () => this.resetGame(true));

    this.btnPause.addEventListener('click', () => this.togglePause());
    this.btnSpeed1.addEventListener('click', () => this.setSpeed(1));
    this.btnSpeed2.addEventListener('click', () => this.setSpeed(2));
    this.btnMute.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.toggleMute();
      this.updateMuteIcon();
    });

    // Policy lever switches
    this.bindLeverGroup('switches-tariff', 'tariff');
    this.bindLeverGroup('switches-monetary', 'monetary');
    this.bindLeverGroup('switches-fiscal', 'fiscal');

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.state.screen === 'title' && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        this.startGame();
        return;
      }
      if (this.state.screen !== 'playing') return;
      if (this.state.activeCrisis) return;

      if (e.code === 'Space') {
        e.preventDefault();
        this.togglePause();
      } else if (e.key === '1') {
        this.setSpeed(1);
      } else if (e.key === '2') {
        this.setSpeed(2);
      } else if (e.key === 'm' || e.key === 'M') {
        this.sound.toggleMute();
        this.updateMuteIcon();
      } else if (e.code === 'ArrowRight' || e.code === 'Tab') {
        e.preventDefault();
        const idx = (NATION_ORDER.indexOf(this.state.selectedNation) + 1) % NATION_ORDER.length;
        this.selectNation(NATION_ORDER[idx]);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        const idx = (NATION_ORDER.indexOf(this.state.selectedNation) - 1 + NATION_ORDER.length) % NATION_ORDER.length;
        this.selectNation(NATION_ORDER[idx]);
      }
    });
  }

  private bindLeverGroup(containerId: string, lever: 'tariff' | 'monetary' | 'fiscal'): void {
    const container = document.getElementById(containerId);
    if (!container) return;
    const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>('.lever-btn'));
    for (const btn of buttons) {
      btn.addEventListener('click', () => {
        const val = btn.dataset.val as TariffPolicy | MonetaryPolicy | FiscalPolicy;
        this.setPolicy(this.state.selectedNation, lever, val);
      });
    }
  }

  public startGame(): void {
    this.sound.unlockAndStartBgm();
    this.sound.play('lever');
    this.state.screen = 'playing';
    this.state.paused = false;
    this.elTitleOverlay.classList.add('hidden');
    this.elReportOverlay.classList.add('hidden');
    this.syncUI();
    requestAnimationFrame(() => this.renderer.resize());
  }

  public resetGame(startImmediately = true): void {
    this.sound.unlockAndStartBgm();
    this.sound.play('lever');
    this.state = createInitialState();
    this.monthAccumSec = 0;
    this.lastAlertId = 0;
    if (startImmediately) {
      this.state.screen = 'playing';
      this.elTitleOverlay.classList.add('hidden');
    } else {
      this.elTitleOverlay.classList.remove('hidden');
    }
    this.elDispatchOverlay.classList.add('hidden');
    this.elReportOverlay.classList.add('hidden');
    this.syncUI();
    requestAnimationFrame(() => this.renderer.resize());
  }

  public togglePause(): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;
    this.state.paused = !this.state.paused;
    this.sound.play('select', 0.8);
    this.syncUI();
  }

  public setSpeed(speed: 1 | 2): void {
    this.state.speed = speed;
    if (this.state.paused && !this.state.activeCrisis) {
      this.state.paused = false;
    }
    this.sound.play('select', 0.8);
    this.syncUI();
  }

  public selectNation(id: NationId): void {
    if (!this.state.nations[id]) return;
    this.state.selectedNation = id;
    if (this.state.screen === 'playing') {
      this.sound.play('select', 0.85);
    }
    this.syncUI();
  }

  public setPolicy(
    nationId: NationId,
    lever: 'tariff' | 'monetary' | 'fiscal',
    value: TariffPolicy | MonetaryPolicy | FiscalPolicy
  ): boolean {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return false;
    const res = applyPolicyChange(this.state, nationId, lever, value);
    if (res.ok) {
      this.sound.play('lever');
    } else {
      this.sound.play('alarm', 0.45);
    }
    this.syncUI();
    return res.ok;
  }

  public chooseCrisisOption(index: number): boolean {
    const ok = resolveCrisis(this.state, index);
    if (ok) {
      this.sound.play('lever');
      this.elDispatchOverlay.classList.add('hidden');
      this.syncUI();
    }
    return ok;
  }

  public stepSimSeconds(seconds: number): void {
    const clamped = Math.max(0, Math.min(seconds, 120));
    this.animTimeSec += clamped;
    if (this.state.screen !== 'playing' || this.state.paused || this.state.activeCrisis) {
      return;
    }
    const rate = this.state.speed === 2 ? SECONDS_PER_MONTH_1X * 0.5 : SECONDS_PER_MONTH_1X;
    this.monthAccumSec += clamped;

    let changed = false;
    while (this.monthAccumSec >= rate) {
      this.monthAccumSec -= rate;
      const result = stepMonth(this.state);
      changed = true;

      if (result.collapseTriggered) {
        this.sound.play('alarm', 1.0);
      } else if (result.crisisTriggered) {
        this.sound.play('telegram', 1.0);
        break;
      } else if (result.ended) {
        this.onGameEnded();
        break;
      } else {
        this.sound.play('ticker', 0.35);
      }
    }

    if (changed) {
      this.syncUI();
    }
  }

  private onGameEnded(): void {
    this.sound.play(this.state.grade === 'F' ? 'alarm' : 'victory', 0.9);
    if (this.state.score > this.bestScore) {
      this.bestScore = this.state.score;
      void saveState('high_score', this.bestScore);
      this.elBestScoreBadge.textContent = `BEST ANALYST SCORE: ${this.bestScore}`;
      this.elBestScoreBadge.classList.remove('hidden');
    }
    this.renderReportCard();
  }

  private renderReportCard(): void {
    const s = this.state;
    const intact = NATION_ORDER.filter((id) => !s.nations[id].collapsed).length;
    this.elReportKicker.textContent = s.collapseReason
      ? `EMERGENCY HALT · ${formatDate(s.year, s.month)}`
      : 'LEAGUE OF NATIONS · DEC 1936 FINAL REPORT CARD';
    this.elReportGrade.textContent = s.grade;
    this.elReportVerdict.textContent = s.verdict;
    this.elReportSummary.textContent =
      s.collapseReason ??
      `You guided the international desk from Black Tuesday through December 1936 with World Trade at ${s.globalTrade} and ${intact} of 5 governments intact.`;

    this.elRepTrade.textContent = String(s.globalTrade);
    this.elRepUnemp.textContent = `${s.avgUnemployment.toFixed(1)}%`;
    this.elRepGovs.textContent = `${intact} / ${NATION_ORDER.length}`;
    this.elRepScore.textContent = String(s.score);
    this.elReportLesson.textContent = buildPolicyLesson(s);
    this.elReportOverlay.classList.remove('hidden');
  }

  private renderDispatchModal(): void {
    const crisis = this.state.activeCrisis;
    if (!crisis) {
      this.elDispatchOverlay.classList.add('hidden');
      return;
    }
    this.elDispatchDate.textContent = crisis.dateLabel;
    this.elDispatchTitle.textContent = crisis.title;
    this.elDispatchBody.textContent = crisis.body;
    this.elDispatchChoices.innerHTML = '';

    crisis.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.className = 'dispatch-choice-btn';
      btn.innerHTML = `<span class="choice-label">${choice.label}</span><span class="choice-meta">${choice.effectSummary}</span>`;
      btn.addEventListener('click', () => this.chooseCrisisOption(idx));
      this.elDispatchChoices.appendChild(btn);
    });
    this.elDispatchOverlay.classList.remove('hidden');
  }

  private syncUI(): void {
    const s = this.state;
    document.getElementById('app')?.classList.toggle('on-title', s.screen === 'title');

    // Top HUD
    this.elDate.textContent = formatDate(s.year, s.month);
    this.elTrade.textContent = String(s.globalTrade);
    this.elTrade.className = `mono-readout metric-val ${
      s.globalTrade >= 75 ? 'val-good' : s.globalTrade >= 50 ? 'val-warn' : 'val-crit'
    }`;

    this.elUnemp.textContent = `${s.avgUnemployment.toFixed(1)}%`;
    this.elUnemp.className = `mono-readout metric-val ${
      s.avgUnemployment <= 12 ? 'val-good' : s.avgUnemployment <= 20 ? 'val-warn' : 'val-crit'
    }`;

    this.elStability.textContent = String(s.globalStability);
    this.elStability.className = `mono-readout metric-val ${
      s.globalStability >= 60 ? 'val-good' : s.globalStability >= 38 ? 'val-warn' : 'val-crit'
    }`;

    this.elInfluence.textContent = String(Math.floor(s.influence));

    this.btnPause.textContent = s.paused ? '▶' : '❚❚';
    this.btnPause.classList.toggle('active', s.paused);
    this.btnSpeed1.classList.toggle('active', !s.paused && s.speed === 1);
    this.btnSpeed2.classList.toggle('active', !s.paused && s.speed === 2);

    // Nation Tabs
    const tabs = Array.from(this.elNationTabs.querySelectorAll<HTMLButtonElement>('.nation-tab'));
    for (const tab of tabs) {
      const id = tab.dataset.nation as NationId;
      const n = s.nations[id];
      tab.classList.toggle('active', id === s.selectedNation);
      tab.classList.toggle('tab-crit', n.collapsed || n.stability < 30);
    }

    // Selected Nation Dossier
    const n = s.nations[s.selectedNation];
    this.elDossierName.textContent = n.name;
    this.elDossierRole.textContent = n.role;
    this.elDossierBrief.textContent = n.collapsed
      ? `Emergency autarky in effect (${n.collapseLockMonths} months remaining). Policy levers locked until coalition restores order.`
      : n.brief;

    if (n.collapsed) {
      this.elDossierBadge.textContent = 'COLLAPSED';
      this.elDossierBadge.className = 'status-badge collapsed';
    } else if (n.stability < 30 || n.unemployment > 24) {
      this.elDossierBadge.textContent = 'CRISIS';
      this.elDossierBadge.className = 'status-badge crit';
    } else if (n.stability < 55 || n.unemployment > 14) {
      this.elDossierBadge.textContent = 'STRAINED';
      this.elDossierBadge.className = 'status-badge warn';
    } else {
      this.elDossierBadge.textContent = 'STABLE';
      this.elDossierBadge.className = 'status-badge';
    }

    // Barometers
    this.elBaroUnempVal.textContent = `${n.unemployment.toFixed(1)}%`;
    this.elBaroUnempFill.style.width = `${Math.min(100, (n.unemployment / 40) * 100)}%`;
    this.elBaroUnempFill.className = `baro-fill ${
      n.unemployment > 22 ? 'fill-crit' : n.unemployment > 13 ? 'fill-warn' : 'fill-good'
    }`;

    this.elBaroStabVal.textContent = `${Math.round(n.stability)}`;
    this.elBaroStabFill.style.width = `${Math.min(100, n.stability)}%`;
    this.elBaroStabFill.className = `baro-fill ${
      n.stability < 30 ? 'fill-crit' : n.stability < 55 ? 'fill-warn' : 'fill-good'
    }`;

    this.elBaroTradeVal.textContent = `${Math.round(n.tradeOutput)}`;
    this.elBaroTradeFill.style.width = `${Math.min(100, (n.tradeOutput / 120) * 100)}%`;

    // Policy levers
    this.elHintTariff.textContent = TARIFF_HINTS[n.policy.tariff];
    this.elHintMonetary.textContent = MONETARY_HINTS[n.policy.monetary];
    this.elHintFiscal.textContent = FISCAL_HINTS[n.policy.fiscal];

    this.syncLeverGroup('switches-tariff', n.policy.tariff, n.collapsed, 'wall');
    this.syncLeverGroup('switches-monetary', n.policy.monetary, n.collapsed, 'gold');
    this.syncLeverGroup('switches-fiscal', n.policy.fiscal, n.collapsed, 'austerity');

    // Alert Toast
    if (s.lastAlert && s.lastAlert.id !== this.lastAlertId) {
      this.lastAlertId = s.lastAlert.id;
      this.elAlertToast.textContent = s.lastAlert.text;
      this.elAlertToast.classList.toggle('crit', s.lastAlert.crit);
      this.elAlertToast.classList.remove('hidden');
      if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
      this.toastTimeout = window.setTimeout(() => {
        this.elAlertToast.classList.add('hidden');
      }, 3600);
    }

    // Ticker-tape content sync
    const key = s.ticker.map((t) => t.text).join('|') + `|${s.globalTrade}|${Math.round(s.commodityIndex)}`;
    if (key !== this.tickerKey) {
      this.tickerKey = key;
      const quotes = [
        `WORLD TRADE ${s.globalTrade}`,
        `COMMODITIES ${Math.round(s.commodityIndex)}`,
        `AVG UNEMP ${s.avgUnemployment.toFixed(1)}%`,
      ];
      const itemsHtml = [
        ...quotes.map((q) => `<span><span class="tick-sep">◆</span><strong>${q}</strong></span>`),
        ...s.ticker.map(
          (item) =>
            `<span class="${item.tone === 'good' ? 'tick-up' : item.tone === 'crit' ? 'tick-down' : ''}"><span class="tick-sep">◆</span>${item.text}</span>`
        ),
      ].join('');
      // Duplicate once for seamless wraparound
      this.elTickerTrack.innerHTML = itemsHtml + itemsHtml;
    }

    // Dispatch Modal
    if (s.activeCrisis) {
      this.renderDispatchModal();
    } else {
      this.elDispatchOverlay.classList.add('hidden');
    }

    this.updateWindowState();
  }

  private syncLeverGroup(
    containerId: string,
    activeVal: string,
    locked: boolean,
    dangerVal: string
  ): void {
    const container = document.getElementById(containerId);
    if (!container) return;
    const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>('.lever-btn'));
    for (const btn of buttons) {
      const isAct = btn.dataset.val === activeVal;
      btn.classList.toggle('active', isAct && activeVal !== dangerVal);
      btn.classList.toggle('active-danger', isAct && activeVal === dangerVal);
      btn.disabled = locked;
    }
  }

  private updateMuteIcon(): void {
    this.btnMute.textContent = this.sound.isMuted() ? '🔇' : '🔊';
  }

  private loop = (nowMs: number): void => {
    const dt = Math.min(0.1, Math.max(0, (nowMs - this.lastFrameMs) / 1000));
    this.lastFrameMs = nowMs;

    this.stepSimSeconds(dt);
    this.renderer.render(this.state, this.animTimeSec);

    // Smooth ticker-tape ribbon scroll
    const halfWidth = this.elTickerTrack.scrollWidth * 0.5;
    if (halfWidth > 20) {
      this.tickerOffsetPx = (this.tickerOffsetPx + dt * 42) % halfWidth;
      this.elTickerTrack.style.transform = `translate3d(${-this.tickerOffsetPx}px, 0, 0)`;
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  private updateWindowState(): void {
    if (!window.game) return;
    const intact = NATION_ORDER.filter((id) => !this.state.nations[id].collapsed).length;
    window.game.state = {
      screen: this.state.screen,
      score: this.state.score,
      lives: intact,
      player: {
        selectedNation: this.state.selectedNation,
        influence: Math.floor(this.state.influence),
      },
      year: this.state.year,
      month: this.state.month,
      globalTrade: this.state.globalTrade,
      avgUnemployment: this.state.avgUnemployment,
      globalStability: this.state.globalStability,
      paused: this.state.paused,
      activeCrisisId: this.state.activeCrisis?.id ?? null,
    };
  }

  private exposeWindowHandle(): void {
    window.game = {
      state: {
        screen: this.state.screen,
        score: this.state.score,
        lives: 5,
        player: { selectedNation: this.state.selectedNation, influence: 100 },
        year: this.state.year,
        month: this.state.month,
        globalTrade: this.state.globalTrade,
        avgUnemployment: this.state.avgUnemployment,
        globalStability: this.state.globalStability,
        paused: this.state.paused,
        activeCrisisId: null,
      },
      sim: (seconds: number) => {
        this.stepSimSeconds(seconds);
        this.renderer.render(this.state, this.animTimeSec);
      },
      pause: () => {
        this.state.paused = true;
        this.syncUI();
      },
      resume: () => {
        if (!this.state.activeCrisis) {
          this.state.paused = false;
          this.syncUI();
        }
      },
      start: () => this.startGame(),
      reset: () => this.resetGame(true),
      selectNation: (id: NationId) => this.selectNation(id),
      setPolicy: (id, lever, val) => this.setPolicy(id, lever, val),
      resolveCrisis: (idx: number) => this.chooseCrisisOption(idx),
    };
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new InterwarShockwaveApp();
});
