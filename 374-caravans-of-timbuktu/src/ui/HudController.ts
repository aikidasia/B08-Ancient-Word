import { ECONOMY, MANUSCRIPTS } from '../config';
import type { GameAudio } from '../audio';
import type { CaravanSimulation } from '../simulation';
import type { GameStateSnapshot, TaxLevel } from '../types';

export class HudController {
  private sim: CaravanSimulation;
  private audio: GameAudio;

  private elTreasury = document.getElementById('hud-treasury')!;
  private elSalt = document.getElementById('hud-salt')!;
  private elGold = document.getElementById('hud-gold')!;
  private elPrestigeVal = document.getElementById('hud-prestige-val')!;
  private elPrestigeBar = document.getElementById('hud-prestige-bar')!;
  private elCairoLabel = document.getElementById('hud-cairo-label')!;
  private elCairoVal = document.getElementById('hud-cairo-val')!;
  private elCairoBar = document.getElementById('hud-cairo-bar')!;
  private elCairoPill = document.getElementById('cairo-meter-pill')!;
  private elYear = document.getElementById('hud-year')!;

  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private btnSalt = document.getElementById('btn-dispatch-salt') as HTMLButtonElement;
  private subSalt = document.getElementById('sub-dispatch-salt')!;
  private btnBarter = document.getElementById('btn-dispatch-barter') as HTMLButtonElement;
  private subBarter = document.getElementById('sub-dispatch-barter')!;
  private btnCairo = document.getElementById('btn-dispatch-cairo') as HTMLButtonElement;
  private subCairo = document.getElementById('sub-dispatch-cairo')!;

  private btnSankore = document.getElementById('btn-sankore') as HTMLButtonElement;
  private subSankore = document.getElementById('sub-sankore')!;
  private sankoreDrawer = document.getElementById('sankore-drawer')!;
  private sankoreList = document.getElementById('sankore-list')!;
  private btnCloseSankore = document.getElementById('btn-close-sankore') as HTMLButtonElement;

  private eventBanner = document.getElementById('event-banner')!;
  private eventBannerIcon = document.getElementById('event-banner-icon')!;
  private eventBannerText = document.getElementById('event-banner-text')!;

  private hudRoot = document.getElementById('hud-root')!;
  private titleModal = document.getElementById('title-modal')!;
  private btnStartGame = document.getElementById('btn-start-game') as HTMLButtonElement;
  private helpModal = document.getElementById('help-modal')!;
  private btnCloseHelp = document.getElementById('btn-close-help') as HTMLButtonElement;

  private endModal = document.getElementById('end-modal')!;
  private endEyebrow = document.getElementById('end-eyebrow')!;
  private endTitle = document.getElementById('end-title')!;
  private endSummary = document.getElementById('end-summary')!;
  private endStatTreasury = document.getElementById('end-stat-treasury')!;
  private endStatTexts = document.getElementById('end-stat-texts')!;
  private endStatCaravans = document.getElementById('end-stat-caravans')!;
  private endStatYear = document.getElementById('end-stat-year')!;
  private btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

  private taxButtons: HTMLButtonElement[] = Array.from(
    document.querySelectorAll<HTMLButtonElement>('.tax-btn'),
  );

  constructor(sim: CaravanSimulation, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindEvents();
    this.render(this.sim.getSnapshot());
  }

  private bindEvents(): void {
    const unlockAudio = () => this.audio.unlockAndStartBgm();

    this.btnStartGame.addEventListener('click', () => {
      unlockAudio();
      this.audio.playSfx('click');
      this.sim.startGame();
    });

    this.btnPlayAgain.addEventListener('click', () => {
      unlockAudio();
      this.audio.playSfx('click');
      this.sankoreDrawer.classList.remove('open');
      this.sim.restart();
    });

    this.btnRestart.addEventListener('click', () => {
      unlockAudio();
      this.audio.playSfx('click');
      this.sankoreDrawer.classList.remove('open');
      this.sim.restart();
    });

    this.btnSpeed.addEventListener('click', () => {
      unlockAudio();
      this.sim.toggleSpeed();
    });

    this.btnPause.addEventListener('click', () => {
      unlockAudio();
      this.audio.playSfx('click');
      this.sim.setPaused(!this.sim.paused);
    });

    this.btnMute.addEventListener('click', () => {
      unlockAudio();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    this.btnHelp.addEventListener('click', () => {
      unlockAudio();
      this.audio.playSfx('click');
      this.helpModal.classList.remove('hidden');
      if (this.sim.screen === 'playing') this.sim.setPaused(true);
    });

    this.btnCloseHelp.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.helpModal.classList.add('hidden');
      if (this.sim.screen === 'playing') this.sim.setPaused(false);
    });

    this.btnSalt.addEventListener('click', () => {
      unlockAudio();
      this.sim.dispatch('salt_run');
    });

    this.btnBarter.addEventListener('click', () => {
      unlockAudio();
      this.sim.dispatch('silent_barter');
    });

    this.btnCairo.addEventListener('click', () => {
      unlockAudio();
      this.sim.dispatch('cairo_export');
    });

    for (const btn of this.taxButtons) {
      btn.addEventListener('click', () => {
        unlockAudio();
        const level = btn.dataset.tax as TaxLevel;
        if (level) this.sim.setTax(level);
      });
    }

    this.btnSankore.addEventListener('click', () => {
      unlockAudio();
      this.audio.playSfx('click');
      this.toggleSankoreDrawer();
    });

    this.btnCloseSankore.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sankoreDrawer.classList.remove('open');
    });

    // Keyboard shortcuts for desktop comfort
    window.addEventListener('keydown', (e) => {
      if (e.key === ' ' && this.sim.screen === 'playing') {
        e.preventDefault();
        this.sim.setPaused(!this.sim.paused);
      } else if (e.key === '1' && this.sim.screen === 'playing') {
        unlockAudio();
        this.sim.dispatch('salt_run');
      } else if (e.key === '2' && this.sim.screen === 'playing') {
        unlockAudio();
        this.sim.dispatch('silent_barter');
      } else if (e.key === '3' && this.sim.screen === 'playing') {
        unlockAudio();
        this.sim.dispatch('cairo_export');
      } else if (e.key === 'Escape') {
        this.sankoreDrawer.classList.remove('open');
        this.helpModal.classList.add('hidden');
      }
    });

    this.sim.on('state', (snap) => this.render(snap));
    this.sim.on('sfx', (key) => this.audio.playSfx(key));
    this.sim.on('banner', (payload) => {
      if (!payload) {
        this.eventBanner.classList.remove('visible', 'warning', 'royal');
        return;
      }
      this.eventBannerIcon.textContent = payload.icon;
      this.eventBannerText.textContent = payload.text;
      this.eventBanner.classList.remove('warning', 'royal');
      if (payload.tone === 'warning') this.eventBanner.classList.add('warning');
      if (payload.tone === 'royal') this.eventBanner.classList.add('royal');
      this.eventBanner.classList.add('visible');
    });
  }

  public toggleSankoreDrawer(forceOpen?: boolean): void {
    const open = forceOpen !== undefined ? forceOpen : !this.sankoreDrawer.classList.contains('open');
    this.sankoreDrawer.classList.toggle('open', open);
    if (open) this.renderSankoreList(this.sim.getSnapshot());
  }

  private render(snap: GameStateSnapshot): void {
    // Modals visibility
    this.hudRoot.classList.toggle('hud-hidden', snap.screen !== 'playing');
    this.titleModal.classList.toggle('hidden', snap.screen !== 'title');
    const isEnded = snap.screen === 'victory' || snap.screen === 'gameover';
    this.endModal.classList.toggle('hidden', !isEnded);

    if (isEnded) {
      this.sankoreDrawer.classList.remove('open');
      if (snap.screen === 'victory') {
        this.endEyebrow.textContent = 'Golden Age of the Mali Empire';
        this.endTitle.textContent = 'Jewel of the Sahara';
        this.endSummary.textContent =
          'Sankore University stands as the beacon of West African scholarship, funded by your wise Saharan trade stewardship.';
      } else {
        this.endEyebrow.textContent = 'Reign Ended';
        this.endTitle.textContent = 'The Caravans Fall Silent';
        this.endSummary.textContent =
          snap.lossReason || 'The markets of Timbuktu could no longer sustain the royal treasury.';
      }
      this.endStatTreasury.textContent = `${snap.treasury}g`;
      this.endStatTexts.textContent = `${snap.commissionedIds.length}/${MANUSCRIPTS.length}`;
      this.endStatCaravans.textContent = `${snap.caravansCompleted}`;
      this.endStatYear.textContent = `${snap.year} CE`;
    }

    // Top stats
    this.elTreasury.textContent = `${snap.treasury}g`;
    this.elTreasury.classList.toggle('danger', snap.treasury < 40);
    this.elSalt.textContent = `${snap.salt}`;
    this.elGold.textContent = `${snap.gold}`;
    this.elYear.textContent = `${snap.year} CE`;

    // Prestige bar
    this.elPrestigeVal.textContent = `${snap.prestige}%`;
    this.elPrestigeBar.style.width = `${Math.max(0, Math.min(100, snap.prestige))}%`;

    // Luminous Cairo Coin-Value Meter
    this.elCairoVal.textContent = `${snap.cairoValue}%`;
    const cairoPct = Math.max(6, Math.min(100, (snap.cairoValue / 115) * 100));
    this.elCairoBar.style.width = `${cairoPct}%`;
    this.elCairoBar.classList.remove('coin-healthy', 'coin-heated', 'coin-inflated');
    if (snap.cairoValue >= 75) {
      this.elCairoBar.classList.add('coin-healthy');
      this.elCairoLabel.textContent = 'Cairo Coin Value';
      this.elCairoPill.classList.remove('inflated-pulse');
    } else if (snap.cairoValue >= 55) {
      this.elCairoBar.classList.add('coin-heated');
      this.elCairoLabel.textContent = 'Cairo Heated';
      this.elCairoPill.classList.remove('inflated-pulse');
    } else {
      this.elCairoBar.classList.add('coin-inflated');
      this.elCairoLabel.textContent = 'INFLATION!';
      this.elCairoPill.classList.add('inflated-pulse');
    }

    // Speed & Pause buttons
    this.btnSpeed.textContent = `${snap.speedMultiplier}×`;
    this.btnSpeed.classList.toggle('active', snap.speedMultiplier === 2);
    this.btnPause.textContent = snap.paused ? '▶' : 'II';
    this.btnPause.classList.toggle('active', snap.paused);
    this.btnMute.textContent = this.audio.isMuted() ? '♪ Off' : '♪ On';

    // Dispatch buttons
    const saltCost = this.sim.getSaltDispatchCost();
    const estPayout = this.sim.getEstimatedCairoPayout();
    const atCap = this.sim.getActivePlayerCaravanCount() >= ECONOMY.maxActivePlayerCaravans;
    const playing = snap.screen === 'playing';

    this.subSalt.textContent = `-${saltCost}g → +${ECONOMY.saltRunYield} Salt`;
    this.btnSalt.disabled = !playing || atCap || snap.treasury < saltCost;

    const barterYield = Math.round(
      ECONOMY.barterGoldYield * (this.sim.hasBonus('barter_yield') ? 1.25 : 1.0),
    );
    this.subBarter.textContent = `${ECONOMY.barterSaltCost} Salt → +${barterYield} Gold`;
    this.btnBarter.disabled = !playing || atCap || snap.salt < ECONOMY.barterSaltCost;

    this.subCairo.textContent = `${ECONOMY.cairoGoldAmount} Gold → ~${estPayout}g`;
    this.btnCairo.disabled = !playing || atCap || snap.gold < ECONOMY.cairoGoldAmount;
    this.btnCairo.classList.toggle('warn-btn', snap.inflationActive);

    // Tax policy buttons
    for (const btn of this.taxButtons) {
      btn.classList.toggle('active', btn.dataset.tax === snap.taxLevel);
    }

    // Sankore Library summary
    this.subSankore.textContent = `${snap.commissionedIds.length}/${MANUSCRIPTS.length} Texts · Fund`;

    // Refresh drawer if open
    if (this.sankoreDrawer.classList.contains('open')) {
      this.renderSankoreList(snap);
    }
  }

  private renderSankoreList(snap: GameStateSnapshot): void {
    this.sankoreList.innerHTML = '';

    for (const ms of MANUSCRIPTS) {
      const owned = snap.commissionedIds.includes(ms.id);
      const card = document.createElement('div');
      card.className = `manuscript-card${owned ? ' owned' : ''}`;

      const info = document.createElement('div');
      info.className = 'ms-info';
      info.innerHTML = `<span class="ms-name">${ms.title}</span><span class="ms-desc">+${ms.prestigeGain}% Prestige · ${ms.bonusText}</span>`;
      card.appendChild(info);

      if (owned) {
        const tag = document.createElement('span');
        tag.className = 'ms-owned-tag';
        tag.textContent = '✓ Archived';
        card.appendChild(tag);
      } else {
        const btn = document.createElement('button');
        btn.className = 'ms-btn';
        btn.textContent = `${ms.cost}g`;
        btn.disabled = snap.treasury < ms.cost || snap.screen !== 'playing';
        btn.addEventListener('click', () => this.sim.commission(ms.id));
        card.appendChild(btn);
      }

      this.sankoreList.appendChild(card);
    }

    // Repeatable Endowment card
    const endowCard = document.createElement('div');
    endowCard.className = 'manuscript-card';
    const endowInfo = document.createElement('div');
    endowInfo.className = 'ms-info';
    endowInfo.innerHTML = `<span class="ms-name">Endow Sankore Scholars</span><span class="ms-desc">Repeatable patronage · +${ECONOMY.endowPrestigeGain}% Prestige</span>`;
    endowCard.appendChild(endowInfo);

    const endowBtn = document.createElement('button');
    endowBtn.className = 'ms-btn';
    endowBtn.textContent = `${ECONOMY.endowCost}g`;
    endowBtn.disabled = snap.treasury < ECONOMY.endowCost || snap.screen !== 'playing';
    endowBtn.addEventListener('click', () => this.sim.endowScholars());
    endowCard.appendChild(endowBtn);
    this.sankoreList.appendChild(endowCard);
  }
}
