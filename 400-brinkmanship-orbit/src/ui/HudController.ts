import EventEmitter from 'eventemitter3';
import { CRISIS_SCENARIOS, DEFCON_LABELS, HOTSPOTS } from '../data/crises';
import { GameState, HotspotId, LifetimeSave, OptionCategory } from '../types';

function categoryTagClass(cat: OptionCategory): string {
  switch (cat) {
    case 'ESCALATION':
      return 'tag-escalate';
    case 'DIPLOMACY':
      return 'tag-diplomacy';
    case 'SCIENCE':
      return 'tag-science';
    case 'LOGISTICS':
      return 'tag-logistics';
    default:
      return '';
  }
}

export class HudController {
  private readonly bus: EventEmitter;

  private readonly topHud = document.getElementById('top-hud')!;
  private readonly hudEra = document.getElementById('hud-era')!;
  private readonly hudDefconPips = document.getElementById('hud-defcon-pips')!;
  private readonly hudDefconTag = document.getElementById('hud-defcon-tag')!;
  private readonly hudScienceVal = document.getElementById('hud-science-val')!;
  private readonly hudScienceBar = document.getElementById('hud-science-bar')!;
  private readonly hudTrustVal = document.getElementById('hud-trust-val')!;
  private readonly hudTrustBar = document.getElementById('hud-trust-bar')!;
  private readonly hudScore = document.getElementById('hud-score')!;
  private readonly btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private readonly mapIntelChip = document.getElementById('map-intel-chip')!;
  private readonly crisisDock = document.getElementById('crisis-dock')!;
  private readonly alarmStrobe = document.getElementById('alarm-strobe')!;

  private readonly titleModal = document.getElementById('title-modal')!;
  private readonly titleBestRecord = document.getElementById('title-best-record')!;
  private readonly btnStart = document.getElementById('btn-start') as HTMLButtonElement;

  private readonly alarmModal = document.getElementById('alarm-modal')!;
  private readonly alarmCountdown = document.getElementById('alarm-countdown')!;
  private readonly alarmTimerFill = document.getElementById('alarm-timer-fill')!;
  private readonly alarmClue = document.getElementById('alarm-clue')!;
  private readonly btnAlarmHold = document.getElementById('btn-alarm-hold') as HTMLButtonElement;
  private readonly btnAlarmLaunch = document.getElementById('btn-alarm-launch') as HTMLButtonElement;

  private readonly endModal = document.getElementById('end-modal')!;
  private readonly endCard = document.getElementById('end-card')!;
  private readonly endKicker = document.getElementById('end-kicker')!;
  private readonly endTitle = document.getElementById('end-title')!;
  private readonly endCopy = document.getElementById('end-copy')!;
  private readonly endDefcon = document.getElementById('end-defcon')!;
  private readonly endScience = document.getElementById('end-science')!;
  private readonly endScore = document.getElementById('end-score')!;
  private readonly endMilestones = document.getElementById('end-milestones')!;
  private readonly btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private intelTimeoutId: number | null = null;
  private lastRenderedKey = '';

  constructor(bus: EventEmitter) {
    this.bus = bus;
    this.btnStart.disabled = true;

    this.btnStart.addEventListener('click', () => this.bus.emit('ui-start'));
    this.btnRestart.addEventListener('click', () => this.bus.emit('ui-restart'));
    this.btnMute.addEventListener('click', () => this.bus.emit('ui-toggle-mute'));
    this.btnAlarmHold.addEventListener('click', () => this.bus.emit('ui-alarm-decision', true));
    this.btnAlarmLaunch.addEventListener('click', () => this.bus.emit('ui-alarm-decision', false));
  }

  public setSceneReady(): void {
    this.btnStart.disabled = false;
  }

  public setBestRecord(record: LifetimeSave): void {
    if (record.bestScore > 0 && record.bestRank) {
      this.titleBestRecord.textContent = `BEST RECORD: ${record.bestRank} • ${record.bestScore} PTS`;
      this.titleBestRecord.classList.remove('hidden');
    }
  }

  public updateMuteButton(muted: boolean): void {
    this.btnMute.textContent = muted ? 'SFX OFF' : 'SFX ON';
  }

  public showHotspotIntel(id: HotspotId): void {
    const def = HOTSPOTS[id];
    this.mapIntelChip.innerHTML = `<strong>${def.name}</strong> (${def.coordsLabel})<br/>${def.summary}`;
    this.mapIntelChip.classList.remove('hidden');
    if (this.intelTimeoutId !== null) {
      window.clearTimeout(this.intelTimeoutId);
    }
    this.intelTimeoutId = window.setTimeout(() => {
      this.mapIntelChip.classList.add('hidden');
    }, 4500);
  }

  public render(state: GameState): void {
    // 1. Strobe effect for DEFCON <= 2 or active false radar alarm
    this.alarmStrobe.classList.remove('defcon-high', 'alarm-critical');
    if (state.alarmActive || state.defcon === 1) {
      this.alarmStrobe.classList.add('alarm-critical');
    } else if (state.defcon === 2) {
      this.alarmStrobe.classList.add('defcon-high');
    }

    // 2. Screen visibility
    const isTitle = state.screen === 'title';
    const isPlaying = state.screen === 'playing';
    const isEnd = state.screen === 'gameover';

    this.titleModal.classList.toggle('hidden', !isTitle);
    this.topHud.classList.toggle('hidden', !isPlaying);
    this.crisisDock.classList.toggle('hidden', !isPlaying || state.alarmActive);
    this.alarmModal.classList.toggle('hidden', !(isPlaying && state.alarmActive));
    this.endModal.classList.toggle('hidden', !isEnd);

    if (!isPlaying) {
      this.mapIntelChip.classList.add('hidden');
    }

    // 3. Top telemetry bar
    if (isPlaying) {
      this.hudEra.textContent = `${state.year} • ${Math.min(state.crisisIndex + 1, state.totalCrises)}/${state.totalCrises}`;

      const pips = this.hudDefconPips.querySelectorAll<HTMLElement>('.defcon-pip');
      pips.forEach((pip) => {
        const lvl = Number(pip.dataset.level);
        pip.className = 'defcon-pip';
        if (lvl === state.defcon) {
          pip.classList.add(`active-${lvl}`);
        }
      });

      const defInfo = DEFCON_LABELS[state.defcon];
      this.hudDefconTag.textContent = defInfo.name;
      this.hudDefconTag.style.color = defInfo.color;

      this.hudScienceVal.textContent = `${state.science}%`;
      this.hudScienceBar.style.width = `${state.science}%`;

      this.hudTrustVal.textContent = `${state.trust}%`;
      this.hudTrustBar.style.width = `${state.trust}%`;

      this.hudScore.textContent = `${state.score}`;
    }

    // 4. False Radar Alarm live countdown
    if (isPlaying && state.alarmActive && state.currentAlarm) {
      const rem = Math.max(0, state.alarmRemainingSec);
      const pct = state.alarmTotalSec > 0 ? (rem / state.alarmTotalSec) * 100 : 0;
      this.alarmCountdown.textContent = `${rem.toFixed(1)}s`;
      this.alarmTimerFill.style.width = `${pct.toFixed(1)}%`;
      this.alarmClue.innerHTML = `<strong>${state.currentAlarm.station}</strong><br/>${state.currentAlarm.clue}`;
    }

    // 5. Crisis dock content (re-render only when phase/crisis changes)
    const renderKey = `${state.screen}:${state.phase}:${state.crisisIndex}:${state.lastOutcome?.headline ?? ''}`;
    if (renderKey !== this.lastRenderedKey) {
      this.lastRenderedKey = renderKey;
      if (isPlaying && !state.alarmActive) {
        if (state.phase === 'briefing') {
          this.renderBriefing(state);
        } else if (state.phase === 'outcome' && state.lastOutcome) {
          this.renderOutcome(state);
        }
      } else if (isEnd) {
        this.renderEndScreen(state);
      }
    }
  }

  private renderBriefing(state: GameState): void {
    const crisis = CRISIS_SCENARIOS[state.crisisIndex];
    if (!crisis) return;
    const hotspotName = HOTSPOTS[crisis.hotspot].name;

    const optionsHtml = crisis.options
      .map((opt, idx) => {
        const escalateClass = opt.category === 'ESCALATION' ? 'posture-escalate' : '';
        return `
          <button type="button" class="option-card ${escalateClass}" data-option-index="${idx}">
            <div class="opt-top">
              <span class="opt-tag ${categoryTagClass(opt.category)}">${opt.category}</span>
              <span class="opt-key">${idx + 1}</span>
            </div>
            <div class="opt-title">${opt.title}</div>
            <div class="opt-desc">${opt.description}</div>
          </button>
        `;
      })
      .join('');

    this.crisisDock.innerHTML = `
      <div class="crisis-header">
        <div class="crisis-title-wrap">
          <span class="crisis-badge">${crisis.eraLabel}</span>
          <h2 class="crisis-title">${crisis.title}</h2>
        </div>
        <span class="crisis-badge" style="color:#fcd34d;border-color:rgba(245,158,11,0.45);background:rgba(245,158,11,0.14);">${hotspotName}</span>
      </div>
      <p class="crisis-brief">${crisis.briefing}</p>
      <div class="redline-strip">
        <span class="redline-tag">RED LINE</span>
        <span>${crisis.redLineClue}</span>
      </div>
      <div class="options-grid">${optionsHtml}</div>
    `;

    this.crisisDock.querySelectorAll<HTMLButtonElement>('[data-option-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.optionIndex);
        this.bus.emit('ui-choose-option', idx);
      });
    });
  }

  private renderOutcome(state: GameState): void {
    const out = state.lastOutcome;
    if (!out) return;

    const defDeltaText =
      out.defconDelta > 0
        ? `DEFCON SAFER (+${out.defconDelta})`
        : out.defconDelta < 0
          ? `DEFCON SPIKE (${out.defconDelta})`
          : 'DEFCON STEADY';
    const defClass = out.defconDelta > 0 ? 'good' : out.defconDelta < 0 ? 'bad' : 'neutral';

    const sciClass = out.scienceDelta > 0 ? 'good' : out.scienceDelta < 0 ? 'bad' : 'neutral';
    const trustClass = out.trustDelta > 0 ? 'good' : out.trustDelta < 0 ? 'bad' : 'neutral';

    const milestoneHtml = out.milestoneUnlocked
      ? `<div class="milestone-banner">MILESTONE UNLOCKED: ${out.milestoneUnlocked}</div>`
      : '';

    const isLast = state.crisisIndex >= state.totalCrises - 1 && !out.isAlarmResult;
    const btnLabel = isLast ? 'VIEW FINAL DEBRIEF' : 'NEXT TELEMETRY BRIEFING';

    this.crisisDock.innerHTML = `
      <div class="outcome-box">
        <div class="crisis-header">
          <div class="crisis-title-wrap">
            <span class="crisis-badge">TELEMETRY DISPATCH</span>
            <h2 class="crisis-title">${out.headline}</h2>
          </div>
        </div>
        <p class="crisis-brief">${out.text}</p>
        <div class="outcome-deltas">
          <span class="delta-pill ${defClass}">${defDeltaText}</span>
          <span class="delta-pill ${sciClass}">SPACE ${out.scienceDelta >= 0 ? '+' : ''}${out.scienceDelta}%</span>
          <span class="delta-pill ${trustClass}">TRUST ${out.trustDelta >= 0 ? '+' : ''}${out.trustDelta}%</span>
        </div>
        ${milestoneHtml}
        <button id="btn-continue" type="button" class="primary-btn">${btnLabel}</button>
      </div>
    `;

    const btn = document.getElementById('btn-continue');
    btn?.addEventListener('click', () => this.bus.emit('ui-continue'));
  }

  private renderEndScreen(state: GameState): void {
    this.endCard.classList.toggle('alarm-card', !state.victory);
    this.endKicker.textContent = state.victory ? 'COLD WAR DETENTE ACHIEVED • 1947–1991' : 'DEFCON 1 — CATASTROPHIC ESCALATION';
    this.endKicker.style.color = state.victory ? '#10b981' : '#fca5a5';
    this.endTitle.textContent = state.rankTitle;

    if (state.victory) {
      this.endCopy.textContent = `You guided global deterrence through six historic Cold War crises and verified ${state.alarmsResolved} early-warning radar anomalies without crossing the nuclear brink.`;
    } else {
      this.endCopy.textContent =
        'Escalation crossed the nuclear threshold at DEFCON 1. Re-examine opponent red lines and verify early-warning telemetry before authorizing force.';
    }

    this.endDefcon.textContent = `DEFCON ${state.defcon}`;
    this.endDefcon.style.color = DEFCON_LABELS[state.defcon].color;
    this.endScience.textContent = `${state.science}%`;
    this.endScore.textContent = `${state.trust}% / ${state.score}`;

    if (state.milestones.length > 0) {
      this.endMilestones.innerHTML = state.milestones
        .map((m) => `<span class="milestone-chip">${m}</span>`)
        .join('');
    } else {
      this.endMilestones.innerHTML = '<span class="milestone-chip" style="color:#94a3b8;border-color:rgba(148,163,184,0.35);">No Detente Milestones Unlocked</span>';
    }
  }
}
