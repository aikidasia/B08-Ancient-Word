import { BREAKTHROUGHS, REGIONS } from '../data/knowledge';
import { DiscoveryEvent, HudSnapshot, TooltipInfo } from '../types';

export interface HudCallbacks {
  onStartGame: () => void;
  onReplay: () => void;
  onContinueEndless: () => void;
  onHostLecture: () => void;
  onToggleMute: () => boolean;
  onModalToggle: (open: boolean) => void;
}

export class HudController {
  private cb: HudCallbacks;

  private hudTop: HTMLElement;
  private hudBottom: HTMLElement;
  private pressurePct: HTMLElement;
  private pressureFill: HTMLElement;
  private breakthroughsVal: HTMLElement;
  private prestigeVal: HTMLElement;
  private copyistsVal: HTMLElement;
  private btnLecture: HTMLButtonElement;
  private btnLectureText: HTMLElement;
  private forgeryBadge: HTMLElement;
  private btnMute: HTMLButtonElement;
  private tooltipCard: HTMLElement;
  private tooltipTitle: HTMLElement;
  private tooltipBody: HTMLElement;
  private hintBanner: HTMLElement;

  private titleOverlay: HTMLElement;
  private btnStart: HTMLButtonElement;
  private discoveryOverlay: HTMLElement;
  private discoveryKicker: HTMLElement;
  private discoveryTitle: HTMLElement;
  private discoveryRegions: HTMLElement;
  private discoveryFact: HTMLElement;
  private codexOverlay: HTMLElement;
  private codexList: HTMLElement;
  private gameoverOverlay: HTMLElement;
  private gameoverKicker: HTMLElement;
  private gameoverTitle: HTMLElement;
  private gameoverSubtitle: HTMLElement;
  private statBreakthroughs: HTMLElement;
  private statPrestige: HTMLElement;
  private statForgeries: HTMLElement;
  private btnEndless: HTMLButtonElement;

  private lastUnlocked: string[] = [];
  private isTouch = false;

  constructor(cb: HudCallbacks) {
    this.cb = cb;
    this.isTouch = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;

    this.hudTop = document.getElementById('hud-top')!;
    this.hudBottom = document.getElementById('hud-bottom')!;
    this.pressurePct = document.getElementById('hud-pressure-pct')!;
    this.pressureFill = document.getElementById('hud-pressure-fill')!;
    this.breakthroughsVal = document.getElementById('hud-breakthroughs')!;
    this.prestigeVal = document.getElementById('hud-prestige')!;
    this.copyistsVal = document.getElementById('hud-copyists')!;
    this.btnLecture = document.getElementById('btn-lecture') as HTMLButtonElement;
    this.btnLectureText = document.getElementById('btn-lecture-text')!;
    this.forgeryBadge = document.getElementById('lecture-forgery-badge')!;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
    this.tooltipCard = document.getElementById('tooltip-card')!;
    this.tooltipTitle = document.getElementById('tooltip-title')!;
    this.tooltipBody = document.getElementById('tooltip-body')!;
    this.hintBanner = document.getElementById('hint-banner')!;

    this.titleOverlay = document.getElementById('title-overlay')!;
    this.btnStart = document.getElementById('btn-start') as HTMLButtonElement;
    this.btnStart.disabled = true;
    this.btnStart.textContent = 'Preparing Library...';
    this.discoveryOverlay = document.getElementById('discovery-overlay')!;
    this.discoveryKicker = document.getElementById('discovery-kicker')!;
    this.discoveryTitle = document.getElementById('discovery-title')!;
    this.discoveryRegions = document.getElementById('discovery-regions')!;
    this.discoveryFact = document.getElementById('discovery-fact')!;
    this.codexOverlay = document.getElementById('codex-overlay')!;
    this.codexList = document.getElementById('codex-list')!;
    this.gameoverOverlay = document.getElementById('gameover-overlay')!;
    this.gameoverKicker = document.getElementById('gameover-kicker')!;
    this.gameoverTitle = document.getElementById('gameover-title')!;
    this.gameoverSubtitle = document.getElementById('gameover-subtitle')!;
    this.statBreakthroughs = document.getElementById('stat-breakthroughs')!;
    this.statPrestige = document.getElementById('stat-prestige')!;
    this.statForgeries = document.getElementById('stat-forgeries')!;
    this.btnEndless = document.getElementById('btn-endless') as HTMLButtonElement;

    this.bindEvents();
  }

  setReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Enter the Great Library';
  }

  private bindEvents(): void {
    document.getElementById('btn-start')?.addEventListener('click', () => {
      this.titleOverlay.classList.remove('visible');
      this.cb.onStartGame();
    });

    document.getElementById('btn-replay')?.addEventListener('click', () => {
      this.gameoverOverlay.classList.remove('visible');
      this.cb.onReplay();
    });

    this.btnEndless.addEventListener('click', () => {
      this.gameoverOverlay.classList.remove('visible');
      this.cb.onContinueEndless();
    });

    this.btnLecture.addEventListener('click', () => {
      this.cb.onHostLecture();
    });

    document.getElementById('btn-discovery-continue')?.addEventListener('click', () => {
      this.discoveryOverlay.classList.remove('visible');
      this.cb.onModalToggle(false);
    });

    const openCodex = () => {
      this.renderCodex(this.lastUnlocked);
      this.codexOverlay.classList.add('visible');
      this.cb.onModalToggle(true);
    };

    document.getElementById('btn-codex')?.addEventListener('click', openCodex);
    document.getElementById('breakthroughs-pill')?.addEventListener('click', openCodex);

    document.getElementById('btn-codex-close')?.addEventListener('click', () => {
      this.codexOverlay.classList.remove('visible');
      this.cb.onModalToggle(false);
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.cb.onToggleMute();
      this.setMutedLabel(muted);
    });
  }

  setMutedLabel(muted: boolean): void {
    this.btnMute.textContent = muted ? 'Muted' : 'Sound';
  }

  update(snap: HudSnapshot): void {
    this.lastUnlocked = snap.breakthroughsUnlocked;
    const playing = snap.screen === 'playing';
    this.hudTop.classList.toggle('visible', playing);
    this.hudBottom.classList.toggle('visible', playing);

    if (snap.screen === 'title') {
      this.titleOverlay.classList.add('visible');
      this.gameoverOverlay.classList.remove('visible');
      this.discoveryOverlay.classList.remove('visible');
      this.codexOverlay.classList.remove('visible');
      return;
    }

    this.titleOverlay.classList.remove('visible');

    const pct = Math.max(0, Math.min(100, Math.round(snap.pressure)));
    this.pressurePct.textContent = `${pct}%`;
    this.pressureFill.style.width = `${pct}%`;
    this.pressureFill.classList.toggle('danger', pct >= 72);

    this.breakthroughsVal.textContent = `${snap.breakthroughsUnlocked.length} / ${BREAKTHROUGHS.length}`;
    this.prestigeVal.textContent = `${snap.prestige}`;
    this.copyistsVal.textContent = `${snap.copyistsAvailable} / ${snap.copyistsTotal}`;

    if (snap.lectureCooldown > 0.1) {
      this.btnLecture.disabled = true;
      this.btnLectureText.textContent = `Lecture (${Math.ceil(snap.lectureCooldown)}s)`;
    } else {
      this.btnLecture.disabled = false;
      this.btnLectureText.textContent = this.isTouch ? 'Lecture' : 'Public Lecture [L]';
    }

    if (snap.forgeriesInLibrary > 0) {
      this.forgeryBadge.style.display = 'inline-block';
      this.forgeryBadge.textContent = `${snap.forgeriesInLibrary}`;
    } else {
      this.forgeryBadge.style.display = 'none';
    }

    this.hintBanner.textContent = snap.hint;

    if (snap.screen === 'gameover') {
      this.showGameOver(snap);
    } else {
      this.gameoverOverlay.classList.remove('visible');
    }
  }

  showDiscovery(ev: DiscoveryEvent): void {
    this.discoveryKicker.textContent = ev.kicker;
    this.discoveryTitle.textContent = ev.title;
    this.discoveryRegions.innerHTML = '';
    for (const r of ev.regions) {
      const meta = REGIONS[r];
      const tag = document.createElement('span');
      tag.className = 'region-tag';
      tag.style.background = meta.hex;
      tag.textContent = meta.name;
      this.discoveryRegions.appendChild(tag);
    }
    const bonus = document.createElement('span');
    bonus.className = 'region-tag';
    bonus.style.background = '#b88329';
    bonus.textContent = `+${ev.prestigeBonus} Prestige`;
    this.discoveryRegions.appendChild(bonus);

    this.discoveryFact.textContent = ev.fact;
    this.discoveryOverlay.classList.add('visible');
    this.cb.onModalToggle(true);
  }

  showTooltip(info: TooltipInfo | null): void {
    if (!info) {
      this.tooltipCard.classList.remove('visible');
      return;
    }
    this.tooltipTitle.innerHTML = '';
    if (info.region) {
      const meta = REGIONS[info.region];
      const tag = document.createElement('span');
      tag.className = 'region-tag';
      tag.style.background = meta.hex;
      tag.textContent = meta.shortName;
      this.tooltipTitle.appendChild(tag);
    }
    const span = document.createElement('span');
    span.textContent = info.title;
    this.tooltipTitle.appendChild(span);
    this.tooltipBody.textContent = info.body;
    this.tooltipCard.classList.add('visible');
  }

  private renderCodex(unlockedIds: string[]): void {
    this.codexList.innerHTML = '';
    for (const b of BREAKTHROUGHS) {
      const done = unlockedIds.includes(b.id);
      const row = document.createElement('div');
      row.className = `codex-row${done ? ' unlocked' : ''}`;

      const left = document.createElement('div');
      const t = document.createElement('strong');
      t.style.display = 'block';
      t.style.color = '#132c54';
      t.textContent = `${done ? '✓ ' : ''}${b.title}`;
      const sub = document.createElement('span');
      sub.style.fontSize = '13px';
      sub.style.color = '#5c4632';
      sub.textContent = b.summary;
      left.appendChild(t);
      left.appendChild(sub);

      const right = document.createElement('div');
      right.style.display = 'flex';
      right.style.gap = '4px';
      for (const r of b.regions) {
        const tag = document.createElement('span');
        tag.className = 'region-tag';
        tag.style.background = REGIONS[r].hex;
        tag.textContent = REGIONS[r].shortName;
        right.appendChild(tag);
      }

      row.appendChild(left);
      row.appendChild(right);
      this.codexList.appendChild(row);
    }
  }

  private showGameOver(snap: HudSnapshot): void {
    this.discoveryOverlay.classList.remove('visible');
    this.codexOverlay.classList.remove('visible');

    if (snap.victory) {
      this.gameoverKicker.textContent = 'Golden Age of Alexandria';
      this.gameoverTitle.textContent = 'Hellenistic Triumph!';
      this.gameoverSubtitle.textContent =
        `You united Greek, Egyptian, Persian, and Indian scholarship to unlock all 4 epoch-making Hellenistic breakthroughs! Best Prestige: ${snap.bestPrestige}.`;
      this.btnEndless.style.display = snap.endlessMode ? 'none' : 'inline-flex';
    } else {
      this.gameoverKicker.textContent = 'Royal Patronage Lost';
      this.gameoverTitle.textContent = 'Political Pressure Overwhelmed';
      this.gameoverSubtitle.textContent =
        `Forgeries and harbor delays cost the Library the royal court’s favor. Host Public Lectures to debunk fakes and keep copyists moving! Best Prestige: ${snap.bestPrestige}.`;
      this.btnEndless.style.display = 'none';
    }

    this.statBreakthroughs.textContent = `${snap.breakthroughsUnlocked.length} / ${BREAKTHROUGHS.length}`;
    this.statPrestige.textContent = `${snap.prestige}`;
    this.statForgeries.textContent = `${snap.forgeriesDebunked}`;
    this.gameoverOverlay.classList.add('visible');
  }
}
