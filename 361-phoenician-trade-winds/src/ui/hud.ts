import {
  CARTHAGE_TIERS,
  GOODS,
  GOOD_LIST,
  PHOENICIAN_LETTERS,
  PORTS,
  getPortPrice,
} from '../data/worldData';
import { gameAudio } from '../systems/audio';
import { gameBus } from '../systems/events';
import { GoodId, HudSnapshot, PhoenicianLetter } from '../types';

export class HudController {
  private lastSnapshot: HudSnapshot | null = null;
  private bannerTimeout: number | null = null;
  private clearanceTimer: number | null = null;
  private clearanceBusy = false;

  // Alphabet mini-interaction state
  private alphabetActive = false;
  private alphabetStep = 0;
  private alphabetTargets: PhoenicianLetter[] = [];

  // DOM Elements
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private objectiveCard = document.getElementById('objective-card')!;
  private titleModal = document.getElementById('title-modal')!;
  private portModal = document.getElementById('port-modal')!;
  private endModal = document.getElementById('end-modal')!;

  private btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnDock = document.getElementById('dock-btn') as HTMLButtonElement;
  private shelterBadge = document.getElementById('shelter-badge')!;
  private btnClosePort = document.getElementById('btn-close-port') as HTMLButtonElement;
  private btnRepairHull = document.getElementById('btn-repair-hull') as HTMLButtonElement;
  private btnStartAlphabet = document.getElementById('btn-start-alphabet') as HTMLButtonElement;
  private btnDeliverContract = document.getElementById('btn-deliver-contract') as HTMLButtonElement;
  private btnUpgradeColony = document.getElementById('btn-upgrade-colony') as HTMLButtonElement;
  private btnRestart = document.getElementById('btn-restart-game') as HTMLButtonElement;
  private btnKeepSailing = document.getElementById('btn-keep-sailing') as HTMLButtonElement;

  private hudSilver = document.getElementById('hud-silver')!;
  private hudCargo = document.getElementById('hud-cargo')!;
  private hudRisk = document.getElementById('hud-risk')!;
  private hudHullBar = document.getElementById('hud-hull-bar')!;
  private hudHullText = document.getElementById('hud-hull-text')!;
  private hudAlphabet = document.getElementById('hud-alphabet')!;
  private hudWeatherPill = document.getElementById('hud-weather-pill')!;
  private hudWeatherLabel = document.getElementById('hud-weather-label')!;
  private hudWeatherVal = document.getElementById('hud-weather-val')!;

  private objCarthageTier = document.getElementById('obj-carthage-tier')!;
  private objBody = document.getElementById('obj-body')!;
  private rivalBarLabel = document.getElementById('rival-bar-label')!;
  private rivalBarFill = document.getElementById('rival-bar-fill')!;
  private rivalBarWrap = document.getElementById('rival-bar-wrap')!;

  private routeBanner = document.getElementById('route-banner')!;
  private routeBannerTitle = document.getElementById('route-banner-title')!;
  private routeBannerSub = document.getElementById('route-banner-sub')!;

  private portName = document.getElementById('port-name')!;
  private portDesc = document.getElementById('port-desc')!;
  private portHoldSummary = document.getElementById('port-hold-summary')!;
  private manifestStatusBadge = document.getElementById('manifest-status-badge')!;
  private clearanceStatusText = document.getElementById('clearance-status-text')!;
  private clearanceSpeedText = document.getElementById('clearance-speed-text')!;
  private clearanceFill = document.getElementById('clearance-fill')!;
  private alphabetAdoptRow = document.getElementById('alphabet-adopt-row')!;
  private alphabetMiniBox = document.getElementById('alphabet-mini-box')!;
  private alphabetPrompt = document.getElementById('alphabet-prompt')!;
  private alphabetChoices = document.getElementById('alphabet-choices')!;
  private marketGrid = document.getElementById('market-grid')!;

  private colonySection = document.getElementById('colony-section')!;
  private colonyTitle = document.getElementById('colony-title')!;
  private colonyTierBadge = document.getElementById('colony-tier-badge')!;
  private colonyReqText = document.getElementById('colony-req-text')!;

  private contractDeliverSection = document.getElementById('contract-deliver-section')!;
  private contractRewardBadge = document.getElementById('contract-reward-badge')!;
  private contractDeliverText = document.getElementById('contract-deliver-text')!;

  private endEmblem = document.getElementById('end-emblem')!;
  private endTitle = document.getElementById('end-title')!;
  private endSub = document.getElementById('end-sub')!;
  private endSilver = document.getElementById('end-silver')!;
  private endAlphabet = document.getElementById('end-alphabet')!;
  private endContracts = document.getElementById('end-contracts')!;
  private endTier = document.getElementById('end-tier')!;

  private controlsHint = document.getElementById('title-controls-hint')!;

  constructor() {
    this.updateDeviceCopy();
    this.bindDomEvents();
    this.bindGameEvents();
  }

  private updateDeviceCopy(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarse) {
      this.controlsHint.textContent =
        'Tap anywhere on the sea to steer your galley • Tap Dock when near a harbor';
    }
  }

  private startFromTitle(): void {
    if (this.titleModal.classList.contains('hidden')) return;
    if (this.btnStart.disabled) return;
    gameAudio.unlockAndStartBgm();
    gameAudio.playClick();
    this.titleModal.classList.add('hidden');
    this.hudTop.classList.remove('hidden');
    this.hudBottom.classList.remove('hidden');
    this.objectiveCard.classList.remove('hidden');
    gameBus.emit('ui-start-game');
  }

  private bindDomEvents(): void {
    this.btnStart.addEventListener('click', (e) => {
      e.stopPropagation();
      this.startFromTitle();
    });

    // Mobile-friendly: tapping anywhere on the title backdrop starts the voyage
    this.titleModal.addEventListener('click', (e) => {
      if (e.target === this.titleModal) {
        this.startFromTitle();
      }
    });

    this.btnMute.addEventListener('click', () => {
      const muted = gameAudio.toggleMute();
      this.btnMute.textContent = muted ? '🔇' : '🔊';
    });

    this.btnDock.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameBus.emit('ui-open-dock');
    });

    this.btnClosePort.addEventListener('click', () => {
      gameAudio.playClick();
      this.closePortModal();
    });

    this.btnRepairHull.addEventListener('click', () => {
      gameAudio.playClick();
      gameBus.emit('ui-repair-hull');
    });

    this.btnStartAlphabet.addEventListener('click', () => {
      gameAudio.playClick();
      this.beginAlphabetMiniGame();
    });

    this.btnDeliverContract.addEventListener('click', () => {
      if (this.clearanceBusy) return;
      this.runClearanceBar('Sealing Colony Contract...', () => {
        gameBus.emit('ui-deliver-contract');
      });
    });

    this.btnUpgradeColony.addEventListener('click', () => {
      if (this.clearanceBusy) return;
      this.runClearanceBar('Signing Carthage Charter...', () => {
        gameBus.emit('ui-upgrade-carthage');
      });
    });

    this.btnRestart.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playClick();
      this.endModal.classList.add('hidden');
      this.hudTop.classList.remove('hidden');
      this.hudBottom.classList.remove('hidden');
      this.objectiveCard.classList.remove('hidden');
      gameBus.emit('ui-restart-game');
    });

    this.btnKeepSailing.addEventListener('click', () => {
      gameAudio.playClick();
      this.endModal.classList.add('hidden');
      gameBus.emit('ui-keep-sailing');
    });

    window.addEventListener('keydown', (e) => {
      if (!this.titleModal.classList.contains('hidden') && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.startFromTitle();
        return;
      }
      if (e.key === 'Escape' && !this.portModal.classList.contains('hidden')) {
        gameAudio.playClick();
        this.closePortModal();
      } else if (e.key.toLowerCase() === 'm') {
        const muted = gameAudio.toggleMute();
        this.btnMute.textContent = muted ? '🔇' : '🔊';
      }
    });
  }

  private bindGameEvents(): void {
    gameBus.on('scene-ready', () => {
      this.btnStart.disabled = false;
      this.btnStart.textContent = '⛵ Play — Set Sail';
      this.btnMute.textContent = gameAudio.isMuted() ? '🔇' : '🔊';
    });

    gameBus.on('hud-update', (snapshot) => {
      this.lastSnapshot = snapshot;
      this.renderHud(snapshot);
      if (snapshot.screen === 'port' && snapshot.activePortId) {
        this.renderPortModal(snapshot);
      }
    });

    gameBus.on('port-opened', () => {
      this.alphabetActive = false;
      this.alphabetMiniBox.classList.add('hidden');
      this.hudTop.classList.add('hidden');
      this.hudBottom.classList.add('hidden');
      this.objectiveCard.classList.add('hidden');
      this.portModal.classList.remove('hidden');
      if (this.lastSnapshot) {
        this.renderPortModal(this.lastSnapshot);
      }
    });

    gameBus.on('port-closed', () => {
      this.portModal.classList.add('hidden');
      this.hudTop.classList.remove('hidden');
      this.hudBottom.classList.remove('hidden');
      this.objectiveCard.classList.remove('hidden');
      this.cancelClearance();
    });

    gameBus.on('route-banner', ({ title, subtitle }) => {
      this.showRouteBanner(title, subtitle);
    });

    gameBus.on('game-ended', ({ victory, snapshot }) => {
      this.portModal.classList.add('hidden');
      this.endModal.classList.remove('hidden');
      this.endEmblem.textContent = victory
        ? 'Mediterranean Master'
        : 'Lost at Sea';
      this.endTitle.textContent = victory
        ? 'Carthage Metropolis Rises!'
        : 'Cedar Hull Shattered';
      this.endSub.textContent = victory
        ? 'Your royal Tyrian-purple sails united Tyre and Carthage, spreading the 22-letter phonetic alphabet across the Mediterranean!'
        : 'Reefs, gales, or raiders claimed your merchant galley. Chart a safer course and seek sheltered coves during storms.';
      this.endSilver.textContent = `${snapshot.silver}`;
      this.endAlphabet.textContent = `${snapshot.alphabetPorts.length} / ${snapshot.totalPorts}`;
      this.endContracts.textContent = `${snapshot.contractsWon}`;
      this.endTier.textContent = `${snapshot.carthageTier} / 3`;
      if (victory) {
        this.btnKeepSailing.classList.remove('hidden');
      } else {
        this.btnKeepSailing.classList.add('hidden');
      }
    });
  }

  private closePortModal(): void {
    this.cancelClearance();
    this.portModal.classList.add('hidden');
    gameBus.emit('ui-close-port');
  }

  private showRouteBanner(title: string, subtitle: string): void {
    this.routeBannerTitle.textContent = title;
    this.routeBannerSub.textContent = subtitle;
    this.routeBanner.classList.remove('hidden');
    if (this.bannerTimeout !== null) {
      window.clearTimeout(this.bannerTimeout);
    }
    this.bannerTimeout = window.setTimeout(() => {
      this.routeBanner.classList.add('hidden');
      this.bannerTimeout = null;
    }, 4200);
  }

  private renderHud(s: HudSnapshot): void {
    this.hudSilver.textContent = `${s.silver}`;
    this.hudCargo.textContent = `${s.cargoWeight} / ${s.cargoCapacity}`;

    this.hudRisk.className = 'risk-badge';
    if (s.piracyRisk === 'low') {
      this.hudRisk.classList.add('risk-low');
      this.hudRisk.textContent = 'Low Risk';
    } else if (s.piracyRisk === 'med') {
      this.hudRisk.classList.add('risk-med');
      this.hudRisk.textContent = 'Pirate Risk';
    } else {
      this.hudRisk.classList.add('risk-high');
      this.hudRisk.textContent = 'High Risk!';
    }

    const hullPct = Math.max(0, Math.round((s.hull / s.maxHull) * 100));
    this.hudHullText.textContent = `${hullPct}%`;
    this.hudHullBar.style.width = `${hullPct}%`;
    if (hullPct > 55) {
      this.hudHullBar.style.background = 'linear-gradient(90deg, #3a9b5f, #5ec47c)';
    } else if (hullPct > 28) {
      this.hudHullBar.style.background = 'linear-gradient(90deg, #d98c26, #f0b84a)';
    } else {
      this.hudHullBar.style.background = 'linear-gradient(90deg, #b82b2b, #e35252)';
    }

    const alphaCount = s.alphabetPorts.length;
    this.hudAlphabet.textContent =
      alphaCount > 0 ? `${alphaCount}/${s.totalPorts} (2×)` : `0/${s.totalPorts} Ports`;

    // Weather pill
    this.hudWeatherPill.className = 'hud-pill weather-pill interactive';
    if (s.weather === 'clear') {
      this.hudWeatherLabel.textContent = 'Seas & Winds';
      this.hudWeatherVal.textContent = 'Clear Breeze';
    } else if (s.weather === 'fog') {
      this.hudWeatherPill.classList.add('weather-fog');
      this.hudWeatherLabel.textContent = '⭐ North Star Active';
      this.hudWeatherVal.textContent = `Heavy Fog (${Math.ceil(s.weatherTimer)}s)`;
    } else if (s.weather === 'gale_warning') {
      this.hudWeatherPill.classList.add('weather-warn');
      this.hudWeatherLabel.textContent = '⚠️ Gale Approaching';
      this.hudWeatherVal.textContent = `Seek Cove! (${Math.ceil(s.weatherTimer)}s)`;
    } else {
      this.hudWeatherPill.classList.add('weather-gale');
      this.hudWeatherLabel.textContent = s.shelteredAt ? '⚓ Sheltered' : '⛈️ Heavy Gale!';
      this.hudWeatherVal.textContent = s.shelteredAt
        ? `Safe in ${s.shelteredAt}`
        : `Hull Taking Gales (${Math.ceil(s.weatherTimer)}s)`;
    }

    // Objective & Rival Contract card
    const tierNames = ['Site', 'Post (1/3)', 'Colony (2/3)', 'Metropolis (3/3)'];
    this.objCarthageTier.textContent = `Carthage: ${tierNames[Math.min(3, s.carthageTier)]}`;

    if (s.activeContract) {
      const c = s.activeContract;
      const good = GOODS[c.goodId];
      const owned = s.cargo[c.goodId];
      this.objBody.innerHTML = `Deliver <strong>${c.quantity} ${good.icon} ${good.name}</strong> to <strong>${c.destinationName}</strong> for <strong>+${c.rewardSilver} Silver</strong> (Have: ${owned}/${c.quantity})`;
      this.rivalBarWrap.classList.remove('hidden');
      const pct = Math.min(100, Math.round(c.rivalProgress));
      this.rivalBarLabel.textContent = `Rival ${c.rivalName}: ${pct}%`;
      this.rivalBarFill.style.width = `${pct}%`;
    } else {
      this.objBody.textContent = 'Sail west to Carthage to found and upgrade your trading post!';
      this.rivalBarWrap.classList.add('hidden');
    }

    // Bottom Dock / Shelter controls
    if (s.shelteredAt) {
      this.shelterBadge.classList.remove('hidden');
      this.shelterBadge.textContent = `⚓ Sheltered: ${s.shelteredAt}`;
    } else {
      this.shelterBadge.classList.add('hidden');
    }

    if (s.nearbyPortId && s.nearbyPortName && s.screen === 'playing') {
      this.btnDock.classList.remove('hidden');
      const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
      this.btnDock.textContent = isCoarse
        ? `⚓ Dock at ${s.nearbyPortName}`
        : `⚓ Dock at ${s.nearbyPortName} [E]`;
    } else {
      this.btnDock.classList.add('hidden');
    }
  }

  private renderPortModal(s: HudSnapshot): void {
    const port = PORTS.find((p) => p.id === s.activePortId);
    if (!port) return;

    const hasAlphabet = s.alphabetPorts.includes(port.id);

    this.portName.textContent = `${port.name} Harbor`;
    this.portDesc.textContent = port.description;
    this.portHoldSummary.textContent = `Hold: ${s.cargoWeight}/${s.cargoCapacity} • Silver: ${s.silver}`;

    // Manifest status
    if (hasAlphabet) {
      this.manifestStatusBadge.className = 'manifest-badge manifest-phonetic';
      this.manifestStatusBadge.textContent = '22-Letter Phonetic Alphabet (2× Speed, +25% Silver)';
      this.clearanceSpeedText.textContent = '0.55s / clearance (2× Faster!)';
      this.clearanceFill.classList.add('phonetic-fast');
      this.alphabetAdoptRow.classList.add('hidden');
      this.alphabetMiniBox.classList.add('hidden');
    } else {
      this.manifestStatusBadge.className = 'manifest-badge manifest-picture';
      this.manifestStatusBadge.textContent = 'Picture Script (1× Slow Clearance)';
      this.clearanceSpeedText.textContent = '1.25s / clearance';
      this.clearanceFill.classList.remove('phonetic-fast');
      this.alphabetAdoptRow.classList.remove('hidden');
    }

    // Carthage founding / upgrade card
    if (port.isCarthage && s.carthageTier < CARTHAGE_TIERS.length) {
      const nextTier = CARTHAGE_TIERS[s.carthageTier];
      this.colonySection.classList.remove('hidden');
      this.colonyTitle.textContent = nextTier.title;
      this.colonyTierBadge.textContent = `Tier ${s.carthageTier} / 3`;

      const reqParts: string[] = [`${nextTier.silverCost} Silver`];
      let canAfford = s.silver >= nextTier.silverCost;
      for (const [gid, qty] of Object.entries(nextTier.cargoReq)) {
        const g = GOODS[gid as GoodId];
        const have = s.cargo[gid as GoodId];
        reqParts.push(`${qty} ${g.icon} ${g.name} (Have ${have})`);
        if (have < (qty ?? 0)) canAfford = false;
      }
      this.colonyReqText.textContent = `Requires: ${reqParts.join(' • ')}`;
      this.btnUpgradeColony.textContent = nextTier.title;
      this.btnUpgradeColony.disabled = !canAfford || this.clearanceBusy;
    } else {
      this.colonySection.classList.add('hidden');
    }

    // Active Contract delivery check
    const c = s.activeContract;
    if (c && c.destinationPortId === port.id) {
      const owned = s.cargo[c.goodId];
      const good = GOODS[c.goodId];
      const bonusReward = hasAlphabet ? Math.round(c.rewardSilver * 1.25) : c.rewardSilver;
      this.contractDeliverSection.classList.remove('hidden');
      this.contractRewardBadge.textContent = hasAlphabet
        ? `+${bonusReward} Silver (+25% Alphabet!)`
        : `+${bonusReward} Silver`;
      this.contractDeliverText.textContent = `Deliver ${c.quantity} ${good.icon} ${good.name} before ${c.rivalName} arrives! (You have ${owned}/${c.quantity})`;
      this.btnDeliverContract.disabled = owned < c.quantity || this.clearanceBusy;
    } else {
      this.contractDeliverSection.classList.add('hidden');
    }

    // Market grid
    this.marketGrid.innerHTML = '';
    for (const good of GOOD_LIST) {
      const basePortPrice = getPortPrice(port, good.id);
      const buyPrice = basePortPrice;
      const sellPrice = hasAlphabet
        ? Math.round(basePortPrice * 1.25)
        : basePortPrice;
      const owned = s.cargo[good.id];
      const mult = port.priceMultipliers[good.id];
      const priceHint = mult <= 0.82 ? 'Cheap Here' : mult >= 1.3 ? 'High Demand!' : 'Fair Price';
      const priceClass = mult <= 0.82 ? 'price-low' : mult >= 1.3 ? 'price-high' : '';

      const canBuy =
        !this.clearanceBusy &&
        s.silver >= buyPrice &&
        s.cargoWeight + good.weight <= s.cargoCapacity;
      const canSell = !this.clearanceBusy && owned > 0;

      const row = document.createElement('div');
      row.className = 'good-row';
      row.innerHTML = `
        <div>
          <div class="good-name">${good.icon} ${good.name}</div>
          <div class="good-meta">Weight ${good.weight} • ${priceHint}</div>
        </div>
        <div class="price-tag ${priceClass}">
          Buy ${buyPrice} / Sell ${sellPrice}
        </div>
        <div class="good-owned-col" style="font-size: 13px; font-weight: 700;">
          Hold: ${owned}
        </div>
        <div class="trade-btns">
          <button class="trade-btn buy-btn" ${canBuy ? '' : 'disabled'}>Buy</button>
          <button class="trade-btn sell-btn" ${canSell ? '' : 'disabled'}>Sell</button>
        </div>
      `;

      const buyBtn = row.querySelector('.buy-btn') as HTMLButtonElement;
      const sellBtn = row.querySelector('.sell-btn') as HTMLButtonElement;
      buyBtn.addEventListener('click', () => {
        if (this.clearanceBusy) return;
        this.runClearanceBar(`Loading ${good.name}...`, () => {
          gameBus.emit('ui-trade', { portId: port.id, goodId: good.id, action: 'buy' });
        });
      });
      sellBtn.addEventListener('click', () => {
        if (this.clearanceBusy) return;
        this.runClearanceBar(`Clearing ${good.name} Manifest...`, () => {
          gameBus.emit('ui-trade', { portId: port.id, goodId: good.id, action: 'sell' });
        });
      });

      this.marketGrid.appendChild(row);
    }

    // Repair button
    const missingHull = s.maxHull - s.hull;
    const repairCost = Math.max(15, Math.round(missingHull * 0.6));
    if (missingHull <= 1) {
      this.btnRepairHull.textContent = '✓ Cedar Hull Intact';
      this.btnRepairHull.disabled = true;
    } else {
      this.btnRepairHull.textContent = `🔨 Repair Hull (${repairCost} Silver)`;
      this.btnRepairHull.disabled = s.silver < repairCost;
    }
  }

  private runClearanceBar(label: string, onDone: () => void): void {
    const s = this.lastSnapshot;
    const portId = s?.activePortId;
    const hasAlphabet = Boolean(portId && s?.alphabetPorts.includes(portId));
    const durationMs = hasAlphabet ? 480 : 1150;

    this.clearanceBusy = true;
    this.clearanceStatusText.textContent = hasAlphabet
      ? `⚡ ${label} (2× Phonetic Speed)`
      : `🐢 ${label} (Slow Picture Script)`;
    this.clearanceFill.style.width = '0%';
    if (s) this.renderPortModal(s);

    const start = performance.now();
    const tick = () => {
      const elapsed = performance.now() - start;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      this.clearanceFill.style.width = `${pct}%`;
      if (elapsed >= durationMs) {
        this.clearanceBusy = false;
        this.clearanceTimer = null;
        this.clearanceStatusText.textContent = 'Harbor Scribe Ready';
        this.clearanceFill.style.width = '0%';
        onDone();
      } else {
        this.clearanceTimer = window.requestAnimationFrame(tick);
      }
    };
    this.clearanceTimer = window.requestAnimationFrame(tick);
  }

  private cancelClearance(): void {
    if (this.clearanceTimer !== null) {
      window.cancelAnimationFrame(this.clearanceTimer);
      this.clearanceTimer = null;
    }
    this.clearanceBusy = false;
    this.clearanceFill.style.width = '0%';
    this.clearanceStatusText.textContent = 'Harbor Scribe Ready';
  }

  private beginAlphabetMiniGame(): void {
    const pool = [...PHOENICIAN_LETTERS];
    this.alphabetTargets = [];
    for (let i = 0; i < 3; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      this.alphabetTargets.push(pool.splice(idx, 1)[0]);
    }
    this.alphabetActive = true;
    this.alphabetStep = 0;
    this.alphabetMiniBox.classList.remove('hidden');
    this.renderAlphabetStep();
  }

  private renderAlphabetStep(): void {
    if (!this.alphabetActive) return;
    const target = this.alphabetTargets[this.alphabetStep];
    this.alphabetPrompt.textContent = `Inscribe Letter ${this.alphabetStep + 1}/3 — Select the Phoenician letter for "${target.sound}" (${target.name}):`;

    const distractors = PHOENICIAN_LETTERS.filter((l) => l.name !== target.name)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    const choices = [target, ...distractors].sort(() => Math.random() - 0.5);

    this.alphabetChoices.innerHTML = '';
    for (const choice of choices) {
      const btn = document.createElement('button');
      btn.className = 'glyph-btn';
      btn.innerHTML = `<span class="glyph-symbol">${choice.glyph}</span> <span>${choice.name} (${choice.sound})</span>`;
      btn.addEventListener('click', () => {
        if (choice.name === target.name) {
          gameAudio.playAlphabet();
          this.alphabetStep++;
          if (this.alphabetStep >= this.alphabetTargets.length) {
            this.alphabetActive = false;
            this.alphabetMiniBox.classList.add('hidden');
            if (this.lastSnapshot?.activePortId) {
              gameBus.emit('ui-adopt-alphabet', this.lastSnapshot.activePortId);
            }
          } else {
            this.renderAlphabetStep();
          }
        } else {
          gameAudio.playDamage();
          btn.style.borderColor = '#b82b2b';
          btn.style.background = '#fce2e2';
        }
      });
      this.alphabetChoices.appendChild(btn);
    }
  }
}
