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

  // ../tmp/pf-build-phaser-shim-M7t9Qx/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-M7t9Qx/phaser-global-shim.cjs"(exports, module) {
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
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "timbuktu_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm: "assets/audio/bgm_sahara.mp3",
        coin: "assets/audio/sfx_coin.wav",
        caravan_bell: "assets/audio/sfx_caravan_bell.wav",
        manuscript: "assets/audio/sfx_manuscript.wav",
        inflation: "assets/audio/sfx_inflation.wav",
        sandstorm: "assets/audio/sfx_sandstorm.wav",
        click: "assets/audio/sfx_click.wav",
        pilgrimage: "assets/audio/sfx_pilgrimage.wav",
        victory: "assets/audio/sfx_victory.wav"
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    playSfx(key, volume = 0.8) {
      this.mgr.playSfx(key, { volume, jitter: 0.05 });
    }
    toggleMute() {
      return this.mgr.toggleMute();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/config.ts
  var MAP_REF_WIDTH = 2048;
  var MAP_REF_HEIGHT = 1024;
  var MAP_NODES = {
    taghaza: {
      id: "taghaza",
      name: "Taghaza",
      subtitle: "Salt Mines",
      nx: 0.24,
      ny: 0.25,
      spriteKey: "node_taghaza",
      originX: 0.5,
      originY: 0.57,
      baseScale: 0.85,
      accentColor: "#e8eff7"
    },
    timbuktu: {
      id: "timbuktu",
      name: "Timbuktu",
      subtitle: "Sankore & Treasury",
      nx: 0.48,
      ny: 0.53,
      spriteKey: "node_timbuktu",
      originX: 0.5,
      originY: 0.71,
      baseScale: 0.68,
      accentColor: "#f8d46b"
    },
    goldfields: {
      id: "goldfields",
      name: "Southern Goldfields",
      subtitle: "Silent Barter",
      nx: 0.34,
      ny: 0.82,
      spriteKey: "node_goldfields",
      originX: 0.5,
      originY: 0.65,
      baseScale: 0.86,
      accentColor: "#ffcb47"
    },
    cairo: {
      id: "cairo",
      name: "Cairo & Mediterranean",
      subtitle: "Foreign Gold Market",
      nx: 0.8,
      ny: 0.26,
      spriteKey: "node_cairo",
      originX: 0.5,
      originY: 0.72,
      baseScale: 0.64,
      accentColor: "#6ad1c8"
    }
  };
  var ROUTES = {
    north: {
      id: "north",
      from: "timbuktu",
      to: "taghaza",
      cx: 0.31,
      cy: 0.42,
      label: "Taghaza Salt Road"
    },
    south: {
      id: "south",
      from: "timbuktu",
      to: "goldfields",
      cx: 0.46,
      cy: 0.72,
      label: "Niger Goldfields Trail"
    },
    east: {
      id: "east",
      from: "timbuktu",
      to: "cairo",
      cx: 0.65,
      cy: 0.35,
      label: "Cairo Caravan Highway"
    }
  };
  var TAX_CONFIG = {
    low: {
      label: "Low (5%)",
      ratePct: 5,
      transitSpawnSec: 6.5,
      goldPerTransit: 14,
      prestigePerMin: 2.4
    },
    fair: {
      label: "Fair (12%)",
      ratePct: 12,
      transitSpawnSec: 8.5,
      goldPerTransit: 26,
      prestigePerMin: 1.4
    },
    high: {
      label: "High (24%)",
      ratePct: 24,
      transitSpawnSec: 13.5,
      goldPerTransit: 40,
      prestigePerMin: -3.2
    }
  };
  var MANUSCRIPTS = [
    {
      id: "route_atlas",
      title: "Saharan Caravan Atlas",
      cost: 120,
      prestigeGain: 14,
      bonusText: "Caravans travel +22% faster across all desert roads.",
      effectKey: "caravan_speed"
    },
    {
      id: "weather_almanac",
      title: "Harmattan & Dune Almanac",
      cost: 150,
      prestigeGain: 15,
      bonusText: "Sandstorm cargo losses reduced by 55%.",
      effectKey: "storm_shield"
    },
    {
      id: "silent_barter_codex",
      title: "Codex of Silent Barter",
      cost: 185,
      prestigeGain: 16,
      bonusText: "Southern Goldfields yield +25% more gold per salt barter.",
      effectKey: "barter_yield"
    },
    {
      id: "treatise_coinage",
      title: "Treatise on Cairo Coinage",
      cost: 220,
      prestigeGain: 18,
      bonusText: "Cairo gold market recovers from inflation +65% faster.",
      effectKey: "inflation_recovery"
    },
    {
      id: "tarikh_chronicle",
      title: "Grand Chronicle of Timbuktu",
      cost: 270,
      prestigeGain: 22,
      bonusText: "Transit caravan taxes yield +30% extra dinars & +prestige.",
      effectKey: "tax_harmony"
    }
  ];
  var ECONOMY = {
    startTreasury: 185,
    startSalt: 24,
    startGold: 14,
    startPrestige: 20,
    startCairoValue: 100,
    saltRunCost: 15,
    saltRunYield: 20,
    barterSaltCost: 14,
    barterGoldYield: 18,
    cairoGoldAmount: 14,
    cairoBasePricePerGold: 14,
    cairoInflationDropPerShipment: 18,
    cairoInflationThreshold: 65,
    cairoMinValue: 22,
    cairoMaxValue: 115,
    cairoBaseRecoveryPerSec: 2.3,
    endowCost: 130,
    endowPrestigeGain: 9,
    maxActivePlayerCaravans: 6,
    /** Gentle royal city upkeep per second so player must keep trade moving */
    cityUpkeepPerSec: 1.35,
    /** Seconds per historical year */
    secPerYear: 18,
    /** Time after which Mansa Musa's 1324 pilgrimage launches */
    pilgrimageTriggerSec: 36
  };

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onNodeClick;
    mapImage;
    routeGraphics;
    cairoMeterGraphics;
    stormGraphics;
    hazeOverlay;
    nodeVisuals = {};
    caravanVisuals = /* @__PURE__ */ new Map();
    // Projection transform for responsive map framing
    mapLeft = 0;
    mapTop = 0;
    mapDisplayW = 1280;
    mapDisplayH = 640;
    mapScale = 1;
    animTime = 0;
    hoveredNode = null;
    resizeHandler;
    toastListener;
    constructor() {
      super({ key: "MapScene" });
    }
    bindSimulation(sim, onNodeClick) {
      this.sim = sim;
      this.onNodeClick = onNodeClick;
    }
    preload() {
      this.load.image("sahara_map", "assets/backgrounds/sahara_map.png");
      this.load.image("node_timbuktu", "assets/sprites/node_timbuktu.png");
      this.load.image("node_taghaza", "assets/sprites/node_taghaza.png");
      this.load.image("node_goldfields", "assets/sprites/node_goldfields.png");
      this.load.image("node_cairo", "assets/sprites/node_cairo.png");
      this.load.image("caravan_touareg", "assets/sprites/caravan_touareg.png");
      this.load.image("caravan_royal", "assets/sprites/caravan_royal.png");
    }
    create() {
      this.caravanVisuals.clear();
      this.nodeVisuals = {};
      this.mapImage = this.add.image(0, 0, "sahara_map").setOrigin(0, 0).setDepth(0);
      this.routeGraphics = this.add.graphics().setDepth(2);
      Object.keys(MAP_NODES).forEach((id) => {
        const cfg = MAP_NODES[id];
        const shadow = this.add.ellipse(0, 0, 120, 48, 2232326, 0.34).setDepth(3);
        const ring = this.add.circle(0, 0, 56, 16307307, 0).setStrokeStyle(2.5, 16307307, 0.65).setDepth(4);
        const sprite = this.add.image(0, 0, cfg.spriteKey).setOrigin(cfg.originX, cfg.originY).setDepth(5).setInteractive({ useHandCursor: true });
        sprite.on("pointerover", () => {
          this.hoveredNode = id;
        });
        sprite.on("pointerout", () => {
          if (this.hoveredNode === id) this.hoveredNode = null;
        });
        sprite.on("pointerdown", () => {
          this.tweens.add({
            targets: sprite,
            scaleX: sprite.scaleX * 1.09,
            scaleY: sprite.scaleY * 1.09,
            duration: 95,
            yoyo: true,
            ease: "Quad.easeOut"
          });
          this.onNodeClick(id);
        });
        const labelBg = this.add.graphics().setDepth(14);
        const titleText = this.add.text(0, 0, cfg.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#f8e9cb",
          stroke: "#1f1006",
          strokeThickness: 3
        }).setOrigin(0.5, 0.5).setDepth(15);
        const subText = this.add.text(0, 0, cfg.subtitle, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          color: cfg.accentColor,
          stroke: "#1f1006",
          strokeThickness: 2
        }).setOrigin(0.5, 0.5).setDepth(15);
        this.nodeVisuals[id] = {
          id,
          sprite,
          shadow,
          ring,
          labelBg,
          titleText,
          subText
        };
      });
      this.cairoMeterGraphics = this.add.graphics().setDepth(16);
      this.stormGraphics = this.add.graphics().setDepth(22);
      this.hazeOverlay = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 14197588, 0).setOrigin(0, 0).setDepth(20);
      this.toastListener = (toast) => this.spawnFloatingToast(toast);
      this.sim.on("toast", this.toastListener);
      this.updateLayout(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.updateLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        if (this.toastListener) this.sim.off("toast", this.toastListener);
        this.caravanVisuals.clear();
      });
    }
    updateLayout(viewW, viewH) {
      const scaleCover = Math.max(viewW / MAP_REF_WIDTH, viewH / MAP_REF_HEIGHT);
      const scaleFit = Math.min(viewW / MAP_REF_WIDTH, viewH / MAP_REF_HEIGHT);
      this.mapScale = Math.max(scaleCover, scaleFit);
      this.mapDisplayW = MAP_REF_WIDTH * this.mapScale;
      this.mapDisplayH = MAP_REF_HEIGHT * this.mapScale;
      this.mapLeft = (viewW - this.mapDisplayW) * 0.5;
      this.mapTop = (viewH - this.mapDisplayH) * 0.5;
      this.mapImage.setPosition(this.mapLeft, this.mapTop).setDisplaySize(this.mapDisplayW, this.mapDisplayH);
      this.hazeOverlay.setSize(viewW, viewH);
      const compact = viewW < 900 || viewH < 480;
      const nodeScaleFactor = this.mapScale * (compact ? 0.85 : 1);
      Object.keys(MAP_NODES).forEach((id) => {
        const cfg = MAP_NODES[id];
        const vis = this.nodeVisuals[id];
        if (!vis) return;
        const pt = this.normToScreen(cfg.nx, cfg.ny);
        vis.sprite.setPosition(pt.x, pt.y).setScale(cfg.baseScale * nodeScaleFactor);
        vis.shadow.setPosition(pt.x, pt.y + 24 * nodeScaleFactor).setScale(nodeScaleFactor);
        vis.ring.setPosition(pt.x, pt.y + 8 * nodeScaleFactor).setScale(nodeScaleFactor);
        const labelY = pt.y + (id === "goldfields" ? -72 : 66) * nodeScaleFactor;
        vis.titleText.setPosition(pt.x, labelY - 7).setFontSize(compact ? "13px" : "15px");
        vis.subText.setPosition(pt.x, labelY + 9).setFontSize(compact ? "10px" : "11px");
        const pillW = Math.max(vis.titleText.width, vis.subText.width) + 22;
        const pillH = 34;
        vis.labelBg.clear();
        vis.labelBg.fillStyle(2495498, 0.84);
        vis.labelBg.fillRoundedRect(pt.x - pillW / 2, labelY - pillH / 2, pillW, pillH, 8);
        vis.labelBg.lineStyle(1.4, 15250776, 0.72);
        vis.labelBg.strokeRoundedRect(pt.x - pillW / 2, labelY - pillH / 2, pillW, pillH, 8);
      });
    }
    /**
     * Maps normalized [0..1] map coordinates to screen coordinates, clamping slightly
     * inside safe HUD margins so all 4 cities stay clickable on every viewport ratio.
     */
    normToScreen(nx, ny) {
      const viewW = this.scale.width;
      const viewH = this.scale.height;
      const rawX = this.mapLeft + nx * this.mapDisplayW;
      const rawY = this.mapTop + ny * this.mapDisplayH;
      const padX = Math.max(64, viewW * 0.08);
      const padTop = Math.max(82, viewH * 0.16);
      const padBot = Math.max(96, viewH * 0.19);
      return {
        x: import_phaser.default.Math.Clamp(rawX, padX, viewW - padX),
        y: import_phaser.default.Math.Clamp(rawY, padTop, viewH - padBot)
      };
    }
    sampleRoutePoint(routeId, from, to, t) {
      const def = ROUTES[routeId];
      const p0 = this.normToScreen(MAP_NODES[from].nx, MAP_NODES[from].ny);
      const p2 = this.normToScreen(MAP_NODES[to].nx, MAP_NODES[to].ny);
      const p1 = this.normToScreen(def.cx, def.cy);
      const inv = 1 - t;
      const x = inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x;
      const y = inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y;
      const dx = 2 * inv * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
      const dy = 2 * inv * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
      return { x, y, dx, dy };
    }
    update(_time, delta) {
      const dt = Math.min(0.1, delta / 1e3);
      this.animTime += dt;
      this.sim.step(dt);
      this.drawRoutes();
      Object.keys(MAP_NODES).forEach((id) => {
        const vis = this.nodeVisuals[id];
        if (!vis) return;
        const isHover = this.hoveredNode === id;
        const pulse = 0.55 + 0.35 * Math.sin(this.animTime * 2.8 + (id === "timbuktu" ? 0 : 1.4));
        vis.ring.setAlpha(isHover ? 0.95 : pulse * 0.45);
        vis.ring.setStrokeStyle(isHover ? 3.5 : 2, isHover ? 16771230 : 14195516, isHover ? 0.95 : 0.55);
      });
      this.drawDiegeticCairoMeter();
      this.syncCaravans(dt);
      this.drawWeatherVfx();
    }
    drawRoutes() {
      const g = this.routeGraphics;
      g.clear();
      const stormRoute = this.sim.activeEvent?.kind === "sandstorm" ? this.sim.activeEvent.affectedRoute : null;
      Object.keys(ROUTES).forEach((routeId) => {
        const def = ROUTES[routeId];
        const isStorm = stormRoute === routeId;
        const baseColor = isStorm ? 14701880 : 15910509;
        const steps = 26;
        g.lineStyle(6 * this.mapScale, 3874829, 0.34);
        g.beginPath();
        for (let i = 0; i <= steps; i++) {
          const pt = this.sampleRoutePoint(routeId, def.from, def.to, i / steps);
          if (i === 0) g.moveTo(pt.x, pt.y);
          else g.lineTo(pt.x, pt.y);
        }
        g.strokePath();
        const offset = this.animTime * 0.35 % 1;
        for (let i = 0; i < 18; i++) {
          const t0 = (i / 18 + offset * (1 / 18)) % 1;
          const t1 = Math.min(1, t0 + 0.028);
          const a = this.sampleRoutePoint(routeId, def.from, def.to, t0);
          const b = this.sampleRoutePoint(routeId, def.from, def.to, t1);
          g.lineStyle(2.6 * this.mapScale, baseColor, isStorm ? 0.85 : 0.78);
          g.beginPath();
          g.moveTo(a.x, a.y);
          g.lineTo(b.x, b.y);
          g.strokePath();
        }
      });
    }
    drawDiegeticCairoMeter() {
      const g = this.cairoMeterGraphics;
      g.clear();
      const pt = this.normToScreen(MAP_NODES.cairo.nx, MAP_NODES.cairo.ny);
      const val = this.sim.cairoValue;
      const frac = import_phaser.default.Math.Clamp(val / 115, 0.05, 1);
      const barW = 86 * this.mapScale;
      const barH = 9 * this.mapScale;
      const x = pt.x - barW / 2;
      const y = pt.y - 76 * this.mapScale;
      const color = val >= 75 ? 8319142 : val >= 55 ? 16759369 : 16734786;
      const glowAlpha = 0.25 + 0.2 * Math.sin(this.animTime * (val < 65 ? 7 : 2.5));
      g.fillStyle(color, glowAlpha);
      g.fillRoundedRect(x - 4, y - 4, barW + 8, barH + 8, 8);
      g.fillStyle(1838598, 0.9);
      g.fillRoundedRect(x, y, barW, barH, 5);
      g.fillStyle(color, 1);
      g.fillRoundedRect(x + 1.5, y + 1.5, (barW - 3) * frac, barH - 3, 4);
      g.lineStyle(1.2, 16307307, 0.8);
      g.strokeRoundedRect(x, y, barW, barH, 5);
    }
    syncCaravans(dt) {
      const activeIds = /* @__PURE__ */ new Set();
      const compact = this.scale.width < 900 || this.scale.height < 480;
      const baseCaravanScale = this.mapScale * (compact ? 0.36 : 0.42);
      for (const c of this.sim.caravans) {
        activeIds.add(c.id);
        let vis = this.caravanVisuals.get(c.id);
        if (!vis) {
          vis = this.createCaravanVisual(c);
          this.caravanVisuals.set(c.id, vis);
        }
        const pt = this.sampleRoutePoint(c.routeId, c.from, c.to, c.progress);
        vis.bobPhase += dt * (c.kind === "royal_pilgrimage" ? 5.2 : 7.5);
        const bobY = Math.abs(Math.sin(vis.bobPhase)) * 4.5 * this.mapScale;
        vis.container.setPosition(pt.x, pt.y - bobY);
        vis.container.setDepth(8 + Math.floor(pt.y * 0.01));
        const isRoyal = c.kind === "royal_pilgrimage";
        const spriteScale = isRoyal ? baseCaravanScale * 0.68 : baseCaravanScale;
        vis.sprite.setScale(spriteScale);
        vis.sprite.setFlipX(pt.dx < -1);
        const iconMap = {
          salt: { char: "\u{1F9C2}", color: 3891112 },
          gold: { char: "\u2728", color: 12087323 },
          dinars: { char: "\u{1FA99}", color: 3115607 },
          royal: { char: "\u{1F451}", color: 9380408 },
          mixed: { char: "\u{1F42A}", color: 5059359 }
        };
        const badge = iconMap[c.cargoIcon];
        vis.badgeBg.setFillStyle(badge.color, 0.94);
        vis.badgeText.setText(badge.char);
      }
      for (const [id, vis] of this.caravanVisuals.entries()) {
        if (!activeIds.has(id)) {
          vis.container.destroy(true);
          this.caravanVisuals.delete(id);
        }
      }
    }
    createCaravanVisual(c) {
      const isRoyal = c.kind === "royal_pilgrimage";
      const container = this.add.container(0, 0).setDepth(10);
      const shadow = this.add.ellipse(0, 6, isRoyal ? 54 : 38, 16, 1969668, 0.36);
      const sprite = this.add.image(0, 0, isRoyal ? "caravan_royal" : "caravan_touareg").setOrigin(0.5, isRoyal ? 0.94 : 0.92);
      const badgeY = isRoyal ? -58 : -44;
      const badgeBg = this.add.circle(0, badgeY, 13, 2968462, 0.94).setStrokeStyle(1.6, 16307307, 0.95);
      const badgeText = this.add.text(0, badgeY, "\u{1F42A}", { fontSize: "13px" }).setOrigin(0.5, 0.5);
      container.add([shadow, sprite, badgeBg, badgeText]);
      return {
        container,
        sprite,
        badgeBg,
        badgeText,
        shadow,
        bobPhase: Math.random() * Math.PI * 2
      };
    }
    drawWeatherVfx() {
      const g = this.stormGraphics;
      g.clear();
      const ev = this.sim.activeEvent;
      const targetHazeAlpha = ev?.kind === "harmattan" ? 0.24 : 0;
      this.hazeOverlay.fillAlpha = import_phaser.default.Math.Linear(this.hazeOverlay.fillAlpha, targetHazeAlpha, 0.06);
      if (ev?.kind === "sandstorm" && ev.affectedRoute) {
        const def = ROUTES[ev.affectedRoute];
        const mid = this.sampleRoutePoint(ev.affectedRoute, def.from, def.to, 0.5);
        const radius = 64 * this.mapScale;
        for (let i = 0; i < 4; i++) {
          const angle = this.animTime * (3.2 + i * 0.5) + i * 1.57;
          const r = radius * (0.45 + i * 0.18);
          g.lineStyle(4 * this.mapScale, 15247446, 0.55 - i * 0.1);
          g.beginPath();
          g.arc(mid.x, mid.y, r, angle, angle + Math.PI * 1.15);
          g.strokePath();
        }
        g.fillStyle(13136946, 0.22);
        g.fillCircle(mid.x, mid.y, radius * 0.72);
      }
    }
    spawnFloatingToast(toast) {
      const cfg = MAP_NODES[toast.nodeId];
      if (!cfg) return;
      const pt = this.normToScreen(cfg.nx, cfg.ny);
      const txt = this.add.text(pt.x + (Math.random() * 26 - 13), pt.y - 36, toast.text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: toast.color,
        stroke: "#1b0d05",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(30);
      this.tweens.add({
        targets: txt,
        y: txt.y - 46,
        alpha: 0,
        duration: 1550,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var CaravanSimulation = class extends eventemitter3_default {
    screen = "title";
    treasury = ECONOMY.startTreasury;
    salt = ECONOMY.startSalt;
    gold = ECONOMY.startGold;
    prestige = ECONOMY.startPrestige;
    cairoValue = ECONOMY.startCairoValue;
    taxLevel = "fair";
    elapsedSec = 0;
    speedMultiplier = 1;
    paused = false;
    caravans = [];
    commissionedIds = /* @__PURE__ */ new Set();
    activeEvent = null;
    pilgrimageTriggered = false;
    pilgrimageArrived = false;
    caravansCompleted = 0;
    lossReason = null;
    nextCaravanId = 1;
    nextToastId = 1;
    transitTimer = 3.5;
    eventCooldown = 14;
    eventCycleIndex = 0;
    inflationAlerted = false;
    bannerTimer = 0;
    currentBanner = null;
    constructor() {
      super();
      this.seedAmbientTitleCaravans();
    }
    seedAmbientTitleCaravans() {
      this.caravans = [
        {
          id: this.nextCaravanId++,
          kind: "transit_merchant",
          routeId: "north",
          from: "taghaza",
          to: "timbuktu",
          progress: 0.35,
          returning: false,
          speed: 0.14,
          cargoAmount: 16,
          cargoIcon: "salt",
          stormHit: false
        },
        {
          id: this.nextCaravanId++,
          kind: "transit_merchant",
          routeId: "east",
          from: "timbuktu",
          to: "cairo",
          progress: 0.55,
          returning: false,
          speed: 0.11,
          cargoAmount: 14,
          cargoIcon: "gold",
          stormHit: false
        }
      ];
    }
    startGame() {
      this.resetInternal("playing");
      this.showBanner("Welcome, Royal Minister! Dispatch caravans & fund Sankore University.", "\u{1F3DB}\uFE0F", "normal", 6);
      this.emitState();
    }
    restart() {
      this.resetInternal("playing");
      this.showBanner("A new reign begins in Timbuktu. Balance gold, salt, and scholarship.", "\u{1F42A}", "normal", 5);
      this.emitState();
    }
    resetInternal(screen) {
      this.screen = screen;
      this.treasury = ECONOMY.startTreasury;
      this.salt = ECONOMY.startSalt;
      this.gold = ECONOMY.startGold;
      this.prestige = ECONOMY.startPrestige;
      this.cairoValue = ECONOMY.startCairoValue;
      this.taxLevel = "fair";
      this.elapsedSec = 0;
      this.speedMultiplier = 1;
      this.paused = false;
      this.caravans = [];
      this.commissionedIds.clear();
      this.activeEvent = null;
      this.pilgrimageTriggered = false;
      this.pilgrimageArrived = false;
      this.caravansCompleted = 0;
      this.lossReason = null;
      this.transitTimer = 4;
      this.eventCooldown = 14;
      this.eventCycleIndex = 0;
      this.inflationAlerted = false;
      this.currentBanner = null;
      this.bannerTimer = 0;
      this.caravans.push({
        id: this.nextCaravanId++,
        kind: "transit_merchant",
        routeId: "north",
        from: "taghaza",
        to: "timbuktu",
        progress: 0.25,
        returning: false,
        speed: 0.16,
        cargoAmount: 15,
        cargoIcon: "salt",
        stormHit: false
      });
    }
    hasBonus(effectKey) {
      for (const ms of MANUSCRIPTS) {
        if (ms.effectKey === effectKey && this.commissionedIds.has(ms.id)) {
          return true;
        }
      }
      return false;
    }
    getSaltDispatchCost() {
      const inflationPenalty = this.cairoValue < ECONOMY.cairoInflationThreshold ? 6 : 0;
      return ECONOMY.saltRunCost + inflationPenalty;
    }
    getEstimatedCairoPayout() {
      return Math.round(
        ECONOMY.cairoGoldAmount * ECONOMY.cairoBasePricePerGold * (this.cairoValue / 100)
      );
    }
    getActivePlayerCaravanCount() {
      return this.caravans.filter(
        (c) => c.kind === "salt_run" || c.kind === "silent_barter" || c.kind === "cairo_export"
      ).length;
    }
    setTax(level) {
      if (this.taxLevel === level) return;
      this.taxLevel = level;
      this.emit("sfx", "click");
      const cfg = TAX_CONFIG[level];
      this.showBanner(`Transit Tax set to ${cfg.label}.`, "\u2696\uFE0F", level === "high" ? "warning" : "normal", 3.5);
      this.emitState();
    }
    toggleSpeed() {
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.emit("sfx", "click");
      this.emitState();
    }
    setPaused(p) {
      this.paused = p;
      this.emitState();
    }
    dispatch(kind) {
      if (this.screen !== "playing") return false;
      if (this.getActivePlayerCaravanCount() >= ECONOMY.maxActivePlayerCaravans) {
        this.pushToast("timbuktu", "Caravan limit reached (6)", "#ff9966");
        return false;
      }
      const speedBoost = this.hasBonus("caravan_speed") ? 1.22 : 1;
      if (kind === "salt_run") {
        const cost = this.getSaltDispatchCost();
        if (this.treasury < cost) {
          this.pushToast("timbuktu", `Need ${cost}g`, "#ff6b57");
          return false;
        }
        this.treasury -= cost;
        this.caravans.push({
          id: this.nextCaravanId++,
          kind: "salt_run",
          routeId: "north",
          from: "timbuktu",
          to: "taghaza",
          progress: 0,
          returning: false,
          speed: 0.22 * speedBoost,
          cargoAmount: ECONOMY.saltRunYield,
          cargoIcon: "mixed",
          stormHit: false
        });
        this.emit("sfx", "caravan_bell");
        this.pushToast("timbuktu", `-${cost}g Salt Caravan`, "#f6e7c8");
        this.emitState();
        return true;
      }
      if (kind === "silent_barter") {
        if (this.salt < ECONOMY.barterSaltCost) {
          this.pushToast("timbuktu", `Need ${ECONOMY.barterSaltCost} Salt`, "#ff9966");
          return false;
        }
        this.salt -= ECONOMY.barterSaltCost;
        const yieldBonus = this.hasBonus("barter_yield") ? 1.25 : 1;
        this.caravans.push({
          id: this.nextCaravanId++,
          kind: "silent_barter",
          routeId: "south",
          from: "timbuktu",
          to: "goldfields",
          progress: 0,
          returning: false,
          speed: 0.23 * speedBoost,
          cargoAmount: Math.round(ECONOMY.barterGoldYield * yieldBonus),
          cargoIcon: "salt",
          stormHit: false
        });
        this.emit("sfx", "caravan_bell");
        this.pushToast("timbuktu", `-${ECONOMY.barterSaltCost} Salt \u2192 Barter`, "#e8eff7");
        this.emitState();
        return true;
      }
      if (kind === "cairo_export") {
        if (this.gold < ECONOMY.cairoGoldAmount) {
          this.pushToast("timbuktu", `Need ${ECONOMY.cairoGoldAmount} Gold`, "#ff9966");
          return false;
        }
        this.gold -= ECONOMY.cairoGoldAmount;
        this.caravans.push({
          id: this.nextCaravanId++,
          kind: "cairo_export",
          routeId: "east",
          from: "timbuktu",
          to: "cairo",
          progress: 0,
          returning: false,
          speed: 0.16 * speedBoost,
          cargoAmount: ECONOMY.cairoGoldAmount,
          cargoIcon: "gold",
          stormHit: false
        });
        this.emit("sfx", "caravan_bell");
        this.pushToast("timbuktu", `-${ECONOMY.cairoGoldAmount} Gold \u2192 Cairo`, "#ffd95e");
        this.emitState();
        return true;
      }
      return false;
    }
    commission(manuscriptId) {
      if (this.screen !== "playing") return false;
      const ms = MANUSCRIPTS.find((m) => m.id === manuscriptId);
      if (!ms || this.commissionedIds.has(ms.id)) return false;
      if (this.treasury < ms.cost) {
        this.pushToast("timbuktu", `Need ${ms.cost}g`, "#ff6b57");
        return false;
      }
      this.treasury -= ms.cost;
      this.commissionedIds.add(ms.id);
      this.prestige = Math.min(100, this.prestige + ms.prestigeGain);
      this.emit("sfx", "manuscript");
      this.pushToast("timbuktu", `\u{1F4DC} +${ms.prestigeGain}% Prestige`, "#8cb8ff");
      this.showBanner(`Commissioned "${ms.title}" for Sankore Library!`, "\u{1F4DC}", "royal", 4.5);
      this.checkWinLoss();
      this.emitState();
      return true;
    }
    endowScholars() {
      if (this.screen !== "playing") return false;
      if (this.treasury < ECONOMY.endowCost) {
        this.pushToast("timbuktu", `Need ${ECONOMY.endowCost}g`, "#ff6b57");
        return false;
      }
      this.treasury -= ECONOMY.endowCost;
      this.prestige = Math.min(100, this.prestige + ECONOMY.endowPrestigeGain);
      this.emit("sfx", "manuscript");
      this.pushToast("timbuktu", `\u{1F393} +${ECONOMY.endowPrestigeGain}% Prestige`, "#8cb8ff");
      this.checkWinLoss();
      this.emitState();
      return true;
    }
    step(rawDtSec) {
      const dt = Math.min(0.1, Math.max(0, rawDtSec));
      if (dt <= 0) return;
      if (this.screen === "title") {
        for (const c of this.caravans) {
          c.progress += c.speed * dt * 0.7;
          if (c.progress >= 1) {
            c.progress = 0;
            const tmp = c.from;
            c.from = c.to;
            c.to = tmp;
          }
        }
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      const simDt = dt * this.speedMultiplier;
      this.elapsedSec += simDt;
      if (this.bannerTimer > 0) {
        this.bannerTimer -= simDt;
        if (this.bannerTimer <= 0 && !this.activeEvent) {
          this.currentBanner = null;
          this.emit("banner", null);
        }
      }
      this.treasury -= ECONOMY.cityUpkeepPerSec * simDt;
      const taxCfg = TAX_CONFIG[this.taxLevel];
      let prestigeRate = taxCfg.prestigePerMin / 60;
      if (this.hasBonus("tax_harmony") && this.taxLevel !== "high") {
        prestigeRate += 0.035;
      }
      this.prestige = Math.max(0, Math.min(100, this.prestige + prestigeRate * simDt));
      const recoveryMult = this.hasBonus("inflation_recovery") ? 1.65 : 1;
      const targetBaseline = 100;
      if (this.cairoValue < targetBaseline) {
        this.cairoValue = Math.min(
          targetBaseline,
          this.cairoValue + ECONOMY.cairoBaseRecoveryPerSec * recoveryMult * simDt
        );
      } else if (this.cairoValue > targetBaseline) {
        this.cairoValue = Math.max(targetBaseline, this.cairoValue - 0.8 * simDt);
      }
      if (this.cairoValue >= ECONOMY.cairoInflationThreshold + 5) {
        this.inflationAlerted = false;
      }
      this.transitTimer -= simDt;
      if (this.transitTimer <= 0) {
        this.transitTimer = taxCfg.transitSpawnSec;
        this.spawnTransitCaravan();
      }
      if (!this.pilgrimageTriggered && (this.elapsedSec >= ECONOMY.pilgrimageTriggerSec || this.prestige >= 52)) {
        this.triggerMansaMusaPilgrimage();
      }
      if (this.activeEvent) {
        this.activeEvent.remainingSec -= simDt;
        if (this.activeEvent.remainingSec <= 0) {
          const finishedKind = this.activeEvent.kind;
          this.activeEvent = null;
          if (finishedKind !== "mansa_musa") {
            this.showBanner("Desert skies clear across the trade routes.", "\u2600\uFE0F", "normal", 3);
          }
        }
      } else {
        this.eventCooldown -= simDt;
        if (this.eventCooldown <= 0) {
          this.triggerDynamicEvent();
          this.eventCooldown = 19;
        }
      }
      const isHaze = this.activeEvent?.kind === "harmattan";
      const stormRoute = this.activeEvent?.kind === "sandstorm" ? this.activeEvent.affectedRoute : void 0;
      for (let i = this.caravans.length - 1; i >= 0; i--) {
        const c = this.caravans[i];
        const hazeFactor = isHaze ? 0.62 : 1;
        c.progress += c.speed * hazeFactor * simDt;
        if (stormRoute && c.routeId === stormRoute && !c.stormHit && c.kind !== "royal_pilgrimage" && c.progress > 0.3 && c.progress < 0.72) {
          c.stormHit = true;
          const lossRatio = this.hasBonus("storm_shield") ? 0.18 : 0.4;
          const lost = Math.max(2, Math.round(c.cargoAmount * lossRatio));
          c.cargoAmount = Math.max(2, c.cargoAmount - lost);
          this.pushToast("timbuktu", `\u{1F32A}\uFE0F Sandstorm! -${lost} cargo`, "#f39c38");
        }
        if (c.progress >= 1) {
          this.handleCaravanArrival(c, i);
        }
      }
      this.checkWinLoss();
      this.emitState();
    }
    spawnTransitCaravan() {
      const routes = [
        { routeId: "north", from: "taghaza", icon: "salt" },
        { routeId: "south", from: "goldfields", icon: "gold" },
        { routeId: "east", from: "cairo", icon: "gold" }
      ];
      const pick = routes[(this.caravansCompleted + this.nextCaravanId) % routes.length];
      this.caravans.push({
        id: this.nextCaravanId++,
        kind: "transit_merchant",
        routeId: pick.routeId,
        from: pick.from,
        to: "timbuktu",
        progress: 0,
        returning: false,
        speed: 0.16,
        cargoAmount: 10,
        cargoIcon: pick.icon,
        stormHit: false
      });
    }
    handleCaravanArrival(c, index) {
      if (c.kind === "transit_merchant") {
        const taxCfg = TAX_CONFIG[this.taxLevel];
        const bonusMult = this.hasBonus("tax_harmony") ? 1.3 : 1;
        const toll = Math.round(taxCfg.goldPerTransit * bonusMult);
        this.treasury += toll;
        this.caravansCompleted++;
        this.emit("sfx", "coin");
        this.pushToast("timbuktu", `+${toll}g Transit Tax`, "#f8d46b");
        this.caravans.splice(index, 1);
        return;
      }
      if (c.kind === "royal_pilgrimage") {
        this.pilgrimageArrived = true;
        this.prestige = Math.min(100, this.prestige + 12);
        this.cairoValue = Math.max(ECONOMY.cairoMinValue, this.cairoValue - 48);
        this.inflationAlerted = true;
        this.emit("sfx", "inflation");
        this.pushToast("cairo", "\u{1F451} Mansa Musa! -48% Coin Value", "#ff5b45");
        this.pushToast("timbuktu", "+12% Imperial Prestige!", "#f8d46b");
        this.showBanner(
          "Mansa Musa enters Cairo! Generous gold gifts crash Cairo coin value \u2014 hold gold until markets stabilize!",
          "\u{1F451}",
          "warning",
          9
        );
        this.caravans.splice(index, 1);
        return;
      }
      if (!c.returning) {
        c.returning = true;
        c.progress = 0;
        const prevTo = c.to;
        c.to = c.from;
        c.from = prevTo;
        c.stormHit = false;
        if (c.kind === "salt_run") {
          c.cargoIcon = "salt";
          this.pushToast("taghaza", `Loaded ${c.cargoAmount} Salt`, "#e8eff7");
        } else if (c.kind === "silent_barter") {
          c.cargoIcon = "gold";
          this.pushToast("goldfields", `Silent Barter: ${c.cargoAmount} Gold`, "#ffd95e");
        } else if (c.kind === "cairo_export") {
          const payout = Math.round(
            c.cargoAmount * ECONOMY.cairoBasePricePerGold * (this.cairoValue / 100)
          );
          c.cargoAmount = payout;
          c.cargoIcon = "dinars";
          const extraShock = this.cairoValue < 75 ? 7 : 0;
          this.cairoValue = Math.max(
            ECONOMY.cairoMinValue,
            this.cairoValue - (ECONOMY.cairoInflationDropPerShipment + extraShock)
          );
          this.emit("sfx", "coin");
          this.pushToast("cairo", `Sold for ${payout}g!`, "#ffd95e");
          if (this.cairoValue < ECONOMY.cairoInflationThreshold && !this.inflationAlerted) {
            this.inflationAlerted = true;
            this.emit("sfx", "inflation");
            this.showBanner(
              "Currency Inflation in Cairo! Excess gold has devalued dinars \u2014 pause exports until the meter recovers.",
              "\u{1F4C9}",
              "warning",
              6
            );
          }
        }
        return;
      }
      this.caravansCompleted++;
      if (c.kind === "salt_run") {
        this.salt += c.cargoAmount;
        this.emit("sfx", "caravan_bell");
        this.pushToast("timbuktu", `+${c.cargoAmount} Salt Slabs`, "#e8eff7");
      } else if (c.kind === "silent_barter") {
        this.gold += c.cargoAmount;
        this.emit("sfx", "coin");
        this.pushToast("timbuktu", `+${c.cargoAmount} Gold Ingots`, "#ffd95e");
      } else if (c.kind === "cairo_export") {
        this.treasury += c.cargoAmount;
        this.emit("sfx", "coin");
        this.pushToast("timbuktu", `+${c.cargoAmount}g Treasury`, "#7ef0a6");
      }
      this.caravans.splice(index, 1);
    }
    triggerMansaMusaPilgrimage() {
      this.pilgrimageTriggered = true;
      this.activeEvent = {
        kind: "mansa_musa",
        title: "Mansa Musa's 1324 Pilgrimage",
        description: "The royal gold convoy marches toward Cairo \u2014 brace for a historic inflation shock!",
        remainingSec: 12,
        durationSec: 12,
        affectedRoute: "east"
      };
      this.caravans.push({
        id: this.nextCaravanId++,
        kind: "royal_pilgrimage",
        routeId: "east",
        from: "timbuktu",
        to: "cairo",
        progress: 0,
        returning: false,
        speed: 0.088,
        cargoAmount: 100,
        cargoIcon: "royal",
        stormHit: false
      });
      this.emit("sfx", "pilgrimage");
      this.showBanner(
        "Mansa Musa's Golden Pilgrimage departs for Cairo! Hold your gold exports before prices crash!",
        "\u{1F451}",
        "royal",
        10
      );
    }
    triggerDynamicEvent() {
      const cycle = [
        "sandstorm",
        "harmattan",
        "rival_merchants"
      ];
      const kind = cycle[this.eventCycleIndex % cycle.length];
      this.eventCycleIndex++;
      if (kind === "sandstorm") {
        const routeOptions = ["north", "east", "south"];
        const route = routeOptions[this.eventCycleIndex % routeOptions.length];
        this.activeEvent = {
          kind: "sandstorm",
          title: "Saharan Sandstorm",
          description: `Fierce winds sweep the ${route === "north" ? "Taghaza" : route === "east" ? "Cairo" : "Goldfields"} road!`,
          remainingSec: 10,
          durationSec: 10,
          affectedRoute: route
        };
        this.emit("sfx", "sandstorm");
        this.showBanner(`Sandstorm on the ${route === "north" ? "Taghaza" : route === "east" ? "Cairo" : "Goldfields"} road \u2014 caravans risk cargo loss!`, "\u{1F32A}\uFE0F", "warning", 10);
        return;
      }
      if (kind === "harmattan") {
        this.activeEvent = {
          kind: "harmattan",
          title: "Harmattan Haze",
          description: "Dry Saharan dust slows all caravans across the dunes.",
          remainingSec: 11,
          durationSec: 11
        };
        this.emit("sfx", "sandstorm");
        this.showBanner("Harmattan Haze blankets the Sahara \u2014 caravan travel slowed by 38%.", "\u{1F32B}\uFE0F", "warning", 11);
        return;
      }
      this.cairoValue = Math.max(ECONOMY.cairoMinValue, this.cairoValue - 20);
      this.activeEvent = {
        kind: "rival_merchants",
        title: "Rival Merchants Flood Cairo",
        description: "Foreign syndicates dumped gold in Cairo, dropping coin value by 20%!",
        remainingSec: 8,
        durationSec: 8
      };
      this.emit("sfx", "inflation");
      this.pushToast("cairo", "Rival Flood! -20% Coin Value", "#ff7e52");
      this.showBanner("Rival merchants flooded Cairo markets! Coin value fell by 20%.", "\u26A0\uFE0F", "warning", 8);
    }
    checkWinLoss() {
      if (this.screen !== "playing") return;
      if (this.prestige >= 100) {
        this.prestige = 100;
        this.screen = "victory";
        this.emit("sfx", "victory");
        return;
      }
      if (this.treasury < 0) {
        this.treasury = 0;
        this.screen = "gameover";
        this.lossReason = "The Royal Treasury of Timbuktu went bankrupt and could no longer sustain the caravans.";
        this.emit("sfx", "inflation");
        return;
      }
      if (this.prestige <= 0) {
        this.prestige = 0;
        this.screen = "gameover";
        this.lossReason = "City Reputation collapsed after harsh taxation drove merchants away from Timbuktu.";
        this.emit("sfx", "inflation");
      }
    }
    pushToast(nodeId, text, color) {
      this.emit("toast", { id: this.nextToastId++, nodeId, text, color });
    }
    showBanner(text, icon, tone, durationSec) {
      this.currentBanner = { text, icon, tone };
      this.bannerTimer = durationSec;
      this.emit("banner", this.currentBanner);
    }
    getSnapshot() {
      const year = 1321 + Math.floor(this.elapsedSec / ECONOMY.secPerYear);
      return {
        screen: this.screen,
        score: Math.round(this.prestige * 10 + this.treasury),
        treasury: Math.round(this.treasury),
        salt: Math.round(this.salt),
        gold: Math.round(this.gold),
        prestige: Math.round(this.prestige),
        cairoValue: Math.round(this.cairoValue),
        inflationActive: this.cairoValue < ECONOMY.cairoInflationThreshold,
        taxLevel: this.taxLevel,
        year,
        elapsedSec: Number(this.elapsedSec.toFixed(2)),
        speedMultiplier: this.speedMultiplier,
        paused: this.paused,
        caravans: this.caravans.map((c) => ({ ...c })),
        commissionedIds: Array.from(this.commissionedIds),
        activeEvent: this.activeEvent ? { ...this.activeEvent } : null,
        pilgrimageTriggered: this.pilgrimageTriggered,
        pilgrimageArrived: this.pilgrimageArrived,
        caravansCompleted: this.caravansCompleted,
        lossReason: this.lossReason,
        lives: this.screen === "gameover" ? 0 : 1,
        player: {
          x: 0.48,
          y: 0.53,
          activeCaravans: this.caravans.length
        }
      };
    }
    emitState() {
      this.emit("state", this.getSnapshot());
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    audio;
    elTreasury = document.getElementById("hud-treasury");
    elSalt = document.getElementById("hud-salt");
    elGold = document.getElementById("hud-gold");
    elPrestigeVal = document.getElementById("hud-prestige-val");
    elPrestigeBar = document.getElementById("hud-prestige-bar");
    elCairoLabel = document.getElementById("hud-cairo-label");
    elCairoVal = document.getElementById("hud-cairo-val");
    elCairoBar = document.getElementById("hud-cairo-bar");
    elCairoPill = document.getElementById("cairo-meter-pill");
    elYear = document.getElementById("hud-year");
    btnSpeed = document.getElementById("btn-speed");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    btnRestart = document.getElementById("btn-restart");
    btnSalt = document.getElementById("btn-dispatch-salt");
    subSalt = document.getElementById("sub-dispatch-salt");
    btnBarter = document.getElementById("btn-dispatch-barter");
    subBarter = document.getElementById("sub-dispatch-barter");
    btnCairo = document.getElementById("btn-dispatch-cairo");
    subCairo = document.getElementById("sub-dispatch-cairo");
    btnSankore = document.getElementById("btn-sankore");
    subSankore = document.getElementById("sub-sankore");
    sankoreDrawer = document.getElementById("sankore-drawer");
    sankoreList = document.getElementById("sankore-list");
    btnCloseSankore = document.getElementById("btn-close-sankore");
    eventBanner = document.getElementById("event-banner");
    eventBannerIcon = document.getElementById("event-banner-icon");
    eventBannerText = document.getElementById("event-banner-text");
    hudRoot = document.getElementById("hud-root");
    titleModal = document.getElementById("title-modal");
    btnStartGame = document.getElementById("btn-start-game");
    helpModal = document.getElementById("help-modal");
    btnCloseHelp = document.getElementById("btn-close-help");
    endModal = document.getElementById("end-modal");
    endEyebrow = document.getElementById("end-eyebrow");
    endTitle = document.getElementById("end-title");
    endSummary = document.getElementById("end-summary");
    endStatTreasury = document.getElementById("end-stat-treasury");
    endStatTexts = document.getElementById("end-stat-texts");
    endStatCaravans = document.getElementById("end-stat-caravans");
    endStatYear = document.getElementById("end-stat-year");
    btnPlayAgain = document.getElementById("btn-play-again");
    taxButtons = Array.from(
      document.querySelectorAll(".tax-btn")
    );
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
      this.render(this.sim.getSnapshot());
    }
    bindEvents() {
      const unlockAudio = () => this.audio.unlockAndStartBgm();
      this.btnStartGame.addEventListener("click", () => {
        unlockAudio();
        this.audio.playSfx("click");
        this.sim.startGame();
      });
      this.btnPlayAgain.addEventListener("click", () => {
        unlockAudio();
        this.audio.playSfx("click");
        this.sankoreDrawer.classList.remove("open");
        this.sim.restart();
      });
      this.btnRestart.addEventListener("click", () => {
        unlockAudio();
        this.audio.playSfx("click");
        this.sankoreDrawer.classList.remove("open");
        this.sim.restart();
      });
      this.btnSpeed.addEventListener("click", () => {
        unlockAudio();
        this.sim.toggleSpeed();
      });
      this.btnPause.addEventListener("click", () => {
        unlockAudio();
        this.audio.playSfx("click");
        this.sim.setPaused(!this.sim.paused);
      });
      this.btnMute.addEventListener("click", () => {
        unlockAudio();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      this.btnHelp.addEventListener("click", () => {
        unlockAudio();
        this.audio.playSfx("click");
        this.helpModal.classList.remove("hidden");
        if (this.sim.screen === "playing") this.sim.setPaused(true);
      });
      this.btnCloseHelp.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.helpModal.classList.add("hidden");
        if (this.sim.screen === "playing") this.sim.setPaused(false);
      });
      this.btnSalt.addEventListener("click", () => {
        unlockAudio();
        this.sim.dispatch("salt_run");
      });
      this.btnBarter.addEventListener("click", () => {
        unlockAudio();
        this.sim.dispatch("silent_barter");
      });
      this.btnCairo.addEventListener("click", () => {
        unlockAudio();
        this.sim.dispatch("cairo_export");
      });
      for (const btn of this.taxButtons) {
        btn.addEventListener("click", () => {
          unlockAudio();
          const level = btn.dataset.tax;
          if (level) this.sim.setTax(level);
        });
      }
      this.btnSankore.addEventListener("click", () => {
        unlockAudio();
        this.audio.playSfx("click");
        this.toggleSankoreDrawer();
      });
      this.btnCloseSankore.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sankoreDrawer.classList.remove("open");
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === " " && this.sim.screen === "playing") {
          e.preventDefault();
          this.sim.setPaused(!this.sim.paused);
        } else if (e.key === "1" && this.sim.screen === "playing") {
          unlockAudio();
          this.sim.dispatch("salt_run");
        } else if (e.key === "2" && this.sim.screen === "playing") {
          unlockAudio();
          this.sim.dispatch("silent_barter");
        } else if (e.key === "3" && this.sim.screen === "playing") {
          unlockAudio();
          this.sim.dispatch("cairo_export");
        } else if (e.key === "Escape") {
          this.sankoreDrawer.classList.remove("open");
          this.helpModal.classList.add("hidden");
        }
      });
      this.sim.on("state", (snap) => this.render(snap));
      this.sim.on("sfx", (key) => this.audio.playSfx(key));
      this.sim.on("banner", (payload) => {
        if (!payload) {
          this.eventBanner.classList.remove("visible", "warning", "royal");
          return;
        }
        this.eventBannerIcon.textContent = payload.icon;
        this.eventBannerText.textContent = payload.text;
        this.eventBanner.classList.remove("warning", "royal");
        if (payload.tone === "warning") this.eventBanner.classList.add("warning");
        if (payload.tone === "royal") this.eventBanner.classList.add("royal");
        this.eventBanner.classList.add("visible");
      });
    }
    toggleSankoreDrawer(forceOpen) {
      const open = forceOpen !== void 0 ? forceOpen : !this.sankoreDrawer.classList.contains("open");
      this.sankoreDrawer.classList.toggle("open", open);
      if (open) this.renderSankoreList(this.sim.getSnapshot());
    }
    render(snap) {
      this.hudRoot.classList.toggle("hud-hidden", snap.screen !== "playing");
      this.titleModal.classList.toggle("hidden", snap.screen !== "title");
      const isEnded = snap.screen === "victory" || snap.screen === "gameover";
      this.endModal.classList.toggle("hidden", !isEnded);
      if (isEnded) {
        this.sankoreDrawer.classList.remove("open");
        if (snap.screen === "victory") {
          this.endEyebrow.textContent = "Golden Age of the Mali Empire";
          this.endTitle.textContent = "Jewel of the Sahara";
          this.endSummary.textContent = "Sankore University stands as the beacon of West African scholarship, funded by your wise Saharan trade stewardship.";
        } else {
          this.endEyebrow.textContent = "Reign Ended";
          this.endTitle.textContent = "The Caravans Fall Silent";
          this.endSummary.textContent = snap.lossReason || "The markets of Timbuktu could no longer sustain the royal treasury.";
        }
        this.endStatTreasury.textContent = `${snap.treasury}g`;
        this.endStatTexts.textContent = `${snap.commissionedIds.length}/${MANUSCRIPTS.length}`;
        this.endStatCaravans.textContent = `${snap.caravansCompleted}`;
        this.endStatYear.textContent = `${snap.year} CE`;
      }
      this.elTreasury.textContent = `${snap.treasury}g`;
      this.elTreasury.classList.toggle("danger", snap.treasury < 40);
      this.elSalt.textContent = `${snap.salt}`;
      this.elGold.textContent = `${snap.gold}`;
      this.elYear.textContent = `${snap.year} CE`;
      this.elPrestigeVal.textContent = `${snap.prestige}%`;
      this.elPrestigeBar.style.width = `${Math.max(0, Math.min(100, snap.prestige))}%`;
      this.elCairoVal.textContent = `${snap.cairoValue}%`;
      const cairoPct = Math.max(6, Math.min(100, snap.cairoValue / 115 * 100));
      this.elCairoBar.style.width = `${cairoPct}%`;
      this.elCairoBar.classList.remove("coin-healthy", "coin-heated", "coin-inflated");
      if (snap.cairoValue >= 75) {
        this.elCairoBar.classList.add("coin-healthy");
        this.elCairoLabel.textContent = "Cairo Coin Value";
        this.elCairoPill.classList.remove("inflated-pulse");
      } else if (snap.cairoValue >= 55) {
        this.elCairoBar.classList.add("coin-heated");
        this.elCairoLabel.textContent = "Cairo Heated";
        this.elCairoPill.classList.remove("inflated-pulse");
      } else {
        this.elCairoBar.classList.add("coin-inflated");
        this.elCairoLabel.textContent = "INFLATION!";
        this.elCairoPill.classList.add("inflated-pulse");
      }
      this.btnSpeed.textContent = `${snap.speedMultiplier}\xD7`;
      this.btnSpeed.classList.toggle("active", snap.speedMultiplier === 2);
      this.btnPause.textContent = snap.paused ? "\u25B6" : "II";
      this.btnPause.classList.toggle("active", snap.paused);
      this.btnMute.textContent = this.audio.isMuted() ? "\u266A Off" : "\u266A On";
      const saltCost = this.sim.getSaltDispatchCost();
      const estPayout = this.sim.getEstimatedCairoPayout();
      const atCap = this.sim.getActivePlayerCaravanCount() >= ECONOMY.maxActivePlayerCaravans;
      const playing = snap.screen === "playing";
      this.subSalt.textContent = `-${saltCost}g \u2192 +${ECONOMY.saltRunYield} Salt`;
      this.btnSalt.disabled = !playing || atCap || snap.treasury < saltCost;
      const barterYield = Math.round(
        ECONOMY.barterGoldYield * (this.sim.hasBonus("barter_yield") ? 1.25 : 1)
      );
      this.subBarter.textContent = `${ECONOMY.barterSaltCost} Salt \u2192 +${barterYield} Gold`;
      this.btnBarter.disabled = !playing || atCap || snap.salt < ECONOMY.barterSaltCost;
      this.subCairo.textContent = `${ECONOMY.cairoGoldAmount} Gold \u2192 ~${estPayout}g`;
      this.btnCairo.disabled = !playing || atCap || snap.gold < ECONOMY.cairoGoldAmount;
      this.btnCairo.classList.toggle("warn-btn", snap.inflationActive);
      for (const btn of this.taxButtons) {
        btn.classList.toggle("active", btn.dataset.tax === snap.taxLevel);
      }
      this.subSankore.textContent = `${snap.commissionedIds.length}/${MANUSCRIPTS.length} Texts \xB7 Fund`;
      if (this.sankoreDrawer.classList.contains("open")) {
        this.renderSankoreList(snap);
      }
    }
    renderSankoreList(snap) {
      this.sankoreList.innerHTML = "";
      for (const ms of MANUSCRIPTS) {
        const owned = snap.commissionedIds.includes(ms.id);
        const card = document.createElement("div");
        card.className = `manuscript-card${owned ? " owned" : ""}`;
        const info = document.createElement("div");
        info.className = "ms-info";
        info.innerHTML = `<span class="ms-name">${ms.title}</span><span class="ms-desc">+${ms.prestigeGain}% Prestige \xB7 ${ms.bonusText}</span>`;
        card.appendChild(info);
        if (owned) {
          const tag = document.createElement("span");
          tag.className = "ms-owned-tag";
          tag.textContent = "\u2713 Archived";
          card.appendChild(tag);
        } else {
          const btn = document.createElement("button");
          btn.className = "ms-btn";
          btn.textContent = `${ms.cost}g`;
          btn.disabled = snap.treasury < ms.cost || snap.screen !== "playing";
          btn.addEventListener("click", () => this.sim.commission(ms.id));
          card.appendChild(btn);
        }
        this.sankoreList.appendChild(card);
      }
      const endowCard = document.createElement("div");
      endowCard.className = "manuscript-card";
      const endowInfo = document.createElement("div");
      endowInfo.className = "ms-info";
      endowInfo.innerHTML = `<span class="ms-name">Endow Sankore Scholars</span><span class="ms-desc">Repeatable patronage \xB7 +${ECONOMY.endowPrestigeGain}% Prestige</span>`;
      endowCard.appendChild(endowInfo);
      const endowBtn = document.createElement("button");
      endowBtn.className = "ms-btn";
      endowBtn.textContent = `${ECONOMY.endowCost}g`;
      endowBtn.disabled = snap.treasury < ECONOMY.endowCost || snap.screen !== "playing";
      endowBtn.addEventListener("click", () => this.sim.endowScholars());
      endowCard.appendChild(endowBtn);
      this.sankoreList.appendChild(endowCard);
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const audio = new GameAudio();
    void audio.preload();
    const sim = new CaravanSimulation();
    const hud = new HudController(sim, audio);
    const mapScene = new MapScene();
    const handleNodeClick = (nodeId) => {
      audio.unlockAndStartBgm();
      if (sim.screen !== "playing") return;
      if (nodeId === "taghaza") {
        sim.dispatch("salt_run");
      } else if (nodeId === "goldfields") {
        sim.dispatch("silent_barter");
      } else if (nodeId === "cairo") {
        sim.dispatch("cairo_export");
      } else if (nodeId === "timbuktu") {
        audio.playSfx("click");
        hud.toggleSankoreDrawer();
      }
    };
    mapScene.bindSimulation(sim, handleNodeClick);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#23140b",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startGame() {
        sim.startGame();
      },
      restart() {
        sim.restart();
      },
      dispatch(kind) {
        return sim.dispatch(kind);
      },
      setTax(level) {
        sim.setTax(level);
      },
      commission(manuscriptId) {
        return sim.commission(manuscriptId);
      },
      endowScholars() {
        return sim.endowScholars();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLU03dDlReC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL2NvbmZpZy50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgQ2FyYXZhblNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvSHVkQ29udHJvbGxlcic7XG5pbXBvcnQgdHlwZSB7IE5vZGVJZCwgVGF4TGV2ZWwgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBsb2NhbCBTcGVjdHJhbCBAZm9udC1mYWNlIHRvIGxvYWQgYmVmb3JlIENhbnZhcyB0ZXh0IHJlbmRlcnNcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCBncmFjZWZ1bGx5IHdpdGggZmFsbGJhY2sgc2VyaWZcbiAgICB9XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3Qgc2ltID0gbmV3IENhcmF2YW5TaW11bGF0aW9uKCk7XG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHNpbSwgYXVkaW8pO1xuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuXG4gIGNvbnN0IGhhbmRsZU5vZGVDbGljayA9IChub2RlSWQ6IE5vZGVJZCkgPT4ge1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgaWYgKHNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmIChub2RlSWQgPT09ICd0YWdoYXphJykge1xuICAgICAgc2ltLmRpc3BhdGNoKCdzYWx0X3J1bicpO1xuICAgIH0gZWxzZSBpZiAobm9kZUlkID09PSAnZ29sZGZpZWxkcycpIHtcbiAgICAgIHNpbS5kaXNwYXRjaCgnc2lsZW50X2JhcnRlcicpO1xuICAgIH0gZWxzZSBpZiAobm9kZUlkID09PSAnY2Fpcm8nKSB7XG4gICAgICBzaW0uZGlzcGF0Y2goJ2NhaXJvX2V4cG9ydCcpO1xuICAgIH0gZWxzZSBpZiAobm9kZUlkID09PSAndGltYnVrdHUnKSB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgaHVkLnRvZ2dsZVNhbmtvcmVEcmF3ZXIoKTtcbiAgICB9XG4gIH07XG5cbiAgbWFwU2NlbmUuYmluZFNpbXVsYXRpb24oc2ltLCBoYW5kbGVOb2RlQ2xpY2spO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMjMxNDBiJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBSZWdpc3RlciBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgIHNpbS5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBzaW0ucmVzdGFydCgpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2goa2luZDogJ3NhbHRfcnVuJyB8ICdzaWxlbnRfYmFydGVyJyB8ICdjYWlyb19leHBvcnQnKSB7XG4gICAgICByZXR1cm4gc2ltLmRpc3BhdGNoKGtpbmQpO1xuICAgIH0sXG4gICAgc2V0VGF4KGxldmVsOiBUYXhMZXZlbCkge1xuICAgICAgc2ltLnNldFRheChsZXZlbCk7XG4gICAgfSxcbiAgICBjb21taXNzaW9uKG1hbnVzY3JpcHRJZDogc3RyaW5nKSB7XG4gICAgICByZXR1cm4gc2ltLmNvbW1pc3Npb24obWFudXNjcmlwdElkKTtcbiAgICB9LFxuICAgIGVuZG93U2Nob2xhcnMoKSB7XG4gICAgICByZXR1cm4gc2ltLmVuZG93U2Nob2xhcnMoKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnY29pbidcbiAgfCAnY2FyYXZhbl9iZWxsJ1xuICB8ICdtYW51c2NyaXB0J1xuICB8ICdpbmZsYXRpb24nXG4gIHwgJ3NhbmRzdG9ybSdcbiAgfCAnY2xpY2snXG4gIHwgJ3BpbGdyaW1hZ2UnXG4gIHwgJ3ZpY3RvcnknO1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzYsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3RpbWJ1a3R1X211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tZ3IubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3NhaGFyYS5tcDMnLFxuICAgICAgY29pbjogJ2Fzc2V0cy9hdWRpby9zZnhfY29pbi53YXYnLFxuICAgICAgY2FyYXZhbl9iZWxsOiAnYXNzZXRzL2F1ZGlvL3NmeF9jYXJhdmFuX2JlbGwud2F2JyxcbiAgICAgIG1hbnVzY3JpcHQ6ICdhc3NldHMvYXVkaW8vc2Z4X21hbnVzY3JpcHQud2F2JyxcbiAgICAgIGluZmxhdGlvbjogJ2Fzc2V0cy9hdWRpby9zZnhfaW5mbGF0aW9uLndhdicsXG4gICAgICBzYW5kc3Rvcm06ICdhc3NldHMvYXVkaW8vc2Z4X3NhbmRzdG9ybS53YXYnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICBwaWxncmltYWdlOiAnYXNzZXRzL2F1ZGlvL3NmeF9waWxncmltYWdlLndhdicsXG4gICAgICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuOCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoa2V5LCB7IHZvbHVtZSwgaml0dGVyOiAwLjA1IH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBNQVBfTk9ERVMsIE1BUF9SRUZfSEVJR0hULCBNQVBfUkVGX1dJRFRILCBST1VURVMgfSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHR5cGUgeyBDYXJhdmFuU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBDYXJhdmFuRW50aXR5LCBGbG9hdGluZ1RvYXN0LCBOb2RlSWQsIFJvdXRlSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBOb2RlVmlzdWFsIHtcbiAgaWQ6IE5vZGVJZDtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHNoYWRvdzogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhYmVsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgdGl0bGVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3ViVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmludGVyZmFjZSBDYXJhdmFuVmlzdWFsIHtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgYmFkZ2VUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgYm9iUGhhc2U6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBDYXJhdmFuU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBvbk5vZGVDbGljayE6IChub2RlSWQ6IE5vZGVJZCkgPT4gdm9pZDtcblxuICBwcml2YXRlIG1hcEltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHJvdXRlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY2Fpcm9NZXRlckdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHN0b3JtR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaGF6ZU92ZXJsYXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuXG4gIHByaXZhdGUgbm9kZVZpc3VhbHM6IFBhcnRpYWw8UmVjb3JkPE5vZGVJZCwgTm9kZVZpc3VhbD4+ID0ge307XG4gIHByaXZhdGUgY2FyYXZhblZpc3VhbHMgPSBuZXcgTWFwPG51bWJlciwgQ2FyYXZhblZpc3VhbD4oKTtcblxuICAvLyBQcm9qZWN0aW9uIHRyYW5zZm9ybSBmb3IgcmVzcG9uc2l2ZSBtYXAgZnJhbWluZ1xuICBwcml2YXRlIG1hcExlZnQgPSAwO1xuICBwcml2YXRlIG1hcFRvcCA9IDA7XG4gIHByaXZhdGUgbWFwRGlzcGxheVcgPSAxMjgwO1xuICBwcml2YXRlIG1hcERpc3BsYXlIID0gNjQwO1xuICBwcml2YXRlIG1hcFNjYWxlID0gMTtcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG4gIHByaXZhdGUgaG92ZXJlZE5vZGU6IE5vZGVJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG4gIHByaXZhdGUgdG9hc3RMaXN0ZW5lcj86ICh0b2FzdDogRmxvYXRpbmdUb2FzdCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU2ltdWxhdGlvbihcbiAgICBzaW06IENhcmF2YW5TaW11bGF0aW9uLFxuICAgIG9uTm9kZUNsaWNrOiAobm9kZUlkOiBOb2RlSWQpID0+IHZvaWQsXG4gICk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25Ob2RlQ2xpY2sgPSBvbk5vZGVDbGljaztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2FoYXJhX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvc2FoYXJhX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25vZGVfdGltYnVrdHUnLCAnYXNzZXRzL3Nwcml0ZXMvbm9kZV90aW1idWt0dS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25vZGVfdGFnaGF6YScsICdhc3NldHMvc3ByaXRlcy9ub2RlX3RhZ2hhemEucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdub2RlX2dvbGRmaWVsZHMnLCAnYXNzZXRzL3Nwcml0ZXMvbm9kZV9nb2xkZmllbGRzLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbm9kZV9jYWlybycsICdhc3NldHMvc3ByaXRlcy9ub2RlX2NhaXJvLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2FyYXZhbl90b3VhcmVnJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcmF2YW5fdG91YXJlZy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhcmF2YW5fcm95YWwnLCAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZhbl9yb3lhbC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jYXJhdmFuVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMubm9kZVZpc3VhbHMgPSB7fTtcblxuICAgIC8vIEJhc2UgZGVzZXJ0IG1hcCBiYWNrZ3JvdW5kXG4gICAgdGhpcy5tYXBJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdzYWhhcmFfbWFwJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDApO1xuXG4gICAgLy8gUm91dGUgbGluZXMgbGF5ZXJcbiAgICB0aGlzLnJvdXRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuXG4gICAgLy8gQnVpbGQgYWxsIDQgaW50ZXJhY3RpdmUgdHJhZGUgbm9kZXNcbiAgICAoT2JqZWN0LmtleXMoTUFQX05PREVTKSBhcyBOb2RlSWRbXSkuZm9yRWFjaCgoaWQpID0+IHtcbiAgICAgIGNvbnN0IGNmZyA9IE1BUF9OT0RFU1tpZF07XG4gICAgICBjb25zdCBzaGFkb3cgPSB0aGlzLmFkZFxuICAgICAgICAuZWxsaXBzZSgwLCAwLCAxMjAsIDQ4LCAweDIyMTAwNiwgMC4zNClcbiAgICAgICAgLnNldERlcHRoKDMpO1xuXG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCAwLCA1NiwgMHhmOGQ0NmIsIDAuMClcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhmOGQ0NmIsIDAuNjUpXG4gICAgICAgIC5zZXREZXB0aCg0KTtcblxuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsIGNmZy5zcHJpdGVLZXkpXG4gICAgICAgIC5zZXRPcmlnaW4oY2ZnLm9yaWdpblgsIGNmZy5vcmlnaW5ZKVxuICAgICAgICAuc2V0RGVwdGgoNSlcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgdGhpcy5ob3ZlcmVkTm9kZSA9IGlkO1xuICAgICAgfSk7XG4gICAgICBzcHJpdGUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmhvdmVyZWROb2RlID09PSBpZCkgdGhpcy5ob3ZlcmVkTm9kZSA9IG51bGw7XG4gICAgICB9KTtcbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICAgIHNjYWxlWDogc3ByaXRlLnNjYWxlWCAqIDEuMDksXG4gICAgICAgICAgc2NhbGVZOiBzcHJpdGUuc2NhbGVZICogMS4wOSxcbiAgICAgICAgICBkdXJhdGlvbjogOTUsXG4gICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMub25Ob2RlQ2xpY2soaWQpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IGxhYmVsQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE0KTtcbiAgICAgIGNvbnN0IHRpdGxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIGNmZy5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmOGU5Y2InLFxuICAgICAgICAgIHN0cm9rZTogJyMxZjEwMDYnLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgICAgY29uc3Qgc3ViVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIGNmZy5zdWJ0aXRsZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgY29sb3I6IGNmZy5hY2NlbnRDb2xvcixcbiAgICAgICAgICBzdHJva2U6ICcjMWYxMDA2JyxcbiAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDIsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxNSk7XG5cbiAgICAgIHRoaXMubm9kZVZpc3VhbHNbaWRdID0ge1xuICAgICAgICBpZCxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBzaGFkb3csXG4gICAgICAgIHJpbmcsXG4gICAgICAgIGxhYmVsQmcsXG4gICAgICAgIHRpdGxlVGV4dCxcbiAgICAgICAgc3ViVGV4dCxcbiAgICAgIH07XG4gICAgfSk7XG5cbiAgICAvLyBEaWVnZXRpYyBsdW1pbm91cyBjb2luLXZhbHVlIG1ldGVyIGJlc2lkZSBDYWlyb1xuICAgIHRoaXMuY2Fpcm9NZXRlckdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNik7XG5cbiAgICAvLyBTYW5kc3Rvcm0gc3dpcmwgJiBIYXJtYXR0YW4gaGF6ZSBsYXllcnNcbiAgICB0aGlzLnN0b3JtR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIyKTtcbiAgICB0aGlzLmhhemVPdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgdGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQsIDB4ZDhhMzU0LCAwKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldERlcHRoKDIwKTtcblxuICAgIC8vIExpc3RlbiB0byBmbG9hdGluZyB0cmFuc2FjdGlvbiB0b2FzdHNcbiAgICB0aGlzLnRvYXN0TGlzdGVuZXIgPSAodG9hc3Q6IEZsb2F0aW5nVG9hc3QpID0+IHRoaXMuc3Bhd25GbG9hdGluZ1RvYXN0KHRvYXN0KTtcbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCB0aGlzLnRvYXN0TGlzdGVuZXIpO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBsYXlvdXRcbiAgICB0aGlzLnVwZGF0ZUxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLnVwZGF0ZUxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgaWYgKHRoaXMudG9hc3RMaXN0ZW5lcikgdGhpcy5zaW0ub2ZmKCd0b2FzdCcsIHRoaXMudG9hc3RMaXN0ZW5lcik7XG4gICAgICB0aGlzLmNhcmF2YW5WaXN1YWxzLmNsZWFyKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUxheW91dCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gQ292ZXIgdGhlIHZpZXdwb3J0IGNsZWFubHkgd2hpbGUga2VlcGluZyBhbGwgNCB0cmFkZSBub2RlcyBpbnNpZGUgc2FmZSBIVUQgYm91bmRzXG4gICAgY29uc3Qgc2NhbGVDb3ZlciA9IE1hdGgubWF4KHZpZXdXIC8gTUFQX1JFRl9XSURUSCwgdmlld0ggLyBNQVBfUkVGX0hFSUdIVCk7XG4gICAgY29uc3Qgc2NhbGVGaXQgPSBNYXRoLm1pbih2aWV3VyAvIE1BUF9SRUZfV0lEVEgsIHZpZXdIIC8gTUFQX1JFRl9IRUlHSFQpO1xuICAgIC8vIEJsZW5kIHNsaWdodGx5IHRvd2FyZCBjb3ZlciBzbyB0aGVyZSBhcmUgbmV2ZXIgYmxhY2sgbGV0dGVyYm94IGJhcnMsIHdoaWxlIGtlZXBpbmcgbm9kZXMgZnJhbWVkXG4gICAgdGhpcy5tYXBTY2FsZSA9IE1hdGgubWF4KHNjYWxlQ292ZXIsIHNjYWxlRml0KTtcbiAgICB0aGlzLm1hcERpc3BsYXlXID0gTUFQX1JFRl9XSURUSCAqIHRoaXMubWFwU2NhbGU7XG4gICAgdGhpcy5tYXBEaXNwbGF5SCA9IE1BUF9SRUZfSEVJR0hUICogdGhpcy5tYXBTY2FsZTtcbiAgICB0aGlzLm1hcExlZnQgPSAodmlld1cgLSB0aGlzLm1hcERpc3BsYXlXKSAqIDAuNTtcbiAgICB0aGlzLm1hcFRvcCA9ICh2aWV3SCAtIHRoaXMubWFwRGlzcGxheUgpICogMC41O1xuXG4gICAgdGhpcy5tYXBJbWFnZVxuICAgICAgLnNldFBvc2l0aW9uKHRoaXMubWFwTGVmdCwgdGhpcy5tYXBUb3ApXG4gICAgICAuc2V0RGlzcGxheVNpemUodGhpcy5tYXBEaXNwbGF5VywgdGhpcy5tYXBEaXNwbGF5SCk7XG5cbiAgICB0aGlzLmhhemVPdmVybGF5LnNldFNpemUodmlld1csIHZpZXdIKTtcblxuICAgIC8vIFBvc2l0aW9uIG5vZGVzXG4gICAgY29uc3QgY29tcGFjdCA9IHZpZXdXIDwgOTAwIHx8IHZpZXdIIDwgNDgwO1xuICAgIGNvbnN0IG5vZGVTY2FsZUZhY3RvciA9IHRoaXMubWFwU2NhbGUgKiAoY29tcGFjdCA/IDAuODUgOiAxLjApO1xuXG4gICAgKE9iamVjdC5rZXlzKE1BUF9OT0RFUykgYXMgTm9kZUlkW10pLmZvckVhY2goKGlkKSA9PiB7XG4gICAgICBjb25zdCBjZmcgPSBNQVBfTk9ERVNbaWRdO1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5ub2RlVmlzdWFsc1tpZF07XG4gICAgICBpZiAoIXZpcykgcmV0dXJuO1xuICAgICAgY29uc3QgcHQgPSB0aGlzLm5vcm1Ub1NjcmVlbihjZmcubngsIGNmZy5ueSk7XG5cbiAgICAgIHZpcy5zcHJpdGUuc2V0UG9zaXRpb24ocHQueCwgcHQueSkuc2V0U2NhbGUoY2ZnLmJhc2VTY2FsZSAqIG5vZGVTY2FsZUZhY3Rvcik7XG4gICAgICB2aXMuc2hhZG93XG4gICAgICAgIC5zZXRQb3NpdGlvbihwdC54LCBwdC55ICsgMjQgKiBub2RlU2NhbGVGYWN0b3IpXG4gICAgICAgIC5zZXRTY2FsZShub2RlU2NhbGVGYWN0b3IpO1xuICAgICAgdmlzLnJpbmcuc2V0UG9zaXRpb24ocHQueCwgcHQueSArIDggKiBub2RlU2NhbGVGYWN0b3IpLnNldFNjYWxlKG5vZGVTY2FsZUZhY3Rvcik7XG5cbiAgICAgIGNvbnN0IGxhYmVsWSA9IHB0LnkgKyAoaWQgPT09ICdnb2xkZmllbGRzJyA/IC03MiA6IDY2KSAqIG5vZGVTY2FsZUZhY3RvcjtcbiAgICAgIHZpcy50aXRsZVRleHRcbiAgICAgICAgLnNldFBvc2l0aW9uKHB0LngsIGxhYmVsWSAtIDcpXG4gICAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzEzcHgnIDogJzE1cHgnKTtcbiAgICAgIHZpcy5zdWJUZXh0XG4gICAgICAgIC5zZXRQb3NpdGlvbihwdC54LCBsYWJlbFkgKyA5KVxuICAgICAgICAuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxMHB4JyA6ICcxMXB4Jyk7XG5cbiAgICAgIGNvbnN0IHBpbGxXID0gTWF0aC5tYXgodmlzLnRpdGxlVGV4dC53aWR0aCwgdmlzLnN1YlRleHQud2lkdGgpICsgMjI7XG4gICAgICBjb25zdCBwaWxsSCA9IDM0O1xuICAgICAgdmlzLmxhYmVsQmcuY2xlYXIoKTtcbiAgICAgIHZpcy5sYWJlbEJnLmZpbGxTdHlsZSgweDI2MTQwYSwgMC44NCk7XG4gICAgICB2aXMubGFiZWxCZy5maWxsUm91bmRlZFJlY3QocHQueCAtIHBpbGxXIC8gMiwgbGFiZWxZIC0gcGlsbEggLyAyLCBwaWxsVywgcGlsbEgsIDgpO1xuICAgICAgdmlzLmxhYmVsQmcubGluZVN0eWxlKDEuNCwgMHhlOGI1NTgsIDAuNzIpO1xuICAgICAgdmlzLmxhYmVsQmcuc3Ryb2tlUm91bmRlZFJlY3QocHQueCAtIHBpbGxXIC8gMiwgbGFiZWxZIC0gcGlsbEggLyAyLCBwaWxsVywgcGlsbEgsIDgpO1xuICAgIH0pO1xuICB9XG5cbiAgLyoqXG4gICAqIE1hcHMgbm9ybWFsaXplZCBbMC4uMV0gbWFwIGNvb3JkaW5hdGVzIHRvIHNjcmVlbiBjb29yZGluYXRlcywgY2xhbXBpbmcgc2xpZ2h0bHlcbiAgICogaW5zaWRlIHNhZmUgSFVEIG1hcmdpbnMgc28gYWxsIDQgY2l0aWVzIHN0YXkgY2xpY2thYmxlIG9uIGV2ZXJ5IHZpZXdwb3J0IHJhdGlvLlxuICAgKi9cbiAgcHJpdmF0ZSBub3JtVG9TY3JlZW4obng6IG51bWJlciwgbnk6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3Qgdmlld1cgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IHZpZXdIID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgY29uc3QgcmF3WCA9IHRoaXMubWFwTGVmdCArIG54ICogdGhpcy5tYXBEaXNwbGF5VztcbiAgICBjb25zdCByYXdZID0gdGhpcy5tYXBUb3AgKyBueSAqIHRoaXMubWFwRGlzcGxheUg7XG4gICAgY29uc3QgcGFkWCA9IE1hdGgubWF4KDY0LCB2aWV3VyAqIDAuMDgpO1xuICAgIGNvbnN0IHBhZFRvcCA9IE1hdGgubWF4KDgyLCB2aWV3SCAqIDAuMTYpO1xuICAgIGNvbnN0IHBhZEJvdCA9IE1hdGgubWF4KDk2LCB2aWV3SCAqIDAuMTkpO1xuICAgIHJldHVybiB7XG4gICAgICB4OiBQaGFzZXIuTWF0aC5DbGFtcChyYXdYLCBwYWRYLCB2aWV3VyAtIHBhZFgpLFxuICAgICAgeTogUGhhc2VyLk1hdGguQ2xhbXAocmF3WSwgcGFkVG9wLCB2aWV3SCAtIHBhZEJvdCksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgc2FtcGxlUm91dGVQb2ludChcbiAgICByb3V0ZUlkOiBSb3V0ZUlkLFxuICAgIGZyb206IE5vZGVJZCxcbiAgICB0bzogTm9kZUlkLFxuICAgIHQ6IG51bWJlcixcbiAgKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgZHg6IG51bWJlcjsgZHk6IG51bWJlciB9IHtcbiAgICBjb25zdCBkZWYgPSBST1VURVNbcm91dGVJZF07XG4gICAgY29uc3QgcDAgPSB0aGlzLm5vcm1Ub1NjcmVlbihNQVBfTk9ERVNbZnJvbV0ubngsIE1BUF9OT0RFU1tmcm9tXS5ueSk7XG4gICAgY29uc3QgcDIgPSB0aGlzLm5vcm1Ub1NjcmVlbihNQVBfTk9ERVNbdG9dLm54LCBNQVBfTk9ERVNbdG9dLm55KTtcbiAgICBjb25zdCBwMSA9IHRoaXMubm9ybVRvU2NyZWVuKGRlZi5jeCwgZGVmLmN5KTtcblxuICAgIGNvbnN0IGludiA9IDEgLSB0O1xuICAgIGNvbnN0IHggPSBpbnYgKiBpbnYgKiBwMC54ICsgMiAqIGludiAqIHQgKiBwMS54ICsgdCAqIHQgKiBwMi54O1xuICAgIGNvbnN0IHkgPSBpbnYgKiBpbnYgKiBwMC55ICsgMiAqIGludiAqIHQgKiBwMS55ICsgdCAqIHQgKiBwMi55O1xuICAgIGNvbnN0IGR4ID0gMiAqIGludiAqIChwMS54IC0gcDAueCkgKyAyICogdCAqIChwMi54IC0gcDEueCk7XG4gICAgY29uc3QgZHkgPSAyICogaW52ICogKHAxLnkgLSBwMC55KSArIDIgKiB0ICogKHAyLnkgLSBwMS55KTtcbiAgICByZXR1cm4geyB4LCB5LCBkeCwgZHkgfTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4xLCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBBZHZhbmNlIHNpbXVsYXRpb25cbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIC8vIERyYXcgYW5pbWF0ZWQgdHJhZGUgcm91dGVzXG4gICAgdGhpcy5kcmF3Um91dGVzKCk7XG5cbiAgICAvLyBQdWxzZSBub2RlIHJpbmdzXG4gICAgKE9iamVjdC5rZXlzKE1BUF9OT0RFUykgYXMgTm9kZUlkW10pLmZvckVhY2goKGlkKSA9PiB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLm5vZGVWaXN1YWxzW2lkXTtcbiAgICAgIGlmICghdmlzKSByZXR1cm47XG4gICAgICBjb25zdCBpc0hvdmVyID0gdGhpcy5ob3ZlcmVkTm9kZSA9PT0gaWQ7XG4gICAgICBjb25zdCBwdWxzZSA9IDAuNTUgKyAwLjM1ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuOCArIChpZCA9PT0gJ3RpbWJ1a3R1JyA/IDAgOiAxLjQpKTtcbiAgICAgIHZpcy5yaW5nLnNldEFscGhhKGlzSG92ZXIgPyAwLjk1IDogcHVsc2UgKiAwLjQ1KTtcbiAgICAgIHZpcy5yaW5nLnNldFN0cm9rZVN0eWxlKGlzSG92ZXIgPyAzLjUgOiAyLCBpc0hvdmVyID8gMHhmZmU4OWUgOiAweGQ4OWIzYywgaXNIb3ZlciA/IDAuOTUgOiAwLjU1KTtcbiAgICB9KTtcblxuICAgIC8vIERyYXcgZGllZ2V0aWMgbHVtaW5vdXMgQ2Fpcm8gQ29pbi1WYWx1ZSBhcmMgcmlnaHQgb3ZlciBDYWlyb1xuICAgIHRoaXMuZHJhd0RpZWdldGljQ2Fpcm9NZXRlcigpO1xuXG4gICAgLy8gU3luYyBjYXJhdmFuIHNwcml0ZXNcbiAgICB0aGlzLnN5bmNDYXJhdmFucyhkdCk7XG5cbiAgICAvLyBXZWF0aGVyIFZGWFxuICAgIHRoaXMuZHJhd1dlYXRoZXJWZngoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JvdXRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5yb3V0ZUdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIGNvbnN0IHN0b3JtUm91dGUgPVxuICAgICAgdGhpcy5zaW0uYWN0aXZlRXZlbnQ/LmtpbmQgPT09ICdzYW5kc3Rvcm0nID8gdGhpcy5zaW0uYWN0aXZlRXZlbnQuYWZmZWN0ZWRSb3V0ZSA6IG51bGw7XG5cbiAgICAoT2JqZWN0LmtleXMoUk9VVEVTKSBhcyBSb3V0ZUlkW10pLmZvckVhY2goKHJvdXRlSWQpID0+IHtcbiAgICAgIGNvbnN0IGRlZiA9IFJPVVRFU1tyb3V0ZUlkXTtcbiAgICAgIGNvbnN0IGlzU3Rvcm0gPSBzdG9ybVJvdXRlID09PSByb3V0ZUlkO1xuICAgICAgY29uc3QgYmFzZUNvbG9yID0gaXNTdG9ybSA/IDB4ZTA1NTM4IDogMHhmMmM2NmQ7XG4gICAgICBjb25zdCBzdGVwcyA9IDI2O1xuXG4gICAgICAvLyBTb2Z0IHdhcm0gdW5kZXJnbG93IHBhdGhcbiAgICAgIGcubGluZVN0eWxlKDYgKiB0aGlzLm1hcFNjYWxlLCAweDNiMjAwZCwgMC4zNCk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgICBjb25zdCBwdCA9IHRoaXMuc2FtcGxlUm91dGVQb2ludChyb3V0ZUlkLCBkZWYuZnJvbSwgZGVmLnRvLCBpIC8gc3RlcHMpO1xuICAgICAgICBpZiAoaSA9PT0gMCkgZy5tb3ZlVG8ocHQueCwgcHQueSk7XG4gICAgICAgIGVsc2UgZy5saW5lVG8ocHQueCwgcHQueSk7XG4gICAgICB9XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gQW5pbWF0ZWQgbWFyY2hpbmcgZ29sZGVuIGRhc2hlc1xuICAgICAgY29uc3Qgb2Zmc2V0ID0gKHRoaXMuYW5pbVRpbWUgKiAwLjM1KSAlIDE7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE4OyBpKyspIHtcbiAgICAgICAgY29uc3QgdDAgPSAoaSAvIDE4ICsgb2Zmc2V0ICogKDEgLyAxOCkpICUgMTtcbiAgICAgICAgY29uc3QgdDEgPSBNYXRoLm1pbigxLCB0MCArIDAuMDI4KTtcbiAgICAgICAgY29uc3QgYSA9IHRoaXMuc2FtcGxlUm91dGVQb2ludChyb3V0ZUlkLCBkZWYuZnJvbSwgZGVmLnRvLCB0MCk7XG4gICAgICAgIGNvbnN0IGIgPSB0aGlzLnNhbXBsZVJvdXRlUG9pbnQocm91dGVJZCwgZGVmLmZyb20sIGRlZi50bywgdDEpO1xuICAgICAgICBnLmxpbmVTdHlsZSgyLjYgKiB0aGlzLm1hcFNjYWxlLCBiYXNlQ29sb3IsIGlzU3Rvcm0gPyAwLjg1IDogMC43OCk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKGEueCwgYS55KTtcbiAgICAgICAgZy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0RpZWdldGljQ2Fpcm9NZXRlcigpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5jYWlyb01ldGVyR3JhcGhpY3M7XG4gICAgZy5jbGVhcigpO1xuICAgIGNvbnN0IHB0ID0gdGhpcy5ub3JtVG9TY3JlZW4oTUFQX05PREVTLmNhaXJvLm54LCBNQVBfTk9ERVMuY2Fpcm8ubnkpO1xuICAgIGNvbnN0IHZhbCA9IHRoaXMuc2ltLmNhaXJvVmFsdWU7XG4gICAgY29uc3QgZnJhYyA9IFBoYXNlci5NYXRoLkNsYW1wKHZhbCAvIDExNSwgMC4wNSwgMSk7XG5cbiAgICBjb25zdCBiYXJXID0gODYgKiB0aGlzLm1hcFNjYWxlO1xuICAgIGNvbnN0IGJhckggPSA5ICogdGhpcy5tYXBTY2FsZTtcbiAgICBjb25zdCB4ID0gcHQueCAtIGJhclcgLyAyO1xuICAgIGNvbnN0IHkgPSBwdC55IC0gNzYgKiB0aGlzLm1hcFNjYWxlO1xuXG4gICAgY29uc3QgY29sb3IgPSB2YWwgPj0gNzUgPyAweDdlZjBhNiA6IHZhbCA+PSA1NSA/IDB4ZmZiYTQ5IDogMHhmZjVhNDI7XG4gICAgY29uc3QgZ2xvd0FscGhhID0gMC4yNSArIDAuMiAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAodmFsIDwgNjUgPyA3IDogMi41KSk7XG5cbiAgICAvLyBMdW1pbm91cyBoYWxvXG4gICAgZy5maWxsU3R5bGUoY29sb3IsIGdsb3dBbHBoYSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoeCAtIDQsIHkgLSA0LCBiYXJXICsgOCwgYmFySCArIDgsIDgpO1xuXG4gICAgLy8gQmFja2luZyBwbGF0ZVxuICAgIGcuZmlsbFN0eWxlKDB4MWMwZTA2LCAwLjkpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KHgsIHksIGJhclcsIGJhckgsIDUpO1xuXG4gICAgLy8gRmlsbCBiYXJcbiAgICBnLmZpbGxTdHlsZShjb2xvciwgMSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoeCArIDEuNSwgeSArIDEuNSwgKGJhclcgLSAzKSAqIGZyYWMsIGJhckggLSAzLCA0KTtcblxuICAgIGcubGluZVN0eWxlKDEuMiwgMHhmOGQ0NmIsIDAuOCk7XG4gICAgZy5zdHJva2VSb3VuZGVkUmVjdCh4LCB5LCBiYXJXLCBiYXJILCA1KTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0NhcmF2YW5zKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBjb25zdCBjb21wYWN0ID0gdGhpcy5zY2FsZS53aWR0aCA8IDkwMCB8fCB0aGlzLnNjYWxlLmhlaWdodCA8IDQ4MDtcbiAgICBjb25zdCBiYXNlQ2FyYXZhblNjYWxlID0gdGhpcy5tYXBTY2FsZSAqIChjb21wYWN0ID8gMC4zNiA6IDAuNDIpO1xuXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuc2ltLmNhcmF2YW5zKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKGMuaWQpO1xuICAgICAgbGV0IHZpcyA9IHRoaXMuY2FyYXZhblZpc3VhbHMuZ2V0KGMuaWQpO1xuICAgICAgaWYgKCF2aXMpIHtcbiAgICAgICAgdmlzID0gdGhpcy5jcmVhdGVDYXJhdmFuVmlzdWFsKGMpO1xuICAgICAgICB0aGlzLmNhcmF2YW5WaXN1YWxzLnNldChjLmlkLCB2aXMpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBwdCA9IHRoaXMuc2FtcGxlUm91dGVQb2ludChjLnJvdXRlSWQsIGMuZnJvbSwgYy50bywgYy5wcm9ncmVzcyk7XG4gICAgICB2aXMuYm9iUGhhc2UgKz0gZHQgKiAoYy5raW5kID09PSAncm95YWxfcGlsZ3JpbWFnZScgPyA1LjIgOiA3LjUpO1xuICAgICAgY29uc3QgYm9iWSA9IE1hdGguYWJzKE1hdGguc2luKHZpcy5ib2JQaGFzZSkpICogNC41ICogdGhpcy5tYXBTY2FsZTtcblxuICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwdC54LCBwdC55IC0gYm9iWSk7XG4gICAgICB2aXMuY29udGFpbmVyLnNldERlcHRoKDggKyBNYXRoLmZsb29yKHB0LnkgKiAwLjAxKSk7XG5cbiAgICAgIGNvbnN0IGlzUm95YWwgPSBjLmtpbmQgPT09ICdyb3lhbF9waWxncmltYWdlJztcbiAgICAgIGNvbnN0IHNwcml0ZVNjYWxlID0gaXNSb3lhbCA/IGJhc2VDYXJhdmFuU2NhbGUgKiAwLjY4IDogYmFzZUNhcmF2YW5TY2FsZTtcbiAgICAgIHZpcy5zcHJpdGUuc2V0U2NhbGUoc3ByaXRlU2NhbGUpO1xuICAgICAgdmlzLnNwcml0ZS5zZXRGbGlwWChwdC5keCA8IC0xKTtcblxuICAgICAgLy8gVXBkYXRlIGNhcmdvIGljb24gYmFkZ2VcbiAgICAgIGNvbnN0IGljb25NYXA6IFJlY29yZDxDYXJhdmFuRW50aXR5WydjYXJnb0ljb24nXSwgeyBjaGFyOiBzdHJpbmc7IGNvbG9yOiBudW1iZXIgfT4gPSB7XG4gICAgICAgIHNhbHQ6IHsgY2hhcjogJ1x1RDgzRVx1RERDMicsIGNvbG9yOiAweDNiNWZhOCB9LFxuICAgICAgICBnb2xkOiB7IGNoYXI6ICdcdTI3MjgnLCBjb2xvcjogMHhiODcwMWIgfSxcbiAgICAgICAgZGluYXJzOiB7IGNoYXI6ICdcdUQ4M0VcdURFOTknLCBjb2xvcjogMHgyZjhhNTcgfSxcbiAgICAgICAgcm95YWw6IHsgY2hhcjogJ1x1RDgzRFx1REM1MScsIGNvbG9yOiAweDhmMjIzOCB9LFxuICAgICAgICBtaXhlZDogeyBjaGFyOiAnXHVEODNEXHVEQzJBJywgY29sb3I6IDB4NGQzMzFmIH0sXG4gICAgICB9O1xuICAgICAgY29uc3QgYmFkZ2UgPSBpY29uTWFwW2MuY2FyZ29JY29uXTtcbiAgICAgIHZpcy5iYWRnZUJnLnNldEZpbGxTdHlsZShiYWRnZS5jb2xvciwgMC45NCk7XG4gICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoYmFkZ2UuY2hhcik7XG4gICAgfVxuXG4gICAgLy8gQ2xlYW51cCBjb21wbGV0ZWQgY2FyYXZhbnNcbiAgICBmb3IgKGNvbnN0IFtpZCwgdmlzXSBvZiB0aGlzLmNhcmF2YW5WaXN1YWxzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICB2aXMuY29udGFpbmVyLmRlc3Ryb3kodHJ1ZSk7XG4gICAgICAgIHRoaXMuY2FyYXZhblZpc3VhbHMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUNhcmF2YW5WaXN1YWwoYzogQ2FyYXZhbkVudGl0eSk6IENhcmF2YW5WaXN1YWwge1xuICAgIGNvbnN0IGlzUm95YWwgPSBjLmtpbmQgPT09ICdyb3lhbF9waWxncmltYWdlJztcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTApO1xuXG4gICAgY29uc3Qgc2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSgwLCA2LCBpc1JveWFsID8gNTQgOiAzOCwgMTYsIDB4MWUwZTA0LCAwLjM2KTtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsIGlzUm95YWwgPyAnY2FyYXZhbl9yb3lhbCcgOiAnY2FyYXZhbl90b3VhcmVnJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCBpc1JveWFsID8gMC45NCA6IDAuOTIpO1xuXG4gICAgY29uc3QgYmFkZ2VZID0gaXNSb3lhbCA/IC01OCA6IC00NDtcbiAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoMCwgYmFkZ2VZLCAxMywgMHgyZDRiOGUsIDAuOTQpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMS42LCAweGY4ZDQ2YiwgMC45NSk7XG4gICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIGJhZGdlWSwgJ1x1RDgzRFx1REMyQScsIHsgZm9udFNpemU6ICcxM3B4JyB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICBjb250YWluZXIuYWRkKFtzaGFkb3csIHNwcml0ZSwgYmFkZ2VCZywgYmFkZ2VUZXh0XSk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgY29udGFpbmVyLFxuICAgICAgc3ByaXRlLFxuICAgICAgYmFkZ2VCZyxcbiAgICAgIGJhZGdlVGV4dCxcbiAgICAgIHNoYWRvdyxcbiAgICAgIGJvYlBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1dlYXRoZXJWZngoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuc3Rvcm1HcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCBldiA9IHRoaXMuc2ltLmFjdGl2ZUV2ZW50O1xuICAgIC8vIEhhcm1hdHRhbiBoYXplIHZlaWxcbiAgICBjb25zdCB0YXJnZXRIYXplQWxwaGEgPSBldj8ua2luZCA9PT0gJ2hhcm1hdHRhbicgPyAwLjI0IDogMDtcbiAgICB0aGlzLmhhemVPdmVybGF5LmZpbGxBbHBoYSA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLmhhemVPdmVybGF5LmZpbGxBbHBoYSwgdGFyZ2V0SGF6ZUFscGhhLCAwLjA2KTtcblxuICAgIC8vIFNhbmRzdG9ybSBzd2lybGluZyB2b3J0ZXggb24gYWZmZWN0ZWQgcm91dGVcbiAgICBpZiAoZXY/LmtpbmQgPT09ICdzYW5kc3Rvcm0nICYmIGV2LmFmZmVjdGVkUm91dGUpIHtcbiAgICAgIGNvbnN0IGRlZiA9IFJPVVRFU1tldi5hZmZlY3RlZFJvdXRlXTtcbiAgICAgIGNvbnN0IG1pZCA9IHRoaXMuc2FtcGxlUm91dGVQb2ludChldi5hZmZlY3RlZFJvdXRlLCBkZWYuZnJvbSwgZGVmLnRvLCAwLjUpO1xuICAgICAgY29uc3QgcmFkaXVzID0gNjQgKiB0aGlzLm1hcFNjYWxlO1xuXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgICBjb25zdCBhbmdsZSA9IHRoaXMuYW5pbVRpbWUgKiAoMy4yICsgaSAqIDAuNSkgKyBpICogMS41NztcbiAgICAgICAgY29uc3QgciA9IHJhZGl1cyAqICgwLjQ1ICsgaSAqIDAuMTgpO1xuICAgICAgICBnLmxpbmVTdHlsZSg0ICogdGhpcy5tYXBTY2FsZSwgMHhlOGE4NTYsIDAuNTUgLSBpICogMC4xKTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5hcmMobWlkLngsIG1pZC55LCByLCBhbmdsZSwgYW5nbGUgKyBNYXRoLlBJICogMS4xNSk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgICAgZy5maWxsU3R5bGUoMHhjODc0MzIsIDAuMjIpO1xuICAgICAgZy5maWxsQ2lyY2xlKG1pZC54LCBtaWQueSwgcmFkaXVzICogMC43Mik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVG9hc3QodG9hc3Q6IEZsb2F0aW5nVG9hc3QpOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBNQVBfTk9ERVNbdG9hc3Qubm9kZUlkXTtcbiAgICBpZiAoIWNmZykgcmV0dXJuO1xuICAgIGNvbnN0IHB0ID0gdGhpcy5ub3JtVG9TY3JlZW4oY2ZnLm54LCBjZmcubnkpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwdC54ICsgKE1hdGgucmFuZG9tKCkgKiAyNiAtIDEzKSwgcHQueSAtIDM2LCB0b2FzdC50ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IHRvYXN0LmNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMWIwZDA1JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMzApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHR4dC55IC0gNDYsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxNTUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgTWFudXNjcmlwdERlZiwgTm9kZUlkLCBSb3V0ZUlkLCBUYXhMZXZlbCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIE1hcE5vZGVDb25maWcge1xuICBpZDogTm9kZUlkO1xuICBuYW1lOiBzdHJpbmc7XG4gIHN1YnRpdGxlOiBzdHJpbmc7XG4gIC8qKiBOb3JtYWxpemVkIGNvb3JkaW5hdGVzIG9uIHRoZSAyMDQ4eDEwMjQgc2FoYXJhX21hcC5wbmcgKi9cbiAgbng6IG51bWJlcjtcbiAgbnk6IG51bWJlcjtcbiAgc3ByaXRlS2V5OiBzdHJpbmc7XG4gIC8qKiBOb3JtYWxpemVkIG9yaWdpbiBtYXRjaGluZyBvcGFxdWUgYm9keSBjZW50ZXIgKi9cbiAgb3JpZ2luWDogbnVtYmVyO1xuICBvcmlnaW5ZOiBudW1iZXI7XG4gIC8qKiBTY2FsZSByZWxhdGl2ZSB0byAyMDQ4cHggcmVmZXJlbmNlIG1hcCB3aWR0aCAqL1xuICBiYXNlU2NhbGU6IG51bWJlcjtcbiAgYWNjZW50Q29sb3I6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IE1BUF9SRUZfV0lEVEggPSAyMDQ4O1xuZXhwb3J0IGNvbnN0IE1BUF9SRUZfSEVJR0hUID0gMTAyNDtcblxuZXhwb3J0IGNvbnN0IE1BUF9OT0RFUzogUmVjb3JkPE5vZGVJZCwgTWFwTm9kZUNvbmZpZz4gPSB7XG4gIHRhZ2hhemE6IHtcbiAgICBpZDogJ3RhZ2hhemEnLFxuICAgIG5hbWU6ICdUYWdoYXphJyxcbiAgICBzdWJ0aXRsZTogJ1NhbHQgTWluZXMnLFxuICAgIG54OiAwLjI0LFxuICAgIG55OiAwLjI1LFxuICAgIHNwcml0ZUtleTogJ25vZGVfdGFnaGF6YScsXG4gICAgb3JpZ2luWDogMC41LFxuICAgIG9yaWdpblk6IDAuNTcsXG4gICAgYmFzZVNjYWxlOiAwLjg1LFxuICAgIGFjY2VudENvbG9yOiAnI2U4ZWZmNycsXG4gIH0sXG4gIHRpbWJ1a3R1OiB7XG4gICAgaWQ6ICd0aW1idWt0dScsXG4gICAgbmFtZTogJ1RpbWJ1a3R1JyxcbiAgICBzdWJ0aXRsZTogJ1NhbmtvcmUgJiBUcmVhc3VyeScsXG4gICAgbng6IDAuNDgsXG4gICAgbnk6IDAuNTMsXG4gICAgc3ByaXRlS2V5OiAnbm9kZV90aW1idWt0dScsXG4gICAgb3JpZ2luWDogMC41LFxuICAgIG9yaWdpblk6IDAuNzEsXG4gICAgYmFzZVNjYWxlOiAwLjY4LFxuICAgIGFjY2VudENvbG9yOiAnI2Y4ZDQ2YicsXG4gIH0sXG4gIGdvbGRmaWVsZHM6IHtcbiAgICBpZDogJ2dvbGRmaWVsZHMnLFxuICAgIG5hbWU6ICdTb3V0aGVybiBHb2xkZmllbGRzJyxcbiAgICBzdWJ0aXRsZTogJ1NpbGVudCBCYXJ0ZXInLFxuICAgIG54OiAwLjM0LFxuICAgIG55OiAwLjgyLFxuICAgIHNwcml0ZUtleTogJ25vZGVfZ29sZGZpZWxkcycsXG4gICAgb3JpZ2luWDogMC41LFxuICAgIG9yaWdpblk6IDAuNjUsXG4gICAgYmFzZVNjYWxlOiAwLjg2LFxuICAgIGFjY2VudENvbG9yOiAnI2ZmY2I0NycsXG4gIH0sXG4gIGNhaXJvOiB7XG4gICAgaWQ6ICdjYWlybycsXG4gICAgbmFtZTogJ0NhaXJvICYgTWVkaXRlcnJhbmVhbicsXG4gICAgc3VidGl0bGU6ICdGb3JlaWduIEdvbGQgTWFya2V0JyxcbiAgICBueDogMC44MCxcbiAgICBueTogMC4yNixcbiAgICBzcHJpdGVLZXk6ICdub2RlX2NhaXJvJyxcbiAgICBvcmlnaW5YOiAwLjUsXG4gICAgb3JpZ2luWTogMC43MixcbiAgICBiYXNlU2NhbGU6IDAuNjQsXG4gICAgYWNjZW50Q29sb3I6ICcjNmFkMWM4JyxcbiAgfSxcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgUm91dGVEZWYge1xuICBpZDogUm91dGVJZDtcbiAgZnJvbTogTm9kZUlkO1xuICB0bzogTm9kZUlkO1xuICAvKiogUXVhZHJhdGljIEJlemllciBjb250cm9sIHBvaW50IGluIG5vcm1hbGl6ZWQgbWFwIGNvb3JkaW5hdGVzICovXG4gIGN4OiBudW1iZXI7XG4gIGN5OiBudW1iZXI7XG4gIGxhYmVsOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBST1VURVM6IFJlY29yZDxSb3V0ZUlkLCBSb3V0ZURlZj4gPSB7XG4gIG5vcnRoOiB7XG4gICAgaWQ6ICdub3J0aCcsXG4gICAgZnJvbTogJ3RpbWJ1a3R1JyxcbiAgICB0bzogJ3RhZ2hhemEnLFxuICAgIGN4OiAwLjMxLFxuICAgIGN5OiAwLjQyLFxuICAgIGxhYmVsOiAnVGFnaGF6YSBTYWx0IFJvYWQnLFxuICB9LFxuICBzb3V0aDoge1xuICAgIGlkOiAnc291dGgnLFxuICAgIGZyb206ICd0aW1idWt0dScsXG4gICAgdG86ICdnb2xkZmllbGRzJyxcbiAgICBjeDogMC40NixcbiAgICBjeTogMC43MixcbiAgICBsYWJlbDogJ05pZ2VyIEdvbGRmaWVsZHMgVHJhaWwnLFxuICB9LFxuICBlYXN0OiB7XG4gICAgaWQ6ICdlYXN0JyxcbiAgICBmcm9tOiAndGltYnVrdHUnLFxuICAgIHRvOiAnY2Fpcm8nLFxuICAgIGN4OiAwLjY1LFxuICAgIGN5OiAwLjM1LFxuICAgIGxhYmVsOiAnQ2Fpcm8gQ2FyYXZhbiBIaWdod2F5JyxcbiAgfSxcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgVGF4Q29uZmlnIHtcbiAgbGFiZWw6IHN0cmluZztcbiAgcmF0ZVBjdDogbnVtYmVyO1xuICB0cmFuc2l0U3Bhd25TZWM6IG51bWJlcjtcbiAgZ29sZFBlclRyYW5zaXQ6IG51bWJlcjtcbiAgcHJlc3RpZ2VQZXJNaW46IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFRBWF9DT05GSUc6IFJlY29yZDxUYXhMZXZlbCwgVGF4Q29uZmlnPiA9IHtcbiAgbG93OiB7XG4gICAgbGFiZWw6ICdMb3cgKDUlKScsXG4gICAgcmF0ZVBjdDogNSxcbiAgICB0cmFuc2l0U3Bhd25TZWM6IDYuNSxcbiAgICBnb2xkUGVyVHJhbnNpdDogMTQsXG4gICAgcHJlc3RpZ2VQZXJNaW46IDIuNCxcbiAgfSxcbiAgZmFpcjoge1xuICAgIGxhYmVsOiAnRmFpciAoMTIlKScsXG4gICAgcmF0ZVBjdDogMTIsXG4gICAgdHJhbnNpdFNwYXduU2VjOiA4LjUsXG4gICAgZ29sZFBlclRyYW5zaXQ6IDI2LFxuICAgIHByZXN0aWdlUGVyTWluOiAxLjQsXG4gIH0sXG4gIGhpZ2g6IHtcbiAgICBsYWJlbDogJ0hpZ2ggKDI0JSknLFxuICAgIHJhdGVQY3Q6IDI0LFxuICAgIHRyYW5zaXRTcGF3blNlYzogMTMuNSxcbiAgICBnb2xkUGVyVHJhbnNpdDogNDAsXG4gICAgcHJlc3RpZ2VQZXJNaW46IC0zLjIsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgTUFOVVNDUklQVFM6IE1hbnVzY3JpcHREZWZbXSA9IFtcbiAge1xuICAgIGlkOiAncm91dGVfYXRsYXMnLFxuICAgIHRpdGxlOiAnU2FoYXJhbiBDYXJhdmFuIEF0bGFzJyxcbiAgICBjb3N0OiAxMjAsXG4gICAgcHJlc3RpZ2VHYWluOiAxNCxcbiAgICBib251c1RleHQ6ICdDYXJhdmFucyB0cmF2ZWwgKzIyJSBmYXN0ZXIgYWNyb3NzIGFsbCBkZXNlcnQgcm9hZHMuJyxcbiAgICBlZmZlY3RLZXk6ICdjYXJhdmFuX3NwZWVkJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2VhdGhlcl9hbG1hbmFjJyxcbiAgICB0aXRsZTogJ0hhcm1hdHRhbiAmIER1bmUgQWxtYW5hYycsXG4gICAgY29zdDogMTUwLFxuICAgIHByZXN0aWdlR2FpbjogMTUsXG4gICAgYm9udXNUZXh0OiAnU2FuZHN0b3JtIGNhcmdvIGxvc3NlcyByZWR1Y2VkIGJ5IDU1JS4nLFxuICAgIGVmZmVjdEtleTogJ3N0b3JtX3NoaWVsZCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NpbGVudF9iYXJ0ZXJfY29kZXgnLFxuICAgIHRpdGxlOiAnQ29kZXggb2YgU2lsZW50IEJhcnRlcicsXG4gICAgY29zdDogMTg1LFxuICAgIHByZXN0aWdlR2FpbjogMTYsXG4gICAgYm9udXNUZXh0OiAnU291dGhlcm4gR29sZGZpZWxkcyB5aWVsZCArMjUlIG1vcmUgZ29sZCBwZXIgc2FsdCBiYXJ0ZXIuJyxcbiAgICBlZmZlY3RLZXk6ICdiYXJ0ZXJfeWllbGQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0cmVhdGlzZV9jb2luYWdlJyxcbiAgICB0aXRsZTogJ1RyZWF0aXNlIG9uIENhaXJvIENvaW5hZ2UnLFxuICAgIGNvc3Q6IDIyMCxcbiAgICBwcmVzdGlnZUdhaW46IDE4LFxuICAgIGJvbnVzVGV4dDogJ0NhaXJvIGdvbGQgbWFya2V0IHJlY292ZXJzIGZyb20gaW5mbGF0aW9uICs2NSUgZmFzdGVyLicsXG4gICAgZWZmZWN0S2V5OiAnaW5mbGF0aW9uX3JlY292ZXJ5JyxcbiAgfSxcbiAge1xuICAgIGlkOiAndGFyaWtoX2Nocm9uaWNsZScsXG4gICAgdGl0bGU6ICdHcmFuZCBDaHJvbmljbGUgb2YgVGltYnVrdHUnLFxuICAgIGNvc3Q6IDI3MCxcbiAgICBwcmVzdGlnZUdhaW46IDIyLFxuICAgIGJvbnVzVGV4dDogJ1RyYW5zaXQgY2FyYXZhbiB0YXhlcyB5aWVsZCArMzAlIGV4dHJhIGRpbmFycyAmICtwcmVzdGlnZS4nLFxuICAgIGVmZmVjdEtleTogJ3RheF9oYXJtb255JyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBFQ09OT01ZID0ge1xuICBzdGFydFRyZWFzdXJ5OiAxODUsXG4gIHN0YXJ0U2FsdDogMjQsXG4gIHN0YXJ0R29sZDogMTQsXG4gIHN0YXJ0UHJlc3RpZ2U6IDIwLFxuICBzdGFydENhaXJvVmFsdWU6IDEwMCxcblxuICBzYWx0UnVuQ29zdDogMTUsXG4gIHNhbHRSdW5ZaWVsZDogMjAsXG5cbiAgYmFydGVyU2FsdENvc3Q6IDE0LFxuICBiYXJ0ZXJHb2xkWWllbGQ6IDE4LFxuXG4gIGNhaXJvR29sZEFtb3VudDogMTQsXG4gIGNhaXJvQmFzZVByaWNlUGVyR29sZDogMTQsXG4gIGNhaXJvSW5mbGF0aW9uRHJvcFBlclNoaXBtZW50OiAxOCxcbiAgY2Fpcm9JbmZsYXRpb25UaHJlc2hvbGQ6IDY1LFxuICBjYWlyb01pblZhbHVlOiAyMixcbiAgY2Fpcm9NYXhWYWx1ZTogMTE1LFxuICBjYWlyb0Jhc2VSZWNvdmVyeVBlclNlYzogMi4zLFxuXG4gIGVuZG93Q29zdDogMTMwLFxuICBlbmRvd1ByZXN0aWdlR2FpbjogOSxcblxuICBtYXhBY3RpdmVQbGF5ZXJDYXJhdmFuczogNixcbiAgLyoqIEdlbnRsZSByb3lhbCBjaXR5IHVwa2VlcCBwZXIgc2Vjb25kIHNvIHBsYXllciBtdXN0IGtlZXAgdHJhZGUgbW92aW5nICovXG4gIGNpdHlVcGtlZXBQZXJTZWM6IDEuMzUsXG4gIC8qKiBTZWNvbmRzIHBlciBoaXN0b3JpY2FsIHllYXIgKi9cbiAgc2VjUGVyWWVhcjogMTgsXG4gIC8qKiBUaW1lIGFmdGVyIHdoaWNoIE1hbnNhIE11c2EncyAxMzI0IHBpbGdyaW1hZ2UgbGF1bmNoZXMgKi9cbiAgcGlsZ3JpbWFnZVRyaWdnZXJTZWM6IDM2LFxufTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgRUNPTk9NWSwgTUFOVVNDUklQVFMsIFRBWF9DT05GSUcgfSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgdHlwZSB7IFNmeEtleSB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHR5cGUge1xuICBBY3RpdmVFdmVudCxcbiAgQ2FyYXZhbkVudGl0eSxcbiAgRmxvYXRpbmdUb2FzdCxcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIE5vZGVJZCxcbiAgUm91dGVJZCxcbiAgU2NyZWVuU3RhdGUsXG4gIFRheExldmVsLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICBzdGF0ZTogKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KSA9PiB2b2lkO1xuICB0b2FzdDogKHRvYXN0OiBGbG9hdGluZ1RvYXN0KSA9PiB2b2lkO1xuICBzZng6IChrZXk6IFNmeEtleSkgPT4gdm9pZDtcbiAgYmFubmVyOiAocGF5bG9hZDogeyB0ZXh0OiBzdHJpbmc7IGljb246IHN0cmluZzsgdG9uZTogJ25vcm1hbCcgfCAnd2FybmluZycgfCAncm95YWwnIH0gfCBudWxsKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgQ2FyYXZhblNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIHRyZWFzdXJ5ID0gRUNPTk9NWS5zdGFydFRyZWFzdXJ5O1xuICBwdWJsaWMgc2FsdCA9IEVDT05PTVkuc3RhcnRTYWx0O1xuICBwdWJsaWMgZ29sZCA9IEVDT05PTVkuc3RhcnRHb2xkO1xuICBwdWJsaWMgcHJlc3RpZ2UgPSBFQ09OT01ZLnN0YXJ0UHJlc3RpZ2U7XG4gIHB1YmxpYyBjYWlyb1ZhbHVlID0gRUNPTk9NWS5zdGFydENhaXJvVmFsdWU7XG4gIHB1YmxpYyB0YXhMZXZlbDogVGF4TGV2ZWwgPSAnZmFpcic7XG4gIHB1YmxpYyBlbGFwc2VkU2VjID0gMDtcbiAgcHVibGljIHNwZWVkTXVsdGlwbGllcjogMSB8IDIgPSAxO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG5cbiAgcHVibGljIGNhcmF2YW5zOiBDYXJhdmFuRW50aXR5W10gPSBbXTtcbiAgcHVibGljIGNvbW1pc3Npb25lZElkczogU2V0PHN0cmluZz4gPSBuZXcgU2V0KCk7XG4gIHB1YmxpYyBhY3RpdmVFdmVudDogQWN0aXZlRXZlbnQgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIHBpbGdyaW1hZ2VUcmlnZ2VyZWQgPSBmYWxzZTtcbiAgcHVibGljIHBpbGdyaW1hZ2VBcnJpdmVkID0gZmFsc2U7XG4gIHB1YmxpYyBjYXJhdmFuc0NvbXBsZXRlZCA9IDA7XG4gIHB1YmxpYyBsb3NzUmVhc29uOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIG5leHRDYXJhdmFuSWQgPSAxO1xuICBwcml2YXRlIG5leHRUb2FzdElkID0gMTtcbiAgcHJpdmF0ZSB0cmFuc2l0VGltZXIgPSAzLjU7XG4gIHByaXZhdGUgZXZlbnRDb29sZG93biA9IDE0O1xuICBwcml2YXRlIGV2ZW50Q3ljbGVJbmRleCA9IDA7XG4gIHByaXZhdGUgaW5mbGF0aW9uQWxlcnRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJhbm5lclRpbWVyID0gMDtcbiAgcHJpdmF0ZSBjdXJyZW50QmFubmVyOiB7IHRleHQ6IHN0cmluZzsgaWNvbjogc3RyaW5nOyB0b25lOiAnbm9ybWFsJyB8ICd3YXJuaW5nJyB8ICdyb3lhbCcgfSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zZWVkQW1iaWVudFRpdGxlQ2FyYXZhbnMoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2VlZEFtYmllbnRUaXRsZUNhcmF2YW5zKCk6IHZvaWQge1xuICAgIHRoaXMuY2FyYXZhbnMgPSBbXG4gICAgICB7XG4gICAgICAgIGlkOiB0aGlzLm5leHRDYXJhdmFuSWQrKyxcbiAgICAgICAga2luZDogJ3RyYW5zaXRfbWVyY2hhbnQnLFxuICAgICAgICByb3V0ZUlkOiAnbm9ydGgnLFxuICAgICAgICBmcm9tOiAndGFnaGF6YScsXG4gICAgICAgIHRvOiAndGltYnVrdHUnLFxuICAgICAgICBwcm9ncmVzczogMC4zNSxcbiAgICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgICAgc3BlZWQ6IDAuMTQsXG4gICAgICAgIGNhcmdvQW1vdW50OiAxNixcbiAgICAgICAgY2FyZ29JY29uOiAnc2FsdCcsXG4gICAgICAgIHN0b3JtSGl0OiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiB0aGlzLm5leHRDYXJhdmFuSWQrKyxcbiAgICAgICAga2luZDogJ3RyYW5zaXRfbWVyY2hhbnQnLFxuICAgICAgICByb3V0ZUlkOiAnZWFzdCcsXG4gICAgICAgIGZyb206ICd0aW1idWt0dScsXG4gICAgICAgIHRvOiAnY2Fpcm8nLFxuICAgICAgICBwcm9ncmVzczogMC41NSxcbiAgICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgICAgc3BlZWQ6IDAuMTEsXG4gICAgICAgIGNhcmdvQW1vdW50OiAxNCxcbiAgICAgICAgY2FyZ29JY29uOiAnZ29sZCcsXG4gICAgICAgIHN0b3JtSGl0OiBmYWxzZSxcbiAgICAgIH0sXG4gICAgXTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5yZXNldEludGVybmFsKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5zaG93QmFubmVyKCdXZWxjb21lLCBSb3lhbCBNaW5pc3RlciEgRGlzcGF0Y2ggY2FyYXZhbnMgJiBmdW5kIFNhbmtvcmUgVW5pdmVyc2l0eS4nLCAnXHVEODNDXHVERkRCXHVGRTBGJywgJ25vcm1hbCcsIDYpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydCgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0SW50ZXJuYWwoJ3BsYXlpbmcnKTtcbiAgICB0aGlzLnNob3dCYW5uZXIoJ0EgbmV3IHJlaWduIGJlZ2lucyBpbiBUaW1idWt0dS4gQmFsYW5jZSBnb2xkLCBzYWx0LCBhbmQgc2Nob2xhcnNoaXAuJywgJ1x1RDgzRFx1REMyQScsICdub3JtYWwnLCA1KTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNldEludGVybmFsKHNjcmVlbjogU2NyZWVuU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHNjcmVlbjtcbiAgICB0aGlzLnRyZWFzdXJ5ID0gRUNPTk9NWS5zdGFydFRyZWFzdXJ5O1xuICAgIHRoaXMuc2FsdCA9IEVDT05PTVkuc3RhcnRTYWx0O1xuICAgIHRoaXMuZ29sZCA9IEVDT05PTVkuc3RhcnRHb2xkO1xuICAgIHRoaXMucHJlc3RpZ2UgPSBFQ09OT01ZLnN0YXJ0UHJlc3RpZ2U7XG4gICAgdGhpcy5jYWlyb1ZhbHVlID0gRUNPTk9NWS5zdGFydENhaXJvVmFsdWU7XG4gICAgdGhpcy50YXhMZXZlbCA9ICdmYWlyJztcbiAgICB0aGlzLmVsYXBzZWRTZWMgPSAwO1xuICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gMTtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuY2FyYXZhbnMgPSBbXTtcbiAgICB0aGlzLmNvbW1pc3Npb25lZElkcy5jbGVhcigpO1xuICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIHRoaXMucGlsZ3JpbWFnZVRyaWdnZXJlZCA9IGZhbHNlO1xuICAgIHRoaXMucGlsZ3JpbWFnZUFycml2ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmNhcmF2YW5zQ29tcGxldGVkID0gMDtcbiAgICB0aGlzLmxvc3NSZWFzb24gPSBudWxsO1xuICAgIHRoaXMudHJhbnNpdFRpbWVyID0gNC4wO1xuICAgIHRoaXMuZXZlbnRDb29sZG93biA9IDE0O1xuICAgIHRoaXMuZXZlbnRDeWNsZUluZGV4ID0gMDtcbiAgICB0aGlzLmluZmxhdGlvbkFsZXJ0ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmN1cnJlbnRCYW5uZXIgPSBudWxsO1xuICAgIHRoaXMuYmFubmVyVGltZXIgPSAwO1xuXG4gICAgLy8gU3RhcnQgd2l0aCBvbmUgZnJpZW5kbHkgaW5ib3VuZCBzYWx0IHRyYW5zaXQgY2FyYXZhbiBzbyB0aGUgbWFwIGlzIGltbWVkaWF0ZWx5IGFsaXZlXG4gICAgdGhpcy5jYXJhdmFucy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRDYXJhdmFuSWQrKyxcbiAgICAgIGtpbmQ6ICd0cmFuc2l0X21lcmNoYW50JyxcbiAgICAgIHJvdXRlSWQ6ICdub3J0aCcsXG4gICAgICBmcm9tOiAndGFnaGF6YScsXG4gICAgICB0bzogJ3RpbWJ1a3R1JyxcbiAgICAgIHByb2dyZXNzOiAwLjI1LFxuICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgIHNwZWVkOiAwLjE2LFxuICAgICAgY2FyZ29BbW91bnQ6IDE1LFxuICAgICAgY2FyZ29JY29uOiAnc2FsdCcsXG4gICAgICBzdG9ybUhpdDogZmFsc2UsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgaGFzQm9udXMoZWZmZWN0S2V5OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBmb3IgKGNvbnN0IG1zIG9mIE1BTlVTQ1JJUFRTKSB7XG4gICAgICBpZiAobXMuZWZmZWN0S2V5ID09PSBlZmZlY3RLZXkgJiYgdGhpcy5jb21taXNzaW9uZWRJZHMuaGFzKG1zLmlkKSkge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIGdldFNhbHREaXNwYXRjaENvc3QoKTogbnVtYmVyIHtcbiAgICAvLyBJbmZsYXRpb24gc3Bpa2VzIGxvY2FsIGV4cGVkaXRpb24gY29zdHMgc2xpZ2h0bHlcbiAgICBjb25zdCBpbmZsYXRpb25QZW5hbHR5ID0gdGhpcy5jYWlyb1ZhbHVlIDwgRUNPTk9NWS5jYWlyb0luZmxhdGlvblRocmVzaG9sZCA/IDYgOiAwO1xuICAgIHJldHVybiBFQ09OT01ZLnNhbHRSdW5Db3N0ICsgaW5mbGF0aW9uUGVuYWx0eTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRFc3RpbWF0ZWRDYWlyb1BheW91dCgpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLnJvdW5kKFxuICAgICAgRUNPTk9NWS5jYWlyb0dvbGRBbW91bnQgKiBFQ09OT01ZLmNhaXJvQmFzZVByaWNlUGVyR29sZCAqICh0aGlzLmNhaXJvVmFsdWUgLyAxMDApLFxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZ2V0QWN0aXZlUGxheWVyQ2FyYXZhbkNvdW50KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuY2FyYXZhbnMuZmlsdGVyKFxuICAgICAgKGMpID0+IGMua2luZCA9PT0gJ3NhbHRfcnVuJyB8fCBjLmtpbmQgPT09ICdzaWxlbnRfYmFydGVyJyB8fCBjLmtpbmQgPT09ICdjYWlyb19leHBvcnQnLFxuICAgICkubGVuZ3RoO1xuICB9XG5cbiAgcHVibGljIHNldFRheChsZXZlbDogVGF4TGV2ZWwpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50YXhMZXZlbCA9PT0gbGV2ZWwpIHJldHVybjtcbiAgICB0aGlzLnRheExldmVsID0gbGV2ZWw7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICBjb25zdCBjZmcgPSBUQVhfQ09ORklHW2xldmVsXTtcbiAgICB0aGlzLnNob3dCYW5uZXIoYFRyYW5zaXQgVGF4IHNldCB0byAke2NmZy5sYWJlbH0uYCwgJ1x1MjY5Nlx1RkUwRicsIGxldmVsID09PSAnaGlnaCcgPyAnd2FybmluZycgOiAnbm9ybWFsJywgMy41KTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVNwZWVkKCk6IHZvaWQge1xuICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gdGhpcy5zcGVlZE11bHRpcGxpZXIgPT09IDEgPyAyIDogMTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0UGF1c2VkKHA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHA7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaChraW5kOiAnc2FsdF9ydW4nIHwgJ3NpbGVudF9iYXJ0ZXInIHwgJ2NhaXJvX2V4cG9ydCcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmdldEFjdGl2ZVBsYXllckNhcmF2YW5Db3VudCgpID49IEVDT05PTVkubWF4QWN0aXZlUGxheWVyQ2FyYXZhbnMpIHtcbiAgICAgIHRoaXMucHVzaFRvYXN0KCd0aW1idWt0dScsICdDYXJhdmFuIGxpbWl0IHJlYWNoZWQgKDYpJywgJyNmZjk5NjYnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBjb25zdCBzcGVlZEJvb3N0ID0gdGhpcy5oYXNCb251cygnY2FyYXZhbl9zcGVlZCcpID8gMS4yMiA6IDEuMDtcblxuICAgIGlmIChraW5kID09PSAnc2FsdF9ydW4nKSB7XG4gICAgICBjb25zdCBjb3N0ID0gdGhpcy5nZXRTYWx0RGlzcGF0Y2hDb3N0KCk7XG4gICAgICBpZiAodGhpcy50cmVhc3VyeSA8IGNvc3QpIHtcbiAgICAgICAgdGhpcy5wdXNoVG9hc3QoJ3RpbWJ1a3R1JywgYE5lZWQgJHtjb3N0fWdgLCAnI2ZmNmI1NycpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgICB0aGlzLmNhcmF2YW5zLnB1c2goe1xuICAgICAgICBpZDogdGhpcy5uZXh0Q2FyYXZhbklkKyssXG4gICAgICAgIGtpbmQ6ICdzYWx0X3J1bicsXG4gICAgICAgIHJvdXRlSWQ6ICdub3J0aCcsXG4gICAgICAgIGZyb206ICd0aW1idWt0dScsXG4gICAgICAgIHRvOiAndGFnaGF6YScsXG4gICAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgICByZXR1cm5pbmc6IGZhbHNlLFxuICAgICAgICBzcGVlZDogMC4yMiAqIHNwZWVkQm9vc3QsXG4gICAgICAgIGNhcmdvQW1vdW50OiBFQ09OT01ZLnNhbHRSdW5ZaWVsZCxcbiAgICAgICAgY2FyZ29JY29uOiAnbWl4ZWQnLFxuICAgICAgICBzdG9ybUhpdDogZmFsc2UsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NhcmF2YW5fYmVsbCcpO1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ3RpbWJ1a3R1JywgYC0ke2Nvc3R9ZyBTYWx0IENhcmF2YW5gLCAnI2Y2ZTdjOCcpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmIChraW5kID09PSAnc2lsZW50X2JhcnRlcicpIHtcbiAgICAgIGlmICh0aGlzLnNhbHQgPCBFQ09OT01ZLmJhcnRlclNhbHRDb3N0KSB7XG4gICAgICAgIHRoaXMucHVzaFRvYXN0KCd0aW1idWt0dScsIGBOZWVkICR7RUNPTk9NWS5iYXJ0ZXJTYWx0Q29zdH0gU2FsdGAsICcjZmY5OTY2Jyk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2FsdCAtPSBFQ09OT01ZLmJhcnRlclNhbHRDb3N0O1xuICAgICAgY29uc3QgeWllbGRCb251cyA9IHRoaXMuaGFzQm9udXMoJ2JhcnRlcl95aWVsZCcpID8gMS4yNSA6IDEuMDtcbiAgICAgIHRoaXMuY2FyYXZhbnMucHVzaCh7XG4gICAgICAgIGlkOiB0aGlzLm5leHRDYXJhdmFuSWQrKyxcbiAgICAgICAga2luZDogJ3NpbGVudF9iYXJ0ZXInLFxuICAgICAgICByb3V0ZUlkOiAnc291dGgnLFxuICAgICAgICBmcm9tOiAndGltYnVrdHUnLFxuICAgICAgICB0bzogJ2dvbGRmaWVsZHMnLFxuICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgICAgc3BlZWQ6IDAuMjMgKiBzcGVlZEJvb3N0LFxuICAgICAgICBjYXJnb0Ftb3VudDogTWF0aC5yb3VuZChFQ09OT01ZLmJhcnRlckdvbGRZaWVsZCAqIHlpZWxkQm9udXMpLFxuICAgICAgICBjYXJnb0ljb246ICdzYWx0JyxcbiAgICAgICAgc3Rvcm1IaXQ6IGZhbHNlLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYXJhdmFuX2JlbGwnKTtcbiAgICAgIHRoaXMucHVzaFRvYXN0KCd0aW1idWt0dScsIGAtJHtFQ09OT01ZLmJhcnRlclNhbHRDb3N0fSBTYWx0IFx1MjE5MiBCYXJ0ZXJgLCAnI2U4ZWZmNycpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmIChraW5kID09PSAnY2Fpcm9fZXhwb3J0Jykge1xuICAgICAgaWYgKHRoaXMuZ29sZCA8IEVDT05PTVkuY2Fpcm9Hb2xkQW1vdW50KSB7XG4gICAgICAgIHRoaXMucHVzaFRvYXN0KCd0aW1idWt0dScsIGBOZWVkICR7RUNPTk9NWS5jYWlyb0dvbGRBbW91bnR9IEdvbGRgLCAnI2ZmOTk2NicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLmdvbGQgLT0gRUNPTk9NWS5jYWlyb0dvbGRBbW91bnQ7XG4gICAgICB0aGlzLmNhcmF2YW5zLnB1c2goe1xuICAgICAgICBpZDogdGhpcy5uZXh0Q2FyYXZhbklkKyssXG4gICAgICAgIGtpbmQ6ICdjYWlyb19leHBvcnQnLFxuICAgICAgICByb3V0ZUlkOiAnZWFzdCcsXG4gICAgICAgIGZyb206ICd0aW1idWt0dScsXG4gICAgICAgIHRvOiAnY2Fpcm8nLFxuICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgICAgc3BlZWQ6IDAuMTYgKiBzcGVlZEJvb3N0LFxuICAgICAgICBjYXJnb0Ftb3VudDogRUNPTk9NWS5jYWlyb0dvbGRBbW91bnQsXG4gICAgICAgIGNhcmdvSWNvbjogJ2dvbGQnLFxuICAgICAgICBzdG9ybUhpdDogZmFsc2UsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NhcmF2YW5fYmVsbCcpO1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ3RpbWJ1a3R1JywgYC0ke0VDT05PTVkuY2Fpcm9Hb2xkQW1vdW50fSBHb2xkIFx1MjE5MiBDYWlyb2AsICcjZmZkOTVlJyk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIGNvbW1pc3Npb24obWFudXNjcmlwdElkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG1zID0gTUFOVVNDUklQVFMuZmluZCgobSkgPT4gbS5pZCA9PT0gbWFudXNjcmlwdElkKTtcbiAgICBpZiAoIW1zIHx8IHRoaXMuY29tbWlzc2lvbmVkSWRzLmhhcyhtcy5pZCkpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy50cmVhc3VyeSA8IG1zLmNvc3QpIHtcbiAgICAgIHRoaXMucHVzaFRvYXN0KCd0aW1idWt0dScsIGBOZWVkICR7bXMuY29zdH1nYCwgJyNmZjZiNTcnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy50cmVhc3VyeSAtPSBtcy5jb3N0O1xuICAgIHRoaXMuY29tbWlzc2lvbmVkSWRzLmFkZChtcy5pZCk7XG4gICAgdGhpcy5wcmVzdGlnZSA9IE1hdGgubWluKDEwMCwgdGhpcy5wcmVzdGlnZSArIG1zLnByZXN0aWdlR2Fpbik7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnbWFudXNjcmlwdCcpO1xuICAgIHRoaXMucHVzaFRvYXN0KCd0aW1idWt0dScsIGBcdUQ4M0RcdURDREMgKyR7bXMucHJlc3RpZ2VHYWlufSUgUHJlc3RpZ2VgLCAnIzhjYjhmZicpO1xuICAgIHRoaXMuc2hvd0Jhbm5lcihgQ29tbWlzc2lvbmVkIFwiJHttcy50aXRsZX1cIiBmb3IgU2Fua29yZSBMaWJyYXJ5IWAsICdcdUQ4M0RcdURDREMnLCAncm95YWwnLCA0LjUpO1xuICAgIHRoaXMuY2hlY2tXaW5Mb3NzKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBlbmRvd1NjaG9sYXJzKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMudHJlYXN1cnkgPCBFQ09OT01ZLmVuZG93Q29zdCkge1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ3RpbWJ1a3R1JywgYE5lZWQgJHtFQ09OT01ZLmVuZG93Q29zdH1nYCwgJyNmZjZiNTcnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy50cmVhc3VyeSAtPSBFQ09OT01ZLmVuZG93Q29zdDtcbiAgICB0aGlzLnByZXN0aWdlID0gTWF0aC5taW4oMTAwLCB0aGlzLnByZXN0aWdlICsgRUNPTk9NWS5lbmRvd1ByZXN0aWdlR2Fpbik7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnbWFudXNjcmlwdCcpO1xuICAgIHRoaXMucHVzaFRvYXN0KCd0aW1idWt0dScsIGBcdUQ4M0NcdURGOTMgKyR7RUNPTk9NWS5lbmRvd1ByZXN0aWdlR2Fpbn0lIFByZXN0aWdlYCwgJyM4Y2I4ZmYnKTtcbiAgICB0aGlzLmNoZWNrV2luTG9zcygpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc3RlcChyYXdEdFNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjEsIE1hdGgubWF4KDAsIHJhd0R0U2VjKSk7XG4gICAgaWYgKGR0IDw9IDApIHJldHVybjtcblxuICAgIC8vIE9uIHRpdGxlIHNjcmVlbiwgZ2VudGx5IGFuaW1hdGUgYW1iaWVudCBjYXJhdmFuc1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY2FyYXZhbnMpIHtcbiAgICAgICAgYy5wcm9ncmVzcyArPSBjLnNwZWVkICogZHQgKiAwLjc7XG4gICAgICAgIGlmIChjLnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgICBjLnByb2dyZXNzID0gMDtcbiAgICAgICAgICBjb25zdCB0bXAgPSBjLmZyb207XG4gICAgICAgICAgYy5mcm9tID0gYy50bztcbiAgICAgICAgICBjLnRvID0gdG1wO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIGNvbnN0IHNpbUR0ID0gZHQgKiB0aGlzLnNwZWVkTXVsdGlwbGllcjtcbiAgICB0aGlzLmVsYXBzZWRTZWMgKz0gc2ltRHQ7XG5cbiAgICAvLyBCYW5uZXIgdGltZXJcbiAgICBpZiAodGhpcy5iYW5uZXJUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuYmFubmVyVGltZXIgLT0gc2ltRHQ7XG4gICAgICBpZiAodGhpcy5iYW5uZXJUaW1lciA8PSAwICYmICF0aGlzLmFjdGl2ZUV2ZW50KSB7XG4gICAgICAgIHRoaXMuY3VycmVudEJhbm5lciA9IG51bGw7XG4gICAgICAgIHRoaXMuZW1pdCgnYmFubmVyJywgbnVsbCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMS4gUm95YWwgY2l0eSB1cGtlZXAgJiB0YXggcHJlc3RpZ2UgZHJpZnRcbiAgICB0aGlzLnRyZWFzdXJ5IC09IEVDT05PTVkuY2l0eVVwa2VlcFBlclNlYyAqIHNpbUR0O1xuICAgIGNvbnN0IHRheENmZyA9IFRBWF9DT05GSUdbdGhpcy50YXhMZXZlbF07XG4gICAgbGV0IHByZXN0aWdlUmF0ZSA9IHRheENmZy5wcmVzdGlnZVBlck1pbiAvIDYwO1xuICAgIGlmICh0aGlzLmhhc0JvbnVzKCd0YXhfaGFybW9ueScpICYmIHRoaXMudGF4TGV2ZWwgIT09ICdoaWdoJykge1xuICAgICAgcHJlc3RpZ2VSYXRlICs9IDAuMDM1O1xuICAgIH1cbiAgICB0aGlzLnByZXN0aWdlID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCB0aGlzLnByZXN0aWdlICsgcHJlc3RpZ2VSYXRlICogc2ltRHQpKTtcblxuICAgIC8vIDIuIENhaXJvIGdvbGQgbWFya2V0IG5hdHVyYWwgcmVjb3ZlcnlcbiAgICBjb25zdCByZWNvdmVyeU11bHQgPSB0aGlzLmhhc0JvbnVzKCdpbmZsYXRpb25fcmVjb3ZlcnknKSA/IDEuNjUgOiAxLjA7XG4gICAgY29uc3QgdGFyZ2V0QmFzZWxpbmUgPSAxMDA7XG4gICAgaWYgKHRoaXMuY2Fpcm9WYWx1ZSA8IHRhcmdldEJhc2VsaW5lKSB7XG4gICAgICB0aGlzLmNhaXJvVmFsdWUgPSBNYXRoLm1pbihcbiAgICAgICAgdGFyZ2V0QmFzZWxpbmUsXG4gICAgICAgIHRoaXMuY2Fpcm9WYWx1ZSArIEVDT05PTVkuY2Fpcm9CYXNlUmVjb3ZlcnlQZXJTZWMgKiByZWNvdmVyeU11bHQgKiBzaW1EdCxcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNhaXJvVmFsdWUgPiB0YXJnZXRCYXNlbGluZSkge1xuICAgICAgdGhpcy5jYWlyb1ZhbHVlID0gTWF0aC5tYXgodGFyZ2V0QmFzZWxpbmUsIHRoaXMuY2Fpcm9WYWx1ZSAtIDAuOCAqIHNpbUR0KTtcbiAgICB9XG4gICAgaWYgKHRoaXMuY2Fpcm9WYWx1ZSA+PSBFQ09OT01ZLmNhaXJvSW5mbGF0aW9uVGhyZXNob2xkICsgNSkge1xuICAgICAgdGhpcy5pbmZsYXRpb25BbGVydGVkID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gMy4gQXV0b25vbW91cyBUcmFuc2l0IE1lcmNoYW50IENhcmF2YW5zXG4gICAgdGhpcy50cmFuc2l0VGltZXIgLT0gc2ltRHQ7XG4gICAgaWYgKHRoaXMudHJhbnNpdFRpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMudHJhbnNpdFRpbWVyID0gdGF4Q2ZnLnRyYW5zaXRTcGF3blNlYztcbiAgICAgIHRoaXMuc3Bhd25UcmFuc2l0Q2FyYXZhbigpO1xuICAgIH1cblxuICAgIC8vIDQuIExhbmRtYXJrIEV2ZW50OiBNYW5zYSBNdXNhJ3MgMTMyNCBQaWxncmltYWdlXG4gICAgaWYgKFxuICAgICAgIXRoaXMucGlsZ3JpbWFnZVRyaWdnZXJlZCAmJlxuICAgICAgKHRoaXMuZWxhcHNlZFNlYyA+PSBFQ09OT01ZLnBpbGdyaW1hZ2VUcmlnZ2VyU2VjIHx8IHRoaXMucHJlc3RpZ2UgPj0gNTIpXG4gICAgKSB7XG4gICAgICB0aGlzLnRyaWdnZXJNYW5zYU11c2FQaWxncmltYWdlKCk7XG4gICAgfVxuXG4gICAgLy8gNS4gRHluYW1pYyBFdmVudHMgKFNhbmRzdG9ybSwgSGFybWF0dGFuIEhhemUsIFJpdmFsIE1lcmNoYW50cylcbiAgICBpZiAodGhpcy5hY3RpdmVFdmVudCkge1xuICAgICAgdGhpcy5hY3RpdmVFdmVudC5yZW1haW5pbmdTZWMgLT0gc2ltRHQ7XG4gICAgICBpZiAodGhpcy5hY3RpdmVFdmVudC5yZW1haW5pbmdTZWMgPD0gMCkge1xuICAgICAgICBjb25zdCBmaW5pc2hlZEtpbmQgPSB0aGlzLmFjdGl2ZUV2ZW50LmtpbmQ7XG4gICAgICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgICAgICBpZiAoZmluaXNoZWRLaW5kICE9PSAnbWFuc2FfbXVzYScpIHtcbiAgICAgICAgICB0aGlzLnNob3dCYW5uZXIoJ0Rlc2VydCBza2llcyBjbGVhciBhY3Jvc3MgdGhlIHRyYWRlIHJvdXRlcy4nLCAnXHUyNjAwXHVGRTBGJywgJ25vcm1hbCcsIDMpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZXZlbnRDb29sZG93biAtPSBzaW1EdDtcbiAgICAgIGlmICh0aGlzLmV2ZW50Q29vbGRvd24gPD0gMCkge1xuICAgICAgICB0aGlzLnRyaWdnZXJEeW5hbWljRXZlbnQoKTtcbiAgICAgICAgdGhpcy5ldmVudENvb2xkb3duID0gMTk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNi4gQWR2YW5jZSBDYXJhdmFuc1xuICAgIGNvbnN0IGlzSGF6ZSA9IHRoaXMuYWN0aXZlRXZlbnQ/LmtpbmQgPT09ICdoYXJtYXR0YW4nO1xuICAgIGNvbnN0IHN0b3JtUm91dGUgPVxuICAgICAgdGhpcy5hY3RpdmVFdmVudD8ua2luZCA9PT0gJ3NhbmRzdG9ybScgPyB0aGlzLmFjdGl2ZUV2ZW50LmFmZmVjdGVkUm91dGUgOiB1bmRlZmluZWQ7XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5jYXJhdmFucy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMuY2FyYXZhbnNbaV07XG4gICAgICBjb25zdCBoYXplRmFjdG9yID0gaXNIYXplID8gMC42MiA6IDEuMDtcbiAgICAgIGMucHJvZ3Jlc3MgKz0gYy5zcGVlZCAqIGhhemVGYWN0b3IgKiBzaW1EdDtcblxuICAgICAgLy8gQ2hlY2sgc2FuZHN0b3JtIGhpdCBtaWQtcm91dGVcbiAgICAgIGlmIChcbiAgICAgICAgc3Rvcm1Sb3V0ZSAmJlxuICAgICAgICBjLnJvdXRlSWQgPT09IHN0b3JtUm91dGUgJiZcbiAgICAgICAgIWMuc3Rvcm1IaXQgJiZcbiAgICAgICAgYy5raW5kICE9PSAncm95YWxfcGlsZ3JpbWFnZScgJiZcbiAgICAgICAgYy5wcm9ncmVzcyA+IDAuMyAmJlxuICAgICAgICBjLnByb2dyZXNzIDwgMC43MlxuICAgICAgKSB7XG4gICAgICAgIGMuc3Rvcm1IaXQgPSB0cnVlO1xuICAgICAgICBjb25zdCBsb3NzUmF0aW8gPSB0aGlzLmhhc0JvbnVzKCdzdG9ybV9zaGllbGQnKSA/IDAuMTggOiAwLjQ7XG4gICAgICAgIGNvbnN0IGxvc3QgPSBNYXRoLm1heCgyLCBNYXRoLnJvdW5kKGMuY2FyZ29BbW91bnQgKiBsb3NzUmF0aW8pKTtcbiAgICAgICAgYy5jYXJnb0Ftb3VudCA9IE1hdGgubWF4KDIsIGMuY2FyZ29BbW91bnQgLSBsb3N0KTtcbiAgICAgICAgdGhpcy5wdXNoVG9hc3QoJ3RpbWJ1a3R1JywgYFx1RDgzQ1x1REYyQVx1RkUwRiBTYW5kc3Rvcm0hIC0ke2xvc3R9IGNhcmdvYCwgJyNmMzljMzgnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGMucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICB0aGlzLmhhbmRsZUNhcmF2YW5BcnJpdmFsKGMsIGkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuY2hlY2tXaW5Mb3NzKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25UcmFuc2l0Q2FyYXZhbigpOiB2b2lkIHtcbiAgICBjb25zdCByb3V0ZXM6IEFycmF5PHsgcm91dGVJZDogUm91dGVJZDsgZnJvbTogTm9kZUlkOyBpY29uOiAnc2FsdCcgfCAnZ29sZCcgfT4gPSBbXG4gICAgICB7IHJvdXRlSWQ6ICdub3J0aCcsIGZyb206ICd0YWdoYXphJywgaWNvbjogJ3NhbHQnIH0sXG4gICAgICB7IHJvdXRlSWQ6ICdzb3V0aCcsIGZyb206ICdnb2xkZmllbGRzJywgaWNvbjogJ2dvbGQnIH0sXG4gICAgICB7IHJvdXRlSWQ6ICdlYXN0JywgZnJvbTogJ2NhaXJvJywgaWNvbjogJ2dvbGQnIH0sXG4gICAgXTtcbiAgICBjb25zdCBwaWNrID0gcm91dGVzWyh0aGlzLmNhcmF2YW5zQ29tcGxldGVkICsgdGhpcy5uZXh0Q2FyYXZhbklkKSAlIHJvdXRlcy5sZW5ndGhdO1xuICAgIHRoaXMuY2FyYXZhbnMucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0Q2FyYXZhbklkKyssXG4gICAgICBraW5kOiAndHJhbnNpdF9tZXJjaGFudCcsXG4gICAgICByb3V0ZUlkOiBwaWNrLnJvdXRlSWQsXG4gICAgICBmcm9tOiBwaWNrLmZyb20sXG4gICAgICB0bzogJ3RpbWJ1a3R1JyxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgIHNwZWVkOiAwLjE2LFxuICAgICAgY2FyZ29BbW91bnQ6IDEwLFxuICAgICAgY2FyZ29JY29uOiBwaWNrLmljb24sXG4gICAgICBzdG9ybUhpdDogZmFsc2UsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUNhcmF2YW5BcnJpdmFsKGM6IENhcmF2YW5FbnRpdHksIGluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBBdXRvbm9tb3VzIHRyYW5zaXQgbWVyY2hhbnQgcGF5cyBUaW1idWt0dSB0b2xsIVxuICAgIGlmIChjLmtpbmQgPT09ICd0cmFuc2l0X21lcmNoYW50Jykge1xuICAgICAgY29uc3QgdGF4Q2ZnID0gVEFYX0NPTkZJR1t0aGlzLnRheExldmVsXTtcbiAgICAgIGNvbnN0IGJvbnVzTXVsdCA9IHRoaXMuaGFzQm9udXMoJ3RheF9oYXJtb255JykgPyAxLjMgOiAxLjA7XG4gICAgICBjb25zdCB0b2xsID0gTWF0aC5yb3VuZCh0YXhDZmcuZ29sZFBlclRyYW5zaXQgKiBib251c011bHQpO1xuICAgICAgdGhpcy50cmVhc3VyeSArPSB0b2xsO1xuICAgICAgdGhpcy5jYXJhdmFuc0NvbXBsZXRlZCsrO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ3RpbWJ1a3R1JywgYCske3RvbGx9ZyBUcmFuc2l0IFRheGAsICcjZjhkNDZiJyk7XG4gICAgICB0aGlzLmNhcmF2YW5zLnNwbGljZShpbmRleCwgMSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gTWFuc2EgTXVzYSdzIFJveWFsIFBpbGdyaW1hZ2UgYXJyaXZlcyBpbiBDYWlybyAtPiBNYXNzaXZlIGluZmxhdGlvbiBzaG9jayFcbiAgICBpZiAoYy5raW5kID09PSAncm95YWxfcGlsZ3JpbWFnZScpIHtcbiAgICAgIHRoaXMucGlsZ3JpbWFnZUFycml2ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5wcmVzdGlnZSA9IE1hdGgubWluKDEwMCwgdGhpcy5wcmVzdGlnZSArIDEyKTtcbiAgICAgIHRoaXMuY2Fpcm9WYWx1ZSA9IE1hdGgubWF4KEVDT05PTVkuY2Fpcm9NaW5WYWx1ZSwgdGhpcy5jYWlyb1ZhbHVlIC0gNDgpO1xuICAgICAgdGhpcy5pbmZsYXRpb25BbGVydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2luZmxhdGlvbicpO1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ2NhaXJvJywgJ1x1RDgzRFx1REM1MSBNYW5zYSBNdXNhISAtNDglIENvaW4gVmFsdWUnLCAnI2ZmNWI0NScpO1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ3RpbWJ1a3R1JywgJysxMiUgSW1wZXJpYWwgUHJlc3RpZ2UhJywgJyNmOGQ0NmInKTtcbiAgICAgIHRoaXMuc2hvd0Jhbm5lcihcbiAgICAgICAgJ01hbnNhIE11c2EgZW50ZXJzIENhaXJvISBHZW5lcm91cyBnb2xkIGdpZnRzIGNyYXNoIENhaXJvIGNvaW4gdmFsdWUgXHUyMDE0IGhvbGQgZ29sZCB1bnRpbCBtYXJrZXRzIHN0YWJpbGl6ZSEnLFxuICAgICAgICAnXHVEODNEXHVEQzUxJyxcbiAgICAgICAgJ3dhcm5pbmcnLFxuICAgICAgICA5LFxuICAgICAgKTtcbiAgICAgIHRoaXMuY2FyYXZhbnMuc3BsaWNlKGluZGV4LCAxKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQbGF5ZXIgMi1sZWcgY2FyYXZhbnMgKG91dGJvdW5kIC0+IHJldHVybilcbiAgICBpZiAoIWMucmV0dXJuaW5nKSB7XG4gICAgICBjLnJldHVybmluZyA9IHRydWU7XG4gICAgICBjLnByb2dyZXNzID0gMDtcbiAgICAgIGNvbnN0IHByZXZUbyA9IGMudG87XG4gICAgICBjLnRvID0gYy5mcm9tO1xuICAgICAgYy5mcm9tID0gcHJldlRvO1xuICAgICAgYy5zdG9ybUhpdCA9IGZhbHNlO1xuXG4gICAgICBpZiAoYy5raW5kID09PSAnc2FsdF9ydW4nKSB7XG4gICAgICAgIGMuY2FyZ29JY29uID0gJ3NhbHQnO1xuICAgICAgICB0aGlzLnB1c2hUb2FzdCgndGFnaGF6YScsIGBMb2FkZWQgJHtjLmNhcmdvQW1vdW50fSBTYWx0YCwgJyNlOGVmZjcnKTtcbiAgICAgIH0gZWxzZSBpZiAoYy5raW5kID09PSAnc2lsZW50X2JhcnRlcicpIHtcbiAgICAgICAgYy5jYXJnb0ljb24gPSAnZ29sZCc7XG4gICAgICAgIHRoaXMucHVzaFRvYXN0KCdnb2xkZmllbGRzJywgYFNpbGVudCBCYXJ0ZXI6ICR7Yy5jYXJnb0Ftb3VudH0gR29sZGAsICcjZmZkOTVlJyk7XG4gICAgICB9IGVsc2UgaWYgKGMua2luZCA9PT0gJ2NhaXJvX2V4cG9ydCcpIHtcbiAgICAgICAgLy8gU2VsbCBnb2xkIGF0IGN1cnJlbnQgQ2Fpcm8gQ29pbiBWYWx1ZSFcbiAgICAgICAgY29uc3QgcGF5b3V0ID0gTWF0aC5yb3VuZChcbiAgICAgICAgICBjLmNhcmdvQW1vdW50ICogRUNPTk9NWS5jYWlyb0Jhc2VQcmljZVBlckdvbGQgKiAodGhpcy5jYWlyb1ZhbHVlIC8gMTAwKSxcbiAgICAgICAgKTtcbiAgICAgICAgYy5jYXJnb0Ftb3VudCA9IHBheW91dDtcbiAgICAgICAgYy5jYXJnb0ljb24gPSAnZGluYXJzJztcblxuICAgICAgICAvLyBEdW1waW5nIGdvbGQgZHJvcHMgQ2Fpcm8gY29pbiB2YWx1ZTsgZXh0cmEgcGVuYWx0eSBpZiBhbHJlYWR5IGhlYXRlZFxuICAgICAgICBjb25zdCBleHRyYVNob2NrID0gdGhpcy5jYWlyb1ZhbHVlIDwgNzUgPyA3IDogMDtcbiAgICAgICAgdGhpcy5jYWlyb1ZhbHVlID0gTWF0aC5tYXgoXG4gICAgICAgICAgRUNPTk9NWS5jYWlyb01pblZhbHVlLFxuICAgICAgICAgIHRoaXMuY2Fpcm9WYWx1ZSAtIChFQ09OT01ZLmNhaXJvSW5mbGF0aW9uRHJvcFBlclNoaXBtZW50ICsgZXh0cmFTaG9jayksXG4gICAgICAgICk7XG5cbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgICAgICB0aGlzLnB1c2hUb2FzdCgnY2Fpcm8nLCBgU29sZCBmb3IgJHtwYXlvdXR9ZyFgLCAnI2ZmZDk1ZScpO1xuXG4gICAgICAgIGlmICh0aGlzLmNhaXJvVmFsdWUgPCBFQ09OT01ZLmNhaXJvSW5mbGF0aW9uVGhyZXNob2xkICYmICF0aGlzLmluZmxhdGlvbkFsZXJ0ZWQpIHtcbiAgICAgICAgICB0aGlzLmluZmxhdGlvbkFsZXJ0ZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2luZmxhdGlvbicpO1xuICAgICAgICAgIHRoaXMuc2hvd0Jhbm5lcihcbiAgICAgICAgICAgICdDdXJyZW5jeSBJbmZsYXRpb24gaW4gQ2Fpcm8hIEV4Y2VzcyBnb2xkIGhhcyBkZXZhbHVlZCBkaW5hcnMgXHUyMDE0IHBhdXNlIGV4cG9ydHMgdW50aWwgdGhlIG1ldGVyIHJlY292ZXJzLicsXG4gICAgICAgICAgICAnXHVEODNEXHVEQ0M5JyxcbiAgICAgICAgICAgICd3YXJuaW5nJyxcbiAgICAgICAgICAgIDYsXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFJldHVybmluZyB0byBUaW1idWt0dSAtPiBkZWxpdmVyIGNhcmdvXG4gICAgdGhpcy5jYXJhdmFuc0NvbXBsZXRlZCsrO1xuICAgIGlmIChjLmtpbmQgPT09ICdzYWx0X3J1bicpIHtcbiAgICAgIHRoaXMuc2FsdCArPSBjLmNhcmdvQW1vdW50O1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2FyYXZhbl9iZWxsJyk7XG4gICAgICB0aGlzLnB1c2hUb2FzdCgndGltYnVrdHUnLCBgKyR7Yy5jYXJnb0Ftb3VudH0gU2FsdCBTbGFic2AsICcjZThlZmY3Jyk7XG4gICAgfSBlbHNlIGlmIChjLmtpbmQgPT09ICdzaWxlbnRfYmFydGVyJykge1xuICAgICAgdGhpcy5nb2xkICs9IGMuY2FyZ29BbW91bnQ7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgICB0aGlzLnB1c2hUb2FzdCgndGltYnVrdHUnLCBgKyR7Yy5jYXJnb0Ftb3VudH0gR29sZCBJbmdvdHNgLCAnI2ZmZDk1ZScpO1xuICAgIH0gZWxzZSBpZiAoYy5raW5kID09PSAnY2Fpcm9fZXhwb3J0Jykge1xuICAgICAgdGhpcy50cmVhc3VyeSArPSBjLmNhcmdvQW1vdW50O1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgICAgdGhpcy5wdXNoVG9hc3QoJ3RpbWJ1a3R1JywgYCske2MuY2FyZ29BbW91bnR9ZyBUcmVhc3VyeWAsICcjN2VmMGE2Jyk7XG4gICAgfVxuXG4gICAgdGhpcy5jYXJhdmFucy5zcGxpY2UoaW5kZXgsIDEpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyTWFuc2FNdXNhUGlsZ3JpbWFnZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBpbGdyaW1hZ2VUcmlnZ2VyZWQgPSB0cnVlO1xuICAgIHRoaXMuYWN0aXZlRXZlbnQgPSB7XG4gICAgICBraW5kOiAnbWFuc2FfbXVzYScsXG4gICAgICB0aXRsZTogXCJNYW5zYSBNdXNhJ3MgMTMyNCBQaWxncmltYWdlXCIsXG4gICAgICBkZXNjcmlwdGlvbjogJ1RoZSByb3lhbCBnb2xkIGNvbnZveSBtYXJjaGVzIHRvd2FyZCBDYWlybyBcdTIwMTQgYnJhY2UgZm9yIGEgaGlzdG9yaWMgaW5mbGF0aW9uIHNob2NrIScsXG4gICAgICByZW1haW5pbmdTZWM6IDEyLFxuICAgICAgZHVyYXRpb25TZWM6IDEyLFxuICAgICAgYWZmZWN0ZWRSb3V0ZTogJ2Vhc3QnLFxuICAgIH07XG4gICAgdGhpcy5jYXJhdmFucy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRDYXJhdmFuSWQrKyxcbiAgICAgIGtpbmQ6ICdyb3lhbF9waWxncmltYWdlJyxcbiAgICAgIHJvdXRlSWQ6ICdlYXN0JyxcbiAgICAgIGZyb206ICd0aW1idWt0dScsXG4gICAgICB0bzogJ2NhaXJvJyxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgcmV0dXJuaW5nOiBmYWxzZSxcbiAgICAgIHNwZWVkOiAwLjA4OCxcbiAgICAgIGNhcmdvQW1vdW50OiAxMDAsXG4gICAgICBjYXJnb0ljb246ICdyb3lhbCcsXG4gICAgICBzdG9ybUhpdDogZmFsc2UsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncGlsZ3JpbWFnZScpO1xuICAgIHRoaXMuc2hvd0Jhbm5lcihcbiAgICAgIFwiTWFuc2EgTXVzYSdzIEdvbGRlbiBQaWxncmltYWdlIGRlcGFydHMgZm9yIENhaXJvISBIb2xkIHlvdXIgZ29sZCBleHBvcnRzIGJlZm9yZSBwcmljZXMgY3Jhc2ghXCIsXG4gICAgICAnXHVEODNEXHVEQzUxJyxcbiAgICAgICdyb3lhbCcsXG4gICAgICAxMCxcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyRHluYW1pY0V2ZW50KCk6IHZvaWQge1xuICAgIGNvbnN0IGN5Y2xlOiBBcnJheTwnc2FuZHN0b3JtJyB8ICdoYXJtYXR0YW4nIHwgJ3JpdmFsX21lcmNoYW50cyc+ID0gW1xuICAgICAgJ3NhbmRzdG9ybScsXG4gICAgICAnaGFybWF0dGFuJyxcbiAgICAgICdyaXZhbF9tZXJjaGFudHMnLFxuICAgIF07XG4gICAgY29uc3Qga2luZCA9IGN5Y2xlW3RoaXMuZXZlbnRDeWNsZUluZGV4ICUgY3ljbGUubGVuZ3RoXTtcbiAgICB0aGlzLmV2ZW50Q3ljbGVJbmRleCsrO1xuXG4gICAgaWYgKGtpbmQgPT09ICdzYW5kc3Rvcm0nKSB7XG4gICAgICBjb25zdCByb3V0ZU9wdGlvbnM6IFJvdXRlSWRbXSA9IFsnbm9ydGgnLCAnZWFzdCcsICdzb3V0aCddO1xuICAgICAgY29uc3Qgcm91dGUgPSByb3V0ZU9wdGlvbnNbdGhpcy5ldmVudEN5Y2xlSW5kZXggJSByb3V0ZU9wdGlvbnMubGVuZ3RoXTtcbiAgICAgIHRoaXMuYWN0aXZlRXZlbnQgPSB7XG4gICAgICAgIGtpbmQ6ICdzYW5kc3Rvcm0nLFxuICAgICAgICB0aXRsZTogJ1NhaGFyYW4gU2FuZHN0b3JtJyxcbiAgICAgICAgZGVzY3JpcHRpb246IGBGaWVyY2Ugd2luZHMgc3dlZXAgdGhlICR7cm91dGUgPT09ICdub3J0aCcgPyAnVGFnaGF6YScgOiByb3V0ZSA9PT0gJ2Vhc3QnID8gJ0NhaXJvJyA6ICdHb2xkZmllbGRzJ30gcm9hZCFgLFxuICAgICAgICByZW1haW5pbmdTZWM6IDEwLFxuICAgICAgICBkdXJhdGlvblNlYzogMTAsXG4gICAgICAgIGFmZmVjdGVkUm91dGU6IHJvdXRlLFxuICAgICAgfTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NhbmRzdG9ybScpO1xuICAgICAgdGhpcy5zaG93QmFubmVyKGBTYW5kc3Rvcm0gb24gdGhlICR7cm91dGUgPT09ICdub3J0aCcgPyAnVGFnaGF6YScgOiByb3V0ZSA9PT0gJ2Vhc3QnID8gJ0NhaXJvJyA6ICdHb2xkZmllbGRzJ30gcm9hZCBcdTIwMTQgY2FyYXZhbnMgcmlzayBjYXJnbyBsb3NzIWAsICdcdUQ4M0NcdURGMkFcdUZFMEYnLCAnd2FybmluZycsIDEwKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoa2luZCA9PT0gJ2hhcm1hdHRhbicpIHtcbiAgICAgIHRoaXMuYWN0aXZlRXZlbnQgPSB7XG4gICAgICAgIGtpbmQ6ICdoYXJtYXR0YW4nLFxuICAgICAgICB0aXRsZTogJ0hhcm1hdHRhbiBIYXplJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdEcnkgU2FoYXJhbiBkdXN0IHNsb3dzIGFsbCBjYXJhdmFucyBhY3Jvc3MgdGhlIGR1bmVzLicsXG4gICAgICAgIHJlbWFpbmluZ1NlYzogMTEsXG4gICAgICAgIGR1cmF0aW9uU2VjOiAxMSxcbiAgICAgIH07XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzYW5kc3Rvcm0nKTtcbiAgICAgIHRoaXMuc2hvd0Jhbm5lcignSGFybWF0dGFuIEhhemUgYmxhbmtldHMgdGhlIFNhaGFyYSBcdTIwMTQgY2FyYXZhbiB0cmF2ZWwgc2xvd2VkIGJ5IDM4JS4nLCAnXHVEODNDXHVERjJCXHVGRTBGJywgJ3dhcm5pbmcnLCAxMSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gUml2YWwgbWVyY2hhbnRzIGZsb29kIENhaXJvXG4gICAgdGhpcy5jYWlyb1ZhbHVlID0gTWF0aC5tYXgoRUNPTk9NWS5jYWlyb01pblZhbHVlLCB0aGlzLmNhaXJvVmFsdWUgLSAyMCk7XG4gICAgdGhpcy5hY3RpdmVFdmVudCA9IHtcbiAgICAgIGtpbmQ6ICdyaXZhbF9tZXJjaGFudHMnLFxuICAgICAgdGl0bGU6ICdSaXZhbCBNZXJjaGFudHMgRmxvb2QgQ2Fpcm8nLFxuICAgICAgZGVzY3JpcHRpb246ICdGb3JlaWduIHN5bmRpY2F0ZXMgZHVtcGVkIGdvbGQgaW4gQ2Fpcm8sIGRyb3BwaW5nIGNvaW4gdmFsdWUgYnkgMjAlIScsXG4gICAgICByZW1haW5pbmdTZWM6IDgsXG4gICAgICBkdXJhdGlvblNlYzogOCxcbiAgICB9O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2luZmxhdGlvbicpO1xuICAgIHRoaXMucHVzaFRvYXN0KCdjYWlybycsICdSaXZhbCBGbG9vZCEgLTIwJSBDb2luIFZhbHVlJywgJyNmZjdlNTInKTtcbiAgICB0aGlzLnNob3dCYW5uZXIoJ1JpdmFsIG1lcmNoYW50cyBmbG9vZGVkIENhaXJvIG1hcmtldHMhIENvaW4gdmFsdWUgZmVsbCBieSAyMCUuJywgJ1x1MjZBMFx1RkUwRicsICd3YXJuaW5nJywgOCk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrV2luTG9zcygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnByZXN0aWdlID49IDEwMCkge1xuICAgICAgdGhpcy5wcmVzdGlnZSA9IDEwMDtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndmljdG9yeScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy50cmVhc3VyeSA8IDApIHtcbiAgICAgIHRoaXMudHJlYXN1cnkgPSAwO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5sb3NzUmVhc29uID0gJ1RoZSBSb3lhbCBUcmVhc3VyeSBvZiBUaW1idWt0dSB3ZW50IGJhbmtydXB0IGFuZCBjb3VsZCBubyBsb25nZXIgc3VzdGFpbiB0aGUgY2FyYXZhbnMuJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2luZmxhdGlvbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy5wcmVzdGlnZSA8PSAwKSB7XG4gICAgICB0aGlzLnByZXN0aWdlID0gMDtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMubG9zc1JlYXNvbiA9ICdDaXR5IFJlcHV0YXRpb24gY29sbGFwc2VkIGFmdGVyIGhhcnNoIHRheGF0aW9uIGRyb3ZlIG1lcmNoYW50cyBhd2F5IGZyb20gVGltYnVrdHUuJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2luZmxhdGlvbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcHVzaFRvYXN0KG5vZGVJZDogTm9kZUlkLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyBpZDogdGhpcy5uZXh0VG9hc3RJZCsrLCBub2RlSWQsIHRleHQsIGNvbG9yIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93QmFubmVyKFxuICAgIHRleHQ6IHN0cmluZyxcbiAgICBpY29uOiBzdHJpbmcsXG4gICAgdG9uZTogJ25vcm1hbCcgfCAnd2FybmluZycgfCAncm95YWwnLFxuICAgIGR1cmF0aW9uU2VjOiBudW1iZXIsXG4gICk6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudEJhbm5lciA9IHsgdGV4dCwgaWNvbiwgdG9uZSB9O1xuICAgIHRoaXMuYmFubmVyVGltZXIgPSBkdXJhdGlvblNlYztcbiAgICB0aGlzLmVtaXQoJ2Jhbm5lcicsIHRoaXMuY3VycmVudEJhbm5lcik7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIGNvbnN0IHllYXIgPSAxMzIxICsgTWF0aC5mbG9vcih0aGlzLmVsYXBzZWRTZWMgLyBFQ09OT01ZLnNlY1BlclllYXIpO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IE1hdGgucm91bmQodGhpcy5wcmVzdGlnZSAqIDEwICsgdGhpcy50cmVhc3VyeSksXG4gICAgICB0cmVhc3VyeTogTWF0aC5yb3VuZCh0aGlzLnRyZWFzdXJ5KSxcbiAgICAgIHNhbHQ6IE1hdGgucm91bmQodGhpcy5zYWx0KSxcbiAgICAgIGdvbGQ6IE1hdGgucm91bmQodGhpcy5nb2xkKSxcbiAgICAgIHByZXN0aWdlOiBNYXRoLnJvdW5kKHRoaXMucHJlc3RpZ2UpLFxuICAgICAgY2Fpcm9WYWx1ZTogTWF0aC5yb3VuZCh0aGlzLmNhaXJvVmFsdWUpLFxuICAgICAgaW5mbGF0aW9uQWN0aXZlOiB0aGlzLmNhaXJvVmFsdWUgPCBFQ09OT01ZLmNhaXJvSW5mbGF0aW9uVGhyZXNob2xkLFxuICAgICAgdGF4TGV2ZWw6IHRoaXMudGF4TGV2ZWwsXG4gICAgICB5ZWFyLFxuICAgICAgZWxhcHNlZFNlYzogTnVtYmVyKHRoaXMuZWxhcHNlZFNlYy50b0ZpeGVkKDIpKSxcbiAgICAgIHNwZWVkTXVsdGlwbGllcjogdGhpcy5zcGVlZE11bHRpcGxpZXIsXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgY2FyYXZhbnM6IHRoaXMuY2FyYXZhbnMubWFwKChjKSA9PiAoeyAuLi5jIH0pKSxcbiAgICAgIGNvbW1pc3Npb25lZElkczogQXJyYXkuZnJvbSh0aGlzLmNvbW1pc3Npb25lZElkcyksXG4gICAgICBhY3RpdmVFdmVudDogdGhpcy5hY3RpdmVFdmVudCA/IHsgLi4udGhpcy5hY3RpdmVFdmVudCB9IDogbnVsbCxcbiAgICAgIHBpbGdyaW1hZ2VUcmlnZ2VyZWQ6IHRoaXMucGlsZ3JpbWFnZVRyaWdnZXJlZCxcbiAgICAgIHBpbGdyaW1hZ2VBcnJpdmVkOiB0aGlzLnBpbGdyaW1hZ2VBcnJpdmVkLFxuICAgICAgY2FyYXZhbnNDb21wbGV0ZWQ6IHRoaXMuY2FyYXZhbnNDb21wbGV0ZWQsXG4gICAgICBsb3NzUmVhc29uOiB0aGlzLmxvc3NSZWFzb24sXG4gICAgICBsaXZlczogdGhpcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicgPyAwIDogMSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiAwLjQ4LFxuICAgICAgICB5OiAwLjUzLFxuICAgICAgICBhY3RpdmVDYXJhdmFuczogdGhpcy5jYXJhdmFucy5sZW5ndGgsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZW1pdFN0YXRlKCk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnc3RhdGUnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgRUNPTk9NWSwgTUFOVVNDUklQVFMgfSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHR5cGUgeyBHYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IENhcmF2YW5TaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEdhbWVTdGF0ZVNuYXBzaG90LCBUYXhMZXZlbCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogQ2FyYXZhblNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEdhbWVBdWRpbztcblxuICBwcml2YXRlIGVsVHJlYXN1cnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRyZWFzdXJ5JykhO1xuICBwcml2YXRlIGVsU2FsdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2FsdCcpITtcbiAgcHJpdmF0ZSBlbEdvbGQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWdvbGQnKSE7XG4gIHByaXZhdGUgZWxQcmVzdGlnZVZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcHJlc3RpZ2UtdmFsJykhO1xuICBwcml2YXRlIGVsUHJlc3RpZ2VCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXByZXN0aWdlLWJhcicpITtcbiAgcHJpdmF0ZSBlbENhaXJvTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNhaXJvLWxhYmVsJykhO1xuICBwcml2YXRlIGVsQ2Fpcm9WYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNhaXJvLXZhbCcpITtcbiAgcHJpdmF0ZSBlbENhaXJvQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jYWlyby1iYXInKSE7XG4gIHByaXZhdGUgZWxDYWlyb1BpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2Fpcm8tbWV0ZXItcGlsbCcpITtcbiAgcHJpdmF0ZSBlbFllYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXllYXInKSE7XG5cbiAgcHJpdmF0ZSBidG5TcGVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGJ0blNhbHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRpc3BhdGNoLXNhbHQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzdWJTYWx0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1Yi1kaXNwYXRjaC1zYWx0JykhO1xuICBwcml2YXRlIGJ0bkJhcnRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGlzcGF0Y2gtYmFydGVyJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgc3ViQmFydGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1Yi1kaXNwYXRjaC1iYXJ0ZXInKSE7XG4gIHByaXZhdGUgYnRuQ2Fpcm8gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRpc3BhdGNoLWNhaXJvJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgc3ViQ2Fpcm8gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3ViLWRpc3BhdGNoLWNhaXJvJykhO1xuXG4gIHByaXZhdGUgYnRuU2Fua29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2Fua29yZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHN1YlNhbmtvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3ViLXNhbmtvcmUnKSE7XG4gIHByaXZhdGUgc2Fua29yZURyYXdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzYW5rb3JlLWRyYXdlcicpITtcbiAgcHJpdmF0ZSBzYW5rb3JlTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzYW5rb3JlLWxpc3QnKSE7XG4gIHByaXZhdGUgYnRuQ2xvc2VTYW5rb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1zYW5rb3JlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBldmVudEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1iYW5uZXInKSE7XG4gIHByaXZhdGUgZXZlbnRCYW5uZXJJY29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lci1pY29uJykhO1xuICBwcml2YXRlIGV2ZW50QmFubmVyVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1iYW5uZXItdGV4dCcpITtcblxuICBwcml2YXRlIGh1ZFJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJvb3QnKSE7XG4gIHByaXZhdGUgdGl0bGVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBidG5TdGFydEdhbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBoZWxwTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBidG5DbG9zZUhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWhlbHAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbmRFeWVicm93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1leWVicm93JykhO1xuICBwcml2YXRlIGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmRTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGVuZFN0YXRUcmVhc3VyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3RhdC10cmVhc3VyeScpITtcbiAgcHJpdmF0ZSBlbmRTdGF0VGV4dHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXQtdGV4dHMnKSE7XG4gIHByaXZhdGUgZW5kU3RhdENhcmF2YW5zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0LWNhcmF2YW5zJykhO1xuICBwcml2YXRlIGVuZFN0YXRZZWFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0LXllYXInKSE7XG4gIHByaXZhdGUgYnRuUGxheUFnYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0YXhCdXR0b25zOiBIVE1MQnV0dG9uRWxlbWVudFtdID0gQXJyYXkuZnJvbShcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRheC1idG4nKSxcbiAgKTtcblxuICBjb25zdHJ1Y3RvcihzaW06IENhcmF2YW5TaW11bGF0aW9uLCBhdWRpbzogR2FtZUF1ZGlvKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHVubG9ja0F1ZGlvID0gKCkgPT4gdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgdGhpcy5idG5TdGFydEdhbWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc3RhcnRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBsYXlBZ2Fpbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNhbmtvcmVEcmF3ZXIuY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpO1xuICAgICAgdGhpcy5zaW0ucmVzdGFydCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2Fua29yZURyYXdlci5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgICB0aGlzLnNpbS5yZXN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVNwZWVkKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCghdGhpcy5zaW0ucGF1c2VkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5IZWxwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB0aGlzLnNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNsb3NlSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB0aGlzLnNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TYWx0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMuc2ltLmRpc3BhdGNoKCdzYWx0X3J1bicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5CYXJ0ZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0uZGlzcGF0Y2goJ3NpbGVudF9iYXJ0ZXInKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ2Fpcm8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5zaW0uZGlzcGF0Y2goJ2NhaXJvX2V4cG9ydCcpO1xuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy50YXhCdXR0b25zKSB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICAgIGNvbnN0IGxldmVsID0gYnRuLmRhdGFzZXQudGF4IGFzIFRheExldmVsO1xuICAgICAgICBpZiAobGV2ZWwpIHRoaXMuc2ltLnNldFRheChsZXZlbCk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmJ0blNhbmtvcmUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy50b2dnbGVTYW5rb3JlRHJhd2VyKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNsb3NlU2Fua29yZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2Fua29yZURyYXdlci5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIGRlc2t0b3AgY29tZm9ydFxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmIChlLmtleSA9PT0gJyAnICYmIHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKCF0aGlzLnNpbS5wYXVzZWQpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzEnICYmIHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICAgIHRoaXMuc2ltLmRpc3BhdGNoKCdzYWx0X3J1bicpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzInICYmIHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHVubG9ja0F1ZGlvKCk7XG4gICAgICAgIHRoaXMuc2ltLmRpc3BhdGNoKCdzaWxlbnRfYmFydGVyJyk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMycgJiYgdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdW5sb2NrQXVkaW8oKTtcbiAgICAgICAgdGhpcy5zaW0uZGlzcGF0Y2goJ2NhaXJvX2V4cG9ydCcpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgdGhpcy5zYW5rb3JlRHJhd2VyLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICAgICAgdGhpcy5oZWxwTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignc3RhdGUnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICAgIHRoaXMuc2ltLm9uKCdzZngnLCAoa2V5KSA9PiB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5KSk7XG4gICAgdGhpcy5zaW0ub24oJ2Jhbm5lcicsIChwYXlsb2FkKSA9PiB7XG4gICAgICBpZiAoIXBheWxvYWQpIHtcbiAgICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJywgJ3dhcm5pbmcnLCAncm95YWwnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5ldmVudEJhbm5lckljb24udGV4dENvbnRlbnQgPSBwYXlsb2FkLmljb247XG4gICAgICB0aGlzLmV2ZW50QmFubmVyVGV4dC50ZXh0Q29udGVudCA9IHBheWxvYWQudGV4dDtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnd2FybmluZycsICdyb3lhbCcpO1xuICAgICAgaWYgKHBheWxvYWQudG9uZSA9PT0gJ3dhcm5pbmcnKSB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3dhcm5pbmcnKTtcbiAgICAgIGlmIChwYXlsb2FkLnRvbmUgPT09ICdyb3lhbCcpIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgncm95YWwnKTtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVNhbmtvcmVEcmF3ZXIoZm9yY2VPcGVuPzogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IG9wZW4gPSBmb3JjZU9wZW4gIT09IHVuZGVmaW5lZCA/IGZvcmNlT3BlbiA6ICF0aGlzLnNhbmtvcmVEcmF3ZXIuY2xhc3NMaXN0LmNvbnRhaW5zKCdvcGVuJyk7XG4gICAgdGhpcy5zYW5rb3JlRHJhd2VyLmNsYXNzTGlzdC50b2dnbGUoJ29wZW4nLCBvcGVuKTtcbiAgICBpZiAob3BlbikgdGhpcy5yZW5kZXJTYW5rb3JlTGlzdCh0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gTW9kYWxzIHZpc2liaWxpdHlcbiAgICB0aGlzLmh1ZFJvb3QuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAncGxheWluZycpO1xuICAgIHRoaXMudGl0bGVNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgY29uc3QgaXNFbmRlZCA9IHNuYXAuc2NyZWVuID09PSAndmljdG9yeScgfHwgc25hcC5zY3JlZW4gPT09ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNFbmRlZCk7XG5cbiAgICBpZiAoaXNFbmRlZCkge1xuICAgICAgdGhpcy5zYW5rb3JlRHJhd2VyLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICAgIHRoaXMuZW5kRXllYnJvdy50ZXh0Q29udGVudCA9ICdHb2xkZW4gQWdlIG9mIHRoZSBNYWxpIEVtcGlyZSc7XG4gICAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnSmV3ZWwgb2YgdGhlIFNhaGFyYSc7XG4gICAgICAgIHRoaXMuZW5kU3VtbWFyeS50ZXh0Q29udGVudCA9XG4gICAgICAgICAgJ1NhbmtvcmUgVW5pdmVyc2l0eSBzdGFuZHMgYXMgdGhlIGJlYWNvbiBvZiBXZXN0IEFmcmljYW4gc2Nob2xhcnNoaXAsIGZ1bmRlZCBieSB5b3VyIHdpc2UgU2FoYXJhbiB0cmFkZSBzdGV3YXJkc2hpcC4nO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5lbmRFeWVicm93LnRleHRDb250ZW50ID0gJ1JlaWduIEVuZGVkJztcbiAgICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdUaGUgQ2FyYXZhbnMgRmFsbCBTaWxlbnQnO1xuICAgICAgICB0aGlzLmVuZFN1bW1hcnkudGV4dENvbnRlbnQgPVxuICAgICAgICAgIHNuYXAubG9zc1JlYXNvbiB8fCAnVGhlIG1hcmtldHMgb2YgVGltYnVrdHUgY291bGQgbm8gbG9uZ2VyIHN1c3RhaW4gdGhlIHJveWFsIHRyZWFzdXJ5Lic7XG4gICAgICB9XG4gICAgICB0aGlzLmVuZFN0YXRUcmVhc3VyeS50ZXh0Q29udGVudCA9IGAke3NuYXAudHJlYXN1cnl9Z2A7XG4gICAgICB0aGlzLmVuZFN0YXRUZXh0cy50ZXh0Q29udGVudCA9IGAke3NuYXAuY29tbWlzc2lvbmVkSWRzLmxlbmd0aH0vJHtNQU5VU0NSSVBUUy5sZW5ndGh9YDtcbiAgICAgIHRoaXMuZW5kU3RhdENhcmF2YW5zLnRleHRDb250ZW50ID0gYCR7c25hcC5jYXJhdmFuc0NvbXBsZXRlZH1gO1xuICAgICAgdGhpcy5lbmRTdGF0WWVhci50ZXh0Q29udGVudCA9IGAke3NuYXAueWVhcn0gQ0VgO1xuICAgIH1cblxuICAgIC8vIFRvcCBzdGF0c1xuICAgIHRoaXMuZWxUcmVhc3VyeS50ZXh0Q29udGVudCA9IGAke3NuYXAudHJlYXN1cnl9Z2A7XG4gICAgdGhpcy5lbFRyZWFzdXJ5LmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIHNuYXAudHJlYXN1cnkgPCA0MCk7XG4gICAgdGhpcy5lbFNhbHQudGV4dENvbnRlbnQgPSBgJHtzbmFwLnNhbHR9YDtcbiAgICB0aGlzLmVsR29sZC50ZXh0Q29udGVudCA9IGAke3NuYXAuZ29sZH1gO1xuICAgIHRoaXMuZWxZZWFyLnRleHRDb250ZW50ID0gYCR7c25hcC55ZWFyfSBDRWA7XG5cbiAgICAvLyBQcmVzdGlnZSBiYXJcbiAgICB0aGlzLmVsUHJlc3RpZ2VWYWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLnByZXN0aWdlfSVgO1xuICAgIHRoaXMuZWxQcmVzdGlnZUJhci5zdHlsZS53aWR0aCA9IGAke01hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgc25hcC5wcmVzdGlnZSkpfSVgO1xuXG4gICAgLy8gTHVtaW5vdXMgQ2Fpcm8gQ29pbi1WYWx1ZSBNZXRlclxuICAgIHRoaXMuZWxDYWlyb1ZhbC50ZXh0Q29udGVudCA9IGAke3NuYXAuY2Fpcm9WYWx1ZX0lYDtcbiAgICBjb25zdCBjYWlyb1BjdCA9IE1hdGgubWF4KDYsIE1hdGgubWluKDEwMCwgKHNuYXAuY2Fpcm9WYWx1ZSAvIDExNSkgKiAxMDApKTtcbiAgICB0aGlzLmVsQ2Fpcm9CYXIuc3R5bGUud2lkdGggPSBgJHtjYWlyb1BjdH0lYDtcbiAgICB0aGlzLmVsQ2Fpcm9CYXIuY2xhc3NMaXN0LnJlbW92ZSgnY29pbi1oZWFsdGh5JywgJ2NvaW4taGVhdGVkJywgJ2NvaW4taW5mbGF0ZWQnKTtcbiAgICBpZiAoc25hcC5jYWlyb1ZhbHVlID49IDc1KSB7XG4gICAgICB0aGlzLmVsQ2Fpcm9CYXIuY2xhc3NMaXN0LmFkZCgnY29pbi1oZWFsdGh5Jyk7XG4gICAgICB0aGlzLmVsQ2Fpcm9MYWJlbC50ZXh0Q29udGVudCA9ICdDYWlybyBDb2luIFZhbHVlJztcbiAgICAgIHRoaXMuZWxDYWlyb1BpbGwuY2xhc3NMaXN0LnJlbW92ZSgnaW5mbGF0ZWQtcHVsc2UnKTtcbiAgICB9IGVsc2UgaWYgKHNuYXAuY2Fpcm9WYWx1ZSA+PSA1NSkge1xuICAgICAgdGhpcy5lbENhaXJvQmFyLmNsYXNzTGlzdC5hZGQoJ2NvaW4taGVhdGVkJyk7XG4gICAgICB0aGlzLmVsQ2Fpcm9MYWJlbC50ZXh0Q29udGVudCA9ICdDYWlybyBIZWF0ZWQnO1xuICAgICAgdGhpcy5lbENhaXJvUGlsbC5jbGFzc0xpc3QucmVtb3ZlKCdpbmZsYXRlZC1wdWxzZScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVsQ2Fpcm9CYXIuY2xhc3NMaXN0LmFkZCgnY29pbi1pbmZsYXRlZCcpO1xuICAgICAgdGhpcy5lbENhaXJvTGFiZWwudGV4dENvbnRlbnQgPSAnSU5GTEFUSU9OISc7XG4gICAgICB0aGlzLmVsQ2Fpcm9QaWxsLmNsYXNzTGlzdC5hZGQoJ2luZmxhdGVkLXB1bHNlJyk7XG4gICAgfVxuXG4gICAgLy8gU3BlZWQgJiBQYXVzZSBidXR0b25zXG4gICAgdGhpcy5idG5TcGVlZC50ZXh0Q29udGVudCA9IGAke3NuYXAuc3BlZWRNdWx0aXBsaWVyfVx1MDBEN2A7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNwZWVkTXVsdGlwbGllciA9PT0gMik7XG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHNuYXAucGF1c2VkID8gJ1x1MjVCNicgOiAnSUknO1xuICAgIHRoaXMuYnRuUGF1c2UuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5wYXVzZWQpO1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ1x1MjY2QSBPZmYnIDogJ1x1MjY2QSBPbic7XG5cbiAgICAvLyBEaXNwYXRjaCBidXR0b25zXG4gICAgY29uc3Qgc2FsdENvc3QgPSB0aGlzLnNpbS5nZXRTYWx0RGlzcGF0Y2hDb3N0KCk7XG4gICAgY29uc3QgZXN0UGF5b3V0ID0gdGhpcy5zaW0uZ2V0RXN0aW1hdGVkQ2Fpcm9QYXlvdXQoKTtcbiAgICBjb25zdCBhdENhcCA9IHRoaXMuc2ltLmdldEFjdGl2ZVBsYXllckNhcmF2YW5Db3VudCgpID49IEVDT05PTVkubWF4QWN0aXZlUGxheWVyQ2FyYXZhbnM7XG4gICAgY29uc3QgcGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG5cbiAgICB0aGlzLnN1YlNhbHQudGV4dENvbnRlbnQgPSBgLSR7c2FsdENvc3R9ZyBcdTIxOTIgKyR7RUNPTk9NWS5zYWx0UnVuWWllbGR9IFNhbHRgO1xuICAgIHRoaXMuYnRuU2FsdC5kaXNhYmxlZCA9ICFwbGF5aW5nIHx8IGF0Q2FwIHx8IHNuYXAudHJlYXN1cnkgPCBzYWx0Q29zdDtcblxuICAgIGNvbnN0IGJhcnRlcllpZWxkID0gTWF0aC5yb3VuZChcbiAgICAgIEVDT05PTVkuYmFydGVyR29sZFlpZWxkICogKHRoaXMuc2ltLmhhc0JvbnVzKCdiYXJ0ZXJfeWllbGQnKSA/IDEuMjUgOiAxLjApLFxuICAgICk7XG4gICAgdGhpcy5zdWJCYXJ0ZXIudGV4dENvbnRlbnQgPSBgJHtFQ09OT01ZLmJhcnRlclNhbHRDb3N0fSBTYWx0IFx1MjE5MiArJHtiYXJ0ZXJZaWVsZH0gR29sZGA7XG4gICAgdGhpcy5idG5CYXJ0ZXIuZGlzYWJsZWQgPSAhcGxheWluZyB8fCBhdENhcCB8fCBzbmFwLnNhbHQgPCBFQ09OT01ZLmJhcnRlclNhbHRDb3N0O1xuXG4gICAgdGhpcy5zdWJDYWlyby50ZXh0Q29udGVudCA9IGAke0VDT05PTVkuY2Fpcm9Hb2xkQW1vdW50fSBHb2xkIFx1MjE5MiB+JHtlc3RQYXlvdXR9Z2A7XG4gICAgdGhpcy5idG5DYWlyby5kaXNhYmxlZCA9ICFwbGF5aW5nIHx8IGF0Q2FwIHx8IHNuYXAuZ29sZCA8IEVDT05PTVkuY2Fpcm9Hb2xkQW1vdW50O1xuICAgIHRoaXMuYnRuQ2Fpcm8uY2xhc3NMaXN0LnRvZ2dsZSgnd2Fybi1idG4nLCBzbmFwLmluZmxhdGlvbkFjdGl2ZSk7XG5cbiAgICAvLyBUYXggcG9saWN5IGJ1dHRvbnNcbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLnRheEJ1dHRvbnMpIHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBidG4uZGF0YXNldC50YXggPT09IHNuYXAudGF4TGV2ZWwpO1xuICAgIH1cblxuICAgIC8vIFNhbmtvcmUgTGlicmFyeSBzdW1tYXJ5XG4gICAgdGhpcy5zdWJTYW5rb3JlLnRleHRDb250ZW50ID0gYCR7c25hcC5jb21taXNzaW9uZWRJZHMubGVuZ3RofS8ke01BTlVTQ1JJUFRTLmxlbmd0aH0gVGV4dHMgXHUwMEI3IEZ1bmRgO1xuXG4gICAgLy8gUmVmcmVzaCBkcmF3ZXIgaWYgb3BlblxuICAgIGlmICh0aGlzLnNhbmtvcmVEcmF3ZXIuY2xhc3NMaXN0LmNvbnRhaW5zKCdvcGVuJykpIHtcbiAgICAgIHRoaXMucmVuZGVyU2Fua29yZUxpc3Qoc25hcCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTYW5rb3JlTGlzdChzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMuc2Fua29yZUxpc3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBmb3IgKGNvbnN0IG1zIG9mIE1BTlVTQ1JJUFRTKSB7XG4gICAgICBjb25zdCBvd25lZCA9IHNuYXAuY29tbWlzc2lvbmVkSWRzLmluY2x1ZGVzKG1zLmlkKTtcbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gYG1hbnVzY3JpcHQtY2FyZCR7b3duZWQgPyAnIG93bmVkJyA6ICcnfWA7XG5cbiAgICAgIGNvbnN0IGluZm8gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGluZm8uY2xhc3NOYW1lID0gJ21zLWluZm8nO1xuICAgICAgaW5mby5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJtcy1uYW1lXCI+JHttcy50aXRsZX08L3NwYW4+PHNwYW4gY2xhc3M9XCJtcy1kZXNjXCI+KyR7bXMucHJlc3RpZ2VHYWlufSUgUHJlc3RpZ2UgXHUwMEI3ICR7bXMuYm9udXNUZXh0fTwvc3Bhbj5gO1xuICAgICAgY2FyZC5hcHBlbmRDaGlsZChpbmZvKTtcblxuICAgICAgaWYgKG93bmVkKSB7XG4gICAgICAgIGNvbnN0IHRhZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgdGFnLmNsYXNzTmFtZSA9ICdtcy1vd25lZC10YWcnO1xuICAgICAgICB0YWcudGV4dENvbnRlbnQgPSAnXHUyNzEzIEFyY2hpdmVkJztcbiAgICAgICAgY2FyZC5hcHBlbmRDaGlsZCh0YWcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGJ0bi5jbGFzc05hbWUgPSAnbXMtYnRuJztcbiAgICAgICAgYnRuLnRleHRDb250ZW50ID0gYCR7bXMuY29zdH1nYDtcbiAgICAgICAgYnRuLmRpc2FibGVkID0gc25hcC50cmVhc3VyeSA8IG1zLmNvc3QgfHwgc25hcC5zY3JlZW4gIT09ICdwbGF5aW5nJztcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uY29tbWlzc2lvbihtcy5pZCkpO1xuICAgICAgICBjYXJkLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuc2Fua29yZUxpc3QuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuXG4gICAgLy8gUmVwZWF0YWJsZSBFbmRvd21lbnQgY2FyZFxuICAgIGNvbnN0IGVuZG93Q2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGVuZG93Q2FyZC5jbGFzc05hbWUgPSAnbWFudXNjcmlwdC1jYXJkJztcbiAgICBjb25zdCBlbmRvd0luZm8gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBlbmRvd0luZm8uY2xhc3NOYW1lID0gJ21zLWluZm8nO1xuICAgIGVuZG93SW5mby5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJtcy1uYW1lXCI+RW5kb3cgU2Fua29yZSBTY2hvbGFyczwvc3Bhbj48c3BhbiBjbGFzcz1cIm1zLWRlc2NcIj5SZXBlYXRhYmxlIHBhdHJvbmFnZSBcdTAwQjcgKyR7RUNPTk9NWS5lbmRvd1ByZXN0aWdlR2Fpbn0lIFByZXN0aWdlPC9zcGFuPmA7XG4gICAgZW5kb3dDYXJkLmFwcGVuZENoaWxkKGVuZG93SW5mbyk7XG5cbiAgICBjb25zdCBlbmRvd0J0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGVuZG93QnRuLmNsYXNzTmFtZSA9ICdtcy1idG4nO1xuICAgIGVuZG93QnRuLnRleHRDb250ZW50ID0gYCR7RUNPTk9NWS5lbmRvd0Nvc3R9Z2A7XG4gICAgZW5kb3dCdG4uZGlzYWJsZWQgPSBzbmFwLnRyZWFzdXJ5IDwgRUNPTk9NWS5lbmRvd0Nvc3QgfHwgc25hcC5zY3JlZW4gIT09ICdwbGF5aW5nJztcbiAgICBlbmRvd0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLmVuZG93U2Nob2xhcnMoKSk7XG4gICAgZW5kb3dDYXJkLmFwcGVuZENoaWxkKGVuZG93QnRuKTtcbiAgICB0aGlzLnNhbmtvcmVMaXN0LmFwcGVuZENoaWxkKGVuZG93Q2FyZCk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsaUJBQzNELENBQUMsUUFBUSxRQUFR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QUFDbkQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxFQUFFO0FBQUEsUUFDYjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVUsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxVQUFVLEtBQUs7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsWUFBWTtBQUNWLFlBQUksVUFBVTtBQUFBLE1BQ2hCO0FBQUEsTUFDQSxVQUFVO0FBQ1IsWUFBSSxRQUFRO0FBQUEsTUFDZDtBQUFBLE1BQ0EsU0FBUyxNQUFxRDtBQUM1RCxlQUFPLElBQUksU0FBUyxJQUFJO0FBQUEsTUFDMUI7QUFBQSxNQUNBLE9BQU8sT0FBaUI7QUFDdEIsWUFBSSxPQUFPLEtBQUs7QUFBQSxNQUNsQjtBQUFBLE1BQ0EsV0FBVyxjQUFzQjtBQUMvQixlQUFPLElBQUksV0FBVyxZQUFZO0FBQUEsTUFDcEM7QUFBQSxNQUNBLGdCQUFnQjtBQUNkLGVBQU8sSUFBSSxjQUFjO0FBQUEsTUFDM0I7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
