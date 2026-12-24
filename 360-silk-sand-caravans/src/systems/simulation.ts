import EventEmitter from 'eventemitter3';
import {
  ActiveEvent,
  CityId,
  CommodityId,
  RouteDef,
  RunStats,
  ScreenMode,
} from '../types';
import {
  CITIES,
  COMMODITIES,
  COMMODITY_ORDER,
  getOutgoingRoutes,
  getRouteBetween,
} from '../data/world';

export interface RouteCostBreakdown {
  days: number;
  baseWater: number;
  overloadWater: number;
  guideWaterSaved: number;
  totalWater: number;
  banditRisk: number;
  stormRisk: number;
  overloaded: boolean;
}

export class SilkRoadSimulation extends EventEmitter {
  public screen: ScreenMode = 'title';
  public stats: RunStats;
  public activeEvent: ActiveEvent | null = null;
  public paused = false;

  private travelTimer = 0;
  private travelDuration = 2.6; // seconds per leg in real-time visual glide
  private midEventTriggered = false;
  private rngSeed = 1337;

  constructor() {
    super();
    this.stats = this.createInitialStats();
  }

  private rand(): number {
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  private createInitialStats(): RunStats {
    this.rngSeed = (Date.now() & 0xfffffff) ^ 0x5a3c1f;
    const marketBooms: Partial<Record<CityId, CommodityId>> = {};
    const boomPool: CommodityId[] = ['silk', 'paper', 'spices', 'compass', 'horses', 'glass'];
    const hubIds: CityId[] = ['dunhuang', 'turpan', 'khotan', 'kashgar', 'samarkand', 'antioch'];
    for (const hub of hubIds) {
      const idx = Math.floor(this.rand() * boomPool.length);
      marketBooms[hub] = boomPool[idx];
    }

    return {
      gold: 260,
      water: 20,
      maxWater: 24,
      camels: 4,
      day: 1,
      culturalScore: 0,
      currentCity: 'changan',
      visitedCities: ['changan'],
      cargo: {
        silk: 0,
        paper: 0,
        horses: 0,
        glass: 0,
        spices: 0,
        compass: 0,
      },
      marketBooms,
      culturalClaimed: {},
      traveling: false,
      activeRoute: null,
      travelProgress: 0,
      hiredGuideForRoute: false,
      outcome: 'none',
      defeatReason: '',
      finalWealth: 260,
      eventsResolved: 0,
      goodsTraded: 0,
    };
  }

  public startNewExpedition(): void {
    this.stats = this.createInitialStats();
    this.activeEvent = null;
    this.paused = false;
    this.travelTimer = 0;
    this.midEventTriggered = false;
    this.screen = 'playing';
    this.emit('state-changed');
    this.emit('toast', "Welcome to Chang'an! Stock up at the Bazaar before departing west.");
  }

  public getLoad(): number {
    let total = 0;
    for (const id of COMMODITY_ORDER) {
      total += this.stats.cargo[id] * COMMODITIES[id].weight;
    }
    return total;
  }

  public getComfortableCapacity(): number {
    return this.stats.camels * 4;
  }

  public getMaxCapacity(): number {
    return this.stats.camels * 6;
  }

  public isOverloaded(): boolean {
    return this.getLoad() > this.getComfortableCapacity();
  }

  public getPrice(cityId: CityId, goodId: CommodityId, mode: 'buy' | 'sell'): number {
    const city = CITIES[cityId];
    const good = COMMODITIES[goodId];
    const base = Math.round(good.basePrice * city.priceMultipliers[goodId]);
    const isBoom = this.stats.marketBooms[cityId] === goodId;
    if (mode === 'sell') {
      return isBoom ? Math.round(base * 2) : base;
    }
    // Slight buy spread above sell when not booming; boom goods are pricey to buy too
    return isBoom ? Math.round(base * 1.85) : Math.max(8, Math.round(base * 1.05));
  }

  public getCurrentWealthEstimate(): number {
    let cargoVal = 0;
    for (const id of COMMODITY_ORDER) {
      cargoVal += this.stats.cargo[id] * this.getPrice(this.stats.currentCity, id, 'sell');
    }
    return this.stats.gold + cargoVal + this.stats.culturalScore * 5;
  }

  public buyGood(goodId: CommodityId): boolean {
    if (this.screen !== 'playing' || this.stats.traveling || this.activeEvent) return false;
    const price = this.getPrice(this.stats.currentCity, goodId, 'buy');
    const weight = COMMODITIES[goodId].weight;
    if (this.stats.gold < price) {
      this.emit('toast', 'Not enough gold for that commodity.');
      return false;
    }
    if (this.getLoad() + weight > this.getMaxCapacity()) {
      this.emit('toast', 'Caravan at absolute max load! Hire another camel or sell goods.');
      return false;
    }
    this.stats.gold -= price;
    this.stats.cargo[goodId] += 1;
    this.stats.goodsTraded += 1;
    this.emit('sfx', 'coin');
    this.emit('state-changed');
    return true;
  }

  public sellGood(goodId: CommodityId): boolean {
    if (this.screen !== 'playing' || this.stats.traveling || this.activeEvent) return false;
    if (this.stats.cargo[goodId] <= 0) return false;
    const price = this.getPrice(this.stats.currentCity, goodId, 'sell');
    this.stats.cargo[goodId] -= 1;
    this.stats.gold += price;
    this.stats.goodsTraded += 1;
    this.emit('sfx', 'coin');
    this.emit('state-changed');
    return true;
  }

  public sellAllOfGood(goodId: CommodityId): boolean {
    if (this.screen !== 'playing' || this.stats.traveling || this.activeEvent) return false;
    const count = this.stats.cargo[goodId];
    if (count <= 0) return false;
    const price = this.getPrice(this.stats.currentCity, goodId, 'sell');
    this.stats.cargo[goodId] = 0;
    this.stats.gold += price * count;
    this.stats.goodsTraded += count;
    this.emit('sfx', 'coin');
    this.emit('state-changed');
    return true;
  }

  public refillWater(units?: number): boolean {
    if (this.screen !== 'playing' || this.stats.traveling || this.activeEvent) return false;
    const needed = this.stats.maxWater - this.stats.water;
    if (needed <= 0) {
      this.emit('toast', 'Water skins are already completely full.');
      return false;
    }
    const city = CITIES[this.stats.currentCity];
    const desired = units ? Math.min(units, needed) : needed;
    const affordable = Math.floor(this.stats.gold / city.waterCostPerUnit);
    const actual = Math.min(desired, affordable);
    if (actual <= 0) {
      this.emit('toast', 'Not enough gold to buy oasis water.');
      return false;
    }
    this.stats.gold -= actual * city.waterCostPerUnit;
    this.stats.water += actual;
    this.emit('sfx', 'water');
    this.emit('toast', `Refilled +${actual} Water at ${city.name}.`);
    this.emit('state-changed');
    return true;
  }

  public hireCamel(): boolean {
    if (this.screen !== 'playing' || this.stats.traveling || this.activeEvent) return false;
    const city = CITIES[this.stats.currentCity];
    if (this.stats.camels >= 7) {
      this.emit('toast', 'Maximum caravan size (7 camels) reached.');
      return false;
    }
    if (this.stats.gold < city.camelCost) {
      this.emit('toast', `Need ${city.camelCost}g to hire another Bactrian camel.`);
      return false;
    }
    this.stats.gold -= city.camelCost;
    this.stats.camels += 1;
    this.stats.maxWater += 4;
    this.stats.water = Math.min(this.stats.maxWater, this.stats.water + 4);
    this.emit('sfx', 'camel_bell');
    this.emit('toast', 'Hired a hardy Bactrian camel! (+4 Capacity, +4 Max Water)');
    this.emit('state-changed');
    return true;
  }

  public estimateRoute(route: RouteDef, hireGuide: boolean): RouteCostBreakdown {
    const overloaded = this.isOverloaded();
    const baseWater = route.days * route.baseWaterPerDay;
    const overloadWater = overloaded ? route.days * 2 : 0;
    const guideWaterSaved = hireGuide ? route.days : 0;
    const totalWater = Math.max(route.days, baseWater + overloadWater - guideWaterSaved);
    const banditRisk = hireGuide ? route.banditRisk * 0.45 : route.banditRisk;
    const stormRisk = hireGuide ? route.stormRisk * 0.45 : route.stormRisk;
    return {
      days: route.days,
      baseWater,
      overloadWater,
      guideWaterSaved,
      totalWater,
      banditRisk,
      stormRisk,
      overloaded,
    };
  }

  public dispatchTo(destCityId: CityId, hireGuide = false): boolean {
    if (this.screen !== 'playing' || this.stats.traveling || this.activeEvent) return false;
    const route = getRouteBetween(this.stats.currentCity, destCityId);
    if (!route) return false;

    if (hireGuide) {
      if (this.stats.gold < route.guideCost) {
        this.emit('toast', `Not enough gold (${route.guideCost}g) to hire an oasis guide.`);
        return false;
      }
      this.stats.gold -= route.guideCost;
    }

    this.stats.traveling = true;
    this.stats.activeRoute = route;
    this.stats.travelProgress = 0;
    this.stats.hiredGuideForRoute = hireGuide;
    this.travelTimer = 0;
    this.travelDuration = 2.2 + route.days * 0.35;
    this.midEventTriggered = false;

    this.emit('sfx', 'camel_bell');
    this.emit('route-started', route);
    this.emit('state-changed');
    return true;
  }

  public update(dtSeconds: number): void {
    if (this.paused || this.screen !== 'playing' || !this.stats.traveling || !this.stats.activeRoute) {
      return;
    }
    if (this.activeEvent) return;

    this.travelTimer += dtSeconds;
    const progress = Math.min(1, this.travelTimer / this.travelDuration);
    this.stats.travelProgress = progress;

    // Trigger a mid-route desert event around 50% progress
    if (!this.midEventTriggered && progress >= 0.5) {
      this.midEventTriggered = true;
      const ev = this.rollMidRouteEvent(this.stats.activeRoute);
      if (ev) {
        this.activeEvent = ev;
        this.emit('sfx', 'event');
        this.emit('event-opened', ev);
        this.emit('state-changed');
        return;
      }
    }

    if (progress >= 1) {
      this.completeRoute();
    }
  }

  private rollMidRouteEvent(route: RouteDef): ActiveEvent | null {
    const est = this.estimateRoute(route, this.stats.hiredGuideForRoute);
    const projectedWaterAfter = this.stats.water - est.totalWater;

    // Priority 1: Emergency Barter if caravan is about to run dry and has Silk or Spices
    if (projectedWaterAfter <= 2 && (this.stats.cargo.silk > 0 || this.stats.cargo.spices > 0)) {
      const barterGood: CommodityId = this.stats.cargo.silk > 0 ? 'silk' : 'spices';
      const goodName = COMMODITIES[barterGood].name;
      return {
        id: 'emergency_barter',
        kicker: 'Desert Encounter • Emergency Barter',
        title: 'Passing Nomads Offer Water',
        body: `Your water skins are dangerously low in the ${route.label}! A clan of desert nomads hails your caravan and offers 8 skins of fresh spring water in exchange for 1 unit of ${goodName}.`,
        portrait: 'assets/sprites/caravan_master.png',
        choices: [
          {
            id: 'barter_accept',
            label: `Trade 1 ${goodName} for +8 Water`,
            detail: 'Ensures your caravan reaches the next oasis alive.',
            resolve: () => {
              this.stats.cargo[barterGood] -= 1;
              this.stats.water = Math.min(this.stats.maxWater, this.stats.water + 8);
              this.emit('sfx', 'water');
              return `Traded 1 ${goodName} with nomads and gained +8 Water!`;
            },
          },
          {
            id: 'barter_decline',
            label: 'Keep Cargo & Ration Water',
            detail: 'Save your goods, but risk dehydration before the oasis.',
            resolve: () => 'You decline the barter and press on under the blazing sun.',
          },
        ],
      };
    }

    // Priority 2: Camel Fatigue / Lost Cargo if overloaded
    if (est.overloaded && this.rand() < 0.65) {
      const ownedGoods = COMMODITY_ORDER.filter((id) => this.stats.cargo[id] > 0);
      const dropGood = ownedGoods.length > 0 ? ownedGoods[Math.floor(this.rand() * ownedGoods.length)] : null;
      return {
        id: 'camel_fatigue',
        kicker: 'Overload Hazard • Camel Fatigue',
        title: 'Straining Camels Slow in the Dunes',
        body: 'Your overloaded camels stumble across soft dunes, threatening to scatter packs that desert raiders might scavenge later.',
        portrait: 'assets/sprites/caravan_master.png',
        choices: [
          {
            id: 'rest_day',
            label: 'Rest Half a Day & Re-tie Packs',
            detail: 'Lose +1 Day and -3 Water, but protect all cargo.',
            resolve: () => {
              this.stats.day += 1;
              this.stats.water -= 3;
              return 'You rested the camels and secured every bundle (-1 Day, -3 Water).';
            },
          },
          {
            id: 'drop_cargo',
            label: dropGood ? `Lighten Load (Abandon 1 ${COMMODITIES[dropGood].name})` : 'Push Forward Slowly',
            detail: dropGood
              ? 'Drop 1 unit of cargo to spare your camels and save water.'
              : 'Costs +1 Day of travel.',
            resolve: () => {
              if (dropGood && this.stats.cargo[dropGood] > 0) {
                this.stats.cargo[dropGood] -= 1;
                return `Abandoned 1 ${COMMODITIES[dropGood].name} in the dunes to relieve camel fatigue.`;
              }
              this.stats.day += 1;
              return 'The caravan trudges onward at a crawl (+1 Day).';
            },
          },
        ],
      };
    }

    const roll = this.rand();

    // Priority 3: Sandstorm -> Storm Shelter
    if (roll < est.stormRisk) {
      const scoutCost = 24;
      return {
        id: 'storm_shelter',
        kicker: 'Desert Weather • Storm Shelter',
        title: 'Black Sandstorm on the Horizon!',
        body: 'A howling Taklamakan windstorm rises across the trail. Local oasis scouts offer to lead your camels into a sheltered canyon until the winds pass.',
        portrait: 'assets/sprites/caravan_master.png',
        choices: [
          {
            id: 'hire_scouts',
            label: `Hire Local Scouts (${scoutCost}g)`,
            detail: 'Safe shelter with zero water or cargo loss.',
            disabled: this.stats.gold < scoutCost,
            resolve: () => {
              this.stats.gold -= scoutCost;
              this.emit('sfx', 'coin');
              return `Paid ${scoutCost}g for canyon shelter; the caravan emerged unscathed!`;
            },
          },
          {
            id: 'brave_storm',
            label: 'Brave the Sandstorm',
            detail: 'Lose -3 Water and +1 Day; risk scattering 1 cargo item.',
            resolve: () => {
              this.stats.water -= 3;
              this.stats.day += 1;
              const owned = COMMODITY_ORDER.filter((id) => this.stats.cargo[id] > 0);
              if (owned.length > 0 && this.rand() < 0.5) {
                const lost = owned[Math.floor(this.rand() * owned.length)];
                this.stats.cargo[lost] -= 1;
                return `The sandstorm cost 3 Water, 1 Day, and scattered 1 ${COMMODITIES[lost].name}!`;
              }
              return 'You weathered the blinding sandstorm (-3 Water, +1 Day).';
            },
          },
        ],
      };
    }

    // Priority 4: Bandit Ambush
    if (roll < est.stormRisk + est.banditRisk) {
      const tribute = 30;
      return {
        id: 'bandit_ambush',
        kicker: 'Road Hazard • Steppe Raiders',
        title: 'Bandit Riders Block the Pass',
        body: 'Armed outriders emerge from behind a sandstone ridge, demanding a toll to let your silk caravan pass unharmed.',
        portrait: 'assets/sprites/caravan_master.png',
        choices: [
          {
            id: 'pay_tribute',
            label: `Pay Safe-Passage Tribute (${tribute}g)`,
            detail: 'Keep all cargo and camels safe.',
            disabled: this.stats.gold < tribute,
            resolve: () => {
              this.stats.gold -= tribute;
              this.emit('sfx', 'coin');
              return `Paid ${tribute}g tribute and rode safely past the raiders.`;
            },
          },
          ...(this.stats.hiredGuideForRoute
            ? [
                {
                  id: 'guide_detour',
                  label: 'Follow Your Oasis Guide’s Hidden Trail',
                  detail: 'Free! Your local guide slips past the ambush (-1 Water).',
                  resolve: () => {
                    this.stats.water -= 1;
                    return 'Your oasis guide led the caravan around the ambush through a dry ravine!';
                  },
                },
              ]
            : []),
          {
            id: 'flee_raiders',
            label: 'Dash Through the Dunes',
            detail: 'Risk dropping 1 cargo or losing 2 Water in the chase.',
            resolve: () => {
              this.stats.water -= 2;
              const owned = COMMODITY_ORDER.filter((id) => this.stats.cargo[id] > 0);
              if (owned.length > 0) {
                const lost = owned[Math.floor(this.rand() * owned.length)];
                this.stats.cargo[lost] -= 1;
                return `Outran the raiders, but dropped 1 ${COMMODITIES[lost].name} (-2 Water)!`;
              }
              return 'Your light caravan outran the raiders (-2 Water).';
            },
          },
        ],
      };
    }

    // Priority 5: Desert Mirage / Route Delay (25% chance if no guide)
    if (!this.stats.hiredGuideForRoute && this.rand() < 0.35) {
      return {
        id: 'desert_mirage',
        kicker: 'Desert Hazard • Desert Mirage',
        title: 'Shimmering Mirage Leads to a Dry Well',
        body: 'Heat shimmer along the dunes tricked your lead scout into detouring toward a dry salt basin. You lose a day returning to the cairn markers.',
        portrait: 'assets/sprites/caravan_master.png',
        choices: [
          {
            id: 'mirage_continue',
            label: 'Return to the Main Trail',
            detail: 'Lose +1 Day and -2 Water.',
            resolve: () => {
              this.stats.day += 1;
              this.stats.water -= 2;
              return 'Detour around the mirage cost 1 Day and 2 Water.';
            },
          },
        ],
      };
    }

    return null;
  }

  public resolveEventChoice(choiceId: string): void {
    if (!this.activeEvent) return;
    const choice = this.activeEvent.choices.find((c) => c.id === choiceId);
    if (!choice || choice.disabled) return;

    const msg = choice.resolve();
    this.stats.eventsResolved += 1;
    this.activeEvent = null;
    this.emit('toast', msg);

    // Check dehydration mid-journey
    if (this.stats.water <= 0) {
      this.triggerDefeat('Your caravan ran out of water in the scorching desert.');
      return;
    }

    this.emit('event-closed');
    this.emit('state-changed');
  }

  private completeRoute(): void {
    const route = this.stats.activeRoute;
    if (!route) return;

    const est = this.estimateRoute(route, this.stats.hiredGuideForRoute);
    this.stats.day += est.days;
    this.stats.water -= est.totalWater;
    this.stats.traveling = false;
    this.stats.activeRoute = null;
    this.stats.travelProgress = 0;
    this.stats.hiredGuideForRoute = false;

    if (this.stats.water <= 0) {
      this.stats.water = 0;
      this.triggerDefeat(
        `Your water skins ran dry on the ${route.label} just short of ${CITIES[route.to].name}.`
      );
      return;
    }

    this.stats.currentCity = route.to;
    if (!this.stats.visitedCities.includes(route.to)) {
      this.stats.visitedCities.push(route.to);
    }

    const city = CITIES[route.to];
    this.emit('arrived-city', city.id);

    // Check Cultural Diffusion bonus at western hubs (Kashgar, Samarkand, Antioch)
    const culturalEvent = this.checkCulturalDiffusion(city.id);

    if (city.id === 'antioch') {
      // If cultural diffusion applies at Antioch, apply it immediately before victory summary
      if (culturalEvent) {
        culturalEvent.choices[0].resolve();
      }
      this.triggerVictory();
      return;
    }

    if (culturalEvent) {
      this.activeEvent = culturalEvent;
      this.emit('sfx', 'event');
      this.emit('event-opened', culturalEvent);
      this.emit('state-changed');
      return;
    }

    // Chance of Toll Tax at non-Antioch oasis gates
    if (route.to !== 'changan' && this.rand() < 0.45) {
      const toll = 18;
      const tollEvent: ActiveEvent = {
        id: 'toll_tax',
        kicker: `${city.name} Gate • Toll Tax`,
        title: 'Local Guards Demand Bazaar Toll',
        body: `Garrison officers at the turquoise gate of ${city.name} inspect your camel train and levy a customs toll of ${toll}g to enter the grand caravanserai.`,
        portrait: 'assets/sprites/caravan_master.png',
        choices: [
          {
            id: 'pay_toll',
            label: `Pay Customs Toll (${toll}g)`,
            detail: 'Enter the bazaar smoothly with full guild standing.',
            disabled: this.stats.gold < toll,
            resolve: () => {
              this.stats.gold -= toll;
              this.emit('sfx', 'coin');
              return `Paid ${toll}g customs toll and entered ${city.name}.`;
            },
          },
          {
            id: 'negotiate_toll',
            label: 'Present Guild Seal & Negotiate',
            detail: 'Pay half if you have gold, or spend 1 Day waiting for clearance.',
            resolve: () => {
              const half = Math.min(this.stats.gold, Math.floor(toll / 2));
              this.stats.gold -= half;
              this.stats.day += 1;
              return `Negotiated customs down to ${half}g after a 1-day gate delay.`;
            },
          },
        ],
      };
      this.activeEvent = tollEvent;
      this.emit('sfx', 'event');
      this.emit('event-opened', tollEvent);
      this.emit('state-changed');
      return;
    }

    const boomGood = this.stats.marketBooms[city.id];
    const boomText = boomGood
      ? ` Market Boom: ${COMMODITIES[boomGood].name} sells for 2×!`
      : '';
    this.emit('toast', `Arrived in ${city.name}!${boomText}`);
    this.emit('state-changed');
  }

  private checkCulturalDiffusion(cityId: CityId): ActiveEvent | null {
    const city = CITIES[cityId];
    if (!city.culturalHub || this.stats.culturalClaimed[cityId]) return null;
    const papers = this.stats.cargo.paper;
    const compasses = this.stats.cargo.compass;
    if (papers <= 0 && compasses <= 0) return null;

    const hub = city.culturalHub;
    const pts = papers * hub.bonusPerPaper + compasses * hub.bonusPerCompass;
    const bonusGold = (papers + compasses) * hub.goldPerItem;

    return {
      id: `cultural_${cityId}`,
      kicker: 'Cultural Diffusion Milestone!',
      title: hub.flavorTitle,
      body: `${hub.flavorBody} (Carrying ${papers} Han Paper & ${compasses} Lodestone Compasses.)`,
      portrait: 'assets/sprites/caravan_master.png',
      choices: [
        {
          id: 'claim_culture',
          label: `Share Knowledge (+${pts} Culture, +${bonusGold}g)`,
          detail: 'You keep your cargo to sell at the bazaar as well!',
          resolve: () => {
            this.stats.culturalClaimed[cityId] = true;
            this.stats.culturalScore += pts;
            this.stats.gold += bonusGold;
            this.emit('sfx', 'victory');
            return `Cultural Diffusion! +${pts} Culture & +${bonusGold}g patronage at ${city.name}!`;
          },
        },
      ],
    };
  }

  private triggerVictory(): void {
    // Auto-sell remaining cargo at Antioch peak prices
    let cargoPayout = 0;
    for (const id of COMMODITY_ORDER) {
      const qty = this.stats.cargo[id];
      if (qty > 0) {
        cargoPayout += qty * this.getPrice('antioch', id, 'sell');
        this.stats.cargo[id] = 0;
      }
    }
    this.stats.gold += cargoPayout;
    this.stats.finalWealth = this.stats.gold + this.stats.culturalScore * 5;
    this.stats.outcome = 'victory';
    this.screen = 'gameover';
    this.emit('sfx', 'victory');
    this.emit('gameover', 'victory');
    this.emit('state-changed');
  }

  private triggerDefeat(reason: string): void {
    this.stats.outcome = 'defeat';
    this.stats.defeatReason = reason;
    this.stats.finalWealth = this.stats.gold + this.stats.culturalScore * 5;
    this.screen = 'gameover';
    this.emit('sfx', 'defeat');
    this.emit('gameover', 'defeat');
    this.emit('state-changed');
  }

  public getOutgoingRoutes(): RouteDef[] {
    return getOutgoingRoutes(this.stats.currentCity);
  }
}
