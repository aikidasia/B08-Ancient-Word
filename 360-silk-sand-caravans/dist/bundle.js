(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-scm0DI/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-scm0DI/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/world.ts
  var COMMODITIES = {
    silk: {
      id: "silk",
      name: "Imperial Silk",
      weight: 1,
      basePrice: 40,
      icon: "assets/sprites/medallion_silk.png",
      shortDesc: "Lightweight, prized in western bazaars & nomad barters."
    },
    paper: {
      id: "paper",
      name: "Han Paper",
      weight: 1,
      basePrice: 28,
      icon: "assets/sprites/medallion_paper.png",
      culturalItem: true,
      shortDesc: "Unlocks Cultural Diffusion bonuses at western hubs."
    },
    spices: {
      id: "spices",
      name: "Tea & Spices",
      weight: 2,
      basePrice: 32,
      icon: "assets/sprites/medallion_spices.png",
      shortDesc: "Steady oasis demand; aromatic luxury across the dunes."
    },
    compass: {
      id: "compass",
      name: "Lodestone Compass",
      weight: 1,
      basePrice: 45,
      icon: "assets/sprites/medallion_compass.png",
      culturalItem: true,
      shortDesc: "Han navigation craft; high Cultural Diffusion bonus."
    },
    horses: {
      id: "horses",
      name: "Ferghana Horses",
      weight: 3,
      basePrice: 60,
      icon: "assets/sprites/medallion_horses.png",
      shortDesc: "Heavy load, lucrative in Central Asian & Levantine markets."
    },
    glass: {
      id: "glass",
      name: "Blown Glassware",
      weight: 2,
      basePrice: 52,
      icon: "assets/sprites/medallion_glass.png",
      shortDesc: "Rare western craft traded at high spreads along the road."
    }
  };
  var COMMODITY_ORDER = [
    "silk",
    "paper",
    "compass",
    "spices",
    "horses",
    "glass"
  ];
  var CITIES = {
    changan: {
      id: "changan",
      name: "Chang'an",
      region: "Han Imperial Capital",
      subtitle: "Eastern terminus \u2014 abundant silk, paper, and lodestone compasses.",
      xNorm: 0.87,
      yNorm: 0.56,
      spriteKey: "imperial_city",
      waterCostPerUnit: 2,
      camelCost: 55,
      priceMultipliers: {
        silk: 0.72,
        paper: 0.7,
        compass: 0.78,
        spices: 0.85,
        horses: 1.35,
        glass: 1.45
      }
    },
    dunhuang: {
      id: "dunhuang",
      name: "Dunhuang",
      region: "Hexi Corridor Oasis",
      subtitle: "Gateway to the Taklamakan \u2014 choose the Northern or Southern rim.",
      xNorm: 0.71,
      yNorm: 0.5,
      spriteKey: "oasis_city",
      waterCostPerUnit: 3,
      camelCost: 60,
      priceMultipliers: {
        silk: 0.92,
        paper: 0.9,
        compass: 0.95,
        spices: 0.95,
        horses: 1.15,
        glass: 1.25
      }
    },
    turpan: {
      id: "turpan",
      name: "Turpan",
      region: "Northern Taklamakan Rim",
      subtitle: "Karez-irrigated basin oasis famous for horses, melons, and steppe trade.",
      xNorm: 0.57,
      yNorm: 0.27,
      spriteKey: "oasis_city",
      waterCostPerUnit: 3,
      camelCost: 65,
      priceMultipliers: {
        silk: 1.18,
        paper: 1.12,
        compass: 1.1,
        spices: 0.86,
        horses: 0.78,
        glass: 1.15
      }
    },
    khotan: {
      id: "khotan",
      name: "Khotan",
      region: "Southern Taklamakan Rim",
      subtitle: "Kunlun foothill oasis famed for nephrite jade and fine textiles.",
      xNorm: 0.56,
      yNorm: 0.69,
      spriteKey: "oasis_city",
      waterCostPerUnit: 3,
      camelCost: 62,
      priceMultipliers: {
        silk: 1.15,
        paper: 1.2,
        compass: 1.15,
        spices: 1.18,
        horses: 1.05,
        glass: 0.84
      }
    },
    kashgar: {
      id: "kashgar",
      name: "Kashgar",
      region: "Western Tarim Convergence",
      subtitle: "Grand Sunday bazaar where Northern & Southern desert trails reunite.",
      xNorm: 0.41,
      yNorm: 0.49,
      spriteKey: "oasis_city",
      waterCostPerUnit: 4,
      camelCost: 70,
      priceMultipliers: {
        silk: 1.38,
        paper: 1.34,
        compass: 1.32,
        spices: 1.24,
        horses: 0.82,
        glass: 0.9
      },
      culturalHub: {
        bonusPerPaper: 14,
        bonusPerCompass: 18,
        goldPerItem: 18,
        flavorTitle: "Cultural Diffusion at Kashgar",
        flavorBody: "Caravan scribes in Kashgar marvel at your Han hemp paper and lodestone compasses! Translators copy Buddhist and trade texts across languages, proving how Silk Road oases exchanged ideas alongside cargo."
      }
    },
    samarkand: {
      id: "samarkand",
      name: "Samarkand",
      region: "Sogdian Crossroads",
      subtitle: "Turquoise-domed jewel of Central Asia \u2014 scholars crave Han paper & silk.",
      xNorm: 0.27,
      yNorm: 0.36,
      spriteKey: "oasis_city",
      waterCostPerUnit: 3,
      camelCost: 75,
      priceMultipliers: {
        silk: 1.65,
        paper: 1.68,
        compass: 1.55,
        spices: 1.42,
        horses: 1.22,
        glass: 0.85
      },
      culturalHub: {
        bonusPerPaper: 22,
        bonusPerCompass: 26,
        goldPerItem: 26,
        flavorTitle: "Paper & Navigation Reach Samarkand",
        flavorBody: "Sogdian master artisans and astronomers study your Han papermaking scrolls and magnetic compasses. Samarkand will soon become Central Asia\u2019s famed center of paper mills and scholarship!"
      }
    },
    antioch: {
      id: "antioch",
      name: "Antioch",
      region: "Mediterranean Terminus",
      subtitle: "Western gateway to the Roman world \u2014 peak prices for Eastern luxuries.",
      xNorm: 0.14,
      yNorm: 0.51,
      spriteKey: "oasis_city",
      waterCostPerUnit: 2,
      camelCost: 80,
      priceMultipliers: {
        silk: 2.15,
        paper: 1.95,
        compass: 1.85,
        spices: 1.68,
        horses: 1.45,
        glass: 1.15
      },
      culturalHub: {
        bonusPerPaper: 30,
        bonusPerCompass: 35,
        goldPerItem: 35,
        flavorTitle: "East Meets Mediterranean at Antioch",
        flavorBody: "Mediterranean merchants and philosophers celebrate the arrival of Han silk, paper, and lodestone compasses in Antioch\u2014completing the overland bridge of goods, art, and knowledge across Eurasia!"
      }
    }
  };
  var ROUTES = [
    {
      id: "changan_dunhuang",
      from: "changan",
      to: "dunhuang",
      label: "Hexi Corridor",
      branchTag: "Main Imperial Road",
      days: 3,
      baseWaterPerDay: 2,
      banditRisk: 0.18,
      stormRisk: 0.14,
      guideCost: 22,
      waypoints: [
        [0.82, 0.52],
        [0.76, 0.53]
      ],
      terrainNote: "Well-patrolled watchtower corridor leading to the edge of the sands."
    },
    {
      id: "dunhuang_turpan",
      from: "dunhuang",
      to: "turpan",
      label: "Northern Rim via Turpan",
      branchTag: "Northern Route",
      days: 3,
      baseWaterPerDay: 3,
      banditRisk: 0.34,
      stormRisk: 0.2,
      guideCost: 28,
      waypoints: [
        [0.67, 0.39],
        [0.62, 0.31]
      ],
      terrainNote: "Faster northern Tian Shan foothills; higher steppe bandit activity."
    },
    {
      id: "dunhuang_khotan",
      from: "dunhuang",
      to: "khotan",
      label: "Southern Rim via Khotan",
      branchTag: "Southern Route",
      days: 4,
      baseWaterPerDay: 2,
      banditRisk: 0.16,
      stormRisk: 0.36,
      guideCost: 26,
      waypoints: [
        [0.66, 0.62],
        [0.61, 0.71]
      ],
      terrainNote: "Safer from raiders, but shifting Taklamakan dunes bring sandstorms & mirages."
    },
    {
      id: "turpan_kashgar",
      from: "turpan",
      to: "kashgar",
      label: "Northern Tarim Trail",
      branchTag: "Northern Route",
      days: 3,
      baseWaterPerDay: 3,
      banditRisk: 0.28,
      stormRisk: 0.22,
      guideCost: 30,
      waypoints: [
        [0.5, 0.34],
        [0.45, 0.42]
      ],
      terrainNote: "Skirts dry salt flats before descending into Kashgar\u2019s oasis gardens."
    },
    {
      id: "khotan_kashgar",
      from: "khotan",
      to: "kashgar",
      label: "Jade Oasis Trail",
      branchTag: "Southern Route",
      days: 3,
      baseWaterPerDay: 2,
      banditRisk: 0.18,
      stormRisk: 0.28,
      guideCost: 28,
      waypoints: [
        [0.49, 0.66],
        [0.44, 0.58]
      ],
      terrainNote: "Follows glacial meltwater streams along the southern desert edge."
    },
    {
      id: "kashgar_samarkand",
      from: "kashgar",
      to: "samarkand",
      label: "Pamir Mountain Pass",
      branchTag: "Central Crossing",
      days: 4,
      baseWaterPerDay: 2,
      banditRisk: 0.26,
      stormRisk: 0.3,
      guideCost: 35,
      waypoints: [
        [0.35, 0.45],
        [0.31, 0.4]
      ],
      terrainNote: "High-altitude passes where mountain winds test overloaded camels."
    },
    {
      id: "samarkand_antioch",
      from: "samarkand",
      to: "antioch",
      label: "Western Caravanserai Road",
      branchTag: "Final Stretch",
      days: 4,
      baseWaterPerDay: 3,
      banditRisk: 0.24,
      stormRisk: 0.24,
      guideCost: 38,
      waypoints: [
        [0.22, 0.42],
        [0.18, 0.48]
      ],
      terrainNote: "The grand final stretch across Persia to the Mediterranean gates of Antioch."
    }
  ];
  function getOutgoingRoutes(cityId) {
    return ROUTES.filter((r) => r.from === cityId);
  }
  function getRouteBetween(from, to) {
    return ROUTES.find((r) => r.from === from && r.to === to);
  }

  // src/systems/simulation.ts
  var SilkRoadSimulation = class extends eventemitter3_default {
    screen = "title";
    stats;
    activeEvent = null;
    paused = false;
    travelTimer = 0;
    travelDuration = 2.6;
    // seconds per leg in real-time visual glide
    midEventTriggered = false;
    rngSeed = 1337;
    constructor() {
      super();
      this.stats = this.createInitialStats();
    }
    rand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    createInitialStats() {
      this.rngSeed = Date.now() & 268435455 ^ 5913631;
      const marketBooms = {};
      const boomPool = ["silk", "paper", "spices", "compass", "horses", "glass"];
      const hubIds = ["dunhuang", "turpan", "khotan", "kashgar", "samarkand", "antioch"];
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
        currentCity: "changan",
        visitedCities: ["changan"],
        cargo: {
          silk: 0,
          paper: 0,
          horses: 0,
          glass: 0,
          spices: 0,
          compass: 0
        },
        marketBooms,
        culturalClaimed: {},
        traveling: false,
        activeRoute: null,
        travelProgress: 0,
        hiredGuideForRoute: false,
        outcome: "none",
        defeatReason: "",
        finalWealth: 260,
        eventsResolved: 0,
        goodsTraded: 0
      };
    }
    startNewExpedition() {
      this.stats = this.createInitialStats();
      this.activeEvent = null;
      this.paused = false;
      this.travelTimer = 0;
      this.midEventTriggered = false;
      this.screen = "playing";
      this.emit("state-changed");
      this.emit("toast", "Welcome to Chang'an! Stock up at the Bazaar before departing west.");
    }
    getLoad() {
      let total = 0;
      for (const id of COMMODITY_ORDER) {
        total += this.stats.cargo[id] * COMMODITIES[id].weight;
      }
      return total;
    }
    getComfortableCapacity() {
      return this.stats.camels * 4;
    }
    getMaxCapacity() {
      return this.stats.camels * 6;
    }
    isOverloaded() {
      return this.getLoad() > this.getComfortableCapacity();
    }
    getPrice(cityId, goodId, mode) {
      const city = CITIES[cityId];
      const good = COMMODITIES[goodId];
      const base = Math.round(good.basePrice * city.priceMultipliers[goodId]);
      const isBoom = this.stats.marketBooms[cityId] === goodId;
      if (mode === "sell") {
        return isBoom ? Math.round(base * 2) : base;
      }
      return isBoom ? Math.round(base * 1.85) : Math.max(8, Math.round(base * 1.05));
    }
    getCurrentWealthEstimate() {
      let cargoVal = 0;
      for (const id of COMMODITY_ORDER) {
        cargoVal += this.stats.cargo[id] * this.getPrice(this.stats.currentCity, id, "sell");
      }
      return this.stats.gold + cargoVal + this.stats.culturalScore * 5;
    }
    buyGood(goodId) {
      if (this.screen !== "playing" || this.stats.traveling || this.activeEvent) return false;
      const price = this.getPrice(this.stats.currentCity, goodId, "buy");
      const weight = COMMODITIES[goodId].weight;
      if (this.stats.gold < price) {
        this.emit("toast", "Not enough gold for that commodity.");
        return false;
      }
      if (this.getLoad() + weight > this.getMaxCapacity()) {
        this.emit("toast", "Caravan at absolute max load! Hire another camel or sell goods.");
        return false;
      }
      this.stats.gold -= price;
      this.stats.cargo[goodId] += 1;
      this.stats.goodsTraded += 1;
      this.emit("sfx", "coin");
      this.emit("state-changed");
      return true;
    }
    sellGood(goodId) {
      if (this.screen !== "playing" || this.stats.traveling || this.activeEvent) return false;
      if (this.stats.cargo[goodId] <= 0) return false;
      const price = this.getPrice(this.stats.currentCity, goodId, "sell");
      this.stats.cargo[goodId] -= 1;
      this.stats.gold += price;
      this.stats.goodsTraded += 1;
      this.emit("sfx", "coin");
      this.emit("state-changed");
      return true;
    }
    sellAllOfGood(goodId) {
      if (this.screen !== "playing" || this.stats.traveling || this.activeEvent) return false;
      const count = this.stats.cargo[goodId];
      if (count <= 0) return false;
      const price = this.getPrice(this.stats.currentCity, goodId, "sell");
      this.stats.cargo[goodId] = 0;
      this.stats.gold += price * count;
      this.stats.goodsTraded += count;
      this.emit("sfx", "coin");
      this.emit("state-changed");
      return true;
    }
    refillWater(units) {
      if (this.screen !== "playing" || this.stats.traveling || this.activeEvent) return false;
      const needed = this.stats.maxWater - this.stats.water;
      if (needed <= 0) {
        this.emit("toast", "Water skins are already completely full.");
        return false;
      }
      const city = CITIES[this.stats.currentCity];
      const desired = units ? Math.min(units, needed) : needed;
      const affordable = Math.floor(this.stats.gold / city.waterCostPerUnit);
      const actual = Math.min(desired, affordable);
      if (actual <= 0) {
        this.emit("toast", "Not enough gold to buy oasis water.");
        return false;
      }
      this.stats.gold -= actual * city.waterCostPerUnit;
      this.stats.water += actual;
      this.emit("sfx", "water");
      this.emit("toast", `Refilled +${actual} Water at ${city.name}.`);
      this.emit("state-changed");
      return true;
    }
    hireCamel() {
      if (this.screen !== "playing" || this.stats.traveling || this.activeEvent) return false;
      const city = CITIES[this.stats.currentCity];
      if (this.stats.camels >= 7) {
        this.emit("toast", "Maximum caravan size (7 camels) reached.");
        return false;
      }
      if (this.stats.gold < city.camelCost) {
        this.emit("toast", `Need ${city.camelCost}g to hire another Bactrian camel.`);
        return false;
      }
      this.stats.gold -= city.camelCost;
      this.stats.camels += 1;
      this.stats.maxWater += 4;
      this.stats.water = Math.min(this.stats.maxWater, this.stats.water + 4);
      this.emit("sfx", "camel_bell");
      this.emit("toast", "Hired a hardy Bactrian camel! (+4 Capacity, +4 Max Water)");
      this.emit("state-changed");
      return true;
    }
    estimateRoute(route, hireGuide) {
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
        overloaded
      };
    }
    dispatchTo(destCityId, hireGuide = false) {
      if (this.screen !== "playing" || this.stats.traveling || this.activeEvent) return false;
      const route = getRouteBetween(this.stats.currentCity, destCityId);
      if (!route) return false;
      if (hireGuide) {
        if (this.stats.gold < route.guideCost) {
          this.emit("toast", `Not enough gold (${route.guideCost}g) to hire an oasis guide.`);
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
      this.emit("sfx", "camel_bell");
      this.emit("route-started", route);
      this.emit("state-changed");
      return true;
    }
    update(dtSeconds) {
      if (this.paused || this.screen !== "playing" || !this.stats.traveling || !this.stats.activeRoute) {
        return;
      }
      if (this.activeEvent) return;
      this.travelTimer += dtSeconds;
      const progress = Math.min(1, this.travelTimer / this.travelDuration);
      this.stats.travelProgress = progress;
      if (!this.midEventTriggered && progress >= 0.5) {
        this.midEventTriggered = true;
        const ev = this.rollMidRouteEvent(this.stats.activeRoute);
        if (ev) {
          this.activeEvent = ev;
          this.emit("sfx", "event");
          this.emit("event-opened", ev);
          this.emit("state-changed");
          return;
        }
      }
      if (progress >= 1) {
        this.completeRoute();
      }
    }
    rollMidRouteEvent(route) {
      const est = this.estimateRoute(route, this.stats.hiredGuideForRoute);
      const projectedWaterAfter = this.stats.water - est.totalWater;
      if (projectedWaterAfter <= 2 && (this.stats.cargo.silk > 0 || this.stats.cargo.spices > 0)) {
        const barterGood = this.stats.cargo.silk > 0 ? "silk" : "spices";
        const goodName = COMMODITIES[barterGood].name;
        return {
          id: "emergency_barter",
          kicker: "Desert Encounter \u2022 Emergency Barter",
          title: "Passing Nomads Offer Water",
          body: `Your water skins are dangerously low in the ${route.label}! A clan of desert nomads hails your caravan and offers 8 skins of fresh spring water in exchange for 1 unit of ${goodName}.`,
          portrait: "assets/sprites/caravan_master.png",
          choices: [
            {
              id: "barter_accept",
              label: `Trade 1 ${goodName} for +8 Water`,
              detail: "Ensures your caravan reaches the next oasis alive.",
              resolve: () => {
                this.stats.cargo[barterGood] -= 1;
                this.stats.water = Math.min(this.stats.maxWater, this.stats.water + 8);
                this.emit("sfx", "water");
                return `Traded 1 ${goodName} with nomads and gained +8 Water!`;
              }
            },
            {
              id: "barter_decline",
              label: "Keep Cargo & Ration Water",
              detail: "Save your goods, but risk dehydration before the oasis.",
              resolve: () => "You decline the barter and press on under the blazing sun."
            }
          ]
        };
      }
      if (est.overloaded && this.rand() < 0.65) {
        const ownedGoods = COMMODITY_ORDER.filter((id) => this.stats.cargo[id] > 0);
        const dropGood = ownedGoods.length > 0 ? ownedGoods[Math.floor(this.rand() * ownedGoods.length)] : null;
        return {
          id: "camel_fatigue",
          kicker: "Overload Hazard \u2022 Camel Fatigue",
          title: "Straining Camels Slow in the Dunes",
          body: "Your overloaded camels stumble across soft dunes, threatening to scatter packs that desert raiders might scavenge later.",
          portrait: "assets/sprites/caravan_master.png",
          choices: [
            {
              id: "rest_day",
              label: "Rest Half a Day & Re-tie Packs",
              detail: "Lose +1 Day and -3 Water, but protect all cargo.",
              resolve: () => {
                this.stats.day += 1;
                this.stats.water -= 3;
                return "You rested the camels and secured every bundle (-1 Day, -3 Water).";
              }
            },
            {
              id: "drop_cargo",
              label: dropGood ? `Lighten Load (Abandon 1 ${COMMODITIES[dropGood].name})` : "Push Forward Slowly",
              detail: dropGood ? "Drop 1 unit of cargo to spare your camels and save water." : "Costs +1 Day of travel.",
              resolve: () => {
                if (dropGood && this.stats.cargo[dropGood] > 0) {
                  this.stats.cargo[dropGood] -= 1;
                  return `Abandoned 1 ${COMMODITIES[dropGood].name} in the dunes to relieve camel fatigue.`;
                }
                this.stats.day += 1;
                return "The caravan trudges onward at a crawl (+1 Day).";
              }
            }
          ]
        };
      }
      const roll = this.rand();
      if (roll < est.stormRisk) {
        const scoutCost = 24;
        return {
          id: "storm_shelter",
          kicker: "Desert Weather \u2022 Storm Shelter",
          title: "Black Sandstorm on the Horizon!",
          body: "A howling Taklamakan windstorm rises across the trail. Local oasis scouts offer to lead your camels into a sheltered canyon until the winds pass.",
          portrait: "assets/sprites/caravan_master.png",
          choices: [
            {
              id: "hire_scouts",
              label: `Hire Local Scouts (${scoutCost}g)`,
              detail: "Safe shelter with zero water or cargo loss.",
              disabled: this.stats.gold < scoutCost,
              resolve: () => {
                this.stats.gold -= scoutCost;
                this.emit("sfx", "coin");
                return `Paid ${scoutCost}g for canyon shelter; the caravan emerged unscathed!`;
              }
            },
            {
              id: "brave_storm",
              label: "Brave the Sandstorm",
              detail: "Lose -3 Water and +1 Day; risk scattering 1 cargo item.",
              resolve: () => {
                this.stats.water -= 3;
                this.stats.day += 1;
                const owned = COMMODITY_ORDER.filter((id) => this.stats.cargo[id] > 0);
                if (owned.length > 0 && this.rand() < 0.5) {
                  const lost = owned[Math.floor(this.rand() * owned.length)];
                  this.stats.cargo[lost] -= 1;
                  return `The sandstorm cost 3 Water, 1 Day, and scattered 1 ${COMMODITIES[lost].name}!`;
                }
                return "You weathered the blinding sandstorm (-3 Water, +1 Day).";
              }
            }
          ]
        };
      }
      if (roll < est.stormRisk + est.banditRisk) {
        const tribute = 30;
        return {
          id: "bandit_ambush",
          kicker: "Road Hazard \u2022 Steppe Raiders",
          title: "Bandit Riders Block the Pass",
          body: "Armed outriders emerge from behind a sandstone ridge, demanding a toll to let your silk caravan pass unharmed.",
          portrait: "assets/sprites/caravan_master.png",
          choices: [
            {
              id: "pay_tribute",
              label: `Pay Safe-Passage Tribute (${tribute}g)`,
              detail: "Keep all cargo and camels safe.",
              disabled: this.stats.gold < tribute,
              resolve: () => {
                this.stats.gold -= tribute;
                this.emit("sfx", "coin");
                return `Paid ${tribute}g tribute and rode safely past the raiders.`;
              }
            },
            ...this.stats.hiredGuideForRoute ? [
              {
                id: "guide_detour",
                label: "Follow Your Oasis Guide\u2019s Hidden Trail",
                detail: "Free! Your local guide slips past the ambush (-1 Water).",
                resolve: () => {
                  this.stats.water -= 1;
                  return "Your oasis guide led the caravan around the ambush through a dry ravine!";
                }
              }
            ] : [],
            {
              id: "flee_raiders",
              label: "Dash Through the Dunes",
              detail: "Risk dropping 1 cargo or losing 2 Water in the chase.",
              resolve: () => {
                this.stats.water -= 2;
                const owned = COMMODITY_ORDER.filter((id) => this.stats.cargo[id] > 0);
                if (owned.length > 0) {
                  const lost = owned[Math.floor(this.rand() * owned.length)];
                  this.stats.cargo[lost] -= 1;
                  return `Outran the raiders, but dropped 1 ${COMMODITIES[lost].name} (-2 Water)!`;
                }
                return "Your light caravan outran the raiders (-2 Water).";
              }
            }
          ]
        };
      }
      if (!this.stats.hiredGuideForRoute && this.rand() < 0.35) {
        return {
          id: "desert_mirage",
          kicker: "Desert Hazard \u2022 Desert Mirage",
          title: "Shimmering Mirage Leads to a Dry Well",
          body: "Heat shimmer along the dunes tricked your lead scout into detouring toward a dry salt basin. You lose a day returning to the cairn markers.",
          portrait: "assets/sprites/caravan_master.png",
          choices: [
            {
              id: "mirage_continue",
              label: "Return to the Main Trail",
              detail: "Lose +1 Day and -2 Water.",
              resolve: () => {
                this.stats.day += 1;
                this.stats.water -= 2;
                return "Detour around the mirage cost 1 Day and 2 Water.";
              }
            }
          ]
        };
      }
      return null;
    }
    resolveEventChoice(choiceId) {
      if (!this.activeEvent) return;
      const choice = this.activeEvent.choices.find((c) => c.id === choiceId);
      if (!choice || choice.disabled) return;
      const msg = choice.resolve();
      this.stats.eventsResolved += 1;
      this.activeEvent = null;
      this.emit("toast", msg);
      if (this.stats.water <= 0) {
        this.triggerDefeat("Your caravan ran out of water in the scorching desert.");
        return;
      }
      this.emit("event-closed");
      this.emit("state-changed");
    }
    completeRoute() {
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
      this.emit("arrived-city", city.id);
      const culturalEvent = this.checkCulturalDiffusion(city.id);
      if (city.id === "antioch") {
        if (culturalEvent) {
          culturalEvent.choices[0].resolve();
        }
        this.triggerVictory();
        return;
      }
      if (culturalEvent) {
        this.activeEvent = culturalEvent;
        this.emit("sfx", "event");
        this.emit("event-opened", culturalEvent);
        this.emit("state-changed");
        return;
      }
      if (route.to !== "changan" && this.rand() < 0.45) {
        const toll = 18;
        const tollEvent = {
          id: "toll_tax",
          kicker: `${city.name} Gate \u2022 Toll Tax`,
          title: "Local Guards Demand Bazaar Toll",
          body: `Garrison officers at the turquoise gate of ${city.name} inspect your camel train and levy a customs toll of ${toll}g to enter the grand caravanserai.`,
          portrait: "assets/sprites/caravan_master.png",
          choices: [
            {
              id: "pay_toll",
              label: `Pay Customs Toll (${toll}g)`,
              detail: "Enter the bazaar smoothly with full guild standing.",
              disabled: this.stats.gold < toll,
              resolve: () => {
                this.stats.gold -= toll;
                this.emit("sfx", "coin");
                return `Paid ${toll}g customs toll and entered ${city.name}.`;
              }
            },
            {
              id: "negotiate_toll",
              label: "Present Guild Seal & Negotiate",
              detail: "Pay half if you have gold, or spend 1 Day waiting for clearance.",
              resolve: () => {
                const half = Math.min(this.stats.gold, Math.floor(toll / 2));
                this.stats.gold -= half;
                this.stats.day += 1;
                return `Negotiated customs down to ${half}g after a 1-day gate delay.`;
              }
            }
          ]
        };
        this.activeEvent = tollEvent;
        this.emit("sfx", "event");
        this.emit("event-opened", tollEvent);
        this.emit("state-changed");
        return;
      }
      const boomGood = this.stats.marketBooms[city.id];
      const boomText = boomGood ? ` Market Boom: ${COMMODITIES[boomGood].name} sells for 2\xD7!` : "";
      this.emit("toast", `Arrived in ${city.name}!${boomText}`);
      this.emit("state-changed");
    }
    checkCulturalDiffusion(cityId) {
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
        kicker: "Cultural Diffusion Milestone!",
        title: hub.flavorTitle,
        body: `${hub.flavorBody} (Carrying ${papers} Han Paper & ${compasses} Lodestone Compasses.)`,
        portrait: "assets/sprites/caravan_master.png",
        choices: [
          {
            id: "claim_culture",
            label: `Share Knowledge (+${pts} Culture, +${bonusGold}g)`,
            detail: "You keep your cargo to sell at the bazaar as well!",
            resolve: () => {
              this.stats.culturalClaimed[cityId] = true;
              this.stats.culturalScore += pts;
              this.stats.gold += bonusGold;
              this.emit("sfx", "victory");
              return `Cultural Diffusion! +${pts} Culture & +${bonusGold}g patronage at ${city.name}!`;
            }
          }
        ]
      };
    }
    triggerVictory() {
      let cargoPayout = 0;
      for (const id of COMMODITY_ORDER) {
        const qty = this.stats.cargo[id];
        if (qty > 0) {
          cargoPayout += qty * this.getPrice("antioch", id, "sell");
          this.stats.cargo[id] = 0;
        }
      }
      this.stats.gold += cargoPayout;
      this.stats.finalWealth = this.stats.gold + this.stats.culturalScore * 5;
      this.stats.outcome = "victory";
      this.screen = "gameover";
      this.emit("sfx", "victory");
      this.emit("gameover", "victory");
      this.emit("state-changed");
    }
    triggerDefeat(reason) {
      this.stats.outcome = "defeat";
      this.stats.defeatReason = reason;
      this.stats.finalWealth = this.stats.gold + this.stats.culturalScore * 5;
      this.screen = "gameover";
      this.emit("sfx", "defeat");
      this.emit("gameover", "defeat");
      this.emit("state-changed");
    }
    getOutgoingRoutes() {
      return getOutgoingRoutes(this.stats.currentCity);
    }
  };

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/systems/audio.ts
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "silk_sand_caravans_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.mgr.load({
          bgm: "assets/audio/desert_theme.mp3",
          coin: "assets/audio/sfx_coin.wav",
          camel_bell: "assets/audio/sfx_camel_bell.wav",
          water: "assets/audio/sfx_water.wav",
          event: "assets/audio/sfx_event.wav",
          click: "assets/audio/sfx_click.wav",
          victory: "assets/audio/sfx_victory.wav",
          defeat: "assets/audio/sfx_defeat.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    play(key, rate = 1) {
      this.mgr.playSfx(key, { rate, jitter: 0.04 });
    }
    toggleMute() {
      const muted = this.mgr.toggleMute();
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/ui/overlay.ts
  var OverlayUI = class {
    sim;
    audio;
    titleOverlay = document.getElementById("title-overlay");
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    travelBanner = document.getElementById("travel-banner");
    toastBanner = document.getElementById("toast-banner");
    modalBackdrop = document.getElementById("modal-backdrop");
    modalBox = document.getElementById("modal-box");
    statGold = document.getElementById("stat-gold");
    statWater = document.getElementById("stat-water");
    statWaterWrap = document.getElementById("stat-water-wrap");
    statLoad = document.getElementById("stat-load");
    statLoadWrap = document.getElementById("stat-load-wrap");
    statDay = document.getElementById("stat-day");
    statCulture = document.getElementById("stat-culture");
    statCity = document.getElementById("stat-city");
    dockCityName = document.getElementById("dock-city-name");
    dockCityDesc = document.getElementById("dock-city-desc");
    dockRoutes = document.getElementById("dock-routes");
    btnMute = document.getElementById("btn-mute");
    btnOpenBazaar = document.getElementById("btn-open-bazaar");
    btnStartGame = document.getElementById("btn-start-game");
    toastTimeout = null;
    currentModal = "none";
    previewRoute = null;
    hireGuideChecked = false;
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.btnStartGame.addEventListener("click", () => {
        void this.audio.unlockAndStartBgm();
        this.audio.play("camel_bell");
        this.sim.startNewExpedition();
      });
      this.btnMute.addEventListener("click", () => {
        void this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.btnOpenBazaar.addEventListener("click", () => {
        this.audio.play("click");
        this.openBazaar();
      });
      this.modalBackdrop.addEventListener("click", (e) => {
        if (e.target === this.modalBackdrop && (this.currentModal === "bazaar" || this.currentModal === "route")) {
          this.closeModal();
        }
      });
      this.sim.on("state-changed", () => this.render());
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("event-opened", (ev) => this.openEventModal(ev));
      this.sim.on("event-closed", () => {
        if (this.currentModal === "event") this.closeModal();
      });
      this.sim.on("gameover", () => this.openGameOverModal());
      this.sim.on("sfx", (key) => this.audio.play(key));
      this.btnMute.textContent = this.audio.isMuted() ? "Sound: Off" : "Sound: On";
      this.render();
    }
    showToast(msg) {
      this.toastBanner.textContent = msg;
      this.toastBanner.classList.add("visible");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.toastBanner.classList.remove("visible");
      }, 3400);
    }
    render() {
      const s = this.sim.stats;
      const onTitle = this.sim.screen === "title";
      this.titleOverlay.classList.toggle("hidden", !onTitle);
      this.hudTop.classList.toggle("hidden", onTitle);
      this.hudBottom.classList.toggle("hidden", onTitle || s.traveling || this.sim.screen === "gameover");
      if (s.traveling && s.activeRoute) {
        this.travelBanner.textContent = `Caravan traveling: ${CITIES[s.activeRoute.from].name} \u2192 ${CITIES[s.activeRoute.to].name} (${s.activeRoute.branchTag})`;
        this.travelBanner.classList.add("visible");
      } else {
        this.travelBanner.classList.remove("visible");
      }
      const load = this.sim.getLoad();
      const comfy = this.sim.getComfortableCapacity();
      const overloaded = this.sim.isOverloaded();
      const city = CITIES[s.currentCity];
      this.statGold.textContent = `${s.gold}g`;
      this.statWater.textContent = `${s.water} / ${s.maxWater}`;
      this.statWaterWrap.classList.toggle("danger", s.water <= 5);
      this.statWaterWrap.classList.toggle("warn", s.water > 5 && s.water <= 9);
      this.statLoad.textContent = `${load}/${comfy} (${s.camels} Camels)${overloaded ? " OVERLOAD" : ""}`;
      this.statLoadWrap.classList.toggle("warn", overloaded);
      this.statDay.textContent = `Day ${s.day}`;
      this.statCulture.textContent = `${s.culturalScore} pts`;
      this.statCity.textContent = city.name;
      this.dockCityName.textContent = `${city.name} \u2014 ${city.region}`;
      const boomGood = s.marketBooms[s.currentCity];
      this.dockCityDesc.textContent = boomGood ? `Market Boom: ${COMMODITIES[boomGood].name} pays 2\xD7 here!` : city.subtitle;
      this.dockRoutes.innerHTML = "";
      const routes = this.sim.getOutgoingRoutes();
      for (const r of routes) {
        const est = this.sim.estimateRoute(r, false);
        const btn = document.createElement("button");
        btn.className = "route-chip";
        btn.innerHTML = `
        <span class="r-title">Dispatch \u2192 ${CITIES[r.to].name}</span>
        <span class="r-meta">${r.branchTag} \u2022 ${est.days}d \u2022 ${est.totalWater} Water</span>
      `;
        btn.addEventListener("click", () => {
          this.audio.play("click");
          this.openRouteModal(r);
        });
        this.dockRoutes.appendChild(btn);
      }
      if (this.currentModal === "bazaar") {
        this.renderBazaarContents();
      } else if (this.currentModal === "route" && this.previewRoute) {
        this.renderRouteContents(this.previewRoute);
      }
    }
    openBazaar() {
      if (this.sim.screen !== "playing" || this.sim.stats.traveling || this.sim.activeEvent) return;
      this.toastBanner.classList.remove("visible");
      this.currentModal = "bazaar";
      this.modalBackdrop.classList.remove("hidden");
      this.renderBazaarContents();
    }
    openRouteByCity(destCityId) {
      if (this.sim.screen !== "playing" || this.sim.stats.traveling || this.sim.activeEvent) return;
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
    openRouteModal(route) {
      this.toastBanner.classList.remove("visible");
      this.currentModal = "route";
      this.previewRoute = route;
      this.hireGuideChecked = false;
      this.modalBackdrop.classList.remove("hidden");
      this.renderRouteContents(route);
    }
    closeModal() {
      this.currentModal = "none";
      this.previewRoute = null;
      this.modalBackdrop.classList.add("hidden");
    }
    renderBazaarContents() {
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
          <div class="subtitle">${city.region} \u2022 Gold: ${s.gold}g \u2022 Load: ${load}/${comfy} (Max ${maxCap})</div>
        </div>
        <button class="btn-secondary" id="modal-close-btn">Done</button>
      </div>
      <div class="modal-body">
        ${boomGood ? `<div class="boom-banner">\u2605 MARKET BOOM: ${COMMODITIES[boomGood].name} sells for DOUBLE (2\xD7) profit in ${city.name}!</div>` : ""}
        <div class="bazaar-top-strip">
          <div class="supply-group">
            <strong>Oasis Well (${city.waterCostPerUnit}g / Water):</strong>
            <button class="btn-secondary" id="btn-water-4" ${waterNeeded <= 0 || s.gold < city.waterCostPerUnit ? "disabled" : ""}>+4 Water</button>
            <button class="btn-primary" id="btn-water-fill" ${waterNeeded <= 0 || s.gold < city.waterCostPerUnit ? "disabled" : ""}>Fill Skins (${fillCost}g)</button>
          </div>
          <div class="supply-group">
            <strong>Caravanserai Stable:</strong>
            <button class="btn-gold" id="btn-hire-camel" ${s.camels >= 7 || s.gold < city.camelCost ? "disabled" : ""}>Hire Camel (${city.camelCost}g)</button>
          </div>
        </div>
        ${this.sim.isOverloaded() ? `<div class="warning-box">\u26A0 Camels Overloaded (${load}/${comfy})! Desert legs will drain +2 extra Water per day and risk Camel Fatigue.</div>` : ""}
        <div class="goods-grid" id="bazaar-goods-grid"></div>
      </div>
      <div class="modal-footer">
        <span style="font-size:13px;color:#5a3e21;font-weight:700;">Tip: Carry Han Paper &amp; Lodestone Compasses to Kashgar, Samarkand, and Antioch for Cultural Diffusion bonuses!</span>
        <button class="btn-primary" id="modal-done-btn">Return to Map</button>
      </div>
    `;
      const grid = this.modalBox.querySelector("#bazaar-goods-grid");
      for (const id of COMMODITY_ORDER) {
        const def = COMMODITIES[id];
        const buyP = this.sim.getPrice(s.currentCity, id, "buy");
        const sellP = this.sim.getPrice(s.currentCity, id, "sell");
        const qty = s.cargo[id];
        const mult = city.priceMultipliers[id];
        const isBoom = boomGood === id;
        let badgeHtml = "";
        if (isBoom) badgeHtml += `<span class="tag boom">2\xD7 Boom</span>`;
        else if (mult <= 0.88) badgeHtml += `<span class="tag cheap">Cheap</span>`;
        else if (mult >= 1.35) badgeHtml += `<span class="tag high">High Value</span>`;
        if (def.culturalItem) badgeHtml += `<span class="tag culture">Culture</span>`;
        const card = document.createElement("div");
        card.className = `good-card${isBoom ? " boom" : ""}`;
        card.innerHTML = `
        <img class="good-medallion" src="${def.icon}" alt="${def.name}" />
        <div class="good-info">
          <div class="good-title-row">
            <span class="good-name">${def.name}</span>
            ${badgeHtml}
          </div>
          <div class="good-meta">Buy: <strong>${buyP}g</strong> \u2022 Sell: <strong>${sellP}g</strong> \u2022 Wt: ${def.weight}</div>
          <div class="good-meta" style="font-size:12px;">${def.shortDesc}</div>
        </div>
        <div class="good-actions">
          <div class="good-qty-row">
            <button class="qty-btn" data-sell="${id}" ${qty <= 0 ? "disabled" : ""}>-</button>
            <span class="qty-count">${qty}</span>
            <button class="qty-btn" data-buy="${id}" ${s.gold < buyP || load + def.weight > maxCap ? "disabled" : ""}>+</button>
          </div>
          ${qty > 1 ? `<button class="qty-btn" style="font-size:12px;padding:0 8px;min-height:28px;" data-sellall="${id}">Sell All</button>` : ""}
        </div>
      `;
        grid.appendChild(card);
      }
      this.modalBox.querySelector("#modal-close-btn")?.addEventListener("click", () => this.closeModal());
      this.modalBox.querySelector("#modal-done-btn")?.addEventListener("click", () => this.closeModal());
      this.modalBox.querySelector("#btn-water-4")?.addEventListener("click", () => this.sim.refillWater(4));
      this.modalBox.querySelector("#btn-water-fill")?.addEventListener("click", () => this.sim.refillWater());
      this.modalBox.querySelector("#btn-hire-camel")?.addEventListener("click", () => this.sim.hireCamel());
      this.modalBox.querySelectorAll("[data-buy]").forEach((el) => {
        el.addEventListener("click", () => this.sim.buyGood(el.getAttribute("data-buy")));
      });
      this.modalBox.querySelectorAll("[data-sell]").forEach((el) => {
        el.addEventListener("click", () => this.sim.sellGood(el.getAttribute("data-sell")));
      });
      this.modalBox.querySelectorAll("[data-sellall]").forEach((el) => {
        el.addEventListener("click", () => this.sim.sellAllOfGood(el.getAttribute("data-sellall")));
      });
    }
    renderRouteContents(route) {
      const s = this.sim.stats;
      const est = this.sim.estimateRoute(route, this.hireGuideChecked);
      const dest = CITIES[route.to];
      const canAffordGuide = s.gold >= route.guideCost;
      const waterShort = s.water <= est.totalWater;
      this.modalBox.innerHTML = `
      <div class="modal-header">
        <div>
          <h2>Dispatch Caravan: ${CITIES[route.from].name} \u2192 ${dest.name}</h2>
          <div class="subtitle">${route.branchTag} \u2022 ${route.label}</div>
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
            <div class="v" style="color:${waterShort ? "#a8322d" : "#135d61"};">${est.totalWater} / ${s.water}</div>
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
        ${est.overloaded ? `<div class="warning-box">\u26A0 Overloaded Camels add +${est.overloadWater} Water drain on this leg and increase Camel Fatigue risk.</div>` : ""}
        ${waterShort ? `<div class="warning-box">\u26A0 Danger: Your current water (${s.water}) is not enough to survive this stretch! Refill water at the Bazaar or hire a local guide.</div>` : ""}
        <div class="guide-box">
          <div>
            <strong style="font-size:16px;color:#0e4f52;">Hire Local Oasis Guide (${route.guideCost}g)</strong>
            <div style="font-size:13px;color:#275a5c;">Cuts Bandit &amp; Storm risk by 55%, saves ${route.days} Water, and unlocks hidden desert trails.</div>
          </div>
          <button class="${this.hireGuideChecked ? "btn-primary" : "btn-secondary"}" id="btn-toggle-guide" ${!canAffordGuide && !this.hireGuideChecked ? "disabled" : ""}>
            ${this.hireGuideChecked ? "\u2713 Guide Hired" : `Hire Guide (${route.guideCost}g)`}
          </button>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" id="route-bazaar-btn">Open Bazaar First</button>
        <button class="btn-primary" id="route-depart-btn">Depart for ${dest.name}</button>
      </div>
    `;
      this.modalBox.querySelector("#route-close-btn")?.addEventListener("click", () => this.closeModal());
      this.modalBox.querySelector("#route-bazaar-btn")?.addEventListener("click", () => this.openBazaar());
      this.modalBox.querySelector("#btn-toggle-guide")?.addEventListener("click", () => {
        this.audio.play("click");
        this.hireGuideChecked = !this.hireGuideChecked;
        this.renderRouteContents(route);
      });
      this.modalBox.querySelector("#route-depart-btn")?.addEventListener("click", () => {
        const ok = this.sim.dispatchTo(route.to, this.hireGuideChecked);
        if (ok) this.closeModal();
      });
    }
    openEventModal(ev) {
      this.currentModal = "event";
      this.modalBackdrop.classList.remove("hidden");
      this.modalBox.innerHTML = `
      <div class="modal-header">
        <div>
          <h2>${ev.title}</h2>
          <div class="subtitle">${ev.kicker}</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="event-layout">
          <img class="event-portrait" src="${ev.portrait || "assets/sprites/caravan_master.png"}" alt="Caravan Master" />
          <p class="event-copy">${ev.body}</p>
        </div>
        <div class="event-choices" id="event-choices-list"></div>
      </div>
    `;
      const list = this.modalBox.querySelector("#event-choices-list");
      for (const ch of ev.choices) {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.disabled = !!ch.disabled;
        btn.innerHTML = `
        <div>
          <strong>${ch.label}</strong>
          <span>${ch.detail}</span>
        </div>
      `;
        btn.addEventListener("click", () => {
          this.audio.play("click");
          this.sim.resolveEventChoice(ch.id);
        });
        list.appendChild(btn);
      }
    }
    openGameOverModal() {
      const s = this.sim.stats;
      this.currentModal = "gameover";
      this.modalBackdrop.classList.remove("hidden");
      const isWin = s.outcome === "victory";
      const rank = s.finalWealth >= 950 ? "Grand Silk Road Emissary" : s.finalWealth >= 650 ? "Master Caravan Guildlord" : "Seasoned Oasis Trader";
      this.modalBox.innerHTML = `
      <div class="modal-header">
        <div>
          <h2>${isWin ? "Caravan Reached Antioch!" : "Expedition Lost in the Sands"}</h2>
          <div class="subtitle">${isWin ? `Guild Rank: ${rank}` : "The Taklamakan claims another caravan"}</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="event-layout">
          <img class="event-portrait" src="assets/sprites/caravan_master.png" alt="Caravan Master" />
          <p class="event-copy">
            ${isWin ? `Your camel train rolled into the Mediterranean bazaars of Antioch on Day ${s.day}! Remaining cargo was sold at peak western rates, and your cultural exchange enriched cities across Eurasia.` : s.defeatReason}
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
        <span style="font-size:13px;color:#5a3e21;font-weight:700;">Cities Visited: ${s.visitedCities.map((id) => CITIES[id].name).join(" \u2192 ")}</span>
        <button class="btn-primary" id="btn-play-again">${isWin ? "Dispatch New Expedition" : "Retry Expedition"}</button>
      </div>
    `;
      this.modalBox.querySelector("#btn-play-again")?.addEventListener("click", () => {
        this.audio.play("camel_bell");
        this.closeModal();
        this.sim.startNewExpedition();
      });
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onCityClick;
    mapImage;
    trailGraphics;
    activeTrailGraphics;
    cityNodes = /* @__PURE__ */ new Map();
    caravanSprite;
    dustEmitter;
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    pulseTime = 0;
    hasWalkAnim = false;
    hasIdleAnim = false;
    lastCaravanAnim = "";
    constructor() {
      super({ key: "MapScene" });
    }
    bindDependencies(sim, onCityClick) {
      this.sim = sim;
      this.onCityClick = onCityClick;
    }
    preload() {
      this.load.image("silk_road_map", "assets/backgrounds/silk_road_map.png");
      this.load.image("oasis_city", "assets/sprites/oasis_city.png");
      this.load.image("imperial_city", "assets/sprites/imperial_city.png");
      this.load.image("caravan_fallback", "assets/sprites/caravan_idle.png");
      this.load.pack("caravan_walk_pack", "assets/caravan_walk/pack.json");
      this.load.pack("caravan_idle_pack", "assets/caravan_idle/pack.json");
    }
    create() {
      this.cityNodes.clear();
      this.lastCaravanAnim = "";
      if (!this.textures.exists("sand_mote")) {
        const g = this.add.graphics();
        g.fillStyle(15913881, 0.85);
        g.fillCircle(6, 6, 5);
        g.generateTexture("sand_mote", 12, 12);
        g.destroy();
      }
      this.mapImage = this.add.image(0, 0, "silk_road_map").setOrigin(0, 0);
      this.trailGraphics = this.add.graphics();
      this.activeTrailGraphics = this.add.graphics();
      Object.keys(CITIES).forEach((cityId) => {
        const def = CITIES[cityId];
        const container = this.add.container(0, 0);
        const ring = this.add.graphics();
        const sprite = this.add.image(0, 0, def.spriteKey).setOrigin(0.5, 0.5);
        sprite.setScale(0.32);
        const labelBg = this.add.graphics();
        const label = this.add.text(0, 42, def.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "16px",
          fontStyle: "bold",
          color: "#2c1808"
        }).setOrigin(0.5, 0.5);
        const boomStar = this.add.text(28, -28, "\u2605 2\xD7", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#4a2600",
          backgroundColor: "#f7c948",
          padding: { x: 4, y: 2 }
        }).setOrigin(0.5, 0.5).setVisible(false);
        container.add([ring, sprite, labelBg, label, boomStar]);
        container.setDepth(5);
        sprite.setInteractive({ useHandCursor: true });
        sprite.on("pointerdown", () => {
          if (this.onCityClick) this.onCityClick(cityId);
        });
        sprite.on("pointerover", () => {
          this.tweens.add({ targets: sprite, scale: 0.36, duration: 130, ease: "Sine.easeOut" });
        });
        sprite.on("pointerout", () => {
          this.tweens.add({ targets: sprite, scale: 0.32, duration: 130, ease: "Sine.easeOut" });
        });
        this.cityNodes.set(cityId, { id: cityId, container, sprite, ring, labelBg, label, boomStar });
      });
      this.dustEmitter = this.add.particles(0, 0, "sand_mote", {
        speed: { min: 6, max: 22 },
        scale: { start: 0.7, end: 0 },
        alpha: { start: 0.55, end: 0 },
        lifespan: 700,
        frequency: 110,
        emitting: false
      });
      this.dustEmitter.setDepth(8);
      this.hasWalkAnim = this.anims.exists("caravan_walk") && this.textures.exists("caravan_walk__f000");
      this.hasIdleAnim = this.anims.exists("caravan_idle") && this.textures.exists("caravan_idle__f000");
      const initTex = this.hasIdleAnim ? "caravan_idle__f000" : this.hasWalkAnim ? "caravan_walk__f000" : "caravan_fallback";
      this.caravanSprite = this.add.sprite(0, 0, initTex).setDepth(10);
      this.applyCaravanAnimation("idle");
      this.layoutAll(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        this.layoutAll(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      const onStateChanged = () => {
        this.refreshCityVisuals();
        this.drawTrails();
      };
      this.sim.on("state-changed", onStateChanged);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        this.sim.off("state-changed", onStateChanged);
      });
      this.refreshCityVisuals();
      this.drawTrails();
    }
    applyCaravanAnimation(mode) {
      if (this.lastCaravanAnim === mode) return;
      this.lastCaravanAnim = mode;
      if (mode === "walk" && this.hasWalkAnim) {
        const meta = this.cache.json.get("caravan_walk__anims");
        const origin = meta?.origin ?? [0.5, 0.88];
        this.caravanSprite.setOrigin(origin[0], origin[1]);
        this.caravanSprite.setScale(1);
        this.caravanSprite.play("caravan_walk");
      } else if (mode === "idle" && this.hasIdleAnim) {
        const meta = this.cache.json.get("caravan_idle__anims");
        const origin = meta?.origin ?? [0.5, 0.88];
        this.caravanSprite.setOrigin(origin[0], origin[1]);
        this.caravanSprite.setScale(1);
        this.caravanSprite.play("caravan_idle");
      } else {
        this.caravanSprite.setOrigin(0.5, 0.88);
        this.caravanSprite.setScale(1);
      }
    }
    normToWorld(nx, ny) {
      return {
        x: this.mapRect.x + nx * this.mapRect.w,
        y: this.mapRect.y + ny * this.mapRect.h
      };
    }
    layoutAll(viewW, viewH) {
      const mapAspect = 2048 / 1024;
      const viewAspect = viewW / Math.max(1, viewH);
      let w = viewW;
      let h = viewH;
      if (viewAspect > mapAspect) {
        w = viewW;
        h = viewW / mapAspect;
      } else {
        h = viewH;
        w = viewH * mapAspect;
      }
      const minVisibleSpan = Math.min(viewW / 0.84, (viewH - 130) / 0.62);
      if (w < minVisibleSpan && viewAspect < mapAspect) {
        w = viewW;
        h = viewW / mapAspect;
        if (h < viewH) {
          h = viewH;
          w = viewH * mapAspect;
        }
      }
      const x = (viewW - w) * 0.5;
      const y = (viewH - h) * 0.5;
      this.mapRect = { x, y, w, h };
      this.mapImage.setPosition(x, y).setDisplaySize(w, h);
      const cityScale = import_phaser.default.Math.Clamp(Math.min(viewW, viewH) / 1850, 0.24, 0.36);
      this.cityNodes.forEach((node) => {
        const def = CITIES[node.id];
        const pos = this.normToWorld(def.xNorm, def.yNorm);
        node.container.setPosition(pos.x, pos.y);
        node.sprite.setScale(cityScale);
        node.label.setY(Math.round(cityScale * 135) + 8);
        this.drawCityLabelPlate(node);
      });
      this.drawTrails();
      this.updateCaravanPosition();
    }
    drawCityLabelPlate(node) {
      const padX = 9;
      const padY = 4;
      const w = node.label.width + padX * 2;
      const h = node.label.height + padY * 2;
      const y = node.label.y;
      node.labelBg.clear();
      node.labelBg.fillStyle(16313555, 0.92);
      node.labelBg.lineStyle(1.5, 8212764, 0.95);
      node.labelBg.fillRoundedRect(-w / 2, y - h / 2, w, h, 6);
      node.labelBg.strokeRoundedRect(-w / 2, y - h / 2, w, h, 6);
    }
    refreshCityVisuals() {
      const s = this.sim.stats;
      const outgoingTargets = new Set(this.sim.getOutgoingRoutes().map((r) => r.to));
      this.cityNodes.forEach((node) => {
        const isCurrent = node.id === s.currentCity;
        const isReachable = outgoingTargets.has(node.id) && !s.traveling;
        const isVisited = s.visitedCities.includes(node.id);
        node.ring.clear();
        if (isCurrent) {
          node.ring.lineStyle(4, 1936012, 0.95);
          node.ring.strokeCircle(0, 0, 44);
        } else if (isReachable) {
          node.ring.lineStyle(3, 15317321, 0.95);
          node.ring.strokeCircle(0, 0, 40);
        } else if (isVisited) {
          node.ring.lineStyle(2, 7031593, 0.55);
          node.ring.strokeCircle(0, 0, 36);
        }
        const hasBoom = Boolean(s.marketBooms[node.id]) && (isCurrent || isReachable);
        node.boomStar.setVisible(hasBoom);
      });
    }
    getRouteCurve(route) {
      const start = CITIES[route.from];
      const end = CITIES[route.to];
      const pts = [];
      const p0 = this.normToWorld(start.xNorm, start.yNorm);
      pts.push(new import_phaser.default.Math.Vector2(p0.x, p0.y));
      for (const [wx, wy] of route.waypoints) {
        const wp = this.normToWorld(wx, wy);
        pts.push(new import_phaser.default.Math.Vector2(wp.x, wp.y));
      }
      const pEnd = this.normToWorld(end.xNorm, end.yNorm);
      pts.push(new import_phaser.default.Math.Vector2(pEnd.x, pEnd.y));
      return new import_phaser.default.Curves.Spline(pts);
    }
    drawTrails() {
      this.trailGraphics.clear();
      const s = this.sim.stats;
      const outgoingIds = new Set(this.sim.getOutgoingRoutes().map((r) => r.id));
      for (const route of ROUTES) {
        const curve = this.getRouteCurve(route);
        const isOutgoing = outgoingIds.has(route.id) && !s.traveling;
        const isActive = s.activeRoute?.id === route.id;
        const samples = 26;
        const points = curve.getPoints(samples);
        this.trailGraphics.lineStyle(isActive || isOutgoing ? 6 : 4, 3875599, isActive ? 0.55 : 0.32);
        this.trailGraphics.beginPath();
        this.trailGraphics.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          this.trailGraphics.lineTo(points[i].x, points[i].y);
        }
        this.trailGraphics.strokePath();
        for (let i = 0; i < points.length - 1; i += 2) {
          const a = points[i];
          const b = points[Math.min(i + 1, points.length - 1)];
          const color = isActive ? 2278592 : isOutgoing ? 16107601 : 8147750;
          const alpha = isActive || isOutgoing ? 0.95 : 0.72;
          this.trailGraphics.lineStyle(isActive || isOutgoing ? 3.5 : 2.5, color, alpha);
          this.trailGraphics.beginPath();
          this.trailGraphics.moveTo(a.x, a.y);
          this.trailGraphics.lineTo(b.x, b.y);
          this.trailGraphics.strokePath();
        }
      }
    }
    updateCaravanPosition() {
      const s = this.sim.stats;
      if (s.traveling && s.activeRoute) {
        const curve = this.getRouteCurve(s.activeRoute);
        const t = import_phaser.default.Math.Clamp(s.travelProgress, 0, 1);
        const pos = curve.getPoint(t);
        const nextPos = curve.getPoint(Math.min(1, t + 0.02));
        this.caravanSprite.setPosition(pos.x, pos.y - 6);
        if (Math.abs(nextPos.x - pos.x) > 0.1) {
          this.caravanSprite.setFlipX(nextPos.x < pos.x);
        }
        this.applyCaravanAnimation("walk");
        if (this.dustEmitter) {
          this.dustEmitter.setPosition(pos.x + (this.caravanSprite.flipX ? 20 : -20), pos.y + 4);
          if (!this.dustEmitter.emitting) this.dustEmitter.start();
        }
      } else {
        const city = CITIES[s.currentCity];
        const pos = this.normToWorld(city.xNorm, city.yNorm);
        this.caravanSprite.setPosition(pos.x - 16, pos.y + 4);
        this.caravanSprite.setFlipX(true);
        this.applyCaravanAnimation("idle");
        if (this.dustEmitter && this.dustEmitter.emitting) {
          this.dustEmitter.stop();
        }
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.pulseTime += dt;
      this.sim.update(dt);
      this.updateCaravanPosition();
      this.activeTrailGraphics.clear();
      if (this.sim.screen === "playing" && !this.sim.stats.traveling) {
        const outgoing = this.sim.getOutgoingRoutes();
        const phase = this.pulseTime * 0.35 % 1;
        for (const route of outgoing) {
          const curve = this.getRouteCurve(route);
          const pt = curve.getPoint(phase);
          this.activeTrailGraphics.fillStyle(2281932, 0.9);
          this.activeTrailGraphics.fillCircle(pt.x, pt.y, 4.5);
        }
      }
    }
  };

  // src/main.ts
  function preloadDomImages() {
    const urls = [
      "assets/sprites/caravan_master.png",
      ...COMMODITY_ORDER.map((id) => COMMODITIES[id].icon)
    ];
    for (const url of urls) {
      const img = new Image();
      img.src = url;
    }
  }
  async function boot() {
    preloadDomImages();
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new SilkRoadSimulation();
    const audio = new GameAudio();
    const ui = new OverlayUI(sim, audio);
    const mapScene = new MapScene();
    mapScene.bindDependencies(sim, (cityId) => {
      void audio.unlockAndStartBgm();
      audio.play("click");
      ui.openRouteByCity(cityId);
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#23170d",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          sim.paused = true;
        });
        canvas.addEventListener("webglcontextrestored", () => {
          sim.paused = false;
        });
      }
    });
    window.game = {
      get state() {
        const s = sim.stats;
        return {
          screen: sim.screen,
          score: sim.getCurrentWealthEstimate(),
          lives: s.camels,
          player: {
            city: s.currentCity,
            gold: s.gold,
            water: s.water,
            camels: s.camels,
            day: s.day,
            load: sim.getLoad(),
            comfortableCapacity: sim.getComfortableCapacity(),
            culturalScore: s.culturalScore,
            traveling: s.traveling
          }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.update(dt);
        }
        ui.render();
      },
      pause() {
        sim.paused = true;
      },
      resume() {
        sim.paused = false;
      },
      openBazaar() {
        ui.openBazaar();
      },
      closeModal() {
        ui.closeModal();
      },
      dispatchTo(cityId, hireGuide = false) {
        return sim.dispatchTo(cityId, hireGuide);
      },
      buyGood(id) {
        return sim.buyGood(id);
      },
      sellGood(id) {
        return sim.sellGood(id);
      },
      refillWater() {
        return sim.refillWater();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXNjbTBESS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL3dvcmxkLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL3NpbXVsYXRpb24udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL2F1ZGlvLnRzIiwgIi4uL3NyYy91aS9vdmVybGF5LnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFNpbGtSb2FkU2ltdWxhdGlvbiB9IGZyb20gJy4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyBPdmVybGF5VUkgfSBmcm9tICcuL3VpL292ZXJsYXknO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBDT01NT0RJVElFUywgQ09NTU9ESVRZX09SREVSIH0gZnJvbSAnLi9kYXRhL3dvcmxkJztcbmltcG9ydCB7IENpdHlJZCwgQ29tbW9kaXR5SWQgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gcHJlbG9hZERvbUltYWdlcygpOiB2b2lkIHtcbiAgY29uc3QgdXJscyA9IFtcbiAgICAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbl9tYXN0ZXIucG5nJyxcbiAgICAuLi5DT01NT0RJVFlfT1JERVIubWFwKChpZCkgPT4gQ09NTU9ESVRJRVNbaWRdLmljb24pLFxuICBdO1xuICBmb3IgKGNvbnN0IHVybCBvZiB1cmxzKSB7XG4gICAgY29uc3QgaW1nID0gbmV3IEltYWdlKCk7XG4gICAgaW1nLnNyYyA9IHVybDtcbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBwcmVsb2FkRG9tSW1hZ2VzKCk7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGxiYWNrIGZvbnQgcmVuZGVycyBncmFjZWZ1bGx5XG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFNpbGtSb2FkU2ltdWxhdGlvbigpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgY29uc3QgdWkgPSBuZXcgT3ZlcmxheVVJKHNpbSwgYXVkaW8pO1xuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuICBtYXBTY2VuZS5iaW5kRGVwZW5kZW5jaWVzKHNpbSwgKGNpdHlJZDogQ2l0eUlkKSA9PiB7XG4gICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgdWkub3BlblJvdXRlQnlDaXR5KGNpdHlJZCk7XG4gIH0pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzIzMTcwZCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW21hcFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBjbGVhbmx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICAgIH0pO1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dHJlc3RvcmVkJywgKCkgPT4ge1xuICAgICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSB0eXBlZCB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGRldGVybWluaXN0aWMgcGxheXRlc3QgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHMgPSBzaW0uc3RhdHM7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IHNpbS5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzaW0uZ2V0Q3VycmVudFdlYWx0aEVzdGltYXRlKCksXG4gICAgICAgIGxpdmVzOiBzLmNhbWVscyxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgY2l0eTogcy5jdXJyZW50Q2l0eSxcbiAgICAgICAgICBnb2xkOiBzLmdvbGQsXG4gICAgICAgICAgd2F0ZXI6IHMud2F0ZXIsXG4gICAgICAgICAgY2FtZWxzOiBzLmNhbWVscyxcbiAgICAgICAgICBkYXk6IHMuZGF5LFxuICAgICAgICAgIGxvYWQ6IHNpbS5nZXRMb2FkKCksXG4gICAgICAgICAgY29tZm9ydGFibGVDYXBhY2l0eTogc2ltLmdldENvbWZvcnRhYmxlQ2FwYWNpdHkoKSxcbiAgICAgICAgICBjdWx0dXJhbFNjb3JlOiBzLmN1bHR1cmFsU2NvcmUsXG4gICAgICAgICAgdHJhdmVsaW5nOiBzLnRyYXZlbGluZyxcbiAgICAgICAgfSxcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0udXBkYXRlKGR0KTtcbiAgICAgIH1cbiAgICAgIHVpLnJlbmRlcigpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIG9wZW5CYXphYXIoKSB7XG4gICAgICB1aS5vcGVuQmF6YWFyKCk7XG4gICAgfSxcbiAgICBjbG9zZU1vZGFsKCkge1xuICAgICAgdWkuY2xvc2VNb2RhbCgpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2hUbyhjaXR5SWQ6IENpdHlJZCwgaGlyZUd1aWRlID0gZmFsc2UpIHtcbiAgICAgIHJldHVybiBzaW0uZGlzcGF0Y2hUbyhjaXR5SWQsIGhpcmVHdWlkZSk7XG4gICAgfSxcbiAgICBidXlHb29kKGlkOiBDb21tb2RpdHlJZCkge1xuICAgICAgcmV0dXJuIHNpbS5idXlHb29kKGlkKTtcbiAgICB9LFxuICAgIHNlbGxHb29kKGlkOiBDb21tb2RpdHlJZCkge1xuICAgICAgcmV0dXJuIHNpbS5zZWxsR29vZChpZCk7XG4gICAgfSxcbiAgICByZWZpbGxXYXRlcigpIHtcbiAgICAgIHJldHVybiBzaW0ucmVmaWxsV2F0ZXIoKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgeyBDaXR5RGVmLCBDaXR5SWQsIENvbW1vZGl0eURlZiwgQ29tbW9kaXR5SWQsIFJvdXRlRGVmIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgQ09NTU9ESVRJRVM6IFJlY29yZDxDb21tb2RpdHlJZCwgQ29tbW9kaXR5RGVmPiA9IHtcbiAgc2lsazoge1xuICAgIGlkOiAnc2lsaycsXG4gICAgbmFtZTogJ0ltcGVyaWFsIFNpbGsnLFxuICAgIHdlaWdodDogMSxcbiAgICBiYXNlUHJpY2U6IDQwLFxuICAgIGljb246ICdhc3NldHMvc3ByaXRlcy9tZWRhbGxpb25fc2lsay5wbmcnLFxuICAgIHNob3J0RGVzYzogJ0xpZ2h0d2VpZ2h0LCBwcml6ZWQgaW4gd2VzdGVybiBiYXphYXJzICYgbm9tYWQgYmFydGVycy4nLFxuICB9LFxuICBwYXBlcjoge1xuICAgIGlkOiAncGFwZXInLFxuICAgIG5hbWU6ICdIYW4gUGFwZXInLFxuICAgIHdlaWdodDogMSxcbiAgICBiYXNlUHJpY2U6IDI4LFxuICAgIGljb246ICdhc3NldHMvc3ByaXRlcy9tZWRhbGxpb25fcGFwZXIucG5nJyxcbiAgICBjdWx0dXJhbEl0ZW06IHRydWUsXG4gICAgc2hvcnREZXNjOiAnVW5sb2NrcyBDdWx0dXJhbCBEaWZmdXNpb24gYm9udXNlcyBhdCB3ZXN0ZXJuIGh1YnMuJyxcbiAgfSxcbiAgc3BpY2VzOiB7XG4gICAgaWQ6ICdzcGljZXMnLFxuICAgIG5hbWU6ICdUZWEgJiBTcGljZXMnLFxuICAgIHdlaWdodDogMixcbiAgICBiYXNlUHJpY2U6IDMyLFxuICAgIGljb246ICdhc3NldHMvc3ByaXRlcy9tZWRhbGxpb25fc3BpY2VzLnBuZycsXG4gICAgc2hvcnREZXNjOiAnU3RlYWR5IG9hc2lzIGRlbWFuZDsgYXJvbWF0aWMgbHV4dXJ5IGFjcm9zcyB0aGUgZHVuZXMuJyxcbiAgfSxcbiAgY29tcGFzczoge1xuICAgIGlkOiAnY29tcGFzcycsXG4gICAgbmFtZTogJ0xvZGVzdG9uZSBDb21wYXNzJyxcbiAgICB3ZWlnaHQ6IDEsXG4gICAgYmFzZVByaWNlOiA0NSxcbiAgICBpY29uOiAnYXNzZXRzL3Nwcml0ZXMvbWVkYWxsaW9uX2NvbXBhc3MucG5nJyxcbiAgICBjdWx0dXJhbEl0ZW06IHRydWUsXG4gICAgc2hvcnREZXNjOiAnSGFuIG5hdmlnYXRpb24gY3JhZnQ7IGhpZ2ggQ3VsdHVyYWwgRGlmZnVzaW9uIGJvbnVzLicsXG4gIH0sXG4gIGhvcnNlczoge1xuICAgIGlkOiAnaG9yc2VzJyxcbiAgICBuYW1lOiAnRmVyZ2hhbmEgSG9yc2VzJyxcbiAgICB3ZWlnaHQ6IDMsXG4gICAgYmFzZVByaWNlOiA2MCxcbiAgICBpY29uOiAnYXNzZXRzL3Nwcml0ZXMvbWVkYWxsaW9uX2hvcnNlcy5wbmcnLFxuICAgIHNob3J0RGVzYzogJ0hlYXZ5IGxvYWQsIGx1Y3JhdGl2ZSBpbiBDZW50cmFsIEFzaWFuICYgTGV2YW50aW5lIG1hcmtldHMuJyxcbiAgfSxcbiAgZ2xhc3M6IHtcbiAgICBpZDogJ2dsYXNzJyxcbiAgICBuYW1lOiAnQmxvd24gR2xhc3N3YXJlJyxcbiAgICB3ZWlnaHQ6IDIsXG4gICAgYmFzZVByaWNlOiA1MixcbiAgICBpY29uOiAnYXNzZXRzL3Nwcml0ZXMvbWVkYWxsaW9uX2dsYXNzLnBuZycsXG4gICAgc2hvcnREZXNjOiAnUmFyZSB3ZXN0ZXJuIGNyYWZ0IHRyYWRlZCBhdCBoaWdoIHNwcmVhZHMgYWxvbmcgdGhlIHJvYWQuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBDT01NT0RJVFlfT1JERVI6IENvbW1vZGl0eUlkW10gPSBbXG4gICdzaWxrJyxcbiAgJ3BhcGVyJyxcbiAgJ2NvbXBhc3MnLFxuICAnc3BpY2VzJyxcbiAgJ2hvcnNlcycsXG4gICdnbGFzcycsXG5dO1xuXG5leHBvcnQgY29uc3QgQ0lUSUVTOiBSZWNvcmQ8Q2l0eUlkLCBDaXR5RGVmPiA9IHtcbiAgY2hhbmdhbjoge1xuICAgIGlkOiAnY2hhbmdhbicsXG4gICAgbmFtZTogXCJDaGFuZydhblwiLFxuICAgIHJlZ2lvbjogJ0hhbiBJbXBlcmlhbCBDYXBpdGFsJyxcbiAgICBzdWJ0aXRsZTogJ0Vhc3Rlcm4gdGVybWludXMgXHUyMDE0IGFidW5kYW50IHNpbGssIHBhcGVyLCBhbmQgbG9kZXN0b25lIGNvbXBhc3Nlcy4nLFxuICAgIHhOb3JtOiAwLjg3LFxuICAgIHlOb3JtOiAwLjU2LFxuICAgIHNwcml0ZUtleTogJ2ltcGVyaWFsX2NpdHknLFxuICAgIHdhdGVyQ29zdFBlclVuaXQ6IDIsXG4gICAgY2FtZWxDb3N0OiA1NSxcbiAgICBwcmljZU11bHRpcGxpZXJzOiB7XG4gICAgICBzaWxrOiAwLjcyLFxuICAgICAgcGFwZXI6IDAuNyxcbiAgICAgIGNvbXBhc3M6IDAuNzgsXG4gICAgICBzcGljZXM6IDAuODUsXG4gICAgICBob3JzZXM6IDEuMzUsXG4gICAgICBnbGFzczogMS40NSxcbiAgICB9LFxuICB9LFxuICBkdW5odWFuZzoge1xuICAgIGlkOiAnZHVuaHVhbmcnLFxuICAgIG5hbWU6ICdEdW5odWFuZycsXG4gICAgcmVnaW9uOiAnSGV4aSBDb3JyaWRvciBPYXNpcycsXG4gICAgc3VidGl0bGU6ICdHYXRld2F5IHRvIHRoZSBUYWtsYW1ha2FuIFx1MjAxNCBjaG9vc2UgdGhlIE5vcnRoZXJuIG9yIFNvdXRoZXJuIHJpbS4nLFxuICAgIHhOb3JtOiAwLjcxLFxuICAgIHlOb3JtOiAwLjUsXG4gICAgc3ByaXRlS2V5OiAnb2FzaXNfY2l0eScsXG4gICAgd2F0ZXJDb3N0UGVyVW5pdDogMyxcbiAgICBjYW1lbENvc3Q6IDYwLFxuICAgIHByaWNlTXVsdGlwbGllcnM6IHtcbiAgICAgIHNpbGs6IDAuOTIsXG4gICAgICBwYXBlcjogMC45LFxuICAgICAgY29tcGFzczogMC45NSxcbiAgICAgIHNwaWNlczogMC45NSxcbiAgICAgIGhvcnNlczogMS4xNSxcbiAgICAgIGdsYXNzOiAxLjI1LFxuICAgIH0sXG4gIH0sXG4gIHR1cnBhbjoge1xuICAgIGlkOiAndHVycGFuJyxcbiAgICBuYW1lOiAnVHVycGFuJyxcbiAgICByZWdpb246ICdOb3J0aGVybiBUYWtsYW1ha2FuIFJpbScsXG4gICAgc3VidGl0bGU6ICdLYXJlei1pcnJpZ2F0ZWQgYmFzaW4gb2FzaXMgZmFtb3VzIGZvciBob3JzZXMsIG1lbG9ucywgYW5kIHN0ZXBwZSB0cmFkZS4nLFxuICAgIHhOb3JtOiAwLjU3LFxuICAgIHlOb3JtOiAwLjI3LFxuICAgIHNwcml0ZUtleTogJ29hc2lzX2NpdHknLFxuICAgIHdhdGVyQ29zdFBlclVuaXQ6IDMsXG4gICAgY2FtZWxDb3N0OiA2NSxcbiAgICBwcmljZU11bHRpcGxpZXJzOiB7XG4gICAgICBzaWxrOiAxLjE4LFxuICAgICAgcGFwZXI6IDEuMTIsXG4gICAgICBjb21wYXNzOiAxLjEsXG4gICAgICBzcGljZXM6IDAuODYsXG4gICAgICBob3JzZXM6IDAuNzgsXG4gICAgICBnbGFzczogMS4xNSxcbiAgICB9LFxuICB9LFxuICBraG90YW46IHtcbiAgICBpZDogJ2tob3RhbicsXG4gICAgbmFtZTogJ0tob3RhbicsXG4gICAgcmVnaW9uOiAnU291dGhlcm4gVGFrbGFtYWthbiBSaW0nLFxuICAgIHN1YnRpdGxlOiAnS3VubHVuIGZvb3RoaWxsIG9hc2lzIGZhbWVkIGZvciBuZXBocml0ZSBqYWRlIGFuZCBmaW5lIHRleHRpbGVzLicsXG4gICAgeE5vcm06IDAuNTYsXG4gICAgeU5vcm06IDAuNjksXG4gICAgc3ByaXRlS2V5OiAnb2FzaXNfY2l0eScsXG4gICAgd2F0ZXJDb3N0UGVyVW5pdDogMyxcbiAgICBjYW1lbENvc3Q6IDYyLFxuICAgIHByaWNlTXVsdGlwbGllcnM6IHtcbiAgICAgIHNpbGs6IDEuMTUsXG4gICAgICBwYXBlcjogMS4yLFxuICAgICAgY29tcGFzczogMS4xNSxcbiAgICAgIHNwaWNlczogMS4xOCxcbiAgICAgIGhvcnNlczogMS4wNSxcbiAgICAgIGdsYXNzOiAwLjg0LFxuICAgIH0sXG4gIH0sXG4gIGthc2hnYXI6IHtcbiAgICBpZDogJ2thc2hnYXInLFxuICAgIG5hbWU6ICdLYXNoZ2FyJyxcbiAgICByZWdpb246ICdXZXN0ZXJuIFRhcmltIENvbnZlcmdlbmNlJyxcbiAgICBzdWJ0aXRsZTogJ0dyYW5kIFN1bmRheSBiYXphYXIgd2hlcmUgTm9ydGhlcm4gJiBTb3V0aGVybiBkZXNlcnQgdHJhaWxzIHJldW5pdGUuJyxcbiAgICB4Tm9ybTogMC40MSxcbiAgICB5Tm9ybTogMC40OSxcbiAgICBzcHJpdGVLZXk6ICdvYXNpc19jaXR5JyxcbiAgICB3YXRlckNvc3RQZXJVbml0OiA0LFxuICAgIGNhbWVsQ29zdDogNzAsXG4gICAgcHJpY2VNdWx0aXBsaWVyczoge1xuICAgICAgc2lsazogMS4zOCxcbiAgICAgIHBhcGVyOiAxLjM0LFxuICAgICAgY29tcGFzczogMS4zMixcbiAgICAgIHNwaWNlczogMS4yNCxcbiAgICAgIGhvcnNlczogMC44MixcbiAgICAgIGdsYXNzOiAwLjksXG4gICAgfSxcbiAgICBjdWx0dXJhbEh1Yjoge1xuICAgICAgYm9udXNQZXJQYXBlcjogMTQsXG4gICAgICBib251c1BlckNvbXBhc3M6IDE4LFxuICAgICAgZ29sZFBlckl0ZW06IDE4LFxuICAgICAgZmxhdm9yVGl0bGU6ICdDdWx0dXJhbCBEaWZmdXNpb24gYXQgS2FzaGdhcicsXG4gICAgICBmbGF2b3JCb2R5OlxuICAgICAgICAnQ2FyYXZhbiBzY3JpYmVzIGluIEthc2hnYXIgbWFydmVsIGF0IHlvdXIgSGFuIGhlbXAgcGFwZXIgYW5kIGxvZGVzdG9uZSBjb21wYXNzZXMhIFRyYW5zbGF0b3JzIGNvcHkgQnVkZGhpc3QgYW5kIHRyYWRlIHRleHRzIGFjcm9zcyBsYW5ndWFnZXMsIHByb3ZpbmcgaG93IFNpbGsgUm9hZCBvYXNlcyBleGNoYW5nZWQgaWRlYXMgYWxvbmdzaWRlIGNhcmdvLicsXG4gICAgfSxcbiAgfSxcbiAgc2FtYXJrYW5kOiB7XG4gICAgaWQ6ICdzYW1hcmthbmQnLFxuICAgIG5hbWU6ICdTYW1hcmthbmQnLFxuICAgIHJlZ2lvbjogJ1NvZ2RpYW4gQ3Jvc3Nyb2FkcycsXG4gICAgc3VidGl0bGU6ICdUdXJxdW9pc2UtZG9tZWQgamV3ZWwgb2YgQ2VudHJhbCBBc2lhIFx1MjAxNCBzY2hvbGFycyBjcmF2ZSBIYW4gcGFwZXIgJiBzaWxrLicsXG4gICAgeE5vcm06IDAuMjcsXG4gICAgeU5vcm06IDAuMzYsXG4gICAgc3ByaXRlS2V5OiAnb2FzaXNfY2l0eScsXG4gICAgd2F0ZXJDb3N0UGVyVW5pdDogMyxcbiAgICBjYW1lbENvc3Q6IDc1LFxuICAgIHByaWNlTXVsdGlwbGllcnM6IHtcbiAgICAgIHNpbGs6IDEuNjUsXG4gICAgICBwYXBlcjogMS42OCxcbiAgICAgIGNvbXBhc3M6IDEuNTUsXG4gICAgICBzcGljZXM6IDEuNDIsXG4gICAgICBob3JzZXM6IDEuMjIsXG4gICAgICBnbGFzczogMC44NSxcbiAgICB9LFxuICAgIGN1bHR1cmFsSHViOiB7XG4gICAgICBib251c1BlclBhcGVyOiAyMixcbiAgICAgIGJvbnVzUGVyQ29tcGFzczogMjYsXG4gICAgICBnb2xkUGVySXRlbTogMjYsXG4gICAgICBmbGF2b3JUaXRsZTogJ1BhcGVyICYgTmF2aWdhdGlvbiBSZWFjaCBTYW1hcmthbmQnLFxuICAgICAgZmxhdm9yQm9keTpcbiAgICAgICAgJ1NvZ2RpYW4gbWFzdGVyIGFydGlzYW5zIGFuZCBhc3Ryb25vbWVycyBzdHVkeSB5b3VyIEhhbiBwYXBlcm1ha2luZyBzY3JvbGxzIGFuZCBtYWduZXRpYyBjb21wYXNzZXMuIFNhbWFya2FuZCB3aWxsIHNvb24gYmVjb21lIENlbnRyYWwgQXNpYVx1MjAxOXMgZmFtZWQgY2VudGVyIG9mIHBhcGVyIG1pbGxzIGFuZCBzY2hvbGFyc2hpcCEnLFxuICAgIH0sXG4gIH0sXG4gIGFudGlvY2g6IHtcbiAgICBpZDogJ2FudGlvY2gnLFxuICAgIG5hbWU6ICdBbnRpb2NoJyxcbiAgICByZWdpb246ICdNZWRpdGVycmFuZWFuIFRlcm1pbnVzJyxcbiAgICBzdWJ0aXRsZTogJ1dlc3Rlcm4gZ2F0ZXdheSB0byB0aGUgUm9tYW4gd29ybGQgXHUyMDE0IHBlYWsgcHJpY2VzIGZvciBFYXN0ZXJuIGx1eHVyaWVzLicsXG4gICAgeE5vcm06IDAuMTQsXG4gICAgeU5vcm06IDAuNTEsXG4gICAgc3ByaXRlS2V5OiAnb2FzaXNfY2l0eScsXG4gICAgd2F0ZXJDb3N0UGVyVW5pdDogMixcbiAgICBjYW1lbENvc3Q6IDgwLFxuICAgIHByaWNlTXVsdGlwbGllcnM6IHtcbiAgICAgIHNpbGs6IDIuMTUsXG4gICAgICBwYXBlcjogMS45NSxcbiAgICAgIGNvbXBhc3M6IDEuODUsXG4gICAgICBzcGljZXM6IDEuNjgsXG4gICAgICBob3JzZXM6IDEuNDUsXG4gICAgICBnbGFzczogMS4xNSxcbiAgICB9LFxuICAgIGN1bHR1cmFsSHViOiB7XG4gICAgICBib251c1BlclBhcGVyOiAzMCxcbiAgICAgIGJvbnVzUGVyQ29tcGFzczogMzUsXG4gICAgICBnb2xkUGVySXRlbTogMzUsXG4gICAgICBmbGF2b3JUaXRsZTogJ0Vhc3QgTWVldHMgTWVkaXRlcnJhbmVhbiBhdCBBbnRpb2NoJyxcbiAgICAgIGZsYXZvckJvZHk6XG4gICAgICAgICdNZWRpdGVycmFuZWFuIG1lcmNoYW50cyBhbmQgcGhpbG9zb3BoZXJzIGNlbGVicmF0ZSB0aGUgYXJyaXZhbCBvZiBIYW4gc2lsaywgcGFwZXIsIGFuZCBsb2Rlc3RvbmUgY29tcGFzc2VzIGluIEFudGlvY2hcdTIwMTRjb21wbGV0aW5nIHRoZSBvdmVybGFuZCBicmlkZ2Ugb2YgZ29vZHMsIGFydCwgYW5kIGtub3dsZWRnZSBhY3Jvc3MgRXVyYXNpYSEnLFxuICAgIH0sXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgUk9VVEVTOiBSb3V0ZURlZltdID0gW1xuICB7XG4gICAgaWQ6ICdjaGFuZ2FuX2R1bmh1YW5nJyxcbiAgICBmcm9tOiAnY2hhbmdhbicsXG4gICAgdG86ICdkdW5odWFuZycsXG4gICAgbGFiZWw6ICdIZXhpIENvcnJpZG9yJyxcbiAgICBicmFuY2hUYWc6ICdNYWluIEltcGVyaWFsIFJvYWQnLFxuICAgIGRheXM6IDMsXG4gICAgYmFzZVdhdGVyUGVyRGF5OiAyLFxuICAgIGJhbmRpdFJpc2s6IDAuMTgsXG4gICAgc3Rvcm1SaXNrOiAwLjE0LFxuICAgIGd1aWRlQ29zdDogMjIsXG4gICAgd2F5cG9pbnRzOiBbXG4gICAgICBbMC44MiwgMC41Ml0sXG4gICAgICBbMC43NiwgMC41M10sXG4gICAgXSxcbiAgICB0ZXJyYWluTm90ZTogJ1dlbGwtcGF0cm9sbGVkIHdhdGNodG93ZXIgY29ycmlkb3IgbGVhZGluZyB0byB0aGUgZWRnZSBvZiB0aGUgc2FuZHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHVuaHVhbmdfdHVycGFuJyxcbiAgICBmcm9tOiAnZHVuaHVhbmcnLFxuICAgIHRvOiAndHVycGFuJyxcbiAgICBsYWJlbDogJ05vcnRoZXJuIFJpbSB2aWEgVHVycGFuJyxcbiAgICBicmFuY2hUYWc6ICdOb3J0aGVybiBSb3V0ZScsXG4gICAgZGF5czogMyxcbiAgICBiYXNlV2F0ZXJQZXJEYXk6IDMsXG4gICAgYmFuZGl0UmlzazogMC4zNCxcbiAgICBzdG9ybVJpc2s6IDAuMixcbiAgICBndWlkZUNvc3Q6IDI4LFxuICAgIHdheXBvaW50czogW1xuICAgICAgWzAuNjcsIDAuMzldLFxuICAgICAgWzAuNjIsIDAuMzFdLFxuICAgIF0sXG4gICAgdGVycmFpbk5vdGU6ICdGYXN0ZXIgbm9ydGhlcm4gVGlhbiBTaGFuIGZvb3RoaWxsczsgaGlnaGVyIHN0ZXBwZSBiYW5kaXQgYWN0aXZpdHkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHVuaHVhbmdfa2hvdGFuJyxcbiAgICBmcm9tOiAnZHVuaHVhbmcnLFxuICAgIHRvOiAna2hvdGFuJyxcbiAgICBsYWJlbDogJ1NvdXRoZXJuIFJpbSB2aWEgS2hvdGFuJyxcbiAgICBicmFuY2hUYWc6ICdTb3V0aGVybiBSb3V0ZScsXG4gICAgZGF5czogNCxcbiAgICBiYXNlV2F0ZXJQZXJEYXk6IDIsXG4gICAgYmFuZGl0UmlzazogMC4xNixcbiAgICBzdG9ybVJpc2s6IDAuMzYsXG4gICAgZ3VpZGVDb3N0OiAyNixcbiAgICB3YXlwb2ludHM6IFtcbiAgICAgIFswLjY2LCAwLjYyXSxcbiAgICAgIFswLjYxLCAwLjcxXSxcbiAgICBdLFxuICAgIHRlcnJhaW5Ob3RlOiAnU2FmZXIgZnJvbSByYWlkZXJzLCBidXQgc2hpZnRpbmcgVGFrbGFtYWthbiBkdW5lcyBicmluZyBzYW5kc3Rvcm1zICYgbWlyYWdlcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0dXJwYW5fa2FzaGdhcicsXG4gICAgZnJvbTogJ3R1cnBhbicsXG4gICAgdG86ICdrYXNoZ2FyJyxcbiAgICBsYWJlbDogJ05vcnRoZXJuIFRhcmltIFRyYWlsJyxcbiAgICBicmFuY2hUYWc6ICdOb3J0aGVybiBSb3V0ZScsXG4gICAgZGF5czogMyxcbiAgICBiYXNlV2F0ZXJQZXJEYXk6IDMsXG4gICAgYmFuZGl0UmlzazogMC4yOCxcbiAgICBzdG9ybVJpc2s6IDAuMjIsXG4gICAgZ3VpZGVDb3N0OiAzMCxcbiAgICB3YXlwb2ludHM6IFtcbiAgICAgIFswLjUsIDAuMzRdLFxuICAgICAgWzAuNDUsIDAuNDJdLFxuICAgIF0sXG4gICAgdGVycmFpbk5vdGU6ICdTa2lydHMgZHJ5IHNhbHQgZmxhdHMgYmVmb3JlIGRlc2NlbmRpbmcgaW50byBLYXNoZ2FyXHUyMDE5cyBvYXNpcyBnYXJkZW5zLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2tob3Rhbl9rYXNoZ2FyJyxcbiAgICBmcm9tOiAna2hvdGFuJyxcbiAgICB0bzogJ2thc2hnYXInLFxuICAgIGxhYmVsOiAnSmFkZSBPYXNpcyBUcmFpbCcsXG4gICAgYnJhbmNoVGFnOiAnU291dGhlcm4gUm91dGUnLFxuICAgIGRheXM6IDMsXG4gICAgYmFzZVdhdGVyUGVyRGF5OiAyLFxuICAgIGJhbmRpdFJpc2s6IDAuMTgsXG4gICAgc3Rvcm1SaXNrOiAwLjI4LFxuICAgIGd1aWRlQ29zdDogMjgsXG4gICAgd2F5cG9pbnRzOiBbXG4gICAgICBbMC40OSwgMC42Nl0sXG4gICAgICBbMC40NCwgMC41OF0sXG4gICAgXSxcbiAgICB0ZXJyYWluTm90ZTogJ0ZvbGxvd3MgZ2xhY2lhbCBtZWx0d2F0ZXIgc3RyZWFtcyBhbG9uZyB0aGUgc291dGhlcm4gZGVzZXJ0IGVkZ2UuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAna2FzaGdhcl9zYW1hcmthbmQnLFxuICAgIGZyb206ICdrYXNoZ2FyJyxcbiAgICB0bzogJ3NhbWFya2FuZCcsXG4gICAgbGFiZWw6ICdQYW1pciBNb3VudGFpbiBQYXNzJyxcbiAgICBicmFuY2hUYWc6ICdDZW50cmFsIENyb3NzaW5nJyxcbiAgICBkYXlzOiA0LFxuICAgIGJhc2VXYXRlclBlckRheTogMixcbiAgICBiYW5kaXRSaXNrOiAwLjI2LFxuICAgIHN0b3JtUmlzazogMC4zLFxuICAgIGd1aWRlQ29zdDogMzUsXG4gICAgd2F5cG9pbnRzOiBbXG4gICAgICBbMC4zNSwgMC40NV0sXG4gICAgICBbMC4zMSwgMC40XSxcbiAgICBdLFxuICAgIHRlcnJhaW5Ob3RlOiAnSGlnaC1hbHRpdHVkZSBwYXNzZXMgd2hlcmUgbW91bnRhaW4gd2luZHMgdGVzdCBvdmVybG9hZGVkIGNhbWVscy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzYW1hcmthbmRfYW50aW9jaCcsXG4gICAgZnJvbTogJ3NhbWFya2FuZCcsXG4gICAgdG86ICdhbnRpb2NoJyxcbiAgICBsYWJlbDogJ1dlc3Rlcm4gQ2FyYXZhbnNlcmFpIFJvYWQnLFxuICAgIGJyYW5jaFRhZzogJ0ZpbmFsIFN0cmV0Y2gnLFxuICAgIGRheXM6IDQsXG4gICAgYmFzZVdhdGVyUGVyRGF5OiAzLFxuICAgIGJhbmRpdFJpc2s6IDAuMjQsXG4gICAgc3Rvcm1SaXNrOiAwLjI0LFxuICAgIGd1aWRlQ29zdDogMzgsXG4gICAgd2F5cG9pbnRzOiBbXG4gICAgICBbMC4yMiwgMC40Ml0sXG4gICAgICBbMC4xOCwgMC40OF0sXG4gICAgXSxcbiAgICB0ZXJyYWluTm90ZTogJ1RoZSBncmFuZCBmaW5hbCBzdHJldGNoIGFjcm9zcyBQZXJzaWEgdG8gdGhlIE1lZGl0ZXJyYW5lYW4gZ2F0ZXMgb2YgQW50aW9jaC4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldE91dGdvaW5nUm91dGVzKGNpdHlJZDogQ2l0eUlkKTogUm91dGVEZWZbXSB7XG4gIHJldHVybiBST1VURVMuZmlsdGVyKChyKSA9PiByLmZyb20gPT09IGNpdHlJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRSb3V0ZUJldHdlZW4oZnJvbTogQ2l0eUlkLCB0bzogQ2l0eUlkKTogUm91dGVEZWYgfCB1bmRlZmluZWQge1xuICByZXR1cm4gUk9VVEVTLmZpbmQoKHIpID0+IHIuZnJvbSA9PT0gZnJvbSAmJiByLnRvID09PSB0byk7XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIEFjdGl2ZUV2ZW50LFxuICBDaXR5SWQsXG4gIENvbW1vZGl0eUlkLFxuICBSb3V0ZURlZixcbiAgUnVuU3RhdHMsXG4gIFNjcmVlbk1vZGUsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7XG4gIENJVElFUyxcbiAgQ09NTU9ESVRJRVMsXG4gIENPTU1PRElUWV9PUkRFUixcbiAgZ2V0T3V0Z29pbmdSb3V0ZXMsXG4gIGdldFJvdXRlQmV0d2Vlbixcbn0gZnJvbSAnLi4vZGF0YS93b3JsZCc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUm91dGVDb3N0QnJlYWtkb3duIHtcbiAgZGF5czogbnVtYmVyO1xuICBiYXNlV2F0ZXI6IG51bWJlcjtcbiAgb3ZlcmxvYWRXYXRlcjogbnVtYmVyO1xuICBndWlkZVdhdGVyU2F2ZWQ6IG51bWJlcjtcbiAgdG90YWxXYXRlcjogbnVtYmVyO1xuICBiYW5kaXRSaXNrOiBudW1iZXI7XG4gIHN0b3JtUmlzazogbnVtYmVyO1xuICBvdmVybG9hZGVkOiBib29sZWFuO1xufVxuXG5leHBvcnQgY2xhc3MgU2lsa1JvYWRTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyBzdGF0czogUnVuU3RhdHM7XG4gIHB1YmxpYyBhY3RpdmVFdmVudDogQWN0aXZlRXZlbnQgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuXG4gIHByaXZhdGUgdHJhdmVsVGltZXIgPSAwO1xuICBwcml2YXRlIHRyYXZlbER1cmF0aW9uID0gMi42OyAvLyBzZWNvbmRzIHBlciBsZWcgaW4gcmVhbC10aW1lIHZpc3VhbCBnbGlkZVxuICBwcml2YXRlIG1pZEV2ZW50VHJpZ2dlcmVkID0gZmFsc2U7XG4gIHByaXZhdGUgcm5nU2VlZCA9IDEzMzc7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnN0YXRzID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmFuZCgpOiBudW1iZXIge1xuICAgIHRoaXMucm5nU2VlZCA9ICh0aGlzLnJuZ1NlZWQgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMucm5nU2VlZCAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUluaXRpYWxTdGF0cygpOiBSdW5TdGF0cyB7XG4gICAgdGhpcy5ybmdTZWVkID0gKERhdGUubm93KCkgJiAweGZmZmZmZmYpIF4gMHg1YTNjMWY7XG4gICAgY29uc3QgbWFya2V0Qm9vbXM6IFBhcnRpYWw8UmVjb3JkPENpdHlJZCwgQ29tbW9kaXR5SWQ+PiA9IHt9O1xuICAgIGNvbnN0IGJvb21Qb29sOiBDb21tb2RpdHlJZFtdID0gWydzaWxrJywgJ3BhcGVyJywgJ3NwaWNlcycsICdjb21wYXNzJywgJ2hvcnNlcycsICdnbGFzcyddO1xuICAgIGNvbnN0IGh1YklkczogQ2l0eUlkW10gPSBbJ2R1bmh1YW5nJywgJ3R1cnBhbicsICdraG90YW4nLCAna2FzaGdhcicsICdzYW1hcmthbmQnLCAnYW50aW9jaCddO1xuICAgIGZvciAoY29uc3QgaHViIG9mIGh1Yklkcykge1xuICAgICAgY29uc3QgaWR4ID0gTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIGJvb21Qb29sLmxlbmd0aCk7XG4gICAgICBtYXJrZXRCb29tc1todWJdID0gYm9vbVBvb2xbaWR4XTtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgZ29sZDogMjYwLFxuICAgICAgd2F0ZXI6IDIwLFxuICAgICAgbWF4V2F0ZXI6IDI0LFxuICAgICAgY2FtZWxzOiA0LFxuICAgICAgZGF5OiAxLFxuICAgICAgY3VsdHVyYWxTY29yZTogMCxcbiAgICAgIGN1cnJlbnRDaXR5OiAnY2hhbmdhbicsXG4gICAgICB2aXNpdGVkQ2l0aWVzOiBbJ2NoYW5nYW4nXSxcbiAgICAgIGNhcmdvOiB7XG4gICAgICAgIHNpbGs6IDAsXG4gICAgICAgIHBhcGVyOiAwLFxuICAgICAgICBob3JzZXM6IDAsXG4gICAgICAgIGdsYXNzOiAwLFxuICAgICAgICBzcGljZXM6IDAsXG4gICAgICAgIGNvbXBhc3M6IDAsXG4gICAgICB9LFxuICAgICAgbWFya2V0Qm9vbXMsXG4gICAgICBjdWx0dXJhbENsYWltZWQ6IHt9LFxuICAgICAgdHJhdmVsaW5nOiBmYWxzZSxcbiAgICAgIGFjdGl2ZVJvdXRlOiBudWxsLFxuICAgICAgdHJhdmVsUHJvZ3Jlc3M6IDAsXG4gICAgICBoaXJlZEd1aWRlRm9yUm91dGU6IGZhbHNlLFxuICAgICAgb3V0Y29tZTogJ25vbmUnLFxuICAgICAgZGVmZWF0UmVhc29uOiAnJyxcbiAgICAgIGZpbmFsV2VhbHRoOiAyNjAsXG4gICAgICBldmVudHNSZXNvbHZlZDogMCxcbiAgICAgIGdvb2RzVHJhZGVkOiAwLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdFeHBlZGl0aW9uKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdHMgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0cygpO1xuICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy50cmF2ZWxUaW1lciA9IDA7XG4gICAgdGhpcy5taWRFdmVudFRyaWdnZXJlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBcIldlbGNvbWUgdG8gQ2hhbmcnYW4hIFN0b2NrIHVwIGF0IHRoZSBCYXphYXIgYmVmb3JlIGRlcGFydGluZyB3ZXN0LlwiKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRMb2FkKCk6IG51bWJlciB7XG4gICAgbGV0IHRvdGFsID0gMDtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIENPTU1PRElUWV9PUkRFUikge1xuICAgICAgdG90YWwgKz0gdGhpcy5zdGF0cy5jYXJnb1tpZF0gKiBDT01NT0RJVElFU1tpZF0ud2VpZ2h0O1xuICAgIH1cbiAgICByZXR1cm4gdG90YWw7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q29tZm9ydGFibGVDYXBhY2l0eSgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLnN0YXRzLmNhbWVscyAqIDQ7XG4gIH1cblxuICBwdWJsaWMgZ2V0TWF4Q2FwYWNpdHkoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5zdGF0cy5jYW1lbHMgKiA2O1xuICB9XG5cbiAgcHVibGljIGlzT3ZlcmxvYWRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5nZXRMb2FkKCkgPiB0aGlzLmdldENvbWZvcnRhYmxlQ2FwYWNpdHkoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQcmljZShjaXR5SWQ6IENpdHlJZCwgZ29vZElkOiBDb21tb2RpdHlJZCwgbW9kZTogJ2J1eScgfCAnc2VsbCcpOiBudW1iZXIge1xuICAgIGNvbnN0IGNpdHkgPSBDSVRJRVNbY2l0eUlkXTtcbiAgICBjb25zdCBnb29kID0gQ09NTU9ESVRJRVNbZ29vZElkXTtcbiAgICBjb25zdCBiYXNlID0gTWF0aC5yb3VuZChnb29kLmJhc2VQcmljZSAqIGNpdHkucHJpY2VNdWx0aXBsaWVyc1tnb29kSWRdKTtcbiAgICBjb25zdCBpc0Jvb20gPSB0aGlzLnN0YXRzLm1hcmtldEJvb21zW2NpdHlJZF0gPT09IGdvb2RJZDtcbiAgICBpZiAobW9kZSA9PT0gJ3NlbGwnKSB7XG4gICAgICByZXR1cm4gaXNCb29tID8gTWF0aC5yb3VuZChiYXNlICogMikgOiBiYXNlO1xuICAgIH1cbiAgICAvLyBTbGlnaHQgYnV5IHNwcmVhZCBhYm92ZSBzZWxsIHdoZW4gbm90IGJvb21pbmc7IGJvb20gZ29vZHMgYXJlIHByaWNleSB0byBidXkgdG9vXG4gICAgcmV0dXJuIGlzQm9vbSA/IE1hdGgucm91bmQoYmFzZSAqIDEuODUpIDogTWF0aC5tYXgoOCwgTWF0aC5yb3VuZChiYXNlICogMS4wNSkpO1xuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRXZWFsdGhFc3RpbWF0ZSgpOiBudW1iZXIge1xuICAgIGxldCBjYXJnb1ZhbCA9IDA7XG4gICAgZm9yIChjb25zdCBpZCBvZiBDT01NT0RJVFlfT1JERVIpIHtcbiAgICAgIGNhcmdvVmFsICs9IHRoaXMuc3RhdHMuY2FyZ29baWRdICogdGhpcy5nZXRQcmljZSh0aGlzLnN0YXRzLmN1cnJlbnRDaXR5LCBpZCwgJ3NlbGwnKTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMuc3RhdHMuZ29sZCArIGNhcmdvVmFsICsgdGhpcy5zdGF0cy5jdWx0dXJhbFNjb3JlICogNTtcbiAgfVxuXG4gIHB1YmxpYyBidXlHb29kKGdvb2RJZDogQ29tbW9kaXR5SWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRzLnRyYXZlbGluZyB8fCB0aGlzLmFjdGl2ZUV2ZW50KSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcHJpY2UgPSB0aGlzLmdldFByaWNlKHRoaXMuc3RhdHMuY3VycmVudENpdHksIGdvb2RJZCwgJ2J1eScpO1xuICAgIGNvbnN0IHdlaWdodCA9IENPTU1PRElUSUVTW2dvb2RJZF0ud2VpZ2h0O1xuICAgIGlmICh0aGlzLnN0YXRzLmdvbGQgPCBwcmljZSkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdOb3QgZW5vdWdoIGdvbGQgZm9yIHRoYXQgY29tbW9kaXR5LicpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBpZiAodGhpcy5nZXRMb2FkKCkgKyB3ZWlnaHQgPiB0aGlzLmdldE1heENhcGFjaXR5KCkpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQ2FyYXZhbiBhdCBhYnNvbHV0ZSBtYXggbG9hZCEgSGlyZSBhbm90aGVyIGNhbWVsIG9yIHNlbGwgZ29vZHMuJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuc3RhdHMuZ29sZCAtPSBwcmljZTtcbiAgICB0aGlzLnN0YXRzLmNhcmdvW2dvb2RJZF0gKz0gMTtcbiAgICB0aGlzLnN0YXRzLmdvb2RzVHJhZGVkICs9IDE7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHNlbGxHb29kKGdvb2RJZDogQ29tbW9kaXR5SWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRzLnRyYXZlbGluZyB8fCB0aGlzLmFjdGl2ZUV2ZW50KSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3RhdHMuY2FyZ29bZ29vZElkXSA8PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcHJpY2UgPSB0aGlzLmdldFByaWNlKHRoaXMuc3RhdHMuY3VycmVudENpdHksIGdvb2RJZCwgJ3NlbGwnKTtcbiAgICB0aGlzLnN0YXRzLmNhcmdvW2dvb2RJZF0gLT0gMTtcbiAgICB0aGlzLnN0YXRzLmdvbGQgKz0gcHJpY2U7XG4gICAgdGhpcy5zdGF0cy5nb29kc1RyYWRlZCArPSAxO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NvaW4nKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxsQWxsT2ZHb29kKGdvb2RJZDogQ29tbW9kaXR5SWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRzLnRyYXZlbGluZyB8fCB0aGlzLmFjdGl2ZUV2ZW50KSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY291bnQgPSB0aGlzLnN0YXRzLmNhcmdvW2dvb2RJZF07XG4gICAgaWYgKGNvdW50IDw9IDApIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBwcmljZSA9IHRoaXMuZ2V0UHJpY2UodGhpcy5zdGF0cy5jdXJyZW50Q2l0eSwgZ29vZElkLCAnc2VsbCcpO1xuICAgIHRoaXMuc3RhdHMuY2FyZ29bZ29vZElkXSA9IDA7XG4gICAgdGhpcy5zdGF0cy5nb2xkICs9IHByaWNlICogY291bnQ7XG4gICAgdGhpcy5zdGF0cy5nb29kc1RyYWRlZCArPSBjb3VudDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVmaWxsV2F0ZXIodW5pdHM/OiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRzLnRyYXZlbGluZyB8fCB0aGlzLmFjdGl2ZUV2ZW50KSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgbmVlZGVkID0gdGhpcy5zdGF0cy5tYXhXYXRlciAtIHRoaXMuc3RhdHMud2F0ZXI7XG4gICAgaWYgKG5lZWRlZCA8PSAwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1dhdGVyIHNraW5zIGFyZSBhbHJlYWR5IGNvbXBsZXRlbHkgZnVsbC4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgY2l0eSA9IENJVElFU1t0aGlzLnN0YXRzLmN1cnJlbnRDaXR5XTtcbiAgICBjb25zdCBkZXNpcmVkID0gdW5pdHMgPyBNYXRoLm1pbih1bml0cywgbmVlZGVkKSA6IG5lZWRlZDtcbiAgICBjb25zdCBhZmZvcmRhYmxlID0gTWF0aC5mbG9vcih0aGlzLnN0YXRzLmdvbGQgLyBjaXR5LndhdGVyQ29zdFBlclVuaXQpO1xuICAgIGNvbnN0IGFjdHVhbCA9IE1hdGgubWluKGRlc2lyZWQsIGFmZm9yZGFibGUpO1xuICAgIGlmIChhY3R1YWwgPD0gMCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdOb3QgZW5vdWdoIGdvbGQgdG8gYnV5IG9hc2lzIHdhdGVyLicpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnN0YXRzLmdvbGQgLT0gYWN0dWFsICogY2l0eS53YXRlckNvc3RQZXJVbml0O1xuICAgIHRoaXMuc3RhdHMud2F0ZXIgKz0gYWN0dWFsO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3dhdGVyJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBSZWZpbGxlZCArJHthY3R1YWx9IFdhdGVyIGF0ICR7Y2l0eS5uYW1lfS5gKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBoaXJlQ2FtZWwoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0cy50cmF2ZWxpbmcgfHwgdGhpcy5hY3RpdmVFdmVudCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNpdHkgPSBDSVRJRVNbdGhpcy5zdGF0cy5jdXJyZW50Q2l0eV07XG4gICAgaWYgKHRoaXMuc3RhdHMuY2FtZWxzID49IDcpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTWF4aW11bSBjYXJhdmFuIHNpemUgKDcgY2FtZWxzKSByZWFjaGVkLicpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0cy5nb2xkIDwgY2l0eS5jYW1lbENvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAke2NpdHkuY2FtZWxDb3N0fWcgdG8gaGlyZSBhbm90aGVyIEJhY3RyaWFuIGNhbWVsLmApO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnN0YXRzLmdvbGQgLT0gY2l0eS5jYW1lbENvc3Q7XG4gICAgdGhpcy5zdGF0cy5jYW1lbHMgKz0gMTtcbiAgICB0aGlzLnN0YXRzLm1heFdhdGVyICs9IDQ7XG4gICAgdGhpcy5zdGF0cy53YXRlciA9IE1hdGgubWluKHRoaXMuc3RhdHMubWF4V2F0ZXIsIHRoaXMuc3RhdHMud2F0ZXIgKyA0KTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYW1lbF9iZWxsJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdIaXJlZCBhIGhhcmR5IEJhY3RyaWFuIGNhbWVsISAoKzQgQ2FwYWNpdHksICs0IE1heCBXYXRlciknKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBlc3RpbWF0ZVJvdXRlKHJvdXRlOiBSb3V0ZURlZiwgaGlyZUd1aWRlOiBib29sZWFuKTogUm91dGVDb3N0QnJlYWtkb3duIHtcbiAgICBjb25zdCBvdmVybG9hZGVkID0gdGhpcy5pc092ZXJsb2FkZWQoKTtcbiAgICBjb25zdCBiYXNlV2F0ZXIgPSByb3V0ZS5kYXlzICogcm91dGUuYmFzZVdhdGVyUGVyRGF5O1xuICAgIGNvbnN0IG92ZXJsb2FkV2F0ZXIgPSBvdmVybG9hZGVkID8gcm91dGUuZGF5cyAqIDIgOiAwO1xuICAgIGNvbnN0IGd1aWRlV2F0ZXJTYXZlZCA9IGhpcmVHdWlkZSA/IHJvdXRlLmRheXMgOiAwO1xuICAgIGNvbnN0IHRvdGFsV2F0ZXIgPSBNYXRoLm1heChyb3V0ZS5kYXlzLCBiYXNlV2F0ZXIgKyBvdmVybG9hZFdhdGVyIC0gZ3VpZGVXYXRlclNhdmVkKTtcbiAgICBjb25zdCBiYW5kaXRSaXNrID0gaGlyZUd1aWRlID8gcm91dGUuYmFuZGl0UmlzayAqIDAuNDUgOiByb3V0ZS5iYW5kaXRSaXNrO1xuICAgIGNvbnN0IHN0b3JtUmlzayA9IGhpcmVHdWlkZSA/IHJvdXRlLnN0b3JtUmlzayAqIDAuNDUgOiByb3V0ZS5zdG9ybVJpc2s7XG4gICAgcmV0dXJuIHtcbiAgICAgIGRheXM6IHJvdXRlLmRheXMsXG4gICAgICBiYXNlV2F0ZXIsXG4gICAgICBvdmVybG9hZFdhdGVyLFxuICAgICAgZ3VpZGVXYXRlclNhdmVkLFxuICAgICAgdG90YWxXYXRlcixcbiAgICAgIGJhbmRpdFJpc2ssXG4gICAgICBzdG9ybVJpc2ssXG4gICAgICBvdmVybG9hZGVkLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hUbyhkZXN0Q2l0eUlkOiBDaXR5SWQsIGhpcmVHdWlkZSA9IGZhbHNlKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0cy50cmF2ZWxpbmcgfHwgdGhpcy5hY3RpdmVFdmVudCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHJvdXRlID0gZ2V0Um91dGVCZXR3ZWVuKHRoaXMuc3RhdHMuY3VycmVudENpdHksIGRlc3RDaXR5SWQpO1xuICAgIGlmICghcm91dGUpIHJldHVybiBmYWxzZTtcblxuICAgIGlmIChoaXJlR3VpZGUpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRzLmdvbGQgPCByb3V0ZS5ndWlkZUNvc3QpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOb3QgZW5vdWdoIGdvbGQgKCR7cm91dGUuZ3VpZGVDb3N0fWcpIHRvIGhpcmUgYW4gb2FzaXMgZ3VpZGUuYCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdHMuZ29sZCAtPSByb3V0ZS5ndWlkZUNvc3Q7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0cy50cmF2ZWxpbmcgPSB0cnVlO1xuICAgIHRoaXMuc3RhdHMuYWN0aXZlUm91dGUgPSByb3V0ZTtcbiAgICB0aGlzLnN0YXRzLnRyYXZlbFByb2dyZXNzID0gMDtcbiAgICB0aGlzLnN0YXRzLmhpcmVkR3VpZGVGb3JSb3V0ZSA9IGhpcmVHdWlkZTtcbiAgICB0aGlzLnRyYXZlbFRpbWVyID0gMDtcbiAgICB0aGlzLnRyYXZlbER1cmF0aW9uID0gMi4yICsgcm91dGUuZGF5cyAqIDAuMzU7XG4gICAgdGhpcy5taWRFdmVudFRyaWdnZXJlZCA9IGZhbHNlO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2FtZWxfYmVsbCcpO1xuICAgIHRoaXMuZW1pdCgncm91dGUtc3RhcnRlZCcsIHJvdXRlKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wYXVzZWQgfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAhdGhpcy5zdGF0cy50cmF2ZWxpbmcgfHwgIXRoaXMuc3RhdHMuYWN0aXZlUm91dGUpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuYWN0aXZlRXZlbnQpIHJldHVybjtcblxuICAgIHRoaXMudHJhdmVsVGltZXIgKz0gZHRTZWNvbmRzO1xuICAgIGNvbnN0IHByb2dyZXNzID0gTWF0aC5taW4oMSwgdGhpcy50cmF2ZWxUaW1lciAvIHRoaXMudHJhdmVsRHVyYXRpb24pO1xuICAgIHRoaXMuc3RhdHMudHJhdmVsUHJvZ3Jlc3MgPSBwcm9ncmVzcztcblxuICAgIC8vIFRyaWdnZXIgYSBtaWQtcm91dGUgZGVzZXJ0IGV2ZW50IGFyb3VuZCA1MCUgcHJvZ3Jlc3NcbiAgICBpZiAoIXRoaXMubWlkRXZlbnRUcmlnZ2VyZWQgJiYgcHJvZ3Jlc3MgPj0gMC41KSB7XG4gICAgICB0aGlzLm1pZEV2ZW50VHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgIGNvbnN0IGV2ID0gdGhpcy5yb2xsTWlkUm91dGVFdmVudCh0aGlzLnN0YXRzLmFjdGl2ZVJvdXRlKTtcbiAgICAgIGlmIChldikge1xuICAgICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gZXY7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2V2ZW50Jyk7XG4gICAgICAgIHRoaXMuZW1pdCgnZXZlbnQtb3BlbmVkJywgZXYpO1xuICAgICAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChwcm9ncmVzcyA+PSAxKSB7XG4gICAgICB0aGlzLmNvbXBsZXRlUm91dGUoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJvbGxNaWRSb3V0ZUV2ZW50KHJvdXRlOiBSb3V0ZURlZik6IEFjdGl2ZUV2ZW50IHwgbnVsbCB7XG4gICAgY29uc3QgZXN0ID0gdGhpcy5lc3RpbWF0ZVJvdXRlKHJvdXRlLCB0aGlzLnN0YXRzLmhpcmVkR3VpZGVGb3JSb3V0ZSk7XG4gICAgY29uc3QgcHJvamVjdGVkV2F0ZXJBZnRlciA9IHRoaXMuc3RhdHMud2F0ZXIgLSBlc3QudG90YWxXYXRlcjtcblxuICAgIC8vIFByaW9yaXR5IDE6IEVtZXJnZW5jeSBCYXJ0ZXIgaWYgY2FyYXZhbiBpcyBhYm91dCB0byBydW4gZHJ5IGFuZCBoYXMgU2lsayBvciBTcGljZXNcbiAgICBpZiAocHJvamVjdGVkV2F0ZXJBZnRlciA8PSAyICYmICh0aGlzLnN0YXRzLmNhcmdvLnNpbGsgPiAwIHx8IHRoaXMuc3RhdHMuY2FyZ28uc3BpY2VzID4gMCkpIHtcbiAgICAgIGNvbnN0IGJhcnRlckdvb2Q6IENvbW1vZGl0eUlkID0gdGhpcy5zdGF0cy5jYXJnby5zaWxrID4gMCA/ICdzaWxrJyA6ICdzcGljZXMnO1xuICAgICAgY29uc3QgZ29vZE5hbWUgPSBDT01NT0RJVElFU1tiYXJ0ZXJHb29kXS5uYW1lO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgaWQ6ICdlbWVyZ2VuY3lfYmFydGVyJyxcbiAgICAgICAga2lja2VyOiAnRGVzZXJ0IEVuY291bnRlciBcdTIwMjIgRW1lcmdlbmN5IEJhcnRlcicsXG4gICAgICAgIHRpdGxlOiAnUGFzc2luZyBOb21hZHMgT2ZmZXIgV2F0ZXInLFxuICAgICAgICBib2R5OiBgWW91ciB3YXRlciBza2lucyBhcmUgZGFuZ2Vyb3VzbHkgbG93IGluIHRoZSAke3JvdXRlLmxhYmVsfSEgQSBjbGFuIG9mIGRlc2VydCBub21hZHMgaGFpbHMgeW91ciBjYXJhdmFuIGFuZCBvZmZlcnMgOCBza2lucyBvZiBmcmVzaCBzcHJpbmcgd2F0ZXIgaW4gZXhjaGFuZ2UgZm9yIDEgdW5pdCBvZiAke2dvb2ROYW1lfS5gLFxuICAgICAgICBwb3J0cmFpdDogJ2Fzc2V0cy9zcHJpdGVzL2NhcmF2YW5fbWFzdGVyLnBuZycsXG4gICAgICAgIGNob2ljZXM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2JhcnRlcl9hY2NlcHQnLFxuICAgICAgICAgICAgbGFiZWw6IGBUcmFkZSAxICR7Z29vZE5hbWV9IGZvciArOCBXYXRlcmAsXG4gICAgICAgICAgICBkZXRhaWw6ICdFbnN1cmVzIHlvdXIgY2FyYXZhbiByZWFjaGVzIHRoZSBuZXh0IG9hc2lzIGFsaXZlLicsXG4gICAgICAgICAgICByZXNvbHZlOiAoKSA9PiB7XG4gICAgICAgICAgICAgIHRoaXMuc3RhdHMuY2FyZ29bYmFydGVyR29vZF0gLT0gMTtcbiAgICAgICAgICAgICAgdGhpcy5zdGF0cy53YXRlciA9IE1hdGgubWluKHRoaXMuc3RhdHMubWF4V2F0ZXIsIHRoaXMuc3RhdHMud2F0ZXIgKyA4KTtcbiAgICAgICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2F0ZXInKTtcbiAgICAgICAgICAgICAgcmV0dXJuIGBUcmFkZWQgMSAke2dvb2ROYW1lfSB3aXRoIG5vbWFkcyBhbmQgZ2FpbmVkICs4IFdhdGVyIWA7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdiYXJ0ZXJfZGVjbGluZScsXG4gICAgICAgICAgICBsYWJlbDogJ0tlZXAgQ2FyZ28gJiBSYXRpb24gV2F0ZXInLFxuICAgICAgICAgICAgZGV0YWlsOiAnU2F2ZSB5b3VyIGdvb2RzLCBidXQgcmlzayBkZWh5ZHJhdGlvbiBiZWZvcmUgdGhlIG9hc2lzLicsXG4gICAgICAgICAgICByZXNvbHZlOiAoKSA9PiAnWW91IGRlY2xpbmUgdGhlIGJhcnRlciBhbmQgcHJlc3Mgb24gdW5kZXIgdGhlIGJsYXppbmcgc3VuLicsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgLy8gUHJpb3JpdHkgMjogQ2FtZWwgRmF0aWd1ZSAvIExvc3QgQ2FyZ28gaWYgb3ZlcmxvYWRlZFxuICAgIGlmIChlc3Qub3ZlcmxvYWRlZCAmJiB0aGlzLnJhbmQoKSA8IDAuNjUpIHtcbiAgICAgIGNvbnN0IG93bmVkR29vZHMgPSBDT01NT0RJVFlfT1JERVIuZmlsdGVyKChpZCkgPT4gdGhpcy5zdGF0cy5jYXJnb1tpZF0gPiAwKTtcbiAgICAgIGNvbnN0IGRyb3BHb29kID0gb3duZWRHb29kcy5sZW5ndGggPiAwID8gb3duZWRHb29kc1tNYXRoLmZsb29yKHRoaXMucmFuZCgpICogb3duZWRHb29kcy5sZW5ndGgpXSA6IG51bGw7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpZDogJ2NhbWVsX2ZhdGlndWUnLFxuICAgICAgICBraWNrZXI6ICdPdmVybG9hZCBIYXphcmQgXHUyMDIyIENhbWVsIEZhdGlndWUnLFxuICAgICAgICB0aXRsZTogJ1N0cmFpbmluZyBDYW1lbHMgU2xvdyBpbiB0aGUgRHVuZXMnLFxuICAgICAgICBib2R5OiAnWW91ciBvdmVybG9hZGVkIGNhbWVscyBzdHVtYmxlIGFjcm9zcyBzb2Z0IGR1bmVzLCB0aHJlYXRlbmluZyB0byBzY2F0dGVyIHBhY2tzIHRoYXQgZGVzZXJ0IHJhaWRlcnMgbWlnaHQgc2NhdmVuZ2UgbGF0ZXIuJyxcbiAgICAgICAgcG9ydHJhaXQ6ICdhc3NldHMvc3ByaXRlcy9jYXJhdmFuX21hc3Rlci5wbmcnLFxuICAgICAgICBjaG9pY2VzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdyZXN0X2RheScsXG4gICAgICAgICAgICBsYWJlbDogJ1Jlc3QgSGFsZiBhIERheSAmIFJlLXRpZSBQYWNrcycsXG4gICAgICAgICAgICBkZXRhaWw6ICdMb3NlICsxIERheSBhbmQgLTMgV2F0ZXIsIGJ1dCBwcm90ZWN0IGFsbCBjYXJnby4nLFxuICAgICAgICAgICAgcmVzb2x2ZTogKCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLnN0YXRzLmRheSArPSAxO1xuICAgICAgICAgICAgICB0aGlzLnN0YXRzLndhdGVyIC09IDM7XG4gICAgICAgICAgICAgIHJldHVybiAnWW91IHJlc3RlZCB0aGUgY2FtZWxzIGFuZCBzZWN1cmVkIGV2ZXJ5IGJ1bmRsZSAoLTEgRGF5LCAtMyBXYXRlcikuJztcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2Ryb3BfY2FyZ28nLFxuICAgICAgICAgICAgbGFiZWw6IGRyb3BHb29kID8gYExpZ2h0ZW4gTG9hZCAoQWJhbmRvbiAxICR7Q09NTU9ESVRJRVNbZHJvcEdvb2RdLm5hbWV9KWAgOiAnUHVzaCBGb3J3YXJkIFNsb3dseScsXG4gICAgICAgICAgICBkZXRhaWw6IGRyb3BHb29kXG4gICAgICAgICAgICAgID8gJ0Ryb3AgMSB1bml0IG9mIGNhcmdvIHRvIHNwYXJlIHlvdXIgY2FtZWxzIGFuZCBzYXZlIHdhdGVyLidcbiAgICAgICAgICAgICAgOiAnQ29zdHMgKzEgRGF5IG9mIHRyYXZlbC4nLFxuICAgICAgICAgICAgcmVzb2x2ZTogKCkgPT4ge1xuICAgICAgICAgICAgICBpZiAoZHJvcEdvb2QgJiYgdGhpcy5zdGF0cy5jYXJnb1tkcm9wR29vZF0gPiAwKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zdGF0cy5jYXJnb1tkcm9wR29vZF0gLT0gMTtcbiAgICAgICAgICAgICAgICByZXR1cm4gYEFiYW5kb25lZCAxICR7Q09NTU9ESVRJRVNbZHJvcEdvb2RdLm5hbWV9IGluIHRoZSBkdW5lcyB0byByZWxpZXZlIGNhbWVsIGZhdGlndWUuYDtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB0aGlzLnN0YXRzLmRheSArPSAxO1xuICAgICAgICAgICAgICByZXR1cm4gJ1RoZSBjYXJhdmFuIHRydWRnZXMgb253YXJkIGF0IGEgY3Jhd2wgKCsxIERheSkuJztcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgY29uc3Qgcm9sbCA9IHRoaXMucmFuZCgpO1xuXG4gICAgLy8gUHJpb3JpdHkgMzogU2FuZHN0b3JtIC0+IFN0b3JtIFNoZWx0ZXJcbiAgICBpZiAocm9sbCA8IGVzdC5zdG9ybVJpc2spIHtcbiAgICAgIGNvbnN0IHNjb3V0Q29zdCA9IDI0O1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgaWQ6ICdzdG9ybV9zaGVsdGVyJyxcbiAgICAgICAga2lja2VyOiAnRGVzZXJ0IFdlYXRoZXIgXHUyMDIyIFN0b3JtIFNoZWx0ZXInLFxuICAgICAgICB0aXRsZTogJ0JsYWNrIFNhbmRzdG9ybSBvbiB0aGUgSG9yaXpvbiEnLFxuICAgICAgICBib2R5OiAnQSBob3dsaW5nIFRha2xhbWFrYW4gd2luZHN0b3JtIHJpc2VzIGFjcm9zcyB0aGUgdHJhaWwuIExvY2FsIG9hc2lzIHNjb3V0cyBvZmZlciB0byBsZWFkIHlvdXIgY2FtZWxzIGludG8gYSBzaGVsdGVyZWQgY2FueW9uIHVudGlsIHRoZSB3aW5kcyBwYXNzLicsXG4gICAgICAgIHBvcnRyYWl0OiAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbl9tYXN0ZXIucG5nJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaGlyZV9zY291dHMnLFxuICAgICAgICAgICAgbGFiZWw6IGBIaXJlIExvY2FsIFNjb3V0cyAoJHtzY291dENvc3R9ZylgLFxuICAgICAgICAgICAgZGV0YWlsOiAnU2FmZSBzaGVsdGVyIHdpdGggemVybyB3YXRlciBvciBjYXJnbyBsb3NzLicsXG4gICAgICAgICAgICBkaXNhYmxlZDogdGhpcy5zdGF0cy5nb2xkIDwgc2NvdXRDb3N0LFxuICAgICAgICAgICAgcmVzb2x2ZTogKCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLnN0YXRzLmdvbGQgLT0gc2NvdXRDb3N0O1xuICAgICAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgICAgICAgICAgIHJldHVybiBgUGFpZCAke3Njb3V0Q29zdH1nIGZvciBjYW55b24gc2hlbHRlcjsgdGhlIGNhcmF2YW4gZW1lcmdlZCB1bnNjYXRoZWQhYDtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2JyYXZlX3N0b3JtJyxcbiAgICAgICAgICAgIGxhYmVsOiAnQnJhdmUgdGhlIFNhbmRzdG9ybScsXG4gICAgICAgICAgICBkZXRhaWw6ICdMb3NlIC0zIFdhdGVyIGFuZCArMSBEYXk7IHJpc2sgc2NhdHRlcmluZyAxIGNhcmdvIGl0ZW0uJyxcbiAgICAgICAgICAgIHJlc29sdmU6ICgpID0+IHtcbiAgICAgICAgICAgICAgdGhpcy5zdGF0cy53YXRlciAtPSAzO1xuICAgICAgICAgICAgICB0aGlzLnN0YXRzLmRheSArPSAxO1xuICAgICAgICAgICAgICBjb25zdCBvd25lZCA9IENPTU1PRElUWV9PUkRFUi5maWx0ZXIoKGlkKSA9PiB0aGlzLnN0YXRzLmNhcmdvW2lkXSA+IDApO1xuICAgICAgICAgICAgICBpZiAob3duZWQubGVuZ3RoID4gMCAmJiB0aGlzLnJhbmQoKSA8IDAuNSkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGxvc3QgPSBvd25lZFtNYXRoLmZsb29yKHRoaXMucmFuZCgpICogb3duZWQubGVuZ3RoKV07XG4gICAgICAgICAgICAgICAgdGhpcy5zdGF0cy5jYXJnb1tsb3N0XSAtPSAxO1xuICAgICAgICAgICAgICAgIHJldHVybiBgVGhlIHNhbmRzdG9ybSBjb3N0IDMgV2F0ZXIsIDEgRGF5LCBhbmQgc2NhdHRlcmVkIDEgJHtDT01NT0RJVElFU1tsb3N0XS5uYW1lfSFgO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIHJldHVybiAnWW91IHdlYXRoZXJlZCB0aGUgYmxpbmRpbmcgc2FuZHN0b3JtICgtMyBXYXRlciwgKzEgRGF5KS4nO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBQcmlvcml0eSA0OiBCYW5kaXQgQW1idXNoXG4gICAgaWYgKHJvbGwgPCBlc3Quc3Rvcm1SaXNrICsgZXN0LmJhbmRpdFJpc2spIHtcbiAgICAgIGNvbnN0IHRyaWJ1dGUgPSAzMDtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGlkOiAnYmFuZGl0X2FtYnVzaCcsXG4gICAgICAgIGtpY2tlcjogJ1JvYWQgSGF6YXJkIFx1MjAyMiBTdGVwcGUgUmFpZGVycycsXG4gICAgICAgIHRpdGxlOiAnQmFuZGl0IFJpZGVycyBCbG9jayB0aGUgUGFzcycsXG4gICAgICAgIGJvZHk6ICdBcm1lZCBvdXRyaWRlcnMgZW1lcmdlIGZyb20gYmVoaW5kIGEgc2FuZHN0b25lIHJpZGdlLCBkZW1hbmRpbmcgYSB0b2xsIHRvIGxldCB5b3VyIHNpbGsgY2FyYXZhbiBwYXNzIHVuaGFybWVkLicsXG4gICAgICAgIHBvcnRyYWl0OiAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbl9tYXN0ZXIucG5nJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncGF5X3RyaWJ1dGUnLFxuICAgICAgICAgICAgbGFiZWw6IGBQYXkgU2FmZS1QYXNzYWdlIFRyaWJ1dGUgKCR7dHJpYnV0ZX1nKWAsXG4gICAgICAgICAgICBkZXRhaWw6ICdLZWVwIGFsbCBjYXJnbyBhbmQgY2FtZWxzIHNhZmUuJyxcbiAgICAgICAgICAgIGRpc2FibGVkOiB0aGlzLnN0YXRzLmdvbGQgPCB0cmlidXRlLFxuICAgICAgICAgICAgcmVzb2x2ZTogKCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLnN0YXRzLmdvbGQgLT0gdHJpYnV0ZTtcbiAgICAgICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgICAgICAgICAgICByZXR1cm4gYFBhaWQgJHt0cmlidXRlfWcgdHJpYnV0ZSBhbmQgcm9kZSBzYWZlbHkgcGFzdCB0aGUgcmFpZGVycy5gO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICAgIC4uLih0aGlzLnN0YXRzLmhpcmVkR3VpZGVGb3JSb3V0ZVxuICAgICAgICAgICAgPyBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgaWQ6ICdndWlkZV9kZXRvdXInLFxuICAgICAgICAgICAgICAgICAgbGFiZWw6ICdGb2xsb3cgWW91ciBPYXNpcyBHdWlkZVx1MjAxOXMgSGlkZGVuIFRyYWlsJyxcbiAgICAgICAgICAgICAgICAgIGRldGFpbDogJ0ZyZWUhIFlvdXIgbG9jYWwgZ3VpZGUgc2xpcHMgcGFzdCB0aGUgYW1idXNoICgtMSBXYXRlcikuJyxcbiAgICAgICAgICAgICAgICAgIHJlc29sdmU6ICgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zdGF0cy53YXRlciAtPSAxO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gJ1lvdXIgb2FzaXMgZ3VpZGUgbGVkIHRoZSBjYXJhdmFuIGFyb3VuZCB0aGUgYW1idXNoIHRocm91Z2ggYSBkcnkgcmF2aW5lISc7XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIDogW10pLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnZmxlZV9yYWlkZXJzJyxcbiAgICAgICAgICAgIGxhYmVsOiAnRGFzaCBUaHJvdWdoIHRoZSBEdW5lcycsXG4gICAgICAgICAgICBkZXRhaWw6ICdSaXNrIGRyb3BwaW5nIDEgY2FyZ28gb3IgbG9zaW5nIDIgV2F0ZXIgaW4gdGhlIGNoYXNlLicsXG4gICAgICAgICAgICByZXNvbHZlOiAoKSA9PiB7XG4gICAgICAgICAgICAgIHRoaXMuc3RhdHMud2F0ZXIgLT0gMjtcbiAgICAgICAgICAgICAgY29uc3Qgb3duZWQgPSBDT01NT0RJVFlfT1JERVIuZmlsdGVyKChpZCkgPT4gdGhpcy5zdGF0cy5jYXJnb1tpZF0gPiAwKTtcbiAgICAgICAgICAgICAgaWYgKG93bmVkLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICBjb25zdCBsb3N0ID0gb3duZWRbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIG93bmVkLmxlbmd0aCldO1xuICAgICAgICAgICAgICAgIHRoaXMuc3RhdHMuY2FyZ29bbG9zdF0gLT0gMTtcbiAgICAgICAgICAgICAgICByZXR1cm4gYE91dHJhbiB0aGUgcmFpZGVycywgYnV0IGRyb3BwZWQgMSAke0NPTU1PRElUSUVTW2xvc3RdLm5hbWV9ICgtMiBXYXRlcikhYDtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICByZXR1cm4gJ1lvdXIgbGlnaHQgY2FyYXZhbiBvdXRyYW4gdGhlIHJhaWRlcnMgKC0yIFdhdGVyKS4nO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyBQcmlvcml0eSA1OiBEZXNlcnQgTWlyYWdlIC8gUm91dGUgRGVsYXkgKDI1JSBjaGFuY2UgaWYgbm8gZ3VpZGUpXG4gICAgaWYgKCF0aGlzLnN0YXRzLmhpcmVkR3VpZGVGb3JSb3V0ZSAmJiB0aGlzLnJhbmQoKSA8IDAuMzUpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGlkOiAnZGVzZXJ0X21pcmFnZScsXG4gICAgICAgIGtpY2tlcjogJ0Rlc2VydCBIYXphcmQgXHUyMDIyIERlc2VydCBNaXJhZ2UnLFxuICAgICAgICB0aXRsZTogJ1NoaW1tZXJpbmcgTWlyYWdlIExlYWRzIHRvIGEgRHJ5IFdlbGwnLFxuICAgICAgICBib2R5OiAnSGVhdCBzaGltbWVyIGFsb25nIHRoZSBkdW5lcyB0cmlja2VkIHlvdXIgbGVhZCBzY291dCBpbnRvIGRldG91cmluZyB0b3dhcmQgYSBkcnkgc2FsdCBiYXNpbi4gWW91IGxvc2UgYSBkYXkgcmV0dXJuaW5nIHRvIHRoZSBjYWlybiBtYXJrZXJzLicsXG4gICAgICAgIHBvcnRyYWl0OiAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbl9tYXN0ZXIucG5nJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnbWlyYWdlX2NvbnRpbnVlJyxcbiAgICAgICAgICAgIGxhYmVsOiAnUmV0dXJuIHRvIHRoZSBNYWluIFRyYWlsJyxcbiAgICAgICAgICAgIGRldGFpbDogJ0xvc2UgKzEgRGF5IGFuZCAtMiBXYXRlci4nLFxuICAgICAgICAgICAgcmVzb2x2ZTogKCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLnN0YXRzLmRheSArPSAxO1xuICAgICAgICAgICAgICB0aGlzLnN0YXRzLndhdGVyIC09IDI7XG4gICAgICAgICAgICAgIHJldHVybiAnRGV0b3VyIGFyb3VuZCB0aGUgbWlyYWdlIGNvc3QgMSBEYXkgYW5kIDIgV2F0ZXIuJztcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUV2ZW50Q2hvaWNlKGNob2ljZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlRXZlbnQpIHJldHVybjtcbiAgICBjb25zdCBjaG9pY2UgPSB0aGlzLmFjdGl2ZUV2ZW50LmNob2ljZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gY2hvaWNlSWQpO1xuICAgIGlmICghY2hvaWNlIHx8IGNob2ljZS5kaXNhYmxlZCkgcmV0dXJuO1xuXG4gICAgY29uc3QgbXNnID0gY2hvaWNlLnJlc29sdmUoKTtcbiAgICB0aGlzLnN0YXRzLmV2ZW50c1Jlc29sdmVkICs9IDE7XG4gICAgdGhpcy5hY3RpdmVFdmVudCA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIG1zZyk7XG5cbiAgICAvLyBDaGVjayBkZWh5ZHJhdGlvbiBtaWQtam91cm5leVxuICAgIGlmICh0aGlzLnN0YXRzLndhdGVyIDw9IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckRlZmVhdCgnWW91ciBjYXJhdmFuIHJhbiBvdXQgb2Ygd2F0ZXIgaW4gdGhlIHNjb3JjaGluZyBkZXNlcnQuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdldmVudC1jbG9zZWQnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcGxldGVSb3V0ZSgpOiB2b2lkIHtcbiAgICBjb25zdCByb3V0ZSA9IHRoaXMuc3RhdHMuYWN0aXZlUm91dGU7XG4gICAgaWYgKCFyb3V0ZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgZXN0ID0gdGhpcy5lc3RpbWF0ZVJvdXRlKHJvdXRlLCB0aGlzLnN0YXRzLmhpcmVkR3VpZGVGb3JSb3V0ZSk7XG4gICAgdGhpcy5zdGF0cy5kYXkgKz0gZXN0LmRheXM7XG4gICAgdGhpcy5zdGF0cy53YXRlciAtPSBlc3QudG90YWxXYXRlcjtcbiAgICB0aGlzLnN0YXRzLnRyYXZlbGluZyA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdHMuYWN0aXZlUm91dGUgPSBudWxsO1xuICAgIHRoaXMuc3RhdHMudHJhdmVsUHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMuc3RhdHMuaGlyZWRHdWlkZUZvclJvdXRlID0gZmFsc2U7XG5cbiAgICBpZiAodGhpcy5zdGF0cy53YXRlciA8PSAwKSB7XG4gICAgICB0aGlzLnN0YXRzLndhdGVyID0gMDtcbiAgICAgIHRoaXMudHJpZ2dlckRlZmVhdChcbiAgICAgICAgYFlvdXIgd2F0ZXIgc2tpbnMgcmFuIGRyeSBvbiB0aGUgJHtyb3V0ZS5sYWJlbH0ganVzdCBzaG9ydCBvZiAke0NJVElFU1tyb3V0ZS50b10ubmFtZX0uYFxuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRzLmN1cnJlbnRDaXR5ID0gcm91dGUudG87XG4gICAgaWYgKCF0aGlzLnN0YXRzLnZpc2l0ZWRDaXRpZXMuaW5jbHVkZXMocm91dGUudG8pKSB7XG4gICAgICB0aGlzLnN0YXRzLnZpc2l0ZWRDaXRpZXMucHVzaChyb3V0ZS50byk7XG4gICAgfVxuXG4gICAgY29uc3QgY2l0eSA9IENJVElFU1tyb3V0ZS50b107XG4gICAgdGhpcy5lbWl0KCdhcnJpdmVkLWNpdHknLCBjaXR5LmlkKTtcblxuICAgIC8vIENoZWNrIEN1bHR1cmFsIERpZmZ1c2lvbiBib251cyBhdCB3ZXN0ZXJuIGh1YnMgKEthc2hnYXIsIFNhbWFya2FuZCwgQW50aW9jaClcbiAgICBjb25zdCBjdWx0dXJhbEV2ZW50ID0gdGhpcy5jaGVja0N1bHR1cmFsRGlmZnVzaW9uKGNpdHkuaWQpO1xuXG4gICAgaWYgKGNpdHkuaWQgPT09ICdhbnRpb2NoJykge1xuICAgICAgLy8gSWYgY3VsdHVyYWwgZGlmZnVzaW9uIGFwcGxpZXMgYXQgQW50aW9jaCwgYXBwbHkgaXQgaW1tZWRpYXRlbHkgYmVmb3JlIHZpY3Rvcnkgc3VtbWFyeVxuICAgICAgaWYgKGN1bHR1cmFsRXZlbnQpIHtcbiAgICAgICAgY3VsdHVyYWxFdmVudC5jaG9pY2VzWzBdLnJlc29sdmUoKTtcbiAgICAgIH1cbiAgICAgIHRoaXMudHJpZ2dlclZpY3RvcnkoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoY3VsdHVyYWxFdmVudCkge1xuICAgICAgdGhpcy5hY3RpdmVFdmVudCA9IGN1bHR1cmFsRXZlbnQ7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdldmVudCcpO1xuICAgICAgdGhpcy5lbWl0KCdldmVudC1vcGVuZWQnLCBjdWx0dXJhbEV2ZW50KTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENoYW5jZSBvZiBUb2xsIFRheCBhdCBub24tQW50aW9jaCBvYXNpcyBnYXRlc1xuICAgIGlmIChyb3V0ZS50byAhPT0gJ2NoYW5nYW4nICYmIHRoaXMucmFuZCgpIDwgMC40NSkge1xuICAgICAgY29uc3QgdG9sbCA9IDE4O1xuICAgICAgY29uc3QgdG9sbEV2ZW50OiBBY3RpdmVFdmVudCA9IHtcbiAgICAgICAgaWQ6ICd0b2xsX3RheCcsXG4gICAgICAgIGtpY2tlcjogYCR7Y2l0eS5uYW1lfSBHYXRlIFx1MjAyMiBUb2xsIFRheGAsXG4gICAgICAgIHRpdGxlOiAnTG9jYWwgR3VhcmRzIERlbWFuZCBCYXphYXIgVG9sbCcsXG4gICAgICAgIGJvZHk6IGBHYXJyaXNvbiBvZmZpY2VycyBhdCB0aGUgdHVycXVvaXNlIGdhdGUgb2YgJHtjaXR5Lm5hbWV9IGluc3BlY3QgeW91ciBjYW1lbCB0cmFpbiBhbmQgbGV2eSBhIGN1c3RvbXMgdG9sbCBvZiAke3RvbGx9ZyB0byBlbnRlciB0aGUgZ3JhbmQgY2FyYXZhbnNlcmFpLmAsXG4gICAgICAgIHBvcnRyYWl0OiAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbl9tYXN0ZXIucG5nJyxcbiAgICAgICAgY2hvaWNlczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAncGF5X3RvbGwnLFxuICAgICAgICAgICAgbGFiZWw6IGBQYXkgQ3VzdG9tcyBUb2xsICgke3RvbGx9ZylgLFxuICAgICAgICAgICAgZGV0YWlsOiAnRW50ZXIgdGhlIGJhemFhciBzbW9vdGhseSB3aXRoIGZ1bGwgZ3VpbGQgc3RhbmRpbmcuJyxcbiAgICAgICAgICAgIGRpc2FibGVkOiB0aGlzLnN0YXRzLmdvbGQgPCB0b2xsLFxuICAgICAgICAgICAgcmVzb2x2ZTogKCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLnN0YXRzLmdvbGQgLT0gdG9sbDtcbiAgICAgICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgICAgICAgICAgICByZXR1cm4gYFBhaWQgJHt0b2xsfWcgY3VzdG9tcyB0b2xsIGFuZCBlbnRlcmVkICR7Y2l0eS5uYW1lfS5gO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnbmVnb3RpYXRlX3RvbGwnLFxuICAgICAgICAgICAgbGFiZWw6ICdQcmVzZW50IEd1aWxkIFNlYWwgJiBOZWdvdGlhdGUnLFxuICAgICAgICAgICAgZGV0YWlsOiAnUGF5IGhhbGYgaWYgeW91IGhhdmUgZ29sZCwgb3Igc3BlbmQgMSBEYXkgd2FpdGluZyBmb3IgY2xlYXJhbmNlLicsXG4gICAgICAgICAgICByZXNvbHZlOiAoKSA9PiB7XG4gICAgICAgICAgICAgIGNvbnN0IGhhbGYgPSBNYXRoLm1pbih0aGlzLnN0YXRzLmdvbGQsIE1hdGguZmxvb3IodG9sbCAvIDIpKTtcbiAgICAgICAgICAgICAgdGhpcy5zdGF0cy5nb2xkIC09IGhhbGY7XG4gICAgICAgICAgICAgIHRoaXMuc3RhdHMuZGF5ICs9IDE7XG4gICAgICAgICAgICAgIHJldHVybiBgTmVnb3RpYXRlZCBjdXN0b21zIGRvd24gdG8gJHtoYWxmfWcgYWZ0ZXIgYSAxLWRheSBnYXRlIGRlbGF5LmA7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuICAgICAgdGhpcy5hY3RpdmVFdmVudCA9IHRvbGxFdmVudDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2V2ZW50Jyk7XG4gICAgICB0aGlzLmVtaXQoJ2V2ZW50LW9wZW5lZCcsIHRvbGxFdmVudCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBib29tR29vZCA9IHRoaXMuc3RhdHMubWFya2V0Qm9vbXNbY2l0eS5pZF07XG4gICAgY29uc3QgYm9vbVRleHQgPSBib29tR29vZFxuICAgICAgPyBgIE1hcmtldCBCb29tOiAke0NPTU1PRElUSUVTW2Jvb21Hb29kXS5uYW1lfSBzZWxscyBmb3IgMlx1MDBENyFgXG4gICAgICA6ICcnO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgQXJyaXZlZCBpbiAke2NpdHkubmFtZX0hJHtib29tVGV4dH1gKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tDdWx0dXJhbERpZmZ1c2lvbihjaXR5SWQ6IENpdHlJZCk6IEFjdGl2ZUV2ZW50IHwgbnVsbCB7XG4gICAgY29uc3QgY2l0eSA9IENJVElFU1tjaXR5SWRdO1xuICAgIGlmICghY2l0eS5jdWx0dXJhbEh1YiB8fCB0aGlzLnN0YXRzLmN1bHR1cmFsQ2xhaW1lZFtjaXR5SWRdKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBwYXBlcnMgPSB0aGlzLnN0YXRzLmNhcmdvLnBhcGVyO1xuICAgIGNvbnN0IGNvbXBhc3NlcyA9IHRoaXMuc3RhdHMuY2FyZ28uY29tcGFzcztcbiAgICBpZiAocGFwZXJzIDw9IDAgJiYgY29tcGFzc2VzIDw9IDApIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgaHViID0gY2l0eS5jdWx0dXJhbEh1YjtcbiAgICBjb25zdCBwdHMgPSBwYXBlcnMgKiBodWIuYm9udXNQZXJQYXBlciArIGNvbXBhc3NlcyAqIGh1Yi5ib251c1BlckNvbXBhc3M7XG4gICAgY29uc3QgYm9udXNHb2xkID0gKHBhcGVycyArIGNvbXBhc3NlcykgKiBodWIuZ29sZFBlckl0ZW07XG5cbiAgICByZXR1cm4ge1xuICAgICAgaWQ6IGBjdWx0dXJhbF8ke2NpdHlJZH1gLFxuICAgICAga2lja2VyOiAnQ3VsdHVyYWwgRGlmZnVzaW9uIE1pbGVzdG9uZSEnLFxuICAgICAgdGl0bGU6IGh1Yi5mbGF2b3JUaXRsZSxcbiAgICAgIGJvZHk6IGAke2h1Yi5mbGF2b3JCb2R5fSAoQ2FycnlpbmcgJHtwYXBlcnN9IEhhbiBQYXBlciAmICR7Y29tcGFzc2VzfSBMb2Rlc3RvbmUgQ29tcGFzc2VzLilgLFxuICAgICAgcG9ydHJhaXQ6ICdhc3NldHMvc3ByaXRlcy9jYXJhdmFuX21hc3Rlci5wbmcnLFxuICAgICAgY2hvaWNlczogW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdjbGFpbV9jdWx0dXJlJyxcbiAgICAgICAgICBsYWJlbDogYFNoYXJlIEtub3dsZWRnZSAoKyR7cHRzfSBDdWx0dXJlLCArJHtib251c0dvbGR9ZylgLFxuICAgICAgICAgIGRldGFpbDogJ1lvdSBrZWVwIHlvdXIgY2FyZ28gdG8gc2VsbCBhdCB0aGUgYmF6YWFyIGFzIHdlbGwhJyxcbiAgICAgICAgICByZXNvbHZlOiAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnN0YXRzLmN1bHR1cmFsQ2xhaW1lZFtjaXR5SWRdID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuc3RhdHMuY3VsdHVyYWxTY29yZSArPSBwdHM7XG4gICAgICAgICAgICB0aGlzLnN0YXRzLmdvbGQgKz0gYm9udXNHb2xkO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndmljdG9yeScpO1xuICAgICAgICAgICAgcmV0dXJuIGBDdWx0dXJhbCBEaWZmdXNpb24hICske3B0c30gQ3VsdHVyZSAmICske2JvbnVzR29sZH1nIHBhdHJvbmFnZSBhdCAke2NpdHkubmFtZX0hYDtcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyVmljdG9yeSgpOiB2b2lkIHtcbiAgICAvLyBBdXRvLXNlbGwgcmVtYWluaW5nIGNhcmdvIGF0IEFudGlvY2ggcGVhayBwcmljZXNcbiAgICBsZXQgY2FyZ29QYXlvdXQgPSAwO1xuICAgIGZvciAoY29uc3QgaWQgb2YgQ09NTU9ESVRZX09SREVSKSB7XG4gICAgICBjb25zdCBxdHkgPSB0aGlzLnN0YXRzLmNhcmdvW2lkXTtcbiAgICAgIGlmIChxdHkgPiAwKSB7XG4gICAgICAgIGNhcmdvUGF5b3V0ICs9IHF0eSAqIHRoaXMuZ2V0UHJpY2UoJ2FudGlvY2gnLCBpZCwgJ3NlbGwnKTtcbiAgICAgICAgdGhpcy5zdGF0cy5jYXJnb1tpZF0gPSAwO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnN0YXRzLmdvbGQgKz0gY2FyZ29QYXlvdXQ7XG4gICAgdGhpcy5zdGF0cy5maW5hbFdlYWx0aCA9IHRoaXMuc3RhdHMuZ29sZCArIHRoaXMuc3RhdHMuY3VsdHVyYWxTY29yZSAqIDU7XG4gICAgdGhpcy5zdGF0cy5vdXRjb21lID0gJ3ZpY3RvcnknO1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd2aWN0b3J5Jyk7XG4gICAgdGhpcy5lbWl0KCdnYW1lb3ZlcicsICd2aWN0b3J5Jyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2VkJyk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJEZWZlYXQocmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRzLm91dGNvbWUgPSAnZGVmZWF0JztcbiAgICB0aGlzLnN0YXRzLmRlZmVhdFJlYXNvbiA9IHJlYXNvbjtcbiAgICB0aGlzLnN0YXRzLmZpbmFsV2VhbHRoID0gdGhpcy5zdGF0cy5nb2xkICsgdGhpcy5zdGF0cy5jdWx0dXJhbFNjb3JlICogNTtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZGVmZWF0Jyk7XG4gICAgdGhpcy5lbWl0KCdnYW1lb3ZlcicsICdkZWZlYXQnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRPdXRnb2luZ1JvdXRlcygpOiBSb3V0ZURlZltdIHtcbiAgICByZXR1cm4gZ2V0T3V0Z29pbmdSb3V0ZXModGhpcy5zdGF0cy5jdXJyZW50Q2l0eSk7XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjb2luJ1xuICB8ICdjYW1lbF9iZWxsJ1xuICB8ICd3YXRlcidcbiAgfCAnZXZlbnQnXG4gIHwgJ2NsaWNrJ1xuICB8ICd2aWN0b3J5J1xuICB8ICdkZWZlYXQnO1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzYsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3NpbGtfc2FuZF9jYXJhdmFuc19tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHVubG9ja0FuZFN0YXJ0QmdtKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF3YWl0IHRoaXMubWdyLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vZGVzZXJ0X3RoZW1lLm1wMycsXG4gICAgICAgIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW4ud2F2JyxcbiAgICAgICAgY2FtZWxfYmVsbDogJ2Fzc2V0cy9hdWRpby9zZnhfY2FtZWxfYmVsbC53YXYnLFxuICAgICAgICB3YXRlcjogJ2Fzc2V0cy9hdWRpby9zZnhfd2F0ZXIud2F2JyxcbiAgICAgICAgZXZlbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2V2ZW50LndhdicsXG4gICAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICAgICAgICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG4gICAgICAgIGRlZmVhdDogJ2Fzc2V0cy9hdWRpby9zZnhfZGVmZWF0LndhdicsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkoa2V5OiBTZnhLZXksIHJhdGUgPSAxKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IucGxheVNmeChrZXksIHsgcmF0ZSwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENJVElFUywgQ09NTU9ESVRJRVMsIENPTU1PRElUWV9PUkRFUiB9IGZyb20gJy4uL2RhdGEvd29ybGQnO1xuaW1wb3J0IHsgQWN0aXZlRXZlbnQsIENpdHlJZCwgUm91dGVEZWYgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBTaWxrUm9hZFNpbXVsYXRpb24gfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi4vc3lzdGVtcy9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBPdmVybGF5VUkge1xuICBwcml2YXRlIHNpbTogU2lsa1JvYWRTaW11bGF0aW9uO1xuICBwcml2YXRlIGF1ZGlvOiBHYW1lQXVkaW87XG5cbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcbiAgcHJpdmF0ZSB0cmF2ZWxCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHJhdmVsLWJhbm5lcicpITtcbiAgcHJpdmF0ZSB0b2FzdEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1iYW5uZXInKSE7XG4gIHByaXZhdGUgbW9kYWxCYWNrZHJvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1iYWNrZHJvcCcpITtcbiAgcHJpdmF0ZSBtb2RhbEJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1ib3gnKSE7XG5cbiAgcHJpdmF0ZSBzdGF0R29sZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWdvbGQnKSE7XG4gIHByaXZhdGUgc3RhdFdhdGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtd2F0ZXInKSE7XG4gIHByaXZhdGUgc3RhdFdhdGVyV3JhcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXdhdGVyLXdyYXAnKSE7XG4gIHByaXZhdGUgc3RhdExvYWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1sb2FkJykhO1xuICBwcml2YXRlIHN0YXRMb2FkV3JhcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWxvYWQtd3JhcCcpITtcbiAgcHJpdmF0ZSBzdGF0RGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtZGF5JykhO1xuICBwcml2YXRlIHN0YXRDdWx0dXJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtY3VsdHVyZScpITtcbiAgcHJpdmF0ZSBzdGF0Q2l0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWNpdHknKSE7XG4gIHByaXZhdGUgZG9ja0NpdHlOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RvY2stY2l0eS1uYW1lJykhO1xuICBwcml2YXRlIGRvY2tDaXR5RGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb2NrLWNpdHktZGVzYycpITtcbiAgcHJpdmF0ZSBkb2NrUm91dGVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RvY2stcm91dGVzJykhO1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSE7XG4gIHByaXZhdGUgYnRuT3BlbkJhemFhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tb3Blbi1iYXphYXInKSE7XG4gIHByaXZhdGUgYnRuU3RhcnRHYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykhO1xuXG4gIHByaXZhdGUgdG9hc3RUaW1lb3V0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBjdXJyZW50TW9kYWw6ICdub25lJyB8ICdiYXphYXInIHwgJ3JvdXRlJyB8ICdldmVudCcgfCAnZ2FtZW92ZXInID0gJ25vbmUnO1xuICBwcml2YXRlIHByZXZpZXdSb3V0ZTogUm91dGVEZWYgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBoaXJlR3VpZGVDaGVja2VkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBTaWxrUm9hZFNpbXVsYXRpb24sIGF1ZGlvOiBHYW1lQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG5cbiAgICB0aGlzLmJ0blN0YXJ0R2FtZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjYW1lbF9iZWxsJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0V4cGVkaXRpb24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk9wZW5CYXphYXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5CYXphYXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMubW9kYWxCYWNrZHJvcCAmJiAodGhpcy5jdXJyZW50TW9kYWwgPT09ICdiYXphYXInIHx8IHRoaXMuY3VycmVudE1vZGFsID09PSAncm91dGUnKSkge1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZS1jaGFuZ2VkJywgKCkgPT4gdGhpcy5yZW5kZXIoKSk7XG4gICAgdGhpcy5zaW0ub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgICB0aGlzLnNpbS5vbignZXZlbnQtb3BlbmVkJywgKGV2OiBBY3RpdmVFdmVudCkgPT4gdGhpcy5vcGVuRXZlbnRNb2RhbChldikpO1xuICAgIHRoaXMuc2ltLm9uKCdldmVudC1jbG9zZWQnLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5jdXJyZW50TW9kYWwgPT09ICdldmVudCcpIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIH0pO1xuICAgIHRoaXMuc2ltLm9uKCdnYW1lb3ZlcicsICgpID0+IHRoaXMub3BlbkdhbWVPdmVyTW9kYWwoKSk7XG4gICAgdGhpcy5zaW0ub24oJ3NmeCcsIChrZXk6IGFueSkgPT4gdGhpcy5hdWRpby5wbGF5KGtleSkpO1xuXG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHVibGljIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RCYW5uZXIudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lb3V0ICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy50b2FzdFRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9LCAzNDAwKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc2ltLnN0YXRzO1xuICAgIGNvbnN0IG9uVGl0bGUgPSB0aGlzLnNpbS5zY3JlZW4gPT09ICd0aXRsZSc7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhb25UaXRsZSk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgb25UaXRsZSk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgb25UaXRsZSB8fCBzLnRyYXZlbGluZyB8fCB0aGlzLnNpbS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpO1xuXG4gICAgaWYgKHMudHJhdmVsaW5nICYmIHMuYWN0aXZlUm91dGUpIHtcbiAgICAgIHRoaXMudHJhdmVsQmFubmVyLnRleHRDb250ZW50ID0gYENhcmF2YW4gdHJhdmVsaW5nOiAke0NJVElFU1tzLmFjdGl2ZVJvdXRlLmZyb21dLm5hbWV9IFx1MjE5MiAke0NJVElFU1tzLmFjdGl2ZVJvdXRlLnRvXS5uYW1lfSAoJHtzLmFjdGl2ZVJvdXRlLmJyYW5jaFRhZ30pYDtcbiAgICAgIHRoaXMudHJhdmVsQmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50cmF2ZWxCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH1cblxuICAgIGNvbnN0IGxvYWQgPSB0aGlzLnNpbS5nZXRMb2FkKCk7XG4gICAgY29uc3QgY29tZnkgPSB0aGlzLnNpbS5nZXRDb21mb3J0YWJsZUNhcGFjaXR5KCk7XG4gICAgY29uc3Qgb3ZlcmxvYWRlZCA9IHRoaXMuc2ltLmlzT3ZlcmxvYWRlZCgpO1xuICAgIGNvbnN0IGNpdHkgPSBDSVRJRVNbcy5jdXJyZW50Q2l0eV07XG5cbiAgICB0aGlzLnN0YXRHb2xkLnRleHRDb250ZW50ID0gYCR7cy5nb2xkfWdgO1xuICAgIHRoaXMuc3RhdFdhdGVyLnRleHRDb250ZW50ID0gYCR7cy53YXRlcn0gLyAke3MubWF4V2F0ZXJ9YDtcbiAgICB0aGlzLnN0YXRXYXRlcldyYXAuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgcy53YXRlciA8PSA1KTtcbiAgICB0aGlzLnN0YXRXYXRlcldyYXAuY2xhc3NMaXN0LnRvZ2dsZSgnd2FybicsIHMud2F0ZXIgPiA1ICYmIHMud2F0ZXIgPD0gOSk7XG5cbiAgICB0aGlzLnN0YXRMb2FkLnRleHRDb250ZW50ID0gYCR7bG9hZH0vJHtjb21meX0gKCR7cy5jYW1lbHN9IENhbWVscykke292ZXJsb2FkZWQgPyAnIE9WRVJMT0FEJyA6ICcnfWA7XG4gICAgdGhpcy5zdGF0TG9hZFdyYXAuY2xhc3NMaXN0LnRvZ2dsZSgnd2FybicsIG92ZXJsb2FkZWQpO1xuXG4gICAgdGhpcy5zdGF0RGF5LnRleHRDb250ZW50ID0gYERheSAke3MuZGF5fWA7XG4gICAgdGhpcy5zdGF0Q3VsdHVyZS50ZXh0Q29udGVudCA9IGAke3MuY3VsdHVyYWxTY29yZX0gcHRzYDtcbiAgICB0aGlzLnN0YXRDaXR5LnRleHRDb250ZW50ID0gY2l0eS5uYW1lO1xuXG4gICAgdGhpcy5kb2NrQ2l0eU5hbWUudGV4dENvbnRlbnQgPSBgJHtjaXR5Lm5hbWV9IFx1MjAxNCAke2NpdHkucmVnaW9ufWA7XG4gICAgY29uc3QgYm9vbUdvb2QgPSBzLm1hcmtldEJvb21zW3MuY3VycmVudENpdHldO1xuICAgIHRoaXMuZG9ja0NpdHlEZXNjLnRleHRDb250ZW50ID0gYm9vbUdvb2RcbiAgICAgID8gYE1hcmtldCBCb29tOiAke0NPTU1PRElUSUVTW2Jvb21Hb29kXS5uYW1lfSBwYXlzIDJcdTAwRDcgaGVyZSFgXG4gICAgICA6IGNpdHkuc3VidGl0bGU7XG5cbiAgICAvLyBSZW5kZXIgb3V0Z29pbmcgcm91dGUgYnV0dG9ucyBpbiBib3R0b20gZG9ja1xuICAgIHRoaXMuZG9ja1JvdXRlcy5pbm5lckhUTUwgPSAnJztcbiAgICBjb25zdCByb3V0ZXMgPSB0aGlzLnNpbS5nZXRPdXRnb2luZ1JvdXRlcygpO1xuICAgIGZvciAoY29uc3QgciBvZiByb3V0ZXMpIHtcbiAgICAgIGNvbnN0IGVzdCA9IHRoaXMuc2ltLmVzdGltYXRlUm91dGUociwgZmFsc2UpO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3JvdXRlLWNoaXAnO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4gY2xhc3M9XCJyLXRpdGxlXCI+RGlzcGF0Y2ggXHUyMTkyICR7Q0lUSUVTW3IudG9dLm5hbWV9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInItbWV0YVwiPiR7ci5icmFuY2hUYWd9IFx1MjAyMiAke2VzdC5kYXlzfWQgXHUyMDIyICR7ZXN0LnRvdGFsV2F0ZXJ9IFdhdGVyPC9zcGFuPlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLm9wZW5Sb3V0ZU1vZGFsKHIpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmRvY2tSb3V0ZXMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG5cbiAgICAvLyBLZWVwIG9wZW4gbW9kYWxzIGxpdmUtdXBkYXRlZCB3aGVuIHN0YXRzIGNoYW5nZVxuICAgIGlmICh0aGlzLmN1cnJlbnRNb2RhbCA9PT0gJ2JhemFhcicpIHtcbiAgICAgIHRoaXMucmVuZGVyQmF6YWFyQ29udGVudHMoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuY3VycmVudE1vZGFsID09PSAncm91dGUnICYmIHRoaXMucHJldmlld1JvdXRlKSB7XG4gICAgICB0aGlzLnJlbmRlclJvdXRlQ29udGVudHModGhpcy5wcmV2aWV3Um91dGUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBvcGVuQmF6YWFyKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5zdGF0cy50cmF2ZWxpbmcgfHwgdGhpcy5zaW0uYWN0aXZlRXZlbnQpIHJldHVybjtcbiAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLmN1cnJlbnRNb2RhbCA9ICdiYXphYXInO1xuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnJlbmRlckJhemFhckNvbnRlbnRzKCk7XG4gIH1cblxuICBwdWJsaWMgb3BlblJvdXRlQnlDaXR5KGRlc3RDaXR5SWQ6IENpdHlJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5zdGF0cy50cmF2ZWxpbmcgfHwgdGhpcy5zaW0uYWN0aXZlRXZlbnQpIHJldHVybjtcbiAgICBjb25zdCByb3V0ZXMgPSB0aGlzLnNpbS5nZXRPdXRnb2luZ1JvdXRlcygpO1xuICAgIGNvbnN0IG1hdGNoID0gcm91dGVzLmZpbmQoKHIpID0+IHIudG8gPT09IGRlc3RDaXR5SWQpO1xuICAgIGlmIChtYXRjaCkge1xuICAgICAgdGhpcy5vcGVuUm91dGVNb2RhbChtYXRjaCk7XG4gICAgfSBlbHNlIGlmIChkZXN0Q2l0eUlkID09PSB0aGlzLnNpbS5zdGF0cy5jdXJyZW50Q2l0eSkge1xuICAgICAgdGhpcy5vcGVuQmF6YWFyKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KGBSZWFjaCAke0NJVElFU1tkZXN0Q2l0eUlkXS5uYW1lfSB2aWEgdGhlIGNvbm5lY3RlZCBvYXNpcyB0cmFpbCBmaXJzdC5gKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgb3BlblJvdXRlTW9kYWwocm91dGU6IFJvdXRlRGVmKTogdm9pZCB7XG4gICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5jdXJyZW50TW9kYWwgPSAncm91dGUnO1xuICAgIHRoaXMucHJldmlld1JvdXRlID0gcm91dGU7XG4gICAgdGhpcy5oaXJlR3VpZGVDaGVja2VkID0gZmFsc2U7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMucmVuZGVyUm91dGVDb250ZW50cyhyb3V0ZSk7XG4gIH1cblxuICBwdWJsaWMgY2xvc2VNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmN1cnJlbnRNb2RhbCA9ICdub25lJztcbiAgICB0aGlzLnByZXZpZXdSb3V0ZSA9IG51bGw7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJCYXphYXJDb250ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdHM7XG4gICAgY29uc3QgY2l0eSA9IENJVElFU1tzLmN1cnJlbnRDaXR5XTtcbiAgICBjb25zdCBib29tR29vZCA9IHMubWFya2V0Qm9vbXNbcy5jdXJyZW50Q2l0eV07XG4gICAgY29uc3QgbG9hZCA9IHRoaXMuc2ltLmdldExvYWQoKTtcbiAgICBjb25zdCBjb21meSA9IHRoaXMuc2ltLmdldENvbWZvcnRhYmxlQ2FwYWNpdHkoKTtcbiAgICBjb25zdCBtYXhDYXAgPSB0aGlzLnNpbS5nZXRNYXhDYXBhY2l0eSgpO1xuICAgIGNvbnN0IHdhdGVyTmVlZGVkID0gcy5tYXhXYXRlciAtIHMud2F0ZXI7XG4gICAgY29uc3QgZmlsbENvc3QgPSB3YXRlck5lZWRlZCAqIGNpdHkud2F0ZXJDb3N0UGVyVW5pdDtcblxuICAgIHRoaXMubW9kYWxCb3guaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxoMj4ke2NpdHkubmFtZX0gQmF6YWFyICZhbXA7IENhcmF2YW4gTGVkZ2VyPC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VidGl0bGVcIj4ke2NpdHkucmVnaW9ufSBcdTIwMjIgR29sZDogJHtzLmdvbGR9ZyBcdTIwMjIgTG9hZDogJHtsb2FkfS8ke2NvbWZ5fSAoTWF4ICR7bWF4Q2FwfSk8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCIgaWQ9XCJtb2RhbC1jbG9zZS1idG5cIj5Eb25lPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1ib2R5XCI+XG4gICAgICAgICR7XG4gICAgICAgICAgYm9vbUdvb2RcbiAgICAgICAgICAgID8gYDxkaXYgY2xhc3M9XCJib29tLWJhbm5lclwiPlx1MjYwNSBNQVJLRVQgQk9PTTogJHtDT01NT0RJVElFU1tib29tR29vZF0ubmFtZX0gc2VsbHMgZm9yIERPVUJMRSAoMlx1MDBENykgcHJvZml0IGluICR7Y2l0eS5uYW1lfSE8L2Rpdj5gXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgICAgPGRpdiBjbGFzcz1cImJhemFhci10b3Atc3RyaXBcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VwcGx5LWdyb3VwXCI+XG4gICAgICAgICAgICA8c3Ryb25nPk9hc2lzIFdlbGwgKCR7Y2l0eS53YXRlckNvc3RQZXJVbml0fWcgLyBXYXRlcik6PC9zdHJvbmc+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLXNlY29uZGFyeVwiIGlkPVwiYnRuLXdhdGVyLTRcIiAke3dhdGVyTmVlZGVkIDw9IDAgfHwgcy5nb2xkIDwgY2l0eS53YXRlckNvc3RQZXJVbml0ID8gJ2Rpc2FibGVkJyA6ICcnfT4rNCBXYXRlcjwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4td2F0ZXItZmlsbFwiICR7d2F0ZXJOZWVkZWQgPD0gMCB8fCBzLmdvbGQgPCBjaXR5LndhdGVyQ29zdFBlclVuaXQgPyAnZGlzYWJsZWQnIDogJyd9PkZpbGwgU2tpbnMgKCR7ZmlsbENvc3R9Zyk8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VwcGx5LWdyb3VwXCI+XG4gICAgICAgICAgICA8c3Ryb25nPkNhcmF2YW5zZXJhaSBTdGFibGU6PC9zdHJvbmc+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLWdvbGRcIiBpZD1cImJ0bi1oaXJlLWNhbWVsXCIgJHtzLmNhbWVscyA+PSA3IHx8IHMuZ29sZCA8IGNpdHkuY2FtZWxDb3N0ID8gJ2Rpc2FibGVkJyA6ICcnfT5IaXJlIENhbWVsICgke2NpdHkuY2FtZWxDb3N0fWcpPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICAke1xuICAgICAgICAgIHRoaXMuc2ltLmlzT3ZlcmxvYWRlZCgpXG4gICAgICAgICAgICA/IGA8ZGl2IGNsYXNzPVwid2FybmluZy1ib3hcIj5cdTI2QTAgQ2FtZWxzIE92ZXJsb2FkZWQgKCR7bG9hZH0vJHtjb21meX0pISBEZXNlcnQgbGVncyB3aWxsIGRyYWluICsyIGV4dHJhIFdhdGVyIHBlciBkYXkgYW5kIHJpc2sgQ2FtZWwgRmF0aWd1ZS48L2Rpdj5gXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgICAgPGRpdiBjbGFzcz1cImdvb2RzLWdyaWRcIiBpZD1cImJhemFhci1nb29kcy1ncmlkXCI+PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1mb290ZXJcIj5cbiAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTNweDtjb2xvcjojNWEzZTIxO2ZvbnQtd2VpZ2h0OjcwMDtcIj5UaXA6IENhcnJ5IEhhbiBQYXBlciAmYW1wOyBMb2Rlc3RvbmUgQ29tcGFzc2VzIHRvIEthc2hnYXIsIFNhbWFya2FuZCwgYW5kIEFudGlvY2ggZm9yIEN1bHR1cmFsIERpZmZ1c2lvbiBib251c2VzITwvc3Bhbj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgaWQ9XCJtb2RhbC1kb25lLWJ0blwiPlJldHVybiB0byBNYXA8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBncmlkID0gdGhpcy5tb2RhbEJveC5xdWVyeVNlbGVjdG9yKCcjYmF6YWFyLWdvb2RzLWdyaWQnKSE7XG4gICAgZm9yIChjb25zdCBpZCBvZiBDT01NT0RJVFlfT1JERVIpIHtcbiAgICAgIGNvbnN0IGRlZiA9IENPTU1PRElUSUVTW2lkXTtcbiAgICAgIGNvbnN0IGJ1eVAgPSB0aGlzLnNpbS5nZXRQcmljZShzLmN1cnJlbnRDaXR5LCBpZCwgJ2J1eScpO1xuICAgICAgY29uc3Qgc2VsbFAgPSB0aGlzLnNpbS5nZXRQcmljZShzLmN1cnJlbnRDaXR5LCBpZCwgJ3NlbGwnKTtcbiAgICAgIGNvbnN0IHF0eSA9IHMuY2FyZ29baWRdO1xuICAgICAgY29uc3QgbXVsdCA9IGNpdHkucHJpY2VNdWx0aXBsaWVyc1tpZF07XG4gICAgICBjb25zdCBpc0Jvb20gPSBib29tR29vZCA9PT0gaWQ7XG5cbiAgICAgIGxldCBiYWRnZUh0bWwgPSAnJztcbiAgICAgIGlmIChpc0Jvb20pIGJhZGdlSHRtbCArPSBgPHNwYW4gY2xhc3M9XCJ0YWcgYm9vbVwiPjJcdTAwRDcgQm9vbTwvc3Bhbj5gO1xuICAgICAgZWxzZSBpZiAobXVsdCA8PSAwLjg4KSBiYWRnZUh0bWwgKz0gYDxzcGFuIGNsYXNzPVwidGFnIGNoZWFwXCI+Q2hlYXA8L3NwYW4+YDtcbiAgICAgIGVsc2UgaWYgKG11bHQgPj0gMS4zNSkgYmFkZ2VIdG1sICs9IGA8c3BhbiBjbGFzcz1cInRhZyBoaWdoXCI+SGlnaCBWYWx1ZTwvc3Bhbj5gO1xuICAgICAgaWYgKGRlZi5jdWx0dXJhbEl0ZW0pIGJhZGdlSHRtbCArPSBgPHNwYW4gY2xhc3M9XCJ0YWcgY3VsdHVyZVwiPkN1bHR1cmU8L3NwYW4+YDtcblxuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgZ29vZC1jYXJkJHtpc0Jvb20gPyAnIGJvb20nIDogJyd9YDtcbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8aW1nIGNsYXNzPVwiZ29vZC1tZWRhbGxpb25cIiBzcmM9XCIke2RlZi5pY29ufVwiIGFsdD1cIiR7ZGVmLm5hbWV9XCIgLz5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdvb2QtaW5mb1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJnb29kLXRpdGxlLXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJnb29kLW5hbWVcIj4ke2RlZi5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgICR7YmFkZ2VIdG1sfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJnb29kLW1ldGFcIj5CdXk6IDxzdHJvbmc+JHtidXlQfWc8L3N0cm9uZz4gXHUyMDIyIFNlbGw6IDxzdHJvbmc+JHtzZWxsUH1nPC9zdHJvbmc+IFx1MjAyMiBXdDogJHtkZWYud2VpZ2h0fTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJnb29kLW1ldGFcIiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O1wiPiR7ZGVmLnNob3J0RGVzY308L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJnb29kLWFjdGlvbnNcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ29vZC1xdHktcm93XCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwicXR5LWJ0blwiIGRhdGEtc2VsbD1cIiR7aWR9XCIgJHtxdHkgPD0gMCA/ICdkaXNhYmxlZCcgOiAnJ30+LTwvYnV0dG9uPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJxdHktY291bnRcIj4ke3F0eX08L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwicXR5LWJ0blwiIGRhdGEtYnV5PVwiJHtpZH1cIiAke3MuZ29sZCA8IGJ1eVAgfHwgbG9hZCArIGRlZi53ZWlnaHQgPiBtYXhDYXAgPyAnZGlzYWJsZWQnIDogJyd9Pis8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAke3F0eSA+IDEgPyBgPGJ1dHRvbiBjbGFzcz1cInF0eS1idG5cIiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O3BhZGRpbmc6MCA4cHg7bWluLWhlaWdodDoyOHB4O1wiIGRhdGEtc2VsbGFsbD1cIiR7aWR9XCI+U2VsbCBBbGw8L2J1dHRvbj5gIDogJyd9XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIGdyaWQuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuXG4gICAgdGhpcy5tb2RhbEJveC5xdWVyeVNlbGVjdG9yKCcjbW9kYWwtY2xvc2UtYnRuJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZU1vZGFsKCkpO1xuICAgIHRoaXMubW9kYWxCb3gucXVlcnlTZWxlY3RvcignI21vZGFsLWRvbmUtYnRuJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZU1vZGFsKCkpO1xuICAgIHRoaXMubW9kYWxCb3gucXVlcnlTZWxlY3RvcignI2J0bi13YXRlci00Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0ucmVmaWxsV2F0ZXIoNCkpO1xuICAgIHRoaXMubW9kYWxCb3gucXVlcnlTZWxlY3RvcignI2J0bi13YXRlci1maWxsJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0ucmVmaWxsV2F0ZXIoKSk7XG4gICAgdGhpcy5tb2RhbEJveC5xdWVyeVNlbGVjdG9yKCcjYnRuLWhpcmUtY2FtZWwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5oaXJlQ2FtZWwoKSk7XG5cbiAgICB0aGlzLm1vZGFsQm94LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLWJ1eV0nKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5idXlHb29kKGVsLmdldEF0dHJpYnV0ZSgnZGF0YS1idXknKSBhcyBhbnkpKTtcbiAgICB9KTtcbiAgICB0aGlzLm1vZGFsQm94LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLXNlbGxdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2VsbEdvb2QoZWwuZ2V0QXR0cmlidXRlKCdkYXRhLXNlbGwnKSBhcyBhbnkpKTtcbiAgICB9KTtcbiAgICB0aGlzLm1vZGFsQm94LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLXNlbGxhbGxdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2VsbEFsbE9mR29vZChlbC5nZXRBdHRyaWJ1dGUoJ2RhdGEtc2VsbGFsbCcpIGFzIGFueSkpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSb3V0ZUNvbnRlbnRzKHJvdXRlOiBSb3V0ZURlZik6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0cztcbiAgICBjb25zdCBlc3QgPSB0aGlzLnNpbS5lc3RpbWF0ZVJvdXRlKHJvdXRlLCB0aGlzLmhpcmVHdWlkZUNoZWNrZWQpO1xuICAgIGNvbnN0IGRlc3QgPSBDSVRJRVNbcm91dGUudG9dO1xuICAgIGNvbnN0IGNhbkFmZm9yZEd1aWRlID0gcy5nb2xkID49IHJvdXRlLmd1aWRlQ29zdDtcbiAgICBjb25zdCB3YXRlclNob3J0ID0gcy53YXRlciA8PSBlc3QudG90YWxXYXRlcjtcblxuICAgIHRoaXMubW9kYWxCb3guaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxoMj5EaXNwYXRjaCBDYXJhdmFuOiAke0NJVElFU1tyb3V0ZS5mcm9tXS5uYW1lfSBcdTIxOTIgJHtkZXN0Lm5hbWV9PC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VidGl0bGVcIj4ke3JvdXRlLmJyYW5jaFRhZ30gXHUyMDIyICR7cm91dGUubGFiZWx9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLXNlY29uZGFyeVwiIGlkPVwicm91dGUtY2xvc2UtYnRuXCI+Q2FuY2VsPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1ib2R5XCI+XG4gICAgICAgIDxwIHN0eWxlPVwibWFyZ2luOjA7Zm9udC1zaXplOjE1cHg7Y29sb3I6IzRhMzExOTtcIj4ke3JvdXRlLnRlcnJhaW5Ob3RlfTwvcD5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJvdXRlLXByZXZpZXctZ3JpZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXRpbGVcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJrXCI+VHJhdmVsIFRpbWU8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2XCI+JHtlc3QuZGF5c30gRGF5czwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXRpbGVcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJrXCI+V2F0ZXIgTmVlZGVkPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidlwiIHN0eWxlPVwiY29sb3I6JHt3YXRlclNob3J0ID8gJyNhODMyMmQnIDogJyMxMzVkNjEnfTtcIj4ke2VzdC50b3RhbFdhdGVyfSAvICR7cy53YXRlcn08L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC10aWxlXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwia1wiPkJhbmRpdCBSaXNrPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidlwiPiR7TWF0aC5yb3VuZChlc3QuYmFuZGl0UmlzayAqIDEwMCl9JTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXRpbGVcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJrXCI+U3Rvcm0gUmlzazwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInZcIj4ke01hdGgucm91bmQoZXN0LnN0b3JtUmlzayAqIDEwMCl9JTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgJHtcbiAgICAgICAgICBlc3Qub3ZlcmxvYWRlZFxuICAgICAgICAgICAgPyBgPGRpdiBjbGFzcz1cIndhcm5pbmctYm94XCI+XHUyNkEwIE92ZXJsb2FkZWQgQ2FtZWxzIGFkZCArJHtlc3Qub3ZlcmxvYWRXYXRlcn0gV2F0ZXIgZHJhaW4gb24gdGhpcyBsZWcgYW5kIGluY3JlYXNlIENhbWVsIEZhdGlndWUgcmlzay48L2Rpdj5gXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgICAgJHtcbiAgICAgICAgICB3YXRlclNob3J0XG4gICAgICAgICAgICA/IGA8ZGl2IGNsYXNzPVwid2FybmluZy1ib3hcIj5cdTI2QTAgRGFuZ2VyOiBZb3VyIGN1cnJlbnQgd2F0ZXIgKCR7cy53YXRlcn0pIGlzIG5vdCBlbm91Z2ggdG8gc3Vydml2ZSB0aGlzIHN0cmV0Y2ghIFJlZmlsbCB3YXRlciBhdCB0aGUgQmF6YWFyIG9yIGhpcmUgYSBsb2NhbCBndWlkZS48L2Rpdj5gXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgICAgPGRpdiBjbGFzcz1cImd1aWRlLWJveFwiPlxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8c3Ryb25nIHN0eWxlPVwiZm9udC1zaXplOjE2cHg7Y29sb3I6IzBlNGY1MjtcIj5IaXJlIExvY2FsIE9hc2lzIEd1aWRlICgke3JvdXRlLmd1aWRlQ29zdH1nKTwvc3Ryb25nPlxuICAgICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxM3B4O2NvbG9yOiMyNzVhNWM7XCI+Q3V0cyBCYW5kaXQgJmFtcDsgU3Rvcm0gcmlzayBieSA1NSUsIHNhdmVzICR7cm91dGUuZGF5c30gV2F0ZXIsIGFuZCB1bmxvY2tzIGhpZGRlbiBkZXNlcnQgdHJhaWxzLjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCIke3RoaXMuaGlyZUd1aWRlQ2hlY2tlZCA/ICdidG4tcHJpbWFyeScgOiAnYnRuLXNlY29uZGFyeSd9XCIgaWQ9XCJidG4tdG9nZ2xlLWd1aWRlXCIgJHshY2FuQWZmb3JkR3VpZGUgJiYgIXRoaXMuaGlyZUd1aWRlQ2hlY2tlZCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAke3RoaXMuaGlyZUd1aWRlQ2hlY2tlZCA/ICdcdTI3MTMgR3VpZGUgSGlyZWQnIDogYEhpcmUgR3VpZGUgKCR7cm91dGUuZ3VpZGVDb3N0fWcpYH1cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1mb290ZXJcIj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1zZWNvbmRhcnlcIiBpZD1cInJvdXRlLWJhemFhci1idG5cIj5PcGVuIEJhemFhciBGaXJzdDwvYnV0dG9uPlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLXByaW1hcnlcIiBpZD1cInJvdXRlLWRlcGFydC1idG5cIj5EZXBhcnQgZm9yICR7ZGVzdC5uYW1lfTwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMubW9kYWxCb3gucXVlcnlTZWxlY3RvcignI3JvdXRlLWNsb3NlLWJ0bicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvc2VNb2RhbCgpKTtcbiAgICB0aGlzLm1vZGFsQm94LnF1ZXJ5U2VsZWN0b3IoJyNyb3V0ZS1iYXphYXItYnRuJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5vcGVuQmF6YWFyKCkpO1xuICAgIHRoaXMubW9kYWxCb3gucXVlcnlTZWxlY3RvcignI2J0bi10b2dnbGUtZ3VpZGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmhpcmVHdWlkZUNoZWNrZWQgPSAhdGhpcy5oaXJlR3VpZGVDaGVja2VkO1xuICAgICAgdGhpcy5yZW5kZXJSb3V0ZUNvbnRlbnRzKHJvdXRlKTtcbiAgICB9KTtcbiAgICB0aGlzLm1vZGFsQm94LnF1ZXJ5U2VsZWN0b3IoJyNyb3V0ZS1kZXBhcnQtYnRuJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3Qgb2sgPSB0aGlzLnNpbS5kaXNwYXRjaFRvKHJvdXRlLnRvLCB0aGlzLmhpcmVHdWlkZUNoZWNrZWQpO1xuICAgICAgaWYgKG9rKSB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgb3BlbkV2ZW50TW9kYWwoZXY6IEFjdGl2ZUV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50TW9kYWwgPSAnZXZlbnQnO1xuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgIHRoaXMubW9kYWxCb3guaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxoMj4ke2V2LnRpdGxlfTwvaDI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1YnRpdGxlXCI+JHtldi5raWNrZXJ9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYm9keVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXZlbnQtbGF5b3V0XCI+XG4gICAgICAgICAgPGltZyBjbGFzcz1cImV2ZW50LXBvcnRyYWl0XCIgc3JjPVwiJHtldi5wb3J0cmFpdCB8fCAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbl9tYXN0ZXIucG5nJ31cIiBhbHQ9XCJDYXJhdmFuIE1hc3RlclwiIC8+XG4gICAgICAgICAgPHAgY2xhc3M9XCJldmVudC1jb3B5XCI+JHtldi5ib2R5fTwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJldmVudC1jaG9pY2VzXCIgaWQ9XCJldmVudC1jaG9pY2VzLWxpc3RcIj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBsaXN0ID0gdGhpcy5tb2RhbEJveC5xdWVyeVNlbGVjdG9yKCcjZXZlbnQtY2hvaWNlcy1saXN0JykhO1xuICAgIGZvciAoY29uc3QgY2ggb2YgZXYuY2hvaWNlcykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2Nob2ljZS1idG4nO1xuICAgICAgYnRuLmRpc2FibGVkID0gISFjaC5kaXNhYmxlZDtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPHN0cm9uZz4ke2NoLmxhYmVsfTwvc3Ryb25nPlxuICAgICAgICAgIDxzcGFuPiR7Y2guZGV0YWlsfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuc2ltLnJlc29sdmVFdmVudENob2ljZShjaC5pZCk7XG4gICAgICB9KTtcbiAgICAgIGxpc3QuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9wZW5HYW1lT3Zlck1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0cztcbiAgICB0aGlzLmN1cnJlbnRNb2RhbCA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgY29uc3QgaXNXaW4gPSBzLm91dGNvbWUgPT09ICd2aWN0b3J5JztcbiAgICBjb25zdCByYW5rID1cbiAgICAgIHMuZmluYWxXZWFsdGggPj0gOTUwXG4gICAgICAgID8gJ0dyYW5kIFNpbGsgUm9hZCBFbWlzc2FyeSdcbiAgICAgICAgOiBzLmZpbmFsV2VhbHRoID49IDY1MFxuICAgICAgICAgID8gJ01hc3RlciBDYXJhdmFuIEd1aWxkbG9yZCdcbiAgICAgICAgICA6ICdTZWFzb25lZCBPYXNpcyBUcmFkZXInO1xuXG4gICAgdGhpcy5tb2RhbEJveC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyXCI+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGgyPiR7aXNXaW4gPyAnQ2FyYXZhbiBSZWFjaGVkIEFudGlvY2ghJyA6ICdFeHBlZGl0aW9uIExvc3QgaW4gdGhlIFNhbmRzJ308L2gyPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdWJ0aXRsZVwiPiR7aXNXaW4gPyBgR3VpbGQgUmFuazogJHtyYW5rfWAgOiAnVGhlIFRha2xhbWFrYW4gY2xhaW1zIGFub3RoZXIgY2FyYXZhbid9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYm9keVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXZlbnQtbGF5b3V0XCI+XG4gICAgICAgICAgPGltZyBjbGFzcz1cImV2ZW50LXBvcnRyYWl0XCIgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbl9tYXN0ZXIucG5nXCIgYWx0PVwiQ2FyYXZhbiBNYXN0ZXJcIiAvPlxuICAgICAgICAgIDxwIGNsYXNzPVwiZXZlbnQtY29weVwiPlxuICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgaXNXaW5cbiAgICAgICAgICAgICAgICA/IGBZb3VyIGNhbWVsIHRyYWluIHJvbGxlZCBpbnRvIHRoZSBNZWRpdGVycmFuZWFuIGJhemFhcnMgb2YgQW50aW9jaCBvbiBEYXkgJHtzLmRheX0hIFJlbWFpbmluZyBjYXJnbyB3YXMgc29sZCBhdCBwZWFrIHdlc3Rlcm4gcmF0ZXMsIGFuZCB5b3VyIGN1bHR1cmFsIGV4Y2hhbmdlIGVucmljaGVkIGNpdGllcyBhY3Jvc3MgRXVyYXNpYS5gXG4gICAgICAgICAgICAgICAgOiBzLmRlZmVhdFJlYXNvblxuICAgICAgICAgICAgfVxuICAgICAgICAgIDwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb3V0ZS1wcmV2aWV3LWdyaWRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC10aWxlXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwia1wiPkZpbmFsIEdvbGQ8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2XCI+JHtzLmdvbGR9ZzwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXRpbGVcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJrXCI+Q3VsdHVyZSBTY29yZTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInZcIj4ke3MuY3VsdHVyYWxTY29yZX0gcHRzPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtdGlsZVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImtcIj5Kb3VybmV5IERheXM8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2XCI+JHtzLmRheX0gRGF5czwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXRpbGVcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJrXCI+R3VpbGQgV2VhbHRoPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidlwiIHN0eWxlPVwiY29sb3I6IzEzNWQ2MTtcIj4ke3MuZmluYWxXZWFsdGh9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdGVyXCI+XG4gICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEzcHg7Y29sb3I6IzVhM2UyMTtmb250LXdlaWdodDo3MDA7XCI+Q2l0aWVzIFZpc2l0ZWQ6ICR7cy52aXNpdGVkQ2l0aWVzLm1hcCgoaWQpID0+IENJVElFU1tpZF0ubmFtZSkuam9pbignIFx1MjE5MiAnKX08L3NwYW4+XG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4tcHJpbWFyeVwiIGlkPVwiYnRuLXBsYXktYWdhaW5cIj4ke2lzV2luID8gJ0Rpc3BhdGNoIE5ldyBFeHBlZGl0aW9uJyA6ICdSZXRyeSBFeHBlZGl0aW9uJ308L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLm1vZGFsQm94LnF1ZXJ5U2VsZWN0b3IoJyNidG4tcGxheS1hZ2FpbicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2FtZWxfYmVsbCcpO1xuICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0V4cGVkaXRpb24oKTtcbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENJVElFUywgUk9VVEVTIH0gZnJvbSAnLi4vZGF0YS93b3JsZCc7XG5pbXBvcnQgeyBDaXR5SWQsIFJvdXRlRGVmIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgU2lsa1JvYWRTaW11bGF0aW9uIH0gZnJvbSAnLi4vc3lzdGVtcy9zaW11bGF0aW9uJztcblxuaW50ZXJmYWNlIENpdHlOb2RlVmlzdWFsIHtcbiAgaWQ6IENpdHlJZDtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBsYWJlbEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYm9vbVN0YXI6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFNpbGtSb2FkU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBvbkNpdHlDbGljayE6IChjaXR5SWQ6IENpdHlJZCkgPT4gdm9pZDtcblxuICBwcml2YXRlIG1hcEltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHRyYWlsR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYWN0aXZlVHJhaWxHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjaXR5Tm9kZXM6IE1hcDxDaXR5SWQsIENpdHlOb2RlVmlzdWFsPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBjYXJhdmFuU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHJpdmF0ZSBkdXN0RW1pdHRlcj86IFBoYXNlci5HYW1lT2JqZWN0cy5QYXJ0aWNsZXMuUGFydGljbGVFbWl0dGVyO1xuXG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNzIwIH07XG4gIHByaXZhdGUgcHVsc2VUaW1lID0gMDtcbiAgcHJpdmF0ZSBoYXNXYWxrQW5pbSA9IGZhbHNlO1xuICBwcml2YXRlIGhhc0lkbGVBbmltID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdENhcmF2YW5BbmltOiAnaWRsZScgfCAnd2FsaycgfCAnJyA9ICcnO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmREZXBlbmRlbmNpZXMoc2ltOiBTaWxrUm9hZFNpbXVsYXRpb24sIG9uQ2l0eUNsaWNrOiAoY2l0eUlkOiBDaXR5SWQpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uQ2l0eUNsaWNrID0gb25DaXR5Q2xpY2s7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NpbGtfcm9hZF9tYXAnLCAnYXNzZXRzL2JhY2tncm91bmRzL3NpbGtfcm9hZF9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdvYXNpc19jaXR5JywgJ2Fzc2V0cy9zcHJpdGVzL29hc2lzX2NpdHkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpbXBlcmlhbF9jaXR5JywgJ2Fzc2V0cy9zcHJpdGVzL2ltcGVyaWFsX2NpdHkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYXJhdmFuX2ZhbGxiYWNrJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcmF2YW5faWRsZS5wbmcnKTtcblxuICAgIC8vIExvYWQgYW5pbWF0ZWQgY2FyYXZhbiBmcmFtZSBwYWNrcyBpZiBwcmVzZW50XG4gICAgdGhpcy5sb2FkLnBhY2soJ2NhcmF2YW5fd2Fsa19wYWNrJywgJ2Fzc2V0cy9jYXJhdmFuX3dhbGsvcGFjay5qc29uJyk7XG4gICAgdGhpcy5sb2FkLnBhY2soJ2NhcmF2YW5faWRsZV9wYWNrJywgJ2Fzc2V0cy9jYXJhdmFuX2lkbGUvcGFjay5qc29uJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuY2l0eU5vZGVzLmNsZWFyKCk7XG4gICAgdGhpcy5sYXN0Q2FyYXZhbkFuaW0gPSAnJztcblxuICAgIC8vIENyZWF0ZSBhIHRpbnkgc29mdCBkdXN0IHRleHR1cmUgZm9yIGRlc2VydCB0cmF2ZWwgcGFydGljbGVzXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnc2FuZF9tb3RlJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgZy5maWxsU3R5bGUoMHhmMmQzOTksIDAuODUpO1xuICAgICAgZy5maWxsQ2lyY2xlKDYsIDYsIDUpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ3NhbmRfbW90ZScsIDEyLCAxMik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICB0aGlzLm1hcEltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3NpbGtfcm9hZF9tYXAnKS5zZXRPcmlnaW4oMCwgMCk7XG4gICAgdGhpcy50cmFpbEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmFjdGl2ZVRyYWlsR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuXG4gICAgLy8gQ3JlYXRlIGNpdHkgbm9kZXNcbiAgICAoT2JqZWN0LmtleXMoQ0lUSUVTKSBhcyBDaXR5SWRbXSkuZm9yRWFjaCgoY2l0eUlkKSA9PiB7XG4gICAgICBjb25zdCBkZWYgPSBDSVRJRVNbY2l0eUlkXTtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgZGVmLnNwcml0ZUtleSkuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICAgIHNwcml0ZS5zZXRTY2FsZSgwLjMyKTtcblxuICAgICAgY29uc3QgbGFiZWxCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDQyLCBkZWYubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMmMxODA4JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICAgIGNvbnN0IGJvb21TdGFyID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMjgsIC0yOCwgJ1x1MjYwNSAyXHUwMEQ3Jywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjNGEyNjAwJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZjdjOTQ4JyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtyaW5nLCBzcHJpdGUsIGxhYmVsQmcsIGxhYmVsLCBib29tU3Rhcl0pO1xuICAgICAgY29udGFpbmVyLnNldERlcHRoKDUpO1xuXG4gICAgICBzcHJpdGUuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMub25DaXR5Q2xpY2spIHRoaXMub25DaXR5Q2xpY2soY2l0eUlkKTtcbiAgICAgIH0pO1xuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogc3ByaXRlLCBzY2FsZTogMC4zNiwgZHVyYXRpb246IDEzMCwgZWFzZTogJ1NpbmUuZWFzZU91dCcgfSk7XG4gICAgICB9KTtcbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogc3ByaXRlLCBzY2FsZTogMC4zMiwgZHVyYXRpb246IDEzMCwgZWFzZTogJ1NpbmUuZWFzZU91dCcgfSk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5jaXR5Tm9kZXMuc2V0KGNpdHlJZCwgeyBpZDogY2l0eUlkLCBjb250YWluZXIsIHNwcml0ZSwgcmluZywgbGFiZWxCZywgbGFiZWwsIGJvb21TdGFyIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gRHVzdCBwYXJ0aWNsZSBlbWl0dGVyIGJlaGluZCBjYXJhdmFuXG4gICAgdGhpcy5kdXN0RW1pdHRlciA9IHRoaXMuYWRkLnBhcnRpY2xlcygwLCAwLCAnc2FuZF9tb3RlJywge1xuICAgICAgc3BlZWQ6IHsgbWluOiA2LCBtYXg6IDIyIH0sXG4gICAgICBzY2FsZTogeyBzdGFydDogMC43LCBlbmQ6IDAgfSxcbiAgICAgIGFscGhhOiB7IHN0YXJ0OiAwLjU1LCBlbmQ6IDAgfSxcbiAgICAgIGxpZmVzcGFuOiA3MDAsXG4gICAgICBmcmVxdWVuY3k6IDExMCxcbiAgICAgIGVtaXR0aW5nOiBmYWxzZSxcbiAgICB9KTtcbiAgICB0aGlzLmR1c3RFbWl0dGVyLnNldERlcHRoKDgpO1xuXG4gICAgLy8gQ2hlY2sgaWYgYW5pbWF0ZWQgY2FyYXZhbiBwYWNrcyBsb2FkZWRcbiAgICB0aGlzLmhhc1dhbGtBbmltID0gdGhpcy5hbmltcy5leGlzdHMoJ2NhcmF2YW5fd2FsaycpICYmIHRoaXMudGV4dHVyZXMuZXhpc3RzKCdjYXJhdmFuX3dhbGtfX2YwMDAnKTtcbiAgICB0aGlzLmhhc0lkbGVBbmltID0gdGhpcy5hbmltcy5leGlzdHMoJ2NhcmF2YW5faWRsZScpICYmIHRoaXMudGV4dHVyZXMuZXhpc3RzKCdjYXJhdmFuX2lkbGVfX2YwMDAnKTtcblxuICAgIGNvbnN0IGluaXRUZXggPSB0aGlzLmhhc0lkbGVBbmltXG4gICAgICA/ICdjYXJhdmFuX2lkbGVfX2YwMDAnXG4gICAgICA6IHRoaXMuaGFzV2Fsa0FuaW1cbiAgICAgICAgPyAnY2FyYXZhbl93YWxrX19mMDAwJ1xuICAgICAgICA6ICdjYXJhdmFuX2ZhbGxiYWNrJztcblxuICAgIHRoaXMuY2FyYXZhblNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZSgwLCAwLCBpbml0VGV4KS5zZXREZXB0aCgxMCk7XG4gICAgdGhpcy5hcHBseUNhcmF2YW5BbmltYXRpb24oJ2lkbGUnKTtcblxuICAgIC8vIFN5bmMgbGF5b3V0IGluaXRpYWxseSBhbmQgb24gcmVzaXplXG4gICAgdGhpcy5sYXlvdXRBbGwodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIGNvbnN0IG9uUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dEFsbChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcblxuICAgIGNvbnN0IG9uU3RhdGVDaGFuZ2VkID0gKCkgPT4ge1xuICAgICAgdGhpcy5yZWZyZXNoQ2l0eVZpc3VhbHMoKTtcbiAgICAgIHRoaXMuZHJhd1RyYWlscygpO1xuICAgIH07XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlLWNoYW5nZWQnLCBvblN0YXRlQ2hhbmdlZCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ3N0YXRlLWNoYW5nZWQnLCBvblN0YXRlQ2hhbmdlZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJlZnJlc2hDaXR5VmlzdWFscygpO1xuICAgIHRoaXMuZHJhd1RyYWlscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseUNhcmF2YW5BbmltYXRpb24obW9kZTogJ2lkbGUnIHwgJ3dhbGsnKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubGFzdENhcmF2YW5BbmltID09PSBtb2RlKSByZXR1cm47XG4gICAgdGhpcy5sYXN0Q2FyYXZhbkFuaW0gPSBtb2RlO1xuXG4gICAgaWYgKG1vZGUgPT09ICd3YWxrJyAmJiB0aGlzLmhhc1dhbGtBbmltKSB7XG4gICAgICBjb25zdCBtZXRhID0gdGhpcy5jYWNoZS5qc29uLmdldCgnY2FyYXZhbl93YWxrX19hbmltcycpO1xuICAgICAgY29uc3Qgb3JpZ2luID0gbWV0YT8ub3JpZ2luID8/IFswLjUsIDAuODhdO1xuICAgICAgdGhpcy5jYXJhdmFuU3ByaXRlLnNldE9yaWdpbihvcmlnaW5bMF0sIG9yaWdpblsxXSk7XG4gICAgICB0aGlzLmNhcmF2YW5TcHJpdGUuc2V0U2NhbGUoMSk7XG4gICAgICB0aGlzLmNhcmF2YW5TcHJpdGUucGxheSgnY2FyYXZhbl93YWxrJyk7XG4gICAgfSBlbHNlIGlmIChtb2RlID09PSAnaWRsZScgJiYgdGhpcy5oYXNJZGxlQW5pbSkge1xuICAgICAgY29uc3QgbWV0YSA9IHRoaXMuY2FjaGUuanNvbi5nZXQoJ2NhcmF2YW5faWRsZV9fYW5pbXMnKTtcbiAgICAgIGNvbnN0IG9yaWdpbiA9IG1ldGE/Lm9yaWdpbiA/PyBbMC41LCAwLjg4XTtcbiAgICAgIHRoaXMuY2FyYXZhblNwcml0ZS5zZXRPcmlnaW4ob3JpZ2luWzBdLCBvcmlnaW5bMV0pO1xuICAgICAgdGhpcy5jYXJhdmFuU3ByaXRlLnNldFNjYWxlKDEpO1xuICAgICAgdGhpcy5jYXJhdmFuU3ByaXRlLnBsYXkoJ2NhcmF2YW5faWRsZScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNhcmF2YW5TcHJpdGUuc2V0T3JpZ2luKDAuNSwgMC44OCk7XG4gICAgICB0aGlzLmNhcmF2YW5TcHJpdGUuc2V0U2NhbGUoMSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBub3JtVG9Xb3JsZChueDogbnVtYmVyLCBueTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5tYXBSZWN0LnggKyBueCAqIHRoaXMubWFwUmVjdC53LFxuICAgICAgeTogdGhpcy5tYXBSZWN0LnkgKyBueSAqIHRoaXMubWFwUmVjdC5oLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGxheW91dEFsbCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gQ292ZXItZml0IG1hcCB3aGlsZSBrZWVwaW5nIGNlbnRyYWwgU2lsayBSb2FkIGNvcnJpZG9yIGNsZWFubHkgdmlzaWJsZVxuICAgIGNvbnN0IG1hcEFzcGVjdCA9IDIwNDggLyAxMDI0O1xuICAgIGNvbnN0IHZpZXdBc3BlY3QgPSB2aWV3VyAvIE1hdGgubWF4KDEsIHZpZXdIKTtcblxuICAgIGxldCB3ID0gdmlld1c7XG4gICAgbGV0IGggPSB2aWV3SDtcbiAgICBpZiAodmlld0FzcGVjdCA+IG1hcEFzcGVjdCkge1xuICAgICAgdyA9IHZpZXdXO1xuICAgICAgaCA9IHZpZXdXIC8gbWFwQXNwZWN0O1xuICAgIH0gZWxzZSB7XG4gICAgICBoID0gdmlld0g7XG4gICAgICB3ID0gdmlld0ggKiBtYXBBc3BlY3Q7XG4gICAgfVxuXG4gICAgLy8gQ2xhbXAgc28gYWxsIGNpdHkgbm9kZXMgWzAuMTQuLjAuODddIHN0YXkgaW5zaWRlIHNhZmUgdmlld3BvcnQgbWFyZ2luc1xuICAgIGNvbnN0IG1pblZpc2libGVTcGFuID0gTWF0aC5taW4odmlld1cgLyAwLjg0LCAodmlld0ggLSAxMzApIC8gMC42Mik7XG4gICAgaWYgKHcgPCBtaW5WaXNpYmxlU3BhbiAmJiB2aWV3QXNwZWN0IDwgbWFwQXNwZWN0KSB7XG4gICAgICAvLyBLZWVwIGFzcGVjdCBmaXQgd2hlbiBuYXJyb3dcbiAgICAgIHcgPSB2aWV3VztcbiAgICAgIGggPSB2aWV3VyAvIG1hcEFzcGVjdDtcbiAgICAgIGlmIChoIDwgdmlld0gpIHtcbiAgICAgICAgaCA9IHZpZXdIO1xuICAgICAgICB3ID0gdmlld0ggKiBtYXBBc3BlY3Q7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgeCA9ICh2aWV3VyAtIHcpICogMC41O1xuICAgIGNvbnN0IHkgPSAodmlld0ggLSBoKSAqIDAuNTtcbiAgICB0aGlzLm1hcFJlY3QgPSB7IHgsIHksIHcsIGggfTtcblxuICAgIHRoaXMubWFwSW1hZ2Uuc2V0UG9zaXRpb24oeCwgeSkuc2V0RGlzcGxheVNpemUodywgaCk7XG5cbiAgICAvLyBSZXBvc2l0aW9uIGNpdHkgbm9kZXNcbiAgICBjb25zdCBjaXR5U2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbih2aWV3Vywgdmlld0gpIC8gMTg1MCwgMC4yNCwgMC4zNik7XG4gICAgdGhpcy5jaXR5Tm9kZXMuZm9yRWFjaCgobm9kZSkgPT4ge1xuICAgICAgY29uc3QgZGVmID0gQ0lUSUVTW25vZGUuaWRdO1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5ub3JtVG9Xb3JsZChkZWYueE5vcm0sIGRlZi55Tm9ybSk7XG4gICAgICBub2RlLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgICAgbm9kZS5zcHJpdGUuc2V0U2NhbGUoY2l0eVNjYWxlKTtcbiAgICAgIG5vZGUubGFiZWwuc2V0WShNYXRoLnJvdW5kKGNpdHlTY2FsZSAqIDEzNSkgKyA4KTtcbiAgICAgIHRoaXMuZHJhd0NpdHlMYWJlbFBsYXRlKG5vZGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5kcmF3VHJhaWxzKCk7XG4gICAgdGhpcy51cGRhdGVDYXJhdmFuUG9zaXRpb24oKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NpdHlMYWJlbFBsYXRlKG5vZGU6IENpdHlOb2RlVmlzdWFsKTogdm9pZCB7XG4gICAgY29uc3QgcGFkWCA9IDk7XG4gICAgY29uc3QgcGFkWSA9IDQ7XG4gICAgY29uc3QgdyA9IG5vZGUubGFiZWwud2lkdGggKyBwYWRYICogMjtcbiAgICBjb25zdCBoID0gbm9kZS5sYWJlbC5oZWlnaHQgKyBwYWRZICogMjtcbiAgICBjb25zdCB5ID0gbm9kZS5sYWJlbC55O1xuICAgIG5vZGUubGFiZWxCZy5jbGVhcigpO1xuICAgIG5vZGUubGFiZWxCZy5maWxsU3R5bGUoMHhmOGVjZDMsIDAuOTIpO1xuICAgIG5vZGUubGFiZWxCZy5saW5lU3R5bGUoMS41LCAweDdkNTExYywgMC45NSk7XG4gICAgbm9kZS5sYWJlbEJnLmZpbGxSb3VuZGVkUmVjdCgtdyAvIDIsIHkgLSBoIC8gMiwgdywgaCwgNik7XG4gICAgbm9kZS5sYWJlbEJnLnN0cm9rZVJvdW5kZWRSZWN0KC13IC8gMiwgeSAtIGggLyAyLCB3LCBoLCA2KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaENpdHlWaXN1YWxzKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0cztcbiAgICBjb25zdCBvdXRnb2luZ1RhcmdldHMgPSBuZXcgU2V0KHRoaXMuc2ltLmdldE91dGdvaW5nUm91dGVzKCkubWFwKChyKSA9PiByLnRvKSk7XG5cbiAgICB0aGlzLmNpdHlOb2Rlcy5mb3JFYWNoKChub2RlKSA9PiB7XG4gICAgICBjb25zdCBpc0N1cnJlbnQgPSBub2RlLmlkID09PSBzLmN1cnJlbnRDaXR5O1xuICAgICAgY29uc3QgaXNSZWFjaGFibGUgPSBvdXRnb2luZ1RhcmdldHMuaGFzKG5vZGUuaWQpICYmICFzLnRyYXZlbGluZztcbiAgICAgIGNvbnN0IGlzVmlzaXRlZCA9IHMudmlzaXRlZENpdGllcy5pbmNsdWRlcyhub2RlLmlkKTtcblxuICAgICAgbm9kZS5yaW5nLmNsZWFyKCk7XG4gICAgICBpZiAoaXNDdXJyZW50KSB7XG4gICAgICAgIG5vZGUucmluZy5saW5lU3R5bGUoNCwgMHgxZDhhOGMsIDAuOTUpO1xuICAgICAgICBub2RlLnJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIDQ0KTtcbiAgICAgIH0gZWxzZSBpZiAoaXNSZWFjaGFibGUpIHtcbiAgICAgICAgbm9kZS5yaW5nLmxpbmVTdHlsZSgzLCAweGU5Yjk0OSwgMC45NSk7XG4gICAgICAgIG5vZGUucmluZy5zdHJva2VDaXJjbGUoMCwgMCwgNDApO1xuICAgICAgfSBlbHNlIGlmIChpc1Zpc2l0ZWQpIHtcbiAgICAgICAgbm9kZS5yaW5nLmxpbmVTdHlsZSgyLCAweDZiNGIyOSwgMC41NSk7XG4gICAgICAgIG5vZGUucmluZy5zdHJva2VDaXJjbGUoMCwgMCwgMzYpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBoYXNCb29tID0gQm9vbGVhbihzLm1hcmtldEJvb21zW25vZGUuaWRdKSAmJiAoaXNDdXJyZW50IHx8IGlzUmVhY2hhYmxlKTtcbiAgICAgIG5vZGUuYm9vbVN0YXIuc2V0VmlzaWJsZShoYXNCb29tKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Um91dGVDdXJ2ZShyb3V0ZTogUm91dGVEZWYpOiBQaGFzZXIuQ3VydmVzLlNwbGluZSB7XG4gICAgY29uc3Qgc3RhcnQgPSBDSVRJRVNbcm91dGUuZnJvbV07XG4gICAgY29uc3QgZW5kID0gQ0lUSUVTW3JvdXRlLnRvXTtcbiAgICBjb25zdCBwdHM6IFBoYXNlci5NYXRoLlZlY3RvcjJbXSA9IFtdO1xuICAgIGNvbnN0IHAwID0gdGhpcy5ub3JtVG9Xb3JsZChzdGFydC54Tm9ybSwgc3RhcnQueU5vcm0pO1xuICAgIHB0cy5wdXNoKG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHAwLngsIHAwLnkpKTtcbiAgICBmb3IgKGNvbnN0IFt3eCwgd3ldIG9mIHJvdXRlLndheXBvaW50cykge1xuICAgICAgY29uc3Qgd3AgPSB0aGlzLm5vcm1Ub1dvcmxkKHd4LCB3eSk7XG4gICAgICBwdHMucHVzaChuZXcgUGhhc2VyLk1hdGguVmVjdG9yMih3cC54LCB3cC55KSk7XG4gICAgfVxuICAgIGNvbnN0IHBFbmQgPSB0aGlzLm5vcm1Ub1dvcmxkKGVuZC54Tm9ybSwgZW5kLnlOb3JtKTtcbiAgICBwdHMucHVzaChuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwRW5kLngsIHBFbmQueSkpO1xuICAgIHJldHVybiBuZXcgUGhhc2VyLkN1cnZlcy5TcGxpbmUocHRzKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1RyYWlscygpOiB2b2lkIHtcbiAgICB0aGlzLnRyYWlsR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdHM7XG4gICAgY29uc3Qgb3V0Z29pbmdJZHMgPSBuZXcgU2V0KHRoaXMuc2ltLmdldE91dGdvaW5nUm91dGVzKCkubWFwKChyKSA9PiByLmlkKSk7XG5cbiAgICBmb3IgKGNvbnN0IHJvdXRlIG9mIFJPVVRFUykge1xuICAgICAgY29uc3QgY3VydmUgPSB0aGlzLmdldFJvdXRlQ3VydmUocm91dGUpO1xuICAgICAgY29uc3QgaXNPdXRnb2luZyA9IG91dGdvaW5nSWRzLmhhcyhyb3V0ZS5pZCkgJiYgIXMudHJhdmVsaW5nO1xuICAgICAgY29uc3QgaXNBY3RpdmUgPSBzLmFjdGl2ZVJvdXRlPy5pZCA9PT0gcm91dGUuaWQ7XG5cbiAgICAgIGNvbnN0IHNhbXBsZXMgPSAyNjtcbiAgICAgIGNvbnN0IHBvaW50cyA9IGN1cnZlLmdldFBvaW50cyhzYW1wbGVzKTtcblxuICAgICAgLy8gU3VidGxlIHBhcmNobWVudCBpbmsgc2hhZG93IHVuZGVybmVhdGhcbiAgICAgIHRoaXMudHJhaWxHcmFwaGljcy5saW5lU3R5bGUoaXNBY3RpdmUgfHwgaXNPdXRnb2luZyA/IDYgOiA0LCAweDNiMjMwZiwgaXNBY3RpdmUgPyAwLjU1IDogMC4zMik7XG4gICAgICB0aGlzLnRyYWlsR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLnRyYWlsR3JhcGhpY3MubW92ZVRvKHBvaW50c1swXS54LCBwb2ludHNbMF0ueSk7XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IHBvaW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgICB0aGlzLnRyYWlsR3JhcGhpY3MubGluZVRvKHBvaW50c1tpXS54LCBwb2ludHNbaV0ueSk7XG4gICAgICB9XG4gICAgICB0aGlzLnRyYWlsR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBEYXNoZWQgY2FyYXZhbiB0cmFjayBkb3RzXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHBvaW50cy5sZW5ndGggLSAxOyBpICs9IDIpIHtcbiAgICAgICAgY29uc3QgYSA9IHBvaW50c1tpXTtcbiAgICAgICAgY29uc3QgYiA9IHBvaW50c1tNYXRoLm1pbihpICsgMSwgcG9pbnRzLmxlbmd0aCAtIDEpXTtcbiAgICAgICAgY29uc3QgY29sb3IgPSBpc0FjdGl2ZSA/IDB4MjJjNGMwIDogaXNPdXRnb2luZyA/IDB4ZjVjODUxIDogMHg3YzUzMjY7XG4gICAgICAgIGNvbnN0IGFscGhhID0gaXNBY3RpdmUgfHwgaXNPdXRnb2luZyA/IDAuOTUgOiAwLjcyO1xuICAgICAgICB0aGlzLnRyYWlsR3JhcGhpY3MubGluZVN0eWxlKGlzQWN0aXZlIHx8IGlzT3V0Z29pbmcgPyAzLjUgOiAyLjUsIGNvbG9yLCBhbHBoYSk7XG4gICAgICAgIHRoaXMudHJhaWxHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy50cmFpbEdyYXBoaWNzLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICAgIHRoaXMudHJhaWxHcmFwaGljcy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgICB0aGlzLnRyYWlsR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FyYXZhblBvc2l0aW9uKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0cztcbiAgICBpZiAocy50cmF2ZWxpbmcgJiYgcy5hY3RpdmVSb3V0ZSkge1xuICAgICAgY29uc3QgY3VydmUgPSB0aGlzLmdldFJvdXRlQ3VydmUocy5hY3RpdmVSb3V0ZSk7XG4gICAgICBjb25zdCB0ID0gUGhhc2VyLk1hdGguQ2xhbXAocy50cmF2ZWxQcm9ncmVzcywgMCwgMSk7XG4gICAgICBjb25zdCBwb3MgPSBjdXJ2ZS5nZXRQb2ludCh0KTtcbiAgICAgIGNvbnN0IG5leHRQb3MgPSBjdXJ2ZS5nZXRQb2ludChNYXRoLm1pbigxLCB0ICsgMC4wMikpO1xuICAgICAgdGhpcy5jYXJhdmFuU3ByaXRlLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSAtIDYpO1xuICAgICAgLy8gUmVmZXJlbmNlIHNwcml0ZSBmYWNlcyByaWdodDsgZmxpcFggPSB0cnVlIHdoZW4gdHJhdmVsaW5nIHdlc3R3YXJkIChsZWZ0KVxuICAgICAgaWYgKE1hdGguYWJzKG5leHRQb3MueCAtIHBvcy54KSA+IDAuMSkge1xuICAgICAgICB0aGlzLmNhcmF2YW5TcHJpdGUuc2V0RmxpcFgobmV4dFBvcy54IDwgcG9zLngpO1xuICAgICAgfVxuICAgICAgdGhpcy5hcHBseUNhcmF2YW5BbmltYXRpb24oJ3dhbGsnKTtcbiAgICAgIGlmICh0aGlzLmR1c3RFbWl0dGVyKSB7XG4gICAgICAgIHRoaXMuZHVzdEVtaXR0ZXIuc2V0UG9zaXRpb24ocG9zLnggKyAodGhpcy5jYXJhdmFuU3ByaXRlLmZsaXBYID8gMjAgOiAtMjApLCBwb3MueSArIDQpO1xuICAgICAgICBpZiAoIXRoaXMuZHVzdEVtaXR0ZXIuZW1pdHRpbmcpIHRoaXMuZHVzdEVtaXR0ZXIuc3RhcnQoKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY2l0eSA9IENJVElFU1tzLmN1cnJlbnRDaXR5XTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMubm9ybVRvV29ybGQoY2l0eS54Tm9ybSwgY2l0eS55Tm9ybSk7XG4gICAgICB0aGlzLmNhcmF2YW5TcHJpdGUuc2V0UG9zaXRpb24ocG9zLnggLSAxNiwgcG9zLnkgKyA0KTtcbiAgICAgIHRoaXMuY2FyYXZhblNwcml0ZS5zZXRGbGlwWCh0cnVlKTsgLy8gRmFjaW5nIHdlc3QgdG93YXJkIEFudGlvY2hcbiAgICAgIHRoaXMuYXBwbHlDYXJhdmFuQW5pbWF0aW9uKCdpZGxlJyk7XG4gICAgICBpZiAodGhpcy5kdXN0RW1pdHRlciAmJiB0aGlzLmR1c3RFbWl0dGVyLmVtaXR0aW5nKSB7XG4gICAgICAgIHRoaXMuZHVzdEVtaXR0ZXIuc3RvcCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMucHVsc2VUaW1lICs9IGR0O1xuXG4gICAgdGhpcy5zaW0udXBkYXRlKGR0KTtcbiAgICB0aGlzLnVwZGF0ZUNhcmF2YW5Qb3NpdGlvbigpO1xuXG4gICAgLy8gU3VidGxlIGFuaW1hdGVkIHB1bHNpbmcgZG90cyBvbiBvdXRnb2luZyByZWFjaGFibGUgcm91dGVzXG4gICAgdGhpcy5hY3RpdmVUcmFpbEdyYXBoaWNzLmNsZWFyKCk7XG4gICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLnNpbS5zdGF0cy50cmF2ZWxpbmcpIHtcbiAgICAgIGNvbnN0IG91dGdvaW5nID0gdGhpcy5zaW0uZ2V0T3V0Z29pbmdSb3V0ZXMoKTtcbiAgICAgIGNvbnN0IHBoYXNlID0gKHRoaXMucHVsc2VUaW1lICogMC4zNSkgJSAxO1xuICAgICAgZm9yIChjb25zdCByb3V0ZSBvZiBvdXRnb2luZykge1xuICAgICAgICBjb25zdCBjdXJ2ZSA9IHRoaXMuZ2V0Um91dGVDdXJ2ZShyb3V0ZSk7XG4gICAgICAgIGNvbnN0IHB0ID0gY3VydmUuZ2V0UG9pbnQocGhhc2UpO1xuICAgICAgICB0aGlzLmFjdGl2ZVRyYWlsR3JhcGhpY3MuZmlsbFN0eWxlKDB4MjJkMWNjLCAwLjkpO1xuICAgICAgICB0aGlzLmFjdGl2ZVRyYWlsR3JhcGhpY3MuZmlsbENpcmNsZShwdC54LCBwdC55LCA0LjUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxNQUNUO0FBU0EsZUFBUyxXQUFXLFNBQVMsS0FBSztBQUNoQyxZQUFJLEVBQUUsUUFBUSxpQkFBaUIsRUFBRyxTQUFRLFVBQVUsSUFBSSxPQUFPO0FBQUEsWUFDMUQsUUFBTyxRQUFRLFFBQVEsR0FBRztBQUFBLE1BQ2pDO0FBU0EsZUFBU0EsZ0JBQWU7QUFDdEIsYUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixhQUFLLGVBQWU7QUFBQSxNQUN0QjtBQVNBLE1BQUFBLGNBQWEsVUFBVSxhQUFhLFNBQVMsYUFBYTtBQUN4RCxZQUFJLFFBQVEsQ0FBQyxHQUNULFFBQ0E7QUFFSixZQUFJLEtBQUssaUJBQWlCLEVBQUcsUUFBTztBQUVwQyxhQUFLLFFBQVMsU0FBUyxLQUFLLFNBQVU7QUFDcEMsY0FBSSxJQUFJLEtBQUssUUFBUSxJQUFJLEVBQUcsT0FBTSxLQUFLLFNBQVMsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJO0FBQUEsUUFDdEU7QUFFQSxZQUFJLE9BQU8sdUJBQXVCO0FBQ2hDLGlCQUFPLE1BQU0sT0FBTyxPQUFPLHNCQUFzQixNQUFNLENBQUM7QUFBQSxRQUMxRDtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLFlBQVksU0FBUyxVQUFVLE9BQU87QUFDM0QsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRLE9BQ2hDLFdBQVcsS0FBSyxRQUFRLEdBQUc7QUFFL0IsWUFBSSxDQUFDLFNBQVUsUUFBTyxDQUFDO0FBQ3ZCLFlBQUksU0FBUyxHQUFJLFFBQU8sQ0FBQyxTQUFTLEVBQUU7QUFFcEMsaUJBQVMsSUFBSSxHQUFHLElBQUksU0FBUyxRQUFRLEtBQUssSUFBSSxNQUFNLENBQUMsR0FBRyxJQUFJLEdBQUcsS0FBSztBQUNsRSxhQUFHLENBQUMsSUFBSSxTQUFTLENBQUMsRUFBRTtBQUFBLFFBQ3RCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUsZ0JBQWdCLFNBQVMsY0FBYyxPQUFPO0FBQ25FLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUSxPQUNoQyxZQUFZLEtBQUssUUFBUSxHQUFHO0FBRWhDLFlBQUksQ0FBQyxVQUFXLFFBQU87QUFDdkIsWUFBSSxVQUFVLEdBQUksUUFBTztBQUN6QixlQUFPLFVBQVU7QUFBQSxNQUNuQjtBQVNBLE1BQUFBLGNBQWEsVUFBVSxPQUFPLFNBQVMsS0FBSyxPQUFPLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtBQUNyRSxZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLEtBQUssUUFBUSxHQUFHLEVBQUcsUUFBTztBQUUvQixZQUFJLFlBQVksS0FBSyxRQUFRLEdBQUcsR0FDNUIsTUFBTSxVQUFVLFFBQ2hCLE1BQ0E7QUFFSixZQUFJLFVBQVUsSUFBSTtBQUNoQixjQUFJLFVBQVUsS0FBTSxNQUFLLGVBQWUsT0FBTyxVQUFVLElBQUksUUFBVyxJQUFJO0FBRTVFLGtCQUFRLEtBQUs7QUFBQSxZQUNYLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLE9BQU8sR0FBRztBQUFBLFlBQ3JELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsRUFBRSxHQUFHO0FBQUEsWUFDekQsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQzdELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQ2pFLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHO0FBQUEsWUFDckUsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFVBQzNFO0FBRUEsZUFBSyxJQUFJLEdBQUcsT0FBTyxJQUFJLE1BQU0sTUFBSyxDQUFDLEdBQUcsSUFBSSxLQUFLLEtBQUs7QUFDbEQsaUJBQUssSUFBSSxDQUFDLElBQUksVUFBVSxDQUFDO0FBQUEsVUFDM0I7QUFFQSxvQkFBVSxHQUFHLE1BQU0sVUFBVSxTQUFTLElBQUk7QUFBQSxRQUM1QyxPQUFPO0FBQ0wsY0FBSSxTQUFTLFVBQVUsUUFDbkI7QUFFSixlQUFLLElBQUksR0FBRyxJQUFJLFFBQVEsS0FBSztBQUMzQixnQkFBSSxVQUFVLENBQUMsRUFBRSxLQUFNLE1BQUssZUFBZSxPQUFPLFVBQVUsQ0FBQyxFQUFFLElBQUksUUFBVyxJQUFJO0FBRWxGLG9CQUFRLEtBQUs7QUFBQSxjQUNYLEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLE9BQU87QUFBRztBQUFBLGNBQ3BELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsRUFBRTtBQUFHO0FBQUEsY0FDeEQsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJLEVBQUU7QUFBRztBQUFBLGNBQzVELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSSxJQUFJLEVBQUU7QUFBRztBQUFBLGNBQ2hFO0FBQ0Usb0JBQUksQ0FBQyxLQUFNLE1BQUssSUFBSSxHQUFHLE9BQU8sSUFBSSxNQUFNLE1BQUssQ0FBQyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQzdELHVCQUFLLElBQUksQ0FBQyxJQUFJLFVBQVUsQ0FBQztBQUFBLGdCQUMzQjtBQUVBLDBCQUFVLENBQUMsRUFBRSxHQUFHLE1BQU0sVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJO0FBQUEsWUFDcEQ7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBV0EsTUFBQUEsY0FBYSxVQUFVLEtBQUssU0FBUyxHQUFHLE9BQU8sSUFBSSxTQUFTO0FBQzFELGVBQU8sWUFBWSxNQUFNLE9BQU8sSUFBSSxTQUFTLEtBQUs7QUFBQSxNQUNwRDtBQVdBLE1BQUFBLGNBQWEsVUFBVSxPQUFPLFNBQVMsS0FBSyxPQUFPLElBQUksU0FBUztBQUM5RCxlQUFPLFlBQVksTUFBTSxPQUFPLElBQUksU0FBUyxJQUFJO0FBQUEsTUFDbkQ7QUFZQSxNQUFBQSxjQUFhLFVBQVUsaUJBQWlCLFNBQVMsZUFBZSxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3hGLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsS0FBSyxRQUFRLEdBQUcsRUFBRyxRQUFPO0FBQy9CLFlBQUksQ0FBQyxJQUFJO0FBQ1AscUJBQVcsTUFBTSxHQUFHO0FBQ3BCLGlCQUFPO0FBQUEsUUFDVDtBQUVBLFlBQUksWUFBWSxLQUFLLFFBQVEsR0FBRztBQUVoQyxZQUFJLFVBQVUsSUFBSTtBQUNoQixjQUNFLFVBQVUsT0FBTyxPQUNoQixDQUFDLFFBQVEsVUFBVSxVQUNuQixDQUFDLFdBQVcsVUFBVSxZQUFZLFVBQ25DO0FBQ0EsdUJBQVcsTUFBTSxHQUFHO0FBQUEsVUFDdEI7QUFBQSxRQUNGLE9BQU87QUFDTCxtQkFBUyxJQUFJLEdBQUcsU0FBUyxDQUFDLEdBQUcsU0FBUyxVQUFVLFFBQVEsSUFBSSxRQUFRLEtBQUs7QUFDdkUsZ0JBQ0UsVUFBVSxDQUFDLEVBQUUsT0FBTyxNQUNuQixRQUFRLENBQUMsVUFBVSxDQUFDLEVBQUUsUUFDdEIsV0FBVyxVQUFVLENBQUMsRUFBRSxZQUFZLFNBQ3JDO0FBQ0EscUJBQU8sS0FBSyxVQUFVLENBQUMsQ0FBQztBQUFBLFlBQzFCO0FBQUEsVUFDRjtBQUtBLGNBQUksT0FBTyxPQUFRLE1BQUssUUFBUSxHQUFHLElBQUksT0FBTyxXQUFXLElBQUksT0FBTyxDQUFDLElBQUk7QUFBQSxjQUNwRSxZQUFXLE1BQU0sR0FBRztBQUFBLFFBQzNCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUscUJBQXFCLFNBQVMsbUJBQW1CLE9BQU87QUFDN0UsWUFBSTtBQUVKLFlBQUksT0FBTztBQUNULGdCQUFNLFNBQVMsU0FBUyxRQUFRO0FBQ2hDLGNBQUksS0FBSyxRQUFRLEdBQUcsRUFBRyxZQUFXLE1BQU0sR0FBRztBQUFBLFFBQzdDLE9BQU87QUFDTCxlQUFLLFVBQVUsSUFBSSxPQUFPO0FBQzFCLGVBQUssZUFBZTtBQUFBLFFBQ3RCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFLQSxNQUFBQSxjQUFhLFVBQVUsTUFBTUEsY0FBYSxVQUFVO0FBQ3BELE1BQUFBLGNBQWEsVUFBVSxjQUFjQSxjQUFhLFVBQVU7QUFLNUQsTUFBQUEsY0FBYSxXQUFXO0FBS3hCLE1BQUFBLGNBQWEsZUFBZUE7QUFLNUIsVUFBSSxnQkFBZ0IsT0FBTyxRQUFRO0FBQ2pDLGVBQU8sVUFBVUE7QUFBQSxNQUNuQjtBQUFBO0FBQUE7OztBQy9VQSxNQUFBQyxpQkFBbUI7OztBQ0FuQixxQkFBeUI7QUFHekIsTUFBTyx3QkFBUSxhQUFBQzs7O0FDRFIsTUFBTSxjQUFpRDtBQUFBLElBQzVELE1BQU07QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLE1BQU07QUFBQSxNQUNOLFdBQVc7QUFBQSxJQUNiO0FBQUEsSUFDQSxPQUFPO0FBQUEsTUFDTCxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixXQUFXO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixjQUFjO0FBQUEsTUFDZCxXQUFXO0FBQUEsSUFDYjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLElBQ2I7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLE1BQU07QUFBQSxNQUNOLGNBQWM7QUFBQSxNQUNkLFdBQVc7QUFBQSxJQUNiO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixXQUFXO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsSUFDYjtBQUFBLElBQ0EsT0FBTztBQUFBLE1BQ0wsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLElBQ2I7QUFBQSxFQUNGO0FBRU8sTUFBTSxrQkFBaUM7QUFBQSxJQUM1QztBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUVPLE1BQU0sU0FBa0M7QUFBQSxJQUM3QyxTQUFTO0FBQUEsTUFDUCxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixVQUFVO0FBQUEsTUFDVixPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxXQUFXO0FBQUEsTUFDWCxrQkFBa0I7QUFBQSxNQUNsQixXQUFXO0FBQUEsTUFDWCxrQkFBa0I7QUFBQSxRQUNoQixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxTQUFTO0FBQUEsUUFDVCxRQUFRO0FBQUEsUUFDUixRQUFRO0FBQUEsUUFDUixPQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFBQSxJQUNBLFVBQVU7QUFBQSxNQUNSLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFVBQVU7QUFBQSxNQUNWLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLE1BQ2xCLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLFFBQ2hCLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLFNBQVM7QUFBQSxRQUNULFFBQVE7QUFBQSxRQUNSLFFBQVE7QUFBQSxRQUNSLE9BQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsVUFBVTtBQUFBLE1BQ1YsT0FBTztBQUFBLE1BQ1AsT0FBTztBQUFBLE1BQ1AsV0FBVztBQUFBLE1BQ1gsa0JBQWtCO0FBQUEsTUFDbEIsV0FBVztBQUFBLE1BQ1gsa0JBQWtCO0FBQUEsUUFDaEIsTUFBTTtBQUFBLFFBQ04sT0FBTztBQUFBLFFBQ1AsU0FBUztBQUFBLFFBQ1QsUUFBUTtBQUFBLFFBQ1IsUUFBUTtBQUFBLFFBQ1IsT0FBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixVQUFVO0FBQUEsTUFDVixPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxXQUFXO0FBQUEsTUFDWCxrQkFBa0I7QUFBQSxNQUNsQixXQUFXO0FBQUEsTUFDWCxrQkFBa0I7QUFBQSxRQUNoQixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxTQUFTO0FBQUEsUUFDVCxRQUFRO0FBQUEsUUFDUixRQUFRO0FBQUEsUUFDUixPQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFVBQVU7QUFBQSxNQUNWLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLE1BQ2xCLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLFFBQ2hCLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLFNBQVM7QUFBQSxRQUNULFFBQVE7QUFBQSxRQUNSLFFBQVE7QUFBQSxRQUNSLE9BQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxhQUFhO0FBQUEsUUFDWCxlQUFlO0FBQUEsUUFDZixpQkFBaUI7QUFBQSxRQUNqQixhQUFhO0FBQUEsUUFDYixhQUFhO0FBQUEsUUFDYixZQUNFO0FBQUEsTUFDSjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFdBQVc7QUFBQSxNQUNULElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFVBQVU7QUFBQSxNQUNWLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLE1BQ2xCLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLFFBQ2hCLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLFNBQVM7QUFBQSxRQUNULFFBQVE7QUFBQSxRQUNSLFFBQVE7QUFBQSxRQUNSLE9BQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxhQUFhO0FBQUEsUUFDWCxlQUFlO0FBQUEsUUFDZixpQkFBaUI7QUFBQSxRQUNqQixhQUFhO0FBQUEsUUFDYixhQUFhO0FBQUEsUUFDYixZQUNFO0FBQUEsTUFDSjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFVBQVU7QUFBQSxNQUNWLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLE1BQ2xCLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLFFBQ2hCLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLFNBQVM7QUFBQSxRQUNULFFBQVE7QUFBQSxRQUNSLFFBQVE7QUFBQSxRQUNSLE9BQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxhQUFhO0FBQUEsUUFDWCxlQUFlO0FBQUEsUUFDZixpQkFBaUI7QUFBQSxRQUNqQixhQUFhO0FBQUEsUUFDYixhQUFhO0FBQUEsUUFDYixZQUNFO0FBQUEsTUFDSjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRU8sTUFBTSxTQUFxQjtBQUFBLElBQ2hDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxXQUFXO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixpQkFBaUI7QUFBQSxNQUNqQixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsUUFDVCxDQUFDLE1BQU0sSUFBSTtBQUFBLFFBQ1gsQ0FBQyxNQUFNLElBQUk7QUFBQSxNQUNiO0FBQUEsTUFDQSxhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFdBQVc7QUFBQSxNQUNYLE1BQU07QUFBQSxNQUNOLGlCQUFpQjtBQUFBLE1BQ2pCLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxNQUNYLFdBQVc7QUFBQSxNQUNYLFdBQVc7QUFBQSxRQUNULENBQUMsTUFBTSxJQUFJO0FBQUEsUUFDWCxDQUFDLE1BQU0sSUFBSTtBQUFBLE1BQ2I7QUFBQSxNQUNBLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04saUJBQWlCO0FBQUEsTUFDakIsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLFFBQ1QsQ0FBQyxNQUFNLElBQUk7QUFBQSxRQUNYLENBQUMsTUFBTSxJQUFJO0FBQUEsTUFDYjtBQUFBLE1BQ0EsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxXQUFXO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixpQkFBaUI7QUFBQSxNQUNqQixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsUUFDVCxDQUFDLEtBQUssSUFBSTtBQUFBLFFBQ1YsQ0FBQyxNQUFNLElBQUk7QUFBQSxNQUNiO0FBQUEsTUFDQSxhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFdBQVc7QUFBQSxNQUNYLE1BQU07QUFBQSxNQUNOLGlCQUFpQjtBQUFBLE1BQ2pCLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxNQUNYLFdBQVc7QUFBQSxNQUNYLFdBQVc7QUFBQSxRQUNULENBQUMsTUFBTSxJQUFJO0FBQUEsUUFDWCxDQUFDLE1BQU0sSUFBSTtBQUFBLE1BQ2I7QUFBQSxNQUNBLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04saUJBQWlCO0FBQUEsTUFDakIsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLE1BQ1gsV0FBVztBQUFBLFFBQ1QsQ0FBQyxNQUFNLElBQUk7QUFBQSxRQUNYLENBQUMsTUFBTSxHQUFHO0FBQUEsTUFDWjtBQUFBLE1BQ0EsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxXQUFXO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixpQkFBaUI7QUFBQSxNQUNqQixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsUUFDVCxDQUFDLE1BQU0sSUFBSTtBQUFBLFFBQ1gsQ0FBQyxNQUFNLElBQUk7QUFBQSxNQUNiO0FBQUEsTUFDQSxhQUFhO0FBQUEsSUFDZjtBQUFBLEVBQ0Y7QUFFTyxXQUFTLGtCQUFrQixRQUE0QjtBQUM1RCxXQUFPLE9BQU8sT0FBTyxDQUFDLE1BQU0sRUFBRSxTQUFTLE1BQU07QUFBQSxFQUMvQztBQUVPLFdBQVMsZ0JBQWdCLE1BQWMsSUFBa0M7QUFDOUUsV0FBTyxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsU0FBUyxRQUFRLEVBQUUsT0FBTyxFQUFFO0FBQUEsRUFDMUQ7OztBQ3BVTyxNQUFNLHFCQUFOLGNBQWlDLHNCQUFhO0FBQUEsSUFDNUMsU0FBcUI7QUFBQSxJQUNyQjtBQUFBLElBQ0EsY0FBa0M7QUFBQSxJQUNsQyxTQUFTO0FBQUEsSUFFUixjQUFjO0FBQUEsSUFDZCxpQkFBaUI7QUFBQTtBQUFBLElBQ2pCLG9CQUFvQjtBQUFBLElBQ3BCLFVBQVU7QUFBQSxJQUVsQixjQUFjO0FBQ1osWUFBTTtBQUNOLFdBQUssUUFBUSxLQUFLLG1CQUFtQjtBQUFBLElBQ3ZDO0FBQUEsSUFFUSxPQUFlO0FBQ3JCLFdBQUssVUFBVyxLQUFLLFVBQVUsVUFBVSxlQUFnQjtBQUN6RCxhQUFPLEtBQUssVUFBVTtBQUFBLElBQ3hCO0FBQUEsSUFFUSxxQkFBK0I7QUFDckMsV0FBSyxVQUFXLEtBQUssSUFBSSxJQUFJLFlBQWE7QUFDMUMsWUFBTSxjQUFvRCxDQUFDO0FBQzNELFlBQU0sV0FBMEIsQ0FBQyxRQUFRLFNBQVMsVUFBVSxXQUFXLFVBQVUsT0FBTztBQUN4RixZQUFNLFNBQW1CLENBQUMsWUFBWSxVQUFVLFVBQVUsV0FBVyxhQUFhLFNBQVM7QUFDM0YsaUJBQVcsT0FBTyxRQUFRO0FBQ3hCLGNBQU0sTUFBTSxLQUFLLE1BQU0sS0FBSyxLQUFLLElBQUksU0FBUyxNQUFNO0FBQ3BELG9CQUFZLEdBQUcsSUFBSSxTQUFTLEdBQUc7QUFBQSxNQUNqQztBQUVBLGFBQU87QUFBQSxRQUNMLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxRQUNWLFFBQVE7QUFBQSxRQUNSLEtBQUs7QUFBQSxRQUNMLGVBQWU7QUFBQSxRQUNmLGFBQWE7QUFBQSxRQUNiLGVBQWUsQ0FBQyxTQUFTO0FBQUEsUUFDekIsT0FBTztBQUFBLFVBQ0wsTUFBTTtBQUFBLFVBQ04sT0FBTztBQUFBLFVBQ1AsUUFBUTtBQUFBLFVBQ1IsT0FBTztBQUFBLFVBQ1AsUUFBUTtBQUFBLFVBQ1IsU0FBUztBQUFBLFFBQ1g7QUFBQSxRQUNBO0FBQUEsUUFDQSxpQkFBaUIsQ0FBQztBQUFBLFFBQ2xCLFdBQVc7QUFBQSxRQUNYLGFBQWE7QUFBQSxRQUNiLGdCQUFnQjtBQUFBLFFBQ2hCLG9CQUFvQjtBQUFBLFFBQ3BCLFNBQVM7QUFBQSxRQUNULGNBQWM7QUFBQSxRQUNkLGFBQWE7QUFBQSxRQUNiLGdCQUFnQjtBQUFBLFFBQ2hCLGFBQWE7QUFBQSxNQUNmO0FBQUEsSUFDRjtBQUFBLElBRU8scUJBQTJCO0FBQ2hDLFdBQUssUUFBUSxLQUFLLG1CQUFtQjtBQUNyQyxXQUFLLGNBQWM7QUFDbkIsV0FBSyxTQUFTO0FBQ2QsV0FBSyxjQUFjO0FBQ25CLFdBQUssb0JBQW9CO0FBQ3pCLFdBQUssU0FBUztBQUNkLFdBQUssS0FBSyxlQUFlO0FBQ3pCLFdBQUssS0FBSyxTQUFTLG9FQUFvRTtBQUFBLElBQ3pGO0FBQUEsSUFFTyxVQUFrQjtBQUN2QixVQUFJLFFBQVE7QUFDWixpQkFBVyxNQUFNLGlCQUFpQjtBQUNoQyxpQkFBUyxLQUFLLE1BQU0sTUFBTSxFQUFFLElBQUksWUFBWSxFQUFFLEVBQUU7QUFBQSxNQUNsRDtBQUNBLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyx5QkFBaUM7QUFDdEMsYUFBTyxLQUFLLE1BQU0sU0FBUztBQUFBLElBQzdCO0FBQUEsSUFFTyxpQkFBeUI7QUFDOUIsYUFBTyxLQUFLLE1BQU0sU0FBUztBQUFBLElBQzdCO0FBQUEsSUFFTyxlQUF3QjtBQUM3QixhQUFPLEtBQUssUUFBUSxJQUFJLEtBQUssdUJBQXVCO0FBQUEsSUFDdEQ7QUFBQSxJQUVPLFNBQVMsUUFBZ0IsUUFBcUIsTUFBOEI7QUFDakYsWUFBTSxPQUFPLE9BQU8sTUFBTTtBQUMxQixZQUFNLE9BQU8sWUFBWSxNQUFNO0FBQy9CLFlBQU0sT0FBTyxLQUFLLE1BQU0sS0FBSyxZQUFZLEtBQUssaUJBQWlCLE1BQU0sQ0FBQztBQUN0RSxZQUFNLFNBQVMsS0FBSyxNQUFNLFlBQVksTUFBTSxNQUFNO0FBQ2xELFVBQUksU0FBUyxRQUFRO0FBQ25CLGVBQU8sU0FBUyxLQUFLLE1BQU0sT0FBTyxDQUFDLElBQUk7QUFBQSxNQUN6QztBQUVBLGFBQU8sU0FBUyxLQUFLLE1BQU0sT0FBTyxJQUFJLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLE9BQU8sSUFBSSxDQUFDO0FBQUEsSUFDL0U7QUFBQSxJQUVPLDJCQUFtQztBQUN4QyxVQUFJLFdBQVc7QUFDZixpQkFBVyxNQUFNLGlCQUFpQjtBQUNoQyxvQkFBWSxLQUFLLE1BQU0sTUFBTSxFQUFFLElBQUksS0FBSyxTQUFTLEtBQUssTUFBTSxhQUFhLElBQUksTUFBTTtBQUFBLE1BQ3JGO0FBQ0EsYUFBTyxLQUFLLE1BQU0sT0FBTyxXQUFXLEtBQUssTUFBTSxnQkFBZ0I7QUFBQSxJQUNqRTtBQUFBLElBRU8sUUFBUSxRQUE4QjtBQUMzQyxVQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssTUFBTSxhQUFhLEtBQUssWUFBYSxRQUFPO0FBQ2xGLFlBQU0sUUFBUSxLQUFLLFNBQVMsS0FBSyxNQUFNLGFBQWEsUUFBUSxLQUFLO0FBQ2pFLFlBQU0sU0FBUyxZQUFZLE1BQU0sRUFBRTtBQUNuQyxVQUFJLEtBQUssTUFBTSxPQUFPLE9BQU87QUFDM0IsYUFBSyxLQUFLLFNBQVMscUNBQXFDO0FBQ3hELGVBQU87QUFBQSxNQUNUO0FBQ0EsVUFBSSxLQUFLLFFBQVEsSUFBSSxTQUFTLEtBQUssZUFBZSxHQUFHO0FBQ25ELGFBQUssS0FBSyxTQUFTLGlFQUFpRTtBQUNwRixlQUFPO0FBQUEsTUFDVDtBQUNBLFdBQUssTUFBTSxRQUFRO0FBQ25CLFdBQUssTUFBTSxNQUFNLE1BQU0sS0FBSztBQUM1QixXQUFLLE1BQU0sZUFBZTtBQUMxQixXQUFLLEtBQUssT0FBTyxNQUFNO0FBQ3ZCLFdBQUssS0FBSyxlQUFlO0FBQ3pCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxTQUFTLFFBQThCO0FBQzVDLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxNQUFNLGFBQWEsS0FBSyxZQUFhLFFBQU87QUFDbEYsVUFBSSxLQUFLLE1BQU0sTUFBTSxNQUFNLEtBQUssRUFBRyxRQUFPO0FBQzFDLFlBQU0sUUFBUSxLQUFLLFNBQVMsS0FBSyxNQUFNLGFBQWEsUUFBUSxNQUFNO0FBQ2xFLFdBQUssTUFBTSxNQUFNLE1BQU0sS0FBSztBQUM1QixXQUFLLE1BQU0sUUFBUTtBQUNuQixXQUFLLE1BQU0sZUFBZTtBQUMxQixXQUFLLEtBQUssT0FBTyxNQUFNO0FBQ3ZCLFdBQUssS0FBSyxlQUFlO0FBQ3pCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxjQUFjLFFBQThCO0FBQ2pELFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxNQUFNLGFBQWEsS0FBSyxZQUFhLFFBQU87QUFDbEYsWUFBTSxRQUFRLEtBQUssTUFBTSxNQUFNLE1BQU07QUFDckMsVUFBSSxTQUFTLEVBQUcsUUFBTztBQUN2QixZQUFNLFFBQVEsS0FBSyxTQUFTLEtBQUssTUFBTSxhQUFhLFFBQVEsTUFBTTtBQUNsRSxXQUFLLE1BQU0sTUFBTSxNQUFNLElBQUk7QUFDM0IsV0FBSyxNQUFNLFFBQVEsUUFBUTtBQUMzQixXQUFLLE1BQU0sZUFBZTtBQUMxQixXQUFLLEtBQUssT0FBTyxNQUFNO0FBQ3ZCLFdBQUssS0FBSyxlQUFlO0FBQ3pCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxZQUFZLE9BQXlCO0FBQzFDLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxNQUFNLGFBQWEsS0FBSyxZQUFhLFFBQU87QUFDbEYsWUFBTSxTQUFTLEtBQUssTUFBTSxXQUFXLEtBQUssTUFBTTtBQUNoRCxVQUFJLFVBQVUsR0FBRztBQUNmLGFBQUssS0FBSyxTQUFTLDBDQUEwQztBQUM3RCxlQUFPO0FBQUEsTUFDVDtBQUNBLFlBQU0sT0FBTyxPQUFPLEtBQUssTUFBTSxXQUFXO0FBQzFDLFlBQU0sVUFBVSxRQUFRLEtBQUssSUFBSSxPQUFPLE1BQU0sSUFBSTtBQUNsRCxZQUFNLGFBQWEsS0FBSyxNQUFNLEtBQUssTUFBTSxPQUFPLEtBQUssZ0JBQWdCO0FBQ3JFLFlBQU0sU0FBUyxLQUFLLElBQUksU0FBUyxVQUFVO0FBQzNDLFVBQUksVUFBVSxHQUFHO0FBQ2YsYUFBSyxLQUFLLFNBQVMscUNBQXFDO0FBQ3hELGVBQU87QUFBQSxNQUNUO0FBQ0EsV0FBSyxNQUFNLFFBQVEsU0FBUyxLQUFLO0FBQ2pDLFdBQUssTUFBTSxTQUFTO0FBQ3BCLFdBQUssS0FBSyxPQUFPLE9BQU87QUFDeEIsV0FBSyxLQUFLLFNBQVMsYUFBYSxNQUFNLGFBQWEsS0FBSyxJQUFJLEdBQUc7QUFDL0QsV0FBSyxLQUFLLGVBQWU7QUFDekIsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVPLFlBQXFCO0FBQzFCLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxNQUFNLGFBQWEsS0FBSyxZQUFhLFFBQU87QUFDbEYsWUFBTSxPQUFPLE9BQU8sS0FBSyxNQUFNLFdBQVc7QUFDMUMsVUFBSSxLQUFLLE1BQU0sVUFBVSxHQUFHO0FBQzFCLGFBQUssS0FBSyxTQUFTLDBDQUEwQztBQUM3RCxlQUFPO0FBQUEsTUFDVDtBQUNBLFVBQUksS0FBSyxNQUFNLE9BQU8sS0FBSyxXQUFXO0FBQ3BDLGFBQUssS0FBSyxTQUFTLFFBQVEsS0FBSyxTQUFTLG1DQUFtQztBQUM1RSxlQUFPO0FBQUEsTUFDVDtBQUNBLFdBQUssTUFBTSxRQUFRLEtBQUs7QUFDeEIsV0FBSyxNQUFNLFVBQVU7QUFDckIsV0FBSyxNQUFNLFlBQVk7QUFDdkIsV0FBSyxNQUFNLFFBQVEsS0FBSyxJQUFJLEtBQUssTUFBTSxVQUFVLEtBQUssTUFBTSxRQUFRLENBQUM7QUFDckUsV0FBSyxLQUFLLE9BQU8sWUFBWTtBQUM3QixXQUFLLEtBQUssU0FBUywyREFBMkQ7QUFDOUUsV0FBSyxLQUFLLGVBQWU7QUFDekIsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVPLGNBQWMsT0FBaUIsV0FBd0M7QUFDNUUsWUFBTSxhQUFhLEtBQUssYUFBYTtBQUNyQyxZQUFNLFlBQVksTUFBTSxPQUFPLE1BQU07QUFDckMsWUFBTSxnQkFBZ0IsYUFBYSxNQUFNLE9BQU8sSUFBSTtBQUNwRCxZQUFNLGtCQUFrQixZQUFZLE1BQU0sT0FBTztBQUNqRCxZQUFNLGFBQWEsS0FBSyxJQUFJLE1BQU0sTUFBTSxZQUFZLGdCQUFnQixlQUFlO0FBQ25GLFlBQU0sYUFBYSxZQUFZLE1BQU0sYUFBYSxPQUFPLE1BQU07QUFDL0QsWUFBTSxZQUFZLFlBQVksTUFBTSxZQUFZLE9BQU8sTUFBTTtBQUM3RCxhQUFPO0FBQUEsUUFDTCxNQUFNLE1BQU07QUFBQSxRQUNaO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVPLFdBQVcsWUFBb0IsWUFBWSxPQUFnQjtBQUNoRSxVQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssTUFBTSxhQUFhLEtBQUssWUFBYSxRQUFPO0FBQ2xGLFlBQU0sUUFBUSxnQkFBZ0IsS0FBSyxNQUFNLGFBQWEsVUFBVTtBQUNoRSxVQUFJLENBQUMsTUFBTyxRQUFPO0FBRW5CLFVBQUksV0FBVztBQUNiLFlBQUksS0FBSyxNQUFNLE9BQU8sTUFBTSxXQUFXO0FBQ3JDLGVBQUssS0FBSyxTQUFTLG9CQUFvQixNQUFNLFNBQVMsNEJBQTRCO0FBQ2xGLGlCQUFPO0FBQUEsUUFDVDtBQUNBLGFBQUssTUFBTSxRQUFRLE1BQU07QUFBQSxNQUMzQjtBQUVBLFdBQUssTUFBTSxZQUFZO0FBQ3ZCLFdBQUssTUFBTSxjQUFjO0FBQ3pCLFdBQUssTUFBTSxpQkFBaUI7QUFDNUIsV0FBSyxNQUFNLHFCQUFxQjtBQUNoQyxXQUFLLGNBQWM7QUFDbkIsV0FBSyxpQkFBaUIsTUFBTSxNQUFNLE9BQU87QUFDekMsV0FBSyxvQkFBb0I7QUFFekIsV0FBSyxLQUFLLE9BQU8sWUFBWTtBQUM3QixXQUFLLEtBQUssaUJBQWlCLEtBQUs7QUFDaEMsV0FBSyxLQUFLLGVBQWU7QUFDekIsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVPLE9BQU8sV0FBeUI7QUFDckMsVUFBSSxLQUFLLFVBQVUsS0FBSyxXQUFXLGFBQWEsQ0FBQyxLQUFLLE1BQU0sYUFBYSxDQUFDLEtBQUssTUFBTSxhQUFhO0FBQ2hHO0FBQUEsTUFDRjtBQUNBLFVBQUksS0FBSyxZQUFhO0FBRXRCLFdBQUssZUFBZTtBQUNwQixZQUFNLFdBQVcsS0FBSyxJQUFJLEdBQUcsS0FBSyxjQUFjLEtBQUssY0FBYztBQUNuRSxXQUFLLE1BQU0saUJBQWlCO0FBRzVCLFVBQUksQ0FBQyxLQUFLLHFCQUFxQixZQUFZLEtBQUs7QUFDOUMsYUFBSyxvQkFBb0I7QUFDekIsY0FBTSxLQUFLLEtBQUssa0JBQWtCLEtBQUssTUFBTSxXQUFXO0FBQ3hELFlBQUksSUFBSTtBQUNOLGVBQUssY0FBYztBQUNuQixlQUFLLEtBQUssT0FBTyxPQUFPO0FBQ3hCLGVBQUssS0FBSyxnQkFBZ0IsRUFBRTtBQUM1QixlQUFLLEtBQUssZUFBZTtBQUN6QjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBRUEsVUFBSSxZQUFZLEdBQUc7QUFDakIsYUFBSyxjQUFjO0FBQUEsTUFDckI7QUFBQSxJQUNGO0FBQUEsSUFFUSxrQkFBa0IsT0FBcUM7QUFDN0QsWUFBTSxNQUFNLEtBQUssY0FBYyxPQUFPLEtBQUssTUFBTSxrQkFBa0I7QUFDbkUsWUFBTSxzQkFBc0IsS0FBSyxNQUFNLFFBQVEsSUFBSTtBQUduRCxVQUFJLHVCQUF1QixNQUFNLEtBQUssTUFBTSxNQUFNLE9BQU8sS0FBSyxLQUFLLE1BQU0sTUFBTSxTQUFTLElBQUk7QUFDMUYsY0FBTSxhQUEwQixLQUFLLE1BQU0sTUFBTSxPQUFPLElBQUksU0FBUztBQUNyRSxjQUFNLFdBQVcsWUFBWSxVQUFVLEVBQUU7QUFDekMsZUFBTztBQUFBLFVBQ0wsSUFBSTtBQUFBLFVBQ0osUUFBUTtBQUFBLFVBQ1IsT0FBTztBQUFBLFVBQ1AsTUFBTSwrQ0FBK0MsTUFBTSxLQUFLLG1IQUFtSCxRQUFRO0FBQUEsVUFDM0wsVUFBVTtBQUFBLFVBQ1YsU0FBUztBQUFBLFlBQ1A7QUFBQSxjQUNFLElBQUk7QUFBQSxjQUNKLE9BQU8sV0FBVyxRQUFRO0FBQUEsY0FDMUIsUUFBUTtBQUFBLGNBQ1IsU0FBUyxNQUFNO0FBQ2IscUJBQUssTUFBTSxNQUFNLFVBQVUsS0FBSztBQUNoQyxxQkFBSyxNQUFNLFFBQVEsS0FBSyxJQUFJLEtBQUssTUFBTSxVQUFVLEtBQUssTUFBTSxRQUFRLENBQUM7QUFDckUscUJBQUssS0FBSyxPQUFPLE9BQU87QUFDeEIsdUJBQU8sWUFBWSxRQUFRO0FBQUEsY0FDN0I7QUFBQSxZQUNGO0FBQUEsWUFDQTtBQUFBLGNBQ0UsSUFBSTtBQUFBLGNBQ0osT0FBTztBQUFBLGNBQ1AsUUFBUTtBQUFBLGNBQ1IsU0FBUyxNQUFNO0FBQUEsWUFDakI7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFHQSxVQUFJLElBQUksY0FBYyxLQUFLLEtBQUssSUFBSSxNQUFNO0FBQ3hDLGNBQU0sYUFBYSxnQkFBZ0IsT0FBTyxDQUFDLE9BQU8sS0FBSyxNQUFNLE1BQU0sRUFBRSxJQUFJLENBQUM7QUFDMUUsY0FBTSxXQUFXLFdBQVcsU0FBUyxJQUFJLFdBQVcsS0FBSyxNQUFNLEtBQUssS0FBSyxJQUFJLFdBQVcsTUFBTSxDQUFDLElBQUk7QUFDbkcsZUFBTztBQUFBLFVBQ0wsSUFBSTtBQUFBLFVBQ0osUUFBUTtBQUFBLFVBQ1IsT0FBTztBQUFBLFVBQ1AsTUFBTTtBQUFBLFVBQ04sVUFBVTtBQUFBLFVBQ1YsU0FBUztBQUFBLFlBQ1A7QUFBQSxjQUNFLElBQUk7QUFBQSxjQUNKLE9BQU87QUFBQSxjQUNQLFFBQVE7QUFBQSxjQUNSLFNBQVMsTUFBTTtBQUNiLHFCQUFLLE1BQU0sT0FBTztBQUNsQixxQkFBSyxNQUFNLFNBQVM7QUFDcEIsdUJBQU87QUFBQSxjQUNUO0FBQUEsWUFDRjtBQUFBLFlBQ0E7QUFBQSxjQUNFLElBQUk7QUFBQSxjQUNKLE9BQU8sV0FBVywyQkFBMkIsWUFBWSxRQUFRLEVBQUUsSUFBSSxNQUFNO0FBQUEsY0FDN0UsUUFBUSxXQUNKLDhEQUNBO0FBQUEsY0FDSixTQUFTLE1BQU07QUFDYixvQkFBSSxZQUFZLEtBQUssTUFBTSxNQUFNLFFBQVEsSUFBSSxHQUFHO0FBQzlDLHVCQUFLLE1BQU0sTUFBTSxRQUFRLEtBQUs7QUFDOUIseUJBQU8sZUFBZSxZQUFZLFFBQVEsRUFBRSxJQUFJO0FBQUEsZ0JBQ2xEO0FBQ0EscUJBQUssTUFBTSxPQUFPO0FBQ2xCLHVCQUFPO0FBQUEsY0FDVDtBQUFBLFlBQ0Y7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxZQUFNLE9BQU8sS0FBSyxLQUFLO0FBR3ZCLFVBQUksT0FBTyxJQUFJLFdBQVc7QUFDeEIsY0FBTSxZQUFZO0FBQ2xCLGVBQU87QUFBQSxVQUNMLElBQUk7QUFBQSxVQUNKLFFBQVE7QUFBQSxVQUNSLE9BQU87QUFBQSxVQUNQLE1BQU07QUFBQSxVQUNOLFVBQVU7QUFBQSxVQUNWLFNBQVM7QUFBQSxZQUNQO0FBQUEsY0FDRSxJQUFJO0FBQUEsY0FDSixPQUFPLHNCQUFzQixTQUFTO0FBQUEsY0FDdEMsUUFBUTtBQUFBLGNBQ1IsVUFBVSxLQUFLLE1BQU0sT0FBTztBQUFBLGNBQzVCLFNBQVMsTUFBTTtBQUNiLHFCQUFLLE1BQU0sUUFBUTtBQUNuQixxQkFBSyxLQUFLLE9BQU8sTUFBTTtBQUN2Qix1QkFBTyxRQUFRLFNBQVM7QUFBQSxjQUMxQjtBQUFBLFlBQ0Y7QUFBQSxZQUNBO0FBQUEsY0FDRSxJQUFJO0FBQUEsY0FDSixPQUFPO0FBQUEsY0FDUCxRQUFRO0FBQUEsY0FDUixTQUFTLE1BQU07QUFDYixxQkFBSyxNQUFNLFNBQVM7QUFDcEIscUJBQUssTUFBTSxPQUFPO0FBQ2xCLHNCQUFNLFFBQVEsZ0JBQWdCLE9BQU8sQ0FBQyxPQUFPLEtBQUssTUFBTSxNQUFNLEVBQUUsSUFBSSxDQUFDO0FBQ3JFLG9CQUFJLE1BQU0sU0FBUyxLQUFLLEtBQUssS0FBSyxJQUFJLEtBQUs7QUFDekMsd0JBQU0sT0FBTyxNQUFNLEtBQUssTUFBTSxLQUFLLEtBQUssSUFBSSxNQUFNLE1BQU0sQ0FBQztBQUN6RCx1QkFBSyxNQUFNLE1BQU0sSUFBSSxLQUFLO0FBQzFCLHlCQUFPLHNEQUFzRCxZQUFZLElBQUksRUFBRSxJQUFJO0FBQUEsZ0JBQ3JGO0FBQ0EsdUJBQU87QUFBQSxjQUNUO0FBQUEsWUFDRjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUdBLFVBQUksT0FBTyxJQUFJLFlBQVksSUFBSSxZQUFZO0FBQ3pDLGNBQU0sVUFBVTtBQUNoQixlQUFPO0FBQUEsVUFDTCxJQUFJO0FBQUEsVUFDSixRQUFRO0FBQUEsVUFDUixPQUFPO0FBQUEsVUFDUCxNQUFNO0FBQUEsVUFDTixVQUFVO0FBQUEsVUFDVixTQUFTO0FBQUEsWUFDUDtBQUFBLGNBQ0UsSUFBSTtBQUFBLGNBQ0osT0FBTyw2QkFBNkIsT0FBTztBQUFBLGNBQzNDLFFBQVE7QUFBQSxjQUNSLFVBQVUsS0FBSyxNQUFNLE9BQU87QUFBQSxjQUM1QixTQUFTLE1BQU07QUFDYixxQkFBSyxNQUFNLFFBQVE7QUFDbkIscUJBQUssS0FBSyxPQUFPLE1BQU07QUFDdkIsdUJBQU8sUUFBUSxPQUFPO0FBQUEsY0FDeEI7QUFBQSxZQUNGO0FBQUEsWUFDQSxHQUFJLEtBQUssTUFBTSxxQkFDWDtBQUFBLGNBQ0U7QUFBQSxnQkFDRSxJQUFJO0FBQUEsZ0JBQ0osT0FBTztBQUFBLGdCQUNQLFFBQVE7QUFBQSxnQkFDUixTQUFTLE1BQU07QUFDYix1QkFBSyxNQUFNLFNBQVM7QUFDcEIseUJBQU87QUFBQSxnQkFDVDtBQUFBLGNBQ0Y7QUFBQSxZQUNGLElBQ0EsQ0FBQztBQUFBLFlBQ0w7QUFBQSxjQUNFLElBQUk7QUFBQSxjQUNKLE9BQU87QUFBQSxjQUNQLFFBQVE7QUFBQSxjQUNSLFNBQVMsTUFBTTtBQUNiLHFCQUFLLE1BQU0sU0FBUztBQUNwQixzQkFBTSxRQUFRLGdCQUFnQixPQUFPLENBQUMsT0FBTyxLQUFLLE1BQU0sTUFBTSxFQUFFLElBQUksQ0FBQztBQUNyRSxvQkFBSSxNQUFNLFNBQVMsR0FBRztBQUNwQix3QkFBTSxPQUFPLE1BQU0sS0FBSyxNQUFNLEtBQUssS0FBSyxJQUFJLE1BQU0sTUFBTSxDQUFDO0FBQ3pELHVCQUFLLE1BQU0sTUFBTSxJQUFJLEtBQUs7QUFDMUIseUJBQU8scUNBQXFDLFlBQVksSUFBSSxFQUFFLElBQUk7QUFBQSxnQkFDcEU7QUFDQSx1QkFBTztBQUFBLGNBQ1Q7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBR0EsVUFBSSxDQUFDLEtBQUssTUFBTSxzQkFBc0IsS0FBSyxLQUFLLElBQUksTUFBTTtBQUN4RCxlQUFPO0FBQUEsVUFDTCxJQUFJO0FBQUEsVUFDSixRQUFRO0FBQUEsVUFDUixPQUFPO0FBQUEsVUFDUCxNQUFNO0FBQUEsVUFDTixVQUFVO0FBQUEsVUFDVixTQUFTO0FBQUEsWUFDUDtBQUFBLGNBQ0UsSUFBSTtBQUFBLGNBQ0osT0FBTztBQUFBLGNBQ1AsUUFBUTtBQUFBLGNBQ1IsU0FBUyxNQUFNO0FBQ2IscUJBQUssTUFBTSxPQUFPO0FBQ2xCLHFCQUFLLE1BQU0sU0FBUztBQUNwQix1QkFBTztBQUFBLGNBQ1Q7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBRUEsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVPLG1CQUFtQixVQUF3QjtBQUNoRCxVQUFJLENBQUMsS0FBSyxZQUFhO0FBQ3ZCLFlBQU0sU0FBUyxLQUFLLFlBQVksUUFBUSxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sUUFBUTtBQUNyRSxVQUFJLENBQUMsVUFBVSxPQUFPLFNBQVU7QUFFaEMsWUFBTSxNQUFNLE9BQU8sUUFBUTtBQUMzQixXQUFLLE1BQU0sa0JBQWtCO0FBQzdCLFdBQUssY0FBYztBQUNuQixXQUFLLEtBQUssU0FBUyxHQUFHO0FBR3RCLFVBQUksS0FBSyxNQUFNLFNBQVMsR0FBRztBQUN6QixhQUFLLGNBQWMsd0RBQXdEO0FBQzNFO0FBQUEsTUFDRjtBQUVBLFdBQUssS0FBSyxjQUFjO0FBQ3hCLFdBQUssS0FBSyxlQUFlO0FBQUEsSUFDM0I7QUFBQSxJQUVRLGdCQUFzQjtBQUM1QixZQUFNLFFBQVEsS0FBSyxNQUFNO0FBQ3pCLFVBQUksQ0FBQyxNQUFPO0FBRVosWUFBTSxNQUFNLEtBQUssY0FBYyxPQUFPLEtBQUssTUFBTSxrQkFBa0I7QUFDbkUsV0FBSyxNQUFNLE9BQU8sSUFBSTtBQUN0QixXQUFLLE1BQU0sU0FBUyxJQUFJO0FBQ3hCLFdBQUssTUFBTSxZQUFZO0FBQ3ZCLFdBQUssTUFBTSxjQUFjO0FBQ3pCLFdBQUssTUFBTSxpQkFBaUI7QUFDNUIsV0FBSyxNQUFNLHFCQUFxQjtBQUVoQyxVQUFJLEtBQUssTUFBTSxTQUFTLEdBQUc7QUFDekIsYUFBSyxNQUFNLFFBQVE7QUFDbkIsYUFBSztBQUFBLFVBQ0gsbUNBQW1DLE1BQU0sS0FBSyxrQkFBa0IsT0FBTyxNQUFNLEVBQUUsRUFBRSxJQUFJO0FBQUEsUUFDdkY7QUFDQTtBQUFBLE1BQ0Y7QUFFQSxXQUFLLE1BQU0sY0FBYyxNQUFNO0FBQy9CLFVBQUksQ0FBQyxLQUFLLE1BQU0sY0FBYyxTQUFTLE1BQU0sRUFBRSxHQUFHO0FBQ2hELGFBQUssTUFBTSxjQUFjLEtBQUssTUFBTSxFQUFFO0FBQUEsTUFDeEM7QUFFQSxZQUFNLE9BQU8sT0FBTyxNQUFNLEVBQUU7QUFDNUIsV0FBSyxLQUFLLGdCQUFnQixLQUFLLEVBQUU7QUFHakMsWUFBTSxnQkFBZ0IsS0FBSyx1QkFBdUIsS0FBSyxFQUFFO0FBRXpELFVBQUksS0FBSyxPQUFPLFdBQVc7QUFFekIsWUFBSSxlQUFlO0FBQ2pCLHdCQUFjLFFBQVEsQ0FBQyxFQUFFLFFBQVE7QUFBQSxRQUNuQztBQUNBLGFBQUssZUFBZTtBQUNwQjtBQUFBLE1BQ0Y7QUFFQSxVQUFJLGVBQWU7QUFDakIsYUFBSyxjQUFjO0FBQ25CLGFBQUssS0FBSyxPQUFPLE9BQU87QUFDeEIsYUFBSyxLQUFLLGdCQUFnQixhQUFhO0FBQ3ZDLGFBQUssS0FBSyxlQUFlO0FBQ3pCO0FBQUEsTUFDRjtBQUdBLFVBQUksTUFBTSxPQUFPLGFBQWEsS0FBSyxLQUFLLElBQUksTUFBTTtBQUNoRCxjQUFNLE9BQU87QUFDYixjQUFNLFlBQXlCO0FBQUEsVUFDN0IsSUFBSTtBQUFBLFVBQ0osUUFBUSxHQUFHLEtBQUssSUFBSTtBQUFBLFVBQ3BCLE9BQU87QUFBQSxVQUNQLE1BQU0sOENBQThDLEtBQUssSUFBSSx3REFBd0QsSUFBSTtBQUFBLFVBQ3pILFVBQVU7QUFBQSxVQUNWLFNBQVM7QUFBQSxZQUNQO0FBQUEsY0FDRSxJQUFJO0FBQUEsY0FDSixPQUFPLHFCQUFxQixJQUFJO0FBQUEsY0FDaEMsUUFBUTtBQUFBLGNBQ1IsVUFBVSxLQUFLLE1BQU0sT0FBTztBQUFBLGNBQzVCLFNBQVMsTUFBTTtBQUNiLHFCQUFLLE1BQU0sUUFBUTtBQUNuQixxQkFBSyxLQUFLLE9BQU8sTUFBTTtBQUN2Qix1QkFBTyxRQUFRLElBQUksOEJBQThCLEtBQUssSUFBSTtBQUFBLGNBQzVEO0FBQUEsWUFDRjtBQUFBLFlBQ0E7QUFBQSxjQUNFLElBQUk7QUFBQSxjQUNKLE9BQU87QUFBQSxjQUNQLFFBQVE7QUFBQSxjQUNSLFNBQVMsTUFBTTtBQUNiLHNCQUFNLE9BQU8sS0FBSyxJQUFJLEtBQUssTUFBTSxNQUFNLEtBQUssTUFBTSxPQUFPLENBQUMsQ0FBQztBQUMzRCxxQkFBSyxNQUFNLFFBQVE7QUFDbkIscUJBQUssTUFBTSxPQUFPO0FBQ2xCLHVCQUFPLDhCQUE4QixJQUFJO0FBQUEsY0FDM0M7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFDQSxhQUFLLGNBQWM7QUFDbkIsYUFBSyxLQUFLLE9BQU8sT0FBTztBQUN4QixhQUFLLEtBQUssZ0JBQWdCLFNBQVM7QUFDbkMsYUFBSyxLQUFLLGVBQWU7QUFDekI7QUFBQSxNQUNGO0FBRUEsWUFBTSxXQUFXLEtBQUssTUFBTSxZQUFZLEtBQUssRUFBRTtBQUMvQyxZQUFNLFdBQVcsV0FDYixpQkFBaUIsWUFBWSxRQUFRLEVBQUUsSUFBSSxzQkFDM0M7QUFDSixXQUFLLEtBQUssU0FBUyxjQUFjLEtBQUssSUFBSSxJQUFJLFFBQVEsRUFBRTtBQUN4RCxXQUFLLEtBQUssZUFBZTtBQUFBLElBQzNCO0FBQUEsSUFFUSx1QkFBdUIsUUFBb0M7QUFDakUsWUFBTSxPQUFPLE9BQU8sTUFBTTtBQUMxQixVQUFJLENBQUMsS0FBSyxlQUFlLEtBQUssTUFBTSxnQkFBZ0IsTUFBTSxFQUFHLFFBQU87QUFDcEUsWUFBTSxTQUFTLEtBQUssTUFBTSxNQUFNO0FBQ2hDLFlBQU0sWUFBWSxLQUFLLE1BQU0sTUFBTTtBQUNuQyxVQUFJLFVBQVUsS0FBSyxhQUFhLEVBQUcsUUFBTztBQUUxQyxZQUFNLE1BQU0sS0FBSztBQUNqQixZQUFNLE1BQU0sU0FBUyxJQUFJLGdCQUFnQixZQUFZLElBQUk7QUFDekQsWUFBTSxhQUFhLFNBQVMsYUFBYSxJQUFJO0FBRTdDLGFBQU87QUFBQSxRQUNMLElBQUksWUFBWSxNQUFNO0FBQUEsUUFDdEIsUUFBUTtBQUFBLFFBQ1IsT0FBTyxJQUFJO0FBQUEsUUFDWCxNQUFNLEdBQUcsSUFBSSxVQUFVLGNBQWMsTUFBTSxnQkFBZ0IsU0FBUztBQUFBLFFBQ3BFLFVBQVU7QUFBQSxRQUNWLFNBQVM7QUFBQSxVQUNQO0FBQUEsWUFDRSxJQUFJO0FBQUEsWUFDSixPQUFPLHFCQUFxQixHQUFHLGNBQWMsU0FBUztBQUFBLFlBQ3RELFFBQVE7QUFBQSxZQUNSLFNBQVMsTUFBTTtBQUNiLG1CQUFLLE1BQU0sZ0JBQWdCLE1BQU0sSUFBSTtBQUNyQyxtQkFBSyxNQUFNLGlCQUFpQjtBQUM1QixtQkFBSyxNQUFNLFFBQVE7QUFDbkIsbUJBQUssS0FBSyxPQUFPLFNBQVM7QUFDMUIscUJBQU8sd0JBQXdCLEdBQUcsZUFBZSxTQUFTLGtCQUFrQixLQUFLLElBQUk7QUFBQSxZQUN2RjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGlCQUF1QjtBQUU3QixVQUFJLGNBQWM7QUFDbEIsaUJBQVcsTUFBTSxpQkFBaUI7QUFDaEMsY0FBTSxNQUFNLEtBQUssTUFBTSxNQUFNLEVBQUU7QUFDL0IsWUFBSSxNQUFNLEdBQUc7QUFDWCx5QkFBZSxNQUFNLEtBQUssU0FBUyxXQUFXLElBQUksTUFBTTtBQUN4RCxlQUFLLE1BQU0sTUFBTSxFQUFFLElBQUk7QUFBQSxRQUN6QjtBQUFBLE1BQ0Y7QUFDQSxXQUFLLE1BQU0sUUFBUTtBQUNuQixXQUFLLE1BQU0sY0FBYyxLQUFLLE1BQU0sT0FBTyxLQUFLLE1BQU0sZ0JBQWdCO0FBQ3RFLFdBQUssTUFBTSxVQUFVO0FBQ3JCLFdBQUssU0FBUztBQUNkLFdBQUssS0FBSyxPQUFPLFNBQVM7QUFDMUIsV0FBSyxLQUFLLFlBQVksU0FBUztBQUMvQixXQUFLLEtBQUssZUFBZTtBQUFBLElBQzNCO0FBQUEsSUFFUSxjQUFjLFFBQXNCO0FBQzFDLFdBQUssTUFBTSxVQUFVO0FBQ3JCLFdBQUssTUFBTSxlQUFlO0FBQzFCLFdBQUssTUFBTSxjQUFjLEtBQUssTUFBTSxPQUFPLEtBQUssTUFBTSxnQkFBZ0I7QUFDdEUsV0FBSyxTQUFTO0FBQ2QsV0FBSyxLQUFLLE9BQU8sUUFBUTtBQUN6QixXQUFLLEtBQUssWUFBWSxRQUFRO0FBQzlCLFdBQUssS0FBSyxlQUFlO0FBQUEsSUFDM0I7QUFBQSxJQUVPLG9CQUFnQztBQUNyQyxhQUFPLGtCQUFrQixLQUFLLE1BQU0sV0FBVztBQUFBLElBQ2pEO0FBQUEsRUFDRjs7O0FDbG5CQSxNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsUUFDRjtBQUNBLGVBQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsTUFDNUMsR0FBRyx1QkFBdUI7QUFFMUIsY0FBUSxRQUFRLEVBQ2IsS0FBSyxFQUFFLEVBQ1A7QUFBQSxRQUNDLENBQUMsVUFBVTtBQUNULHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG9CQUFRLEtBQUs7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLFFBQ0EsQ0FBQyxRQUFRO0FBQ1AsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1YsbUJBQU8sR0FBRztBQUFBLFVBQ1o7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0osQ0FBQztBQUFBLEVBQ0g7QUFFQSxXQUFTLGlCQUFvQixLQUFhLGNBQW9CO0FBQzVELFFBQUk7QUFDRixZQUFNLE1BQU0sV0FBVyxjQUFjLFFBQVEsR0FBRztBQUNoRCxVQUFJLFFBQVEsUUFBUSxRQUFRLE9BQVcsUUFBTztBQUM5QyxhQUFPLEtBQUssTUFBTSxHQUFHO0FBQUEsSUFDdkIsUUFBUTtBQUNOLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUVBLFdBQVMsa0JBQWtCLEtBQWEsT0FBc0I7QUFDNUQsUUFBSTtBQUNGLFVBQUksVUFBVSxRQUFXO0FBQ3ZCLG1CQUFXLGNBQWMsV0FBVyxHQUFHO0FBQ3ZDO0FBQUEsTUFDRjtBQUNBLFlBQU0sYUFBYSxLQUFLLFVBQVUsS0FBSztBQUN2QyxVQUFJLGVBQWUsUUFBVztBQUM1QixtQkFBVyxjQUFjLFFBQVEsS0FBSyxVQUFVO0FBQUEsTUFDbEQ7QUFBQSxJQUNGLFFBQVE7QUFBQSxJQUVSO0FBQUEsRUFDRjtBQU1BLGlCQUFzQixVQUFhLEtBQWEsY0FBNkI7QUFDM0UsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsY0FBTSxRQUFRLE1BQU07QUFBQSxVQUFnQjtBQUFBLFVBQVMsTUFDM0MsUUFBUSxJQUFPLEtBQUssWUFBWTtBQUFBLFFBQ2xDO0FBQ0EsZUFBTyxVQUFVLFFBQVEsVUFBVSxTQUFZLGVBQWU7QUFBQSxNQUNoRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxXQUFPLGlCQUFpQixLQUFLLFlBQVk7QUFBQSxFQUMzQztBQU1BLGlCQUFzQixVQUFhLEtBQWEsT0FBc0I7QUFDcEUsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsZUFBTyxNQUFNLGdCQUFnQixTQUFTLE1BQU0sUUFBUSxJQUFJLEtBQUssS0FBSyxDQUFDO0FBQUEsTUFDckUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0Esc0JBQWtCLEtBQUssS0FBSztBQUM1QixXQUFPO0FBQUEsRUFDVDs7O0FDeEZBLFdBQVMsUUFBUSxHQUFtQjtBQUNsQyxXQUFPLE9BQU8sU0FBUyxDQUFDLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsQ0FBQyxDQUFDLElBQUk7QUFBQSxFQUM1RDtBQUVBLGlCQUFlLGNBQWMsS0FBc0M7QUFDakUsVUFBTSxNQUFNLE1BQU0sVUFBMEIsS0FBSyxJQUFJO0FBQ3JELFdBQU8sT0FBTyxRQUFRLFlBQVksTUFBTTtBQUFBLEVBQzFDO0FBRUEsV0FBUyxlQUFlLEtBQWEsT0FBc0I7QUFDekQsU0FBSyxVQUFVLEtBQUssS0FBSztBQUFBLEVBQzNCO0FBR08sV0FBUyxZQUFZLFVBQXdCLENBQUMsR0FBaUI7QUFDcEUsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxRQUFRLFFBQVEsUUFBUSxTQUFTLEtBQUs7QUFDMUMsVUFBTSxpQkFBaUIsUUFBUTtBQUMvQixVQUFNLHFCQUFxQixLQUFLLElBQUksR0FBRyxRQUFRLHNCQUFzQixFQUFFO0FBQ3ZFLFVBQU0sTUFBTSxRQUFRLFFBQVEsTUFBTSxZQUFZLElBQUk7QUFFbEQsUUFBSSxNQUEyQjtBQUMvQixRQUFJLGFBQThCO0FBQ2xDLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFdBQVc7QUFDZixRQUFJLG9CQUFvQjtBQUV4QixVQUFNLFdBQVcsb0JBQUksSUFBeUI7QUFDOUMsVUFBTSxVQUFVLG9CQUFJLElBQXlCO0FBQzdDLFVBQU0sZUFBZSxvQkFBSSxJQUEyQjtBQUNwRCxVQUFNLGlCQUFpQixvQkFBSSxJQUFZO0FBQ3ZDLFVBQU0saUJBQWlCLG9CQUFJLElBQXlDO0FBQ3BFLFVBQU0sWUFBWSxvQkFBSSxJQUFvQjtBQUUxQyxRQUFJLGFBSU87QUFDWCxRQUFJLGFBQXlEO0FBQzdELFFBQUksZ0JBQStCO0FBQ25DLFFBQUksZ0JBQWdCO0FBRXBCLFFBQUksZ0JBQWdCO0FBQ2xCLFdBQUssY0FBYyxjQUFjLEVBQUUsS0FBSyxDQUFDLFVBQVU7QUFDakQsWUFBSSxDQUFDLFlBQVksQ0FBQyxxQkFBcUIsVUFBVSxNQUFNO0FBQ3JELGtCQUFRO0FBQ1Isb0JBQVU7QUFBQSxRQUNaO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsWUFBa0I7QUFDekIsVUFBSSxXQUFZLFlBQVcsS0FBSyxRQUFRLFFBQVEsSUFBSTtBQUNwRCxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFDbEMsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQUEsSUFDcEM7QUFFQSxhQUFTLGdCQUFxQztBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUNyQixVQUFJLElBQUssUUFBTztBQUNoQixZQUFNLE9BQ0osUUFBUSxrQkFDUCxNQUFNO0FBQ0wsY0FBTSxXQUNKLFdBQVcsZ0JBQ1YsV0FDRTtBQUNMLFlBQUksQ0FBQyxTQUFVLE9BQU0sSUFBSSxNQUFNLDBCQUEwQjtBQUN6RCxlQUFPLElBQUksU0FBUztBQUFBLE1BQ3RCO0FBQ0YsVUFBSTtBQUNGLGNBQU0sS0FBSztBQUNYLHFCQUFhLElBQUksV0FBVztBQUM1QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsbUJBQVcsUUFBUSxJQUFJLFdBQVc7QUFDbEMsa0JBQVU7QUFDVixlQUFPO0FBQUEsTUFDVCxRQUFRO0FBQ04sY0FBTTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLFdBQVcsS0FBZ0Q7QUFDeEUsVUFBSTtBQUVGLGNBQU0sTUFBTSxNQUFNLE1BQU0sT0FBTyxHQUFHLENBQUM7QUFDbkMsWUFBSSxDQUFDLElBQUksR0FBSSxRQUFPO0FBQ3BCLGVBQU8sTUFBTSxJQUFJLFlBQVk7QUFBQSxNQUMvQixRQUFRO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsY0FBYyxVQUErQztBQUMxRSxVQUFJLFNBQVUsUUFBTztBQUNyQixZQUFNLFNBQVMsUUFBUSxJQUFJLFFBQVE7QUFDbkMsVUFBSSxPQUFRLFFBQU87QUFDbkIsWUFBTSxXQUFXLGVBQWUsSUFBSSxRQUFRO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBRXJCLFlBQU0sUUFBUSxZQUFZO0FBQ3hCLFlBQUk7QUFDRixnQkFBTSxjQUFjLGFBQWEsSUFBSSxRQUFRO0FBQzdDLGNBQUksYUFBYTtBQUNmLGtCQUFNO0FBQ04sZ0JBQUksU0FBVSxRQUFPO0FBQ3JCLGtCQUFNLFlBQVksUUFBUSxJQUFJLFFBQVE7QUFDdEMsZ0JBQUksVUFBVyxRQUFPO0FBQUEsVUFDeEI7QUFDQSxnQkFBTSxXQUFXLGNBQWM7QUFDL0IsY0FBSSxDQUFDLFNBQVUsUUFBTztBQUN0QixjQUFJLFFBQVEsU0FBUyxJQUFJLFFBQVE7QUFDakMsY0FBSSxDQUFDLE9BQU87QUFDVixnQkFBSSxlQUFlLElBQUksUUFBUSxFQUFHLFFBQU87QUFDekMsa0JBQU0sVUFBVSxNQUFNLFdBQVcsUUFBUTtBQUN6QyxnQkFBSSxDQUFDLFdBQVcsU0FBVSxRQUFPO0FBQ2pDLG9CQUFRO0FBQUEsVUFDVjtBQUVBLGdCQUFNLE1BQU0sTUFBTSxTQUFTLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3pELGNBQUksU0FBVSxRQUFPO0FBQ3JCLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixrQkFBUSxJQUFJLFVBQVUsR0FBRztBQUN6QixpQkFBTztBQUFBLFFBQ1QsUUFBUTtBQUNOLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixpQkFBTztBQUFBLFFBQ1QsVUFBRTtBQUNBLHlCQUFlLE9BQU8sUUFBUTtBQUFBLFFBQ2hDO0FBQUEsTUFDRixHQUFHO0FBQ0gscUJBQWUsSUFBSSxVQUFVLElBQUk7QUFDakMsYUFBTztBQUFBLElBQ1Q7QUFFQSxhQUFTLFFBQVEsU0FBUyxHQUFTO0FBQ2pDO0FBQ0EsbUJBQWE7QUFDYixzQkFBZ0I7QUFDaEIsVUFBSSxDQUFDLFdBQVk7QUFDakIsWUFBTSxTQUFTO0FBQ2YsbUJBQWE7QUFDYixVQUFJO0FBQ0YsWUFBSSxTQUFTLEtBQUssT0FBTyxPQUFPLEtBQUssS0FBSyx5QkFBeUI7QUFDakUsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixDQUFDO0FBQzFDLGlCQUFPLEtBQUssS0FBSyxpQkFBaUIsT0FBTyxLQUFLLEtBQUssT0FBTyxDQUFDO0FBQzNELGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsR0FBRyxJQUFJLFNBQVMsR0FBSTtBQUM3RCxpQkFBTyxPQUFPLEtBQUssSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUN0QyxPQUFPO0FBQ0wsaUJBQU8sT0FBTyxLQUFLO0FBQUEsUUFDckI7QUFBQSxNQUNGLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUVBLGFBQVMsWUFBWSxLQUFhLE1BQXNCLEtBQW1CO0FBQ3pFLHNCQUFnQjtBQUNoQixXQUFLLGNBQWMsR0FBRyxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQ3ZDLFlBQUksUUFBUSxpQkFBaUIsa0JBQWtCLEtBQUs7QUFDbEQsMEJBQWdCO0FBQUEsUUFDbEI7QUFDQSxZQUFJLFlBQVksUUFBUSxpQkFBaUIsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFNBQVM7QUFDcEU7QUFBQSxRQUNGO0FBQ0EsWUFBSSxJQUFJLFVBQVUsYUFBYTtBQUM3Qix1QkFBYSxFQUFDLEtBQUssS0FBSTtBQUN2QjtBQUFBLFFBQ0Y7QUFDQSxjQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsY0FBTSxPQUFPLElBQUksV0FBVztBQUM1QixjQUFNLFlBQVksUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxlQUFPLFNBQVM7QUFDaEIsZUFBTyxPQUFPLEtBQUssUUFBUTtBQUMzQixlQUFPLFFBQVEsSUFBSTtBQUNuQixhQUFLLFFBQVEsT0FBTztBQUNwQixjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxVQUFVLENBQUM7QUFDM0MsWUFBSSxTQUFTLEtBQUssS0FBSyxLQUFLLHlCQUF5QjtBQUNuRCxnQkFBTSxJQUFJLElBQUk7QUFDZCxlQUFLLEtBQUssaUJBQWlCLEdBQUcsQ0FBQztBQUMvQixlQUFLLEtBQUssd0JBQXdCLFdBQVcsSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUNoRSxPQUFPO0FBQ0wsZUFBSyxLQUFLLFFBQVE7QUFBQSxRQUNwQjtBQUNBLGVBQU8sVUFBVSxNQUFNO0FBQ3JCLGNBQUksWUFBWSxXQUFXLFFBQVE7QUFDakMseUJBQWE7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUNBLGVBQU8sTUFBTTtBQUNiLHFCQUFhLEVBQUMsS0FBSyxRQUFRLEtBQUk7QUFBQSxNQUNqQyxDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsUUFBUSxVQUFrQixPQUF1QixDQUFDLEdBQVM7QUFDbEUsVUFBSSxTQUFVO0FBQ2QsVUFBSSxZQUFZLFFBQVEsWUFBWSxrQkFBa0IsU0FBVTtBQUNoRSxjQUFRLEtBQUssVUFBVSxDQUFDO0FBQ3hCLFlBQU0sTUFBTSxFQUFFO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGFBQWE7QUFDL0MscUJBQWEsRUFBQyxLQUFLLFVBQVUsS0FBSTtBQUNqQztBQUFBLE1BQ0Y7QUFDQSxrQkFBWSxVQUFVLE1BQU0sR0FBRztBQUFBLElBQ2pDO0FBRUEsbUJBQWUsU0FBd0I7QUFDckMsVUFBSSxTQUFVO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFNBQVU7QUFDZixVQUFJLFNBQVMsVUFBVSxhQUFhO0FBQ2xDLFlBQUk7QUFDRixnQkFBTSxTQUFTLE9BQU87QUFBQSxRQUN4QixRQUFRO0FBQ047QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLFVBQUksU0FBUyxVQUFVLFdBQVc7QUFDaEMsY0FBTSxNQUFNO0FBQ1osWUFBSSxjQUFjLENBQUMsVUFBVTtBQUMzQixnQkFBTSxFQUFDLEtBQUssS0FBSSxJQUFJO0FBQ3BCLHVCQUFhO0FBQ2Isc0JBQVksS0FBSyxNQUFNLGFBQWE7QUFBQSxRQUN0QztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsVUFBTSxRQUFRLElBQUksZ0JBQWdCO0FBQ2xDLFVBQU0sTUFBTyxXQUFpQztBQUM5QyxRQUFJLEtBQUssa0JBQWtCO0FBQ3pCLFlBQU0sWUFBWSxNQUFNO0FBQ3RCLGFBQUssT0FBTztBQUFBLE1BQ2Q7QUFDQSxVQUFJLGlCQUFpQixlQUFlLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQ3JFLFVBQUksaUJBQWlCLFdBQVcsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFBQSxJQUNuRTtBQUVBLFdBQU87QUFBQSxNQUNMLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBO0FBQUEsTUFDQSxNQUFNLEtBQUssUUFBUTtBQUNqQixZQUFJLFNBQVUsUUFBTyxFQUFDLFFBQVEsQ0FBQyxHQUFHLFFBQVEsT0FBTyxLQUFLLE1BQU0sRUFBQztBQUM3RCxjQUFNLFNBQW1CLENBQUM7QUFDMUIsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sUUFBUTtBQUFBLFVBQ1osT0FBTyxRQUFRLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQyxLQUFLLEdBQUcsTUFBTTtBQUN6QywyQkFBZSxJQUFJLEdBQUc7QUFDdEIsa0JBQU0sUUFBUSxZQUFZO0FBQ3hCLG9CQUFNLFFBQVEsTUFBTSxXQUFXLEdBQUc7QUFDbEMsa0JBQUksQ0FBQyxTQUFTLFVBQVU7QUFDdEIsdUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxjQUNGO0FBQ0Esa0JBQUksS0FBSztBQUNQLG9CQUFJO0FBQ0Ysd0JBQU0sTUFBTSxNQUFNLElBQUksZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDcEQsc0JBQUksVUFBVTtBQUNaLDJCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsa0JBQ0Y7QUFDQSwwQkFBUSxJQUFJLEtBQUssR0FBRztBQUNwQix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGLFFBQVE7QUFDTix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGO0FBQUEsY0FDRjtBQUNBLHVCQUFTLElBQUksS0FBSyxLQUFLO0FBQ3ZCLHFCQUFPLEtBQUssR0FBRztBQUFBLFlBQ2pCLEdBQUc7QUFDSCxrQkFBTSxVQUFVLEtBQUssUUFBUSxNQUFNO0FBQ2pDLGtCQUFJLGFBQWEsSUFBSSxHQUFHLE1BQU0sU0FBUztBQUNyQyw2QkFBYSxPQUFPLEdBQUc7QUFBQSxjQUN6QjtBQUFBLFlBQ0YsQ0FBQztBQUNELHlCQUFhLElBQUksS0FBSyxPQUFPO0FBQzdCLG1CQUFPO0FBQUEsVUFDVCxDQUFDO0FBQUEsUUFDSDtBQUNBLGVBQU8sRUFBQyxRQUFRLE9BQU07QUFBQSxNQUN4QjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxRQUFRLFVBQVUsT0FBTyxDQUFDLEdBQUc7QUFDM0IsWUFBSSxZQUFZLE1BQU87QUFDdkIsY0FBTSxXQUFXLGNBQWM7QUFDL0IsWUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGVBQWUsQ0FBQyxRQUFTO0FBQzdELGNBQU0sU0FBUyxLQUFLLFlBQVk7QUFDaEMsY0FBTSxJQUFJLElBQUk7QUFDZCxjQUFNLE9BQU8sVUFBVSxJQUFJLFFBQVE7QUFDbkMsWUFBSSxTQUFTLEtBQUssU0FBUyxVQUFhLElBQUksT0FBTyxPQUFRO0FBQzNELGtCQUFVLElBQUksVUFBVSxDQUFDO0FBRXpCLGFBQUssY0FBYyxRQUFRLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDNUMsY0FBSSxZQUFZLFNBQVMsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFFBQVM7QUFDdEQsZ0JBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxnQkFBTSxPQUFPLElBQUksV0FBVztBQUM1QixpQkFBTyxTQUFTO0FBQ2hCLGdCQUFNLFdBQVcsS0FBSyxRQUFRO0FBQzlCLGdCQUFNLFNBQVMsS0FBSyxVQUFVO0FBQzlCLGNBQUksT0FBTyxjQUFjO0FBQ3ZCLG1CQUFPLGFBQWEsUUFDbEIsU0FBUyxJQUNMLEtBQUssSUFBSSxNQUFNLFlBQVksS0FBSyxPQUFPLElBQUksSUFBSSxLQUFLLE1BQU0sSUFDMUQ7QUFBQSxVQUNSO0FBQ0EsZUFBSyxLQUFLLFFBQVEsUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxpQkFBTyxRQUFRLElBQUk7QUFDbkIsZUFBSyxRQUFRLE9BQU87QUFDcEIsaUJBQU8sTUFBTTtBQUFBLFFBQ2YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUNiLDRCQUFvQjtBQUNwQixnQkFBUSxRQUFRLElBQUk7QUFDcEIsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQUEsTUFDMUQ7QUFBQSxNQUNBLGFBQWE7QUFDWCw0QkFBb0I7QUFDcEIsZ0JBQVEsQ0FBQztBQUNULGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUN4RCxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQUEsTUFDZixhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFVBQVU7QUFDUixtQkFBVztBQUNYLGdCQUFRO0FBQ1IsY0FBTSxNQUFNO0FBQ1osY0FBTSxVQUFVO0FBQ2hCLGNBQU07QUFDTixxQkFBYTtBQUNiLGtCQUFVO0FBQ1Ysa0JBQVU7QUFDVixhQUFLLFNBQVMsUUFBUSxFQUFFLE1BQU0sTUFBTTtBQUFBLFFBQUMsQ0FBQztBQUFBLE1BQ3hDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQ2piTyxNQUFNLFlBQU4sTUFBZ0I7QUFBQSxJQUNiO0FBQUEsSUFDQSxTQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFFckIsY0FBYztBQUNaLFdBQUssTUFBTSxZQUFZO0FBQUEsUUFDckIsV0FBVztBQUFBLFFBQ1gsV0FBVztBQUFBLFFBQ1gsZ0JBQWdCO0FBQUEsUUFDaEIsb0JBQW9CO0FBQUEsTUFDdEIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVBLE1BQWEsb0JBQW1DO0FBQzlDLFdBQUssSUFBSSxPQUFPO0FBQ2hCLFVBQUksQ0FBQyxLQUFLLFFBQVE7QUFDaEIsYUFBSyxTQUFTO0FBQ2QsY0FBTSxLQUFLLElBQUksS0FBSztBQUFBLFVBQ2xCLEtBQUs7QUFBQSxVQUNMLE1BQU07QUFBQSxVQUNOLFlBQVk7QUFBQSxVQUNaLE9BQU87QUFBQSxVQUNQLE9BQU87QUFBQSxVQUNQLE9BQU87QUFBQSxVQUNQLFNBQVM7QUFBQSxVQUNULFFBQVE7QUFBQSxRQUNWLENBQUM7QUFBQSxNQUNIO0FBQ0EsVUFBSSxDQUFDLEtBQUssWUFBWTtBQUNwQixhQUFLLGFBQWE7QUFDbEIsYUFBSyxJQUFJLFFBQVEsT0FBTyxFQUFFLE1BQU0sTUFBTSxRQUFRLE1BQU0sUUFBUSxJQUFJLENBQUM7QUFBQSxNQUNuRTtBQUFBLElBQ0Y7QUFBQSxJQUVPLEtBQUssS0FBYSxPQUFPLEdBQVM7QUFDdkMsV0FBSyxJQUFJLFFBQVEsS0FBSyxFQUFFLE1BQU0sUUFBUSxLQUFLLENBQUM7QUFBQSxJQUM5QztBQUFBLElBRU8sYUFBc0I7QUFDM0IsWUFBTSxRQUFRLEtBQUssSUFBSSxXQUFXO0FBQ2xDLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxVQUFtQjtBQUN4QixhQUFPLEtBQUssSUFBSSxRQUFRO0FBQUEsSUFDMUI7QUFBQSxFQUNGOzs7QUNyRE8sTUFBTSxZQUFOLE1BQWdCO0FBQUEsSUFDYjtBQUFBLElBQ0E7QUFBQSxJQUVBLGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxTQUFTLFNBQVMsZUFBZSxTQUFTO0FBQUEsSUFDMUMsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsZ0JBQWdCLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN4RCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFFOUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxnQkFBZ0IsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLElBQ3pELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN2RCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN2RCxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN2RCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLGdCQUFnQixTQUFTLGVBQWUsaUJBQWlCO0FBQUEsSUFDekQsZUFBZSxTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFFdkQsZUFBOEI7QUFBQSxJQUM5QixlQUFtRTtBQUFBLElBQ25FLGVBQWdDO0FBQUEsSUFDaEMsbUJBQW1CO0FBQUEsSUFFM0IsWUFBWSxLQUF5QixPQUFrQjtBQUNyRCxXQUFLLE1BQU07QUFDWCxXQUFLLFFBQVE7QUFFYixXQUFLLGFBQWEsaUJBQWlCLFNBQVMsTUFBTTtBQUNoRCxhQUFLLEtBQUssTUFBTSxrQkFBa0I7QUFDbEMsYUFBSyxNQUFNLEtBQUssWUFBWTtBQUM1QixhQUFLLElBQUksbUJBQW1CO0FBQUEsTUFDOUIsQ0FBQztBQUVELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGFBQUssS0FBSyxNQUFNLGtCQUFrQjtBQUNsQyxjQUFNLFFBQVEsS0FBSyxNQUFNLFdBQVc7QUFDcEMsYUFBSyxRQUFRLGNBQWMsUUFBUSxlQUFlO0FBQUEsTUFDcEQsQ0FBQztBQUVELFdBQUssY0FBYyxpQkFBaUIsU0FBUyxNQUFNO0FBQ2pELGFBQUssTUFBTSxLQUFLLE9BQU87QUFDdkIsYUFBSyxXQUFXO0FBQUEsTUFDbEIsQ0FBQztBQUVELFdBQUssY0FBYyxpQkFBaUIsU0FBUyxDQUFDLE1BQU07QUFDbEQsWUFBSSxFQUFFLFdBQVcsS0FBSyxrQkFBa0IsS0FBSyxpQkFBaUIsWUFBWSxLQUFLLGlCQUFpQixVQUFVO0FBQ3hHLGVBQUssV0FBVztBQUFBLFFBQ2xCO0FBQUEsTUFDRixDQUFDO0FBRUQsV0FBSyxJQUFJLEdBQUcsaUJBQWlCLE1BQU0sS0FBSyxPQUFPLENBQUM7QUFDaEQsV0FBSyxJQUFJLEdBQUcsU0FBUyxDQUFDLFFBQWdCLEtBQUssVUFBVSxHQUFHLENBQUM7QUFDekQsV0FBSyxJQUFJLEdBQUcsZ0JBQWdCLENBQUMsT0FBb0IsS0FBSyxlQUFlLEVBQUUsQ0FBQztBQUN4RSxXQUFLLElBQUksR0FBRyxnQkFBZ0IsTUFBTTtBQUNoQyxZQUFJLEtBQUssaUJBQWlCLFFBQVMsTUFBSyxXQUFXO0FBQUEsTUFDckQsQ0FBQztBQUNELFdBQUssSUFBSSxHQUFHLFlBQVksTUFBTSxLQUFLLGtCQUFrQixDQUFDO0FBQ3RELFdBQUssSUFBSSxHQUFHLE9BQU8sQ0FBQyxRQUFhLEtBQUssTUFBTSxLQUFLLEdBQUcsQ0FBQztBQUVyRCxXQUFLLFFBQVEsY0FBYyxLQUFLLE1BQU0sUUFBUSxJQUFJLGVBQWU7QUFDakUsV0FBSyxPQUFPO0FBQUEsSUFDZDtBQUFBLElBRU8sVUFBVSxLQUFtQjtBQUNsQyxXQUFLLFlBQVksY0FBYztBQUMvQixXQUFLLFlBQVksVUFBVSxJQUFJLFNBQVM7QUFDeEMsVUFBSSxLQUFLLGlCQUFpQixNQUFNO0FBQzlCLGVBQU8sYUFBYSxLQUFLLFlBQVk7QUFBQSxNQUN2QztBQUNBLFdBQUssZUFBZSxPQUFPLFdBQVcsTUFBTTtBQUMxQyxhQUFLLFlBQVksVUFBVSxPQUFPLFNBQVM7QUFBQSxNQUM3QyxHQUFHLElBQUk7QUFBQSxJQUNUO0FBQUEsSUFFTyxTQUFlO0FBQ3BCLFlBQU0sSUFBSSxLQUFLLElBQUk7QUFDbkIsWUFBTSxVQUFVLEtBQUssSUFBSSxXQUFXO0FBRXBDLFdBQUssYUFBYSxVQUFVLE9BQU8sVUFBVSxDQUFDLE9BQU87QUFDckQsV0FBSyxPQUFPLFVBQVUsT0FBTyxVQUFVLE9BQU87QUFDOUMsV0FBSyxVQUFVLFVBQVUsT0FBTyxVQUFVLFdBQVcsRUFBRSxhQUFhLEtBQUssSUFBSSxXQUFXLFVBQVU7QUFFbEcsVUFBSSxFQUFFLGFBQWEsRUFBRSxhQUFhO0FBQ2hDLGFBQUssYUFBYSxjQUFjLHNCQUFzQixPQUFPLEVBQUUsWUFBWSxJQUFJLEVBQUUsSUFBSSxXQUFNLE9BQU8sRUFBRSxZQUFZLEVBQUUsRUFBRSxJQUFJLEtBQUssRUFBRSxZQUFZLFNBQVM7QUFDcEosYUFBSyxhQUFhLFVBQVUsSUFBSSxTQUFTO0FBQUEsTUFDM0MsT0FBTztBQUNMLGFBQUssYUFBYSxVQUFVLE9BQU8sU0FBUztBQUFBLE1BQzlDO0FBRUEsWUFBTSxPQUFPLEtBQUssSUFBSSxRQUFRO0FBQzlCLFlBQU0sUUFBUSxLQUFLLElBQUksdUJBQXVCO0FBQzlDLFlBQU0sYUFBYSxLQUFLLElBQUksYUFBYTtBQUN6QyxZQUFNLE9BQU8sT0FBTyxFQUFFLFdBQVc7QUFFakMsV0FBSyxTQUFTLGNBQWMsR0FBRyxFQUFFLElBQUk7QUFDckMsV0FBSyxVQUFVLGNBQWMsR0FBRyxFQUFFLEtBQUssTUFBTSxFQUFFLFFBQVE7QUFDdkQsV0FBSyxjQUFjLFVBQVUsT0FBTyxVQUFVLEVBQUUsU0FBUyxDQUFDO0FBQzFELFdBQUssY0FBYyxVQUFVLE9BQU8sUUFBUSxFQUFFLFFBQVEsS0FBSyxFQUFFLFNBQVMsQ0FBQztBQUV2RSxXQUFLLFNBQVMsY0FBYyxHQUFHLElBQUksSUFBSSxLQUFLLEtBQUssRUFBRSxNQUFNLFdBQVcsYUFBYSxjQUFjLEVBQUU7QUFDakcsV0FBSyxhQUFhLFVBQVUsT0FBTyxRQUFRLFVBQVU7QUFFckQsV0FBSyxRQUFRLGNBQWMsT0FBTyxFQUFFLEdBQUc7QUFDdkMsV0FBSyxZQUFZLGNBQWMsR0FBRyxFQUFFLGFBQWE7QUFDakQsV0FBSyxTQUFTLGNBQWMsS0FBSztBQUVqQyxXQUFLLGFBQWEsY0FBYyxHQUFHLEtBQUssSUFBSSxXQUFNLEtBQUssTUFBTTtBQUM3RCxZQUFNLFdBQVcsRUFBRSxZQUFZLEVBQUUsV0FBVztBQUM1QyxXQUFLLGFBQWEsY0FBYyxXQUM1QixnQkFBZ0IsWUFBWSxRQUFRLEVBQUUsSUFBSSxzQkFDMUMsS0FBSztBQUdULFdBQUssV0FBVyxZQUFZO0FBQzVCLFlBQU0sU0FBUyxLQUFLLElBQUksa0JBQWtCO0FBQzFDLGlCQUFXLEtBQUssUUFBUTtBQUN0QixjQUFNLE1BQU0sS0FBSyxJQUFJLGNBQWMsR0FBRyxLQUFLO0FBQzNDLGNBQU0sTUFBTSxTQUFTLGNBQWMsUUFBUTtBQUMzQyxZQUFJLFlBQVk7QUFDaEIsWUFBSSxZQUFZO0FBQUEsZ0RBQ3FCLE9BQU8sRUFBRSxFQUFFLEVBQUUsSUFBSTtBQUFBLCtCQUM3QixFQUFFLFNBQVMsV0FBTSxJQUFJLElBQUksWUFBTyxJQUFJLFVBQVU7QUFBQTtBQUV2RSxZQUFJLGlCQUFpQixTQUFTLE1BQU07QUFDbEMsZUFBSyxNQUFNLEtBQUssT0FBTztBQUN2QixlQUFLLGVBQWUsQ0FBQztBQUFBLFFBQ3ZCLENBQUM7QUFDRCxhQUFLLFdBQVcsWUFBWSxHQUFHO0FBQUEsTUFDakM7QUFHQSxVQUFJLEtBQUssaUJBQWlCLFVBQVU7QUFDbEMsYUFBSyxxQkFBcUI7QUFBQSxNQUM1QixXQUFXLEtBQUssaUJBQWlCLFdBQVcsS0FBSyxjQUFjO0FBQzdELGFBQUssb0JBQW9CLEtBQUssWUFBWTtBQUFBLE1BQzVDO0FBQUEsSUFDRjtBQUFBLElBRU8sYUFBbUI7QUFDeEIsVUFBSSxLQUFLLElBQUksV0FBVyxhQUFhLEtBQUssSUFBSSxNQUFNLGFBQWEsS0FBSyxJQUFJLFlBQWE7QUFDdkYsV0FBSyxZQUFZLFVBQVUsT0FBTyxTQUFTO0FBQzNDLFdBQUssZUFBZTtBQUNwQixXQUFLLGNBQWMsVUFBVSxPQUFPLFFBQVE7QUFDNUMsV0FBSyxxQkFBcUI7QUFBQSxJQUM1QjtBQUFBLElBRU8sZ0JBQWdCLFlBQTBCO0FBQy9DLFVBQUksS0FBSyxJQUFJLFdBQVcsYUFBYSxLQUFLLElBQUksTUFBTSxhQUFhLEtBQUssSUFBSSxZQUFhO0FBQ3ZGLFlBQU0sU0FBUyxLQUFLLElBQUksa0JBQWtCO0FBQzFDLFlBQU0sUUFBUSxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxVQUFVO0FBQ3BELFVBQUksT0FBTztBQUNULGFBQUssZUFBZSxLQUFLO0FBQUEsTUFDM0IsV0FBVyxlQUFlLEtBQUssSUFBSSxNQUFNLGFBQWE7QUFDcEQsYUFBSyxXQUFXO0FBQUEsTUFDbEIsT0FBTztBQUNMLGFBQUssVUFBVSxTQUFTLE9BQU8sVUFBVSxFQUFFLElBQUksdUNBQXVDO0FBQUEsTUFDeEY7QUFBQSxJQUNGO0FBQUEsSUFFTyxlQUFlLE9BQXVCO0FBQzNDLFdBQUssWUFBWSxVQUFVLE9BQU8sU0FBUztBQUMzQyxXQUFLLGVBQWU7QUFDcEIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssY0FBYyxVQUFVLE9BQU8sUUFBUTtBQUM1QyxXQUFLLG9CQUFvQixLQUFLO0FBQUEsSUFDaEM7QUFBQSxJQUVPLGFBQW1CO0FBQ3hCLFdBQUssZUFBZTtBQUNwQixXQUFLLGVBQWU7QUFDcEIsV0FBSyxjQUFjLFVBQVUsSUFBSSxRQUFRO0FBQUEsSUFDM0M7QUFBQSxJQUVRLHVCQUE2QjtBQUNuQyxZQUFNLElBQUksS0FBSyxJQUFJO0FBQ25CLFlBQU0sT0FBTyxPQUFPLEVBQUUsV0FBVztBQUNqQyxZQUFNLFdBQVcsRUFBRSxZQUFZLEVBQUUsV0FBVztBQUM1QyxZQUFNLE9BQU8sS0FBSyxJQUFJLFFBQVE7QUFDOUIsWUFBTSxRQUFRLEtBQUssSUFBSSx1QkFBdUI7QUFDOUMsWUFBTSxTQUFTLEtBQUssSUFBSSxlQUFlO0FBQ3ZDLFlBQU0sY0FBYyxFQUFFLFdBQVcsRUFBRTtBQUNuQyxZQUFNLFdBQVcsY0FBYyxLQUFLO0FBRXBDLFdBQUssU0FBUyxZQUFZO0FBQUE7QUFBQTtBQUFBLGdCQUdkLEtBQUssSUFBSTtBQUFBLGtDQUNTLEtBQUssTUFBTSxpQkFBWSxFQUFFLElBQUksa0JBQWEsSUFBSSxJQUFJLEtBQUssU0FBUyxNQUFNO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxVQU05RixXQUNJLGdEQUEyQyxZQUFZLFFBQVEsRUFBRSxJQUFJLHVDQUFvQyxLQUFLLElBQUksWUFDbEgsRUFDTjtBQUFBO0FBQUE7QUFBQSxrQ0FHMEIsS0FBSyxnQkFBZ0I7QUFBQSw2REFDTSxlQUFlLEtBQUssRUFBRSxPQUFPLEtBQUssbUJBQW1CLGFBQWEsRUFBRTtBQUFBLDhEQUNuRSxlQUFlLEtBQUssRUFBRSxPQUFPLEtBQUssbUJBQW1CLGFBQWEsRUFBRSxnQkFBZ0IsUUFBUTtBQUFBO0FBQUE7QUFBQTtBQUFBLDJEQUkvRixFQUFFLFVBQVUsS0FBSyxFQUFFLE9BQU8sS0FBSyxZQUFZLGFBQWEsRUFBRSxnQkFBZ0IsS0FBSyxTQUFTO0FBQUE7QUFBQTtBQUFBLFVBSXpJLEtBQUssSUFBSSxhQUFhLElBQ2xCLHNEQUFpRCxJQUFJLElBQUksS0FBSyxtRkFDOUQsRUFDTjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBU0osWUFBTSxPQUFPLEtBQUssU0FBUyxjQUFjLG9CQUFvQjtBQUM3RCxpQkFBVyxNQUFNLGlCQUFpQjtBQUNoQyxjQUFNLE1BQU0sWUFBWSxFQUFFO0FBQzFCLGNBQU0sT0FBTyxLQUFLLElBQUksU0FBUyxFQUFFLGFBQWEsSUFBSSxLQUFLO0FBQ3ZELGNBQU0sUUFBUSxLQUFLLElBQUksU0FBUyxFQUFFLGFBQWEsSUFBSSxNQUFNO0FBQ3pELGNBQU0sTUFBTSxFQUFFLE1BQU0sRUFBRTtBQUN0QixjQUFNLE9BQU8sS0FBSyxpQkFBaUIsRUFBRTtBQUNyQyxjQUFNLFNBQVMsYUFBYTtBQUU1QixZQUFJLFlBQVk7QUFDaEIsWUFBSSxPQUFRLGNBQWE7QUFBQSxpQkFDaEIsUUFBUSxLQUFNLGNBQWE7QUFBQSxpQkFDM0IsUUFBUSxLQUFNLGNBQWE7QUFDcEMsWUFBSSxJQUFJLGFBQWMsY0FBYTtBQUVuQyxjQUFNLE9BQU8sU0FBUyxjQUFjLEtBQUs7QUFDekMsYUFBSyxZQUFZLFlBQVksU0FBUyxVQUFVLEVBQUU7QUFDbEQsYUFBSyxZQUFZO0FBQUEsMkNBQ29CLElBQUksSUFBSSxVQUFVLElBQUksSUFBSTtBQUFBO0FBQUE7QUFBQSxzQ0FHL0IsSUFBSSxJQUFJO0FBQUEsY0FDaEMsU0FBUztBQUFBO0FBQUEsZ0RBRXlCLElBQUksbUNBQThCLEtBQUsseUJBQW9CLElBQUksTUFBTTtBQUFBLDJEQUMxRCxJQUFJLFNBQVM7QUFBQTtBQUFBO0FBQUE7QUFBQSxpREFJdkIsRUFBRSxLQUFLLE9BQU8sSUFBSSxhQUFhLEVBQUU7QUFBQSxzQ0FDNUMsR0FBRztBQUFBLGdEQUNPLEVBQUUsS0FBSyxFQUFFLE9BQU8sUUFBUSxPQUFPLElBQUksU0FBUyxTQUFTLGFBQWEsRUFBRTtBQUFBO0FBQUEsWUFFeEcsTUFBTSxJQUFJLCtGQUErRixFQUFFLHdCQUF3QixFQUFFO0FBQUE7QUFBQTtBQUczSSxhQUFLLFlBQVksSUFBSTtBQUFBLE1BQ3ZCO0FBRUEsV0FBSyxTQUFTLGNBQWMsa0JBQWtCLEdBQUcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLFdBQVcsQ0FBQztBQUNsRyxXQUFLLFNBQVMsY0FBYyxpQkFBaUIsR0FBRyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssV0FBVyxDQUFDO0FBQ2pHLFdBQUssU0FBUyxjQUFjLGNBQWMsR0FBRyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssSUFBSSxZQUFZLENBQUMsQ0FBQztBQUNwRyxXQUFLLFNBQVMsY0FBYyxpQkFBaUIsR0FBRyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssSUFBSSxZQUFZLENBQUM7QUFDdEcsV0FBSyxTQUFTLGNBQWMsaUJBQWlCLEdBQUcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLElBQUksVUFBVSxDQUFDO0FBRXBHLFdBQUssU0FBUyxpQkFBaUIsWUFBWSxFQUFFLFFBQVEsQ0FBQyxPQUFPO0FBQzNELFdBQUcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLElBQUksUUFBUSxHQUFHLGFBQWEsVUFBVSxDQUFRLENBQUM7QUFBQSxNQUN6RixDQUFDO0FBQ0QsV0FBSyxTQUFTLGlCQUFpQixhQUFhLEVBQUUsUUFBUSxDQUFDLE9BQU87QUFDNUQsV0FBRyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssSUFBSSxTQUFTLEdBQUcsYUFBYSxXQUFXLENBQVEsQ0FBQztBQUFBLE1BQzNGLENBQUM7QUFDRCxXQUFLLFNBQVMsaUJBQWlCLGdCQUFnQixFQUFFLFFBQVEsQ0FBQyxPQUFPO0FBQy9ELFdBQUcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLElBQUksY0FBYyxHQUFHLGFBQWEsY0FBYyxDQUFRLENBQUM7QUFBQSxNQUNuRyxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsb0JBQW9CLE9BQXVCO0FBQ2pELFlBQU0sSUFBSSxLQUFLLElBQUk7QUFDbkIsWUFBTSxNQUFNLEtBQUssSUFBSSxjQUFjLE9BQU8sS0FBSyxnQkFBZ0I7QUFDL0QsWUFBTSxPQUFPLE9BQU8sTUFBTSxFQUFFO0FBQzVCLFlBQU0saUJBQWlCLEVBQUUsUUFBUSxNQUFNO0FBQ3ZDLFlBQU0sYUFBYSxFQUFFLFNBQVMsSUFBSTtBQUVsQyxXQUFLLFNBQVMsWUFBWTtBQUFBO0FBQUE7QUFBQSxrQ0FHSSxPQUFPLE1BQU0sSUFBSSxFQUFFLElBQUksV0FBTSxLQUFLLElBQUk7QUFBQSxrQ0FDdEMsTUFBTSxTQUFTLFdBQU0sTUFBTSxLQUFLO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSw0REFLTixNQUFNLFdBQVc7QUFBQTtBQUFBO0FBQUE7QUFBQSw2QkFJaEQsSUFBSSxJQUFJO0FBQUE7QUFBQTtBQUFBO0FBQUEsMENBSUssYUFBYSxZQUFZLFNBQVMsTUFBTSxJQUFJLFVBQVUsTUFBTSxFQUFFLEtBQUs7QUFBQTtBQUFBO0FBQUE7QUFBQSw2QkFJaEYsS0FBSyxNQUFNLElBQUksYUFBYSxHQUFHLENBQUM7QUFBQTtBQUFBO0FBQUE7QUFBQSw2QkFJaEMsS0FBSyxNQUFNLElBQUksWUFBWSxHQUFHLENBQUM7QUFBQTtBQUFBO0FBQUEsVUFJbEQsSUFBSSxhQUNBLDBEQUFxRCxJQUFJLGFBQWEsb0VBQ3RFLEVBQ047QUFBQSxVQUVFLGFBQ0ksK0RBQTBELEVBQUUsS0FBSyxxR0FDakUsRUFDTjtBQUFBO0FBQUE7QUFBQSxvRkFHNEUsTUFBTSxTQUFTO0FBQUEsb0dBQ0MsTUFBTSxJQUFJO0FBQUE7QUFBQSwyQkFFbkYsS0FBSyxtQkFBbUIsZ0JBQWdCLGVBQWUsMkJBQTJCLENBQUMsa0JBQWtCLENBQUMsS0FBSyxtQkFBbUIsYUFBYSxFQUFFO0FBQUEsY0FDMUosS0FBSyxtQkFBbUIsdUJBQWtCLGVBQWUsTUFBTSxTQUFTLElBQUk7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsdUVBTW5CLEtBQUssSUFBSTtBQUFBO0FBQUE7QUFJNUUsV0FBSyxTQUFTLGNBQWMsa0JBQWtCLEdBQUcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLFdBQVcsQ0FBQztBQUNsRyxXQUFLLFNBQVMsY0FBYyxtQkFBbUIsR0FBRyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssV0FBVyxDQUFDO0FBQ25HLFdBQUssU0FBUyxjQUFjLG1CQUFtQixHQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDaEYsYUFBSyxNQUFNLEtBQUssT0FBTztBQUN2QixhQUFLLG1CQUFtQixDQUFDLEtBQUs7QUFDOUIsYUFBSyxvQkFBb0IsS0FBSztBQUFBLE1BQ2hDLENBQUM7QUFDRCxXQUFLLFNBQVMsY0FBYyxtQkFBbUIsR0FBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ2hGLGNBQU0sS0FBSyxLQUFLLElBQUksV0FBVyxNQUFNLElBQUksS0FBSyxnQkFBZ0I7QUFDOUQsWUFBSSxHQUFJLE1BQUssV0FBVztBQUFBLE1BQzFCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxlQUFlLElBQXVCO0FBQzVDLFdBQUssZUFBZTtBQUNwQixXQUFLLGNBQWMsVUFBVSxPQUFPLFFBQVE7QUFFNUMsV0FBSyxTQUFTLFlBQVk7QUFBQTtBQUFBO0FBQUEsZ0JBR2QsR0FBRyxLQUFLO0FBQUEsa0NBQ1UsR0FBRyxNQUFNO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSw2Q0FLRSxHQUFHLFlBQVksbUNBQW1DO0FBQUEsa0NBQzdELEdBQUcsSUFBSTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBTXJDLFlBQU0sT0FBTyxLQUFLLFNBQVMsY0FBYyxxQkFBcUI7QUFDOUQsaUJBQVcsTUFBTSxHQUFHLFNBQVM7QUFDM0IsY0FBTSxNQUFNLFNBQVMsY0FBYyxRQUFRO0FBQzNDLFlBQUksWUFBWTtBQUNoQixZQUFJLFdBQVcsQ0FBQyxDQUFDLEdBQUc7QUFDcEIsWUFBSSxZQUFZO0FBQUE7QUFBQSxvQkFFRixHQUFHLEtBQUs7QUFBQSxrQkFDVixHQUFHLE1BQU07QUFBQTtBQUFBO0FBR3JCLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxlQUFLLE1BQU0sS0FBSyxPQUFPO0FBQ3ZCLGVBQUssSUFBSSxtQkFBbUIsR0FBRyxFQUFFO0FBQUEsUUFDbkMsQ0FBQztBQUNELGFBQUssWUFBWSxHQUFHO0FBQUEsTUFDdEI7QUFBQSxJQUNGO0FBQUEsSUFFUSxvQkFBMEI7QUFDaEMsWUFBTSxJQUFJLEtBQUssSUFBSTtBQUNuQixXQUFLLGVBQWU7QUFDcEIsV0FBSyxjQUFjLFVBQVUsT0FBTyxRQUFRO0FBRTVDLFlBQU0sUUFBUSxFQUFFLFlBQVk7QUFDNUIsWUFBTSxPQUNKLEVBQUUsZUFBZSxNQUNiLDZCQUNBLEVBQUUsZUFBZSxNQUNmLDZCQUNBO0FBRVIsV0FBSyxTQUFTLFlBQVk7QUFBQTtBQUFBO0FBQUEsZ0JBR2QsUUFBUSw2QkFBNkIsOEJBQThCO0FBQUEsa0NBQ2pELFFBQVEsZUFBZSxJQUFJLEtBQUssdUNBQXVDO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsY0FRM0YsUUFDSSw0RUFBNEUsRUFBRSxHQUFHLGlIQUNqRixFQUFFLFlBQ1I7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsNkJBTWlCLEVBQUUsSUFBSTtBQUFBO0FBQUE7QUFBQTtBQUFBLDZCQUlOLEVBQUUsYUFBYTtBQUFBO0FBQUE7QUFBQTtBQUFBLDZCQUlmLEVBQUUsR0FBRztBQUFBO0FBQUE7QUFBQTtBQUFBLG9EQUlrQixFQUFFLFdBQVc7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLHNGQUtxQixFQUFFLGNBQWMsSUFBSSxDQUFDLE9BQU8sT0FBTyxFQUFFLEVBQUUsSUFBSSxFQUFFLEtBQUssVUFBSyxDQUFDO0FBQUEsMERBQ3BGLFFBQVEsNEJBQTRCLGtCQUFrQjtBQUFBO0FBQUE7QUFJNUcsV0FBSyxTQUFTLGNBQWMsaUJBQWlCLEdBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUM5RSxhQUFLLE1BQU0sS0FBSyxZQUFZO0FBQzVCLGFBQUssV0FBVztBQUNoQixhQUFLLElBQUksbUJBQW1CO0FBQUEsTUFDOUIsQ0FBQztBQUFBLElBQ0g7QUFBQSxFQUNGOzs7QUNuZEEsc0JBQW1CO0FBZVosTUFBTSxXQUFOLGNBQXVCLGNBQUFDLFFBQU8sTUFBTTtBQUFBLElBQ2pDO0FBQUEsSUFDQTtBQUFBLElBRUE7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0EsWUFBeUMsb0JBQUksSUFBSTtBQUFBLElBQ2pEO0FBQUEsSUFDQTtBQUFBLElBRUEsVUFBVSxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLElBQ3hDLFlBQVk7QUFBQSxJQUNaLGNBQWM7QUFBQSxJQUNkLGNBQWM7QUFBQSxJQUNkLGtCQUF3QztBQUFBLElBRWhELGNBQWM7QUFDWixZQUFNLEVBQUUsS0FBSyxXQUFXLENBQUM7QUFBQSxJQUMzQjtBQUFBLElBRU8saUJBQWlCLEtBQXlCLGFBQTZDO0FBQzVGLFdBQUssTUFBTTtBQUNYLFdBQUssY0FBYztBQUFBLElBQ3JCO0FBQUEsSUFFTyxVQUFnQjtBQUNyQixXQUFLLEtBQUssTUFBTSxpQkFBaUIsc0NBQXNDO0FBQ3ZFLFdBQUssS0FBSyxNQUFNLGNBQWMsK0JBQStCO0FBQzdELFdBQUssS0FBSyxNQUFNLGlCQUFpQixrQ0FBa0M7QUFDbkUsV0FBSyxLQUFLLE1BQU0sb0JBQW9CLGlDQUFpQztBQUdyRSxXQUFLLEtBQUssS0FBSyxxQkFBcUIsK0JBQStCO0FBQ25FLFdBQUssS0FBSyxLQUFLLHFCQUFxQiwrQkFBK0I7QUFBQSxJQUNyRTtBQUFBLElBRU8sU0FBZTtBQUNwQixXQUFLLFVBQVUsTUFBTTtBQUNyQixXQUFLLGtCQUFrQjtBQUd2QixVQUFJLENBQUMsS0FBSyxTQUFTLE9BQU8sV0FBVyxHQUFHO0FBQ3RDLGNBQU0sSUFBSSxLQUFLLElBQUksU0FBUztBQUM1QixVQUFFLFVBQVUsVUFBVSxJQUFJO0FBQzFCLFVBQUUsV0FBVyxHQUFHLEdBQUcsQ0FBQztBQUNwQixVQUFFLGdCQUFnQixhQUFhLElBQUksRUFBRTtBQUNyQyxVQUFFLFFBQVE7QUFBQSxNQUNaO0FBRUEsV0FBSyxXQUFXLEtBQUssSUFBSSxNQUFNLEdBQUcsR0FBRyxlQUFlLEVBQUUsVUFBVSxHQUFHLENBQUM7QUFDcEUsV0FBSyxnQkFBZ0IsS0FBSyxJQUFJLFNBQVM7QUFDdkMsV0FBSyxzQkFBc0IsS0FBSyxJQUFJLFNBQVM7QUFHN0MsTUFBQyxPQUFPLEtBQUssTUFBTSxFQUFlLFFBQVEsQ0FBQyxXQUFXO0FBQ3BELGNBQU0sTUFBTSxPQUFPLE1BQU07QUFDekIsY0FBTSxZQUFZLEtBQUssSUFBSSxVQUFVLEdBQUcsQ0FBQztBQUN6QyxjQUFNLE9BQU8sS0FBSyxJQUFJLFNBQVM7QUFDL0IsY0FBTSxTQUFTLEtBQUssSUFBSSxNQUFNLEdBQUcsR0FBRyxJQUFJLFNBQVMsRUFBRSxVQUFVLEtBQUssR0FBRztBQUNyRSxlQUFPLFNBQVMsSUFBSTtBQUVwQixjQUFNLFVBQVUsS0FBSyxJQUFJLFNBQVM7QUFDbEMsY0FBTSxRQUFRLEtBQUssSUFDaEIsS0FBSyxHQUFHLElBQUksSUFBSSxNQUFNO0FBQUEsVUFDckIsWUFBWTtBQUFBLFVBQ1osVUFBVTtBQUFBLFVBQ1YsV0FBVztBQUFBLFVBQ1gsT0FBTztBQUFBLFFBQ1QsQ0FBQyxFQUNBLFVBQVUsS0FBSyxHQUFHO0FBRXJCLGNBQU0sV0FBVyxLQUFLLElBQ25CLEtBQUssSUFBSSxLQUFLLGdCQUFRO0FBQUEsVUFDckIsWUFBWTtBQUFBLFVBQ1osVUFBVTtBQUFBLFVBQ1YsV0FBVztBQUFBLFVBQ1gsT0FBTztBQUFBLFVBQ1AsaUJBQWlCO0FBQUEsVUFDakIsU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxRQUN4QixDQUFDLEVBQ0EsVUFBVSxLQUFLLEdBQUcsRUFDbEIsV0FBVyxLQUFLO0FBRW5CLGtCQUFVLElBQUksQ0FBQyxNQUFNLFFBQVEsU0FBUyxPQUFPLFFBQVEsQ0FBQztBQUN0RCxrQkFBVSxTQUFTLENBQUM7QUFFcEIsZUFBTyxlQUFlLEVBQUUsZUFBZSxLQUFLLENBQUM7QUFDN0MsZUFBTyxHQUFHLGVBQWUsTUFBTTtBQUM3QixjQUFJLEtBQUssWUFBYSxNQUFLLFlBQVksTUFBTTtBQUFBLFFBQy9DLENBQUM7QUFDRCxlQUFPLEdBQUcsZUFBZSxNQUFNO0FBQzdCLGVBQUssT0FBTyxJQUFJLEVBQUUsU0FBUyxRQUFRLE9BQU8sTUFBTSxVQUFVLEtBQUssTUFBTSxlQUFlLENBQUM7QUFBQSxRQUN2RixDQUFDO0FBQ0QsZUFBTyxHQUFHLGNBQWMsTUFBTTtBQUM1QixlQUFLLE9BQU8sSUFBSSxFQUFFLFNBQVMsUUFBUSxPQUFPLE1BQU0sVUFBVSxLQUFLLE1BQU0sZUFBZSxDQUFDO0FBQUEsUUFDdkYsQ0FBQztBQUVELGFBQUssVUFBVSxJQUFJLFFBQVEsRUFBRSxJQUFJLFFBQVEsV0FBVyxRQUFRLE1BQU0sU0FBUyxPQUFPLFNBQVMsQ0FBQztBQUFBLE1BQzlGLENBQUM7QUFHRCxXQUFLLGNBQWMsS0FBSyxJQUFJLFVBQVUsR0FBRyxHQUFHLGFBQWE7QUFBQSxRQUN2RCxPQUFPLEVBQUUsS0FBSyxHQUFHLEtBQUssR0FBRztBQUFBLFFBQ3pCLE9BQU8sRUFBRSxPQUFPLEtBQUssS0FBSyxFQUFFO0FBQUEsUUFDNUIsT0FBTyxFQUFFLE9BQU8sTUFBTSxLQUFLLEVBQUU7QUFBQSxRQUM3QixVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWCxVQUFVO0FBQUEsTUFDWixDQUFDO0FBQ0QsV0FBSyxZQUFZLFNBQVMsQ0FBQztBQUczQixXQUFLLGNBQWMsS0FBSyxNQUFNLE9BQU8sY0FBYyxLQUFLLEtBQUssU0FBUyxPQUFPLG9CQUFvQjtBQUNqRyxXQUFLLGNBQWMsS0FBSyxNQUFNLE9BQU8sY0FBYyxLQUFLLEtBQUssU0FBUyxPQUFPLG9CQUFvQjtBQUVqRyxZQUFNLFVBQVUsS0FBSyxjQUNqQix1QkFDQSxLQUFLLGNBQ0gsdUJBQ0E7QUFFTixXQUFLLGdCQUFnQixLQUFLLElBQUksT0FBTyxHQUFHLEdBQUcsT0FBTyxFQUFFLFNBQVMsRUFBRTtBQUMvRCxXQUFLLHNCQUFzQixNQUFNO0FBR2pDLFdBQUssVUFBVSxLQUFLLE1BQU0sT0FBTyxLQUFLLE1BQU0sTUFBTTtBQUNsRCxZQUFNLFdBQVcsQ0FBQyxhQUFrQztBQUNsRCxhQUFLLFVBQVUsU0FBUyxPQUFPLFNBQVMsTUFBTTtBQUFBLE1BQ2hEO0FBQ0EsV0FBSyxNQUFNLEdBQUcsVUFBVSxRQUFRO0FBRWhDLFlBQU0saUJBQWlCLE1BQU07QUFDM0IsYUFBSyxtQkFBbUI7QUFDeEIsYUFBSyxXQUFXO0FBQUEsTUFDbEI7QUFDQSxXQUFLLElBQUksR0FBRyxpQkFBaUIsY0FBYztBQUUzQyxXQUFLLE9BQU8sS0FBSyxZQUFZLE1BQU07QUFDakMsYUFBSyxNQUFNLElBQUksVUFBVSxRQUFRO0FBQ2pDLGFBQUssSUFBSSxJQUFJLGlCQUFpQixjQUFjO0FBQUEsTUFDOUMsQ0FBQztBQUVELFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssV0FBVztBQUFBLElBQ2xCO0FBQUEsSUFFUSxzQkFBc0IsTUFBNkI7QUFDekQsVUFBSSxLQUFLLG9CQUFvQixLQUFNO0FBQ25DLFdBQUssa0JBQWtCO0FBRXZCLFVBQUksU0FBUyxVQUFVLEtBQUssYUFBYTtBQUN2QyxjQUFNLE9BQU8sS0FBSyxNQUFNLEtBQUssSUFBSSxxQkFBcUI7QUFDdEQsY0FBTSxTQUFTLE1BQU0sVUFBVSxDQUFDLEtBQUssSUFBSTtBQUN6QyxhQUFLLGNBQWMsVUFBVSxPQUFPLENBQUMsR0FBRyxPQUFPLENBQUMsQ0FBQztBQUNqRCxhQUFLLGNBQWMsU0FBUyxDQUFDO0FBQzdCLGFBQUssY0FBYyxLQUFLLGNBQWM7QUFBQSxNQUN4QyxXQUFXLFNBQVMsVUFBVSxLQUFLLGFBQWE7QUFDOUMsY0FBTSxPQUFPLEtBQUssTUFBTSxLQUFLLElBQUkscUJBQXFCO0FBQ3RELGNBQU0sU0FBUyxNQUFNLFVBQVUsQ0FBQyxLQUFLLElBQUk7QUFDekMsYUFBSyxjQUFjLFVBQVUsT0FBTyxDQUFDLEdBQUcsT0FBTyxDQUFDLENBQUM7QUFDakQsYUFBSyxjQUFjLFNBQVMsQ0FBQztBQUM3QixhQUFLLGNBQWMsS0FBSyxjQUFjO0FBQUEsTUFDeEMsT0FBTztBQUNMLGFBQUssY0FBYyxVQUFVLEtBQUssSUFBSTtBQUN0QyxhQUFLLGNBQWMsU0FBUyxDQUFDO0FBQUEsTUFDL0I7QUFBQSxJQUNGO0FBQUEsSUFFUSxZQUFZLElBQVksSUFBc0M7QUFDcEUsYUFBTztBQUFBLFFBQ0wsR0FBRyxLQUFLLFFBQVEsSUFBSSxLQUFLLEtBQUssUUFBUTtBQUFBLFFBQ3RDLEdBQUcsS0FBSyxRQUFRLElBQUksS0FBSyxLQUFLLFFBQVE7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFBQSxJQUVRLFVBQVUsT0FBZSxPQUFxQjtBQUVwRCxZQUFNLFlBQVksT0FBTztBQUN6QixZQUFNLGFBQWEsUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLO0FBRTVDLFVBQUksSUFBSTtBQUNSLFVBQUksSUFBSTtBQUNSLFVBQUksYUFBYSxXQUFXO0FBQzFCLFlBQUk7QUFDSixZQUFJLFFBQVE7QUFBQSxNQUNkLE9BQU87QUFDTCxZQUFJO0FBQ0osWUFBSSxRQUFRO0FBQUEsTUFDZDtBQUdBLFlBQU0saUJBQWlCLEtBQUssSUFBSSxRQUFRLE9BQU8sUUFBUSxPQUFPLElBQUk7QUFDbEUsVUFBSSxJQUFJLGtCQUFrQixhQUFhLFdBQVc7QUFFaEQsWUFBSTtBQUNKLFlBQUksUUFBUTtBQUNaLFlBQUksSUFBSSxPQUFPO0FBQ2IsY0FBSTtBQUNKLGNBQUksUUFBUTtBQUFBLFFBQ2Q7QUFBQSxNQUNGO0FBRUEsWUFBTSxLQUFLLFFBQVEsS0FBSztBQUN4QixZQUFNLEtBQUssUUFBUSxLQUFLO0FBQ3hCLFdBQUssVUFBVSxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFFNUIsV0FBSyxTQUFTLFlBQVksR0FBRyxDQUFDLEVBQUUsZUFBZSxHQUFHLENBQUM7QUFHbkQsWUFBTSxZQUFZLGNBQUFBLFFBQU8sS0FBSyxNQUFNLEtBQUssSUFBSSxPQUFPLEtBQUssSUFBSSxNQUFNLE1BQU0sSUFBSTtBQUM3RSxXQUFLLFVBQVUsUUFBUSxDQUFDLFNBQVM7QUFDL0IsY0FBTSxNQUFNLE9BQU8sS0FBSyxFQUFFO0FBQzFCLGNBQU0sTUFBTSxLQUFLLFlBQVksSUFBSSxPQUFPLElBQUksS0FBSztBQUNqRCxhQUFLLFVBQVUsWUFBWSxJQUFJLEdBQUcsSUFBSSxDQUFDO0FBQ3ZDLGFBQUssT0FBTyxTQUFTLFNBQVM7QUFDOUIsYUFBSyxNQUFNLEtBQUssS0FBSyxNQUFNLFlBQVksR0FBRyxJQUFJLENBQUM7QUFDL0MsYUFBSyxtQkFBbUIsSUFBSTtBQUFBLE1BQzlCLENBQUM7QUFFRCxXQUFLLFdBQVc7QUFDaEIsV0FBSyxzQkFBc0I7QUFBQSxJQUM3QjtBQUFBLElBRVEsbUJBQW1CLE1BQTRCO0FBQ3JELFlBQU0sT0FBTztBQUNiLFlBQU0sT0FBTztBQUNiLFlBQU0sSUFBSSxLQUFLLE1BQU0sUUFBUSxPQUFPO0FBQ3BDLFlBQU0sSUFBSSxLQUFLLE1BQU0sU0FBUyxPQUFPO0FBQ3JDLFlBQU0sSUFBSSxLQUFLLE1BQU07QUFDckIsV0FBSyxRQUFRLE1BQU07QUFDbkIsV0FBSyxRQUFRLFVBQVUsVUFBVSxJQUFJO0FBQ3JDLFdBQUssUUFBUSxVQUFVLEtBQUssU0FBVSxJQUFJO0FBQzFDLFdBQUssUUFBUSxnQkFBZ0IsQ0FBQyxJQUFJLEdBQUcsSUFBSSxJQUFJLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFDdkQsV0FBSyxRQUFRLGtCQUFrQixDQUFDLElBQUksR0FBRyxJQUFJLElBQUksR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLElBQzNEO0FBQUEsSUFFUSxxQkFBMkI7QUFDakMsWUFBTSxJQUFJLEtBQUssSUFBSTtBQUNuQixZQUFNLGtCQUFrQixJQUFJLElBQUksS0FBSyxJQUFJLGtCQUFrQixFQUFFLElBQUksQ0FBQyxNQUFNLEVBQUUsRUFBRSxDQUFDO0FBRTdFLFdBQUssVUFBVSxRQUFRLENBQUMsU0FBUztBQUMvQixjQUFNLFlBQVksS0FBSyxPQUFPLEVBQUU7QUFDaEMsY0FBTSxjQUFjLGdCQUFnQixJQUFJLEtBQUssRUFBRSxLQUFLLENBQUMsRUFBRTtBQUN2RCxjQUFNLFlBQVksRUFBRSxjQUFjLFNBQVMsS0FBSyxFQUFFO0FBRWxELGFBQUssS0FBSyxNQUFNO0FBQ2hCLFlBQUksV0FBVztBQUNiLGVBQUssS0FBSyxVQUFVLEdBQUcsU0FBVSxJQUFJO0FBQ3JDLGVBQUssS0FBSyxhQUFhLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDakMsV0FBVyxhQUFhO0FBQ3RCLGVBQUssS0FBSyxVQUFVLEdBQUcsVUFBVSxJQUFJO0FBQ3JDLGVBQUssS0FBSyxhQUFhLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDakMsV0FBVyxXQUFXO0FBQ3BCLGVBQUssS0FBSyxVQUFVLEdBQUcsU0FBVSxJQUFJO0FBQ3JDLGVBQUssS0FBSyxhQUFhLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDakM7QUFFQSxjQUFNLFVBQVUsUUFBUSxFQUFFLFlBQVksS0FBSyxFQUFFLENBQUMsTUFBTSxhQUFhO0FBQ2pFLGFBQUssU0FBUyxXQUFXLE9BQU87QUFBQSxNQUNsQyxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsY0FBYyxPQUF1QztBQUMzRCxZQUFNLFFBQVEsT0FBTyxNQUFNLElBQUk7QUFDL0IsWUFBTSxNQUFNLE9BQU8sTUFBTSxFQUFFO0FBQzNCLFlBQU0sTUFBNkIsQ0FBQztBQUNwQyxZQUFNLEtBQUssS0FBSyxZQUFZLE1BQU0sT0FBTyxNQUFNLEtBQUs7QUFDcEQsVUFBSSxLQUFLLElBQUksY0FBQUEsUUFBTyxLQUFLLFFBQVEsR0FBRyxHQUFHLEdBQUcsQ0FBQyxDQUFDO0FBQzVDLGlCQUFXLENBQUMsSUFBSSxFQUFFLEtBQUssTUFBTSxXQUFXO0FBQ3RDLGNBQU0sS0FBSyxLQUFLLFlBQVksSUFBSSxFQUFFO0FBQ2xDLFlBQUksS0FBSyxJQUFJLGNBQUFBLFFBQU8sS0FBSyxRQUFRLEdBQUcsR0FBRyxHQUFHLENBQUMsQ0FBQztBQUFBLE1BQzlDO0FBQ0EsWUFBTSxPQUFPLEtBQUssWUFBWSxJQUFJLE9BQU8sSUFBSSxLQUFLO0FBQ2xELFVBQUksS0FBSyxJQUFJLGNBQUFBLFFBQU8sS0FBSyxRQUFRLEtBQUssR0FBRyxLQUFLLENBQUMsQ0FBQztBQUNoRCxhQUFPLElBQUksY0FBQUEsUUFBTyxPQUFPLE9BQU8sR0FBRztBQUFBLElBQ3JDO0FBQUEsSUFFUSxhQUFtQjtBQUN6QixXQUFLLGNBQWMsTUFBTTtBQUN6QixZQUFNLElBQUksS0FBSyxJQUFJO0FBQ25CLFlBQU0sY0FBYyxJQUFJLElBQUksS0FBSyxJQUFJLGtCQUFrQixFQUFFLElBQUksQ0FBQyxNQUFNLEVBQUUsRUFBRSxDQUFDO0FBRXpFLGlCQUFXLFNBQVMsUUFBUTtBQUMxQixjQUFNLFFBQVEsS0FBSyxjQUFjLEtBQUs7QUFDdEMsY0FBTSxhQUFhLFlBQVksSUFBSSxNQUFNLEVBQUUsS0FBSyxDQUFDLEVBQUU7QUFDbkQsY0FBTSxXQUFXLEVBQUUsYUFBYSxPQUFPLE1BQU07QUFFN0MsY0FBTSxVQUFVO0FBQ2hCLGNBQU0sU0FBUyxNQUFNLFVBQVUsT0FBTztBQUd0QyxhQUFLLGNBQWMsVUFBVSxZQUFZLGFBQWEsSUFBSSxHQUFHLFNBQVUsV0FBVyxPQUFPLElBQUk7QUFDN0YsYUFBSyxjQUFjLFVBQVU7QUFDN0IsYUFBSyxjQUFjLE9BQU8sT0FBTyxDQUFDLEVBQUUsR0FBRyxPQUFPLENBQUMsRUFBRSxDQUFDO0FBQ2xELGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sUUFBUSxLQUFLO0FBQ3RDLGVBQUssY0FBYyxPQUFPLE9BQU8sQ0FBQyxFQUFFLEdBQUcsT0FBTyxDQUFDLEVBQUUsQ0FBQztBQUFBLFFBQ3BEO0FBQ0EsYUFBSyxjQUFjLFdBQVc7QUFHOUIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxTQUFTLEdBQUcsS0FBSyxHQUFHO0FBQzdDLGdCQUFNLElBQUksT0FBTyxDQUFDO0FBQ2xCLGdCQUFNLElBQUksT0FBTyxLQUFLLElBQUksSUFBSSxHQUFHLE9BQU8sU0FBUyxDQUFDLENBQUM7QUFDbkQsZ0JBQU0sUUFBUSxXQUFXLFVBQVcsYUFBYSxXQUFXO0FBQzVELGdCQUFNLFFBQVEsWUFBWSxhQUFhLE9BQU87QUFDOUMsZUFBSyxjQUFjLFVBQVUsWUFBWSxhQUFhLE1BQU0sS0FBSyxPQUFPLEtBQUs7QUFDN0UsZUFBSyxjQUFjLFVBQVU7QUFDN0IsZUFBSyxjQUFjLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUNsQyxlQUFLLGNBQWMsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQ2xDLGVBQUssY0FBYyxXQUFXO0FBQUEsUUFDaEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsd0JBQThCO0FBQ3BDLFlBQU0sSUFBSSxLQUFLLElBQUk7QUFDbkIsVUFBSSxFQUFFLGFBQWEsRUFBRSxhQUFhO0FBQ2hDLGNBQU0sUUFBUSxLQUFLLGNBQWMsRUFBRSxXQUFXO0FBQzlDLGNBQU0sSUFBSSxjQUFBQSxRQUFPLEtBQUssTUFBTSxFQUFFLGdCQUFnQixHQUFHLENBQUM7QUFDbEQsY0FBTSxNQUFNLE1BQU0sU0FBUyxDQUFDO0FBQzVCLGNBQU0sVUFBVSxNQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsSUFBSSxJQUFJLENBQUM7QUFDcEQsYUFBSyxjQUFjLFlBQVksSUFBSSxHQUFHLElBQUksSUFBSSxDQUFDO0FBRS9DLFlBQUksS0FBSyxJQUFJLFFBQVEsSUFBSSxJQUFJLENBQUMsSUFBSSxLQUFLO0FBQ3JDLGVBQUssY0FBYyxTQUFTLFFBQVEsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUMvQztBQUNBLGFBQUssc0JBQXNCLE1BQU07QUFDakMsWUFBSSxLQUFLLGFBQWE7QUFDcEIsZUFBSyxZQUFZLFlBQVksSUFBSSxLQUFLLEtBQUssY0FBYyxRQUFRLEtBQUssTUFBTSxJQUFJLElBQUksQ0FBQztBQUNyRixjQUFJLENBQUMsS0FBSyxZQUFZLFNBQVUsTUFBSyxZQUFZLE1BQU07QUFBQSxRQUN6RDtBQUFBLE1BQ0YsT0FBTztBQUNMLGNBQU0sT0FBTyxPQUFPLEVBQUUsV0FBVztBQUNqQyxjQUFNLE1BQU0sS0FBSyxZQUFZLEtBQUssT0FBTyxLQUFLLEtBQUs7QUFDbkQsYUFBSyxjQUFjLFlBQVksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLENBQUM7QUFDcEQsYUFBSyxjQUFjLFNBQVMsSUFBSTtBQUNoQyxhQUFLLHNCQUFzQixNQUFNO0FBQ2pDLFlBQUksS0FBSyxlQUFlLEtBQUssWUFBWSxVQUFVO0FBQ2pELGVBQUssWUFBWSxLQUFLO0FBQUEsUUFDeEI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRU8sT0FBTyxPQUFlLE9BQXFCO0FBQ2hELFlBQU0sS0FBSyxLQUFLLElBQUksUUFBUSxLQUFNLEdBQUc7QUFDckMsV0FBSyxhQUFhO0FBRWxCLFdBQUssSUFBSSxPQUFPLEVBQUU7QUFDbEIsV0FBSyxzQkFBc0I7QUFHM0IsV0FBSyxvQkFBb0IsTUFBTTtBQUMvQixVQUFJLEtBQUssSUFBSSxXQUFXLGFBQWEsQ0FBQyxLQUFLLElBQUksTUFBTSxXQUFXO0FBQzlELGNBQU0sV0FBVyxLQUFLLElBQUksa0JBQWtCO0FBQzVDLGNBQU0sUUFBUyxLQUFLLFlBQVksT0FBUTtBQUN4QyxtQkFBVyxTQUFTLFVBQVU7QUFDNUIsZ0JBQU0sUUFBUSxLQUFLLGNBQWMsS0FBSztBQUN0QyxnQkFBTSxLQUFLLE1BQU0sU0FBUyxLQUFLO0FBQy9CLGVBQUssb0JBQW9CLFVBQVUsU0FBVSxHQUFHO0FBQ2hELGVBQUssb0JBQW9CLFdBQVcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHO0FBQUEsUUFDckQ7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBUm5YQSxXQUFTLG1CQUF5QjtBQUNoQyxVQUFNLE9BQU87QUFBQSxNQUNYO0FBQUEsTUFDQSxHQUFHLGdCQUFnQixJQUFJLENBQUMsT0FBTyxZQUFZLEVBQUUsRUFBRSxJQUFJO0FBQUEsSUFDckQ7QUFDQSxlQUFXLE9BQU8sTUFBTTtBQUN0QixZQUFNLE1BQU0sSUFBSSxNQUFNO0FBQ3RCLFVBQUksTUFBTTtBQUFBLElBQ1o7QUFBQSxFQUNGO0FBRUEsaUJBQWUsT0FBc0I7QUFDbkMscUJBQWlCO0FBQ2pCLFFBQUksU0FBUyxTQUFTLFNBQVMsTUFBTSxPQUFPO0FBQzFDLFVBQUk7QUFDRixjQUFNLFNBQVMsTUFBTTtBQUFBLE1BQ3ZCLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUVBLFVBQU0sTUFBTSxJQUFJLG1CQUFtQjtBQUNuQyxVQUFNLFFBQVEsSUFBSSxVQUFVO0FBQzVCLFVBQU0sS0FBSyxJQUFJLFVBQVUsS0FBSyxLQUFLO0FBQ25DLFVBQU0sV0FBVyxJQUFJLFNBQVM7QUFDOUIsYUFBUyxpQkFBaUIsS0FBSyxDQUFDLFdBQW1CO0FBQ2pELFdBQUssTUFBTSxrQkFBa0I7QUFDN0IsWUFBTSxLQUFLLE9BQU87QUFDbEIsU0FBRyxnQkFBZ0IsTUFBTTtBQUFBLElBQzNCLENBQUM7QUFFRCxVQUFNLE9BQU8sSUFBSSxlQUFBQyxRQUFPLEtBQUs7QUFBQSxNQUMzQixNQUFNLGVBQUFBLFFBQU87QUFBQSxNQUNiLFFBQVE7QUFBQSxNQUNSLE9BQU8sT0FBTztBQUFBLE1BQ2QsUUFBUSxPQUFPO0FBQUEsTUFDZixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLFlBQVksZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDM0I7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFFBQVE7QUFBQSxJQUNsQixDQUFDO0FBR0QsU0FBSyxPQUFPLEtBQUssU0FBUyxNQUFNO0FBQzlCLFlBQU0sU0FBUyxLQUFLO0FBQ3BCLFVBQUksUUFBUTtBQUNWLGVBQU8saUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDakQsWUFBRSxlQUFlO0FBQ2pCLGNBQUksU0FBUztBQUFBLFFBQ2YsQ0FBQztBQUNELGVBQU8saUJBQWlCLHdCQUF3QixNQUFNO0FBQ3BELGNBQUksU0FBUztBQUFBLFFBQ2YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGNBQU0sSUFBSSxJQUFJO0FBQ2QsZUFBTztBQUFBLFVBQ0wsUUFBUSxJQUFJO0FBQUEsVUFDWixPQUFPLElBQUkseUJBQXlCO0FBQUEsVUFDcEMsT0FBTyxFQUFFO0FBQUEsVUFDVCxRQUFRO0FBQUEsWUFDTixNQUFNLEVBQUU7QUFBQSxZQUNSLE1BQU0sRUFBRTtBQUFBLFlBQ1IsT0FBTyxFQUFFO0FBQUEsWUFDVCxRQUFRLEVBQUU7QUFBQSxZQUNWLEtBQUssRUFBRTtBQUFBLFlBQ1AsTUFBTSxJQUFJLFFBQVE7QUFBQSxZQUNsQixxQkFBcUIsSUFBSSx1QkFBdUI7QUFBQSxZQUNoRCxlQUFlLEVBQUU7QUFBQSxZQUNqQixXQUFXLEVBQUU7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxPQUFPLEVBQUU7QUFBQSxRQUNmO0FBQ0EsV0FBRyxPQUFPO0FBQUEsTUFDWjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksU0FBUztBQUFBLE1BQ2Y7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFNBQVM7QUFBQSxNQUNmO0FBQUEsTUFDQSxhQUFhO0FBQ1gsV0FBRyxXQUFXO0FBQUEsTUFDaEI7QUFBQSxNQUNBLGFBQWE7QUFDWCxXQUFHLFdBQVc7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsV0FBVyxRQUFnQixZQUFZLE9BQU87QUFDNUMsZUFBTyxJQUFJLFdBQVcsUUFBUSxTQUFTO0FBQUEsTUFDekM7QUFBQSxNQUNBLFFBQVEsSUFBaUI7QUFDdkIsZUFBTyxJQUFJLFFBQVEsRUFBRTtBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxTQUFTLElBQWlCO0FBQ3hCLGVBQU8sSUFBSSxTQUFTLEVBQUU7QUFBQSxNQUN4QjtBQUFBLE1BQ0EsY0FBYztBQUNaLGVBQU8sSUFBSSxZQUFZO0FBQUEsTUFDekI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
