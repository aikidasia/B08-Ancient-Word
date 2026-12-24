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

  // ../tmp/pf-build-phaser-shim-MV5qyu/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-MV5qyu/phaser-global-shim.cjs"(exports, module) {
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

  // src/data.ts
  var MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  var MONTH_DURATION_SEC = 10.5;
  function getSeasonForMonth(monthIndex) {
    if (monthIndex >= 3 && monthIndex <= 8) return "sw_monsoon";
    if (monthIndex === 10 || monthIndex === 11 || monthIndex === 0 || monthIndex === 1) {
      return "ne_monsoon";
    }
    return "doldrums";
  }
  function getSeasonMeta(season) {
    switch (season) {
      case "sw_monsoon":
        return {
          label: "SW Monsoon \u2197",
          shortArrow: "\u2197",
          badgeClass: "sw",
          hint: "Winds blow NE \u2014 Sail to Arabia, India & China; arrivals from Sofala",
          windAngleRad: -Math.PI / 4
          // up-right (NE)
        };
      case "ne_monsoon":
        return {
          label: "NE Monsoon \u2199",
          shortArrow: "\u2199",
          badgeClass: "ne",
          hint: "Winds blow SW \u2014 Arrivals from Arabia, India & China; sail to Sofala",
          windAngleRad: 3 * Math.PI / 4
          // down-left (SW)
        };
      case "doldrums":
        return {
          label: "Doldrums \u27F3",
          shortArrow: "\u27F3",
          badgeClass: "doldrums",
          hint: "Shifting calm winds \u2014 Stockpile goods & hold departures until monsoon returns",
          windAngleRad: 0
        };
    }
  }
  function evaluateWind(season, lane, direction) {
    if (season === "doldrums") return "doldrums";
    const sailingToward = direction === "depart" ? lane : lane === "ne" ? "sw" : "ne";
    const windBlowsToward = season === "sw_monsoon" ? "ne" : "sw";
    return sailingToward === windBlowsToward ? "favorable" : "opposing";
  }
  var GOODS = {
    ivory: {
      id: "ivory",
      name: "Ivory",
      icon: "\u{1F418}",
      baseValue: 48,
      perishableRate: 0,
      origin: "south"
    },
    gold: {
      id: "gold",
      name: "Gold",
      icon: "\u{1FA99}",
      baseValue: 64,
      perishableRate: 0,
      origin: "south"
    },
    spices: {
      id: "spices",
      name: "Spices",
      icon: "\u{1F336}\uFE0F",
      baseValue: 56,
      perishableRate: 24,
      // spoils in ~4 months!
      origin: "north"
    },
    textiles: {
      id: "textiles",
      name: "Textiles",
      icon: "\u{1F9F5}",
      baseValue: 44,
      perishableRate: 14,
      // damp-sensitive (~7 months)
      origin: "north"
    },
    porcelain: {
      id: "porcelain",
      name: "Porcelain",
      icon: "\u{1F3FA}",
      baseValue: 60,
      perishableRate: 0,
      origin: "north"
    }
  };
  var GOOD_ORDER = ["ivory", "gold", "spices", "textiles", "porcelain"];
  var PARTNERS = {
    arabia: {
      id: "arabia",
      name: "Oman & Aden",
      regionLabel: "Arabian Sea (NE)",
      lane: "ne",
      dhowTexture: "dhow_arabian",
      brings: ["textiles", "spices"],
      wants: ["ivory", "gold"],
      sailAccent: 15108654
    },
    india: {
      id: "india",
      name: "Calicut & Gujarat",
      regionLabel: "Malabar Coast (NE)",
      lane: "ne",
      dhowTexture: "dhow_eastern",
      brings: ["spices", "textiles"],
      wants: ["gold", "ivory"],
      sailAccent: 3894455
    },
    china: {
      id: "china",
      name: "Quanzhou Merchants",
      regionLabel: "Eastern Sea (NE)",
      lane: "ne",
      dhowTexture: "dhow_eastern",
      brings: ["porcelain", "spices"],
      wants: ["ivory", "gold"],
      sailAccent: 2774157
    },
    sofala: {
      id: "sofala",
      name: "Sofala & Mombasa",
      regionLabel: "Swahili South (SW)",
      lane: "sw",
      dhowTexture: "dhow_merchant",
      brings: ["ivory", "gold"],
      wants: ["textiles", "porcelain", "spices"],
      sailAccent: 16049086
    }
  };
  var WAREHOUSE_UPGRADES = [
    { level: 1, capacity: 12, cost: 0 },
    { level: 2, capacity: 20, cost: 140 },
    { level: 3, capacity: 30, cost: 240 },
    { level: 4, capacity: 44, cost: 380 }
  ];
  var SHIP_NAMES = {
    arabia: ["Al-Bahr Star", "Muscat Dawn", "Saffron Crescent", "Aden Breeze"],
    india: ["Malabar Pearl", "Clove Runner", "Gujarat Sun", "Monsoon Crown"],
    china: ["Celadon Wave", "Jade Horizon", "Eastern Lantern", "Porcelain Wing"],
    sofala: ["Kilwa Pride", "Zambezi Gold", "Coral Horizon", "Swahili Swift"]
  };
  var CAPTAIN_NAMES = [
    "Capt. Rashid",
    "Capt. Halima",
    "Capt. Tariq",
    "Capt. Devraj",
    "Capt. Juma",
    "Capt. Lin Wei",
    "Capt. Amina",
    "Capt. Suleiman"
  ];
  var BERTH_LAYOUT = [
    { pierX: 356, pierY: 205, dockX: 468, dockY: 205, label: "Berth I" },
    { pierX: 356, pierY: 325, dockX: 468, dockY: 325, label: "Berth II" },
    { pierX: 356, pierY: 445, dockX: 468, dockY: 445, label: "Berth III" },
    { pierX: 356, pierY: 565, dockX: 468, dockY: 565, label: "Berth IV" }
  ];
  var FORT_POS = { x: 148, y: 245 };
  var WAREHOUSE_POS = { x: 158, y: 478 };
  var WORLD_W = 1280;
  var WORLD_H = 720;

  // src/scenes/HarborScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var HarborScene = class extends import_phaser.default.Scene {
    sim;
    ui;
    seaTile;
    landTile;
    seawallGfx;
    windGfx;
    wakeGfx;
    vaneContainer;
    vaneArrow;
    vaneCurrentAngle = -Math.PI / 4;
    warehouseLabel;
    dhowVisuals = /* @__PURE__ */ new Map();
    ribbons = [];
    floatingCrates = [];
    elapsed = 0;
    onResizeBound;
    onDamageBound;
    constructor() {
      super({ key: "HarborScene" });
    }
    bindContext(sim, ui) {
      this.sim = sim;
      this.ui = ui;
    }
    preload() {
      this.load.image("sea_tile", "assets/backgrounds/sea_tile.png");
      this.load.image("coral_ground", "assets/backgrounds/coral_ground_tile.png");
      this.load.image("coral_fort", "assets/sprites/coral_fort.png");
      this.load.image("warehouse", "assets/sprites/warehouse.png");
      this.load.image("pier", "assets/sprites/pier.png");
      this.load.image("dhow_merchant", "assets/sprites/dhow_merchant.png");
      this.load.image("dhow_arabian", "assets/sprites/dhow_arabian.png");
      this.load.image("dhow_eastern", "assets/sprites/dhow_eastern.png");
    }
    create() {
      this.dhowVisuals.clear();
      this.floatingCrates = [];
      this.elapsed = 0;
      this.seaTile = this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W + 400, WORLD_H + 400, "sea_tile").setTileScale(0.42, 0.42).setDepth(0);
      this.landTile = this.add.tileSprite(155, WORLD_H / 2, 340, WORLD_H + 300, "coral_ground").setTileScale(0.32, 0.32).setDepth(2);
      this.seawallGfx = this.add.graphics().setDepth(3);
      this.drawSeawall(0);
      const fort = this.add.image(FORT_POS.x, FORT_POS.y, "coral_fort").setScale(0.46).setDepth(6);
      fort.setInteractive({ useHandCursor: true });
      fort.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        const meta = getSeasonMeta(this.sim.getCurrentSeason());
        this.ui.pushToast(`Fort Wind Vane: ${meta.label} \u2014 ${meta.hint}`, "good");
      });
      this.createFortWindVane();
      const wh = this.add.image(WAREHOUSE_POS.x, WAREHOUSE_POS.y, "warehouse").setScale(0.56).setDepth(6);
      wh.setInteractive({ useHandCursor: true });
      wh.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        this.sim.upgradeWarehouse();
      });
      this.warehouseLabel = this.add.text(WAREHOUSE_POS.x, WAREHOUSE_POS.y + 84, "Warehouse Lv.1", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#f6ead4",
        backgroundColor: "rgba(34, 24, 18, 0.82)",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5).setDepth(8);
      BERTH_LAYOUT.forEach((b, idx) => {
        this.add.image(b.pierX, b.pierY, "pier").setScale(0.42).setDepth(5);
        this.add.text(b.pierX - 58, b.pierY, b.label, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#f6ead4",
          backgroundColor: "rgba(34, 24, 18, 0.72)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5).setDepth(7);
        const berthHit = this.add.rectangle(b.dockX, b.dockY, 130, 68, 15776075, 0.04).setStrokeStyle(1, 15776075, 0.22).setDepth(4);
        berthHit.setInteractive({ useHandCursor: true });
        berthHit.on("pointerdown", () => {
          const docked = this.sim.dhows.find((d) => d.berthIndex === idx);
          if (docked) this.ui.selectDhow(docked.id);
        });
      });
      this.add.text(WORLD_W - 155, 118, "\u2197 Arabia, India & China\n   (Sail on SW Monsoon \u2197)", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#dffcf8",
        backgroundColor: "rgba(19, 64, 72, 0.72)",
        padding: { x: 8, y: 5 }
      }).setOrigin(0.5).setDepth(7);
      this.add.text(WORLD_W - 155, WORLD_H - 118, "\u2199 Sofala & South Coast\n   (Sail on NE Monsoon \u2199)", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffefc7",
        backgroundColor: "rgba(42, 30, 20, 0.72)",
        padding: { x: 8, y: 5 }
      }).setOrigin(0.5).setDepth(7);
      this.wakeGfx = this.add.graphics().setDepth(8);
      this.windGfx = this.add.graphics().setDepth(16);
      this.initWindRibbons();
      this.input.on("pointerdown", (_ptr, currentlyOver) => {
        if (currentlyOver.length === 0 && this.sim.selectedDhowId) {
          this.ui.selectDhow(null);
        }
      });
      this.onDamageBound = (payload) => {
        const vis = this.dhowVisuals.get(payload.dhowId);
        if (vis) {
          vis.sprite.setTint(16729139).setTintMode(import_phaser.default.TintModes.FILL);
          this.time.delayedCall(380, () => {
            if (vis.sprite.active) {
              vis.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
            }
          });
        }
        if (payload.good) {
          const icon = this.add.text(payload.x, payload.y, `${GOODS[payload.good].icon} -1`, {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "18px",
            fontStyle: "bold",
            color: "#ffd2c8",
            stroke: "#2c120d",
            strokeThickness: 4
          }).setOrigin(0.5).setDepth(20);
          this.floatingCrates.push({ gfx: icon, vx: -14, vy: -28, life: 1.9 });
        }
      };
      this.sim.on("dhow-damaged", this.onDamageBound);
      this.onResizeBound = () => this.updateCameraLayout();
      this.updateCameraLayout();
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.onResizeBound);
        this.sim.off("dhow-damaged", this.onDamageBound);
      });
      this.ui.setReadyToStart();
    }
    createFortWindVane() {
      this.vaneContainer = this.add.container(FORT_POS.x, FORT_POS.y - 4).setDepth(12);
      const ring = this.add.graphics();
      ring.fillStyle(2299664, 0.85);
      ring.fillCircle(0, 0, 26);
      ring.lineStyle(2.5, 15776075, 1);
      ring.strokeCircle(0, 0, 26);
      this.vaneContainer.add(ring);
      const nLabel = this.add.text(0, -18, "N", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#ffe4a3"
      }).setOrigin(0.5);
      this.vaneContainer.add(nLabel);
      this.vaneArrow = this.add.graphics();
      this.vaneArrow.fillStyle(16107612, 1);
      this.vaneArrow.lineStyle(1.5, 3809808, 1);
      this.vaneArrow.beginPath();
      this.vaneArrow.moveTo(19, 0);
      this.vaneArrow.lineTo(-4, -7);
      this.vaneArrow.lineTo(-1, 0);
      this.vaneArrow.lineTo(-4, 7);
      this.vaneArrow.closePath();
      this.vaneArrow.fillPath();
      this.vaneArrow.strokePath();
      this.vaneArrow.lineStyle(2.5, 16107612, 1);
      this.vaneArrow.lineBetween(-15, 0, 6, 0);
      this.vaneContainer.add(this.vaneArrow);
      this.add.text(FORT_POS.x, FORT_POS.y + 102, "Kilwa Fort & Vane", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#f6ead4",
        backgroundColor: "rgba(34, 24, 18, 0.82)",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5).setDepth(8);
    }
    drawSeawall(time) {
      const g = this.seawallGfx;
      g.clear();
      g.fillStyle(11898211, 1);
      g.fillRect(312, -120, 16, WORLD_H + 240);
      g.fillStyle(8150078, 1);
      g.fillRect(326, -120, 5, WORLD_H + 240);
      g.lineStyle(3, 14679288, 0.48);
      g.beginPath();
      for (let y = -40; y <= WORLD_H + 40; y += 22) {
        const waveX = 334 + Math.sin(time * 2.4 + y * 0.04) * 3.5;
        if (y === -40) g.moveTo(waveX, y);
        else g.lineTo(waveX, y);
      }
      g.strokePath();
    }
    initWindRibbons() {
      this.ribbons = [];
      for (let i = 0; i < 20; i++) {
        this.ribbons.push({
          x: 360 + Math.random() * (WORLD_W - 360),
          y: 60 + Math.random() * (WORLD_H - 120),
          length: 65 + Math.random() * 55,
          phase: Math.random() * Math.PI * 2,
          speed: 72 + Math.random() * 48,
          alpha: 0.25 + Math.random() * 0.3
        });
      }
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const zoom = Math.min(vw / WORLD_W, vh / WORLD_H);
      cam.setZoom(Math.max(0.45, zoom));
      cam.centerOn(WORLD_W / 2, WORLD_H / 2);
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.05);
      this.elapsed += dt;
      this.sim.step(dt);
      const season = this.sim.getCurrentSeason();
      const meta = getSeasonMeta(season);
      const driftSpeed = season === "doldrums" ? 6 : 22;
      const driftAngle = season === "doldrums" ? this.elapsed * 0.25 : meta.windAngleRad;
      this.seaTile.tilePositionX -= Math.cos(driftAngle) * driftSpeed * dt;
      this.seaTile.tilePositionY -= Math.sin(driftAngle) * driftSpeed * dt;
      this.drawSeawall(this.elapsed);
      const targetVane = season === "doldrums" ? Math.sin(this.elapsed * 1.4) * 1.4 : meta.windAngleRad;
      this.vaneCurrentAngle = import_phaser.default.Math.Angle.RotateTo(
        this.vaneCurrentAngle,
        targetVane,
        dt * 2.6
      );
      this.vaneArrow.setRotation(this.vaneCurrentAngle);
      this.warehouseLabel.setText(
        `Warehouse Lv.${this.sim.stats.warehouseLevel} (${this.sim.warehouse.length}/${this.sim.stats.warehouseCapacity})`
      );
      this.syncDhows(dt);
      this.drawWindRibbons(dt, season, meta.windAngleRad);
      for (let i = this.floatingCrates.length - 1; i >= 0; i--) {
        const fc = this.floatingCrates[i];
        fc.life -= dt;
        fc.gfx.x += fc.vx * dt;
        fc.gfx.y += fc.vy * dt;
        fc.gfx.setAlpha(Math.max(0, Math.min(1, fc.life)));
        if (fc.life <= 0) {
          fc.gfx.destroy();
          this.floatingCrates.splice(i, 1);
        }
      }
    }
    syncDhows(_dt) {
      const activeIds = new Set(this.sim.dhows.map((d) => d.id));
      for (const [id, vis] of this.dhowVisuals.entries()) {
        if (!activeIds.has(id)) {
          vis.container.destroy();
          this.dhowVisuals.delete(id);
        }
      }
      this.wakeGfx.clear();
      for (const dhow of this.sim.dhows) {
        let vis = this.dhowVisuals.get(dhow.id);
        if (!vis) {
          vis = this.createDhowVisual(dhow);
          this.dhowVisuals.set(dhow.id, vis);
        }
        const bob = Math.sin(this.elapsed * 2.6 + vis.bobOffset) * 2.2;
        vis.container.setPosition(dhow.x, dhow.y + bob);
        vis.sprite.setRotation(dhow.angle);
        const isSelected = this.sim.selectedDhowId === dhow.id;
        vis.selectRing.setVisible(isSelected);
        if (isSelected) {
          vis.selectRing.setScale(1 + Math.sin(this.elapsed * 5) * 0.05);
        }
        const badgeInfo = this.getDhowBadge(dhow);
        if (badgeInfo) {
          vis.badgeBg.setVisible(true);
          vis.badgeText.setVisible(true);
          vis.badgeText.setText(badgeInfo.text);
          vis.badgeBg.setFillStyle(badgeInfo.bg, 0.92);
          vis.badgeBg.setSize(Math.max(76, vis.badgeText.width + 14), 22);
        } else {
          vis.badgeBg.setVisible(false);
          vis.badgeText.setVisible(false);
        }
        if (dhow.phase === "approaching" || dhow.phase === "departing") {
          const backX = dhow.x - Math.cos(dhow.angle) * 46;
          const backY = dhow.y - Math.sin(dhow.angle) * 46;
          const perpX = -Math.sin(dhow.angle);
          const perpY = Math.cos(dhow.angle);
          this.wakeGfx.lineStyle(2.5, 15269885, 0.45);
          this.wakeGfx.lineBetween(
            backX + perpX * 8,
            backY + perpY * 8,
            backX - Math.cos(dhow.angle) * 34 + perpX * 18,
            backY - Math.sin(dhow.angle) * 34 + perpY * 18
          );
          this.wakeGfx.lineBetween(
            backX - perpX * 8,
            backY - perpY * 8,
            backX - Math.cos(dhow.angle) * 34 - perpX * 18,
            backY - Math.sin(dhow.angle) * 34 - perpY * 18
          );
        }
      }
    }
    getDhowBadge(dhow) {
      switch (dhow.phase) {
        case "docked_customs":
          return { text: "! Customs", bg: 13204254 };
        case "docked_ready":
          return {
            text: dhow.outboundCargo ? `\u2693 Loaded (${dhow.outboundCargo.qty})` : "\u2693 Load & Sail",
            bg: 1929066
          };
        case "queued_monsoon":
          return { text: "\u23F3 Queued", bg: 3889560 };
        case "holding_offshore":
          return { text: "\u26A0 Offshore", bg: 12073770 };
        default:
          return null;
      }
    }
    createDhowVisual(dhow) {
      const container = this.add.container(dhow.x, dhow.y).setDepth(10);
      const selectRing = this.add.circle(0, 0, 62, 15776075, 0.14).setStrokeStyle(2.5, 16770211, 0.95).setVisible(false);
      const sprite = this.add.image(0, 0, dhow.textureKey).setScale(0.36);
      sprite.setInteractive({ useHandCursor: true });
      sprite.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        this.ui.selectDhow(dhow.id);
      });
      const badgeBg = this.add.rectangle(0, -40, 86, 22, 2299664, 0.9).setStrokeStyle(1.2, 15776075, 0.9);
      const badgeText = this.add.text(0, -40, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#fff6e3"
      }).setOrigin(0.5);
      container.add([selectRing, sprite, badgeBg, badgeText]);
      return {
        container,
        sprite,
        badgeBg,
        badgeText,
        selectRing,
        bobOffset: Math.random() * Math.PI * 2
      };
    }
    drawWindRibbons(dt, season, angleRad) {
      const g = this.windGfx;
      g.clear();
      const isDoldrums = season === "doldrums";
      const color = season === "sw_monsoon" ? 14286841 : season === "ne_monsoon" ? 16773316 : 16764868;
      const dirX = Math.cos(angleRad);
      const dirY = Math.sin(angleRad);
      const perpX = -dirY;
      const perpY = dirX;
      for (const r of this.ribbons) {
        r.phase += dt * 3.2;
        if (isDoldrums) {
          r.x += Math.cos(r.phase * 0.5) * 14 * dt;
          r.y += Math.sin(r.phase * 0.5) * 14 * dt;
          g.lineStyle(2, color, r.alpha * 0.65);
          g.beginPath();
          const rad = 18;
          for (let i = 0; i <= 10; i++) {
            const a = r.phase + i / 10 * Math.PI * 1.3;
            const px = r.x + Math.cos(a) * rad;
            const py = r.y + Math.sin(a) * rad;
            if (i === 0) g.moveTo(px, py);
            else g.lineTo(px, py);
          }
          g.strokePath();
        } else {
          r.x += dirX * r.speed * dt;
          r.y += dirY * r.speed * dt;
          if (r.x > WORLD_W + 80) r.x = 340;
          if (r.x < 330) r.x = WORLD_W + 60;
          if (r.y < -40) r.y = WORLD_H + 40;
          if (r.y > WORLD_H + 40) r.y = -40;
          g.lineStyle(2.4, color, r.alpha);
          g.beginPath();
          const steps = 8;
          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const along = (t - 0.5) * r.length;
            const wave = Math.sin(t * Math.PI * 2 + r.phase) * 5.5;
            const px = r.x + dirX * along + perpX * wave;
            const py = r.y + dirY * along + perpY * wave;
            if (i === 0) g.moveTo(px, py);
            else g.lineTo(px, py);
          }
          g.strokePath();
          const tipX = r.x + dirX * (r.length * 0.5);
          const tipY = r.y + dirY * (r.length * 0.5);
          g.lineStyle(2, color, r.alpha * 1.15);
          g.lineBetween(tipX, tipY, tipX - dirX * 7 + perpX * 4, tipY - dirY * 7 + perpY * 4);
          g.lineBetween(tipX, tipY, tipX - dirX * 7 - perpX * 4, tipY - dirY * 7 - perpY * 4);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var HarborSimulation = class extends eventemitter3_default {
    screen = "title";
    speedMultiplier = 1;
    paused = false;
    modalPaused = false;
    stats = this.createInitialStats();
    warehouse = [];
    dhows = [];
    selectedDhowId = null;
    activeDispute = null;
    records = { bestVolume: 0, bestGold: 0, bestYears: 1 };
    nextId = 1;
    spawnTimer = 0;
    rngSeed = 1337;
    constructor() {
      super();
      this.setupDemoHarbor();
    }
    rand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    pick(arr) {
      return arr[Math.floor(this.rand() * arr.length)];
    }
    createInitialStats() {
      return {
        gold: 250,
        reputation: 75,
        tradeVolume: 0,
        year: 1,
        monthIndex: 3,
        // Start in April (SW Monsoon ↗)
        monthProgress: 0,
        warehouseLevel: 1,
        warehouseCapacity: WAREHOUSE_UPGRADES[0].capacity,
        disputesResolved: 0,
        shipsDispatched: 0,
        shipsDamaged: 0,
        peakGold: 250,
        milestoneReached: false,
        milestoneDismissed: false
      };
    }
    setupDemoHarbor() {
      this.screen = "title";
      this.dhows = [];
      this.warehouse = [];
      this.activeDispute = null;
      this.selectedDhowId = null;
      this.stats = this.createInitialStats();
      this.spawnInitialDockedDhow("arabia", 0, "docked_ready", null);
      this.spawnInitialDockedDhow("sofala", 2, "docked_customs", { good: "ivory", qty: 3 });
    }
    startNewGame() {
      this.rngSeed = 4207;
      this.nextId = 1;
      this.screen = "playing";
      this.paused = false;
      this.modalPaused = false;
      this.speedMultiplier = 1;
      this.stats = this.createInitialStats();
      this.warehouse = [];
      this.dhows = [];
      this.activeDispute = null;
      this.selectedDhowId = null;
      this.spawnTimer = 4;
      this.addCratesToWarehouse("ivory", 3, 100);
      this.addCratesToWarehouse("gold", 2, 100);
      this.addCratesToWarehouse("spices", 2, 85);
      this.spawnInitialDockedDhow("arabia", 0, "docked_ready", null);
      this.spawnInitialDockedDhow("sofala", 2, "docked_customs", { good: "ivory", qty: 2 });
      this.emit("state-changed");
      this.emit("toast", {
        text: "Welcome to Kilwa! SW Monsoon blows NE (\u2197). Tap a docked dhow to clear customs or dispatch!",
        tone: "good"
      });
    }
    spawnInitialDockedDhow(partnerId, berthIndex, phase, inboundCargo) {
      const partner = PARTNERS[partnerId];
      const berth = BERTH_LAYOUT[berthIndex];
      const id = `dhow_${this.nextId++}`;
      this.dhows.push({
        id,
        name: this.pick(SHIP_NAMES[partnerId]),
        captainName: this.pick(CAPTAIN_NAMES),
        partnerId,
        lane: partner.lane,
        textureKey: partner.dhowTexture,
        phase,
        berthIndex,
        x: berth.dockX,
        y: berth.dockY,
        targetX: berth.dockX,
        targetY: berth.dockY,
        angle: 0,
        hull: 100,
        inboundCargo,
        outboundCargo: null,
        customsCleared: phase === "docked_ready",
        tariffApplied: phase === "docked_ready" ? 0.12 : 0,
        damagedThisTrip: false,
        waitMonths: 0,
        speed: 95
      });
    }
    getCurrentSeason() {
      return getSeasonForMonth(this.stats.monthIndex);
    }
    getMonthName() {
      return MONTHS[this.stats.monthIndex];
    }
    isEffectivePaused() {
      return this.screen !== "playing" || this.paused || this.modalPaused;
    }
    step(dtSec) {
      if (this.screen === "title") {
        return;
      }
      if (this.isEffectivePaused()) return;
      const dt = dtSec * this.speedMultiplier;
      this.stats.monthProgress += dt / MONTH_DURATION_SEC;
      while (this.stats.monthProgress >= 1) {
        this.stats.monthProgress -= 1;
        this.advanceMonth();
        if (this.screen !== "playing") return;
      }
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.trySpawnIncomingDhow();
        this.spawnTimer = 7.5 + this.rand() * 4.5;
      }
      const season = this.getCurrentSeason();
      const toRemove = [];
      for (const dhow of this.dhows) {
        if (dhow.phase === "approaching" || dhow.phase === "departing") {
          const dx = dhow.targetX - dhow.x;
          const dy = dhow.targetY - dhow.y;
          const dist = Math.hypot(dx, dy);
          const windCheck = evaluateWind(
            season,
            dhow.lane,
            dhow.phase === "approaching" ? "arrive" : "depart"
          );
          const speedFactor = windCheck === "favorable" ? 1.15 : windCheck === "doldrums" ? 0.55 : 0.45;
          const moveStep = dhow.speed * speedFactor * dt;
          if (!dhow.damagedThisTrip && windCheck !== "favorable" && dhow.x > 540 && dhow.x < WORLD_W - 140) {
            this.inflictMonsoonDamage(dhow, windCheck);
          }
          if (dist <= moveStep + 4) {
            dhow.x = dhow.targetX;
            dhow.y = dhow.targetY;
            if (dhow.phase === "approaching") {
              this.onDhowDocked(dhow);
            } else {
              this.onDhowDepartedComplete(dhow);
              toRemove.push(dhow.id);
            }
          } else {
            dhow.x += dx / dist * moveStep;
            dhow.y += dy / dist * moveStep;
            dhow.angle = Math.atan2(dy, dx);
          }
        }
      }
      if (toRemove.length > 0) {
        this.dhows = this.dhows.filter((d) => !toRemove.includes(d.id));
        if (this.selectedDhowId && toRemove.includes(this.selectedDhowId)) {
          this.selectedDhowId = null;
        }
        this.emit("state-changed");
      }
    }
    advanceMonth() {
      const prevSeason = this.getCurrentSeason();
      this.stats.monthIndex = (this.stats.monthIndex + 1) % 12;
      if (this.stats.monthIndex === 0) {
        this.stats.year += 1;
        const upkeep = 25 + this.stats.warehouseLevel * 10;
        this.stats.gold -= upkeep;
        this.emit("toast", {
          text: `Year ${this.stats.year} begins! Fort & pier upkeep: -${upkeep}g.`,
          tone: "warn"
        });
      }
      const newSeason = this.getCurrentSeason();
      if (newSeason !== prevSeason) {
        this.emit("season-shift", newSeason);
        const seasonLabel = newSeason === "sw_monsoon" ? "SW Monsoon (\u2197) has arrived! Sail NE to Arabia, India & China." : newSeason === "ne_monsoon" ? "NE Monsoon (\u2199) has arrived! Northern fleets inbound; sail SW to Sofala." : "Doldrums (\u27F3) have begun! Winds are shifting\u2014stockpile goods in port.";
        this.emit("toast", { text: seasonLabel, tone: newSeason === "doldrums" ? "warn" : "good" });
      }
      let spoiledCount = 0;
      const surviving = [];
      for (const crate of this.warehouse) {
        const def = GOODS[crate.good];
        if (def.perishableRate > 0) {
          crate.freshness = Math.max(0, crate.freshness - def.perishableRate);
          if (crate.freshness <= 0) {
            spoiledCount++;
            continue;
          }
        }
        surviving.push(crate);
      }
      this.warehouse = surviving;
      if (spoiledCount > 0) {
        this.emit("sfx", "damage");
        this.emit("toast", {
          text: `${spoiledCount} perishable crate${spoiledCount > 1 ? "s" : ""} spoiled in port storage!`,
          tone: "danger"
        });
      }
      for (const dhow of this.dhows) {
        if (dhow.phase === "queued_monsoon") {
          const check = evaluateWind(newSeason, dhow.lane, "depart");
          if (check === "favorable") {
            this.dispatchDhow(dhow.id, true);
          }
        } else if (dhow.phase === "holding_offshore") {
          const check = evaluateWind(newSeason, dhow.lane, "arrive");
          if (check === "favorable") {
            const freeBerth = this.findFreeBerth();
            if (freeBerth !== -1) {
              this.waveInHoldingDhow(dhow.id);
            }
          } else {
            dhow.waitMonths += 1;
            if (dhow.waitMonths >= 3) {
              this.dhows = this.dhows.filter((d) => d.id !== dhow.id);
              this.emit("toast", {
                text: `${dhow.name} departed offshore anchorage after waiting out the winds.`,
                tone: "warn"
              });
            }
          }
        }
      }
      this.checkWinLoss();
      this.emit("state-changed");
    }
    findFreeBerth() {
      const occupied = new Set(
        this.dhows.filter((d) => d.berthIndex >= 0).map((d) => d.berthIndex)
      );
      for (let i = 0; i < BERTH_LAYOUT.length; i++) {
        if (!occupied.has(i)) return i;
      }
      return -1;
    }
    trySpawnIncomingDhow() {
      const activeCount = this.dhows.length;
      if (activeCount >= 5) return;
      const season = this.getCurrentSeason();
      let partnerId;
      const roll = this.rand();
      if (season === "ne_monsoon") {
        partnerId = roll < 0.34 ? "arabia" : roll < 0.67 ? "india" : roll < 0.9 ? "china" : "sofala";
      } else if (season === "sw_monsoon") {
        partnerId = roll < 0.72 ? "sofala" : roll < 0.86 ? "arabia" : "india";
      } else {
        if (roll > 0.55) return;
        partnerId = roll < 0.28 ? "sofala" : "arabia";
      }
      const partner = PARTNERS[partnerId];
      const windCheck = evaluateWind(season, partner.lane, "arrive");
      const freeBerth = this.findFreeBerth();
      if (freeBerth === -1 && windCheck === "favorable") return;
      const spawnX = partner.lane === "ne" ? WORLD_W + 70 : WORLD_W + 60;
      const spawnY = partner.lane === "ne" ? 110 + this.rand() * 140 : 500 + this.rand() * 150;
      const holdX = WORLD_W - 140;
      const holdY = partner.lane === "ne" ? 170 + this.rand() * 120 : 480 + this.rand() * 120;
      const good = this.pick(partner.brings);
      const qty = 2 + Math.floor(this.rand() * 3);
      const id = `dhow_${this.nextId++}`;
      const isFavorableAndFree = windCheck === "favorable" && freeBerth !== -1;
      const dhow = {
        id,
        name: this.pick(SHIP_NAMES[partnerId]),
        captainName: this.pick(CAPTAIN_NAMES),
        partnerId,
        lane: partner.lane,
        textureKey: partner.dhowTexture,
        phase: isFavorableAndFree ? "approaching" : "holding_offshore",
        berthIndex: isFavorableAndFree ? freeBerth : -1,
        x: isFavorableAndFree ? spawnX : holdX,
        y: isFavorableAndFree ? spawnY : holdY,
        targetX: isFavorableAndFree ? BERTH_LAYOUT[freeBerth].dockX : holdX,
        targetY: isFavorableAndFree ? BERTH_LAYOUT[freeBerth].dockY : holdY,
        angle: Math.PI,
        hull: 100,
        inboundCargo: { good, qty },
        outboundCargo: null,
        customsCleared: false,
        tariffApplied: 0,
        damagedThisTrip: false,
        waitMonths: 0,
        speed: 95 + this.rand() * 18
      };
      this.dhows.push(dhow);
      this.emit("sfx", "bell");
      if (dhow.phase === "holding_offshore") {
        this.emit("toast", {
          text: `${dhow.name} (${partner.name}) hails offshore\u2014winds are unfavorable! Tap ship to hold or wave in.`,
          tone: "warn"
        });
      } else {
        this.emit("toast", {
          text: `${dhow.name} approaches from ${partner.name} on favorable winds!`,
          tone: "good"
        });
      }
      this.emit("state-changed");
    }
    waveInHoldingDhow(dhowId) {
      const dhow = this.dhows.find((d) => d.id === dhowId);
      if (!dhow || dhow.phase !== "holding_offshore") return false;
      const freeBerth = this.findFreeBerth();
      if (freeBerth === -1) {
        this.emit("toast", { text: "All 4 harbor berths are full! Dispatch a ship first.", tone: "warn" });
        return false;
      }
      dhow.berthIndex = freeBerth;
      dhow.phase = "approaching";
      dhow.targetX = BERTH_LAYOUT[freeBerth].dockX;
      dhow.targetY = BERTH_LAYOUT[freeBerth].dockY;
      this.emit("sfx", "bell");
      this.emit("state-changed");
      return true;
    }
    inflictMonsoonDamage(dhow, windState) {
      dhow.damagedThisTrip = true;
      const hullLoss = windState === "opposing" ? 45 : 25;
      dhow.hull = Math.max(15, dhow.hull - hullLoss);
      this.stats.shipsDamaged += 1;
      let droppedGood = null;
      if (dhow.phase === "approaching" && dhow.inboundCargo && dhow.inboundCargo.qty > 1) {
        dhow.inboundCargo.qty -= 1;
        droppedGood = dhow.inboundCargo.good;
      } else if (dhow.phase === "departing" && dhow.outboundCargo && dhow.outboundCargo.qty > 1) {
        dhow.outboundCargo.qty -= 1;
        droppedGood = dhow.outboundCargo.good;
      }
      const repPenalty = windState === "opposing" ? 12 : 6;
      const goldPenalty = windState === "opposing" ? 35 : 15;
      this.stats.reputation = Math.max(0, this.stats.reputation - repPenalty);
      this.stats.gold -= goldPenalty;
      this.emit("sfx", "damage");
      this.emit("dhow-damaged", {
        dhowId: dhow.id,
        x: dhow.x,
        y: dhow.y,
        good: droppedGood
      });
      this.emit("toast", {
        text: windState === "opposing" ? `${dhow.name} fought opposing monsoon winds! Hull damaged, cargo lost (-${goldPenalty}g, -${repPenalty} Rep).` : `${dhow.name} hit shifting Doldrums squalls! Hull scraped (-${goldPenalty}g, -${repPenalty} Rep).`,
        tone: "danger"
      });
      this.checkWinLoss();
      this.emit("state-changed");
    }
    onDhowDocked(dhow) {
      dhow.phase = "docked_customs";
      dhow.angle = 0;
      this.emit("sfx", "bell");
      this.emit("state-changed");
    }
    applyCustomsTariff(dhowId, rate) {
      const dhow = this.dhows.find((d) => d.id === dhowId);
      if (!dhow || dhow.phase !== "docked_customs") return;
      const cargo = dhow.inboundCargo;
      const cargoValue = cargo ? GOODS[cargo.good].baseValue * cargo.qty : 60;
      const duty = Math.round(cargoValue * rate);
      const disputeChance = rate === 0.22 ? 0.62 : rate === 0.12 ? 0.26 : 0.06;
      if (cargo && this.rand() < disputeChance && !this.activeDispute) {
        const partner = PARTNERS[dhow.partnerId];
        const bribe = Math.round(duty * 1.45 + 18);
        this.activeDispute = {
          dhowId: dhow.id,
          captainName: dhow.captainName,
          shipName: dhow.name,
          partnerName: partner.name,
          goodName: GOODS[cargo.good].name,
          cargoValue,
          lawfulDuty: duty,
          bribeOffer: bribe,
          description: `${dhow.captainName} of ${dhow.name} protests your ${Math.round(
            rate * 100
          )}% customs duty on ${cargo.qty} crates of ${GOODS[cargo.good].name} and quietly offers a ${bribe}g purse to your harbor guards to look the other way.`
        };
        dhow.tariffApplied = rate;
        this.modalPaused = true;
        this.emit("sfx", "dispute");
        this.emit("dispute-opened", this.activeDispute);
        this.emit("state-changed");
        return;
      }
      this.finalizeCustomsClearance(dhow, duty, rate === 0.05 ? 4 : rate === 0.12 ? 1 : -3);
    }
    resolveDispute(choice) {
      const dispute = this.activeDispute;
      if (!dispute) return;
      const dhow = this.dhows.find((d) => d.id === dispute.dhowId);
      this.activeDispute = null;
      this.modalPaused = false;
      this.stats.disputesResolved += 1;
      if (!dhow) {
        this.emit("state-changed");
        return;
      }
      if (choice === "enforce") {
        const fine = Math.round(dispute.lawfulDuty * 0.45);
        this.finalizeCustomsClearance(dhow, dispute.lawfulDuty + fine, 6);
        this.emit("toast", {
          text: `Law enforced on ${dhow.name}! Collected ${dispute.lawfulDuty + fine}g duty & fine (+6 Rep).`,
          tone: "good"
        });
      } else if (choice === "negotiate") {
        const fairDuty = Math.round(dispute.lawfulDuty * 0.85);
        this.finalizeCustomsClearance(dhow, fairDuty, 2);
        this.emit("toast", {
          text: `Fair compromise reached with ${dhow.captainName}: +${fairDuty}g (+2 Rep).`,
          tone: "good"
        });
      } else {
        this.finalizeCustomsClearance(dhow, dispute.bribeOffer, -12);
        this.emit("toast", {
          text: `Bribe accepted (+${dispute.bribeOffer}g), but merchants whisper of corruption (-12 Rep).`,
          tone: "danger"
        });
      }
    }
    finalizeCustomsClearance(dhow, goldEarned, repDelta) {
      this.stats.gold += goldEarned;
      this.stats.peakGold = Math.max(this.stats.peakGold, this.stats.gold);
      this.stats.reputation = Math.max(0, Math.min(100, this.stats.reputation + repDelta));
      dhow.customsCleared = true;
      dhow.phase = "docked_ready";
      if (dhow.inboundCargo) {
        const { good, qty } = dhow.inboundCargo;
        const space = this.stats.warehouseCapacity - this.warehouse.length;
        const stored = Math.min(qty, Math.max(0, space));
        const overflow = qty - stored;
        if (stored > 0) {
          this.addCratesToWarehouse(good, stored, 100);
        }
        if (overflow > 0) {
          const bazaarGold = Math.round(GOODS[good].baseValue * overflow * 0.55);
          this.stats.gold += bazaarGold;
          this.emit("toast", {
            text: `Warehouse full! ${overflow} ${GOODS[good].name} sold locally for ${bazaarGold}g.`,
            tone: "warn"
          });
        }
        this.stats.tradeVolume += qty;
        dhow.inboundCargo = null;
      }
      this.emit("sfx", "coin");
      this.checkWinLoss();
      this.emit("state-changed");
    }
    addCratesToWarehouse(good, qty, freshness = 100) {
      for (let i = 0; i < qty; i++) {
        if (this.warehouse.length >= this.stats.warehouseCapacity) break;
        this.warehouse.push({
          id: `crate_${this.nextId++}`,
          good,
          freshness
        });
      }
    }
    getWarehouseSummary() {
      const summary = {};
      for (const id of GOOD_ORDER) {
        summary[id] = { count: 0, minFreshness: 100 };
      }
      for (const c of this.warehouse) {
        summary[c.good].count += 1;
        if (c.freshness < summary[c.good].minFreshness) {
          summary[c.good].minFreshness = c.freshness;
        }
      }
      return summary;
    }
    loadExportCargo(dhowId, good) {
      const dhow = this.dhows.find((d) => d.id === dhowId);
      if (!dhow || dhow.phase !== "docked_ready" && dhow.phase !== "queued_monsoon") return false;
      if (dhow.outboundCargo) {
        this.addCratesToWarehouse(
          dhow.outboundCargo.good,
          dhow.outboundCargo.qty,
          dhow.outboundCargo.avgFreshness
        );
        dhow.outboundCargo = null;
      }
      const matching = this.warehouse.filter((c) => c.good === good).sort((a, b) => a.freshness - b.freshness);
      if (matching.length === 0) return false;
      const toTake = matching.slice(0, Math.min(3, matching.length));
      const takeIds = new Set(toTake.map((c) => c.id));
      this.warehouse = this.warehouse.filter((c) => !takeIds.has(c.id));
      const avgFresh = toTake.reduce((sum, c) => sum + c.freshness, 0) / Math.max(1, toTake.length);
      dhow.outboundCargo = { good, qty: toTake.length, avgFreshness: avgFresh };
      this.emit("sfx", "click");
      this.emit("state-changed");
      return true;
    }
    queueForMonsoon(dhowId) {
      const dhow = this.dhows.find((d) => d.id === dhowId);
      if (!dhow || dhow.phase !== "docked_ready") return;
      const windCheck = evaluateWind(this.getCurrentSeason(), dhow.lane, "depart");
      if (windCheck === "favorable") {
        this.dispatchDhow(dhowId);
        return;
      }
      dhow.phase = "queued_monsoon";
      this.emit("sfx", "click");
      this.emit("toast", {
        text: `${dhow.name} queued in port\u2014will sail automatically when the favorable monsoon returns.`,
        tone: "good"
      });
      this.emit("state-changed");
    }
    dispatchDhow(dhowId, autoQueued = false) {
      const dhow = this.dhows.find((d) => d.id === dhowId);
      if (!dhow || dhow.phase !== "docked_ready" && dhow.phase !== "queued_monsoon") return;
      dhow.phase = "departing";
      dhow.berthIndex = -1;
      dhow.damagedThisTrip = false;
      dhow.targetX = WORLD_W + 90;
      dhow.targetY = dhow.lane === "ne" ? 95 : WORLD_H - 95;
      this.emit("sfx", "wind");
      if (autoQueued) {
        this.emit("toast", {
          text: `${dhow.name} caught the favorable monsoon and set sail!`,
          tone: "good"
        });
      }
      this.emit("state-changed");
    }
    onDhowDepartedComplete(dhow) {
      const partner = PARTNERS[dhow.partnerId];
      this.stats.shipsDispatched += 1;
      if (dhow.outboundCargo) {
        const { good, qty, avgFreshness } = dhow.outboundCargo;
        const wantedBonus = partner.wants.includes(good) ? 1.35 : 0.85;
        const freshMult = 0.5 + 0.5 * (avgFreshness / 100);
        const hullMult = dhow.hull / 100;
        const profit = Math.round(GOODS[good].baseValue * qty * wantedBonus * freshMult * hullMult);
        this.stats.gold += profit;
        this.stats.peakGold = Math.max(this.stats.peakGold, this.stats.gold);
        this.stats.tradeVolume += qty;
        if (!dhow.damagedThisTrip) {
          this.stats.reputation = Math.min(100, this.stats.reputation + 4);
        }
        this.emit("sfx", "coin");
        this.emit("toast", {
          text: `${dhow.name} delivered ${qty} ${GOODS[good].name} to ${partner.name}: +${profit}g!`,
          tone: "good"
        });
      } else {
        const portFee = 15;
        this.stats.gold += portFee;
        this.emit("toast", {
          text: `${dhow.name} cleared harbor in ballast (+${portFee}g harbor fee).`,
          tone: "good"
        });
      }
      this.checkWinLoss();
      this.emit("state-changed");
    }
    upgradeWarehouse() {
      const next = WAREHOUSE_UPGRADES.find((u) => u.level === this.stats.warehouseLevel + 1);
      if (!next) return false;
      if (this.stats.gold < next.cost) {
        this.emit("toast", { text: `Need ${next.cost}g to expand the coral-stone warehouse!`, tone: "warn" });
        return false;
      }
      this.stats.gold -= next.cost;
      this.stats.warehouseLevel = next.level;
      this.stats.warehouseCapacity = next.capacity;
      this.emit("sfx", "upgrade");
      this.emit("toast", {
        text: `Warehouse upgraded to Level ${next.level} (Capacity: ${next.capacity} crates)!`,
        tone: "good"
      });
      this.emit("state-changed");
      return true;
    }
    triggerSampleDispute() {
      const docked = this.dhows.find((d) => d.phase === "docked_customs" || d.phase === "docked_ready");
      if (!docked || this.activeDispute) return;
      const partner = PARTNERS[docked.partnerId];
      this.activeDispute = {
        dhowId: docked.id,
        captainName: docked.captainName,
        shipName: docked.name,
        partnerName: partner.name,
        goodName: "Spices",
        cargoValue: 168,
        lawfulDuty: 34,
        bribeOffer: 68,
        description: `${docked.captainName} of ${docked.name} protests your customs inspection and quietly offers 68g to your harbor guards to under-declare his cargo.`
      };
      this.modalPaused = true;
      this.emit("dispute-opened", this.activeDispute);
      this.emit("state-changed");
    }
    checkWinLoss() {
      if (this.screen !== "playing") return;
      this.records.bestVolume = Math.max(this.records.bestVolume, this.stats.tradeVolume);
      this.records.bestGold = Math.max(this.records.bestGold, this.stats.peakGold);
      this.records.bestYears = Math.max(this.records.bestYears, this.stats.year);
      this.emit("save-records", this.records);
      if (this.stats.reputation <= 0 || this.stats.gold < 0) {
        this.screen = "gameover";
        this.modalPaused = true;
        const reason = this.stats.reputation <= 0 ? "Port Reputation fell to 0 \u2014 merchants abandoned Kilwa for rival harbors." : "The Harbor Treasury went bankrupt \u2014 Kilwa could no longer maintain its piers.";
        this.emit("gameover", { reason });
        return;
      }
      if (!this.stats.milestoneReached && (this.stats.gold >= 1200 && this.stats.tradeVolume >= 28 || this.stats.year >= 3 && this.stats.reputation >= 60)) {
        this.stats.milestoneReached = true;
        this.modalPaused = true;
        this.emit("sfx", "upgrade");
        this.emit("milestone-reached");
      }
    }
  };

  // src/ui.ts
  var HarborUI = class {
    sim;
    audio;
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    titleRecord = document.getElementById("title-record");
    statGold = document.getElementById("stat-gold");
    statRep = document.getElementById("stat-rep");
    statRepBar = document.getElementById("stat-rep-bar");
    statVol = document.getElementById("stat-vol");
    monsoonDate = document.getElementById("monsoon-date");
    monsoonBadge = document.getElementById("monsoon-badge");
    monsoonHint = document.getElementById("monsoon-hint");
    monthStrip = document.getElementById("month-strip");
    btnPause = document.getElementById("btn-pause");
    btnSpeed1 = document.getElementById("btn-speed-1");
    btnSpeed2 = document.getElementById("btn-speed-2");
    btnHelp = document.getElementById("btn-help");
    btnMute = document.getElementById("btn-mute");
    whCap = document.getElementById("wh-cap");
    goodsList = document.getElementById("goods-list");
    btnUpgradeWh = document.getElementById("btn-upgrade-wh");
    dhowPanel = document.getElementById("dhow-panel");
    disputeModal = document.getElementById("dispute-modal");
    disputeContent = document.getElementById("dispute-content");
    helpModal = document.getElementById("help-modal");
    endModal = document.getElementById("end-modal");
    endContent = document.getElementById("end-content");
    toastArea = document.getElementById("toast-area");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.buildMonthStrip();
      this.bindControls();
      this.bindSimEvents();
    }
    buildMonthStrip() {
      this.monthStrip.innerHTML = "";
      MONTHS.forEach((m, idx) => {
        const s = getSeasonForMonth(idx);
        const cls = s === "sw_monsoon" ? "sw" : s === "ne_monsoon" ? "ne" : "doldrums";
        const el = document.createElement("div");
        el.className = `month-pip ${cls}`;
        el.dataset.month = String(idx);
        el.textContent = m[0];
        el.title = `${m} (${getSeasonMeta(s).label})`;
        this.monthStrip.appendChild(el);
      });
    }
    setReadyToStart() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Play \u2014 Open Harbor";
      this.renderRecords();
    }
    renderRecords() {
      const r = this.sim.records;
      if (r.bestVolume > 0) {
        this.titleRecord.textContent = `Best Charter: ${r.bestVolume} Trade Volume \u2022 ${r.bestGold}g Peak Treasury`;
      } else {
        this.titleRecord.textContent = "Tap docked ships to clear customs, load cargo & ride the monsoons";
      }
    }
    startFromTitle() {
      if (this.btnStart.disabled || this.sim.screen !== "title") return;
      this.audio.unlock();
      this.audio.playSfx("bell", { volume: 0.55 });
      this.audio.playBgm("bgm", { loop: true, volume: 0.32, fadeMs: 600 });
      this.titleOverlay.classList.add("hidden");
      this.hudTop.classList.remove("hidden");
      this.hudBottom.classList.remove("hidden");
      this.sim.startNewGame();
      this.renderAll();
    }
    bindControls() {
      this.btnStart.addEventListener("click", (e) => {
        e.stopPropagation();
        this.startFromTitle();
      });
      this.titleOverlay.addEventListener("click", () => {
        this.startFromTitle();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.paused = !this.sim.paused;
        this.updateSpeedButtons();
      });
      this.btnSpeed1.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.paused = false;
        this.sim.speedMultiplier = 1;
        this.updateSpeedButtons();
      });
      this.btnSpeed2.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.paused = false;
        this.sim.speedMultiplier = 2;
        this.updateSpeedButtons();
      });
      this.btnHelp.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.modalPaused = true;
        this.helpModal.classList.remove("hidden");
      });
      const closeHelp = () => {
        this.audio.playSfx("click");
        this.helpModal.classList.add("hidden");
        if (!this.sim.activeDispute && this.sim.screen === "playing") {
          this.sim.modalPaused = false;
        }
      };
      document.getElementById("btn-close-help").addEventListener("click", closeHelp);
      document.getElementById("btn-close-help-2").addEventListener("click", closeHelp);
      this.btnMute.addEventListener("click", () => {
        this.audio.unlock();
        this.audio.toggleMute();
        this.btnMute.textContent = this.audio.isMuted() ? "MUTE" : "SFX";
        this.btnMute.classList.toggle("active", this.audio.isMuted());
      });
      this.btnUpgradeWh.addEventListener("click", () => {
        this.sim.upgradeWarehouse();
      });
    }
    bindSimEvents() {
      this.sim.on("state-changed", () => this.renderAll());
      this.sim.on("toast", (payload) => {
        this.pushToast(payload.text, payload.tone ?? "good");
      });
      this.sim.on("sfx", (key) => {
        this.audio.playSfx(key, { volume: key === "damage" ? 0.65 : 0.5 });
      });
      this.sim.on("dispute-opened", (dispute) => {
        this.renderDisputeModal(dispute);
      });
      this.sim.on("milestone-reached", () => {
        this.renderMilestoneModal();
      });
      this.sim.on("gameover", (payload) => {
        this.renderGameOverModal(payload.reason);
      });
    }
    updateSpeedButtons() {
      this.btnPause.classList.toggle("active", this.sim.paused);
      this.btnSpeed1.classList.toggle("active", !this.sim.paused && this.sim.speedMultiplier === 1);
      this.btnSpeed2.classList.toggle("active", !this.sim.paused && this.sim.speedMultiplier === 2);
    }
    pushToast(text, tone = "good") {
      const el = document.createElement("div");
      el.className = `toast ${tone}`;
      el.textContent = text;
      this.toastArea.appendChild(el);
      while (this.toastArea.children.length > 3) {
        this.toastArea.firstChild?.remove();
      }
      window.setTimeout(() => el.remove(), 4600);
    }
    selectDhow(dhowId) {
      this.sim.selectedDhowId = dhowId;
      if (dhowId) this.audio.playSfx("click", { volume: 0.4 });
      this.renderDhowPanel();
    }
    renderAll() {
      const s = this.sim.stats;
      this.statGold.textContent = `${s.gold}g`;
      this.statGold.className = `stat-value ${s.gold < 40 ? "danger" : "gold"}`;
      this.statRep.textContent = `${s.reputation}`;
      this.statRep.className = `stat-value ${s.reputation >= 60 ? "good" : s.reputation >= 30 ? "warn" : "danger"}`;
      this.statRepBar.style.width = `${Math.max(0, Math.min(100, s.reputation))}%`;
      this.statVol.textContent = `${s.tradeVolume}`;
      const season = this.sim.getCurrentSeason();
      const meta = getSeasonMeta(season);
      this.monsoonDate.textContent = `${this.sim.getMonthName()} \u2022 Year ${s.year}`;
      this.monsoonBadge.textContent = meta.label;
      this.monsoonBadge.className = `monsoon-badge ${meta.badgeClass}`;
      this.monsoonHint.textContent = meta.hint;
      const pips = this.monthStrip.querySelectorAll(".month-pip");
      pips.forEach((pip, idx) => {
        pip.classList.toggle("active", idx === s.monthIndex);
      });
      this.updateSpeedButtons();
      this.renderWarehouse();
      this.renderDhowPanel();
    }
    renderWarehouse() {
      const s = this.sim.stats;
      const summary = this.sim.getWarehouseSummary();
      this.whCap.textContent = `${this.sim.warehouse.length} / ${s.warehouseCapacity}`;
      this.goodsList.innerHTML = "";
      for (const gid of GOOD_ORDER) {
        const def = GOODS[gid];
        const info = summary[gid];
        const chip = document.createElement("div");
        const lowFresh = def.perishableRate > 0 && info.count > 0 && info.minFreshness <= 40;
        chip.className = `good-chip${lowFresh ? " spoil-warn" : ""}`;
        const freshHtml = def.perishableRate > 0 && info.count > 0 ? `<span class="good-fresh">(${Math.round(info.minFreshness)}%)</span>` : "";
        chip.innerHTML = `<span>${def.icon} ${def.name}</span> <span class="good-count">${info.count}</span> ${freshHtml}`;
        this.goodsList.appendChild(chip);
      }
      const nextUp = WAREHOUSE_UPGRADES.find((u) => u.level === s.warehouseLevel + 1);
      if (nextUp) {
        const gain = nextUp.capacity - s.warehouseCapacity;
        this.btnUpgradeWh.textContent = `Upgrade (+${gain} \u2022 ${nextUp.cost}g)`;
        this.btnUpgradeWh.disabled = s.gold < nextUp.cost;
        this.btnUpgradeWh.classList.remove("hidden");
      } else {
        this.btnUpgradeWh.textContent = "Max Warehouse";
        this.btnUpgradeWh.disabled = true;
      }
    }
    renderDhowPanel() {
      if (this.sim.screen !== "playing" || !this.sim.selectedDhowId) {
        this.dhowPanel.classList.add("hidden");
        return;
      }
      const dhow = this.sim.dhows.find((d) => d.id === this.sim.selectedDhowId);
      if (!dhow || dhow.phase === "departing") {
        this.dhowPanel.classList.add("hidden");
        return;
      }
      this.dhowPanel.classList.remove("hidden");
      const partner = PARTNERS[dhow.partnerId];
      const season = this.sim.getCurrentSeason();
      let bodyHtml = "";
      if (dhow.phase === "holding_offshore") {
        const wind = evaluateWind(season, dhow.lane, "arrive");
        const calloutClass = wind === "favorable" ? "favorable" : wind === "doldrums" ? "risky" : "danger";
        const calloutText = wind === "favorable" ? "\u2713 Favorable Tailwind \u2014 Safe to enter harbor!" : wind === "doldrums" ? "\u26A0 Doldrums \u2014 Entering risks hull scrape & cargo loss." : "\u2716 Opposing Monsoon \u2014 Severe hull & cargo damage risk!";
        bodyHtml = `
        <div class="panel-section">
          <b>Holding Offshore</b> \u2022 Cargo: ${dhow.inboundCargo ? `${dhow.inboundCargo.qty}\xD7 ${GOODS[dhow.inboundCargo.good].icon} ${GOODS[dhow.inboundCargo.good].name}` : "None"}
        </div>
        <div class="wind-callout ${calloutClass}">${calloutText}</div>
        <div class="btn-row">
          <button id="act-wave-in" class="primary-btn">${wind === "favorable" ? "Wave Into Berth" : "Wave In (Risky)"}</button>
          <button id="act-leave-hold" class="secondary-btn">Hold Offshore</button>
        </div>
      `;
      } else if (dhow.phase === "approaching") {
        bodyHtml = `
        <div class="panel-section">
          Sailing into berth\u2026 Hull: <b>${Math.round(dhow.hull)}%</b>.
        </div>
      `;
      } else if (dhow.phase === "docked_customs") {
        const cargo = dhow.inboundCargo;
        const val = cargo ? GOODS[cargo.good].baseValue * cargo.qty : 60;
        const d5 = Math.round(val * 0.05);
        const d12 = Math.round(val * 0.12);
        const d22 = Math.round(val * 0.22);
        bodyHtml = `
        <div class="panel-section">
          <b>Customs Inspection Required</b><br/>
          Declared Cargo: ${cargo ? `<b>${cargo.qty}\xD7 ${GOODS[cargo.good].icon} ${GOODS[cargo.good].name}</b> (${val}g value)` : "Ballast"}<br/>
          Hull Condition: <b>${Math.round(dhow.hull)}%</b>
        </div>
        <div style="font-size:13px;color:var(--coral-muted);margin-bottom:4px;">Select Customs Duty Rate:</div>
        <div class="btn-col">
          <button class="secondary-btn good-btn" data-tariff="0.05">Generous 5% (+${d5}g \u2022 +4 Rep)</button>
          <button class="primary-btn" data-tariff="0.12">Fair 12% (+${d12}g \u2022 +1 Rep)</button>
          <button class="secondary-btn danger-btn" data-tariff="0.22">Steep 22% (+${d22}g \u2022 Dispute Risk)</button>
        </div>
      `;
      } else if (dhow.phase === "docked_ready" || dhow.phase === "queued_monsoon") {
        const wind = evaluateWind(season, dhow.lane, "depart");
        const calloutClass = wind === "favorable" ? "favorable" : wind === "doldrums" ? "risky" : "danger";
        const laneName = dhow.lane === "ne" ? "NE toward Arabia/India/China" : "SW toward Sofala";
        const calloutText = wind === "favorable" ? `\u2713 Tailwind ${dhow.lane === "ne" ? "\u2197" : "\u2199"} \u2014 Optimal to sail ${laneName}!` : wind === "doldrums" ? `\u26A0 Doldrums \u27F3 \u2014 Sailing now risks squall damage.` : `\u2716 Opposing Wind \u2014 Sailing ${laneName} will damage hull & drop cargo!`;
        const summary = this.sim.getWarehouseSummary();
        const wantedNames = partner.wants.map((g) => GOODS[g].name).join(", ");
        let cargoButtons = "";
        for (const gid of GOOD_ORDER) {
          const available = summary[gid].count + (dhow.outboundCargo?.good === gid ? dhow.outboundCargo.qty : 0);
          if (available <= 0) continue;
          const isSel = dhow.outboundCargo?.good === gid;
          const wanted = partner.wants.includes(gid);
          cargoButtons += `
          <button class="cargo-pick-btn ${isSel ? "selected" : ""}" data-load-good="${gid}">
            <span>${GOODS[gid].icon} ${GOODS[gid].name} (${available} avail)</span>
            <span style="font-size:12px;color:${wanted ? "#9ff5ec" : "var(--coral-muted)"};">
              ${isSel ? `Loaded ${dhow.outboundCargo.qty}` : wanted ? "High Demand \u2605" : "Load"}
            </span>
          </button>
        `;
        }
        if (!cargoButtons) {
          cargoButtons = `<div style="font-size:12.5px;color:var(--coral-muted);">Warehouse empty \u2014 clear incoming ships or sail in ballast.</div>`;
        }
        bodyHtml = `
        <div class="panel-section">
          <b>Load Export Cargo</b> \u2022 Wants: <span style="color:#9ff5ec;">${wantedNames}</span>
          <div class="btn-col">${cargoButtons}</div>
        </div>
        <div class="wind-callout ${calloutClass}">${calloutText}</div>
        <div class="btn-row">
          <button id="act-dispatch" class="${wind === "favorable" ? "primary-btn" : "secondary-btn danger-btn"}">${wind === "favorable" ? "Dispatch Now" : "Force Sail (Risky)"}</button>
          ${wind !== "favorable" && dhow.phase !== "queued_monsoon" ? `<button id="act-queue" class="primary-btn">Queue for Monsoon</button>` : dhow.phase === "queued_monsoon" ? `<span style="font-size:13px;color:#9ff5ec;align-self:center;">\u23F3 Queued for Tailwind</span>` : ""}
        </div>
      `;
      }
      this.dhowPanel.innerHTML = `
      <div class="panel-header">
        <div class="portrait-frame"><img src="assets/sprites/captain_portrait.png" alt="Captain" /></div>
        <div class="panel-title-wrap">
          <div class="panel-title">${dhow.name}</div>
          <div class="panel-sub">${dhow.captainName} \u2022 ${partner.name}</div>
        </div>
        <button id="btn-close-dhow" class="close-x">\u2715</button>
      </div>
      ${bodyHtml}
    `;
      this.wireDhowPanelActions(dhow);
    }
    wireDhowPanelActions(dhow) {
      document.getElementById("btn-close-dhow")?.addEventListener("click", () => {
        this.selectDhow(null);
      });
      document.getElementById("act-wave-in")?.addEventListener("click", () => {
        this.sim.waveInHoldingDhow(dhow.id);
      });
      document.getElementById("act-leave-hold")?.addEventListener("click", () => {
        this.selectDhow(null);
      });
      this.dhowPanel.querySelectorAll("[data-tariff]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const rate = Number(btn.dataset.tariff);
          this.sim.applyCustomsTariff(dhow.id, rate);
        });
      });
      this.dhowPanel.querySelectorAll("[data-load-good]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const gid = btn.dataset.loadGood;
          this.sim.loadExportCargo(dhow.id, gid);
        });
      });
      document.getElementById("act-dispatch")?.addEventListener("click", () => {
        this.sim.dispatchDhow(dhow.id);
        this.selectDhow(null);
      });
      document.getElementById("act-queue")?.addEventListener("click", () => {
        this.sim.queueForMonsoon(dhow.id);
      });
    }
    renderDisputeModal(dispute) {
      this.disputeModal.classList.remove("hidden");
      const enforceGold = dispute.lawfulDuty + Math.round(dispute.lawfulDuty * 0.45);
      const negGold = Math.round(dispute.lawfulDuty * 0.85);
      this.disputeContent.innerHTML = `
      <div class="dispute-portraits">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="portrait-frame"><img src="assets/sprites/captain_portrait.png" alt="Captain" /></div>
          <div>
            <div class="panel-title">Tariff Dispute &amp; Bribe!</div>
            <div class="panel-sub">${dispute.captainName} \u2022 ${dispute.shipName}</div>
          </div>
        </div>
        <div class="portrait-frame"><img src="assets/sprites/harbor_master.png" alt="Harbor Master" /></div>
      </div>
      <div class="panel-section" style="font-size:14.5px;">
        ${dispute.description}
      </div>
      <div class="btn-col">
        <button id="dispute-enforce" class="primary-btn">
          Enforce Kilwa Law (+${enforceGold}g Duty &amp; Fine \u2022 +6 Rep)
        </button>
        <button id="dispute-negotiate" class="secondary-btn good-btn">
          Negotiate Fair Compromise (+${negGold}g \u2022 +2 Rep)
        </button>
        <button id="dispute-bribe" class="secondary-btn danger-btn">
          Accept Guard Bribe (+${dispute.bribeOffer}g Windfall \u2022 -12 Rep)
        </button>
      </div>
    `;
      const finish = (choice) => {
        this.disputeModal.classList.add("hidden");
        this.sim.resolveDispute(choice);
      };
      document.getElementById("dispute-enforce").addEventListener("click", () => finish("enforce"));
      document.getElementById("dispute-negotiate").addEventListener("click", () => finish("negotiate"));
      document.getElementById("dispute-bribe").addEventListener("click", () => finish("bribe"));
    }
    renderMilestoneModal() {
      const s = this.sim.stats;
      this.endModal.classList.remove("hidden");
      this.endContent.innerHTML = `
      <div style="text-align:center;">
        <div class="game-title" style="font-size:32px;">Golden Age of Kilwa!</div>
        <div class="game-subtitle">Master of the Indian Ocean Monsoons</div>
        <p style="font-size:14.5px;margin-bottom:10px;">
          Under your watchful eye atop the coral-stone fort, Kilwa thrives as the jewel of the Swahili Coast!
        </p>
      </div>
      <div class="summary-grid">
        <div class="summary-stat"><div class="stat-label">Treasury</div><div class="stat-value gold">${s.gold}g</div></div>
        <div class="summary-stat"><div class="stat-label">Trade Volume</div><div class="stat-value">${s.tradeVolume} Crates</div></div>
        <div class="summary-stat"><div class="stat-label">Reputation</div><div class="stat-value good">${s.reputation}</div></div>
        <div class="summary-stat"><div class="stat-label">Disputes Resolved</div><div class="stat-value">${s.disputesResolved}</div></div>
      </div>
      <div class="btn-row" style="justify-content:center;">
        <button id="btn-continue-endless" class="primary-btn">Continue Endless Trade</button>
        <button id="btn-new-charter" class="secondary-btn">New Charter</button>
      </div>
    `;
      document.getElementById("btn-continue-endless").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.endModal.classList.add("hidden");
        this.sim.stats.milestoneDismissed = true;
        this.sim.modalPaused = false;
      });
      document.getElementById("btn-new-charter").addEventListener("click", () => {
        this.audio.playSfx("bell");
        this.endModal.classList.add("hidden");
        this.sim.startNewGame();
      });
    }
    renderGameOverModal(reason) {
      const s = this.sim.stats;
      this.endModal.classList.remove("hidden");
      this.endContent.innerHTML = `
      <div style="text-align:center;">
        <div class="game-title" style="font-size:32px;color:var(--danger);">Harbor Charter Ended</div>
        <div class="game-subtitle" style="color:var(--coral-muted);">${reason}</div>
      </div>
      <div class="summary-grid">
        <div class="summary-stat"><div class="stat-label">Years Served</div><div class="stat-value">Year ${s.year}</div></div>
        <div class="summary-stat"><div class="stat-label">Trade Volume</div><div class="stat-value">${s.tradeVolume} Crates</div></div>
        <div class="summary-stat"><div class="stat-label">Peak Treasury</div><div class="stat-value gold">${s.peakGold}g</div></div>
        <div class="summary-stat"><div class="stat-label">Ships Dispatched</div><div class="stat-value">${s.shipsDispatched}</div></div>
      </div>
      <div class="btn-row" style="justify-content:center;">
        <button id="btn-play-again" class="primary-btn start-cta">Play Again</button>
      </div>
    `;
      document.getElementById("btn-play-again").addEventListener("click", () => {
        this.audio.playSfx("bell");
        this.endModal.classList.add("hidden");
        this.sim.startNewGame();
      });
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
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 400))]);
    }
    const audio = createAudio({
      bgmVolume: 0.35,
      sfxVolume: 0.65,
      muteStorageKey: "kilwa_muted"
    });
    audio.load({
      bgm: "assets/audio/bgm_kilwa.mp3",
      click: "assets/audio/sfx_click.wav",
      coin: "assets/audio/sfx_coin.wav",
      bell: "assets/audio/sfx_bell.wav",
      wind: "assets/audio/sfx_wind.wav",
      damage: "assets/audio/sfx_damage.wav",
      dispute: "assets/audio/sfx_dispute.wav",
      upgrade: "assets/audio/sfx_upgrade.wav"
    });
    const sim = new HarborSimulation();
    const saved = await loadState("kilwa_records", {
      bestVolume: 0,
      bestGold: 0,
      bestYears: 1
    });
    if (saved && typeof saved === "object") {
      sim.records = {
        bestVolume: Number.isFinite(saved.bestVolume) ? saved.bestVolume : 0,
        bestGold: Number.isFinite(saved.bestGold) ? saved.bestGold : 0,
        bestYears: Number.isFinite(saved.bestYears) ? saved.bestYears : 1
      };
    }
    sim.on("save-records", (rec) => {
      saveState("kilwa_records", rec).catch(() => {
      });
    });
    const ui = new HarborUI(sim, audio);
    const scene = new HarborScene();
    scene.bindContext(sim, ui);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#145e66",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER,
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
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      sim.paused = true;
    });
    game.canvas?.addEventListener("webglcontextrestored", () => {
      sim.paused = false;
    });
    window.addEventListener("keydown", (e) => {
      if (sim.screen !== "playing") return;
      if (e.code === "Space") {
        e.preventDefault();
        sim.paused = !sim.paused;
        ui.renderAll();
      } else if (e.key === "1") {
        sim.paused = false;
        sim.speedMultiplier = 1;
        ui.renderAll();
      } else if (e.key === "2") {
        sim.paused = false;
        sim.speedMultiplier = 2;
        ui.renderAll();
      } else if (e.key === "Escape") {
        ui.selectDhow(null);
      }
    });
    window.game = {
      get state() {
        return {
          screen: sim.screen,
          score: sim.stats.tradeVolume * 10 + sim.stats.gold,
          lives: sim.stats.reputation,
          gold: sim.stats.gold,
          reputation: sim.stats.reputation,
          tradeVolume: sim.stats.tradeVolume,
          month: sim.getMonthName(),
          year: sim.stats.year,
          season: sim.getCurrentSeason(),
          berthsOccupied: sim.dhows.filter((d) => d.berthIndex >= 0).length,
          warehouseUsed: sim.warehouse.length,
          player: { x: FORT_POS.x, y: FORT_POS.y }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        ui.renderAll();
      },
      pause() {
        sim.paused = true;
        ui.renderAll();
      },
      resume() {
        sim.paused = false;
        ui.renderAll();
      },
      setSpeed(mult) {
        sim.speedMultiplier = mult;
        ui.renderAll();
      },
      triggerSampleDispute() {
        sim.triggerSampleDispute();
      }
    };
    void WORLD_W;
    void WORLD_H;
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLU1WNXF5dS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vc3JjL3NjZW5lcy9IYXJib3JTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgY3JlYXRlQXVkaW8gfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBGT1JUX1BPUywgV09STERfSCwgV09STERfVyB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgeyBIYXJib3JTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0hhcmJvclNjZW5lJztcbmltcG9ydCB7IEhhcmJvclNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgU2F2ZWRSZWNvcmRzIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBIYXJib3JVSSB9IGZyb20gJy4vdWknO1xuXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyBhbnkpPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKHRoaXM6IGFueSwgY3R4OiBhbnksIGdvOiBhbnksIGVsOiBhbnkpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGJyaWVmbHkgZm9yIGxvY2FsIFNwZWN0cmFsIGZvbnQgYmVmb3JlIFBoYXNlciByZW5kZXJzIGNhbnZhcyB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cz8ucmVhZHkpIHtcbiAgICBhd2FpdCBQcm9taXNlLnJhY2UoW2RvY3VtZW50LmZvbnRzLnJlYWR5LCBuZXcgUHJvbWlzZSgocikgPT4gc2V0VGltZW91dChyLCA0MDApKV0pO1xuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgYmdtVm9sdW1lOiAwLjM1LFxuICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICBtdXRlU3RvcmFnZUtleTogJ2tpbHdhX211dGVkJyxcbiAgfSk7XG5cbiAgLy8gTG9hZCBhdWRpbyBhc3NldHMgaW4gdGhlIGJhY2tncm91bmQgKHBsYXllZCBhZnRlciB1c2VyIGdlc3R1cmUpXG4gIGF1ZGlvLmxvYWQoe1xuICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fa2lsd2EubXAzJyxcbiAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICBjb2luOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb2luLndhdicsXG4gICAgYmVsbDogJ2Fzc2V0cy9hdWRpby9zZnhfYmVsbC53YXYnLFxuICAgIHdpbmQ6ICdhc3NldHMvYXVkaW8vc2Z4X3dpbmQud2F2JyxcbiAgICBkYW1hZ2U6ICdhc3NldHMvYXVkaW8vc2Z4X2RhbWFnZS53YXYnLFxuICAgIGRpc3B1dGU6ICdhc3NldHMvYXVkaW8vc2Z4X2Rpc3B1dGUud2F2JyxcbiAgICB1cGdyYWRlOiAnYXNzZXRzL2F1ZGlvL3NmeF91cGdyYWRlLndhdicsXG4gIH0pO1xuXG4gIGNvbnN0IHNpbSA9IG5ldyBIYXJib3JTaW11bGF0aW9uKCk7XG5cbiAgLy8gSHlkcmF0ZSBwZXJzaXN0ZW50IGxpZmV0aW1lIHJlY29yZHMgc2FmZWx5XG4gIGNvbnN0IHNhdmVkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVkUmVjb3Jkcz4oJ2tpbHdhX3JlY29yZHMnLCB7XG4gICAgYmVzdFZvbHVtZTogMCxcbiAgICBiZXN0R29sZDogMCxcbiAgICBiZXN0WWVhcnM6IDEsXG4gIH0pO1xuICBpZiAoc2F2ZWQgJiYgdHlwZW9mIHNhdmVkID09PSAnb2JqZWN0Jykge1xuICAgIHNpbS5yZWNvcmRzID0ge1xuICAgICAgYmVzdFZvbHVtZTogTnVtYmVyLmlzRmluaXRlKHNhdmVkLmJlc3RWb2x1bWUpID8gc2F2ZWQuYmVzdFZvbHVtZSA6IDAsXG4gICAgICBiZXN0R29sZDogTnVtYmVyLmlzRmluaXRlKHNhdmVkLmJlc3RHb2xkKSA/IHNhdmVkLmJlc3RHb2xkIDogMCxcbiAgICAgIGJlc3RZZWFyczogTnVtYmVyLmlzRmluaXRlKHNhdmVkLmJlc3RZZWFycykgPyBzYXZlZC5iZXN0WWVhcnMgOiAxLFxuICAgIH07XG4gIH1cblxuICBzaW0ub24oJ3NhdmUtcmVjb3JkcycsIChyZWM6IFNhdmVkUmVjb3JkcykgPT4ge1xuICAgIHNhdmVTdGF0ZSgna2lsd2FfcmVjb3JkcycsIHJlYykuY2F0Y2goKCkgPT4ge30pO1xuICB9KTtcblxuICBjb25zdCB1aSA9IG5ldyBIYXJib3JVSShzaW0sIGF1ZGlvKTtcbiAgY29uc3Qgc2NlbmUgPSBuZXcgSGFyYm9yU2NlbmUoKTtcbiAgc2NlbmUuYmluZENvbnRleHQoc2ltLCB1aSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMTQ1ZTY2JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgICB3aWR0aDogJzEwMCUnLFxuICAgICAgaGVpZ2h0OiAnMTAwJScsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIGNhbGxiYWNrczoge1xuICAgICAgcG9zdEJvb3Q6IGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdCxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgfSk7XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gIH0pO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0cyAoU3BhY2UgcGF1c2UsIDEvMiBzcGVlZCwgRXNjIGNsb3NlIHBhbmVsKVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKHNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHNpbS5wYXVzZWQgPSAhc2ltLnBhdXNlZDtcbiAgICAgIHVpLnJlbmRlckFsbCgpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcxJykge1xuICAgICAgc2ltLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgc2ltLnNwZWVkTXVsdGlwbGllciA9IDE7XG4gICAgICB1aS5yZW5kZXJBbGwoKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMicpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHNpbS5zcGVlZE11bHRpcGxpZXIgPSAyO1xuICAgICAgdWkucmVuZGVyQWxsKCk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgIHVpLnNlbGVjdERob3cobnVsbCk7XG4gICAgfVxuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IHNpbS5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzaW0uc3RhdHMudHJhZGVWb2x1bWUgKiAxMCArIHNpbS5zdGF0cy5nb2xkLFxuICAgICAgICBsaXZlczogc2ltLnN0YXRzLnJlcHV0YXRpb24sXG4gICAgICAgIGdvbGQ6IHNpbS5zdGF0cy5nb2xkLFxuICAgICAgICByZXB1dGF0aW9uOiBzaW0uc3RhdHMucmVwdXRhdGlvbixcbiAgICAgICAgdHJhZGVWb2x1bWU6IHNpbS5zdGF0cy50cmFkZVZvbHVtZSxcbiAgICAgICAgbW9udGg6IHNpbS5nZXRNb250aE5hbWUoKSxcbiAgICAgICAgeWVhcjogc2ltLnN0YXRzLnllYXIsXG4gICAgICAgIHNlYXNvbjogc2ltLmdldEN1cnJlbnRTZWFzb24oKSxcbiAgICAgICAgYmVydGhzT2NjdXBpZWQ6IHNpbS5kaG93cy5maWx0ZXIoKGQpID0+IGQuYmVydGhJbmRleCA+PSAwKS5sZW5ndGgsXG4gICAgICAgIHdhcmVob3VzZVVzZWQ6IHNpbS53YXJlaG91c2UubGVuZ3RoLFxuICAgICAgICBwbGF5ZXI6IHsgeDogRk9SVF9QT1MueCwgeTogRk9SVF9QT1MueSB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgICB1aS5yZW5kZXJBbGwoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICB1aS5yZW5kZXJBbGwoKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHVpLnJlbmRlckFsbCgpO1xuICAgIH0sXG4gICAgc2V0U3BlZWQobXVsdDogbnVtYmVyKSB7XG4gICAgICBzaW0uc3BlZWRNdWx0aXBsaWVyID0gbXVsdDtcbiAgICAgIHVpLnJlbmRlckFsbCgpO1xuICAgIH0sXG4gICAgdHJpZ2dlclNhbXBsZURpc3B1dGUoKSB7XG4gICAgICBzaW0udHJpZ2dlclNhbXBsZURpc3B1dGUoKTtcbiAgICB9LFxuICB9O1xuXG4gIHZvaWQgV09STERfVztcbiAgdm9pZCBXT1JMRF9IO1xufVxuXG5ib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IEdvb2REZWYsIEdvb2RJZCwgTGFuZURpcmVjdGlvbiwgUGFydG5lckRlZiwgU2Vhc29uVHlwZSwgVHJhZGVQYXJ0bmVySWQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IE1PTlRIUyA9IFtcbiAgJ0phbicsICdGZWInLCAnTWFyJywgJ0FwcicsICdNYXknLCAnSnVuJyxcbiAgJ0p1bCcsICdBdWcnLCAnU2VwJywgJ09jdCcsICdOb3YnLCAnRGVjJyxcbl0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBNT05USF9EVVJBVElPTl9TRUMgPSAxMC41O1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U2Vhc29uRm9yTW9udGgobW9udGhJbmRleDogbnVtYmVyKTogU2Vhc29uVHlwZSB7XG4gIC8vIEFwcigzKS4uU2VwKDgpID0+IFNvdXRod2VzdCBNb25zb29uIChibG93cyBORSlcbiAgaWYgKG1vbnRoSW5kZXggPj0gMyAmJiBtb250aEluZGV4IDw9IDgpIHJldHVybiAnc3dfbW9uc29vbic7XG4gIC8vIE5vdigxMCksIERlYygxMSksIEphbigwKSwgRmViKDEpID0+IE5vcnRoZWFzdCBNb25zb29uIChibG93cyBTVylcbiAgaWYgKG1vbnRoSW5kZXggPT09IDEwIHx8IG1vbnRoSW5kZXggPT09IDExIHx8IG1vbnRoSW5kZXggPT09IDAgfHwgbW9udGhJbmRleCA9PT0gMSkge1xuICAgIHJldHVybiAnbmVfbW9uc29vbic7XG4gIH1cbiAgLy8gTWFyKDIpLCBPY3QoOSkgPT4gRG9sZHJ1bXMgLyBzaGlmdGluZyB3aW5kc1xuICByZXR1cm4gJ2RvbGRydW1zJztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNlYXNvbk1ldGEoc2Vhc29uOiBTZWFzb25UeXBlKToge1xuICBsYWJlbDogc3RyaW5nO1xuICBzaG9ydEFycm93OiBzdHJpbmc7XG4gIGJhZGdlQ2xhc3M6ICdzdycgfCAnbmUnIHwgJ2RvbGRydW1zJztcbiAgaGludDogc3RyaW5nO1xuICB3aW5kQW5nbGVSYWQ6IG51bWJlcjsgLy8gZGlyZWN0aW9uIHdpbmQgYmxvd3MgVE9XQVJEIGluIHNjcmVlbiBjb29yZHMgKHggcmlnaHQsIHkgZG93bilcbn0ge1xuICBzd2l0Y2ggKHNlYXNvbikge1xuICAgIGNhc2UgJ3N3X21vbnNvb24nOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgbGFiZWw6ICdTVyBNb25zb29uIFx1MjE5NycsXG4gICAgICAgIHNob3J0QXJyb3c6ICdcdTIxOTcnLFxuICAgICAgICBiYWRnZUNsYXNzOiAnc3cnLFxuICAgICAgICBoaW50OiAnV2luZHMgYmxvdyBORSBcdTIwMTQgU2FpbCB0byBBcmFiaWEsIEluZGlhICYgQ2hpbmE7IGFycml2YWxzIGZyb20gU29mYWxhJyxcbiAgICAgICAgd2luZEFuZ2xlUmFkOiAtTWF0aC5QSSAvIDQsIC8vIHVwLXJpZ2h0IChORSlcbiAgICAgIH07XG4gICAgY2FzZSAnbmVfbW9uc29vbic6XG4gICAgICByZXR1cm4ge1xuICAgICAgICBsYWJlbDogJ05FIE1vbnNvb24gXHUyMTk5JyxcbiAgICAgICAgc2hvcnRBcnJvdzogJ1x1MjE5OScsXG4gICAgICAgIGJhZGdlQ2xhc3M6ICduZScsXG4gICAgICAgIGhpbnQ6ICdXaW5kcyBibG93IFNXIFx1MjAxNCBBcnJpdmFscyBmcm9tIEFyYWJpYSwgSW5kaWEgJiBDaGluYTsgc2FpbCB0byBTb2ZhbGEnLFxuICAgICAgICB3aW5kQW5nbGVSYWQ6ICgzICogTWF0aC5QSSkgLyA0LCAvLyBkb3duLWxlZnQgKFNXKVxuICAgICAgfTtcbiAgICBjYXNlICdkb2xkcnVtcyc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICBsYWJlbDogJ0RvbGRydW1zIFx1MjdGMycsXG4gICAgICAgIHNob3J0QXJyb3c6ICdcdTI3RjMnLFxuICAgICAgICBiYWRnZUNsYXNzOiAnZG9sZHJ1bXMnLFxuICAgICAgICBoaW50OiAnU2hpZnRpbmcgY2FsbSB3aW5kcyBcdTIwMTQgU3RvY2twaWxlIGdvb2RzICYgaG9sZCBkZXBhcnR1cmVzIHVudGlsIG1vbnNvb24gcmV0dXJucycsXG4gICAgICAgIHdpbmRBbmdsZVJhZDogMCxcbiAgICAgIH07XG4gIH1cbn1cblxuLyoqXG4gKiBFdmFsdWF0ZSB3aW5kIGZhdm9yYWJpbGl0eSBmb3IgYSBzaGlwIG1vdmluZyBhbG9uZyBhIHNlYSBsYW5lLlxuICogLSBBcnJpdmluZyBmcm9tIE5FIChBcmFiaWEvSW5kaWEvQ2hpbmEpIHNhaWxzIFNXID0+IGZhdm9yYWJsZSBpbiBORSBNb25zb29uICh3aW5kIGJsb3dzIFNXKS5cbiAqIC0gRGVwYXJ0aW5nIHRvIE5FIChBcmFiaWEvSW5kaWEvQ2hpbmEpIHNhaWxzIE5FID0+IGZhdm9yYWJsZSBpbiBTVyBNb25zb29uICh3aW5kIGJsb3dzIE5FKS5cbiAqIC0gQXJyaXZpbmcgZnJvbSBTVyAoU29mYWxhKSBzYWlscyBORSA9PiBmYXZvcmFibGUgaW4gU1cgTW9uc29vbiAod2luZCBibG93cyBORSkuXG4gKiAtIERlcGFydGluZyB0byBTVyAoU29mYWxhKSBzYWlscyBTVyA9PiBmYXZvcmFibGUgaW4gTkUgTW9uc29vbiAod2luZCBibG93cyBTVykuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBldmFsdWF0ZVdpbmQoXG4gIHNlYXNvbjogU2Vhc29uVHlwZSxcbiAgbGFuZTogTGFuZURpcmVjdGlvbixcbiAgZGlyZWN0aW9uOiAnYXJyaXZlJyB8ICdkZXBhcnQnXG4pOiAnZmF2b3JhYmxlJyB8ICdkb2xkcnVtcycgfCAnb3Bwb3NpbmcnIHtcbiAgaWYgKHNlYXNvbiA9PT0gJ2RvbGRydW1zJykgcmV0dXJuICdkb2xkcnVtcyc7XG4gIGNvbnN0IHNhaWxpbmdUb3dhcmQ6IExhbmVEaXJlY3Rpb24gPVxuICAgIGRpcmVjdGlvbiA9PT0gJ2RlcGFydCcgPyBsYW5lIDogbGFuZSA9PT0gJ25lJyA/ICdzdycgOiAnbmUnO1xuICBjb25zdCB3aW5kQmxvd3NUb3dhcmQ6IExhbmVEaXJlY3Rpb24gPSBzZWFzb24gPT09ICdzd19tb25zb29uJyA/ICduZScgOiAnc3cnO1xuICByZXR1cm4gc2FpbGluZ1Rvd2FyZCA9PT0gd2luZEJsb3dzVG93YXJkID8gJ2Zhdm9yYWJsZScgOiAnb3Bwb3NpbmcnO1xufVxuXG5leHBvcnQgY29uc3QgR09PRFM6IFJlY29yZDxHb29kSWQsIEdvb2REZWY+ID0ge1xuICBpdm9yeToge1xuICAgIGlkOiAnaXZvcnknLFxuICAgIG5hbWU6ICdJdm9yeScsXG4gICAgaWNvbjogJ1x1RDgzRFx1REMxOCcsXG4gICAgYmFzZVZhbHVlOiA0OCxcbiAgICBwZXJpc2hhYmxlUmF0ZTogMCxcbiAgICBvcmlnaW46ICdzb3V0aCcsXG4gIH0sXG4gIGdvbGQ6IHtcbiAgICBpZDogJ2dvbGQnLFxuICAgIG5hbWU6ICdHb2xkJyxcbiAgICBpY29uOiAnXHVEODNFXHVERTk5JyxcbiAgICBiYXNlVmFsdWU6IDY0LFxuICAgIHBlcmlzaGFibGVSYXRlOiAwLFxuICAgIG9yaWdpbjogJ3NvdXRoJyxcbiAgfSxcbiAgc3BpY2VzOiB7XG4gICAgaWQ6ICdzcGljZXMnLFxuICAgIG5hbWU6ICdTcGljZXMnLFxuICAgIGljb246ICdcdUQ4M0NcdURGMzZcdUZFMEYnLFxuICAgIGJhc2VWYWx1ZTogNTYsXG4gICAgcGVyaXNoYWJsZVJhdGU6IDI0LCAvLyBzcG9pbHMgaW4gfjQgbW9udGhzIVxuICAgIG9yaWdpbjogJ25vcnRoJyxcbiAgfSxcbiAgdGV4dGlsZXM6IHtcbiAgICBpZDogJ3RleHRpbGVzJyxcbiAgICBuYW1lOiAnVGV4dGlsZXMnLFxuICAgIGljb246ICdcdUQ4M0VcdURERjUnLFxuICAgIGJhc2VWYWx1ZTogNDQsXG4gICAgcGVyaXNoYWJsZVJhdGU6IDE0LCAvLyBkYW1wLXNlbnNpdGl2ZSAofjcgbW9udGhzKVxuICAgIG9yaWdpbjogJ25vcnRoJyxcbiAgfSxcbiAgcG9yY2VsYWluOiB7XG4gICAgaWQ6ICdwb3JjZWxhaW4nLFxuICAgIG5hbWU6ICdQb3JjZWxhaW4nLFxuICAgIGljb246ICdcdUQ4M0NcdURGRkEnLFxuICAgIGJhc2VWYWx1ZTogNjAsXG4gICAgcGVyaXNoYWJsZVJhdGU6IDAsXG4gICAgb3JpZ2luOiAnbm9ydGgnLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEdPT0RfT1JERVI6IEdvb2RJZFtdID0gWydpdm9yeScsICdnb2xkJywgJ3NwaWNlcycsICd0ZXh0aWxlcycsICdwb3JjZWxhaW4nXTtcblxuZXhwb3J0IGNvbnN0IFBBUlRORVJTOiBSZWNvcmQ8VHJhZGVQYXJ0bmVySWQsIFBhcnRuZXJEZWY+ID0ge1xuICBhcmFiaWE6IHtcbiAgICBpZDogJ2FyYWJpYScsXG4gICAgbmFtZTogJ09tYW4gJiBBZGVuJyxcbiAgICByZWdpb25MYWJlbDogJ0FyYWJpYW4gU2VhIChORSknLFxuICAgIGxhbmU6ICduZScsXG4gICAgZGhvd1RleHR1cmU6ICdkaG93X2FyYWJpYW4nLFxuICAgIGJyaW5nczogWyd0ZXh0aWxlcycsICdzcGljZXMnXSxcbiAgICB3YW50czogWydpdm9yeScsICdnb2xkJ10sXG4gICAgc2FpbEFjY2VudDogMHhlNjhhMmUsXG4gIH0sXG4gIGluZGlhOiB7XG4gICAgaWQ6ICdpbmRpYScsXG4gICAgbmFtZTogJ0NhbGljdXQgJiBHdWphcmF0JyxcbiAgICByZWdpb25MYWJlbDogJ01hbGFiYXIgQ29hc3QgKE5FKScsXG4gICAgbGFuZTogJ25lJyxcbiAgICBkaG93VGV4dHVyZTogJ2Rob3dfZWFzdGVybicsXG4gICAgYnJpbmdzOiBbJ3NwaWNlcycsICd0ZXh0aWxlcyddLFxuICAgIHdhbnRzOiBbJ2dvbGQnLCAnaXZvcnknXSxcbiAgICBzYWlsQWNjZW50OiAweDNiNmNiNyxcbiAgfSxcbiAgY2hpbmE6IHtcbiAgICBpZDogJ2NoaW5hJyxcbiAgICBuYW1lOiAnUXVhbnpob3UgTWVyY2hhbnRzJyxcbiAgICByZWdpb25MYWJlbDogJ0Vhc3Rlcm4gU2VhIChORSknLFxuICAgIGxhbmU6ICduZScsXG4gICAgZGhvd1RleHR1cmU6ICdkaG93X2Vhc3Rlcm4nLFxuICAgIGJyaW5nczogWydwb3JjZWxhaW4nLCAnc3BpY2VzJ10sXG4gICAgd2FudHM6IFsnaXZvcnknLCAnZ29sZCddLFxuICAgIHNhaWxBY2NlbnQ6IDB4MmE1NDhkLFxuICB9LFxuICBzb2ZhbGE6IHtcbiAgICBpZDogJ3NvZmFsYScsXG4gICAgbmFtZTogJ1NvZmFsYSAmIE1vbWJhc2EnLFxuICAgIHJlZ2lvbkxhYmVsOiAnU3dhaGlsaSBTb3V0aCAoU1cpJyxcbiAgICBsYW5lOiAnc3cnLFxuICAgIGRob3dUZXh0dXJlOiAnZGhvd19tZXJjaGFudCcsXG4gICAgYnJpbmdzOiBbJ2l2b3J5JywgJ2dvbGQnXSxcbiAgICB3YW50czogWyd0ZXh0aWxlcycsICdwb3JjZWxhaW4nLCAnc3BpY2VzJ10sXG4gICAgc2FpbEFjY2VudDogMHhmNGUzYmUsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgV0FSRUhPVVNFX1VQR1JBREVTID0gW1xuICB7IGxldmVsOiAxLCBjYXBhY2l0eTogMTIsIGNvc3Q6IDAgfSxcbiAgeyBsZXZlbDogMiwgY2FwYWNpdHk6IDIwLCBjb3N0OiAxNDAgfSxcbiAgeyBsZXZlbDogMywgY2FwYWNpdHk6IDMwLCBjb3N0OiAyNDAgfSxcbiAgeyBsZXZlbDogNCwgY2FwYWNpdHk6IDQ0LCBjb3N0OiAzODAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBTSElQX05BTUVTOiBSZWNvcmQ8VHJhZGVQYXJ0bmVySWQsIHN0cmluZ1tdPiA9IHtcbiAgYXJhYmlhOiBbJ0FsLUJhaHIgU3RhcicsICdNdXNjYXQgRGF3bicsICdTYWZmcm9uIENyZXNjZW50JywgJ0FkZW4gQnJlZXplJ10sXG4gIGluZGlhOiBbJ01hbGFiYXIgUGVhcmwnLCAnQ2xvdmUgUnVubmVyJywgJ0d1amFyYXQgU3VuJywgJ01vbnNvb24gQ3Jvd24nXSxcbiAgY2hpbmE6IFsnQ2VsYWRvbiBXYXZlJywgJ0phZGUgSG9yaXpvbicsICdFYXN0ZXJuIExhbnRlcm4nLCAnUG9yY2VsYWluIFdpbmcnXSxcbiAgc29mYWxhOiBbJ0tpbHdhIFByaWRlJywgJ1phbWJlemkgR29sZCcsICdDb3JhbCBIb3Jpem9uJywgJ1N3YWhpbGkgU3dpZnQnXSxcbn07XG5cbmV4cG9ydCBjb25zdCBDQVBUQUlOX05BTUVTID0gW1xuICAnQ2FwdC4gUmFzaGlkJywgJ0NhcHQuIEhhbGltYScsICdDYXB0LiBUYXJpcScsICdDYXB0LiBEZXZyYWonLFxuICAnQ2FwdC4gSnVtYScsICdDYXB0LiBMaW4gV2VpJywgJ0NhcHQuIEFtaW5hJywgJ0NhcHQuIFN1bGVpbWFuJyxcbl07XG5cbmV4cG9ydCBjb25zdCBCRVJUSF9MQVlPVVQgPSBbXG4gIHsgcGllclg6IDM1NiwgcGllclk6IDIwNSwgZG9ja1g6IDQ2OCwgZG9ja1k6IDIwNSwgbGFiZWw6ICdCZXJ0aCBJJyB9LFxuICB7IHBpZXJYOiAzNTYsIHBpZXJZOiAzMjUsIGRvY2tYOiA0NjgsIGRvY2tZOiAzMjUsIGxhYmVsOiAnQmVydGggSUknIH0sXG4gIHsgcGllclg6IDM1NiwgcGllclk6IDQ0NSwgZG9ja1g6IDQ2OCwgZG9ja1k6IDQ0NSwgbGFiZWw6ICdCZXJ0aCBJSUknIH0sXG4gIHsgcGllclg6IDM1NiwgcGllclk6IDU2NSwgZG9ja1g6IDQ2OCwgZG9ja1k6IDU2NSwgbGFiZWw6ICdCZXJ0aCBJVicgfSxcbl0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBGT1JUX1BPUyA9IHsgeDogMTQ4LCB5OiAyNDUgfTtcbmV4cG9ydCBjb25zdCBXQVJFSE9VU0VfUE9TID0geyB4OiAxNTgsIHk6IDQ3OCB9O1xuZXhwb3J0IGNvbnN0IFdPUkxEX1cgPSAxMjgwO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0ggPSA3MjA7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgQkVSVEhfTEFZT1VULFxuICBGT1JUX1BPUyxcbiAgR09PRFMsXG4gIFdBUkVIT1VTRV9QT1MsXG4gIFdPUkxEX0gsXG4gIFdPUkxEX1csXG4gIGdldFNlYXNvbk1ldGEsXG59IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IHsgSGFyYm9yU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgRGhvd0VudGl0eSwgR29vZElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgSGFyYm9yVUkgfSBmcm9tICcuLi91aSc7XG5cbmludGVyZmFjZSBXaW5kUmliYm9uIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGxlbmd0aDogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRGhvd1Zpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhZGdlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGJhZGdlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHNlbGVjdFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJvYk9mZnNldDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRmxvYXRpbmdDcmF0ZVZmeCB7XG4gIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEhhcmJvclNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBIYXJib3JTaW11bGF0aW9uO1xuICBwcml2YXRlIHVpITogSGFyYm9yVUk7XG5cbiAgcHJpdmF0ZSBzZWFUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgbGFuZFRpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBzZWF3YWxsR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdpbmRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2FrZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB2YW5lQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB2YW5lQXJyb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdmFuZUN1cnJlbnRBbmdsZSA9IC1NYXRoLlBJIC8gNDtcblxuICBwcml2YXRlIHdhcmVob3VzZUxhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgZGhvd1Zpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgRGhvd1Zpc3VhbD4oKTtcbiAgcHJpdmF0ZSByaWJib25zOiBXaW5kUmliYm9uW10gPSBbXTtcbiAgcHJpdmF0ZSBmbG9hdGluZ0NyYXRlczogRmxvYXRpbmdDcmF0ZVZmeFtdID0gW107XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG5cbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kITogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvbkRhbWFnZUJvdW5kITogKHA6IHsgZGhvd0lkOiBzdHJpbmc7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBnb29kOiBHb29kSWQgfCBudWxsIH0pID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdIYXJib3JTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZENvbnRleHQoc2ltOiBIYXJib3JTaW11bGF0aW9uLCB1aTogSGFyYm9yVUkpOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLnVpID0gdWk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NlYV90aWxlJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9zZWFfdGlsZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvcmFsX2dyb3VuZCcsICdhc3NldHMvYmFja2dyb3VuZHMvY29yYWxfZ3JvdW5kX3RpbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb3JhbF9mb3J0JywgJ2Fzc2V0cy9zcHJpdGVzL2NvcmFsX2ZvcnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXJlaG91c2UnLCAnYXNzZXRzL3Nwcml0ZXMvd2FyZWhvdXNlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGllcicsICdhc3NldHMvc3ByaXRlcy9waWVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZGhvd19tZXJjaGFudCcsICdhc3NldHMvc3ByaXRlcy9kaG93X21lcmNoYW50LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZGhvd19hcmFiaWFuJywgJ2Fzc2V0cy9zcHJpdGVzL2Rob3dfYXJhYmlhbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Rob3dfZWFzdGVybicsICdhc3NldHMvc3ByaXRlcy9kaG93X2Vhc3Rlcm4ucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuZGhvd1Zpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmZsb2F0aW5nQ3JhdGVzID0gW107XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcblxuICAgIC8vIDEuIFNlYW1sZXNzIHR1cnF1b2lzZSBJbmRpYW4gT2NlYW4gVGlsZVNwcml0ZVxuICAgIHRoaXMuc2VhVGlsZSA9IHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZShXT1JMRF9XIC8gMiwgV09STERfSCAvIDIsIFdPUkxEX1cgKyA0MDAsIFdPUkxEX0ggKyA0MDAsICdzZWFfdGlsZScpXG4gICAgICAuc2V0VGlsZVNjYWxlKDAuNDIsIDAuNDIpXG4gICAgICAuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBTdW5saXQgQ29yYWwtU3RvbmUgSGFyYm9yIFF1YXkgb24gdGhlIGxlZnRcbiAgICB0aGlzLmxhbmRUaWxlID0gdGhpcy5hZGRcbiAgICAgIC50aWxlU3ByaXRlKDE1NSwgV09STERfSCAvIDIsIDM0MCwgV09STERfSCArIDMwMCwgJ2NvcmFsX2dyb3VuZCcpXG4gICAgICAuc2V0VGlsZVNjYWxlKDAuMzIsIDAuMzIpXG4gICAgICAuc2V0RGVwdGgoMik7XG5cbiAgICAvLyBTZWF3YWxsIGVtYmFua21lbnQgJiBsYXBwaW5nIHR1cnF1b2lzZSBmb2FtIGVkZ2VcbiAgICB0aGlzLnNlYXdhbGxHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMpO1xuICAgIHRoaXMuZHJhd1NlYXdhbGwoMCk7XG5cbiAgICAvLyAzLiBDb3JhbC1TdG9uZSBGb3J0ICYgQW5pbWF0ZWQgUm9vZnRvcCBXaW5kIFZhbmVcbiAgICBjb25zdCBmb3J0ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShGT1JUX1BPUy54LCBGT1JUX1BPUy55LCAnY29yYWxfZm9ydCcpXG4gICAgICAuc2V0U2NhbGUoMC40NilcbiAgICAgIC5zZXREZXB0aCg2KTtcbiAgICBmb3J0LnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBmb3J0Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgY29uc3QgbWV0YSA9IGdldFNlYXNvbk1ldGEodGhpcy5zaW0uZ2V0Q3VycmVudFNlYXNvbigpKTtcbiAgICAgIHRoaXMudWkucHVzaFRvYXN0KGBGb3J0IFdpbmQgVmFuZTogJHttZXRhLmxhYmVsfSBcdTIwMTQgJHttZXRhLmhpbnR9YCwgJ2dvb2QnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuY3JlYXRlRm9ydFdpbmRWYW5lKCk7XG5cbiAgICAvLyA0LiBQb3J0IFdhcmVob3VzZSAoY2xpY2thYmxlIHRvIHVwZ3JhZGUpXG4gICAgY29uc3Qgd2ggPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKFdBUkVIT1VTRV9QT1MueCwgV0FSRUhPVVNFX1BPUy55LCAnd2FyZWhvdXNlJylcbiAgICAgIC5zZXRTY2FsZSgwLjU2KVxuICAgICAgLnNldERlcHRoKDYpO1xuICAgIHdoLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB3aC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMuc2ltLnVwZ3JhZGVXYXJlaG91c2UoKTtcbiAgICB9KTtcblxuICAgIHRoaXMud2FyZWhvdXNlTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoV0FSRUhPVVNFX1BPUy54LCBXQVJFSE9VU0VfUE9TLnkgKyA4NCwgJ1dhcmVob3VzZSBMdi4xJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2Y2ZWFkNCcsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMzQsIDI0LCAxOCwgMC44MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg4KTtcblxuICAgIC8vIDUuIEZvdXIgVGVhayAmIENvcmFsLVN0b25lIEhhcmJvciBQaWVyc1xuICAgIEJFUlRIX0xBWU9VVC5mb3JFYWNoKChiLCBpZHgpID0+IHtcbiAgICAgIHRoaXMuYWRkLmltYWdlKGIucGllclgsIGIucGllclksICdwaWVyJykuc2V0U2NhbGUoMC40Mikuc2V0RGVwdGgoNSk7XG4gICAgICB0aGlzLmFkZFxuICAgICAgICAudGV4dChiLnBpZXJYIC0gNTgsIGIucGllclksIGIubGFiZWwsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2Y2ZWFkNCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgzNCwgMjQsIDE4LCAwLjcyKScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgoNyk7XG5cbiAgICAgIC8vIFN1YnRsZSBiZXJ0aCBtb29yaW5nIGluZGljYXRvclxuICAgICAgY29uc3QgYmVydGhIaXQgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKGIuZG9ja1gsIGIuZG9ja1ksIDEzMCwgNjgsIDB4ZjBiOTRiLCAwLjA0KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMSwgMHhmMGI5NGIsIDAuMjIpXG4gICAgICAgIC5zZXREZXB0aCg0KTtcbiAgICAgIGJlcnRoSGl0LnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGJlcnRoSGl0Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgY29uc3QgZG9ja2VkID0gdGhpcy5zaW0uZGhvd3MuZmluZCgoZCkgPT4gZC5iZXJ0aEluZGV4ID09PSBpZHgpO1xuICAgICAgICBpZiAoZG9ja2VkKSB0aGlzLnVpLnNlbGVjdERob3coZG9ja2VkLmlkKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gNi4gU2VhIExhbmUgRGlyZWN0aW9uYWwgTGFiZWxzIG9uIHRoZSBvcGVuIEluZGlhbiBPY2VhblxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dChXT1JMRF9XIC0gMTU1LCAxMTgsICdcdTIxOTcgQXJhYmlhLCBJbmRpYSAmIENoaW5hXFxuICAgKFNhaWwgb24gU1cgTW9uc29vbiBcdTIxOTcpJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2RmZmNmOCcsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTksIDY0LCA3MiwgMC43MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDUgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg3KTtcblxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dChXT1JMRF9XIC0gMTU1LCBXT1JMRF9IIC0gMTE4LCAnXHUyMTk5IFNvZmFsYSAmIFNvdXRoIENvYXN0XFxuICAgKFNhaWwgb24gTkUgTW9uc29vbiBcdTIxOTkpJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZWZjNycsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoNDIsIDMwLCAyMCwgMC43MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDUgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg3KTtcblxuICAgIC8vIDcuIFdha2UgJiBNb25zb29uIFdpbmQgUmliYm9uIEdyYXBoaWNzIExheWVyc1xuICAgIHRoaXMud2FrZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoOCk7XG4gICAgdGhpcy53aW5kR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNik7XG4gICAgdGhpcy5pbml0V2luZFJpYmJvbnMoKTtcblxuICAgIC8vIFRhcCBlbXB0eSBvY2VhbiB0byBjbG9zZSBkaG93IHBhbmVsXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAoX3B0cjogUGhhc2VyLklucHV0LlBvaW50ZXIsIGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10pID0+IHtcbiAgICAgIGlmIChjdXJyZW50bHlPdmVyLmxlbmd0aCA9PT0gMCAmJiB0aGlzLnNpbS5zZWxlY3RlZERob3dJZCkge1xuICAgICAgICB0aGlzLnVpLnNlbGVjdERob3cobnVsbCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBEYW1hZ2UgVkZYIGxpc3RlbmVyXG4gICAgdGhpcy5vbkRhbWFnZUJvdW5kID0gKHBheWxvYWQpID0+IHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuZGhvd1Zpc3VhbHMuZ2V0KHBheWxvYWQuZGhvd0lkKTtcbiAgICAgIGlmICh2aXMpIHtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRUaW50KDB4ZmY0NDMzKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLkZJTEwpO1xuICAgICAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoMzgwLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKHZpcy5zcHJpdGUuYWN0aXZlKSB7XG4gICAgICAgICAgICB2aXMuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICBpZiAocGF5bG9hZC5nb29kKSB7XG4gICAgICAgIGNvbnN0IGljb24gPSB0aGlzLmFkZFxuICAgICAgICAgIC50ZXh0KHBheWxvYWQueCwgcGF5bG9hZC55LCBgJHtHT09EU1twYXlsb2FkLmdvb2RdLmljb259IC0xYCwge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgICBjb2xvcjogJyNmZmQyYzgnLFxuICAgICAgICAgICAgc3Ryb2tlOiAnIzJjMTIwZCcsXG4gICAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMjApO1xuICAgICAgICB0aGlzLmZsb2F0aW5nQ3JhdGVzLnB1c2goeyBnZng6IGljb24sIHZ4OiAtMTQsIHZ5OiAtMjgsIGxpZmU6IDEuOSB9KTtcbiAgICAgIH1cbiAgICB9O1xuICAgIHRoaXMuc2ltLm9uKCdkaG93LWRhbWFnZWQnLCB0aGlzLm9uRGFtYWdlQm91bmQpO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgZnJhbWluZ1xuICAgIHRoaXMub25SZXNpemVCb3VuZCA9ICgpID0+IHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG4gICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICAgIHRoaXMuc2ltLm9mZignZGhvdy1kYW1hZ2VkJywgdGhpcy5vbkRhbWFnZUJvdW5kKTtcbiAgICB9KTtcblxuICAgIHRoaXMudWkuc2V0UmVhZHlUb1N0YXJ0KCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUZvcnRXaW5kVmFuZSgpOiB2b2lkIHtcbiAgICB0aGlzLnZhbmVDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoRk9SVF9QT1MueCwgRk9SVF9QT1MueSAtIDQpLnNldERlcHRoKDEyKTtcblxuICAgIC8vIEJyYXNzIGNvbXBhc3MgcmluZyBvbiB0aGUgd2F0Y2h0b3dlclxuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHJpbmcuZmlsbFN0eWxlKDB4MjMxNzEwLCAwLjg1KTtcbiAgICByaW5nLmZpbGxDaXJjbGUoMCwgMCwgMjYpO1xuICAgIHJpbmcubGluZVN0eWxlKDIuNSwgMHhmMGI5NGIsIDEpO1xuICAgIHJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIDI2KTtcbiAgICB0aGlzLnZhbmVDb250YWluZXIuYWRkKHJpbmcpO1xuXG4gICAgY29uc3QgbkxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0xOCwgJ04nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZlNGEzJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy52YW5lQ29udGFpbmVyLmFkZChuTGFiZWwpO1xuXG4gICAgdGhpcy52YW5lQXJyb3cgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMudmFuZUFycm93LmZpbGxTdHlsZSgweGY1Yzg1YywgMSk7XG4gICAgdGhpcy52YW5lQXJyb3cubGluZVN0eWxlKDEuNSwgMHgzYTIyMTAsIDEpO1xuICAgIC8vIEFycm93IHBvaW50aW5nIHJpZ2h0IChhbmdsZSA9IDApXG4gICAgdGhpcy52YW5lQXJyb3cuYmVnaW5QYXRoKCk7XG4gICAgdGhpcy52YW5lQXJyb3cubW92ZVRvKDE5LCAwKTtcbiAgICB0aGlzLnZhbmVBcnJvdy5saW5lVG8oLTQsIC03KTtcbiAgICB0aGlzLnZhbmVBcnJvdy5saW5lVG8oLTEsIDApO1xuICAgIHRoaXMudmFuZUFycm93LmxpbmVUbygtNCwgNyk7XG4gICAgdGhpcy52YW5lQXJyb3cuY2xvc2VQYXRoKCk7XG4gICAgdGhpcy52YW5lQXJyb3cuZmlsbFBhdGgoKTtcbiAgICB0aGlzLnZhbmVBcnJvdy5zdHJva2VQYXRoKCk7XG4gICAgdGhpcy52YW5lQXJyb3cubGluZVN0eWxlKDIuNSwgMHhmNWM4NWMsIDEpO1xuICAgIHRoaXMudmFuZUFycm93LmxpbmVCZXR3ZWVuKC0xNSwgMCwgNiwgMCk7XG4gICAgdGhpcy52YW5lQ29udGFpbmVyLmFkZCh0aGlzLnZhbmVBcnJvdyk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoRk9SVF9QT1MueCwgRk9SVF9QT1MueSArIDEwMiwgJ0tpbHdhIEZvcnQgJiBWYW5lJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2Y2ZWFkNCcsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMzQsIDI0LCAxOCwgMC44MiknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg4KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NlYXdhbGwodGltZTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuc2Vhd2FsbEdmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgLy8gQ29yYWwtc3RvbmUgbWFzb25yeSBlZGdlIGF0IHggPSAzMjJcbiAgICBnLmZpbGxTdHlsZSgweGI1OGQ2MywgMSk7XG4gICAgZy5maWxsUmVjdCgzMTIsIC0xMjAsIDE2LCBXT1JMRF9IICsgMjQwKTtcbiAgICBnLmZpbGxTdHlsZSgweDdjNWMzZSwgMSk7XG4gICAgZy5maWxsUmVjdCgzMjYsIC0xMjAsIDUsIFdPUkxEX0ggKyAyNDApO1xuXG4gICAgLy8gR2VudGxlIGFuaW1hdGVkIHR1cnF1b2lzZSBzZWFmb2FtIGFsb25nIHRoZSBxdWF5IHdhbGxcbiAgICBnLmxpbmVTdHlsZSgzLCAweGRmZmNmOCwgMC40OCk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBmb3IgKGxldCB5ID0gLTQwOyB5IDw9IFdPUkxEX0ggKyA0MDsgeSArPSAyMikge1xuICAgICAgY29uc3Qgd2F2ZVggPSAzMzQgKyBNYXRoLnNpbih0aW1lICogMi40ICsgeSAqIDAuMDQpICogMy41O1xuICAgICAgaWYgKHkgPT09IC00MCkgZy5tb3ZlVG8od2F2ZVgsIHkpO1xuICAgICAgZWxzZSBnLmxpbmVUbyh3YXZlWCwgeSk7XG4gICAgfVxuICAgIGcuc3Ryb2tlUGF0aCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBpbml0V2luZFJpYmJvbnMoKTogdm9pZCB7XG4gICAgdGhpcy5yaWJib25zID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyMDsgaSsrKSB7XG4gICAgICB0aGlzLnJpYmJvbnMucHVzaCh7XG4gICAgICAgIHg6IDM2MCArIE1hdGgucmFuZG9tKCkgKiAoV09STERfVyAtIDM2MCksXG4gICAgICAgIHk6IDYwICsgTWF0aC5yYW5kb20oKSAqIChXT1JMRF9IIC0gMTIwKSxcbiAgICAgICAgbGVuZ3RoOiA2NSArIE1hdGgucmFuZG9tKCkgKiA1NSxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgICAgc3BlZWQ6IDcyICsgTWF0aC5yYW5kb20oKSAqIDQ4LFxuICAgICAgICBhbHBoYTogMC4yNSArIE1hdGgucmFuZG9tKCkgKiAwLjMsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbWVyYUxheW91dCgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IHpvb20gPSBNYXRoLm1pbih2dyAvIFdPUkxEX1csIHZoIC8gV09STERfSCk7XG4gICAgY2FtLnNldFpvb20oTWF0aC5tYXgoMC40NSwgem9vbSkpO1xuICAgIGNhbS5jZW50ZXJPbihXT1JMRF9XIC8gMiwgV09STERfSCAvIDIpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhTXMgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG5cbiAgICAvLyBBZHZhbmNlIHNpbXVsYXRpb25cbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIC8vIEFuaW1hdGUgc2VhIGN1cnJlbnRzICYgc2Vhd2FsbCBmb2FtXG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5zaW0uZ2V0Q3VycmVudFNlYXNvbigpO1xuICAgIGNvbnN0IG1ldGEgPSBnZXRTZWFzb25NZXRhKHNlYXNvbik7XG4gICAgY29uc3QgZHJpZnRTcGVlZCA9IHNlYXNvbiA9PT0gJ2RvbGRydW1zJyA/IDYgOiAyMjtcbiAgICBjb25zdCBkcmlmdEFuZ2xlID0gc2Vhc29uID09PSAnZG9sZHJ1bXMnID8gdGhpcy5lbGFwc2VkICogMC4yNSA6IG1ldGEud2luZEFuZ2xlUmFkO1xuICAgIHRoaXMuc2VhVGlsZS50aWxlUG9zaXRpb25YIC09IE1hdGguY29zKGRyaWZ0QW5nbGUpICogZHJpZnRTcGVlZCAqIGR0O1xuICAgIHRoaXMuc2VhVGlsZS50aWxlUG9zaXRpb25ZIC09IE1hdGguc2luKGRyaWZ0QW5nbGUpICogZHJpZnRTcGVlZCAqIGR0O1xuICAgIHRoaXMuZHJhd1NlYXdhbGwodGhpcy5lbGFwc2VkKTtcblxuICAgIC8vIFJvdGF0ZSBmb3J0IHdpbmQgdmFuZSBzbW9vdGhseVxuICAgIGNvbnN0IHRhcmdldFZhbmUgPVxuICAgICAgc2Vhc29uID09PSAnZG9sZHJ1bXMnID8gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMS40KSAqIDEuNCA6IG1ldGEud2luZEFuZ2xlUmFkO1xuICAgIHRoaXMudmFuZUN1cnJlbnRBbmdsZSA9IFBoYXNlci5NYXRoLkFuZ2xlLlJvdGF0ZVRvKFxuICAgICAgdGhpcy52YW5lQ3VycmVudEFuZ2xlLFxuICAgICAgdGFyZ2V0VmFuZSxcbiAgICAgIGR0ICogMi42XG4gICAgKTtcbiAgICB0aGlzLnZhbmVBcnJvdy5zZXRSb3RhdGlvbih0aGlzLnZhbmVDdXJyZW50QW5nbGUpO1xuXG4gICAgLy8gVXBkYXRlIHdhcmVob3VzZSBiYWRnZVxuICAgIHRoaXMud2FyZWhvdXNlTGFiZWwuc2V0VGV4dChcbiAgICAgIGBXYXJlaG91c2UgTHYuJHt0aGlzLnNpbS5zdGF0cy53YXJlaG91c2VMZXZlbH0gKCR7dGhpcy5zaW0ud2FyZWhvdXNlLmxlbmd0aH0vJHt0aGlzLnNpbS5zdGF0cy53YXJlaG91c2VDYXBhY2l0eX0pYFxuICAgICk7XG5cbiAgICAvLyBTeW5jIERob3cgU3ByaXRlcyAmIFdha2VzXG4gICAgdGhpcy5zeW5jRGhvd3MoZHQpO1xuXG4gICAgLy8gRHJhdyBBbmltYXRlZCBNb25zb29uIFdpbmQgUmliYm9uc1xuICAgIHRoaXMuZHJhd1dpbmRSaWJib25zKGR0LCBzZWFzb24sIG1ldGEud2luZEFuZ2xlUmFkKTtcblxuICAgIC8vIFVwZGF0ZSBmbG9hdGluZyBkYW1hZ2UgY2FyZ28gVkZYXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZmxvYXRpbmdDcmF0ZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGZjID0gdGhpcy5mbG9hdGluZ0NyYXRlc1tpXTtcbiAgICAgIGZjLmxpZmUgLT0gZHQ7XG4gICAgICBmYy5nZngueCArPSBmYy52eCAqIGR0O1xuICAgICAgZmMuZ2Z4LnkgKz0gZmMudnkgKiBkdDtcbiAgICAgIGZjLmdmeC5zZXRBbHBoYShNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBmYy5saWZlKSkpO1xuICAgICAgaWYgKGZjLmxpZmUgPD0gMCkge1xuICAgICAgICBmYy5nZnguZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmZsb2F0aW5nQ3JhdGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNEaG93cyhfZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQodGhpcy5zaW0uZGhvd3MubWFwKChkKSA9PiBkLmlkKSk7XG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy5kaG93VmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgdmlzLmNvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZGhvd1Zpc3VhbHMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLndha2VHZnguY2xlYXIoKTtcblxuICAgIGZvciAoY29uc3QgZGhvdyBvZiB0aGlzLnNpbS5kaG93cykge1xuICAgICAgbGV0IHZpcyA9IHRoaXMuZGhvd1Zpc3VhbHMuZ2V0KGRob3cuaWQpO1xuICAgICAgaWYgKCF2aXMpIHtcbiAgICAgICAgdmlzID0gdGhpcy5jcmVhdGVEaG93VmlzdWFsKGRob3cpO1xuICAgICAgICB0aGlzLmRob3dWaXN1YWxzLnNldChkaG93LmlkLCB2aXMpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBib2IgPSBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyLjYgKyB2aXMuYm9iT2Zmc2V0KSAqIDIuMjtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24oZGhvdy54LCBkaG93LnkgKyBib2IpO1xuICAgICAgdmlzLnNwcml0ZS5zZXRSb3RhdGlvbihkaG93LmFuZ2xlKTtcblxuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHRoaXMuc2ltLnNlbGVjdGVkRGhvd0lkID09PSBkaG93LmlkO1xuICAgICAgdmlzLnNlbGVjdFJpbmcuc2V0VmlzaWJsZShpc1NlbGVjdGVkKTtcbiAgICAgIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICAgIHZpcy5zZWxlY3RSaW5nLnNldFNjYWxlKDEgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA1KSAqIDAuMDUpO1xuICAgICAgfVxuXG4gICAgICAvLyBTdGF0dXMgYmFkZ2VcbiAgICAgIGNvbnN0IGJhZGdlSW5mbyA9IHRoaXMuZ2V0RGhvd0JhZGdlKGRob3cpO1xuICAgICAgaWYgKGJhZGdlSW5mbykge1xuICAgICAgICB2aXMuYmFkZ2VCZy5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dChiYWRnZUluZm8udGV4dCk7XG4gICAgICAgIHZpcy5iYWRnZUJnLnNldEZpbGxTdHlsZShiYWRnZUluZm8uYmcsIDAuOTIpO1xuICAgICAgICB2aXMuYmFkZ2VCZy5zZXRTaXplKE1hdGgubWF4KDc2LCB2aXMuYmFkZ2VUZXh0LndpZHRoICsgMTQpLCAyMik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuYmFkZ2VCZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cblxuICAgICAgLy8gV2F0ZXIgd2FrZSBiZWhpbmQgbW92aW5nIHNoaXBzXG4gICAgICBpZiAoZGhvdy5waGFzZSA9PT0gJ2FwcHJvYWNoaW5nJyB8fCBkaG93LnBoYXNlID09PSAnZGVwYXJ0aW5nJykge1xuICAgICAgICBjb25zdCBiYWNrWCA9IGRob3cueCAtIE1hdGguY29zKGRob3cuYW5nbGUpICogNDY7XG4gICAgICAgIGNvbnN0IGJhY2tZID0gZGhvdy55IC0gTWF0aC5zaW4oZGhvdy5hbmdsZSkgKiA0NjtcbiAgICAgICAgY29uc3QgcGVycFggPSAtTWF0aC5zaW4oZGhvdy5hbmdsZSk7XG4gICAgICAgIGNvbnN0IHBlcnBZID0gTWF0aC5jb3MoZGhvdy5hbmdsZSk7XG4gICAgICAgIHRoaXMud2FrZUdmeC5saW5lU3R5bGUoMi41LCAweGU4ZmZmZCwgMC40NSk7XG4gICAgICAgIHRoaXMud2FrZUdmeC5saW5lQmV0d2VlbihcbiAgICAgICAgICBiYWNrWCArIHBlcnBYICogOCxcbiAgICAgICAgICBiYWNrWSArIHBlcnBZICogOCxcbiAgICAgICAgICBiYWNrWCAtIE1hdGguY29zKGRob3cuYW5nbGUpICogMzQgKyBwZXJwWCAqIDE4LFxuICAgICAgICAgIGJhY2tZIC0gTWF0aC5zaW4oZGhvdy5hbmdsZSkgKiAzNCArIHBlcnBZICogMThcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy53YWtlR2Z4LmxpbmVCZXR3ZWVuKFxuICAgICAgICAgIGJhY2tYIC0gcGVycFggKiA4LFxuICAgICAgICAgIGJhY2tZIC0gcGVycFkgKiA4LFxuICAgICAgICAgIGJhY2tYIC0gTWF0aC5jb3MoZGhvdy5hbmdsZSkgKiAzNCAtIHBlcnBYICogMTgsXG4gICAgICAgICAgYmFja1kgLSBNYXRoLnNpbihkaG93LmFuZ2xlKSAqIDM0IC0gcGVycFkgKiAxOFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0RGhvd0JhZGdlKGRob3c6IERob3dFbnRpdHkpOiB7IHRleHQ6IHN0cmluZzsgYmc6IG51bWJlciB9IHwgbnVsbCB7XG4gICAgc3dpdGNoIChkaG93LnBoYXNlKSB7XG4gICAgICBjYXNlICdkb2NrZWRfY3VzdG9tcyc6XG4gICAgICAgIHJldHVybiB7IHRleHQ6ICchIEN1c3RvbXMnLCBiZzogMHhjOTdiMWUgfTtcbiAgICAgIGNhc2UgJ2RvY2tlZF9yZWFkeSc6XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgdGV4dDogZGhvdy5vdXRib3VuZENhcmdvID8gYFx1MjY5MyBMb2FkZWQgKCR7ZGhvdy5vdXRib3VuZENhcmdvLnF0eX0pYCA6ICdcdTI2OTMgTG9hZCAmIFNhaWwnLFxuICAgICAgICAgIGJnOiAweDFkNmY2YSxcbiAgICAgICAgfTtcbiAgICAgIGNhc2UgJ3F1ZXVlZF9tb25zb29uJzpcbiAgICAgICAgcmV0dXJuIHsgdGV4dDogJ1x1MjNGMyBRdWV1ZWQnLCBiZzogMHgzYjU5OTggfTtcbiAgICAgIGNhc2UgJ2hvbGRpbmdfb2Zmc2hvcmUnOlxuICAgICAgICByZXR1cm4geyB0ZXh0OiAnXHUyNkEwIE9mZnNob3JlJywgYmc6IDB4YjgzYjJhIH07XG4gICAgICBkZWZhdWx0OlxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZURob3dWaXN1YWwoZGhvdzogRGhvd0VudGl0eSk6IERob3dWaXN1YWwge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcihkaG93LngsIGRob3cueSkuc2V0RGVwdGgoMTApO1xuXG4gICAgY29uc3Qgc2VsZWN0UmluZyA9IHRoaXMuYWRkXG4gICAgICAuY2lyY2xlKDAsIDAsIDYyLCAweGYwYjk0YiwgMC4xNClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgyLjUsIDB4ZmZlNGEzLCAwLjk1KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gTWF0Y2ggMToxIHBpeGVsIHNjYWxlIGFjcm9zcyBiYXNlICg1MTJ4MjU2KSBhbmQgZm9ya2VkICg1MTJ4MTI4KSBkaG93c1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIGRob3cudGV4dHVyZUtleSkuc2V0U2NhbGUoMC4zNik7XG4gICAgc3ByaXRlLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBzcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLnVpLnNlbGVjdERob3coZGhvdy5pZCk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgLTQwLCA4NiwgMjIsIDB4MjMxNzEwLCAwLjkpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMS4yLCAweGYwYjk0YiwgMC45KTtcbiAgICBjb25zdCBiYWRnZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTQwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjZlMycsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29udGFpbmVyLmFkZChbc2VsZWN0UmluZywgc3ByaXRlLCBiYWRnZUJnLCBiYWRnZVRleHRdKTtcblxuICAgIHJldHVybiB7XG4gICAgICBjb250YWluZXIsXG4gICAgICBzcHJpdGUsXG4gICAgICBiYWRnZUJnLFxuICAgICAgYmFkZ2VUZXh0LFxuICAgICAgc2VsZWN0UmluZyxcbiAgICAgIGJvYk9mZnNldDogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGRyYXdXaW5kUmliYm9ucyhkdDogbnVtYmVyLCBzZWFzb246IHN0cmluZywgYW5nbGVSYWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLndpbmRHZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgY29uc3QgaXNEb2xkcnVtcyA9IHNlYXNvbiA9PT0gJ2RvbGRydW1zJztcbiAgICBjb25zdCBjb2xvciA9XG4gICAgICBzZWFzb24gPT09ICdzd19tb25zb29uJyA/IDB4ZDlmZmY5IDogc2Vhc29uID09PSAnbmVfbW9uc29vbicgPyAweGZmZjBjNCA6IDB4ZmZjZmM0O1xuXG4gICAgY29uc3QgZGlyWCA9IE1hdGguY29zKGFuZ2xlUmFkKTtcbiAgICBjb25zdCBkaXJZID0gTWF0aC5zaW4oYW5nbGVSYWQpO1xuICAgIGNvbnN0IHBlcnBYID0gLWRpclk7XG4gICAgY29uc3QgcGVycFkgPSBkaXJYO1xuXG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMucmliYm9ucykge1xuICAgICAgci5waGFzZSArPSBkdCAqIDMuMjtcblxuICAgICAgaWYgKGlzRG9sZHJ1bXMpIHtcbiAgICAgICAgLy8gR2VudGxlIGxhenkgc3dpcmxpbmcgZWRkaWVzXG4gICAgICAgIHIueCArPSBNYXRoLmNvcyhyLnBoYXNlICogMC41KSAqIDE0ICogZHQ7XG4gICAgICAgIHIueSArPSBNYXRoLnNpbihyLnBoYXNlICogMC41KSAqIDE0ICogZHQ7XG4gICAgICAgIGcubGluZVN0eWxlKDIsIGNvbG9yLCByLmFscGhhICogMC42NSk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGNvbnN0IHJhZCA9IDE4O1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8PSAxMDsgaSsrKSB7XG4gICAgICAgICAgY29uc3QgYSA9IHIucGhhc2UgKyAoaSAvIDEwKSAqIE1hdGguUEkgKiAxLjM7XG4gICAgICAgICAgY29uc3QgcHggPSByLnggKyBNYXRoLmNvcyhhKSAqIHJhZDtcbiAgICAgICAgICBjb25zdCBweSA9IHIueSArIE1hdGguc2luKGEpICogcmFkO1xuICAgICAgICAgIGlmIChpID09PSAwKSBnLm1vdmVUbyhweCwgcHkpO1xuICAgICAgICAgIGVsc2UgZy5saW5lVG8ocHgsIHB5KTtcbiAgICAgICAgfVxuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHIueCArPSBkaXJYICogci5zcGVlZCAqIGR0O1xuICAgICAgICByLnkgKz0gZGlyWSAqIHIuc3BlZWQgKiBkdDtcblxuICAgICAgICAvLyBXcmFwIGFyb3VuZCB0aGUgc2VhIGFyZWEgY2xlYW5seVxuICAgICAgICBpZiAoci54ID4gV09STERfVyArIDgwKSByLnggPSAzNDA7XG4gICAgICAgIGlmIChyLnggPCAzMzApIHIueCA9IFdPUkxEX1cgKyA2MDtcbiAgICAgICAgaWYgKHIueSA8IC00MCkgci55ID0gV09STERfSCArIDQwO1xuICAgICAgICBpZiAoci55ID4gV09STERfSCArIDQwKSByLnkgPSAtNDA7XG5cbiAgICAgICAgZy5saW5lU3R5bGUoMi40LCBjb2xvciwgci5hbHBoYSk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gODtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHQgPSBpIC8gc3RlcHM7XG4gICAgICAgICAgY29uc3QgYWxvbmcgPSAodCAtIDAuNSkgKiByLmxlbmd0aDtcbiAgICAgICAgICBjb25zdCB3YXZlID0gTWF0aC5zaW4odCAqIE1hdGguUEkgKiAyICsgci5waGFzZSkgKiA1LjU7XG4gICAgICAgICAgY29uc3QgcHggPSByLnggKyBkaXJYICogYWxvbmcgKyBwZXJwWCAqIHdhdmU7XG4gICAgICAgICAgY29uc3QgcHkgPSByLnkgKyBkaXJZICogYWxvbmcgKyBwZXJwWSAqIHdhdmU7XG4gICAgICAgICAgaWYgKGkgPT09IDApIGcubW92ZVRvKHB4LCBweSk7XG4gICAgICAgICAgZWxzZSBnLmxpbmVUbyhweCwgcHkpO1xuICAgICAgICB9XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAgIC8vIFNtYWxsIGFycm93aGVhZCB0aXAgYXQgZnJvbnQgb2YgcmliYm9uXG4gICAgICAgIGNvbnN0IHRpcFggPSByLnggKyBkaXJYICogKHIubGVuZ3RoICogMC41KTtcbiAgICAgICAgY29uc3QgdGlwWSA9IHIueSArIGRpclkgKiAoci5sZW5ndGggKiAwLjUpO1xuICAgICAgICBnLmxpbmVTdHlsZSgyLCBjb2xvciwgci5hbHBoYSAqIDEuMTUpO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKHRpcFgsIHRpcFksIHRpcFggLSBkaXJYICogNyArIHBlcnBYICogNCwgdGlwWSAtIGRpclkgKiA3ICsgcGVycFkgKiA0KTtcbiAgICAgICAgZy5saW5lQmV0d2Vlbih0aXBYLCB0aXBZLCB0aXBYIC0gZGlyWCAqIDcgLSBwZXJwWCAqIDQsIHRpcFkgLSBkaXJZICogNyAtIHBlcnBZICogNCk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIEJFUlRIX0xBWU9VVCxcbiAgQ0FQVEFJTl9OQU1FUyxcbiAgR09PRF9PUkRFUixcbiAgR09PRFMsXG4gIE1PTlRIX0RVUkFUSU9OX1NFQyxcbiAgTU9OVEhTLFxuICBQQVJUTkVSUyxcbiAgU0hJUF9OQU1FUyxcbiAgV0FSRUhPVVNFX1VQR1JBREVTLFxuICBXT1JMRF9ILFxuICBXT1JMRF9XLFxuICBldmFsdWF0ZVdpbmQsXG4gIGdldFNlYXNvbkZvck1vbnRoLFxufSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHtcbiAgRGhvd0VudGl0eSxcbiAgRGlzcHV0ZUV2ZW50LFxuICBHb29kSWQsXG4gIEhhcmJvclN0YXRzLFxuICBMYW5lRGlyZWN0aW9uLFxuICBTYXZlZFJlY29yZHMsXG4gIFNlYXNvblR5cGUsXG4gIFRyYWRlUGFydG5lcklkLFxuICBXYXJlaG91c2VDcmF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRmxvYXRpbmdDYXJnb0Ryb3Age1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgZ29vZDogR29vZElkO1xufVxuXG5leHBvcnQgY2xhc3MgSGFyYm9yU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlciB7XG4gIHB1YmxpYyBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInID0gJ3RpdGxlJztcbiAgcHVibGljIHNwZWVkTXVsdGlwbGllciA9IDE7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcbiAgcHVibGljIG1vZGFsUGF1c2VkID0gZmFsc2U7XG5cbiAgcHVibGljIHN0YXRzOiBIYXJib3JTdGF0cyA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRzKCk7XG4gIHB1YmxpYyB3YXJlaG91c2U6IFdhcmVob3VzZUNyYXRlW10gPSBbXTtcbiAgcHVibGljIGRob3dzOiBEaG93RW50aXR5W10gPSBbXTtcbiAgcHVibGljIHNlbGVjdGVkRGhvd0lkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGFjdGl2ZURpc3B1dGU6IERpc3B1dGVFdmVudCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgcmVjb3JkczogU2F2ZWRSZWNvcmRzID0geyBiZXN0Vm9sdW1lOiAwLCBiZXN0R29sZDogMCwgYmVzdFllYXJzOiAxIH07XG5cbiAgcHJpdmF0ZSBuZXh0SWQgPSAxO1xuICBwcml2YXRlIHNwYXduVGltZXIgPSAwO1xuICBwcml2YXRlIHJuZ1NlZWQgPSAxMzM3O1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zZXR1cERlbW9IYXJib3IoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmFuZCgpOiBudW1iZXIge1xuICAgIC8vIERldGVybWluaXN0aWMgTENHIGZvciBwcmVkaWN0YWJsZSBzaW0gJiBwbGF5dGVzdGluZ1xuICAgIHRoaXMucm5nU2VlZCA9ICh0aGlzLnJuZ1NlZWQgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMucm5nU2VlZCAvIDB4MTAwMDAwMDAwO1xuICB9XG5cbiAgcHJpdmF0ZSBwaWNrPFQ+KGFycjogcmVhZG9ubHkgVFtdKTogVCB7XG4gICAgcmV0dXJuIGFycltNYXRoLmZsb29yKHRoaXMucmFuZCgpICogYXJyLmxlbmd0aCldO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdHMoKTogSGFyYm9yU3RhdHMge1xuICAgIHJldHVybiB7XG4gICAgICBnb2xkOiAyNTAsXG4gICAgICByZXB1dGF0aW9uOiA3NSxcbiAgICAgIHRyYWRlVm9sdW1lOiAwLFxuICAgICAgeWVhcjogMSxcbiAgICAgIG1vbnRoSW5kZXg6IDMsIC8vIFN0YXJ0IGluIEFwcmlsIChTVyBNb25zb29uIFx1MjE5NylcbiAgICAgIG1vbnRoUHJvZ3Jlc3M6IDAsXG4gICAgICB3YXJlaG91c2VMZXZlbDogMSxcbiAgICAgIHdhcmVob3VzZUNhcGFjaXR5OiBXQVJFSE9VU0VfVVBHUkFERVNbMF0uY2FwYWNpdHksXG4gICAgICBkaXNwdXRlc1Jlc29sdmVkOiAwLFxuICAgICAgc2hpcHNEaXNwYXRjaGVkOiAwLFxuICAgICAgc2hpcHNEYW1hZ2VkOiAwLFxuICAgICAgcGVha0dvbGQ6IDI1MCxcbiAgICAgIG1pbGVzdG9uZVJlYWNoZWQ6IGZhbHNlLFxuICAgICAgbWlsZXN0b25lRGlzbWlzc2VkOiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHNldHVwRGVtb0hhcmJvcigpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICd0aXRsZSc7XG4gICAgdGhpcy5kaG93cyA9IFtdO1xuICAgIHRoaXMud2FyZWhvdXNlID0gW107XG4gICAgdGhpcy5hY3RpdmVEaXNwdXRlID0gbnVsbDtcbiAgICB0aGlzLnNlbGVjdGVkRGhvd0lkID0gbnVsbDtcbiAgICB0aGlzLnN0YXRzID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdHMoKTtcbiAgICAvLyBQbGFjZSB0d28gc2NlbmljIGRob3dzIGluIGJlcnRocyBmb3IgdGhlIGxpdmUgdGl0bGUgYmFja2Ryb3BcbiAgICB0aGlzLnNwYXduSW5pdGlhbERvY2tlZERob3coJ2FyYWJpYScsIDAsICdkb2NrZWRfcmVhZHknLCBudWxsKTtcbiAgICB0aGlzLnNwYXduSW5pdGlhbERvY2tlZERob3coJ3NvZmFsYScsIDIsICdkb2NrZWRfY3VzdG9tcycsIHsgZ29vZDogJ2l2b3J5JywgcXR5OiAzIH0pO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJuZ1NlZWQgPSA0MjA3O1xuICAgIHRoaXMubmV4dElkID0gMTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMubW9kYWxQYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IDE7XG4gICAgdGhpcy5zdGF0cyA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRzKCk7XG4gICAgdGhpcy53YXJlaG91c2UgPSBbXTtcbiAgICB0aGlzLmRob3dzID0gW107XG4gICAgdGhpcy5hY3RpdmVEaXNwdXRlID0gbnVsbDtcbiAgICB0aGlzLnNlbGVjdGVkRGhvd0lkID0gbnVsbDtcbiAgICB0aGlzLnNwYXduVGltZXIgPSA0LjA7XG5cbiAgICAvLyBTZWVkIHN0YXJ0ZXIgd2FyZWhvdXNlIHN0b2NrIHNvIHBsYXllciBjYW4gaW1tZWRpYXRlbHkgbG9hZCBhbiBvdXRib3VuZCBkaG93IVxuICAgIHRoaXMuYWRkQ3JhdGVzVG9XYXJlaG91c2UoJ2l2b3J5JywgMywgMTAwKTtcbiAgICB0aGlzLmFkZENyYXRlc1RvV2FyZWhvdXNlKCdnb2xkJywgMiwgMTAwKTtcbiAgICB0aGlzLmFkZENyYXRlc1RvV2FyZWhvdXNlKCdzcGljZXMnLCAyLCA4NSk7XG5cbiAgICAvLyBCZXJ0aCAwOiBBbiBBcmFiaWFuIGRob3cgcmVhZHkgdG8gbG9hZCBJdm9yeS9Hb2xkIGFuZCBjYXRjaCB0aGUgYWN0aXZlIFNXIE1vbnNvb24gXHUyMTk3IVxuICAgIHRoaXMuc3Bhd25Jbml0aWFsRG9ja2VkRGhvdygnYXJhYmlhJywgMCwgJ2RvY2tlZF9yZWFkeScsIG51bGwpO1xuICAgIC8vIEJlcnRoIDI6IEEgU29mYWxhIGRob3cganVzdCBhcnJpdmVkIGF3YWl0aW5nIGN1c3RvbXMgY2xlYXJhbmNlIVxuICAgIHRoaXMuc3Bhd25Jbml0aWFsRG9ja2VkRGhvdygnc29mYWxhJywgMiwgJ2RvY2tlZF9jdXN0b21zJywgeyBnb29kOiAnaXZvcnknLCBxdHk6IDIgfSk7XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgdGV4dDogJ1dlbGNvbWUgdG8gS2lsd2EhIFNXIE1vbnNvb24gYmxvd3MgTkUgKFx1MjE5NykuIFRhcCBhIGRvY2tlZCBkaG93IHRvIGNsZWFyIGN1c3RvbXMgb3IgZGlzcGF0Y2ghJyxcbiAgICAgIHRvbmU6ICdnb29kJyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Jbml0aWFsRG9ja2VkRGhvdyhcbiAgICBwYXJ0bmVySWQ6IFRyYWRlUGFydG5lcklkLFxuICAgIGJlcnRoSW5kZXg6IG51bWJlcixcbiAgICBwaGFzZTogJ2RvY2tlZF9jdXN0b21zJyB8ICdkb2NrZWRfcmVhZHknLFxuICAgIGluYm91bmRDYXJnbzogeyBnb29kOiBHb29kSWQ7IHF0eTogbnVtYmVyIH0gfCBudWxsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHBhcnRuZXIgPSBQQVJUTkVSU1twYXJ0bmVySWRdO1xuICAgIGNvbnN0IGJlcnRoID0gQkVSVEhfTEFZT1VUW2JlcnRoSW5kZXhdO1xuICAgIGNvbnN0IGlkID0gYGRob3dfJHt0aGlzLm5leHRJZCsrfWA7XG4gICAgdGhpcy5kaG93cy5wdXNoKHtcbiAgICAgIGlkLFxuICAgICAgbmFtZTogdGhpcy5waWNrKFNISVBfTkFNRVNbcGFydG5lcklkXSksXG4gICAgICBjYXB0YWluTmFtZTogdGhpcy5waWNrKENBUFRBSU5fTkFNRVMpLFxuICAgICAgcGFydG5lcklkLFxuICAgICAgbGFuZTogcGFydG5lci5sYW5lLFxuICAgICAgdGV4dHVyZUtleTogcGFydG5lci5kaG93VGV4dHVyZSxcbiAgICAgIHBoYXNlLFxuICAgICAgYmVydGhJbmRleCxcbiAgICAgIHg6IGJlcnRoLmRvY2tYLFxuICAgICAgeTogYmVydGguZG9ja1ksXG4gICAgICB0YXJnZXRYOiBiZXJ0aC5kb2NrWCxcbiAgICAgIHRhcmdldFk6IGJlcnRoLmRvY2tZLFxuICAgICAgYW5nbGU6IDAsXG4gICAgICBodWxsOiAxMDAsXG4gICAgICBpbmJvdW5kQ2FyZ28sXG4gICAgICBvdXRib3VuZENhcmdvOiBudWxsLFxuICAgICAgY3VzdG9tc0NsZWFyZWQ6IHBoYXNlID09PSAnZG9ja2VkX3JlYWR5JyxcbiAgICAgIHRhcmlmZkFwcGxpZWQ6IHBoYXNlID09PSAnZG9ja2VkX3JlYWR5JyA/IDAuMTIgOiAwLFxuICAgICAgZGFtYWdlZFRoaXNUcmlwOiBmYWxzZSxcbiAgICAgIHdhaXRNb250aHM6IDAsXG4gICAgICBzcGVlZDogOTUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q3VycmVudFNlYXNvbigpOiBTZWFzb25UeXBlIHtcbiAgICByZXR1cm4gZ2V0U2Vhc29uRm9yTW9udGgodGhpcy5zdGF0cy5tb250aEluZGV4KTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRNb250aE5hbWUoKTogc3RyaW5nIHtcbiAgICByZXR1cm4gTU9OVEhTW3RoaXMuc3RhdHMubW9udGhJbmRleF07XG4gIH1cblxuICBwdWJsaWMgaXNFZmZlY3RpdmVQYXVzZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5tb2RhbFBhdXNlZDtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0U2VjOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIC8vIEdlbnRsZSBpZGxlIGFuaW1hdGlvbiB0aW1lIG9ubHk7IG5vIGNhbGVuZGFyIHByb2dyZXNzaW9uXG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLmlzRWZmZWN0aXZlUGF1c2VkKCkpIHJldHVybjtcblxuICAgIGNvbnN0IGR0ID0gZHRTZWMgKiB0aGlzLnNwZWVkTXVsdGlwbGllcjtcblxuICAgIC8vIDEuIEFkdmFuY2UgQ2FsZW5kYXJcbiAgICB0aGlzLnN0YXRzLm1vbnRoUHJvZ3Jlc3MgKz0gZHQgLyBNT05USF9EVVJBVElPTl9TRUM7XG4gICAgd2hpbGUgKHRoaXMuc3RhdHMubW9udGhQcm9ncmVzcyA+PSAxKSB7XG4gICAgICB0aGlzLnN0YXRzLm1vbnRoUHJvZ3Jlc3MgLT0gMTtcbiAgICAgIHRoaXMuYWR2YW5jZU1vbnRoKCk7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDIuIFNwYXduIGluY29taW5nIGRob3dzIHBlcmlvZGljYWxseVxuICAgIHRoaXMuc3Bhd25UaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5zcGF3blRpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMudHJ5U3Bhd25JbmNvbWluZ0Rob3coKTtcbiAgICAgIHRoaXMuc3Bhd25UaW1lciA9IDcuNSArIHRoaXMucmFuZCgpICogNC41O1xuICAgIH1cblxuICAgIC8vIDMuIE1vdmUgYWN0aXZlIGRob3dzIChhcHByb2FjaGluZyAvIGRlcGFydGluZylcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLmdldEN1cnJlbnRTZWFzb24oKTtcbiAgICBjb25zdCB0b1JlbW92ZTogc3RyaW5nW10gPSBbXTtcblxuICAgIGZvciAoY29uc3QgZGhvdyBvZiB0aGlzLmRob3dzKSB7XG4gICAgICBpZiAoZGhvdy5waGFzZSA9PT0gJ2FwcHJvYWNoaW5nJyB8fCBkaG93LnBoYXNlID09PSAnZGVwYXJ0aW5nJykge1xuICAgICAgICBjb25zdCBkeCA9IGRob3cudGFyZ2V0WCAtIGRob3cueDtcbiAgICAgICAgY29uc3QgZHkgPSBkaG93LnRhcmdldFkgLSBkaG93Lnk7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG5cbiAgICAgICAgY29uc3Qgd2luZENoZWNrID0gZXZhbHVhdGVXaW5kKFxuICAgICAgICAgIHNlYXNvbixcbiAgICAgICAgICBkaG93LmxhbmUsXG4gICAgICAgICAgZGhvdy5waGFzZSA9PT0gJ2FwcHJvYWNoaW5nJyA/ICdhcnJpdmUnIDogJ2RlcGFydCdcbiAgICAgICAgKTtcbiAgICAgICAgY29uc3Qgc3BlZWRGYWN0b3IgPVxuICAgICAgICAgIHdpbmRDaGVjayA9PT0gJ2Zhdm9yYWJsZScgPyAxLjE1IDogd2luZENoZWNrID09PSAnZG9sZHJ1bXMnID8gMC41NSA6IDAuNDU7XG4gICAgICAgIGNvbnN0IG1vdmVTdGVwID0gZGhvdy5zcGVlZCAqIHNwZWVkRmFjdG9yICogZHQ7XG5cbiAgICAgICAgLy8gQ2hlY2sgbWlkLXBhc3NhZ2UgaHVsbCBkYW1hZ2UgaWYgc2FpbGluZyBpbnRvIGJhZCB3aW5kc1xuICAgICAgICBpZiAoXG4gICAgICAgICAgIWRob3cuZGFtYWdlZFRoaXNUcmlwICYmXG4gICAgICAgICAgd2luZENoZWNrICE9PSAnZmF2b3JhYmxlJyAmJlxuICAgICAgICAgIGRob3cueCA+IDU0MCAmJlxuICAgICAgICAgIGRob3cueCA8IFdPUkxEX1cgLSAxNDBcbiAgICAgICAgKSB7XG4gICAgICAgICAgdGhpcy5pbmZsaWN0TW9uc29vbkRhbWFnZShkaG93LCB3aW5kQ2hlY2spO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGRpc3QgPD0gbW92ZVN0ZXAgKyA0KSB7XG4gICAgICAgICAgZGhvdy54ID0gZGhvdy50YXJnZXRYO1xuICAgICAgICAgIGRob3cueSA9IGRob3cudGFyZ2V0WTtcbiAgICAgICAgICBpZiAoZGhvdy5waGFzZSA9PT0gJ2FwcHJvYWNoaW5nJykge1xuICAgICAgICAgICAgdGhpcy5vbkRob3dEb2NrZWQoZGhvdyk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMub25EaG93RGVwYXJ0ZWRDb21wbGV0ZShkaG93KTtcbiAgICAgICAgICAgIHRvUmVtb3ZlLnB1c2goZGhvdy5pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGRob3cueCArPSAoZHggLyBkaXN0KSAqIG1vdmVTdGVwO1xuICAgICAgICAgIGRob3cueSArPSAoZHkgLyBkaXN0KSAqIG1vdmVTdGVwO1xuICAgICAgICAgIGRob3cuYW5nbGUgPSBNYXRoLmF0YW4yKGR5LCBkeCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodG9SZW1vdmUubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy5kaG93cyA9IHRoaXMuZGhvd3MuZmlsdGVyKChkKSA9PiAhdG9SZW1vdmUuaW5jbHVkZXMoZC5pZCkpO1xuICAgICAgaWYgKHRoaXMuc2VsZWN0ZWREaG93SWQgJiYgdG9SZW1vdmUuaW5jbHVkZXModGhpcy5zZWxlY3RlZERob3dJZCkpIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZERob3dJZCA9IG51bGw7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFkdmFuY2VNb250aCgpOiB2b2lkIHtcbiAgICBjb25zdCBwcmV2U2Vhc29uID0gdGhpcy5nZXRDdXJyZW50U2Vhc29uKCk7XG4gICAgdGhpcy5zdGF0cy5tb250aEluZGV4ID0gKHRoaXMuc3RhdHMubW9udGhJbmRleCArIDEpICUgMTI7XG4gICAgaWYgKHRoaXMuc3RhdHMubW9udGhJbmRleCA9PT0gMCkge1xuICAgICAgdGhpcy5zdGF0cy55ZWFyICs9IDE7XG4gICAgICAvLyBNb2Rlc3QgYW5udWFsIGhhcmJvciB1cGtlZXBcbiAgICAgIGNvbnN0IHVwa2VlcCA9IDI1ICsgdGhpcy5zdGF0cy53YXJlaG91c2VMZXZlbCAqIDEwO1xuICAgICAgdGhpcy5zdGF0cy5nb2xkIC09IHVwa2VlcDtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7XG4gICAgICAgIHRleHQ6IGBZZWFyICR7dGhpcy5zdGF0cy55ZWFyfSBiZWdpbnMhIEZvcnQgJiBwaWVyIHVwa2VlcDogLSR7dXBrZWVwfWcuYCxcbiAgICAgICAgdG9uZTogJ3dhcm4nLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3QgbmV3U2Vhc29uID0gdGhpcy5nZXRDdXJyZW50U2Vhc29uKCk7XG4gICAgaWYgKG5ld1NlYXNvbiAhPT0gcHJldlNlYXNvbikge1xuICAgICAgdGhpcy5lbWl0KCdzZWFzb24tc2hpZnQnLCBuZXdTZWFzb24pO1xuICAgICAgY29uc3Qgc2Vhc29uTGFiZWwgPVxuICAgICAgICBuZXdTZWFzb24gPT09ICdzd19tb25zb29uJ1xuICAgICAgICAgID8gJ1NXIE1vbnNvb24gKFx1MjE5NykgaGFzIGFycml2ZWQhIFNhaWwgTkUgdG8gQXJhYmlhLCBJbmRpYSAmIENoaW5hLidcbiAgICAgICAgICA6IG5ld1NlYXNvbiA9PT0gJ25lX21vbnNvb24nXG4gICAgICAgICAgPyAnTkUgTW9uc29vbiAoXHUyMTk5KSBoYXMgYXJyaXZlZCEgTm9ydGhlcm4gZmxlZXRzIGluYm91bmQ7IHNhaWwgU1cgdG8gU29mYWxhLidcbiAgICAgICAgICA6ICdEb2xkcnVtcyAoXHUyN0YzKSBoYXZlIGJlZ3VuISBXaW5kcyBhcmUgc2hpZnRpbmdcdTIwMTRzdG9ja3BpbGUgZ29vZHMgaW4gcG9ydC4nO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHsgdGV4dDogc2Vhc29uTGFiZWwsIHRvbmU6IG5ld1NlYXNvbiA9PT0gJ2RvbGRydW1zJyA/ICd3YXJuJyA6ICdnb29kJyB9KTtcbiAgICB9XG5cbiAgICAvLyBEZWdyYWRlIHBlcmlzaGFibGUgd2FyZWhvdXNlIGdvb2RzXG4gICAgbGV0IHNwb2lsZWRDb3VudCA9IDA7XG4gICAgY29uc3Qgc3Vydml2aW5nOiBXYXJlaG91c2VDcmF0ZVtdID0gW107XG4gICAgZm9yIChjb25zdCBjcmF0ZSBvZiB0aGlzLndhcmVob3VzZSkge1xuICAgICAgY29uc3QgZGVmID0gR09PRFNbY3JhdGUuZ29vZF07XG4gICAgICBpZiAoZGVmLnBlcmlzaGFibGVSYXRlID4gMCkge1xuICAgICAgICBjcmF0ZS5mcmVzaG5lc3MgPSBNYXRoLm1heCgwLCBjcmF0ZS5mcmVzaG5lc3MgLSBkZWYucGVyaXNoYWJsZVJhdGUpO1xuICAgICAgICBpZiAoY3JhdGUuZnJlc2huZXNzIDw9IDApIHtcbiAgICAgICAgICBzcG9pbGVkQ291bnQrKztcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgc3Vydml2aW5nLnB1c2goY3JhdGUpO1xuICAgIH1cbiAgICB0aGlzLndhcmVob3VzZSA9IHN1cnZpdmluZztcbiAgICBpZiAoc3BvaWxlZENvdW50ID4gMCkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZGFtYWdlJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICB0ZXh0OiBgJHtzcG9pbGVkQ291bnR9IHBlcmlzaGFibGUgY3JhdGUke3Nwb2lsZWRDb3VudCA+IDEgPyAncycgOiAnJ30gc3BvaWxlZCBpbiBwb3J0IHN0b3JhZ2UhYCxcbiAgICAgICAgdG9uZTogJ2RhbmdlcicsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBBdXRvLWRpc3BhdGNoIHF1ZXVlZCBkaG93cyBpZiB3aW5kIGlzIG5vdyBmYXZvcmFibGUhXG4gICAgZm9yIChjb25zdCBkaG93IG9mIHRoaXMuZGhvd3MpIHtcbiAgICAgIGlmIChkaG93LnBoYXNlID09PSAncXVldWVkX21vbnNvb24nKSB7XG4gICAgICAgIGNvbnN0IGNoZWNrID0gZXZhbHVhdGVXaW5kKG5ld1NlYXNvbiwgZGhvdy5sYW5lLCAnZGVwYXJ0Jyk7XG4gICAgICAgIGlmIChjaGVjayA9PT0gJ2Zhdm9yYWJsZScpIHtcbiAgICAgICAgICB0aGlzLmRpc3BhdGNoRGhvdyhkaG93LmlkLCB0cnVlKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChkaG93LnBoYXNlID09PSAnaG9sZGluZ19vZmZzaG9yZScpIHtcbiAgICAgICAgY29uc3QgY2hlY2sgPSBldmFsdWF0ZVdpbmQobmV3U2Vhc29uLCBkaG93LmxhbmUsICdhcnJpdmUnKTtcbiAgICAgICAgaWYgKGNoZWNrID09PSAnZmF2b3JhYmxlJykge1xuICAgICAgICAgIGNvbnN0IGZyZWVCZXJ0aCA9IHRoaXMuZmluZEZyZWVCZXJ0aCgpO1xuICAgICAgICAgIGlmIChmcmVlQmVydGggIT09IC0xKSB7XG4gICAgICAgICAgICB0aGlzLndhdmVJbkhvbGRpbmdEaG93KGRob3cuaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBkaG93LndhaXRNb250aHMgKz0gMTtcbiAgICAgICAgICBpZiAoZGhvdy53YWl0TW9udGhzID49IDMpIHtcbiAgICAgICAgICAgIC8vIENhcHRhaW4gc2FpbHMgb24gYWZ0ZXIgd2FpdGluZyB0b28gbG9uZ1xuICAgICAgICAgICAgdGhpcy5kaG93cyA9IHRoaXMuZGhvd3MuZmlsdGVyKChkKSA9PiBkLmlkICE9PSBkaG93LmlkKTtcbiAgICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7XG4gICAgICAgICAgICAgIHRleHQ6IGAke2Rob3cubmFtZX0gZGVwYXJ0ZWQgb2Zmc2hvcmUgYW5jaG9yYWdlIGFmdGVyIHdhaXRpbmcgb3V0IHRoZSB3aW5kcy5gLFxuICAgICAgICAgICAgICB0b25lOiAnd2FybicsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmNoZWNrV2luTG9zcygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kRnJlZUJlcnRoKCk6IG51bWJlciB7XG4gICAgY29uc3Qgb2NjdXBpZWQgPSBuZXcgU2V0KFxuICAgICAgdGhpcy5kaG93cy5maWx0ZXIoKGQpID0+IGQuYmVydGhJbmRleCA+PSAwKS5tYXAoKGQpID0+IGQuYmVydGhJbmRleClcbiAgICApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgQkVSVEhfTEFZT1VULmxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoIW9jY3VwaWVkLmhhcyhpKSkgcmV0dXJuIGk7XG4gICAgfVxuICAgIHJldHVybiAtMTtcbiAgfVxuXG4gIHByaXZhdGUgdHJ5U3Bhd25JbmNvbWluZ0Rob3coKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlQ291bnQgPSB0aGlzLmRob3dzLmxlbmd0aDtcbiAgICBpZiAoYWN0aXZlQ291bnQgPj0gNSkgcmV0dXJuO1xuXG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5nZXRDdXJyZW50U2Vhc29uKCk7XG4gICAgLy8gUGljayBwYXJ0bmVyOiBtb3N0bHkgZmF2b3JhYmxlIG1vbnNvb24gdHJhZmZpYywgb2NjYXNpb25hbGx5IGFuIG9mZi1zZWFzb24gcmlza3kgY2FwdGFpblxuICAgIGxldCBwYXJ0bmVySWQ6IFRyYWRlUGFydG5lcklkO1xuICAgIGNvbnN0IHJvbGwgPSB0aGlzLnJhbmQoKTtcbiAgICBpZiAoc2Vhc29uID09PSAnbmVfbW9uc29vbicpIHtcbiAgICAgIC8vIE5FIG1vbnNvb24gYnJpbmdzIEFyYWJpYSwgSW5kaWEsIENoaW5hIGZyb20gTkVcbiAgICAgIHBhcnRuZXJJZCA9IHJvbGwgPCAwLjM0ID8gJ2FyYWJpYScgOiByb2xsIDwgMC42NyA/ICdpbmRpYScgOiByb2xsIDwgMC45ID8gJ2NoaW5hJyA6ICdzb2ZhbGEnO1xuICAgIH0gZWxzZSBpZiAoc2Vhc29uID09PSAnc3dfbW9uc29vbicpIHtcbiAgICAgIC8vIFNXIG1vbnNvb24gYnJpbmdzIFNvZmFsYSBmcm9tIFNXLCBwbHVzIG9jY2FzaW9uYWwgb2ZmLXNlYXNvbiBub3J0aGVybiB0cmFkZXJcbiAgICAgIHBhcnRuZXJJZCA9IHJvbGwgPCAwLjcyID8gJ3NvZmFsYScgOiByb2xsIDwgMC44NiA/ICdhcmFiaWEnIDogJ2luZGlhJztcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gRG9sZHJ1bXM6IHJhcmUgY2F1dGlvdXMgc2hpcCB0ZXN0aW5nIHRoZSBoYXJib3JcbiAgICAgIGlmIChyb2xsID4gMC41NSkgcmV0dXJuO1xuICAgICAgcGFydG5lcklkID0gcm9sbCA8IDAuMjggPyAnc29mYWxhJyA6ICdhcmFiaWEnO1xuICAgIH1cblxuICAgIGNvbnN0IHBhcnRuZXIgPSBQQVJUTkVSU1twYXJ0bmVySWRdO1xuICAgIGNvbnN0IHdpbmRDaGVjayA9IGV2YWx1YXRlV2luZChzZWFzb24sIHBhcnRuZXIubGFuZSwgJ2Fycml2ZScpO1xuICAgIGNvbnN0IGZyZWVCZXJ0aCA9IHRoaXMuZmluZEZyZWVCZXJ0aCgpO1xuICAgIGlmIChmcmVlQmVydGggPT09IC0xICYmIHdpbmRDaGVjayA9PT0gJ2Zhdm9yYWJsZScpIHJldHVybjtcblxuICAgIGNvbnN0IHNwYXduWCA9IHBhcnRuZXIubGFuZSA9PT0gJ25lJyA/IFdPUkxEX1cgKyA3MCA6IFdPUkxEX1cgKyA2MDtcbiAgICBjb25zdCBzcGF3blkgPSBwYXJ0bmVyLmxhbmUgPT09ICduZScgPyAxMTAgKyB0aGlzLnJhbmQoKSAqIDE0MCA6IDUwMCArIHRoaXMucmFuZCgpICogMTUwO1xuICAgIGNvbnN0IGhvbGRYID0gV09STERfVyAtIDE0MDtcbiAgICBjb25zdCBob2xkWSA9IHBhcnRuZXIubGFuZSA9PT0gJ25lJyA/IDE3MCArIHRoaXMucmFuZCgpICogMTIwIDogNDgwICsgdGhpcy5yYW5kKCkgKiAxMjA7XG5cbiAgICBjb25zdCBnb29kID0gdGhpcy5waWNrKHBhcnRuZXIuYnJpbmdzKTtcbiAgICBjb25zdCBxdHkgPSAyICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDMpOyAvLyAyLi40IGNyYXRlc1xuXG4gICAgY29uc3QgaWQgPSBgZGhvd18ke3RoaXMubmV4dElkKyt9YDtcbiAgICBjb25zdCBpc0Zhdm9yYWJsZUFuZEZyZWUgPSB3aW5kQ2hlY2sgPT09ICdmYXZvcmFibGUnICYmIGZyZWVCZXJ0aCAhPT0gLTE7XG5cbiAgICBjb25zdCBkaG93OiBEaG93RW50aXR5ID0ge1xuICAgICAgaWQsXG4gICAgICBuYW1lOiB0aGlzLnBpY2soU0hJUF9OQU1FU1twYXJ0bmVySWRdKSxcbiAgICAgIGNhcHRhaW5OYW1lOiB0aGlzLnBpY2soQ0FQVEFJTl9OQU1FUyksXG4gICAgICBwYXJ0bmVySWQsXG4gICAgICBsYW5lOiBwYXJ0bmVyLmxhbmUsXG4gICAgICB0ZXh0dXJlS2V5OiBwYXJ0bmVyLmRob3dUZXh0dXJlLFxuICAgICAgcGhhc2U6IGlzRmF2b3JhYmxlQW5kRnJlZSA/ICdhcHByb2FjaGluZycgOiAnaG9sZGluZ19vZmZzaG9yZScsXG4gICAgICBiZXJ0aEluZGV4OiBpc0Zhdm9yYWJsZUFuZEZyZWUgPyBmcmVlQmVydGggOiAtMSxcbiAgICAgIHg6IGlzRmF2b3JhYmxlQW5kRnJlZSA/IHNwYXduWCA6IGhvbGRYLFxuICAgICAgeTogaXNGYXZvcmFibGVBbmRGcmVlID8gc3Bhd25ZIDogaG9sZFksXG4gICAgICB0YXJnZXRYOiBpc0Zhdm9yYWJsZUFuZEZyZWUgPyBCRVJUSF9MQVlPVVRbZnJlZUJlcnRoXS5kb2NrWCA6IGhvbGRYLFxuICAgICAgdGFyZ2V0WTogaXNGYXZvcmFibGVBbmRGcmVlID8gQkVSVEhfTEFZT1VUW2ZyZWVCZXJ0aF0uZG9ja1kgOiBob2xkWSxcbiAgICAgIGFuZ2xlOiBNYXRoLlBJLFxuICAgICAgaHVsbDogMTAwLFxuICAgICAgaW5ib3VuZENhcmdvOiB7IGdvb2QsIHF0eSB9LFxuICAgICAgb3V0Ym91bmRDYXJnbzogbnVsbCxcbiAgICAgIGN1c3RvbXNDbGVhcmVkOiBmYWxzZSxcbiAgICAgIHRhcmlmZkFwcGxpZWQ6IDAsXG4gICAgICBkYW1hZ2VkVGhpc1RyaXA6IGZhbHNlLFxuICAgICAgd2FpdE1vbnRoczogMCxcbiAgICAgIHNwZWVkOiA5NSArIHRoaXMucmFuZCgpICogMTgsXG4gICAgfTtcblxuICAgIHRoaXMuZGhvd3MucHVzaChkaG93KTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdiZWxsJyk7XG4gICAgaWYgKGRob3cucGhhc2UgPT09ICdob2xkaW5nX29mZnNob3JlJykge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgdGV4dDogYCR7ZGhvdy5uYW1lfSAoJHtwYXJ0bmVyLm5hbWV9KSBoYWlscyBvZmZzaG9yZVx1MjAxNHdpbmRzIGFyZSB1bmZhdm9yYWJsZSEgVGFwIHNoaXAgdG8gaG9sZCBvciB3YXZlIGluLmAsXG4gICAgICAgIHRvbmU6ICd3YXJuJyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICB0ZXh0OiBgJHtkaG93Lm5hbWV9IGFwcHJvYWNoZXMgZnJvbSAke3BhcnRuZXIubmFtZX0gb24gZmF2b3JhYmxlIHdpbmRzIWAsXG4gICAgICAgIHRvbmU6ICdnb29kJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyB3YXZlSW5Ib2xkaW5nRGhvdyhkaG93SWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGRob3cgPSB0aGlzLmRob3dzLmZpbmQoKGQpID0+IGQuaWQgPT09IGRob3dJZCk7XG4gICAgaWYgKCFkaG93IHx8IGRob3cucGhhc2UgIT09ICdob2xkaW5nX29mZnNob3JlJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGZyZWVCZXJ0aCA9IHRoaXMuZmluZEZyZWVCZXJ0aCgpO1xuICAgIGlmIChmcmVlQmVydGggPT09IC0xKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyB0ZXh0OiAnQWxsIDQgaGFyYm9yIGJlcnRocyBhcmUgZnVsbCEgRGlzcGF0Y2ggYSBzaGlwIGZpcnN0LicsIHRvbmU6ICd3YXJuJyB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgZGhvdy5iZXJ0aEluZGV4ID0gZnJlZUJlcnRoO1xuICAgIGRob3cucGhhc2UgPSAnYXBwcm9hY2hpbmcnO1xuICAgIGRob3cudGFyZ2V0WCA9IEJFUlRIX0xBWU9VVFtmcmVlQmVydGhdLmRvY2tYO1xuICAgIGRob3cudGFyZ2V0WSA9IEJFUlRIX0xBWU9VVFtmcmVlQmVydGhdLmRvY2tZO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgaW5mbGljdE1vbnNvb25EYW1hZ2UoZGhvdzogRGhvd0VudGl0eSwgd2luZFN0YXRlOiAnZG9sZHJ1bXMnIHwgJ29wcG9zaW5nJyk6IHZvaWQge1xuICAgIGRob3cuZGFtYWdlZFRoaXNUcmlwID0gdHJ1ZTtcbiAgICBjb25zdCBodWxsTG9zcyA9IHdpbmRTdGF0ZSA9PT0gJ29wcG9zaW5nJyA/IDQ1IDogMjU7XG4gICAgZGhvdy5odWxsID0gTWF0aC5tYXgoMTUsIGRob3cuaHVsbCAtIGh1bGxMb3NzKTtcbiAgICB0aGlzLnN0YXRzLnNoaXBzRGFtYWdlZCArPSAxO1xuXG4gICAgbGV0IGRyb3BwZWRHb29kOiBHb29kSWQgfCBudWxsID0gbnVsbDtcbiAgICBpZiAoZGhvdy5waGFzZSA9PT0gJ2FwcHJvYWNoaW5nJyAmJiBkaG93LmluYm91bmRDYXJnbyAmJiBkaG93LmluYm91bmRDYXJnby5xdHkgPiAxKSB7XG4gICAgICBkaG93LmluYm91bmRDYXJnby5xdHkgLT0gMTtcbiAgICAgIGRyb3BwZWRHb29kID0gZGhvdy5pbmJvdW5kQ2FyZ28uZ29vZDtcbiAgICB9IGVsc2UgaWYgKGRob3cucGhhc2UgPT09ICdkZXBhcnRpbmcnICYmIGRob3cub3V0Ym91bmRDYXJnbyAmJiBkaG93Lm91dGJvdW5kQ2FyZ28ucXR5ID4gMSkge1xuICAgICAgZGhvdy5vdXRib3VuZENhcmdvLnF0eSAtPSAxO1xuICAgICAgZHJvcHBlZEdvb2QgPSBkaG93Lm91dGJvdW5kQ2FyZ28uZ29vZDtcbiAgICB9XG5cbiAgICBjb25zdCByZXBQZW5hbHR5ID0gd2luZFN0YXRlID09PSAnb3Bwb3NpbmcnID8gMTIgOiA2O1xuICAgIGNvbnN0IGdvbGRQZW5hbHR5ID0gd2luZFN0YXRlID09PSAnb3Bwb3NpbmcnID8gMzUgOiAxNTtcbiAgICB0aGlzLnN0YXRzLnJlcHV0YXRpb24gPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRzLnJlcHV0YXRpb24gLSByZXBQZW5hbHR5KTtcbiAgICB0aGlzLnN0YXRzLmdvbGQgLT0gZ29sZFBlbmFsdHk7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdkYW1hZ2UnKTtcbiAgICB0aGlzLmVtaXQoJ2Rob3ctZGFtYWdlZCcsIHtcbiAgICAgIGRob3dJZDogZGhvdy5pZCxcbiAgICAgIHg6IGRob3cueCxcbiAgICAgIHk6IGRob3cueSxcbiAgICAgIGdvb2Q6IGRyb3BwZWRHb29kLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7XG4gICAgICB0ZXh0OlxuICAgICAgICB3aW5kU3RhdGUgPT09ICdvcHBvc2luZydcbiAgICAgICAgICA/IGAke2Rob3cubmFtZX0gZm91Z2h0IG9wcG9zaW5nIG1vbnNvb24gd2luZHMhIEh1bGwgZGFtYWdlZCwgY2FyZ28gbG9zdCAoLSR7Z29sZFBlbmFsdHl9ZywgLSR7cmVwUGVuYWx0eX0gUmVwKS5gXG4gICAgICAgICAgOiBgJHtkaG93Lm5hbWV9IGhpdCBzaGlmdGluZyBEb2xkcnVtcyBzcXVhbGxzISBIdWxsIHNjcmFwZWQgKC0ke2dvbGRQZW5hbHR5fWcsIC0ke3JlcFBlbmFsdHl9IFJlcCkuYCxcbiAgICAgIHRvbmU6ICdkYW5nZXInLFxuICAgIH0pO1xuXG4gICAgdGhpcy5jaGVja1dpbkxvc3MoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgb25EaG93RG9ja2VkKGRob3c6IERob3dFbnRpdHkpOiB2b2lkIHtcbiAgICBkaG93LnBoYXNlID0gJ2RvY2tlZF9jdXN0b21zJztcbiAgICBkaG93LmFuZ2xlID0gMDsgLy8gRmFjZSBvcGVuIHNlYSByZWFkeSBmb3IgZXZlbnR1YWwgZGVwYXJ0dXJlXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIGFwcGx5Q3VzdG9tc1RhcmlmZihkaG93SWQ6IHN0cmluZywgcmF0ZTogMC4wNSB8IDAuMTIgfCAwLjIyKTogdm9pZCB7XG4gICAgY29uc3QgZGhvdyA9IHRoaXMuZGhvd3MuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGhvd0lkKTtcbiAgICBpZiAoIWRob3cgfHwgZGhvdy5waGFzZSAhPT0gJ2RvY2tlZF9jdXN0b21zJykgcmV0dXJuO1xuXG4gICAgY29uc3QgY2FyZ28gPSBkaG93LmluYm91bmRDYXJnbztcbiAgICBjb25zdCBjYXJnb1ZhbHVlID0gY2FyZ28gPyBHT09EU1tjYXJnby5nb29kXS5iYXNlVmFsdWUgKiBjYXJnby5xdHkgOiA2MDtcbiAgICBjb25zdCBkdXR5ID0gTWF0aC5yb3VuZChjYXJnb1ZhbHVlICogcmF0ZSk7XG5cbiAgICAvLyBDaGVjayBmb3IgVGFyaWZmIERpc3B1dGUgLyBCcmliZSBBdHRlbXB0IChoaWdoZXIgY2hhbmNlIGF0IHN0ZWVwIDIyJSwgb2NjYXNpb25hbCBhdCAxMiUpXG4gICAgY29uc3QgZGlzcHV0ZUNoYW5jZSA9IHJhdGUgPT09IDAuMjIgPyAwLjYyIDogcmF0ZSA9PT0gMC4xMiA/IDAuMjYgOiAwLjA2O1xuICAgIGlmIChjYXJnbyAmJiB0aGlzLnJhbmQoKSA8IGRpc3B1dGVDaGFuY2UgJiYgIXRoaXMuYWN0aXZlRGlzcHV0ZSkge1xuICAgICAgY29uc3QgcGFydG5lciA9IFBBUlRORVJTW2Rob3cucGFydG5lcklkXTtcbiAgICAgIGNvbnN0IGJyaWJlID0gTWF0aC5yb3VuZChkdXR5ICogMS40NSArIDE4KTtcbiAgICAgIHRoaXMuYWN0aXZlRGlzcHV0ZSA9IHtcbiAgICAgICAgZGhvd0lkOiBkaG93LmlkLFxuICAgICAgICBjYXB0YWluTmFtZTogZGhvdy5jYXB0YWluTmFtZSxcbiAgICAgICAgc2hpcE5hbWU6IGRob3cubmFtZSxcbiAgICAgICAgcGFydG5lck5hbWU6IHBhcnRuZXIubmFtZSxcbiAgICAgICAgZ29vZE5hbWU6IEdPT0RTW2NhcmdvLmdvb2RdLm5hbWUsXG4gICAgICAgIGNhcmdvVmFsdWUsXG4gICAgICAgIGxhd2Z1bER1dHk6IGR1dHksXG4gICAgICAgIGJyaWJlT2ZmZXI6IGJyaWJlLFxuICAgICAgICBkZXNjcmlwdGlvbjogYCR7ZGhvdy5jYXB0YWluTmFtZX0gb2YgJHtkaG93Lm5hbWV9IHByb3Rlc3RzIHlvdXIgJHtNYXRoLnJvdW5kKFxuICAgICAgICAgIHJhdGUgKiAxMDBcbiAgICAgICAgKX0lIGN1c3RvbXMgZHV0eSBvbiAke2NhcmdvLnF0eX0gY3JhdGVzIG9mICR7R09PRFNbY2FyZ28uZ29vZF0ubmFtZX0gYW5kIHF1aWV0bHkgb2ZmZXJzIGEgJHticmliZX1nIHB1cnNlIHRvIHlvdXIgaGFyYm9yIGd1YXJkcyB0byBsb29rIHRoZSBvdGhlciB3YXkuYCxcbiAgICAgIH07XG4gICAgICBkaG93LnRhcmlmZkFwcGxpZWQgPSByYXRlO1xuICAgICAgdGhpcy5tb2RhbFBhdXNlZCA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaXNwdXRlJyk7XG4gICAgICB0aGlzLmVtaXQoJ2Rpc3B1dGUtb3BlbmVkJywgdGhpcy5hY3RpdmVEaXNwdXRlKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZmluYWxpemVDdXN0b21zQ2xlYXJhbmNlKGRob3csIGR1dHksIHJhdGUgPT09IDAuMDUgPyA0IDogcmF0ZSA9PT0gMC4xMiA/IDEgOiAtMyk7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZURpc3B1dGUoY2hvaWNlOiAnZW5mb3JjZScgfCAnbmVnb3RpYXRlJyB8ICdicmliZScpOiB2b2lkIHtcbiAgICBjb25zdCBkaXNwdXRlID0gdGhpcy5hY3RpdmVEaXNwdXRlO1xuICAgIGlmICghZGlzcHV0ZSkgcmV0dXJuO1xuICAgIGNvbnN0IGRob3cgPSB0aGlzLmRob3dzLmZpbmQoKGQpID0+IGQuaWQgPT09IGRpc3B1dGUuZGhvd0lkKTtcbiAgICB0aGlzLmFjdGl2ZURpc3B1dGUgPSBudWxsO1xuICAgIHRoaXMubW9kYWxQYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRzLmRpc3B1dGVzUmVzb2x2ZWQgKz0gMTtcblxuICAgIGlmICghZGhvdykge1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2VkJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGNob2ljZSA9PT0gJ2VuZm9yY2UnKSB7XG4gICAgICBjb25zdCBmaW5lID0gTWF0aC5yb3VuZChkaXNwdXRlLmxhd2Z1bER1dHkgKiAwLjQ1KTtcbiAgICAgIHRoaXMuZmluYWxpemVDdXN0b21zQ2xlYXJhbmNlKGRob3csIGRpc3B1dGUubGF3ZnVsRHV0eSArIGZpbmUsIDYpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgdGV4dDogYExhdyBlbmZvcmNlZCBvbiAke2Rob3cubmFtZX0hIENvbGxlY3RlZCAke2Rpc3B1dGUubGF3ZnVsRHV0eSArIGZpbmV9ZyBkdXR5ICYgZmluZSAoKzYgUmVwKS5gLFxuICAgICAgICB0b25lOiAnZ29vZCcsXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKGNob2ljZSA9PT0gJ25lZ290aWF0ZScpIHtcbiAgICAgIGNvbnN0IGZhaXJEdXR5ID0gTWF0aC5yb3VuZChkaXNwdXRlLmxhd2Z1bER1dHkgKiAwLjg1KTtcbiAgICAgIHRoaXMuZmluYWxpemVDdXN0b21zQ2xlYXJhbmNlKGRob3csIGZhaXJEdXR5LCAyKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7XG4gICAgICAgIHRleHQ6IGBGYWlyIGNvbXByb21pc2UgcmVhY2hlZCB3aXRoICR7ZGhvdy5jYXB0YWluTmFtZX06ICske2ZhaXJEdXR5fWcgKCsyIFJlcCkuYCxcbiAgICAgICAgdG9uZTogJ2dvb2QnLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEFjY2VwdCBicmliZVxuICAgICAgdGhpcy5maW5hbGl6ZUN1c3RvbXNDbGVhcmFuY2UoZGhvdywgZGlzcHV0ZS5icmliZU9mZmVyLCAtMTIpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgdGV4dDogYEJyaWJlIGFjY2VwdGVkICgrJHtkaXNwdXRlLmJyaWJlT2ZmZXJ9ZyksIGJ1dCBtZXJjaGFudHMgd2hpc3BlciBvZiBjb3JydXB0aW9uICgtMTIgUmVwKS5gLFxuICAgICAgICB0b25lOiAnZGFuZ2VyJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmluYWxpemVDdXN0b21zQ2xlYXJhbmNlKGRob3c6IERob3dFbnRpdHksIGdvbGRFYXJuZWQ6IG51bWJlciwgcmVwRGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3RhdHMuZ29sZCArPSBnb2xkRWFybmVkO1xuICAgIHRoaXMuc3RhdHMucGVha0dvbGQgPSBNYXRoLm1heCh0aGlzLnN0YXRzLnBlYWtHb2xkLCB0aGlzLnN0YXRzLmdvbGQpO1xuICAgIHRoaXMuc3RhdHMucmVwdXRhdGlvbiA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy5zdGF0cy5yZXB1dGF0aW9uICsgcmVwRGVsdGEpKTtcbiAgICBkaG93LmN1c3RvbXNDbGVhcmVkID0gdHJ1ZTtcbiAgICBkaG93LnBoYXNlID0gJ2RvY2tlZF9yZWFkeSc7XG5cbiAgICAvLyBVbmxvYWQgaW5ib3VuZCBjYXJnbyBpbnRvIHdhcmVob3VzZSAob3ZlcmZsb3cgc29sZCB0byBsb2NhbCBiYXphYXIpXG4gICAgaWYgKGRob3cuaW5ib3VuZENhcmdvKSB7XG4gICAgICBjb25zdCB7IGdvb2QsIHF0eSB9ID0gZGhvdy5pbmJvdW5kQ2FyZ287XG4gICAgICBjb25zdCBzcGFjZSA9IHRoaXMuc3RhdHMud2FyZWhvdXNlQ2FwYWNpdHkgLSB0aGlzLndhcmVob3VzZS5sZW5ndGg7XG4gICAgICBjb25zdCBzdG9yZWQgPSBNYXRoLm1pbihxdHksIE1hdGgubWF4KDAsIHNwYWNlKSk7XG4gICAgICBjb25zdCBvdmVyZmxvdyA9IHF0eSAtIHN0b3JlZDtcbiAgICAgIGlmIChzdG9yZWQgPiAwKSB7XG4gICAgICAgIHRoaXMuYWRkQ3JhdGVzVG9XYXJlaG91c2UoZ29vZCwgc3RvcmVkLCAxMDApO1xuICAgICAgfVxuICAgICAgaWYgKG92ZXJmbG93ID4gMCkge1xuICAgICAgICBjb25zdCBiYXphYXJHb2xkID0gTWF0aC5yb3VuZChHT09EU1tnb29kXS5iYXNlVmFsdWUgKiBvdmVyZmxvdyAqIDAuNTUpO1xuICAgICAgICB0aGlzLnN0YXRzLmdvbGQgKz0gYmF6YWFyR29sZDtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgICB0ZXh0OiBgV2FyZWhvdXNlIGZ1bGwhICR7b3ZlcmZsb3d9ICR7R09PRFNbZ29vZF0ubmFtZX0gc29sZCBsb2NhbGx5IGZvciAke2JhemFhckdvbGR9Zy5gLFxuICAgICAgICAgIHRvbmU6ICd3YXJuJyxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICB0aGlzLnN0YXRzLnRyYWRlVm9sdW1lICs9IHF0eTtcbiAgICAgIGRob3cuaW5ib3VuZENhcmdvID0gbnVsbDtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgdGhpcy5jaGVja1dpbkxvc3MoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBhZGRDcmF0ZXNUb1dhcmVob3VzZShnb29kOiBHb29kSWQsIHF0eTogbnVtYmVyLCBmcmVzaG5lc3MgPSAxMDApOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHF0eTsgaSsrKSB7XG4gICAgICBpZiAodGhpcy53YXJlaG91c2UubGVuZ3RoID49IHRoaXMuc3RhdHMud2FyZWhvdXNlQ2FwYWNpdHkpIGJyZWFrO1xuICAgICAgdGhpcy53YXJlaG91c2UucHVzaCh7XG4gICAgICAgIGlkOiBgY3JhdGVfJHt0aGlzLm5leHRJZCsrfWAsXG4gICAgICAgIGdvb2QsXG4gICAgICAgIGZyZXNobmVzcyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRXYXJlaG91c2VTdW1tYXJ5KCk6IFJlY29yZDxHb29kSWQsIHsgY291bnQ6IG51bWJlcjsgbWluRnJlc2huZXNzOiBudW1iZXIgfT4ge1xuICAgIGNvbnN0IHN1bW1hcnkgPSB7fSBhcyBSZWNvcmQ8R29vZElkLCB7IGNvdW50OiBudW1iZXI7IG1pbkZyZXNobmVzczogbnVtYmVyIH0+O1xuICAgIGZvciAoY29uc3QgaWQgb2YgR09PRF9PUkRFUikge1xuICAgICAgc3VtbWFyeVtpZF0gPSB7IGNvdW50OiAwLCBtaW5GcmVzaG5lc3M6IDEwMCB9O1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy53YXJlaG91c2UpIHtcbiAgICAgIHN1bW1hcnlbYy5nb29kXS5jb3VudCArPSAxO1xuICAgICAgaWYgKGMuZnJlc2huZXNzIDwgc3VtbWFyeVtjLmdvb2RdLm1pbkZyZXNobmVzcykge1xuICAgICAgICBzdW1tYXJ5W2MuZ29vZF0ubWluRnJlc2huZXNzID0gYy5mcmVzaG5lc3M7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBzdW1tYXJ5O1xuICB9XG5cbiAgcHVibGljIGxvYWRFeHBvcnRDYXJnbyhkaG93SWQ6IHN0cmluZywgZ29vZDogR29vZElkKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZGhvdyA9IHRoaXMuZGhvd3MuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGhvd0lkKTtcbiAgICBpZiAoIWRob3cgfHwgKGRob3cucGhhc2UgIT09ICdkb2NrZWRfcmVhZHknICYmIGRob3cucGhhc2UgIT09ICdxdWV1ZWRfbW9uc29vbicpKSByZXR1cm4gZmFsc2U7XG5cbiAgICAvLyBSZXR1cm4gYW55IHByZXZpb3VzbHkgbG9hZGVkIGNhcmdvIGJhY2sgdG8gd2FyZWhvdXNlIGZpcnN0XG4gICAgaWYgKGRob3cub3V0Ym91bmRDYXJnbykge1xuICAgICAgdGhpcy5hZGRDcmF0ZXNUb1dhcmVob3VzZShcbiAgICAgICAgZGhvdy5vdXRib3VuZENhcmdvLmdvb2QsXG4gICAgICAgIGRob3cub3V0Ym91bmRDYXJnby5xdHksXG4gICAgICAgIGRob3cub3V0Ym91bmRDYXJnby5hdmdGcmVzaG5lc3NcbiAgICAgICk7XG4gICAgICBkaG93Lm91dGJvdW5kQ2FyZ28gPSBudWxsO1xuICAgIH1cblxuICAgIC8vIFRha2UgdXAgdG8gMyBjcmF0ZXMgKGZyZXNoZXN0IG9yIG1vc3QgdXJnZW50IHBlcmlzaGFibGVzIGZpcnN0IC0+IGxvd2VzdCBmcmVzaG5lc3MgZmlyc3QhKVxuICAgIGNvbnN0IG1hdGNoaW5nID0gdGhpcy53YXJlaG91c2VcbiAgICAgIC5maWx0ZXIoKGMpID0+IGMuZ29vZCA9PT0gZ29vZClcbiAgICAgIC5zb3J0KChhLCBiKSA9PiBhLmZyZXNobmVzcyAtIGIuZnJlc2huZXNzKTtcbiAgICBpZiAobWF0Y2hpbmcubGVuZ3RoID09PSAwKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCB0b1Rha2UgPSBtYXRjaGluZy5zbGljZSgwLCBNYXRoLm1pbigzLCBtYXRjaGluZy5sZW5ndGgpKTtcbiAgICBjb25zdCB0YWtlSWRzID0gbmV3IFNldCh0b1Rha2UubWFwKChjKSA9PiBjLmlkKSk7XG4gICAgdGhpcy53YXJlaG91c2UgPSB0aGlzLndhcmVob3VzZS5maWx0ZXIoKGMpID0+ICF0YWtlSWRzLmhhcyhjLmlkKSk7XG5cbiAgICBjb25zdCBhdmdGcmVzaCA9XG4gICAgICB0b1Rha2UucmVkdWNlKChzdW0sIGMpID0+IHN1bSArIGMuZnJlc2huZXNzLCAwKSAvIE1hdGgubWF4KDEsIHRvVGFrZS5sZW5ndGgpO1xuICAgIGRob3cub3V0Ym91bmRDYXJnbyA9IHsgZ29vZCwgcXR5OiB0b1Rha2UubGVuZ3RoLCBhdmdGcmVzaG5lc3M6IGF2Z0ZyZXNoIH07XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHF1ZXVlRm9yTW9uc29vbihkaG93SWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGRob3cgPSB0aGlzLmRob3dzLmZpbmQoKGQpID0+IGQuaWQgPT09IGRob3dJZCk7XG4gICAgaWYgKCFkaG93IHx8IGRob3cucGhhc2UgIT09ICdkb2NrZWRfcmVhZHknKSByZXR1cm47XG4gICAgY29uc3Qgd2luZENoZWNrID0gZXZhbHVhdGVXaW5kKHRoaXMuZ2V0Q3VycmVudFNlYXNvbigpLCBkaG93LmxhbmUsICdkZXBhcnQnKTtcbiAgICBpZiAod2luZENoZWNrID09PSAnZmF2b3JhYmxlJykge1xuICAgICAgdGhpcy5kaXNwYXRjaERob3coZGhvd0lkKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgZGhvdy5waGFzZSA9ICdxdWV1ZWRfbW9uc29vbic7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgdGV4dDogYCR7ZGhvdy5uYW1lfSBxdWV1ZWQgaW4gcG9ydFx1MjAxNHdpbGwgc2FpbCBhdXRvbWF0aWNhbGx5IHdoZW4gdGhlIGZhdm9yYWJsZSBtb25zb29uIHJldHVybnMuYCxcbiAgICAgIHRvbmU6ICdnb29kJyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaERob3coZGhvd0lkOiBzdHJpbmcsIGF1dG9RdWV1ZWQgPSBmYWxzZSk6IHZvaWQge1xuICAgIGNvbnN0IGRob3cgPSB0aGlzLmRob3dzLmZpbmQoKGQpID0+IGQuaWQgPT09IGRob3dJZCk7XG4gICAgaWYgKCFkaG93IHx8IChkaG93LnBoYXNlICE9PSAnZG9ja2VkX3JlYWR5JyAmJiBkaG93LnBoYXNlICE9PSAncXVldWVkX21vbnNvb24nKSkgcmV0dXJuO1xuXG4gICAgZGhvdy5waGFzZSA9ICdkZXBhcnRpbmcnO1xuICAgIGRob3cuYmVydGhJbmRleCA9IC0xO1xuICAgIGRob3cuZGFtYWdlZFRoaXNUcmlwID0gZmFsc2U7XG4gICAgZGhvdy50YXJnZXRYID0gV09STERfVyArIDkwO1xuICAgIGRob3cudGFyZ2V0WSA9IGRob3cubGFuZSA9PT0gJ25lJyA/IDk1IDogV09STERfSCAtIDk1O1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnd2luZCcpO1xuICAgIGlmIChhdXRvUXVldWVkKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICB0ZXh0OiBgJHtkaG93Lm5hbWV9IGNhdWdodCB0aGUgZmF2b3JhYmxlIG1vbnNvb24gYW5kIHNldCBzYWlsIWAsXG4gICAgICAgIHRvbmU6ICdnb29kJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgb25EaG93RGVwYXJ0ZWRDb21wbGV0ZShkaG93OiBEaG93RW50aXR5KTogdm9pZCB7XG4gICAgY29uc3QgcGFydG5lciA9IFBBUlRORVJTW2Rob3cucGFydG5lcklkXTtcbiAgICB0aGlzLnN0YXRzLnNoaXBzRGlzcGF0Y2hlZCArPSAxO1xuXG4gICAgaWYgKGRob3cub3V0Ym91bmRDYXJnbykge1xuICAgICAgY29uc3QgeyBnb29kLCBxdHksIGF2Z0ZyZXNobmVzcyB9ID0gZGhvdy5vdXRib3VuZENhcmdvO1xuICAgICAgY29uc3Qgd2FudGVkQm9udXMgPSBwYXJ0bmVyLndhbnRzLmluY2x1ZGVzKGdvb2QpID8gMS4zNSA6IDAuODU7XG4gICAgICBjb25zdCBmcmVzaE11bHQgPSAwLjUgKyAwLjUgKiAoYXZnRnJlc2huZXNzIC8gMTAwKTtcbiAgICAgIGNvbnN0IGh1bGxNdWx0ID0gZGhvdy5odWxsIC8gMTAwO1xuICAgICAgY29uc3QgcHJvZml0ID0gTWF0aC5yb3VuZChHT09EU1tnb29kXS5iYXNlVmFsdWUgKiBxdHkgKiB3YW50ZWRCb251cyAqIGZyZXNoTXVsdCAqIGh1bGxNdWx0KTtcbiAgICAgIHRoaXMuc3RhdHMuZ29sZCArPSBwcm9maXQ7XG4gICAgICB0aGlzLnN0YXRzLnBlYWtHb2xkID0gTWF0aC5tYXgodGhpcy5zdGF0cy5wZWFrR29sZCwgdGhpcy5zdGF0cy5nb2xkKTtcbiAgICAgIHRoaXMuc3RhdHMudHJhZGVWb2x1bWUgKz0gcXR5O1xuXG4gICAgICBpZiAoIWRob3cuZGFtYWdlZFRoaXNUcmlwKSB7XG4gICAgICAgIHRoaXMuc3RhdHMucmVwdXRhdGlvbiA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0cy5yZXB1dGF0aW9uICsgNCk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NvaW4nKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7XG4gICAgICAgIHRleHQ6IGAke2Rob3cubmFtZX0gZGVsaXZlcmVkICR7cXR5fSAke0dPT0RTW2dvb2RdLm5hbWV9IHRvICR7cGFydG5lci5uYW1lfTogKyR7cHJvZml0fWchYCxcbiAgICAgICAgdG9uZTogJ2dvb2QnLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFNhaWxlZCBpbiBiYWxsYXN0IChjbGVhcmVkIGJlcnRoKVxuICAgICAgY29uc3QgcG9ydEZlZSA9IDE1O1xuICAgICAgdGhpcy5zdGF0cy5nb2xkICs9IHBvcnRGZWU7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICB0ZXh0OiBgJHtkaG93Lm5hbWV9IGNsZWFyZWQgaGFyYm9yIGluIGJhbGxhc3QgKCske3BvcnRGZWV9ZyBoYXJib3IgZmVlKS5gLFxuICAgICAgICB0b25lOiAnZ29vZCcsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmNoZWNrV2luTG9zcygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHVwZ3JhZGVXYXJlaG91c2UoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbmV4dCA9IFdBUkVIT1VTRV9VUEdSQURFUy5maW5kKCh1KSA9PiB1LmxldmVsID09PSB0aGlzLnN0YXRzLndhcmVob3VzZUxldmVsICsgMSk7XG4gICAgaWYgKCFuZXh0KSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3RhdHMuZ29sZCA8IG5leHQuY29zdCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHsgdGV4dDogYE5lZWQgJHtuZXh0LmNvc3R9ZyB0byBleHBhbmQgdGhlIGNvcmFsLXN0b25lIHdhcmVob3VzZSFgLCB0b25lOiAnd2FybicgfSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuc3RhdHMuZ29sZCAtPSBuZXh0LmNvc3Q7XG4gICAgdGhpcy5zdGF0cy53YXJlaG91c2VMZXZlbCA9IG5leHQubGV2ZWw7XG4gICAgdGhpcy5zdGF0cy53YXJlaG91c2VDYXBhY2l0eSA9IG5leHQuY2FwYWNpdHk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndXBncmFkZScpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7XG4gICAgICB0ZXh0OiBgV2FyZWhvdXNlIHVwZ3JhZGVkIHRvIExldmVsICR7bmV4dC5sZXZlbH0gKENhcGFjaXR5OiAke25leHQuY2FwYWNpdHl9IGNyYXRlcykhYCxcbiAgICAgIHRvbmU6ICdnb29kJyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyU2FtcGxlRGlzcHV0ZSgpOiB2b2lkIHtcbiAgICBjb25zdCBkb2NrZWQgPSB0aGlzLmRob3dzLmZpbmQoKGQpID0+IGQucGhhc2UgPT09ICdkb2NrZWRfY3VzdG9tcycgfHwgZC5waGFzZSA9PT0gJ2RvY2tlZF9yZWFkeScpO1xuICAgIGlmICghZG9ja2VkIHx8IHRoaXMuYWN0aXZlRGlzcHV0ZSkgcmV0dXJuO1xuICAgIGNvbnN0IHBhcnRuZXIgPSBQQVJUTkVSU1tkb2NrZWQucGFydG5lcklkXTtcbiAgICB0aGlzLmFjdGl2ZURpc3B1dGUgPSB7XG4gICAgICBkaG93SWQ6IGRvY2tlZC5pZCxcbiAgICAgIGNhcHRhaW5OYW1lOiBkb2NrZWQuY2FwdGFpbk5hbWUsXG4gICAgICBzaGlwTmFtZTogZG9ja2VkLm5hbWUsXG4gICAgICBwYXJ0bmVyTmFtZTogcGFydG5lci5uYW1lLFxuICAgICAgZ29vZE5hbWU6ICdTcGljZXMnLFxuICAgICAgY2FyZ29WYWx1ZTogMTY4LFxuICAgICAgbGF3ZnVsRHV0eTogMzQsXG4gICAgICBicmliZU9mZmVyOiA2OCxcbiAgICAgIGRlc2NyaXB0aW9uOiBgJHtkb2NrZWQuY2FwdGFpbk5hbWV9IG9mICR7ZG9ja2VkLm5hbWV9IHByb3Rlc3RzIHlvdXIgY3VzdG9tcyBpbnNwZWN0aW9uIGFuZCBxdWlldGx5IG9mZmVycyA2OGcgdG8geW91ciBoYXJib3IgZ3VhcmRzIHRvIHVuZGVyLWRlY2xhcmUgaGlzIGNhcmdvLmAsXG4gICAgfTtcbiAgICB0aGlzLm1vZGFsUGF1c2VkID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXQoJ2Rpc3B1dGUtb3BlbmVkJywgdGhpcy5hY3RpdmVEaXNwdXRlKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tXaW5Mb3NzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICAvLyBVcGRhdGUgbGlmZXRpbWUgcmVjb3Jkc1xuICAgIHRoaXMucmVjb3Jkcy5iZXN0Vm9sdW1lID0gTWF0aC5tYXgodGhpcy5yZWNvcmRzLmJlc3RWb2x1bWUsIHRoaXMuc3RhdHMudHJhZGVWb2x1bWUpO1xuICAgIHRoaXMucmVjb3Jkcy5iZXN0R29sZCA9IE1hdGgubWF4KHRoaXMucmVjb3Jkcy5iZXN0R29sZCwgdGhpcy5zdGF0cy5wZWFrR29sZCk7XG4gICAgdGhpcy5yZWNvcmRzLmJlc3RZZWFycyA9IE1hdGgubWF4KHRoaXMucmVjb3Jkcy5iZXN0WWVhcnMsIHRoaXMuc3RhdHMueWVhcik7XG4gICAgdGhpcy5lbWl0KCdzYXZlLXJlY29yZHMnLCB0aGlzLnJlY29yZHMpO1xuXG4gICAgaWYgKHRoaXMuc3RhdHMucmVwdXRhdGlvbiA8PSAwIHx8IHRoaXMuc3RhdHMuZ29sZCA8IDApIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMubW9kYWxQYXVzZWQgPSB0cnVlO1xuICAgICAgY29uc3QgcmVhc29uID1cbiAgICAgICAgdGhpcy5zdGF0cy5yZXB1dGF0aW9uIDw9IDBcbiAgICAgICAgICA/ICdQb3J0IFJlcHV0YXRpb24gZmVsbCB0byAwIFx1MjAxNCBtZXJjaGFudHMgYWJhbmRvbmVkIEtpbHdhIGZvciByaXZhbCBoYXJib3JzLidcbiAgICAgICAgICA6ICdUaGUgSGFyYm9yIFRyZWFzdXJ5IHdlbnQgYmFua3J1cHQgXHUyMDE0IEtpbHdhIGNvdWxkIG5vIGxvbmdlciBtYWludGFpbiBpdHMgcGllcnMuJztcbiAgICAgIHRoaXMuZW1pdCgnZ2FtZW92ZXInLCB7IHJlYXNvbiB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoXG4gICAgICAhdGhpcy5zdGF0cy5taWxlc3RvbmVSZWFjaGVkICYmXG4gICAgICAoKHRoaXMuc3RhdHMuZ29sZCA+PSAxMjAwICYmIHRoaXMuc3RhdHMudHJhZGVWb2x1bWUgPj0gMjgpIHx8XG4gICAgICAgICh0aGlzLnN0YXRzLnllYXIgPj0gMyAmJiB0aGlzLnN0YXRzLnJlcHV0YXRpb24gPj0gNjApKVxuICAgICkge1xuICAgICAgdGhpcy5zdGF0cy5taWxlc3RvbmVSZWFjaGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubW9kYWxQYXVzZWQgPSB0cnVlO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndXBncmFkZScpO1xuICAgICAgdGhpcy5lbWl0KCdtaWxlc3RvbmUtcmVhY2hlZCcpO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5pbXBvcnQge1xuICBHT09EX09SREVSLFxuICBHT09EUyxcbiAgTU9OVEhTLFxuICBQQVJUTkVSUyxcbiAgV0FSRUhPVVNFX1VQR1JBREVTLFxuICBldmFsdWF0ZVdpbmQsXG4gIGdldFNlYXNvbkZvck1vbnRoLFxuICBnZXRTZWFzb25NZXRhLFxufSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgSGFyYm9yU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBEaG93RW50aXR5LCBEaXNwdXRlRXZlbnQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEhhcmJvclVJIHtcbiAgcHJpdmF0ZSBzaW06IEhhcmJvclNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcblxuICBwcml2YXRlIGh1ZFRvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJykhO1xuICBwcml2YXRlIGh1ZEJvdHRvbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm90dG9tJykhO1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRpdGxlUmVjb3JkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXJlY29yZCcpITtcblxuICBwcml2YXRlIHN0YXRHb2xkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtZ29sZCcpITtcbiAgcHJpdmF0ZSBzdGF0UmVwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtcmVwJykhO1xuICBwcml2YXRlIHN0YXRSZXBCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1yZXAtYmFyJykhO1xuICBwcml2YXRlIHN0YXRWb2wgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC12b2wnKSE7XG5cbiAgcHJpdmF0ZSBtb25zb29uRGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb25zb29uLWRhdGUnKSE7XG4gIHByaXZhdGUgbW9uc29vbkJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vbnNvb24tYmFkZ2UnKSE7XG4gIHByaXZhdGUgbW9uc29vbkhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9uc29vbi1oaW50JykhO1xuICBwcml2YXRlIG1vbnRoU3RyaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9udGgtc3RyaXAnKSE7XG5cbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZDEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLTEnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZDIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLTInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5IZWxwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgd2hDYXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2gtY2FwJykhO1xuICBwcml2YXRlIGdvb2RzTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnb29kcy1saXN0JykhO1xuICBwcml2YXRlIGJ0blVwZ3JhZGVXaCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdXBncmFkZS13aCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZGhvd1BhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rob3ctcGFuZWwnKSE7XG4gIHByaXZhdGUgZGlzcHV0ZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3B1dGUtbW9kYWwnKSE7XG4gIHByaXZhdGUgZGlzcHV0ZUNvbnRlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcHV0ZS1jb250ZW50JykhO1xuICBwcml2YXRlIGhlbHBNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoZWxwLW1vZGFsJykhO1xuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbmRDb250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1jb250ZW50JykhO1xuICBwcml2YXRlIHRvYXN0QXJlYSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1hcmVhJykhO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogSGFyYm9yU2ltdWxhdGlvbiwgYXVkaW86IEF1ZGlvTWFuYWdlcikge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcblxuICAgIHRoaXMuYnVpbGRNb250aFN0cmlwKCk7XG4gICAgdGhpcy5iaW5kQ29udHJvbHMoKTtcbiAgICB0aGlzLmJpbmRTaW1FdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRNb250aFN0cmlwKCk6IHZvaWQge1xuICAgIHRoaXMubW9udGhTdHJpcC5pbm5lckhUTUwgPSAnJztcbiAgICBNT05USFMuZm9yRWFjaCgobSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBzID0gZ2V0U2Vhc29uRm9yTW9udGgoaWR4KTtcbiAgICAgIGNvbnN0IGNscyA9IHMgPT09ICdzd19tb25zb29uJyA/ICdzdycgOiBzID09PSAnbmVfbW9uc29vbicgPyAnbmUnIDogJ2RvbGRydW1zJztcbiAgICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBlbC5jbGFzc05hbWUgPSBgbW9udGgtcGlwICR7Y2xzfWA7XG4gICAgICBlbC5kYXRhc2V0Lm1vbnRoID0gU3RyaW5nKGlkeCk7XG4gICAgICBlbC50ZXh0Q29udGVudCA9IG1bMF07XG4gICAgICBlbC50aXRsZSA9IGAke219ICgke2dldFNlYXNvbk1ldGEocykubGFiZWx9KWA7XG4gICAgICB0aGlzLm1vbnRoU3RyaXAuYXBwZW5kQ2hpbGQoZWwpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHNldFJlYWR5VG9TdGFydCgpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdQbGF5IFx1MjAxNCBPcGVuIEhhcmJvcic7XG4gICAgdGhpcy5yZW5kZXJSZWNvcmRzKCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyUmVjb3JkcygpOiB2b2lkIHtcbiAgICBjb25zdCByID0gdGhpcy5zaW0ucmVjb3JkcztcbiAgICBpZiAoci5iZXN0Vm9sdW1lID4gMCkge1xuICAgICAgdGhpcy50aXRsZVJlY29yZC50ZXh0Q29udGVudCA9IGBCZXN0IENoYXJ0ZXI6ICR7ci5iZXN0Vm9sdW1lfSBUcmFkZSBWb2x1bWUgXHUyMDIyICR7ci5iZXN0R29sZH1nIFBlYWsgVHJlYXN1cnlgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpdGxlUmVjb3JkLnRleHRDb250ZW50ID0gJ1RhcCBkb2NrZWQgc2hpcHMgdG8gY2xlYXIgY3VzdG9tcywgbG9hZCBjYXJnbyAmIHJpZGUgdGhlIG1vbnNvb25zJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0RnJvbVRpdGxlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmJ0blN0YXJ0LmRpc2FibGVkIHx8IHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3RpdGxlJykgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdiZWxsJywgeyB2b2x1bWU6IDAuNTUgfSk7XG4gICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zMiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZENvbnRyb2xzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgIHRoaXMuc3RhcnRGcm9tVGl0bGUoKTtcbiAgICB9KTtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc3RhcnRGcm9tVGl0bGUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5wYXVzZWQgPSAhdGhpcy5zaW0ucGF1c2VkO1xuICAgICAgdGhpcy51cGRhdGVTcGVlZEJ1dHRvbnMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3BlZWQxLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICB0aGlzLnNpbS5zcGVlZE11bHRpcGxpZXIgPSAxO1xuICAgICAgdGhpcy51cGRhdGVTcGVlZEJ1dHRvbnMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3BlZWQyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICB0aGlzLnNpbS5zcGVlZE11bHRpcGxpZXIgPSAyO1xuICAgICAgdGhpcy51cGRhdGVTcGVlZEJ1dHRvbnMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLm1vZGFsUGF1c2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgY2xvc2VIZWxwID0gKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5oZWxwTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICBpZiAoIXRoaXMuc2ltLmFjdGl2ZURpc3B1dGUgJiYgdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5zaW0ubW9kYWxQYXVzZWQgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9O1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtaGVscCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGNsb3NlSGVscCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1oZWxwLTInKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBjbG9zZUhlbHApO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnTVVURScgOiAnU0ZYJztcbiAgICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blVwZ3JhZGVXaC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnVwZ3JhZGVXYXJlaG91c2UoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignc3RhdGUtY2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyQWxsKCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChwYXlsb2FkOiB7IHRleHQ6IHN0cmluZzsgdG9uZT86ICdnb29kJyB8ICd3YXJuJyB8ICdkYW5nZXInIH0pID0+IHtcbiAgICAgIHRoaXMucHVzaFRvYXN0KHBheWxvYWQudGV4dCwgcGF5bG9hZC50b25lID8/ICdnb29kJyk7XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ3NmeCcsIChrZXk6IHN0cmluZykgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWU6IGtleSA9PT0gJ2RhbWFnZScgPyAwLjY1IDogMC41IH0pO1xuICAgIH0pO1xuICAgIHRoaXMuc2ltLm9uKCdkaXNwdXRlLW9wZW5lZCcsIChkaXNwdXRlOiBEaXNwdXRlRXZlbnQpID0+IHtcbiAgICAgIHRoaXMucmVuZGVyRGlzcHV0ZU1vZGFsKGRpc3B1dGUpO1xuICAgIH0pO1xuICAgIHRoaXMuc2ltLm9uKCdtaWxlc3RvbmUtcmVhY2hlZCcsICgpID0+IHtcbiAgICAgIHRoaXMucmVuZGVyTWlsZXN0b25lTW9kYWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLnNpbS5vbignZ2FtZW92ZXInLCAocGF5bG9hZDogeyByZWFzb246IHN0cmluZyB9KSA9PiB7XG4gICAgICB0aGlzLnJlbmRlckdhbWVPdmVyTW9kYWwocGF5bG9hZC5yZWFzb24pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTcGVlZEJ1dHRvbnMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLnNpbS5wYXVzZWQpO1xuICAgIHRoaXMuYnRuU3BlZWQxLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICF0aGlzLnNpbS5wYXVzZWQgJiYgdGhpcy5zaW0uc3BlZWRNdWx0aXBsaWVyID09PSAxKTtcbiAgICB0aGlzLmJ0blNwZWVkMi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCAhdGhpcy5zaW0ucGF1c2VkICYmIHRoaXMuc2ltLnNwZWVkTXVsdGlwbGllciA9PT0gMik7XG4gIH1cblxuICBwdWJsaWMgcHVzaFRvYXN0KHRleHQ6IHN0cmluZywgdG9uZTogJ2dvb2QnIHwgJ3dhcm4nIHwgJ2RhbmdlcicgPSAnZ29vZCcpOiB2b2lkIHtcbiAgICBjb25zdCBlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGVsLmNsYXNzTmFtZSA9IGB0b2FzdCAke3RvbmV9YDtcbiAgICBlbC50ZXh0Q29udGVudCA9IHRleHQ7XG4gICAgdGhpcy50b2FzdEFyZWEuYXBwZW5kQ2hpbGQoZWwpO1xuICAgIHdoaWxlICh0aGlzLnRvYXN0QXJlYS5jaGlsZHJlbi5sZW5ndGggPiAzKSB7XG4gICAgICB0aGlzLnRvYXN0QXJlYS5maXJzdENoaWxkPy5yZW1vdmUoKTtcbiAgICB9XG4gICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4gZWwucmVtb3ZlKCksIDQ2MDApO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdERob3coZGhvd0lkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5zaW0uc2VsZWN0ZWREaG93SWQgPSBkaG93SWQ7XG4gICAgaWYgKGRob3dJZCkgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIHsgdm9sdW1lOiAwLjQgfSk7XG4gICAgdGhpcy5yZW5kZXJEaG93UGFuZWwoKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXJBbGwoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc2ltLnN0YXRzO1xuICAgIHRoaXMuc3RhdEdvbGQudGV4dENvbnRlbnQgPSBgJHtzLmdvbGR9Z2A7XG4gICAgdGhpcy5zdGF0R29sZC5jbGFzc05hbWUgPSBgc3RhdC12YWx1ZSAke3MuZ29sZCA8IDQwID8gJ2RhbmdlcicgOiAnZ29sZCd9YDtcblxuICAgIHRoaXMuc3RhdFJlcC50ZXh0Q29udGVudCA9IGAke3MucmVwdXRhdGlvbn1gO1xuICAgIHRoaXMuc3RhdFJlcC5jbGFzc05hbWUgPSBgc3RhdC12YWx1ZSAke1xuICAgICAgcy5yZXB1dGF0aW9uID49IDYwID8gJ2dvb2QnIDogcy5yZXB1dGF0aW9uID49IDMwID8gJ3dhcm4nIDogJ2RhbmdlcidcbiAgICB9YDtcbiAgICB0aGlzLnN0YXRSZXBCYXIuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHMucmVwdXRhdGlvbikpfSVgO1xuICAgIHRoaXMuc3RhdFZvbC50ZXh0Q29udGVudCA9IGAke3MudHJhZGVWb2x1bWV9YDtcblxuICAgIC8vIFNlYXNvbmFsIERpYWxcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLnNpbS5nZXRDdXJyZW50U2Vhc29uKCk7XG4gICAgY29uc3QgbWV0YSA9IGdldFNlYXNvbk1ldGEoc2Vhc29uKTtcbiAgICB0aGlzLm1vbnNvb25EYXRlLnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0uZ2V0TW9udGhOYW1lKCl9IFx1MjAyMiBZZWFyICR7cy55ZWFyfWA7XG4gICAgdGhpcy5tb25zb29uQmFkZ2UudGV4dENvbnRlbnQgPSBtZXRhLmxhYmVsO1xuICAgIHRoaXMubW9uc29vbkJhZGdlLmNsYXNzTmFtZSA9IGBtb25zb29uLWJhZGdlICR7bWV0YS5iYWRnZUNsYXNzfWA7XG4gICAgdGhpcy5tb25zb29uSGludC50ZXh0Q29udGVudCA9IG1ldGEuaGludDtcblxuICAgIGNvbnN0IHBpcHMgPSB0aGlzLm1vbnRoU3RyaXAucXVlcnlTZWxlY3RvckFsbCgnLm1vbnRoLXBpcCcpO1xuICAgIHBpcHMuZm9yRWFjaCgocGlwLCBpZHgpID0+IHtcbiAgICAgIHBpcC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBpZHggPT09IHMubW9udGhJbmRleCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnVwZGF0ZVNwZWVkQnV0dG9ucygpO1xuICAgIHRoaXMucmVuZGVyV2FyZWhvdXNlKCk7XG4gICAgdGhpcy5yZW5kZXJEaG93UGFuZWwoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyV2FyZWhvdXNlKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0cztcbiAgICBjb25zdCBzdW1tYXJ5ID0gdGhpcy5zaW0uZ2V0V2FyZWhvdXNlU3VtbWFyeSgpO1xuICAgIHRoaXMud2hDYXAudGV4dENvbnRlbnQgPSBgJHt0aGlzLnNpbS53YXJlaG91c2UubGVuZ3RofSAvICR7cy53YXJlaG91c2VDYXBhY2l0eX1gO1xuXG4gICAgdGhpcy5nb29kc0xpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBnaWQgb2YgR09PRF9PUkRFUikge1xuICAgICAgY29uc3QgZGVmID0gR09PRFNbZ2lkXTtcbiAgICAgIGNvbnN0IGluZm8gPSBzdW1tYXJ5W2dpZF07XG4gICAgICBjb25zdCBjaGlwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjb25zdCBsb3dGcmVzaCA9IGRlZi5wZXJpc2hhYmxlUmF0ZSA+IDAgJiYgaW5mby5jb3VudCA+IDAgJiYgaW5mby5taW5GcmVzaG5lc3MgPD0gNDA7XG4gICAgICBjaGlwLmNsYXNzTmFtZSA9IGBnb29kLWNoaXAke2xvd0ZyZXNoID8gJyBzcG9pbC13YXJuJyA6ICcnfWA7XG4gICAgICBjb25zdCBmcmVzaEh0bWwgPVxuICAgICAgICBkZWYucGVyaXNoYWJsZVJhdGUgPiAwICYmIGluZm8uY291bnQgPiAwXG4gICAgICAgICAgPyBgPHNwYW4gY2xhc3M9XCJnb29kLWZyZXNoXCI+KCR7TWF0aC5yb3VuZChpbmZvLm1pbkZyZXNobmVzcyl9JSk8L3NwYW4+YFxuICAgICAgICAgIDogJyc7XG4gICAgICBjaGlwLmlubmVySFRNTCA9IGA8c3Bhbj4ke2RlZi5pY29ufSAke2RlZi5uYW1lfTwvc3Bhbj4gPHNwYW4gY2xhc3M9XCJnb29kLWNvdW50XCI+JHtpbmZvLmNvdW50fTwvc3Bhbj4gJHtmcmVzaEh0bWx9YDtcbiAgICAgIHRoaXMuZ29vZHNMaXN0LmFwcGVuZENoaWxkKGNoaXApO1xuICAgIH1cblxuICAgIGNvbnN0IG5leHRVcCA9IFdBUkVIT1VTRV9VUEdSQURFUy5maW5kKCh1KSA9PiB1LmxldmVsID09PSBzLndhcmVob3VzZUxldmVsICsgMSk7XG4gICAgaWYgKG5leHRVcCkge1xuICAgICAgY29uc3QgZ2FpbiA9IG5leHRVcC5jYXBhY2l0eSAtIHMud2FyZWhvdXNlQ2FwYWNpdHk7XG4gICAgICB0aGlzLmJ0blVwZ3JhZGVXaC50ZXh0Q29udGVudCA9IGBVcGdyYWRlICgrJHtnYWlufSBcdTIwMjIgJHtuZXh0VXAuY29zdH1nKWA7XG4gICAgICB0aGlzLmJ0blVwZ3JhZGVXaC5kaXNhYmxlZCA9IHMuZ29sZCA8IG5leHRVcC5jb3N0O1xuICAgICAgdGhpcy5idG5VcGdyYWRlV2guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnRuVXBncmFkZVdoLnRleHRDb250ZW50ID0gJ01heCBXYXJlaG91c2UnO1xuICAgICAgdGhpcy5idG5VcGdyYWRlV2guZGlzYWJsZWQgPSB0cnVlO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGhvd1BhbmVsKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAhdGhpcy5zaW0uc2VsZWN0ZWREaG93SWQpIHtcbiAgICAgIHRoaXMuZGhvd1BhbmVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBkaG93ID0gdGhpcy5zaW0uZGhvd3MuZmluZCgoZCkgPT4gZC5pZCA9PT0gdGhpcy5zaW0uc2VsZWN0ZWREaG93SWQpO1xuICAgIGlmICghZGhvdyB8fCBkaG93LnBoYXNlID09PSAnZGVwYXJ0aW5nJykge1xuICAgICAgdGhpcy5kaG93UGFuZWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5kaG93UGFuZWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgY29uc3QgcGFydG5lciA9IFBBUlRORVJTW2Rob3cucGFydG5lcklkXTtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLnNpbS5nZXRDdXJyZW50U2Vhc29uKCk7XG5cbiAgICBsZXQgYm9keUh0bWwgPSAnJztcblxuICAgIGlmIChkaG93LnBoYXNlID09PSAnaG9sZGluZ19vZmZzaG9yZScpIHtcbiAgICAgIGNvbnN0IHdpbmQgPSBldmFsdWF0ZVdpbmQoc2Vhc29uLCBkaG93LmxhbmUsICdhcnJpdmUnKTtcbiAgICAgIGNvbnN0IGNhbGxvdXRDbGFzcyA9XG4gICAgICAgIHdpbmQgPT09ICdmYXZvcmFibGUnID8gJ2Zhdm9yYWJsZScgOiB3aW5kID09PSAnZG9sZHJ1bXMnID8gJ3Jpc2t5JyA6ICdkYW5nZXInO1xuICAgICAgY29uc3QgY2FsbG91dFRleHQgPVxuICAgICAgICB3aW5kID09PSAnZmF2b3JhYmxlJ1xuICAgICAgICAgID8gJ1x1MjcxMyBGYXZvcmFibGUgVGFpbHdpbmQgXHUyMDE0IFNhZmUgdG8gZW50ZXIgaGFyYm9yISdcbiAgICAgICAgICA6IHdpbmQgPT09ICdkb2xkcnVtcydcbiAgICAgICAgICA/ICdcdTI2QTAgRG9sZHJ1bXMgXHUyMDE0IEVudGVyaW5nIHJpc2tzIGh1bGwgc2NyYXBlICYgY2FyZ28gbG9zcy4nXG4gICAgICAgICAgOiAnXHUyNzE2IE9wcG9zaW5nIE1vbnNvb24gXHUyMDE0IFNldmVyZSBodWxsICYgY2FyZ28gZGFtYWdlIHJpc2shJztcblxuICAgICAgYm9keUh0bWwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1zZWN0aW9uXCI+XG4gICAgICAgICAgPGI+SG9sZGluZyBPZmZzaG9yZTwvYj4gXHUyMDIyIENhcmdvOiAke1xuICAgICAgICAgICAgZGhvdy5pbmJvdW5kQ2FyZ29cbiAgICAgICAgICAgICAgPyBgJHtkaG93LmluYm91bmRDYXJnby5xdHl9XHUwMEQ3ICR7R09PRFNbZGhvdy5pbmJvdW5kQ2FyZ28uZ29vZF0uaWNvbn0gJHtHT09EU1tkaG93LmluYm91bmRDYXJnby5nb29kXS5uYW1lfWBcbiAgICAgICAgICAgICAgOiAnTm9uZSdcbiAgICAgICAgICB9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwid2luZC1jYWxsb3V0ICR7Y2FsbG91dENsYXNzfVwiPiR7Y2FsbG91dFRleHR9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJidG4tcm93XCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImFjdC13YXZlLWluXCIgY2xhc3M9XCJwcmltYXJ5LWJ0blwiPiR7XG4gICAgICAgICAgICB3aW5kID09PSAnZmF2b3JhYmxlJyA/ICdXYXZlIEludG8gQmVydGgnIDogJ1dhdmUgSW4gKFJpc2t5KSdcbiAgICAgICAgICB9PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImFjdC1sZWF2ZS1ob2xkXCIgY2xhc3M9XCJzZWNvbmRhcnktYnRuXCI+SG9sZCBPZmZzaG9yZTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfSBlbHNlIGlmIChkaG93LnBoYXNlID09PSAnYXBwcm9hY2hpbmcnKSB7XG4gICAgICBib2R5SHRtbCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLXNlY3Rpb25cIj5cbiAgICAgICAgICBTYWlsaW5nIGludG8gYmVydGhcdTIwMjYgSHVsbDogPGI+JHtNYXRoLnJvdW5kKGRob3cuaHVsbCl9JTwvYj4uXG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9IGVsc2UgaWYgKGRob3cucGhhc2UgPT09ICdkb2NrZWRfY3VzdG9tcycpIHtcbiAgICAgIGNvbnN0IGNhcmdvID0gZGhvdy5pbmJvdW5kQ2FyZ287XG4gICAgICBjb25zdCB2YWwgPSBjYXJnbyA/IEdPT0RTW2NhcmdvLmdvb2RdLmJhc2VWYWx1ZSAqIGNhcmdvLnF0eSA6IDYwO1xuICAgICAgY29uc3QgZDUgPSBNYXRoLnJvdW5kKHZhbCAqIDAuMDUpO1xuICAgICAgY29uc3QgZDEyID0gTWF0aC5yb3VuZCh2YWwgKiAwLjEyKTtcbiAgICAgIGNvbnN0IGQyMiA9IE1hdGgucm91bmQodmFsICogMC4yMik7XG5cbiAgICAgIGJvZHlIdG1sID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwicGFuZWwtc2VjdGlvblwiPlxuICAgICAgICAgIDxiPkN1c3RvbXMgSW5zcGVjdGlvbiBSZXF1aXJlZDwvYj48YnIvPlxuICAgICAgICAgIERlY2xhcmVkIENhcmdvOiAke1xuICAgICAgICAgICAgY2FyZ29cbiAgICAgICAgICAgICAgPyBgPGI+JHtjYXJnby5xdHl9XHUwMEQ3ICR7R09PRFNbY2FyZ28uZ29vZF0uaWNvbn0gJHtHT09EU1tjYXJnby5nb29kXS5uYW1lfTwvYj4gKCR7dmFsfWcgdmFsdWUpYFxuICAgICAgICAgICAgICA6ICdCYWxsYXN0J1xuICAgICAgICAgIH08YnIvPlxuICAgICAgICAgIEh1bGwgQ29uZGl0aW9uOiA8Yj4ke01hdGgucm91bmQoZGhvdy5odWxsKX0lPC9iPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxM3B4O2NvbG9yOnZhcigtLWNvcmFsLW11dGVkKTttYXJnaW4tYm90dG9tOjRweDtcIj5TZWxlY3QgQ3VzdG9tcyBEdXR5IFJhdGU6PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJidG4tY29sXCI+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNlY29uZGFyeS1idG4gZ29vZC1idG5cIiBkYXRhLXRhcmlmZj1cIjAuMDVcIj5HZW5lcm91cyA1JSAoKyR7ZDV9ZyBcdTIwMjIgKzQgUmVwKTwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJwcmltYXJ5LWJ0blwiIGRhdGEtdGFyaWZmPVwiMC4xMlwiPkZhaXIgMTIlICgrJHtkMTJ9ZyBcdTIwMjIgKzEgUmVwKTwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWNvbmRhcnktYnRuIGRhbmdlci1idG5cIiBkYXRhLXRhcmlmZj1cIjAuMjJcIj5TdGVlcCAyMiUgKCske2QyMn1nIFx1MjAyMiBEaXNwdXRlIFJpc2spPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9IGVsc2UgaWYgKGRob3cucGhhc2UgPT09ICdkb2NrZWRfcmVhZHknIHx8IGRob3cucGhhc2UgPT09ICdxdWV1ZWRfbW9uc29vbicpIHtcbiAgICAgIGNvbnN0IHdpbmQgPSBldmFsdWF0ZVdpbmQoc2Vhc29uLCBkaG93LmxhbmUsICdkZXBhcnQnKTtcbiAgICAgIGNvbnN0IGNhbGxvdXRDbGFzcyA9XG4gICAgICAgIHdpbmQgPT09ICdmYXZvcmFibGUnID8gJ2Zhdm9yYWJsZScgOiB3aW5kID09PSAnZG9sZHJ1bXMnID8gJ3Jpc2t5JyA6ICdkYW5nZXInO1xuICAgICAgY29uc3QgbGFuZU5hbWUgPSBkaG93LmxhbmUgPT09ICduZScgPyAnTkUgdG93YXJkIEFyYWJpYS9JbmRpYS9DaGluYScgOiAnU1cgdG93YXJkIFNvZmFsYSc7XG4gICAgICBjb25zdCBjYWxsb3V0VGV4dCA9XG4gICAgICAgIHdpbmQgPT09ICdmYXZvcmFibGUnXG4gICAgICAgICAgPyBgXHUyNzEzIFRhaWx3aW5kICR7ZGhvdy5sYW5lID09PSAnbmUnID8gJ1x1MjE5NycgOiAnXHUyMTk5J30gXHUyMDE0IE9wdGltYWwgdG8gc2FpbCAke2xhbmVOYW1lfSFgXG4gICAgICAgICAgOiB3aW5kID09PSAnZG9sZHJ1bXMnXG4gICAgICAgICAgPyBgXHUyNkEwIERvbGRydW1zIFx1MjdGMyBcdTIwMTQgU2FpbGluZyBub3cgcmlza3Mgc3F1YWxsIGRhbWFnZS5gXG4gICAgICAgICAgOiBgXHUyNzE2IE9wcG9zaW5nIFdpbmQgXHUyMDE0IFNhaWxpbmcgJHtsYW5lTmFtZX0gd2lsbCBkYW1hZ2UgaHVsbCAmIGRyb3AgY2FyZ28hYDtcblxuICAgICAgY29uc3Qgc3VtbWFyeSA9IHRoaXMuc2ltLmdldFdhcmVob3VzZVN1bW1hcnkoKTtcbiAgICAgIGNvbnN0IHdhbnRlZE5hbWVzID0gcGFydG5lci53YW50cy5tYXAoKGcpID0+IEdPT0RTW2ddLm5hbWUpLmpvaW4oJywgJyk7XG4gICAgICBsZXQgY2FyZ29CdXR0b25zID0gJyc7XG4gICAgICBmb3IgKGNvbnN0IGdpZCBvZiBHT09EX09SREVSKSB7XG4gICAgICAgIGNvbnN0IGF2YWlsYWJsZSA9XG4gICAgICAgICAgc3VtbWFyeVtnaWRdLmNvdW50ICsgKGRob3cub3V0Ym91bmRDYXJnbz8uZ29vZCA9PT0gZ2lkID8gZGhvdy5vdXRib3VuZENhcmdvLnF0eSA6IDApO1xuICAgICAgICBpZiAoYXZhaWxhYmxlIDw9IDApIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBpc1NlbCA9IGRob3cub3V0Ym91bmRDYXJnbz8uZ29vZCA9PT0gZ2lkO1xuICAgICAgICBjb25zdCB3YW50ZWQgPSBwYXJ0bmVyLndhbnRzLmluY2x1ZGVzKGdpZCk7XG4gICAgICAgIGNhcmdvQnV0dG9ucyArPSBgXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNhcmdvLXBpY2stYnRuICR7aXNTZWwgPyAnc2VsZWN0ZWQnIDogJyd9XCIgZGF0YS1sb2FkLWdvb2Q9XCIke2dpZH1cIj5cbiAgICAgICAgICAgIDxzcGFuPiR7R09PRFNbZ2lkXS5pY29ufSAke0dPT0RTW2dpZF0ubmFtZX0gKCR7YXZhaWxhYmxlfSBhdmFpbCk8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2NvbG9yOiR7d2FudGVkID8gJyM5ZmY1ZWMnIDogJ3ZhcigtLWNvcmFsLW11dGVkKSd9O1wiPlxuICAgICAgICAgICAgICAke2lzU2VsID8gYExvYWRlZCAke2Rob3cub3V0Ym91bmRDYXJnbyEucXR5fWAgOiB3YW50ZWQgPyAnSGlnaCBEZW1hbmQgXHUyNjA1JyA6ICdMb2FkJ31cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgYDtcbiAgICAgIH1cbiAgICAgIGlmICghY2FyZ29CdXR0b25zKSB7XG4gICAgICAgIGNhcmdvQnV0dG9ucyA9IGA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEyLjVweDtjb2xvcjp2YXIoLS1jb3JhbC1tdXRlZCk7XCI+V2FyZWhvdXNlIGVtcHR5IFx1MjAxNCBjbGVhciBpbmNvbWluZyBzaGlwcyBvciBzYWlsIGluIGJhbGxhc3QuPC9kaXY+YDtcbiAgICAgIH1cblxuICAgICAgYm9keUh0bWwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1zZWN0aW9uXCI+XG4gICAgICAgICAgPGI+TG9hZCBFeHBvcnQgQ2FyZ288L2I+IFx1MjAyMiBXYW50czogPHNwYW4gc3R5bGU9XCJjb2xvcjojOWZmNWVjO1wiPiR7d2FudGVkTmFtZXN9PC9zcGFuPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJidG4tY29sXCI+JHtjYXJnb0J1dHRvbnN9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwid2luZC1jYWxsb3V0ICR7Y2FsbG91dENsYXNzfVwiPiR7Y2FsbG91dFRleHR9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJidG4tcm93XCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImFjdC1kaXNwYXRjaFwiIGNsYXNzPVwiJHtcbiAgICAgICAgICAgIHdpbmQgPT09ICdmYXZvcmFibGUnID8gJ3ByaW1hcnktYnRuJyA6ICdzZWNvbmRhcnktYnRuIGRhbmdlci1idG4nXG4gICAgICAgICAgfVwiPiR7d2luZCA9PT0gJ2Zhdm9yYWJsZScgPyAnRGlzcGF0Y2ggTm93JyA6ICdGb3JjZSBTYWlsIChSaXNreSknfTwvYnV0dG9uPlxuICAgICAgICAgICR7XG4gICAgICAgICAgICB3aW5kICE9PSAnZmF2b3JhYmxlJyAmJiBkaG93LnBoYXNlICE9PSAncXVldWVkX21vbnNvb24nXG4gICAgICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJhY3QtcXVldWVcIiBjbGFzcz1cInByaW1hcnktYnRuXCI+UXVldWUgZm9yIE1vbnNvb248L2J1dHRvbj5gXG4gICAgICAgICAgICAgIDogZGhvdy5waGFzZSA9PT0gJ3F1ZXVlZF9tb25zb29uJ1xuICAgICAgICAgICAgICA/IGA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxM3B4O2NvbG9yOiM5ZmY1ZWM7YWxpZ24tc2VsZjpjZW50ZXI7XCI+XHUyM0YzIFF1ZXVlZCBmb3IgVGFpbHdpbmQ8L3NwYW4+YFxuICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgdGhpcy5kaG93UGFuZWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLWhlYWRlclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9ydHJhaXQtZnJhbWVcIj48aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2NhcHRhaW5fcG9ydHJhaXQucG5nXCIgYWx0PVwiQ2FwdGFpblwiIC8+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC10aXRsZS13cmFwXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLXRpdGxlXCI+JHtkaG93Lm5hbWV9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLXN1YlwiPiR7ZGhvdy5jYXB0YWluTmFtZX0gXHUyMDIyICR7cGFydG5lci5uYW1lfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jbG9zZS1kaG93XCIgY2xhc3M9XCJjbG9zZS14XCI+XHUyNzE1PC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICAgICR7Ym9keUh0bWx9XG4gICAgYDtcblxuICAgIHRoaXMud2lyZURob3dQYW5lbEFjdGlvbnMoZGhvdyk7XG4gIH1cblxuICBwcml2YXRlIHdpcmVEaG93UGFuZWxBY3Rpb25zKGRob3c6IERob3dFbnRpdHkpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWRob3cnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNlbGVjdERob3cobnVsbCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWN0LXdhdmUtaW4nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS53YXZlSW5Ib2xkaW5nRGhvdyhkaG93LmlkKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtbGVhdmUtaG9sZCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2VsZWN0RGhvdyhudWxsKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZGhvd1BhbmVsLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS10YXJpZmZdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHJhdGUgPSBOdW1iZXIoYnRuLmRhdGFzZXQudGFyaWZmKSBhcyAwLjA1IHwgMC4xMiB8IDAuMjI7XG4gICAgICAgIHRoaXMuc2ltLmFwcGx5Q3VzdG9tc1RhcmlmZihkaG93LmlkLCByYXRlKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5kaG93UGFuZWwucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWxvYWQtZ29vZF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgZ2lkID0gYnRuLmRhdGFzZXQubG9hZEdvb2QgYXMgdHlwZW9mIEdPT0RfT1JERVJbbnVtYmVyXTtcbiAgICAgICAgdGhpcy5zaW0ubG9hZEV4cG9ydENhcmdvKGRob3cuaWQsIGdpZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtZGlzcGF0Y2gnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5kaXNwYXRjaERob3coZGhvdy5pZCk7XG4gICAgICB0aGlzLnNlbGVjdERob3cobnVsbCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWN0LXF1ZXVlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0ucXVldWVGb3JNb25zb29uKGRob3cuaWQpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEaXNwdXRlTW9kYWwoZGlzcHV0ZTogRGlzcHV0ZUV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5kaXNwdXRlTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgY29uc3QgZW5mb3JjZUdvbGQgPSBkaXNwdXRlLmxhd2Z1bER1dHkgKyBNYXRoLnJvdW5kKGRpc3B1dGUubGF3ZnVsRHV0eSAqIDAuNDUpO1xuICAgIGNvbnN0IG5lZ0dvbGQgPSBNYXRoLnJvdW5kKGRpc3B1dGUubGF3ZnVsRHV0eSAqIDAuODUpO1xuXG4gICAgdGhpcy5kaXNwdXRlQ29udGVudC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZGlzcHV0ZS1wb3J0cmFpdHNcIj5cbiAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjEwcHg7XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBvcnRyYWl0LWZyYW1lXCI+PGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy9jYXB0YWluX3BvcnRyYWl0LnBuZ1wiIGFsdD1cIkNhcHRhaW5cIiAvPjwvZGl2PlxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFuZWwtdGl0bGVcIj5UYXJpZmYgRGlzcHV0ZSAmYW1wOyBCcmliZSE8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1zdWJcIj4ke2Rpc3B1dGUuY2FwdGFpbk5hbWV9IFx1MjAyMiAke2Rpc3B1dGUuc2hpcE5hbWV9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9ydHJhaXQtZnJhbWVcIj48aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2hhcmJvcl9tYXN0ZXIucG5nXCIgYWx0PVwiSGFyYm9yIE1hc3RlclwiIC8+PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1zZWN0aW9uXCIgc3R5bGU9XCJmb250LXNpemU6MTQuNXB4O1wiPlxuICAgICAgICAke2Rpc3B1dGUuZGVzY3JpcHRpb259XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJidG4tY29sXCI+XG4gICAgICAgIDxidXR0b24gaWQ9XCJkaXNwdXRlLWVuZm9yY2VcIiBjbGFzcz1cInByaW1hcnktYnRuXCI+XG4gICAgICAgICAgRW5mb3JjZSBLaWx3YSBMYXcgKCske2VuZm9yY2VHb2xkfWcgRHV0eSAmYW1wOyBGaW5lIFx1MjAyMiArNiBSZXApXG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8YnV0dG9uIGlkPVwiZGlzcHV0ZS1uZWdvdGlhdGVcIiBjbGFzcz1cInNlY29uZGFyeS1idG4gZ29vZC1idG5cIj5cbiAgICAgICAgICBOZWdvdGlhdGUgRmFpciBDb21wcm9taXNlICgrJHtuZWdHb2xkfWcgXHUyMDIyICsyIFJlcClcbiAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDxidXR0b24gaWQ9XCJkaXNwdXRlLWJyaWJlXCIgY2xhc3M9XCJzZWNvbmRhcnktYnRuIGRhbmdlci1idG5cIj5cbiAgICAgICAgICBBY2NlcHQgR3VhcmQgQnJpYmUgKCske2Rpc3B1dGUuYnJpYmVPZmZlcn1nIFdpbmRmYWxsIFx1MjAyMiAtMTIgUmVwKVxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBmaW5pc2ggPSAoY2hvaWNlOiAnZW5mb3JjZScgfCAnbmVnb3RpYXRlJyB8ICdicmliZScpID0+IHtcbiAgICAgIHRoaXMuZGlzcHV0ZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0ucmVzb2x2ZURpc3B1dGUoY2hvaWNlKTtcbiAgICB9O1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3B1dGUtZW5mb3JjZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGZpbmlzaCgnZW5mb3JjZScpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcHV0ZS1uZWdvdGlhdGUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiBmaW5pc2goJ25lZ290aWF0ZScpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcHV0ZS1icmliZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGZpbmlzaCgnYnJpYmUnKSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck1pbGVzdG9uZU1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0cztcbiAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuZW5kQ29udGVudC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IHN0eWxlPVwidGV4dC1hbGlnbjpjZW50ZXI7XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJnYW1lLXRpdGxlXCIgc3R5bGU9XCJmb250LXNpemU6MzJweDtcIj5Hb2xkZW4gQWdlIG9mIEtpbHdhITwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2FtZS1zdWJ0aXRsZVwiPk1hc3RlciBvZiB0aGUgSW5kaWFuIE9jZWFuIE1vbnNvb25zPC9kaXY+XG4gICAgICAgIDxwIHN0eWxlPVwiZm9udC1zaXplOjE0LjVweDttYXJnaW4tYm90dG9tOjEwcHg7XCI+XG4gICAgICAgICAgVW5kZXIgeW91ciB3YXRjaGZ1bCBleWUgYXRvcCB0aGUgY29yYWwtc3RvbmUgZm9ydCwgS2lsd2EgdGhyaXZlcyBhcyB0aGUgamV3ZWwgb2YgdGhlIFN3YWhpbGkgQ29hc3QhXG4gICAgICAgIDwvcD5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktZ3JpZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PGRpdiBjbGFzcz1cInN0YXQtbGFiZWxcIj5UcmVhc3VyeTwvZGl2PjxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlIGdvbGRcIj4ke3MuZ29sZH1nPC9kaXY+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48ZGl2IGNsYXNzPVwic3RhdC1sYWJlbFwiPlRyYWRlIFZvbHVtZTwvZGl2PjxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlXCI+JHtzLnRyYWRlVm9sdW1lfSBDcmF0ZXM8L2Rpdj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxkaXYgY2xhc3M9XCJzdGF0LWxhYmVsXCI+UmVwdXRhdGlvbjwvZGl2PjxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlIGdvb2RcIj4ke3MucmVwdXRhdGlvbn08L2Rpdj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxkaXYgY2xhc3M9XCJzdGF0LWxhYmVsXCI+RGlzcHV0ZXMgUmVzb2x2ZWQ8L2Rpdj48ZGl2IGNsYXNzPVwic3RhdC12YWx1ZVwiPiR7cy5kaXNwdXRlc1Jlc29sdmVkfTwvZGl2PjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiYnRuLXJvd1wiIHN0eWxlPVwianVzdGlmeS1jb250ZW50OmNlbnRlcjtcIj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jb250aW51ZS1lbmRsZXNzXCIgY2xhc3M9XCJwcmltYXJ5LWJ0blwiPkNvbnRpbnVlIEVuZGxlc3MgVHJhZGU8L2J1dHRvbj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1uZXctY2hhcnRlclwiIGNsYXNzPVwic2Vjb25kYXJ5LWJ0blwiPk5ldyBDaGFydGVyPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb250aW51ZS1lbmRsZXNzJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnN0YXRzLm1pbGVzdG9uZURpc21pc3NlZCA9IHRydWU7XG4gICAgICB0aGlzLnNpbS5tb2RhbFBhdXNlZCA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXctY2hhcnRlcicpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnYmVsbCcpO1xuICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHYW1lT3Zlck1vZGFsKHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc2ltLnN0YXRzO1xuICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5lbmRDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgc3R5bGU9XCJ0ZXh0LWFsaWduOmNlbnRlcjtcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdhbWUtdGl0bGVcIiBzdHlsZT1cImZvbnQtc2l6ZTozMnB4O2NvbG9yOnZhcigtLWRhbmdlcik7XCI+SGFyYm9yIENoYXJ0ZXIgRW5kZWQ8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdhbWUtc3VidGl0bGVcIiBzdHlsZT1cImNvbG9yOnZhcigtLWNvcmFsLW11dGVkKTtcIj4ke3JlYXNvbn08L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktZ3JpZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PGRpdiBjbGFzcz1cInN0YXQtbGFiZWxcIj5ZZWFycyBTZXJ2ZWQ8L2Rpdj48ZGl2IGNsYXNzPVwic3RhdC12YWx1ZVwiPlllYXIgJHtzLnllYXJ9PC9kaXY+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48ZGl2IGNsYXNzPVwic3RhdC1sYWJlbFwiPlRyYWRlIFZvbHVtZTwvZGl2PjxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlXCI+JHtzLnRyYWRlVm9sdW1lfSBDcmF0ZXM8L2Rpdj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxkaXYgY2xhc3M9XCJzdGF0LWxhYmVsXCI+UGVhayBUcmVhc3VyeTwvZGl2PjxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlIGdvbGRcIj4ke3MucGVha0dvbGR9ZzwvZGl2PjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PGRpdiBjbGFzcz1cInN0YXQtbGFiZWxcIj5TaGlwcyBEaXNwYXRjaGVkPC9kaXY+PGRpdiBjbGFzcz1cInN0YXQtdmFsdWVcIj4ke3Muc2hpcHNEaXNwYXRjaGVkfTwvZGl2PjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiYnRuLXJvd1wiIHN0eWxlPVwianVzdGlmeS1jb250ZW50OmNlbnRlcjtcIj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1wbGF5LWFnYWluXCIgY2xhc3M9XCJwcmltYXJ5LWJ0biBzdGFydC1jdGFcIj5QbGF5IEFnYWluPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdiZWxsJyk7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtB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TUFBTTtBQUFBLFVBQ2pCLE1BQU0sSUFBSSxNQUFNO0FBQUEsVUFDaEIsWUFBWSxJQUFJLE1BQU07QUFBQSxVQUN0QixhQUFhLElBQUksTUFBTTtBQUFBLFVBQ3ZCLE9BQU8sSUFBSSxhQUFhO0FBQUEsVUFDeEIsTUFBTSxJQUFJLE1BQU07QUFBQSxVQUNoQixRQUFRLElBQUksaUJBQWlCO0FBQUEsVUFDN0IsZ0JBQWdCLElBQUksTUFBTSxPQUFPLENBQUMsTUFBTSxFQUFFLGNBQWMsQ0FBQyxFQUFFO0FBQUEsVUFDM0QsZUFBZSxJQUFJLFVBQVU7QUFBQSxVQUM3QixRQUFRLEVBQUUsR0FBRyxTQUFTLEdBQUcsR0FBRyxTQUFTLEVBQUU7QUFBQSxRQUN6QztBQUFBLE1BQ0Y7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLElBQUksQ0FBQztBQUNuRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQ0EsV0FBRyxVQUFVO0FBQUEsTUFDZjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksU0FBUztBQUNiLFdBQUcsVUFBVTtBQUFBLE1BQ2Y7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFNBQVM7QUFDYixXQUFHLFVBQVU7QUFBQSxNQUNmO0FBQUEsTUFDQSxTQUFTLE1BQWM7QUFDckIsWUFBSSxrQkFBa0I7QUFDdEIsV0FBRyxVQUFVO0FBQUEsTUFDZjtBQUFBLE1BQ0EsdUJBQXVCO0FBQ3JCLFlBQUkscUJBQXFCO0FBQUEsTUFDM0I7QUFBQSxJQUNGO0FBRUEsU0FBSztBQUNMLFNBQUs7QUFBQSxFQUNQO0FBRUEsT0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
