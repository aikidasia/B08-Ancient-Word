import type { HudSnapshot, QuotaMode, SaveRecord } from './types';

export interface HudCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onQuotaChange: (mode: QuotaMode) => void;
  onRelief: () => void;
  onToggleMute: () => void;
}

export class HudController {
  private readonly hudLayer = document.getElementById('hud-layer')!;
  private readonly titleOverlay = document.getElementById('title-overlay')!;
  private readonly summaryOverlay = document.getElementById('summary-overlay')!;

  private readonly btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private readonly btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
  private readonly btnRelief = document.getElementById('btn-relief') as HTMLButtonElement;
  private readonly btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private readonly quotaButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('.quota-btn')
  );

  private readonly hudRank = document.getElementById('hud-rank')!;
  private readonly hudScore = document.getElementById('hud-score')!;
  private readonly hudAudits = document.getElementById('hud-audits')!;
  private readonly hudStretches = document.getElementById('hud-stretches')!;
  private readonly hudConvoys = document.getElementById('hud-convoys')!;
  private readonly supplyBar = document.getElementById('supply-bar')!;
  private readonly hudUnrest = document.getElementById('hud-unrest')!;
  private readonly unrestBar = document.getElementById('unrest-bar')!;
  private readonly unrestPlate = document.getElementById('unrest-plate')!;
  private readonly reliefCount = document.getElementById('relief-count')!;
  private readonly controlsHint = document.getElementById('controls-hint')!;
  private readonly titleRecord = document.getElementById('title-record')!;

  private readonly eventBanner = document.getElementById('event-banner')!;
  private readonly summaryKicker = document.getElementById('summary-kicker')!;
  private readonly summaryTitle = document.getElementById('summary-title')!;
  private readonly summaryDesc = document.getElementById('summary-desc')!;
  private readonly sumRank = document.getElementById('sum-rank')!;
  private readonly sumScore = document.getElementById('sum-score')!;
  private readonly sumConvoys = document.getElementById('sum-convoys')!;
  private readonly sumStretches = document.getElementById('sum-stretches')!;

  private bannerTimer: number | null = null;
  private lastScreen: string = '';

  constructor(private readonly callbacks: HudCallbacks) {
    this.btnStart.addEventListener('click', () => this.callbacks.onStart());
    this.btnRestart.addEventListener('click', () => this.callbacks.onRestart());
    this.btnRelief.addEventListener('click', () => this.callbacks.onRelief());
    this.btnMute.addEventListener('click', () => this.callbacks.onToggleMute());

    for (const btn of this.quotaButtons) {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.quota as QuotaMode;
        if (mode) this.callbacks.onQuotaChange(mode);
      });
    }

    // Device-aware control hint
    const isCoarse =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarse) {
      this.controlsHint.textContent =
        'Tap Highway to Walk · Tap Bottlenecks to Stamp Seal · Adjust Quota Below';
    }
  }

  setReady(record: SaveRecord): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin Inspection';
    if (record.bestScore > 0) {
      this.titleRecord.textContent = `Best Record: ${record.bestRank} (${record.bestScore} pts) · Supply 18 convoys to win`;
    }
  }

  showBanner(text: string, tone: 'crimson' | 'gold' = 'crimson', durationMs = 2600): void {
    this.eventBanner.textContent = text;
    this.eventBanner.classList.toggle('gold', tone === 'gold');
    this.eventBanner.classList.add('visible');
    if (this.bannerTimer !== null) {
      window.clearTimeout(this.bannerTimer);
    }
    this.bannerTimer = window.setTimeout(() => {
      this.eventBanner.classList.remove('visible');
      this.bannerTimer = null;
    }, durationMs);
  }

  update(snap: HudSnapshot): void {
    if (snap.screen !== this.lastScreen) {
      this.lastScreen = snap.screen;
      this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
      this.hudLayer.classList.toggle('hidden', snap.screen !== 'playing');
      this.summaryOverlay.classList.toggle('hidden', snap.screen !== 'gameover');

      if (snap.screen === 'gameover') {
        this.summaryKicker.textContent = snap.victory
          ? 'Imperial Unification Triumph'
          : 'Imperial Censor Dismissal';
        this.summaryTitle.textContent = snap.victory
          ? 'Northern Wall Supplied!'
          : 'Revolt Halted the Road';
        this.summaryDesc.textContent = snap.victory
          ? 'Uniform Qin axles, Banliang coins, and Small Seal decrees now bind the empire from Xianyang to the Northern Wall.'
          : 'Conscripted laborers revolted under harsh quotas and Imperial Censors revoked your seal. Balance Legalist speed with relief next time.';
        this.sumRank.textContent = snap.rank;
        this.sumScore.textContent = `${snap.score}`;
        this.sumConvoys.textContent = `${snap.convoysDelivered} / ${snap.convoysGoal}`;
        this.sumStretches.textContent = `${snap.stretchesCompleted} / ${snap.stretchesTotal}`;
      }
    }

    this.hudRank.textContent = snap.rank;
    this.hudScore.textContent = `${snap.score}`;
    this.hudAudits.textContent = `Audits: ${snap.audits}/${snap.maxAudits}`;
    this.hudStretches.textContent = `Roads ${snap.stretchesCompleted}/${snap.stretchesTotal}`;
    this.hudConvoys.textContent = `${snap.convoysDelivered} / ${snap.convoysGoal} Convoys`;

    const supplyPct = Math.min(100, Math.round((snap.convoysDelivered / snap.convoysGoal) * 100));
    this.supplyBar.style.width = `${supplyPct}%`;

    const unrestRounded = Math.round(snap.unrest);
    this.hudUnrest.textContent = `${unrestRounded}%`;
    this.unrestBar.style.width = `${Math.min(100, Math.max(0, unrestRounded))}%`;
    this.unrestBar.classList.toggle('warn', unrestRounded >= 60 && unrestRounded < 85);
    this.unrestBar.classList.toggle('crit', unrestRounded >= 85);
    this.unrestPlate.classList.toggle('critical', unrestRounded >= 80);

    for (const btn of this.quotaButtons) {
      btn.classList.toggle('active', btn.dataset.quota === snap.quota);
    }

    this.reliefCount.textContent = `${snap.reliefCharges}`;
    this.btnRelief.disabled = snap.reliefCharges <= 0 || unrestRounded <= 5;
    this.btnMute.textContent = snap.muted ? '✕' : '♪';
  }
}
