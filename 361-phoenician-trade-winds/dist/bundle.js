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

  // ../tmp/pf-build-phaser-shim-LQAs3v/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-LQAs3v/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/SeaScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/worldData.ts
  var WORLD_WIDTH = 3e3;
  var WORLD_HEIGHT = 1800;
  var GOODS = {
    purple_dye: {
      id: "purple_dye",
      name: "Tyrian Purple Dye",
      weight: 1,
      basePrice: 55,
      icon: "\u{1F7E3}",
      desc: "Prized royal murex dye sought across western courts."
    },
    cedar_timber: {
      id: "cedar_timber",
      name: "Cedar Timber",
      weight: 2,
      basePrice: 40,
      icon: "\u{1FAB5}",
      desc: "Fragrant Levantine cedar for shipyards and colony halls."
    },
    silver_ore: {
      id: "silver_ore",
      name: "Iberian Silver",
      weight: 1,
      basePrice: 65,
      icon: "\u{1FA99}",
      desc: "Refined western silver bullion coveted in Tyre."
    }
  };
  var GOOD_LIST = [
    GOODS.purple_dye,
    GOODS.cedar_timber,
    GOODS.silver_ore
  ];
  var PORTS = [
    {
      id: "tyre",
      name: "Tyre",
      x: 2630,
      y: 940,
      spriteKey: "port_city",
      scale: 0.56,
      dockRadius: 155,
      shelterRadius: 215,
      description: "Home port of Phoenicia: abundant Tyrian Purple Dye & Cedar Timber; pays top silver for western Silver.",
      priceMultipliers: {
        purple_dye: 0.72,
        cedar_timber: 0.75,
        silver_ore: 1.48
      },
      lighthouseOffset: { x: 46, y: -74 }
    },
    {
      id: "cyprus",
      name: "Cyprus",
      x: 2140,
      y: 540,
      spriteKey: "port_city",
      scale: 0.5,
      dockRadius: 145,
      shelterRadius: 200,
      description: "Timber-rich copper island linking the Levant to the Aegean.",
      priceMultipliers: {
        purple_dye: 1.05,
        cedar_timber: 0.8,
        silver_ore: 1.18
      },
      lighthouseOffset: { x: 42, y: -66 }
    },
    {
      id: "crete",
      name: "Crete",
      x: 1570,
      y: 1180,
      spriteKey: "port_city",
      scale: 0.52,
      dockRadius: 148,
      shelterRadius: 205,
      description: "Bustling central Mediterranean crossroads between east and west.",
      priceMultipliers: {
        purple_dye: 1.24,
        cedar_timber: 1.18,
        silver_ore: 0.96
      },
      lighthouseOffset: { x: 44, y: -68 }
    },
    {
      id: "sicily",
      name: "Sicily",
      x: 960,
      y: 590,
      spriteKey: "port_city",
      scale: 0.52,
      dockRadius: 148,
      shelterRadius: 205,
      description: "Western market gateway hungry for Purple Dye and Cedar Timber.",
      priceMultipliers: {
        purple_dye: 1.42,
        cedar_timber: 1.32,
        silver_ore: 0.78
      },
      lighthouseOffset: { x: 44, y: -68 }
    },
    {
      id: "carthage",
      name: "Carthage",
      x: 370,
      y: 1090,
      spriteKey: "carthage_colony",
      scale: 0.58,
      dockRadius: 165,
      shelterRadius: 225,
      isCarthage: true,
      description: "Your rising western colony! Deliver Timber, Dye & Silver to upgrade its grand Cothon harbor.",
      priceMultipliers: {
        purple_dye: 1.56,
        cedar_timber: 1.46,
        silver_ore: 0.7
      },
      lighthouseOffset: { x: 76, y: -62 }
    }
  ];
  var COVES = [
    {
      id: "cove_levant",
      name: "Cedar Lagoon Cove",
      x: 2080,
      y: 1260,
      scale: 0.44,
      shelterRadius: 155,
      beaconOffset: { x: 30, y: -44 }
    },
    {
      id: "cove_aegean",
      name: "Aegean Refuge Cove",
      x: 1480,
      y: 560,
      scale: 0.44,
      shelterRadius: 155,
      beaconOffset: { x: 30, y: -44 }
    },
    {
      id: "cove_syrte",
      name: "Syrte Crescent Cove",
      x: 920,
      y: 1320,
      scale: 0.44,
      shelterRadius: 155,
      beaconOffset: { x: 30, y: -44 }
    }
  ];
  var REEFS = [
    // Eastern archipelago between Tyre, Cyprus & Cedar Lagoon
    { x: 2380, y: 740, scale: 0.42, radius: 44 },
    { x: 2420, y: 1260, scale: 0.46, radius: 48 },
    { x: 2310, y: 1040, scale: 0.36, radius: 38 },
    // Central Aegean uncharted island chain
    { x: 1850, y: 840, scale: 0.48, radius: 50 },
    { x: 1760, y: 940, scale: 0.38, radius: 40 },
    { x: 1820, y: 420, scale: 0.44, radius: 46 },
    { x: 1620, y: 840, scale: 0.4, radius: 42 },
    // Western channels toward Sicily & Carthage
    { x: 1260, y: 890, scale: 0.5, radius: 52 },
    { x: 1180, y: 1010, scale: 0.38, radius: 40 },
    { x: 1240, y: 410, scale: 0.44, radius: 46 },
    { x: 720, y: 880, scale: 0.46, radius: 48 },
    { x: 640, y: 780, scale: 0.36, radius: 38 },
    { x: 610, y: 1410, scale: 0.45, radius: 47 },
    { x: 1310, y: 1440, scale: 0.42, radius: 44 }
  ];
  var CARTHAGE_TIERS = [
    {
      tier: 1,
      title: "Found Carthage Trading Post",
      silverCost: 220,
      cargoReq: { cedar_timber: 2 },
      bonusHoldCapacity: 4,
      routeBanner: "Tyre\u2013Carthage Trade Route Opened! (+4 Cargo Hold)"
    },
    {
      tier: 2,
      title: "Expand Grand Colony Harbor",
      silverCost: 420,
      cargoReq: { purple_dye: 2, cedar_timber: 2 },
      bonusHoldCapacity: 4,
      routeBanner: "Carthage Colony Flourishes! (+4 Cargo Hold)"
    },
    {
      tier: 3,
      title: "Crown the Tyrian Metropolis",
      silverCost: 650,
      cargoReq: { purple_dye: 3, cedar_timber: 2 },
      bonusHoldCapacity: 6,
      routeBanner: "Carthage Metropolis Complete! Master of the Sea!"
    }
  ];
  var PHOENICIAN_LETTERS = [
    { glyph: "\u{10900}", name: "Aleph", sound: "A" },
    { glyph: "\u{10901}", name: "Beth", sound: "B" },
    { glyph: "\u{10902}", name: "Gimel", sound: "G" },
    { glyph: "\u{10903}", name: "Daleth", sound: "D" },
    { glyph: "\u{1090A}", name: "Kaph", sound: "K" },
    { glyph: "\u{1090B}", name: "Lamedh", sound: "L" },
    { glyph: "\u{1090C}", name: "Mem", sound: "M" },
    { glyph: "\u{1090D}", name: "Nun", sound: "N" },
    { glyph: "\u{10913}", name: "Resh", sound: "R" },
    { glyph: "\u{10914}", name: "Shin", sound: "S" },
    { glyph: "\u{10915}", name: "Taw", sound: "T" }
  ];
  function getPortPrice(port, goodId) {
    const base = GOODS[goodId].basePrice;
    const mult = port.priceMultipliers[goodId];
    return Math.round(base * mult);
  }
  var RIVAL_NAMES = ["Capt. Hanno", "Capt. Bodashtart"];
  var CONTRACT_TEMPLATES = [
    { destinationPortId: "crete", goodId: "purple_dye", quantity: 2, rewardSilver: 165 },
    { destinationPortId: "sicily", goodId: "purple_dye", quantity: 2, rewardSilver: 210 },
    { destinationPortId: "carthage", goodId: "cedar_timber", quantity: 2, rewardSilver: 240 },
    { destinationPortId: "tyre", goodId: "silver_ore", quantity: 2, rewardSilver: 220 },
    { destinationPortId: "carthage", goodId: "purple_dye", quantity: 3, rewardSilver: 310 },
    { destinationPortId: "cyprus", goodId: "silver_ore", quantity: 2, rewardSilver: 190 }
  ];
  function createContract(index) {
    const tpl = CONTRACT_TEMPLATES[index % CONTRACT_TEMPLATES.length];
    const port = PORTS.find((p) => p.id === tpl.destinationPortId) ?? PORTS[0];
    return {
      id: `contract_${index}_${Date.now()}`,
      destinationPortId: port.id,
      destinationName: port.name,
      goodId: tpl.goodId,
      quantity: tpl.quantity,
      rewardSilver: tpl.rewardSilver,
      rivalName: RIVAL_NAMES[index % RIVAL_NAMES.length],
      rivalProgress: 0,
      rivalRatePerSec: 1.05 + index % 3 * 0.18,
      completed: false
    };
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
  var TRACKS = {
    bgm: "assets/audio/bgm_mediterranean.mp3",
    coin: "assets/audio/sfx_coin.wav",
    dock: "assets/audio/sfx_dock.wav",
    jingle: "assets/audio/sfx_jingle.wav",
    alphabet: "assets/audio/sfx_alphabet.wav",
    damage: "assets/audio/sfx_damage.wav",
    storm: "assets/audio/sfx_storm_warn.wav",
    click: "assets/audio/sfx_click.wav"
  };
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "phoenician_trade_winds_muted",
        defaultSfxMinGapMs: 65
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.mgr.load(TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    toggleMute() {
      this.mgr.unlock();
      const muted = this.mgr.toggleMute();
      if (!muted && !this.bgmStarted) {
        this.unlockAndStartBgm();
      }
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    playCoin() {
      this.mgr.playSfx("coin", { volume: 0.78, jitter: 0.06 });
    }
    playDock() {
      this.mgr.playSfx("dock", { volume: 0.82, jitter: 0.04 });
    }
    playJingle() {
      this.mgr.playSfx("jingle", { volume: 0.85 });
    }
    playAlphabet() {
      this.mgr.playSfx("alphabet", { volume: 0.8 });
    }
    playDamage() {
      this.mgr.playSfx("damage", { volume: 0.82, jitter: 0.08, minGapMs: 220 });
    }
    playStormWarn() {
      this.mgr.playSfx("storm", { volume: 0.78, minGapMs: 1500 });
    }
    playClick() {
      this.mgr.playSfx("click", { volume: 0.55, jitter: 0.05 });
    }
  };
  var gameAudio = new GameAudio();

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/systems/events.ts
  var gameBus = new eventemitter3_default();

  // src/scenes/SeaScene.ts
  var SeaScene = class extends import_phaser.default.Scene {
    // Core state
    screen = "title";
    silver = 180;
    bestSilver = 180;
    hull = 100;
    maxHull = 100;
    cargo = { purple_dye: 0, cedar_timber: 0, silver_ore: 0 };
    cargoCapacity = 12;
    alphabetPorts = [];
    carthageTier = 0;
    contractsWon = 0;
    contractCounter = 0;
    activeContract = null;
    weather = "clear";
    weatherTimer = 36;
    shelteredAt = null;
    nearbyPortId = null;
    activePortId = null;
    victoryAcknowledged = false;
    // Player ship kinematics
    playerSprite;
    playerVx = 0;
    playerVy = 0;
    playerAngle = Math.PI;
    // Facing west from Tyre toward the Mediterranean
    damageInvulnTimer = 0;
    galeDamageAccum = 0;
    wakeTimer = 0;
    hudEmitTimer = 0;
    // Waypoint autopilot
    waypoint = null;
    waypointGfx;
    // World visuals
    seaTile;
    lighthouses = [];
    pirates = [];
    rivals = [];
    worldOverlayGfx;
    fogOverlayGfx;
    minimapGfx;
    northStarLabel;
    windStreaks = [];
    // Input
    cursors;
    keys;
    resizeHandler;
    busUnsubs = [];
    constructor() {
      super({ key: "SeaScene" });
    }
    preload() {
      this.load.image("mediterranean_sea", "assets/backgrounds/mediterranean_sea.png");
      this.load.image("player_galley", "assets/sprites/player_galley.png");
      this.load.image("pirate_galley", "assets/sprites/pirate_galley.png");
      this.load.image("rival_galley", "assets/sprites/rival_galley.png");
      this.load.image("port_city", "assets/sprites/port_city.png");
      this.load.image("carthage_colony", "assets/sprites/carthage_colony.png");
      this.load.image("shelter_cove", "assets/sprites/shelter_cove.png");
      this.load.image("reef_shoal", "assets/sprites/reef_shoal.png");
    }
    create() {
      this.resetRunState();
      this.ensureProceduralTextures();
      this.seaTile = this.add.tileSprite(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH, WORLD_HEIGHT, "mediterranean_sea").setDepth(0);
      this.worldOverlayGfx = this.add.graphics().setDepth(5);
      this.waypointGfx = this.add.graphics().setDepth(6);
      this.buildReefs();
      this.buildCoves();
      this.buildPorts();
      this.playerSprite = this.add.sprite(2490, 960, "player_galley").setScale(0.32).setDepth(15).setRotation(this.playerAngle + Math.PI / 2);
      this.buildPirates();
      this.buildRivals();
      this.fogOverlayGfx = this.add.graphics().setScrollFactor(0).setDepth(40);
      this.northStarLabel = this.add.text(0, 0, "\u2605 POLARIS \u2014 FOLLOW STARLIGHT TO HARBOR", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#ffe89a",
        stroke: "#0a1f36",
        strokeThickness: 4
      }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(42).setVisible(false);
      this.minimapGfx = this.add.graphics().setScrollFactor(0).setDepth(45);
      this.windStreaks = [];
      for (let i = 0; i < 42; i++) {
        this.windStreaks.push({
          x: Math.random() * 1400,
          y: Math.random() * 900,
          len: 45 + Math.random() * 55,
          speed: 480 + Math.random() * 260
        });
      }
      this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      this.cameras.main.startFollow(this.playerSprite, true, 0.1, 0.1);
      this.applyResponsiveCamera();
      this.resizeHandler = () => this.applyResponsiveCamera();
      this.scale.on("resize", this.resizeHandler);
      this.setupInputs();
      this.bindBusHandlers();
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        for (const unsub of this.busUnsubs) unsub();
        this.busUnsubs = [];
      });
      gameBus.emit("scene-ready");
      this.emitHudSnapshot();
    }
    resetRunState() {
      const titleHidden = typeof document !== "undefined" && document.getElementById("title-modal")?.classList.contains("hidden");
      this.screen = titleHidden ? "playing" : "title";
      this.silver = 180;
      this.hull = 100;
      this.maxHull = 100;
      this.cargo = { purple_dye: 1, cedar_timber: 1, silver_ore: 0 };
      this.cargoCapacity = 12;
      this.alphabetPorts = [];
      this.carthageTier = 0;
      this.contractsWon = 0;
      this.contractCounter = 0;
      this.activeContract = createContract(0);
      this.weather = "clear";
      this.weatherTimer = 34;
      this.shelteredAt = null;
      this.nearbyPortId = null;
      this.activePortId = null;
      this.victoryAcknowledged = false;
      this.playerVx = 0;
      this.playerVy = 0;
      this.playerAngle = Math.PI;
      this.damageInvulnTimer = 0;
      this.galeDamageAccum = 0;
      this.waypoint = null;
      this.lighthouses = [];
      this.pirates = [];
      this.rivals = [];
    }
    ensureProceduralTextures() {
      if (!this.textures.exists("beacon_glow")) {
        const tex = this.textures.createCanvas("beacon_glow", 128, 128);
        if (tex) {
          const ctx = tex.getContext();
          const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
          grad.addColorStop(0, "rgba(255, 245, 190, 0.95)");
          grad.addColorStop(0.35, "rgba(255, 190, 70, 0.55)");
          grad.addColorStop(1, "rgba(255, 150, 30, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 128, 128);
          tex.refresh();
        }
      }
      if (!this.textures.exists("wake_dot")) {
        const tex = this.textures.createCanvas("wake_dot", 32, 32);
        if (tex) {
          const ctx = tex.getContext();
          const grad = ctx.createRadialGradient(16, 16, 2, 16, 16, 15);
          grad.addColorStop(0, "rgba(240, 252, 255, 0.72)");
          grad.addColorStop(0.6, "rgba(180, 232, 255, 0.35)");
          grad.addColorStop(1, "rgba(180, 232, 255, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 32, 32);
          tex.refresh();
        }
      }
    }
    buildReefs() {
      for (const r of REEFS) {
        this.add.image(r.x, r.y, "reef_shoal").setScale(r.scale).setDepth(4);
      }
    }
    buildCoves() {
      for (const c of COVES) {
        this.add.image(c.x, c.y, "shelter_cove").setScale(c.scale).setDepth(7);
        const lx = c.x + c.beaconOffset.x;
        const ly = c.y + c.beaconOffset.y;
        const glow = this.add.image(lx, ly, "beacon_glow").setScale(0.75).setDepth(18).setBlendMode(import_phaser.default.BlendModes.ADD);
        const beam = this.add.graphics().setDepth(17);
        this.lighthouses.push({
          x: lx,
          y: ly,
          glow,
          beam,
          phase: Math.random() * Math.PI * 2
        });
        this.add.text(c.x, c.y + 84, `\u2693 ${c.name}`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "14px",
          fontStyle: "bold",
          color: "#e8fff0",
          backgroundColor: "rgba(19, 64, 48, 0.78)",
          padding: { x: 7, y: 3 }
        }).setOrigin(0.5).setDepth(22);
      }
    }
    buildPorts() {
      for (const p of PORTS) {
        this.add.image(p.x, p.y, p.spriteKey).setScale(p.scale).setDepth(8);
        const lx = p.x + p.lighthouseOffset.x;
        const ly = p.y + p.lighthouseOffset.y;
        const glow = this.add.image(lx, ly, "beacon_glow").setScale(1.05).setDepth(18).setBlendMode(import_phaser.default.BlendModes.ADD);
        const beam = this.add.graphics().setDepth(17);
        this.lighthouses.push({
          x: lx,
          y: ly,
          glow,
          beam,
          phase: Math.random() * Math.PI * 2
        });
        const badgeColor = p.isCarthage ? "#6a1b5d" : "#7d2d1a";
        this.add.text(p.x, p.y + 116, p.isCarthage ? `\u2605 ${p.name} Colony` : p.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "17px",
          fontStyle: "bold",
          color: "#fff9e6",
          backgroundColor: badgeColor,
          padding: { x: 10, y: 4 }
        }).setOrigin(0.5).setDepth(22);
      }
    }
    buildPirates() {
      const pirateHomes = [
        { x: 1960, y: 880 },
        { x: 1280, y: 690 },
        { x: 750, y: 1120 }
      ];
      for (const h of pirateHomes) {
        const sprite = this.add.sprite(h.x, h.y, "pirate_galley").setScale(0.3).setDepth(14);
        this.pirates.push({
          sprite,
          homeX: h.x,
          homeY: h.y,
          patrolAngle: Math.random() * Math.PI * 2,
          vx: 0,
          vy: 0,
          chasing: false,
          raidCooldown: 0
        });
      }
    }
    buildRivals() {
      const configs = [
        { name: "Capt. Hanno", route: ["tyre", "cyprus", "crete", "sicily", "carthage"], startIdx: 1, speed: 120 },
        { name: "Capt. Bodashtart", route: ["carthage", "sicily", "crete", "tyre"], startIdx: 2, speed: 112 }
      ];
      for (const cfg of configs) {
        const startPort = PORTS.find((p) => p.id === cfg.route[cfg.startIdx]) ?? PORTS[0];
        const sprite = this.add.sprite(startPort.x + 120, startPort.y - 60, "rival_galley").setScale(0.29).setDepth(13);
        const label = this.add.text(startPort.x + 120, startPort.y - 100, cfg.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#fff6d6",
          backgroundColor: "rgba(20, 62, 82, 0.72)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5).setDepth(21);
        this.rivals.push({
          name: cfg.name,
          sprite,
          label,
          routeIdx: (cfg.startIdx + 1) % cfg.route.length,
          route: cfg.route,
          speed: cfg.speed
        });
      }
    }
    setupInputs() {
      if (this.input.keyboard) {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = {
          W: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          A: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          S: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          D: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          E: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E),
          SPACE: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE)
        };
        this.keys.E.on("down", () => {
          if (this.screen === "playing" && this.nearbyPortId) {
            this.openPort(this.nearbyPortId);
          }
        });
        this.keys.SPACE.on("down", () => {
          if (this.screen === "playing" && this.nearbyPortId) {
            this.openPort(this.nearbyPortId);
          }
        });
      }
      this.input.on("pointerdown", (pointer) => {
        if (this.screen !== "playing") return;
        gameAudio.unlockAndStartBgm();
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const clampedX = import_phaser.default.Math.Clamp(worldPt.x, 70, WORLD_WIDTH - 70);
        const clampedY = import_phaser.default.Math.Clamp(worldPt.y, 70, WORLD_HEIGHT - 70);
        this.waypoint = { x: clampedX, y: clampedY };
        gameAudio.playClick();
      });
    }
    bindBusHandlers() {
      const on = (evt, fn) => {
        gameBus.on(evt, fn);
        this.busUnsubs.push(() => gameBus.off(evt, fn));
      };
      on("ui-start-game", () => {
        this.screen = "playing";
        this.emitHudSnapshot();
      });
      on("ui-restart-game", () => {
        this.resetRunState();
        this.playerSprite.setPosition(2490, 960).setRotation(this.playerAngle + Math.PI / 2);
        this.screen = "playing";
        this.emitHudSnapshot();
      });
      on("ui-keep-sailing", () => {
        this.victoryAcknowledged = true;
        this.screen = "playing";
        this.emitHudSnapshot();
      });
      on("ui-open-dock", () => {
        if (this.screen === "playing" && this.nearbyPortId) {
          this.openPort(this.nearbyPortId);
        }
      });
      on("ui-close-port", () => {
        if (this.screen === "port") {
          this.activePortId = null;
          this.screen = "playing";
          gameBus.emit("port-closed");
          this.emitHudSnapshot();
        }
      });
      on("ui-trade", ({ portId, goodId, action }) => {
        this.handleTrade(portId, goodId, action);
      });
      on("ui-adopt-alphabet", (portId) => {
        if (!this.alphabetPorts.includes(portId)) {
          this.alphabetPorts.push(portId);
          const port = PORTS.find((p) => p.id === portId);
          this.silver += 45;
          this.bestSilver = Math.max(this.bestSilver, this.silver);
          gameAudio.playJingle();
          gameBus.emit("route-banner", {
            title: "22-Letter Phonetic Alphabet Adopted!",
            subtitle: `${port?.name ?? "Port"} clearance speed doubled (2\xD7) & +25% silver bonus (+45 Silver grant)`
          });
          this.emitHudSnapshot();
        }
      });
      on("ui-repair-hull", () => {
        const missing = this.maxHull - this.hull;
        if (missing <= 1) return;
        const cost = Math.max(15, Math.round(missing * 0.6));
        if (this.silver >= cost) {
          this.silver -= cost;
          this.hull = this.maxHull;
          gameAudio.playDock();
          this.emitHudSnapshot();
        }
      });
      on("ui-deliver-contract", () => {
        this.handleDeliverContract();
      });
      on("ui-upgrade-carthage", () => {
        this.handleUpgradeCarthage();
      });
    }
    applyResponsiveCamera() {
      const w = this.scale.width;
      const h = this.scale.height;
      const minDim = Math.min(w, h);
      const zoom = minDim < 480 ? 0.68 : minDim < 720 ? 0.82 : 0.94;
      this.cameras.main.setZoom(zoom);
    }
    getCargoWeight() {
      return this.cargo.purple_dye * GOODS.purple_dye.weight + this.cargo.cedar_timber * GOODS.cedar_timber.weight + this.cargo.silver_ore * GOODS.silver_ore.weight;
    }
    getCargoValue() {
      return this.cargo.purple_dye * GOODS.purple_dye.basePrice + this.cargo.cedar_timber * GOODS.cedar_timber.basePrice + this.cargo.silver_ore * GOODS.silver_ore.basePrice;
    }
    getPiracyRisk() {
      const fillRatio = this.getCargoWeight() / Math.max(1, this.cargoCapacity);
      const val = this.getCargoValue();
      if (fillRatio >= 0.65 || val >= 320) return "high";
      if (fillRatio >= 0.32 || val >= 140) return "med";
      return "low";
    }
    openPort(portId) {
      const port = PORTS.find((p) => p.id === portId);
      if (!port) return false;
      this.screen = "port";
      this.activePortId = port.id;
      this.playerVx = 0;
      this.playerVy = 0;
      this.waypoint = null;
      gameAudio.playDock();
      this.emitHudSnapshot();
      gameBus.emit("port-opened", port.id);
      return true;
    }
    dockNearest() {
      if (this.nearbyPortId) {
        return this.openPort(this.nearbyPortId);
      }
      return false;
    }
    handleTrade(portId, goodId, action) {
      const port = PORTS.find((p) => p.id === portId);
      if (!port) return;
      const hasAlphabet = this.alphabetPorts.includes(port.id);
      const basePrice = getPortPrice(port, goodId);
      const good = GOODS[goodId];
      if (action === "buy") {
        if (this.silver >= basePrice && this.getCargoWeight() + good.weight <= this.cargoCapacity) {
          this.silver -= basePrice;
          this.cargo[goodId] += 1;
          gameAudio.playCoin();
        }
      } else {
        if (this.cargo[goodId] > 0) {
          const sellPrice = hasAlphabet ? Math.round(basePrice * 1.25) : basePrice;
          this.cargo[goodId] -= 1;
          this.silver += sellPrice;
          this.bestSilver = Math.max(this.bestSilver, this.silver);
          gameAudio.playCoin();
        }
      }
      this.emitHudSnapshot();
    }
    handleDeliverContract() {
      const c = this.activeContract;
      if (!c || this.activePortId !== c.destinationPortId) return;
      if (this.cargo[c.goodId] < c.quantity) return;
      const hasAlphabet = this.alphabetPorts.includes(c.destinationPortId);
      const payout = hasAlphabet ? Math.round(c.rewardSilver * 1.25) : c.rewardSilver;
      this.cargo[c.goodId] -= c.quantity;
      this.silver += payout;
      this.bestSilver = Math.max(this.bestSilver, this.silver);
      this.contractsWon += 1;
      this.contractCounter += 1;
      this.activeContract = createContract(this.contractCounter);
      gameAudio.playJingle();
      gameBus.emit("route-banner", {
        title: "Colony Contract Completed!",
        subtitle: `Out-sailed ${c.rivalName} for +${payout} Silver!`
      });
      this.emitHudSnapshot();
    }
    handleUpgradeCarthage() {
      if (this.activePortId !== "carthage") return;
      if (this.carthageTier >= CARTHAGE_TIERS.length) return;
      const tierCfg = CARTHAGE_TIERS[this.carthageTier];
      if (this.silver < tierCfg.silverCost) return;
      for (const [gid, qty] of Object.entries(tierCfg.cargoReq)) {
        if (this.cargo[gid] < (qty ?? 0)) return;
      }
      this.silver -= tierCfg.silverCost;
      for (const [gid, qty] of Object.entries(tierCfg.cargoReq)) {
        this.cargo[gid] -= qty ?? 0;
      }
      this.carthageTier += 1;
      this.cargoCapacity += tierCfg.bonusHoldCapacity;
      this.hull = this.maxHull;
      gameAudio.playJingle();
      gameBus.emit("route-banner", {
        title: "New Trade Route Opened!",
        subtitle: tierCfg.routeBanner
      });
      if (this.carthageTier >= CARTHAGE_TIERS.length && !this.victoryAcknowledged) {
        this.screen = "victory";
        this.activePortId = null;
        gameBus.emit("port-closed");
        this.emitHudSnapshot();
        gameBus.emit("game-ended", { victory: true, snapshot: this.buildSnapshot() });
        return;
      }
      this.emitHudSnapshot();
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.seaTile.tilePositionX += dt * 7;
      this.seaTile.tilePositionY += dt * 3;
      this.updateLighthouses(dt);
      if (this.screen === "title") {
        this.updateRivals(dt);
        this.updatePirates(dt, false);
        this.drawWorldOverlays();
        return;
      }
      if (this.screen !== "playing") {
        this.drawWorldOverlays();
        this.drawMinimap();
        return;
      }
      this.damageInvulnTimer = Math.max(0, this.damageInvulnTimer - dt);
      this.updateWeather(dt);
      this.updatePlayerMovement(dt);
      this.checkPortAndCoveProximity(dt);
      this.checkReefCollisions();
      this.updatePirates(dt, true);
      this.updateRivals(dt);
      this.updateContractRace(dt);
      this.drawWorldOverlays();
      this.drawFogAndNorthStar(dt);
      this.drawMinimap();
      this.hudEmitTimer += dt;
      if (this.hudEmitTimer >= 0.14) {
        this.hudEmitTimer = 0;
        this.emitHudSnapshot();
      }
    }
    updateLighthouses(dt) {
      for (const lh of this.lighthouses) {
        lh.phase += dt * 1.45;
        const pulse = 0.85 + Math.sin(lh.phase * 2.1) * 0.18;
        lh.glow.setScale(pulse);
        lh.beam.clear();
        const beamLen = this.weather === "fog" ? 140 : 95;
        const spread = 0.24;
        const a1 = lh.phase;
        const a2 = lh.phase + spread;
        lh.beam.fillStyle(16770713, this.weather === "fog" ? 0.28 : 0.16);
        lh.beam.beginPath();
        lh.beam.moveTo(lh.x, lh.y);
        lh.beam.lineTo(lh.x + Math.cos(a1) * beamLen, lh.y + Math.sin(a1) * beamLen);
        lh.beam.lineTo(lh.x + Math.cos(a2) * beamLen, lh.y + Math.sin(a2) * beamLen);
        lh.beam.closePath();
        lh.beam.fillPath();
      }
    }
    updateWeather(dt) {
      this.weatherTimer -= dt;
      if (this.weatherTimer <= 0) {
        if (this.weather === "clear") {
          if (Math.random() < 0.5) {
            this.weather = "fog";
            this.weatherTimer = 18;
          } else {
            this.weather = "gale_warning";
            this.weatherTimer = 8.5;
            gameAudio.playStormWarn();
          }
        } else if (this.weather === "fog") {
          this.weather = "clear";
          this.weatherTimer = 28;
        } else if (this.weather === "gale_warning") {
          this.weather = "gale";
          this.weatherTimer = 13;
          gameAudio.playStormWarn();
        } else {
          this.weather = "clear";
          this.weatherTimer = 30;
        }
        this.emitHudSnapshot();
      }
      if (this.weather === "gale" && !this.shelteredAt) {
        this.galeDamageAccum += dt * 3.4;
        if (this.galeDamageAccum >= 2) {
          const dmg = Math.floor(this.galeDamageAccum);
          this.galeDamageAccum -= dmg;
          this.damageHull(dmg, false);
        }
      }
    }
    updatePlayerMovement(dt) {
      let ix = 0;
      let iy = 0;
      if (this.cursors && this.keys) {
        if (this.cursors.left.isDown || this.keys.A.isDown) ix -= 1;
        if (this.cursors.right.isDown || this.keys.D.isDown) ix += 1;
        if (this.cursors.up.isDown || this.keys.W.isDown) iy -= 1;
        if (this.cursors.down.isDown || this.keys.S.isDown) iy += 1;
      }
      const pads = navigator.getGamepads?.();
      if (pads && pads[0]) {
        const pad = pads[0];
        const ax = pad.axes[0] ?? 0;
        const ay = pad.axes[1] ?? 0;
        if (Math.hypot(ax, ay) > 0.22) {
          ix = ax;
          iy = ay;
        }
        if (pad.buttons[0]?.pressed && this.nearbyPortId) {
          this.openPort(this.nearbyPortId);
          return;
        }
      }
      if (Math.hypot(ix, iy) > 0.1) {
        this.waypoint = null;
      } else if (this.waypoint) {
        const dx = this.waypoint.x - this.playerSprite.x;
        const dy = this.waypoint.y - this.playerSprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 24) {
          this.waypoint = null;
        } else {
          ix = dx / dist;
          iy = dy / dist;
        }
      }
      const weightRatio = this.getCargoWeight() / Math.max(1, this.cargoCapacity);
      const maxSpeed = 235 * (1 - weightRatio * 0.24);
      const accel = 440;
      if (Math.hypot(ix, iy) > 0.08) {
        const len = Math.hypot(ix, iy);
        const nx = ix / len;
        const ny = iy / len;
        this.playerVx += nx * accel * dt;
        this.playerVy += ny * accel * dt;
        const targetAngle = Math.atan2(ny, nx);
        this.playerAngle = import_phaser.default.Math.Angle.RotateTo(this.playerAngle, targetAngle, dt * 4.8);
      } else {
        const drag = Math.pow(0.18, dt);
        this.playerVx *= drag;
        this.playerVy *= drag;
      }
      if (this.weather === "gale" && !this.shelteredAt) {
        this.playerVx += -26 * dt;
        this.playerVy += 18 * dt;
      }
      const spd = Math.hypot(this.playerVx, this.playerVy);
      if (spd > maxSpeed) {
        this.playerVx = this.playerVx / spd * maxSpeed;
        this.playerVy = this.playerVy / spd * maxSpeed;
      }
      this.playerSprite.x = import_phaser.default.Math.Clamp(
        this.playerSprite.x + this.playerVx * dt,
        56,
        WORLD_WIDTH - 56
      );
      this.playerSprite.y = import_phaser.default.Math.Clamp(
        this.playerSprite.y + this.playerVy * dt,
        56,
        WORLD_HEIGHT - 56
      );
      this.playerSprite.setRotation(this.playerAngle + Math.PI / 2);
      this.wakeTimer += dt;
      if (spd > 38 && this.wakeTimer >= 0.085) {
        this.wakeTimer = 0;
        const sternX = this.playerSprite.x - Math.cos(this.playerAngle) * 32;
        const sternY = this.playerSprite.y - Math.sin(this.playerAngle) * 32;
        const dot = this.add.image(sternX, sternY, "wake_dot").setScale(0.45).setAlpha(0.65).setDepth(9);
        this.tweens.add({
          targets: dot,
          scale: 1.35,
          alpha: 0,
          duration: 720,
          onComplete: () => dot.destroy()
        });
      }
    }
    checkPortAndCoveProximity(dt) {
      let foundShelter = null;
      let foundPort = null;
      for (const p of PORTS) {
        const d = import_phaser.default.Math.Distance.Between(this.playerSprite.x, this.playerSprite.y, p.x, p.y);
        if (d <= p.shelterRadius) {
          foundShelter = p.name;
        }
        if (d <= p.dockRadius) {
          foundPort = p;
        }
      }
      if (!foundShelter) {
        for (const c of COVES) {
          const d = import_phaser.default.Math.Distance.Between(this.playerSprite.x, this.playerSprite.y, c.x, c.y);
          if (d <= c.shelterRadius) {
            foundShelter = c.name;
            if (this.hull < this.maxHull) {
              this.hull = Math.min(this.maxHull, this.hull + dt * 4.5);
            }
            break;
          }
        }
      }
      this.shelteredAt = foundShelter;
      this.nearbyPortId = foundPort ? foundPort.id : null;
    }
    checkReefCollisions() {
      for (const r of REEFS) {
        const dx = this.playerSprite.x - r.x;
        const dy = this.playerSprite.y - r.y;
        const dist = Math.hypot(dx, dy);
        const minDist = r.radius + 22;
        if (dist < minDist && dist > 1e-3) {
          const nx = dx / dist;
          const ny = dy / dist;
          this.playerSprite.x = r.x + nx * (minDist + 2);
          this.playerSprite.y = r.y + ny * (minDist + 2);
          this.playerVx = nx * 120;
          this.playerVy = ny * 120;
          this.waypoint = null;
          if (this.damageInvulnTimer <= 0) {
            this.damageInvulnTimer = 1.1;
            this.damageHull(12, true);
          }
        }
      }
    }
    updatePirates(dt, allowChase) {
      const risk = this.getPiracyRisk();
      const aggroRadius = risk === "high" ? 420 : risk === "med" ? 300 : 185;
      const chaseSpeed = risk === "high" ? 168 : 148;
      for (const p of this.pirates) {
        p.raidCooldown = Math.max(0, p.raidCooldown - dt);
        const distToPlayer = import_phaser.default.Math.Distance.Between(
          p.sprite.x,
          p.sprite.y,
          this.playerSprite.x,
          this.playerSprite.y
        );
        const distToHome = import_phaser.default.Math.Distance.Between(p.sprite.x, p.sprite.y, p.homeX, p.homeY);
        if (allowChase && !this.shelteredAt && p.raidCooldown <= 0 && distToPlayer < aggroRadius && distToHome < 620) {
          p.chasing = true;
          const angle = Math.atan2(
            this.playerSprite.y - p.sprite.y,
            this.playerSprite.x - p.sprite.x
          );
          p.vx = Math.cos(angle) * chaseSpeed;
          p.vy = Math.sin(angle) * chaseSpeed;
          p.sprite.setRotation(angle + Math.PI / 2);
          if (distToPlayer < 42) {
            p.raidCooldown = 5;
            p.chasing = false;
            const stolen = Math.min(this.silver, 28);
            this.silver -= stolen;
            this.damageHull(14, true);
            gameBus.emit("route-banner", {
              title: "Pirate Raid!",
              subtitle: `Raiders struck your hull & seized ${stolen} Silver! Sail to a harbor for safety.`
            });
          }
        } else {
          p.chasing = false;
          p.patrolAngle += dt * 0.55;
          const tx = p.homeX + Math.cos(p.patrolAngle) * 125;
          const ty = p.homeY + Math.sin(p.patrolAngle) * 95;
          const angle = Math.atan2(ty - p.sprite.y, tx - p.sprite.x);
          p.vx = Math.cos(angle) * 78;
          p.vy = Math.sin(angle) * 78;
          p.sprite.setRotation(angle + Math.PI / 2);
        }
        p.sprite.x += p.vx * dt;
        p.sprite.y += p.vy * dt;
      }
    }
    updateRivals(dt) {
      for (const r of this.rivals) {
        const targetPort = PORTS.find((p) => p.id === r.route[r.routeIdx]);
        if (!targetPort) continue;
        const dx = targetPort.x - r.sprite.x;
        const dy = targetPort.y - r.sprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          r.routeIdx = (r.routeIdx + 1) % r.route.length;
        } else {
          const angle = Math.atan2(dy, dx);
          r.sprite.x += Math.cos(angle) * r.speed * dt;
          r.sprite.y += Math.sin(angle) * r.speed * dt;
          r.sprite.setRotation(angle + Math.PI / 2);
        }
        r.label.setPosition(r.sprite.x, r.sprite.y - 42);
      }
    }
    updateContractRace(dt) {
      const c = this.activeContract;
      if (!c) return;
      c.rivalProgress += c.rivalRatePerSec * dt;
      if (c.rivalProgress >= 100) {
        const winner = c.rivalName;
        this.contractCounter += 1;
        this.activeContract = createContract(this.contractCounter);
        gameBus.emit("route-banner", {
          title: `${winner} Claimed Contract!`,
          subtitle: `A new Colony Contract to ${this.activeContract.destinationName} has been posted.`
        });
        this.emitHudSnapshot();
      }
    }
    damageHull(amount, flashShip) {
      this.hull = Math.max(0, this.hull - amount);
      gameAudio.playDamage();
      navigator.vibrate?.(20);
      if (flashShip) {
        this.cameras.main.shake(160, 6e-3);
        this.playerSprite.setTint(16729156).setTintMode(import_phaser.default.TintModes.FILL);
        this.time.delayedCall(150, () => {
          if (this.playerSprite && this.playerSprite.active) {
            this.playerSprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
          }
        });
      }
      if (this.hull <= 0 && this.screen === "playing") {
        this.screen = "gameover";
        this.playerVx = 0;
        this.playerVy = 0;
        this.emitHudSnapshot();
        gameBus.emit("game-ended", { victory: false, snapshot: this.buildSnapshot() });
      }
    }
    drawWorldOverlays() {
      const g = this.worldOverlayGfx;
      g.clear();
      const routeAlpha = this.carthageTier > 0 ? 0.42 : 0.18;
      g.lineStyle(this.carthageTier > 0 ? 4 : 2, 16241522, routeAlpha);
      for (let i = 0; i < PORTS.length - 1; i++) {
        g.lineBetween(PORTS[i].x, PORTS[i].y, PORTS[i + 1].x, PORTS[i + 1].y);
      }
      for (const p of PORTS) {
        const isContractDest = this.activeContract?.destinationPortId === p.id;
        const ringColor = isContractDest ? 16241522 : 16777215;
        g.lineStyle(isContractDest ? 3.5 : 2, ringColor, isContractDest ? 0.65 : 0.25);
        g.strokeCircle(p.x, p.y, p.dockRadius);
        if (this.weather === "gale_warning" || this.weather === "gale") {
          g.lineStyle(2.5, 7270560, 0.42);
          g.strokeCircle(p.x, p.y, p.shelterRadius);
        }
      }
      for (const c of COVES) {
        const activeStorm = this.weather === "gale_warning" || this.weather === "gale";
        g.lineStyle(activeStorm ? 3 : 1.5, 7270560, activeStorm ? 0.68 : 0.25);
        g.strokeCircle(c.x, c.y, c.shelterRadius);
      }
      for (const pir of this.pirates) {
        if (pir.chasing) {
          g.lineStyle(2.5, 16731469, 0.6);
          g.lineBetween(pir.sprite.x, pir.sprite.y, this.playerSprite.x, this.playerSprite.y);
        }
      }
      this.waypointGfx.clear();
      if (this.waypoint) {
        this.waypointGfx.lineStyle(2, 16770180, 0.55);
        this.waypointGfx.lineBetween(
          this.playerSprite.x,
          this.playerSprite.y,
          this.waypoint.x,
          this.waypoint.y
        );
        this.waypointGfx.lineStyle(3, 16770180, 0.9);
        this.waypointGfx.strokeCircle(this.waypoint.x, this.waypoint.y, 16);
        this.waypointGfx.fillStyle(16770180, 0.5);
        this.waypointGfx.fillCircle(this.waypoint.x, this.waypoint.y, 5);
      }
      const target = this.getNavigationTarget();
      if (target) {
        const angle = Math.atan2(target.y - this.playerSprite.y, target.x - this.playerSprite.x);
        const r = 64;
        const tipX = this.playerSprite.x + Math.cos(angle) * (r + 18);
        const tipY = this.playerSprite.y + Math.sin(angle) * (r + 18);
        const leftX = this.playerSprite.x + Math.cos(angle - 0.22) * r;
        const leftY = this.playerSprite.y + Math.sin(angle - 0.22) * r;
        const rightX = this.playerSprite.x + Math.cos(angle + 0.22) * r;
        const rightY = this.playerSprite.y + Math.sin(angle + 0.22) * r;
        const isFog = this.weather === "fog";
        g.fillStyle(isFog ? 16773273 : 16241522, isFog ? 0.95 : 0.72);
        g.fillTriangle(tipX, tipY, leftX, leftY, rightX, rightY);
      }
    }
    getNavigationTarget() {
      if (this.weather === "gale_warning" || this.weather === "gale") {
        let best = null;
        let bestDist = Infinity;
        for (const p of PORTS) {
          const d = import_phaser.default.Math.Distance.Between(this.playerSprite.x, this.playerSprite.y, p.x, p.y);
          if (d < bestDist) {
            bestDist = d;
            best = p;
          }
        }
        for (const c of COVES) {
          const d = import_phaser.default.Math.Distance.Between(this.playerSprite.x, this.playerSprite.y, c.x, c.y);
          if (d < bestDist) {
            bestDist = d;
            best = c;
          }
        }
        return best;
      }
      if (this.activeContract) {
        const dest = PORTS.find((p) => p.id === this.activeContract.destinationPortId);
        if (dest) return dest;
      }
      return PORTS.find((p) => p.id === "carthage") ?? null;
    }
    drawFogAndNorthStar(dt) {
      const g = this.fogOverlayGfx;
      g.clear();
      const w = this.scale.width;
      const h = this.scale.height;
      if (this.weather === "fog") {
        g.fillStyle(12572134, 0.44);
        g.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = 96;
        const stars = [
          { x: cx - 72, y: cy + 16 },
          { x: cx - 44, y: cy + 8 },
          { x: cx - 18, y: cy + 12 },
          { x: cx + 8, y: cy + 2 },
          { x: cx + 32, y: cy - 12 },
          { x: cx + 52, y: cy + 6 },
          { x: cx + 24, y: cy + 16 }
        ];
        g.lineStyle(2, 16771226, 0.72);
        for (let i = 0; i < stars.length - 1; i++) {
          g.lineBetween(stars[i].x, stars[i].y, stars[i + 1].x, stars[i + 1].y);
        }
        for (let i = 0; i < stars.length; i++) {
          const r = i === 0 ? 6 : 3.2;
          g.fillStyle(16774852, 0.95);
          g.fillCircle(stars[i].x, stars[i].y, r);
        }
        this.northStarLabel.setPosition(cx, cy + 26).setVisible(true);
      } else {
        this.northStarLabel.setVisible(false);
      }
      if (this.weather === "gale") {
        g.fillStyle(729656, 0.24);
        g.fillRect(0, 0, w, h);
        g.lineStyle(2, 13955071, 0.48);
        for (const s of this.windStreaks) {
          s.x -= s.speed * dt;
          s.y += s.speed * 0.42 * dt;
          if (s.x < -80) s.x = w + 60;
          if (s.y > h + 60) s.y = -40;
          g.lineBetween(s.x, s.y, s.x + s.len, s.y - s.len * 0.42);
        }
      }
    }
    drawMinimap() {
      const g = this.minimapGfx;
      g.clear();
      const w = this.scale.width;
      const h = this.scale.height;
      const mapW = w < 640 ? 132 : 176;
      const mapH = Math.round(mapW * WORLD_HEIGHT / WORLD_WIDTH);
      const x0 = w - mapW - 14;
      const y0 = h - mapH - 14;
      g.fillStyle(865876, 0.84);
      g.fillRoundedRect(x0, y0, mapW, mapH, 8);
      g.lineStyle(2, 14262326, 0.9);
      g.strokeRoundedRect(x0, y0, mapW, mapH, 8);
      const sx = mapW / WORLD_WIDTH;
      const sy = mapH / WORLD_HEIGHT;
      g.lineStyle(1.2, 16241522, 0.35);
      for (let i = 0; i < PORTS.length - 1; i++) {
        g.lineBetween(
          x0 + PORTS[i].x * sx,
          y0 + PORTS[i].y * sy,
          x0 + PORTS[i + 1].x * sx,
          y0 + PORTS[i + 1].y * sy
        );
      }
      for (const c of COVES) {
        g.fillStyle(6611093, 0.9);
        g.fillCircle(x0 + c.x * sx, y0 + c.y * sy, 3);
      }
      for (const p of PORTS) {
        const isDest = this.activeContract?.destinationPortId === p.id;
        g.fillStyle(p.isCarthage ? 14245840 : 16241522, 1);
        g.fillCircle(x0 + p.x * sx, y0 + p.y * sy, isDest ? 5.2 : 3.8);
      }
      for (const pir of this.pirates) {
        g.fillStyle(16730698, 0.85);
        g.fillCircle(x0 + pir.sprite.x * sx, y0 + pir.sprite.y * sy, 2.5);
      }
      for (const r of this.rivals) {
        g.fillStyle(5431520, 0.85);
        g.fillCircle(x0 + r.sprite.x * sx, y0 + r.sprite.y * sy, 2.5);
      }
      g.fillStyle(16777215, 1);
      g.fillCircle(x0 + this.playerSprite.x * sx, y0 + this.playerSprite.y * sy, 4.2);
    }
    buildSnapshot() {
      const nearbyPort = PORTS.find((p) => p.id === this.nearbyPortId);
      return {
        screen: this.screen,
        silver: this.silver,
        bestSilver: this.bestSilver,
        hull: Math.round(this.hull),
        maxHull: this.maxHull,
        cargo: { ...this.cargo },
        cargoWeight: this.getCargoWeight(),
        cargoCapacity: this.cargoCapacity,
        piracyRisk: this.getPiracyRisk(),
        alphabetPorts: [...this.alphabetPorts],
        totalPorts: PORTS.length,
        carthageTier: this.carthageTier,
        contractsWon: this.contractsWon,
        weather: this.weather,
        weatherTimer: this.weatherTimer,
        shelteredAt: this.shelteredAt,
        nearbyPortId: this.nearbyPortId,
        nearbyPortName: nearbyPort?.name ?? null,
        activePortId: this.activePortId,
        activeContract: this.activeContract ? { ...this.activeContract } : null,
        playerX: Math.round(this.playerSprite?.x ?? 0),
        playerY: Math.round(this.playerSprite?.y ?? 0)
      };
    }
    emitHudSnapshot() {
      gameBus.emit("hud-update", this.buildSnapshot());
    }
  };

  // src/ui/hud.ts
  var HudController = class {
    lastSnapshot = null;
    bannerTimeout = null;
    clearanceTimer = null;
    clearanceBusy = false;
    // Alphabet mini-interaction state
    alphabetActive = false;
    alphabetStep = 0;
    alphabetTargets = [];
    // DOM Elements
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    objectiveCard = document.getElementById("objective-card");
    titleModal = document.getElementById("title-modal");
    portModal = document.getElementById("port-modal");
    endModal = document.getElementById("end-modal");
    btnStart = document.getElementById("btn-start-game");
    btnMute = document.getElementById("btn-mute");
    btnDock = document.getElementById("dock-btn");
    shelterBadge = document.getElementById("shelter-badge");
    btnClosePort = document.getElementById("btn-close-port");
    btnRepairHull = document.getElementById("btn-repair-hull");
    btnStartAlphabet = document.getElementById("btn-start-alphabet");
    btnDeliverContract = document.getElementById("btn-deliver-contract");
    btnUpgradeColony = document.getElementById("btn-upgrade-colony");
    btnRestart = document.getElementById("btn-restart-game");
    btnKeepSailing = document.getElementById("btn-keep-sailing");
    hudSilver = document.getElementById("hud-silver");
    hudCargo = document.getElementById("hud-cargo");
    hudRisk = document.getElementById("hud-risk");
    hudHullBar = document.getElementById("hud-hull-bar");
    hudHullText = document.getElementById("hud-hull-text");
    hudAlphabet = document.getElementById("hud-alphabet");
    hudWeatherPill = document.getElementById("hud-weather-pill");
    hudWeatherLabel = document.getElementById("hud-weather-label");
    hudWeatherVal = document.getElementById("hud-weather-val");
    objCarthageTier = document.getElementById("obj-carthage-tier");
    objBody = document.getElementById("obj-body");
    rivalBarLabel = document.getElementById("rival-bar-label");
    rivalBarFill = document.getElementById("rival-bar-fill");
    rivalBarWrap = document.getElementById("rival-bar-wrap");
    routeBanner = document.getElementById("route-banner");
    routeBannerTitle = document.getElementById("route-banner-title");
    routeBannerSub = document.getElementById("route-banner-sub");
    portName = document.getElementById("port-name");
    portDesc = document.getElementById("port-desc");
    portHoldSummary = document.getElementById("port-hold-summary");
    manifestStatusBadge = document.getElementById("manifest-status-badge");
    clearanceStatusText = document.getElementById("clearance-status-text");
    clearanceSpeedText = document.getElementById("clearance-speed-text");
    clearanceFill = document.getElementById("clearance-fill");
    alphabetAdoptRow = document.getElementById("alphabet-adopt-row");
    alphabetMiniBox = document.getElementById("alphabet-mini-box");
    alphabetPrompt = document.getElementById("alphabet-prompt");
    alphabetChoices = document.getElementById("alphabet-choices");
    marketGrid = document.getElementById("market-grid");
    colonySection = document.getElementById("colony-section");
    colonyTitle = document.getElementById("colony-title");
    colonyTierBadge = document.getElementById("colony-tier-badge");
    colonyReqText = document.getElementById("colony-req-text");
    contractDeliverSection = document.getElementById("contract-deliver-section");
    contractRewardBadge = document.getElementById("contract-reward-badge");
    contractDeliverText = document.getElementById("contract-deliver-text");
    endEmblem = document.getElementById("end-emblem");
    endTitle = document.getElementById("end-title");
    endSub = document.getElementById("end-sub");
    endSilver = document.getElementById("end-silver");
    endAlphabet = document.getElementById("end-alphabet");
    endContracts = document.getElementById("end-contracts");
    endTier = document.getElementById("end-tier");
    controlsHint = document.getElementById("title-controls-hint");
    constructor() {
      this.updateDeviceCopy();
      this.bindDomEvents();
      this.bindGameEvents();
    }
    updateDeviceCopy() {
      const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
      if (isCoarse) {
        this.controlsHint.textContent = "Tap anywhere on the sea to steer your galley \u2022 Tap Dock when near a harbor";
      }
    }
    startFromTitle() {
      if (this.titleModal.classList.contains("hidden")) return;
      if (this.btnStart.disabled) return;
      gameAudio.unlockAndStartBgm();
      gameAudio.playClick();
      this.titleModal.classList.add("hidden");
      this.hudTop.classList.remove("hidden");
      this.hudBottom.classList.remove("hidden");
      this.objectiveCard.classList.remove("hidden");
      gameBus.emit("ui-start-game");
    }
    bindDomEvents() {
      this.btnStart.addEventListener("click", (e) => {
        e.stopPropagation();
        this.startFromTitle();
      });
      this.titleModal.addEventListener("click", (e) => {
        if (e.target === this.titleModal) {
          this.startFromTitle();
        }
      });
      this.btnMute.addEventListener("click", () => {
        const muted = gameAudio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      this.btnDock.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameBus.emit("ui-open-dock");
      });
      this.btnClosePort.addEventListener("click", () => {
        gameAudio.playClick();
        this.closePortModal();
      });
      this.btnRepairHull.addEventListener("click", () => {
        gameAudio.playClick();
        gameBus.emit("ui-repair-hull");
      });
      this.btnStartAlphabet.addEventListener("click", () => {
        gameAudio.playClick();
        this.beginAlphabetMiniGame();
      });
      this.btnDeliverContract.addEventListener("click", () => {
        if (this.clearanceBusy) return;
        this.runClearanceBar("Sealing Colony Contract...", () => {
          gameBus.emit("ui-deliver-contract");
        });
      });
      this.btnUpgradeColony.addEventListener("click", () => {
        if (this.clearanceBusy) return;
        this.runClearanceBar("Signing Carthage Charter...", () => {
          gameBus.emit("ui-upgrade-carthage");
        });
      });
      this.btnRestart.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        gameAudio.playClick();
        this.endModal.classList.add("hidden");
        this.hudTop.classList.remove("hidden");
        this.hudBottom.classList.remove("hidden");
        this.objectiveCard.classList.remove("hidden");
        gameBus.emit("ui-restart-game");
      });
      this.btnKeepSailing.addEventListener("click", () => {
        gameAudio.playClick();
        this.endModal.classList.add("hidden");
        gameBus.emit("ui-keep-sailing");
      });
      window.addEventListener("keydown", (e) => {
        if (!this.titleModal.classList.contains("hidden") && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.startFromTitle();
          return;
        }
        if (e.key === "Escape" && !this.portModal.classList.contains("hidden")) {
          gameAudio.playClick();
          this.closePortModal();
        } else if (e.key.toLowerCase() === "m") {
          const muted = gameAudio.toggleMute();
          this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
        }
      });
    }
    bindGameEvents() {
      gameBus.on("scene-ready", () => {
        this.btnStart.disabled = false;
        this.btnStart.textContent = "\u26F5 Play \u2014 Set Sail";
        this.btnMute.textContent = gameAudio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
      });
      gameBus.on("hud-update", (snapshot) => {
        this.lastSnapshot = snapshot;
        this.renderHud(snapshot);
        if (snapshot.screen === "port" && snapshot.activePortId) {
          this.renderPortModal(snapshot);
        }
      });
      gameBus.on("port-opened", () => {
        this.alphabetActive = false;
        this.alphabetMiniBox.classList.add("hidden");
        this.hudTop.classList.add("hidden");
        this.hudBottom.classList.add("hidden");
        this.objectiveCard.classList.add("hidden");
        this.portModal.classList.remove("hidden");
        if (this.lastSnapshot) {
          this.renderPortModal(this.lastSnapshot);
        }
      });
      gameBus.on("port-closed", () => {
        this.portModal.classList.add("hidden");
        this.hudTop.classList.remove("hidden");
        this.hudBottom.classList.remove("hidden");
        this.objectiveCard.classList.remove("hidden");
        this.cancelClearance();
      });
      gameBus.on("route-banner", ({ title, subtitle }) => {
        this.showRouteBanner(title, subtitle);
      });
      gameBus.on("game-ended", ({ victory, snapshot }) => {
        this.portModal.classList.add("hidden");
        this.endModal.classList.remove("hidden");
        this.endEmblem.textContent = victory ? "Mediterranean Master" : "Lost at Sea";
        this.endTitle.textContent = victory ? "Carthage Metropolis Rises!" : "Cedar Hull Shattered";
        this.endSub.textContent = victory ? "Your royal Tyrian-purple sails united Tyre and Carthage, spreading the 22-letter phonetic alphabet across the Mediterranean!" : "Reefs, gales, or raiders claimed your merchant galley. Chart a safer course and seek sheltered coves during storms.";
        this.endSilver.textContent = `${snapshot.silver}`;
        this.endAlphabet.textContent = `${snapshot.alphabetPorts.length} / ${snapshot.totalPorts}`;
        this.endContracts.textContent = `${snapshot.contractsWon}`;
        this.endTier.textContent = `${snapshot.carthageTier} / 3`;
        if (victory) {
          this.btnKeepSailing.classList.remove("hidden");
        } else {
          this.btnKeepSailing.classList.add("hidden");
        }
      });
    }
    closePortModal() {
      this.cancelClearance();
      this.portModal.classList.add("hidden");
      gameBus.emit("ui-close-port");
    }
    showRouteBanner(title, subtitle) {
      this.routeBannerTitle.textContent = title;
      this.routeBannerSub.textContent = subtitle;
      this.routeBanner.classList.remove("hidden");
      if (this.bannerTimeout !== null) {
        window.clearTimeout(this.bannerTimeout);
      }
      this.bannerTimeout = window.setTimeout(() => {
        this.routeBanner.classList.add("hidden");
        this.bannerTimeout = null;
      }, 4200);
    }
    renderHud(s) {
      this.hudSilver.textContent = `${s.silver}`;
      this.hudCargo.textContent = `${s.cargoWeight} / ${s.cargoCapacity}`;
      this.hudRisk.className = "risk-badge";
      if (s.piracyRisk === "low") {
        this.hudRisk.classList.add("risk-low");
        this.hudRisk.textContent = "Low Risk";
      } else if (s.piracyRisk === "med") {
        this.hudRisk.classList.add("risk-med");
        this.hudRisk.textContent = "Pirate Risk";
      } else {
        this.hudRisk.classList.add("risk-high");
        this.hudRisk.textContent = "High Risk!";
      }
      const hullPct = Math.max(0, Math.round(s.hull / s.maxHull * 100));
      this.hudHullText.textContent = `${hullPct}%`;
      this.hudHullBar.style.width = `${hullPct}%`;
      if (hullPct > 55) {
        this.hudHullBar.style.background = "linear-gradient(90deg, #3a9b5f, #5ec47c)";
      } else if (hullPct > 28) {
        this.hudHullBar.style.background = "linear-gradient(90deg, #d98c26, #f0b84a)";
      } else {
        this.hudHullBar.style.background = "linear-gradient(90deg, #b82b2b, #e35252)";
      }
      const alphaCount = s.alphabetPorts.length;
      this.hudAlphabet.textContent = alphaCount > 0 ? `${alphaCount}/${s.totalPorts} (2\xD7)` : `0/${s.totalPorts} Ports`;
      this.hudWeatherPill.className = "hud-pill weather-pill interactive";
      if (s.weather === "clear") {
        this.hudWeatherLabel.textContent = "Seas & Winds";
        this.hudWeatherVal.textContent = "Clear Breeze";
      } else if (s.weather === "fog") {
        this.hudWeatherPill.classList.add("weather-fog");
        this.hudWeatherLabel.textContent = "\u2B50 North Star Active";
        this.hudWeatherVal.textContent = `Heavy Fog (${Math.ceil(s.weatherTimer)}s)`;
      } else if (s.weather === "gale_warning") {
        this.hudWeatherPill.classList.add("weather-warn");
        this.hudWeatherLabel.textContent = "\u26A0\uFE0F Gale Approaching";
        this.hudWeatherVal.textContent = `Seek Cove! (${Math.ceil(s.weatherTimer)}s)`;
      } else {
        this.hudWeatherPill.classList.add("weather-gale");
        this.hudWeatherLabel.textContent = s.shelteredAt ? "\u2693 Sheltered" : "\u26C8\uFE0F Heavy Gale!";
        this.hudWeatherVal.textContent = s.shelteredAt ? `Safe in ${s.shelteredAt}` : `Hull Taking Gales (${Math.ceil(s.weatherTimer)}s)`;
      }
      const tierNames = ["Site", "Post (1/3)", "Colony (2/3)", "Metropolis (3/3)"];
      this.objCarthageTier.textContent = `Carthage: ${tierNames[Math.min(3, s.carthageTier)]}`;
      if (s.activeContract) {
        const c = s.activeContract;
        const good = GOODS[c.goodId];
        const owned = s.cargo[c.goodId];
        this.objBody.innerHTML = `Deliver <strong>${c.quantity} ${good.icon} ${good.name}</strong> to <strong>${c.destinationName}</strong> for <strong>+${c.rewardSilver} Silver</strong> (Have: ${owned}/${c.quantity})`;
        this.rivalBarWrap.classList.remove("hidden");
        const pct = Math.min(100, Math.round(c.rivalProgress));
        this.rivalBarLabel.textContent = `Rival ${c.rivalName}: ${pct}%`;
        this.rivalBarFill.style.width = `${pct}%`;
      } else {
        this.objBody.textContent = "Sail west to Carthage to found and upgrade your trading post!";
        this.rivalBarWrap.classList.add("hidden");
      }
      if (s.shelteredAt) {
        this.shelterBadge.classList.remove("hidden");
        this.shelterBadge.textContent = `\u2693 Sheltered: ${s.shelteredAt}`;
      } else {
        this.shelterBadge.classList.add("hidden");
      }
      if (s.nearbyPortId && s.nearbyPortName && s.screen === "playing") {
        this.btnDock.classList.remove("hidden");
        const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
        this.btnDock.textContent = isCoarse ? `\u2693 Dock at ${s.nearbyPortName}` : `\u2693 Dock at ${s.nearbyPortName} [E]`;
      } else {
        this.btnDock.classList.add("hidden");
      }
    }
    renderPortModal(s) {
      const port = PORTS.find((p) => p.id === s.activePortId);
      if (!port) return;
      const hasAlphabet = s.alphabetPorts.includes(port.id);
      this.portName.textContent = `${port.name} Harbor`;
      this.portDesc.textContent = port.description;
      this.portHoldSummary.textContent = `Hold: ${s.cargoWeight}/${s.cargoCapacity} \u2022 Silver: ${s.silver}`;
      if (hasAlphabet) {
        this.manifestStatusBadge.className = "manifest-badge manifest-phonetic";
        this.manifestStatusBadge.textContent = "22-Letter Phonetic Alphabet (2\xD7 Speed, +25% Silver)";
        this.clearanceSpeedText.textContent = "0.55s / clearance (2\xD7 Faster!)";
        this.clearanceFill.classList.add("phonetic-fast");
        this.alphabetAdoptRow.classList.add("hidden");
        this.alphabetMiniBox.classList.add("hidden");
      } else {
        this.manifestStatusBadge.className = "manifest-badge manifest-picture";
        this.manifestStatusBadge.textContent = "Picture Script (1\xD7 Slow Clearance)";
        this.clearanceSpeedText.textContent = "1.25s / clearance";
        this.clearanceFill.classList.remove("phonetic-fast");
        this.alphabetAdoptRow.classList.remove("hidden");
      }
      if (port.isCarthage && s.carthageTier < CARTHAGE_TIERS.length) {
        const nextTier = CARTHAGE_TIERS[s.carthageTier];
        this.colonySection.classList.remove("hidden");
        this.colonyTitle.textContent = nextTier.title;
        this.colonyTierBadge.textContent = `Tier ${s.carthageTier} / 3`;
        const reqParts = [`${nextTier.silverCost} Silver`];
        let canAfford = s.silver >= nextTier.silverCost;
        for (const [gid, qty] of Object.entries(nextTier.cargoReq)) {
          const g = GOODS[gid];
          const have = s.cargo[gid];
          reqParts.push(`${qty} ${g.icon} ${g.name} (Have ${have})`);
          if (have < (qty ?? 0)) canAfford = false;
        }
        this.colonyReqText.textContent = `Requires: ${reqParts.join(" \u2022 ")}`;
        this.btnUpgradeColony.textContent = nextTier.title;
        this.btnUpgradeColony.disabled = !canAfford || this.clearanceBusy;
      } else {
        this.colonySection.classList.add("hidden");
      }
      const c = s.activeContract;
      if (c && c.destinationPortId === port.id) {
        const owned = s.cargo[c.goodId];
        const good = GOODS[c.goodId];
        const bonusReward = hasAlphabet ? Math.round(c.rewardSilver * 1.25) : c.rewardSilver;
        this.contractDeliverSection.classList.remove("hidden");
        this.contractRewardBadge.textContent = hasAlphabet ? `+${bonusReward} Silver (+25% Alphabet!)` : `+${bonusReward} Silver`;
        this.contractDeliverText.textContent = `Deliver ${c.quantity} ${good.icon} ${good.name} before ${c.rivalName} arrives! (You have ${owned}/${c.quantity})`;
        this.btnDeliverContract.disabled = owned < c.quantity || this.clearanceBusy;
      } else {
        this.contractDeliverSection.classList.add("hidden");
      }
      this.marketGrid.innerHTML = "";
      for (const good of GOOD_LIST) {
        const basePortPrice = getPortPrice(port, good.id);
        const buyPrice = basePortPrice;
        const sellPrice = hasAlphabet ? Math.round(basePortPrice * 1.25) : basePortPrice;
        const owned = s.cargo[good.id];
        const mult = port.priceMultipliers[good.id];
        const priceHint = mult <= 0.82 ? "Cheap Here" : mult >= 1.3 ? "High Demand!" : "Fair Price";
        const priceClass = mult <= 0.82 ? "price-low" : mult >= 1.3 ? "price-high" : "";
        const canBuy = !this.clearanceBusy && s.silver >= buyPrice && s.cargoWeight + good.weight <= s.cargoCapacity;
        const canSell = !this.clearanceBusy && owned > 0;
        const row = document.createElement("div");
        row.className = "good-row";
        row.innerHTML = `
        <div>
          <div class="good-name">${good.icon} ${good.name}</div>
          <div class="good-meta">Weight ${good.weight} \u2022 ${priceHint}</div>
        </div>
        <div class="price-tag ${priceClass}">
          Buy ${buyPrice} / Sell ${sellPrice}
        </div>
        <div class="good-owned-col" style="font-size: 13px; font-weight: 700;">
          Hold: ${owned}
        </div>
        <div class="trade-btns">
          <button class="trade-btn buy-btn" ${canBuy ? "" : "disabled"}>Buy</button>
          <button class="trade-btn sell-btn" ${canSell ? "" : "disabled"}>Sell</button>
        </div>
      `;
        const buyBtn = row.querySelector(".buy-btn");
        const sellBtn = row.querySelector(".sell-btn");
        buyBtn.addEventListener("click", () => {
          if (this.clearanceBusy) return;
          this.runClearanceBar(`Loading ${good.name}...`, () => {
            gameBus.emit("ui-trade", { portId: port.id, goodId: good.id, action: "buy" });
          });
        });
        sellBtn.addEventListener("click", () => {
          if (this.clearanceBusy) return;
          this.runClearanceBar(`Clearing ${good.name} Manifest...`, () => {
            gameBus.emit("ui-trade", { portId: port.id, goodId: good.id, action: "sell" });
          });
        });
        this.marketGrid.appendChild(row);
      }
      const missingHull = s.maxHull - s.hull;
      const repairCost = Math.max(15, Math.round(missingHull * 0.6));
      if (missingHull <= 1) {
        this.btnRepairHull.textContent = "\u2713 Cedar Hull Intact";
        this.btnRepairHull.disabled = true;
      } else {
        this.btnRepairHull.textContent = `\u{1F528} Repair Hull (${repairCost} Silver)`;
        this.btnRepairHull.disabled = s.silver < repairCost;
      }
    }
    runClearanceBar(label, onDone) {
      const s = this.lastSnapshot;
      const portId = s?.activePortId;
      const hasAlphabet = Boolean(portId && s?.alphabetPorts.includes(portId));
      const durationMs = hasAlphabet ? 480 : 1150;
      this.clearanceBusy = true;
      this.clearanceStatusText.textContent = hasAlphabet ? `\u26A1 ${label} (2\xD7 Phonetic Speed)` : `\u{1F422} ${label} (Slow Picture Script)`;
      this.clearanceFill.style.width = "0%";
      if (s) this.renderPortModal(s);
      const start = performance.now();
      const tick = () => {
        const elapsed = performance.now() - start;
        const pct = Math.min(100, elapsed / durationMs * 100);
        this.clearanceFill.style.width = `${pct}%`;
        if (elapsed >= durationMs) {
          this.clearanceBusy = false;
          this.clearanceTimer = null;
          this.clearanceStatusText.textContent = "Harbor Scribe Ready";
          this.clearanceFill.style.width = "0%";
          onDone();
        } else {
          this.clearanceTimer = window.requestAnimationFrame(tick);
        }
      };
      this.clearanceTimer = window.requestAnimationFrame(tick);
    }
    cancelClearance() {
      if (this.clearanceTimer !== null) {
        window.cancelAnimationFrame(this.clearanceTimer);
        this.clearanceTimer = null;
      }
      this.clearanceBusy = false;
      this.clearanceFill.style.width = "0%";
      this.clearanceStatusText.textContent = "Harbor Scribe Ready";
    }
    beginAlphabetMiniGame() {
      const pool = [...PHOENICIAN_LETTERS];
      this.alphabetTargets = [];
      for (let i = 0; i < 3; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        this.alphabetTargets.push(pool.splice(idx, 1)[0]);
      }
      this.alphabetActive = true;
      this.alphabetStep = 0;
      this.alphabetMiniBox.classList.remove("hidden");
      this.renderAlphabetStep();
    }
    renderAlphabetStep() {
      if (!this.alphabetActive) return;
      const target = this.alphabetTargets[this.alphabetStep];
      this.alphabetPrompt.textContent = `Inscribe Letter ${this.alphabetStep + 1}/3 \u2014 Select the Phoenician letter for "${target.sound}" (${target.name}):`;
      const distractors = PHOENICIAN_LETTERS.filter((l) => l.name !== target.name).sort(() => Math.random() - 0.5).slice(0, 2);
      const choices = [target, ...distractors].sort(() => Math.random() - 0.5);
      this.alphabetChoices.innerHTML = "";
      for (const choice of choices) {
        const btn = document.createElement("button");
        btn.className = "glyph-btn";
        btn.innerHTML = `<span class="glyph-symbol">${choice.glyph}</span> <span>${choice.name} (${choice.sound})</span>`;
        btn.addEventListener("click", () => {
          if (choice.name === target.name) {
            gameAudio.playAlphabet();
            this.alphabetStep++;
            if (this.alphabetStep >= this.alphabetTargets.length) {
              this.alphabetActive = false;
              this.alphabetMiniBox.classList.add("hidden");
              if (this.lastSnapshot?.activePortId) {
                gameBus.emit("ui-adopt-alphabet", this.lastSnapshot.activePortId);
              }
            } else {
              this.renderAlphabetStep();
            }
          } else {
            gameAudio.playDamage();
            btn.style.borderColor = "#b82b2b";
            btn.style.background = "#fce2e2";
          }
        });
        this.alphabetChoices.appendChild(btn);
      }
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function boot() {
    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => {
      });
    }
    void gameAudio.init();
    new HudController();
    const bestSilverSaved = await loadState("best_silver", 180);
    const seaScene = new SeaScene();
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#0e3b5c",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: "100%",
        height: "100%"
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [seaScene]
    });
    game.events.once(import_phaser2.default.Core.Events.READY, () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
        });
      }
    });
    gameBus.on("scene-ready", () => {
      seaScene.bestSilver = Math.max(seaScene.bestSilver, Number.isFinite(bestSilverSaved) ? bestSilverSaved : 180);
    });
    registerAutoSave(
      () => ({
        best_silver: Math.max(seaScene.bestSilver, seaScene.silver)
      }),
      { intervalMs: 12e3 }
    );
    gameBus.on("game-ended", ({ snapshot }) => {
      void saveState("best_silver", Math.max(snapshot.bestSilver, snapshot.silver));
    });
    window.game = {
      get state() {
        const snap = seaScene.buildSnapshot();
        const mappedScreen = snap.screen === "title" ? "title" : snap.screen === "gameover" ? "gameover" : "playing";
        return {
          screen: mappedScreen,
          score: snap.silver + snap.carthageTier * 250 + snap.alphabetPorts.length * 100,
          lives: snap.hull > 0 ? 1 : 0,
          player: {
            x: snap.playerX,
            y: snap.playerY,
            hull: snap.hull,
            silver: snap.silver,
            cargoWeight: snap.cargoWeight
          },
          carthageTier: snap.carthageTier,
          alphabetCount: snap.alphabetPorts.length,
          weather: snap.weather
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          seaScene.stepSimulation(dt);
        }
      },
      pause() {
        game.scene.pause("SeaScene");
      },
      resume() {
        game.scene.resume("SeaScene");
      },
      dockNearest() {
        return seaScene.dockNearest();
      },
      setWeather(kind) {
        seaScene.weather = kind;
        seaScene.weatherTimer = 18;
        seaScene.stepSimulation(0.016);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUxRQXMzdi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9zY2VuZXMvU2VhU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvd29ybGREYXRhLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc3lzdGVtcy9ldmVudHMudHMiLCAiLi4vc3JjL3VpL2h1ZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCByZWdpc3RlckF1dG9TYXZlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IFNlYVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvU2VhU2NlbmUnO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7IGdhbWVCdXMgfSBmcm9tICcuL3N5c3RlbXMvZXZlbnRzJztcbmltcG9ydCB7IFdlYXRoZXJLaW5kIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWQnO1xuXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyBhbnkpPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKHRoaXM6IGFueSwgY3R4OiBhbnksIGdvOiBhbnksIGVsOiBhbnkpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBsb2NhbCBPRkwgU3BlY3RyYWwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBDYW52YXMgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHkuY2F0Y2goKCkgPT4ge30pO1xuICB9XG5cbiAgLy8gUHJlbG9hZCBhdWRpbyBidWZmZXJzXG4gIHZvaWQgZ2FtZUF1ZGlvLmluaXQoKTtcblxuICAvLyBNb3VudCBET00gSFVEIGNvbnRyb2xsZXJcbiAgbmV3IEh1ZENvbnRyb2xsZXIoKTtcblxuICBjb25zdCBiZXN0U2lsdmVyU2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8bnVtYmVyPignYmVzdF9zaWx2ZXInLCAxODApO1xuXG4gIGNvbnN0IHNlYVNjZW5lID0gbmV3IFNlYVNjZW5lKCk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwZTNiNWMnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6ICcxMDAlJyxcbiAgICAgIGhlaWdodDogJzEwMCUnLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBjYWxsYmFja3M6IHtcbiAgICAgIHBvc3RCb290OiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQsXG4gICAgfSxcbiAgICBzY2VuZTogW3NlYVNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBjbGVhbmx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoUGhhc2VyLkNvcmUuRXZlbnRzLlJFQURZLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgZ2FtZUJ1cy5vbignc2NlbmUtcmVhZHknLCAoKSA9PiB7XG4gICAgc2VhU2NlbmUuYmVzdFNpbHZlciA9IE1hdGgubWF4KHNlYVNjZW5lLmJlc3RTaWx2ZXIsIE51bWJlci5pc0Zpbml0ZShiZXN0U2lsdmVyU2F2ZWQpID8gYmVzdFNpbHZlclNhdmVkIDogMTgwKTtcbiAgfSk7XG5cbiAgcmVnaXN0ZXJBdXRvU2F2ZShcbiAgICAoKSA9PiAoe1xuICAgICAgYmVzdF9zaWx2ZXI6IE1hdGgubWF4KHNlYVNjZW5lLmJlc3RTaWx2ZXIsIHNlYVNjZW5lLnNpbHZlciksXG4gICAgfSksXG4gICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9XG4gICk7XG5cbiAgZ2FtZUJ1cy5vbignZ2FtZS1lbmRlZCcsICh7IHNuYXBzaG90IH0pID0+IHtcbiAgICB2b2lkIHNhdmVTdGF0ZSgnYmVzdF9zaWx2ZXInLCBNYXRoLm1heChzbmFwc2hvdC5iZXN0U2lsdmVyLCBzbmFwc2hvdC5zaWx2ZXIpKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIHR5cGVkIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgZGV0ZXJtaW5pc3RpYyBwbGF5dGVzdGluZ1xuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzbmFwID0gc2VhU2NlbmUuYnVpbGRTbmFwc2hvdCgpO1xuICAgICAgY29uc3QgbWFwcGVkU2NyZWVuID1cbiAgICAgICAgc25hcC5zY3JlZW4gPT09ICd0aXRsZSdcbiAgICAgICAgICA/ICd0aXRsZSdcbiAgICAgICAgICA6IHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInXG4gICAgICAgICAgICA/ICdnYW1lb3ZlcidcbiAgICAgICAgICAgIDogJ3BsYXlpbmcnO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NyZWVuOiBtYXBwZWRTY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzbmFwLnNpbHZlciArIHNuYXAuY2FydGhhZ2VUaWVyICogMjUwICsgc25hcC5hbHBoYWJldFBvcnRzLmxlbmd0aCAqIDEwMCxcbiAgICAgICAgbGl2ZXM6IHNuYXAuaHVsbCA+IDAgPyAxIDogMCxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgeDogc25hcC5wbGF5ZXJYLFxuICAgICAgICAgIHk6IHNuYXAucGxheWVyWSxcbiAgICAgICAgICBodWxsOiBzbmFwLmh1bGwsXG4gICAgICAgICAgc2lsdmVyOiBzbmFwLnNpbHZlcixcbiAgICAgICAgICBjYXJnb1dlaWdodDogc25hcC5jYXJnb1dlaWdodCxcbiAgICAgICAgfSxcbiAgICAgICAgY2FydGhhZ2VUaWVyOiBzbmFwLmNhcnRoYWdlVGllcixcbiAgICAgICAgYWxwaGFiZXRDb3VudDogc25hcC5hbHBoYWJldFBvcnRzLmxlbmd0aCxcbiAgICAgICAgd2VhdGhlcjogc25hcC53ZWF0aGVyLFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNlYVNjZW5lLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgZ2FtZS5zY2VuZS5wYXVzZSgnU2VhU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIGdhbWUuc2NlbmUucmVzdW1lKCdTZWFTY2VuZScpO1xuICAgIH0sXG4gICAgZG9ja05lYXJlc3QoKSB7XG4gICAgICByZXR1cm4gc2VhU2NlbmUuZG9ja05lYXJlc3QoKTtcbiAgICB9LFxuICAgIHNldFdlYXRoZXIoa2luZDogV2VhdGhlcktpbmQpIHtcbiAgICAgIHNlYVNjZW5lLndlYXRoZXIgPSBraW5kO1xuICAgICAgc2VhU2NlbmUud2VhdGhlclRpbWVyID0gMTg7XG4gICAgICBzZWFTY2VuZS5zdGVwU2ltdWxhdGlvbigwLjAxNik7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgQ0FSVEhBR0VfVElFUlMsXG4gIENPVkVTLFxuICBHT09EUyxcbiAgUE9SVFMsXG4gIFJFRUZTLFxuICBXT1JMRF9IRUlHSFQsXG4gIFdPUkxEX1dJRFRILFxuICBjcmVhdGVDb250cmFjdCxcbiAgZ2V0UG9ydFByaWNlLFxufSBmcm9tICcuLi9kYXRhL3dvcmxkRGF0YSc7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7IGdhbWVCdXMgfSBmcm9tICcuLi9zeXN0ZW1zL2V2ZW50cyc7XG5pbXBvcnQge1xuICBDb250cmFjdCxcbiAgR2FtZVNjcmVlbixcbiAgR29vZElkLFxuICBIdWRTbmFwc2hvdCxcbiAgUGxheWVyQ2FyZ28sXG4gIFBvcnRDb25maWcsXG4gIFdlYXRoZXJLaW5kLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBQaXJhdGVFbnRpdHkge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIGhvbWVYOiBudW1iZXI7XG4gIGhvbWVZOiBudW1iZXI7XG4gIHBhdHJvbEFuZ2xlOiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGNoYXNpbmc6IGJvb2xlYW47XG4gIHJhaWRDb29sZG93bjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUml2YWxFbnRpdHkge1xuICBuYW1lOiBzdHJpbmc7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICByb3V0ZUlkeDogbnVtYmVyO1xuICByb3V0ZTogc3RyaW5nW107XG4gIHNwZWVkOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBMaWdodGhvdXNlVmlzdWFsIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgYmVhbTogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwaGFzZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgU2VhU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICAvLyBDb3JlIHN0YXRlXG4gIHB1YmxpYyBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwdWJsaWMgc2lsdmVyID0gMTgwO1xuICBwdWJsaWMgYmVzdFNpbHZlciA9IDE4MDtcbiAgcHVibGljIGh1bGwgPSAxMDA7XG4gIHB1YmxpYyBtYXhIdWxsID0gMTAwO1xuICBwdWJsaWMgY2FyZ286IFBsYXllckNhcmdvID0geyBwdXJwbGVfZHllOiAwLCBjZWRhcl90aW1iZXI6IDAsIHNpbHZlcl9vcmU6IDAgfTtcbiAgcHVibGljIGNhcmdvQ2FwYWNpdHkgPSAxMjtcbiAgcHVibGljIGFscGhhYmV0UG9ydHM6IHN0cmluZ1tdID0gW107XG4gIHB1YmxpYyBjYXJ0aGFnZVRpZXIgPSAwO1xuICBwdWJsaWMgY29udHJhY3RzV29uID0gMDtcbiAgcHVibGljIGNvbnRyYWN0Q291bnRlciA9IDA7XG4gIHB1YmxpYyBhY3RpdmVDb250cmFjdDogQ29udHJhY3QgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHdlYXRoZXI6IFdlYXRoZXJLaW5kID0gJ2NsZWFyJztcbiAgcHVibGljIHdlYXRoZXJUaW1lciA9IDM2O1xuICBwdWJsaWMgc2hlbHRlcmVkQXQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgbmVhcmJ5UG9ydElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGFjdGl2ZVBvcnRJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyB2aWN0b3J5QWNrbm93bGVkZ2VkID0gZmFsc2U7XG5cbiAgLy8gUGxheWVyIHNoaXAga2luZW1hdGljc1xuICBwdWJsaWMgcGxheWVyU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHJpdmF0ZSBwbGF5ZXJWeCA9IDA7XG4gIHByaXZhdGUgcGxheWVyVnkgPSAwO1xuICBwcml2YXRlIHBsYXllckFuZ2xlID0gTWF0aC5QSTsgLy8gRmFjaW5nIHdlc3QgZnJvbSBUeXJlIHRvd2FyZCB0aGUgTWVkaXRlcnJhbmVhblxuICBwcml2YXRlIGRhbWFnZUludnVsblRpbWVyID0gMDtcbiAgcHJpdmF0ZSBnYWxlRGFtYWdlQWNjdW0gPSAwO1xuICBwcml2YXRlIHdha2VUaW1lciA9IDA7XG4gIHByaXZhdGUgaHVkRW1pdFRpbWVyID0gMDtcblxuICAvLyBXYXlwb2ludCBhdXRvcGlsb3RcbiAgcHJpdmF0ZSB3YXlwb2ludDogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgd2F5cG9pbnRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgLy8gV29ybGQgdmlzdWFsc1xuICBwcml2YXRlIHNlYVRpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBsaWdodGhvdXNlczogTGlnaHRob3VzZVZpc3VhbFtdID0gW107XG4gIHByaXZhdGUgcGlyYXRlczogUGlyYXRlRW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSByaXZhbHM6IFJpdmFsRW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSB3b3JsZE92ZXJsYXlHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZm9nT3ZlcmxheUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBtaW5pbWFwR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG5vcnRoU3RhckxhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgd2luZFN0cmVha3M6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IGxlbjogbnVtYmVyOyBzcGVlZDogbnVtYmVyIH0+ID0gW107XG5cbiAgLy8gSW5wdXRcbiAgcHJpdmF0ZSBjdXJzb3JzITogUGhhc2VyLlR5cGVzLklucHV0LktleWJvYXJkLkN1cnNvcktleXM7XG4gIHByaXZhdGUga2V5cyE6IHtcbiAgICBXOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIEE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgUzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBEOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIEU6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgU1BBQ0U6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIH07XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBidXNVbnN1YnM6IEFycmF5PCgpID0+IHZvaWQ+ID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdTZWFTY2VuZScgfSk7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbWVkaXRlcnJhbmVhbl9zZWEnLCAnYXNzZXRzL2JhY2tncm91bmRzL21lZGl0ZXJyYW5lYW5fc2VhLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGxheWVyX2dhbGxleScsICdhc3NldHMvc3ByaXRlcy9wbGF5ZXJfZ2FsbGV5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGlyYXRlX2dhbGxleScsICdhc3NldHMvc3ByaXRlcy9waXJhdGVfZ2FsbGV5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncml2YWxfZ2FsbGV5JywgJ2Fzc2V0cy9zcHJpdGVzL3JpdmFsX2dhbGxleS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BvcnRfY2l0eScsICdhc3NldHMvc3ByaXRlcy9wb3J0X2NpdHkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYXJ0aGFnZV9jb2xvbnknLCAnYXNzZXRzL3Nwcml0ZXMvY2FydGhhZ2VfY29sb255LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2hlbHRlcl9jb3ZlJywgJ2Fzc2V0cy9zcHJpdGVzL3NoZWx0ZXJfY292ZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3JlZWZfc2hvYWwnLCAnYXNzZXRzL3Nwcml0ZXMvcmVlZl9zaG9hbC5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0UnVuU3RhdGUoKTtcbiAgICB0aGlzLmVuc3VyZVByb2NlZHVyYWxUZXh0dXJlcygpO1xuXG4gICAgLy8gU2VhbWxlc3MgTWVkaXRlcnJhbmVhbiBzZWEgYmFja2dyb3VuZFxuICAgIHRoaXMuc2VhVGlsZSA9IHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZShXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCAvIDIsIFdPUkxEX1dJRFRILCBXT1JMRF9IRUlHSFQsICdtZWRpdGVycmFuZWFuX3NlYScpXG4gICAgICAuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBXb3JsZCBvdmVybGF5IGdyYXBoaWNzICh0cmFkZSByb3V0ZSBsaW5lcywgaGFyYm9yIHJpbmdzLCBwaXJhdGUgY2hhc2UgbGluZXMsIE5vcnRoIFN0YXIgY29tcGFzcylcbiAgICB0aGlzLndvcmxkT3ZlcmxheUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG4gICAgdGhpcy53YXlwb2ludEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNik7XG5cbiAgICAvLyBCdWlsZCByZWVmcywgY292ZXMsIGFuZCBwb3J0c1xuICAgIHRoaXMuYnVpbGRSZWVmcygpO1xuICAgIHRoaXMuYnVpbGRDb3ZlcygpO1xuICAgIHRoaXMuYnVpbGRQb3J0cygpO1xuXG4gICAgLy8gUGxheWVyIFBob2VuaWNpYW4gR2FsbGV5IHN0YXJ0aW5nIG5lYXIgVHlyZVxuICAgIHRoaXMucGxheWVyU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUoMjQ5MCwgOTYwLCAncGxheWVyX2dhbGxleScpXG4gICAgICAuc2V0U2NhbGUoMC4zMilcbiAgICAgIC5zZXREZXB0aCgxNSlcbiAgICAgIC5zZXRSb3RhdGlvbih0aGlzLnBsYXllckFuZ2xlICsgTWF0aC5QSSAvIDIpO1xuXG4gICAgLy8gU3Bhd24gQUkgUGlyYXRlcyAmIFJpdmFsIFBob2VuaWNpYW4gQ2FwdGFpbnNcbiAgICB0aGlzLmJ1aWxkUGlyYXRlcygpO1xuICAgIHRoaXMuYnVpbGRSaXZhbHMoKTtcblxuICAgIC8vIFNjcmVlbi1zcGFjZSBhdG1vc3BoZXJpYyBmb2cgLyBnYWxlIHdpbmQgJiBOb3J0aCBTdGFyIGNvbnN0ZWxsYXRpb24gb3ZlcmxheVxuICAgIHRoaXMuZm9nT3ZlcmxheUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0U2Nyb2xsRmFjdG9yKDApLnNldERlcHRoKDQwKTtcbiAgICB0aGlzLm5vcnRoU3RhckxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTI2MDUgUE9MQVJJUyBcdTIwMTQgRk9MTE9XIFNUQVJMSUdIVCBUTyBIQVJCT1InLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZlODlhJyxcbiAgICAgICAgc3Ryb2tlOiAnIzBhMWYzNicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgIC5zZXRTY3JvbGxGYWN0b3IoMClcbiAgICAgIC5zZXREZXB0aCg0MilcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIFNjcmVlbi1zcGFjZSBNaW5pbWFwXG4gICAgdGhpcy5taW5pbWFwR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXRTY3JvbGxGYWN0b3IoMCkuc2V0RGVwdGgoNDUpO1xuXG4gICAgLy8gU2VlZCB3aW5kIHN0cmVha3MgZm9yIGdhbGUgd2VhdGhlclxuICAgIHRoaXMud2luZFN0cmVha3MgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQyOyBpKyspIHtcbiAgICAgIHRoaXMud2luZFN0cmVha3MucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiAxNDAwLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogOTAwLFxuICAgICAgICBsZW46IDQ1ICsgTWF0aC5yYW5kb20oKSAqIDU1LFxuICAgICAgICBzcGVlZDogNDgwICsgTWF0aC5yYW5kb20oKSAqIDI2MCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIENhbWVyYSBzZXR1cFxuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCBXT1JMRF9XSURUSCwgV09STERfSEVJR0hUKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zdGFydEZvbGxvdyh0aGlzLnBsYXllclNwcml0ZSwgdHJ1ZSwgMC4xLCAwLjEpO1xuICAgIHRoaXMuYXBwbHlSZXNwb25zaXZlQ2FtZXJhKCk7XG5cbiAgICAvLyBSZXNpemUgbGlzdGVuZXIgd2l0aCBjbGVhbiBzaHV0ZG93biB0ZWFyZG93blxuICAgIHRoaXMucmVzaXplSGFuZGxlciA9ICgpID0+IHRoaXMuYXBwbHlSZXNwb25zaXZlQ2FtZXJhKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcblxuICAgIC8vIElucHV0IHNldHVwXG4gICAgdGhpcy5zZXR1cElucHV0cygpO1xuICAgIHRoaXMuYmluZEJ1c0hhbmRsZXJzKCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgICBmb3IgKGNvbnN0IHVuc3ViIG9mIHRoaXMuYnVzVW5zdWJzKSB1bnN1YigpO1xuICAgICAgdGhpcy5idXNVbnN1YnMgPSBbXTtcbiAgICB9KTtcblxuICAgIC8vIE5vdGlmeSBVSSAmIHN0YXJ0IGFtYmllbnQgdGl0bGUtc2NyZWVuIHBhblxuICAgIGdhbWVCdXMuZW1pdCgnc2NlbmUtcmVhZHknKTtcbiAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNldFJ1blN0YXRlKCk6IHZvaWQge1xuICAgIGNvbnN0IHRpdGxlSGlkZGVuID1cbiAgICAgIHR5cGVvZiBkb2N1bWVudCAhPT0gJ3VuZGVmaW5lZCcgJiZcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1tb2RhbCcpPy5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2NyZWVuID0gdGl0bGVIaWRkZW4gPyAncGxheWluZycgOiAndGl0bGUnO1xuICAgIHRoaXMuc2lsdmVyID0gMTgwO1xuICAgIHRoaXMuaHVsbCA9IDEwMDtcbiAgICB0aGlzLm1heEh1bGwgPSAxMDA7XG4gICAgdGhpcy5jYXJnbyA9IHsgcHVycGxlX2R5ZTogMSwgY2VkYXJfdGltYmVyOiAxLCBzaWx2ZXJfb3JlOiAwIH07XG4gICAgdGhpcy5jYXJnb0NhcGFjaXR5ID0gMTI7XG4gICAgdGhpcy5hbHBoYWJldFBvcnRzID0gW107XG4gICAgdGhpcy5jYXJ0aGFnZVRpZXIgPSAwO1xuICAgIHRoaXMuY29udHJhY3RzV29uID0gMDtcbiAgICB0aGlzLmNvbnRyYWN0Q291bnRlciA9IDA7XG4gICAgdGhpcy5hY3RpdmVDb250cmFjdCA9IGNyZWF0ZUNvbnRyYWN0KDApO1xuICAgIHRoaXMud2VhdGhlciA9ICdjbGVhcic7XG4gICAgdGhpcy53ZWF0aGVyVGltZXIgPSAzNDtcbiAgICB0aGlzLnNoZWx0ZXJlZEF0ID0gbnVsbDtcbiAgICB0aGlzLm5lYXJieVBvcnRJZCA9IG51bGw7XG4gICAgdGhpcy5hY3RpdmVQb3J0SWQgPSBudWxsO1xuICAgIHRoaXMudmljdG9yeUFja25vd2xlZGdlZCA9IGZhbHNlO1xuICAgIHRoaXMucGxheWVyVnggPSAwO1xuICAgIHRoaXMucGxheWVyVnkgPSAwO1xuICAgIHRoaXMucGxheWVyQW5nbGUgPSBNYXRoLlBJO1xuICAgIHRoaXMuZGFtYWdlSW52dWxuVGltZXIgPSAwO1xuICAgIHRoaXMuZ2FsZURhbWFnZUFjY3VtID0gMDtcbiAgICB0aGlzLndheXBvaW50ID0gbnVsbDtcbiAgICB0aGlzLmxpZ2h0aG91c2VzID0gW107XG4gICAgdGhpcy5waXJhdGVzID0gW107XG4gICAgdGhpcy5yaXZhbHMgPSBbXTtcbiAgfVxuXG4gIHByaXZhdGUgZW5zdXJlUHJvY2VkdXJhbFRleHR1cmVzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2JlYWNvbl9nbG93JykpIHtcbiAgICAgIGNvbnN0IHRleCA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCdiZWFjb25fZ2xvdycsIDEyOCwgMTI4KTtcbiAgICAgIGlmICh0ZXgpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gdGV4LmdldENvbnRleHQoKTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCg2NCwgNjQsIDQsIDY0LCA2NCwgNjIpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsIDI0NSwgMTkwLCAwLjk1KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjM1LCAncmdiYSgyNTUsIDE5MCwgNzAsIDAuNTUpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDI1NSwgMTUwLCAzMCwgMCknKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCAxMjgsIDEyOCk7XG4gICAgICAgIHRleC5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3dha2VfZG90JykpIHtcbiAgICAgIGNvbnN0IHRleCA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCd3YWtlX2RvdCcsIDMyLCAzMik7XG4gICAgICBpZiAodGV4KSB7XG4gICAgICAgIGNvbnN0IGN0eCA9IHRleC5nZXRDb250ZXh0KCk7XG4gICAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoMTYsIDE2LCAyLCAxNiwgMTYsIDE1KTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjQwLCAyNTIsIDI1NSwgMC43MiknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC42LCAncmdiYSgxODAsIDIzMiwgMjU1LCAwLjM1KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgxODAsIDIzMiwgMjU1LCAwKScpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIDMyLCAzMik7XG4gICAgICAgIHRleC5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFJlZWZzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgciBvZiBSRUVGUykge1xuICAgICAgdGhpcy5hZGQuaW1hZ2Uoci54LCByLnksICdyZWVmX3Nob2FsJykuc2V0U2NhbGUoci5zY2FsZSkuc2V0RGVwdGgoNCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZENvdmVzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgYyBvZiBDT1ZFUykge1xuICAgICAgdGhpcy5hZGQuaW1hZ2UoYy54LCBjLnksICdzaGVsdGVyX2NvdmUnKS5zZXRTY2FsZShjLnNjYWxlKS5zZXREZXB0aCg3KTtcblxuICAgICAgY29uc3QgbHggPSBjLnggKyBjLmJlYWNvbk9mZnNldC54O1xuICAgICAgY29uc3QgbHkgPSBjLnkgKyBjLmJlYWNvbk9mZnNldC55O1xuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShseCwgbHksICdiZWFjb25fZ2xvdycpXG4gICAgICAgIC5zZXRTY2FsZSgwLjc1KVxuICAgICAgICAuc2V0RGVwdGgoMTgpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcbiAgICAgIGNvbnN0IGJlYW0gPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE3KTtcbiAgICAgIHRoaXMubGlnaHRob3VzZXMucHVzaCh7XG4gICAgICAgIHg6IGx4LFxuICAgICAgICB5OiBseSxcbiAgICAgICAgZ2xvdyxcbiAgICAgICAgYmVhbSxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLmFkZFxuICAgICAgICAudGV4dChjLngsIGMueSArIDg0LCBgXHUyNjkzICR7Yy5uYW1lfWAsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2U4ZmZmMCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxOSwgNjQsIDQ4LCAwLjc4KScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA3LCB5OiAzIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgoMjIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRQb3J0cygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHAgb2YgUE9SVFMpIHtcbiAgICAgIHRoaXMuYWRkLmltYWdlKHAueCwgcC55LCBwLnNwcml0ZUtleSkuc2V0U2NhbGUocC5zY2FsZSkuc2V0RGVwdGgoOCk7XG5cbiAgICAgIGNvbnN0IGx4ID0gcC54ICsgcC5saWdodGhvdXNlT2Zmc2V0Lng7XG4gICAgICBjb25zdCBseSA9IHAueSArIHAubGlnaHRob3VzZU9mZnNldC55O1xuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShseCwgbHksICdiZWFjb25fZ2xvdycpXG4gICAgICAgIC5zZXRTY2FsZSgxLjA1KVxuICAgICAgICAuc2V0RGVwdGgoMTgpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcbiAgICAgIGNvbnN0IGJlYW0gPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE3KTtcbiAgICAgIHRoaXMubGlnaHRob3VzZXMucHVzaCh7XG4gICAgICAgIHg6IGx4LFxuICAgICAgICB5OiBseSxcbiAgICAgICAgZ2xvdyxcbiAgICAgICAgYmVhbSxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBiYWRnZUNvbG9yID0gcC5pc0NhcnRoYWdlID8gJyM2YTFiNWQnIDogJyM3ZDJkMWEnO1xuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLnRleHQocC54LCBwLnkgKyAxMTYsIHAuaXNDYXJ0aGFnZSA/IGBcdTI2MDUgJHtwLm5hbWV9IENvbG9ueWAgOiBwLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE3cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjllNicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBiYWRnZUNvbG9yLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogMTAsIHk6IDQgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCgyMik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFBpcmF0ZXMoKTogdm9pZCB7XG4gICAgY29uc3QgcGlyYXRlSG9tZXMgPSBbXG4gICAgICB7IHg6IDE5NjAsIHk6IDg4MCB9LFxuICAgICAgeyB4OiAxMjgwLCB5OiA2OTAgfSxcbiAgICAgIHsgeDogNzUwLCB5OiAxMTIwIH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGggb2YgcGlyYXRlSG9tZXMpIHtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5zcHJpdGUoaC54LCBoLnksICdwaXJhdGVfZ2FsbGV5JylcbiAgICAgICAgLnNldFNjYWxlKDAuMzApXG4gICAgICAgIC5zZXREZXB0aCgxNCk7XG4gICAgICB0aGlzLnBpcmF0ZXMucHVzaCh7XG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgaG9tZVg6IGgueCxcbiAgICAgICAgaG9tZVk6IGgueSxcbiAgICAgICAgcGF0cm9sQW5nbGU6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgICAgdng6IDAsXG4gICAgICAgIHZ5OiAwLFxuICAgICAgICBjaGFzaW5nOiBmYWxzZSxcbiAgICAgICAgcmFpZENvb2xkb3duOiAwLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFJpdmFscygpOiB2b2lkIHtcbiAgICBjb25zdCBjb25maWdzID0gW1xuICAgICAgeyBuYW1lOiAnQ2FwdC4gSGFubm8nLCByb3V0ZTogWyd0eXJlJywgJ2N5cHJ1cycsICdjcmV0ZScsICdzaWNpbHknLCAnY2FydGhhZ2UnXSwgc3RhcnRJZHg6IDEsIHNwZWVkOiAxMjAgfSxcbiAgICAgIHsgbmFtZTogJ0NhcHQuIEJvZGFzaHRhcnQnLCByb3V0ZTogWydjYXJ0aGFnZScsICdzaWNpbHknLCAnY3JldGUnLCAndHlyZSddLCBzdGFydElkeDogMiwgc3BlZWQ6IDExMiB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBjZmcgb2YgY29uZmlncykge1xuICAgICAgY29uc3Qgc3RhcnRQb3J0ID0gUE9SVFMuZmluZCgocCkgPT4gcC5pZCA9PT0gY2ZnLnJvdXRlW2NmZy5zdGFydElkeF0pID8/IFBPUlRTWzBdO1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLnNwcml0ZShzdGFydFBvcnQueCArIDEyMCwgc3RhcnRQb3J0LnkgLSA2MCwgJ3JpdmFsX2dhbGxleScpXG4gICAgICAgIC5zZXRTY2FsZSgwLjI5KVxuICAgICAgICAuc2V0RGVwdGgoMTMpO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChzdGFydFBvcnQueCArIDEyMCwgc3RhcnRQb3J0LnkgLSAxMDAsIGNmZy5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmY2ZDYnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjAsIDYyLCA4MiwgMC43MiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDIxKTtcbiAgICAgIHRoaXMucml2YWxzLnB1c2goe1xuICAgICAgICBuYW1lOiBjZmcubmFtZSxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBsYWJlbCxcbiAgICAgICAgcm91dGVJZHg6IChjZmcuc3RhcnRJZHggKyAxKSAlIGNmZy5yb3V0ZS5sZW5ndGgsXG4gICAgICAgIHJvdXRlOiBjZmcucm91dGUsXG4gICAgICAgIHNwZWVkOiBjZmcuc3BlZWQsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldHVwSW5wdXRzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmlucHV0LmtleWJvYXJkKSB7XG4gICAgICB0aGlzLmN1cnNvcnMgPSB0aGlzLmlucHV0LmtleWJvYXJkLmNyZWF0ZUN1cnNvcktleXMoKTtcbiAgICAgIHRoaXMua2V5cyA9IHtcbiAgICAgICAgVzogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlcpLFxuICAgICAgICBBOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQSksXG4gICAgICAgIFM6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TKSxcbiAgICAgICAgRDogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkQpLFxuICAgICAgICBFOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRSksXG4gICAgICAgIFNQQUNFOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuU1BBQ0UpLFxuICAgICAgfTtcblxuICAgICAgdGhpcy5rZXlzLkUub24oJ2Rvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMubmVhcmJ5UG9ydElkKSB7XG4gICAgICAgICAgdGhpcy5vcGVuUG9ydCh0aGlzLm5lYXJieVBvcnRJZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgdGhpcy5rZXlzLlNQQUNFLm9uKCdkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLm5lYXJieVBvcnRJZCkge1xuICAgICAgICAgIHRoaXMub3BlblBvcnQodGhpcy5uZWFyYnlQb3J0SWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBDbGljayAvIFRhcCBhbnl3aGVyZSBvbiBzZWEgdG8gcGxvdCBhIHNhaWxpbmcgd2F5cG9pbnRcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3Qgd29ybGRQdCA9IHRoaXMuY2FtZXJhcy5tYWluLmdldFdvcmxkUG9pbnQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgY29uc3QgY2xhbXBlZFggPSBQaGFzZXIuTWF0aC5DbGFtcCh3b3JsZFB0LngsIDcwLCBXT1JMRF9XSURUSCAtIDcwKTtcbiAgICAgIGNvbnN0IGNsYW1wZWRZID0gUGhhc2VyLk1hdGguQ2xhbXAod29ybGRQdC55LCA3MCwgV09STERfSEVJR0hUIC0gNzApO1xuICAgICAgdGhpcy53YXlwb2ludCA9IHsgeDogY2xhbXBlZFgsIHk6IGNsYW1wZWRZIH07XG4gICAgICBnYW1lQXVkaW8ucGxheUNsaWNrKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRCdXNIYW5kbGVycygpOiB2b2lkIHtcbiAgICBjb25zdCBvbiA9IDxLIGV4dGVuZHMga2V5b2YgaW1wb3J0KCcuLi9zeXN0ZW1zL2V2ZW50cycpLkdhbWVFdmVudHM+KFxuICAgICAgZXZ0OiBLLFxuICAgICAgZm46IGltcG9ydCgnLi4vc3lzdGVtcy9ldmVudHMnKS5HYW1lRXZlbnRzW0tdXG4gICAgKSA9PiB7XG4gICAgICBnYW1lQnVzLm9uKGV2dCwgZm4gYXMgYW55KTtcbiAgICAgIHRoaXMuYnVzVW5zdWJzLnB1c2goKCkgPT4gZ2FtZUJ1cy5vZmYoZXZ0LCBmbiBhcyBhbnkpKTtcbiAgICB9O1xuXG4gICAgb24oJ3VpLXN0YXJ0LWdhbWUnLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gICAgfSk7XG5cbiAgICBvbigndWktcmVzdGFydC1nYW1lJywgKCkgPT4ge1xuICAgICAgdGhpcy5yZXNldFJ1blN0YXRlKCk7XG4gICAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRQb3NpdGlvbigyNDkwLCA5NjApLnNldFJvdGF0aW9uKHRoaXMucGxheWVyQW5nbGUgKyBNYXRoLlBJIC8gMik7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gICAgfSk7XG5cbiAgICBvbigndWkta2VlcC1zYWlsaW5nJywgKCkgPT4ge1xuICAgICAgdGhpcy52aWN0b3J5QWNrbm93bGVkZ2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgICB9KTtcblxuICAgIG9uKCd1aS1vcGVuLWRvY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLm5lYXJieVBvcnRJZCkge1xuICAgICAgICB0aGlzLm9wZW5Qb3J0KHRoaXMubmVhcmJ5UG9ydElkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIG9uKCd1aS1jbG9zZS1wb3J0JywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncG9ydCcpIHtcbiAgICAgICAgdGhpcy5hY3RpdmVQb3J0SWQgPSBudWxsO1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgICAgZ2FtZUJ1cy5lbWl0KCdwb3J0LWNsb3NlZCcpO1xuICAgICAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgb24oJ3VpLXRyYWRlJywgKHsgcG9ydElkLCBnb29kSWQsIGFjdGlvbiB9KSA9PiB7XG4gICAgICB0aGlzLmhhbmRsZVRyYWRlKHBvcnRJZCwgZ29vZElkLCBhY3Rpb24pO1xuICAgIH0pO1xuXG4gICAgb24oJ3VpLWFkb3B0LWFscGhhYmV0JywgKHBvcnRJZCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmFscGhhYmV0UG9ydHMuaW5jbHVkZXMocG9ydElkKSkge1xuICAgICAgICB0aGlzLmFscGhhYmV0UG9ydHMucHVzaChwb3J0SWQpO1xuICAgICAgICBjb25zdCBwb3J0ID0gUE9SVFMuZmluZCgocCkgPT4gcC5pZCA9PT0gcG9ydElkKTtcbiAgICAgICAgdGhpcy5zaWx2ZXIgKz0gNDU7XG4gICAgICAgIHRoaXMuYmVzdFNpbHZlciA9IE1hdGgubWF4KHRoaXMuYmVzdFNpbHZlciwgdGhpcy5zaWx2ZXIpO1xuICAgICAgICBnYW1lQXVkaW8ucGxheUppbmdsZSgpO1xuICAgICAgICBnYW1lQnVzLmVtaXQoJ3JvdXRlLWJhbm5lcicsIHtcbiAgICAgICAgICB0aXRsZTogJzIyLUxldHRlciBQaG9uZXRpYyBBbHBoYWJldCBBZG9wdGVkIScsXG4gICAgICAgICAgc3VidGl0bGU6IGAke3BvcnQ/Lm5hbWUgPz8gJ1BvcnQnfSBjbGVhcmFuY2Ugc3BlZWQgZG91YmxlZCAoMlx1MDBENykgJiArMjUlIHNpbHZlciBib251cyAoKzQ1IFNpbHZlciBncmFudClgLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIG9uKCd1aS1yZXBhaXItaHVsbCcsICgpID0+IHtcbiAgICAgIGNvbnN0IG1pc3NpbmcgPSB0aGlzLm1heEh1bGwgLSB0aGlzLmh1bGw7XG4gICAgICBpZiAobWlzc2luZyA8PSAxKSByZXR1cm47XG4gICAgICBjb25zdCBjb3N0ID0gTWF0aC5tYXgoMTUsIE1hdGgucm91bmQobWlzc2luZyAqIDAuNikpO1xuICAgICAgaWYgKHRoaXMuc2lsdmVyID49IGNvc3QpIHtcbiAgICAgICAgdGhpcy5zaWx2ZXIgLT0gY29zdDtcbiAgICAgICAgdGhpcy5odWxsID0gdGhpcy5tYXhIdWxsO1xuICAgICAgICBnYW1lQXVkaW8ucGxheURvY2soKTtcbiAgICAgICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIG9uKCd1aS1kZWxpdmVyLWNvbnRyYWN0JywgKCkgPT4ge1xuICAgICAgdGhpcy5oYW5kbGVEZWxpdmVyQ29udHJhY3QoKTtcbiAgICB9KTtcblxuICAgIG9uKCd1aS11cGdyYWRlLWNhcnRoYWdlJywgKCkgPT4ge1xuICAgICAgdGhpcy5oYW5kbGVVcGdyYWRlQ2FydGhhZ2UoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlSZXNwb25zaXZlQ2FtZXJhKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBjb25zdCBtaW5EaW0gPSBNYXRoLm1pbih3LCBoKTtcbiAgICBjb25zdCB6b29tID0gbWluRGltIDwgNDgwID8gMC42OCA6IG1pbkRpbSA8IDcyMCA/IDAuODIgOiAwLjk0O1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFpvb20oem9vbSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q2FyZ29XZWlnaHQoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gKFxuICAgICAgdGhpcy5jYXJnby5wdXJwbGVfZHllICogR09PRFMucHVycGxlX2R5ZS53ZWlnaHQgK1xuICAgICAgdGhpcy5jYXJnby5jZWRhcl90aW1iZXIgKiBHT09EUy5jZWRhcl90aW1iZXIud2VpZ2h0ICtcbiAgICAgIHRoaXMuY2FyZ28uc2lsdmVyX29yZSAqIEdPT0RTLnNpbHZlcl9vcmUud2VpZ2h0XG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDYXJnb1ZhbHVlKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIChcbiAgICAgIHRoaXMuY2FyZ28ucHVycGxlX2R5ZSAqIEdPT0RTLnB1cnBsZV9keWUuYmFzZVByaWNlICtcbiAgICAgIHRoaXMuY2FyZ28uY2VkYXJfdGltYmVyICogR09PRFMuY2VkYXJfdGltYmVyLmJhc2VQcmljZSArXG4gICAgICB0aGlzLmNhcmdvLnNpbHZlcl9vcmUgKiBHT09EUy5zaWx2ZXJfb3JlLmJhc2VQcmljZVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UGlyYWN5UmlzaygpOiAnbG93JyB8ICdtZWQnIHwgJ2hpZ2gnIHtcbiAgICBjb25zdCBmaWxsUmF0aW8gPSB0aGlzLmdldENhcmdvV2VpZ2h0KCkgLyBNYXRoLm1heCgxLCB0aGlzLmNhcmdvQ2FwYWNpdHkpO1xuICAgIGNvbnN0IHZhbCA9IHRoaXMuZ2V0Q2FyZ29WYWx1ZSgpO1xuICAgIGlmIChmaWxsUmF0aW8gPj0gMC42NSB8fCB2YWwgPj0gMzIwKSByZXR1cm4gJ2hpZ2gnO1xuICAgIGlmIChmaWxsUmF0aW8gPj0gMC4zMiB8fCB2YWwgPj0gMTQwKSByZXR1cm4gJ21lZCc7XG4gICAgcmV0dXJuICdsb3cnO1xuICB9XG5cbiAgcHVibGljIG9wZW5Qb3J0KHBvcnRJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcG9ydCA9IFBPUlRTLmZpbmQoKHApID0+IHAuaWQgPT09IHBvcnRJZCk7XG4gICAgaWYgKCFwb3J0KSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5zY3JlZW4gPSAncG9ydCc7XG4gICAgdGhpcy5hY3RpdmVQb3J0SWQgPSBwb3J0LmlkO1xuICAgIHRoaXMucGxheWVyVnggPSAwO1xuICAgIHRoaXMucGxheWVyVnkgPSAwO1xuICAgIHRoaXMud2F5cG9pbnQgPSBudWxsO1xuICAgIGdhbWVBdWRpby5wbGF5RG9jaygpO1xuICAgIHRoaXMuZW1pdEh1ZFNuYXBzaG90KCk7XG4gICAgZ2FtZUJ1cy5lbWl0KCdwb3J0LW9wZW5lZCcsIHBvcnQuaWQpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRvY2tOZWFyZXN0KCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLm5lYXJieVBvcnRJZCkge1xuICAgICAgcmV0dXJuIHRoaXMub3BlblBvcnQodGhpcy5uZWFyYnlQb3J0SWQpO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVRyYWRlKHBvcnRJZDogc3RyaW5nLCBnb29kSWQ6IEdvb2RJZCwgYWN0aW9uOiAnYnV5JyB8ICdzZWxsJyk6IHZvaWQge1xuICAgIGNvbnN0IHBvcnQgPSBQT1JUUy5maW5kKChwKSA9PiBwLmlkID09PSBwb3J0SWQpO1xuICAgIGlmICghcG9ydCkgcmV0dXJuO1xuICAgIGNvbnN0IGhhc0FscGhhYmV0ID0gdGhpcy5hbHBoYWJldFBvcnRzLmluY2x1ZGVzKHBvcnQuaWQpO1xuICAgIGNvbnN0IGJhc2VQcmljZSA9IGdldFBvcnRQcmljZShwb3J0LCBnb29kSWQpO1xuICAgIGNvbnN0IGdvb2QgPSBHT09EU1tnb29kSWRdO1xuXG4gICAgaWYgKGFjdGlvbiA9PT0gJ2J1eScpIHtcbiAgICAgIGlmICh0aGlzLnNpbHZlciA+PSBiYXNlUHJpY2UgJiYgdGhpcy5nZXRDYXJnb1dlaWdodCgpICsgZ29vZC53ZWlnaHQgPD0gdGhpcy5jYXJnb0NhcGFjaXR5KSB7XG4gICAgICAgIHRoaXMuc2lsdmVyIC09IGJhc2VQcmljZTtcbiAgICAgICAgdGhpcy5jYXJnb1tnb29kSWRdICs9IDE7XG4gICAgICAgIGdhbWVBdWRpby5wbGF5Q29pbigpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodGhpcy5jYXJnb1tnb29kSWRdID4gMCkge1xuICAgICAgICBjb25zdCBzZWxsUHJpY2UgPSBoYXNBbHBoYWJldCA/IE1hdGgucm91bmQoYmFzZVByaWNlICogMS4yNSkgOiBiYXNlUHJpY2U7XG4gICAgICAgIHRoaXMuY2FyZ29bZ29vZElkXSAtPSAxO1xuICAgICAgICB0aGlzLnNpbHZlciArPSBzZWxsUHJpY2U7XG4gICAgICAgIHRoaXMuYmVzdFNpbHZlciA9IE1hdGgubWF4KHRoaXMuYmVzdFNpbHZlciwgdGhpcy5zaWx2ZXIpO1xuICAgICAgICBnYW1lQXVkaW8ucGxheUNvaW4oKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlRGVsaXZlckNvbnRyYWN0KCk6IHZvaWQge1xuICAgIGNvbnN0IGMgPSB0aGlzLmFjdGl2ZUNvbnRyYWN0O1xuICAgIGlmICghYyB8fCB0aGlzLmFjdGl2ZVBvcnRJZCAhPT0gYy5kZXN0aW5hdGlvblBvcnRJZCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmNhcmdvW2MuZ29vZElkXSA8IGMucXVhbnRpdHkpIHJldHVybjtcblxuICAgIGNvbnN0IGhhc0FscGhhYmV0ID0gdGhpcy5hbHBoYWJldFBvcnRzLmluY2x1ZGVzKGMuZGVzdGluYXRpb25Qb3J0SWQpO1xuICAgIGNvbnN0IHBheW91dCA9IGhhc0FscGhhYmV0ID8gTWF0aC5yb3VuZChjLnJld2FyZFNpbHZlciAqIDEuMjUpIDogYy5yZXdhcmRTaWx2ZXI7XG4gICAgdGhpcy5jYXJnb1tjLmdvb2RJZF0gLT0gYy5xdWFudGl0eTtcbiAgICB0aGlzLnNpbHZlciArPSBwYXlvdXQ7XG4gICAgdGhpcy5iZXN0U2lsdmVyID0gTWF0aC5tYXgodGhpcy5iZXN0U2lsdmVyLCB0aGlzLnNpbHZlcik7XG4gICAgdGhpcy5jb250cmFjdHNXb24gKz0gMTtcbiAgICB0aGlzLmNvbnRyYWN0Q291bnRlciArPSAxO1xuICAgIHRoaXMuYWN0aXZlQ29udHJhY3QgPSBjcmVhdGVDb250cmFjdCh0aGlzLmNvbnRyYWN0Q291bnRlcik7XG5cbiAgICBnYW1lQXVkaW8ucGxheUppbmdsZSgpO1xuICAgIGdhbWVCdXMuZW1pdCgncm91dGUtYmFubmVyJywge1xuICAgICAgdGl0bGU6ICdDb2xvbnkgQ29udHJhY3QgQ29tcGxldGVkIScsXG4gICAgICBzdWJ0aXRsZTogYE91dC1zYWlsZWQgJHtjLnJpdmFsTmFtZX0gZm9yICske3BheW91dH0gU2lsdmVyIWAsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlVXBncmFkZUNhcnRoYWdlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmFjdGl2ZVBvcnRJZCAhPT0gJ2NhcnRoYWdlJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLmNhcnRoYWdlVGllciA+PSBDQVJUSEFHRV9USUVSUy5sZW5ndGgpIHJldHVybjtcbiAgICBjb25zdCB0aWVyQ2ZnID0gQ0FSVEhBR0VfVElFUlNbdGhpcy5jYXJ0aGFnZVRpZXJdO1xuICAgIGlmICh0aGlzLnNpbHZlciA8IHRpZXJDZmcuc2lsdmVyQ29zdCkgcmV0dXJuO1xuICAgIGZvciAoY29uc3QgW2dpZCwgcXR5XSBvZiBPYmplY3QuZW50cmllcyh0aWVyQ2ZnLmNhcmdvUmVxKSkge1xuICAgICAgaWYgKHRoaXMuY2FyZ29bZ2lkIGFzIEdvb2RJZF0gPCAocXR5ID8/IDApKSByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5zaWx2ZXIgLT0gdGllckNmZy5zaWx2ZXJDb3N0O1xuICAgIGZvciAoY29uc3QgW2dpZCwgcXR5XSBvZiBPYmplY3QuZW50cmllcyh0aWVyQ2ZnLmNhcmdvUmVxKSkge1xuICAgICAgdGhpcy5jYXJnb1tnaWQgYXMgR29vZElkXSAtPSBxdHkgPz8gMDtcbiAgICB9XG4gICAgdGhpcy5jYXJ0aGFnZVRpZXIgKz0gMTtcbiAgICB0aGlzLmNhcmdvQ2FwYWNpdHkgKz0gdGllckNmZy5ib251c0hvbGRDYXBhY2l0eTtcbiAgICB0aGlzLmh1bGwgPSB0aGlzLm1heEh1bGw7XG5cbiAgICBnYW1lQXVkaW8ucGxheUppbmdsZSgpO1xuICAgIGdhbWVCdXMuZW1pdCgncm91dGUtYmFubmVyJywge1xuICAgICAgdGl0bGU6ICdOZXcgVHJhZGUgUm91dGUgT3BlbmVkIScsXG4gICAgICBzdWJ0aXRsZTogdGllckNmZy5yb3V0ZUJhbm5lcixcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLmNhcnRoYWdlVGllciA+PSBDQVJUSEFHRV9USUVSUy5sZW5ndGggJiYgIXRoaXMudmljdG9yeUFja25vd2xlZGdlZCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICB0aGlzLmFjdGl2ZVBvcnRJZCA9IG51bGw7XG4gICAgICBnYW1lQnVzLmVtaXQoJ3BvcnQtY2xvc2VkJyk7XG4gICAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICAgICAgZ2FtZUJ1cy5lbWl0KCdnYW1lLWVuZGVkJywgeyB2aWN0b3J5OiB0cnVlLCBzbmFwc2hvdDogdGhpcy5idWlsZFNuYXBzaG90KCkgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhTXMgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gQWx3YXlzIGFuaW1hdGUgc2VhIHJpcHBsZSBkcmlmdCAmIGNvYXN0YWwgbGlnaHRob3VzZSBiZWFjb25zXG4gICAgdGhpcy5zZWFUaWxlLnRpbGVQb3NpdGlvblggKz0gZHQgKiA3O1xuICAgIHRoaXMuc2VhVGlsZS50aWxlUG9zaXRpb25ZICs9IGR0ICogMztcbiAgICB0aGlzLnVwZGF0ZUxpZ2h0aG91c2VzKGR0KTtcblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgLy8gR2VudGxlIGxpdmluZyB3b3JsZCBwcmV2aWV3IG9uIHRpdGxlIHNjcmVlblxuICAgICAgdGhpcy51cGRhdGVSaXZhbHMoZHQpO1xuICAgICAgdGhpcy51cGRhdGVQaXJhdGVzKGR0LCBmYWxzZSk7XG4gICAgICB0aGlzLmRyYXdXb3JsZE92ZXJsYXlzKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuZHJhd1dvcmxkT3ZlcmxheXMoKTtcbiAgICAgIHRoaXMuZHJhd01pbmltYXAoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmRhbWFnZUludnVsblRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5kYW1hZ2VJbnZ1bG5UaW1lciAtIGR0KTtcblxuICAgIHRoaXMudXBkYXRlV2VhdGhlcihkdCk7XG4gICAgdGhpcy51cGRhdGVQbGF5ZXJNb3ZlbWVudChkdCk7XG4gICAgdGhpcy5jaGVja1BvcnRBbmRDb3ZlUHJveGltaXR5KGR0KTtcbiAgICB0aGlzLmNoZWNrUmVlZkNvbGxpc2lvbnMoKTtcbiAgICB0aGlzLnVwZGF0ZVBpcmF0ZXMoZHQsIHRydWUpO1xuICAgIHRoaXMudXBkYXRlUml2YWxzKGR0KTtcbiAgICB0aGlzLnVwZGF0ZUNvbnRyYWN0UmFjZShkdCk7XG5cbiAgICB0aGlzLmRyYXdXb3JsZE92ZXJsYXlzKCk7XG4gICAgdGhpcy5kcmF3Rm9nQW5kTm9ydGhTdGFyKGR0KTtcbiAgICB0aGlzLmRyYXdNaW5pbWFwKCk7XG5cbiAgICB0aGlzLmh1ZEVtaXRUaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy5odWRFbWl0VGltZXIgPj0gMC4xNCkge1xuICAgICAgdGhpcy5odWRFbWl0VGltZXIgPSAwO1xuICAgICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUxpZ2h0aG91c2VzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGxoIG9mIHRoaXMubGlnaHRob3VzZXMpIHtcbiAgICAgIGxoLnBoYXNlICs9IGR0ICogMS40NTtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC44NSArIE1hdGguc2luKGxoLnBoYXNlICogMi4xKSAqIDAuMTg7XG4gICAgICBsaC5nbG93LnNldFNjYWxlKHB1bHNlKTtcblxuICAgICAgLy8gU3dlZXBpbmcgZ29sZGVuIGNvYXN0YWwgbGlnaHRob3VzZSBiZWFtXG4gICAgICBsaC5iZWFtLmNsZWFyKCk7XG4gICAgICBjb25zdCBiZWFtTGVuID0gdGhpcy53ZWF0aGVyID09PSAnZm9nJyA/IDE0MCA6IDk1O1xuICAgICAgY29uc3Qgc3ByZWFkID0gMC4yNDtcbiAgICAgIGNvbnN0IGExID0gbGgucGhhc2U7XG4gICAgICBjb25zdCBhMiA9IGxoLnBoYXNlICsgc3ByZWFkO1xuICAgICAgbGguYmVhbS5maWxsU3R5bGUoMHhmZmU2OTksIHRoaXMud2VhdGhlciA9PT0gJ2ZvZycgPyAwLjI4IDogMC4xNik7XG4gICAgICBsaC5iZWFtLmJlZ2luUGF0aCgpO1xuICAgICAgbGguYmVhbS5tb3ZlVG8obGgueCwgbGgueSk7XG4gICAgICBsaC5iZWFtLmxpbmVUbyhsaC54ICsgTWF0aC5jb3MoYTEpICogYmVhbUxlbiwgbGgueSArIE1hdGguc2luKGExKSAqIGJlYW1MZW4pO1xuICAgICAgbGguYmVhbS5saW5lVG8obGgueCArIE1hdGguY29zKGEyKSAqIGJlYW1MZW4sIGxoLnkgKyBNYXRoLnNpbihhMikgKiBiZWFtTGVuKTtcbiAgICAgIGxoLmJlYW0uY2xvc2VQYXRoKCk7XG4gICAgICBsaC5iZWFtLmZpbGxQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXZWF0aGVyKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLndlYXRoZXJUaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy53ZWF0aGVyVGltZXIgPD0gMCkge1xuICAgICAgaWYgKHRoaXMud2VhdGhlciA9PT0gJ2NsZWFyJykge1xuICAgICAgICAvLyBBbHRlcm5hdGUgYmV0d2VlbiBIZWF2eSBGb2cgKE5vcnRoIFN0YXIpIGFuZCBHYWxlIFdhcm5pbmdcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjUpIHtcbiAgICAgICAgICB0aGlzLndlYXRoZXIgPSAnZm9nJztcbiAgICAgICAgICB0aGlzLndlYXRoZXJUaW1lciA9IDE4O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMud2VhdGhlciA9ICdnYWxlX3dhcm5pbmcnO1xuICAgICAgICAgIHRoaXMud2VhdGhlclRpbWVyID0gOC41O1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5U3Rvcm1XYXJuKCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAodGhpcy53ZWF0aGVyID09PSAnZm9nJykge1xuICAgICAgICB0aGlzLndlYXRoZXIgPSAnY2xlYXInO1xuICAgICAgICB0aGlzLndlYXRoZXJUaW1lciA9IDI4O1xuICAgICAgfSBlbHNlIGlmICh0aGlzLndlYXRoZXIgPT09ICdnYWxlX3dhcm5pbmcnKSB7XG4gICAgICAgIHRoaXMud2VhdGhlciA9ICdnYWxlJztcbiAgICAgICAgdGhpcy53ZWF0aGVyVGltZXIgPSAxMztcbiAgICAgICAgZ2FtZUF1ZGlvLnBsYXlTdG9ybVdhcm4oKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMud2VhdGhlciA9ICdjbGVhcic7XG4gICAgICAgIHRoaXMud2VhdGhlclRpbWVyID0gMzA7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICAgIH1cblxuICAgIC8vIEFwcGx5IGdhbGUgaHVsbCBkYW1hZ2UgaWYgdW5zaGVsdGVyZWRcbiAgICBpZiAodGhpcy53ZWF0aGVyID09PSAnZ2FsZScgJiYgIXRoaXMuc2hlbHRlcmVkQXQpIHtcbiAgICAgIHRoaXMuZ2FsZURhbWFnZUFjY3VtICs9IGR0ICogMy40O1xuICAgICAgaWYgKHRoaXMuZ2FsZURhbWFnZUFjY3VtID49IDIpIHtcbiAgICAgICAgY29uc3QgZG1nID0gTWF0aC5mbG9vcih0aGlzLmdhbGVEYW1hZ2VBY2N1bSk7XG4gICAgICAgIHRoaXMuZ2FsZURhbWFnZUFjY3VtIC09IGRtZztcbiAgICAgICAgdGhpcy5kYW1hZ2VIdWxsKGRtZywgZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGxheWVyTW92ZW1lbnQoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGxldCBpeCA9IDA7XG4gICAgbGV0IGl5ID0gMDtcblxuICAgIGlmICh0aGlzLmN1cnNvcnMgJiYgdGhpcy5rZXlzKSB7XG4gICAgICBpZiAodGhpcy5jdXJzb3JzLmxlZnQuaXNEb3duIHx8IHRoaXMua2V5cy5BLmlzRG93bikgaXggLT0gMTtcbiAgICAgIGlmICh0aGlzLmN1cnNvcnMucmlnaHQuaXNEb3duIHx8IHRoaXMua2V5cy5ELmlzRG93bikgaXggKz0gMTtcbiAgICAgIGlmICh0aGlzLmN1cnNvcnMudXAuaXNEb3duIHx8IHRoaXMua2V5cy5XLmlzRG93bikgaXkgLT0gMTtcbiAgICAgIGlmICh0aGlzLmN1cnNvcnMuZG93bi5pc0Rvd24gfHwgdGhpcy5rZXlzLlMuaXNEb3duKSBpeSArPSAxO1xuICAgIH1cblxuICAgIC8vIEhhcmR3YXJlIGdhbWVwYWQgc3VwcG9ydFxuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHM/LigpO1xuICAgIGlmIChwYWRzICYmIHBhZHNbMF0pIHtcbiAgICAgIGNvbnN0IHBhZCA9IHBhZHNbMF07XG4gICAgICBjb25zdCBheCA9IHBhZC5heGVzWzBdID8/IDA7XG4gICAgICBjb25zdCBheSA9IHBhZC5heGVzWzFdID8/IDA7XG4gICAgICBpZiAoTWF0aC5oeXBvdChheCwgYXkpID4gMC4yMikge1xuICAgICAgICBpeCA9IGF4O1xuICAgICAgICBpeSA9IGF5O1xuICAgICAgfVxuICAgICAgaWYgKHBhZC5idXR0b25zWzBdPy5wcmVzc2VkICYmIHRoaXMubmVhcmJ5UG9ydElkKSB7XG4gICAgICAgIHRoaXMub3BlblBvcnQodGhpcy5uZWFyYnlQb3J0SWQpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTWFudWFsIGlucHV0IGNsZWFycyB3YXlwb2ludFxuICAgIGlmIChNYXRoLmh5cG90KGl4LCBpeSkgPiAwLjEpIHtcbiAgICAgIHRoaXMud2F5cG9pbnQgPSBudWxsO1xuICAgIH0gZWxzZSBpZiAodGhpcy53YXlwb2ludCkge1xuICAgICAgY29uc3QgZHggPSB0aGlzLndheXBvaW50LnggLSB0aGlzLnBsYXllclNwcml0ZS54O1xuICAgICAgY29uc3QgZHkgPSB0aGlzLndheXBvaW50LnkgLSB0aGlzLnBsYXllclNwcml0ZS55O1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgIGlmIChkaXN0IDwgMjQpIHtcbiAgICAgICAgdGhpcy53YXlwb2ludCA9IG51bGw7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpeCA9IGR4IC8gZGlzdDtcbiAgICAgICAgaXkgPSBkeSAvIGRpc3Q7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gV2VpZ2h0IHNsb3dzIHRoZSBnYWxsZXkgc2xpZ2h0bHkgKGhlYXZpZXIgY2FyZ28gPSBzbG93ZXIgdG9wIHNwZWVkKVxuICAgIGNvbnN0IHdlaWdodFJhdGlvID0gdGhpcy5nZXRDYXJnb1dlaWdodCgpIC8gTWF0aC5tYXgoMSwgdGhpcy5jYXJnb0NhcGFjaXR5KTtcbiAgICBjb25zdCBtYXhTcGVlZCA9IDIzNSAqICgxIC0gd2VpZ2h0UmF0aW8gKiAwLjI0KTtcbiAgICBjb25zdCBhY2NlbCA9IDQ0MDtcblxuICAgIGlmIChNYXRoLmh5cG90KGl4LCBpeSkgPiAwLjA4KSB7XG4gICAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGl4LCBpeSk7XG4gICAgICBjb25zdCBueCA9IGl4IC8gbGVuO1xuICAgICAgY29uc3QgbnkgPSBpeSAvIGxlbjtcbiAgICAgIHRoaXMucGxheWVyVnggKz0gbnggKiBhY2NlbCAqIGR0O1xuICAgICAgdGhpcy5wbGF5ZXJWeSArPSBueSAqIGFjY2VsICogZHQ7XG5cbiAgICAgIGNvbnN0IHRhcmdldEFuZ2xlID0gTWF0aC5hdGFuMihueSwgbngpO1xuICAgICAgdGhpcy5wbGF5ZXJBbmdsZSA9IFBoYXNlci5NYXRoLkFuZ2xlLlJvdGF0ZVRvKHRoaXMucGxheWVyQW5nbGUsIHRhcmdldEFuZ2xlLCBkdCAqIDQuOCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFdhdGVyIGRyYWdcbiAgICAgIGNvbnN0IGRyYWcgPSBNYXRoLnBvdygwLjE4LCBkdCk7XG4gICAgICB0aGlzLnBsYXllclZ4ICo9IGRyYWc7XG4gICAgICB0aGlzLnBsYXllclZ5ICo9IGRyYWc7XG4gICAgfVxuXG4gICAgLy8gR2FsZSB3aW5kIHB1c2ggd2hlbiBpbiBvcGVuIHNlYVxuICAgIGlmICh0aGlzLndlYXRoZXIgPT09ICdnYWxlJyAmJiAhdGhpcy5zaGVsdGVyZWRBdCkge1xuICAgICAgdGhpcy5wbGF5ZXJWeCArPSAtMjYgKiBkdDtcbiAgICAgIHRoaXMucGxheWVyVnkgKz0gMTggKiBkdDtcbiAgICB9XG5cbiAgICBjb25zdCBzcGQgPSBNYXRoLmh5cG90KHRoaXMucGxheWVyVngsIHRoaXMucGxheWVyVnkpO1xuICAgIGlmIChzcGQgPiBtYXhTcGVlZCkge1xuICAgICAgdGhpcy5wbGF5ZXJWeCA9ICh0aGlzLnBsYXllclZ4IC8gc3BkKSAqIG1heFNwZWVkO1xuICAgICAgdGhpcy5wbGF5ZXJWeSA9ICh0aGlzLnBsYXllclZ5IC8gc3BkKSAqIG1heFNwZWVkO1xuICAgIH1cblxuICAgIHRoaXMucGxheWVyU3ByaXRlLnggPSBQaGFzZXIuTWF0aC5DbGFtcChcbiAgICAgIHRoaXMucGxheWVyU3ByaXRlLnggKyB0aGlzLnBsYXllclZ4ICogZHQsXG4gICAgICA1NixcbiAgICAgIFdPUkxEX1dJRFRIIC0gNTZcbiAgICApO1xuICAgIHRoaXMucGxheWVyU3ByaXRlLnkgPSBQaGFzZXIuTWF0aC5DbGFtcChcbiAgICAgIHRoaXMucGxheWVyU3ByaXRlLnkgKyB0aGlzLnBsYXllclZ5ICogZHQsXG4gICAgICA1NixcbiAgICAgIFdPUkxEX0hFSUdIVCAtIDU2XG4gICAgKTtcbiAgICAvLyBTcHJpdGUgZmFjZXMgdXB3YXJkICgtUEkvMiksIHNvIGFkZCBQSS8yIHRvIG1hdGggaGVhZGluZ1xuICAgIHRoaXMucGxheWVyU3ByaXRlLnNldFJvdGF0aW9uKHRoaXMucGxheWVyQW5nbGUgKyBNYXRoLlBJIC8gMik7XG5cbiAgICAvLyBHZW50bGUgZm9hbSB3YWtlIHRyYWlsIGJlaGluZCBtb3ZpbmcgZ2FsbGV5XG4gICAgdGhpcy53YWtlVGltZXIgKz0gZHQ7XG4gICAgaWYgKHNwZCA+IDM4ICYmIHRoaXMud2FrZVRpbWVyID49IDAuMDg1KSB7XG4gICAgICB0aGlzLndha2VUaW1lciA9IDA7XG4gICAgICBjb25zdCBzdGVyblggPSB0aGlzLnBsYXllclNwcml0ZS54IC0gTWF0aC5jb3ModGhpcy5wbGF5ZXJBbmdsZSkgKiAzMjtcbiAgICAgIGNvbnN0IHN0ZXJuWSA9IHRoaXMucGxheWVyU3ByaXRlLnkgLSBNYXRoLnNpbih0aGlzLnBsYXllckFuZ2xlKSAqIDMyO1xuICAgICAgY29uc3QgZG90ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHN0ZXJuWCwgc3Rlcm5ZLCAnd2FrZV9kb3QnKVxuICAgICAgICAuc2V0U2NhbGUoMC40NSlcbiAgICAgICAgLnNldEFscGhhKDAuNjUpXG4gICAgICAgIC5zZXREZXB0aCg5KTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGRvdCxcbiAgICAgICAgc2NhbGU6IDEuMzUsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBkdXJhdGlvbjogNzIwLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBkb3QuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja1BvcnRBbmRDb3ZlUHJveGltaXR5KGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBsZXQgZm91bmRTaGVsdGVyOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgZm91bmRQb3J0OiBQb3J0Q29uZmlnIHwgbnVsbCA9IG51bGw7XG5cbiAgICBmb3IgKGNvbnN0IHAgb2YgUE9SVFMpIHtcbiAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucGxheWVyU3ByaXRlLngsIHRoaXMucGxheWVyU3ByaXRlLnksIHAueCwgcC55KTtcbiAgICAgIGlmIChkIDw9IHAuc2hlbHRlclJhZGl1cykge1xuICAgICAgICBmb3VuZFNoZWx0ZXIgPSBwLm5hbWU7XG4gICAgICB9XG4gICAgICBpZiAoZCA8PSBwLmRvY2tSYWRpdXMpIHtcbiAgICAgICAgZm91bmRQb3J0ID0gcDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoIWZvdW5kU2hlbHRlcikge1xuICAgICAgZm9yIChjb25zdCBjIG9mIENPVkVTKSB7XG4gICAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucGxheWVyU3ByaXRlLngsIHRoaXMucGxheWVyU3ByaXRlLnksIGMueCwgYy55KTtcbiAgICAgICAgaWYgKGQgPD0gYy5zaGVsdGVyUmFkaXVzKSB7XG4gICAgICAgICAgZm91bmRTaGVsdGVyID0gYy5uYW1lO1xuICAgICAgICAgIC8vIEhpZGRlbiBjb3ZlcyBnZW50bHkgcGF0Y2ggdXAgY2VkYXIgaHVsbCB3aGlsZSBzaGVsdGVyaW5nXG4gICAgICAgICAgaWYgKHRoaXMuaHVsbCA8IHRoaXMubWF4SHVsbCkge1xuICAgICAgICAgICAgdGhpcy5odWxsID0gTWF0aC5taW4odGhpcy5tYXhIdWxsLCB0aGlzLmh1bGwgKyBkdCAqIDQuNSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zaGVsdGVyZWRBdCA9IGZvdW5kU2hlbHRlcjtcbiAgICB0aGlzLm5lYXJieVBvcnRJZCA9IGZvdW5kUG9ydCA/IGZvdW5kUG9ydC5pZCA6IG51bGw7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrUmVlZkNvbGxpc2lvbnMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCByIG9mIFJFRUZTKSB7XG4gICAgICBjb25zdCBkeCA9IHRoaXMucGxheWVyU3ByaXRlLnggLSByLng7XG4gICAgICBjb25zdCBkeSA9IHRoaXMucGxheWVyU3ByaXRlLnkgLSByLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgY29uc3QgbWluRGlzdCA9IHIucmFkaXVzICsgMjI7XG4gICAgICBpZiAoZGlzdCA8IG1pbkRpc3QgJiYgZGlzdCA+IDAuMDAxKSB7XG4gICAgICAgIGNvbnN0IG54ID0gZHggLyBkaXN0O1xuICAgICAgICBjb25zdCBueSA9IGR5IC8gZGlzdDtcbiAgICAgICAgdGhpcy5wbGF5ZXJTcHJpdGUueCA9IHIueCArIG54ICogKG1pbkRpc3QgKyAyKTtcbiAgICAgICAgdGhpcy5wbGF5ZXJTcHJpdGUueSA9IHIueSArIG55ICogKG1pbkRpc3QgKyAyKTtcbiAgICAgICAgdGhpcy5wbGF5ZXJWeCA9IG54ICogMTIwO1xuICAgICAgICB0aGlzLnBsYXllclZ5ID0gbnkgKiAxMjA7XG4gICAgICAgIHRoaXMud2F5cG9pbnQgPSBudWxsO1xuXG4gICAgICAgIGlmICh0aGlzLmRhbWFnZUludnVsblRpbWVyIDw9IDApIHtcbiAgICAgICAgICB0aGlzLmRhbWFnZUludnVsblRpbWVyID0gMS4xO1xuICAgICAgICAgIHRoaXMuZGFtYWdlSHVsbCgxMiwgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBpcmF0ZXMoZHQ6IG51bWJlciwgYWxsb3dDaGFzZTogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHJpc2sgPSB0aGlzLmdldFBpcmFjeVJpc2soKTtcbiAgICBjb25zdCBhZ2dyb1JhZGl1cyA9IHJpc2sgPT09ICdoaWdoJyA/IDQyMCA6IHJpc2sgPT09ICdtZWQnID8gMzAwIDogMTg1O1xuICAgIGNvbnN0IGNoYXNlU3BlZWQgPSByaXNrID09PSAnaGlnaCcgPyAxNjggOiAxNDg7XG5cbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5waXJhdGVzKSB7XG4gICAgICBwLnJhaWRDb29sZG93biA9IE1hdGgubWF4KDAsIHAucmFpZENvb2xkb3duIC0gZHQpO1xuXG4gICAgICBjb25zdCBkaXN0VG9QbGF5ZXIgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKFxuICAgICAgICBwLnNwcml0ZS54LFxuICAgICAgICBwLnNwcml0ZS55LFxuICAgICAgICB0aGlzLnBsYXllclNwcml0ZS54LFxuICAgICAgICB0aGlzLnBsYXllclNwcml0ZS55XG4gICAgICApO1xuICAgICAgY29uc3QgZGlzdFRvSG9tZSA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4ocC5zcHJpdGUueCwgcC5zcHJpdGUueSwgcC5ob21lWCwgcC5ob21lWSk7XG5cbiAgICAgIGlmIChcbiAgICAgICAgYWxsb3dDaGFzZSAmJlxuICAgICAgICAhdGhpcy5zaGVsdGVyZWRBdCAmJlxuICAgICAgICBwLnJhaWRDb29sZG93biA8PSAwICYmXG4gICAgICAgIGRpc3RUb1BsYXllciA8IGFnZ3JvUmFkaXVzICYmXG4gICAgICAgIGRpc3RUb0hvbWUgPCA2MjBcbiAgICAgICkge1xuICAgICAgICBwLmNoYXNpbmcgPSB0cnVlO1xuICAgICAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIoXG4gICAgICAgICAgdGhpcy5wbGF5ZXJTcHJpdGUueSAtIHAuc3ByaXRlLnksXG4gICAgICAgICAgdGhpcy5wbGF5ZXJTcHJpdGUueCAtIHAuc3ByaXRlLnhcbiAgICAgICAgKTtcbiAgICAgICAgcC52eCA9IE1hdGguY29zKGFuZ2xlKSAqIGNoYXNlU3BlZWQ7XG4gICAgICAgIHAudnkgPSBNYXRoLnNpbihhbmdsZSkgKiBjaGFzZVNwZWVkO1xuICAgICAgICBwLnNwcml0ZS5zZXRSb3RhdGlvbihhbmdsZSArIE1hdGguUEkgLyAyKTtcblxuICAgICAgICBpZiAoZGlzdFRvUGxheWVyIDwgNDIpIHtcbiAgICAgICAgICBwLnJhaWRDb29sZG93biA9IDUuMDtcbiAgICAgICAgICBwLmNoYXNpbmcgPSBmYWxzZTtcbiAgICAgICAgICBjb25zdCBzdG9sZW4gPSBNYXRoLm1pbih0aGlzLnNpbHZlciwgMjgpO1xuICAgICAgICAgIHRoaXMuc2lsdmVyIC09IHN0b2xlbjtcbiAgICAgICAgICB0aGlzLmRhbWFnZUh1bGwoMTQsIHRydWUpO1xuICAgICAgICAgIGdhbWVCdXMuZW1pdCgncm91dGUtYmFubmVyJywge1xuICAgICAgICAgICAgdGl0bGU6ICdQaXJhdGUgUmFpZCEnLFxuICAgICAgICAgICAgc3VidGl0bGU6IGBSYWlkZXJzIHN0cnVjayB5b3VyIGh1bGwgJiBzZWl6ZWQgJHtzdG9sZW59IFNpbHZlciEgU2FpbCB0byBhIGhhcmJvciBmb3Igc2FmZXR5LmAsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHAuY2hhc2luZyA9IGZhbHNlO1xuICAgICAgICBwLnBhdHJvbEFuZ2xlICs9IGR0ICogMC41NTtcbiAgICAgICAgY29uc3QgdHggPSBwLmhvbWVYICsgTWF0aC5jb3MocC5wYXRyb2xBbmdsZSkgKiAxMjU7XG4gICAgICAgIGNvbnN0IHR5ID0gcC5ob21lWSArIE1hdGguc2luKHAucGF0cm9sQW5nbGUpICogOTU7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5hdGFuMih0eSAtIHAuc3ByaXRlLnksIHR4IC0gcC5zcHJpdGUueCk7XG4gICAgICAgIHAudnggPSBNYXRoLmNvcyhhbmdsZSkgKiA3ODtcbiAgICAgICAgcC52eSA9IE1hdGguc2luKGFuZ2xlKSAqIDc4O1xuICAgICAgICBwLnNwcml0ZS5zZXRSb3RhdGlvbihhbmdsZSArIE1hdGguUEkgLyAyKTtcbiAgICAgIH1cblxuICAgICAgcC5zcHJpdGUueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnNwcml0ZS55ICs9IHAudnkgKiBkdDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVJpdmFscyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMucml2YWxzKSB7XG4gICAgICBjb25zdCB0YXJnZXRQb3J0ID0gUE9SVFMuZmluZCgocCkgPT4gcC5pZCA9PT0gci5yb3V0ZVtyLnJvdXRlSWR4XSk7XG4gICAgICBpZiAoIXRhcmdldFBvcnQpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBkeCA9IHRhcmdldFBvcnQueCAtIHIuc3ByaXRlLng7XG4gICAgICBjb25zdCBkeSA9IHRhcmdldFBvcnQueSAtIHIuc3ByaXRlLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgaWYgKGRpc3QgPCAxMTApIHtcbiAgICAgICAgci5yb3V0ZUlkeCA9IChyLnJvdXRlSWR4ICsgMSkgJSByLnJvdXRlLmxlbmd0aDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5hdGFuMihkeSwgZHgpO1xuICAgICAgICByLnNwcml0ZS54ICs9IE1hdGguY29zKGFuZ2xlKSAqIHIuc3BlZWQgKiBkdDtcbiAgICAgICAgci5zcHJpdGUueSArPSBNYXRoLnNpbihhbmdsZSkgKiByLnNwZWVkICogZHQ7XG4gICAgICAgIHIuc3ByaXRlLnNldFJvdGF0aW9uKGFuZ2xlICsgTWF0aC5QSSAvIDIpO1xuICAgICAgfVxuICAgICAgci5sYWJlbC5zZXRQb3NpdGlvbihyLnNwcml0ZS54LCByLnNwcml0ZS55IC0gNDIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ29udHJhY3RSYWNlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjID0gdGhpcy5hY3RpdmVDb250cmFjdDtcbiAgICBpZiAoIWMpIHJldHVybjtcbiAgICBjLnJpdmFsUHJvZ3Jlc3MgKz0gYy5yaXZhbFJhdGVQZXJTZWMgKiBkdDtcbiAgICBpZiAoYy5yaXZhbFByb2dyZXNzID49IDEwMCkge1xuICAgICAgY29uc3Qgd2lubmVyID0gYy5yaXZhbE5hbWU7XG4gICAgICB0aGlzLmNvbnRyYWN0Q291bnRlciArPSAxO1xuICAgICAgdGhpcy5hY3RpdmVDb250cmFjdCA9IGNyZWF0ZUNvbnRyYWN0KHRoaXMuY29udHJhY3RDb3VudGVyKTtcbiAgICAgIGdhbWVCdXMuZW1pdCgncm91dGUtYmFubmVyJywge1xuICAgICAgICB0aXRsZTogYCR7d2lubmVyfSBDbGFpbWVkIENvbnRyYWN0IWAsXG4gICAgICAgIHN1YnRpdGxlOiBgQSBuZXcgQ29sb255IENvbnRyYWN0IHRvICR7dGhpcy5hY3RpdmVDb250cmFjdC5kZXN0aW5hdGlvbk5hbWV9IGhhcyBiZWVuIHBvc3RlZC5gLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmVtaXRIdWRTbmFwc2hvdCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZGFtYWdlSHVsbChhbW91bnQ6IG51bWJlciwgZmxhc2hTaGlwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5odWxsID0gTWF0aC5tYXgoMCwgdGhpcy5odWxsIC0gYW1vdW50KTtcbiAgICBnYW1lQXVkaW8ucGxheURhbWFnZSgpO1xuICAgIG5hdmlnYXRvci52aWJyYXRlPy4oMjApO1xuXG4gICAgaWYgKGZsYXNoU2hpcCkge1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTYwLCAwLjAwNik7XG4gICAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRUaW50KDB4ZmY0NDQ0KS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLkZJTEwpO1xuICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDE1MCwgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5wbGF5ZXJTcHJpdGUgJiYgdGhpcy5wbGF5ZXJTcHJpdGUuYWN0aXZlKSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXJTcHJpdGUuY2xlYXJUaW50KCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmh1bGwgPD0gMCAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnBsYXllclZ4ID0gMDtcbiAgICAgIHRoaXMucGxheWVyVnkgPSAwO1xuICAgICAgdGhpcy5lbWl0SHVkU25hcHNob3QoKTtcbiAgICAgIGdhbWVCdXMuZW1pdCgnZ2FtZS1lbmRlZCcsIHsgdmljdG9yeTogZmFsc2UsIHNuYXBzaG90OiB0aGlzLmJ1aWxkU25hcHNob3QoKSB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdXb3JsZE92ZXJsYXlzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLndvcmxkT3ZlcmxheUdmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICAvLyBGYWludCBnb2xkZW4gTWVkaXRlcnJhbmVhbiBzZWEgdHJhZGUgbGFuZXMgKHN0cm9uZ2VyIHdoZW4gQ2FydGhhZ2Ugcm91dGVzIG9wZW4pXG4gICAgY29uc3Qgcm91dGVBbHBoYSA9IHRoaXMuY2FydGhhZ2VUaWVyID4gMCA/IDAuNDIgOiAwLjE4O1xuICAgIGcubGluZVN0eWxlKHRoaXMuY2FydGhhZ2VUaWVyID4gMCA/IDQgOiAyLCAweGY3ZDM3Miwgcm91dGVBbHBoYSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBQT1JUUy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGcubGluZUJldHdlZW4oUE9SVFNbaV0ueCwgUE9SVFNbaV0ueSwgUE9SVFNbaSArIDFdLngsIFBPUlRTW2kgKyAxXS55KTtcbiAgICB9XG5cbiAgICAvLyBIYXJib3IgZG9jayByaW5ncyAmIHNoZWx0ZXIgcmluZ3NcbiAgICBmb3IgKGNvbnN0IHAgb2YgUE9SVFMpIHtcbiAgICAgIGNvbnN0IGlzQ29udHJhY3REZXN0ID0gdGhpcy5hY3RpdmVDb250cmFjdD8uZGVzdGluYXRpb25Qb3J0SWQgPT09IHAuaWQ7XG4gICAgICBjb25zdCByaW5nQ29sb3IgPSBpc0NvbnRyYWN0RGVzdCA/IDB4ZjdkMzcyIDogMHhmZmZmZmY7XG4gICAgICBnLmxpbmVTdHlsZShpc0NvbnRyYWN0RGVzdCA/IDMuNSA6IDIsIHJpbmdDb2xvciwgaXNDb250cmFjdERlc3QgPyAwLjY1IDogMC4yNSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZShwLngsIHAueSwgcC5kb2NrUmFkaXVzKTtcblxuICAgICAgaWYgKHRoaXMud2VhdGhlciA9PT0gJ2dhbGVfd2FybmluZycgfHwgdGhpcy53ZWF0aGVyID09PSAnZ2FsZScpIHtcbiAgICAgICAgZy5saW5lU3R5bGUoMi41LCAweDZlZjBhMCwgMC40Mik7XG4gICAgICAgIGcuc3Ryb2tlQ2lyY2xlKHAueCwgcC55LCBwLnNoZWx0ZXJSYWRpdXMpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENvdmUgc2hlbHRlciByaW5nc1xuICAgIGZvciAoY29uc3QgYyBvZiBDT1ZFUykge1xuICAgICAgY29uc3QgYWN0aXZlU3Rvcm0gPSB0aGlzLndlYXRoZXIgPT09ICdnYWxlX3dhcm5pbmcnIHx8IHRoaXMud2VhdGhlciA9PT0gJ2dhbGUnO1xuICAgICAgZy5saW5lU3R5bGUoYWN0aXZlU3Rvcm0gPyAzIDogMS41LCAweDZlZjBhMCwgYWN0aXZlU3Rvcm0gPyAwLjY4IDogMC4yNSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZShjLngsIGMueSwgYy5zaGVsdGVyUmFkaXVzKTtcbiAgICB9XG5cbiAgICAvLyBQaXJhdGUgY2hhc2UgYWxlcnQgbGluZXNcbiAgICBmb3IgKGNvbnN0IHBpciBvZiB0aGlzLnBpcmF0ZXMpIHtcbiAgICAgIGlmIChwaXIuY2hhc2luZykge1xuICAgICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4ZmY0ZDRkLCAwLjYpO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKHBpci5zcHJpdGUueCwgcGlyLnNwcml0ZS55LCB0aGlzLnBsYXllclNwcml0ZS54LCB0aGlzLnBsYXllclNwcml0ZS55KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgV2F5cG9pbnQgbWFya2VyXG4gICAgdGhpcy53YXlwb2ludEdmeC5jbGVhcigpO1xuICAgIGlmICh0aGlzLndheXBvaW50KSB7XG4gICAgICB0aGlzLndheXBvaW50R2Z4LmxpbmVTdHlsZSgyLCAweGZmZTQ4NCwgMC41NSk7XG4gICAgICB0aGlzLndheXBvaW50R2Z4LmxpbmVCZXR3ZWVuKFxuICAgICAgICB0aGlzLnBsYXllclNwcml0ZS54LFxuICAgICAgICB0aGlzLnBsYXllclNwcml0ZS55LFxuICAgICAgICB0aGlzLndheXBvaW50LngsXG4gICAgICAgIHRoaXMud2F5cG9pbnQueVxuICAgICAgKTtcbiAgICAgIHRoaXMud2F5cG9pbnRHZngubGluZVN0eWxlKDMsIDB4ZmZlNDg0LCAwLjkpO1xuICAgICAgdGhpcy53YXlwb2ludEdmeC5zdHJva2VDaXJjbGUodGhpcy53YXlwb2ludC54LCB0aGlzLndheXBvaW50LnksIDE2KTtcbiAgICAgIHRoaXMud2F5cG9pbnRHZnguZmlsbFN0eWxlKDB4ZmZlNDg0LCAwLjUpO1xuICAgICAgdGhpcy53YXlwb2ludEdmeC5maWxsQ2lyY2xlKHRoaXMud2F5cG9pbnQueCwgdGhpcy53YXlwb2ludC55LCA1KTtcbiAgICB9XG5cbiAgICAvLyBOb3J0aCBTdGFyIENvbXBhc3MgcG9pbnRlciBhcm91bmQgcGxheWVyIHNoaXAgKGFsd2F5cyBzdWJ0bGUgZm9yIGNvbnRyYWN0LCBicmlnaHQgc3RhcmxpZ2h0IGluIGZvZyEpXG4gICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5nZXROYXZpZ2F0aW9uVGFyZ2V0KCk7XG4gICAgaWYgKHRhcmdldCkge1xuICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHRhcmdldC55IC0gdGhpcy5wbGF5ZXJTcHJpdGUueSwgdGFyZ2V0LnggLSB0aGlzLnBsYXllclNwcml0ZS54KTtcbiAgICAgIGNvbnN0IHIgPSA2NDtcbiAgICAgIGNvbnN0IHRpcFggPSB0aGlzLnBsYXllclNwcml0ZS54ICsgTWF0aC5jb3MoYW5nbGUpICogKHIgKyAxOCk7XG4gICAgICBjb25zdCB0aXBZID0gdGhpcy5wbGF5ZXJTcHJpdGUueSArIE1hdGguc2luKGFuZ2xlKSAqIChyICsgMTgpO1xuICAgICAgY29uc3QgbGVmdFggPSB0aGlzLnBsYXllclNwcml0ZS54ICsgTWF0aC5jb3MoYW5nbGUgLSAwLjIyKSAqIHI7XG4gICAgICBjb25zdCBsZWZ0WSA9IHRoaXMucGxheWVyU3ByaXRlLnkgKyBNYXRoLnNpbihhbmdsZSAtIDAuMjIpICogcjtcbiAgICAgIGNvbnN0IHJpZ2h0WCA9IHRoaXMucGxheWVyU3ByaXRlLnggKyBNYXRoLmNvcyhhbmdsZSArIDAuMjIpICogcjtcbiAgICAgIGNvbnN0IHJpZ2h0WSA9IHRoaXMucGxheWVyU3ByaXRlLnkgKyBNYXRoLnNpbihhbmdsZSArIDAuMjIpICogcjtcblxuICAgICAgY29uc3QgaXNGb2cgPSB0aGlzLndlYXRoZXIgPT09ICdmb2cnO1xuICAgICAgZy5maWxsU3R5bGUoaXNGb2cgPyAweGZmZjA5OSA6IDB4ZjdkMzcyLCBpc0ZvZyA/IDAuOTUgOiAwLjcyKTtcbiAgICAgIGcuZmlsbFRyaWFuZ2xlKHRpcFgsIHRpcFksIGxlZnRYLCBsZWZ0WSwgcmlnaHRYLCByaWdodFkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0TmF2aWdhdGlvblRhcmdldCgpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0gfCBudWxsIHtcbiAgICAvLyBEdXJpbmcgZ2FsZSB3YXJuaW5nIC8gZ2FsZSwgcG9pbnQgdG8gbmVhcmVzdCBzaGVsdGVyIChwb3J0IG9yIGNvdmUpXG4gICAgaWYgKHRoaXMud2VhdGhlciA9PT0gJ2dhbGVfd2FybmluZycgfHwgdGhpcy53ZWF0aGVyID09PSAnZ2FsZScpIHtcbiAgICAgIGxldCBiZXN0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICAgIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuICAgICAgZm9yIChjb25zdCBwIG9mIFBPUlRTKSB7XG4gICAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucGxheWVyU3ByaXRlLngsIHRoaXMucGxheWVyU3ByaXRlLnksIHAueCwgcC55KTtcbiAgICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgICBiZXN0ID0gcDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgZm9yIChjb25zdCBjIG9mIENPVkVTKSB7XG4gICAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucGxheWVyU3ByaXRlLngsIHRoaXMucGxheWVyU3ByaXRlLnksIGMueCwgYy55KTtcbiAgICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgICBiZXN0ID0gYztcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIGJlc3Q7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYWN0aXZlQ29udHJhY3QpIHtcbiAgICAgIGNvbnN0IGRlc3QgPSBQT1JUUy5maW5kKChwKSA9PiBwLmlkID09PSB0aGlzLmFjdGl2ZUNvbnRyYWN0IS5kZXN0aW5hdGlvblBvcnRJZCk7XG4gICAgICBpZiAoZGVzdCkgcmV0dXJuIGRlc3Q7XG4gICAgfVxuICAgIHJldHVybiBQT1JUUy5maW5kKChwKSA9PiBwLmlkID09PSAnY2FydGhhZ2UnKSA/PyBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Rm9nQW5kTm9ydGhTdGFyKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5mb2dPdmVybGF5R2Z4O1xuICAgIGcuY2xlYXIoKTtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICBpZiAodGhpcy53ZWF0aGVyID09PSAnZm9nJykge1xuICAgICAgLy8gSGVhdnkgY29hc3RhbCBmb2cgbWlzdCB3aXRoIGNsZWFyIGNlbnRlciBhcm91bmQgc2hpcFxuICAgICAgZy5maWxsU3R5bGUoMHhiZmQ1ZTYsIDAuNDQpO1xuICAgICAgZy5maWxsUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgICAgLy8gRHJhdyBnbG93aW5nIE5vcnRoIFN0YXIgQ29uc3RlbGxhdGlvbiAoVXJzYSBNaW5vciAvIFBvbGFyaXMpIGluIHVwcGVyIHNreVxuICAgICAgY29uc3QgY3ggPSB3ICogMC41O1xuICAgICAgY29uc3QgY3kgPSA5NjtcbiAgICAgIGNvbnN0IHN0YXJzID0gW1xuICAgICAgICB7IHg6IGN4IC0gNzIsIHk6IGN5ICsgMTYgfSxcbiAgICAgICAgeyB4OiBjeCAtIDQ0LCB5OiBjeSArIDggfSxcbiAgICAgICAgeyB4OiBjeCAtIDE4LCB5OiBjeSArIDEyIH0sXG4gICAgICAgIHsgeDogY3ggKyA4LCB5OiBjeSArIDIgfSxcbiAgICAgICAgeyB4OiBjeCArIDMyLCB5OiBjeSAtIDEyIH0sXG4gICAgICAgIHsgeDogY3ggKyA1MiwgeTogY3kgKyA2IH0sXG4gICAgICAgIHsgeDogY3ggKyAyNCwgeTogY3kgKyAxNiB9LFxuICAgICAgXTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4ZmZlODlhLCAwLjcyKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RhcnMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICAgIGcubGluZUJldHdlZW4oc3RhcnNbaV0ueCwgc3RhcnNbaV0ueSwgc3RhcnNbaSArIDFdLngsIHN0YXJzW2kgKyAxXS55KTtcbiAgICAgIH1cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RhcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3QgciA9IGkgPT09IDAgPyA2IDogMy4yO1xuICAgICAgICBnLmZpbGxTdHlsZSgweGZmZjZjNCwgMC45NSk7XG4gICAgICAgIGcuZmlsbENpcmNsZShzdGFyc1tpXS54LCBzdGFyc1tpXS55LCByKTtcbiAgICAgIH1cbiAgICAgIHRoaXMubm9ydGhTdGFyTGFiZWwuc2V0UG9zaXRpb24oY3gsIGN5ICsgMjYpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubm9ydGhTdGFyTGFiZWwuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMud2VhdGhlciA9PT0gJ2dhbGUnKSB7XG4gICAgICBnLmZpbGxTdHlsZSgweDBiMjIzOCwgMC4yNCk7XG4gICAgICBnLmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuICAgICAgZy5saW5lU3R5bGUoMiwgMHhkNGVmZmYsIDAuNDgpO1xuICAgICAgZm9yIChjb25zdCBzIG9mIHRoaXMud2luZFN0cmVha3MpIHtcbiAgICAgICAgcy54IC09IHMuc3BlZWQgKiBkdDtcbiAgICAgICAgcy55ICs9IHMuc3BlZWQgKiAwLjQyICogZHQ7XG4gICAgICAgIGlmIChzLnggPCAtODApIHMueCA9IHcgKyA2MDtcbiAgICAgICAgaWYgKHMueSA+IGggKyA2MCkgcy55ID0gLTQwO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKHMueCwgcy55LCBzLnggKyBzLmxlbiwgcy55IC0gcy5sZW4gKiAwLjQyKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdNaW5pbWFwKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLm1pbmltYXBHZng7XG4gICAgZy5jbGVhcigpO1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIGNvbnN0IG1hcFcgPSB3IDwgNjQwID8gMTMyIDogMTc2O1xuICAgIGNvbnN0IG1hcEggPSBNYXRoLnJvdW5kKChtYXBXICogV09STERfSEVJR0hUKSAvIFdPUkxEX1dJRFRIKTtcbiAgICBjb25zdCB4MCA9IHcgLSBtYXBXIC0gMTQ7XG4gICAgY29uc3QgeTAgPSBoIC0gbWFwSCAtIDE0O1xuXG4gICAgLy8gUGFyY2htZW50LWJvcmRlcmVkIE1lZGl0ZXJyYW5lYW4gY2hhcnQgZnJhbWVcbiAgICBnLmZpbGxTdHlsZSgweDBkMzY1NCwgMC44NCk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoeDAsIHkwLCBtYXBXLCBtYXBILCA4KTtcbiAgICBnLmxpbmVTdHlsZSgyLCAweGQ5YTAzNiwgMC45KTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHgwLCB5MCwgbWFwVywgbWFwSCwgOCk7XG5cbiAgICBjb25zdCBzeCA9IG1hcFcgLyBXT1JMRF9XSURUSDtcbiAgICBjb25zdCBzeSA9IG1hcEggLyBXT1JMRF9IRUlHSFQ7XG5cbiAgICAvLyBUcmFkZSBsYW5lIGxpbmVcbiAgICBnLmxpbmVTdHlsZSgxLjIsIDB4ZjdkMzcyLCAwLjM1KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IFBPUlRTLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgZy5saW5lQmV0d2VlbihcbiAgICAgICAgeDAgKyBQT1JUU1tpXS54ICogc3gsXG4gICAgICAgIHkwICsgUE9SVFNbaV0ueSAqIHN5LFxuICAgICAgICB4MCArIFBPUlRTW2kgKyAxXS54ICogc3gsXG4gICAgICAgIHkwICsgUE9SVFNbaSArIDFdLnkgKiBzeVxuICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyBDb3ZlcyAoZW1lcmFsZCBkb3RzKVxuICAgIGZvciAoY29uc3QgYyBvZiBDT1ZFUykge1xuICAgICAgZy5maWxsU3R5bGUoMHg2NGUwOTUsIDAuOSk7XG4gICAgICBnLmZpbGxDaXJjbGUoeDAgKyBjLnggKiBzeCwgeTAgKyBjLnkgKiBzeSwgMyk7XG4gICAgfVxuXG4gICAgLy8gUG9ydHMgKGdvbGQvcHVycGxlIGRvdHMpXG4gICAgZm9yIChjb25zdCBwIG9mIFBPUlRTKSB7XG4gICAgICBjb25zdCBpc0Rlc3QgPSB0aGlzLmFjdGl2ZUNvbnRyYWN0Py5kZXN0aW5hdGlvblBvcnRJZCA9PT0gcC5pZDtcbiAgICAgIGcuZmlsbFN0eWxlKHAuaXNDYXJ0aGFnZSA/IDB4ZDk1ZmQwIDogMHhmN2QzNzIsIDEpO1xuICAgICAgZy5maWxsQ2lyY2xlKHgwICsgcC54ICogc3gsIHkwICsgcC55ICogc3ksIGlzRGVzdCA/IDUuMiA6IDMuOCk7XG4gICAgfVxuXG4gICAgLy8gUGlyYXRlcyAocmVkIGRvdHMpXG4gICAgZm9yIChjb25zdCBwaXIgb2YgdGhpcy5waXJhdGVzKSB7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmNGE0YSwgMC44NSk7XG4gICAgICBnLmZpbGxDaXJjbGUoeDAgKyBwaXIuc3ByaXRlLnggKiBzeCwgeTAgKyBwaXIuc3ByaXRlLnkgKiBzeSwgMi41KTtcbiAgICB9XG5cbiAgICAvLyBSaXZhbHMgKGN5YW4gZG90cylcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yaXZhbHMpIHtcbiAgICAgIGcuZmlsbFN0eWxlKDB4NTJlMGUwLCAwLjg1KTtcbiAgICAgIGcuZmlsbENpcmNsZSh4MCArIHIuc3ByaXRlLnggKiBzeCwgeTAgKyByLnNwcml0ZS55ICogc3ksIDIuNSk7XG4gICAgfVxuXG4gICAgLy8gUGxheWVyIGdhbGxleSAoYnJpZ2h0IHdoaXRlL3B1cnBsZSBkb3QpXG4gICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIDEpO1xuICAgIGcuZmlsbENpcmNsZSh4MCArIHRoaXMucGxheWVyU3ByaXRlLnggKiBzeCwgeTAgKyB0aGlzLnBsYXllclNwcml0ZS55ICogc3ksIDQuMik7XG4gIH1cblxuICBwdWJsaWMgYnVpbGRTbmFwc2hvdCgpOiBIdWRTbmFwc2hvdCB7XG4gICAgY29uc3QgbmVhcmJ5UG9ydCA9IFBPUlRTLmZpbmQoKHApID0+IHAuaWQgPT09IHRoaXMubmVhcmJ5UG9ydElkKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNpbHZlcjogdGhpcy5zaWx2ZXIsXG4gICAgICBiZXN0U2lsdmVyOiB0aGlzLmJlc3RTaWx2ZXIsXG4gICAgICBodWxsOiBNYXRoLnJvdW5kKHRoaXMuaHVsbCksXG4gICAgICBtYXhIdWxsOiB0aGlzLm1heEh1bGwsXG4gICAgICBjYXJnbzogeyAuLi50aGlzLmNhcmdvIH0sXG4gICAgICBjYXJnb1dlaWdodDogdGhpcy5nZXRDYXJnb1dlaWdodCgpLFxuICAgICAgY2FyZ29DYXBhY2l0eTogdGhpcy5jYXJnb0NhcGFjaXR5LFxuICAgICAgcGlyYWN5UmlzazogdGhpcy5nZXRQaXJhY3lSaXNrKCksXG4gICAgICBhbHBoYWJldFBvcnRzOiBbLi4udGhpcy5hbHBoYWJldFBvcnRzXSxcbiAgICAgIHRvdGFsUG9ydHM6IFBPUlRTLmxlbmd0aCxcbiAgICAgIGNhcnRoYWdlVGllcjogdGhpcy5jYXJ0aGFnZVRpZXIsXG4gICAgICBjb250cmFjdHNXb246IHRoaXMuY29udHJhY3RzV29uLFxuICAgICAgd2VhdGhlcjogdGhpcy53ZWF0aGVyLFxuICAgICAgd2VhdGhlclRpbWVyOiB0aGlzLndlYXRoZXJUaW1lcixcbiAgICAgIHNoZWx0ZXJlZEF0OiB0aGlzLnNoZWx0ZXJlZEF0LFxuICAgICAgbmVhcmJ5UG9ydElkOiB0aGlzLm5lYXJieVBvcnRJZCxcbiAgICAgIG5lYXJieVBvcnROYW1lOiBuZWFyYnlQb3J0Py5uYW1lID8/IG51bGwsXG4gICAgICBhY3RpdmVQb3J0SWQ6IHRoaXMuYWN0aXZlUG9ydElkLFxuICAgICAgYWN0aXZlQ29udHJhY3Q6IHRoaXMuYWN0aXZlQ29udHJhY3QgPyB7IC4uLnRoaXMuYWN0aXZlQ29udHJhY3QgfSA6IG51bGwsXG4gICAgICBwbGF5ZXJYOiBNYXRoLnJvdW5kKHRoaXMucGxheWVyU3ByaXRlPy54ID8/IDApLFxuICAgICAgcGxheWVyWTogTWF0aC5yb3VuZCh0aGlzLnBsYXllclNwcml0ZT8ueSA/PyAwKSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0SHVkU25hcHNob3QoKTogdm9pZCB7XG4gICAgZ2FtZUJ1cy5lbWl0KCdodWQtdXBkYXRlJywgdGhpcy5idWlsZFNuYXBzaG90KCkpO1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgQ2FydGhhZ2VUaWVyQ29uZmlnLFxuICBDb250cmFjdCxcbiAgQ292ZUNvbmZpZyxcbiAgR29vZENvbmZpZyxcbiAgR29vZElkLFxuICBQaG9lbmljaWFuTGV0dGVyLFxuICBQb3J0Q29uZmlnLFxuICBSZWVmQ29uZmlnLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBXT1JMRF9XSURUSCA9IDMwMDA7XG5leHBvcnQgY29uc3QgV09STERfSEVJR0hUID0gMTgwMDtcblxuZXhwb3J0IGNvbnN0IEdPT0RTOiBSZWNvcmQ8R29vZElkLCBHb29kQ29uZmlnPiA9IHtcbiAgcHVycGxlX2R5ZToge1xuICAgIGlkOiAncHVycGxlX2R5ZScsXG4gICAgbmFtZTogJ1R5cmlhbiBQdXJwbGUgRHllJyxcbiAgICB3ZWlnaHQ6IDEsXG4gICAgYmFzZVByaWNlOiA1NSxcbiAgICBpY29uOiAnXHVEODNEXHVERkUzJyxcbiAgICBkZXNjOiAnUHJpemVkIHJveWFsIG11cmV4IGR5ZSBzb3VnaHQgYWNyb3NzIHdlc3Rlcm4gY291cnRzLicsXG4gIH0sXG4gIGNlZGFyX3RpbWJlcjoge1xuICAgIGlkOiAnY2VkYXJfdGltYmVyJyxcbiAgICBuYW1lOiAnQ2VkYXIgVGltYmVyJyxcbiAgICB3ZWlnaHQ6IDIsXG4gICAgYmFzZVByaWNlOiA0MCxcbiAgICBpY29uOiAnXHVEODNFXHVERUI1JyxcbiAgICBkZXNjOiAnRnJhZ3JhbnQgTGV2YW50aW5lIGNlZGFyIGZvciBzaGlweWFyZHMgYW5kIGNvbG9ueSBoYWxscy4nLFxuICB9LFxuICBzaWx2ZXJfb3JlOiB7XG4gICAgaWQ6ICdzaWx2ZXJfb3JlJyxcbiAgICBuYW1lOiAnSWJlcmlhbiBTaWx2ZXInLFxuICAgIHdlaWdodDogMSxcbiAgICBiYXNlUHJpY2U6IDY1LFxuICAgIGljb246ICdcdUQ4M0VcdURFOTknLFxuICAgIGRlc2M6ICdSZWZpbmVkIHdlc3Rlcm4gc2lsdmVyIGJ1bGxpb24gY292ZXRlZCBpbiBUeXJlLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgR09PRF9MSVNUOiBHb29kQ29uZmlnW10gPSBbXG4gIEdPT0RTLnB1cnBsZV9keWUsXG4gIEdPT0RTLmNlZGFyX3RpbWJlcixcbiAgR09PRFMuc2lsdmVyX29yZSxcbl07XG5cbmV4cG9ydCBjb25zdCBQT1JUUzogUG9ydENvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6ICd0eXJlJyxcbiAgICBuYW1lOiAnVHlyZScsXG4gICAgeDogMjYzMCxcbiAgICB5OiA5NDAsXG4gICAgc3ByaXRlS2V5OiAncG9ydF9jaXR5JyxcbiAgICBzY2FsZTogMC41NixcbiAgICBkb2NrUmFkaXVzOiAxNTUsXG4gICAgc2hlbHRlclJhZGl1czogMjE1LFxuICAgIGRlc2NyaXB0aW9uOiAnSG9tZSBwb3J0IG9mIFBob2VuaWNpYTogYWJ1bmRhbnQgVHlyaWFuIFB1cnBsZSBEeWUgJiBDZWRhciBUaW1iZXI7IHBheXMgdG9wIHNpbHZlciBmb3Igd2VzdGVybiBTaWx2ZXIuJyxcbiAgICBwcmljZU11bHRpcGxpZXJzOiB7XG4gICAgICBwdXJwbGVfZHllOiAwLjcyLFxuICAgICAgY2VkYXJfdGltYmVyOiAwLjc1LFxuICAgICAgc2lsdmVyX29yZTogMS40OCxcbiAgICB9LFxuICAgIGxpZ2h0aG91c2VPZmZzZXQ6IHsgeDogNDYsIHk6IC03NCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjeXBydXMnLFxuICAgIG5hbWU6ICdDeXBydXMnLFxuICAgIHg6IDIxNDAsXG4gICAgeTogNTQwLFxuICAgIHNwcml0ZUtleTogJ3BvcnRfY2l0eScsXG4gICAgc2NhbGU6IDAuNTAsXG4gICAgZG9ja1JhZGl1czogMTQ1LFxuICAgIHNoZWx0ZXJSYWRpdXM6IDIwMCxcbiAgICBkZXNjcmlwdGlvbjogJ1RpbWJlci1yaWNoIGNvcHBlciBpc2xhbmQgbGlua2luZyB0aGUgTGV2YW50IHRvIHRoZSBBZWdlYW4uJyxcbiAgICBwcmljZU11bHRpcGxpZXJzOiB7XG4gICAgICBwdXJwbGVfZHllOiAxLjA1LFxuICAgICAgY2VkYXJfdGltYmVyOiAwLjgwLFxuICAgICAgc2lsdmVyX29yZTogMS4xOCxcbiAgICB9LFxuICAgIGxpZ2h0aG91c2VPZmZzZXQ6IHsgeDogNDIsIHk6IC02NiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjcmV0ZScsXG4gICAgbmFtZTogJ0NyZXRlJyxcbiAgICB4OiAxNTcwLFxuICAgIHk6IDExODAsXG4gICAgc3ByaXRlS2V5OiAncG9ydF9jaXR5JyxcbiAgICBzY2FsZTogMC41MixcbiAgICBkb2NrUmFkaXVzOiAxNDgsXG4gICAgc2hlbHRlclJhZGl1czogMjA1LFxuICAgIGRlc2NyaXB0aW9uOiAnQnVzdGxpbmcgY2VudHJhbCBNZWRpdGVycmFuZWFuIGNyb3Nzcm9hZHMgYmV0d2VlbiBlYXN0IGFuZCB3ZXN0LicsXG4gICAgcHJpY2VNdWx0aXBsaWVyczoge1xuICAgICAgcHVycGxlX2R5ZTogMS4yNCxcbiAgICAgIGNlZGFyX3RpbWJlcjogMS4xOCxcbiAgICAgIHNpbHZlcl9vcmU6IDAuOTYsXG4gICAgfSxcbiAgICBsaWdodGhvdXNlT2Zmc2V0OiB7IHg6IDQ0LCB5OiAtNjggfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2ljaWx5JyxcbiAgICBuYW1lOiAnU2ljaWx5JyxcbiAgICB4OiA5NjAsXG4gICAgeTogNTkwLFxuICAgIHNwcml0ZUtleTogJ3BvcnRfY2l0eScsXG4gICAgc2NhbGU6IDAuNTIsXG4gICAgZG9ja1JhZGl1czogMTQ4LFxuICAgIHNoZWx0ZXJSYWRpdXM6IDIwNSxcbiAgICBkZXNjcmlwdGlvbjogJ1dlc3Rlcm4gbWFya2V0IGdhdGV3YXkgaHVuZ3J5IGZvciBQdXJwbGUgRHllIGFuZCBDZWRhciBUaW1iZXIuJyxcbiAgICBwcmljZU11bHRpcGxpZXJzOiB7XG4gICAgICBwdXJwbGVfZHllOiAxLjQyLFxuICAgICAgY2VkYXJfdGltYmVyOiAxLjMyLFxuICAgICAgc2lsdmVyX29yZTogMC43OCxcbiAgICB9LFxuICAgIGxpZ2h0aG91c2VPZmZzZXQ6IHsgeDogNDQsIHk6IC02OCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXJ0aGFnZScsXG4gICAgbmFtZTogJ0NhcnRoYWdlJyxcbiAgICB4OiAzNzAsXG4gICAgeTogMTA5MCxcbiAgICBzcHJpdGVLZXk6ICdjYXJ0aGFnZV9jb2xvbnknLFxuICAgIHNjYWxlOiAwLjU4LFxuICAgIGRvY2tSYWRpdXM6IDE2NSxcbiAgICBzaGVsdGVyUmFkaXVzOiAyMjUsXG4gICAgaXNDYXJ0aGFnZTogdHJ1ZSxcbiAgICBkZXNjcmlwdGlvbjogJ1lvdXIgcmlzaW5nIHdlc3Rlcm4gY29sb255ISBEZWxpdmVyIFRpbWJlciwgRHllICYgU2lsdmVyIHRvIHVwZ3JhZGUgaXRzIGdyYW5kIENvdGhvbiBoYXJib3IuJyxcbiAgICBwcmljZU11bHRpcGxpZXJzOiB7XG4gICAgICBwdXJwbGVfZHllOiAxLjU2LFxuICAgICAgY2VkYXJfdGltYmVyOiAxLjQ2LFxuICAgICAgc2lsdmVyX29yZTogMC43MCxcbiAgICB9LFxuICAgIGxpZ2h0aG91c2VPZmZzZXQ6IHsgeDogNzYsIHk6IC02MiB9LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPVkVTOiBDb3ZlQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ2NvdmVfbGV2YW50JyxcbiAgICBuYW1lOiAnQ2VkYXIgTGFnb29uIENvdmUnLFxuICAgIHg6IDIwODAsXG4gICAgeTogMTI2MCxcbiAgICBzY2FsZTogMC40NCxcbiAgICBzaGVsdGVyUmFkaXVzOiAxNTUsXG4gICAgYmVhY29uT2Zmc2V0OiB7IHg6IDMwLCB5OiAtNDQgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY292ZV9hZWdlYW4nLFxuICAgIG5hbWU6ICdBZWdlYW4gUmVmdWdlIENvdmUnLFxuICAgIHg6IDE0ODAsXG4gICAgeTogNTYwLFxuICAgIHNjYWxlOiAwLjQ0LFxuICAgIHNoZWx0ZXJSYWRpdXM6IDE1NSxcbiAgICBiZWFjb25PZmZzZXQ6IHsgeDogMzAsIHk6IC00NCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjb3ZlX3N5cnRlJyxcbiAgICBuYW1lOiAnU3lydGUgQ3Jlc2NlbnQgQ292ZScsXG4gICAgeDogOTIwLFxuICAgIHk6IDEzMjAsXG4gICAgc2NhbGU6IDAuNDQsXG4gICAgc2hlbHRlclJhZGl1czogMTU1LFxuICAgIGJlYWNvbk9mZnNldDogeyB4OiAzMCwgeTogLTQ0IH0sXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUkVFRlM6IFJlZWZDb25maWdbXSA9IFtcbiAgLy8gRWFzdGVybiBhcmNoaXBlbGFnbyBiZXR3ZWVuIFR5cmUsIEN5cHJ1cyAmIENlZGFyIExhZ29vblxuICB7IHg6IDIzODAsIHk6IDc0MCwgc2NhbGU6IDAuNDIsIHJhZGl1czogNDQgfSxcbiAgeyB4OiAyNDIwLCB5OiAxMjYwLCBzY2FsZTogMC40NiwgcmFkaXVzOiA0OCB9LFxuICB7IHg6IDIzMTAsIHk6IDEwNDAsIHNjYWxlOiAwLjM2LCByYWRpdXM6IDM4IH0sXG4gIC8vIENlbnRyYWwgQWVnZWFuIHVuY2hhcnRlZCBpc2xhbmQgY2hhaW5cbiAgeyB4OiAxODUwLCB5OiA4NDAsIHNjYWxlOiAwLjQ4LCByYWRpdXM6IDUwIH0sXG4gIHsgeDogMTc2MCwgeTogOTQwLCBzY2FsZTogMC4zOCwgcmFkaXVzOiA0MCB9LFxuICB7IHg6IDE4MjAsIHk6IDQyMCwgc2NhbGU6IDAuNDQsIHJhZGl1czogNDYgfSxcbiAgeyB4OiAxNjIwLCB5OiA4NDAsIHNjYWxlOiAwLjQwLCByYWRpdXM6IDQyIH0sXG4gIC8vIFdlc3Rlcm4gY2hhbm5lbHMgdG93YXJkIFNpY2lseSAmIENhcnRoYWdlXG4gIHsgeDogMTI2MCwgeTogODkwLCBzY2FsZTogMC41MCwgcmFkaXVzOiA1MiB9LFxuICB7IHg6IDExODAsIHk6IDEwMTAsIHNjYWxlOiAwLjM4LCByYWRpdXM6IDQwIH0sXG4gIHsgeDogMTI0MCwgeTogNDEwLCBzY2FsZTogMC40NCwgcmFkaXVzOiA0NiB9LFxuICB7IHg6IDcyMCwgeTogODgwLCBzY2FsZTogMC40NiwgcmFkaXVzOiA0OCB9LFxuICB7IHg6IDY0MCwgeTogNzgwLCBzY2FsZTogMC4zNiwgcmFkaXVzOiAzOCB9LFxuICB7IHg6IDYxMCwgeTogMTQxMCwgc2NhbGU6IDAuNDUsIHJhZGl1czogNDcgfSxcbiAgeyB4OiAxMzEwLCB5OiAxNDQwLCBzY2FsZTogMC40MiwgcmFkaXVzOiA0NCB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENBUlRIQUdFX1RJRVJTOiBDYXJ0aGFnZVRpZXJDb25maWdbXSA9IFtcbiAge1xuICAgIHRpZXI6IDEsXG4gICAgdGl0bGU6ICdGb3VuZCBDYXJ0aGFnZSBUcmFkaW5nIFBvc3QnLFxuICAgIHNpbHZlckNvc3Q6IDIyMCxcbiAgICBjYXJnb1JlcTogeyBjZWRhcl90aW1iZXI6IDIgfSxcbiAgICBib251c0hvbGRDYXBhY2l0eTogNCxcbiAgICByb3V0ZUJhbm5lcjogJ1R5cmVcdTIwMTNDYXJ0aGFnZSBUcmFkZSBSb3V0ZSBPcGVuZWQhICgrNCBDYXJnbyBIb2xkKScsXG4gIH0sXG4gIHtcbiAgICB0aWVyOiAyLFxuICAgIHRpdGxlOiAnRXhwYW5kIEdyYW5kIENvbG9ueSBIYXJib3InLFxuICAgIHNpbHZlckNvc3Q6IDQyMCxcbiAgICBjYXJnb1JlcTogeyBwdXJwbGVfZHllOiAyLCBjZWRhcl90aW1iZXI6IDIgfSxcbiAgICBib251c0hvbGRDYXBhY2l0eTogNCxcbiAgICByb3V0ZUJhbm5lcjogJ0NhcnRoYWdlIENvbG9ueSBGbG91cmlzaGVzISAoKzQgQ2FyZ28gSG9sZCknLFxuICB9LFxuICB7XG4gICAgdGllcjogMyxcbiAgICB0aXRsZTogJ0Nyb3duIHRoZSBUeXJpYW4gTWV0cm9wb2xpcycsXG4gICAgc2lsdmVyQ29zdDogNjUwLFxuICAgIGNhcmdvUmVxOiB7IHB1cnBsZV9keWU6IDMsIGNlZGFyX3RpbWJlcjogMiB9LFxuICAgIGJvbnVzSG9sZENhcGFjaXR5OiA2LFxuICAgIHJvdXRlQmFubmVyOiAnQ2FydGhhZ2UgTWV0cm9wb2xpcyBDb21wbGV0ZSEgTWFzdGVyIG9mIHRoZSBTZWEhJyxcbiAgfSxcbl07XG5cbi8vIEF1dGhlbnRpYyBzdWJzZXQgb2YgdGhlIDIyLWxldHRlciBQaG9lbmljaWFuIHBob25ldGljIGFscGhhYmV0IGZvciBwb3J0IG1hbmlmZXN0IGluc2NyaXB0aW9uc1xuZXhwb3J0IGNvbnN0IFBIT0VOSUNJQU5fTEVUVEVSUzogUGhvZW5pY2lhbkxldHRlcltdID0gW1xuICB7IGdseXBoOiAnXHVEODAyXHVERDAwJywgbmFtZTogJ0FsZXBoJywgc291bmQ6ICdBJyB9LFxuICB7IGdseXBoOiAnXHVEODAyXHVERDAxJywgbmFtZTogJ0JldGgnLCBzb3VuZDogJ0InIH0sXG4gIHsgZ2x5cGg6ICdcdUQ4MDJcdUREMDInLCBuYW1lOiAnR2ltZWwnLCBzb3VuZDogJ0cnIH0sXG4gIHsgZ2x5cGg6ICdcdUQ4MDJcdUREMDMnLCBuYW1lOiAnRGFsZXRoJywgc291bmQ6ICdEJyB9LFxuICB7IGdseXBoOiAnXHVEODAyXHVERDBBJywgbmFtZTogJ0thcGgnLCBzb3VuZDogJ0snIH0sXG4gIHsgZ2x5cGg6ICdcdUQ4MDJcdUREMEInLCBuYW1lOiAnTGFtZWRoJywgc291bmQ6ICdMJyB9LFxuICB7IGdseXBoOiAnXHVEODAyXHVERDBDJywgbmFtZTogJ01lbScsIHNvdW5kOiAnTScgfSxcbiAgeyBnbHlwaDogJ1x1RDgwMlx1REQwRCcsIG5hbWU6ICdOdW4nLCBzb3VuZDogJ04nIH0sXG4gIHsgZ2x5cGg6ICdcdUQ4MDJcdUREMTMnLCBuYW1lOiAnUmVzaCcsIHNvdW5kOiAnUicgfSxcbiAgeyBnbHlwaDogJ1x1RDgwMlx1REQxNCcsIG5hbWU6ICdTaGluJywgc291bmQ6ICdTJyB9LFxuICB7IGdseXBoOiAnXHVEODAyXHVERDE1JywgbmFtZTogJ1RhdycsIHNvdW5kOiAnVCcgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRQb3J0UHJpY2UocG9ydDogUG9ydENvbmZpZywgZ29vZElkOiBHb29kSWQpOiBudW1iZXIge1xuICBjb25zdCBiYXNlID0gR09PRFNbZ29vZElkXS5iYXNlUHJpY2U7XG4gIGNvbnN0IG11bHQgPSBwb3J0LnByaWNlTXVsdGlwbGllcnNbZ29vZElkXTtcbiAgcmV0dXJuIE1hdGgucm91bmQoYmFzZSAqIG11bHQpO1xufVxuXG5jb25zdCBSSVZBTF9OQU1FUyA9IFsnQ2FwdC4gSGFubm8nLCAnQ2FwdC4gQm9kYXNodGFydCddO1xuXG5jb25zdCBDT05UUkFDVF9URU1QTEFURVM6IEFycmF5PHtcbiAgZGVzdGluYXRpb25Qb3J0SWQ6IHN0cmluZztcbiAgZ29vZElkOiBHb29kSWQ7XG4gIHF1YW50aXR5OiBudW1iZXI7XG4gIHJld2FyZFNpbHZlcjogbnVtYmVyO1xufT4gPSBbXG4gIHsgZGVzdGluYXRpb25Qb3J0SWQ6ICdjcmV0ZScsIGdvb2RJZDogJ3B1cnBsZV9keWUnLCBxdWFudGl0eTogMiwgcmV3YXJkU2lsdmVyOiAxNjUgfSxcbiAgeyBkZXN0aW5hdGlvblBvcnRJZDogJ3NpY2lseScsIGdvb2RJZDogJ3B1cnBsZV9keWUnLCBxdWFudGl0eTogMiwgcmV3YXJkU2lsdmVyOiAyMTAgfSxcbiAgeyBkZXN0aW5hdGlvblBvcnRJZDogJ2NhcnRoYWdlJywgZ29vZElkOiAnY2VkYXJfdGltYmVyJywgcXVhbnRpdHk6IDIsIHJld2FyZFNpbHZlcjogMjQwIH0sXG4gIHsgZGVzdGluYXRpb25Qb3J0SWQ6ICd0eXJlJywgZ29vZElkOiAnc2lsdmVyX29yZScsIHF1YW50aXR5OiAyLCByZXdhcmRTaWx2ZXI6IDIyMCB9LFxuICB7IGRlc3RpbmF0aW9uUG9ydElkOiAnY2FydGhhZ2UnLCBnb29kSWQ6ICdwdXJwbGVfZHllJywgcXVhbnRpdHk6IDMsIHJld2FyZFNpbHZlcjogMzEwIH0sXG4gIHsgZGVzdGluYXRpb25Qb3J0SWQ6ICdjeXBydXMnLCBnb29kSWQ6ICdzaWx2ZXJfb3JlJywgcXVhbnRpdHk6IDIsIHJld2FyZFNpbHZlcjogMTkwIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQ29udHJhY3QoaW5kZXg6IG51bWJlcik6IENvbnRyYWN0IHtcbiAgY29uc3QgdHBsID0gQ09OVFJBQ1RfVEVNUExBVEVTW2luZGV4ICUgQ09OVFJBQ1RfVEVNUExBVEVTLmxlbmd0aF07XG4gIGNvbnN0IHBvcnQgPSBQT1JUUy5maW5kKChwKSA9PiBwLmlkID09PSB0cGwuZGVzdGluYXRpb25Qb3J0SWQpID8/IFBPUlRTWzBdO1xuICByZXR1cm4ge1xuICAgIGlkOiBgY29udHJhY3RfJHtpbmRleH1fJHtEYXRlLm5vdygpfWAsXG4gICAgZGVzdGluYXRpb25Qb3J0SWQ6IHBvcnQuaWQsXG4gICAgZGVzdGluYXRpb25OYW1lOiBwb3J0Lm5hbWUsXG4gICAgZ29vZElkOiB0cGwuZ29vZElkLFxuICAgIHF1YW50aXR5OiB0cGwucXVhbnRpdHksXG4gICAgcmV3YXJkU2lsdmVyOiB0cGwucmV3YXJkU2lsdmVyLFxuICAgIHJpdmFsTmFtZTogUklWQUxfTkFNRVNbaW5kZXggJSBSSVZBTF9OQU1FUy5sZW5ndGhdLFxuICAgIHJpdmFsUHJvZ3Jlc3M6IDAsXG4gICAgcml2YWxSYXRlUGVyU2VjOiAxLjA1ICsgKGluZGV4ICUgMykgKiAwLjE4LFxuICAgIGNvbXBsZXRlZDogZmFsc2UsXG4gIH07XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBUUkFDS1M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fbWVkaXRlcnJhbmVhbi5tcDMnLFxuICBjb2luOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb2luLndhdicsXG4gIGRvY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2RvY2sud2F2JyxcbiAgamluZ2xlOiAnYXNzZXRzL2F1ZGlvL3NmeF9qaW5nbGUud2F2JyxcbiAgYWxwaGFiZXQ6ICdhc3NldHMvYXVkaW8vc2Z4X2FscGhhYmV0LndhdicsXG4gIGRhbWFnZTogJ2Fzc2V0cy9hdWRpby9zZnhfZGFtYWdlLndhdicsXG4gIHN0b3JtOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdG9ybV93YXJuLndhdicsXG4gIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxufTtcblxuY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3Bob2VuaWNpYW5fdHJhZGVfd2luZHNfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1nci5sb2FkKFRSQUNLUyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBBdWRpbyBkZWNvZGUgbWF5IGRlZmVyIHVudGlsIHVubG9jayBvbiBzdHJpY3QgYnJvd3NlcnNcbiAgICB9XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIGlmICghbXV0ZWQgJiYgIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIH1cbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBwbGF5Q29pbigpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdjb2luJywgeyB2b2x1bWU6IDAuNzgsIGppdHRlcjogMC4wNiB9KTtcbiAgfVxuXG4gIHBsYXlEb2NrKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2RvY2snLCB7IHZvbHVtZTogMC44Miwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgcGxheUppbmdsZSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdqaW5nbGUnLCB7IHZvbHVtZTogMC44NSB9KTtcbiAgfVxuXG4gIHBsYXlBbHBoYWJldCgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdhbHBoYWJldCcsIHsgdm9sdW1lOiAwLjggfSk7XG4gIH1cblxuICBwbGF5RGFtYWdlKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2RhbWFnZScsIHsgdm9sdW1lOiAwLjgyLCBqaXR0ZXI6IDAuMDgsIG1pbkdhcE1zOiAyMjAgfSk7XG4gIH1cblxuICBwbGF5U3Rvcm1XYXJuKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ3N0b3JtJywgeyB2b2x1bWU6IDAuNzgsIG1pbkdhcE1zOiAxNTAwIH0pO1xuICB9XG5cbiAgcGxheUNsaWNrKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNTUsIGppdHRlcjogMC4wNSB9KTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgZ2FtZUF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBHb29kSWQsIEh1ZFNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVFdmVudHMge1xuICAnc2NlbmUtcmVhZHknOiAoKSA9PiB2b2lkO1xuICAnaHVkLXVwZGF0ZSc6IChzbmFwc2hvdDogSHVkU25hcHNob3QpID0+IHZvaWQ7XG4gICdwb3J0LW9wZW5lZCc6IChwb3J0SWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgJ3BvcnQtY2xvc2VkJzogKCkgPT4gdm9pZDtcbiAgJ3JvdXRlLWJhbm5lcic6IChwYXlsb2FkOiB7IHRpdGxlOiBzdHJpbmc7IHN1YnRpdGxlOiBzdHJpbmcgfSkgPT4gdm9pZDtcbiAgJ2dhbWUtZW5kZWQnOiAocGF5bG9hZDogeyB2aWN0b3J5OiBib29sZWFuOyBzbmFwc2hvdDogSHVkU25hcHNob3QgfSkgPT4gdm9pZDtcblxuICAvLyBVSSAtPiBTY2VuZSBjb21tYW5kc1xuICAndWktc3RhcnQtZ2FtZSc6ICgpID0+IHZvaWQ7XG4gICd1aS1yZXN0YXJ0LWdhbWUnOiAoKSA9PiB2b2lkO1xuICAndWkta2VlcC1zYWlsaW5nJzogKCkgPT4gdm9pZDtcbiAgJ3VpLW9wZW4tZG9jayc6ICgpID0+IHZvaWQ7XG4gICd1aS1jbG9zZS1wb3J0JzogKCkgPT4gdm9pZDtcbiAgJ3VpLXRyYWRlJzogKHBheWxvYWQ6IHsgcG9ydElkOiBzdHJpbmc7IGdvb2RJZDogR29vZElkOyBhY3Rpb246ICdidXknIHwgJ3NlbGwnIH0pID0+IHZvaWQ7XG4gICd1aS1hZG9wdC1hbHBoYWJldCc6IChwb3J0SWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgJ3VpLXJlcGFpci1odWxsJzogKCkgPT4gdm9pZDtcbiAgJ3VpLWRlbGl2ZXItY29udHJhY3QnOiAoKSA9PiB2b2lkO1xuICAndWktdXBncmFkZS1jYXJ0aGFnZSc6ICgpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lQnVzID0gbmV3IEV2ZW50RW1pdHRlcjxHYW1lRXZlbnRzPigpO1xuIiwgImltcG9ydCB7XG4gIENBUlRIQUdFX1RJRVJTLFxuICBHT09EUyxcbiAgR09PRF9MSVNULFxuICBQSE9FTklDSUFOX0xFVFRFUlMsXG4gIFBPUlRTLFxuICBnZXRQb3J0UHJpY2UsXG59IGZyb20gJy4uL2RhdGEvd29ybGREYXRhJztcbmltcG9ydCB7IGdhbWVBdWRpbyB9IGZyb20gJy4uL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHsgZ2FtZUJ1cyB9IGZyb20gJy4uL3N5c3RlbXMvZXZlbnRzJztcbmltcG9ydCB7IEdvb2RJZCwgSHVkU25hcHNob3QsIFBob2VuaWNpYW5MZXR0ZXIgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBsYXN0U25hcHNob3Q6IEh1ZFNuYXBzaG90IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmFubmVyVGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY2xlYXJhbmNlVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGNsZWFyYW5jZUJ1c3kgPSBmYWxzZTtcblxuICAvLyBBbHBoYWJldCBtaW5pLWludGVyYWN0aW9uIHN0YXRlXG4gIHByaXZhdGUgYWxwaGFiZXRBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBhbHBoYWJldFN0ZXAgPSAwO1xuICBwcml2YXRlIGFscGhhYmV0VGFyZ2V0czogUGhvZW5pY2lhbkxldHRlcltdID0gW107XG5cbiAgLy8gRE9NIEVsZW1lbnRzXG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gIHByaXZhdGUgaHVkQm90dG9tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ib3R0b20nKSE7XG4gIHByaXZhdGUgb2JqZWN0aXZlQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvYmplY3RpdmUtY2FyZCcpITtcbiAgcHJpdmF0ZSB0aXRsZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW1vZGFsJykhO1xuICBwcml2YXRlIHBvcnRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb3J0LW1vZGFsJykhO1xuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcblxuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkRvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9jay1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzaGVsdGVyQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2hlbHRlci1iYWRnZScpITtcbiAgcHJpdmF0ZSBidG5DbG9zZVBvcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLXBvcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZXBhaXJIdWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXBhaXItaHVsbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blN0YXJ0QWxwaGFiZXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWFscGhhYmV0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuRGVsaXZlckNvbnRyYWN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kZWxpdmVyLWNvbnRyYWN0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVXBncmFkZUNvbG9ueSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdXBncmFkZS1jb2xvbnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5LZWVwU2FpbGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4ta2VlcC1zYWlsaW5nJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBodWRTaWx2ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNpbHZlcicpITtcbiAgcHJpdmF0ZSBodWRDYXJnbyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY2FyZ28nKSE7XG4gIHByaXZhdGUgaHVkUmlzayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcmlzaycpITtcbiAgcHJpdmF0ZSBodWRIdWxsQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1odWxsLWJhcicpITtcbiAgcHJpdmF0ZSBodWRIdWxsVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtaHVsbC10ZXh0JykhO1xuICBwcml2YXRlIGh1ZEFscGhhYmV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1hbHBoYWJldCcpITtcbiAgcHJpdmF0ZSBodWRXZWF0aGVyUGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd2VhdGhlci1waWxsJykhO1xuICBwcml2YXRlIGh1ZFdlYXRoZXJMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd2VhdGhlci1sYWJlbCcpITtcbiAgcHJpdmF0ZSBodWRXZWF0aGVyVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC13ZWF0aGVyLXZhbCcpITtcblxuICBwcml2YXRlIG9iakNhcnRoYWdlVGllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvYmotY2FydGhhZ2UtdGllcicpITtcbiAgcHJpdmF0ZSBvYmpCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29iai1ib2R5JykhO1xuICBwcml2YXRlIHJpdmFsQmFyTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncml2YWwtYmFyLWxhYmVsJykhO1xuICBwcml2YXRlIHJpdmFsQmFyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyaXZhbC1iYXItZmlsbCcpITtcbiAgcHJpdmF0ZSByaXZhbEJhcldyYXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncml2YWwtYmFyLXdyYXAnKSE7XG5cbiAgcHJpdmF0ZSByb3V0ZUJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyb3V0ZS1iYW5uZXInKSE7XG4gIHByaXZhdGUgcm91dGVCYW5uZXJUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyb3V0ZS1iYW5uZXItdGl0bGUnKSE7XG4gIHByaXZhdGUgcm91dGVCYW5uZXJTdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncm91dGUtYmFubmVyLXN1YicpITtcblxuICBwcml2YXRlIHBvcnROYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BvcnQtbmFtZScpITtcbiAgcHJpdmF0ZSBwb3J0RGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb3J0LWRlc2MnKSE7XG4gIHByaXZhdGUgcG9ydEhvbGRTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BvcnQtaG9sZC1zdW1tYXJ5JykhO1xuICBwcml2YXRlIG1hbmlmZXN0U3RhdHVzQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFuaWZlc3Qtc3RhdHVzLWJhZGdlJykhO1xuICBwcml2YXRlIGNsZWFyYW5jZVN0YXR1c1RleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2xlYXJhbmNlLXN0YXR1cy10ZXh0JykhO1xuICBwcml2YXRlIGNsZWFyYW5jZVNwZWVkVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjbGVhcmFuY2Utc3BlZWQtdGV4dCcpITtcbiAgcHJpdmF0ZSBjbGVhcmFuY2VGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NsZWFyYW5jZS1maWxsJykhO1xuICBwcml2YXRlIGFscGhhYmV0QWRvcHRSb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWxwaGFiZXQtYWRvcHQtcm93JykhO1xuICBwcml2YXRlIGFscGhhYmV0TWluaUJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbHBoYWJldC1taW5pLWJveCcpITtcbiAgcHJpdmF0ZSBhbHBoYWJldFByb21wdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbHBoYWJldC1wcm9tcHQnKSE7XG4gIHByaXZhdGUgYWxwaGFiZXRDaG9pY2VzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FscGhhYmV0LWNob2ljZXMnKSE7XG4gIHByaXZhdGUgbWFya2V0R3JpZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYXJrZXQtZ3JpZCcpITtcblxuICBwcml2YXRlIGNvbG9ueVNlY3Rpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29sb255LXNlY3Rpb24nKSE7XG4gIHByaXZhdGUgY29sb255VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29sb255LXRpdGxlJykhO1xuICBwcml2YXRlIGNvbG9ueVRpZXJCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb2xvbnktdGllci1iYWRnZScpITtcbiAgcHJpdmF0ZSBjb2xvbnlSZXFUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbG9ueS1yZXEtdGV4dCcpITtcblxuICBwcml2YXRlIGNvbnRyYWN0RGVsaXZlclNlY3Rpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udHJhY3QtZGVsaXZlci1zZWN0aW9uJykhO1xuICBwcml2YXRlIGNvbnRyYWN0UmV3YXJkQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udHJhY3QtcmV3YXJkLWJhZGdlJykhO1xuICBwcml2YXRlIGNvbnRyYWN0RGVsaXZlclRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udHJhY3QtZGVsaXZlci10ZXh0JykhO1xuXG4gIHByaXZhdGUgZW5kRW1ibGVtID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1lbWJsZW0nKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZFN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3ViJykhO1xuICBwcml2YXRlIGVuZFNpbHZlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc2lsdmVyJykhO1xuICBwcml2YXRlIGVuZEFscGhhYmV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1hbHBoYWJldCcpITtcbiAgcHJpdmF0ZSBlbmRDb250cmFjdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWNvbnRyYWN0cycpITtcbiAgcHJpdmF0ZSBlbmRUaWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aWVyJykhO1xuXG4gIHByaXZhdGUgY29udHJvbHNIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWNvbnRyb2xzLWhpbnQnKSE7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy51cGRhdGVEZXZpY2VDb3B5KCk7XG4gICAgdGhpcy5iaW5kRG9tRXZlbnRzKCk7XG4gICAgdGhpcy5iaW5kR2FtZUV2ZW50cygpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVEZXZpY2VDb3B5KCk6IHZvaWQge1xuICAgIGNvbnN0IGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgIGlmIChpc0NvYXJzZSkge1xuICAgICAgdGhpcy5jb250cm9sc0hpbnQudGV4dENvbnRlbnQgPVxuICAgICAgICAnVGFwIGFueXdoZXJlIG9uIHRoZSBzZWEgdG8gc3RlZXIgeW91ciBnYWxsZXkgXHUyMDIyIFRhcCBEb2NrIHdoZW4gbmVhciBhIGhhcmJvcic7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGFydEZyb21UaXRsZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50aXRsZU1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHJldHVybjtcbiAgICBpZiAodGhpcy5idG5TdGFydC5kaXNhYmxlZCkgcmV0dXJuO1xuICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGdhbWVBdWRpby5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnRpdGxlTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5vYmplY3RpdmVDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGdhbWVCdXMuZW1pdCgndWktc3RhcnQtZ2FtZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRG9tRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgIHRoaXMuc3RhcnRGcm9tVGl0bGUoKTtcbiAgICB9KTtcblxuICAgIC8vIE1vYmlsZS1mcmllbmRseTogdGFwcGluZyBhbnl3aGVyZSBvbiB0aGUgdGl0bGUgYmFja2Ryb3Agc3RhcnRzIHRoZSB2b3lhZ2VcbiAgICB0aGlzLnRpdGxlTW9kYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLnRpdGxlTW9kYWwpIHtcbiAgICAgICAgdGhpcy5zdGFydEZyb21UaXRsZSgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSBnYW1lQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Eb2NrLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBnYW1lQnVzLmVtaXQoJ3VpLW9wZW4tZG9jaycpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZVBvcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlUG9ydE1vZGFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlcGFpckh1bGwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICBnYW1lQnVzLmVtaXQoJ3VpLXJlcGFpci1odWxsJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blN0YXJ0QWxwaGFiZXQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmJlZ2luQWxwaGFiZXRNaW5pR2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5EZWxpdmVyQ29udHJhY3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5jbGVhcmFuY2VCdXN5KSByZXR1cm47XG4gICAgICB0aGlzLnJ1bkNsZWFyYW5jZUJhcignU2VhbGluZyBDb2xvbnkgQ29udHJhY3QuLi4nLCAoKSA9PiB7XG4gICAgICAgIGdhbWVCdXMuZW1pdCgndWktZGVsaXZlci1jb250cmFjdCcpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blVwZ3JhZGVDb2xvbnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5jbGVhcmFuY2VCdXN5KSByZXR1cm47XG4gICAgICB0aGlzLnJ1bkNsZWFyYW5jZUJhcignU2lnbmluZyBDYXJ0aGFnZSBDaGFydGVyLi4uJywgKCkgPT4ge1xuICAgICAgICBnYW1lQnVzLmVtaXQoJ3VpLXVwZ3JhZGUtY2FydGhhZ2UnKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBnYW1lQXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMub2JqZWN0aXZlQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGdhbWVCdXMuZW1pdCgndWktcmVzdGFydC1nYW1lJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bktlZXBTYWlsaW5nLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGdhbWVCdXMuZW1pdCgndWkta2VlcC1zYWlsaW5nJyk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoIXRoaXMudGl0bGVNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc3RhcnRGcm9tVGl0bGUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGUua2V5ID09PSAnRXNjYXBlJyAmJiAhdGhpcy5wb3J0TW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICBnYW1lQXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICAgIHRoaXMuY2xvc2VQb3J0TW9kYWwoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ20nKSB7XG4gICAgICAgIGNvbnN0IG11dGVkID0gZ2FtZUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kR2FtZUV2ZW50cygpOiB2b2lkIHtcbiAgICBnYW1lQnVzLm9uKCdzY2VuZS1yZWFkeScsICgpID0+IHtcbiAgICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuYnRuU3RhcnQudGV4dENvbnRlbnQgPSAnXHUyNkY1IFBsYXkgXHUyMDE0IFNldCBTYWlsJztcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IGdhbWVBdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIH0pO1xuXG4gICAgZ2FtZUJ1cy5vbignaHVkLXVwZGF0ZScsIChzbmFwc2hvdCkgPT4ge1xuICAgICAgdGhpcy5sYXN0U25hcHNob3QgPSBzbmFwc2hvdDtcbiAgICAgIHRoaXMucmVuZGVySHVkKHNuYXBzaG90KTtcbiAgICAgIGlmIChzbmFwc2hvdC5zY3JlZW4gPT09ICdwb3J0JyAmJiBzbmFwc2hvdC5hY3RpdmVQb3J0SWQpIHtcbiAgICAgICAgdGhpcy5yZW5kZXJQb3J0TW9kYWwoc25hcHNob3QpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZ2FtZUJ1cy5vbigncG9ydC1vcGVuZWQnLCAoKSA9PiB7XG4gICAgICB0aGlzLmFscGhhYmV0QWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLmFscGhhYmV0TWluaUJveC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLm9iamVjdGl2ZUNhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnBvcnRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGlmICh0aGlzLmxhc3RTbmFwc2hvdCkge1xuICAgICAgICB0aGlzLnJlbmRlclBvcnRNb2RhbCh0aGlzLmxhc3RTbmFwc2hvdCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBnYW1lQnVzLm9uKCdwb3J0LWNsb3NlZCcsICgpID0+IHtcbiAgICAgIHRoaXMucG9ydE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMub2JqZWN0aXZlQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuY2FuY2VsQ2xlYXJhbmNlKCk7XG4gICAgfSk7XG5cbiAgICBnYW1lQnVzLm9uKCdyb3V0ZS1iYW5uZXInLCAoeyB0aXRsZSwgc3VidGl0bGUgfSkgPT4ge1xuICAgICAgdGhpcy5zaG93Um91dGVCYW5uZXIodGl0bGUsIHN1YnRpdGxlKTtcbiAgICB9KTtcblxuICAgIGdhbWVCdXMub24oJ2dhbWUtZW5kZWQnLCAoeyB2aWN0b3J5LCBzbmFwc2hvdCB9KSA9PiB7XG4gICAgICB0aGlzLnBvcnRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmVuZEVtYmxlbS50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgICAgPyAnTWVkaXRlcnJhbmVhbiBNYXN0ZXInXG4gICAgICAgIDogJ0xvc3QgYXQgU2VhJztcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSB2aWN0b3J5XG4gICAgICAgID8gJ0NhcnRoYWdlIE1ldHJvcG9saXMgUmlzZXMhJ1xuICAgICAgICA6ICdDZWRhciBIdWxsIFNoYXR0ZXJlZCc7XG4gICAgICB0aGlzLmVuZFN1Yi50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgICAgPyAnWW91ciByb3lhbCBUeXJpYW4tcHVycGxlIHNhaWxzIHVuaXRlZCBUeXJlIGFuZCBDYXJ0aGFnZSwgc3ByZWFkaW5nIHRoZSAyMi1sZXR0ZXIgcGhvbmV0aWMgYWxwaGFiZXQgYWNyb3NzIHRoZSBNZWRpdGVycmFuZWFuISdcbiAgICAgICAgOiAnUmVlZnMsIGdhbGVzLCBvciByYWlkZXJzIGNsYWltZWQgeW91ciBtZXJjaGFudCBnYWxsZXkuIENoYXJ0IGEgc2FmZXIgY291cnNlIGFuZCBzZWVrIHNoZWx0ZXJlZCBjb3ZlcyBkdXJpbmcgc3Rvcm1zLic7XG4gICAgICB0aGlzLmVuZFNpbHZlci50ZXh0Q29udGVudCA9IGAke3NuYXBzaG90LnNpbHZlcn1gO1xuICAgICAgdGhpcy5lbmRBbHBoYWJldC50ZXh0Q29udGVudCA9IGAke3NuYXBzaG90LmFscGhhYmV0UG9ydHMubGVuZ3RofSAvICR7c25hcHNob3QudG90YWxQb3J0c31gO1xuICAgICAgdGhpcy5lbmRDb250cmFjdHMudGV4dENvbnRlbnQgPSBgJHtzbmFwc2hvdC5jb250cmFjdHNXb259YDtcbiAgICAgIHRoaXMuZW5kVGllci50ZXh0Q29udGVudCA9IGAke3NuYXBzaG90LmNhcnRoYWdlVGllcn0gLyAzYDtcbiAgICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICAgIHRoaXMuYnRuS2VlcFNhaWxpbmcuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmJ0bktlZXBTYWlsaW5nLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZVBvcnRNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmNhbmNlbENsZWFyYW5jZSgpO1xuICAgIHRoaXMucG9ydE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGdhbWVCdXMuZW1pdCgndWktY2xvc2UtcG9ydCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93Um91dGVCYW5uZXIodGl0bGU6IHN0cmluZywgc3VidGl0bGU6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMucm91dGVCYW5uZXJUaXRsZS50ZXh0Q29udGVudCA9IHRpdGxlO1xuICAgIHRoaXMucm91dGVCYW5uZXJTdWIudGV4dENvbnRlbnQgPSBzdWJ0aXRsZTtcbiAgICB0aGlzLnJvdXRlQmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLmJhbm5lclRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5iYW5uZXJUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy5iYW5uZXJUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5yb3V0ZUJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYmFubmVyVGltZW91dCA9IG51bGw7XG4gICAgfSwgNDIwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckh1ZChzOiBIdWRTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMuaHVkU2lsdmVyLnRleHRDb250ZW50ID0gYCR7cy5zaWx2ZXJ9YDtcbiAgICB0aGlzLmh1ZENhcmdvLnRleHRDb250ZW50ID0gYCR7cy5jYXJnb1dlaWdodH0gLyAke3MuY2FyZ29DYXBhY2l0eX1gO1xuXG4gICAgdGhpcy5odWRSaXNrLmNsYXNzTmFtZSA9ICdyaXNrLWJhZGdlJztcbiAgICBpZiAocy5waXJhY3lSaXNrID09PSAnbG93Jykge1xuICAgICAgdGhpcy5odWRSaXNrLmNsYXNzTGlzdC5hZGQoJ3Jpc2stbG93Jyk7XG4gICAgICB0aGlzLmh1ZFJpc2sudGV4dENvbnRlbnQgPSAnTG93IFJpc2snO1xuICAgIH0gZWxzZSBpZiAocy5waXJhY3lSaXNrID09PSAnbWVkJykge1xuICAgICAgdGhpcy5odWRSaXNrLmNsYXNzTGlzdC5hZGQoJ3Jpc2stbWVkJyk7XG4gICAgICB0aGlzLmh1ZFJpc2sudGV4dENvbnRlbnQgPSAnUGlyYXRlIFJpc2snO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmh1ZFJpc2suY2xhc3NMaXN0LmFkZCgncmlzay1oaWdoJyk7XG4gICAgICB0aGlzLmh1ZFJpc2sudGV4dENvbnRlbnQgPSAnSGlnaCBSaXNrISc7XG4gICAgfVxuXG4gICAgY29uc3QgaHVsbFBjdCA9IE1hdGgubWF4KDAsIE1hdGgucm91bmQoKHMuaHVsbCAvIHMubWF4SHVsbCkgKiAxMDApKTtcbiAgICB0aGlzLmh1ZEh1bGxUZXh0LnRleHRDb250ZW50ID0gYCR7aHVsbFBjdH0lYDtcbiAgICB0aGlzLmh1ZEh1bGxCYXIuc3R5bGUud2lkdGggPSBgJHtodWxsUGN0fSVgO1xuICAgIGlmIChodWxsUGN0ID4gNTUpIHtcbiAgICAgIHRoaXMuaHVkSHVsbEJhci5zdHlsZS5iYWNrZ3JvdW5kID0gJ2xpbmVhci1ncmFkaWVudCg5MGRlZywgIzNhOWI1ZiwgIzVlYzQ3YyknO1xuICAgIH0gZWxzZSBpZiAoaHVsbFBjdCA+IDI4KSB7XG4gICAgICB0aGlzLmh1ZEh1bGxCYXIuc3R5bGUuYmFja2dyb3VuZCA9ICdsaW5lYXItZ3JhZGllbnQoOTBkZWcsICNkOThjMjYsICNmMGI4NGEpJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWRIdWxsQmFyLnN0eWxlLmJhY2tncm91bmQgPSAnbGluZWFyLWdyYWRpZW50KDkwZGVnLCAjYjgyYjJiLCAjZTM1MjUyKSc7XG4gICAgfVxuXG4gICAgY29uc3QgYWxwaGFDb3VudCA9IHMuYWxwaGFiZXRQb3J0cy5sZW5ndGg7XG4gICAgdGhpcy5odWRBbHBoYWJldC50ZXh0Q29udGVudCA9XG4gICAgICBhbHBoYUNvdW50ID4gMCA/IGAke2FscGhhQ291bnR9LyR7cy50b3RhbFBvcnRzfSAoMlx1MDBENylgIDogYDAvJHtzLnRvdGFsUG9ydHN9IFBvcnRzYDtcblxuICAgIC8vIFdlYXRoZXIgcGlsbFxuICAgIHRoaXMuaHVkV2VhdGhlclBpbGwuY2xhc3NOYW1lID0gJ2h1ZC1waWxsIHdlYXRoZXItcGlsbCBpbnRlcmFjdGl2ZSc7XG4gICAgaWYgKHMud2VhdGhlciA9PT0gJ2NsZWFyJykge1xuICAgICAgdGhpcy5odWRXZWF0aGVyTGFiZWwudGV4dENvbnRlbnQgPSAnU2VhcyAmIFdpbmRzJztcbiAgICAgIHRoaXMuaHVkV2VhdGhlclZhbC50ZXh0Q29udGVudCA9ICdDbGVhciBCcmVlemUnO1xuICAgIH0gZWxzZSBpZiAocy53ZWF0aGVyID09PSAnZm9nJykge1xuICAgICAgdGhpcy5odWRXZWF0aGVyUGlsbC5jbGFzc0xpc3QuYWRkKCd3ZWF0aGVyLWZvZycpO1xuICAgICAgdGhpcy5odWRXZWF0aGVyTGFiZWwudGV4dENvbnRlbnQgPSAnXHUyQjUwIE5vcnRoIFN0YXIgQWN0aXZlJztcbiAgICAgIHRoaXMuaHVkV2VhdGhlclZhbC50ZXh0Q29udGVudCA9IGBIZWF2eSBGb2cgKCR7TWF0aC5jZWlsKHMud2VhdGhlclRpbWVyKX1zKWA7XG4gICAgfSBlbHNlIGlmIChzLndlYXRoZXIgPT09ICdnYWxlX3dhcm5pbmcnKSB7XG4gICAgICB0aGlzLmh1ZFdlYXRoZXJQaWxsLmNsYXNzTGlzdC5hZGQoJ3dlYXRoZXItd2FybicpO1xuICAgICAgdGhpcy5odWRXZWF0aGVyTGFiZWwudGV4dENvbnRlbnQgPSAnXHUyNkEwXHVGRTBGIEdhbGUgQXBwcm9hY2hpbmcnO1xuICAgICAgdGhpcy5odWRXZWF0aGVyVmFsLnRleHRDb250ZW50ID0gYFNlZWsgQ292ZSEgKCR7TWF0aC5jZWlsKHMud2VhdGhlclRpbWVyKX1zKWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaHVkV2VhdGhlclBpbGwuY2xhc3NMaXN0LmFkZCgnd2VhdGhlci1nYWxlJyk7XG4gICAgICB0aGlzLmh1ZFdlYXRoZXJMYWJlbC50ZXh0Q29udGVudCA9IHMuc2hlbHRlcmVkQXQgPyAnXHUyNjkzIFNoZWx0ZXJlZCcgOiAnXHUyNkM4XHVGRTBGIEhlYXZ5IEdhbGUhJztcbiAgICAgIHRoaXMuaHVkV2VhdGhlclZhbC50ZXh0Q29udGVudCA9IHMuc2hlbHRlcmVkQXRcbiAgICAgICAgPyBgU2FmZSBpbiAke3Muc2hlbHRlcmVkQXR9YFxuICAgICAgICA6IGBIdWxsIFRha2luZyBHYWxlcyAoJHtNYXRoLmNlaWwocy53ZWF0aGVyVGltZXIpfXMpYDtcbiAgICB9XG5cbiAgICAvLyBPYmplY3RpdmUgJiBSaXZhbCBDb250cmFjdCBjYXJkXG4gICAgY29uc3QgdGllck5hbWVzID0gWydTaXRlJywgJ1Bvc3QgKDEvMyknLCAnQ29sb255ICgyLzMpJywgJ01ldHJvcG9saXMgKDMvMyknXTtcbiAgICB0aGlzLm9iakNhcnRoYWdlVGllci50ZXh0Q29udGVudCA9IGBDYXJ0aGFnZTogJHt0aWVyTmFtZXNbTWF0aC5taW4oMywgcy5jYXJ0aGFnZVRpZXIpXX1gO1xuXG4gICAgaWYgKHMuYWN0aXZlQ29udHJhY3QpIHtcbiAgICAgIGNvbnN0IGMgPSBzLmFjdGl2ZUNvbnRyYWN0O1xuICAgICAgY29uc3QgZ29vZCA9IEdPT0RTW2MuZ29vZElkXTtcbiAgICAgIGNvbnN0IG93bmVkID0gcy5jYXJnb1tjLmdvb2RJZF07XG4gICAgICB0aGlzLm9iakJvZHkuaW5uZXJIVE1MID0gYERlbGl2ZXIgPHN0cm9uZz4ke2MucXVhbnRpdHl9ICR7Z29vZC5pY29ufSAke2dvb2QubmFtZX08L3N0cm9uZz4gdG8gPHN0cm9uZz4ke2MuZGVzdGluYXRpb25OYW1lfTwvc3Ryb25nPiBmb3IgPHN0cm9uZz4rJHtjLnJld2FyZFNpbHZlcn0gU2lsdmVyPC9zdHJvbmc+IChIYXZlOiAke293bmVkfS8ke2MucXVhbnRpdHl9KWA7XG4gICAgICB0aGlzLnJpdmFsQmFyV3JhcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGNvbnN0IHBjdCA9IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZChjLnJpdmFsUHJvZ3Jlc3MpKTtcbiAgICAgIHRoaXMucml2YWxCYXJMYWJlbC50ZXh0Q29udGVudCA9IGBSaXZhbCAke2Mucml2YWxOYW1lfTogJHtwY3R9JWA7XG4gICAgICB0aGlzLnJpdmFsQmFyRmlsbC5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5vYmpCb2R5LnRleHRDb250ZW50ID0gJ1NhaWwgd2VzdCB0byBDYXJ0aGFnZSB0byBmb3VuZCBhbmQgdXBncmFkZSB5b3VyIHRyYWRpbmcgcG9zdCEnO1xuICAgICAgdGhpcy5yaXZhbEJhcldyYXAuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gQm90dG9tIERvY2sgLyBTaGVsdGVyIGNvbnRyb2xzXG4gICAgaWYgKHMuc2hlbHRlcmVkQXQpIHtcbiAgICAgIHRoaXMuc2hlbHRlckJhZGdlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaGVsdGVyQmFkZ2UudGV4dENvbnRlbnQgPSBgXHUyNjkzIFNoZWx0ZXJlZDogJHtzLnNoZWx0ZXJlZEF0fWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2hlbHRlckJhZGdlLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIGlmIChzLm5lYXJieVBvcnRJZCAmJiBzLm5lYXJieVBvcnROYW1lICYmIHMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuYnRuRG9jay5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGNvbnN0IGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgICAgdGhpcy5idG5Eb2NrLnRleHRDb250ZW50ID0gaXNDb2Fyc2VcbiAgICAgICAgPyBgXHUyNjkzIERvY2sgYXQgJHtzLm5lYXJieVBvcnROYW1lfWBcbiAgICAgICAgOiBgXHUyNjkzIERvY2sgYXQgJHtzLm5lYXJieVBvcnROYW1lfSBbRV1gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJ0bkRvY2suY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQb3J0TW9kYWwoczogSHVkU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBwb3J0ID0gUE9SVFMuZmluZCgocCkgPT4gcC5pZCA9PT0gcy5hY3RpdmVQb3J0SWQpO1xuICAgIGlmICghcG9ydCkgcmV0dXJuO1xuXG4gICAgY29uc3QgaGFzQWxwaGFiZXQgPSBzLmFscGhhYmV0UG9ydHMuaW5jbHVkZXMocG9ydC5pZCk7XG5cbiAgICB0aGlzLnBvcnROYW1lLnRleHRDb250ZW50ID0gYCR7cG9ydC5uYW1lfSBIYXJib3JgO1xuICAgIHRoaXMucG9ydERlc2MudGV4dENvbnRlbnQgPSBwb3J0LmRlc2NyaXB0aW9uO1xuICAgIHRoaXMucG9ydEhvbGRTdW1tYXJ5LnRleHRDb250ZW50ID0gYEhvbGQ6ICR7cy5jYXJnb1dlaWdodH0vJHtzLmNhcmdvQ2FwYWNpdHl9IFx1MjAyMiBTaWx2ZXI6ICR7cy5zaWx2ZXJ9YDtcblxuICAgIC8vIE1hbmlmZXN0IHN0YXR1c1xuICAgIGlmIChoYXNBbHBoYWJldCkge1xuICAgICAgdGhpcy5tYW5pZmVzdFN0YXR1c0JhZGdlLmNsYXNzTmFtZSA9ICdtYW5pZmVzdC1iYWRnZSBtYW5pZmVzdC1waG9uZXRpYyc7XG4gICAgICB0aGlzLm1hbmlmZXN0U3RhdHVzQmFkZ2UudGV4dENvbnRlbnQgPSAnMjItTGV0dGVyIFBob25ldGljIEFscGhhYmV0ICgyXHUwMEQ3IFNwZWVkLCArMjUlIFNpbHZlciknO1xuICAgICAgdGhpcy5jbGVhcmFuY2VTcGVlZFRleHQudGV4dENvbnRlbnQgPSAnMC41NXMgLyBjbGVhcmFuY2UgKDJcdTAwRDcgRmFzdGVyISknO1xuICAgICAgdGhpcy5jbGVhcmFuY2VGaWxsLmNsYXNzTGlzdC5hZGQoJ3Bob25ldGljLWZhc3QnKTtcbiAgICAgIHRoaXMuYWxwaGFiZXRBZG9wdFJvdy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYWxwaGFiZXRNaW5pQm94LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1hbmlmZXN0U3RhdHVzQmFkZ2UuY2xhc3NOYW1lID0gJ21hbmlmZXN0LWJhZGdlIG1hbmlmZXN0LXBpY3R1cmUnO1xuICAgICAgdGhpcy5tYW5pZmVzdFN0YXR1c0JhZGdlLnRleHRDb250ZW50ID0gJ1BpY3R1cmUgU2NyaXB0ICgxXHUwMEQ3IFNsb3cgQ2xlYXJhbmNlKSc7XG4gICAgICB0aGlzLmNsZWFyYW5jZVNwZWVkVGV4dC50ZXh0Q29udGVudCA9ICcxLjI1cyAvIGNsZWFyYW5jZSc7XG4gICAgICB0aGlzLmNsZWFyYW5jZUZpbGwuY2xhc3NMaXN0LnJlbW92ZSgncGhvbmV0aWMtZmFzdCcpO1xuICAgICAgdGhpcy5hbHBoYWJldEFkb3B0Um93LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIENhcnRoYWdlIGZvdW5kaW5nIC8gdXBncmFkZSBjYXJkXG4gICAgaWYgKHBvcnQuaXNDYXJ0aGFnZSAmJiBzLmNhcnRoYWdlVGllciA8IENBUlRIQUdFX1RJRVJTLmxlbmd0aCkge1xuICAgICAgY29uc3QgbmV4dFRpZXIgPSBDQVJUSEFHRV9USUVSU1tzLmNhcnRoYWdlVGllcl07XG4gICAgICB0aGlzLmNvbG9ueVNlY3Rpb24uY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmNvbG9ueVRpdGxlLnRleHRDb250ZW50ID0gbmV4dFRpZXIudGl0bGU7XG4gICAgICB0aGlzLmNvbG9ueVRpZXJCYWRnZS50ZXh0Q29udGVudCA9IGBUaWVyICR7cy5jYXJ0aGFnZVRpZXJ9IC8gM2A7XG5cbiAgICAgIGNvbnN0IHJlcVBhcnRzOiBzdHJpbmdbXSA9IFtgJHtuZXh0VGllci5zaWx2ZXJDb3N0fSBTaWx2ZXJgXTtcbiAgICAgIGxldCBjYW5BZmZvcmQgPSBzLnNpbHZlciA+PSBuZXh0VGllci5zaWx2ZXJDb3N0O1xuICAgICAgZm9yIChjb25zdCBbZ2lkLCBxdHldIG9mIE9iamVjdC5lbnRyaWVzKG5leHRUaWVyLmNhcmdvUmVxKSkge1xuICAgICAgICBjb25zdCBnID0gR09PRFNbZ2lkIGFzIEdvb2RJZF07XG4gICAgICAgIGNvbnN0IGhhdmUgPSBzLmNhcmdvW2dpZCBhcyBHb29kSWRdO1xuICAgICAgICByZXFQYXJ0cy5wdXNoKGAke3F0eX0gJHtnLmljb259ICR7Zy5uYW1lfSAoSGF2ZSAke2hhdmV9KWApO1xuICAgICAgICBpZiAoaGF2ZSA8IChxdHkgPz8gMCkpIGNhbkFmZm9yZCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5jb2xvbnlSZXFUZXh0LnRleHRDb250ZW50ID0gYFJlcXVpcmVzOiAke3JlcVBhcnRzLmpvaW4oJyBcdTIwMjIgJyl9YDtcbiAgICAgIHRoaXMuYnRuVXBncmFkZUNvbG9ueS50ZXh0Q29udGVudCA9IG5leHRUaWVyLnRpdGxlO1xuICAgICAgdGhpcy5idG5VcGdyYWRlQ29sb255LmRpc2FibGVkID0gIWNhbkFmZm9yZCB8fCB0aGlzLmNsZWFyYW5jZUJ1c3k7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY29sb255U2VjdGlvbi5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgQ29udHJhY3QgZGVsaXZlcnkgY2hlY2tcbiAgICBjb25zdCBjID0gcy5hY3RpdmVDb250cmFjdDtcbiAgICBpZiAoYyAmJiBjLmRlc3RpbmF0aW9uUG9ydElkID09PSBwb3J0LmlkKSB7XG4gICAgICBjb25zdCBvd25lZCA9IHMuY2FyZ29bYy5nb29kSWRdO1xuICAgICAgY29uc3QgZ29vZCA9IEdPT0RTW2MuZ29vZElkXTtcbiAgICAgIGNvbnN0IGJvbnVzUmV3YXJkID0gaGFzQWxwaGFiZXQgPyBNYXRoLnJvdW5kKGMucmV3YXJkU2lsdmVyICogMS4yNSkgOiBjLnJld2FyZFNpbHZlcjtcbiAgICAgIHRoaXMuY29udHJhY3REZWxpdmVyU2VjdGlvbi5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuY29udHJhY3RSZXdhcmRCYWRnZS50ZXh0Q29udGVudCA9IGhhc0FscGhhYmV0XG4gICAgICAgID8gYCske2JvbnVzUmV3YXJkfSBTaWx2ZXIgKCsyNSUgQWxwaGFiZXQhKWBcbiAgICAgICAgOiBgKyR7Ym9udXNSZXdhcmR9IFNpbHZlcmA7XG4gICAgICB0aGlzLmNvbnRyYWN0RGVsaXZlclRleHQudGV4dENvbnRlbnQgPSBgRGVsaXZlciAke2MucXVhbnRpdHl9ICR7Z29vZC5pY29ufSAke2dvb2QubmFtZX0gYmVmb3JlICR7Yy5yaXZhbE5hbWV9IGFycml2ZXMhIChZb3UgaGF2ZSAke293bmVkfS8ke2MucXVhbnRpdHl9KWA7XG4gICAgICB0aGlzLmJ0bkRlbGl2ZXJDb250cmFjdC5kaXNhYmxlZCA9IG93bmVkIDwgYy5xdWFudGl0eSB8fCB0aGlzLmNsZWFyYW5jZUJ1c3k7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY29udHJhY3REZWxpdmVyU2VjdGlvbi5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBNYXJrZXQgZ3JpZFxuICAgIHRoaXMubWFya2V0R3JpZC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGdvb2Qgb2YgR09PRF9MSVNUKSB7XG4gICAgICBjb25zdCBiYXNlUG9ydFByaWNlID0gZ2V0UG9ydFByaWNlKHBvcnQsIGdvb2QuaWQpO1xuICAgICAgY29uc3QgYnV5UHJpY2UgPSBiYXNlUG9ydFByaWNlO1xuICAgICAgY29uc3Qgc2VsbFByaWNlID0gaGFzQWxwaGFiZXRcbiAgICAgICAgPyBNYXRoLnJvdW5kKGJhc2VQb3J0UHJpY2UgKiAxLjI1KVxuICAgICAgICA6IGJhc2VQb3J0UHJpY2U7XG4gICAgICBjb25zdCBvd25lZCA9IHMuY2FyZ29bZ29vZC5pZF07XG4gICAgICBjb25zdCBtdWx0ID0gcG9ydC5wcmljZU11bHRpcGxpZXJzW2dvb2QuaWRdO1xuICAgICAgY29uc3QgcHJpY2VIaW50ID0gbXVsdCA8PSAwLjgyID8gJ0NoZWFwIEhlcmUnIDogbXVsdCA+PSAxLjMgPyAnSGlnaCBEZW1hbmQhJyA6ICdGYWlyIFByaWNlJztcbiAgICAgIGNvbnN0IHByaWNlQ2xhc3MgPSBtdWx0IDw9IDAuODIgPyAncHJpY2UtbG93JyA6IG11bHQgPj0gMS4zID8gJ3ByaWNlLWhpZ2gnIDogJyc7XG5cbiAgICAgIGNvbnN0IGNhbkJ1eSA9XG4gICAgICAgICF0aGlzLmNsZWFyYW5jZUJ1c3kgJiZcbiAgICAgICAgcy5zaWx2ZXIgPj0gYnV5UHJpY2UgJiZcbiAgICAgICAgcy5jYXJnb1dlaWdodCArIGdvb2Qud2VpZ2h0IDw9IHMuY2FyZ29DYXBhY2l0eTtcbiAgICAgIGNvbnN0IGNhblNlbGwgPSAhdGhpcy5jbGVhcmFuY2VCdXN5ICYmIG93bmVkID4gMDtcblxuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuY2xhc3NOYW1lID0gJ2dvb2Qtcm93JztcbiAgICAgIHJvdy5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImdvb2QtbmFtZVwiPiR7Z29vZC5pY29ufSAke2dvb2QubmFtZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ29vZC1tZXRhXCI+V2VpZ2h0ICR7Z29vZC53ZWlnaHR9IFx1MjAyMiAke3ByaWNlSGludH08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwcmljZS10YWcgJHtwcmljZUNsYXNzfVwiPlxuICAgICAgICAgIEJ1eSAke2J1eVByaWNlfSAvIFNlbGwgJHtzZWxsUHJpY2V9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ29vZC1vd25lZC1jb2xcIiBzdHlsZT1cImZvbnQtc2l6ZTogMTNweDsgZm9udC13ZWlnaHQ6IDcwMDtcIj5cbiAgICAgICAgICBIb2xkOiAke293bmVkfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRyYWRlLWJ0bnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwidHJhZGUtYnRuIGJ1eS1idG5cIiAke2NhbkJ1eSA/ICcnIDogJ2Rpc2FibGVkJ30+QnV5PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInRyYWRlLWJ0biBzZWxsLWJ0blwiICR7Y2FuU2VsbCA/ICcnIDogJ2Rpc2FibGVkJ30+U2VsbDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG5cbiAgICAgIGNvbnN0IGJ1eUJ0biA9IHJvdy5xdWVyeVNlbGVjdG9yKCcuYnV5LWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgICAgY29uc3Qgc2VsbEJ0biA9IHJvdy5xdWVyeVNlbGVjdG9yKCcuc2VsbC1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICAgIGJ1eUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuY2xlYXJhbmNlQnVzeSkgcmV0dXJuO1xuICAgICAgICB0aGlzLnJ1bkNsZWFyYW5jZUJhcihgTG9hZGluZyAke2dvb2QubmFtZX0uLi5gLCAoKSA9PiB7XG4gICAgICAgICAgZ2FtZUJ1cy5lbWl0KCd1aS10cmFkZScsIHsgcG9ydElkOiBwb3J0LmlkLCBnb29kSWQ6IGdvb2QuaWQsIGFjdGlvbjogJ2J1eScgfSk7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICBzZWxsQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5jbGVhcmFuY2VCdXN5KSByZXR1cm47XG4gICAgICAgIHRoaXMucnVuQ2xlYXJhbmNlQmFyKGBDbGVhcmluZyAke2dvb2QubmFtZX0gTWFuaWZlc3QuLi5gLCAoKSA9PiB7XG4gICAgICAgICAgZ2FtZUJ1cy5lbWl0KCd1aS10cmFkZScsIHsgcG9ydElkOiBwb3J0LmlkLCBnb29kSWQ6IGdvb2QuaWQsIGFjdGlvbjogJ3NlbGwnIH0pO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLm1hcmtldEdyaWQuYXBwZW5kQ2hpbGQocm93KTtcbiAgICB9XG5cbiAgICAvLyBSZXBhaXIgYnV0dG9uXG4gICAgY29uc3QgbWlzc2luZ0h1bGwgPSBzLm1heEh1bGwgLSBzLmh1bGw7XG4gICAgY29uc3QgcmVwYWlyQ29zdCA9IE1hdGgubWF4KDE1LCBNYXRoLnJvdW5kKG1pc3NpbmdIdWxsICogMC42KSk7XG4gICAgaWYgKG1pc3NpbmdIdWxsIDw9IDEpIHtcbiAgICAgIHRoaXMuYnRuUmVwYWlySHVsbC50ZXh0Q29udGVudCA9ICdcdTI3MTMgQ2VkYXIgSHVsbCBJbnRhY3QnO1xuICAgICAgdGhpcy5idG5SZXBhaXJIdWxsLmRpc2FibGVkID0gdHJ1ZTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5idG5SZXBhaXJIdWxsLnRleHRDb250ZW50ID0gYFx1RDgzRFx1REQyOCBSZXBhaXIgSHVsbCAoJHtyZXBhaXJDb3N0fSBTaWx2ZXIpYDtcbiAgICAgIHRoaXMuYnRuUmVwYWlySHVsbC5kaXNhYmxlZCA9IHMuc2lsdmVyIDwgcmVwYWlyQ29zdDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJ1bkNsZWFyYW5jZUJhcihsYWJlbDogc3RyaW5nLCBvbkRvbmU6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5sYXN0U25hcHNob3Q7XG4gICAgY29uc3QgcG9ydElkID0gcz8uYWN0aXZlUG9ydElkO1xuICAgIGNvbnN0IGhhc0FscGhhYmV0ID0gQm9vbGVhbihwb3J0SWQgJiYgcz8uYWxwaGFiZXRQb3J0cy5pbmNsdWRlcyhwb3J0SWQpKTtcbiAgICBjb25zdCBkdXJhdGlvbk1zID0gaGFzQWxwaGFiZXQgPyA0ODAgOiAxMTUwO1xuXG4gICAgdGhpcy5jbGVhcmFuY2VCdXN5ID0gdHJ1ZTtcbiAgICB0aGlzLmNsZWFyYW5jZVN0YXR1c1RleHQudGV4dENvbnRlbnQgPSBoYXNBbHBoYWJldFxuICAgICAgPyBgXHUyNkExICR7bGFiZWx9ICgyXHUwMEQ3IFBob25ldGljIFNwZWVkKWBcbiAgICAgIDogYFx1RDgzRFx1REMyMiAke2xhYmVsfSAoU2xvdyBQaWN0dXJlIFNjcmlwdClgO1xuICAgIHRoaXMuY2xlYXJhbmNlRmlsbC5zdHlsZS53aWR0aCA9ICcwJSc7XG4gICAgaWYgKHMpIHRoaXMucmVuZGVyUG9ydE1vZGFsKHMpO1xuXG4gICAgY29uc3Qgc3RhcnQgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBjb25zdCB0aWNrID0gKCkgPT4ge1xuICAgICAgY29uc3QgZWxhcHNlZCA9IHBlcmZvcm1hbmNlLm5vdygpIC0gc3RhcnQ7XG4gICAgICBjb25zdCBwY3QgPSBNYXRoLm1pbigxMDAsIChlbGFwc2VkIC8gZHVyYXRpb25NcykgKiAxMDApO1xuICAgICAgdGhpcy5jbGVhcmFuY2VGaWxsLnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuICAgICAgaWYgKGVsYXBzZWQgPj0gZHVyYXRpb25Ncykge1xuICAgICAgICB0aGlzLmNsZWFyYW5jZUJ1c3kgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5jbGVhcmFuY2VUaW1lciA9IG51bGw7XG4gICAgICAgIHRoaXMuY2xlYXJhbmNlU3RhdHVzVGV4dC50ZXh0Q29udGVudCA9ICdIYXJib3IgU2NyaWJlIFJlYWR5JztcbiAgICAgICAgdGhpcy5jbGVhcmFuY2VGaWxsLnN0eWxlLndpZHRoID0gJzAlJztcbiAgICAgICAgb25Eb25lKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmNsZWFyYW5jZVRpbWVyID0gd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcbiAgICAgIH1cbiAgICB9O1xuICAgIHRoaXMuY2xlYXJhbmNlVGltZXIgPSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICB9XG5cbiAgcHJpdmF0ZSBjYW5jZWxDbGVhcmFuY2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY2xlYXJhbmNlVGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jYW5jZWxBbmltYXRpb25GcmFtZSh0aGlzLmNsZWFyYW5jZVRpbWVyKTtcbiAgICAgIHRoaXMuY2xlYXJhbmNlVGltZXIgPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLmNsZWFyYW5jZUJ1c3kgPSBmYWxzZTtcbiAgICB0aGlzLmNsZWFyYW5jZUZpbGwuc3R5bGUud2lkdGggPSAnMCUnO1xuICAgIHRoaXMuY2xlYXJhbmNlU3RhdHVzVGV4dC50ZXh0Q29udGVudCA9ICdIYXJib3IgU2NyaWJlIFJlYWR5JztcbiAgfVxuXG4gIHByaXZhdGUgYmVnaW5BbHBoYWJldE1pbmlHYW1lKCk6IHZvaWQge1xuICAgIGNvbnN0IHBvb2wgPSBbLi4uUEhPRU5JQ0lBTl9MRVRURVJTXTtcbiAgICB0aGlzLmFscGhhYmV0VGFyZ2V0cyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCBpZHggPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwb29sLmxlbmd0aCk7XG4gICAgICB0aGlzLmFscGhhYmV0VGFyZ2V0cy5wdXNoKHBvb2wuc3BsaWNlKGlkeCwgMSlbMF0pO1xuICAgIH1cbiAgICB0aGlzLmFscGhhYmV0QWN0aXZlID0gdHJ1ZTtcbiAgICB0aGlzLmFscGhhYmV0U3RlcCA9IDA7XG4gICAgdGhpcy5hbHBoYWJldE1pbmlCb3guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5yZW5kZXJBbHBoYWJldFN0ZXAoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWxwaGFiZXRTdGVwKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hbHBoYWJldEFjdGl2ZSkgcmV0dXJuO1xuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuYWxwaGFiZXRUYXJnZXRzW3RoaXMuYWxwaGFiZXRTdGVwXTtcbiAgICB0aGlzLmFscGhhYmV0UHJvbXB0LnRleHRDb250ZW50ID0gYEluc2NyaWJlIExldHRlciAke3RoaXMuYWxwaGFiZXRTdGVwICsgMX0vMyBcdTIwMTQgU2VsZWN0IHRoZSBQaG9lbmljaWFuIGxldHRlciBmb3IgXCIke3RhcmdldC5zb3VuZH1cIiAoJHt0YXJnZXQubmFtZX0pOmA7XG5cbiAgICBjb25zdCBkaXN0cmFjdG9ycyA9IFBIT0VOSUNJQU5fTEVUVEVSUy5maWx0ZXIoKGwpID0+IGwubmFtZSAhPT0gdGFyZ2V0Lm5hbWUpXG4gICAgICAuc29ydCgoKSA9PiBNYXRoLnJhbmRvbSgpIC0gMC41KVxuICAgICAgLnNsaWNlKDAsIDIpO1xuICAgIGNvbnN0IGNob2ljZXMgPSBbdGFyZ2V0LCAuLi5kaXN0cmFjdG9yc10uc29ydCgoKSA9PiBNYXRoLnJhbmRvbSgpIC0gMC41KTtcblxuICAgIHRoaXMuYWxwaGFiZXRDaG9pY2VzLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgY2hvaWNlIG9mIGNob2ljZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdnbHlwaC1idG4nO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImdseXBoLXN5bWJvbFwiPiR7Y2hvaWNlLmdseXBofTwvc3Bhbj4gPHNwYW4+JHtjaG9pY2UubmFtZX0gKCR7Y2hvaWNlLnNvdW5kfSk8L3NwYW4+YDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgaWYgKGNob2ljZS5uYW1lID09PSB0YXJnZXQubmFtZSkge1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5QWxwaGFiZXQoKTtcbiAgICAgICAgICB0aGlzLmFscGhhYmV0U3RlcCsrO1xuICAgICAgICAgIGlmICh0aGlzLmFscGhhYmV0U3RlcCA+PSB0aGlzLmFscGhhYmV0VGFyZ2V0cy5sZW5ndGgpIHtcbiAgICAgICAgICAgIHRoaXMuYWxwaGFiZXRBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMuYWxwaGFiZXRNaW5pQm94LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICAgICAgaWYgKHRoaXMubGFzdFNuYXBzaG90Py5hY3RpdmVQb3J0SWQpIHtcbiAgICAgICAgICAgICAgZ2FtZUJ1cy5lbWl0KCd1aS1hZG9wdC1hbHBoYWJldCcsIHRoaXMubGFzdFNuYXBzaG90LmFjdGl2ZVBvcnRJZCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMucmVuZGVyQWxwaGFiZXRTdGVwKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5RGFtYWdlKCk7XG4gICAgICAgICAgYnRuLnN0eWxlLmJvcmRlckNvbG9yID0gJyNiODJiMmInO1xuICAgICAgICAgIGJ0bi5zdHlsZS5iYWNrZ3JvdW5kID0gJyNmY2UyZTInO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIHRoaXMuYWxwaGFiZXRDaG9pY2VzLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIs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
