import { COURT_CASES } from '../data/cases';
import { getLawsByCategory } from '../data/laws';
import type {
  CourtCase,
  GameStateSnapshot,
  LawCategory,
  RulingOption,
  SocialClass,
} from '../types';
import type { CourtAudio } from '../audio';
import type { CourtroomScene } from '../scenes/CourtroomScene';

const INITIAL_STABILITY = 75;
const INITIAL_MERCHANT = 70;
const INITIAL_CONSISTENCY = 70;

function clampMeter(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

function classBadgeCss(cls: SocialClass): string {
  if (cls === 'Awilu') return 'class-badge class-awilu';
  if (cls === 'Mushkenu') return 'class-badge class-mushkenu';
  return 'class-badge class-wardu';
}

function classDisplayLabel(cls: SocialClass): string {
  if (cls === 'Awilu') return 'Awilu · Noble';
  if (cls === 'Mushkenu') return 'Mushkenu · Commoner';
  return 'Wardu · Enslaved';
}

function meterColor(val: number): string {
  if (val >= 60) return '#3ca367';
  if (val >= 30) return '#d48c2c';
  return '#c93b3b';
}

export class CourtUI {
  private readonly scene: CourtroomScene;
  private readonly audio: CourtAudio;

  public state: GameStateSnapshot;

  // DOM Elements
  private titleOverlay = document.getElementById('title-overlay') as HTMLDivElement;
  private btnBegin = document.getElementById('btn-begin') as HTMLButtonElement;
  private hudBar = document.getElementById('hud-bar') as HTMLElement;
  private hudCasePill = document.getElementById('hud-case-pill') as HTMLDivElement;
  private workspace = document.getElementById('court-workspace') as HTMLElement;
  private stageCaption = document.getElementById('stage-caption') as HTMLDivElement;

  private valStability = document.getElementById('val-stability') as HTMLSpanElement;
  private barStability = document.getElementById('bar-stability') as HTMLDivElement;
  private valMerchant = document.getElementById('val-merchant') as HTMLSpanElement;
  private barMerchant = document.getElementById('bar-merchant') as HTMLDivElement;
  private valConsistency = document.getElementById('val-consistency') as HTMLSpanElement;
  private barConsistency = document.getElementById('bar-consistency') as HTMLDivElement;

  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnToggleStele = document.getElementById('btn-toggle-stele') as HTMLButtonElement;
  private stelePanel = document.getElementById('stele-panel') as HTMLElement;
  private steleTabs = document.getElementById('stele-tabs') as HTMLDivElement;
  private steleLaws = document.getElementById('stele-laws') as HTMLDivElement;

  private caseTitle = document.getElementById('case-title') as HTMLHeadingElement;
  private caseCategory = document.getElementById('case-category') as HTMLSpanElement;
  private caseSummary = document.getElementById('case-summary') as HTMLParagraphElement;
  private plaintiffName = document.getElementById('plaintiff-name') as HTMLDivElement;
  private plaintiffClass = document.getElementById('plaintiff-class') as HTMLSpanElement;
  private plaintiffQuote = document.getElementById('plaintiff-quote') as HTMLParagraphElement;
  private defendantName = document.getElementById('defendant-name') as HTMLDivElement;
  private defendantClass = document.getElementById('defendant-class') as HTMLSpanElement;
  private defendantQuote = document.getElementById('defendant-quote') as HTMLParagraphElement;
  private rulingsList = document.getElementById('rulings-list') as HTMLDivElement;

  private verdictModal = document.getElementById('verdict-modal') as HTMLDivElement;
  private verdictBanner = document.getElementById('verdict-banner') as HTMLDivElement;
  private verdictHeading = document.getElementById('verdict-heading') as HTMLHeadingElement;
  private verdictText = document.getElementById('verdict-text') as HTMLParagraphElement;
  private verdictStatute = document.getElementById('verdict-statute') as HTMLDivElement;
  private verdictDeltas = document.getElementById('verdict-deltas') as HTMLDivElement;
  private btnNextCase = document.getElementById('btn-next-case') as HTMLButtonElement;

  private summaryModal = document.getElementById('summary-modal') as HTMLDivElement;
  private summaryBanner = document.getElementById('summary-banner') as HTMLDivElement;
  private summaryHeading = document.getElementById('summary-heading') as HTMLHeadingElement;
  private summaryGrade = document.getElementById('summary-grade') as HTMLParagraphElement;
  private sumStability = document.getElementById('sum-stability') as HTMLDivElement;
  private sumMerchant = document.getElementById('sum-merchant') as HTMLDivElement;
  private sumConsistency = document.getElementById('sum-consistency') as HTMLDivElement;
  private summaryTakeaway = document.getElementById('summary-takeaway') as HTMLDivElement;
  private btnRetry = document.getElementById('btn-retry') as HTMLButtonElement;

  private sceneReady = false;

  constructor(scene: CourtroomScene, audio: CourtAudio) {
    this.scene = scene;
    this.audio = audio;

    this.state = this.createInitialState();
    this.bindEvents();
    this.renderSteleCategory('Property');
    this.syncMuteButton();
  }

  private createInitialState(): GameStateSnapshot {
    return {
      screen: 'title',
      score: 0,
      lives: 1,
      caseIndex: 0,
      totalCases: COURT_CASES.length,
      exactRulings: 0,
      arbitraryRulings: 0,
      awaitingNext: false,
      meters: {
        stability: INITIAL_STABILITY,
        merchantTrust: INITIAL_MERCHANT,
        consistency: INITIAL_CONSISTENCY,
      },
      player: {
        role: 'Royal Babylonian Magistrate',
        activeCategory: 'Property',
      },
    };
  }

  public markSceneReady(): void {
    this.sceneReady = true;
    this.btnBegin.disabled = false;
    this.btnBegin.textContent = 'Begin Court';
  }

  public startCourt(): void {
    if (!this.sceneReady) return;
    this.audio.unlockAndStartBgm();
    this.audio.playSfx('seal_stamp', 0.8);

    this.state = this.createInitialState();
    this.state.screen = 'playing';

    this.titleOverlay.classList.add('hidden');
    this.summaryModal.classList.remove('visible');
    this.verdictModal.classList.remove('visible');
    this.hudBar.classList.add('visible');
    this.workspace.classList.add('visible');

    this.updateMetersUI();
    this.loadCase(0);
  }

  public restart(): void {
    this.startCourt();
  }

  public selectRuling(optionIndex: number): void {
    if (this.state.screen !== 'playing' || this.state.awaitingNext) return;
    const currentCase = COURT_CASES[this.state.caseIndex];
    if (!currentCase) return;
    const option = currentCase.options[optionIndex];
    if (!option) return;

    this.state.awaitingNext = true;
    this.stelePanel.classList.remove('mobile-open');

    // Disable buttons immediately
    const buttons = this.rulingsList.querySelectorAll('button');
    buttons.forEach((b) => (b.disabled = true));

    // Apply meter changes
    this.state.meters.stability = clampMeter(this.state.meters.stability + option.deltaStability);
    this.state.meters.merchantTrust = clampMeter(
      this.state.meters.merchantTrust + option.deltaMerchant
    );
    this.state.meters.consistency = clampMeter(
      this.state.meters.consistency + option.deltaConsistency
    );

    if (option.outcomeType === 'exact') {
      this.state.exactRulings += 1;
      this.state.score += 150;
      this.audio.playSfx('seal_stamp', 0.75);
      this.audio.playSfx('correct_ruling', 0.85);
    } else if (option.outcomeType === 'arbitrary') {
      this.state.arbitraryRulings += 1;
      this.audio.playSfx('unrest', 0.9);
    } else {
      this.state.score += 40;
      this.audio.playSfx('wrong_class', 0.85);
    }

    this.scene.playRulingEffect(option.outcomeType);
    this.updateMetersUI();
    this.showVerdictModal(currentCase, option);
  }

  public nextCase(): void {
    if (this.state.screen !== 'playing' || !this.state.awaitingNext) return;
    this.audio.playSfx('tablet_tap', 0.75);
    this.verdictModal.classList.remove('visible');
    this.state.awaitingNext = false;

    if (this.state.meters.stability <= 0) {
      this.state.lives = 0;
      this.showEndSummary(true);
      return;
    }

    const nextIdx = this.state.caseIndex + 1;
    if (nextIdx >= COURT_CASES.length) {
      this.showEndSummary(false);
      return;
    }

    this.loadCase(nextIdx);
  }

  private loadCase(index: number): void {
    this.state.caseIndex = index;
    const c = COURT_CASES[index];
    this.hudCasePill.textContent = `Case ${index + 1} / ${COURT_CASES.length}`;
    this.caseTitle.textContent = c.title;
    this.caseCategory.textContent = c.category;
    this.caseSummary.textContent = c.summary;

    this.plaintiffName.textContent = `${c.plaintiff.name} (${c.plaintiff.occupation})`;
    this.plaintiffClass.className = classBadgeCss(c.plaintiff.socialClass);
    this.plaintiffClass.textContent = classDisplayLabel(c.plaintiff.socialClass);
    this.plaintiffQuote.textContent = c.plaintiff.testimony;

    this.defendantName.textContent = `${c.defendant.name} (${c.defendant.occupation})`;
    this.defendantClass.className = classBadgeCss(c.defendant.socialClass);
    this.defendantClass.textContent = classDisplayLabel(c.defendant.socialClass);
    this.defendantQuote.textContent = c.defendant.testimony;

    this.stageCaption.textContent = `${c.plaintiff.name} (${c.plaintiff.socialClass}) vs. ${c.defendant.name} (${c.defendant.socialClass}) — Consult the ${c.category} Stele`;

    // Render 4 ruling choice buttons
    this.rulingsList.innerHTML = '';
    c.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ruling-btn';
      btn.innerHTML = `<span class="ruling-num">${idx + 1}</span><span>${opt.text}</span>`;
      btn.addEventListener('click', () => this.selectRuling(idx));
      this.rulingsList.appendChild(btn);
    });

    // Update Phaser courtroom characters
    this.scene.setLitigants(c.plaintiff.spriteKey, c.defendant.spriteKey);
  }

  private showVerdictModal(c: CourtCase, opt: RulingOption): void {
    this.verdictHeading.textContent = opt.headline;
    this.verdictText.textContent = opt.feedback;
    this.verdictStatute.textContent = `Basalt Stele Reference — ${c.relevantLawExcerpt}`;

    if (opt.outcomeType === 'exact') {
      this.verdictBanner.className = 'verdict-banner banner-exact';
      this.verdictBanner.textContent = `Code Followed (${c.relevantLawCode})`;
    } else if (opt.outcomeType === 'arbitrary') {
      this.verdictBanner.className = 'verdict-banner banner-unrest';
      this.verdictBanner.textContent = 'Public Unrest Triggered!';
    } else {
      this.verdictBanner.className = 'verdict-banner banner-warn';
      this.verdictBanner.textContent = `Check Statute ${c.relevantLawCode}`;
    }

    const deltas = [
      { label: 'Civic Stability', val: opt.deltaStability },
      { label: 'Merchant Trust', val: opt.deltaMerchant },
      { label: 'Statutory Consistency', val: opt.deltaConsistency },
    ];
    this.verdictDeltas.innerHTML = deltas
      .map((d) => {
        const cls = d.val > 0 ? 'delta-pos' : d.val < 0 ? 'delta-neg' : 'delta-zero';
        const sign = d.val > 0 ? '+' : '';
        return `<span class="delta-pill ${cls}">${d.label} ${sign}${d.val}</span>`;
      })
      .join('');

    if (this.state.meters.stability <= 0) {
      this.btnNextCase.textContent = 'Face the Royal Council';
    } else if (this.state.caseIndex + 1 >= COURT_CASES.length) {
      this.btnNextCase.textContent = 'View Final Verdict';
    } else {
      this.btnNextCase.textContent = 'Next Case';
    }

    this.verdictModal.classList.add('visible');
  }

  private showEndSummary(removedFromOffice: boolean): void {
    this.state.screen = 'gameover';
    this.scene.hideLitigants();

    const { stability, merchantTrust, consistency } = this.state.meters;
    const avg = Math.round((stability + merchantTrust + consistency) / 3);
    this.state.score += avg * 3;

    this.sumStability.textContent = String(stability);
    this.sumMerchant.textContent = String(merchantTrust);
    this.sumConsistency.textContent = String(consistency);

    if (removedFromOffice) {
      this.summaryBanner.className = 'verdict-banner banner-unrest';
      this.summaryBanner.textContent = 'Removed From Office';
      this.summaryHeading.textContent = 'Public Unrest Overwhelms the Court';
      this.summaryGrade.textContent = `Civic Stability fell to 0 after ${this.state.exactRulings} exact rulings. Arbitrary or inconsistent rulings caused Babylon’s citizens and merchants to lose faith in the court.`;
    } else {
      let rank = 'Junior Scribe';
      if (this.state.exactRulings >= 6 && avg >= 75) {
        rank = 'Chief Magistrate of Babylon';
      } else if (this.state.exactRulings >= 4 && avg >= 55) {
        rank = 'Royal Seal Adjudicator';
      }
      this.summaryBanner.className = 'verdict-banner banner-exact';
      this.summaryBanner.textContent = `Rank: ${rank}`;
      this.summaryHeading.textContent = 'Magistrate’s Final Verdict';
      this.summaryGrade.textContent = `You upheld the written Code of Hammurabi in ${this.state.exactRulings} of ${COURT_CASES.length} disputes (Score: ${this.state.score}).`;
    }

    this.summaryTakeaway.textContent =
      'Historical Takeaway: Carved onto a public black basalt stele around 1750 BCE, the Code of Hammurabi established predictable, written laws so magistrates could not rule arbitrarily—while also revealing how social class (Awilu, Mushkenu, Wardu) and proportionality shaped ancient Babylonian justice.';

    this.summaryModal.classList.add('visible');
  }

  private updateMetersUI(): void {
    const { stability, merchantTrust, consistency } = this.state.meters;

    this.valStability.textContent = String(stability);
    this.barStability.style.width = `${stability}%`;
    this.barStability.style.backgroundColor = meterColor(stability);

    this.valMerchant.textContent = String(merchantTrust);
    this.barMerchant.style.width = `${merchantTrust}%`;
    this.barMerchant.style.backgroundColor = meterColor(merchantTrust);

    this.valConsistency.textContent = String(consistency);
    this.barConsistency.style.width = `${consistency}%`;
    this.barConsistency.style.backgroundColor = meterColor(consistency);
  }

  private renderSteleCategory(category: LawCategory): void {
    this.state.player.activeCategory = category;

    const tabs = this.steleTabs.querySelectorAll<HTMLButtonElement>('.stele-tab');
    tabs.forEach((tab) => {
      const isActive = tab.dataset.cat === category;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    const laws = getLawsByCategory(category);
    this.steleLaws.innerHTML = laws
      .map(
        (law) => `
      <article class="law-card">
        <div class="law-head">
          <span class="law-code">${law.code}</span>
          <span class="law-name">${law.title}</span>
        </div>
        <p class="law-text">${law.text}</p>
        <p class="law-note">Key Principle: ${law.principle}</p>
      </article>`
      )
      .join('');
  }

  private syncMuteButton(): void {
    const muted = this.audio.isMuted();
    this.btnMute.textContent = muted ? 'Sound Off' : 'Sound On';
  }

  private bindEvents(): void {
    this.btnBegin.addEventListener('click', () => this.startCourt());
    this.btnNextCase.addEventListener('click', () => this.nextCase());
    this.btnRetry.addEventListener('click', () => this.restart());

    this.btnMute.addEventListener('click', () => {
      this.audio.toggleMute();
      this.syncMuteButton();
    });

    this.btnToggleStele.addEventListener('click', () => {
      this.audio.playSfx('stele_chisel', 0.65);
      this.stelePanel.classList.toggle('mobile-open');
    });

    this.steleTabs.addEventListener('click', (ev) => {
      const target = (ev.target as HTMLElement).closest<HTMLButtonElement>('.stele-tab');
      if (!target) return;
      const cat = target.dataset.cat as LawCategory | undefined;
      if (!cat) return;
      this.audio.playSfx('stele_chisel', 0.7);
      this.scene.pulseStele();
      this.renderSteleCategory(cat);
    });

    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'm' || ev.key === 'M') {
        this.audio.toggleMute();
        this.syncMuteButton();
        return;
      }

      if (this.state.screen === 'title' && (ev.key === 'Enter' || ev.key === ' ')) {
        ev.preventDefault();
        this.startCourt();
        return;
      }

      if (this.state.screen === 'playing') {
        if (this.state.awaitingNext && (ev.key === 'Enter' || ev.key === ' ')) {
          ev.preventDefault();
          this.nextCase();
          return;
        }
        if (!this.state.awaitingNext) {
          const num = parseInt(ev.key, 10);
          if (num >= 1 && num <= 4) {
            this.selectRuling(num - 1);
          }
        }
      } else if (this.state.screen === 'gameover' && (ev.key === 'Enter' || ev.key === ' ')) {
        ev.preventDefault();
        this.restart();
      }
    });
  }
}
