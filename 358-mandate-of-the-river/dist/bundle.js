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

  // ../tmp/pf-build-phaser-shim-KlKUvw/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-KlKUvw/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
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
  async function deleteState(key) {
    const storage = getPillowfort()?.storage;
    if (storage?.delete) {
      try {
        await callHostStorage(storage, () => storage.delete(key));
        return;
      } catch {
      }
    }
    try {
      globalThis.localStorage?.removeItem(key);
    } catch {
    }
  }
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
  }

  // src/simulation.ts
  var SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
  var TARGET_VICTORY_TURNS = 12;
  var PILLAR_COSTS = {
    flood: { bronzePerTier: 20, grainPerTier: 10 },
    frontier: { bronzePerTier: 20, grainPerTier: 10 },
    relief: { bronzePerTier: 10, grainPerTier: 20 }
  };
  var DECREES = {
    inspectors: {
      id: "inspectors",
      name: "Imperial Inspectors",
      shortDesc: "Curb corruption, +18 Bronze, +3 Mandate",
      bronzeCost: 10,
      grainCost: 0
    },
    river_rite: {
      id: "river_rite",
      name: "Bronze River Rite",
      shortDesc: "Calm Water Spirit panic, +10 Dikes, +5 Morale",
      bronzeCost: 15,
      grainCost: 5
    },
    fair_tax: {
      id: "fair_tax",
      name: "Fair Grain Levy",
      shortDesc: "+32 Bronze, +26 Grain (-4 Morale if low)",
      bronzeCost: 0,
      grainCost: 0
    },
    noble_alliance: {
      id: "noble_alliance",
      name: "Noble Alliance",
      shortDesc: "+16 Frontier, +4 Mandate (20 Bronze)",
      bronzeCost: 20,
      grainCost: 0
    },
    open_granaries: {
      id: "open_granaries",
      name: "Open Granaries",
      shortDesc: "+18 Morale, +4 Mandate (22 Grain)",
      bronzeCost: 0,
      grainCost: 22
    },
    corvee_levees: {
      id: "corvee_levees",
      name: "Reinforce Levees",
      shortDesc: "+18 Dikes (15 Grain, -4 Morale)",
      bronzeCost: 5,
      grainCost: 15
    }
  };
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }
  function getSeasonName(seasonIndex) {
    return SEASONS[(seasonIndex % 4 + 4) % 4];
  }
  function computeForecast(turn, seasonIndex, panic) {
    const season = getSeasonName(seasonIndex);
    if (season === "Spring") {
      if (turn >= 5 || panic >= 30) {
        return { hazard: "water_spirit", label: "Water-Spirit Rumors" };
      }
      return { hazard: "river_thaw", label: "Spring Thaw & Planting" };
    }
    if (season === "Summer") {
      if (turn >= 6) {
        return { hazard: "great_monsoon", label: "Great Summer Monsoon!" };
      }
      return { hazard: "monsoon", label: "Summer Monsoon Floods" };
    }
    if (season === "Autumn") {
      if (turn % 2 === 1) {
        return { hazard: "drought", label: "Loess Drought Threat" };
      }
      return { hazard: "golden_harvest", label: "Autumn Harvest Watch" };
    }
    return { hazard: "rival_raids", label: "Rival States at Pass" };
  }
  function pickDecreesForSeason(hazard) {
    switch (hazard) {
      case "monsoon":
      case "great_monsoon":
        return ["river_rite", "corvee_levees", "fair_tax"];
      case "drought":
        return ["open_granaries", "inspectors", "fair_tax"];
      case "rival_raids":
        return ["noble_alliance", "inspectors", "fair_tax"];
      case "water_spirit":
        return ["river_rite", "inspectors", "corvee_levees"];
      default:
        return ["inspectors", "river_rite", "fair_tax"];
    }
  }
  function createInitialRunState() {
    const fc = computeForecast(1, 0, 18);
    const decrees = pickDecreesForSeason(fc.hazard);
    return {
      schemaVersion: 1,
      screen: "title",
      turn: 1,
      year: 1,
      seasonIndex: 0,
      endless: false,
      mandate: 62,
      lastMandateDelta: 0,
      bronze: 120,
      grain: 110,
      dikes: 68,
      morale: 66,
      frontier: 64,
      corruption: 14,
      panic: 18,
      floodStain: 0,
      score: 0,
      breachesSuffered: 0,
      seasonsSurvived: 0,
      forecast: fc.hazard,
      forecastLabel: fc.label,
      availableDecrees: decrees,
      selectedDecree: decrees[0],
      allocations: { flood: 1, frontier: 1, relief: 1 },
      lastReport: null
    };
  }
  function hydrateRunState(raw) {
    if (!raw || typeof raw !== "object") return null;
    const r = raw;
    if (r.screen === "gameover") return null;
    const base = createInitialRunState();
    const num = (v, fallback, min = 0, max = 99999) => typeof v === "number" && Number.isFinite(v) ? clamp(v, min, max) : fallback;
    const turn = num(r.turn, base.turn, 1, 999);
    const seasonIndex = num(r.seasonIndex, (turn - 1) % 4, 0, 3);
    const panic = num(r.panic, base.panic, 0, 100);
    const fc = computeForecast(turn, seasonIndex, panic);
    const decrees = pickDecreesForSeason(fc.hazard);
    const selectedDecree = r.selectedDecree && decrees.includes(r.selectedDecree) ? r.selectedDecree : decrees[0];
    const alloc = r.allocations && typeof r.allocations === "object" ? r.allocations : base.allocations;
    return {
      ...base,
      screen: "playing",
      turn,
      year: Math.floor((turn - 1) / 4) + 1,
      seasonIndex,
      endless: Boolean(r.endless),
      mandate: num(r.mandate, base.mandate, 1, 100),
      lastMandateDelta: num(r.lastMandateDelta, 0, -100, 100),
      bronze: num(r.bronze, base.bronze, 0, 999),
      grain: num(r.grain, base.grain, 0, 999),
      dikes: num(r.dikes, base.dikes, 0, 100),
      morale: num(r.morale, base.morale, 0, 100),
      frontier: num(r.frontier, base.frontier, 0, 100),
      corruption: num(r.corruption, base.corruption, 0, 100),
      panic,
      floodStain: num(r.floodStain, 0, 0, 1),
      score: num(r.score, 0, 0, 999999),
      breachesSuffered: num(r.breachesSuffered, 0, 0, 999),
      seasonsSurvived: num(r.seasonsSurvived, Math.max(0, turn - 1), 0, 999),
      forecast: fc.hazard,
      forecastLabel: fc.label,
      availableDecrees: decrees,
      selectedDecree,
      allocations: {
        flood: num(alloc.flood, 1, 0, 3),
        frontier: num(alloc.frontier, 1, 0, 3),
        relief: num(alloc.relief, 1, 0, 3)
      },
      lastReport: null
    };
  }
  function getTotalCosts(allocations, decreeId) {
    const dec = DECREES[decreeId];
    const bronze = allocations.flood * PILLAR_COSTS.flood.bronzePerTier + allocations.frontier * PILLAR_COSTS.frontier.bronzePerTier + allocations.relief * PILLAR_COSTS.relief.bronzePerTier + dec.bronzeCost;
    const grain = allocations.flood * PILLAR_COSTS.flood.grainPerTier + allocations.frontier * PILLAR_COSTS.frontier.grainPerTier + allocations.relief * PILLAR_COSTS.relief.grainPerTier + dec.grainCost;
    return { bronze, grain };
  }
  function canAfford(state, allocations, decreeId) {
    const costs = getTotalCosts(allocations, decreeId);
    return costs.bronze <= state.bronze && costs.grain <= state.grain;
  }
  function trimAllocationsToBudget(state) {
    const pillars = ["flood", "frontier", "relief"];
    let guard = 20;
    while (!canAfford(state, state.allocations, state.selectedDecree) && guard-- > 0) {
      pillars.sort((a, b) => state.allocations[b] - state.allocations[a]);
      const highest = pillars[0];
      if (state.allocations[highest] > 0) {
        state.allocations[highest] -= 1;
      } else {
        state.selectedDecree = "fair_tax";
        break;
      }
    }
  }
  function resolveSeason(state) {
    trimAllocationsToBudget(state);
    const season = getSeasonName(state.seasonIndex);
    const hazard = state.forecast;
    const costs = getTotalCosts(state.allocations, state.selectedDecree);
    let bronze = state.bronze - costs.bronze;
    let grain = state.grain - costs.grain;
    let dikes = state.dikes;
    let morale = state.morale;
    let frontier = state.frontier;
    let corruption = state.corruption;
    let panic = state.panic;
    let mandate = state.mandate;
    let floodStain = state.floodStain;
    const startMandate = state.mandate;
    const startDikes = state.dikes;
    const startMorale = state.morale;
    const startFrontier = state.frontier;
    const panicPenalty = panic >= 45 ? 0.72 : 1;
    dikes += Math.round(state.allocations.flood * 11 * panicPenalty) - 7;
    if (state.allocations.flood >= 2) panic -= 8;
    else if (state.allocations.flood === 0) panic += 9;
    frontier += state.allocations.frontier * 11 - 6;
    morale += state.allocations.relief * 11 - 6;
    let decreeNote = "";
    switch (state.selectedDecree) {
      case "inspectors":
        corruption -= 10;
        bronze += 18;
        mandate += 3;
        decreeNote = "Imperial Inspectors audited local magistrates and recovered embezzled bronze.";
        break;
      case "river_rite":
        panic -= 24;
        dikes += 10;
        morale += 5;
        decreeNote = "Bronze ding vessels resounded along the banks, calming rumors of the River Spirit.";
        break;
      case "fair_tax":
        bronze += 32;
        grain += 26;
        if (morale < 55) morale -= 5;
        else morale -= 2;
        decreeNote = "Measured grain levies replenished the royal storehouses.";
        break;
      case "noble_alliance":
        frontier += 16;
        mandate += 4;
        decreeNote = "Vassal lords pledged chariots and spears to guard the northern passes.";
        break;
      case "open_granaries":
        morale += 18;
        mandate += 4;
        decreeNote = "Royal granaries opened to the counties, quieting hunger and unrest.";
        break;
      case "corvee_levees":
        dikes += 18;
        morale -= 4;
        decreeNote = "Labor battalions reinforced the earthen levees with timber pilings.";
        break;
    }
    let headline = `${season} Council Concluded`;
    let narrative = decreeNote;
    let dikeBreached = false;
    if (hazard === "monsoon" || hazard === "great_monsoon") {
      const threshold = hazard === "great_monsoon" ? 68 : 56;
      const riverSurge = hazard === "great_monsoon" ? 18 : 13;
      if (dikes < threshold) {
        dikeBreached = true;
        state.breachesSuffered += 1;
        const deficit = threshold - dikes;
        dikes -= Math.round(riverSurge * 0.8);
        grain = Math.max(0, grain - (22 + Math.round(deficit * 0.4)));
        morale -= 14;
        mandate -= hazard === "great_monsoon" ? 16 : 12;
        panic += 18;
        floodStain = clamp(Math.max(floodStain, 0.58 + deficit * 0.012), 0.55, 1);
        headline = "Dikes Breached by Summer Monsoon!";
        narrative = `Rushing yellow floodwaters tore through underfunded levees, staining the valley records in dark ink and sweeping away granary stores. ${decreeNote}`;
      } else {
        dikes -= Math.round(riverSurge * 0.55);
        mandate += 5;
        floodStain = Math.max(0, floodStain - 0.35);
        headline = "Monsoon Contained \u2014 Dikes Held Firm";
        narrative = `Swollen summer currents battered the embankments, yet Zhou timber and stone revetments held fast. ${decreeNote}`;
      }
    } else if (hazard === "drought") {
      if (state.allocations.relief === 0 && state.selectedDecree !== "open_granaries") {
        morale -= 16;
        grain = Math.max(0, grain - 16);
        mandate -= 11;
        headline = "Loess Drought & Peasant Unrest";
        narrative = `Parched fields cracked beneath dry winds; neglected relief sparked rebellious murmurs across the valley. ${decreeNote}`;
      } else {
        grain = Math.max(0, grain - 6);
        morale += 3;
        mandate += 3;
        headline = "Drought Weathered Through Relief";
        narrative = `Though autumn rains failed, timely grain distribution kept the counties loyal to Zhou. ${decreeNote}`;
      }
      floodStain = Math.max(0, floodStain - 0.3);
    } else if (hazard === "rival_raids") {
      const passThreshold = 58;
      if (frontier < passThreshold) {
        frontier -= 10;
        bronze = Math.max(0, bronze - 18);
        morale -= 7;
        mandate -= 11;
        headline = "Rival States Raided the Frontier!";
        narrative = `Sensing weakness at the mountain passes, rival lords raided border towns and questioned Zhou's Mandate. ${decreeNote}`;
      } else {
        frontier -= 5;
        mandate += 5;
        headline = "Frontier Passes Held Secure";
        narrative = `Watchtower beacons and disciplined garrisons deterred rival states from crossing the border. ${decreeNote}`;
      }
      floodStain = Math.max(0, floodStain - 0.25);
    } else if (hazard === "water_spirit") {
      if (panic > 38) {
        morale -= 9;
        dikes -= 6;
        mandate -= 6;
        headline = "Water-Spirit Legends Spark Panic";
        narrative = `Rumors of an angered River Spirit frightened levee crews away from the banks. ${decreeNote}`;
      } else {
        mandate += 3;
        headline = "River Valley Calm & Orderly";
        narrative = `Orderly rites and steady stewardship quelled superstitions along the dikes. ${decreeNote}`;
      }
      floodStain = Math.max(0, floodStain - 0.25);
    } else {
      if (hazard === "golden_harvest") {
        const bonusGrain = dikes >= 55 ? 28 : 12;
        grain += bonusGrain;
        mandate += 4;
        headline = "Bountiful Autumn Harvest";
        narrative = `Intact levees protected the terraced loess fields, filling imperial granaries with +${bonusGrain} Grain. ${decreeNote}`;
      } else {
        mandate += 2;
        headline = "Spring Planting Along the Yellow River";
        narrative = `Snowmelt swelled the river gently as farmers sowed millet along the valley terraces. ${decreeNote}`;
      }
      floodStain = Math.max(0, floodStain - 0.25);
    }
    dikes = clamp(dikes, 0, 100);
    morale = clamp(morale, 0, 100);
    frontier = clamp(frontier, 0, 100);
    corruption = clamp(corruption + (state.selectedDecree === "inspectors" ? 0 : 2), 0, 60);
    panic = clamp(panic, 0, 100);
    const avgStability = (dikes + morale + frontier) / 3;
    if (avgStability >= 70) mandate += 4;
    else if (avgStability < 45) mandate -= 6;
    if (morale < 35) mandate -= 5;
    if (corruption > 35) mandate -= 3;
    mandate = clamp(Math.round(mandate), 0, 100);
    const bronzeIncome = Math.max(22, Math.round(44 * (1 - corruption / 140) + (morale >= 60 ? 8 : 0)));
    const grainIncome = season === "Autumn" ? 54 : season === "Winter" ? 24 : 38;
    bronze = clamp(Math.round(bronze + bronzeIncome), 0, 320);
    grain = clamp(Math.round(grain + grainIncome), 0, 320);
    const mandateDelta = mandate - startMandate;
    state.mandate = mandate;
    state.lastMandateDelta = mandateDelta;
    state.bronze = bronze;
    state.grain = grain;
    state.dikes = dikes;
    state.morale = morale;
    state.frontier = frontier;
    state.corruption = corruption;
    state.panic = panic;
    state.floodStain = floodStain;
    state.seasonsSurvived += 1;
    state.score += Math.max(0, mandate * 10 + (dikeBreached ? 0 : 120));
    const fmt = (n) => n >= 0 ? `+${n}` : `${n}`;
    const deltas = [
      { label: "Mandate", value: fmt(mandateDelta), positive: mandateDelta >= 0 },
      { label: "Dikes", value: `${fmt(dikes - startDikes)}%`, positive: dikes >= startDikes },
      { label: "Morale", value: `${fmt(morale - startMorale)}%`, positive: morale >= startMorale },
      { label: "Frontier", value: `${fmt(frontier - startFrontier)}%`, positive: frontier >= startFrontier },
      { label: "Income", value: `+${bronzeIncome}B +${grainIncome}G`, positive: true }
    ];
    const report = {
      turn: state.turn,
      year: state.year,
      season,
      headline,
      narrative,
      hazard,
      dikeBreached,
      mandateDelta,
      deltas
    };
    state.lastReport = report;
    if (state.mandate <= 0) {
      state.screen = "gameover";
    } else if (!state.endless && state.turn >= TARGET_VICTORY_TURNS) {
      state.screen = "victory";
    } else {
      state.turn += 1;
      state.seasonIndex = (state.seasonIndex + 1) % 4;
      state.year = Math.floor((state.turn - 1) / 4) + 1;
      const nextFc = computeForecast(state.turn, state.seasonIndex, state.panic);
      state.forecast = nextFc.hazard;
      state.forecastLabel = nextFc.label;
      state.availableDecrees = pickDecreesForSeason(nextFc.hazard);
      state.selectedDecree = state.availableDecrees[0];
      trimAllocationsToBudget(state);
      state.screen = "chronicle";
    }
    return report;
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

  // src/audio.ts
  var GameAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.42,
        sfxVolume: 0.72,
        muteStorageKey: "mandate_river_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/zhou_court_bgm.mp3",
        bamboo_click: "assets/audio/bamboo_click.wav",
        seal_stamp: "assets/audio/seal_stamp.wav",
        bronze_chime: "assets/audio/bronze_chime.wav",
        mandate_gong: "assets/audio/mandate_gong.wav",
        flood_rush: "assets/audio/flood_rush.wav",
        drought_wind: "assets/audio/drought_wind.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 600 });
      }
    }
    playClick() {
      this.manager.playSfx("bamboo_click", { volume: 0.65, jitter: 0.06 });
    }
    playSeal() {
      this.manager.playSfx("seal_stamp", { volume: 0.8 });
    }
    playChime() {
      this.manager.playSfx("bronze_chime", { volume: 0.72 });
    }
    playGong() {
      this.manager.playSfx("mandate_gong", { volume: 0.78 });
    }
    playFlood() {
      this.manager.playSfx("flood_rush", { volume: 0.85 });
    }
    playDrought() {
      this.manager.playSfx("drought_wind", { volume: 0.7 });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/scenes/RiverWorldScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var RiverWorldScene = class extends import_phaser.default.Scene {
    bg;
    riverGraphics;
    weatherGraphics;
    stainGraphics;
    counselor;
    granary;
    frontier;
    dikes = [];
    labels = {};
    riverParticles = [];
    weatherDrops = [];
    inkTendrils = [];
    currentState = null;
    onPillarFocus = null;
    onReady = null;
    simTime = 0;
    floodPulse = 0;
    boundResize;
    constructor() {
      super({ key: "RiverWorldScene" });
    }
    setCallbacks(onPillarFocus, onReady) {
      this.onPillarFocus = onPillarFocus;
      this.onReady = onReady;
    }
    preload() {
      this.load.image("yellow_river_map", "assets/backgrounds/yellow_river_map.png");
      this.load.image("counselor_court", "assets/sprites/counselor_court.png");
      this.load.image("village_granary", "assets/sprites/village_granary.png");
      this.load.image("frontier_tower", "assets/sprites/frontier_tower.png");
      this.load.spritesheet("dike_states", "assets/sprites/dike_states_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
    }
    create() {
      this.simTime = 0;
      this.floodPulse = 0;
      this.dikes = [];
      this.labels = {};
      this.bg = this.add.image(0, 0, "yellow_river_map").setOrigin(0.5, 0.5).setDepth(0);
      this.riverGraphics = this.add.graphics().setDepth(2);
      for (let i = 0; i < 3; i++) {
        const dike = this.add.sprite(0, 0, "dike_states", 0).setOrigin(0.5, 0.65).setDepth(5).setInteractive({ useHandCursor: true });
        dike.on("pointerdown", () => this.onPillarFocus?.("flood"));
        this.dikes.push(dike);
      }
      this.granary = this.add.image(0, 0, "village_granary").setOrigin(0.5, 0.5).setDepth(6).setInteractive({ useHandCursor: true });
      this.granary.on("pointerdown", () => this.onPillarFocus?.("relief"));
      this.frontier = this.add.image(0, 0, "frontier_tower").setOrigin(0.5, 0.62).setDepth(6).setInteractive({ useHandCursor: true });
      this.frontier.on("pointerdown", () => this.onPillarFocus?.("frontier"));
      this.counselor = this.add.image(0, 0, "counselor_court").setOrigin(0.5, 0.65).setDepth(7);
      const labelStyle = {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#261e16",
        backgroundColor: "rgba(244, 234, 212, 0.86)",
        padding: { x: 6, y: 2 }
      };
      this.labels.dike = this.add.text(0, 0, "Yellow River Dikes", labelStyle).setOrigin(0.5, 0).setDepth(9);
      this.labels.granary = this.add.text(0, 0, "Loess Granaries", labelStyle).setOrigin(0.5, 0).setDepth(9);
      this.labels.frontier = this.add.text(0, 0, "Northern Pass", labelStyle).setOrigin(0.5, 0).setDepth(9);
      this.labels.court = this.add.text(0, 0, "Royal Zhou Court", labelStyle).setOrigin(0.5, 0).setDepth(9);
      this.weatherGraphics = this.add.graphics().setDepth(12);
      this.stainGraphics = this.add.graphics().setDepth(14);
      this.initParticles();
      this.layout(this.scale.width, this.scale.height);
      this.boundResize = (gameSize) => {
        this.layout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.boundResize);
      this.events.once("shutdown", () => {
        if (this.boundResize) {
          this.scale.off("resize", this.boundResize);
        }
      });
      if (this.currentState) {
        this.syncState(this.currentState, false);
      }
      this.onReady?.();
    }
    initParticles() {
      this.riverParticles = [];
      for (let i = 0; i < 42; i++) {
        this.riverParticles.push({
          t: (i / 42 + Math.random() * 0.03) % 1,
          lane: (Math.random() - 0.5) * 1.6,
          speed: 0.032 + Math.random() * 0.025,
          length: 18 + Math.random() * 28,
          alpha: 0.24 + Math.random() * 0.25
        });
      }
      this.weatherDrops = [];
      for (let i = 0; i < 56; i++) {
        this.weatherDrops.push({
          x: Math.random(),
          y: Math.random(),
          vx: -0.04 - Math.random() * 0.05,
          vy: 0.16 + Math.random() * 0.22,
          size: 1.5 + Math.random() * 2.5,
          alpha: 0.22 + Math.random() * 0.35
        });
      }
      this.inkTendrils = [];
      for (let i = 0; i < 28; i++) {
        this.inkTendrils.push({
          edge: i % 4,
          pos: (Math.floor(i / 4) + 0.5) / 7 + (Math.random() - 0.5) * 0.08,
          radius: 36 + Math.random() * 68,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    layout(width, height) {
      if (!this.bg || width <= 0 || height <= 0) return;
      const scaleX = width / 2048;
      const scaleY = height / 1024;
      const bgScale = Math.max(scaleX, scaleY);
      this.bg.setPosition(width * 0.5, height * 0.48).setScale(bgScale);
      const compact = height < 460;
      const baseUnit = Math.min(width, height) / 720;
      const spriteScale = import_phaser.default.Math.Clamp(baseUnit * (compact ? 0.92 : 1), 0.42, 1.15);
      const bandTop = compact ? 0.22 : 0.25;
      const bandMid = compact ? 0.4 : 0.45;
      const bandLow = compact ? 0.48 : 0.55;
      this.granary.setPosition(width * 0.19, height * (bandTop + 0.12)).setScale(0.36 * spriteScale);
      this.frontier.setPosition(width * 0.82, height * (bandTop + 0.07)).setScale(0.35 * spriteScale);
      this.counselor.setPosition(width * 0.48, height * bandLow).setScale(0.33 * spriteScale);
      const dikeCoords = [
        { x: 0.34, y: bandMid - 0.02 },
        { x: 0.56, y: bandMid - 0.05 },
        { x: 0.7, y: bandMid + 0.01 }
      ];
      this.dikes.forEach((dike, idx) => {
        const pt = dikeCoords[idx];
        dike.setPosition(width * pt.x, height * pt.y).setScale(0.24 * spriteScale);
      });
      const showLabels = height >= 410;
      const fontSize = width < 860 ? "11px" : "13px";
      const setLabel = (lbl, x, y) => {
        if (!lbl) return;
        lbl.setVisible(showLabels).setFontSize(fontSize).setPosition(x, y);
      };
      setLabel(this.labels.granary, this.granary.x, this.granary.y + 42 * spriteScale);
      setLabel(this.labels.frontier, this.frontier.x, this.frontier.y + 46 * spriteScale);
      setLabel(this.labels.dike, this.dikes[1].x, this.dikes[1].y + 34 * spriteScale);
      setLabel(this.labels.court, this.counselor.x, this.counselor.y + 46 * spriteScale);
    }
    syncState(state, animateEvent = false) {
      this.currentState = state;
      if (!this.dikes.length) return;
      const breached = Boolean(state.lastReport?.dikeBreached) || state.dikes < 30;
      const frameIndex = breached ? 2 : state.dikes < 55 ? 1 : 0;
      this.dikes.forEach((dike, idx) => {
        const f = idx === 1 ? frameIndex : Math.min(frameIndex, state.dikes < 42 ? 2 : frameIndex);
        dike.setFrame(f);
      });
      const showLabels = this.scale.height >= 410 && state.screen !== "title";
      this.labels.dike?.setVisible(showLabels);
      this.labels.granary?.setVisible(showLabels);
      this.labels.frontier?.setVisible(showLabels);
      this.labels.court?.setVisible(showLabels);
      if (this.labels.dike) {
        this.labels.dike.setText(`River Dikes \u2022 ${state.dikes}%`);
      }
      if (this.labels.granary) {
        this.labels.granary.setText(`Granaries \u2022 ${state.morale}%`);
      }
      if (this.labels.frontier) {
        this.labels.frontier.setText(`Frontier Pass \u2022 ${state.frontier}%`);
      }
      if (state.morale < 40) {
        this.granary.setTint(14264203);
      } else {
        this.granary.clearTint();
      }
      if (state.frontier < 45) {
        this.frontier.setTint(14261132);
      } else {
        this.frontier.clearTint();
      }
      if (animateEvent && breached) {
        this.floodPulse = 1;
        this.cameras.main.shake(380, 45e-4);
      } else if (animateEvent) {
        this.cameras.main.flash(220, 245, 232, 200, false);
      }
    }
    getCounselorPosition() {
      return {
        x: Math.round(this.counselor?.x ?? 0),
        y: Math.round(this.counselor?.y ?? 0)
      };
    }
    stepSimulation(dtSec) {
      this.simTime += dtSec;
      if (this.floodPulse > 0) {
        this.floodPulse = Math.max(0, this.floodPulse - dtSec * 0.45);
      }
      this.drawRiverCurrents(dtSec);
      this.drawWeather(dtSec);
      this.drawInkStains();
    }
    update(_time, delta) {
      const dtSec = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dtSec);
    }
    riverCenterY(t, height) {
      const base = height * 0.5;
      const wave = Math.sin(t * Math.PI * 3.1 - 0.5) * height * 0.055;
      return base + wave;
    }
    drawRiverCurrents(dtSec) {
      const w = this.scale.width;
      const h = this.scale.height;
      if (!this.riverGraphics || w <= 0 || h <= 0) return;
      this.riverGraphics.clear();
      const season = this.currentState ? getSeasonName(this.currentState.seasonIndex) : "Spring";
      const stain = this.currentState?.floodStain ?? 0;
      const isSurging = season === "Summer" || stain > 0.35;
      const speedMul = isSurging ? 2.1 : season === "Winter" ? 0.55 : 1;
      const strokeColor = stain > 0.35 ? 1910315 : season === "Summer" ? 7296818 : 10255171;
      for (const p of this.riverParticles) {
        p.t = (p.t + p.speed * speedMul * dtSec) % 1;
        const x1 = p.t * w;
        const y1 = this.riverCenterY(p.t, h) + p.lane * (h * 0.026);
        const t2 = Math.min(1, p.t + p.length / Math.max(w, 600));
        const x2 = t2 * w;
        const y2 = this.riverCenterY(t2, h) + p.lane * (h * 0.026);
        this.riverGraphics.lineStyle(
          isSurging ? 2.4 : 1.6,
          strokeColor,
          p.alpha * (isSurging ? 1.25 : 0.85)
        );
        this.riverGraphics.beginPath();
        this.riverGraphics.moveTo(x1, y1);
        this.riverGraphics.lineTo(x2, y2);
        this.riverGraphics.strokePath();
      }
      if (this.counselor) {
        const baseX = this.counselor.x + 12;
        const baseY = this.counselor.y - 16;
        for (let i = 0; i < 4; i++) {
          const phase = (this.simTime * 0.45 + i * 0.25) % 1;
          const wx = baseX + Math.sin(this.simTime * 2.1 + i * 1.7) * (5 + phase * 10);
          const wy = baseY - phase * 42;
          const alpha = (1 - phase) * 0.28;
          this.riverGraphics.fillStyle(4932667, alpha);
          this.riverGraphics.fillCircle(wx, wy, 2.2 + phase * 4.2);
        }
      }
    }
    drawWeather(dtSec) {
      const w = this.scale.width;
      const h = this.scale.height;
      if (!this.weatherGraphics || w <= 0 || h <= 0) return;
      this.weatherGraphics.clear();
      const season = this.currentState ? getSeasonName(this.currentState.seasonIndex) : "Spring";
      for (const d of this.weatherDrops) {
        const speedMul = season === "Summer" ? 2.4 : season === "Winter" ? 0.45 : 0.65;
        d.x = (d.x + d.vx * speedMul * dtSec + 1) % 1;
        d.y = (d.y + d.vy * speedMul * dtSec) % 1;
        const px = d.x * w;
        const py = d.y * h;
        if (season === "Summer") {
          this.weatherGraphics.lineStyle(1.3, 2503224, d.alpha * 0.85);
          this.weatherGraphics.beginPath();
          this.weatherGraphics.moveTo(px, py);
          this.weatherGraphics.lineTo(px - 7, py + 16);
          this.weatherGraphics.strokePath();
        } else if (season === "Autumn") {
          this.weatherGraphics.fillStyle(11893806, d.alpha * 0.85);
          this.weatherGraphics.fillEllipse(px, py, d.size * 2.2, d.size);
        } else if (season === "Winter") {
          this.weatherGraphics.fillStyle(16381419, d.alpha * 0.95);
          this.weatherGraphics.fillCircle(px, py, d.size * 0.9);
        } else {
          this.weatherGraphics.fillStyle(14197661, d.alpha * 0.65);
          this.weatherGraphics.fillCircle(px, py, d.size * 0.85);
        }
      }
    }
    drawInkStains() {
      const w = this.scale.width;
      const h = this.scale.height;
      if (!this.stainGraphics || w <= 0 || h <= 0) return;
      this.stainGraphics.clear();
      const stain = Math.min(1, (this.currentState?.floodStain ?? 0) + this.floodPulse * 0.35);
      if (stain <= 0.02) return;
      for (const t of this.inkTendrils) {
        const wobble = 1 + Math.sin(this.simTime * 1.4 + t.phase) * 0.1;
        const r = t.radius * (0.45 + stain * 0.95) * wobble;
        let cx = 0;
        let cy = 0;
        if (t.edge === 0) {
          cx = t.pos * w;
          cy = -r * 0.25;
        } else if (t.edge === 1) {
          cx = w + r * 0.25;
          cy = t.pos * h;
        } else if (t.edge === 2) {
          cx = t.pos * w;
          cy = h + r * 0.25;
        } else {
          cx = -r * 0.25;
          cy = t.pos * h;
        }
        this.stainGraphics.fillStyle(1317406, stain * 0.24);
        this.stainGraphics.fillCircle(cx, cy, r);
        this.stainGraphics.fillStyle(2041902, stain * 0.16);
        this.stainGraphics.fillCircle(cx, cy, r * 1.38);
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    callbacks;
    topBar = document.getElementById("top-bar");
    ledgerDock = document.getElementById("ledger-dock");
    titleOverlay = document.getElementById("title-overlay");
    modalOverlay = document.getElementById("modal-overlay");
    inkStainOverlay = document.getElementById("ink-stain-overlay");
    seasonSeal = document.getElementById("season-seal");
    seasonTitle = document.getElementById("season-title");
    forecastTag = document.getElementById("forecast-tag");
    mandateValue = document.getElementById("mandate-value");
    mandateDelta = document.getElementById("mandate-delta");
    mandateBarFill = document.getElementById("mandate-bar-fill");
    bronzeTotal = document.getElementById("bronze-total");
    bronzeRemain = document.getElementById("bronze-remain");
    grainTotal = document.getElementById("grain-total");
    grainRemain = document.getElementById("grain-remain");
    statDikes = document.getElementById("stat-dikes");
    barDikes = document.getElementById("bar-dikes");
    allocFlood = document.getElementById("alloc-flood");
    costFlood = document.getElementById("cost-flood");
    statFrontier = document.getElementById("stat-frontier");
    barFrontier = document.getElementById("bar-frontier");
    allocFrontier = document.getElementById("alloc-frontier");
    costFrontier = document.getElementById("cost-frontier");
    statMorale = document.getElementById("stat-morale");
    barMorale = document.getElementById("bar-morale");
    allocRelief = document.getElementById("alloc-relief");
    costRelief = document.getElementById("cost-relief");
    decreesContainer = document.getElementById("decrees-container");
    sealBtn = document.getElementById("seal-season-btn");
    sealSub = document.getElementById("seal-sub");
    startBtn = document.getElementById("start-btn");
    continueBtn = document.getElementById("continue-btn");
    titleRecord = document.getElementById("title-record");
    muteBtn = document.getElementById("mute-btn");
    helpBtn = document.getElementById("help-btn");
    modalKicker = document.getElementById("modal-kicker");
    modalTitle = document.getElementById("modal-title");
    modalBody = document.getElementById("modal-body");
    modalDeltas = document.getElementById("modal-deltas");
    modalFooter = document.getElementById("modal-footer");
    guideOpen = false;
    lastRenderedState = null;
    records = { bestScore: 0, goldenAges: 0, longestReign: 0 };
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.bindEvents();
    }
    bindEvents() {
      this.startBtn.addEventListener("click", () => this.callbacks.onStartNew());
      this.continueBtn.addEventListener("click", () => this.callbacks.onContinue());
      this.sealBtn.addEventListener("click", () => this.callbacks.onSealSeason());
      this.muteBtn.addEventListener("click", () => {
        const muted = this.callbacks.onToggleMute();
        this.muteBtn.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.helpBtn.addEventListener("click", () => {
        this.openGuideModal();
      });
      document.querySelectorAll(".step-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pillar = btn.dataset.pillar;
          const dir = Number(btn.dataset.dir);
          if (pillar && Number.isFinite(dir)) {
            this.callbacks.onAdjustPillar(pillar, dir);
          }
        });
      });
    }
    setMuteLabel(muted) {
      this.muteBtn.textContent = muted ? "Sound: Off" : "Sound: On";
    }
    setRecords(records, hasSavedRun) {
      this.records = records;
      this.continueBtn.classList.toggle("hidden", !hasSavedRun);
      if (records.bestScore > 0) {
        this.titleRecord.textContent = `Best Mandate Score: ${records.bestScore} \u2022 Golden Ages: ${records.goldenAges}`;
      } else {
        this.titleRecord.textContent = "Preserve the Mandate across 12 Seasons to reach a Golden Age.";
      }
    }
    focusPillar(pillar) {
      const slips = document.querySelectorAll(".pillar-slip");
      slips.forEach((s) => s.classList.remove("focused"));
      const target = document.getElementById(`slip-${pillar}`);
      if (target) {
        target.classList.add("focused");
        window.setTimeout(() => target.classList.remove("focused"), 1400);
      }
    }
    render(state) {
      this.lastRenderedState = state;
      const season = getSeasonName(state.seasonIndex);
      this.inkStainOverlay.style.opacity = String(Math.max(0, Math.min(0.95, state.floodStain)));
      const onTitle = state.screen === "title";
      const hasModal = this.guideOpen || state.screen === "chronicle" || state.screen === "victory" || state.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !onTitle);
      this.topBar.classList.toggle("hidden", onTitle || hasModal);
      this.ledgerDock.classList.toggle("hidden", onTitle || hasModal);
      if (onTitle) {
        this.modalOverlay.classList.add("hidden");
        this.guideOpen = false;
        return;
      }
      this.seasonSeal.textContent = `Y${state.year}`;
      this.seasonTitle.textContent = `Year ${state.year} \u2022 ${season} (${state.turn}/${state.endless ? "\u221E" : TARGET_VICTORY_TURNS})`;
      this.forecastTag.textContent = `Forecast: ${state.forecastLabel}`;
      const isCalm = state.forecast === "river_thaw" || state.forecast === "golden_harvest";
      this.forecastTag.classList.toggle("calm", isCalm);
      this.mandateValue.textContent = `${state.mandate}`;
      this.mandateBarFill.style.width = `${state.mandate}%`;
      if (state.lastMandateDelta === 0) {
        this.mandateDelta.textContent = "Balanced";
        this.mandateDelta.className = "pos";
      } else if (state.lastMandateDelta > 0) {
        this.mandateDelta.textContent = `+${state.lastMandateDelta}`;
        this.mandateDelta.className = "pos";
      } else {
        this.mandateDelta.textContent = `${state.lastMandateDelta}`;
        this.mandateDelta.className = "neg";
      }
      const costs = getTotalCosts(state.allocations, state.selectedDecree);
      const remBronze = state.bronze - costs.bronze;
      const remGrain = state.grain - costs.grain;
      this.bronzeTotal.textContent = `${state.bronze}`;
      this.bronzeRemain.textContent = `${remBronze} left`;
      this.bronzeRemain.classList.toggle("low", remBronze < 15);
      this.grainTotal.textContent = `${state.grain}`;
      this.grainRemain.textContent = `${remGrain} left`;
      this.grainRemain.classList.toggle("low", remGrain < 15);
      this.renderMeter(this.statDikes, this.barDikes, `Dikes ${state.dikes}%`, state.dikes);
      this.renderMeter(this.statFrontier, this.barFrontier, `Pass ${state.frontier}%`, state.frontier);
      this.renderMeter(this.statMorale, this.barMorale, `Morale ${state.morale}%`, state.morale);
      this.allocFlood.textContent = `Tier ${state.allocations.flood}`;
      this.costFlood.textContent = `${state.allocations.flood * PILLAR_COSTS.flood.bronzePerTier}B \u2022 ${state.allocations.flood * PILLAR_COSTS.flood.grainPerTier}G`;
      this.allocFrontier.textContent = `Tier ${state.allocations.frontier}`;
      this.costFrontier.textContent = `${state.allocations.frontier * PILLAR_COSTS.frontier.bronzePerTier}B \u2022 ${state.allocations.frontier * PILLAR_COSTS.frontier.grainPerTier}G`;
      this.allocRelief.textContent = `Tier ${state.allocations.relief}`;
      this.costRelief.textContent = `${state.allocations.relief * PILLAR_COSTS.relief.bronzePerTier}B \u2022 ${state.allocations.relief * PILLAR_COSTS.relief.grainPerTier}G`;
      document.querySelectorAll(".step-btn").forEach((btn) => {
        const pillar = btn.dataset.pillar;
        const dir = Number(btn.dataset.dir);
        const cur = state.allocations[pillar];
        if (dir < 0) {
          btn.disabled = cur <= 0;
        } else {
          const nextAlloc = { ...state.allocations, [pillar]: cur + 1 };
          btn.disabled = cur >= 3 || !canAfford(state, nextAlloc, state.selectedDecree);
        }
      });
      this.decreesContainer.innerHTML = "";
      for (const decId of state.availableDecrees) {
        const def = DECREES[decId];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `decree-btn${state.selectedDecree === decId ? " selected" : ""}`;
        btn.innerHTML = `<span class="decree-name">${def.name}</span><span class="decree-desc">${def.shortDesc}</span>`;
        btn.addEventListener("click", () => this.callbacks.onSelectDecree(decId));
        this.decreesContainer.appendChild(btn);
      }
      this.sealSub.textContent = `End ${season}`;
      if (this.guideOpen) {
        return;
      }
      if (state.screen === "chronicle" && state.lastReport) {
        this.showChronicleModal(state.lastReport);
      } else if (state.screen === "victory") {
        this.showEndModal(state, true);
      } else if (state.screen === "gameover") {
        this.showEndModal(state, false);
      } else {
        this.modalOverlay.classList.add("hidden");
      }
    }
    renderMeter(labelEl, barEl, text, val) {
      labelEl.textContent = text;
      barEl.style.width = `${val}%`;
      const cls = val < 40 ? "danger" : val < 58 ? "warn" : "";
      labelEl.className = `pillar-stat ${cls}`.trim();
      barEl.className = `mini-meter-fill ${cls}`.trim();
    }
    showChronicleModal(report) {
      this.modalKicker.textContent = `Year ${report.year} \u2022 ${report.season} Chronicle`;
      this.modalKicker.className = `chronicle-kicker${report.mandateDelta >= 0 && !report.dikeBreached ? " triumph" : ""}`;
      this.modalTitle.textContent = report.headline;
      this.modalBody.textContent = report.narrative;
      this.modalDeltas.innerHTML = "";
      for (const d of report.deltas) {
        const pill = document.createElement("span");
        pill.className = `delta-pill ${d.positive ? "pos" : "neg"}`;
        pill.textContent = `${d.label}: ${d.value}`;
        this.modalDeltas.appendChild(pill);
      }
      this.modalFooter.innerHTML = "";
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "primary-seal-btn";
      nextBtn.textContent = "Next Season";
      nextBtn.addEventListener("click", () => this.callbacks.onDismissChronicle());
      this.modalFooter.appendChild(nextBtn);
      this.modalOverlay.classList.remove("hidden");
    }
    showEndModal(state, victory) {
      this.modalKicker.textContent = victory ? "Golden Age of Zhou Secured" : "The Mandate of Heaven Has Passed";
      this.modalKicker.className = `chronicle-kicker${victory ? " triumph" : ""}`;
      this.modalTitle.textContent = victory ? "Dynastic Triumph Along the Yellow River" : "Rival States Claim the Mandate";
      this.modalBody.textContent = victory ? `Through three full years of monsoons, droughts, and border vigilance, your wise stewardship kept the dikes unbroken and the people loyal. Scribes carve your name onto bronze ritual vessels.` : `After ${state.seasonsSurvived} seasons, floods, hunger, and frontier strife eroded confidence in Zhou rule. Rival dukes proclaim a new dynasty as the Yellow River flows on.`;
      this.modalDeltas.innerHTML = "";
      const summary = [
        { label: "Final Mandate", value: `${state.mandate}/100`, positive: victory },
        { label: "Seasons Ruled", value: `${state.seasonsSurvived}`, positive: true },
        { label: "Dike Breaches", value: `${state.breachesSuffered}`, positive: state.breachesSuffered === 0 },
        { label: "Score", value: `${state.score}`, positive: true },
        { label: "Best Score", value: `${Math.max(this.records.bestScore, state.score)}`, positive: true }
      ];
      for (const item of summary) {
        const pill = document.createElement("span");
        pill.className = `delta-pill ${item.positive ? "pos" : "neg"}`;
        pill.textContent = `${item.label}: ${item.value}`;
        this.modalDeltas.appendChild(pill);
      }
      this.modalFooter.innerHTML = "";
      if (victory) {
        const endlessBtn = document.createElement("button");
        endlessBtn.type = "button";
        endlessBtn.className = "secondary-btn";
        endlessBtn.textContent = "Continue Endless Reign";
        endlessBtn.addEventListener("click", () => this.callbacks.onContinueEndless());
        this.modalFooter.appendChild(endlessBtn);
      }
      const restartBtn = document.createElement("button");
      restartBtn.type = "button";
      restartBtn.className = "primary-seal-btn";
      restartBtn.textContent = "Begin New Reign";
      restartBtn.addEventListener("click", () => this.callbacks.onStartNew());
      this.modalFooter.appendChild(restartBtn);
      this.modalOverlay.classList.remove("hidden");
    }
    openGuideModal() {
      this.guideOpen = true;
      this.topBar.classList.add("hidden");
      this.ledgerDock.classList.add("hidden");
      this.modalKicker.textContent = "Royal Counselor Guide";
      this.modalKicker.className = "chronicle-kicker triumph";
      this.modalTitle.textContent = "Preserving the Mandate of Heaven";
      this.modalBody.textContent = "Each season, invest Treasury Bronze and Granary Grain across Flood Control, Frontier Defense, and Famine Relief, then select one Royal Decree and press Issue Royal Seal. Summer Monsoons test Dike Integrity (breaches stain the map in dark ink!), Autumn Droughts demand Famine Relief, and Winter invites Rival States at the Northern Pass.";
      this.modalDeltas.innerHTML = "";
      const tips = [
        "Flood Control: Protects against Summer Monsoons",
        "Frontier Defense: Stops Winter Rival Raids",
        "Famine Relief: Prevents Drought Rebellion",
        "Water Spirit Panic: Calm with Bronze River Rite"
      ];
      for (const t of tips) {
        const pill = document.createElement("span");
        pill.className = "delta-pill pos";
        pill.textContent = t;
        this.modalDeltas.appendChild(pill);
      }
      this.modalFooter.innerHTML = "";
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "primary-seal-btn";
      closeBtn.textContent = "Return to Court";
      closeBtn.addEventListener("click", () => {
        this.guideOpen = false;
        this.modalOverlay.classList.add("hidden");
        if (this.lastRenderedState) {
          this.render(this.lastRenderedState);
        }
      });
      this.modalFooter.appendChild(closeBtn);
      this.modalOverlay.classList.remove("hidden");
    }
  };

  // src/main.ts
  var SAVE_KEY = "mandate_river_run_v1";
  var RECORDS_KEY = "mandate_river_records_v1";
  var DEFAULT_RECORDS = {
    bestScore: 0,
    goldenAges: 0,
    longestReign: 0
  };
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new GameAudio();
    void audio.init();
    let state = createInitialRunState();
    let savedRun = null;
    let records = { ...DEFAULT_RECORDS };
    let isPaused = false;
    const worldScene = new RiverWorldScene();
    const persistRecords = () => {
      records.bestScore = Math.max(records.bestScore, state.score);
      records.longestReign = Math.max(records.longestReign, state.seasonsSurvived);
      void saveState(RECORDS_KEY, records);
    };
    const persistActiveRun = () => {
      if (state.screen === "playing" || state.screen === "chronicle") {
        void saveState(SAVE_KEY, state);
      } else if (state.screen === "gameover") {
        void deleteState(SAVE_KEY);
      }
    };
    const syncAll = (animateEvent = false) => {
      hud.render(state);
      worldScene.syncState(state, animateEvent);
      syncWindowHandle();
    };
    const startNewRun = () => {
      audio.unlockAndStartBgm();
      audio.playGong();
      void deleteState(SAVE_KEY);
      savedRun = null;
      state = createInitialRunState();
      state.screen = "playing";
      hud.setRecords(records, false);
      syncAll(false);
      persistActiveRun();
    };
    const continueSavedRun = () => {
      audio.unlockAndStartBgm();
      audio.playChime();
      if (savedRun) {
        state = savedRun;
        state.screen = "playing";
      } else {
        state = createInitialRunState();
        state.screen = "playing";
      }
      syncAll(false);
    };
    const adjustPillar = (pillar, delta) => {
      if (state.screen !== "playing") return;
      audio.unlockAndStartBgm();
      const nextVal = Math.max(0, Math.min(3, state.allocations[pillar] + delta));
      const nextAlloc = { ...state.allocations, [pillar]: nextVal };
      if (nextVal !== state.allocations[pillar] && canAfford(state, nextAlloc, state.selectedDecree)) {
        state.allocations = nextAlloc;
        audio.playClick();
        syncAll(false);
      }
    };
    const selectDecree = (decreeId) => {
      if (state.screen !== "playing") return;
      audio.unlockAndStartBgm();
      state.selectedDecree = decreeId;
      trimAllocationsToBudget(state);
      audio.playClick();
      syncAll(false);
    };
    const sealSeason = () => {
      if (state.screen !== "playing") return;
      audio.unlockAndStartBgm();
      audio.playSeal();
      const report = resolveSeason(state);
      const nextScreen = state.screen;
      if (report.dikeBreached) {
        audio.playFlood();
      } else if (report.hazard === "drought") {
        audio.playDrought();
      } else if (nextScreen === "victory" || nextScreen === "gameover" || Math.abs(report.mandateDelta) >= 8) {
        audio.playGong();
      } else {
        audio.playChime();
      }
      if (nextScreen === "victory") {
        records.goldenAges += 1;
      }
      persistRecords();
      persistActiveRun();
      syncAll(true);
    };
    const dismissChronicle = () => {
      if (state.screen !== "chronicle") return;
      audio.unlockAndStartBgm();
      audio.playClick();
      state.screen = "playing";
      persistActiveRun();
      syncAll(false);
    };
    const continueEndless = () => {
      if (state.screen !== "victory") return;
      audio.unlockAndStartBgm();
      audio.playGong();
      state.endless = true;
      state.turn += 1;
      state.seasonIndex = (state.seasonIndex + 1) % 4;
      state.year = Math.floor((state.turn - 1) / 4) + 1;
      state.screen = "playing";
      persistActiveRun();
      syncAll(false);
    };
    const hud = new HudController({
      onStartNew: startNewRun,
      onContinue: continueSavedRun,
      onAdjustPillar: adjustPillar,
      onSelectDecree: selectDecree,
      onSealSeason: sealSeason,
      onDismissChronicle: dismissChronicle,
      onContinueEndless: continueEndless,
      onToggleMute: () => audio.toggleMute()
    });
    hud.setMuteLabel(audio.isMuted());
    worldScene.setCallbacks(
      (pillar) => {
        audio.unlockAndStartBgm();
        audio.playClick();
        hud.focusPillar(pillar);
      },
      () => {
        syncAll(false);
      }
    );
    const [rawRecords, rawSave] = await Promise.all([
      loadState(RECORDS_KEY, DEFAULT_RECORDS),
      loadState(SAVE_KEY, null)
    ]);
    if (rawRecords && typeof rawRecords === "object") {
      records = {
        bestScore: Number.isFinite(rawRecords.bestScore) ? Number(rawRecords.bestScore) : 0,
        goldenAges: Number.isFinite(rawRecords.goldenAges) ? Number(rawRecords.goldenAges) : 0,
        longestReign: Number.isFinite(rawRecords.longestReign) ? Number(rawRecords.longestReign) : 0
      };
    }
    savedRun = hydrateRunState(rawSave);
    hud.setRecords(records, Boolean(savedRun));
    registerAutoSave(
      () => {
        const payload = {
          [RECORDS_KEY]: records
        };
        if (state.screen === "playing" || state.screen === "chronicle") {
          payload[SAVE_KEY] = state;
        }
        return payload;
      },
      { intervalMs: 12e3 }
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#e9dcc0",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scene: [worldScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      if (e.code === "Enter" || e.code === "Space") {
        if (state.screen === "title") {
          e.preventDefault();
          startNewRun();
        } else if (state.screen === "playing") {
          e.preventDefault();
          sealSeason();
        } else if (state.screen === "chronicle") {
          e.preventDefault();
          dismissChronicle();
        }
      } else if (state.screen === "playing") {
        if (e.key === "1") selectDecree(state.availableDecrees[0]);
        else if (e.key === "2" && state.availableDecrees[1]) selectDecree(state.availableDecrees[1]);
        else if (e.key === "3" && state.availableDecrees[2]) selectDecree(state.availableDecrees[2]);
      }
    });
    let prevConfirm = false;
    window.setInterval(() => {
      const pads = navigator.getGamepads?.();
      const pad = pads?.[0];
      const confirmPressed = Boolean(pad?.buttons?.[0]?.pressed);
      if (confirmPressed && !prevConfirm) {
        if (state.screen === "title") startNewRun();
        else if (state.screen === "playing") sealSeason();
        else if (state.screen === "chronicle") dismissChronicle();
      }
      prevConfirm = confirmPressed;
    }, 100);
    const syncWindowHandle = () => {
      const mappedScreen = state.screen === "chronicle" ? "playing" : state.screen === "victory" ? "gameover" : state.screen;
      window.game = {
        state: {
          screen: mappedScreen,
          score: state.score,
          lives: state.mandate,
          mandate: state.mandate,
          turn: state.turn,
          year: state.year,
          season: getSeasonName(state.seasonIndex),
          bronze: state.bronze,
          grain: state.grain,
          dikes: state.dikes,
          morale: state.morale,
          frontier: state.frontier,
          floodStain: state.floodStain,
          player: worldScene.getCounselorPosition()
        },
        sim(seconds) {
          const steps = Math.max(1, Math.round(seconds * 30));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            worldScene.stepSimulation(dt);
          }
        },
        pause() {
          isPaused = true;
          game.loop.sleep();
        },
        resume() {
          if (isPaused) {
            isPaused = false;
            game.loop.wake();
          }
        },
        startNewRun,
        resolveTurn: sealSeason
      };
    };
    syncAll(false);
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUtsS1V2dy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9SaXZlcldvcmxkU2NlbmUudHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgZGVsZXRlU3RhdGUsXG4gIGxvYWRTdGF0ZSxcbiAgcmVnaXN0ZXJBdXRvU2F2ZSxcbiAgc2F2ZVN0YXRlLFxufSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7XG4gIERlY3JlZUlkLFxuICBMaWZldGltZVJlY29yZHMsXG4gIFBpbGxhcklkLFxuICBSdW5TdGF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQge1xuICBjYW5BZmZvcmQsXG4gIGNyZWF0ZUluaXRpYWxSdW5TdGF0ZSxcbiAgZ2V0U2Vhc29uTmFtZSxcbiAgaHlkcmF0ZVJ1blN0YXRlLFxuICByZXNvbHZlU2Vhc29uLFxuICB0cmltQWxsb2NhdGlvbnNUb0J1ZGdldCxcbn0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgUml2ZXJXb3JsZFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvUml2ZXJXb3JsZFNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdtYW5kYXRlX3JpdmVyX3J1bl92MSc7XG5jb25zdCBSRUNPUkRTX0tFWSA9ICdtYW5kYXRlX3JpdmVyX3JlY29yZHNfdjEnO1xuXG5jb25zdCBERUZBVUxUX1JFQ09SRFM6IExpZmV0aW1lUmVjb3JkcyA9IHtcbiAgYmVzdFNjb3JlOiAwLFxuICBnb2xkZW5BZ2VzOiAwLFxuICBsb25nZXN0UmVpZ246IDAsXG59O1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFByb2NlZWQgY2xlYW5seSBldmVuIGlmIGZvbnRzLnJlYWR5IGlzIHVuc3VwcG9ydGVkXG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5pbml0KCk7XG5cbiAgbGV0IHN0YXRlOiBSdW5TdGF0ZSA9IGNyZWF0ZUluaXRpYWxSdW5TdGF0ZSgpO1xuICBsZXQgc2F2ZWRSdW46IFJ1blN0YXRlIHwgbnVsbCA9IG51bGw7XG4gIGxldCByZWNvcmRzOiBMaWZldGltZVJlY29yZHMgPSB7IC4uLkRFRkFVTFRfUkVDT1JEUyB9O1xuICBsZXQgaXNQYXVzZWQgPSBmYWxzZTtcblxuICBjb25zdCB3b3JsZFNjZW5lID0gbmV3IFJpdmVyV29ybGRTY2VuZSgpO1xuXG4gIGNvbnN0IHBlcnNpc3RSZWNvcmRzID0gKCkgPT4ge1xuICAgIHJlY29yZHMuYmVzdFNjb3JlID0gTWF0aC5tYXgocmVjb3Jkcy5iZXN0U2NvcmUsIHN0YXRlLnNjb3JlKTtcbiAgICByZWNvcmRzLmxvbmdlc3RSZWlnbiA9IE1hdGgubWF4KHJlY29yZHMubG9uZ2VzdFJlaWduLCBzdGF0ZS5zZWFzb25zU3Vydml2ZWQpO1xuICAgIHZvaWQgc2F2ZVN0YXRlKFJFQ09SRFNfS0VZLCByZWNvcmRzKTtcbiAgfTtcblxuICBjb25zdCBwZXJzaXN0QWN0aXZlUnVuID0gKCkgPT4ge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyB8fCBzdGF0ZS5zY3JlZW4gPT09ICdjaHJvbmljbGUnKSB7XG4gICAgICB2b2lkIHNhdmVTdGF0ZShTQVZFX0tFWSwgc3RhdGUpO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB2b2lkIGRlbGV0ZVN0YXRlKFNBVkVfS0VZKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3Qgc3luY0FsbCA9IChhbmltYXRlRXZlbnQgPSBmYWxzZSkgPT4ge1xuICAgIGh1ZC5yZW5kZXIoc3RhdGUpO1xuICAgIHdvcmxkU2NlbmUuc3luY1N0YXRlKHN0YXRlLCBhbmltYXRlRXZlbnQpO1xuICAgIHN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgfTtcblxuICBjb25zdCBzdGFydE5ld1J1biA9ICgpID0+IHtcbiAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGF1ZGlvLnBsYXlHb25nKCk7XG4gICAgdm9pZCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG4gICAgc2F2ZWRSdW4gPSBudWxsO1xuICAgIHN0YXRlID0gY3JlYXRlSW5pdGlhbFJ1blN0YXRlKCk7XG4gICAgc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIGh1ZC5zZXRSZWNvcmRzKHJlY29yZHMsIGZhbHNlKTtcbiAgICBzeW5jQWxsKGZhbHNlKTtcbiAgICBwZXJzaXN0QWN0aXZlUnVuKCk7XG4gIH07XG5cbiAgY29uc3QgY29udGludWVTYXZlZFJ1biA9ICgpID0+IHtcbiAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGF1ZGlvLnBsYXlDaGltZSgpO1xuICAgIGlmIChzYXZlZFJ1bikge1xuICAgICAgc3RhdGUgPSBzYXZlZFJ1bjtcbiAgICAgIHN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB9IGVsc2Uge1xuICAgICAgc3RhdGUgPSBjcmVhdGVJbml0aWFsUnVuU3RhdGUoKTtcbiAgICAgIHN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB9XG4gICAgc3luY0FsbChmYWxzZSk7XG4gIH07XG5cbiAgY29uc3QgYWRqdXN0UGlsbGFyID0gKHBpbGxhcjogUGlsbGFySWQsIGRlbHRhOiBudW1iZXIpID0+IHtcbiAgICBpZiAoc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGNvbnN0IG5leHRWYWwgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigzLCBzdGF0ZS5hbGxvY2F0aW9uc1twaWxsYXJdICsgZGVsdGEpKTtcbiAgICBjb25zdCBuZXh0QWxsb2MgPSB7IC4uLnN0YXRlLmFsbG9jYXRpb25zLCBbcGlsbGFyXTogbmV4dFZhbCB9O1xuICAgIGlmIChuZXh0VmFsICE9PSBzdGF0ZS5hbGxvY2F0aW9uc1twaWxsYXJdICYmIGNhbkFmZm9yZChzdGF0ZSwgbmV4dEFsbG9jLCBzdGF0ZS5zZWxlY3RlZERlY3JlZSkpIHtcbiAgICAgIHN0YXRlLmFsbG9jYXRpb25zID0gbmV4dEFsbG9jO1xuICAgICAgYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICBzeW5jQWxsKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3Qgc2VsZWN0RGVjcmVlID0gKGRlY3JlZUlkOiBEZWNyZWVJZCkgPT4ge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgc3RhdGUuc2VsZWN0ZWREZWNyZWUgPSBkZWNyZWVJZDtcbiAgICB0cmltQWxsb2NhdGlvbnNUb0J1ZGdldChzdGF0ZSk7XG4gICAgYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgc3luY0FsbChmYWxzZSk7XG4gIH07XG5cbiAgY29uc3Qgc2VhbFNlYXNvbiA9ICgpID0+IHtcbiAgICBpZiAoc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGF1ZGlvLnBsYXlTZWFsKCk7XG5cbiAgICBjb25zdCByZXBvcnQgPSByZXNvbHZlU2Vhc29uKHN0YXRlKTtcbiAgICBjb25zdCBuZXh0U2NyZWVuID0gc3RhdGUuc2NyZWVuIGFzIHN0cmluZztcblxuICAgIGlmIChyZXBvcnQuZGlrZUJyZWFjaGVkKSB7XG4gICAgICBhdWRpby5wbGF5Rmxvb2QoKTtcbiAgICB9IGVsc2UgaWYgKHJlcG9ydC5oYXphcmQgPT09ICdkcm91Z2h0Jykge1xuICAgICAgYXVkaW8ucGxheURyb3VnaHQoKTtcbiAgICB9IGVsc2UgaWYgKG5leHRTY3JlZW4gPT09ICd2aWN0b3J5JyB8fCBuZXh0U2NyZWVuID09PSAnZ2FtZW92ZXInIHx8IE1hdGguYWJzKHJlcG9ydC5tYW5kYXRlRGVsdGEpID49IDgpIHtcbiAgICAgIGF1ZGlvLnBsYXlHb25nKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGF1ZGlvLnBsYXlDaGltZSgpO1xuICAgIH1cblxuICAgIGlmIChuZXh0U2NyZWVuID09PSAndmljdG9yeScpIHtcbiAgICAgIHJlY29yZHMuZ29sZGVuQWdlcyArPSAxO1xuICAgIH1cbiAgICBwZXJzaXN0UmVjb3JkcygpO1xuICAgIHBlcnNpc3RBY3RpdmVSdW4oKTtcbiAgICBzeW5jQWxsKHRydWUpO1xuICB9O1xuXG4gIGNvbnN0IGRpc21pc3NDaHJvbmljbGUgPSAoKSA9PiB7XG4gICAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ2Nocm9uaWNsZScpIHJldHVybjtcbiAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGF1ZGlvLnBsYXlDbGljaygpO1xuICAgIHN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBwZXJzaXN0QWN0aXZlUnVuKCk7XG4gICAgc3luY0FsbChmYWxzZSk7XG4gIH07XG5cbiAgY29uc3QgY29udGludWVFbmRsZXNzID0gKCkgPT4ge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gIT09ICd2aWN0b3J5JykgcmV0dXJuO1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgYXVkaW8ucGxheUdvbmcoKTtcbiAgICBzdGF0ZS5lbmRsZXNzID0gdHJ1ZTtcbiAgICBzdGF0ZS50dXJuICs9IDE7XG4gICAgc3RhdGUuc2Vhc29uSW5kZXggPSAoc3RhdGUuc2Vhc29uSW5kZXggKyAxKSAlIDQ7XG4gICAgc3RhdGUueWVhciA9IE1hdGguZmxvb3IoKHN0YXRlLnR1cm4gLSAxKSAvIDQpICsgMTtcbiAgICBzdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgcGVyc2lzdEFjdGl2ZVJ1bigpO1xuICAgIHN5bmNBbGwoZmFsc2UpO1xuICB9O1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHtcbiAgICBvblN0YXJ0TmV3OiBzdGFydE5ld1J1bixcbiAgICBvbkNvbnRpbnVlOiBjb250aW51ZVNhdmVkUnVuLFxuICAgIG9uQWRqdXN0UGlsbGFyOiBhZGp1c3RQaWxsYXIsXG4gICAgb25TZWxlY3REZWNyZWU6IHNlbGVjdERlY3JlZSxcbiAgICBvblNlYWxTZWFzb246IHNlYWxTZWFzb24sXG4gICAgb25EaXNtaXNzQ2hyb25pY2xlOiBkaXNtaXNzQ2hyb25pY2xlLFxuICAgIG9uQ29udGludWVFbmRsZXNzOiBjb250aW51ZUVuZGxlc3MsXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiBhdWRpby50b2dnbGVNdXRlKCksXG4gIH0pO1xuXG4gIGh1ZC5zZXRNdXRlTGFiZWwoYXVkaW8uaXNNdXRlZCgpKTtcblxuICB3b3JsZFNjZW5lLnNldENhbGxiYWNrcyhcbiAgICAocGlsbGFyKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICBodWQuZm9jdXNQaWxsYXIocGlsbGFyKTtcbiAgICB9LFxuICAgICgpID0+IHtcbiAgICAgIHN5bmNBbGwoZmFsc2UpO1xuICAgIH1cbiAgKTtcblxuICAvLyBMb2FkIHBlcnNpc3RlZCByZWNvcmRzICYgcnVuIGFzeW5jaHJvbm91c2x5XG4gIGNvbnN0IFtyYXdSZWNvcmRzLCByYXdTYXZlXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICBsb2FkU3RhdGU8UGFydGlhbDxMaWZldGltZVJlY29yZHM+PihSRUNPUkRTX0tFWSwgREVGQVVMVF9SRUNPUkRTKSxcbiAgICBsb2FkU3RhdGU8dW5rbm93bj4oU0FWRV9LRVksIG51bGwpLFxuICBdKTtcblxuICBpZiAocmF3UmVjb3JkcyAmJiB0eXBlb2YgcmF3UmVjb3JkcyA9PT0gJ29iamVjdCcpIHtcbiAgICByZWNvcmRzID0ge1xuICAgICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUocmF3UmVjb3Jkcy5iZXN0U2NvcmUpID8gTnVtYmVyKHJhd1JlY29yZHMuYmVzdFNjb3JlKSA6IDAsXG4gICAgICBnb2xkZW5BZ2VzOiBOdW1iZXIuaXNGaW5pdGUocmF3UmVjb3Jkcy5nb2xkZW5BZ2VzKSA/IE51bWJlcihyYXdSZWNvcmRzLmdvbGRlbkFnZXMpIDogMCxcbiAgICAgIGxvbmdlc3RSZWlnbjogTnVtYmVyLmlzRmluaXRlKHJhd1JlY29yZHMubG9uZ2VzdFJlaWduKSA/IE51bWJlcihyYXdSZWNvcmRzLmxvbmdlc3RSZWlnbikgOiAwLFxuICAgIH07XG4gIH1cbiAgc2F2ZWRSdW4gPSBoeWRyYXRlUnVuU3RhdGUocmF3U2F2ZSk7XG4gIGh1ZC5zZXRSZWNvcmRzKHJlY29yZHMsIEJvb2xlYW4oc2F2ZWRSdW4pKTtcblxuICByZWdpc3RlckF1dG9TYXZlKFxuICAgICgpID0+IHtcbiAgICAgIGNvbnN0IHBheWxvYWQ6IFJlY29yZDxzdHJpbmcsIHVua25vd24+ID0ge1xuICAgICAgICBbUkVDT1JEU19LRVldOiByZWNvcmRzLFxuICAgICAgfTtcbiAgICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyB8fCBzdGF0ZS5zY3JlZW4gPT09ICdjaHJvbmljbGUnKSB7XG4gICAgICAgIHBheWxvYWRbU0FWRV9LRVldID0gc3RhdGU7XG4gICAgICB9XG4gICAgICByZXR1cm4gcGF5bG9hZDtcbiAgICB9LFxuICAgIHsgaW50ZXJ2YWxNczogMTIwMDAgfVxuICApO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2U5ZGNjMCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgfSxcbiAgICBzY2VuZTogW3dvcmxkU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBzbmFwcHkgZGVza3RvcCBwbGF5ICYgYWNjZXNzaWJpbGl0eVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKGUucmVwZWF0KSByZXR1cm47XG4gICAgaWYgKGUuY29kZSA9PT0gJ0VudGVyJyB8fCBlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzdGFydE5ld1J1bigpO1xuICAgICAgfSBlbHNlIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNlYWxTZWFzb24oKTtcbiAgICAgIH0gZWxzZSBpZiAoc3RhdGUuc2NyZWVuID09PSAnY2hyb25pY2xlJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGRpc21pc3NDaHJvbmljbGUoKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBpZiAoZS5rZXkgPT09ICcxJykgc2VsZWN0RGVjcmVlKHN0YXRlLmF2YWlsYWJsZURlY3JlZXNbMF0pO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICcyJyAmJiBzdGF0ZS5hdmFpbGFibGVEZWNyZWVzWzFdKSBzZWxlY3REZWNyZWUoc3RhdGUuYXZhaWxhYmxlRGVjcmVlc1sxXSk7XG4gICAgICBlbHNlIGlmIChlLmtleSA9PT0gJzMnICYmIHN0YXRlLmF2YWlsYWJsZURlY3JlZXNbMl0pIHNlbGVjdERlY3JlZShzdGF0ZS5hdmFpbGFibGVEZWNyZWVzWzJdKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIExpZ2h0IGhhcmR3YXJlIGdhbWVwYWQgcG9sbGluZyBmb3IgQS9FbnRlciBjb25maXJtXG4gIGxldCBwcmV2Q29uZmlybSA9IGZhbHNlO1xuICB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHM/LigpO1xuICAgIGNvbnN0IHBhZCA9IHBhZHM/LlswXTtcbiAgICBjb25zdCBjb25maXJtUHJlc3NlZCA9IEJvb2xlYW4ocGFkPy5idXR0b25zPy5bMF0/LnByZXNzZWQpO1xuICAgIGlmIChjb25maXJtUHJlc3NlZCAmJiAhcHJldkNvbmZpcm0pIHtcbiAgICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScpIHN0YXJ0TmV3UnVuKCk7XG4gICAgICBlbHNlIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykgc2VhbFNlYXNvbigpO1xuICAgICAgZWxzZSBpZiAoc3RhdGUuc2NyZWVuID09PSAnY2hyb25pY2xlJykgZGlzbWlzc0Nocm9uaWNsZSgpO1xuICAgIH1cbiAgICBwcmV2Q29uZmlybSA9IGNvbmZpcm1QcmVzc2VkO1xuICB9LCAxMDApO1xuXG4gIGNvbnN0IHN5bmNXaW5kb3dIYW5kbGUgPSAoKSA9PiB7XG4gICAgY29uc3QgbWFwcGVkU2NyZWVuID1cbiAgICAgIHN0YXRlLnNjcmVlbiA9PT0gJ2Nocm9uaWNsZSdcbiAgICAgICAgPyAncGxheWluZydcbiAgICAgICAgOiBzdGF0ZS5zY3JlZW4gPT09ICd2aWN0b3J5J1xuICAgICAgICA/ICdnYW1lb3ZlcidcbiAgICAgICAgOiBzdGF0ZS5zY3JlZW47XG5cbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB7XG4gICAgICAgIHNjcmVlbjogbWFwcGVkU2NyZWVuLFxuICAgICAgICBzY29yZTogc3RhdGUuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBzdGF0ZS5tYW5kYXRlLFxuICAgICAgICBtYW5kYXRlOiBzdGF0ZS5tYW5kYXRlLFxuICAgICAgICB0dXJuOiBzdGF0ZS50dXJuLFxuICAgICAgICB5ZWFyOiBzdGF0ZS55ZWFyLFxuICAgICAgICBzZWFzb246IGdldFNlYXNvbk5hbWUoc3RhdGUuc2Vhc29uSW5kZXgpLFxuICAgICAgICBicm9uemU6IHN0YXRlLmJyb256ZSxcbiAgICAgICAgZ3JhaW46IHN0YXRlLmdyYWluLFxuICAgICAgICBkaWtlczogc3RhdGUuZGlrZXMsXG4gICAgICAgIG1vcmFsZTogc3RhdGUubW9yYWxlLFxuICAgICAgICBmcm9udGllcjogc3RhdGUuZnJvbnRpZXIsXG4gICAgICAgIGZsb29kU3RhaW46IHN0YXRlLmZsb29kU3RhaW4sXG4gICAgICAgIHBsYXllcjogd29ybGRTY2VuZS5nZXRDb3Vuc2Vsb3JQb3NpdGlvbigpLFxuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiAzMCkpO1xuICAgICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgd29ybGRTY2VuZS5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZSgpIHtcbiAgICAgICAgaXNQYXVzZWQgPSB0cnVlO1xuICAgICAgICBnYW1lLmxvb3Auc2xlZXAoKTtcbiAgICAgIH0sXG4gICAgICByZXN1bWUoKSB7XG4gICAgICAgIGlmIChpc1BhdXNlZCkge1xuICAgICAgICAgIGlzUGF1c2VkID0gZmFsc2U7XG4gICAgICAgICAgZ2FtZS5sb29wLndha2UoKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHN0YXJ0TmV3UnVuLFxuICAgICAgcmVzb2x2ZVR1cm46IHNlYWxTZWFzb24sXG4gICAgfTtcbiAgfTtcblxuICBzeW5jQWxsKGZhbHNlKTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBEZWNyZWVEZWYsXG4gIERlY3JlZUlkLFxuICBIYXphcmRUeXBlLFxuICBQaWxsYXJBbGxvY2F0aW9ucyxcbiAgUGlsbGFySWQsXG4gIFJ1blN0YXRlLFxuICBTZWFzb24sXG4gIFNlYXNvblJlcG9ydCxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTRUFTT05TOiBTZWFzb25bXSA9IFsnU3ByaW5nJywgJ1N1bW1lcicsICdBdXR1bW4nLCAnV2ludGVyJ107XG5leHBvcnQgY29uc3QgVEFSR0VUX1ZJQ1RPUllfVFVSTlMgPSAxMjtcblxuZXhwb3J0IGNvbnN0IFBJTExBUl9DT1NUUzogUmVjb3JkPFBpbGxhcklkLCB7IGJyb256ZVBlclRpZXI6IG51bWJlcjsgZ3JhaW5QZXJUaWVyOiBudW1iZXIgfT4gPSB7XG4gIGZsb29kOiB7IGJyb256ZVBlclRpZXI6IDIwLCBncmFpblBlclRpZXI6IDEwIH0sXG4gIGZyb250aWVyOiB7IGJyb256ZVBlclRpZXI6IDIwLCBncmFpblBlclRpZXI6IDEwIH0sXG4gIHJlbGllZjogeyBicm9uemVQZXJUaWVyOiAxMCwgZ3JhaW5QZXJUaWVyOiAyMCB9LFxufTtcblxuZXhwb3J0IGNvbnN0IERFQ1JFRVM6IFJlY29yZDxEZWNyZWVJZCwgRGVjcmVlRGVmPiA9IHtcbiAgaW5zcGVjdG9yczoge1xuICAgIGlkOiAnaW5zcGVjdG9ycycsXG4gICAgbmFtZTogJ0ltcGVyaWFsIEluc3BlY3RvcnMnLFxuICAgIHNob3J0RGVzYzogJ0N1cmIgY29ycnVwdGlvbiwgKzE4IEJyb256ZSwgKzMgTWFuZGF0ZScsXG4gICAgYnJvbnplQ29zdDogMTAsXG4gICAgZ3JhaW5Db3N0OiAwLFxuICB9LFxuICByaXZlcl9yaXRlOiB7XG4gICAgaWQ6ICdyaXZlcl9yaXRlJyxcbiAgICBuYW1lOiAnQnJvbnplIFJpdmVyIFJpdGUnLFxuICAgIHNob3J0RGVzYzogJ0NhbG0gV2F0ZXIgU3Bpcml0IHBhbmljLCArMTAgRGlrZXMsICs1IE1vcmFsZScsXG4gICAgYnJvbnplQ29zdDogMTUsXG4gICAgZ3JhaW5Db3N0OiA1LFxuICB9LFxuICBmYWlyX3RheDoge1xuICAgIGlkOiAnZmFpcl90YXgnLFxuICAgIG5hbWU6ICdGYWlyIEdyYWluIExldnknLFxuICAgIHNob3J0RGVzYzogJyszMiBCcm9uemUsICsyNiBHcmFpbiAoLTQgTW9yYWxlIGlmIGxvdyknLFxuICAgIGJyb256ZUNvc3Q6IDAsXG4gICAgZ3JhaW5Db3N0OiAwLFxuICB9LFxuICBub2JsZV9hbGxpYW5jZToge1xuICAgIGlkOiAnbm9ibGVfYWxsaWFuY2UnLFxuICAgIG5hbWU6ICdOb2JsZSBBbGxpYW5jZScsXG4gICAgc2hvcnREZXNjOiAnKzE2IEZyb250aWVyLCArNCBNYW5kYXRlICgyMCBCcm9uemUpJyxcbiAgICBicm9uemVDb3N0OiAyMCxcbiAgICBncmFpbkNvc3Q6IDAsXG4gIH0sXG4gIG9wZW5fZ3JhbmFyaWVzOiB7XG4gICAgaWQ6ICdvcGVuX2dyYW5hcmllcycsXG4gICAgbmFtZTogJ09wZW4gR3JhbmFyaWVzJyxcbiAgICBzaG9ydERlc2M6ICcrMTggTW9yYWxlLCArNCBNYW5kYXRlICgyMiBHcmFpbiknLFxuICAgIGJyb256ZUNvc3Q6IDAsXG4gICAgZ3JhaW5Db3N0OiAyMixcbiAgfSxcbiAgY29ydmVlX2xldmVlczoge1xuICAgIGlkOiAnY29ydmVlX2xldmVlcycsXG4gICAgbmFtZTogJ1JlaW5mb3JjZSBMZXZlZXMnLFxuICAgIHNob3J0RGVzYzogJysxOCBEaWtlcyAoMTUgR3JhaW4sIC00IE1vcmFsZSknLFxuICAgIGJyb256ZUNvc3Q6IDUsXG4gICAgZ3JhaW5Db3N0OiAxNSxcbiAgfSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBjbGFtcCh2YWw6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KG1pbiwgTWF0aC5taW4obWF4LCB2YWwpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNlYXNvbk5hbWUoc2Vhc29uSW5kZXg6IG51bWJlcik6IFNlYXNvbiB7XG4gIHJldHVybiBTRUFTT05TWygoc2Vhc29uSW5kZXggJSA0KSArIDQpICUgNF07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlRm9yZWNhc3QodHVybjogbnVtYmVyLCBzZWFzb25JbmRleDogbnVtYmVyLCBwYW5pYzogbnVtYmVyKToge1xuICBoYXphcmQ6IEhhemFyZFR5cGU7XG4gIGxhYmVsOiBzdHJpbmc7XG59IHtcbiAgY29uc3Qgc2Vhc29uID0gZ2V0U2Vhc29uTmFtZShzZWFzb25JbmRleCk7XG4gIGlmIChzZWFzb24gPT09ICdTcHJpbmcnKSB7XG4gICAgaWYgKHR1cm4gPj0gNSB8fCBwYW5pYyA+PSAzMCkge1xuICAgICAgcmV0dXJuIHsgaGF6YXJkOiAnd2F0ZXJfc3Bpcml0JywgbGFiZWw6ICdXYXRlci1TcGlyaXQgUnVtb3JzJyB9O1xuICAgIH1cbiAgICByZXR1cm4geyBoYXphcmQ6ICdyaXZlcl90aGF3JywgbGFiZWw6ICdTcHJpbmcgVGhhdyAmIFBsYW50aW5nJyB9O1xuICB9XG4gIGlmIChzZWFzb24gPT09ICdTdW1tZXInKSB7XG4gICAgaWYgKHR1cm4gPj0gNikge1xuICAgICAgcmV0dXJuIHsgaGF6YXJkOiAnZ3JlYXRfbW9uc29vbicsIGxhYmVsOiAnR3JlYXQgU3VtbWVyIE1vbnNvb24hJyB9O1xuICAgIH1cbiAgICByZXR1cm4geyBoYXphcmQ6ICdtb25zb29uJywgbGFiZWw6ICdTdW1tZXIgTW9uc29vbiBGbG9vZHMnIH07XG4gIH1cbiAgaWYgKHNlYXNvbiA9PT0gJ0F1dHVtbicpIHtcbiAgICBpZiAodHVybiAlIDIgPT09IDEpIHtcbiAgICAgIHJldHVybiB7IGhhemFyZDogJ2Ryb3VnaHQnLCBsYWJlbDogJ0xvZXNzIERyb3VnaHQgVGhyZWF0JyB9O1xuICAgIH1cbiAgICByZXR1cm4geyBoYXphcmQ6ICdnb2xkZW5faGFydmVzdCcsIGxhYmVsOiAnQXV0dW1uIEhhcnZlc3QgV2F0Y2gnIH07XG4gIH1cbiAgcmV0dXJuIHsgaGF6YXJkOiAncml2YWxfcmFpZHMnLCBsYWJlbDogJ1JpdmFsIFN0YXRlcyBhdCBQYXNzJyB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcGlja0RlY3JlZXNGb3JTZWFzb24oaGF6YXJkOiBIYXphcmRUeXBlKTogRGVjcmVlSWRbXSB7XG4gIHN3aXRjaCAoaGF6YXJkKSB7XG4gICAgY2FzZSAnbW9uc29vbic6XG4gICAgY2FzZSAnZ3JlYXRfbW9uc29vbic6XG4gICAgICByZXR1cm4gWydyaXZlcl9yaXRlJywgJ2NvcnZlZV9sZXZlZXMnLCAnZmFpcl90YXgnXTtcbiAgICBjYXNlICdkcm91Z2h0JzpcbiAgICAgIHJldHVybiBbJ29wZW5fZ3JhbmFyaWVzJywgJ2luc3BlY3RvcnMnLCAnZmFpcl90YXgnXTtcbiAgICBjYXNlICdyaXZhbF9yYWlkcyc6XG4gICAgICByZXR1cm4gWydub2JsZV9hbGxpYW5jZScsICdpbnNwZWN0b3JzJywgJ2ZhaXJfdGF4J107XG4gICAgY2FzZSAnd2F0ZXJfc3Bpcml0JzpcbiAgICAgIHJldHVybiBbJ3JpdmVyX3JpdGUnLCAnaW5zcGVjdG9ycycsICdjb3J2ZWVfbGV2ZWVzJ107XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBbJ2luc3BlY3RvcnMnLCAncml2ZXJfcml0ZScsICdmYWlyX3RheCddO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsUnVuU3RhdGUoKTogUnVuU3RhdGUge1xuICBjb25zdCBmYyA9IGNvbXB1dGVGb3JlY2FzdCgxLCAwLCAxOCk7XG4gIGNvbnN0IGRlY3JlZXMgPSBwaWNrRGVjcmVlc0ZvclNlYXNvbihmYy5oYXphcmQpO1xuICByZXR1cm4ge1xuICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHR1cm46IDEsXG4gICAgeWVhcjogMSxcbiAgICBzZWFzb25JbmRleDogMCxcbiAgICBlbmRsZXNzOiBmYWxzZSxcblxuICAgIG1hbmRhdGU6IDYyLFxuICAgIGxhc3RNYW5kYXRlRGVsdGE6IDAsXG4gICAgYnJvbnplOiAxMjAsXG4gICAgZ3JhaW46IDExMCxcblxuICAgIGRpa2VzOiA2OCxcbiAgICBtb3JhbGU6IDY2LFxuICAgIGZyb250aWVyOiA2NCxcbiAgICBjb3JydXB0aW9uOiAxNCxcbiAgICBwYW5pYzogMTgsXG5cbiAgICBmbG9vZFN0YWluOiAwLFxuICAgIHNjb3JlOiAwLFxuICAgIGJyZWFjaGVzU3VmZmVyZWQ6IDAsXG4gICAgc2Vhc29uc1N1cnZpdmVkOiAwLFxuXG4gICAgZm9yZWNhc3Q6IGZjLmhhemFyZCxcbiAgICBmb3JlY2FzdExhYmVsOiBmYy5sYWJlbCxcbiAgICBhdmFpbGFibGVEZWNyZWVzOiBkZWNyZWVzLFxuICAgIHNlbGVjdGVkRGVjcmVlOiBkZWNyZWVzWzBdLFxuICAgIGFsbG9jYXRpb25zOiB7IGZsb29kOiAxLCBmcm9udGllcjogMSwgcmVsaWVmOiAxIH0sXG4gICAgbGFzdFJlcG9ydDogbnVsbCxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGh5ZHJhdGVSdW5TdGF0ZShyYXc6IHVua25vd24pOiBSdW5TdGF0ZSB8IG51bGwge1xuICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0JykgcmV0dXJuIG51bGw7XG4gIGNvbnN0IHIgPSByYXcgYXMgUGFydGlhbDxSdW5TdGF0ZT47XG4gIGlmIChyLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykgcmV0dXJuIG51bGw7XG4gIGNvbnN0IGJhc2UgPSBjcmVhdGVJbml0aWFsUnVuU3RhdGUoKTtcbiAgY29uc3QgbnVtID0gKHY6IHVua25vd24sIGZhbGxiYWNrOiBudW1iZXIsIG1pbiA9IDAsIG1heCA9IDk5OTk5KSA9PlxuICAgIHR5cGVvZiB2ID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUodikgPyBjbGFtcCh2LCBtaW4sIG1heCkgOiBmYWxsYmFjaztcblxuICBjb25zdCB0dXJuID0gbnVtKHIudHVybiwgYmFzZS50dXJuLCAxLCA5OTkpO1xuICBjb25zdCBzZWFzb25JbmRleCA9IG51bShyLnNlYXNvbkluZGV4LCAodHVybiAtIDEpICUgNCwgMCwgMyk7XG4gIGNvbnN0IHBhbmljID0gbnVtKHIucGFuaWMsIGJhc2UucGFuaWMsIDAsIDEwMCk7XG4gIGNvbnN0IGZjID0gY29tcHV0ZUZvcmVjYXN0KHR1cm4sIHNlYXNvbkluZGV4LCBwYW5pYyk7XG4gIGNvbnN0IGRlY3JlZXMgPSBwaWNrRGVjcmVlc0ZvclNlYXNvbihmYy5oYXphcmQpO1xuICBjb25zdCBzZWxlY3RlZERlY3JlZSA9XG4gICAgci5zZWxlY3RlZERlY3JlZSAmJiBkZWNyZWVzLmluY2x1ZGVzKHIuc2VsZWN0ZWREZWNyZWUpID8gci5zZWxlY3RlZERlY3JlZSA6IGRlY3JlZXNbMF07XG5cbiAgY29uc3QgYWxsb2MgPSByLmFsbG9jYXRpb25zICYmIHR5cGVvZiByLmFsbG9jYXRpb25zID09PSAnb2JqZWN0JyA/IHIuYWxsb2NhdGlvbnMgOiBiYXNlLmFsbG9jYXRpb25zO1xuXG4gIHJldHVybiB7XG4gICAgLi4uYmFzZSxcbiAgICBzY3JlZW46ICdwbGF5aW5nJyxcbiAgICB0dXJuLFxuICAgIHllYXI6IE1hdGguZmxvb3IoKHR1cm4gLSAxKSAvIDQpICsgMSxcbiAgICBzZWFzb25JbmRleCxcbiAgICBlbmRsZXNzOiBCb29sZWFuKHIuZW5kbGVzcyksXG4gICAgbWFuZGF0ZTogbnVtKHIubWFuZGF0ZSwgYmFzZS5tYW5kYXRlLCAxLCAxMDApLFxuICAgIGxhc3RNYW5kYXRlRGVsdGE6IG51bShyLmxhc3RNYW5kYXRlRGVsdGEsIDAsIC0xMDAsIDEwMCksXG4gICAgYnJvbnplOiBudW0oci5icm9uemUsIGJhc2UuYnJvbnplLCAwLCA5OTkpLFxuICAgIGdyYWluOiBudW0oci5ncmFpbiwgYmFzZS5ncmFpbiwgMCwgOTk5KSxcbiAgICBkaWtlczogbnVtKHIuZGlrZXMsIGJhc2UuZGlrZXMsIDAsIDEwMCksXG4gICAgbW9yYWxlOiBudW0oci5tb3JhbGUsIGJhc2UubW9yYWxlLCAwLCAxMDApLFxuICAgIGZyb250aWVyOiBudW0oci5mcm9udGllciwgYmFzZS5mcm9udGllciwgMCwgMTAwKSxcbiAgICBjb3JydXB0aW9uOiBudW0oci5jb3JydXB0aW9uLCBiYXNlLmNvcnJ1cHRpb24sIDAsIDEwMCksXG4gICAgcGFuaWMsXG4gICAgZmxvb2RTdGFpbjogbnVtKHIuZmxvb2RTdGFpbiwgMCwgMCwgMSksXG4gICAgc2NvcmU6IG51bShyLnNjb3JlLCAwLCAwLCA5OTk5OTkpLFxuICAgIGJyZWFjaGVzU3VmZmVyZWQ6IG51bShyLmJyZWFjaGVzU3VmZmVyZWQsIDAsIDAsIDk5OSksXG4gICAgc2Vhc29uc1N1cnZpdmVkOiBudW0oci5zZWFzb25zU3Vydml2ZWQsIE1hdGgubWF4KDAsIHR1cm4gLSAxKSwgMCwgOTk5KSxcbiAgICBmb3JlY2FzdDogZmMuaGF6YXJkLFxuICAgIGZvcmVjYXN0TGFiZWw6IGZjLmxhYmVsLFxuICAgIGF2YWlsYWJsZURlY3JlZXM6IGRlY3JlZXMsXG4gICAgc2VsZWN0ZWREZWNyZWUsXG4gICAgYWxsb2NhdGlvbnM6IHtcbiAgICAgIGZsb29kOiBudW0oYWxsb2MuZmxvb2QsIDEsIDAsIDMpLFxuICAgICAgZnJvbnRpZXI6IG51bShhbGxvYy5mcm9udGllciwgMSwgMCwgMyksXG4gICAgICByZWxpZWY6IG51bShhbGxvYy5yZWxpZWYsIDEsIDAsIDMpLFxuICAgIH0sXG4gICAgbGFzdFJlcG9ydDogbnVsbCxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFRvdGFsQ29zdHMoYWxsb2NhdGlvbnM6IFBpbGxhckFsbG9jYXRpb25zLCBkZWNyZWVJZDogRGVjcmVlSWQpOiB7XG4gIGJyb256ZTogbnVtYmVyO1xuICBncmFpbjogbnVtYmVyO1xufSB7XG4gIGNvbnN0IGRlYyA9IERFQ1JFRVNbZGVjcmVlSWRdO1xuICBjb25zdCBicm9uemUgPVxuICAgIGFsbG9jYXRpb25zLmZsb29kICogUElMTEFSX0NPU1RTLmZsb29kLmJyb256ZVBlclRpZXIgK1xuICAgIGFsbG9jYXRpb25zLmZyb250aWVyICogUElMTEFSX0NPU1RTLmZyb250aWVyLmJyb256ZVBlclRpZXIgK1xuICAgIGFsbG9jYXRpb25zLnJlbGllZiAqIFBJTExBUl9DT1NUUy5yZWxpZWYuYnJvbnplUGVyVGllciArXG4gICAgZGVjLmJyb256ZUNvc3Q7XG4gIGNvbnN0IGdyYWluID1cbiAgICBhbGxvY2F0aW9ucy5mbG9vZCAqIFBJTExBUl9DT1NUUy5mbG9vZC5ncmFpblBlclRpZXIgK1xuICAgIGFsbG9jYXRpb25zLmZyb250aWVyICogUElMTEFSX0NPU1RTLmZyb250aWVyLmdyYWluUGVyVGllciArXG4gICAgYWxsb2NhdGlvbnMucmVsaWVmICogUElMTEFSX0NPU1RTLnJlbGllZi5ncmFpblBlclRpZXIgK1xuICAgIGRlYy5ncmFpbkNvc3Q7XG4gIHJldHVybiB7IGJyb256ZSwgZ3JhaW4gfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbkFmZm9yZChcbiAgc3RhdGU6IFJ1blN0YXRlLFxuICBhbGxvY2F0aW9uczogUGlsbGFyQWxsb2NhdGlvbnMsXG4gIGRlY3JlZUlkOiBEZWNyZWVJZFxuKTogYm9vbGVhbiB7XG4gIGNvbnN0IGNvc3RzID0gZ2V0VG90YWxDb3N0cyhhbGxvY2F0aW9ucywgZGVjcmVlSWQpO1xuICByZXR1cm4gY29zdHMuYnJvbnplIDw9IHN0YXRlLmJyb256ZSAmJiBjb3N0cy5ncmFpbiA8PSBzdGF0ZS5ncmFpbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRyaW1BbGxvY2F0aW9uc1RvQnVkZ2V0KHN0YXRlOiBSdW5TdGF0ZSk6IHZvaWQge1xuICBjb25zdCBwaWxsYXJzOiBQaWxsYXJJZFtdID0gWydmbG9vZCcsICdmcm9udGllcicsICdyZWxpZWYnXTtcbiAgbGV0IGd1YXJkID0gMjA7XG4gIHdoaWxlICghY2FuQWZmb3JkKHN0YXRlLCBzdGF0ZS5hbGxvY2F0aW9ucywgc3RhdGUuc2VsZWN0ZWREZWNyZWUpICYmIGd1YXJkLS0gPiAwKSB7XG4gICAgLy8gUmVkdWNlIGhpZ2hlc3QgdGllciBwaWxsYXIgZmlyc3RcbiAgICBwaWxsYXJzLnNvcnQoKGEsIGIpID0+IHN0YXRlLmFsbG9jYXRpb25zW2JdIC0gc3RhdGUuYWxsb2NhdGlvbnNbYV0pO1xuICAgIGNvbnN0IGhpZ2hlc3QgPSBwaWxsYXJzWzBdO1xuICAgIGlmIChzdGF0ZS5hbGxvY2F0aW9uc1toaWdoZXN0XSA+IDApIHtcbiAgICAgIHN0YXRlLmFsbG9jYXRpb25zW2hpZ2hlc3RdIC09IDE7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEZhbGwgYmFjayB0byBmYWlyX3RheCBvciBjaGVhcGVzdCBkZWNyZWVcbiAgICAgIHN0YXRlLnNlbGVjdGVkRGVjcmVlID0gJ2ZhaXJfdGF4JztcbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZVNlYXNvbihzdGF0ZTogUnVuU3RhdGUpOiBTZWFzb25SZXBvcnQge1xuICB0cmltQWxsb2NhdGlvbnNUb0J1ZGdldChzdGF0ZSk7XG4gIGNvbnN0IHNlYXNvbiA9IGdldFNlYXNvbk5hbWUoc3RhdGUuc2Vhc29uSW5kZXgpO1xuICBjb25zdCBoYXphcmQgPSBzdGF0ZS5mb3JlY2FzdDtcbiAgY29uc3QgY29zdHMgPSBnZXRUb3RhbENvc3RzKHN0YXRlLmFsbG9jYXRpb25zLCBzdGF0ZS5zZWxlY3RlZERlY3JlZSk7XG5cbiAgbGV0IGJyb256ZSA9IHN0YXRlLmJyb256ZSAtIGNvc3RzLmJyb256ZTtcbiAgbGV0IGdyYWluID0gc3RhdGUuZ3JhaW4gLSBjb3N0cy5ncmFpbjtcbiAgbGV0IGRpa2VzID0gc3RhdGUuZGlrZXM7XG4gIGxldCBtb3JhbGUgPSBzdGF0ZS5tb3JhbGU7XG4gIGxldCBmcm9udGllciA9IHN0YXRlLmZyb250aWVyO1xuICBsZXQgY29ycnVwdGlvbiA9IHN0YXRlLmNvcnJ1cHRpb247XG4gIGxldCBwYW5pYyA9IHN0YXRlLnBhbmljO1xuICBsZXQgbWFuZGF0ZSA9IHN0YXRlLm1hbmRhdGU7XG4gIGxldCBmbG9vZFN0YWluID0gc3RhdGUuZmxvb2RTdGFpbjtcblxuICBjb25zdCBzdGFydE1hbmRhdGUgPSBzdGF0ZS5tYW5kYXRlO1xuICBjb25zdCBzdGFydERpa2VzID0gc3RhdGUuZGlrZXM7XG4gIGNvbnN0IHN0YXJ0TW9yYWxlID0gc3RhdGUubW9yYWxlO1xuICBjb25zdCBzdGFydEZyb250aWVyID0gc3RhdGUuZnJvbnRpZXI7XG5cbiAgLy8gMS4gQXBwbHkgUGlsbGFyIEludmVzdG1lbnRzXG4gIGNvbnN0IHBhbmljUGVuYWx0eSA9IHBhbmljID49IDQ1ID8gMC43MiA6IDEuMDtcbiAgZGlrZXMgKz0gTWF0aC5yb3VuZChzdGF0ZS5hbGxvY2F0aW9ucy5mbG9vZCAqIDExICogcGFuaWNQZW5hbHR5KSAtIDc7XG4gIGlmIChzdGF0ZS5hbGxvY2F0aW9ucy5mbG9vZCA+PSAyKSBwYW5pYyAtPSA4O1xuICBlbHNlIGlmIChzdGF0ZS5hbGxvY2F0aW9ucy5mbG9vZCA9PT0gMCkgcGFuaWMgKz0gOTtcblxuICBmcm9udGllciArPSBzdGF0ZS5hbGxvY2F0aW9ucy5mcm9udGllciAqIDExIC0gNjtcbiAgbW9yYWxlICs9IHN0YXRlLmFsbG9jYXRpb25zLnJlbGllZiAqIDExIC0gNjtcblxuICAvLyAyLiBBcHBseSBTZWFzb25hbCBEZWNyZWVcbiAgbGV0IGRlY3JlZU5vdGUgPSAnJztcbiAgc3dpdGNoIChzdGF0ZS5zZWxlY3RlZERlY3JlZSkge1xuICAgIGNhc2UgJ2luc3BlY3RvcnMnOlxuICAgICAgY29ycnVwdGlvbiAtPSAxMDtcbiAgICAgIGJyb256ZSArPSAxODtcbiAgICAgIG1hbmRhdGUgKz0gMztcbiAgICAgIGRlY3JlZU5vdGUgPSAnSW1wZXJpYWwgSW5zcGVjdG9ycyBhdWRpdGVkIGxvY2FsIG1hZ2lzdHJhdGVzIGFuZCByZWNvdmVyZWQgZW1iZXp6bGVkIGJyb256ZS4nO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAncml2ZXJfcml0ZSc6XG4gICAgICBwYW5pYyAtPSAyNDtcbiAgICAgIGRpa2VzICs9IDEwO1xuICAgICAgbW9yYWxlICs9IDU7XG4gICAgICBkZWNyZWVOb3RlID0gJ0Jyb256ZSBkaW5nIHZlc3NlbHMgcmVzb3VuZGVkIGFsb25nIHRoZSBiYW5rcywgY2FsbWluZyBydW1vcnMgb2YgdGhlIFJpdmVyIFNwaXJpdC4nO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnZmFpcl90YXgnOlxuICAgICAgYnJvbnplICs9IDMyO1xuICAgICAgZ3JhaW4gKz0gMjY7XG4gICAgICBpZiAobW9yYWxlIDwgNTUpIG1vcmFsZSAtPSA1O1xuICAgICAgZWxzZSBtb3JhbGUgLT0gMjtcbiAgICAgIGRlY3JlZU5vdGUgPSAnTWVhc3VyZWQgZ3JhaW4gbGV2aWVzIHJlcGxlbmlzaGVkIHRoZSByb3lhbCBzdG9yZWhvdXNlcy4nO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnbm9ibGVfYWxsaWFuY2UnOlxuICAgICAgZnJvbnRpZXIgKz0gMTY7XG4gICAgICBtYW5kYXRlICs9IDQ7XG4gICAgICBkZWNyZWVOb3RlID0gJ1Zhc3NhbCBsb3JkcyBwbGVkZ2VkIGNoYXJpb3RzIGFuZCBzcGVhcnMgdG8gZ3VhcmQgdGhlIG5vcnRoZXJuIHBhc3Nlcy4nO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSAnb3Blbl9ncmFuYXJpZXMnOlxuICAgICAgbW9yYWxlICs9IDE4O1xuICAgICAgbWFuZGF0ZSArPSA0O1xuICAgICAgZGVjcmVlTm90ZSA9ICdSb3lhbCBncmFuYXJpZXMgb3BlbmVkIHRvIHRoZSBjb3VudGllcywgcXVpZXRpbmcgaHVuZ2VyIGFuZCB1bnJlc3QuJztcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ2NvcnZlZV9sZXZlZXMnOlxuICAgICAgZGlrZXMgKz0gMTg7XG4gICAgICBtb3JhbGUgLT0gNDtcbiAgICAgIGRlY3JlZU5vdGUgPSAnTGFib3IgYmF0dGFsaW9ucyByZWluZm9yY2VkIHRoZSBlYXJ0aGVuIGxldmVlcyB3aXRoIHRpbWJlciBwaWxpbmdzLic7XG4gICAgICBicmVhaztcbiAgfVxuXG4gIC8vIDMuIEV2YWx1YXRlIFNlYXNvbmFsIEhhemFyZFxuICBsZXQgaGVhZGxpbmUgPSBgJHtzZWFzb259IENvdW5jaWwgQ29uY2x1ZGVkYDtcbiAgbGV0IG5hcnJhdGl2ZSA9IGRlY3JlZU5vdGU7XG4gIGxldCBkaWtlQnJlYWNoZWQgPSBmYWxzZTtcblxuICBpZiAoaGF6YXJkID09PSAnbW9uc29vbicgfHwgaGF6YXJkID09PSAnZ3JlYXRfbW9uc29vbicpIHtcbiAgICBjb25zdCB0aHJlc2hvbGQgPSBoYXphcmQgPT09ICdncmVhdF9tb25zb29uJyA/IDY4IDogNTY7XG4gICAgY29uc3Qgcml2ZXJTdXJnZSA9IGhhemFyZCA9PT0gJ2dyZWF0X21vbnNvb24nID8gMTggOiAxMztcbiAgICBpZiAoZGlrZXMgPCB0aHJlc2hvbGQpIHtcbiAgICAgIGRpa2VCcmVhY2hlZCA9IHRydWU7XG4gICAgICBzdGF0ZS5icmVhY2hlc1N1ZmZlcmVkICs9IDE7XG4gICAgICBjb25zdCBkZWZpY2l0ID0gdGhyZXNob2xkIC0gZGlrZXM7XG4gICAgICBkaWtlcyAtPSBNYXRoLnJvdW5kKHJpdmVyU3VyZ2UgKiAwLjgpO1xuICAgICAgZ3JhaW4gPSBNYXRoLm1heCgwLCBncmFpbiAtICgyMiArIE1hdGgucm91bmQoZGVmaWNpdCAqIDAuNCkpKTtcbiAgICAgIG1vcmFsZSAtPSAxNDtcbiAgICAgIG1hbmRhdGUgLT0gaGF6YXJkID09PSAnZ3JlYXRfbW9uc29vbicgPyAxNiA6IDEyO1xuICAgICAgcGFuaWMgKz0gMTg7XG4gICAgICBmbG9vZFN0YWluID0gY2xhbXAoTWF0aC5tYXgoZmxvb2RTdGFpbiwgMC41OCArIGRlZmljaXQgKiAwLjAxMiksIDAuNTUsIDEuMCk7XG4gICAgICBoZWFkbGluZSA9ICdEaWtlcyBCcmVhY2hlZCBieSBTdW1tZXIgTW9uc29vbiEnO1xuICAgICAgbmFycmF0aXZlID0gYFJ1c2hpbmcgeWVsbG93IGZsb29kd2F0ZXJzIHRvcmUgdGhyb3VnaCB1bmRlcmZ1bmRlZCBsZXZlZXMsIHN0YWluaW5nIHRoZSB2YWxsZXkgcmVjb3JkcyBpbiBkYXJrIGluayBhbmQgc3dlZXBpbmcgYXdheSBncmFuYXJ5IHN0b3Jlcy4gJHtkZWNyZWVOb3RlfWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGRpa2VzIC09IE1hdGgucm91bmQocml2ZXJTdXJnZSAqIDAuNTUpO1xuICAgICAgbWFuZGF0ZSArPSA1O1xuICAgICAgZmxvb2RTdGFpbiA9IE1hdGgubWF4KDAsIGZsb29kU3RhaW4gLSAwLjM1KTtcbiAgICAgIGhlYWRsaW5lID0gJ01vbnNvb24gQ29udGFpbmVkIFx1MjAxNCBEaWtlcyBIZWxkIEZpcm0nO1xuICAgICAgbmFycmF0aXZlID0gYFN3b2xsZW4gc3VtbWVyIGN1cnJlbnRzIGJhdHRlcmVkIHRoZSBlbWJhbmttZW50cywgeWV0IFpob3UgdGltYmVyIGFuZCBzdG9uZSByZXZldG1lbnRzIGhlbGQgZmFzdC4gJHtkZWNyZWVOb3RlfWA7XG4gICAgfVxuICB9IGVsc2UgaWYgKGhhemFyZCA9PT0gJ2Ryb3VnaHQnKSB7XG4gICAgaWYgKHN0YXRlLmFsbG9jYXRpb25zLnJlbGllZiA9PT0gMCAmJiBzdGF0ZS5zZWxlY3RlZERlY3JlZSAhPT0gJ29wZW5fZ3JhbmFyaWVzJykge1xuICAgICAgbW9yYWxlIC09IDE2O1xuICAgICAgZ3JhaW4gPSBNYXRoLm1heCgwLCBncmFpbiAtIDE2KTtcbiAgICAgIG1hbmRhdGUgLT0gMTE7XG4gICAgICBoZWFkbGluZSA9ICdMb2VzcyBEcm91Z2h0ICYgUGVhc2FudCBVbnJlc3QnO1xuICAgICAgbmFycmF0aXZlID0gYFBhcmNoZWQgZmllbGRzIGNyYWNrZWQgYmVuZWF0aCBkcnkgd2luZHM7IG5lZ2xlY3RlZCByZWxpZWYgc3BhcmtlZCByZWJlbGxpb3VzIG11cm11cnMgYWNyb3NzIHRoZSB2YWxsZXkuICR7ZGVjcmVlTm90ZX1gO1xuICAgIH0gZWxzZSB7XG4gICAgICBncmFpbiA9IE1hdGgubWF4KDAsIGdyYWluIC0gNik7XG4gICAgICBtb3JhbGUgKz0gMztcbiAgICAgIG1hbmRhdGUgKz0gMztcbiAgICAgIGhlYWRsaW5lID0gJ0Ryb3VnaHQgV2VhdGhlcmVkIFRocm91Z2ggUmVsaWVmJztcbiAgICAgIG5hcnJhdGl2ZSA9IGBUaG91Z2ggYXV0dW1uIHJhaW5zIGZhaWxlZCwgdGltZWx5IGdyYWluIGRpc3RyaWJ1dGlvbiBrZXB0IHRoZSBjb3VudGllcyBsb3lhbCB0byBaaG91LiAke2RlY3JlZU5vdGV9YDtcbiAgICB9XG4gICAgZmxvb2RTdGFpbiA9IE1hdGgubWF4KDAsIGZsb29kU3RhaW4gLSAwLjMpO1xuICB9IGVsc2UgaWYgKGhhemFyZCA9PT0gJ3JpdmFsX3JhaWRzJykge1xuICAgIGNvbnN0IHBhc3NUaHJlc2hvbGQgPSA1ODtcbiAgICBpZiAoZnJvbnRpZXIgPCBwYXNzVGhyZXNob2xkKSB7XG4gICAgICBmcm9udGllciAtPSAxMDtcbiAgICAgIGJyb256ZSA9IE1hdGgubWF4KDAsIGJyb256ZSAtIDE4KTtcbiAgICAgIG1vcmFsZSAtPSA3O1xuICAgICAgbWFuZGF0ZSAtPSAxMTtcbiAgICAgIGhlYWRsaW5lID0gJ1JpdmFsIFN0YXRlcyBSYWlkZWQgdGhlIEZyb250aWVyISc7XG4gICAgICBuYXJyYXRpdmUgPSBgU2Vuc2luZyB3ZWFrbmVzcyBhdCB0aGUgbW91bnRhaW4gcGFzc2VzLCByaXZhbCBsb3JkcyByYWlkZWQgYm9yZGVyIHRvd25zIGFuZCBxdWVzdGlvbmVkIFpob3UncyBNYW5kYXRlLiAke2RlY3JlZU5vdGV9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgZnJvbnRpZXIgLT0gNTtcbiAgICAgIG1hbmRhdGUgKz0gNTtcbiAgICAgIGhlYWRsaW5lID0gJ0Zyb250aWVyIFBhc3NlcyBIZWxkIFNlY3VyZSc7XG4gICAgICBuYXJyYXRpdmUgPSBgV2F0Y2h0b3dlciBiZWFjb25zIGFuZCBkaXNjaXBsaW5lZCBnYXJyaXNvbnMgZGV0ZXJyZWQgcml2YWwgc3RhdGVzIGZyb20gY3Jvc3NpbmcgdGhlIGJvcmRlci4gJHtkZWNyZWVOb3RlfWA7XG4gICAgfVxuICAgIGZsb29kU3RhaW4gPSBNYXRoLm1heCgwLCBmbG9vZFN0YWluIC0gMC4yNSk7XG4gIH0gZWxzZSBpZiAoaGF6YXJkID09PSAnd2F0ZXJfc3Bpcml0Jykge1xuICAgIGlmIChwYW5pYyA+IDM4KSB7XG4gICAgICBtb3JhbGUgLT0gOTtcbiAgICAgIGRpa2VzIC09IDY7XG4gICAgICBtYW5kYXRlIC09IDY7XG4gICAgICBoZWFkbGluZSA9ICdXYXRlci1TcGlyaXQgTGVnZW5kcyBTcGFyayBQYW5pYyc7XG4gICAgICBuYXJyYXRpdmUgPSBgUnVtb3JzIG9mIGFuIGFuZ2VyZWQgUml2ZXIgU3Bpcml0IGZyaWdodGVuZWQgbGV2ZWUgY3Jld3MgYXdheSBmcm9tIHRoZSBiYW5rcy4gJHtkZWNyZWVOb3RlfWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIG1hbmRhdGUgKz0gMztcbiAgICAgIGhlYWRsaW5lID0gJ1JpdmVyIFZhbGxleSBDYWxtICYgT3JkZXJseSc7XG4gICAgICBuYXJyYXRpdmUgPSBgT3JkZXJseSByaXRlcyBhbmQgc3RlYWR5IHN0ZXdhcmRzaGlwIHF1ZWxsZWQgc3VwZXJzdGl0aW9ucyBhbG9uZyB0aGUgZGlrZXMuICR7ZGVjcmVlTm90ZX1gO1xuICAgIH1cbiAgICBmbG9vZFN0YWluID0gTWF0aC5tYXgoMCwgZmxvb2RTdGFpbiAtIDAuMjUpO1xuICB9IGVsc2Uge1xuICAgIC8vIHJpdmVyX3RoYXcgb3IgZ29sZGVuX2hhcnZlc3RcbiAgICBpZiAoaGF6YXJkID09PSAnZ29sZGVuX2hhcnZlc3QnKSB7XG4gICAgICBjb25zdCBib251c0dyYWluID0gZGlrZXMgPj0gNTUgPyAyOCA6IDEyO1xuICAgICAgZ3JhaW4gKz0gYm9udXNHcmFpbjtcbiAgICAgIG1hbmRhdGUgKz0gNDtcbiAgICAgIGhlYWRsaW5lID0gJ0JvdW50aWZ1bCBBdXR1bW4gSGFydmVzdCc7XG4gICAgICBuYXJyYXRpdmUgPSBgSW50YWN0IGxldmVlcyBwcm90ZWN0ZWQgdGhlIHRlcnJhY2VkIGxvZXNzIGZpZWxkcywgZmlsbGluZyBpbXBlcmlhbCBncmFuYXJpZXMgd2l0aCArJHtib251c0dyYWlufSBHcmFpbi4gJHtkZWNyZWVOb3RlfWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIG1hbmRhdGUgKz0gMjtcbiAgICAgIGhlYWRsaW5lID0gJ1NwcmluZyBQbGFudGluZyBBbG9uZyB0aGUgWWVsbG93IFJpdmVyJztcbiAgICAgIG5hcnJhdGl2ZSA9IGBTbm93bWVsdCBzd2VsbGVkIHRoZSByaXZlciBnZW50bHkgYXMgZmFybWVycyBzb3dlZCBtaWxsZXQgYWxvbmcgdGhlIHZhbGxleSB0ZXJyYWNlcy4gJHtkZWNyZWVOb3RlfWA7XG4gICAgfVxuICAgIGZsb29kU3RhaW4gPSBNYXRoLm1heCgwLCBmbG9vZFN0YWluIC0gMC4yNSk7XG4gIH1cblxuICAvLyA0LiBQYXNzaXZlIEVxdWlsaWJyaXVtICYgU2Vhc29uYWwgSW5jb21lXG4gIGRpa2VzID0gY2xhbXAoZGlrZXMsIDAsIDEwMCk7XG4gIG1vcmFsZSA9IGNsYW1wKG1vcmFsZSwgMCwgMTAwKTtcbiAgZnJvbnRpZXIgPSBjbGFtcChmcm9udGllciwgMCwgMTAwKTtcbiAgY29ycnVwdGlvbiA9IGNsYW1wKGNvcnJ1cHRpb24gKyAoc3RhdGUuc2VsZWN0ZWREZWNyZWUgPT09ICdpbnNwZWN0b3JzJyA/IDAgOiAyKSwgMCwgNjApO1xuICBwYW5pYyA9IGNsYW1wKHBhbmljLCAwLCAxMDApO1xuXG4gIC8vIE1hbmRhdGUgZXF1aWxpYnJpdW0gZHJpZnQgYmFzZWQgb24gdGhlIDMgcGlsbGFyc1xuICBjb25zdCBhdmdTdGFiaWxpdHkgPSAoZGlrZXMgKyBtb3JhbGUgKyBmcm9udGllcikgLyAzO1xuICBpZiAoYXZnU3RhYmlsaXR5ID49IDcwKSBtYW5kYXRlICs9IDQ7XG4gIGVsc2UgaWYgKGF2Z1N0YWJpbGl0eSA8IDQ1KSBtYW5kYXRlIC09IDY7XG4gIGlmIChtb3JhbGUgPCAzNSkgbWFuZGF0ZSAtPSA1OyAvLyBSZWJlbGxpb24gcmlza1xuICBpZiAoY29ycnVwdGlvbiA+IDM1KSBtYW5kYXRlIC09IDM7XG5cbiAgbWFuZGF0ZSA9IGNsYW1wKE1hdGgucm91bmQobWFuZGF0ZSksIDAsIDEwMCk7XG5cbiAgLy8gU2Vhc29uYWwgVHJlYXN1cnkgJiBHcmFuYXJ5IHJlcGxlbmlzaG1lbnRcbiAgY29uc3QgYnJvbnplSW5jb21lID0gTWF0aC5tYXgoMjIsIE1hdGgucm91bmQoNDQgKiAoMSAtIGNvcnJ1cHRpb24gLyAxNDApICsgKG1vcmFsZSA+PSA2MCA/IDggOiAwKSkpO1xuICBjb25zdCBncmFpbkluY29tZSA9IHNlYXNvbiA9PT0gJ0F1dHVtbicgPyA1NCA6IHNlYXNvbiA9PT0gJ1dpbnRlcicgPyAyNCA6IDM4O1xuICBicm9uemUgPSBjbGFtcChNYXRoLnJvdW5kKGJyb256ZSArIGJyb256ZUluY29tZSksIDAsIDMyMCk7XG4gIGdyYWluID0gY2xhbXAoTWF0aC5yb3VuZChncmFpbiArIGdyYWluSW5jb21lKSwgMCwgMzIwKTtcblxuICBjb25zdCBtYW5kYXRlRGVsdGEgPSBtYW5kYXRlIC0gc3RhcnRNYW5kYXRlO1xuICBzdGF0ZS5tYW5kYXRlID0gbWFuZGF0ZTtcbiAgc3RhdGUubGFzdE1hbmRhdGVEZWx0YSA9IG1hbmRhdGVEZWx0YTtcbiAgc3RhdGUuYnJvbnplID0gYnJvbnplO1xuICBzdGF0ZS5ncmFpbiA9IGdyYWluO1xuICBzdGF0ZS5kaWtlcyA9IGRpa2VzO1xuICBzdGF0ZS5tb3JhbGUgPSBtb3JhbGU7XG4gIHN0YXRlLmZyb250aWVyID0gZnJvbnRpZXI7XG4gIHN0YXRlLmNvcnJ1cHRpb24gPSBjb3JydXB0aW9uO1xuICBzdGF0ZS5wYW5pYyA9IHBhbmljO1xuICBzdGF0ZS5mbG9vZFN0YWluID0gZmxvb2RTdGFpbjtcbiAgc3RhdGUuc2Vhc29uc1N1cnZpdmVkICs9IDE7XG4gIHN0YXRlLnNjb3JlICs9IE1hdGgubWF4KDAsIG1hbmRhdGUgKiAxMCArIChkaWtlQnJlYWNoZWQgPyAwIDogMTIwKSk7XG5cbiAgY29uc3QgZm10ID0gKG46IG51bWJlcikgPT4gKG4gPj0gMCA/IGArJHtufWAgOiBgJHtufWApO1xuICBjb25zdCBkZWx0YXM6IFNlYXNvblJlcG9ydFsnZGVsdGFzJ10gPSBbXG4gICAgeyBsYWJlbDogJ01hbmRhdGUnLCB2YWx1ZTogZm10KG1hbmRhdGVEZWx0YSksIHBvc2l0aXZlOiBtYW5kYXRlRGVsdGEgPj0gMCB9LFxuICAgIHsgbGFiZWw6ICdEaWtlcycsIHZhbHVlOiBgJHtmbXQoZGlrZXMgLSBzdGFydERpa2VzKX0lYCwgcG9zaXRpdmU6IGRpa2VzID49IHN0YXJ0RGlrZXMgfSxcbiAgICB7IGxhYmVsOiAnTW9yYWxlJywgdmFsdWU6IGAke2ZtdChtb3JhbGUgLSBzdGFydE1vcmFsZSl9JWAsIHBvc2l0aXZlOiBtb3JhbGUgPj0gc3RhcnRNb3JhbGUgfSxcbiAgICB7IGxhYmVsOiAnRnJvbnRpZXInLCB2YWx1ZTogYCR7Zm10KGZyb250aWVyIC0gc3RhcnRGcm9udGllcil9JWAsIHBvc2l0aXZlOiBmcm9udGllciA+PSBzdGFydEZyb250aWVyIH0sXG4gICAgeyBsYWJlbDogJ0luY29tZScsIHZhbHVlOiBgKyR7YnJvbnplSW5jb21lfUIgKyR7Z3JhaW5JbmNvbWV9R2AsIHBvc2l0aXZlOiB0cnVlIH0sXG4gIF07XG5cbiAgY29uc3QgcmVwb3J0OiBTZWFzb25SZXBvcnQgPSB7XG4gICAgdHVybjogc3RhdGUudHVybixcbiAgICB5ZWFyOiBzdGF0ZS55ZWFyLFxuICAgIHNlYXNvbixcbiAgICBoZWFkbGluZSxcbiAgICBuYXJyYXRpdmUsXG4gICAgaGF6YXJkLFxuICAgIGRpa2VCcmVhY2hlZCxcbiAgICBtYW5kYXRlRGVsdGEsXG4gICAgZGVsdGFzLFxuICB9O1xuICBzdGF0ZS5sYXN0UmVwb3J0ID0gcmVwb3J0O1xuXG4gIC8vIENoZWNrIGVuZCBjb25kaXRpb25zIG9yIGFkdmFuY2UgdHVyblxuICBpZiAoc3RhdGUubWFuZGF0ZSA8PSAwKSB7XG4gICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgfSBlbHNlIGlmICghc3RhdGUuZW5kbGVzcyAmJiBzdGF0ZS50dXJuID49IFRBUkdFVF9WSUNUT1JZX1RVUk5TKSB7XG4gICAgc3RhdGUuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICB9IGVsc2Uge1xuICAgIHN0YXRlLnR1cm4gKz0gMTtcbiAgICBzdGF0ZS5zZWFzb25JbmRleCA9IChzdGF0ZS5zZWFzb25JbmRleCArIDEpICUgNDtcbiAgICBzdGF0ZS55ZWFyID0gTWF0aC5mbG9vcigoc3RhdGUudHVybiAtIDEpIC8gNCkgKyAxO1xuICAgIGNvbnN0IG5leHRGYyA9IGNvbXB1dGVGb3JlY2FzdChzdGF0ZS50dXJuLCBzdGF0ZS5zZWFzb25JbmRleCwgc3RhdGUucGFuaWMpO1xuICAgIHN0YXRlLmZvcmVjYXN0ID0gbmV4dEZjLmhhemFyZDtcbiAgICBzdGF0ZS5mb3JlY2FzdExhYmVsID0gbmV4dEZjLmxhYmVsO1xuICAgIHN0YXRlLmF2YWlsYWJsZURlY3JlZXMgPSBwaWNrRGVjcmVlc0ZvclNlYXNvbihuZXh0RmMuaGF6YXJkKTtcbiAgICBzdGF0ZS5zZWxlY3RlZERlY3JlZSA9IHN0YXRlLmF2YWlsYWJsZURlY3JlZXNbMF07XG4gICAgdHJpbUFsbG9jYXRpb25zVG9CdWRnZXQoc3RhdGUpO1xuICAgIHN0YXRlLnNjcmVlbiA9ICdjaHJvbmljbGUnO1xuICB9XG5cbiAgcmV0dXJuIHJlcG9ydDtcbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjQyLFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdtYW5kYXRlX3JpdmVyX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNTUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBpbml0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vemhvdV9jb3VydF9iZ20ubXAzJyxcbiAgICAgIGJhbWJvb19jbGljazogJ2Fzc2V0cy9hdWRpby9iYW1ib29fY2xpY2sud2F2JyxcbiAgICAgIHNlYWxfc3RhbXA6ICdhc3NldHMvYXVkaW8vc2VhbF9zdGFtcC53YXYnLFxuICAgICAgYnJvbnplX2NoaW1lOiAnYXNzZXRzL2F1ZGlvL2Jyb256ZV9jaGltZS53YXYnLFxuICAgICAgbWFuZGF0ZV9nb25nOiAnYXNzZXRzL2F1ZGlvL21hbmRhdGVfZ29uZy53YXYnLFxuICAgICAgZmxvb2RfcnVzaDogJ2Fzc2V0cy9hdWRpby9mbG9vZF9ydXNoLndhdicsXG4gICAgICBkcm91Z2h0X3dpbmQ6ICdhc3NldHMvYXVkaW8vZHJvdWdodF93aW5kLndhdicsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuNDIsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnYmFtYm9vX2NsaWNrJywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wNiB9KTtcbiAgfVxuXG4gIHBsYXlTZWFsKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdzZWFsX3N0YW1wJywgeyB2b2x1bWU6IDAuOCB9KTtcbiAgfVxuXG4gIHBsYXlDaGltZSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnYnJvbnplX2NoaW1lJywgeyB2b2x1bWU6IDAuNzIgfSk7XG4gIH1cblxuICBwbGF5R29uZygpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnbWFuZGF0ZV9nb25nJywgeyB2b2x1bWU6IDAuNzggfSk7XG4gIH1cblxuICBwbGF5Rmxvb2QoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ2Zsb29kX3J1c2gnLCB7IHZvbHVtZTogMC44NSB9KTtcbiAgfVxuXG4gIHBsYXlEcm91Z2h0KCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdkcm91Z2h0X3dpbmQnLCB7IHZvbHVtZTogMC43IH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFBpbGxhcklkLCBSdW5TdGF0ZSwgU2Vhc29uIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgZ2V0U2Vhc29uTmFtZSB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuXG5pbnRlcmZhY2UgUml2ZXJQYXJ0aWNsZSB7XG4gIHQ6IG51bWJlcjsgLy8gMC4uMSBwcm9ncmVzcyBhbG9uZyByaXZlclxuICBsYW5lOiBudW1iZXI7IC8vIC0xLi4xIGNyb3NzLXJpdmVyIG9mZnNldFxuICBzcGVlZDogbnVtYmVyO1xuICBsZW5ndGg6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFdlYXRoZXJEcm9wIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHNpemU6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIElua1RlbmRyaWwge1xuICBlZGdlOiBudW1iZXI7IC8vIDA9dG9wLCAxPXJpZ2h0LCAyPWJvdHRvbSwgMz1sZWZ0XG4gIHBvczogbnVtYmVyOyAvLyAwLi4xIGFsb25nIGVkZ2VcbiAgcmFkaXVzOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBSaXZlcldvcmxkU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGJnITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHJpdmVyR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2VhdGhlckdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHN0YWluR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBjb3Vuc2Vsb3IhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZ3JhbmFyeSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBmcm9udGllciE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBkaWtlczogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZVtdID0gW107XG5cbiAgcHJpdmF0ZSBsYWJlbHM6IHtcbiAgICBkaWtlPzogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gICAgZ3JhbmFyeT86IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICAgIGZyb250aWVyPzogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gICAgY291cnQ/OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgfSA9IHt9O1xuXG4gIHByaXZhdGUgcml2ZXJQYXJ0aWNsZXM6IFJpdmVyUGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIHdlYXRoZXJEcm9wczogV2VhdGhlckRyb3BbXSA9IFtdO1xuICBwcml2YXRlIGlua1RlbmRyaWxzOiBJbmtUZW5kcmlsW10gPSBbXTtcblxuICBwcml2YXRlIGN1cnJlbnRTdGF0ZTogUnVuU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBvblBpbGxhckZvY3VzOiAoKHBpbGxhcjogUGlsbGFySWQpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgb25SZWFkeTogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSBzaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBmbG9vZFB1bHNlID0gMDtcbiAgcHJpdmF0ZSBib3VuZFJlc2l6ZT86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1JpdmVyV29ybGRTY2VuZScgfSk7XG4gIH1cblxuICBzZXRDYWxsYmFja3MoXG4gICAgb25QaWxsYXJGb2N1czogKHBpbGxhcjogUGlsbGFySWQpID0+IHZvaWQsXG4gICAgb25SZWFkeTogKCkgPT4gdm9pZFxuICApOiB2b2lkIHtcbiAgICB0aGlzLm9uUGlsbGFyRm9jdXMgPSBvblBpbGxhckZvY3VzO1xuICAgIHRoaXMub25SZWFkeSA9IG9uUmVhZHk7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgneWVsbG93X3JpdmVyX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMveWVsbG93X3JpdmVyX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvdW5zZWxvcl9jb3VydCcsICdhc3NldHMvc3ByaXRlcy9jb3Vuc2Vsb3JfY291cnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd2aWxsYWdlX2dyYW5hcnknLCAnYXNzZXRzL3Nwcml0ZXMvdmlsbGFnZV9ncmFuYXJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZnJvbnRpZXJfdG93ZXInLCAnYXNzZXRzL3Nwcml0ZXMvZnJvbnRpZXJfdG93ZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdkaWtlX3N0YXRlcycsICdhc3NldHMvc3ByaXRlcy9kaWtlX3N0YXRlc180eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNpbVRpbWUgPSAwO1xuICAgIHRoaXMuZmxvb2RQdWxzZSA9IDA7XG4gICAgdGhpcy5kaWtlcyA9IFtdO1xuICAgIHRoaXMubGFiZWxzID0ge307XG5cbiAgICB0aGlzLmJnID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3llbGxvd19yaXZlcl9tYXAnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgdGhpcy5yaXZlckdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIC8vIERpa2Ugc3ByaXRlcyBhbG9uZyB0aGUgWWVsbG93IFJpdmVyIGJlbmRzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIGNvbnN0IGRpa2UgPSB0aGlzLmFkZFxuICAgICAgICAuc3ByaXRlKDAsIDAsICdkaWtlX3N0YXRlcycsIDApXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjY1KVxuICAgICAgICAuc2V0RGVwdGgoNSlcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGRpa2Uub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5vblBpbGxhckZvY3VzPy4oJ2Zsb29kJykpO1xuICAgICAgdGhpcy5kaWtlcy5wdXNoKGRpa2UpO1xuICAgIH1cblxuICAgIHRoaXMuZ3JhbmFyeSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ3ZpbGxhZ2VfZ3JhbmFyeScpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDYpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMuZ3JhbmFyeS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLm9uUGlsbGFyRm9jdXM/LigncmVsaWVmJykpO1xuXG4gICAgdGhpcy5mcm9udGllciA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ2Zyb250aWVyX3Rvd2VyJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjYyKVxuICAgICAgLnNldERlcHRoKDYpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMuZnJvbnRpZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5vblBpbGxhckZvY3VzPy4oJ2Zyb250aWVyJykpO1xuXG4gICAgdGhpcy5jb3Vuc2Vsb3IgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdjb3Vuc2Vsb3JfY291cnQnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNjUpXG4gICAgICAuc2V0RGVwdGgoNyk7XG5cbiAgICAvLyBTdWJ0bGUgZGllZ2V0aWMgbWFwIGxhYmVsc1xuICAgIGNvbnN0IGxhYmVsU3R5bGU6IFBoYXNlci5UeXBlcy5HYW1lT2JqZWN0cy5UZXh0LlRleHRTdHlsZSA9IHtcbiAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgY29sb3I6ICcjMjYxZTE2JyxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ0LCAyMzQsIDIxMiwgMC44NiknLFxuICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH0sXG4gICAgfTtcblxuICAgIHRoaXMubGFiZWxzLmRpa2UgPSB0aGlzLmFkZC50ZXh0KDAsIDAsICdZZWxsb3cgUml2ZXIgRGlrZXMnLCBsYWJlbFN0eWxlKS5zZXRPcmlnaW4oMC41LCAwKS5zZXREZXB0aCg5KTtcbiAgICB0aGlzLmxhYmVscy5ncmFuYXJ5ID0gdGhpcy5hZGQudGV4dCgwLCAwLCAnTG9lc3MgR3JhbmFyaWVzJywgbGFiZWxTdHlsZSkuc2V0T3JpZ2luKDAuNSwgMCkuc2V0RGVwdGgoOSk7XG4gICAgdGhpcy5sYWJlbHMuZnJvbnRpZXIgPSB0aGlzLmFkZC50ZXh0KDAsIDAsICdOb3J0aGVybiBQYXNzJywgbGFiZWxTdHlsZSkuc2V0T3JpZ2luKDAuNSwgMCkuc2V0RGVwdGgoOSk7XG4gICAgdGhpcy5sYWJlbHMuY291cnQgPSB0aGlzLmFkZC50ZXh0KDAsIDAsICdSb3lhbCBaaG91IENvdXJ0JywgbGFiZWxTdHlsZSkuc2V0T3JpZ2luKDAuNSwgMCkuc2V0RGVwdGgoOSk7XG5cbiAgICB0aGlzLndlYXRoZXJHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTIpO1xuICAgIHRoaXMuc3RhaW5HcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTQpO1xuXG4gICAgdGhpcy5pbml0UGFydGljbGVzKCk7XG4gICAgdGhpcy5sYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5ib3VuZFJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuYm91bmRSZXNpemUpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemUpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgaWYgKHRoaXMuY3VycmVudFN0YXRlKSB7XG4gICAgICB0aGlzLnN5bmNTdGF0ZSh0aGlzLmN1cnJlbnRTdGF0ZSwgZmFsc2UpO1xuICAgIH1cbiAgICB0aGlzLm9uUmVhZHk/LigpO1xuICB9XG5cbiAgcHJpdmF0ZSBpbml0UGFydGljbGVzKCk6IHZvaWQge1xuICAgIHRoaXMucml2ZXJQYXJ0aWNsZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQyOyBpKyspIHtcbiAgICAgIHRoaXMucml2ZXJQYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIHQ6IChpIC8gNDIgKyBNYXRoLnJhbmRvbSgpICogMC4wMykgJSAxLFxuICAgICAgICBsYW5lOiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxLjYsXG4gICAgICAgIHNwZWVkOiAwLjAzMiArIE1hdGgucmFuZG9tKCkgKiAwLjAyNSxcbiAgICAgICAgbGVuZ3RoOiAxOCArIE1hdGgucmFuZG9tKCkgKiAyOCxcbiAgICAgICAgYWxwaGE6IDAuMjQgKyBNYXRoLnJhbmRvbSgpICogMC4yNSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMud2VhdGhlckRyb3BzID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA1NjsgaSsrKSB7XG4gICAgICB0aGlzLndlYXRoZXJEcm9wcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgdng6IC0wLjA0IC0gTWF0aC5yYW5kb20oKSAqIDAuMDUsXG4gICAgICAgIHZ5OiAwLjE2ICsgTWF0aC5yYW5kb20oKSAqIDAuMjIsXG4gICAgICAgIHNpemU6IDEuNSArIE1hdGgucmFuZG9tKCkgKiAyLjUsXG4gICAgICAgIGFscGhhOiAwLjIyICsgTWF0aC5yYW5kb20oKSAqIDAuMzUsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmlua1RlbmRyaWxzID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyODsgaSsrKSB7XG4gICAgICB0aGlzLmlua1RlbmRyaWxzLnB1c2goe1xuICAgICAgICBlZGdlOiBpICUgNCxcbiAgICAgICAgcG9zOiAoTWF0aC5mbG9vcihpIC8gNCkgKyAwLjUpIC8gNyArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMDgsXG4gICAgICAgIHJhZGl1czogMzYgKyBNYXRoLnJhbmRvbSgpICogNjgsXG4gICAgICAgIHBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGxheW91dCh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5iZyB8fCB3aWR0aCA8PSAwIHx8IGhlaWdodCA8PSAwKSByZXR1cm47XG5cbiAgICAvLyBDb3ZlciB2aWV3cG9ydCBjbGVhbmx5IHdpdGggdGhlIDIwNDh4MTAyNCBwYXJjaG1lbnQgbWFwXG4gICAgY29uc3Qgc2NhbGVYID0gd2lkdGggLyAyMDQ4O1xuICAgIGNvbnN0IHNjYWxlWSA9IGhlaWdodCAvIDEwMjQ7XG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKTtcbiAgICB0aGlzLmJnLnNldFBvc2l0aW9uKHdpZHRoICogMC41LCBoZWlnaHQgKiAwLjQ4KS5zZXRTY2FsZShiZ1NjYWxlKTtcblxuICAgIC8vIENvbXBhY3QgaGVpZ2h0IGZhY3RvciBmb3IgcGhvbmUgbGFuZHNjYXBlIHNvIHNwcml0ZXMgc3RheSBjbGVhciBvZiB0b3AgYmFyICYgYm90dG9tIGxlZGdlclxuICAgIGNvbnN0IGNvbXBhY3QgPSBoZWlnaHQgPCA0NjA7XG4gICAgY29uc3QgYmFzZVVuaXQgPSBNYXRoLm1pbih3aWR0aCwgaGVpZ2h0KSAvIDcyMDtcbiAgICBjb25zdCBzcHJpdGVTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKGJhc2VVbml0ICogKGNvbXBhY3QgPyAwLjkyIDogMS4wKSwgMC40MiwgMS4xNSk7XG5cbiAgICAvLyBLZWVwIGxhbmRtYXJrcyBpbiB0aGUgc2NlbmljIG1pZGRsZSBiYW5kICh5IGJldHdlZW4gMC4yNSBhbmQgMC41OClcbiAgICBjb25zdCBiYW5kVG9wID0gY29tcGFjdCA/IDAuMjIgOiAwLjI1O1xuICAgIGNvbnN0IGJhbmRNaWQgPSBjb21wYWN0ID8gMC40MCA6IDAuNDU7XG4gICAgY29uc3QgYmFuZExvdyA9IGNvbXBhY3QgPyAwLjQ4IDogMC41NTtcblxuICAgIHRoaXMuZ3JhbmFyeS5zZXRQb3NpdGlvbih3aWR0aCAqIDAuMTksIGhlaWdodCAqIChiYW5kVG9wICsgMC4xMikpLnNldFNjYWxlKDAuMzYgKiBzcHJpdGVTY2FsZSk7XG4gICAgdGhpcy5mcm9udGllci5zZXRQb3NpdGlvbih3aWR0aCAqIDAuODIsIGhlaWdodCAqIChiYW5kVG9wICsgMC4wNykpLnNldFNjYWxlKDAuMzUgKiBzcHJpdGVTY2FsZSk7XG4gICAgdGhpcy5jb3Vuc2Vsb3Iuc2V0UG9zaXRpb24od2lkdGggKiAwLjQ4LCBoZWlnaHQgKiBiYW5kTG93KS5zZXRTY2FsZSgwLjMzICogc3ByaXRlU2NhbGUpO1xuXG4gICAgY29uc3QgZGlrZUNvb3JkcyA9IFtcbiAgICAgIHsgeDogMC4zNCwgeTogYmFuZE1pZCAtIDAuMDIgfSxcbiAgICAgIHsgeDogMC41NiwgeTogYmFuZE1pZCAtIDAuMDUgfSxcbiAgICAgIHsgeDogMC43MCwgeTogYmFuZE1pZCArIDAuMDEgfSxcbiAgICBdO1xuICAgIHRoaXMuZGlrZXMuZm9yRWFjaCgoZGlrZSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBwdCA9IGRpa2VDb29yZHNbaWR4XTtcbiAgICAgIGRpa2Uuc2V0UG9zaXRpb24od2lkdGggKiBwdC54LCBoZWlnaHQgKiBwdC55KS5zZXRTY2FsZSgwLjI0ICogc3ByaXRlU2NhbGUpO1xuICAgIH0pO1xuXG4gICAgY29uc3Qgc2hvd0xhYmVscyA9IGhlaWdodCA+PSA0MTA7XG4gICAgY29uc3QgZm9udFNpemUgPSB3aWR0aCA8IDg2MCA/ICcxMXB4JyA6ICcxM3B4JztcbiAgICBjb25zdCBzZXRMYWJlbCA9IChcbiAgICAgIGxibDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQgfCB1bmRlZmluZWQsXG4gICAgICB4OiBudW1iZXIsXG4gICAgICB5OiBudW1iZXJcbiAgICApID0+IHtcbiAgICAgIGlmICghbGJsKSByZXR1cm47XG4gICAgICBsYmwuc2V0VmlzaWJsZShzaG93TGFiZWxzKS5zZXRGb250U2l6ZShmb250U2l6ZSkuc2V0UG9zaXRpb24oeCwgeSk7XG4gICAgfTtcblxuICAgIHNldExhYmVsKHRoaXMubGFiZWxzLmdyYW5hcnksIHRoaXMuZ3JhbmFyeS54LCB0aGlzLmdyYW5hcnkueSArIDQyICogc3ByaXRlU2NhbGUpO1xuICAgIHNldExhYmVsKHRoaXMubGFiZWxzLmZyb250aWVyLCB0aGlzLmZyb250aWVyLngsIHRoaXMuZnJvbnRpZXIueSArIDQ2ICogc3ByaXRlU2NhbGUpO1xuICAgIHNldExhYmVsKHRoaXMubGFiZWxzLmRpa2UsIHRoaXMuZGlrZXNbMV0ueCwgdGhpcy5kaWtlc1sxXS55ICsgMzQgKiBzcHJpdGVTY2FsZSk7XG4gICAgc2V0TGFiZWwodGhpcy5sYWJlbHMuY291cnQsIHRoaXMuY291bnNlbG9yLngsIHRoaXMuY291bnNlbG9yLnkgKyA0NiAqIHNwcml0ZVNjYWxlKTtcbiAgfVxuXG4gIHN5bmNTdGF0ZShzdGF0ZTogUnVuU3RhdGUsIGFuaW1hdGVFdmVudCA9IGZhbHNlKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50U3RhdGUgPSBzdGF0ZTtcbiAgICBpZiAoIXRoaXMuZGlrZXMubGVuZ3RoKSByZXR1cm47XG5cbiAgICBjb25zdCBicmVhY2hlZCA9IEJvb2xlYW4oc3RhdGUubGFzdFJlcG9ydD8uZGlrZUJyZWFjaGVkKSB8fCBzdGF0ZS5kaWtlcyA8IDMwO1xuICAgIGNvbnN0IGZyYW1lSW5kZXggPSBicmVhY2hlZCA/IDIgOiBzdGF0ZS5kaWtlcyA8IDU1ID8gMSA6IDA7XG5cbiAgICB0aGlzLmRpa2VzLmZvckVhY2goKGRpa2UsIGlkeCkgPT4ge1xuICAgICAgLy8gTWlkZGxlIGRpa2Ugc2hvd3MgYnJlYWNoIG1vc3QgZHJhbWF0aWNhbGx5OyBvdGhlcnMgc2hvdyB3ZWF0aGVyZWQgb3IgYnJlYWNoZWRcbiAgICAgIGNvbnN0IGYgPSBpZHggPT09IDEgPyBmcmFtZUluZGV4IDogTWF0aC5taW4oZnJhbWVJbmRleCwgc3RhdGUuZGlrZXMgPCA0MiA/IDIgOiBmcmFtZUluZGV4KTtcbiAgICAgIGRpa2Uuc2V0RnJhbWUoZik7XG4gICAgfSk7XG5cbiAgICBjb25zdCBzaG93TGFiZWxzID0gdGhpcy5zY2FsZS5oZWlnaHQgPj0gNDEwICYmIHN0YXRlLnNjcmVlbiAhPT0gJ3RpdGxlJztcbiAgICB0aGlzLmxhYmVscy5kaWtlPy5zZXRWaXNpYmxlKHNob3dMYWJlbHMpO1xuICAgIHRoaXMubGFiZWxzLmdyYW5hcnk/LnNldFZpc2libGUoc2hvd0xhYmVscyk7XG4gICAgdGhpcy5sYWJlbHMuZnJvbnRpZXI/LnNldFZpc2libGUoc2hvd0xhYmVscyk7XG4gICAgdGhpcy5sYWJlbHMuY291cnQ/LnNldFZpc2libGUoc2hvd0xhYmVscyk7XG5cbiAgICBpZiAodGhpcy5sYWJlbHMuZGlrZSkge1xuICAgICAgdGhpcy5sYWJlbHMuZGlrZS5zZXRUZXh0KGBSaXZlciBEaWtlcyBcdTIwMjIgJHtzdGF0ZS5kaWtlc30lYCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmxhYmVscy5ncmFuYXJ5KSB7XG4gICAgICB0aGlzLmxhYmVscy5ncmFuYXJ5LnNldFRleHQoYEdyYW5hcmllcyBcdTIwMjIgJHtzdGF0ZS5tb3JhbGV9JWApO1xuICAgIH1cbiAgICBpZiAodGhpcy5sYWJlbHMuZnJvbnRpZXIpIHtcbiAgICAgIHRoaXMubGFiZWxzLmZyb250aWVyLnNldFRleHQoYEZyb250aWVyIFBhc3MgXHUyMDIyICR7c3RhdGUuZnJvbnRpZXJ9JWApO1xuICAgIH1cblxuICAgIC8vIFN1YnRsZSB2aXN1YWwgdGludGluZyBmb3IgZHJvdWdodCAvIHVucmVzdCAvIHNpZWdlXG4gICAgaWYgKHN0YXRlLm1vcmFsZSA8IDQwKSB7XG4gICAgICB0aGlzLmdyYW5hcnkuc2V0VGludCgweGQ5YTc4Yik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZ3JhbmFyeS5jbGVhclRpbnQoKTtcbiAgICB9XG5cbiAgICBpZiAoc3RhdGUuZnJvbnRpZXIgPCA0NSkge1xuICAgICAgdGhpcy5mcm9udGllci5zZXRUaW50KDB4ZDk5YjhjKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5mcm9udGllci5jbGVhclRpbnQoKTtcbiAgICB9XG5cbiAgICBpZiAoYW5pbWF0ZUV2ZW50ICYmIGJyZWFjaGVkKSB7XG4gICAgICB0aGlzLmZsb29kUHVsc2UgPSAxLjA7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgzODAsIDAuMDA0NSk7XG4gICAgfSBlbHNlIGlmIChhbmltYXRlRXZlbnQpIHtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLmZsYXNoKDIyMCwgMjQ1LCAyMzIsIDIwMCwgZmFsc2UpO1xuICAgIH1cbiAgfVxuXG4gIGdldENvdW5zZWxvclBvc2l0aW9uKCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IE1hdGgucm91bmQodGhpcy5jb3Vuc2Vsb3I/LnggPz8gMCksXG4gICAgICB5OiBNYXRoLnJvdW5kKHRoaXMuY291bnNlbG9yPy55ID8/IDApLFxuICAgIH07XG4gIH1cblxuICBzdGVwU2ltdWxhdGlvbihkdFNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zaW1UaW1lICs9IGR0U2VjO1xuICAgIGlmICh0aGlzLmZsb29kUHVsc2UgPiAwKSB7XG4gICAgICB0aGlzLmZsb29kUHVsc2UgPSBNYXRoLm1heCgwLCB0aGlzLmZsb29kUHVsc2UgLSBkdFNlYyAqIDAuNDUpO1xuICAgIH1cbiAgICB0aGlzLmRyYXdSaXZlckN1cnJlbnRzKGR0U2VjKTtcbiAgICB0aGlzLmRyYXdXZWF0aGVyKGR0U2VjKTtcbiAgICB0aGlzLmRyYXdJbmtTdGFpbnMoKTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHRTZWMgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMDUpO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHRTZWMpO1xuICB9XG5cbiAgcHJpdmF0ZSByaXZlckNlbnRlclkodDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IG51bWJlciB7XG4gICAgLy8gRm9sbG93cyB0aGUgd2luZGluZyBZZWxsb3cgUml2ZXIgUy1jdXJ2ZSBhY3Jvc3MgdGhlIHBhaW50ZWQgcGFyY2htZW50IG1hcFxuICAgIGNvbnN0IGJhc2UgPSBoZWlnaHQgKiAwLjUwO1xuICAgIGNvbnN0IHdhdmUgPSBNYXRoLnNpbih0ICogTWF0aC5QSSAqIDMuMSAtIDAuNSkgKiBoZWlnaHQgKiAwLjA1NTtcbiAgICByZXR1cm4gYmFzZSArIHdhdmU7XG4gIH1cblxuICBwcml2YXRlIGRyYXdSaXZlckN1cnJlbnRzKGR0U2VjOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgaWYgKCF0aGlzLnJpdmVyR3JhcGhpY3MgfHwgdyA8PSAwIHx8IGggPD0gMCkgcmV0dXJuO1xuXG4gICAgdGhpcy5yaXZlckdyYXBoaWNzLmNsZWFyKCk7XG4gICAgY29uc3Qgc2Vhc29uOiBTZWFzb24gPSB0aGlzLmN1cnJlbnRTdGF0ZVxuICAgICAgPyBnZXRTZWFzb25OYW1lKHRoaXMuY3VycmVudFN0YXRlLnNlYXNvbkluZGV4KVxuICAgICAgOiAnU3ByaW5nJztcbiAgICBjb25zdCBzdGFpbiA9IHRoaXMuY3VycmVudFN0YXRlPy5mbG9vZFN0YWluID8/IDA7XG4gICAgY29uc3QgaXNTdXJnaW5nID0gc2Vhc29uID09PSAnU3VtbWVyJyB8fCBzdGFpbiA+IDAuMzU7XG4gICAgY29uc3Qgc3BlZWRNdWwgPSBpc1N1cmdpbmcgPyAyLjEgOiBzZWFzb24gPT09ICdXaW50ZXInID8gMC41NSA6IDEuMDtcbiAgICBjb25zdCBzdHJva2VDb2xvciA9IHN0YWluID4gMC4zNSA/IDB4MWQyNjJiIDogc2Vhc29uID09PSAnU3VtbWVyJyA/IDB4NmY1NzMyIDogMHg5YzdiNDM7XG5cbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5yaXZlclBhcnRpY2xlcykge1xuICAgICAgcC50ID0gKHAudCArIHAuc3BlZWQgKiBzcGVlZE11bCAqIGR0U2VjKSAlIDE7XG4gICAgICBjb25zdCB4MSA9IHAudCAqIHc7XG4gICAgICBjb25zdCB5MSA9IHRoaXMucml2ZXJDZW50ZXJZKHAudCwgaCkgKyBwLmxhbmUgKiAoaCAqIDAuMDI2KTtcbiAgICAgIGNvbnN0IHQyID0gTWF0aC5taW4oMSwgcC50ICsgcC5sZW5ndGggLyBNYXRoLm1heCh3LCA2MDApKTtcbiAgICAgIGNvbnN0IHgyID0gdDIgKiB3O1xuICAgICAgY29uc3QgeTIgPSB0aGlzLnJpdmVyQ2VudGVyWSh0MiwgaCkgKyBwLmxhbmUgKiAoaCAqIDAuMDI2KTtcblxuICAgICAgdGhpcy5yaXZlckdyYXBoaWNzLmxpbmVTdHlsZShcbiAgICAgICAgaXNTdXJnaW5nID8gMi40IDogMS42LFxuICAgICAgICBzdHJva2VDb2xvcixcbiAgICAgICAgcC5hbHBoYSAqIChpc1N1cmdpbmcgPyAxLjI1IDogMC44NSlcbiAgICAgICk7XG4gICAgICB0aGlzLnJpdmVyR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLnJpdmVyR3JhcGhpY3MubW92ZVRvKHgxLCB5MSk7XG4gICAgICB0aGlzLnJpdmVyR3JhcGhpY3MubGluZVRvKHgyLCB5Mik7XG4gICAgICB0aGlzLnJpdmVyR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIFN1YnRsZSByaXNpbmcgaW5jZW5zZSB3aXNwcyBhYm92ZSB0aGUgcm95YWwgYnJvbnplIGRpbmcgdmVzc2VsXG4gICAgaWYgKHRoaXMuY291bnNlbG9yKSB7XG4gICAgICBjb25zdCBiYXNlWCA9IHRoaXMuY291bnNlbG9yLnggKyAxMjtcbiAgICAgIGNvbnN0IGJhc2VZID0gdGhpcy5jb3Vuc2Vsb3IueSAtIDE2O1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICAgICAgY29uc3QgcGhhc2UgPSAodGhpcy5zaW1UaW1lICogMC40NSArIGkgKiAwLjI1KSAlIDE7XG4gICAgICAgIGNvbnN0IHd4ID0gYmFzZVggKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAyLjEgKyBpICogMS43KSAqICg1ICsgcGhhc2UgKiAxMCk7XG4gICAgICAgIGNvbnN0IHd5ID0gYmFzZVkgLSBwaGFzZSAqIDQyO1xuICAgICAgICBjb25zdCBhbHBoYSA9ICgxIC0gcGhhc2UpICogMC4yODtcbiAgICAgICAgdGhpcy5yaXZlckdyYXBoaWNzLmZpbGxTdHlsZSgweDRiNDQzYiwgYWxwaGEpO1xuICAgICAgICB0aGlzLnJpdmVyR3JhcGhpY3MuZmlsbENpcmNsZSh3eCwgd3ksIDIuMiArIHBoYXNlICogNC4yKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdXZWF0aGVyKGR0U2VjOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgaWYgKCF0aGlzLndlYXRoZXJHcmFwaGljcyB8fCB3IDw9IDAgfHwgaCA8PSAwKSByZXR1cm47XG5cbiAgICB0aGlzLndlYXRoZXJHcmFwaGljcy5jbGVhcigpO1xuICAgIGNvbnN0IHNlYXNvbjogU2Vhc29uID0gdGhpcy5jdXJyZW50U3RhdGVcbiAgICAgID8gZ2V0U2Vhc29uTmFtZSh0aGlzLmN1cnJlbnRTdGF0ZS5zZWFzb25JbmRleClcbiAgICAgIDogJ1NwcmluZyc7XG5cbiAgICBmb3IgKGNvbnN0IGQgb2YgdGhpcy53ZWF0aGVyRHJvcHMpIHtcbiAgICAgIGNvbnN0IHNwZWVkTXVsID0gc2Vhc29uID09PSAnU3VtbWVyJyA/IDIuNCA6IHNlYXNvbiA9PT0gJ1dpbnRlcicgPyAwLjQ1IDogMC42NTtcbiAgICAgIGQueCA9IChkLnggKyBkLnZ4ICogc3BlZWRNdWwgKiBkdFNlYyArIDEpICUgMTtcbiAgICAgIGQueSA9IChkLnkgKyBkLnZ5ICogc3BlZWRNdWwgKiBkdFNlYykgJSAxO1xuXG4gICAgICBjb25zdCBweCA9IGQueCAqIHc7XG4gICAgICBjb25zdCBweSA9IGQueSAqIGg7XG5cbiAgICAgIGlmIChzZWFzb24gPT09ICdTdW1tZXInKSB7XG4gICAgICAgIC8vIFNsYW50ZWQgaW5rLXdhc2ggbW9uc29vbiByYWluIHN0cmVha3NcbiAgICAgICAgdGhpcy53ZWF0aGVyR3JhcGhpY3MubGluZVN0eWxlKDEuMywgMHgyNjMyMzgsIGQuYWxwaGEgKiAwLjg1KTtcbiAgICAgICAgdGhpcy53ZWF0aGVyR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLm1vdmVUbyhweCwgcHkpO1xuICAgICAgICB0aGlzLndlYXRoZXJHcmFwaGljcy5saW5lVG8ocHggLSA3LCBweSArIDE2KTtcbiAgICAgICAgdGhpcy53ZWF0aGVyR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgICAgfSBlbHNlIGlmIChzZWFzb24gPT09ICdBdXR1bW4nKSB7XG4gICAgICAgIC8vIERyaWZ0aW5nIGdvbGRlbiBsb2VzcyBsZWF2ZXNcbiAgICAgICAgdGhpcy53ZWF0aGVyR3JhcGhpY3MuZmlsbFN0eWxlKDB4YjU3YzJlLCBkLmFscGhhICogMC44NSk7XG4gICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmZpbGxFbGxpcHNlKHB4LCBweSwgZC5zaXplICogMi4yLCBkLnNpemUpO1xuICAgICAgfSBlbHNlIGlmIChzZWFzb24gPT09ICdXaW50ZXInKSB7XG4gICAgICAgIC8vIFNvZnQgaW5rLXdhc2ggc25vdyBtb3Rlc1xuICAgICAgICB0aGlzLndlYXRoZXJHcmFwaGljcy5maWxsU3R5bGUoMHhmOWY1ZWIsIGQuYWxwaGEgKiAwLjk1KTtcbiAgICAgICAgdGhpcy53ZWF0aGVyR3JhcGhpY3MuZmlsbENpcmNsZShweCwgcHksIGQuc2l6ZSAqIDAuOSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBTcHJpbmcgYmxvc3NvbXMgJiByaXZlciBtaXN0IG1vdGVzXG4gICAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmZpbGxTdHlsZSgweGQ4YTM5ZCwgZC5hbHBoYSAqIDAuNjUpO1xuICAgICAgICB0aGlzLndlYXRoZXJHcmFwaGljcy5maWxsQ2lyY2xlKHB4LCBweSwgZC5zaXplICogMC44NSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3SW5rU3RhaW5zKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBpZiAoIXRoaXMuc3RhaW5HcmFwaGljcyB8fCB3IDw9IDAgfHwgaCA8PSAwKSByZXR1cm47XG5cbiAgICB0aGlzLnN0YWluR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBjb25zdCBzdGFpbiA9IE1hdGgubWluKDEsICh0aGlzLmN1cnJlbnRTdGF0ZT8uZmxvb2RTdGFpbiA/PyAwKSArIHRoaXMuZmxvb2RQdWxzZSAqIDAuMzUpO1xuICAgIGlmIChzdGFpbiA8PSAwLjAyKSByZXR1cm47XG5cbiAgICAvLyBPcmdhbmljIHN1bWktZSBpbmsgYmxlZWRzIGNyZWVwaW5nIGluIGZyb20gdGhlIHBhcmNobWVudCBlZGdlc1xuICAgIGZvciAoY29uc3QgdCBvZiB0aGlzLmlua1RlbmRyaWxzKSB7XG4gICAgICBjb25zdCB3b2JibGUgPSAxICsgTWF0aC5zaW4odGhpcy5zaW1UaW1lICogMS40ICsgdC5waGFzZSkgKiAwLjE7XG4gICAgICBjb25zdCByID0gdC5yYWRpdXMgKiAoMC40NSArIHN0YWluICogMC45NSkgKiB3b2JibGU7XG4gICAgICBsZXQgY3ggPSAwO1xuICAgICAgbGV0IGN5ID0gMDtcbiAgICAgIGlmICh0LmVkZ2UgPT09IDApIHtcbiAgICAgICAgY3ggPSB0LnBvcyAqIHc7XG4gICAgICAgIGN5ID0gLXIgKiAwLjI1O1xuICAgICAgfSBlbHNlIGlmICh0LmVkZ2UgPT09IDEpIHtcbiAgICAgICAgY3ggPSB3ICsgciAqIDAuMjU7XG4gICAgICAgIGN5ID0gdC5wb3MgKiBoO1xuICAgICAgfSBlbHNlIGlmICh0LmVkZ2UgPT09IDIpIHtcbiAgICAgICAgY3ggPSB0LnBvcyAqIHc7XG4gICAgICAgIGN5ID0gaCArIHIgKiAwLjI1O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY3ggPSAtciAqIDAuMjU7XG4gICAgICAgIGN5ID0gdC5wb3MgKiBoO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnN0YWluR3JhcGhpY3MuZmlsbFN0eWxlKDB4MTQxYTFlLCBzdGFpbiAqIDAuMjQpO1xuICAgICAgdGhpcy5zdGFpbkdyYXBoaWNzLmZpbGxDaXJjbGUoY3gsIGN5LCByKTtcbiAgICAgIHRoaXMuc3RhaW5HcmFwaGljcy5maWxsU3R5bGUoMHgxZjI4MmUsIHN0YWluICogMC4xNik7XG4gICAgICB0aGlzLnN0YWluR3JhcGhpY3MuZmlsbENpcmNsZShjeCwgY3ksIHIgKiAxLjM4KTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBEZWNyZWVJZCxcbiAgTGlmZXRpbWVSZWNvcmRzLFxuICBQaWxsYXJJZCxcbiAgUnVuU3RhdGUsXG4gIFNlYXNvblJlcG9ydCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgREVDUkVFUyxcbiAgUElMTEFSX0NPU1RTLFxuICBUQVJHRVRfVklDVE9SWV9UVVJOUyxcbiAgY2FuQWZmb3JkLFxuICBnZXRTZWFzb25OYW1lLFxuICBnZXRUb3RhbENvc3RzLFxufSBmcm9tICcuLi9zaW11bGF0aW9uJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblN0YXJ0TmV3OiAoKSA9PiB2b2lkO1xuICBvbkNvbnRpbnVlOiAoKSA9PiB2b2lkO1xuICBvbkFkanVzdFBpbGxhcjogKHBpbGxhcjogUGlsbGFySWQsIGRlbHRhOiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uU2VsZWN0RGVjcmVlOiAoZGVjcmVlSWQ6IERlY3JlZUlkKSA9PiB2b2lkO1xuICBvblNlYWxTZWFzb246ICgpID0+IHZvaWQ7XG4gIG9uRGlzbWlzc0Nocm9uaWNsZTogKCkgPT4gdm9pZDtcbiAgb25Db250aW51ZUVuZGxlc3M6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzO1xuXG4gIHByaXZhdGUgdG9wQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1iYXInKSE7XG4gIHByaXZhdGUgbGVkZ2VyRG9jayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWRnZXItZG9jaycpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBtb2RhbE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBpbmtTdGFpbk92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5rLXN0YWluLW92ZXJsYXknKSE7XG5cbiAgcHJpdmF0ZSBzZWFzb25TZWFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYXNvbi1zZWFsJykhO1xuICBwcml2YXRlIHNlYXNvblRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYXNvbi10aXRsZScpITtcbiAgcHJpdmF0ZSBmb3JlY2FzdFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmb3JlY2FzdC10YWcnKSE7XG4gIHByaXZhdGUgbWFuZGF0ZVZhbHVlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hbmRhdGUtdmFsdWUnKSE7XG4gIHByaXZhdGUgbWFuZGF0ZURlbHRhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hbmRhdGUtZGVsdGEnKSE7XG4gIHByaXZhdGUgbWFuZGF0ZUJhckZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFuZGF0ZS1iYXItZmlsbCcpITtcbiAgcHJpdmF0ZSBicm9uemVUb3RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdicm9uemUtdG90YWwnKSE7XG4gIHByaXZhdGUgYnJvbnplUmVtYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jyb256ZS1yZW1haW4nKSE7XG4gIHByaXZhdGUgZ3JhaW5Ub3RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdncmFpbi10b3RhbCcpITtcbiAgcHJpdmF0ZSBncmFpblJlbWFpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdncmFpbi1yZW1haW4nKSE7XG5cbiAgcHJpdmF0ZSBzdGF0RGlrZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1kaWtlcycpITtcbiAgcHJpdmF0ZSBiYXJEaWtlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItZGlrZXMnKSE7XG4gIHByaXZhdGUgYWxsb2NGbG9vZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGxvYy1mbG9vZCcpITtcbiAgcHJpdmF0ZSBjb3N0Rmxvb2QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29zdC1mbG9vZCcpITtcblxuICBwcml2YXRlIHN0YXRGcm9udGllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWZyb250aWVyJykhO1xuICBwcml2YXRlIGJhckZyb250aWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1mcm9udGllcicpITtcbiAgcHJpdmF0ZSBhbGxvY0Zyb250aWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsbG9jLWZyb250aWVyJykhO1xuICBwcml2YXRlIGNvc3RGcm9udGllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb3N0LWZyb250aWVyJykhO1xuXG4gIHByaXZhdGUgc3RhdE1vcmFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LW1vcmFsZScpITtcbiAgcHJpdmF0ZSBiYXJNb3JhbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLW1vcmFsZScpITtcbiAgcHJpdmF0ZSBhbGxvY1JlbGllZiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGxvYy1yZWxpZWYnKSE7XG4gIHByaXZhdGUgY29zdFJlbGllZiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb3N0LXJlbGllZicpITtcblxuICBwcml2YXRlIGRlY3JlZXNDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVjcmVlcy1jb250YWluZXInKSE7XG4gIHByaXZhdGUgc2VhbEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFsLXNlYXNvbi1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzZWFsU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYWwtc3ViJykhO1xuXG4gIHByaXZhdGUgc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhcnQtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgY29udGludWVCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udGludWUtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVSZWNvcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtcmVjb3JkJykhO1xuXG4gIHByaXZhdGUgbXV0ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtdXRlLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGhlbHBCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIG1vZGFsS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWtpY2tlcicpITtcbiAgcHJpdmF0ZSBtb2RhbFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXRpdGxlJykhO1xuICBwcml2YXRlIG1vZGFsQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1ib2R5JykhO1xuICBwcml2YXRlIG1vZGFsRGVsdGFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWRlbHRhcycpITtcbiAgcHJpdmF0ZSBtb2RhbEZvb3RlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1mb290ZXInKSE7XG5cbiAgcHJpdmF0ZSBndWlkZU9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0UmVuZGVyZWRTdGF0ZTogUnVuU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZWNvcmRzOiBMaWZldGltZVJlY29yZHMgPSB7IGJlc3RTY29yZTogMCwgZ29sZGVuQWdlczogMCwgbG9uZ2VzdFJlaWduOiAwIH07XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBIdWRDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25TdGFydE5ldygpKTtcbiAgICB0aGlzLmNvbnRpbnVlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Db250aW51ZSgpKTtcbiAgICB0aGlzLnNlYWxCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblNlYWxTZWFzb24oKSk7XG5cbiAgICB0aGlzLm11dGVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5tdXRlQnRuLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcbiAgICB9KTtcblxuICAgIHRoaXMuaGVscEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMub3Blbkd1aWRlTW9kYWwoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuc3RlcC1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgcGlsbGFyID0gYnRuLmRhdGFzZXQucGlsbGFyIGFzIFBpbGxhcklkO1xuICAgICAgICBjb25zdCBkaXIgPSBOdW1iZXIoYnRuLmRhdGFzZXQuZGlyKTtcbiAgICAgICAgaWYgKHBpbGxhciAmJiBOdW1iZXIuaXNGaW5pdGUoZGlyKSkge1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQWRqdXN0UGlsbGFyKHBpbGxhciwgZGlyKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBzZXRNdXRlTGFiZWwobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVCdG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICB9XG5cbiAgc2V0UmVjb3JkcyhyZWNvcmRzOiBMaWZldGltZVJlY29yZHMsIGhhc1NhdmVkUnVuOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5yZWNvcmRzID0gcmVjb3JkcztcbiAgICB0aGlzLmNvbnRpbnVlQnRuLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFoYXNTYXZlZFJ1bik7XG4gICAgaWYgKHJlY29yZHMuYmVzdFNjb3JlID4gMCkge1xuICAgICAgdGhpcy50aXRsZVJlY29yZC50ZXh0Q29udGVudCA9IGBCZXN0IE1hbmRhdGUgU2NvcmU6ICR7cmVjb3Jkcy5iZXN0U2NvcmV9IFx1MjAyMiBHb2xkZW4gQWdlczogJHtyZWNvcmRzLmdvbGRlbkFnZXN9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50aXRsZVJlY29yZC50ZXh0Q29udGVudCA9ICdQcmVzZXJ2ZSB0aGUgTWFuZGF0ZSBhY3Jvc3MgMTIgU2Vhc29ucyB0byByZWFjaCBhIEdvbGRlbiBBZ2UuJztcbiAgICB9XG4gIH1cblxuICBmb2N1c1BpbGxhcihwaWxsYXI6IFBpbGxhcklkKTogdm9pZCB7XG4gICAgY29uc3Qgc2xpcHMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignLnBpbGxhci1zbGlwJyk7XG4gICAgc2xpcHMuZm9yRWFjaCgocykgPT4gcy5jbGFzc0xpc3QucmVtb3ZlKCdmb2N1c2VkJykpO1xuICAgIGNvbnN0IHRhcmdldCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBzbGlwLSR7cGlsbGFyfWApO1xuICAgIGlmICh0YXJnZXQpIHtcbiAgICAgIHRhcmdldC5jbGFzc0xpc3QuYWRkKCdmb2N1c2VkJyk7XG4gICAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB0YXJnZXQuY2xhc3NMaXN0LnJlbW92ZSgnZm9jdXNlZCcpLCAxNDAwKTtcbiAgICB9XG4gIH1cblxuICByZW5kZXIoc3RhdGU6IFJ1blN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5sYXN0UmVuZGVyZWRTdGF0ZSA9IHN0YXRlO1xuICAgIGNvbnN0IHNlYXNvbiA9IGdldFNlYXNvbk5hbWUoc3RhdGUuc2Vhc29uSW5kZXgpO1xuXG4gICAgLy8gSW5rLXdhc2ggZmxvb2QgYm9yZGVyIHN0YWluXG4gICAgdGhpcy5pbmtTdGFpbk92ZXJsYXkuc3R5bGUub3BhY2l0eSA9IFN0cmluZyhNYXRoLm1heCgwLCBNYXRoLm1pbigwLjk1LCBzdGF0ZS5mbG9vZFN0YWluKSkpO1xuXG4gICAgLy8gVmlzaWJpbGl0eSBwZXIgc2NyZWVuXG4gICAgY29uc3Qgb25UaXRsZSA9IHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICBjb25zdCBoYXNNb2RhbCA9XG4gICAgICB0aGlzLmd1aWRlT3BlbiB8fFxuICAgICAgc3RhdGUuc2NyZWVuID09PSAnY2hyb25pY2xlJyB8fFxuICAgICAgc3RhdGUuc2NyZWVuID09PSAndmljdG9yeScgfHxcbiAgICAgIHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFvblRpdGxlKTtcbiAgICB0aGlzLnRvcEJhci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBvblRpdGxlIHx8IGhhc01vZGFsKTtcbiAgICB0aGlzLmxlZGdlckRvY2suY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgb25UaXRsZSB8fCBoYXNNb2RhbCk7XG5cbiAgICBpZiAob25UaXRsZSkge1xuICAgICAgdGhpcy5tb2RhbE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmd1aWRlT3BlbiA9IGZhbHNlO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRvcCBJbXBlcmlhbCBCYXJcbiAgICB0aGlzLnNlYXNvblNlYWwudGV4dENvbnRlbnQgPSBgWSR7c3RhdGUueWVhcn1gO1xuICAgIHRoaXMuc2Vhc29uVGl0bGUudGV4dENvbnRlbnQgPSBgWWVhciAke3N0YXRlLnllYXJ9IFx1MjAyMiAke3NlYXNvbn0gKCR7c3RhdGUudHVybn0vJHtzdGF0ZS5lbmRsZXNzID8gJ1x1MjIxRScgOiBUQVJHRVRfVklDVE9SWV9UVVJOU30pYDtcbiAgICB0aGlzLmZvcmVjYXN0VGFnLnRleHRDb250ZW50ID0gYEZvcmVjYXN0OiAke3N0YXRlLmZvcmVjYXN0TGFiZWx9YDtcbiAgICBjb25zdCBpc0NhbG0gPSBzdGF0ZS5mb3JlY2FzdCA9PT0gJ3JpdmVyX3RoYXcnIHx8IHN0YXRlLmZvcmVjYXN0ID09PSAnZ29sZGVuX2hhcnZlc3QnO1xuICAgIHRoaXMuZm9yZWNhc3RUYWcuY2xhc3NMaXN0LnRvZ2dsZSgnY2FsbScsIGlzQ2FsbSk7XG5cbiAgICB0aGlzLm1hbmRhdGVWYWx1ZS50ZXh0Q29udGVudCA9IGAke3N0YXRlLm1hbmRhdGV9YDtcbiAgICB0aGlzLm1hbmRhdGVCYXJGaWxsLnN0eWxlLndpZHRoID0gYCR7c3RhdGUubWFuZGF0ZX0lYDtcbiAgICBpZiAoc3RhdGUubGFzdE1hbmRhdGVEZWx0YSA9PT0gMCkge1xuICAgICAgdGhpcy5tYW5kYXRlRGVsdGEudGV4dENvbnRlbnQgPSAnQmFsYW5jZWQnO1xuICAgICAgdGhpcy5tYW5kYXRlRGVsdGEuY2xhc3NOYW1lID0gJ3Bvcyc7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS5sYXN0TWFuZGF0ZURlbHRhID4gMCkge1xuICAgICAgdGhpcy5tYW5kYXRlRGVsdGEudGV4dENvbnRlbnQgPSBgKyR7c3RhdGUubGFzdE1hbmRhdGVEZWx0YX1gO1xuICAgICAgdGhpcy5tYW5kYXRlRGVsdGEuY2xhc3NOYW1lID0gJ3Bvcyc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubWFuZGF0ZURlbHRhLnRleHRDb250ZW50ID0gYCR7c3RhdGUubGFzdE1hbmRhdGVEZWx0YX1gO1xuICAgICAgdGhpcy5tYW5kYXRlRGVsdGEuY2xhc3NOYW1lID0gJ25lZyc7XG4gICAgfVxuXG4gICAgY29uc3QgY29zdHMgPSBnZXRUb3RhbENvc3RzKHN0YXRlLmFsbG9jYXRpb25zLCBzdGF0ZS5zZWxlY3RlZERlY3JlZSk7XG4gICAgY29uc3QgcmVtQnJvbnplID0gc3RhdGUuYnJvbnplIC0gY29zdHMuYnJvbnplO1xuICAgIGNvbnN0IHJlbUdyYWluID0gc3RhdGUuZ3JhaW4gLSBjb3N0cy5ncmFpbjtcbiAgICB0aGlzLmJyb256ZVRvdGFsLnRleHRDb250ZW50ID0gYCR7c3RhdGUuYnJvbnplfWA7XG4gICAgdGhpcy5icm9uemVSZW1haW4udGV4dENvbnRlbnQgPSBgJHtyZW1Ccm9uemV9IGxlZnRgO1xuICAgIHRoaXMuYnJvbnplUmVtYWluLmNsYXNzTGlzdC50b2dnbGUoJ2xvdycsIHJlbUJyb256ZSA8IDE1KTtcbiAgICB0aGlzLmdyYWluVG90YWwudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5ncmFpbn1gO1xuICAgIHRoaXMuZ3JhaW5SZW1haW4udGV4dENvbnRlbnQgPSBgJHtyZW1HcmFpbn0gbGVmdGA7XG4gICAgdGhpcy5ncmFpblJlbWFpbi5jbGFzc0xpc3QudG9nZ2xlKCdsb3cnLCByZW1HcmFpbiA8IDE1KTtcblxuICAgIC8vIFBpbGxhcnNcbiAgICB0aGlzLnJlbmRlck1ldGVyKHRoaXMuc3RhdERpa2VzLCB0aGlzLmJhckRpa2VzLCBgRGlrZXMgJHtzdGF0ZS5kaWtlc30lYCwgc3RhdGUuZGlrZXMpO1xuICAgIHRoaXMucmVuZGVyTWV0ZXIodGhpcy5zdGF0RnJvbnRpZXIsIHRoaXMuYmFyRnJvbnRpZXIsIGBQYXNzICR7c3RhdGUuZnJvbnRpZXJ9JWAsIHN0YXRlLmZyb250aWVyKTtcbiAgICB0aGlzLnJlbmRlck1ldGVyKHRoaXMuc3RhdE1vcmFsZSwgdGhpcy5iYXJNb3JhbGUsIGBNb3JhbGUgJHtzdGF0ZS5tb3JhbGV9JWAsIHN0YXRlLm1vcmFsZSk7XG5cbiAgICB0aGlzLmFsbG9jRmxvb2QudGV4dENvbnRlbnQgPSBgVGllciAke3N0YXRlLmFsbG9jYXRpb25zLmZsb29kfWA7XG4gICAgdGhpcy5jb3N0Rmxvb2QudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5hbGxvY2F0aW9ucy5mbG9vZCAqIFBJTExBUl9DT1NUUy5mbG9vZC5icm9uemVQZXJUaWVyfUIgXHUyMDIyICR7c3RhdGUuYWxsb2NhdGlvbnMuZmxvb2QgKiBQSUxMQVJfQ09TVFMuZmxvb2QuZ3JhaW5QZXJUaWVyfUdgO1xuXG4gICAgdGhpcy5hbGxvY0Zyb250aWVyLnRleHRDb250ZW50ID0gYFRpZXIgJHtzdGF0ZS5hbGxvY2F0aW9ucy5mcm9udGllcn1gO1xuICAgIHRoaXMuY29zdEZyb250aWVyLnRleHRDb250ZW50ID0gYCR7c3RhdGUuYWxsb2NhdGlvbnMuZnJvbnRpZXIgKiBQSUxMQVJfQ09TVFMuZnJvbnRpZXIuYnJvbnplUGVyVGllcn1CIFx1MjAyMiAke3N0YXRlLmFsbG9jYXRpb25zLmZyb250aWVyICogUElMTEFSX0NPU1RTLmZyb250aWVyLmdyYWluUGVyVGllcn1HYDtcblxuICAgIHRoaXMuYWxsb2NSZWxpZWYudGV4dENvbnRlbnQgPSBgVGllciAke3N0YXRlLmFsbG9jYXRpb25zLnJlbGllZn1gO1xuICAgIHRoaXMuY29zdFJlbGllZi50ZXh0Q29udGVudCA9IGAke3N0YXRlLmFsbG9jYXRpb25zLnJlbGllZiAqIFBJTExBUl9DT1NUUy5yZWxpZWYuYnJvbnplUGVyVGllcn1CIFx1MjAyMiAke3N0YXRlLmFsbG9jYXRpb25zLnJlbGllZiAqIFBJTExBUl9DT1NUUy5yZWxpZWYuZ3JhaW5QZXJUaWVyfUdgO1xuXG4gICAgLy8gRW5hYmxlL2Rpc2FibGUgKy8tIGJ1dHRvbnMgYmFzZWQgb24gMC4uMyBib3VuZHMgYW5kIGJ1ZGdldFxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuc3RlcC1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGNvbnN0IHBpbGxhciA9IGJ0bi5kYXRhc2V0LnBpbGxhciBhcyBQaWxsYXJJZDtcbiAgICAgIGNvbnN0IGRpciA9IE51bWJlcihidG4uZGF0YXNldC5kaXIpO1xuICAgICAgY29uc3QgY3VyID0gc3RhdGUuYWxsb2NhdGlvbnNbcGlsbGFyXTtcbiAgICAgIGlmIChkaXIgPCAwKSB7XG4gICAgICAgIGJ0bi5kaXNhYmxlZCA9IGN1ciA8PSAwO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgbmV4dEFsbG9jID0geyAuLi5zdGF0ZS5hbGxvY2F0aW9ucywgW3BpbGxhcl06IGN1ciArIDEgfTtcbiAgICAgICAgYnRuLmRpc2FibGVkID0gY3VyID49IDMgfHwgIWNhbkFmZm9yZChzdGF0ZSwgbmV4dEFsbG9jLCBzdGF0ZS5zZWxlY3RlZERlY3JlZSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBEZWNyZWVzXG4gICAgdGhpcy5kZWNyZWVzQ29udGFpbmVyLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgZGVjSWQgb2Ygc3RhdGUuYXZhaWxhYmxlRGVjcmVlcykge1xuICAgICAgY29uc3QgZGVmID0gREVDUkVFU1tkZWNJZF07XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gYGRlY3JlZS1idG4ke3N0YXRlLnNlbGVjdGVkRGVjcmVlID09PSBkZWNJZCA/ICcgc2VsZWN0ZWQnIDogJyd9YDtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJkZWNyZWUtbmFtZVwiPiR7ZGVmLm5hbWV9PC9zcGFuPjxzcGFuIGNsYXNzPVwiZGVjcmVlLWRlc2NcIj4ke2RlZi5zaG9ydERlc2N9PC9zcGFuPmA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdERlY3JlZShkZWNJZCkpO1xuICAgICAgdGhpcy5kZWNyZWVzQ29udGFpbmVyLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgdGhpcy5zZWFsU3ViLnRleHRDb250ZW50ID0gYEVuZCAke3NlYXNvbn1gO1xuXG4gICAgLy8gTW9kYWxzIChDaHJvbmljbGUgLyBWaWN0b3J5IC8gR2FtZSBPdmVyKVxuICAgIGlmICh0aGlzLmd1aWRlT3Blbikge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdjaHJvbmljbGUnICYmIHN0YXRlLmxhc3RSZXBvcnQpIHtcbiAgICAgIHRoaXMuc2hvd0Nocm9uaWNsZU1vZGFsKHN0YXRlLmxhc3RSZXBvcnQpO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuc2NyZWVuID09PSAndmljdG9yeScpIHtcbiAgICAgIHRoaXMuc2hvd0VuZE1vZGFsKHN0YXRlLCB0cnVlKTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5zaG93RW5kTW9kYWwoc3RhdGUsIGZhbHNlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5tb2RhbE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJNZXRlcihcbiAgICBsYWJlbEVsOiBIVE1MRWxlbWVudCxcbiAgICBiYXJFbDogSFRNTEVsZW1lbnQsXG4gICAgdGV4dDogc3RyaW5nLFxuICAgIHZhbDogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGxhYmVsRWwudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIGJhckVsLnN0eWxlLndpZHRoID0gYCR7dmFsfSVgO1xuICAgIGNvbnN0IGNscyA9IHZhbCA8IDQwID8gJ2RhbmdlcicgOiB2YWwgPCA1OCA/ICd3YXJuJyA6ICcnO1xuICAgIGxhYmVsRWwuY2xhc3NOYW1lID0gYHBpbGxhci1zdGF0ICR7Y2xzfWAudHJpbSgpO1xuICAgIGJhckVsLmNsYXNzTmFtZSA9IGBtaW5pLW1ldGVyLWZpbGwgJHtjbHN9YC50cmltKCk7XG4gIH1cblxuICBwcml2YXRlIHNob3dDaHJvbmljbGVNb2RhbChyZXBvcnQ6IFNlYXNvblJlcG9ydCk6IHZvaWQge1xuICAgIHRoaXMubW9kYWxLaWNrZXIudGV4dENvbnRlbnQgPSBgWWVhciAke3JlcG9ydC55ZWFyfSBcdTIwMjIgJHtyZXBvcnQuc2Vhc29ufSBDaHJvbmljbGVgO1xuICAgIHRoaXMubW9kYWxLaWNrZXIuY2xhc3NOYW1lID0gYGNocm9uaWNsZS1raWNrZXIke3JlcG9ydC5tYW5kYXRlRGVsdGEgPj0gMCAmJiAhcmVwb3J0LmRpa2VCcmVhY2hlZCA/ICcgdHJpdW1waCcgOiAnJ31gO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9IHJlcG9ydC5oZWFkbGluZTtcbiAgICB0aGlzLm1vZGFsQm9keS50ZXh0Q29udGVudCA9IHJlcG9ydC5uYXJyYXRpdmU7XG5cbiAgICB0aGlzLm1vZGFsRGVsdGFzLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgZCBvZiByZXBvcnQuZGVsdGFzKSB7XG4gICAgICBjb25zdCBwaWxsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgcGlsbC5jbGFzc05hbWUgPSBgZGVsdGEtcGlsbCAke2QucG9zaXRpdmUgPyAncG9zJyA6ICduZWcnfWA7XG4gICAgICBwaWxsLnRleHRDb250ZW50ID0gYCR7ZC5sYWJlbH06ICR7ZC52YWx1ZX1gO1xuICAgICAgdGhpcy5tb2RhbERlbHRhcy5hcHBlbmRDaGlsZChwaWxsKTtcbiAgICB9XG5cbiAgICB0aGlzLm1vZGFsRm9vdGVyLmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IG5leHRCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBuZXh0QnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICBuZXh0QnRuLmNsYXNzTmFtZSA9ICdwcmltYXJ5LXNlYWwtYnRuJztcbiAgICBuZXh0QnRuLnRleHRDb250ZW50ID0gJ05leHQgU2Vhc29uJztcbiAgICBuZXh0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25EaXNtaXNzQ2hyb25pY2xlKCkpO1xuICAgIHRoaXMubW9kYWxGb290ZXIuYXBwZW5kQ2hpbGQobmV4dEJ0bik7XG5cbiAgICB0aGlzLm1vZGFsT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0VuZE1vZGFsKHN0YXRlOiBSdW5TdGF0ZSwgdmljdG9yeTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubW9kYWxLaWNrZXIudGV4dENvbnRlbnQgPSB2aWN0b3J5ID8gJ0dvbGRlbiBBZ2Ugb2YgWmhvdSBTZWN1cmVkJyA6ICdUaGUgTWFuZGF0ZSBvZiBIZWF2ZW4gSGFzIFBhc3NlZCc7XG4gICAgdGhpcy5tb2RhbEtpY2tlci5jbGFzc05hbWUgPSBgY2hyb25pY2xlLWtpY2tlciR7dmljdG9yeSA/ICcgdHJpdW1waCcgOiAnJ31gO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgID8gJ0R5bmFzdGljIFRyaXVtcGggQWxvbmcgdGhlIFllbGxvdyBSaXZlcidcbiAgICAgIDogJ1JpdmFsIFN0YXRlcyBDbGFpbSB0aGUgTWFuZGF0ZSc7XG4gICAgdGhpcy5tb2RhbEJvZHkudGV4dENvbnRlbnQgPSB2aWN0b3J5XG4gICAgICA/IGBUaHJvdWdoIHRocmVlIGZ1bGwgeWVhcnMgb2YgbW9uc29vbnMsIGRyb3VnaHRzLCBhbmQgYm9yZGVyIHZpZ2lsYW5jZSwgeW91ciB3aXNlIHN0ZXdhcmRzaGlwIGtlcHQgdGhlIGRpa2VzIHVuYnJva2VuIGFuZCB0aGUgcGVvcGxlIGxveWFsLiBTY3JpYmVzIGNhcnZlIHlvdXIgbmFtZSBvbnRvIGJyb256ZSByaXR1YWwgdmVzc2Vscy5gXG4gICAgICA6IGBBZnRlciAke3N0YXRlLnNlYXNvbnNTdXJ2aXZlZH0gc2Vhc29ucywgZmxvb2RzLCBodW5nZXIsIGFuZCBmcm9udGllciBzdHJpZmUgZXJvZGVkIGNvbmZpZGVuY2UgaW4gWmhvdSBydWxlLiBSaXZhbCBkdWtlcyBwcm9jbGFpbSBhIG5ldyBkeW5hc3R5IGFzIHRoZSBZZWxsb3cgUml2ZXIgZmxvd3Mgb24uYDtcblxuICAgIHRoaXMubW9kYWxEZWx0YXMuaW5uZXJIVE1MID0gJyc7XG4gICAgY29uc3Qgc3VtbWFyeSA9IFtcbiAgICAgIHsgbGFiZWw6ICdGaW5hbCBNYW5kYXRlJywgdmFsdWU6IGAke3N0YXRlLm1hbmRhdGV9LzEwMGAsIHBvc2l0aXZlOiB2aWN0b3J5IH0sXG4gICAgICB7IGxhYmVsOiAnU2Vhc29ucyBSdWxlZCcsIHZhbHVlOiBgJHtzdGF0ZS5zZWFzb25zU3Vydml2ZWR9YCwgcG9zaXRpdmU6IHRydWUgfSxcbiAgICAgIHsgbGFiZWw6ICdEaWtlIEJyZWFjaGVzJywgdmFsdWU6IGAke3N0YXRlLmJyZWFjaGVzU3VmZmVyZWR9YCwgcG9zaXRpdmU6IHN0YXRlLmJyZWFjaGVzU3VmZmVyZWQgPT09IDAgfSxcbiAgICAgIHsgbGFiZWw6ICdTY29yZScsIHZhbHVlOiBgJHtzdGF0ZS5zY29yZX1gLCBwb3NpdGl2ZTogdHJ1ZSB9LFxuICAgICAgeyBsYWJlbDogJ0Jlc3QgU2NvcmUnLCB2YWx1ZTogYCR7TWF0aC5tYXgodGhpcy5yZWNvcmRzLmJlc3RTY29yZSwgc3RhdGUuc2NvcmUpfWAsIHBvc2l0aXZlOiB0cnVlIH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGl0ZW0gb2Ygc3VtbWFyeSkge1xuICAgICAgY29uc3QgcGlsbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIHBpbGwuY2xhc3NOYW1lID0gYGRlbHRhLXBpbGwgJHtpdGVtLnBvc2l0aXZlID8gJ3BvcycgOiAnbmVnJ31gO1xuICAgICAgcGlsbC50ZXh0Q29udGVudCA9IGAke2l0ZW0ubGFiZWx9OiAke2l0ZW0udmFsdWV9YDtcbiAgICAgIHRoaXMubW9kYWxEZWx0YXMuYXBwZW5kQ2hpbGQocGlsbCk7XG4gICAgfVxuXG4gICAgdGhpcy5tb2RhbEZvb3Rlci5pbm5lckhUTUwgPSAnJztcbiAgICBpZiAodmljdG9yeSkge1xuICAgICAgY29uc3QgZW5kbGVzc0J0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgZW5kbGVzc0J0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBlbmRsZXNzQnRuLmNsYXNzTmFtZSA9ICdzZWNvbmRhcnktYnRuJztcbiAgICAgIGVuZGxlc3NCdG4udGV4dENvbnRlbnQgPSAnQ29udGludWUgRW5kbGVzcyBSZWlnbic7XG4gICAgICBlbmRsZXNzQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Db250aW51ZUVuZGxlc3MoKSk7XG4gICAgICB0aGlzLm1vZGFsRm9vdGVyLmFwcGVuZENoaWxkKGVuZGxlc3NCdG4pO1xuICAgIH1cblxuICAgIGNvbnN0IHJlc3RhcnRCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICByZXN0YXJ0QnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICByZXN0YXJ0QnRuLmNsYXNzTmFtZSA9ICdwcmltYXJ5LXNlYWwtYnRuJztcbiAgICByZXN0YXJ0QnRuLnRleHRDb250ZW50ID0gJ0JlZ2luIE5ldyBSZWlnbic7XG4gICAgcmVzdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uU3RhcnROZXcoKSk7XG4gICAgdGhpcy5tb2RhbEZvb3Rlci5hcHBlbmRDaGlsZChyZXN0YXJ0QnRuKTtcblxuICAgIHRoaXMubW9kYWxPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuR3VpZGVNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmd1aWRlT3BlbiA9IHRydWU7XG4gICAgdGhpcy50b3BCYXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5sZWRnZXJEb2NrLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMubW9kYWxLaWNrZXIudGV4dENvbnRlbnQgPSAnUm95YWwgQ291bnNlbG9yIEd1aWRlJztcbiAgICB0aGlzLm1vZGFsS2lja2VyLmNsYXNzTmFtZSA9ICdjaHJvbmljbGUta2lja2VyIHRyaXVtcGgnO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9ICdQcmVzZXJ2aW5nIHRoZSBNYW5kYXRlIG9mIEhlYXZlbic7XG4gICAgdGhpcy5tb2RhbEJvZHkudGV4dENvbnRlbnQgPVxuICAgICAgJ0VhY2ggc2Vhc29uLCBpbnZlc3QgVHJlYXN1cnkgQnJvbnplIGFuZCBHcmFuYXJ5IEdyYWluIGFjcm9zcyBGbG9vZCBDb250cm9sLCBGcm9udGllciBEZWZlbnNlLCBhbmQgRmFtaW5lIFJlbGllZiwgdGhlbiBzZWxlY3Qgb25lIFJveWFsIERlY3JlZSBhbmQgcHJlc3MgSXNzdWUgUm95YWwgU2VhbC4gU3VtbWVyIE1vbnNvb25zIHRlc3QgRGlrZSBJbnRlZ3JpdHkgKGJyZWFjaGVzIHN0YWluIHRoZSBtYXAgaW4gZGFyayBpbmshKSwgQXV0dW1uIERyb3VnaHRzIGRlbWFuZCBGYW1pbmUgUmVsaWVmLCBhbmQgV2ludGVyIGludml0ZXMgUml2YWwgU3RhdGVzIGF0IHRoZSBOb3J0aGVybiBQYXNzLic7XG5cbiAgICB0aGlzLm1vZGFsRGVsdGFzLmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IHRpcHMgPSBbXG4gICAgICAnRmxvb2QgQ29udHJvbDogUHJvdGVjdHMgYWdhaW5zdCBTdW1tZXIgTW9uc29vbnMnLFxuICAgICAgJ0Zyb250aWVyIERlZmVuc2U6IFN0b3BzIFdpbnRlciBSaXZhbCBSYWlkcycsXG4gICAgICAnRmFtaW5lIFJlbGllZjogUHJldmVudHMgRHJvdWdodCBSZWJlbGxpb24nLFxuICAgICAgJ1dhdGVyIFNwaXJpdCBQYW5pYzogQ2FsbSB3aXRoIEJyb256ZSBSaXZlciBSaXRlJyxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgdCBvZiB0aXBzKSB7XG4gICAgICBjb25zdCBwaWxsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgcGlsbC5jbGFzc05hbWUgPSAnZGVsdGEtcGlsbCBwb3MnO1xuICAgICAgcGlsbC50ZXh0Q29udGVudCA9IHQ7XG4gICAgICB0aGlzLm1vZGFsRGVsdGFzLmFwcGVuZENoaWxkKHBpbGwpO1xuICAgIH1cblxuICAgIHRoaXMubW9kYWxGb290ZXIuaW5uZXJIVE1MID0gJyc7XG4gICAgY29uc3QgY2xvc2VCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBjbG9zZUJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgY2xvc2VCdG4uY2xhc3NOYW1lID0gJ3ByaW1hcnktc2VhbC1idG4nO1xuICAgIGNsb3NlQnRuLnRleHRDb250ZW50ID0gJ1JldHVybiB0byBDb3VydCc7XG4gICAgY2xvc2VCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmd1aWRlT3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5tb2RhbE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICBpZiAodGhpcy5sYXN0UmVuZGVyZWRTdGF0ZSkge1xuICAgICAgICB0aGlzLnJlbmRlcih0aGlzLmxhc3RSZW5kZXJlZFN0YXRlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLm1vZGFsRm9vdGVyLmFwcGVuZENoaWxkKGNsb3NlQnRuKTtcblxuICAgIHRoaXMubW9kYWxPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FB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
