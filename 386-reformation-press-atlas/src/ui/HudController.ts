import { AtlasSimulation } from '../sim/AtlasSimulation';
import { SoundController } from '../audio/SoundController';
import { AtlasScene } from '../scenes/AtlasScene';
import { HistoricalEvent, ToolId } from '../types';
import { END_YEAR, START_YEAR, TOOLS } from '../data/atlasData';

export class HudController {
  private sim: AtlasSimulation;
  private soundCtrl: SoundController;
  private getScene: () => AtlasScene | null;

  private hudRoot: HTMLElement;
  private titleOverlay: HTMLElement;
  private eventOverlay: HTMLElement;
  private helpOverlay: HTMLElement;
  private endOverlay: HTMLElement;
  private rightColumn: HTMLElement;
  private toolbarEl: HTMLElement;
  private toolHintEl: HTMLElement;

  private lastEventId: string | null = null;
  private lastScreen: string = '';

  constructor(sim: AtlasSimulation, soundCtrl: SoundController, getScene: () => AtlasScene | null) {
    this.sim = sim;
    this.soundCtrl = soundCtrl;
    this.getScene = getScene;

    this.hudRoot = document.getElementById('hud-root')!;
    this.titleOverlay = document.getElementById('title-overlay')!;
    this.eventOverlay = document.getElementById('event-overlay')!;
    this.helpOverlay = document.getElementById('help-overlay')!;
    this.endOverlay = document.getElementById('end-overlay')!;
    this.rightColumn = document.getElementById('right-column')!;
    this.toolbarEl = document.getElementById('toolbar')!;
    this.toolHintEl = document.getElementById('tool-hint-pill')!;

    this.buildToolbar();
    this.bindControls();

    this.sim.on('stateChanged', () => this.render());
    this.sim.on('eventTriggered', () => {
      this.soundCtrl.playSfx('paper_rustle');
      this.render();
    });

    // Start collapsed on very small mobile screens so map stays uncluttered
    if (window.innerWidth <= 680 || window.innerHeight <= 460) {
      this.rightColumn.classList.add('collapsed');
    }

    this.render();
  }

  private buildToolbar(): void {
    this.toolbarEl.innerHTML = '';
    for (const tool of TOOLS) {
      const btn = document.createElement('button');
      btn.className = 'tool-btn';
      btn.dataset.tool = tool.id;
      btn.innerHTML = `
        <span class="tool-name">${tool.name}</span>
        <span class="tool-cost" data-cost-for="${tool.id}"></span>
      `;
      btn.addEventListener('click', () => {
        this.soundCtrl.unlockAndStartBgm();
        this.soundCtrl.playSfx('ui_click');
        this.sim.selectTool(tool.id);
      });
      this.toolbarEl.appendChild(btn);
    }
  }

  private bindControls(): void {
    document.getElementById('btn-start-game')?.addEventListener('click', () => {
      this.soundCtrl.unlockAndStartBgm();
      this.soundCtrl.playSfx('treaty_seal');
      this.sim.startGame();
    });

    document.getElementById('btn-restart-game')?.addEventListener('click', () => {
      this.soundCtrl.unlockAndStartBgm();
      this.soundCtrl.playSfx('paper_rustle');
      this.sim.reset('playing');
    });

    document.getElementById('btn-pause')?.addEventListener('click', () => {
      this.soundCtrl.playSfx('ui_click');
      this.sim.setPaused(!this.sim.paused);
    });

    document.getElementById('btn-speed-1')?.addEventListener('click', () => {
      this.soundCtrl.playSfx('ui_click');
      this.sim.setSpeed(1);
    });

    document.getElementById('btn-speed-2')?.addEventListener('click', () => {
      this.soundCtrl.playSfx('ui_click');
      this.sim.setSpeed(2);
    });

    document.getElementById('btn-mute')?.addEventListener('click', () => {
      const muted = this.soundCtrl.toggleMute();
      const btn = document.getElementById('btn-mute');
      if (btn) btn.textContent = muted ? '🔇' : '🔊';
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
      this.soundCtrl.playSfx('paper_rustle');
      this.helpOverlay.classList.remove('hidden');
      this.sim.setPaused(true);
    });

    document.getElementById('btn-close-help')?.addEventListener('click', () => {
      this.soundCtrl.playSfx('ui_click');
      this.helpOverlay.classList.add('hidden');
      this.sim.setPaused(false);
    });

    document.getElementById('btn-toggle-inspector')?.addEventListener('click', () => {
      this.soundCtrl.playSfx('ui_click');
      this.rightColumn.classList.toggle('collapsed');
    });

    document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
      this.soundCtrl.playSfx('ui_click');
      this.getScene()?.adjustZoom(0.16);
    });

    document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
      this.soundCtrl.playSfx('ui_click');
      this.getScene()?.adjustZoom(-0.16);
    });

    document.getElementById('btn-zoom-reset')?.addEventListener('click', () => {
      this.soundCtrl.playSfx('ui_click');
      this.getScene()?.resetCameraView();
    });

    // Keyboard shortcuts for desktop comfort
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing' || this.sim.activeEvent) return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.sim.setPaused(!this.sim.paused);
      } else if (e.key >= '1' && e.key <= '7') {
        const idx = Number(e.key) - 1;
        if (TOOLS[idx]) this.sim.selectTool(TOOLS[idx].id);
      }
    });
  }

  public render(): void {
    const snap = this.sim.getSnapshot();

    // Screen overlays
    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.hudRoot.classList.toggle('hud-hidden', snap.screen === 'title');

    if (snap.screen === 'gameover') {
      if (this.lastScreen !== 'gameover') {
        this.renderEndModal(snap);
        this.soundCtrl.playSfx(snap.victory ? 'treaty_seal' : 'embargo_bell');
      }
      this.endOverlay.classList.remove('hidden');
    } else {
      this.endOverlay.classList.add('hidden');
    }
    this.lastScreen = snap.screen;

    // Historical Event Modal
    if (snap.activeEvent) {
      if (this.lastEventId !== snap.activeEvent.id) {
        this.renderEventModal(snap.activeEvent);
        this.lastEventId = snap.activeEvent.id;
      }
      this.eventOverlay.classList.remove('hidden');
    } else {
      this.lastEventId = null;
      this.eventOverlay.classList.add('hidden');
    }

    // Top bar stats
    this.setText('hud-year', String(snap.year));
    this.setText('hud-ink', String(snap.ink));
    this.setText('hud-ducats', String(snap.ducats));
    this.setText('hud-influence', String(snap.influence));
    this.setText('hud-catholic-pct', `${snap.catholicPct}%`);
    this.setText('hud-reformed-pct', `${snap.reformedPct}%`);
    this.setText('hud-stability-pct', `${snap.stability}%`);

    const barCath = document.getElementById('bar-catholic');
    const barRef = document.getElementById('bar-reformed');
    const barStab = document.getElementById('bar-stability');
    if (barCath) barCath.style.width = `${snap.catholicPct}%`;
    if (barRef) barRef.style.width = `${snap.reformedPct}%`;
    if (barStab) {
      barStab.style.width = `${snap.stability}%`;
      barStab.classList.toggle('warn', snap.stability < 55 && snap.stability >= 30);
      barStab.classList.toggle('danger', snap.stability < 30);
    }

    // Speed buttons
    document.getElementById('btn-pause')?.classList.toggle('active', snap.paused);
    document.getElementById('btn-speed-1')?.classList.toggle('active', !snap.paused && snap.speed === 1);
    document.getElementById('btn-speed-2')?.classList.toggle('active', !snap.paused && snap.speed === 2);

    // Objective tracker
    this.setText('hud-era-progress', `${snap.year - START_YEAR} / ${END_YEAR - START_YEAR} yrs`);
    const objTreaties = document.getElementById('obj-treaties');
    if (objTreaties) {
      objTreaties.classList.toggle('done', snap.treatiesSigned >= snap.targetTreaties);
      objTreaties.querySelector('strong')!.textContent = `${snap.treatiesSigned} / ${snap.targetTreaties}`;
    }
    const objPresses = document.getElementById('obj-presses');
    if (objPresses) {
      objPresses.classList.toggle('done', snap.activePresses >= snap.targetPresses);
      objPresses.querySelector('strong')!.textContent = `${snap.activePresses} / ${snap.targetPresses}`;
    }
    const objStab = document.getElementById('obj-stability');
    if (objStab) {
      objStab.classList.toggle('done', snap.stability > 20);
      objStab.querySelector('strong')!.textContent = `${snap.stability}%`;
    }

    // Toolbar active state & costs
    const activeToolDef = TOOLS.find((t) => t.id === snap.selectedTool);
    if (activeToolDef) {
      this.toolHintEl.textContent = activeToolDef.hint;
    }

    for (const tool of TOOLS) {
      const btn = this.toolbarEl.querySelector(`[data-tool="${tool.id}"]`);
      if (btn) btn.classList.toggle('active', snap.selectedTool === tool.id);
      const costSpan = this.toolbarEl.querySelector(`[data-cost-for="${tool.id}"]`);
      if (costSpan) {
        const c = this.sim.getEffectiveCost(tool.id);
        const parts: string[] = [];
        if (c.ducats > 0) parts.push(`${c.ducats}D`);
        if (c.ink > 0) parts.push(`${c.ink}I`);
        if (c.influence > 0) parts.push(`${c.influence}Inf`);
        costSpan.textContent = parts.length > 0 ? parts.join(' · ') : 'Free';
      }
    }

    this.renderInspector();
    this.renderChronicle();
  }

  private renderInspector(): void {
    const city = this.sim.cities[this.sim.selectedCity];
    if (!city) return;

    this.setText('insp-name', city.name);
    this.setText('insp-region', city.region);

    const refPct = Math.round(city.reformedPct);
    const cathPct = 100 - refPct;
    const dominantLabel = refPct >= 50 ? `Reformed ${refPct}%` : `Catholic ${cathPct}%`;
    this.setText('insp-confession', dominantLabel);
    this.setText('insp-literacy', `${Math.round(city.literacy)}%`);
    this.setText('insp-stability', `${Math.round(city.stability)}%`);

    const inspCath = document.getElementById('insp-bar-cath');
    const inspRef = document.getElementById('insp-bar-ref');
    if (inspCath) inspCath.style.width = `${cathPct}%`;
    if (inspRef) inspRef.style.width = `${refPct}%`;

    // Status tags
    const tagsEl = document.getElementById('insp-tags');
    if (tagsEl) {
      const tags: string[] = [];
      if (city.treatySigned) {
        tags.push(`<span class="status-tag treaty">Treaty: ${city.treatyCreed === 'reformed' ? 'Reformed' : 'Catholic'}</span>`);
      }
      if (city.embargoed) {
        tags.push('<span class="status-tag embargo">Royal Embargo!</span>');
      }
      if (city.hasPress) tags.push('<span class="status-tag">Printing Press</span>');
      if (city.hasUnderground) tags.push('<span class="status-tag">Underground Press</span>');
      if (city.hasUniversity) tags.push('<span class="status-tag">University</span>');
      if (city.hasCollege) tags.push('<span class="status-tag">College</span>');
      if (city.translationLevel > 0) tags.push(`<span class="status-tag">Vernacular Lv.${city.translationLevel}</span>`);
      if (tags.length === 0) tags.push('<span class="status-tag">No Print Structures</span>');
      tagsEl.innerHTML = tags.join('');
    }

    // Quick-action buttons for the selected city
    const qaEl = document.getElementById('insp-quick-actions');
    if (qaEl) {
      const quickTools: { id: ToolId; label: string; disabled: boolean }[] = [
        { id: 'press', label: '+ Press', disabled: city.hasPress || !this.sim.canAfford('press') },
        { id: 'translation', label: '+ Translate', disabled: city.translationLevel >= 2 || !this.sim.canAfford('translation') },
        { id: 'disputation', label: 'Debate (+Inf)', disabled: city.disputationCooldown > 0 || !this.sim.canAfford('disputation') },
        { id: 'underground', label: city.embargoed ? 'Break Embargo' : '+ Underground', disabled: !this.sim.canAfford('underground') },
        { id: 'college', label: '+ College', disabled: !this.sim.canAfford('college') },
        { id: 'treaty', label: 'Seal Treaty', disabled: city.treatySigned || !this.sim.canAfford('treaty') },
      ];

      qaEl.innerHTML = '';
      for (const qt of quickTools) {
        const btn = document.createElement('button');
        btn.className = 'btn-quick';
        btn.textContent = qt.label;
        btn.disabled = qt.disabled;
        btn.addEventListener('click', () => {
          this.soundCtrl.unlockAndStartBgm();
          this.sim.applyTool(qt.id, city.id);
        });
        qaEl.appendChild(btn);
      }
    }
  }

  private renderChronicle(): void {
    const listEl = document.getElementById('chronicle-list');
    if (!listEl) return;
    listEl.innerHTML = this.sim.logs
      .slice(0, 5)
      .map(
        (entry) =>
          `<div class="log-entry ${entry.kind}"><span class="log-year">${entry.year}</span>${entry.text}</div>`
      )
      .join('');
  }

  private renderEventModal(ev: HistoricalEvent): void {
    this.setText('event-year-pill', `Year ${ev.year} • Historical Dispatch`);
    this.setText('event-title', ev.title);
    this.setText('event-body', ev.description);

    const choicesEl = document.getElementById('event-choices');
    if (!choicesEl) return;
    choicesEl.innerHTML = '';

    ev.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.className = 'btn-choice';
      btn.innerHTML = `
        <span class="choice-title">${choice.label}</span>
        <span class="choice-effect">${choice.effectText}</span>
      `;
      btn.addEventListener('click', () => {
        this.soundCtrl.playSfx('ink_stamp');
        this.sim.chooseEvent(idx);
      });
      choicesEl.appendChild(btn);
    });
  }

  private renderEndModal(snap: ReturnType<AtlasSimulation['getSnapshot']>): void {
    this.setText('end-badge', snap.victory ? `${snap.year} • Peace of Augsburg` : `${snap.year} • Era Concluded`);
    this.setText('end-title', snap.victory ? 'Continental Settlement Achieved' : 'Fragile Borders in 1555');
    this.setText('end-body', snap.endReason);

    const summaryEl = document.getElementById('end-summary');
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="summary-stat"><div class="label">Treaties Sealed</div><div class="value">${snap.treatiesSigned} / 10</div></div>
        <div class="summary-stat"><div class="label">Active Print Hubs</div><div class="value">${snap.activePresses}</div></div>
        <div class="summary-stat"><div class="label">Confessional Map</div><div class="value">${snap.catholicPct}% C · ${snap.reformedPct}% R</div></div>
        <div class="summary-stat"><div class="label">Political Stability</div><div class="value">${snap.stability}%</div></div>
      `;
    }
  }

  private setText(id: string, value: string): void {
    const el = document.getElementById(id);
    if (el && el.textContent !== value) {
      el.textContent = value;
    }
  }
}
