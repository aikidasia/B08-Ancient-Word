import { GameAudio } from '../audio';
import { Simulation } from '../simulation';
import { MilpaPlot, SimSnapshot } from '../types';
import { CalendarWheel } from './CalendarWheel';

export class HudController {
  private sim: Simulation;
  private audio: GameAudio;
  private calendarWheel: CalendarWheel;
  private onStartOrRestart: () => void;

  private hudLayer = document.getElementById('hud-layer')!;
  private titleModal = document.getElementById('title-modal')!;
  private helpModal = document.getElementById('help-modal')!;
  private endModal = document.getElementById('end-modal')!;
  private polityDrawer = document.getElementById('polity-drawer')!;

  private popEl = document.getElementById('hud-pop')!;
  private foodEl = document.getElementById('hud-food')!;
  private waterEl = document.getElementById('hud-water')!;
  private soilEl = document.getElementById('hud-soil')!;
  private jadeEl = document.getElementById('hud-jade')!;

  private seasonBanner = document.getElementById('season-banner')!;
  private seasonText = document.getElementById('season-text')!;
  private yearGoalText = document.getElementById('year-goal-text')!;
  private toastEl = document.getElementById('toast-msg')!;

  private calYearEl = document.getElementById('cal-year')!;
  private calDateEl = document.getElementById('cal-date')!;
  private calForecastEl = document.getElementById('cal-forecast')!;

  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnS1 = document.getElementById('btn-s1') as HTMLButtonElement;
  private btnS2 = document.getElementById('btn-s2') as HTMLButtonElement;
  private btnS4 = document.getElementById('btn-s4') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnPolities = document.getElementById('btn-polities') as HTMLButtonElement;

  private inspTitle = document.getElementById('insp-title')!;
  private inspBadge = document.getElementById('insp-badge')!;
  private inspDesc = document.getElementById('insp-desc')!;
  private inspMeters = document.getElementById('insp-meters')!;
  private inspActions = document.getElementById('insp-actions')!;

  private polityList = document.getElementById('polity-list')!;

  private toastTimer: number | null = null;
  private lastInspectorSig = '';
  private lastPolitySig = '';

  constructor(sim: Simulation, audio: GameAudio, onStartOrRestart: () => void) {
    this.sim = sim;
    this.audio = audio;
    this.onStartOrRestart = onStartOrRestart;
    this.calendarWheel = new CalendarWheel(document.getElementById('calendar-svg-wrap')!);
    this.bindControls();
  }

  private bindControls(): void {
    document.getElementById('btn-start-game')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('harvest');
      this.sim.reset('playing');
      this.titleModal.classList.add('hidden');
      this.endModal.classList.add('hidden');
      this.hudLayer.classList.remove('hidden');
      this.onStartOrRestart();
      this.render(this.sim.getSnapshot(), true);
    });

    document.getElementById('btn-restart')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('harvest');
      this.sim.reset('playing');
      this.endModal.classList.add('hidden');
      this.hudLayer.classList.remove('hidden');
      this.onStartOrRestart();
      this.render(this.sim.getSnapshot(), true);
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.paused = true;
      this.helpModal.classList.remove('hidden');
      this.render(this.sim.getSnapshot(), true);
    });

    document.getElementById('btn-close-help')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.helpModal.classList.add('hidden');
      this.sim.paused = false;
      this.render(this.sim.getSnapshot(), true);
    });

    this.btnPolities.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.polityDrawer.classList.toggle('open');
      this.btnPolities.classList.toggle('btn-active', this.polityDrawer.classList.contains('open'));
      this.lastPolitySig = '';
      this.render(this.sim.getSnapshot(), true);
    });

    document.getElementById('btn-close-polities')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.polityDrawer.classList.remove('open');
      this.btnPolities.classList.remove('btn-active');
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'SFX On';
    });

    this.btnPause.addEventListener('click', () => {
      this.sim.togglePause();
      this.render(this.sim.getSnapshot(), true);
    });

    this.btnS1.addEventListener('click', () => {
      this.sim.setSpeed(1);
      this.render(this.sim.getSnapshot(), true);
    });
    this.btnS2.addEventListener('click', () => {
      this.sim.setSpeed(2);
      this.render(this.sim.getSnapshot(), true);
    });
    this.btnS4.addEventListener('click', () => {
      this.sim.setSpeed(4);
      this.render(this.sim.getSnapshot(), true);
    });
  }

  public showToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('visible');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, 3600);
  }

  public showEndScreen(snap: SimSnapshot): void {
    const isWin = snap.screen === 'victory';
    document.getElementById('end-badge')!.textContent = isWin ? '5-Year Cycle Complete' : 'Urban Collapse';
    document.getElementById('end-title')!.textContent = isWin ? 'Sunstone City Thrives!' : 'City-State Abandoned';
    document.getElementById('end-desc')!.textContent = snap.endReason;
    document.getElementById('end-pop')!.textContent = `${snap.population}`;
    document.getElementById('end-days')!.textContent = `${snap.calendar.totalDay}`;
    document.getElementById('end-score')!.textContent = `${snap.score}`;
    this.polityDrawer.classList.remove('open');
    this.endModal.classList.remove('hidden');
  }

  public syncScreenVisibility(snap: SimSnapshot): void {
    if (snap.screen === 'title') {
      this.titleModal.classList.remove('hidden');
      this.hudLayer.classList.add('hidden');
      this.endModal.classList.add('hidden');
    } else if (snap.screen === 'playing') {
      this.titleModal.classList.add('hidden');
      this.hudLayer.classList.remove('hidden');
      this.endModal.classList.add('hidden');
    } else {
      this.hudLayer.classList.remove('hidden');
      this.showEndScreen(snap);
    }
  }

  public render(snap: SimSnapshot, force = false): void {
    const totalWater = snap.reservoirWater + snap.chultunWater;
    const totalCap = snap.reservoirCapacity + snap.chultunCapacity;
    const waterPct = totalWater / Math.max(1, totalCap);

    // Top HUD stats
    this.popEl.textContent = `${snap.population}`;
    this.popEl.className = `stat-value ${snap.population < 75 ? 'danger' : snap.population > 210 ? 'good' : ''}`;

    this.foodEl.textContent = `${snap.food}`;
    this.foodEl.className = `stat-value ${snap.food < 45 ? 'danger' : snap.food < 110 ? 'warn' : ''}`;

    this.waterEl.textContent = `${totalWater} / ${totalCap}`;
    this.waterEl.className = `stat-value ${waterPct < 0.2 ? 'danger' : waterPct < 0.42 ? 'warn' : 'good'}`;

    this.soilEl.textContent = `${snap.avgSoilHealth}%`;
    this.soilEl.className = `stat-value ${snap.avgSoilHealth < 45 ? 'danger' : snap.avgSoilHealth < 70 ? 'warn' : 'good'}`;

    this.jadeEl.textContent = `${snap.jadePrestige}`;

    // Season banner
    const cal = snap.calendar;
    this.seasonBanner.className = 'season-banner';
    let seasonBadge = cal.seasonLabel;
    if (cal.droughtSeverity === 'severe') {
      this.seasonBanner.classList.add('drought');
      seasonBadge = `🔥 SEVERE DROUGHT (${cal.seasonLabel})`;
    } else if (cal.droughtSeverity === 'mild') {
      this.seasonBanner.classList.add('drought');
      seasonBadge = `⚠️ Dry Spell (${cal.seasonLabel})`;
    } else if (cal.isZenith) {
      this.seasonBanner.classList.add('zenith');
      seasonBadge = `☀️ Zenith Sun Alignment · ${cal.seasonLabel}`;
    } else if (cal.season !== 'dry') {
      this.seasonBanner.classList.add('rainy');
      seasonBadge = `🌧️ ${cal.seasonLabel}`;
    } else {
      seasonBadge = `☀️ ${cal.seasonLabel}`;
    }
    this.seasonText.textContent = seasonBadge;
    this.yearGoalText.textContent = `Year ${Math.min(5, cal.year)} / 5`;

    // Calendar Wheel & Info
    this.calendarWheel.update(cal);
    this.calYearEl.textContent = `YEAR ${Math.min(5, cal.year)} · DAY ${cal.dayOfYear + 1} / 365`;
    this.calDateEl.textContent = `${cal.tzolkinNumber} ${cal.tzolkinDayName} · ${cal.haabDay} ${cal.haabMonthName}`;
    this.calForecastEl.textContent = cal.forecastText;

    // Speed Buttons
    this.btnPause.textContent = snap.paused ? 'Play' : '||';
    this.btnPause.classList.toggle('btn-gold', snap.paused);
    this.btnS1.classList.toggle('btn-primary', !snap.paused && snap.speed === 1);
    this.btnS2.classList.toggle('btn-primary', !snap.paused && snap.speed === 2);
    this.btnS4.classList.toggle('btn-primary', !snap.paused && snap.speed === 4);

    // Context Inspector
    this.renderInspector(snap, force);

    // Polity Drawer (only rebuild DOM when open and values change)
    if (this.polityDrawer.classList.contains('open')) {
      this.renderPolities(snap, force);
    }
  }

  private renderInspector(snap: SimSnapshot, force: boolean): void {
    const sel = snap.selection;
    let sig = `${sel.kind}:${snap.food >= 35}:${snap.food >= 18}:${snap.food >= 12}:${snap.divertRunoff}:${snap.waterRationing}:${snap.dredgeCooldownDays > 0}`;
    if (sel.kind === 'plot') {
      const p = snap.plots[sel.id];
      sig += `:${p.id}:${p.state}:${Math.round(p.soilFertility)}:${Math.round(p.growth)}:${Math.round(p.fallowProgress)}`;
    } else if (sel.kind === 'reservoir') {
      sig += `:${snap.reservoirWater}:${snap.reservoirCapacity}`;
    } else if (sel.kind === 'chultun') {
      sig += `:${sel.index}:${snap.chultunWater}:${snap.chultunCapacity}`;
    }

    if (!force && sig === this.lastInspectorSig) return;
    this.lastInspectorSig = sig;

    this.inspMeters.innerHTML = '';
    this.inspActions.innerHTML = '';

    if (sel.kind === 'observatory') {
      this.inspTitle.textContent = 'Sunstone Observatory';
      this.inspBadge.textContent = snap.calendar.isZenith ? 'Zenith Active!' : 'City Heart';
      this.inspDesc.textContent =
        'Track solar zeniths and direct limestone plaza runoff into underground chultunes to endure multi-year droughts.';
      this.addMeter('Chultunes', snap.chultunWater, snap.chultunCapacity, '#48b8d0');
      this.addActionBtn(
        snap.divertRunoff ? 'Runoff → Chultunes (ON)' : 'Divert Plaza Runoff',
        snap.divertRunoff ? 'btn-active' : 'btn-primary',
        () => {
          this.sim.toggleDivertRunoff();
          this.render(this.sim.getSnapshot(), true);
        }
      );
      this.addActionBtn(
        snap.waterRationing ? 'Rationing (ON)' : 'Water Rationing',
        snap.waterRationing ? 'btn-gold' : '',
        () => {
          this.sim.toggleWaterRationing();
          this.render(this.sim.getSnapshot(), true);
        }
      );
      return;
    }

    if (sel.kind === 'reservoir') {
      const pct = Math.round((snap.reservoirWater / Math.max(1, snap.reservoirCapacity)) * 100);
      this.inspTitle.textContent = 'Limestone Reservoir';
      this.inspBadge.textContent = `${pct}% Full`;
      this.inspDesc.textContent =
        'Open-air stepped basin. Dredging removes monsoon silt and expands capacity, best done before or during rains.';
      this.addMeter('Stored', snap.reservoirWater, snap.reservoirCapacity, pct < 25 ? '#e05a47' : '#48b8d0');
      const dredgeLabel =
        snap.dredgeCooldownDays > 0
          ? `Dredging (${snap.dredgeCooldownDays}d)`
          : snap.reservoirCapacity >= 1000
          ? 'Max Capacity'
          : 'Dredge (18 Food)';
      this.addActionBtn(
        dredgeLabel,
        'btn-primary',
        () => {
          this.sim.dredgeReservoir();
          this.render(this.sim.getSnapshot(), true);
        },
        snap.dredgeCooldownDays > 0 || snap.food < 18 || snap.reservoirCapacity >= 1000
      );
      this.addActionBtn(
        snap.waterRationing ? 'Rationing (ON)' : 'Ration Water',
        snap.waterRationing ? 'btn-gold' : '',
        () => {
          this.sim.toggleWaterRationing();
          this.render(this.sim.getSnapshot(), true);
        }
      );
      return;
    }

    if (sel.kind === 'chultun') {
      const pct = Math.round((snap.chultunWater / Math.max(1, snap.chultunCapacity)) * 100);
      this.inspTitle.textContent = `Underground Chultun #${sel.index + 1}`;
      this.inspBadge.textContent = `${pct}% Sealed`;
      this.inspDesc.textContent =
        'Carved subterranean limestone cistern. Sealed from tropical sun so stored water never evaporates during droughts.';
      this.addMeter('Cisterns', snap.chultunWater, snap.chultunCapacity, '#38c99a');
      this.addActionBtn(
        snap.divertRunoff ? 'Plaza Runoff: ON' : 'Divert Plaza Runoff',
        snap.divertRunoff ? 'btn-active' : 'btn-primary',
        () => {
          this.sim.toggleDivertRunoff();
          this.render(this.sim.getSnapshot(), true);
        }
      );
      return;
    }

    // Selected Milpa Plot
    const plot: MilpaPlot = snap.plots[sel.id];
    const stateLabels: Record<MilpaPlot['state'], string> = {
      forest: 'Dense Forest',
      cleared: 'Cleared Soil',
      growing: 'Growing Milpa',
      harvestable: 'Ready to Harvest!',
      fallow: 'Fallow Resting',
    };
    this.inspTitle.textContent = plot.name;
    this.inspBadge.textContent = stateLabels[plot.state];

    if (plot.state === 'forest') {
      this.inspDesc.textContent =
        'Mature rainforest canopy. Clearing burns brush into nutrient-rich ash (+14% Soil Fertility).';
    } else if (plot.state === 'cleared') {
      this.inspDesc.textContent =
        plot.consecutiveCrops >= 1
          ? 'Recently harvested! Leave Fallow to regenerate soil, or replant at the cost of soil fertility.'
          : 'Ash-fertilized soil ready for maize, beans, and squash. Best planted during Rainy Season or Zenith!';
    } else if (plot.state === 'growing') {
      this.inspDesc.textContent = plot.zenithBlessed
        ? 'Zenith-blessed maize, beans, and squash thriving (+20% bonus yield upon harvest).'
        : 'Maize stalks support bean vines while squash leaves shade the soil.';
    } else if (plot.state === 'harvestable') {
      this.inspDesc.textContent = 'Golden maize ears and ripe squash are ready! Harvest now to fill city granaries.';
    } else {
      this.inspDesc.textContent =
        'Resting forest-garden regenerating humus and young saplings. Soil fertility recovers each day.';
    }

    const fertColor = plot.soilFertility < 45 ? '#e05a47' : plot.soilFertility < 72 ? '#e68a2e' : '#38c99a';
    this.addMeter('Soil', Math.round(plot.soilFertility), 100, fertColor, '%');
    if (plot.state === 'growing') {
      this.addMeter('Growth', Math.round(plot.growth), 100, '#f2c14e', '%');
    } else if (plot.state === 'fallow') {
      this.addMeter('Regrowth', Math.round(plot.fallowProgress), 100, '#7ee081', '%');
    }

    if (plot.state === 'forest') {
      this.addActionBtn('Clear & Ash-Fertilize', 'btn-primary', () => {
        this.sim.clearPlot(plot.id);
        this.render(this.sim.getSnapshot(), true);
      });
    } else if (plot.state === 'cleared') {
      this.addActionBtn(
        'Plant Milpa (12 Food)',
        'btn-primary',
        () => {
          this.sim.plantPlot(plot.id);
          this.render(this.sim.getSnapshot(), true);
        },
        snap.food < 12
      );
      this.addActionBtn('Leave Fallow', '', () => {
        this.sim.leavePlotFallow(plot.id);
        this.render(this.sim.getSnapshot(), true);
      });
    } else if (plot.state === 'harvestable') {
      this.addActionBtn('Harvest Maize', 'btn-gold', () => {
        this.sim.harvestPlot(plot.id);
        this.render(this.sim.getSnapshot(), true);
      });
    } else if (plot.state === 'fallow') {
      this.addActionBtn('Clear Early', '', () => {
        this.sim.clearPlot(plot.id);
        this.render(this.sim.getSnapshot(), true);
      });
    }
  }

  private addMeter(label: string, val: number, max: number, color: string, suffix = ''): void {
    const pct = Math.max(0, Math.min(100, (val / Math.max(1, max)) * 100));
    const row = document.createElement('div');
    row.className = 'meter-row';
    row.innerHTML = `
      <span style="min-width:54px;color:var(--text-muted);">${label}</span>
      <div class="meter-bar"><div class="meter-fill" style="width:${pct.toFixed(1)}%;background:${color};"></div></div>
      <span style="min-width:52px;text-align:right;font-weight:700;">${val}${suffix || `/${max}`}</span>
    `;
    this.inspMeters.appendChild(row);
  }

  private addActionBtn(label: string, extraClass: string, onClick: () => void, disabled = false): void {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn btn-sm ${extraClass}`.trim();
    btn.textContent = label;
    btn.disabled = disabled;
    btn.addEventListener('click', onClick);
    this.inspActions.appendChild(btn);
  }

  private renderPolities(snap: SimSnapshot, force: boolean): void {
    const sig = snap.polities
      .map((p) => `${p.id}:${Math.round(p.trust)}:${p.importDaysLeft}`)
      .join('|') + `|f${snap.food >= 35}|j${snap.jadePrestige}`;
    if (!force && sig === this.lastPolitySig) return;
    this.lastPolitySig = sig;

    this.polityList.innerHTML = '';
    for (const p of snap.polities) {
      const trust = Math.round(p.trust);
      let statusLabel = 'Friendly';
      let statusColor = '#f2c14e';
      if (trust >= 65) {
        statusLabel = 'Allied (Imports Active)';
        statusColor = '#38c99a';
      } else if (trust < 30) {
        statusLabel = 'Broken (Halted)';
        statusColor = '#e05a47';
      }

      const card = document.createElement('div');
      card.className = 'polity-card';
      card.innerHTML = `
        <div class="polity-top">
          <span class="polity-name">${p.name}</span>
          <span class="polity-status" style="color:${statusColor};">${statusLabel}</span>
        </div>
        <div class="polity-meta">${p.specialty} · Caravan in ${p.importDaysLeft}d</div>
        <div class="meter-row">
          <span style="color:var(--text-muted);">Trust</span>
          <div class="meter-bar"><div class="meter-fill" style="width:${trust}%;background:${statusColor};"></div></div>
          <span style="font-weight:700;">${trust}%</span>
        </div>
        <div class="polity-btns"></div>
      `;

      const btnWrap = card.querySelector('.polity-btns')!;
      const maizeBtn = document.createElement('button');
      maizeBtn.type = 'button';
      maizeBtn.className = 'btn btn-sm btn-primary';
      maizeBtn.textContent = 'Trade 35 Maize (+18)';
      maizeBtn.disabled = snap.food < 35;
      maizeBtn.addEventListener('click', () => {
        this.sim.tradeMaizeWithPolity(p.id);
        this.render(this.sim.getSnapshot(), true);
      });

      const jadeBtn = document.createElement('button');
      jadeBtn.type = 'button';
      jadeBtn.className = 'btn btn-sm btn-gold';
      jadeBtn.textContent = 'Jade Gift (+28)';
      jadeBtn.disabled = snap.jadePrestige < 1;
      jadeBtn.addEventListener('click', () => {
        this.sim.sendJadeGift(p.id);
        this.render(this.sim.getSnapshot(), true);
      });

      btnWrap.appendChild(maizeBtn);
      btnWrap.appendChild(jadeBtn);
      this.polityList.appendChild(card);
    }
  }
}
