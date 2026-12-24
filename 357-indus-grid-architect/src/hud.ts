import { CitySnapshot, TARGET_PROSPERITY, TileData, ToolType } from './types';

export interface HudCallbacks {
  onStart: () => void;
  onRestart: () => void;
  onContinueEndless: () => void;
  onSelectTool: (tool: ToolType) => void;
  onToggleContour: () => void;
  onTogglePause: () => void;
  onToggleMute: () => void;
}

export class HudController {
  private hudOverlay = document.getElementById('hud-overlay')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private endOverlay = document.getElementById('end-overlay')!;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
  private btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;
  private btnContour = document.getElementById('btn-contour') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private controlsHint = document.getElementById('controls-hint')!;

  private barHealth = document.getElementById('bar-health')!;
  private valHealth = document.getElementById('val-health')!;
  private barProsperity = document.getElementById('bar-prosperity')!;
  private valProsperity = document.getElementById('val-prosperity')!;
  private valBricks = document.getElementById('val-bricks')!;
  private valPop = document.getElementById('val-pop')!;
  private pillSeason = document.getElementById('pill-season')!;
  private valSeason = document.getElementById('val-season')!;
  private valMonsoonTimer = document.getElementById('val-monsoon-timer')!;
  private valBrickRatio = document.getElementById('val-brick-ratio')!;
  private valWeightTier = document.getElementById('val-weight-tier')!;
  private sealCostLabel = document.getElementById('seal-cost-label')!;

  private eventBanner = document.getElementById('event-banner')!;
  private inspectorCard = document.getElementById('inspector-card')!;
  private inspTitle = document.getElementById('insp-title')!;
  private inspElev = document.getElementById('insp-elev')!;
  private inspRows = document.getElementById('insp-rows')!;

  private endTitle = document.getElementById('end-title')!;
  private endSubtitle = document.getElementById('end-subtitle')!;
  private endStats = document.getElementById('end-stats')!;

  private toolBtns: HTMLButtonElement[];
  private toastTimer: number | null = null;

  constructor(private cb: HudCallbacks) {
    this.toolBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('#tool-bar .tool-btn'));

    // Touch-aware control copy
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      this.controlsHint.textContent = 'Tap tile to build · Drag to pan · Pinch to zoom';
    }

    this.btnStart.addEventListener('click', () => this.cb.onStart());
    this.btnRestart.addEventListener('click', () => this.cb.onRestart());
    this.btnContinue.addEventListener('click', () => this.cb.onContinueEndless());
    this.btnContour.addEventListener('click', () => this.cb.onToggleContour());
    this.btnPause.addEventListener('click', () => this.cb.onTogglePause());
    this.btnMute.addEventListener('click', () => this.cb.onToggleMute());

    this.toolBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tool = btn.dataset.tool as ToolType;
        if (tool) this.cb.onSelectTool(tool);
      });
    });
  }

  public setReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.textContent = 'Begin Planning';
  }

  public setMuted(muted: boolean): void {
    this.btnMute.textContent = muted ? '🔇' : '🔊';
  }

  public showToast(text: string, tone: 'info' | 'good' | 'warn' = 'info'): void {
    this.eventBanner.textContent = text;
    this.eventBanner.className = `event-banner ${tone === 'info' ? '' : tone}`;
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.eventBanner.classList.add('hidden');
      this.toastTimer = null;
    }, 4200);
  }

  public update(snap: CitySnapshot, weightUpgradeCost: number): void {
    const isTitle = snap.screen === 'title';
    const isEnd = snap.screen === 'gameover' || snap.screen === 'victory';

    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudOverlay.classList.toggle('hidden', isTitle);
    this.endOverlay.classList.toggle('hidden', !isEnd);

    // Health
    this.valHealth.textContent = `${snap.health}%`;
    this.barHealth.style.width = `${Math.max(0, Math.min(100, snap.health))}%`;
    this.barHealth.classList.toggle('warn', snap.health < 60 && snap.health >= 30);
    this.barHealth.classList.toggle('crit', snap.health < 30);

    // Prosperity
    const goalText = snap.endless ? `${snap.score}` : `${snap.score}/${TARGET_PROSPERITY}`;
    this.valProsperity.textContent = goalText;
    const pct = snap.endless ? 100 : Math.min(100, (snap.score / TARGET_PROSPERITY) * 100);
    this.barProsperity.style.width = `${pct}%`;

    // Bricks & Pop
    this.valBricks.textContent = `${snap.bricks}`;
    this.valPop.textContent = `${snap.population}`;

    // Season & Monsoon timer
    this.pillSeason.classList.toggle('monsoon', snap.season === 'monsoon');
    if (snap.season === 'monsoon') {
      this.valSeason.textContent = `Monsoon Rains · Cycle ${snap.monsoonCycle}`;
      this.valMonsoonTimer.textContent = `Rains clear in ${snap.seasonTimer}s`;
    } else {
      this.valSeason.textContent = `Dry Season · Cycle ${snap.monsoonCycle}`;
      this.valMonsoonTimer.textContent = `Monsoon in ${snap.seasonTimer}s`;
    }

    // Standards
    const roman = snap.weightTier === 1 ? 'I' : snap.weightTier === 2 ? 'II' : 'III';
    this.valBrickRatio.textContent = `1:2:4 (${snap.brickCompliance}%)`;
    this.valWeightTier.textContent = `Wt Tier ${roman}`;
    this.sealCostLabel.textContent = weightUpgradeCost > 0 ? `${weightUpgradeCost}🧱` : 'Stamp';

    // Buttons state
    this.btnContour.classList.toggle('active', snap.contourOn);
    this.btnPause.textContent = snap.paused ? '▶' : '⏸';
    this.toolBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tool === snap.selectedTool);
    });
  }

  public updateInspector(tile: TileData | null, show: boolean): void {
    if (!show || !tile) {
      this.inspectorCard.classList.add('hidden');
      return;
    }
    this.inspectorCard.classList.remove('hidden');

    const names: Record<string, string> = {
      none: tile.isRiver ? 'Indus Trade Canal' : 'Open Terrace',
      residential: 'Residential Block',
      well: 'Communal Brick Well',
      drain: 'Covered Brick Drain',
      granary: 'Citadel Granary',
      wall: 'Embankment Wall',
    };

    this.inspTitle.textContent = names[tile.building] || 'City Tile';
    this.inspElev.textContent = `Elev E${tile.elevation}`;

    const rows: { k: string; v: string; cls?: string }[] = [];
    rows.push({ k: 'Grid Coords', v: `(${tile.gx}, ${tile.gy})` });

    if (tile.isRiver) {
      const siltPct = Math.round(tile.silt);
      const cls = siltPct >= 75 ? 'bad' : siltPct >= 45 ? 'warn' : 'ok';
      rows.push({ k: 'Canal Silt', v: `${siltPct}%`, cls });
      rows.push({
        k: 'Barge Flow',
        v: siltPct >= 75 ? 'Blocked! Dredge' : siltPct >= 45 ? 'Slowing' : 'Clear',
        cls,
      });
    } else {
      const slopeLabel = tile.flowDir
        ? tile.flowDir.dx > 0
          ? 'Downhill → SE'
          : tile.flowDir.dy > 0
            ? 'Downhill → SW'
            : tile.flowDir.dx < 0
              ? 'Slope → NW'
              : 'Slope → NE'
        : 'Flat Terrace';
      rows.push({ k: 'Slope Flow', v: slopeLabel });
      rows.push({
        k: 'Drainage',
        v: tile.isDrained ? 'Gravity Drained' : 'No Canal Link',
        cls: tile.isDrained ? 'ok' : 'warn',
      });
      if (tile.building === 'residential') {
        rows.push({
          k: 'Well Water',
          v: tile.hasWater ? 'Clean Supply' : 'Needs Well (≤2)',
          cls: tile.hasWater ? 'ok' : 'warn',
        });
      }
      if (tile.floodLevel > 5) {
        const f = Math.round(tile.floodLevel);
        rows.push({ k: 'Flooding', v: `${f}%`, cls: f >= 30 ? 'bad' : 'warn' });
      }
      if (tile.building !== 'none') {
        rows.push({
          k: '1:2:4 Seal',
          v: tile.stamped ? 'Verified ✓' : 'Unstamped',
          cls: tile.stamped ? 'ok' : '',
        });
      }
    }

    this.inspRows.innerHTML = rows
      .map(
        (r) =>
          `<div class="insp-row"><span class="insp-k">${r.k}</span><span class="insp-v ${r.cls ?? ''}">${r.v}</span></div>`
      )
      .join('');
  }

  public showEndScreen(outcome: 'victory' | 'gameover', snap: CitySnapshot): void {
    if (outcome === 'victory') {
      this.endTitle.textContent = 'Great Harappan Metropolis!';
      this.endSubtitle.textContent =
        'Your gravity-fed brick drains, dredged canals, and standardized stone weights made this city a jewel of Indus Valley trade.';
      this.btnContinue.style.display = 'inline-block';
    } else {
      this.endTitle.textContent = 'Lower Wards Flooded!';
      this.endSubtitle.textContent =
        'Monsoon runoff overwhelmed the city. Connect higher terraces downhill into dredged outer canals to protect your citizens.';
      this.btnContinue.style.display = 'none';
    }

    this.endStats.innerHTML = `
      <div class="end-stat-box"><span class="end-stat-k">Trade Prosperity</span><span class="end-stat-v">${snap.score}</span></div>
      <div class="end-stat-box"><span class="end-stat-k">Citizens Housed</span><span class="end-stat-v">${snap.population}</span></div>
      <div class="end-stat-box"><span class="end-stat-k">Monsoon Cycles</span><span class="end-stat-v">${snap.monsoonCycle}</span></div>
      <div class="end-stat-box"><span class="end-stat-k">Weight Standard</span><span class="end-stat-v">Tier ${snap.weightTier}</span></div>
    `;
  }
}
