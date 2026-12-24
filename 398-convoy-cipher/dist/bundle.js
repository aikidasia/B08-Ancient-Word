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

  // ../tmp/pf-build-phaser-shim-q6DHHZ/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-q6DHHZ/phaser-global-shim.cjs"(exports, module) {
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
        muteStorageKey: "convoy_cipher_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async initAndUnlock() {
      await this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load({
          bgm: "assets/audio/ops_room_bgm.mp3",
          wood_clack: "assets/audio/wood_clack.wav",
          cipher_click: "assets/audio/cipher_click.wav",
          radar_ping: "assets/audio/radar_ping.wav",
          paper_rustle: "assets/audio/paper_rustle.wav",
          alert_chime: "assets/audio/alert_chime.wav",
          convoy_arrive: "assets/audio/convoy_arrive.wav",
          torpedo_hit: "assets/audio/torpedo_hit.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 700 });
      }
    }
    playSfx(key, opts) {
      if (!this.loaded) return;
      this.audio.playSfx(key, {
        volume: opts?.volume ?? 0.7,
        jitter: opts?.jitter ?? 0.06
      });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/PlottingTableScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data.ts
  var MONTHS = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC"
  ];
  var START_YEAR = 1941;
  var START_MONTH_OFFSET = 4;
  var TOTAL_CAMPAIGN_MONTHS = 48;
  var SECONDS_PER_MONTH = 4.2;
  var PORTS = {
    HAL: {
      id: "HAL",
      name: "Halifax Assembly",
      shortLabel: "HALIFAX",
      pos: { x: 0.22, y: 0.56 },
      kind: "source"
    },
    NYC: {
      id: "NYC",
      name: "New York Yard",
      shortLabel: "NEW YORK",
      pos: { x: 0.13, y: 0.71 },
      kind: "source"
    },
    UK: {
      id: "UK",
      name: "Liverpool (Britain)",
      shortLabel: "BRITAIN",
      pos: { x: 0.8, y: 0.35 },
      kind: "theater",
      theaterId: "UK"
    },
    EUR: {
      id: "EUR",
      name: "Normandy (Europe)",
      shortLabel: "EUROPE",
      pos: { x: 0.83, y: 0.47 },
      kind: "theater",
      theaterId: "EUR"
    },
    MED: {
      id: "MED",
      name: "Gibraltar (Med)",
      shortLabel: "MEDITERRANEAN",
      pos: { x: 0.79, y: 0.77 },
      kind: "theater",
      theaterId: "MED"
    },
    PAC: {
      id: "PAC",
      name: "Panama / Pacific",
      shortLabel: "PACIFIC CANAL",
      pos: { x: 0.12, y: 0.89 },
      kind: "theater",
      theaterId: "PAC"
    }
  };
  var LANE_WAYPOINTS = {
    NORTH: [
      { x: 0.22, y: 0.56 },
      { x: 0.36, y: 0.39 },
      { x: 0.53, y: 0.28 },
      { x: 0.69, y: 0.27 }
    ],
    CENTER: [
      { x: 0.22, y: 0.56 },
      { x: 0.38, y: 0.51 },
      { x: 0.53, y: 0.47 },
      { x: 0.68, y: 0.43 }
    ],
    SOUTH: [
      { x: 0.13, y: 0.71 },
      { x: 0.32, y: 0.72 },
      { x: 0.5, y: 0.7 },
      { x: 0.66, y: 0.73 }
    ],
    PACIFIC: [
      { x: 0.13, y: 0.71 },
      { x: 0.17, y: 0.8 },
      { x: 0.12, y: 0.89 }
    ]
  };
  function buildRouteWaypoints(theater, lane) {
    if (theater === "PAC") {
      return LANE_WAYPOINTS.PACIFIC.map((p) => ({ ...p }));
    }
    const effectiveLane = lane === "PACIFIC" ? "CENTER" : lane;
    const base = LANE_WAYPOINTS[effectiveLane].map((p) => ({ ...p }));
    const dest = PORTS[theater].pos;
    if (effectiveLane === "NORTH" && theater === "MED") {
      base.push({ x: 0.72, y: 0.55 });
    } else if (effectiveLane === "SOUTH" && (theater === "UK" || theater === "EUR")) {
      base.push({ x: 0.73, y: 0.54 });
    }
    base.push({ ...dest });
    return base;
  }
  var WAR_PHASES = [
    {
      index: 0,
      startMonth: 0,
      name: "PHASE I: ATLANTIC LIFELINE",
      wolfpackCap: 3,
      wolfpackSpawnSec: 17
    },
    {
      index: 1,
      startMonth: 12,
      // May 1942
      name: "PHASE II: TORCH & DRUMBEAT",
      wolfpackCap: 4,
      wolfpackSpawnSec: 14
    },
    {
      index: 2,
      startMonth: 26,
      // Jul 1943
      name: "PHASE III: OVERLORD BUILDUP",
      wolfpackCap: 5,
      wolfpackSpawnSec: 12
    },
    {
      index: 3,
      startMonth: 38,
      // Jul 1944
      name: "PHASE IV: FINAL VICTORY PUSH",
      wolfpackCap: 4,
      wolfpackSpawnSec: 13
    }
  ];
  var RATION_EFFECTS = {
    LIGHT: { label: "+Morale / -20% Output", outputMult: 0.8, moralePerSec: 0.65 },
    STANDARD: { label: "Balanced Output", outputMult: 1, moralePerSec: 0.1 },
    STRICT: { label: "+25% Output / -Morale", outputMult: 1.25, moralePerSec: -0.45 },
    TOTAL_WAR: { label: "+55% Output / --Morale", outputMult: 1.55, moralePerSec: -1.1 }
  };
  var WOLFPACK_NAMES = [
    "HECHT",
    "WEST",
    "STIER",
    "PANTHER",
    "VORWARTS",
    "DRAUFGANGER",
    "SEERAUBER",
    "NEBEL",
    "EISBAR",
    "DELPHIN"
  ];
  var INTERCEPT_SNIPPETS = {
    NORTH: [
      "ENIGMA TRITON // GRID AK-41 // PACK FORMING SOUTH OF ICELAND",
      "ENIGMA SHARK // NORTHERN APPROACHES // 5 BOATS ON PATROL"
    ],
    CENTER: [
      "ENIGMA SHARK // GRID BD-28 // MID-ATLANTIC GAP PATROL LINE",
      "ENIGMA TRITON // CENTRAL LANE // WOLFPACK CLOSING ON GAP"
    ],
    SOUTH: [
      "ENIGMA HYDRA // AZORES SECTOR // INTERCEPTING GIBRALTAR LANE",
      "ENIGMA SHARK // SOUTHERN CORRIDOR // SURFACE REFUELING"
    ],
    PACIFIC: [
      "MAGIC SIGNAL // COASTAL APPROACH // RAIDER NEAR CANAL ROUTE",
      "ENIGMA DRUMBEAT // WESTERN SEABOARD // SUBMARINE SIGHTED"
    ]
  };
  var QUOTA_TEMPLATES = [
    {
      theater: "UK",
      operationName: "Atlantic Lifeline (Britain)",
      minPhase: 0,
      supplies: 80,
      landing: 0,
      durationSec: 46
    },
    {
      theater: "PAC",
      operationName: "Pacific Coral Buildup",
      minPhase: 0,
      supplies: 40,
      landing: 1,
      durationSec: 52
    },
    {
      theater: "MED",
      operationName: "Operation Torch (Med)",
      minPhase: 1,
      supplies: 80,
      landing: 2,
      durationSec: 54
    },
    {
      theater: "UK",
      operationName: "Bomber Command Stockpile",
      minPhase: 1,
      supplies: 120,
      landing: 0,
      durationSec: 50
    },
    {
      theater: "PAC",
      operationName: "Island-Hopping Assault",
      minPhase: 1,
      supplies: 60,
      landing: 2,
      durationSec: 54
    },
    {
      theater: "EUR",
      operationName: "Operation Overlord Prep",
      minPhase: 2,
      supplies: 120,
      landing: 3,
      durationSec: 58
    },
    {
      theater: "MED",
      operationName: "Italian Campaign Supply",
      minPhase: 2,
      supplies: 80,
      landing: 1,
      durationSec: 52
    },
    {
      theater: "EUR",
      operationName: "Rhine Breakout Sustainment",
      minPhase: 3,
      supplies: 140,
      landing: 2,
      durationSec: 54
    },
    {
      theater: "PAC",
      operationName: "Okinawa Amphibious Fleet",
      minPhase: 3,
      supplies: 80,
      landing: 3,
      durationSec: 56
    }
  ];
  function formatCampaignDate(monthIndex) {
    const clamped = Math.max(0, Math.min(TOTAL_CAMPAIGN_MONTHS, Math.floor(monthIndex)));
    const totalMonths = START_MONTH_OFFSET + clamped;
    const year = START_YEAR + Math.floor(totalMonths / 12);
    const month = MONTHS[totalMonths % 12];
    return `${month} ${year}`;
  }

  // src/scenes/PlottingTableScene.ts
  var PlottingTableScene = class extends import_phaser.default.Scene {
    sim;
    cb;
    chartImage;
    gridGfx;
    laneGfx;
    radarGfx;
    fxGfx;
    portLabels = /* @__PURE__ */ new Map();
    convoySprites = /* @__PURE__ */ new Map();
    wolfpackSprites = /* @__PURE__ */ new Map();
    stormSprites = /* @__PURE__ */ new Map();
    reconSprites = /* @__PURE__ */ new Map();
    bursts = [];
    radarAngle = 0;
    // Chart screen-space bounds
    mapRect = { x: 0, y: 0, w: 800, h: 450 };
    simEventHandler;
    resizeHandler;
    constructor() {
      super("PlottingTableScene");
    }
    bind(sim, cb) {
      this.sim = sim;
      this.cb = cb;
    }
    preload() {
      this.load.image("atlantic_chart", "assets/backgrounds/atlantic_chart.png");
      this.load.image("convoy_block", "assets/sprites/convoy_block.png");
      this.load.image("escort_block", "assets/sprites/escort_block.png");
      this.load.image("uboat_token", "assets/sprites/uboat_token.png");
      this.load.image("recon_plane", "assets/sprites/recon_plane.png");
      this.load.image("storm_cloud", "assets/sprites/storm_cloud.png");
    }
    create() {
      this.portLabels.clear();
      this.convoySprites.clear();
      this.wolfpackSprites.clear();
      this.stormSprites.clear();
      this.reconSprites.clear();
      this.bursts = [];
      this.radarAngle = 0;
      this.cameras.main.setBackgroundColor("#161c20");
      this.chartImage = this.add.image(0, 0, "atlantic_chart").setOrigin(0.5, 0.5).setDepth(0);
      this.gridGfx = this.add.graphics().setDepth(2);
      this.laneGfx = this.add.graphics().setDepth(4);
      this.radarGfx = this.add.graphics().setDepth(6);
      this.fxGfx = this.add.graphics().setDepth(25);
      for (const port of Object.values(PORTS)) {
        const label = this.add.text(0, 0, port.shortLabel, {
          fontFamily: "SpaceMono, monospace",
          fontSize: "11px",
          fontStyle: "bold",
          color: port.kind === "source" ? "#f5e7c4" : "#ffe29c",
          backgroundColor: "rgba(18, 24, 22, 0.82)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 0).setDepth(18);
        this.portLabels.set(port.id, label);
      }
      this.input.on("pointerdown", (pointer) => {
        this.handlePointerDown(pointer.x, pointer.y);
      });
      this.simEventHandler = (ev) => this.handleSimEvent(ev);
      this.sim.on("event", this.simEventHandler);
      this.resizeHandler = () => this.layoutMap();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        if (this.simEventHandler) this.sim.off("event", this.simEventHandler);
      });
      this.layoutMap();
    }
    lastLayoutScreen = "";
    layoutMap() {
      const w = this.scale.width;
      const h = this.scale.height;
      this.lastLayoutScreen = this.sim.screen;
      const isTitle = this.sim.screen === "title";
      const compact = w <= 760 || h <= 440;
      const topBarH = isTitle ? 0 : w <= 960 ? compact ? 44 : 48 : 54;
      const deskW = isTitle || compact ? 0 : w <= 960 ? 292 : 332;
      const availW = Math.max(240, w - deskW);
      const availH = Math.max(200, h - topBarH);
      const chartAspect = 2048 / 1024;
      let drawW = availW;
      let drawH = drawW / chartAspect;
      if (drawH < availH) {
        drawH = availH;
        drawW = drawH * chartAspect;
      }
      if (drawW > availW * 1.04) {
        drawW = availW;
        drawH = drawW / chartAspect;
      }
      const cx = availW * 0.5;
      const cy = topBarH + availH * 0.5;
      this.chartImage.setPosition(cx, cy).setDisplaySize(drawW, drawH);
      this.mapRect = {
        x: cx - drawW * 0.5,
        y: cy - drawH * 0.5,
        w: drawW,
        h: drawH
      };
      for (const [id, label] of this.portLabels.entries()) {
        const p = this.toScreen(PORTS[id].pos);
        label.setPosition(p.x, p.y + 10);
      }
    }
    toScreen(pos) {
      return {
        x: this.mapRect.x + pos.x * this.mapRect.w,
        y: this.mapRect.y + pos.y * this.mapRect.h
      };
    }
    toNormalized(sx, sy) {
      return {
        x: (sx - this.mapRect.x) / Math.max(1, this.mapRect.w),
        y: (sy - this.mapRect.y) / Math.max(1, this.mapRect.h)
      };
    }
    handlePointerDown(sx, sy) {
      if (this.sim.screen !== "playing") return;
      if (sx < this.mapRect.x || sx > this.mapRect.x + this.mapRect.w) return;
      if (sy < this.mapRect.y || sy > this.mapRect.y + this.mapRect.h) return;
      const norm = this.toNormalized(sx, sy);
      if (this.cb.isReconMode()) {
        this.cb.onMapClickRecon(norm);
        return;
      }
      for (const port of Object.values(PORTS)) {
        if (port.kind === "theater" && port.theaterId) {
          const sp = this.toScreen(port.pos);
          if (Math.hypot(sp.x - sx, sp.y - sy) < 32) {
            this.cb.onMapClickPort(port.theaterId);
            return;
          }
        }
      }
      for (const c of this.sim.convoys) {
        const sp = this.toScreen(c.pos);
        if (Math.hypot(sp.x - sx, sp.y - sy) < 28) {
          this.cb.onSelectConvoy(c.id);
          return;
        }
      }
      const lanes = ["NORTH", "CENTER", "SOUTH"];
      for (const lane of lanes) {
        const pts = LANE_WAYPOINTS[lane];
        for (let i = 1; i < pts.length; i++) {
          const sp = this.toScreen(pts[i]);
          if (Math.hypot(sp.x - sx, sp.y - sy) < 26) {
            const selConvoy = this.cb.getSelectedConvoyId();
            if (selConvoy !== null) {
              this.sim.rerouteConvoy(selConvoy, pts[i]);
              this.cb.onSelectConvoy(null);
            } else {
              this.cb.onMapClickLane(lane);
            }
            return;
          }
        }
      }
      this.cb.onSelectConvoy(null);
    }
    handleSimEvent(ev) {
      if (!ev.pos) return;
      const sp = this.toScreen(ev.pos);
      if (ev.type === "recon_ping") {
        this.bursts.push({ x: sp.x, y: sp.y, radius: 6, maxRadius: 88, color: 8378623, alpha: 0.9 });
      } else if (ev.type === "convoy_attacked" || ev.type === "convoy_sunk") {
        this.bursts.push({
          x: sp.x,
          y: sp.y,
          radius: 5,
          maxRadius: ev.type === "convoy_sunk" ? 56 : 36,
          color: 14897732,
          alpha: 0.95
        });
      } else if (ev.type === "convoy_arrived" || ev.type === "quota_completed") {
        this.bursts.push({ x: sp.x, y: sp.y, radius: 6, maxRadius: 48, color: 9166991, alpha: 0.9 });
      } else if (ev.type === "intercept_decrypted") {
        this.bursts.push({ x: sp.x, y: sp.y, radius: 8, maxRadius: 64, color: 15906891, alpha: 0.9 });
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.sim.step(dt);
      if (this.lastLayoutScreen !== this.sim.screen) {
        this.layoutMap();
      }
      this.radarAngle += dt * 0.9;
      this.drawGridAndRadar();
      this.drawSeaLanes();
      this.syncStorms();
      this.syncWolfpacks();
      this.syncConvoys();
      this.syncReconFlights();
      this.drawBursts(dt);
    }
    drawGridAndRadar() {
      this.gridGfx.clear();
      this.radarGfx.clear();
      const hal = this.toScreen(PORTS.HAL.pos);
      const uk = this.toScreen(PORTS.UK.pos);
      const reachPx = (0.12 + this.sim.escortFuelRange * 0.25) * this.mapRect.w;
      this.gridGfx.lineStyle(1.5, 9024409, 0.28);
      this.gridGfx.strokeCircle(hal.x, hal.y, reachPx);
      this.gridGfx.strokeCircle(uk.x, uk.y, reachPx);
      const center = this.toScreen({ x: 0.52, y: 0.52 });
      const radarR = Math.min(this.mapRect.w, this.mapRect.h) * 0.34;
      this.radarGfx.lineStyle(1, 13214812, 0.14);
      this.radarGfx.strokeCircle(center.x, center.y, radarR * 0.5);
      this.radarGfx.strokeCircle(center.x, center.y, radarR);
      this.radarGfx.lineStyle(2, 10082724, 0.22);
      this.radarGfx.beginPath();
      this.radarGfx.moveTo(center.x, center.y);
      this.radarGfx.lineTo(
        center.x + Math.cos(this.radarAngle) * radarR,
        center.y + Math.sin(this.radarAngle) * radarR
      );
      this.radarGfx.strokePath();
      for (const port of Object.values(PORTS)) {
        const sp = this.toScreen(port.pos);
        const isSelected = port.theaterId && port.theaterId === this.cb.getSelectedTheater();
        this.gridGfx.fillStyle(port.kind === "source" ? 14271115 : isSelected ? 16109419 : 13214812, 1);
        this.gridGfx.fillCircle(sp.x, sp.y, isSelected ? 7 : 5);
        this.gridGfx.lineStyle(2, 1711644, 0.9);
        this.gridGfx.strokeCircle(sp.x, sp.y, isSelected ? 7 : 5);
      }
    }
    drawSeaLanes() {
      this.laneGfx.clear();
      const selTheater = this.cb.getSelectedTheater();
      const selLane = this.cb.getSelectedLane();
      const lanes = ["NORTH", "CENTER", "SOUTH", "PACIFIC"];
      for (const lane of lanes) {
        const pts = LANE_WAYPOINTS[lane];
        const isActive = selTheater === "PAC" && lane === "PACIFIC" || selTheater !== "PAC" && lane === selLane;
        this.laneGfx.lineStyle(isActive ? 2.5 : 1.3, isActive ? 15913348 : 12768472, isActive ? 0.72 : 0.22);
        const fullPts = lane === "PACIFIC" ? pts : isActive ? buildRouteWaypoints(selTheater, lane) : pts;
        for (let i = 0; i < fullPts.length - 1; i++) {
          const a = this.toScreen(fullPts[i]);
          const b = this.toScreen(fullPts[i + 1]);
          this.drawDashedLine(this.laneGfx, a.x, a.y, b.x, b.y, isActive ? 10 : 7, 6);
        }
        if (lane !== "PACIFIC") {
          for (let i = 1; i < pts.length; i++) {
            const sp = this.toScreen(pts[i]);
            this.laneGfx.fillStyle(isActive ? 15913348 : 7309201, isActive ? 0.9 : 0.45);
            this.laneGfx.fillCircle(sp.x, sp.y, isActive ? 5 : 3.5);
          }
        }
      }
      const selConvoyId = this.cb.getSelectedConvoyId();
      for (const c of this.sim.convoys) {
        const selected = c.id === selConvoyId;
        this.laneGfx.lineStyle(selected ? 2.5 : 1.5, selected ? 9368987 : 15721410, selected ? 0.85 : 0.45);
        let prev = this.toScreen(c.pos);
        for (let i = c.waypointIndex; i < c.waypoints.length; i++) {
          const next = this.toScreen(c.waypoints[i]);
          this.laneGfx.beginPath();
          this.laneGfx.moveTo(prev.x, prev.y);
          this.laneGfx.lineTo(next.x, next.y);
          this.laneGfx.strokePath();
          prev = next;
        }
      }
    }
    drawDashedLine(g, x1, y1, x2, y2, dash, gap) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 1) return;
      const steps = Math.floor(len / (dash + gap));
      const ux = dx / len;
      const uy = dy / len;
      for (let i = 0; i <= steps; i++) {
        const start = i * (dash + gap);
        const end = Math.min(len, start + dash);
        g.beginPath();
        g.moveTo(x1 + ux * start, y1 + uy * start);
        g.lineTo(x1 + ux * end, y1 + uy * end);
        g.strokePath();
      }
    }
    syncStorms() {
      const alive = /* @__PURE__ */ new Set();
      const scale = Math.max(0.26, Math.min(0.45, this.mapRect.w / 2400));
      for (const s of this.sim.storms) {
        alive.add(s.id);
        let sprite = this.stormSprites.get(s.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "storm_cloud").setDepth(8).setAlpha(0.76);
          this.stormSprites.set(s.id, sprite);
        }
        const sp = this.toScreen(s.pos);
        sprite.setPosition(sp.x, sp.y).setRotation(s.rotation).setScale(scale);
      }
      for (const [id, sprite] of this.stormSprites.entries()) {
        if (!alive.has(id)) {
          sprite.destroy();
          this.stormSprites.delete(id);
        }
      }
    }
    syncWolfpacks() {
      const alive = /* @__PURE__ */ new Set();
      const tokenScale = Math.max(0.18, Math.min(0.28, this.mapRect.w / 3800));
      for (const wp of this.sim.wolfpacks) {
        const visible = wp.revealedByCipher || wp.coveredByRecon;
        if (!visible) continue;
        alive.add(wp.id);
        let entry = this.wolfpackSprites.get(wp.id);
        if (!entry) {
          const container = this.add.container(0, 0).setDepth(12);
          const icon = this.add.image(0, 0, "uboat_token").setScale(tokenScale);
          const label = this.add.text(0, 18, "", {
            fontFamily: "SpaceMono, monospace",
            fontSize: "10px",
            fontStyle: "bold",
            color: "#ffd6cf",
            backgroundColor: "rgba(60, 16, 14, 0.85)",
            padding: { x: 4, y: 1 }
          }).setOrigin(0.5, 0);
          container.add([icon, label]);
          entry = { container, icon, label };
          this.wolfpackSprites.set(wp.id, entry);
        }
        const sp = this.toScreen(wp.pos);
        entry.container.setPosition(sp.x, sp.y);
        entry.icon.setScale(tokenScale);
        const tag = wp.coveredByRecon ? `PACK ${wp.codeName} [RECON]` : `PACK ${wp.codeName} [CIPHER]`;
        entry.label.setText(tag);
        entry.label.setColor(wp.coveredByRecon ? "#b8f5bf" : "#ffd27a");
        const rPx = wp.radius * this.mapRect.w;
        this.radarGfx.lineStyle(2, wp.coveredByRecon ? 7588219 : 14719805, 0.72);
        this.radarGfx.strokeCircle(sp.x, sp.y, rPx);
        this.radarGfx.fillStyle(wp.coveredByRecon ? 7588219 : 13190971, 0.13);
        this.radarGfx.fillCircle(sp.x, sp.y, rPx);
      }
      for (const [id, entry] of this.wolfpackSprites.entries()) {
        if (!alive.has(id)) {
          entry.container.destroy();
          this.wolfpackSprites.delete(id);
        }
      }
    }
    syncConvoys() {
      const alive = /* @__PURE__ */ new Set();
      const shipScale = Math.max(0.18, Math.min(0.28, this.mapRect.w / 3700));
      const escortScale = shipScale * 0.72;
      const selConvoyId = this.cb.getSelectedConvoyId();
      for (const c of this.sim.convoys) {
        alive.add(c.id);
        let entry = this.convoySprites.get(c.id);
        if (!entry) {
          const container = this.add.container(0, 0).setDepth(15);
          const ship = this.add.image(0, 0, "convoy_block");
          const escort1 = this.add.image(-6, -15, "escort_block");
          const escort2 = this.add.image(-6, 15, "escort_block");
          const label = this.add.text(0, 16, c.codeName, {
            fontFamily: "SpaceMono, monospace",
            fontSize: "10px",
            fontStyle: "bold",
            color: "#f5ecd5",
            backgroundColor: "rgba(18, 26, 22, 0.82)",
            padding: { x: 4, y: 1 }
          }).setOrigin(0.5, 0);
          container.add([escort1, escort2, ship, label]);
          entry = { container, ship, escort1, escort2, label };
          this.convoySprites.set(c.id, entry);
        }
        const sp = this.toScreen(c.pos);
        entry.container.setPosition(sp.x, sp.y);
        entry.ship.setScale(shipScale).setRotation(c.angle);
        const showE1 = c.escorts >= 1;
        const showE2 = c.escorts >= 2;
        entry.escort1.setVisible(showE1).setScale(escortScale).setRotation(c.angle).setAlpha(c.escortInRange ? 1 : 0.35);
        entry.escort2.setVisible(showE2).setScale(escortScale).setRotation(c.angle).setAlpha(c.escortInRange ? 1 : 0.35);
        const hpStr = c.hp < 100 ? ` ${Math.max(0, Math.round(c.hp))}%` : "";
        entry.label.setText(`${c.codeName}${hpStr}`);
        if (c.underAttack) {
          entry.ship.setTint(16739164);
        } else if (c.id === selConvoyId) {
          entry.ship.setTint(11075504);
        } else {
          entry.ship.clearTint();
        }
      }
      for (const [id, entry] of this.convoySprites.entries()) {
        if (!alive.has(id)) {
          entry.container.destroy();
          this.convoySprites.delete(id);
        }
      }
    }
    syncReconFlights() {
      const alive = /* @__PURE__ */ new Set();
      const scale = Math.max(0.16, Math.min(0.24, this.mapRect.w / 4200));
      for (const rf of this.sim.reconFlights) {
        alive.add(rf.id);
        let sprite = this.reconSprites.get(rf.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "recon_plane").setDepth(22);
          this.reconSprites.set(rf.id, sprite);
        }
        const sp = this.toScreen(rf.pos);
        sprite.setPosition(sp.x, sp.y).setRotation(rf.angle).setScale(scale);
      }
      for (const [id, sprite] of this.reconSprites.entries()) {
        if (!alive.has(id)) {
          sprite.destroy();
          this.reconSprites.delete(id);
        }
      }
    }
    drawBursts(dt) {
      this.fxGfx.clear();
      for (const b of this.bursts) {
        b.radius += dt * 95;
        b.alpha = Math.max(0, 1 - b.radius / b.maxRadius);
        this.fxGfx.lineStyle(2.5, b.color, b.alpha);
        this.fxGfx.strokeCircle(b.x, b.y, b.radius);
      }
      this.bursts = this.bursts.filter((b) => b.radius < b.maxRadius);
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function dist(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.hypot(dx, dy);
  }
  var GameSimulation = class extends eventemitter3_default {
    nextId = 1;
    rngSeed = 194105;
    screen = "title";
    victory = false;
    gameOverReason = "";
    score = 0;
    lives = 3;
    // Remaining critical quota failures allowed before starvation
    campaignTime = 0;
    // seconds
    monthIndex = 0;
    phaseIndex = 0;
    paused = false;
    speed = 1;
    morale = 80;
    suspicion = 8;
    cipherBlackoutTimer = 0;
    supplies = 130;
    merchantShips = 8;
    escorts = 4;
    landingCraft = 3;
    tabulatorLevel = 1;
    intelProgress = 0;
    shipProgress = 0;
    escortProgress = 0;
    escortFuelRange = 0.62;
    // 0.62 -> 1.0 closes Mid-Atlantic Gap
    reconCooldown = 0;
    rationLevel = "STANDARD";
    allocation = {
      munitions: 40,
      ships: 25,
      escorts: 20,
      intel: 15
    };
    convoys = [];
    wolfpacks = [];
    storms = [];
    intercepts = [];
    reconFlights = [];
    quotas = [];
    logs = [];
    stats = {
      convoysArrived: 0,
      convoysLost: 0,
      quotasCompleted: 0,
      quotasFailed: 0,
      interceptsDecrypted: 0,
      reconFlightsSent: 0
    };
    wolfpackTimer = 6;
    stormTimer = 9;
    quotaTimer = 14;
    convoySerial = 101;
    logId = 1;
    constructor() {
      super();
      this.reset("title");
    }
    rand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    reset(initialScreen = "playing") {
      this.nextId = 1;
      this.rngSeed = 194105;
      this.screen = initialScreen;
      this.victory = false;
      this.gameOverReason = "";
      this.score = 0;
      this.lives = 3;
      this.campaignTime = 0;
      this.monthIndex = 0;
      this.phaseIndex = 0;
      this.paused = false;
      this.speed = 1;
      this.morale = 80;
      this.suspicion = 8;
      this.cipherBlackoutTimer = 0;
      this.supplies = 130;
      this.merchantShips = 8;
      this.escorts = 4;
      this.landingCraft = 3;
      this.tabulatorLevel = 1;
      this.intelProgress = 0;
      this.shipProgress = 0;
      this.escortProgress = 0;
      this.escortFuelRange = 0.62;
      this.reconCooldown = 0;
      this.rationLevel = "STANDARD";
      this.allocation = { munitions: 40, ships: 25, escorts: 20, intel: 15 };
      this.convoys = [];
      this.wolfpacks = [];
      this.storms = [];
      this.intercepts = [];
      this.reconFlights = [];
      this.quotas = [];
      this.logs = [];
      this.stats = {
        convoysArrived: 0,
        convoysLost: 0,
        quotasCompleted: 0,
        quotasFailed: 0,
        interceptsDecrypted: 0,
        reconFlightsSent: 0
      };
      this.wolfpackTimer = 10;
      this.stormTimer = 12;
      this.quotaTimer = 16;
      this.convoySerial = 101;
      this.spawnStorm({ x: 0.45, y: 0.34 });
      this.spawnWolfpack("CENTER", { x: 0.52, y: 0.48 }, true);
      this.spawnQuotaFromTemplate(QUOTA_TEMPLATES[0]);
      this.spawnQuotaFromTemplate(QUOTA_TEMPLATES[1]);
      this.dispatchConvoy("UK", "NORTH", "SUPPLIES", 1, "TIGHT", true);
      this.addLog("Plotting table active. Decrypt Enigma intercepts & route convoys safely.", "info");
      this.emit("stateChanged");
    }
    startGame() {
      if (this.screen === "title") {
        this.screen = "playing";
        this.paused = false;
        this.addLog("MAY 1941 \u2014 Allied Atlantic Operations commenced.", "good");
        this.emit("stateChanged");
      } else if (this.screen === "gameover") {
        this.reset("playing");
      }
    }
    addLog(text, tone = "info") {
      this.logs.unshift({ id: this.logId++, text, tone });
      if (this.logs.length > 4) {
        this.logs.length = 4;
      }
    }
    setSpeed(speed) {
      this.speed = clamp(speed, 1, 2);
      this.paused = false;
      this.emit("stateChanged");
    }
    setPaused(paused) {
      this.paused = paused;
      this.emit("stateChanged");
    }
    setRationLevel(level) {
      this.rationLevel = level;
      this.addLog(`Civilian rationing set to ${level.replace("_", " ")}.`, "info");
      this.emit("stateChanged");
    }
    setAllocation(key, rawValue) {
      const target = clamp(Math.round(rawValue / 5) * 5, 0, 100);
      const others = ["munitions", "ships", "escorts", "intel"].filter((k) => k !== key);
      const remaining = 100 - target;
      const currentOtherSum = others.reduce((acc, k) => acc + this.allocation[k], 0);
      this.allocation[key] = target;
      if (currentOtherSum <= 0) {
        const share = Math.floor(remaining / others.length);
        let rem = remaining - share * others.length;
        for (const k of others) {
          this.allocation[k] = share + (rem > 0 ? 1 : 0);
          rem = Math.max(0, rem - 1);
        }
      } else {
        let distributed = 0;
        for (let i = 0; i < others.length; i++) {
          const k = others[i];
          if (i === others.length - 1) {
            this.allocation[k] = Math.max(0, remaining - distributed);
          } else {
            const val = Math.round(this.allocation[k] / currentOtherSum * remaining);
            this.allocation[k] = val;
            distributed += val;
          }
        }
      }
      this.emit("stateChanged");
    }
    canDispatch(cargo, escorts) {
      if (this.screen !== "playing") return { ok: false, reason: "Campaign not active" };
      const supplyCost = cargo === "SUPPLIES" ? 40 : 25;
      if (this.supplies < supplyCost) return { ok: false, reason: `Need ${supplyCost} Supplies` };
      if (cargo === "SUPPLIES" && this.merchantShips < 1) {
        return { ok: false, reason: "No Merchant Ships available" };
      }
      if (cargo === "LANDING" && this.landingCraft < 1) {
        return { ok: false, reason: "No Landing Craft (LST) available" };
      }
      if (this.escorts < escorts) {
        return { ok: false, reason: `Need ${escorts} Escort(s)` };
      }
      return { ok: true };
    }
    dispatchConvoy(theater, lane, cargo, escortCount, formation, freeInitial = false) {
      const effectiveLane = theater === "PAC" ? "PACIFIC" : lane;
      if (!freeInitial) {
        const check = this.canDispatch(cargo, escortCount);
        if (!check.ok) {
          this.addLog(check.reason ?? "Cannot dispatch convoy.", "warn");
          return null;
        }
        this.supplies -= cargo === "SUPPLIES" ? 40 : 25;
        if (cargo === "SUPPLIES") this.merchantShips -= 1;
        else this.landingCraft -= 1;
        this.escorts -= escortCount;
      }
      const waypoints = buildRouteWaypoints(theater, effectiveLane);
      const start = waypoints[0];
      const next = waypoints[1] ?? start;
      const convoy = {
        id: this.nextId++,
        codeName: `HX-${this.convoySerial++}`,
        theater,
        lane: effectiveLane,
        cargo,
        cargoAmount: cargo === "SUPPLIES" ? 40 : 1,
        escorts: escortCount,
        formation,
        waypoints,
        waypointIndex: 1,
        pos: { ...start },
        angle: Math.atan2(next.y - start.y, next.x - start.x),
        progress: 0,
        inStorm: false,
        underAttack: false,
        hp: 100,
        escortInRange: true,
        avoidedCheckedPacks: []
      };
      this.convoys.push(convoy);
      if (!freeInitial && theater !== "PAC" && effectiveLane !== "CENTER") {
        const uncoveredCenterPack = this.wolfpacks.find(
          (w) => w.laneHint === "CENTER" && w.revealedByCipher && !w.coveredByRecon
        );
        if (uncoveredCenterPack) {
          convoy.avoidedCheckedPacks.push(uncoveredCenterPack.id);
          this.raiseSuspicion(
            14,
            `Suspicion +14% \u2014 ${convoy.codeName} bypassed decrypted Pack ${uncoveredCenterPack.codeName} without Recon cover!`
          );
        }
      }
      if (!freeInitial) {
        this.addLog(
          `Dispatched ${convoy.codeName} (${cargo === "SUPPLIES" ? "40 SUP" : "1 LST"}) via ${effectiveLane} to ${PORTS[theater].shortLabel}.`,
          "info"
        );
        this.emit("event", { type: "convoy_dispatched", pos: { ...start } });
      }
      this.emit("stateChanged");
      return convoy;
    }
    rerouteConvoy(convoyId, waypoint) {
      const convoy = this.convoys.find((c) => c.id === convoyId);
      if (!convoy) return false;
      const dest = convoy.waypoints[convoy.waypoints.length - 1];
      convoy.waypoints = [{ ...convoy.pos }, { ...waypoint }, { ...dest }];
      convoy.waypointIndex = 1;
      for (const wp of this.wolfpacks) {
        if (wp.revealedByCipher && !wp.coveredByRecon && !convoy.avoidedCheckedPacks.includes(wp.id)) {
          if (dist(convoy.pos, wp.pos) < 0.24 && dist(waypoint, wp.pos) > wp.radius + 0.08) {
            convoy.avoidedCheckedPacks.push(wp.id);
            this.raiseSuspicion(
              16,
              `Suspicion +16% \u2014 ${convoy.codeName} swerved around decrypted Pack ${wp.codeName} without Recon!`
            );
          }
        }
      }
      this.addLog(`Rerouted ${convoy.codeName} to new Atlantic waypoint.`, "info");
      this.emit("event", { type: "convoy_dispatched", pos: { ...waypoint } });
      this.emit("stateChanged");
      return true;
    }
    startDecrypting(interceptId) {
      if (this.cipherBlackoutTimer > 0) {
        this.addLog("CIPHER BLACKOUT active \u2014 tabulators re-syncing!", "danger");
        return false;
      }
      const item = this.intercepts.find((i) => i.id === interceptId && !i.decrypted);
      if (!item) return false;
      if (!item.decrypting) {
        item.decrypting = true;
        item.progress = Math.min(100, item.progress + 18);
      } else {
        item.progress = Math.min(100, item.progress + 16 + this.tabulatorLevel * 4);
      }
      if (item.progress >= 100) {
        this.completeIntercept(item);
      }
      this.emit("stateChanged");
      return true;
    }
    completeIntercept(item) {
      item.decrypted = true;
      item.decrypting = false;
      item.progress = 100;
      this.stats.interceptsDecrypted += 1;
      this.score += 35;
      const wp = this.wolfpacks.find((w) => w.id === item.targetWolfpackId);
      if (wp) {
        wp.revealedByCipher = true;
        this.addLog(
          `DECRYPTED: Pack ${wp.codeName} located in ${wp.laneHint} lane! Send Recon before dodging.`,
          "good"
        );
        this.emit("event", { type: "intercept_decrypted", pos: { ...wp.pos } });
      }
    }
    dispatchReconFlight(target) {
      if (this.screen !== "playing") return false;
      if (this.reconCooldown > 0) {
        this.addLog(`Recon patrol refueling (${Math.ceil(this.reconCooldown)}s).`, "warn");
        return false;
      }
      const start = target.x < 0.5 ? { ...PORTS.HAL.pos } : { ...PORTS.UK.pos };
      const flight = {
        id: this.nextId++,
        start,
        target: { x: clamp(target.x, 0.08, 0.92), y: clamp(target.y, 0.12, 0.92) },
        pos: { ...start },
        angle: Math.atan2(target.y - start.y, target.x - start.x),
        progress: 0,
        pinged: false
      };
      this.reconFlights.push(flight);
      this.reconCooldown = Math.max(6, 13 - this.tabulatorLevel * 2);
      this.stats.reconFlightsSent += 1;
      this.addLog("Catalina Recon Flight airborne \u2014 establishing plausible visual cover.", "info");
      this.emit("event", { type: "recon_ping", pos: { ...start } });
      this.emit("stateChanged");
      return true;
    }
    raiseSuspicion(amount, reason) {
      this.suspicion = clamp(this.suspicion + amount, 0, 100);
      this.addLog(reason, "warn");
      this.emit("event", { type: "suspicion_spike", message: reason });
      if (this.suspicion >= 100 && this.cipherBlackoutTimer <= 0) {
        this.cipherBlackoutTimer = 22;
        this.suspicion = 35;
        for (const wp of this.wolfpacks) {
          if (!wp.coveredByRecon) {
            wp.revealedByCipher = false;
          }
        }
        this.addLog(
          "CIPHER BLACKOUT! Enemy suspects codebreak and changed Enigma rotors (22s).",
          "danger"
        );
        this.emit("event", { type: "cipher_blackout" });
      }
    }
    spawnWolfpack(forcedLane, forcedPos, immediateIntercept = false) {
      const lanes = ["NORTH", "CENTER", "SOUTH", "PACIFIC"];
      const lane = forcedLane ?? (this.rand() < 0.42 ? "CENTER" : this.rand() < 0.72 ? "NORTH" : this.rand() < 0.9 ? "SOUTH" : "PACIFIC");
      let pos;
      if (forcedPos) {
        pos = { ...forcedPos };
      } else {
        const pts = LANE_WAYPOINTS[lane];
        const pick = pts[Math.min(pts.length - 1, 1 + Math.floor(this.rand() * (pts.length - 1)))];
        pos = {
          x: clamp(pick.x + (this.rand() - 0.5) * 0.08, 0.14, 0.76),
          y: clamp(pick.y + (this.rand() - 0.5) * 0.08, 0.2, 0.86)
        };
      }
      const name = WOLFPACK_NAMES[Math.floor(this.rand() * WOLFPACK_NAMES.length)];
      const wp = {
        id: this.nextId++,
        codeName: name,
        pos,
        radius: 0.068,
        laneHint: lane,
        strength: 1 + Math.floor(this.rand() * Math.min(3, this.phaseIndex + 2)),
        revealedByCipher: false,
        coveredByRecon: false,
        ttl: 44 + this.rand() * 20,
        attackCooldown: 0
      };
      this.wolfpacks.push(wp);
      const snippets = INTERCEPT_SNIPPETS[lane];
      const codeText = snippets[Math.floor(this.rand() * snippets.length)];
      const intercept = {
        id: this.nextId++,
        codeText,
        source: lane === "PACIFIC" ? "MAGIC" : "ENIGMA",
        targetWolfpackId: wp.id,
        progress: 0,
        decrypting: false,
        decrypted: false,
        ttl: wp.ttl - 2
      };
      this.intercepts.push(intercept);
      if (!immediateIntercept) {
        this.emit("event", { type: "intercept_arrived" });
      }
    }
    spawnStorm(forcedPos) {
      const pos = forcedPos ?? {
        x: 0.28 + this.rand() * 0.42,
        y: 0.24 + this.rand() * 0.48
      };
      this.storms.push({
        id: this.nextId++,
        pos,
        radius: 0.082,
        vel: { x: 4e-3 + this.rand() * 4e-3, y: (this.rand() - 0.5) * 4e-3 },
        rotation: this.rand() * Math.PI * 2,
        ttl: 34 + this.rand() * 18
      });
    }
    spawnQuotaFromTemplate(tpl) {
      this.quotas.push({
        id: this.nextId++,
        theater: tpl.theater,
        operationName: tpl.operationName,
        requiredSupplies: tpl.supplies,
        deliveredSupplies: 0,
        requiredLanding: tpl.landing,
        deliveredLanding: 0,
        timeRemaining: tpl.durationSec,
        totalTime: tpl.durationSec,
        completed: false,
        failed: false
      });
    }
    spawnNextQuota() {
      const activeTheaters = new Set(
        this.quotas.filter((q) => !q.completed && !q.failed).map((q) => q.theater)
      );
      const eligible = QUOTA_TEMPLATES.filter(
        (t) => t.minPhase <= this.phaseIndex && !activeTheaters.has(t.theater)
      );
      const pool = eligible.length > 0 ? eligible : QUOTA_TEMPLATES.filter((t) => t.minPhase <= this.phaseIndex);
      const pick = pool[Math.floor(this.rand() * pool.length)];
      this.spawnQuotaFromTemplate(pick);
      this.addLog(`New Theater Quota: ${pick.operationName} (${pick.supplies} SUP${pick.landing ? ` + ${pick.landing} LST` : ""}).`, "info");
      this.emit("event", { type: "intercept_arrived" });
    }
    step(rawDt) {
      if (this.screen !== "playing" || this.paused) return;
      const dt = clamp(rawDt, 0, 0.25) * this.speed;
      if (dt <= 0) return;
      this.campaignTime += dt;
      this.monthIndex = this.campaignTime / SECONDS_PER_MONTH;
      const currentPhase = [...WAR_PHASES].reverse().find((p) => this.monthIndex >= p.startMonth) ?? WAR_PHASES[0];
      if (currentPhase.index !== this.phaseIndex) {
        this.phaseIndex = currentPhase.index;
        this.addLog(`HISTORICAL PHASE: ${currentPhase.name}`, "good");
        this.emit("event", { type: "phase_changed", message: currentPhase.name });
      }
      if (this.monthIndex >= TOTAL_CAMPAIGN_MONTHS) {
        this.endGame(
          true,
          "MAY 1945 \u2014 Your supply convoys, decrypted intelligence, and balanced home-front industry sustained Allied victory across every theater!"
        );
        return;
      }
      if (this.reconCooldown > 0) this.reconCooldown = Math.max(0, this.reconCooldown - dt);
      if (this.cipherBlackoutTimer > 0) {
        this.cipherBlackoutTimer = Math.max(0, this.cipherBlackoutTimer - dt);
        if (this.cipherBlackoutTimer === 0) {
          this.addLog("Tabulators synced! Enigma/Magic decryption back online.", "good");
        }
      }
      this.suspicion = Math.max(0, this.suspicion - dt * 0.45);
      const ration = RATION_EFFECTS[this.rationLevel];
      this.morale = clamp(this.morale + ration.moralePerSec * dt, 0, 100);
      if (this.morale <= 0) {
        this.endGame(
          false,
          "Home-Front Morale collapsed under prolonged severe rationing and convoy losses."
        );
        return;
      }
      const outputMult = ration.outputMult * (0.65 + this.morale / 100 * 0.55);
      this.supplies = Math.min(
        400,
        this.supplies + this.allocation.munitions / 100 * 9.5 * outputMult * dt
      );
      this.shipProgress += this.allocation.ships / 100 * 14 * outputMult * dt;
      if (this.shipProgress >= 100) {
        this.shipProgress -= 100;
        if (this.landingCraft < 4 && this.merchantShips >= 5) {
          this.landingCraft = Math.min(8, this.landingCraft + 1);
        } else {
          this.merchantShips = Math.min(14, this.merchantShips + 1);
          if (this.rand() < 0.45) this.landingCraft = Math.min(8, this.landingCraft + 1);
        }
      }
      this.escortProgress += this.allocation.escorts / 100 * 11 * outputMult * dt;
      if (this.escortProgress >= 100) {
        this.escortProgress -= 100;
        this.escorts = Math.min(10, this.escorts + 1);
        this.escortFuelRange = Math.min(1, this.escortFuelRange + 0.06);
      }
      this.intelProgress += this.allocation.intel / 100 * 9 * outputMult * dt;
      if (this.intelProgress >= 100) {
        this.intelProgress -= 100;
        if (this.tabulatorLevel < 3) {
          this.tabulatorLevel += 1;
          this.addLog(`Tabulator upgraded to Mk.${this.tabulatorLevel}! Faster Enigma decryption.`, "good");
        } else {
          this.escortFuelRange = Math.min(1, this.escortFuelRange + 0.08);
        }
      }
      if (this.cipherBlackoutTimer <= 0) {
        const decryptRate = (14 + this.tabulatorLevel * 7) * (0.8 + this.allocation.intel / 100);
        for (const item of this.intercepts) {
          item.ttl -= dt;
          if (item.decrypting && !item.decrypted) {
            item.progress = Math.min(100, item.progress + decryptRate * dt);
            if (item.progress >= 100) {
              this.completeIntercept(item);
            }
          }
        }
      }
      this.intercepts = this.intercepts.filter(
        (i) => i.ttl > 0 && (!i.decrypted || i.ttl > 28)
      );
      this.stormTimer -= dt;
      if (this.stormTimer <= 0 && this.storms.length < 2) {
        this.spawnStorm();
        this.stormTimer = 22 + this.rand() * 14;
      }
      for (const s of this.storms) {
        s.pos.x += s.vel.x * dt;
        s.pos.y += s.vel.y * dt;
        s.rotation += dt * 0.7;
        s.ttl -= dt;
      }
      this.storms = this.storms.filter((s) => s.ttl > 0 && s.pos.x < 0.85);
      this.wolfpackTimer -= dt;
      if (this.wolfpackTimer <= 0 && this.wolfpacks.length < currentPhase.wolfpackCap) {
        this.spawnWolfpack();
        this.wolfpackTimer = currentPhase.wolfpackSpawnSec;
      }
      for (const wp of this.wolfpacks) {
        wp.ttl -= dt;
        if (wp.attackCooldown > 0) wp.attackCooldown = Math.max(0, wp.attackCooldown - dt);
      }
      this.wolfpacks = this.wolfpacks.filter((wp) => wp.ttl > 0);
      for (const rf of this.reconFlights) {
        rf.progress = Math.min(1, rf.progress + dt * 0.34);
        rf.pos.x = rf.start.x + (rf.target.x - rf.start.x) * rf.progress;
        rf.pos.y = rf.start.y + (rf.target.y - rf.start.y) * rf.progress;
        if (rf.progress >= 1 && !rf.pinged) {
          rf.pinged = true;
          let spotted = 0;
          for (const wp of this.wolfpacks) {
            if (dist(wp.pos, rf.target) <= 0.14) {
              wp.coveredByRecon = true;
              wp.revealedByCipher = true;
              spotted += 1;
            }
          }
          if (spotted > 0) {
            this.suspicion = Math.max(0, this.suspicion - 10);
            this.score += 25;
            this.addLog(
              `Recon visually spotted ${spotted} U-boat pack(s)! Safe to reroute (Suspicion -10%).`,
              "good"
            );
          } else {
            this.addLog("Recon patrol swept sector \u2014 ocean clear.", "info");
          }
          this.emit("event", { type: "recon_ping", pos: { ...rf.target } });
        }
      }
      this.reconFlights = this.reconFlights.filter((rf) => rf.progress < 1);
      const arrivedConvoys = [];
      const sunkConvoys = [];
      for (const c of this.convoys) {
        c.inStorm = this.storms.some((s) => dist(c.pos, s.pos) < s.radius);
        const distFromCoast = Math.min(Math.abs(c.pos.x - 0.18), Math.abs(0.82 - c.pos.x));
        const maxReach = 0.12 + this.escortFuelRange * 0.25 + (c.escorts >= 2 ? 0.05 : 0);
        c.escortInRange = c.escorts > 0 && distFromCoast <= maxReach;
        const baseSpeed = c.formation === "TIGHT" ? 0.044 : 0.038;
        const stormMult = c.inStorm ? c.formation === "SCATTERED" ? 0.78 : 0.52 : 1;
        const moveStep = baseSpeed * stormMult * dt;
        const target = c.waypoints[c.waypointIndex];
        if (target) {
          const dx = target.x - c.pos.x;
          const dy = target.y - c.pos.y;
          const d = Math.hypot(dx, dy);
          if (d <= moveStep) {
            c.pos.x = target.x;
            c.pos.y = target.y;
            c.waypointIndex += 1;
          } else {
            c.pos.x += dx / d * moveStep;
            c.pos.y += dy / d * moveStep;
            c.angle = Math.atan2(dy, dx);
          }
        }
        c.progress = clamp(c.waypointIndex / Math.max(1, c.waypoints.length), 0, 1);
        c.underAttack = false;
        for (const wp of this.wolfpacks) {
          if (dist(c.pos, wp.pos) < wp.radius) {
            c.underAttack = true;
            if (wp.attackCooldown <= 0) {
              wp.attackCooldown = 2.6;
              const escortDefense = c.escortInRange ? c.escorts * 16 : c.escorts * 5;
              const scatterBonus = c.formation === "SCATTERED" ? 7 : 0;
              const dmg = Math.max(8, wp.strength * 22 - escortDefense - scatterBonus);
              c.hp -= dmg;
              wp.coveredByRecon = true;
              this.emit("event", { type: "convoy_attacked", pos: { ...c.pos } });
              this.addLog(
                `ALERT: ${c.codeName} attacked by Pack ${wp.codeName}!${!c.escortInRange && c.escorts > 0 ? " (Escorts out of fuel!)" : ""}`,
                "danger"
              );
              if (c.hp <= 0) {
                sunkConvoys.push(c);
              }
            }
          }
        }
        if (c.hp > 0 && c.waypointIndex >= c.waypoints.length) {
          arrivedConvoys.push(c);
        }
      }
      for (const c of arrivedConvoys) {
        this.handleConvoyArrival(c);
      }
      for (const c of sunkConvoys) {
        this.handleConvoyLoss(c);
      }
      const deadIds = new Set([...arrivedConvoys, ...sunkConvoys].map((c) => c.id));
      if (deadIds.size > 0) {
        this.convoys = this.convoys.filter((c) => !deadIds.has(c.id));
      }
      for (const q of this.quotas) {
        if (q.completed || q.failed) continue;
        q.timeRemaining -= dt;
        if (q.timeRemaining <= 0) {
          q.failed = true;
          this.stats.quotasFailed += 1;
          this.lives = Math.max(0, this.lives - 1);
          this.morale = Math.max(0, this.morale - 14);
          this.addLog(`QUOTA FAILED: ${q.operationName} \u2014 Allied morale -14%!`, "danger");
          this.emit("event", { type: "quota_failed" });
          if (this.lives <= 0) {
            this.endGame(
              false,
              "Allied theater supply starvation: too many critical operational quotas went unfulfilled."
            );
            return;
          }
        }
      }
      this.quotas = this.quotas.filter((q) => !q.completed && !q.failed);
      this.quotaTimer -= dt;
      if (this.quotas.length < 2 && this.quotaTimer <= 8 || this.quotas.length < 3 && this.quotaTimer <= 0) {
        this.spawnNextQuota();
        this.quotaTimer = 24;
      }
      this.emit("stateChanged");
    }
    handleConvoyArrival(c) {
      this.stats.convoysArrived += 1;
      if (c.cargo === "SUPPLIES") this.merchantShips = Math.min(14, this.merchantShips + 1);
      this.escorts = Math.min(10, this.escorts + c.escorts);
      this.score += c.cargo === "SUPPLIES" ? 60 : 85;
      this.morale = Math.min(100, this.morale + 2.5);
      const quota = this.quotas.find((q) => q.theater === c.theater && !q.completed && !q.failed);
      if (quota) {
        if (c.cargo === "SUPPLIES") {
          quota.deliveredSupplies = Math.min(
            quota.requiredSupplies,
            quota.deliveredSupplies + c.cargoAmount
          );
        } else {
          quota.deliveredLanding = Math.min(
            quota.requiredLanding,
            quota.deliveredLanding + 1
          );
        }
        if (quota.deliveredSupplies >= quota.requiredSupplies && quota.deliveredLanding >= quota.requiredLanding) {
          quota.completed = true;
          this.stats.quotasCompleted += 1;
          this.score += 180;
          this.morale = Math.min(100, this.morale + 8);
          this.addLog(`QUOTA MET: ${quota.operationName}! (+180 pts, +8% Morale)`, "good");
          this.emit("event", { type: "quota_completed", pos: { ...c.pos } });
        }
      }
      this.addLog(`${c.codeName} arrived safely at ${PORTS[c.theater].shortLabel}.`, "good");
      this.emit("event", { type: "convoy_arrived", pos: { ...c.pos } });
    }
    handleConvoyLoss(c) {
      this.stats.convoysLost += 1;
      if (c.escorts > 0) this.escorts = Math.min(10, this.escorts + Math.max(0, c.escorts - 1));
      this.morale = Math.max(0, this.morale - 7);
      this.addLog(`${c.codeName} SUNK in the Atlantic! Morale -7%.`, "danger");
      this.emit("event", { type: "convoy_sunk", pos: { ...c.pos } });
    }
    endGame(victory, reason) {
      this.screen = "gameover";
      this.victory = victory;
      this.gameOverReason = reason;
      if (victory) {
        this.score += Math.round(this.morale * 5 + this.stats.quotasCompleted * 100);
      }
      this.emit("event", { type: "gameover", message: reason });
      this.emit("stateChanged");
    }
    getSnapshot() {
      const phase = WAR_PHASES[this.phaseIndex] ?? WAR_PHASES[0];
      const leadConvoy = this.convoys[0];
      return {
        screen: this.screen,
        victory: this.victory,
        gameOverReason: this.gameOverReason,
        score: Math.round(this.score),
        lives: this.lives,
        player: leadConvoy ? { x: leadConvoy.pos.x, y: leadConvoy.pos.y } : { x: 0.22, y: 0.56 },
        monthIndex: Number(this.monthIndex.toFixed(2)),
        dateLabel: formatCampaignDate(this.monthIndex),
        phaseIndex: this.phaseIndex,
        phaseName: phase.name,
        paused: this.paused,
        speed: this.speed,
        morale: Math.round(this.morale),
        suspicion: Math.round(this.suspicion),
        cipherBlackoutTimer: Math.ceil(this.cipherBlackoutTimer),
        supplies: Math.floor(this.supplies),
        merchantShips: this.merchantShips,
        escorts: this.escorts,
        landingCraft: this.landingCraft,
        tabulatorLevel: this.tabulatorLevel,
        escortFuelRange: Math.round(this.escortFuelRange * 100),
        reconCooldown: Math.ceil(this.reconCooldown),
        rationLevel: this.rationLevel,
        allocation: { ...this.allocation },
        convoys: this.convoys,
        wolfpacks: this.wolfpacks,
        storms: this.storms,
        intercepts: this.intercepts,
        reconFlights: this.reconFlights,
        quotas: this.quotas,
        logs: this.logs,
        stats: { ...this.stats }
      };
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindDomControls();
      this.sim.on("stateChanged", () => this.render(false));
      this.sim.on("event", (ev) => this.handleSimEvent(ev));
      this.render(true);
    }
    sim;
    audio;
    selectedTheater = "UK";
    selectedLane = "CENTER";
    selectedCargo = "SUPPLIES";
    selectedEscorts = 1;
    selectedFormation = "TIGHT";
    reconMode = false;
    selectedConvoyId = null;
    activeTab = "dispatch";
    lastUiSync = 0;
    el(id) {
      return document.getElementById(id);
    }
    bindDomControls() {
      const startAction = () => {
        this.sim.startGame();
        this.render(true);
        void this.audio.initAndUnlock().then(() => {
          this.audio.playSfx("wood_clack");
        });
      };
      this.el("btn-start-game").addEventListener("click", startAction);
      this.el("btn-restart-game").addEventListener("click", () => {
        this.audio.playSfx("paper_rustle");
        this.reconMode = false;
        this.selectedConvoyId = null;
        this.sim.reset("playing");
        this.render(true);
      });
      this.el("btn-help").addEventListener("click", () => {
        this.audio.playSfx("paper_rustle");
        this.el("help-modal").classList.remove("hidden");
      });
      this.el("btn-close-help").addEventListener("click", () => {
        this.audio.playSfx("paper_rustle");
        this.el("help-modal").classList.add("hidden");
      });
      this.el("btn-mute").addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.el("btn-mute").textContent = muted ? "MUTE" : "SFX";
      });
      this.el("btn-pause").addEventListener("click", () => {
        this.audio.playSfx("cipher_click");
        this.sim.setPaused(!this.sim.paused);
      });
      this.el("btn-speed-1").addEventListener("click", () => {
        this.audio.playSfx("cipher_click");
        this.sim.setSpeed(1);
      });
      this.el("btn-speed-2").addEventListener("click", () => {
        this.audio.playSfx("cipher_click");
        this.sim.setSpeed(2);
      });
      document.querySelectorAll(".desk-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tab = btn.dataset.tab;
          if (!tab) return;
          this.audio.playSfx("paper_rustle", { volume: 0.45 });
          this.setActiveTab(tab);
        });
      });
      const desk = this.el("ops-desk");
      this.el("desk-toggle-mobile").addEventListener("click", () => {
        this.audio.playSfx("paper_rustle", { volume: 0.5 });
        desk.classList.toggle("drawer-open");
      });
      this.bindButtonGroup("theater-select-group", "theater", (val) => {
        this.setSelectedTheater(val);
      });
      this.bindButtonGroup("lane-select-group", "lane", (val) => {
        this.setSelectedLane(val);
      });
      this.bindButtonGroup("cargo-select-group", "cargo", (val) => {
        this.selectedCargo = val;
        this.audio.playSfx("wood_clack", { volume: 0.45 });
        this.render(true);
      });
      this.bindButtonGroup("escort-select-group", "escorts", (val) => {
        this.selectedEscorts = Number(val);
        this.audio.playSfx("wood_clack", { volume: 0.45 });
        this.render(true);
      });
      this.bindButtonGroup("formation-select-group", "formation", (val) => {
        this.selectedFormation = val;
        this.audio.playSfx("wood_clack", { volume: 0.45 });
        this.render(true);
      });
      this.el("btn-dispatch-convoy").addEventListener("click", () => {
        const convoy = this.sim.dispatchConvoy(
          this.selectedTheater,
          this.selectedLane,
          this.selectedCargo,
          this.selectedEscorts,
          this.selectedFormation
        );
        if (convoy) {
          this.audio.playSfx("wood_clack");
          this.el("ops-desk").classList.remove("drawer-open");
        } else {
          this.audio.playSfx("alert_chime", { volume: 0.45 });
        }
        this.render(true);
      });
      this.el("btn-recon-flight").addEventListener("click", () => {
        if (this.sim.reconCooldown > 0) return;
        this.reconMode = !this.reconMode;
        this.selectedConvoyId = null;
        this.audio.playSfx("radar_ping", { volume: 0.5 });
        if (this.reconMode) {
          this.el("ops-desk").classList.remove("drawer-open");
        }
        this.render(true);
      });
      this.el("btn-cancel-mode").addEventListener("click", () => {
        this.reconMode = false;
        this.selectedConvoyId = null;
        this.render(true);
      });
      this.bindButtonGroup("ration-select-group", "ration", (val) => {
        this.audio.playSfx("cipher_click");
        this.sim.setRationLevel(val);
        this.render(true);
      });
      const sliders = [
        { id: "alloc-munitions", key: "munitions" },
        { id: "alloc-ships", key: "ships" },
        { id: "alloc-escorts", key: "escorts" },
        { id: "alloc-intel", key: "intel" }
      ];
      for (const s of sliders) {
        this.el(s.id).addEventListener("input", (e) => {
          const val = Number(e.target.value);
          this.sim.setAllocation(s.key, val);
        });
      }
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.code === "Space") {
          e.preventDefault();
          this.sim.setPaused(!this.sim.paused);
        } else if (e.key === "1") {
          this.sim.setSpeed(1);
        } else if (e.key === "2") {
          this.sim.setSpeed(2);
        } else if (e.key.toLowerCase() === "r" && this.sim.reconCooldown <= 0) {
          this.reconMode = !this.reconMode;
          this.render(true);
        } else if (e.key === "Escape") {
          this.reconMode = false;
          this.selectedConvoyId = null;
          this.el("help-modal").classList.add("hidden");
          this.render(true);
        }
      });
    }
    bindButtonGroup(containerId, dataAttr, onSelect) {
      const group = this.el(containerId);
      group.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset[dataAttr];
          if (val !== void 0) onSelect(val);
        });
      });
    }
    setActiveTab(tab) {
      this.activeTab = tab;
      document.querySelectorAll(".desk-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.tab === tab);
      });
      document.querySelectorAll(".tab-pane").forEach((p) => {
        p.classList.toggle("active", p.id === `pane-${tab}`);
      });
    }
    setSelectedTheater(theater) {
      this.selectedTheater = theater;
      this.audio.playSfx("wood_clack", { volume: 0.45 });
      this.render(true);
    }
    setSelectedLane(lane) {
      this.selectedLane = lane;
      this.audio.playSfx("wood_clack", { volume: 0.45 });
      this.render(true);
    }
    handleReconTarget(pos) {
      if (this.sim.dispatchReconFlight(pos)) {
        this.reconMode = false;
        this.audio.playSfx("radar_ping");
        this.render(true);
      }
    }
    setSelectedConvoy(convoyId) {
      this.selectedConvoyId = convoyId;
      if (convoyId !== null) {
        this.audio.playSfx("wood_clack", { volume: 0.5 });
      }
      this.render(true);
    }
    handleSimEvent(ev) {
      if (ev.type === "convoy_arrived" || ev.type === "quota_completed") {
        this.audio.playSfx("convoy_arrive");
      } else if (ev.type === "convoy_attacked" || ev.type === "convoy_sunk") {
        this.audio.playSfx("torpedo_hit");
      } else if (ev.type === "intercept_arrived") {
        this.audio.playSfx("cipher_click");
      } else if (ev.type === "intercept_decrypted" || ev.type === "recon_ping") {
        this.audio.playSfx("radar_ping");
      } else if (ev.type === "suspicion_spike" || ev.type === "cipher_blackout" || ev.type === "quota_failed") {
        this.audio.playSfx("alert_chime");
      }
    }
    render(force = false) {
      const now = performance.now();
      if (!force && now - this.lastUiSync < 120) return;
      this.lastUiSync = now;
      const st = this.sim.getSnapshot();
      this.el("title-modal").classList.toggle("hidden", st.screen !== "title");
      this.el("hud-root").classList.toggle("hud-hidden", st.screen === "title");
      this.el("gameover-modal").classList.toggle("hidden", st.screen !== "gameover");
      if (st.screen === "gameover") {
        this.el("gameover-stamp").textContent = st.victory ? "VICTORY // 1945" : "OPERATIONS HALTED";
        this.el("gameover-title").textContent = st.victory ? "ALLIED VICTORY \u2014 MAY 1945" : "LOGISTICS LINE COLLAPSED";
        this.el("gameover-reason").textContent = st.gameOverReason;
        this.el("go-score").textContent = String(st.score);
        this.el("go-arrived").textContent = String(st.stats.convoysArrived);
        this.el("go-quotas").textContent = String(st.stats.quotasCompleted);
        this.el("go-decrypted").textContent = String(st.stats.interceptsDecrypted);
      }
      this.el("hud-date").textContent = st.dateLabel;
      this.el("hud-phase").textContent = st.phaseName;
      this.el("hud-morale").textContent = `${st.morale}%`;
      const moraleBar = this.el("bar-morale");
      moraleBar.style.width = `${st.morale}%`;
      moraleBar.style.backgroundColor = st.morale > 50 ? "#69a86d" : st.morale > 25 ? "#d99b38" : "#c9473b";
      this.el("hud-suspicion").textContent = st.cipherBlackoutTimer > 0 ? `BLK ${st.cipherBlackoutTimer}s` : `${st.suspicion}%`;
      const suspBar = this.el("bar-suspicion");
      suspBar.style.width = `${st.cipherBlackoutTimer > 0 ? 100 : st.suspicion}%`;
      suspBar.style.backgroundColor = st.cipherBlackoutTimer > 0 || st.suspicion >= 75 ? "#c9473b" : "#d99b38";
      this.el("hud-supplies").textContent = String(st.supplies);
      this.el("hud-ships").textContent = String(st.merchantShips);
      this.el("hud-escorts").textContent = String(st.escorts);
      this.el("hud-landing").textContent = String(st.landingCraft);
      this.el("dispatch-stock-mini").textContent = `SUP ${st.supplies} | SHP ${st.merchantShips} | LST ${st.landingCraft}`;
      this.el("escort-range-label").textContent = `Reach: ${st.escortFuelRange}%`;
      this.el("hud-score").textContent = `SCORE ${st.score}`;
      this.el("btn-pause").classList.toggle("active", st.paused);
      this.el("btn-speed-1").classList.toggle("active", !st.paused && st.speed === 1);
      this.el("btn-speed-2").classList.toggle("active", !st.paused && st.speed === 2);
      const banner = this.el("mode-banner");
      const bannerText = this.el("mode-banner-text");
      const cancelBtn = this.el("btn-cancel-mode");
      if (this.reconMode) {
        banner.className = "visible recon-mode";
        bannerText.textContent = "RECON FLIGHT: TAP ANY SEA SECTOR OR WOLFPACK TO SWEEP";
        cancelBtn.style.display = "inline-block";
      } else if (this.selectedConvoyId !== null) {
        const convoy = st.convoys.find((c) => c.id === this.selectedConvoyId);
        if (convoy) {
          banner.className = "visible recon-mode";
          bannerText.textContent = `REROUTING ${convoy.codeName}: TAP A LANE WAYPOINT NODE`;
          cancelBtn.style.display = "inline-block";
        } else {
          this.selectedConvoyId = null;
          banner.className = "";
        }
      } else if (st.cipherBlackoutTimer > 0) {
        banner.className = "visible";
        bannerText.textContent = `CIPHER BLACKOUT (${st.cipherBlackoutTimer}s) \u2014 ENEMY ROTORS CHANGED!`;
        cancelBtn.style.display = "none";
      } else {
        banner.className = "";
      }
      this.syncGroupSelected("theater-select-group", "theater", this.selectedTheater);
      this.syncGroupSelected("lane-select-group", "lane", this.selectedLane);
      this.syncGroupSelected("cargo-select-group", "cargo", this.selectedCargo);
      this.syncGroupSelected("escort-select-group", "escorts", String(this.selectedEscorts));
      this.syncGroupSelected("formation-select-group", "formation", this.selectedFormation);
      this.syncGroupSelected("ration-select-group", "ration", st.rationLevel);
      const dispatchCheck = this.sim.canDispatch(this.selectedCargo, this.selectedEscorts);
      const dispatchBtn = this.el("btn-dispatch-convoy");
      dispatchBtn.disabled = !dispatchCheck.ok;
      dispatchBtn.textContent = dispatchCheck.ok ? `DISPATCH TO ${PORTS[this.selectedTheater].shortLabel}` : dispatchCheck.reason ?? "UNAVAILABLE";
      const reconBtn = this.el("btn-recon-flight");
      reconBtn.disabled = st.reconCooldown > 0;
      reconBtn.classList.toggle("active", this.reconMode);
      this.el("recon-cd-label").textContent = st.reconCooldown > 0 ? `${st.reconCooldown}s` : "READY";
      const pendingIntercepts = st.intercepts.filter((i) => !i.decrypted);
      const cipherBadge = this.el("badge-cipher");
      cipherBadge.textContent = String(pendingIntercepts.length);
      cipherBadge.classList.toggle("show", pendingIntercepts.length > 0);
      this.el("hud-tab-lvl").textContent = String(st.tabulatorLevel);
      this.el("hud-blackout").textContent = st.cipherBlackoutTimer > 0 ? `${st.cipherBlackoutTimer}s` : "NONE";
      this.el("cipher-status-tag").textContent = st.cipherBlackoutTimer > 0 ? "BLACKOUT" : "ONLINE";
      this.renderInterceptList(st.intercepts, st.cipherBlackoutTimer > 0);
      this.el("ration-effect-label").textContent = RATION_EFFECTS[st.rationLevel].label;
      this.el("alloc-munitions").value = String(st.allocation.munitions);
      this.el("alloc-ships").value = String(st.allocation.ships);
      this.el("alloc-escorts").value = String(st.allocation.escorts);
      this.el("alloc-intel").value = String(st.allocation.intel);
      this.el("val-alloc-munitions").textContent = `${st.allocation.munitions}%`;
      this.el("val-alloc-ships").textContent = `${st.allocation.ships}%`;
      this.el("val-alloc-escorts").textContent = `${st.allocation.escorts}%`;
      this.el("val-alloc-intel").textContent = `${st.allocation.intel}%`;
      const urgentCount = st.quotas.filter((q) => q.timeRemaining < 18).length;
      const quotaBadge = this.el("badge-theaters");
      quotaBadge.textContent = String(st.quotas.length);
      quotaBadge.classList.toggle("show", st.quotas.length > 0);
      quotaBadge.style.backgroundColor = urgentCount > 0 ? "#c9473b" : "#8e6c2e";
      this.renderQuotaList(st.quotas);
      const logContainer = this.el("ops-log");
      logContainer.innerHTML = st.logs.slice(0, 3).map((l) => `<div class="log-line ${l.tone}">${l.text}</div>`).join("");
    }
    syncGroupSelected(containerId, dataAttr, activeValue) {
      const group = this.el(containerId);
      group.querySelectorAll("button").forEach((btn) => {
        btn.classList.toggle("selected", btn.dataset[dataAttr] === activeValue);
      });
    }
    renderInterceptList(intercepts, blackout) {
      const container = this.el("intercept-list");
      const pending = intercepts.filter((i) => !i.decrypted);
      if (pending.length === 0) {
        container.innerHTML = `<div class="dossier-card"><div class="helper-text">No undecrypted radio signals on desk. Monitoring North Atlantic frequencies...</div></div>`;
        return;
      }
      container.innerHTML = "";
      for (const item of pending) {
        const card = document.createElement("div");
        card.className = "intercept-item";
        const pct = Math.round(item.progress);
        card.innerHTML = `
        <div class="card-title"><span>${item.source} INTERCEPT #${item.id}</span><span>${Math.ceil(item.ttl)}s</span></div>
        <div class="intercept-code">${item.codeText}</div>
        <div class="intercept-bar"><div class="intercept-bar-fill" style="width:${pct}%"></div></div>
      `;
        const btn = document.createElement("button");
        btn.className = "decrypt-btn";
        btn.disabled = blackout;
        btn.textContent = item.decrypting ? `BOOST ROTORS (${pct}%)` : "RUN TABULATOR DECRYPT";
        btn.addEventListener("click", () => {
          this.audio.playSfx("cipher_click");
          this.sim.startDecrypting(item.id);
          this.render(true);
        });
        card.appendChild(btn);
        container.appendChild(card);
      }
    }
    renderQuotaList(quotas) {
      const container = this.el("quota-list");
      if (quotas.length === 0) {
        container.innerHTML = `<div class="dossier-card"><div class="helper-text">All current theater quotas satisfied! Awaiting High Command orders.</div></div>`;
        return;
      }
      container.innerHTML = quotas.map((q) => {
        const supPct = q.requiredSupplies > 0 ? q.deliveredSupplies / q.requiredSupplies : 1;
        const lstPct = q.requiredLanding > 0 ? q.deliveredLanding / q.requiredLanding : 1;
        const pct = Math.round((supPct + lstPct) / 2 * 100);
        const urgent = q.timeRemaining < 18;
        return `
          <div class="quota-item ${urgent ? "urgent" : ""}">
            <div class="quota-head">
              <span>${q.operationName}</span>
              <span class="quota-timer">${Math.ceil(q.timeRemaining)}s</span>
            </div>
            <div class="helper-text" style="color:#d9cfb8;">
              Theater: <b>${PORTS[q.theater].shortLabel}</b> &bull;
              SUP ${q.deliveredSupplies}/${q.requiredSupplies}${q.requiredLanding > 0 ? ` &bull; LST ${q.deliveredLanding}/${q.requiredLanding}` : ""}
            </div>
            <div class="quota-bar"><div class="quota-bar-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join("");
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const sim = new GameSimulation();
    const audio = new AudioController();
    const hud = new HudController(sim, audio);
    const scene = new PlottingTableScene();
    scene.bind(sim, {
      getSelectedTheater: () => hud.selectedTheater,
      getSelectedLane: () => hud.selectedLane,
      isReconMode: () => hud.reconMode,
      onMapClickPort: (theater) => hud.setSelectedTheater(theater),
      onMapClickLane: (lane) => hud.setSelectedLane(lane),
      onMapClickRecon: (pos) => hud.handleReconTarget(pos),
      onSelectConvoy: (id) => hud.setSelectedConvoy(id),
      getSelectedConvoyId: () => hud.selectedConvoyId
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#161c20",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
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
        hud.render(true);
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      start() {
        sim.startGame();
        hud.render(true);
      },
      restart() {
        sim.reset("playing");
        hud.render(true);
      }
    };
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXE2REhIWi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvUGxvdHRpbmdUYWJsZVNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgUGxvdHRpbmdUYWJsZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvUGxvdHRpbmdUYWJsZVNjZW5lJztcbmltcG9ydCB7IEdhbWVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IEdhbWVTaW11bGF0aW9uKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvQ29udHJvbGxlcigpO1xuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcblxuICBjb25zdCBzY2VuZSA9IG5ldyBQbG90dGluZ1RhYmxlU2NlbmUoKTtcbiAgc2NlbmUuYmluZChzaW0sIHtcbiAgICBnZXRTZWxlY3RlZFRoZWF0ZXI6ICgpID0+IGh1ZC5zZWxlY3RlZFRoZWF0ZXIsXG4gICAgZ2V0U2VsZWN0ZWRMYW5lOiAoKSA9PiBodWQuc2VsZWN0ZWRMYW5lLFxuICAgIGlzUmVjb25Nb2RlOiAoKSA9PiBodWQucmVjb25Nb2RlLFxuICAgIG9uTWFwQ2xpY2tQb3J0OiAodGhlYXRlcikgPT4gaHVkLnNldFNlbGVjdGVkVGhlYXRlcih0aGVhdGVyKSxcbiAgICBvbk1hcENsaWNrTGFuZTogKGxhbmUpID0+IGh1ZC5zZXRTZWxlY3RlZExhbmUobGFuZSksXG4gICAgb25NYXBDbGlja1JlY29uOiAocG9zKSA9PiBodWQuaGFuZGxlUmVjb25UYXJnZXQocG9zKSxcbiAgICBvblNlbGVjdENvbnZveTogKGlkKSA9PiBodWQuc2V0U2VsZWN0ZWRDb252b3koaWQpLFxuICAgIGdldFNlbGVjdGVkQ29udm95SWQ6ICgpID0+IGh1ZC5zZWxlY3RlZENvbnZveUlkLFxuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzE2MWMyMCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChldmVudCkgPT4ge1xuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBkZWJ1Z2dpbmdcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIGh1ZC5yZW5kZXIodHJ1ZSk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0KCkge1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgICAgaHVkLnJlbmRlcih0cnVlKTtcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBzaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIGh1ZC5yZW5kZXIodHJ1ZSk7XG4gICAgfSxcbiAgfTtcbn1cblxuYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICd3b29kX2NsYWNrJ1xuICB8ICdjaXBoZXJfY2xpY2snXG4gIHwgJ3JhZGFyX3BpbmcnXG4gIHwgJ3BhcGVyX3J1c3RsZSdcbiAgfCAnYWxlcnRfY2hpbWUnXG4gIHwgJ2NvbnZveV9hcnJpdmUnXG4gIHwgJ3RvcnBlZG9faGl0JztcblxuZXhwb3J0IGNsYXNzIEF1ZGlvQ29udHJvbGxlciB7XG4gIHByaXZhdGUgcmVhZG9ubHkgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnY29udm95X2NpcGhlcl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdEFuZFVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9vcHNfcm9vbV9iZ20ubXAzJyxcbiAgICAgICAgd29vZF9jbGFjazogJ2Fzc2V0cy9hdWRpby93b29kX2NsYWNrLndhdicsXG4gICAgICAgIGNpcGhlcl9jbGljazogJ2Fzc2V0cy9hdWRpby9jaXBoZXJfY2xpY2sud2F2JyxcbiAgICAgICAgcmFkYXJfcGluZzogJ2Fzc2V0cy9hdWRpby9yYWRhcl9waW5nLndhdicsXG4gICAgICAgIHBhcGVyX3J1c3RsZTogJ2Fzc2V0cy9hdWRpby9wYXBlcl9ydXN0bGUud2F2JyxcbiAgICAgICAgYWxlcnRfY2hpbWU6ICdhc3NldHMvYXVkaW8vYWxlcnRfY2hpbWUud2F2JyxcbiAgICAgICAgY29udm95X2Fycml2ZTogJ2Fzc2V0cy9hdWRpby9jb252b3lfYXJyaXZlLndhdicsXG4gICAgICAgIHRvcnBlZG9faGl0OiAnYXNzZXRzL2F1ZGlvL3RvcnBlZG9faGl0LndhdicsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDcwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5U2Z4KGtleTogU2Z4S2V5LCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIHtcbiAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuNyxcbiAgICAgIGppdHRlcjogb3B0cz8uaml0dGVyID8/IDAuMDYsXG4gICAgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGJ1aWxkUm91dGVXYXlwb2ludHMsIExBTkVfV0FZUE9JTlRTLCBQT1JUUyB9IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IHsgR2FtZVNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IExhbmVJZCwgU2ltRXZlbnQsIFRoZWF0ZXJJZCwgVmVjMiB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBQbG90dGluZ0NhbGxiYWNrcyB7XG4gIGdldFNlbGVjdGVkVGhlYXRlcjogKCkgPT4gVGhlYXRlcklkO1xuICBnZXRTZWxlY3RlZExhbmU6ICgpID0+IExhbmVJZDtcbiAgaXNSZWNvbk1vZGU6ICgpID0+IGJvb2xlYW47XG4gIG9uTWFwQ2xpY2tQb3J0OiAodGhlYXRlcjogVGhlYXRlcklkKSA9PiB2b2lkO1xuICBvbk1hcENsaWNrTGFuZTogKGxhbmU6IExhbmVJZCkgPT4gdm9pZDtcbiAgb25NYXBDbGlja1JlY29uOiAocG9zOiBWZWMyKSA9PiB2b2lkO1xuICBvblNlbGVjdENvbnZveTogKGNvbnZveUlkOiBudW1iZXIgfCBudWxsKSA9PiB2b2lkO1xuICBnZXRTZWxlY3RlZENvbnZveUlkOiAoKSA9PiBudW1iZXIgfCBudWxsO1xufVxuXG5pbnRlcmZhY2UgQnVyc3RFZmZlY3Qge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgcmFkaXVzOiBudW1iZXI7XG4gIG1heFJhZGl1czogbnVtYmVyO1xuICBjb2xvcjogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgUGxvdHRpbmdUYWJsZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBHYW1lU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBjYiE6IFBsb3R0aW5nQ2FsbGJhY2tzO1xuXG4gIHByaXZhdGUgY2hhcnRJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBncmlkR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGxhbmVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcmFkYXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZnhHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBwb3J0TGFiZWxzOiBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dD4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgY29udm95U3ByaXRlczogTWFwPFxuICAgIG51bWJlcixcbiAgICB7XG4gICAgICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gICAgICBzaGlwOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gICAgICBlc2NvcnQxOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gICAgICBlc2NvcnQyOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gICAgICBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gICAgfVxuICA+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIHdvbGZwYWNrU3ByaXRlczogTWFwPFxuICAgIG51bWJlcixcbiAgICB7IGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjsgaWNvbjogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlOyBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQgfVxuICA+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIHN0b3JtU3ByaXRlczogTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSByZWNvblNwcml0ZXM6IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4gPSBuZXcgTWFwKCk7XG5cbiAgcHJpdmF0ZSBidXJzdHM6IEJ1cnN0RWZmZWN0W10gPSBbXTtcbiAgcHJpdmF0ZSByYWRhckFuZ2xlID0gMDtcblxuICAvLyBDaGFydCBzY3JlZW4tc3BhY2UgYm91bmRzXG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogMCwgdzogODAwLCBoOiA0NTAgfTtcblxuICBwcml2YXRlIHNpbUV2ZW50SGFuZGxlcj86IChldjogU2ltRXZlbnQpID0+IHZvaWQ7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ1Bsb3R0aW5nVGFibGVTY2VuZScpO1xuICB9XG5cbiAgcHVibGljIGJpbmQoc2ltOiBHYW1lU2ltdWxhdGlvbiwgY2I6IFBsb3R0aW5nQ2FsbGJhY2tzKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5jYiA9IGNiO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2F0bGFudGljX2NoYXJ0JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9hdGxhbnRpY19jaGFydC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvbnZveV9ibG9jaycsICdhc3NldHMvc3ByaXRlcy9jb252b3lfYmxvY2sucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdlc2NvcnRfYmxvY2snLCAnYXNzZXRzL3Nwcml0ZXMvZXNjb3J0X2Jsb2NrLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndWJvYXRfdG9rZW4nLCAnYXNzZXRzL3Nwcml0ZXMvdWJvYXRfdG9rZW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyZWNvbl9wbGFuZScsICdhc3NldHMvc3ByaXRlcy9yZWNvbl9wbGFuZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N0b3JtX2Nsb3VkJywgJ2Fzc2V0cy9zcHJpdGVzL3N0b3JtX2Nsb3VkLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIFJlc2V0IHBlci1ydW4gY29sbGVjdGlvbnMgc2FmZWx5IG9uIHNjZW5lIGNyZWF0ZS9yZXN0YXJ0XG4gICAgdGhpcy5wb3J0TGFiZWxzLmNsZWFyKCk7XG4gICAgdGhpcy5jb252b3lTcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy53b2xmcGFja1Nwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLnN0b3JtU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMucmVjb25TcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5idXJzdHMgPSBbXTtcbiAgICB0aGlzLnJhZGFyQW5nbGUgPSAwO1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjMTYxYzIwJyk7XG5cbiAgICB0aGlzLmNoYXJ0SW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYXRsYW50aWNfY2hhcnQnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuICAgIHRoaXMuZ3JpZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5sYW5lR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcbiAgICB0aGlzLnJhZGFyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg2KTtcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyNSk7XG5cbiAgICAvLyBQb3J0IG1hcmtlcnMgJiBjcmlzcCBiYWNrZWQgbGFiZWxzXG4gICAgZm9yIChjb25zdCBwb3J0IG9mIE9iamVjdC52YWx1ZXMoUE9SVFMpKSB7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIHBvcnQuc2hvcnRMYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogcG9ydC5raW5kID09PSAnc291cmNlJyA/ICcjZjVlN2M0JyA6ICcjZmZlMjljJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDE4LCAyNCwgMjIsIDAuODIpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDApXG4gICAgICAgIC5zZXREZXB0aCgxOCk7XG4gICAgICB0aGlzLnBvcnRMYWJlbHMuc2V0KHBvcnQuaWQsIGxhYmVsKTtcbiAgICB9XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5oYW5kbGVQb2ludGVyRG93bihwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbUV2ZW50SGFuZGxlciA9IChldjogU2ltRXZlbnQpID0+IHRoaXMuaGFuZGxlU2ltRXZlbnQoZXYpO1xuICAgIHRoaXMuc2ltLm9uKCdldmVudCcsIHRoaXMuc2ltRXZlbnRIYW5kbGVyKTtcblxuICAgIHRoaXMucmVzaXplSGFuZGxlciA9ICgpID0+IHRoaXMubGF5b3V0TWFwKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgaWYgKHRoaXMuc2ltRXZlbnRIYW5kbGVyKSB0aGlzLnNpbS5vZmYoJ2V2ZW50JywgdGhpcy5zaW1FdmVudEhhbmRsZXIpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5sYXlvdXRNYXAoKTtcbiAgfVxuXG4gIHByaXZhdGUgbGFzdExheW91dFNjcmVlbjogc3RyaW5nID0gJyc7XG5cbiAgcHJpdmF0ZSBsYXlvdXRNYXAoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIHRoaXMubGFzdExheW91dFNjcmVlbiA9IHRoaXMuc2ltLnNjcmVlbjtcblxuICAgIGNvbnN0IGlzVGl0bGUgPSB0aGlzLnNpbS5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgY29tcGFjdCA9IHcgPD0gNzYwIHx8IGggPD0gNDQwO1xuICAgIGNvbnN0IHRvcEJhckggPSBpc1RpdGxlID8gMCA6IHcgPD0gOTYwID8gKGNvbXBhY3QgPyA0NCA6IDQ4KSA6IDU0O1xuICAgIGNvbnN0IGRlc2tXID0gaXNUaXRsZSB8fCBjb21wYWN0ID8gMCA6IHcgPD0gOTYwID8gMjkyIDogMzMyO1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjQwLCB3IC0gZGVza1cpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDIwMCwgaCAtIHRvcEJhckgpO1xuXG4gICAgLy8gRml0IDI6MSBjaGFydCBjbGVhbmx5IHdoaWxlIGZpbGxpbmcgdGhlIHBsb3R0aW5nIHRhYmxlIGdlbmVyb3VzbHlcbiAgICBjb25zdCBjaGFydEFzcGVjdCA9IDIwNDggLyAxMDI0O1xuICAgIGxldCBkcmF3VyA9IGF2YWlsVztcbiAgICBsZXQgZHJhd0ggPSBkcmF3VyAvIGNoYXJ0QXNwZWN0O1xuICAgIGlmIChkcmF3SCA8IGF2YWlsSCkge1xuICAgICAgZHJhd0ggPSBhdmFpbEg7XG4gICAgICBkcmF3VyA9IGRyYXdIICogY2hhcnRBc3BlY3Q7XG4gICAgfVxuICAgIC8vIENsYW1wIGhvcml6b250YWwgb3ZlcmZsb3cgc28gYm90aCBOb3J0aCBBbWVyaWNhICYgRXVyb3BlIHN0YXkgZnVsbHkgdmlzaWJsZVxuICAgIGlmIChkcmF3VyA+IGF2YWlsVyAqIDEuMDQpIHtcbiAgICAgIGRyYXdXID0gYXZhaWxXO1xuICAgICAgZHJhd0ggPSBkcmF3VyAvIGNoYXJ0QXNwZWN0O1xuICAgIH1cblxuICAgIGNvbnN0IGN4ID0gYXZhaWxXICogMC41O1xuICAgIGNvbnN0IGN5ID0gdG9wQmFySCArIGF2YWlsSCAqIDAuNTtcblxuICAgIHRoaXMuY2hhcnRJbWFnZS5zZXRQb3NpdGlvbihjeCwgY3kpLnNldERpc3BsYXlTaXplKGRyYXdXLCBkcmF3SCk7XG4gICAgdGhpcy5tYXBSZWN0ID0ge1xuICAgICAgeDogY3ggLSBkcmF3VyAqIDAuNSxcbiAgICAgIHk6IGN5IC0gZHJhd0ggKiAwLjUsXG4gICAgICB3OiBkcmF3VyxcbiAgICAgIGg6IGRyYXdILFxuICAgIH07XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgbGFiZWxdIG9mIHRoaXMucG9ydExhYmVscy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnRvU2NyZWVuKFBPUlRTW2lkXS5wb3MpO1xuICAgICAgbGFiZWwuc2V0UG9zaXRpb24ocC54LCBwLnkgKyAxMCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0b1NjcmVlbihwb3M6IFZlYzIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcFJlY3QueCArIHBvcy54ICogdGhpcy5tYXBSZWN0LncsXG4gICAgICB5OiB0aGlzLm1hcFJlY3QueSArIHBvcy55ICogdGhpcy5tYXBSZWN0LmgsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgdG9Ob3JtYWxpemVkKHN4OiBudW1iZXIsIHN5OiBudW1iZXIpOiBWZWMyIHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogKHN4IC0gdGhpcy5tYXBSZWN0LngpIC8gTWF0aC5tYXgoMSwgdGhpcy5tYXBSZWN0LncpLFxuICAgICAgeTogKHN5IC0gdGhpcy5tYXBSZWN0LnkpIC8gTWF0aC5tYXgoMSwgdGhpcy5tYXBSZWN0LmgpLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVBvaW50ZXJEb3duKHN4OiBudW1iZXIsIHN5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAoc3ggPCB0aGlzLm1hcFJlY3QueCB8fCBzeCA+IHRoaXMubWFwUmVjdC54ICsgdGhpcy5tYXBSZWN0LncpIHJldHVybjtcbiAgICBpZiAoc3kgPCB0aGlzLm1hcFJlY3QueSB8fCBzeSA+IHRoaXMubWFwUmVjdC55ICsgdGhpcy5tYXBSZWN0LmgpIHJldHVybjtcblxuICAgIGNvbnN0IG5vcm0gPSB0aGlzLnRvTm9ybWFsaXplZChzeCwgc3kpO1xuXG4gICAgLy8gMS4gUmVjb24gdGFyZ2V0aW5nIG1vZGVcbiAgICBpZiAodGhpcy5jYi5pc1JlY29uTW9kZSgpKSB7XG4gICAgICB0aGlzLmNiLm9uTWFwQ2xpY2tSZWNvbihub3JtKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAyLiBDbGljayBvbiBhIHRoZWF0ZXIgcG9ydCB0byBzd2l0Y2ggZGVzdGluYXRpb25cbiAgICBmb3IgKGNvbnN0IHBvcnQgb2YgT2JqZWN0LnZhbHVlcyhQT1JUUykpIHtcbiAgICAgIGlmIChwb3J0LmtpbmQgPT09ICd0aGVhdGVyJyAmJiBwb3J0LnRoZWF0ZXJJZCkge1xuICAgICAgICBjb25zdCBzcCA9IHRoaXMudG9TY3JlZW4ocG9ydC5wb3MpO1xuICAgICAgICBpZiAoTWF0aC5oeXBvdChzcC54IC0gc3gsIHNwLnkgLSBzeSkgPCAzMikge1xuICAgICAgICAgIHRoaXMuY2Iub25NYXBDbGlja1BvcnQocG9ydC50aGVhdGVySWQpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIENsaWNrIG9uIGFuIGFjdGl2ZSBjb252b3kgdG8gc2VsZWN0IGl0IGZvciBtaWQtdm95YWdlIHJlcm91dGluZ1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLnNpbS5jb252b3lzKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMudG9TY3JlZW4oYy5wb3MpO1xuICAgICAgaWYgKE1hdGguaHlwb3Qoc3AueCAtIHN4LCBzcC55IC0gc3kpIDwgMjgpIHtcbiAgICAgICAgdGhpcy5jYi5vblNlbGVjdENvbnZveShjLmlkKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIENsaWNrIG9uIGEgbGFuZSB3YXlwb2ludCBub2RlOiByZXJvdXRlIHNlbGVjdGVkIGNvbnZveSBvciBzZWxlY3QgbGFuZVxuICAgIGNvbnN0IGxhbmVzOiBMYW5lSWRbXSA9IFsnTk9SVEgnLCAnQ0VOVEVSJywgJ1NPVVRIJ107XG4gICAgZm9yIChjb25zdCBsYW5lIG9mIGxhbmVzKSB7XG4gICAgICBjb25zdCBwdHMgPSBMQU5FX1dBWVBPSU5UU1tsYW5lXTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHNwID0gdGhpcy50b1NjcmVlbihwdHNbaV0pO1xuICAgICAgICBpZiAoTWF0aC5oeXBvdChzcC54IC0gc3gsIHNwLnkgLSBzeSkgPCAyNikge1xuICAgICAgICAgIGNvbnN0IHNlbENvbnZveSA9IHRoaXMuY2IuZ2V0U2VsZWN0ZWRDb252b3lJZCgpO1xuICAgICAgICAgIGlmIChzZWxDb252b3kgIT09IG51bGwpIHtcbiAgICAgICAgICAgIHRoaXMuc2ltLnJlcm91dGVDb252b3koc2VsQ29udm95LCBwdHNbaV0pO1xuICAgICAgICAgICAgdGhpcy5jYi5vblNlbGVjdENvbnZveShudWxsKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5jYi5vbk1hcENsaWNrTGFuZShsYW5lKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5jYi5vblNlbGVjdENvbnZveShudWxsKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlU2ltRXZlbnQoZXY6IFNpbUV2ZW50KTogdm9pZCB7XG4gICAgaWYgKCFldi5wb3MpIHJldHVybjtcbiAgICBjb25zdCBzcCA9IHRoaXMudG9TY3JlZW4oZXYucG9zKTtcbiAgICBpZiAoZXYudHlwZSA9PT0gJ3JlY29uX3BpbmcnKSB7XG4gICAgICB0aGlzLmJ1cnN0cy5wdXNoKHsgeDogc3AueCwgeTogc3AueSwgcmFkaXVzOiA2LCBtYXhSYWRpdXM6IDg4LCBjb2xvcjogMHg3ZmQ4ZmYsIGFscGhhOiAwLjkgfSk7XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnY29udm95X2F0dGFja2VkJyB8fCBldi50eXBlID09PSAnY29udm95X3N1bmsnKSB7XG4gICAgICB0aGlzLmJ1cnN0cy5wdXNoKHtcbiAgICAgICAgeDogc3AueCxcbiAgICAgICAgeTogc3AueSxcbiAgICAgICAgcmFkaXVzOiA1LFxuICAgICAgICBtYXhSYWRpdXM6IGV2LnR5cGUgPT09ICdjb252b3lfc3VuaycgPyA1NiA6IDM2LFxuICAgICAgICBjb2xvcjogMHhlMzUyNDQsXG4gICAgICAgIGFscGhhOiAwLjk1LFxuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnY29udm95X2Fycml2ZWQnIHx8IGV2LnR5cGUgPT09ICdxdW90YV9jb21wbGV0ZWQnKSB7XG4gICAgICB0aGlzLmJ1cnN0cy5wdXNoKHsgeDogc3AueCwgeTogc3AueSwgcmFkaXVzOiA2LCBtYXhSYWRpdXM6IDQ4LCBjb2xvcjogMHg4YmUwOGYsIGFscGhhOiAwLjkgfSk7XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnaW50ZXJjZXB0X2RlY3J5cHRlZCcpIHtcbiAgICAgIHRoaXMuYnVyc3RzLnB1c2goeyB4OiBzcC54LCB5OiBzcC55LCByYWRpdXM6IDgsIG1heFJhZGl1czogNjQsIGNvbG9yOiAweGYyYjg0YiwgYWxwaGE6IDAuOSB9KTtcbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIGlmICh0aGlzLmxhc3RMYXlvdXRTY3JlZW4gIT09IHRoaXMuc2ltLnNjcmVlbikge1xuICAgICAgdGhpcy5sYXlvdXRNYXAoKTtcbiAgICB9XG5cbiAgICB0aGlzLnJhZGFyQW5nbGUgKz0gZHQgKiAwLjk7XG4gICAgdGhpcy5kcmF3R3JpZEFuZFJhZGFyKCk7XG4gICAgdGhpcy5kcmF3U2VhTGFuZXMoKTtcbiAgICB0aGlzLnN5bmNTdG9ybXMoKTtcbiAgICB0aGlzLnN5bmNXb2xmcGFja3MoKTtcbiAgICB0aGlzLnN5bmNDb252b3lzKCk7XG4gICAgdGhpcy5zeW5jUmVjb25GbGlnaHRzKCk7XG4gICAgdGhpcy5kcmF3QnVyc3RzKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0dyaWRBbmRSYWRhcigpOiB2b2lkIHtcbiAgICB0aGlzLmdyaWRHZnguY2xlYXIoKTtcbiAgICB0aGlzLnJhZGFyR2Z4LmNsZWFyKCk7XG5cbiAgICAvLyBFc2NvcnQgRnVlbCBDb3ZlcmFnZSBhcmNzIGZyb20gSGFsaWZheCAmIEJyaXRhaW5cbiAgICBjb25zdCBoYWwgPSB0aGlzLnRvU2NyZWVuKFBPUlRTLkhBTC5wb3MpO1xuICAgIGNvbnN0IHVrID0gdGhpcy50b1NjcmVlbihQT1JUUy5VSy5wb3MpO1xuICAgIGNvbnN0IHJlYWNoUHggPSAoMC4xMiArIHRoaXMuc2ltLmVzY29ydEZ1ZWxSYW5nZSAqIDAuMjUpICogdGhpcy5tYXBSZWN0Lnc7XG5cbiAgICB0aGlzLmdyaWRHZngubGluZVN0eWxlKDEuNSwgMHg4OWIzOTksIDAuMjgpO1xuICAgIHRoaXMuZ3JpZEdmeC5zdHJva2VDaXJjbGUoaGFsLngsIGhhbC55LCByZWFjaFB4KTtcbiAgICB0aGlzLmdyaWRHZnguc3Ryb2tlQ2lyY2xlKHVrLngsIHVrLnksIHJlYWNoUHgpO1xuXG4gICAgLy8gU3VidGxlIHJhZGFyIHJpbmcgc3dlZXBpbmcgaW4gY2VudHJhbCBBdGxhbnRpY1xuICAgIGNvbnN0IGNlbnRlciA9IHRoaXMudG9TY3JlZW4oeyB4OiAwLjUyLCB5OiAwLjUyIH0pO1xuICAgIGNvbnN0IHJhZGFyUiA9IE1hdGgubWluKHRoaXMubWFwUmVjdC53LCB0aGlzLm1hcFJlY3QuaCkgKiAwLjM0O1xuICAgIHRoaXMucmFkYXJHZngubGluZVN0eWxlKDEsIDB4YzlhNDVjLCAwLjE0KTtcbiAgICB0aGlzLnJhZGFyR2Z4LnN0cm9rZUNpcmNsZShjZW50ZXIueCwgY2VudGVyLnksIHJhZGFyUiAqIDAuNSk7XG4gICAgdGhpcy5yYWRhckdmeC5zdHJva2VDaXJjbGUoY2VudGVyLngsIGNlbnRlci55LCByYWRhclIpO1xuXG4gICAgdGhpcy5yYWRhckdmeC5saW5lU3R5bGUoMiwgMHg5OWQ5YTQsIDAuMjIpO1xuICAgIHRoaXMucmFkYXJHZnguYmVnaW5QYXRoKCk7XG4gICAgdGhpcy5yYWRhckdmeC5tb3ZlVG8oY2VudGVyLngsIGNlbnRlci55KTtcbiAgICB0aGlzLnJhZGFyR2Z4LmxpbmVUbyhcbiAgICAgIGNlbnRlci54ICsgTWF0aC5jb3ModGhpcy5yYWRhckFuZ2xlKSAqIHJhZGFyUixcbiAgICAgIGNlbnRlci55ICsgTWF0aC5zaW4odGhpcy5yYWRhckFuZ2xlKSAqIHJhZGFyUlxuICAgICk7XG4gICAgdGhpcy5yYWRhckdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBQb3J0IHBpbnNcbiAgICBmb3IgKGNvbnN0IHBvcnQgb2YgT2JqZWN0LnZhbHVlcyhQT1JUUykpIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy50b1NjcmVlbihwb3J0LnBvcyk7XG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gcG9ydC50aGVhdGVySWQgJiYgcG9ydC50aGVhdGVySWQgPT09IHRoaXMuY2IuZ2V0U2VsZWN0ZWRUaGVhdGVyKCk7XG4gICAgICB0aGlzLmdyaWRHZnguZmlsbFN0eWxlKHBvcnQua2luZCA9PT0gJ3NvdXJjZScgPyAweGQ5YzI4YiA6IGlzU2VsZWN0ZWQgPyAweGY1Y2Y2YiA6IDB4YzlhNDVjLCAxKTtcbiAgICAgIHRoaXMuZ3JpZEdmeC5maWxsQ2lyY2xlKHNwLngsIHNwLnksIGlzU2VsZWN0ZWQgPyA3IDogNSk7XG4gICAgICB0aGlzLmdyaWRHZngubGluZVN0eWxlKDIsIDB4MWExZTFjLCAwLjkpO1xuICAgICAgdGhpcy5ncmlkR2Z4LnN0cm9rZUNpcmNsZShzcC54LCBzcC55LCBpc1NlbGVjdGVkID8gNyA6IDUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NlYUxhbmVzKCk6IHZvaWQge1xuICAgIHRoaXMubGFuZUdmeC5jbGVhcigpO1xuXG4gICAgY29uc3Qgc2VsVGhlYXRlciA9IHRoaXMuY2IuZ2V0U2VsZWN0ZWRUaGVhdGVyKCk7XG4gICAgY29uc3Qgc2VsTGFuZSA9IHRoaXMuY2IuZ2V0U2VsZWN0ZWRMYW5lKCk7XG4gICAgY29uc3QgbGFuZXM6IExhbmVJZFtdID0gWydOT1JUSCcsICdDRU5URVInLCAnU09VVEgnLCAnUEFDSUZJQyddO1xuXG4gICAgZm9yIChjb25zdCBsYW5lIG9mIGxhbmVzKSB7XG4gICAgICBjb25zdCBwdHMgPSBMQU5FX1dBWVBPSU5UU1tsYW5lXTtcbiAgICAgIGNvbnN0IGlzQWN0aXZlID1cbiAgICAgICAgKHNlbFRoZWF0ZXIgPT09ICdQQUMnICYmIGxhbmUgPT09ICdQQUNJRklDJykgfHxcbiAgICAgICAgKHNlbFRoZWF0ZXIgIT09ICdQQUMnICYmIGxhbmUgPT09IHNlbExhbmUpO1xuICAgICAgdGhpcy5sYW5lR2Z4LmxpbmVTdHlsZShpc0FjdGl2ZSA/IDIuNSA6IDEuMywgaXNBY3RpdmUgPyAweGYyZDE4NCA6IDB4YzJkNGQ4LCBpc0FjdGl2ZSA/IDAuNzIgOiAwLjIyKTtcblxuICAgICAgY29uc3QgZnVsbFB0cyA9XG4gICAgICAgIGxhbmUgPT09ICdQQUNJRklDJ1xuICAgICAgICAgID8gcHRzXG4gICAgICAgICAgOiBpc0FjdGl2ZVxuICAgICAgICAgICAgPyBidWlsZFJvdXRlV2F5cG9pbnRzKHNlbFRoZWF0ZXIsIGxhbmUpXG4gICAgICAgICAgICA6IHB0cztcblxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBmdWxsUHRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgICBjb25zdCBhID0gdGhpcy50b1NjcmVlbihmdWxsUHRzW2ldKTtcbiAgICAgICAgY29uc3QgYiA9IHRoaXMudG9TY3JlZW4oZnVsbFB0c1tpICsgMV0pO1xuICAgICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKHRoaXMubGFuZUdmeCwgYS54LCBhLnksIGIueCwgYi55LCBpc0FjdGl2ZSA/IDEwIDogNywgNik7XG4gICAgICB9XG5cbiAgICAgIC8vIENsaWNrYWJsZSB3YXlwb2ludCBicmFzcyByaW5nc1xuICAgICAgaWYgKGxhbmUgIT09ICdQQUNJRklDJykge1xuICAgICAgICBmb3IgKGxldCBpID0gMTsgaSA8IHB0cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHNwID0gdGhpcy50b1NjcmVlbihwdHNbaV0pO1xuICAgICAgICAgIHRoaXMubGFuZUdmeC5maWxsU3R5bGUoaXNBY3RpdmUgPyAweGYyZDE4NCA6IDB4NmY4NzkxLCBpc0FjdGl2ZSA/IDAuOSA6IDAuNDUpO1xuICAgICAgICAgIHRoaXMubGFuZUdmeC5maWxsQ2lyY2xlKHNwLngsIHNwLnksIGlzQWN0aXZlID8gNSA6IDMuNSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgY29udm95IHJvdXRlc1xuICAgIGNvbnN0IHNlbENvbnZveUlkID0gdGhpcy5jYi5nZXRTZWxlY3RlZENvbnZveUlkKCk7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuc2ltLmNvbnZveXMpIHtcbiAgICAgIGNvbnN0IHNlbGVjdGVkID0gYy5pZCA9PT0gc2VsQ29udm95SWQ7XG4gICAgICB0aGlzLmxhbmVHZngubGluZVN0eWxlKHNlbGVjdGVkID8gMi41IDogMS41LCBzZWxlY3RlZCA/IDB4OGVmNTliIDogMHhlZmUzYzIsIHNlbGVjdGVkID8gMC44NSA6IDAuNDUpO1xuICAgICAgbGV0IHByZXYgPSB0aGlzLnRvU2NyZWVuKGMucG9zKTtcbiAgICAgIGZvciAobGV0IGkgPSBjLndheXBvaW50SW5kZXg7IGkgPCBjLndheXBvaW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb25zdCBuZXh0ID0gdGhpcy50b1NjcmVlbihjLndheXBvaW50c1tpXSk7XG4gICAgICAgIHRoaXMubGFuZUdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5sYW5lR2Z4Lm1vdmVUbyhwcmV2LngsIHByZXYueSk7XG4gICAgICAgIHRoaXMubGFuZUdmeC5saW5lVG8obmV4dC54LCBuZXh0LnkpO1xuICAgICAgICB0aGlzLmxhbmVHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgICBwcmV2ID0gbmV4dDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEYXNoZWRMaW5lKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB4MTogbnVtYmVyLFxuICAgIHkxOiBudW1iZXIsXG4gICAgeDI6IG51bWJlcixcbiAgICB5MjogbnVtYmVyLFxuICAgIGRhc2g6IG51bWJlcixcbiAgICBnYXA6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBkeCA9IHgyIC0geDE7XG4gICAgY29uc3QgZHkgPSB5MiAtIHkxO1xuICAgIGNvbnN0IGxlbiA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBpZiAobGVuIDwgMSkgcmV0dXJuO1xuICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5mbG9vcihsZW4gLyAoZGFzaCArIGdhcCkpO1xuICAgIGNvbnN0IHV4ID0gZHggLyBsZW47XG4gICAgY29uc3QgdXkgPSBkeSAvIGxlbjtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8PSBzdGVwczsgaSsrKSB7XG4gICAgICBjb25zdCBzdGFydCA9IGkgKiAoZGFzaCArIGdhcCk7XG4gICAgICBjb25zdCBlbmQgPSBNYXRoLm1pbihsZW4sIHN0YXJ0ICsgZGFzaCk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oeDEgKyB1eCAqIHN0YXJ0LCB5MSArIHV5ICogc3RhcnQpO1xuICAgICAgZy5saW5lVG8oeDEgKyB1eCAqIGVuZCwgeTEgKyB1eSAqIGVuZCk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNTdG9ybXMoKTogdm9pZCB7XG4gICAgY29uc3QgYWxpdmUgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBjb25zdCBzY2FsZSA9IE1hdGgubWF4KDAuMjYsIE1hdGgubWluKDAuNDUsIHRoaXMubWFwUmVjdC53IC8gMjQwMCkpO1xuXG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc2ltLnN0b3Jtcykge1xuICAgICAgYWxpdmUuYWRkKHMuaWQpO1xuICAgICAgbGV0IHNwcml0ZSA9IHRoaXMuc3Rvcm1TcHJpdGVzLmdldChzLmlkKTtcbiAgICAgIGlmICghc3ByaXRlKSB7XG4gICAgICAgIHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdzdG9ybV9jbG91ZCcpLnNldERlcHRoKDgpLnNldEFscGhhKDAuNzYpO1xuICAgICAgICB0aGlzLnN0b3JtU3ByaXRlcy5zZXQocy5pZCwgc3ByaXRlKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNwID0gdGhpcy50b1NjcmVlbihzLnBvcyk7XG4gICAgICBzcHJpdGUuc2V0UG9zaXRpb24oc3AueCwgc3AueSkuc2V0Um90YXRpb24ocy5yb3RhdGlvbikuc2V0U2NhbGUoc2NhbGUpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCBzcHJpdGVdIG9mIHRoaXMuc3Rvcm1TcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhbGl2ZS5oYXMoaWQpKSB7XG4gICAgICAgIHNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuc3Rvcm1TcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV29sZnBhY2tzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFsaXZlID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgY29uc3QgdG9rZW5TY2FsZSA9IE1hdGgubWF4KDAuMTgsIE1hdGgubWluKDAuMjgsIHRoaXMubWFwUmVjdC53IC8gMzgwMCkpO1xuXG4gICAgZm9yIChjb25zdCB3cCBvZiB0aGlzLnNpbS53b2xmcGFja3MpIHtcbiAgICAgIGNvbnN0IHZpc2libGUgPSB3cC5yZXZlYWxlZEJ5Q2lwaGVyIHx8IHdwLmNvdmVyZWRCeVJlY29uO1xuICAgICAgaWYgKCF2aXNpYmxlKSBjb250aW51ZTtcblxuICAgICAgYWxpdmUuYWRkKHdwLmlkKTtcbiAgICAgIGxldCBlbnRyeSA9IHRoaXMud29sZnBhY2tTcHJpdGVzLmdldCh3cC5pZCk7XG4gICAgICBpZiAoIWVudHJ5KSB7XG4gICAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxMik7XG4gICAgICAgIGNvbnN0IGljb24gPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAndWJvYXRfdG9rZW4nKS5zZXRTY2FsZSh0b2tlblNjYWxlKTtcbiAgICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAgIC50ZXh0KDAsIDE4LCAnJywge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnI2ZmZDZjZicsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDYwLCAxNiwgMTQsIDAuODUpJyxcbiAgICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDApO1xuICAgICAgICBjb250YWluZXIuYWRkKFtpY29uLCBsYWJlbF0pO1xuICAgICAgICBlbnRyeSA9IHsgY29udGFpbmVyLCBpY29uLCBsYWJlbCB9O1xuICAgICAgICB0aGlzLndvbGZwYWNrU3ByaXRlcy5zZXQod3AuaWQsIGVudHJ5KTtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgc3AgPSB0aGlzLnRvU2NyZWVuKHdwLnBvcyk7XG4gICAgICBlbnRyeS5jb250YWluZXIuc2V0UG9zaXRpb24oc3AueCwgc3AueSk7XG4gICAgICBlbnRyeS5pY29uLnNldFNjYWxlKHRva2VuU2NhbGUpO1xuICAgICAgY29uc3QgdGFnID0gd3AuY292ZXJlZEJ5UmVjb24gPyBgUEFDSyAke3dwLmNvZGVOYW1lfSBbUkVDT05dYCA6IGBQQUNLICR7d3AuY29kZU5hbWV9IFtDSVBIRVJdYDtcbiAgICAgIGVudHJ5LmxhYmVsLnNldFRleHQodGFnKTtcbiAgICAgIGVudHJ5LmxhYmVsLnNldENvbG9yKHdwLmNvdmVyZWRCeVJlY29uID8gJyNiOGY1YmYnIDogJyNmZmQyN2EnKTtcblxuICAgICAgLy8gRHJhdyBkYW5nZXIgcGF0cm9sIHJpbmdcbiAgICAgIGNvbnN0IHJQeCA9IHdwLnJhZGl1cyAqIHRoaXMubWFwUmVjdC53O1xuICAgICAgdGhpcy5yYWRhckdmeC5saW5lU3R5bGUoMiwgd3AuY292ZXJlZEJ5UmVjb24gPyAweDczYzk3YiA6IDB4ZTA5YjNkLCAwLjcyKTtcbiAgICAgIHRoaXMucmFkYXJHZnguc3Ryb2tlQ2lyY2xlKHNwLngsIHNwLnksIHJQeCk7XG4gICAgICB0aGlzLnJhZGFyR2Z4LmZpbGxTdHlsZSh3cC5jb3ZlcmVkQnlSZWNvbiA/IDB4NzNjOTdiIDogMHhjOTQ3M2IsIDAuMTMpO1xuICAgICAgdGhpcy5yYWRhckdmeC5maWxsQ2lyY2xlKHNwLngsIHNwLnksIHJQeCk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBbaWQsIGVudHJ5XSBvZiB0aGlzLndvbGZwYWNrU3ByaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWxpdmUuaGFzKGlkKSkge1xuICAgICAgICBlbnRyeS5jb250YWluZXIuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLndvbGZwYWNrU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY0NvbnZveXMoKTogdm9pZCB7XG4gICAgY29uc3QgYWxpdmUgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBjb25zdCBzaGlwU2NhbGUgPSBNYXRoLm1heCgwLjE4LCBNYXRoLm1pbigwLjI4LCB0aGlzLm1hcFJlY3QudyAvIDM3MDApKTtcbiAgICBjb25zdCBlc2NvcnRTY2FsZSA9IHNoaXBTY2FsZSAqIDAuNzI7XG4gICAgY29uc3Qgc2VsQ29udm95SWQgPSB0aGlzLmNiLmdldFNlbGVjdGVkQ29udm95SWQoKTtcblxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLnNpbS5jb252b3lzKSB7XG4gICAgICBhbGl2ZS5hZGQoYy5pZCk7XG4gICAgICBsZXQgZW50cnkgPSB0aGlzLmNvbnZveVNwcml0ZXMuZ2V0KGMuaWQpO1xuICAgICAgaWYgKCFlbnRyeSkge1xuICAgICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTUpO1xuICAgICAgICBjb25zdCBzaGlwID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NvbnZveV9ibG9jaycpO1xuICAgICAgICBjb25zdCBlc2NvcnQxID0gdGhpcy5hZGQuaW1hZ2UoLTYsIC0xNSwgJ2VzY29ydF9ibG9jaycpO1xuICAgICAgICBjb25zdCBlc2NvcnQyID0gdGhpcy5hZGQuaW1hZ2UoLTYsIDE1LCAnZXNjb3J0X2Jsb2NrJyk7XG4gICAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dCgwLCAxNiwgYy5jb2RlTmFtZSwge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnI2Y1ZWNkNScsXG4gICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDE4LCAyNiwgMjIsIDAuODIpJyxcbiAgICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDApO1xuICAgICAgICBjb250YWluZXIuYWRkKFtlc2NvcnQxLCBlc2NvcnQyLCBzaGlwLCBsYWJlbF0pO1xuICAgICAgICBlbnRyeSA9IHsgY29udGFpbmVyLCBzaGlwLCBlc2NvcnQxLCBlc2NvcnQyLCBsYWJlbCB9O1xuICAgICAgICB0aGlzLmNvbnZveVNwcml0ZXMuc2V0KGMuaWQsIGVudHJ5KTtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgc3AgPSB0aGlzLnRvU2NyZWVuKGMucG9zKTtcbiAgICAgIGVudHJ5LmNvbnRhaW5lci5zZXRQb3NpdGlvbihzcC54LCBzcC55KTtcbiAgICAgIGVudHJ5LnNoaXAuc2V0U2NhbGUoc2hpcFNjYWxlKS5zZXRSb3RhdGlvbihjLmFuZ2xlKTtcblxuICAgICAgY29uc3Qgc2hvd0UxID0gYy5lc2NvcnRzID49IDE7XG4gICAgICBjb25zdCBzaG93RTIgPSBjLmVzY29ydHMgPj0gMjtcbiAgICAgIGVudHJ5LmVzY29ydDFcbiAgICAgICAgLnNldFZpc2libGUoc2hvd0UxKVxuICAgICAgICAuc2V0U2NhbGUoZXNjb3J0U2NhbGUpXG4gICAgICAgIC5zZXRSb3RhdGlvbihjLmFuZ2xlKVxuICAgICAgICAuc2V0QWxwaGEoYy5lc2NvcnRJblJhbmdlID8gMSA6IDAuMzUpO1xuICAgICAgZW50cnkuZXNjb3J0MlxuICAgICAgICAuc2V0VmlzaWJsZShzaG93RTIpXG4gICAgICAgIC5zZXRTY2FsZShlc2NvcnRTY2FsZSlcbiAgICAgICAgLnNldFJvdGF0aW9uKGMuYW5nbGUpXG4gICAgICAgIC5zZXRBbHBoYShjLmVzY29ydEluUmFuZ2UgPyAxIDogMC4zNSk7XG5cbiAgICAgIGNvbnN0IGhwU3RyID0gYy5ocCA8IDEwMCA/IGAgJHtNYXRoLm1heCgwLCBNYXRoLnJvdW5kKGMuaHApKX0lYCA6ICcnO1xuICAgICAgZW50cnkubGFiZWwuc2V0VGV4dChgJHtjLmNvZGVOYW1lfSR7aHBTdHJ9YCk7XG5cbiAgICAgIGlmIChjLnVuZGVyQXR0YWNrKSB7XG4gICAgICAgIGVudHJ5LnNoaXAuc2V0VGludCgweGZmNmI1Yyk7XG4gICAgICB9IGVsc2UgaWYgKGMuaWQgPT09IHNlbENvbnZveUlkKSB7XG4gICAgICAgIGVudHJ5LnNoaXAuc2V0VGludCgweGE4ZmZiMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBlbnRyeS5zaGlwLmNsZWFyVGludCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCBlbnRyeV0gb2YgdGhpcy5jb252b3lTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhbGl2ZS5oYXMoaWQpKSB7XG4gICAgICAgIGVudHJ5LmNvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuY29udm95U3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY1JlY29uRmxpZ2h0cygpOiB2b2lkIHtcbiAgICBjb25zdCBhbGl2ZSA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5tYXgoMC4xNiwgTWF0aC5taW4oMC4yNCwgdGhpcy5tYXBSZWN0LncgLyA0MjAwKSk7XG5cbiAgICBmb3IgKGNvbnN0IHJmIG9mIHRoaXMuc2ltLnJlY29uRmxpZ2h0cykge1xuICAgICAgYWxpdmUuYWRkKHJmLmlkKTtcbiAgICAgIGxldCBzcHJpdGUgPSB0aGlzLnJlY29uU3ByaXRlcy5nZXQocmYuaWQpO1xuICAgICAgaWYgKCFzcHJpdGUpIHtcbiAgICAgICAgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3JlY29uX3BsYW5lJykuc2V0RGVwdGgoMjIpO1xuICAgICAgICB0aGlzLnJlY29uU3ByaXRlcy5zZXQocmYuaWQsIHNwcml0ZSk7XG4gICAgICB9XG4gICAgICBjb25zdCBzcCA9IHRoaXMudG9TY3JlZW4ocmYucG9zKTtcbiAgICAgIHNwcml0ZS5zZXRQb3NpdGlvbihzcC54LCBzcC55KS5zZXRSb3RhdGlvbihyZi5hbmdsZSkuc2V0U2NhbGUoc2NhbGUpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCBzcHJpdGVdIG9mIHRoaXMucmVjb25TcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhbGl2ZS5oYXMoaWQpKSB7XG4gICAgICAgIHNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMucmVjb25TcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3QnVyc3RzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmZ4R2Z4LmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBiIG9mIHRoaXMuYnVyc3RzKSB7XG4gICAgICBiLnJhZGl1cyArPSBkdCAqIDk1O1xuICAgICAgYi5hbHBoYSA9IE1hdGgubWF4KDAsIDEgLSBiLnJhZGl1cyAvIGIubWF4UmFkaXVzKTtcbiAgICAgIHRoaXMuZnhHZngubGluZVN0eWxlKDIuNSwgYi5jb2xvciwgYi5hbHBoYSk7XG4gICAgICB0aGlzLmZ4R2Z4LnN0cm9rZUNpcmNsZShiLngsIGIueSwgYi5yYWRpdXMpO1xuICAgIH1cbiAgICB0aGlzLmJ1cnN0cyA9IHRoaXMuYnVyc3RzLmZpbHRlcigoYikgPT4gYi5yYWRpdXMgPCBiLm1heFJhZGl1cyk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBMYW5lSWQsIFBvcnREZWYsIFJhdGlvbkxldmVsLCBUaGVhdGVySWQsIFZlYzIgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IE1PTlRIUyA9IFtcbiAgJ0pBTicsICdGRUInLCAnTUFSJywgJ0FQUicsICdNQVknLCAnSlVOJyxcbiAgJ0pVTCcsICdBVUcnLCAnU0VQJywgJ09DVCcsICdOT1YnLCAnREVDJyxcbl0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBTVEFSVF9ZRUFSID0gMTk0MTtcbmV4cG9ydCBjb25zdCBTVEFSVF9NT05USF9PRkZTRVQgPSA0OyAvLyBNYXkgMTk0MSAoMC1pbmRleGVkKVxuZXhwb3J0IGNvbnN0IFRPVEFMX0NBTVBBSUdOX01PTlRIUyA9IDQ4OyAvLyBNYXkgMTk0MSAtPiBNYXkgMTk0NVxuZXhwb3J0IGNvbnN0IFNFQ09ORFNfUEVSX01PTlRIID0gNC4yOyAvLyB+My4zIG1pbnV0ZXMgYXQgMXgsIH4xLjcgbWluIGF0IDJ4XG5cbmV4cG9ydCBjb25zdCBQT1JUUzogUmVjb3JkPHN0cmluZywgUG9ydERlZj4gPSB7XG4gIEhBTDoge1xuICAgIGlkOiAnSEFMJyxcbiAgICBuYW1lOiAnSGFsaWZheCBBc3NlbWJseScsXG4gICAgc2hvcnRMYWJlbDogJ0hBTElGQVgnLFxuICAgIHBvczogeyB4OiAwLjIyLCB5OiAwLjU2IH0sXG4gICAga2luZDogJ3NvdXJjZScsXG4gIH0sXG4gIE5ZQzoge1xuICAgIGlkOiAnTllDJyxcbiAgICBuYW1lOiAnTmV3IFlvcmsgWWFyZCcsXG4gICAgc2hvcnRMYWJlbDogJ05FVyBZT1JLJyxcbiAgICBwb3M6IHsgeDogMC4xMywgeTogMC43MSB9LFxuICAgIGtpbmQ6ICdzb3VyY2UnLFxuICB9LFxuICBVSzoge1xuICAgIGlkOiAnVUsnLFxuICAgIG5hbWU6ICdMaXZlcnBvb2wgKEJyaXRhaW4pJyxcbiAgICBzaG9ydExhYmVsOiAnQlJJVEFJTicsXG4gICAgcG9zOiB7IHg6IDAuODAsIHk6IDAuMzUgfSxcbiAgICBraW5kOiAndGhlYXRlcicsXG4gICAgdGhlYXRlcklkOiAnVUsnLFxuICB9LFxuICBFVVI6IHtcbiAgICBpZDogJ0VVUicsXG4gICAgbmFtZTogJ05vcm1hbmR5IChFdXJvcGUpJyxcbiAgICBzaG9ydExhYmVsOiAnRVVST1BFJyxcbiAgICBwb3M6IHsgeDogMC44MywgeTogMC40NyB9LFxuICAgIGtpbmQ6ICd0aGVhdGVyJyxcbiAgICB0aGVhdGVySWQ6ICdFVVInLFxuICB9LFxuICBNRUQ6IHtcbiAgICBpZDogJ01FRCcsXG4gICAgbmFtZTogJ0dpYnJhbHRhciAoTWVkKScsXG4gICAgc2hvcnRMYWJlbDogJ01FRElURVJSQU5FQU4nLFxuICAgIHBvczogeyB4OiAwLjc5LCB5OiAwLjc3IH0sXG4gICAga2luZDogJ3RoZWF0ZXInLFxuICAgIHRoZWF0ZXJJZDogJ01FRCcsXG4gIH0sXG4gIFBBQzoge1xuICAgIGlkOiAnUEFDJyxcbiAgICBuYW1lOiAnUGFuYW1hIC8gUGFjaWZpYycsXG4gICAgc2hvcnRMYWJlbDogJ1BBQ0lGSUMgQ0FOQUwnLFxuICAgIHBvczogeyB4OiAwLjEyLCB5OiAwLjg5IH0sXG4gICAga2luZDogJ3RoZWF0ZXInLFxuICAgIHRoZWF0ZXJJZDogJ1BBQycsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgTEFORV9XQVlQT0lOVFM6IFJlY29yZDxMYW5lSWQsIFZlYzJbXT4gPSB7XG4gIE5PUlRIOiBbXG4gICAgeyB4OiAwLjIyLCB5OiAwLjU2IH0sXG4gICAgeyB4OiAwLjM2LCB5OiAwLjM5IH0sXG4gICAgeyB4OiAwLjUzLCB5OiAwLjI4IH0sXG4gICAgeyB4OiAwLjY5LCB5OiAwLjI3IH0sXG4gIF0sXG4gIENFTlRFUjogW1xuICAgIHsgeDogMC4yMiwgeTogMC41NiB9LFxuICAgIHsgeDogMC4zOCwgeTogMC41MSB9LFxuICAgIHsgeDogMC41MywgeTogMC40NyB9LFxuICAgIHsgeDogMC42OCwgeTogMC40MyB9LFxuICBdLFxuICBTT1VUSDogW1xuICAgIHsgeDogMC4xMywgeTogMC43MSB9LFxuICAgIHsgeDogMC4zMiwgeTogMC43MiB9LFxuICAgIHsgeDogMC41MCwgeTogMC43MCB9LFxuICAgIHsgeDogMC42NiwgeTogMC43MyB9LFxuICBdLFxuICBQQUNJRklDOiBbXG4gICAgeyB4OiAwLjEzLCB5OiAwLjcxIH0sXG4gICAgeyB4OiAwLjE3LCB5OiAwLjgwIH0sXG4gICAgeyB4OiAwLjEyLCB5OiAwLjg5IH0sXG4gIF0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRSb3V0ZVdheXBvaW50cyh0aGVhdGVyOiBUaGVhdGVySWQsIGxhbmU6IExhbmVJZCk6IFZlYzJbXSB7XG4gIGlmICh0aGVhdGVyID09PSAnUEFDJykge1xuICAgIHJldHVybiBMQU5FX1dBWVBPSU5UUy5QQUNJRklDLm1hcCgocCkgPT4gKHsgLi4ucCB9KSk7XG4gIH1cbiAgY29uc3QgZWZmZWN0aXZlTGFuZTogTGFuZUlkID0gbGFuZSA9PT0gJ1BBQ0lGSUMnID8gJ0NFTlRFUicgOiBsYW5lO1xuICBjb25zdCBiYXNlID0gTEFORV9XQVlQT0lOVFNbZWZmZWN0aXZlTGFuZV0ubWFwKChwKSA9PiAoeyAuLi5wIH0pKTtcbiAgY29uc3QgZGVzdCA9IFBPUlRTW3RoZWF0ZXJdLnBvcztcblxuICAvLyBTbW9vdGggdHJhbnNpdGlvbiBmcm9tIGZpbmFsIHNlYSB3YXlwb2ludCB0byBkZXN0aW5hdGlvbiBwb3J0XG4gIGlmIChlZmZlY3RpdmVMYW5lID09PSAnTk9SVEgnICYmIHRoZWF0ZXIgPT09ICdNRUQnKSB7XG4gICAgYmFzZS5wdXNoKHsgeDogMC43MiwgeTogMC41NSB9KTtcbiAgfSBlbHNlIGlmIChlZmZlY3RpdmVMYW5lID09PSAnU09VVEgnICYmICh0aGVhdGVyID09PSAnVUsnIHx8IHRoZWF0ZXIgPT09ICdFVVInKSkge1xuICAgIGJhc2UucHVzaCh7IHg6IDAuNzMsIHk6IDAuNTQgfSk7XG4gIH1cbiAgYmFzZS5wdXNoKHsgLi4uZGVzdCB9KTtcbiAgcmV0dXJuIGJhc2U7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgV2FyUGhhc2VEZWYge1xuICBpbmRleDogbnVtYmVyO1xuICBzdGFydE1vbnRoOiBudW1iZXI7XG4gIG5hbWU6IHN0cmluZztcbiAgd29sZnBhY2tDYXA6IG51bWJlcjtcbiAgd29sZnBhY2tTcGF3blNlYzogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgV0FSX1BIQVNFUzogV2FyUGhhc2VEZWZbXSA9IFtcbiAge1xuICAgIGluZGV4OiAwLFxuICAgIHN0YXJ0TW9udGg6IDAsXG4gICAgbmFtZTogJ1BIQVNFIEk6IEFUTEFOVElDIExJRkVMSU5FJyxcbiAgICB3b2xmcGFja0NhcDogMyxcbiAgICB3b2xmcGFja1NwYXduU2VjOiAxNyxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAxLFxuICAgIHN0YXJ0TW9udGg6IDEyLCAvLyBNYXkgMTk0MlxuICAgIG5hbWU6ICdQSEFTRSBJSTogVE9SQ0ggJiBEUlVNQkVBVCcsXG4gICAgd29sZnBhY2tDYXA6IDQsXG4gICAgd29sZnBhY2tTcGF3blNlYzogMTQsXG4gIH0sXG4gIHtcbiAgICBpbmRleDogMixcbiAgICBzdGFydE1vbnRoOiAyNiwgLy8gSnVsIDE5NDNcbiAgICBuYW1lOiAnUEhBU0UgSUlJOiBPVkVSTE9SRCBCVUlMRFVQJyxcbiAgICB3b2xmcGFja0NhcDogNSxcbiAgICB3b2xmcGFja1NwYXduU2VjOiAxMixcbiAgfSxcbiAge1xuICAgIGluZGV4OiAzLFxuICAgIHN0YXJ0TW9udGg6IDM4LCAvLyBKdWwgMTk0NFxuICAgIG5hbWU6ICdQSEFTRSBJVjogRklOQUwgVklDVE9SWSBQVVNIJyxcbiAgICB3b2xmcGFja0NhcDogNCxcbiAgICB3b2xmcGFja1NwYXduU2VjOiAxMyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBSQVRJT05fRUZGRUNUUzogUmVjb3JkPFxuICBSYXRpb25MZXZlbCxcbiAgeyBsYWJlbDogc3RyaW5nOyBvdXRwdXRNdWx0OiBudW1iZXI7IG1vcmFsZVBlclNlYzogbnVtYmVyIH1cbj4gPSB7XG4gIExJR0hUOiB7IGxhYmVsOiAnK01vcmFsZSAvIC0yMCUgT3V0cHV0Jywgb3V0cHV0TXVsdDogMC44LCBtb3JhbGVQZXJTZWM6IDAuNjUgfSxcbiAgU1RBTkRBUkQ6IHsgbGFiZWw6ICdCYWxhbmNlZCBPdXRwdXQnLCBvdXRwdXRNdWx0OiAxLjAsIG1vcmFsZVBlclNlYzogMC4xIH0sXG4gIFNUUklDVDogeyBsYWJlbDogJysyNSUgT3V0cHV0IC8gLU1vcmFsZScsIG91dHB1dE11bHQ6IDEuMjUsIG1vcmFsZVBlclNlYzogLTAuNDUgfSxcbiAgVE9UQUxfV0FSOiB7IGxhYmVsOiAnKzU1JSBPdXRwdXQgLyAtLU1vcmFsZScsIG91dHB1dE11bHQ6IDEuNTUsIG1vcmFsZVBlclNlYzogLTEuMSB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFdPTEZQQUNLX05BTUVTID0gW1xuICAnSEVDSFQnLCAnV0VTVCcsICdTVElFUicsICdQQU5USEVSJywgJ1ZPUldBUlRTJyxcbiAgJ0RSQVVGR0FOR0VSJywgJ1NFRVJBVUJFUicsICdORUJFTCcsICdFSVNCQVInLCAnREVMUEhJTicsXG5dO1xuXG5leHBvcnQgY29uc3QgSU5URVJDRVBUX1NOSVBQRVRTOiBSZWNvcmQ8TGFuZUlkLCBzdHJpbmdbXT4gPSB7XG4gIE5PUlRIOiBbXG4gICAgJ0VOSUdNQSBUUklUT04gLy8gR1JJRCBBSy00MSAvLyBQQUNLIEZPUk1JTkcgU09VVEggT0YgSUNFTEFORCcsXG4gICAgJ0VOSUdNQSBTSEFSSyAvLyBOT1JUSEVSTiBBUFBST0FDSEVTIC8vIDUgQk9BVFMgT04gUEFUUk9MJyxcbiAgXSxcbiAgQ0VOVEVSOiBbXG4gICAgJ0VOSUdNQSBTSEFSSyAvLyBHUklEIEJELTI4IC8vIE1JRC1BVExBTlRJQyBHQVAgUEFUUk9MIExJTkUnLFxuICAgICdFTklHTUEgVFJJVE9OIC8vIENFTlRSQUwgTEFORSAvLyBXT0xGUEFDSyBDTE9TSU5HIE9OIEdBUCcsXG4gIF0sXG4gIFNPVVRIOiBbXG4gICAgJ0VOSUdNQSBIWURSQSAvLyBBWk9SRVMgU0VDVE9SIC8vIElOVEVSQ0VQVElORyBHSUJSQUxUQVIgTEFORScsXG4gICAgJ0VOSUdNQSBTSEFSSyAvLyBTT1VUSEVSTiBDT1JSSURPUiAvLyBTVVJGQUNFIFJFRlVFTElORycsXG4gIF0sXG4gIFBBQ0lGSUM6IFtcbiAgICAnTUFHSUMgU0lHTkFMIC8vIENPQVNUQUwgQVBQUk9BQ0ggLy8gUkFJREVSIE5FQVIgQ0FOQUwgUk9VVEUnLFxuICAgICdFTklHTUEgRFJVTUJFQVQgLy8gV0VTVEVSTiBTRUFCT0FSRCAvLyBTVUJNQVJJTkUgU0lHSFRFRCcsXG4gIF0sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIFF1b3RhVGVtcGxhdGUge1xuICB0aGVhdGVyOiBUaGVhdGVySWQ7XG4gIG9wZXJhdGlvbk5hbWU6IHN0cmluZztcbiAgbWluUGhhc2U6IG51bWJlcjtcbiAgc3VwcGxpZXM6IG51bWJlcjtcbiAgbGFuZGluZzogbnVtYmVyO1xuICBkdXJhdGlvblNlYzogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgUVVPVEFfVEVNUExBVEVTOiBRdW90YVRlbXBsYXRlW10gPSBbXG4gIHtcbiAgICB0aGVhdGVyOiAnVUsnLFxuICAgIG9wZXJhdGlvbk5hbWU6ICdBdGxhbnRpYyBMaWZlbGluZSAoQnJpdGFpbiknLFxuICAgIG1pblBoYXNlOiAwLFxuICAgIHN1cHBsaWVzOiA4MCxcbiAgICBsYW5kaW5nOiAwLFxuICAgIGR1cmF0aW9uU2VjOiA0NixcbiAgfSxcbiAge1xuICAgIHRoZWF0ZXI6ICdQQUMnLFxuICAgIG9wZXJhdGlvbk5hbWU6ICdQYWNpZmljIENvcmFsIEJ1aWxkdXAnLFxuICAgIG1pblBoYXNlOiAwLFxuICAgIHN1cHBsaWVzOiA0MCxcbiAgICBsYW5kaW5nOiAxLFxuICAgIGR1cmF0aW9uU2VjOiA1MixcbiAgfSxcbiAge1xuICAgIHRoZWF0ZXI6ICdNRUQnLFxuICAgIG9wZXJhdGlvbk5hbWU6ICdPcGVyYXRpb24gVG9yY2ggKE1lZCknLFxuICAgIG1pblBoYXNlOiAxLFxuICAgIHN1cHBsaWVzOiA4MCxcbiAgICBsYW5kaW5nOiAyLFxuICAgIGR1cmF0aW9uU2VjOiA1NCxcbiAgfSxcbiAge1xuICAgIHRoZWF0ZXI6ICdVSycsXG4gICAgb3BlcmF0aW9uTmFtZTogJ0JvbWJlciBDb21tYW5kIFN0b2NrcGlsZScsXG4gICAgbWluUGhhc2U6IDEsXG4gICAgc3VwcGxpZXM6IDEyMCxcbiAgICBsYW5kaW5nOiAwLFxuICAgIGR1cmF0aW9uU2VjOiA1MCxcbiAgfSxcbiAge1xuICAgIHRoZWF0ZXI6ICdQQUMnLFxuICAgIG9wZXJhdGlvbk5hbWU6ICdJc2xhbmQtSG9wcGluZyBBc3NhdWx0JyxcbiAgICBtaW5QaGFzZTogMSxcbiAgICBzdXBwbGllczogNjAsXG4gICAgbGFuZGluZzogMixcbiAgICBkdXJhdGlvblNlYzogNTQsXG4gIH0sXG4gIHtcbiAgICB0aGVhdGVyOiAnRVVSJyxcbiAgICBvcGVyYXRpb25OYW1lOiAnT3BlcmF0aW9uIE92ZXJsb3JkIFByZXAnLFxuICAgIG1pblBoYXNlOiAyLFxuICAgIHN1cHBsaWVzOiAxMjAsXG4gICAgbGFuZGluZzogMyxcbiAgICBkdXJhdGlvblNlYzogNTgsXG4gIH0sXG4gIHtcbiAgICB0aGVhdGVyOiAnTUVEJyxcbiAgICBvcGVyYXRpb25OYW1lOiAnSXRhbGlhbiBDYW1wYWlnbiBTdXBwbHknLFxuICAgIG1pblBoYXNlOiAyLFxuICAgIHN1cHBsaWVzOiA4MCxcbiAgICBsYW5kaW5nOiAxLFxuICAgIGR1cmF0aW9uU2VjOiA1MixcbiAgfSxcbiAge1xuICAgIHRoZWF0ZXI6ICdFVVInLFxuICAgIG9wZXJhdGlvbk5hbWU6ICdSaGluZSBCcmVha291dCBTdXN0YWlubWVudCcsXG4gICAgbWluUGhhc2U6IDMsXG4gICAgc3VwcGxpZXM6IDE0MCxcbiAgICBsYW5kaW5nOiAyLFxuICAgIGR1cmF0aW9uU2VjOiA1NCxcbiAgfSxcbiAge1xuICAgIHRoZWF0ZXI6ICdQQUMnLFxuICAgIG9wZXJhdGlvbk5hbWU6ICdPa2luYXdhIEFtcGhpYmlvdXMgRmxlZXQnLFxuICAgIG1pblBoYXNlOiAzLFxuICAgIHN1cHBsaWVzOiA4MCxcbiAgICBsYW5kaW5nOiAzLFxuICAgIGR1cmF0aW9uU2VjOiA1NixcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXRDYW1wYWlnbkRhdGUobW9udGhJbmRleDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKFRPVEFMX0NBTVBBSUdOX01PTlRIUywgTWF0aC5mbG9vcihtb250aEluZGV4KSkpO1xuICBjb25zdCB0b3RhbE1vbnRocyA9IFNUQVJUX01PTlRIX09GRlNFVCArIGNsYW1wZWQ7XG4gIGNvbnN0IHllYXIgPSBTVEFSVF9ZRUFSICsgTWF0aC5mbG9vcih0b3RhbE1vbnRocyAvIDEyKTtcbiAgY29uc3QgbW9udGggPSBNT05USFNbdG90YWxNb250aHMgJSAxMl07XG4gIHJldHVybiBgJHttb250aH0gJHt5ZWFyfWA7XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIGJ1aWxkUm91dGVXYXlwb2ludHMsXG4gIGZvcm1hdENhbXBhaWduRGF0ZSxcbiAgSU5URVJDRVBUX1NOSVBQRVRTLFxuICBMQU5FX1dBWVBPSU5UUyxcbiAgUE9SVFMsXG4gIFFVT1RBX1RFTVBMQVRFUyxcbiAgUkFUSU9OX0VGRkVDVFMsXG4gIFNFQ09ORFNfUEVSX01PTlRILFxuICBUT1RBTF9DQU1QQUlHTl9NT05USFMsXG4gIFdBUl9QSEFTRVMsXG4gIFdPTEZQQUNLX05BTUVTLFxufSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHtcbiAgQ2FyZ29UeXBlLFxuICBDb252b3ksXG4gIEZvcm1hdGlvblR5cGUsXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBJbmR1c3RyaWFsQWxsb2NhdGlvbixcbiAgSW50ZXJjZXB0LFxuICBMYW5lSWQsXG4gIE9wc0xvZ0VudHJ5LFxuICBSYXRpb25MZXZlbCxcbiAgUmVjb25GbGlnaHQsXG4gIFNjcmVlblN0YXRlLFxuICBTaW1FdmVudCxcbiAgU3Rvcm0sXG4gIFRoZWF0ZXJJZCxcbiAgVGhlYXRlclF1b3RhLFxuICBWZWMyLFxuICBXb2xmcGFjayxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmZ1bmN0aW9uIGNsYW1wKHY6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KG1pbiwgTWF0aC5taW4obWF4LCB2KSk7XG59XG5cbmZ1bmN0aW9uIGRpc3QoYTogVmVjMiwgYjogVmVjMik6IG51bWJlciB7XG4gIGNvbnN0IGR4ID0gYS54IC0gYi54O1xuICBjb25zdCBkeSA9IGEueSAtIGIueTtcbiAgcmV0dXJuIE1hdGguaHlwb3QoZHgsIGR5KTtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPHtcbiAgZXZlbnQ6IChldjogU2ltRXZlbnQpID0+IHZvaWQ7XG4gIHN0YXRlQ2hhbmdlZDogKCkgPT4gdm9pZDtcbn0+IHtcbiAgcHJpdmF0ZSBuZXh0SWQgPSAxO1xuICBwcml2YXRlIHJuZ1NlZWQgPSAxOTQxMDU7XG5cbiAgcHVibGljIHNjcmVlbjogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwdWJsaWMgdmljdG9yeSA9IGZhbHNlO1xuICBwdWJsaWMgZ2FtZU92ZXJSZWFzb24gPSAnJztcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIGxpdmVzID0gMzsgLy8gUmVtYWluaW5nIGNyaXRpY2FsIHF1b3RhIGZhaWx1cmVzIGFsbG93ZWQgYmVmb3JlIHN0YXJ2YXRpb25cblxuICBwdWJsaWMgY2FtcGFpZ25UaW1lID0gMDsgLy8gc2Vjb25kc1xuICBwdWJsaWMgbW9udGhJbmRleCA9IDA7XG4gIHB1YmxpYyBwaGFzZUluZGV4ID0gMDtcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuICBwdWJsaWMgc3BlZWQgPSAxO1xuXG4gIHB1YmxpYyBtb3JhbGUgPSA4MDtcbiAgcHVibGljIHN1c3BpY2lvbiA9IDg7XG4gIHB1YmxpYyBjaXBoZXJCbGFja291dFRpbWVyID0gMDtcblxuICBwdWJsaWMgc3VwcGxpZXMgPSAxMzA7XG4gIHB1YmxpYyBtZXJjaGFudFNoaXBzID0gODtcbiAgcHVibGljIGVzY29ydHMgPSA0O1xuICBwdWJsaWMgbGFuZGluZ0NyYWZ0ID0gMztcblxuICBwdWJsaWMgdGFidWxhdG9yTGV2ZWwgPSAxO1xuICBwdWJsaWMgaW50ZWxQcm9ncmVzcyA9IDA7XG4gIHB1YmxpYyBzaGlwUHJvZ3Jlc3MgPSAwO1xuICBwdWJsaWMgZXNjb3J0UHJvZ3Jlc3MgPSAwO1xuICBwdWJsaWMgZXNjb3J0RnVlbFJhbmdlID0gMC42MjsgLy8gMC42MiAtPiAxLjAgY2xvc2VzIE1pZC1BdGxhbnRpYyBHYXBcbiAgcHVibGljIHJlY29uQ29vbGRvd24gPSAwO1xuXG4gIHB1YmxpYyByYXRpb25MZXZlbDogUmF0aW9uTGV2ZWwgPSAnU1RBTkRBUkQnO1xuICBwdWJsaWMgYWxsb2NhdGlvbjogSW5kdXN0cmlhbEFsbG9jYXRpb24gPSB7XG4gICAgbXVuaXRpb25zOiA0MCxcbiAgICBzaGlwczogMjUsXG4gICAgZXNjb3J0czogMjAsXG4gICAgaW50ZWw6IDE1LFxuICB9O1xuXG4gIHB1YmxpYyBjb252b3lzOiBDb252b3lbXSA9IFtdO1xuICBwdWJsaWMgd29sZnBhY2tzOiBXb2xmcGFja1tdID0gW107XG4gIHB1YmxpYyBzdG9ybXM6IFN0b3JtW10gPSBbXTtcbiAgcHVibGljIGludGVyY2VwdHM6IEludGVyY2VwdFtdID0gW107XG4gIHB1YmxpYyByZWNvbkZsaWdodHM6IFJlY29uRmxpZ2h0W10gPSBbXTtcbiAgcHVibGljIHF1b3RhczogVGhlYXRlclF1b3RhW10gPSBbXTtcbiAgcHVibGljIGxvZ3M6IE9wc0xvZ0VudHJ5W10gPSBbXTtcblxuICBwdWJsaWMgc3RhdHMgPSB7XG4gICAgY29udm95c0Fycml2ZWQ6IDAsXG4gICAgY29udm95c0xvc3Q6IDAsXG4gICAgcXVvdGFzQ29tcGxldGVkOiAwLFxuICAgIHF1b3Rhc0ZhaWxlZDogMCxcbiAgICBpbnRlcmNlcHRzRGVjcnlwdGVkOiAwLFxuICAgIHJlY29uRmxpZ2h0c1NlbnQ6IDAsXG4gIH07XG5cbiAgcHJpdmF0ZSB3b2xmcGFja1RpbWVyID0gNjtcbiAgcHJpdmF0ZSBzdG9ybVRpbWVyID0gOTtcbiAgcHJpdmF0ZSBxdW90YVRpbWVyID0gMTQ7XG4gIHByaXZhdGUgY29udm95U2VyaWFsID0gMTAxO1xuICBwcml2YXRlIGxvZ0lkID0gMTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMucmVzZXQoJ3RpdGxlJyk7XG4gIH1cblxuICBwcml2YXRlIHJhbmQoKTogbnVtYmVyIHtcbiAgICAvLyBEZXRlcm1pbmlzdGljIExDRyBmb3IgcmVwcm9kdWNpYmxlIHNpbXVsYXRpb24gdGVzdHNcbiAgICB0aGlzLnJuZ1NlZWQgPSAodGhpcy5ybmdTZWVkICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1NlZWQgLyA0Mjk0OTY3Mjk2O1xuICB9XG5cbiAgcHVibGljIHJlc2V0KGluaXRpYWxTY3JlZW46IFNjcmVlblN0YXRlID0gJ3BsYXlpbmcnKTogdm9pZCB7XG4gICAgdGhpcy5uZXh0SWQgPSAxO1xuICAgIHRoaXMucm5nU2VlZCA9IDE5NDEwNTtcbiAgICB0aGlzLnNjcmVlbiA9IGluaXRpYWxTY3JlZW47XG4gICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgdGhpcy5nYW1lT3ZlclJlYXNvbiA9ICcnO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMubGl2ZXMgPSAzO1xuXG4gICAgdGhpcy5jYW1wYWlnblRpbWUgPSAwO1xuICAgIHRoaXMubW9udGhJbmRleCA9IDA7XG4gICAgdGhpcy5waGFzZUluZGV4ID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWQgPSAxO1xuXG4gICAgdGhpcy5tb3JhbGUgPSA4MDtcbiAgICB0aGlzLnN1c3BpY2lvbiA9IDg7XG4gICAgdGhpcy5jaXBoZXJCbGFja291dFRpbWVyID0gMDtcblxuICAgIHRoaXMuc3VwcGxpZXMgPSAxMzA7XG4gICAgdGhpcy5tZXJjaGFudFNoaXBzID0gODtcbiAgICB0aGlzLmVzY29ydHMgPSA0O1xuICAgIHRoaXMubGFuZGluZ0NyYWZ0ID0gMztcblxuICAgIHRoaXMudGFidWxhdG9yTGV2ZWwgPSAxO1xuICAgIHRoaXMuaW50ZWxQcm9ncmVzcyA9IDA7XG4gICAgdGhpcy5zaGlwUHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMuZXNjb3J0UHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMuZXNjb3J0RnVlbFJhbmdlID0gMC42MjtcbiAgICB0aGlzLnJlY29uQ29vbGRvd24gPSAwO1xuXG4gICAgdGhpcy5yYXRpb25MZXZlbCA9ICdTVEFOREFSRCc7XG4gICAgdGhpcy5hbGxvY2F0aW9uID0geyBtdW5pdGlvbnM6IDQwLCBzaGlwczogMjUsIGVzY29ydHM6IDIwLCBpbnRlbDogMTUgfTtcblxuICAgIHRoaXMuY29udm95cyA9IFtdO1xuICAgIHRoaXMud29sZnBhY2tzID0gW107XG4gICAgdGhpcy5zdG9ybXMgPSBbXTtcbiAgICB0aGlzLmludGVyY2VwdHMgPSBbXTtcbiAgICB0aGlzLnJlY29uRmxpZ2h0cyA9IFtdO1xuICAgIHRoaXMucXVvdGFzID0gW107XG4gICAgdGhpcy5sb2dzID0gW107XG5cbiAgICB0aGlzLnN0YXRzID0ge1xuICAgICAgY29udm95c0Fycml2ZWQ6IDAsXG4gICAgICBjb252b3lzTG9zdDogMCxcbiAgICAgIHF1b3Rhc0NvbXBsZXRlZDogMCxcbiAgICAgIHF1b3Rhc0ZhaWxlZDogMCxcbiAgICAgIGludGVyY2VwdHNEZWNyeXB0ZWQ6IDAsXG4gICAgICByZWNvbkZsaWdodHNTZW50OiAwLFxuICAgIH07XG5cbiAgICB0aGlzLndvbGZwYWNrVGltZXIgPSAxMDtcbiAgICB0aGlzLnN0b3JtVGltZXIgPSAxMjtcbiAgICB0aGlzLnF1b3RhVGltZXIgPSAxNjtcbiAgICB0aGlzLmNvbnZveVNlcmlhbCA9IDEwMTtcblxuICAgIC8vIFNlZWQgaW5pdGlhbCBsaXZlIGJvYXJkIHN0YXRlIHNvIHRoZSBwbG90dGluZyB0YWJsZSBpcyBpbW1lZGlhdGVseSBhbGl2ZVxuICAgIHRoaXMuc3Bhd25TdG9ybSh7IHg6IDAuNDUsIHk6IDAuMzQgfSk7XG4gICAgdGhpcy5zcGF3bldvbGZwYWNrKCdDRU5URVInLCB7IHg6IDAuNTIsIHk6IDAuNDggfSwgdHJ1ZSk7XG4gICAgdGhpcy5zcGF3blF1b3RhRnJvbVRlbXBsYXRlKFFVT1RBX1RFTVBMQVRFU1swXSk7XG4gICAgdGhpcy5zcGF3blF1b3RhRnJvbVRlbXBsYXRlKFFVT1RBX1RFTVBMQVRFU1sxXSk7XG5cbiAgICAvLyBMYXVuY2ggb25lIGluaXRpYWwgY29udm95IGluIHRyYW5zaXQgZm9yIGltbWVkaWF0ZSB2aXN1YWwgbW90aW9uXG4gICAgdGhpcy5kaXNwYXRjaENvbnZveSgnVUsnLCAnTk9SVEgnLCAnU1VQUExJRVMnLCAxLCAnVElHSFQnLCB0cnVlKTtcbiAgICB0aGlzLmFkZExvZygnUGxvdHRpbmcgdGFibGUgYWN0aXZlLiBEZWNyeXB0IEVuaWdtYSBpbnRlcmNlcHRzICYgcm91dGUgY29udm95cyBzYWZlbHkuJywgJ2luZm8nKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuYWRkTG9nKCdNQVkgMTk0MSBcdTIwMTQgQWxsaWVkIEF0bGFudGljIE9wZXJhdGlvbnMgY29tbWVuY2VkLicsICdnb29kJyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYWRkTG9nKHRleHQ6IHN0cmluZywgdG9uZTogT3BzTG9nRW50cnlbJ3RvbmUnXSA9ICdpbmZvJyk6IHZvaWQge1xuICAgIHRoaXMubG9ncy51bnNoaWZ0KHsgaWQ6IHRoaXMubG9nSWQrKywgdGV4dCwgdG9uZSB9KTtcbiAgICBpZiAodGhpcy5sb2dzLmxlbmd0aCA+IDQpIHtcbiAgICAgIHRoaXMubG9ncy5sZW5ndGggPSA0O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRTcGVlZChzcGVlZDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zcGVlZCA9IGNsYW1wKHNwZWVkLCAxLCAyKTtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgc2V0UGF1c2VkKHBhdXNlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcGF1c2VkO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgc2V0UmF0aW9uTGV2ZWwobGV2ZWw6IFJhdGlvbkxldmVsKTogdm9pZCB7XG4gICAgdGhpcy5yYXRpb25MZXZlbCA9IGxldmVsO1xuICAgIHRoaXMuYWRkTG9nKGBDaXZpbGlhbiByYXRpb25pbmcgc2V0IHRvICR7bGV2ZWwucmVwbGFjZSgnXycsICcgJyl9LmAsICdpbmZvJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRBbGxvY2F0aW9uKGtleToga2V5b2YgSW5kdXN0cmlhbEFsbG9jYXRpb24sIHJhd1ZhbHVlOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB0YXJnZXQgPSBjbGFtcChNYXRoLnJvdW5kKHJhd1ZhbHVlIC8gNSkgKiA1LCAwLCAxMDApO1xuICAgIGNvbnN0IG90aGVycyA9IChbJ211bml0aW9ucycsICdzaGlwcycsICdlc2NvcnRzJywgJ2ludGVsJ10gYXMgY29uc3QpLmZpbHRlcigoaykgPT4gayAhPT0ga2V5KTtcbiAgICBjb25zdCByZW1haW5pbmcgPSAxMDAgLSB0YXJnZXQ7XG4gICAgY29uc3QgY3VycmVudE90aGVyU3VtID0gb3RoZXJzLnJlZHVjZSgoYWNjLCBrKSA9PiBhY2MgKyB0aGlzLmFsbG9jYXRpb25ba10sIDApO1xuXG4gICAgdGhpcy5hbGxvY2F0aW9uW2tleV0gPSB0YXJnZXQ7XG4gICAgaWYgKGN1cnJlbnRPdGhlclN1bSA8PSAwKSB7XG4gICAgICBjb25zdCBzaGFyZSA9IE1hdGguZmxvb3IocmVtYWluaW5nIC8gb3RoZXJzLmxlbmd0aCk7XG4gICAgICBsZXQgcmVtID0gcmVtYWluaW5nIC0gc2hhcmUgKiBvdGhlcnMubGVuZ3RoO1xuICAgICAgZm9yIChjb25zdCBrIG9mIG90aGVycykge1xuICAgICAgICB0aGlzLmFsbG9jYXRpb25ba10gPSBzaGFyZSArIChyZW0gPiAwID8gMSA6IDApO1xuICAgICAgICByZW0gPSBNYXRoLm1heCgwLCByZW0gLSAxKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgbGV0IGRpc3RyaWJ1dGVkID0gMDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgb3RoZXJzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGsgPSBvdGhlcnNbaV07XG4gICAgICAgIGlmIChpID09PSBvdGhlcnMubGVuZ3RoIC0gMSkge1xuICAgICAgICAgIHRoaXMuYWxsb2NhdGlvbltrXSA9IE1hdGgubWF4KDAsIHJlbWFpbmluZyAtIGRpc3RyaWJ1dGVkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCB2YWwgPSBNYXRoLnJvdW5kKCh0aGlzLmFsbG9jYXRpb25ba10gLyBjdXJyZW50T3RoZXJTdW0pICogcmVtYWluaW5nKTtcbiAgICAgICAgICB0aGlzLmFsbG9jYXRpb25ba10gPSB2YWw7XG4gICAgICAgICAgZGlzdHJpYnV0ZWQgKz0gdmFsO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgY2FuRGlzcGF0Y2goY2FyZ286IENhcmdvVHlwZSwgZXNjb3J0czogbnVtYmVyKTogeyBvazogYm9vbGVhbjsgcmVhc29uPzogc3RyaW5nIH0ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0NhbXBhaWduIG5vdCBhY3RpdmUnIH07XG4gICAgY29uc3Qgc3VwcGx5Q29zdCA9IGNhcmdvID09PSAnU1VQUExJRVMnID8gNDAgOiAyNTtcbiAgICBpZiAodGhpcy5zdXBwbGllcyA8IHN1cHBseUNvc3QpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBgTmVlZCAke3N1cHBseUNvc3R9IFN1cHBsaWVzYCB9O1xuICAgIGlmIChjYXJnbyA9PT0gJ1NVUFBMSUVTJyAmJiB0aGlzLm1lcmNoYW50U2hpcHMgPCAxKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ05vIE1lcmNoYW50IFNoaXBzIGF2YWlsYWJsZScgfTtcbiAgICB9XG4gICAgaWYgKGNhcmdvID09PSAnTEFORElORycgJiYgdGhpcy5sYW5kaW5nQ3JhZnQgPCAxKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ05vIExhbmRpbmcgQ3JhZnQgKExTVCkgYXZhaWxhYmxlJyB9O1xuICAgIH1cbiAgICBpZiAodGhpcy5lc2NvcnRzIDwgZXNjb3J0cykge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246IGBOZWVkICR7ZXNjb3J0c30gRXNjb3J0KHMpYCB9O1xuICAgIH1cbiAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICB9XG5cbiAgcHVibGljIGRpc3BhdGNoQ29udm95KFxuICAgIHRoZWF0ZXI6IFRoZWF0ZXJJZCxcbiAgICBsYW5lOiBMYW5lSWQsXG4gICAgY2FyZ286IENhcmdvVHlwZSxcbiAgICBlc2NvcnRDb3VudDogbnVtYmVyLFxuICAgIGZvcm1hdGlvbjogRm9ybWF0aW9uVHlwZSxcbiAgICBmcmVlSW5pdGlhbCA9IGZhbHNlXG4gICk6IENvbnZveSB8IG51bGwge1xuICAgIGNvbnN0IGVmZmVjdGl2ZUxhbmU6IExhbmVJZCA9IHRoZWF0ZXIgPT09ICdQQUMnID8gJ1BBQ0lGSUMnIDogbGFuZTtcbiAgICBpZiAoIWZyZWVJbml0aWFsKSB7XG4gICAgICBjb25zdCBjaGVjayA9IHRoaXMuY2FuRGlzcGF0Y2goY2FyZ28sIGVzY29ydENvdW50KTtcbiAgICAgIGlmICghY2hlY2sub2spIHtcbiAgICAgICAgdGhpcy5hZGRMb2coY2hlY2sucmVhc29uID8/ICdDYW5ub3QgZGlzcGF0Y2ggY29udm95LicsICd3YXJuJyk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfVxuICAgICAgdGhpcy5zdXBwbGllcyAtPSBjYXJnbyA9PT0gJ1NVUFBMSUVTJyA/IDQwIDogMjU7XG4gICAgICBpZiAoY2FyZ28gPT09ICdTVVBQTElFUycpIHRoaXMubWVyY2hhbnRTaGlwcyAtPSAxO1xuICAgICAgZWxzZSB0aGlzLmxhbmRpbmdDcmFmdCAtPSAxO1xuICAgICAgdGhpcy5lc2NvcnRzIC09IGVzY29ydENvdW50O1xuICAgIH1cblxuICAgIGNvbnN0IHdheXBvaW50cyA9IGJ1aWxkUm91dGVXYXlwb2ludHModGhlYXRlciwgZWZmZWN0aXZlTGFuZSk7XG4gICAgY29uc3Qgc3RhcnQgPSB3YXlwb2ludHNbMF07XG4gICAgY29uc3QgbmV4dCA9IHdheXBvaW50c1sxXSA/PyBzdGFydDtcbiAgICBjb25zdCBjb252b3k6IENvbnZveSA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRJZCsrLFxuICAgICAgY29kZU5hbWU6IGBIWC0ke3RoaXMuY29udm95U2VyaWFsKyt9YCxcbiAgICAgIHRoZWF0ZXIsXG4gICAgICBsYW5lOiBlZmZlY3RpdmVMYW5lLFxuICAgICAgY2FyZ28sXG4gICAgICBjYXJnb0Ftb3VudDogY2FyZ28gPT09ICdTVVBQTElFUycgPyA0MCA6IDEsXG4gICAgICBlc2NvcnRzOiBlc2NvcnRDb3VudCxcbiAgICAgIGZvcm1hdGlvbixcbiAgICAgIHdheXBvaW50cyxcbiAgICAgIHdheXBvaW50SW5kZXg6IDEsXG4gICAgICBwb3M6IHsgLi4uc3RhcnQgfSxcbiAgICAgIGFuZ2xlOiBNYXRoLmF0YW4yKG5leHQueSAtIHN0YXJ0LnksIG5leHQueCAtIHN0YXJ0LngpLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBpblN0b3JtOiBmYWxzZSxcbiAgICAgIHVuZGVyQXR0YWNrOiBmYWxzZSxcbiAgICAgIGhwOiAxMDAsXG4gICAgICBlc2NvcnRJblJhbmdlOiB0cnVlLFxuICAgICAgYXZvaWRlZENoZWNrZWRQYWNrczogW10sXG4gICAgfTtcbiAgICB0aGlzLmNvbnZveXMucHVzaChjb252b3kpO1xuXG4gICAgLy8gQ29kZWJyZWFrIFNlY3JlY3kgQ2hlY2sgb24gRGlzcGF0Y2g6XG4gICAgLy8gSWYgcGxheWVyIGRlbGliZXJhdGVseSBhdm9pZHMgYSBkZWNyeXB0ZWQtb25seSB3b2xmcGFjayBvbiB0aGUgZGlyZWN0IGxhbmUgKENFTlRFUikgYnkgY2hvb3NpbmcgTk9SVEgvU09VVEggd2l0aG91dCBSZWNvbiBjb3ZlclxuICAgIGlmICghZnJlZUluaXRpYWwgJiYgdGhlYXRlciAhPT0gJ1BBQycgJiYgZWZmZWN0aXZlTGFuZSAhPT0gJ0NFTlRFUicpIHtcbiAgICAgIGNvbnN0IHVuY292ZXJlZENlbnRlclBhY2sgPSB0aGlzLndvbGZwYWNrcy5maW5kKFxuICAgICAgICAodykgPT4gdy5sYW5lSGludCA9PT0gJ0NFTlRFUicgJiYgdy5yZXZlYWxlZEJ5Q2lwaGVyICYmICF3LmNvdmVyZWRCeVJlY29uXG4gICAgICApO1xuICAgICAgaWYgKHVuY292ZXJlZENlbnRlclBhY2spIHtcbiAgICAgICAgY29udm95LmF2b2lkZWRDaGVja2VkUGFja3MucHVzaCh1bmNvdmVyZWRDZW50ZXJQYWNrLmlkKTtcbiAgICAgICAgdGhpcy5yYWlzZVN1c3BpY2lvbihcbiAgICAgICAgICAxNCxcbiAgICAgICAgICBgU3VzcGljaW9uICsxNCUgXHUyMDE0ICR7Y29udm95LmNvZGVOYW1lfSBieXBhc3NlZCBkZWNyeXB0ZWQgUGFjayAke3VuY292ZXJlZENlbnRlclBhY2suY29kZU5hbWV9IHdpdGhvdXQgUmVjb24gY292ZXIhYFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghZnJlZUluaXRpYWwpIHtcbiAgICAgIHRoaXMuYWRkTG9nKFxuICAgICAgICBgRGlzcGF0Y2hlZCAke2NvbnZveS5jb2RlTmFtZX0gKCR7Y2FyZ28gPT09ICdTVVBQTElFUycgPyAnNDAgU1VQJyA6ICcxIExTVCd9KSB2aWEgJHtlZmZlY3RpdmVMYW5lfSB0byAke1BPUlRTW3RoZWF0ZXJdLnNob3J0TGFiZWx9LmAsXG4gICAgICAgICdpbmZvJ1xuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7IHR5cGU6ICdjb252b3lfZGlzcGF0Y2hlZCcsIHBvczogeyAuLi5zdGFydCB9IH0pO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiBjb252b3k7XG4gIH1cblxuICBwdWJsaWMgcmVyb3V0ZUNvbnZveShjb252b3lJZDogbnVtYmVyLCB3YXlwb2ludDogVmVjMik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGNvbnZveSA9IHRoaXMuY29udm95cy5maW5kKChjKSA9PiBjLmlkID09PSBjb252b3lJZCk7XG4gICAgaWYgKCFjb252b3kpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBkZXN0ID0gY29udm95LndheXBvaW50c1tjb252b3kud2F5cG9pbnRzLmxlbmd0aCAtIDFdO1xuICAgIGNvbnZveS53YXlwb2ludHMgPSBbeyAuLi5jb252b3kucG9zIH0sIHsgLi4ud2F5cG9pbnQgfSwgeyAuLi5kZXN0IH1dO1xuICAgIGNvbnZveS53YXlwb2ludEluZGV4ID0gMTtcblxuICAgIC8vIENoZWNrIGlmIHJlcm91dGluZyBkaXJlY3RseSBkb2RnZXMgYW4gdW5jb3ZlcmVkIGNpcGhlci1yZXZlYWxlZCB3b2xmcGFja1xuICAgIGZvciAoY29uc3Qgd3Agb2YgdGhpcy53b2xmcGFja3MpIHtcbiAgICAgIGlmICh3cC5yZXZlYWxlZEJ5Q2lwaGVyICYmICF3cC5jb3ZlcmVkQnlSZWNvbiAmJiAhY29udm95LmF2b2lkZWRDaGVja2VkUGFja3MuaW5jbHVkZXMod3AuaWQpKSB7XG4gICAgICAgIGlmIChkaXN0KGNvbnZveS5wb3MsIHdwLnBvcykgPCAwLjI0ICYmIGRpc3Qod2F5cG9pbnQsIHdwLnBvcykgPiB3cC5yYWRpdXMgKyAwLjA4KSB7XG4gICAgICAgICAgY29udm95LmF2b2lkZWRDaGVja2VkUGFja3MucHVzaCh3cC5pZCk7XG4gICAgICAgICAgdGhpcy5yYWlzZVN1c3BpY2lvbihcbiAgICAgICAgICAgIDE2LFxuICAgICAgICAgICAgYFN1c3BpY2lvbiArMTYlIFx1MjAxNCAke2NvbnZveS5jb2RlTmFtZX0gc3dlcnZlZCBhcm91bmQgZGVjcnlwdGVkIFBhY2sgJHt3cC5jb2RlTmFtZX0gd2l0aG91dCBSZWNvbiFgXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuYWRkTG9nKGBSZXJvdXRlZCAke2NvbnZveS5jb2RlTmFtZX0gdG8gbmV3IEF0bGFudGljIHdheXBvaW50LmAsICdpbmZvJyk7XG4gICAgdGhpcy5lbWl0KCdldmVudCcsIHsgdHlwZTogJ2NvbnZveV9kaXNwYXRjaGVkJywgcG9zOiB7IC4uLndheXBvaW50IH0gfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydERlY3J5cHRpbmcoaW50ZXJjZXB0SWQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLmNpcGhlckJsYWNrb3V0VGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmFkZExvZygnQ0lQSEVSIEJMQUNLT1VUIGFjdGl2ZSBcdTIwMTQgdGFidWxhdG9ycyByZS1zeW5jaW5nIScsICdkYW5nZXInKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgaXRlbSA9IHRoaXMuaW50ZXJjZXB0cy5maW5kKChpKSA9PiBpLmlkID09PSBpbnRlcmNlcHRJZCAmJiAhaS5kZWNyeXB0ZWQpO1xuICAgIGlmICghaXRlbSkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICghaXRlbS5kZWNyeXB0aW5nKSB7XG4gICAgICBpdGVtLmRlY3J5cHRpbmcgPSB0cnVlO1xuICAgICAgaXRlbS5wcm9ncmVzcyA9IE1hdGgubWluKDEwMCwgaXRlbS5wcm9ncmVzcyArIDE4KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gTWFudWFsIHJvdG9yIGFsaWdubWVudCB0YXAgYm9vc3QhXG4gICAgICBpdGVtLnByb2dyZXNzID0gTWF0aC5taW4oMTAwLCBpdGVtLnByb2dyZXNzICsgMTYgKyB0aGlzLnRhYnVsYXRvckxldmVsICogNCk7XG4gICAgfVxuICAgIGlmIChpdGVtLnByb2dyZXNzID49IDEwMCkge1xuICAgICAgdGhpcy5jb21wbGV0ZUludGVyY2VwdChpdGVtKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcGxldGVJbnRlcmNlcHQoaXRlbTogSW50ZXJjZXB0KTogdm9pZCB7XG4gICAgaXRlbS5kZWNyeXB0ZWQgPSB0cnVlO1xuICAgIGl0ZW0uZGVjcnlwdGluZyA9IGZhbHNlO1xuICAgIGl0ZW0ucHJvZ3Jlc3MgPSAxMDA7XG4gICAgdGhpcy5zdGF0cy5pbnRlcmNlcHRzRGVjcnlwdGVkICs9IDE7XG4gICAgdGhpcy5zY29yZSArPSAzNTtcblxuICAgIGNvbnN0IHdwID0gdGhpcy53b2xmcGFja3MuZmluZCgodykgPT4gdy5pZCA9PT0gaXRlbS50YXJnZXRXb2xmcGFja0lkKTtcbiAgICBpZiAod3ApIHtcbiAgICAgIHdwLnJldmVhbGVkQnlDaXBoZXIgPSB0cnVlO1xuICAgICAgdGhpcy5hZGRMb2coXG4gICAgICAgIGBERUNSWVBURUQ6IFBhY2sgJHt3cC5jb2RlTmFtZX0gbG9jYXRlZCBpbiAke3dwLmxhbmVIaW50fSBsYW5lISBTZW5kIFJlY29uIGJlZm9yZSBkb2RnaW5nLmAsXG4gICAgICAgICdnb29kJ1xuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7IHR5cGU6ICdpbnRlcmNlcHRfZGVjcnlwdGVkJywgcG9zOiB7IC4uLndwLnBvcyB9IH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaFJlY29uRmxpZ2h0KHRhcmdldDogVmVjMik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMucmVjb25Db29sZG93biA+IDApIHtcbiAgICAgIHRoaXMuYWRkTG9nKGBSZWNvbiBwYXRyb2wgcmVmdWVsaW5nICgke01hdGguY2VpbCh0aGlzLnJlY29uQ29vbGRvd24pfXMpLmAsICd3YXJuJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIC8vIExhdW5jaCBmcm9tIG5lYXJlc3QgQWxsaWVkIGFpcmJhc2UgKEhhbGlmYXggb3IgQnJpdGFpbilcbiAgICBjb25zdCBzdGFydDogVmVjMiA9XG4gICAgICB0YXJnZXQueCA8IDAuNSA/IHsgLi4uUE9SVFMuSEFMLnBvcyB9IDogeyAuLi5QT1JUUy5VSy5wb3MgfTtcbiAgICBjb25zdCBmbGlnaHQ6IFJlY29uRmxpZ2h0ID0ge1xuICAgICAgaWQ6IHRoaXMubmV4dElkKyssXG4gICAgICBzdGFydCxcbiAgICAgIHRhcmdldDogeyB4OiBjbGFtcCh0YXJnZXQueCwgMC4wOCwgMC45MiksIHk6IGNsYW1wKHRhcmdldC55LCAwLjEyLCAwLjkyKSB9LFxuICAgICAgcG9zOiB7IC4uLnN0YXJ0IH0sXG4gICAgICBhbmdsZTogTWF0aC5hdGFuMih0YXJnZXQueSAtIHN0YXJ0LnksIHRhcmdldC54IC0gc3RhcnQueCksXG4gICAgICBwcm9ncmVzczogMCxcbiAgICAgIHBpbmdlZDogZmFsc2UsXG4gICAgfTtcbiAgICB0aGlzLnJlY29uRmxpZ2h0cy5wdXNoKGZsaWdodCk7XG4gICAgdGhpcy5yZWNvbkNvb2xkb3duID0gTWF0aC5tYXgoNiwgMTMgLSB0aGlzLnRhYnVsYXRvckxldmVsICogMik7XG4gICAgdGhpcy5zdGF0cy5yZWNvbkZsaWdodHNTZW50ICs9IDE7XG4gICAgdGhpcy5hZGRMb2coJ0NhdGFsaW5hIFJlY29uIEZsaWdodCBhaXJib3JuZSBcdTIwMTQgZXN0YWJsaXNoaW5nIHBsYXVzaWJsZSB2aXN1YWwgY292ZXIuJywgJ2luZm8nKTtcbiAgICB0aGlzLmVtaXQoJ2V2ZW50JywgeyB0eXBlOiAncmVjb25fcGluZycsIHBvczogeyAuLi5zdGFydCB9IH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHJhaXNlU3VzcGljaW9uKGFtb3VudDogbnVtYmVyLCByZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3VzcGljaW9uID0gY2xhbXAodGhpcy5zdXNwaWNpb24gKyBhbW91bnQsIDAsIDEwMCk7XG4gICAgdGhpcy5hZGRMb2cocmVhc29uLCAnd2FybicpO1xuICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7IHR5cGU6ICdzdXNwaWNpb25fc3Bpa2UnLCBtZXNzYWdlOiByZWFzb24gfSk7XG5cbiAgICBpZiAodGhpcy5zdXNwaWNpb24gPj0gMTAwICYmIHRoaXMuY2lwaGVyQmxhY2tvdXRUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmNpcGhlckJsYWNrb3V0VGltZXIgPSAyMjtcbiAgICAgIHRoaXMuc3VzcGljaW9uID0gMzU7XG4gICAgICAvLyBFbmVteSBjaGFuZ2VzIGNpcGhlciB3aGVlbHM6IGhpZGUgYWxsIGNpcGhlci1vbmx5IHdvbGZwYWNrcyFcbiAgICAgIGZvciAoY29uc3Qgd3Agb2YgdGhpcy53b2xmcGFja3MpIHtcbiAgICAgICAgaWYgKCF3cC5jb3ZlcmVkQnlSZWNvbikge1xuICAgICAgICAgIHdwLnJldmVhbGVkQnlDaXBoZXIgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5hZGRMb2coXG4gICAgICAgICdDSVBIRVIgQkxBQ0tPVVQhIEVuZW15IHN1c3BlY3RzIGNvZGVicmVhayBhbmQgY2hhbmdlZCBFbmlnbWEgcm90b3JzICgyMnMpLicsXG4gICAgICAgICdkYW5nZXInXG4gICAgICApO1xuICAgICAgdGhpcy5lbWl0KCdldmVudCcsIHsgdHlwZTogJ2NpcGhlcl9ibGFja291dCcgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bldvbGZwYWNrKGZvcmNlZExhbmU/OiBMYW5lSWQsIGZvcmNlZFBvcz86IFZlYzIsIGltbWVkaWF0ZUludGVyY2VwdCA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgbGFuZXM6IExhbmVJZFtdID0gWydOT1JUSCcsICdDRU5URVInLCAnU09VVEgnLCAnUEFDSUZJQyddO1xuICAgIGNvbnN0IGxhbmUgPVxuICAgICAgZm9yY2VkTGFuZSA/P1xuICAgICAgKHRoaXMucmFuZCgpIDwgMC40MlxuICAgICAgICA/ICdDRU5URVInXG4gICAgICAgIDogdGhpcy5yYW5kKCkgPCAwLjcyXG4gICAgICAgICAgPyAnTk9SVEgnXG4gICAgICAgICAgOiB0aGlzLnJhbmQoKSA8IDAuOVxuICAgICAgICAgICAgPyAnU09VVEgnXG4gICAgICAgICAgICA6ICdQQUNJRklDJyk7XG5cbiAgICBsZXQgcG9zOiBWZWMyO1xuICAgIGlmIChmb3JjZWRQb3MpIHtcbiAgICAgIHBvcyA9IHsgLi4uZm9yY2VkUG9zIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHB0cyA9IExBTkVfV0FZUE9JTlRTW2xhbmVdO1xuICAgICAgY29uc3QgcGljayA9IHB0c1tNYXRoLm1pbihwdHMubGVuZ3RoIC0gMSwgMSArIE1hdGguZmxvb3IodGhpcy5yYW5kKCkgKiAocHRzLmxlbmd0aCAtIDEpKSldO1xuICAgICAgcG9zID0ge1xuICAgICAgICB4OiBjbGFtcChwaWNrLnggKyAodGhpcy5yYW5kKCkgLSAwLjUpICogMC4wOCwgMC4xNCwgMC43NiksXG4gICAgICAgIHk6IGNsYW1wKHBpY2sueSArICh0aGlzLnJhbmQoKSAtIDAuNSkgKiAwLjA4LCAwLjIsIDAuODYpLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICBjb25zdCBuYW1lID0gV09MRlBBQ0tfTkFNRVNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIFdPTEZQQUNLX05BTUVTLmxlbmd0aCldO1xuICAgIGNvbnN0IHdwOiBXb2xmcGFjayA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRJZCsrLFxuICAgICAgY29kZU5hbWU6IG5hbWUsXG4gICAgICBwb3MsXG4gICAgICByYWRpdXM6IDAuMDY4LFxuICAgICAgbGFuZUhpbnQ6IGxhbmUsXG4gICAgICBzdHJlbmd0aDogMSArIE1hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBNYXRoLm1pbigzLCB0aGlzLnBoYXNlSW5kZXggKyAyKSksXG4gICAgICByZXZlYWxlZEJ5Q2lwaGVyOiBmYWxzZSxcbiAgICAgIGNvdmVyZWRCeVJlY29uOiBmYWxzZSxcbiAgICAgIHR0bDogNDQgKyB0aGlzLnJhbmQoKSAqIDIwLFxuICAgICAgYXR0YWNrQ29vbGRvd246IDAsXG4gICAgfTtcbiAgICB0aGlzLndvbGZwYWNrcy5wdXNoKHdwKTtcblxuICAgIC8vIFF1ZXVlIGFuIGVuY3J5cHRlZCBpbnRlcmNlcHQgZm9yIHRoaXMgd29sZnBhY2tcbiAgICBjb25zdCBzbmlwcGV0cyA9IElOVEVSQ0VQVF9TTklQUEVUU1tsYW5lXTtcbiAgICBjb25zdCBjb2RlVGV4dCA9IHNuaXBwZXRzW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBzbmlwcGV0cy5sZW5ndGgpXTtcbiAgICBjb25zdCBpbnRlcmNlcHQ6IEludGVyY2VwdCA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRJZCsrLFxuICAgICAgY29kZVRleHQsXG4gICAgICBzb3VyY2U6IGxhbmUgPT09ICdQQUNJRklDJyA/ICdNQUdJQycgOiAnRU5JR01BJyxcbiAgICAgIHRhcmdldFdvbGZwYWNrSWQ6IHdwLmlkLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBkZWNyeXB0aW5nOiBmYWxzZSxcbiAgICAgIGRlY3J5cHRlZDogZmFsc2UsXG4gICAgICB0dGw6IHdwLnR0bCAtIDIsXG4gICAgfTtcbiAgICB0aGlzLmludGVyY2VwdHMucHVzaChpbnRlcmNlcHQpO1xuICAgIGlmICghaW1tZWRpYXRlSW50ZXJjZXB0KSB7XG4gICAgICB0aGlzLmVtaXQoJ2V2ZW50JywgeyB0eXBlOiAnaW50ZXJjZXB0X2Fycml2ZWQnIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TdG9ybShmb3JjZWRQb3M/OiBWZWMyKTogdm9pZCB7XG4gICAgY29uc3QgcG9zID0gZm9yY2VkUG9zID8/IHtcbiAgICAgIHg6IDAuMjggKyB0aGlzLnJhbmQoKSAqIDAuNDIsXG4gICAgICB5OiAwLjI0ICsgdGhpcy5yYW5kKCkgKiAwLjQ4LFxuICAgIH07XG4gICAgdGhpcy5zdG9ybXMucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0SWQrKyxcbiAgICAgIHBvcyxcbiAgICAgIHJhZGl1czogMC4wODIsXG4gICAgICB2ZWw6IHsgeDogMC4wMDQgKyB0aGlzLnJhbmQoKSAqIDAuMDA0LCB5OiAodGhpcy5yYW5kKCkgLSAwLjUpICogMC4wMDQgfSxcbiAgICAgIHJvdGF0aW9uOiB0aGlzLnJhbmQoKSAqIE1hdGguUEkgKiAyLFxuICAgICAgdHRsOiAzNCArIHRoaXMucmFuZCgpICogMTgsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduUXVvdGFGcm9tVGVtcGxhdGUodHBsOiAodHlwZW9mIFFVT1RBX1RFTVBMQVRFUylbbnVtYmVyXSk6IHZvaWQge1xuICAgIHRoaXMucXVvdGFzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dElkKyssXG4gICAgICB0aGVhdGVyOiB0cGwudGhlYXRlcixcbiAgICAgIG9wZXJhdGlvbk5hbWU6IHRwbC5vcGVyYXRpb25OYW1lLFxuICAgICAgcmVxdWlyZWRTdXBwbGllczogdHBsLnN1cHBsaWVzLFxuICAgICAgZGVsaXZlcmVkU3VwcGxpZXM6IDAsXG4gICAgICByZXF1aXJlZExhbmRpbmc6IHRwbC5sYW5kaW5nLFxuICAgICAgZGVsaXZlcmVkTGFuZGluZzogMCxcbiAgICAgIHRpbWVSZW1haW5pbmc6IHRwbC5kdXJhdGlvblNlYyxcbiAgICAgIHRvdGFsVGltZTogdHBsLmR1cmF0aW9uU2VjLFxuICAgICAgY29tcGxldGVkOiBmYWxzZSxcbiAgICAgIGZhaWxlZDogZmFsc2UsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduTmV4dFF1b3RhKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZVRoZWF0ZXJzID0gbmV3IFNldChcbiAgICAgIHRoaXMucXVvdGFzLmZpbHRlcigocSkgPT4gIXEuY29tcGxldGVkICYmICFxLmZhaWxlZCkubWFwKChxKSA9PiBxLnRoZWF0ZXIpXG4gICAgKTtcbiAgICBjb25zdCBlbGlnaWJsZSA9IFFVT1RBX1RFTVBMQVRFUy5maWx0ZXIoXG4gICAgICAodCkgPT4gdC5taW5QaGFzZSA8PSB0aGlzLnBoYXNlSW5kZXggJiYgIWFjdGl2ZVRoZWF0ZXJzLmhhcyh0LnRoZWF0ZXIpXG4gICAgKTtcbiAgICBjb25zdCBwb29sID0gZWxpZ2libGUubGVuZ3RoID4gMCA/IGVsaWdpYmxlIDogUVVPVEFfVEVNUExBVEVTLmZpbHRlcigodCkgPT4gdC5taW5QaGFzZSA8PSB0aGlzLnBoYXNlSW5kZXgpO1xuICAgIGNvbnN0IHBpY2sgPSBwb29sW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBwb29sLmxlbmd0aCldO1xuICAgIHRoaXMuc3Bhd25RdW90YUZyb21UZW1wbGF0ZShwaWNrKTtcbiAgICB0aGlzLmFkZExvZyhgTmV3IFRoZWF0ZXIgUXVvdGE6ICR7cGljay5vcGVyYXRpb25OYW1lfSAoJHtwaWNrLnN1cHBsaWVzfSBTVVAke3BpY2subGFuZGluZyA/IGAgKyAke3BpY2subGFuZGluZ30gTFNUYCA6ICcnfSkuYCwgJ2luZm8nKTtcbiAgICB0aGlzLmVtaXQoJ2V2ZW50JywgeyB0eXBlOiAnaW50ZXJjZXB0X2Fycml2ZWQnIH0pO1xuICB9XG5cbiAgcHVibGljIHN0ZXAocmF3RHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBjbGFtcChyYXdEdCwgMCwgMC4yNSkgKiB0aGlzLnNwZWVkO1xuICAgIGlmIChkdCA8PSAwKSByZXR1cm47XG5cbiAgICAvLyAxLiBDYW1wYWlnbiBjbG9jayAmIFdhciBQaGFzZXMgKE1heSAxOTQxIC0+IE1heSAxOTQ1KVxuICAgIHRoaXMuY2FtcGFpZ25UaW1lICs9IGR0O1xuICAgIHRoaXMubW9udGhJbmRleCA9IHRoaXMuY2FtcGFpZ25UaW1lIC8gU0VDT05EU19QRVJfTU9OVEg7XG5cbiAgICBjb25zdCBjdXJyZW50UGhhc2UgPVxuICAgICAgWy4uLldBUl9QSEFTRVNdLnJldmVyc2UoKS5maW5kKChwKSA9PiB0aGlzLm1vbnRoSW5kZXggPj0gcC5zdGFydE1vbnRoKSA/PyBXQVJfUEhBU0VTWzBdO1xuICAgIGlmIChjdXJyZW50UGhhc2UuaW5kZXggIT09IHRoaXMucGhhc2VJbmRleCkge1xuICAgICAgdGhpcy5waGFzZUluZGV4ID0gY3VycmVudFBoYXNlLmluZGV4O1xuICAgICAgdGhpcy5hZGRMb2coYEhJU1RPUklDQUwgUEhBU0U6ICR7Y3VycmVudFBoYXNlLm5hbWV9YCwgJ2dvb2QnKTtcbiAgICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7IHR5cGU6ICdwaGFzZV9jaGFuZ2VkJywgbWVzc2FnZTogY3VycmVudFBoYXNlLm5hbWUgfSk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubW9udGhJbmRleCA+PSBUT1RBTF9DQU1QQUlHTl9NT05USFMpIHtcbiAgICAgIHRoaXMuZW5kR2FtZShcbiAgICAgICAgdHJ1ZSxcbiAgICAgICAgJ01BWSAxOTQ1IFx1MjAxNCBZb3VyIHN1cHBseSBjb252b3lzLCBkZWNyeXB0ZWQgaW50ZWxsaWdlbmNlLCBhbmQgYmFsYW5jZWQgaG9tZS1mcm9udCBpbmR1c3RyeSBzdXN0YWluZWQgQWxsaWVkIHZpY3RvcnkgYWNyb3NzIGV2ZXJ5IHRoZWF0ZXIhJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAyLiBUaW1lcnMsIE1vcmFsZSAmIFN1c3BpY2lvbiBkZWNheVxuICAgIGlmICh0aGlzLnJlY29uQ29vbGRvd24gPiAwKSB0aGlzLnJlY29uQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLnJlY29uQ29vbGRvd24gLSBkdCk7XG4gICAgaWYgKHRoaXMuY2lwaGVyQmxhY2tvdXRUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuY2lwaGVyQmxhY2tvdXRUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuY2lwaGVyQmxhY2tvdXRUaW1lciAtIGR0KTtcbiAgICAgIGlmICh0aGlzLmNpcGhlckJsYWNrb3V0VGltZXIgPT09IDApIHtcbiAgICAgICAgdGhpcy5hZGRMb2coJ1RhYnVsYXRvcnMgc3luY2VkISBFbmlnbWEvTWFnaWMgZGVjcnlwdGlvbiBiYWNrIG9ubGluZS4nLCAnZ29vZCcpO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnN1c3BpY2lvbiA9IE1hdGgubWF4KDAsIHRoaXMuc3VzcGljaW9uIC0gZHQgKiAwLjQ1KTtcblxuICAgIGNvbnN0IHJhdGlvbiA9IFJBVElPTl9FRkZFQ1RTW3RoaXMucmF0aW9uTGV2ZWxdO1xuICAgIHRoaXMubW9yYWxlID0gY2xhbXAodGhpcy5tb3JhbGUgKyByYXRpb24ubW9yYWxlUGVyU2VjICogZHQsIDAsIDEwMCk7XG4gICAgaWYgKHRoaXMubW9yYWxlIDw9IDApIHtcbiAgICAgIHRoaXMuZW5kR2FtZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdIb21lLUZyb250IE1vcmFsZSBjb2xsYXBzZWQgdW5kZXIgcHJvbG9uZ2VkIHNldmVyZSByYXRpb25pbmcgYW5kIGNvbnZveSBsb3NzZXMuJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAzLiBJbmR1c3RyaWFsIE91dHB1dFxuICAgIGNvbnN0IG91dHB1dE11bHQgPSByYXRpb24ub3V0cHV0TXVsdCAqICgwLjY1ICsgKHRoaXMubW9yYWxlIC8gMTAwKSAqIDAuNTUpO1xuICAgIHRoaXMuc3VwcGxpZXMgPSBNYXRoLm1pbihcbiAgICAgIDQwMCxcbiAgICAgIHRoaXMuc3VwcGxpZXMgKyAodGhpcy5hbGxvY2F0aW9uLm11bml0aW9ucyAvIDEwMCkgKiA5LjUgKiBvdXRwdXRNdWx0ICogZHRcbiAgICApO1xuXG4gICAgdGhpcy5zaGlwUHJvZ3Jlc3MgKz0gKHRoaXMuYWxsb2NhdGlvbi5zaGlwcyAvIDEwMCkgKiAxNCAqIG91dHB1dE11bHQgKiBkdDtcbiAgICBpZiAodGhpcy5zaGlwUHJvZ3Jlc3MgPj0gMTAwKSB7XG4gICAgICB0aGlzLnNoaXBQcm9ncmVzcyAtPSAxMDA7XG4gICAgICBpZiAodGhpcy5sYW5kaW5nQ3JhZnQgPCA0ICYmIHRoaXMubWVyY2hhbnRTaGlwcyA+PSA1KSB7XG4gICAgICAgIHRoaXMubGFuZGluZ0NyYWZ0ID0gTWF0aC5taW4oOCwgdGhpcy5sYW5kaW5nQ3JhZnQgKyAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubWVyY2hhbnRTaGlwcyA9IE1hdGgubWluKDE0LCB0aGlzLm1lcmNoYW50U2hpcHMgKyAxKTtcbiAgICAgICAgaWYgKHRoaXMucmFuZCgpIDwgMC40NSkgdGhpcy5sYW5kaW5nQ3JhZnQgPSBNYXRoLm1pbig4LCB0aGlzLmxhbmRpbmdDcmFmdCArIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZXNjb3J0UHJvZ3Jlc3MgKz0gKHRoaXMuYWxsb2NhdGlvbi5lc2NvcnRzIC8gMTAwKSAqIDExICogb3V0cHV0TXVsdCAqIGR0O1xuICAgIGlmICh0aGlzLmVzY29ydFByb2dyZXNzID49IDEwMCkge1xuICAgICAgdGhpcy5lc2NvcnRQcm9ncmVzcyAtPSAxMDA7XG4gICAgICB0aGlzLmVzY29ydHMgPSBNYXRoLm1pbigxMCwgdGhpcy5lc2NvcnRzICsgMSk7XG4gICAgICB0aGlzLmVzY29ydEZ1ZWxSYW5nZSA9IE1hdGgubWluKDEuMCwgdGhpcy5lc2NvcnRGdWVsUmFuZ2UgKyAwLjA2KTtcbiAgICB9XG5cbiAgICB0aGlzLmludGVsUHJvZ3Jlc3MgKz0gKHRoaXMuYWxsb2NhdGlvbi5pbnRlbCAvIDEwMCkgKiA5ICogb3V0cHV0TXVsdCAqIGR0O1xuICAgIGlmICh0aGlzLmludGVsUHJvZ3Jlc3MgPj0gMTAwKSB7XG4gICAgICB0aGlzLmludGVsUHJvZ3Jlc3MgLT0gMTAwO1xuICAgICAgaWYgKHRoaXMudGFidWxhdG9yTGV2ZWwgPCAzKSB7XG4gICAgICAgIHRoaXMudGFidWxhdG9yTGV2ZWwgKz0gMTtcbiAgICAgICAgdGhpcy5hZGRMb2coYFRhYnVsYXRvciB1cGdyYWRlZCB0byBNay4ke3RoaXMudGFidWxhdG9yTGV2ZWx9ISBGYXN0ZXIgRW5pZ21hIGRlY3J5cHRpb24uYCwgJ2dvb2QnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZXNjb3J0RnVlbFJhbmdlID0gTWF0aC5taW4oMS4wLCB0aGlzLmVzY29ydEZ1ZWxSYW5nZSArIDAuMDgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIEludGVyY2VwdCBkZWNyeXB0aW9uIHByb2dyZXNzXG4gICAgaWYgKHRoaXMuY2lwaGVyQmxhY2tvdXRUaW1lciA8PSAwKSB7XG4gICAgICBjb25zdCBkZWNyeXB0UmF0ZSA9ICgxNCArIHRoaXMudGFidWxhdG9yTGV2ZWwgKiA3KSAqICgwLjggKyB0aGlzLmFsbG9jYXRpb24uaW50ZWwgLyAxMDApO1xuICAgICAgZm9yIChjb25zdCBpdGVtIG9mIHRoaXMuaW50ZXJjZXB0cykge1xuICAgICAgICBpdGVtLnR0bCAtPSBkdDtcbiAgICAgICAgaWYgKGl0ZW0uZGVjcnlwdGluZyAmJiAhaXRlbS5kZWNyeXB0ZWQpIHtcbiAgICAgICAgICBpdGVtLnByb2dyZXNzID0gTWF0aC5taW4oMTAwLCBpdGVtLnByb2dyZXNzICsgZGVjcnlwdFJhdGUgKiBkdCk7XG4gICAgICAgICAgaWYgKGl0ZW0ucHJvZ3Jlc3MgPj0gMTAwKSB7XG4gICAgICAgICAgICB0aGlzLmNvbXBsZXRlSW50ZXJjZXB0KGl0ZW0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmludGVyY2VwdHMgPSB0aGlzLmludGVyY2VwdHMuZmlsdGVyKFxuICAgICAgKGkpID0+IGkudHRsID4gMCAmJiAoIWkuZGVjcnlwdGVkIHx8IGkudHRsID4gMjgpXG4gICAgKTtcblxuICAgIC8vIDUuIFN0b3JtcyB1cGRhdGUgJiBzcGF3blxuICAgIHRoaXMuc3Rvcm1UaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5zdG9ybVRpbWVyIDw9IDAgJiYgdGhpcy5zdG9ybXMubGVuZ3RoIDwgMikge1xuICAgICAgdGhpcy5zcGF3blN0b3JtKCk7XG4gICAgICB0aGlzLnN0b3JtVGltZXIgPSAyMiArIHRoaXMucmFuZCgpICogMTQ7XG4gICAgfVxuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLnN0b3Jtcykge1xuICAgICAgcy5wb3MueCArPSBzLnZlbC54ICogZHQ7XG4gICAgICBzLnBvcy55ICs9IHMudmVsLnkgKiBkdDtcbiAgICAgIHMucm90YXRpb24gKz0gZHQgKiAwLjc7XG4gICAgICBzLnR0bCAtPSBkdDtcbiAgICB9XG4gICAgdGhpcy5zdG9ybXMgPSB0aGlzLnN0b3Jtcy5maWx0ZXIoKHMpID0+IHMudHRsID4gMCAmJiBzLnBvcy54IDwgMC44NSk7XG5cbiAgICAvLyA2LiBXb2xmcGFja3MgdXBkYXRlICYgc3Bhd25cbiAgICB0aGlzLndvbGZwYWNrVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMud29sZnBhY2tUaW1lciA8PSAwICYmIHRoaXMud29sZnBhY2tzLmxlbmd0aCA8IGN1cnJlbnRQaGFzZS53b2xmcGFja0NhcCkge1xuICAgICAgdGhpcy5zcGF3bldvbGZwYWNrKCk7XG4gICAgICB0aGlzLndvbGZwYWNrVGltZXIgPSBjdXJyZW50UGhhc2Uud29sZnBhY2tTcGF3blNlYztcbiAgICB9XG4gICAgZm9yIChjb25zdCB3cCBvZiB0aGlzLndvbGZwYWNrcykge1xuICAgICAgd3AudHRsIC09IGR0O1xuICAgICAgaWYgKHdwLmF0dGFja0Nvb2xkb3duID4gMCkgd3AuYXR0YWNrQ29vbGRvd24gPSBNYXRoLm1heCgwLCB3cC5hdHRhY2tDb29sZG93biAtIGR0KTtcbiAgICB9XG4gICAgdGhpcy53b2xmcGFja3MgPSB0aGlzLndvbGZwYWNrcy5maWx0ZXIoKHdwKSA9PiB3cC50dGwgPiAwKTtcblxuICAgIC8vIDcuIFJlY29uIGZsaWdodHMgdXBkYXRlXG4gICAgZm9yIChjb25zdCByZiBvZiB0aGlzLnJlY29uRmxpZ2h0cykge1xuICAgICAgcmYucHJvZ3Jlc3MgPSBNYXRoLm1pbigxLCByZi5wcm9ncmVzcyArIGR0ICogMC4zNCk7XG4gICAgICByZi5wb3MueCA9IHJmLnN0YXJ0LnggKyAocmYudGFyZ2V0LnggLSByZi5zdGFydC54KSAqIHJmLnByb2dyZXNzO1xuICAgICAgcmYucG9zLnkgPSByZi5zdGFydC55ICsgKHJmLnRhcmdldC55IC0gcmYuc3RhcnQueSkgKiByZi5wcm9ncmVzcztcbiAgICAgIGlmIChyZi5wcm9ncmVzcyA+PSAxICYmICFyZi5waW5nZWQpIHtcbiAgICAgICAgcmYucGluZ2VkID0gdHJ1ZTtcbiAgICAgICAgbGV0IHNwb3R0ZWQgPSAwO1xuICAgICAgICBmb3IgKGNvbnN0IHdwIG9mIHRoaXMud29sZnBhY2tzKSB7XG4gICAgICAgICAgaWYgKGRpc3Qod3AucG9zLCByZi50YXJnZXQpIDw9IDAuMTQpIHtcbiAgICAgICAgICAgIHdwLmNvdmVyZWRCeVJlY29uID0gdHJ1ZTtcbiAgICAgICAgICAgIHdwLnJldmVhbGVkQnlDaXBoZXIgPSB0cnVlO1xuICAgICAgICAgICAgc3BvdHRlZCArPSAxO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoc3BvdHRlZCA+IDApIHtcbiAgICAgICAgICB0aGlzLnN1c3BpY2lvbiA9IE1hdGgubWF4KDAsIHRoaXMuc3VzcGljaW9uIC0gMTApO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMjU7XG4gICAgICAgICAgdGhpcy5hZGRMb2coXG4gICAgICAgICAgICBgUmVjb24gdmlzdWFsbHkgc3BvdHRlZCAke3Nwb3R0ZWR9IFUtYm9hdCBwYWNrKHMpISBTYWZlIHRvIHJlcm91dGUgKFN1c3BpY2lvbiAtMTAlKS5gLFxuICAgICAgICAgICAgJ2dvb2QnXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmFkZExvZygnUmVjb24gcGF0cm9sIHN3ZXB0IHNlY3RvciBcdTIwMTQgb2NlYW4gY2xlYXIuJywgJ2luZm8nKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmVtaXQoJ2V2ZW50JywgeyB0eXBlOiAncmVjb25fcGluZycsIHBvczogeyAuLi5yZi50YXJnZXQgfSB9KTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5yZWNvbkZsaWdodHMgPSB0aGlzLnJlY29uRmxpZ2h0cy5maWx0ZXIoKHJmKSA9PiByZi5wcm9ncmVzcyA8IDEpO1xuXG4gICAgLy8gOC4gQ29udm95cyBtb3ZlbWVudCwgd2VhdGhlciwgZXNjb3J0IGZ1ZWwgcmFuZ2UgJiB3b2xmcGFjayBjb21iYXRcbiAgICBjb25zdCBhcnJpdmVkQ29udm95czogQ29udm95W10gPSBbXTtcbiAgICBjb25zdCBzdW5rQ29udm95czogQ29udm95W10gPSBbXTtcblxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNvbnZveXMpIHtcbiAgICAgIGMuaW5TdG9ybSA9IHRoaXMuc3Rvcm1zLnNvbWUoKHMpID0+IGRpc3QoYy5wb3MsIHMucG9zKSA8IHMucmFkaXVzKTtcbiAgICAgIC8vIEVzY29ydCBmdWVsIHJhbmdlIGNvdmVycyB3ZXN0ZXJuICYgZWFzdGVybiBjb2FzdHM7IE1pZC1BdGxhbnRpYyBHYXAgaXMgeCBhcm91bmQgMC41MFxuICAgICAgY29uc3QgZGlzdEZyb21Db2FzdCA9IE1hdGgubWluKE1hdGguYWJzKGMucG9zLnggLSAwLjE4KSwgTWF0aC5hYnMoMC44MiAtIGMucG9zLngpKTtcbiAgICAgIGNvbnN0IG1heFJlYWNoID0gMC4xMiArIHRoaXMuZXNjb3J0RnVlbFJhbmdlICogMC4yNSArIChjLmVzY29ydHMgPj0gMiA/IDAuMDUgOiAwKTtcbiAgICAgIGMuZXNjb3J0SW5SYW5nZSA9IGMuZXNjb3J0cyA+IDAgJiYgZGlzdEZyb21Db2FzdCA8PSBtYXhSZWFjaDtcblxuICAgICAgY29uc3QgYmFzZVNwZWVkID0gYy5mb3JtYXRpb24gPT09ICdUSUdIVCcgPyAwLjA0NCA6IDAuMDM4O1xuICAgICAgY29uc3Qgc3Rvcm1NdWx0ID0gYy5pblN0b3JtID8gKGMuZm9ybWF0aW9uID09PSAnU0NBVFRFUkVEJyA/IDAuNzggOiAwLjUyKSA6IDEuMDtcbiAgICAgIGNvbnN0IG1vdmVTdGVwID0gYmFzZVNwZWVkICogc3Rvcm1NdWx0ICogZHQ7XG5cbiAgICAgIGNvbnN0IHRhcmdldCA9IGMud2F5cG9pbnRzW2Mud2F5cG9pbnRJbmRleF07XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIGNvbnN0IGR4ID0gdGFyZ2V0LnggLSBjLnBvcy54O1xuICAgICAgICBjb25zdCBkeSA9IHRhcmdldC55IC0gYy5wb3MueTtcbiAgICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgICAgaWYgKGQgPD0gbW92ZVN0ZXApIHtcbiAgICAgICAgICBjLnBvcy54ID0gdGFyZ2V0Lng7XG4gICAgICAgICAgYy5wb3MueSA9IHRhcmdldC55O1xuICAgICAgICAgIGMud2F5cG9pbnRJbmRleCArPSAxO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGMucG9zLnggKz0gKGR4IC8gZCkgKiBtb3ZlU3RlcDtcbiAgICAgICAgICBjLnBvcy55ICs9IChkeSAvIGQpICogbW92ZVN0ZXA7XG4gICAgICAgICAgYy5hbmdsZSA9IE1hdGguYXRhbjIoZHksIGR4KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgYy5wcm9ncmVzcyA9IGNsYW1wKGMud2F5cG9pbnRJbmRleCAvIE1hdGgubWF4KDEsIGMud2F5cG9pbnRzLmxlbmd0aCksIDAsIDEpO1xuXG4gICAgICAvLyBXb2xmcGFjayBlbmdhZ2VtZW50XG4gICAgICBjLnVuZGVyQXR0YWNrID0gZmFsc2U7XG4gICAgICBmb3IgKGNvbnN0IHdwIG9mIHRoaXMud29sZnBhY2tzKSB7XG4gICAgICAgIGlmIChkaXN0KGMucG9zLCB3cC5wb3MpIDwgd3AucmFkaXVzKSB7XG4gICAgICAgICAgYy51bmRlckF0dGFjayA9IHRydWU7XG4gICAgICAgICAgaWYgKHdwLmF0dGFja0Nvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICAgIHdwLmF0dGFja0Nvb2xkb3duID0gMi42O1xuICAgICAgICAgICAgY29uc3QgZXNjb3J0RGVmZW5zZSA9IGMuZXNjb3J0SW5SYW5nZSA/IGMuZXNjb3J0cyAqIDE2IDogYy5lc2NvcnRzICogNTtcbiAgICAgICAgICAgIGNvbnN0IHNjYXR0ZXJCb251cyA9IGMuZm9ybWF0aW9uID09PSAnU0NBVFRFUkVEJyA/IDcgOiAwO1xuICAgICAgICAgICAgY29uc3QgZG1nID0gTWF0aC5tYXgoOCwgd3Auc3RyZW5ndGggKiAyMiAtIGVzY29ydERlZmVuc2UgLSBzY2F0dGVyQm9udXMpO1xuICAgICAgICAgICAgYy5ocCAtPSBkbWc7XG4gICAgICAgICAgICB3cC5jb3ZlcmVkQnlSZWNvbiA9IHRydWU7IC8vIENvbWJhdCByZXZlYWxzIHRoZW1cbiAgICAgICAgICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7IHR5cGU6ICdjb252b3lfYXR0YWNrZWQnLCBwb3M6IHsgLi4uYy5wb3MgfSB9KTtcbiAgICAgICAgICAgIHRoaXMuYWRkTG9nKFxuICAgICAgICAgICAgICBgQUxFUlQ6ICR7Yy5jb2RlTmFtZX0gYXR0YWNrZWQgYnkgUGFjayAke3dwLmNvZGVOYW1lfSEkeyFjLmVzY29ydEluUmFuZ2UgJiYgYy5lc2NvcnRzID4gMCA/ICcgKEVzY29ydHMgb3V0IG9mIGZ1ZWwhKScgOiAnJ31gLFxuICAgICAgICAgICAgICAnZGFuZ2VyJ1xuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmIChjLmhwIDw9IDApIHtcbiAgICAgICAgICAgICAgc3Vua0NvbnZveXMucHVzaChjKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGMuaHAgPiAwICYmIGMud2F5cG9pbnRJbmRleCA+PSBjLndheXBvaW50cy5sZW5ndGgpIHtcbiAgICAgICAgYXJyaXZlZENvbnZveXMucHVzaChjKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGMgb2YgYXJyaXZlZENvbnZveXMpIHtcbiAgICAgIHRoaXMuaGFuZGxlQ29udm95QXJyaXZhbChjKTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBjIG9mIHN1bmtDb252b3lzKSB7XG4gICAgICB0aGlzLmhhbmRsZUNvbnZveUxvc3MoYyk7XG4gICAgfVxuICAgIGNvbnN0IGRlYWRJZHMgPSBuZXcgU2V0KFsuLi5hcnJpdmVkQ29udm95cywgLi4uc3Vua0NvbnZveXNdLm1hcCgoYykgPT4gYy5pZCkpO1xuICAgIGlmIChkZWFkSWRzLnNpemUgPiAwKSB7XG4gICAgICB0aGlzLmNvbnZveXMgPSB0aGlzLmNvbnZveXMuZmlsdGVyKChjKSA9PiAhZGVhZElkcy5oYXMoYy5pZCkpO1xuICAgIH1cblxuICAgIC8vIDkuIFRoZWF0ZXIgUXVvdGFzIGNvdW50ZG93blxuICAgIGZvciAoY29uc3QgcSBvZiB0aGlzLnF1b3Rhcykge1xuICAgICAgaWYgKHEuY29tcGxldGVkIHx8IHEuZmFpbGVkKSBjb250aW51ZTtcbiAgICAgIHEudGltZVJlbWFpbmluZyAtPSBkdDtcbiAgICAgIGlmIChxLnRpbWVSZW1haW5pbmcgPD0gMCkge1xuICAgICAgICBxLmZhaWxlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuc3RhdHMucXVvdGFzRmFpbGVkICs9IDE7XG4gICAgICAgIHRoaXMubGl2ZXMgPSBNYXRoLm1heCgwLCB0aGlzLmxpdmVzIC0gMSk7XG4gICAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5tYXgoMCwgdGhpcy5tb3JhbGUgLSAxNCk7XG4gICAgICAgIHRoaXMuYWRkTG9nKGBRVU9UQSBGQUlMRUQ6ICR7cS5vcGVyYXRpb25OYW1lfSBcdTIwMTQgQWxsaWVkIG1vcmFsZSAtMTQlIWAsICdkYW5nZXInKTtcbiAgICAgICAgdGhpcy5lbWl0KCdldmVudCcsIHsgdHlwZTogJ3F1b3RhX2ZhaWxlZCcgfSk7XG4gICAgICAgIGlmICh0aGlzLmxpdmVzIDw9IDApIHtcbiAgICAgICAgICB0aGlzLmVuZEdhbWUoXG4gICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICAgICdBbGxpZWQgdGhlYXRlciBzdXBwbHkgc3RhcnZhdGlvbjogdG9vIG1hbnkgY3JpdGljYWwgb3BlcmF0aW9uYWwgcXVvdGFzIHdlbnQgdW5mdWxmaWxsZWQuJ1xuICAgICAgICAgICk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMucXVvdGFzID0gdGhpcy5xdW90YXMuZmlsdGVyKChxKSA9PiAhcS5jb21wbGV0ZWQgJiYgIXEuZmFpbGVkKTtcblxuICAgIHRoaXMucXVvdGFUaW1lciAtPSBkdDtcbiAgICBpZiAoKHRoaXMucXVvdGFzLmxlbmd0aCA8IDIgJiYgdGhpcy5xdW90YVRpbWVyIDw9IDgpIHx8ICh0aGlzLnF1b3Rhcy5sZW5ndGggPCAzICYmIHRoaXMucXVvdGFUaW1lciA8PSAwKSkge1xuICAgICAgdGhpcy5zcGF3bk5leHRRdW90YSgpO1xuICAgICAgdGhpcy5xdW90YVRpbWVyID0gMjQ7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlQ29udm95QXJyaXZhbChjOiBDb252b3kpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRzLmNvbnZveXNBcnJpdmVkICs9IDE7XG4gICAgLy8gUmV0dXJuIG1lcmNoYW50IHNoaXAgLyBlc2NvcnRzIHRvIEF0bGFudGljIHBvb2xcbiAgICBpZiAoYy5jYXJnbyA9PT0gJ1NVUFBMSUVTJykgdGhpcy5tZXJjaGFudFNoaXBzID0gTWF0aC5taW4oMTQsIHRoaXMubWVyY2hhbnRTaGlwcyArIDEpO1xuICAgIHRoaXMuZXNjb3J0cyA9IE1hdGgubWluKDEwLCB0aGlzLmVzY29ydHMgKyBjLmVzY29ydHMpO1xuICAgIHRoaXMuc2NvcmUgKz0gYy5jYXJnbyA9PT0gJ1NVUFBMSUVTJyA/IDYwIDogODU7XG4gICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMubW9yYWxlICsgMi41KTtcblxuICAgIC8vIEFwcGx5IGNhcmdvIHRvIG1hdGNoaW5nIHRoZWF0ZXIgcXVvdGFcbiAgICBjb25zdCBxdW90YSA9IHRoaXMucXVvdGFzLmZpbmQoKHEpID0+IHEudGhlYXRlciA9PT0gYy50aGVhdGVyICYmICFxLmNvbXBsZXRlZCAmJiAhcS5mYWlsZWQpO1xuICAgIGlmIChxdW90YSkge1xuICAgICAgaWYgKGMuY2FyZ28gPT09ICdTVVBQTElFUycpIHtcbiAgICAgICAgcXVvdGEuZGVsaXZlcmVkU3VwcGxpZXMgPSBNYXRoLm1pbihcbiAgICAgICAgICBxdW90YS5yZXF1aXJlZFN1cHBsaWVzLFxuICAgICAgICAgIHF1b3RhLmRlbGl2ZXJlZFN1cHBsaWVzICsgYy5jYXJnb0Ftb3VudFxuICAgICAgICApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcXVvdGEuZGVsaXZlcmVkTGFuZGluZyA9IE1hdGgubWluKFxuICAgICAgICAgIHF1b3RhLnJlcXVpcmVkTGFuZGluZyxcbiAgICAgICAgICBxdW90YS5kZWxpdmVyZWRMYW5kaW5nICsgMVxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgaWYgKFxuICAgICAgICBxdW90YS5kZWxpdmVyZWRTdXBwbGllcyA+PSBxdW90YS5yZXF1aXJlZFN1cHBsaWVzICYmXG4gICAgICAgIHF1b3RhLmRlbGl2ZXJlZExhbmRpbmcgPj0gcXVvdGEucmVxdWlyZWRMYW5kaW5nXG4gICAgICApIHtcbiAgICAgICAgcXVvdGEuY29tcGxldGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5zdGF0cy5xdW90YXNDb21wbGV0ZWQgKz0gMTtcbiAgICAgICAgdGhpcy5zY29yZSArPSAxODA7XG4gICAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDgpO1xuICAgICAgICB0aGlzLmFkZExvZyhgUVVPVEEgTUVUOiAke3F1b3RhLm9wZXJhdGlvbk5hbWV9ISAoKzE4MCBwdHMsICs4JSBNb3JhbGUpYCwgJ2dvb2QnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdldmVudCcsIHsgdHlwZTogJ3F1b3RhX2NvbXBsZXRlZCcsIHBvczogeyAuLi5jLnBvcyB9IH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuYWRkTG9nKGAke2MuY29kZU5hbWV9IGFycml2ZWQgc2FmZWx5IGF0ICR7UE9SVFNbYy50aGVhdGVyXS5zaG9ydExhYmVsfS5gLCAnZ29vZCcpO1xuICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7IHR5cGU6ICdjb252b3lfYXJyaXZlZCcsIHBvczogeyAuLi5jLnBvcyB9IH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVDb252b3lMb3NzKGM6IENvbnZveSk6IHZvaWQge1xuICAgIHRoaXMuc3RhdHMuY29udm95c0xvc3QgKz0gMTtcbiAgICAvLyBTdXJ2aXZpbmcgZXNjb3J0cyBsaW1wIGhvbWVcbiAgICBpZiAoYy5lc2NvcnRzID4gMCkgdGhpcy5lc2NvcnRzID0gTWF0aC5taW4oMTAsIHRoaXMuZXNjb3J0cyArIE1hdGgubWF4KDAsIGMuZXNjb3J0cyAtIDEpKTtcbiAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWF4KDAsIHRoaXMubW9yYWxlIC0gNyk7XG4gICAgdGhpcy5hZGRMb2coYCR7Yy5jb2RlTmFtZX0gU1VOSyBpbiB0aGUgQXRsYW50aWMhIE1vcmFsZSAtNyUuYCwgJ2RhbmdlcicpO1xuICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7IHR5cGU6ICdjb252b3lfc3VuaycsIHBvczogeyAuLi5jLnBvcyB9IH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBlbmRHYW1lKHZpY3Rvcnk6IGJvb2xlYW4sIHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMudmljdG9yeSA9IHZpY3Rvcnk7XG4gICAgdGhpcy5nYW1lT3ZlclJlYXNvbiA9IHJlYXNvbjtcbiAgICBpZiAodmljdG9yeSkge1xuICAgICAgdGhpcy5zY29yZSArPSBNYXRoLnJvdW5kKHRoaXMubW9yYWxlICogNSArIHRoaXMuc3RhdHMucXVvdGFzQ29tcGxldGVkICogMTAwKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdldmVudCcsIHsgdHlwZTogJ2dhbWVvdmVyJywgbWVzc2FnZTogcmVhc29uIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIGNvbnN0IHBoYXNlID0gV0FSX1BIQVNFU1t0aGlzLnBoYXNlSW5kZXhdID8/IFdBUl9QSEFTRVNbMF07XG4gICAgY29uc3QgbGVhZENvbnZveSA9IHRoaXMuY29udm95c1swXTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICAgIGdhbWVPdmVyUmVhc29uOiB0aGlzLmdhbWVPdmVyUmVhc29uLFxuICAgICAgc2NvcmU6IE1hdGgucm91bmQodGhpcy5zY29yZSksXG4gICAgICBsaXZlczogdGhpcy5saXZlcyxcbiAgICAgIHBsYXllcjogbGVhZENvbnZveSA/IHsgeDogbGVhZENvbnZveS5wb3MueCwgeTogbGVhZENvbnZveS5wb3MueSB9IDogeyB4OiAwLjIyLCB5OiAwLjU2IH0sXG4gICAgICBtb250aEluZGV4OiBOdW1iZXIodGhpcy5tb250aEluZGV4LnRvRml4ZWQoMikpLFxuICAgICAgZGF0ZUxhYmVsOiBmb3JtYXRDYW1wYWlnbkRhdGUodGhpcy5tb250aEluZGV4KSxcbiAgICAgIHBoYXNlSW5kZXg6IHRoaXMucGhhc2VJbmRleCxcbiAgICAgIHBoYXNlTmFtZTogcGhhc2UubmFtZSxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBzcGVlZDogdGhpcy5zcGVlZCxcbiAgICAgIG1vcmFsZTogTWF0aC5yb3VuZCh0aGlzLm1vcmFsZSksXG4gICAgICBzdXNwaWNpb246IE1hdGgucm91bmQodGhpcy5zdXNwaWNpb24pLFxuICAgICAgY2lwaGVyQmxhY2tvdXRUaW1lcjogTWF0aC5jZWlsKHRoaXMuY2lwaGVyQmxhY2tvdXRUaW1lciksXG4gICAgICBzdXBwbGllczogTWF0aC5mbG9vcih0aGlzLnN1cHBsaWVzKSxcbiAgICAgIG1lcmNoYW50U2hpcHM6IHRoaXMubWVyY2hhbnRTaGlwcyxcbiAgICAgIGVzY29ydHM6IHRoaXMuZXNjb3J0cyxcbiAgICAgIGxhbmRpbmdDcmFmdDogdGhpcy5sYW5kaW5nQ3JhZnQsXG4gICAgICB0YWJ1bGF0b3JMZXZlbDogdGhpcy50YWJ1bGF0b3JMZXZlbCxcbiAgICAgIGVzY29ydEZ1ZWxSYW5nZTogTWF0aC5yb3VuZCh0aGlzLmVzY29ydEZ1ZWxSYW5nZSAqIDEwMCksXG4gICAgICByZWNvbkNvb2xkb3duOiBNYXRoLmNlaWwodGhpcy5yZWNvbkNvb2xkb3duKSxcbiAgICAgIHJhdGlvbkxldmVsOiB0aGlzLnJhdGlvbkxldmVsLFxuICAgICAgYWxsb2NhdGlvbjogeyAuLi50aGlzLmFsbG9jYXRpb24gfSxcbiAgICAgIGNvbnZveXM6IHRoaXMuY29udm95cyxcbiAgICAgIHdvbGZwYWNrczogdGhpcy53b2xmcGFja3MsXG4gICAgICBzdG9ybXM6IHRoaXMuc3Rvcm1zLFxuICAgICAgaW50ZXJjZXB0czogdGhpcy5pbnRlcmNlcHRzLFxuICAgICAgcmVjb25GbGlnaHRzOiB0aGlzLnJlY29uRmxpZ2h0cyxcbiAgICAgIHF1b3RhczogdGhpcy5xdW90YXMsXG4gICAgICBsb2dzOiB0aGlzLmxvZ3MsXG4gICAgICBzdGF0czogeyAuLi50aGlzLnN0YXRzIH0sXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IFBPUlRTLCBSQVRJT05fRUZGRUNUUyB9IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IHsgR2FtZVNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB7XG4gIENhcmdvVHlwZSxcbiAgRm9ybWF0aW9uVHlwZSxcbiAgSW5kdXN0cmlhbEFsbG9jYXRpb24sXG4gIExhbmVJZCxcbiAgUmF0aW9uTGV2ZWwsXG4gIFNpbUV2ZW50LFxuICBUaGVhdGVySWQsXG4gIFZlYzIsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwdWJsaWMgc2VsZWN0ZWRUaGVhdGVyOiBUaGVhdGVySWQgPSAnVUsnO1xuICBwdWJsaWMgc2VsZWN0ZWRMYW5lOiBMYW5lSWQgPSAnQ0VOVEVSJztcbiAgcHVibGljIHNlbGVjdGVkQ2FyZ286IENhcmdvVHlwZSA9ICdTVVBQTElFUyc7XG4gIHB1YmxpYyBzZWxlY3RlZEVzY29ydHMgPSAxO1xuICBwdWJsaWMgc2VsZWN0ZWRGb3JtYXRpb246IEZvcm1hdGlvblR5cGUgPSAnVElHSFQnO1xuICBwdWJsaWMgcmVjb25Nb2RlID0gZmFsc2U7XG4gIHB1YmxpYyBzZWxlY3RlZENvbnZveUlkOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGFjdGl2ZVRhYjogJ2Rpc3BhdGNoJyB8ICdjaXBoZXInIHwgJ2hvbWVmcm9udCcgfCAndGhlYXRlcnMnID0gJ2Rpc3BhdGNoJztcbiAgcHJpdmF0ZSBsYXN0VWlTeW5jID0gMDtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBwcml2YXRlIHJlYWRvbmx5IHNpbTogR2FtZVNpbXVsYXRpb24sXG4gICAgcHJpdmF0ZSByZWFkb25seSBhdWRpbzogQXVkaW9Db250cm9sbGVyXG4gICkge1xuICAgIHRoaXMuYmluZERvbUNvbnRyb2xzKCk7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyKGZhbHNlKSk7XG4gICAgdGhpcy5zaW0ub24oJ2V2ZW50JywgKGV2OiBTaW1FdmVudCkgPT4gdGhpcy5oYW5kbGVTaW1FdmVudChldikpO1xuICAgIHRoaXMucmVuZGVyKHRydWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbDxUIGV4dGVuZHMgSFRNTEVsZW1lbnQ+KGlkOiBzdHJpbmcpOiBUIHtcbiAgICByZXR1cm4gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpIGFzIFQ7XG4gIH1cblxuICBwcml2YXRlIGJpbmREb21Db250cm9scygpOiB2b2lkIHtcbiAgICAvLyBUaXRsZSAvIFN0YXJ0XG4gICAgY29uc3Qgc3RhcnRBY3Rpb24gPSAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zdGFydEdhbWUoKTtcbiAgICAgIHRoaXMucmVuZGVyKHRydWUpO1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLmluaXRBbmRVbmxvY2soKS50aGVuKCgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd3b29kX2NsYWNrJyk7XG4gICAgICB9KTtcbiAgICB9O1xuICAgIHRoaXMuZWwoJ2J0bi1zdGFydC1nYW1lJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBzdGFydEFjdGlvbik7XG5cbiAgICAvLyBSZXN0YXJ0XG4gICAgdGhpcy5lbCgnYnRuLXJlc3RhcnQtZ2FtZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXBlcl9ydXN0bGUnKTtcbiAgICAgIHRoaXMucmVjb25Nb2RlID0gZmFsc2U7XG4gICAgICB0aGlzLnNlbGVjdGVkQ29udm95SWQgPSBudWxsO1xuICAgICAgdGhpcy5zaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIHRoaXMucmVuZGVyKHRydWUpO1xuICAgIH0pO1xuXG4gICAgLy8gSGVscCBtb2RhbFxuICAgIHRoaXMuZWwoJ2J0bi1oZWxwJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcGVyX3J1c3RsZScpO1xuICAgICAgdGhpcy5lbCgnaGVscC1tb2RhbCcpLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuICAgIHRoaXMuZWwoJ2J0bi1jbG9zZS1oZWxwJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcGVyX3J1c3RsZScpO1xuICAgICAgdGhpcy5lbCgnaGVscC1tb2RhbCcpLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgLy8gTXV0ZSB0b2dnbGVcbiAgICB0aGlzLmVsKCdidG4tbXV0ZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuZWwoJ2J0bi1tdXRlJykudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNVVRFJyA6ICdTRlgnO1xuICAgIH0pO1xuXG4gICAgLy8gU3BlZWQgY29udHJvbHNcbiAgICB0aGlzLmVsKCdidG4tcGF1c2UnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2lwaGVyX2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQoIXRoaXMuc2ltLnBhdXNlZCk7XG4gICAgfSk7XG4gICAgdGhpcy5lbCgnYnRuLXNwZWVkLTEnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2lwaGVyX2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zZXRTcGVlZCgxKTtcbiAgICB9KTtcbiAgICB0aGlzLmVsKCdidG4tc3BlZWQtMicpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjaXBoZXJfY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDIpO1xuICAgIH0pO1xuXG4gICAgLy8gRGVzayB0YWJzXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5kZXNrLXRhYicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB0YWIgPSBidG4uZGF0YXNldC50YWIgYXMgdHlwZW9mIHRoaXMuYWN0aXZlVGFiO1xuICAgICAgICBpZiAoIXRhYikgcmV0dXJuO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcGVyX3J1c3RsZScsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgICAgICB0aGlzLnNldEFjdGl2ZVRhYih0YWIpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBNb2JpbGUgZHJhd2VyIHRvZ2dsZVxuICAgIGNvbnN0IGRlc2sgPSB0aGlzLmVsKCdvcHMtZGVzaycpO1xuICAgIHRoaXMuZWwoJ2Rlc2stdG9nZ2xlLW1vYmlsZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXBlcl9ydXN0bGUnLCB7IHZvbHVtZTogMC41IH0pO1xuICAgICAgZGVzay5jbGFzc0xpc3QudG9nZ2xlKCdkcmF3ZXItb3BlbicpO1xuICAgIH0pO1xuXG4gICAgLy8gVGhlYXRlciBzZWxlY3Rpb25cbiAgICB0aGlzLmJpbmRCdXR0b25Hcm91cCgndGhlYXRlci1zZWxlY3QtZ3JvdXAnLCAndGhlYXRlcicsICh2YWwpID0+IHtcbiAgICAgIHRoaXMuc2V0U2VsZWN0ZWRUaGVhdGVyKHZhbCBhcyBUaGVhdGVySWQpO1xuICAgIH0pO1xuXG4gICAgLy8gTGFuZSBzZWxlY3Rpb25cbiAgICB0aGlzLmJpbmRCdXR0b25Hcm91cCgnbGFuZS1zZWxlY3QtZ3JvdXAnLCAnbGFuZScsICh2YWwpID0+IHtcbiAgICAgIHRoaXMuc2V0U2VsZWN0ZWRMYW5lKHZhbCBhcyBMYW5lSWQpO1xuICAgIH0pO1xuXG4gICAgLy8gQ2FyZ28gc2VsZWN0aW9uXG4gICAgdGhpcy5iaW5kQnV0dG9uR3JvdXAoJ2NhcmdvLXNlbGVjdC1ncm91cCcsICdjYXJnbycsICh2YWwpID0+IHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRDYXJnbyA9IHZhbCBhcyBDYXJnb1R5cGU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3dvb2RfY2xhY2snLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgIHRoaXMucmVuZGVyKHRydWUpO1xuICAgIH0pO1xuXG4gICAgLy8gRXNjb3J0IGNvdW50XG4gICAgdGhpcy5iaW5kQnV0dG9uR3JvdXAoJ2VzY29ydC1zZWxlY3QtZ3JvdXAnLCAnZXNjb3J0cycsICh2YWwpID0+IHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRFc2NvcnRzID0gTnVtYmVyKHZhbCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3dvb2RfY2xhY2snLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgIHRoaXMucmVuZGVyKHRydWUpO1xuICAgIH0pO1xuXG4gICAgLy8gRm9ybWF0aW9uXG4gICAgdGhpcy5iaW5kQnV0dG9uR3JvdXAoJ2Zvcm1hdGlvbi1zZWxlY3QtZ3JvdXAnLCAnZm9ybWF0aW9uJywgKHZhbCkgPT4ge1xuICAgICAgdGhpcy5zZWxlY3RlZEZvcm1hdGlvbiA9IHZhbCBhcyBGb3JtYXRpb25UeXBlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd3b29kX2NsYWNrJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgICB0aGlzLnJlbmRlcih0cnVlKTtcbiAgICB9KTtcblxuICAgIC8vIERpc3BhdGNoIGNvbnZveVxuICAgIHRoaXMuZWwoJ2J0bi1kaXNwYXRjaC1jb252b3knKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IGNvbnZveSA9IHRoaXMuc2ltLmRpc3BhdGNoQ29udm95KFxuICAgICAgICB0aGlzLnNlbGVjdGVkVGhlYXRlcixcbiAgICAgICAgdGhpcy5zZWxlY3RlZExhbmUsXG4gICAgICAgIHRoaXMuc2VsZWN0ZWRDYXJnbyxcbiAgICAgICAgdGhpcy5zZWxlY3RlZEVzY29ydHMsXG4gICAgICAgIHRoaXMuc2VsZWN0ZWRGb3JtYXRpb25cbiAgICAgICk7XG4gICAgICBpZiAoY29udm95KSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnd29vZF9jbGFjaycpO1xuICAgICAgICB0aGlzLmVsKCdvcHMtZGVzaycpLmNsYXNzTGlzdC5yZW1vdmUoJ2RyYXdlci1vcGVuJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2FsZXJ0X2NoaW1lJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgICB9XG4gICAgICB0aGlzLnJlbmRlcih0cnVlKTtcbiAgICB9KTtcblxuICAgIC8vIFJlY29uIGZsaWdodCB0YXJnZXRpbmdcbiAgICB0aGlzLmVsKCdidG4tcmVjb24tZmxpZ2h0JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0ucmVjb25Db29sZG93biA+IDApIHJldHVybjtcbiAgICAgIHRoaXMucmVjb25Nb2RlID0gIXRoaXMucmVjb25Nb2RlO1xuICAgICAgdGhpcy5zZWxlY3RlZENvbnZveUlkID0gbnVsbDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncmFkYXJfcGluZycsIHsgdm9sdW1lOiAwLjUgfSk7XG4gICAgICBpZiAodGhpcy5yZWNvbk1vZGUpIHtcbiAgICAgICAgdGhpcy5lbCgnb3BzLWRlc2snKS5jbGFzc0xpc3QucmVtb3ZlKCdkcmF3ZXItb3BlbicpO1xuICAgICAgfVxuICAgICAgdGhpcy5yZW5kZXIodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVsKCdidG4tY2FuY2VsLW1vZGUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMucmVjb25Nb2RlID0gZmFsc2U7XG4gICAgICB0aGlzLnNlbGVjdGVkQ29udm95SWQgPSBudWxsO1xuICAgICAgdGhpcy5yZW5kZXIodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICAvLyBSYXRpb25pbmcgc2VsZWN0aW9uXG4gICAgdGhpcy5iaW5kQnV0dG9uR3JvdXAoJ3JhdGlvbi1zZWxlY3QtZ3JvdXAnLCAncmF0aW9uJywgKHZhbCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjaXBoZXJfY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNldFJhdGlvbkxldmVsKHZhbCBhcyBSYXRpb25MZXZlbCk7XG4gICAgICB0aGlzLnJlbmRlcih0cnVlKTtcbiAgICB9KTtcblxuICAgIC8vIEluZHVzdHJpYWwgc2xpZGVyc1xuICAgIGNvbnN0IHNsaWRlcnM6IEFycmF5PHsgaWQ6IHN0cmluZzsga2V5OiBrZXlvZiBJbmR1c3RyaWFsQWxsb2NhdGlvbiB9PiA9IFtcbiAgICAgIHsgaWQ6ICdhbGxvYy1tdW5pdGlvbnMnLCBrZXk6ICdtdW5pdGlvbnMnIH0sXG4gICAgICB7IGlkOiAnYWxsb2Mtc2hpcHMnLCBrZXk6ICdzaGlwcycgfSxcbiAgICAgIHsgaWQ6ICdhbGxvYy1lc2NvcnRzJywga2V5OiAnZXNjb3J0cycgfSxcbiAgICAgIHsgaWQ6ICdhbGxvYy1pbnRlbCcsIGtleTogJ2ludGVsJyB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBzIG9mIHNsaWRlcnMpIHtcbiAgICAgIHRoaXMuZWw8SFRNTElucHV0RWxlbWVudD4ocy5pZCkuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCAoZSkgPT4ge1xuICAgICAgICBjb25zdCB2YWwgPSBOdW1iZXIoKGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlKTtcbiAgICAgICAgdGhpcy5zaW0uc2V0QWxsb2NhdGlvbihzLmtleSwgdmFsKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCghdGhpcy5zaW0ucGF1c2VkKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcxJykge1xuICAgICAgICB0aGlzLnNpbS5zZXRTcGVlZCgxKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcyJykge1xuICAgICAgICB0aGlzLnNpbS5zZXRTcGVlZCgyKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ3InICYmIHRoaXMuc2ltLnJlY29uQ29vbGRvd24gPD0gMCkge1xuICAgICAgICB0aGlzLnJlY29uTW9kZSA9ICF0aGlzLnJlY29uTW9kZTtcbiAgICAgICAgdGhpcy5yZW5kZXIodHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgICB0aGlzLnJlY29uTW9kZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLnNlbGVjdGVkQ29udm95SWQgPSBudWxsO1xuICAgICAgICB0aGlzLmVsKCdoZWxwLW1vZGFsJykuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIHRoaXMucmVuZGVyKHRydWUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kQnV0dG9uR3JvdXAoXG4gICAgY29udGFpbmVySWQ6IHN0cmluZyxcbiAgICBkYXRhQXR0cjogc3RyaW5nLFxuICAgIG9uU2VsZWN0OiAodmFsdWU6IHN0cmluZykgPT4gdm9pZFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBncm91cCA9IHRoaXMuZWwoY29udGFpbmVySWQpO1xuICAgIGdyb3VwLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidXR0b24nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgdmFsID0gYnRuLmRhdGFzZXRbZGF0YUF0dHJdO1xuICAgICAgICBpZiAodmFsICE9PSB1bmRlZmluZWQpIG9uU2VsZWN0KHZhbCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRBY3RpdmVUYWIodGFiOiB0eXBlb2YgdGhpcy5hY3RpdmVUYWIpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVRhYiA9IHRhYjtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLmRlc2stdGFiJykuZm9yRWFjaCgoYikgPT4ge1xuICAgICAgYi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBiLmRhdGFzZXQudGFiID09PSB0YWIpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCcudGFiLXBhbmUnKS5mb3JFYWNoKChwKSA9PiB7XG4gICAgICBwLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHAuaWQgPT09IGBwYW5lLSR7dGFifWApO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHNldFNlbGVjdGVkVGhlYXRlcih0aGVhdGVyOiBUaGVhdGVySWQpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkVGhlYXRlciA9IHRoZWF0ZXI7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd3b29kX2NsYWNrJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgdGhpcy5yZW5kZXIodHJ1ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2VsZWN0ZWRMYW5lKGxhbmU6IExhbmVJZCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRMYW5lID0gbGFuZTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3dvb2RfY2xhY2snLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICB0aGlzLnJlbmRlcih0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyBoYW5kbGVSZWNvblRhcmdldChwb3M6IFZlYzIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zaW0uZGlzcGF0Y2hSZWNvbkZsaWdodChwb3MpKSB7XG4gICAgICB0aGlzLnJlY29uTW9kZSA9IGZhbHNlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdyYWRhcl9waW5nJyk7XG4gICAgICB0aGlzLnJlbmRlcih0cnVlKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0U2VsZWN0ZWRDb252b3koY29udm95SWQ6IG51bWJlciB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkQ29udm95SWQgPSBjb252b3lJZDtcbiAgICBpZiAoY29udm95SWQgIT09IG51bGwpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnd29vZF9jbGFjaycsIHsgdm9sdW1lOiAwLjUgfSk7XG4gICAgfVxuICAgIHRoaXMucmVuZGVyKHRydWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVTaW1FdmVudChldjogU2ltRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoZXYudHlwZSA9PT0gJ2NvbnZveV9hcnJpdmVkJyB8fCBldi50eXBlID09PSAncXVvdGFfY29tcGxldGVkJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjb252b3lfYXJyaXZlJyk7XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnY29udm95X2F0dGFja2VkJyB8fCBldi50eXBlID09PSAnY29udm95X3N1bmsnKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3RvcnBlZG9faGl0Jyk7XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnaW50ZXJjZXB0X2Fycml2ZWQnKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NpcGhlcl9jbGljaycpO1xuICAgIH0gZWxzZSBpZiAoZXYudHlwZSA9PT0gJ2ludGVyY2VwdF9kZWNyeXB0ZWQnIHx8IGV2LnR5cGUgPT09ICdyZWNvbl9waW5nJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdyYWRhcl9waW5nJyk7XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnc3VzcGljaW9uX3NwaWtlJyB8fCBldi50eXBlID09PSAnY2lwaGVyX2JsYWNrb3V0JyB8fCBldi50eXBlID09PSAncXVvdGFfZmFpbGVkJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdhbGVydF9jaGltZScpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoZm9yY2UgPSBmYWxzZSk6IHZvaWQge1xuICAgIGNvbnN0IG5vdyA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgIGlmICghZm9yY2UgJiYgbm93IC0gdGhpcy5sYXN0VWlTeW5jIDwgMTIwKSByZXR1cm47XG4gICAgdGhpcy5sYXN0VWlTeW5jID0gbm93O1xuXG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuXG4gICAgLy8gU2NyZWVuIHZpc2liaWxpdHlcbiAgICB0aGlzLmVsKCd0aXRsZS1tb2RhbCcpLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5lbCgnaHVkLXJvb3QnKS5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgc3Quc2NyZWVuID09PSAndGl0bGUnKTtcbiAgICB0aGlzLmVsKCdnYW1lb3Zlci1tb2RhbCcpLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiAhPT0gJ2dhbWVvdmVyJyk7XG5cbiAgICBpZiAoc3Quc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLmVsKCdnYW1lb3Zlci1zdGFtcCcpLnRleHRDb250ZW50ID0gc3QudmljdG9yeSA/ICdWSUNUT1JZIC8vIDE5NDUnIDogJ09QRVJBVElPTlMgSEFMVEVEJztcbiAgICAgIHRoaXMuZWwoJ2dhbWVvdmVyLXRpdGxlJykudGV4dENvbnRlbnQgPSBzdC52aWN0b3J5XG4gICAgICAgID8gJ0FMTElFRCBWSUNUT1JZIFx1MjAxNCBNQVkgMTk0NSdcbiAgICAgICAgOiAnTE9HSVNUSUNTIExJTkUgQ09MTEFQU0VEJztcbiAgICAgIHRoaXMuZWwoJ2dhbWVvdmVyLXJlYXNvbicpLnRleHRDb250ZW50ID0gc3QuZ2FtZU92ZXJSZWFzb247XG4gICAgICB0aGlzLmVsKCdnby1zY29yZScpLnRleHRDb250ZW50ID0gU3RyaW5nKHN0LnNjb3JlKTtcbiAgICAgIHRoaXMuZWwoJ2dvLWFycml2ZWQnKS50ZXh0Q29udGVudCA9IFN0cmluZyhzdC5zdGF0cy5jb252b3lzQXJyaXZlZCk7XG4gICAgICB0aGlzLmVsKCdnby1xdW90YXMnKS50ZXh0Q29udGVudCA9IFN0cmluZyhzdC5zdGF0cy5xdW90YXNDb21wbGV0ZWQpO1xuICAgICAgdGhpcy5lbCgnZ28tZGVjcnlwdGVkJykudGV4dENvbnRlbnQgPSBTdHJpbmcoc3Quc3RhdHMuaW50ZXJjZXB0c0RlY3J5cHRlZCk7XG4gICAgfVxuXG4gICAgLy8gVG9wIGJhciBzdGF0c1xuICAgIHRoaXMuZWwoJ2h1ZC1kYXRlJykudGV4dENvbnRlbnQgPSBzdC5kYXRlTGFiZWw7XG4gICAgdGhpcy5lbCgnaHVkLXBoYXNlJykudGV4dENvbnRlbnQgPSBzdC5waGFzZU5hbWU7XG4gICAgdGhpcy5lbCgnaHVkLW1vcmFsZScpLnRleHRDb250ZW50ID0gYCR7c3QubW9yYWxlfSVgO1xuICAgIGNvbnN0IG1vcmFsZUJhciA9IHRoaXMuZWwoJ2Jhci1tb3JhbGUnKTtcbiAgICBtb3JhbGVCYXIuc3R5bGUud2lkdGggPSBgJHtzdC5tb3JhbGV9JWA7XG4gICAgbW9yYWxlQmFyLnN0eWxlLmJhY2tncm91bmRDb2xvciA9XG4gICAgICBzdC5tb3JhbGUgPiA1MCA/ICcjNjlhODZkJyA6IHN0Lm1vcmFsZSA+IDI1ID8gJyNkOTliMzgnIDogJyNjOTQ3M2InO1xuXG4gICAgdGhpcy5lbCgnaHVkLXN1c3BpY2lvbicpLnRleHRDb250ZW50ID1cbiAgICAgIHN0LmNpcGhlckJsYWNrb3V0VGltZXIgPiAwID8gYEJMSyAke3N0LmNpcGhlckJsYWNrb3V0VGltZXJ9c2AgOiBgJHtzdC5zdXNwaWNpb259JWA7XG4gICAgY29uc3Qgc3VzcEJhciA9IHRoaXMuZWwoJ2Jhci1zdXNwaWNpb24nKTtcbiAgICBzdXNwQmFyLnN0eWxlLndpZHRoID0gYCR7c3QuY2lwaGVyQmxhY2tvdXRUaW1lciA+IDAgPyAxMDAgOiBzdC5zdXNwaWNpb259JWA7XG4gICAgc3VzcEJhci5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPVxuICAgICAgc3QuY2lwaGVyQmxhY2tvdXRUaW1lciA+IDAgfHwgc3Quc3VzcGljaW9uID49IDc1ID8gJyNjOTQ3M2InIDogJyNkOTliMzgnO1xuXG4gICAgdGhpcy5lbCgnaHVkLXN1cHBsaWVzJykudGV4dENvbnRlbnQgPSBTdHJpbmcoc3Quc3VwcGxpZXMpO1xuICAgIHRoaXMuZWwoJ2h1ZC1zaGlwcycpLnRleHRDb250ZW50ID0gU3RyaW5nKHN0Lm1lcmNoYW50U2hpcHMpO1xuICAgIHRoaXMuZWwoJ2h1ZC1lc2NvcnRzJykudGV4dENvbnRlbnQgPSBTdHJpbmcoc3QuZXNjb3J0cyk7XG4gICAgdGhpcy5lbCgnaHVkLWxhbmRpbmcnKS50ZXh0Q29udGVudCA9IFN0cmluZyhzdC5sYW5kaW5nQ3JhZnQpO1xuICAgIHRoaXMuZWwoJ2Rpc3BhdGNoLXN0b2NrLW1pbmknKS50ZXh0Q29udGVudCA9IGBTVVAgJHtzdC5zdXBwbGllc30gfCBTSFAgJHtzdC5tZXJjaGFudFNoaXBzfSB8IExTVCAke3N0LmxhbmRpbmdDcmFmdH1gO1xuICAgIHRoaXMuZWwoJ2VzY29ydC1yYW5nZS1sYWJlbCcpLnRleHRDb250ZW50ID0gYFJlYWNoOiAke3N0LmVzY29ydEZ1ZWxSYW5nZX0lYDtcbiAgICB0aGlzLmVsKCdodWQtc2NvcmUnKS50ZXh0Q29udGVudCA9IGBTQ09SRSAke3N0LnNjb3JlfWA7XG5cbiAgICAvLyBTcGVlZCBidXR0b25zXG4gICAgdGhpcy5lbCgnYnRuLXBhdXNlJykuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc3QucGF1c2VkKTtcbiAgICB0aGlzLmVsKCdidG4tc3BlZWQtMScpLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICFzdC5wYXVzZWQgJiYgc3Quc3BlZWQgPT09IDEpO1xuICAgIHRoaXMuZWwoJ2J0bi1zcGVlZC0yJykuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgIXN0LnBhdXNlZCAmJiBzdC5zcGVlZCA9PT0gMik7XG5cbiAgICAvLyBDb250ZXh0dWFsIE1hcCBCYW5uZXIgKFJlY29uIG9yIFJlcm91dGUgb3IgQmxhY2tvdXQpXG4gICAgY29uc3QgYmFubmVyID0gdGhpcy5lbCgnbW9kZS1iYW5uZXInKTtcbiAgICBjb25zdCBiYW5uZXJUZXh0ID0gdGhpcy5lbCgnbW9kZS1iYW5uZXItdGV4dCcpO1xuICAgIGNvbnN0IGNhbmNlbEJ0biA9IHRoaXMuZWwoJ2J0bi1jYW5jZWwtbW9kZScpO1xuICAgIGlmICh0aGlzLnJlY29uTW9kZSkge1xuICAgICAgYmFubmVyLmNsYXNzTmFtZSA9ICd2aXNpYmxlIHJlY29uLW1vZGUnO1xuICAgICAgYmFubmVyVGV4dC50ZXh0Q29udGVudCA9ICdSRUNPTiBGTElHSFQ6IFRBUCBBTlkgU0VBIFNFQ1RPUiBPUiBXT0xGUEFDSyBUTyBTV0VFUCc7XG4gICAgICBjYW5jZWxCdG4uc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUtYmxvY2snO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zZWxlY3RlZENvbnZveUlkICE9PSBudWxsKSB7XG4gICAgICBjb25zdCBjb252b3kgPSBzdC5jb252b3lzLmZpbmQoKGMpID0+IGMuaWQgPT09IHRoaXMuc2VsZWN0ZWRDb252b3lJZCk7XG4gICAgICBpZiAoY29udm95KSB7XG4gICAgICAgIGJhbm5lci5jbGFzc05hbWUgPSAndmlzaWJsZSByZWNvbi1tb2RlJztcbiAgICAgICAgYmFubmVyVGV4dC50ZXh0Q29udGVudCA9IGBSRVJPVVRJTkcgJHtjb252b3kuY29kZU5hbWV9OiBUQVAgQSBMQU5FIFdBWVBPSU5UIE5PREVgO1xuICAgICAgICBjYW5jZWxCdG4uc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUtYmxvY2snO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZENvbnZveUlkID0gbnVsbDtcbiAgICAgICAgYmFubmVyLmNsYXNzTmFtZSA9ICcnO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoc3QuY2lwaGVyQmxhY2tvdXRUaW1lciA+IDApIHtcbiAgICAgIGJhbm5lci5jbGFzc05hbWUgPSAndmlzaWJsZSc7XG4gICAgICBiYW5uZXJUZXh0LnRleHRDb250ZW50ID0gYENJUEhFUiBCTEFDS09VVCAoJHtzdC5jaXBoZXJCbGFja291dFRpbWVyfXMpIFx1MjAxNCBFTkVNWSBST1RPUlMgQ0hBTkdFRCFgO1xuICAgICAgY2FuY2VsQnRuLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgfSBlbHNlIHtcbiAgICAgIGJhbm5lci5jbGFzc05hbWUgPSAnJztcbiAgICB9XG5cbiAgICAvLyBTZWxlY3Rpb24gaGlnaGxpZ2h0cyBpbiBEaXNwYXRjaCB0YWJcbiAgICB0aGlzLnN5bmNHcm91cFNlbGVjdGVkKCd0aGVhdGVyLXNlbGVjdC1ncm91cCcsICd0aGVhdGVyJywgdGhpcy5zZWxlY3RlZFRoZWF0ZXIpO1xuICAgIHRoaXMuc3luY0dyb3VwU2VsZWN0ZWQoJ2xhbmUtc2VsZWN0LWdyb3VwJywgJ2xhbmUnLCB0aGlzLnNlbGVjdGVkTGFuZSk7XG4gICAgdGhpcy5zeW5jR3JvdXBTZWxlY3RlZCgnY2FyZ28tc2VsZWN0LWdyb3VwJywgJ2NhcmdvJywgdGhpcy5zZWxlY3RlZENhcmdvKTtcbiAgICB0aGlzLnN5bmNHcm91cFNlbGVjdGVkKCdlc2NvcnQtc2VsZWN0LWdyb3VwJywgJ2VzY29ydHMnLCBTdHJpbmcodGhpcy5zZWxlY3RlZEVzY29ydHMpKTtcbiAgICB0aGlzLnN5bmNHcm91cFNlbGVjdGVkKCdmb3JtYXRpb24tc2VsZWN0LWdyb3VwJywgJ2Zvcm1hdGlvbicsIHRoaXMuc2VsZWN0ZWRGb3JtYXRpb24pO1xuICAgIHRoaXMuc3luY0dyb3VwU2VsZWN0ZWQoJ3JhdGlvbi1zZWxlY3QtZ3JvdXAnLCAncmF0aW9uJywgc3QucmF0aW9uTGV2ZWwpO1xuXG4gICAgY29uc3QgZGlzcGF0Y2hDaGVjayA9IHRoaXMuc2ltLmNhbkRpc3BhdGNoKHRoaXMuc2VsZWN0ZWRDYXJnbywgdGhpcy5zZWxlY3RlZEVzY29ydHMpO1xuICAgIGNvbnN0IGRpc3BhdGNoQnRuID0gdGhpcy5lbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1kaXNwYXRjaC1jb252b3knKTtcbiAgICBkaXNwYXRjaEJ0bi5kaXNhYmxlZCA9ICFkaXNwYXRjaENoZWNrLm9rO1xuICAgIGRpc3BhdGNoQnRuLnRleHRDb250ZW50ID0gZGlzcGF0Y2hDaGVjay5va1xuICAgICAgPyBgRElTUEFUQ0ggVE8gJHtQT1JUU1t0aGlzLnNlbGVjdGVkVGhlYXRlcl0uc2hvcnRMYWJlbH1gXG4gICAgICA6IGRpc3BhdGNoQ2hlY2sucmVhc29uID8/ICdVTkFWQUlMQUJMRSc7XG5cbiAgICBjb25zdCByZWNvbkJ0biA9IHRoaXMuZWw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tcmVjb24tZmxpZ2h0Jyk7XG4gICAgcmVjb25CdG4uZGlzYWJsZWQgPSBzdC5yZWNvbkNvb2xkb3duID4gMDtcbiAgICByZWNvbkJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLnJlY29uTW9kZSk7XG4gICAgdGhpcy5lbCgncmVjb24tY2QtbGFiZWwnKS50ZXh0Q29udGVudCA9IHN0LnJlY29uQ29vbGRvd24gPiAwID8gYCR7c3QucmVjb25Db29sZG93bn1zYCA6ICdSRUFEWSc7XG5cbiAgICAvLyBDaXBoZXIgdGFiIHN0YXR1cyAmIGludGVyY2VwdHNcbiAgICBjb25zdCBwZW5kaW5nSW50ZXJjZXB0cyA9IHN0LmludGVyY2VwdHMuZmlsdGVyKChpKSA9PiAhaS5kZWNyeXB0ZWQpO1xuICAgIGNvbnN0IGNpcGhlckJhZGdlID0gdGhpcy5lbCgnYmFkZ2UtY2lwaGVyJyk7XG4gICAgY2lwaGVyQmFkZ2UudGV4dENvbnRlbnQgPSBTdHJpbmcocGVuZGluZ0ludGVyY2VwdHMubGVuZ3RoKTtcbiAgICBjaXBoZXJCYWRnZS5jbGFzc0xpc3QudG9nZ2xlKCdzaG93JywgcGVuZGluZ0ludGVyY2VwdHMubGVuZ3RoID4gMCk7XG5cbiAgICB0aGlzLmVsKCdodWQtdGFiLWx2bCcpLnRleHRDb250ZW50ID0gU3RyaW5nKHN0LnRhYnVsYXRvckxldmVsKTtcbiAgICB0aGlzLmVsKCdodWQtYmxhY2tvdXQnKS50ZXh0Q29udGVudCA9XG4gICAgICBzdC5jaXBoZXJCbGFja291dFRpbWVyID4gMCA/IGAke3N0LmNpcGhlckJsYWNrb3V0VGltZXJ9c2AgOiAnTk9ORSc7XG4gICAgdGhpcy5lbCgnY2lwaGVyLXN0YXR1cy10YWcnKS50ZXh0Q29udGVudCA9XG4gICAgICBzdC5jaXBoZXJCbGFja291dFRpbWVyID4gMCA/ICdCTEFDS09VVCcgOiAnT05MSU5FJztcblxuICAgIHRoaXMucmVuZGVySW50ZXJjZXB0TGlzdChzdC5pbnRlcmNlcHRzLCBzdC5jaXBoZXJCbGFja291dFRpbWVyID4gMCk7XG5cbiAgICAvLyBIb21lIEZyb250IHNsaWRlcnNcbiAgICB0aGlzLmVsKCdyYXRpb24tZWZmZWN0LWxhYmVsJykudGV4dENvbnRlbnQgPSBSQVRJT05fRUZGRUNUU1tzdC5yYXRpb25MZXZlbF0ubGFiZWw7XG4gICAgdGhpcy5lbDxIVE1MSW5wdXRFbGVtZW50PignYWxsb2MtbXVuaXRpb25zJykudmFsdWUgPSBTdHJpbmcoc3QuYWxsb2NhdGlvbi5tdW5pdGlvbnMpO1xuICAgIHRoaXMuZWw8SFRNTElucHV0RWxlbWVudD4oJ2FsbG9jLXNoaXBzJykudmFsdWUgPSBTdHJpbmcoc3QuYWxsb2NhdGlvbi5zaGlwcyk7XG4gICAgdGhpcy5lbDxIVE1MSW5wdXRFbGVtZW50PignYWxsb2MtZXNjb3J0cycpLnZhbHVlID0gU3RyaW5nKHN0LmFsbG9jYXRpb24uZXNjb3J0cyk7XG4gICAgdGhpcy5lbDxIVE1MSW5wdXRFbGVtZW50PignYWxsb2MtaW50ZWwnKS52YWx1ZSA9IFN0cmluZyhzdC5hbGxvY2F0aW9uLmludGVsKTtcbiAgICB0aGlzLmVsKCd2YWwtYWxsb2MtbXVuaXRpb25zJykudGV4dENvbnRlbnQgPSBgJHtzdC5hbGxvY2F0aW9uLm11bml0aW9uc30lYDtcbiAgICB0aGlzLmVsKCd2YWwtYWxsb2Mtc2hpcHMnKS50ZXh0Q29udGVudCA9IGAke3N0LmFsbG9jYXRpb24uc2hpcHN9JWA7XG4gICAgdGhpcy5lbCgndmFsLWFsbG9jLWVzY29ydHMnKS50ZXh0Q29udGVudCA9IGAke3N0LmFsbG9jYXRpb24uZXNjb3J0c30lYDtcbiAgICB0aGlzLmVsKCd2YWwtYWxsb2MtaW50ZWwnKS50ZXh0Q29udGVudCA9IGAke3N0LmFsbG9jYXRpb24uaW50ZWx9JWA7XG5cbiAgICAvLyBUaGVhdGVyIFF1b3Rhc1xuICAgIGNvbnN0IHVyZ2VudENvdW50ID0gc3QucXVvdGFzLmZpbHRlcigocSkgPT4gcS50aW1lUmVtYWluaW5nIDwgMTgpLmxlbmd0aDtcbiAgICBjb25zdCBxdW90YUJhZGdlID0gdGhpcy5lbCgnYmFkZ2UtdGhlYXRlcnMnKTtcbiAgICBxdW90YUJhZGdlLnRleHRDb250ZW50ID0gU3RyaW5nKHN0LnF1b3Rhcy5sZW5ndGgpO1xuICAgIHF1b3RhQmFkZ2UuY2xhc3NMaXN0LnRvZ2dsZSgnc2hvdycsIHN0LnF1b3Rhcy5sZW5ndGggPiAwKTtcbiAgICBxdW90YUJhZGdlLnN0eWxlLmJhY2tncm91bmRDb2xvciA9IHVyZ2VudENvdW50ID4gMCA/ICcjYzk0NzNiJyA6ICcjOGU2YzJlJztcbiAgICB0aGlzLnJlbmRlclF1b3RhTGlzdChzdC5xdW90YXMpO1xuXG4gICAgLy8gT3BzIFRlbGVwcmludGVyIExvZ1xuICAgIGNvbnN0IGxvZ0NvbnRhaW5lciA9IHRoaXMuZWwoJ29wcy1sb2cnKTtcbiAgICBsb2dDb250YWluZXIuaW5uZXJIVE1MID0gc3QubG9nc1xuICAgICAgLnNsaWNlKDAsIDMpXG4gICAgICAubWFwKChsKSA9PiBgPGRpdiBjbGFzcz1cImxvZy1saW5lICR7bC50b25lfVwiPiR7bC50ZXh0fTwvZGl2PmApXG4gICAgICAuam9pbignJyk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNHcm91cFNlbGVjdGVkKGNvbnRhaW5lcklkOiBzdHJpbmcsIGRhdGFBdHRyOiBzdHJpbmcsIGFjdGl2ZVZhbHVlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBncm91cCA9IHRoaXMuZWwoY29udGFpbmVySWQpO1xuICAgIGdyb3VwLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidXR0b24nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIGJ0bi5kYXRhc2V0W2RhdGFBdHRyXSA9PT0gYWN0aXZlVmFsdWUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJJbnRlcmNlcHRMaXN0KFxuICAgIGludGVyY2VwdHM6IFJldHVyblR5cGU8R2FtZVNpbXVsYXRpb25bJ2dldFNuYXBzaG90J10+WydpbnRlcmNlcHRzJ10sXG4gICAgYmxhY2tvdXQ6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5lbCgnaW50ZXJjZXB0LWxpc3QnKTtcbiAgICBjb25zdCBwZW5kaW5nID0gaW50ZXJjZXB0cy5maWx0ZXIoKGkpID0+ICFpLmRlY3J5cHRlZCk7XG4gICAgaWYgKHBlbmRpbmcubGVuZ3RoID09PSAwKSB7XG4gICAgICBjb250YWluZXIuaW5uZXJIVE1MID0gYDxkaXYgY2xhc3M9XCJkb3NzaWVyLWNhcmRcIj48ZGl2IGNsYXNzPVwiaGVscGVyLXRleHRcIj5ObyB1bmRlY3J5cHRlZCByYWRpbyBzaWduYWxzIG9uIGRlc2suIE1vbml0b3JpbmcgTm9ydGggQXRsYW50aWMgZnJlcXVlbmNpZXMuLi48L2Rpdj48L2Rpdj5gO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnRhaW5lci5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgcGVuZGluZykge1xuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSAnaW50ZXJjZXB0LWl0ZW0nO1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5yb3VuZChpdGVtLnByb2dyZXNzKTtcbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10aXRsZVwiPjxzcGFuPiR7aXRlbS5zb3VyY2V9IElOVEVSQ0VQVCAjJHtpdGVtLmlkfTwvc3Bhbj48c3Bhbj4ke01hdGguY2VpbChpdGVtLnR0bCl9czwvc3Bhbj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImludGVyY2VwdC1jb2RlXCI+JHtpdGVtLmNvZGVUZXh0fTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaW50ZXJjZXB0LWJhclwiPjxkaXYgY2xhc3M9XCJpbnRlcmNlcHQtYmFyLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7cGN0fSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgIGA7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnZGVjcnlwdC1idG4nO1xuICAgICAgYnRuLmRpc2FibGVkID0gYmxhY2tvdXQ7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBpdGVtLmRlY3J5cHRpbmcgPyBgQk9PU1QgUk9UT1JTICgke3BjdH0lKWAgOiAnUlVOIFRBQlVMQVRPUiBERUNSWVBUJztcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjaXBoZXJfY2xpY2snKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnREZWNyeXB0aW5nKGl0ZW0uaWQpO1xuICAgICAgICB0aGlzLnJlbmRlcih0cnVlKTtcbiAgICAgIH0pO1xuICAgICAgY2FyZC5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgY29udGFpbmVyLmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUXVvdGFMaXN0KHF1b3RhczogUmV0dXJuVHlwZTxHYW1lU2ltdWxhdGlvblsnZ2V0U25hcHNob3QnXT5bJ3F1b3RhcyddKTogdm9pZCB7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5lbCgncXVvdGEtbGlzdCcpO1xuICAgIGlmIChxdW90YXMubGVuZ3RoID09PSAwKSB7XG4gICAgICBjb250YWluZXIuaW5uZXJIVE1MID0gYDxkaXYgY2xhc3M9XCJkb3NzaWVyLWNhcmRcIj48ZGl2IGNsYXNzPVwiaGVscGVyLXRleHRcIj5BbGwgY3VycmVudCB0aGVhdGVyIHF1b3RhcyBzYXRpc2ZpZWQhIEF3YWl0aW5nIEhpZ2ggQ29tbWFuZCBvcmRlcnMuPC9kaXY+PC9kaXY+YDtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29udGFpbmVyLmlubmVySFRNTCA9IHF1b3Rhc1xuICAgICAgLm1hcCgocSkgPT4ge1xuICAgICAgICBjb25zdCBzdXBQY3QgPSBxLnJlcXVpcmVkU3VwcGxpZXMgPiAwID8gcS5kZWxpdmVyZWRTdXBwbGllcyAvIHEucmVxdWlyZWRTdXBwbGllcyA6IDE7XG4gICAgICAgIGNvbnN0IGxzdFBjdCA9IHEucmVxdWlyZWRMYW5kaW5nID4gMCA/IHEuZGVsaXZlcmVkTGFuZGluZyAvIHEucmVxdWlyZWRMYW5kaW5nIDogMTtcbiAgICAgICAgY29uc3QgcGN0ID0gTWF0aC5yb3VuZCgoKHN1cFBjdCArIGxzdFBjdCkgLyAyKSAqIDEwMCk7XG4gICAgICAgIGNvbnN0IHVyZ2VudCA9IHEudGltZVJlbWFpbmluZyA8IDE4O1xuICAgICAgICByZXR1cm4gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJxdW90YS1pdGVtICR7dXJnZW50ID8gJ3VyZ2VudCcgOiAnJ31cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJxdW90YS1oZWFkXCI+XG4gICAgICAgICAgICAgIDxzcGFuPiR7cS5vcGVyYXRpb25OYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJxdW90YS10aW1lclwiPiR7TWF0aC5jZWlsKHEudGltZVJlbWFpbmluZyl9czwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImhlbHBlci10ZXh0XCIgc3R5bGU9XCJjb2xvcjojZDljZmI4O1wiPlxuICAgICAgICAgICAgICBUaGVhdGVyOiA8Yj4ke1BPUlRTW3EudGhlYXRlcl0uc2hvcnRMYWJlbH08L2I+ICZidWxsO1xuICAgICAgICAgICAgICBTVVAgJHtxLmRlbGl2ZXJlZFN1cHBsaWVzfS8ke3EucmVxdWlyZWRTdXBwbGllc30ke1xuICAgICAgICAgICAgICAgIHEucmVxdWlyZWRMYW5kaW5nID4gMCA/IGAgJmJ1bGw7IExTVCAke3EuZGVsaXZlcmVkTGFuZGluZ30vJHtxLnJlcXVpcmVkTGFuZGluZ31gIDogJydcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicXVvdGEtYmFyXCI+PGRpdiBjbGFzcz1cInF1b3RhLWJhci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3BjdH0lXCI+PC9kaXY+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFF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QUFBLElBQzlDO0FBQUEsTUFDRSxTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixVQUFVO0FBQUEsTUFDVixVQUFVO0FBQUEsTUFDVixTQUFTO0FBQUEsTUFDVCxhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLFNBQVM7QUFBQSxNQUNULGVBQWU7QUFBQSxNQUNmLFVBQVU7QUFBQSxNQUNWLFVBQVU7QUFBQSxNQUNWLFNBQVM7QUFBQSxNQUNULGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsVUFBVTtBQUFBLE1BQ1YsVUFBVTtBQUFBLE1BQ1YsU0FBUztBQUFBLE1BQ1QsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixVQUFVO0FBQUEsTUFDVixVQUFVO0FBQUEsTUFDVixTQUFTO0FBQUEsTUFDVCxhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLFNBQVM7QUFBQSxNQUNULGVBQWU7QUFBQSxNQUNmLFVBQVU7QUFBQSxNQUNWLFVBQVU7QUFBQSxNQUNWLFNBQVM7QUFBQSxNQUNULGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0UsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsVUFBVTtBQUFBLE1BQ1YsVUFBVTtBQUFBLE1BQ1YsU0FBUztBQUFBLE1BQ1QsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixVQUFVO0FBQUEsTUFDVixVQUFVO0FBQUEsTUFDVixTQUFTO0FBQUEsTUFDVCxhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0E7QUFBQSxNQUNFLFNBQVM7QUFBQSxNQUNULGVBQWU7QUFBQSxNQUNmLFVBQVU7QUFBQSxNQUNWLFVBQVU7QUFBQSxNQUNWLFNBQVM7QUFBQSxNQUNULGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQTtBQUFBLE1BQ0Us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QUFNLElBQUk7QUFBQSxNQUM5QixpQkFBaUIsTUFBTSxJQUFJO0FBQUEsTUFDM0IsYUFBYSxNQUFNLElBQUk7QUFBQSxNQUN2QixnQkFBZ0IsQ0FBQyxZQUFZLElBQUksbUJBQW1CLE9BQU87QUFBQSxNQUMzRCxnQkFBZ0IsQ0FBQyxTQUFTLElBQUksZ0JBQWdCLElBQUk7QUFBQSxNQUNsRCxpQkFBaUIsQ0FBQyxRQUFRLElBQUksa0JBQWtCLEdBQUc7QUFBQSxNQUNuRCxnQkFBZ0IsQ0FBQyxPQUFPLElBQUksa0JBQWtCLEVBQUU7QUFBQSxNQUNoRCxxQkFBcUIsTUFBTSxJQUFJO0FBQUEsSUFDakMsQ0FBQztBQUVELFVBQU0sT0FBTyxJQUFJLGVBQUFDLFFBQU8sS0FBSztBQUFBLE1BQzNCLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsaUJBQWlCO0FBQUEsTUFDakIsT0FBTztBQUFBLFFBQ0wsTUFBTSxlQUFBQSxRQUFPLE1BQU07QUFBQSxRQUNuQixPQUFPLE9BQU87QUFBQSxRQUNkLFFBQVEsT0FBTztBQUFBLE1BQ2pCO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixXQUFXO0FBQUEsUUFDWCxjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLE9BQU8sQ0FBQyxLQUFLO0FBQUEsSUFDZixDQUFDO0FBR0QsU0FBSyxRQUFRLGlCQUFpQixvQkFBb0IsQ0FBQyxVQUFVO0FBQzNELFlBQU0sZUFBZTtBQUFBLElBQ3ZCLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSSxZQUFZO0FBQUEsTUFDekI7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLElBQUksQ0FBQztBQUNuRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQ0EsWUFBSSxPQUFPLElBQUk7QUFBQSxNQUNqQjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksVUFBVSxJQUFJO0FBQUEsTUFDcEI7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFVBQVUsS0FBSztBQUFBLE1BQ3JCO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxVQUFVO0FBQ2QsWUFBSSxPQUFPLElBQUk7QUFBQSxNQUNqQjtBQUFBLE1BQ0EsVUFBVTtBQUNSLFlBQUksTUFBTSxTQUFTO0FBQ25CLFlBQUksT0FBTyxJQUFJO0FBQUEsTUFDakI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFlBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
