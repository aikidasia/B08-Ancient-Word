import { STATIONS, SUPPLY_OFFERS, UPGRADE_COSTS } from './config';
import { WorkshopAudio } from './audio';
import { WorkshopSim } from './simulation';
import { StationId, WorkshopState } from './types';

export class WorkshopUI {
  private sim: WorkshopSim;
  private audio: WorkshopAudio;
  private lastRenderedStation: StationId | null = null;
  private lastControlSignature = '';
  private waveBannerTimer = 0;

  // DOM refs
  private titleOverlay = document.getElementById('title-overlay')!;
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private valFlorins = document.getElementById('val-florins')!;
  private valBookCost = document.getElementById('val-bookcost')!;
  private valSupplies = document.getElementById('val-supplies')!;
  private valType = document.getElementById('val-type')!;
  private valLiteracy = document.getElementById('val-literacy')!;
  private valSuspicion = document.getElementById('val-suspicion')!;
  private valDate = document.getElementById('val-date')!;

  private tutorialRibbon = document.getElementById('tutorial-ribbon')!;
  private inspectorRibbon = document.getElementById('inspector-ribbon')!;
  private waveRibbon = document.getElementById('wave-ribbon')!;

  private stationName = document.getElementById('station-name')!;
  private stationDesc = document.getElementById('station-desc')!;
  private stationControls = document.getElementById('station-controls')!;
  private pressGaugeWrap = document.getElementById('press-gauge-wrap')!;
  private pressGaugeFill = document.getElementById('press-gauge-fill')!;
  private pressGaugeLabel = document.getElementById('press-gauge-label')!;

  private mapModal = document.getElementById('map-modal')!;
  private mapCost = document.getElementById('map-cost')!;
  private mapEff = document.getElementById('map-eff')!;
  private mapBooks = document.getElementById('map-books')!;
  private mapLit = document.getElementById('map-lit')!;

  private helpModal = document.getElementById('help-modal')!;
  private endModal = document.getElementById('end-modal')!;
  private endTitle = document.getElementById('end-title')!;
  private endBody = document.getElementById('end-body')!;
  private btnMute = document.getElementById('btn-mute')!;

  private navChips: HTMLButtonElement[] = [];

  constructor(sim: WorkshopSim, audio: WorkshopAudio) {
    this.sim = sim;
    this.audio = audio;
    this.navChips = Array.from(document.querySelectorAll<HTMLButtonElement>('.nav-chip'));
    this.bindEvents();
    this.sync(sim.state);
  }

  private bindEvents(): void {
    document.getElementById('btn-start')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx('click');
      this.sim.startGame();
    });

    document.getElementById('btn-map')!.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.sim.toggleMap();
    });
    document.getElementById('btn-close-map')!.addEventListener('click', () => {
      this.sim.toggleMap(false);
    });

    document.getElementById('btn-help')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.helpModal.classList.toggle('open');
    });
    document.getElementById('btn-close-help')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.helpModal.classList.remove('open');
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Sound';
    });

    document.getElementById('btn-continue')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.endModal.classList.remove('open');
      this.sim.state.screen = 'playing';
      this.sim.emit('screenChange', 'playing');
    });
    document.getElementById('btn-restart')!.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.endModal.classList.remove('open');
      this.sim.reset(true);
    });

    for (const chip of this.navChips) {
      chip.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        const st = chip.dataset.station as StationId;
        this.sim.walkToStation(st);
      });
    }

    this.sim.on('stateChange', (s: WorkshopState) => this.sync(s));
    this.sim.on('screenChange', (screen: string) => {
      if (screen === 'victory') {
        this.endTitle.textContent = 'European Mass Literacy Achieved!';
        const s = this.sim.state;
        this.endBody.innerHTML =
          `Meister Kaspar's Mainz workshop transformed Europe in just <b>${s.week} weeks</b>!<br/>` +
          `Per-book cost plunged from <b>120 fl.</b> to <b>${s.bookCost} fl.</b>, ` +
          `with <b>${s.booksPrinted}</b> books printed and <b>${s.europeLiteracy}%</b> average European literacy.`;
        this.endModal.classList.add('open');
      } else {
        this.endModal.classList.remove('open');
      }
      this.sync(this.sim.state);
    });

    this.sim.on('inspectorEvent', (ev: { type: string; message: string }) => {
      if (ev.type === 'gone' || !ev.message) {
        this.inspectorRibbon.classList.remove('show');
      } else {
        this.inspectorRibbon.textContent = ev.message;
        this.inspectorRibbon.classList.add('show');
      }
    });

    this.sim.on('waveArrived', (msg: string) => {
      this.waveRibbon.textContent = msg;
      this.waveRibbon.classList.add('show');
      this.waveBannerTimer = 4.2;
    });
  }

  public tick(dt: number): void {
    if (this.waveBannerTimer > 0) {
      this.waveBannerTimer -= dt;
      if (this.waveBannerTimer <= 0) {
        this.waveRibbon.classList.remove('show');
      }
    }
  }

  public sync(s: WorkshopState): void {
    const playing = s.screen === 'playing' || s.screen === 'victory';
    this.titleOverlay.classList.toggle('hidden', s.screen !== 'title');
    this.hudTop.classList.toggle('visible', playing);
    this.hudBottom.classList.toggle('visible', playing);
    this.mapModal.classList.toggle('open', s.mapOpen && playing);

    this.valFlorins.textContent = `${s.florins} fl.`;
    this.valBookCost.textContent = `${s.bookCost} fl.`;
    this.valBookCost.classList.toggle('cost-low', s.bookCost <= 40);

    this.valSupplies.textContent = `${s.metal} / ${s.paper} / ${s.ink}`;
    this.valSupplies.classList.toggle('warn', s.metal < 8 || s.paper < 4 || s.ink < 3);

    const frameText = s.lockedFrame
      ? `${s.lockedFrame === 'latin' ? 'Latin' : 'Vernac.'} (${s.frameDurability})`
      : 'None';
    this.valType.textContent = `${s.sorts} / ${frameText}`;

    this.valLiteracy.textContent = `${s.europeLiteracy}%`;
    this.valSuspicion.textContent = `${Math.round(s.suspicion)}%`;
    this.valSuspicion.classList.toggle('warn', s.suspicion >= 45);

    const year = 1450 + Math.floor((s.week - 1) / 52);
    const wk = ((s.week - 1) % 52) + 1;
    this.valDate.textContent = `${year} Wk ${wk}`;

    // Map summary stats
    if (s.mapOpen) {
      this.mapCost.textContent = `120 fl. -> ${s.bookCost} fl.`;
      this.mapEff.textContent = `${s.efficiency.toFixed(1)}x`;
      this.mapBooks.textContent = `${s.booksPrinted} (${s.vernacularPrinted} Vernac.)`;
      this.mapLit.textContent = `${s.europeLiteracy}% / 75% Goal`;
    }

    // Tutorial guided prompt ribbon
    const tutorialPrompts = [
      'Step 1: At the Type Foundry, click "Cast Letter Sorts" to pour molten lead-tin-antimony.',
      'Step 2: Move right to the Composing Desk and lock a Latin or Vernacular type frame.',
      'Step 3: Walk to the Oak Screw Press and hold "Pull Press Bar" (or Space) into the gold zone!',
      'Step 4: Open "Europe Map (M)" to watch your books lower prices & ripple literacy across cities!',
    ];
    if (playing && s.tutorialStep < tutorialPrompts.length) {
      this.tutorialRibbon.textContent = tutorialPrompts[s.tutorialStep];
      this.tutorialRibbon.classList.add('show');
    } else {
      this.tutorialRibbon.classList.remove('show');
    }

    // Active nav chip
    const activeSt = s.player.activeStation;
    for (const chip of this.navChips) {
      chip.classList.toggle('current', chip.dataset.station === activeSt);
    }

    // Press gauge
    const isPress = activeSt === 'press';
    this.pressGaugeWrap.classList.toggle('show', isPress);
    if (isPress) {
      this.pressGaugeFill.style.width = `${Math.round(s.pressPull.charge * 100)}%`;
      this.pressGaugeLabel.textContent = s.pressPull.holding
        ? s.pressPull.charge >= 0.65 && s.pressPull.charge <= 0.89
          ? 'RELEASE!'
          : 'Pulling...'
        : s.lockedFrame
        ? 'Hold Bar'
        : 'No Frame';
    }

    // Rebuild station controls only when station or key availability changes
    const sig = [
      activeSt,
      s.metal >= 8,
      s.sorts >= 10,
      s.paper >= 4,
      s.ink >= 1,
      s.lockedFrame ?? 'none',
      s.selectedEdition,
      s.apprentice.status,
      s.hiddenBlocks,
      s.upgrades.castingMold,
      s.upgrades.oilInk,
      s.upgrades.oakScrew,
      s.florins >= 10,
      s.florins >= 18,
      s.florins >= 45,
      s.florins >= 70,
    ].join('|');

    if (activeSt !== this.lastRenderedStation || sig !== this.lastControlSignature) {
      this.lastRenderedStation = activeSt;
      this.lastControlSignature = sig;
      this.renderStationControls(s, activeSt);
    }
  }

  private renderStationControls(s: WorkshopState, stationId: StationId): void {
    const cfg = STATIONS.find((st) => st.id === stationId)!;
    this.stationName.textContent = cfg.name;
    this.stationDesc.textContent = cfg.desc;
    this.stationControls.innerHTML = '';

    const addBtn = (
      label: string,
      cls: string,
      disabled: boolean,
      onClick: () => void
    ): HTMLButtonElement => {
      const b = document.createElement('button');
      b.className = `woodcut-btn ${cls}`.trim();
      b.textContent = label;
      b.disabled = disabled;
      b.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        onClick();
      });
      this.stationControls.appendChild(b);
      return b;
    };

    if (stationId === 'foundry') {
      const yieldAmt = 12 + s.upgrades.castingMold * 4;
      addBtn(`Cast Letter Sorts (-8 Metal -> +${yieldAmt})`, 'primary', s.metal < 8, () =>
        this.sim.castSorts()
      );
      const lv = s.upgrades.castingMold;
      if (lv < UPGRADE_COSTS.castingMold.length) {
        const cost = UPGRADE_COSTS.castingMold[lv];
        addBtn(`Upgrade Hand-Mold Lv.${lv + 1} (${cost} fl.)`, 'gold', s.florins < cost, () =>
          this.sim.buyUpgrade('castingMold')
        );
      }
    } else if (stationId === 'composing') {
      addBtn(
        'Latin Scholarly (+44 fl., Safe)',
        s.selectedEdition === 'latin' ? 'active' : '',
        false,
        () => this.sim.setEdition('latin')
      );
      addBtn(
        'Vernacular Handbook (High Literacy!)',
        s.selectedEdition === 'vernacular' ? 'active' : '',
        false,
        () => this.sim.setEdition('vernacular')
      );
      addBtn(
        `Lock ${s.selectedEdition === 'latin' ? 'Latin' : 'Vernacular'} Frame (-10 Sorts)`,
        'primary',
        s.sorts < 10,
        () => this.sim.lockFrame(s.selectedEdition)
      );
      const lv = s.upgrades.oilInk;
      if (lv < UPGRADE_COSTS.oilInk.length) {
        const cost = UPGRADE_COSTS.oilInk[lv];
        addBtn(`Oil-Based Ink Lv.${lv + 1} (${cost} fl.)`, 'gold', s.florins < cost, () =>
          this.sim.buyUpgrade('oilInk')
        );
      }
    } else if (stationId === 'press') {
      const pullBtn = document.createElement('button');
      pullBtn.className = 'woodcut-btn primary';
      pullBtn.textContent = 'Hold to Pull Press Bar (Space)';
      pullBtn.disabled = !s.lockedFrame || s.paper < 4 || s.ink < 1;
      const startPull = (e: Event) => {
        e.preventDefault();
        this.audio.unlockAndStartBgm();
        this.sim.startPressPull();
      };
      const endPull = (e: Event) => {
        e.preventDefault();
        this.sim.releasePressPull(false);
      };
      pullBtn.addEventListener('pointerdown', startPull);
      pullBtn.addEventListener('pointerup', endPull);
      pullBtn.addEventListener('pointerleave', () => {
        if (this.sim.state.pressPull.holding) this.sim.releasePressPull(false);
      });
      this.stationControls.appendChild(pullBtn);

      const lv = s.upgrades.oakScrew;
      if (lv < UPGRADE_COSTS.oakScrew.length) {
        const cost = UPGRADE_COSTS.oakScrew[lv];
        addBtn(`Upgrade Oak Screw Lv.${lv + 1} (${cost} fl.)`, 'gold', s.florins < cost, () =>
          this.sim.buyUpgrade('oakScrew')
        );
      }
    } else if (stationId === 'supplies') {
      const busy = s.apprentice.status !== 'idle';
      (['metal', 'paper', 'ink'] as const).forEach((key) => {
        const offer = SUPPLY_OFFERS[key];
        addBtn(
          busy
            ? `Apprentice ${s.apprentice.status}...`
            : `Trade ${offer.label} (${offer.cost} fl. -> +${offer.amount})`,
          'primary',
          busy || s.florins < offer.cost,
          () => this.sim.dispatchApprentice(key)
        );
      });
    } else if (stationId === 'hiding') {
      const freeLatin = s.latinPrinted >= 6;
      addBtn(
        freeLatin ? 'Mix in Latin Folios (Free, -38% Suspicion)' : 'Mix in Latin Folios (10 fl., -38% Susp.)',
        'primary',
        s.suspicion <= 0 || (!freeLatin && s.florins < 10),
        () => this.sim.mixInLatin()
      );
      addBtn(
        s.hiddenBlocks ? 'Unhide Vernacular Type Blocks' : 'Hide Type Blocks in Drawer (-48% Susp.)',
        s.hiddenBlocks ? 'gold' : '',
        false,
        () => this.sim.toggleHideBlocks()
      );
    }
  }
}
