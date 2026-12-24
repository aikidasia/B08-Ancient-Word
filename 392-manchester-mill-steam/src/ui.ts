import { BUILDINGS, REFORMS } from './config';
import { GameAudio } from './audio';
import { TownScene } from './scenes/TownScene';
import { TownSimulation } from './simulation';
import { TileData, ToolType, TownSnapshot } from './types';

export class HudController {
  private sim: TownSimulation;
  private scene: TownScene;
  private audio: GameAudio;

  private topHud = document.getElementById('top-hud')!;
  private bottomDock = document.getElementById('bottom-dock')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private gameoverOverlay = document.getElementById('gameover-overlay')!;
  private reformPanel = document.getElementById('reform-panel')!;
  private reformList = document.getElementById('reform-list')!;
  private reformBadge = document.getElementById('reform-badge')!;

  private elYear = document.getElementById('hud-year')!;
  private elTreasury = document.getElementById('hud-treasury')!;
  private elIncome = document.getElementById('hud-income')!;
  private elOutput = document.getElementById('hud-output')!;
  private elWorkers = document.getElementById('hud-workers')!;

  private valAir = document.getElementById('val-air')!;
  private barAir = document.getElementById('bar-air')!;
  private valHealth = document.getElementById('val-health')!;
  private barHealth = document.getElementById('bar-health')!;
  private valMorale = document.getElementById('val-morale')!;
  private barMorale = document.getElementById('bar-morale')!;

  private eventBanner = document.getElementById('event-banner')!;
  private eventBannerText = document.getElementById('event-banner-text')!;
  private btnQuickArbitrate = document.getElementById('btn-quick-arbitrate') as HTMLButtonElement;

  private inspTitle = document.getElementById('insp-title')!;
  private inspMeta = document.getElementById('insp-meta')!;
  private btnUpgrade = document.getElementById('btn-upgrade') as HTMLButtonElement;

  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed1 = document.getElementById('btn-speed-1') as HTMLButtonElement;
  private btnSpeed2 = document.getElementById('btn-speed-2') as HTMLButtonElement;
  private btnReforms = document.getElementById('btn-reforms') as HTMLButtonElement;
  private btnCloseReforms = document.getElementById('btn-close-reforms') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart-game') as HTMLButtonElement;
  private btnContinueEndless = document.getElementById('btn-continue-endless') as HTMLButtonElement;

  private endEyebrow = document.getElementById('end-eyebrow')!;
  private endTitle = document.getElementById('end-title')!;
  private endSummary = document.getElementById('end-summary')!;
  private endStats = document.getElementById('end-stats')!;

  private toastTimer: number | null = null;
  private activeToast: { message: string; kind: 'info' | 'crisis' | 'surge' } | null = null;
  private inspectedTile: TileData | null = null;

  constructor(sim: TownSimulation, scene: TownScene, audio: GameAudio) {
    this.sim = sim;
    this.scene = scene;
    this.audio = audio;

    this.bindControls();
    this.sim.on('stateChanged', (snap) => this.render(snap));
    this.sim.on('toast', (msg, kind) => this.showToast(msg, kind));
    this.sim.on('sfx', (key) => this.audio.play(key));

    this.render(this.sim.getSnapshot());
  }

  private bindControls(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click', 0.6);
      this.sim.startGame();
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.play('click', 0.6);
      this.inspectedTile = null;
      this.reformPanel.classList.remove('open');
      this.sim.resetWorld('playing');
    });

    this.btnContinueEndless.addEventListener('click', () => {
      this.audio.play('click', 0.6);
      this.sim.continueEndless();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      const cur = this.sim.getSnapshot().speed;
      this.sim.setSpeed(cur === 0 ? 1 : 0);
    });

    this.btnSpeed1.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      this.sim.setSpeed(1);
    });

    this.btnSpeed2.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      this.sim.setSpeed(2);
    });

    this.btnReforms.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      this.reformPanel.classList.toggle('open');
    });

    this.btnCloseReforms.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      this.reformPanel.classList.remove('open');
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
      this.btnMute.classList.toggle('active', muted);
    });

    this.btnQuickArbitrate.addEventListener('click', () => {
      this.sim.enactReform('arbitration');
    });

    this.btnUpgrade.addEventListener('click', () => {
      if (!this.inspectedTile) return;
      this.sim.upgradeTile(this.inspectedTile.col, this.inspectedTile.row);
    });

    // Tool palette buttons
    const toolButtons = document.querySelectorAll<HTMLButtonElement>('.tool-btn');
    toolButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.play('click', 0.5);
        const tool = btn.dataset.tool as ToolType;
        toolButtons.forEach((b) => b.classList.toggle('active', b === btn));
        this.scene.setTool(tool);
        this.updateInspectorForTool(tool);
      });
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.getSnapshot().screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        const cur = this.sim.getSnapshot().speed;
        this.sim.setSpeed(cur === 0 ? 1 : 0);
      } else if (e.key === '1') {
        this.sim.setSpeed(1);
      } else if (e.key === '2') {
        this.sim.setSpeed(2);
      } else if (e.key.toLowerCase() === 'r') {
        this.reformPanel.classList.toggle('open');
      }
    });
  }

  public onTileSelected(tile: TileData | null): void {
    this.inspectedTile = tile;
    this.renderInspector(this.sim.getSnapshot());
  }

  private updateInspectorForTool(tool: ToolType): void {
    if (tool === 'inspect') {
      this.renderInspector(this.sim.getSnapshot());
      return;
    }
    this.btnUpgrade.style.display = 'none';
    if (tool === 'demolish') {
      this.inspTitle.textContent = 'Clear Lot (+50% Refund)';
      this.inspMeta.textContent = 'Tap any structure to demolish it and reclaim half its cost.';
      return;
    }
    const cfg = BUILDINGS[tool];
    this.inspTitle.textContent = `Build ${cfg.label} (£${cfg.cost})`;
    this.inspMeta.textContent = cfg.shortDesc;
  }

  private showToast(message: string, kind: 'info' | 'crisis' | 'surge'): void {
    this.activeToast = { message, kind };
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.activeToast = null;
      this.renderBanner(this.sim.getSnapshot());
    }, 4200);
    this.renderBanner(this.sim.getSnapshot());
  }

  private render(snap: TownSnapshot): void {
    // Screens visibility
    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.gameoverOverlay.classList.toggle('hidden', snap.screen !== 'gameover');
    const inPlay = snap.screen === 'playing';
    this.topHud.classList.toggle('hud-hidden', !inPlay);
    this.bottomDock.classList.toggle('hud-hidden', !inPlay);
    if (!inPlay) this.reformPanel.classList.remove('open');

    // Economic stats
    this.elYear.textContent = `YEAR ${snap.year}`;
    this.elTreasury.textContent = `£${snap.treasury}`;
    this.elTreasury.className = `stat-value ${snap.treasury < 30 ? 'negative' : 'gold'}`;

    const sign = snap.netIncome >= 0 ? '+' : '';
    this.elIncome.textContent = `${sign}£${snap.netIncome}`;
    this.elIncome.className = `stat-value ${snap.netIncome >= 0 ? 'positive' : 'negative'}`;

    this.elOutput.textContent = snap.endlessMode
      ? `${snap.textileOutput} yds`
      : `${snap.textileOutput} / ${snap.outputGoal}`;

    this.elWorkers.textContent = `${snap.workforceHoused} / ${snap.workforceNeeded}`;
    this.elWorkers.className = `stat-value ${snap.workforceHoused < snap.workforceNeeded ? 'negative' : ''}`;

    // Gauges
    this.setGauge(this.valAir, this.barAir, snap.airQuality, '#66c7f4');
    this.setGauge(this.valHealth, this.barHealth, snap.publicHealth, '#5dc283');
    this.setGauge(this.valMorale, this.barMorale, snap.workerMorale, '#e8b84b');

    // Speed buttons
    this.btnPause.classList.toggle('active', snap.speed === 0);
    this.btnSpeed1.classList.toggle('active', snap.speed === 1);
    this.btnSpeed2.classList.toggle('active', snap.speed === 2);

    // Mute label sync
    const muted = this.audio.isMuted();
    this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
    this.btnMute.classList.toggle('active', muted);

    this.renderBanner(snap);
    this.renderReforms(snap);
    this.renderInspector(snap);

    if (snap.screen === 'gameover') {
      this.renderGameOver(snap);
    }
  }

  private setGauge(valEl: HTMLElement, barEl: HTMLElement, value: number, baseColor: string): void {
    const v = Math.max(0, Math.min(100, Math.round(value)));
    valEl.textContent = `${v}%`;
    barEl.style.width = `${v}%`;
    barEl.style.backgroundColor = v < 40 ? '#e2554c' : v < 60 ? '#e8b84b' : baseColor;
  }

  private renderBanner(snap: TownSnapshot): void {
    if (snap.screen !== 'playing') {
      this.eventBanner.classList.remove('visible');
      return;
    }

    this.btnQuickArbitrate.style.display = 'none';

    if (snap.crises.generalStrike) {
      this.eventBanner.className = 'visible crisis';
      this.eventBannerText.textContent = 'GENERAL STRIKE — Mills halted until Arbitration or Morale ≥ 58%';
      this.btnQuickArbitrate.style.display = 'inline-flex';
      this.btnQuickArbitrate.disabled = snap.treasury < 60;
      return;
    }

    if (snap.crises.smogBlackout) {
      this.eventBanner.className = 'visible crisis';
      this.eventBannerText.textContent = `SMOG BLACKOUT — Transport stalled & output -45% (${snap.crises.smogTicksLeft} ticks)`;
      return;
    }

    if (snap.crises.tenementDisease) {
      this.eventBanner.className = 'visible crisis';
      this.eventBannerText.textContent = 'TENEMENT DISEASE — Build Sanitation Parks or pass Public Health Act';
      return;
    }

    if (snap.crises.cleanAirSurgeTicks > 0) {
      this.eventBanner.className = 'visible surge';
      this.eventBannerText.textContent = `CLEAN AIR SURGE — Blue steam plumes & +12% output (${snap.crises.cleanAirSurgeTicks} ticks)`;
      return;
    }

    if (this.activeToast) {
      this.eventBanner.className = `visible ${this.activeToast.kind === 'info' ? '' : this.activeToast.kind}`;
      this.eventBannerText.textContent = this.activeToast.message;
      return;
    }

    this.eventBanner.classList.remove('visible');
  }

  private renderReforms(snap: TownSnapshot): void {
    let anyAffordable = false;
    this.reformList.innerHTML = '';

    for (const r of REFORMS) {
      const enacted = !r.repeatable && snap.enactedReforms.includes(r.id);
      const canAfford = snap.treasury >= r.cost;
      if (!enacted && canAfford && (r.id !== 'arbitration' || snap.crises.generalStrike || snap.workerMorale < 65)) {
        anyAffordable = true;
      }

      const card = document.createElement('div');
      card.className = `reform-card${enacted ? ' enacted' : ''}`;

      const top = document.createElement('div');
      top.className = 'reform-top';

      const name = document.createElement('span');
      name.className = 'reform-name';
      name.textContent = r.name;

      const btn = document.createElement('button');
      btn.className = enacted ? 'brass-btn' : 'brass-btn primary';
      btn.style.minHeight = '30px';
      btn.style.padding = '3px 10px';
      btn.style.fontSize = '12px';
      btn.textContent = enacted ? 'Enacted' : `£${r.cost}`;
      btn.disabled = enacted || !canAfford;
      btn.addEventListener('click', () => {
        this.sim.enactReform(r.id);
      });

      top.append(name, btn);

      const desc = document.createElement('div');
      desc.className = 'reform-desc';
      desc.textContent = `${r.description} (${r.effectSummary})`;

      card.append(top, desc);
      this.reformList.appendChild(card);
    }

    this.reformBadge.classList.toggle('visible', anyAffordable || snap.crises.generalStrike);
  }

  private renderInspector(snap: TownSnapshot): void {
    if (!this.inspectedTile) {
      this.btnUpgrade.style.display = 'none';
      return;
    }
    const fresh = snap.tiles.find(
      (t) => t.col === this.inspectedTile!.col && t.row === this.inspectedTile!.row
    );
    if (!fresh) return;
    this.inspectedTile = fresh;

    const cfg = BUILDINGS[fresh.building];
    const colChar = 'ABCDEFGHIJ'[fresh.col];
    const coordLabel = `${colChar}${fresh.row + 1}`;

    if (fresh.building === 'empty') {
      this.inspTitle.textContent = `${fresh.isRiver ? 'River Irwell' : 'Surveyed Lot'} (${coordLabel})`;
      this.inspMeta.textContent = fresh.isRiver
        ? 'Select Canal (£25) to build transport along the river, then upgrade to Railway.'
        : 'Select Loom, Tenement, or Park below to develop this plot.';
      this.btnUpgrade.style.display = 'none';
      return;
    }

    this.inspTitle.textContent = `${cfg.label} (${coordLabel})`;
    const parts: string[] = [];
    if (cfg.textileOutput > 0) parts.push(`Output: ${cfg.textileOutput}`);
    if (cfg.housing > 0) parts.push(`Housing: +${cfg.housing}`);
    if (cfg.jobs > 0) parts.push(`Jobs: ${cfg.jobs}`);
    if (cfg.transportBonus > 0) parts.push(`Transport: +${Math.round(cfg.transportBonus * 100)}%`);
    if (cfg.airPollution > 0) parts.push(`Soot: +${cfg.airPollution}`);
    if (cfg.airPollution < 0) parts.push(`Air Scrub: +${Math.abs(cfg.airPollution)}`);
    this.inspMeta.textContent = parts.join(' • ') || cfg.shortDesc;

    if (cfg.upgradeTo && cfg.upgradeCost !== undefined) {
      const targetCfg = BUILDINGS[cfg.upgradeTo];
      this.btnUpgrade.style.display = 'inline-flex';
      this.btnUpgrade.textContent = `→ ${targetCfg.label} (£${cfg.upgradeCost})`;
      this.btnUpgrade.disabled = snap.treasury < cfg.upgradeCost;
    } else {
      this.btnUpgrade.style.display = 'none';
    }
  }

  private renderGameOver(snap: TownSnapshot): void {
    if (snap.outcome === 'victory') {
      this.endEyebrow.textContent = 'Royal Charter Awarded';
      this.endTitle.textContent = 'Manchester Flourishes';
      this.endSummary.textContent =
        'Your town achieved industrial scale while preserving clean air, public health, and labor stability.';
      this.btnContinueEndless.style.display = 'inline-flex';
    } else if (snap.outcome === 'bankruptcy') {
      this.endEyebrow.textContent = 'Municipal Insolvency';
      this.endTitle.textContent = 'Treasury Collapsed';
      this.endSummary.textContent =
        'Debt overwhelmed the town council. Balance mill upgrades and transport income before passing costly acts.';
      this.btnContinueEndless.style.display = 'none';
    } else {
      this.endEyebrow.textContent = 'Public Health Crisis';
      this.endTitle.textContent = 'Epidemic Halted Town';
      this.endSummary.textContent =
        'Unchecked tenement crowding and coal pollution collapsed public health. Build Sanitation Parks and pass the Public Health Act earlier.';
      this.btnContinueEndless.style.display = 'none';
    }

    this.endStats.innerHTML = `
      <div><strong>Final Year:</strong> ${snap.year} &nbsp;|&nbsp; <strong>Score:</strong> ${snap.score}</div>
      <div><strong>Textile Output:</strong> ${snap.textileOutput} yds &nbsp;|&nbsp; <strong>Treasury:</strong> £${snap.treasury}</div>
      <div><strong>Air Quality:</strong> ${snap.airQuality}% &nbsp;|&nbsp; <strong>Public Health:</strong> ${snap.publicHealth}% &nbsp;|&nbsp; <strong>Morale:</strong> ${snap.workerMorale}%</div>
      <div><strong>Reforms Enacted:</strong> ${snap.enactedReforms.length} / 4 Acts</div>
    `;
  }
}
