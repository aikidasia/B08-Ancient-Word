import { SoundController } from '../audio/SoundController';
import {
  ERA_INFO,
  INVESTMENT_ORDER,
  INVESTMENTS,
  MONSOON_GAMBLE_COST,
  PROVINCE_BY_ID,
  PROVINCES,
  VICTORY_ACADEMIES_REQUIRED,
} from '../data/realmData';
import { RealmSimulation } from '../sim/RealmSimulation';
import { InvestmentKey, LifetimeRecords, ProvinceId } from '../types';

export class HudController {
  private sim: RealmSimulation;
  private sound: SoundController;
  private onStartNew: () => void;
  private onContinueSaved: () => void;
  private getRecords: () => LifetimeRecords;

  // DOM elements
  private topHud = document.getElementById('top-hud')!;
  private bottomBar = document.getElementById('bottom-bar')!;
  private titleModal = document.getElementById('title-modal')!;
  private monsoonModal = document.getElementById('monsoon-modal')!;
  private helpModal = document.getElementById('help-modal')!;
  private endModal = document.getElementById('end-modal')!;
  private provincePanel = document.getElementById('province-panel')!;

  private hudRevenue = document.getElementById('hud-revenue')!;
  private hudIncome = document.getElementById('hud-income')!;
  private hudStability = document.getElementById('hud-stability')!;
  private hudStabilityBar = document.getElementById('hud-stability-bar')!;
  private hudEraName = document.getElementById('hud-era-name')!;
  private hudGoalText = document.getElementById('hud-goal-text')!;
  private hudSeasonLabel = document.getElementById('hud-season-label')!;
  private hudSeasonName = document.getElementById('hud-season-name')!;

  private btnNextSeason = document.getElementById('btn-next-season') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnStartGame = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnContinueGame = document.getElementById('btn-continue-game') as HTMLButtonElement;
  private btnClosePanel = document.getElementById('btn-close-panel') as HTMLButtonElement;
  private btnMonsoonSafe = document.getElementById('btn-monsoon-safe') as HTMLButtonElement;
  private btnMonsoonGamble = document.getElementById('btn-monsoon-gamble') as HTMLButtonElement;
  private btnCloseHelp = document.getElementById('btn-close-help') as HTMLButtonElement;
  private btnRestartGame = document.getElementById('btn-restart-game') as HTMLButtonElement;

  private provRegion = document.getElementById('prov-region')!;
  private provName = document.getElementById('prov-name')!;
  private provLore = document.getElementById('prov-lore')!;
  private provStability = document.getElementById('prov-stability')!;
  private provStabDelta = document.getElementById('prov-stab-delta')!;
  private provTribute = document.getElementById('prov-tribute')!;
  private investList = document.getElementById('invest-list')!;
  private chronicleToast = document.getElementById('chronicle-toast')!;
  private mapHint = document.getElementById('map-hint')!;
  private monsoonOddsText = document.getElementById('monsoon-odds-text')!;

  private endEyebrow = document.getElementById('end-eyebrow')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private endStatYears = document.getElementById('end-stat-years')!;
  private endStatStability = document.getElementById('end-stat-stability')!;
  private endStatTribute = document.getElementById('end-stat-tribute')!;

  constructor(
    sim: RealmSimulation,
    sound: SoundController,
    opts: {
      onStartNew: () => void;
      onContinueSaved: () => void;
      getRecords: () => LifetimeRecords;
    },
  ) {
    this.sim = sim;
    this.sound = sound;
    this.onStartNew = opts.onStartNew;
    this.onContinueSaved = opts.onContinueSaved;
    this.getRecords = opts.getRecords;

    this.bindDomEvents();
    this.bindSimEvents();
    this.updateDeviceHint();
    this.syncMuteIcon();
  }

  public setHasSavedRun(hasSave: boolean): void {
    this.btnContinueGame.classList.toggle('hidden', !hasSave);
  }

  public setStartEnabled(ready: boolean): void {
    this.btnStartGame.disabled = !ready;
    this.btnContinueGame.disabled = !ready;
  }

  private updateDeviceHint(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    this.mapHint.textContent = isCoarse
      ? 'Tap a province to govern · Tap Next Season'
      : 'Click a province to govern · Keys 1–5 · Space: Next Season';
  }

  private bindDomEvents(): void {
    this.btnStartGame.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('click');
      this.onStartNew();
    });

    this.btnContinueGame.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('click');
      this.onContinueSaved();
    });

    this.btnNextSeason.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sim.nextSeason();
    });

    this.btnMute.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.toggleMute();
      this.syncMuteIcon();
    });

    this.btnHelp.addEventListener('click', () => {
      this.sound.play('click');
      this.helpModal.classList.remove('hidden');
    });

    this.btnCloseHelp.addEventListener('click', () => {
      this.sound.play('click');
      this.helpModal.classList.add('hidden');
    });

    this.btnClosePanel.addEventListener('click', () => {
      this.sound.play('click');
      this.sim.selectProvince(null);
    });

    this.btnMonsoonSafe.addEventListener('click', () => {
      this.sound.play('click');
      this.sim.resolveMonsoon(false);
    });

    this.btnMonsoonGamble.addEventListener('click', () => {
      this.sound.play('click');
      this.sim.resolveMonsoon(true);
    });

    this.btnRestartGame.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('click');
      this.endModal.classList.add('hidden');
      this.onStartNew();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', () => this.render());

    this.sim.on('invested', ({ key }) => {
      if (key === 'edicts') this.sound.play('chisel');
      else if (key === 'academy') this.sound.play('academy');
      else this.sound.play('build');
    });

    this.sim.on('seasonAdvanced', () => {
      this.sound.play('tribute');
    });

    this.sim.on('monsoonPrompt', (oddsPercent) => {
      this.renderMonsoonModal(oddsPercent);
    });

    this.sim.on('monsoonResolved', (outcome) => {
      this.monsoonModal.classList.add('hidden');
      this.sound.play(outcome.succeeded ? 'monsoon_good' : 'monsoon_harsh');
    });

    this.sim.on('chronicle', (text) => {
      this.chronicleToast.textContent = text;
    });

    this.sim.on('gameEnded', (result) => {
      this.sound.play(result === 'victory' ? 'victory' : 'defeat');
      this.renderEndModal(result);
    });
  }

  public syncMuteIcon(): void {
    const muted = this.sound.isMuted();
    this.btnMute.innerHTML = muted
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
  }

  public render(): void {
    const isPlaying = this.sim.screen === 'playing';
    const isHelpOpen = !this.helpModal.classList.contains('hidden');
    const isBlockingModal =
      this.sim.screen !== 'playing' || this.sim.monsoonPending || isHelpOpen;

    this.titleModal.classList.toggle('hidden', this.sim.screen !== 'title');
    this.topHud.classList.toggle('hidden', isBlockingModal);
    this.bottomBar.classList.toggle('hidden', isBlockingModal);

    if (this.sim.screen === 'title') {
      this.provincePanel.classList.add('hidden');
      this.monsoonModal.classList.add('hidden');
      this.endModal.classList.add('hidden');
      return;
    }

    // Top HUD stats
    const income = this.sim.getProjectedSeasonalIncome();
    this.hudRevenue.textContent = `${this.sim.revenue}`;
    this.hudIncome.textContent = `+${income}/szn`;

    const avgStab = this.sim.getAverageStability();
    this.hudStability.textContent = `${avgStab}%`;
    this.hudStabilityBar.style.width = `${avgStab}%`;
    this.hudStabilityBar.style.background =
      avgStab >= 75
        ? 'linear-gradient(90deg, #1f8a90, #5de4e8)'
        : avgStab >= 40
          ? 'linear-gradient(90deg, #e68a1e, #ffb338)'
          : 'linear-gradient(90deg, #b5382a, #e86454)';

    // Era & Objective tracker
    const eraInfo = ERA_INFO[this.sim.era];
    this.hudEraName.textContent = eraInfo.title;
    const edicts = this.sim.getTotalLevel('edicts');
    const academies = this.sim.getTotalLevel('academy');
    const stableCount = this.sim.getStableProvinceCount();
    if (this.sim.era === 1) {
      this.hudGoalText.textContent = `Goal: Edicts ${edicts}/3 · Avg Stability ${avgStab}%/62%`;
    } else if (this.sim.era === 2) {
      this.hudGoalText.textContent = `Era III Unlock: Edicts ${edicts}/4 · Avg Stability ${avgStab}%/68%`;
    } else {
      this.hudGoalText.textContent = `Golden Age: Academies ${academies}/${VICTORY_ACADEMIES_REQUIRED} · 75%+ Provinces ${stableCount}/${PROVINCES.length}`;
    }

    this.hudSeasonLabel.textContent = `Year ${this.sim.year} · Turn ${this.sim.turn}`;
    this.hudSeasonName.textContent = this.sim.getSeason();
    this.btnNextSeason.disabled = !isPlaying || this.sim.monsoonPending;

    this.chronicleToast.textContent = this.sim.lastChronicle;

    // Provincial panel (hidden during blocking modals so text never overlaps)
    if (!isBlockingModal && this.sim.selectedProvince) {
      this.renderProvincePanel(this.sim.selectedProvince);
      this.provincePanel.classList.remove('hidden');
    } else {
      this.provincePanel.classList.add('hidden');
    }

    // Monsoon modal visibility
    if (isPlaying && this.sim.monsoonPending) {
      this.renderMonsoonModal(this.sim.getMonsoonSuccessOddsPercent());
    } else {
      this.monsoonModal.classList.add('hidden');
    }
  }

  private renderProvincePanel(id: ProvinceId): void {
    const cfg = PROVINCE_BY_ID[id];
    const p = this.sim.provinces[id];
    const stabDelta = this.sim.getProvinceStabilityDelta(id);
    const tribute = this.sim.getProvinceTribute(id);

    this.provRegion.textContent = cfg.region;
    this.provName.textContent = cfg.name;
    this.provLore.textContent = cfg.lore;
    this.provStability.textContent = `${p.stability}%`;
    this.provStabDelta.textContent = `${stabDelta >= 0 ? '+' : ''}${stabDelta}/szn`;
    this.provStabDelta.className = stabDelta >= 0 ? 'delta-pos' : 'delta-neg';
    this.provTribute.textContent = `+${tribute}`;

    this.investList.innerHTML = '';
    for (const key of INVESTMENT_ORDER) {
      const def = INVESTMENTS[key];
      const lvl = p.levels[key];
      const check = this.sim.canInvest(id, key);
      const isMax = lvl >= def.maxLevel;
      const isLocked = key === 'academy' && !this.sim.isAcademyUnlocked();

      const card = document.createElement('div');
      card.className = `invest-card${key === 'academy' ? ' academy-card' : ''}${isLocked ? ' locked-card' : ''}`;

      const btnLabel = isMax
        ? 'Mastered'
        : isLocked
          ? 'Era III'
          : `${def.actionVerb} (${check.cost}g)`;

      card.innerHTML = `
        <div class="invest-top">
          <span class="invest-name">${def.name}</span>
          <span class="invest-lvl">Lv ${lvl}/${def.maxLevel}</span>
        </div>
        <div class="invest-desc">${def.description}</div>
        <div class="invest-footer">
          <span class="invest-effect">${isLocked ? 'Unlocks at Era III' : def.effectSummary}</span>
          <button type="button" class="btn ${key === 'academy' ? 'btn-teal' : 'btn-primary'} invest-btn" data-key="${key}" ${!check.ok ? 'disabled' : ''}>${btnLabel}</button>
        </div>
      `;

      const btn = card.querySelector('button')!;
      btn.addEventListener('click', () => {
        this.sound.unlockAndStartBgm();
        this.sim.invest(id, key as InvestmentKey);
      });

      this.investList.appendChild(card);
    }
  }

  private renderMonsoonModal(oddsPercent: number): void {
    const canAfford = this.sim.revenue >= MONSOON_GAMBLE_COST;
    const estBonus = 105 + this.sim.getTotalLevel('roads') * 8;
    this.monsoonOddsText.innerHTML = `Spend <strong>${MONSOON_GAMBLE_COST} Gold</strong>. Current odds: <strong>${oddsPercent}%</strong> (boosted by Roads &amp; Clinics) for a <strong>+${estBonus} Gold</strong> bumper harvest &amp; +8% Stability—or risk a flood shortage!`;
    this.btnMonsoonGamble.disabled = !canAfford;
    this.btnMonsoonGamble.textContent = canAfford
      ? `Invest ${MONSOON_GAMBLE_COST} Gold`
      : `Need ${MONSOON_GAMBLE_COST} Gold`;
    this.monsoonModal.classList.remove('hidden');
  }

  private renderEndModal(result: 'victory' | 'gameover'): void {
    const records = this.getRecords();
    const avgStab = this.sim.getAverageStability();
    this.endStatYears.textContent = `${this.sim.year}`;
    this.endStatStability.textContent = `${avgStab}%`;
    this.endStatTribute.textContent = `${this.sim.totalTribute}`;

    if (result === 'victory') {
      this.endEyebrow.textContent = `Victory · Golden Age Achieved${records.victories > 1 ? ` (${records.victories}×)` : ''}`;
      this.endTitle.textContent = 'Golden Age of Welfare & Science';
      this.endDesc.textContent =
        'From Emperor Ashoka’s sandstone Pillar Edicts and banyan-shaded highways to Gupta astronomy and the numeral Zero, your realm flourishes in peace, tolerance, and discovery!';
      this.btnRestartGame.textContent = 'Play Again';
    } else {
      this.endEyebrow.textContent = 'Imperial Fracture';
      this.endTitle.textContent = 'The Empire Fractures';
      this.endDesc.textContent =
        'Unrest overcame the provinces before clinics and tolerance decrees could unite them. Return along the Grand Trunk Road and heal Kalinga early!';
      this.btnRestartGame.textContent = 'Restart Reign';
    }

    this.endModal.classList.remove('hidden');
  }
}
