import { CITIES, COMMODITIES, COMMODITY_ORDER } from '../data/world';
import { ActiveEvent, CityId, RouteDef } from '../types';
import { SilkRoadSimulation } from '../systems/simulation';
import { GameAudio } from '../systems/audio';

export class OverlayUI {
  private sim: SilkRoadSimulation;
  private audio: GameAudio;

  private titleOverlay = document.getElementById('title-overlay')!;
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private travelBanner = document.getElementById('travel-banner')!;
  private toastBanner = document.getElementById('toast-banner')!;
  private modalBackdrop = document.getElementById('modal-backdrop')!;
  private modalBox = document.getElementById('modal-box')!;

  private statGold = document.getElementById('stat-gold')!;
  private statWater = document.getElementById('stat-water')!;
  private statWaterWrap = document.getElementById('stat-water-wrap')!;
  private statLoad = document.getElementById('stat-load')!;
  private statLoadWrap = document.getElementById('stat-load-wrap')!;
  private statDay = document.getElementById('stat-day')!;
  private statCulture = document.getElementById('stat-culture')!;
  private statCity = document.getElementById('stat-city')!;
  private dockCityName = document.getElementById('dock-city-name')!;
  private dockCityDesc = document.getElementById('dock-city-desc')!;
  private dockRoutes = document.getElementById('dock-routes')!;
  private btnMute = document.getElementById('btn-mute')!;
  private btnOpenBazaar = document.getElementById('btn-open-bazaar')!;
  private btnStartGame = document.getElementById('btn-start-game')!;

  private toastTimeout: number | null = null;
  private currentModal: 'none' | 'bazaar' | 'route' | 'event' | 'gameover' = 'none';
  private previewRoute: RouteDef | null = null;
  private hireGuideChecked = false;

  constructor(sim: SilkRoadSimulation, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;

    this.btnStartGame.addEventListener('click', () => {
      void this.audio.unlockAndStartBgm();
      this.audio.play('camel_bell');
      this.sim.startNewExpedition();
    });

    this.btnMute.addEventListener('click', () => {
      void this.audio.unlockAndStartBgm();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
    });

    this.btnOpenBazaar.addEventListener('click', () => {
      this.audio.play('click');
      this.openBazaar();
    });

    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop && (this.currentModal === 'bazaar' || this.currentModal === 'route')) {
        this.closeModal();
      }
    });

    this.sim.on('state-changed', () => this.render());
    this.sim.on('toast', (msg: string) => this.showToast(msg));
    this.sim.on('event-opened', (ev: ActiveEvent) => this.openEventModal(ev));
    this.sim.on('event-closed', () => {
      if (this.currentModal === 'event') this.closeModal();
    });
    this.sim.on('gameover', () => this.openGameOverModal());
    this.sim.on('sfx', (key: any) => this.audio.play(key));

    this.btnMute.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';
    this.render();
  }

  public showToast(msg: string): void {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.add('visible');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.toastBanner.classList.remove('visible');
    }, 3400);
  }

  public render(): void {
    const s = this.sim.stats;
    const onTitle = this.sim.screen === 'title';

    this.titleOverlay.classList.toggle('hidden', !onTitle);
    this.hudTop.classList.toggle('hidden', onTitle);
    this.hudBottom.classList.toggle('hidden', onTitle || s.traveling || this.sim.screen === 'gameover');

    if (s.traveling && s.activeRoute) {
      this.travelBanner.textContent = `Caravan traveling: ${CITIES[s.activeRoute.from].name} → ${CITIES[s.activeRoute.to].name} (${s.activeRoute.branchTag})`;
      this.travelBanner.classList.add('visible');
    } else {
      this.travelBanner.classList.remove('visible');
    }

    const load = this.sim.getLoad();
    const comfy = this.sim.getComfortableCapacity();
    const overloaded = this.sim.isOverloaded();
    const city = CITIES[s.currentCity];

    this.statGold.textContent = `${s.gold}g`;
    this.statWater.textContent = `${s.water} / ${s.maxWater}`;
    this.statWaterWrap.classList.toggle('danger', s.water <= 5);
    this.statWaterWrap.classList.toggle('warn', s.water > 5 && s.water <= 9);

    this.statLoad.textContent = `${load}/${comfy} (${s.camels} Camels)${overloaded ? ' OVERLOAD' : ''}`;
    this.statLoadWrap.classList.toggle('warn', overloaded);

    this.statDay.textContent = `Day ${s.day}`;
    this.statCulture.textContent = `${s.culturalScore} pts`;
    this.statCity.textContent = city.name;

    this.dockCityName.textContent = `${city.name} — ${city.region}`;
    const boomGood = s.marketBooms[s.currentCity];
    this.dockCityDesc.textContent = boomGood
      ? `Market Boom: ${COMMODITIES[boomGood].name} pays 2× here!`
      : city.subtitle;

    // Render outgoing route buttons in bottom dock
    this.dockRoutes.innerHTML = '';
    const routes = this.sim.getOutgoingRoutes();
    for (const r of routes) {
      const est = this.sim.estimateRoute(r, false);
      const btn = document.createElement('button');
      btn.className = 'route-chip';
      btn.innerHTML = `
        <span class="r-title">Dispatch → ${CITIES[r.to].name}</span>
        <span class="r-meta">${r.branchTag} • ${est.days}d • ${est.totalWater} Water</span>
      `;
      btn.addEventListener('click', () => {
        this.audio.play('click');
        this.openRouteModal(r);
      });
      this.dockRoutes.appendChild(btn);
    }

    // Keep open modals live-updated when stats change
    if (this.currentModal === 'bazaar') {
      this.renderBazaarContents();
    } else if (this.currentModal === 'route' && this.previewRoute) {
      this.renderRouteContents(this.previewRoute);
    }
  }

  public openBazaar(): void {
    if (this.sim.screen !== 'playing' || this.sim.stats.traveling || this.sim.activeEvent) return;
    this.toastBanner.classList.remove('visible');
    this.currentModal = 'bazaar';
    this.modalBackdrop.classList.remove('hidden');
    this.renderBazaarContents();
  }

  public openRouteByCity(destCityId: CityId): void {
    if (this.sim.screen !== 'playing' || this.sim.stats.traveling || this.sim.activeEvent) return;
    const routes = this.sim.getOutgoingRoutes();
    const match = routes.find((r) => r.to === destCityId);
    if (match) {
      this.openRouteModal(match);
    } else if (destCityId === this.sim.stats.currentCity) {
      this.openBazaar();
    } else {
      this.showToast(`Reach ${CITIES[destCityId].name} via the connected oasis trail first.`);
    }
  }

  public openRouteModal(route: RouteDef): void {
    this.toastBanner.classList.remove('visible');
    this.currentModal = 'route';
    this.previewRoute = route;
    this.hireGuideChecked = false;
    this.modalBackdrop.classList.remove('hidden');
    this.renderRouteContents(route);
  }

  public closeModal(): void {
    this.currentModal = 'none';
    this.previewRoute = null;
    this.modalBackdrop.classList.add('hidden');
  }

  private renderBazaarContents(): void {
    const s = this.sim.stats;
    const city = CITIES[s.currentCity];
    const boomGood = s.marketBooms[s.currentCity];
    const load = this.sim.getLoad();
    const comfy = this.sim.getComfortableCapacity();
    const maxCap = this.sim.getMaxCapacity();
    const waterNeeded = s.maxWater - s.water;
    const fillCost = waterNeeded * city.waterCostPerUnit;

    this.modalBox.innerHTML = `
      <div class="modal-header">
        <div>
          <h2>${city.name} Bazaar &amp; Caravan Ledger</h2>
          <div class="subtitle">${city.region} • Gold: ${s.gold}g • Load: ${load}/${comfy} (Max ${maxCap})</div>
        </div>
        <button class="btn-secondary" id="modal-close-btn">Done</button>
      </div>
      <div class="modal-body">
        ${
          boomGood
            ? `<div class="boom-banner">★ MARKET BOOM: ${COMMODITIES[boomGood].name} sells for DOUBLE (2×) profit in ${city.name}!</div>`
            : ''
        }
        <div class="bazaar-top-strip">
          <div class="supply-group">
            <strong>Oasis Well (${city.waterCostPerUnit}g / Water):</strong>
            <button class="btn-secondary" id="btn-water-4" ${waterNeeded <= 0 || s.gold < city.waterCostPerUnit ? 'disabled' : ''}>+4 Water</button>
            <button class="btn-primary" id="btn-water-fill" ${waterNeeded <= 0 || s.gold < city.waterCostPerUnit ? 'disabled' : ''}>Fill Skins (${fillCost}g)</button>
          </div>
          <div class="supply-group">
            <strong>Caravanserai Stable:</strong>
            <button class="btn-gold" id="btn-hire-camel" ${s.camels >= 7 || s.gold < city.camelCost ? 'disabled' : ''}>Hire Camel (${city.camelCost}g)</button>
          </div>
        </div>
        ${
          this.sim.isOverloaded()
            ? `<div class="warning-box">⚠ Camels Overloaded (${load}/${comfy})! Desert legs will drain +2 extra Water per day and risk Camel Fatigue.</div>`
            : ''
        }
        <div class="goods-grid" id="bazaar-goods-grid"></div>
      </div>
      <div class="modal-footer">
        <span style="font-size:13px;color:#5a3e21;font-weight:700;">Tip: Carry Han Paper &amp; Lodestone Compasses to Kashgar, Samarkand, and Antioch for Cultural Diffusion bonuses!</span>
        <button class="btn-primary" id="modal-done-btn">Return to Map</button>
      </div>
    `;

    const grid = this.modalBox.querySelector('#bazaar-goods-grid')!;
    for (const id of COMMODITY_ORDER) {
      const def = COMMODITIES[id];
      const buyP = this.sim.getPrice(s.currentCity, id, 'buy');
      const sellP = this.sim.getPrice(s.currentCity, id, 'sell');
      const qty = s.cargo[id];
      const mult = city.priceMultipliers[id];
      const isBoom = boomGood === id;

      let badgeHtml = '';
      if (isBoom) badgeHtml += `<span class="tag boom">2× Boom</span>`;
      else if (mult <= 0.88) badgeHtml += `<span class="tag cheap">Cheap</span>`;
      else if (mult >= 1.35) badgeHtml += `<span class="tag high">High Value</span>`;
      if (def.culturalItem) badgeHtml += `<span class="tag culture">Culture</span>`;

      const card = document.createElement('div');
      card.className = `good-card${isBoom ? ' boom' : ''}`;
      card.innerHTML = `
        <img class="good-medallion" src="${def.icon}" alt="${def.name}" />
        <div class="good-info">
          <div class="good-title-row">
            <span class="good-name">${def.name}</span>
            ${badgeHtml}
          </div>
          <div class="good-meta">Buy: <strong>${buyP}g</strong> • Sell: <strong>${sellP}g</strong> • Wt: ${def.weight}</div>
          <div class="good-meta" style="font-size:12px;">${def.shortDesc}</div>
        </div>
        <div class="good-actions">
          <div class="good-qty-row">
            <button class="qty-btn" data-sell="${id}" ${qty <= 0 ? 'disabled' : ''}>-</button>
            <span class="qty-count">${qty}</span>
            <button class="qty-btn" data-buy="${id}" ${s.gold < buyP || load + def.weight > maxCap ? 'disabled' : ''}>+</button>
          </div>
          ${qty > 1 ? `<button class="qty-btn" style="font-size:12px;padding:0 8px;min-height:28px;" data-sellall="${id}">Sell All</button>` : ''}
        </div>
      `;
      grid.appendChild(card);
    }

    this.modalBox.querySelector('#modal-close-btn')?.addEventListener('click', () => this.closeModal());
    this.modalBox.querySelector('#modal-done-btn')?.addEventListener('click', () => this.closeModal());
    this.modalBox.querySelector('#btn-water-4')?.addEventListener('click', () => this.sim.refillWater(4));
    this.modalBox.querySelector('#btn-water-fill')?.addEventListener('click', () => this.sim.refillWater());
    this.modalBox.querySelector('#btn-hire-camel')?.addEventListener('click', () => this.sim.hireCamel());

    this.modalBox.querySelectorAll('[data-buy]').forEach((el) => {
      el.addEventListener('click', () => this.sim.buyGood(el.getAttribute('data-buy') as any));
    });
    this.modalBox.querySelectorAll('[data-sell]').forEach((el) => {
      el.addEventListener('click', () => this.sim.sellGood(el.getAttribute('data-sell') as any));
    });
    this.modalBox.querySelectorAll('[data-sellall]').forEach((el) => {
      el.addEventListener('click', () => this.sim.sellAllOfGood(el.getAttribute('data-sellall') as any));
    });
  }

  private renderRouteContents(route: RouteDef): void {
    const s = this.sim.stats;
    const est = this.sim.estimateRoute(route, this.hireGuideChecked);
    const dest = CITIES[route.to];
    const canAffordGuide = s.gold >= route.guideCost;
    const waterShort = s.water <= est.totalWater;

    this.modalBox.innerHTML = `
      <div class="modal-header">
        <div>
          <h2>Dispatch Caravan: ${CITIES[route.from].name} → ${dest.name}</h2>
          <div class="subtitle">${route.branchTag} • ${route.label}</div>
        </div>
        <button class="btn-secondary" id="route-close-btn">Cancel</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;font-size:15px;color:#4a3119;">${route.terrainNote}</p>
        <div class="route-preview-grid">
          <div class="stat-tile">
            <div class="k">Travel Time</div>
            <div class="v">${est.days} Days</div>
          </div>
          <div class="stat-tile">
            <div class="k">Water Needed</div>
            <div class="v" style="color:${waterShort ? '#a8322d' : '#135d61'};">${est.totalWater} / ${s.water}</div>
          </div>
          <div class="stat-tile">
            <div class="k">Bandit Risk</div>
            <div class="v">${Math.round(est.banditRisk * 100)}%</div>
          </div>
          <div class="stat-tile">
            <div class="k">Storm Risk</div>
            <div class="v">${Math.round(est.stormRisk * 100)}%</div>
          </div>
        </div>
        ${
          est.overloaded
            ? `<div class="warning-box">⚠ Overloaded Camels add +${est.overloadWater} Water drain on this leg and increase Camel Fatigue risk.</div>`
            : ''
        }
        ${
          waterShort
            ? `<div class="warning-box">⚠ Danger: Your current water (${s.water}) is not enough to survive this stretch! Refill water at the Bazaar or hire a local guide.</div>`
            : ''
        }
        <div class="guide-box">
          <div>
            <strong style="font-size:16px;color:#0e4f52;">Hire Local Oasis Guide (${route.guideCost}g)</strong>
            <div style="font-size:13px;color:#275a5c;">Cuts Bandit &amp; Storm risk by 55%, saves ${route.days} Water, and unlocks hidden desert trails.</div>
          </div>
          <button class="${this.hireGuideChecked ? 'btn-primary' : 'btn-secondary'}" id="btn-toggle-guide" ${!canAffordGuide && !this.hireGuideChecked ? 'disabled' : ''}>
            ${this.hireGuideChecked ? '✓ Guide Hired' : `Hire Guide (${route.guideCost}g)`}
          </button>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" id="route-bazaar-btn">Open Bazaar First</button>
        <button class="btn-primary" id="route-depart-btn">Depart for ${dest.name}</button>
      </div>
    `;

    this.modalBox.querySelector('#route-close-btn')?.addEventListener('click', () => this.closeModal());
    this.modalBox.querySelector('#route-bazaar-btn')?.addEventListener('click', () => this.openBazaar());
    this.modalBox.querySelector('#btn-toggle-guide')?.addEventListener('click', () => {
      this.audio.play('click');
      this.hireGuideChecked = !this.hireGuideChecked;
      this.renderRouteContents(route);
    });
    this.modalBox.querySelector('#route-depart-btn')?.addEventListener('click', () => {
      const ok = this.sim.dispatchTo(route.to, this.hireGuideChecked);
      if (ok) this.closeModal();
    });
  }

  private openEventModal(ev: ActiveEvent): void {
    this.currentModal = 'event';
    this.modalBackdrop.classList.remove('hidden');

    this.modalBox.innerHTML = `
      <div class="modal-header">
        <div>
          <h2>${ev.title}</h2>
          <div class="subtitle">${ev.kicker}</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="event-layout">
          <img class="event-portrait" src="${ev.portrait || 'assets/sprites/caravan_master.png'}" alt="Caravan Master" />
          <p class="event-copy">${ev.body}</p>
        </div>
        <div class="event-choices" id="event-choices-list"></div>
      </div>
    `;

    const list = this.modalBox.querySelector('#event-choices-list')!;
    for (const ch of ev.choices) {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.disabled = !!ch.disabled;
      btn.innerHTML = `
        <div>
          <strong>${ch.label}</strong>
          <span>${ch.detail}</span>
        </div>
      `;
      btn.addEventListener('click', () => {
        this.audio.play('click');
        this.sim.resolveEventChoice(ch.id);
      });
      list.appendChild(btn);
    }
  }

  private openGameOverModal(): void {
    const s = this.sim.stats;
    this.currentModal = 'gameover';
    this.modalBackdrop.classList.remove('hidden');

    const isWin = s.outcome === 'victory';
    const rank =
      s.finalWealth >= 950
        ? 'Grand Silk Road Emissary'
        : s.finalWealth >= 650
          ? 'Master Caravan Guildlord'
          : 'Seasoned Oasis Trader';

    this.modalBox.innerHTML = `
      <div class="modal-header">
        <div>
          <h2>${isWin ? 'Caravan Reached Antioch!' : 'Expedition Lost in the Sands'}</h2>
          <div class="subtitle">${isWin ? `Guild Rank: ${rank}` : 'The Taklamakan claims another caravan'}</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="event-layout">
          <img class="event-portrait" src="assets/sprites/caravan_master.png" alt="Caravan Master" />
          <p class="event-copy">
            ${
              isWin
                ? `Your camel train rolled into the Mediterranean bazaars of Antioch on Day ${s.day}! Remaining cargo was sold at peak western rates, and your cultural exchange enriched cities across Eurasia.`
                : s.defeatReason
            }
          </p>
        </div>
        <div class="route-preview-grid">
          <div class="stat-tile">
            <div class="k">Final Gold</div>
            <div class="v">${s.gold}g</div>
          </div>
          <div class="stat-tile">
            <div class="k">Culture Score</div>
            <div class="v">${s.culturalScore} pts</div>
          </div>
          <div class="stat-tile">
            <div class="k">Journey Days</div>
            <div class="v">${s.day} Days</div>
          </div>
          <div class="stat-tile">
            <div class="k">Guild Wealth</div>
            <div class="v" style="color:#135d61;">${s.finalWealth}</div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <span style="font-size:13px;color:#5a3e21;font-weight:700;">Cities Visited: ${s.visitedCities.map((id) => CITIES[id].name).join(' → ')}</span>
        <button class="btn-primary" id="btn-play-again">${isWin ? 'Dispatch New Expedition' : 'Retry Expedition'}</button>
      </div>
    `;

    this.modalBox.querySelector('#btn-play-again')?.addEventListener('click', () => {
      this.audio.play('camel_bell');
      this.closeModal();
      this.sim.startNewExpedition();
    });
  }
}
