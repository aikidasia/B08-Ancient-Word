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

  // ../tmp/pf-build-phaser-shim-8MV6NZ/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-8MV6NZ/phaser-global-shim.cjs"(exports, module) {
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var BASIN_IDS = ["north", "central", "south"];
  var PUBLIC_WORK_IDS = ["dikes", "canals", "granary", "temple"];
  var RATION_CONFIG = {
    scant: { label: "Scant", grain: 35, loyaltyDelta: -14 },
    standard: { label: "Standard", grain: 65, loyaltyDelta: 3 },
    generous: { label: "Generous", grain: 95, loyaltyDelta: 13 }
  };
  var BANQUET_COST = 35;
  var BASE_FLOOD_CURVE = [16.5, 20.5, 17.5, 13, 11.5, 12.5, 18];
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function round1(v) {
    return Math.round(v * 10) / 10;
  }
  function getFloodBand(cubits) {
    if (cubits < 14) return "drought";
    if (cubits > 19) return "deluge";
    return "ideal";
  }
  var NileSimulation = class extends eventemitter3_default {
    state;
    rngSeed = 1337;
    constructor(highScore = 0) {
      super();
      this.state = this.createInitialState(highScore, "title");
    }
    nextRand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    createBasins() {
      return {
        north: {
          id: "north",
          name: "North Basin",
          subtitle: "Delta Edge",
          sluiceOpen: true,
          silt: 65,
          waterLevel: 65,
          farmers: 2,
          lastHarvest: 0,
          damaged: false
        },
        central: {
          id: "central",
          name: "Central Basin",
          subtitle: "Royal Fields",
          sluiceOpen: true,
          silt: 75,
          waterLevel: 70,
          farmers: 2,
          lastHarvest: 0,
          damaged: false
        },
        south: {
          id: "south",
          name: "South Basin",
          subtitle: "Upper Terrace",
          sluiceOpen: true,
          silt: 60,
          waterLevel: 60,
          farmers: 2,
          lastHarvest: 0,
          damaged: false
        }
      };
    }
    createInitialState(highScore, screen) {
      return {
        screen,
        year: 1,
        targetYears: 7,
        endless: false,
        season: "akhet",
        cubits: BASE_FLOOD_CURVE[0],
        grain: 145,
        maxGrain: 260,
        loyalty: 78,
        dikes: 86,
        favor: 76,
        score: 0,
        highScore,
        totalFarmers: 6,
        spillwayOpen: false,
        basins: this.createBasins(),
        publicWorks: { dikes: 2, canals: 2, granary: 1, temple: 1 },
        rationLevel: "standard",
        hostBanquet: false,
        harvestedThisYear: 0,
        lastChronicle: "Year 1 Akhet begins. The Nile rises to 16.5 cubits \u2014 a promising flood.",
        activeEvent: null,
        gameOverReason: "",
        monumentsBuilt: 0,
        droughtsSurvived: 0,
        banquetsHosted: 0
      };
    }
    startNewGame() {
      this.rngSeed = 1337 + Math.floor(Date.now() % 997);
      this.state = this.createInitialState(this.state.highScore, "playing");
      this.syncBasinWaterPreview();
      this.emit("sfx", "season_gong");
      this.emit("visualPulse", "season");
      this.emit("toast", this.state.lastChronicle);
      this.emit("change", this.state);
    }
    continueEndless() {
      if (this.state.screen !== "victory") return;
      this.state.endless = true;
      this.state.screen = "playing";
      this.beginNextYear();
      this.emit("sfx", "season_gong");
      this.emit("change", this.state);
    }
    setHighScore(score) {
      if (score > this.state.highScore) {
        this.state.highScore = score;
        this.emit("change", this.state);
      }
    }
    getAssignedWorkers() {
      if (this.state.season === "akhet") {
        return PUBLIC_WORK_IDS.reduce((sum, id) => sum + this.state.publicWorks[id], 0);
      }
      if (this.state.season === "peret") {
        return BASIN_IDS.reduce((sum, id) => sum + this.state.basins[id].farmers, 0);
      }
      return this.state.totalFarmers;
    }
    getIdleWorkers() {
      return Math.max(0, this.state.totalFarmers - this.getAssignedWorkers());
    }
    toggleSluice(basinId) {
      if (this.state.screen !== "playing" || this.state.season !== "akhet" || this.state.activeEvent) {
        return;
      }
      const basin = this.state.basins[basinId];
      basin.sluiceOpen = !basin.sluiceOpen;
      this.syncBasinWaterPreview();
      this.emit("sfx", "water_rush");
      this.emit("visualPulse", "sluice");
      this.emit("change", this.state);
    }
    toggleSpillway() {
      if (this.state.screen !== "playing" || this.state.season !== "akhet" || this.state.activeEvent) {
        return;
      }
      this.state.spillwayOpen = !this.state.spillwayOpen;
      this.syncBasinWaterPreview();
      this.emit("sfx", "water_rush");
      this.emit("visualPulse", "spillway");
      this.emit("change", this.state);
    }
    adjustPublicWork(workId, delta) {
      if (this.state.screen !== "playing" || this.state.season !== "akhet" || this.state.activeEvent) {
        return;
      }
      const current = this.state.publicWorks[workId];
      if (delta > 0 && this.getIdleWorkers() <= 0) return;
      if (delta < 0 && current <= 0) return;
      this.state.publicWorks[workId] = clamp(current + delta, 0, this.state.totalFarmers);
      this.syncBasinWaterPreview();
      this.emit("sfx", "stone_click");
      this.emit("change", this.state);
    }
    adjustBasinFarmers(basinId, delta) {
      if (this.state.screen !== "playing" || this.state.season !== "peret" || this.state.activeEvent) {
        return;
      }
      const basin = this.state.basins[basinId];
      if (delta > 0 && this.getIdleWorkers() <= 0) return;
      if (delta < 0 && basin.farmers <= 0) return;
      basin.farmers = clamp(basin.farmers + delta, 0, this.state.totalFarmers);
      this.emit("sfx", "stone_click");
      this.emit("change", this.state);
    }
    setRationLevel(level) {
      if (this.state.screen !== "playing" || this.state.season !== "shemu" || this.state.activeEvent) {
        return;
      }
      this.state.rationLevel = level;
      this.emit("sfx", "stone_click");
      this.emit("change", this.state);
    }
    toggleBanquet() {
      if (this.state.screen !== "playing" || this.state.season !== "shemu" || this.state.activeEvent) {
        return;
      }
      this.state.hostBanquet = !this.state.hostBanquet;
      this.emit("sfx", this.state.hostBanquet ? "harvest_chime" : "stone_click");
      this.emit("change", this.state);
    }
    computeAkhetPreview() {
      const s = this.state;
      const effectiveCubits = s.spillwayOpen ? round1(s.cubits - 3.5) : s.cubits;
      const openCount = BASIN_IDS.filter((id) => s.basins[id].sluiceOpen).length;
      const canalBonus = 1 + s.publicWorks.canals * 0.14;
      const dikeRepair = s.publicWorks.dikes * 10;
      let floodDamage = 0;
      if (effectiveCubits > 18.5) {
        floodDamage = Math.round((effectiveCubits - 18.2) * 11.5);
        if (openCount === 0) floodDamage += 10;
      } else if (effectiveCubits > 17.5) {
        floodDamage = 4;
      } else {
        floodDamage = 2;
      }
      const projectedDikeDelta = dikeRepair - floodDamage;
      const dikeRiskWarning = effectiveCubits > 18.8 && !s.spillwayOpen;
      const basinProjectedSilt = { north: 0, central: 0, south: 0 };
      const elevationMod = {
        central: 1.08,
        // lowest, richest royal floodplain
        north: 0.98,
        // delta edge
        south: 0.94
        // slightly higher terrace
      };
      for (const id of BASIN_IDS) {
        const b = s.basins[id];
        if (!b.sluiceOpen) {
          basinProjectedSilt[id] = 12;
          continue;
        }
        let baseSilt = 0;
        if (effectiveCubits < 14) {
          const focusBonus = openCount === 1 ? 1.42 : openCount === 2 ? 1.18 : 0.86;
          baseSilt = (effectiveCubits - 8.5) / 5.5 * 62 * focusBonus;
        } else if (effectiveCubits <= 18.5) {
          baseSilt = 72 + (effectiveCubits - 14) / 4.5 * 26;
        } else {
          const erosion = (effectiveCubits - 18.5) * 11;
          baseSilt = Math.max(38, 94 - erosion);
        }
        if (s.spillwayOpen && s.cubits <= 19) {
          baseSilt *= 0.82;
        } else if (s.spillwayOpen) {
          baseSilt *= 0.92;
        }
        basinProjectedSilt[id] = Math.round(clamp(baseSilt * canalBonus * elevationMod[id], 10, 100));
      }
      const avgOpenSilt = openCount > 0 ? BASIN_IDS.filter((id) => s.basins[id].sluiceOpen).reduce(
        (sum, id) => sum + basinProjectedSilt[id],
        0
      ) / openCount : 0;
      return {
        effectiveCubits,
        floodBand: getFloodBand(s.cubits),
        basinProjectedSilt,
        projectedDikeDelta,
        dikeRiskWarning,
        siltWarning: openCount === 0 || avgOpenSilt < 48
      };
    }
    computePeretPreview() {
      const basinProjectedYield = { north: 0, central: 0, south: 0 };
      let totalProjectedYield = 0;
      const loyaltyFactor = 0.78 + this.state.loyalty / 100 * 0.34;
      for (const id of BASIN_IDS) {
        const b = this.state.basins[id];
        if (b.farmers <= 0) {
          basinProjectedYield[id] = 0;
          continue;
        }
        const effectiveLabor = b.farmers <= 3 ? b.farmers : 3 + (b.farmers - 3) * 0.65;
        const rawYield = effectiveLabor * (b.silt * 0.36 + 5) * loyaltyFactor;
        const damagePenalty = b.damaged ? 0.78 : 1;
        const y = Math.round(rawYield * damagePenalty);
        basinProjectedYield[id] = y;
        totalProjectedYield += y;
      }
      return { basinProjectedYield, totalProjectedYield };
    }
    computeShemuPreview() {
      const s = this.state;
      const baseTribute = 28 + Math.min(s.year - 1, 6) * 5;
      const favorDiscount = s.favor >= 80 ? 5 : 0;
      const tributeDue = Math.max(20, baseTribute - favorDiscount);
      const ration = RATION_CONFIG[s.rationLevel];
      const banquetCost = s.hostBanquet ? BANQUET_COST : 0;
      const netGrainDelta = -(tributeDue + ration.grain + banquetCost);
      const projectedGrain = clamp(s.grain + netGrainDelta, 0, s.maxGrain);
      return {
        harvestedThisSeason: s.harvestedThisYear,
        tributeDue,
        rationCost: ration.grain,
        rationLoyaltyDelta: ration.loyaltyDelta,
        banquetCost,
        netGrainDelta,
        projectedGrain
      };
    }
    syncBasinWaterPreview() {
      if (this.state.season !== "akhet") return;
      const preview = this.computeAkhetPreview();
      for (const id of BASIN_IDS) {
        const b = this.state.basins[id];
        b.waterLevel = b.sluiceOpen ? clamp(Math.round((preview.effectiveCubits - 9) * 8.5), 18, 100) : 6;
      }
    }
    getVizierTip() {
      const s = this.state;
      if (s.season === "akhet") {
        if (s.cubits > 19 && !s.spillwayOpen) {
          return "Deluge alert! Open the Emergency Spillway to save our dikes from washout.";
        }
        if (s.cubits < 14) {
          return "Low Nile! Focus sluices on 2 basins and assign farmers to Canal Dredging.";
        }
        if (this.getIdleWorkers() > 0) {
          return `Assign ${this.getIdleWorkers()} idle farmer(s) to Public Works while fields flood.`;
        }
        return "Ideal Kemet flood! Sluices and public works look steady \u2014 advance to Peret.";
      }
      if (s.season === "peret") {
        if (this.getIdleWorkers() > 0) {
          return `Place ${this.getIdleWorkers()} idle farmer(s) onto your richest black-silt basins.`;
        }
        return "Farmers are sowing barley and emmer wheat. Advance to Shemu for harvest!";
      }
      if (s.loyalty < 45 && !s.hostBanquet && s.grain >= BANQUET_COST + 60) {
        return "Worker spirits are low. Host the Banquet of Hathor to restore loyalty!";
      }
      if (s.grain < 95) {
        return "Granaries are lean \u2014 ration carefully to survive upcoming drought years.";
      }
      return "Harvest is stored! Set rations and pay Royal Tribute to complete the year.";
    }
    advanceSeason() {
      if (this.state.screen !== "playing" || this.state.activeEvent) return;
      if (this.state.season === "akhet") {
        this.resolveAkhet();
      } else if (this.state.season === "peret") {
        this.resolvePeret();
      } else {
        this.resolveShemu();
      }
    }
    resolveAkhet() {
      const s = this.state;
      const preview = this.computeAkhetPreview();
      let washedOut = false;
      for (const id of BASIN_IDS) {
        const b = s.basins[id];
        b.silt = preview.basinProjectedSilt[id];
        b.waterLevel = 0;
        b.damaged = preview.effectiveCubits > 19.5 && b.sluiceOpen && !s.spillwayOpen;
        if (b.damaged) washedOut = true;
      }
      s.dikes = clamp(s.dikes + preview.projectedDikeDelta, 0, 100);
      if (s.publicWorks.granary > 0) {
        s.maxGrain = Math.min(600, s.maxGrain + s.publicWorks.granary * 45);
      }
      if (s.publicWorks.temple > 0) {
        s.favor = clamp(s.favor + s.publicWorks.temple * 5, 0, 100);
        s.loyalty = clamp(s.loyalty + s.publicWorks.temple * 3, 0, 100);
        s.monumentsBuilt += s.publicWorks.temple;
        s.score += s.publicWorks.temple * 25;
      }
      if (s.dikes <= 0) {
        this.triggerGameOver(
          "Catastrophic Flood Washout! The Nile breached the outer dikes and swept away the royal valley."
        );
        return;
      }
      s.season = "peret";
      this.autoSuggestPeretFarmers();
      const summary = washedOut ? `Waters receded, but heavy surges eroded flooded dikes (Dikes ${s.dikes}%). Plant carefully!` : `Akhet recedes, leaving rich Kemet silt. Assign farmers across the basins to sow crops.`;
      s.lastChronicle = summary;
      this.maybeTriggerEvent("peret");
      this.emit("sfx", washedOut ? "warning_drum" : "season_gong");
      this.emit("visualPulse", "season");
      this.emit("toast", summary);
      this.emit("change", s);
    }
    autoSuggestPeretFarmers() {
      const s = this.state;
      const sorted = [...BASIN_IDS].sort((a, b) => s.basins[b].silt - s.basins[a].silt);
      for (const id of BASIN_IDS) s.basins[id].farmers = 0;
      let remaining = s.totalFarmers;
      const weights = [3, 2, 1];
      for (let i = 0; i < sorted.length && remaining > 0; i++) {
        const give = Math.min(remaining, weights[i]);
        s.basins[sorted[i]].farmers += give;
        remaining -= give;
      }
      if (remaining > 0) {
        s.basins[sorted[0]].farmers += remaining;
      }
    }
    resolvePeret() {
      const s = this.state;
      const preview = this.computePeretPreview();
      let totalHarvest = 0;
      for (const id of BASIN_IDS) {
        const y = preview.basinProjectedYield[id];
        s.basins[id].lastHarvest = y;
        totalHarvest += y;
      }
      s.harvestedThisYear = totalHarvest;
      s.grain = clamp(s.grain + totalHarvest, 0, s.maxGrain);
      s.score += totalHarvest * 2;
      s.season = "shemu";
      s.hostBanquet = false;
      const summary = `Shemu Harvest! ${totalHarvest} measures of golden grain filled the Royal Granary.`;
      s.lastChronicle = summary;
      this.maybeTriggerEvent("shemu");
      this.emit("sfx", "harvest_chime");
      this.emit("visualPulse", "harvest");
      this.emit("toast", summary);
      this.emit("change", s);
    }
    resolveShemu() {
      const s = this.state;
      const preview = this.computeShemuPreview();
      let tributeShortfall = false;
      if (s.grain >= preview.tributeDue) {
        s.grain -= preview.tributeDue;
        s.favor = clamp(s.favor + 4, 0, 100);
      } else {
        s.grain = 0;
        s.favor = clamp(s.favor - 22, 0, 100);
        tributeShortfall = true;
      }
      let famineOccurred = false;
      if (s.grain >= preview.rationCost) {
        s.grain -= preview.rationCost;
        s.loyalty = clamp(s.loyalty + preview.rationLoyaltyDelta, 0, 100);
      } else {
        s.grain = 0;
        s.loyalty = clamp(s.loyalty - 28, 0, 100);
        famineOccurred = true;
      }
      if (s.hostBanquet) {
        if (s.grain >= BANQUET_COST) {
          s.grain -= BANQUET_COST;
          s.loyalty = clamp(s.loyalty + 18, 0, 100);
          s.favor = clamp(s.favor + 6, 0, 100);
          s.score += 80;
          s.banquetsHosted += 1;
        }
        s.hostBanquet = false;
      }
      if (s.cubits < 14 && !famineOccurred) {
        s.droughtsSurvived += 1;
        s.score += 150;
      }
      s.score += Math.round(s.loyalty + s.favor + s.dikes);
      if (s.score > s.highScore) {
        s.highScore = s.score;
      }
      if (s.loyalty <= 0 || famineOccurred && s.loyalty < 20) {
        this.triggerGameOver(
          "Famine and Peasant Unrest! Empty granaries sparked riots across the Nile nomes."
        );
        return;
      }
      if (s.favor <= 0) {
        this.triggerGameOver(
          "Dismissed by Pharaoh! Failed tributes and royal audits cost you the Vizier\u2019s seal."
        );
        return;
      }
      if (!s.endless && s.year >= s.targetYears) {
        s.screen = "victory";
        s.lastChronicle = "Seven-Year Cycle Complete! You guided Egypt safely through deluge and drought.";
        this.emit("sfx", "harvest_chime");
        this.emit("change", s);
        return;
      }
      this.beginNextYear(tributeShortfall, famineOccurred);
      this.emit("sfx", s.cubits < 14 || s.cubits > 19 ? "warning_drum" : "season_gong");
      this.emit("visualPulse", "season");
      this.emit("change", s);
    }
    beginNextYear(tributeShortfall = false, famineOccurred = false) {
      const s = this.state;
      s.year += 1;
      s.season = "akhet";
      s.spillwayOpen = false;
      s.harvestedThisYear = 0;
      if (s.loyalty >= 75 && s.totalFarmers < 8 && s.year % 2 === 1) {
        s.totalFarmers += 1;
        s.publicWorks.canals += 1;
      }
      if (s.year <= BASE_FLOOD_CURVE.length) {
        const base = BASE_FLOOD_CURVE[s.year - 1];
        const jitter = round1((this.nextRand() - 0.5) * 0.8);
        s.cubits = clamp(round1(base + jitter), 10.2, 21.8);
      } else {
        const r = this.nextRand();
        if (r < 0.32) s.cubits = round1(10.8 + this.nextRand() * 2.8);
        else if (r < 0.7) s.cubits = round1(14.5 + this.nextRand() * 3.8);
        else s.cubits = round1(19.2 + this.nextRand() * 2.6);
      }
      for (const id of BASIN_IDS) {
        s.basins[id].damaged = false;
        s.basins[id].lastHarvest = 0;
      }
      this.syncBasinWaterPreview();
      const band = getFloodBand(s.cubits);
      let note = `Year ${s.year} Akhet: Nilometer reads ${s.cubits.toFixed(1)} cubits \u2014 `;
      if (band === "drought") note += "Lean Drought Flood! Focus sluices & dredge canals.";
      else if (band === "deluge") note += "High Deluge Surge! Open the Emergency Spillway!";
      else note += "Ideal Kemet Inundation!";
      if (famineOccurred) note = `Granaries ran dry! ` + note;
      else if (tributeShortfall) note = `Tribute fell short (-Favor). ` + note;
      s.lastChronicle = note;
      this.emit("toast", note);
    }
    maybeTriggerEvent(season) {
      const s = this.state;
      if (season === "peret") {
        if (s.year === 2 || s.year === 5 || s.year > 7 && this.nextRand() < 0.45) {
          this.spawnLocustEvent();
        } else if (s.year === 3 || s.year === 6 || s.year > 7 && this.nextRand() < 0.75) {
          this.spawnCaravanEvent();
        }
      } else if (season === "shemu") {
        if (s.year === 3 || s.year === 5 || s.year === 7 || s.year > 7 && s.year % 2 === 0) {
          this.spawnAuditEvent();
        } else if (s.year === 4) {
          this.spawnCaravanEvent();
        }
      }
    }
    spawnLocustEvent() {
      const s = this.state;
      s.activeEvent = {
        id: `locusts_${s.year}`,
        kind: "locusts",
        kicker: "Pestilence Alert",
        title: "Desert Locust Swarm!",
        description: "A dark cloud of locusts sweeps in from the Western Desert toward your emerging Peret crops. How will you defend the harvest?",
        choices: [
          {
            id: "smoke_fires",
            label: "Burn Reed Smoke Fires",
            effectText: "Spend 25 Grain to drive off the swarm cleanly (+5 Loyalty)",
            canAfford: s.grain >= 25
          },
          {
            id: "rally_farmers",
            label: "Rally Farmers to Beat Drums",
            effectText: "Saves crops, but exhausts workers (-8 Loyalty)",
            canAfford: true
          },
          {
            id: "endure",
            label: "Shelter in Villages",
            effectText: "Locusts devour 22% of silt crop fertility across all basins",
            canAfford: true
          }
        ]
      };
      this.emit("sfx", "warning_drum");
      this.emit("visualPulse", "locusts");
    }
    spawnCaravanEvent() {
      const s = this.state;
      s.activeEvent = {
        id: `caravan_${s.year}`,
        kind: "caravan",
        kicker: "Desert Trade Route",
        title: "Nomadic Trade Caravan",
        description: "Merchants from Nubia and Punt arrive along the sandstone ridge with quarry stone, timber, and emergency barley.",
        choices: [
          {
            id: "trade_stone",
            label: "Trade Grain for Dike Timber & Stone",
            effectText: "-30 Grain \u2192 +18% Dike Integrity & +40 Score",
            canAfford: s.grain >= 30
          },
          {
            id: "trade_gold",
            label: "Trade Grain for Temple Incense",
            effectText: "-35 Grain \u2192 +14 Royal Favor & +60 Score",
            canAfford: s.grain >= 35
          },
          {
            id: "buy_grain",
            label: "Purchase Emergency Barley",
            effectText: "-8 Royal Favor \u2192 +45 Grain Reserves",
            canAfford: s.favor >= 15
          },
          {
            id: "decline",
            label: "Offer Safe Passage Only",
            effectText: "No trade; keep current reserves",
            canAfford: true
          }
        ]
      };
      this.emit("visualPulse", "caravan");
    }
    spawnAuditEvent() {
      const s = this.state;
      const wellStocked = s.grain >= 110 && s.loyalty >= 60;
      s.activeEvent = {
        id: `audit_${s.year}`,
        kind: "audit",
        kicker: "Royal Envoy",
        title: "Pharaoh\u2019s Royal Audit",
        description: wellStocked ? "The Royal Scribe inspects your full granaries and orderly canals. He invites a ceremonial offering to commemorate your stewardship." : "The Royal Scribe notes lean granaries and asks how you will reassure the court in Memphis.",
        choices: [
          {
            id: "ceremonial_gift",
            label: "Present Ceremonial Grain Offering",
            effectText: "-25 Grain \u2192 +14 Royal Favor & +80 Score",
            canAfford: s.grain >= 25
          },
          {
            id: "open_ledgers",
            label: "Open the Papyrus Ledgers Honestly",
            effectText: wellStocked ? "Granaries impress the Envoy! (+8 Royal Favor, +50 Score)" : "Envoy warns of lean reserves (-8 Royal Favor)",
            canAfford: true
          }
        ]
      };
      this.emit("sfx", "season_gong");
    }
    resolveEventChoice(choiceId) {
      const s = this.state;
      const ev = s.activeEvent;
      if (!ev) return;
      let msg = "";
      if (ev.kind === "locusts") {
        if (choiceId === "smoke_fires" && s.grain >= 25) {
          s.grain -= 25;
          s.loyalty = clamp(s.loyalty + 5, 0, 100);
          s.score += 50;
          msg = "Reed smoke drove the locust swarm back into the desert!";
        } else if (choiceId === "rally_farmers") {
          s.loyalty = clamp(s.loyalty - 8, 0, 100);
          msg = "Farmers drove away the locusts with drums, though they are weary.";
        } else {
          for (const id of BASIN_IDS) {
            s.basins[id].silt = Math.max(10, Math.round(s.basins[id].silt * 0.78));
          }
          msg = "The locust swarm chewed through emerging sprouts (-22% fertility).";
        }
      } else if (ev.kind === "caravan") {
        if (choiceId === "trade_stone" && s.grain >= 30) {
          s.grain -= 30;
          s.dikes = clamp(s.dikes + 18, 0, 100);
          s.score += 40;
          msg = "Quarry stone and cedar beams reinforced the Nile dikes (+18% Dikes).";
        } else if (choiceId === "trade_gold" && s.grain >= 35) {
          s.grain -= 35;
          s.favor = clamp(s.favor + 14, 0, 100);
          s.score += 60;
          msg = "Incense and lapis offerings delighted the royal court (+14 Favor).";
        } else if (choiceId === "buy_grain" && s.favor >= 15) {
          s.favor = clamp(s.favor - 8, 0, 100);
          s.grain = clamp(s.grain + 45, 0, s.maxGrain);
          msg = "Emergency barley sacks bolstered the Royal Granary (+45 Grain).";
        } else {
          msg = "The caravan departed peacefully along the desert cliffs.";
        }
      } else if (ev.kind === "audit") {
        const wellStocked = s.grain >= 110 && s.loyalty >= 60;
        if (choiceId === "ceremonial_gift" && s.grain >= 25) {
          s.grain -= 25;
          s.favor = clamp(s.favor + 14, 0, 100);
          s.score += 80;
          msg = "Pharaoh\u2019s Envoy praised your generous tribute (+14 Favor).";
        } else if (wellStocked) {
          s.favor = clamp(s.favor + 8, 0, 100);
          s.score += 50;
          msg = "Your tidy papyrus ledgers earned Royal Favor (+8 Favor).";
        } else {
          s.favor = clamp(s.favor - 8, 0, 100);
          msg = "The Royal Envoy expressed concern over lean granaries (-8 Favor).";
        }
      }
      if (s.score > s.highScore) s.highScore = s.score;
      s.activeEvent = null;
      s.lastChronicle = msg;
      this.emit("sfx", "stone_click");
      this.emit("toast", msg);
      this.emit("change", s);
    }
    triggerGameOver(reason) {
      this.state.screen = "gameover";
      this.state.gameOverReason = reason;
      this.state.lastChronicle = reason;
      if (this.state.score > this.state.highScore) {
        this.state.highScore = this.state.score;
      }
      this.emit("sfx", "warning_drum");
      this.emit("change", this.state);
    }
  };

  // src/scene/NileValleyScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var BASIN_LAYOUT = {
    north: {
      id: "north",
      rectLeft: { x: 0.255, y: 0.145, w: 0.175, h: 0.175 },
      rectRight: { x: 0.565, y: 0.15, w: 0.17, h: 0.165 },
      sluicePos: { x: 0.435, y: 0.23 },
      labelPos: { x: 0.34, y: 0.22 }
    },
    central: {
      id: "central",
      rectLeft: { x: 0.205, y: 0.355, w: 0.205, h: 0.24 },
      rectRight: { x: 0.575, y: 0.355, w: 0.21, h: 0.24 },
      sluicePos: { x: 0.415, y: 0.47 },
      labelPos: { x: 0.31, y: 0.46 }
    },
    south: {
      id: "south",
      rectLeft: { x: 0.245, y: 0.655, w: 0.185, h: 0.215 },
      rectRight: { x: 0.58, y: 0.66, w: 0.2, h: 0.21 },
      sluicePos: { x: 0.44, y: 0.76 },
      labelPos: { x: 0.34, y: 0.75 }
    }
  };
  var SPILLWAY_POS = { x: 0.225, y: 0.54 };
  var GRANARY_POS = { x: 0.705, y: 0.27 };
  var NileValleyScene = class extends import_phaser.default.Scene {
    sim;
    bg;
    waterOverlay;
    basinOverlay;
    fxOverlay;
    granarySprite;
    feluccas = [];
    basinLabels = {};
    sluiceMarkers = {};
    spillwayMarker;
    particles = [];
    animTime = 0;
    locustTimer = 0;
    // Map transform metrics
    mapX = 0;
    mapY = 0;
    mapW = 1280;
    mapH = 720;
    onSimChange;
    onSimPulse;
    onResizeBound;
    constructor() {
      super({ key: "NileValleyScene" });
    }
    bindSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("nile_valley", "assets/backgrounds/nile_valley.png");
      this.load.image("granary", "assets/sprites/granary.png");
      this.load.image("felucca", "assets/sprites/felucca.png");
    }
    create() {
      this.animTime = 0;
      this.particles = [];
      this.feluccas = [];
      this.basinLabels = {};
      this.sluiceMarkers = {};
      this.bg = this.add.image(0, 0, "nile_valley").setOrigin(0.5, 0.5).setDepth(0);
      this.waterOverlay = this.add.graphics().setDepth(2);
      this.basinOverlay = this.add.graphics().setDepth(3);
      this.fxOverlay = this.add.graphics().setDepth(8);
      this.granarySprite = this.add.image(0, 0, "granary").setOrigin(0.5, 0.5).setDepth(5);
      for (let i = 0; i < 3; i++) {
        const sp = this.add.image(0, 0, "felucca").setOrigin(0.5, 0.5).setDepth(6);
        const dir = i % 2 === 0 ? -1 : 1;
        sp.setRotation(dir === -1 ? 0 : Math.PI);
        this.feluccas.push({
          sprite: sp,
          progress: (i * 0.34 + 0.15) % 1,
          speed: 0.022 + i * 6e-3,
          dir,
          laneOffset: (i - 1) * 0.022
        });
      }
      for (const id of BASIN_IDS) {
        const label = this.add.text(0, 0, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#fdf5df",
          backgroundColor: "rgba(35, 22, 12, 0.78)",
          padding: { x: 7, y: 3 },
          align: "center"
        }).setOrigin(0.5, 0.5).setDepth(10).setInteractive({ useHandCursor: true });
        label.on("pointerdown", () => {
          if (!this.sim || this.sim.state.screen !== "playing") return;
          if (this.sim.state.season === "akhet") {
            this.sim.toggleSluice(id);
            this.spawnSplash(BASIN_LAYOUT[id].sluicePos.x, BASIN_LAYOUT[id].sluicePos.y, 4449772, 14);
          } else if (this.sim.state.season === "peret") {
            if (this.sim.getIdleWorkers() > 0) {
              this.sim.adjustBasinFarmers(id, 1);
            } else {
              this.sim.adjustBasinFarmers(id, -1);
            }
          }
        });
        this.basinLabels[id] = label;
        const marker = this.createGateMarker(() => {
          if (!this.sim || this.sim.state.screen !== "playing") return;
          if (this.sim.state.season === "akhet") {
            this.sim.toggleSluice(id);
            this.spawnSplash(BASIN_LAYOUT[id].sluicePos.x, BASIN_LAYOUT[id].sluicePos.y, 4449772, 16);
          }
        });
        this.sluiceMarkers[id] = marker;
      }
      this.spillwayMarker = this.createGateMarker(() => {
        if (!this.sim || this.sim.state.screen !== "playing") return;
        if (this.sim.state.season === "akhet") {
          this.sim.toggleSpillway();
          this.spawnSplash(SPILLWAY_POS.x, SPILLWAY_POS.y, 15891778, 18);
        }
      });
      if (this.sim) {
        this.onSimChange = () => this.refreshSceneFromState();
        this.onSimPulse = (kind) => this.handlePulse(kind);
        this.sim.on("change", this.onSimChange);
        this.sim.on("visualPulse", this.onSimPulse);
      }
      this.onResizeBound = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.layoutScene(this.scale.width, this.scale.height);
      this.refreshSceneFromState();
      this.events.once("shutdown", () => {
        if (this.sim && this.onSimChange) this.sim.off("change", this.onSimChange);
        if (this.sim && this.onSimPulse) this.sim.off("visualPulse", this.onSimPulse);
        if (this.onResizeBound) this.scale.off("resize", this.onResizeBound);
      });
    }
    createGateMarker(onClick) {
      const container = this.add.container(0, 0).setDepth(11);
      const circle = this.add.circle(0, 0, 14, 1811629, 0.95).setStrokeStyle(2.5, 2825490);
      const icon = this.add.text(0, 0, "\u224B", {
        fontFamily: "Spectral, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#ffffff"
      }).setOrigin(0.5, 0.5);
      container.add([circle, icon]);
      container.setData("circle", circle);
      container.setData("icon", icon);
      circle.setInteractive({ useHandCursor: true });
      circle.on("pointerdown", onClick);
      return container;
    }
    mapToWorld(nx, ny) {
      return {
        x: this.mapX + (nx - 0.5) * this.mapW,
        y: this.mapY + (ny - 0.5) * this.mapH
      };
    }
    layoutScene(width, height) {
      if (!this.bg) return;
      const texW = 2048;
      const texH = 1024;
      const scale = Math.max(width / texW, height / texH);
      this.mapW = texW * scale;
      this.mapH = texH * scale;
      this.mapX = width * 0.5;
      this.mapY = height * 0.52;
      this.bg.setPosition(this.mapX, this.mapY).setDisplaySize(this.mapW, this.mapH);
      const gPos = this.mapToWorld(GRANARY_POS.x, GRANARY_POS.y);
      const granarySize = Math.max(54, Math.min(96, this.mapW * 0.065));
      this.granarySprite.setPosition(gPos.x, gPos.y).setDisplaySize(granarySize, granarySize);
      const boatSize = Math.max(26, Math.min(46, this.mapW * 0.032));
      for (const f of this.feluccas) {
        f.sprite.setDisplaySize(boatSize, boatSize);
      }
      for (const id of BASIN_IDS) {
        const cfg = BASIN_LAYOUT[id];
        const lPos = this.mapToWorld(cfg.labelPos.x, cfg.labelPos.y);
        this.basinLabels[id]?.setPosition(lPos.x, lPos.y);
        const sPos = this.mapToWorld(cfg.sluicePos.x, cfg.sluicePos.y);
        this.sluiceMarkers[id]?.setPosition(sPos.x, sPos.y);
      }
      const spPos = this.mapToWorld(SPILLWAY_POS.x, SPILLWAY_POS.y);
      this.spillwayMarker.setPosition(spPos.x, spPos.y);
    }
    handlePulse(kind) {
      if (kind === "harvest") {
        for (const id of BASIN_IDS) {
          const c = BASIN_LAYOUT[id].labelPos;
          this.spawnSplash(c.x, c.y, 15910987, 14);
        }
      } else if (kind === "locusts") {
        this.locustTimer = 5;
      } else if (kind === "caravan") {
        this.spawnSplash(0.84, 0.48, 15251020, 16);
      }
    }
    spawnSplash(nx, ny, color, count) {
      const p = this.mapToWorld(nx, ny);
      for (let i = 0; i < count; i++) {
        const ang = Math.PI * 2 * i / count + Math.random() * 0.4;
        const spd = 28 + Math.random() * 65;
        this.particles.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.35,
          color,
          size: 3 + Math.random() * 3.5
        });
      }
    }
    refreshSceneFromState() {
      if (!this.sim || !this.spillwayMarker) return;
      const s = this.sim.state;
      const inPlay = s.screen === "playing";
      const previewAkhet = this.sim.computeAkhetPreview();
      const previewPeret = this.sim.computePeretPreview();
      for (const id of BASIN_IDS) {
        const b = s.basins[id];
        const label = this.basinLabels[id];
        const marker = this.sluiceMarkers[id];
        if (!label || !marker) continue;
        label.setVisible(inPlay);
        marker.setVisible(inPlay && s.season === "akhet");
        if (s.season === "akhet") {
          const silt = previewAkhet.basinProjectedSilt[id];
          label.setText(`${b.name}
${b.sluiceOpen ? `OPEN \u2022 Silt ${silt}%` : "CLOSED"}`);
          const circle = marker.getData("circle");
          const icon = marker.getData("icon");
          circle.setFillStyle(b.sluiceOpen ? 1811629 : 9074004, 0.96);
          icon.setText(b.sluiceOpen ? "\u224B" : "\u2715");
        } else if (s.season === "peret") {
          const yld = previewPeret.basinProjectedYield[id];
          label.setText(`${b.name}
Silt ${b.silt}% \u2022 ${b.farmers}\u{1F477} (+${yld})`);
        } else {
          label.setText(`${b.name}
Harvested +${b.lastHarvest} \u{1F33E}`);
        }
      }
      this.spillwayMarker.setVisible(inPlay && s.season === "akhet");
      const spCircle = this.spillwayMarker.getData("circle");
      const spIcon = this.spillwayMarker.getData("icon");
      if (s.spillwayOpen) {
        spCircle.setFillStyle(14178866, 0.96);
        spIcon.setText("\u21C7");
      } else if (s.cubits > 19) {
        spCircle.setFillStyle(13187883, 0.96);
        spIcon.setText("!");
      } else {
        spCircle.setFillStyle(8152905, 0.9);
        spIcon.setText("\u21C7");
      }
    }
    stepVisuals(dtSec) {
      this.animTime += dtSec;
      if (this.locustTimer > 0) {
        this.locustTimer = Math.max(0, this.locustTimer - dtSec);
      }
      for (const f of this.feluccas) {
        f.progress += f.speed * dtSec * f.dir;
        if (f.progress < 0.04) f.progress = 0.96;
        if (f.progress > 0.96) f.progress = 0.04;
        const riverCenterX = 0.495 + Math.sin(f.progress * Math.PI * 2.2) * 0.025 + f.laneOffset;
        const pos = this.mapToWorld(riverCenterX, f.progress);
        f.sprite.setPosition(pos.x, pos.y);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life += dtSec;
        if (pt.life >= pt.maxLife) {
          this.particles.splice(i, 1);
        } else {
          pt.x += pt.vx * dtSec;
          pt.y += pt.vy * dtSec;
          pt.vx *= 0.95;
          pt.vy *= 0.95;
        }
      }
      this.drawDynamicOverlays();
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepVisuals(dt);
    }
    drawDynamicOverlays() {
      if (!this.waterOverlay || !this.basinOverlay || !this.fxOverlay || !this.sim) return;
      const s = this.sim.state;
      this.waterOverlay.clear();
      this.basinOverlay.clear();
      this.fxOverlay.clear();
      const floodNorm = import_phaser.default.Math.Clamp((s.cubits - 10) / 12, 0, 1);
      const surgeAlpha = s.season === "akhet" ? 0.22 + floodNorm * 0.26 : 0.12;
      const riverColor = s.season === "akhet" && s.cubits > 19 ? 1477027 : 2541264;
      for (let i = 0; i < 14; i++) {
        const t = (i / 14 + this.animTime * (s.season === "akhet" ? 0.08 : 0.04)) % 1;
        const cx = 0.495 + Math.sin(t * Math.PI * 2.2) * 0.025;
        const pos = this.mapToWorld(cx, t);
        const waveW = this.mapW * (0.045 + floodNorm * 0.028);
        this.waterOverlay.fillStyle(riverColor, surgeAlpha);
        this.waterOverlay.fillEllipse(pos.x, pos.y, waveW, 12);
        this.waterOverlay.fillStyle(14221311, surgeAlpha * 0.65);
        this.waterOverlay.fillEllipse(pos.x + Math.sin(this.animTime * 2 + i) * 8, pos.y, waveW * 0.5, 4);
      }
      if (s.season === "akhet" && s.spillwayOpen) {
        const p1 = this.mapToWorld(0.24, 0.53);
        const p2 = this.mapToWorld(0.02, 0.515);
        this.waterOverlay.lineStyle(10, 3133656, 0.78);
        this.waterOverlay.lineBetween(p1.x, p1.y, p2.x, p2.y);
        this.waterOverlay.lineStyle(3, 15269887, 0.85);
        const offset = this.animTime * 45 % 24;
        this.waterOverlay.lineBetween(p1.x - offset, p1.y, p2.x, p2.y);
      }
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 3.2);
      for (const id of BASIN_IDS) {
        const b = s.basins[id];
        const cfg = BASIN_LAYOUT[id];
        const rects = [cfg.rectLeft, cfg.rectRight];
        for (const r of rects) {
          const tl = this.mapToWorld(r.x, r.y);
          const w = r.w * this.mapW;
          const h = r.h * this.mapH;
          if (s.season === "akhet") {
            if (b.sluiceOpen) {
              const isDeluge = s.cubits > 19 && !s.spillwayOpen;
              const col = isDeluge ? 1472660 : 2015948;
              const alpha = isDeluge ? 0.52 + pulse * 0.14 : 0.36 + b.waterLevel / 100 * 0.2;
              this.basinOverlay.fillStyle(col, alpha);
              this.basinOverlay.fillRoundedRect(tl.x, tl.y, w, h, 8);
              this.basinOverlay.lineStyle(2, isDeluge ? 16742229 : 12385023, 0.75);
              this.basinOverlay.strokeRoundedRect(tl.x, tl.y, w, h, 8);
            } else {
              this.basinOverlay.fillStyle(13149284, 0.34);
              this.basinOverlay.fillRoundedRect(tl.x, tl.y, w, h, 8);
            }
          } else if (s.season === "peret") {
            const siltAlpha = import_phaser.default.Math.Clamp(b.silt / 100 * 0.42, 0.06, 0.42);
            this.basinOverlay.fillStyle(2760726, siltAlpha);
            this.basinOverlay.fillRoundedRect(tl.x, tl.y, w, h, 8);
            if (b.farmers > 0) {
              const greenAlpha = import_phaser.default.Math.Clamp(0.18 + b.farmers * 0.1, 0.18, 0.52);
              this.basinOverlay.fillStyle(3122004, greenAlpha);
              this.basinOverlay.fillRoundedRect(tl.x + 4, tl.y + 4, w - 8, h - 8, 6);
            }
          } else {
            if (b.lastHarvest > 0) {
              this.basinOverlay.fillStyle(15251002, 0.44 + pulse * 0.1);
              this.basinOverlay.fillRoundedRect(tl.x, tl.y, w, h, 8);
              this.basinOverlay.lineStyle(2, 16773288, 0.7);
              this.basinOverlay.strokeRoundedRect(tl.x, tl.y, w, h, 8);
            }
          }
        }
      }
      for (const pt of this.particles) {
        const a = 1 - pt.life / pt.maxLife;
        this.fxOverlay.fillStyle(pt.color, a);
        this.fxOverlay.fillCircle(pt.x, pt.y, pt.size * a);
      }
      if (this.locustTimer > 0 || s.activeEvent?.kind === "locusts") {
        this.fxOverlay.fillStyle(3811862, 0.72);
        for (let i = 0; i < 36; i++) {
          const lx = this.mapX + Math.sin(this.animTime * 2.4 + i * 1.7) * this.mapW * 0.24;
          const ly = this.mapY + Math.cos(this.animTime * 3.1 + i * 2.3) * this.mapH * 0.26;
          this.fxOverlay.fillEllipse(lx, ly, 6, 3);
        }
      }
    }
  };

  // src/ui/HudController.ts
  var SEASON_INFO = {
    akhet: { label: "Akhet \u2022 Inundation", dialDeg: 60, nextCta: "Advance to Peret \u2192" },
    peret: { label: "Peret \u2022 Planting", dialDeg: 180, nextCta: "Advance to Shemu \u2192" },
    shemu: { label: "Shemu \u2022 Harvest", dialDeg: 300, nextCta: "End Year & Next Flood \u2192" }
  };
  var HudController = class {
    sim;
    audio;
    toastTimeout = null;
    // Cached DOM references
    topBar = document.getElementById("top-bar");
    hudMiddle = document.getElementById("hud-middle");
    titleOverlay = document.getElementById("title-overlay");
    titleHighScore = document.getElementById("title-highscore");
    helpOverlay = document.getElementById("help-overlay");
    eventOverlay = document.getElementById("event-overlay");
    endOverlay = document.getElementById("end-overlay");
    dialNeedle = document.getElementById("season-dial-needle");
    hudYear = document.getElementById("hud-year");
    hudSeasonSub = document.getElementById("hud-season-sub");
    statGrain = document.getElementById("stat-grain");
    statLoyalty = document.getElementById("stat-loyalty");
    statDikes = document.getElementById("stat-dikes");
    statFavor = document.getElementById("stat-favor");
    statScore = document.getElementById("stat-score");
    nilometerFill = document.getElementById("nilometer-water-fill");
    nilometerCubits = document.getElementById("nilometer-cubits");
    nilometerStatus = document.getElementById("nilometer-status");
    vizierTip = document.getElementById("vizier-tip");
    actionTitle = document.getElementById("action-title");
    workersBadge = document.getElementById("workers-badge");
    actionBody = document.getElementById("action-body");
    btnAdvance = document.getElementById("btn-advance");
    btnMute = document.getElementById("btn-mute");
    chronicleToast = document.getElementById("chronicle-toast");
    eventKicker = document.getElementById("event-kicker");
    eventHeading = document.getElementById("event-heading");
    eventDesc = document.getElementById("event-desc");
    eventChoices = document.getElementById("event-choices");
    endKicker = document.getElementById("end-kicker");
    endHeading = document.getElementById("end-heading");
    endSummary = document.getElementById("end-summary");
    endStats = document.getElementById("end-stats");
    btnEndless = document.getElementById("btn-endless");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindStaticButtons();
      this.sim.on("change", (state) => this.render(state));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.render(this.sim.state);
    }
    bindStaticButtons() {
      const startAction = () => {
        void this.audio.unlockAndStartBgm();
        this.sim.startNewGame();
      };
      document.getElementById("btn-start")?.addEventListener("click", startAction);
      document.getElementById("btn-restart")?.addEventListener("click", startAction);
      document.getElementById("btn-endless")?.addEventListener("click", () => {
        void this.audio.unlockAndStartBgm();
        this.sim.continueEndless();
      });
      const openHelp = () => {
        void this.audio.unlockAndStartBgm();
        this.audio.playSfx("stone_click", 0.5);
        this.helpOverlay.classList.remove("hidden");
      };
      const closeHelp = () => {
        this.audio.playSfx("stone_click", 0.5);
        this.helpOverlay.classList.add("hidden");
      };
      document.getElementById("btn-help")?.addEventListener("click", openHelp);
      document.getElementById("btn-title-help")?.addEventListener("click", openHelp);
      document.getElementById("btn-help-close")?.addEventListener("click", closeHelp);
      document.getElementById("btn-help-ok")?.addEventListener("click", closeHelp);
      this.btnMute.addEventListener("click", () => {
        void this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      this.btnAdvance.addEventListener("click", () => {
        void this.audio.unlockAndStartBgm();
        this.sim.advanceSeason();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "m" || e.key === "M") {
          const muted = this.audio.toggleMute();
          this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
        } else if (e.key === "Escape" && !this.helpOverlay.classList.contains("hidden")) {
          closeHelp();
        } else if (e.key === "Enter" && this.sim.state.screen === "title" && this.helpOverlay.classList.contains("hidden")) {
          startAction();
        }
      });
    }
    showToast(msg) {
      this.chronicleToast.textContent = msg;
      this.chronicleToast.classList.remove("hidden");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.chronicleToast.classList.add("hidden");
      }, 5200);
    }
    render(s) {
      this.btnMute.textContent = this.audio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
      const isTitle = s.screen === "title";
      const isPlaying = s.screen === "playing";
      const isEnd = s.screen === "victory" || s.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.topBar.classList.toggle("hidden", isTitle);
      this.hudMiddle.classList.toggle("hidden", isTitle);
      this.endOverlay.classList.toggle("hidden", !isEnd);
      if (s.highScore > 0) {
        this.titleHighScore.textContent = `Best Stewardship Score: ${s.highScore}`;
        this.titleHighScore.classList.remove("hidden");
      }
      if (isTitle) return;
      const info = SEASON_INFO[s.season];
      this.dialNeedle.style.transform = `translate(-50%, -100%) rotate(${info.dialDeg}deg)`;
      this.hudYear.textContent = s.endless ? `Year ${s.year} (Endless)` : `Year ${s.year} / ${s.targetYears}`;
      this.hudSeasonSub.textContent = info.label;
      this.statGrain.textContent = `${s.grain} / ${s.maxGrain}`;
      this.statLoyalty.textContent = `${s.loyalty}%`;
      this.statDikes.textContent = `${s.dikes}%`;
      this.statFavor.textContent = `${s.favor}%`;
      this.statScore.textContent = `${s.score}`;
      this.setPillWarn(this.statGrain, s.grain < 60);
      this.setPillWarn(this.statLoyalty, s.loyalty < 35);
      this.setPillWarn(this.statDikes, s.dikes < 35);
      this.setPillWarn(this.statFavor, s.favor < 35);
      const pct = Math.max(4, Math.min(100, (s.cubits - 10) / 12 * 100));
      this.nilometerFill.style.height = `${pct}%`;
      this.nilometerCubits.innerHTML = `${s.cubits.toFixed(1)} <small>cubits</small>`;
      const band = getFloodBand(s.cubits);
      this.nilometerStatus.className = `cubit-badge badge-${band}`;
      this.nilometerStatus.textContent = band === "drought" ? "Low \u2022 Drought Risk" : band === "deluge" ? "High \u2022 Deluge Risk" : "Ideal Flood";
      this.vizierTip.textContent = this.sim.getVizierTip();
      this.btnAdvance.textContent = info.nextCta;
      this.btnAdvance.disabled = !isPlaying || Boolean(s.activeEvent);
      if (s.season === "akhet") {
        this.renderAkhetControls(s);
      } else if (s.season === "peret") {
        this.renderPeretControls(s);
      } else {
        this.renderShemuControls(s);
      }
      this.renderEventModal(s);
      if (isEnd) {
        this.renderEndModal(s);
      }
    }
    setPillWarn(el, warn) {
      el.closest(".stat-pill")?.classList.toggle("stat-warn", warn);
    }
    renderAkhetControls(s) {
      const preview = this.sim.computeAkhetPreview();
      const idle = this.sim.getIdleWorkers();
      this.actionTitle.textContent = "Akhet \u2022 Flood Control";
      this.workersBadge.textContent = `Idle: ${idle} / ${s.totalFarmers}`;
      let html = `<div class="section-label">Basin Sluices &amp; Spillway</div><div class="akhet-grid">`;
      for (const id of BASIN_IDS) {
        const b = s.basins[id];
        const silt = preview.basinProjectedSilt[id];
        const shortName = b.name.replace(" Basin", "");
        html += `
        <div class="control-card card-tile">
          <div class="control-row">
            <span class="control-name">${shortName}</span>
            <span class="tile-stat">${silt}%</span>
          </div>
          <div class="mini-bar-wrap"><div class="mini-bar-fill bar-silt" style="width:${silt}%"></div></div>
          <button type="button" class="toggle-btn tile-btn ${b.sluiceOpen ? "is-open" : "is-closed"}" data-sluice="${id}">
            ${b.sluiceOpen ? "OPEN" : "CLOSED"}
          </button>
        </div>
      `;
      }
      const dikeDeltaStr = preview.projectedDikeDelta >= 0 ? `+${preview.projectedDikeDelta}%` : `${preview.projectedDikeDelta}%`;
      html += `
      <div class="control-card card-tile ${preview.dikeRiskWarning ? "card-alert" : ""}">
        <div class="control-row">
          <span class="control-name">Spillway</span>
          <span class="tile-stat">Dike ${dikeDeltaStr}</span>
        </div>
        <div class="control-meta">Eff. ${preview.effectiveCubits.toFixed(1)} cubits</div>
        <button type="button" class="toggle-btn tile-btn ${s.spillwayOpen ? "is-spillway-open" : "is-closed"}" data-spillway="1">
          ${s.spillwayOpen ? "VENTING" : "SEALED"}
        </button>
      </div>
    </div>`;
      const shortWorks = {
        dikes: { name: "Dikes", bonus: "+10% Integrity" },
        canals: { name: "Canals", bonus: "+14% Silt Flow" },
        granary: { name: "Granary", bonus: "+45 Grain Cap" },
        temple: { name: "Temple", bonus: "+5 Favor/+3 Loy" }
      };
      html += `<div class="section-label">Public Works (Idle Farmers)</div><div class="akhet-grid">`;
      for (const wid of PUBLIC_WORK_IDS) {
        const meta = shortWorks[wid];
        const assigned = s.publicWorks[wid];
        html += `
        <div class="control-card card-tile">
          <div class="control-name">${meta.name}</div>
          <div class="control-meta">${meta.bonus}</div>
          <div class="stepper tile-stepper">
            <button type="button" class="step-btn" data-work="${wid}" data-delta="-1" ${assigned <= 0 ? "disabled" : ""}>\u2212</button>
            <span class="step-val">${assigned}</span>
            <button type="button" class="step-btn" data-work="${wid}" data-delta="1" ${idle <= 0 ? "disabled" : ""}>+</button>
          </div>
        </div>
      `;
      }
      html += `</div>`;
      this.actionBody.innerHTML = html;
      this.actionBody.querySelectorAll("[data-sluice]").forEach((btn) => {
        btn.addEventListener("click", () => this.sim.toggleSluice(btn.dataset.sluice));
      });
      this.actionBody.querySelector("[data-spillway]")?.addEventListener("click", () => {
        this.sim.toggleSpillway();
      });
      this.actionBody.querySelectorAll("[data-work]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sim.adjustPublicWork(btn.dataset.work, Number(btn.dataset.delta));
        });
      });
    }
    renderPeretControls(s) {
      const preview = this.sim.computePeretPreview();
      const idle = this.sim.getIdleWorkers();
      this.actionTitle.textContent = "Peret \u2022 Basin Planting";
      this.workersBadge.textContent = `Idle: ${idle} / ${s.totalFarmers}`;
      let html = `<div class="section-label">Assign Farmers to Kemet Silt</div>`;
      for (const id of BASIN_IDS) {
        const b = s.basins[id];
        const yld = preview.basinProjectedYield[id];
        html += `
        <div class="control-card ${b.damaged ? "card-alert" : ""}">
          <div class="control-row">
            <div>
              <div class="control-name">${b.name} (${b.silt}% Silt)</div>
              <div class="control-meta">Est. Harvest: <strong>+${yld} Grain</strong>${b.damaged ? " \u2022 Eroded" : ""}</div>
            </div>
            <div class="stepper">
              <button type="button" class="step-btn" data-basin="${id}" data-delta="-1" ${b.farmers <= 0 ? "disabled" : ""}>\u2212</button>
              <span class="step-val">${b.farmers}</span>
              <button type="button" class="step-btn" data-basin="${id}" data-delta="1" ${idle <= 0 ? "disabled" : ""}>+</button>
            </div>
          </div>
          <div class="mini-bar-wrap"><div class="mini-bar-fill bar-silt" style="width:${b.silt}%"></div></div>
        </div>
      `;
      }
      html += `
      <div class="control-card">
        <div class="control-row">
          <span class="control-name">Projected Shemu Harvest</span>
          <strong style="color: var(--emerald)">+${preview.totalProjectedYield} Grain</strong>
        </div>
        <div class="control-meta">Tip: Place more farmers in high-silt basins for maximum yield.</div>
      </div>
    `;
      this.actionBody.innerHTML = html;
      this.actionBody.querySelectorAll("[data-basin]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sim.adjustBasinFarmers(btn.dataset.basin, Number(btn.dataset.delta));
        });
      });
    }
    renderShemuControls(s) {
      const preview = this.sim.computeShemuPreview();
      this.actionTitle.textContent = "Shemu \u2022 Harvest & Rations";
      this.workersBadge.textContent = `Harvest: +${preview.harvestedThisSeason}`;
      let html = `
      <div class="control-card">
        <div class="control-row">
          <span class="control-name">Pharaoh\u2019s Royal Tribute</span>
          <strong>\u2212${preview.tributeDue} Grain</strong>
        </div>
        <div class="control-meta">Paid from granaries at year\u2019s end (+4 Favor).</div>
      </div>

      <div class="section-label">Populace Grain Rations</div>
      <div class="ration-grid">
    `;
      ["scant", "standard", "generous"].forEach((lvl) => {
        const cfg = RATION_CONFIG[lvl];
        const active = s.rationLevel === lvl ? "active" : "";
        const loy = cfg.loyaltyDelta >= 0 ? `+${cfg.loyaltyDelta}` : `${cfg.loyaltyDelta}`;
        html += `
        <button type="button" class="ration-btn ${active}" data-ration="${lvl}">
          <span>${cfg.label}</span>
          <small>\u2212${cfg.grain} \u{1F33E}</small>
          <small>${loy}% Loy</small>
        </button>
      `;
      });
      html += `</div>`;
      const canAffordBanquet = s.grain >= preview.tributeDue + preview.rationCost + BANQUET_COST;
      html += `
      <div class="section-label">Harvest Festival</div>
      <div class="control-card">
        <div class="control-row">
          <div>
            <div class="control-name">Banquet of Hathor</div>
            <div class="control-meta">\u2212${BANQUET_COST} Grain \u2192 +18% Loyalty, +6% Favor</div>
          </div>
          <button type="button" class="toggle-btn ${s.hostBanquet ? "is-open" : "is-closed"}" data-banquet="1" ${!canAffordBanquet && !s.hostBanquet ? "disabled" : ""}>
            ${s.hostBanquet ? "HOSTING" : "SKIP"}
          </button>
        </div>
      </div>

      <div class="control-card ${preview.projectedGrain < 40 ? "card-alert" : ""}">
        <div class="control-row">
          <span class="control-name">Granary After Year End</span>
          <strong>${preview.projectedGrain} / ${s.maxGrain}</strong>
        </div>
        <div class="mini-bar-wrap"><div class="mini-bar-fill bar-wheat" style="width:${Math.round(preview.projectedGrain / s.maxGrain * 100)}%"></div></div>
      </div>
    `;
      this.actionBody.innerHTML = html;
      this.actionBody.querySelectorAll("[data-ration]").forEach((btn) => {
        btn.addEventListener("click", () => this.sim.setRationLevel(btn.dataset.ration));
      });
      this.actionBody.querySelector("[data-banquet]")?.addEventListener("click", () => {
        this.sim.toggleBanquet();
      });
    }
    renderEventModal(s) {
      const ev = s.activeEvent;
      if (!ev) {
        this.eventOverlay.classList.add("hidden");
        return;
      }
      this.eventKicker.textContent = ev.kicker;
      this.eventHeading.textContent = ev.title;
      this.eventDesc.textContent = ev.description;
      this.eventChoices.innerHTML = ev.choices.map(
        (c) => `
        <button type="button" class="event-choice-btn" data-choice="${c.id}" ${c.canAfford ? "" : "disabled"}>
          <span class="choice-title">${c.label}</span>
          <span class="choice-effect">${c.effectText}</span>
        </button>
      `
      ).join("");
      this.eventChoices.querySelectorAll("[data-choice]").forEach((btn) => {
        btn.addEventListener("click", () => this.sim.resolveEventChoice(btn.dataset.choice));
      });
      this.eventOverlay.classList.remove("hidden");
    }
    renderEndModal(s) {
      const isWin = s.screen === "victory";
      this.endKicker.textContent = isWin ? "Seven-Year Cycle Complete" : "Stewardship Ended";
      this.endHeading.textContent = isWin ? "Grand Vizier of the Two Lands!" : "Dynasty in Crisis";
      this.endSummary.textContent = isWin ? "You mastered Akhet, Peret, and Shemu \u2014 keeping Egypt fed through both surging floods and the lean drought years." : s.gameOverReason;
      this.endStats.innerHTML = `
      <div class="end-stat"><span>Years Stewards</span><strong>${s.year}</strong></div>
      <div class="end-stat"><span>Final Score</span><strong>${s.score}</strong></div>
      <div class="end-stat"><span>Droughts Survived</span><strong>${s.droughtsSurvived}</strong></div>
      <div class="end-stat"><span>Banquets Hosted</span><strong>${s.banquetsHosted}</strong></div>
      <div class="end-stat"><span>Monuments Built</span><strong>${s.monumentsBuilt}</strong></div>
      <div class="end-stat"><span>Best Score</span><strong>${s.highScore}</strong></div>
    `;
      this.btnEndless.classList.toggle("hidden", !isWin);
    }
  };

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

  // src/audio.ts
  var TRACKS = {
    bgm: "assets/audio/nile_bgm.mp3",
    water_rush: "assets/audio/water_rush.wav",
    stone_click: "assets/audio/stone_click.wav",
    harvest_chime: "assets/audio/harvest_chime.wav",
    season_gong: "assets/audio/season_gong.wav",
    warning_drum: "assets/audio/warning_drum.wav"
  };
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "nilometer_muted",
        defaultSfxMinGapMs: 50
      });
    }
    async unlockAndStartBgm() {
      await this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load(TRACKS);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, volume = 0.72) {
      if (!this.loaded) {
        void this.unlockAndStartBgm();
        return;
      }
      this.audio.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/main.ts
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const savedHighScore = await loadState("nilometer_high_score", 0);
    const safeHighScore = Number.isFinite(savedHighScore) ? savedHighScore : 0;
    const sim = new NileSimulation(safeHighScore);
    const audio = new AudioController();
    const valleyScene = new NileValleyScene();
    valleyScene.bindSimulation(sim);
    sim.on("sfx", (key) => audio.playSfx(key));
    let lastSavedScore = safeHighScore;
    sim.on("change", (state) => {
      if (state.highScore > lastSavedScore) {
        lastSavedScore = state.highScore;
        void saveState("nilometer_high_score", state.highScore);
      }
    });
    const unlockOnce = () => {
      void audio.unlockAndStartBgm();
    };
    window.addEventListener("pointerdown", unlockOnce, { once: true });
    window.addEventListener("keydown", unlockOnce, { once: true });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#d9b677",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scene: [valleyScene]
    };
    const phaserGame = new import_phaser2.default.Game(config);
    const hud = new HudController(sim, audio);
    void hud;
    phaserGame.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
    });
    const gameHandle = {
      get state() {
        const s = sim.state;
        return {
          screen: s.screen === "victory" ? "gameover" : s.screen,
          rawScreen: s.screen,
          score: s.score,
          lives: s.dikes > 0 && s.loyalty > 0 && s.favor > 0 ? 1 : 0,
          year: s.year,
          season: s.season,
          cubits: s.cubits,
          grain: s.grain,
          loyalty: s.loyalty,
          dikes: s.dikes,
          favor: s.favor,
          player: { x: 0, y: 0 }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 30));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          valleyScene.stepVisuals(dt);
        }
      },
      pause() {
        phaserGame.scene.pause("NileValleyScene");
      },
      resume() {
        phaserGame.scene.resume("NileValleyScene");
      },
      startGame() {
        sim.startNewGame();
      },
      advanceSeason() {
        if (sim.state.activeEvent) {
          const firstAffordable = sim.state.activeEvent.choices.find((c) => c.canAfford);
          if (firstAffordable) sim.resolveEventChoice(firstAffordable.id);
        }
        sim.advanceSeason();
      }
    };
    window.game = gameHandle;
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLThNVjZOWi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3NjZW5lL05pbGVWYWxsZXlTY2VuZS50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IE5pbGVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IE5pbGVWYWxsZXlTY2VuZSB9IGZyb20gJy4vc2NlbmUvTmlsZVZhbGxleVNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgQXVkaW9Db250cm9sbGVyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IEdhbWVIYW5kbGUgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgdHJ5IHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gUHJvY2VlZCBldmVuIGlmIGZvbnQgcmVhZGluZXNzIHJlamVjdHMgaW4gaGVhZGxlc3MgZW52aXJvbm1lbnRzXG4gIH1cblxuICBjb25zdCBzYXZlZEhpZ2hTY29yZSA9IGF3YWl0IGxvYWRTdGF0ZTxudW1iZXI+KCduaWxvbWV0ZXJfaGlnaF9zY29yZScsIDApO1xuICBjb25zdCBzYWZlSGlnaFNjb3JlID0gTnVtYmVyLmlzRmluaXRlKHNhdmVkSGlnaFNjb3JlKSA/IHNhdmVkSGlnaFNjb3JlIDogMDtcblxuICBjb25zdCBzaW0gPSBuZXcgTmlsZVNpbXVsYXRpb24oc2FmZUhpZ2hTY29yZSk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvQ29udHJvbGxlcigpO1xuICBjb25zdCB2YWxsZXlTY2VuZSA9IG5ldyBOaWxlVmFsbGV5U2NlbmUoKTtcbiAgdmFsbGV5U2NlbmUuYmluZFNpbXVsYXRpb24oc2ltKTtcblxuICAvLyBXaXJlIGF1ZGlvICYgcGVyc2lzdGVudCBoaWdoIHNjb3JlXG4gIHNpbS5vbignc2Z4JywgKGtleSkgPT4gYXVkaW8ucGxheVNmeChrZXkpKTtcbiAgbGV0IGxhc3RTYXZlZFNjb3JlID0gc2FmZUhpZ2hTY29yZTtcbiAgc2ltLm9uKCdjaGFuZ2UnLCAoc3RhdGUpID0+IHtcbiAgICBpZiAoc3RhdGUuaGlnaFNjb3JlID4gbGFzdFNhdmVkU2NvcmUpIHtcbiAgICAgIGxhc3RTYXZlZFNjb3JlID0gc3RhdGUuaGlnaFNjb3JlO1xuICAgICAgdm9pZCBzYXZlU3RhdGUoJ25pbG9tZXRlcl9oaWdoX3Njb3JlJywgc3RhdGUuaGlnaFNjb3JlKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIFVubG9jayBhdWRpbyBvbiBmaXJzdCBwb2ludGVyIG9yIGtleWJvYXJkIGdlc3R1cmUgYW55d2hlcmVcbiAgY29uc3QgdW5sb2NrT25jZSA9ICgpID0+IHtcbiAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gIH07XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIHVubG9ja09uY2UsIHsgb25jZTogdHJ1ZSB9KTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB1bmxvY2tPbmNlLCB7IG9uY2U6IHRydWUgfSk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtcm9vdCcsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNkOWI2NzcnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgIH0sXG4gICAgc2NlbmU6IFt2YWxsZXlTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcbiAgdm9pZCBodWQ7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIHBoYXNlckdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGV2KSA9PiB7XG4gICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBhdXRvbWF0ZWQgaW5zcGVjdGlvbiAmIHBsYXl0ZXN0aW5nXG4gIGNvbnN0IGdhbWVIYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3QgcyA9IHNpbS5zdGF0ZTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4gPT09ICd2aWN0b3J5JyA/ICdnYW1lb3ZlcicgOiBzLnNjcmVlbixcbiAgICAgICAgcmF3U2NyZWVuOiBzLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHMuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBzLmRpa2VzID4gMCAmJiBzLmxveWFsdHkgPiAwICYmIHMuZmF2b3IgPiAwID8gMSA6IDAsXG4gICAgICAgIHllYXI6IHMueWVhcixcbiAgICAgICAgc2Vhc29uOiBzLnNlYXNvbixcbiAgICAgICAgY3ViaXRzOiBzLmN1Yml0cyxcbiAgICAgICAgZ3JhaW46IHMuZ3JhaW4sXG4gICAgICAgIGxveWFsdHk6IHMubG95YWx0eSxcbiAgICAgICAgZGlrZXM6IHMuZGlrZXMsXG4gICAgICAgIGZhdm9yOiBzLmZhdm9yLFxuICAgICAgICBwbGF5ZXI6IHsgeDogMCwgeTogMCB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogMzApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHZhbGxleVNjZW5lLnN0ZXBWaXN1YWxzKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5wYXVzZSgnTmlsZVZhbGxleVNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBwaGFzZXJHYW1lLnNjZW5lLnJlc3VtZSgnTmlsZVZhbGxleVNjZW5lJyk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBzaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSxcbiAgICBhZHZhbmNlU2Vhc29uKCkge1xuICAgICAgaWYgKHNpbS5zdGF0ZS5hY3RpdmVFdmVudCkge1xuICAgICAgICBjb25zdCBmaXJzdEFmZm9yZGFibGUgPSBzaW0uc3RhdGUuYWN0aXZlRXZlbnQuY2hvaWNlcy5maW5kKChjKSA9PiBjLmNhbkFmZm9yZCk7XG4gICAgICAgIGlmIChmaXJzdEFmZm9yZGFibGUpIHNpbS5yZXNvbHZlRXZlbnRDaG9pY2UoZmlyc3RBZmZvcmRhYmxlLmlkKTtcbiAgICAgIH1cbiAgICAgIHNpbS5hZHZhbmNlU2Vhc29uKCk7XG4gICAgfSxcbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IGdhbWVIYW5kbGU7XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgdHlwZSB7XG4gIEFjdGl2ZUV2ZW50LFxuICBBa2hldFByZXZpZXcsXG4gIEJhc2luSWQsXG4gIEJhc2luU3RhdGUsXG4gIEZsb29kQmFuZCxcbiAgR2FtZVN0YXRlLFxuICBQZXJldFByZXZpZXcsXG4gIFB1YmxpY1dvcmtJZCxcbiAgUmF0aW9uTGV2ZWwsXG4gIFNlYXNvbklkLFxuICBTaGVtdVByZXZpZXcsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgQkFTSU5fSURTOiBCYXNpbklkW10gPSBbJ25vcnRoJywgJ2NlbnRyYWwnLCAnc291dGgnXTtcbmV4cG9ydCBjb25zdCBQVUJMSUNfV09SS19JRFM6IFB1YmxpY1dvcmtJZFtdID0gWydkaWtlcycsICdjYW5hbHMnLCAnZ3JhbmFyeScsICd0ZW1wbGUnXTtcblxuZXhwb3J0IGNvbnN0IFBVQkxJQ19XT1JLX01FVEE6IFJlY29yZDxcbiAgUHVibGljV29ya0lkLFxuICB7IG5hbWU6IHN0cmluZzsgZGVzYzogc3RyaW5nIH1cbj4gPSB7XG4gIGRpa2VzOiB7XG4gICAgbmFtZTogJ0Rpa2UgUmVpbmZvcmNlbWVudCcsXG4gICAgZGVzYzogJysxMCUgRGlrZSBJbnRlZ3JpdHkgcGVyIGZhcm1lcicsXG4gIH0sXG4gIGNhbmFsczoge1xuICAgIG5hbWU6ICdDYW5hbCBEcmVkZ2luZycsXG4gICAgZGVzYzogJysxNCUgc2lsdCBmbG93IGluIG9wZW4gYmFzaW5zJyxcbiAgfSxcbiAgZ3JhbmFyeToge1xuICAgIG5hbWU6ICdHcmFuYXJ5IEV4cGFuc2lvbicsXG4gICAgZGVzYzogJys0NSBtYXggR3JhaW4gc3RvcmFnZSBjYXBhY2l0eScsXG4gIH0sXG4gIHRlbXBsZToge1xuICAgIG5hbWU6ICdUZW1wbGUgJiBPYmVsaXNrIFdvcmtzJyxcbiAgICBkZXNjOiAnKzUgUm95YWwgRmF2b3IgJiArMyBMb3lhbHR5JyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBSQVRJT05fQ09ORklHOiBSZWNvcmQ8XG4gIFJhdGlvbkxldmVsLFxuICB7IGxhYmVsOiBzdHJpbmc7IGdyYWluOiBudW1iZXI7IGxveWFsdHlEZWx0YTogbnVtYmVyIH1cbj4gPSB7XG4gIHNjYW50OiB7IGxhYmVsOiAnU2NhbnQnLCBncmFpbjogMzUsIGxveWFsdHlEZWx0YTogLTE0IH0sXG4gIHN0YW5kYXJkOiB7IGxhYmVsOiAnU3RhbmRhcmQnLCBncmFpbjogNjUsIGxveWFsdHlEZWx0YTogMyB9LFxuICBnZW5lcm91czogeyBsYWJlbDogJ0dlbmVyb3VzJywgZ3JhaW46IDk1LCBsb3lhbHR5RGVsdGE6IDEzIH0sXG59O1xuXG5leHBvcnQgY29uc3QgQkFOUVVFVF9DT1NUID0gMzU7XG5cbi8vIEN1cmF0ZWQgNy15ZWFyIE5pbGUgZmxvb2QgY3ljbGUgKGN1Yml0cykgdGVhY2hpbmcgcmVhbCBzZWFzb25hbCBoeWRyb2xvZ3k6XG4vLyBZMTogSWRlYWwsIFkyOiBIaWdoIERlbHVnZSAodGVhY2hlcyBzcGlsbHdheSksIFkzOiBBYnVuZGFudCwgWTQ6IExlYW4gV2FybmluZyxcbi8vIFk1LVk2OiBTZXZlbi1ZZWFyIERyb3VnaHQgTGVhbiBZZWFycywgWTc6IEdyYW5kIFJlbmV3YWwhXG5jb25zdCBCQVNFX0ZMT09EX0NVUlZFID0gWzE2LjUsIDIwLjUsIDE3LjUsIDEzLjAsIDExLjUsIDEyLjUsIDE4LjBdO1xuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgdikpO1xufVxuXG5mdW5jdGlvbiByb3VuZDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgucm91bmQodiAqIDEwKSAvIDEwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Rmxvb2RCYW5kKGN1Yml0czogbnVtYmVyKTogRmxvb2RCYW5kIHtcbiAgaWYgKGN1Yml0cyA8IDE0KSByZXR1cm4gJ2Ryb3VnaHQnO1xuICBpZiAoY3ViaXRzID4gMTkpIHJldHVybiAnZGVsdWdlJztcbiAgcmV0dXJuICdpZGVhbCc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltdWxhdGlvbkV2ZW50cyB7XG4gIGNoYW5nZTogKHN0YXRlOiBHYW1lU3RhdGUpID0+IHZvaWQ7XG4gIHNmeDogKGtleTogJ3dhdGVyX3J1c2gnIHwgJ3N0b25lX2NsaWNrJyB8ICdoYXJ2ZXN0X2NoaW1lJyB8ICdzZWFzb25fZ29uZycgfCAnd2FybmluZ19kcnVtJykgPT4gdm9pZDtcbiAgdG9hc3Q6IChtZXNzYWdlOiBzdHJpbmcpID0+IHZvaWQ7XG4gIHZpc3VhbFB1bHNlOiAoa2luZDogJ3NsdWljZScgfCAnc3BpbGx3YXknIHwgJ2hhcnZlc3QnIHwgJ2xvY3VzdHMnIHwgJ2NhcmF2YW4nIHwgJ3NlYXNvbicpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBOaWxlU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW11bGF0aW9uRXZlbnRzPiB7XG4gIHB1YmxpYyBzdGF0ZTogR2FtZVN0YXRlO1xuICBwcml2YXRlIHJuZ1NlZWQgPSAxMzM3O1xuXG4gIGNvbnN0cnVjdG9yKGhpZ2hTY29yZSA9IDApIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZShoaWdoU2NvcmUsICd0aXRsZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBuZXh0UmFuZCgpOiBudW1iZXIge1xuICAgIC8vIERldGVybWluaXN0aWMgTENHIGZvciByZXByb2R1Y2libGUgc2ltdWxhdGlvblxuICAgIHRoaXMucm5nU2VlZCA9ICh0aGlzLnJuZ1NlZWQgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMucm5nU2VlZCAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUJhc2lucygpOiBSZWNvcmQ8QmFzaW5JZCwgQmFzaW5TdGF0ZT4ge1xuICAgIHJldHVybiB7XG4gICAgICBub3J0aDoge1xuICAgICAgICBpZDogJ25vcnRoJyxcbiAgICAgICAgbmFtZTogJ05vcnRoIEJhc2luJyxcbiAgICAgICAgc3VidGl0bGU6ICdEZWx0YSBFZGdlJyxcbiAgICAgICAgc2x1aWNlT3BlbjogdHJ1ZSxcbiAgICAgICAgc2lsdDogNjUsXG4gICAgICAgIHdhdGVyTGV2ZWw6IDY1LFxuICAgICAgICBmYXJtZXJzOiAyLFxuICAgICAgICBsYXN0SGFydmVzdDogMCxcbiAgICAgICAgZGFtYWdlZDogZmFsc2UsXG4gICAgICB9LFxuICAgICAgY2VudHJhbDoge1xuICAgICAgICBpZDogJ2NlbnRyYWwnLFxuICAgICAgICBuYW1lOiAnQ2VudHJhbCBCYXNpbicsXG4gICAgICAgIHN1YnRpdGxlOiAnUm95YWwgRmllbGRzJyxcbiAgICAgICAgc2x1aWNlT3BlbjogdHJ1ZSxcbiAgICAgICAgc2lsdDogNzUsXG4gICAgICAgIHdhdGVyTGV2ZWw6IDcwLFxuICAgICAgICBmYXJtZXJzOiAyLFxuICAgICAgICBsYXN0SGFydmVzdDogMCxcbiAgICAgICAgZGFtYWdlZDogZmFsc2UsXG4gICAgICB9LFxuICAgICAgc291dGg6IHtcbiAgICAgICAgaWQ6ICdzb3V0aCcsXG4gICAgICAgIG5hbWU6ICdTb3V0aCBCYXNpbicsXG4gICAgICAgIHN1YnRpdGxlOiAnVXBwZXIgVGVycmFjZScsXG4gICAgICAgIHNsdWljZU9wZW46IHRydWUsXG4gICAgICAgIHNpbHQ6IDYwLFxuICAgICAgICB3YXRlckxldmVsOiA2MCxcbiAgICAgICAgZmFybWVyczogMixcbiAgICAgICAgbGFzdEhhcnZlc3Q6IDAsXG4gICAgICAgIGRhbWFnZWQ6IGZhbHNlLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdGUoaGlnaFNjb3JlOiBudW1iZXIsIHNjcmVlbjogR2FtZVN0YXRlWydzY3JlZW4nXSk6IEdhbWVTdGF0ZSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHllYXI6IDEsXG4gICAgICB0YXJnZXRZZWFyczogNyxcbiAgICAgIGVuZGxlc3M6IGZhbHNlLFxuICAgICAgc2Vhc29uOiAnYWtoZXQnLFxuICAgICAgY3ViaXRzOiBCQVNFX0ZMT09EX0NVUlZFWzBdLFxuICAgICAgZ3JhaW46IDE0NSxcbiAgICAgIG1heEdyYWluOiAyNjAsXG4gICAgICBsb3lhbHR5OiA3OCxcbiAgICAgIGRpa2VzOiA4NixcbiAgICAgIGZhdm9yOiA3NixcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgaGlnaFNjb3JlLFxuICAgICAgdG90YWxGYXJtZXJzOiA2LFxuICAgICAgc3BpbGx3YXlPcGVuOiBmYWxzZSxcbiAgICAgIGJhc2luczogdGhpcy5jcmVhdGVCYXNpbnMoKSxcbiAgICAgIHB1YmxpY1dvcmtzOiB7IGRpa2VzOiAyLCBjYW5hbHM6IDIsIGdyYW5hcnk6IDEsIHRlbXBsZTogMSB9LFxuICAgICAgcmF0aW9uTGV2ZWw6ICdzdGFuZGFyZCcsXG4gICAgICBob3N0QmFucXVldDogZmFsc2UsXG4gICAgICBoYXJ2ZXN0ZWRUaGlzWWVhcjogMCxcbiAgICAgIGxhc3RDaHJvbmljbGU6ICdZZWFyIDEgQWtoZXQgYmVnaW5zLiBUaGUgTmlsZSByaXNlcyB0byAxNi41IGN1Yml0cyBcdTIwMTQgYSBwcm9taXNpbmcgZmxvb2QuJyxcbiAgICAgIGFjdGl2ZUV2ZW50OiBudWxsLFxuICAgICAgZ2FtZU92ZXJSZWFzb246ICcnLFxuICAgICAgbW9udW1lbnRzQnVpbHQ6IDAsXG4gICAgICBkcm91Z2h0c1N1cnZpdmVkOiAwLFxuICAgICAgYmFucXVldHNIb3N0ZWQ6IDAsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5ybmdTZWVkID0gMTMzNyArIE1hdGguZmxvb3IoRGF0ZS5ub3coKSAlIDk5Nyk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKHRoaXMuc3RhdGUuaGlnaFNjb3JlLCAncGxheWluZycpO1xuICAgIHRoaXMuc3luY0Jhc2luV2F0ZXJQcmV2aWV3KCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc2Vhc29uX2dvbmcnKTtcbiAgICB0aGlzLmVtaXQoJ3Zpc3VhbFB1bHNlJywgJ3NlYXNvbicpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgY29udGludWVFbmRsZXNzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3ZpY3RvcnknKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5lbmRsZXNzID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmJlZ2luTmV4dFllYXIoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzZWFzb25fZ29uZycpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0SGlnaFNjb3JlKHNjb3JlOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoc2NvcmUgPiB0aGlzLnN0YXRlLmhpZ2hTY29yZSkge1xuICAgICAgdGhpcy5zdGF0ZS5oaWdoU2NvcmUgPSBzY29yZTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldEFzc2lnbmVkV29ya2VycygpOiBudW1iZXIge1xuICAgIGlmICh0aGlzLnN0YXRlLnNlYXNvbiA9PT0gJ2FraGV0Jykge1xuICAgICAgcmV0dXJuIFBVQkxJQ19XT1JLX0lEUy5yZWR1Y2UoKHN1bSwgaWQpID0+IHN1bSArIHRoaXMuc3RhdGUucHVibGljV29ya3NbaWRdLCAwKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuc2Vhc29uID09PSAncGVyZXQnKSB7XG4gICAgICByZXR1cm4gQkFTSU5fSURTLnJlZHVjZSgoc3VtLCBpZCkgPT4gc3VtICsgdGhpcy5zdGF0ZS5iYXNpbnNbaWRdLmZhcm1lcnMsIDApO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy5zdGF0ZS50b3RhbEZhcm1lcnM7XG4gIH1cblxuICBwdWJsaWMgZ2V0SWRsZVdvcmtlcnMoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS50b3RhbEZhcm1lcnMgLSB0aGlzLmdldEFzc2lnbmVkV29ya2VycygpKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVTbHVpY2UoYmFzaW5JZDogQmFzaW5JZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuc2Vhc29uICE9PSAnYWtoZXQnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgYmFzaW4gPSB0aGlzLnN0YXRlLmJhc2luc1tiYXNpbklkXTtcbiAgICBiYXNpbi5zbHVpY2VPcGVuID0gIWJhc2luLnNsdWljZU9wZW47XG4gICAgdGhpcy5zeW5jQmFzaW5XYXRlclByZXZpZXcoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YXRlcl9ydXNoJyk7XG4gICAgdGhpcy5lbWl0KCd2aXN1YWxQdWxzZScsICdzbHVpY2UnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVNwaWxsd2F5KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuc2Vhc29uICE9PSAnYWtoZXQnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zcGlsbHdheU9wZW4gPSAhdGhpcy5zdGF0ZS5zcGlsbHdheU9wZW47XG4gICAgdGhpcy5zeW5jQmFzaW5XYXRlclByZXZpZXcoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YXRlcl9ydXNoJyk7XG4gICAgdGhpcy5lbWl0KCd2aXN1YWxQdWxzZScsICdzcGlsbHdheScpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgYWRqdXN0UHVibGljV29yayh3b3JrSWQ6IFB1YmxpY1dvcmtJZCwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuc2Vhc29uICE9PSAnYWtoZXQnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgY3VycmVudCA9IHRoaXMuc3RhdGUucHVibGljV29ya3Nbd29ya0lkXTtcbiAgICBpZiAoZGVsdGEgPiAwICYmIHRoaXMuZ2V0SWRsZVdvcmtlcnMoKSA8PSAwKSByZXR1cm47XG4gICAgaWYgKGRlbHRhIDwgMCAmJiBjdXJyZW50IDw9IDApIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnB1YmxpY1dvcmtzW3dvcmtJZF0gPSBjbGFtcChjdXJyZW50ICsgZGVsdGEsIDAsIHRoaXMuc3RhdGUudG90YWxGYXJtZXJzKTtcbiAgICB0aGlzLnN5bmNCYXNpbldhdGVyUHJldmlldygpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0b25lX2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBhZGp1c3RCYXNpbkZhcm1lcnMoYmFzaW5JZDogQmFzaW5JZCwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuc2Vhc29uICE9PSAncGVyZXQnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgYmFzaW4gPSB0aGlzLnN0YXRlLmJhc2luc1tiYXNpbklkXTtcbiAgICBpZiAoZGVsdGEgPiAwICYmIHRoaXMuZ2V0SWRsZVdvcmtlcnMoKSA8PSAwKSByZXR1cm47XG4gICAgaWYgKGRlbHRhIDwgMCAmJiBiYXNpbi5mYXJtZXJzIDw9IDApIHJldHVybjtcbiAgICBiYXNpbi5mYXJtZXJzID0gY2xhbXAoYmFzaW4uZmFybWVycyArIGRlbHRhLCAwLCB0aGlzLnN0YXRlLnRvdGFsRmFybWVycyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc3RvbmVfY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHNldFJhdGlvbkxldmVsKGxldmVsOiBSYXRpb25MZXZlbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuc2Vhc29uICE9PSAnc2hlbXUnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5yYXRpb25MZXZlbCA9IGxldmVsO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0b25lX2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVCYW5xdWV0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuc2Vhc29uICE9PSAnc2hlbXUnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5ob3N0QmFucXVldCA9ICF0aGlzLnN0YXRlLmhvc3RCYW5xdWV0O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgdGhpcy5zdGF0ZS5ob3N0QmFucXVldCA/ICdoYXJ2ZXN0X2NoaW1lJyA6ICdzdG9uZV9jbGljaycpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgY29tcHV0ZUFraGV0UHJldmlldygpOiBBa2hldFByZXZpZXcge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IGVmZmVjdGl2ZUN1Yml0cyA9IHMuc3BpbGx3YXlPcGVuID8gcm91bmQxKHMuY3ViaXRzIC0gMy41KSA6IHMuY3ViaXRzO1xuICAgIGNvbnN0IG9wZW5Db3VudCA9IEJBU0lOX0lEUy5maWx0ZXIoKGlkKSA9PiBzLmJhc2luc1tpZF0uc2x1aWNlT3BlbikubGVuZ3RoO1xuICAgIGNvbnN0IGNhbmFsQm9udXMgPSAxICsgcy5wdWJsaWNXb3Jrcy5jYW5hbHMgKiAwLjE0O1xuICAgIGNvbnN0IGRpa2VSZXBhaXIgPSBzLnB1YmxpY1dvcmtzLmRpa2VzICogMTA7XG5cbiAgICAvLyBQcmVzc3VyZSBvbiBkaWtlczogPjE4LjUgZWZmZWN0aXZlIGN1Yml0cyBzdHJhaW5zIGRpa2VzIGhlYXZpbHkhXG4gICAgbGV0IGZsb29kRGFtYWdlID0gMDtcbiAgICBpZiAoZWZmZWN0aXZlQ3ViaXRzID4gMTguNSkge1xuICAgICAgZmxvb2REYW1hZ2UgPSBNYXRoLnJvdW5kKChlZmZlY3RpdmVDdWJpdHMgLSAxOC4yKSAqIDExLjUpO1xuICAgICAgLy8gQ2xvc2luZyBhbGwgc2x1aWNlcyB0cmFwcyBzdXJnZSBpbiB0aGUgbWFpbiByaXZlciBjaGFubmVsIC0+IGV4dHJhIHByZXNzdXJlXG4gICAgICBpZiAob3BlbkNvdW50ID09PSAwKSBmbG9vZERhbWFnZSArPSAxMDtcbiAgICB9IGVsc2UgaWYgKGVmZmVjdGl2ZUN1Yml0cyA+IDE3LjUpIHtcbiAgICAgIGZsb29kRGFtYWdlID0gNDtcbiAgICB9IGVsc2Uge1xuICAgICAgZmxvb2REYW1hZ2UgPSAyOyAvLyBub3JtYWwgc2Vhc29uYWwgd2VhclxuICAgIH1cblxuICAgIGNvbnN0IHByb2plY3RlZERpa2VEZWx0YSA9IGRpa2VSZXBhaXIgLSBmbG9vZERhbWFnZTtcbiAgICBjb25zdCBkaWtlUmlza1dhcm5pbmcgPSBlZmZlY3RpdmVDdWJpdHMgPiAxOC44ICYmICFzLnNwaWxsd2F5T3BlbjtcblxuICAgIC8vIFNpbHQgcGVyIG9wZW4gYmFzaW46XG4gICAgLy8gSW4gZHJvdWdodCAoPDE0IGN1Yml0cyksIHNwcmVhZGluZyB3YXRlciBhY3Jvc3MgMyBiYXNpbnMgZGlsdXRlcyBzaWx0O1xuICAgIC8vIGZvY3VzaW5nIG9uIDEtMiBiYXNpbnMgY29uY2VudHJhdGVzIHdhdGVyICsgY2FuYWwgZHJlZGdpbmcgYm9vc3RzIGNhcHR1cmUhXG4gICAgY29uc3QgYmFzaW5Qcm9qZWN0ZWRTaWx0OiBSZWNvcmQ8QmFzaW5JZCwgbnVtYmVyPiA9IHsgbm9ydGg6IDAsIGNlbnRyYWw6IDAsIHNvdXRoOiAwIH07XG4gICAgY29uc3QgZWxldmF0aW9uTW9kOiBSZWNvcmQ8QmFzaW5JZCwgbnVtYmVyPiA9IHtcbiAgICAgIGNlbnRyYWw6IDEuMDgsIC8vIGxvd2VzdCwgcmljaGVzdCByb3lhbCBmbG9vZHBsYWluXG4gICAgICBub3J0aDogMC45OCwgICAvLyBkZWx0YSBlZGdlXG4gICAgICBzb3V0aDogMC45NCwgICAvLyBzbGlnaHRseSBoaWdoZXIgdGVycmFjZVxuICAgIH07XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIEJBU0lOX0lEUykge1xuICAgICAgY29uc3QgYiA9IHMuYmFzaW5zW2lkXTtcbiAgICAgIGlmICghYi5zbHVpY2VPcGVuKSB7XG4gICAgICAgIGJhc2luUHJvamVjdGVkU2lsdFtpZF0gPSAxMjsgLy8gcGFyY2hlZCByZXNpZHVhbCBzb2lsXG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBsZXQgYmFzZVNpbHQgPSAwO1xuICAgICAgaWYgKGVmZmVjdGl2ZUN1Yml0cyA8IDE0KSB7XG4gICAgICAgIC8vIExvdyBmbG9vZDogc2hhcmluZyBhbW9uZyBmZXdlciBiYXNpbnMgY29uY2VudHJhdGVzIHByZWNpb3VzIHdhdGVyXG4gICAgICAgIGNvbnN0IGZvY3VzQm9udXMgPSBvcGVuQ291bnQgPT09IDEgPyAxLjQyIDogb3BlbkNvdW50ID09PSAyID8gMS4xOCA6IDAuODY7XG4gICAgICAgIGJhc2VTaWx0ID0gKChlZmZlY3RpdmVDdWJpdHMgLSA4LjUpIC8gNS41KSAqIDYyICogZm9jdXNCb251cztcbiAgICAgIH0gZWxzZSBpZiAoZWZmZWN0aXZlQ3ViaXRzIDw9IDE4LjUpIHtcbiAgICAgICAgLy8gSWRlYWwgS2VtZXQgaW51bmRhdGlvblxuICAgICAgICBiYXNlU2lsdCA9IDcyICsgKChlZmZlY3RpdmVDdWJpdHMgLSAxNCkgLyA0LjUpICogMjY7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBPdmVyLWZsb29kaW5nIGVyb2RlcyB0b3Bzb2lsIGlmIGRpa2VzIGFyZSBvdmVyd2hlbG1lZFxuICAgICAgICBjb25zdCBlcm9zaW9uID0gKGVmZmVjdGl2ZUN1Yml0cyAtIDE4LjUpICogMTE7XG4gICAgICAgIGJhc2VTaWx0ID0gTWF0aC5tYXgoMzgsIDk0IC0gZXJvc2lvbik7XG4gICAgICB9XG5cbiAgICAgIC8vIFNwaWxsd2F5IHNhZmVseSB2ZW50cyBleGNlc3Mgd2F0ZXIgYXQgYSBzbWFsbCBzaWx0IGNvc3RcbiAgICAgIGlmIChzLnNwaWxsd2F5T3BlbiAmJiBzLmN1Yml0cyA8PSAxOSkge1xuICAgICAgICBiYXNlU2lsdCAqPSAwLjgyO1xuICAgICAgfSBlbHNlIGlmIChzLnNwaWxsd2F5T3Blbikge1xuICAgICAgICBiYXNlU2lsdCAqPSAwLjkyO1xuICAgICAgfVxuXG4gICAgICBiYXNpblByb2plY3RlZFNpbHRbaWRdID0gTWF0aC5yb3VuZChjbGFtcChiYXNlU2lsdCAqIGNhbmFsQm9udXMgKiBlbGV2YXRpb25Nb2RbaWRdLCAxMCwgMTAwKSk7XG4gICAgfVxuXG4gICAgY29uc3QgYXZnT3BlblNpbHQgPVxuICAgICAgb3BlbkNvdW50ID4gMFxuICAgICAgICA/IEJBU0lOX0lEUy5maWx0ZXIoKGlkKSA9PiBzLmJhc2luc1tpZF0uc2x1aWNlT3BlbikucmVkdWNlKFxuICAgICAgICAgICAgKHN1bSwgaWQpID0+IHN1bSArIGJhc2luUHJvamVjdGVkU2lsdFtpZF0sXG4gICAgICAgICAgICAwXG4gICAgICAgICAgKSAvIG9wZW5Db3VudFxuICAgICAgICA6IDA7XG5cbiAgICByZXR1cm4ge1xuICAgICAgZWZmZWN0aXZlQ3ViaXRzLFxuICAgICAgZmxvb2RCYW5kOiBnZXRGbG9vZEJhbmQocy5jdWJpdHMpLFxuICAgICAgYmFzaW5Qcm9qZWN0ZWRTaWx0LFxuICAgICAgcHJvamVjdGVkRGlrZURlbHRhLFxuICAgICAgZGlrZVJpc2tXYXJuaW5nLFxuICAgICAgc2lsdFdhcm5pbmc6IG9wZW5Db3VudCA9PT0gMCB8fCBhdmdPcGVuU2lsdCA8IDQ4LFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgY29tcHV0ZVBlcmV0UHJldmlldygpOiBQZXJldFByZXZpZXcge1xuICAgIGNvbnN0IGJhc2luUHJvamVjdGVkWWllbGQ6IFJlY29yZDxCYXNpbklkLCBudW1iZXI+ID0geyBub3J0aDogMCwgY2VudHJhbDogMCwgc291dGg6IDAgfTtcbiAgICBsZXQgdG90YWxQcm9qZWN0ZWRZaWVsZCA9IDA7XG4gICAgY29uc3QgbG95YWx0eUZhY3RvciA9IDAuNzggKyAodGhpcy5zdGF0ZS5sb3lhbHR5IC8gMTAwKSAqIDAuMzQ7IC8vIDAuNzh4IC4uIDEuMTJ4XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIEJBU0lOX0lEUykge1xuICAgICAgY29uc3QgYiA9IHRoaXMuc3RhdGUuYmFzaW5zW2lkXTtcbiAgICAgIGlmIChiLmZhcm1lcnMgPD0gMCkge1xuICAgICAgICBiYXNpblByb2plY3RlZFlpZWxkW2lkXSA9IDA7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgLy8gRGltaW5pc2hpbmcgcmV0dXJucyBhYm92ZSAzIGZhcm1lcnMgcGVyIGJhc2luXG4gICAgICBjb25zdCBlZmZlY3RpdmVMYWJvciA9IGIuZmFybWVycyA8PSAzID8gYi5mYXJtZXJzIDogMyArIChiLmZhcm1lcnMgLSAzKSAqIDAuNjU7XG4gICAgICBjb25zdCByYXdZaWVsZCA9IGVmZmVjdGl2ZUxhYm9yICogKGIuc2lsdCAqIDAuMzYgKyA1KSAqIGxveWFsdHlGYWN0b3I7XG4gICAgICBjb25zdCBkYW1hZ2VQZW5hbHR5ID0gYi5kYW1hZ2VkID8gMC43OCA6IDEuMDtcbiAgICAgIGNvbnN0IHkgPSBNYXRoLnJvdW5kKHJhd1lpZWxkICogZGFtYWdlUGVuYWx0eSk7XG4gICAgICBiYXNpblByb2plY3RlZFlpZWxkW2lkXSA9IHk7XG4gICAgICB0b3RhbFByb2plY3RlZFlpZWxkICs9IHk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHsgYmFzaW5Qcm9qZWN0ZWRZaWVsZCwgdG90YWxQcm9qZWN0ZWRZaWVsZCB9O1xuICB9XG5cbiAgcHVibGljIGNvbXB1dGVTaGVtdVByZXZpZXcoKTogU2hlbXVQcmV2aWV3IHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBjb25zdCBiYXNlVHJpYnV0ZSA9IDI4ICsgTWF0aC5taW4ocy55ZWFyIC0gMSwgNikgKiA1O1xuICAgIGNvbnN0IGZhdm9yRGlzY291bnQgPSBzLmZhdm9yID49IDgwID8gNSA6IDA7XG4gICAgY29uc3QgdHJpYnV0ZUR1ZSA9IE1hdGgubWF4KDIwLCBiYXNlVHJpYnV0ZSAtIGZhdm9yRGlzY291bnQpO1xuICAgIGNvbnN0IHJhdGlvbiA9IFJBVElPTl9DT05GSUdbcy5yYXRpb25MZXZlbF07XG4gICAgY29uc3QgYmFucXVldENvc3QgPSBzLmhvc3RCYW5xdWV0ID8gQkFOUVVFVF9DT1NUIDogMDtcbiAgICBjb25zdCBuZXRHcmFpbkRlbHRhID0gLSh0cmlidXRlRHVlICsgcmF0aW9uLmdyYWluICsgYmFucXVldENvc3QpO1xuICAgIGNvbnN0IHByb2plY3RlZEdyYWluID0gY2xhbXAocy5ncmFpbiArIG5ldEdyYWluRGVsdGEsIDAsIHMubWF4R3JhaW4pO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIGhhcnZlc3RlZFRoaXNTZWFzb246IHMuaGFydmVzdGVkVGhpc1llYXIsXG4gICAgICB0cmlidXRlRHVlLFxuICAgICAgcmF0aW9uQ29zdDogcmF0aW9uLmdyYWluLFxuICAgICAgcmF0aW9uTG95YWx0eURlbHRhOiByYXRpb24ubG95YWx0eURlbHRhLFxuICAgICAgYmFucXVldENvc3QsXG4gICAgICBuZXRHcmFpbkRlbHRhLFxuICAgICAgcHJvamVjdGVkR3JhaW4sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0Jhc2luV2F0ZXJQcmV2aWV3KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNlYXNvbiAhPT0gJ2FraGV0JykgcmV0dXJuO1xuICAgIGNvbnN0IHByZXZpZXcgPSB0aGlzLmNvbXB1dGVBa2hldFByZXZpZXcoKTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIEJBU0lOX0lEUykge1xuICAgICAgY29uc3QgYiA9IHRoaXMuc3RhdGUuYmFzaW5zW2lkXTtcbiAgICAgIGIud2F0ZXJMZXZlbCA9IGIuc2x1aWNlT3BlblxuICAgICAgICA/IGNsYW1wKE1hdGgucm91bmQoKHByZXZpZXcuZWZmZWN0aXZlQ3ViaXRzIC0gOSkgKiA4LjUpLCAxOCwgMTAwKVxuICAgICAgICA6IDY7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldFZpemllclRpcCgpOiBzdHJpbmcge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGlmIChzLnNlYXNvbiA9PT0gJ2FraGV0Jykge1xuICAgICAgaWYgKHMuY3ViaXRzID4gMTkgJiYgIXMuc3BpbGx3YXlPcGVuKSB7XG4gICAgICAgIHJldHVybiAnRGVsdWdlIGFsZXJ0ISBPcGVuIHRoZSBFbWVyZ2VuY3kgU3BpbGx3YXkgdG8gc2F2ZSBvdXIgZGlrZXMgZnJvbSB3YXNob3V0Lic7XG4gICAgICB9XG4gICAgICBpZiAocy5jdWJpdHMgPCAxNCkge1xuICAgICAgICByZXR1cm4gJ0xvdyBOaWxlISBGb2N1cyBzbHVpY2VzIG9uIDIgYmFzaW5zIGFuZCBhc3NpZ24gZmFybWVycyB0byBDYW5hbCBEcmVkZ2luZy4nO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuZ2V0SWRsZVdvcmtlcnMoKSA+IDApIHtcbiAgICAgICAgcmV0dXJuIGBBc3NpZ24gJHt0aGlzLmdldElkbGVXb3JrZXJzKCl9IGlkbGUgZmFybWVyKHMpIHRvIFB1YmxpYyBXb3JrcyB3aGlsZSBmaWVsZHMgZmxvb2QuYDtcbiAgICAgIH1cbiAgICAgIHJldHVybiAnSWRlYWwgS2VtZXQgZmxvb2QhIFNsdWljZXMgYW5kIHB1YmxpYyB3b3JrcyBsb29rIHN0ZWFkeSBcdTIwMTQgYWR2YW5jZSB0byBQZXJldC4nO1xuICAgIH1cbiAgICBpZiAocy5zZWFzb24gPT09ICdwZXJldCcpIHtcbiAgICAgIGlmICh0aGlzLmdldElkbGVXb3JrZXJzKCkgPiAwKSB7XG4gICAgICAgIHJldHVybiBgUGxhY2UgJHt0aGlzLmdldElkbGVXb3JrZXJzKCl9IGlkbGUgZmFybWVyKHMpIG9udG8geW91ciByaWNoZXN0IGJsYWNrLXNpbHQgYmFzaW5zLmA7XG4gICAgICB9XG4gICAgICByZXR1cm4gJ0Zhcm1lcnMgYXJlIHNvd2luZyBiYXJsZXkgYW5kIGVtbWVyIHdoZWF0LiBBZHZhbmNlIHRvIFNoZW11IGZvciBoYXJ2ZXN0ISc7XG4gICAgfVxuICAgIC8vIFNoZW11XG4gICAgaWYgKHMubG95YWx0eSA8IDQ1ICYmICFzLmhvc3RCYW5xdWV0ICYmIHMuZ3JhaW4gPj0gQkFOUVVFVF9DT1NUICsgNjApIHtcbiAgICAgIHJldHVybiAnV29ya2VyIHNwaXJpdHMgYXJlIGxvdy4gSG9zdCB0aGUgQmFucXVldCBvZiBIYXRob3IgdG8gcmVzdG9yZSBsb3lhbHR5ISc7XG4gICAgfVxuICAgIGlmIChzLmdyYWluIDwgOTUpIHtcbiAgICAgIHJldHVybiAnR3JhbmFyaWVzIGFyZSBsZWFuIFx1MjAxNCByYXRpb24gY2FyZWZ1bGx5IHRvIHN1cnZpdmUgdXBjb21pbmcgZHJvdWdodCB5ZWFycy4nO1xuICAgIH1cbiAgICByZXR1cm4gJ0hhcnZlc3QgaXMgc3RvcmVkISBTZXQgcmF0aW9ucyBhbmQgcGF5IFJveWFsIFRyaWJ1dGUgdG8gY29tcGxldGUgdGhlIHllYXIuJztcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlU2Vhc29uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHJldHVybjtcblxuICAgIGlmICh0aGlzLnN0YXRlLnNlYXNvbiA9PT0gJ2FraGV0Jykge1xuICAgICAgdGhpcy5yZXNvbHZlQWtoZXQoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuc2Vhc29uID09PSAncGVyZXQnKSB7XG4gICAgICB0aGlzLnJlc29sdmVQZXJldCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnJlc29sdmVTaGVtdSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVzb2x2ZUFraGV0KCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IHByZXZpZXcgPSB0aGlzLmNvbXB1dGVBa2hldFByZXZpZXcoKTtcblxuICAgIC8vIEFwcGx5IHNpbHQgJiBkYW1hZ2UgdG8gZWFjaCBiYXNpblxuICAgIGxldCB3YXNoZWRPdXQgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIEJBU0lOX0lEUykge1xuICAgICAgY29uc3QgYiA9IHMuYmFzaW5zW2lkXTtcbiAgICAgIGIuc2lsdCA9IHByZXZpZXcuYmFzaW5Qcm9qZWN0ZWRTaWx0W2lkXTtcbiAgICAgIGIud2F0ZXJMZXZlbCA9IDA7IC8vIHdhdGVycyByZWNlZGUgaW4gUGVyZXRcbiAgICAgIGIuZGFtYWdlZCA9IHByZXZpZXcuZWZmZWN0aXZlQ3ViaXRzID4gMTkuNSAmJiBiLnNsdWljZU9wZW4gJiYgIXMuc3BpbGx3YXlPcGVuO1xuICAgICAgaWYgKGIuZGFtYWdlZCkgd2FzaGVkT3V0ID0gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBBcHBseSBwdWJsaWMgd29ya3Mgb3V0Y29tZXNcbiAgICBzLmRpa2VzID0gY2xhbXAocy5kaWtlcyArIHByZXZpZXcucHJvamVjdGVkRGlrZURlbHRhLCAwLCAxMDApO1xuICAgIGlmIChzLnB1YmxpY1dvcmtzLmdyYW5hcnkgPiAwKSB7XG4gICAgICBzLm1heEdyYWluID0gTWF0aC5taW4oNjAwLCBzLm1heEdyYWluICsgcy5wdWJsaWNXb3Jrcy5ncmFuYXJ5ICogNDUpO1xuICAgIH1cbiAgICBpZiAocy5wdWJsaWNXb3Jrcy50ZW1wbGUgPiAwKSB7XG4gICAgICBzLmZhdm9yID0gY2xhbXAocy5mYXZvciArIHMucHVibGljV29ya3MudGVtcGxlICogNSwgMCwgMTAwKTtcbiAgICAgIHMubG95YWx0eSA9IGNsYW1wKHMubG95YWx0eSArIHMucHVibGljV29ya3MudGVtcGxlICogMywgMCwgMTAwKTtcbiAgICAgIHMubW9udW1lbnRzQnVpbHQgKz0gcy5wdWJsaWNXb3Jrcy50ZW1wbGU7XG4gICAgICBzLnNjb3JlICs9IHMucHVibGljV29ya3MudGVtcGxlICogMjU7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgY2F0YXN0cm9waGljIGRpa2UgY29sbGFwc2VcbiAgICBpZiAocy5kaWtlcyA8PSAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJHYW1lT3ZlcihcbiAgICAgICAgJ0NhdGFzdHJvcGhpYyBGbG9vZCBXYXNob3V0ISBUaGUgTmlsZSBicmVhY2hlZCB0aGUgb3V0ZXIgZGlrZXMgYW5kIHN3ZXB0IGF3YXkgdGhlIHJveWFsIHZhbGxleS4nXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRyYW5zaXRpb24gdG8gUGVyZXQgYW5kIGF1dG8tZGlzdHJpYnV0ZSBmYXJtZXJzIHNtYXJ0bHkgdG8gc2lsdC1yaWNoIGJhc2luc1xuICAgIHMuc2Vhc29uID0gJ3BlcmV0JztcbiAgICB0aGlzLmF1dG9TdWdnZXN0UGVyZXRGYXJtZXJzKCk7XG5cbiAgICBjb25zdCBzdW1tYXJ5ID0gd2FzaGVkT3V0XG4gICAgICA/IGBXYXRlcnMgcmVjZWRlZCwgYnV0IGhlYXZ5IHN1cmdlcyBlcm9kZWQgZmxvb2RlZCBkaWtlcyAoRGlrZXMgJHtzLmRpa2VzfSUpLiBQbGFudCBjYXJlZnVsbHkhYFxuICAgICAgOiBgQWtoZXQgcmVjZWRlcywgbGVhdmluZyByaWNoIEtlbWV0IHNpbHQuIEFzc2lnbiBmYXJtZXJzIGFjcm9zcyB0aGUgYmFzaW5zIHRvIHNvdyBjcm9wcy5gO1xuICAgIHMubGFzdENocm9uaWNsZSA9IHN1bW1hcnk7XG5cbiAgICAvLyBUcmlnZ2VyIFBlcmV0IHNlYXNvbmFsIGV2ZW50IChMb2N1c3RzIG9yIE5vbWFkaWMgQ2FyYXZhbilcbiAgICB0aGlzLm1heWJlVHJpZ2dlckV2ZW50KCdwZXJldCcpO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCB3YXNoZWRPdXQgPyAnd2FybmluZ19kcnVtJyA6ICdzZWFzb25fZ29uZycpO1xuICAgIHRoaXMuZW1pdCgndmlzdWFsUHVsc2UnLCAnc2Vhc29uJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIHN1bW1hcnkpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgcyk7XG4gIH1cblxuICBwcml2YXRlIGF1dG9TdWdnZXN0UGVyZXRGYXJtZXJzKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IHNvcnRlZCA9IFsuLi5CQVNJTl9JRFNdLnNvcnQoKGEsIGIpID0+IHMuYmFzaW5zW2JdLnNpbHQgLSBzLmJhc2luc1thXS5zaWx0KTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIEJBU0lOX0lEUykgcy5iYXNpbnNbaWRdLmZhcm1lcnMgPSAwO1xuICAgIGxldCByZW1haW5pbmcgPSBzLnRvdGFsRmFybWVycztcbiAgICAvLyBEaXN0cmlidXRlIHJvdWdobHkgcHJvcG9ydGlvbmFsIHRvIHRvcCBzaWx0IGJhc2luc1xuICAgIGNvbnN0IHdlaWdodHMgPSBbMywgMiwgMV07XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzb3J0ZWQubGVuZ3RoICYmIHJlbWFpbmluZyA+IDA7IGkrKykge1xuICAgICAgY29uc3QgZ2l2ZSA9IE1hdGgubWluKHJlbWFpbmluZywgd2VpZ2h0c1tpXSk7XG4gICAgICBzLmJhc2luc1tzb3J0ZWRbaV1dLmZhcm1lcnMgKz0gZ2l2ZTtcbiAgICAgIHJlbWFpbmluZyAtPSBnaXZlO1xuICAgIH1cbiAgICBpZiAocmVtYWluaW5nID4gMCkge1xuICAgICAgcy5iYXNpbnNbc29ydGVkWzBdXS5mYXJtZXJzICs9IHJlbWFpbmluZztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlc29sdmVQZXJldCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBjb25zdCBwcmV2aWV3ID0gdGhpcy5jb21wdXRlUGVyZXRQcmV2aWV3KCk7XG5cbiAgICBsZXQgdG90YWxIYXJ2ZXN0ID0gMDtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIEJBU0lOX0lEUykge1xuICAgICAgY29uc3QgeSA9IHByZXZpZXcuYmFzaW5Qcm9qZWN0ZWRZaWVsZFtpZF07XG4gICAgICBzLmJhc2luc1tpZF0ubGFzdEhhcnZlc3QgPSB5O1xuICAgICAgdG90YWxIYXJ2ZXN0ICs9IHk7XG4gICAgfVxuXG4gICAgcy5oYXJ2ZXN0ZWRUaGlzWWVhciA9IHRvdGFsSGFydmVzdDtcbiAgICBzLmdyYWluID0gY2xhbXAocy5ncmFpbiArIHRvdGFsSGFydmVzdCwgMCwgcy5tYXhHcmFpbik7XG4gICAgcy5zY29yZSArPSB0b3RhbEhhcnZlc3QgKiAyO1xuICAgIHMuc2Vhc29uID0gJ3NoZW11JztcbiAgICBzLmhvc3RCYW5xdWV0ID0gZmFsc2U7XG5cbiAgICBjb25zdCBzdW1tYXJ5ID0gYFNoZW11IEhhcnZlc3QhICR7dG90YWxIYXJ2ZXN0fSBtZWFzdXJlcyBvZiBnb2xkZW4gZ3JhaW4gZmlsbGVkIHRoZSBSb3lhbCBHcmFuYXJ5LmA7XG4gICAgcy5sYXN0Q2hyb25pY2xlID0gc3VtbWFyeTtcblxuICAgIC8vIFRyaWdnZXIgU2hlbXUgc2Vhc29uYWwgZXZlbnQgKFJveWFsIEF1ZGl0IG9yIENhcmF2YW4pXG4gICAgdGhpcy5tYXliZVRyaWdnZXJFdmVudCgnc2hlbXUnKTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2hhcnZlc3RfY2hpbWUnKTtcbiAgICB0aGlzLmVtaXQoJ3Zpc3VhbFB1bHNlJywgJ2hhcnZlc3QnKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0Jywgc3VtbWFyeSk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCBzKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVzb2x2ZVNoZW11KCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IHByZXZpZXcgPSB0aGlzLmNvbXB1dGVTaGVtdVByZXZpZXcoKTtcblxuICAgIC8vIFBheSBUcmlidXRlXG4gICAgbGV0IHRyaWJ1dGVTaG9ydGZhbGwgPSBmYWxzZTtcbiAgICBpZiAocy5ncmFpbiA+PSBwcmV2aWV3LnRyaWJ1dGVEdWUpIHtcbiAgICAgIHMuZ3JhaW4gLT0gcHJldmlldy50cmlidXRlRHVlO1xuICAgICAgcy5mYXZvciA9IGNsYW1wKHMuZmF2b3IgKyA0LCAwLCAxMDApO1xuICAgIH0gZWxzZSB7XG4gICAgICBzLmdyYWluID0gMDtcbiAgICAgIHMuZmF2b3IgPSBjbGFtcChzLmZhdm9yIC0gMjIsIDAsIDEwMCk7XG4gICAgICB0cmlidXRlU2hvcnRmYWxsID0gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBQYXkgUmF0aW9uc1xuICAgIGxldCBmYW1pbmVPY2N1cnJlZCA9IGZhbHNlO1xuICAgIGlmIChzLmdyYWluID49IHByZXZpZXcucmF0aW9uQ29zdCkge1xuICAgICAgcy5ncmFpbiAtPSBwcmV2aWV3LnJhdGlvbkNvc3Q7XG4gICAgICBzLmxveWFsdHkgPSBjbGFtcChzLmxveWFsdHkgKyBwcmV2aWV3LnJhdGlvbkxveWFsdHlEZWx0YSwgMCwgMTAwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcy5ncmFpbiA9IDA7XG4gICAgICBzLmxveWFsdHkgPSBjbGFtcChzLmxveWFsdHkgLSAyOCwgMCwgMTAwKTtcbiAgICAgIGZhbWluZU9jY3VycmVkID0gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBPcHRpb25hbCBCYW5xdWV0IG9mIEhhdGhvclxuICAgIGlmIChzLmhvc3RCYW5xdWV0KSB7XG4gICAgICBpZiAocy5ncmFpbiA+PSBCQU5RVUVUX0NPU1QpIHtcbiAgICAgICAgcy5ncmFpbiAtPSBCQU5RVUVUX0NPU1Q7XG4gICAgICAgIHMubG95YWx0eSA9IGNsYW1wKHMubG95YWx0eSArIDE4LCAwLCAxMDApO1xuICAgICAgICBzLmZhdm9yID0gY2xhbXAocy5mYXZvciArIDYsIDAsIDEwMCk7XG4gICAgICAgIHMuc2NvcmUgKz0gODA7XG4gICAgICAgIHMuYmFucXVldHNIb3N0ZWQgKz0gMTtcbiAgICAgIH1cbiAgICAgIHMuaG9zdEJhbnF1ZXQgPSBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBUcmFjayBzdXJ2aXZpbmcgbGVhbi9kcm91Z2h0IHllYXJzXG4gICAgaWYgKHMuY3ViaXRzIDwgMTQgJiYgIWZhbWluZU9jY3VycmVkKSB7XG4gICAgICBzLmRyb3VnaHRzU3Vydml2ZWQgKz0gMTtcbiAgICAgIHMuc2NvcmUgKz0gMTUwO1xuICAgIH1cblxuICAgIC8vIFllYXJseSBzdGV3YXJkc2hpcCBib251c1xuICAgIHMuc2NvcmUgKz0gTWF0aC5yb3VuZChzLmxveWFsdHkgKyBzLmZhdm9yICsgcy5kaWtlcyk7XG4gICAgaWYgKHMuc2NvcmUgPiBzLmhpZ2hTY29yZSkge1xuICAgICAgcy5oaWdoU2NvcmUgPSBzLnNjb3JlO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGxvc2UgY29uZGl0aW9uc1xuICAgIGlmIChzLmxveWFsdHkgPD0gMCB8fCAoZmFtaW5lT2NjdXJyZWQgJiYgcy5sb3lhbHR5IDwgMjApKSB7XG4gICAgICB0aGlzLnRyaWdnZXJHYW1lT3ZlcihcbiAgICAgICAgJ0ZhbWluZSBhbmQgUGVhc2FudCBVbnJlc3QhIEVtcHR5IGdyYW5hcmllcyBzcGFya2VkIHJpb3RzIGFjcm9zcyB0aGUgTmlsZSBub21lcy4nXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAocy5mYXZvciA8PSAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJHYW1lT3ZlcihcbiAgICAgICAgJ0Rpc21pc3NlZCBieSBQaGFyYW9oISBGYWlsZWQgdHJpYnV0ZXMgYW5kIHJveWFsIGF1ZGl0cyBjb3N0IHlvdSB0aGUgVml6aWVyXHUyMDE5cyBzZWFsLidcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgWWVhciA3IFZpY3RvcnkgTWlsZXN0b25lIVxuICAgIGlmICghcy5lbmRsZXNzICYmIHMueWVhciA+PSBzLnRhcmdldFllYXJzKSB7XG4gICAgICBzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHMubGFzdENocm9uaWNsZSA9XG4gICAgICAgICdTZXZlbi1ZZWFyIEN5Y2xlIENvbXBsZXRlISBZb3UgZ3VpZGVkIEVneXB0IHNhZmVseSB0aHJvdWdoIGRlbHVnZSBhbmQgZHJvdWdodC4nO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnaGFydmVzdF9jaGltZScpO1xuICAgICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCBzKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIHRvIG5leHQgWWVhcidzIEFraGV0XG4gICAgdGhpcy5iZWdpbk5leHRZZWFyKHRyaWJ1dGVTaG9ydGZhbGwsIGZhbWluZU9jY3VycmVkKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsIHMuY3ViaXRzIDwgMTQgfHwgcy5jdWJpdHMgPiAxOSA/ICd3YXJuaW5nX2RydW0nIDogJ3NlYXNvbl9nb25nJyk7XG4gICAgdGhpcy5lbWl0KCd2aXN1YWxQdWxzZScsICdzZWFzb24nKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHMpO1xuICB9XG5cbiAgcHJpdmF0ZSBiZWdpbk5leHRZZWFyKHRyaWJ1dGVTaG9ydGZhbGwgPSBmYWxzZSwgZmFtaW5lT2NjdXJyZWQgPSBmYWxzZSk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIHMueWVhciArPSAxO1xuICAgIHMuc2Vhc29uID0gJ2FraGV0JztcbiAgICBzLnNwaWxsd2F5T3BlbiA9IGZhbHNlO1xuICAgIHMuaGFydmVzdGVkVGhpc1llYXIgPSAwO1xuXG4gICAgLy8gR3JvdyB3b3JrZm9yY2Ugc2xvd2x5IG9uIHByb3NwZXJvdXMgeWVhcnMgKHVwIHRvIDgpXG4gICAgaWYgKHMubG95YWx0eSA+PSA3NSAmJiBzLnRvdGFsRmFybWVycyA8IDggJiYgcy55ZWFyICUgMiA9PT0gMSkge1xuICAgICAgcy50b3RhbEZhcm1lcnMgKz0gMTtcbiAgICAgIHMucHVibGljV29ya3MuY2FuYWxzICs9IDE7XG4gICAgfVxuXG4gICAgLy8gRGV0ZXJtaW5lIG5leHQgTmlsZSBjdWJpdCBoZWlnaHRcbiAgICBpZiAocy55ZWFyIDw9IEJBU0VfRkxPT0RfQ1VSVkUubGVuZ3RoKSB7XG4gICAgICBjb25zdCBiYXNlID0gQkFTRV9GTE9PRF9DVVJWRVtzLnllYXIgLSAxXTtcbiAgICAgIGNvbnN0IGppdHRlciA9IHJvdW5kMSgodGhpcy5uZXh0UmFuZCgpIC0gMC41KSAqIDAuOCk7XG4gICAgICBzLmN1Yml0cyA9IGNsYW1wKHJvdW5kMShiYXNlICsgaml0dGVyKSwgMTAuMiwgMjEuOCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEVuZGxlc3MgbW9kZSBjeWNsZXMgd2lsZGx5IGJldHdlZW4gZHJvdWdodCwgaWRlYWwsIGFuZCBkZWx1Z2VcbiAgICAgIGNvbnN0IHIgPSB0aGlzLm5leHRSYW5kKCk7XG4gICAgICBpZiAociA8IDAuMzIpIHMuY3ViaXRzID0gcm91bmQxKDEwLjggKyB0aGlzLm5leHRSYW5kKCkgKiAyLjgpO1xuICAgICAgZWxzZSBpZiAociA8IDAuNykgcy5jdWJpdHMgPSByb3VuZDEoMTQuNSArIHRoaXMubmV4dFJhbmQoKSAqIDMuOCk7XG4gICAgICBlbHNlIHMuY3ViaXRzID0gcm91bmQxKDE5LjIgKyB0aGlzLm5leHRSYW5kKCkgKiAyLjYpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgaWQgb2YgQkFTSU5fSURTKSB7XG4gICAgICBzLmJhc2luc1tpZF0uZGFtYWdlZCA9IGZhbHNlO1xuICAgICAgcy5iYXNpbnNbaWRdLmxhc3RIYXJ2ZXN0ID0gMDtcbiAgICB9XG5cbiAgICB0aGlzLnN5bmNCYXNpbldhdGVyUHJldmlldygpO1xuXG4gICAgY29uc3QgYmFuZCA9IGdldEZsb29kQmFuZChzLmN1Yml0cyk7XG4gICAgbGV0IG5vdGUgPSBgWWVhciAke3MueWVhcn0gQWtoZXQ6IE5pbG9tZXRlciByZWFkcyAke3MuY3ViaXRzLnRvRml4ZWQoMSl9IGN1Yml0cyBcdTIwMTQgYDtcbiAgICBpZiAoYmFuZCA9PT0gJ2Ryb3VnaHQnKSBub3RlICs9ICdMZWFuIERyb3VnaHQgRmxvb2QhIEZvY3VzIHNsdWljZXMgJiBkcmVkZ2UgY2FuYWxzLic7XG4gICAgZWxzZSBpZiAoYmFuZCA9PT0gJ2RlbHVnZScpIG5vdGUgKz0gJ0hpZ2ggRGVsdWdlIFN1cmdlISBPcGVuIHRoZSBFbWVyZ2VuY3kgU3BpbGx3YXkhJztcbiAgICBlbHNlIG5vdGUgKz0gJ0lkZWFsIEtlbWV0IEludW5kYXRpb24hJztcblxuICAgIGlmIChmYW1pbmVPY2N1cnJlZCkgbm90ZSA9IGBHcmFuYXJpZXMgcmFuIGRyeSEgYCArIG5vdGU7XG4gICAgZWxzZSBpZiAodHJpYnV0ZVNob3J0ZmFsbCkgbm90ZSA9IGBUcmlidXRlIGZlbGwgc2hvcnQgKC1GYXZvcikuIGAgKyBub3RlO1xuXG4gICAgcy5sYXN0Q2hyb25pY2xlID0gbm90ZTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0Jywgbm90ZSk7XG4gIH1cblxuICBwcml2YXRlIG1heWJlVHJpZ2dlckV2ZW50KHNlYXNvbjogU2Vhc29uSWQpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICAvLyBTY2hlZHVsZWQgJiB2YXJpZWQgc2Vhc29uYWwgZXZlbnRzIHNvIHN0dWRlbnRzIGV4cGVyaWVuY2UgYWxsIDMgZXZlbnQgdHlwZXMgY2xlYW5seSFcbiAgICBpZiAoc2Vhc29uID09PSAncGVyZXQnKSB7XG4gICAgICBpZiAocy55ZWFyID09PSAyIHx8IHMueWVhciA9PT0gNSB8fCAocy55ZWFyID4gNyAmJiB0aGlzLm5leHRSYW5kKCkgPCAwLjQ1KSkge1xuICAgICAgICB0aGlzLnNwYXduTG9jdXN0RXZlbnQoKTtcbiAgICAgIH0gZWxzZSBpZiAocy55ZWFyID09PSAzIHx8IHMueWVhciA9PT0gNiB8fCAocy55ZWFyID4gNyAmJiB0aGlzLm5leHRSYW5kKCkgPCAwLjc1KSkge1xuICAgICAgICB0aGlzLnNwYXduQ2FyYXZhbkV2ZW50KCk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChzZWFzb24gPT09ICdzaGVtdScpIHtcbiAgICAgIGlmIChzLnllYXIgPT09IDMgfHwgcy55ZWFyID09PSA1IHx8IHMueWVhciA9PT0gNyB8fCAocy55ZWFyID4gNyAmJiBzLnllYXIgJSAyID09PSAwKSkge1xuICAgICAgICB0aGlzLnNwYXduQXVkaXRFdmVudCgpO1xuICAgICAgfSBlbHNlIGlmIChzLnllYXIgPT09IDQpIHtcbiAgICAgICAgdGhpcy5zcGF3bkNhcmF2YW5FdmVudCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Mb2N1c3RFdmVudCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBzLmFjdGl2ZUV2ZW50ID0ge1xuICAgICAgaWQ6IGBsb2N1c3RzXyR7cy55ZWFyfWAsXG4gICAgICBraW5kOiAnbG9jdXN0cycsXG4gICAgICBraWNrZXI6ICdQZXN0aWxlbmNlIEFsZXJ0JyxcbiAgICAgIHRpdGxlOiAnRGVzZXJ0IExvY3VzdCBTd2FybSEnLFxuICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICdBIGRhcmsgY2xvdWQgb2YgbG9jdXN0cyBzd2VlcHMgaW4gZnJvbSB0aGUgV2VzdGVybiBEZXNlcnQgdG93YXJkIHlvdXIgZW1lcmdpbmcgUGVyZXQgY3JvcHMuIEhvdyB3aWxsIHlvdSBkZWZlbmQgdGhlIGhhcnZlc3Q/JyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnc21va2VfZmlyZXMnLFxuICAgICAgICAgIGxhYmVsOiAnQnVybiBSZWVkIFNtb2tlIEZpcmVzJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnU3BlbmQgMjUgR3JhaW4gdG8gZHJpdmUgb2ZmIHRoZSBzd2FybSBjbGVhbmx5ICgrNSBMb3lhbHR5KScsXG4gICAgICAgICAgY2FuQWZmb3JkOiBzLmdyYWluID49IDI1LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdyYWxseV9mYXJtZXJzJyxcbiAgICAgICAgICBsYWJlbDogJ1JhbGx5IEZhcm1lcnMgdG8gQmVhdCBEcnVtcycsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJ1NhdmVzIGNyb3BzLCBidXQgZXhoYXVzdHMgd29ya2VycyAoLTggTG95YWx0eSknLFxuICAgICAgICAgIGNhbkFmZm9yZDogdHJ1ZSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnZW5kdXJlJyxcbiAgICAgICAgICBsYWJlbDogJ1NoZWx0ZXIgaW4gVmlsbGFnZXMnLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICdMb2N1c3RzIGRldm91ciAyMiUgb2Ygc2lsdCBjcm9wIGZlcnRpbGl0eSBhY3Jvc3MgYWxsIGJhc2lucycsXG4gICAgICAgICAgY2FuQWZmb3JkOiB0cnVlLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3dhcm5pbmdfZHJ1bScpO1xuICAgIHRoaXMuZW1pdCgndmlzdWFsUHVsc2UnLCAnbG9jdXN0cycpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkNhcmF2YW5FdmVudCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBzLmFjdGl2ZUV2ZW50ID0ge1xuICAgICAgaWQ6IGBjYXJhdmFuXyR7cy55ZWFyfWAsXG4gICAgICBraW5kOiAnY2FyYXZhbicsXG4gICAgICBraWNrZXI6ICdEZXNlcnQgVHJhZGUgUm91dGUnLFxuICAgICAgdGl0bGU6ICdOb21hZGljIFRyYWRlIENhcmF2YW4nLFxuICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICdNZXJjaGFudHMgZnJvbSBOdWJpYSBhbmQgUHVudCBhcnJpdmUgYWxvbmcgdGhlIHNhbmRzdG9uZSByaWRnZSB3aXRoIHF1YXJyeSBzdG9uZSwgdGltYmVyLCBhbmQgZW1lcmdlbmN5IGJhcmxleS4nLFxuICAgICAgY2hvaWNlczogW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICd0cmFkZV9zdG9uZScsXG4gICAgICAgICAgbGFiZWw6ICdUcmFkZSBHcmFpbiBmb3IgRGlrZSBUaW1iZXIgJiBTdG9uZScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJy0zMCBHcmFpbiBcdTIxOTIgKzE4JSBEaWtlIEludGVncml0eSAmICs0MCBTY29yZScsXG4gICAgICAgICAgY2FuQWZmb3JkOiBzLmdyYWluID49IDMwLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICd0cmFkZV9nb2xkJyxcbiAgICAgICAgICBsYWJlbDogJ1RyYWRlIEdyYWluIGZvciBUZW1wbGUgSW5jZW5zZScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJy0zNSBHcmFpbiBcdTIxOTIgKzE0IFJveWFsIEZhdm9yICYgKzYwIFNjb3JlJyxcbiAgICAgICAgICBjYW5BZmZvcmQ6IHMuZ3JhaW4gPj0gMzUsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2J1eV9ncmFpbicsXG4gICAgICAgICAgbGFiZWw6ICdQdXJjaGFzZSBFbWVyZ2VuY3kgQmFybGV5JyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnLTggUm95YWwgRmF2b3IgXHUyMTkyICs0NSBHcmFpbiBSZXNlcnZlcycsXG4gICAgICAgICAgY2FuQWZmb3JkOiBzLmZhdm9yID49IDE1LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdkZWNsaW5lJyxcbiAgICAgICAgICBsYWJlbDogJ09mZmVyIFNhZmUgUGFzc2FnZSBPbmx5JyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnTm8gdHJhZGU7IGtlZXAgY3VycmVudCByZXNlcnZlcycsXG4gICAgICAgICAgY2FuQWZmb3JkOiB0cnVlLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICAgIHRoaXMuZW1pdCgndmlzdWFsUHVsc2UnLCAnY2FyYXZhbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkF1ZGl0RXZlbnQoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgY29uc3Qgd2VsbFN0b2NrZWQgPSBzLmdyYWluID49IDExMCAmJiBzLmxveWFsdHkgPj0gNjA7XG4gICAgcy5hY3RpdmVFdmVudCA9IHtcbiAgICAgIGlkOiBgYXVkaXRfJHtzLnllYXJ9YCxcbiAgICAgIGtpbmQ6ICdhdWRpdCcsXG4gICAgICBraWNrZXI6ICdSb3lhbCBFbnZveScsXG4gICAgICB0aXRsZTogJ1BoYXJhb2hcdTIwMTlzIFJveWFsIEF1ZGl0JyxcbiAgICAgIGRlc2NyaXB0aW9uOiB3ZWxsU3RvY2tlZFxuICAgICAgICA/ICdUaGUgUm95YWwgU2NyaWJlIGluc3BlY3RzIHlvdXIgZnVsbCBncmFuYXJpZXMgYW5kIG9yZGVybHkgY2FuYWxzLiBIZSBpbnZpdGVzIGEgY2VyZW1vbmlhbCBvZmZlcmluZyB0byBjb21tZW1vcmF0ZSB5b3VyIHN0ZXdhcmRzaGlwLidcbiAgICAgICAgOiAnVGhlIFJveWFsIFNjcmliZSBub3RlcyBsZWFuIGdyYW5hcmllcyBhbmQgYXNrcyBob3cgeW91IHdpbGwgcmVhc3N1cmUgdGhlIGNvdXJ0IGluIE1lbXBoaXMuJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnY2VyZW1vbmlhbF9naWZ0JyxcbiAgICAgICAgICBsYWJlbDogJ1ByZXNlbnQgQ2VyZW1vbmlhbCBHcmFpbiBPZmZlcmluZycsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJy0yNSBHcmFpbiBcdTIxOTIgKzE0IFJveWFsIEZhdm9yICYgKzgwIFNjb3JlJyxcbiAgICAgICAgICBjYW5BZmZvcmQ6IHMuZ3JhaW4gPj0gMjUsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ29wZW5fbGVkZ2VycycsXG4gICAgICAgICAgbGFiZWw6ICdPcGVuIHRoZSBQYXB5cnVzIExlZGdlcnMgSG9uZXN0bHknLFxuICAgICAgICAgIGVmZmVjdFRleHQ6IHdlbGxTdG9ja2VkXG4gICAgICAgICAgICA/ICdHcmFuYXJpZXMgaW1wcmVzcyB0aGUgRW52b3khICgrOCBSb3lhbCBGYXZvciwgKzUwIFNjb3JlKSdcbiAgICAgICAgICAgIDogJ0Vudm95IHdhcm5zIG9mIGxlYW4gcmVzZXJ2ZXMgKC04IFJveWFsIEZhdm9yKScsXG4gICAgICAgICAgY2FuQWZmb3JkOiB0cnVlLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NlYXNvbl9nb25nJyk7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUV2ZW50Q2hvaWNlKGNob2ljZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBjb25zdCBldiA9IHMuYWN0aXZlRXZlbnQ7XG4gICAgaWYgKCFldikgcmV0dXJuO1xuXG4gICAgbGV0IG1zZyA9ICcnO1xuICAgIGlmIChldi5raW5kID09PSAnbG9jdXN0cycpIHtcbiAgICAgIGlmIChjaG9pY2VJZCA9PT0gJ3Ntb2tlX2ZpcmVzJyAmJiBzLmdyYWluID49IDI1KSB7XG4gICAgICAgIHMuZ3JhaW4gLT0gMjU7XG4gICAgICAgIHMubG95YWx0eSA9IGNsYW1wKHMubG95YWx0eSArIDUsIDAsIDEwMCk7XG4gICAgICAgIHMuc2NvcmUgKz0gNTA7XG4gICAgICAgIG1zZyA9ICdSZWVkIHNtb2tlIGRyb3ZlIHRoZSBsb2N1c3Qgc3dhcm0gYmFjayBpbnRvIHRoZSBkZXNlcnQhJztcbiAgICAgIH0gZWxzZSBpZiAoY2hvaWNlSWQgPT09ICdyYWxseV9mYXJtZXJzJykge1xuICAgICAgICBzLmxveWFsdHkgPSBjbGFtcChzLmxveWFsdHkgLSA4LCAwLCAxMDApO1xuICAgICAgICBtc2cgPSAnRmFybWVycyBkcm92ZSBhd2F5IHRoZSBsb2N1c3RzIHdpdGggZHJ1bXMsIHRob3VnaCB0aGV5IGFyZSB3ZWFyeS4nO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZm9yIChjb25zdCBpZCBvZiBCQVNJTl9JRFMpIHtcbiAgICAgICAgICBzLmJhc2luc1tpZF0uc2lsdCA9IE1hdGgubWF4KDEwLCBNYXRoLnJvdW5kKHMuYmFzaW5zW2lkXS5zaWx0ICogMC43OCkpO1xuICAgICAgICB9XG4gICAgICAgIG1zZyA9ICdUaGUgbG9jdXN0IHN3YXJtIGNoZXdlZCB0aHJvdWdoIGVtZXJnaW5nIHNwcm91dHMgKC0yMiUgZmVydGlsaXR5KS4nO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZXYua2luZCA9PT0gJ2NhcmF2YW4nKSB7XG4gICAgICBpZiAoY2hvaWNlSWQgPT09ICd0cmFkZV9zdG9uZScgJiYgcy5ncmFpbiA+PSAzMCkge1xuICAgICAgICBzLmdyYWluIC09IDMwO1xuICAgICAgICBzLmRpa2VzID0gY2xhbXAocy5kaWtlcyArIDE4LCAwLCAxMDApO1xuICAgICAgICBzLnNjb3JlICs9IDQwO1xuICAgICAgICBtc2cgPSAnUXVhcnJ5IHN0b25lIGFuZCBjZWRhciBiZWFtcyByZWluZm9yY2VkIHRoZSBOaWxlIGRpa2VzICgrMTglIERpa2VzKS4nO1xuICAgICAgfSBlbHNlIGlmIChjaG9pY2VJZCA9PT0gJ3RyYWRlX2dvbGQnICYmIHMuZ3JhaW4gPj0gMzUpIHtcbiAgICAgICAgcy5ncmFpbiAtPSAzNTtcbiAgICAgICAgcy5mYXZvciA9IGNsYW1wKHMuZmF2b3IgKyAxNCwgMCwgMTAwKTtcbiAgICAgICAgcy5zY29yZSArPSA2MDtcbiAgICAgICAgbXNnID0gJ0luY2Vuc2UgYW5kIGxhcGlzIG9mZmVyaW5ncyBkZWxpZ2h0ZWQgdGhlIHJveWFsIGNvdXJ0ICgrMTQgRmF2b3IpLic7XG4gICAgICB9IGVsc2UgaWYgKGNob2ljZUlkID09PSAnYnV5X2dyYWluJyAmJiBzLmZhdm9yID49IDE1KSB7XG4gICAgICAgIHMuZmF2b3IgPSBjbGFtcChzLmZhdm9yIC0gOCwgMCwgMTAwKTtcbiAgICAgICAgcy5ncmFpbiA9IGNsYW1wKHMuZ3JhaW4gKyA0NSwgMCwgcy5tYXhHcmFpbik7XG4gICAgICAgIG1zZyA9ICdFbWVyZ2VuY3kgYmFybGV5IHNhY2tzIGJvbHN0ZXJlZCB0aGUgUm95YWwgR3JhbmFyeSAoKzQ1IEdyYWluKS4nO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbXNnID0gJ1RoZSBjYXJhdmFuIGRlcGFydGVkIHBlYWNlZnVsbHkgYWxvbmcgdGhlIGRlc2VydCBjbGlmZnMuJztcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGV2LmtpbmQgPT09ICdhdWRpdCcpIHtcbiAgICAgIGNvbnN0IHdlbGxTdG9ja2VkID0gcy5ncmFpbiA+PSAxMTAgJiYgcy5sb3lhbHR5ID49IDYwO1xuICAgICAgaWYgKGNob2ljZUlkID09PSAnY2VyZW1vbmlhbF9naWZ0JyAmJiBzLmdyYWluID49IDI1KSB7XG4gICAgICAgIHMuZ3JhaW4gLT0gMjU7XG4gICAgICAgIHMuZmF2b3IgPSBjbGFtcChzLmZhdm9yICsgMTQsIDAsIDEwMCk7XG4gICAgICAgIHMuc2NvcmUgKz0gODA7XG4gICAgICAgIG1zZyA9ICdQaGFyYW9oXHUyMDE5cyBFbnZveSBwcmFpc2VkIHlvdXIgZ2VuZXJvdXMgdHJpYnV0ZSAoKzE0IEZhdm9yKS4nO1xuICAgICAgfSBlbHNlIGlmICh3ZWxsU3RvY2tlZCkge1xuICAgICAgICBzLmZhdm9yID0gY2xhbXAocy5mYXZvciArIDgsIDAsIDEwMCk7XG4gICAgICAgIHMuc2NvcmUgKz0gNTA7XG4gICAgICAgIG1zZyA9ICdZb3VyIHRpZHkgcGFweXJ1cyBsZWRnZXJzIGVhcm5lZCBSb3lhbCBGYXZvciAoKzggRmF2b3IpLic7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzLmZhdm9yID0gY2xhbXAocy5mYXZvciAtIDgsIDAsIDEwMCk7XG4gICAgICAgIG1zZyA9ICdUaGUgUm95YWwgRW52b3kgZXhwcmVzc2VkIGNvbmNlcm4gb3ZlciBsZWFuIGdyYW5hcmllcyAoLTggRmF2b3IpLic7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHMuc2NvcmUgPiBzLmhpZ2hTY29yZSkgcy5oaWdoU2NvcmUgPSBzLnNjb3JlO1xuICAgIHMuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIHMubGFzdENocm9uaWNsZSA9IG1zZztcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdG9uZV9jbGljaycpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBtc2cpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgcyk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJHYW1lT3ZlcihyZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnN0YXRlLmdhbWVPdmVyUmVhc29uID0gcmVhc29uO1xuICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IHJlYXNvbjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY29yZSA+IHRoaXMuc3RhdGUuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLnN0YXRlLmhpZ2hTY29yZSA9IHRoaXMuc3RhdGUuc2NvcmU7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3dhcm5pbmdfZHJ1bScpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgdHlwZSB7IEJhc2luSWQsIEdhbWVTdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IEJBU0lOX0lEUywgdHlwZSBOaWxlU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuXG5pbnRlcmZhY2UgQmFzaW5WaXN1YWwge1xuICBpZDogQmFzaW5JZDtcbiAgLy8gTm9ybWFsaXplZCBtYXAgY29vcmRzICgwLi4xIG9mIHRoZSBiYWNrZ3JvdW5kIGltYWdlKVxuICByZWN0TGVmdDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgdzogbnVtYmVyOyBoOiBudW1iZXIgfTtcbiAgcmVjdFJpZ2h0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlciB9O1xuICBzbHVpY2VQb3M6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTtcbiAgbGFiZWxQb3M6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTtcbn1cblxuY29uc3QgQkFTSU5fTEFZT1VUOiBSZWNvcmQ8QmFzaW5JZCwgQmFzaW5WaXN1YWw+ID0ge1xuICBub3J0aDoge1xuICAgIGlkOiAnbm9ydGgnLFxuICAgIHJlY3RMZWZ0OiB7IHg6IDAuMjU1LCB5OiAwLjE0NSwgdzogMC4xNzUsIGg6IDAuMTc1IH0sXG4gICAgcmVjdFJpZ2h0OiB7IHg6IDAuNTY1LCB5OiAwLjE1LCB3OiAwLjE3LCBoOiAwLjE2NSB9LFxuICAgIHNsdWljZVBvczogeyB4OiAwLjQzNSwgeTogMC4yMyB9LFxuICAgIGxhYmVsUG9zOiB7IHg6IDAuMzQsIHk6IDAuMjIgfSxcbiAgfSxcbiAgY2VudHJhbDoge1xuICAgIGlkOiAnY2VudHJhbCcsXG4gICAgcmVjdExlZnQ6IHsgeDogMC4yMDUsIHk6IDAuMzU1LCB3OiAwLjIwNSwgaDogMC4yNCB9LFxuICAgIHJlY3RSaWdodDogeyB4OiAwLjU3NSwgeTogMC4zNTUsIHc6IDAuMjEsIGg6IDAuMjQgfSxcbiAgICBzbHVpY2VQb3M6IHsgeDogMC40MTUsIHk6IDAuNDcgfSxcbiAgICBsYWJlbFBvczogeyB4OiAwLjMxLCB5OiAwLjQ2IH0sXG4gIH0sXG4gIHNvdXRoOiB7XG4gICAgaWQ6ICdzb3V0aCcsXG4gICAgcmVjdExlZnQ6IHsgeDogMC4yNDUsIHk6IDAuNjU1LCB3OiAwLjE4NSwgaDogMC4yMTUgfSxcbiAgICByZWN0UmlnaHQ6IHsgeDogMC41OCwgeTogMC42NiwgdzogMC4yLCBoOiAwLjIxIH0sXG4gICAgc2x1aWNlUG9zOiB7IHg6IDAuNDQsIHk6IDAuNzYgfSxcbiAgICBsYWJlbFBvczogeyB4OiAwLjM0LCB5OiAwLjc1IH0sXG4gIH0sXG59O1xuXG5jb25zdCBTUElMTFdBWV9QT1MgPSB7IHg6IDAuMjI1LCB5OiAwLjU0IH07XG5jb25zdCBHUkFOQVJZX1BPUyA9IHsgeDogMC43MDUsIHk6IDAuMjcgfTtcblxuaW50ZXJmYWNlIEZlbHVjY2FBY3RvciB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcm9ncmVzczogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBkaXI6IDEgfCAtMTtcbiAgbGFuZU9mZnNldDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRmxvYXRpbmdQYXJ0aWNsZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAgc2l6ZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTmlsZVZhbGxleVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBOaWxlU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBiZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB3YXRlck92ZXJsYXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYmFzaW5PdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4T3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBncmFuYXJ5U3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGZlbHVjY2FzOiBGZWx1Y2NhQWN0b3JbXSA9IFtdO1xuICBwcml2YXRlIGJhc2luTGFiZWxzOiBQYXJ0aWFsPFJlY29yZDxCYXNpbklkLCBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dD4+ID0ge307XG4gIHByaXZhdGUgc2x1aWNlTWFya2VyczogUGFydGlhbDxSZWNvcmQ8QmFzaW5JZCwgUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcj4+ID0ge307XG4gIHByaXZhdGUgc3BpbGx3YXlNYXJrZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHBhcnRpY2xlczogRmxvYXRpbmdQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIGxvY3VzdFRpbWVyID0gMDtcblxuICAvLyBNYXAgdHJhbnNmb3JtIG1ldHJpY3NcbiAgcHJpdmF0ZSBtYXBYID0gMDtcbiAgcHJpdmF0ZSBtYXBZID0gMDtcbiAgcHJpdmF0ZSBtYXBXID0gMTI4MDtcbiAgcHJpdmF0ZSBtYXBIID0gNzIwO1xuXG4gIHByaXZhdGUgb25TaW1DaGFuZ2U/OiAoc3RhdGU6IEdhbWVTdGF0ZSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblNpbVB1bHNlPzogKGtpbmQ6IHN0cmluZykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTmlsZVZhbGxleVNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU2ltdWxhdGlvbihzaW06IE5pbGVTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbmlsZV92YWxsZXknLCAnYXNzZXRzL2JhY2tncm91bmRzL25pbGVfdmFsbGV5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ3JhbmFyeScsICdhc3NldHMvc3ByaXRlcy9ncmFuYXJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZmVsdWNjYScsICdhc3NldHMvc3ByaXRlcy9mZWx1Y2NhLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYW5pbVRpbWUgPSAwO1xuICAgIHRoaXMucGFydGljbGVzID0gW107XG4gICAgdGhpcy5mZWx1Y2NhcyA9IFtdO1xuICAgIHRoaXMuYmFzaW5MYWJlbHMgPSB7fTtcbiAgICB0aGlzLnNsdWljZU1hcmtlcnMgPSB7fTtcblxuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbmlsZV92YWxsZXknKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gRHluYW1pYyBncmFwaGljcyBsYXllcnNcbiAgICB0aGlzLndhdGVyT3ZlcmxheSA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5iYXNpbk92ZXJsYXkgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMpO1xuICAgIHRoaXMuZnhPdmVybGF5ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg4KTtcblxuICAgIC8vIFJveWFsIEdyYW5hcnkgbGFuZG1hcmsgb24gdGhlIGVhc3QgaGlnaCBiYW5rXG4gICAgdGhpcy5ncmFuYXJ5U3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2dyYW5hcnknKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDUpO1xuXG4gICAgLy8gU2FpbGluZyBOaWxlIEZlbHVjY2FzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2ZlbHVjY2EnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDYpO1xuICAgICAgY29uc3QgZGlyOiAxIHwgLTEgPSBpICUgMiA9PT0gMCA/IC0xIDogMTtcbiAgICAgIHNwLnNldFJvdGF0aW9uKGRpciA9PT0gLTEgPyAwIDogTWF0aC5QSSk7XG4gICAgICB0aGlzLmZlbHVjY2FzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IHNwLFxuICAgICAgICBwcm9ncmVzczogKGkgKiAwLjM0ICsgMC4xNSkgJSAxLFxuICAgICAgICBzcGVlZDogMC4wMjIgKyBpICogMC4wMDYsXG4gICAgICAgIGRpcixcbiAgICAgICAgbGFuZU9mZnNldDogKGkgLSAxKSAqIDAuMDIyLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gQ3JlYXRlIGNsaWNrYWJsZSBCYXNpbiBMYWJlbHMgJiBTbHVpY2UgR2F0ZSBidXR0b25zIHJpZ2h0IG9uIHRoZSBtYXBcbiAgICBmb3IgKGNvbnN0IGlkIG9mIEJBU0lOX0lEUykge1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmRmNWRmJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDM1LCAyMiwgMTIsIDAuNzgpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDcsIHk6IDMgfSxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxMClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgbGFiZWwub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuc2ltIHx8IHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zZWFzb24gPT09ICdha2hldCcpIHtcbiAgICAgICAgICB0aGlzLnNpbS50b2dnbGVTbHVpY2UoaWQpO1xuICAgICAgICAgIHRoaXMuc3Bhd25TcGxhc2goQkFTSU5fTEFZT1VUW2lkXS5zbHVpY2VQb3MueCwgQkFTSU5fTEFZT1VUW2lkXS5zbHVpY2VQb3MueSwgMHg0M2U1ZWMsIDE0KTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLnNpbS5zdGF0ZS5zZWFzb24gPT09ICdwZXJldCcpIHtcbiAgICAgICAgICBpZiAodGhpcy5zaW0uZ2V0SWRsZVdvcmtlcnMoKSA+IDApIHtcbiAgICAgICAgICAgIHRoaXMuc2ltLmFkanVzdEJhc2luRmFybWVycyhpZCwgMSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuc2ltLmFkanVzdEJhc2luRmFybWVycyhpZCwgLTEpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICB0aGlzLmJhc2luTGFiZWxzW2lkXSA9IGxhYmVsO1xuXG4gICAgICAvLyBTbHVpY2UgR2F0ZSBtYXJrZXIgb24gdGhlIHJpdmVyYmFua1xuICAgICAgY29uc3QgbWFya2VyID0gdGhpcy5jcmVhdGVHYXRlTWFya2VyKCgpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLnNpbSB8fCB0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgICBpZiAodGhpcy5zaW0uc3RhdGUuc2Vhc29uID09PSAnYWtoZXQnKSB7XG4gICAgICAgICAgdGhpcy5zaW0udG9nZ2xlU2x1aWNlKGlkKTtcbiAgICAgICAgICB0aGlzLnNwYXduU3BsYXNoKEJBU0lOX0xBWU9VVFtpZF0uc2x1aWNlUG9zLngsIEJBU0lOX0xBWU9VVFtpZF0uc2x1aWNlUG9zLnksIDB4NDNlNWVjLCAxNik7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgdGhpcy5zbHVpY2VNYXJrZXJzW2lkXSA9IG1hcmtlcjtcbiAgICB9XG5cbiAgICAvLyBFbWVyZ2VuY3kgU3BpbGx3YXkgbWFya2VyIG9uIHRoZSB3ZXN0IG91dGZsb3cgY2FuYWxcbiAgICB0aGlzLnNwaWxsd2F5TWFya2VyID0gdGhpcy5jcmVhdGVHYXRlTWFya2VyKCgpID0+IHtcbiAgICAgIGlmICghdGhpcy5zaW0gfHwgdGhpcy5zaW0uc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zZWFzb24gPT09ICdha2hldCcpIHtcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlU3BpbGx3YXkoKTtcbiAgICAgICAgdGhpcy5zcGF3blNwbGFzaChTUElMTFdBWV9QT1MueCwgU1BJTExXQVlfUE9TLnksIDB4ZjI3ZDQyLCAxOCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBTdWJzY3JpYmUgdG8gc2ltdWxhdGlvbiB1cGRhdGVzXG4gICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICB0aGlzLm9uU2ltQ2hhbmdlID0gKCkgPT4gdGhpcy5yZWZyZXNoU2NlbmVGcm9tU3RhdGUoKTtcbiAgICAgIHRoaXMub25TaW1QdWxzZSA9IChraW5kKSA9PiB0aGlzLmhhbmRsZVB1bHNlKGtpbmQpO1xuICAgICAgdGhpcy5zaW0ub24oJ2NoYW5nZScsIHRoaXMub25TaW1DaGFuZ2UpO1xuICAgICAgdGhpcy5zaW0ub24oJ3Zpc3VhbFB1bHNlJywgdGhpcy5vblNpbVB1bHNlKTtcbiAgICB9XG5cbiAgICAvLyBSZXNwb25zaXZlIGxheW91dFxuICAgIHRoaXMub25SZXNpemVCb3VuZCA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRTY2VuZShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgdGhpcy5sYXlvdXRTY2VuZSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5yZWZyZXNoU2NlbmVGcm9tU3RhdGUoKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltICYmIHRoaXMub25TaW1DaGFuZ2UpIHRoaXMuc2ltLm9mZignY2hhbmdlJywgdGhpcy5vblNpbUNoYW5nZSk7XG4gICAgICBpZiAodGhpcy5zaW0gJiYgdGhpcy5vblNpbVB1bHNlKSB0aGlzLnNpbS5vZmYoJ3Zpc3VhbFB1bHNlJywgdGhpcy5vblNpbVB1bHNlKTtcbiAgICAgIGlmICh0aGlzLm9uUmVzaXplQm91bmQpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVHYXRlTWFya2VyKG9uQ2xpY2s6ICgpID0+IHZvaWQpOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTEpO1xuICAgIGNvbnN0IGNpcmNsZSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxNCwgMHgxYmE0YWQsIDAuOTUpLnNldFN0cm9rZVN0eWxlKDIuNSwgMHgyYjFkMTIpO1xuICAgIGNvbnN0IGljb24gPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1MjI0QicsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIGNvbnRhaW5lci5hZGQoW2NpcmNsZSwgaWNvbl0pO1xuICAgIGNvbnRhaW5lci5zZXREYXRhKCdjaXJjbGUnLCBjaXJjbGUpO1xuICAgIGNvbnRhaW5lci5zZXREYXRhKCdpY29uJywgaWNvbik7XG4gICAgY2lyY2xlLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBjaXJjbGUub24oJ3BvaW50ZXJkb3duJywgb25DbGljayk7XG4gICAgcmV0dXJuIGNvbnRhaW5lcjtcbiAgfVxuXG4gIHByaXZhdGUgbWFwVG9Xb3JsZChueDogbnVtYmVyLCBueTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5tYXBYICsgKG54IC0gMC41KSAqIHRoaXMubWFwVyxcbiAgICAgIHk6IHRoaXMubWFwWSArIChueSAtIDAuNSkgKiB0aGlzLm1hcEgsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0U2NlbmUod2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmcpIHJldHVybjtcbiAgICBjb25zdCB0ZXhXID0gMjA0ODtcbiAgICBjb25zdCB0ZXhIID0gMTAyNDtcbiAgICBjb25zdCBzY2FsZSA9IE1hdGgubWF4KHdpZHRoIC8gdGV4VywgaGVpZ2h0IC8gdGV4SCk7XG4gICAgdGhpcy5tYXBXID0gdGV4VyAqIHNjYWxlO1xuICAgIHRoaXMubWFwSCA9IHRleEggKiBzY2FsZTtcbiAgICB0aGlzLm1hcFggPSB3aWR0aCAqIDAuNTtcbiAgICB0aGlzLm1hcFkgPSBoZWlnaHQgKiAwLjUyO1xuXG4gICAgdGhpcy5iZy5zZXRQb3NpdGlvbih0aGlzLm1hcFgsIHRoaXMubWFwWSkuc2V0RGlzcGxheVNpemUodGhpcy5tYXBXLCB0aGlzLm1hcEgpO1xuXG4gICAgLy8gUG9zaXRpb24gR3JhbmFyeSBsYW5kbWFya1xuICAgIGNvbnN0IGdQb3MgPSB0aGlzLm1hcFRvV29ybGQoR1JBTkFSWV9QT1MueCwgR1JBTkFSWV9QT1MueSk7XG4gICAgY29uc3QgZ3JhbmFyeVNpemUgPSBNYXRoLm1heCg1NCwgTWF0aC5taW4oOTYsIHRoaXMubWFwVyAqIDAuMDY1KSk7XG4gICAgdGhpcy5ncmFuYXJ5U3ByaXRlLnNldFBvc2l0aW9uKGdQb3MueCwgZ1Bvcy55KS5zZXREaXNwbGF5U2l6ZShncmFuYXJ5U2l6ZSwgZ3JhbmFyeVNpemUpO1xuXG4gICAgLy8gU2NhbGUgRmVsdWNjYXNcbiAgICBjb25zdCBib2F0U2l6ZSA9IE1hdGgubWF4KDI2LCBNYXRoLm1pbig0NiwgdGhpcy5tYXBXICogMC4wMzIpKTtcbiAgICBmb3IgKGNvbnN0IGYgb2YgdGhpcy5mZWx1Y2Nhcykge1xuICAgICAgZi5zcHJpdGUuc2V0RGlzcGxheVNpemUoYm9hdFNpemUsIGJvYXRTaXplKTtcbiAgICB9XG5cbiAgICAvLyBQb3NpdGlvbiBCYXNpbiBsYWJlbHMgJiBTbHVpY2UgbWFya2Vyc1xuICAgIGZvciAoY29uc3QgaWQgb2YgQkFTSU5fSURTKSB7XG4gICAgICBjb25zdCBjZmcgPSBCQVNJTl9MQVlPVVRbaWRdO1xuICAgICAgY29uc3QgbFBvcyA9IHRoaXMubWFwVG9Xb3JsZChjZmcubGFiZWxQb3MueCwgY2ZnLmxhYmVsUG9zLnkpO1xuICAgICAgdGhpcy5iYXNpbkxhYmVsc1tpZF0/LnNldFBvc2l0aW9uKGxQb3MueCwgbFBvcy55KTtcblxuICAgICAgY29uc3Qgc1BvcyA9IHRoaXMubWFwVG9Xb3JsZChjZmcuc2x1aWNlUG9zLngsIGNmZy5zbHVpY2VQb3MueSk7XG4gICAgICB0aGlzLnNsdWljZU1hcmtlcnNbaWRdPy5zZXRQb3NpdGlvbihzUG9zLngsIHNQb3MueSk7XG4gICAgfVxuXG4gICAgY29uc3Qgc3BQb3MgPSB0aGlzLm1hcFRvV29ybGQoU1BJTExXQVlfUE9TLngsIFNQSUxMV0FZX1BPUy55KTtcbiAgICB0aGlzLnNwaWxsd2F5TWFya2VyLnNldFBvc2l0aW9uKHNwUG9zLngsIHNwUG9zLnkpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVQdWxzZShraW5kOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoa2luZCA9PT0gJ2hhcnZlc3QnKSB7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIEJBU0lOX0lEUykge1xuICAgICAgICBjb25zdCBjID0gQkFTSU5fTEFZT1VUW2lkXS5sYWJlbFBvcztcbiAgICAgICAgdGhpcy5zcGF3blNwbGFzaChjLngsIGMueSwgMHhmMmM4NGIsIDE0KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdsb2N1c3RzJykge1xuICAgICAgdGhpcy5sb2N1c3RUaW1lciA9IDUuMDtcbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdjYXJhdmFuJykge1xuICAgICAgdGhpcy5zcGF3blNwbGFzaCgwLjg0LCAwLjQ4LCAweGU4YjY0YywgMTYpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TcGxhc2gobng6IG51bWJlciwgbnk6IG51bWJlciwgY29sb3I6IG51bWJlciwgY291bnQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHAgPSB0aGlzLm1hcFRvV29ybGQobngsIG55KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IChNYXRoLlBJICogMiAqIGkpIC8gY291bnQgKyBNYXRoLnJhbmRvbSgpICogMC40O1xuICAgICAgY29uc3Qgc3BkID0gMjggKyBNYXRoLnJhbmRvbSgpICogNjU7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeDogcC54LFxuICAgICAgICB5OiBwLnksXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmcpICogc3BkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYW5nKSAqIHNwZCxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC41NSArIE1hdGgucmFuZG9tKCkgKiAwLjM1LFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc2l6ZTogMyArIE1hdGgucmFuZG9tKCkgKiAzLjUsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hTY2VuZUZyb21TdGF0ZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltIHx8ICF0aGlzLnNwaWxsd2F5TWFya2VyKSByZXR1cm47XG4gICAgY29uc3QgcyA9IHRoaXMuc2ltLnN0YXRlO1xuICAgIGNvbnN0IGluUGxheSA9IHMuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgcHJldmlld0FraGV0ID0gdGhpcy5zaW0uY29tcHV0ZUFraGV0UHJldmlldygpO1xuICAgIGNvbnN0IHByZXZpZXdQZXJldCA9IHRoaXMuc2ltLmNvbXB1dGVQZXJldFByZXZpZXcoKTtcblxuICAgIGZvciAoY29uc3QgaWQgb2YgQkFTSU5fSURTKSB7XG4gICAgICBjb25zdCBiID0gcy5iYXNpbnNbaWRdO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmJhc2luTGFiZWxzW2lkXTtcbiAgICAgIGNvbnN0IG1hcmtlciA9IHRoaXMuc2x1aWNlTWFya2Vyc1tpZF07XG4gICAgICBpZiAoIWxhYmVsIHx8ICFtYXJrZXIpIGNvbnRpbnVlO1xuXG4gICAgICBsYWJlbC5zZXRWaXNpYmxlKGluUGxheSk7XG4gICAgICBtYXJrZXIuc2V0VmlzaWJsZShpblBsYXkgJiYgcy5zZWFzb24gPT09ICdha2hldCcpO1xuXG4gICAgICBpZiAocy5zZWFzb24gPT09ICdha2hldCcpIHtcbiAgICAgICAgY29uc3Qgc2lsdCA9IHByZXZpZXdBa2hldC5iYXNpblByb2plY3RlZFNpbHRbaWRdO1xuICAgICAgICBsYWJlbC5zZXRUZXh0KGAke2IubmFtZX1cXG4ke2Iuc2x1aWNlT3BlbiA/IGBPUEVOIFx1MjAyMiBTaWx0ICR7c2lsdH0lYCA6ICdDTE9TRUQnfWApO1xuICAgICAgICBjb25zdCBjaXJjbGUgPSBtYXJrZXIuZ2V0RGF0YSgnY2lyY2xlJykgYXMgUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgICAgICAgY29uc3QgaWNvbiA9IG1hcmtlci5nZXREYXRhKCdpY29uJykgYXMgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gICAgICAgIGNpcmNsZS5zZXRGaWxsU3R5bGUoYi5zbHVpY2VPcGVuID8gMHgxYmE0YWQgOiAweDhhNzU1NCwgMC45Nik7XG4gICAgICAgIGljb24uc2V0VGV4dChiLnNsdWljZU9wZW4gPyAnXHUyMjRCJyA6ICdcdTI3MTUnKTtcbiAgICAgIH0gZWxzZSBpZiAocy5zZWFzb24gPT09ICdwZXJldCcpIHtcbiAgICAgICAgY29uc3QgeWxkID0gcHJldmlld1BlcmV0LmJhc2luUHJvamVjdGVkWWllbGRbaWRdO1xuICAgICAgICBsYWJlbC5zZXRUZXh0KGAke2IubmFtZX1cXG5TaWx0ICR7Yi5zaWx0fSUgXHUyMDIyICR7Yi5mYXJtZXJzfVx1RDgzRFx1REM3NyAoKyR7eWxkfSlgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGxhYmVsLnNldFRleHQoYCR7Yi5uYW1lfVxcbkhhcnZlc3RlZCArJHtiLmxhc3RIYXJ2ZXN0fSBcdUQ4M0NcdURGM0VgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTcGlsbHdheSBtYXJrZXJcbiAgICB0aGlzLnNwaWxsd2F5TWFya2VyLnNldFZpc2libGUoaW5QbGF5ICYmIHMuc2Vhc29uID09PSAnYWtoZXQnKTtcbiAgICBjb25zdCBzcENpcmNsZSA9IHRoaXMuc3BpbGx3YXlNYXJrZXIuZ2V0RGF0YSgnY2lyY2xlJykgYXMgUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgICBjb25zdCBzcEljb24gPSB0aGlzLnNwaWxsd2F5TWFya2VyLmdldERhdGEoJ2ljb24nKSBhcyBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgICBpZiAocy5zcGlsbHdheU9wZW4pIHtcbiAgICAgIHNwQ2lyY2xlLnNldEZpbGxTdHlsZSgweGQ4NWEzMiwgMC45Nik7XG4gICAgICBzcEljb24uc2V0VGV4dCgnXHUyMUM3Jyk7XG4gICAgfSBlbHNlIGlmIChzLmN1Yml0cyA+IDE5KSB7XG4gICAgICBzcENpcmNsZS5zZXRGaWxsU3R5bGUoMHhjOTNiMmIsIDAuOTYpO1xuICAgICAgc3BJY29uLnNldFRleHQoJyEnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgc3BDaXJjbGUuc2V0RmlsbFN0eWxlKDB4N2M2NzQ5LCAwLjkpO1xuICAgICAgc3BJY29uLnNldFRleHQoJ1x1MjFDNycpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGVwVmlzdWFscyhkdFNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdFNlYztcbiAgICBpZiAodGhpcy5sb2N1c3RUaW1lciA+IDApIHtcbiAgICAgIHRoaXMubG9jdXN0VGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmxvY3VzdFRpbWVyIC0gZHRTZWMpO1xuICAgIH1cblxuICAgIC8vIE1vdmUgZmVsdWNjYSBzYWlsYm9hdHMgZ2VudGx5IGFsb25nIHRoZSB3aW5kaW5nIE5pbGUgY2VudGVyXG4gICAgZm9yIChjb25zdCBmIG9mIHRoaXMuZmVsdWNjYXMpIHtcbiAgICAgIGYucHJvZ3Jlc3MgKz0gZi5zcGVlZCAqIGR0U2VjICogZi5kaXI7XG4gICAgICBpZiAoZi5wcm9ncmVzcyA8IDAuMDQpIGYucHJvZ3Jlc3MgPSAwLjk2O1xuICAgICAgaWYgKGYucHJvZ3Jlc3MgPiAwLjk2KSBmLnByb2dyZXNzID0gMC4wNDtcbiAgICAgIGNvbnN0IHJpdmVyQ2VudGVyWCA9IDAuNDk1ICsgTWF0aC5zaW4oZi5wcm9ncmVzcyAqIE1hdGguUEkgKiAyLjIpICogMC4wMjUgKyBmLmxhbmVPZmZzZXQ7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLm1hcFRvV29ybGQocml2ZXJDZW50ZXJYLCBmLnByb2dyZXNzKTtcbiAgICAgIGYuc3ByaXRlLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHBhcnRpY2xlc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnBhcnRpY2xlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIHB0LmxpZmUgKz0gZHRTZWM7XG4gICAgICBpZiAocHQubGlmZSA+PSBwdC5tYXhMaWZlKSB7XG4gICAgICAgIHRoaXMucGFydGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHB0LnggKz0gcHQudnggKiBkdFNlYztcbiAgICAgICAgcHQueSArPSBwdC52eSAqIGR0U2VjO1xuICAgICAgICBwdC52eCAqPSAwLjk1O1xuICAgICAgICBwdC52eSAqPSAwLjk1O1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZHJhd0R5bmFtaWNPdmVybGF5cygpO1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5zdGVwVmlzdWFscyhkdCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdEeW5hbWljT3ZlcmxheXMoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLndhdGVyT3ZlcmxheSB8fCAhdGhpcy5iYXNpbk92ZXJsYXkgfHwgIXRoaXMuZnhPdmVybGF5IHx8ICF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcblxuICAgIHRoaXMud2F0ZXJPdmVybGF5LmNsZWFyKCk7XG4gICAgdGhpcy5iYXNpbk92ZXJsYXkuY2xlYXIoKTtcbiAgICB0aGlzLmZ4T3ZlcmxheS5jbGVhcigpO1xuXG4gICAgLy8gMS4gQW5pbWF0ZWQgTmlsZSBSaXZlciBzaGltbWVyICYgZmxvb2Qgc3VyZ2UgYmFuZHNcbiAgICBjb25zdCBmbG9vZE5vcm0gPSBQaGFzZXIuTWF0aC5DbGFtcCgocy5jdWJpdHMgLSAxMCkgLyAxMiwgMCwgMSk7XG4gICAgY29uc3Qgc3VyZ2VBbHBoYSA9IHMuc2Vhc29uID09PSAnYWtoZXQnID8gMC4yMiArIGZsb29kTm9ybSAqIDAuMjYgOiAwLjEyO1xuICAgIGNvbnN0IHJpdmVyQ29sb3IgPSBzLnNlYXNvbiA9PT0gJ2FraGV0JyAmJiBzLmN1Yml0cyA+IDE5ID8gMHgxNjg5YTMgOiAweDI2YzZkMDtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTQ7IGkrKykge1xuICAgICAgY29uc3QgdCA9ICgoaSAvIDE0KSArIHRoaXMuYW5pbVRpbWUgKiAocy5zZWFzb24gPT09ICdha2hldCcgPyAwLjA4IDogMC4wNCkpICUgMTtcbiAgICAgIGNvbnN0IGN4ID0gMC40OTUgKyBNYXRoLnNpbih0ICogTWF0aC5QSSAqIDIuMikgKiAwLjAyNTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMubWFwVG9Xb3JsZChjeCwgdCk7XG4gICAgICBjb25zdCB3YXZlVyA9IHRoaXMubWFwVyAqICgwLjA0NSArIGZsb29kTm9ybSAqIDAuMDI4KTtcbiAgICAgIHRoaXMud2F0ZXJPdmVybGF5LmZpbGxTdHlsZShyaXZlckNvbG9yLCBzdXJnZUFscGhhKTtcbiAgICAgIHRoaXMud2F0ZXJPdmVybGF5LmZpbGxFbGxpcHNlKHBvcy54LCBwb3MueSwgd2F2ZVcsIDEyKTtcbiAgICAgIHRoaXMud2F0ZXJPdmVybGF5LmZpbGxTdHlsZSgweGQ4ZmZmZiwgc3VyZ2VBbHBoYSAqIDAuNjUpO1xuICAgICAgdGhpcy53YXRlck92ZXJsYXkuZmlsbEVsbGlwc2UocG9zLnggKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMiArIGkpICogOCwgcG9zLnksIHdhdmVXICogMC41LCA0KTtcbiAgICB9XG5cbiAgICAvLyBFbWVyZ2VuY3kgc3BpbGx3YXkgYWN0aXZlIHdhdGVyIHJ1c2ggdmlzdWFsXG4gICAgaWYgKHMuc2Vhc29uID09PSAnYWtoZXQnICYmIHMuc3BpbGx3YXlPcGVuKSB7XG4gICAgICBjb25zdCBwMSA9IHRoaXMubWFwVG9Xb3JsZCgwLjI0LCAwLjUzKTtcbiAgICAgIGNvbnN0IHAyID0gdGhpcy5tYXBUb1dvcmxkKDAuMDIsIDAuNTE1KTtcbiAgICAgIHRoaXMud2F0ZXJPdmVybGF5LmxpbmVTdHlsZSgxMCwgMHgyZmQwZDgsIDAuNzgpO1xuICAgICAgdGhpcy53YXRlck92ZXJsYXkubGluZUJldHdlZW4ocDEueCwgcDEueSwgcDIueCwgcDIueSk7XG4gICAgICB0aGlzLndhdGVyT3ZlcmxheS5saW5lU3R5bGUoMywgMHhlOGZmZmYsIDAuODUpO1xuICAgICAgY29uc3Qgb2Zmc2V0ID0gKHRoaXMuYW5pbVRpbWUgKiA0NSkgJSAyNDtcbiAgICAgIHRoaXMud2F0ZXJPdmVybGF5LmxpbmVCZXR3ZWVuKHAxLnggLSBvZmZzZXQsIHAxLnksIHAyLngsIHAyLnkpO1xuICAgIH1cblxuICAgIC8vIDIuIFNlYXNvbmFsIEJhc2luIG92ZXJsYXlzIChBa2hldCB0dXJxdW9pc2Ugd2F0ZXIsIFBlcmV0IGRhcmsgS2VtZXQgc2lsdCArIGdyZWVuIHNwcm91dHMsIFNoZW11IGdvbGRlbiB3aGVhdClcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAzLjIpO1xuICAgIGZvciAoY29uc3QgaWQgb2YgQkFTSU5fSURTKSB7XG4gICAgICBjb25zdCBiID0gcy5iYXNpbnNbaWRdO1xuICAgICAgY29uc3QgY2ZnID0gQkFTSU5fTEFZT1VUW2lkXTtcbiAgICAgIGNvbnN0IHJlY3RzID0gW2NmZy5yZWN0TGVmdCwgY2ZnLnJlY3RSaWdodF07XG5cbiAgICAgIGZvciAoY29uc3QgciBvZiByZWN0cykge1xuICAgICAgICBjb25zdCB0bCA9IHRoaXMubWFwVG9Xb3JsZChyLngsIHIueSk7XG4gICAgICAgIGNvbnN0IHcgPSByLncgKiB0aGlzLm1hcFc7XG4gICAgICAgIGNvbnN0IGggPSByLmggKiB0aGlzLm1hcEg7XG5cbiAgICAgICAgaWYgKHMuc2Vhc29uID09PSAnYWtoZXQnKSB7XG4gICAgICAgICAgaWYgKGIuc2x1aWNlT3Blbikge1xuICAgICAgICAgICAgY29uc3QgaXNEZWx1Z2UgPSBzLmN1Yml0cyA+IDE5ICYmICFzLnNwaWxsd2F5T3BlbjtcbiAgICAgICAgICAgIGNvbnN0IGNvbCA9IGlzRGVsdWdlID8gMHgxNjc4OTQgOiAweDFlYzJjYztcbiAgICAgICAgICAgIGNvbnN0IGFscGhhID0gaXNEZWx1Z2UgPyAwLjUyICsgcHVsc2UgKiAwLjE0IDogMC4zNiArIChiLndhdGVyTGV2ZWwgLyAxMDApICogMC4yO1xuICAgICAgICAgICAgdGhpcy5iYXNpbk92ZXJsYXkuZmlsbFN0eWxlKGNvbCwgYWxwaGEpO1xuICAgICAgICAgICAgdGhpcy5iYXNpbk92ZXJsYXkuZmlsbFJvdW5kZWRSZWN0KHRsLngsIHRsLnksIHcsIGgsIDgpO1xuICAgICAgICAgICAgdGhpcy5iYXNpbk92ZXJsYXkubGluZVN0eWxlKDIsIGlzRGVsdWdlID8gMHhmZjc3NTUgOiAweGJjZmFmZiwgMC43NSk7XG4gICAgICAgICAgICB0aGlzLmJhc2luT3ZlcmxheS5zdHJva2VSb3VuZGVkUmVjdCh0bC54LCB0bC55LCB3LCBoLCA4KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gRHJ5IG9jaHJlIHBhcmNoZWQgb3ZlcmxheSB3aGVuIHNsdWljZSBpcyBjbG9zZWRcbiAgICAgICAgICAgIHRoaXMuYmFzaW5PdmVybGF5LmZpbGxTdHlsZSgweGM4YTQ2NCwgMC4zNCk7XG4gICAgICAgICAgICB0aGlzLmJhc2luT3ZlcmxheS5maWxsUm91bmRlZFJlY3QodGwueCwgdGwueSwgdywgaCwgOCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHMuc2Vhc29uID09PSAncGVyZXQnKSB7XG4gICAgICAgICAgLy8gRmVydGlsZSBkYXJrIGJsYWNrIHNpbHQgKEtlbWV0KSBiYXNlICsgZW1lcmFsZCBzcHJvdXRzIGZvciBmYXJtZXJzXG4gICAgICAgICAgY29uc3Qgc2lsdEFscGhhID0gUGhhc2VyLk1hdGguQ2xhbXAoKGIuc2lsdCAvIDEwMCkgKiAwLjQyLCAwLjA2LCAwLjQyKTtcbiAgICAgICAgICB0aGlzLmJhc2luT3ZlcmxheS5maWxsU3R5bGUoMHgyYTIwMTYsIHNpbHRBbHBoYSk7XG4gICAgICAgICAgdGhpcy5iYXNpbk92ZXJsYXkuZmlsbFJvdW5kZWRSZWN0KHRsLngsIHRsLnksIHcsIGgsIDgpO1xuXG4gICAgICAgICAgaWYgKGIuZmFybWVycyA+IDApIHtcbiAgICAgICAgICAgIGNvbnN0IGdyZWVuQWxwaGEgPSBQaGFzZXIuTWF0aC5DbGFtcCgwLjE4ICsgYi5mYXJtZXJzICogMC4xLCAwLjE4LCAwLjUyKTtcbiAgICAgICAgICAgIHRoaXMuYmFzaW5PdmVybGF5LmZpbGxTdHlsZSgweDJmYTM1NCwgZ3JlZW5BbHBoYSk7XG4gICAgICAgICAgICB0aGlzLmJhc2luT3ZlcmxheS5maWxsUm91bmRlZFJlY3QodGwueCArIDQsIHRsLnkgKyA0LCB3IC0gOCwgaCAtIDgsIDYpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBTaGVtdSBnb2xkZW4gd2hlYXQgaGFydmVzdCBzaGltbWVyXG4gICAgICAgICAgaWYgKGIubGFzdEhhcnZlc3QgPiAwKSB7XG4gICAgICAgICAgICB0aGlzLmJhc2luT3ZlcmxheS5maWxsU3R5bGUoMHhlOGI2M2EsIDAuNDQgKyBwdWxzZSAqIDAuMSk7XG4gICAgICAgICAgICB0aGlzLmJhc2luT3ZlcmxheS5maWxsUm91bmRlZFJlY3QodGwueCwgdGwueSwgdywgaCwgOCk7XG4gICAgICAgICAgICB0aGlzLmJhc2luT3ZlcmxheS5saW5lU3R5bGUoMiwgMHhmZmYwYTgsIDAuNyk7XG4gICAgICAgICAgICB0aGlzLmJhc2luT3ZlcmxheS5zdHJva2VSb3VuZGVkUmVjdCh0bC54LCB0bC55LCB3LCBoLCA4KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBQYXJ0aWNsZXMgJiBMb2N1c3QgU3dhcm0gY2xvdWRcbiAgICBmb3IgKGNvbnN0IHB0IG9mIHRoaXMucGFydGljbGVzKSB7XG4gICAgICBjb25zdCBhID0gMSAtIHB0LmxpZmUgLyBwdC5tYXhMaWZlO1xuICAgICAgdGhpcy5meE92ZXJsYXkuZmlsbFN0eWxlKHB0LmNvbG9yLCBhKTtcbiAgICAgIHRoaXMuZnhPdmVybGF5LmZpbGxDaXJjbGUocHQueCwgcHQueSwgcHQuc2l6ZSAqIGEpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmxvY3VzdFRpbWVyID4gMCB8fCBzLmFjdGl2ZUV2ZW50Py5raW5kID09PSAnbG9jdXN0cycpIHtcbiAgICAgIHRoaXMuZnhPdmVybGF5LmZpbGxTdHlsZSgweDNhMmExNiwgMC43Mik7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM2OyBpKyspIHtcbiAgICAgICAgY29uc3QgbHggPSB0aGlzLm1hcFggKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMi40ICsgaSAqIDEuNykgKiB0aGlzLm1hcFcgKiAwLjI0O1xuICAgICAgICBjb25zdCBseSA9IHRoaXMubWFwWSArIE1hdGguY29zKHRoaXMuYW5pbVRpbWUgKiAzLjEgKyBpICogMi4zKSAqIHRoaXMubWFwSCAqIDAuMjY7XG4gICAgICAgIHRoaXMuZnhPdmVybGF5LmZpbGxFbGxpcHNlKGx4LCBseSwgNiwgMyk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBCYXNpbklkLCBHYW1lU3RhdGUsIFB1YmxpY1dvcmtJZCwgUmF0aW9uTGV2ZWwgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBCQU5RVUVUX0NPU1QsXG4gIEJBU0lOX0lEUyxcbiAgUFVCTElDX1dPUktfSURTLFxuICBSQVRJT05fQ09ORklHLFxuICBnZXRGbG9vZEJhbmQsXG4gIHR5cGUgTmlsZVNpbXVsYXRpb24sXG59IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBBdWRpb0NvbnRyb2xsZXIgfSBmcm9tICcuLi9hdWRpbyc7XG5cbmNvbnN0IFNFQVNPTl9JTkZPID0ge1xuICBha2hldDogeyBsYWJlbDogJ0FraGV0IFx1MjAyMiBJbnVuZGF0aW9uJywgZGlhbERlZzogNjAsIG5leHRDdGE6ICdBZHZhbmNlIHRvIFBlcmV0IFx1MjE5MicgfSxcbiAgcGVyZXQ6IHsgbGFiZWw6ICdQZXJldCBcdTIwMjIgUGxhbnRpbmcnLCBkaWFsRGVnOiAxODAsIG5leHRDdGE6ICdBZHZhbmNlIHRvIFNoZW11IFx1MjE5MicgfSxcbiAgc2hlbXU6IHsgbGFiZWw6ICdTaGVtdSBcdTIwMjIgSGFydmVzdCcsIGRpYWxEZWc6IDMwMCwgbmV4dEN0YTogJ0VuZCBZZWFyICYgTmV4dCBGbG9vZCBcdTIxOTInIH0sXG59IGFzIGNvbnN0O1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBOaWxlU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9Db250cm9sbGVyO1xuICBwcml2YXRlIHRvYXN0VGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gQ2FjaGVkIERPTSByZWZlcmVuY2VzXG4gIHByaXZhdGUgdG9wQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1iYXInKSE7XG4gIHByaXZhdGUgaHVkTWlkZGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1taWRkbGUnKSE7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgdGl0bGVIaWdoU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtaGlnaHNjb3JlJykhO1xuICBwcml2YXRlIGhlbHBPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hlbHAtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBldmVudE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbmRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1vdmVybGF5JykhO1xuXG4gIHByaXZhdGUgZGlhbE5lZWRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFzb24tZGlhbC1uZWVkbGUnKSE7XG4gIHByaXZhdGUgaHVkWWVhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQteWVhcicpITtcbiAgcHJpdmF0ZSBodWRTZWFzb25TdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbi1zdWInKSE7XG4gIHByaXZhdGUgc3RhdEdyYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtZ3JhaW4nKSE7XG4gIHByaXZhdGUgc3RhdExveWFsdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1sb3lhbHR5JykhO1xuICBwcml2YXRlIHN0YXREaWtlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWRpa2VzJykhO1xuICBwcml2YXRlIHN0YXRGYXZvciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWZhdm9yJykhO1xuICBwcml2YXRlIHN0YXRTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXNjb3JlJykhO1xuXG4gIHByaXZhdGUgbmlsb21ldGVyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCduaWxvbWV0ZXItd2F0ZXItZmlsbCcpITtcbiAgcHJpdmF0ZSBuaWxvbWV0ZXJDdWJpdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmlsb21ldGVyLWN1Yml0cycpITtcbiAgcHJpdmF0ZSBuaWxvbWV0ZXJTdGF0dXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmlsb21ldGVyLXN0YXR1cycpITtcbiAgcHJpdmF0ZSB2aXppZXJUaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndml6aWVyLXRpcCcpITtcblxuICBwcml2YXRlIGFjdGlvblRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdGlvbi10aXRsZScpITtcbiAgcHJpdmF0ZSB3b3JrZXJzQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd29ya2Vycy1iYWRnZScpITtcbiAgcHJpdmF0ZSBhY3Rpb25Cb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdGlvbi1ib2R5JykhO1xuICBwcml2YXRlIGJ0bkFkdmFuY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFkdmFuY2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgY2hyb25pY2xlVG9hc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hyb25pY2xlLXRvYXN0JykhO1xuXG4gIHByaXZhdGUgZXZlbnRLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQta2lja2VyJykhO1xuICBwcml2YXRlIGV2ZW50SGVhZGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1oZWFkaW5nJykhO1xuICBwcml2YXRlIGV2ZW50RGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1kZXNjJykhO1xuICBwcml2YXRlIGV2ZW50Q2hvaWNlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1jaG9pY2VzJykhO1xuXG4gIHByaXZhdGUgZW5kS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1raWNrZXInKSE7XG4gIHByaXZhdGUgZW5kSGVhZGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtaGVhZGluZycpITtcbiAgcHJpdmF0ZSBlbmRTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGVuZFN0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0cycpITtcbiAgcHJpdmF0ZSBidG5FbmRsZXNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmRsZXNzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBOaWxlU2ltdWxhdGlvbiwgYXVkaW86IEF1ZGlvQ29udHJvbGxlcikge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLmJpbmRTdGF0aWNCdXR0b25zKCk7XG4gICAgdGhpcy5zaW0ub24oJ2NoYW5nZScsIChzdGF0ZSkgPT4gdGhpcy5yZW5kZXIoc3RhdGUpKTtcbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCAobXNnKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTdGF0aWNCdXR0b25zKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0QWN0aW9uID0gKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9O1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHN0YXJ0QWN0aW9uKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBzdGFydEFjdGlvbik7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmRsZXNzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5jb250aW51ZUVuZGxlc3MoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IG9wZW5IZWxwID0gKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N0b25lX2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfTtcbiAgICBjb25zdCBjbG9zZUhlbHAgPSAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N0b25lX2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIG9wZW5IZWxwKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRpdGxlLWhlbHAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvcGVuSGVscCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwLWNsb3NlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgY2xvc2VIZWxwKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAtb2snKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBjbG9zZUhlbHApO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5BZHZhbmNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5hZHZhbmNlU2Vhc29uKCk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHM6IEVudGVyL1NwYWNlIHRvIHN0YXJ0IG9yIGFkdmFuY2UsIEggZm9yIGhlbHAsIE0gZm9yIG11dGVcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoZS5rZXkgPT09ICdtJyB8fCBlLmtleSA9PT0gJ00nKSB7XG4gICAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1x1RDgzRFx1REQwNycgOiAnXHVEODNEXHVERDBBJztcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdFc2NhcGUnICYmICF0aGlzLmhlbHBPdmVybGF5LmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgICAgY2xvc2VIZWxwKCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRW50ZXInICYmIHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiB0aGlzLmhlbHBPdmVybGF5LmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgICAgc3RhcnRBY3Rpb24oKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5jaHJvbmljbGVUb2FzdC50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLmNocm9uaWNsZVRvYXN0LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZW91dCAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZW91dCk7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5jaHJvbmljbGVUb2FzdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9LCA1MjAwKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoczogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuXG4gICAgLy8gU2NyZWVuIHZpc2liaWxpdHlcbiAgICBjb25zdCBpc1RpdGxlID0gcy5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gcy5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBjb25zdCBpc0VuZCA9IHMuc2NyZWVuID09PSAndmljdG9yeScgfHwgcy5zY3JlZW4gPT09ICdnYW1lb3Zlcic7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy50b3BCYXIuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy5odWRNaWRkbGUuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc0VuZCk7XG5cbiAgICBpZiAocy5oaWdoU2NvcmUgPiAwKSB7XG4gICAgICB0aGlzLnRpdGxlSGlnaFNjb3JlLnRleHRDb250ZW50ID0gYEJlc3QgU3Rld2FyZHNoaXAgU2NvcmU6ICR7cy5oaWdoU2NvcmV9YDtcbiAgICAgIHRoaXMudGl0bGVIaWdoU2NvcmUuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgaWYgKGlzVGl0bGUpIHJldHVybjtcblxuICAgIC8vIFRvcCBiYXIgc3RhdHNcbiAgICBjb25zdCBpbmZvID0gU0VBU09OX0lORk9bcy5zZWFzb25dO1xuICAgIHRoaXMuZGlhbE5lZWRsZS5zdHlsZS50cmFuc2Zvcm0gPSBgdHJhbnNsYXRlKC01MCUsIC0xMDAlKSByb3RhdGUoJHtpbmZvLmRpYWxEZWd9ZGVnKWA7XG4gICAgdGhpcy5odWRZZWFyLnRleHRDb250ZW50ID0gcy5lbmRsZXNzID8gYFllYXIgJHtzLnllYXJ9IChFbmRsZXNzKWAgOiBgWWVhciAke3MueWVhcn0gLyAke3MudGFyZ2V0WWVhcnN9YDtcbiAgICB0aGlzLmh1ZFNlYXNvblN1Yi50ZXh0Q29udGVudCA9IGluZm8ubGFiZWw7XG5cbiAgICB0aGlzLnN0YXRHcmFpbi50ZXh0Q29udGVudCA9IGAke3MuZ3JhaW59IC8gJHtzLm1heEdyYWlufWA7XG4gICAgdGhpcy5zdGF0TG95YWx0eS50ZXh0Q29udGVudCA9IGAke3MubG95YWx0eX0lYDtcbiAgICB0aGlzLnN0YXREaWtlcy50ZXh0Q29udGVudCA9IGAke3MuZGlrZXN9JWA7XG4gICAgdGhpcy5zdGF0RmF2b3IudGV4dENvbnRlbnQgPSBgJHtzLmZhdm9yfSVgO1xuICAgIHRoaXMuc3RhdFNjb3JlLnRleHRDb250ZW50ID0gYCR7cy5zY29yZX1gO1xuXG4gICAgdGhpcy5zZXRQaWxsV2Fybih0aGlzLnN0YXRHcmFpbiwgcy5ncmFpbiA8IDYwKTtcbiAgICB0aGlzLnNldFBpbGxXYXJuKHRoaXMuc3RhdExveWFsdHksIHMubG95YWx0eSA8IDM1KTtcbiAgICB0aGlzLnNldFBpbGxXYXJuKHRoaXMuc3RhdERpa2VzLCBzLmRpa2VzIDwgMzUpO1xuICAgIHRoaXMuc2V0UGlsbFdhcm4odGhpcy5zdGF0RmF2b3IsIHMuZmF2b3IgPCAzNSk7XG5cbiAgICAvLyBMZWZ0IE5pbG9tZXRlciBnYXVnZVxuICAgIGNvbnN0IHBjdCA9IE1hdGgubWF4KDQsIE1hdGgubWluKDEwMCwgKChzLmN1Yml0cyAtIDEwKSAvIDEyKSAqIDEwMCkpO1xuICAgIHRoaXMubmlsb21ldGVyRmlsbC5zdHlsZS5oZWlnaHQgPSBgJHtwY3R9JWA7XG4gICAgdGhpcy5uaWxvbWV0ZXJDdWJpdHMuaW5uZXJIVE1MID0gYCR7cy5jdWJpdHMudG9GaXhlZCgxKX0gPHNtYWxsPmN1Yml0czwvc21hbGw+YDtcblxuICAgIGNvbnN0IGJhbmQgPSBnZXRGbG9vZEJhbmQocy5jdWJpdHMpO1xuICAgIHRoaXMubmlsb21ldGVyU3RhdHVzLmNsYXNzTmFtZSA9IGBjdWJpdC1iYWRnZSBiYWRnZS0ke2JhbmR9YDtcbiAgICB0aGlzLm5pbG9tZXRlclN0YXR1cy50ZXh0Q29udGVudCA9XG4gICAgICBiYW5kID09PSAnZHJvdWdodCcgPyAnTG93IFx1MjAyMiBEcm91Z2h0IFJpc2snIDogYmFuZCA9PT0gJ2RlbHVnZScgPyAnSGlnaCBcdTIwMjIgRGVsdWdlIFJpc2snIDogJ0lkZWFsIEZsb29kJztcblxuICAgIHRoaXMudml6aWVyVGlwLnRleHRDb250ZW50ID0gdGhpcy5zaW0uZ2V0Vml6aWVyVGlwKCk7XG5cbiAgICAvLyBSaWdodCBBY3Rpb24gU2Nyb2xsXG4gICAgdGhpcy5idG5BZHZhbmNlLnRleHRDb250ZW50ID0gaW5mby5uZXh0Q3RhO1xuICAgIHRoaXMuYnRuQWR2YW5jZS5kaXNhYmxlZCA9ICFpc1BsYXlpbmcgfHwgQm9vbGVhbihzLmFjdGl2ZUV2ZW50KTtcblxuICAgIGlmIChzLnNlYXNvbiA9PT0gJ2FraGV0Jykge1xuICAgICAgdGhpcy5yZW5kZXJBa2hldENvbnRyb2xzKHMpO1xuICAgIH0gZWxzZSBpZiAocy5zZWFzb24gPT09ICdwZXJldCcpIHtcbiAgICAgIHRoaXMucmVuZGVyUGVyZXRDb250cm9scyhzKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5yZW5kZXJTaGVtdUNvbnRyb2xzKHMpO1xuICAgIH1cblxuICAgIC8vIEV2ZW50IE1vZGFsXG4gICAgdGhpcy5yZW5kZXJFdmVudE1vZGFsKHMpO1xuXG4gICAgLy8gRW5kIE1vZGFsXG4gICAgaWYgKGlzRW5kKSB7XG4gICAgICB0aGlzLnJlbmRlckVuZE1vZGFsKHMpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0UGlsbFdhcm4oZWw6IEhUTUxFbGVtZW50LCB3YXJuOiBib29sZWFuKTogdm9pZCB7XG4gICAgZWwuY2xvc2VzdCgnLnN0YXQtcGlsbCcpPy5jbGFzc0xpc3QudG9nZ2xlKCdzdGF0LXdhcm4nLCB3YXJuKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWtoZXRDb250cm9scyhzOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBwcmV2aWV3ID0gdGhpcy5zaW0uY29tcHV0ZUFraGV0UHJldmlldygpO1xuICAgIGNvbnN0IGlkbGUgPSB0aGlzLnNpbS5nZXRJZGxlV29ya2VycygpO1xuICAgIHRoaXMuYWN0aW9uVGl0bGUudGV4dENvbnRlbnQgPSAnQWtoZXQgXHUyMDIyIEZsb29kIENvbnRyb2wnO1xuICAgIHRoaXMud29ya2Vyc0JhZGdlLnRleHRDb250ZW50ID0gYElkbGU6ICR7aWRsZX0gLyAke3MudG90YWxGYXJtZXJzfWA7XG5cbiAgICBsZXQgaHRtbCA9IGA8ZGl2IGNsYXNzPVwic2VjdGlvbi1sYWJlbFwiPkJhc2luIFNsdWljZXMgJmFtcDsgU3BpbGx3YXk8L2Rpdj48ZGl2IGNsYXNzPVwiYWtoZXQtZ3JpZFwiPmA7XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIEJBU0lOX0lEUykge1xuICAgICAgY29uc3QgYiA9IHMuYmFzaW5zW2lkXTtcbiAgICAgIGNvbnN0IHNpbHQgPSBwcmV2aWV3LmJhc2luUHJvamVjdGVkU2lsdFtpZF07XG4gICAgICBjb25zdCBzaG9ydE5hbWUgPSBiLm5hbWUucmVwbGFjZSgnIEJhc2luJywgJycpO1xuICAgICAgaHRtbCArPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWNhcmQgY2FyZC10aWxlXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvbnRyb2wtbmFtZVwiPiR7c2hvcnROYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGlsZS1zdGF0XCI+JHtzaWx0fSU8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1pbmktYmFyLXdyYXBcIj48ZGl2IGNsYXNzPVwibWluaS1iYXItZmlsbCBiYXItc2lsdFwiIHN0eWxlPVwid2lkdGg6JHtzaWx0fSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInRvZ2dsZS1idG4gdGlsZS1idG4gJHtiLnNsdWljZU9wZW4gPyAnaXMtb3BlbicgOiAnaXMtY2xvc2VkJ31cIiBkYXRhLXNsdWljZT1cIiR7aWR9XCI+XG4gICAgICAgICAgICAke2Iuc2x1aWNlT3BlbiA/ICdPUEVOJyA6ICdDTE9TRUQnfVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgY29uc3QgZGlrZURlbHRhU3RyID1cbiAgICAgIHByZXZpZXcucHJvamVjdGVkRGlrZURlbHRhID49IDAgPyBgKyR7cHJldmlldy5wcm9qZWN0ZWREaWtlRGVsdGF9JWAgOiBgJHtwcmV2aWV3LnByb2plY3RlZERpa2VEZWx0YX0lYDtcbiAgICBodG1sICs9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWNhcmQgY2FyZC10aWxlICR7cHJldmlldy5kaWtlUmlza1dhcm5pbmcgPyAnY2FyZC1hbGVydCcgOiAnJ31cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtcm93XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb250cm9sLW5hbWVcIj5TcGlsbHdheTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInRpbGUtc3RhdFwiPkRpa2UgJHtkaWtlRGVsdGFTdHJ9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtbWV0YVwiPkVmZi4gJHtwcmV2aWV3LmVmZmVjdGl2ZUN1Yml0cy50b0ZpeGVkKDEpfSBjdWJpdHM8L2Rpdj5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJ0b2dnbGUtYnRuIHRpbGUtYnRuICR7cy5zcGlsbHdheU9wZW4gPyAnaXMtc3BpbGx3YXktb3BlbicgOiAnaXMtY2xvc2VkJ31cIiBkYXRhLXNwaWxsd2F5PVwiMVwiPlxuICAgICAgICAgICR7cy5zcGlsbHdheU9wZW4gPyAnVkVOVElORycgOiAnU0VBTEVEJ31cbiAgICAgICAgPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5gO1xuXG4gICAgY29uc3Qgc2hvcnRXb3JrczogUmVjb3JkPFB1YmxpY1dvcmtJZCwgeyBuYW1lOiBzdHJpbmc7IGJvbnVzOiBzdHJpbmcgfT4gPSB7XG4gICAgICBkaWtlczogeyBuYW1lOiAnRGlrZXMnLCBib251czogJysxMCUgSW50ZWdyaXR5JyB9LFxuICAgICAgY2FuYWxzOiB7IG5hbWU6ICdDYW5hbHMnLCBib251czogJysxNCUgU2lsdCBGbG93JyB9LFxuICAgICAgZ3JhbmFyeTogeyBuYW1lOiAnR3JhbmFyeScsIGJvbnVzOiAnKzQ1IEdyYWluIENhcCcgfSxcbiAgICAgIHRlbXBsZTogeyBuYW1lOiAnVGVtcGxlJywgYm9udXM6ICcrNSBGYXZvci8rMyBMb3knIH0sXG4gICAgfTtcblxuICAgIGh0bWwgKz0gYDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+UHVibGljIFdvcmtzIChJZGxlIEZhcm1lcnMpPC9kaXY+PGRpdiBjbGFzcz1cImFraGV0LWdyaWRcIj5gO1xuICAgIGZvciAoY29uc3Qgd2lkIG9mIFBVQkxJQ19XT1JLX0lEUykge1xuICAgICAgY29uc3QgbWV0YSA9IHNob3J0V29ya3Nbd2lkXTtcbiAgICAgIGNvbnN0IGFzc2lnbmVkID0gcy5wdWJsaWNXb3Jrc1t3aWRdO1xuICAgICAgaHRtbCArPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWNhcmQgY2FyZC10aWxlXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtbmFtZVwiPiR7bWV0YS5uYW1lfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLW1ldGFcIj4ke21ldGEuYm9udXN9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0ZXBwZXIgdGlsZS1zdGVwcGVyXCI+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInN0ZXAtYnRuXCIgZGF0YS13b3JrPVwiJHt3aWR9XCIgZGF0YS1kZWx0YT1cIi0xXCIgJHthc3NpZ25lZCA8PSAwID8gJ2Rpc2FibGVkJyA6ICcnfT5cdTIyMTI8L2J1dHRvbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3RlcC12YWxcIj4ke2Fzc2lnbmVkfTwvc3Bhbj5cbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwic3RlcC1idG5cIiBkYXRhLXdvcms9XCIke3dpZH1cIiBkYXRhLWRlbHRhPVwiMVwiICR7aWRsZSA8PSAwID8gJ2Rpc2FibGVkJyA6ICcnfT4rPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG4gICAgaHRtbCArPSBgPC9kaXY+YDtcblxuICAgIHRoaXMuYWN0aW9uQm9keS5pbm5lckhUTUwgPSBodG1sO1xuXG4gICAgdGhpcy5hY3Rpb25Cb2R5LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1zbHVpY2VdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS50b2dnbGVTbHVpY2UoYnRuLmRhdGFzZXQuc2x1aWNlIGFzIEJhc2luSWQpKTtcbiAgICB9KTtcbiAgICB0aGlzLmFjdGlvbkJvZHkucXVlcnlTZWxlY3RvcignW2RhdGEtc3BpbGx3YXldJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0udG9nZ2xlU3BpbGx3YXkoKTtcbiAgICB9KTtcbiAgICB0aGlzLmFjdGlvbkJvZHkucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXdvcmtdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLmFkanVzdFB1YmxpY1dvcmsoYnRuLmRhdGFzZXQud29yayBhcyBQdWJsaWNXb3JrSWQsIE51bWJlcihidG4uZGF0YXNldC5kZWx0YSkpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclBlcmV0Q29udHJvbHMoczogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgcHJldmlldyA9IHRoaXMuc2ltLmNvbXB1dGVQZXJldFByZXZpZXcoKTtcbiAgICBjb25zdCBpZGxlID0gdGhpcy5zaW0uZ2V0SWRsZVdvcmtlcnMoKTtcbiAgICB0aGlzLmFjdGlvblRpdGxlLnRleHRDb250ZW50ID0gJ1BlcmV0IFx1MjAyMiBCYXNpbiBQbGFudGluZyc7XG4gICAgdGhpcy53b3JrZXJzQmFkZ2UudGV4dENvbnRlbnQgPSBgSWRsZTogJHtpZGxlfSAvICR7cy50b3RhbEZhcm1lcnN9YDtcblxuICAgIGxldCBodG1sID0gYDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+QXNzaWduIEZhcm1lcnMgdG8gS2VtZXQgU2lsdDwvZGl2PmA7XG4gICAgZm9yIChjb25zdCBpZCBvZiBCQVNJTl9JRFMpIHtcbiAgICAgIGNvbnN0IGIgPSBzLmJhc2luc1tpZF07XG4gICAgICBjb25zdCB5bGQgPSBwcmV2aWV3LmJhc2luUHJvamVjdGVkWWllbGRbaWRdO1xuICAgICAgaHRtbCArPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWNhcmQgJHtiLmRhbWFnZWQgPyAnY2FyZC1hbGVydCcgOiAnJ31cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1yb3dcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLW5hbWVcIj4ke2IubmFtZX0gKCR7Yi5zaWx0fSUgU2lsdCk8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtbWV0YVwiPkVzdC4gSGFydmVzdDogPHN0cm9uZz4rJHt5bGR9IEdyYWluPC9zdHJvbmc+JHtiLmRhbWFnZWQgPyAnIFx1MjAyMiBFcm9kZWQnIDogJyd9PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGVwcGVyXCI+XG4gICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwic3RlcC1idG5cIiBkYXRhLWJhc2luPVwiJHtpZH1cIiBkYXRhLWRlbHRhPVwiLTFcIiAke2IuZmFybWVycyA8PSAwID8gJ2Rpc2FibGVkJyA6ICcnfT5cdTIyMTI8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGVwLXZhbFwiPiR7Yi5mYXJtZXJzfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJzdGVwLWJ0blwiIGRhdGEtYmFzaW49XCIke2lkfVwiIGRhdGEtZGVsdGE9XCIxXCIgJHtpZGxlIDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9Pis8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtaW5pLWJhci13cmFwXCI+PGRpdiBjbGFzcz1cIm1pbmktYmFyLWZpbGwgYmFyLXNpbHRcIiBzdHlsZT1cIndpZHRoOiR7Yi5zaWx0fSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIGh0bWwgKz0gYFxuICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtY2FyZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1yb3dcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvbnRyb2wtbmFtZVwiPlByb2plY3RlZCBTaGVtdSBIYXJ2ZXN0PC9zcGFuPlxuICAgICAgICAgIDxzdHJvbmcgc3R5bGU9XCJjb2xvcjogdmFyKC0tZW1lcmFsZClcIj4rJHtwcmV2aWV3LnRvdGFsUHJvamVjdGVkWWllbGR9IEdyYWluPC9zdHJvbmc+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1tZXRhXCI+VGlwOiBQbGFjZSBtb3JlIGZhcm1lcnMgaW4gaGlnaC1zaWx0IGJhc2lucyBmb3IgbWF4aW11bSB5aWVsZC48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmFjdGlvbkJvZHkuaW5uZXJIVE1MID0gaHRtbDtcblxuICAgIHRoaXMuYWN0aW9uQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtYmFzaW5dJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLmFkanVzdEJhc2luRmFybWVycyhidG4uZGF0YXNldC5iYXNpbiBhcyBCYXNpbklkLCBOdW1iZXIoYnRuLmRhdGFzZXQuZGVsdGEpKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTaGVtdUNvbnRyb2xzKHM6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IHByZXZpZXcgPSB0aGlzLnNpbS5jb21wdXRlU2hlbXVQcmV2aWV3KCk7XG4gICAgdGhpcy5hY3Rpb25UaXRsZS50ZXh0Q29udGVudCA9ICdTaGVtdSBcdTIwMjIgSGFydmVzdCAmIFJhdGlvbnMnO1xuICAgIHRoaXMud29ya2Vyc0JhZGdlLnRleHRDb250ZW50ID0gYEhhcnZlc3Q6ICske3ByZXZpZXcuaGFydmVzdGVkVGhpc1NlYXNvbn1gO1xuXG4gICAgbGV0IGh0bWwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1jYXJkXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLXJvd1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY29udHJvbC1uYW1lXCI+UGhhcmFvaFx1MjAxOXMgUm95YWwgVHJpYnV0ZTwvc3Bhbj5cbiAgICAgICAgICA8c3Ryb25nPlx1MjIxMiR7cHJldmlldy50cmlidXRlRHVlfSBHcmFpbjwvc3Ryb25nPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtbWV0YVwiPlBhaWQgZnJvbSBncmFuYXJpZXMgYXQgeWVhclx1MjAxOXMgZW5kICgrNCBGYXZvcikuPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIj5Qb3B1bGFjZSBHcmFpbiBSYXRpb25zPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicmF0aW9uLWdyaWRcIj5cbiAgICBgO1xuXG4gICAgKFsnc2NhbnQnLCAnc3RhbmRhcmQnLCAnZ2VuZXJvdXMnXSBhcyBSYXRpb25MZXZlbFtdKS5mb3JFYWNoKChsdmwpID0+IHtcbiAgICAgIGNvbnN0IGNmZyA9IFJBVElPTl9DT05GSUdbbHZsXTtcbiAgICAgIGNvbnN0IGFjdGl2ZSA9IHMucmF0aW9uTGV2ZWwgPT09IGx2bCA/ICdhY3RpdmUnIDogJyc7XG4gICAgICBjb25zdCBsb3kgPSBjZmcubG95YWx0eURlbHRhID49IDAgPyBgKyR7Y2ZnLmxveWFsdHlEZWx0YX1gIDogYCR7Y2ZnLmxveWFsdHlEZWx0YX1gO1xuICAgICAgaHRtbCArPSBgXG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwicmF0aW9uLWJ0biAke2FjdGl2ZX1cIiBkYXRhLXJhdGlvbj1cIiR7bHZsfVwiPlxuICAgICAgICAgIDxzcGFuPiR7Y2ZnLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICA8c21hbGw+XHUyMjEyJHtjZmcuZ3JhaW59IFx1RDgzQ1x1REYzRTwvc21hbGw+XG4gICAgICAgICAgPHNtYWxsPiR7bG95fSUgTG95PC9zbWFsbD5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICBgO1xuICAgIH0pO1xuXG4gICAgaHRtbCArPSBgPC9kaXY+YDtcblxuICAgIGNvbnN0IGNhbkFmZm9yZEJhbnF1ZXQgPSBzLmdyYWluID49IHByZXZpZXcudHJpYnV0ZUR1ZSArIHByZXZpZXcucmF0aW9uQ29zdCArIEJBTlFVRVRfQ09TVDtcbiAgICBodG1sICs9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+SGFydmVzdCBGZXN0aXZhbDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtY2FyZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1yb3dcIj5cbiAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtbmFtZVwiPkJhbnF1ZXQgb2YgSGF0aG9yPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1tZXRhXCI+XHUyMjEyJHtCQU5RVUVUX0NPU1R9IEdyYWluIFx1MjE5MiArMTglIExveWFsdHksICs2JSBGYXZvcjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwidG9nZ2xlLWJ0biAke3MuaG9zdEJhbnF1ZXQgPyAnaXMtb3BlbicgOiAnaXMtY2xvc2VkJ31cIiBkYXRhLWJhbnF1ZXQ9XCIxXCIgJHshY2FuQWZmb3JkQmFucXVldCAmJiAhcy5ob3N0QmFucXVldCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAke3MuaG9zdEJhbnF1ZXQgPyAnSE9TVElORycgOiAnU0tJUCd9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWNhcmQgJHtwcmV2aWV3LnByb2plY3RlZEdyYWluIDwgNDAgPyAnY2FyZC1hbGVydCcgOiAnJ31cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtcm93XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb250cm9sLW5hbWVcIj5HcmFuYXJ5IEFmdGVyIFllYXIgRW5kPC9zcGFuPlxuICAgICAgICAgIDxzdHJvbmc+JHtwcmV2aWV3LnByb2plY3RlZEdyYWlufSAvICR7cy5tYXhHcmFpbn08L3N0cm9uZz5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtaW5pLWJhci13cmFwXCI+PGRpdiBjbGFzcz1cIm1pbmktYmFyLWZpbGwgYmFyLXdoZWF0XCIgc3R5bGU9XCJ3aWR0aDoke01hdGgucm91bmQoKHByZXZpZXcucHJvamVjdGVkR3JhaW4gLyBzLm1heEdyYWluKSAqIDEwMCl9JVwiPjwvZGl2PjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuYWN0aW9uQm9keS5pbm5lckhUTUwgPSBodG1sO1xuXG4gICAgdGhpcy5hY3Rpb25Cb2R5LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1yYXRpb25dJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRSYXRpb25MZXZlbChidG4uZGF0YXNldC5yYXRpb24gYXMgUmF0aW9uTGV2ZWwpKTtcbiAgICB9KTtcbiAgICB0aGlzLmFjdGlvbkJvZHkucXVlcnlTZWxlY3RvcignW2RhdGEtYmFucXVldF0nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS50b2dnbGVCYW5xdWV0KCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckV2ZW50TW9kYWwoczogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgZXYgPSBzLmFjdGl2ZUV2ZW50O1xuICAgIGlmICghZXYpIHtcbiAgICAgIHRoaXMuZXZlbnRPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmV2ZW50S2lja2VyLnRleHRDb250ZW50ID0gZXYua2lja2VyO1xuICAgIHRoaXMuZXZlbnRIZWFkaW5nLnRleHRDb250ZW50ID0gZXYudGl0bGU7XG4gICAgdGhpcy5ldmVudERlc2MudGV4dENvbnRlbnQgPSBldi5kZXNjcmlwdGlvbjtcblxuICAgIHRoaXMuZXZlbnRDaG9pY2VzLmlubmVySFRNTCA9IGV2LmNob2ljZXNcbiAgICAgIC5tYXAoXG4gICAgICAgIChjKSA9PiBgXG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiZXZlbnQtY2hvaWNlLWJ0blwiIGRhdGEtY2hvaWNlPVwiJHtjLmlkfVwiICR7Yy5jYW5BZmZvcmQgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLXRpdGxlXCI+JHtjLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1lZmZlY3RcIj4ke2MuZWZmZWN0VGV4dH08L3NwYW4+XG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgYFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgdGhpcy5ldmVudENob2ljZXMucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWNob2ljZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnJlc29sdmVFdmVudENob2ljZShidG4uZGF0YXNldC5jaG9pY2UhKSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmV2ZW50T3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoczogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgaXNXaW4gPSBzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknO1xuICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gaXNXaW4gPyAnU2V2ZW4tWWVhciBDeWNsZSBDb21wbGV0ZScgOiAnU3Rld2FyZHNoaXAgRW5kZWQnO1xuICAgIHRoaXMuZW5kSGVhZGluZy50ZXh0Q29udGVudCA9IGlzV2luID8gJ0dyYW5kIFZpemllciBvZiB0aGUgVHdvIExhbmRzIScgOiAnRHluYXN0eSBpbiBDcmlzaXMnO1xuICAgIHRoaXMuZW5kU3VtbWFyeS50ZXh0Q29udGVudCA9IGlzV2luXG4gICAgICA/ICdZb3UgbWFzdGVyZWQgQWtoZXQsIFBlcmV0LCBhbmQgU2hlbXUgXHUyMDE0IGtlZXBpbmcgRWd5cHQgZmVkIHRocm91Z2ggYm90aCBzdXJnaW5nIGZsb29kcyBhbmQgdGhlIGxlYW4gZHJvdWdodCB5ZWFycy4nXG4gICAgICA6IHMuZ2FtZU92ZXJSZWFzb247XG5cbiAgICB0aGlzLmVuZFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdFwiPjxzcGFuPlllYXJzIFN0ZXdhcmRzPC9zcGFuPjxzdHJvbmc+JHtzLnllYXJ9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj48c3Bhbj5GaW5hbCBTY29yZTwvc3Bhbj48c3Ryb25nPiR7cy5zY29yZX08L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdFwiPjxzcGFuPkRyb3VnaHRzIFN1cnZpdmVkPC9zcGFuPjxzdHJvbmc+JHtzLmRyb3VnaHRzU3Vydml2ZWR9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj48c3Bhbj5CYW5xdWV0cyBIb3N0ZWQ8L3NwYW4+PHN0cm9uZz4ke3MuYmFucXVldHNIb3N0ZWR9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj48c3Bhbj5Nb251bWVudHMgQnVpbHQ8L3NwYW4+PHN0cm9uZz4ke3MubW9udW1lbnRzQnVpbHR9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj48c3Bhbj5CZXN0IFNjb3JlPC9zcGFuPjxzdHJvbmc+JHtzLmhpZ2hTY29yZX08L3N0cm9uZz48L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5idG5FbmRsZXNzLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1dpbik7XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ3dhdGVyX3J1c2gnXG4gIHwgJ3N0b25lX2NsaWNrJ1xuICB8ICdoYXJ2ZXN0X2NoaW1lJ1xuICB8ICdzZWFzb25fZ29uZydcbiAgfCAnd2FybmluZ19kcnVtJztcblxuY29uc3QgVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vbmlsZV9iZ20ubXAzJyxcbiAgd2F0ZXJfcnVzaDogJ2Fzc2V0cy9hdWRpby93YXRlcl9ydXNoLndhdicsXG4gIHN0b25lX2NsaWNrOiAnYXNzZXRzL2F1ZGlvL3N0b25lX2NsaWNrLndhdicsXG4gIGhhcnZlc3RfY2hpbWU6ICdhc3NldHMvYXVkaW8vaGFydmVzdF9jaGltZS53YXYnLFxuICBzZWFzb25fZ29uZzogJ2Fzc2V0cy9hdWRpby9zZWFzb25fZ29uZy53YXYnLFxuICB3YXJuaW5nX2RydW06ICdhc3NldHMvYXVkaW8vd2FybmluZ19kcnVtLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgQXVkaW9Db250cm9sbGVyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICduaWxvbWV0ZXJfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHVubG9ja0FuZFN0YXJ0QmdtKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGF3YWl0IHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKFRSQUNLUyk7XG4gICAgfVxuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheVNmeChrZXk6IFNmeEtleSwgdm9sdW1lID0gMC43Mik6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHZvaWQgdGhpcy51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7IHZvbHVtZSwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFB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
