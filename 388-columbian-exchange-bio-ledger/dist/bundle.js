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

  // ../tmp/pf-build-phaser-shim-4zVuCC/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-4zVuCC/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio.ts
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "columbian_bio_ledger_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.audio.load({
          bgm: "assets/audio/atlas_bgm.mp3",
          parchment: "assets/audio/sfx_parchment.wav",
          bell: "assets/audio/sfx_bell.wav",
          splash: "assets/audio/sfx_splash.wav",
          stamp: "assets/audio/sfx_stamp.wav",
          alert: "assets/audio/sfx_alert.wav",
          milestone: "assets/audio/sfx_milestone.wav"
        });
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    play(key, volume = 0.7) {
      this.audio.unlock();
      this.audio.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/data.ts
  var START_YEAR = 1492;
  var END_YEAR = 1700;
  var REGIONS = {
    plains: {
      id: "plains",
      name: "North American Plains",
      shortName: "N.A. Plains",
      hemisphere: "western",
      color: "#8b5e34",
      colorHex: 9133620,
      pin: { u: 0.155, v: 0.345 },
      port: { u: 0.228, v: 0.395 },
      initialPopulationM: 7.5,
      initialCalories: 62,
      initialEcoHealth: 92,
      initialMobility: 38,
      nativeCargoes: ["maize"],
      description: "Vast grasslands of Indigenous hunting and farming nations."
    },
    meso_andes: {
      id: "meso_andes",
      name: "Mesoamerica & Andes",
      shortName: "Mesoamerica & Andes",
      hemisphere: "western",
      color: "#4a6b4e",
      colorHex: 4877134,
      pin: { u: 0.178, v: 0.545 },
      port: { u: 0.232, v: 0.535 },
      initialPopulationM: 34,
      initialCalories: 78,
      initialEcoHealth: 88,
      initialMobility: 46,
      nativeCargoes: ["potato", "maize", "cacao"],
      description: "Highland terraces and fertile valleys home to potatoes, maize, and cacao."
    },
    carib_brazil: {
      id: "carib_brazil",
      name: "Caribbean & Brazil",
      shortName: "Caribbean & Brazil",
      hemisphere: "western",
      color: "#b87630",
      colorHex: 12088880,
      pin: { u: 0.332, v: 0.725 },
      port: { u: 0.388, v: 0.71 },
      initialPopulationM: 12.5,
      initialCalories: 68,
      initialEcoHealth: 90,
      initialMobility: 42,
      nativeCargoes: ["maize", "cacao"],
      description: "Tropical islands and Atlantic coasts suited to warm-climate crops."
    },
    europe: {
      id: "europe",
      name: "Europe",
      shortName: "Europe",
      hemisphere: "eastern",
      color: "#2e4b66",
      colorHex: 3033958,
      pin: { u: 0.562, v: 0.335 },
      port: { u: 0.5, v: 0.385 },
      initialPopulationM: 78,
      initialCalories: 58,
      initialEcoHealth: 72,
      initialMobility: 68,
      nativeCargoes: ["wheat", "horse", "cattle", "pig", "sugarcane", "pathogen"],
      description: "Maritime kingdoms facing periodic grain famines and seeking Atlantic trade."
    },
    africa: {
      id: "africa",
      name: "West & Central Africa",
      shortName: "W. & C. Africa",
      hemisphere: "eastern",
      color: "#9c4e2e",
      colorHex: 10243630,
      pin: { u: 0.558, v: 0.595 },
      port: { u: 0.488, v: 0.58 },
      initialPopulationM: 48,
      initialCalories: 64,
      initialEcoHealth: 82,
      initialMobility: 56,
      nativeCargoes: ["sugarcane", "cattle", "pathogen"],
      description: "Rich agricultural kingdoms linked to Saharan and Atlantic trade."
    },
    asia: {
      id: "asia",
      name: "East & South Asia",
      shortName: "East & South Asia",
      hemisphere: "eastern",
      color: "#6b4c7a",
      colorHex: 7031930,
      pin: { u: 0.875, v: 0.515 },
      port: { u: 0.84, v: 0.585 },
      initialPopulationM: 235,
      initialCalories: 66,
      initialEcoHealth: 76,
      initialMobility: 64,
      nativeCargoes: ["sugarcane", "wheat", "pig"],
      description: "Populous empires where hardy New World crops could unlock hillside farming."
    }
  };
  var REGION_ORDER = [
    "plains",
    "meso_andes",
    "carib_brazil",
    "europe",
    "africa",
    "asia"
  ];
  var CARGOES = {
    potato: {
      id: "potato",
      name: "Potatoes",
      category: "crop",
      textureKey: "medallion_potato",
      imagePath: "assets/sprites/medallion_potato.png",
      cost: 15,
      originHemisphere: "western",
      shortEffect: "++Calories, famine buffer",
      historicalNote: "High-calorie Andean tubers thrive in cool European and Asian soils, stabilizing harvests."
    },
    maize: {
      id: "maize",
      name: "Maize",
      category: "crop",
      textureKey: "medallion_maize",
      imagePath: "assets/sprites/medallion_maize.png",
      cost: 15,
      originHemisphere: "western",
      shortEffect: "++Calories, drought hardy",
      historicalNote: "Versatile Mesoamerican corn expands caloric output across Europe, Africa, and Asia."
    },
    sugarcane: {
      id: "sugarcane",
      name: "Sugarcane",
      category: "crop",
      textureKey: "medallion_sugarcane",
      imagePath: "assets/sprites/medallion_sugarcane.png",
      cost: 20,
      originHemisphere: "eastern",
      shortEffect: "++Trade, plantation shift",
      historicalNote: "Tropical cash crop booming in Caribbean & Brazil, driving forced-labor plantation systems."
    },
    wheat: {
      id: "wheat",
      name: "Wheat",
      category: "crop",
      textureKey: "medallion_wheat",
      imagePath: "assets/sprites/medallion_wheat.png",
      cost: 12,
      originHemisphere: "eastern",
      shortEffect: "+Calories, temperate grain",
      historicalNote: "Old World staple grain establishing new breadbasket regions in the Americas."
    },
    cacao: {
      id: "cacao",
      name: "Cacao",
      category: "crop",
      textureKey: "medallion_cacao",
      imagePath: "assets/sprites/medallion_cacao.png",
      cost: 18,
      originHemisphere: "western",
      shortEffect: "++Trade coins & demand",
      historicalNote: "Prized Mesoamerican beans spark a booming luxury trade across European courts."
    },
    horse: {
      id: "horse",
      name: "Horses",
      category: "livestock",
      textureKey: "medallion_horse",
      imagePath: "assets/sprites/medallion_horse.png",
      cost: 22,
      originHemisphere: "eastern",
      shortEffect: "++Mobility & Plains trade",
      historicalNote: "Reintroduced to the Americas, horses transform Plains hunting, travel, and diplomacy."
    },
    cattle: {
      id: "cattle",
      name: "Cattle",
      category: "livestock",
      textureKey: "medallion_cattle",
      imagePath: "assets/sprites/medallion_cattle.png",
      cost: 18,
      originHemisphere: "eastern",
      shortEffect: "+Calories, -Eco grazing",
      historicalNote: "Provides meat, hides, and draft labor across the Americas while reshaping grasslands."
    },
    pig: {
      id: "pig",
      name: "Pigs",
      category: "livestock",
      textureKey: "medallion_pig",
      imagePath: "assets/sprites/medallion_pig.png",
      cost: 14,
      originHemisphere: "eastern",
      shortEffect: "+Calories, rapid spread",
      historicalNote: "Fast-reproducing Old World livestock quickly multiply in New World forests and farms."
    },
    pathogen: {
      id: "pathogen",
      name: "Smallpox",
      category: "pathogen",
      textureKey: "medallion_pathogen",
      imagePath: "assets/sprites/medallion_pathogen.png",
      cost: 0,
      originHemisphere: "eastern",
      shortEffect: "Models epidemic collapse",
      historicalNote: "Old World diseases devastated immunologically isolated Indigenous societies across the Americas."
    }
  };
  function createInitialMilestones() {
    return [
      {
        id: "caloric_rev",
        title: "Caloric Revolution",
        description: "Route Potatoes or Maize from the Americas to Europe or Asia.",
        completed: false
      },
      {
        id: "mounted_plains",
        title: "Mounted Plains Mobility",
        description: "Introduce Horses from Europe to the North American Plains.",
        completed: false
      },
      {
        id: "epidemic_record",
        title: "Document Pathogen Impact",
        description: "Observe Old World pathogen exposure in the Americas (via unquarantined ship or Smallpox study).",
        completed: false
      },
      {
        id: "plantation_loop",
        title: "Plantation Feedback Loop",
        description: "Route Sugarcane to Caribbean & Brazil and observe its labor & trade shift.",
        completed: false
      },
      {
        id: "global_web",
        title: "Hemispheric Food Web",
        description: "Complete at least 6 biological transfers linking both hemispheres.",
        completed: false
      }
    ];
  }

  // src/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    onRegionClickCb;
    mapImage;
    laneGraphics;
    previewGraphics;
    pinVisuals = /* @__PURE__ */ new Map();
    voyageVisuals = /* @__PURE__ */ new Map();
    // Map transform rect in viewport coordinates
    mapX = 0;
    mapY = 0;
    mapW = 1280;
    mapH = 720;
    mapScale = 1;
    pointerWorld = { x: 0, y: 0 };
    hoveredRegion = null;
    animTime = 0;
    resizeHandler;
    arrivalHandler;
    constructor() {
      super({ key: "MapScene" });
    }
    bindSystems(sim, audio, onRegionClick) {
      this.sim = sim;
      this.audio = audio;
      this.onRegionClickCb = onRegionClick;
    }
    preload() {
      this.load.image("atlas_map", "assets/backgrounds/atlas_map.png");
      this.load.image("trade_ship", "assets/sprites/trade_ship.png");
      for (const cargo of Object.values(CARGOES)) {
        this.load.image(cargo.textureKey, cargo.imagePath);
      }
    }
    create() {
      this.pinVisuals.clear();
      this.voyageVisuals.clear();
      this.hoveredRegion = null;
      this.animTime = 0;
      this.mapImage = this.add.image(0, 0, "atlas_map").setOrigin(0, 0).setDepth(0);
      this.laneGraphics = this.add.graphics().setDepth(5);
      this.previewGraphics = this.add.graphics().setDepth(6);
      for (const id of REGION_ORDER) {
        this.createRegionPin(id);
      }
      this.input.on("pointermove", (p) => {
        this.pointerWorld.x = p.x;
        this.pointerWorld.y = p.y;
      });
      this.arrivalHandler = (v, triggeredPathogen) => {
        this.spawnArrivalFeedback(v, triggeredPathogen);
      };
      this.sim.on("voyage_arrived", this.arrivalHandler);
      this.layoutMap(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layoutMap(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once(import_phaser.default.Scenes.Events.SHUTDOWN, () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        if (this.arrivalHandler) this.sim.off("voyage_arrived", this.arrivalHandler);
      });
    }
    createRegionPin(id) {
      const cfg = REGIONS[id];
      const container = this.add.container(0, 0).setDepth(15);
      const pulseRing = this.add.circle(0, 0, 28, cfg.colorHex, 0.16);
      pulseRing.setStrokeStyle(2, cfg.colorHex, 0.55);
      const outerRing = this.add.circle(0, 0, 22, 16314849, 0.96);
      outerRing.setStrokeStyle(3, cfg.colorHex, 1);
      const innerPlate = this.add.circle(0, 0, 17, 16775920, 1);
      innerPlate.setStrokeStyle(1, 11107384, 0.7);
      const popText = this.add.text(0, -1, `${cfg.initialPopulationM.toFixed(0)}M`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#2c2117"
      }).setOrigin(0.5, 0.5);
      const nameText = this.add.text(0, 31, cfg.shortName, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#2c2117"
      }).setOrigin(0.5, 0.5);
      const padW = Math.max(82, nameText.width + 14);
      const namePlate = this.add.rectangle(0, 31, padW, 20, 16248798, 0.93).setStrokeStyle(1.2, 10125405, 0.9);
      const ecoBarBg = this.add.rectangle(0, 44, 56, 5, 4009502, 0.25);
      const ecoBarFill = this.add.rectangle(-28, 44, 56, 5, 4877134, 0.95).setOrigin(0, 0.5);
      const speciesGroup = this.add.container(0, 0);
      container.add([
        pulseRing,
        outerRing,
        innerPlate,
        popText,
        namePlate,
        nameText,
        ecoBarBg,
        ecoBarFill,
        speciesGroup
      ]);
      const hitCircle = new import_phaser.default.Geom.Circle(0, 4, 34);
      container.setInteractive(hitCircle, import_phaser.default.Geom.Circle.Contains);
      container.input.cursor = "pointer";
      container.on("pointerover", () => {
        this.hoveredRegion = id;
        this.tweens.add({
          targets: container,
          scale: 1.09,
          duration: 130,
          ease: "Quad.easeOut"
        });
      });
      container.on("pointerout", () => {
        if (this.hoveredRegion === id) this.hoveredRegion = null;
        this.tweens.add({
          targets: container,
          scale: 1,
          duration: 130,
          ease: "Quad.easeOut"
        });
      });
      container.on("pointerdown", () => {
        this.audio.unlockAndStartBgm();
        this.onRegionClickCb(id);
      });
      this.pinVisuals.set(id, {
        id,
        container,
        outerRing,
        pulseRing,
        innerPlate,
        popText,
        namePlate,
        nameText,
        ecoBarBg,
        ecoBarFill,
        speciesGroup,
        lastSpeciesKey: ""
      });
    }
    uvToScreen(u, v) {
      return {
        x: this.mapX + u * this.mapW,
        y: this.mapY + v * this.mapH
      };
    }
    layoutMap(viewW, viewH) {
      const texW = 2048;
      const texH = 1024;
      const scaleX = viewW / texW;
      const scaleY = viewH / texH;
      const minScale = Math.min(scaleX, scaleY);
      const maxScale = Math.max(scaleX, scaleY);
      this.mapScale = Math.min(maxScale, minScale * 1.12);
      this.mapW = texW * this.mapScale;
      this.mapH = texH * this.mapScale;
      this.mapX = (viewW - this.mapW) * 0.5;
      this.mapY = (viewH - this.mapH) * 0.5;
      this.mapImage.setPosition(this.mapX, this.mapY).setDisplaySize(this.mapW, this.mapH);
      const compact = viewH < 460 || viewW < 760;
      for (const id of REGION_ORDER) {
        const pin = this.pinVisuals.get(id);
        if (!pin) continue;
        const pos = this.uvToScreen(REGIONS[id].pin.u, REGIONS[id].pin.v);
        const padX = compact ? 52 : 68;
        const padTop = compact ? 58 : 78;
        const padBot = compact ? 136 : 134;
        const cx = import_phaser.default.Math.Clamp(pos.x, padX, viewW - padX);
        const cy = import_phaser.default.Math.Clamp(pos.y, padTop, viewH - padBot);
        pin.container.setPosition(cx, cy);
        pin.container.setScale(compact ? 0.84 : 1);
      }
    }
    getCurvePoints(fromId, toId) {
      const p0Raw = this.uvToScreen(REGIONS[fromId].port.u, REGIONS[fromId].port.v);
      const p2Raw = this.uvToScreen(REGIONS[toId].port.u, REGIONS[toId].port.v);
      const p0 = new import_phaser.default.Math.Vector2(p0Raw.x, p0Raw.y);
      const p2 = new import_phaser.default.Math.Vector2(p2Raw.x, p2Raw.y);
      if (fromId === "asia" || toId === "asia") {
        const capeRaw = this.uvToScreen(0.62, 0.9);
        const c12 = new import_phaser.default.Math.Vector2(capeRaw.x, Math.min(this.scale.height - 84, capeRaw.y));
        return [p0, c12, p2];
      }
      const midX = (p0.x + p2.x) * 0.5;
      const midY = (p0.y + p2.y) * 0.5;
      const dx = p2.x - p0.x;
      const dy = p2.y - p0.y;
      const dist = Math.hypot(dx, dy);
      const arcLift = Math.min(72, dist * 0.18);
      const c1 = new import_phaser.default.Math.Vector2(midX, midY - arcLift);
      return [p0, c1, p2];
    }
    sampleQuadratic(pts, t) {
      const [p0, p1, p2] = pts;
      const inv = 1 - t;
      const x = inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x;
      const y = inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y;
      const tx = 2 * inv * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
      const ty = 2 * inv * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
      return { x, y, angle: Math.atan2(ty, tx) };
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      this.sim.step(dt);
      this.updatePins();
      this.drawSeaLanes();
      this.updateVoyageSprites();
    }
    updatePins() {
      const pulse = 1 + Math.sin(this.animTime * 3.2) * 0.08;
      for (const id of REGION_ORDER) {
        const pin = this.pinVisuals.get(id);
        const st = this.sim.regions[id];
        const cfg = REGIONS[id];
        if (!pin || !st) continue;
        pin.popText.setText(`${st.populationM.toFixed(1)}M`);
        const ecoRatio = import_phaser.default.Math.Clamp(st.ecoHealth / 100, 0, 1);
        pin.ecoBarFill.width = 56 * ecoRatio;
        const ecoColor = st.ecoHealth >= 70 ? 4877134 : st.ecoHealth >= 50 ? 13145667 : 10367272;
        pin.ecoBarFill.setFillStyle(ecoColor, 0.95);
        const isOrigin = this.sim.selectedOrigin === id;
        const isDestCandidate = this.sim.selectedOrigin !== null && this.sim.selectedCargo !== null && this.sim.selectedOrigin !== id;
        if (st.pathogenSeverity > 0.12) {
          pin.pulseRing.setFillStyle(10367272, 0.28);
          pin.pulseRing.setStrokeStyle(2.5, 10367272, 0.9);
          pin.pulseRing.setScale(1.06 + Math.sin(this.animTime * 6.5) * 0.16);
        } else if (isOrigin) {
          pin.pulseRing.setFillStyle(3033958, 0.25);
          pin.pulseRing.setStrokeStyle(3, 3033958, 0.95);
          pin.pulseRing.setScale(1.12 + Math.sin(this.animTime * 4.5) * 0.08);
        } else if (isDestCandidate) {
          pin.pulseRing.setFillStyle(13145667, 0.24);
          pin.pulseRing.setStrokeStyle(2.5, 13145667, 0.92);
          pin.pulseRing.setScale(1.08 + Math.sin(this.animTime * 5) * 0.1);
        } else {
          pin.pulseRing.setFillStyle(cfg.colorHex, 0.13);
          pin.pulseRing.setStrokeStyle(1.5, cfg.colorHex, 0.45);
          pin.pulseRing.setScale(pulse);
        }
        const speciesKey = st.species.filter((s) => s !== "pathogen").join(",");
        if (pin.lastSpeciesKey !== speciesKey) {
          pin.lastSpeciesKey = speciesKey;
          pin.speciesGroup.removeAll(true);
          const displaySpecies = st.species.filter((s) => s !== "pathogen").slice(0, 6);
          const count = displaySpecies.length;
          displaySpecies.forEach((cargoId, idx) => {
            const spread = Math.min(Math.PI * 0.85, (count - 1) * 0.46);
            const angle = -Math.PI / 2 - spread / 2 + (count > 1 ? spread * idx / (count - 1) : 0);
            const rad = 32;
            const sx = Math.cos(angle) * rad;
            const sy = Math.sin(angle) * rad;
            const icon = this.add.image(sx, sy, CARGOES[cargoId].textureKey).setDisplaySize(21, 21).setOrigin(0.5);
            pin.speciesGroup.add(icon);
          });
        }
      }
    }
    drawSeaLanes() {
      this.laneGraphics.clear();
      this.previewGraphics.clear();
      for (const v of this.sim.voyages) {
        const pts = this.getCurvePoints(v.from, v.to);
        const isRisky = v.hasHitchhikerPathogen || v.cargo === "pathogen";
        const color = isRisky ? 10367272 : 3033958;
        this.drawDashedCurve(this.laneGraphics, pts, color, 2.5, 0.72);
      }
      if (this.sim.selectedOrigin && this.sim.selectedCargo) {
        const targetId = this.hoveredRegion && this.hoveredRegion !== this.sim.selectedOrigin ? this.hoveredRegion : null;
        if (targetId) {
          const pts = this.getCurvePoints(this.sim.selectedOrigin, targetId);
          this.drawDashedCurve(this.previewGraphics, pts, 13145667, 3.2, 0.92);
        } else if (this.pointerWorld.x > 0 && this.pointerWorld.y > 0) {
          const p0Raw = this.uvToScreen(
            REGIONS[this.sim.selectedOrigin].port.u,
            REGIONS[this.sim.selectedOrigin].port.v
          );
          const p0 = new import_phaser.default.Math.Vector2(p0Raw.x, p0Raw.y);
          const p2 = new import_phaser.default.Math.Vector2(this.pointerWorld.x, this.pointerWorld.y);
          const mid = new import_phaser.default.Math.Vector2((p0.x + p2.x) * 0.5, (p0.y + p2.y) * 0.5 - 32);
          this.drawDashedCurve(this.previewGraphics, [p0, mid, p2], 11107384, 2.2, 0.65);
        }
      }
    }
    drawDashedCurve(g, pts, color, width, alpha) {
      g.lineStyle(width, color, alpha);
      const segments = 26;
      for (let i = 0; i < segments; i += 2) {
        const t0 = i / segments;
        const t1 = Math.min(1, (i + 1.15) / segments);
        const a = this.sampleQuadratic(pts, t0);
        const b = this.sampleQuadratic(pts, t1);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
      }
    }
    updateVoyageSprites() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const v of this.sim.voyages) {
        activeIds.add(v.id);
        let vis = this.voyageVisuals.get(v.id);
        if (!vis) {
          const container = this.add.container(0, 0).setDepth(22);
          const ship = this.add.image(0, 0, "trade_ship").setDisplaySize(54, 54).setOrigin(0.5);
          const badge = this.add.image(14, -18, CARGOES[v.cargo].textureKey).setDisplaySize(28, 28).setOrigin(0.5);
          let hazardRing;
          if (v.hasHitchhikerPathogen || v.cargo === "pathogen") {
            hazardRing = this.add.circle(0, 0, 26, 10367272, 0.14);
            hazardRing.setStrokeStyle(2, 10367272, 0.85);
            container.add(hazardRing);
          }
          container.add([ship, badge]);
          vis = { id: v.id, container, ship, badge, hazardRing };
          this.voyageVisuals.set(v.id, vis);
        }
        const pts = this.getCurvePoints(v.from, v.to);
        const sample = this.sampleQuadratic(pts, import_phaser.default.Math.Clamp(v.progress, 0, 1));
        const bobY = Math.sin(this.animTime * 5.2 + v.progress * 10) * 2.5;
        vis.container.setPosition(sample.x, sample.y + bobY);
        const sailingLeft = Math.cos(sample.angle) < 0;
        vis.ship.setFlipX(sailingLeft);
        vis.badge.setPosition(sailingLeft ? -14 : 14, -18);
        if (vis.hazardRing) {
          vis.hazardRing.setScale(0.95 + Math.sin(this.animTime * 8) * 0.14);
        }
      }
      for (const [id, vis] of this.voyageVisuals.entries()) {
        if (!activeIds.has(id)) {
          vis.container.destroy(true);
          this.voyageVisuals.delete(id);
        }
      }
    }
    spawnArrivalFeedback(v, triggeredPathogen) {
      const pin = this.pinVisuals.get(v.to);
      if (!pin) return;
      const x = pin.container.x;
      const y = pin.container.y;
      const ringColor = triggeredPathogen ? 10367272 : 4877134;
      const ripple = this.add.circle(x, y, 22, ringColor, 0.25).setDepth(25);
      ripple.setStrokeStyle(3, ringColor, 0.9);
      this.tweens.add({
        targets: ripple,
        scale: 2.6,
        alpha: 0,
        duration: 750,
        ease: "Cubic.easeOut",
        onComplete: () => ripple.destroy()
      });
      const medal = this.add.image(x, y - 10, triggeredPathogen ? "medallion_pathogen" : CARGOES[v.cargo].textureKey).setDisplaySize(38, 38).setDepth(26);
      this.tweens.add({
        targets: medal,
        y: y - 54,
        alpha: 0,
        scale: 1.15,
        duration: 1050,
        ease: "Quad.easeOut",
        onComplete: () => medal.destroy()
      });
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var Simulation = class extends eventemitter3_default {
    screen = "title";
    mode = "expedition";
    yearFloat = START_YEAR;
    year = START_YEAR;
    coins = 120;
    score = 0;
    paused = false;
    speed = 1;
    // 1x or 2x
    transfersCompleted = 0;
    quarantineEnabled = false;
    expeditionEnded = false;
    selectedOrigin = null;
    selectedCargo = null;
    regions;
    voyages = [];
    ledger = [];
    milestones = [];
    nextVoyageId = 1;
    nextEntryId = 1;
    lastRecordedYear = START_YEAR;
    lastMarketFluctYear = START_YEAR;
    constructor() {
      super();
      this.regions = this.buildInitialRegions();
      this.milestones = createInitialMilestones();
      this.addEntry(
        START_YEAR,
        "1492: Two Hemispheres Meet",
        "Transatlantic voyages open between the Eastern and Western Hemispheres. Select any region to dispatch crops, livestock, or study pathogen transmission.",
        "neutral"
      );
    }
    buildInitialRegions() {
      const out = {};
      for (const id of REGION_ORDER) {
        const cfg = REGIONS[id];
        out[id] = {
          id,
          populationM: cfg.initialPopulationM,
          initialPopulationM: cfg.initialPopulationM,
          calories: cfg.initialCalories,
          ecoHealth: cfg.initialEcoHealth,
          mobility: cfg.initialMobility,
          marketDemand: 1,
          marketLabel: "Balanced",
          species: [...cfg.nativeCargoes],
          pathogenExposed: cfg.hemisphere === "eastern",
          pathogenSeverity: 0,
          plantationShift: false,
          popHistory: [{ year: START_YEAR, pop: cfg.initialPopulationM }]
        };
      }
      return out;
    }
    reset(mode) {
      this.mode = mode;
      this.screen = "playing";
      this.yearFloat = START_YEAR;
      this.year = START_YEAR;
      this.coins = mode === "sandbox" ? 250 : 120;
      this.score = 0;
      this.paused = false;
      this.speed = 1;
      this.transfersCompleted = 0;
      this.quarantineEnabled = false;
      this.expeditionEnded = false;
      this.selectedOrigin = null;
      this.selectedCargo = null;
      this.voyages = [];
      this.ledger = [];
      this.milestones = createInitialMilestones();
      this.regions = this.buildInitialRegions();
      this.lastRecordedYear = START_YEAR;
      this.lastMarketFluctYear = START_YEAR;
      this.addEntry(
        START_YEAR,
        mode === "sandbox" ? "1492: Open Sandbox Mode" : "1492: Expedition Begins",
        "Click a region to load its crops or livestock, then click a destination region across the sea to chart a trade lane.",
        "neutral"
      );
      this.emit("change");
    }
    togglePause() {
      this.paused = !this.paused;
      this.emit("change");
    }
    setSpeed(speed) {
      this.speed = speed;
      if (this.paused) this.paused = false;
      this.emit("change");
    }
    toggleQuarantine() {
      this.quarantineEnabled = !this.quarantineEnabled;
      this.emit("change");
    }
    selectOrigin(regionId) {
      this.selectedOrigin = regionId;
      this.selectedCargo = null;
      this.emit("change");
    }
    selectCargo(cargoId) {
      this.selectedCargo = cargoId;
      this.emit("change");
    }
    getRouteCost(cargoId, quarantined) {
      const base = CARGOES[cargoId].cost;
      return base + (quarantined && cargoId !== "pathogen" ? 12 : 0);
    }
    canDispatch(from, to, cargoId) {
      if (from === to) return { ok: false, reason: "Select a different destination region." };
      const origin = this.regions[from];
      if (!origin.species.includes(cargoId)) {
        return { ok: false, reason: `${REGIONS[from].shortName} does not have ${CARGOES[cargoId].name}.` };
      }
      const cost = this.getRouteCost(cargoId, this.quarantineEnabled);
      if (this.coins < cost) {
        return { ok: false, reason: `Need ${cost} Treasury coins (have ${Math.floor(this.coins)}).` };
      }
      return { ok: true };
    }
    dispatchRoute(from, to, cargoId, quarantineOverride) {
      const quarantined = quarantineOverride ?? this.quarantineEnabled;
      const check = this.canDispatch(from, to, cargoId);
      if (!check.ok) {
        this.emit("event", {
          type: "market_shift",
          title: "Cannot Dispatch",
          detail: check.reason || "Invalid trade route.",
          tone: "alert"
        });
        return false;
      }
      const cost = this.getRouteCost(cargoId, quarantined);
      this.coins = Math.max(0, this.coins - cost);
      const fromHemi = REGIONS[from].hemisphere;
      const toHemi = REGIONS[to].hemisphere;
      const destState = this.regions[to];
      let hasHitchhikerPathogen = false;
      if (cargoId === "pathogen") {
        hasHitchhikerPathogen = true;
      } else if (fromHemi === "eastern" && toHemi === "western" && !destState.pathogenExposed) {
        hasHitchhikerPathogen = !quarantined;
      }
      const durationSec = fromHemi !== toHemi ? 3.8 : 2.6;
      const voyage = {
        id: `v_${this.nextVoyageId++}`,
        from,
        to,
        cargo: cargoId,
        quarantined,
        hasHitchhikerPathogen,
        progress: 0,
        durationSec,
        departedYear: this.year
      };
      this.voyages.push(voyage);
      this.selectedCargo = null;
      this.selectedOrigin = null;
      this.emit("event", {
        type: "voyage_launched",
        title: `Ship Sailed: ${CARGOES[cargoId].name}`,
        detail: `${REGIONS[from].shortName} \u2192 ${REGIONS[to].shortName}${quarantined ? " (Quarantined)" : ""}`,
        tone: "neutral",
        regionId: to,
        cargoId
      });
      this.emit("change");
      return true;
    }
    stepYears(yearsToAdd) {
      if (this.screen !== "playing") return;
      const secondsPerYear = 1 / 1.8;
      const steps = Math.max(1, Math.round(yearsToAdd * 6));
      const dt = yearsToAdd * secondsPerYear / steps;
      const wasPaused = this.paused;
      this.paused = false;
      for (let i = 0; i < steps; i++) {
        this.step(dt, true);
      }
      this.paused = wasPaused;
      this.emit("change");
    }
    step(dtSeconds, ignoreSpeed = false) {
      if (this.screen !== "playing" || this.paused) return;
      const clampedDt = Math.min(dtSeconds, 0.25);
      const mult = ignoreSpeed ? 1 : this.speed;
      const effDt = clampedDt * mult;
      for (let i = this.voyages.length - 1; i >= 0; i--) {
        const v = this.voyages[i];
        v.progress += effDt / v.durationSec;
        if (v.progress >= 1) {
          this.voyages.splice(i, 1);
          this.resolveArrival(v);
        }
      }
      const prevYear = this.year;
      this.yearFloat += effDt * 1.8;
      this.year = Math.floor(this.yearFloat);
      if (this.year > prevYear) {
        const yearsPassed = this.year - prevYear;
        for (let y = 1; y <= yearsPassed; y++) {
          this.tickYear(prevYear + y);
        }
      }
      this.emit("change");
    }
    tickYear(currentYear) {
      const baseIncome = 2.5 + this.transfersCompleted * 0.65;
      this.coins = Math.min(999, this.coins + baseIncome);
      for (const id of REGION_ORDER) {
        const r = this.regions[id];
        const cfg = REGIONS[id];
        const hasNewWorldStaple = r.species.includes("potato") || r.species.includes("maize");
        if (cfg.hemisphere === "eastern" && !hasNewWorldStaple && currentYear % 18 === 0) {
          r.calories = Math.max(44, r.calories - 3);
        }
        let growthRate = (r.calories - 58) * 18e-5 + (r.ecoHealth - 55) * 5e-5;
        if (r.pathogenSeverity > 0.01) {
          const mortality = r.pathogenSeverity * 0.036;
          growthRate -= mortality;
          r.calories = Math.max(30, r.calories - r.pathogenSeverity * 0.7);
          r.pathogenSeverity = Math.max(0, r.pathogenSeverity - 0.026);
        }
        if (id === "africa" && this.regions.carib_brazil.plantationShift) {
          growthRate -= 38e-4;
        }
        const minPop = r.initialPopulationM * 0.14;
        const maxPop = r.initialPopulationM * 2.4;
        r.populationM = Math.max(minPop, Math.min(maxPop, r.populationM * (1 + growthRate)));
        const targetEco = r.species.includes("cattle") && cfg.hemisphere === "western" ? 76 : 84;
        r.ecoHealth += (targetEco - r.ecoHealth) * 0.02;
        r.ecoHealth = Math.max(25, Math.min(100, r.ecoHealth));
      }
      if (currentYear - this.lastRecordedYear >= 4) {
        this.lastRecordedYear = currentYear;
        for (const id of REGION_ORDER) {
          const r = this.regions[id];
          r.popHistory.push({ year: currentYear, pop: Number(r.populationM.toFixed(2)) });
        }
      }
      if (currentYear - this.lastMarketFluctYear >= 12) {
        this.lastMarketFluctYear = currentYear;
        this.updateMarketFluctuations(currentYear);
      }
      if (this.mode === "expedition" && !this.expeditionEnded && currentYear >= END_YEAR) {
        this.expeditionEnded = true;
        this.screen = "gameover";
        this.paused = true;
        this.emit("event", {
          type: "expedition_end",
          title: "1700: Expedition Complete",
          detail: "Review your hemispheric Bio-Ledger Report to see how biological exchange reshaped the world.",
          tone: "milestone"
        });
      }
    }
    updateMarketFluctuations(currentYear) {
      const labels = ["High Demand", "Steady Trade", "Surplus Harvest", "Booming Market"];
      const idx = Math.floor((currentYear - START_YEAR) / 12) % REGION_ORDER.length;
      for (let i = 0; i < REGION_ORDER.length; i++) {
        const r = this.regions[REGION_ORDER[i]];
        if (i === idx) {
          r.marketDemand = 1.35;
          r.marketLabel = labels[(idx + 3) % labels.length];
        } else if ((i + 2) % REGION_ORDER.length === idx) {
          r.marketDemand = 0.85;
          r.marketLabel = "Surplus Harvest";
        } else {
          r.marketDemand = 1.05;
          r.marketLabel = "Steady Trade";
        }
      }
    }
    resolveArrival(v) {
      const dest = this.regions[v.to];
      const destCfg = REGIONS[v.to];
      const fromCfg = REGIONS[v.from];
      const cargoCfg = CARGOES[v.cargo];
      const isNewToRegion = !dest.species.includes(v.cargo);
      if (isNewToRegion && v.cargo !== "pathogen") {
        dest.species.push(v.cargo);
      }
      this.transfersCompleted += 1;
      let rewardCoins = Math.round(22 * dest.marketDemand);
      let tone = "positive";
      let title = `${cargoCfg.name} Reach ${destCfg.shortName}`;
      let detail = cargoCfg.historicalNote;
      let triggeredPathogen = false;
      if (v.cargo === "potato" && destCfg.hemisphere === "eastern") {
        dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 34 : 10));
        dest.ecoHealth = Math.min(100, dest.ecoHealth + 8);
        rewardCoins += 16;
        this.score += isNewToRegion ? 140 : 40;
        title = `Potatoes Stabilize ${destCfg.shortName} Harvests!`;
        detail = `Calorie-dense Andean potatoes thrive in ${destCfg.name}, multiplying food output and accelerating population growth.`;
        this.completeMilestone("caloric_rev");
      } else if (v.cargo === "maize" && destCfg.hemisphere === "eastern") {
        dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 30 : 9));
        dest.ecoHealth = Math.min(100, dest.ecoHealth + 5);
        rewardCoins += 14;
        this.score += isNewToRegion ? 130 : 35;
        title = `Maize Expands ${destCfg.shortName} Food Supply!`;
        detail = `Hardy Mesoamerican maize adapts to diverse soils in ${destCfg.name}, boosting caloric surplus and demographic resilience.`;
        this.completeMilestone("caloric_rev");
      } else if (v.cargo === "horse" && destCfg.hemisphere === "western") {
        dest.mobility = Math.min(100, dest.mobility + (isNewToRegion ? 42 : 12));
        dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 20 : 6));
        rewardCoins += 18;
        this.score += isNewToRegion ? 150 : 40;
        title = v.to === "plains" ? "Horses Transform North American Plains!" : `Horses Boost ${destCfg.shortName} Mobility!`;
        detail = v.to === "plains" ? "Iberian horses revolutionize Plains bison hunting, seasonal travel, and long-distance Indigenous trade networks." : `Mounted transport and draft power expand overland trade across ${destCfg.name}.`;
        if (v.to === "plains") {
          this.completeMilestone("mounted_plains");
        }
      } else if (v.cargo === "sugarcane" && v.to === "carib_brazil") {
        rewardCoins += 38;
        dest.ecoHealth = Math.max(35, dest.ecoHealth - 10);
        this.score += isNewToRegion ? 140 : 45;
        title = "Sugarcane Plantations Boom in Caribbean & Brazil";
        if (dest.pathogenExposed || this.regions.meso_andes.pathogenExposed) {
          dest.plantationShift = true;
          tone = "alert";
          detail = "High European sugar demand combined with Indigenous demographic collapse triggers forced-labor plantation expansion and the transatlantic slave trade from West & Central Africa.";
        } else {
          dest.plantationShift = true;
          detail = "Tropical soils yield lucrative sugarcane exports\u2014warning: intensive monoculture strains local ecology and drives labor demand.";
        }
        this.completeMilestone("plantation_loop");
      } else if (v.cargo === "cacao" && destCfg.hemisphere === "eastern") {
        rewardCoins += 34;
        this.score += isNewToRegion ? 110 : 35;
        title = `Cacao Luxury Market Booms in ${destCfg.shortName}`;
        detail = `Mesoamerican cacao becomes a prized trade commodity across ${destCfg.name}, enriching Atlantic ports.`;
      } else if (v.cargo === "cattle" || v.cargo === "pig") {
        dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 22 : 7));
        if (destCfg.hemisphere === "western") {
          dest.ecoHealth = Math.max(35, dest.ecoHealth - 8);
        }
        rewardCoins += 12;
        this.score += isNewToRegion ? 95 : 30;
        detail = `${cargoCfg.name} multiply rapidly in ${destCfg.name}, adding meat and hides while grazing reshapes native ecosystems.`;
      } else if (v.cargo === "wheat") {
        dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 18 : 6));
        rewardCoins += 10;
        this.score += isNewToRegion ? 90 : 25;
      } else if (v.cargo === "pathogen") {
        rewardCoins = 0;
      }
      if (v.hasHitchhikerPathogen && destCfg.hemisphere === "western") {
        triggeredPathogen = true;
        if (!dest.pathogenExposed) {
          dest.pathogenExposed = true;
          dest.pathogenSeverity = 1;
          dest.calories = Math.max(36, dest.calories - 18);
          this.score += 120;
          tone = "alert";
          const pathogenTitle = v.cargo === "pathogen" ? `Smallpox Strikes ${destCfg.shortName}` : `Pathogen Hitchhikes to ${destCfg.shortName}!`;
          const pathogenDetail = `Immunologically isolated Indigenous communities in ${destCfg.name} face devastating Old World disease outbreaks\u2014steeply reducing population and farm labor.`;
          this.addEntry(this.year, pathogenTitle, pathogenDetail, "alert", v.to);
          this.emit("event", {
            type: "epidemic",
            title: pathogenTitle,
            detail: pathogenDetail,
            tone: "alert",
            regionId: v.to,
            cargoId: "pathogen"
          });
          this.completeMilestone("epidemic_record");
        } else if (v.cargo === "pathogen") {
          dest.pathogenSeverity = Math.min(1, dest.pathogenSeverity + 0.4);
          tone = "alert";
          this.addEntry(
            this.year,
            `Secondary Outbreak in ${destCfg.shortName}`,
            `Recurrent Old World epidemics continue to slow demographic recovery in ${destCfg.name}.`,
            "alert",
            v.to
          );
        }
      } else if (v.cargo === "pathogen" && destCfg.hemisphere === "eastern") {
        tone = "neutral";
        title = `Endemic Immunity in ${destCfg.shortName}`;
        detail = `${destCfg.name} populations already carried partial immunity to Old World livestock-borne diseases, preventing mass collapse.`;
      }
      this.coins = Math.min(999, this.coins + rewardCoins);
      if (v.cargo !== "pathogen" || destCfg.hemisphere === "eastern") {
        this.addEntry(this.year, title, detail, tone, v.to);
        this.emit("event", {
          type: "voyage_arrived",
          title,
          detail,
          tone,
          regionId: v.to,
          cargoId: v.cargo
        });
      }
      if (this.transfersCompleted >= 6) {
        this.completeMilestone("global_web");
      }
      if (this.mode === "expedition" && !this.expeditionEnded && this.milestones.every((m) => m.completed)) {
        this.expeditionEnded = true;
        this.screen = "gameover";
        this.paused = true;
        this.score += 250;
        this.emit("event", {
          type: "expedition_end",
          title: "All 5 Historical Milestones Charted!",
          detail: "Your Bio-Ledger captures the core biological, ecological, and demographic loops of the Columbian Exchange.",
          tone: "milestone"
        });
      }
      this.emit("voyage_arrived", v, triggeredPathogen);
      this.emit("change");
    }
    completeMilestone(id) {
      const m = this.milestones.find((item) => item.id === id);
      if (!m || m.completed) return;
      m.completed = true;
      m.completedYear = this.year;
      this.score += 150;
      this.coins = Math.min(999, this.coins + 35);
      this.addEntry(this.year, `Milestone: ${m.title}`, m.description, "positive");
      this.emit("event", {
        type: "milestone",
        title: `Milestone Unlocked: ${m.title}`,
        detail: `${m.description} (+35 Treasury)`,
        tone: "milestone"
      });
    }
    addEntry(year, title, detail, tone, regionId) {
      this.ledger.unshift({
        id: `e_${this.nextEntryId++}`,
        year,
        title,
        detail,
        tone,
        regionId
      });
      if (this.ledger.length > 40) {
        this.ledger.length = 40;
      }
    }
    getNextMilestone() {
      return this.milestones.find((m) => !m.completed);
    }
    getMilestonesCompletedCount() {
      return this.milestones.filter((m) => m.completed).length;
    }
    getHemisphereTotals() {
      let westernM = 0;
      let easternM = 0;
      for (const id of REGION_ORDER) {
        if (REGIONS[id].hemisphere === "western") westernM += this.regions[id].populationM;
        else easternM += this.regions[id].populationM;
      }
      return {
        westernM: Number(westernM.toFixed(1)),
        easternM: Number(easternM.toFixed(1))
      };
    }
  };

  // src/ui.ts
  var UIController = class {
    sim;
    audio;
    activeTab = "demographics";
    ledgerOpen = false;
    lastLedgerRenderAt = 0;
    // Cached DOM references
    titleOverlay = document.getElementById("title-overlay");
    uiLayer = document.getElementById("ui-layer");
    hudYear = document.getElementById("hud-year");
    hudCoins = document.getElementById("hud-coins");
    hudMilestones = document.getElementById("hud-milestones");
    objectiveText = document.getElementById("objective-text");
    btnPause = document.getElementById("btn-pause");
    btnSpeed1 = document.getElementById("btn-speed1");
    btnSpeed2 = document.getElementById("btn-speed2");
    btnStep = document.getElementById("btn-step");
    btnLedger = document.getElementById("btn-ledger");
    btnMute = document.getElementById("btn-mute");
    dockInstruction = document.getElementById("dock-instruction");
    cargoStrip = document.getElementById("cargo-strip");
    btnQuarantine = document.getElementById("btn-quarantine");
    btnCancelRoute = document.getElementById("btn-cancel-route");
    toastArea = document.getElementById("toast-area");
    ledgerDrawer = document.getElementById("ledger-drawer");
    drawerBody = document.getElementById("drawer-body");
    reportModal = document.getElementById("report-modal");
    lastDockSignature = "";
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
      this.render();
    }
    bindEvents() {
      document.getElementById("start-btn").addEventListener("click", () => {
        this.start("expedition");
      });
      document.getElementById("sandbox-btn").addEventListener("click", () => {
        this.start("sandbox");
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.play("parchment", 0.5);
        this.sim.togglePause();
      });
      this.btnSpeed1.addEventListener("click", () => {
        this.audio.play("parchment", 0.45);
        this.sim.setSpeed(1);
      });
      this.btnSpeed2.addEventListener("click", () => {
        this.audio.play("parchment", 0.45);
        this.sim.setSpeed(2);
      });
      this.btnStep.addEventListener("click", () => {
        this.audio.play("parchment", 0.55);
        this.sim.stepYears(5);
      });
      this.btnLedger.addEventListener("click", () => {
        this.toggleLedger();
      });
      document.getElementById("btn-close-ledger").addEventListener("click", () => {
        this.toggleLedger(false);
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.innerHTML = muted ? "&#128263;" : "&#128266;";
      });
      this.btnQuarantine.addEventListener("click", () => {
        this.audio.play("parchment", 0.5);
        this.sim.toggleQuarantine();
      });
      this.btnCancelRoute.addEventListener("click", () => {
        this.audio.play("parchment", 0.4);
        this.sim.selectOrigin(null);
      });
      document.querySelectorAll(".drawer-tab").forEach((el) => {
        el.addEventListener("click", () => {
          const tab = el.dataset.tab;
          if (!tab) return;
          this.activeTab = tab;
          this.audio.play("parchment", 0.45);
          document.querySelectorAll(".drawer-tab").forEach((t) => t.classList.remove("active"));
          el.classList.add("active");
          this.renderDrawer();
        });
      });
      document.getElementById("btn-restart").addEventListener("click", () => {
        this.reportModal.classList.add("hidden");
        this.start("expedition");
      });
      document.getElementById("btn-continue-sandbox").addEventListener("click", () => {
        this.reportModal.classList.add("hidden");
        this.sim.mode = "sandbox";
        this.sim.screen = "playing";
        this.sim.paused = false;
        this.sim.emit("change");
      });
      this.sim.on("change", () => this.render());
      this.sim.on("event", (ev) => this.handleSimEvent(ev));
    }
    start(mode) {
      this.audio.unlockAndStartBgm();
      this.audio.play("bell", 0.6);
      this.titleOverlay.classList.add("hidden");
      this.reportModal.classList.add("hidden");
      this.uiLayer.style.display = "flex";
      this.sim.reset(mode);
    }
    toggleLedger(force) {
      this.ledgerOpen = force ?? !this.ledgerOpen;
      this.audio.play("parchment", 0.6);
      document.body.classList.toggle("ledger-open", this.ledgerOpen);
      if (this.ledgerOpen) {
        this.ledgerDrawer.classList.add("open");
        this.renderDrawer();
      } else {
        this.ledgerDrawer.classList.remove("open");
      }
    }
    handleRegionClick(regionId) {
      if (this.sim.screen !== "playing") return;
      if (this.sim.selectedOrigin && this.sim.selectedCargo && this.sim.selectedOrigin !== regionId) {
        const ok = this.sim.dispatchRoute(
          this.sim.selectedOrigin,
          regionId,
          this.sim.selectedCargo
        );
        if (ok) {
          this.audio.play("bell", 0.55);
          this.audio.play("splash", 0.55);
        } else {
          this.audio.play("alert", 0.45);
        }
        return;
      }
      this.audio.play("parchment", 0.5);
      this.sim.selectOrigin(regionId);
    }
    handleSimEvent(ev) {
      if (ev.type === "voyage_arrived") {
        this.audio.play("stamp", 0.65);
        this.pushToast(ev.title, ev.detail, ev.tone);
      } else if (ev.type === "epidemic") {
        this.audio.play("alert", 0.72);
        this.pushToast(ev.title, ev.detail, "alert");
      } else if (ev.type === "milestone") {
        this.audio.play("milestone", 0.75);
        this.pushToast(ev.title, ev.detail, "milestone");
      } else if (ev.type === "expedition_end") {
        this.audio.play("milestone", 0.8);
        this.showReportModal();
      } else if (ev.type === "market_shift") {
        this.pushToast(ev.title, ev.detail, ev.tone);
      }
    }
    pushToast(title, detail, tone) {
      const el = document.createElement("div");
      el.className = `toast ${tone === "alert" ? "alert" : tone === "milestone" ? "milestone" : ""}`;
      el.innerHTML = `<strong>${title}</strong><br/><span>${detail}</span>`;
      this.toastArea.appendChild(el);
      while (this.toastArea.children.length > 2) {
        this.toastArea.firstElementChild?.remove();
      }
      window.setTimeout(() => {
        el.style.transition = "opacity 0.35s ease";
        el.style.opacity = "0";
        window.setTimeout(() => el.remove(), 360);
      }, 4400);
    }
    render() {
      this.hudYear.textContent = String(this.sim.year);
      this.hudCoins.textContent = String(Math.floor(this.sim.coins));
      this.hudMilestones.textContent = `${this.sim.getMilestonesCompletedCount()}/${this.sim.milestones.length}`;
      this.btnPause.innerHTML = this.sim.paused ? "&#9654;" : "&#9646;&#9646;";
      this.btnPause.classList.toggle("active", this.sim.paused);
      this.btnSpeed1.classList.toggle("active", !this.sim.paused && this.sim.speed === 1);
      this.btnSpeed2.classList.toggle("active", !this.sim.paused && this.sim.speed === 2);
      const nextM = this.sim.getNextMilestone();
      this.objectiveText.textContent = nextM ? `${nextM.title} \u2014 ${nextM.description}` : "All milestones charted! Continue modeling until 1700.";
      this.btnQuarantine.textContent = this.sim.quarantineEnabled ? "Quarantine: ON (+12)" : "Quarantine: OFF";
      this.btnQuarantine.classList.toggle("on", this.sim.quarantineEnabled);
      this.btnQuarantine.classList.toggle("off", !this.sim.quarantineEnabled);
      this.renderDispatchDock();
      if (this.ledgerOpen && performance.now() - this.lastLedgerRenderAt > 320) {
        this.lastLedgerRenderAt = performance.now();
        this.renderDrawer();
      }
    }
    renderDispatchDock() {
      const origin = this.sim.selectedOrigin;
      const cargo = this.sim.selectedCargo;
      const speciesList = origin ? this.sim.regions[origin].species : [];
      const sig = `${origin}|${cargo}|${this.sim.quarantineEnabled}|${speciesList.join(",")}`;
      if (sig === this.lastDockSignature) return;
      this.lastDockSignature = sig;
      this.btnCancelRoute.style.display = origin ? "inline-flex" : "none";
      if (!origin) {
        this.dockInstruction.innerHTML = `<span class="step-badge">Step 1</span><span>Tap any region on the map (or below) to load biological cargo</span>`;
        this.cargoStrip.innerHTML = "";
        for (const id of REGION_ORDER) {
          const cfg = REGIONS[id];
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "btn btn-sm";
          btn.textContent = cfg.shortName;
          btn.addEventListener("click", () => {
            this.audio.play("parchment", 0.45);
            this.sim.selectOrigin(id);
          });
          this.cargoStrip.appendChild(btn);
        }
        return;
      }
      const originCfg = REGIONS[origin];
      if (!cargo) {
        this.dockInstruction.innerHTML = `<span class="step-badge">Step 2</span><span>Loading in <strong>${originCfg.name}</strong> \u2014 pick a medallion to ship</span>`;
      } else {
        const cargoCfg = CARGOES[cargo];
        this.dockInstruction.innerHTML = `<span class="step-badge">Step 3</span><span>Shipping <strong>${cargoCfg.name}</strong> from ${originCfg.shortName} \u2014 tap a destination region on the map</span>`;
      }
      this.cargoStrip.innerHTML = "";
      for (const cId of speciesList) {
        const c = CARGOES[cId];
        const cost = this.sim.getRouteCost(cId, this.sim.quarantineEnabled);
        const card = document.createElement("button");
        card.type = "button";
        card.className = `cargo-card ${cargo === cId ? "selected" : ""} ${c.category === "pathogen" ? "pathogen" : ""}`;
        card.innerHTML = `
        <img src="${c.imagePath}" alt="${c.name}" />
        <span class="cargo-name">${c.name}</span>
        <span class="cargo-tag">${cost > 0 ? `${cost}c \xB7 ` : ""}${c.shortEffect}</span>
      `;
        card.addEventListener("click", () => {
          this.audio.play("stamp", 0.45);
          this.sim.selectCargo(cId);
        });
        this.cargoStrip.appendChild(card);
      }
    }
    renderDrawer() {
      this.drawerBody.innerHTML = "";
      if (this.activeTab === "demographics") {
        this.renderDemographicsTab();
      } else if (this.activeTab === "chronicle") {
        this.renderChronicleTab();
      } else {
        this.renderMilestonesTab();
      }
    }
    renderDemographicsTab() {
      const totals = this.sim.getHemisphereTotals();
      const chartBox = document.createElement("div");
      chartBox.className = "chart-box";
      chartBox.innerHTML = `
      <div class="chart-title">
        <span>Regional Population Curves (Millions)</span>
        <span style="font-size:12px; color:var(--ink-muted);">W: ${totals.westernM}M &bull; E: ${totals.easternM}M</span>
      </div>
      ${this.buildPopulationSvg()}
      <div class="chart-legend">
        ${REGION_ORDER.map(
        (id) => `<span class="legend-item"><span class="legend-dot" style="background:${REGIONS[id].color}"></span>${REGIONS[id].shortName}</span>`
      ).join("")}
      </div>
    `;
      this.drawerBody.appendChild(chartBox);
      for (const id of REGION_ORDER) {
        const r = this.sim.regions[id];
        const cfg = REGIONS[id];
        const deltaPct = Math.round((r.populationM - r.initialPopulationM) / r.initialPopulationM * 100);
        const deltaSign = deltaPct >= 0 ? `+${deltaPct}%` : `${deltaPct}%`;
        const deltaColor = deltaPct >= 0 ? "var(--sage)" : "var(--crimson)";
        const card = document.createElement("div");
        card.className = "region-ledger-card";
        card.innerHTML = `
        <div class="region-ledger-top">
          <span class="region-ledger-name">${cfg.name}</span>
          <span class="region-ledger-pop">${r.populationM.toFixed(1)}M <small style="color:${deltaColor};">(${deltaSign})</small></span>
        </div>
        <div class="meter-row">
          <span>Calories</span>
          <div class="meter-track"><div class="meter-fill" style="width:${Math.min(100, r.calories / 140 * 100)}%; background:#c89643;"></div></div>
          <strong>${Math.round(r.calories)}</strong>
        </div>
        <div class="meter-row">
          <span>Eco Health</span>
          <div class="meter-track"><div class="meter-fill" style="width:${Math.round(r.ecoHealth)}%; background:${r.ecoHealth >= 65 ? "#4a6b4e" : "#9e3128"};"></div></div>
          <strong>${Math.round(r.ecoHealth)}</strong>
        </div>
        <div class="meter-row">
          <span>Mobility</span>
          <div class="meter-track"><div class="meter-fill" style="width:${Math.round(r.mobility)}%; background:#2e4b66;"></div></div>
          <strong>${Math.round(r.mobility)}</strong>
        </div>
        <div style="font-size:11px; color:var(--ink-muted);">Market: <strong>${r.marketLabel}</strong> (${Math.round(r.marketDemand * 100)}%)${r.pathogenSeverity > 0.1 ? ' &bull; <strong style="color:var(--crimson);">Epidemic Active</strong>' : ""}${r.plantationShift ? ' &bull; <strong style="color:var(--crimson);">Plantation Shift</strong>' : ""}</div>
        <div class="species-row">
          ${r.species.filter((s) => s !== "pathogen").map(
          (s) => `<span class="species-chip"><img src="${CARGOES[s].imagePath}" alt="${CARGOES[s].name}"/>${CARGOES[s].name}</span>`
        ).join("")}
        </div>
      `;
        this.drawerBody.appendChild(card);
      }
    }
    buildPopulationSvg() {
      const w = 360;
      const h = 116;
      const padL = 12;
      const padR = 12;
      const padT = 10;
      const padB = 18;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const lines = [];
      for (const id of REGION_ORDER) {
        const r = this.sim.regions[id];
        const hist = r.popHistory;
        if (hist.length < 1) continue;
        const pts = hist.map((pt, idx) => {
          const x = hist.length === 1 ? padL + plotW * 0.05 : padL + idx / Math.max(1, hist.length - 1) * plotW;
          const ratio = pt.pop / r.initialPopulationM;
          const normY = Math.max(0, Math.min(1, (ratio - 0.1) / 1.7));
          const y = padT + (1 - normY) * plotH;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        });
        lines.push(
          `<polyline fill="none" stroke="${REGIONS[id].color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(" ")}" />`
        );
      }
      const baseNorm = (1 - 0.1) / 1.7;
      const baseY = padT + (1 - baseNorm) * plotH;
      return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="116" style="display:block;">
        <line x1="${padL}" y1="${baseY.toFixed(1)}" x2="${w - padR}" y2="${baseY.toFixed(1)}" stroke="#9a805d" stroke-dasharray="4 3" stroke-width="1" opacity="0.65" />
        <text x="${padL + 2}" y="${(baseY - 3).toFixed(1)}" font-size="9" fill="#5c4936">1492 Baseline (100%)</text>
        ${lines.join("")}
        <text x="${padL}" y="${h - 4}" font-size="9" fill="#5c4936">1492</text>
        <text x="${w - padR - 24}" y="${h - 4}" font-size="9" fill="#5c4936">${this.sim.year}</text>
      </svg>
    `;
    }
    renderChronicleTab() {
      for (const entry of this.sim.ledger) {
        const el = document.createElement("div");
        el.className = `log-entry ${entry.tone}`;
        el.innerHTML = `
        <div class="log-year">Year ${entry.year}</div>
        <strong>${entry.title}</strong>
        <div style="color:var(--ink-muted); margin-top:2px;">${entry.detail}</div>
      `;
        this.drawerBody.appendChild(el);
      }
    }
    renderMilestonesTab() {
      for (const m of this.sim.milestones) {
        const el = document.createElement("div");
        el.className = `milestone-item ${m.completed ? "done" : ""}`;
        el.innerHTML = `
        <span class="milestone-check">${m.completed ? "&#10003;" : ""}</span>
        <div>
          <strong style="font-size:14px;">${m.title}</strong>
          ${m.completedYear ? `<span style="font-size:11px; color:var(--sage); font-weight:700;"> (${m.completedYear})</span>` : ""}
          <div style="font-size:12px; color:var(--ink-muted); margin-top:2px;">${m.description}</div>
        </div>
      `;
        this.drawerBody.appendChild(el);
      }
    }
    showReportModal() {
      const totals = this.sim.getHemisphereTotals();
      document.getElementById("rep-transfers").textContent = String(this.sim.transfersCompleted);
      document.getElementById("rep-milestones").textContent = `${this.sim.getMilestonesCompletedCount()}/${this.sim.milestones.length}`;
      document.getElementById("rep-score").textContent = String(this.sim.score);
      document.getElementById("report-summary").textContent = `By year ${this.sim.year}, your modeled biological exchange reshaped global food webs\u2014leaving the Western Hemisphere at ${totals.westernM}M and Afro-Eurasia at ${totals.easternM}M.`;
      const takeaways = document.getElementById("report-takeaways");
      takeaways.innerHTML = `
      <div class="log-entry positive"><strong>New World Calories:</strong> Potatoes and maize multiplied Afro-Eurasian harvests and stabilized population growth.</div>
      <div class="log-entry positive"><strong>Old World Livestock:</strong> Horses transformed North American Plains mobility, hunting, and trade.</div>
      <div class="log-entry alert"><strong>Pathogens &amp; Labor Shifts:</strong> Old World diseases caused steep Indigenous demographic collapse, intertwining with sugarcane plantations to drive forced-labor shifts.</div>
    `;
      this.reportModal.classList.remove("hidden");
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 1200))
        ]);
      } catch {
      }
    }
    const sim = new Simulation();
    const audio = new AudioController();
    void audio.preload();
    const ui = new UIController(sim, audio);
    const mapScene = new MapScene();
    mapScene.bindSystems(sim, audio, (regionId) => {
      ui.handleRegionClick(regionId);
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#e9ddc4",
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [mapScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.addEventListener("keydown", (e) => {
      if (sim.screen !== "playing") {
        if (e.code === "Enter" || e.code === "Space") {
          if (sim.screen === "title") ui.start("expedition");
        }
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        sim.togglePause();
      } else if (e.code === "KeyL") {
        ui.toggleLedger();
      } else if (e.code === "Digit1") {
        sim.setSpeed(1);
      } else if (e.code === "Digit2") {
        sim.setSpeed(2);
      } else if (e.code === "Escape") {
        sim.selectOrigin(null);
        ui.toggleLedger(false);
      }
    });
    const buildState = () => {
      const regionSummary = {};
      for (const id of REGION_ORDER) {
        const r = sim.regions[id];
        regionSummary[id] = {
          pop: Number(r.populationM.toFixed(1)),
          calories: Math.round(r.calories),
          eco: Math.round(r.ecoHealth),
          speciesCount: r.species.length
        };
      }
      return {
        screen: sim.screen,
        mode: sim.mode,
        year: sim.year,
        score: sim.score,
        coins: Math.floor(sim.coins),
        paused: sim.paused,
        speed: sim.speed,
        transfers: sim.transfersCompleted,
        milestonesDone: sim.getMilestonesCompletedCount(),
        selectedOrigin: sim.selectedOrigin,
        selectedCargo: sim.selectedCargo,
        quarantineEnabled: sim.quarantineEnabled,
        activeVoyages: sim.voyages.length,
        regions: regionSummary,
        lives: 1,
        player: { x: 0, y: 0 }
      };
    };
    window.game = {
      get state() {
        return buildState();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds * 30));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
      },
      pause() {
        if (!sim.paused) sim.togglePause();
      },
      resume() {
        if (sim.paused) sim.togglePause();
      },
      startExpedition(mode = "expedition") {
        ui.start(mode);
      },
      dispatchRoute(from, to, cargo, quarantined) {
        return sim.dispatchRoute(from, to, cargo, quarantined);
      },
      toggleLedger(force) {
        ui.toggleLedger(force);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTR6VnVDQy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9kYXRhLnRzIiwgIi4uL3NyYy9NYXBTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQXVkaW9Db250cm9sbGVyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBSRUdJT05fT1JERVIgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL01hcFNjZW5lJztcbmltcG9ydCB7IFNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQ2FyZ29JZCwgR2FtZU1vZGUsIFJlZ2lvbklkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBVSUNvbnRyb2xsZXIgfSBmcm9tICcuL3VpJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBicmllZmx5IGZvciBvZmZsaW5lIFNwZWN0cmFsIGZvbnQgc28gQ2FudmFzL1BoYXNlciB0ZXh0IHVzZXMgaXQgaW1tZWRpYXRlbHlcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIGRvY3VtZW50LmZvbnRzLnJlYWR5LFxuICAgICAgICBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gd2luZG93LnNldFRpbWVvdXQocmVzb2x2ZSwgMTIwMCkpXG4gICAgICBdKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250IHJlYWRpbmVzcyByZWplY3RzXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFNpbXVsYXRpb24oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW9Db250cm9sbGVyKCk7XG4gIHZvaWQgYXVkaW8ucHJlbG9hZCgpO1xuXG4gIGNvbnN0IHVpID0gbmV3IFVJQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcbiAgbWFwU2NlbmUuYmluZFN5c3RlbXMoc2ltLCBhdWRpbywgKHJlZ2lvbklkOiBSZWdpb25JZCkgPT4ge1xuICAgIHVpLmhhbmRsZVJlZ2lvbkNsaWNrKHJlZ2lvbklkKTtcbiAgfSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZTlkZGM0JyxcbiAgICByZW5kZXI6IHtcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICAgIGFudGlhbGlhczogdHJ1ZVxuICAgIH0sXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSXG4gICAgfSxcbiAgICBzY2VuZTogW21hcFNjZW5lXVxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIGNvbnZlbmllbmNlXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAoc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICBpZiAoZS5jb2RlID09PSAnRW50ZXInIHx8IGUuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJykgdWkuc3RhcnQoJ2V4cGVkaXRpb24nKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdLZXlMJykge1xuICAgICAgdWkudG9nZ2xlTGVkZ2VyKCk7XG4gICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdEaWdpdDEnKSB7XG4gICAgICBzaW0uc2V0U3BlZWQoMSk7XG4gICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdEaWdpdDInKSB7XG4gICAgICBzaW0uc2V0U3BlZWQoMik7XG4gICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdFc2NhcGUnKSB7XG4gICAgICBzaW0uc2VsZWN0T3JpZ2luKG51bGwpO1xuICAgICAgdWkudG9nZ2xlTGVkZ2VyKGZhbHNlKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgYXV0b21hdGVkIHBsYXl0ZXN0cyAmIGluc3BlY3Rpb25cbiAgY29uc3QgYnVpbGRTdGF0ZSA9ICgpID0+IHtcbiAgICBjb25zdCByZWdpb25TdW1tYXJ5ID0ge30gYXMgUmVjb3JkPFxuICAgICAgUmVnaW9uSWQsXG4gICAgICB7IHBvcDogbnVtYmVyOyBjYWxvcmllczogbnVtYmVyOyBlY286IG51bWJlcjsgc3BlY2llc0NvdW50OiBudW1iZXIgfVxuICAgID47XG4gICAgZm9yIChjb25zdCBpZCBvZiBSRUdJT05fT1JERVIpIHtcbiAgICAgIGNvbnN0IHIgPSBzaW0ucmVnaW9uc1tpZF07XG4gICAgICByZWdpb25TdW1tYXJ5W2lkXSA9IHtcbiAgICAgICAgcG9wOiBOdW1iZXIoci5wb3B1bGF0aW9uTS50b0ZpeGVkKDEpKSxcbiAgICAgICAgY2Fsb3JpZXM6IE1hdGgucm91bmQoci5jYWxvcmllcyksXG4gICAgICAgIGVjbzogTWF0aC5yb3VuZChyLmVjb0hlYWx0aCksXG4gICAgICAgIHNwZWNpZXNDb3VudDogci5zcGVjaWVzLmxlbmd0aFxuICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogc2ltLnNjcmVlbixcbiAgICAgIG1vZGU6IHNpbS5tb2RlLFxuICAgICAgeWVhcjogc2ltLnllYXIsXG4gICAgICBzY29yZTogc2ltLnNjb3JlLFxuICAgICAgY29pbnM6IE1hdGguZmxvb3Ioc2ltLmNvaW5zKSxcbiAgICAgIHBhdXNlZDogc2ltLnBhdXNlZCxcbiAgICAgIHNwZWVkOiBzaW0uc3BlZWQsXG4gICAgICB0cmFuc2ZlcnM6IHNpbS50cmFuc2ZlcnNDb21wbGV0ZWQsXG4gICAgICBtaWxlc3RvbmVzRG9uZTogc2ltLmdldE1pbGVzdG9uZXNDb21wbGV0ZWRDb3VudCgpLFxuICAgICAgc2VsZWN0ZWRPcmlnaW46IHNpbS5zZWxlY3RlZE9yaWdpbixcbiAgICAgIHNlbGVjdGVkQ2FyZ286IHNpbS5zZWxlY3RlZENhcmdvLFxuICAgICAgcXVhcmFudGluZUVuYWJsZWQ6IHNpbS5xdWFyYW50aW5lRW5hYmxlZCxcbiAgICAgIGFjdGl2ZVZveWFnZXM6IHNpbS52b3lhZ2VzLmxlbmd0aCxcbiAgICAgIHJlZ2lvbnM6IHJlZ2lvblN1bW1hcnksXG4gICAgICBsaXZlczogMSxcbiAgICAgIHBsYXllcjogeyB4OiAwLCB5OiAwIH1cbiAgICB9O1xuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBidWlsZFN0YXRlKCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzICogMzApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgaWYgKCFzaW0ucGF1c2VkKSBzaW0udG9nZ2xlUGF1c2UoKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIGlmIChzaW0ucGF1c2VkKSBzaW0udG9nZ2xlUGF1c2UoKTtcbiAgICB9LFxuICAgIHN0YXJ0RXhwZWRpdGlvbihtb2RlOiBHYW1lTW9kZSA9ICdleHBlZGl0aW9uJykge1xuICAgICAgdWkuc3RhcnQobW9kZSk7XG4gICAgfSxcbiAgICBkaXNwYXRjaFJvdXRlKGZyb206IFJlZ2lvbklkLCB0bzogUmVnaW9uSWQsIGNhcmdvOiBDYXJnb0lkLCBxdWFyYW50aW5lZD86IGJvb2xlYW4pIHtcbiAgICAgIHJldHVybiBzaW0uZGlzcGF0Y2hSb3V0ZShmcm9tLCB0bywgY2FyZ28sIHF1YXJhbnRpbmVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZUxlZGdlcihmb3JjZT86IGJvb2xlYW4pIHtcbiAgICAgIHVpLnRvZ2dsZUxlZGdlcihmb3JjZSk7XG4gICAgfVxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ3BhcmNobWVudCdcbiAgfCAnYmVsbCdcbiAgfCAnc3BsYXNoJ1xuICB8ICdzdGFtcCdcbiAgfCAnYWxlcnQnXG4gIHwgJ21pbGVzdG9uZSc7XG5cbmV4cG9ydCBjbGFzcyBBdWRpb0NvbnRyb2xsZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2NvbHVtYmlhbl9iaW9fbGVkZ2VyX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzBcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2F0bGFzX2JnbS5tcDMnLFxuICAgICAgICBwYXJjaG1lbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X3BhcmNobWVudC53YXYnLFxuICAgICAgICBiZWxsOiAnYXNzZXRzL2F1ZGlvL3NmeF9iZWxsLndhdicsXG4gICAgICAgIHNwbGFzaDogJ2Fzc2V0cy9hdWRpby9zZnhfc3BsYXNoLndhdicsXG4gICAgICAgIHN0YW1wOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGFtcC53YXYnLFxuICAgICAgICBhbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnQud2F2JyxcbiAgICAgICAgbWlsZXN0b25lOiAnYXNzZXRzL2F1ZGlvL3NmeF9taWxlc3RvbmUud2F2J1xuICAgICAgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgYXVkaW8gcHJlbG9hZCBmYWlsdXJlcyBpbiBoZWFkbGVzcy9vZmZsaW5lIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNyk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENhcmdvQ29uZmlnLCBDYXJnb0lkLCBNaWxlc3RvbmUsIFJlZ2lvbkNvbmZpZywgUmVnaW9uSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFNUQVJUX1lFQVIgPSAxNDkyO1xuZXhwb3J0IGNvbnN0IEVORF9ZRUFSID0gMTcwMDtcblxuZXhwb3J0IGNvbnN0IFJFR0lPTlM6IFJlY29yZDxSZWdpb25JZCwgUmVnaW9uQ29uZmlnPiA9IHtcbiAgcGxhaW5zOiB7XG4gICAgaWQ6ICdwbGFpbnMnLFxuICAgIG5hbWU6ICdOb3J0aCBBbWVyaWNhbiBQbGFpbnMnLFxuICAgIHNob3J0TmFtZTogJ04uQS4gUGxhaW5zJyxcbiAgICBoZW1pc3BoZXJlOiAnd2VzdGVybicsXG4gICAgY29sb3I6ICcjOGI1ZTM0JyxcbiAgICBjb2xvckhleDogMHg4YjVlMzQsXG4gICAgcGluOiB7IHU6IDAuMTU1LCB2OiAwLjM0NSB9LFxuICAgIHBvcnQ6IHsgdTogMC4yMjgsIHY6IDAuMzk1IH0sXG4gICAgaW5pdGlhbFBvcHVsYXRpb25NOiA3LjUsXG4gICAgaW5pdGlhbENhbG9yaWVzOiA2MixcbiAgICBpbml0aWFsRWNvSGVhbHRoOiA5MixcbiAgICBpbml0aWFsTW9iaWxpdHk6IDM4LFxuICAgIG5hdGl2ZUNhcmdvZXM6IFsnbWFpemUnXSxcbiAgICBkZXNjcmlwdGlvbjogJ1Zhc3QgZ3Jhc3NsYW5kcyBvZiBJbmRpZ2Vub3VzIGh1bnRpbmcgYW5kIGZhcm1pbmcgbmF0aW9ucy4nXG4gIH0sXG4gIG1lc29fYW5kZXM6IHtcbiAgICBpZDogJ21lc29fYW5kZXMnLFxuICAgIG5hbWU6ICdNZXNvYW1lcmljYSAmIEFuZGVzJyxcbiAgICBzaG9ydE5hbWU6ICdNZXNvYW1lcmljYSAmIEFuZGVzJyxcbiAgICBoZW1pc3BoZXJlOiAnd2VzdGVybicsXG4gICAgY29sb3I6ICcjNGE2YjRlJyxcbiAgICBjb2xvckhleDogMHg0YTZiNGUsXG4gICAgcGluOiB7IHU6IDAuMTc4LCB2OiAwLjU0NSB9LFxuICAgIHBvcnQ6IHsgdTogMC4yMzIsIHY6IDAuNTM1IH0sXG4gICAgaW5pdGlhbFBvcHVsYXRpb25NOiAzNC4wLFxuICAgIGluaXRpYWxDYWxvcmllczogNzgsXG4gICAgaW5pdGlhbEVjb0hlYWx0aDogODgsXG4gICAgaW5pdGlhbE1vYmlsaXR5OiA0NixcbiAgICBuYXRpdmVDYXJnb2VzOiBbJ3BvdGF0bycsICdtYWl6ZScsICdjYWNhbyddLFxuICAgIGRlc2NyaXB0aW9uOiAnSGlnaGxhbmQgdGVycmFjZXMgYW5kIGZlcnRpbGUgdmFsbGV5cyBob21lIHRvIHBvdGF0b2VzLCBtYWl6ZSwgYW5kIGNhY2FvLidcbiAgfSxcbiAgY2FyaWJfYnJhemlsOiB7XG4gICAgaWQ6ICdjYXJpYl9icmF6aWwnLFxuICAgIG5hbWU6ICdDYXJpYmJlYW4gJiBCcmF6aWwnLFxuICAgIHNob3J0TmFtZTogJ0NhcmliYmVhbiAmIEJyYXppbCcsXG4gICAgaGVtaXNwaGVyZTogJ3dlc3Rlcm4nLFxuICAgIGNvbG9yOiAnI2I4NzYzMCcsXG4gICAgY29sb3JIZXg6IDB4Yjg3NjMwLFxuICAgIHBpbjogeyB1OiAwLjMzMiwgdjogMC43MjUgfSxcbiAgICBwb3J0OiB7IHU6IDAuMzg4LCB2OiAwLjcxMCB9LFxuICAgIGluaXRpYWxQb3B1bGF0aW9uTTogMTIuNSxcbiAgICBpbml0aWFsQ2Fsb3JpZXM6IDY4LFxuICAgIGluaXRpYWxFY29IZWFsdGg6IDkwLFxuICAgIGluaXRpYWxNb2JpbGl0eTogNDIsXG4gICAgbmF0aXZlQ2FyZ29lczogWydtYWl6ZScsICdjYWNhbyddLFxuICAgIGRlc2NyaXB0aW9uOiAnVHJvcGljYWwgaXNsYW5kcyBhbmQgQXRsYW50aWMgY29hc3RzIHN1aXRlZCB0byB3YXJtLWNsaW1hdGUgY3JvcHMuJ1xuICB9LFxuICBldXJvcGU6IHtcbiAgICBpZDogJ2V1cm9wZScsXG4gICAgbmFtZTogJ0V1cm9wZScsXG4gICAgc2hvcnROYW1lOiAnRXVyb3BlJyxcbiAgICBoZW1pc3BoZXJlOiAnZWFzdGVybicsXG4gICAgY29sb3I6ICcjMmU0YjY2JyxcbiAgICBjb2xvckhleDogMHgyZTRiNjYsXG4gICAgcGluOiB7IHU6IDAuNTYyLCB2OiAwLjMzNSB9LFxuICAgIHBvcnQ6IHsgdTogMC41MDAsIHY6IDAuMzg1IH0sXG4gICAgaW5pdGlhbFBvcHVsYXRpb25NOiA3OC4wLFxuICAgIGluaXRpYWxDYWxvcmllczogNTgsXG4gICAgaW5pdGlhbEVjb0hlYWx0aDogNzIsXG4gICAgaW5pdGlhbE1vYmlsaXR5OiA2OCxcbiAgICBuYXRpdmVDYXJnb2VzOiBbJ3doZWF0JywgJ2hvcnNlJywgJ2NhdHRsZScsICdwaWcnLCAnc3VnYXJjYW5lJywgJ3BhdGhvZ2VuJ10sXG4gICAgZGVzY3JpcHRpb246ICdNYXJpdGltZSBraW5nZG9tcyBmYWNpbmcgcGVyaW9kaWMgZ3JhaW4gZmFtaW5lcyBhbmQgc2Vla2luZyBBdGxhbnRpYyB0cmFkZS4nXG4gIH0sXG4gIGFmcmljYToge1xuICAgIGlkOiAnYWZyaWNhJyxcbiAgICBuYW1lOiAnV2VzdCAmIENlbnRyYWwgQWZyaWNhJyxcbiAgICBzaG9ydE5hbWU6ICdXLiAmIEMuIEFmcmljYScsXG4gICAgaGVtaXNwaGVyZTogJ2Vhc3Rlcm4nLFxuICAgIGNvbG9yOiAnIzljNGUyZScsXG4gICAgY29sb3JIZXg6IDB4OWM0ZTJlLFxuICAgIHBpbjogeyB1OiAwLjU1OCwgdjogMC41OTUgfSxcbiAgICBwb3J0OiB7IHU6IDAuNDg4LCB2OiAwLjU4MCB9LFxuICAgIGluaXRpYWxQb3B1bGF0aW9uTTogNDguMCxcbiAgICBpbml0aWFsQ2Fsb3JpZXM6IDY0LFxuICAgIGluaXRpYWxFY29IZWFsdGg6IDgyLFxuICAgIGluaXRpYWxNb2JpbGl0eTogNTYsXG4gICAgbmF0aXZlQ2FyZ29lczogWydzdWdhcmNhbmUnLCAnY2F0dGxlJywgJ3BhdGhvZ2VuJ10sXG4gICAgZGVzY3JpcHRpb246ICdSaWNoIGFncmljdWx0dXJhbCBraW5nZG9tcyBsaW5rZWQgdG8gU2FoYXJhbiBhbmQgQXRsYW50aWMgdHJhZGUuJ1xuICB9LFxuICBhc2lhOiB7XG4gICAgaWQ6ICdhc2lhJyxcbiAgICBuYW1lOiAnRWFzdCAmIFNvdXRoIEFzaWEnLFxuICAgIHNob3J0TmFtZTogJ0Vhc3QgJiBTb3V0aCBBc2lhJyxcbiAgICBoZW1pc3BoZXJlOiAnZWFzdGVybicsXG4gICAgY29sb3I6ICcjNmI0YzdhJyxcbiAgICBjb2xvckhleDogMHg2YjRjN2EsXG4gICAgcGluOiB7IHU6IDAuODc1LCB2OiAwLjUxNSB9LFxuICAgIHBvcnQ6IHsgdTogMC44NDAsIHY6IDAuNTg1IH0sXG4gICAgaW5pdGlhbFBvcHVsYXRpb25NOiAyMzUuMCxcbiAgICBpbml0aWFsQ2Fsb3JpZXM6IDY2LFxuICAgIGluaXRpYWxFY29IZWFsdGg6IDc2LFxuICAgIGluaXRpYWxNb2JpbGl0eTogNjQsXG4gICAgbmF0aXZlQ2FyZ29lczogWydzdWdhcmNhbmUnLCAnd2hlYXQnLCAncGlnJ10sXG4gICAgZGVzY3JpcHRpb246ICdQb3B1bG91cyBlbXBpcmVzIHdoZXJlIGhhcmR5IE5ldyBXb3JsZCBjcm9wcyBjb3VsZCB1bmxvY2sgaGlsbHNpZGUgZmFybWluZy4nXG4gIH1cbn07XG5cbmV4cG9ydCBjb25zdCBSRUdJT05fT1JERVI6IFJlZ2lvbklkW10gPSBbXG4gICdwbGFpbnMnLFxuICAnbWVzb19hbmRlcycsXG4gICdjYXJpYl9icmF6aWwnLFxuICAnZXVyb3BlJyxcbiAgJ2FmcmljYScsXG4gICdhc2lhJ1xuXTtcblxuZXhwb3J0IGNvbnN0IENBUkdPRVM6IFJlY29yZDxDYXJnb0lkLCBDYXJnb0NvbmZpZz4gPSB7XG4gIHBvdGF0bzoge1xuICAgIGlkOiAncG90YXRvJyxcbiAgICBuYW1lOiAnUG90YXRvZXMnLFxuICAgIGNhdGVnb3J5OiAnY3JvcCcsXG4gICAgdGV4dHVyZUtleTogJ21lZGFsbGlvbl9wb3RhdG8nLFxuICAgIGltYWdlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL21lZGFsbGlvbl9wb3RhdG8ucG5nJyxcbiAgICBjb3N0OiAxNSxcbiAgICBvcmlnaW5IZW1pc3BoZXJlOiAnd2VzdGVybicsXG4gICAgc2hvcnRFZmZlY3Q6ICcrK0NhbG9yaWVzLCBmYW1pbmUgYnVmZmVyJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0hpZ2gtY2Fsb3JpZSBBbmRlYW4gdHViZXJzIHRocml2ZSBpbiBjb29sIEV1cm9wZWFuIGFuZCBBc2lhbiBzb2lscywgc3RhYmlsaXppbmcgaGFydmVzdHMuJ1xuICB9LFxuICBtYWl6ZToge1xuICAgIGlkOiAnbWFpemUnLFxuICAgIG5hbWU6ICdNYWl6ZScsXG4gICAgY2F0ZWdvcnk6ICdjcm9wJyxcbiAgICB0ZXh0dXJlS2V5OiAnbWVkYWxsaW9uX21haXplJyxcbiAgICBpbWFnZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9tZWRhbGxpb25fbWFpemUucG5nJyxcbiAgICBjb3N0OiAxNSxcbiAgICBvcmlnaW5IZW1pc3BoZXJlOiAnd2VzdGVybicsXG4gICAgc2hvcnRFZmZlY3Q6ICcrK0NhbG9yaWVzLCBkcm91Z2h0IGhhcmR5JyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1ZlcnNhdGlsZSBNZXNvYW1lcmljYW4gY29ybiBleHBhbmRzIGNhbG9yaWMgb3V0cHV0IGFjcm9zcyBFdXJvcGUsIEFmcmljYSwgYW5kIEFzaWEuJ1xuICB9LFxuICBzdWdhcmNhbmU6IHtcbiAgICBpZDogJ3N1Z2FyY2FuZScsXG4gICAgbmFtZTogJ1N1Z2FyY2FuZScsXG4gICAgY2F0ZWdvcnk6ICdjcm9wJyxcbiAgICB0ZXh0dXJlS2V5OiAnbWVkYWxsaW9uX3N1Z2FyY2FuZScsXG4gICAgaW1hZ2VQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbWVkYWxsaW9uX3N1Z2FyY2FuZS5wbmcnLFxuICAgIGNvc3Q6IDIwLFxuICAgIG9yaWdpbkhlbWlzcGhlcmU6ICdlYXN0ZXJuJyxcbiAgICBzaG9ydEVmZmVjdDogJysrVHJhZGUsIHBsYW50YXRpb24gc2hpZnQnLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnVHJvcGljYWwgY2FzaCBjcm9wIGJvb21pbmcgaW4gQ2FyaWJiZWFuICYgQnJhemlsLCBkcml2aW5nIGZvcmNlZC1sYWJvciBwbGFudGF0aW9uIHN5c3RlbXMuJ1xuICB9LFxuICB3aGVhdDoge1xuICAgIGlkOiAnd2hlYXQnLFxuICAgIG5hbWU6ICdXaGVhdCcsXG4gICAgY2F0ZWdvcnk6ICdjcm9wJyxcbiAgICB0ZXh0dXJlS2V5OiAnbWVkYWxsaW9uX3doZWF0JyxcbiAgICBpbWFnZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9tZWRhbGxpb25fd2hlYXQucG5nJyxcbiAgICBjb3N0OiAxMixcbiAgICBvcmlnaW5IZW1pc3BoZXJlOiAnZWFzdGVybicsXG4gICAgc2hvcnRFZmZlY3Q6ICcrQ2Fsb3JpZXMsIHRlbXBlcmF0ZSBncmFpbicsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdPbGQgV29ybGQgc3RhcGxlIGdyYWluIGVzdGFibGlzaGluZyBuZXcgYnJlYWRiYXNrZXQgcmVnaW9ucyBpbiB0aGUgQW1lcmljYXMuJ1xuICB9LFxuICBjYWNhbzoge1xuICAgIGlkOiAnY2FjYW8nLFxuICAgIG5hbWU6ICdDYWNhbycsXG4gICAgY2F0ZWdvcnk6ICdjcm9wJyxcbiAgICB0ZXh0dXJlS2V5OiAnbWVkYWxsaW9uX2NhY2FvJyxcbiAgICBpbWFnZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9tZWRhbGxpb25fY2FjYW8ucG5nJyxcbiAgICBjb3N0OiAxOCxcbiAgICBvcmlnaW5IZW1pc3BoZXJlOiAnd2VzdGVybicsXG4gICAgc2hvcnRFZmZlY3Q6ICcrK1RyYWRlIGNvaW5zICYgZGVtYW5kJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1ByaXplZCBNZXNvYW1lcmljYW4gYmVhbnMgc3BhcmsgYSBib29taW5nIGx1eHVyeSB0cmFkZSBhY3Jvc3MgRXVyb3BlYW4gY291cnRzLidcbiAgfSxcbiAgaG9yc2U6IHtcbiAgICBpZDogJ2hvcnNlJyxcbiAgICBuYW1lOiAnSG9yc2VzJyxcbiAgICBjYXRlZ29yeTogJ2xpdmVzdG9jaycsXG4gICAgdGV4dHVyZUtleTogJ21lZGFsbGlvbl9ob3JzZScsXG4gICAgaW1hZ2VQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbWVkYWxsaW9uX2hvcnNlLnBuZycsXG4gICAgY29zdDogMjIsXG4gICAgb3JpZ2luSGVtaXNwaGVyZTogJ2Vhc3Rlcm4nLFxuICAgIHNob3J0RWZmZWN0OiAnKytNb2JpbGl0eSAmIFBsYWlucyB0cmFkZScsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdSZWludHJvZHVjZWQgdG8gdGhlIEFtZXJpY2FzLCBob3JzZXMgdHJhbnNmb3JtIFBsYWlucyBodW50aW5nLCB0cmF2ZWwsIGFuZCBkaXBsb21hY3kuJ1xuICB9LFxuICBjYXR0bGU6IHtcbiAgICBpZDogJ2NhdHRsZScsXG4gICAgbmFtZTogJ0NhdHRsZScsXG4gICAgY2F0ZWdvcnk6ICdsaXZlc3RvY2snLFxuICAgIHRleHR1cmVLZXk6ICdtZWRhbGxpb25fY2F0dGxlJyxcbiAgICBpbWFnZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9tZWRhbGxpb25fY2F0dGxlLnBuZycsXG4gICAgY29zdDogMTgsXG4gICAgb3JpZ2luSGVtaXNwaGVyZTogJ2Vhc3Rlcm4nLFxuICAgIHNob3J0RWZmZWN0OiAnK0NhbG9yaWVzLCAtRWNvIGdyYXppbmcnLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUHJvdmlkZXMgbWVhdCwgaGlkZXMsIGFuZCBkcmFmdCBsYWJvciBhY3Jvc3MgdGhlIEFtZXJpY2FzIHdoaWxlIHJlc2hhcGluZyBncmFzc2xhbmRzLidcbiAgfSxcbiAgcGlnOiB7XG4gICAgaWQ6ICdwaWcnLFxuICAgIG5hbWU6ICdQaWdzJyxcbiAgICBjYXRlZ29yeTogJ2xpdmVzdG9jaycsXG4gICAgdGV4dHVyZUtleTogJ21lZGFsbGlvbl9waWcnLFxuICAgIGltYWdlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL21lZGFsbGlvbl9waWcucG5nJyxcbiAgICBjb3N0OiAxNCxcbiAgICBvcmlnaW5IZW1pc3BoZXJlOiAnZWFzdGVybicsXG4gICAgc2hvcnRFZmZlY3Q6ICcrQ2Fsb3JpZXMsIHJhcGlkIHNwcmVhZCcsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdGYXN0LXJlcHJvZHVjaW5nIE9sZCBXb3JsZCBsaXZlc3RvY2sgcXVpY2tseSBtdWx0aXBseSBpbiBOZXcgV29ybGQgZm9yZXN0cyBhbmQgZmFybXMuJ1xuICB9LFxuICBwYXRob2dlbjoge1xuICAgIGlkOiAncGF0aG9nZW4nLFxuICAgIG5hbWU6ICdTbWFsbHBveCcsXG4gICAgY2F0ZWdvcnk6ICdwYXRob2dlbicsXG4gICAgdGV4dHVyZUtleTogJ21lZGFsbGlvbl9wYXRob2dlbicsXG4gICAgaW1hZ2VQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbWVkYWxsaW9uX3BhdGhvZ2VuLnBuZycsXG4gICAgY29zdDogMCxcbiAgICBvcmlnaW5IZW1pc3BoZXJlOiAnZWFzdGVybicsXG4gICAgc2hvcnRFZmZlY3Q6ICdNb2RlbHMgZXBpZGVtaWMgY29sbGFwc2UnLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnT2xkIFdvcmxkIGRpc2Vhc2VzIGRldmFzdGF0ZWQgaW1tdW5vbG9naWNhbGx5IGlzb2xhdGVkIEluZGlnZW5vdXMgc29jaWV0aWVzIGFjcm9zcyB0aGUgQW1lcmljYXMuJ1xuICB9XG59O1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbE1pbGVzdG9uZXMoKTogTWlsZXN0b25lW10ge1xuICByZXR1cm4gW1xuICAgIHtcbiAgICAgIGlkOiAnY2Fsb3JpY19yZXYnLFxuICAgICAgdGl0bGU6ICdDYWxvcmljIFJldm9sdXRpb24nLFxuICAgICAgZGVzY3JpcHRpb246ICdSb3V0ZSBQb3RhdG9lcyBvciBNYWl6ZSBmcm9tIHRoZSBBbWVyaWNhcyB0byBFdXJvcGUgb3IgQXNpYS4nLFxuICAgICAgY29tcGxldGVkOiBmYWxzZVxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdtb3VudGVkX3BsYWlucycsXG4gICAgICB0aXRsZTogJ01vdW50ZWQgUGxhaW5zIE1vYmlsaXR5JyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnSW50cm9kdWNlIEhvcnNlcyBmcm9tIEV1cm9wZSB0byB0aGUgTm9ydGggQW1lcmljYW4gUGxhaW5zLicsXG4gICAgICBjb21wbGV0ZWQ6IGZhbHNlXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2VwaWRlbWljX3JlY29yZCcsXG4gICAgICB0aXRsZTogJ0RvY3VtZW50IFBhdGhvZ2VuIEltcGFjdCcsXG4gICAgICBkZXNjcmlwdGlvbjogJ09ic2VydmUgT2xkIFdvcmxkIHBhdGhvZ2VuIGV4cG9zdXJlIGluIHRoZSBBbWVyaWNhcyAodmlhIHVucXVhcmFudGluZWQgc2hpcCBvciBTbWFsbHBveCBzdHVkeSkuJyxcbiAgICAgIGNvbXBsZXRlZDogZmFsc2VcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncGxhbnRhdGlvbl9sb29wJyxcbiAgICAgIHRpdGxlOiAnUGxhbnRhdGlvbiBGZWVkYmFjayBMb29wJyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnUm91dGUgU3VnYXJjYW5lIHRvIENhcmliYmVhbiAmIEJyYXppbCBhbmQgb2JzZXJ2ZSBpdHMgbGFib3IgJiB0cmFkZSBzaGlmdC4nLFxuICAgICAgY29tcGxldGVkOiBmYWxzZVxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdnbG9iYWxfd2ViJyxcbiAgICAgIHRpdGxlOiAnSGVtaXNwaGVyaWMgRm9vZCBXZWInLFxuICAgICAgZGVzY3JpcHRpb246ICdDb21wbGV0ZSBhdCBsZWFzdCA2IGJpb2xvZ2ljYWwgdHJhbnNmZXJzIGxpbmtpbmcgYm90aCBoZW1pc3BoZXJlcy4nLFxuICAgICAgY29tcGxldGVkOiBmYWxzZVxuICAgIH1cbiAgXTtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBDQVJHT0VTLCBSRUdJT05fT1JERVIsIFJFR0lPTlMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBBdWRpb0NvbnRyb2xsZXIgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEFjdGl2ZVZveWFnZSwgQ2FyZ29JZCwgUmVnaW9uSWQgfSBmcm9tICcuL3R5cGVzJztcblxuaW50ZXJmYWNlIFJlZ2lvblBpblZpc3VhbCB7XG4gIGlkOiBSZWdpb25JZDtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBvdXRlclJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHB1bHNlUmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgaW5uZXJQbGF0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgcG9wVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIG5hbWVQbGF0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbmFtZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBlY29CYXJCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgZWNvQmFyRmlsbDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgc3BlY2llc0dyb3VwOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBsYXN0U3BlY2llc0tleTogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgVm95YWdlVmlzdWFsIHtcbiAgaWQ6IHN0cmluZztcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzaGlwOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGhhemFyZFJpbmc/OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW8hOiBBdWRpb0NvbnRyb2xsZXI7XG4gIHByaXZhdGUgb25SZWdpb25DbGlja0NiITogKGlkOiBSZWdpb25JZCkgPT4gdm9pZDtcblxuICBwcml2YXRlIG1hcEltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGxhbmVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwcmV2aWV3R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcGluVmlzdWFscyA9IG5ldyBNYXA8UmVnaW9uSWQsIFJlZ2lvblBpblZpc3VhbD4oKTtcbiAgcHJpdmF0ZSB2b3lhZ2VWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIFZveWFnZVZpc3VhbD4oKTtcblxuICAvLyBNYXAgdHJhbnNmb3JtIHJlY3QgaW4gdmlld3BvcnQgY29vcmRpbmF0ZXNcbiAgcHJpdmF0ZSBtYXBYID0gMDtcbiAgcHJpdmF0ZSBtYXBZID0gMDtcbiAgcHJpdmF0ZSBtYXBXID0gMTI4MDtcbiAgcHJpdmF0ZSBtYXBIID0gNzIwO1xuICBwcml2YXRlIG1hcFNjYWxlID0gMTtcblxuICBwcml2YXRlIHBvaW50ZXJXb3JsZCA9IHsgeDogMCwgeTogMCB9O1xuICBwcml2YXRlIGhvdmVyZWRSZWdpb246IFJlZ2lvbklkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuXG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBhcnJpdmFsSGFuZGxlcj86ICh2OiBBY3RpdmVWb3lhZ2UsIHRyaWdnZXJlZFBhdGhvZ2VuOiBib29sZWFuKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRTeXN0ZW1zKFxuICAgIHNpbTogU2ltdWxhdGlvbixcbiAgICBhdWRpbzogQXVkaW9Db250cm9sbGVyLFxuICAgIG9uUmVnaW9uQ2xpY2s6IChpZDogUmVnaW9uSWQpID0+IHZvaWRcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMub25SZWdpb25DbGlja0NiID0gb25SZWdpb25DbGljaztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXRsYXNfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9hdGxhc19tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0cmFkZV9zaGlwJywgJ2Fzc2V0cy9zcHJpdGVzL3RyYWRlX3NoaXAucG5nJyk7XG4gICAgZm9yIChjb25zdCBjYXJnbyBvZiBPYmplY3QudmFsdWVzKENBUkdPRVMpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoY2FyZ28udGV4dHVyZUtleSwgY2FyZ28uaW1hZ2VQYXRoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMucGluVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMudm95YWdlVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuaG92ZXJlZFJlZ2lvbiA9IG51bGw7XG4gICAgdGhpcy5hbmltVGltZSA9IDA7XG5cbiAgICAvLyAxLiBCYWNrZ3JvdW5kIGFudGlxdWUgYXRsYXMgbWFwXG4gICAgdGhpcy5tYXBJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdhdGxhc19tYXAnKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBTaGlwcGluZyBsYW5lIGdyYXBoaWNzIGxheWVyXG4gICAgdGhpcy5sYW5lR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuICAgIHRoaXMucHJldmlld0dyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg2KTtcblxuICAgIC8vIDMuIENyZWF0ZSBpbnRlcmFjdGl2ZSByZWdpb24gcGluc1xuICAgIGZvciAoY29uc3QgaWQgb2YgUkVHSU9OX09SREVSKSB7XG4gICAgICB0aGlzLmNyZWF0ZVJlZ2lvblBpbihpZCk7XG4gICAgfVxuXG4gICAgLy8gNC4gUG9pbnRlciB0cmFja2luZyBmb3Igcm91dGUgcHJldmlldyBsaW5lXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocDogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMucG9pbnRlcldvcmxkLnggPSBwLng7XG4gICAgICB0aGlzLnBvaW50ZXJXb3JsZC55ID0gcC55O1xuICAgIH0pO1xuXG4gICAgLy8gNS4gTGlzdGVuIHRvIGFycml2YWxzIGZvciBhcnJpdmFsIHBhcnRpY2xlIGJ1cnN0ICYgZmxvYXRpbmcgY2FsbG91dFxuICAgIHRoaXMuYXJyaXZhbEhhbmRsZXIgPSAodjogQWN0aXZlVm95YWdlLCB0cmlnZ2VyZWRQYXRob2dlbjogYm9vbGVhbikgPT4ge1xuICAgICAgdGhpcy5zcGF3bkFycml2YWxGZWVkYmFjayh2LCB0cmlnZ2VyZWRQYXRob2dlbik7XG4gICAgfTtcbiAgICB0aGlzLnNpbS5vbigndm95YWdlX2Fycml2ZWQnLCB0aGlzLmFycml2YWxIYW5kbGVyKTtcblxuICAgIC8vIDYuIFJlc3BvbnNpdmUgbGF5b3V0XG4gICAgdGhpcy5sYXlvdXRNYXAodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRNYXAoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZShQaGFzZXIuU2NlbmVzLkV2ZW50cy5TSFVURE9XTiwgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICBpZiAodGhpcy5hcnJpdmFsSGFuZGxlcikgdGhpcy5zaW0ub2ZmKCd2b3lhZ2VfYXJyaXZlZCcsIHRoaXMuYXJyaXZhbEhhbmRsZXIpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVSZWdpb25QaW4oaWQ6IFJlZ2lvbklkKTogdm9pZCB7XG4gICAgY29uc3QgY2ZnID0gUkVHSU9OU1tpZF07XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDE1KTtcblxuICAgIGNvbnN0IHB1bHNlUmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyOCwgY2ZnLmNvbG9ySGV4LCAwLjE2KTtcbiAgICBwdWxzZVJpbmcuc2V0U3Ryb2tlU3R5bGUoMiwgY2ZnLmNvbG9ySGV4LCAwLjU1KTtcblxuICAgIGNvbnN0IG91dGVyUmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyMiwgMHhmOGYxZTEsIDAuOTYpO1xuICAgIG91dGVyUmluZy5zZXRTdHJva2VTdHlsZSgzLCBjZmcuY29sb3JIZXgsIDEpO1xuXG4gICAgY29uc3QgaW5uZXJQbGF0ZSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxNywgMHhmZmZhZjAsIDEpO1xuICAgIGlubmVyUGxhdGUuc2V0U3Ryb2tlU3R5bGUoMSwgMHhhOTdjMzgsIDAuNyk7XG5cbiAgICBjb25zdCBwb3BUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0xLCBgJHtjZmcuaW5pdGlhbFBvcHVsYXRpb25NLnRvRml4ZWQoMCl9TWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMyYzIxMTcnXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICAvLyBOYW1lcGxhdGUgYmVsb3cgcGluXG4gICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMzEsIGNmZy5zaG9ydE5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMyYzIxMTcnXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICBjb25zdCBwYWRXID0gTWF0aC5tYXgoODIsIG5hbWVUZXh0LndpZHRoICsgMTQpO1xuICAgIGNvbnN0IG5hbWVQbGF0ZSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDMxLCBwYWRXLCAyMCwgMHhmN2VmZGUsIDAuOTMpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMS4yLCAweDlhODA1ZCwgMC45KTtcblxuICAgIC8vIE1pbmkgZWNvbG9naWNhbCBoZWFsdGggYmFyIHR1Y2tlZCByaWdodCBiZW5lYXRoIG5hbWVwbGF0ZVxuICAgIGNvbnN0IGVjb0JhckJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDQ0LCA1NiwgNSwgMHgzZDJlMWUsIDAuMjUpO1xuICAgIGNvbnN0IGVjb0JhckZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoLTI4LCA0NCwgNTYsIDUsIDB4NGE2YjRlLCAwLjk1KS5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgIGNvbnN0IHNwZWNpZXNHcm91cCA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcblxuICAgIGNvbnRhaW5lci5hZGQoW1xuICAgICAgcHVsc2VSaW5nLFxuICAgICAgb3V0ZXJSaW5nLFxuICAgICAgaW5uZXJQbGF0ZSxcbiAgICAgIHBvcFRleHQsXG4gICAgICBuYW1lUGxhdGUsXG4gICAgICBuYW1lVGV4dCxcbiAgICAgIGVjb0JhckJnLFxuICAgICAgZWNvQmFyRmlsbCxcbiAgICAgIHNwZWNpZXNHcm91cFxuICAgIF0pO1xuXG4gICAgLy8gR2VuZXJvdXMgNjhweCBkaWFtZXRlciBoaXQgYXJlYSBmb3IgZWZmb3J0bGVzcyBkZXNrdG9wICYgdG91Y2ggdGFwcGluZ1xuICAgIGNvbnN0IGhpdENpcmNsZSA9IG5ldyBQaGFzZXIuR2VvbS5DaXJjbGUoMCwgNCwgMzQpO1xuICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZShoaXRDaXJjbGUsIFBoYXNlci5HZW9tLkNpcmNsZS5Db250YWlucyk7XG4gICAgY29udGFpbmVyLmlucHV0IS5jdXJzb3IgPSAncG9pbnRlcic7XG5cbiAgICBjb250YWluZXIub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy5ob3ZlcmVkUmVnaW9uID0gaWQ7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBjb250YWluZXIsXG4gICAgICAgIHNjYWxlOiAxLjA5LFxuICAgICAgICBkdXJhdGlvbjogMTMwLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0J1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBjb250YWluZXIub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5ob3ZlcmVkUmVnaW9uID09PSBpZCkgdGhpcy5ob3ZlcmVkUmVnaW9uID0gbnVsbDtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGNvbnRhaW5lcixcbiAgICAgICAgc2NhbGU6IDEuMCxcbiAgICAgICAgZHVyYXRpb246IDEzMCxcbiAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCdcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMub25SZWdpb25DbGlja0NiKGlkKTtcbiAgICB9KTtcblxuICAgIHRoaXMucGluVmlzdWFscy5zZXQoaWQsIHtcbiAgICAgIGlkLFxuICAgICAgY29udGFpbmVyLFxuICAgICAgb3V0ZXJSaW5nLFxuICAgICAgcHVsc2VSaW5nLFxuICAgICAgaW5uZXJQbGF0ZSxcbiAgICAgIHBvcFRleHQsXG4gICAgICBuYW1lUGxhdGUsXG4gICAgICBuYW1lVGV4dCxcbiAgICAgIGVjb0JhckJnLFxuICAgICAgZWNvQmFyRmlsbCxcbiAgICAgIHNwZWNpZXNHcm91cCxcbiAgICAgIGxhc3RTcGVjaWVzS2V5OiAnJ1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1dlRvU2NyZWVuKHU6IG51bWJlciwgdjogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5tYXBYICsgdSAqIHRoaXMubWFwVyxcbiAgICAgIHk6IHRoaXMubWFwWSArIHYgKiB0aGlzLm1hcEhcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRNYXAodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHRleFcgPSAyMDQ4O1xuICAgIGNvbnN0IHRleEggPSAxMDI0O1xuICAgIC8vIENvdmVyLXdpdGgtZ2VudGxlLWZpdCBzbyB0aGUgZW50aXJlIEF0bGFudGljICsgQXNpYSBtYXAgc3RheXMgdmlzaWJsZSB3aXRob3V0IGJsYWNrIGJhcnNcbiAgICBjb25zdCBzY2FsZVggPSB2aWV3VyAvIHRleFc7XG4gICAgY29uc3Qgc2NhbGVZID0gdmlld0ggLyB0ZXhIO1xuICAgIC8vIFVzZSBjb3ZlciBvbiB3aWRlIHNjcmVlbnMsIHNsaWdodGx5IHpvb21lZC1pbiBjb250YWluIG9uIG5hcnJvdyBzY3JlZW5zIHNvIGFsbCA2IHBpbnMgc3RheSBpbnNpZGUgc2FmZSBtYXJnaW5zXG4gICAgY29uc3QgbWluU2NhbGUgPSBNYXRoLm1pbihzY2FsZVgsIHNjYWxlWSk7XG4gICAgY29uc3QgbWF4U2NhbGUgPSBNYXRoLm1heChzY2FsZVgsIHNjYWxlWSk7XG4gICAgdGhpcy5tYXBTY2FsZSA9IE1hdGgubWluKG1heFNjYWxlLCBtaW5TY2FsZSAqIDEuMTIpO1xuICAgIHRoaXMubWFwVyA9IHRleFcgKiB0aGlzLm1hcFNjYWxlO1xuICAgIHRoaXMubWFwSCA9IHRleEggKiB0aGlzLm1hcFNjYWxlO1xuICAgIHRoaXMubWFwWCA9ICh2aWV3VyAtIHRoaXMubWFwVykgKiAwLjU7XG4gICAgdGhpcy5tYXBZID0gKHZpZXdIIC0gdGhpcy5tYXBIKSAqIDAuNTtcblxuICAgIHRoaXMubWFwSW1hZ2Uuc2V0UG9zaXRpb24odGhpcy5tYXBYLCB0aGlzLm1hcFkpLnNldERpc3BsYXlTaXplKHRoaXMubWFwVywgdGhpcy5tYXBIKTtcblxuICAgIC8vIFJlcG9zaXRpb24gYWxsIHJlZ2lvbiBwaW5zIGNsZWFubHkgaW5zaWRlIHRoZSB2aWV3cG9ydFxuICAgIGNvbnN0IGNvbXBhY3QgPSB2aWV3SCA8IDQ2MCB8fCB2aWV3VyA8IDc2MDtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIFJFR0lPTl9PUkRFUikge1xuICAgICAgY29uc3QgcGluID0gdGhpcy5waW5WaXN1YWxzLmdldChpZCk7XG4gICAgICBpZiAoIXBpbikgY29udGludWU7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLnV2VG9TY3JlZW4oUkVHSU9OU1tpZF0ucGluLnUsIFJFR0lPTlNbaWRdLnBpbi52KTtcbiAgICAgIGNvbnN0IHBhZFggPSBjb21wYWN0ID8gNTIgOiA2ODtcbiAgICAgIGNvbnN0IHBhZFRvcCA9IGNvbXBhY3QgPyA1OCA6IDc4O1xuICAgICAgY29uc3QgcGFkQm90ID0gY29tcGFjdCA/IDEzNiA6IDEzNDtcbiAgICAgIGNvbnN0IGN4ID0gUGhhc2VyLk1hdGguQ2xhbXAocG9zLngsIHBhZFgsIHZpZXdXIC0gcGFkWCk7XG4gICAgICBjb25zdCBjeSA9IFBoYXNlci5NYXRoLkNsYW1wKHBvcy55LCBwYWRUb3AsIHZpZXdIIC0gcGFkQm90KTtcbiAgICAgIHBpbi5jb250YWluZXIuc2V0UG9zaXRpb24oY3gsIGN5KTtcbiAgICAgIHBpbi5jb250YWluZXIuc2V0U2NhbGUoY29tcGFjdCA/IDAuODQgOiAxLjApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0Q3VydmVQb2ludHMoZnJvbUlkOiBSZWdpb25JZCwgdG9JZDogUmVnaW9uSWQpOiBQaGFzZXIuTWF0aC5WZWN0b3IyW10ge1xuICAgIGNvbnN0IHAwUmF3ID0gdGhpcy51dlRvU2NyZWVuKFJFR0lPTlNbZnJvbUlkXS5wb3J0LnUsIFJFR0lPTlNbZnJvbUlkXS5wb3J0LnYpO1xuICAgIGNvbnN0IHAyUmF3ID0gdGhpcy51dlRvU2NyZWVuKFJFR0lPTlNbdG9JZF0ucG9ydC51LCBSRUdJT05TW3RvSWRdLnBvcnQudik7XG4gICAgY29uc3QgcDAgPSBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwMFJhdy54LCBwMFJhdy55KTtcbiAgICBjb25zdCBwMiA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHAyUmF3LngsIHAyUmF3LnkpO1xuXG4gICAgLy8gUm91dGUgQXNpYSA8LT4gQXRsYW50aWMgdmlhIENhcGUgb2YgR29vZCBIb3BlIG9jZWFuIGN1cnZlIVxuICAgIGlmIChmcm9tSWQgPT09ICdhc2lhJyB8fCB0b0lkID09PSAnYXNpYScpIHtcbiAgICAgIGNvbnN0IGNhcGVSYXcgPSB0aGlzLnV2VG9TY3JlZW4oMC42MiwgMC45MCk7XG4gICAgICBjb25zdCBjMSA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKGNhcGVSYXcueCwgTWF0aC5taW4odGhpcy5zY2FsZS5oZWlnaHQgLSA4NCwgY2FwZVJhdy55KSk7XG4gICAgICByZXR1cm4gW3AwLCBjMSwgcDJdO1xuICAgIH1cblxuICAgIGNvbnN0IG1pZFggPSAocDAueCArIHAyLngpICogMC41O1xuICAgIGNvbnN0IG1pZFkgPSAocDAueSArIHAyLnkpICogMC41O1xuICAgIGNvbnN0IGR4ID0gcDIueCAtIHAwLng7XG4gICAgY29uc3QgZHkgPSBwMi55IC0gcDAueTtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgIC8vIEdlbnRsZSBtYXJpdGltZSBhcmNcbiAgICBjb25zdCBhcmNMaWZ0ID0gTWF0aC5taW4oNzIsIGRpc3QgKiAwLjE4KTtcbiAgICBjb25zdCBjMSA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKG1pZFgsIG1pZFkgLSBhcmNMaWZ0KTtcbiAgICByZXR1cm4gW3AwLCBjMSwgcDJdO1xuICB9XG5cbiAgcHJpdmF0ZSBzYW1wbGVRdWFkcmF0aWMocHRzOiBQaGFzZXIuTWF0aC5WZWN0b3IyW10sIHQ6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IGFuZ2xlOiBudW1iZXIgfSB7XG4gICAgY29uc3QgW3AwLCBwMSwgcDJdID0gcHRzO1xuICAgIGNvbnN0IGludiA9IDEgLSB0O1xuICAgIGNvbnN0IHggPSBpbnYgKiBpbnYgKiBwMC54ICsgMiAqIGludiAqIHQgKiBwMS54ICsgdCAqIHQgKiBwMi54O1xuICAgIGNvbnN0IHkgPSBpbnYgKiBpbnYgKiBwMC55ICsgMiAqIGludiAqIHQgKiBwMS55ICsgdCAqIHQgKiBwMi55O1xuICAgIGNvbnN0IHR4ID0gMiAqIGludiAqIChwMS54IC0gcDAueCkgKyAyICogdCAqIChwMi54IC0gcDEueCk7XG4gICAgY29uc3QgdHkgPSAyICogaW52ICogKHAxLnkgLSBwMC55KSArIDIgKiB0ICogKHAyLnkgLSBwMS55KTtcbiAgICByZXR1cm4geyB4LCB5LCBhbmdsZTogTWF0aC5hdGFuMih0eSwgdHgpIH07XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLmFuaW1UaW1lICs9IGR0O1xuXG4gICAgLy8gU3RlcCBzaW11bGF0aW9uXG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG5cbiAgICAvLyBVcGRhdGUgcGlucywgc2VhIGxhbmVzLCBhbmQgYWN0aXZlIHNoaXBzXG4gICAgdGhpcy51cGRhdGVQaW5zKCk7XG4gICAgdGhpcy5kcmF3U2VhTGFuZXMoKTtcbiAgICB0aGlzLnVwZGF0ZVZveWFnZVNwcml0ZXMoKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGlucygpOiB2b2lkIHtcbiAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMy4yKSAqIDAuMDg7XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIFJFR0lPTl9PUkRFUikge1xuICAgICAgY29uc3QgcGluID0gdGhpcy5waW5WaXN1YWxzLmdldChpZCk7XG4gICAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnJlZ2lvbnNbaWRdO1xuICAgICAgY29uc3QgY2ZnID0gUkVHSU9OU1tpZF07XG4gICAgICBpZiAoIXBpbiB8fCAhc3QpIGNvbnRpbnVlO1xuXG4gICAgICBwaW4ucG9wVGV4dC5zZXRUZXh0KGAke3N0LnBvcHVsYXRpb25NLnRvRml4ZWQoMSl9TWApO1xuXG4gICAgICAvLyBFY29sb2dpY2FsIGhlYWx0aCBiYXIgd2lkdGggJiBjb2xvclxuICAgICAgY29uc3QgZWNvUmF0aW8gPSBQaGFzZXIuTWF0aC5DbGFtcChzdC5lY29IZWFsdGggLyAxMDAsIDAsIDEpO1xuICAgICAgcGluLmVjb0JhckZpbGwud2lkdGggPSA1NiAqIGVjb1JhdGlvO1xuICAgICAgY29uc3QgZWNvQ29sb3IgPSBzdC5lY29IZWFsdGggPj0gNzAgPyAweDRhNmI0ZSA6IHN0LmVjb0hlYWx0aCA+PSA1MCA/IDB4Yzg5NjQzIDogMHg5ZTMxMjg7XG4gICAgICBwaW4uZWNvQmFyRmlsbC5zZXRGaWxsU3R5bGUoZWNvQ29sb3IsIDAuOTUpO1xuXG4gICAgICAvLyBIaWdobGlnaHQgc2VsZWN0ZWQgb3JpZ2luLCB2YWxpZCBkZXN0aW5hdGlvbiwgb3IgYWN0aXZlIGVwaWRlbWljXG4gICAgICBjb25zdCBpc09yaWdpbiA9IHRoaXMuc2ltLnNlbGVjdGVkT3JpZ2luID09PSBpZDtcbiAgICAgIGNvbnN0IGlzRGVzdENhbmRpZGF0ZSA9XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdGVkT3JpZ2luICE9PSBudWxsICYmXG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdGVkQ2FyZ28gIT09IG51bGwgJiZcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0ZWRPcmlnaW4gIT09IGlkO1xuXG4gICAgICBpZiAoc3QucGF0aG9nZW5TZXZlcml0eSA+IDAuMTIpIHtcbiAgICAgICAgcGluLnB1bHNlUmluZy5zZXRGaWxsU3R5bGUoMHg5ZTMxMjgsIDAuMjgpO1xuICAgICAgICBwaW4ucHVsc2VSaW5nLnNldFN0cm9rZVN0eWxlKDIuNSwgMHg5ZTMxMjgsIDAuOSk7XG4gICAgICAgIHBpbi5wdWxzZVJpbmcuc2V0U2NhbGUoMS4wNiArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA2LjUpICogMC4xNik7XG4gICAgICB9IGVsc2UgaWYgKGlzT3JpZ2luKSB7XG4gICAgICAgIHBpbi5wdWxzZVJpbmcuc2V0RmlsbFN0eWxlKDB4MmU0YjY2LCAwLjI1KTtcbiAgICAgICAgcGluLnB1bHNlUmluZy5zZXRTdHJva2VTdHlsZSgzLCAweDJlNGI2NiwgMC45NSk7XG4gICAgICAgIHBpbi5wdWxzZVJpbmcuc2V0U2NhbGUoMS4xMiArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA0LjUpICogMC4wOCk7XG4gICAgICB9IGVsc2UgaWYgKGlzRGVzdENhbmRpZGF0ZSkge1xuICAgICAgICBwaW4ucHVsc2VSaW5nLnNldEZpbGxTdHlsZSgweGM4OTY0MywgMC4yNCk7XG4gICAgICAgIHBpbi5wdWxzZVJpbmcuc2V0U3Ryb2tlU3R5bGUoMi41LCAweGM4OTY0MywgMC45Mik7XG4gICAgICAgIHBpbi5wdWxzZVJpbmcuc2V0U2NhbGUoMS4wOCArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA1LjApICogMC4xKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHBpbi5wdWxzZVJpbmcuc2V0RmlsbFN0eWxlKGNmZy5jb2xvckhleCwgMC4xMyk7XG4gICAgICAgIHBpbi5wdWxzZVJpbmcuc2V0U3Ryb2tlU3R5bGUoMS41LCBjZmcuY29sb3JIZXgsIDAuNDUpO1xuICAgICAgICBwaW4ucHVsc2VSaW5nLnNldFNjYWxlKHB1bHNlKTtcbiAgICAgIH1cblxuICAgICAgLy8gU3luYyB0aW55IG9yYml0aW5nIHNwZWNpZXMgbWVkYWxsaW9ucyBhcm91bmQgdG9wIGFyYyBvZiBwaW5cbiAgICAgIGNvbnN0IHNwZWNpZXNLZXkgPSBzdC5zcGVjaWVzLmZpbHRlcigocykgPT4gcyAhPT0gJ3BhdGhvZ2VuJykuam9pbignLCcpO1xuICAgICAgaWYgKHBpbi5sYXN0U3BlY2llc0tleSAhPT0gc3BlY2llc0tleSkge1xuICAgICAgICBwaW4ubGFzdFNwZWNpZXNLZXkgPSBzcGVjaWVzS2V5O1xuICAgICAgICBwaW4uc3BlY2llc0dyb3VwLnJlbW92ZUFsbCh0cnVlKTtcbiAgICAgICAgY29uc3QgZGlzcGxheVNwZWNpZXMgPSBzdC5zcGVjaWVzLmZpbHRlcigocykgPT4gcyAhPT0gJ3BhdGhvZ2VuJykuc2xpY2UoMCwgNik7XG4gICAgICAgIGNvbnN0IGNvdW50ID0gZGlzcGxheVNwZWNpZXMubGVuZ3RoO1xuICAgICAgICBkaXNwbGF5U3BlY2llcy5mb3JFYWNoKChjYXJnb0lkOiBDYXJnb0lkLCBpZHg6IG51bWJlcikgPT4ge1xuICAgICAgICAgIGNvbnN0IHNwcmVhZCA9IE1hdGgubWluKE1hdGguUEkgKiAwLjg1LCAoY291bnQgLSAxKSAqIDAuNDYpO1xuICAgICAgICAgIGNvbnN0IGFuZ2xlID0gLU1hdGguUEkgLyAyIC0gc3ByZWFkIC8gMiArIChjb3VudCA+IDEgPyAoc3ByZWFkICogaWR4KSAvIChjb3VudCAtIDEpIDogMCk7XG4gICAgICAgICAgY29uc3QgcmFkID0gMzI7XG4gICAgICAgICAgY29uc3Qgc3ggPSBNYXRoLmNvcyhhbmdsZSkgKiByYWQ7XG4gICAgICAgICAgY29uc3Qgc3kgPSBNYXRoLnNpbihhbmdsZSkgKiByYWQ7XG4gICAgICAgICAgY29uc3QgaWNvbiA9IHRoaXMuYWRkXG4gICAgICAgICAgICAuaW1hZ2Uoc3gsIHN5LCBDQVJHT0VTW2NhcmdvSWRdLnRleHR1cmVLZXkpXG4gICAgICAgICAgICAuc2V0RGlzcGxheVNpemUoMjEsIDIxKVxuICAgICAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgICAgIHBpbi5zcGVjaWVzR3JvdXAuYWRkKGljb24pO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdTZWFMYW5lcygpOiB2b2lkIHtcbiAgICB0aGlzLmxhbmVHcmFwaGljcy5jbGVhcigpO1xuICAgIHRoaXMucHJldmlld0dyYXBoaWNzLmNsZWFyKCk7XG5cbiAgICAvLyBEcmF3IGRhc2hlZCBpbmsgY3VydmVzIGZvciBhY3RpdmUgdm95YWdlc1xuICAgIGZvciAoY29uc3QgdiBvZiB0aGlzLnNpbS52b3lhZ2VzKSB7XG4gICAgICBjb25zdCBwdHMgPSB0aGlzLmdldEN1cnZlUG9pbnRzKHYuZnJvbSwgdi50byk7XG4gICAgICBjb25zdCBpc1Jpc2t5ID0gdi5oYXNIaXRjaGhpa2VyUGF0aG9nZW4gfHwgdi5jYXJnbyA9PT0gJ3BhdGhvZ2VuJztcbiAgICAgIGNvbnN0IGNvbG9yID0gaXNSaXNreSA/IDB4OWUzMTI4IDogMHgyZTRiNjY7XG4gICAgICB0aGlzLmRyYXdEYXNoZWRDdXJ2ZSh0aGlzLmxhbmVHcmFwaGljcywgcHRzLCBjb2xvciwgMi41LCAwLjcyKTtcbiAgICB9XG5cbiAgICAvLyBEcmF3IGludGVyYWN0aXZlIHByZXZpZXcgbGFuZSB3aGVuIHBsYXllciBoYXMgc2VsZWN0ZWQgT3JpZ2luICsgQ2FyZ29cbiAgICBpZiAodGhpcy5zaW0uc2VsZWN0ZWRPcmlnaW4gJiYgdGhpcy5zaW0uc2VsZWN0ZWRDYXJnbykge1xuICAgICAgY29uc3QgdGFyZ2V0SWQgPVxuICAgICAgICB0aGlzLmhvdmVyZWRSZWdpb24gJiYgdGhpcy5ob3ZlcmVkUmVnaW9uICE9PSB0aGlzLnNpbS5zZWxlY3RlZE9yaWdpblxuICAgICAgICAgID8gdGhpcy5ob3ZlcmVkUmVnaW9uXG4gICAgICAgICAgOiBudWxsO1xuICAgICAgaWYgKHRhcmdldElkKSB7XG4gICAgICAgIGNvbnN0IHB0cyA9IHRoaXMuZ2V0Q3VydmVQb2ludHModGhpcy5zaW0uc2VsZWN0ZWRPcmlnaW4sIHRhcmdldElkKTtcbiAgICAgICAgdGhpcy5kcmF3RGFzaGVkQ3VydmUodGhpcy5wcmV2aWV3R3JhcGhpY3MsIHB0cywgMHhjODk2NDMsIDMuMiwgMC45Mik7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMucG9pbnRlcldvcmxkLnggPiAwICYmIHRoaXMucG9pbnRlcldvcmxkLnkgPiAwKSB7XG4gICAgICAgIGNvbnN0IHAwUmF3ID0gdGhpcy51dlRvU2NyZWVuKFxuICAgICAgICAgIFJFR0lPTlNbdGhpcy5zaW0uc2VsZWN0ZWRPcmlnaW5dLnBvcnQudSxcbiAgICAgICAgICBSRUdJT05TW3RoaXMuc2ltLnNlbGVjdGVkT3JpZ2luXS5wb3J0LnZcbiAgICAgICAgKTtcbiAgICAgICAgY29uc3QgcDAgPSBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwMFJhdy54LCBwMFJhdy55KTtcbiAgICAgICAgY29uc3QgcDIgPSBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMih0aGlzLnBvaW50ZXJXb3JsZC54LCB0aGlzLnBvaW50ZXJXb3JsZC55KTtcbiAgICAgICAgY29uc3QgbWlkID0gbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoKHAwLnggKyBwMi54KSAqIDAuNSwgKHAwLnkgKyBwMi55KSAqIDAuNSAtIDMyKTtcbiAgICAgICAgdGhpcy5kcmF3RGFzaGVkQ3VydmUodGhpcy5wcmV2aWV3R3JhcGhpY3MsIFtwMCwgbWlkLCBwMl0sIDB4YTk3YzM4LCAyLjIsIDAuNjUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Rhc2hlZEN1cnZlKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICBwdHM6IFBoYXNlci5NYXRoLlZlY3RvcjJbXSxcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIHdpZHRoOiBudW1iZXIsXG4gICAgYWxwaGE6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBnLmxpbmVTdHlsZSh3aWR0aCwgY29sb3IsIGFscGhhKTtcbiAgICBjb25zdCBzZWdtZW50cyA9IDI2O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2VnbWVudHM7IGkgKz0gMikge1xuICAgICAgY29uc3QgdDAgPSBpIC8gc2VnbWVudHM7XG4gICAgICBjb25zdCB0MSA9IE1hdGgubWluKDEsIChpICsgMS4xNSkgLyBzZWdtZW50cyk7XG4gICAgICBjb25zdCBhID0gdGhpcy5zYW1wbGVRdWFkcmF0aWMocHRzLCB0MCk7XG4gICAgICBjb25zdCBiID0gdGhpcy5zYW1wbGVRdWFkcmF0aWMocHRzLCB0MSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgZy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVWb3lhZ2VTcHJpdGVzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMuc2ltLnZveWFnZXMpIHtcbiAgICAgIGFjdGl2ZUlkcy5hZGQodi5pZCk7XG4gICAgICBsZXQgdmlzID0gdGhpcy52b3lhZ2VWaXN1YWxzLmdldCh2LmlkKTtcbiAgICAgIGlmICghdmlzKSB7XG4gICAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgyMik7XG4gICAgICAgIGNvbnN0IHNoaXAgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAndHJhZGVfc2hpcCcpLnNldERpc3BsYXlTaXplKDU0LCA1NCkuc2V0T3JpZ2luKDAuNSk7XG4gICAgICAgIGNvbnN0IGJhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UoMTQsIC0xOCwgQ0FSR09FU1t2LmNhcmdvXS50ZXh0dXJlS2V5KVxuICAgICAgICAgIC5zZXREaXNwbGF5U2l6ZSgyOCwgMjgpXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICAgIGxldCBoYXphcmRSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAodi5oYXNIaXRjaGhpa2VyUGF0aG9nZW4gfHwgdi5jYXJnbyA9PT0gJ3BhdGhvZ2VuJykge1xuICAgICAgICAgIGhhemFyZFJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMjYsIDB4OWUzMTI4LCAwLjE0KTtcbiAgICAgICAgICBoYXphcmRSaW5nLnNldFN0cm9rZVN0eWxlKDIsIDB4OWUzMTI4LCAwLjg1KTtcbiAgICAgICAgICBjb250YWluZXIuYWRkKGhhemFyZFJpbmcpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29udGFpbmVyLmFkZChbc2hpcCwgYmFkZ2VdKTtcbiAgICAgICAgdmlzID0geyBpZDogdi5pZCwgY29udGFpbmVyLCBzaGlwLCBiYWRnZSwgaGF6YXJkUmluZyB9O1xuICAgICAgICB0aGlzLnZveWFnZVZpc3VhbHMuc2V0KHYuaWQsIHZpcyk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHB0cyA9IHRoaXMuZ2V0Q3VydmVQb2ludHModi5mcm9tLCB2LnRvKTtcbiAgICAgIGNvbnN0IHNhbXBsZSA9IHRoaXMuc2FtcGxlUXVhZHJhdGljKHB0cywgUGhhc2VyLk1hdGguQ2xhbXAodi5wcm9ncmVzcywgMCwgMSkpO1xuICAgICAgY29uc3QgYm9iWSA9IE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA1LjIgKyB2LnByb2dyZXNzICogMTApICogMi41O1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihzYW1wbGUueCwgc2FtcGxlLnkgKyBib2JZKTtcblxuICAgICAgLy8gRmxpcCBjYXJhdmVsIGhvcml6b250YWxseSB0byBtYXRjaCBzYWlsaW5nIGRpcmVjdGlvbiAoc3ByaXRlIG5hdHVyYWxseSBmYWNlcyByaWdodClcbiAgICAgIGNvbnN0IHNhaWxpbmdMZWZ0ID0gTWF0aC5jb3Moc2FtcGxlLmFuZ2xlKSA8IDA7XG4gICAgICB2aXMuc2hpcC5zZXRGbGlwWChzYWlsaW5nTGVmdCk7XG4gICAgICB2aXMuYmFkZ2Uuc2V0UG9zaXRpb24oc2FpbGluZ0xlZnQgPyAtMTQgOiAxNCwgLTE4KTtcblxuICAgICAgaWYgKHZpcy5oYXphcmRSaW5nKSB7XG4gICAgICAgIHZpcy5oYXphcmRSaW5nLnNldFNjYWxlKDAuOTUgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogOCkgKiAwLjE0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSZW1vdmUgY29tcGxldGVkIHZveWFnZSBzcHJpdGVzXG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy52b3lhZ2VWaXN1YWxzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICB2aXMuY29udGFpbmVyLmRlc3Ryb3kodHJ1ZSk7XG4gICAgICAgIHRoaXMudm95YWdlVmlzdWFscy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25BcnJpdmFsRmVlZGJhY2sodjogQWN0aXZlVm95YWdlLCB0cmlnZ2VyZWRQYXRob2dlbjogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHBpbiA9IHRoaXMucGluVmlzdWFscy5nZXQodi50byk7XG4gICAgaWYgKCFwaW4pIHJldHVybjtcbiAgICBjb25zdCB4ID0gcGluLmNvbnRhaW5lci54O1xuICAgIGNvbnN0IHkgPSBwaW4uY29udGFpbmVyLnk7XG5cbiAgICAvLyBFeHBhbmRpbmcgYm90YW5pY2FsIHJpbmcgcmlwcGxlXG4gICAgY29uc3QgcmluZ0NvbG9yID0gdHJpZ2dlcmVkUGF0aG9nZW4gPyAweDllMzEyOCA6IDB4NGE2YjRlO1xuICAgIGNvbnN0IHJpcHBsZSA9IHRoaXMuYWRkLmNpcmNsZSh4LCB5LCAyMiwgcmluZ0NvbG9yLCAwLjI1KS5zZXREZXB0aCgyNSk7XG4gICAgcmlwcGxlLnNldFN0cm9rZVN0eWxlKDMsIHJpbmdDb2xvciwgMC45KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcmlwcGxlLFxuICAgICAgc2NhbGU6IDIuNixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDc1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHJpcHBsZS5kZXN0cm95KClcbiAgICB9KTtcblxuICAgIC8vIEZsb2F0aW5nIG1lZGFsbGlvbiBzdGFtcFxuICAgIGNvbnN0IG1lZGFsID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh4LCB5IC0gMTAsIHRyaWdnZXJlZFBhdGhvZ2VuID8gJ21lZGFsbGlvbl9wYXRob2dlbicgOiBDQVJHT0VTW3YuY2FyZ29dLnRleHR1cmVLZXkpXG4gICAgICAuc2V0RGlzcGxheVNpemUoMzgsIDM4KVxuICAgICAgLnNldERlcHRoKDI2KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogbWVkYWwsXG4gICAgICB5OiB5IC0gNTQsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIHNjYWxlOiAxLjE1LFxuICAgICAgZHVyYXRpb246IDEwNTAsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IG1lZGFsLmRlc3Ryb3koKVxuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIENBUkdPRVMsXG4gIGNyZWF0ZUluaXRpYWxNaWxlc3RvbmVzLFxuICBFTkRfWUVBUixcbiAgUkVHSU9OX09SREVSLFxuICBSRUdJT05TLFxuICBTVEFSVF9ZRUFSXG59IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQge1xuICBBY3RpdmVWb3lhZ2UsXG4gIENhcmdvSWQsXG4gIEdhbWVNb2RlLFxuICBMZWRnZXJFbnRyeSxcbiAgTWlsZXN0b25lLFxuICBSZWdpb25JZCxcbiAgUmVnaW9uU3RhdGUsXG4gIFNjcmVlblN0YXRlLFxuICBTaW1FdmVudFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICBjaGFuZ2U6ICgpID0+IHZvaWQ7XG4gIGV2ZW50OiAoZXY6IFNpbUV2ZW50KSA9PiB2b2lkO1xuICB2b3lhZ2VfYXJyaXZlZDogKHZveWFnZTogQWN0aXZlVm95YWdlLCB0cmlnZ2VyZWRQYXRob2dlbjogYm9vbGVhbikgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIFNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIG1vZGU6IEdhbWVNb2RlID0gJ2V4cGVkaXRpb24nO1xuICBwdWJsaWMgeWVhckZsb2F0ID0gU1RBUlRfWUVBUjtcbiAgcHVibGljIHllYXIgPSBTVEFSVF9ZRUFSO1xuICBwdWJsaWMgY29pbnMgPSAxMjA7XG4gIHB1YmxpYyBzY29yZSA9IDA7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcbiAgcHVibGljIHNwZWVkID0gMTsgLy8gMXggb3IgMnhcbiAgcHVibGljIHRyYW5zZmVyc0NvbXBsZXRlZCA9IDA7XG4gIHB1YmxpYyBxdWFyYW50aW5lRW5hYmxlZCA9IGZhbHNlO1xuICBwdWJsaWMgZXhwZWRpdGlvbkVuZGVkID0gZmFsc2U7XG5cbiAgcHVibGljIHNlbGVjdGVkT3JpZ2luOiBSZWdpb25JZCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgc2VsZWN0ZWRDYXJnbzogQ2FyZ29JZCB8IG51bGwgPSBudWxsO1xuXG4gIHB1YmxpYyByZWdpb25zOiBSZWNvcmQ8UmVnaW9uSWQsIFJlZ2lvblN0YXRlPjtcbiAgcHVibGljIHZveWFnZXM6IEFjdGl2ZVZveWFnZVtdID0gW107XG4gIHB1YmxpYyBsZWRnZXI6IExlZGdlckVudHJ5W10gPSBbXTtcbiAgcHVibGljIG1pbGVzdG9uZXM6IE1pbGVzdG9uZVtdID0gW107XG5cbiAgcHJpdmF0ZSBuZXh0Vm95YWdlSWQgPSAxO1xuICBwcml2YXRlIG5leHRFbnRyeUlkID0gMTtcbiAgcHJpdmF0ZSBsYXN0UmVjb3JkZWRZZWFyID0gU1RBUlRfWUVBUjtcbiAgcHJpdmF0ZSBsYXN0TWFya2V0Rmx1Y3RZZWFyID0gU1RBUlRfWUVBUjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMucmVnaW9ucyA9IHRoaXMuYnVpbGRJbml0aWFsUmVnaW9ucygpO1xuICAgIHRoaXMubWlsZXN0b25lcyA9IGNyZWF0ZUluaXRpYWxNaWxlc3RvbmVzKCk7XG4gICAgdGhpcy5hZGRFbnRyeShcbiAgICAgIFNUQVJUX1lFQVIsXG4gICAgICAnMTQ5MjogVHdvIEhlbWlzcGhlcmVzIE1lZXQnLFxuICAgICAgJ1RyYW5zYXRsYW50aWMgdm95YWdlcyBvcGVuIGJldHdlZW4gdGhlIEVhc3Rlcm4gYW5kIFdlc3Rlcm4gSGVtaXNwaGVyZXMuIFNlbGVjdCBhbnkgcmVnaW9uIHRvIGRpc3BhdGNoIGNyb3BzLCBsaXZlc3RvY2ssIG9yIHN0dWR5IHBhdGhvZ2VuIHRyYW5zbWlzc2lvbi4nLFxuICAgICAgJ25ldXRyYWwnXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRJbml0aWFsUmVnaW9ucygpOiBSZWNvcmQ8UmVnaW9uSWQsIFJlZ2lvblN0YXRlPiB7XG4gICAgY29uc3Qgb3V0ID0ge30gYXMgUmVjb3JkPFJlZ2lvbklkLCBSZWdpb25TdGF0ZT47XG4gICAgZm9yIChjb25zdCBpZCBvZiBSRUdJT05fT1JERVIpIHtcbiAgICAgIGNvbnN0IGNmZyA9IFJFR0lPTlNbaWRdO1xuICAgICAgb3V0W2lkXSA9IHtcbiAgICAgICAgaWQsXG4gICAgICAgIHBvcHVsYXRpb25NOiBjZmcuaW5pdGlhbFBvcHVsYXRpb25NLFxuICAgICAgICBpbml0aWFsUG9wdWxhdGlvbk06IGNmZy5pbml0aWFsUG9wdWxhdGlvbk0sXG4gICAgICAgIGNhbG9yaWVzOiBjZmcuaW5pdGlhbENhbG9yaWVzLFxuICAgICAgICBlY29IZWFsdGg6IGNmZy5pbml0aWFsRWNvSGVhbHRoLFxuICAgICAgICBtb2JpbGl0eTogY2ZnLmluaXRpYWxNb2JpbGl0eSxcbiAgICAgICAgbWFya2V0RGVtYW5kOiAxLjAsXG4gICAgICAgIG1hcmtldExhYmVsOiAnQmFsYW5jZWQnLFxuICAgICAgICBzcGVjaWVzOiBbLi4uY2ZnLm5hdGl2ZUNhcmdvZXNdLFxuICAgICAgICBwYXRob2dlbkV4cG9zZWQ6IGNmZy5oZW1pc3BoZXJlID09PSAnZWFzdGVybicsXG4gICAgICAgIHBhdGhvZ2VuU2V2ZXJpdHk6IDAsXG4gICAgICAgIHBsYW50YXRpb25TaGlmdDogZmFsc2UsXG4gICAgICAgIHBvcEhpc3Rvcnk6IFt7IHllYXI6IFNUQVJUX1lFQVIsIHBvcDogY2ZnLmluaXRpYWxQb3B1bGF0aW9uTSB9XVxuICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIG91dDtcbiAgfVxuXG4gIHB1YmxpYyByZXNldChtb2RlOiBHYW1lTW9kZSk6IHZvaWQge1xuICAgIHRoaXMubW9kZSA9IG1vZGU7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy55ZWFyRmxvYXQgPSBTVEFSVF9ZRUFSO1xuICAgIHRoaXMueWVhciA9IFNUQVJUX1lFQVI7XG4gICAgdGhpcy5jb2lucyA9IG1vZGUgPT09ICdzYW5kYm94JyA/IDI1MCA6IDEyMDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWQgPSAxO1xuICAgIHRoaXMudHJhbnNmZXJzQ29tcGxldGVkID0gMDtcbiAgICB0aGlzLnF1YXJhbnRpbmVFbmFibGVkID0gZmFsc2U7XG4gICAgdGhpcy5leHBlZGl0aW9uRW5kZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNlbGVjdGVkT3JpZ2luID0gbnVsbDtcbiAgICB0aGlzLnNlbGVjdGVkQ2FyZ28gPSBudWxsO1xuICAgIHRoaXMudm95YWdlcyA9IFtdO1xuICAgIHRoaXMubGVkZ2VyID0gW107XG4gICAgdGhpcy5taWxlc3RvbmVzID0gY3JlYXRlSW5pdGlhbE1pbGVzdG9uZXMoKTtcbiAgICB0aGlzLnJlZ2lvbnMgPSB0aGlzLmJ1aWxkSW5pdGlhbFJlZ2lvbnMoKTtcbiAgICB0aGlzLmxhc3RSZWNvcmRlZFllYXIgPSBTVEFSVF9ZRUFSO1xuICAgIHRoaXMubGFzdE1hcmtldEZsdWN0WWVhciA9IFNUQVJUX1lFQVI7XG5cbiAgICB0aGlzLmFkZEVudHJ5KFxuICAgICAgU1RBUlRfWUVBUixcbiAgICAgIG1vZGUgPT09ICdzYW5kYm94JyA/ICcxNDkyOiBPcGVuIFNhbmRib3ggTW9kZScgOiAnMTQ5MjogRXhwZWRpdGlvbiBCZWdpbnMnLFxuICAgICAgJ0NsaWNrIGEgcmVnaW9uIHRvIGxvYWQgaXRzIGNyb3BzIG9yIGxpdmVzdG9jaywgdGhlbiBjbGljayBhIGRlc3RpbmF0aW9uIHJlZ2lvbiBhY3Jvc3MgdGhlIHNlYSB0byBjaGFydCBhIHRyYWRlIGxhbmUuJyxcbiAgICAgICduZXV0cmFsJ1xuICAgICk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVQYXVzZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9ICF0aGlzLnBhdXNlZDtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICB9XG5cbiAgcHVibGljIHNldFNwZWVkKHNwZWVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNwZWVkID0gc3BlZWQ7XG4gICAgaWYgKHRoaXMucGF1c2VkKSB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUXVhcmFudGluZSgpOiB2b2lkIHtcbiAgICB0aGlzLnF1YXJhbnRpbmVFbmFibGVkID0gIXRoaXMucXVhcmFudGluZUVuYWJsZWQ7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RPcmlnaW4ocmVnaW9uSWQ6IFJlZ2lvbklkIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRPcmlnaW4gPSByZWdpb25JZDtcbiAgICB0aGlzLnNlbGVjdGVkQ2FyZ28gPSBudWxsO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Q2FyZ28oY2FyZ29JZDogQ2FyZ29JZCB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkQ2FyZ28gPSBjYXJnb0lkO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Um91dGVDb3N0KGNhcmdvSWQ6IENhcmdvSWQsIHF1YXJhbnRpbmVkOiBib29sZWFuKTogbnVtYmVyIHtcbiAgICBjb25zdCBiYXNlID0gQ0FSR09FU1tjYXJnb0lkXS5jb3N0O1xuICAgIHJldHVybiBiYXNlICsgKHF1YXJhbnRpbmVkICYmIGNhcmdvSWQgIT09ICdwYXRob2dlbicgPyAxMiA6IDApO1xuICB9XG5cbiAgcHVibGljIGNhbkRpc3BhdGNoKGZyb206IFJlZ2lvbklkLCB0bzogUmVnaW9uSWQsIGNhcmdvSWQ6IENhcmdvSWQpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgaWYgKGZyb20gPT09IHRvKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ1NlbGVjdCBhIGRpZmZlcmVudCBkZXN0aW5hdGlvbiByZWdpb24uJyB9O1xuICAgIGNvbnN0IG9yaWdpbiA9IHRoaXMucmVnaW9uc1tmcm9tXTtcbiAgICBpZiAoIW9yaWdpbi5zcGVjaWVzLmluY2x1ZGVzKGNhcmdvSWQpKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogYCR7UkVHSU9OU1tmcm9tXS5zaG9ydE5hbWV9IGRvZXMgbm90IGhhdmUgJHtDQVJHT0VTW2NhcmdvSWRdLm5hbWV9LmAgfTtcbiAgICB9XG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0Um91dGVDb3N0KGNhcmdvSWQsIHRoaXMucXVhcmFudGluZUVuYWJsZWQpO1xuICAgIGlmICh0aGlzLmNvaW5zIDwgY29zdCkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246IGBOZWVkICR7Y29zdH0gVHJlYXN1cnkgY29pbnMgKGhhdmUgJHtNYXRoLmZsb29yKHRoaXMuY29pbnMpfSkuYCB9O1xuICAgIH1cbiAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICB9XG5cbiAgcHVibGljIGRpc3BhdGNoUm91dGUoXG4gICAgZnJvbTogUmVnaW9uSWQsXG4gICAgdG86IFJlZ2lvbklkLFxuICAgIGNhcmdvSWQ6IENhcmdvSWQsXG4gICAgcXVhcmFudGluZU92ZXJyaWRlPzogYm9vbGVhblxuICApOiBib29sZWFuIHtcbiAgICBjb25zdCBxdWFyYW50aW5lZCA9IHF1YXJhbnRpbmVPdmVycmlkZSA/PyB0aGlzLnF1YXJhbnRpbmVFbmFibGVkO1xuICAgIGNvbnN0IGNoZWNrID0gdGhpcy5jYW5EaXNwYXRjaChmcm9tLCB0bywgY2FyZ29JZCk7XG4gICAgaWYgKCFjaGVjay5vaykge1xuICAgICAgdGhpcy5lbWl0KCdldmVudCcsIHtcbiAgICAgICAgdHlwZTogJ21hcmtldF9zaGlmdCcsXG4gICAgICAgIHRpdGxlOiAnQ2Fubm90IERpc3BhdGNoJyxcbiAgICAgICAgZGV0YWlsOiBjaGVjay5yZWFzb24gfHwgJ0ludmFsaWQgdHJhZGUgcm91dGUuJyxcbiAgICAgICAgdG9uZTogJ2FsZXJ0J1xuICAgICAgfSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0Um91dGVDb3N0KGNhcmdvSWQsIHF1YXJhbnRpbmVkKTtcbiAgICB0aGlzLmNvaW5zID0gTWF0aC5tYXgoMCwgdGhpcy5jb2lucyAtIGNvc3QpO1xuXG4gICAgY29uc3QgZnJvbUhlbWkgPSBSRUdJT05TW2Zyb21dLmhlbWlzcGhlcmU7XG4gICAgY29uc3QgdG9IZW1pID0gUkVHSU9OU1t0b10uaGVtaXNwaGVyZTtcbiAgICBjb25zdCBkZXN0U3RhdGUgPSB0aGlzLnJlZ2lvbnNbdG9dO1xuXG4gICAgLy8gT2xkIFdvcmxkIHNoaXBzIHNhaWxpbmcgdG8gaW1tdW5vbG9naWNhbGx5IGlzb2xhdGVkIFdlc3Rlcm4gSGVtaXNwaGVyZSByZWdpb25zIHJpc2sgY2FycnlpbmcgcGF0aG9nZW5zXG4gICAgbGV0IGhhc0hpdGNoaGlrZXJQYXRob2dlbiA9IGZhbHNlO1xuICAgIGlmIChjYXJnb0lkID09PSAncGF0aG9nZW4nKSB7XG4gICAgICBoYXNIaXRjaGhpa2VyUGF0aG9nZW4gPSB0cnVlO1xuICAgIH0gZWxzZSBpZiAoZnJvbUhlbWkgPT09ICdlYXN0ZXJuJyAmJiB0b0hlbWkgPT09ICd3ZXN0ZXJuJyAmJiAhZGVzdFN0YXRlLnBhdGhvZ2VuRXhwb3NlZCkge1xuICAgICAgLy8gVW5xdWFyYW50aW5lZCB2b3lhZ2VzIGhhdmUgYSBoaWdoIGhpc3RvcmljYWwgdHJhbnNtaXNzaW9uIHJpc2s7IHF1YXJhbnRpbmUgY3V0cyBpdCBzaGFycGx5XG4gICAgICBoYXNIaXRjaGhpa2VyUGF0aG9nZW4gPSAhcXVhcmFudGluZWQ7XG4gICAgfVxuXG4gICAgY29uc3QgZHVyYXRpb25TZWMgPSBmcm9tSGVtaSAhPT0gdG9IZW1pID8gMy44IDogMi42O1xuICAgIGNvbnN0IHZveWFnZTogQWN0aXZlVm95YWdlID0ge1xuICAgICAgaWQ6IGB2XyR7dGhpcy5uZXh0Vm95YWdlSWQrK31gLFxuICAgICAgZnJvbSxcbiAgICAgIHRvLFxuICAgICAgY2FyZ286IGNhcmdvSWQsXG4gICAgICBxdWFyYW50aW5lZCxcbiAgICAgIGhhc0hpdGNoaGlrZXJQYXRob2dlbixcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgZHVyYXRpb25TZWMsXG4gICAgICBkZXBhcnRlZFllYXI6IHRoaXMueWVhclxuICAgIH07XG5cbiAgICB0aGlzLnZveWFnZXMucHVzaCh2b3lhZ2UpO1xuICAgIHRoaXMuc2VsZWN0ZWRDYXJnbyA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZE9yaWdpbiA9IG51bGw7XG5cbiAgICB0aGlzLmVtaXQoJ2V2ZW50Jywge1xuICAgICAgdHlwZTogJ3ZveWFnZV9sYXVuY2hlZCcsXG4gICAgICB0aXRsZTogYFNoaXAgU2FpbGVkOiAke0NBUkdPRVNbY2FyZ29JZF0ubmFtZX1gLFxuICAgICAgZGV0YWlsOiBgJHtSRUdJT05TW2Zyb21dLnNob3J0TmFtZX0gXHUyMTkyICR7UkVHSU9OU1t0b10uc2hvcnROYW1lfSR7cXVhcmFudGluZWQgPyAnIChRdWFyYW50aW5lZCknIDogJyd9YCxcbiAgICAgIHRvbmU6ICduZXV0cmFsJyxcbiAgICAgIHJlZ2lvbklkOiB0byxcbiAgICAgIGNhcmdvSWRcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHN0ZXBZZWFycyh5ZWFyc1RvQWRkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIC8vIEZhc3QtZm9yd2FyZCB2b3lhZ2VzICYgc2ltdWxhdGlvbiB0aW1lXG4gICAgY29uc3Qgc2Vjb25kc1BlclllYXIgPSAxIC8gMS44O1xuICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZCh5ZWFyc1RvQWRkICogNikpO1xuICAgIGNvbnN0IGR0ID0gKHllYXJzVG9BZGQgKiBzZWNvbmRzUGVyWWVhcikgLyBzdGVwcztcbiAgICBjb25zdCB3YXNQYXVzZWQgPSB0aGlzLnBhdXNlZDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgdGhpcy5zdGVwKGR0LCB0cnVlKTtcbiAgICB9XG4gICAgdGhpcy5wYXVzZWQgPSB3YXNQYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0U2Vjb25kczogbnVtYmVyLCBpZ25vcmVTcGVlZCA9IGZhbHNlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcbiAgICBjb25zdCBjbGFtcGVkRHQgPSBNYXRoLm1pbihkdFNlY29uZHMsIDAuMjUpO1xuICAgIGNvbnN0IG11bHQgPSBpZ25vcmVTcGVlZCA/IDEgOiB0aGlzLnNwZWVkO1xuICAgIGNvbnN0IGVmZkR0ID0gY2xhbXBlZER0ICogbXVsdDtcblxuICAgIC8vIDEuIEFkdmFuY2UgYWN0aXZlIHNoaXAgdm95YWdlc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnZveWFnZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHYgPSB0aGlzLnZveWFnZXNbaV07XG4gICAgICB2LnByb2dyZXNzICs9IGVmZkR0IC8gdi5kdXJhdGlvblNlYztcbiAgICAgIGlmICh2LnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgdGhpcy52b3lhZ2VzLnNwbGljZShpLCAxKTtcbiAgICAgICAgdGhpcy5yZXNvbHZlQXJyaXZhbCh2KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBBZHZhbmNlIGhpc3RvcmljYWwgdGltZWxpbmUgKH4xLjggeWVhcnMgcGVyIHJlYWwgc2Vjb25kIGF0IDF4KVxuICAgIGNvbnN0IHByZXZZZWFyID0gdGhpcy55ZWFyO1xuICAgIHRoaXMueWVhckZsb2F0ICs9IGVmZkR0ICogMS44O1xuICAgIHRoaXMueWVhciA9IE1hdGguZmxvb3IodGhpcy55ZWFyRmxvYXQpO1xuXG4gICAgaWYgKHRoaXMueWVhciA+IHByZXZZZWFyKSB7XG4gICAgICBjb25zdCB5ZWFyc1Bhc3NlZCA9IHRoaXMueWVhciAtIHByZXZZZWFyO1xuICAgICAgZm9yIChsZXQgeSA9IDE7IHkgPD0geWVhcnNQYXNzZWQ7IHkrKykge1xuICAgICAgICB0aGlzLnRpY2tZZWFyKHByZXZZZWFyICsgeSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHByaXZhdGUgdGlja1llYXIoY3VycmVudFllYXI6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIFBhc3NpdmUgdHJlYXN1cnkgaW5jb21lIGZyb20gYWN0aXZlIHRyYWRlIHdlYlxuICAgIGNvbnN0IGJhc2VJbmNvbWUgPSAyLjUgKyB0aGlzLnRyYW5zZmVyc0NvbXBsZXRlZCAqIDAuNjU7XG4gICAgdGhpcy5jb2lucyA9IE1hdGgubWluKDk5OSwgdGhpcy5jb2lucyArIGJhc2VJbmNvbWUpO1xuXG4gICAgLy8gVXBkYXRlIGVhY2ggcmVnaW9uJ3MgZGVtb2dyYXBoaWNzICYgZWNvbG9neVxuICAgIGZvciAoY29uc3QgaWQgb2YgUkVHSU9OX09SREVSKSB7XG4gICAgICBjb25zdCByID0gdGhpcy5yZWdpb25zW2lkXTtcbiAgICAgIGNvbnN0IGNmZyA9IFJFR0lPTlNbaWRdO1xuXG4gICAgICAvLyBOYXR1cmFsIGNhbG9yaWMvZWNvIGRyaWZ0XG4gICAgICBjb25zdCBoYXNOZXdXb3JsZFN0YXBsZSA9IHIuc3BlY2llcy5pbmNsdWRlcygncG90YXRvJykgfHwgci5zcGVjaWVzLmluY2x1ZGVzKCdtYWl6ZScpO1xuICAgICAgaWYgKGNmZy5oZW1pc3BoZXJlID09PSAnZWFzdGVybicgJiYgIWhhc05ld1dvcmxkU3RhcGxlICYmIGN1cnJlbnRZZWFyICUgMTggPT09IDApIHtcbiAgICAgICAgLy8gUGVyaW9kaWMgcHJlLXBvdGF0byBncmFpbiBoYXJ2ZXN0IGRpcFxuICAgICAgICByLmNhbG9yaWVzID0gTWF0aC5tYXgoNDQsIHIuY2Fsb3JpZXMgLSAzKTtcbiAgICAgIH1cblxuICAgICAgLy8gR3Jvd3RoIHJhdGUgZHJpdmVuIGJ5IGNhbG9yaWVzICYgZWNvSGVhbHRoXG4gICAgICBsZXQgZ3Jvd3RoUmF0ZSA9ICgoci5jYWxvcmllcyAtIDU4KSAqIDAuMDAwMTgpICsgKChyLmVjb0hlYWx0aCAtIDU1KSAqIDAuMDAwMDUpO1xuXG4gICAgICAvLyBBY3RpdmUgZXBpZGVtaWMgY29sbGFwc2UgaW4gV2VzdGVybiBIZW1pc3BoZXJlXG4gICAgICBpZiAoci5wYXRob2dlblNldmVyaXR5ID4gMC4wMSkge1xuICAgICAgICBjb25zdCBtb3J0YWxpdHkgPSByLnBhdGhvZ2VuU2V2ZXJpdHkgKiAwLjAzNjtcbiAgICAgICAgZ3Jvd3RoUmF0ZSAtPSBtb3J0YWxpdHk7XG4gICAgICAgIHIuY2Fsb3JpZXMgPSBNYXRoLm1heCgzMCwgci5jYWxvcmllcyAtIHIucGF0aG9nZW5TZXZlcml0eSAqIDAuNyk7XG4gICAgICAgIC8vIEVwaWRlbWljIHdhdmUgZ3JhZHVhbGx5IHN1YnNpZGVzIG92ZXIgfjI1LTM1IHllYXJzIGFzIGltbXVuaXR5IGRldmVsb3BzXG4gICAgICAgIHIucGF0aG9nZW5TZXZlcml0eSA9IE1hdGgubWF4KDAsIHIucGF0aG9nZW5TZXZlcml0eSAtIDAuMDI2KTtcbiAgICAgIH1cblxuICAgICAgLy8gRm9yY2VkLWxhYm9yIHBsYW50YXRpb24gc2hpZnQgZHJhaW5zIFdlc3QvQ2VudHJhbCBBZnJpY2EgcG9wdWxhdGlvblxuICAgICAgaWYgKGlkID09PSAnYWZyaWNhJyAmJiB0aGlzLnJlZ2lvbnMuY2FyaWJfYnJhemlsLnBsYW50YXRpb25TaGlmdCkge1xuICAgICAgICBncm93dGhSYXRlIC09IDAuMDAzODtcbiAgICAgIH1cblxuICAgICAgY29uc3QgbWluUG9wID0gci5pbml0aWFsUG9wdWxhdGlvbk0gKiAwLjE0O1xuICAgICAgY29uc3QgbWF4UG9wID0gci5pbml0aWFsUG9wdWxhdGlvbk0gKiAyLjQ7XG4gICAgICByLnBvcHVsYXRpb25NID0gTWF0aC5tYXgobWluUG9wLCBNYXRoLm1pbihtYXhQb3AsIHIucG9wdWxhdGlvbk0gKiAoMSArIGdyb3d0aFJhdGUpKSk7XG5cbiAgICAgIC8vIEdlbnRsZSBlY29sb2dpY2FsIHJlY292ZXJ5IHRvd2FyZCBlcXVpbGlicml1bVxuICAgICAgY29uc3QgdGFyZ2V0RWNvID0gci5zcGVjaWVzLmluY2x1ZGVzKCdjYXR0bGUnKSAmJiBjZmcuaGVtaXNwaGVyZSA9PT0gJ3dlc3Rlcm4nID8gNzYgOiA4NDtcbiAgICAgIHIuZWNvSGVhbHRoICs9ICh0YXJnZXRFY28gLSByLmVjb0hlYWx0aCkgKiAwLjAyO1xuICAgICAgci5lY29IZWFsdGggPSBNYXRoLm1heCgyNSwgTWF0aC5taW4oMTAwLCByLmVjb0hlYWx0aCkpO1xuICAgIH1cblxuICAgIC8vIFJlY29yZCBoaXN0b3J5IGV2ZXJ5IDQgeWVhcnMgZm9yIGNsZWFuIHNwYXJrbGluZSBjdXJ2ZXNcbiAgICBpZiAoY3VycmVudFllYXIgLSB0aGlzLmxhc3RSZWNvcmRlZFllYXIgPj0gNCkge1xuICAgICAgdGhpcy5sYXN0UmVjb3JkZWRZZWFyID0gY3VycmVudFllYXI7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIFJFR0lPTl9PUkRFUikge1xuICAgICAgICBjb25zdCByID0gdGhpcy5yZWdpb25zW2lkXTtcbiAgICAgICAgci5wb3BIaXN0b3J5LnB1c2goeyB5ZWFyOiBjdXJyZW50WWVhciwgcG9wOiBOdW1iZXIoci5wb3B1bGF0aW9uTS50b0ZpeGVkKDIpKSB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEeW5hbWljIG1hcmtldCBmbHVjdHVhdGlvbiBldmVyeSAxMiB5ZWFyc1xuICAgIGlmIChjdXJyZW50WWVhciAtIHRoaXMubGFzdE1hcmtldEZsdWN0WWVhciA+PSAxMikge1xuICAgICAgdGhpcy5sYXN0TWFya2V0Rmx1Y3RZZWFyID0gY3VycmVudFllYXI7XG4gICAgICB0aGlzLnVwZGF0ZU1hcmtldEZsdWN0dWF0aW9ucyhjdXJyZW50WWVhcik7XG4gICAgfVxuXG4gICAgLy8gRW5kIG9mIGV4cGVkaXRpb24gY2hlY2sgYXQgMTcwMCBpbiBleHBlZGl0aW9uIG1vZGVcbiAgICBpZiAodGhpcy5tb2RlID09PSAnZXhwZWRpdGlvbicgJiYgIXRoaXMuZXhwZWRpdGlvbkVuZGVkICYmIGN1cnJlbnRZZWFyID49IEVORF9ZRUFSKSB7XG4gICAgICB0aGlzLmV4cGVkaXRpb25FbmRlZCA9IHRydWU7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ2V2ZW50Jywge1xuICAgICAgICB0eXBlOiAnZXhwZWRpdGlvbl9lbmQnLFxuICAgICAgICB0aXRsZTogJzE3MDA6IEV4cGVkaXRpb24gQ29tcGxldGUnLFxuICAgICAgICBkZXRhaWw6ICdSZXZpZXcgeW91ciBoZW1pc3BoZXJpYyBCaW8tTGVkZ2VyIFJlcG9ydCB0byBzZWUgaG93IGJpb2xvZ2ljYWwgZXhjaGFuZ2UgcmVzaGFwZWQgdGhlIHdvcmxkLicsXG4gICAgICAgIHRvbmU6ICdtaWxlc3RvbmUnXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU1hcmtldEZsdWN0dWF0aW9ucyhjdXJyZW50WWVhcjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgbGFiZWxzID0gWydIaWdoIERlbWFuZCcsICdTdGVhZHkgVHJhZGUnLCAnU3VycGx1cyBIYXJ2ZXN0JywgJ0Jvb21pbmcgTWFya2V0J107XG4gICAgY29uc3QgaWR4ID0gTWF0aC5mbG9vcigoY3VycmVudFllYXIgLSBTVEFSVF9ZRUFSKSAvIDEyKSAlIFJFR0lPTl9PUkRFUi5sZW5ndGg7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBSRUdJT05fT1JERVIubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLnJlZ2lvbnNbUkVHSU9OX09SREVSW2ldXTtcbiAgICAgIGlmIChpID09PSBpZHgpIHtcbiAgICAgICAgci5tYXJrZXREZW1hbmQgPSAxLjM1O1xuICAgICAgICByLm1hcmtldExhYmVsID0gbGFiZWxzWyhpZHggKyAzKSAlIGxhYmVscy5sZW5ndGhdO1xuICAgICAgfSBlbHNlIGlmICgoaSArIDIpICUgUkVHSU9OX09SREVSLmxlbmd0aCA9PT0gaWR4KSB7XG4gICAgICAgIHIubWFya2V0RGVtYW5kID0gMC44NTtcbiAgICAgICAgci5tYXJrZXRMYWJlbCA9ICdTdXJwbHVzIEhhcnZlc3QnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgci5tYXJrZXREZW1hbmQgPSAxLjA1O1xuICAgICAgICByLm1hcmtldExhYmVsID0gJ1N0ZWFkeSBUcmFkZSc7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZXNvbHZlQXJyaXZhbCh2OiBBY3RpdmVWb3lhZ2UpOiB2b2lkIHtcbiAgICBjb25zdCBkZXN0ID0gdGhpcy5yZWdpb25zW3YudG9dO1xuICAgIGNvbnN0IGRlc3RDZmcgPSBSRUdJT05TW3YudG9dO1xuICAgIGNvbnN0IGZyb21DZmcgPSBSRUdJT05TW3YuZnJvbV07XG4gICAgY29uc3QgY2FyZ29DZmcgPSBDQVJHT0VTW3YuY2FyZ29dO1xuXG4gICAgY29uc3QgaXNOZXdUb1JlZ2lvbiA9ICFkZXN0LnNwZWNpZXMuaW5jbHVkZXModi5jYXJnbyk7XG4gICAgaWYgKGlzTmV3VG9SZWdpb24gJiYgdi5jYXJnbyAhPT0gJ3BhdGhvZ2VuJykge1xuICAgICAgZGVzdC5zcGVjaWVzLnB1c2godi5jYXJnbyk7XG4gICAgfVxuXG4gICAgdGhpcy50cmFuc2ZlcnNDb21wbGV0ZWQgKz0gMTtcbiAgICBsZXQgcmV3YXJkQ29pbnMgPSBNYXRoLnJvdW5kKDIyICogZGVzdC5tYXJrZXREZW1hbmQpO1xuICAgIGxldCB0b25lOiAncG9zaXRpdmUnIHwgJ2FsZXJ0JyB8ICduZXV0cmFsJyA9ICdwb3NpdGl2ZSc7XG4gICAgbGV0IHRpdGxlID0gYCR7Y2FyZ29DZmcubmFtZX0gUmVhY2ggJHtkZXN0Q2ZnLnNob3J0TmFtZX1gO1xuICAgIGxldCBkZXRhaWwgPSBjYXJnb0NmZy5oaXN0b3JpY2FsTm90ZTtcbiAgICBsZXQgdHJpZ2dlcmVkUGF0aG9nZW4gPSBmYWxzZTtcblxuICAgIC8vIEhpc3RvcmljYWwgZmVlZGJhY2sgbG9vcHNcbiAgICBpZiAodi5jYXJnbyA9PT0gJ3BvdGF0bycgJiYgZGVzdENmZy5oZW1pc3BoZXJlID09PSAnZWFzdGVybicpIHtcbiAgICAgIGRlc3QuY2Fsb3JpZXMgPSBNYXRoLm1pbigxNDUsIGRlc3QuY2Fsb3JpZXMgKyAoaXNOZXdUb1JlZ2lvbiA/IDM0IDogMTApKTtcbiAgICAgIGRlc3QuZWNvSGVhbHRoID0gTWF0aC5taW4oMTAwLCBkZXN0LmVjb0hlYWx0aCArIDgpO1xuICAgICAgcmV3YXJkQ29pbnMgKz0gMTY7XG4gICAgICB0aGlzLnNjb3JlICs9IGlzTmV3VG9SZWdpb24gPyAxNDAgOiA0MDtcbiAgICAgIHRpdGxlID0gYFBvdGF0b2VzIFN0YWJpbGl6ZSAke2Rlc3RDZmcuc2hvcnROYW1lfSBIYXJ2ZXN0cyFgO1xuICAgICAgZGV0YWlsID0gYENhbG9yaWUtZGVuc2UgQW5kZWFuIHBvdGF0b2VzIHRocml2ZSBpbiAke2Rlc3RDZmcubmFtZX0sIG11bHRpcGx5aW5nIGZvb2Qgb3V0cHV0IGFuZCBhY2NlbGVyYXRpbmcgcG9wdWxhdGlvbiBncm93dGguYDtcbiAgICAgIHRoaXMuY29tcGxldGVNaWxlc3RvbmUoJ2NhbG9yaWNfcmV2Jyk7XG4gICAgfSBlbHNlIGlmICh2LmNhcmdvID09PSAnbWFpemUnICYmIGRlc3RDZmcuaGVtaXNwaGVyZSA9PT0gJ2Vhc3Rlcm4nKSB7XG4gICAgICBkZXN0LmNhbG9yaWVzID0gTWF0aC5taW4oMTQ1LCBkZXN0LmNhbG9yaWVzICsgKGlzTmV3VG9SZWdpb24gPyAzMCA6IDkpKTtcbiAgICAgIGRlc3QuZWNvSGVhbHRoID0gTWF0aC5taW4oMTAwLCBkZXN0LmVjb0hlYWx0aCArIDUpO1xuICAgICAgcmV3YXJkQ29pbnMgKz0gMTQ7XG4gICAgICB0aGlzLnNjb3JlICs9IGlzTmV3VG9SZWdpb24gPyAxMzAgOiAzNTtcbiAgICAgIHRpdGxlID0gYE1haXplIEV4cGFuZHMgJHtkZXN0Q2ZnLnNob3J0TmFtZX0gRm9vZCBTdXBwbHkhYDtcbiAgICAgIGRldGFpbCA9IGBIYXJkeSBNZXNvYW1lcmljYW4gbWFpemUgYWRhcHRzIHRvIGRpdmVyc2Ugc29pbHMgaW4gJHtkZXN0Q2ZnLm5hbWV9LCBib29zdGluZyBjYWxvcmljIHN1cnBsdXMgYW5kIGRlbW9ncmFwaGljIHJlc2lsaWVuY2UuYDtcbiAgICAgIHRoaXMuY29tcGxldGVNaWxlc3RvbmUoJ2NhbG9yaWNfcmV2Jyk7XG4gICAgfSBlbHNlIGlmICh2LmNhcmdvID09PSAnaG9yc2UnICYmIGRlc3RDZmcuaGVtaXNwaGVyZSA9PT0gJ3dlc3Rlcm4nKSB7XG4gICAgICBkZXN0Lm1vYmlsaXR5ID0gTWF0aC5taW4oMTAwLCBkZXN0Lm1vYmlsaXR5ICsgKGlzTmV3VG9SZWdpb24gPyA0MiA6IDEyKSk7XG4gICAgICBkZXN0LmNhbG9yaWVzID0gTWF0aC5taW4oMTQ1LCBkZXN0LmNhbG9yaWVzICsgKGlzTmV3VG9SZWdpb24gPyAyMCA6IDYpKTtcbiAgICAgIHJld2FyZENvaW5zICs9IDE4O1xuICAgICAgdGhpcy5zY29yZSArPSBpc05ld1RvUmVnaW9uID8gMTUwIDogNDA7XG4gICAgICB0aXRsZSA9XG4gICAgICAgIHYudG8gPT09ICdwbGFpbnMnXG4gICAgICAgICAgPyAnSG9yc2VzIFRyYW5zZm9ybSBOb3J0aCBBbWVyaWNhbiBQbGFpbnMhJ1xuICAgICAgICAgIDogYEhvcnNlcyBCb29zdCAke2Rlc3RDZmcuc2hvcnROYW1lfSBNb2JpbGl0eSFgO1xuICAgICAgZGV0YWlsID1cbiAgICAgICAgdi50byA9PT0gJ3BsYWlucydcbiAgICAgICAgICA/ICdJYmVyaWFuIGhvcnNlcyByZXZvbHV0aW9uaXplIFBsYWlucyBiaXNvbiBodW50aW5nLCBzZWFzb25hbCB0cmF2ZWwsIGFuZCBsb25nLWRpc3RhbmNlIEluZGlnZW5vdXMgdHJhZGUgbmV0d29ya3MuJ1xuICAgICAgICAgIDogYE1vdW50ZWQgdHJhbnNwb3J0IGFuZCBkcmFmdCBwb3dlciBleHBhbmQgb3ZlcmxhbmQgdHJhZGUgYWNyb3NzICR7ZGVzdENmZy5uYW1lfS5gO1xuICAgICAgaWYgKHYudG8gPT09ICdwbGFpbnMnKSB7XG4gICAgICAgIHRoaXMuY29tcGxldGVNaWxlc3RvbmUoJ21vdW50ZWRfcGxhaW5zJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh2LmNhcmdvID09PSAnc3VnYXJjYW5lJyAmJiB2LnRvID09PSAnY2FyaWJfYnJhemlsJykge1xuICAgICAgcmV3YXJkQ29pbnMgKz0gMzg7XG4gICAgICBkZXN0LmVjb0hlYWx0aCA9IE1hdGgubWF4KDM1LCBkZXN0LmVjb0hlYWx0aCAtIDEwKTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gaXNOZXdUb1JlZ2lvbiA/IDE0MCA6IDQ1O1xuICAgICAgdGl0bGUgPSAnU3VnYXJjYW5lIFBsYW50YXRpb25zIEJvb20gaW4gQ2FyaWJiZWFuICYgQnJhemlsJztcbiAgICAgIGlmIChkZXN0LnBhdGhvZ2VuRXhwb3NlZCB8fCB0aGlzLnJlZ2lvbnMubWVzb19hbmRlcy5wYXRob2dlbkV4cG9zZWQpIHtcbiAgICAgICAgZGVzdC5wbGFudGF0aW9uU2hpZnQgPSB0cnVlO1xuICAgICAgICB0b25lID0gJ2FsZXJ0JztcbiAgICAgICAgZGV0YWlsID1cbiAgICAgICAgICAnSGlnaCBFdXJvcGVhbiBzdWdhciBkZW1hbmQgY29tYmluZWQgd2l0aCBJbmRpZ2Vub3VzIGRlbW9ncmFwaGljIGNvbGxhcHNlIHRyaWdnZXJzIGZvcmNlZC1sYWJvciBwbGFudGF0aW9uIGV4cGFuc2lvbiBhbmQgdGhlIHRyYW5zYXRsYW50aWMgc2xhdmUgdHJhZGUgZnJvbSBXZXN0ICYgQ2VudHJhbCBBZnJpY2EuJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGRlc3QucGxhbnRhdGlvblNoaWZ0ID0gdHJ1ZTtcbiAgICAgICAgZGV0YWlsID1cbiAgICAgICAgICAnVHJvcGljYWwgc29pbHMgeWllbGQgbHVjcmF0aXZlIHN1Z2FyY2FuZSBleHBvcnRzXHUyMDE0d2FybmluZzogaW50ZW5zaXZlIG1vbm9jdWx0dXJlIHN0cmFpbnMgbG9jYWwgZWNvbG9neSBhbmQgZHJpdmVzIGxhYm9yIGRlbWFuZC4nO1xuICAgICAgfVxuICAgICAgdGhpcy5jb21wbGV0ZU1pbGVzdG9uZSgncGxhbnRhdGlvbl9sb29wJyk7XG4gICAgfSBlbHNlIGlmICh2LmNhcmdvID09PSAnY2FjYW8nICYmIGRlc3RDZmcuaGVtaXNwaGVyZSA9PT0gJ2Vhc3Rlcm4nKSB7XG4gICAgICByZXdhcmRDb2lucyArPSAzNDtcbiAgICAgIHRoaXMuc2NvcmUgKz0gaXNOZXdUb1JlZ2lvbiA/IDExMCA6IDM1O1xuICAgICAgdGl0bGUgPSBgQ2FjYW8gTHV4dXJ5IE1hcmtldCBCb29tcyBpbiAke2Rlc3RDZmcuc2hvcnROYW1lfWA7XG4gICAgICBkZXRhaWwgPSBgTWVzb2FtZXJpY2FuIGNhY2FvIGJlY29tZXMgYSBwcml6ZWQgdHJhZGUgY29tbW9kaXR5IGFjcm9zcyAke2Rlc3RDZmcubmFtZX0sIGVucmljaGluZyBBdGxhbnRpYyBwb3J0cy5gO1xuICAgIH0gZWxzZSBpZiAodi5jYXJnbyA9PT0gJ2NhdHRsZScgfHwgdi5jYXJnbyA9PT0gJ3BpZycpIHtcbiAgICAgIGRlc3QuY2Fsb3JpZXMgPSBNYXRoLm1pbigxNDUsIGRlc3QuY2Fsb3JpZXMgKyAoaXNOZXdUb1JlZ2lvbiA/IDIyIDogNykpO1xuICAgICAgaWYgKGRlc3RDZmcuaGVtaXNwaGVyZSA9PT0gJ3dlc3Rlcm4nKSB7XG4gICAgICAgIGRlc3QuZWNvSGVhbHRoID0gTWF0aC5tYXgoMzUsIGRlc3QuZWNvSGVhbHRoIC0gOCk7XG4gICAgICB9XG4gICAgICByZXdhcmRDb2lucyArPSAxMjtcbiAgICAgIHRoaXMuc2NvcmUgKz0gaXNOZXdUb1JlZ2lvbiA/IDk1IDogMzA7XG4gICAgICBkZXRhaWwgPSBgJHtjYXJnb0NmZy5uYW1lfSBtdWx0aXBseSByYXBpZGx5IGluICR7ZGVzdENmZy5uYW1lfSwgYWRkaW5nIG1lYXQgYW5kIGhpZGVzIHdoaWxlIGdyYXppbmcgcmVzaGFwZXMgbmF0aXZlIGVjb3N5c3RlbXMuYDtcbiAgICB9IGVsc2UgaWYgKHYuY2FyZ28gPT09ICd3aGVhdCcpIHtcbiAgICAgIGRlc3QuY2Fsb3JpZXMgPSBNYXRoLm1pbigxNDUsIGRlc3QuY2Fsb3JpZXMgKyAoaXNOZXdUb1JlZ2lvbiA/IDE4IDogNikpO1xuICAgICAgcmV3YXJkQ29pbnMgKz0gMTA7XG4gICAgICB0aGlzLnNjb3JlICs9IGlzTmV3VG9SZWdpb24gPyA5MCA6IDI1O1xuICAgIH0gZWxzZSBpZiAodi5jYXJnbyA9PT0gJ3BhdGhvZ2VuJykge1xuICAgICAgcmV3YXJkQ29pbnMgPSAwO1xuICAgIH1cblxuICAgIC8vIFBhdGhvZ2VuIHRyYW5zbWlzc2lvbiAmIGRlbW9ncmFwaGljIGNvbGxhcHNlIGZlZWRiYWNrIGxvb3BcbiAgICBpZiAodi5oYXNIaXRjaGhpa2VyUGF0aG9nZW4gJiYgZGVzdENmZy5oZW1pc3BoZXJlID09PSAnd2VzdGVybicpIHtcbiAgICAgIHRyaWdnZXJlZFBhdGhvZ2VuID0gdHJ1ZTtcbiAgICAgIGlmICghZGVzdC5wYXRob2dlbkV4cG9zZWQpIHtcbiAgICAgICAgZGVzdC5wYXRob2dlbkV4cG9zZWQgPSB0cnVlO1xuICAgICAgICBkZXN0LnBhdGhvZ2VuU2V2ZXJpdHkgPSAxLjA7XG4gICAgICAgIGRlc3QuY2Fsb3JpZXMgPSBNYXRoLm1heCgzNiwgZGVzdC5jYWxvcmllcyAtIDE4KTtcbiAgICAgICAgdGhpcy5zY29yZSArPSAxMjA7IC8vIEhpc3RvcmljYWwgZG9jdW1lbnRhdGlvbiBjcmVkaXRcbiAgICAgICAgdG9uZSA9ICdhbGVydCc7XG4gICAgICAgIGNvbnN0IHBhdGhvZ2VuVGl0bGUgPVxuICAgICAgICAgIHYuY2FyZ28gPT09ICdwYXRob2dlbidcbiAgICAgICAgICAgID8gYFNtYWxscG94IFN0cmlrZXMgJHtkZXN0Q2ZnLnNob3J0TmFtZX1gXG4gICAgICAgICAgICA6IGBQYXRob2dlbiBIaXRjaGhpa2VzIHRvICR7ZGVzdENmZy5zaG9ydE5hbWV9IWA7XG4gICAgICAgIGNvbnN0IHBhdGhvZ2VuRGV0YWlsID0gYEltbXVub2xvZ2ljYWxseSBpc29sYXRlZCBJbmRpZ2Vub3VzIGNvbW11bml0aWVzIGluICR7ZGVzdENmZy5uYW1lfSBmYWNlIGRldmFzdGF0aW5nIE9sZCBXb3JsZCBkaXNlYXNlIG91dGJyZWFrc1x1MjAxNHN0ZWVwbHkgcmVkdWNpbmcgcG9wdWxhdGlvbiBhbmQgZmFybSBsYWJvci5gO1xuICAgICAgICB0aGlzLmFkZEVudHJ5KHRoaXMueWVhciwgcGF0aG9nZW5UaXRsZSwgcGF0aG9nZW5EZXRhaWwsICdhbGVydCcsIHYudG8pO1xuICAgICAgICB0aGlzLmVtaXQoJ2V2ZW50Jywge1xuICAgICAgICAgIHR5cGU6ICdlcGlkZW1pYycsXG4gICAgICAgICAgdGl0bGU6IHBhdGhvZ2VuVGl0bGUsXG4gICAgICAgICAgZGV0YWlsOiBwYXRob2dlbkRldGFpbCxcbiAgICAgICAgICB0b25lOiAnYWxlcnQnLFxuICAgICAgICAgIHJlZ2lvbklkOiB2LnRvLFxuICAgICAgICAgIGNhcmdvSWQ6ICdwYXRob2dlbidcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuY29tcGxldGVNaWxlc3RvbmUoJ2VwaWRlbWljX3JlY29yZCcpO1xuICAgICAgfSBlbHNlIGlmICh2LmNhcmdvID09PSAncGF0aG9nZW4nKSB7XG4gICAgICAgIGRlc3QucGF0aG9nZW5TZXZlcml0eSA9IE1hdGgubWluKDEuMCwgZGVzdC5wYXRob2dlblNldmVyaXR5ICsgMC40KTtcbiAgICAgICAgdG9uZSA9ICdhbGVydCc7XG4gICAgICAgIHRoaXMuYWRkRW50cnkoXG4gICAgICAgICAgdGhpcy55ZWFyLFxuICAgICAgICAgIGBTZWNvbmRhcnkgT3V0YnJlYWsgaW4gJHtkZXN0Q2ZnLnNob3J0TmFtZX1gLFxuICAgICAgICAgIGBSZWN1cnJlbnQgT2xkIFdvcmxkIGVwaWRlbWljcyBjb250aW51ZSB0byBzbG93IGRlbW9ncmFwaGljIHJlY292ZXJ5IGluICR7ZGVzdENmZy5uYW1lfS5gLFxuICAgICAgICAgICdhbGVydCcsXG4gICAgICAgICAgdi50b1xuICAgICAgICApO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodi5jYXJnbyA9PT0gJ3BhdGhvZ2VuJyAmJiBkZXN0Q2ZnLmhlbWlzcGhlcmUgPT09ICdlYXN0ZXJuJykge1xuICAgICAgdG9uZSA9ICduZXV0cmFsJztcbiAgICAgIHRpdGxlID0gYEVuZGVtaWMgSW1tdW5pdHkgaW4gJHtkZXN0Q2ZnLnNob3J0TmFtZX1gO1xuICAgICAgZGV0YWlsID0gYCR7ZGVzdENmZy5uYW1lfSBwb3B1bGF0aW9ucyBhbHJlYWR5IGNhcnJpZWQgcGFydGlhbCBpbW11bml0eSB0byBPbGQgV29ybGQgbGl2ZXN0b2NrLWJvcm5lIGRpc2Vhc2VzLCBwcmV2ZW50aW5nIG1hc3MgY29sbGFwc2UuYDtcbiAgICB9XG5cbiAgICB0aGlzLmNvaW5zID0gTWF0aC5taW4oOTk5LCB0aGlzLmNvaW5zICsgcmV3YXJkQ29pbnMpO1xuXG4gICAgaWYgKHYuY2FyZ28gIT09ICdwYXRob2dlbicgfHwgZGVzdENmZy5oZW1pc3BoZXJlID09PSAnZWFzdGVybicpIHtcbiAgICAgIHRoaXMuYWRkRW50cnkodGhpcy55ZWFyLCB0aXRsZSwgZGV0YWlsLCB0b25lLCB2LnRvKTtcbiAgICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7XG4gICAgICAgIHR5cGU6ICd2b3lhZ2VfYXJyaXZlZCcsXG4gICAgICAgIHRpdGxlLFxuICAgICAgICBkZXRhaWwsXG4gICAgICAgIHRvbmUsXG4gICAgICAgIHJlZ2lvbklkOiB2LnRvLFxuICAgICAgICBjYXJnb0lkOiB2LmNhcmdvXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy50cmFuc2ZlcnNDb21wbGV0ZWQgPj0gNikge1xuICAgICAgdGhpcy5jb21wbGV0ZU1pbGVzdG9uZSgnZ2xvYmFsX3dlYicpO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGlmIGFsbCA1IG1pbGVzdG9uZXMgY29tcGxldGVkIGluIGV4cGVkaXRpb24gbW9kZVxuICAgIGlmIChcbiAgICAgIHRoaXMubW9kZSA9PT0gJ2V4cGVkaXRpb24nICYmXG4gICAgICAhdGhpcy5leHBlZGl0aW9uRW5kZWQgJiZcbiAgICAgIHRoaXMubWlsZXN0b25lcy5ldmVyeSgobSkgPT4gbS5jb21wbGV0ZWQpXG4gICAgKSB7XG4gICAgICB0aGlzLmV4cGVkaXRpb25FbmRlZCA9IHRydWU7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICB0aGlzLnNjb3JlICs9IDI1MDtcbiAgICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7XG4gICAgICAgIHR5cGU6ICdleHBlZGl0aW9uX2VuZCcsXG4gICAgICAgIHRpdGxlOiAnQWxsIDUgSGlzdG9yaWNhbCBNaWxlc3RvbmVzIENoYXJ0ZWQhJyxcbiAgICAgICAgZGV0YWlsOiAnWW91ciBCaW8tTGVkZ2VyIGNhcHR1cmVzIHRoZSBjb3JlIGJpb2xvZ2ljYWwsIGVjb2xvZ2ljYWwsIGFuZCBkZW1vZ3JhcGhpYyBsb29wcyBvZiB0aGUgQ29sdW1iaWFuIEV4Y2hhbmdlLicsXG4gICAgICAgIHRvbmU6ICdtaWxlc3RvbmUnXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3ZveWFnZV9hcnJpdmVkJywgdiwgdHJpZ2dlcmVkUGF0aG9nZW4pO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlTWlsZXN0b25lKGlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBtID0gdGhpcy5taWxlc3RvbmVzLmZpbmQoKGl0ZW0pID0+IGl0ZW0uaWQgPT09IGlkKTtcbiAgICBpZiAoIW0gfHwgbS5jb21wbGV0ZWQpIHJldHVybjtcbiAgICBtLmNvbXBsZXRlZCA9IHRydWU7XG4gICAgbS5jb21wbGV0ZWRZZWFyID0gdGhpcy55ZWFyO1xuICAgIHRoaXMuc2NvcmUgKz0gMTUwO1xuICAgIHRoaXMuY29pbnMgPSBNYXRoLm1pbig5OTksIHRoaXMuY29pbnMgKyAzNSk7XG4gICAgdGhpcy5hZGRFbnRyeSh0aGlzLnllYXIsIGBNaWxlc3RvbmU6ICR7bS50aXRsZX1gLCBtLmRlc2NyaXB0aW9uLCAncG9zaXRpdmUnKTtcbiAgICB0aGlzLmVtaXQoJ2V2ZW50Jywge1xuICAgICAgdHlwZTogJ21pbGVzdG9uZScsXG4gICAgICB0aXRsZTogYE1pbGVzdG9uZSBVbmxvY2tlZDogJHttLnRpdGxlfWAsXG4gICAgICBkZXRhaWw6IGAke20uZGVzY3JpcHRpb259ICgrMzUgVHJlYXN1cnkpYCxcbiAgICAgIHRvbmU6ICdtaWxlc3RvbmUnXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFkZEVudHJ5KFxuICAgIHllYXI6IG51bWJlcixcbiAgICB0aXRsZTogc3RyaW5nLFxuICAgIGRldGFpbDogc3RyaW5nLFxuICAgIHRvbmU6ICdwb3NpdGl2ZScgfCAnYWxlcnQnIHwgJ25ldXRyYWwnLFxuICAgIHJlZ2lvbklkPzogUmVnaW9uSWRcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5sZWRnZXIudW5zaGlmdCh7XG4gICAgICBpZDogYGVfJHt0aGlzLm5leHRFbnRyeUlkKyt9YCxcbiAgICAgIHllYXIsXG4gICAgICB0aXRsZSxcbiAgICAgIGRldGFpbCxcbiAgICAgIHRvbmUsXG4gICAgICByZWdpb25JZFxuICAgIH0pO1xuICAgIGlmICh0aGlzLmxlZGdlci5sZW5ndGggPiA0MCkge1xuICAgICAgdGhpcy5sZWRnZXIubGVuZ3RoID0gNDA7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldE5leHRNaWxlc3RvbmUoKTogTWlsZXN0b25lIHwgdW5kZWZpbmVkIHtcbiAgICByZXR1cm4gdGhpcy5taWxlc3RvbmVzLmZpbmQoKG0pID0+ICFtLmNvbXBsZXRlZCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0TWlsZXN0b25lc0NvbXBsZXRlZENvdW50KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMubWlsZXN0b25lcy5maWx0ZXIoKG0pID0+IG0uY29tcGxldGVkKS5sZW5ndGg7XG4gIH1cblxuICBwdWJsaWMgZ2V0SGVtaXNwaGVyZVRvdGFscygpOiB7IHdlc3Rlcm5NOiBudW1iZXI7IGVhc3Rlcm5NOiBudW1iZXIgfSB7XG4gICAgbGV0IHdlc3Rlcm5NID0gMDtcbiAgICBsZXQgZWFzdGVybk0gPSAwO1xuICAgIGZvciAoY29uc3QgaWQgb2YgUkVHSU9OX09SREVSKSB7XG4gICAgICBpZiAoUkVHSU9OU1tpZF0uaGVtaXNwaGVyZSA9PT0gJ3dlc3Rlcm4nKSB3ZXN0ZXJuTSArPSB0aGlzLnJlZ2lvbnNbaWRdLnBvcHVsYXRpb25NO1xuICAgICAgZWxzZSBlYXN0ZXJuTSArPSB0aGlzLnJlZ2lvbnNbaWRdLnBvcHVsYXRpb25NO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgd2VzdGVybk06IE51bWJlcih3ZXN0ZXJuTS50b0ZpeGVkKDEpKSxcbiAgICAgIGVhc3Rlcm5NOiBOdW1iZXIoZWFzdGVybk0udG9GaXhlZCgxKSlcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ0FSR09FUywgUkVHSU9OX09SREVSLCBSRUdJT05TIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IFNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQXVkaW9Db250cm9sbGVyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBDYXJnb0lkLCBHYW1lTW9kZSwgUmVnaW9uSWQsIFNpbUV2ZW50IH0gZnJvbSAnLi90eXBlcyc7XG5cbnR5cGUgRHJhd2VyVGFiID0gJ2RlbW9ncmFwaGljcycgfCAnY2hyb25pY2xlJyB8ICdtaWxlc3RvbmVzJztcblxuZXhwb3J0IGNsYXNzIFVJQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBTaW11bGF0aW9uO1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb0NvbnRyb2xsZXI7XG4gIHByaXZhdGUgYWN0aXZlVGFiOiBEcmF3ZXJUYWIgPSAnZGVtb2dyYXBoaWNzJztcbiAgcHJpdmF0ZSBsZWRnZXJPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdExlZGdlclJlbmRlckF0ID0gMDtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSB1aUxheWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLWxheWVyJykhO1xuICBwcml2YXRlIGh1ZFllYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXllYXInKSE7XG4gIHByaXZhdGUgaHVkQ29pbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvaW5zJykhO1xuICBwcml2YXRlIGh1ZE1pbGVzdG9uZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW1pbGVzdG9uZXMnKSE7XG4gIHByaXZhdGUgb2JqZWN0aXZlVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvYmplY3RpdmUtdGV4dCcpITtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSE7XG4gIHByaXZhdGUgYnRuU3BlZWQxID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZDEnKSE7XG4gIHByaXZhdGUgYnRuU3BlZWQyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZDInKSE7XG4gIHByaXZhdGUgYnRuU3RlcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RlcCcpITtcbiAgcHJpdmF0ZSBidG5MZWRnZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxlZGdlcicpITtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhO1xuICBwcml2YXRlIGRvY2tJbnN0cnVjdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb2NrLWluc3RydWN0aW9uJykhO1xuICBwcml2YXRlIGNhcmdvU3RyaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FyZ28tc3RyaXAnKSE7XG4gIHByaXZhdGUgYnRuUXVhcmFudGluZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcXVhcmFudGluZScpITtcbiAgcHJpdmF0ZSBidG5DYW5jZWxSb3V0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2FuY2VsLXJvdXRlJykhO1xuICBwcml2YXRlIHRvYXN0QXJlYSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1hcmVhJykhO1xuICBwcml2YXRlIGxlZGdlckRyYXdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWRnZXItZHJhd2VyJykhO1xuICBwcml2YXRlIGRyYXdlckJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHJhd2VyLWJvZHknKSE7XG4gIHByaXZhdGUgcmVwb3J0TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwb3J0LW1vZGFsJykhO1xuXG4gIHByaXZhdGUgbGFzdERvY2tTaWduYXR1cmUgPSAnJztcblxuICBjb25zdHJ1Y3RvcihzaW06IFNpbXVsYXRpb24sIGF1ZGlvOiBBdWRpb0NvbnRyb2xsZXIpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhcnQtYnRuJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zdGFydCgnZXhwZWRpdGlvbicpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NhbmRib3gtYnRuJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zdGFydCgnc2FuZGJveCcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgncGFyY2htZW50JywgMC41KTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkMS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgncGFyY2htZW50JywgMC40NSk7XG4gICAgICB0aGlzLnNpbS5zZXRTcGVlZCgxKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3BlZWQyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdwYXJjaG1lbnQnLCAwLjQ1KTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDIpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TdGVwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdwYXJjaG1lbnQnLCAwLjU1KTtcbiAgICAgIHRoaXMuc2ltLnN0ZXBZZWFycyg1KTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTGVkZ2VyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy50b2dnbGVMZWRnZXIoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtbGVkZ2VyJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy50b2dnbGVMZWRnZXIoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS5pbm5lckhUTUwgPSBtdXRlZCA/ICcmIzEyODI2MzsnIDogJyYjMTI4MjY2Oyc7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blF1YXJhbnRpbmUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3BhcmNobWVudCcsIDAuNSk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVRdWFyYW50aW5lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNhbmNlbFJvdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdwYXJjaG1lbnQnLCAwLjQpO1xuICAgICAgdGhpcy5zaW0uc2VsZWN0T3JpZ2luKG51bGwpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLmRyYXdlci10YWInKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHRhYiA9IChlbCBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC50YWIgYXMgRHJhd2VyVGFiO1xuICAgICAgICBpZiAoIXRhYikgcmV0dXJuO1xuICAgICAgICB0aGlzLmFjdGl2ZVRhYiA9IHRhYjtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdwYXJjaG1lbnQnLCAwLjQ1KTtcbiAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLmRyYXdlci10YWInKS5mb3JFYWNoKCh0KSA9PiB0LmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpKTtcbiAgICAgICAgZWwuY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgICAgIHRoaXMucmVuZGVyRHJhd2VyKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMucmVwb3J0TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnN0YXJ0KCdleHBlZGl0aW9uJyk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlLXNhbmRib3gnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnJlcG9ydE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0ubW9kZSA9ICdzYW5kYm94JztcbiAgICAgIHRoaXMuc2ltLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMuc2ltLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5zaW0uZW1pdCgnY2hhbmdlJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignY2hhbmdlJywgKCkgPT4gdGhpcy5yZW5kZXIoKSk7XG4gICAgdGhpcy5zaW0ub24oJ2V2ZW50JywgKGV2KSA9PiB0aGlzLmhhbmRsZVNpbUV2ZW50KGV2KSk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnQobW9kZTogR2FtZU1vZGUpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdiZWxsJywgMC42KTtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnJlcG9ydE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMudWlMYXllci5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICAgIHRoaXMuc2ltLnJlc2V0KG1vZGUpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZUxlZGdlcihmb3JjZT86IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmxlZGdlck9wZW4gPSBmb3JjZSA/PyAhdGhpcy5sZWRnZXJPcGVuO1xuICAgIHRoaXMuYXVkaW8ucGxheSgncGFyY2htZW50JywgMC42KTtcbiAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC50b2dnbGUoJ2xlZGdlci1vcGVuJywgdGhpcy5sZWRnZXJPcGVuKTtcbiAgICBpZiAodGhpcy5sZWRnZXJPcGVuKSB7XG4gICAgICB0aGlzLmxlZGdlckRyYXdlci5jbGFzc0xpc3QuYWRkKCdvcGVuJyk7XG4gICAgICB0aGlzLnJlbmRlckRyYXdlcigpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmxlZGdlckRyYXdlci5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGhhbmRsZVJlZ2lvbkNsaWNrKHJlZ2lvbklkOiBSZWdpb25JZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgLy8gSWYgb3JpZ2luICsgY2FyZ28gYXJlIHNlbGVjdGVkIGFuZCB1c2VyIGNsaWNrcyBhIGRpZmZlcmVudCByZWdpb24sIGRpc3BhdGNoIVxuICAgIGlmICh0aGlzLnNpbS5zZWxlY3RlZE9yaWdpbiAmJiB0aGlzLnNpbS5zZWxlY3RlZENhcmdvICYmIHRoaXMuc2ltLnNlbGVjdGVkT3JpZ2luICE9PSByZWdpb25JZCkge1xuICAgICAgY29uc3Qgb2sgPSB0aGlzLnNpbS5kaXNwYXRjaFJvdXRlKFxuICAgICAgICB0aGlzLnNpbS5zZWxlY3RlZE9yaWdpbixcbiAgICAgICAgcmVnaW9uSWQsXG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdGVkQ2FyZ29cbiAgICAgICk7XG4gICAgICBpZiAob2spIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdiZWxsJywgMC41NSk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc3BsYXNoJywgMC41NSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2FsZXJ0JywgMC40NSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gT3RoZXJ3aXNlIHNlbGVjdCB0aGlzIHJlZ2lvbiBhcyBvcmlnaW5cbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ3BhcmNobWVudCcsIDAuNSk7XG4gICAgdGhpcy5zaW0uc2VsZWN0T3JpZ2luKHJlZ2lvbklkKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlU2ltRXZlbnQoZXY6IFNpbUV2ZW50KTogdm9pZCB7XG4gICAgaWYgKGV2LnR5cGUgPT09ICd2b3lhZ2VfYXJyaXZlZCcpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnc3RhbXAnLCAwLjY1KTtcbiAgICAgIHRoaXMucHVzaFRvYXN0KGV2LnRpdGxlLCBldi5kZXRhaWwsIGV2LnRvbmUpO1xuICAgIH0gZWxzZSBpZiAoZXYudHlwZSA9PT0gJ2VwaWRlbWljJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdhbGVydCcsIDAuNzIpO1xuICAgICAgdGhpcy5wdXNoVG9hc3QoZXYudGl0bGUsIGV2LmRldGFpbCwgJ2FsZXJ0Jyk7XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnbWlsZXN0b25lJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdtaWxlc3RvbmUnLCAwLjc1KTtcbiAgICAgIHRoaXMucHVzaFRvYXN0KGV2LnRpdGxlLCBldi5kZXRhaWwsICdtaWxlc3RvbmUnKTtcbiAgICB9IGVsc2UgaWYgKGV2LnR5cGUgPT09ICdleHBlZGl0aW9uX2VuZCcpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnbWlsZXN0b25lJywgMC44KTtcbiAgICAgIHRoaXMuc2hvd1JlcG9ydE1vZGFsKCk7XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnbWFya2V0X3NoaWZ0Jykge1xuICAgICAgdGhpcy5wdXNoVG9hc3QoZXYudGl0bGUsIGV2LmRldGFpbCwgZXYudG9uZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwdXNoVG9hc3QodGl0bGU6IHN0cmluZywgZGV0YWlsOiBzdHJpbmcsIHRvbmU6IFNpbUV2ZW50Wyd0b25lJ10pOiB2b2lkIHtcbiAgICBjb25zdCBlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGVsLmNsYXNzTmFtZSA9IGB0b2FzdCAke3RvbmUgPT09ICdhbGVydCcgPyAnYWxlcnQnIDogdG9uZSA9PT0gJ21pbGVzdG9uZScgPyAnbWlsZXN0b25lJyA6ICcnfWA7XG4gICAgZWwuaW5uZXJIVE1MID0gYDxzdHJvbmc+JHt0aXRsZX08L3N0cm9uZz48YnIvPjxzcGFuPiR7ZGV0YWlsfTwvc3Bhbj5gO1xuICAgIHRoaXMudG9hc3RBcmVhLmFwcGVuZENoaWxkKGVsKTtcbiAgICB3aGlsZSAodGhpcy50b2FzdEFyZWEuY2hpbGRyZW4ubGVuZ3RoID4gMikge1xuICAgICAgdGhpcy50b2FzdEFyZWEuZmlyc3RFbGVtZW50Q2hpbGQ/LnJlbW92ZSgpO1xuICAgIH1cbiAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBlbC5zdHlsZS50cmFuc2l0aW9uID0gJ29wYWNpdHkgMC4zNXMgZWFzZSc7XG4gICAgICBlbC5zdHlsZS5vcGFjaXR5ID0gJzAnO1xuICAgICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4gZWwucmVtb3ZlKCksIDM2MCk7XG4gICAgfSwgNDQwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcigpOiB2b2lkIHtcbiAgICB0aGlzLmh1ZFllYXIudGV4dENvbnRlbnQgPSBTdHJpbmcodGhpcy5zaW0ueWVhcik7XG4gICAgdGhpcy5odWRDb2lucy50ZXh0Q29udGVudCA9IFN0cmluZyhNYXRoLmZsb29yKHRoaXMuc2ltLmNvaW5zKSk7XG4gICAgdGhpcy5odWRNaWxlc3RvbmVzLnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0uZ2V0TWlsZXN0b25lc0NvbXBsZXRlZENvdW50KCl9LyR7dGhpcy5zaW0ubWlsZXN0b25lcy5sZW5ndGh9YDtcblxuICAgIHRoaXMuYnRuUGF1c2UuaW5uZXJIVE1MID0gdGhpcy5zaW0ucGF1c2VkID8gJyYjOTY1NDsnIDogJyYjOTY0NjsmIzk2NDY7JztcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuc2ltLnBhdXNlZCk7XG4gICAgdGhpcy5idG5TcGVlZDEuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgIXRoaXMuc2ltLnBhdXNlZCAmJiB0aGlzLnNpbS5zcGVlZCA9PT0gMSk7XG4gICAgdGhpcy5idG5TcGVlZDIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgIXRoaXMuc2ltLnBhdXNlZCAmJiB0aGlzLnNpbS5zcGVlZCA9PT0gMik7XG5cbiAgICBjb25zdCBuZXh0TSA9IHRoaXMuc2ltLmdldE5leHRNaWxlc3RvbmUoKTtcbiAgICB0aGlzLm9iamVjdGl2ZVRleHQudGV4dENvbnRlbnQgPSBuZXh0TVxuICAgICAgPyBgJHtuZXh0TS50aXRsZX0gXHUyMDE0ICR7bmV4dE0uZGVzY3JpcHRpb259YFxuICAgICAgOiAnQWxsIG1pbGVzdG9uZXMgY2hhcnRlZCEgQ29udGludWUgbW9kZWxpbmcgdW50aWwgMTcwMC4nO1xuXG4gICAgLy8gUXVhcmFudGluZSBidXR0b24gc3RhdGVcbiAgICB0aGlzLmJ0blF1YXJhbnRpbmUudGV4dENvbnRlbnQgPSB0aGlzLnNpbS5xdWFyYW50aW5lRW5hYmxlZFxuICAgICAgPyAnUXVhcmFudGluZTogT04gKCsxMiknXG4gICAgICA6ICdRdWFyYW50aW5lOiBPRkYnO1xuICAgIHRoaXMuYnRuUXVhcmFudGluZS5jbGFzc0xpc3QudG9nZ2xlKCdvbicsIHRoaXMuc2ltLnF1YXJhbnRpbmVFbmFibGVkKTtcbiAgICB0aGlzLmJ0blF1YXJhbnRpbmUuY2xhc3NMaXN0LnRvZ2dsZSgnb2ZmJywgIXRoaXMuc2ltLnF1YXJhbnRpbmVFbmFibGVkKTtcblxuICAgIHRoaXMucmVuZGVyRGlzcGF0Y2hEb2NrKCk7XG5cbiAgICAvLyBUaHJvdHRsZSBsaXZlIGxlZGdlciBkcmF3ZXIgcmUtcmVuZGVycyB0byB+MyBIeiB3aGlsZSBvcGVuXG4gICAgaWYgKHRoaXMubGVkZ2VyT3BlbiAmJiBwZXJmb3JtYW5jZS5ub3coKSAtIHRoaXMubGFzdExlZGdlclJlbmRlckF0ID4gMzIwKSB7XG4gICAgICB0aGlzLmxhc3RMZWRnZXJSZW5kZXJBdCA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgICAgdGhpcy5yZW5kZXJEcmF3ZXIoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRpc3BhdGNoRG9jaygpOiB2b2lkIHtcbiAgICBjb25zdCBvcmlnaW4gPSB0aGlzLnNpbS5zZWxlY3RlZE9yaWdpbjtcbiAgICBjb25zdCBjYXJnbyA9IHRoaXMuc2ltLnNlbGVjdGVkQ2FyZ287XG4gICAgY29uc3Qgc3BlY2llc0xpc3QgPSBvcmlnaW4gPyB0aGlzLnNpbS5yZWdpb25zW29yaWdpbl0uc3BlY2llcyA6IFtdO1xuICAgIGNvbnN0IHNpZyA9IGAke29yaWdpbn18JHtjYXJnb318JHt0aGlzLnNpbS5xdWFyYW50aW5lRW5hYmxlZH18JHtzcGVjaWVzTGlzdC5qb2luKCcsJyl9YDtcblxuICAgIGlmIChzaWcgPT09IHRoaXMubGFzdERvY2tTaWduYXR1cmUpIHJldHVybjtcbiAgICB0aGlzLmxhc3REb2NrU2lnbmF0dXJlID0gc2lnO1xuXG4gICAgdGhpcy5idG5DYW5jZWxSb3V0ZS5zdHlsZS5kaXNwbGF5ID0gb3JpZ2luID8gJ2lubGluZS1mbGV4JyA6ICdub25lJztcblxuICAgIGlmICghb3JpZ2luKSB7XG4gICAgICB0aGlzLmRvY2tJbnN0cnVjdGlvbi5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJzdGVwLWJhZGdlXCI+U3RlcCAxPC9zcGFuPjxzcGFuPlRhcCBhbnkgcmVnaW9uIG9uIHRoZSBtYXAgKG9yIGJlbG93KSB0byBsb2FkIGJpb2xvZ2ljYWwgY2FyZ288L3NwYW4+YDtcbiAgICAgIHRoaXMuY2FyZ29TdHJpcC5pbm5lckhUTUwgPSAnJztcbiAgICAgIGZvciAoY29uc3QgaWQgb2YgUkVHSU9OX09SREVSKSB7XG4gICAgICAgIGNvbnN0IGNmZyA9IFJFR0lPTlNbaWRdO1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICdidG4gYnRuLXNtJztcbiAgICAgICAgYnRuLnRleHRDb250ZW50ID0gY2ZnLnNob3J0TmFtZTtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgncGFyY2htZW50JywgMC40NSk7XG4gICAgICAgICAgdGhpcy5zaW0uc2VsZWN0T3JpZ2luKGlkKTtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuY2FyZ29TdHJpcC5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9yaWdpbkNmZyA9IFJFR0lPTlNbb3JpZ2luXTtcbiAgICBpZiAoIWNhcmdvKSB7XG4gICAgICB0aGlzLmRvY2tJbnN0cnVjdGlvbi5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJzdGVwLWJhZGdlXCI+U3RlcCAyPC9zcGFuPjxzcGFuPkxvYWRpbmcgaW4gPHN0cm9uZz4ke29yaWdpbkNmZy5uYW1lfTwvc3Ryb25nPiBcdTIwMTQgcGljayBhIG1lZGFsbGlvbiB0byBzaGlwPC9zcGFuPmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGNhcmdvQ2ZnID0gQ0FSR09FU1tjYXJnb107XG4gICAgICB0aGlzLmRvY2tJbnN0cnVjdGlvbi5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJzdGVwLWJhZGdlXCI+U3RlcCAzPC9zcGFuPjxzcGFuPlNoaXBwaW5nIDxzdHJvbmc+JHtjYXJnb0NmZy5uYW1lfTwvc3Ryb25nPiBmcm9tICR7b3JpZ2luQ2ZnLnNob3J0TmFtZX0gXHUyMDE0IHRhcCBhIGRlc3RpbmF0aW9uIHJlZ2lvbiBvbiB0aGUgbWFwPC9zcGFuPmA7XG4gICAgfVxuXG4gICAgdGhpcy5jYXJnb1N0cmlwLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgY0lkIG9mIHNwZWNpZXNMaXN0KSB7XG4gICAgICBjb25zdCBjID0gQ0FSR09FU1tjSWRdO1xuICAgICAgY29uc3QgY29zdCA9IHRoaXMuc2ltLmdldFJvdXRlQ29zdChjSWQsIHRoaXMuc2ltLnF1YXJhbnRpbmVFbmFibGVkKTtcbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGNhcmQudHlwZSA9ICdidXR0b24nO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgY2FyZ28tY2FyZCAke2NhcmdvID09PSBjSWQgPyAnc2VsZWN0ZWQnIDogJyd9ICR7Yy5jYXRlZ29yeSA9PT0gJ3BhdGhvZ2VuJyA/ICdwYXRob2dlbicgOiAnJ31gO1xuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxpbWcgc3JjPVwiJHtjLmltYWdlUGF0aH1cIiBhbHQ9XCIke2MubmFtZX1cIiAvPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImNhcmdvLW5hbWVcIj4ke2MubmFtZX08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY2FyZ28tdGFnXCI+JHtjb3N0ID4gMCA/IGAke2Nvc3R9YyBcdTAwQjcgYCA6ICcnfSR7Yy5zaG9ydEVmZmVjdH08L3NwYW4+XG4gICAgICBgO1xuICAgICAgY2FyZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzdGFtcCcsIDAuNDUpO1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RDYXJnbyhjSWQpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmNhcmdvU3RyaXAuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEcmF3ZXIoKTogdm9pZCB7XG4gICAgdGhpcy5kcmF3ZXJCb2R5LmlubmVySFRNTCA9ICcnO1xuICAgIGlmICh0aGlzLmFjdGl2ZVRhYiA9PT0gJ2RlbW9ncmFwaGljcycpIHtcbiAgICAgIHRoaXMucmVuZGVyRGVtb2dyYXBoaWNzVGFiKCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZVRhYiA9PT0gJ2Nocm9uaWNsZScpIHtcbiAgICAgIHRoaXMucmVuZGVyQ2hyb25pY2xlVGFiKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmVuZGVyTWlsZXN0b25lc1RhYigpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGVtb2dyYXBoaWNzVGFiKCk6IHZvaWQge1xuICAgIGNvbnN0IHRvdGFscyA9IHRoaXMuc2ltLmdldEhlbWlzcGhlcmVUb3RhbHMoKTtcblxuICAgIC8vIE11bHRpLWxpbmUgU1ZHIHNwYXJrbGluZSBjaGFydCBjb21wYXJpbmcgV2VzdGVybiB2cyBFYXN0ZXJuIEhlbWlzcGhlcmUgdHJlbmRzXG4gICAgY29uc3QgY2hhcnRCb3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBjaGFydEJveC5jbGFzc05hbWUgPSAnY2hhcnQtYm94JztcbiAgICBjaGFydEJveC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY2hhcnQtdGl0bGVcIj5cbiAgICAgICAgPHNwYW4+UmVnaW9uYWwgUG9wdWxhdGlvbiBDdXJ2ZXMgKE1pbGxpb25zKTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTJweDsgY29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj5XOiAke3RvdGFscy53ZXN0ZXJuTX1NICZidWxsOyBFOiAke3RvdGFscy5lYXN0ZXJuTX1NPC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICAke3RoaXMuYnVpbGRQb3B1bGF0aW9uU3ZnKCl9XG4gICAgICA8ZGl2IGNsYXNzPVwiY2hhcnQtbGVnZW5kXCI+XG4gICAgICAgICR7UkVHSU9OX09SREVSLm1hcChcbiAgICAgICAgICAoaWQpID0+XG4gICAgICAgICAgICBgPHNwYW4gY2xhc3M9XCJsZWdlbmQtaXRlbVwiPjxzcGFuIGNsYXNzPVwibGVnZW5kLWRvdFwiIHN0eWxlPVwiYmFja2dyb3VuZDoke1JFR0lPTlNbaWRdLmNvbG9yfVwiPjwvc3Bhbj4ke1JFR0lPTlNbaWRdLnNob3J0TmFtZX08L3NwYW4+YFxuICAgICAgICApLmpvaW4oJycpfVxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgICB0aGlzLmRyYXdlckJvZHkuYXBwZW5kQ2hpbGQoY2hhcnRCb3gpO1xuXG4gICAgLy8gSW5kaXZpZHVhbCByZWdpb24gY2FyZHNcbiAgICBmb3IgKGNvbnN0IGlkIG9mIFJFR0lPTl9PUkRFUikge1xuICAgICAgY29uc3QgciA9IHRoaXMuc2ltLnJlZ2lvbnNbaWRdO1xuICAgICAgY29uc3QgY2ZnID0gUkVHSU9OU1tpZF07XG4gICAgICBjb25zdCBkZWx0YVBjdCA9IE1hdGgucm91bmQoKChyLnBvcHVsYXRpb25NIC0gci5pbml0aWFsUG9wdWxhdGlvbk0pIC8gci5pbml0aWFsUG9wdWxhdGlvbk0pICogMTAwKTtcbiAgICAgIGNvbnN0IGRlbHRhU2lnbiA9IGRlbHRhUGN0ID49IDAgPyBgKyR7ZGVsdGFQY3R9JWAgOiBgJHtkZWx0YVBjdH0lYDtcbiAgICAgIGNvbnN0IGRlbHRhQ29sb3IgPSBkZWx0YVBjdCA+PSAwID8gJ3ZhcigtLXNhZ2UpJyA6ICd2YXIoLS1jcmltc29uKSc7XG5cbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gJ3JlZ2lvbi1sZWRnZXItY2FyZCc7XG4gICAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInJlZ2lvbi1sZWRnZXItdG9wXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJyZWdpb24tbGVkZ2VyLW5hbWVcIj4ke2NmZy5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInJlZ2lvbi1sZWRnZXItcG9wXCI+JHtyLnBvcHVsYXRpb25NLnRvRml4ZWQoMSl9TSA8c21hbGwgc3R5bGU9XCJjb2xvcjoke2RlbHRhQ29sb3J9O1wiPigke2RlbHRhU2lnbn0pPC9zbWFsbD48L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItcm93XCI+XG4gICAgICAgICAgPHNwYW4+Q2Fsb3JpZXM8L3NwYW4+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+PGRpdiBjbGFzcz1cIm1ldGVyLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7TWF0aC5taW4oMTAwLCAoci5jYWxvcmllcyAvIDE0MCkgKiAxMDApfSU7IGJhY2tncm91bmQ6I2M4OTY0MztcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICA8c3Ryb25nPiR7TWF0aC5yb3VuZChyLmNhbG9yaWVzKX08L3N0cm9uZz5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1yb3dcIj5cbiAgICAgICAgICA8c3Bhbj5FY28gSGVhbHRoPC9zcGFuPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci10cmFja1wiPjxkaXYgY2xhc3M9XCJtZXRlci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke01hdGgucm91bmQoci5lY29IZWFsdGgpfSU7IGJhY2tncm91bmQ6JHtyLmVjb0hlYWx0aCA+PSA2NSA/ICcjNGE2YjRlJyA6ICcjOWUzMTI4J307XCI+PC9kaXY+PC9kaXY+XG4gICAgICAgICAgPHN0cm9uZz4ke01hdGgucm91bmQoci5lY29IZWFsdGgpfTwvc3Ryb25nPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXJvd1wiPlxuICAgICAgICAgIDxzcGFuPk1vYmlsaXR5PC9zcGFuPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci10cmFja1wiPjxkaXYgY2xhc3M9XCJtZXRlci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke01hdGgucm91bmQoci5tb2JpbGl0eSl9JTsgYmFja2dyb3VuZDojMmU0YjY2O1wiPjwvZGl2PjwvZGl2PlxuICAgICAgICAgIDxzdHJvbmc+JHtNYXRoLnJvdW5kKHIubW9iaWxpdHkpfTwvc3Ryb25nPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMXB4OyBjb2xvcjp2YXIoLS1pbmstbXV0ZWQpO1wiPk1hcmtldDogPHN0cm9uZz4ke3IubWFya2V0TGFiZWx9PC9zdHJvbmc+ICgke01hdGgucm91bmQoci5tYXJrZXREZW1hbmQgKiAxMDApfSUpJHtyLnBhdGhvZ2VuU2V2ZXJpdHkgPiAwLjEgPyAnICZidWxsOyA8c3Ryb25nIHN0eWxlPVwiY29sb3I6dmFyKC0tY3JpbXNvbik7XCI+RXBpZGVtaWMgQWN0aXZlPC9zdHJvbmc+JyA6ICcnfSR7ci5wbGFudGF0aW9uU2hpZnQgPyAnICZidWxsOyA8c3Ryb25nIHN0eWxlPVwiY29sb3I6dmFyKC0tY3JpbXNvbik7XCI+UGxhbnRhdGlvbiBTaGlmdDwvc3Ryb25nPicgOiAnJ308L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNwZWNpZXMtcm93XCI+XG4gICAgICAgICAgJHtyLnNwZWNpZXNcbiAgICAgICAgICAgIC5maWx0ZXIoKHMpID0+IHMgIT09ICdwYXRob2dlbicpXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAocykgPT5cbiAgICAgICAgICAgICAgICBgPHNwYW4gY2xhc3M9XCJzcGVjaWVzLWNoaXBcIj48aW1nIHNyYz1cIiR7Q0FSR09FU1tzXS5pbWFnZVBhdGh9XCIgYWx0PVwiJHtDQVJHT0VTW3NdLm5hbWV9XCIvPiR7Q0FSR09FU1tzXS5uYW1lfTwvc3Bhbj5gXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuZHJhd2VyQm9keS5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkUG9wdWxhdGlvblN2ZygpOiBzdHJpbmcge1xuICAgIGNvbnN0IHcgPSAzNjA7XG4gICAgY29uc3QgaCA9IDExNjtcbiAgICBjb25zdCBwYWRMID0gMTI7XG4gICAgY29uc3QgcGFkUiA9IDEyO1xuICAgIGNvbnN0IHBhZFQgPSAxMDtcbiAgICBjb25zdCBwYWRCID0gMTg7XG4gICAgY29uc3QgcGxvdFcgPSB3IC0gcGFkTCAtIHBhZFI7XG4gICAgY29uc3QgcGxvdEggPSBoIC0gcGFkVCAtIHBhZEI7XG5cbiAgICBjb25zdCBsaW5lczogc3RyaW5nW10gPSBbXTtcbiAgICAvLyBQbG90IG5vcm1hbGl6ZWQgJSBjaGFuZ2UgKDAlIHRvIDE4MCUgb2YgMTQ5MiBiYXNlbGluZSkgc28gQW1lcmljYXMgJiBBc2lhIGFyZSBib3RoIGxlZ2libGUgb24gb25lIGNoYXJ0IVxuICAgIGZvciAoY29uc3QgaWQgb2YgUkVHSU9OX09SREVSKSB7XG4gICAgICBjb25zdCByID0gdGhpcy5zaW0ucmVnaW9uc1tpZF07XG4gICAgICBjb25zdCBoaXN0ID0gci5wb3BIaXN0b3J5O1xuICAgICAgaWYgKGhpc3QubGVuZ3RoIDwgMSkgY29udGludWU7XG4gICAgICBjb25zdCBwdHMgPSBoaXN0Lm1hcCgocHQsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCB4ID1cbiAgICAgICAgICBoaXN0Lmxlbmd0aCA9PT0gMVxuICAgICAgICAgICAgPyBwYWRMICsgcGxvdFcgKiAwLjA1XG4gICAgICAgICAgICA6IHBhZEwgKyAoaWR4IC8gTWF0aC5tYXgoMSwgaGlzdC5sZW5ndGggLSAxKSkgKiBwbG90VztcbiAgICAgICAgY29uc3QgcmF0aW8gPSBwdC5wb3AgLyByLmluaXRpYWxQb3B1bGF0aW9uTTsgLy8gMC4xNSAuLiAyLjBcbiAgICAgICAgY29uc3Qgbm9ybVkgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCAocmF0aW8gLSAwLjEpIC8gMS43KSk7XG4gICAgICAgIGNvbnN0IHkgPSBwYWRUICsgKDEgLSBub3JtWSkgKiBwbG90SDtcbiAgICAgICAgcmV0dXJuIGAke3gudG9GaXhlZCgxKX0sJHt5LnRvRml4ZWQoMSl9YDtcbiAgICAgIH0pO1xuICAgICAgbGluZXMucHVzaChcbiAgICAgICAgYDxwb2x5bGluZSBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiR7UkVHSU9OU1tpZF0uY29sb3J9XCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgcG9pbnRzPVwiJHtwdHMuam9pbignICcpfVwiIC8+YFxuICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyBCYXNlbGluZSAxMDAlIGRhc2hlZCByZWZlcmVuY2UgbGluZVxuICAgIGNvbnN0IGJhc2VOb3JtID0gKDEuMCAtIDAuMSkgLyAxLjc7XG4gICAgY29uc3QgYmFzZVkgPSBwYWRUICsgKDEgLSBiYXNlTm9ybSkgKiBwbG90SDtcblxuICAgIHJldHVybiBgXG4gICAgICA8c3ZnIHZpZXdCb3g9XCIwIDAgJHt3fSAke2h9XCIgd2lkdGg9XCIxMDAlXCIgaGVpZ2h0PVwiMTE2XCIgc3R5bGU9XCJkaXNwbGF5OmJsb2NrO1wiPlxuICAgICAgICA8bGluZSB4MT1cIiR7cGFkTH1cIiB5MT1cIiR7YmFzZVkudG9GaXhlZCgxKX1cIiB4Mj1cIiR7dyAtIHBhZFJ9XCIgeTI9XCIke2Jhc2VZLnRvRml4ZWQoMSl9XCIgc3Ryb2tlPVwiIzlhODA1ZFwiIHN0cm9rZS1kYXNoYXJyYXk9XCI0IDNcIiBzdHJva2Utd2lkdGg9XCIxXCIgb3BhY2l0eT1cIjAuNjVcIiAvPlxuICAgICAgICA8dGV4dCB4PVwiJHtwYWRMICsgMn1cIiB5PVwiJHsoYmFzZVkgLSAzKS50b0ZpeGVkKDEpfVwiIGZvbnQtc2l6ZT1cIjlcIiBmaWxsPVwiIzVjNDkzNlwiPjE0OTIgQmFzZWxpbmUgKDEwMCUpPC90ZXh0PlxuICAgICAgICAke2xpbmVzLmpvaW4oJycpfVxuICAgICAgICA8dGV4dCB4PVwiJHtwYWRMfVwiIHk9XCIke2ggLSA0fVwiIGZvbnQtc2l6ZT1cIjlcIiBmaWxsPVwiIzVjNDkzNlwiPjE0OTI8L3RleHQ+XG4gICAgICAgIDx0ZXh0IHg9XCIke3cgLSBwYWRSIC0gMjR9XCIgeT1cIiR7aCAtIDR9XCIgZm9udC1zaXplPVwiOVwiIGZpbGw9XCIjNWM0OTM2XCI+JHt0aGlzLnNpbS55ZWFyfTwvdGV4dD5cbiAgICAgIDwvc3ZnPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNocm9uaWNsZVRhYigpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIHRoaXMuc2ltLmxlZGdlcikge1xuICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGVsLmNsYXNzTmFtZSA9IGBsb2ctZW50cnkgJHtlbnRyeS50b25lfWA7XG4gICAgICBlbC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJsb2cteWVhclwiPlllYXIgJHtlbnRyeS55ZWFyfTwvZGl2PlxuICAgICAgICA8c3Ryb25nPiR7ZW50cnkudGl0bGV9PC9zdHJvbmc+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJjb2xvcjp2YXIoLS1pbmstbXV0ZWQpOyBtYXJnaW4tdG9wOjJweDtcIj4ke2VudHJ5LmRldGFpbH08L2Rpdj5cbiAgICAgIGA7XG4gICAgICB0aGlzLmRyYXdlckJvZHkuYXBwZW5kQ2hpbGQoZWwpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTWlsZXN0b25lc1RhYigpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5zaW0ubWlsZXN0b25lcykge1xuICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGVsLmNsYXNzTmFtZSA9IGBtaWxlc3RvbmUtaXRlbSAke20uY29tcGxldGVkID8gJ2RvbmUnIDogJyd9YDtcbiAgICAgIGVsLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4gY2xhc3M9XCJtaWxlc3RvbmUtY2hlY2tcIj4ke20uY29tcGxldGVkID8gJyYjMTAwMDM7JyA6ICcnfTwvc3Bhbj5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8c3Ryb25nIHN0eWxlPVwiZm9udC1zaXplOjE0cHg7XCI+JHttLnRpdGxlfTwvc3Ryb25nPlxuICAgICAgICAgICR7bS5jb21wbGV0ZWRZZWFyID8gYDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjExcHg7IGNvbG9yOnZhcigtLXNhZ2UpOyBmb250LXdlaWdodDo3MDA7XCI+ICgke20uY29tcGxldGVkWWVhcn0pPC9zcGFuPmAgOiAnJ31cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEycHg7IGNvbG9yOnZhcigtLWluay1tdXRlZCk7IG1hcmdpbi10b3A6MnB4O1wiPiR7bS5kZXNjcmlwdGlvbn08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5kcmF3ZXJCb2R5LmFwcGVuZENoaWxkKGVsKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dSZXBvcnRNb2RhbCgpOiB2b2lkIHtcbiAgICBjb25zdCB0b3RhbHMgPSB0aGlzLnNpbS5nZXRIZW1pc3BoZXJlVG90YWxzKCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcC10cmFuc2ZlcnMnKSEudGV4dENvbnRlbnQgPSBTdHJpbmcodGhpcy5zaW0udHJhbnNmZXJzQ29tcGxldGVkKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwLW1pbGVzdG9uZXMnKSEudGV4dENvbnRlbnQgPVxuICAgICAgYCR7dGhpcy5zaW0uZ2V0TWlsZXN0b25lc0NvbXBsZXRlZENvdW50KCl9LyR7dGhpcy5zaW0ubWlsZXN0b25lcy5sZW5ndGh9YDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwLXNjb3JlJykhLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuc2ltLnNjb3JlKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBvcnQtc3VtbWFyeScpIS50ZXh0Q29udGVudCA9XG4gICAgICBgQnkgeWVhciAke3RoaXMuc2ltLnllYXJ9LCB5b3VyIG1vZGVsZWQgYmlvbG9naWNhbCBleGNoYW5nZSByZXNoYXBlZCBnbG9iYWwgZm9vZCB3ZWJzXHUyMDE0bGVhdmluZyB0aGUgV2VzdGVybiBIZW1pc3BoZXJlIGF0ICR7dG90YWxzLndlc3Rlcm5NfU0gYW5kIEFmcm8tRXVyYXNpYSBhdCAke3RvdGFscy5lYXN0ZXJuTX1NLmA7XG5cbiAgICBjb25zdCB0YWtlYXdheXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwb3J0LXRha2Vhd2F5cycpITtcbiAgICB0YWtlYXdheXMuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImxvZy1lbnRyeSBwb3NpdGl2ZVwiPjxzdHJvbmc+TmV3IFdvcmxkIENhbG9yaWVzOjwvc3Ryb25nPiBQb3RhdG9lcyBhbmQgbWFpemUgbXVsdGlwbGllZCBBZnJvLUV1cmFzaWFuIGhhcnZlc3RzIGFuZCBzdGFiaWxpemVkIHBvcHVsYXRpb24gZ3Jvd3RoLjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImxvZy1lbnRyeSBwb3NpdGl2ZVwiPjxzdHJvbmc+T2xkIFdvcmxkIExpdmVzdG9jazo8L3N0cm9uZz4gSG9yc2VzIHRyYW5zZm9ybWVkIE5vcnRoIEFtZXJpY2FuIFBsYWlucyBtb2JpbGl0eSwgaHVudGluZywgYW5kIHRyYWRlLjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImxvZy1lbnRyeSBhbGVydFwiPjxzdHJvbmc+UGF0aG9nZW5zICZhbXA7IExhYm9yIFNoaWZ0czo8L3N0cm9uZz4gT2xkIFdvcmxkIGRpc2Vhc2VzIGNhdXNlZCBzdGVlcCBJbmRpZ2Vub3VzIGRlbW9ncmFwaGljIGNvbGxhcHNlLCBpbnRlcnR3aW5pbmcgd2l0aCBzdWdhcmNhbmUgcGxhbnRhdGlvbnMgdG8gZHJpdmUgZm9yY2VkLWxhYm9yIHNoaWZ0cy48L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5yZXBvcnRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFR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QUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLFVBQVUsRUFBRSxDQUFDO0FBQ2pELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixjQUFJLEtBQUssRUFBRTtBQUFBLFFBQ2I7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxDQUFDLElBQUksT0FBUSxLQUFJLFlBQVk7QUFBQSxNQUNuQztBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksSUFBSSxPQUFRLEtBQUksWUFBWTtBQUFBLE1BQ2xDO0FBQUEsTUFDQSxnQkFBZ0IsT0FBaUIsY0FBYztBQUM3QyxXQUFHLE1BQU0sSUFBSTtBQUFBLE1BQ2Y7QUFBQSxNQUNBLGNBQWMsTUFBZ0IsSUFBYyxPQUFnQixhQUF1QjtBQUNqRixlQUFPLElBQUksY0FBYyxNQUFNLElBQUksT0FBTyxXQUFXO0FBQUEsTUFDdkQ7QUFBQSxNQUNBLGFBQWEsT0FBaUI7QUFDNUIsV0FBRyxhQUFhLEtBQUs7QUFBQSxNQUN2QjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiYzEiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
