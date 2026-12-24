import { DECREE_CONFIGS, MAX_ACTIVE_DROMONS } from './constants';
import { DecreeId, GameStateSnapshot, ShipSummary, TariffLevel } from './types';

export interface UICallbacks {
  onStart: () => void;
  onRestart: () => void;
  onSetTariff: (level: TariffLevel) => void;
  onToggleChain: () => void;
  onDecree: (id: DecreeId) => void;
  onToggleMute: () => boolean;
  onInspectShip: (shipId: number) => void;
  onBanShipGuild: (shipId: number) => void;
  onClosePopover: () => void;
  onGuideOpenChange: (open: boolean) => void;
}

export class UIController {
  private readonly callbacks: UICallbacks;

  private readonly hudTop = document.getElementById('hud-top')!;
  private readonly hudBottom = document.getElementById('hud-bottom')!;
  private readonly hudGold = document.getElementById('hud-gold')!;
  private readonly hudWalls = document.getElementById('hud-walls')!;
  private readonly hudMorale = document.getElementById('hud-morale')!;
  private readonly hudScore = document.getElementById('hud-score')!;
  private readonly hudDay = document.getElementById('hud-day')!;
  private readonly hudRaidTimer = document.getElementById('hud-raid-timer')!;
  private readonly barWalls = document.getElementById('bar-walls')!;
  private readonly barMorale = document.getElementById('bar-morale')!;
  private readonly barFrustration = document.getElementById('bar-frustration')!;

  private readonly eventBanner = document.getElementById('event-banner')!;
  private readonly btnChain = document.getElementById('btn-chain') as HTMLButtonElement;
  private readonly chainLabel = document.getElementById('chain-label')!;
  private readonly chainSub = document.getElementById('chain-sub')!;
  private readonly btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private readonly btnGuide = document.getElementById('btn-guide') as HTMLButtonElement;

  private readonly btnGranary = document.getElementById('btn-granary') as HTMLButtonElement;
  private readonly btnCistern = document.getElementById('btn-cistern') as HTMLButtonElement;
  private readonly btnCode = document.getElementById('btn-code') as HTMLButtonElement;
  private readonly btnDromon = document.getElementById('btn-dromon') as HTMLButtonElement;
  private readonly metaGranary = document.getElementById('meta-granary')!;
  private readonly metaCistern = document.getElementById('meta-cistern')!;
  private readonly metaCode = document.getElementById('meta-code')!;
  private readonly metaDromon = document.getElementById('meta-dromon')!;

  private readonly tariffBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('.tariff-btn')
  );

  private readonly popover = document.getElementById('ship-popover')!;
  private readonly popTitle = document.getElementById('pop-title')!;
  private readonly popDesc = document.getElementById('pop-desc')!;
  private readonly popInspect = document.getElementById('pop-inspect') as HTMLButtonElement;
  private readonly popBan = document.getElementById('pop-ban') as HTMLButtonElement;
  private readonly popClose = document.getElementById('pop-close') as HTMLButtonElement;

  private readonly modalTitle = document.getElementById('modal-title')!;
  private readonly modalGuide = document.getElementById('modal-guide')!;
  private readonly modalEnd = document.getElementById('modal-end')!;
  private readonly btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private readonly btnTitleGuide = document.getElementById('btn-title-guide') as HTMLButtonElement;
  private readonly btnCloseGuide = document.getElementById('btn-close-guide') as HTMLButtonElement;
  private readonly btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private readonly endKicker = document.getElementById('end-kicker')!;
  private readonly endTitle = document.getElementById('end-title')!;
  private readonly endDesc = document.getElementById('end-desc')!;
  private readonly endScore = document.getElementById('end-score')!;
  private readonly endBest = document.getElementById('end-best')!;
  private readonly endRaiders = document.getElementById('end-raiders')!;

  private activePopoverShipId: number | null = null;
  private bannerTimeout: number | null = null;
  private isCoarsePointer = false;

  constructor(callbacks: UICallbacks) {
    this.callbacks = callbacks;
    this.isCoarsePointer = window.matchMedia?.('(pointer: coarse)')?.matches ?? false;
    this.bindEvents();
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.modalTitle.classList.add('hidden');
      this.callbacks.onStart();
    });

    this.btnRestart.addEventListener('click', () => {
      this.modalEnd.classList.add('hidden');
      this.callbacks.onRestart();
    });

    this.btnTitleGuide.addEventListener('click', () => this.openGuide());
    this.btnGuide.addEventListener('click', () => this.openGuide());
    this.btnCloseGuide.addEventListener('click', () => this.closeGuide());

    this.btnMute.addEventListener('click', () => {
      const muted = this.callbacks.onToggleMute();
      this.updateMuteLabel(muted);
    });

    for (const btn of this.tariffBtns) {
      btn.addEventListener('click', () => {
        const level = btn.dataset.tariff as TariffLevel | undefined;
        if (level) this.callbacks.onSetTariff(level);
      });
    }

    this.btnChain.addEventListener('click', () => {
      this.callbacks.onToggleChain();
    });

    this.btnGranary.addEventListener('click', () => this.callbacks.onDecree('granary'));
    this.btnCistern.addEventListener('click', () => this.callbacks.onDecree('cistern'));
    this.btnCode.addEventListener('click', () => this.callbacks.onDecree('code'));
    this.btnDromon.addEventListener('click', () => this.callbacks.onDecree('dromon'));

    this.popInspect.addEventListener('click', () => {
      if (this.activePopoverShipId !== null) {
        this.callbacks.onInspectShip(this.activePopoverShipId);
        this.hideShipPopover();
      }
    });

    this.popBan.addEventListener('click', () => {
      if (this.activePopoverShipId !== null) {
        this.callbacks.onBanShipGuild(this.activePopoverShipId);
        this.hideShipPopover();
      }
    });

    this.popClose.addEventListener('click', () => {
      this.hideShipPopover();
      this.callbacks.onClosePopover();
    });
  }

  setReady(ready: boolean): void {
    this.btnStart.disabled = !ready;
  }

  openGuide(): void {
    this.modalGuide.classList.remove('hidden');
    this.callbacks.onGuideOpenChange(true);
  }

  closeGuide(): void {
    this.modalGuide.classList.add('hidden');
    this.callbacks.onGuideOpenChange(false);
  }

  updateMuteLabel(muted: boolean): void {
    this.btnMute.textContent = muted ? 'MUTE' : 'SFX';
  }

  showBanner(text: string, variant: 'default' | 'raid' | 'gold' = 'default', durationMs = 3000): void {
    this.eventBanner.textContent = text;
    this.eventBanner.classList.remove('raid', 'gold');
    if (variant === 'raid') this.eventBanner.classList.add('raid');
    if (variant === 'gold') this.eventBanner.classList.add('gold');
    this.eventBanner.classList.add('visible');

    if (this.bannerTimeout !== null) {
      window.clearTimeout(this.bannerTimeout);
    }
    this.bannerTimeout = window.setTimeout(() => {
      this.eventBanner.classList.remove('visible');
      this.bannerTimeout = null;
    }, durationMs);
  }

  showShipPopover(ship: ShipSummary): void {
    this.activePopoverShipId = ship.id;
    this.popTitle.textContent = `${ship.name} (${ship.isTrapped ? 'Trapped' : 'Smuggler'})`;
    this.popDesc.textContent = ship.isTrapped
      ? 'Halted at the Iron Harbor Chain! Seize tariffs or ban their guild.'
      : 'Refused to pay Bosphorus tariffs! Raise the Chain or act fast.';

    const clampedX = Math.max(130, Math.min(window.innerWidth - 130, ship.screenX));
    const clampedY = Math.max(135, Math.min(window.innerHeight - 125, ship.screenY));
    this.popover.style.left = `${clampedX}px`;
    this.popover.style.top = `${clampedY}px`;
    this.popover.classList.remove('hidden');
  }

  hideShipPopover(): void {
    this.activePopoverShipId = null;
    this.popover.classList.add('hidden');
  }

  getActivePopoverShipId(): number | null {
    return this.activePopoverShipId;
  }

  renderState(s: GameStateSnapshot): void {
    const isPlaying = s.screen === 'playing';
    this.hudTop.classList.toggle('hidden', !isPlaying);
    this.hudBottom.classList.toggle('hidden', !isPlaying);
    this.modalTitle.classList.toggle('hidden', s.screen !== 'title');

    if (s.screen === 'victory' || s.screen === 'gameover') {
      this.hideShipPopover();
      this.modalEnd.classList.remove('hidden');
      if (s.screen === 'victory') {
        this.endKicker.textContent = 'Imperial Triumph • Day 5 Complete';
        this.endTitle.textContent = 'Constantinople Endures!';
        this.endDesc.textContent =
          'Your balanced tariffs, Justinian reforms, and iron harbor chain safeguarded the crossroads of Europe and Asia.';
      } else {
        this.endKicker.textContent = `Harbor Crisis • Day ${s.day} of ${s.maxDays}`;
        this.endTitle.textContent = s.walls <= 0 ? 'The Sea Walls Fell!' : 'Harbor Revolt!';
        this.endDesc.textContent =
          s.walls <= 0
            ? 'Rival warships breached the Theodosian Sea Walls. Deploy Dromon warships and launch boulders earlier next reign!'
            : 'City morale collapsed from hunger or unrest. Fund Granaries and keep tariffs balanced!';
      }
      this.endScore.textContent = String(Math.round(s.score));
      this.endBest.textContent = String(Math.round(s.bestScore));
      this.endRaiders.textContent = String(s.raidersSunk);
    } else {
      this.modalEnd.classList.add('hidden');
    }

    if (!isPlaying) return;

    // Top stats
    this.hudGold.textContent = `${Math.floor(s.gold)}g`;
    const wallsPct = Math.max(0, Math.round(s.walls));
    const moralePct = Math.max(0, Math.round(s.morale));
    this.hudWalls.textContent = `${wallsPct}%`;
    this.hudWalls.classList.toggle('danger', wallsPct <= 35);
    this.barWalls.style.width = `${wallsPct}%`;

    this.hudMorale.textContent = `${moralePct}%`;
    this.hudMorale.classList.toggle('danger', moralePct <= 35);
    this.barMorale.style.width = `${moralePct}%`;

    this.hudScore.textContent = String(Math.round(s.score));
    this.hudDay.textContent = `Day ${s.day} / ${s.maxDays}`;

    if (s.raidActive) {
      this.hudRaidTimer.textContent = `RAID! ${s.raidersRemaining} left`;
      this.hudRaidTimer.style.color = '#ff8585';
    } else if (s.boycottTimer > 0) {
      this.hudRaidTimer.textContent = `Boycott ${Math.ceil(s.boycottTimer)}s`;
      this.hudRaidTimer.style.color = '#fbd38d';
    } else {
      const pct = Math.min(100, Math.round(s.dayProgress * 100));
      this.hudRaidTimer.textContent = `Strait Calm • ${pct}%`;
      this.hudRaidTimer.style.color = '#cbd5e0';
    }

    // Tariff highlight & frustration bar
    for (const btn of this.tariffBtns) {
      btn.classList.toggle('active', btn.dataset.tariff === s.tariff);
    }
    this.barFrustration.style.width = `${Math.min(100, Math.max(0, Math.round(s.frustration)))}%`;

    // Harbor Chain button
    this.btnChain.classList.toggle('raised', s.chainRaised);
    this.chainLabel.textContent = s.chainRaised ? 'LOWER CHAIN' : 'RAISE CHAIN';
    const keyHint = this.isCoarsePointer ? '' : ' [Space]';
    this.chainSub.textContent = s.chainRaised
      ? `Chain Raised!${keyHint}`
      : `Harbor Open${keyHint}`;

    // Decrees & Costs
    const granaryCost = DECREE_CONFIGS.granary.baseCost + s.granaryLevel * 10;
    const cisternCost = DECREE_CONFIGS.cistern.baseCost + s.cisternLevel * 10;
    const codeCost = DECREE_CONFIGS.code.baseCost + s.codeLevel * 20;
    const dromonCost = DECREE_CONFIGS.dromon.baseCost;

    this.metaGranary.textContent = `${granaryCost}g • +Morale`;
    this.btnGranary.disabled = s.gold < granaryCost;

    this.metaCistern.textContent = `${cisternCost}g • +Walls`;
    this.btnCistern.disabled = s.gold < cisternCost;

    const codeMaxed = s.codeLevel >= DECREE_CONFIGS.code.maxLevel;
    this.metaCode.textContent = codeMaxed
      ? 'Enacted (Max)'
      : `${codeCost}g • Lv ${s.codeLevel}/3`;
    this.btnCode.disabled = codeMaxed || s.gold < codeCost;

    const dromonMaxed = s.activeDromons >= MAX_ACTIVE_DROMONS;
    this.metaDromon.textContent = dromonMaxed
      ? `Fleet Full (${s.activeDromons}/${MAX_ACTIVE_DROMONS})`
      : `${dromonCost}g • ${s.activeDromons}/${MAX_ACTIVE_DROMONS}`;
    this.btnDromon.disabled = dromonMaxed || s.gold < dromonCost;
  }
}
