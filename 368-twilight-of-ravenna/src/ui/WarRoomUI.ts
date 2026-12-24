import { PROVINCE_ORDER } from '../data/provinces';
import type { WarRoomAudio } from '../systems/audio';
import type { ImperialSimulation } from '../systems/simulation';
import type { ImperialState, TaxLevel } from '../types';

export class WarRoomUI {
  private readonly sim: ImperialSimulation;
  private readonly audio: WarRoomAudio;

  // Root panels
  private readonly topHud = document.getElementById('top-hud')!;
  private readonly mainWorkspace = document.getElementById('main-workspace')!;
  private readonly titleOverlay = document.getElementById('title-overlay')!;
  private readonly guideOverlay = document.getElementById('guide-overlay')!;
  private readonly crisisOverlay = document.getElementById('crisis-overlay')!;
  private readonly gameoverOverlay = document.getElementById('gameover-overlay')!;

  // Top HUD elements
  private readonly hudSeason = document.getElementById('hud-season')!;
  private readonly hudTurn = document.getElementById('hud-turn')!;
  private readonly valTreasury = document.getElementById('val-treasury')!;
  private readonly barTreasury = document.getElementById('bar-treasury')!;
  private readonly gaugeTreasury = document.getElementById('gauge-treasury')!;
  private readonly valSilver = document.getElementById('val-silver')!;
  private readonly barSilver = document.getElementById('bar-silver')!;
  private readonly gaugeSilver = document.getElementById('gauge-silver')!;
  private readonly valInflation = document.getElementById('val-inflation')!;
  private readonly barInflation = document.getElementById('bar-inflation')!;
  private readonly gaugeInflation = document.getElementById('gauge-inflation')!;
  private readonly valStability = document.getElementById('val-stability')!;
  private readonly barStability = document.getElementById('bar-stability')!;
  private readonly gaugeStability = document.getElementById('gauge-stability')!;
  private readonly btnMute = document.getElementById('btn-mute')!;

  // Inspector elements
  private readonly mapTicker = document.getElementById('map-ticker')!;
  private readonly inspName = document.getElementById('insp-name')!;
  private readonly inspSub = document.getElementById('insp-sub')!;
  private readonly inspStatus = document.getElementById('insp-status')!;
  private readonly inspLoyalty = document.getElementById('insp-loyalty')!;
  private readonly inspLoyaltyBar = document.getElementById('insp-loyalty-bar')!;
  private readonly inspThreat = document.getElementById('insp-threat')!;
  private readonly inspThreatBar = document.getElementById('insp-threat-bar')!;
  private readonly inspTaxYield = document.getElementById('insp-tax-yield')!;
  private readonly inspEcon = document.getElementById('insp-econ')!;
  private readonly loyalControls = document.getElementById('loyal-controls')!;
  private readonly rebelControls = document.getElementById('rebel-controls')!;
  private readonly taxButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.tax-btn'));
  private readonly btnReinforce = document.getElementById('act-reinforce') as HTMLButtonElement;
  private readonly btnBribe = document.getElementById('act-bribe') as HTMLButtonElement;
  private readonly btnReconquer = document.getElementById('act-reconquer') as HTMLButtonElement;
  private readonly btnRebelBribe = document.getElementById('act-rebel-bribe') as HTMLButtonElement;
  private readonly btnSubvert = document.getElementById('act-subvert') as HTMLButtonElement;
  private readonly btnDebase = document.getElementById('act-debase') as HTMLButtonElement;
  private readonly btnMercenaries = document.getElementById('act-mercenaries') as HTMLButtonElement;
  private readonly btnAdvance = document.getElementById('btn-advance') as HTMLButtonElement;
  private readonly netPreview = document.getElementById('net-preview')!;

  // Crisis modal elements
  private readonly crisisKicker = document.getElementById('crisis-kicker')!;
  private readonly crisisTitle = document.getElementById('crisis-title')!;
  private readonly crisisBody = document.getElementById('crisis-body')!;
  private readonly crisisChoices = document.getElementById('crisis-choices')!;

  // End screen elements
  private readonly endSeal = document.getElementById('end-seal') as HTMLImageElement;
  private readonly endKicker = document.getElementById('end-kicker')!;
  private readonly endTitle = document.getElementById('end-title')!;
  private readonly endDesc = document.getElementById('end-desc')!;
  private readonly sumSeasons = document.getElementById('sum-seasons')!;
  private readonly sumProvinces = document.getElementById('sum-provinces')!;
  private readonly sumSilver = document.getElementById('sum-silver')!;
  private readonly sumScore = document.getElementById('sum-score')!;

  private lastCrisisId: string | null = null;

  constructor(sim: ImperialSimulation, audio: WarRoomAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindEvents();
    this.sim.on('stateChanged', (s) => this.render(s));
    this.sim.on('sound', (key) => this.audio.playSfx(key));
    this.render(this.sim.state);
  }

  private bindEvents(): void {
    const unlock = () => void this.audio.initAndUnlock();

    document.getElementById('btn-start')!.addEventListener('click', () => {
      unlock();
      this.sim.startGame();
    });

    document.getElementById('btn-title-guide')!.addEventListener('click', () => {
      unlock();
      this.audio.playSfx('parchment');
      this.guideOverlay.classList.add('visible');
    });

    document.getElementById('btn-guide')!.addEventListener('click', () => {
      unlock();
      this.audio.playSfx('parchment');
      this.guideOverlay.classList.add('visible');
    });

    document.getElementById('btn-close-guide')!.addEventListener('click', () => {
      this.audio.playSfx('wax_click');
      this.guideOverlay.classList.remove('visible');
    });

    this.btnMute.addEventListener('click', () => {
      unlock();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '✕' : '♪';
    });

    for (const btn of this.taxButtons) {
      btn.addEventListener('click', () => {
        unlock();
        const level = btn.dataset.tax as TaxLevel;
        this.sim.setTaxLevel(this.sim.state.selectedProvince, level);
      });
    }

    this.btnReinforce.addEventListener('click', () => {
      unlock();
      this.sim.reinforceGarrison(this.sim.state.selectedProvince);
    });

    this.btnBribe.addEventListener('click', () => {
      unlock();
      this.sim.bribeFrontier(this.sim.state.selectedProvince);
    });

    this.btnReconquer.addEventListener('click', () => {
      unlock();
      this.sim.reconquerProvince(this.sim.state.selectedProvince);
    });

    this.btnRebelBribe.addEventListener('click', () => {
      unlock();
      this.sim.bribeRebels(this.sim.state.selectedProvince);
    });

    this.btnSubvert.addEventListener('click', () => {
      unlock();
      this.sim.subvertGarrison(this.sim.state.selectedProvince);
    });

    this.btnDebase.addEventListener('click', () => {
      unlock();
      this.sim.debaseCoinage();
    });

    this.btnMercenaries.addEventListener('click', () => {
      unlock();
      this.sim.recruitMercenaries();
    });

    this.btnAdvance.addEventListener('click', () => {
      unlock();
      this.sim.advanceSeason();
    });

    document.getElementById('btn-restart')!.addEventListener('click', () => {
      unlock();
      this.sim.restart();
    });

    // Keyboard shortcuts for desktop accessibility
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.guideOverlay.classList.contains('visible')) {
        this.guideOverlay.classList.remove('visible');
      }
    });
  }

  public render(state: ImperialState): void {
    const isPlaying = state.screen === 'playing';
    this.titleOverlay.classList.toggle('visible', state.screen === 'title');
    this.topHud.classList.toggle('visible', isPlaying || state.screen === 'gameover');
    this.mainWorkspace.classList.toggle('visible', isPlaying);
    this.gameoverOverlay.classList.toggle('visible', state.screen === 'gameover');

    // Update top gauges
    this.hudSeason.textContent = `${state.seasonName} ${state.year} AD`;
    this.hudTurn.textContent = `Season ${Math.min(state.seasonIndex + 1, state.maxSeasons)} of ${state.maxSeasons}`;

    this.valTreasury.textContent = `${state.treasury} Solidi`;
    const treasPct = Math.min(100, Math.max(0, (state.treasury / 320) * 100));
    this.barTreasury.style.width = `${treasPct}%`;
    this.barTreasury.style.backgroundColor =
      state.treasury < 50 ? '#C83E3F' : state.treasury < 110 ? '#C98A2C' : '#D4AF37';
    this.gaugeTreasury.classList.toggle('danger', state.treasury < 50);

    this.valSilver.textContent = `${state.silverContent}%`;
    this.barSilver.style.width = `${state.silverContent}%`;
    this.barSilver.style.backgroundColor =
      state.silverContent < 40 ? '#C83E3F' : state.silverContent < 60 ? '#C98A2C' : '#D9DDE3';
    this.gaugeSilver.classList.toggle('danger', state.silverContent < 40);

    this.valInflation.textContent = `${state.inflation}%`;
    this.barInflation.style.width = `${state.inflation}%`;
    this.barInflation.style.backgroundColor =
      state.inflation >= 60 ? '#C83E3F' : state.inflation >= 40 ? '#C98A2C' : '#59B387';
    this.gaugeInflation.classList.toggle('danger', state.inflation >= 60);

    this.valStability.textContent = `${state.stability}%`;
    this.barStability.style.width = `${state.stability}%`;
    this.barStability.style.backgroundColor =
      state.stability <= 30 ? '#C83E3F' : state.stability <= 55 ? '#C98A2C' : '#59B387';
    this.gaugeStability.classList.toggle('danger', state.stability <= 30);

    // Update ticker
    this.mapTicker.textContent = state.lastMessage;
    this.mapTicker.classList.toggle('alert', state.lastMessageAlert);

    // Update selected province inspector
    const p = state.provinces[state.selectedProvince];
    this.inspName.textContent = p.name;
    this.inspSub.textContent = p.subtitle;

    this.inspStatus.textContent = p.seceded ? 'Rebel Secession' : 'Imperial Loyal';
    this.inspStatus.className = `status-pill ${p.seceded ? 'rebel' : 'loyal'}`;

    this.inspLoyalty.textContent = `${p.loyalty}%`;
    this.inspLoyaltyBar.style.width = `${p.loyalty}%`;
    this.inspLoyaltyBar.style.backgroundColor =
      p.loyalty <= 25 ? '#C83E3F' : p.loyalty <= 55 ? '#C98A2C' : '#59B387';

    this.inspThreat.textContent = `${p.threat}%`;
    this.inspThreatBar.style.width = `${p.threat}%`;
    this.inspThreatBar.style.backgroundColor =
      p.threat >= 65 ? '#C83E3F' : p.threat >= 40 ? '#C98A2C' : '#59B387';

    const yieldVal = this.sim.getProvinceTaxYield(p);
    this.inspTaxYield.textContent = p.seceded
      ? 'Tax Cut Off (Rebel)'
      : `Est. Tax: +${yieldVal} Solidi`;

    const econLabels = { coinage: 'Coinage', strained: 'Strained', barter: 'Barter (-65%)' };
    this.inspEcon.textContent = econLabels[p.economicState];
    this.inspEcon.className = `econ-tag ${p.economicState}`;

    this.loyalControls.style.display = p.seceded ? 'none' : 'block';
    this.rebelControls.style.display = p.seceded ? 'block' : 'none';

    for (const btn of this.taxButtons) {
      btn.classList.toggle('active', btn.dataset.tax === p.taxLevel);
    }

    const locked = Boolean(state.activeCrisis);
    this.btnReinforce.disabled = locked || p.reinforcedThisSeason || state.treasury < 45;
    this.btnBribe.disabled = locked || p.bribedThisSeason || state.treasury < 55;
    this.btnReconquer.disabled = locked || state.treasury < 85;
    this.btnRebelBribe.disabled = locked || state.treasury < 70;
    this.btnSubvert.disabled = locked || state.treasury < 40;
    this.btnDebase.disabled = locked || state.debasedThisSeason || state.silverContent <= 15;
    this.btnMercenaries.disabled = locked || state.mercenariesThisSeason || state.treasury < 25;
    this.btnAdvance.disabled = locked;

    const proj = this.sim.getProjectedNetIncome();
    const sign = proj.net >= 0 ? '+' : '';
    this.netPreview.textContent = `${sign}${proj.net} Sol.`;
    this.netPreview.className = `net-preview ${proj.net >= 0 ? 'pos' : 'neg'}`;

    // Crisis modal
    if (state.activeCrisis && isPlaying) {
      this.crisisOverlay.classList.add('visible');
      if (this.lastCrisisId !== state.activeCrisis.id) {
        this.lastCrisisId = state.activeCrisis.id;
        this.crisisKicker.textContent = `Imperial Dispatch • ${state.seasonName} ${state.year} AD`;
        this.crisisTitle.textContent = state.activeCrisis.title;
        this.crisisBody.textContent = state.activeCrisis.description;
        this.crisisChoices.innerHTML = '';
        state.activeCrisis.choices.forEach((choice, idx) => {
          const btn = document.createElement('button');
          btn.className = 'choice-btn';
          btn.innerHTML = `<span class="choice-label">${choice.label}</span><span class="choice-fx">${choice.effectSummary}</span>`;
          btn.addEventListener('click', () => this.sim.chooseCrisis(idx));
          this.crisisChoices.appendChild(btn);
        });
      }
    } else {
      this.lastCrisisId = null;
      this.crisisOverlay.classList.remove('visible');
    }

    // End screen
    if (state.screen === 'gameover') {
      const held = PROVINCE_ORDER.filter((id) => !state.provinces[id].seceded).length;
      this.endSeal.src = state.victory
        ? 'assets/sprites/imperial_eagle.png'
        : 'assets/sprites/rebel_standard.png';
      this.endKicker.textContent = state.victory
        ? 'Western Empire Preserved'
        : 'Collapse of the West';
      this.endTitle.textContent = state.victory
        ? 'Ravenna Endures'
        : 'Twilight Falls on the West';
      this.endDesc.textContent = state.endReason;
      this.sumSeasons.textContent = `${state.seasonIndex} / ${state.maxSeasons}`;
      this.sumProvinces.textContent = `${held} / 6`;
      this.sumSilver.textContent = `${state.silverContent}%`;
      this.sumScore.textContent = `${state.score}`;
    }
  }
}
