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

  // ../tmp/pf-build-phaser-shim-C24vFU/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-C24vFU/phaser-global-shim.cjs"(exports, module) {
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
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "manchester_mill_steam_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm: "assets/audio/bgm_victorian.mp3",
        build: "assets/audio/sfx_build.wav",
        upgrade: "assets/audio/sfx_upgrade.wav",
        steam: "assets/audio/sfx_steam.wav",
        whistle: "assets/audio/sfx_whistle.wav",
        coin: "assets/audio/sfx_coin.wav",
        reform: "assets/audio/sfx_reform.wav",
        alert: "assets/audio/sfx_alert.wav",
        click: "assets/audio/sfx_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.32, fadeMs: 900 });
      }
    }
    play(key, volume = 0.65, jitter = 0.05) {
      this.mgr.playSfx(key, { volume, jitter });
    }
    toggleMute() {
      return this.mgr.toggleMute();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/scenes/TownScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/config.ts
  var GRID_COLS = 10;
  var GRID_ROWS = 7;
  var RIVER_ROW = 3;
  var STARTING_TREASURY = 240;
  var OUTPUT_GOAL = 450;
  var TICK_INTERVAL_SEC = 1.6;
  var BUILDINGS = {
    empty: {
      type: "empty",
      label: "Surveyed Lot",
      shortDesc: "Open municipal plot ready for looms, tenements, or parks.",
      cost: 0,
      upkeep: 0,
      textileOutput: 0,
      jobs: 0,
      housing: 0,
      airPollution: 0,
      waterPollution: 0,
      sanitation: 0,
      transportBonus: 0
    },
    cottage: {
      type: "cottage",
      label: "Cottage Loom",
      shortDesc: "Hand-weaving brick cottage. Clean, modest output; upgrades to Waterwheel Mill.",
      cost: 30,
      upkeep: 2,
      textileOutput: 18,
      jobs: 8,
      housing: 0,
      airPollution: 1,
      waterPollution: 0,
      sanitation: 0,
      transportBonus: 0,
      forbidsRiver: true,
      upgradeTo: "waterwheel",
      upgradeCost: 65,
      spriteKey: "cottage_loom"
    },
    waterwheel: {
      type: "waterwheel",
      label: "Waterwheel Mill",
      shortDesc: "Hydropowered spinning mill. Strong output & low soot; upgrades to Watt Steam Mill.",
      cost: 95,
      upkeep: 5,
      textileOutput: 46,
      jobs: 18,
      housing: 0,
      airPollution: 3,
      waterPollution: 4,
      sanitation: 0,
      transportBonus: 0,
      forbidsRiver: true,
      upgradeTo: "steam",
      upgradeCost: 115,
      spriteKey: "waterwheel_mill"
    },
    steam: {
      type: "steam",
      label: "Watt Steam Mill",
      shortDesc: "Coal-fired powerhouse. Massive textile output, but heavy coal soot & smog risk.",
      cost: 210,
      upkeep: 10,
      textileOutput: 105,
      jobs: 32,
      housing: 0,
      airPollution: 14,
      waterPollution: 8,
      sanitation: 0,
      transportBonus: 0,
      forbidsRiver: true,
      spriteKey: "steam_mill"
    },
    canal: {
      type: "canal",
      label: "Canal Lock",
      shortDesc: "Stone barge canal along the river corridor. +8% town textile transport; upgrades to Railway.",
      cost: 25,
      upkeep: 1,
      textileOutput: 0,
      jobs: 4,
      housing: 0,
      airPollution: 0,
      waterPollution: 1,
      sanitation: 0,
      transportBonus: 0.08,
      requiresRiver: true,
      upgradeTo: "railway",
      upgradeCost: 70,
      spriteKey: "canal_tile"
    },
    railway: {
      type: "railway",
      label: "Iron Railway",
      shortDesc: "Steam rail line over the corridor. +18% town textile transport, minor coal smoke.",
      cost: 95,
      upkeep: 4,
      textileOutput: 0,
      jobs: 6,
      housing: 0,
      airPollution: 3,
      waterPollution: 0,
      sanitation: 0,
      transportBonus: 0.18,
      requiresRiver: true,
      spriteKey: "railway_tile"
    },
    tenement: {
      type: "tenement",
      label: "Worker Tenement",
      shortDesc: "Houses 26 mill hands. Needs parks & sanitation to prevent tenement disease.",
      cost: 35,
      upkeep: 2,
      textileOutput: 0,
      jobs: 0,
      housing: 26,
      airPollution: 2,
      waterPollution: 3,
      sanitation: -4,
      transportBonus: 0,
      forbidsRiver: true,
      spriteKey: "tenement"
    },
    park: {
      type: "park",
      label: "Sanitation Park",
      shortDesc: "Clean-water fountain & green square. Scrubs coal soot, boosts health & morale.",
      cost: 45,
      upkeep: 3,
      textileOutput: 0,
      jobs: 2,
      housing: 0,
      airPollution: -9,
      waterPollution: -6,
      sanitation: 12,
      transportBonus: 0,
      forbidsRiver: true,
      spriteKey: "sanitation_park"
    }
  };
  var REFORMS = [
    {
      id: "arbitration",
      name: "Compulsory Arbitration",
      cost: 60,
      repeatable: true,
      description: "Appoint municipal mediators to settle wage disputes immediately.",
      effectSummary: "Ends General Strike \u2022 +24% Worker Morale"
    },
    {
      id: "public_health_act",
      name: "Public Health Act",
      cost: 95,
      description: "Build municipal sewers & clean water mains. Trims profit margins 12% for 12 ticks.",
      effectSummary: "Halves Disease risk \u2022 +15% Health \u2022 Triggers Clean Air Surge"
    },
    {
      id: "factory_act",
      name: "Factory Act (10-Hr Day)",
      cost: 110,
      description: "End child labor & cap shifts. Trims output 12% for 10 ticks, then stabilizes labor.",
      effectSummary: "+20% Morale \u2022 +18% Long-Term Efficiency \u2022 Cuts Strike risk"
    },
    {
      id: "smoke_abatement",
      name: "Smoke Abatement Act",
      cost: 125,
      description: "Mandate condensing flues on all Watt Steam Mills to scrub coal soot.",
      effectSummary: "-45% Steam Mill Pollution \u2022 Triggers Clean Air Surge"
    },
    {
      id: "paved_walkways",
      name: "Paved Brick Walkways",
      cost: 80,
      description: "Pave civic avenues with gaslamps so citizens stroll safely across town.",
      effectSummary: "+10% Morale & Health \u2022 +10% Transport \u2022 Citizens Stroll"
    }
  ];
  var STARTER_LAYOUT = [
    { col: 2, row: 2, building: "cottage" },
    { col: 4, row: 2, building: "waterwheel" },
    { col: 6, row: 2, building: "cottage" },
    { col: 3, row: 3, building: "canal" },
    { col: 4, row: 3, building: "canal" },
    { col: 5, row: 3, building: "canal" },
    { col: 3, row: 4, building: "tenement" },
    { col: 6, row: 4, building: "tenement" },
    { col: 5, row: 5, building: "park" }
  ];

  // src/scenes/TownScene.ts
  var TownScene = class extends import_phaser.default.Scene {
    sim;
    selectedTool = "inspect";
    selectedCoord = null;
    hoverCoord = null;
    bgTile;
    boardOriginX = 0;
    boardOriginY = 0;
    tileSize = 64;
    boardGraphics;
    riverAnimGraphics;
    hoverGraphics;
    smogOverlay;
    buildingSprites = /* @__PURE__ */ new Map();
    badgeTexts = /* @__PURE__ */ new Map();
    labelObjects = [];
    puffs = [];
    citizens = [];
    transportVehicles = [];
    smokeSpawnTimer = 0;
    waterPhase = 0;
    onTileSelectCb;
    resizeHandler;
    constructor() {
      super({ key: "TownScene" });
    }
    bindSimulation(sim, onTileSelect) {
      this.sim = sim;
      this.onTileSelectCb = onTileSelect;
    }
    setTool(tool) {
      this.selectedTool = tool;
      this.drawHoverAndSelection();
    }
    getSelectedTile() {
      if (!this.selectedCoord || !this.sim) return null;
      return this.sim.getTile(this.selectedCoord.col, this.selectedCoord.row) ?? null;
    }
    preload() {
      this.load.image("blueprint_paper", "assets/backgrounds/blueprint_paper.png");
      this.load.image("cottage_loom", "assets/sprites/cottage_loom.png");
      this.load.image("waterwheel_mill", "assets/sprites/waterwheel_mill.png");
      this.load.image("steam_mill", "assets/sprites/steam_mill.png");
      this.load.image("tenement", "assets/sprites/tenement.png");
      this.load.image("sanitation_park", "assets/sprites/sanitation_park.png");
      this.load.image("canal_tile", "assets/sprites/canal_tile.png");
      this.load.image("railway_tile", "assets/sprites/railway_tile.png");
    }
    create() {
      this.buildingSprites.clear();
      this.badgeTexts.clear();
      this.labelObjects = [];
      this.puffs = [];
      this.citizens = [];
      this.transportVehicles = [];
      this.bgTile = this.add.tileSprite(0, 0, this.scale.width, this.scale.height, "blueprint_paper");
      this.bgTile.setOrigin(0, 0).setDepth(0);
      this.boardGraphics = this.add.graphics().setDepth(2);
      this.riverAnimGraphics = this.add.graphics().setDepth(3);
      this.hoverGraphics = this.add.graphics().setDepth(25);
      this.smogOverlay = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 1709328, 0).setOrigin(0, 0).setDepth(28);
      const cols = "ABCDEFGHIJ";
      for (let c = 0; c < GRID_COLS; c++) {
        const txt = this.add.text(0, 0, cols[c], {
          fontFamily: "SpaceMono, monospace",
          fontSize: "11px",
          color: "#c89b54"
        }).setOrigin(0.5).setDepth(5);
        this.labelObjects.push(txt);
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        const txt = this.add.text(0, 0, String(r + 1), {
          fontFamily: "SpaceMono, monospace",
          fontSize: "11px",
          color: r === RIVER_ROW ? "#66c7f4" : "#c89b54"
        }).setOrigin(0.5).setDepth(5);
        this.labelObjects.push(txt);
      }
      this.layoutBoard();
      this.rebuildAllSprites();
      this.rebuildVehicles();
      this.syncCitizens();
      this.input.on("pointermove", (pointer) => {
        const coord = this.screenToGrid(pointer.x, pointer.y);
        this.hoverCoord = coord;
        this.drawHoverAndSelection();
      });
      this.input.on("pointerdown", (pointer) => {
        if (!this.sim) return;
        const snap = this.sim.getSnapshot();
        if (snap.screen !== "playing") return;
        const coord = this.screenToGrid(pointer.x, pointer.y);
        if (!coord) return;
        this.handleTileTap(coord.col, coord.row);
      });
      if (this.sim) {
        this.sim.on("tileChanged", this.onTileChanged, this);
        this.sim.on("tickComplete", this.onTickComplete, this);
        this.sim.on("stateChanged", this.onStateChanged, this);
      }
      this.resizeHandler = () => {
        this.layoutBoard();
        this.positionAllSprites();
        this.drawHoverAndSelection();
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        if (this.sim) {
          this.sim.off("tileChanged", this.onTileChanged, this);
          this.sim.off("tickComplete", this.onTickComplete, this);
          this.sim.off("stateChanged", this.onStateChanged, this);
        }
      });
    }
    onTileChanged(tile, action) {
      this.syncSingleTileSprite(tile);
      this.rebuildVehicles();
      this.spawnBuildRing(tile.col, tile.row, action === "upgrade" ? 6735860 : 15057019);
      if (this.selectedCoord && this.selectedCoord.col === tile.col && this.selectedCoord.row === tile.row) {
        this.onTileSelectCb?.(tile);
      }
    }
    onTickComplete(snap) {
      this.syncCitizens();
      this.updateCrisisBadges(snap);
      if (snap.netIncome !== 0) {
        const mills = snap.tiles.filter(
          (t) => t.building === "cottage" || t.building === "waterwheel" || t.building === "steam"
        );
        if (mills.length > 0) {
          const pick = mills[snap.tick % mills.length];
          const pos = this.gridToCenter(pick.col, pick.row);
          const sign = snap.netIncome > 0 ? "+" : "";
          const color = snap.netIncome > 0 ? "#8ef0a8" : "#f28b82";
          this.spawnFloatingText(pos.x, pos.y - this.tileSize * 0.35, `${sign}\xA3${snap.netIncome}`, color);
        }
      }
    }
    onStateChanged(snap) {
      if (snap.tick === 0) {
        this.rebuildAllSprites();
        this.rebuildVehicles();
      }
      this.drawBoard();
      this.updateCrisisBadges(snap);
      this.syncCitizens();
    }
    handleTileTap(col, row) {
      const tile = this.sim.getTile(col, row);
      if (!tile) return;
      this.selectedCoord = { col, row };
      if (this.selectedTool === "inspect") {
        this.onTileSelectCb?.(tile);
        this.drawHoverAndSelection();
        return;
      }
      if (this.selectedTool === "demolish") {
        if (tile.building !== "empty") {
          this.sim.demolishTile(col, row);
        }
        this.onTileSelectCb?.(this.sim.getTile(col, row) ?? null);
        this.drawHoverAndSelection();
        return;
      }
      const placeType = this.selectedTool;
      if (tile.building === "empty") {
        const res = this.sim.placeBuilding(col, row, placeType);
        if (!res.ok && res.reason) {
          const pos = this.gridToCenter(col, row);
          this.spawnFloatingText(pos.x, pos.y - 10, res.reason, "#ffb4a9");
        }
      } else {
        this.onTileSelectCb?.(tile);
      }
      this.drawHoverAndSelection();
    }
    layoutBoard() {
      const w = this.scale.width;
      const h = this.scale.height;
      this.bgTile.setSize(w, h);
      this.smogOverlay.setSize(w, h);
      const compactH = h < 460;
      const topReserve = compactH ? 52 : w < 900 ? 74 : 88;
      const bottomReserve = compactH ? 58 : w < 900 ? 76 : 94;
      const sideReserve = compactH ? 24 : 34;
      const availW = Math.max(240, w - sideReserve * 2);
      const availH = Math.max(180, h - topReserve - bottomReserve);
      this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
      const boardW = this.tileSize * GRID_COLS;
      const boardH = this.tileSize * GRID_ROWS;
      this.boardOriginX = Math.floor((w - boardW) / 2);
      this.boardOriginY = Math.floor(topReserve + (availH - boardH) / 2);
      for (let c = 0; c < GRID_COLS; c++) {
        const lbl = this.labelObjects[c];
        if (lbl) lbl.setPosition(this.boardOriginX + (c + 0.5) * this.tileSize, this.boardOriginY - 12);
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        const lbl = this.labelObjects[GRID_COLS + r];
        if (lbl) lbl.setPosition(this.boardOriginX - 14, this.boardOriginY + (r + 0.5) * this.tileSize);
      }
      this.drawBoard();
    }
    drawBoard() {
      const g = this.boardGraphics;
      g.clear();
      const boardW = this.tileSize * GRID_COLS;
      const boardH = this.tileSize * GRID_ROWS;
      const x0 = this.boardOriginX;
      const y0 = this.boardOriginY;
      g.fillStyle(463135, 0.55);
      g.fillRoundedRect(x0 - 8, y0 - 8, boardW + 16, boardH + 16, 6);
      const riverY = y0 + RIVER_ROW * this.tileSize;
      g.fillStyle(1458779, 0.88);
      g.fillRect(x0, riverY, boardW, this.tileSize);
      g.lineStyle(2, 9350852, 0.45);
      g.lineBetween(x0, riverY + 2, x0 + boardW, riverY + 2);
      g.lineBetween(x0, riverY + this.tileSize - 2, x0 + boardW, riverY + this.tileSize - 2);
      const paved = this.sim?.hasReform("paved_walkways") || (this.sim?.getSnapshot().crises.cleanAirSurgeTicks ?? 0) > 0;
      if (paved) {
        g.lineStyle(3, 12083784, 0.45);
        for (let r = 1; r < GRID_ROWS; r++) {
          if (r === RIVER_ROW || r === RIVER_ROW + 1) continue;
          g.lineBetween(x0, y0 + r * this.tileSize, x0 + boardW, y0 + r * this.tileSize);
        }
      }
      g.lineStyle(1, 8173785, 0.28);
      for (let c = 0; c <= GRID_COLS; c++) {
        g.lineBetween(x0 + c * this.tileSize, y0, x0 + c * this.tileSize, y0 + boardH);
      }
      for (let r = 0; r <= GRID_ROWS; r++) {
        g.lineBetween(x0, y0 + r * this.tileSize, x0 + boardW, y0 + r * this.tileSize);
      }
      g.lineStyle(2, 13146964, 0.9);
      g.strokeRect(x0, y0, boardW, boardH);
      const bLen = 14;
      g.lineStyle(3, 15057019, 1);
      g.lineBetween(x0 - 4, y0 - 4, x0 + bLen, y0 - 4);
      g.lineBetween(x0 - 4, y0 - 4, x0 - 4, y0 + bLen);
      g.lineBetween(x0 + boardW + 4, y0 - 4, x0 + boardW - bLen, y0 - 4);
      g.lineBetween(x0 + boardW + 4, y0 - 4, x0 + boardW + 4, y0 + bLen);
      g.lineBetween(x0 - 4, y0 + boardH + 4, x0 + bLen, y0 + boardH + 4);
      g.lineBetween(x0 - 4, y0 + boardH + 4, x0 - 4, y0 + boardH - bLen);
      g.lineBetween(x0 + boardW + 4, y0 + boardH + 4, x0 + boardW - bLen, y0 + boardH + 4);
      g.lineBetween(x0 + boardW + 4, y0 + boardH + 4, x0 + boardW + 4, y0 + boardH - bLen);
    }
    drawHoverAndSelection() {
      const g = this.hoverGraphics;
      g.clear();
      if (this.hoverCoord && this.sim?.getSnapshot().screen === "playing") {
        const { col, row } = this.hoverCoord;
        const rx = this.boardOriginX + col * this.tileSize;
        const ry = this.boardOriginY + row * this.tileSize;
        let strokeColor = 15057019;
        if (this.selectedTool !== "inspect" && this.selectedTool !== "demolish") {
          const ok = this.sim.canPlace(col, row, this.selectedTool).ok;
          strokeColor = ok ? 6144643 : 14832972;
        } else if (this.selectedTool === "demolish") {
          strokeColor = 14832972;
        }
        g.fillStyle(strokeColor, 0.16);
        g.fillRect(rx + 1, ry + 1, this.tileSize - 2, this.tileSize - 2);
        g.lineStyle(2, strokeColor, 0.85);
        g.strokeRect(rx + 1, ry + 1, this.tileSize - 2, this.tileSize - 2);
      }
      if (this.selectedCoord) {
        const { col, row } = this.selectedCoord;
        const rx = this.boardOriginX + col * this.tileSize;
        const ry = this.boardOriginY + row * this.tileSize;
        g.lineStyle(2.5, 16178608, 1);
        g.strokeRect(rx + 2, ry + 2, this.tileSize - 4, this.tileSize - 4);
      }
    }
    rebuildAllSprites() {
      for (const sp of this.buildingSprites.values()) sp.destroy();
      this.buildingSprites.clear();
      if (!this.sim) return;
      for (const tile of this.sim.getSnapshot().tiles) {
        this.syncSingleTileSprite(tile);
      }
    }
    syncSingleTileSprite(tile) {
      const key = `${tile.col},${tile.row}`;
      const existing = this.buildingSprites.get(key);
      if (existing) {
        existing.destroy();
        this.buildingSprites.delete(key);
      }
      if (tile.building === "empty") return;
      const cfg = BUILDINGS[tile.building];
      if (!cfg.spriteKey) return;
      const pos = this.gridToCenter(tile.col, tile.row);
      const img = this.add.image(pos.x, pos.y, cfg.spriteKey).setDepth(10);
      this.scaleSpriteToTile(img, tile.building);
      this.buildingSprites.set(key, img);
    }
    positionAllSprites() {
      if (!this.sim) return;
      for (const tile of this.sim.getSnapshot().tiles) {
        const key = `${tile.col},${tile.row}`;
        const img = this.buildingSprites.get(key);
        if (!img) continue;
        const pos = this.gridToCenter(tile.col, tile.row);
        img.setPosition(pos.x, pos.y);
        this.scaleSpriteToTile(img, tile.building);
      }
    }
    scaleSpriteToTile(img, type) {
      const padFactor = type === "canal" || type === "railway" ? 1.02 : 0.92;
      const target = this.tileSize * padFactor;
      const maxDim = Math.max(img.width, img.height);
      const scale = target / maxDim;
      img.setScale(scale);
    }
    rebuildVehicles() {
      for (const v of this.transportVehicles) v.gfx.destroy();
      this.transportVehicles = [];
      if (!this.sim) return;
      const tiles = this.sim.getSnapshot().tiles;
      const hasRail = tiles.some((t) => t.building === "railway");
      const hasCanal = tiles.some((t) => t.building === "canal");
      if (hasCanal) {
        const barge = this.add.container(0, 0).setDepth(14);
        const hull = this.add.rectangle(0, 0, 22, 8, 7028262).setStrokeStyle(1, 14267260);
        const cargo = this.add.rectangle(-2, 0, 10, 5, 15260866);
        barge.add([hull, cargo]);
        this.transportVehicles.push({ gfx: barge, isTrain: false, xNorm: 0.2, speed: 0.055 });
      }
      if (hasRail) {
        const train = this.add.container(0, 0).setDepth(15);
        const loco = this.add.rectangle(8, 0, 16, 8, 2239027).setStrokeStyle(1, 15057019);
        const boiler = this.add.circle(13, 0, 2.5, 12602682);
        const car1 = this.add.rectangle(-8, 0, 13, 7, 9386282).setStrokeStyle(1, 13937002);
        const car2 = this.add.rectangle(-23, 0, 13, 7, 3887979).setStrokeStyle(1, 13937002);
        train.add([car2, car1, loco, boiler]);
        this.transportVehicles.push({ gfx: train, isTrain: true, xNorm: 0.1, speed: 0.14 });
      }
    }
    syncCitizens() {
      if (!this.sim) return;
      const snap = this.sim.getSnapshot();
      const paved = this.sim.hasReform("paved_walkways");
      const surge = snap.crises.cleanAirSurgeTicks > 0;
      const desiredCount = snap.publicHealth < 45 ? 0 : Math.min(18, Math.floor((paved ? 8 : 3) + (surge ? 6 : 0) + snap.publicHealth / 25));
      while (this.citizens.length < desiredCount) {
        const container = this.add.container(0, 0).setDepth(16);
        const coatColors = [3894949, 12606536, 5212782, 14264398, 9069716];
        const coat = this.add.circle(0, 0, 3.2, coatColors[this.citizens.length % coatColors.length]);
        const hat = this.add.circle(0, -1, 1.8, 15918800);
        container.add([coat, hat]);
        const rx = this.boardOriginX + Math.random() * (GRID_COLS * this.tileSize);
        const ry = this.boardOriginY + (Math.random() < 0.5 ? 2 : 5) * this.tileSize;
        container.setPosition(rx, ry);
        this.citizens.push({
          gfx: container,
          x: rx,
          y: ry,
          vx: (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 10),
          vy: 0,
          turnTimer: 2 + Math.random() * 3
        });
      }
      while (this.citizens.length > desiredCount) {
        const c = this.citizens.pop();
        c?.gfx.destroy();
      }
    }
    updateCrisisBadges(snap) {
      for (const txt of this.badgeTexts.values()) txt.destroy();
      this.badgeTexts.clear();
      for (const t of snap.tiles) {
        const isMill = t.building === "cottage" || t.building === "waterwheel" || t.building === "steam";
        if (snap.crises.generalStrike && isMill) {
          const pos = this.gridToCenter(t.col, t.row);
          const badge = this.add.text(pos.x, pos.y - this.tileSize * 0.28, "STRIKE", {
            fontFamily: "SpaceMono, monospace",
            fontSize: "10px",
            color: "#fff0ee",
            backgroundColor: "#a62620",
            padding: { x: 4, y: 2 }
          }).setOrigin(0.5).setDepth(22);
          this.badgeTexts.set(`${t.col},${t.row}`, badge);
        } else if (snap.crises.tenementDisease && t.building === "tenement") {
          const pos = this.gridToCenter(t.col, t.row);
          const badge = this.add.text(pos.x, pos.y - this.tileSize * 0.25, "ILLNESS", {
            fontFamily: "SpaceMono, monospace",
            fontSize: "10px",
            color: "#eaffdc",
            backgroundColor: "#3a6627",
            padding: { x: 4, y: 2 }
          }).setOrigin(0.5).setDepth(22);
          this.badgeTexts.set(`${t.col},${t.row}`, badge);
        }
      }
    }
    spawnBuildRing(col, row, color) {
      const pos = this.gridToCenter(col, row);
      const ring = this.add.circle(pos.x, pos.y, this.tileSize * 0.25, color, 0.2).setStrokeStyle(2.5, color).setDepth(24);
      this.tweens.add({
        targets: ring,
        scale: 2,
        alpha: 0,
        duration: 380,
        ease: "Cubic.easeOut",
        onComplete: () => ring.destroy()
      });
    }
    spawnFloatingText(x, y, text, color) {
      const t = this.add.text(x, y, text, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "12px",
        color,
        stroke: "#09111c",
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(26);
      this.tweens.add({
        targets: t,
        y: y - 24,
        alpha: 0,
        duration: 950,
        ease: "Cubic.easeOut",
        onComplete: () => t.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      if (!this.sim) return;
      this.sim.step(dt);
      const snap = this.sim.getSnapshot();
      this.waterPhase += dt * 22;
      this.riverAnimGraphics.clear();
      const riverY = this.boardOriginY + RIVER_ROW * this.tileSize;
      const boardW = GRID_COLS * this.tileSize;
      this.riverAnimGraphics.lineStyle(1.5, 9167103, 0.24);
      for (let i = 0; i < 12; i++) {
        const lx = this.boardOriginX + ((i * 92 + this.waterPhase) % (boardW - 24) + 4);
        const ly = riverY + 12 + i % 3 * ((this.tileSize - 24) / 2);
        this.riverAnimGraphics.lineBetween(lx, ly, lx + 18, ly);
      }
      const smogAlpha = snap.crises.smogBlackout ? 0.44 : Math.max(0, (70 - snap.airQuality) / 70) * 0.28;
      this.smogOverlay.setAlpha(smogAlpha);
      this.smokeSpawnTimer += dt;
      if (this.smokeSpawnTimer >= 0.22) {
        this.smokeSpawnTimer = 0;
        const isCleanSteam = snap.crises.cleanAirSurgeTicks > 0 || this.sim.hasReform("smoke_abatement");
        for (const tile of snap.tiles) {
          if (tile.building === "steam" && !snap.crises.generalStrike) {
            const pos = this.gridToCenter(tile.col, tile.row);
            this.spawnPuff(
              pos.x + this.tileSize * 0.18,
              pos.y - this.tileSize * 0.22,
              isCleanSteam ? 9428223 : 2500138,
              isCleanSteam ? 0.62 : 0.72,
              5,
              15
            );
          } else if (tile.building === "waterwheel" && !snap.crises.generalStrike && Math.random() < 0.35) {
            const pos = this.gridToCenter(tile.col, tile.row);
            this.spawnPuff(pos.x, pos.y - this.tileSize * 0.15, 10214645, 0.45, 3, 9);
          } else if (tile.building === "cottage" && !snap.crises.generalStrike && Math.random() < 0.22) {
            const pos = this.gridToCenter(tile.col, tile.row);
            this.spawnPuff(pos.x, pos.y - this.tileSize * 0.18, 13620958, 0.35, 3, 8);
          }
        }
      }
      for (let i = this.puffs.length - 1; i >= 0; i--) {
        const p = this.puffs[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.gfx.destroy();
          this.puffs.splice(i, 1);
          continue;
        }
        const u = p.life / p.maxLife;
        p.gfx.x += p.vx * dt;
        p.gfx.y += p.vy * dt;
        p.gfx.setRadius(p.startRadius + (p.endRadius - p.startRadius) * u);
        p.gfx.setAlpha((1 - u) * 0.65);
      }
      const stalled = snap.crises.smogBlackout;
      for (const v of this.transportVehicles) {
        if (!stalled) {
          v.xNorm = (v.xNorm + v.speed * dt) % 1;
        }
        const vx = this.boardOriginX + v.xNorm * boardW;
        const vy = riverY + this.tileSize * (v.isTrain ? 0.34 : 0.62);
        v.gfx.setPosition(vx, vy);
        if (v.isTrain && !stalled && Math.random() < 0.22) {
          this.spawnPuff(vx + 10, vy - 4, 14217727, 0.5, 2.5, 7);
        }
      }
      const minX = this.boardOriginX + 8;
      const maxX = this.boardOriginX + boardW - 8;
      for (const c of this.citizens) {
        c.x += c.vx * dt;
        if (c.x < minX) {
          c.x = minX;
          c.vx = Math.abs(c.vx);
        } else if (c.x > maxX) {
          c.x = maxX;
          c.vx = -Math.abs(c.vx);
        }
        c.gfx.setPosition(c.x, c.y + Math.sin(this.waterPhase * 0.25 + c.x * 0.1) * 1.2);
      }
    }
    spawnPuff(x, y, color, alpha, startR, endR) {
      if (this.puffs.length > 90) return;
      const gfx = this.add.circle(x, y, startR, color, alpha).setDepth(19);
      this.puffs.push({
        gfx,
        vx: 10 + Math.random() * 12,
        vy: -(16 + Math.random() * 14),
        life: 0,
        maxLife: 1.4 + Math.random() * 0.6,
        startRadius: startR,
        endRadius: endR
      });
    }
    gridToCenter(col, row) {
      return {
        x: this.boardOriginX + (col + 0.5) * this.tileSize,
        y: this.boardOriginY + (row + 0.5) * this.tileSize
      };
    }
    screenToGrid(x, y) {
      const col = Math.floor((x - this.boardOriginX) / this.tileSize);
      const row = Math.floor((y - this.boardOriginY) / this.tileSize);
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
      return { col, row };
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var TownSimulation = class extends eventemitter3_default {
    screen = "title";
    endlessMode = false;
    outcome = "none";
    year = 1820;
    tick = 0;
    speed = 1;
    accumulator = 0;
    treasury = STARTING_TREASURY;
    netIncome = 0;
    textileOutput = 0;
    workforceHoused = 0;
    workforceNeeded = 0;
    airQuality = 88;
    publicHealth = 86;
    workerMorale = 82;
    transportMultiplier = 1;
    marginTrimTicks = 0;
    smogCooldown = 0;
    strikeCooldown = 0;
    crises = {
      smogBlackout: false,
      smogTicksLeft: 0,
      tenementDisease: false,
      generalStrike: false,
      cleanAirSurgeTicks: 0
    };
    enactedReforms = /* @__PURE__ */ new Set();
    tiles = [];
    constructor() {
      super();
      this.resetWorld("title");
    }
    resetWorld(initialScreen = "playing") {
      this.screen = initialScreen;
      this.endlessMode = false;
      this.outcome = "none";
      this.year = 1820;
      this.tick = 0;
      this.speed = 1;
      this.accumulator = 0;
      this.treasury = STARTING_TREASURY;
      this.airQuality = 88;
      this.publicHealth = 86;
      this.workerMorale = 82;
      this.marginTrimTicks = 0;
      this.smogCooldown = 4;
      this.strikeCooldown = 6;
      this.enactedReforms.clear();
      this.crises = {
        smogBlackout: false,
        smogTicksLeft: 0,
        tenementDisease: false,
        generalStrike: false,
        cleanAirSurgeTicks: 0
      };
      this.tiles = [];
      for (let row = 0; row < GRID_ROWS; row++) {
        for (let col = 0; col < GRID_COLS; col++) {
          this.tiles.push({
            col,
            row,
            isRiver: row === RIVER_ROW,
            building: "empty",
            builtTick: 0
          });
        }
      }
      for (const item of STARTER_LAYOUT) {
        const tile = this.getTile(item.col, item.row);
        if (tile) tile.building = item.building;
      }
      this.recomputeMetrics();
      this.emit("stateChanged", this.getSnapshot());
    }
    startGame() {
      if (this.screen === "playing") return;
      this.screen = "playing";
      this.outcome = "none";
      this.speed = 1;
      this.recomputeMetrics();
      this.emit("stateChanged", this.getSnapshot());
    }
    continueEndless() {
      this.endlessMode = true;
      this.outcome = "none";
      this.screen = "playing";
      this.speed = 1;
      this.emit("stateChanged", this.getSnapshot());
    }
    setSpeed(speed) {
      this.speed = speed;
      this.emit("stateChanged", this.getSnapshot());
    }
    getTile(col, row) {
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return void 0;
      return this.tiles[row * GRID_COLS + col];
    }
    hasReform(id) {
      return this.enactedReforms.has(id);
    }
    canPlace(col, row, type) {
      const tile = this.getTile(col, row);
      if (!tile) return { ok: false, reason: "Out of bounds" };
      if (tile.building !== "empty") return { ok: false, reason: "Lot already occupied" };
      const cfg = BUILDINGS[type];
      if (cfg.requiresRiver && !tile.isRiver) {
        return { ok: false, reason: "Canals & Railways must sit on the River Corridor (Row 4)." };
      }
      if (cfg.forbidsRiver && tile.isRiver) {
        return { ok: false, reason: "River Corridor is reserved for Canals & Railways." };
      }
      if (this.treasury < cfg.cost) {
        return { ok: false, reason: `Need \xA3${cfg.cost} in Treasury.` };
      }
      return { ok: true };
    }
    placeBuilding(col, row, type) {
      if (this.screen !== "playing") return { ok: false, reason: "Start the survey first." };
      const check = this.canPlace(col, row, type);
      if (!check.ok) return check;
      const tile = this.getTile(col, row);
      const cfg = BUILDINGS[type];
      this.treasury -= cfg.cost;
      tile.building = type;
      tile.builtTick = this.tick;
      this.recomputeMetrics();
      this.emit("tileChanged", tile, "build");
      this.emit("sfx", "build");
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true };
    }
    canUpgrade(col, row) {
      const tile = this.getTile(col, row);
      if (!tile) return { ok: false, reason: "Invalid tile" };
      const cfg = BUILDINGS[tile.building];
      if (!cfg.upgradeTo || cfg.upgradeCost === void 0) {
        return { ok: false, reason: "Maximum tier reached" };
      }
      if (this.treasury < cfg.upgradeCost) {
        return { ok: false, target: cfg.upgradeTo, cost: cfg.upgradeCost, reason: `Need \xA3${cfg.upgradeCost}` };
      }
      return { ok: true, target: cfg.upgradeTo, cost: cfg.upgradeCost };
    }
    upgradeTile(col, row) {
      if (this.screen !== "playing") return { ok: false, reason: "Start the survey first." };
      const check = this.canUpgrade(col, row);
      if (!check.ok || !check.target || check.cost === void 0) return check;
      const tile = this.getTile(col, row);
      this.treasury -= check.cost;
      tile.building = check.target;
      tile.builtTick = this.tick;
      this.recomputeMetrics();
      this.emit("tileChanged", tile, "upgrade");
      if (check.target === "steam") {
        this.emit("sfx", "steam");
      } else if (check.target === "railway") {
        this.emit("sfx", "whistle");
      } else {
        this.emit("sfx", "upgrade");
      }
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true };
    }
    demolishTile(col, row) {
      if (this.screen !== "playing") return { ok: false, reason: "Start the survey first." };
      const tile = this.getTile(col, row);
      if (!tile || tile.building === "empty") return { ok: false, reason: "Lot is already empty." };
      const refund = Math.floor(BUILDINGS[tile.building].cost * 0.5);
      this.treasury += refund;
      tile.building = "empty";
      this.recomputeMetrics();
      this.emit("tileChanged", tile, "demolish");
      this.emit("sfx", "click");
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true };
    }
    enactReform(id) {
      if (this.screen !== "playing") return { ok: false, reason: "Not playing" };
      const cfg = REFORMS.find((r) => r.id === id);
      if (!cfg) return { ok: false, reason: "Unknown reform" };
      if (!cfg.repeatable && this.enactedReforms.has(id)) {
        return { ok: false, reason: "Already enacted" };
      }
      if (this.treasury < cfg.cost) {
        return { ok: false, reason: `Need \xA3${cfg.cost}` };
      }
      this.treasury -= cfg.cost;
      if (id === "arbitration") {
        this.crises.generalStrike = false;
        this.strikeCooldown = 8;
        this.workerMorale = Math.min(100, this.workerMorale + 24);
        this.emit("toast", "Compulsory Arbitration settled wage disputes. Mills resume!", "surge");
      } else {
        this.enactedReforms.add(id);
        if (id === "public_health_act") {
          this.publicHealth = Math.min(100, this.publicHealth + 16);
          this.crises.tenementDisease = false;
          this.crises.cleanAirSurgeTicks = Math.max(this.crises.cleanAirSurgeTicks, 14);
          this.crises.smogBlackout = false;
          this.marginTrimTicks = Math.max(this.marginTrimTicks, 12);
          this.emit("toast", "Public Health Act passed! Clean Air Surge & waterworks active.", "surge");
        } else if (id === "factory_act") {
          this.workerMorale = Math.min(100, this.workerMorale + 22);
          this.crises.generalStrike = false;
          this.strikeCooldown = 10;
          this.marginTrimTicks = Math.max(this.marginTrimTicks, 10);
          this.emit("toast", "Factory Act passed! 10-hour day stabilizes long-term morale.", "surge");
        } else if (id === "smoke_abatement") {
          this.airQuality = Math.min(100, this.airQuality + 18);
          this.crises.smogBlackout = false;
          this.crises.cleanAirSurgeTicks = Math.max(this.crises.cleanAirSurgeTicks, 16);
          this.emit("toast", "Smoke Abatement Act enacted! Blue steam replaces coal soot.", "surge");
        } else if (id === "paved_walkways") {
          this.publicHealth = Math.min(100, this.publicHealth + 10);
          this.workerMorale = Math.min(100, this.workerMorale + 10);
          this.emit("toast", "Brick Walkways paved! Citizens stroll safely across Manchester.", "surge");
        }
      }
      this.recomputeMetrics();
      this.emit("sfx", "reform");
      this.emit("stateChanged", this.getSnapshot());
      return { ok: true };
    }
    step(dtSeconds) {
      if (this.screen !== "playing" || this.speed === 0) return;
      this.accumulator += dtSeconds * this.speed;
      while (this.accumulator >= TICK_INTERVAL_SEC) {
        this.accumulator -= TICK_INTERVAL_SEC;
        this.advanceTick();
        if (this.screen !== "playing") break;
      }
    }
    advanceTick() {
      this.tick += 1;
      if (this.tick % 4 === 0) {
        this.year = Math.min(1899, this.year + 1);
      }
      if (this.marginTrimTicks > 0) this.marginTrimTicks -= 1;
      if (this.smogCooldown > 0) this.smogCooldown -= 1;
      if (this.strikeCooldown > 0) this.strikeCooldown -= 1;
      if (this.crises.cleanAirSurgeTicks > 0) {
        this.crises.cleanAirSurgeTicks -= 1;
      }
      if (this.crises.smogBlackout) {
        this.crises.smogTicksLeft -= 1;
        if (this.crises.smogTicksLeft <= 0 || this.airQuality >= 62) {
          this.crises.smogBlackout = false;
          this.smogCooldown = 7;
          this.emit("toast", "Smog Blackout has lifted over the mills.", "info");
        }
      }
      let totalAirPoll = 0;
      let totalWaterPoll = 0;
      let totalSanitation = 0;
      let steamCount = 0;
      let parkCount = 0;
      let tenementCount = 0;
      for (const t of this.tiles) {
        if (t.building === "empty") continue;
        const cfg = BUILDINGS[t.building];
        let air = cfg.airPollution;
        if (t.building === "steam") {
          steamCount++;
          if (this.hasReform("smoke_abatement")) air *= 0.55;
        }
        if (t.building === "park") parkCount++;
        if (t.building === "tenement") tenementCount++;
        totalAirPoll += air;
        totalWaterPoll += cfg.waterPollution;
        totalSanitation += cfg.sanitation;
      }
      if (this.hasReform("public_health_act")) {
        totalSanitation += 14;
        totalWaterPoll *= 0.55;
      }
      if (this.hasReform("paved_walkways")) {
        totalSanitation += 6;
      }
      const surgeAirBoost = this.crises.cleanAirSurgeTicks > 0 ? 14 : 0;
      const targetAir = Math.max(8, Math.min(100, 96 - totalAirPoll * 1.45 + surgeAirBoost));
      this.airQuality = this.approach(this.airQuality, targetAir, 3.8);
      const diseasePenalty = this.crises.tenementDisease ? 12 : 0;
      const targetHealth = Math.max(
        0,
        Math.min(100, 82 + totalSanitation * 1.35 - totalWaterPoll * 1.15 - (100 - this.airQuality) * 0.35 - diseasePenalty)
      );
      this.publicHealth = this.approach(this.publicHealth, targetHealth, 3.2);
      const factoryMoraleBonus = this.hasReform("factory_act") ? 16 : 0;
      const walkwayMoraleBonus = this.hasReform("paved_walkways") ? 8 : 0;
      const steamGrindPenalty = this.hasReform("factory_act") ? steamCount * 2.5 : steamCount * 6.5;
      const housingShortage = Math.max(0, this.workforceNeeded - this.workforceHoused);
      const targetMorale = Math.max(
        10,
        Math.min(
          100,
          74 + factoryMoraleBonus + walkwayMoraleBonus + parkCount * 4 - steamGrindPenalty - housingShortage * 0.45 - (100 - this.publicHealth) * 0.32
        )
      );
      this.workerMorale = this.approach(this.workerMorale, targetMorale, 3.5);
      if (!this.crises.smogBlackout && this.smogCooldown === 0 && this.crises.cleanAirSurgeTicks === 0 && this.airQuality < 42) {
        this.crises.smogBlackout = true;
        this.crises.smogTicksLeft = 6;
        this.emit("sfx", "alert");
        this.emit("toast", "SMOG BLACKOUT! Coal soot chokes transport & cuts mill output.", "crisis");
      }
      const diseaseThreshold = this.hasReform("public_health_act") ? 36 : 52;
      if (!this.crises.tenementDisease && tenementCount > 0 && this.publicHealth < diseaseThreshold) {
        this.crises.tenementDisease = true;
        this.emit("sfx", "alert");
        this.emit("toast", "TENEMENT DISEASE! Poor sanitation lowers workforce efficiency.", "crisis");
      } else if (this.crises.tenementDisease && this.publicHealth >= diseaseThreshold + 10) {
        this.crises.tenementDisease = false;
        this.emit("toast", "Sanitation measures contained the tenement outbreak.", "info");
      }
      const strikeThreshold = this.hasReform("factory_act") ? 26 : 40;
      if (!this.crises.generalStrike && this.strikeCooldown === 0 && this.workerMorale < strikeThreshold) {
        this.crises.generalStrike = true;
        this.emit("sfx", "alert");
        this.emit("toast", "GENERAL STRIKE! Factories halted\u2014enact Arbitration or raise morale.", "crisis");
      } else if (this.crises.generalStrike && this.workerMorale >= 58 && this.airQuality >= 52) {
        this.crises.generalStrike = false;
        this.strikeCooldown = 8;
        this.emit("toast", "Workers returned to the looms as conditions improved.", "surge");
      }
      if (this.crises.cleanAirSurgeTicks === 0 && steamCount >= 1 && parkCount >= 2 && this.airQuality >= 84 && this.tick % 16 === 0) {
        this.crises.cleanAirSurgeTicks = 8;
        this.emit("toast", "CLEAN AIR SURGE! Blue steam rises over bustling brick walkways.", "surge");
      }
      this.recomputeMetrics();
      this.treasury = Math.round(this.treasury + this.netIncome);
      if (this.netIncome > 0 && this.tick % 3 === 0) {
        this.emit("sfx", "coin");
      }
      if (this.treasury < -50) {
        this.outcome = "bankruptcy";
        this.screen = "gameover";
        this.emit("sfx", "alert");
      } else if (this.publicHealth <= 2) {
        this.outcome = "epidemic";
        this.screen = "gameover";
        this.emit("sfx", "alert");
      } else if (!this.endlessMode && this.textileOutput >= OUTPUT_GOAL && this.airQuality >= 45 && this.publicHealth >= 55 && !this.crises.generalStrike) {
        this.outcome = "victory";
        this.screen = "gameover";
        this.emit("sfx", "reform");
      }
      const snap = this.getSnapshot();
      this.emit("tickComplete", snap);
      this.emit("stateChanged", snap);
    }
    approach(current, target, maxStep) {
      const diff = target - current;
      if (Math.abs(diff) <= maxStep) return Math.round(target);
      return Math.round(current + Math.sign(diff) * maxStep);
    }
    recomputeMetrics() {
      let rawOutput = 0;
      let totalUpkeep = 0;
      let jobs = 0;
      let housing = 0;
      let transportBonus = 0;
      for (const t of this.tiles) {
        if (t.building === "empty") continue;
        const cfg = BUILDINGS[t.building];
        let out = cfg.textileOutput;
        if (t.building === "waterwheel" && Math.abs(t.row - RIVER_ROW) === 1) {
          out = Math.round(out * 1.18);
        }
        rawOutput += out;
        totalUpkeep += cfg.upkeep;
        jobs += cfg.jobs;
        housing += cfg.housing;
        transportBonus += cfg.transportBonus;
      }
      if (this.hasReform("paved_walkways")) {
        transportBonus += 0.1;
      }
      this.workforceNeeded = jobs;
      this.workforceHoused = housing;
      const workforceRatio = jobs === 0 ? 1 : Math.min(1, housing / jobs);
      const activeTransport = this.crises.smogBlackout ? 1 : 1 + Math.min(1.5, transportBonus);
      this.transportMultiplier = activeTransport;
      let efficiency = 0.35 + 0.65 * workforceRatio;
      if (this.crises.tenementDisease) efficiency *= 0.72;
      if (this.crises.smogBlackout) efficiency *= 0.55;
      if (this.crises.cleanAirSurgeTicks > 0) efficiency *= 1.12;
      if (this.hasReform("factory_act") && this.marginTrimTicks === 0) efficiency *= 1.18;
      if (this.marginTrimTicks > 0) efficiency *= 0.88;
      if (this.crises.generalStrike) {
        this.textileOutput = 0;
      } else {
        this.textileOutput = Math.round(rawOutput * activeTransport * efficiency);
      }
      const grossRevenue = Math.round(this.textileOutput * 0.42);
      this.netIncome = grossRevenue - totalUpkeep;
    }
    getSnapshot() {
      const score = Math.round(
        this.textileOutput * 2 + Math.max(0, this.treasury) + (this.airQuality + this.publicHealth + this.workerMorale) * 2 + this.enactedReforms.size * 150
      );
      return {
        screen: this.screen,
        endlessMode: this.endlessMode,
        outcome: this.outcome,
        year: this.year,
        tick: this.tick,
        speed: this.speed,
        treasury: this.treasury,
        netIncome: this.netIncome,
        textileOutput: this.textileOutput,
        outputGoal: OUTPUT_GOAL,
        workforceHoused: this.workforceHoused,
        workforceNeeded: this.workforceNeeded,
        airQuality: this.airQuality,
        publicHealth: this.publicHealth,
        workerMorale: this.workerMorale,
        transportMultiplier: this.transportMultiplier,
        crises: { ...this.crises },
        enactedReforms: Array.from(this.enactedReforms),
        marginTrimTicks: this.marginTrimTicks,
        score,
        tiles: this.tiles.map((t) => ({ ...t }))
      };
    }
  };

  // src/ui.ts
  var HudController = class {
    sim;
    scene;
    audio;
    topHud = document.getElementById("top-hud");
    bottomDock = document.getElementById("bottom-dock");
    titleOverlay = document.getElementById("title-overlay");
    gameoverOverlay = document.getElementById("gameover-overlay");
    reformPanel = document.getElementById("reform-panel");
    reformList = document.getElementById("reform-list");
    reformBadge = document.getElementById("reform-badge");
    elYear = document.getElementById("hud-year");
    elTreasury = document.getElementById("hud-treasury");
    elIncome = document.getElementById("hud-income");
    elOutput = document.getElementById("hud-output");
    elWorkers = document.getElementById("hud-workers");
    valAir = document.getElementById("val-air");
    barAir = document.getElementById("bar-air");
    valHealth = document.getElementById("val-health");
    barHealth = document.getElementById("bar-health");
    valMorale = document.getElementById("val-morale");
    barMorale = document.getElementById("bar-morale");
    eventBanner = document.getElementById("event-banner");
    eventBannerText = document.getElementById("event-banner-text");
    btnQuickArbitrate = document.getElementById("btn-quick-arbitrate");
    inspTitle = document.getElementById("insp-title");
    inspMeta = document.getElementById("insp-meta");
    btnUpgrade = document.getElementById("btn-upgrade");
    btnPause = document.getElementById("btn-pause");
    btnSpeed1 = document.getElementById("btn-speed-1");
    btnSpeed2 = document.getElementById("btn-speed-2");
    btnReforms = document.getElementById("btn-reforms");
    btnCloseReforms = document.getElementById("btn-close-reforms");
    btnMute = document.getElementById("btn-mute");
    btnStart = document.getElementById("btn-start-game");
    btnRestart = document.getElementById("btn-restart-game");
    btnContinueEndless = document.getElementById("btn-continue-endless");
    endEyebrow = document.getElementById("end-eyebrow");
    endTitle = document.getElementById("end-title");
    endSummary = document.getElementById("end-summary");
    endStats = document.getElementById("end-stats");
    toastTimer = null;
    activeToast = null;
    inspectedTile = null;
    constructor(sim, scene, audio) {
      this.sim = sim;
      this.scene = scene;
      this.audio = audio;
      this.bindControls();
      this.sim.on("stateChanged", (snap) => this.render(snap));
      this.sim.on("toast", (msg, kind) => this.showToast(msg, kind));
      this.sim.on("sfx", (key) => this.audio.play(key));
      this.render(this.sim.getSnapshot());
    }
    bindControls() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click", 0.6);
        this.sim.startGame();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click", 0.6);
        this.inspectedTile = null;
        this.reformPanel.classList.remove("open");
        this.sim.resetWorld("playing");
      });
      this.btnContinueEndless.addEventListener("click", () => {
        this.audio.play("click", 0.6);
        this.sim.continueEndless();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        const cur = this.sim.getSnapshot().speed;
        this.sim.setSpeed(cur === 0 ? 1 : 0);
      });
      this.btnSpeed1.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        this.sim.setSpeed(1);
      });
      this.btnSpeed2.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        this.sim.setSpeed(2);
      });
      this.btnReforms.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        this.reformPanel.classList.toggle("open");
      });
      this.btnCloseReforms.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        this.reformPanel.classList.remove("open");
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "MUTE" : "SFX";
        this.btnMute.classList.toggle("active", muted);
      });
      this.btnQuickArbitrate.addEventListener("click", () => {
        this.sim.enactReform("arbitration");
      });
      this.btnUpgrade.addEventListener("click", () => {
        if (!this.inspectedTile) return;
        this.sim.upgradeTile(this.inspectedTile.col, this.inspectedTile.row);
      });
      const toolButtons = document.querySelectorAll(".tool-btn");
      toolButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.play("click", 0.5);
          const tool = btn.dataset.tool;
          toolButtons.forEach((b) => b.classList.toggle("active", b === btn));
          this.scene.setTool(tool);
          this.updateInspectorForTool(tool);
        });
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.getSnapshot().screen !== "playing") return;
        if (e.code === "Space") {
          e.preventDefault();
          const cur = this.sim.getSnapshot().speed;
          this.sim.setSpeed(cur === 0 ? 1 : 0);
        } else if (e.key === "1") {
          this.sim.setSpeed(1);
        } else if (e.key === "2") {
          this.sim.setSpeed(2);
        } else if (e.key.toLowerCase() === "r") {
          this.reformPanel.classList.toggle("open");
        }
      });
    }
    onTileSelected(tile) {
      this.inspectedTile = tile;
      this.renderInspector(this.sim.getSnapshot());
    }
    updateInspectorForTool(tool) {
      if (tool === "inspect") {
        this.renderInspector(this.sim.getSnapshot());
        return;
      }
      this.btnUpgrade.style.display = "none";
      if (tool === "demolish") {
        this.inspTitle.textContent = "Clear Lot (+50% Refund)";
        this.inspMeta.textContent = "Tap any structure to demolish it and reclaim half its cost.";
        return;
      }
      const cfg = BUILDINGS[tool];
      this.inspTitle.textContent = `Build ${cfg.label} (\xA3${cfg.cost})`;
      this.inspMeta.textContent = cfg.shortDesc;
    }
    showToast(message, kind) {
      this.activeToast = { message, kind };
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.activeToast = null;
        this.renderBanner(this.sim.getSnapshot());
      }, 4200);
      this.renderBanner(this.sim.getSnapshot());
    }
    render(snap) {
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.gameoverOverlay.classList.toggle("hidden", snap.screen !== "gameover");
      const inPlay = snap.screen === "playing";
      this.topHud.classList.toggle("hud-hidden", !inPlay);
      this.bottomDock.classList.toggle("hud-hidden", !inPlay);
      if (!inPlay) this.reformPanel.classList.remove("open");
      this.elYear.textContent = `YEAR ${snap.year}`;
      this.elTreasury.textContent = `\xA3${snap.treasury}`;
      this.elTreasury.className = `stat-value ${snap.treasury < 30 ? "negative" : "gold"}`;
      const sign = snap.netIncome >= 0 ? "+" : "";
      this.elIncome.textContent = `${sign}\xA3${snap.netIncome}`;
      this.elIncome.className = `stat-value ${snap.netIncome >= 0 ? "positive" : "negative"}`;
      this.elOutput.textContent = snap.endlessMode ? `${snap.textileOutput} yds` : `${snap.textileOutput} / ${snap.outputGoal}`;
      this.elWorkers.textContent = `${snap.workforceHoused} / ${snap.workforceNeeded}`;
      this.elWorkers.className = `stat-value ${snap.workforceHoused < snap.workforceNeeded ? "negative" : ""}`;
      this.setGauge(this.valAir, this.barAir, snap.airQuality, "#66c7f4");
      this.setGauge(this.valHealth, this.barHealth, snap.publicHealth, "#5dc283");
      this.setGauge(this.valMorale, this.barMorale, snap.workerMorale, "#e8b84b");
      this.btnPause.classList.toggle("active", snap.speed === 0);
      this.btnSpeed1.classList.toggle("active", snap.speed === 1);
      this.btnSpeed2.classList.toggle("active", snap.speed === 2);
      const muted = this.audio.isMuted();
      this.btnMute.textContent = muted ? "MUTE" : "SFX";
      this.btnMute.classList.toggle("active", muted);
      this.renderBanner(snap);
      this.renderReforms(snap);
      this.renderInspector(snap);
      if (snap.screen === "gameover") {
        this.renderGameOver(snap);
      }
    }
    setGauge(valEl, barEl, value, baseColor) {
      const v = Math.max(0, Math.min(100, Math.round(value)));
      valEl.textContent = `${v}%`;
      barEl.style.width = `${v}%`;
      barEl.style.backgroundColor = v < 40 ? "#e2554c" : v < 60 ? "#e8b84b" : baseColor;
    }
    renderBanner(snap) {
      if (snap.screen !== "playing") {
        this.eventBanner.classList.remove("visible");
        return;
      }
      this.btnQuickArbitrate.style.display = "none";
      if (snap.crises.generalStrike) {
        this.eventBanner.className = "visible crisis";
        this.eventBannerText.textContent = "GENERAL STRIKE \u2014 Mills halted until Arbitration or Morale \u2265 58%";
        this.btnQuickArbitrate.style.display = "inline-flex";
        this.btnQuickArbitrate.disabled = snap.treasury < 60;
        return;
      }
      if (snap.crises.smogBlackout) {
        this.eventBanner.className = "visible crisis";
        this.eventBannerText.textContent = `SMOG BLACKOUT \u2014 Transport stalled & output -45% (${snap.crises.smogTicksLeft} ticks)`;
        return;
      }
      if (snap.crises.tenementDisease) {
        this.eventBanner.className = "visible crisis";
        this.eventBannerText.textContent = "TENEMENT DISEASE \u2014 Build Sanitation Parks or pass Public Health Act";
        return;
      }
      if (snap.crises.cleanAirSurgeTicks > 0) {
        this.eventBanner.className = "visible surge";
        this.eventBannerText.textContent = `CLEAN AIR SURGE \u2014 Blue steam plumes & +12% output (${snap.crises.cleanAirSurgeTicks} ticks)`;
        return;
      }
      if (this.activeToast) {
        this.eventBanner.className = `visible ${this.activeToast.kind === "info" ? "" : this.activeToast.kind}`;
        this.eventBannerText.textContent = this.activeToast.message;
        return;
      }
      this.eventBanner.classList.remove("visible");
    }
    renderReforms(snap) {
      let anyAffordable = false;
      this.reformList.innerHTML = "";
      for (const r of REFORMS) {
        const enacted = !r.repeatable && snap.enactedReforms.includes(r.id);
        const canAfford = snap.treasury >= r.cost;
        if (!enacted && canAfford && (r.id !== "arbitration" || snap.crises.generalStrike || snap.workerMorale < 65)) {
          anyAffordable = true;
        }
        const card = document.createElement("div");
        card.className = `reform-card${enacted ? " enacted" : ""}`;
        const top = document.createElement("div");
        top.className = "reform-top";
        const name = document.createElement("span");
        name.className = "reform-name";
        name.textContent = r.name;
        const btn = document.createElement("button");
        btn.className = enacted ? "brass-btn" : "brass-btn primary";
        btn.style.minHeight = "30px";
        btn.style.padding = "3px 10px";
        btn.style.fontSize = "12px";
        btn.textContent = enacted ? "Enacted" : `\xA3${r.cost}`;
        btn.disabled = enacted || !canAfford;
        btn.addEventListener("click", () => {
          this.sim.enactReform(r.id);
        });
        top.append(name, btn);
        const desc = document.createElement("div");
        desc.className = "reform-desc";
        desc.textContent = `${r.description} (${r.effectSummary})`;
        card.append(top, desc);
        this.reformList.appendChild(card);
      }
      this.reformBadge.classList.toggle("visible", anyAffordable || snap.crises.generalStrike);
    }
    renderInspector(snap) {
      if (!this.inspectedTile) {
        this.btnUpgrade.style.display = "none";
        return;
      }
      const fresh = snap.tiles.find(
        (t) => t.col === this.inspectedTile.col && t.row === this.inspectedTile.row
      );
      if (!fresh) return;
      this.inspectedTile = fresh;
      const cfg = BUILDINGS[fresh.building];
      const colChar = "ABCDEFGHIJ"[fresh.col];
      const coordLabel = `${colChar}${fresh.row + 1}`;
      if (fresh.building === "empty") {
        this.inspTitle.textContent = `${fresh.isRiver ? "River Irwell" : "Surveyed Lot"} (${coordLabel})`;
        this.inspMeta.textContent = fresh.isRiver ? "Select Canal (\xA325) to build transport along the river, then upgrade to Railway." : "Select Loom, Tenement, or Park below to develop this plot.";
        this.btnUpgrade.style.display = "none";
        return;
      }
      this.inspTitle.textContent = `${cfg.label} (${coordLabel})`;
      const parts = [];
      if (cfg.textileOutput > 0) parts.push(`Output: ${cfg.textileOutput}`);
      if (cfg.housing > 0) parts.push(`Housing: +${cfg.housing}`);
      if (cfg.jobs > 0) parts.push(`Jobs: ${cfg.jobs}`);
      if (cfg.transportBonus > 0) parts.push(`Transport: +${Math.round(cfg.transportBonus * 100)}%`);
      if (cfg.airPollution > 0) parts.push(`Soot: +${cfg.airPollution}`);
      if (cfg.airPollution < 0) parts.push(`Air Scrub: +${Math.abs(cfg.airPollution)}`);
      this.inspMeta.textContent = parts.join(" \u2022 ") || cfg.shortDesc;
      if (cfg.upgradeTo && cfg.upgradeCost !== void 0) {
        const targetCfg = BUILDINGS[cfg.upgradeTo];
        this.btnUpgrade.style.display = "inline-flex";
        this.btnUpgrade.textContent = `\u2192 ${targetCfg.label} (\xA3${cfg.upgradeCost})`;
        this.btnUpgrade.disabled = snap.treasury < cfg.upgradeCost;
      } else {
        this.btnUpgrade.style.display = "none";
      }
    }
    renderGameOver(snap) {
      if (snap.outcome === "victory") {
        this.endEyebrow.textContent = "Royal Charter Awarded";
        this.endTitle.textContent = "Manchester Flourishes";
        this.endSummary.textContent = "Your town achieved industrial scale while preserving clean air, public health, and labor stability.";
        this.btnContinueEndless.style.display = "inline-flex";
      } else if (snap.outcome === "bankruptcy") {
        this.endEyebrow.textContent = "Municipal Insolvency";
        this.endTitle.textContent = "Treasury Collapsed";
        this.endSummary.textContent = "Debt overwhelmed the town council. Balance mill upgrades and transport income before passing costly acts.";
        this.btnContinueEndless.style.display = "none";
      } else {
        this.endEyebrow.textContent = "Public Health Crisis";
        this.endTitle.textContent = "Epidemic Halted Town";
        this.endSummary.textContent = "Unchecked tenement crowding and coal pollution collapsed public health. Build Sanitation Parks and pass the Public Health Act earlier.";
        this.btnContinueEndless.style.display = "none";
      }
      this.endStats.innerHTML = `
      <div><strong>Final Year:</strong> ${snap.year} &nbsp;|&nbsp; <strong>Score:</strong> ${snap.score}</div>
      <div><strong>Textile Output:</strong> ${snap.textileOutput} yds &nbsp;|&nbsp; <strong>Treasury:</strong> \xA3${snap.treasury}</div>
      <div><strong>Air Quality:</strong> ${snap.airQuality}% &nbsp;|&nbsp; <strong>Public Health:</strong> ${snap.publicHealth}% &nbsp;|&nbsp; <strong>Morale:</strong> ${snap.workerMorale}%</div>
      <div><strong>Reforms Enacted:</strong> ${snap.enactedReforms.length} / 4 Acts</div>
    `;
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
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const sim = new TownSimulation();
    const audio = new GameAudio();
    audio.preload().catch(() => {
    });
    const townScene = new TownScene();
    const hud = new HudController(sim, townScene, audio);
    townScene.bindSimulation(sim, (tile) => hud.onTileSelected(tile));
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#0f1c2e",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [townScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const syncWindowState = () => {
      const snap = sim.getSnapshot();
      window.game = {
        state: {
          screen: snap.screen,
          score: snap.score,
          lives: snap.publicHealth,
          treasury: snap.treasury,
          textileOutput: snap.textileOutput,
          airQuality: snap.airQuality,
          publicHealth: snap.publicHealth,
          workerMorale: snap.workerMorale,
          year: snap.year,
          player: { x: 0, y: 0 }
        },
        sim(seconds) {
          const steps = Math.max(1, Math.ceil(seconds / 0.1));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            sim.step(dt);
          }
          syncWindowState();
        },
        pause() {
          sim.setSpeed(0);
        },
        resume() {
          sim.setSpeed(1);
        },
        start() {
          audio.unlockAndStartBgm();
          sim.startGame();
        },
        restart() {
          sim.resetWorld("playing");
        }
      };
    };
    sim.on("stateChanged", syncWindowState);
    syncWindowState();
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUMyNHZGVS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvVG93blNjZW5lLnRzIiwgIi4uL3NyYy9jb25maWcudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgVG93blNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvVG93blNjZW5lJztcbmltcG9ydCB7IFRvd25TaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpJztcblxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgYW55KT8ucmVuZGVyTm9kZXM7XG4gIGNvbnN0IHN1Ym1pdHRlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1N1Ym1pdHRlclRpbGVTcHJpdGUnKTtcbiAgY29uc3QgdGV4dHVyZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdUZXh0dXJlclRpbGVTcHJpdGUnKTtcbiAgaWYgKCFzdWJtaXR0ZXIgfHwgIXRleHR1cmVyIHx8IHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQpIHJldHVybjtcbiAgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCA9IHRydWU7XG4gIGNvbnN0IG9yaWdSdW4gPSB0ZXh0dXJlci5ydW47XG4gIHRleHR1cmVyLnJ1biA9IGZ1bmN0aW9uICh0aGlzOiBhbnksIGN0eDogYW55LCBnbzogYW55LCBlbDogYW55KSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmLnUwID09PSAwICYmXG4gICAgICBmLnYwID09PSAxICYmXG4gICAgICBmLnUxID09PSAxICYmXG4gICAgICBmLnYxID09PSAwO1xuICAgIHN1Ym1pdHRlci5fcmVuZGVyT3B0aW9ucy53cmFwRnJhbWUgPSAhaHdSZXBlYXQ7XG4gICAgaWYgKGh3UmVwZWF0KSB7XG4gICAgICBjb25zdCBxID0gdGhpcy51dk1hdHJpeC5xdWFkO1xuICAgICAgcVsxXSA9IDEgLSBxWzFdO1xuICAgICAgcVszXSA9IDEgLSBxWzNdO1xuICAgICAgcVs1XSA9IDEgLSBxWzVdO1xuICAgICAgcVs3XSA9IDEgLSBxWzddO1xuICAgIH1cbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgVG93blNpbXVsYXRpb24oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgR2FtZUF1ZGlvKCk7XG4gIGF1ZGlvLnByZWxvYWQoKS5jYXRjaCgoKSA9PiB7fSk7XG5cbiAgY29uc3QgdG93blNjZW5lID0gbmV3IFRvd25TY2VuZSgpO1xuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihzaW0sIHRvd25TY2VuZSwgYXVkaW8pO1xuICB0b3duU2NlbmUuYmluZFNpbXVsYXRpb24oc2ltLCAodGlsZSkgPT4gaHVkLm9uVGlsZVNlbGVjdGVkKHRpbGUpKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwZjFjMmUnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0LFxuICAgIH0sXG4gICAgc2NlbmU6IFt0b3duU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyBhbmQgaW5zcGVjdGlvblxuICBjb25zdCBzeW5jV2luZG93U3RhdGUgPSAoKSA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiBzbmFwLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHNuYXAuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBzbmFwLnB1YmxpY0hlYWx0aCxcbiAgICAgICAgdHJlYXN1cnk6IHNuYXAudHJlYXN1cnksXG4gICAgICAgIHRleHRpbGVPdXRwdXQ6IHNuYXAudGV4dGlsZU91dHB1dCxcbiAgICAgICAgYWlyUXVhbGl0eTogc25hcC5haXJRdWFsaXR5LFxuICAgICAgICBwdWJsaWNIZWFsdGg6IHNuYXAucHVibGljSGVhbHRoLFxuICAgICAgICB3b3JrZXJNb3JhbGU6IHNuYXAud29ya2VyTW9yYWxlLFxuICAgICAgICB5ZWFyOiBzbmFwLnllYXIsXG4gICAgICAgIHBsYXllcjogeyB4OiAwLCB5OiAwIH0sXG4gICAgICB9LFxuICAgICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4xKSk7XG4gICAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICAgIH1cbiAgICAgICAgc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgICB9LFxuICAgICAgcGF1c2UoKSB7XG4gICAgICAgIHNpbS5zZXRTcGVlZCgwKTtcbiAgICAgIH0sXG4gICAgICByZXN1bWUoKSB7XG4gICAgICAgIHNpbS5zZXRTcGVlZCgxKTtcbiAgICAgIH0sXG4gICAgICBzdGFydCgpIHtcbiAgICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgICAgfSxcbiAgICAgIHJlc3RhcnQoKSB7XG4gICAgICAgIHNpbS5yZXNldFdvcmxkKCdwbGF5aW5nJyk7XG4gICAgICB9LFxuICAgIH07XG4gIH07XG5cbiAgc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCBzeW5jV2luZG93U3RhdGUpO1xuICBzeW5jV2luZG93U3RhdGUoKTtcbn1cblxuYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgbWdyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdtYW5jaGVzdGVyX21pbGxfc3RlYW1fbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA3MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1nci5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fdmljdG9yaWFuLm1wMycsXG4gICAgICBidWlsZDogJ2Fzc2V0cy9hdWRpby9zZnhfYnVpbGQud2F2JyxcbiAgICAgIHVwZ3JhZGU6ICdhc3NldHMvYXVkaW8vc2Z4X3VwZ3JhZGUud2F2JyxcbiAgICAgIHN0ZWFtOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGVhbS53YXYnLFxuICAgICAgd2hpc3RsZTogJ2Fzc2V0cy9hdWRpby9zZnhfd2hpc3RsZS53YXYnLFxuICAgICAgY29pbjogJ2Fzc2V0cy9hdWRpby9zZnhfY29pbi53YXYnLFxuICAgICAgcmVmb3JtOiAnYXNzZXRzL2F1ZGlvL3NmeF9yZWZvcm0ud2F2JyxcbiAgICAgIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGVydC53YXYnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zMiwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkoXG4gICAga2V5OiAnYnVpbGQnIHwgJ3VwZ3JhZGUnIHwgJ3N0ZWFtJyB8ICd3aGlzdGxlJyB8ICdjb2luJyB8ICdyZWZvcm0nIHwgJ2FsZXJ0JyB8ICdjbGljaycsXG4gICAgdm9sdW1lID0gMC42NSxcbiAgICBqaXR0ZXIgPSAwLjA1XG4gICk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoa2V5LCB7IHZvbHVtZSwgaml0dGVyIH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBCVUlMRElOR1MsIEdSSURfQ09MUywgR1JJRF9ST1dTLCBSSVZFUl9ST1cgfSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHsgVG93blNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IEJ1aWxkaW5nVHlwZSwgVGlsZURhdGEsIFRvb2xUeXBlLCBUb3duU25hcHNob3QgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBTbW9rZVB1ZmYge1xuICBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBzdGFydFJhZGl1czogbnVtYmVyO1xuICBlbmRSYWRpdXM6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENpdGl6ZW5Eb3Qge1xuICBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICB0dXJuVGltZXI6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFRvd25TY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogVG93blNpbXVsYXRpb247XG4gIHByaXZhdGUgc2VsZWN0ZWRUb29sOiBUb29sVHlwZSA9ICdpbnNwZWN0JztcbiAgcHJpdmF0ZSBzZWxlY3RlZENvb3JkOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaG92ZXJDb29yZDogeyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgYmdUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgYm9hcmRPcmlnaW5YID0gMDtcbiAgcHJpdmF0ZSBib2FyZE9yaWdpblkgPSAwO1xuICBwcml2YXRlIHRpbGVTaXplID0gNjQ7XG5cbiAgcHJpdmF0ZSBib2FyZEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHJpdmVyQW5pbUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGhvdmVyR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc21vZ092ZXJsYXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGJ1aWxkaW5nU3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgYmFkZ2VUZXh0cyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dD4oKTtcbiAgcHJpdmF0ZSBsYWJlbE9iamVjdHM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcblxuICBwcml2YXRlIHB1ZmZzOiBTbW9rZVB1ZmZbXSA9IFtdO1xuICBwcml2YXRlIGNpdGl6ZW5zOiBDaXRpemVuRG90W10gPSBbXTtcbiAgcHJpdmF0ZSB0cmFuc3BvcnRWZWhpY2xlczogeyBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7IGlzVHJhaW46IGJvb2xlYW47IHhOb3JtOiBudW1iZXI7IHNwZWVkOiBudW1iZXIgfVtdID0gW107XG5cbiAgcHJpdmF0ZSBzbW9rZVNwYXduVGltZXIgPSAwO1xuICBwcml2YXRlIHdhdGVyUGhhc2UgPSAwO1xuICBwcml2YXRlIG9uVGlsZVNlbGVjdENiPzogKHRpbGU6IFRpbGVEYXRhIHwgbnVsbCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1Rvd25TY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZFNpbXVsYXRpb24oc2ltOiBUb3duU2ltdWxhdGlvbiwgb25UaWxlU2VsZWN0OiAodGlsZTogVGlsZURhdGEgfCBudWxsKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5vblRpbGVTZWxlY3RDYiA9IG9uVGlsZVNlbGVjdDtcbiAgfVxuXG4gIHB1YmxpYyBzZXRUb29sKHRvb2w6IFRvb2xUeXBlKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZFRvb2wgPSB0b29sO1xuICAgIHRoaXMuZHJhd0hvdmVyQW5kU2VsZWN0aW9uKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U2VsZWN0ZWRUaWxlKCk6IFRpbGVEYXRhIHwgbnVsbCB7XG4gICAgaWYgKCF0aGlzLnNlbGVjdGVkQ29vcmQgfHwgIXRoaXMuc2ltKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gdGhpcy5zaW0uZ2V0VGlsZSh0aGlzLnNlbGVjdGVkQ29vcmQuY29sLCB0aGlzLnNlbGVjdGVkQ29vcmQucm93KSA/PyBudWxsO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdibHVlcHJpbnRfcGFwZXInLCAnYXNzZXRzL2JhY2tncm91bmRzL2JsdWVwcmludF9wYXBlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvdHRhZ2VfbG9vbScsICdhc3NldHMvc3ByaXRlcy9jb3R0YWdlX2xvb20ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXRlcndoZWVsX21pbGwnLCAnYXNzZXRzL3Nwcml0ZXMvd2F0ZXJ3aGVlbF9taWxsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RlYW1fbWlsbCcsICdhc3NldHMvc3ByaXRlcy9zdGVhbV9taWxsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndGVuZW1lbnQnLCAnYXNzZXRzL3Nwcml0ZXMvdGVuZW1lbnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzYW5pdGF0aW9uX3BhcmsnLCAnYXNzZXRzL3Nwcml0ZXMvc2FuaXRhdGlvbl9wYXJrLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2FuYWxfdGlsZScsICdhc3NldHMvc3ByaXRlcy9jYW5hbF90aWxlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncmFpbHdheV90aWxlJywgJ2Fzc2V0cy9zcHJpdGVzL3JhaWx3YXlfdGlsZS5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5idWlsZGluZ1Nwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmJhZGdlVGV4dHMuY2xlYXIoKTtcbiAgICB0aGlzLmxhYmVsT2JqZWN0cyA9IFtdO1xuICAgIHRoaXMucHVmZnMgPSBbXTtcbiAgICB0aGlzLmNpdGl6ZW5zID0gW107XG4gICAgdGhpcy50cmFuc3BvcnRWZWhpY2xlcyA9IFtdO1xuXG4gICAgLy8gU2VhbWxlc3MgYmx1ZXByaW50IGRyYWZ0aW5nIHBhcGVyIGJhY2tncm91bmRcbiAgICB0aGlzLmJnVGlsZSA9IHRoaXMuYWRkLnRpbGVTcHJpdGUoMCwgMCwgdGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQsICdibHVlcHJpbnRfcGFwZXInKTtcbiAgICB0aGlzLmJnVGlsZS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMCk7XG5cbiAgICB0aGlzLmJvYXJkR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMucml2ZXJBbmltR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMpO1xuICAgIHRoaXMuaG92ZXJHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjUpO1xuXG4gICAgdGhpcy5zbW9nT3ZlcmxheSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0LCAweDFhMTUxMCwgMClcbiAgICAgIC5zZXRPcmlnaW4oMCwgMClcbiAgICAgIC5zZXREZXB0aCgyOCk7XG5cbiAgICAvLyBDb29yZGluYXRlIGxhYmVscyBhbG9uZyB0b3AgKEEtSikgYW5kIGxlZnQgKDEtNylcbiAgICBjb25zdCBjb2xzID0gJ0FCQ0RFRkdISUonO1xuICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIGNvbHNbY10sIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgY29sb3I6ICcjYzg5YjU0JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCg1KTtcbiAgICAgIHRoaXMubGFiZWxPYmplY3RzLnB1c2godHh0KTtcbiAgICB9XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgU3RyaW5nKHIgKyAxKSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBjb2xvcjogciA9PT0gUklWRVJfUk9XID8gJyM2NmM3ZjQnIDogJyNjODliNTQnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDUpO1xuICAgICAgdGhpcy5sYWJlbE9iamVjdHMucHVzaCh0eHQpO1xuICAgIH1cblxuICAgIHRoaXMubGF5b3V0Qm9hcmQoKTtcbiAgICB0aGlzLnJlYnVpbGRBbGxTcHJpdGVzKCk7XG4gICAgdGhpcy5yZWJ1aWxkVmVoaWNsZXMoKTtcbiAgICB0aGlzLnN5bmNDaXRpemVucygpO1xuXG4gICAgLy8gUG9pbnRlciBpbnRlcmFjdGlvbnNcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgY29uc3QgY29vcmQgPSB0aGlzLnNjcmVlblRvR3JpZChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICB0aGlzLmhvdmVyQ29vcmQgPSBjb29yZDtcbiAgICAgIHRoaXMuZHJhd0hvdmVyQW5kU2VsZWN0aW9uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgICBpZiAoc25hcC5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgY29uc3QgY29vcmQgPSB0aGlzLnNjcmVlblRvR3JpZChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBpZiAoIWNvb3JkKSByZXR1cm47XG4gICAgICB0aGlzLmhhbmRsZVRpbGVUYXAoY29vcmQuY29sLCBjb29yZC5yb3cpO1xuICAgIH0pO1xuXG4gICAgLy8gTGlzdGVuIHRvIHNpbXVsYXRpb24gdXBkYXRlc1xuICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgdGhpcy5zaW0ub24oJ3RpbGVDaGFuZ2VkJywgdGhpcy5vblRpbGVDaGFuZ2VkLCB0aGlzKTtcbiAgICAgIHRoaXMuc2ltLm9uKCd0aWNrQ29tcGxldGUnLCB0aGlzLm9uVGlja0NvbXBsZXRlLCB0aGlzKTtcbiAgICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLm9uU3RhdGVDaGFuZ2VkLCB0aGlzKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB7XG4gICAgICB0aGlzLmxheW91dEJvYXJkKCk7XG4gICAgICB0aGlzLnBvc2l0aW9uQWxsU3ByaXRlcygpO1xuICAgICAgdGhpcy5kcmF3SG92ZXJBbmRTZWxlY3Rpb24oKTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICAgIHRoaXMuc2ltLm9mZigndGlsZUNoYW5nZWQnLCB0aGlzLm9uVGlsZUNoYW5nZWQsIHRoaXMpO1xuICAgICAgICB0aGlzLnNpbS5vZmYoJ3RpY2tDb21wbGV0ZScsIHRoaXMub25UaWNrQ29tcGxldGUsIHRoaXMpO1xuICAgICAgICB0aGlzLnNpbS5vZmYoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMub25TdGF0ZUNoYW5nZWQsIHRoaXMpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBvblRpbGVDaGFuZ2VkKHRpbGU6IFRpbGVEYXRhLCBhY3Rpb246ICdidWlsZCcgfCAndXBncmFkZScgfCAnZGVtb2xpc2gnKTogdm9pZCB7XG4gICAgdGhpcy5zeW5jU2luZ2xlVGlsZVNwcml0ZSh0aWxlKTtcbiAgICB0aGlzLnJlYnVpbGRWZWhpY2xlcygpO1xuICAgIHRoaXMuc3Bhd25CdWlsZFJpbmcodGlsZS5jb2wsIHRpbGUucm93LCBhY3Rpb24gPT09ICd1cGdyYWRlJyA/IDB4NjZjN2Y0IDogMHhlNWMwN2IpO1xuICAgIGlmICh0aGlzLnNlbGVjdGVkQ29vcmQgJiYgdGhpcy5zZWxlY3RlZENvb3JkLmNvbCA9PT0gdGlsZS5jb2wgJiYgdGhpcy5zZWxlY3RlZENvb3JkLnJvdyA9PT0gdGlsZS5yb3cpIHtcbiAgICAgIHRoaXMub25UaWxlU2VsZWN0Q2I/Lih0aWxlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9uVGlja0NvbXBsZXRlKHNuYXA6IFRvd25TbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMuc3luY0NpdGl6ZW5zKCk7XG4gICAgdGhpcy51cGRhdGVDcmlzaXNCYWRnZXMoc25hcCk7XG4gICAgLy8gU3Bhd24gc3VidGxlIGZsb2F0aW5nIGluY29tZSBudW1iZXIgb3ZlciBhIHJhbmRvbSBhY3RpdmUgbWlsbFxuICAgIGlmIChzbmFwLm5ldEluY29tZSAhPT0gMCkge1xuICAgICAgY29uc3QgbWlsbHMgPSBzbmFwLnRpbGVzLmZpbHRlcihcbiAgICAgICAgKHQpID0+IHQuYnVpbGRpbmcgPT09ICdjb3R0YWdlJyB8fCB0LmJ1aWxkaW5nID09PSAnd2F0ZXJ3aGVlbCcgfHwgdC5idWlsZGluZyA9PT0gJ3N0ZWFtJ1xuICAgICAgKTtcbiAgICAgIGlmIChtaWxscy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IHBpY2sgPSBtaWxsc1tzbmFwLnRpY2sgJSBtaWxscy5sZW5ndGhdO1xuICAgICAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb0NlbnRlcihwaWNrLmNvbCwgcGljay5yb3cpO1xuICAgICAgICBjb25zdCBzaWduID0gc25hcC5uZXRJbmNvbWUgPiAwID8gJysnIDogJyc7XG4gICAgICAgIGNvbnN0IGNvbG9yID0gc25hcC5uZXRJbmNvbWUgPiAwID8gJyM4ZWYwYTgnIDogJyNmMjhiODInO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHBvcy54LCBwb3MueSAtIHRoaXMudGlsZVNpemUgKiAwLjM1LCBgJHtzaWdufVx1MDBBMyR7c25hcC5uZXRJbmNvbWV9YCwgY29sb3IpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25TdGF0ZUNoYW5nZWQoc25hcDogVG93blNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKHNuYXAudGljayA9PT0gMCkge1xuICAgICAgdGhpcy5yZWJ1aWxkQWxsU3ByaXRlcygpO1xuICAgICAgdGhpcy5yZWJ1aWxkVmVoaWNsZXMoKTtcbiAgICB9XG4gICAgdGhpcy5kcmF3Qm9hcmQoKTtcbiAgICB0aGlzLnVwZGF0ZUNyaXNpc0JhZGdlcyhzbmFwKTtcbiAgICB0aGlzLnN5bmNDaXRpemVucygpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVUaWxlVGFwKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5nZXRUaWxlKGNvbCwgcm93KTtcbiAgICBpZiAoIXRpbGUpIHJldHVybjtcblxuICAgIHRoaXMuc2VsZWN0ZWRDb29yZCA9IHsgY29sLCByb3cgfTtcblxuICAgIGlmICh0aGlzLnNlbGVjdGVkVG9vbCA9PT0gJ2luc3BlY3QnKSB7XG4gICAgICB0aGlzLm9uVGlsZVNlbGVjdENiPy4odGlsZSk7XG4gICAgICB0aGlzLmRyYXdIb3ZlckFuZFNlbGVjdGlvbigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNlbGVjdGVkVG9vbCA9PT0gJ2RlbW9saXNoJykge1xuICAgICAgaWYgKHRpbGUuYnVpbGRpbmcgIT09ICdlbXB0eScpIHtcbiAgICAgICAgdGhpcy5zaW0uZGVtb2xpc2hUaWxlKGNvbCwgcm93KTtcbiAgICAgIH1cbiAgICAgIHRoaXMub25UaWxlU2VsZWN0Q2I/Lih0aGlzLnNpbS5nZXRUaWxlKGNvbCwgcm93KSA/PyBudWxsKTtcbiAgICAgIHRoaXMuZHJhd0hvdmVyQW5kU2VsZWN0aW9uKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gUGxhY2VtZW50IHRvb2wgc2VsZWN0ZWRcbiAgICBjb25zdCBwbGFjZVR5cGU6IEJ1aWxkaW5nVHlwZSA9IHRoaXMuc2VsZWN0ZWRUb29sO1xuICAgIGlmICh0aWxlLmJ1aWxkaW5nID09PSAnZW1wdHknKSB7XG4gICAgICBjb25zdCByZXMgPSB0aGlzLnNpbS5wbGFjZUJ1aWxkaW5nKGNvbCwgcm93LCBwbGFjZVR5cGUpO1xuICAgICAgaWYgKCFyZXMub2sgJiYgcmVzLnJlYXNvbikge1xuICAgICAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb0NlbnRlcihjb2wsIHJvdyk7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQocG9zLngsIHBvcy55IC0gMTAsIHJlcy5yZWFzb24sICcjZmZiNGE5Jyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIENsaWNraW5nIGFuIG9jY3VwaWVkIHRpbGUgaW5zcGVjdHMgaXQgZXZlbiB3aXRoIGEgYnVpbGQgdG9vbCBhY3RpdmVcbiAgICAgIHRoaXMub25UaWxlU2VsZWN0Q2I/Lih0aWxlKTtcbiAgICB9XG4gICAgdGhpcy5kcmF3SG92ZXJBbmRTZWxlY3Rpb24oKTtcbiAgfVxuXG4gIHB1YmxpYyBsYXlvdXRCb2FyZCgpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICB0aGlzLmJnVGlsZS5zZXRTaXplKHcsIGgpO1xuICAgIHRoaXMuc21vZ092ZXJsYXkuc2V0U2l6ZSh3LCBoKTtcblxuICAgIC8vIFJlc2VydmUgY2xlYW4gdmVydGljYWwgcm9vbSBmb3IgdG9wIEhVRCBhbmQgYm90dG9tIGRvY2tcbiAgICBjb25zdCBjb21wYWN0SCA9IGggPCA0NjA7XG4gICAgY29uc3QgdG9wUmVzZXJ2ZSA9IGNvbXBhY3RIID8gNTIgOiB3IDwgOTAwID8gNzQgOiA4ODtcbiAgICBjb25zdCBib3R0b21SZXNlcnZlID0gY29tcGFjdEggPyA1OCA6IHcgPCA5MDAgPyA3NiA6IDk0O1xuICAgIGNvbnN0IHNpZGVSZXNlcnZlID0gY29tcGFjdEggPyAyNCA6IDM0O1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjQwLCB3IC0gc2lkZVJlc2VydmUgKiAyKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgxODAsIGggLSB0b3BSZXNlcnZlIC0gYm90dG9tUmVzZXJ2ZSk7XG5cbiAgICB0aGlzLnRpbGVTaXplID0gTWF0aC5mbG9vcihNYXRoLm1pbihhdmFpbFcgLyBHUklEX0NPTFMsIGF2YWlsSCAvIEdSSURfUk9XUykpO1xuICAgIGNvbnN0IGJvYXJkVyA9IHRoaXMudGlsZVNpemUgKiBHUklEX0NPTFM7XG4gICAgY29uc3QgYm9hcmRIID0gdGhpcy50aWxlU2l6ZSAqIEdSSURfUk9XUztcblxuICAgIHRoaXMuYm9hcmRPcmlnaW5YID0gTWF0aC5mbG9vcigodyAtIGJvYXJkVykgLyAyKTtcbiAgICB0aGlzLmJvYXJkT3JpZ2luWSA9IE1hdGguZmxvb3IodG9wUmVzZXJ2ZSArIChhdmFpbEggLSBib2FyZEgpIC8gMik7XG5cbiAgICAvLyBQb3NpdGlvbiBjb29yZGluYXRlIGxhYmVsc1xuICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgIGNvbnN0IGxibCA9IHRoaXMubGFiZWxPYmplY3RzW2NdO1xuICAgICAgaWYgKGxibCkgbGJsLnNldFBvc2l0aW9uKHRoaXMuYm9hcmRPcmlnaW5YICsgKGMgKyAwLjUpICogdGhpcy50aWxlU2l6ZSwgdGhpcy5ib2FyZE9yaWdpblkgLSAxMik7XG4gICAgfVxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGNvbnN0IGxibCA9IHRoaXMubGFiZWxPYmplY3RzW0dSSURfQ09MUyArIHJdO1xuICAgICAgaWYgKGxibCkgbGJsLnNldFBvc2l0aW9uKHRoaXMuYm9hcmRPcmlnaW5YIC0gMTQsIHRoaXMuYm9hcmRPcmlnaW5ZICsgKHIgKyAwLjUpICogdGhpcy50aWxlU2l6ZSk7XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3Qm9hcmQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0JvYXJkKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmJvYXJkR3JhcGhpY3M7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgY29uc3QgYm9hcmRXID0gdGhpcy50aWxlU2l6ZSAqIEdSSURfQ09MUztcbiAgICBjb25zdCBib2FyZEggPSB0aGlzLnRpbGVTaXplICogR1JJRF9ST1dTO1xuICAgIGNvbnN0IHgwID0gdGhpcy5ib2FyZE9yaWdpblg7XG4gICAgY29uc3QgeTAgPSB0aGlzLmJvYXJkT3JpZ2luWTtcblxuICAgIC8vIERyYWZ0aW5nIHBsYXRlIGRyb3Agc2hhZG93ICYgYnJhc3MgZnJhbWVcbiAgICBnLmZpbGxTdHlsZSgweDA3MTExZiwgMC41NSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoeDAgLSA4LCB5MCAtIDgsIGJvYXJkVyArIDE2LCBib2FyZEggKyAxNiwgNik7XG5cbiAgICAvLyBSaXZlciBJcndlbGwgQ29ycmlkb3IgYWNyb3NzIFJJVkVSX1JPV1xuICAgIGNvbnN0IHJpdmVyWSA9IHkwICsgUklWRVJfUk9XICogdGhpcy50aWxlU2l6ZTtcbiAgICBnLmZpbGxTdHlsZSgweDE2NDI1YiwgMC44OCk7XG4gICAgZy5maWxsUmVjdCh4MCwgcml2ZXJZLCBib2FyZFcsIHRoaXMudGlsZVNpemUpO1xuXG4gICAgLy8gU3VidGxlIHN0b25lIGVtYmFua21lbnRzIGFib3ZlIGFuZCBiZWxvdyB0aGUgcml2ZXJcbiAgICBnLmxpbmVTdHlsZSgyLCAweDhlYWVjNCwgMC40NSk7XG4gICAgZy5saW5lQmV0d2Vlbih4MCwgcml2ZXJZICsgMiwgeDAgKyBib2FyZFcsIHJpdmVyWSArIDIpO1xuICAgIGcubGluZUJldHdlZW4oeDAsIHJpdmVyWSArIHRoaXMudGlsZVNpemUgLSAyLCB4MCArIGJvYXJkVywgcml2ZXJZICsgdGhpcy50aWxlU2l6ZSAtIDIpO1xuXG4gICAgLy8gUGF2ZWQgQnJpY2sgV2Fsa3dheXMgdmlzdWFsIHVwZ3JhZGUgaWYgZW5hY3RlZCBvciBjbGVhbiBhaXIgc3VyZ2VcbiAgICBjb25zdCBwYXZlZCA9IHRoaXMuc2ltPy5oYXNSZWZvcm0oJ3BhdmVkX3dhbGt3YXlzJykgfHwgKHRoaXMuc2ltPy5nZXRTbmFwc2hvdCgpLmNyaXNlcy5jbGVhbkFpclN1cmdlVGlja3MgPz8gMCkgPiAwO1xuICAgIGlmIChwYXZlZCkge1xuICAgICAgZy5saW5lU3R5bGUoMywgMHhiODYyNDgsIDAuNDUpO1xuICAgICAgZm9yIChsZXQgciA9IDE7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgICBpZiAociA9PT0gUklWRVJfUk9XIHx8IHIgPT09IFJJVkVSX1JPVyArIDEpIGNvbnRpbnVlO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKHgwLCB5MCArIHIgKiB0aGlzLnRpbGVTaXplLCB4MCArIGJvYXJkVywgeTAgKyByICogdGhpcy50aWxlU2l6ZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ3Jpc3AgYmx1ZXByaW50IGdyaWQgbGluZXNcbiAgICBnLmxpbmVTdHlsZSgxLCAweDdjYjhkOSwgMC4yOCk7XG4gICAgZm9yIChsZXQgYyA9IDA7IGMgPD0gR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgIGcubGluZUJldHdlZW4oeDAgKyBjICogdGhpcy50aWxlU2l6ZSwgeTAsIHgwICsgYyAqIHRoaXMudGlsZVNpemUsIHkwICsgYm9hcmRIKTtcbiAgICB9XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPD0gR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGcubGluZUJldHdlZW4oeDAsIHkwICsgciAqIHRoaXMudGlsZVNpemUsIHgwICsgYm9hcmRXLCB5MCArIHIgKiB0aGlzLnRpbGVTaXplKTtcbiAgICB9XG5cbiAgICAvLyBCcmFzcyBjb3JuZXIgYnJhY2tldHMgJiBvdXRlciBib3JkZXJcbiAgICBnLmxpbmVTdHlsZSgyLCAweGM4OWI1NCwgMC45KTtcbiAgICBnLnN0cm9rZVJlY3QoeDAsIHkwLCBib2FyZFcsIGJvYXJkSCk7XG4gICAgY29uc3QgYkxlbiA9IDE0O1xuICAgIGcubGluZVN0eWxlKDMsIDB4ZTVjMDdiLCAxKTtcbiAgICAvLyBUb3AtbGVmdFxuICAgIGcubGluZUJldHdlZW4oeDAgLSA0LCB5MCAtIDQsIHgwICsgYkxlbiwgeTAgLSA0KTtcbiAgICBnLmxpbmVCZXR3ZWVuKHgwIC0gNCwgeTAgLSA0LCB4MCAtIDQsIHkwICsgYkxlbik7XG4gICAgLy8gVG9wLXJpZ2h0XG4gICAgZy5saW5lQmV0d2Vlbih4MCArIGJvYXJkVyArIDQsIHkwIC0gNCwgeDAgKyBib2FyZFcgLSBiTGVuLCB5MCAtIDQpO1xuICAgIGcubGluZUJldHdlZW4oeDAgKyBib2FyZFcgKyA0LCB5MCAtIDQsIHgwICsgYm9hcmRXICsgNCwgeTAgKyBiTGVuKTtcbiAgICAvLyBCb3R0b20tbGVmdFxuICAgIGcubGluZUJldHdlZW4oeDAgLSA0LCB5MCArIGJvYXJkSCArIDQsIHgwICsgYkxlbiwgeTAgKyBib2FyZEggKyA0KTtcbiAgICBnLmxpbmVCZXR3ZWVuKHgwIC0gNCwgeTAgKyBib2FyZEggKyA0LCB4MCAtIDQsIHkwICsgYm9hcmRIIC0gYkxlbik7XG4gICAgLy8gQm90dG9tLXJpZ2h0XG4gICAgZy5saW5lQmV0d2Vlbih4MCArIGJvYXJkVyArIDQsIHkwICsgYm9hcmRIICsgNCwgeDAgKyBib2FyZFcgLSBiTGVuLCB5MCArIGJvYXJkSCArIDQpO1xuICAgIGcubGluZUJldHdlZW4oeDAgKyBib2FyZFcgKyA0LCB5MCArIGJvYXJkSCArIDQsIHgwICsgYm9hcmRXICsgNCwgeTAgKyBib2FyZEggLSBiTGVuKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0hvdmVyQW5kU2VsZWN0aW9uKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmhvdmVyR3JhcGhpY3M7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgaWYgKHRoaXMuaG92ZXJDb29yZCAmJiB0aGlzLnNpbT8uZ2V0U25hcHNob3QoKS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgY29uc3QgeyBjb2wsIHJvdyB9ID0gdGhpcy5ob3ZlckNvb3JkO1xuICAgICAgY29uc3QgcnggPSB0aGlzLmJvYXJkT3JpZ2luWCArIGNvbCAqIHRoaXMudGlsZVNpemU7XG4gICAgICBjb25zdCByeSA9IHRoaXMuYm9hcmRPcmlnaW5ZICsgcm93ICogdGhpcy50aWxlU2l6ZTtcbiAgICAgIGxldCBzdHJva2VDb2xvciA9IDB4ZTVjMDdiO1xuICAgICAgaWYgKHRoaXMuc2VsZWN0ZWRUb29sICE9PSAnaW5zcGVjdCcgJiYgdGhpcy5zZWxlY3RlZFRvb2wgIT09ICdkZW1vbGlzaCcpIHtcbiAgICAgICAgY29uc3Qgb2sgPSB0aGlzLnNpbS5jYW5QbGFjZShjb2wsIHJvdywgdGhpcy5zZWxlY3RlZFRvb2wpLm9rO1xuICAgICAgICBzdHJva2VDb2xvciA9IG9rID8gMHg1ZGMyODMgOiAweGUyNTU0YztcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zZWxlY3RlZFRvb2wgPT09ICdkZW1vbGlzaCcpIHtcbiAgICAgICAgc3Ryb2tlQ29sb3IgPSAweGUyNTU0YztcbiAgICAgIH1cbiAgICAgIGcuZmlsbFN0eWxlKHN0cm9rZUNvbG9yLCAwLjE2KTtcbiAgICAgIGcuZmlsbFJlY3QocnggKyAxLCByeSArIDEsIHRoaXMudGlsZVNpemUgLSAyLCB0aGlzLnRpbGVTaXplIC0gMik7XG4gICAgICBnLmxpbmVTdHlsZSgyLCBzdHJva2VDb2xvciwgMC44NSk7XG4gICAgICBnLnN0cm9rZVJlY3QocnggKyAxLCByeSArIDEsIHRoaXMudGlsZVNpemUgLSAyLCB0aGlzLnRpbGVTaXplIC0gMik7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRDb29yZCkge1xuICAgICAgY29uc3QgeyBjb2wsIHJvdyB9ID0gdGhpcy5zZWxlY3RlZENvb3JkO1xuICAgICAgY29uc3QgcnggPSB0aGlzLmJvYXJkT3JpZ2luWCArIGNvbCAqIHRoaXMudGlsZVNpemU7XG4gICAgICBjb25zdCByeSA9IHRoaXMuYm9hcmRPcmlnaW5ZICsgcm93ICogdGhpcy50aWxlU2l6ZTtcbiAgICAgIGcubGluZVN0eWxlKDIuNSwgMHhmNmRkYjAsIDEpO1xuICAgICAgZy5zdHJva2VSZWN0KHJ4ICsgMiwgcnkgKyAyLCB0aGlzLnRpbGVTaXplIC0gNCwgdGhpcy50aWxlU2l6ZSAtIDQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVidWlsZEFsbFNwcml0ZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLmJ1aWxkaW5nU3ByaXRlcy52YWx1ZXMoKSkgc3AuZGVzdHJveSgpO1xuICAgIHRoaXMuYnVpbGRpbmdTcHJpdGVzLmNsZWFyKCk7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIGZvciAoY29uc3QgdGlsZSBvZiB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLnRpbGVzKSB7XG4gICAgICB0aGlzLnN5bmNTaW5nbGVUaWxlU3ByaXRlKHRpbGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY1NpbmdsZVRpbGVTcHJpdGUodGlsZTogVGlsZURhdGEpOiB2b2lkIHtcbiAgICBjb25zdCBrZXkgPSBgJHt0aWxlLmNvbH0sJHt0aWxlLnJvd31gO1xuICAgIGNvbnN0IGV4aXN0aW5nID0gdGhpcy5idWlsZGluZ1Nwcml0ZXMuZ2V0KGtleSk7XG4gICAgaWYgKGV4aXN0aW5nKSB7XG4gICAgICBleGlzdGluZy5kZXN0cm95KCk7XG4gICAgICB0aGlzLmJ1aWxkaW5nU3ByaXRlcy5kZWxldGUoa2V5KTtcbiAgICB9XG5cbiAgICBpZiAodGlsZS5idWlsZGluZyA9PT0gJ2VtcHR5JykgcmV0dXJuO1xuICAgIGNvbnN0IGNmZyA9IEJVSUxESU5HU1t0aWxlLmJ1aWxkaW5nXTtcbiAgICBpZiAoIWNmZy5zcHJpdGVLZXkpIHJldHVybjtcblxuICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvQ2VudGVyKHRpbGUuY29sLCB0aWxlLnJvdyk7XG4gICAgY29uc3QgaW1nID0gdGhpcy5hZGQuaW1hZ2UocG9zLngsIHBvcy55LCBjZmcuc3ByaXRlS2V5KS5zZXREZXB0aCgxMCk7XG4gICAgdGhpcy5zY2FsZVNwcml0ZVRvVGlsZShpbWcsIHRpbGUuYnVpbGRpbmcpO1xuICAgIHRoaXMuYnVpbGRpbmdTcHJpdGVzLnNldChrZXksIGltZyk7XG4gIH1cblxuICBwcml2YXRlIHBvc2l0aW9uQWxsU3ByaXRlcygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltKSByZXR1cm47XG4gICAgZm9yIChjb25zdCB0aWxlIG9mIHRoaXMuc2ltLmdldFNuYXBzaG90KCkudGlsZXMpIHtcbiAgICAgIGNvbnN0IGtleSA9IGAke3RpbGUuY29sfSwke3RpbGUucm93fWA7XG4gICAgICBjb25zdCBpbWcgPSB0aGlzLmJ1aWxkaW5nU3ByaXRlcy5nZXQoa2V5KTtcbiAgICAgIGlmICghaW1nKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvQ2VudGVyKHRpbGUuY29sLCB0aWxlLnJvdyk7XG4gICAgICBpbWcuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KTtcbiAgICAgIHRoaXMuc2NhbGVTcHJpdGVUb1RpbGUoaW1nLCB0aWxlLmJ1aWxkaW5nKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNjYWxlU3ByaXRlVG9UaWxlKGltZzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlLCB0eXBlOiBCdWlsZGluZ1R5cGUpOiB2b2lkIHtcbiAgICBjb25zdCBwYWRGYWN0b3IgPSB0eXBlID09PSAnY2FuYWwnIHx8IHR5cGUgPT09ICdyYWlsd2F5JyA/IDEuMDIgOiAwLjkyO1xuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMudGlsZVNpemUgKiBwYWRGYWN0b3I7XG4gICAgY29uc3QgbWF4RGltID0gTWF0aC5tYXgoaW1nLndpZHRoLCBpbWcuaGVpZ2h0KTtcbiAgICBjb25zdCBzY2FsZSA9IHRhcmdldCAvIG1heERpbTtcbiAgICBpbWcuc2V0U2NhbGUoc2NhbGUpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWJ1aWxkVmVoaWNsZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMudHJhbnNwb3J0VmVoaWNsZXMpIHYuZ2Z4LmRlc3Ryb3koKTtcbiAgICB0aGlzLnRyYW5zcG9ydFZlaGljbGVzID0gW107XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuXG4gICAgY29uc3QgdGlsZXMgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLnRpbGVzO1xuICAgIGNvbnN0IGhhc1JhaWwgPSB0aWxlcy5zb21lKCh0KSA9PiB0LmJ1aWxkaW5nID09PSAncmFpbHdheScpO1xuICAgIGNvbnN0IGhhc0NhbmFsID0gdGlsZXMuc29tZSgodCkgPT4gdC5idWlsZGluZyA9PT0gJ2NhbmFsJyk7XG5cbiAgICBpZiAoaGFzQ2FuYWwpIHtcbiAgICAgIGNvbnN0IGJhcmdlID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDE0KTtcbiAgICAgIGNvbnN0IGh1bGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgMjIsIDgsIDB4NmIzZTI2KS5zZXRTdHJva2VTdHlsZSgxLCAweGQ5YjM3Yyk7XG4gICAgICBjb25zdCBjYXJnbyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgtMiwgMCwgMTAsIDUsIDB4ZThkY2MyKTtcbiAgICAgIGJhcmdlLmFkZChbaHVsbCwgY2FyZ29dKTtcbiAgICAgIHRoaXMudHJhbnNwb3J0VmVoaWNsZXMucHVzaCh7IGdmeDogYmFyZ2UsIGlzVHJhaW46IGZhbHNlLCB4Tm9ybTogMC4yLCBzcGVlZDogMC4wNTUgfSk7XG4gICAgfVxuXG4gICAgaWYgKGhhc1JhaWwpIHtcbiAgICAgIGNvbnN0IHRyYWluID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDE1KTtcbiAgICAgIGNvbnN0IGxvY28gPSB0aGlzLmFkZC5yZWN0YW5nbGUoOCwgMCwgMTYsIDgsIDB4MjIyYTMzKS5zZXRTdHJva2VTdHlsZSgxLCAweGU1YzA3Yik7XG4gICAgICBjb25zdCBib2lsZXIgPSB0aGlzLmFkZC5jaXJjbGUoMTMsIDAsIDIuNSwgMHhjMDRkM2EpO1xuICAgICAgY29uc3QgY2FyMSA9IHRoaXMuYWRkLnJlY3RhbmdsZSgtOCwgMCwgMTMsIDcsIDB4OGYzOTJhKS5zZXRTdHJva2VTdHlsZSgxLCAweGQ0YTk2YSk7XG4gICAgICBjb25zdCBjYXIyID0gdGhpcy5hZGQucmVjdGFuZ2xlKC0yMywgMCwgMTMsIDcsIDB4M2I1MzZiKS5zZXRTdHJva2VTdHlsZSgxLCAweGQ0YTk2YSk7XG4gICAgICB0cmFpbi5hZGQoW2NhcjIsIGNhcjEsIGxvY28sIGJvaWxlcl0pO1xuICAgICAgdGhpcy50cmFuc3BvcnRWZWhpY2xlcy5wdXNoKHsgZ2Z4OiB0cmFpbiwgaXNUcmFpbjogdHJ1ZSwgeE5vcm06IDAuMSwgc3BlZWQ6IDAuMTQgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQ2l0aXplbnMoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IHBhdmVkID0gdGhpcy5zaW0uaGFzUmVmb3JtKCdwYXZlZF93YWxrd2F5cycpO1xuICAgIGNvbnN0IHN1cmdlID0gc25hcC5jcmlzZXMuY2xlYW5BaXJTdXJnZVRpY2tzID4gMDtcbiAgICBjb25zdCBkZXNpcmVkQ291bnQgPVxuICAgICAgc25hcC5wdWJsaWNIZWFsdGggPCA0NVxuICAgICAgICA/IDBcbiAgICAgICAgOiBNYXRoLm1pbigxOCwgTWF0aC5mbG9vcigocGF2ZWQgPyA4IDogMykgKyAoc3VyZ2UgPyA2IDogMCkgKyBzbmFwLnB1YmxpY0hlYWx0aCAvIDI1KSk7XG5cbiAgICB3aGlsZSAodGhpcy5jaXRpemVucy5sZW5ndGggPCBkZXNpcmVkQ291bnQpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxNik7XG4gICAgICBjb25zdCBjb2F0Q29sb3JzID0gWzB4M2I2ZWE1LCAweGMwNWM0OCwgMHg0ZjhhNmUsIDB4ZDlhODRlLCAweDhhNjQ5NF07XG4gICAgICBjb25zdCBjb2F0ID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDMuMiwgY29hdENvbG9yc1t0aGlzLmNpdGl6ZW5zLmxlbmd0aCAlIGNvYXRDb2xvcnMubGVuZ3RoXSk7XG4gICAgICBjb25zdCBoYXQgPSB0aGlzLmFkZC5jaXJjbGUoMCwgLTEsIDEuOCwgMHhmMmU2ZDApO1xuICAgICAgY29udGFpbmVyLmFkZChbY29hdCwgaGF0XSk7XG5cbiAgICAgIGNvbnN0IHJ4ID0gdGhpcy5ib2FyZE9yaWdpblggKyBNYXRoLnJhbmRvbSgpICogKEdSSURfQ09MUyAqIHRoaXMudGlsZVNpemUpO1xuICAgICAgY29uc3QgcnkgPSB0aGlzLmJvYXJkT3JpZ2luWSArIChNYXRoLnJhbmRvbSgpIDwgMC41ID8gMiA6IDUpICogdGhpcy50aWxlU2l6ZTtcbiAgICAgIGNvbnRhaW5lci5zZXRQb3NpdGlvbihyeCwgcnkpO1xuICAgICAgdGhpcy5jaXRpemVucy5wdXNoKHtcbiAgICAgICAgZ2Z4OiBjb250YWluZXIsXG4gICAgICAgIHg6IHJ4LFxuICAgICAgICB5OiByeSxcbiAgICAgICAgdng6IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gLTEgOiAxKSAqICgxNCArIE1hdGgucmFuZG9tKCkgKiAxMCksXG4gICAgICAgIHZ5OiAwLFxuICAgICAgICB0dXJuVGltZXI6IDIgKyBNYXRoLnJhbmRvbSgpICogMyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHdoaWxlICh0aGlzLmNpdGl6ZW5zLmxlbmd0aCA+IGRlc2lyZWRDb3VudCkge1xuICAgICAgY29uc3QgYyA9IHRoaXMuY2l0aXplbnMucG9wKCk7XG4gICAgICBjPy5nZnguZGVzdHJveSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ3Jpc2lzQmFkZ2VzKHNuYXA6IFRvd25TbmFwc2hvdCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgdHh0IG9mIHRoaXMuYmFkZ2VUZXh0cy52YWx1ZXMoKSkgdHh0LmRlc3Ryb3koKTtcbiAgICB0aGlzLmJhZGdlVGV4dHMuY2xlYXIoKTtcblxuICAgIGZvciAoY29uc3QgdCBvZiBzbmFwLnRpbGVzKSB7XG4gICAgICBjb25zdCBpc01pbGwgPSB0LmJ1aWxkaW5nID09PSAnY290dGFnZScgfHwgdC5idWlsZGluZyA9PT0gJ3dhdGVyd2hlZWwnIHx8IHQuYnVpbGRpbmcgPT09ICdzdGVhbSc7XG4gICAgICBpZiAoc25hcC5jcmlzZXMuZ2VuZXJhbFN0cmlrZSAmJiBpc01pbGwpIHtcbiAgICAgICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9DZW50ZXIodC5jb2wsIHQucm93KTtcbiAgICAgICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgICAgIC50ZXh0KHBvcy54LCBwb3MueSAtIHRoaXMudGlsZVNpemUgKiAwLjI4LCAnU1RSSUtFJywge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgICBjb2xvcjogJyNmZmYwZWUnLFxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2E2MjYyMCcsXG4gICAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDIgfSxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAgIC5zZXREZXB0aCgyMik7XG4gICAgICAgIHRoaXMuYmFkZ2VUZXh0cy5zZXQoYCR7dC5jb2x9LCR7dC5yb3d9YCwgYmFkZ2UpO1xuICAgICAgfSBlbHNlIGlmIChzbmFwLmNyaXNlcy50ZW5lbWVudERpc2Vhc2UgJiYgdC5idWlsZGluZyA9PT0gJ3RlbmVtZW50Jykge1xuICAgICAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb0NlbnRlcih0LmNvbCwgdC5yb3cpO1xuICAgICAgICBjb25zdCBiYWRnZSA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQocG9zLngsIHBvcy55IC0gdGhpcy50aWxlU2l6ZSAqIDAuMjUsICdJTExORVNTJywge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgICBjb2xvcjogJyNlYWZmZGMnLFxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzNhNjYyNycsXG4gICAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDIgfSxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAgIC5zZXREZXB0aCgyMik7XG4gICAgICAgIHRoaXMuYmFkZ2VUZXh0cy5zZXQoYCR7dC5jb2x9LCR7dC5yb3d9YCwgYmFkZ2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25CdWlsZFJpbmcoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCBjb2xvcjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9DZW50ZXIoY29sLCByb3cpO1xuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUocG9zLngsIHBvcy55LCB0aGlzLnRpbGVTaXplICogMC4yNSwgY29sb3IsIDAuMikuc2V0U3Ryb2tlU3R5bGUoMi41LCBjb2xvcikuc2V0RGVwdGgoMjQpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiByaW5nLFxuICAgICAgc2NhbGU6IDIuMCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDM4MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHJpbmcuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCB0ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMDkxMTFjJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDI2KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdCxcbiAgICAgIHk6IHkgLSAyNCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDk1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIGlmICghdGhpcy5zaW0pIHJldHVybjtcblxuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuXG4gICAgLy8gQW5pbWF0ZSBSaXZlciB3YXRlciBzaGltbWVyXG4gICAgdGhpcy53YXRlclBoYXNlICs9IGR0ICogMjI7XG4gICAgdGhpcy5yaXZlckFuaW1HcmFwaGljcy5jbGVhcigpO1xuICAgIGNvbnN0IHJpdmVyWSA9IHRoaXMuYm9hcmRPcmlnaW5ZICsgUklWRVJfUk9XICogdGhpcy50aWxlU2l6ZTtcbiAgICBjb25zdCBib2FyZFcgPSBHUklEX0NPTFMgKiB0aGlzLnRpbGVTaXplO1xuICAgIHRoaXMucml2ZXJBbmltR3JhcGhpY3MubGluZVN0eWxlKDEuNSwgMHg4YmUwZmYsIDAuMjQpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTI7IGkrKykge1xuICAgICAgY29uc3QgbHggPSB0aGlzLmJvYXJkT3JpZ2luWCArICgoKGkgKiA5MiArIHRoaXMud2F0ZXJQaGFzZSkgJSAoYm9hcmRXIC0gMjQpKSArIDQpO1xuICAgICAgY29uc3QgbHkgPSByaXZlclkgKyAxMiArIChpICUgMykgKiAoKHRoaXMudGlsZVNpemUgLSAyNCkgLyAyKTtcbiAgICAgIHRoaXMucml2ZXJBbmltR3JhcGhpY3MubGluZUJldHdlZW4obHgsIGx5LCBseCArIDE4LCBseSk7XG4gICAgfVxuXG4gICAgLy8gRHluYW1pYyBTbW9nIERhcmtuZXNzIG92ZXJsYXlcbiAgICBjb25zdCBzbW9nQWxwaGEgPSBzbmFwLmNyaXNlcy5zbW9nQmxhY2tvdXRcbiAgICAgID8gMC40NFxuICAgICAgOiBNYXRoLm1heCgwLCAoNzAgLSBzbmFwLmFpclF1YWxpdHkpIC8gNzApICogMC4yODtcbiAgICB0aGlzLnNtb2dPdmVybGF5LnNldEFscGhhKHNtb2dBbHBoYSk7XG5cbiAgICAvLyBTcGF3biByaXNpbmcgc29vdCBvciBjbGVhbiBibHVlIHN0ZWFtIHBsdW1lc1xuICAgIHRoaXMuc21va2VTcGF3blRpbWVyICs9IGR0O1xuICAgIGlmICh0aGlzLnNtb2tlU3Bhd25UaW1lciA+PSAwLjIyKSB7XG4gICAgICB0aGlzLnNtb2tlU3Bhd25UaW1lciA9IDA7XG4gICAgICBjb25zdCBpc0NsZWFuU3RlYW0gPSBzbmFwLmNyaXNlcy5jbGVhbkFpclN1cmdlVGlja3MgPiAwIHx8IHRoaXMuc2ltLmhhc1JlZm9ybSgnc21va2VfYWJhdGVtZW50Jyk7XG4gICAgICBmb3IgKGNvbnN0IHRpbGUgb2Ygc25hcC50aWxlcykge1xuICAgICAgICBpZiAodGlsZS5idWlsZGluZyA9PT0gJ3N0ZWFtJyAmJiAhc25hcC5jcmlzZXMuZ2VuZXJhbFN0cmlrZSkge1xuICAgICAgICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvQ2VudGVyKHRpbGUuY29sLCB0aWxlLnJvdyk7XG4gICAgICAgICAgdGhpcy5zcGF3blB1ZmYoXG4gICAgICAgICAgICBwb3MueCArIHRoaXMudGlsZVNpemUgKiAwLjE4LFxuICAgICAgICAgICAgcG9zLnkgLSB0aGlzLnRpbGVTaXplICogMC4yMixcbiAgICAgICAgICAgIGlzQ2xlYW5TdGVhbSA/IDB4OGZkY2ZmIDogMHgyNjI2MmEsXG4gICAgICAgICAgICBpc0NsZWFuU3RlYW0gPyAwLjYyIDogMC43MixcbiAgICAgICAgICAgIDUsXG4gICAgICAgICAgICAxNVxuICAgICAgICAgICk7XG4gICAgICAgIH0gZWxzZSBpZiAodGlsZS5idWlsZGluZyA9PT0gJ3dhdGVyd2hlZWwnICYmICFzbmFwLmNyaXNlcy5nZW5lcmFsU3RyaWtlICYmIE1hdGgucmFuZG9tKCkgPCAwLjM1KSB7XG4gICAgICAgICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9DZW50ZXIodGlsZS5jb2wsIHRpbGUucm93KTtcbiAgICAgICAgICB0aGlzLnNwYXduUHVmZihwb3MueCwgcG9zLnkgLSB0aGlzLnRpbGVTaXplICogMC4xNSwgMHg5YmRjZjUsIDAuNDUsIDMsIDkpO1xuICAgICAgICB9IGVsc2UgaWYgKHRpbGUuYnVpbGRpbmcgPT09ICdjb3R0YWdlJyAmJiAhc25hcC5jcmlzZXMuZ2VuZXJhbFN0cmlrZSAmJiBNYXRoLnJhbmRvbSgpIDwgMC4yMikge1xuICAgICAgICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvQ2VudGVyKHRpbGUuY29sLCB0aWxlLnJvdyk7XG4gICAgICAgICAgdGhpcy5zcGF3blB1ZmYocG9zLngsIHBvcy55IC0gdGhpcy50aWxlU2l6ZSAqIDAuMTgsIDB4Y2ZkNmRlLCAwLjM1LCAzLCA4KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBzbW9rZS9zdGVhbSBwdWZmc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnB1ZmZzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wdWZmc1tpXTtcbiAgICAgIHAubGlmZSArPSBkdDtcbiAgICAgIGlmIChwLmxpZmUgPj0gcC5tYXhMaWZlKSB7XG4gICAgICAgIHAuZ2Z4LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5wdWZmcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgdSA9IHAubGlmZSAvIHAubWF4TGlmZTtcbiAgICAgIHAuZ2Z4LnggKz0gcC52eCAqIGR0O1xuICAgICAgcC5nZngueSArPSBwLnZ5ICogZHQ7XG4gICAgICBwLmdmeC5zZXRSYWRpdXMocC5zdGFydFJhZGl1cyArIChwLmVuZFJhZGl1cyAtIHAuc3RhcnRSYWRpdXMpICogdSk7XG4gICAgICBwLmdmeC5zZXRBbHBoYSgoMSAtIHUpICogMC42NSk7XG4gICAgfVxuXG4gICAgLy8gQW5pbWF0ZSBDYW5hbCBCYXJnZXMgJiBTdGVhbSBMb2NvbW90aXZlc1xuICAgIGNvbnN0IHN0YWxsZWQgPSBzbmFwLmNyaXNlcy5zbW9nQmxhY2tvdXQ7XG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMudHJhbnNwb3J0VmVoaWNsZXMpIHtcbiAgICAgIGlmICghc3RhbGxlZCkge1xuICAgICAgICB2LnhOb3JtID0gKHYueE5vcm0gKyB2LnNwZWVkICogZHQpICUgMTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHZ4ID0gdGhpcy5ib2FyZE9yaWdpblggKyB2LnhOb3JtICogYm9hcmRXO1xuICAgICAgY29uc3QgdnkgPSByaXZlclkgKyB0aGlzLnRpbGVTaXplICogKHYuaXNUcmFpbiA/IDAuMzQgOiAwLjYyKTtcbiAgICAgIHYuZ2Z4LnNldFBvc2l0aW9uKHZ4LCB2eSk7XG4gICAgICBpZiAodi5pc1RyYWluICYmICFzdGFsbGVkICYmIE1hdGgucmFuZG9tKCkgPCAwLjIyKSB7XG4gICAgICAgIHRoaXMuc3Bhd25QdWZmKHZ4ICsgMTAsIHZ5IC0gNCwgMHhkOGYxZmYsIDAuNSwgMi41LCA3KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBbmltYXRlIFN0cm9sbGluZyBWaWN0b3JpYW4gQ2l0aXplbnNcbiAgICBjb25zdCBtaW5YID0gdGhpcy5ib2FyZE9yaWdpblggKyA4O1xuICAgIGNvbnN0IG1heFggPSB0aGlzLmJvYXJkT3JpZ2luWCArIGJvYXJkVyAtIDg7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY2l0aXplbnMpIHtcbiAgICAgIGMueCArPSBjLnZ4ICogZHQ7XG4gICAgICBpZiAoYy54IDwgbWluWCkge1xuICAgICAgICBjLnggPSBtaW5YO1xuICAgICAgICBjLnZ4ID0gTWF0aC5hYnMoYy52eCk7XG4gICAgICB9IGVsc2UgaWYgKGMueCA+IG1heFgpIHtcbiAgICAgICAgYy54ID0gbWF4WDtcbiAgICAgICAgYy52eCA9IC1NYXRoLmFicyhjLnZ4KTtcbiAgICAgIH1cbiAgICAgIGMuZ2Z4LnNldFBvc2l0aW9uKGMueCwgYy55ICsgTWF0aC5zaW4odGhpcy53YXRlclBoYXNlICogMC4yNSArIGMueCAqIDAuMSkgKiAxLjIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25QdWZmKFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgY29sb3I6IG51bWJlcixcbiAgICBhbHBoYTogbnVtYmVyLFxuICAgIHN0YXJ0UjogbnVtYmVyLFxuICAgIGVuZFI6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wdWZmcy5sZW5ndGggPiA5MCkgcmV0dXJuO1xuICAgIGNvbnN0IGdmeCA9IHRoaXMuYWRkLmNpcmNsZSh4LCB5LCBzdGFydFIsIGNvbG9yLCBhbHBoYSkuc2V0RGVwdGgoMTkpO1xuICAgIHRoaXMucHVmZnMucHVzaCh7XG4gICAgICBnZngsXG4gICAgICB2eDogMTAgKyBNYXRoLnJhbmRvbSgpICogMTIsXG4gICAgICB2eTogLSgxNiArIE1hdGgucmFuZG9tKCkgKiAxNCksXG4gICAgICBsaWZlOiAwLFxuICAgICAgbWF4TGlmZTogMS40ICsgTWF0aC5yYW5kb20oKSAqIDAuNixcbiAgICAgIHN0YXJ0UmFkaXVzOiBzdGFydFIsXG4gICAgICBlbmRSYWRpdXM6IGVuZFIsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGdyaWRUb0NlbnRlcihjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLmJvYXJkT3JpZ2luWCArIChjb2wgKyAwLjUpICogdGhpcy50aWxlU2l6ZSxcbiAgICAgIHk6IHRoaXMuYm9hcmRPcmlnaW5ZICsgKHJvdyArIDAuNSkgKiB0aGlzLnRpbGVTaXplLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNjcmVlblRvR3JpZCh4OiBudW1iZXIsIHk6IG51bWJlcik6IHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyIH0gfCBudWxsIHtcbiAgICBjb25zdCBjb2wgPSBNYXRoLmZsb29yKCh4IC0gdGhpcy5ib2FyZE9yaWdpblgpIC8gdGhpcy50aWxlU2l6ZSk7XG4gICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcigoeSAtIHRoaXMuYm9hcmRPcmlnaW5ZKSAvIHRoaXMudGlsZVNpemUpO1xuICAgIGlmIChjb2wgPCAwIHx8IGNvbCA+PSBHUklEX0NPTFMgfHwgcm93IDwgMCB8fCByb3cgPj0gR1JJRF9ST1dTKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4geyBjb2wsIHJvdyB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQnVpbGRpbmdDb25maWcsIEJ1aWxkaW5nVHlwZSwgUmVmb3JtQ29uZmlnIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHUklEX0NPTFMgPSAxMDtcbmV4cG9ydCBjb25zdCBHUklEX1JPV1MgPSA3O1xuZXhwb3J0IGNvbnN0IFJJVkVSX1JPVyA9IDM7IC8vIENlbnRyYWwgUml2ZXIgSXJ3ZWxsIGNvcnJpZG9yXG5cbmV4cG9ydCBjb25zdCBTVEFSVElOR19UUkVBU1VSWSA9IDI0MDtcbmV4cG9ydCBjb25zdCBPVVRQVVRfR09BTCA9IDQ1MDtcbmV4cG9ydCBjb25zdCBUSUNLX0lOVEVSVkFMX1NFQyA9IDEuNjtcblxuZXhwb3J0IGNvbnN0IEJVSUxESU5HUzogUmVjb3JkPEJ1aWxkaW5nVHlwZSwgQnVpbGRpbmdDb25maWc+ID0ge1xuICBlbXB0eToge1xuICAgIHR5cGU6ICdlbXB0eScsXG4gICAgbGFiZWw6ICdTdXJ2ZXllZCBMb3QnLFxuICAgIHNob3J0RGVzYzogJ09wZW4gbXVuaWNpcGFsIHBsb3QgcmVhZHkgZm9yIGxvb21zLCB0ZW5lbWVudHMsIG9yIHBhcmtzLicsXG4gICAgY29zdDogMCxcbiAgICB1cGtlZXA6IDAsXG4gICAgdGV4dGlsZU91dHB1dDogMCxcbiAgICBqb2JzOiAwLFxuICAgIGhvdXNpbmc6IDAsXG4gICAgYWlyUG9sbHV0aW9uOiAwLFxuICAgIHdhdGVyUG9sbHV0aW9uOiAwLFxuICAgIHNhbml0YXRpb246IDAsXG4gICAgdHJhbnNwb3J0Qm9udXM6IDAsXG4gIH0sXG4gIGNvdHRhZ2U6IHtcbiAgICB0eXBlOiAnY290dGFnZScsXG4gICAgbGFiZWw6ICdDb3R0YWdlIExvb20nLFxuICAgIHNob3J0RGVzYzogJ0hhbmQtd2VhdmluZyBicmljayBjb3R0YWdlLiBDbGVhbiwgbW9kZXN0IG91dHB1dDsgdXBncmFkZXMgdG8gV2F0ZXJ3aGVlbCBNaWxsLicsXG4gICAgY29zdDogMzAsXG4gICAgdXBrZWVwOiAyLFxuICAgIHRleHRpbGVPdXRwdXQ6IDE4LFxuICAgIGpvYnM6IDgsXG4gICAgaG91c2luZzogMCxcbiAgICBhaXJQb2xsdXRpb246IDEsXG4gICAgd2F0ZXJQb2xsdXRpb246IDAsXG4gICAgc2FuaXRhdGlvbjogMCxcbiAgICB0cmFuc3BvcnRCb251czogMCxcbiAgICBmb3JiaWRzUml2ZXI6IHRydWUsXG4gICAgdXBncmFkZVRvOiAnd2F0ZXJ3aGVlbCcsXG4gICAgdXBncmFkZUNvc3Q6IDY1LFxuICAgIHNwcml0ZUtleTogJ2NvdHRhZ2VfbG9vbScsXG4gIH0sXG4gIHdhdGVyd2hlZWw6IHtcbiAgICB0eXBlOiAnd2F0ZXJ3aGVlbCcsXG4gICAgbGFiZWw6ICdXYXRlcndoZWVsIE1pbGwnLFxuICAgIHNob3J0RGVzYzogJ0h5ZHJvcG93ZXJlZCBzcGlubmluZyBtaWxsLiBTdHJvbmcgb3V0cHV0ICYgbG93IHNvb3Q7IHVwZ3JhZGVzIHRvIFdhdHQgU3RlYW0gTWlsbC4nLFxuICAgIGNvc3Q6IDk1LFxuICAgIHVwa2VlcDogNSxcbiAgICB0ZXh0aWxlT3V0cHV0OiA0NixcbiAgICBqb2JzOiAxOCxcbiAgICBob3VzaW5nOiAwLFxuICAgIGFpclBvbGx1dGlvbjogMyxcbiAgICB3YXRlclBvbGx1dGlvbjogNCxcbiAgICBzYW5pdGF0aW9uOiAwLFxuICAgIHRyYW5zcG9ydEJvbnVzOiAwLFxuICAgIGZvcmJpZHNSaXZlcjogdHJ1ZSxcbiAgICB1cGdyYWRlVG86ICdzdGVhbScsXG4gICAgdXBncmFkZUNvc3Q6IDExNSxcbiAgICBzcHJpdGVLZXk6ICd3YXRlcndoZWVsX21pbGwnLFxuICB9LFxuICBzdGVhbToge1xuICAgIHR5cGU6ICdzdGVhbScsXG4gICAgbGFiZWw6ICdXYXR0IFN0ZWFtIE1pbGwnLFxuICAgIHNob3J0RGVzYzogJ0NvYWwtZmlyZWQgcG93ZXJob3VzZS4gTWFzc2l2ZSB0ZXh0aWxlIG91dHB1dCwgYnV0IGhlYXZ5IGNvYWwgc29vdCAmIHNtb2cgcmlzay4nLFxuICAgIGNvc3Q6IDIxMCxcbiAgICB1cGtlZXA6IDEwLFxuICAgIHRleHRpbGVPdXRwdXQ6IDEwNSxcbiAgICBqb2JzOiAzMixcbiAgICBob3VzaW5nOiAwLFxuICAgIGFpclBvbGx1dGlvbjogMTQsXG4gICAgd2F0ZXJQb2xsdXRpb246IDgsXG4gICAgc2FuaXRhdGlvbjogMCxcbiAgICB0cmFuc3BvcnRCb251czogMCxcbiAgICBmb3JiaWRzUml2ZXI6IHRydWUsXG4gICAgc3ByaXRlS2V5OiAnc3RlYW1fbWlsbCcsXG4gIH0sXG4gIGNhbmFsOiB7XG4gICAgdHlwZTogJ2NhbmFsJyxcbiAgICBsYWJlbDogJ0NhbmFsIExvY2snLFxuICAgIHNob3J0RGVzYzogJ1N0b25lIGJhcmdlIGNhbmFsIGFsb25nIHRoZSByaXZlciBjb3JyaWRvci4gKzglIHRvd24gdGV4dGlsZSB0cmFuc3BvcnQ7IHVwZ3JhZGVzIHRvIFJhaWx3YXkuJyxcbiAgICBjb3N0OiAyNSxcbiAgICB1cGtlZXA6IDEsXG4gICAgdGV4dGlsZU91dHB1dDogMCxcbiAgICBqb2JzOiA0LFxuICAgIGhvdXNpbmc6IDAsXG4gICAgYWlyUG9sbHV0aW9uOiAwLFxuICAgIHdhdGVyUG9sbHV0aW9uOiAxLFxuICAgIHNhbml0YXRpb246IDAsXG4gICAgdHJhbnNwb3J0Qm9udXM6IDAuMDgsXG4gICAgcmVxdWlyZXNSaXZlcjogdHJ1ZSxcbiAgICB1cGdyYWRlVG86ICdyYWlsd2F5JyxcbiAgICB1cGdyYWRlQ29zdDogNzAsXG4gICAgc3ByaXRlS2V5OiAnY2FuYWxfdGlsZScsXG4gIH0sXG4gIHJhaWx3YXk6IHtcbiAgICB0eXBlOiAncmFpbHdheScsXG4gICAgbGFiZWw6ICdJcm9uIFJhaWx3YXknLFxuICAgIHNob3J0RGVzYzogJ1N0ZWFtIHJhaWwgbGluZSBvdmVyIHRoZSBjb3JyaWRvci4gKzE4JSB0b3duIHRleHRpbGUgdHJhbnNwb3J0LCBtaW5vciBjb2FsIHNtb2tlLicsXG4gICAgY29zdDogOTUsXG4gICAgdXBrZWVwOiA0LFxuICAgIHRleHRpbGVPdXRwdXQ6IDAsXG4gICAgam9iczogNixcbiAgICBob3VzaW5nOiAwLFxuICAgIGFpclBvbGx1dGlvbjogMyxcbiAgICB3YXRlclBvbGx1dGlvbjogMCxcbiAgICBzYW5pdGF0aW9uOiAwLFxuICAgIHRyYW5zcG9ydEJvbnVzOiAwLjE4LFxuICAgIHJlcXVpcmVzUml2ZXI6IHRydWUsXG4gICAgc3ByaXRlS2V5OiAncmFpbHdheV90aWxlJyxcbiAgfSxcbiAgdGVuZW1lbnQ6IHtcbiAgICB0eXBlOiAndGVuZW1lbnQnLFxuICAgIGxhYmVsOiAnV29ya2VyIFRlbmVtZW50JyxcbiAgICBzaG9ydERlc2M6ICdIb3VzZXMgMjYgbWlsbCBoYW5kcy4gTmVlZHMgcGFya3MgJiBzYW5pdGF0aW9uIHRvIHByZXZlbnQgdGVuZW1lbnQgZGlzZWFzZS4nLFxuICAgIGNvc3Q6IDM1LFxuICAgIHVwa2VlcDogMixcbiAgICB0ZXh0aWxlT3V0cHV0OiAwLFxuICAgIGpvYnM6IDAsXG4gICAgaG91c2luZzogMjYsXG4gICAgYWlyUG9sbHV0aW9uOiAyLFxuICAgIHdhdGVyUG9sbHV0aW9uOiAzLFxuICAgIHNhbml0YXRpb246IC00LFxuICAgIHRyYW5zcG9ydEJvbnVzOiAwLFxuICAgIGZvcmJpZHNSaXZlcjogdHJ1ZSxcbiAgICBzcHJpdGVLZXk6ICd0ZW5lbWVudCcsXG4gIH0sXG4gIHBhcms6IHtcbiAgICB0eXBlOiAncGFyaycsXG4gICAgbGFiZWw6ICdTYW5pdGF0aW9uIFBhcmsnLFxuICAgIHNob3J0RGVzYzogJ0NsZWFuLXdhdGVyIGZvdW50YWluICYgZ3JlZW4gc3F1YXJlLiBTY3J1YnMgY29hbCBzb290LCBib29zdHMgaGVhbHRoICYgbW9yYWxlLicsXG4gICAgY29zdDogNDUsXG4gICAgdXBrZWVwOiAzLFxuICAgIHRleHRpbGVPdXRwdXQ6IDAsXG4gICAgam9iczogMixcbiAgICBob3VzaW5nOiAwLFxuICAgIGFpclBvbGx1dGlvbjogLTksXG4gICAgd2F0ZXJQb2xsdXRpb246IC02LFxuICAgIHNhbml0YXRpb246IDEyLFxuICAgIHRyYW5zcG9ydEJvbnVzOiAwLFxuICAgIGZvcmJpZHNSaXZlcjogdHJ1ZSxcbiAgICBzcHJpdGVLZXk6ICdzYW5pdGF0aW9uX3BhcmsnLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFJFRk9STVM6IFJlZm9ybUNvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6ICdhcmJpdHJhdGlvbicsXG4gICAgbmFtZTogJ0NvbXB1bHNvcnkgQXJiaXRyYXRpb24nLFxuICAgIGNvc3Q6IDYwLFxuICAgIHJlcGVhdGFibGU6IHRydWUsXG4gICAgZGVzY3JpcHRpb246ICdBcHBvaW50IG11bmljaXBhbCBtZWRpYXRvcnMgdG8gc2V0dGxlIHdhZ2UgZGlzcHV0ZXMgaW1tZWRpYXRlbHkuJyxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnRW5kcyBHZW5lcmFsIFN0cmlrZSBcdTIwMjIgKzI0JSBXb3JrZXIgTW9yYWxlJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncHVibGljX2hlYWx0aF9hY3QnLFxuICAgIG5hbWU6ICdQdWJsaWMgSGVhbHRoIEFjdCcsXG4gICAgY29zdDogOTUsXG4gICAgZGVzY3JpcHRpb246ICdCdWlsZCBtdW5pY2lwYWwgc2V3ZXJzICYgY2xlYW4gd2F0ZXIgbWFpbnMuIFRyaW1zIHByb2ZpdCBtYXJnaW5zIDEyJSBmb3IgMTIgdGlja3MuJyxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnSGFsdmVzIERpc2Vhc2UgcmlzayBcdTIwMjIgKzE1JSBIZWFsdGggXHUyMDIyIFRyaWdnZXJzIENsZWFuIEFpciBTdXJnZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZhY3RvcnlfYWN0JyxcbiAgICBuYW1lOiAnRmFjdG9yeSBBY3QgKDEwLUhyIERheSknLFxuICAgIGNvc3Q6IDExMCxcbiAgICBkZXNjcmlwdGlvbjogJ0VuZCBjaGlsZCBsYWJvciAmIGNhcCBzaGlmdHMuIFRyaW1zIG91dHB1dCAxMiUgZm9yIDEwIHRpY2tzLCB0aGVuIHN0YWJpbGl6ZXMgbGFib3IuJyxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnKzIwJSBNb3JhbGUgXHUyMDIyICsxOCUgTG9uZy1UZXJtIEVmZmljaWVuY3kgXHUyMDIyIEN1dHMgU3RyaWtlIHJpc2snLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzbW9rZV9hYmF0ZW1lbnQnLFxuICAgIG5hbWU6ICdTbW9rZSBBYmF0ZW1lbnQgQWN0JyxcbiAgICBjb3N0OiAxMjUsXG4gICAgZGVzY3JpcHRpb246ICdNYW5kYXRlIGNvbmRlbnNpbmcgZmx1ZXMgb24gYWxsIFdhdHQgU3RlYW0gTWlsbHMgdG8gc2NydWIgY29hbCBzb290LicsXG4gICAgZWZmZWN0U3VtbWFyeTogJy00NSUgU3RlYW0gTWlsbCBQb2xsdXRpb24gXHUyMDIyIFRyaWdnZXJzIENsZWFuIEFpciBTdXJnZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BhdmVkX3dhbGt3YXlzJyxcbiAgICBuYW1lOiAnUGF2ZWQgQnJpY2sgV2Fsa3dheXMnLFxuICAgIGNvc3Q6IDgwLFxuICAgIGRlc2NyaXB0aW9uOiAnUGF2ZSBjaXZpYyBhdmVudWVzIHdpdGggZ2FzbGFtcHMgc28gY2l0aXplbnMgc3Ryb2xsIHNhZmVseSBhY3Jvc3MgdG93bi4nLFxuICAgIGVmZmVjdFN1bW1hcnk6ICcrMTAlIE1vcmFsZSAmIEhlYWx0aCBcdTIwMjIgKzEwJSBUcmFuc3BvcnQgXHUyMDIyIENpdGl6ZW5zIFN0cm9sbCcsXG4gIH0sXG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIFN0YXJ0ZXJQbGFjZW1lbnQge1xuICBjb2w6IG51bWJlcjtcbiAgcm93OiBudW1iZXI7XG4gIGJ1aWxkaW5nOiBCdWlsZGluZ1R5cGU7XG59XG5cbmV4cG9ydCBjb25zdCBTVEFSVEVSX0xBWU9VVDogU3RhcnRlclBsYWNlbWVudFtdID0gW1xuICB7IGNvbDogMiwgcm93OiAyLCBidWlsZGluZzogJ2NvdHRhZ2UnIH0sXG4gIHsgY29sOiA0LCByb3c6IDIsIGJ1aWxkaW5nOiAnd2F0ZXJ3aGVlbCcgfSxcbiAgeyBjb2w6IDYsIHJvdzogMiwgYnVpbGRpbmc6ICdjb3R0YWdlJyB9LFxuICB7IGNvbDogMywgcm93OiAzLCBidWlsZGluZzogJ2NhbmFsJyB9LFxuICB7IGNvbDogNCwgcm93OiAzLCBidWlsZGluZzogJ2NhbmFsJyB9LFxuICB7IGNvbDogNSwgcm93OiAzLCBidWlsZGluZzogJ2NhbmFsJyB9LFxuICB7IGNvbDogMywgcm93OiA0LCBidWlsZGluZzogJ3RlbmVtZW50JyB9LFxuICB7IGNvbDogNiwgcm93OiA0LCBidWlsZGluZzogJ3RlbmVtZW50JyB9LFxuICB7IGNvbDogNSwgcm93OiA1LCBidWlsZGluZzogJ3BhcmsnIH0sXG5dO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBCVUlMRElOR1MsXG4gIEdSSURfQ09MUyxcbiAgR1JJRF9ST1dTLFxuICBPVVRQVVRfR09BTCxcbiAgUkVGT1JNUyxcbiAgUklWRVJfUk9XLFxuICBTVEFSVEVSX0xBWU9VVCxcbiAgU1RBUlRJTkdfVFJFQVNVUlksXG4gIFRJQ0tfSU5URVJWQUxfU0VDLFxufSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQge1xuICBBY3RpdmVDcmlzaXMsXG4gIEJ1aWxkaW5nVHlwZSxcbiAgUmVmb3JtSWQsXG4gIFNjcmVlblN0YXRlLFxuICBUaWxlRGF0YSxcbiAgVG93blNuYXBzaG90LFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICBzdGF0ZUNoYW5nZWQ6IChzbmFwc2hvdDogVG93blNuYXBzaG90KSA9PiB2b2lkO1xuICB0aWxlQ2hhbmdlZDogKHRpbGU6IFRpbGVEYXRhLCBhY3Rpb246ICdidWlsZCcgfCAndXBncmFkZScgfCAnZGVtb2xpc2gnKSA9PiB2b2lkO1xuICB0aWNrQ29tcGxldGU6IChzbmFwc2hvdDogVG93blNuYXBzaG90KSA9PiB2b2lkO1xuICBzZng6IChrZXk6ICdidWlsZCcgfCAndXBncmFkZScgfCAnc3RlYW0nIHwgJ3doaXN0bGUnIHwgJ2NvaW4nIHwgJ3JlZm9ybScgfCAnYWxlcnQnIHwgJ2NsaWNrJykgPT4gdm9pZDtcbiAgdG9hc3Q6IChtZXNzYWdlOiBzdHJpbmcsIGtpbmQ6ICdpbmZvJyB8ICdjcmlzaXMnIHwgJ3N1cmdlJykgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIFRvd25TaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwcml2YXRlIGVuZGxlc3NNb2RlID0gZmFsc2U7XG4gIHByaXZhdGUgb3V0Y29tZTogJ25vbmUnIHwgJ3ZpY3RvcnknIHwgJ2JhbmtydXB0Y3knIHwgJ2VwaWRlbWljJyA9ICdub25lJztcbiAgcHJpdmF0ZSB5ZWFyID0gMTgyMDtcbiAgcHJpdmF0ZSB0aWNrID0gMDtcbiAgcHJpdmF0ZSBzcGVlZDogMCB8IDEgfCAyID0gMTtcbiAgcHJpdmF0ZSBhY2N1bXVsYXRvciA9IDA7XG5cbiAgcHJpdmF0ZSB0cmVhc3VyeSA9IFNUQVJUSU5HX1RSRUFTVVJZO1xuICBwcml2YXRlIG5ldEluY29tZSA9IDA7XG4gIHByaXZhdGUgdGV4dGlsZU91dHB1dCA9IDA7XG4gIHByaXZhdGUgd29ya2ZvcmNlSG91c2VkID0gMDtcbiAgcHJpdmF0ZSB3b3JrZm9yY2VOZWVkZWQgPSAwO1xuICBwcml2YXRlIGFpclF1YWxpdHkgPSA4ODtcbiAgcHJpdmF0ZSBwdWJsaWNIZWFsdGggPSA4NjtcbiAgcHJpdmF0ZSB3b3JrZXJNb3JhbGUgPSA4MjtcbiAgcHJpdmF0ZSB0cmFuc3BvcnRNdWx0aXBsaWVyID0gMTtcbiAgcHJpdmF0ZSBtYXJnaW5UcmltVGlja3MgPSAwO1xuICBwcml2YXRlIHNtb2dDb29sZG93biA9IDA7XG4gIHByaXZhdGUgc3RyaWtlQ29vbGRvd24gPSAwO1xuXG4gIHByaXZhdGUgY3Jpc2VzOiBBY3RpdmVDcmlzaXMgPSB7XG4gICAgc21vZ0JsYWNrb3V0OiBmYWxzZSxcbiAgICBzbW9nVGlja3NMZWZ0OiAwLFxuICAgIHRlbmVtZW50RGlzZWFzZTogZmFsc2UsXG4gICAgZ2VuZXJhbFN0cmlrZTogZmFsc2UsXG4gICAgY2xlYW5BaXJTdXJnZVRpY2tzOiAwLFxuICB9O1xuXG4gIHByaXZhdGUgZW5hY3RlZFJlZm9ybXMgPSBuZXcgU2V0PFJlZm9ybUlkPigpO1xuICBwcml2YXRlIHRpbGVzOiBUaWxlRGF0YVtdID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnJlc2V0V29ybGQoJ3RpdGxlJyk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRXb3JsZChpbml0aWFsU2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICdwbGF5aW5nJyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gaW5pdGlhbFNjcmVlbjtcbiAgICB0aGlzLmVuZGxlc3NNb2RlID0gZmFsc2U7XG4gICAgdGhpcy5vdXRjb21lID0gJ25vbmUnO1xuICAgIHRoaXMueWVhciA9IDE4MjA7XG4gICAgdGhpcy50aWNrID0gMDtcbiAgICB0aGlzLnNwZWVkID0gMTtcbiAgICB0aGlzLmFjY3VtdWxhdG9yID0gMDtcbiAgICB0aGlzLnRyZWFzdXJ5ID0gU1RBUlRJTkdfVFJFQVNVUlk7XG4gICAgdGhpcy5haXJRdWFsaXR5ID0gODg7XG4gICAgdGhpcy5wdWJsaWNIZWFsdGggPSA4NjtcbiAgICB0aGlzLndvcmtlck1vcmFsZSA9IDgyO1xuICAgIHRoaXMubWFyZ2luVHJpbVRpY2tzID0gMDtcbiAgICB0aGlzLnNtb2dDb29sZG93biA9IDQ7XG4gICAgdGhpcy5zdHJpa2VDb29sZG93biA9IDY7XG4gICAgdGhpcy5lbmFjdGVkUmVmb3Jtcy5jbGVhcigpO1xuICAgIHRoaXMuY3Jpc2VzID0ge1xuICAgICAgc21vZ0JsYWNrb3V0OiBmYWxzZSxcbiAgICAgIHNtb2dUaWNrc0xlZnQ6IDAsXG4gICAgICB0ZW5lbWVudERpc2Vhc2U6IGZhbHNlLFxuICAgICAgZ2VuZXJhbFN0cmlrZTogZmFsc2UsXG4gICAgICBjbGVhbkFpclN1cmdlVGlja3M6IDAsXG4gICAgfTtcblxuICAgIHRoaXMudGlsZXMgPSBbXTtcbiAgICBmb3IgKGxldCByb3cgPSAwOyByb3cgPCBHUklEX1JPV1M7IHJvdysrKSB7XG4gICAgICBmb3IgKGxldCBjb2wgPSAwOyBjb2wgPCBHUklEX0NPTFM7IGNvbCsrKSB7XG4gICAgICAgIHRoaXMudGlsZXMucHVzaCh7XG4gICAgICAgICAgY29sLFxuICAgICAgICAgIHJvdyxcbiAgICAgICAgICBpc1JpdmVyOiByb3cgPT09IFJJVkVSX1JPVyxcbiAgICAgICAgICBidWlsZGluZzogJ2VtcHR5JyxcbiAgICAgICAgICBidWlsdFRpY2s6IDAsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgaXRlbSBvZiBTVEFSVEVSX0xBWU9VVCkge1xuICAgICAgY29uc3QgdGlsZSA9IHRoaXMuZ2V0VGlsZShpdGVtLmNvbCwgaXRlbS5yb3cpO1xuICAgICAgaWYgKHRpbGUpIHRpbGUuYnVpbGRpbmcgPSBpdGVtLmJ1aWxkaW5nO1xuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlTWV0cmljcygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLm91dGNvbWUgPSAnbm9uZSc7XG4gICAgdGhpcy5zcGVlZCA9IDE7XG4gICAgdGhpcy5yZWNvbXB1dGVNZXRyaWNzKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGNvbnRpbnVlRW5kbGVzcygpOiB2b2lkIHtcbiAgICB0aGlzLmVuZGxlc3NNb2RlID0gdHJ1ZTtcbiAgICB0aGlzLm91dGNvbWUgPSAnbm9uZSc7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5zcGVlZCA9IDE7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHNldFNwZWVkKHNwZWVkOiAwIHwgMSB8IDIpOiB2b2lkIHtcbiAgICB0aGlzLnNwZWVkID0gc3BlZWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGdldFRpbGUoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogVGlsZURhdGEgfCB1bmRlZmluZWQge1xuICAgIGlmIChjb2wgPCAwIHx8IGNvbCA+PSBHUklEX0NPTFMgfHwgcm93IDwgMCB8fCByb3cgPj0gR1JJRF9ST1dTKSByZXR1cm4gdW5kZWZpbmVkO1xuICAgIHJldHVybiB0aGlzLnRpbGVzW3JvdyAqIEdSSURfQ09MUyArIGNvbF07XG4gIH1cblxuICBwdWJsaWMgaGFzUmVmb3JtKGlkOiBSZWZvcm1JZCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmVuYWN0ZWRSZWZvcm1zLmhhcyhpZCk7XG4gIH1cblxuICBwdWJsaWMgY2FuUGxhY2UoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCB0eXBlOiBCdWlsZGluZ1R5cGUpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgY29uc3QgdGlsZSA9IHRoaXMuZ2V0VGlsZShjb2wsIHJvdyk7XG4gICAgaWYgKCF0aWxlKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ091dCBvZiBib3VuZHMnIH07XG4gICAgaWYgKHRpbGUuYnVpbGRpbmcgIT09ICdlbXB0eScpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTG90IGFscmVhZHkgb2NjdXBpZWQnIH07XG4gICAgY29uc3QgY2ZnID0gQlVJTERJTkdTW3R5cGVdO1xuICAgIGlmIChjZmcucmVxdWlyZXNSaXZlciAmJiAhdGlsZS5pc1JpdmVyKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0NhbmFscyAmIFJhaWx3YXlzIG11c3Qgc2l0IG9uIHRoZSBSaXZlciBDb3JyaWRvciAoUm93IDQpLicgfTtcbiAgICB9XG4gICAgaWYgKGNmZy5mb3JiaWRzUml2ZXIgJiYgdGlsZS5pc1JpdmVyKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ1JpdmVyIENvcnJpZG9yIGlzIHJlc2VydmVkIGZvciBDYW5hbHMgJiBSYWlsd2F5cy4nIH07XG4gICAgfVxuICAgIGlmICh0aGlzLnRyZWFzdXJ5IDwgY2ZnLmNvc3QpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBgTmVlZCBcdTAwQTMke2NmZy5jb3N0fSBpbiBUcmVhc3VyeS5gIH07XG4gICAgfVxuICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gIH1cblxuICBwdWJsaWMgcGxhY2VCdWlsZGluZyhjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIHR5cGU6IEJ1aWxkaW5nVHlwZSk6IHsgb2s6IGJvb2xlYW47IHJlYXNvbj86IHN0cmluZyB9IHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdTdGFydCB0aGUgc3VydmV5IGZpcnN0LicgfTtcbiAgICBjb25zdCBjaGVjayA9IHRoaXMuY2FuUGxhY2UoY29sLCByb3csIHR5cGUpO1xuICAgIGlmICghY2hlY2sub2spIHJldHVybiBjaGVjaztcbiAgICBjb25zdCB0aWxlID0gdGhpcy5nZXRUaWxlKGNvbCwgcm93KSE7XG4gICAgY29uc3QgY2ZnID0gQlVJTERJTkdTW3R5cGVdO1xuICAgIHRoaXMudHJlYXN1cnkgLT0gY2ZnLmNvc3Q7XG4gICAgdGlsZS5idWlsZGluZyA9IHR5cGU7XG4gICAgdGlsZS5idWlsdFRpY2sgPSB0aGlzLnRpY2s7XG5cbiAgICB0aGlzLnJlY29tcHV0ZU1ldHJpY3MoKTtcbiAgICB0aGlzLmVtaXQoJ3RpbGVDaGFuZ2VkJywgdGlsZSwgJ2J1aWxkJyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYnVpbGQnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgfVxuXG4gIHB1YmxpYyBjYW5VcGdyYWRlKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IHsgb2s6IGJvb2xlYW47IHRhcmdldD86IEJ1aWxkaW5nVHlwZTsgY29zdD86IG51bWJlcjsgcmVhc29uPzogc3RyaW5nIH0ge1xuICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdldFRpbGUoY29sLCByb3cpO1xuICAgIGlmICghdGlsZSkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdJbnZhbGlkIHRpbGUnIH07XG4gICAgY29uc3QgY2ZnID0gQlVJTERJTkdTW3RpbGUuYnVpbGRpbmddO1xuICAgIGlmICghY2ZnLnVwZ3JhZGVUbyB8fCBjZmcudXBncmFkZUNvc3QgPT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdNYXhpbXVtIHRpZXIgcmVhY2hlZCcgfTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHJlYXN1cnkgPCBjZmcudXBncmFkZUNvc3QpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgdGFyZ2V0OiBjZmcudXBncmFkZVRvLCBjb3N0OiBjZmcudXBncmFkZUNvc3QsIHJlYXNvbjogYE5lZWQgXHUwMEEzJHtjZmcudXBncmFkZUNvc3R9YCB9O1xuICAgIH1cbiAgICByZXR1cm4geyBvazogdHJ1ZSwgdGFyZ2V0OiBjZmcudXBncmFkZVRvLCBjb3N0OiBjZmcudXBncmFkZUNvc3QgfTtcbiAgfVxuXG4gIHB1YmxpYyB1cGdyYWRlVGlsZShjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnU3RhcnQgdGhlIHN1cnZleSBmaXJzdC4nIH07XG4gICAgY29uc3QgY2hlY2sgPSB0aGlzLmNhblVwZ3JhZGUoY29sLCByb3cpO1xuICAgIGlmICghY2hlY2sub2sgfHwgIWNoZWNrLnRhcmdldCB8fCBjaGVjay5jb3N0ID09PSB1bmRlZmluZWQpIHJldHVybiBjaGVjaztcbiAgICBjb25zdCB0aWxlID0gdGhpcy5nZXRUaWxlKGNvbCwgcm93KSE7XG4gICAgdGhpcy50cmVhc3VyeSAtPSBjaGVjay5jb3N0O1xuICAgIHRpbGUuYnVpbGRpbmcgPSBjaGVjay50YXJnZXQ7XG4gICAgdGlsZS5idWlsdFRpY2sgPSB0aGlzLnRpY2s7XG5cbiAgICB0aGlzLnJlY29tcHV0ZU1ldHJpY3MoKTtcbiAgICB0aGlzLmVtaXQoJ3RpbGVDaGFuZ2VkJywgdGlsZSwgJ3VwZ3JhZGUnKTtcbiAgICBpZiAoY2hlY2sudGFyZ2V0ID09PSAnc3RlYW0nKSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdGVhbScpO1xuICAgIH0gZWxzZSBpZiAoY2hlY2sudGFyZ2V0ID09PSAncmFpbHdheScpIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3doaXN0bGUnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndXBncmFkZScpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgfVxuXG4gIHB1YmxpYyBkZW1vbGlzaFRpbGUoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogeyBvazogYm9vbGVhbjsgcmVhc29uPzogc3RyaW5nIH0ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ1N0YXJ0IHRoZSBzdXJ2ZXkgZmlyc3QuJyB9O1xuICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdldFRpbGUoY29sLCByb3cpO1xuICAgIGlmICghdGlsZSB8fCB0aWxlLmJ1aWxkaW5nID09PSAnZW1wdHknKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0xvdCBpcyBhbHJlYWR5IGVtcHR5LicgfTtcbiAgICBjb25zdCByZWZ1bmQgPSBNYXRoLmZsb29yKEJVSUxESU5HU1t0aWxlLmJ1aWxkaW5nXS5jb3N0ICogMC41KTtcbiAgICB0aGlzLnRyZWFzdXJ5ICs9IHJlZnVuZDtcbiAgICB0aWxlLmJ1aWxkaW5nID0gJ2VtcHR5JztcbiAgICB0aGlzLnJlY29tcHV0ZU1ldHJpY3MoKTtcbiAgICB0aGlzLmVtaXQoJ3RpbGVDaGFuZ2VkJywgdGlsZSwgJ2RlbW9saXNoJyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgfVxuXG4gIHB1YmxpYyBlbmFjdFJlZm9ybShpZDogUmVmb3JtSWQpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTm90IHBsYXlpbmcnIH07XG4gICAgY29uc3QgY2ZnID0gUkVGT1JNUy5maW5kKChyKSA9PiByLmlkID09PSBpZCk7XG4gICAgaWYgKCFjZmcpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnVW5rbm93biByZWZvcm0nIH07XG4gICAgaWYgKCFjZmcucmVwZWF0YWJsZSAmJiB0aGlzLmVuYWN0ZWRSZWZvcm1zLmhhcyhpZCkpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnQWxyZWFkeSBlbmFjdGVkJyB9O1xuICAgIH1cbiAgICBpZiAodGhpcy50cmVhc3VyeSA8IGNmZy5jb3N0KSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogYE5lZWQgXHUwMEEzJHtjZmcuY29zdH1gIH07XG4gICAgfVxuXG4gICAgdGhpcy50cmVhc3VyeSAtPSBjZmcuY29zdDtcblxuICAgIGlmIChpZCA9PT0gJ2FyYml0cmF0aW9uJykge1xuICAgICAgdGhpcy5jcmlzZXMuZ2VuZXJhbFN0cmlrZSA9IGZhbHNlO1xuICAgICAgdGhpcy5zdHJpa2VDb29sZG93biA9IDg7XG4gICAgICB0aGlzLndvcmtlck1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy53b3JrZXJNb3JhbGUgKyAyNCk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0NvbXB1bHNvcnkgQXJiaXRyYXRpb24gc2V0dGxlZCB3YWdlIGRpc3B1dGVzLiBNaWxscyByZXN1bWUhJywgJ3N1cmdlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5hY3RlZFJlZm9ybXMuYWRkKGlkKTtcbiAgICAgIGlmIChpZCA9PT0gJ3B1YmxpY19oZWFsdGhfYWN0Jykge1xuICAgICAgICB0aGlzLnB1YmxpY0hlYWx0aCA9IE1hdGgubWluKDEwMCwgdGhpcy5wdWJsaWNIZWFsdGggKyAxNik7XG4gICAgICAgIHRoaXMuY3Jpc2VzLnRlbmVtZW50RGlzZWFzZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLmNyaXNlcy5jbGVhbkFpclN1cmdlVGlja3MgPSBNYXRoLm1heCh0aGlzLmNyaXNlcy5jbGVhbkFpclN1cmdlVGlja3MsIDE0KTtcbiAgICAgICAgdGhpcy5jcmlzZXMuc21vZ0JsYWNrb3V0ID0gZmFsc2U7XG4gICAgICAgIHRoaXMubWFyZ2luVHJpbVRpY2tzID0gTWF0aC5tYXgodGhpcy5tYXJnaW5UcmltVGlja3MsIDEyKTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdQdWJsaWMgSGVhbHRoIEFjdCBwYXNzZWQhIENsZWFuIEFpciBTdXJnZSAmIHdhdGVyd29ya3MgYWN0aXZlLicsICdzdXJnZScpO1xuICAgICAgfSBlbHNlIGlmIChpZCA9PT0gJ2ZhY3RvcnlfYWN0Jykge1xuICAgICAgICB0aGlzLndvcmtlck1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy53b3JrZXJNb3JhbGUgKyAyMik7XG4gICAgICAgIHRoaXMuY3Jpc2VzLmdlbmVyYWxTdHJpa2UgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zdHJpa2VDb29sZG93biA9IDEwO1xuICAgICAgICB0aGlzLm1hcmdpblRyaW1UaWNrcyA9IE1hdGgubWF4KHRoaXMubWFyZ2luVHJpbVRpY2tzLCAxMCk7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRmFjdG9yeSBBY3QgcGFzc2VkISAxMC1ob3VyIGRheSBzdGFiaWxpemVzIGxvbmctdGVybSBtb3JhbGUuJywgJ3N1cmdlJyk7XG4gICAgICB9IGVsc2UgaWYgKGlkID09PSAnc21va2VfYWJhdGVtZW50Jykge1xuICAgICAgICB0aGlzLmFpclF1YWxpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuYWlyUXVhbGl0eSArIDE4KTtcbiAgICAgICAgdGhpcy5jcmlzZXMuc21vZ0JsYWNrb3V0ID0gZmFsc2U7XG4gICAgICAgIHRoaXMuY3Jpc2VzLmNsZWFuQWlyU3VyZ2VUaWNrcyA9IE1hdGgubWF4KHRoaXMuY3Jpc2VzLmNsZWFuQWlyU3VyZ2VUaWNrcywgMTYpO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1Ntb2tlIEFiYXRlbWVudCBBY3QgZW5hY3RlZCEgQmx1ZSBzdGVhbSByZXBsYWNlcyBjb2FsIHNvb3QuJywgJ3N1cmdlJyk7XG4gICAgICB9IGVsc2UgaWYgKGlkID09PSAncGF2ZWRfd2Fsa3dheXMnKSB7XG4gICAgICAgIHRoaXMucHVibGljSGVhbHRoID0gTWF0aC5taW4oMTAwLCB0aGlzLnB1YmxpY0hlYWx0aCArIDEwKTtcbiAgICAgICAgdGhpcy53b3JrZXJNb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMud29ya2VyTW9yYWxlICsgMTApO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0JyaWNrIFdhbGt3YXlzIHBhdmVkISBDaXRpemVucyBzdHJvbGwgc2FmZWx5IGFjcm9zcyBNYW5jaGVzdGVyLicsICdzdXJnZScpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlTWV0cmljcygpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3JlZm9ybScpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNwZWVkID09PSAwKSByZXR1cm47XG4gICAgdGhpcy5hY2N1bXVsYXRvciArPSBkdFNlY29uZHMgKiB0aGlzLnNwZWVkO1xuICAgIHdoaWxlICh0aGlzLmFjY3VtdWxhdG9yID49IFRJQ0tfSU5URVJWQUxfU0VDKSB7XG4gICAgICB0aGlzLmFjY3VtdWxhdG9yIC09IFRJQ0tfSU5URVJWQUxfU0VDO1xuICAgICAgdGhpcy5hZHZhbmNlVGljaygpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZVRpY2soKTogdm9pZCB7XG4gICAgdGhpcy50aWNrICs9IDE7XG4gICAgaWYgKHRoaXMudGljayAlIDQgPT09IDApIHtcbiAgICAgIHRoaXMueWVhciA9IE1hdGgubWluKDE4OTksIHRoaXMueWVhciArIDEpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm1hcmdpblRyaW1UaWNrcyA+IDApIHRoaXMubWFyZ2luVHJpbVRpY2tzIC09IDE7XG4gICAgaWYgKHRoaXMuc21vZ0Nvb2xkb3duID4gMCkgdGhpcy5zbW9nQ29vbGRvd24gLT0gMTtcbiAgICBpZiAodGhpcy5zdHJpa2VDb29sZG93biA+IDApIHRoaXMuc3RyaWtlQ29vbGRvd24gLT0gMTtcblxuICAgIGlmICh0aGlzLmNyaXNlcy5jbGVhbkFpclN1cmdlVGlja3MgPiAwKSB7XG4gICAgICB0aGlzLmNyaXNlcy5jbGVhbkFpclN1cmdlVGlja3MgLT0gMTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jcmlzZXMuc21vZ0JsYWNrb3V0KSB7XG4gICAgICB0aGlzLmNyaXNlcy5zbW9nVGlja3NMZWZ0IC09IDE7XG4gICAgICBpZiAodGhpcy5jcmlzZXMuc21vZ1RpY2tzTGVmdCA8PSAwIHx8IHRoaXMuYWlyUXVhbGl0eSA+PSA2Mikge1xuICAgICAgICB0aGlzLmNyaXNlcy5zbW9nQmxhY2tvdXQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zbW9nQ29vbGRvd24gPSA3O1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1Ntb2cgQmxhY2tvdXQgaGFzIGxpZnRlZCBvdmVyIHRoZSBtaWxscy4nLCAnaW5mbycpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFnZ3JlZ2F0ZSBwb2xsdXRpb24sIHNhbml0YXRpb24sIGhvdXNpbmcsIGpvYnNcbiAgICBsZXQgdG90YWxBaXJQb2xsID0gMDtcbiAgICBsZXQgdG90YWxXYXRlclBvbGwgPSAwO1xuICAgIGxldCB0b3RhbFNhbml0YXRpb24gPSAwO1xuICAgIGxldCBzdGVhbUNvdW50ID0gMDtcbiAgICBsZXQgcGFya0NvdW50ID0gMDtcbiAgICBsZXQgdGVuZW1lbnRDb3VudCA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy50aWxlcykge1xuICAgICAgaWYgKHQuYnVpbGRpbmcgPT09ICdlbXB0eScpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgY2ZnID0gQlVJTERJTkdTW3QuYnVpbGRpbmddO1xuICAgICAgbGV0IGFpciA9IGNmZy5haXJQb2xsdXRpb247XG4gICAgICBpZiAodC5idWlsZGluZyA9PT0gJ3N0ZWFtJykge1xuICAgICAgICBzdGVhbUNvdW50Kys7XG4gICAgICAgIGlmICh0aGlzLmhhc1JlZm9ybSgnc21va2VfYWJhdGVtZW50JykpIGFpciAqPSAwLjU1O1xuICAgICAgfVxuICAgICAgaWYgKHQuYnVpbGRpbmcgPT09ICdwYXJrJykgcGFya0NvdW50Kys7XG4gICAgICBpZiAodC5idWlsZGluZyA9PT0gJ3RlbmVtZW50JykgdGVuZW1lbnRDb3VudCsrO1xuICAgICAgdG90YWxBaXJQb2xsICs9IGFpcjtcbiAgICAgIHRvdGFsV2F0ZXJQb2xsICs9IGNmZy53YXRlclBvbGx1dGlvbjtcbiAgICAgIHRvdGFsU2FuaXRhdGlvbiArPSBjZmcuc2FuaXRhdGlvbjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5oYXNSZWZvcm0oJ3B1YmxpY19oZWFsdGhfYWN0JykpIHtcbiAgICAgIHRvdGFsU2FuaXRhdGlvbiArPSAxNDtcbiAgICAgIHRvdGFsV2F0ZXJQb2xsICo9IDAuNTU7XG4gICAgfVxuICAgIGlmICh0aGlzLmhhc1JlZm9ybSgncGF2ZWRfd2Fsa3dheXMnKSkge1xuICAgICAgdG90YWxTYW5pdGF0aW9uICs9IDY7XG4gICAgfVxuXG4gICAgLy8gU21vb3RoIHRhcmdldCBjb252ZXJnZW5jZSBmb3IgQWlyIFF1YWxpdHksIFB1YmxpYyBIZWFsdGgsIFdvcmtlciBNb3JhbGVcbiAgICBjb25zdCBzdXJnZUFpckJvb3N0ID0gdGhpcy5jcmlzZXMuY2xlYW5BaXJTdXJnZVRpY2tzID4gMCA/IDE0IDogMDtcbiAgICBjb25zdCB0YXJnZXRBaXIgPSBNYXRoLm1heCg4LCBNYXRoLm1pbigxMDAsIDk2IC0gdG90YWxBaXJQb2xsICogMS40NSArIHN1cmdlQWlyQm9vc3QpKTtcbiAgICB0aGlzLmFpclF1YWxpdHkgPSB0aGlzLmFwcHJvYWNoKHRoaXMuYWlyUXVhbGl0eSwgdGFyZ2V0QWlyLCAzLjgpO1xuXG4gICAgY29uc3QgZGlzZWFzZVBlbmFsdHkgPSB0aGlzLmNyaXNlcy50ZW5lbWVudERpc2Vhc2UgPyAxMiA6IDA7XG4gICAgY29uc3QgdGFyZ2V0SGVhbHRoID0gTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgTWF0aC5taW4oMTAwLCA4MiArIHRvdGFsU2FuaXRhdGlvbiAqIDEuMzUgLSB0b3RhbFdhdGVyUG9sbCAqIDEuMTUgLSAoMTAwIC0gdGhpcy5haXJRdWFsaXR5KSAqIDAuMzUgLSBkaXNlYXNlUGVuYWx0eSlcbiAgICApO1xuICAgIHRoaXMucHVibGljSGVhbHRoID0gdGhpcy5hcHByb2FjaCh0aGlzLnB1YmxpY0hlYWx0aCwgdGFyZ2V0SGVhbHRoLCAzLjIpO1xuXG4gICAgY29uc3QgZmFjdG9yeU1vcmFsZUJvbnVzID0gdGhpcy5oYXNSZWZvcm0oJ2ZhY3RvcnlfYWN0JykgPyAxNiA6IDA7XG4gICAgY29uc3Qgd2Fsa3dheU1vcmFsZUJvbnVzID0gdGhpcy5oYXNSZWZvcm0oJ3BhdmVkX3dhbGt3YXlzJykgPyA4IDogMDtcbiAgICBjb25zdCBzdGVhbUdyaW5kUGVuYWx0eSA9IHRoaXMuaGFzUmVmb3JtKCdmYWN0b3J5X2FjdCcpID8gc3RlYW1Db3VudCAqIDIuNSA6IHN0ZWFtQ291bnQgKiA2LjU7XG4gICAgY29uc3QgaG91c2luZ1Nob3J0YWdlID0gTWF0aC5tYXgoMCwgdGhpcy53b3JrZm9yY2VOZWVkZWQgLSB0aGlzLndvcmtmb3JjZUhvdXNlZCk7XG4gICAgY29uc3QgdGFyZ2V0TW9yYWxlID0gTWF0aC5tYXgoXG4gICAgICAxMCxcbiAgICAgIE1hdGgubWluKFxuICAgICAgICAxMDAsXG4gICAgICAgIDc0ICtcbiAgICAgICAgICBmYWN0b3J5TW9yYWxlQm9udXMgK1xuICAgICAgICAgIHdhbGt3YXlNb3JhbGVCb251cyArXG4gICAgICAgICAgcGFya0NvdW50ICogNCAtXG4gICAgICAgICAgc3RlYW1HcmluZFBlbmFsdHkgLVxuICAgICAgICAgIGhvdXNpbmdTaG9ydGFnZSAqIDAuNDUgLVxuICAgICAgICAgICgxMDAgLSB0aGlzLnB1YmxpY0hlYWx0aCkgKiAwLjMyXG4gICAgICApXG4gICAgKTtcbiAgICB0aGlzLndvcmtlck1vcmFsZSA9IHRoaXMuYXBwcm9hY2godGhpcy53b3JrZXJNb3JhbGUsIHRhcmdldE1vcmFsZSwgMy41KTtcblxuICAgIC8vIENoZWNrIFNtb2cgQmxhY2tvdXQgdHJpZ2dlclxuICAgIGlmICghdGhpcy5jcmlzZXMuc21vZ0JsYWNrb3V0ICYmIHRoaXMuc21vZ0Nvb2xkb3duID09PSAwICYmIHRoaXMuY3Jpc2VzLmNsZWFuQWlyU3VyZ2VUaWNrcyA9PT0gMCAmJiB0aGlzLmFpclF1YWxpdHkgPCA0Mikge1xuICAgICAgdGhpcy5jcmlzZXMuc21vZ0JsYWNrb3V0ID0gdHJ1ZTtcbiAgICAgIHRoaXMuY3Jpc2VzLnNtb2dUaWNrc0xlZnQgPSA2O1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnU01PRyBCTEFDS09VVCEgQ29hbCBzb290IGNob2tlcyB0cmFuc3BvcnQgJiBjdXRzIG1pbGwgb3V0cHV0LicsICdjcmlzaXMnKTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBUZW5lbWVudCBEaXNlYXNlIHRyaWdnZXIgLyByZWNvdmVyeVxuICAgIGNvbnN0IGRpc2Vhc2VUaHJlc2hvbGQgPSB0aGlzLmhhc1JlZm9ybSgncHVibGljX2hlYWx0aF9hY3QnKSA/IDM2IDogNTI7XG4gICAgaWYgKCF0aGlzLmNyaXNlcy50ZW5lbWVudERpc2Vhc2UgJiYgdGVuZW1lbnRDb3VudCA+IDAgJiYgdGhpcy5wdWJsaWNIZWFsdGggPCBkaXNlYXNlVGhyZXNob2xkKSB7XG4gICAgICB0aGlzLmNyaXNlcy50ZW5lbWVudERpc2Vhc2UgPSB0cnVlO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnVEVORU1FTlQgRElTRUFTRSEgUG9vciBzYW5pdGF0aW9uIGxvd2VycyB3b3JrZm9yY2UgZWZmaWNpZW5jeS4nLCAnY3Jpc2lzJyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNyaXNlcy50ZW5lbWVudERpc2Vhc2UgJiYgdGhpcy5wdWJsaWNIZWFsdGggPj0gZGlzZWFzZVRocmVzaG9sZCArIDEwKSB7XG4gICAgICB0aGlzLmNyaXNlcy50ZW5lbWVudERpc2Vhc2UgPSBmYWxzZTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnU2FuaXRhdGlvbiBtZWFzdXJlcyBjb250YWluZWQgdGhlIHRlbmVtZW50IG91dGJyZWFrLicsICdpbmZvJyk7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgR2VuZXJhbCBTdHJpa2UgdHJpZ2dlciAvIHJlY292ZXJ5XG4gICAgY29uc3Qgc3RyaWtlVGhyZXNob2xkID0gdGhpcy5oYXNSZWZvcm0oJ2ZhY3RvcnlfYWN0JykgPyAyNiA6IDQwO1xuICAgIGlmICghdGhpcy5jcmlzZXMuZ2VuZXJhbFN0cmlrZSAmJiB0aGlzLnN0cmlrZUNvb2xkb3duID09PSAwICYmIHRoaXMud29ya2VyTW9yYWxlIDwgc3RyaWtlVGhyZXNob2xkKSB7XG4gICAgICB0aGlzLmNyaXNlcy5nZW5lcmFsU3RyaWtlID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0dFTkVSQUwgU1RSSUtFISBGYWN0b3JpZXMgaGFsdGVkXHUyMDE0ZW5hY3QgQXJiaXRyYXRpb24gb3IgcmFpc2UgbW9yYWxlLicsICdjcmlzaXMnKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuY3Jpc2VzLmdlbmVyYWxTdHJpa2UgJiYgdGhpcy53b3JrZXJNb3JhbGUgPj0gNTggJiYgdGhpcy5haXJRdWFsaXR5ID49IDUyKSB7XG4gICAgICB0aGlzLmNyaXNlcy5nZW5lcmFsU3RyaWtlID0gZmFsc2U7XG4gICAgICB0aGlzLnN0cmlrZUNvb2xkb3duID0gODtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnV29ya2VycyByZXR1cm5lZCB0byB0aGUgbG9vbXMgYXMgY29uZGl0aW9ucyBpbXByb3ZlZC4nLCAnc3VyZ2UnKTtcbiAgICB9XG5cbiAgICAvLyBOYXR1cmFsIENsZWFuIEFpciBTdXJnZSB3aGVuIHRvd24gYmFsYW5jZXMgc3RlYW0gKyBwYXJrcyBjbGVhbmx5XG4gICAgaWYgKHRoaXMuY3Jpc2VzLmNsZWFuQWlyU3VyZ2VUaWNrcyA9PT0gMCAmJiBzdGVhbUNvdW50ID49IDEgJiYgcGFya0NvdW50ID49IDIgJiYgdGhpcy5haXJRdWFsaXR5ID49IDg0ICYmIHRoaXMudGljayAlIDE2ID09PSAwKSB7XG4gICAgICB0aGlzLmNyaXNlcy5jbGVhbkFpclN1cmdlVGlja3MgPSA4O1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdDTEVBTiBBSVIgU1VSR0UhIEJsdWUgc3RlYW0gcmlzZXMgb3ZlciBidXN0bGluZyBicmljayB3YWxrd2F5cy4nLCAnc3VyZ2UnKTtcbiAgICB9XG5cbiAgICAvLyBSZWNvbXB1dGUgb3V0cHV0ICYgbmV0IGluY29tZSwgYXBwbHkgdG8gdHJlYXN1cnlcbiAgICB0aGlzLnJlY29tcHV0ZU1ldHJpY3MoKTtcbiAgICB0aGlzLnRyZWFzdXJ5ID0gTWF0aC5yb3VuZCh0aGlzLnRyZWFzdXJ5ICsgdGhpcy5uZXRJbmNvbWUpO1xuXG4gICAgaWYgKHRoaXMubmV0SW5jb21lID4gMCAmJiB0aGlzLnRpY2sgJSAzID09PSAwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgVmljdG9yeSAvIERlZmVhdFxuICAgIGlmICh0aGlzLnRyZWFzdXJ5IDwgLTUwKSB7XG4gICAgICB0aGlzLm91dGNvbWUgPSAnYmFua3J1cHRjeSc7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5wdWJsaWNIZWFsdGggPD0gMikge1xuICAgICAgdGhpcy5vdXRjb21lID0gJ2VwaWRlbWljJztcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgfSBlbHNlIGlmIChcbiAgICAgICF0aGlzLmVuZGxlc3NNb2RlICYmXG4gICAgICB0aGlzLnRleHRpbGVPdXRwdXQgPj0gT1VUUFVUX0dPQUwgJiZcbiAgICAgIHRoaXMuYWlyUXVhbGl0eSA+PSA0NSAmJlxuICAgICAgdGhpcy5wdWJsaWNIZWFsdGggPj0gNTUgJiZcbiAgICAgICF0aGlzLmNyaXNlcy5nZW5lcmFsU3RyaWtlXG4gICAgKSB7XG4gICAgICB0aGlzLm91dGNvbWUgPSAndmljdG9yeSc7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdyZWZvcm0nKTtcbiAgICB9XG5cbiAgICBjb25zdCBzbmFwID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgIHRoaXMuZW1pdCgndGlja0NvbXBsZXRlJywgc25hcCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCBzbmFwKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwcm9hY2goY3VycmVudDogbnVtYmVyLCB0YXJnZXQ6IG51bWJlciwgbWF4U3RlcDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICBjb25zdCBkaWZmID0gdGFyZ2V0IC0gY3VycmVudDtcbiAgICBpZiAoTWF0aC5hYnMoZGlmZikgPD0gbWF4U3RlcCkgcmV0dXJuIE1hdGgucm91bmQodGFyZ2V0KTtcbiAgICByZXR1cm4gTWF0aC5yb3VuZChjdXJyZW50ICsgTWF0aC5zaWduKGRpZmYpICogbWF4U3RlcCk7XG4gIH1cblxuICBwdWJsaWMgcmVjb21wdXRlTWV0cmljcygpOiB2b2lkIHtcbiAgICBsZXQgcmF3T3V0cHV0ID0gMDtcbiAgICBsZXQgdG90YWxVcGtlZXAgPSAwO1xuICAgIGxldCBqb2JzID0gMDtcbiAgICBsZXQgaG91c2luZyA9IDA7XG4gICAgbGV0IHRyYW5zcG9ydEJvbnVzID0gMDtcblxuICAgIGZvciAoY29uc3QgdCBvZiB0aGlzLnRpbGVzKSB7XG4gICAgICBpZiAodC5idWlsZGluZyA9PT0gJ2VtcHR5JykgY29udGludWU7XG4gICAgICBjb25zdCBjZmcgPSBCVUlMRElOR1NbdC5idWlsZGluZ107XG4gICAgICBsZXQgb3V0ID0gY2ZnLnRleHRpbGVPdXRwdXQ7XG4gICAgICAvLyBSaXZlcnNpZGUgaHlkcm9wb3dlciBib251cyBmb3IgV2F0ZXJ3aGVlbCBNaWxscyBhZGphY2VudCB0byBSaXZlciBSb3dcbiAgICAgIGlmICh0LmJ1aWxkaW5nID09PSAnd2F0ZXJ3aGVlbCcgJiYgTWF0aC5hYnModC5yb3cgLSBSSVZFUl9ST1cpID09PSAxKSB7XG4gICAgICAgIG91dCA9IE1hdGgucm91bmQob3V0ICogMS4xOCk7XG4gICAgICB9XG4gICAgICByYXdPdXRwdXQgKz0gb3V0O1xuICAgICAgdG90YWxVcGtlZXAgKz0gY2ZnLnVwa2VlcDtcbiAgICAgIGpvYnMgKz0gY2ZnLmpvYnM7XG4gICAgICBob3VzaW5nICs9IGNmZy5ob3VzaW5nO1xuICAgICAgdHJhbnNwb3J0Qm9udXMgKz0gY2ZnLnRyYW5zcG9ydEJvbnVzO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmhhc1JlZm9ybSgncGF2ZWRfd2Fsa3dheXMnKSkge1xuICAgICAgdHJhbnNwb3J0Qm9udXMgKz0gMC4xO1xuICAgIH1cblxuICAgIHRoaXMud29ya2ZvcmNlTmVlZGVkID0gam9icztcbiAgICB0aGlzLndvcmtmb3JjZUhvdXNlZCA9IGhvdXNpbmc7XG5cbiAgICBjb25zdCB3b3JrZm9yY2VSYXRpbyA9IGpvYnMgPT09IDAgPyAxIDogTWF0aC5taW4oMSwgaG91c2luZyAvIGpvYnMpO1xuICAgIGNvbnN0IGFjdGl2ZVRyYW5zcG9ydCA9IHRoaXMuY3Jpc2VzLnNtb2dCbGFja291dCA/IDEuMCA6IDEgKyBNYXRoLm1pbigxLjUsIHRyYW5zcG9ydEJvbnVzKTtcbiAgICB0aGlzLnRyYW5zcG9ydE11bHRpcGxpZXIgPSBhY3RpdmVUcmFuc3BvcnQ7XG5cbiAgICBsZXQgZWZmaWNpZW5jeSA9IDAuMzUgKyAwLjY1ICogd29ya2ZvcmNlUmF0aW87XG4gICAgaWYgKHRoaXMuY3Jpc2VzLnRlbmVtZW50RGlzZWFzZSkgZWZmaWNpZW5jeSAqPSAwLjcyO1xuICAgIGlmICh0aGlzLmNyaXNlcy5zbW9nQmxhY2tvdXQpIGVmZmljaWVuY3kgKj0gMC41NTtcbiAgICBpZiAodGhpcy5jcmlzZXMuY2xlYW5BaXJTdXJnZVRpY2tzID4gMCkgZWZmaWNpZW5jeSAqPSAxLjEyO1xuICAgIGlmICh0aGlzLmhhc1JlZm9ybSgnZmFjdG9yeV9hY3QnKSAmJiB0aGlzLm1hcmdpblRyaW1UaWNrcyA9PT0gMCkgZWZmaWNpZW5jeSAqPSAxLjE4O1xuICAgIGlmICh0aGlzLm1hcmdpblRyaW1UaWNrcyA+IDApIGVmZmljaWVuY3kgKj0gMC44ODtcblxuICAgIGlmICh0aGlzLmNyaXNlcy5nZW5lcmFsU3RyaWtlKSB7XG4gICAgICB0aGlzLnRleHRpbGVPdXRwdXQgPSAwO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRleHRpbGVPdXRwdXQgPSBNYXRoLnJvdW5kKHJhd091dHB1dCAqIGFjdGl2ZVRyYW5zcG9ydCAqIGVmZmljaWVuY3kpO1xuICAgIH1cblxuICAgIGNvbnN0IGdyb3NzUmV2ZW51ZSA9IE1hdGgucm91bmQodGhpcy50ZXh0aWxlT3V0cHV0ICogMC40Mik7XG4gICAgdGhpcy5uZXRJbmNvbWUgPSBncm9zc1JldmVudWUgLSB0b3RhbFVwa2VlcDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBUb3duU25hcHNob3Qge1xuICAgIGNvbnN0IHNjb3JlID0gTWF0aC5yb3VuZChcbiAgICAgIHRoaXMudGV4dGlsZU91dHB1dCAqIDIgK1xuICAgICAgICBNYXRoLm1heCgwLCB0aGlzLnRyZWFzdXJ5KSArXG4gICAgICAgICh0aGlzLmFpclF1YWxpdHkgKyB0aGlzLnB1YmxpY0hlYWx0aCArIHRoaXMud29ya2VyTW9yYWxlKSAqIDIgK1xuICAgICAgICB0aGlzLmVuYWN0ZWRSZWZvcm1zLnNpemUgKiAxNTBcbiAgICApO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgZW5kbGVzc01vZGU6IHRoaXMuZW5kbGVzc01vZGUsXG4gICAgICBvdXRjb21lOiB0aGlzLm91dGNvbWUsXG4gICAgICB5ZWFyOiB0aGlzLnllYXIsXG4gICAgICB0aWNrOiB0aGlzLnRpY2ssXG4gICAgICBzcGVlZDogdGhpcy5zcGVlZCxcbiAgICAgIHRyZWFzdXJ5OiB0aGlzLnRyZWFzdXJ5LFxuICAgICAgbmV0SW5jb21lOiB0aGlzLm5ldEluY29tZSxcbiAgICAgIHRleHRpbGVPdXRwdXQ6IHRoaXMudGV4dGlsZU91dHB1dCxcbiAgICAgIG91dHB1dEdvYWw6IE9VVFBVVF9HT0FMLFxuICAgICAgd29ya2ZvcmNlSG91c2VkOiB0aGlzLndvcmtmb3JjZUhvdXNlZCxcbiAgICAgIHdvcmtmb3JjZU5lZWRlZDogdGhpcy53b3JrZm9yY2VOZWVkZWQsXG4gICAgICBhaXJRdWFsaXR5OiB0aGlzLmFpclF1YWxpdHksXG4gICAgICBwdWJsaWNIZWFsdGg6IHRoaXMucHVibGljSGVhbHRoLFxuICAgICAgd29ya2VyTW9yYWxlOiB0aGlzLndvcmtlck1vcmFsZSxcbiAgICAgIHRyYW5zcG9ydE11bHRpcGxpZXI6IHRoaXMudHJhbnNwb3J0TXVsdGlwbGllcixcbiAgICAgIGNyaXNlczogeyAuLi50aGlzLmNyaXNlcyB9LFxuICAgICAgZW5hY3RlZFJlZm9ybXM6IEFycmF5LmZyb20odGhpcy5lbmFjdGVkUmVmb3JtcyksXG4gICAgICBtYXJnaW5UcmltVGlja3M6IHRoaXMubWFyZ2luVHJpbVRpY2tzLFxuICAgICAgc2NvcmUsXG4gICAgICB0aWxlczogdGhpcy50aWxlcy5tYXAoKHQpID0+ICh7IC4uLnQgfSkpLFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBCVUlMRElOR1MsIFJFRk9STVMgfSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFRvd25TY2VuZSB9IGZyb20gJy4vc2NlbmVzL1Rvd25TY2VuZSc7XG5pbXBvcnQgeyBUb3duU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBUaWxlRGF0YSwgVG9vbFR5cGUsIFRvd25TbmFwc2hvdCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBUb3duU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBzY2VuZTogVG93blNjZW5lO1xuICBwcml2YXRlIGF1ZGlvOiBHYW1lQXVkaW87XG5cbiAgcHJpdmF0ZSB0b3BIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWh1ZCcpITtcbiAgcHJpdmF0ZSBib3R0b21Eb2NrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1kb2NrJykhO1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGdhbWVvdmVyT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1vdmVybGF5JykhO1xuICBwcml2YXRlIHJlZm9ybVBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlZm9ybS1wYW5lbCcpITtcbiAgcHJpdmF0ZSByZWZvcm1MaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlZm9ybS1saXN0JykhO1xuICBwcml2YXRlIHJlZm9ybUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlZm9ybS1iYWRnZScpITtcblxuICBwcml2YXRlIGVsWWVhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQteWVhcicpITtcbiAgcHJpdmF0ZSBlbFRyZWFzdXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10cmVhc3VyeScpITtcbiAgcHJpdmF0ZSBlbEluY29tZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtaW5jb21lJykhO1xuICBwcml2YXRlIGVsT3V0cHV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1vdXRwdXQnKSE7XG4gIHByaXZhdGUgZWxXb3JrZXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC13b3JrZXJzJykhO1xuXG4gIHByaXZhdGUgdmFsQWlyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1haXInKSE7XG4gIHByaXZhdGUgYmFyQWlyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1haXInKSE7XG4gIHByaXZhdGUgdmFsSGVhbHRoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1oZWFsdGgnKSE7XG4gIHByaXZhdGUgYmFySGVhbHRoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1oZWFsdGgnKSE7XG4gIHByaXZhdGUgdmFsTW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1tb3JhbGUnKSE7XG4gIHByaXZhdGUgYmFyTW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1tb3JhbGUnKSE7XG5cbiAgcHJpdmF0ZSBldmVudEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1iYW5uZXInKSE7XG4gIHByaXZhdGUgZXZlbnRCYW5uZXJUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lci10ZXh0JykhO1xuICBwcml2YXRlIGJ0blF1aWNrQXJiaXRyYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1xdWljay1hcmJpdHJhdGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGluc3BUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXRpdGxlJykhO1xuICBwcml2YXRlIGluc3BNZXRhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtbWV0YScpITtcbiAgcHJpdmF0ZSBidG5VcGdyYWRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi11cGdyYWRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZDEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLTEnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZDIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLTInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZWZvcm1zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZWZvcm1zJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ2xvc2VSZWZvcm1zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1yZWZvcm1zJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Db250aW51ZUVuZGxlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlLWVuZGxlc3MnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVuZEV5ZWJyb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWV5ZWJyb3cnKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZFN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN1bW1hcnknKSE7XG4gIHByaXZhdGUgZW5kU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXRzJykhO1xuXG4gIHByaXZhdGUgdG9hc3RUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYWN0aXZlVG9hc3Q6IHsgbWVzc2FnZTogc3RyaW5nOyBraW5kOiAnaW5mbycgfCAnY3Jpc2lzJyB8ICdzdXJnZScgfSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGluc3BlY3RlZFRpbGU6IFRpbGVEYXRhIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBUb3duU2ltdWxhdGlvbiwgc2NlbmU6IFRvd25TY2VuZSwgYXVkaW86IEdhbWVBdWRpbykge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc2NlbmUgPSBzY2VuZTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG5cbiAgICB0aGlzLmJpbmRDb250cm9scygpO1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2csIGtpbmQpID0+IHRoaXMuc2hvd1RvYXN0KG1zZywga2luZCkpO1xuICAgIHRoaXMuc2ltLm9uKCdzZngnLCAoa2V5KSA9PiB0aGlzLmF1ZGlvLnBsYXkoa2V5KSk7XG5cbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZENvbnRyb2xzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC42KTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycsIDAuNik7XG4gICAgICB0aGlzLmluc3BlY3RlZFRpbGUgPSBudWxsO1xuICAgICAgdGhpcy5yZWZvcm1QYW5lbC5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgICB0aGlzLnNpbS5yZXNldFdvcmxkKCdwbGF5aW5nJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbnRpbnVlRW5kbGVzcy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snLCAwLjYpO1xuICAgICAgdGhpcy5zaW0uY29udGludWVFbmRsZXNzKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycsIDAuNSk7XG4gICAgICBjb25zdCBjdXIgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLnNwZWVkO1xuICAgICAgdGhpcy5zaW0uc2V0U3BlZWQoY3VyID09PSAwID8gMSA6IDApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZDEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDEpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZDIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDIpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZWZvcm1zLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycsIDAuNSk7XG4gICAgICB0aGlzLnJlZm9ybVBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ29wZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ2xvc2VSZWZvcm1zLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycsIDAuNSk7XG4gICAgICB0aGlzLnJlZm9ybVBhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNVVRFJyA6ICdTRlgnO1xuICAgICAgdGhpcy5idG5NdXRlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIG11dGVkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUXVpY2tBcmJpdHJhdGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5lbmFjdFJlZm9ybSgnYXJiaXRyYXRpb24nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVXBncmFkZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy5pbnNwZWN0ZWRUaWxlKSByZXR1cm47XG4gICAgICB0aGlzLnNpbS51cGdyYWRlVGlsZSh0aGlzLmluc3BlY3RlZFRpbGUuY29sLCB0aGlzLmluc3BlY3RlZFRpbGUucm93KTtcbiAgICB9KTtcblxuICAgIC8vIFRvb2wgcGFsZXR0ZSBidXR0b25zXG4gICAgY29uc3QgdG9vbEJ1dHRvbnMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRvb2wtYnRuJyk7XG4gICAgdG9vbEJ1dHRvbnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycsIDAuNSk7XG4gICAgICAgIGNvbnN0IHRvb2wgPSBidG4uZGF0YXNldC50b29sIGFzIFRvb2xUeXBlO1xuICAgICAgICB0b29sQnV0dG9ucy5mb3JFYWNoKChiKSA9PiBiLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGIgPT09IGJ0bikpO1xuICAgICAgICB0aGlzLnNjZW5lLnNldFRvb2wodG9vbCk7XG4gICAgICAgIHRoaXMudXBkYXRlSW5zcGVjdG9yRm9yVG9vbCh0b29sKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLmdldFNuYXBzaG90KCkuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBjb25zdCBjdXIgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLnNwZWVkO1xuICAgICAgICB0aGlzLnNpbS5zZXRTcGVlZChjdXIgPT09IDAgPyAxIDogMCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMScpIHtcbiAgICAgICAgdGhpcy5zaW0uc2V0U3BlZWQoMSk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMicpIHtcbiAgICAgICAgdGhpcy5zaW0uc2V0U3BlZWQoMik7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdyJykge1xuICAgICAgICB0aGlzLnJlZm9ybVBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ29wZW4nKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBvblRpbGVTZWxlY3RlZCh0aWxlOiBUaWxlRGF0YSB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLmluc3BlY3RlZFRpbGUgPSB0aWxlO1xuICAgIHRoaXMucmVuZGVySW5zcGVjdG9yKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVJbnNwZWN0b3JGb3JUb29sKHRvb2w6IFRvb2xUeXBlKTogdm9pZCB7XG4gICAgaWYgKHRvb2wgPT09ICdpbnNwZWN0Jykge1xuICAgICAgdGhpcy5yZW5kZXJJbnNwZWN0b3IodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuYnRuVXBncmFkZS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIGlmICh0b29sID09PSAnZGVtb2xpc2gnKSB7XG4gICAgICB0aGlzLmluc3BUaXRsZS50ZXh0Q29udGVudCA9ICdDbGVhciBMb3QgKCs1MCUgUmVmdW5kKSc7XG4gICAgICB0aGlzLmluc3BNZXRhLnRleHRDb250ZW50ID0gJ1RhcCBhbnkgc3RydWN0dXJlIHRvIGRlbW9saXNoIGl0IGFuZCByZWNsYWltIGhhbGYgaXRzIGNvc3QuJztcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgY2ZnID0gQlVJTERJTkdTW3Rvb2xdO1xuICAgIHRoaXMuaW5zcFRpdGxlLnRleHRDb250ZW50ID0gYEJ1aWxkICR7Y2ZnLmxhYmVsfSAoXHUwMEEzJHtjZmcuY29zdH0pYDtcbiAgICB0aGlzLmluc3BNZXRhLnRleHRDb250ZW50ID0gY2ZnLnNob3J0RGVzYztcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KG1lc3NhZ2U6IHN0cmluZywga2luZDogJ2luZm8nIHwgJ2NyaXNpcycgfCAnc3VyZ2UnKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVUb2FzdCA9IHsgbWVzc2FnZSwga2luZCB9O1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmFjdGl2ZVRvYXN0ID0gbnVsbDtcbiAgICAgIHRoaXMucmVuZGVyQmFubmVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICAgIH0sIDQyMDApO1xuICAgIHRoaXMucmVuZGVyQmFubmVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXIoc25hcDogVG93blNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gU2NyZWVucyB2aXNpYmlsaXR5XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMuZ2FtZW92ZXJPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAnZ2FtZW92ZXInKTtcbiAgICBjb25zdCBpblBsYXkgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudG9wSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCAhaW5QbGF5KTtcbiAgICB0aGlzLmJvdHRvbURvY2suY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpblBsYXkpO1xuICAgIGlmICghaW5QbGF5KSB0aGlzLnJlZm9ybVBhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcblxuICAgIC8vIEVjb25vbWljIHN0YXRzXG4gICAgdGhpcy5lbFllYXIudGV4dENvbnRlbnQgPSBgWUVBUiAke3NuYXAueWVhcn1gO1xuICAgIHRoaXMuZWxUcmVhc3VyeS50ZXh0Q29udGVudCA9IGBcdTAwQTMke3NuYXAudHJlYXN1cnl9YDtcbiAgICB0aGlzLmVsVHJlYXN1cnkuY2xhc3NOYW1lID0gYHN0YXQtdmFsdWUgJHtzbmFwLnRyZWFzdXJ5IDwgMzAgPyAnbmVnYXRpdmUnIDogJ2dvbGQnfWA7XG5cbiAgICBjb25zdCBzaWduID0gc25hcC5uZXRJbmNvbWUgPj0gMCA/ICcrJyA6ICcnO1xuICAgIHRoaXMuZWxJbmNvbWUudGV4dENvbnRlbnQgPSBgJHtzaWdufVx1MDBBMyR7c25hcC5uZXRJbmNvbWV9YDtcbiAgICB0aGlzLmVsSW5jb21lLmNsYXNzTmFtZSA9IGBzdGF0LXZhbHVlICR7c25hcC5uZXRJbmNvbWUgPj0gMCA/ICdwb3NpdGl2ZScgOiAnbmVnYXRpdmUnfWA7XG5cbiAgICB0aGlzLmVsT3V0cHV0LnRleHRDb250ZW50ID0gc25hcC5lbmRsZXNzTW9kZVxuICAgICAgPyBgJHtzbmFwLnRleHRpbGVPdXRwdXR9IHlkc2BcbiAgICAgIDogYCR7c25hcC50ZXh0aWxlT3V0cHV0fSAvICR7c25hcC5vdXRwdXRHb2FsfWA7XG5cbiAgICB0aGlzLmVsV29ya2Vycy50ZXh0Q29udGVudCA9IGAke3NuYXAud29ya2ZvcmNlSG91c2VkfSAvICR7c25hcC53b3JrZm9yY2VOZWVkZWR9YDtcbiAgICB0aGlzLmVsV29ya2Vycy5jbGFzc05hbWUgPSBgc3RhdC12YWx1ZSAke3NuYXAud29ya2ZvcmNlSG91c2VkIDwgc25hcC53b3JrZm9yY2VOZWVkZWQgPyAnbmVnYXRpdmUnIDogJyd9YDtcblxuICAgIC8vIEdhdWdlc1xuICAgIHRoaXMuc2V0R2F1Z2UodGhpcy52YWxBaXIsIHRoaXMuYmFyQWlyLCBzbmFwLmFpclF1YWxpdHksICcjNjZjN2Y0Jyk7XG4gICAgdGhpcy5zZXRHYXVnZSh0aGlzLnZhbEhlYWx0aCwgdGhpcy5iYXJIZWFsdGgsIHNuYXAucHVibGljSGVhbHRoLCAnIzVkYzI4MycpO1xuICAgIHRoaXMuc2V0R2F1Z2UodGhpcy52YWxNb3JhbGUsIHRoaXMuYmFyTW9yYWxlLCBzbmFwLndvcmtlck1vcmFsZSwgJyNlOGI4NGInKTtcblxuICAgIC8vIFNwZWVkIGJ1dHRvbnNcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAuc3BlZWQgPT09IDApO1xuICAgIHRoaXMuYnRuU3BlZWQxLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAuc3BlZWQgPT09IDEpO1xuICAgIHRoaXMuYnRuU3BlZWQyLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAuc3BlZWQgPT09IDIpO1xuXG4gICAgLy8gTXV0ZSBsYWJlbCBzeW5jXG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNVVRFJyA6ICdTRlgnO1xuICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBtdXRlZCk7XG5cbiAgICB0aGlzLnJlbmRlckJhbm5lcihzbmFwKTtcbiAgICB0aGlzLnJlbmRlclJlZm9ybXMoc25hcCk7XG4gICAgdGhpcy5yZW5kZXJJbnNwZWN0b3Ioc25hcCk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVuZGVyR2FtZU92ZXIoc25hcCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXRHYXVnZSh2YWxFbDogSFRNTEVsZW1lbnQsIGJhckVsOiBIVE1MRWxlbWVudCwgdmFsdWU6IG51bWJlciwgYmFzZUNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB2ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKHZhbHVlKSkpO1xuICAgIHZhbEVsLnRleHRDb250ZW50ID0gYCR7dn0lYDtcbiAgICBiYXJFbC5zdHlsZS53aWR0aCA9IGAke3Z9JWA7XG4gICAgYmFyRWwuc3R5bGUuYmFja2dyb3VuZENvbG9yID0gdiA8IDQwID8gJyNlMjU1NGMnIDogdiA8IDYwID8gJyNlOGI4NGInIDogYmFzZUNvbG9yO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJCYW5uZXIoc25hcDogVG93blNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKHNuYXAuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuYnRuUXVpY2tBcmJpdHJhdGUuc3R5bGUuZGlzcGxheSA9ICdub25lJztcblxuICAgIGlmIChzbmFwLmNyaXNlcy5nZW5lcmFsU3RyaWtlKSB7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTmFtZSA9ICd2aXNpYmxlIGNyaXNpcyc7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyVGV4dC50ZXh0Q29udGVudCA9ICdHRU5FUkFMIFNUUklLRSBcdTIwMTQgTWlsbHMgaGFsdGVkIHVudGlsIEFyYml0cmF0aW9uIG9yIE1vcmFsZSBcdTIyNjUgNTglJztcbiAgICAgIHRoaXMuYnRuUXVpY2tBcmJpdHJhdGUuc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUtZmxleCc7XG4gICAgICB0aGlzLmJ0blF1aWNrQXJiaXRyYXRlLmRpc2FibGVkID0gc25hcC50cmVhc3VyeSA8IDYwO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzbmFwLmNyaXNlcy5zbW9nQmxhY2tvdXQpIHtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NOYW1lID0gJ3Zpc2libGUgY3Jpc2lzJztcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXJUZXh0LnRleHRDb250ZW50ID0gYFNNT0cgQkxBQ0tPVVQgXHUyMDE0IFRyYW5zcG9ydCBzdGFsbGVkICYgb3V0cHV0IC00NSUgKCR7c25hcC5jcmlzZXMuc21vZ1RpY2tzTGVmdH0gdGlja3MpYDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc25hcC5jcmlzZXMudGVuZW1lbnREaXNlYXNlKSB7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTmFtZSA9ICd2aXNpYmxlIGNyaXNpcyc7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyVGV4dC50ZXh0Q29udGVudCA9ICdURU5FTUVOVCBESVNFQVNFIFx1MjAxNCBCdWlsZCBTYW5pdGF0aW9uIFBhcmtzIG9yIHBhc3MgUHVibGljIEhlYWx0aCBBY3QnO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzbmFwLmNyaXNlcy5jbGVhbkFpclN1cmdlVGlja3MgPiAwKSB7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTmFtZSA9ICd2aXNpYmxlIHN1cmdlJztcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXJUZXh0LnRleHRDb250ZW50ID0gYENMRUFOIEFJUiBTVVJHRSBcdTIwMTQgQmx1ZSBzdGVhbSBwbHVtZXMgJiArMTIlIG91dHB1dCAoJHtzbmFwLmNyaXNlcy5jbGVhbkFpclN1cmdlVGlja3N9IHRpY2tzKWA7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYWN0aXZlVG9hc3QpIHtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NOYW1lID0gYHZpc2libGUgJHt0aGlzLmFjdGl2ZVRvYXN0LmtpbmQgPT09ICdpbmZvJyA/ICcnIDogdGhpcy5hY3RpdmVUb2FzdC5raW5kfWA7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyVGV4dC50ZXh0Q29udGVudCA9IHRoaXMuYWN0aXZlVG9hc3QubWVzc2FnZTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUmVmb3JtcyhzbmFwOiBUb3duU25hcHNob3QpOiB2b2lkIHtcbiAgICBsZXQgYW55QWZmb3JkYWJsZSA9IGZhbHNlO1xuICAgIHRoaXMucmVmb3JtTGlzdC5pbm5lckhUTUwgPSAnJztcblxuICAgIGZvciAoY29uc3QgciBvZiBSRUZPUk1TKSB7XG4gICAgICBjb25zdCBlbmFjdGVkID0gIXIucmVwZWF0YWJsZSAmJiBzbmFwLmVuYWN0ZWRSZWZvcm1zLmluY2x1ZGVzKHIuaWQpO1xuICAgICAgY29uc3QgY2FuQWZmb3JkID0gc25hcC50cmVhc3VyeSA+PSByLmNvc3Q7XG4gICAgICBpZiAoIWVuYWN0ZWQgJiYgY2FuQWZmb3JkICYmIChyLmlkICE9PSAnYXJiaXRyYXRpb24nIHx8IHNuYXAuY3Jpc2VzLmdlbmVyYWxTdHJpa2UgfHwgc25hcC53b3JrZXJNb3JhbGUgPCA2NSkpIHtcbiAgICAgICAgYW55QWZmb3JkYWJsZSA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gYHJlZm9ybS1jYXJkJHtlbmFjdGVkID8gJyBlbmFjdGVkJyA6ICcnfWA7XG5cbiAgICAgIGNvbnN0IHRvcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgdG9wLmNsYXNzTmFtZSA9ICdyZWZvcm0tdG9wJztcblxuICAgICAgY29uc3QgbmFtZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIG5hbWUuY2xhc3NOYW1lID0gJ3JlZm9ybS1uYW1lJztcbiAgICAgIG5hbWUudGV4dENvbnRlbnQgPSByLm5hbWU7XG5cbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGVuYWN0ZWQgPyAnYnJhc3MtYnRuJyA6ICdicmFzcy1idG4gcHJpbWFyeSc7XG4gICAgICBidG4uc3R5bGUubWluSGVpZ2h0ID0gJzMwcHgnO1xuICAgICAgYnRuLnN0eWxlLnBhZGRpbmcgPSAnM3B4IDEwcHgnO1xuICAgICAgYnRuLnN0eWxlLmZvbnRTaXplID0gJzEycHgnO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gZW5hY3RlZCA/ICdFbmFjdGVkJyA6IGBcdTAwQTMke3IuY29zdH1gO1xuICAgICAgYnRuLmRpc2FibGVkID0gZW5hY3RlZCB8fCAhY2FuQWZmb3JkO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5lbmFjdFJlZm9ybShyLmlkKTtcbiAgICAgIH0pO1xuXG4gICAgICB0b3AuYXBwZW5kKG5hbWUsIGJ0bik7XG5cbiAgICAgIGNvbnN0IGRlc2MgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGRlc2MuY2xhc3NOYW1lID0gJ3JlZm9ybS1kZXNjJztcbiAgICAgIGRlc2MudGV4dENvbnRlbnQgPSBgJHtyLmRlc2NyaXB0aW9ufSAoJHtyLmVmZmVjdFN1bW1hcnl9KWA7XG5cbiAgICAgIGNhcmQuYXBwZW5kKHRvcCwgZGVzYyk7XG4gICAgICB0aGlzLnJlZm9ybUxpc3QuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWZvcm1CYWRnZS5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgYW55QWZmb3JkYWJsZSB8fCBzbmFwLmNyaXNlcy5nZW5lcmFsU3RyaWtlKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySW5zcGVjdG9yKHNuYXA6IFRvd25TbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5pbnNwZWN0ZWRUaWxlKSB7XG4gICAgICB0aGlzLmJ0blVwZ3JhZGUuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgZnJlc2ggPSBzbmFwLnRpbGVzLmZpbmQoXG4gICAgICAodCkgPT4gdC5jb2wgPT09IHRoaXMuaW5zcGVjdGVkVGlsZSEuY29sICYmIHQucm93ID09PSB0aGlzLmluc3BlY3RlZFRpbGUhLnJvd1xuICAgICk7XG4gICAgaWYgKCFmcmVzaCkgcmV0dXJuO1xuICAgIHRoaXMuaW5zcGVjdGVkVGlsZSA9IGZyZXNoO1xuXG4gICAgY29uc3QgY2ZnID0gQlVJTERJTkdTW2ZyZXNoLmJ1aWxkaW5nXTtcbiAgICBjb25zdCBjb2xDaGFyID0gJ0FCQ0RFRkdISUonW2ZyZXNoLmNvbF07XG4gICAgY29uc3QgY29vcmRMYWJlbCA9IGAke2NvbENoYXJ9JHtmcmVzaC5yb3cgKyAxfWA7XG5cbiAgICBpZiAoZnJlc2guYnVpbGRpbmcgPT09ICdlbXB0eScpIHtcbiAgICAgIHRoaXMuaW5zcFRpdGxlLnRleHRDb250ZW50ID0gYCR7ZnJlc2guaXNSaXZlciA/ICdSaXZlciBJcndlbGwnIDogJ1N1cnZleWVkIExvdCd9ICgke2Nvb3JkTGFiZWx9KWA7XG4gICAgICB0aGlzLmluc3BNZXRhLnRleHRDb250ZW50ID0gZnJlc2guaXNSaXZlclxuICAgICAgICA/ICdTZWxlY3QgQ2FuYWwgKFx1MDBBMzI1KSB0byBidWlsZCB0cmFuc3BvcnQgYWxvbmcgdGhlIHJpdmVyLCB0aGVuIHVwZ3JhZGUgdG8gUmFpbHdheS4nXG4gICAgICAgIDogJ1NlbGVjdCBMb29tLCBUZW5lbWVudCwgb3IgUGFyayBiZWxvdyB0byBkZXZlbG9wIHRoaXMgcGxvdC4nO1xuICAgICAgdGhpcy5idG5VcGdyYWRlLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5pbnNwVGl0bGUudGV4dENvbnRlbnQgPSBgJHtjZmcubGFiZWx9ICgke2Nvb3JkTGFiZWx9KWA7XG4gICAgY29uc3QgcGFydHM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKGNmZy50ZXh0aWxlT3V0cHV0ID4gMCkgcGFydHMucHVzaChgT3V0cHV0OiAke2NmZy50ZXh0aWxlT3V0cHV0fWApO1xuICAgIGlmIChjZmcuaG91c2luZyA+IDApIHBhcnRzLnB1c2goYEhvdXNpbmc6ICske2NmZy5ob3VzaW5nfWApO1xuICAgIGlmIChjZmcuam9icyA+IDApIHBhcnRzLnB1c2goYEpvYnM6ICR7Y2ZnLmpvYnN9YCk7XG4gICAgaWYgKGNmZy50cmFuc3BvcnRCb251cyA+IDApIHBhcnRzLnB1c2goYFRyYW5zcG9ydDogKyR7TWF0aC5yb3VuZChjZmcudHJhbnNwb3J0Qm9udXMgKiAxMDApfSVgKTtcbiAgICBpZiAoY2ZnLmFpclBvbGx1dGlvbiA+IDApIHBhcnRzLnB1c2goYFNvb3Q6ICske2NmZy5haXJQb2xsdXRpb259YCk7XG4gICAgaWYgKGNmZy5haXJQb2xsdXRpb24gPCAwKSBwYXJ0cy5wdXNoKGBBaXIgU2NydWI6ICske01hdGguYWJzKGNmZy5haXJQb2xsdXRpb24pfWApO1xuICAgIHRoaXMuaW5zcE1ldGEudGV4dENvbnRlbnQgPSBwYXJ0cy5qb2luKCcgXHUyMDIyICcpIHx8IGNmZy5zaG9ydERlc2M7XG5cbiAgICBpZiAoY2ZnLnVwZ3JhZGVUbyAmJiBjZmcudXBncmFkZUNvc3QgIT09IHVuZGVmaW5lZCkge1xuICAgICAgY29uc3QgdGFyZ2V0Q2ZnID0gQlVJTERJTkdTW2NmZy51cGdyYWRlVG9dO1xuICAgICAgdGhpcy5idG5VcGdyYWRlLnN0eWxlLmRpc3BsYXkgPSAnaW5saW5lLWZsZXgnO1xuICAgICAgdGhpcy5idG5VcGdyYWRlLnRleHRDb250ZW50ID0gYFx1MjE5MiAke3RhcmdldENmZy5sYWJlbH0gKFx1MDBBMyR7Y2ZnLnVwZ3JhZGVDb3N0fSlgO1xuICAgICAgdGhpcy5idG5VcGdyYWRlLmRpc2FibGVkID0gc25hcC50cmVhc3VyeSA8IGNmZy51cGdyYWRlQ29zdDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5idG5VcGdyYWRlLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHYW1lT3ZlcihzbmFwOiBUb3duU25hcHNob3QpOiB2b2lkIHtcbiAgICBpZiAoc25hcC5vdXRjb21lID09PSAndmljdG9yeScpIHtcbiAgICAgIHRoaXMuZW5kRXllYnJvdy50ZXh0Q29udGVudCA9ICdSb3lhbCBDaGFydGVyIEF3YXJkZWQnO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdNYW5jaGVzdGVyIEZsb3VyaXNoZXMnO1xuICAgICAgdGhpcy5lbmRTdW1tYXJ5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ1lvdXIgdG93biBhY2hpZXZlZCBpbmR1c3RyaWFsIHNjYWxlIHdoaWxlIHByZXNlcnZpbmcgY2xlYW4gYWlyLCBwdWJsaWMgaGVhbHRoLCBhbmQgbGFib3Igc3RhYmlsaXR5Lic7XG4gICAgICB0aGlzLmJ0bkNvbnRpbnVlRW5kbGVzcy5zdHlsZS5kaXNwbGF5ID0gJ2lubGluZS1mbGV4JztcbiAgICB9IGVsc2UgaWYgKHNuYXAub3V0Y29tZSA9PT0gJ2JhbmtydXB0Y3knKSB7XG4gICAgICB0aGlzLmVuZEV5ZWJyb3cudGV4dENvbnRlbnQgPSAnTXVuaWNpcGFsIEluc29sdmVuY3knO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdUcmVhc3VyeSBDb2xsYXBzZWQnO1xuICAgICAgdGhpcy5lbmRTdW1tYXJ5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ0RlYnQgb3ZlcndoZWxtZWQgdGhlIHRvd24gY291bmNpbC4gQmFsYW5jZSBtaWxsIHVwZ3JhZGVzIGFuZCB0cmFuc3BvcnQgaW5jb21lIGJlZm9yZSBwYXNzaW5nIGNvc3RseSBhY3RzLic7XG4gICAgICB0aGlzLmJ0bkNvbnRpbnVlRW5kbGVzcy5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZEV5ZWJyb3cudGV4dENvbnRlbnQgPSAnUHVibGljIEhlYWx0aCBDcmlzaXMnO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdFcGlkZW1pYyBIYWx0ZWQgVG93bic7XG4gICAgICB0aGlzLmVuZFN1bW1hcnkudGV4dENvbnRlbnQgPVxuICAgICAgICAnVW5jaGVja2VkIHRlbmVtZW50IGNyb3dkaW5nIGFuZCBjb2FsIHBvbGx1dGlvbiBjb2xsYXBzZWQgcHVibGljIGhlYWx0aC4gQnVpbGQgU2FuaXRhdGlvbiBQYXJrcyBhbmQgcGFzcyB0aGUgUHVibGljIEhlYWx0aCBBY3QgZWFybGllci4nO1xuICAgICAgdGhpcy5idG5Db250aW51ZUVuZGxlc3Muc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB9XG5cbiAgICB0aGlzLmVuZFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXY+PHN0cm9uZz5GaW5hbCBZZWFyOjwvc3Ryb25nPiAke3NuYXAueWVhcn0gJm5ic3A7fCZuYnNwOyA8c3Ryb25nPlNjb3JlOjwvc3Ryb25nPiAke3NuYXAuc2NvcmV9PC9kaXY+XG4gICAgICA8ZGl2PjxzdHJvbmc+VGV4dGlsZSBPdXRwdXQ6PC9zdHJvbmc+ICR7c25hcC50ZXh0aWxlT3V0cHV0fSB5ZHMgJm5ic3A7fCZuYnNwOyA8c3Ryb25nPlRyZWFzdXJ5Ojwvc3Ryb25nPiBcdTAwQTMke3NuYXAudHJlYXN1cnl9PC9kaXY+XG4gICAgICA8ZGl2PjxzdHJvbmc+QWlyIFF1YWxpdHk6PC9zdHJvbmc+ICR7c25hcC5haXJRdWFsaXR5fSUgJm5ic3A7fCZuYnNwOyA8c3Ryb25nPlB1YmxpYyBIZWFsdGg6PC9zdHJvbmc+ICR7c25hcC5wdWJsaWNIZWFsdGh9JSAmbmJzcDt8Jm5ic3A7IDxzdHJvbmc+TW9yYWxlOjwvc3Ryb25nPiAke3NuYXAud29ya2VyTW9yYWxlfSU8L2Rpdj5cbiAgICAgIDxkaXY+PHN0cm9uZz5SZWZvcm1zIEVuYWN0ZWQ6PC9zdHJvbmc+ICR7c25hcC5lbmFjdGVkUmVmb3Jtcy5sZW5ndGh9IC8gNCBBY3RzPC9kaXY+XG4gICAgYDtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1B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TztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsT0FBTyxPQUFPO0FBQUEsTUFDZCxRQUFRLE9BQU87QUFBQSxNQUNmLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxXQUFXO0FBQUEsUUFDVCxVQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFNBQVM7QUFBQSxJQUNuQixDQUFDO0FBR0QsU0FBSyxRQUFRLGlCQUFpQixvQkFBb0IsQ0FBQyxNQUFNO0FBQ3ZELFFBQUUsZUFBZTtBQUFBLElBQ25CLENBQUM7QUFHRCxVQUFNLGtCQUFrQixNQUFNO0FBQzVCLFlBQU0sT0FBTyxJQUFJLFlBQVk7QUFDN0IsYUFBTyxPQUFPO0FBQUEsUUFDWixPQUFPO0FBQUEsVUFDTCxRQUFRLEtBQUs7QUFBQSxVQUNiLE9BQU8sS0FBSztBQUFBLFVBQ1osT0FBTyxLQUFLO0FBQUEsVUFDWixVQUFVLEtBQUs7QUFBQSxVQUNmLGVBQWUsS0FBSztBQUFBLFVBQ3BCLFlBQVksS0FBSztBQUFBLFVBQ2pCLGNBQWMsS0FBSztBQUFBLFVBQ25CLGNBQWMsS0FBSztBQUFBLFVBQ25CLE1BQU0sS0FBSztBQUFBLFVBQ1gsUUFBUSxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxRQUN2QjtBQUFBLFFBQ0EsSUFBSSxTQUFpQjtBQUNuQixnQkFBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLEdBQUcsQ0FBQztBQUNsRCxnQkFBTSxLQUFLLFVBQVU7QUFDckIsbUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGdCQUFJLEtBQUssRUFBRTtBQUFBLFVBQ2I7QUFDQSwwQkFBZ0I7QUFBQSxRQUNsQjtBQUFBLFFBQ0EsUUFBUTtBQUNOLGNBQUksU0FBUyxDQUFDO0FBQUEsUUFDaEI7QUFBQSxRQUNBLFNBQVM7QUFDUCxjQUFJLFNBQVMsQ0FBQztBQUFBLFFBQ2hCO0FBQUEsUUFDQSxRQUFRO0FBQ04sZ0JBQU0sa0JBQWtCO0FBQ3hCLGNBQUksVUFBVTtBQUFBLFFBQ2hCO0FBQUEsUUFDQSxVQUFVO0FBQ1IsY0FBSSxXQUFXLFNBQVM7QUFBQSxRQUMxQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsUUFBSSxHQUFHLGdCQUFnQixlQUFlO0FBQ3RDLG9CQUFnQjtBQUFBLEVBQ2xCO0FBRUEsT0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
