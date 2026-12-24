import { CROP_CONFIGS, CropType, SimEventPopup, ToolType, TributeStance } from './types';
import { DAY_DURATION_SEC, LakeSimulation } from './simulation';

export interface UICallbacks {
  onStart: () => void;
  onRestart: () => void;
  onContinueEndless: () => void;
  onSelectTool: (tool: ToolType) => void;
  onSelectSeed: (seed: CropType) => void;
  onToggleMarket: (open?: boolean) => void;
  onToggleMute: () => void;
  onSell: (item: CropType | 'craft') => void;
  onBuySeeds: (crop: CropType) => void;
  onSetStance: (townId: string, stance: TributeStance) => void;
  onGiftTown: (townId: string) => void;
}

export class CodexUI {
  private cb: UICallbacks;
  public marketOpen = false;
  private bannerTimeout: number | null = null;

  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private marketOverlay = document.getElementById('market-overlay')!;
  private gameoverOverlay = document.getElementById('gameover-overlay')!;
  private eventBanner = document.getElementById('event-banner')!;
  private eventBannerTitle = document.getElementById('event-banner-title')!;
  private eventBannerDesc = document.getElementById('event-banner-desc')!;

  private elCacao = document.getElementById('hud-cacao')!;
  private elScore = document.getElementById('hud-score')!;
  private elStability = document.getElementById('hud-stability')!;
  private elMaize = document.getElementById('hud-maize')!;
  private elMarigold = document.getElementById('hud-marigold')!;
  private elHerbs = document.getElementById('hud-herbs')!;
  private elDay = document.getElementById('hud-day')!;
  private elEventTag = document.getElementById('hud-event-tag')!;
  private elDayProgress = document.getElementById('hud-day-progress')!;
  private elInspector = document.getElementById('tile-inspector')!;
  private elSeedBar = document.getElementById('seed-bar')!;
  private elHotbarSeedLabel = document.getElementById('hotbar-seed-label')!;
  private btnMute = document.getElementById('btn-mute')!;
  private btnMarket = document.getElementById('btn-market')!;

  private marketCacao = document.getElementById('market-cacao')!;
  private marketEventNote = document.getElementById('market-event-note')!;
  private marketSellList = document.getElementById('market-sell-list')!;
  private marketBuyList = document.getElementById('market-buy-list')!;
  private marketAllianceBonus = document.getElementById('market-alliance-bonus')!;
  private altepetlList = document.getElementById('altepetl-list')!;

  constructor(cb: UICallbacks) {
    this.cb = cb;
    this.bindEvents();
    this.adaptTouchHints();
  }

  private adaptTouchHints(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (isCoarse) {
      const hints = document.getElementById('title-controls');
      if (hints) {
        hints.innerHTML = `
          <div class="hint-box"><strong>Navigate Canoe</strong>Tap water to pole your canoe smoothly along canals.</div>
          <div class="hint-box"><strong>Build &amp; Farm</strong>Choose a tool below, then tap nearby tiles to build, plant &amp; harvest.</div>
          <div class="hint-box"><strong>Market &amp; Tribute</strong>Tap Market &amp; Tribute to trade crops and forge Altepetl alliances.</div>
        `;
      }
      this.elInspector.textContent = 'Tap water to pole your canoe, or select a tool below and tap nearby tiles.';
    }
  }

  private bindEvents(): void {
    document.getElementById('btn-start')?.addEventListener('click', () => this.cb.onStart());
    document.getElementById('btn-restart')?.addEventListener('click', () => this.cb.onRestart());
    document.getElementById('btn-continue')?.addEventListener('click', () => this.cb.onContinueEndless());
    this.btnMarket.addEventListener('click', () => this.cb.onToggleMarket());
    document.getElementById('btn-close-market')?.addEventListener('click', () => this.cb.onToggleMarket(false));
    this.btnMute.addEventListener('click', () => this.cb.onToggleMute());

    // Close market when clicking backdrop
    this.marketOverlay.addEventListener('click', (e) => {
      if (e.target === this.marketOverlay) this.cb.onToggleMarket(false);
    });

    // Hotbar tool slots
    document.querySelectorAll<HTMLButtonElement>('.tool-slot').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tool = btn.dataset.tool as ToolType;
        if (tool) this.cb.onSelectTool(tool);
      });
    });

    // Seed selector pills
    document.querySelectorAll<HTMLButtonElement>('.seed-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const seed = btn.dataset.seed as CropType;
        if (seed) this.cb.onSelectSeed(seed);
      });
    });
  }

  public setScreen(screen: 'title' | 'playing' | 'gameover'): void {
    this.titleOverlay.classList.toggle('hidden', screen !== 'title');
    this.hudTop.classList.toggle('hidden', screen !== 'playing');
    this.hudBottom.classList.toggle('hidden', screen !== 'playing');
    this.gameoverOverlay.classList.toggle('hidden', screen !== 'gameover');
    if (screen !== 'playing') {
      this.setMarketOpen(false);
    }
  }

  public setMarketOpen(open: boolean, sim?: LakeSimulation): void {
    this.marketOpen = open;
    this.marketOverlay.classList.toggle('hidden', !open);
    if (open && sim) {
      this.renderMarket(sim);
    }
  }

  public setMuted(muted: boolean): void {
    this.btnMute.textContent = muted ? 'Audio: OFF' : 'Audio: ON';
  }

  public setInspectorText(text: string): void {
    this.elInspector.textContent = text;
  }

  public showEventPopup(popup: SimEventPopup): void {
    this.eventBannerTitle.textContent = popup.title;
    this.eventBannerDesc.textContent = popup.description;
    this.eventBanner.classList.remove('hidden');
    if (this.bannerTimeout !== null) window.clearTimeout(this.bannerTimeout);
    this.bannerTimeout = window.setTimeout(() => {
      this.eventBanner.classList.add('hidden');
      this.bannerTimeout = null;
    }, 5200);
  }

  public showGameOver(sim: LakeSimulation, bestScore: number): void {
    const isVictory = sim.victoryTriggered;
    document.getElementById('gameover-crest')!.textContent = isVictory
      ? 'Grand Tlatoani Milestone'
      : 'Chronicle of Tenochtitlan';
    document.getElementById('gameover-title')!.textContent = isVictory
      ? 'Lake Texcoco Blooms!'
      : 'Tenochtitlan in Crisis';
    document.getElementById('gameover-desc')!.textContent = sim.gameOverReason;
    document.getElementById('go-score')!.textContent = String(sim.score);
    document.getElementById('go-days')!.textContent = String(sim.day);
    document.getElementById('go-best')!.textContent = String(Math.max(bestScore, sim.score));
    document.getElementById('btn-continue')!.classList.toggle('hidden', !isVictory);
    this.setScreen('gameover');
  }

  public syncHud(sim: LakeSimulation): void {
    this.elCacao.textContent = String(sim.cacao);
    this.elScore.textContent = String(sim.score);
    this.elStability.textContent = `${Math.round(sim.stability)}%`;
    this.elStability.className = sim.stability <= 35 ? 'stat-val warn' : 'stat-val jade';

    this.elMaize.textContent = String(sim.crops.maize);
    this.elMarigold.textContent = String(sim.crops.marigold);
    this.elHerbs.textContent = String(sim.crops.herbs);

    this.elDay.textContent = `Day ${sim.day}`;
    this.elEventTag.textContent = sim.activeEvent.shortLabel;
    this.elEventTag.className =
      sim.activeEvent.tone === 'drought'
        ? 'event-tag drought'
        : sim.activeEvent.tone === 'festival'
          ? 'event-tag festival'
          : 'event-tag';

    const pct = Math.min(100, Math.round((sim.dayTimer / DAY_DURATION_SEC) * 100));
    this.elDayProgress.style.width = `${pct}%`;

    // Pulse Market button if player has surplus crops or rival alert
    const totalSurplus = sim.crops.maize + sim.crops.marigold + sim.crops.herbs + sim.craftGoods;
    this.btnMarket.classList.toggle('pulse', totalSurplus >= 4 || sim.getRivalCount() > 0);

    // Hotbar active state
    document.querySelectorAll<HTMLButtonElement>('.tool-slot').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tool === sim.selectedTool);
    });

    // Seed bar visibility & counts
    this.elSeedBar.classList.toggle('hidden', sim.selectedTool !== 'plant');
    const cfg = CROP_CONFIGS[sim.selectedSeed];
    this.elHotbarSeedLabel.textContent = `${cfg.name} (${sim.seeds[sim.selectedSeed]})`;
    document.getElementById('seed-cnt-maize')!.textContent = String(sim.seeds.maize);
    document.getElementById('seed-cnt-marigold')!.textContent = String(sim.seeds.marigold);
    document.getElementById('seed-cnt-herbs')!.textContent = String(sim.seeds.herbs);
    document.querySelectorAll<HTMLButtonElement>('.seed-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.seed === sim.selectedSeed);
    });

    if (this.marketOpen) {
      this.renderMarket(sim);
    }
  }

  public renderMarket(sim: LakeSimulation): void {
    this.marketCacao.textContent = `${sim.cacao} Cacao`;
    this.marketEventNote.textContent = `${sim.activeEvent.title}: ${sim.activeEvent.description}`;
    this.marketAllianceBonus.textContent = `+${sim.getDailyAllianceBonus()} Cacao/day`;

    // Sell list
    const sellItems: Array<{ key: CropType | 'craft'; name: string; qty: number }> = [
      { key: 'maize', name: 'Maize', qty: sim.crops.maize },
      { key: 'marigold', name: 'Marigolds', qty: sim.crops.marigold },
      { key: 'herbs', name: 'Rare Herbs', qty: sim.crops.herbs },
      { key: 'craft', name: 'Craft Goods', qty: sim.craftGoods },
    ];

    this.marketSellList.innerHTML = sellItems
      .map((item) => {
        const price = sim.getSellPrice(item.key);
        return `
          <div class="trade-row">
            <div class="trade-info">
              <span class="trade-name">${item.name} (${item.qty})</span>
              <span class="trade-sub">Market rate: ${price} Cacao each</span>
            </div>
            <div class="trade-actions">
              <button class="mini-btn" data-sell="${item.key}" ${item.qty <= 0 ? 'disabled' : ''}>Sell 1 (+${price})</button>
            </div>
          </div>
        `;
      })
      .join('');

    this.marketSellList.querySelectorAll<HTMLButtonElement>('[data-sell]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sell as CropType | 'craft';
        this.cb.onSell(key);
      });
    });

    // Buy seeds list
    const seedTypes: CropType[] = ['maize', 'marigold', 'herbs'];
    this.marketBuyList.innerHTML = seedTypes
      .map((crop) => {
        const cfg = CROP_CONFIGS[crop];
        const packCost = cfg.seedCost * 3;
        return `
          <div class="trade-row">
            <div class="trade-info">
              <span class="trade-name">${cfg.name} Seeds (Owned: ${sim.seeds[crop]})</span>
              <span class="trade-sub">3 seeds for ${packCost} Cacao</span>
            </div>
            <div class="trade-actions">
              <button class="mini-btn" data-buy="${crop}" ${sim.cacao < packCost ? 'disabled' : ''}>Buy 3 (-${packCost})</button>
            </div>
          </div>
        `;
      })
      .join('');

    this.marketBuyList.querySelectorAll<HTMLButtonElement>('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const crop = btn.dataset.buy as CropType;
        this.cb.onBuySeeds(crop);
      });
    });

    // Altepetl relations
    this.altepetlList.innerHTML = sim.altepetls
      .map((town) => {
        const barColor =
          town.status === 'allied' ? '#48c982' : town.status === 'rival' ? '#ff6b4a' : '#f5c242';
        const statusLabel =
          town.status === 'allied' ? 'Allied (+14/day)' : town.status === 'rival' ? 'Rival Coalition!' : 'Neutral';
        const canGift = sim.crops.marigold >= 1 || sim.crops.maize >= 2;
        return `
          <div class="altepetl-card">
            <div class="altepetl-top">
              <div>
                <div class="trade-name">${town.name}</div>
                <div class="trade-sub">${town.specialty} • Relation ${town.relation}/100</div>
              </div>
              <span class="badge ${town.status}">${statusLabel}</span>
            </div>
            <div class="rel-bar">
              <div class="rel-fill" style="width:${town.relation}%; background:${barColor};"></div>
            </div>
            <div class="stance-row">
              <button class="mini-btn ${town.stance === 'fair' ? 'active' : ''}" data-town="${town.id}" data-stance="fair">Fair Pact (+Rel)</button>
              <button class="mini-btn ${town.stance === 'balanced' ? 'active' : ''}" data-town="${town.id}" data-stance="balanced">Balanced</button>
              <button class="mini-btn danger ${town.stance === 'heavy' ? 'active' : ''}" data-town="${town.id}" data-stance="heavy">Heavy Tax (-Rel)</button>
              <button class="mini-btn" data-gift="${town.id}" ${!canGift ? 'disabled' : ''}>Gift (+18 Rel)</button>
            </div>
          </div>
        `;
      })
      .join('');

    this.altepetlList.querySelectorAll<HTMLButtonElement>('[data-stance]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const townId = btn.dataset.town!;
        const stance = btn.dataset.stance as TributeStance;
        this.cb.onSetStance(townId, stance);
      });
    });

    this.altepetlList.querySelectorAll<HTMLButtonElement>('[data-gift]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.cb.onGiftTown(btn.dataset.gift!);
      });
    });
  }
}
