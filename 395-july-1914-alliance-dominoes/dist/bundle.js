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

  // ../tmp/pf-build-phaser-shim-ILSGOY/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-ILSGOY/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/sfx.ts
  var TRACKS = {
    bgm: "assets/audio/bgm_telegraph_room.mp3",
    telegraph: "assets/audio/sfx_telegraph.wav",
    stamp: "assets/audio/sfx_stamp.wav",
    pageTurn: "assets/audio/sfx_page_turn.wav",
    dialClunk: "assets/audio/sfx_dial_clunk.wav",
    alarm: "assets/audio/sfx_alarm.wav",
    summit: "assets/audio/sfx_summit.wav",
    click: "assets/audio/sfx_click.wav"
  };
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "july1914_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async unlockAndStart() {
      try {
        await this.audio.unlock();
        if (!this.loaded) {
          await this.audio.load(TRACKS);
          this.loaded = true;
        }
        if (!this.bgmStarted) {
          this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 650 });
          this.bgmStarted = true;
        }
      } catch {
      }
    }
    play(key, opts) {
      if (!this.loaded) return;
      try {
        this.audio.playSfx(key, {
          volume: opts?.volume ?? 0.75,
          rate: opts?.rate ?? 1,
          jitter: opts?.jitter ?? 0.04
        });
      } catch {
      }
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

  // src/data/scenario.ts
  var POWER_ORDER = [
    "britain",
    "france",
    "germany",
    "austria",
    "serbia",
    "russia"
  ];
  var INITIAL_POWERS = [
    {
      id: "britain",
      name: "Britain",
      capital: "London",
      block: "entente",
      nx: 0.355,
      ny: 0.395,
      initialLevel: 0,
      accentColor: 5078154,
      badgeHex: "#4d7c8a"
    },
    {
      id: "france",
      name: "France",
      capital: "Paris",
      block: "entente",
      nx: 0.395,
      ny: 0.545,
      initialLevel: 0,
      accentColor: 3894949,
      badgeHex: "#3b6ea5"
    },
    {
      id: "germany",
      name: "Germany",
      capital: "Berlin",
      block: "central",
      nx: 0.532,
      ny: 0.385,
      initialLevel: 1,
      accentColor: 9198140,
      badgeHex: "#8c5a3c"
    },
    {
      id: "austria",
      name: "Austria-Hungary",
      capital: "Vienna",
      block: "central",
      nx: 0.598,
      ny: 0.515,
      initialLevel: 1,
      accentColor: 11566379,
      badgeHex: "#b07d2b"
    },
    {
      id: "serbia",
      name: "Serbia",
      capital: "Belgrade",
      block: "balkan",
      nx: 0.668,
      ny: 0.618,
      initialLevel: 1,
      accentColor: 10893882,
      badgeHex: "#a63a3a"
    },
    {
      id: "russia",
      name: "Russia",
      capital: "St. Petersburg",
      block: "entente",
      nx: 0.778,
      ny: 0.355,
      initialLevel: 0,
      accentColor: 5143121,
      badgeHex: "#4e7a51"
    }
  ];
  var INITIAL_TREATIES = [
    {
      id: "balkan_faultline",
      from: "austria",
      to: "serbia",
      label: "Balkan Faultline",
      kind: "flashpoint",
      revealed: true,
      triggerLevel: 2,
      bidirectional: true,
      primed: false,
      firedLastTurn: false
    },
    {
      id: "dual_alliance",
      from: "austria",
      to: "germany",
      label: "Dual Alliance (1879)",
      kind: "visible",
      revealed: true,
      triggerLevel: 2,
      bidirectional: true,
      primed: false,
      firedLastTurn: false
    },
    {
      id: "slavic_patronage",
      from: "serbia",
      to: "russia",
      label: "Slavic Patronage",
      kind: "visible",
      revealed: true,
      triggerLevel: 2,
      bidirectional: false,
      primed: false,
      firedLastTurn: false
    },
    {
      id: "franco_russian",
      from: "russia",
      to: "france",
      label: "Franco-Russian Pact",
      kind: "visible",
      revealed: true,
      triggerLevel: 2,
      bidirectional: true,
      primed: false,
      firedLastTurn: false
    },
    {
      id: "blank_check",
      from: "germany",
      to: "austria",
      label: "Secret Blank Check",
      kind: "secret",
      revealed: false,
      triggerLevel: 2,
      bidirectional: false,
      primed: false,
      firedLastTurn: false
    },
    {
      id: "entente_cordiale",
      from: "france",
      to: "britain",
      label: "Entente Cordiale",
      kind: "secret",
      revealed: false,
      triggerLevel: 2,
      bidirectional: false,
      primed: false,
      firedLastTurn: false
    },
    {
      id: "treaty_of_london",
      from: "germany",
      to: "britain",
      label: "Belgian Neutrality Guarantee",
      kind: "secret",
      revealed: false,
      triggerLevel: 3,
      bidirectional: false,
      primed: false,
      firedLastTurn: false
    }
  ];
  var MOBILIZATION_LABELS = {
    0: "PEACE",
    1: "ALERT",
    2: "PARTIAL MOB.",
    3: "FULL WAR"
  };
  function formatCrisisDate(day) {
    const clamped = Math.max(1, Math.min(37, day));
    if (clamped <= 3) {
      const d2 = 27 + clamped;
      return {
        dateLabel: `June ${d2}, 1914`,
        monthLabel: "JUNE 1914",
        dayNumberLabel: String(d2)
      };
    }
    if (clamped <= 34) {
      const d2 = clamped - 3;
      return {
        dateLabel: `July ${d2}, 1914`,
        monthLabel: "JULY 1914",
        dayNumberLabel: String(d2)
      };
    }
    const d = clamped - 34;
    return {
      dateLabel: `August ${d}, 1914`,
      monthLabel: "AUGUST 1914",
      dayNumberLabel: String(d)
    };
  }
  var SCHEDULED_CRISES = [
    {
      id: "sarajevo_flashpoint",
      day: 1,
      headline: "Sarajevo Flashpoint Shocks Europe",
      body: "A nationalist attack in Sarajevo ignites outrage in Vienna. Imperial ministers draft reprisals against Serbia while telegraph lines hum.",
      cause: "NATIONALISM",
      targetPower: "austria",
      tensionDelta: 0,
      stabilityDelta: 0,
      dialDelta: 0
    },
    {
      id: "vienna_press_frenzy",
      day: 4,
      headline: "Vienna Press Demands Stern Reckoning",
      body: "Sensationalist broadsheets across Central Europe call for decisive punishment in the Balkans, rattling domestic cabinets.",
      cause: "NATIONALISM",
      targetPower: "austria",
      tensionDelta: 7,
      stabilityDelta: -6,
      dialDelta: 0
    },
    {
      id: "potsdam_blank_check",
      day: 8,
      headline: 'Coded Wire: Berlin Signals "Blank Check"',
      body: "Intercepted cipher cables reveal Germany has quietly pledged full backing to Vienna if Austria moves against Serbia.",
      cause: "ALLIANCES",
      targetPower: "austria",
      tensionDelta: 9,
      stabilityDelta: -4,
      dialDelta: 1,
      revealTreatyId: "blank_check"
    },
    {
      id: "balkan_border_skirmish",
      day: 12,
      headline: "Danube Rail Bridge Border Incident",
      body: "Shots fired along the Austro-Serbian frontier place Belgrade garrisons on high alert as railway officers inspect troop timetables.",
      cause: "MILITARISM",
      targetPower: "serbia",
      tensionDelta: 8,
      stabilityDelta: -5,
      dialDelta: 1
    },
    {
      id: "st_petersburg_summit",
      day: 16,
      headline: "Franco-Russian Naval Talks in St. Petersburg",
      body: "Joint diplomatic toasts reaffirm the Franco-Russian alliance. Berlin staff officers warn of encirclement.",
      cause: "ALLIANCES",
      targetPower: "russia",
      tensionDelta: 7,
      stabilityDelta: -4,
      dialDelta: 1
    },
    {
      id: "july_ultimatum",
      day: 21,
      headline: "Vienna Delivers 48-Hour Ultimatum",
      body: "Austria-Hungary issues sweeping demands to Belgrade. Without immediate cooling-off clauses, partial mobilization looms.",
      cause: "IMPERIALISM",
      targetPower: "austria",
      tensionDelta: 11,
      stabilityDelta: -8,
      dialDelta: 1
    },
    {
      id: "entente_leak",
      day: 25,
      headline: "Secret Channel: Entente Cordiale Confirmed",
      body: "Leaked Admiralty memos confirm contingency naval coordination between Paris and London if continental mobilization spreads.",
      cause: "ALLIANCES",
      targetPower: "france",
      tensionDelta: 8,
      stabilityDelta: -5,
      dialDelta: 1,
      revealTreatyId: "entente_cordiale"
    },
    {
      id: "rail_timetable_pressure",
      day: 29,
      headline: "General Staffs Warn: Rail Schedules Rigid",
      body: "Military planners insist mobilization trains cannot pause mid-route. Once partial mobilization begins, rival powers race to match it.",
      cause: "MILITARISM",
      targetPower: "germany",
      tensionDelta: 10,
      stabilityDelta: -7,
      dialDelta: 1
    },
    {
      id: "belgian_corridor_warning",
      day: 33,
      headline: "London Warns Over Belgian Neutrality",
      body: "Whitehall dispatches a stark reminder of the 1839 Treaty of London. Any full German war footing will draw Britain in.",
      cause: "IMPERIALISM",
      targetPower: "britain",
      tensionDelta: 8,
      stabilityDelta: -6,
      dialDelta: 0,
      revealTreatyId: "treaty_of_london"
    }
  ];
  var DYNAMIC_CRISES = [
    {
      id: "dyn_nationalist_rally",
      headline: "Nationalist Torchlight March in Belgrade",
      body: "Crowds rally outside ministries demanding defiance against imperial interference. Tension ripples across Balkan wires.",
      cause: "NATIONALISM",
      targetPower: "serbia",
      tensionDelta: 5,
      stabilityDelta: -5,
      dialDelta: 0
    },
    {
      id: "dyn_kaiser_rail_audit",
      headline: "Prussian Rail Ministry Tests Troop Cars",
      body: "Unannounced locomotive drills near the eastern frontier alarm foreign attach\xE9s and harden military rhetoric.",
      cause: "MILITARISM",
      targetPower: "germany",
      tensionDelta: 6,
      stabilityDelta: -4,
      dialDelta: 1
    },
    {
      id: "dyn_russian_partial_debate",
      headline: "St. Petersburg Council Debates Partial Call-Up",
      body: "Generals argue that delaying mobilization surrenders the initiative on the Carpathian rail lines.",
      cause: "MILITARISM",
      targetPower: "russia",
      tensionDelta: 6,
      stabilityDelta: -4,
      dialDelta: 1
    },
    {
      id: "dyn_colonial_friction",
      headline: "Mediterranean Fleet Shadowing Reported",
      body: "Rival dreadnought squadrons shadow one another near imperial coaling stations, straining cabinet nerves.",
      cause: "IMPERIALISM",
      targetPower: "britain",
      tensionDelta: 5,
      stabilityDelta: -4,
      dialDelta: 0
    },
    {
      id: "dyn_paris_press_panic",
      headline: "Paris Dailies Publish Mobilization Rumors",
      body: "Unverified front-page headlines spark runs on gold and angry crowds outside the Quai d\u2019Orsay.",
      cause: "NATIONALISM",
      targetPower: "france",
      tensionDelta: 5,
      stabilityDelta: -7,
      dialDelta: 0
    },
    {
      id: "dyn_cipher_intercept",
      headline: "Encrypted Alliance Cable Intercepted",
      body: "Signals clerks decode hurried assurances between allied embassies, fueling suspicion of secret war pledges.",
      cause: "ALLIANCES",
      targetPower: "austria",
      tensionDelta: 6,
      stabilityDelta: -3,
      dialDelta: 0
    },
    {
      id: "dyn_balkans_trade_dispute",
      headline: "Imperial Customs Blockade on the Sava",
      body: "Economic coercion along Balkan rail crossings deepens resentment and pushes diplomats toward hardline stances.",
      cause: "IMPERIALISM",
      targetPower: "serbia",
      tensionDelta: 6,
      stabilityDelta: -5,
      dialDelta: 1
    },
    {
      id: "dyn_alsace_patrol",
      headline: "Frontier Patrol Clash Near Lorraine",
      body: "Cavalry scouts cross a disputed boundary marker, prompting furious wires between Paris and Berlin.",
      cause: "MILITARISM",
      targetPower: "france",
      tensionDelta: 6,
      stabilityDelta: -5,
      dialDelta: 1
    }
  ];

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var LEVEL_ANGLES_DEG = {
    0: -58,
    1: -20,
    2: 20,
    3: 58
  };
  var LEVEL_COLORS = {
    0: 7315059,
    1: 14459194,
    2: 14246950,
    3: 13184044
  };
  var MapScene = class extends import_phaser.default.Scene {
    bus;
    getState;
    bgImage;
    vignetteOverlay;
    wireGraphics;
    sparkGraphics;
    moteGraphics;
    nodes = {};
    motes = [];
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    elapsed = 0;
    ready = false;
    resizeHandler;
    constructor() {
      super({ key: "MapScene" });
    }
    init(data) {
      this.bus = data.bus;
      this.getState = data.getState;
      this.ready = false;
    }
    preload() {
      this.load.image("europe_table", "assets/backgrounds/europe_table.png");
      this.load.image("brass_dial", "assets/sprites/brass_dial.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
      this.load.image("treaty_crest", "assets/sprites/treaty_crest.png");
    }
    create() {
      this.bgImage = this.add.image(0, 0, "europe_table").setOrigin(0.5, 0.5);
      this.vignetteOverlay = this.add.graphics().setDepth(2);
      this.wireGraphics = this.add.graphics().setDepth(5);
      this.sparkGraphics = this.add.graphics().setDepth(6);
      this.moteGraphics = this.add.graphics().setDepth(30);
      this.motes = [];
      for (let i = 0; i < 24; i++) {
        this.motes.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 6e-3,
          vy: -2e-3 - Math.random() * 4e-3,
          r: 1 + Math.random() * 1.6,
          alpha: 0.12 + Math.random() * 0.2
        });
      }
      const state = this.getState();
      this.nodes = {};
      for (const id of POWER_ORDER) {
        const p = state.powers[id];
        this.nodes[id] = this.createPowerNode(p);
      }
      this.layoutScene();
      this.syncFromState(state, false);
      this.resizeHandler = () => this.layoutScene();
      this.scale.on("resize", this.resizeHandler);
      const onStateChanged = (payload) => {
        this.syncFromState(this.getState(), true);
        if (payload?.shake) {
          this.cameras.main.shake(220, 45e-4);
        }
      };
      this.bus.on("state:changed", onStateChanged);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        this.bus.off("state:changed", onStateChanged);
      });
      this.ready = true;
      this.bus.emit("scene:ready");
    }
    createPowerNode(p) {
      const container = this.add.container(0, 0).setDepth(12);
      const halo = this.add.circle(0, 0, 50, 15911277, 0.16).setStrokeStyle(3, 16110202, 0.92);
      const statusRing = this.add.circle(0, 0, 41, 0, 0).setStrokeStyle(4, LEVEL_COLORS[p.level], 0.92);
      const dialSprite = this.add.image(0, 0, "brass_dial").setDisplaySize(76, 76);
      const needle = this.add.container(0, 0);
      const needleStem = this.add.rectangle(0, -13, 3.2, 26, 10231583).setOrigin(0.5, 1);
      const needleTip = this.add.triangle(0, -29, 0, -5, -4, 4, 4, 4, 14168626);
      const needleCap = this.add.circle(0, 0, 5, 13081156).setStrokeStyle(1.5, 4533522);
      needle.add([needleStem, needleTip, needleCap]);
      const initialAngle = LEVEL_ANGLES_DEG[p.level];
      needle.setAngle(initialAngle);
      const waxSeal = this.add.image(30, -28, "wax_seal").setDisplaySize(32, 32).setVisible(false);
      const treatyCrest = this.add.image(-30, -28, "treaty_crest").setDisplaySize(34, 34).setVisible(false);
      const namePlateBg = this.add.rectangle(0, 48, 126, 34, 1709071, 0.92).setStrokeStyle(1.5, 12094282, 0.85);
      const nameText = this.add.text(0, 40, p.name.toUpperCase(), {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: "12px",
        fontStyle: "bold",
        color: "#f3e5c8",
        align: "center"
      }).setOrigin(0.5, 0.5);
      const levelText = this.add.text(0, 55, MOBILIZATION_LABELS[p.level], {
        fontFamily: '"SpaceMono", monospace',
        fontSize: "10px",
        fontStyle: "bold",
        color: "#d9c59e",
        align: "center"
      }).setOrigin(0.5, 0.5);
      const warnBadge = this.add.text(0, -48, "CHAIN NEXT", {
        fontFamily: '"SpaceMono", monospace',
        fontSize: "10px",
        fontStyle: "bold",
        color: "#fff4d4",
        backgroundColor: "#a8261e",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5, 0.5).setVisible(false);
      container.add([
        halo,
        statusRing,
        dialSprite,
        needle,
        waxSeal,
        treatyCrest,
        namePlateBg,
        nameText,
        levelText,
        warnBadge
      ]);
      dialSprite.setInteractive({ useHandCursor: true });
      namePlateBg.setInteractive({ useHandCursor: true });
      const onSelect = () => {
        this.bus.emit("power:select", p.id);
      };
      dialSprite.on("pointerdown", onSelect);
      namePlateBg.on("pointerdown", onSelect);
      return {
        id: p.id,
        container,
        dialSprite,
        needle,
        halo,
        statusRing,
        waxSeal,
        treatyCrest,
        namePlateBg,
        nameText,
        levelText,
        warnBadge,
        currentAngle: initialAngle,
        targetAngle: initialAngle
      };
    }
    layoutScene() {
      const w = this.scale.width || 1280;
      const h = this.scale.height || 720;
      const texAspect = 2;
      const viewAspect = w / Math.max(1, h);
      let drawW;
      let drawH;
      if (viewAspect > texAspect) {
        drawW = w;
        drawH = w / texAspect;
      } else {
        drawH = h;
        drawW = h * texAspect;
      }
      const isShort = h < 480;
      const centerX = w * 0.48;
      const centerY = isShort ? h * 0.37 : h * 0.41;
      this.bgImage.setPosition(centerX, centerY).setDisplaySize(drawW, drawH);
      this.mapRect = {
        x: centerX - drawW * 0.5,
        y: centerY - drawH * 0.5,
        w: drawW,
        h: drawH
      };
      this.vignetteOverlay.clear();
      this.vignetteOverlay.fillStyle(1116934, 0.24);
      this.vignetteOverlay.fillRect(0, 0, w, 58);
      this.vignetteOverlay.fillStyle(1116934, 0.22);
      this.vignetteOverlay.fillRect(0, h - 108, w, 108);
      const nodeScale = import_phaser.default.Math.Clamp(Math.min(w / 1280, h / 720), 0.54, 0.96);
      const state = this.getState();
      for (const id of POWER_ORDER) {
        const node = this.nodes[id];
        if (!node) continue;
        const pos = this.getPowerScreenPos(state.powers[id]);
        node.container.setPosition(pos.x, pos.y).setScale(nodeScale);
      }
    }
    getPowerScreenPos(p) {
      return {
        x: this.mapRect.x + p.nx * this.mapRect.w,
        y: this.mapRect.y + p.ny * this.mapRect.h
      };
    }
    syncFromState(state, animate) {
      for (const id of POWER_ORDER) {
        const p = state.powers[id];
        const node = this.nodes[id];
        if (!node) continue;
        const isSelected = state.selectedPower === id;
        node.halo.setVisible(isSelected);
        node.statusRing.setStrokeStyle(4, LEVEL_COLORS[p.level], 0.95);
        node.targetAngle = LEVEL_ANGLES_DEG[p.level];
        if (!animate) {
          node.currentAngle = node.targetAngle;
          node.needle.setAngle(node.currentAngle);
        }
        node.waxSeal.setVisible(p.coolingOffTurns > 0);
        node.treatyCrest.setVisible(p.deterrenceSigned);
        const levelColorHex = p.level === 0 ? "#9ed49e" : p.level === 1 ? "#f2c36b" : p.level === 2 ? "#ff934f" : "#ff6b6b";
        const extraTag = p.deterrenceSigned ? " \u2022 TREATY" : p.coolingOffTurns > 0 ? ` \u2022 SEAL ${p.coolingOffTurns}D` : p.level === 2 ? " \u2022 RAIL!" : "";
        node.levelText.setText(`${MOBILIZATION_LABELS[p.level]}${extraTag}`).setColor(levelColorHex);
        node.warnBadge.setVisible(p.primedNextTurn && state.summitFreezeTurns === 0);
        node.namePlateBg.setStrokeStyle(
          isSelected ? 2.5 : 1.5,
          isSelected ? 16110202 : 12094282,
          isSelected ? 1 : 0.8
        );
      }
    }
    update(_time, delta) {
      if (!this.ready) return;
      const dt = Math.min(delta / 1e3, 0.05);
      this.elapsed += dt;
      const state = this.getState();
      for (const id of POWER_ORDER) {
        const node = this.nodes[id];
        if (!node) continue;
        const diff = node.targetAngle - node.currentAngle;
        if (Math.abs(diff) > 0.1) {
          node.currentAngle += diff * Math.min(1, dt * 11);
          node.needle.setAngle(node.currentAngle);
        }
        if (node.halo.visible) {
          const pulse = 1 + Math.sin(this.elapsed * 4.5) * 0.055;
          node.halo.setScale(pulse);
        }
        if (node.warnBadge.visible) {
          node.warnBadge.setAlpha(0.72 + Math.sin(this.elapsed * 7) * 0.28);
        }
      }
      this.drawBrassWires(state);
      this.drawDustMotes(dt);
    }
    drawBrassWires(state) {
      this.wireGraphics.clear();
      this.sparkGraphics.clear();
      const frozen = state.summitFreezeTurns > 0;
      for (const edge of state.treaties) {
        const a = state.powers[edge.from];
        const b = state.powers[edge.to];
        const pa = this.getPowerScreenPos(a);
        const pb = this.getPowerScreenPos(b);
        const bothPeacefulTreaty = a.deterrenceSigned || b.deterrenceSigned;
        let color = 13146693;
        let alpha = 0.78;
        let width = 3.2;
        if (bothPeacefulTreaty) {
          color = 7252107;
          alpha = 0.45;
          width = 2.2;
        } else if (frozen) {
          color = 8173772;
          alpha = 0.72;
          width = 3;
        } else if (edge.firedLastTurn) {
          color = 16726831;
          alpha = 0.98;
          width = 4.6;
        } else if (edge.primed) {
          color = 16745523;
          alpha = 0.95;
          width = 4.2;
        } else if (edge.kind === "flashpoint") {
          color = 12075572;
          alpha = 0.82;
          width = 3.4;
        } else if (edge.kind === "secret" && !edge.revealed) {
          color = 10257239;
          alpha = 0.48;
          width = 2.2;
        }
        this.wireGraphics.lineStyle(width + 2.4, 1445642, 0.45);
        this.drawEdgePath(this.wireGraphics, pa, pb, edge.kind === "secret" && !edge.revealed);
        this.wireGraphics.lineStyle(width, color, alpha);
        this.drawEdgePath(this.wireGraphics, pa, pb, edge.kind === "secret" && !edge.revealed);
        if ((edge.primed || edge.firedLastTurn) && !frozen && !bothPeacefulTreaty) {
          const sparkCount = 3;
          const forward = a.level >= b.level;
          for (let i = 0; i < sparkCount; i++) {
            let t = (this.elapsed * 0.75 + i / sparkCount) % 1;
            if (!forward) t = 1 - t;
            const sx = import_phaser.default.Math.Linear(pa.x, pb.x, t);
            const sy = import_phaser.default.Math.Linear(pa.y, pb.y, t);
            this.sparkGraphics.fillStyle(16770979, 0.95);
            this.sparkGraphics.fillCircle(sx, sy, 4.4);
            this.sparkGraphics.fillStyle(edge.firedLastTurn ? 16726057 : 16747563, 0.45);
            this.sparkGraphics.fillCircle(sx, sy, 9.5);
          }
        } else if (edge.revealed && !bothPeacefulTreaty) {
          const t = (this.elapsed * 0.22 + edge.id.length % 5 * 0.2) % 1;
          const sx = import_phaser.default.Math.Linear(pa.x, pb.x, t);
          const sy = import_phaser.default.Math.Linear(pa.y, pb.y, t);
          this.sparkGraphics.fillStyle(frozen ? 11134197 : 15913086, 0.5);
          this.sparkGraphics.fillCircle(sx, sy, 2.6);
        }
      }
    }
    drawEdgePath(g, a, b, dashed) {
      if (!dashed) {
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
        return;
      }
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const dashLen = 10;
      const gapLen = 8;
      const steps = Math.floor(dist / (dashLen + gapLen));
      for (let i = 0; i <= steps; i++) {
        const t0 = i * (dashLen + gapLen) / Math.max(1, dist);
        const t1 = Math.min(1, (i * (dashLen + gapLen) + dashLen) / Math.max(1, dist));
        if (t0 >= 1) break;
        g.beginPath();
        g.moveTo(a.x + dx * t0, a.y + dy * t0);
        g.lineTo(a.x + dx * t1, a.y + dy * t1);
        g.strokePath();
      }
    }
    drawDustMotes(dt) {
      const w = this.scale.width || 1280;
      const h = this.scale.height || 720;
      this.moteGraphics.clear();
      for (const m of this.motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -0.02) {
          m.y = 1.02;
          m.x = Math.random();
        }
        if (m.x < -0.02) m.x = 1.02;
        if (m.x > 1.02) m.x = -0.02;
        this.moteGraphics.fillStyle(16112797, m.alpha);
        this.moteGraphics.fillCircle(m.x * w, m.y * h, m.r);
      }
    }
  };

  // src/sim/engine.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function nextRand(state) {
    let t = state.rngState += 1831565813;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  function pushNotice(state, notice, setAsCurrent = true) {
    const full = {
      id: state.nextNoticeId++,
      day: state.day,
      dateLabel: state.dateLabel,
      ...notice
    };
    state.history.unshift(full);
    if (state.history.length > 24) state.history.pop();
    if (setAsCurrent) {
      state.currentDispatch = full;
    }
    return full;
  }
  function computeScore(state) {
    const peaceDaysBonus = (state.day - 1) * 45;
    const deterrenceBonus = state.deterrenceCount * 350;
    const prestigeBonus = Math.round(state.prestige * 4);
    const stabilityBonus = Math.round(state.stability * 3);
    const lowTensionBonus = Math.round((100 - state.tension) * 5);
    const victoryBonus = state.outcome === "victory_deterrence" ? 1200 : state.outcome === "victory_peace" ? 900 : 0;
    return Math.max(
      0,
      peaceDaysBonus + deterrenceBonus + prestigeBonus + stabilityBonus + lowTensionBonus + victoryBonus
    );
  }
  function recomputePrimedChains(state) {
    for (const id of POWER_ORDER) {
      const p = state.powers[id];
      p.primedNextTurn = false;
      p.primedBy = [];
    }
    for (const edge of state.treaties) {
      edge.primed = false;
      if (state.summitFreezeTurns > 0) continue;
      const a = state.powers[edge.from];
      const b = state.powers[edge.to];
      if (a.level >= edge.triggerLevel && b.level < Math.min(3, a.level) && b.coolingOffTurns === 0 && !b.deterrenceSigned) {
        edge.primed = true;
        b.primedNextTurn = true;
        if (!b.primedBy.includes(a.id)) b.primedBy.push(a.id);
      }
      if (edge.bidirectional && b.level >= edge.triggerLevel && a.level < Math.min(3, b.level) && a.coolingOffTurns === 0 && !a.deterrenceSigned) {
        edge.primed = true;
        a.primedNextTurn = true;
        if (!a.primedBy.includes(b.id)) a.primedBy.push(b.id);
      }
    }
  }
  function createInitialState(seed = 19140628) {
    const powers = {};
    for (const cfg of INITIAL_POWERS) {
      powers[cfg.id] = {
        id: cfg.id,
        name: cfg.name,
        capital: cfg.capital,
        block: cfg.block,
        nx: cfg.nx,
        ny: cfg.ny,
        level: cfg.initialLevel,
        coolingOffTurns: 0,
        railTurns: 0,
        deterrenceSigned: false,
        defiedToday: false,
        primedNextTurn: false,
        primedBy: [],
        accentColor: cfg.accentColor,
        badgeHex: cfg.badgeHex
      };
    }
    const dateInfo = formatCrisisDate(1);
    const opening = SCHEDULED_CRISES[0];
    const initialDispatch = {
      id: 1,
      day: 1,
      dateLabel: dateInfo.dateLabel,
      tag: "INCOMING WIRE",
      cause: opening.cause,
      headline: opening.headline,
      body: opening.body,
      tone: "crisis"
    };
    const state = {
      screen: "title",
      outcome: null,
      outcomeTitle: "",
      outcomeSummary: "",
      day: 1,
      maxDays: 37,
      dateLabel: dateInfo.dateLabel,
      monthLabel: dateInfo.monthLabel,
      dayNumberLabel: dateInfo.dayNumberLabel,
      tension: 26,
      stability: 74,
      prestige: 65,
      ap: 3,
      maxAp: 3,
      nextTurnApMod: 0,
      summitFreezeTurns: 0,
      summitCooldown: 0,
      deterrenceCount: 0,
      deterrenceGoal: 4,
      score: 0,
      selectedPower: "austria",
      powers,
      treaties: INITIAL_TREATIES.map((t) => ({ ...t })),
      currentDispatch: initialDispatch,
      defianceBanner: null,
      history: [initialDispatch],
      rngState: seed,
      nextNoticeId: 2,
      usedEventIds: [opening.id],
      paused: false
    };
    recomputePrimedChains(state);
    state.score = computeScore(state);
    return state;
  }
  function checkEndConditions(state) {
    if (state.screen !== "playing") return;
    if (state.deterrenceCount >= state.deterrenceGoal) {
      state.screen = "gameover";
      state.outcome = "victory_deterrence";
      state.outcomeTitle = "PERMANENT DETERRENCE ACHIEVED";
      state.outcomeSummary = `By ${state.dateLabel}, you forged ${state.deterrenceCount} binding deterrence accords across Europe\u2019s rival blocs\u2014permanently snapping the alliance dominoes before the trains could roll.`;
      state.score = computeScore(state);
      return;
    }
    if (state.stability <= 0) {
      state.screen = "gameover";
      state.outcome = "defeat_collapse";
      state.outcomeTitle = "FOREIGN OFFICE OVERTHROWN";
      state.outcomeSummary = `On ${state.dateLabel}, domestic war-fever and sensational press outrage toppled the moderate cabinet. Hardliners seized the telegraph desk and ordered general mobilization.`;
      state.score = computeScore(state);
      return;
    }
    const fullWarPowers = POWER_ORDER.filter((id) => state.powers[id].level >= 3);
    const ententeAtWar = state.powers.russia.level >= 3 || state.powers.france.level >= 3 || state.powers.britain.level >= 3;
    const centralAtWar = state.powers.germany.level >= 3 || state.powers.austria.level >= 3;
    if (fullWarPowers.length >= 4 || state.tension >= 100 && fullWarPowers.length >= 3 || fullWarPowers.length >= 3 && ententeAtWar && centralAtWar && state.tension >= 88) {
      state.screen = "gameover";
      state.outcome = "defeat_war";
      state.outcomeTitle = "THE LAMPS GO OUT ACROSS EUROPE";
      state.outcomeSummary = `By ${state.dateLabel}, rigid railway timetables and interlocking treaties pulled ${fullWarPowers.length} powers into Full Mobilization. A regional Balkan crisis escalated into continent-wide war.`;
      state.score = computeScore(state);
      return;
    }
    if (state.day >= state.maxDays) {
      state.screen = "gameover";
      state.outcome = "victory_peace";
      state.outcomeTitle = "CRISIS DEFUSED \u2014 PEACE PRESERVED";
      state.outcomeSummary = `August 3, 1914 passes without continent-wide war! Through steady telegraph diplomacy, cooling-off seals, and emergency summits, you held the European concert together across all 37 days.`;
      state.score = computeScore(state);
    }
  }
  function triggerRivalDefiance(state, target) {
    target.defiedToday = true;
    const roll = nextRand(state);
    let kind;
    let headline;
    let body;
    if (roll < 0.28) {
      kind = "prestige_penalty";
      state.prestige = clamp(state.prestige - 10, 0, 100);
      headline = `${target.name} Rejects Foreign Office Wire`;
      body = `${target.capital} dismisses your appeal as meddling, costing -10 Diplomatic Prestige.`;
    } else if (roll < 0.56) {
      kind = "accelerated_mobilization";
      if (target.level < 3 && state.summitFreezeTurns === 0) {
        target.level = target.level + 1;
        if (target.level === 2) target.railTurns = 1;
      }
      state.tension = clamp(state.tension + 7, 0, 100);
      headline = `${target.name} Defies De-Escalation!`;
      body = `Hawkish ministers in ${target.capital} accelerate railway readiness to ${MOBILIZATION_LABELS[target.level]} (+7 Tension).`;
    } else if (roll < 0.8) {
      kind = "secret_backchannel";
      const hidden = state.treaties.find((t) => !t.revealed);
      if (hidden) {
        hidden.revealed = true;
        headline = `Secret Backchannel Leak: ${hidden.label}`;
        body = `${target.name} quietly invokes ${hidden.label}! The hidden brass wire is now exposed on the map.`;
      } else {
        state.tension = clamp(state.tension + 6, 0, 100);
        headline = `${target.name} Sends Secret Ally Appeal`;
        body = `${target.capital} dispatches coded pleas to its bloc partners (+6 Global Tension).`;
      }
    } else {
      kind = "severed_trade";
      state.stability = clamp(state.stability - 9, 0, 100);
      state.nextTurnApMod = Math.max(-1, state.nextTurnApMod - 1);
      headline = `${target.name} Severs Frontier Trade Links`;
      body = `Cross-border rail commerce halts in retaliation (-9 Public Stability, -1 AP tomorrow).`;
    }
    state.defianceBanner = pushNotice(
      state,
      {
        tag: "RIVAL DEFIANCE",
        cause: "ALLIANCES",
        headline,
        body,
        tone: "defiance"
      },
      false
    );
    return kind;
  }
  function actionCoolingOff(state, powerId) {
    if (state.screen !== "playing") {
      return { ok: false, sfx: "click", message: "Crisis not active." };
    }
    const p = state.powers[powerId];
    if (state.ap < 1) {
      return { ok: false, sfx: "click", message: "Not enough Diplomatic Capital (1 AP needed)." };
    }
    if (p.deterrenceSigned) {
      return { ok: false, sfx: "click", message: `${p.name} already has a permanent Deterrence Treaty.` };
    }
    if (p.coolingOffTurns >= 2) {
      return { ok: false, sfx: "click", message: `${p.name} already holds a fresh Cooling-Off Seal.` };
    }
    state.ap -= 1;
    p.coolingOffTurns = 2;
    state.tension = clamp(state.tension - 3, 0, 100);
    state.prestige = clamp(state.prestige + 2, 0, 100);
    state.defianceBanner = null;
    pushNotice(state, {
      tag: "COOLING-OFF SEAL",
      cause: "ALLIANCES",
      headline: `Cooling-Off Clause Stamped for ${p.name}`,
      body: `${p.capital} agrees to a 2-day telegraph pause. Incoming alliance dominoes and rail escalations are blocked.`,
      tone: "diplomacy"
    });
    recomputePrimedChains(state);
    state.score = computeScore(state);
    return { ok: true, sfx: "stamp", message: `Cooling-Off Seal applied to ${p.name}.` };
  }
  function actionDeescalate(state, powerId) {
    if (state.screen !== "playing") {
      return { ok: false, sfx: "click", message: "Crisis not active." };
    }
    const p = state.powers[powerId];
    if (state.ap < 2) {
      return { ok: false, sfx: "click", message: "Needs 2 AP to send a De-escalation Dispatch." };
    }
    if (p.level === 0) {
      return { ok: false, sfx: "click", message: `${p.name} is already at Peace (0).` };
    }
    if (p.level === 3 && state.summitFreezeTurns === 0) {
      return {
        ok: false,
        sfx: "click",
        message: `${p.name} is at Full War! Convene an Emergency Summit first to pull back.`
      };
    }
    state.ap -= 2;
    state.defianceBanner = null;
    const defianceChance = state.summitFreezeTurns > 0 || p.coolingOffTurns > 0 ? 0.04 : clamp((state.tension - 48) / 140, 0, 0.38);
    if (nextRand(state) < defianceChance) {
      const kind = triggerRivalDefiance(state, p);
      recomputePrimedChains(state);
      checkEndConditions(state);
      state.score = computeScore(state);
      return {
        ok: true,
        sfx: "alarm",
        message: `${p.name} defied the de-escalation wire!`,
        defiance: kind
      };
    }
    p.level = p.level - 1;
    p.railTurns = 0;
    state.tension = clamp(state.tension - 8, 0, 100);
    state.prestige = clamp(state.prestige + 4, 0, 100);
    pushNotice(state, {
      tag: "TELEGRAPH SENT",
      cause: "MILITARISM",
      headline: `${p.name} Steps Down to ${MOBILIZATION_LABELS[p.level]}`,
      body: `Direct cipher wires to ${p.capital} stand down frontline railway cadres (-8 Tension, +4 Prestige).`,
      tone: "diplomacy"
    });
    recomputePrimedChains(state);
    state.score = computeScore(state);
    return { ok: true, sfx: "telegraph", message: `${p.name} reduced to ${MOBILIZATION_LABELS[p.level]}.` };
  }
  function actionDeterrenceTreaty(state, powerId) {
    if (state.screen !== "playing") {
      return { ok: false, sfx: "click", message: "Crisis not active." };
    }
    const p = state.powers[powerId];
    if (state.ap < 3) {
      return { ok: false, sfx: "click", message: "Needs 3 AP to negotiate a Permanent Deterrence Treaty." };
    }
    if (p.deterrenceSigned) {
      return { ok: false, sfx: "click", message: `${p.name} has already signed a Deterrence Treaty.` };
    }
    if (p.level > 1) {
      return {
        ok: false,
        sfx: "click",
        message: `De-escalate ${p.name} to Alert (1) or Peace (0) before signing a treaty.`
      };
    }
    state.ap -= 3;
    p.deterrenceSigned = true;
    p.level = 0;
    p.railTurns = 0;
    p.coolingOffTurns = 0;
    state.deterrenceCount += 1;
    state.tension = clamp(state.tension - 12, 0, 100);
    state.prestige = clamp(state.prestige + 10, 0, 100);
    state.defianceBanner = null;
    pushNotice(state, {
      tag: "DETERRENCE TREATY",
      cause: "ALLIANCES",
      headline: `Permanent Deterrence Accord Signed with ${p.name}!`,
      body: `${p.capital} ratifies a binding arbitration pact (${state.deterrenceCount}/${state.deterrenceGoal} toward Diplomatic Victory).`,
      tone: "summit"
    });
    recomputePrimedChains(state);
    checkEndConditions(state);
    state.score = computeScore(state);
    return { ok: true, sfx: "summit", message: `Deterrence Treaty signed with ${p.name}!` };
  }
  function actionEmergencySummit(state) {
    if (state.screen !== "playing") {
      return { ok: false, sfx: "click", message: "Crisis not active." };
    }
    if (state.ap < 2) {
      return { ok: false, sfx: "click", message: "Needs 2 AP to convene an Emergency Summit." };
    }
    if (state.summitFreezeTurns > 0) {
      return { ok: false, sfx: "click", message: "An Emergency Summit freeze is already active." };
    }
    if (state.summitCooldown > 0) {
      return {
        ok: false,
        sfx: "click",
        message: `Arbitration delegations need ${state.summitCooldown} more day(s) to reconvene.`
      };
    }
    state.ap -= 2;
    state.summitFreezeTurns = 1;
    state.summitCooldown = 3;
    state.tension = clamp(state.tension - 7, 0, 100);
    state.prestige = clamp(state.prestige + 5, 0, 100);
    state.defianceBanner = null;
    pushNotice(state, {
      tag: "EMERGENCY SUMMIT",
      cause: "ALLIANCES",
      headline: "European Arbitration Summit Freezes All Troops",
      body: "Envoys convene under neutral mediation. All troop movements, rail timetables, and alliance dominoes are frozen for 1 full turn.",
      tone: "summit"
    });
    recomputePrimedChains(state);
    state.score = computeScore(state);
    return { ok: true, sfx: "summit", message: "Emergency Summit convened \u2014 all movements frozen for 1 turn!" };
  }
  function actionRailwayOrder(state, powerId) {
    if (state.screen !== "playing") {
      return { ok: false, sfx: "click", message: "Crisis not active." };
    }
    const p = state.powers[powerId];
    if (state.ap < 1) {
      return { ok: false, sfx: "click", message: "Needs 1 AP for Railway Orders." };
    }
    state.defianceBanner = null;
    if (p.level === 2) {
      state.ap -= 1;
      p.railTurns = 0;
      p.coolingOffTurns = Math.max(p.coolingOffTurns, 1);
      state.stability = clamp(state.stability - 4, 0, 100);
      pushNotice(state, {
        tag: "RAILWAY ORDER",
        cause: "MILITARISM",
        headline: `${p.name} Troop Trains Held at Marshaling Yards`,
        body: `You override fixed rail timetables in ${p.capital}, pausing automatic Full War escalation for 1 day (-4 Public Stability).`,
        tone: "diplomacy"
      });
      recomputePrimedChains(state);
      state.score = computeScore(state);
      return { ok: true, sfx: "dialClunk", message: `${p.name} rail timetable paused.` };
    }
    if (p.level < 2 && !p.deterrenceSigned) {
      state.ap -= 1;
      p.level = p.level + 1;
      if (p.level === 2) p.railTurns = 1;
      state.prestige = clamp(state.prestige + 7, 0, 100);
      state.stability = clamp(state.stability + 8, 0, 100);
      state.tension = clamp(state.tension + 6, 0, 100);
      pushNotice(state, {
        tag: "RAILWAY MOBILIZATION",
        cause: "MILITARISM",
        headline: `Rail Readiness Ordered in ${p.name} (${MOBILIZATION_LABELS[p.level]})`,
        body: `Military brass and hawkish papers applaud the show of resolve (+8 Stability, +7 Prestige), but alliance wires tighten (+6 Tension).`,
        tone: "crisis"
      });
      recomputePrimedChains(state);
      checkEndConditions(state);
      state.score = computeScore(state);
      return {
        ok: true,
        sfx: "dialClunk",
        message: `${p.name} moved to ${MOBILIZATION_LABELS[p.level]}.`,
        escalatedPowers: [powerId]
      };
    }
    return { ok: false, sfx: "click", message: `No railway order available for ${p.name} right now.` };
  }
  function actionPublicPressure(state, mode) {
    if (state.screen !== "playing") {
      return { ok: false, sfx: "click", message: "Crisis not active." };
    }
    const cost = mode === "reshuffle" ? 2 : 1;
    if (state.ap < cost) {
      return { ok: false, sfx: "click", message: `Needs ${cost} AP for this domestic action.` };
    }
    state.ap -= cost;
    state.defianceBanner = null;
    if (mode === "censor") {
      state.stability = clamp(state.stability + 14, 0, 100);
      state.prestige = clamp(state.prestige - 4, 0, 100);
      state.tension = clamp(state.tension - 3, 0, 100);
      pushNotice(state, {
        tag: "PRESS CENSORSHIP",
        cause: "NATIONALISM",
        headline: "Sensationalist War Editions Suppressed",
        body: "Emergency press notices pull incendiary headlines off newsstands (+14 Public Stability, -3 Tension, -4 Prestige).",
        tone: "diplomacy"
      });
      state.score = computeScore(state);
      return { ok: true, sfx: "stamp", message: "Sensational press censored (+14 Stability)." };
    }
    if (mode === "appease") {
      state.stability = clamp(state.stability + 12, 0, 100);
      const candidate = POWER_ORDER.find(
        (id) => state.powers[id].level === 0 && !state.powers[id].deterrenceSigned
      );
      if (candidate) {
        state.powers[candidate].level = 1;
      }
      state.tension = clamp(state.tension + 4, 0, 100);
      pushNotice(state, {
        tag: "GENERALS APPEASED",
        cause: "MILITARISM",
        headline: "Limited Frontier Drills Granted to General Staff",
        body: candidate ? `Military commanders accept modest border deployments in ${state.powers[candidate].name} (+12 Stability, ${state.powers[candidate].name} -> Alert).` : "Commanders accept limited reserve inspections (+12 Stability, +4 Tension).",
        tone: "crisis"
      });
      recomputePrimedChains(state);
      state.score = computeScore(state);
      return { ok: true, sfx: "dialClunk", message: "Generals appeased (+12 Stability)." };
    }
    state.stability = clamp(state.stability + 18, 0, 100);
    state.tension = clamp(state.tension - 9, 0, 100);
    state.nextTurnApMod = Math.min(1, state.nextTurnApMod + 1);
    pushNotice(state, {
      tag: "CABINET RESHUFFLE",
      cause: "ALLIANCES",
      headline: "Moderate Diplomats Appointed to Foreign Office",
      body: "Veteran peacemakers take key chairs (+18 Stability, -9 Tension, +1 Bonus AP tomorrow).",
      tone: "summit"
    });
    state.score = computeScore(state);
    return { ok: true, sfx: "stamp", message: "Cabinet reshuffled (+18 Stability, +1 AP tomorrow)." };
  }
  function advanceDay(state) {
    if (state.screen !== "playing") {
      return { ok: false, sfx: "click", message: "Crisis not active." };
    }
    state.defianceBanner = null;
    for (const t of state.treaties) t.firedLastTurn = false;
    for (const id of POWER_ORDER) state.powers[id].defiedToday = false;
    const escalatedPowers = [];
    const firedTreaties = [];
    const wasFrozen = state.summitFreezeTurns > 0;
    if (!wasFrozen) {
      const levelSnapshot = {
        britain: state.powers.britain.level,
        france: state.powers.france.level,
        germany: state.powers.germany.level,
        austria: state.powers.austria.level,
        serbia: state.powers.serbia.level,
        russia: state.powers.russia.level
      };
      const pendingBump = /* @__PURE__ */ new Set();
      for (const edge of state.treaties) {
        const aLevel = levelSnapshot[edge.from];
        const bLevel = levelSnapshot[edge.to];
        const a = state.powers[edge.from];
        const b = state.powers[edge.to];
        if (aLevel >= edge.triggerLevel && bLevel < Math.min(3, aLevel) && b.coolingOffTurns === 0 && !b.deterrenceSigned) {
          edge.revealed = true;
          edge.firedLastTurn = true;
          firedTreaties.push(edge.id);
          pendingBump.add(b.id);
        }
        if (edge.bidirectional && bLevel >= edge.triggerLevel && aLevel < Math.min(3, bLevel) && a.coolingOffTurns === 0 && !a.deterrenceSigned) {
          edge.revealed = true;
          edge.firedLastTurn = true;
          firedTreaties.push(edge.id);
          pendingBump.add(a.id);
        }
      }
      for (const id of POWER_ORDER) {
        const p = state.powers[id];
        if (p.level === 2 && p.coolingOffTurns === 0 && !p.deterrenceSigned) {
          p.railTurns += 1;
          if (p.railTurns >= 2) {
            pendingBump.add(id);
          }
        } else if (p.level < 2) {
          p.railTurns = 0;
        }
      }
      for (const id of pendingBump) {
        const p = state.powers[id];
        if (p.level < 3) {
          p.level = p.level + 1;
          if (p.level === 2) p.railTurns = 1;
          escalatedPowers.push(id);
        }
      }
      if (escalatedPowers.length > 0) {
        state.tension = clamp(state.tension + escalatedPowers.length * 7, 0, 100);
        state.stability = clamp(state.stability - escalatedPowers.length * 3, 0, 100);
      }
    } else {
      state.summitFreezeTurns = Math.max(0, state.summitFreezeTurns - 1);
    }
    if (state.summitCooldown > 0) state.summitCooldown -= 1;
    for (const id of POWER_ORDER) {
      if (state.powers[id].coolingOffTurns > 0) {
        state.powers[id].coolingOffTurns -= 1;
      }
    }
    state.day += 1;
    const dateInfo = formatCrisisDate(state.day);
    state.dateLabel = dateInfo.dateLabel;
    state.monthLabel = dateInfo.monthLabel;
    state.dayNumberLabel = dateInfo.dayNumberLabel;
    const baseAp = state.prestige >= 75 ? 4 : 3;
    state.maxAp = clamp(baseAp + state.nextTurnApMod, 2, 5);
    state.ap = state.maxAp;
    state.nextTurnApMod = 0;
    const highPowers = POWER_ORDER.filter((id) => state.powers[id].level >= 2).length;
    if (highPowers === 0) {
      state.tension = clamp(state.tension - 3, 0, 100);
    } else if (!wasFrozen) {
      state.tension = clamp(state.tension + highPowers * 2, 0, 100);
    }
    const scheduled = SCHEDULED_CRISES.find((e) => e.day === state.day);
    let event = scheduled;
    if (!event && state.day % 2 === 0 && !wasFrozen) {
      const unused = DYNAMIC_CRISES.filter((e) => !state.usedEventIds.includes(e.id));
      const pool = unused.length > 0 ? unused : DYNAMIC_CRISES;
      event = pool[Math.floor(nextRand(state) * pool.length)];
    }
    if (escalatedPowers.length > 0) {
      const names = escalatedPowers.map((id) => state.powers[id].name).join(", ");
      pushNotice(state, {
        tag: "ALLIANCE DOMINO",
        cause: "ALLIANCES",
        headline: `Chain Reaction! ${names} Escalated`,
        body: `Interlocking treaty wires and fixed railway timetables pulled ${names} higher on the mobilization dial!`,
        tone: "chain"
      });
    }
    if (event) {
      if (!state.usedEventIds.includes(event.id)) {
        state.usedEventIds.push(event.id);
      }
      const target = state.powers[event.targetPower];
      if (event.revealTreatyId) {
        const tr = state.treaties.find((t) => t.id === event.revealTreatyId);
        if (tr) tr.revealed = true;
      }
      state.tension = clamp(state.tension + event.tensionDelta, 0, 100);
      state.stability = clamp(state.stability + event.stabilityDelta, 0, 100);
      if (event.dialDelta > 0 && !wasFrozen && target.coolingOffTurns === 0 && !target.deterrenceSigned && target.level < 3) {
        target.level = clamp(target.level + event.dialDelta, 0, 3);
        if (target.level === 2) target.railTurns = 1;
        if (!escalatedPowers.includes(target.id)) escalatedPowers.push(target.id);
      }
      pushNotice(state, {
        tag: "INCOMING WIRE",
        cause: event.cause,
        headline: event.headline,
        body: event.body,
        tone: "crisis"
      });
    } else if (escalatedPowers.length === 0) {
      pushNotice(state, {
        tag: wasFrozen ? "SUMMIT PAUSE" : "MORNING WIRE",
        cause: "ALLIANCES",
        headline: wasFrozen ? "Arbitration Pause Holds Across All Fronts" : "Telegraph Lines Quiet \u2014 Diplomats Confer",
        body: wasFrozen ? "No troop trains departed overnight under the Emergency Summit freeze. Use today to stamp cooling-off seals or de-escalate." : "Chancelleries exchange cautious notes across Europe. Watch glowing brass wires for primed alliance chains.",
        tone: wasFrozen ? "summit" : "diplomacy"
      });
    }
    recomputePrimedChains(state);
    checkEndConditions(state);
    state.score = computeScore(state);
    return {
      ok: true,
      sfx: escalatedPowers.length > 0 ? "alarm" : "pageTurn",
      message: `Advanced to ${state.dateLabel}.`,
      escalatedPowers,
      firedTreaties
    };
  }

  // src/ui/HudController.ts
  var HudController = class {
    callbacks;
    legendOpen = false;
    toastTimer = null;
    // Cached DOM references
    titleOverlay;
    startBtn;
    hudRoot;
    dayCounter;
    tensionBar;
    tensionVal;
    stabilityBar;
    stabilityVal;
    prestigeVal;
    apPips;
    treatiesVal;
    muteBtn;
    legendBtn;
    calMonth;
    calNum;
    calDay;
    calFreezeBadge;
    dispatchTag;
    dispatchCause;
    dispatchHeadline;
    dispatchBody;
    defianceStrip;
    powerTabs;
    selectedTitle;
    selectedStatus;
    selectedHint;
    btnCooling;
    btnDeescalate;
    btnDeterrence;
    btnRail;
    btnSummit;
    btnCensor;
    btnAppease;
    btnReshuffle;
    btnAdvance;
    legendModal;
    legendClose;
    gameoverModal;
    gameoverStamp;
    gameoverTitle;
    gameoverSummary;
    gameoverStats;
    restartBtn;
    toastEl;
    constructor(bus, callbacks) {
      this.callbacks = callbacks;
      this.titleOverlay = document.getElementById("title-overlay");
      this.startBtn = document.getElementById("btn-start");
      this.hudRoot = document.getElementById("hud-root");
      this.dayCounter = document.getElementById("hud-day");
      this.tensionBar = document.getElementById("hud-tension-bar");
      this.tensionVal = document.getElementById("hud-tension-val");
      this.stabilityBar = document.getElementById("hud-stability-bar");
      this.stabilityVal = document.getElementById("hud-stability-val");
      this.prestigeVal = document.getElementById("hud-prestige-val");
      this.apPips = document.getElementById("hud-ap-pips");
      this.treatiesVal = document.getElementById("hud-treaties-val");
      this.muteBtn = document.getElementById("btn-mute");
      this.legendBtn = document.getElementById("btn-legend");
      this.calMonth = document.getElementById("cal-month");
      this.calNum = document.getElementById("cal-num");
      this.calDay = document.getElementById("cal-day");
      this.calFreezeBadge = document.getElementById("cal-freeze");
      this.dispatchTag = document.getElementById("dispatch-tag");
      this.dispatchCause = document.getElementById("dispatch-cause");
      this.dispatchHeadline = document.getElementById("dispatch-headline");
      this.dispatchBody = document.getElementById("dispatch-body");
      this.defianceStrip = document.getElementById("defiance-strip");
      this.powerTabs = document.getElementById("power-tabs");
      this.selectedTitle = document.getElementById("selected-power-title");
      this.selectedStatus = document.getElementById("selected-power-status");
      this.selectedHint = document.getElementById("selected-power-hint");
      this.btnCooling = document.getElementById("act-cooling");
      this.btnDeescalate = document.getElementById("act-deescalate");
      this.btnDeterrence = document.getElementById("act-deterrence");
      this.btnRail = document.getElementById("act-rail");
      this.btnSummit = document.getElementById("act-summit");
      this.btnCensor = document.getElementById("act-censor");
      this.btnAppease = document.getElementById("act-appease");
      this.btnReshuffle = document.getElementById("act-reshuffle");
      this.btnAdvance = document.getElementById("btn-advance");
      this.legendModal = document.getElementById("legend-modal");
      this.legendClose = document.getElementById("btn-legend-close");
      this.gameoverModal = document.getElementById("gameover-modal");
      this.gameoverStamp = document.getElementById("gameover-stamp");
      this.gameoverTitle = document.getElementById("gameover-title");
      this.gameoverSummary = document.getElementById("gameover-summary");
      this.gameoverStats = document.getElementById("gameover-stats");
      this.restartBtn = document.getElementById("btn-restart");
      this.toastEl = document.getElementById("telegraph-toast");
      this.bindEvents(bus);
    }
    bindEvents(bus) {
      this.startBtn.addEventListener("click", () => this.callbacks.onStart());
      this.restartBtn.addEventListener("click", () => this.callbacks.onRestart());
      this.btnCooling.addEventListener("click", () => this.callbacks.onCoolingOff());
      this.btnDeescalate.addEventListener("click", () => this.callbacks.onDeescalate());
      this.btnDeterrence.addEventListener("click", () => this.callbacks.onDeterrence());
      this.btnRail.addEventListener("click", () => this.callbacks.onRailwayOrder());
      this.btnSummit.addEventListener("click", () => this.callbacks.onEmergencySummit());
      this.btnCensor.addEventListener("click", () => this.callbacks.onPublicPressure("censor"));
      this.btnAppease.addEventListener("click", () => this.callbacks.onPublicPressure("appease"));
      this.btnReshuffle.addEventListener("click", () => this.callbacks.onPublicPressure("reshuffle"));
      this.btnAdvance.addEventListener("click", () => this.callbacks.onAdvanceDay());
      this.muteBtn.addEventListener("click", () => {
        const muted = this.callbacks.onToggleMute();
        this.muteBtn.textContent = muted ? "AUDIO: OFF" : "AUDIO: ON";
        this.muteBtn.setAttribute("aria-pressed", String(muted));
      });
      this.legendBtn.addEventListener("click", () => this.toggleLegend());
      this.legendClose.addEventListener("click", () => this.toggleLegend(false));
      this.legendModal.addEventListener("click", (e) => {
        if (e.target === this.legendModal) this.toggleLegend(false);
      });
      bus.on("toast", (msg) => this.showToast(msg));
    }
    setSceneReady(ready) {
      this.startBtn.disabled = !ready;
      if (ready) {
        this.startBtn.textContent = "OPEN TELEGRAPH DESK";
      }
    }
    toggleLegend(force) {
      this.legendOpen = force !== void 0 ? force : !this.legendOpen;
      this.legendModal.classList.toggle("hidden", !this.legendOpen);
    }
    showToast(message) {
      this.toastEl.textContent = message;
      this.toastEl.classList.add("visible");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastEl.classList.remove("visible");
      }, 2400);
    }
    render(state) {
      const isTitle = state.screen === "title";
      const isGameOver = state.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudRoot.classList.toggle("hidden", isTitle);
      this.gameoverModal.classList.toggle("hidden", !isGameOver);
      this.dayCounter.textContent = `DAY ${state.day} / ${state.maxDays}`;
      this.tensionVal.textContent = `${state.tension}%`;
      this.tensionBar.style.width = `${state.tension}%`;
      this.tensionBar.dataset.danger = state.tension >= 75 ? "high" : state.tension >= 45 ? "med" : "low";
      this.stabilityVal.textContent = `${state.stability}%`;
      this.stabilityBar.style.width = `${state.stability}%`;
      this.stabilityBar.dataset.danger = state.stability <= 25 ? "high" : state.stability <= 50 ? "med" : "low";
      this.prestigeVal.textContent = String(state.prestige);
      this.treatiesVal.textContent = `${state.deterrenceCount}/${state.deterrenceGoal}`;
      let pipsHtml = "";
      for (let i = 0; i < state.maxAp; i++) {
        pipsHtml += `<span class="ap-pip ${i < state.ap ? "filled" : ""}"></span>`;
      }
      this.apPips.innerHTML = pipsHtml;
      this.calMonth.textContent = state.monthLabel;
      this.calNum.textContent = state.dayNumberLabel;
      this.calDay.textContent = `DAY ${state.day} OF ${state.maxDays}`;
      this.calFreezeBadge.classList.toggle("hidden", state.summitFreezeTurns === 0);
      const d = state.currentDispatch;
      this.dispatchTag.textContent = d.tag;
      this.dispatchTag.dataset.tone = d.tone;
      if (d.cause) {
        this.dispatchCause.textContent = d.cause;
        this.dispatchCause.classList.remove("hidden");
      } else {
        this.dispatchCause.classList.add("hidden");
      }
      this.dispatchHeadline.textContent = d.headline;
      this.dispatchBody.textContent = d.body;
      if (state.defianceBanner) {
        this.defianceStrip.textContent = `DEFIANCE: ${state.defianceBanner.headline} \u2014 ${state.defianceBanner.body}`;
        this.defianceStrip.classList.remove("hidden");
      } else {
        this.defianceStrip.classList.add("hidden");
      }
      if (this.powerTabs.children.length === 0) {
        for (const id of POWER_ORDER) {
          const p = state.powers[id];
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "power-tab";
          btn.dataset.power = id;
          btn.addEventListener("click", () => this.callbacks.onSelectPower(id));
          this.powerTabs.appendChild(btn);
        }
      }
      Array.from(this.powerTabs.children).forEach((el) => {
        const btn = el;
        const id = btn.dataset.power;
        const p = state.powers[id];
        const active = state.selectedPower === id;
        btn.classList.toggle("active", active);
        btn.classList.toggle("primed", p.primedNextTurn && state.summitFreezeTurns === 0);
        btn.classList.toggle("war", p.level >= 3);
        const shortName = p.id === "austria" ? "Austria" : p.name;
        btn.innerHTML = `<span class="pt-name">${shortName}</span><span class="pt-lvl lvl-${p.level}">${p.level}</span>`;
      });
      const sp = state.powers[state.selectedPower];
      this.selectedTitle.textContent = `${sp.name} (${sp.capital})`;
      this.selectedStatus.textContent = `DIAL ${sp.level}: ${MOBILIZATION_LABELS[sp.level]}`;
      this.selectedStatus.className = `status-pill lvl-${sp.level}`;
      if (sp.deterrenceSigned) {
        this.selectedHint.textContent = "Permanent Deterrence Treaty ratified \u2014 locked out of war dominoes.";
      } else if (sp.primedNextTurn && state.summitFreezeTurns === 0) {
        const sources = sp.primedBy.map((id) => state.powers[id].name).join(", ");
        this.selectedHint.textContent = `WARNING: Allied wire from ${sources} will escalate ${sp.name} tomorrow unless sealed!`;
      } else if (sp.level === 2) {
        this.selectedHint.textContent = sp.coolingOffTurns > 0 ? `Cooling-Off Seal active (${sp.coolingOffTurns}d). Rail timetable paused.` : "Fixed rail timetable active! Halt rails or de-escalate before Full War.";
      } else if (sp.coolingOffTurns > 0) {
        this.selectedHint.textContent = `Cooling-Off Wax Seal active for ${sp.coolingOffTurns} more day(s).`;
      } else {
        this.selectedHint.textContent = "Select a telegraph action or advance the calendar day.";
      }
      this.btnCooling.disabled = state.ap < 1 || sp.deterrenceSigned || sp.coolingOffTurns >= 2;
      this.btnDeescalate.disabled = state.ap < 2 || sp.level === 0 || sp.level === 3 && state.summitFreezeTurns === 0;
      this.btnDeterrence.disabled = state.ap < 3 || sp.deterrenceSigned || sp.level > 1;
      if (sp.level === 2) {
        this.btnRail.innerHTML = `<span>Halt Rail Schedule</span><small>1 AP \u2022 Pause War</small>`;
        this.btnRail.disabled = state.ap < 1;
      } else {
        this.btnRail.innerHTML = `<span>Show of Force</span><small>1 AP \u2022 +Stab / +Dial</small>`;
        this.btnRail.disabled = state.ap < 1 || sp.level >= 2 || sp.deterrenceSigned;
      }
      this.btnSummit.disabled = state.ap < 2 || state.summitFreezeTurns > 0 || state.summitCooldown > 0;
      this.btnSummit.innerHTML = state.summitFreezeTurns > 0 ? `<span>Summit Active</span><small>Troops Frozen</small>` : state.summitCooldown > 0 ? `<span>Emergency Summit</span><small>Wait ${state.summitCooldown}d</small>` : `<span>Emergency Summit</span><small>2 AP \u2022 Freeze 1d</small>`;
      this.btnCensor.disabled = state.ap < 1;
      this.btnAppease.disabled = state.ap < 1;
      this.btnReshuffle.disabled = state.ap < 2;
      this.btnAdvance.textContent = state.day >= state.maxDays - 1 ? "FINAL DAY ->" : `ADVANCE TO DAY ${state.day + 1} ->`;
      if (isGameOver) {
        const isWin = state.outcome === "victory_peace" || state.outcome === "victory_deterrence";
        this.gameoverStamp.textContent = isWin ? "PEACE PRESERVED" : "CRISIS LOST";
        this.gameoverStamp.dataset.win = String(isWin);
        this.gameoverTitle.textContent = state.outcomeTitle;
        this.gameoverSummary.textContent = state.outcomeSummary;
        this.gameoverStats.innerHTML = `
        <div><span>Date Reached</span><strong>${state.dateLabel} (Day ${state.day})</strong></div>
        <div><span>Deterrence Accords</span><strong>${state.deterrenceCount} / ${state.deterrenceGoal}</strong></div>
        <div><span>Global Tension</span><strong>${state.tension}%</strong></div>
        <div><span>Diplomatic Score</span><strong>${state.score}</strong></div>
      `;
      }
    }
  };

  // src/main.ts
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const bus = new eventemitter3_default();
    const audio = new AudioController();
    let state = createInitialState();
    const syncWindowHandle = () => {
      if (!window.game) return;
      const p = state.powers[state.selectedPower];
      window.game.state.screen = state.screen;
      window.game.state.score = state.score;
      window.game.state.lives = Math.max(0, Math.round(state.stability / 25));
      window.game.state.day = state.day;
      window.game.state.tension = state.tension;
      window.game.state.stability = state.stability;
      window.game.state.prestige = state.prestige;
      window.game.state.ap = state.ap;
      window.game.state.deterrenceCount = state.deterrenceCount;
      window.game.state.outcome = state.outcome;
      window.game.state.selectedPower = state.selectedPower;
      window.game.state.player = { x: p.nx, y: p.ny };
    };
    const applyFeedback = (fb, shakeOnEscalation = false) => {
      audio.play(fb.sfx);
      if (!fb.ok) {
        bus.emit("toast", fb.message);
        return;
      }
      const shouldShake = shakeOnEscalation && Boolean(fb.defiance || fb.escalatedPowers && fb.escalatedPowers.length > 0);
      hud.render(state);
      syncWindowHandle();
      bus.emit("state:changed", { shake: shouldShake });
      if (fb.defiance) {
        bus.emit("toast", fb.message);
      }
    };
    const startGame = () => {
      void audio.unlockAndStart();
      if (state.screen === "title") {
        state.screen = "playing";
        audio.play("stamp");
        hud.render(state);
        syncWindowHandle();
        bus.emit("state:changed", { shake: false });
      }
    };
    const restartGame = () => {
      void audio.unlockAndStart();
      state = createInitialState(19140628 + Math.floor(Math.random() * 1e3));
      state.screen = "playing";
      audio.play("pageTurn");
      hud.render(state);
      syncWindowHandle();
      bus.emit("state:changed", { shake: false });
    };
    const selectPower = (id) => {
      void audio.unlockAndStart();
      if (state.selectedPower === id) return;
      state.selectedPower = id;
      audio.play("click", { rate: 1.05 });
      hud.render(state);
      syncWindowHandle();
      bus.emit("state:changed", { shake: false });
    };
    const doAdvanceDay = () => {
      void audio.unlockAndStart();
      const fb = advanceDay(state);
      applyFeedback(fb, true);
    };
    const hud = new HudController(bus, {
      onStart: startGame,
      onRestart: restartGame,
      onSelectPower: selectPower,
      onCoolingOff: () => {
        void audio.unlockAndStart();
        applyFeedback(actionCoolingOff(state, state.selectedPower));
      },
      onDeescalate: () => {
        void audio.unlockAndStart();
        applyFeedback(actionDeescalate(state, state.selectedPower), true);
      },
      onDeterrence: () => {
        void audio.unlockAndStart();
        applyFeedback(actionDeterrenceTreaty(state, state.selectedPower));
      },
      onRailwayOrder: () => {
        void audio.unlockAndStart();
        applyFeedback(actionRailwayOrder(state, state.selectedPower), true);
      },
      onEmergencySummit: () => {
        void audio.unlockAndStart();
        applyFeedback(actionEmergencySummit(state));
      },
      onPublicPressure: (mode) => {
        void audio.unlockAndStart();
        applyFeedback(actionPublicPressure(state, mode));
      },
      onAdvanceDay: doAdvanceDay,
      onToggleMute: () => {
        void audio.unlockAndStart();
        return audio.toggleMute();
      }
    });
    bus.on("power:select", (id) => {
      if (state.screen === "playing") {
        selectPower(id);
      }
    });
    bus.on("scene:ready", () => {
      hud.setSceneReady(true);
      hud.render(state);
      syncWindowHandle();
    });
    window.addEventListener("keydown", (ev) => {
      if (ev.repeat) return;
      if (state.screen === "title") {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          startGame();
        }
        return;
      }
      if (state.screen === "gameover") {
        if (ev.key === "Enter" || ev.key === "r" || ev.key === "R") {
          ev.preventDefault();
          restartGame();
        }
        return;
      }
      if (ev.key === " " || ev.key === "Enter") {
        if (document.activeElement?.tagName !== "BUTTON") {
          ev.preventDefault();
          doAdvanceDay();
        }
      } else if (ev.key >= "1" && ev.key <= "6") {
        const idx = Number(ev.key) - 1;
        const pid = POWER_ORDER[idx];
        if (pid) selectPower(pid);
      } else if (ev.key === "m" || ev.key === "M") {
        audio.toggleMute();
      } else if (ev.key === "?" || ev.key === "h" || ev.key === "H") {
        hud.toggleLegend();
      } else if (ev.key === "Escape") {
        hud.toggleLegend(false);
      }
    });
    const container = document.getElementById("game-canvas-wrap");
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      backgroundColor: "#1a130d",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        roundPixels: false
      },
      scene: []
    });
    phaserGame.scene.add("MapScene", MapScene, true, {
      bus,
      getState: () => state
    });
    phaserGame.events.once("ready", () => {
      const canvas = phaserGame.canvas;
      if (canvas) {
        canvas.style.touchAction = "none";
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    window.game = {
      state: {
        screen: state.screen,
        score: state.score,
        lives: 3,
        day: state.day,
        tension: state.tension,
        stability: state.stability,
        prestige: state.prestige,
        ap: state.ap,
        deterrenceCount: state.deterrenceCount,
        outcome: state.outcome,
        selectedPower: state.selectedPower,
        player: { x: state.powers.austria.nx, y: state.powers.austria.ny }
      },
      sim(seconds) {
        const steps = Math.max(0, Math.floor(seconds / 2));
        for (let i = 0; i < steps && state.screen === "playing"; i++) {
          advanceDay(state);
        }
        hud.render(state);
        syncWindowHandle();
        bus.emit("state:changed", { shake: false });
      },
      pause() {
        state.paused = true;
        phaserGame.scene.pause("MapScene");
      },
      resume() {
        state.paused = false;
        phaserGame.scene.resume("MapScene");
      },
      startGame,
      restart: restartGame,
      selectPower,
      advanceDay: doAdvanceDay,
      getFullState: () => state
    };
    hud.render(state);
    syncWindowHandle();
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUlMU0dPWS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8vc2Z4LnRzIiwgIi4uL3NyYy9kYXRhL3NjZW5hcmlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL3NpbS9lbmdpbmUudHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBBdWRpb0NvbnRyb2xsZXIgfSBmcm9tICcuL2F1ZGlvL3NmeCc7XG5pbXBvcnQgeyBQT1dFUl9PUkRFUiB9IGZyb20gJy4vZGF0YS9zY2VuYXJpbyc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7XG4gIGFjdGlvbkNvb2xpbmdPZmYsXG4gIGFjdGlvbkRlZXNjYWxhdGUsXG4gIGFjdGlvbkRldGVycmVuY2VUcmVhdHksXG4gIGFjdGlvbkVtZXJnZW5jeVN1bW1pdCxcbiAgYWN0aW9uUHVibGljUHJlc3N1cmUsXG4gIGFjdGlvblJhaWx3YXlPcmRlcixcbiAgYWR2YW5jZURheSxcbiAgY3JlYXRlSW5pdGlhbFN0YXRlLFxuICB0eXBlIEFjdGlvbkZlZWRiYWNrLFxufSBmcm9tICcuL3NpbS9lbmdpbmUnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvSHVkQ29udHJvbGxlcic7XG5pbXBvcnQgdHlwZSB7IEdhbWVTdGF0ZSwgUG93ZXJJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBQcm9jZWVkIGlmIGZvbnRzIEFQSSBpcyB1bmF2YWlsYWJsZVxuICB9XG5cbiAgY29uc3QgYnVzID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpb0NvbnRyb2xsZXIoKTtcbiAgbGV0IHN0YXRlOiBHYW1lU3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcblxuICBjb25zdCBzeW5jV2luZG93SGFuZGxlID0gKCkgPT4ge1xuICAgIGlmICghd2luZG93LmdhbWUpIHJldHVybjtcbiAgICBjb25zdCBwID0gc3RhdGUucG93ZXJzW3N0YXRlLnNlbGVjdGVkUG93ZXJdO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnNjcmVlbiA9IHN0YXRlLnNjcmVlbjtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5zY29yZSA9IHN0YXRlLnNjb3JlO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmxpdmVzID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChzdGF0ZS5zdGFiaWxpdHkgLyAyNSkpO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmRheSA9IHN0YXRlLmRheTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS50ZW5zaW9uID0gc3RhdGUudGVuc2lvbjtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5zdGFiaWxpdHkgPSBzdGF0ZS5zdGFiaWxpdHk7XG4gICAgd2luZG93LmdhbWUuc3RhdGUucHJlc3RpZ2UgPSBzdGF0ZS5wcmVzdGlnZTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5hcCA9IHN0YXRlLmFwO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmRldGVycmVuY2VDb3VudCA9IHN0YXRlLmRldGVycmVuY2VDb3VudDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5vdXRjb21lID0gc3RhdGUub3V0Y29tZTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5zZWxlY3RlZFBvd2VyID0gc3RhdGUuc2VsZWN0ZWRQb3dlcjtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5wbGF5ZXIgPSB7IHg6IHAubngsIHk6IHAubnkgfTtcbiAgfTtcblxuICBjb25zdCBhcHBseUZlZWRiYWNrID0gKGZiOiBBY3Rpb25GZWVkYmFjaywgc2hha2VPbkVzY2FsYXRpb24gPSBmYWxzZSkgPT4ge1xuICAgIGF1ZGlvLnBsYXkoZmIuc2Z4KTtcbiAgICBpZiAoIWZiLm9rKSB7XG4gICAgICBidXMuZW1pdCgndG9hc3QnLCBmYi5tZXNzYWdlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2hvdWxkU2hha2UgPVxuICAgICAgc2hha2VPbkVzY2FsYXRpb24gJiZcbiAgICAgIEJvb2xlYW4oZmIuZGVmaWFuY2UgfHwgKGZiLmVzY2FsYXRlZFBvd2VycyAmJiBmYi5lc2NhbGF0ZWRQb3dlcnMubGVuZ3RoID4gMCkpO1xuICAgIGh1ZC5yZW5kZXIoc3RhdGUpO1xuICAgIHN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICBidXMuZW1pdCgnc3RhdGU6Y2hhbmdlZCcsIHsgc2hha2U6IHNob3VsZFNoYWtlIH0pO1xuICAgIGlmIChmYi5kZWZpYW5jZSkge1xuICAgICAgYnVzLmVtaXQoJ3RvYXN0JywgZmIubWVzc2FnZSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IHN0YXJ0R2FtZSA9ICgpID0+IHtcbiAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgYXVkaW8ucGxheSgnc3RhbXAnKTtcbiAgICAgIGh1ZC5yZW5kZXIoc3RhdGUpO1xuICAgICAgc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgICAgYnVzLmVtaXQoJ3N0YXRlOmNoYW5nZWQnLCB7IHNoYWtlOiBmYWxzZSB9KTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgcmVzdGFydEdhbWUgPSAoKSA9PiB7XG4gICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgIHN0YXRlID0gY3JlYXRlSW5pdGlhbFN0YXRlKDE5MTQwNjI4ICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMTAwMCkpO1xuICAgIHN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBhdWRpby5wbGF5KCdwYWdlVHVybicpO1xuICAgIGh1ZC5yZW5kZXIoc3RhdGUpO1xuICAgIHN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICBidXMuZW1pdCgnc3RhdGU6Y2hhbmdlZCcsIHsgc2hha2U6IGZhbHNlIH0pO1xuICB9O1xuXG4gIGNvbnN0IHNlbGVjdFBvd2VyID0gKGlkOiBQb3dlcklkKSA9PiB7XG4gICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgIGlmIChzdGF0ZS5zZWxlY3RlZFBvd2VyID09PSBpZCkgcmV0dXJuO1xuICAgIHN0YXRlLnNlbGVjdGVkUG93ZXIgPSBpZDtcbiAgICBhdWRpby5wbGF5KCdjbGljaycsIHsgcmF0ZTogMS4wNSB9KTtcbiAgICBodWQucmVuZGVyKHN0YXRlKTtcbiAgICBzeW5jV2luZG93SGFuZGxlKCk7XG4gICAgYnVzLmVtaXQoJ3N0YXRlOmNoYW5nZWQnLCB7IHNoYWtlOiBmYWxzZSB9KTtcbiAgfTtcblxuICBjb25zdCBkb0FkdmFuY2VEYXkgPSAoKSA9PiB7XG4gICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgIGNvbnN0IGZiID0gYWR2YW5jZURheShzdGF0ZSk7XG4gICAgYXBwbHlGZWVkYmFjayhmYiwgdHJ1ZSk7XG4gIH07XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoYnVzLCB7XG4gICAgb25TdGFydDogc3RhcnRHYW1lLFxuICAgIG9uUmVzdGFydDogcmVzdGFydEdhbWUsXG4gICAgb25TZWxlY3RQb3dlcjogc2VsZWN0UG93ZXIsXG4gICAgb25Db29saW5nT2ZmOiAoKSA9PiB7XG4gICAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICBhcHBseUZlZWRiYWNrKGFjdGlvbkNvb2xpbmdPZmYoc3RhdGUsIHN0YXRlLnNlbGVjdGVkUG93ZXIpKTtcbiAgICB9LFxuICAgIG9uRGVlc2NhbGF0ZTogKCkgPT4ge1xuICAgICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgYXBwbHlGZWVkYmFjayhhY3Rpb25EZWVzY2FsYXRlKHN0YXRlLCBzdGF0ZS5zZWxlY3RlZFBvd2VyKSwgdHJ1ZSk7XG4gICAgfSxcbiAgICBvbkRldGVycmVuY2U6ICgpID0+IHtcbiAgICAgIHZvaWQgYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIGFwcGx5RmVlZGJhY2soYWN0aW9uRGV0ZXJyZW5jZVRyZWF0eShzdGF0ZSwgc3RhdGUuc2VsZWN0ZWRQb3dlcikpO1xuICAgIH0sXG4gICAgb25SYWlsd2F5T3JkZXI6ICgpID0+IHtcbiAgICAgIHZvaWQgYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIGFwcGx5RmVlZGJhY2soYWN0aW9uUmFpbHdheU9yZGVyKHN0YXRlLCBzdGF0ZS5zZWxlY3RlZFBvd2VyKSwgdHJ1ZSk7XG4gICAgfSxcbiAgICBvbkVtZXJnZW5jeVN1bW1pdDogKCkgPT4ge1xuICAgICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgYXBwbHlGZWVkYmFjayhhY3Rpb25FbWVyZ2VuY3lTdW1taXQoc3RhdGUpKTtcbiAgICB9LFxuICAgIG9uUHVibGljUHJlc3N1cmU6IChtb2RlKSA9PiB7XG4gICAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICBhcHBseUZlZWRiYWNrKGFjdGlvblB1YmxpY1ByZXNzdXJlKHN0YXRlLCBtb2RlKSk7XG4gICAgfSxcbiAgICBvbkFkdmFuY2VEYXk6IGRvQWR2YW5jZURheSxcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgIHZvaWQgYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHJldHVybiBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgYnVzLm9uKCdwb3dlcjpzZWxlY3QnLCAoaWQ6IFBvd2VySWQpID0+IHtcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHNlbGVjdFBvd2VyKGlkKTtcbiAgICB9XG4gIH0pO1xuXG4gIGJ1cy5vbignc2NlbmU6cmVhZHknLCAoKSA9PiB7XG4gICAgaHVkLnNldFNjZW5lUmVhZHkodHJ1ZSk7XG4gICAgaHVkLnJlbmRlcihzdGF0ZSk7XG4gICAgc3luY1dpbmRvd0hhbmRsZSgpO1xuICB9KTtcblxuICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIGNyaXNwIGRlc2t0b3AgcGxheVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChldikgPT4ge1xuICAgIGlmIChldi5yZXBlYXQpIHJldHVybjtcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICBpZiAoZXYua2V5ID09PSAnRW50ZXInIHx8IGV2LmtleSA9PT0gJyAnKSB7XG4gICAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHN0YXJ0R2FtZSgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICBpZiAoZXYua2V5ID09PSAnRW50ZXInIHx8IGV2LmtleSA9PT0gJ3InIHx8IGV2LmtleSA9PT0gJ1InKSB7XG4gICAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHJlc3RhcnRHYW1lKCk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChldi5rZXkgPT09ICcgJyB8fCBldi5rZXkgPT09ICdFbnRlcicpIHtcbiAgICAgIGlmIChkb2N1bWVudC5hY3RpdmVFbGVtZW50Py50YWdOYW1lICE9PSAnQlVUVE9OJykge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBkb0FkdmFuY2VEYXkoKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGV2LmtleSA+PSAnMScgJiYgZXYua2V5IDw9ICc2Jykge1xuICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKGV2LmtleSkgLSAxO1xuICAgICAgY29uc3QgcGlkID0gUE9XRVJfT1JERVJbaWR4XTtcbiAgICAgIGlmIChwaWQpIHNlbGVjdFBvd2VyKHBpZCk7XG4gICAgfSBlbHNlIGlmIChldi5rZXkgPT09ICdtJyB8fCBldi5rZXkgPT09ICdNJykge1xuICAgICAgYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIH0gZWxzZSBpZiAoZXYua2V5ID09PSAnPycgfHwgZXYua2V5ID09PSAnaCcgfHwgZXYua2V5ID09PSAnSCcpIHtcbiAgICAgIGh1ZC50b2dnbGVMZWdlbmQoKTtcbiAgICB9IGVsc2UgaWYgKGV2LmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgIGh1ZC50b2dnbGVMZWdlbmQoZmFsc2UpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gQ3JlYXRlIFBoYXNlciA0IFdlYkdMIGdhbWVcbiAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtY2FudmFzLXdyYXAnKSE7XG4gIGNvbnN0IHBoYXNlckdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxYTEzMGQnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICAgIHJvdW5kUGl4ZWxzOiBmYWxzZSxcbiAgICB9LFxuICAgIHNjZW5lOiBbXSxcbiAgfSk7XG5cbiAgcGhhc2VyR2FtZS5zY2VuZS5hZGQoJ01hcFNjZW5lJywgTWFwU2NlbmUsIHRydWUsIHtcbiAgICBidXMsXG4gICAgZ2V0U3RhdGU6ICgpID0+IHN0YXRlLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgcGhhc2VyR2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gcGhhc2VyR2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLnN0eWxlLnRvdWNoQWN0aW9uID0gJ25vbmUnO1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGYtaW5zcGVjdCAvIHBmLXBsYXl0ZXN0XG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlOiB7XG4gICAgICBzY3JlZW46IHN0YXRlLnNjcmVlbixcbiAgICAgIHNjb3JlOiBzdGF0ZS5zY29yZSxcbiAgICAgIGxpdmVzOiAzLFxuICAgICAgZGF5OiBzdGF0ZS5kYXksXG4gICAgICB0ZW5zaW9uOiBzdGF0ZS50ZW5zaW9uLFxuICAgICAgc3RhYmlsaXR5OiBzdGF0ZS5zdGFiaWxpdHksXG4gICAgICBwcmVzdGlnZTogc3RhdGUucHJlc3RpZ2UsXG4gICAgICBhcDogc3RhdGUuYXAsXG4gICAgICBkZXRlcnJlbmNlQ291bnQ6IHN0YXRlLmRldGVycmVuY2VDb3VudCxcbiAgICAgIG91dGNvbWU6IHN0YXRlLm91dGNvbWUsXG4gICAgICBzZWxlY3RlZFBvd2VyOiBzdGF0ZS5zZWxlY3RlZFBvd2VyLFxuICAgICAgcGxheWVyOiB7IHg6IHN0YXRlLnBvd2Vycy5hdXN0cmlhLm54LCB5OiBzdGF0ZS5wb3dlcnMuYXVzdHJpYS5ueSB9LFxuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgLy8gRGV0ZXJtaW5pc3RpYyBzaW11bGF0aW9uIHN0ZXA6IGFkdmFuY2UgMSBjYWxlbmRhciBkYXkgcGVyIDIgc2ltdWxhdGVkIHNlY29uZHMgaWYgcGxheWluZ1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgwLCBNYXRoLmZsb29yKHNlY29uZHMgLyAyKSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzICYmIHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnOyBpKyspIHtcbiAgICAgICAgYWR2YW5jZURheShzdGF0ZSk7XG4gICAgICB9XG4gICAgICBodWQucmVuZGVyKHN0YXRlKTtcbiAgICAgIHN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICAgIGJ1cy5lbWl0KCdzdGF0ZTpjaGFuZ2VkJywgeyBzaGFrZTogZmFsc2UgfSk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHN0YXRlLnBhdXNlZCA9IHRydWU7XG4gICAgICBwaGFzZXJHYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc3RhdGUucGF1c2VkID0gZmFsc2U7XG4gICAgICBwaGFzZXJHYW1lLnNjZW5lLnJlc3VtZSgnTWFwU2NlbmUnKTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSxcbiAgICByZXN0YXJ0OiByZXN0YXJ0R2FtZSxcbiAgICBzZWxlY3RQb3dlcixcbiAgICBhZHZhbmNlRGF5OiBkb0FkdmFuY2VEYXksXG4gICAgZ2V0RnVsbFN0YXRlOiAoKSA9PiBzdGF0ZSxcbiAgfTtcblxuICBodWQucmVuZGVyKHN0YXRlKTtcbiAgc3luY1dpbmRvd0hhbmRsZSgpO1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ3RlbGVncmFwaCdcbiAgfCAnc3RhbXAnXG4gIHwgJ3BhZ2VUdXJuJ1xuICB8ICdkaWFsQ2x1bmsnXG4gIHwgJ2FsYXJtJ1xuICB8ICdzdW1taXQnXG4gIHwgJ2NsaWNrJztcblxuY29uc3QgVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3RlbGVncmFwaF9yb29tLm1wMycsXG4gIHRlbGVncmFwaDogJ2Fzc2V0cy9hdWRpby9zZnhfdGVsZWdyYXBoLndhdicsXG4gIHN0YW1wOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGFtcC53YXYnLFxuICBwYWdlVHVybjogJ2Fzc2V0cy9hdWRpby9zZnhfcGFnZV90dXJuLndhdicsXG4gIGRpYWxDbHVuazogJ2Fzc2V0cy9hdWRpby9zZnhfZGlhbF9jbHVuay53YXYnLFxuICBhbGFybTogJ2Fzc2V0cy9hdWRpby9zZnhfYWxhcm0ud2F2JyxcbiAgc3VtbWl0OiAnYXNzZXRzL2F1ZGlvL3NmeF9zdW1taXQud2F2JyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgQXVkaW9Db250cm9sbGVyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdqdWx5MTkxNF9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDU1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgdW5sb2NrQW5kU3RhcnQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZChUUkFDS1MpO1xuICAgICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICB9XG4gICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDY1MCB9KTtcbiAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNhZmUgZmFsbGJhY2sgaW4gaGVhZGxlc3Mgb3IgYXVkaW8tcmVzdHJpY3RlZCBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IHJhdGU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7XG4gICAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuNzUsXG4gICAgICAgIHJhdGU6IG9wdHM/LnJhdGUgPz8gMSxcbiAgICAgICAgaml0dGVyOiBvcHRzPy5qaXR0ZXIgPz8gMC4wNCxcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGlmIGF1ZGlvIGNvbnRleHQgbm90IHVubG9ja2VkIHlldFxuICAgIH1cbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBDcmlzaXNFdmVudCwgUG93ZXJDb25maWcsIFRyZWF0eUVkZ2UgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBQT1dFUl9PUkRFUiA9IFtcbiAgJ2JyaXRhaW4nLFxuICAnZnJhbmNlJyxcbiAgJ2dlcm1hbnknLFxuICAnYXVzdHJpYScsXG4gICdzZXJiaWEnLFxuICAncnVzc2lhJyxcbl0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBJTklUSUFMX1BPV0VSUzogUG93ZXJDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnYnJpdGFpbicsXG4gICAgbmFtZTogJ0JyaXRhaW4nLFxuICAgIGNhcGl0YWw6ICdMb25kb24nLFxuICAgIGJsb2NrOiAnZW50ZW50ZScsXG4gICAgbng6IDAuMzU1LFxuICAgIG55OiAwLjM5NSxcbiAgICBpbml0aWFsTGV2ZWw6IDAsXG4gICAgYWNjZW50Q29sb3I6IDB4NGQ3YzhhLFxuICAgIGJhZGdlSGV4OiAnIzRkN2M4YScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZyYW5jZScsXG4gICAgbmFtZTogJ0ZyYW5jZScsXG4gICAgY2FwaXRhbDogJ1BhcmlzJyxcbiAgICBibG9jazogJ2VudGVudGUnLFxuICAgIG54OiAwLjM5NSxcbiAgICBueTogMC41NDUsXG4gICAgaW5pdGlhbExldmVsOiAwLFxuICAgIGFjY2VudENvbG9yOiAweDNiNmVhNSxcbiAgICBiYWRnZUhleDogJyMzYjZlYTUnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdnZXJtYW55JyxcbiAgICBuYW1lOiAnR2VybWFueScsXG4gICAgY2FwaXRhbDogJ0JlcmxpbicsXG4gICAgYmxvY2s6ICdjZW50cmFsJyxcbiAgICBueDogMC41MzIsXG4gICAgbnk6IDAuMzg1LFxuICAgIGluaXRpYWxMZXZlbDogMSxcbiAgICBhY2NlbnRDb2xvcjogMHg4YzVhM2MsXG4gICAgYmFkZ2VIZXg6ICcjOGM1YTNjJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXVzdHJpYScsXG4gICAgbmFtZTogJ0F1c3RyaWEtSHVuZ2FyeScsXG4gICAgY2FwaXRhbDogJ1ZpZW5uYScsXG4gICAgYmxvY2s6ICdjZW50cmFsJyxcbiAgICBueDogMC41OTgsXG4gICAgbnk6IDAuNTE1LFxuICAgIGluaXRpYWxMZXZlbDogMSxcbiAgICBhY2NlbnRDb2xvcjogMHhiMDdkMmIsXG4gICAgYmFkZ2VIZXg6ICcjYjA3ZDJiJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2VyYmlhJyxcbiAgICBuYW1lOiAnU2VyYmlhJyxcbiAgICBjYXBpdGFsOiAnQmVsZ3JhZGUnLFxuICAgIGJsb2NrOiAnYmFsa2FuJyxcbiAgICBueDogMC42NjgsXG4gICAgbnk6IDAuNjE4LFxuICAgIGluaXRpYWxMZXZlbDogMSxcbiAgICBhY2NlbnRDb2xvcjogMHhhNjNhM2EsXG4gICAgYmFkZ2VIZXg6ICcjYTYzYTNhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncnVzc2lhJyxcbiAgICBuYW1lOiAnUnVzc2lhJyxcbiAgICBjYXBpdGFsOiAnU3QuIFBldGVyc2J1cmcnLFxuICAgIGJsb2NrOiAnZW50ZW50ZScsXG4gICAgbng6IDAuNzc4LFxuICAgIG55OiAwLjM1NSxcbiAgICBpbml0aWFsTGV2ZWw6IDAsXG4gICAgYWNjZW50Q29sb3I6IDB4NGU3YTUxLFxuICAgIGJhZGdlSGV4OiAnIzRlN2E1MScsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgSU5JVElBTF9UUkVBVElFUzogVHJlYXR5RWRnZVtdID0gW1xuICB7XG4gICAgaWQ6ICdiYWxrYW5fZmF1bHRsaW5lJyxcbiAgICBmcm9tOiAnYXVzdHJpYScsXG4gICAgdG86ICdzZXJiaWEnLFxuICAgIGxhYmVsOiAnQmFsa2FuIEZhdWx0bGluZScsXG4gICAga2luZDogJ2ZsYXNocG9pbnQnLFxuICAgIHJldmVhbGVkOiB0cnVlLFxuICAgIHRyaWdnZXJMZXZlbDogMixcbiAgICBiaWRpcmVjdGlvbmFsOiB0cnVlLFxuICAgIHByaW1lZDogZmFsc2UsXG4gICAgZmlyZWRMYXN0VHVybjogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2R1YWxfYWxsaWFuY2UnLFxuICAgIGZyb206ICdhdXN0cmlhJyxcbiAgICB0bzogJ2dlcm1hbnknLFxuICAgIGxhYmVsOiAnRHVhbCBBbGxpYW5jZSAoMTg3OSknLFxuICAgIGtpbmQ6ICd2aXNpYmxlJyxcbiAgICByZXZlYWxlZDogdHJ1ZSxcbiAgICB0cmlnZ2VyTGV2ZWw6IDIsXG4gICAgYmlkaXJlY3Rpb25hbDogdHJ1ZSxcbiAgICBwcmltZWQ6IGZhbHNlLFxuICAgIGZpcmVkTGFzdFR1cm46IGZhbHNlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzbGF2aWNfcGF0cm9uYWdlJyxcbiAgICBmcm9tOiAnc2VyYmlhJyxcbiAgICB0bzogJ3J1c3NpYScsXG4gICAgbGFiZWw6ICdTbGF2aWMgUGF0cm9uYWdlJyxcbiAgICBraW5kOiAndmlzaWJsZScsXG4gICAgcmV2ZWFsZWQ6IHRydWUsXG4gICAgdHJpZ2dlckxldmVsOiAyLFxuICAgIGJpZGlyZWN0aW9uYWw6IGZhbHNlLFxuICAgIHByaW1lZDogZmFsc2UsXG4gICAgZmlyZWRMYXN0VHVybjogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZyYW5jb19ydXNzaWFuJyxcbiAgICBmcm9tOiAncnVzc2lhJyxcbiAgICB0bzogJ2ZyYW5jZScsXG4gICAgbGFiZWw6ICdGcmFuY28tUnVzc2lhbiBQYWN0JyxcbiAgICBraW5kOiAndmlzaWJsZScsXG4gICAgcmV2ZWFsZWQ6IHRydWUsXG4gICAgdHJpZ2dlckxldmVsOiAyLFxuICAgIGJpZGlyZWN0aW9uYWw6IHRydWUsXG4gICAgcHJpbWVkOiBmYWxzZSxcbiAgICBmaXJlZExhc3RUdXJuOiBmYWxzZSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYmxhbmtfY2hlY2snLFxuICAgIGZyb206ICdnZXJtYW55JyxcbiAgICB0bzogJ2F1c3RyaWEnLFxuICAgIGxhYmVsOiAnU2VjcmV0IEJsYW5rIENoZWNrJyxcbiAgICBraW5kOiAnc2VjcmV0JyxcbiAgICByZXZlYWxlZDogZmFsc2UsXG4gICAgdHJpZ2dlckxldmVsOiAyLFxuICAgIGJpZGlyZWN0aW9uYWw6IGZhbHNlLFxuICAgIHByaW1lZDogZmFsc2UsXG4gICAgZmlyZWRMYXN0VHVybjogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2VudGVudGVfY29yZGlhbGUnLFxuICAgIGZyb206ICdmcmFuY2UnLFxuICAgIHRvOiAnYnJpdGFpbicsXG4gICAgbGFiZWw6ICdFbnRlbnRlIENvcmRpYWxlJyxcbiAgICBraW5kOiAnc2VjcmV0JyxcbiAgICByZXZlYWxlZDogZmFsc2UsXG4gICAgdHJpZ2dlckxldmVsOiAyLFxuICAgIGJpZGlyZWN0aW9uYWw6IGZhbHNlLFxuICAgIHByaW1lZDogZmFsc2UsXG4gICAgZmlyZWRMYXN0VHVybjogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RyZWF0eV9vZl9sb25kb24nLFxuICAgIGZyb206ICdnZXJtYW55JyxcbiAgICB0bzogJ2JyaXRhaW4nLFxuICAgIGxhYmVsOiAnQmVsZ2lhbiBOZXV0cmFsaXR5IEd1YXJhbnRlZScsXG4gICAga2luZDogJ3NlY3JldCcsXG4gICAgcmV2ZWFsZWQ6IGZhbHNlLFxuICAgIHRyaWdnZXJMZXZlbDogMyxcbiAgICBiaWRpcmVjdGlvbmFsOiBmYWxzZSxcbiAgICBwcmltZWQ6IGZhbHNlLFxuICAgIGZpcmVkTGFzdFR1cm46IGZhbHNlLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IE1PQklMSVpBVElPTl9MQUJFTFM6IFJlY29yZDwwIHwgMSB8IDIgfCAzLCBzdHJpbmc+ID0ge1xuICAwOiAnUEVBQ0UnLFxuICAxOiAnQUxFUlQnLFxuICAyOiAnUEFSVElBTCBNT0IuJyxcbiAgMzogJ0ZVTEwgV0FSJyxcbn07XG5cbi8qKiAzNyBjYWxlbmRhciBkYXlzOiBKdW5lIDI4IChEYXkgMSkgdGhyb3VnaCBBdWd1c3QgMywgMTkxNCAoRGF5IDM3KSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdENyaXNpc0RhdGUoZGF5OiBudW1iZXIpOiB7XG4gIGRhdGVMYWJlbDogc3RyaW5nO1xuICBtb250aExhYmVsOiBzdHJpbmc7XG4gIGRheU51bWJlckxhYmVsOiBzdHJpbmc7XG59IHtcbiAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDEsIE1hdGgubWluKDM3LCBkYXkpKTtcbiAgaWYgKGNsYW1wZWQgPD0gMykge1xuICAgIGNvbnN0IGQgPSAyNyArIGNsYW1wZWQ7IC8vIDI4LCAyOSwgMzBcbiAgICByZXR1cm4ge1xuICAgICAgZGF0ZUxhYmVsOiBgSnVuZSAke2R9LCAxOTE0YCxcbiAgICAgIG1vbnRoTGFiZWw6ICdKVU5FIDE5MTQnLFxuICAgICAgZGF5TnVtYmVyTGFiZWw6IFN0cmluZyhkKSxcbiAgICB9O1xuICB9XG4gIGlmIChjbGFtcGVkIDw9IDM0KSB7XG4gICAgY29uc3QgZCA9IGNsYW1wZWQgLSAzOyAvLyBKdWx5IDEgLi4gSnVseSAzMVxuICAgIHJldHVybiB7XG4gICAgICBkYXRlTGFiZWw6IGBKdWx5ICR7ZH0sIDE5MTRgLFxuICAgICAgbW9udGhMYWJlbDogJ0pVTFkgMTkxNCcsXG4gICAgICBkYXlOdW1iZXJMYWJlbDogU3RyaW5nKGQpLFxuICAgIH07XG4gIH1cbiAgY29uc3QgZCA9IGNsYW1wZWQgLSAzNDsgLy8gQXVnIDEgLi4gQXVnIDNcbiAgcmV0dXJuIHtcbiAgICBkYXRlTGFiZWw6IGBBdWd1c3QgJHtkfSwgMTkxNGAsXG4gICAgbW9udGhMYWJlbDogJ0FVR1VTVCAxOTE0JyxcbiAgICBkYXlOdW1iZXJMYWJlbDogU3RyaW5nKGQpLFxuICB9O1xufVxuXG4vKiogS2V5IGhpc3RvcmljYWwgZXZlbnRzIGFuY2hvcmVkIHRvIHNwZWNpZmljIGRheXMgb2YgdGhlIEp1bHkgQ3Jpc2lzICovXG5leHBvcnQgY29uc3QgU0NIRURVTEVEX0NSSVNFUzogQ3Jpc2lzRXZlbnRbXSA9IFtcbiAge1xuICAgIGlkOiAnc2FyYWpldm9fZmxhc2hwb2ludCcsXG4gICAgZGF5OiAxLFxuICAgIGhlYWRsaW5lOiAnU2FyYWpldm8gRmxhc2hwb2ludCBTaG9ja3MgRXVyb3BlJyxcbiAgICBib2R5OiAnQSBuYXRpb25hbGlzdCBhdHRhY2sgaW4gU2FyYWpldm8gaWduaXRlcyBvdXRyYWdlIGluIFZpZW5uYS4gSW1wZXJpYWwgbWluaXN0ZXJzIGRyYWZ0IHJlcHJpc2FscyBhZ2FpbnN0IFNlcmJpYSB3aGlsZSB0ZWxlZ3JhcGggbGluZXMgaHVtLicsXG4gICAgY2F1c2U6ICdOQVRJT05BTElTTScsXG4gICAgdGFyZ2V0UG93ZXI6ICdhdXN0cmlhJyxcbiAgICB0ZW5zaW9uRGVsdGE6IDAsXG4gICAgc3RhYmlsaXR5RGVsdGE6IDAsXG4gICAgZGlhbERlbHRhOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICd2aWVubmFfcHJlc3NfZnJlbnp5JyxcbiAgICBkYXk6IDQsXG4gICAgaGVhZGxpbmU6ICdWaWVubmEgUHJlc3MgRGVtYW5kcyBTdGVybiBSZWNrb25pbmcnLFxuICAgIGJvZHk6ICdTZW5zYXRpb25hbGlzdCBicm9hZHNoZWV0cyBhY3Jvc3MgQ2VudHJhbCBFdXJvcGUgY2FsbCBmb3IgZGVjaXNpdmUgcHVuaXNobWVudCBpbiB0aGUgQmFsa2FucywgcmF0dGxpbmcgZG9tZXN0aWMgY2FiaW5ldHMuJyxcbiAgICBjYXVzZTogJ05BVElPTkFMSVNNJyxcbiAgICB0YXJnZXRQb3dlcjogJ2F1c3RyaWEnLFxuICAgIHRlbnNpb25EZWx0YTogNyxcbiAgICBzdGFiaWxpdHlEZWx0YTogLTYsXG4gICAgZGlhbERlbHRhOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwb3RzZGFtX2JsYW5rX2NoZWNrJyxcbiAgICBkYXk6IDgsXG4gICAgaGVhZGxpbmU6ICdDb2RlZCBXaXJlOiBCZXJsaW4gU2lnbmFscyBcIkJsYW5rIENoZWNrXCInLFxuICAgIGJvZHk6ICdJbnRlcmNlcHRlZCBjaXBoZXIgY2FibGVzIHJldmVhbCBHZXJtYW55IGhhcyBxdWlldGx5IHBsZWRnZWQgZnVsbCBiYWNraW5nIHRvIFZpZW5uYSBpZiBBdXN0cmlhIG1vdmVzIGFnYWluc3QgU2VyYmlhLicsXG4gICAgY2F1c2U6ICdBTExJQU5DRVMnLFxuICAgIHRhcmdldFBvd2VyOiAnYXVzdHJpYScsXG4gICAgdGVuc2lvbkRlbHRhOiA5LFxuICAgIHN0YWJpbGl0eURlbHRhOiAtNCxcbiAgICBkaWFsRGVsdGE6IDEsXG4gICAgcmV2ZWFsVHJlYXR5SWQ6ICdibGFua19jaGVjaycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JhbGthbl9ib3JkZXJfc2tpcm1pc2gnLFxuICAgIGRheTogMTIsXG4gICAgaGVhZGxpbmU6ICdEYW51YmUgUmFpbCBCcmlkZ2UgQm9yZGVyIEluY2lkZW50JyxcbiAgICBib2R5OiAnU2hvdHMgZmlyZWQgYWxvbmcgdGhlIEF1c3Ryby1TZXJiaWFuIGZyb250aWVyIHBsYWNlIEJlbGdyYWRlIGdhcnJpc29ucyBvbiBoaWdoIGFsZXJ0IGFzIHJhaWx3YXkgb2ZmaWNlcnMgaW5zcGVjdCB0cm9vcCB0aW1ldGFibGVzLicsXG4gICAgY2F1c2U6ICdNSUxJVEFSSVNNJyxcbiAgICB0YXJnZXRQb3dlcjogJ3NlcmJpYScsXG4gICAgdGVuc2lvbkRlbHRhOiA4LFxuICAgIHN0YWJpbGl0eURlbHRhOiAtNSxcbiAgICBkaWFsRGVsdGE6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N0X3BldGVyc2J1cmdfc3VtbWl0JyxcbiAgICBkYXk6IDE2LFxuICAgIGhlYWRsaW5lOiAnRnJhbmNvLVJ1c3NpYW4gTmF2YWwgVGFsa3MgaW4gU3QuIFBldGVyc2J1cmcnLFxuICAgIGJvZHk6ICdKb2ludCBkaXBsb21hdGljIHRvYXN0cyByZWFmZmlybSB0aGUgRnJhbmNvLVJ1c3NpYW4gYWxsaWFuY2UuIEJlcmxpbiBzdGFmZiBvZmZpY2VycyB3YXJuIG9mIGVuY2lyY2xlbWVudC4nLFxuICAgIGNhdXNlOiAnQUxMSUFOQ0VTJyxcbiAgICB0YXJnZXRQb3dlcjogJ3J1c3NpYScsXG4gICAgdGVuc2lvbkRlbHRhOiA3LFxuICAgIHN0YWJpbGl0eURlbHRhOiAtNCxcbiAgICBkaWFsRGVsdGE6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2p1bHlfdWx0aW1hdHVtJyxcbiAgICBkYXk6IDIxLFxuICAgIGhlYWRsaW5lOiAnVmllbm5hIERlbGl2ZXJzIDQ4LUhvdXIgVWx0aW1hdHVtJyxcbiAgICBib2R5OiAnQXVzdHJpYS1IdW5nYXJ5IGlzc3VlcyBzd2VlcGluZyBkZW1hbmRzIHRvIEJlbGdyYWRlLiBXaXRob3V0IGltbWVkaWF0ZSBjb29saW5nLW9mZiBjbGF1c2VzLCBwYXJ0aWFsIG1vYmlsaXphdGlvbiBsb29tcy4nLFxuICAgIGNhdXNlOiAnSU1QRVJJQUxJU00nLFxuICAgIHRhcmdldFBvd2VyOiAnYXVzdHJpYScsXG4gICAgdGVuc2lvbkRlbHRhOiAxMSxcbiAgICBzdGFiaWxpdHlEZWx0YTogLTgsXG4gICAgZGlhbERlbHRhOiAxLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbnRlbnRlX2xlYWsnLFxuICAgIGRheTogMjUsXG4gICAgaGVhZGxpbmU6ICdTZWNyZXQgQ2hhbm5lbDogRW50ZW50ZSBDb3JkaWFsZSBDb25maXJtZWQnLFxuICAgIGJvZHk6ICdMZWFrZWQgQWRtaXJhbHR5IG1lbW9zIGNvbmZpcm0gY29udGluZ2VuY3kgbmF2YWwgY29vcmRpbmF0aW9uIGJldHdlZW4gUGFyaXMgYW5kIExvbmRvbiBpZiBjb250aW5lbnRhbCBtb2JpbGl6YXRpb24gc3ByZWFkcy4nLFxuICAgIGNhdXNlOiAnQUxMSUFOQ0VTJyxcbiAgICB0YXJnZXRQb3dlcjogJ2ZyYW5jZScsXG4gICAgdGVuc2lvbkRlbHRhOiA4LFxuICAgIHN0YWJpbGl0eURlbHRhOiAtNSxcbiAgICBkaWFsRGVsdGE6IDEsXG4gICAgcmV2ZWFsVHJlYXR5SWQ6ICdlbnRlbnRlX2NvcmRpYWxlJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncmFpbF90aW1ldGFibGVfcHJlc3N1cmUnLFxuICAgIGRheTogMjksXG4gICAgaGVhZGxpbmU6ICdHZW5lcmFsIFN0YWZmcyBXYXJuOiBSYWlsIFNjaGVkdWxlcyBSaWdpZCcsXG4gICAgYm9keTogJ01pbGl0YXJ5IHBsYW5uZXJzIGluc2lzdCBtb2JpbGl6YXRpb24gdHJhaW5zIGNhbm5vdCBwYXVzZSBtaWQtcm91dGUuIE9uY2UgcGFydGlhbCBtb2JpbGl6YXRpb24gYmVnaW5zLCByaXZhbCBwb3dlcnMgcmFjZSB0byBtYXRjaCBpdC4nLFxuICAgIGNhdXNlOiAnTUlMSVRBUklTTScsXG4gICAgdGFyZ2V0UG93ZXI6ICdnZXJtYW55JyxcbiAgICB0ZW5zaW9uRGVsdGE6IDEwLFxuICAgIHN0YWJpbGl0eURlbHRhOiAtNyxcbiAgICBkaWFsRGVsdGE6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JlbGdpYW5fY29ycmlkb3Jfd2FybmluZycsXG4gICAgZGF5OiAzMyxcbiAgICBoZWFkbGluZTogJ0xvbmRvbiBXYXJucyBPdmVyIEJlbGdpYW4gTmV1dHJhbGl0eScsXG4gICAgYm9keTogJ1doaXRlaGFsbCBkaXNwYXRjaGVzIGEgc3RhcmsgcmVtaW5kZXIgb2YgdGhlIDE4MzkgVHJlYXR5IG9mIExvbmRvbi4gQW55IGZ1bGwgR2VybWFuIHdhciBmb290aW5nIHdpbGwgZHJhdyBCcml0YWluIGluLicsXG4gICAgY2F1c2U6ICdJTVBFUklBTElTTScsXG4gICAgdGFyZ2V0UG93ZXI6ICdicml0YWluJyxcbiAgICB0ZW5zaW9uRGVsdGE6IDgsXG4gICAgc3RhYmlsaXR5RGVsdGE6IC02LFxuICAgIGRpYWxEZWx0YTogMCxcbiAgICByZXZlYWxUcmVhdHlJZDogJ3RyZWF0eV9vZl9sb25kb24nLFxuICB9LFxuXTtcblxuLyoqIER5bmFtaWMgcG9vbCBvZiBjcmlzaXMgZGlzcGF0Y2hlcyBmb3Igbm9uLXNjaGVkdWxlZCBkYXlzICovXG5leHBvcnQgY29uc3QgRFlOQU1JQ19DUklTRVM6IENyaXNpc0V2ZW50W10gPSBbXG4gIHtcbiAgICBpZDogJ2R5bl9uYXRpb25hbGlzdF9yYWxseScsXG4gICAgaGVhZGxpbmU6ICdOYXRpb25hbGlzdCBUb3JjaGxpZ2h0IE1hcmNoIGluIEJlbGdyYWRlJyxcbiAgICBib2R5OiAnQ3Jvd2RzIHJhbGx5IG91dHNpZGUgbWluaXN0cmllcyBkZW1hbmRpbmcgZGVmaWFuY2UgYWdhaW5zdCBpbXBlcmlhbCBpbnRlcmZlcmVuY2UuIFRlbnNpb24gcmlwcGxlcyBhY3Jvc3MgQmFsa2FuIHdpcmVzLicsXG4gICAgY2F1c2U6ICdOQVRJT05BTElTTScsXG4gICAgdGFyZ2V0UG93ZXI6ICdzZXJiaWEnLFxuICAgIHRlbnNpb25EZWx0YTogNSxcbiAgICBzdGFiaWxpdHlEZWx0YTogLTUsXG4gICAgZGlhbERlbHRhOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkeW5fa2Fpc2VyX3JhaWxfYXVkaXQnLFxuICAgIGhlYWRsaW5lOiAnUHJ1c3NpYW4gUmFpbCBNaW5pc3RyeSBUZXN0cyBUcm9vcCBDYXJzJyxcbiAgICBib2R5OiAnVW5hbm5vdW5jZWQgbG9jb21vdGl2ZSBkcmlsbHMgbmVhciB0aGUgZWFzdGVybiBmcm9udGllciBhbGFybSBmb3JlaWduIGF0dGFjaFx1MDBFOXMgYW5kIGhhcmRlbiBtaWxpdGFyeSByaGV0b3JpYy4nLFxuICAgIGNhdXNlOiAnTUlMSVRBUklTTScsXG4gICAgdGFyZ2V0UG93ZXI6ICdnZXJtYW55JyxcbiAgICB0ZW5zaW9uRGVsdGE6IDYsXG4gICAgc3RhYmlsaXR5RGVsdGE6IC00LFxuICAgIGRpYWxEZWx0YTogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHluX3J1c3NpYW5fcGFydGlhbF9kZWJhdGUnLFxuICAgIGhlYWRsaW5lOiAnU3QuIFBldGVyc2J1cmcgQ291bmNpbCBEZWJhdGVzIFBhcnRpYWwgQ2FsbC1VcCcsXG4gICAgYm9keTogJ0dlbmVyYWxzIGFyZ3VlIHRoYXQgZGVsYXlpbmcgbW9iaWxpemF0aW9uIHN1cnJlbmRlcnMgdGhlIGluaXRpYXRpdmUgb24gdGhlIENhcnBhdGhpYW4gcmFpbCBsaW5lcy4nLFxuICAgIGNhdXNlOiAnTUlMSVRBUklTTScsXG4gICAgdGFyZ2V0UG93ZXI6ICdydXNzaWEnLFxuICAgIHRlbnNpb25EZWx0YTogNixcbiAgICBzdGFiaWxpdHlEZWx0YTogLTQsXG4gICAgZGlhbERlbHRhOiAxLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkeW5fY29sb25pYWxfZnJpY3Rpb24nLFxuICAgIGhlYWRsaW5lOiAnTWVkaXRlcnJhbmVhbiBGbGVldCBTaGFkb3dpbmcgUmVwb3J0ZWQnLFxuICAgIGJvZHk6ICdSaXZhbCBkcmVhZG5vdWdodCBzcXVhZHJvbnMgc2hhZG93IG9uZSBhbm90aGVyIG5lYXIgaW1wZXJpYWwgY29hbGluZyBzdGF0aW9ucywgc3RyYWluaW5nIGNhYmluZXQgbmVydmVzLicsXG4gICAgY2F1c2U6ICdJTVBFUklBTElTTScsXG4gICAgdGFyZ2V0UG93ZXI6ICdicml0YWluJyxcbiAgICB0ZW5zaW9uRGVsdGE6IDUsXG4gICAgc3RhYmlsaXR5RGVsdGE6IC00LFxuICAgIGRpYWxEZWx0YTogMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHluX3BhcmlzX3ByZXNzX3BhbmljJyxcbiAgICBoZWFkbGluZTogJ1BhcmlzIERhaWxpZXMgUHVibGlzaCBNb2JpbGl6YXRpb24gUnVtb3JzJyxcbiAgICBib2R5OiAnVW52ZXJpZmllZCBmcm9udC1wYWdlIGhlYWRsaW5lcyBzcGFyayBydW5zIG9uIGdvbGQgYW5kIGFuZ3J5IGNyb3dkcyBvdXRzaWRlIHRoZSBRdWFpIGRcdTIwMTlPcnNheS4nLFxuICAgIGNhdXNlOiAnTkFUSU9OQUxJU00nLFxuICAgIHRhcmdldFBvd2VyOiAnZnJhbmNlJyxcbiAgICB0ZW5zaW9uRGVsdGE6IDUsXG4gICAgc3RhYmlsaXR5RGVsdGE6IC03LFxuICAgIGRpYWxEZWx0YTogMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHluX2NpcGhlcl9pbnRlcmNlcHQnLFxuICAgIGhlYWRsaW5lOiAnRW5jcnlwdGVkIEFsbGlhbmNlIENhYmxlIEludGVyY2VwdGVkJyxcbiAgICBib2R5OiAnU2lnbmFscyBjbGVya3MgZGVjb2RlIGh1cnJpZWQgYXNzdXJhbmNlcyBiZXR3ZWVuIGFsbGllZCBlbWJhc3NpZXMsIGZ1ZWxpbmcgc3VzcGljaW9uIG9mIHNlY3JldCB3YXIgcGxlZGdlcy4nLFxuICAgIGNhdXNlOiAnQUxMSUFOQ0VTJyxcbiAgICB0YXJnZXRQb3dlcjogJ2F1c3RyaWEnLFxuICAgIHRlbnNpb25EZWx0YTogNixcbiAgICBzdGFiaWxpdHlEZWx0YTogLTMsXG4gICAgZGlhbERlbHRhOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkeW5fYmFsa2Fuc190cmFkZV9kaXNwdXRlJyxcbiAgICBoZWFkbGluZTogJ0ltcGVyaWFsIEN1c3RvbXMgQmxvY2thZGUgb24gdGhlIFNhdmEnLFxuICAgIGJvZHk6ICdFY29ub21pYyBjb2VyY2lvbiBhbG9uZyBCYWxrYW4gcmFpbCBjcm9zc2luZ3MgZGVlcGVucyByZXNlbnRtZW50IGFuZCBwdXNoZXMgZGlwbG9tYXRzIHRvd2FyZCBoYXJkbGluZSBzdGFuY2VzLicsXG4gICAgY2F1c2U6ICdJTVBFUklBTElTTScsXG4gICAgdGFyZ2V0UG93ZXI6ICdzZXJiaWEnLFxuICAgIHRlbnNpb25EZWx0YTogNixcbiAgICBzdGFiaWxpdHlEZWx0YTogLTUsXG4gICAgZGlhbERlbHRhOiAxLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkeW5fYWxzYWNlX3BhdHJvbCcsXG4gICAgaGVhZGxpbmU6ICdGcm9udGllciBQYXRyb2wgQ2xhc2ggTmVhciBMb3JyYWluZScsXG4gICAgYm9keTogJ0NhdmFscnkgc2NvdXRzIGNyb3NzIGEgZGlzcHV0ZWQgYm91bmRhcnkgbWFya2VyLCBwcm9tcHRpbmcgZnVyaW91cyB3aXJlcyBiZXR3ZWVuIFBhcmlzIGFuZCBCZXJsaW4uJyxcbiAgICBjYXVzZTogJ01JTElUQVJJU00nLFxuICAgIHRhcmdldFBvd2VyOiAnZnJhbmNlJyxcbiAgICB0ZW5zaW9uRGVsdGE6IDYsXG4gICAgc3RhYmlsaXR5RGVsdGE6IC01LFxuICAgIGRpYWxEZWx0YTogMSxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IE1PQklMSVpBVElPTl9MQUJFTFMsIFBPV0VSX09SREVSIH0gZnJvbSAnLi4vZGF0YS9zY2VuYXJpbyc7XG5pbXBvcnQgdHlwZSB7IEdhbWVTdGF0ZSwgUG93ZXJJZCwgUG93ZXJTdGF0ZSwgVHJlYXR5RWRnZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFBvd2VyTm9kZVZpc3VhbCB7XG4gIGlkOiBQb3dlcklkO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGRpYWxTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbmVlZGxlOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBoYWxvOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBzdGF0dXNSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICB3YXhTZWFsOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHRyZWF0eUNyZXN0OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIG5hbWVQbGF0ZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGxldmVsVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHdhcm5CYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGN1cnJlbnRBbmdsZTogbnVtYmVyO1xuICB0YXJnZXRBbmdsZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRHVzdE1vdGUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgcjogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5jb25zdCBMRVZFTF9BTkdMRVNfREVHOiBSZWNvcmQ8MCB8IDEgfCAyIHwgMywgbnVtYmVyPiA9IHtcbiAgMDogLTU4LFxuICAxOiAtMjAsXG4gIDI6IDIwLFxuICAzOiA1OCxcbn07XG5cbmNvbnN0IExFVkVMX0NPTE9SUzogUmVjb3JkPDAgfCAxIHwgMiB8IDMsIG51bWJlcj4gPSB7XG4gIDA6IDB4NmY5ZTczLFxuICAxOiAweGRjYTEzYSxcbiAgMjogMHhkOTY0MjYsXG4gIDM6IDB4YzkyYzJjLFxufTtcblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBidXMhOiBFdmVudEVtaXR0ZXI7XG4gIHByaXZhdGUgZ2V0U3RhdGUhOiAoKSA9PiBHYW1lU3RhdGU7XG5cbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHZpZ25ldHRlT3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3aXJlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc3BhcmtHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBtb3RlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbm9kZXMgPSB7fSBhcyBSZWNvcmQ8UG93ZXJJZCwgUG93ZXJOb2RlVmlzdWFsPjtcbiAgcHJpdmF0ZSBtb3RlczogRHVzdE1vdGVbXSA9IFtdO1xuXG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNzIwIH07XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgcmVhZHkgPSBmYWxzZTtcbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIGluaXQoZGF0YTogeyBidXM6IEV2ZW50RW1pdHRlcjsgZ2V0U3RhdGU6ICgpID0+IEdhbWVTdGF0ZSB9KTogdm9pZCB7XG4gICAgdGhpcy5idXMgPSBkYXRhLmJ1cztcbiAgICB0aGlzLmdldFN0YXRlID0gZGF0YS5nZXRTdGF0ZTtcbiAgICB0aGlzLnJlYWR5ID0gZmFsc2U7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZXVyb3BlX3RhYmxlJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9ldXJvcGVfdGFibGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdicmFzc19kaWFsJywgJ2Fzc2V0cy9zcHJpdGVzL2JyYXNzX2RpYWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXhfc2VhbCcsICdhc3NldHMvc3ByaXRlcy93YXhfc2VhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RyZWF0eV9jcmVzdCcsICdhc3NldHMvc3ByaXRlcy90cmVhdHlfY3Jlc3QucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2V1cm9wZV90YWJsZScpLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgdGhpcy52aWduZXR0ZU92ZXJsYXkgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMud2lyZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcbiAgICB0aGlzLnNwYXJrR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDYpO1xuICAgIHRoaXMubW90ZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzMCk7XG5cbiAgICAvLyBXYXJtIHR1bmdzdGVuIGRlc2sgbGFtcCBkdXN0IG1vdGVzXG4gICAgdGhpcy5tb3RlcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjQ7IGkrKykge1xuICAgICAgdGhpcy5tb3Rlcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgdng6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMDA2LFxuICAgICAgICB2eTogLTAuMDAyIC0gTWF0aC5yYW5kb20oKSAqIDAuMDA0LFxuICAgICAgICByOiAxICsgTWF0aC5yYW5kb20oKSAqIDEuNixcbiAgICAgICAgYWxwaGE6IDAuMTIgKyBNYXRoLnJhbmRvbSgpICogMC4yLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLmdldFN0YXRlKCk7XG4gICAgdGhpcy5ub2RlcyA9IHt9IGFzIFJlY29yZDxQb3dlcklkLCBQb3dlck5vZGVWaXN1YWw+O1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiBQT1dFUl9PUkRFUikge1xuICAgICAgY29uc3QgcCA9IHN0YXRlLnBvd2Vyc1tpZF07XG4gICAgICB0aGlzLm5vZGVzW2lkXSA9IHRoaXMuY3JlYXRlUG93ZXJOb2RlKHApO1xuICAgIH1cblxuICAgIHRoaXMubGF5b3V0U2NlbmUoKTtcbiAgICB0aGlzLnN5bmNGcm9tU3RhdGUoc3RhdGUsIGZhbHNlKTtcblxuICAgIHRoaXMucmVzaXplSGFuZGxlciA9ICgpID0+IHRoaXMubGF5b3V0U2NlbmUoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgY29uc3Qgb25TdGF0ZUNoYW5nZWQgPSAocGF5bG9hZD86IHsgc2hha2U/OiBib29sZWFuIH0pID0+IHtcbiAgICAgIHRoaXMuc3luY0Zyb21TdGF0ZSh0aGlzLmdldFN0YXRlKCksIHRydWUpO1xuICAgICAgaWYgKHBheWxvYWQ/LnNoYWtlKSB7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDIyMCwgMC4wMDQ1KTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgdGhpcy5idXMub24oJ3N0YXRlOmNoYW5nZWQnLCBvblN0YXRlQ2hhbmdlZCk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgdGhpcy5idXMub2ZmKCdzdGF0ZTpjaGFuZ2VkJywgb25TdGF0ZUNoYW5nZWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yZWFkeSA9IHRydWU7XG4gICAgdGhpcy5idXMuZW1pdCgnc2NlbmU6cmVhZHknKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUG93ZXJOb2RlKHA6IFBvd2VyU3RhdGUpOiBQb3dlck5vZGVWaXN1YWwge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxMik7XG5cbiAgICBjb25zdCBoYWxvID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoMCwgMCwgNTAsIDB4ZjJjOTZkLCAwLjE2KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4ZjVkMjdhLCAwLjkyKTtcblxuICAgIGNvbnN0IHN0YXR1c1JpbmcgPSB0aGlzLmFkZFxuICAgICAgLmNpcmNsZSgwLCAwLCA0MSwgMHgwMDAwMDAsIDApXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoNCwgTEVWRUxfQ09MT1JTW3AubGV2ZWxdLCAwLjkyKTtcblxuICAgIGNvbnN0IGRpYWxTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdicmFzc19kaWFsJylcbiAgICAgIC5zZXREaXNwbGF5U2l6ZSg3NiwgNzYpO1xuXG4gICAgLy8gQnJhc3MtYW5kLWNyaW1zb24gaW5kaWNhdG9yIG5lZWRsZSBwaXZvdGVkIGF0IGNlbnRlclxuICAgIGNvbnN0IG5lZWRsZSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICBjb25zdCBuZWVkbGVTdGVtID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIC0xMywgMy4yLCAyNiwgMHg5YzFmMWYpLnNldE9yaWdpbigwLjUsIDEpO1xuICAgIGNvbnN0IG5lZWRsZVRpcCA9IHRoaXMuYWRkLnRyaWFuZ2xlKDAsIC0yOSwgMCwgLTUsIC00LCA0LCA0LCA0LCAweGQ4MzIzMik7XG4gICAgY29uc3QgbmVlZGxlQ2FwID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDUsIDB4Yzc5YTQ0KS5zZXRTdHJva2VTdHlsZSgxLjUsIDB4NDUyZDEyKTtcbiAgICBuZWVkbGUuYWRkKFtuZWVkbGVTdGVtLCBuZWVkbGVUaXAsIG5lZWRsZUNhcF0pO1xuXG4gICAgY29uc3QgaW5pdGlhbEFuZ2xlID0gTEVWRUxfQU5HTEVTX0RFR1twLmxldmVsXTtcbiAgICBuZWVkbGUuc2V0QW5nbGUoaW5pdGlhbEFuZ2xlKTtcblxuICAgIC8vIENvb2xpbmctb2ZmIHdheCBzZWFsIGJhZGdlICh0b3AtcmlnaHQgb2YgZGlhbClcbiAgICBjb25zdCB3YXhTZWFsID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgzMCwgLTI4LCAnd2F4X3NlYWwnKVxuICAgICAgLnNldERpc3BsYXlTaXplKDMyLCAzMilcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIFBlcm1hbmVudCBkZXRlcnJlbmNlIHRyZWF0eSBtZWRhbGxpb24gKHRvcC1sZWZ0IG9mIGRpYWwpXG4gICAgY29uc3QgdHJlYXR5Q3Jlc3QgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKC0zMCwgLTI4LCAndHJlYXR5X2NyZXN0JylcbiAgICAgIC5zZXREaXNwbGF5U2l6ZSgzNCwgMzQpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBEaWVnZXRpYyBkYXJrLWJyYXNzIG5hbWVwbGF0ZSBiZWxvdyBkaWFsXG4gICAgY29uc3QgbmFtZVBsYXRlQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCA0OCwgMTI2LCAzNCwgMHgxYTE0MGYsIDAuOTIpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMS41LCAweGI4OGI0YSwgMC44NSk7XG5cbiAgICBjb25zdCBuYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCA0MCwgcC5uYW1lLnRvVXBwZXJDYXNlKCksIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjNlNWM4JyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3QgbGV2ZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDU1LCBNT0JJTElaQVRJT05fTEFCRUxTW3AubGV2ZWxdLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZDljNTllJyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3Qgd2FybkJhZGdlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC00OCwgJ0NIQUlOIE5FWFQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmNGQ0JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2E4MjYxZScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICBjb250YWluZXIuYWRkKFtcbiAgICAgIGhhbG8sXG4gICAgICBzdGF0dXNSaW5nLFxuICAgICAgZGlhbFNwcml0ZSxcbiAgICAgIG5lZWRsZSxcbiAgICAgIHdheFNlYWwsXG4gICAgICB0cmVhdHlDcmVzdCxcbiAgICAgIG5hbWVQbGF0ZUJnLFxuICAgICAgbmFtZVRleHQsXG4gICAgICBsZXZlbFRleHQsXG4gICAgICB3YXJuQmFkZ2UsXG4gICAgXSk7XG5cbiAgICAvLyBHZW5lcm91cyBjaXJjdWxhciBoaXQgYXJlYSBmb3IgYm90aCBtb3VzZSBhbmQgdG91Y2hcbiAgICBkaWFsU3ByaXRlLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBuYW1lUGxhdGVCZy5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBjb25zdCBvblNlbGVjdCA9ICgpID0+IHtcbiAgICAgIHRoaXMuYnVzLmVtaXQoJ3Bvd2VyOnNlbGVjdCcsIHAuaWQpO1xuICAgIH07XG4gICAgZGlhbFNwcml0ZS5vbigncG9pbnRlcmRvd24nLCBvblNlbGVjdCk7XG4gICAgbmFtZVBsYXRlQmcub24oJ3BvaW50ZXJkb3duJywgb25TZWxlY3QpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiBwLmlkLFxuICAgICAgY29udGFpbmVyLFxuICAgICAgZGlhbFNwcml0ZSxcbiAgICAgIG5lZWRsZSxcbiAgICAgIGhhbG8sXG4gICAgICBzdGF0dXNSaW5nLFxuICAgICAgd2F4U2VhbCxcbiAgICAgIHRyZWF0eUNyZXN0LFxuICAgICAgbmFtZVBsYXRlQmcsXG4gICAgICBuYW1lVGV4dCxcbiAgICAgIGxldmVsVGV4dCxcbiAgICAgIHdhcm5CYWRnZSxcbiAgICAgIGN1cnJlbnRBbmdsZTogaW5pdGlhbEFuZ2xlLFxuICAgICAgdGFyZ2V0QW5nbGU6IGluaXRpYWxBbmdsZSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSgpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aCB8fCAxMjgwO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodCB8fCA3MjA7XG5cbiAgICAvLyBDb3Zlci1maXQgZXVyb3BlX3RhYmxlLnBuZyAoMjA0OHgxMDI0LCAyOjEpIHdoaWxlIGtlZXBpbmcgRXVyb3BlIGNlbnRlcmVkXG4gICAgY29uc3QgdGV4QXNwZWN0ID0gMi4wO1xuICAgIGNvbnN0IHZpZXdBc3BlY3QgPSB3IC8gTWF0aC5tYXgoMSwgaCk7XG5cbiAgICBsZXQgZHJhd1c6IG51bWJlcjtcbiAgICBsZXQgZHJhd0g6IG51bWJlcjtcbiAgICBpZiAodmlld0FzcGVjdCA+IHRleEFzcGVjdCkge1xuICAgICAgZHJhd1cgPSB3O1xuICAgICAgZHJhd0ggPSB3IC8gdGV4QXNwZWN0O1xuICAgIH0gZWxzZSB7XG4gICAgICBkcmF3SCA9IGg7XG4gICAgICBkcmF3VyA9IGggKiB0ZXhBc3BlY3Q7XG4gICAgfVxuXG4gICAgLy8gU2hpZnQgbWFwIHVwd2FyZCBzbGlnaHRseSBzbyBhbGwgNiBwb3dlcnMgKGluY2x1ZGluZyBTZXJiaWEpIHNpdCBhYm92ZSB0aGUgYm90dG9tIGRpc3BhdGNoL2FjdGlvbiBiYXJcbiAgICBjb25zdCBpc1Nob3J0ID0gaCA8IDQ4MDtcbiAgICBjb25zdCBjZW50ZXJYID0gdyAqIDAuNDg7XG4gICAgY29uc3QgY2VudGVyWSA9IGlzU2hvcnQgPyBoICogMC4zNyA6IGggKiAwLjQxO1xuXG4gICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKGNlbnRlclgsIGNlbnRlclkpLnNldERpc3BsYXlTaXplKGRyYXdXLCBkcmF3SCk7XG5cbiAgICB0aGlzLm1hcFJlY3QgPSB7XG4gICAgICB4OiBjZW50ZXJYIC0gZHJhd1cgKiAwLjUsXG4gICAgICB5OiBjZW50ZXJZIC0gZHJhd0ggKiAwLjUsXG4gICAgICB3OiBkcmF3VyxcbiAgICAgIGg6IGRyYXdILFxuICAgIH07XG5cbiAgICAvLyBTdWJ0bGUgd2FybSBsYW1wIHZpZ25ldHRlIGFyb3VuZCB2aWV3cG9ydCBlZGdlc1xuICAgIHRoaXMudmlnbmV0dGVPdmVybGF5LmNsZWFyKCk7XG4gICAgdGhpcy52aWduZXR0ZU92ZXJsYXkuZmlsbFN0eWxlKDB4MTEwYjA2LCAwLjI0KTtcbiAgICB0aGlzLnZpZ25ldHRlT3ZlcmxheS5maWxsUmVjdCgwLCAwLCB3LCA1OCk7XG4gICAgdGhpcy52aWduZXR0ZU92ZXJsYXkuZmlsbFN0eWxlKDB4MTEwYjA2LCAwLjIyKTtcbiAgICB0aGlzLnZpZ25ldHRlT3ZlcmxheS5maWxsUmVjdCgwLCBoIC0gMTA4LCB3LCAxMDgpO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBub2RlIHNjYWxlXG4gICAgY29uc3Qgbm9kZVNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4odyAvIDEyODAsIGggLyA3MjApLCAwLjU0LCAwLjk2KTtcbiAgICBjb25zdCBzdGF0ZSA9IHRoaXMuZ2V0U3RhdGUoKTtcblxuICAgIGZvciAoY29uc3QgaWQgb2YgUE9XRVJfT1JERVIpIHtcbiAgICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzW2lkXTtcbiAgICAgIGlmICghbm9kZSkgY29udGludWU7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLmdldFBvd2VyU2NyZWVuUG9zKHN0YXRlLnBvd2Vyc1tpZF0pO1xuICAgICAgbm9kZS5jb250YWluZXIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KS5zZXRTY2FsZShub2RlU2NhbGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0UG93ZXJTY3JlZW5Qb3MocDogUG93ZXJTdGF0ZSk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwUmVjdC54ICsgcC5ueCAqIHRoaXMubWFwUmVjdC53LFxuICAgICAgeTogdGhpcy5tYXBSZWN0LnkgKyBwLm55ICogdGhpcy5tYXBSZWN0LmgsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0Zyb21TdGF0ZShzdGF0ZTogR2FtZVN0YXRlLCBhbmltYXRlOiBib29sZWFuKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBpZCBvZiBQT1dFUl9PUkRFUikge1xuICAgICAgY29uc3QgcCA9IHN0YXRlLnBvd2Vyc1tpZF07XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5ub2Rlc1tpZF07XG4gICAgICBpZiAoIW5vZGUpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gc3RhdGUuc2VsZWN0ZWRQb3dlciA9PT0gaWQ7XG4gICAgICBub2RlLmhhbG8uc2V0VmlzaWJsZShpc1NlbGVjdGVkKTtcbiAgICAgIG5vZGUuc3RhdHVzUmluZy5zZXRTdHJva2VTdHlsZSg0LCBMRVZFTF9DT0xPUlNbcC5sZXZlbF0sIDAuOTUpO1xuICAgICAgbm9kZS50YXJnZXRBbmdsZSA9IExFVkVMX0FOR0xFU19ERUdbcC5sZXZlbF07XG5cbiAgICAgIGlmICghYW5pbWF0ZSkge1xuICAgICAgICBub2RlLmN1cnJlbnRBbmdsZSA9IG5vZGUudGFyZ2V0QW5nbGU7XG4gICAgICAgIG5vZGUubmVlZGxlLnNldEFuZ2xlKG5vZGUuY3VycmVudEFuZ2xlKTtcbiAgICAgIH1cblxuICAgICAgbm9kZS53YXhTZWFsLnNldFZpc2libGUocC5jb29saW5nT2ZmVHVybnMgPiAwKTtcbiAgICAgIG5vZGUudHJlYXR5Q3Jlc3Quc2V0VmlzaWJsZShwLmRldGVycmVuY2VTaWduZWQpO1xuXG4gICAgICBjb25zdCBsZXZlbENvbG9ySGV4ID1cbiAgICAgICAgcC5sZXZlbCA9PT0gMFxuICAgICAgICAgID8gJyM5ZWQ0OWUnXG4gICAgICAgICAgOiBwLmxldmVsID09PSAxXG4gICAgICAgICAgPyAnI2YyYzM2YidcbiAgICAgICAgICA6IHAubGV2ZWwgPT09IDJcbiAgICAgICAgICA/ICcjZmY5MzRmJ1xuICAgICAgICAgIDogJyNmZjZiNmInO1xuXG4gICAgICBjb25zdCBleHRyYVRhZyA9IHAuZGV0ZXJyZW5jZVNpZ25lZFxuICAgICAgICA/ICcgXHUyMDIyIFRSRUFUWSdcbiAgICAgICAgOiBwLmNvb2xpbmdPZmZUdXJucyA+IDBcbiAgICAgICAgPyBgIFx1MjAyMiBTRUFMICR7cC5jb29saW5nT2ZmVHVybnN9RGBcbiAgICAgICAgOiBwLmxldmVsID09PSAyXG4gICAgICAgID8gJyBcdTIwMjIgUkFJTCEnXG4gICAgICAgIDogJyc7XG5cbiAgICAgIG5vZGUubGV2ZWxUZXh0XG4gICAgICAgIC5zZXRUZXh0KGAke01PQklMSVpBVElPTl9MQUJFTFNbcC5sZXZlbF19JHtleHRyYVRhZ31gKVxuICAgICAgICAuc2V0Q29sb3IobGV2ZWxDb2xvckhleCk7XG5cbiAgICAgIG5vZGUud2FybkJhZGdlLnNldFZpc2libGUocC5wcmltZWROZXh0VHVybiAmJiBzdGF0ZS5zdW1taXRGcmVlemVUdXJucyA9PT0gMCk7XG4gICAgICBub2RlLm5hbWVQbGF0ZUJnLnNldFN0cm9rZVN0eWxlKFxuICAgICAgICBpc1NlbGVjdGVkID8gMi41IDogMS41LFxuICAgICAgICBpc1NlbGVjdGVkID8gMHhmNWQyN2EgOiAweGI4OGI0YSxcbiAgICAgICAgaXNTZWxlY3RlZCA/IDEgOiAwLjhcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMucmVhZHkpIHJldHVybjtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuXG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLmdldFN0YXRlKCk7XG5cbiAgICAvLyBTbW9vdGggbmVlZGxlIHNwcmluZyArIHNlbGVjdGVkIGhhbG8gcHVsc2VcbiAgICBmb3IgKGNvbnN0IGlkIG9mIFBPV0VSX09SREVSKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5ub2Rlc1tpZF07XG4gICAgICBpZiAoIW5vZGUpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZGlmZiA9IG5vZGUudGFyZ2V0QW5nbGUgLSBub2RlLmN1cnJlbnRBbmdsZTtcbiAgICAgIGlmIChNYXRoLmFicyhkaWZmKSA+IDAuMSkge1xuICAgICAgICBub2RlLmN1cnJlbnRBbmdsZSArPSBkaWZmICogTWF0aC5taW4oMSwgZHQgKiAxMSk7XG4gICAgICAgIG5vZGUubmVlZGxlLnNldEFuZ2xlKG5vZGUuY3VycmVudEFuZ2xlKTtcbiAgICAgIH1cbiAgICAgIGlmIChub2RlLmhhbG8udmlzaWJsZSkge1xuICAgICAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA0LjUpICogMC4wNTU7XG4gICAgICAgIG5vZGUuaGFsby5zZXRTY2FsZShwdWxzZSk7XG4gICAgICB9XG4gICAgICBpZiAobm9kZS53YXJuQmFkZ2UudmlzaWJsZSkge1xuICAgICAgICBub2RlLndhcm5CYWRnZS5zZXRBbHBoYSgwLjcyICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNykgKiAwLjI4KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmRyYXdCcmFzc1dpcmVzKHN0YXRlKTtcbiAgICB0aGlzLmRyYXdEdXN0TW90ZXMoZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3QnJhc3NXaXJlcyhzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy53aXJlR3JhcGhpY3MuY2xlYXIoKTtcbiAgICB0aGlzLnNwYXJrR3JhcGhpY3MuY2xlYXIoKTtcblxuICAgIGNvbnN0IGZyb3plbiA9IHN0YXRlLnN1bW1pdEZyZWV6ZVR1cm5zID4gMDtcblxuICAgIGZvciAoY29uc3QgZWRnZSBvZiBzdGF0ZS50cmVhdGllcykge1xuICAgICAgY29uc3QgYSA9IHN0YXRlLnBvd2Vyc1tlZGdlLmZyb21dO1xuICAgICAgY29uc3QgYiA9IHN0YXRlLnBvd2Vyc1tlZGdlLnRvXTtcbiAgICAgIGNvbnN0IHBhID0gdGhpcy5nZXRQb3dlclNjcmVlblBvcyhhKTtcbiAgICAgIGNvbnN0IHBiID0gdGhpcy5nZXRQb3dlclNjcmVlblBvcyhiKTtcblxuICAgICAgY29uc3QgYm90aFBlYWNlZnVsVHJlYXR5ID0gYS5kZXRlcnJlbmNlU2lnbmVkIHx8IGIuZGV0ZXJyZW5jZVNpZ25lZDtcblxuICAgICAgLy8gRGV0ZXJtaW5lIHdpcmUgY29sb3IgYW5kIHRoaWNrbmVzc1xuICAgICAgbGV0IGNvbG9yID0gMHhjODlhNDU7IC8vIEJ1cm5pc2hlZCBicmFzc1xuICAgICAgbGV0IGFscGhhID0gMC43ODtcbiAgICAgIGxldCB3aWR0aCA9IDMuMjtcblxuICAgICAgaWYgKGJvdGhQZWFjZWZ1bFRyZWF0eSkge1xuICAgICAgICBjb2xvciA9IDB4NmVhODhiO1xuICAgICAgICBhbHBoYSA9IDAuNDU7XG4gICAgICAgIHdpZHRoID0gMi4yO1xuICAgICAgfSBlbHNlIGlmIChmcm96ZW4pIHtcbiAgICAgICAgY29sb3IgPSAweDdjYjhjYztcbiAgICAgICAgYWxwaGEgPSAwLjcyO1xuICAgICAgICB3aWR0aCA9IDM7XG4gICAgICB9IGVsc2UgaWYgKGVkZ2UuZmlyZWRMYXN0VHVybikge1xuICAgICAgICBjb2xvciA9IDB4ZmYzYjJmO1xuICAgICAgICBhbHBoYSA9IDAuOTg7XG4gICAgICAgIHdpZHRoID0gNC42O1xuICAgICAgfSBlbHNlIGlmIChlZGdlLnByaW1lZCkge1xuICAgICAgICBjb2xvciA9IDB4ZmY4NDMzO1xuICAgICAgICBhbHBoYSA9IDAuOTU7XG4gICAgICAgIHdpZHRoID0gNC4yO1xuICAgICAgfSBlbHNlIGlmIChlZGdlLmtpbmQgPT09ICdmbGFzaHBvaW50Jykge1xuICAgICAgICBjb2xvciA9IDB4Yjg0MjM0O1xuICAgICAgICBhbHBoYSA9IDAuODI7XG4gICAgICAgIHdpZHRoID0gMy40O1xuICAgICAgfSBlbHNlIGlmIChlZGdlLmtpbmQgPT09ICdzZWNyZXQnICYmICFlZGdlLnJldmVhbGVkKSB7XG4gICAgICAgIGNvbG9yID0gMHg5YzgzNTc7XG4gICAgICAgIGFscGhhID0gMC40ODtcbiAgICAgICAgd2lkdGggPSAyLjI7XG4gICAgICB9XG5cbiAgICAgIC8vIERyYXcgc3VidGxlIGRhcmsgd2lyZSBzaGFkb3cgdW5kZXJuZWF0aCBmb3IgM0QgYnJhc3MgZGVwdGhcbiAgICAgIHRoaXMud2lyZUdyYXBoaWNzLmxpbmVTdHlsZSh3aWR0aCArIDIuNCwgMHgxNjBmMGEsIDAuNDUpO1xuICAgICAgdGhpcy5kcmF3RWRnZVBhdGgodGhpcy53aXJlR3JhcGhpY3MsIHBhLCBwYiwgZWRnZS5raW5kID09PSAnc2VjcmV0JyAmJiAhZWRnZS5yZXZlYWxlZCk7XG5cbiAgICAgIC8vIERyYXcgbWFpbiBicmFzcyB3aXJlXG4gICAgICB0aGlzLndpcmVHcmFwaGljcy5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgICB0aGlzLmRyYXdFZGdlUGF0aCh0aGlzLndpcmVHcmFwaGljcywgcGEsIHBiLCBlZGdlLmtpbmQgPT09ICdzZWNyZXQnICYmICFlZGdlLnJldmVhbGVkKTtcblxuICAgICAgLy8gRHJhdyBhbmltYXRlZCB0ZWxlZ3JhcGggc3BhcmtzIHRyYXZlbGluZyBhbG9uZyBwcmltZWQgb3IgYWN0aXZlIHdpcmVzXG4gICAgICBpZiAoKGVkZ2UucHJpbWVkIHx8IGVkZ2UuZmlyZWRMYXN0VHVybikgJiYgIWZyb3plbiAmJiAhYm90aFBlYWNlZnVsVHJlYXR5KSB7XG4gICAgICAgIGNvbnN0IHNwYXJrQ291bnQgPSAzO1xuICAgICAgICBjb25zdCBmb3J3YXJkID0gYS5sZXZlbCA+PSBiLmxldmVsO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNwYXJrQ291bnQ7IGkrKykge1xuICAgICAgICAgIGxldCB0ID0gKHRoaXMuZWxhcHNlZCAqIDAuNzUgKyBpIC8gc3BhcmtDb3VudCkgJSAxO1xuICAgICAgICAgIGlmICghZm9yd2FyZCkgdCA9IDEgLSB0O1xuICAgICAgICAgIGNvbnN0IHN4ID0gUGhhc2VyLk1hdGguTGluZWFyKHBhLngsIHBiLngsIHQpO1xuICAgICAgICAgIGNvbnN0IHN5ID0gUGhhc2VyLk1hdGguTGluZWFyKHBhLnksIHBiLnksIHQpO1xuICAgICAgICAgIHRoaXMuc3BhcmtHcmFwaGljcy5maWxsU3R5bGUoMHhmZmU3YTMsIDAuOTUpO1xuICAgICAgICAgIHRoaXMuc3BhcmtHcmFwaGljcy5maWxsQ2lyY2xlKHN4LCBzeSwgNC40KTtcbiAgICAgICAgICB0aGlzLnNwYXJrR3JhcGhpY3MuZmlsbFN0eWxlKGVkZ2UuZmlyZWRMYXN0VHVybiA/IDB4ZmYzODI5IDogMHhmZjhjMmIsIDAuNDUpO1xuICAgICAgICAgIHRoaXMuc3BhcmtHcmFwaGljcy5maWxsQ2lyY2xlKHN4LCBzeSwgOS41KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlZGdlLnJldmVhbGVkICYmICFib3RoUGVhY2VmdWxUcmVhdHkpIHtcbiAgICAgICAgLy8gR2VudGxlIGlkbGUgYnJhc3MgdGVsZWdyYXBoIHB1bHNlXG4gICAgICAgIGNvbnN0IHQgPSAodGhpcy5lbGFwc2VkICogMC4yMiArIChlZGdlLmlkLmxlbmd0aCAlIDUpICogMC4yKSAlIDE7XG4gICAgICAgIGNvbnN0IHN4ID0gUGhhc2VyLk1hdGguTGluZWFyKHBhLngsIHBiLngsIHQpO1xuICAgICAgICBjb25zdCBzeSA9IFBoYXNlci5NYXRoLkxpbmVhcihwYS55LCBwYi55LCB0KTtcbiAgICAgICAgdGhpcy5zcGFya0dyYXBoaWNzLmZpbGxTdHlsZShmcm96ZW4gPyAweGE5ZTRmNSA6IDB4ZjJkMDdlLCAwLjUpO1xuICAgICAgICB0aGlzLnNwYXJrR3JhcGhpY3MuZmlsbENpcmNsZShzeCwgc3ksIDIuNik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RWRnZVBhdGgoXG4gICAgZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIGE6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSxcbiAgICBiOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0sXG4gICAgZGFzaGVkOiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIGlmICghZGFzaGVkKSB7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgZy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgZHggPSBiLnggLSBhLng7XG4gICAgY29uc3QgZHkgPSBiLnkgLSBhLnk7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBjb25zdCBkYXNoTGVuID0gMTA7XG4gICAgY29uc3QgZ2FwTGVuID0gODtcbiAgICBjb25zdCBzdGVwcyA9IE1hdGguZmxvb3IoZGlzdCAvIChkYXNoTGVuICsgZ2FwTGVuKSk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8PSBzdGVwczsgaSsrKSB7XG4gICAgICBjb25zdCB0MCA9IChpICogKGRhc2hMZW4gKyBnYXBMZW4pKSAvIE1hdGgubWF4KDEsIGRpc3QpO1xuICAgICAgY29uc3QgdDEgPSBNYXRoLm1pbigxLCAoaSAqIChkYXNoTGVuICsgZ2FwTGVuKSArIGRhc2hMZW4pIC8gTWF0aC5tYXgoMSwgZGlzdCkpO1xuICAgICAgaWYgKHQwID49IDEpIGJyZWFrO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKGEueCArIGR4ICogdDAsIGEueSArIGR5ICogdDApO1xuICAgICAgZy5saW5lVG8oYS54ICsgZHggKiB0MSwgYS55ICsgZHkgKiB0MSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEdXN0TW90ZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoIHx8IDEyODA7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0IHx8IDcyMDtcbiAgICB0aGlzLm1vdGVHcmFwaGljcy5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMubW90ZXMpIHtcbiAgICAgIG0ueCArPSBtLnZ4ICogZHQ7XG4gICAgICBtLnkgKz0gbS52eSAqIGR0O1xuICAgICAgaWYgKG0ueSA8IC0wLjAyKSB7XG4gICAgICAgIG0ueSA9IDEuMDI7XG4gICAgICAgIG0ueCA9IE1hdGgucmFuZG9tKCk7XG4gICAgICB9XG4gICAgICBpZiAobS54IDwgLTAuMDIpIG0ueCA9IDEuMDI7XG4gICAgICBpZiAobS54ID4gMS4wMikgbS54ID0gLTAuMDI7XG5cbiAgICAgIHRoaXMubW90ZUdyYXBoaWNzLmZpbGxTdHlsZSgweGY1ZGM5ZCwgbS5hbHBoYSk7XG4gICAgICB0aGlzLm1vdGVHcmFwaGljcy5maWxsQ2lyY2xlKG0ueCAqIHcsIG0ueSAqIGgsIG0ucik7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgRFlOQU1JQ19DUklTRVMsXG4gIElOSVRJQUxfUE9XRVJTLFxuICBJTklUSUFMX1RSRUFUSUVTLFxuICBNT0JJTElaQVRJT05fTEFCRUxTLFxuICBQT1dFUl9PUkRFUixcbiAgU0NIRURVTEVEX0NSSVNFUyxcbiAgZm9ybWF0Q3Jpc2lzRGF0ZSxcbn0gZnJvbSAnLi4vZGF0YS9zY2VuYXJpbyc7XG5pbXBvcnQgdHlwZSB7XG4gIERlZmlhbmNlS2luZCxcbiAgRGlzcGF0Y2hOb3RpY2UsXG4gIEdhbWVTdGF0ZSxcbiAgTW9iaWxpemF0aW9uTGV2ZWwsXG4gIFBvd2VySWQsXG4gIFBvd2VyU3RhdGUsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBBY3Rpb25GZWVkYmFjayB7XG4gIG9rOiBib29sZWFuO1xuICBzZng6ICd0ZWxlZ3JhcGgnIHwgJ3N0YW1wJyB8ICdkaWFsQ2x1bmsnIHwgJ2FsYXJtJyB8ICdzdW1taXQnIHwgJ3BhZ2VUdXJuJyB8ICdjbGljayc7XG4gIG1lc3NhZ2U6IHN0cmluZztcbiAgZGVmaWFuY2U/OiBEZWZpYW5jZUtpbmQ7XG4gIGVzY2FsYXRlZFBvd2Vycz86IFBvd2VySWRbXTtcbiAgZmlyZWRUcmVhdGllcz86IHN0cmluZ1tdO1xufVxuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgdikpO1xufVxuXG5mdW5jdGlvbiBuZXh0UmFuZChzdGF0ZTogR2FtZVN0YXRlKTogbnVtYmVyIHtcbiAgLy8gRGV0ZXJtaW5pc3RpYyBNdWxiZXJyeTMyIHN0ZXBcbiAgbGV0IHQgPSAoc3RhdGUucm5nU3RhdGUgKz0gMHg2ZDJiNzlmNSk7XG4gIHQgPSBNYXRoLmltdWwodCBeICh0ID4+PiAxNSksIHQgfCAxKTtcbiAgdCBePSB0ICsgTWF0aC5pbXVsKHQgXiAodCA+Pj4gNyksIHQgfCA2MSk7XG4gIHJldHVybiAoKHQgXiAodCA+Pj4gMTQpKSA+Pj4gMCkgLyA0Mjk0OTY3Mjk2O1xufVxuXG5mdW5jdGlvbiBwdXNoTm90aWNlKFxuICBzdGF0ZTogR2FtZVN0YXRlLFxuICBub3RpY2U6IE9taXQ8RGlzcGF0Y2hOb3RpY2UsICdpZCcgfCAnZGF5JyB8ICdkYXRlTGFiZWwnPixcbiAgc2V0QXNDdXJyZW50ID0gdHJ1ZVxuKTogRGlzcGF0Y2hOb3RpY2Uge1xuICBjb25zdCBmdWxsOiBEaXNwYXRjaE5vdGljZSA9IHtcbiAgICBpZDogc3RhdGUubmV4dE5vdGljZUlkKyssXG4gICAgZGF5OiBzdGF0ZS5kYXksXG4gICAgZGF0ZUxhYmVsOiBzdGF0ZS5kYXRlTGFiZWwsXG4gICAgLi4ubm90aWNlLFxuICB9O1xuICBzdGF0ZS5oaXN0b3J5LnVuc2hpZnQoZnVsbCk7XG4gIGlmIChzdGF0ZS5oaXN0b3J5Lmxlbmd0aCA+IDI0KSBzdGF0ZS5oaXN0b3J5LnBvcCgpO1xuICBpZiAoc2V0QXNDdXJyZW50KSB7XG4gICAgc3RhdGUuY3VycmVudERpc3BhdGNoID0gZnVsbDtcbiAgfVxuICByZXR1cm4gZnVsbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVTY29yZShzdGF0ZTogR2FtZVN0YXRlKTogbnVtYmVyIHtcbiAgY29uc3QgcGVhY2VEYXlzQm9udXMgPSAoc3RhdGUuZGF5IC0gMSkgKiA0NTtcbiAgY29uc3QgZGV0ZXJyZW5jZUJvbnVzID0gc3RhdGUuZGV0ZXJyZW5jZUNvdW50ICogMzUwO1xuICBjb25zdCBwcmVzdGlnZUJvbnVzID0gTWF0aC5yb3VuZChzdGF0ZS5wcmVzdGlnZSAqIDQpO1xuICBjb25zdCBzdGFiaWxpdHlCb251cyA9IE1hdGgucm91bmQoc3RhdGUuc3RhYmlsaXR5ICogMyk7XG4gIGNvbnN0IGxvd1RlbnNpb25Cb251cyA9IE1hdGgucm91bmQoKDEwMCAtIHN0YXRlLnRlbnNpb24pICogNSk7XG4gIGNvbnN0IHZpY3RvcnlCb251cyA9XG4gICAgc3RhdGUub3V0Y29tZSA9PT0gJ3ZpY3RvcnlfZGV0ZXJyZW5jZSdcbiAgICAgID8gMTIwMFxuICAgICAgOiBzdGF0ZS5vdXRjb21lID09PSAndmljdG9yeV9wZWFjZSdcbiAgICAgID8gOTAwXG4gICAgICA6IDA7XG4gIHJldHVybiBNYXRoLm1heChcbiAgICAwLFxuICAgIHBlYWNlRGF5c0JvbnVzICtcbiAgICAgIGRldGVycmVuY2VCb251cyArXG4gICAgICBwcmVzdGlnZUJvbnVzICtcbiAgICAgIHN0YWJpbGl0eUJvbnVzICtcbiAgICAgIGxvd1RlbnNpb25Cb251cyArXG4gICAgICB2aWN0b3J5Qm9udXNcbiAgKTtcbn1cblxuLyoqXG4gKiBSZWNvbXB1dGVzIHdoaWNoIHRyZWF0eSB3aXJlcyBhcmUgY3VycmVudGx5IHByaW1lZCB0byB0cmlnZ2VyIGFuIGFsbGlhbmNlXG4gKiBkb21pbm8gb24gdGhlIG5leHQgZGF5IHRyYW5zaXRpb24sIHNvIHRoZSBtYXAgY2FuIHZpc3VhbGx5IHRlbGVncmFwaCB0aGVtLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVjb21wdXRlUHJpbWVkQ2hhaW5zKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBpZCBvZiBQT1dFUl9PUkRFUikge1xuICAgIGNvbnN0IHAgPSBzdGF0ZS5wb3dlcnNbaWRdO1xuICAgIHAucHJpbWVkTmV4dFR1cm4gPSBmYWxzZTtcbiAgICBwLnByaW1lZEJ5ID0gW107XG4gIH1cblxuICBmb3IgKGNvbnN0IGVkZ2Ugb2Ygc3RhdGUudHJlYXRpZXMpIHtcbiAgICBlZGdlLnByaW1lZCA9IGZhbHNlO1xuICAgIGlmIChzdGF0ZS5zdW1taXRGcmVlemVUdXJucyA+IDApIGNvbnRpbnVlO1xuXG4gICAgY29uc3QgYSA9IHN0YXRlLnBvd2Vyc1tlZGdlLmZyb21dO1xuICAgIGNvbnN0IGIgPSBzdGF0ZS5wb3dlcnNbZWRnZS50b107XG5cbiAgICAvLyBDaGVjayBmcm9tIC0+IHRvXG4gICAgaWYgKFxuICAgICAgYS5sZXZlbCA+PSBlZGdlLnRyaWdnZXJMZXZlbCAmJlxuICAgICAgYi5sZXZlbCA8IE1hdGgubWluKDMsIGEubGV2ZWwpICYmXG4gICAgICBiLmNvb2xpbmdPZmZUdXJucyA9PT0gMCAmJlxuICAgICAgIWIuZGV0ZXJyZW5jZVNpZ25lZFxuICAgICkge1xuICAgICAgZWRnZS5wcmltZWQgPSB0cnVlO1xuICAgICAgYi5wcmltZWROZXh0VHVybiA9IHRydWU7XG4gICAgICBpZiAoIWIucHJpbWVkQnkuaW5jbHVkZXMoYS5pZCkpIGIucHJpbWVkQnkucHVzaChhLmlkKTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayB0byAtPiBmcm9tIGlmIGJpZGlyZWN0aW9uYWxcbiAgICBpZiAoXG4gICAgICBlZGdlLmJpZGlyZWN0aW9uYWwgJiZcbiAgICAgIGIubGV2ZWwgPj0gZWRnZS50cmlnZ2VyTGV2ZWwgJiZcbiAgICAgIGEubGV2ZWwgPCBNYXRoLm1pbigzLCBiLmxldmVsKSAmJlxuICAgICAgYS5jb29saW5nT2ZmVHVybnMgPT09IDAgJiZcbiAgICAgICFhLmRldGVycmVuY2VTaWduZWRcbiAgICApIHtcbiAgICAgIGVkZ2UucHJpbWVkID0gdHJ1ZTtcbiAgICAgIGEucHJpbWVkTmV4dFR1cm4gPSB0cnVlO1xuICAgICAgaWYgKCFhLnByaW1lZEJ5LmluY2x1ZGVzKGIuaWQpKSBhLnByaW1lZEJ5LnB1c2goYi5pZCk7XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsU3RhdGUoc2VlZCA9IDE5MTQwNjI4KTogR2FtZVN0YXRlIHtcbiAgY29uc3QgcG93ZXJzID0ge30gYXMgUmVjb3JkPFBvd2VySWQsIFBvd2VyU3RhdGU+O1xuICBmb3IgKGNvbnN0IGNmZyBvZiBJTklUSUFMX1BPV0VSUykge1xuICAgIHBvd2Vyc1tjZmcuaWRdID0ge1xuICAgICAgaWQ6IGNmZy5pZCxcbiAgICAgIG5hbWU6IGNmZy5uYW1lLFxuICAgICAgY2FwaXRhbDogY2ZnLmNhcGl0YWwsXG4gICAgICBibG9jazogY2ZnLmJsb2NrLFxuICAgICAgbng6IGNmZy5ueCxcbiAgICAgIG55OiBjZmcubnksXG4gICAgICBsZXZlbDogY2ZnLmluaXRpYWxMZXZlbCxcbiAgICAgIGNvb2xpbmdPZmZUdXJuczogMCxcbiAgICAgIHJhaWxUdXJuczogMCxcbiAgICAgIGRldGVycmVuY2VTaWduZWQ6IGZhbHNlLFxuICAgICAgZGVmaWVkVG9kYXk6IGZhbHNlLFxuICAgICAgcHJpbWVkTmV4dFR1cm46IGZhbHNlLFxuICAgICAgcHJpbWVkQnk6IFtdLFxuICAgICAgYWNjZW50Q29sb3I6IGNmZy5hY2NlbnRDb2xvcixcbiAgICAgIGJhZGdlSGV4OiBjZmcuYmFkZ2VIZXgsXG4gICAgfTtcbiAgfVxuXG4gIGNvbnN0IGRhdGVJbmZvID0gZm9ybWF0Q3Jpc2lzRGF0ZSgxKTtcbiAgY29uc3Qgb3BlbmluZyA9IFNDSEVEVUxFRF9DUklTRVNbMF07XG5cbiAgY29uc3QgaW5pdGlhbERpc3BhdGNoOiBEaXNwYXRjaE5vdGljZSA9IHtcbiAgICBpZDogMSxcbiAgICBkYXk6IDEsXG4gICAgZGF0ZUxhYmVsOiBkYXRlSW5mby5kYXRlTGFiZWwsXG4gICAgdGFnOiAnSU5DT01JTkcgV0lSRScsXG4gICAgY2F1c2U6IG9wZW5pbmcuY2F1c2UsXG4gICAgaGVhZGxpbmU6IG9wZW5pbmcuaGVhZGxpbmUsXG4gICAgYm9keTogb3BlbmluZy5ib2R5LFxuICAgIHRvbmU6ICdjcmlzaXMnLFxuICB9O1xuXG4gIGNvbnN0IHN0YXRlOiBHYW1lU3RhdGUgPSB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIG91dGNvbWU6IG51bGwsXG4gICAgb3V0Y29tZVRpdGxlOiAnJyxcbiAgICBvdXRjb21lU3VtbWFyeTogJycsXG4gICAgZGF5OiAxLFxuICAgIG1heERheXM6IDM3LFxuICAgIGRhdGVMYWJlbDogZGF0ZUluZm8uZGF0ZUxhYmVsLFxuICAgIG1vbnRoTGFiZWw6IGRhdGVJbmZvLm1vbnRoTGFiZWwsXG4gICAgZGF5TnVtYmVyTGFiZWw6IGRhdGVJbmZvLmRheU51bWJlckxhYmVsLFxuICAgIHRlbnNpb246IDI2LFxuICAgIHN0YWJpbGl0eTogNzQsXG4gICAgcHJlc3RpZ2U6IDY1LFxuICAgIGFwOiAzLFxuICAgIG1heEFwOiAzLFxuICAgIG5leHRUdXJuQXBNb2Q6IDAsXG4gICAgc3VtbWl0RnJlZXplVHVybnM6IDAsXG4gICAgc3VtbWl0Q29vbGRvd246IDAsXG4gICAgZGV0ZXJyZW5jZUNvdW50OiAwLFxuICAgIGRldGVycmVuY2VHb2FsOiA0LFxuICAgIHNjb3JlOiAwLFxuICAgIHNlbGVjdGVkUG93ZXI6ICdhdXN0cmlhJyxcbiAgICBwb3dlcnMsXG4gICAgdHJlYXRpZXM6IElOSVRJQUxfVFJFQVRJRVMubWFwKCh0KSA9PiAoeyAuLi50IH0pKSxcbiAgICBjdXJyZW50RGlzcGF0Y2g6IGluaXRpYWxEaXNwYXRjaCxcbiAgICBkZWZpYW5jZUJhbm5lcjogbnVsbCxcbiAgICBoaXN0b3J5OiBbaW5pdGlhbERpc3BhdGNoXSxcbiAgICBybmdTdGF0ZTogc2VlZCxcbiAgICBuZXh0Tm90aWNlSWQ6IDIsXG4gICAgdXNlZEV2ZW50SWRzOiBbb3BlbmluZy5pZF0sXG4gICAgcGF1c2VkOiBmYWxzZSxcbiAgfTtcblxuICByZWNvbXB1dGVQcmltZWRDaGFpbnMoc3RhdGUpO1xuICBzdGF0ZS5zY29yZSA9IGNvbXB1dGVTY29yZShzdGF0ZSk7XG4gIHJldHVybiBzdGF0ZTtcbn1cblxuZnVuY3Rpb24gY2hlY2tFbmRDb25kaXRpb25zKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgLy8gVmljdG9yeSAxOiBQZXJtYW5lbnQgRGV0ZXJyZW5jZSBUcmVhdGllc1xuICBpZiAoc3RhdGUuZGV0ZXJyZW5jZUNvdW50ID49IHN0YXRlLmRldGVycmVuY2VHb2FsKSB7XG4gICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICBzdGF0ZS5vdXRjb21lID0gJ3ZpY3RvcnlfZGV0ZXJyZW5jZSc7XG4gICAgc3RhdGUub3V0Y29tZVRpdGxlID0gJ1BFUk1BTkVOVCBERVRFUlJFTkNFIEFDSElFVkVEJztcbiAgICBzdGF0ZS5vdXRjb21lU3VtbWFyeSA9IGBCeSAke3N0YXRlLmRhdGVMYWJlbH0sIHlvdSBmb3JnZWQgJHtzdGF0ZS5kZXRlcnJlbmNlQ291bnR9IGJpbmRpbmcgZGV0ZXJyZW5jZSBhY2NvcmRzIGFjcm9zcyBFdXJvcGVcdTIwMTlzIHJpdmFsIGJsb2NzXHUyMDE0cGVybWFuZW50bHkgc25hcHBpbmcgdGhlIGFsbGlhbmNlIGRvbWlub2VzIGJlZm9yZSB0aGUgdHJhaW5zIGNvdWxkIHJvbGwuYDtcbiAgICBzdGF0ZS5zY29yZSA9IGNvbXB1dGVTY29yZShzdGF0ZSk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgLy8gRGVmZWF0IDE6IENhYmluZXQgQ29sbGFwc2VcbiAgaWYgKHN0YXRlLnN0YWJpbGl0eSA8PSAwKSB7XG4gICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICBzdGF0ZS5vdXRjb21lID0gJ2RlZmVhdF9jb2xsYXBzZSc7XG4gICAgc3RhdGUub3V0Y29tZVRpdGxlID0gJ0ZPUkVJR04gT0ZGSUNFIE9WRVJUSFJPV04nO1xuICAgIHN0YXRlLm91dGNvbWVTdW1tYXJ5ID0gYE9uICR7c3RhdGUuZGF0ZUxhYmVsfSwgZG9tZXN0aWMgd2FyLWZldmVyIGFuZCBzZW5zYXRpb25hbCBwcmVzcyBvdXRyYWdlIHRvcHBsZWQgdGhlIG1vZGVyYXRlIGNhYmluZXQuIEhhcmRsaW5lcnMgc2VpemVkIHRoZSB0ZWxlZ3JhcGggZGVzayBhbmQgb3JkZXJlZCBnZW5lcmFsIG1vYmlsaXphdGlvbi5gO1xuICAgIHN0YXRlLnNjb3JlID0gY29tcHV0ZVNjb3JlKHN0YXRlKTtcbiAgICByZXR1cm47XG4gIH1cblxuICAvLyBEZWZlYXQgMjogQ29udGluZW50LXdpZGUgV2FyXG4gIGNvbnN0IGZ1bGxXYXJQb3dlcnMgPSBQT1dFUl9PUkRFUi5maWx0ZXIoKGlkKSA9PiBzdGF0ZS5wb3dlcnNbaWRdLmxldmVsID49IDMpO1xuICBjb25zdCBlbnRlbnRlQXRXYXIgPVxuICAgIHN0YXRlLnBvd2Vycy5ydXNzaWEubGV2ZWwgPj0gMyB8fFxuICAgIHN0YXRlLnBvd2Vycy5mcmFuY2UubGV2ZWwgPj0gMyB8fFxuICAgIHN0YXRlLnBvd2Vycy5icml0YWluLmxldmVsID49IDM7XG4gIGNvbnN0IGNlbnRyYWxBdFdhciA9XG4gICAgc3RhdGUucG93ZXJzLmdlcm1hbnkubGV2ZWwgPj0gMyB8fCBzdGF0ZS5wb3dlcnMuYXVzdHJpYS5sZXZlbCA+PSAzO1xuXG4gIGlmIChcbiAgICBmdWxsV2FyUG93ZXJzLmxlbmd0aCA+PSA0IHx8XG4gICAgKHN0YXRlLnRlbnNpb24gPj0gMTAwICYmIGZ1bGxXYXJQb3dlcnMubGVuZ3RoID49IDMpIHx8XG4gICAgKGZ1bGxXYXJQb3dlcnMubGVuZ3RoID49IDMgJiYgZW50ZW50ZUF0V2FyICYmIGNlbnRyYWxBdFdhciAmJiBzdGF0ZS50ZW5zaW9uID49IDg4KVxuICApIHtcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHN0YXRlLm91dGNvbWUgPSAnZGVmZWF0X3dhcic7XG4gICAgc3RhdGUub3V0Y29tZVRpdGxlID0gJ1RIRSBMQU1QUyBHTyBPVVQgQUNST1NTIEVVUk9QRSc7XG4gICAgc3RhdGUub3V0Y29tZVN1bW1hcnkgPSBgQnkgJHtzdGF0ZS5kYXRlTGFiZWx9LCByaWdpZCByYWlsd2F5IHRpbWV0YWJsZXMgYW5kIGludGVybG9ja2luZyB0cmVhdGllcyBwdWxsZWQgJHtmdWxsV2FyUG93ZXJzLmxlbmd0aH0gcG93ZXJzIGludG8gRnVsbCBNb2JpbGl6YXRpb24uIEEgcmVnaW9uYWwgQmFsa2FuIGNyaXNpcyBlc2NhbGF0ZWQgaW50byBjb250aW5lbnQtd2lkZSB3YXIuYDtcbiAgICBzdGF0ZS5zY29yZSA9IGNvbXB1dGVTY29yZShzdGF0ZSk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgLy8gVmljdG9yeSAyOiBTdXJ2aXZlZCB0byBEYXkgMzcgRGVhZGxpbmVcbiAgaWYgKHN0YXRlLmRheSA+PSBzdGF0ZS5tYXhEYXlzKSB7XG4gICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICBzdGF0ZS5vdXRjb21lID0gJ3ZpY3RvcnlfcGVhY2UnO1xuICAgIHN0YXRlLm91dGNvbWVUaXRsZSA9ICdDUklTSVMgREVGVVNFRCBcdTIwMTQgUEVBQ0UgUFJFU0VSVkVEJztcbiAgICBzdGF0ZS5vdXRjb21lU3VtbWFyeSA9IGBBdWd1c3QgMywgMTkxNCBwYXNzZXMgd2l0aG91dCBjb250aW5lbnQtd2lkZSB3YXIhIFRocm91Z2ggc3RlYWR5IHRlbGVncmFwaCBkaXBsb21hY3ksIGNvb2xpbmctb2ZmIHNlYWxzLCBhbmQgZW1lcmdlbmN5IHN1bW1pdHMsIHlvdSBoZWxkIHRoZSBFdXJvcGVhbiBjb25jZXJ0IHRvZ2V0aGVyIGFjcm9zcyBhbGwgMzcgZGF5cy5gO1xuICAgIHN0YXRlLnNjb3JlID0gY29tcHV0ZVNjb3JlKHN0YXRlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiB0cmlnZ2VyUml2YWxEZWZpYW5jZShzdGF0ZTogR2FtZVN0YXRlLCB0YXJnZXQ6IFBvd2VyU3RhdGUpOiBEZWZpYW5jZUtpbmQge1xuICB0YXJnZXQuZGVmaWVkVG9kYXkgPSB0cnVlO1xuICBjb25zdCByb2xsID0gbmV4dFJhbmQoc3RhdGUpO1xuICBsZXQga2luZDogRGVmaWFuY2VLaW5kO1xuICBsZXQgaGVhZGxpbmU6IHN0cmluZztcbiAgbGV0IGJvZHk6IHN0cmluZztcblxuICBpZiAocm9sbCA8IDAuMjgpIHtcbiAgICBraW5kID0gJ3ByZXN0aWdlX3BlbmFsdHknO1xuICAgIHN0YXRlLnByZXN0aWdlID0gY2xhbXAoc3RhdGUucHJlc3RpZ2UgLSAxMCwgMCwgMTAwKTtcbiAgICBoZWFkbGluZSA9IGAke3RhcmdldC5uYW1lfSBSZWplY3RzIEZvcmVpZ24gT2ZmaWNlIFdpcmVgO1xuICAgIGJvZHkgPSBgJHt0YXJnZXQuY2FwaXRhbH0gZGlzbWlzc2VzIHlvdXIgYXBwZWFsIGFzIG1lZGRsaW5nLCBjb3N0aW5nIC0xMCBEaXBsb21hdGljIFByZXN0aWdlLmA7XG4gIH0gZWxzZSBpZiAocm9sbCA8IDAuNTYpIHtcbiAgICBraW5kID0gJ2FjY2VsZXJhdGVkX21vYmlsaXphdGlvbic7XG4gICAgaWYgKHRhcmdldC5sZXZlbCA8IDMgJiYgc3RhdGUuc3VtbWl0RnJlZXplVHVybnMgPT09IDApIHtcbiAgICAgIHRhcmdldC5sZXZlbCA9ICh0YXJnZXQubGV2ZWwgKyAxKSBhcyBNb2JpbGl6YXRpb25MZXZlbDtcbiAgICAgIGlmICh0YXJnZXQubGV2ZWwgPT09IDIpIHRhcmdldC5yYWlsVHVybnMgPSAxO1xuICAgIH1cbiAgICBzdGF0ZS50ZW5zaW9uID0gY2xhbXAoc3RhdGUudGVuc2lvbiArIDcsIDAsIDEwMCk7XG4gICAgaGVhZGxpbmUgPSBgJHt0YXJnZXQubmFtZX0gRGVmaWVzIERlLUVzY2FsYXRpb24hYDtcbiAgICBib2R5ID0gYEhhd2tpc2ggbWluaXN0ZXJzIGluICR7dGFyZ2V0LmNhcGl0YWx9IGFjY2VsZXJhdGUgcmFpbHdheSByZWFkaW5lc3MgdG8gJHtNT0JJTElaQVRJT05fTEFCRUxTW3RhcmdldC5sZXZlbF19ICgrNyBUZW5zaW9uKS5gO1xuICB9IGVsc2UgaWYgKHJvbGwgPCAwLjgwKSB7XG4gICAga2luZCA9ICdzZWNyZXRfYmFja2NoYW5uZWwnO1xuICAgIGNvbnN0IGhpZGRlbiA9IHN0YXRlLnRyZWF0aWVzLmZpbmQoKHQpID0+ICF0LnJldmVhbGVkKTtcbiAgICBpZiAoaGlkZGVuKSB7XG4gICAgICBoaWRkZW4ucmV2ZWFsZWQgPSB0cnVlO1xuICAgICAgaGVhZGxpbmUgPSBgU2VjcmV0IEJhY2tjaGFubmVsIExlYWs6ICR7aGlkZGVuLmxhYmVsfWA7XG4gICAgICBib2R5ID0gYCR7dGFyZ2V0Lm5hbWV9IHF1aWV0bHkgaW52b2tlcyAke2hpZGRlbi5sYWJlbH0hIFRoZSBoaWRkZW4gYnJhc3Mgd2lyZSBpcyBub3cgZXhwb3NlZCBvbiB0aGUgbWFwLmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHN0YXRlLnRlbnNpb24gPSBjbGFtcChzdGF0ZS50ZW5zaW9uICsgNiwgMCwgMTAwKTtcbiAgICAgIGhlYWRsaW5lID0gYCR7dGFyZ2V0Lm5hbWV9IFNlbmRzIFNlY3JldCBBbGx5IEFwcGVhbGA7XG4gICAgICBib2R5ID0gYCR7dGFyZ2V0LmNhcGl0YWx9IGRpc3BhdGNoZXMgY29kZWQgcGxlYXMgdG8gaXRzIGJsb2MgcGFydG5lcnMgKCs2IEdsb2JhbCBUZW5zaW9uKS5gO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBraW5kID0gJ3NldmVyZWRfdHJhZGUnO1xuICAgIHN0YXRlLnN0YWJpbGl0eSA9IGNsYW1wKHN0YXRlLnN0YWJpbGl0eSAtIDksIDAsIDEwMCk7XG4gICAgc3RhdGUubmV4dFR1cm5BcE1vZCA9IE1hdGgubWF4KC0xLCBzdGF0ZS5uZXh0VHVybkFwTW9kIC0gMSk7XG4gICAgaGVhZGxpbmUgPSBgJHt0YXJnZXQubmFtZX0gU2V2ZXJzIEZyb250aWVyIFRyYWRlIExpbmtzYDtcbiAgICBib2R5ID0gYENyb3NzLWJvcmRlciByYWlsIGNvbW1lcmNlIGhhbHRzIGluIHJldGFsaWF0aW9uICgtOSBQdWJsaWMgU3RhYmlsaXR5LCAtMSBBUCB0b21vcnJvdykuYDtcbiAgfVxuXG4gIHN0YXRlLmRlZmlhbmNlQmFubmVyID0gcHVzaE5vdGljZShcbiAgICBzdGF0ZSxcbiAgICB7XG4gICAgICB0YWc6ICdSSVZBTCBERUZJQU5DRScsXG4gICAgICBjYXVzZTogJ0FMTElBTkNFUycsXG4gICAgICBoZWFkbGluZSxcbiAgICAgIGJvZHksXG4gICAgICB0b25lOiAnZGVmaWFuY2UnLFxuICAgIH0sXG4gICAgZmFsc2VcbiAgKTtcbiAgcmV0dXJuIGtpbmQ7XG59XG5cbi8qKiAxQS4gU2VuZCBUZWxlZ3JhbTogQ29vbGluZy1PZmYgQ2xhdXNlICgxIEFQKSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFjdGlvbkNvb2xpbmdPZmYoc3RhdGU6IEdhbWVTdGF0ZSwgcG93ZXJJZDogUG93ZXJJZCk6IEFjdGlvbkZlZWRiYWNrIHtcbiAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBzZng6ICdjbGljaycsIG1lc3NhZ2U6ICdDcmlzaXMgbm90IGFjdGl2ZS4nIH07XG4gIH1cbiAgY29uc3QgcCA9IHN0YXRlLnBvd2Vyc1twb3dlcklkXTtcbiAgaWYgKHN0YXRlLmFwIDwgMSkge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgc2Z4OiAnY2xpY2snLCBtZXNzYWdlOiAnTm90IGVub3VnaCBEaXBsb21hdGljIENhcGl0YWwgKDEgQVAgbmVlZGVkKS4nIH07XG4gIH1cbiAgaWYgKHAuZGV0ZXJyZW5jZVNpZ25lZCkge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgc2Z4OiAnY2xpY2snLCBtZXNzYWdlOiBgJHtwLm5hbWV9IGFscmVhZHkgaGFzIGEgcGVybWFuZW50IERldGVycmVuY2UgVHJlYXR5LmAgfTtcbiAgfVxuICBpZiAocC5jb29saW5nT2ZmVHVybnMgPj0gMikge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgc2Z4OiAnY2xpY2snLCBtZXNzYWdlOiBgJHtwLm5hbWV9IGFscmVhZHkgaG9sZHMgYSBmcmVzaCBDb29saW5nLU9mZiBTZWFsLmAgfTtcbiAgfVxuXG4gIHN0YXRlLmFwIC09IDE7XG4gIHAuY29vbGluZ09mZlR1cm5zID0gMjtcbiAgc3RhdGUudGVuc2lvbiA9IGNsYW1wKHN0YXRlLnRlbnNpb24gLSAzLCAwLCAxMDApO1xuICBzdGF0ZS5wcmVzdGlnZSA9IGNsYW1wKHN0YXRlLnByZXN0aWdlICsgMiwgMCwgMTAwKTtcbiAgc3RhdGUuZGVmaWFuY2VCYW5uZXIgPSBudWxsO1xuXG4gIHB1c2hOb3RpY2Uoc3RhdGUsIHtcbiAgICB0YWc6ICdDT09MSU5HLU9GRiBTRUFMJyxcbiAgICBjYXVzZTogJ0FMTElBTkNFUycsXG4gICAgaGVhZGxpbmU6IGBDb29saW5nLU9mZiBDbGF1c2UgU3RhbXBlZCBmb3IgJHtwLm5hbWV9YCxcbiAgICBib2R5OiBgJHtwLmNhcGl0YWx9IGFncmVlcyB0byBhIDItZGF5IHRlbGVncmFwaCBwYXVzZS4gSW5jb21pbmcgYWxsaWFuY2UgZG9taW5vZXMgYW5kIHJhaWwgZXNjYWxhdGlvbnMgYXJlIGJsb2NrZWQuYCxcbiAgICB0b25lOiAnZGlwbG9tYWN5JyxcbiAgfSk7XG5cbiAgcmVjb21wdXRlUHJpbWVkQ2hhaW5zKHN0YXRlKTtcbiAgc3RhdGUuc2NvcmUgPSBjb21wdXRlU2NvcmUoc3RhdGUpO1xuICByZXR1cm4geyBvazogdHJ1ZSwgc2Z4OiAnc3RhbXAnLCBtZXNzYWdlOiBgQ29vbGluZy1PZmYgU2VhbCBhcHBsaWVkIHRvICR7cC5uYW1lfS5gIH07XG59XG5cbi8qKiAxQi4gU2VuZCBUZWxlZ3JhbTogRGUtZXNjYWxhdGUgRGlzcGF0Y2ggKDIgQVApICovXG5leHBvcnQgZnVuY3Rpb24gYWN0aW9uRGVlc2NhbGF0ZShzdGF0ZTogR2FtZVN0YXRlLCBwb3dlcklkOiBQb3dlcklkKTogQWN0aW9uRmVlZGJhY2sge1xuICBpZiAoc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHNmeDogJ2NsaWNrJywgbWVzc2FnZTogJ0NyaXNpcyBub3QgYWN0aXZlLicgfTtcbiAgfVxuICBjb25zdCBwID0gc3RhdGUucG93ZXJzW3Bvd2VySWRdO1xuICBpZiAoc3RhdGUuYXAgPCAyKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBzZng6ICdjbGljaycsIG1lc3NhZ2U6ICdOZWVkcyAyIEFQIHRvIHNlbmQgYSBEZS1lc2NhbGF0aW9uIERpc3BhdGNoLicgfTtcbiAgfVxuICBpZiAocC5sZXZlbCA9PT0gMCkge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgc2Z4OiAnY2xpY2snLCBtZXNzYWdlOiBgJHtwLm5hbWV9IGlzIGFscmVhZHkgYXQgUGVhY2UgKDApLmAgfTtcbiAgfVxuICBpZiAocC5sZXZlbCA9PT0gMyAmJiBzdGF0ZS5zdW1taXRGcmVlemVUdXJucyA9PT0gMCkge1xuICAgIHJldHVybiB7XG4gICAgICBvazogZmFsc2UsXG4gICAgICBzZng6ICdjbGljaycsXG4gICAgICBtZXNzYWdlOiBgJHtwLm5hbWV9IGlzIGF0IEZ1bGwgV2FyISBDb252ZW5lIGFuIEVtZXJnZW5jeSBTdW1taXQgZmlyc3QgdG8gcHVsbCBiYWNrLmAsXG4gICAgfTtcbiAgfVxuXG4gIHN0YXRlLmFwIC09IDI7XG4gIHN0YXRlLmRlZmlhbmNlQmFubmVyID0gbnVsbDtcblxuICAvLyBSaXNrIG9mIFJpdmFsIERlZmlhbmNlIHdoZW4gZ2xvYmFsIHRlbnNpb24gaXMgaGlnaCBhbmQgbm8gY29vbGluZy1vZmYvc3VtbWl0IGNvdmVyXG4gIGNvbnN0IGRlZmlhbmNlQ2hhbmNlID1cbiAgICBzdGF0ZS5zdW1taXRGcmVlemVUdXJucyA+IDAgfHwgcC5jb29saW5nT2ZmVHVybnMgPiAwXG4gICAgICA/IDAuMDRcbiAgICAgIDogY2xhbXAoKHN0YXRlLnRlbnNpb24gLSA0OCkgLyAxNDAsIDAsIDAuMzgpO1xuXG4gIGlmIChuZXh0UmFuZChzdGF0ZSkgPCBkZWZpYW5jZUNoYW5jZSkge1xuICAgIGNvbnN0IGtpbmQgPSB0cmlnZ2VyUml2YWxEZWZpYW5jZShzdGF0ZSwgcCk7XG4gICAgcmVjb21wdXRlUHJpbWVkQ2hhaW5zKHN0YXRlKTtcbiAgICBjaGVja0VuZENvbmRpdGlvbnMoc3RhdGUpO1xuICAgIHN0YXRlLnNjb3JlID0gY29tcHV0ZVNjb3JlKHN0YXRlKTtcbiAgICByZXR1cm4ge1xuICAgICAgb2s6IHRydWUsXG4gICAgICBzZng6ICdhbGFybScsXG4gICAgICBtZXNzYWdlOiBgJHtwLm5hbWV9IGRlZmllZCB0aGUgZGUtZXNjYWxhdGlvbiB3aXJlIWAsXG4gICAgICBkZWZpYW5jZToga2luZCxcbiAgICB9O1xuICB9XG5cbiAgcC5sZXZlbCA9IChwLmxldmVsIC0gMSkgYXMgTW9iaWxpemF0aW9uTGV2ZWw7XG4gIHAucmFpbFR1cm5zID0gMDtcbiAgc3RhdGUudGVuc2lvbiA9IGNsYW1wKHN0YXRlLnRlbnNpb24gLSA4LCAwLCAxMDApO1xuICBzdGF0ZS5wcmVzdGlnZSA9IGNsYW1wKHN0YXRlLnByZXN0aWdlICsgNCwgMCwgMTAwKTtcblxuICBwdXNoTm90aWNlKHN0YXRlLCB7XG4gICAgdGFnOiAnVEVMRUdSQVBIIFNFTlQnLFxuICAgIGNhdXNlOiAnTUlMSVRBUklTTScsXG4gICAgaGVhZGxpbmU6IGAke3AubmFtZX0gU3RlcHMgRG93biB0byAke01PQklMSVpBVElPTl9MQUJFTFNbcC5sZXZlbF19YCxcbiAgICBib2R5OiBgRGlyZWN0IGNpcGhlciB3aXJlcyB0byAke3AuY2FwaXRhbH0gc3RhbmQgZG93biBmcm9udGxpbmUgcmFpbHdheSBjYWRyZXMgKC04IFRlbnNpb24sICs0IFByZXN0aWdlKS5gLFxuICAgIHRvbmU6ICdkaXBsb21hY3knLFxuICB9KTtcblxuICByZWNvbXB1dGVQcmltZWRDaGFpbnMoc3RhdGUpO1xuICBzdGF0ZS5zY29yZSA9IGNvbXB1dGVTY29yZShzdGF0ZSk7XG4gIHJldHVybiB7IG9rOiB0cnVlLCBzZng6ICd0ZWxlZ3JhcGgnLCBtZXNzYWdlOiBgJHtwLm5hbWV9IHJlZHVjZWQgdG8gJHtNT0JJTElaQVRJT05fTEFCRUxTW3AubGV2ZWxdfS5gIH07XG59XG5cbi8qKiAxQy4gTmVnb3RpYXRlIFBlcm1hbmVudCBEZXRlcnJlbmNlIFRyZWF0eSAoMyBBUCwgUG93ZXIgYXQgTGV2ZWwgMC0xKSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFjdGlvbkRldGVycmVuY2VUcmVhdHkoc3RhdGU6IEdhbWVTdGF0ZSwgcG93ZXJJZDogUG93ZXJJZCk6IEFjdGlvbkZlZWRiYWNrIHtcbiAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBzZng6ICdjbGljaycsIG1lc3NhZ2U6ICdDcmlzaXMgbm90IGFjdGl2ZS4nIH07XG4gIH1cbiAgY29uc3QgcCA9IHN0YXRlLnBvd2Vyc1twb3dlcklkXTtcbiAgaWYgKHN0YXRlLmFwIDwgMykge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgc2Z4OiAnY2xpY2snLCBtZXNzYWdlOiAnTmVlZHMgMyBBUCB0byBuZWdvdGlhdGUgYSBQZXJtYW5lbnQgRGV0ZXJyZW5jZSBUcmVhdHkuJyB9O1xuICB9XG4gIGlmIChwLmRldGVycmVuY2VTaWduZWQpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHNmeDogJ2NsaWNrJywgbWVzc2FnZTogYCR7cC5uYW1lfSBoYXMgYWxyZWFkeSBzaWduZWQgYSBEZXRlcnJlbmNlIFRyZWF0eS5gIH07XG4gIH1cbiAgaWYgKHAubGV2ZWwgPiAxKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiBmYWxzZSxcbiAgICAgIHNmeDogJ2NsaWNrJyxcbiAgICAgIG1lc3NhZ2U6IGBEZS1lc2NhbGF0ZSAke3AubmFtZX0gdG8gQWxlcnQgKDEpIG9yIFBlYWNlICgwKSBiZWZvcmUgc2lnbmluZyBhIHRyZWF0eS5gLFxuICAgIH07XG4gIH1cblxuICBzdGF0ZS5hcCAtPSAzO1xuICBwLmRldGVycmVuY2VTaWduZWQgPSB0cnVlO1xuICBwLmxldmVsID0gMDtcbiAgcC5yYWlsVHVybnMgPSAwO1xuICBwLmNvb2xpbmdPZmZUdXJucyA9IDA7XG4gIHN0YXRlLmRldGVycmVuY2VDb3VudCArPSAxO1xuICBzdGF0ZS50ZW5zaW9uID0gY2xhbXAoc3RhdGUudGVuc2lvbiAtIDEyLCAwLCAxMDApO1xuICBzdGF0ZS5wcmVzdGlnZSA9IGNsYW1wKHN0YXRlLnByZXN0aWdlICsgMTAsIDAsIDEwMCk7XG4gIHN0YXRlLmRlZmlhbmNlQmFubmVyID0gbnVsbDtcblxuICBwdXNoTm90aWNlKHN0YXRlLCB7XG4gICAgdGFnOiAnREVURVJSRU5DRSBUUkVBVFknLFxuICAgIGNhdXNlOiAnQUxMSUFOQ0VTJyxcbiAgICBoZWFkbGluZTogYFBlcm1hbmVudCBEZXRlcnJlbmNlIEFjY29yZCBTaWduZWQgd2l0aCAke3AubmFtZX0hYCxcbiAgICBib2R5OiBgJHtwLmNhcGl0YWx9IHJhdGlmaWVzIGEgYmluZGluZyBhcmJpdHJhdGlvbiBwYWN0ICgke3N0YXRlLmRldGVycmVuY2VDb3VudH0vJHtzdGF0ZS5kZXRlcnJlbmNlR29hbH0gdG93YXJkIERpcGxvbWF0aWMgVmljdG9yeSkuYCxcbiAgICB0b25lOiAnc3VtbWl0JyxcbiAgfSk7XG5cbiAgcmVjb21wdXRlUHJpbWVkQ2hhaW5zKHN0YXRlKTtcbiAgY2hlY2tFbmRDb25kaXRpb25zKHN0YXRlKTtcbiAgc3RhdGUuc2NvcmUgPSBjb21wdXRlU2NvcmUoc3RhdGUpO1xuICByZXR1cm4geyBvazogdHJ1ZSwgc2Z4OiAnc3VtbWl0JywgbWVzc2FnZTogYERldGVycmVuY2UgVHJlYXR5IHNpZ25lZCB3aXRoICR7cC5uYW1lfSFgIH07XG59XG5cbi8qKiAyLiBFbWVyZ2VuY3kgQXJiaXRyYXRpb24gU3VtbWl0ICgyIEFQLCAzLWRheSBjb29sZG93bikgKi9cbmV4cG9ydCBmdW5jdGlvbiBhY3Rpb25FbWVyZ2VuY3lTdW1taXQoc3RhdGU6IEdhbWVTdGF0ZSk6IEFjdGlvbkZlZWRiYWNrIHtcbiAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBzZng6ICdjbGljaycsIG1lc3NhZ2U6ICdDcmlzaXMgbm90IGFjdGl2ZS4nIH07XG4gIH1cbiAgaWYgKHN0YXRlLmFwIDwgMikge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgc2Z4OiAnY2xpY2snLCBtZXNzYWdlOiAnTmVlZHMgMiBBUCB0byBjb252ZW5lIGFuIEVtZXJnZW5jeSBTdW1taXQuJyB9O1xuICB9XG4gIGlmIChzdGF0ZS5zdW1taXRGcmVlemVUdXJucyA+IDApIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHNmeDogJ2NsaWNrJywgbWVzc2FnZTogJ0FuIEVtZXJnZW5jeSBTdW1taXQgZnJlZXplIGlzIGFscmVhZHkgYWN0aXZlLicgfTtcbiAgfVxuICBpZiAoc3RhdGUuc3VtbWl0Q29vbGRvd24gPiAwKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiBmYWxzZSxcbiAgICAgIHNmeDogJ2NsaWNrJyxcbiAgICAgIG1lc3NhZ2U6IGBBcmJpdHJhdGlvbiBkZWxlZ2F0aW9ucyBuZWVkICR7c3RhdGUuc3VtbWl0Q29vbGRvd259IG1vcmUgZGF5KHMpIHRvIHJlY29udmVuZS5gLFxuICAgIH07XG4gIH1cblxuICBzdGF0ZS5hcCAtPSAyO1xuICBzdGF0ZS5zdW1taXRGcmVlemVUdXJucyA9IDE7XG4gIHN0YXRlLnN1bW1pdENvb2xkb3duID0gMztcbiAgc3RhdGUudGVuc2lvbiA9IGNsYW1wKHN0YXRlLnRlbnNpb24gLSA3LCAwLCAxMDApO1xuICBzdGF0ZS5wcmVzdGlnZSA9IGNsYW1wKHN0YXRlLnByZXN0aWdlICsgNSwgMCwgMTAwKTtcbiAgc3RhdGUuZGVmaWFuY2VCYW5uZXIgPSBudWxsO1xuXG4gIHB1c2hOb3RpY2Uoc3RhdGUsIHtcbiAgICB0YWc6ICdFTUVSR0VOQ1kgU1VNTUlUJyxcbiAgICBjYXVzZTogJ0FMTElBTkNFUycsXG4gICAgaGVhZGxpbmU6ICdFdXJvcGVhbiBBcmJpdHJhdGlvbiBTdW1taXQgRnJlZXplcyBBbGwgVHJvb3BzJyxcbiAgICBib2R5OiAnRW52b3lzIGNvbnZlbmUgdW5kZXIgbmV1dHJhbCBtZWRpYXRpb24uIEFsbCB0cm9vcCBtb3ZlbWVudHMsIHJhaWwgdGltZXRhYmxlcywgYW5kIGFsbGlhbmNlIGRvbWlub2VzIGFyZSBmcm96ZW4gZm9yIDEgZnVsbCB0dXJuLicsXG4gICAgdG9uZTogJ3N1bW1pdCcsXG4gIH0pO1xuXG4gIHJlY29tcHV0ZVByaW1lZENoYWlucyhzdGF0ZSk7XG4gIHN0YXRlLnNjb3JlID0gY29tcHV0ZVNjb3JlKHN0YXRlKTtcbiAgcmV0dXJuIHsgb2s6IHRydWUsIHNmeDogJ3N1bW1pdCcsIG1lc3NhZ2U6ICdFbWVyZ2VuY3kgU3VtbWl0IGNvbnZlbmVkIFx1MjAxNCBhbGwgbW92ZW1lbnRzIGZyb3plbiBmb3IgMSB0dXJuIScgfTtcbn1cblxuLyoqIDMuIFJhaWx3YXkgTW9iaWxpemF0aW9uIE9yZGVycyAoMSBBUCk6IEhhbHQgUmFpbCBTY2hlZHVsZSBvciBEZXRlcnJlbnQgU2hvdyBvZiBGb3JjZSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFjdGlvblJhaWx3YXlPcmRlcihzdGF0ZTogR2FtZVN0YXRlLCBwb3dlcklkOiBQb3dlcklkKTogQWN0aW9uRmVlZGJhY2sge1xuICBpZiAoc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHNmeDogJ2NsaWNrJywgbWVzc2FnZTogJ0NyaXNpcyBub3QgYWN0aXZlLicgfTtcbiAgfVxuICBjb25zdCBwID0gc3RhdGUucG93ZXJzW3Bvd2VySWRdO1xuICBpZiAoc3RhdGUuYXAgPCAxKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBzZng6ICdjbGljaycsIG1lc3NhZ2U6ICdOZWVkcyAxIEFQIGZvciBSYWlsd2F5IE9yZGVycy4nIH07XG4gIH1cblxuICBzdGF0ZS5kZWZpYW5jZUJhbm5lciA9IG51bGw7XG5cbiAgaWYgKHAubGV2ZWwgPT09IDIpIHtcbiAgICAvLyBIYWx0IGZpeGVkIHJhaWwgc2NoZWR1bGUgZm9yIDEgdHVyblxuICAgIHN0YXRlLmFwIC09IDE7XG4gICAgcC5yYWlsVHVybnMgPSAwO1xuICAgIHAuY29vbGluZ09mZlR1cm5zID0gTWF0aC5tYXgocC5jb29saW5nT2ZmVHVybnMsIDEpO1xuICAgIHN0YXRlLnN0YWJpbGl0eSA9IGNsYW1wKHN0YXRlLnN0YWJpbGl0eSAtIDQsIDAsIDEwMCk7XG4gICAgcHVzaE5vdGljZShzdGF0ZSwge1xuICAgICAgdGFnOiAnUkFJTFdBWSBPUkRFUicsXG4gICAgICBjYXVzZTogJ01JTElUQVJJU00nLFxuICAgICAgaGVhZGxpbmU6IGAke3AubmFtZX0gVHJvb3AgVHJhaW5zIEhlbGQgYXQgTWFyc2hhbGluZyBZYXJkc2AsXG4gICAgICBib2R5OiBgWW91IG92ZXJyaWRlIGZpeGVkIHJhaWwgdGltZXRhYmxlcyBpbiAke3AuY2FwaXRhbH0sIHBhdXNpbmcgYXV0b21hdGljIEZ1bGwgV2FyIGVzY2FsYXRpb24gZm9yIDEgZGF5ICgtNCBQdWJsaWMgU3RhYmlsaXR5KS5gLFxuICAgICAgdG9uZTogJ2RpcGxvbWFjeScsXG4gICAgfSk7XG4gICAgcmVjb21wdXRlUHJpbWVkQ2hhaW5zKHN0YXRlKTtcbiAgICBzdGF0ZS5zY29yZSA9IGNvbXB1dGVTY29yZShzdGF0ZSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIHNmeDogJ2RpYWxDbHVuaycsIG1lc3NhZ2U6IGAke3AubmFtZX0gcmFpbCB0aW1ldGFibGUgcGF1c2VkLmAgfTtcbiAgfVxuXG4gIGlmIChwLmxldmVsIDwgMiAmJiAhcC5kZXRlcnJlbmNlU2lnbmVkKSB7XG4gICAgLy8gQ29udHJvbGxlZCBzaG93IG9mIGZvcmNlOiByYWlzZXMgZGlhbCArMSB0byBhcHBlYXNlIGhhd2tzICYgZ2FpbiBwcmVzdGlnZSwgYnV0IHJpc2tzIGxpZ2h0aW5nIGFsbGlhbmNlIHdpcmVzIVxuICAgIHN0YXRlLmFwIC09IDE7XG4gICAgcC5sZXZlbCA9IChwLmxldmVsICsgMSkgYXMgTW9iaWxpemF0aW9uTGV2ZWw7XG4gICAgaWYgKHAubGV2ZWwgPT09IDIpIHAucmFpbFR1cm5zID0gMTtcbiAgICBzdGF0ZS5wcmVzdGlnZSA9IGNsYW1wKHN0YXRlLnByZXN0aWdlICsgNywgMCwgMTAwKTtcbiAgICBzdGF0ZS5zdGFiaWxpdHkgPSBjbGFtcChzdGF0ZS5zdGFiaWxpdHkgKyA4LCAwLCAxMDApO1xuICAgIHN0YXRlLnRlbnNpb24gPSBjbGFtcChzdGF0ZS50ZW5zaW9uICsgNiwgMCwgMTAwKTtcbiAgICBwdXNoTm90aWNlKHN0YXRlLCB7XG4gICAgICB0YWc6ICdSQUlMV0FZIE1PQklMSVpBVElPTicsXG4gICAgICBjYXVzZTogJ01JTElUQVJJU00nLFxuICAgICAgaGVhZGxpbmU6IGBSYWlsIFJlYWRpbmVzcyBPcmRlcmVkIGluICR7cC5uYW1lfSAoJHtNT0JJTElaQVRJT05fTEFCRUxTW3AubGV2ZWxdfSlgLFxuICAgICAgYm9keTogYE1pbGl0YXJ5IGJyYXNzIGFuZCBoYXdraXNoIHBhcGVycyBhcHBsYXVkIHRoZSBzaG93IG9mIHJlc29sdmUgKCs4IFN0YWJpbGl0eSwgKzcgUHJlc3RpZ2UpLCBidXQgYWxsaWFuY2Ugd2lyZXMgdGlnaHRlbiAoKzYgVGVuc2lvbikuYCxcbiAgICAgIHRvbmU6ICdjcmlzaXMnLFxuICAgIH0pO1xuICAgIHJlY29tcHV0ZVByaW1lZENoYWlucyhzdGF0ZSk7XG4gICAgY2hlY2tFbmRDb25kaXRpb25zKHN0YXRlKTtcbiAgICBzdGF0ZS5zY29yZSA9IGNvbXB1dGVTY29yZShzdGF0ZSk7XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiB0cnVlLFxuICAgICAgc2Z4OiAnZGlhbENsdW5rJyxcbiAgICAgIG1lc3NhZ2U6IGAke3AubmFtZX0gbW92ZWQgdG8gJHtNT0JJTElaQVRJT05fTEFCRUxTW3AubGV2ZWxdfS5gLFxuICAgICAgZXNjYWxhdGVkUG93ZXJzOiBbcG93ZXJJZF0sXG4gICAgfTtcbiAgfVxuXG4gIHJldHVybiB7IG9rOiBmYWxzZSwgc2Z4OiAnY2xpY2snLCBtZXNzYWdlOiBgTm8gcmFpbHdheSBvcmRlciBhdmFpbGFibGUgZm9yICR7cC5uYW1lfSByaWdodCBub3cuYCB9O1xufVxuXG4vKiogNC4gTWFuYWdlIFB1YmxpYyBQcmVzc3VyZTogQ2Vuc29yIFByZXNzLCBBcHBlYXNlIEdlbmVyYWxzLCBvciBSZXNodWZmbGUgQ2FiaW5ldCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFjdGlvblB1YmxpY1ByZXNzdXJlKFxuICBzdGF0ZTogR2FtZVN0YXRlLFxuICBtb2RlOiAnY2Vuc29yJyB8ICdhcHBlYXNlJyB8ICdyZXNodWZmbGUnXG4pOiBBY3Rpb25GZWVkYmFjayB7XG4gIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgc2Z4OiAnY2xpY2snLCBtZXNzYWdlOiAnQ3Jpc2lzIG5vdCBhY3RpdmUuJyB9O1xuICB9XG4gIGNvbnN0IGNvc3QgPSBtb2RlID09PSAncmVzaHVmZmxlJyA/IDIgOiAxO1xuICBpZiAoc3RhdGUuYXAgPCBjb3N0KSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBzZng6ICdjbGljaycsIG1lc3NhZ2U6IGBOZWVkcyAke2Nvc3R9IEFQIGZvciB0aGlzIGRvbWVzdGljIGFjdGlvbi5gIH07XG4gIH1cblxuICBzdGF0ZS5hcCAtPSBjb3N0O1xuICBzdGF0ZS5kZWZpYW5jZUJhbm5lciA9IG51bGw7XG5cbiAgaWYgKG1vZGUgPT09ICdjZW5zb3InKSB7XG4gICAgc3RhdGUuc3RhYmlsaXR5ID0gY2xhbXAoc3RhdGUuc3RhYmlsaXR5ICsgMTQsIDAsIDEwMCk7XG4gICAgc3RhdGUucHJlc3RpZ2UgPSBjbGFtcChzdGF0ZS5wcmVzdGlnZSAtIDQsIDAsIDEwMCk7XG4gICAgc3RhdGUudGVuc2lvbiA9IGNsYW1wKHN0YXRlLnRlbnNpb24gLSAzLCAwLCAxMDApO1xuICAgIHB1c2hOb3RpY2Uoc3RhdGUsIHtcbiAgICAgIHRhZzogJ1BSRVNTIENFTlNPUlNISVAnLFxuICAgICAgY2F1c2U6ICdOQVRJT05BTElTTScsXG4gICAgICBoZWFkbGluZTogJ1NlbnNhdGlvbmFsaXN0IFdhciBFZGl0aW9ucyBTdXBwcmVzc2VkJyxcbiAgICAgIGJvZHk6ICdFbWVyZ2VuY3kgcHJlc3Mgbm90aWNlcyBwdWxsIGluY2VuZGlhcnkgaGVhZGxpbmVzIG9mZiBuZXdzc3RhbmRzICgrMTQgUHVibGljIFN0YWJpbGl0eSwgLTMgVGVuc2lvbiwgLTQgUHJlc3RpZ2UpLicsXG4gICAgICB0b25lOiAnZGlwbG9tYWN5JyxcbiAgICB9KTtcbiAgICBzdGF0ZS5zY29yZSA9IGNvbXB1dGVTY29yZShzdGF0ZSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIHNmeDogJ3N0YW1wJywgbWVzc2FnZTogJ1NlbnNhdGlvbmFsIHByZXNzIGNlbnNvcmVkICgrMTQgU3RhYmlsaXR5KS4nIH07XG4gIH1cblxuICBpZiAobW9kZSA9PT0gJ2FwcGVhc2UnKSB7XG4gICAgc3RhdGUuc3RhYmlsaXR5ID0gY2xhbXAoc3RhdGUuc3RhYmlsaXR5ICsgMTIsIDAsIDEwMCk7XG4gICAgLy8gR3JhbnQgbGltaXRlZCB0cm9vcCBtb3ZlbWVudCB0byBhIGxvdy10aWVyIHBvd2VyIGlmIGFueSBpcyBhdCAwXG4gICAgY29uc3QgY2FuZGlkYXRlID0gUE9XRVJfT1JERVIuZmluZChcbiAgICAgIChpZCkgPT4gc3RhdGUucG93ZXJzW2lkXS5sZXZlbCA9PT0gMCAmJiAhc3RhdGUucG93ZXJzW2lkXS5kZXRlcnJlbmNlU2lnbmVkXG4gICAgKTtcbiAgICBpZiAoY2FuZGlkYXRlKSB7XG4gICAgICBzdGF0ZS5wb3dlcnNbY2FuZGlkYXRlXS5sZXZlbCA9IDE7XG4gICAgfVxuICAgIHN0YXRlLnRlbnNpb24gPSBjbGFtcChzdGF0ZS50ZW5zaW9uICsgNCwgMCwgMTAwKTtcbiAgICBwdXNoTm90aWNlKHN0YXRlLCB7XG4gICAgICB0YWc6ICdHRU5FUkFMUyBBUFBFQVNFRCcsXG4gICAgICBjYXVzZTogJ01JTElUQVJJU00nLFxuICAgICAgaGVhZGxpbmU6ICdMaW1pdGVkIEZyb250aWVyIERyaWxscyBHcmFudGVkIHRvIEdlbmVyYWwgU3RhZmYnLFxuICAgICAgYm9keTogY2FuZGlkYXRlXG4gICAgICAgID8gYE1pbGl0YXJ5IGNvbW1hbmRlcnMgYWNjZXB0IG1vZGVzdCBib3JkZXIgZGVwbG95bWVudHMgaW4gJHtzdGF0ZS5wb3dlcnNbY2FuZGlkYXRlXS5uYW1lfSAoKzEyIFN0YWJpbGl0eSwgJHtzdGF0ZS5wb3dlcnNbY2FuZGlkYXRlXS5uYW1lfSAtPiBBbGVydCkuYFxuICAgICAgICA6ICdDb21tYW5kZXJzIGFjY2VwdCBsaW1pdGVkIHJlc2VydmUgaW5zcGVjdGlvbnMgKCsxMiBTdGFiaWxpdHksICs0IFRlbnNpb24pLicsXG4gICAgICB0b25lOiAnY3Jpc2lzJyxcbiAgICB9KTtcbiAgICByZWNvbXB1dGVQcmltZWRDaGFpbnMoc3RhdGUpO1xuICAgIHN0YXRlLnNjb3JlID0gY29tcHV0ZVNjb3JlKHN0YXRlKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgc2Z4OiAnZGlhbENsdW5rJywgbWVzc2FnZTogJ0dlbmVyYWxzIGFwcGVhc2VkICgrMTIgU3RhYmlsaXR5KS4nIH07XG4gIH1cblxuICAvLyBSZXNodWZmbGUgQ2FiaW5ldCAoMiBBUClcbiAgc3RhdGUuc3RhYmlsaXR5ID0gY2xhbXAoc3RhdGUuc3RhYmlsaXR5ICsgMTgsIDAsIDEwMCk7XG4gIHN0YXRlLnRlbnNpb24gPSBjbGFtcChzdGF0ZS50ZW5zaW9uIC0gOSwgMCwgMTAwKTtcbiAgc3RhdGUubmV4dFR1cm5BcE1vZCA9IE1hdGgubWluKDEsIHN0YXRlLm5leHRUdXJuQXBNb2QgKyAxKTtcbiAgcHVzaE5vdGljZShzdGF0ZSwge1xuICAgIHRhZzogJ0NBQklORVQgUkVTSFVGRkxFJyxcbiAgICBjYXVzZTogJ0FMTElBTkNFUycsXG4gICAgaGVhZGxpbmU6ICdNb2RlcmF0ZSBEaXBsb21hdHMgQXBwb2ludGVkIHRvIEZvcmVpZ24gT2ZmaWNlJyxcbiAgICBib2R5OiAnVmV0ZXJhbiBwZWFjZW1ha2VycyB0YWtlIGtleSBjaGFpcnMgKCsxOCBTdGFiaWxpdHksIC05IFRlbnNpb24sICsxIEJvbnVzIEFQIHRvbW9ycm93KS4nLFxuICAgIHRvbmU6ICdzdW1taXQnLFxuICB9KTtcbiAgc3RhdGUuc2NvcmUgPSBjb21wdXRlU2NvcmUoc3RhdGUpO1xuICByZXR1cm4geyBvazogdHJ1ZSwgc2Z4OiAnc3RhbXAnLCBtZXNzYWdlOiAnQ2FiaW5ldCByZXNodWZmbGVkICgrMTggU3RhYmlsaXR5LCArMSBBUCB0b21vcnJvdykuJyB9O1xufVxuXG4vKiogQWR2YW5jZSB0byB0aGUgbmV4dCBjYWxlbmRhciBkYXk6IHJlc29sdmUgcmFpbCBzY2hlZHVsZXMsIGFsbGlhbmNlIGRvbWlub2VzLCBhbmQgbmV3IGNyaXNpcyB3aXJlICovXG5leHBvcnQgZnVuY3Rpb24gYWR2YW5jZURheShzdGF0ZTogR2FtZVN0YXRlKTogQWN0aW9uRmVlZGJhY2sge1xuICBpZiAoc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHNmeDogJ2NsaWNrJywgbWVzc2FnZTogJ0NyaXNpcyBub3QgYWN0aXZlLicgfTtcbiAgfVxuXG4gIHN0YXRlLmRlZmlhbmNlQmFubmVyID0gbnVsbDtcbiAgZm9yIChjb25zdCB0IG9mIHN0YXRlLnRyZWF0aWVzKSB0LmZpcmVkTGFzdFR1cm4gPSBmYWxzZTtcbiAgZm9yIChjb25zdCBpZCBvZiBQT1dFUl9PUkRFUikgc3RhdGUucG93ZXJzW2lkXS5kZWZpZWRUb2RheSA9IGZhbHNlO1xuXG4gIGNvbnN0IGVzY2FsYXRlZFBvd2VyczogUG93ZXJJZFtdID0gW107XG4gIGNvbnN0IGZpcmVkVHJlYXRpZXM6IHN0cmluZ1tdID0gW107XG5cbiAgY29uc3Qgd2FzRnJvemVuID0gc3RhdGUuc3VtbWl0RnJlZXplVHVybnMgPiAwO1xuXG4gIC8vIDEuIFJlc29sdmUgYWxsaWFuY2UgZG9taW5vIGNoYWlucyAmIGZpeGVkIHJhaWx3YXkgc2NoZWR1bGVzICh1bmxlc3MgU3VtbWl0IEZyZWV6ZSBpcyBhY3RpdmUhKVxuICBpZiAoIXdhc0Zyb3plbikge1xuICAgIC8vIFNuYXBzaG90IGN1cnJlbnQgbGV2ZWxzIHNvIHNpbXVsdGFuZW91cyBjaGFpbiByZWFjdGlvbnMgcmVzb2x2ZSBjbGVhbmx5XG4gICAgY29uc3QgbGV2ZWxTbmFwc2hvdDogUmVjb3JkPFBvd2VySWQsIE1vYmlsaXphdGlvbkxldmVsPiA9IHtcbiAgICAgIGJyaXRhaW46IHN0YXRlLnBvd2Vycy5icml0YWluLmxldmVsLFxuICAgICAgZnJhbmNlOiBzdGF0ZS5wb3dlcnMuZnJhbmNlLmxldmVsLFxuICAgICAgZ2VybWFueTogc3RhdGUucG93ZXJzLmdlcm1hbnkubGV2ZWwsXG4gICAgICBhdXN0cmlhOiBzdGF0ZS5wb3dlcnMuYXVzdHJpYS5sZXZlbCxcbiAgICAgIHNlcmJpYTogc3RhdGUucG93ZXJzLnNlcmJpYS5sZXZlbCxcbiAgICAgIHJ1c3NpYTogc3RhdGUucG93ZXJzLnJ1c3NpYS5sZXZlbCxcbiAgICB9O1xuXG4gICAgY29uc3QgcGVuZGluZ0J1bXAgPSBuZXcgU2V0PFBvd2VySWQ+KCk7XG5cbiAgICAvLyBBbGxpYW5jZSB3aXJlIGRvbWlub2VzXG4gICAgZm9yIChjb25zdCBlZGdlIG9mIHN0YXRlLnRyZWF0aWVzKSB7XG4gICAgICBjb25zdCBhTGV2ZWwgPSBsZXZlbFNuYXBzaG90W2VkZ2UuZnJvbV07XG4gICAgICBjb25zdCBiTGV2ZWwgPSBsZXZlbFNuYXBzaG90W2VkZ2UudG9dO1xuICAgICAgY29uc3QgYSA9IHN0YXRlLnBvd2Vyc1tlZGdlLmZyb21dO1xuICAgICAgY29uc3QgYiA9IHN0YXRlLnBvd2Vyc1tlZGdlLnRvXTtcblxuICAgICAgaWYgKFxuICAgICAgICBhTGV2ZWwgPj0gZWRnZS50cmlnZ2VyTGV2ZWwgJiZcbiAgICAgICAgYkxldmVsIDwgTWF0aC5taW4oMywgYUxldmVsKSAmJlxuICAgICAgICBiLmNvb2xpbmdPZmZUdXJucyA9PT0gMCAmJlxuICAgICAgICAhYi5kZXRlcnJlbmNlU2lnbmVkXG4gICAgICApIHtcbiAgICAgICAgZWRnZS5yZXZlYWxlZCA9IHRydWU7XG4gICAgICAgIGVkZ2UuZmlyZWRMYXN0VHVybiA9IHRydWU7XG4gICAgICAgIGZpcmVkVHJlYXRpZXMucHVzaChlZGdlLmlkKTtcbiAgICAgICAgcGVuZGluZ0J1bXAuYWRkKGIuaWQpO1xuICAgICAgfVxuXG4gICAgICBpZiAoXG4gICAgICAgIGVkZ2UuYmlkaXJlY3Rpb25hbCAmJlxuICAgICAgICBiTGV2ZWwgPj0gZWRnZS50cmlnZ2VyTGV2ZWwgJiZcbiAgICAgICAgYUxldmVsIDwgTWF0aC5taW4oMywgYkxldmVsKSAmJlxuICAgICAgICBhLmNvb2xpbmdPZmZUdXJucyA9PT0gMCAmJlxuICAgICAgICAhYS5kZXRlcnJlbmNlU2lnbmVkXG4gICAgICApIHtcbiAgICAgICAgZWRnZS5yZXZlYWxlZCA9IHRydWU7XG4gICAgICAgIGVkZ2UuZmlyZWRMYXN0VHVybiA9IHRydWU7XG4gICAgICAgIGZpcmVkVHJlYXRpZXMucHVzaChlZGdlLmlkKTtcbiAgICAgICAgcGVuZGluZ0J1bXAuYWRkKGEuaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEZpeGVkIFJhaWx3YXkgVGltZXRhYmxlczogMiB0dXJucyBhdCBQYXJ0aWFsIE1vYmlsaXphdGlvbiAoMikgZm9yY2VzIEZ1bGwgV2FyICgzKVxuICAgIGZvciAoY29uc3QgaWQgb2YgUE9XRVJfT1JERVIpIHtcbiAgICAgIGNvbnN0IHAgPSBzdGF0ZS5wb3dlcnNbaWRdO1xuICAgICAgaWYgKHAubGV2ZWwgPT09IDIgJiYgcC5jb29saW5nT2ZmVHVybnMgPT09IDAgJiYgIXAuZGV0ZXJyZW5jZVNpZ25lZCkge1xuICAgICAgICBwLnJhaWxUdXJucyArPSAxO1xuICAgICAgICBpZiAocC5yYWlsVHVybnMgPj0gMikge1xuICAgICAgICAgIHBlbmRpbmdCdW1wLmFkZChpZCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAocC5sZXZlbCA8IDIpIHtcbiAgICAgICAgcC5yYWlsVHVybnMgPSAwO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgaWQgb2YgcGVuZGluZ0J1bXApIHtcbiAgICAgIGNvbnN0IHAgPSBzdGF0ZS5wb3dlcnNbaWRdO1xuICAgICAgaWYgKHAubGV2ZWwgPCAzKSB7XG4gICAgICAgIHAubGV2ZWwgPSAocC5sZXZlbCArIDEpIGFzIE1vYmlsaXphdGlvbkxldmVsO1xuICAgICAgICBpZiAocC5sZXZlbCA9PT0gMikgcC5yYWlsVHVybnMgPSAxO1xuICAgICAgICBlc2NhbGF0ZWRQb3dlcnMucHVzaChpZCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGVzY2FsYXRlZFBvd2Vycy5sZW5ndGggPiAwKSB7XG4gICAgICBzdGF0ZS50ZW5zaW9uID0gY2xhbXAoc3RhdGUudGVuc2lvbiArIGVzY2FsYXRlZFBvd2Vycy5sZW5ndGggKiA3LCAwLCAxMDApO1xuICAgICAgc3RhdGUuc3RhYmlsaXR5ID0gY2xhbXAoc3RhdGUuc3RhYmlsaXR5IC0gZXNjYWxhdGVkUG93ZXJzLmxlbmd0aCAqIDMsIDAsIDEwMCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIHN0YXRlLnN1bW1pdEZyZWV6ZVR1cm5zID0gTWF0aC5tYXgoMCwgc3RhdGUuc3VtbWl0RnJlZXplVHVybnMgLSAxKTtcbiAgfVxuXG4gIC8vIDIuIFRpY2sgY29vbGRvd25zIGFuZCBjb29saW5nLW9mZiBzZWFsc1xuICBpZiAoc3RhdGUuc3VtbWl0Q29vbGRvd24gPiAwKSBzdGF0ZS5zdW1taXRDb29sZG93biAtPSAxO1xuICBmb3IgKGNvbnN0IGlkIG9mIFBPV0VSX09SREVSKSB7XG4gICAgaWYgKHN0YXRlLnBvd2Vyc1tpZF0uY29vbGluZ09mZlR1cm5zID4gMCkge1xuICAgICAgc3RhdGUucG93ZXJzW2lkXS5jb29saW5nT2ZmVHVybnMgLT0gMTtcbiAgICB9XG4gIH1cblxuICAvLyAzLiBBZHZhbmNlIGNhbGVuZGFyIGRheVxuICBzdGF0ZS5kYXkgKz0gMTtcbiAgY29uc3QgZGF0ZUluZm8gPSBmb3JtYXRDcmlzaXNEYXRlKHN0YXRlLmRheSk7XG4gIHN0YXRlLmRhdGVMYWJlbCA9IGRhdGVJbmZvLmRhdGVMYWJlbDtcbiAgc3RhdGUubW9udGhMYWJlbCA9IGRhdGVJbmZvLm1vbnRoTGFiZWw7XG4gIHN0YXRlLmRheU51bWJlckxhYmVsID0gZGF0ZUluZm8uZGF5TnVtYmVyTGFiZWw7XG5cbiAgLy8gNC4gUmVmaWxsIERpcGxvbWF0aWMgQ2FwaXRhbCAoQVApXG4gIGNvbnN0IGJhc2VBcCA9IHN0YXRlLnByZXN0aWdlID49IDc1ID8gNCA6IDM7XG4gIHN0YXRlLm1heEFwID0gY2xhbXAoYmFzZUFwICsgc3RhdGUubmV4dFR1cm5BcE1vZCwgMiwgNSk7XG4gIHN0YXRlLmFwID0gc3RhdGUubWF4QXA7XG4gIHN0YXRlLm5leHRUdXJuQXBNb2QgPSAwO1xuXG4gIC8vIDUuIFBhc3NpdmUgdGVuc2lvbiBkcmlmdCBiYXNlZCBvbiBtb2JpbGl6ZWQgcG93ZXJzXG4gIGNvbnN0IGhpZ2hQb3dlcnMgPSBQT1dFUl9PUkRFUi5maWx0ZXIoKGlkKSA9PiBzdGF0ZS5wb3dlcnNbaWRdLmxldmVsID49IDIpLmxlbmd0aDtcbiAgaWYgKGhpZ2hQb3dlcnMgPT09IDApIHtcbiAgICBzdGF0ZS50ZW5zaW9uID0gY2xhbXAoc3RhdGUudGVuc2lvbiAtIDMsIDAsIDEwMCk7XG4gIH0gZWxzZSBpZiAoIXdhc0Zyb3plbikge1xuICAgIHN0YXRlLnRlbnNpb24gPSBjbGFtcChzdGF0ZS50ZW5zaW9uICsgaGlnaFBvd2VycyAqIDIsIDAsIDEwMCk7XG4gIH1cblxuICAvLyA2LiBUcmlnZ2VyIERhaWx5IENyaXNpcyBFdmVudCAoc2NoZWR1bGVkIGhpc3RvcmljYWwgYW5jaG9yIG9yIGR5bmFtaWMgd2lyZSlcbiAgY29uc3Qgc2NoZWR1bGVkID0gU0NIRURVTEVEX0NSSVNFUy5maW5kKChlKSA9PiBlLmRheSA9PT0gc3RhdGUuZGF5KTtcbiAgbGV0IGV2ZW50ID0gc2NoZWR1bGVkO1xuXG4gIGlmICghZXZlbnQgJiYgc3RhdGUuZGF5ICUgMiA9PT0gMCAmJiAhd2FzRnJvemVuKSB7XG4gICAgY29uc3QgdW51c2VkID0gRFlOQU1JQ19DUklTRVMuZmlsdGVyKChlKSA9PiAhc3RhdGUudXNlZEV2ZW50SWRzLmluY2x1ZGVzKGUuaWQpKTtcbiAgICBjb25zdCBwb29sID0gdW51c2VkLmxlbmd0aCA+IDAgPyB1bnVzZWQgOiBEWU5BTUlDX0NSSVNFUztcbiAgICBldmVudCA9IHBvb2xbTWF0aC5mbG9vcihuZXh0UmFuZChzdGF0ZSkgKiBwb29sLmxlbmd0aCldO1xuICB9XG5cbiAgaWYgKGVzY2FsYXRlZFBvd2Vycy5sZW5ndGggPiAwKSB7XG4gICAgY29uc3QgbmFtZXMgPSBlc2NhbGF0ZWRQb3dlcnMubWFwKChpZCkgPT4gc3RhdGUucG93ZXJzW2lkXS5uYW1lKS5qb2luKCcsICcpO1xuICAgIHB1c2hOb3RpY2Uoc3RhdGUsIHtcbiAgICAgIHRhZzogJ0FMTElBTkNFIERPTUlOTycsXG4gICAgICBjYXVzZTogJ0FMTElBTkNFUycsXG4gICAgICBoZWFkbGluZTogYENoYWluIFJlYWN0aW9uISAke25hbWVzfSBFc2NhbGF0ZWRgLFxuICAgICAgYm9keTogYEludGVybG9ja2luZyB0cmVhdHkgd2lyZXMgYW5kIGZpeGVkIHJhaWx3YXkgdGltZXRhYmxlcyBwdWxsZWQgJHtuYW1lc30gaGlnaGVyIG9uIHRoZSBtb2JpbGl6YXRpb24gZGlhbCFgLFxuICAgICAgdG9uZTogJ2NoYWluJyxcbiAgICB9KTtcbiAgfVxuXG4gIGlmIChldmVudCkge1xuICAgIGlmICghc3RhdGUudXNlZEV2ZW50SWRzLmluY2x1ZGVzKGV2ZW50LmlkKSkge1xuICAgICAgc3RhdGUudXNlZEV2ZW50SWRzLnB1c2goZXZlbnQuaWQpO1xuICAgIH1cbiAgICBjb25zdCB0YXJnZXQgPSBzdGF0ZS5wb3dlcnNbZXZlbnQudGFyZ2V0UG93ZXJdO1xuICAgIGlmIChldmVudC5yZXZlYWxUcmVhdHlJZCkge1xuICAgICAgY29uc3QgdHIgPSBzdGF0ZS50cmVhdGllcy5maW5kKCh0KSA9PiB0LmlkID09PSBldmVudC5yZXZlYWxUcmVhdHlJZCk7XG4gICAgICBpZiAodHIpIHRyLnJldmVhbGVkID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBzdGF0ZS50ZW5zaW9uID0gY2xhbXAoc3RhdGUudGVuc2lvbiArIGV2ZW50LnRlbnNpb25EZWx0YSwgMCwgMTAwKTtcbiAgICBzdGF0ZS5zdGFiaWxpdHkgPSBjbGFtcChzdGF0ZS5zdGFiaWxpdHkgKyBldmVudC5zdGFiaWxpdHlEZWx0YSwgMCwgMTAwKTtcblxuICAgIGlmIChcbiAgICAgIGV2ZW50LmRpYWxEZWx0YSA+IDAgJiZcbiAgICAgICF3YXNGcm96ZW4gJiZcbiAgICAgIHRhcmdldC5jb29saW5nT2ZmVHVybnMgPT09IDAgJiZcbiAgICAgICF0YXJnZXQuZGV0ZXJyZW5jZVNpZ25lZCAmJlxuICAgICAgdGFyZ2V0LmxldmVsIDwgM1xuICAgICkge1xuICAgICAgdGFyZ2V0LmxldmVsID0gY2xhbXAodGFyZ2V0LmxldmVsICsgZXZlbnQuZGlhbERlbHRhLCAwLCAzKSBhcyBNb2JpbGl6YXRpb25MZXZlbDtcbiAgICAgIGlmICh0YXJnZXQubGV2ZWwgPT09IDIpIHRhcmdldC5yYWlsVHVybnMgPSAxO1xuICAgICAgaWYgKCFlc2NhbGF0ZWRQb3dlcnMuaW5jbHVkZXModGFyZ2V0LmlkKSkgZXNjYWxhdGVkUG93ZXJzLnB1c2godGFyZ2V0LmlkKTtcbiAgICB9XG5cbiAgICBwdXNoTm90aWNlKHN0YXRlLCB7XG4gICAgICB0YWc6ICdJTkNPTUlORyBXSVJFJyxcbiAgICAgIGNhdXNlOiBldmVudC5jYXVzZSxcbiAgICAgIGhlYWRsaW5lOiBldmVudC5oZWFkbGluZSxcbiAgICAgIGJvZHk6IGV2ZW50LmJvZHksXG4gICAgICB0b25lOiAnY3Jpc2lzJyxcbiAgICB9KTtcbiAgfSBlbHNlIGlmIChlc2NhbGF0ZWRQb3dlcnMubGVuZ3RoID09PSAwKSB7XG4gICAgcHVzaE5vdGljZShzdGF0ZSwge1xuICAgICAgdGFnOiB3YXNGcm96ZW4gPyAnU1VNTUlUIFBBVVNFJyA6ICdNT1JOSU5HIFdJUkUnLFxuICAgICAgY2F1c2U6ICdBTExJQU5DRVMnLFxuICAgICAgaGVhZGxpbmU6IHdhc0Zyb3plblxuICAgICAgICA/ICdBcmJpdHJhdGlvbiBQYXVzZSBIb2xkcyBBY3Jvc3MgQWxsIEZyb250cydcbiAgICAgICAgOiAnVGVsZWdyYXBoIExpbmVzIFF1aWV0IFx1MjAxNCBEaXBsb21hdHMgQ29uZmVyJyxcbiAgICAgIGJvZHk6IHdhc0Zyb3plblxuICAgICAgICA/ICdObyB0cm9vcCB0cmFpbnMgZGVwYXJ0ZWQgb3Zlcm5pZ2h0IHVuZGVyIHRoZSBFbWVyZ2VuY3kgU3VtbWl0IGZyZWV6ZS4gVXNlIHRvZGF5IHRvIHN0YW1wIGNvb2xpbmctb2ZmIHNlYWxzIG9yIGRlLWVzY2FsYXRlLidcbiAgICAgICAgOiAnQ2hhbmNlbGxlcmllcyBleGNoYW5nZSBjYXV0aW91cyBub3RlcyBhY3Jvc3MgRXVyb3BlLiBXYXRjaCBnbG93aW5nIGJyYXNzIHdpcmVzIGZvciBwcmltZWQgYWxsaWFuY2UgY2hhaW5zLicsXG4gICAgICB0b25lOiB3YXNGcm96ZW4gPyAnc3VtbWl0JyA6ICdkaXBsb21hY3knLFxuICAgIH0pO1xuICB9XG5cbiAgcmVjb21wdXRlUHJpbWVkQ2hhaW5zKHN0YXRlKTtcbiAgY2hlY2tFbmRDb25kaXRpb25zKHN0YXRlKTtcbiAgc3RhdGUuc2NvcmUgPSBjb21wdXRlU2NvcmUoc3RhdGUpO1xuXG4gIHJldHVybiB7XG4gICAgb2s6IHRydWUsXG4gICAgc2Z4OiBlc2NhbGF0ZWRQb3dlcnMubGVuZ3RoID4gMCA/ICdhbGFybScgOiAncGFnZVR1cm4nLFxuICAgIG1lc3NhZ2U6IGBBZHZhbmNlZCB0byAke3N0YXRlLmRhdGVMYWJlbH0uYCxcbiAgICBlc2NhbGF0ZWRQb3dlcnMsXG4gICAgZmlyZWRUcmVhdGllcyxcbiAgfTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgTU9CSUxJWkFUSU9OX0xBQkVMUywgUE9XRVJfT1JERVIgfSBmcm9tICcuLi9kYXRhL3NjZW5hcmlvJztcbmltcG9ydCB0eXBlIHsgR2FtZVN0YXRlLCBQb3dlcklkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEh1ZENhbGxiYWNrcyB7XG4gIG9uU3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgb25TZWxlY3RQb3dlcjogKGlkOiBQb3dlcklkKSA9PiB2b2lkO1xuICBvbkNvb2xpbmdPZmY6ICgpID0+IHZvaWQ7XG4gIG9uRGVlc2NhbGF0ZTogKCkgPT4gdm9pZDtcbiAgb25EZXRlcnJlbmNlOiAoKSA9PiB2b2lkO1xuICBvblJhaWx3YXlPcmRlcjogKCkgPT4gdm9pZDtcbiAgb25FbWVyZ2VuY3lTdW1taXQ6ICgpID0+IHZvaWQ7XG4gIG9uUHVibGljUHJlc3N1cmU6IChtb2RlOiAnY2Vuc29yJyB8ICdhcHBlYXNlJyB8ICdyZXNodWZmbGUnKSA9PiB2b2lkO1xuICBvbkFkdmFuY2VEYXk6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzO1xuICBwcml2YXRlIGxlZ2VuZE9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXJ0QnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRSb290OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkYXlDb3VudGVyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0ZW5zaW9uQmFyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0ZW5zaW9uVmFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGFiaWxpdHlCYXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YWJpbGl0eVZhbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcHJlc3RpZ2VWYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGFwUGlwczogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdHJlYXRpZXNWYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG11dGVCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGxlZ2VuZEJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBjYWxNb250aDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY2FsTnVtOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjYWxEYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNhbEZyZWV6ZUJhZGdlOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGRpc3BhdGNoVGFnOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaXNwYXRjaENhdXNlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaXNwYXRjaEhlYWRsaW5lOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaXNwYXRjaEJvZHk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGRlZmlhbmNlU3RyaXA6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgcG93ZXJUYWJzOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzZWxlY3RlZFRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzZWxlY3RlZFN0YXR1czogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc2VsZWN0ZWRIaW50OiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGJ0bkNvb2xpbmc6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkRlZXNjYWxhdGU6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkRldGVycmVuY2U6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJhaWw6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blN1bW1pdDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ2Vuc29yOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5BcHBlYXNlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZXNodWZmbGU6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkFkdmFuY2U6IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgbGVnZW5kTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGxlZ2VuZENsb3NlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3Zlck1vZGFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3ZlclN0YW1wOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3ZlclRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3ZlclN1bW1hcnk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyU3RhdHM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlc3RhcnRCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRvYXN0RWw6IEhUTUxFbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKGJ1czogRXZlbnRFbWl0dGVyLCBjYWxsYmFja3M6IEh1ZENhbGxiYWNrcykge1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLnN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuaHVkUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcm9vdCcpITtcblxuICAgIHRoaXMuZGF5Q291bnRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF5JykhO1xuICAgIHRoaXMudGVuc2lvbkJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGVuc2lvbi1iYXInKSE7XG4gICAgdGhpcy50ZW5zaW9uVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10ZW5zaW9uLXZhbCcpITtcbiAgICB0aGlzLnN0YWJpbGl0eUJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RhYmlsaXR5LWJhcicpITtcbiAgICB0aGlzLnN0YWJpbGl0eVZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RhYmlsaXR5LXZhbCcpITtcbiAgICB0aGlzLnByZXN0aWdlVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1wcmVzdGlnZS12YWwnKSE7XG4gICAgdGhpcy5hcFBpcHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWFwLXBpcHMnKSE7XG4gICAgdGhpcy50cmVhdGllc1ZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdHJlYXRpZXMtdmFsJykhO1xuICAgIHRoaXMubXV0ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMubGVnZW5kQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sZWdlbmQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMuY2FsTW9udGggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FsLW1vbnRoJykhO1xuICAgIHRoaXMuY2FsTnVtID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhbC1udW0nKSE7XG4gICAgdGhpcy5jYWxEYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FsLWRheScpITtcbiAgICB0aGlzLmNhbEZyZWV6ZUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhbC1mcmVlemUnKSE7XG5cbiAgICB0aGlzLmRpc3BhdGNoVGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLXRhZycpITtcbiAgICB0aGlzLmRpc3BhdGNoQ2F1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcGF0Y2gtY2F1c2UnKSE7XG4gICAgdGhpcy5kaXNwYXRjaEhlYWRsaW5lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLWhlYWRsaW5lJykhO1xuICAgIHRoaXMuZGlzcGF0Y2hCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLWJvZHknKSE7XG4gICAgdGhpcy5kZWZpYW5jZVN0cmlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlZmlhbmNlLXN0cmlwJykhO1xuXG4gICAgdGhpcy5wb3dlclRhYnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG93ZXItdGFicycpITtcbiAgICB0aGlzLnNlbGVjdGVkVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsZWN0ZWQtcG93ZXItdGl0bGUnKSE7XG4gICAgdGhpcy5zZWxlY3RlZFN0YXR1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWxlY3RlZC1wb3dlci1zdGF0dXMnKSE7XG4gICAgdGhpcy5zZWxlY3RlZEhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsZWN0ZWQtcG93ZXItaGludCcpITtcblxuICAgIHRoaXMuYnRuQ29vbGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtY29vbGluZycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuRGVlc2NhbGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtZGVlc2NhbGF0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuRGV0ZXJyZW5jZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtZGV0ZXJyZW5jZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuUmFpbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtcmFpbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuU3VtbWl0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdC1zdW1taXQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmJ0bkNlbnNvciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtY2Vuc29yJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5BcHBlYXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdC1hcHBlYXNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5SZXNodWZmbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWN0LXJlc2h1ZmZsZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuQWR2YW5jZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWR2YW5jZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy5sZWdlbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWdlbmQtbW9kYWwnKSE7XG4gICAgdGhpcy5sZWdlbmRDbG9zZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGVnZW5kLWNsb3NlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5nYW1lb3Zlck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW1vZGFsJykhO1xuICAgIHRoaXMuZ2FtZW92ZXJTdGFtcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1zdGFtcCcpITtcbiAgICB0aGlzLmdhbWVvdmVyVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItdGl0bGUnKSE7XG4gICAgdGhpcy5nYW1lb3ZlclN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItc3VtbWFyeScpITtcbiAgICB0aGlzLmdhbWVvdmVyU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItc3RhdHMnKSE7XG4gICAgdGhpcy5yZXN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy50b2FzdEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RlbGVncmFwaC10b2FzdCcpITtcblxuICAgIHRoaXMuYmluZEV2ZW50cyhidXMpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKGJ1czogRXZlbnRFbWl0dGVyKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uU3RhcnQoKSk7XG4gICAgdGhpcy5yZXN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25SZXN0YXJ0KCkpO1xuXG4gICAgdGhpcy5idG5Db29saW5nLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Db29saW5nT2ZmKCkpO1xuICAgIHRoaXMuYnRuRGVlc2NhbGF0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uRGVlc2NhbGF0ZSgpKTtcbiAgICB0aGlzLmJ0bkRldGVycmVuY2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vbkRldGVycmVuY2UoKSk7XG4gICAgdGhpcy5idG5SYWlsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25SYWlsd2F5T3JkZXIoKSk7XG4gICAgdGhpcy5idG5TdW1taXQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vbkVtZXJnZW5jeVN1bW1pdCgpKTtcbiAgICB0aGlzLmJ0bkNlbnNvci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uUHVibGljUHJlc3N1cmUoJ2NlbnNvcicpKTtcbiAgICB0aGlzLmJ0bkFwcGVhc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblB1YmxpY1ByZXNzdXJlKCdhcHBlYXNlJykpO1xuICAgIHRoaXMuYnRuUmVzaHVmZmxlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25QdWJsaWNQcmVzc3VyZSgncmVzaHVmZmxlJykpO1xuICAgIHRoaXMuYnRuQWR2YW5jZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uQWR2YW5jZURheSgpKTtcblxuICAgIHRoaXMubXV0ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLm11dGVCdG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdBVURJTzogT0ZGJyA6ICdBVURJTzogT04nO1xuICAgICAgdGhpcy5tdXRlQnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgU3RyaW5nKG11dGVkKSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxlZ2VuZEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMudG9nZ2xlTGVnZW5kKCkpO1xuICAgIHRoaXMubGVnZW5kQ2xvc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnRvZ2dsZUxlZ2VuZChmYWxzZSkpO1xuICAgIHRoaXMubGVnZW5kTW9kYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLmxlZ2VuZE1vZGFsKSB0aGlzLnRvZ2dsZUxlZ2VuZChmYWxzZSk7XG4gICAgfSk7XG5cbiAgICBidXMub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgfVxuXG4gIHNldFNjZW5lUmVhZHkocmVhZHk6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnN0YXJ0QnRuLmRpc2FibGVkID0gIXJlYWR5O1xuICAgIGlmIChyZWFkeSkge1xuICAgICAgdGhpcy5zdGFydEJ0bi50ZXh0Q29udGVudCA9ICdPUEVOIFRFTEVHUkFQSCBERVNLJztcbiAgICB9XG4gIH1cblxuICB0b2dnbGVMZWdlbmQoZm9yY2U/OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5sZWdlbmRPcGVuID0gZm9yY2UgIT09IHVuZGVmaW5lZCA/IGZvcmNlIDogIXRoaXMubGVnZW5kT3BlbjtcbiAgICB0aGlzLmxlZ2VuZE1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICF0aGlzLmxlZ2VuZE9wZW4pO1xuICB9XG5cbiAgc2hvd1RvYXN0KG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RFbC50ZXh0Q29udGVudCA9IG1lc3NhZ2U7XG4gICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9LCAyNDAwKTtcbiAgfVxuXG4gIHJlbmRlcihzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgaXNUaXRsZSA9IHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICBjb25zdCBpc0dhbWVPdmVyID0gc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMuaHVkUm9vdC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICB0aGlzLmdhbWVvdmVyTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzR2FtZU92ZXIpO1xuXG4gICAgLy8gVG9wIEhVRCBjb3VudGVyc1xuICAgIHRoaXMuZGF5Q291bnRlci50ZXh0Q29udGVudCA9IGBEQVkgJHtzdGF0ZS5kYXl9IC8gJHtzdGF0ZS5tYXhEYXlzfWA7XG4gICAgdGhpcy50ZW5zaW9uVmFsLnRleHRDb250ZW50ID0gYCR7c3RhdGUudGVuc2lvbn0lYDtcbiAgICB0aGlzLnRlbnNpb25CYXIuc3R5bGUud2lkdGggPSBgJHtzdGF0ZS50ZW5zaW9ufSVgO1xuICAgIHRoaXMudGVuc2lvbkJhci5kYXRhc2V0LmRhbmdlciA9IHN0YXRlLnRlbnNpb24gPj0gNzUgPyAnaGlnaCcgOiBzdGF0ZS50ZW5zaW9uID49IDQ1ID8gJ21lZCcgOiAnbG93JztcblxuICAgIHRoaXMuc3RhYmlsaXR5VmFsLnRleHRDb250ZW50ID0gYCR7c3RhdGUuc3RhYmlsaXR5fSVgO1xuICAgIHRoaXMuc3RhYmlsaXR5QmFyLnN0eWxlLndpZHRoID0gYCR7c3RhdGUuc3RhYmlsaXR5fSVgO1xuICAgIHRoaXMuc3RhYmlsaXR5QmFyLmRhdGFzZXQuZGFuZ2VyID0gc3RhdGUuc3RhYmlsaXR5IDw9IDI1ID8gJ2hpZ2gnIDogc3RhdGUuc3RhYmlsaXR5IDw9IDUwID8gJ21lZCcgOiAnbG93JztcblxuICAgIHRoaXMucHJlc3RpZ2VWYWwudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUucHJlc3RpZ2UpO1xuICAgIHRoaXMudHJlYXRpZXNWYWwudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5kZXRlcnJlbmNlQ291bnR9LyR7c3RhdGUuZGV0ZXJyZW5jZUdvYWx9YDtcblxuICAgIC8vIEFQIFBpcHNcbiAgICBsZXQgcGlwc0h0bWwgPSAnJztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0YXRlLm1heEFwOyBpKyspIHtcbiAgICAgIHBpcHNIdG1sICs9IGA8c3BhbiBjbGFzcz1cImFwLXBpcCAke2kgPCBzdGF0ZS5hcCA/ICdmaWxsZWQnIDogJyd9XCI+PC9zcGFuPmA7XG4gICAgfVxuICAgIHRoaXMuYXBQaXBzLmlubmVySFRNTCA9IHBpcHNIdG1sO1xuXG4gICAgLy8gQ29ybmVyIENhbGVuZGFyIFBhZ2VcbiAgICB0aGlzLmNhbE1vbnRoLnRleHRDb250ZW50ID0gc3RhdGUubW9udGhMYWJlbDtcbiAgICB0aGlzLmNhbE51bS50ZXh0Q29udGVudCA9IHN0YXRlLmRheU51bWJlckxhYmVsO1xuICAgIHRoaXMuY2FsRGF5LnRleHRDb250ZW50ID0gYERBWSAke3N0YXRlLmRheX0gT0YgJHtzdGF0ZS5tYXhEYXlzfWA7XG4gICAgdGhpcy5jYWxGcmVlemVCYWRnZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdGF0ZS5zdW1taXRGcmVlemVUdXJucyA9PT0gMCk7XG5cbiAgICAvLyBJbmNvbWluZyBEaXNwYXRjaCBTbGlwXG4gICAgY29uc3QgZCA9IHN0YXRlLmN1cnJlbnREaXNwYXRjaDtcbiAgICB0aGlzLmRpc3BhdGNoVGFnLnRleHRDb250ZW50ID0gZC50YWc7XG4gICAgdGhpcy5kaXNwYXRjaFRhZy5kYXRhc2V0LnRvbmUgPSBkLnRvbmU7XG4gICAgaWYgKGQuY2F1c2UpIHtcbiAgICAgIHRoaXMuZGlzcGF0Y2hDYXVzZS50ZXh0Q29udGVudCA9IGQuY2F1c2U7XG4gICAgICB0aGlzLmRpc3BhdGNoQ2F1c2UuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZGlzcGF0Y2hDYXVzZS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gICAgdGhpcy5kaXNwYXRjaEhlYWRsaW5lLnRleHRDb250ZW50ID0gZC5oZWFkbGluZTtcbiAgICB0aGlzLmRpc3BhdGNoQm9keS50ZXh0Q29udGVudCA9IGQuYm9keTtcblxuICAgIGlmIChzdGF0ZS5kZWZpYW5jZUJhbm5lcikge1xuICAgICAgdGhpcy5kZWZpYW5jZVN0cmlwLnRleHRDb250ZW50ID0gYERFRklBTkNFOiAke3N0YXRlLmRlZmlhbmNlQmFubmVyLmhlYWRsaW5lfSBcdTIwMTQgJHtzdGF0ZS5kZWZpYW5jZUJhbm5lci5ib2R5fWA7XG4gICAgICB0aGlzLmRlZmlhbmNlU3RyaXAuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZGVmaWFuY2VTdHJpcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBQb3dlciBxdWljay1zZWxlY3Qgc3RyaXBcbiAgICBpZiAodGhpcy5wb3dlclRhYnMuY2hpbGRyZW4ubGVuZ3RoID09PSAwKSB7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIFBPV0VSX09SREVSKSB7XG4gICAgICAgIGNvbnN0IHAgPSBzdGF0ZS5wb3dlcnNbaWRdO1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICdwb3dlci10YWInO1xuICAgICAgICBidG4uZGF0YXNldC5wb3dlciA9IGlkO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdFBvd2VyKGlkKSk7XG4gICAgICAgIHRoaXMucG93ZXJUYWJzLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgQXJyYXkuZnJvbSh0aGlzLnBvd2VyVGFicy5jaGlsZHJlbikuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGNvbnN0IGJ0biA9IGVsIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgICAgY29uc3QgaWQgPSBidG4uZGF0YXNldC5wb3dlciBhcyBQb3dlcklkO1xuICAgICAgY29uc3QgcCA9IHN0YXRlLnBvd2Vyc1tpZF07XG4gICAgICBjb25zdCBhY3RpdmUgPSBzdGF0ZS5zZWxlY3RlZFBvd2VyID09PSBpZDtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBhY3RpdmUpO1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ3ByaW1lZCcsIHAucHJpbWVkTmV4dFR1cm4gJiYgc3RhdGUuc3VtbWl0RnJlZXplVHVybnMgPT09IDApO1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ3dhcicsIHAubGV2ZWwgPj0gMyk7XG4gICAgICBjb25zdCBzaG9ydE5hbWUgPSBwLmlkID09PSAnYXVzdHJpYScgPyAnQXVzdHJpYScgOiBwLm5hbWU7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYDxzcGFuIGNsYXNzPVwicHQtbmFtZVwiPiR7c2hvcnROYW1lfTwvc3Bhbj48c3BhbiBjbGFzcz1cInB0LWx2bCBsdmwtJHtwLmxldmVsfVwiPiR7cC5sZXZlbH08L3NwYW4+YDtcbiAgICB9KTtcblxuICAgIC8vIFNlbGVjdGVkIFBvd2VyIEFjdGlvbiBEZXNrXG4gICAgY29uc3Qgc3AgPSBzdGF0ZS5wb3dlcnNbc3RhdGUuc2VsZWN0ZWRQb3dlcl07XG4gICAgdGhpcy5zZWxlY3RlZFRpdGxlLnRleHRDb250ZW50ID0gYCR7c3AubmFtZX0gKCR7c3AuY2FwaXRhbH0pYDtcbiAgICB0aGlzLnNlbGVjdGVkU3RhdHVzLnRleHRDb250ZW50ID0gYERJQUwgJHtzcC5sZXZlbH06ICR7TU9CSUxJWkFUSU9OX0xBQkVMU1tzcC5sZXZlbF19YDtcbiAgICB0aGlzLnNlbGVjdGVkU3RhdHVzLmNsYXNzTmFtZSA9IGBzdGF0dXMtcGlsbCBsdmwtJHtzcC5sZXZlbH1gO1xuXG4gICAgaWYgKHNwLmRldGVycmVuY2VTaWduZWQpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRIaW50LnRleHRDb250ZW50ID0gJ1Blcm1hbmVudCBEZXRlcnJlbmNlIFRyZWF0eSByYXRpZmllZCBcdTIwMTQgbG9ja2VkIG91dCBvZiB3YXIgZG9taW5vZXMuJztcbiAgICB9IGVsc2UgaWYgKHNwLnByaW1lZE5leHRUdXJuICYmIHN0YXRlLnN1bW1pdEZyZWV6ZVR1cm5zID09PSAwKSB7XG4gICAgICBjb25zdCBzb3VyY2VzID0gc3AucHJpbWVkQnkubWFwKChpZCkgPT4gc3RhdGUucG93ZXJzW2lkXS5uYW1lKS5qb2luKCcsICcpO1xuICAgICAgdGhpcy5zZWxlY3RlZEhpbnQudGV4dENvbnRlbnQgPSBgV0FSTklORzogQWxsaWVkIHdpcmUgZnJvbSAke3NvdXJjZXN9IHdpbGwgZXNjYWxhdGUgJHtzcC5uYW1lfSB0b21vcnJvdyB1bmxlc3Mgc2VhbGVkIWA7XG4gICAgfSBlbHNlIGlmIChzcC5sZXZlbCA9PT0gMikge1xuICAgICAgdGhpcy5zZWxlY3RlZEhpbnQudGV4dENvbnRlbnQgPVxuICAgICAgICBzcC5jb29saW5nT2ZmVHVybnMgPiAwXG4gICAgICAgICAgPyBgQ29vbGluZy1PZmYgU2VhbCBhY3RpdmUgKCR7c3AuY29vbGluZ09mZlR1cm5zfWQpLiBSYWlsIHRpbWV0YWJsZSBwYXVzZWQuYFxuICAgICAgICAgIDogJ0ZpeGVkIHJhaWwgdGltZXRhYmxlIGFjdGl2ZSEgSGFsdCByYWlscyBvciBkZS1lc2NhbGF0ZSBiZWZvcmUgRnVsbCBXYXIuJztcbiAgICB9IGVsc2UgaWYgKHNwLmNvb2xpbmdPZmZUdXJucyA+IDApIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRIaW50LnRleHRDb250ZW50ID0gYENvb2xpbmctT2ZmIFdheCBTZWFsIGFjdGl2ZSBmb3IgJHtzcC5jb29saW5nT2ZmVHVybnN9IG1vcmUgZGF5KHMpLmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRIaW50LnRleHRDb250ZW50ID0gJ1NlbGVjdCBhIHRlbGVncmFwaCBhY3Rpb24gb3IgYWR2YW5jZSB0aGUgY2FsZW5kYXIgZGF5Lic7XG4gICAgfVxuXG4gICAgLy8gQnV0dG9uIHN0YXRlcyAmIGR5bmFtaWMgbGFiZWxzXG4gICAgdGhpcy5idG5Db29saW5nLmRpc2FibGVkID1cbiAgICAgIHN0YXRlLmFwIDwgMSB8fCBzcC5kZXRlcnJlbmNlU2lnbmVkIHx8IHNwLmNvb2xpbmdPZmZUdXJucyA+PSAyO1xuXG4gICAgdGhpcy5idG5EZWVzY2FsYXRlLmRpc2FibGVkID1cbiAgICAgIHN0YXRlLmFwIDwgMiB8fCBzcC5sZXZlbCA9PT0gMCB8fCAoc3AubGV2ZWwgPT09IDMgJiYgc3RhdGUuc3VtbWl0RnJlZXplVHVybnMgPT09IDApO1xuXG4gICAgdGhpcy5idG5EZXRlcnJlbmNlLmRpc2FibGVkID1cbiAgICAgIHN0YXRlLmFwIDwgMyB8fCBzcC5kZXRlcnJlbmNlU2lnbmVkIHx8IHNwLmxldmVsID4gMTtcblxuICAgIGlmIChzcC5sZXZlbCA9PT0gMikge1xuICAgICAgdGhpcy5idG5SYWlsLmlubmVySFRNTCA9IGA8c3Bhbj5IYWx0IFJhaWwgU2NoZWR1bGU8L3NwYW4+PHNtYWxsPjEgQVAgXHUyMDIyIFBhdXNlIFdhcjwvc21hbGw+YDtcbiAgICAgIHRoaXMuYnRuUmFpbC5kaXNhYmxlZCA9IHN0YXRlLmFwIDwgMTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5idG5SYWlsLmlubmVySFRNTCA9IGA8c3Bhbj5TaG93IG9mIEZvcmNlPC9zcGFuPjxzbWFsbD4xIEFQIFx1MjAyMiArU3RhYiAvICtEaWFsPC9zbWFsbD5gO1xuICAgICAgdGhpcy5idG5SYWlsLmRpc2FibGVkID0gc3RhdGUuYXAgPCAxIHx8IHNwLmxldmVsID49IDIgfHwgc3AuZGV0ZXJyZW5jZVNpZ25lZDtcbiAgICB9XG5cbiAgICB0aGlzLmJ0blN1bW1pdC5kaXNhYmxlZCA9XG4gICAgICBzdGF0ZS5hcCA8IDIgfHwgc3RhdGUuc3VtbWl0RnJlZXplVHVybnMgPiAwIHx8IHN0YXRlLnN1bW1pdENvb2xkb3duID4gMDtcbiAgICB0aGlzLmJ0blN1bW1pdC5pbm5lckhUTUwgPVxuICAgICAgc3RhdGUuc3VtbWl0RnJlZXplVHVybnMgPiAwXG4gICAgICAgID8gYDxzcGFuPlN1bW1pdCBBY3RpdmU8L3NwYW4+PHNtYWxsPlRyb29wcyBGcm96ZW48L3NtYWxsPmBcbiAgICAgICAgOiBzdGF0ZS5zdW1taXRDb29sZG93biA+IDBcbiAgICAgICAgPyBgPHNwYW4+RW1lcmdlbmN5IFN1bW1pdDwvc3Bhbj48c21hbGw+V2FpdCAke3N0YXRlLnN1bW1pdENvb2xkb3dufWQ8L3NtYWxsPmBcbiAgICAgICAgOiBgPHNwYW4+RW1lcmdlbmN5IFN1bW1pdDwvc3Bhbj48c21hbGw+MiBBUCBcdTIwMjIgRnJlZXplIDFkPC9zbWFsbD5gO1xuXG4gICAgdGhpcy5idG5DZW5zb3IuZGlzYWJsZWQgPSBzdGF0ZS5hcCA8IDE7XG4gICAgdGhpcy5idG5BcHBlYXNlLmRpc2FibGVkID0gc3RhdGUuYXAgPCAxO1xuICAgIHRoaXMuYnRuUmVzaHVmZmxlLmRpc2FibGVkID0gc3RhdGUuYXAgPCAyO1xuXG4gICAgdGhpcy5idG5BZHZhbmNlLnRleHRDb250ZW50ID1cbiAgICAgIHN0YXRlLmRheSA+PSBzdGF0ZS5tYXhEYXlzIC0gMSA/ICdGSU5BTCBEQVkgLT4nIDogYEFEVkFOQ0UgVE8gREFZICR7c3RhdGUuZGF5ICsgMX0gLT5gO1xuXG4gICAgLy8gR2FtZSBPdmVyIE1vZGFsXG4gICAgaWYgKGlzR2FtZU92ZXIpIHtcbiAgICAgIGNvbnN0IGlzV2luID1cbiAgICAgICAgc3RhdGUub3V0Y29tZSA9PT0gJ3ZpY3RvcnlfcGVhY2UnIHx8IHN0YXRlLm91dGNvbWUgPT09ICd2aWN0b3J5X2RldGVycmVuY2UnO1xuICAgICAgdGhpcy5nYW1lb3ZlclN0YW1wLnRleHRDb250ZW50ID0gaXNXaW4gPyAnUEVBQ0UgUFJFU0VSVkVEJyA6ICdDUklTSVMgTE9TVCc7XG4gICAgICB0aGlzLmdhbWVvdmVyU3RhbXAuZGF0YXNldC53aW4gPSBTdHJpbmcoaXNXaW4pO1xuICAgICAgdGhpcy5nYW1lb3ZlclRpdGxlLnRleHRDb250ZW50ID0gc3RhdGUub3V0Y29tZVRpdGxlO1xuICAgICAgdGhpcy5nYW1lb3ZlclN1bW1hcnkudGV4dENvbnRlbnQgPSBzdGF0ZS5vdXRjb21lU3VtbWFyeTtcbiAgICAgIHRoaXMuZ2FtZW92ZXJTdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXY+PHNwYW4+RGF0ZSBSZWFjaGVkPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5kYXRlTGFiZWx9IChEYXkgJHtzdGF0ZS5kYXl9KTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2PjxzcGFuPkRldGVycmVuY2UgQWNjb3Jkczwvc3Bhbj48c3Ryb25nPiR7c3RhdGUuZGV0ZXJyZW5jZUNvdW50fSAvICR7c3RhdGUuZGV0ZXJyZW5jZUdvYWx9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXY+PHNwYW4+R2xvYmFsIFRlbnNpb248L3NwYW4+PHN0cm9uZz4ke3N0YXRlLnRlbnNpb259JTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2PjxzcGFuPkRpcGxvbWF0aWMgU2NvcmU8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLnNjb3JlfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgYDtcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNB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TUFDVixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixRQUFRO0FBQUEsTUFDUixlQUFlO0FBQUEsSUFDakI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixRQUFRO0FBQUEsTUFDUixlQUFlO0FBQUEsSUFDakI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixRQUFRO0FBQUEsTUFDUixlQUFlO0FBQUEsSUFDakI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixRQUFRO0FBQUEsTUFDUixlQUFlO0FBQUEsSUFDakI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixRQUFRO0FBQUEsTUFDUixlQUFlO0FBQUEsSUFDakI7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixRQUFRO0FBQUEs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QUFBLElBQ2xCLENBQUM7QUFHRCxlQUFXLE9BQU8sS0FBSyxTQUFTLE1BQU07QUFDcEMsWUFBTSxTQUFTLFdBQVc7QUFDMUIsVUFBSSxRQUFRO0FBQ1YsZUFBTyxNQUFNLGNBQWM7QUFDM0IsZUFBTyxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUNqRCxZQUFFLGVBQWU7QUFBQSxRQUNuQixDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0YsQ0FBQztBQUdELFdBQU8sT0FBTztBQUFBLE1BQ1osT0FBTztBQUFBLFFBQ0wsUUFBUSxNQUFNO0FBQUEsUUFDZCxPQUFPLE1BQU07QUFBQSxRQUNiLE9BQU87QUFBQSxRQUNQLEtBQUssTUFBTTtBQUFBLFFBQ1gsU0FBUyxNQUFNO0FBQUEsUUFDZixXQUFXLE1BQU07QUFBQSxRQUNqQixVQUFVLE1BQU07QUFBQSxRQUNoQixJQUFJLE1BQU07QUFBQSxRQUNWLGlCQUFpQixNQUFNO0FBQUEsUUFDdkIsU0FBUyxNQUFNO0FBQUEsUUFDZixlQUFlLE1BQU07QUFBQSxRQUNyQixRQUFRLEVBQUUsR0FBRyxNQUFNLE9BQU8sUUFBUSxJQUFJLEdBQUcsTUFBTSxPQUFPLFFBQVEsR0FBRztBQUFBLE1BQ25FO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBRW5CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxDQUFDLENBQUM7QUFDakQsaUJBQVMsSUFBSSxHQUFHLElBQUksU0FBUyxNQUFNLFdBQVcsV0FBVyxLQUFLO0FBQzVELHFCQUFXLEtBQUs7QUFBQSxRQUNsQjtBQUNBLFlBQUksT0FBTyxLQUFLO0FBQ2hCLHlCQUFpQjtBQUNqQixZQUFJLEtBQUssaUJBQWlCLEVBQUUsT0FBTyxNQUFNLENBQUM7QUFBQSxNQUM1QztBQUFBLE1BQ0EsUUFBUTtBQUNOLGNBQU0sU0FBUztBQUNmLG1CQUFXLE1BQU0sTUFBTSxVQUFVO0FBQUEsTUFDbkM7QUFBQSxNQUNBLFNBQVM7QUFDUCxjQUFNLFNBQVM7QUFDZixtQkFBVyxNQUFNLE9BQU8sVUFBVTtBQUFBLE1BQ3BDO0FBQUEsTUFDQTtBQUFBLE1BQ0EsU0FBUztBQUFBLE1BQ1Q7QUFBQSxNQUNBLFlBQVk7QUFBQSxNQUNaLGNBQWMsTUFBTTtBQUFBLElBQ3RCO0FBRUEsUUFBSSxPQUFPLEtBQUs7QUFDaEIscUJBQWlCO0FBQUEsRUFDbkI7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJkIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
