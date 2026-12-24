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

  // ../tmp/pf-build-phaser-shim-DoUS2K/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-DoUS2K/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/sfx.ts
  var SFX_MAP = {
    stamp: "assets/audio/sfx_stamp.wav",
    seal: "assets/audio/sfx_seal.wav",
    pact: "assets/audio/sfx_pact.wav",
    crisis: "assets/audio/sfx_crisis.wav",
    build: "assets/audio/sfx_build.wav",
    decline: "assets/audio/sfx_decline.wav",
    turn: "assets/audio/sfx_turn.wav",
    victory: "assets/audio/sfx_victory.wav",
    gameover: "assets/audio/sfx_gameover.wav"
  };
  var BGM_KEY = "bgm_bandung";
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "bandung_sovereign_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      const tracks = {
        [BGM_KEY]: "assets/audio/bandung_theme.mp3",
        ...SFX_MAP
      };
      await this.mgr.load(tracks);
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm(BGM_KEY, { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(key) {
      this.mgr.unlock();
      this.mgr.playSfx(key, { volume: 0.75, jitter: 0.04 });
    }
    toggleMute() {
      const next = this.mgr.toggleMute();
      return next;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };
  var gameAudio = new GameAudio();

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/content.ts
  var PLAYER_MAP_POS = { nx: 0.515, ny: 0.465 };
  var PILLAR_CONFIG = {
    schools: {
      name: "Public Schools",
      shortName: "Schools",
      maxLevel: 5,
      baseCost: 20,
      costStep: 5,
      summary: "+6 Trust \xB7 +2 Trust/yr"
    },
    clinics: {
      name: "Rural Clinics",
      shortName: "Rural Clinics",
      maxLevel: 5,
      baseCost: 18,
      costStep: 5,
      summary: "+7 Trust \xB7 Crisis Shield"
    },
    industry: {
      name: "Import-Substitution Industry",
      shortName: "ISI Industry",
      maxLevel: 5,
      baseCost: 24,
      costStep: 6,
      summary: "+8 Tr/yr \xB7 +5 Trade"
    }
  };
  function createInitialPartners() {
    return [
      {
        id: "nusantara",
        name: "Nusantara Republic",
        region: "Maritime Southeast Asia",
        spriteKey: "nation_archipelago",
        nx: 0.675,
        ny: 0.575,
        specialty: "Spice, rubber & inter-island shipping",
        flavor: "Host of the 1955 Bandung hall. Eager to anchor an Afro-Asian maritime shipping and cultural accord.",
        tier: 0,
        tier1Cost: 16,
        tier2Cost: 22
      },
      {
        id: "lotus",
        name: "Lotus Union",
        region: "Mainland Asia",
        spriteKey: "nation_riverland",
        nx: 0.615,
        ny: 0.345,
        specialty: "Textiles, rice surpluses & civil engineering",
        flavor: "Champion of constitutional panchsheel coexistence and cooperative technical exchanges.",
        tier: 0,
        tier1Cost: 18,
        tier2Cost: 24
      },
      {
        id: "delta",
        name: "Nile Delta Republic",
        region: "North Africa",
        spriteKey: "nation_delta",
        nx: 0.365,
        ny: 0.365,
        specialty: "Canal transit, cotton & non-aligned broadcasting",
        flavor: "Steward of a vital maritime canal seeking collective diplomatic backing against foreign intervention.",
        tier: 0,
        tier1Cost: 18,
        tier2Cost: 24
      },
      {
        id: "volta",
        name: "Volta Free State",
        region: "West Africa",
        spriteKey: "nation_savanna",
        nx: 0.265,
        ny: 0.525,
        specialty: "Cocoa cooperatives & hydroelectric vision",
        flavor: "Pioneer of Pan-African independence aiming to pool raw commodity pricing with fellow republics.",
        tier: 0,
        tier1Cost: 16,
        tier2Cost: 22
      },
      {
        id: "rift",
        name: "Rift Valley Federation",
        region: "East Africa",
        spriteKey: "nation_highland",
        nx: 0.39,
        ny: 0.625,
        specialty: "Highland coffee, rail links & rural literacy",
        flavor: "Linking Indian Ocean ports to inland highlands through shared rail and public health networks.",
        tier: 0,
        tier1Cost: 16,
        tier2Cost: 22
      }
    ];
  }
  var HISTORICAL_EVENTS = {
    1948: {
      id: "crisis_constitution",
      year: 1948,
      kind: "crisis",
      kicker: "1948 \xB7 Domestic Crisis",
      title: "Constitutional Drafting Deadlock",
      description: "Provincial delegates are deadlocked over parliamentary representation and minority protections in the new charter. Without consensus, civic confidence will falter.",
      choices: [
        {
          id: "committee",
          label: "Convene Local Citizen Committees",
          detail: "Hold town-hall hearings across districts to co-author a federal bill of rights.",
          costTreasury: 14,
          synergyPillar: "schools",
          delta: { civicTrust: 10, sovereignty: 4 },
          sfx: "seal"
        },
        {
          id: "regional",
          label: "Invite Afro-Asian Legal Observers",
          detail: "Share constitutional models with Bandung partners to broker a fair compromise.",
          minPacts: 1,
          delta: { civicTrust: 6, sovereignty: 3, tradeResilience: 4 },
          sfx: "pact"
        },
        {
          id: "decree",
          label: "Issue Interim Executive Charter",
          detail: "Bypass provincial debate to save funds, risking public disillusionment.",
          delta: { civicTrust: -11, sovereignty: -3 },
          sfx: "stamp"
        }
      ]
    },
    1949: {
      id: "aid_western_steel",
      year: 1949,
      kind: "superpower",
      kicker: "1949 \xB7 Superpower Telegram",
      title: "Western Industrial Bloc Credit Line",
      description: "Envoys from the Western Industrial Bloc offer immediate hard currency and factory blueprints\u2014on the condition that you grant exclusive mineral leases and sign a mutual defense pledge.",
      choices: [
        {
          id: "decline",
          label: "Politely Decline \u2014 Stay Non-Aligned",
          detail: "Affirm full control over national resources and foreign policy.",
          delta: { sovereignty: 8, civicTrust: 5, nonAlignedPoints: 2 },
          sfx: "decline"
        },
        {
          id: "accept",
          label: "Accept Credit Line (Strings Attached)",
          detail: "Rapidly fund domestic industry, but surrender diplomatic autonomy.",
          delta: { treasury: 34, industry: 1, sovereignty: -18, civicTrust: -5 },
          sfx: "stamp"
        }
      ]
    },
    1950: {
      id: "crisis_monsoon_health",
      year: 1950,
      kind: "crisis",
      kicker: "1950 \xB7 Domestic Crisis",
      title: "Monsoon Rural Health Outbreak",
      description: "Heavy seasonal floods have contaminated rural wells. Villages urgently need mobile sanitation teams and medicine before confidence in the new republic erodes.",
      choices: [
        {
          id: "committee",
          label: "Mobilize Village Health Committees",
          detail: "Dispatch rural medics and local volunteers with clean-water kits.",
          costTreasury: 15,
          synergyPillar: "clinics",
          delta: { civicTrust: 11, sovereignty: 3 },
          sfx: "seal"
        },
        {
          id: "regional",
          label: "Coordinate Regional Medical Airlift",
          detail: "Pool quinine and sanitation supplies through your regional trade pacts.",
          minPacts: 1,
          costTreasury: 6,
          delta: { civicTrust: 8, tradeResilience: 5 },
          sfx: "pact"
        },
        {
          id: "decree",
          label: "Ration Urban Hospital Reserves",
          detail: "Preserve the treasury while rural districts endure severe shortages.",
          delta: { civicTrust: -13, sovereignty: -2 },
          sfx: "stamp"
        }
      ]
    },
    1951: {
      id: "aid_eastern_hydro",
      year: 1951,
      kind: "superpower",
      kicker: "1951 \xB7 Superpower Telegram",
      title: "Eastern Command Bloc Turbine Offer",
      description: "The Eastern Command Bloc proposes financing a grand river dam and heavy machinery plant\u2014requiring political advisors inside your planning ministry and aligned UN votes.",
      choices: [
        {
          id: "decline",
          label: "Decline Strings \u2014 Guard Independence",
          detail: "Keep your planning ministry strictly answerable to your own parliament.",
          delta: { sovereignty: 8, civicTrust: 4, nonAlignedPoints: 2 },
          sfx: "decline"
        },
        {
          id: "accept",
          label: "Sign Bloc Turbine Treaty",
          detail: "Gain immediate capital and industrial capacity at a steep sovereignty cost.",
          delta: { treasury: 36, tradeResilience: 6, sovereignty: -19, civicTrust: -4 },
          sfx: "stamp"
        }
      ]
    },
    1952: {
      id: "crisis_currency",
      year: 1952,
      kind: "crisis",
      kicker: "1952 \xB7 Domestic Crisis",
      title: "Import Currency Crunch",
      description: "Former colonial clearinghouses have tightened foreign exchange, stalling imported spare parts for railways and mills.",
      choices: [
        {
          id: "committee",
          label: "Form Cooperative Workshop Boards",
          detail: "Fund local machinists and import-substitution guilds to fabricate spare parts.",
          costTreasury: 16,
          synergyPillar: "industry",
          delta: { tradeResilience: 10, civicTrust: 7, sovereignty: 4 },
          sfx: "build"
        },
        {
          id: "regional",
          label: "Establish Barter Clearing With Partners",
          detail: "Trade agricultural goods directly with pact partners, bypassing foreign currency.",
          minPacts: 2,
          delta: { tradeResilience: 12, treasury: 8, sovereignty: 5 },
          sfx: "pact"
        },
        {
          id: "decree",
          label: "Freeze Wages & Import Quotas",
          detail: "Weather the shortfall cheaply, though workers protest rising prices.",
          delta: { civicTrust: -12, tradeResilience: -4 },
          sfx: "stamp"
        }
      ]
    },
    1953: {
      id: "crisis_literacy",
      year: 1953,
      kind: "crisis",
      kicker: "1953 \xB7 Domestic Crisis",
      title: "National Literacy & Press Drive",
      description: "Millions of newly enfranchised citizens still lack primary textbooks in local languages, hampering upcoming municipal elections.",
      choices: [
        {
          id: "committee",
          label: "Launch Local Literacy Brigades",
          detail: "Empower district school committees to print primers and open night classes.",
          costTreasury: 15,
          synergyPillar: "schools",
          delta: { civicTrust: 12, sovereignty: 4 },
          sfx: "seal"
        },
        {
          id: "decree",
          label: "Delay Rural Printing Until Next Budget",
          detail: "Conserve treasury now, leaving rural towns underserved.",
          delta: { civicTrust: -10 },
          sfx: "stamp"
        }
      ]
    },
    1954: {
      id: "aid_western_port",
      year: 1954,
      kind: "superpower",
      kicker: "1954 \xB7 Superpower Telegram",
      title: "Deep-Water Naval & Port Grant",
      description: "The Western Industrial Bloc offers to modernize your primary harbor for free\u2014provided their naval fleet receives permanent refueling and docking rights.",
      choices: [
        {
          id: "decline",
          label: "Refuse Foreign Naval Bases",
          detail: "Uphold regional neutrality ahead of the upcoming Bandung Conference.",
          delta: { sovereignty: 9, civicTrust: 5, nonAlignedPoints: 2 },
          sfx: "decline"
        },
        {
          id: "accept",
          label: "Accept Port Modernization (Naval Strings)",
          detail: "Boosts treasury and maritime trade, but compromises non-aligned credibility.",
          delta: { treasury: 32, tradeResilience: 10, sovereignty: -20, civicTrust: -6 },
          sfx: "stamp"
        }
      ]
    },
    1955: {
      id: "summit_bandung",
      year: 1955,
      kind: "summit",
      kicker: "1955 \xB7 Historic Milestone",
      title: "The Bandung Asian-African Conference",
      description: "Delegates from 29 newly independent nations gather beneath one roof to adopt the Ten Principles of Bandung (Dasasila). Which pillar will your delegation champion in the Final Communiqu\xE9?",
      choices: [
        {
          id: "sovereignty_charter",
          label: "Champion Sovereign Non-Interference",
          detail: "Lead the pledge against Cold War military pacts and foreign bases.",
          delta: { sovereignty: 14, civicTrust: 6, nonAlignedPoints: 3 },
          sfx: "seal"
        },
        {
          id: "trade_solidarity",
          label: "Champion Afro-Asian Trade Solidarity",
          detail: "Establish joint shipping, technical training, and commodity stabilization.",
          delta: { tradeResilience: 16, treasury: 16, sovereignty: 6, nonAlignedPoints: 2 },
          sfx: "pact"
        },
        {
          id: "cultural_civic",
          label: "Champion Education & Civic Renewal",
          detail: "Launch cross-continental university exchanges and public health charters.",
          delta: { civicTrust: 14, schools: 1, sovereignty: 6, nonAlignedPoints: 2 },
          sfx: "build"
        }
      ]
    },
    1956: {
      id: "crisis_maritime",
      year: 1956,
      kind: "crisis",
      kicker: "1956 \xB7 Regional Shock",
      title: "Maritime Canal & Freight Bottleneck",
      description: "Geopolitical tension over a major intercontinental canal has spiked global shipping rates, threatening vital imports and export revenues.",
      choices: [
        {
          id: "regional",
          label: "Activate Bandung Merchant Pool",
          detail: "Reroute freight through your Afro-Asian pact partners at cooperative tariffs.",
          minPacts: 2,
          delta: { tradeResilience: 10, sovereignty: 6, civicTrust: 6 },
          sfx: "pact"
        },
        {
          id: "committee",
          label: "Form Domestic Port & Ration Committee",
          detail: "Coordinate port workers and merchants to stabilize domestic supply chains.",
          costTreasury: 16,
          synergyPillar: "industry",
          delta: { civicTrust: 8, tradeResilience: 6 },
          sfx: "seal"
        },
        {
          id: "decree",
          label: "Pass Freight Surcharges to Consumers",
          detail: "Avoid public spending at the cost of household hardship.",
          delta: { civicTrust: -12, tradeResilience: -6 },
          sfx: "stamp"
        }
      ]
    },
    1957: {
      id: "aid_eastern_machinery",
      year: 1957,
      kind: "superpower",
      kicker: "1957 \xB7 Superpower Telegram",
      title: "Eastern Heavy Machinery Consortium",
      description: "The Eastern Command Bloc offers tractor factories and cheap steel\u2014in exchange for exclusive ten-year export quotas and ideological media agreements.",
      choices: [
        {
          id: "decline",
          label: "Decline Exclusive Quotas",
          detail: "Keep your exports diversified across non-aligned partners.",
          delta: { sovereignty: 9, civicTrust: 4, nonAlignedPoints: 2 },
          sfx: "decline"
        },
        {
          id: "accept",
          label: "Accept Consortium Deal (Strings Attached)",
          detail: "Substantial industrial injection, but narrows diplomatic freedom.",
          delta: { treasury: 34, industry: 1, sovereignty: -19, civicTrust: -5 },
          sfx: "stamp"
        }
      ]
    },
    1958: {
      id: "crisis_harvest",
      year: 1958,
      kind: "crisis",
      kicker: "1958 \xB7 Domestic Crisis",
      title: "Regional Grain Harvest Shortfall",
      description: "An erratic dry season has cut staple grain yields across inland provinces. Prompt civic action is needed to prevent urban price spikes.",
      choices: [
        {
          id: "committee",
          label: "Empower Village Granary Committees",
          detail: "Purchase and distribute regional reserves transparently with local elders.",
          costTreasury: 17,
          synergyPillar: "clinics",
          delta: { civicTrust: 11, sovereignty: 3 },
          sfx: "seal"
        },
        {
          id: "regional",
          label: "Invoke Bandung Grain Reserve Swap",
          detail: "Import surplus rice and grain from partner republics on zero-interest terms.",
          minPacts: 2,
          costTreasury: 6,
          delta: { civicTrust: 9, tradeResilience: 6 },
          sfx: "pact"
        },
        {
          id: "decree",
          label: "Impose Strict Urban Ration Cards",
          detail: "Conserve treasury, though long breadlines test public patience.",
          delta: { civicTrust: -13 },
          sfx: "stamp"
        }
      ]
    },
    1959: {
      id: "crisis_grid",
      year: 1959,
      kind: "crisis",
      kicker: "1959 \xB7 Domestic Crisis",
      title: "Industrial Power Grid Strain",
      description: "Growing domestic workshops and night schools are outpacing colonial-era generators, causing rolling evening blackouts.",
      choices: [
        {
          id: "committee",
          label: "Fund Municipal Micro-Hydro Co-ops",
          detail: "Pair local engineers with district councils to expand community power.",
          costTreasury: 18,
          synergyPillar: "industry",
          delta: { civicTrust: 8, tradeResilience: 8, sovereignty: 4 },
          sfx: "build"
        },
        {
          id: "decree",
          label: "Curtail Residential Evening Power",
          detail: "Keep factories running cheaply, but frustrate households and schools.",
          delta: { civicTrust: -11 },
          sfx: "stamp"
        }
      ]
    },
    1960: {
      id: "aid_western_agri",
      year: 1960,
      kind: "superpower",
      kicker: "1960 \xB7 Superpower Telegram",
      title: "Western Surplus Food & Credit Package",
      description: "The Year of Africa brings heightened Cold War competition. Western delegates offer generous grain credits\u2014if you endorse their regional security pact.",
      choices: [
        {
          id: "decline",
          label: "Decline Security Pact \u2014 Stay Non-Aligned",
          detail: "Stand with newly independent African republics in full neutrality.",
          delta: { sovereignty: 10, civicTrust: 5, nonAlignedPoints: 2 },
          sfx: "decline"
        },
        {
          id: "accept",
          label: "Accept Credit Package (Strings Attached)",
          detail: "Fills the treasury quickly, but undercuts Non-Aligned Movement standing.",
          delta: { treasury: 38, civicTrust: 2, sovereignty: -20 },
          sfx: "stamp"
        }
      ]
    },
    1961: {
      id: "crisis_belgrade",
      year: 1961,
      kind: "summit",
      kicker: "1961 \xB7 Non-Aligned Movement",
      title: "Founding of the Non-Aligned Movement",
      description: "Six years after Bandung, non-aligned states convene to formalize a permanent movement for peaceful coexistence and economic self-determination.",
      choices: [
        {
          id: "founding_pledge",
          label: "Co-Sign the Non-Aligned Charter",
          detail: "Commit diplomatic resources to permanent Afro-Asian coordination.",
          costTreasury: 12,
          delta: { sovereignty: 12, civicTrust: 8, tradeResilience: 8, nonAlignedPoints: 3 },
          sfx: "seal"
        },
        {
          id: "observer_seat",
          label: "Attend as Careful Observer",
          detail: "Maintain modest representation without extra fiscal outlay.",
          delta: { sovereignty: 5, civicTrust: 3, nonAlignedPoints: 1 },
          sfx: "pact"
        }
      ]
    },
    1962: {
      id: "crisis_staffing",
      year: 1962,
      kind: "crisis",
      kicker: "1962 \xB7 Domestic Crisis",
      title: "Teacher & Rural Medic Staffing Gap",
      description: "Rapid expansion of public services has outstripped trained staff in remote provinces. Communities call for a national civic fellowship.",
      choices: [
        {
          id: "committee",
          label: "Establish Civic Service Training Boards",
          detail: "Train local graduates as community teachers and mobile clinic nurses.",
          costTreasury: 18,
          synergyPillar: "schools",
          delta: { civicTrust: 12, sovereignty: 4 },
          sfx: "seal"
        },
        {
          id: "regional",
          label: "Launch Bandung Technical Exchange",
          detail: "Swap educators and physicians with your Solidarity Pact partners.",
          minPacts: 3,
          delta: { civicTrust: 10, tradeResilience: 6, sovereignty: 5 },
          sfx: "pact"
        },
        {
          id: "decree",
          label: "Consolidate Distant Rural Posts",
          detail: "Save funds by closing smaller provincial stations.",
          delta: { civicTrust: -12 },
          sfx: "stamp"
        }
      ]
    },
    1963: {
      id: "aid_eastern_telecom",
      year: 1963,
      kind: "superpower",
      kicker: "1963 \xB7 Superpower Telegram",
      title: "Bloc Telecommunications & Broadcast Deal",
      description: "Superpower negotiators offer a nationwide radio and telegraph backbone\u2014requiring joint editorial oversight of international news relays.",
      choices: [
        {
          id: "decline",
          label: "Decline Editorial Strings",
          detail: "Protect an independent national press and non-aligned broadcast voice.",
          delta: { sovereignty: 10, civicTrust: 6, nonAlignedPoints: 2 },
          sfx: "decline"
        },
        {
          id: "accept",
          label: "Accept Broadcast Deal (Strings Attached)",
          detail: "Gain immediate funds and trade reach, but lose sovereign autonomy.",
          delta: { treasury: 36, tradeResilience: 8, sovereignty: -21, civicTrust: -5 },
          sfx: "stamp"
        }
      ]
    },
    1964: {
      id: "crisis_referendum",
      year: 1964,
      kind: "crisis",
      kicker: "1964 \xB7 Domestic Milestone",
      title: "Decade Constitutional Review",
      description: "On the eve of Bandung\u2019s tenth anniversary, citizens review your nation\u2019s democratic institutions, local cooperatives, and self-reliance charter.",
      choices: [
        {
          id: "committee",
          label: "Host Open Civic Assembly & Audit",
          detail: "Invite local committees to ratify long-term protections for schools and clinics.",
          costTreasury: 16,
          synergyPillar: "clinics",
          delta: { civicTrust: 12, sovereignty: 6 },
          sfx: "seal"
        },
        {
          id: "decree",
          label: "Postpone Review Until After 1965",
          detail: "Keep the treasury full, though civic reformers express disappointment.",
          delta: { civicTrust: -9, sovereignty: -2 },
          sfx: "stamp"
        }
      ]
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/state/gameStore.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  var GameStore = class extends eventemitter3_default {
    state;
    constructor() {
      super();
      this.state = this.buildInitialState("title");
    }
    buildInitialState(screen) {
      const base = {
        screen,
        year: 1947,
        startYear: 1947,
        targetYear: 1965,
        sovereignty: 72,
        civicTrust: 64,
        treasury: 48,
        tradeResilience: 20,
        schools: 1,
        clinics: 1,
        industry: 1,
        actionsLeft: 2,
        maxActions: 2,
        nonAlignedPoints: 0,
        offersDeclined: 0,
        offersAccepted: 0,
        crisesResolved: 0,
        partners: createInitialPartners(),
        selectedPartnerId: null,
        activeEvent: null,
        victory: false,
        endReason: "",
        lastTicker: "1947: Independence declared. Tap a nation on the Bandung Table or invest in domestic pillars.",
        score: 0
      };
      base.score = this.computeScore(base);
      return base;
    }
    computeScore(s = this.state) {
      const pactPoints = s.partners.reduce((acc, p) => acc + p.tier * 60, 0);
      const pillarPoints = (s.schools + s.clinics + s.industry - 3) * 35;
      const progressPoints = (s.year - s.startYear) * 25;
      return Math.max(
        0,
        Math.round(
          s.sovereignty * 5 + s.civicTrust * 5 + s.tradeResilience * 3 + pactPoints + pillarPoints + s.nonAlignedPoints * 40 + progressPoints
        )
      );
    }
    getPillarCost(pillar) {
      const cfg = PILLAR_CONFIG[pillar];
      const lvl = this.state[pillar];
      return cfg.baseCost + (lvl - 1) * cfg.costStep;
    }
    getYearlyIncome() {
      const pactIncome = this.state.partners.reduce(
        (sum, p) => sum + (p.tier === 1 ? 4 : p.tier === 2 ? 10 : 0),
        0
      );
      const tradeDividend = Math.floor(this.state.tradeResilience / 15) * 2;
      const baseTax = 10 + this.state.industry * 7 + pactIncome + tradeDividend;
      const upkeep = 4;
      return Math.max(6, baseTax - upkeep);
    }
    getActivePactCount() {
      return this.state.partners.filter((p) => p.tier >= 1).length;
    }
    getEffectiveChoiceCost(choice) {
      let cost = choice.costTreasury ?? 0;
      if (cost > 0 && choice.synergyPillar) {
        const lvl = this.state[choice.synergyPillar];
        const discount = Math.min(6, (lvl - 1) * 2);
        cost = Math.max(4, cost - discount);
      }
      return cost;
    }
    startGame() {
      gameAudio.unlockAndStartBgm();
      gameAudio.play("seal");
      this.state = this.buildInitialState("playing");
      this.emit("effect", { kind: "year", label: "1947 \xB7 SOVEREIGNTY" });
      this.emit("change", this.state);
    }
    selectPartner(partnerId) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return;
      if (this.state.selectedPartnerId === partnerId) {
        this.state.selectedPartnerId = null;
      } else {
        this.state.selectedPartnerId = partnerId;
        if (partnerId) gameAudio.play("stamp");
      }
      this.emit("change", this.state);
    }
    investPillar(pillar) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return false;
      if (this.state.actionsLeft <= 0) return false;
      const cfg = PILLAR_CONFIG[pillar];
      if (this.state[pillar] >= cfg.maxLevel) return false;
      const cost = this.getPillarCost(pillar);
      if (this.state.treasury < cost) return false;
      this.state.treasury -= cost;
      this.state.actionsLeft -= 1;
      this.state[pillar] += 1;
      let label = "";
      if (pillar === "schools") {
        this.state.civicTrust = clamp(this.state.civicTrust + 6, 0, 100);
        this.state.sovereignty = clamp(this.state.sovereignty + 2, 0, 100);
        label = "+6 Trust \xB7 Schools Lv." + this.state.schools;
        this.state.lastTicker = `Expanded ${cfg.name} to Lv.${this.state.schools}: rising literacy strengthens civic trust.`;
      } else if (pillar === "clinics") {
        this.state.civicTrust = clamp(this.state.civicTrust + 7, 0, 100);
        this.state.sovereignty = clamp(this.state.sovereignty + 2, 0, 100);
        label = "+7 Trust \xB7 Clinics Lv." + this.state.clinics;
        this.state.lastTicker = `Expanded ${cfg.name} to Lv.${this.state.clinics}: rural communities gain crisis resilience.`;
      } else {
        this.state.tradeResilience = clamp(this.state.tradeResilience + 5, 0, 100);
        this.state.sovereignty = clamp(this.state.sovereignty + 2, 0, 100);
        label = "+8/yr \xB7 Industry Lv." + this.state.industry;
        this.state.lastTicker = `Expanded ${cfg.name} to Lv.${this.state.industry}: domestic manufacturing boosts self-reliance.`;
      }
      this.state.score = this.computeScore();
      gameAudio.play("build");
      this.emit("effect", { kind: "build", label, color: "#1A5E63" });
      this.emit("change", this.state);
      return true;
    }
    forgePact(partnerId) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return false;
      if (this.state.actionsLeft <= 0) return false;
      const partner = this.state.partners.find((p) => p.id === partnerId);
      if (!partner || partner.tier >= 2) return false;
      const cost = partner.tier === 0 ? partner.tier1Cost : partner.tier2Cost;
      if (this.state.treasury < cost) return false;
      this.state.treasury -= cost;
      this.state.actionsLeft -= 1;
      if (partner.tier === 0) {
        partner.tier = 1;
        this.state.tradeResilience = clamp(this.state.tradeResilience + 10, 0, 100);
        this.state.civicTrust = clamp(this.state.civicTrust + 5, 0, 100);
        this.state.sovereignty = clamp(this.state.sovereignty + 3, 0, 100);
        this.state.nonAlignedPoints += 1;
        this.state.lastTicker = `Trade Accord sealed with ${partner.name}! (+10 Trade Resilience, +3% Sovereignty)`;
        this.emit("effect", {
          kind: "pact",
          partnerId: partner.id,
          label: "+10 Trade \xB7 Accord Sealed",
          color: "#E2A83B"
        });
      } else {
        partner.tier = 2;
        this.state.tradeResilience = clamp(this.state.tradeResilience + 14, 0, 100);
        this.state.civicTrust = clamp(this.state.civicTrust + 7, 0, 100);
        this.state.sovereignty = clamp(this.state.sovereignty + 5, 0, 100);
        this.state.nonAlignedPoints += 2;
        this.state.lastTicker = `Bandung Solidarity Pact ratified with ${partner.name}! (+14 Trade, +5% Sovereignty)`;
        this.emit("effect", {
          kind: "pact",
          partnerId: partner.id,
          label: "+14 Trade \xB7 Solidarity Pact",
          color: "#1A5E63"
        });
      }
      this.state.score = this.computeScore();
      gameAudio.play("pact");
      this.emit("change", this.state);
      return true;
    }
    advanceYear() {
      if (this.state.screen !== "playing" || this.state.activeEvent) return;
      this.state.selectedPartnerId = null;
      const income = this.getYearlyIncome();
      this.state.treasury += income;
      const schoolTrust = Math.max(0, (this.state.schools - 1) * 2);
      if (schoolTrust > 0) {
        this.state.civicTrust = clamp(this.state.civicTrust + schoolTrust, 0, 100);
      }
      const pactCount = this.getActivePactCount();
      const pressure = this.state.tradeResilience >= 55 || pactCount >= 3 ? 1 : 3;
      this.state.sovereignty = clamp(this.state.sovereignty - pressure, 0, 100);
      this.state.year += 1;
      this.state.actionsLeft = this.state.maxActions;
      if (this.checkEndConditions()) {
        return;
      }
      if (this.state.year >= this.state.targetYear) {
        this.state.victory = true;
        this.state.screen = "gameover";
        this.state.endReason = "Your republic reached 1965 with its independence intact, anchoring the Non-Aligned Movement across Asia and Africa.";
        this.state.score = this.computeScore();
        gameAudio.play("victory");
        this.emit("effect", { kind: "seal", label: "1965 \xB7 SOVEREIGN PATH COMPLETE" });
        this.emit("change", this.state);
        return;
      }
      const ev = HISTORICAL_EVENTS[this.state.year] ?? null;
      if (ev) {
        this.state.activeEvent = ev;
        this.state.lastTicker = `${this.state.year}: ${ev.title} \u2014 diplomatic decision required.`;
        gameAudio.play(ev.kind === "summit" ? "seal" : "crisis");
        this.emit("effect", {
          kind: ev.kind === "summit" ? "seal" : "crisis",
          label: `${this.state.year} \xB7 ${ev.title}`
        });
      } else {
        gameAudio.play("turn");
        this.state.lastTicker = `${this.state.year}: +${income} Treasury collected. Cold War pressure -${pressure}% Sovereignty.`;
        this.emit("effect", { kind: "year", label: `${this.state.year} \xB7 +${income} Treasury` });
      }
      this.state.score = this.computeScore();
      this.emit("change", this.state);
    }
    resolveEventChoice(choiceId) {
      const ev = this.state.activeEvent;
      if (!ev || this.state.screen !== "playing") return false;
      const choice = ev.choices.find((c) => c.id === choiceId);
      if (!choice) return false;
      const cost = this.getEffectiveChoiceCost(choice);
      if (cost > this.state.treasury) return false;
      if (choice.minPacts && this.getActivePactCount() < choice.minPacts) return false;
      this.state.treasury -= cost;
      const clinicMitigation = Math.min(4, Math.max(0, this.state.clinics - 1));
      const d = choice.delta;
      let trustDelta = d.civicTrust ?? 0;
      if (trustDelta < 0 && ev.kind === "crisis") {
        trustDelta = Math.min(-2, trustDelta + clinicMitigation);
      }
      this.state.sovereignty = clamp(this.state.sovereignty + (d.sovereignty ?? 0), 0, 100);
      this.state.civicTrust = clamp(this.state.civicTrust + trustDelta, 0, 100);
      this.state.treasury = Math.max(0, this.state.treasury + (d.treasury ?? 0));
      this.state.tradeResilience = clamp(
        this.state.tradeResilience + (d.tradeResilience ?? 0),
        0,
        100
      );
      if (d.schools) {
        this.state.schools = Math.min(PILLAR_CONFIG.schools.maxLevel, this.state.schools + d.schools);
      }
      if (d.clinics) {
        this.state.clinics = Math.min(PILLAR_CONFIG.clinics.maxLevel, this.state.clinics + d.clinics);
      }
      if (d.industry) {
        this.state.industry = Math.min(
          PILLAR_CONFIG.industry.maxLevel,
          this.state.industry + d.industry
        );
      }
      if (d.nonAlignedPoints) {
        this.state.nonAlignedPoints += d.nonAlignedPoints;
      }
      if (ev.kind === "superpower") {
        if (choice.id === "decline") this.state.offersDeclined += 1;
        if (choice.id === "accept") this.state.offersAccepted += 1;
      } else if (ev.kind === "crisis") {
        this.state.crisesResolved += 1;
      }
      this.state.activeEvent = null;
      this.state.lastTicker = `${ev.year}: ${choice.label} \u2014 dossier stamped and filed.`;
      this.state.score = this.computeScore();
      gameAudio.play(choice.sfx);
      this.emit("effect", {
        kind: choice.sfx === "pact" ? "pact" : "seal",
        label: choice.label
      });
      if (this.checkEndConditions()) {
        return true;
      }
      this.emit("change", this.state);
      return true;
    }
    checkEndConditions() {
      if (this.state.sovereignty <= 0) {
        this.state.sovereignty = 0;
        this.state.victory = false;
        this.state.screen = "gameover";
        this.state.activeEvent = null;
        this.state.endReason = "Conditional Cold War treaties eroded your nation\u2019s independence until foreign blocs dictated domestic and foreign policy.";
        this.state.score = this.computeScore();
        gameAudio.play("gameover");
        this.emit("change", this.state);
        return true;
      }
      if (this.state.civicTrust <= 0) {
        this.state.civicTrust = 0;
        this.state.victory = false;
        this.state.screen = "gameover";
        this.state.activeEvent = null;
        this.state.endReason = "Unresolved domestic crises and underfunded public services fractured the post-independence constitutional coalition.";
        this.state.score = this.computeScore();
        gameAudio.play("gameover");
        this.emit("change", this.state);
        return true;
      }
      return false;
    }
    getPartner(id) {
      if (!id) return null;
      return this.state.partners.find((p) => p.id === id) ?? null;
    }
  };
  var gameStore = new GameStore();

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    bg;
    routeGfx;
    packetGfx;
    playerContainer;
    playerSprite;
    playerHalo;
    partnerVisuals = /* @__PURE__ */ new Map();
    tradePackets = [];
    pulseTime = 0;
    // Cached map image transform for coordinate projection
    mapRect = { x: 0, y: 0, w: 1280, h: 640 };
    onStoreChange;
    onStoreEffect;
    onScaleResize;
    constructor() {
      super({ key: "MapScene" });
    }
    preload() {
      this.load.image("bandung_hall", "assets/backgrounds/bandung_hall.png");
      this.load.image("player_emblem", "assets/sprites/player_emblem.png");
      this.load.image("nation_archipelago", "assets/sprites/nation_archipelago.png");
      this.load.image("nation_riverland", "assets/sprites/nation_riverland.png");
      this.load.image("nation_delta", "assets/sprites/nation_delta.png");
      this.load.image("nation_savanna", "assets/sprites/nation_savanna.png");
      this.load.image("nation_highland", "assets/sprites/nation_highland.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
    }
    create() {
      this.partnerVisuals.clear();
      this.tradePackets = [];
      this.pulseTime = 0;
      this.bg = this.add.image(0, 0, "bandung_hall").setOrigin(0.5, 0.5).setDepth(0);
      this.routeGfx = this.add.graphics().setDepth(5);
      this.packetGfx = this.add.graphics().setDepth(6);
      this.input.on("pointerdown", (_pointer, currentlyOver) => {
        if (currentlyOver.length === 0 && gameStore.state.selectedPartnerId) {
          gameStore.selectPartner(null);
        }
      });
      this.playerContainer = this.add.container(0, 0).setDepth(14);
      this.playerHalo = this.add.graphics();
      this.playerSprite = this.add.image(0, 0, "player_emblem").setOrigin(0.5, 0.5);
      const playerTagBg = this.add.graphics();
      playerTagBg.fillStyle(2040872, 0.92);
      playerTagBg.fillRoundedRect(-64, 34, 128, 22, 4);
      playerTagBg.lineStyle(1.5, 14854203, 1);
      playerTagBg.strokeRoundedRect(-64, 34, 128, 22, 4);
      const playerLabel = this.add.text(0, 45, "YOUR REPUBLIC", {
        fontFamily: "SpaceMonoBold, monospace",
        fontSize: "11px",
        color: "#F4EBDC"
      }).setOrigin(0.5, 0.5);
      this.playerContainer.add([this.playerHalo, this.playerSprite, playerTagBg, playerLabel]);
      for (const p of gameStore.state.partners) {
        this.createPartnerVisual(p);
      }
      this.onStoreChange = (state) => this.syncFromState(state);
      this.onStoreEffect = (payload) => this.playMapEffect(payload);
      gameStore.on("change", this.onStoreChange);
      gameStore.on("effect", this.onStoreEffect);
      this.onScaleResize = (gameSize) => {
        this.layout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onScaleResize);
      this.events.once("shutdown", () => {
        if (this.onStoreChange) gameStore.off("change", this.onStoreChange);
        if (this.onStoreEffect) gameStore.off("effect", this.onStoreEffect);
        if (this.onScaleResize) this.scale.off("resize", this.onScaleResize);
      });
      this.layout(this.scale.width, this.scale.height);
      this.syncFromState(gameStore.state);
    }
    createPartnerVisual(partner) {
      const container = this.add.container(0, 0).setDepth(12);
      const ring = this.add.graphics();
      const sprite = this.add.image(0, 0, partner.spriteKey).setOrigin(0.5, 0.5).setInteractive({ useHandCursor: true });
      const nameBg = this.add.graphics();
      const nameText = this.add.text(0, 38, partner.name, {
        fontFamily: "SpectralBold, Georgia, serif",
        fontSize: "13px",
        color: "#1F2428"
      }).setOrigin(0.5, 0.5);
      const tierText = this.add.text(0, -37, "TAP TO PACT", {
        fontFamily: "SpaceMonoBold, monospace",
        fontSize: "10px",
        color: "#F4EBDC",
        backgroundColor: "#1A5E63",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5, 0.5);
      container.add([ring, sprite, nameBg, nameText, tierText]);
      sprite.on("pointerover", () => {
        this.tweens.add({
          targets: sprite,
          scale: sprite.getData("baseScale") * 1.12,
          duration: 120,
          ease: "Back.easeOut"
        });
      });
      sprite.on("pointerout", () => {
        this.tweens.add({
          targets: sprite,
          scale: sprite.getData("baseScale") || 0.25,
          duration: 120,
          ease: "Sine.easeOut"
        });
      });
      sprite.on("pointerdown", (pointer) => {
        pointer.event?.stopPropagation?.();
        gameStore.selectPartner(partner.id);
      });
      this.partnerVisuals.set(partner.id, {
        id: partner.id,
        container,
        sprite,
        ring,
        nameBg,
        nameText,
        tierText
      });
    }
    project(nx, ny) {
      return {
        x: this.mapRect.x + nx * this.mapRect.w,
        y: this.mapRect.y + ny * this.mapRect.h
      };
    }
    layout(width, height) {
      const texW = 2048;
      const texH = 1024;
      const scaleCover = Math.max(width / texW, height / texH);
      const scaleFitOval = Math.min(width * 1.18 / texW, height * 1.12 / texH);
      const finalScale = Math.max(scaleCover, scaleFitOval * 0.96);
      const drawW = texW * finalScale;
      const drawH = texH * finalScale;
      const cx = width * 0.5;
      const cy = height * 0.505;
      this.bg.setPosition(cx, cy).setDisplaySize(drawW, drawH);
      this.mapRect = {
        x: cx - drawW * 0.5,
        y: cy - drawH * 0.5,
        w: drawW,
        h: drawH
      };
      const minDim = Math.min(width, height);
      const tokenPx = import_phaser.default.Math.Clamp(minDim * 0.115, 48, 76);
      const playerPx = import_phaser.default.Math.Clamp(minDim * 0.132, 56, 86);
      const pPos = this.project(PLAYER_MAP_POS.nx, PLAYER_MAP_POS.ny);
      this.playerContainer.setPosition(pPos.x, pPos.y);
      const pScale = playerPx / 256;
      this.playerSprite.setScale(pScale);
      const baseScale = tokenPx / 256;
      for (const partner of gameStore.state.partners) {
        const vis = this.partnerVisuals.get(partner.id);
        if (!vis) continue;
        const pos = this.project(partner.nx, partner.ny);
        vis.container.setPosition(pos.x, pos.y);
        vis.sprite.setScale(baseScale).setData("baseScale", baseScale);
        const labelY = tokenPx * 0.5 + 14;
        vis.nameText.setPosition(0, labelY);
        vis.tierText.setPosition(0, -(tokenPx * 0.5 + 12));
        const padW = Math.max(96, vis.nameText.width + 16);
        vis.nameBg.clear();
        vis.nameBg.fillStyle(16051164, 0.95);
        vis.nameBg.fillRoundedRect(-padW * 0.5, labelY - 10, padW, 20, 4);
        vis.nameBg.lineStyle(1.5, 2040872, 1);
        vis.nameBg.strokeRoundedRect(-padW * 0.5, labelY - 10, padW, 20, 4);
      }
      this.redrawRoutes();
    }
    syncFromState(state) {
      const desiredIds = new Set(state.partners.filter((p) => p.tier > 0).map((p) => p.id));
      this.tradePackets = this.tradePackets.filter((pk) => desiredIds.has(pk.partnerId));
      for (const partner of state.partners) {
        if (partner.tier > 0) {
          const existing = this.tradePackets.filter((pk) => pk.partnerId === partner.id);
          const targetCount = partner.tier === 2 ? 3 : 2;
          for (let i = existing.length; i < targetCount; i++) {
            this.tradePackets.push({
              partnerId: partner.id,
              t: i / targetCount,
              speed: partner.tier === 2 ? 0.24 : 0.16,
              tier: partner.tier
            });
          }
          for (const pk of existing) {
            pk.tier = partner.tier;
            pk.speed = partner.tier === 2 ? 0.24 : 0.16;
          }
        }
        const vis = this.partnerVisuals.get(partner.id);
        if (!vis) continue;
        if (partner.tier === 0) {
          vis.tierText.setText("OBSERVING");
          vis.tierText.setBackgroundColor("#3B4248");
        } else if (partner.tier === 1) {
          vis.tierText.setText("\u2605 TRADE ACCORD");
          vis.tierText.setBackgroundColor("#B57F1F");
        } else {
          vis.tierText.setText("\u2605\u2605 BANDUNG PACT");
          vis.tierText.setBackgroundColor("#1A5E63");
        }
      }
      this.redrawRoutes();
    }
    getCurveControlPoint(p0, p2) {
      const mx = (p0.x + p2.x) * 0.5;
      const my = (p0.y + p2.y) * 0.5;
      const dx = p2.x - p0.x;
      const dy = p2.y - p0.y;
      return {
        x: mx - dy * 0.14,
        y: my + dx * 0.08 - 18
      };
    }
    sampleQuad(p0, p1, p2, t) {
      const u = 1 - t;
      return {
        x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
        y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
      };
    }
    redrawRoutes() {
      this.routeGfx.clear();
      const origin = this.project(PLAYER_MAP_POS.nx, PLAYER_MAP_POS.ny);
      for (const partner of gameStore.state.partners) {
        const target = this.project(partner.nx, partner.ny);
        const ctrl = this.getCurveControlPoint(origin, target);
        const curve = new import_phaser.default.Curves.QuadraticBezier(
          new import_phaser.default.Math.Vector2(origin.x, origin.y),
          new import_phaser.default.Math.Vector2(ctrl.x, ctrl.y),
          new import_phaser.default.Math.Vector2(target.x, target.y)
        );
        if (partner.tier === 0) {
          const pts = curve.getPoints(18);
          this.routeGfx.lineStyle(2, 16051164, 0.35);
          for (let i = 0; i < pts.length - 1; i += 2) {
            this.routeGfx.beginPath();
            this.routeGfx.moveTo(pts[i].x, pts[i].y);
            this.routeGfx.lineTo(pts[i + 1].x, pts[i + 1].y);
            this.routeGfx.strokePath();
          }
        } else if (partner.tier === 1) {
          this.routeGfx.lineStyle(7, 2040872, 0.35);
          curve.draw(this.routeGfx, 28);
          this.routeGfx.lineStyle(4, 14854203, 0.95);
          curve.draw(this.routeGfx, 28);
        } else {
          this.routeGfx.lineStyle(10, 1728099, 0.45);
          curve.draw(this.routeGfx, 32);
          this.routeGfx.lineStyle(5, 16051164, 0.95);
          curve.draw(this.routeGfx, 32);
          this.routeGfx.lineStyle(2.5, 14854203, 1);
          curve.draw(this.routeGfx, 32);
        }
      }
    }
    playMapEffect(payload) {
      let fxPos = this.project(PLAYER_MAP_POS.nx, PLAYER_MAP_POS.ny);
      if (payload.partnerId) {
        const partner = gameStore.getPartner(payload.partnerId);
        if (partner) {
          fxPos = this.project(partner.nx, partner.ny);
        }
      }
      if (payload.kind === "pact" || payload.kind === "seal") {
        const seal = this.add.image(fxPos.x, fxPos.y, "wax_seal").setDepth(24).setScale(0.55).setAlpha(0.95);
        this.tweens.add({
          targets: seal,
          scale: 0.28,
          duration: 170,
          ease: "Back.easeOut",
          onComplete: () => {
            this.cameras.main.shake(110, 25e-4);
            this.tweens.add({
              targets: seal,
              alpha: 0,
              scale: 0.34,
              delay: 520,
              duration: 380,
              onComplete: () => seal.destroy()
            });
          }
        });
      }
      if (payload.label) {
        const banner = this.add.text(fxPos.x, fxPos.y - 44, payload.label, {
          fontFamily: "SpaceMonoBold, monospace",
          fontSize: "13px",
          color: "#F4EBDC",
          backgroundColor: payload.color ?? "#C85A32",
          padding: { x: 8, y: 4 }
        }).setOrigin(0.5, 0.5).setDepth(26);
        this.tweens.add({
          targets: banner,
          y: fxPos.y - 88,
          alpha: 0,
          duration: 1450,
          ease: "Cubic.easeOut",
          onComplete: () => banner.destroy()
        });
      }
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.pulseTime += dt;
      const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 2.6);
      this.playerHalo.clear();
      this.playerHalo.lineStyle(3, 14854203, 0.45 + pulse * 0.45);
      this.playerHalo.strokeCircle(0, 0, 38 + pulse * 6);
      const selectedId = gameStore.state.selectedPartnerId;
      for (const partner of gameStore.state.partners) {
        const vis = this.partnerVisuals.get(partner.id);
        if (!vis) continue;
        vis.ring.clear();
        const isSelected = partner.id === selectedId;
        if (isSelected) {
          vis.ring.lineStyle(4, 13130290, 0.95);
          vis.ring.strokeCircle(0, 0, 34 + pulse * 5);
        } else if (partner.tier === 2) {
          vis.ring.lineStyle(3, 1728099, 0.8);
          vis.ring.strokeCircle(0, 0, 33);
        } else if (partner.tier === 1) {
          vis.ring.lineStyle(2.5, 14854203, 0.75);
          vis.ring.strokeCircle(0, 0, 32);
        }
      }
      this.packetGfx.clear();
      if (this.tradePackets.length > 0) {
        const origin = this.project(PLAYER_MAP_POS.nx, PLAYER_MAP_POS.ny);
        for (const pk of this.tradePackets) {
          pk.t = (pk.t + pk.speed * dt) % 1;
          const partner = gameStore.getPartner(pk.partnerId);
          if (!partner) continue;
          const target = this.project(partner.nx, partner.ny);
          const ctrl = this.getCurveControlPoint(origin, target);
          const pt = this.sampleQuad(origin, ctrl, target, pk.t);
          this.packetGfx.fillStyle(2040872, 0.6);
          this.packetGfx.fillCircle(pt.x, pt.y, pk.tier === 2 ? 6.5 : 5);
          this.packetGfx.fillStyle(pk.tier === 2 ? 16051164 : 14854203, 1);
          this.packetGfx.fillCircle(pt.x, pt.y, pk.tier === 2 ? 4.5 : 3.5);
        }
      }
    }
  };

  // src/ui/hud.ts
  function el(id) {
    const node = document.getElementById(id);
    if (!node) throw new Error(`Missing DOM element #${id}`);
    return node;
  }
  var HudController = class {
    hudTop = el("hud-top");
    hudBottom = el("hud-bottom");
    statusBanner = el("status-banner");
    titleOverlay = el("title-overlay");
    eventOverlay = el("event-overlay");
    endOverlay = el("end-overlay");
    nationPopover = el("nation-popover");
    hudYear = el("hud-year");
    hudSov = el("hud-sov");
    hudTrust = el("hud-trust");
    hudTreasury = el("hud-treasury");
    hudIncome = el("hud-income");
    hudTrade = el("hud-trade");
    barSov = el("bar-sov");
    barTrust = el("bar-trust");
    barTrade = el("bar-trade");
    btnMute = el("btn-mute");
    btnStart = el("btn-start");
    btnPlayAgain = el("btn-play-again");
    btnNextYear = el("btn-next-year");
    apDots = el("ap-dots");
    btnSchools = el("btn-schools");
    btnClinics = el("btn-clinics");
    btnIndustry = el("btn-industry");
    lvlSchools = el("lvl-schools");
    lvlClinics = el("lvl-clinics");
    lvlIndustry = el("lvl-industry");
    metaSchools = el("meta-schools");
    metaClinics = el("meta-clinics");
    metaIndustry = el("meta-industry");
    popRegion = el("pop-region");
    popName = el("pop-name");
    popTier = el("pop-tier");
    popDesc = el("pop-desc");
    popClose = el("pop-close");
    popActionBtn = el("pop-action-btn");
    eventBadge = el("event-badge");
    eventTitle = el("event-title");
    eventDesc = el("event-desc");
    eventChoices = el("event-choices");
    endKicker = el("end-kicker");
    endTitle = el("end-title");
    endDesc = el("end-desc");
    endSummary = el("end-summary");
    endRankNote = el("end-rank-note");
    titleHint = el("title-hint");
    lastEventId = null;
    constructor() {
      this.bindEvents();
      this.updateDeviceCopy();
      gameStore.on("change", (state) => this.render(state));
      this.render(gameStore.state);
    }
    updateDeviceCopy() {
      const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
      this.titleHint.textContent = isCoarse ? "Tap nations & dossiers to play" : "Click nations on the table & dossiers to play";
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        gameStore.startGame();
      });
      this.btnPlayAgain.addEventListener("click", () => {
        gameStore.startGame();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = gameAudio.toggleMute();
        this.btnMute.textContent = muted ? "MUTE" : "SFX";
      });
      this.btnSchools.addEventListener("click", () => gameStore.investPillar("schools"));
      this.btnClinics.addEventListener("click", () => gameStore.investPillar("clinics"));
      this.btnIndustry.addEventListener("click", () => gameStore.investPillar("industry"));
      this.btnNextYear.addEventListener("click", () => gameStore.advanceYear());
      this.popClose.addEventListener("click", () => gameStore.selectPartner(null));
      this.popActionBtn.addEventListener("click", () => {
        const id = gameStore.state.selectedPartnerId;
        if (id) gameStore.forgePact(id);
      });
      window.addEventListener("keydown", (e) => {
        if (gameStore.state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          gameStore.startGame();
        } else if (gameStore.state.screen === "playing" && !gameStore.state.activeEvent && e.key === "Enter") {
          e.preventDefault();
          gameStore.advanceYear();
        } else if (e.key === "Escape" && gameStore.state.selectedPartnerId) {
          gameStore.selectPartner(null);
        }
      });
    }
    render(state) {
      const isTitle = state.screen === "title";
      const isPlaying = state.screen === "playing";
      const isEnd = state.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudTop.classList.toggle("hidden", isTitle);
      this.hudBottom.classList.toggle("hidden", !isPlaying);
      this.statusBanner.classList.toggle("hidden", !isPlaying);
      this.endOverlay.classList.toggle("hidden", !isEnd);
      this.btnMute.textContent = gameAudio.isMuted() ? "MUTE" : "SFX";
      this.hudYear.textContent = `${state.year}`;
      this.hudSov.textContent = `${state.sovereignty}%`;
      this.hudTrust.textContent = `${state.civicTrust}%`;
      this.hudTreasury.textContent = `${state.treasury}`;
      this.hudIncome.textContent = `+${gameStore.getYearlyIncome()}/yr`;
      this.hudTrade.textContent = `${state.tradeResilience}`;
      this.barSov.style.width = `${state.sovereignty}%`;
      this.barSov.classList.toggle("fill-low", state.sovereignty <= 25);
      this.barTrust.style.width = `${state.civicTrust}%`;
      this.barTrust.classList.toggle("fill-low", state.civicTrust <= 25);
      this.barTrade.style.width = `${state.tradeResilience}%`;
      this.statusBanner.textContent = state.lastTicker;
      this.renderPillarBtn("schools", this.btnSchools, this.lvlSchools, this.metaSchools, state);
      this.renderPillarBtn("clinics", this.btnClinics, this.lvlClinics, this.metaClinics, state);
      this.renderPillarBtn("industry", this.btnIndustry, this.lvlIndustry, this.metaIndustry, state);
      this.apDots.innerHTML = "";
      for (let i = 0; i < state.maxActions; i++) {
        const dot = document.createElement("span");
        dot.className = "ap-dot" + (i >= state.actionsLeft ? " spent" : "");
        this.apDots.appendChild(dot);
      }
      this.btnNextYear.disabled = !isPlaying || Boolean(state.activeEvent);
      this.btnNextYear.textContent = state.year + 1 >= state.targetYear ? "Reach 1965 \u2192" : `Advance to ${state.year + 1} \u2192`;
      this.renderNationPopover(state);
      this.renderEventModal(state);
      if (isEnd) {
        this.renderEndModal(state);
      }
    }
    renderPillarBtn(key, btn, lvlEl, metaEl, state) {
      const cfg = PILLAR_CONFIG[key];
      const lvl = state[key];
      const cost = gameStore.getPillarCost(key);
      const maxed = lvl >= cfg.maxLevel;
      lvlEl.textContent = maxed ? "MAX" : `Lv.${lvl}`;
      metaEl.textContent = maxed ? "Fully Established" : `${cost} Tr \xB7 ${cfg.summary}`;
      btn.disabled = maxed || state.actionsLeft <= 0 || state.treasury < cost || Boolean(state.activeEvent) || state.screen !== "playing";
    }
    renderNationPopover(state) {
      const partner = gameStore.getPartner(state.selectedPartnerId);
      if (!partner || state.screen !== "playing" || state.activeEvent) {
        this.nationPopover.classList.add("hidden");
        return;
      }
      this.nationPopover.classList.remove("hidden");
      this.popRegion.textContent = partner.region;
      this.popName.textContent = partner.name;
      this.popDesc.textContent = `${partner.flavor} Specialty: ${partner.specialty}.`;
      if (partner.tier === 0) {
        this.popTier.textContent = "Observing Delegate";
        const canAfford = state.treasury >= partner.tier1Cost && state.actionsLeft > 0;
        this.popActionBtn.disabled = !canAfford;
        this.popActionBtn.textContent = `Forge Trade Accord (${partner.tier1Cost} Tr)`;
      } else if (partner.tier === 1) {
        this.popTier.textContent = "\u2605 Trade Accord Active (+4 Tr/yr)";
        const canAfford = state.treasury >= partner.tier2Cost && state.actionsLeft > 0;
        this.popActionBtn.disabled = !canAfford;
        this.popActionBtn.textContent = `Ratify Solidarity Pact (${partner.tier2Cost} Tr)`;
      } else {
        this.popTier.textContent = "\u2605\u2605 Bandung Solidarity Pact (+10 Tr/yr)";
        this.popActionBtn.disabled = true;
        this.popActionBtn.textContent = "Full Solidarity Achieved";
      }
    }
    renderEventModal(state) {
      const ev = state.activeEvent;
      if (!ev || state.screen !== "playing") {
        this.eventOverlay.classList.add("hidden");
        this.lastEventId = null;
        return;
      }
      this.eventOverlay.classList.remove("hidden");
      if (this.lastEventId === ev.id) return;
      this.lastEventId = ev.id;
      this.eventBadge.textContent = ev.kicker;
      this.eventBadge.className = "event-badge " + (ev.kind === "superpower" ? "badge-superpower" : ev.kind === "summit" ? "badge-summit" : "badge-crisis");
      this.eventTitle.textContent = ev.title;
      this.eventDesc.textContent = ev.description;
      this.eventChoices.innerHTML = "";
      const pacts = gameStore.getActivePactCount();
      for (const choice of ev.choices) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        const cost = gameStore.getEffectiveChoiceCost(choice);
        const needsPacts = choice.minPacts ? pacts < choice.minPacts : false;
        const lacksFunds = cost > state.treasury;
        btn.disabled = needsPacts || lacksFunds;
        const labelEl = document.createElement("div");
        labelEl.className = "choice-label";
        labelEl.textContent = choice.label;
        const detailEl = document.createElement("div");
        detailEl.className = "choice-detail";
        detailEl.textContent = needsPacts ? `Requires at least ${choice.minPacts} active Bandung Pact(s).` : choice.detail;
        const effectsEl = document.createElement("div");
        effectsEl.className = "choice-effects";
        this.appendEffectPills(effectsEl, choice, cost);
        btn.appendChild(labelEl);
        btn.appendChild(detailEl);
        btn.appendChild(effectsEl);
        btn.addEventListener("click", () => {
          gameStore.resolveEventChoice(choice.id);
        });
        this.eventChoices.appendChild(btn);
      }
    }
    appendEffectPills(container, choice, cost) {
      const addPill = (text, cls) => {
        const s = document.createElement("span");
        s.className = `eff-pill ${cls}`;
        s.textContent = text;
        container.appendChild(s);
      };
      if (cost > 0) {
        addPill(`-${cost} Treasury`, "eff-neu");
      }
      const d = choice.delta;
      if (d.treasury) addPill(`${d.treasury > 0 ? "+" : ""}${d.treasury} Treasury`, d.treasury > 0 ? "eff-pos" : "eff-neg");
      if (d.sovereignty) addPill(`${d.sovereignty > 0 ? "+" : ""}${d.sovereignty}% Sovereignty`, d.sovereignty > 0 ? "eff-pos" : "eff-neg");
      if (d.civicTrust) addPill(`${d.civicTrust > 0 ? "+" : ""}${d.civicTrust}% Civic Trust`, d.civicTrust > 0 ? "eff-pos" : "eff-neg");
      if (d.tradeResilience) addPill(`${d.tradeResilience > 0 ? "+" : ""}${d.tradeResilience} Trade`, d.tradeResilience > 0 ? "eff-pos" : "eff-neg");
      if (d.industry) addPill(`+${d.industry} Industry Lv`, "eff-pos");
      if (d.schools) addPill(`+${d.schools} Schools Lv`, "eff-pos");
      if (d.nonAlignedPoints) addPill(`+${d.nonAlignedPoints} Non-Aligned`, "eff-pos");
    }
    renderEndModal(state) {
      const pacts = gameStore.getActivePactCount();
      if (state.victory) {
        this.endKicker.textContent = "1965 \xB7 Victory & Diplomatic Legacy";
        if (state.sovereignty >= 75 && state.civicTrust >= 75 && pacts >= 3) {
          this.endTitle.textContent = "Architect of Non-Alignment";
          this.endRankNote.textContent = "Rank S \xB7 Bandung Pioneer";
        } else if (state.sovereignty >= 55 && state.civicTrust >= 55) {
          this.endTitle.textContent = "Sovereign Beacon";
          this.endRankNote.textContent = "Rank A \xB7 Independent Republic";
        } else {
          this.endTitle.textContent = "Resilient Republic";
          this.endRankNote.textContent = "Rank B \xB7 Hard-Won Autonomy";
        }
      } else {
        this.endKicker.textContent = `${state.year} \xB7 Diplomatic Debrief`;
        this.endTitle.textContent = state.sovereignty <= 0 ? "Sovereignty Compromised" : "Constitutional Collapse";
        this.endRankNote.textContent = "History invites another path";
      }
      this.endDesc.textContent = state.endReason;
      const boxes = [
        { label: "Sovereignty", val: `${state.sovereignty}%` },
        { label: "Civic Trust", val: `${state.civicTrust}%` },
        { label: "Trade Resil.", val: `${state.tradeResilience}` },
        { label: "Bandung Pacts", val: `${pacts}/5` },
        { label: "Aid Declined", val: `${state.offersDeclined}` },
        { label: "Legacy Score", val: `${state.score}` }
      ];
      this.endSummary.innerHTML = boxes.map(
        (b) => `<div class="summary-box"><div class="s-label">${b.label}</div><div class="s-val">${b.val}</div></div>`
      ).join("");
    }
  };

  // src/main.ts
  async function bootstrap() {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600))
      ]);
    } catch {
    }
    void gameAudio.preload();
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#E8DEC8",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [MapScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    new HudController();
    const syncWindowGame = () => {
      const s = gameStore.state;
      window.game = {
        state: {
          screen: s.screen,
          score: s.score,
          lives: Math.max(0, Math.min(s.sovereignty, s.civicTrust)),
          player: { x: 0.515, y: 0.465 },
          year: s.year,
          sovereignty: s.sovereignty,
          civicTrust: s.civicTrust,
          treasury: s.treasury,
          tradeResilience: s.tradeResilience,
          actionsLeft: s.actionsLeft,
          pactsForged: gameStore.getActivePactCount(),
          modalOpen: Boolean(s.activeEvent),
          victory: s.victory
        },
        sim(seconds) {
          const steps = Math.max(1, Math.round(seconds * 60));
          for (let i = 0; i < steps; i++) {
            game.step(performance.now(), 16.666);
          }
        },
        pause() {
          game.scene.pause("MapScene");
        },
        resume() {
          game.scene.resume("MapScene");
        },
        startGame() {
          gameStore.startGame();
        },
        advanceYear() {
          gameStore.advanceYear();
        },
        investPillar(pillar) {
          return gameStore.investPillar(pillar);
        },
        forgePact(partnerId) {
          return gameStore.forgePact(partnerId);
        },
        resolveEventChoice(choiceId) {
          return gameStore.resolveEventChoice(choiceId);
        }
      };
    };
    syncWindowGame();
    gameStore.on("change", syncWindowGame);
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLURvVVMySy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NmeC50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL2NvbnRlbnQudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc3RhdGUvZ2FtZVN0b3JlLnRzIiwgIi4uL3NyYy91aS9odWQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8vc2Z4JztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgZ2FtZVN0b3JlIH0gZnJvbSAnLi9zdGF0ZS9nYW1lU3RvcmUnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvaHVkJztcbmltcG9ydCB0eXBlIHsgUGlsbGFyS2V5IH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBicmllZmx5IGZvciBvZmZsaW5lIEBmb250LWZhY2UgZm9udHMgc28gUGhhc2VyIGNhbnZhcyB0ZXh0IHJlbmRlcnMgY3Jpc3BcbiAgdHJ5IHtcbiAgICBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCA2MDApKSxcbiAgICBdKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gUHJvY2VlZCBjbGVhbmx5IGlmIGRvY3VtZW50LmZvbnRzIGlzIHVuYXZhaWxhYmxlXG4gIH1cblxuICAvLyBTdGFydCBwcmVsb2FkaW5nIEJHTSAmIFNGWCAocGxheWJhY2sgdW5sb2NrcyBvbiBmaXJzdCBnZXN0dXJlKVxuICB2b2lkIGdhbWVBdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNFOERFQzgnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbTWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEluaXRpYWxpemUgbW9kZXJuaXN0IHBvc3RlciBIVUQgb3ZlcmxheVxuICBuZXcgSHVkQ29udHJvbGxlcigpO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgYW5kIGluc3BlY3Rpb25cbiAgY29uc3Qgc3luY1dpbmRvd0dhbWUgPSAoKSA9PiB7XG4gICAgY29uc3QgcyA9IGdhbWVTdG9yZS5zdGF0ZTtcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzLnNjb3JlLFxuICAgICAgICBsaXZlczogTWF0aC5tYXgoMCwgTWF0aC5taW4ocy5zb3ZlcmVpZ250eSwgcy5jaXZpY1RydXN0KSksXG4gICAgICAgIHBsYXllcjogeyB4OiAwLjUxNSwgeTogMC40NjUgfSxcbiAgICAgICAgeWVhcjogcy55ZWFyLFxuICAgICAgICBzb3ZlcmVpZ250eTogcy5zb3ZlcmVpZ250eSxcbiAgICAgICAgY2l2aWNUcnVzdDogcy5jaXZpY1RydXN0LFxuICAgICAgICB0cmVhc3VyeTogcy50cmVhc3VyeSxcbiAgICAgICAgdHJhZGVSZXNpbGllbmNlOiBzLnRyYWRlUmVzaWxpZW5jZSxcbiAgICAgICAgYWN0aW9uc0xlZnQ6IHMuYWN0aW9uc0xlZnQsXG4gICAgICAgIHBhY3RzRm9yZ2VkOiBnYW1lU3RvcmUuZ2V0QWN0aXZlUGFjdENvdW50KCksXG4gICAgICAgIG1vZGFsT3BlbjogQm9vbGVhbihzLmFjdGl2ZUV2ZW50KSxcbiAgICAgICAgdmljdG9yeTogcy52aWN0b3J5LFxuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBnYW1lLnN0ZXAocGVyZm9ybWFuY2Uubm93KCksIDE2LjY2Nik7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZSgpIHtcbiAgICAgICAgZ2FtZS5zY2VuZS5wYXVzZSgnTWFwU2NlbmUnKTtcbiAgICAgIH0sXG4gICAgICByZXN1bWUoKSB7XG4gICAgICAgIGdhbWUuc2NlbmUucmVzdW1lKCdNYXBTY2VuZScpO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgICAgZ2FtZVN0b3JlLnN0YXJ0R2FtZSgpO1xuICAgICAgfSxcbiAgICAgIGFkdmFuY2VZZWFyKCkge1xuICAgICAgICBnYW1lU3RvcmUuYWR2YW5jZVllYXIoKTtcbiAgICAgIH0sXG4gICAgICBpbnZlc3RQaWxsYXIocGlsbGFyOiBQaWxsYXJLZXkpIHtcbiAgICAgICAgcmV0dXJuIGdhbWVTdG9yZS5pbnZlc3RQaWxsYXIocGlsbGFyKTtcbiAgICAgIH0sXG4gICAgICBmb3JnZVBhY3QocGFydG5lcklkOiBzdHJpbmcpIHtcbiAgICAgICAgcmV0dXJuIGdhbWVTdG9yZS5mb3JnZVBhY3QocGFydG5lcklkKTtcbiAgICAgIH0sXG4gICAgICByZXNvbHZlRXZlbnRDaG9pY2UoY2hvaWNlSWQ6IHN0cmluZykge1xuICAgICAgICByZXR1cm4gZ2FtZVN0b3JlLnJlc29sdmVFdmVudENob2ljZShjaG9pY2VJZCk7XG4gICAgICB9LFxuICAgIH07XG4gIH07XG5cbiAgc3luY1dpbmRvd0dhbWUoKTtcbiAgZ2FtZVN0b3JlLm9uKCdjaGFuZ2UnLCBzeW5jV2luZG93R2FtZSk7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdzdGFtcCdcbiAgfCAnc2VhbCdcbiAgfCAncGFjdCdcbiAgfCAnY3Jpc2lzJ1xuICB8ICdidWlsZCdcbiAgfCAnZGVjbGluZSdcbiAgfCAndHVybidcbiAgfCAndmljdG9yeSdcbiAgfCAnZ2FtZW92ZXInO1xuXG5jb25zdCBTRlhfTUFQOiBSZWNvcmQ8U2Z4S2V5LCBzdHJpbmc+ID0ge1xuICBzdGFtcDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhbXAud2F2JyxcbiAgc2VhbDogJ2Fzc2V0cy9hdWRpby9zZnhfc2VhbC53YXYnLFxuICBwYWN0OiAnYXNzZXRzL2F1ZGlvL3NmeF9wYWN0LndhdicsXG4gIGNyaXNpczogJ2Fzc2V0cy9hdWRpby9zZnhfY3Jpc2lzLndhdicsXG4gIGJ1aWxkOiAnYXNzZXRzL2F1ZGlvL3NmeF9idWlsZC53YXYnLFxuICBkZWNsaW5lOiAnYXNzZXRzL2F1ZGlvL3NmeF9kZWNsaW5lLndhdicsXG4gIHR1cm46ICdhc3NldHMvYXVkaW8vc2Z4X3R1cm4ud2F2JyxcbiAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxuICBnYW1lb3ZlcjogJ2Fzc2V0cy9hdWRpby9zZnhfZ2FtZW92ZXIud2F2Jyxcbn07XG5cbmNvbnN0IEJHTV9LRVkgPSAnYmdtX2JhbmR1bmcnO1xuXG5jbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1ncjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYmFuZHVuZ19zb3ZlcmVpZ25fbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBjb25zdCB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gICAgICBbQkdNX0tFWV06ICdhc3NldHMvYXVkaW8vYmFuZHVuZ190aGVtZS5tcDMnLFxuICAgICAgLi4uU0ZYX01BUCxcbiAgICB9O1xuICAgIGF3YWl0IHRoaXMubWdyLmxvYWQodHJhY2tzKTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oQkdNX0tFWSwgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KGtleTogU2Z4S2V5KTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgdGhpcy5tZ3IucGxheVNmeChrZXksIHsgdm9sdW1lOiAwLjc1LCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBuZXh0ID0gdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBuZXh0O1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgZ2FtZUF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFBMQVlFUl9NQVBfUE9TIH0gZnJvbSAnLi4vZGF0YS9jb250ZW50JztcbmltcG9ydCB7IGdhbWVTdG9yZSB9IGZyb20gJy4uL3N0YXRlL2dhbWVTdG9yZSc7XG5pbXBvcnQgdHlwZSB7IEdhbWVTdGF0ZSwgTWFwRWZmZWN0UGF5bG9hZCwgTmF0aW9uUGFydG5lciB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFBhcnRuZXJWaXN1YWwge1xuICBpZDogc3RyaW5nO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICByaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIG5hbWVCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHRpZXJUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuaW50ZXJmYWNlIFRyYWRlUGFja2V0IHtcbiAgcGFydG5lcklkOiBzdHJpbmc7XG4gIHQ6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgdGllcjogMSB8IDI7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgYmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcm91dGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcGFja2V0R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBsYXllckNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgcGxheWVyU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHBsYXllckhhbG8hOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcGFydG5lclZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgUGFydG5lclZpc3VhbD4oKTtcbiAgcHJpdmF0ZSB0cmFkZVBhY2tldHM6IFRyYWRlUGFja2V0W10gPSBbXTtcbiAgcHJpdmF0ZSBwdWxzZVRpbWUgPSAwO1xuXG4gIC8vIENhY2hlZCBtYXAgaW1hZ2UgdHJhbnNmb3JtIGZvciBjb29yZGluYXRlIHByb2plY3Rpb25cbiAgcHJpdmF0ZSBtYXBSZWN0ID0geyB4OiAwLCB5OiAwLCB3OiAxMjgwLCBoOiA2NDAgfTtcblxuICBwcml2YXRlIG9uU3RvcmVDaGFuZ2U/OiAoczogR2FtZVN0YXRlKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uU3RvcmVFZmZlY3Q/OiAocDogTWFwRWZmZWN0UGF5bG9hZCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblNjYWxlUmVzaXplPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYW5kdW5nX2hhbGwnLCAnYXNzZXRzL2JhY2tncm91bmRzL2JhbmR1bmdfaGFsbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BsYXllcl9lbWJsZW0nLCAnYXNzZXRzL3Nwcml0ZXMvcGxheWVyX2VtYmxlbS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ25hdGlvbl9hcmNoaXBlbGFnbycsICdhc3NldHMvc3ByaXRlcy9uYXRpb25fYXJjaGlwZWxhZ28ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCduYXRpb25fcml2ZXJsYW5kJywgJ2Fzc2V0cy9zcHJpdGVzL25hdGlvbl9yaXZlcmxhbmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCduYXRpb25fZGVsdGEnLCAnYXNzZXRzL3Nwcml0ZXMvbmF0aW9uX2RlbHRhLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbmF0aW9uX3NhdmFubmEnLCAnYXNzZXRzL3Nwcml0ZXMvbmF0aW9uX3NhdmFubmEucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCduYXRpb25faGlnaGxhbmQnLCAnYXNzZXRzL3Nwcml0ZXMvbmF0aW9uX2hpZ2hsYW5kLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2F4X3NlYWwnLCAnYXNzZXRzL3Nwcml0ZXMvd2F4X3NlYWwucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMucGFydG5lclZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLnRyYWRlUGFja2V0cyA9IFtdO1xuICAgIHRoaXMucHVsc2VUaW1lID0gMDtcblxuICAgIC8vIEJhY2tncm91bmQgY29uZmVyZW5jZSB0YWJsZVxuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmFuZHVuZ19oYWxsJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIEFuaW1hdGVkIHRyYWRlIG5ldHdvcmsgY3VydmVzICYgbW92aW5nIHBhY2tldHNcbiAgICB0aGlzLnJvdXRlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcbiAgICB0aGlzLnBhY2tldEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNik7XG5cbiAgICAvLyBDbGlja2luZyBlbXB0eSB0YWJsZSBjbGVhcnMgc2VsZWN0aW9uXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAoX3BvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyLCBjdXJyZW50bHlPdmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuR2FtZU9iamVjdFtdKSA9PiB7XG4gICAgICBpZiAoY3VycmVudGx5T3Zlci5sZW5ndGggPT09IDAgJiYgZ2FtZVN0b3JlLnN0YXRlLnNlbGVjdGVkUGFydG5lcklkKSB7XG4gICAgICAgIGdhbWVTdG9yZS5zZWxlY3RQYXJ0bmVyKG51bGwpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUGxheWVyIGNlbnRyYWwgc292ZXJlaWduIGVtYmxlbVxuICAgIHRoaXMucGxheWVyQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDE0KTtcbiAgICB0aGlzLnBsYXllckhhbG8gPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMucGxheWVyU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3BsYXllcl9lbWJsZW0nKS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIGNvbnN0IHBsYXllclRhZ0JnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBwbGF5ZXJUYWdCZy5maWxsU3R5bGUoMHgxZjI0MjgsIDAuOTIpO1xuICAgIHBsYXllclRhZ0JnLmZpbGxSb3VuZGVkUmVjdCgtNjQsIDM0LCAxMjgsIDIyLCA0KTtcbiAgICBwbGF5ZXJUYWdCZy5saW5lU3R5bGUoMS41LCAweGUyYTgzYiwgMSk7XG4gICAgcGxheWVyVGFnQmcuc3Ryb2tlUm91bmRlZFJlY3QoLTY0LCAzNCwgMTI4LCAyMiwgNCk7XG4gICAgY29uc3QgcGxheWVyTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgNDUsICdZT1VSIFJFUFVCTElDJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vQm9sZCwgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgY29sb3I6ICcjRjRFQkRDJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICB0aGlzLnBsYXllckNvbnRhaW5lci5hZGQoW3RoaXMucGxheWVySGFsbywgdGhpcy5wbGF5ZXJTcHJpdGUsIHBsYXllclRhZ0JnLCBwbGF5ZXJMYWJlbF0pO1xuXG4gICAgLy8gUGFydG5lciBuYXRpb24gZW1ibGVtc1xuICAgIGZvciAoY29uc3QgcCBvZiBnYW1lU3RvcmUuc3RhdGUucGFydG5lcnMpIHtcbiAgICAgIHRoaXMuY3JlYXRlUGFydG5lclZpc3VhbChwKTtcbiAgICB9XG5cbiAgICAvLyBCaW5kIHN0b3JlIGxpc3RlbmVyc1xuICAgIHRoaXMub25TdG9yZUNoYW5nZSA9IChzdGF0ZTogR2FtZVN0YXRlKSA9PiB0aGlzLnN5bmNGcm9tU3RhdGUoc3RhdGUpO1xuICAgIHRoaXMub25TdG9yZUVmZmVjdCA9IChwYXlsb2FkOiBNYXBFZmZlY3RQYXlsb2FkKSA9PiB0aGlzLnBsYXlNYXBFZmZlY3QocGF5bG9hZCk7XG4gICAgZ2FtZVN0b3JlLm9uKCdjaGFuZ2UnLCB0aGlzLm9uU3RvcmVDaGFuZ2UpO1xuICAgIGdhbWVTdG9yZS5vbignZWZmZWN0JywgdGhpcy5vblN0b3JlRWZmZWN0KTtcblxuICAgIC8vIFJlc3BvbnNpdmUgcmVzaXplXG4gICAgdGhpcy5vblNjYWxlUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25TY2FsZVJlc2l6ZSk7XG5cbiAgICAvLyBDbGVhbiB1cCBsaXN0ZW5lcnMgb24gc2h1dGRvd25cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLm9uU3RvcmVDaGFuZ2UpIGdhbWVTdG9yZS5vZmYoJ2NoYW5nZScsIHRoaXMub25TdG9yZUNoYW5nZSk7XG4gICAgICBpZiAodGhpcy5vblN0b3JlRWZmZWN0KSBnYW1lU3RvcmUub2ZmKCdlZmZlY3QnLCB0aGlzLm9uU3RvcmVFZmZlY3QpO1xuICAgICAgaWYgKHRoaXMub25TY2FsZVJlc2l6ZSkgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25TY2FsZVJlc2l6ZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5zeW5jRnJvbVN0YXRlKGdhbWVTdG9yZS5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBhcnRuZXJWaXN1YWwocGFydG5lcjogTmF0aW9uUGFydG5lcik6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxMik7XG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCBwYXJ0bmVyLnNwcml0ZUtleSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgY29uc3QgbmFtZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCBuYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAzOCwgcGFydG5lci5uYW1lLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbEJvbGQsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgY29sb3I6ICcjMUYyNDI4JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIGNvbnN0IHRpZXJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0zNywgJ1RBUCBUTyBQQUNUJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vQm9sZCwgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgY29sb3I6ICcjRjRFQkRDJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzFBNUU2MycsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29udGFpbmVyLmFkZChbcmluZywgc3ByaXRlLCBuYW1lQmcsIG5hbWVUZXh0LCB0aWVyVGV4dF0pO1xuXG4gICAgc3ByaXRlLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNwcml0ZSxcbiAgICAgICAgc2NhbGU6IHNwcml0ZS5nZXREYXRhKCdiYXNlU2NhbGUnKSAqIDEuMTIsXG4gICAgICAgIGR1cmF0aW9uOiAxMjAsXG4gICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBzcHJpdGUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBzcHJpdGUsXG4gICAgICAgIHNjYWxlOiBzcHJpdGUuZ2V0RGF0YSgnYmFzZVNjYWxlJykgfHwgMC4yNSxcbiAgICAgICAgZHVyYXRpb246IDEyMCxcbiAgICAgICAgZWFzZTogJ1NpbmUuZWFzZU91dCcsXG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHBvaW50ZXIuZXZlbnQ/LnN0b3BQcm9wYWdhdGlvbj8uKCk7XG4gICAgICBnYW1lU3RvcmUuc2VsZWN0UGFydG5lcihwYXJ0bmVyLmlkKTtcbiAgICB9KTtcblxuICAgIHRoaXMucGFydG5lclZpc3VhbHMuc2V0KHBhcnRuZXIuaWQsIHtcbiAgICAgIGlkOiBwYXJ0bmVyLmlkLFxuICAgICAgY29udGFpbmVyLFxuICAgICAgc3ByaXRlLFxuICAgICAgcmluZyxcbiAgICAgIG5hbWVCZyxcbiAgICAgIG5hbWVUZXh0LFxuICAgICAgdGllclRleHQsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHByb2plY3Qobng6IG51bWJlciwgbnk6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwUmVjdC54ICsgbnggKiB0aGlzLm1hcFJlY3QudyxcbiAgICAgIHk6IHRoaXMubWFwUmVjdC55ICsgbnkgKiB0aGlzLm1hcFJlY3QuaCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGxheW91dCh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHRleFcgPSAyMDQ4O1xuICAgIGNvbnN0IHRleEggPSAxMDI0O1xuICAgIC8vIENvdmVyIHZpZXdwb3J0IGdlbmVyb3VzbHkgd2hpbGUga2VlcGluZyB0aGUgY2VudHJhbCBvdmFsIHRhYmxlIGZ1bGx5IHZpc2libGUgYmV0d2VlbiBIVUQgYmFyc1xuICAgIGNvbnN0IHNjYWxlQ292ZXIgPSBNYXRoLm1heCh3aWR0aCAvIHRleFcsIGhlaWdodCAvIHRleEgpO1xuICAgIGNvbnN0IHNjYWxlRml0T3ZhbCA9IE1hdGgubWluKCh3aWR0aCAqIDEuMTgpIC8gdGV4VywgKGhlaWdodCAqIDEuMTIpIC8gdGV4SCk7XG4gICAgY29uc3QgZmluYWxTY2FsZSA9IE1hdGgubWF4KHNjYWxlQ292ZXIsIHNjYWxlRml0T3ZhbCAqIDAuOTYpO1xuXG4gICAgY29uc3QgZHJhd1cgPSB0ZXhXICogZmluYWxTY2FsZTtcbiAgICBjb25zdCBkcmF3SCA9IHRleEggKiBmaW5hbFNjYWxlO1xuICAgIGNvbnN0IGN4ID0gd2lkdGggKiAwLjU7XG4gICAgY29uc3QgY3kgPSBoZWlnaHQgKiAwLjUwNTtcblxuICAgIHRoaXMuYmcuc2V0UG9zaXRpb24oY3gsIGN5KS5zZXREaXNwbGF5U2l6ZShkcmF3VywgZHJhd0gpO1xuICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgIHg6IGN4IC0gZHJhd1cgKiAwLjUsXG4gICAgICB5OiBjeSAtIGRyYXdIICogMC41LFxuICAgICAgdzogZHJhd1csXG4gICAgICBoOiBkcmF3SCxcbiAgICB9O1xuXG4gICAgLy8gU2NhbGUgZW1ibGVtcyBwcm9wb3J0aW9uYWxseSB0byB2aWV3cG9ydFxuICAgIGNvbnN0IG1pbkRpbSA9IE1hdGgubWluKHdpZHRoLCBoZWlnaHQpO1xuICAgIGNvbnN0IHRva2VuUHggPSBQaGFzZXIuTWF0aC5DbGFtcChtaW5EaW0gKiAwLjExNSwgNDgsIDc2KTtcbiAgICBjb25zdCBwbGF5ZXJQeCA9IFBoYXNlci5NYXRoLkNsYW1wKG1pbkRpbSAqIDAuMTMyLCA1NiwgODYpO1xuXG4gICAgY29uc3QgcFBvcyA9IHRoaXMucHJvamVjdChQTEFZRVJfTUFQX1BPUy5ueCwgUExBWUVSX01BUF9QT1MubnkpO1xuICAgIHRoaXMucGxheWVyQ29udGFpbmVyLnNldFBvc2l0aW9uKHBQb3MueCwgcFBvcy55KTtcbiAgICBjb25zdCBwU2NhbGUgPSBwbGF5ZXJQeCAvIDI1NjtcbiAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRTY2FsZShwU2NhbGUpO1xuXG4gICAgY29uc3QgYmFzZVNjYWxlID0gdG9rZW5QeCAvIDI1NjtcbiAgICBmb3IgKGNvbnN0IHBhcnRuZXIgb2YgZ2FtZVN0b3JlLnN0YXRlLnBhcnRuZXJzKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnBhcnRuZXJWaXN1YWxzLmdldChwYXJ0bmVyLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMucHJvamVjdChwYXJ0bmVyLm54LCBwYXJ0bmVyLm55KTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KTtcbiAgICAgIHZpcy5zcHJpdGUuc2V0U2NhbGUoYmFzZVNjYWxlKS5zZXREYXRhKCdiYXNlU2NhbGUnLCBiYXNlU2NhbGUpO1xuXG4gICAgICBjb25zdCBsYWJlbFkgPSB0b2tlblB4ICogMC41ICsgMTQ7XG4gICAgICB2aXMubmFtZVRleHQuc2V0UG9zaXRpb24oMCwgbGFiZWxZKTtcbiAgICAgIHZpcy50aWVyVGV4dC5zZXRQb3NpdGlvbigwLCAtKHRva2VuUHggKiAwLjUgKyAxMikpO1xuXG4gICAgICBjb25zdCBwYWRXID0gTWF0aC5tYXgoOTYsIHZpcy5uYW1lVGV4dC53aWR0aCArIDE2KTtcbiAgICAgIHZpcy5uYW1lQmcuY2xlYXIoKTtcbiAgICAgIHZpcy5uYW1lQmcuZmlsbFN0eWxlKDB4ZjRlYmRjLCAwLjk1KTtcbiAgICAgIHZpcy5uYW1lQmcuZmlsbFJvdW5kZWRSZWN0KC1wYWRXICogMC41LCBsYWJlbFkgLSAxMCwgcGFkVywgMjAsIDQpO1xuICAgICAgdmlzLm5hbWVCZy5saW5lU3R5bGUoMS41LCAweDFmMjQyOCwgMSk7XG4gICAgICB2aXMubmFtZUJnLnN0cm9rZVJvdW5kZWRSZWN0KC1wYWRXICogMC41LCBsYWJlbFkgLSAxMCwgcGFkVywgMjAsIDQpO1xuICAgIH1cblxuICAgIHRoaXMucmVkcmF3Um91dGVzKCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNGcm9tU3RhdGUoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIC8vIFN5bmMgdHJhZGUgcGFja2V0cyB3aXRoIGFjdGl2ZSBwYWN0c1xuICAgIGNvbnN0IGRlc2lyZWRJZHMgPSBuZXcgU2V0KHN0YXRlLnBhcnRuZXJzLmZpbHRlcigocCkgPT4gcC50aWVyID4gMCkubWFwKChwKSA9PiBwLmlkKSk7XG4gICAgdGhpcy50cmFkZVBhY2tldHMgPSB0aGlzLnRyYWRlUGFja2V0cy5maWx0ZXIoKHBrKSA9PiBkZXNpcmVkSWRzLmhhcyhway5wYXJ0bmVySWQpKTtcblxuICAgIGZvciAoY29uc3QgcGFydG5lciBvZiBzdGF0ZS5wYXJ0bmVycykge1xuICAgICAgaWYgKHBhcnRuZXIudGllciA+IDApIHtcbiAgICAgICAgY29uc3QgZXhpc3RpbmcgPSB0aGlzLnRyYWRlUGFja2V0cy5maWx0ZXIoKHBrKSA9PiBway5wYXJ0bmVySWQgPT09IHBhcnRuZXIuaWQpO1xuICAgICAgICBjb25zdCB0YXJnZXRDb3VudCA9IHBhcnRuZXIudGllciA9PT0gMiA/IDMgOiAyO1xuICAgICAgICBmb3IgKGxldCBpID0gZXhpc3RpbmcubGVuZ3RoOyBpIDwgdGFyZ2V0Q291bnQ7IGkrKykge1xuICAgICAgICAgIHRoaXMudHJhZGVQYWNrZXRzLnB1c2goe1xuICAgICAgICAgICAgcGFydG5lcklkOiBwYXJ0bmVyLmlkLFxuICAgICAgICAgICAgdDogaSAvIHRhcmdldENvdW50LFxuICAgICAgICAgICAgc3BlZWQ6IHBhcnRuZXIudGllciA9PT0gMiA/IDAuMjQgOiAwLjE2LFxuICAgICAgICAgICAgdGllcjogcGFydG5lci50aWVyIGFzIDEgfCAyLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGZvciAoY29uc3QgcGsgb2YgZXhpc3RpbmcpIHtcbiAgICAgICAgICBway50aWVyID0gcGFydG5lci50aWVyIGFzIDEgfCAyO1xuICAgICAgICAgIHBrLnNwZWVkID0gcGFydG5lci50aWVyID09PSAyID8gMC4yNCA6IDAuMTY7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgdmlzID0gdGhpcy5wYXJ0bmVyVmlzdWFscy5nZXQocGFydG5lci5pZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG4gICAgICBpZiAocGFydG5lci50aWVyID09PSAwKSB7XG4gICAgICAgIHZpcy50aWVyVGV4dC5zZXRUZXh0KCdPQlNFUlZJTkcnKTtcbiAgICAgICAgdmlzLnRpZXJUZXh0LnNldEJhY2tncm91bmRDb2xvcignIzNCNDI0OCcpO1xuICAgICAgfSBlbHNlIGlmIChwYXJ0bmVyLnRpZXIgPT09IDEpIHtcbiAgICAgICAgdmlzLnRpZXJUZXh0LnNldFRleHQoJ1x1MjYwNSBUUkFERSBBQ0NPUkQnKTtcbiAgICAgICAgdmlzLnRpZXJUZXh0LnNldEJhY2tncm91bmRDb2xvcignI0I1N0YxRicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLnRpZXJUZXh0LnNldFRleHQoJ1x1MjYwNVx1MjYwNSBCQU5EVU5HIFBBQ1QnKTtcbiAgICAgICAgdmlzLnRpZXJUZXh0LnNldEJhY2tncm91bmRDb2xvcignIzFBNUU2MycpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVkcmF3Um91dGVzKCk7XG4gIH1cblxuICBwcml2YXRlIGdldEN1cnZlQ29udHJvbFBvaW50KFxuICAgIHAwOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0sXG4gICAgcDI6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSxcbiAgKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICBjb25zdCBteCA9IChwMC54ICsgcDIueCkgKiAwLjU7XG4gICAgY29uc3QgbXkgPSAocDAueSArIHAyLnkpICogMC41O1xuICAgIGNvbnN0IGR4ID0gcDIueCAtIHAwLng7XG4gICAgY29uc3QgZHkgPSBwMi55IC0gcDAueTtcbiAgICAvLyBHZW50bGUgYXJjIGN1cnZpbmcgdXB3YXJkL291dHdhcmQgb24gdGhlIG92YWwgdGFibGVcbiAgICByZXR1cm4ge1xuICAgICAgeDogbXggLSBkeSAqIDAuMTQsXG4gICAgICB5OiBteSArIGR4ICogMC4wOCAtIDE4LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNhbXBsZVF1YWQoXG4gICAgcDA6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSxcbiAgICBwMTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9LFxuICAgIHAyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0sXG4gICAgdDogbnVtYmVyLFxuICApOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IHUgPSAxIC0gdDtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdSAqIHUgKiBwMC54ICsgMiAqIHUgKiB0ICogcDEueCArIHQgKiB0ICogcDIueCxcbiAgICAgIHk6IHUgKiB1ICogcDAueSArIDIgKiB1ICogdCAqIHAxLnkgKyB0ICogdCAqIHAyLnksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcmVkcmF3Um91dGVzKCk6IHZvaWQge1xuICAgIHRoaXMucm91dGVHZnguY2xlYXIoKTtcbiAgICBjb25zdCBvcmlnaW4gPSB0aGlzLnByb2plY3QoUExBWUVSX01BUF9QT1MubngsIFBMQVlFUl9NQVBfUE9TLm55KTtcblxuICAgIGZvciAoY29uc3QgcGFydG5lciBvZiBnYW1lU3RvcmUuc3RhdGUucGFydG5lcnMpIHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMucHJvamVjdChwYXJ0bmVyLm54LCBwYXJ0bmVyLm55KTtcbiAgICAgIGNvbnN0IGN0cmwgPSB0aGlzLmdldEN1cnZlQ29udHJvbFBvaW50KG9yaWdpbiwgdGFyZ2V0KTtcbiAgICAgIGNvbnN0IGN1cnZlID0gbmV3IFBoYXNlci5DdXJ2ZXMuUXVhZHJhdGljQmV6aWVyKFxuICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihvcmlnaW4ueCwgb3JpZ2luLnkpLFxuICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihjdHJsLngsIGN0cmwueSksXG4gICAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHRhcmdldC54LCB0YXJnZXQueSksXG4gICAgICApO1xuXG4gICAgICBpZiAocGFydG5lci50aWVyID09PSAwKSB7XG4gICAgICAgIC8vIFN1YnRsZSBkYXNoZWQgcG90ZW50aWFsIGRpcGxvbWF0aWMgbGluZVxuICAgICAgICBjb25zdCBwdHMgPSBjdXJ2ZS5nZXRQb2ludHMoMTgpO1xuICAgICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVTdHlsZSgyLCAweGY0ZWJkYywgMC4zNSk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aCAtIDE7IGkgKz0gMikge1xuICAgICAgICAgIHRoaXMucm91dGVHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgdGhpcy5yb3V0ZUdmeC5tb3ZlVG8ocHRzW2ldLngsIHB0c1tpXS55KTtcbiAgICAgICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVUbyhwdHNbaSArIDFdLngsIHB0c1tpICsgMV0ueSk7XG4gICAgICAgICAgdGhpcy5yb3V0ZUdmeC5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAocGFydG5lci50aWVyID09PSAxKSB7XG4gICAgICAgIC8vIFdhcm0gZ29sZGVuIFRyYWRlIEFjY29yZCBhcmNcbiAgICAgICAgdGhpcy5yb3V0ZUdmeC5saW5lU3R5bGUoNywgMHgxZjI0MjgsIDAuMzUpO1xuICAgICAgICBjdXJ2ZS5kcmF3KHRoaXMucm91dGVHZngsIDI4KTtcbiAgICAgICAgdGhpcy5yb3V0ZUdmeC5saW5lU3R5bGUoNCwgMHhlMmE4M2IsIDAuOTUpO1xuICAgICAgICBjdXJ2ZS5kcmF3KHRoaXMucm91dGVHZngsIDI4KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEx1bWlub3VzIGRvdWJsZS1iZWFtZWQgQmFuZHVuZyBTb2xpZGFyaXR5IFBhY3QgY29ycmlkb3JcbiAgICAgICAgdGhpcy5yb3V0ZUdmeC5saW5lU3R5bGUoMTAsIDB4MWE1ZTYzLCAwLjQ1KTtcbiAgICAgICAgY3VydmUuZHJhdyh0aGlzLnJvdXRlR2Z4LCAzMik7XG4gICAgICAgIHRoaXMucm91dGVHZngubGluZVN0eWxlKDUsIDB4ZjRlYmRjLCAwLjk1KTtcbiAgICAgICAgY3VydmUuZHJhdyh0aGlzLnJvdXRlR2Z4LCAzMik7XG4gICAgICAgIHRoaXMucm91dGVHZngubGluZVN0eWxlKDIuNSwgMHhlMmE4M2IsIDEpO1xuICAgICAgICBjdXJ2ZS5kcmF3KHRoaXMucm91dGVHZngsIDMyKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBsYXlNYXBFZmZlY3QocGF5bG9hZDogTWFwRWZmZWN0UGF5bG9hZCk6IHZvaWQge1xuICAgIGxldCBmeFBvcyA9IHRoaXMucHJvamVjdChQTEFZRVJfTUFQX1BPUy5ueCwgUExBWUVSX01BUF9QT1MubnkpO1xuICAgIGlmIChwYXlsb2FkLnBhcnRuZXJJZCkge1xuICAgICAgY29uc3QgcGFydG5lciA9IGdhbWVTdG9yZS5nZXRQYXJ0bmVyKHBheWxvYWQucGFydG5lcklkKTtcbiAgICAgIGlmIChwYXJ0bmVyKSB7XG4gICAgICAgIGZ4UG9zID0gdGhpcy5wcm9qZWN0KHBhcnRuZXIubngsIHBhcnRuZXIubnkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFN0YW1wIHdheCBzZWFsIG9uIHBhY3Qgb3IgdHJlYXR5IHJlc29sdXRpb25cbiAgICBpZiAocGF5bG9hZC5raW5kID09PSAncGFjdCcgfHwgcGF5bG9hZC5raW5kID09PSAnc2VhbCcpIHtcbiAgICAgIGNvbnN0IHNlYWwgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoZnhQb3MueCwgZnhQb3MueSwgJ3dheF9zZWFsJylcbiAgICAgICAgLnNldERlcHRoKDI0KVxuICAgICAgICAuc2V0U2NhbGUoMC41NSlcbiAgICAgICAgLnNldEFscGhhKDAuOTUpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogc2VhbCxcbiAgICAgICAgc2NhbGU6IDAuMjgsXG4gICAgICAgIGR1cmF0aW9uOiAxNzAsXG4gICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTEwLCAwLjAwMjUpO1xuICAgICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgICB0YXJnZXRzOiBzZWFsLFxuICAgICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgICBzY2FsZTogMC4zNCxcbiAgICAgICAgICAgIGRlbGF5OiA1MjAsXG4gICAgICAgICAgICBkdXJhdGlvbjogMzgwLFxuICAgICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gc2VhbC5kZXN0cm95KCksXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0sXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBGbG9hdGluZyBmZWVkYmFjayBsYWJlbFxuICAgIGlmIChwYXlsb2FkLmxhYmVsKSB7XG4gICAgICBjb25zdCBiYW5uZXIgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChmeFBvcy54LCBmeFBvcy55IC0gNDQsIHBheWxvYWQubGFiZWwsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vQm9sZCwgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGNvbG9yOiAnI0Y0RUJEQycsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBwYXlsb2FkLmNvbG9yID8/ICcjQzg1QTMyJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDQgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldERlcHRoKDI2KTtcblxuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogYmFubmVyLFxuICAgICAgICB5OiBmeFBvcy55IC0gODgsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBkdXJhdGlvbjogMTQ1MCxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBiYW5uZXIuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMucHVsc2VUaW1lICs9IGR0O1xuXG4gICAgLy8gR2VudGxlIGJyZWF0aGluZyBoYWxvIG9uIHBsYXllciBzb3ZlcmVpZ24gZW1ibGVtXG4gICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDIuNik7XG4gICAgdGhpcy5wbGF5ZXJIYWxvLmNsZWFyKCk7XG4gICAgdGhpcy5wbGF5ZXJIYWxvLmxpbmVTdHlsZSgzLCAweGUyYTgzYiwgMC40NSArIHB1bHNlICogMC40NSk7XG4gICAgdGhpcy5wbGF5ZXJIYWxvLnN0cm9rZUNpcmNsZSgwLCAwLCAzOCArIHB1bHNlICogNik7XG5cbiAgICAvLyBTZWxlY3Rpb24gJiBwYWN0IHJpbmcgaGlnaGxpZ2h0cyBvbiBwYXJ0bmVyIHRva2Vuc1xuICAgIGNvbnN0IHNlbGVjdGVkSWQgPSBnYW1lU3RvcmUuc3RhdGUuc2VsZWN0ZWRQYXJ0bmVySWQ7XG4gICAgZm9yIChjb25zdCBwYXJ0bmVyIG9mIGdhbWVTdG9yZS5zdGF0ZS5wYXJ0bmVycykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5wYXJ0bmVyVmlzdWFscy5nZXQocGFydG5lci5pZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG4gICAgICB2aXMucmluZy5jbGVhcigpO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHBhcnRuZXIuaWQgPT09IHNlbGVjdGVkSWQ7XG4gICAgICBpZiAoaXNTZWxlY3RlZCkge1xuICAgICAgICB2aXMucmluZy5saW5lU3R5bGUoNCwgMHhjODVhMzIsIDAuOTUpO1xuICAgICAgICB2aXMucmluZy5zdHJva2VDaXJjbGUoMCwgMCwgMzQgKyBwdWxzZSAqIDUpO1xuICAgICAgfSBlbHNlIGlmIChwYXJ0bmVyLnRpZXIgPT09IDIpIHtcbiAgICAgICAgdmlzLnJpbmcubGluZVN0eWxlKDMsIDB4MWE1ZTYzLCAwLjgpO1xuICAgICAgICB2aXMucmluZy5zdHJva2VDaXJjbGUoMCwgMCwgMzMpO1xuICAgICAgfSBlbHNlIGlmIChwYXJ0bmVyLnRpZXIgPT09IDEpIHtcbiAgICAgICAgdmlzLnJpbmcubGluZVN0eWxlKDIuNSwgMHhlMmE4M2IsIDAuNzUpO1xuICAgICAgICB2aXMucmluZy5zdHJva2VDaXJjbGUoMCwgMCwgMzIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFuaW1hdGUgZ2xvd2luZyB0cmFkZSBwYWNrZXRzIHRyYXZlbGluZyBhbG9uZyBmb3JnZWQgcm91dGVzXG4gICAgdGhpcy5wYWNrZXRHZnguY2xlYXIoKTtcbiAgICBpZiAodGhpcy50cmFkZVBhY2tldHMubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3Qgb3JpZ2luID0gdGhpcy5wcm9qZWN0KFBMQVlFUl9NQVBfUE9TLm54LCBQTEFZRVJfTUFQX1BPUy5ueSk7XG4gICAgICBmb3IgKGNvbnN0IHBrIG9mIHRoaXMudHJhZGVQYWNrZXRzKSB7XG4gICAgICAgIHBrLnQgPSAocGsudCArIHBrLnNwZWVkICogZHQpICUgMTtcbiAgICAgICAgY29uc3QgcGFydG5lciA9IGdhbWVTdG9yZS5nZXRQYXJ0bmVyKHBrLnBhcnRuZXJJZCk7XG4gICAgICAgIGlmICghcGFydG5lcikgY29udGludWU7XG4gICAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMucHJvamVjdChwYXJ0bmVyLm54LCBwYXJ0bmVyLm55KTtcbiAgICAgICAgY29uc3QgY3RybCA9IHRoaXMuZ2V0Q3VydmVDb250cm9sUG9pbnQob3JpZ2luLCB0YXJnZXQpO1xuICAgICAgICBjb25zdCBwdCA9IHRoaXMuc2FtcGxlUXVhZChvcmlnaW4sIGN0cmwsIHRhcmdldCwgcGsudCk7XG5cbiAgICAgICAgdGhpcy5wYWNrZXRHZnguZmlsbFN0eWxlKDB4MWYyNDI4LCAwLjYpO1xuICAgICAgICB0aGlzLnBhY2tldEdmeC5maWxsQ2lyY2xlKHB0LngsIHB0LnksIHBrLnRpZXIgPT09IDIgPyA2LjUgOiA1KTtcbiAgICAgICAgdGhpcy5wYWNrZXRHZnguZmlsbFN0eWxlKHBrLnRpZXIgPT09IDIgPyAweGY0ZWJkYyA6IDB4ZTJhODNiLCAxKTtcbiAgICAgICAgdGhpcy5wYWNrZXRHZnguZmlsbENpcmNsZShwdC54LCBwdC55LCBway50aWVyID09PSAyID8gNC41IDogMy41KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEhpc3RvcmljYWxFdmVudCwgTmF0aW9uUGFydG5lciwgUGlsbGFyS2V5IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgUExBWUVSX01BUF9QT1MgPSB7IG54OiAwLjUxNSwgbnk6IDAuNDY1IH07XG5cbmV4cG9ydCBjb25zdCBQSUxMQVJfQ09ORklHOiBSZWNvcmQ8XG4gIFBpbGxhcktleSxcbiAge1xuICAgIG5hbWU6IHN0cmluZztcbiAgICBzaG9ydE5hbWU6IHN0cmluZztcbiAgICBtYXhMZXZlbDogbnVtYmVyO1xuICAgIGJhc2VDb3N0OiBudW1iZXI7XG4gICAgY29zdFN0ZXA6IG51bWJlcjtcbiAgICBzdW1tYXJ5OiBzdHJpbmc7XG4gIH1cbj4gPSB7XG4gIHNjaG9vbHM6IHtcbiAgICBuYW1lOiAnUHVibGljIFNjaG9vbHMnLFxuICAgIHNob3J0TmFtZTogJ1NjaG9vbHMnLFxuICAgIG1heExldmVsOiA1LFxuICAgIGJhc2VDb3N0OiAyMCxcbiAgICBjb3N0U3RlcDogNSxcbiAgICBzdW1tYXJ5OiAnKzYgVHJ1c3QgXHUwMEI3ICsyIFRydXN0L3lyJyxcbiAgfSxcbiAgY2xpbmljczoge1xuICAgIG5hbWU6ICdSdXJhbCBDbGluaWNzJyxcbiAgICBzaG9ydE5hbWU6ICdSdXJhbCBDbGluaWNzJyxcbiAgICBtYXhMZXZlbDogNSxcbiAgICBiYXNlQ29zdDogMTgsXG4gICAgY29zdFN0ZXA6IDUsXG4gICAgc3VtbWFyeTogJys3IFRydXN0IFx1MDBCNyBDcmlzaXMgU2hpZWxkJyxcbiAgfSxcbiAgaW5kdXN0cnk6IHtcbiAgICBuYW1lOiAnSW1wb3J0LVN1YnN0aXR1dGlvbiBJbmR1c3RyeScsXG4gICAgc2hvcnROYW1lOiAnSVNJIEluZHVzdHJ5JyxcbiAgICBtYXhMZXZlbDogNSxcbiAgICBiYXNlQ29zdDogMjQsXG4gICAgY29zdFN0ZXA6IDYsXG4gICAgc3VtbWFyeTogJys4IFRyL3lyIFx1MDBCNyArNSBUcmFkZScsXG4gIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFBhcnRuZXJzKCk6IE5hdGlvblBhcnRuZXJbXSB7XG4gIHJldHVybiBbXG4gICAge1xuICAgICAgaWQ6ICdudXNhbnRhcmEnLFxuICAgICAgbmFtZTogJ051c2FudGFyYSBSZXB1YmxpYycsXG4gICAgICByZWdpb246ICdNYXJpdGltZSBTb3V0aGVhc3QgQXNpYScsXG4gICAgICBzcHJpdGVLZXk6ICduYXRpb25fYXJjaGlwZWxhZ28nLFxuICAgICAgbng6IDAuNjc1LFxuICAgICAgbnk6IDAuNTc1LFxuICAgICAgc3BlY2lhbHR5OiAnU3BpY2UsIHJ1YmJlciAmIGludGVyLWlzbGFuZCBzaGlwcGluZycsXG4gICAgICBmbGF2b3I6XG4gICAgICAgICdIb3N0IG9mIHRoZSAxOTU1IEJhbmR1bmcgaGFsbC4gRWFnZXIgdG8gYW5jaG9yIGFuIEFmcm8tQXNpYW4gbWFyaXRpbWUgc2hpcHBpbmcgYW5kIGN1bHR1cmFsIGFjY29yZC4nLFxuICAgICAgdGllcjogMCxcbiAgICAgIHRpZXIxQ29zdDogMTYsXG4gICAgICB0aWVyMkNvc3Q6IDIyLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdsb3R1cycsXG4gICAgICBuYW1lOiAnTG90dXMgVW5pb24nLFxuICAgICAgcmVnaW9uOiAnTWFpbmxhbmQgQXNpYScsXG4gICAgICBzcHJpdGVLZXk6ICduYXRpb25fcml2ZXJsYW5kJyxcbiAgICAgIG54OiAwLjYxNSxcbiAgICAgIG55OiAwLjM0NSxcbiAgICAgIHNwZWNpYWx0eTogJ1RleHRpbGVzLCByaWNlIHN1cnBsdXNlcyAmIGNpdmlsIGVuZ2luZWVyaW5nJyxcbiAgICAgIGZsYXZvcjpcbiAgICAgICAgJ0NoYW1waW9uIG9mIGNvbnN0aXR1dGlvbmFsIHBhbmNoc2hlZWwgY29leGlzdGVuY2UgYW5kIGNvb3BlcmF0aXZlIHRlY2huaWNhbCBleGNoYW5nZXMuJyxcbiAgICAgIHRpZXI6IDAsXG4gICAgICB0aWVyMUNvc3Q6IDE4LFxuICAgICAgdGllcjJDb3N0OiAyNCxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnZGVsdGEnLFxuICAgICAgbmFtZTogJ05pbGUgRGVsdGEgUmVwdWJsaWMnLFxuICAgICAgcmVnaW9uOiAnTm9ydGggQWZyaWNhJyxcbiAgICAgIHNwcml0ZUtleTogJ25hdGlvbl9kZWx0YScsXG4gICAgICBueDogMC4zNjUsXG4gICAgICBueTogMC4zNjUsXG4gICAgICBzcGVjaWFsdHk6ICdDYW5hbCB0cmFuc2l0LCBjb3R0b24gJiBub24tYWxpZ25lZCBicm9hZGNhc3RpbmcnLFxuICAgICAgZmxhdm9yOlxuICAgICAgICAnU3Rld2FyZCBvZiBhIHZpdGFsIG1hcml0aW1lIGNhbmFsIHNlZWtpbmcgY29sbGVjdGl2ZSBkaXBsb21hdGljIGJhY2tpbmcgYWdhaW5zdCBmb3JlaWduIGludGVydmVudGlvbi4nLFxuICAgICAgdGllcjogMCxcbiAgICAgIHRpZXIxQ29zdDogMTgsXG4gICAgICB0aWVyMkNvc3Q6IDI0LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICd2b2x0YScsXG4gICAgICBuYW1lOiAnVm9sdGEgRnJlZSBTdGF0ZScsXG4gICAgICByZWdpb246ICdXZXN0IEFmcmljYScsXG4gICAgICBzcHJpdGVLZXk6ICduYXRpb25fc2F2YW5uYScsXG4gICAgICBueDogMC4yNjUsXG4gICAgICBueTogMC41MjUsXG4gICAgICBzcGVjaWFsdHk6ICdDb2NvYSBjb29wZXJhdGl2ZXMgJiBoeWRyb2VsZWN0cmljIHZpc2lvbicsXG4gICAgICBmbGF2b3I6XG4gICAgICAgICdQaW9uZWVyIG9mIFBhbi1BZnJpY2FuIGluZGVwZW5kZW5jZSBhaW1pbmcgdG8gcG9vbCByYXcgY29tbW9kaXR5IHByaWNpbmcgd2l0aCBmZWxsb3cgcmVwdWJsaWNzLicsXG4gICAgICB0aWVyOiAwLFxuICAgICAgdGllcjFDb3N0OiAxNixcbiAgICAgIHRpZXIyQ29zdDogMjIsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3JpZnQnLFxuICAgICAgbmFtZTogJ1JpZnQgVmFsbGV5IEZlZGVyYXRpb24nLFxuICAgICAgcmVnaW9uOiAnRWFzdCBBZnJpY2EnLFxuICAgICAgc3ByaXRlS2V5OiAnbmF0aW9uX2hpZ2hsYW5kJyxcbiAgICAgIG54OiAwLjM5LFxuICAgICAgbnk6IDAuNjI1LFxuICAgICAgc3BlY2lhbHR5OiAnSGlnaGxhbmQgY29mZmVlLCByYWlsIGxpbmtzICYgcnVyYWwgbGl0ZXJhY3knLFxuICAgICAgZmxhdm9yOlxuICAgICAgICAnTGlua2luZyBJbmRpYW4gT2NlYW4gcG9ydHMgdG8gaW5sYW5kIGhpZ2hsYW5kcyB0aHJvdWdoIHNoYXJlZCByYWlsIGFuZCBwdWJsaWMgaGVhbHRoIG5ldHdvcmtzLicsXG4gICAgICB0aWVyOiAwLFxuICAgICAgdGllcjFDb3N0OiAxNixcbiAgICAgIHRpZXIyQ29zdDogMjIsXG4gICAgfSxcbiAgXTtcbn1cblxuZXhwb3J0IGNvbnN0IEhJU1RPUklDQUxfRVZFTlRTOiBSZWNvcmQ8bnVtYmVyLCBIaXN0b3JpY2FsRXZlbnQ+ID0ge1xuICAxOTQ4OiB7XG4gICAgaWQ6ICdjcmlzaXNfY29uc3RpdHV0aW9uJyxcbiAgICB5ZWFyOiAxOTQ4LFxuICAgIGtpbmQ6ICdjcmlzaXMnLFxuICAgIGtpY2tlcjogJzE5NDggXHUwMEI3IERvbWVzdGljIENyaXNpcycsXG4gICAgdGl0bGU6ICdDb25zdGl0dXRpb25hbCBEcmFmdGluZyBEZWFkbG9jaycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnUHJvdmluY2lhbCBkZWxlZ2F0ZXMgYXJlIGRlYWRsb2NrZWQgb3ZlciBwYXJsaWFtZW50YXJ5IHJlcHJlc2VudGF0aW9uIGFuZCBtaW5vcml0eSBwcm90ZWN0aW9ucyBpbiB0aGUgbmV3IGNoYXJ0ZXIuIFdpdGhvdXQgY29uc2Vuc3VzLCBjaXZpYyBjb25maWRlbmNlIHdpbGwgZmFsdGVyLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2NvbW1pdHRlZScsXG4gICAgICAgIGxhYmVsOiAnQ29udmVuZSBMb2NhbCBDaXRpemVuIENvbW1pdHRlZXMnLFxuICAgICAgICBkZXRhaWw6ICdIb2xkIHRvd24taGFsbCBoZWFyaW5ncyBhY3Jvc3MgZGlzdHJpY3RzIHRvIGNvLWF1dGhvciBhIGZlZGVyYWwgYmlsbCBvZiByaWdodHMuJyxcbiAgICAgICAgY29zdFRyZWFzdXJ5OiAxNCxcbiAgICAgICAgc3luZXJneVBpbGxhcjogJ3NjaG9vbHMnLFxuICAgICAgICBkZWx0YTogeyBjaXZpY1RydXN0OiAxMCwgc292ZXJlaWdudHk6IDQgfSxcbiAgICAgICAgc2Z4OiAnc2VhbCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3JlZ2lvbmFsJyxcbiAgICAgICAgbGFiZWw6ICdJbnZpdGUgQWZyby1Bc2lhbiBMZWdhbCBPYnNlcnZlcnMnLFxuICAgICAgICBkZXRhaWw6ICdTaGFyZSBjb25zdGl0dXRpb25hbCBtb2RlbHMgd2l0aCBCYW5kdW5nIHBhcnRuZXJzIHRvIGJyb2tlciBhIGZhaXIgY29tcHJvbWlzZS4nLFxuICAgICAgICBtaW5QYWN0czogMSxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogNiwgc292ZXJlaWdudHk6IDMsIHRyYWRlUmVzaWxpZW5jZTogNCB9LFxuICAgICAgICBzZng6ICdwYWN0JyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGVjcmVlJyxcbiAgICAgICAgbGFiZWw6ICdJc3N1ZSBJbnRlcmltIEV4ZWN1dGl2ZSBDaGFydGVyJyxcbiAgICAgICAgZGV0YWlsOiAnQnlwYXNzIHByb3ZpbmNpYWwgZGViYXRlIHRvIHNhdmUgZnVuZHMsIHJpc2tpbmcgcHVibGljIGRpc2lsbHVzaW9ubWVudC4nLFxuICAgICAgICBkZWx0YTogeyBjaXZpY1RydXN0OiAtMTEsIHNvdmVyZWlnbnR5OiAtMyB9LFxuICAgICAgICBzZng6ICdzdGFtcCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgMTk0OToge1xuICAgIGlkOiAnYWlkX3dlc3Rlcm5fc3RlZWwnLFxuICAgIHllYXI6IDE5NDksXG4gICAga2luZDogJ3N1cGVycG93ZXInLFxuICAgIGtpY2tlcjogJzE5NDkgXHUwMEI3IFN1cGVycG93ZXIgVGVsZWdyYW0nLFxuICAgIHRpdGxlOiAnV2VzdGVybiBJbmR1c3RyaWFsIEJsb2MgQ3JlZGl0IExpbmUnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0Vudm95cyBmcm9tIHRoZSBXZXN0ZXJuIEluZHVzdHJpYWwgQmxvYyBvZmZlciBpbW1lZGlhdGUgaGFyZCBjdXJyZW5jeSBhbmQgZmFjdG9yeSBibHVlcHJpbnRzXHUyMDE0b24gdGhlIGNvbmRpdGlvbiB0aGF0IHlvdSBncmFudCBleGNsdXNpdmUgbWluZXJhbCBsZWFzZXMgYW5kIHNpZ24gYSBtdXR1YWwgZGVmZW5zZSBwbGVkZ2UuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGVjbGluZScsXG4gICAgICAgIGxhYmVsOiAnUG9saXRlbHkgRGVjbGluZSBcdTIwMTQgU3RheSBOb24tQWxpZ25lZCcsXG4gICAgICAgIGRldGFpbDogJ0FmZmlybSBmdWxsIGNvbnRyb2wgb3ZlciBuYXRpb25hbCByZXNvdXJjZXMgYW5kIGZvcmVpZ24gcG9saWN5LicsXG4gICAgICAgIGRlbHRhOiB7IHNvdmVyZWlnbnR5OiA4LCBjaXZpY1RydXN0OiA1LCBub25BbGlnbmVkUG9pbnRzOiAyIH0sXG4gICAgICAgIHNmeDogJ2RlY2xpbmUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhY2NlcHQnLFxuICAgICAgICBsYWJlbDogJ0FjY2VwdCBDcmVkaXQgTGluZSAoU3RyaW5ncyBBdHRhY2hlZCknLFxuICAgICAgICBkZXRhaWw6ICdSYXBpZGx5IGZ1bmQgZG9tZXN0aWMgaW5kdXN0cnksIGJ1dCBzdXJyZW5kZXIgZGlwbG9tYXRpYyBhdXRvbm9teS4nLFxuICAgICAgICBkZWx0YTogeyB0cmVhc3VyeTogMzQsIGluZHVzdHJ5OiAxLCBzb3ZlcmVpZ250eTogLTE4LCBjaXZpY1RydXN0OiAtNSB9LFxuICAgICAgICBzZng6ICdzdGFtcCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgMTk1MDoge1xuICAgIGlkOiAnY3Jpc2lzX21vbnNvb25faGVhbHRoJyxcbiAgICB5ZWFyOiAxOTUwLFxuICAgIGtpbmQ6ICdjcmlzaXMnLFxuICAgIGtpY2tlcjogJzE5NTAgXHUwMEI3IERvbWVzdGljIENyaXNpcycsXG4gICAgdGl0bGU6ICdNb25zb29uIFJ1cmFsIEhlYWx0aCBPdXRicmVhaycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnSGVhdnkgc2Vhc29uYWwgZmxvb2RzIGhhdmUgY29udGFtaW5hdGVkIHJ1cmFsIHdlbGxzLiBWaWxsYWdlcyB1cmdlbnRseSBuZWVkIG1vYmlsZSBzYW5pdGF0aW9uIHRlYW1zIGFuZCBtZWRpY2luZSBiZWZvcmUgY29uZmlkZW5jZSBpbiB0aGUgbmV3IHJlcHVibGljIGVyb2Rlcy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb21taXR0ZWUnLFxuICAgICAgICBsYWJlbDogJ01vYmlsaXplIFZpbGxhZ2UgSGVhbHRoIENvbW1pdHRlZXMnLFxuICAgICAgICBkZXRhaWw6ICdEaXNwYXRjaCBydXJhbCBtZWRpY3MgYW5kIGxvY2FsIHZvbHVudGVlcnMgd2l0aCBjbGVhbi13YXRlciBraXRzLicsXG4gICAgICAgIGNvc3RUcmVhc3VyeTogMTUsXG4gICAgICAgIHN5bmVyZ3lQaWxsYXI6ICdjbGluaWNzJyxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogMTEsIHNvdmVyZWlnbnR5OiAzIH0sXG4gICAgICAgIHNmeDogJ3NlYWwnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyZWdpb25hbCcsXG4gICAgICAgIGxhYmVsOiAnQ29vcmRpbmF0ZSBSZWdpb25hbCBNZWRpY2FsIEFpcmxpZnQnLFxuICAgICAgICBkZXRhaWw6ICdQb29sIHF1aW5pbmUgYW5kIHNhbml0YXRpb24gc3VwcGxpZXMgdGhyb3VnaCB5b3VyIHJlZ2lvbmFsIHRyYWRlIHBhY3RzLicsXG4gICAgICAgIG1pblBhY3RzOiAxLFxuICAgICAgICBjb3N0VHJlYXN1cnk6IDYsXG4gICAgICAgIGRlbHRhOiB7IGNpdmljVHJ1c3Q6IDgsIHRyYWRlUmVzaWxpZW5jZTogNSB9LFxuICAgICAgICBzZng6ICdwYWN0JyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGVjcmVlJyxcbiAgICAgICAgbGFiZWw6ICdSYXRpb24gVXJiYW4gSG9zcGl0YWwgUmVzZXJ2ZXMnLFxuICAgICAgICBkZXRhaWw6ICdQcmVzZXJ2ZSB0aGUgdHJlYXN1cnkgd2hpbGUgcnVyYWwgZGlzdHJpY3RzIGVuZHVyZSBzZXZlcmUgc2hvcnRhZ2VzLicsXG4gICAgICAgIGRlbHRhOiB7IGNpdmljVHJ1c3Q6IC0xMywgc292ZXJlaWdudHk6IC0yIH0sXG4gICAgICAgIHNmeDogJ3N0YW1wJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICAxOTUxOiB7XG4gICAgaWQ6ICdhaWRfZWFzdGVybl9oeWRybycsXG4gICAgeWVhcjogMTk1MSxcbiAgICBraW5kOiAnc3VwZXJwb3dlcicsXG4gICAga2lja2VyOiAnMTk1MSBcdTAwQjcgU3VwZXJwb3dlciBUZWxlZ3JhbScsXG4gICAgdGl0bGU6ICdFYXN0ZXJuIENvbW1hbmQgQmxvYyBUdXJiaW5lIE9mZmVyJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdUaGUgRWFzdGVybiBDb21tYW5kIEJsb2MgcHJvcG9zZXMgZmluYW5jaW5nIGEgZ3JhbmQgcml2ZXIgZGFtIGFuZCBoZWF2eSBtYWNoaW5lcnkgcGxhbnRcdTIwMTRyZXF1aXJpbmcgcG9saXRpY2FsIGFkdmlzb3JzIGluc2lkZSB5b3VyIHBsYW5uaW5nIG1pbmlzdHJ5IGFuZCBhbGlnbmVkIFVOIHZvdGVzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2RlY2xpbmUnLFxuICAgICAgICBsYWJlbDogJ0RlY2xpbmUgU3RyaW5ncyBcdTIwMTQgR3VhcmQgSW5kZXBlbmRlbmNlJyxcbiAgICAgICAgZGV0YWlsOiAnS2VlcCB5b3VyIHBsYW5uaW5nIG1pbmlzdHJ5IHN0cmljdGx5IGFuc3dlcmFibGUgdG8geW91ciBvd24gcGFybGlhbWVudC4nLFxuICAgICAgICBkZWx0YTogeyBzb3ZlcmVpZ250eTogOCwgY2l2aWNUcnVzdDogNCwgbm9uQWxpZ25lZFBvaW50czogMiB9LFxuICAgICAgICBzZng6ICdkZWNsaW5lJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWNjZXB0JyxcbiAgICAgICAgbGFiZWw6ICdTaWduIEJsb2MgVHVyYmluZSBUcmVhdHknLFxuICAgICAgICBkZXRhaWw6ICdHYWluIGltbWVkaWF0ZSBjYXBpdGFsIGFuZCBpbmR1c3RyaWFsIGNhcGFjaXR5IGF0IGEgc3RlZXAgc292ZXJlaWdudHkgY29zdC4nLFxuICAgICAgICBkZWx0YTogeyB0cmVhc3VyeTogMzYsIHRyYWRlUmVzaWxpZW5jZTogNiwgc292ZXJlaWdudHk6IC0xOSwgY2l2aWNUcnVzdDogLTQgfSxcbiAgICAgICAgc2Z4OiAnc3RhbXAnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIDE5NTI6IHtcbiAgICBpZDogJ2NyaXNpc19jdXJyZW5jeScsXG4gICAgeWVhcjogMTk1MixcbiAgICBraW5kOiAnY3Jpc2lzJyxcbiAgICBraWNrZXI6ICcxOTUyIFx1MDBCNyBEb21lc3RpYyBDcmlzaXMnLFxuICAgIHRpdGxlOiAnSW1wb3J0IEN1cnJlbmN5IENydW5jaCcsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRm9ybWVyIGNvbG9uaWFsIGNsZWFyaW5naG91c2VzIGhhdmUgdGlnaHRlbmVkIGZvcmVpZ24gZXhjaGFuZ2UsIHN0YWxsaW5nIGltcG9ydGVkIHNwYXJlIHBhcnRzIGZvciByYWlsd2F5cyBhbmQgbWlsbHMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29tbWl0dGVlJyxcbiAgICAgICAgbGFiZWw6ICdGb3JtIENvb3BlcmF0aXZlIFdvcmtzaG9wIEJvYXJkcycsXG4gICAgICAgIGRldGFpbDogJ0Z1bmQgbG9jYWwgbWFjaGluaXN0cyBhbmQgaW1wb3J0LXN1YnN0aXR1dGlvbiBndWlsZHMgdG8gZmFicmljYXRlIHNwYXJlIHBhcnRzLicsXG4gICAgICAgIGNvc3RUcmVhc3VyeTogMTYsXG4gICAgICAgIHN5bmVyZ3lQaWxsYXI6ICdpbmR1c3RyeScsXG4gICAgICAgIGRlbHRhOiB7IHRyYWRlUmVzaWxpZW5jZTogMTAsIGNpdmljVHJ1c3Q6IDcsIHNvdmVyZWlnbnR5OiA0IH0sXG4gICAgICAgIHNmeDogJ2J1aWxkJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncmVnaW9uYWwnLFxuICAgICAgICBsYWJlbDogJ0VzdGFibGlzaCBCYXJ0ZXIgQ2xlYXJpbmcgV2l0aCBQYXJ0bmVycycsXG4gICAgICAgIGRldGFpbDogJ1RyYWRlIGFncmljdWx0dXJhbCBnb29kcyBkaXJlY3RseSB3aXRoIHBhY3QgcGFydG5lcnMsIGJ5cGFzc2luZyBmb3JlaWduIGN1cnJlbmN5LicsXG4gICAgICAgIG1pblBhY3RzOiAyLFxuICAgICAgICBkZWx0YTogeyB0cmFkZVJlc2lsaWVuY2U6IDEyLCB0cmVhc3VyeTogOCwgc292ZXJlaWdudHk6IDUgfSxcbiAgICAgICAgc2Z4OiAncGFjdCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RlY3JlZScsXG4gICAgICAgIGxhYmVsOiAnRnJlZXplIFdhZ2VzICYgSW1wb3J0IFF1b3RhcycsXG4gICAgICAgIGRldGFpbDogJ1dlYXRoZXIgdGhlIHNob3J0ZmFsbCBjaGVhcGx5LCB0aG91Z2ggd29ya2VycyBwcm90ZXN0IHJpc2luZyBwcmljZXMuJyxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogLTEyLCB0cmFkZVJlc2lsaWVuY2U6IC00IH0sXG4gICAgICAgIHNmeDogJ3N0YW1wJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICAxOTUzOiB7XG4gICAgaWQ6ICdjcmlzaXNfbGl0ZXJhY3knLFxuICAgIHllYXI6IDE5NTMsXG4gICAga2luZDogJ2NyaXNpcycsXG4gICAga2lja2VyOiAnMTk1MyBcdTAwQjcgRG9tZXN0aWMgQ3Jpc2lzJyxcbiAgICB0aXRsZTogJ05hdGlvbmFsIExpdGVyYWN5ICYgUHJlc3MgRHJpdmUnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ01pbGxpb25zIG9mIG5ld2x5IGVuZnJhbmNoaXNlZCBjaXRpemVucyBzdGlsbCBsYWNrIHByaW1hcnkgdGV4dGJvb2tzIGluIGxvY2FsIGxhbmd1YWdlcywgaGFtcGVyaW5nIHVwY29taW5nIG11bmljaXBhbCBlbGVjdGlvbnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29tbWl0dGVlJyxcbiAgICAgICAgbGFiZWw6ICdMYXVuY2ggTG9jYWwgTGl0ZXJhY3kgQnJpZ2FkZXMnLFxuICAgICAgICBkZXRhaWw6ICdFbXBvd2VyIGRpc3RyaWN0IHNjaG9vbCBjb21taXR0ZWVzIHRvIHByaW50IHByaW1lcnMgYW5kIG9wZW4gbmlnaHQgY2xhc3Nlcy4nLFxuICAgICAgICBjb3N0VHJlYXN1cnk6IDE1LFxuICAgICAgICBzeW5lcmd5UGlsbGFyOiAnc2Nob29scycsXG4gICAgICAgIGRlbHRhOiB7IGNpdmljVHJ1c3Q6IDEyLCBzb3ZlcmVpZ250eTogNCB9LFxuICAgICAgICBzZng6ICdzZWFsJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGVjcmVlJyxcbiAgICAgICAgbGFiZWw6ICdEZWxheSBSdXJhbCBQcmludGluZyBVbnRpbCBOZXh0IEJ1ZGdldCcsXG4gICAgICAgIGRldGFpbDogJ0NvbnNlcnZlIHRyZWFzdXJ5IG5vdywgbGVhdmluZyBydXJhbCB0b3ducyB1bmRlcnNlcnZlZC4nLFxuICAgICAgICBkZWx0YTogeyBjaXZpY1RydXN0OiAtMTAgfSxcbiAgICAgICAgc2Z4OiAnc3RhbXAnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIDE5NTQ6IHtcbiAgICBpZDogJ2FpZF93ZXN0ZXJuX3BvcnQnLFxuICAgIHllYXI6IDE5NTQsXG4gICAga2luZDogJ3N1cGVycG93ZXInLFxuICAgIGtpY2tlcjogJzE5NTQgXHUwMEI3IFN1cGVycG93ZXIgVGVsZWdyYW0nLFxuICAgIHRpdGxlOiAnRGVlcC1XYXRlciBOYXZhbCAmIFBvcnQgR3JhbnQnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1RoZSBXZXN0ZXJuIEluZHVzdHJpYWwgQmxvYyBvZmZlcnMgdG8gbW9kZXJuaXplIHlvdXIgcHJpbWFyeSBoYXJib3IgZm9yIGZyZWVcdTIwMTRwcm92aWRlZCB0aGVpciBuYXZhbCBmbGVldCByZWNlaXZlcyBwZXJtYW5lbnQgcmVmdWVsaW5nIGFuZCBkb2NraW5nIHJpZ2h0cy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkZWNsaW5lJyxcbiAgICAgICAgbGFiZWw6ICdSZWZ1c2UgRm9yZWlnbiBOYXZhbCBCYXNlcycsXG4gICAgICAgIGRldGFpbDogJ1VwaG9sZCByZWdpb25hbCBuZXV0cmFsaXR5IGFoZWFkIG9mIHRoZSB1cGNvbWluZyBCYW5kdW5nIENvbmZlcmVuY2UuJyxcbiAgICAgICAgZGVsdGE6IHsgc292ZXJlaWdudHk6IDksIGNpdmljVHJ1c3Q6IDUsIG5vbkFsaWduZWRQb2ludHM6IDIgfSxcbiAgICAgICAgc2Z4OiAnZGVjbGluZScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2FjY2VwdCcsXG4gICAgICAgIGxhYmVsOiAnQWNjZXB0IFBvcnQgTW9kZXJuaXphdGlvbiAoTmF2YWwgU3RyaW5ncyknLFxuICAgICAgICBkZXRhaWw6ICdCb29zdHMgdHJlYXN1cnkgYW5kIG1hcml0aW1lIHRyYWRlLCBidXQgY29tcHJvbWlzZXMgbm9uLWFsaWduZWQgY3JlZGliaWxpdHkuJyxcbiAgICAgICAgZGVsdGE6IHsgdHJlYXN1cnk6IDMyLCB0cmFkZVJlc2lsaWVuY2U6IDEwLCBzb3ZlcmVpZ250eTogLTIwLCBjaXZpY1RydXN0OiAtNiB9LFxuICAgICAgICBzZng6ICdzdGFtcCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgMTk1NToge1xuICAgIGlkOiAnc3VtbWl0X2JhbmR1bmcnLFxuICAgIHllYXI6IDE5NTUsXG4gICAga2luZDogJ3N1bW1pdCcsXG4gICAga2lja2VyOiAnMTk1NSBcdTAwQjcgSGlzdG9yaWMgTWlsZXN0b25lJyxcbiAgICB0aXRsZTogJ1RoZSBCYW5kdW5nIEFzaWFuLUFmcmljYW4gQ29uZmVyZW5jZScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRGVsZWdhdGVzIGZyb20gMjkgbmV3bHkgaW5kZXBlbmRlbnQgbmF0aW9ucyBnYXRoZXIgYmVuZWF0aCBvbmUgcm9vZiB0byBhZG9wdCB0aGUgVGVuIFByaW5jaXBsZXMgb2YgQmFuZHVuZyAoRGFzYXNpbGEpLiBXaGljaCBwaWxsYXIgd2lsbCB5b3VyIGRlbGVnYXRpb24gY2hhbXBpb24gaW4gdGhlIEZpbmFsIENvbW11bmlxdVx1MDBFOT8nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzb3ZlcmVpZ250eV9jaGFydGVyJyxcbiAgICAgICAgbGFiZWw6ICdDaGFtcGlvbiBTb3ZlcmVpZ24gTm9uLUludGVyZmVyZW5jZScsXG4gICAgICAgIGRldGFpbDogJ0xlYWQgdGhlIHBsZWRnZSBhZ2FpbnN0IENvbGQgV2FyIG1pbGl0YXJ5IHBhY3RzIGFuZCBmb3JlaWduIGJhc2VzLicsXG4gICAgICAgIGRlbHRhOiB7IHNvdmVyZWlnbnR5OiAxNCwgY2l2aWNUcnVzdDogNiwgbm9uQWxpZ25lZFBvaW50czogMyB9LFxuICAgICAgICBzZng6ICdzZWFsJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndHJhZGVfc29saWRhcml0eScsXG4gICAgICAgIGxhYmVsOiAnQ2hhbXBpb24gQWZyby1Bc2lhbiBUcmFkZSBTb2xpZGFyaXR5JyxcbiAgICAgICAgZGV0YWlsOiAnRXN0YWJsaXNoIGpvaW50IHNoaXBwaW5nLCB0ZWNobmljYWwgdHJhaW5pbmcsIGFuZCBjb21tb2RpdHkgc3RhYmlsaXphdGlvbi4nLFxuICAgICAgICBkZWx0YTogeyB0cmFkZVJlc2lsaWVuY2U6IDE2LCB0cmVhc3VyeTogMTYsIHNvdmVyZWlnbnR5OiA2LCBub25BbGlnbmVkUG9pbnRzOiAyIH0sXG4gICAgICAgIHNmeDogJ3BhY3QnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjdWx0dXJhbF9jaXZpYycsXG4gICAgICAgIGxhYmVsOiAnQ2hhbXBpb24gRWR1Y2F0aW9uICYgQ2l2aWMgUmVuZXdhbCcsXG4gICAgICAgIGRldGFpbDogJ0xhdW5jaCBjcm9zcy1jb250aW5lbnRhbCB1bml2ZXJzaXR5IGV4Y2hhbmdlcyBhbmQgcHVibGljIGhlYWx0aCBjaGFydGVycy4nLFxuICAgICAgICBkZWx0YTogeyBjaXZpY1RydXN0OiAxNCwgc2Nob29sczogMSwgc292ZXJlaWdudHk6IDYsIG5vbkFsaWduZWRQb2ludHM6IDIgfSxcbiAgICAgICAgc2Z4OiAnYnVpbGQnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIDE5NTY6IHtcbiAgICBpZDogJ2NyaXNpc19tYXJpdGltZScsXG4gICAgeWVhcjogMTk1NixcbiAgICBraW5kOiAnY3Jpc2lzJyxcbiAgICBraWNrZXI6ICcxOTU2IFx1MDBCNyBSZWdpb25hbCBTaG9jaycsXG4gICAgdGl0bGU6ICdNYXJpdGltZSBDYW5hbCAmIEZyZWlnaHQgQm90dGxlbmVjaycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnR2VvcG9saXRpY2FsIHRlbnNpb24gb3ZlciBhIG1ham9yIGludGVyY29udGluZW50YWwgY2FuYWwgaGFzIHNwaWtlZCBnbG9iYWwgc2hpcHBpbmcgcmF0ZXMsIHRocmVhdGVuaW5nIHZpdGFsIGltcG9ydHMgYW5kIGV4cG9ydCByZXZlbnVlcy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyZWdpb25hbCcsXG4gICAgICAgIGxhYmVsOiAnQWN0aXZhdGUgQmFuZHVuZyBNZXJjaGFudCBQb29sJyxcbiAgICAgICAgZGV0YWlsOiAnUmVyb3V0ZSBmcmVpZ2h0IHRocm91Z2ggeW91ciBBZnJvLUFzaWFuIHBhY3QgcGFydG5lcnMgYXQgY29vcGVyYXRpdmUgdGFyaWZmcy4nLFxuICAgICAgICBtaW5QYWN0czogMixcbiAgICAgICAgZGVsdGE6IHsgdHJhZGVSZXNpbGllbmNlOiAxMCwgc292ZXJlaWdudHk6IDYsIGNpdmljVHJ1c3Q6IDYgfSxcbiAgICAgICAgc2Z4OiAncGFjdCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NvbW1pdHRlZScsXG4gICAgICAgIGxhYmVsOiAnRm9ybSBEb21lc3RpYyBQb3J0ICYgUmF0aW9uIENvbW1pdHRlZScsXG4gICAgICAgIGRldGFpbDogJ0Nvb3JkaW5hdGUgcG9ydCB3b3JrZXJzIGFuZCBtZXJjaGFudHMgdG8gc3RhYmlsaXplIGRvbWVzdGljIHN1cHBseSBjaGFpbnMuJyxcbiAgICAgICAgY29zdFRyZWFzdXJ5OiAxNixcbiAgICAgICAgc3luZXJneVBpbGxhcjogJ2luZHVzdHJ5JyxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogOCwgdHJhZGVSZXNpbGllbmNlOiA2IH0sXG4gICAgICAgIHNmeDogJ3NlYWwnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkZWNyZWUnLFxuICAgICAgICBsYWJlbDogJ1Bhc3MgRnJlaWdodCBTdXJjaGFyZ2VzIHRvIENvbnN1bWVycycsXG4gICAgICAgIGRldGFpbDogJ0F2b2lkIHB1YmxpYyBzcGVuZGluZyBhdCB0aGUgY29zdCBvZiBob3VzZWhvbGQgaGFyZHNoaXAuJyxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogLTEyLCB0cmFkZVJlc2lsaWVuY2U6IC02IH0sXG4gICAgICAgIHNmeDogJ3N0YW1wJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICAxOTU3OiB7XG4gICAgaWQ6ICdhaWRfZWFzdGVybl9tYWNoaW5lcnknLFxuICAgIHllYXI6IDE5NTcsXG4gICAga2luZDogJ3N1cGVycG93ZXInLFxuICAgIGtpY2tlcjogJzE5NTcgXHUwMEI3IFN1cGVycG93ZXIgVGVsZWdyYW0nLFxuICAgIHRpdGxlOiAnRWFzdGVybiBIZWF2eSBNYWNoaW5lcnkgQ29uc29ydGl1bScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnVGhlIEVhc3Rlcm4gQ29tbWFuZCBCbG9jIG9mZmVycyB0cmFjdG9yIGZhY3RvcmllcyBhbmQgY2hlYXAgc3RlZWxcdTIwMTRpbiBleGNoYW5nZSBmb3IgZXhjbHVzaXZlIHRlbi15ZWFyIGV4cG9ydCBxdW90YXMgYW5kIGlkZW9sb2dpY2FsIG1lZGlhIGFncmVlbWVudHMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGVjbGluZScsXG4gICAgICAgIGxhYmVsOiAnRGVjbGluZSBFeGNsdXNpdmUgUXVvdGFzJyxcbiAgICAgICAgZGV0YWlsOiAnS2VlcCB5b3VyIGV4cG9ydHMgZGl2ZXJzaWZpZWQgYWNyb3NzIG5vbi1hbGlnbmVkIHBhcnRuZXJzLicsXG4gICAgICAgIGRlbHRhOiB7IHNvdmVyZWlnbnR5OiA5LCBjaXZpY1RydXN0OiA0LCBub25BbGlnbmVkUG9pbnRzOiAyIH0sXG4gICAgICAgIHNmeDogJ2RlY2xpbmUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhY2NlcHQnLFxuICAgICAgICBsYWJlbDogJ0FjY2VwdCBDb25zb3J0aXVtIERlYWwgKFN0cmluZ3MgQXR0YWNoZWQpJyxcbiAgICAgICAgZGV0YWlsOiAnU3Vic3RhbnRpYWwgaW5kdXN0cmlhbCBpbmplY3Rpb24sIGJ1dCBuYXJyb3dzIGRpcGxvbWF0aWMgZnJlZWRvbS4nLFxuICAgICAgICBkZWx0YTogeyB0cmVhc3VyeTogMzQsIGluZHVzdHJ5OiAxLCBzb3ZlcmVpZ250eTogLTE5LCBjaXZpY1RydXN0OiAtNSB9LFxuICAgICAgICBzZng6ICdzdGFtcCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgMTk1ODoge1xuICAgIGlkOiAnY3Jpc2lzX2hhcnZlc3QnLFxuICAgIHllYXI6IDE5NTgsXG4gICAga2luZDogJ2NyaXNpcycsXG4gICAga2lja2VyOiAnMTk1OCBcdTAwQjcgRG9tZXN0aWMgQ3Jpc2lzJyxcbiAgICB0aXRsZTogJ1JlZ2lvbmFsIEdyYWluIEhhcnZlc3QgU2hvcnRmYWxsJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdBbiBlcnJhdGljIGRyeSBzZWFzb24gaGFzIGN1dCBzdGFwbGUgZ3JhaW4geWllbGRzIGFjcm9zcyBpbmxhbmQgcHJvdmluY2VzLiBQcm9tcHQgY2l2aWMgYWN0aW9uIGlzIG5lZWRlZCB0byBwcmV2ZW50IHVyYmFuIHByaWNlIHNwaWtlcy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb21taXR0ZWUnLFxuICAgICAgICBsYWJlbDogJ0VtcG93ZXIgVmlsbGFnZSBHcmFuYXJ5IENvbW1pdHRlZXMnLFxuICAgICAgICBkZXRhaWw6ICdQdXJjaGFzZSBhbmQgZGlzdHJpYnV0ZSByZWdpb25hbCByZXNlcnZlcyB0cmFuc3BhcmVudGx5IHdpdGggbG9jYWwgZWxkZXJzLicsXG4gICAgICAgIGNvc3RUcmVhc3VyeTogMTcsXG4gICAgICAgIHN5bmVyZ3lQaWxsYXI6ICdjbGluaWNzJyxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogMTEsIHNvdmVyZWlnbnR5OiAzIH0sXG4gICAgICAgIHNmeDogJ3NlYWwnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyZWdpb25hbCcsXG4gICAgICAgIGxhYmVsOiAnSW52b2tlIEJhbmR1bmcgR3JhaW4gUmVzZXJ2ZSBTd2FwJyxcbiAgICAgICAgZGV0YWlsOiAnSW1wb3J0IHN1cnBsdXMgcmljZSBhbmQgZ3JhaW4gZnJvbSBwYXJ0bmVyIHJlcHVibGljcyBvbiB6ZXJvLWludGVyZXN0IHRlcm1zLicsXG4gICAgICAgIG1pblBhY3RzOiAyLFxuICAgICAgICBjb3N0VHJlYXN1cnk6IDYsXG4gICAgICAgIGRlbHRhOiB7IGNpdmljVHJ1c3Q6IDksIHRyYWRlUmVzaWxpZW5jZTogNiB9LFxuICAgICAgICBzZng6ICdwYWN0JyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGVjcmVlJyxcbiAgICAgICAgbGFiZWw6ICdJbXBvc2UgU3RyaWN0IFVyYmFuIFJhdGlvbiBDYXJkcycsXG4gICAgICAgIGRldGFpbDogJ0NvbnNlcnZlIHRyZWFzdXJ5LCB0aG91Z2ggbG9uZyBicmVhZGxpbmVzIHRlc3QgcHVibGljIHBhdGllbmNlLicsXG4gICAgICAgIGRlbHRhOiB7IGNpdmljVHJ1c3Q6IC0xMyB9LFxuICAgICAgICBzZng6ICdzdGFtcCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgMTk1OToge1xuICAgIGlkOiAnY3Jpc2lzX2dyaWQnLFxuICAgIHllYXI6IDE5NTksXG4gICAga2luZDogJ2NyaXNpcycsXG4gICAga2lja2VyOiAnMTk1OSBcdTAwQjcgRG9tZXN0aWMgQ3Jpc2lzJyxcbiAgICB0aXRsZTogJ0luZHVzdHJpYWwgUG93ZXIgR3JpZCBTdHJhaW4nLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0dyb3dpbmcgZG9tZXN0aWMgd29ya3Nob3BzIGFuZCBuaWdodCBzY2hvb2xzIGFyZSBvdXRwYWNpbmcgY29sb25pYWwtZXJhIGdlbmVyYXRvcnMsIGNhdXNpbmcgcm9sbGluZyBldmVuaW5nIGJsYWNrb3V0cy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb21taXR0ZWUnLFxuICAgICAgICBsYWJlbDogJ0Z1bmQgTXVuaWNpcGFsIE1pY3JvLUh5ZHJvIENvLW9wcycsXG4gICAgICAgIGRldGFpbDogJ1BhaXIgbG9jYWwgZW5naW5lZXJzIHdpdGggZGlzdHJpY3QgY291bmNpbHMgdG8gZXhwYW5kIGNvbW11bml0eSBwb3dlci4nLFxuICAgICAgICBjb3N0VHJlYXN1cnk6IDE4LFxuICAgICAgICBzeW5lcmd5UGlsbGFyOiAnaW5kdXN0cnknLFxuICAgICAgICBkZWx0YTogeyBjaXZpY1RydXN0OiA4LCB0cmFkZVJlc2lsaWVuY2U6IDgsIHNvdmVyZWlnbnR5OiA0IH0sXG4gICAgICAgIHNmeDogJ2J1aWxkJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGVjcmVlJyxcbiAgICAgICAgbGFiZWw6ICdDdXJ0YWlsIFJlc2lkZW50aWFsIEV2ZW5pbmcgUG93ZXInLFxuICAgICAgICBkZXRhaWw6ICdLZWVwIGZhY3RvcmllcyBydW5uaW5nIGNoZWFwbHksIGJ1dCBmcnVzdHJhdGUgaG91c2Vob2xkcyBhbmQgc2Nob29scy4nLFxuICAgICAgICBkZWx0YTogeyBjaXZpY1RydXN0OiAtMTEgfSxcbiAgICAgICAgc2Z4OiAnc3RhbXAnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIDE5NjA6IHtcbiAgICBpZDogJ2FpZF93ZXN0ZXJuX2FncmknLFxuICAgIHllYXI6IDE5NjAsXG4gICAga2luZDogJ3N1cGVycG93ZXInLFxuICAgIGtpY2tlcjogJzE5NjAgXHUwMEI3IFN1cGVycG93ZXIgVGVsZWdyYW0nLFxuICAgIHRpdGxlOiAnV2VzdGVybiBTdXJwbHVzIEZvb2QgJiBDcmVkaXQgUGFja2FnZScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnVGhlIFllYXIgb2YgQWZyaWNhIGJyaW5ncyBoZWlnaHRlbmVkIENvbGQgV2FyIGNvbXBldGl0aW9uLiBXZXN0ZXJuIGRlbGVnYXRlcyBvZmZlciBnZW5lcm91cyBncmFpbiBjcmVkaXRzXHUyMDE0aWYgeW91IGVuZG9yc2UgdGhlaXIgcmVnaW9uYWwgc2VjdXJpdHkgcGFjdC4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkZWNsaW5lJyxcbiAgICAgICAgbGFiZWw6ICdEZWNsaW5lIFNlY3VyaXR5IFBhY3QgXHUyMDE0IFN0YXkgTm9uLUFsaWduZWQnLFxuICAgICAgICBkZXRhaWw6ICdTdGFuZCB3aXRoIG5ld2x5IGluZGVwZW5kZW50IEFmcmljYW4gcmVwdWJsaWNzIGluIGZ1bGwgbmV1dHJhbGl0eS4nLFxuICAgICAgICBkZWx0YTogeyBzb3ZlcmVpZ250eTogMTAsIGNpdmljVHJ1c3Q6IDUsIG5vbkFsaWduZWRQb2ludHM6IDIgfSxcbiAgICAgICAgc2Z4OiAnZGVjbGluZScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2FjY2VwdCcsXG4gICAgICAgIGxhYmVsOiAnQWNjZXB0IENyZWRpdCBQYWNrYWdlIChTdHJpbmdzIEF0dGFjaGVkKScsXG4gICAgICAgIGRldGFpbDogJ0ZpbGxzIHRoZSB0cmVhc3VyeSBxdWlja2x5LCBidXQgdW5kZXJjdXRzIE5vbi1BbGlnbmVkIE1vdmVtZW50IHN0YW5kaW5nLicsXG4gICAgICAgIGRlbHRhOiB7IHRyZWFzdXJ5OiAzOCwgY2l2aWNUcnVzdDogMiwgc292ZXJlaWdudHk6IC0yMCB9LFxuICAgICAgICBzZng6ICdzdGFtcCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgMTk2MToge1xuICAgIGlkOiAnY3Jpc2lzX2JlbGdyYWRlJyxcbiAgICB5ZWFyOiAxOTYxLFxuICAgIGtpbmQ6ICdzdW1taXQnLFxuICAgIGtpY2tlcjogJzE5NjEgXHUwMEI3IE5vbi1BbGlnbmVkIE1vdmVtZW50JyxcbiAgICB0aXRsZTogJ0ZvdW5kaW5nIG9mIHRoZSBOb24tQWxpZ25lZCBNb3ZlbWVudCcsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnU2l4IHllYXJzIGFmdGVyIEJhbmR1bmcsIG5vbi1hbGlnbmVkIHN0YXRlcyBjb252ZW5lIHRvIGZvcm1hbGl6ZSBhIHBlcm1hbmVudCBtb3ZlbWVudCBmb3IgcGVhY2VmdWwgY29leGlzdGVuY2UgYW5kIGVjb25vbWljIHNlbGYtZGV0ZXJtaW5hdGlvbi4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmb3VuZGluZ19wbGVkZ2UnLFxuICAgICAgICBsYWJlbDogJ0NvLVNpZ24gdGhlIE5vbi1BbGlnbmVkIENoYXJ0ZXInLFxuICAgICAgICBkZXRhaWw6ICdDb21taXQgZGlwbG9tYXRpYyByZXNvdXJjZXMgdG8gcGVybWFuZW50IEFmcm8tQXNpYW4gY29vcmRpbmF0aW9uLicsXG4gICAgICAgIGNvc3RUcmVhc3VyeTogMTIsXG4gICAgICAgIGRlbHRhOiB7IHNvdmVyZWlnbnR5OiAxMiwgY2l2aWNUcnVzdDogOCwgdHJhZGVSZXNpbGllbmNlOiA4LCBub25BbGlnbmVkUG9pbnRzOiAzIH0sXG4gICAgICAgIHNmeDogJ3NlYWwnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvYnNlcnZlcl9zZWF0JyxcbiAgICAgICAgbGFiZWw6ICdBdHRlbmQgYXMgQ2FyZWZ1bCBPYnNlcnZlcicsXG4gICAgICAgIGRldGFpbDogJ01haW50YWluIG1vZGVzdCByZXByZXNlbnRhdGlvbiB3aXRob3V0IGV4dHJhIGZpc2NhbCBvdXRsYXkuJyxcbiAgICAgICAgZGVsdGE6IHsgc292ZXJlaWdudHk6IDUsIGNpdmljVHJ1c3Q6IDMsIG5vbkFsaWduZWRQb2ludHM6IDEgfSxcbiAgICAgICAgc2Z4OiAncGFjdCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgMTk2Mjoge1xuICAgIGlkOiAnY3Jpc2lzX3N0YWZmaW5nJyxcbiAgICB5ZWFyOiAxOTYyLFxuICAgIGtpbmQ6ICdjcmlzaXMnLFxuICAgIGtpY2tlcjogJzE5NjIgXHUwMEI3IERvbWVzdGljIENyaXNpcycsXG4gICAgdGl0bGU6ICdUZWFjaGVyICYgUnVyYWwgTWVkaWMgU3RhZmZpbmcgR2FwJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdSYXBpZCBleHBhbnNpb24gb2YgcHVibGljIHNlcnZpY2VzIGhhcyBvdXRzdHJpcHBlZCB0cmFpbmVkIHN0YWZmIGluIHJlbW90ZSBwcm92aW5jZXMuIENvbW11bml0aWVzIGNhbGwgZm9yIGEgbmF0aW9uYWwgY2l2aWMgZmVsbG93c2hpcC4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb21taXR0ZWUnLFxuICAgICAgICBsYWJlbDogJ0VzdGFibGlzaCBDaXZpYyBTZXJ2aWNlIFRyYWluaW5nIEJvYXJkcycsXG4gICAgICAgIGRldGFpbDogJ1RyYWluIGxvY2FsIGdyYWR1YXRlcyBhcyBjb21tdW5pdHkgdGVhY2hlcnMgYW5kIG1vYmlsZSBjbGluaWMgbnVyc2VzLicsXG4gICAgICAgIGNvc3RUcmVhc3VyeTogMTgsXG4gICAgICAgIHN5bmVyZ3lQaWxsYXI6ICdzY2hvb2xzJyxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogMTIsIHNvdmVyZWlnbnR5OiA0IH0sXG4gICAgICAgIHNmeDogJ3NlYWwnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyZWdpb25hbCcsXG4gICAgICAgIGxhYmVsOiAnTGF1bmNoIEJhbmR1bmcgVGVjaG5pY2FsIEV4Y2hhbmdlJyxcbiAgICAgICAgZGV0YWlsOiAnU3dhcCBlZHVjYXRvcnMgYW5kIHBoeXNpY2lhbnMgd2l0aCB5b3VyIFNvbGlkYXJpdHkgUGFjdCBwYXJ0bmVycy4nLFxuICAgICAgICBtaW5QYWN0czogMyxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogMTAsIHRyYWRlUmVzaWxpZW5jZTogNiwgc292ZXJlaWdudHk6IDUgfSxcbiAgICAgICAgc2Z4OiAncGFjdCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RlY3JlZScsXG4gICAgICAgIGxhYmVsOiAnQ29uc29saWRhdGUgRGlzdGFudCBSdXJhbCBQb3N0cycsXG4gICAgICAgIGRldGFpbDogJ1NhdmUgZnVuZHMgYnkgY2xvc2luZyBzbWFsbGVyIHByb3ZpbmNpYWwgc3RhdGlvbnMuJyxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogLTEyIH0sXG4gICAgICAgIHNmeDogJ3N0YW1wJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICAxOTYzOiB7XG4gICAgaWQ6ICdhaWRfZWFzdGVybl90ZWxlY29tJyxcbiAgICB5ZWFyOiAxOTYzLFxuICAgIGtpbmQ6ICdzdXBlcnBvd2VyJyxcbiAgICBraWNrZXI6ICcxOTYzIFx1MDBCNyBTdXBlcnBvd2VyIFRlbGVncmFtJyxcbiAgICB0aXRsZTogJ0Jsb2MgVGVsZWNvbW11bmljYXRpb25zICYgQnJvYWRjYXN0IERlYWwnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1N1cGVycG93ZXIgbmVnb3RpYXRvcnMgb2ZmZXIgYSBuYXRpb253aWRlIHJhZGlvIGFuZCB0ZWxlZ3JhcGggYmFja2JvbmVcdTIwMTRyZXF1aXJpbmcgam9pbnQgZWRpdG9yaWFsIG92ZXJzaWdodCBvZiBpbnRlcm5hdGlvbmFsIG5ld3MgcmVsYXlzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2RlY2xpbmUnLFxuICAgICAgICBsYWJlbDogJ0RlY2xpbmUgRWRpdG9yaWFsIFN0cmluZ3MnLFxuICAgICAgICBkZXRhaWw6ICdQcm90ZWN0IGFuIGluZGVwZW5kZW50IG5hdGlvbmFsIHByZXNzIGFuZCBub24tYWxpZ25lZCBicm9hZGNhc3Qgdm9pY2UuJyxcbiAgICAgICAgZGVsdGE6IHsgc292ZXJlaWdudHk6IDEwLCBjaXZpY1RydXN0OiA2LCBub25BbGlnbmVkUG9pbnRzOiAyIH0sXG4gICAgICAgIHNmeDogJ2RlY2xpbmUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhY2NlcHQnLFxuICAgICAgICBsYWJlbDogJ0FjY2VwdCBCcm9hZGNhc3QgRGVhbCAoU3RyaW5ncyBBdHRhY2hlZCknLFxuICAgICAgICBkZXRhaWw6ICdHYWluIGltbWVkaWF0ZSBmdW5kcyBhbmQgdHJhZGUgcmVhY2gsIGJ1dCBsb3NlIHNvdmVyZWlnbiBhdXRvbm9teS4nLFxuICAgICAgICBkZWx0YTogeyB0cmVhc3VyeTogMzYsIHRyYWRlUmVzaWxpZW5jZTogOCwgc292ZXJlaWdudHk6IC0yMSwgY2l2aWNUcnVzdDogLTUgfSxcbiAgICAgICAgc2Z4OiAnc3RhbXAnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIDE5NjQ6IHtcbiAgICBpZDogJ2NyaXNpc19yZWZlcmVuZHVtJyxcbiAgICB5ZWFyOiAxOTY0LFxuICAgIGtpbmQ6ICdjcmlzaXMnLFxuICAgIGtpY2tlcjogJzE5NjQgXHUwMEI3IERvbWVzdGljIE1pbGVzdG9uZScsXG4gICAgdGl0bGU6ICdEZWNhZGUgQ29uc3RpdHV0aW9uYWwgUmV2aWV3JyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdPbiB0aGUgZXZlIG9mIEJhbmR1bmdcdTIwMTlzIHRlbnRoIGFubml2ZXJzYXJ5LCBjaXRpemVucyByZXZpZXcgeW91ciBuYXRpb25cdTIwMTlzIGRlbW9jcmF0aWMgaW5zdGl0dXRpb25zLCBsb2NhbCBjb29wZXJhdGl2ZXMsIGFuZCBzZWxmLXJlbGlhbmNlIGNoYXJ0ZXIuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29tbWl0dGVlJyxcbiAgICAgICAgbGFiZWw6ICdIb3N0IE9wZW4gQ2l2aWMgQXNzZW1ibHkgJiBBdWRpdCcsXG4gICAgICAgIGRldGFpbDogJ0ludml0ZSBsb2NhbCBjb21taXR0ZWVzIHRvIHJhdGlmeSBsb25nLXRlcm0gcHJvdGVjdGlvbnMgZm9yIHNjaG9vbHMgYW5kIGNsaW5pY3MuJyxcbiAgICAgICAgY29zdFRyZWFzdXJ5OiAxNixcbiAgICAgICAgc3luZXJneVBpbGxhcjogJ2NsaW5pY3MnLFxuICAgICAgICBkZWx0YTogeyBjaXZpY1RydXN0OiAxMiwgc292ZXJlaWdudHk6IDYgfSxcbiAgICAgICAgc2Z4OiAnc2VhbCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RlY3JlZScsXG4gICAgICAgIGxhYmVsOiAnUG9zdHBvbmUgUmV2aWV3IFVudGlsIEFmdGVyIDE5NjUnLFxuICAgICAgICBkZXRhaWw6ICdLZWVwIHRoZSB0cmVhc3VyeSBmdWxsLCB0aG91Z2ggY2l2aWMgcmVmb3JtZXJzIGV4cHJlc3MgZGlzYXBwb2ludG1lbnQuJyxcbiAgICAgICAgZGVsdGE6IHsgY2l2aWNUcnVzdDogLTksIHNvdmVyZWlnbnR5OiAtMiB9LFxuICAgICAgICBzZng6ICdzdGFtcCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG59O1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBjcmVhdGVJbml0aWFsUGFydG5lcnMsXG4gIEhJU1RPUklDQUxfRVZFTlRTLFxuICBQSUxMQVJfQ09ORklHLFxufSBmcm9tICcuLi9kYXRhL2NvbnRlbnQnO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8vc2Z4JztcbmltcG9ydCB0eXBlIHtcbiAgRXZlbnRDaG9pY2UsXG4gIEdhbWVTdGF0ZSxcbiAgTWFwRWZmZWN0UGF5bG9hZCxcbiAgTmF0aW9uUGFydG5lcixcbiAgUGlsbGFyS2V5LFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBTdG9yZUV2ZW50cyB7XG4gIGNoYW5nZTogKHN0YXRlOiBHYW1lU3RhdGUpID0+IHZvaWQ7XG4gIGVmZmVjdDogKHBheWxvYWQ6IE1hcEVmZmVjdFBheWxvYWQpID0+IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wKHY6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KG1pbiwgTWF0aC5taW4obWF4LCB2KSk7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lU3RvcmUgZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U3RvcmVFdmVudHM+IHtcbiAgcHVibGljIHN0YXRlOiBHYW1lU3RhdGU7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5idWlsZEluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRJbml0aWFsU3RhdGUoc2NyZWVuOiBHYW1lU3RhdGVbJ3NjcmVlbiddKTogR2FtZVN0YXRlIHtcbiAgICBjb25zdCBiYXNlOiBHYW1lU3RhdGUgPSB7XG4gICAgICBzY3JlZW4sXG4gICAgICB5ZWFyOiAxOTQ3LFxuICAgICAgc3RhcnRZZWFyOiAxOTQ3LFxuICAgICAgdGFyZ2V0WWVhcjogMTk2NSxcbiAgICAgIHNvdmVyZWlnbnR5OiA3MixcbiAgICAgIGNpdmljVHJ1c3Q6IDY0LFxuICAgICAgdHJlYXN1cnk6IDQ4LFxuICAgICAgdHJhZGVSZXNpbGllbmNlOiAyMCxcbiAgICAgIHNjaG9vbHM6IDEsXG4gICAgICBjbGluaWNzOiAxLFxuICAgICAgaW5kdXN0cnk6IDEsXG4gICAgICBhY3Rpb25zTGVmdDogMixcbiAgICAgIG1heEFjdGlvbnM6IDIsXG4gICAgICBub25BbGlnbmVkUG9pbnRzOiAwLFxuICAgICAgb2ZmZXJzRGVjbGluZWQ6IDAsXG4gICAgICBvZmZlcnNBY2NlcHRlZDogMCxcbiAgICAgIGNyaXNlc1Jlc29sdmVkOiAwLFxuICAgICAgcGFydG5lcnM6IGNyZWF0ZUluaXRpYWxQYXJ0bmVycygpLFxuICAgICAgc2VsZWN0ZWRQYXJ0bmVySWQ6IG51bGwsXG4gICAgICBhY3RpdmVFdmVudDogbnVsbCxcbiAgICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgICAgZW5kUmVhc29uOiAnJyxcbiAgICAgIGxhc3RUaWNrZXI6XG4gICAgICAgICcxOTQ3OiBJbmRlcGVuZGVuY2UgZGVjbGFyZWQuIFRhcCBhIG5hdGlvbiBvbiB0aGUgQmFuZHVuZyBUYWJsZSBvciBpbnZlc3QgaW4gZG9tZXN0aWMgcGlsbGFycy4nLFxuICAgICAgc2NvcmU6IDAsXG4gICAgfTtcbiAgICBiYXNlLnNjb3JlID0gdGhpcy5jb21wdXRlU2NvcmUoYmFzZSk7XG4gICAgcmV0dXJuIGJhc2U7XG4gIH1cblxuICBwdWJsaWMgY29tcHV0ZVNjb3JlKHM6IEdhbWVTdGF0ZSA9IHRoaXMuc3RhdGUpOiBudW1iZXIge1xuICAgIGNvbnN0IHBhY3RQb2ludHMgPSBzLnBhcnRuZXJzLnJlZHVjZSgoYWNjLCBwKSA9PiBhY2MgKyBwLnRpZXIgKiA2MCwgMCk7XG4gICAgY29uc3QgcGlsbGFyUG9pbnRzID0gKHMuc2Nob29scyArIHMuY2xpbmljcyArIHMuaW5kdXN0cnkgLSAzKSAqIDM1O1xuICAgIGNvbnN0IHByb2dyZXNzUG9pbnRzID0gKHMueWVhciAtIHMuc3RhcnRZZWFyKSAqIDI1O1xuICAgIHJldHVybiBNYXRoLm1heChcbiAgICAgIDAsXG4gICAgICBNYXRoLnJvdW5kKFxuICAgICAgICBzLnNvdmVyZWlnbnR5ICogNSArXG4gICAgICAgICAgcy5jaXZpY1RydXN0ICogNSArXG4gICAgICAgICAgcy50cmFkZVJlc2lsaWVuY2UgKiAzICtcbiAgICAgICAgICBwYWN0UG9pbnRzICtcbiAgICAgICAgICBwaWxsYXJQb2ludHMgK1xuICAgICAgICAgIHMubm9uQWxpZ25lZFBvaW50cyAqIDQwICtcbiAgICAgICAgICBwcm9ncmVzc1BvaW50cyxcbiAgICAgICksXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQaWxsYXJDb3N0KHBpbGxhcjogUGlsbGFyS2V5KTogbnVtYmVyIHtcbiAgICBjb25zdCBjZmcgPSBQSUxMQVJfQ09ORklHW3BpbGxhcl07XG4gICAgY29uc3QgbHZsID0gdGhpcy5zdGF0ZVtwaWxsYXJdO1xuICAgIHJldHVybiBjZmcuYmFzZUNvc3QgKyAobHZsIC0gMSkgKiBjZmcuY29zdFN0ZXA7XG4gIH1cblxuICBwdWJsaWMgZ2V0WWVhcmx5SW5jb21lKCk6IG51bWJlciB7XG4gICAgY29uc3QgcGFjdEluY29tZSA9IHRoaXMuc3RhdGUucGFydG5lcnMucmVkdWNlKFxuICAgICAgKHN1bSwgcCkgPT4gc3VtICsgKHAudGllciA9PT0gMSA/IDQgOiBwLnRpZXIgPT09IDIgPyAxMCA6IDApLFxuICAgICAgMCxcbiAgICApO1xuICAgIGNvbnN0IHRyYWRlRGl2aWRlbmQgPSBNYXRoLmZsb29yKHRoaXMuc3RhdGUudHJhZGVSZXNpbGllbmNlIC8gMTUpICogMjtcbiAgICBjb25zdCBiYXNlVGF4ID0gMTAgKyB0aGlzLnN0YXRlLmluZHVzdHJ5ICogNyArIHBhY3RJbmNvbWUgKyB0cmFkZURpdmlkZW5kO1xuICAgIGNvbnN0IHVwa2VlcCA9IDQ7XG4gICAgcmV0dXJuIE1hdGgubWF4KDYsIGJhc2VUYXggLSB1cGtlZXApO1xuICB9XG5cbiAgcHVibGljIGdldEFjdGl2ZVBhY3RDb3VudCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLnN0YXRlLnBhcnRuZXJzLmZpbHRlcigocCkgPT4gcC50aWVyID49IDEpLmxlbmd0aDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRFZmZlY3RpdmVDaG9pY2VDb3N0KGNob2ljZTogRXZlbnRDaG9pY2UpOiBudW1iZXIge1xuICAgIGxldCBjb3N0ID0gY2hvaWNlLmNvc3RUcmVhc3VyeSA/PyAwO1xuICAgIGlmIChjb3N0ID4gMCAmJiBjaG9pY2Uuc3luZXJneVBpbGxhcikge1xuICAgICAgY29uc3QgbHZsID0gdGhpcy5zdGF0ZVtjaG9pY2Uuc3luZXJneVBpbGxhcl07XG4gICAgICBjb25zdCBkaXNjb3VudCA9IE1hdGgubWluKDYsIChsdmwgLSAxKSAqIDIpO1xuICAgICAgY29zdCA9IE1hdGgubWF4KDQsIGNvc3QgLSBkaXNjb3VudCk7XG4gICAgfVxuICAgIHJldHVybiBjb3N0O1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBnYW1lQXVkaW8ucGxheSgnc2VhbCcpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmJ1aWxkSW5pdGlhbFN0YXRlKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5lbWl0KCdlZmZlY3QnLCB7IGtpbmQ6ICd5ZWFyJywgbGFiZWw6ICcxOTQ3IFx1MDBCNyBTT1ZFUkVJR05UWScgfSk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RQYXJ0bmVyKHBhcnRuZXJJZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zZWxlY3RlZFBhcnRuZXJJZCA9PT0gcGFydG5lcklkKSB7XG4gICAgICB0aGlzLnN0YXRlLnNlbGVjdGVkUGFydG5lcklkID0gbnVsbDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5zZWxlY3RlZFBhcnRuZXJJZCA9IHBhcnRuZXJJZDtcbiAgICAgIGlmIChwYXJ0bmVySWQpIGdhbWVBdWRpby5wbGF5KCdzdGFtcCcpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGludmVzdFBpbGxhcihwaWxsYXI6IFBpbGxhcktleSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS5hY3Rpb25zTGVmdCA8PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY2ZnID0gUElMTEFSX0NPTkZJR1twaWxsYXJdO1xuICAgIGlmICh0aGlzLnN0YXRlW3BpbGxhcl0gPj0gY2ZnLm1heExldmVsKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0UGlsbGFyQ29zdChwaWxsYXIpO1xuICAgIGlmICh0aGlzLnN0YXRlLnRyZWFzdXJ5IDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBjb3N0O1xuICAgIHRoaXMuc3RhdGUuYWN0aW9uc0xlZnQgLT0gMTtcbiAgICB0aGlzLnN0YXRlW3BpbGxhcl0gKz0gMTtcblxuICAgIGxldCBsYWJlbCA9ICcnO1xuICAgIGlmIChwaWxsYXIgPT09ICdzY2hvb2xzJykge1xuICAgICAgdGhpcy5zdGF0ZS5jaXZpY1RydXN0ID0gY2xhbXAodGhpcy5zdGF0ZS5jaXZpY1RydXN0ICsgNiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUuc292ZXJlaWdudHkgPSBjbGFtcCh0aGlzLnN0YXRlLnNvdmVyZWlnbnR5ICsgMiwgMCwgMTAwKTtcbiAgICAgIGxhYmVsID0gJys2IFRydXN0IFx1MDBCNyBTY2hvb2xzIEx2LicgKyB0aGlzLnN0YXRlLnNjaG9vbHM7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RUaWNrZXIgPSBgRXhwYW5kZWQgJHtjZmcubmFtZX0gdG8gTHYuJHt0aGlzLnN0YXRlLnNjaG9vbHN9OiByaXNpbmcgbGl0ZXJhY3kgc3RyZW5ndGhlbnMgY2l2aWMgdHJ1c3QuYDtcbiAgICB9IGVsc2UgaWYgKHBpbGxhciA9PT0gJ2NsaW5pY3MnKSB7XG4gICAgICB0aGlzLnN0YXRlLmNpdmljVHJ1c3QgPSBjbGFtcCh0aGlzLnN0YXRlLmNpdmljVHJ1c3QgKyA3LCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSA9IGNsYW1wKHRoaXMuc3RhdGUuc292ZXJlaWdudHkgKyAyLCAwLCAxMDApO1xuICAgICAgbGFiZWwgPSAnKzcgVHJ1c3QgXHUwMEI3IENsaW5pY3MgTHYuJyArIHRoaXMuc3RhdGUuY2xpbmljcztcbiAgICAgIHRoaXMuc3RhdGUubGFzdFRpY2tlciA9IGBFeHBhbmRlZCAke2NmZy5uYW1lfSB0byBMdi4ke3RoaXMuc3RhdGUuY2xpbmljc306IHJ1cmFsIGNvbW11bml0aWVzIGdhaW4gY3Jpc2lzIHJlc2lsaWVuY2UuYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS50cmFkZVJlc2lsaWVuY2UgPSBjbGFtcCh0aGlzLnN0YXRlLnRyYWRlUmVzaWxpZW5jZSArIDUsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLnNvdmVyZWlnbnR5ID0gY2xhbXAodGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSArIDIsIDAsIDEwMCk7XG4gICAgICBsYWJlbCA9ICcrOC95ciBcdTAwQjcgSW5kdXN0cnkgTHYuJyArIHRoaXMuc3RhdGUuaW5kdXN0cnk7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RUaWNrZXIgPSBgRXhwYW5kZWQgJHtjZmcubmFtZX0gdG8gTHYuJHt0aGlzLnN0YXRlLmluZHVzdHJ5fTogZG9tZXN0aWMgbWFudWZhY3R1cmluZyBib29zdHMgc2VsZi1yZWxpYW5jZS5gO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc2NvcmUgPSB0aGlzLmNvbXB1dGVTY29yZSgpO1xuICAgIGdhbWVBdWRpby5wbGF5KCdidWlsZCcpO1xuICAgIHRoaXMuZW1pdCgnZWZmZWN0JywgeyBraW5kOiAnYnVpbGQnLCBsYWJlbCwgY29sb3I6ICcjMUE1RTYzJyB9KTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGZvcmdlUGFjdChwYXJ0bmVySWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS5hY3Rpb25zTGVmdCA8PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcGFydG5lciA9IHRoaXMuc3RhdGUucGFydG5lcnMuZmluZCgocCkgPT4gcC5pZCA9PT0gcGFydG5lcklkKTtcbiAgICBpZiAoIXBhcnRuZXIgfHwgcGFydG5lci50aWVyID49IDIpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGNvc3QgPSBwYXJ0bmVyLnRpZXIgPT09IDAgPyBwYXJ0bmVyLnRpZXIxQ29zdCA6IHBhcnRuZXIudGllcjJDb3N0O1xuICAgIGlmICh0aGlzLnN0YXRlLnRyZWFzdXJ5IDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBjb3N0O1xuICAgIHRoaXMuc3RhdGUuYWN0aW9uc0xlZnQgLT0gMTtcblxuICAgIGlmIChwYXJ0bmVyLnRpZXIgPT09IDApIHtcbiAgICAgIHBhcnRuZXIudGllciA9IDE7XG4gICAgICB0aGlzLnN0YXRlLnRyYWRlUmVzaWxpZW5jZSA9IGNsYW1wKHRoaXMuc3RhdGUudHJhZGVSZXNpbGllbmNlICsgMTAsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLmNpdmljVHJ1c3QgPSBjbGFtcCh0aGlzLnN0YXRlLmNpdmljVHJ1c3QgKyA1LCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSA9IGNsYW1wKHRoaXMuc3RhdGUuc292ZXJlaWdudHkgKyAzLCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5ub25BbGlnbmVkUG9pbnRzICs9IDE7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RUaWNrZXIgPSBgVHJhZGUgQWNjb3JkIHNlYWxlZCB3aXRoICR7cGFydG5lci5uYW1lfSEgKCsxMCBUcmFkZSBSZXNpbGllbmNlLCArMyUgU292ZXJlaWdudHkpYDtcbiAgICAgIHRoaXMuZW1pdCgnZWZmZWN0Jywge1xuICAgICAgICBraW5kOiAncGFjdCcsXG4gICAgICAgIHBhcnRuZXJJZDogcGFydG5lci5pZCxcbiAgICAgICAgbGFiZWw6ICcrMTAgVHJhZGUgXHUwMEI3IEFjY29yZCBTZWFsZWQnLFxuICAgICAgICBjb2xvcjogJyNFMkE4M0InLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHBhcnRuZXIudGllciA9IDI7XG4gICAgICB0aGlzLnN0YXRlLnRyYWRlUmVzaWxpZW5jZSA9IGNsYW1wKHRoaXMuc3RhdGUudHJhZGVSZXNpbGllbmNlICsgMTQsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLmNpdmljVHJ1c3QgPSBjbGFtcCh0aGlzLnN0YXRlLmNpdmljVHJ1c3QgKyA3LCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSA9IGNsYW1wKHRoaXMuc3RhdGUuc292ZXJlaWdudHkgKyA1LCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5ub25BbGlnbmVkUG9pbnRzICs9IDI7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RUaWNrZXIgPSBgQmFuZHVuZyBTb2xpZGFyaXR5IFBhY3QgcmF0aWZpZWQgd2l0aCAke3BhcnRuZXIubmFtZX0hICgrMTQgVHJhZGUsICs1JSBTb3ZlcmVpZ250eSlgO1xuICAgICAgdGhpcy5lbWl0KCdlZmZlY3QnLCB7XG4gICAgICAgIGtpbmQ6ICdwYWN0JyxcbiAgICAgICAgcGFydG5lcklkOiBwYXJ0bmVyLmlkLFxuICAgICAgICBsYWJlbDogJysxNCBUcmFkZSBcdTAwQjcgU29saWRhcml0eSBQYWN0JyxcbiAgICAgICAgY29sb3I6ICcjMUE1RTYzJyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc2NvcmUgPSB0aGlzLmNvbXB1dGVTY29yZSgpO1xuICAgIGdhbWVBdWRpby5wbGF5KCdwYWN0Jyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlWWVhcigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50KSByZXR1cm47XG5cbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkUGFydG5lcklkID0gbnVsbDtcblxuICAgIC8vIENvbGxlY3QgYW5udWFsIGluY29tZSBhbmQgYXBwbHkgcGFzc2l2ZSBkb21lc3RpYyAmIENvbGQgV2FyIGRyaWZ0XG4gICAgY29uc3QgaW5jb21lID0gdGhpcy5nZXRZZWFybHlJbmNvbWUoKTtcbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5ICs9IGluY29tZTtcblxuICAgIC8vIFBhc3NpdmUgY2l2aWMgdHJ1c3QgZnJvbSBTY2hvb2xzXG4gICAgY29uc3Qgc2Nob29sVHJ1c3QgPSBNYXRoLm1heCgwLCAodGhpcy5zdGF0ZS5zY2hvb2xzIC0gMSkgKiAyKTtcbiAgICBpZiAoc2Nob29sVHJ1c3QgPiAwKSB7XG4gICAgICB0aGlzLnN0YXRlLmNpdmljVHJ1c3QgPSBjbGFtcCh0aGlzLnN0YXRlLmNpdmljVHJ1c3QgKyBzY2hvb2xUcnVzdCwgMCwgMTAwKTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgQ29sZCBXYXIgZGlwbG9tYXRpYyBwcmVzc3VyZSAobWl0aWdhdGVkIGJ5IHN0cm9uZyByZWdpb25hbCBUcmFkZSBSZXNpbGllbmNlIC8gcGFjdHMpXG4gICAgY29uc3QgcGFjdENvdW50ID0gdGhpcy5nZXRBY3RpdmVQYWN0Q291bnQoKTtcbiAgICBjb25zdCBwcmVzc3VyZSA9IHRoaXMuc3RhdGUudHJhZGVSZXNpbGllbmNlID49IDU1IHx8IHBhY3RDb3VudCA+PSAzID8gMSA6IDM7XG4gICAgdGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSA9IGNsYW1wKHRoaXMuc3RhdGUuc292ZXJlaWdudHkgLSBwcmVzc3VyZSwgMCwgMTAwKTtcblxuICAgIHRoaXMuc3RhdGUueWVhciArPSAxO1xuICAgIHRoaXMuc3RhdGUuYWN0aW9uc0xlZnQgPSB0aGlzLnN0YXRlLm1heEFjdGlvbnM7XG5cbiAgICAvLyBDaGVjayBpbW1lZGlhdGUgZGVmZWF0IGZyb20gZHJpZnRcbiAgICBpZiAodGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENoZWNrIFZpY3RvcnkgYXQgMTk2NVxuICAgIGlmICh0aGlzLnN0YXRlLnllYXIgPj0gdGhpcy5zdGF0ZS50YXJnZXRZZWFyKSB7XG4gICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS5lbmRSZWFzb24gPVxuICAgICAgICAnWW91ciByZXB1YmxpYyByZWFjaGVkIDE5NjUgd2l0aCBpdHMgaW5kZXBlbmRlbmNlIGludGFjdCwgYW5jaG9yaW5nIHRoZSBOb24tQWxpZ25lZCBNb3ZlbWVudCBhY3Jvc3MgQXNpYSBhbmQgQWZyaWNhLic7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlID0gdGhpcy5jb21wdXRlU2NvcmUoKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCd2aWN0b3J5Jyk7XG4gICAgICB0aGlzLmVtaXQoJ2VmZmVjdCcsIHsga2luZDogJ3NlYWwnLCBsYWJlbDogJzE5NjUgXHUwMEI3IFNPVkVSRUlHTiBQQVRIIENPTVBMRVRFJyB9KTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVHJpZ2dlciBjdXJhdGVkIGhpc3RvcmljYWwgZXZlbnQgZm9yIHRoZSBuZXcgeWVhciBpZiBwcmVzZW50XG4gICAgY29uc3QgZXYgPSBISVNUT1JJQ0FMX0VWRU5UU1t0aGlzLnN0YXRlLnllYXJdID8/IG51bGw7XG4gICAgaWYgKGV2KSB7XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID0gZXY7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RUaWNrZXIgPSBgJHt0aGlzLnN0YXRlLnllYXJ9OiAke2V2LnRpdGxlfSBcdTIwMTQgZGlwbG9tYXRpYyBkZWNpc2lvbiByZXF1aXJlZC5gO1xuICAgICAgZ2FtZUF1ZGlvLnBsYXkoZXYua2luZCA9PT0gJ3N1bW1pdCcgPyAnc2VhbCcgOiAnY3Jpc2lzJyk7XG4gICAgICB0aGlzLmVtaXQoJ2VmZmVjdCcsIHtcbiAgICAgICAga2luZDogZXYua2luZCA9PT0gJ3N1bW1pdCcgPyAnc2VhbCcgOiAnY3Jpc2lzJyxcbiAgICAgICAgbGFiZWw6IGAke3RoaXMuc3RhdGUueWVhcn0gXHUwMEI3ICR7ZXYudGl0bGV9YCxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBnYW1lQXVkaW8ucGxheSgndHVybicpO1xuICAgICAgdGhpcy5zdGF0ZS5sYXN0VGlja2VyID0gYCR7dGhpcy5zdGF0ZS55ZWFyfTogKyR7aW5jb21lfSBUcmVhc3VyeSBjb2xsZWN0ZWQuIENvbGQgV2FyIHByZXNzdXJlIC0ke3ByZXNzdXJlfSUgU292ZXJlaWdudHkuYDtcbiAgICAgIHRoaXMuZW1pdCgnZWZmZWN0JywgeyBraW5kOiAneWVhcicsIGxhYmVsOiBgJHt0aGlzLnN0YXRlLnllYXJ9IFx1MDBCNyArJHtpbmNvbWV9IFRyZWFzdXJ5YCB9KTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLnNjb3JlID0gdGhpcy5jb21wdXRlU2NvcmUoKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHJlc29sdmVFdmVudENob2ljZShjaG9pY2VJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZXYgPSB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50O1xuICAgIGlmICghZXYgfHwgdGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNob2ljZSA9IGV2LmNob2ljZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gY2hvaWNlSWQpO1xuICAgIGlmICghY2hvaWNlKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBjb3N0ID0gdGhpcy5nZXRFZmZlY3RpdmVDaG9pY2VDb3N0KGNob2ljZSk7XG4gICAgaWYgKGNvc3QgPiB0aGlzLnN0YXRlLnRyZWFzdXJ5KSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKGNob2ljZS5taW5QYWN0cyAmJiB0aGlzLmdldEFjdGl2ZVBhY3RDb3VudCgpIDwgY2hvaWNlLm1pblBhY3RzKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5IC09IGNvc3Q7XG5cbiAgICAvLyBDbGluaWNzIHNvZnRlbiBuZWdhdGl2ZSBjaXZpYyB0cnVzdCBwZW5hbHRpZXMgZHVyaW5nIGNyaXNlc1xuICAgIGNvbnN0IGNsaW5pY01pdGlnYXRpb24gPSBNYXRoLm1pbig0LCBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmNsaW5pY3MgLSAxKSk7XG4gICAgY29uc3QgZCA9IGNob2ljZS5kZWx0YTtcblxuICAgIGxldCB0cnVzdERlbHRhID0gZC5jaXZpY1RydXN0ID8/IDA7XG4gICAgaWYgKHRydXN0RGVsdGEgPCAwICYmIGV2LmtpbmQgPT09ICdjcmlzaXMnKSB7XG4gICAgICB0cnVzdERlbHRhID0gTWF0aC5taW4oLTIsIHRydXN0RGVsdGEgKyBjbGluaWNNaXRpZ2F0aW9uKTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLnNvdmVyZWlnbnR5ID0gY2xhbXAodGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSArIChkLnNvdmVyZWlnbnR5ID8/IDApLCAwLCAxMDApO1xuICAgIHRoaXMuc3RhdGUuY2l2aWNUcnVzdCA9IGNsYW1wKHRoaXMuc3RhdGUuY2l2aWNUcnVzdCArIHRydXN0RGVsdGEsIDAsIDEwMCk7XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUudHJlYXN1cnkgKyAoZC50cmVhc3VyeSA/PyAwKSk7XG4gICAgdGhpcy5zdGF0ZS50cmFkZVJlc2lsaWVuY2UgPSBjbGFtcChcbiAgICAgIHRoaXMuc3RhdGUudHJhZGVSZXNpbGllbmNlICsgKGQudHJhZGVSZXNpbGllbmNlID8/IDApLFxuICAgICAgMCxcbiAgICAgIDEwMCxcbiAgICApO1xuICAgIGlmIChkLnNjaG9vbHMpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2Nob29scyA9IE1hdGgubWluKFBJTExBUl9DT05GSUcuc2Nob29scy5tYXhMZXZlbCwgdGhpcy5zdGF0ZS5zY2hvb2xzICsgZC5zY2hvb2xzKTtcbiAgICB9XG4gICAgaWYgKGQuY2xpbmljcykge1xuICAgICAgdGhpcy5zdGF0ZS5jbGluaWNzID0gTWF0aC5taW4oUElMTEFSX0NPTkZJRy5jbGluaWNzLm1heExldmVsLCB0aGlzLnN0YXRlLmNsaW5pY3MgKyBkLmNsaW5pY3MpO1xuICAgIH1cbiAgICBpZiAoZC5pbmR1c3RyeSkge1xuICAgICAgdGhpcy5zdGF0ZS5pbmR1c3RyeSA9IE1hdGgubWluKFxuICAgICAgICBQSUxMQVJfQ09ORklHLmluZHVzdHJ5Lm1heExldmVsLFxuICAgICAgICB0aGlzLnN0YXRlLmluZHVzdHJ5ICsgZC5pbmR1c3RyeSxcbiAgICAgICk7XG4gICAgfVxuICAgIGlmIChkLm5vbkFsaWduZWRQb2ludHMpIHtcbiAgICAgIHRoaXMuc3RhdGUubm9uQWxpZ25lZFBvaW50cyArPSBkLm5vbkFsaWduZWRQb2ludHM7XG4gICAgfVxuXG4gICAgaWYgKGV2LmtpbmQgPT09ICdzdXBlcnBvd2VyJykge1xuICAgICAgaWYgKGNob2ljZS5pZCA9PT0gJ2RlY2xpbmUnKSB0aGlzLnN0YXRlLm9mZmVyc0RlY2xpbmVkICs9IDE7XG4gICAgICBpZiAoY2hvaWNlLmlkID09PSAnYWNjZXB0JykgdGhpcy5zdGF0ZS5vZmZlcnNBY2NlcHRlZCArPSAxO1xuICAgIH0gZWxzZSBpZiAoZXYua2luZCA9PT0gJ2NyaXNpcycpIHtcbiAgICAgIHRoaXMuc3RhdGUuY3Jpc2VzUmVzb2x2ZWQgKz0gMTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLmxhc3RUaWNrZXIgPSBgJHtldi55ZWFyfTogJHtjaG9pY2UubGFiZWx9IFx1MjAxNCBkb3NzaWVyIHN0YW1wZWQgYW5kIGZpbGVkLmA7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9IHRoaXMuY29tcHV0ZVNjb3JlKCk7XG5cbiAgICBnYW1lQXVkaW8ucGxheShjaG9pY2Uuc2Z4KTtcbiAgICB0aGlzLmVtaXQoJ2VmZmVjdCcsIHtcbiAgICAgIGtpbmQ6IGNob2ljZS5zZnggPT09ICdwYWN0JyA/ICdwYWN0JyA6ICdzZWFsJyxcbiAgICAgIGxhYmVsOiBjaG9pY2UubGFiZWwsXG4gICAgfSk7XG5cbiAgICBpZiAodGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKSkge1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tFbmRDb25kaXRpb25zKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNvdmVyZWlnbnR5IDw9IDApIHtcbiAgICAgIHRoaXMuc3RhdGUuc292ZXJlaWdudHkgPSAwO1xuICAgICAgdGhpcy5zdGF0ZS52aWN0b3J5ID0gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID1cbiAgICAgICAgJ0NvbmRpdGlvbmFsIENvbGQgV2FyIHRyZWF0aWVzIGVyb2RlZCB5b3VyIG5hdGlvblx1MjAxOXMgaW5kZXBlbmRlbmNlIHVudGlsIGZvcmVpZ24gYmxvY3MgZGljdGF0ZWQgZG9tZXN0aWMgYW5kIGZvcmVpZ24gcG9saWN5Lic7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlID0gdGhpcy5jb21wdXRlU2NvcmUoKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCdnYW1lb3ZlcicpO1xuICAgICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnN0YXRlLmNpdmljVHJ1c3QgPD0gMCkge1xuICAgICAgdGhpcy5zdGF0ZS5jaXZpY1RydXN0ID0gMDtcbiAgICAgIHRoaXMuc3RhdGUudmljdG9yeSA9IGZhbHNlO1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCA9IG51bGw7XG4gICAgICB0aGlzLnN0YXRlLmVuZFJlYXNvbiA9XG4gICAgICAgICdVbnJlc29sdmVkIGRvbWVzdGljIGNyaXNlcyBhbmQgdW5kZXJmdW5kZWQgcHVibGljIHNlcnZpY2VzIGZyYWN0dXJlZCB0aGUgcG9zdC1pbmRlcGVuZGVuY2UgY29uc3RpdHV0aW9uYWwgY29hbGl0aW9uLic7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlID0gdGhpcy5jb21wdXRlU2NvcmUoKTtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCdnYW1lb3ZlcicpO1xuICAgICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQYXJ0bmVyKGlkOiBzdHJpbmcgfCBudWxsKTogTmF0aW9uUGFydG5lciB8IG51bGwge1xuICAgIGlmICghaWQpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB0aGlzLnN0YXRlLnBhcnRuZXJzLmZpbmQoKHApID0+IHAuaWQgPT09IGlkKSA/PyBudWxsO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lU3RvcmUgPSBuZXcgR2FtZVN0b3JlKCk7XG4iLCAiaW1wb3J0IHsgUElMTEFSX0NPTkZJRyB9IGZyb20gJy4uL2RhdGEvY29udGVudCc7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpby9zZngnO1xuaW1wb3J0IHsgZ2FtZVN0b3JlIH0gZnJvbSAnLi4vc3RhdGUvZ2FtZVN0b3JlJztcbmltcG9ydCB0eXBlIHsgRXZlbnRDaG9pY2UsIEdhbWVTdGF0ZSwgUGlsbGFyS2V5IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5mdW5jdGlvbiBlbDxUIGV4dGVuZHMgSFRNTEVsZW1lbnQ+KGlkOiBzdHJpbmcpOiBUIHtcbiAgY29uc3Qgbm9kZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKTtcbiAgaWYgKCFub2RlKSB0aHJvdyBuZXcgRXJyb3IoYE1pc3NpbmcgRE9NIGVsZW1lbnQgIyR7aWR9YCk7XG4gIHJldHVybiBub2RlIGFzIFQ7XG59XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBodWRUb3AgPSBlbDxIVE1MRWxlbWVudD4oJ2h1ZC10b3AnKTtcbiAgcHJpdmF0ZSBodWRCb3R0b20gPSBlbDxIVE1MRWxlbWVudD4oJ2h1ZC1ib3R0b20nKTtcbiAgcHJpdmF0ZSBzdGF0dXNCYW5uZXIgPSBlbDxIVE1MRWxlbWVudD4oJ3N0YXR1cy1iYW5uZXInKTtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBlbDxIVE1MRWxlbWVudD4oJ3RpdGxlLW92ZXJsYXknKTtcbiAgcHJpdmF0ZSBldmVudE92ZXJsYXkgPSBlbDxIVE1MRWxlbWVudD4oJ2V2ZW50LW92ZXJsYXknKTtcbiAgcHJpdmF0ZSBlbmRPdmVybGF5ID0gZWw8SFRNTEVsZW1lbnQ+KCdlbmQtb3ZlcmxheScpO1xuICBwcml2YXRlIG5hdGlvblBvcG92ZXIgPSBlbDxIVE1MRWxlbWVudD4oJ25hdGlvbi1wb3BvdmVyJyk7XG5cbiAgcHJpdmF0ZSBodWRZZWFyID0gZWw8SFRNTEVsZW1lbnQ+KCdodWQteWVhcicpO1xuICBwcml2YXRlIGh1ZFNvdiA9IGVsPEhUTUxFbGVtZW50PignaHVkLXNvdicpO1xuICBwcml2YXRlIGh1ZFRydXN0ID0gZWw8SFRNTEVsZW1lbnQ+KCdodWQtdHJ1c3QnKTtcbiAgcHJpdmF0ZSBodWRUcmVhc3VyeSA9IGVsPEhUTUxFbGVtZW50PignaHVkLXRyZWFzdXJ5Jyk7XG4gIHByaXZhdGUgaHVkSW5jb21lID0gZWw8SFRNTEVsZW1lbnQ+KCdodWQtaW5jb21lJyk7XG4gIHByaXZhdGUgaHVkVHJhZGUgPSBlbDxIVE1MRWxlbWVudD4oJ2h1ZC10cmFkZScpO1xuICBwcml2YXRlIGJhclNvdiA9IGVsPEhUTUxFbGVtZW50PignYmFyLXNvdicpO1xuICBwcml2YXRlIGJhclRydXN0ID0gZWw8SFRNTEVsZW1lbnQ+KCdiYXItdHJ1c3QnKTtcbiAgcHJpdmF0ZSBiYXJUcmFkZSA9IGVsPEhUTUxFbGVtZW50PignYmFyLXRyYWRlJyk7XG5cbiAgcHJpdmF0ZSBidG5NdXRlID0gZWw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tbXV0ZScpO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZWw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tc3RhcnQnKTtcbiAgcHJpdmF0ZSBidG5QbGF5QWdhaW4gPSBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1wbGF5LWFnYWluJyk7XG4gIHByaXZhdGUgYnRuTmV4dFllYXIgPSBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1uZXh0LXllYXInKTtcbiAgcHJpdmF0ZSBhcERvdHMgPSBlbDxIVE1MRWxlbWVudD4oJ2FwLWRvdHMnKTtcblxuICBwcml2YXRlIGJ0blNjaG9vbHMgPSBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1zY2hvb2xzJyk7XG4gIHByaXZhdGUgYnRuQ2xpbmljcyA9IGVsPEhUTUxCdXR0b25FbGVtZW50PignYnRuLWNsaW5pY3MnKTtcbiAgcHJpdmF0ZSBidG5JbmR1c3RyeSA9IGVsPEhUTUxCdXR0b25FbGVtZW50PignYnRuLWluZHVzdHJ5Jyk7XG4gIHByaXZhdGUgbHZsU2Nob29scyA9IGVsPEhUTUxFbGVtZW50PignbHZsLXNjaG9vbHMnKTtcbiAgcHJpdmF0ZSBsdmxDbGluaWNzID0gZWw8SFRNTEVsZW1lbnQ+KCdsdmwtY2xpbmljcycpO1xuICBwcml2YXRlIGx2bEluZHVzdHJ5ID0gZWw8SFRNTEVsZW1lbnQ+KCdsdmwtaW5kdXN0cnknKTtcbiAgcHJpdmF0ZSBtZXRhU2Nob29scyA9IGVsPEhUTUxFbGVtZW50PignbWV0YS1zY2hvb2xzJyk7XG4gIHByaXZhdGUgbWV0YUNsaW5pY3MgPSBlbDxIVE1MRWxlbWVudD4oJ21ldGEtY2xpbmljcycpO1xuICBwcml2YXRlIG1ldGFJbmR1c3RyeSA9IGVsPEhUTUxFbGVtZW50PignbWV0YS1pbmR1c3RyeScpO1xuXG4gIHByaXZhdGUgcG9wUmVnaW9uID0gZWw8SFRNTEVsZW1lbnQ+KCdwb3AtcmVnaW9uJyk7XG4gIHByaXZhdGUgcG9wTmFtZSA9IGVsPEhUTUxFbGVtZW50PigncG9wLW5hbWUnKTtcbiAgcHJpdmF0ZSBwb3BUaWVyID0gZWw8SFRNTEVsZW1lbnQ+KCdwb3AtdGllcicpO1xuICBwcml2YXRlIHBvcERlc2MgPSBlbDxIVE1MRWxlbWVudD4oJ3BvcC1kZXNjJyk7XG4gIHByaXZhdGUgcG9wQ2xvc2UgPSBlbDxIVE1MQnV0dG9uRWxlbWVudD4oJ3BvcC1jbG9zZScpO1xuICBwcml2YXRlIHBvcEFjdGlvbkJ0biA9IGVsPEhUTUxCdXR0b25FbGVtZW50PigncG9wLWFjdGlvbi1idG4nKTtcblxuICBwcml2YXRlIGV2ZW50QmFkZ2UgPSBlbDxIVE1MRWxlbWVudD4oJ2V2ZW50LWJhZGdlJyk7XG4gIHByaXZhdGUgZXZlbnRUaXRsZSA9IGVsPEhUTUxFbGVtZW50PignZXZlbnQtdGl0bGUnKTtcbiAgcHJpdmF0ZSBldmVudERlc2MgPSBlbDxIVE1MRWxlbWVudD4oJ2V2ZW50LWRlc2MnKTtcbiAgcHJpdmF0ZSBldmVudENob2ljZXMgPSBlbDxIVE1MRWxlbWVudD4oJ2V2ZW50LWNob2ljZXMnKTtcblxuICBwcml2YXRlIGVuZEtpY2tlciA9IGVsPEhUTUxFbGVtZW50PignZW5kLWtpY2tlcicpO1xuICBwcml2YXRlIGVuZFRpdGxlID0gZWw8SFRNTEVsZW1lbnQ+KCdlbmQtdGl0bGUnKTtcbiAgcHJpdmF0ZSBlbmREZXNjID0gZWw8SFRNTEVsZW1lbnQ+KCdlbmQtZGVzYycpO1xuICBwcml2YXRlIGVuZFN1bW1hcnkgPSBlbDxIVE1MRWxlbWVudD4oJ2VuZC1zdW1tYXJ5Jyk7XG4gIHByaXZhdGUgZW5kUmFua05vdGUgPSBlbDxIVE1MRWxlbWVudD4oJ2VuZC1yYW5rLW5vdGUnKTtcbiAgcHJpdmF0ZSB0aXRsZUhpbnQgPSBlbDxIVE1MRWxlbWVudD4oJ3RpdGxlLWhpbnQnKTtcblxuICBwcml2YXRlIGxhc3RFdmVudElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnVwZGF0ZURldmljZUNvcHkoKTtcbiAgICBnYW1lU3RvcmUub24oJ2NoYW5nZScsIChzdGF0ZSkgPT4gdGhpcy5yZW5kZXIoc3RhdGUpKTtcbiAgICB0aGlzLnJlbmRlcihnYW1lU3RvcmUuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVEZXZpY2VDb3B5KCk6IHZvaWQge1xuICAgIGNvbnN0IGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgIHRoaXMudGl0bGVIaW50LnRleHRDb250ZW50ID0gaXNDb2Fyc2VcbiAgICAgID8gJ1RhcCBuYXRpb25zICYgZG9zc2llcnMgdG8gcGxheSdcbiAgICAgIDogJ0NsaWNrIG5hdGlvbnMgb24gdGhlIHRhYmxlICYgZG9zc2llcnMgdG8gcGxheSc7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGdhbWVTdG9yZS5zdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGxheUFnYWluLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZVN0b3JlLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSBnYW1lQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTVVURScgOiAnU0ZYJztcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU2Nob29scy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGdhbWVTdG9yZS5pbnZlc3RQaWxsYXIoJ3NjaG9vbHMnKSk7XG4gICAgdGhpcy5idG5DbGluaWNzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gZ2FtZVN0b3JlLmludmVzdFBpbGxhcignY2xpbmljcycpKTtcbiAgICB0aGlzLmJ0bkluZHVzdHJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gZ2FtZVN0b3JlLmludmVzdFBpbGxhcignaW5kdXN0cnknKSk7XG5cbiAgICB0aGlzLmJ0bk5leHRZZWFyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gZ2FtZVN0b3JlLmFkdmFuY2VZZWFyKCkpO1xuXG4gICAgdGhpcy5wb3BDbG9zZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGdhbWVTdG9yZS5zZWxlY3RQYXJ0bmVyKG51bGwpKTtcbiAgICB0aGlzLnBvcEFjdGlvbkJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IGlkID0gZ2FtZVN0b3JlLnN0YXRlLnNlbGVjdGVkUGFydG5lcklkO1xuICAgICAgaWYgKGlkKSBnYW1lU3RvcmUuZm9yZ2VQYWN0KGlkKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBwbGF5ZXJzXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKGdhbWVTdG9yZS5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgZ2FtZVN0b3JlLnN0YXJ0R2FtZSgpO1xuICAgICAgfSBlbHNlIGlmIChcbiAgICAgICAgZ2FtZVN0b3JlLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICAgICFnYW1lU3RvcmUuc3RhdGUuYWN0aXZlRXZlbnQgJiZcbiAgICAgICAgZS5rZXkgPT09ICdFbnRlcidcbiAgICAgICkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGdhbWVTdG9yZS5hZHZhbmNlWWVhcigpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScgJiYgZ2FtZVN0b3JlLnN0YXRlLnNlbGVjdGVkUGFydG5lcklkKSB7XG4gICAgICAgIGdhbWVTdG9yZS5zZWxlY3RQYXJ0bmVyKG51bGwpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcihzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgaXNUaXRsZSA9IHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBjb25zdCBpc0VuZCA9IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcbiAgICB0aGlzLnN0YXR1c0Jhbm5lci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcbiAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzRW5kKTtcblxuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IGdhbWVBdWRpby5pc011dGVkKCkgPyAnTVVURScgOiAnU0ZYJztcblxuICAgIC8vIFRvcCBzdGF0c1xuICAgIHRoaXMuaHVkWWVhci50ZXh0Q29udGVudCA9IGAke3N0YXRlLnllYXJ9YDtcbiAgICB0aGlzLmh1ZFNvdi50ZXh0Q29udGVudCA9IGAke3N0YXRlLnNvdmVyZWlnbnR5fSVgO1xuICAgIHRoaXMuaHVkVHJ1c3QudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5jaXZpY1RydXN0fSVgO1xuICAgIHRoaXMuaHVkVHJlYXN1cnkudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS50cmVhc3VyeX1gO1xuICAgIHRoaXMuaHVkSW5jb21lLnRleHRDb250ZW50ID0gYCske2dhbWVTdG9yZS5nZXRZZWFybHlJbmNvbWUoKX0veXJgO1xuICAgIHRoaXMuaHVkVHJhZGUudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS50cmFkZVJlc2lsaWVuY2V9YDtcblxuICAgIHRoaXMuYmFyU292LnN0eWxlLndpZHRoID0gYCR7c3RhdGUuc292ZXJlaWdudHl9JWA7XG4gICAgdGhpcy5iYXJTb3YuY2xhc3NMaXN0LnRvZ2dsZSgnZmlsbC1sb3cnLCBzdGF0ZS5zb3ZlcmVpZ250eSA8PSAyNSk7XG5cbiAgICB0aGlzLmJhclRydXN0LnN0eWxlLndpZHRoID0gYCR7c3RhdGUuY2l2aWNUcnVzdH0lYDtcbiAgICB0aGlzLmJhclRydXN0LmNsYXNzTGlzdC50b2dnbGUoJ2ZpbGwtbG93Jywgc3RhdGUuY2l2aWNUcnVzdCA8PSAyNSk7XG5cbiAgICB0aGlzLmJhclRyYWRlLnN0eWxlLndpZHRoID0gYCR7c3RhdGUudHJhZGVSZXNpbGllbmNlfSVgO1xuXG4gICAgdGhpcy5zdGF0dXNCYW5uZXIudGV4dENvbnRlbnQgPSBzdGF0ZS5sYXN0VGlja2VyO1xuXG4gICAgLy8gRG9tZXN0aWMgcGlsbGFyc1xuICAgIHRoaXMucmVuZGVyUGlsbGFyQnRuKCdzY2hvb2xzJywgdGhpcy5idG5TY2hvb2xzLCB0aGlzLmx2bFNjaG9vbHMsIHRoaXMubWV0YVNjaG9vbHMsIHN0YXRlKTtcbiAgICB0aGlzLnJlbmRlclBpbGxhckJ0bignY2xpbmljcycsIHRoaXMuYnRuQ2xpbmljcywgdGhpcy5sdmxDbGluaWNzLCB0aGlzLm1ldGFDbGluaWNzLCBzdGF0ZSk7XG4gICAgdGhpcy5yZW5kZXJQaWxsYXJCdG4oJ2luZHVzdHJ5JywgdGhpcy5idG5JbmR1c3RyeSwgdGhpcy5sdmxJbmR1c3RyeSwgdGhpcy5tZXRhSW5kdXN0cnksIHN0YXRlKTtcblxuICAgIC8vIEFQIGRvdHNcbiAgICB0aGlzLmFwRG90cy5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0YXRlLm1heEFjdGlvbnM7IGkrKykge1xuICAgICAgY29uc3QgZG90ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgZG90LmNsYXNzTmFtZSA9ICdhcC1kb3QnICsgKGkgPj0gc3RhdGUuYWN0aW9uc0xlZnQgPyAnIHNwZW50JyA6ICcnKTtcbiAgICAgIHRoaXMuYXBEb3RzLmFwcGVuZENoaWxkKGRvdCk7XG4gICAgfVxuXG4gICAgdGhpcy5idG5OZXh0WWVhci5kaXNhYmxlZCA9ICFpc1BsYXlpbmcgfHwgQm9vbGVhbihzdGF0ZS5hY3RpdmVFdmVudCk7XG4gICAgdGhpcy5idG5OZXh0WWVhci50ZXh0Q29udGVudCA9XG4gICAgICBzdGF0ZS55ZWFyICsgMSA+PSBzdGF0ZS50YXJnZXRZZWFyID8gJ1JlYWNoIDE5NjUgXHUyMTkyJyA6IGBBZHZhbmNlIHRvICR7c3RhdGUueWVhciArIDF9IFx1MjE5MmA7XG5cbiAgICAvLyBOYXRpb24gcG9wb3ZlclxuICAgIHRoaXMucmVuZGVyTmF0aW9uUG9wb3ZlcihzdGF0ZSk7XG5cbiAgICAvLyBFdmVudCBtb2RhbFxuICAgIHRoaXMucmVuZGVyRXZlbnRNb2RhbChzdGF0ZSk7XG5cbiAgICAvLyBWaWN0b3J5IC8gRGVmZWF0IG1vZGFsXG4gICAgaWYgKGlzRW5kKSB7XG4gICAgICB0aGlzLnJlbmRlckVuZE1vZGFsKHN0YXRlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclBpbGxhckJ0bihcbiAgICBrZXk6IFBpbGxhcktleSxcbiAgICBidG46IEhUTUxCdXR0b25FbGVtZW50LFxuICAgIGx2bEVsOiBIVE1MRWxlbWVudCxcbiAgICBtZXRhRWw6IEhUTUxFbGVtZW50LFxuICAgIHN0YXRlOiBHYW1lU3RhdGUsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IFBJTExBUl9DT05GSUdba2V5XTtcbiAgICBjb25zdCBsdmwgPSBzdGF0ZVtrZXldO1xuICAgIGNvbnN0IGNvc3QgPSBnYW1lU3RvcmUuZ2V0UGlsbGFyQ29zdChrZXkpO1xuICAgIGNvbnN0IG1heGVkID0gbHZsID49IGNmZy5tYXhMZXZlbDtcbiAgICBsdmxFbC50ZXh0Q29udGVudCA9IG1heGVkID8gJ01BWCcgOiBgTHYuJHtsdmx9YDtcbiAgICBtZXRhRWwudGV4dENvbnRlbnQgPSBtYXhlZCA/ICdGdWxseSBFc3RhYmxpc2hlZCcgOiBgJHtjb3N0fSBUciBcdTAwQjcgJHtjZmcuc3VtbWFyeX1gO1xuICAgIGJ0bi5kaXNhYmxlZCA9XG4gICAgICBtYXhlZCB8fFxuICAgICAgc3RhdGUuYWN0aW9uc0xlZnQgPD0gMCB8fFxuICAgICAgc3RhdGUudHJlYXN1cnkgPCBjb3N0IHx8XG4gICAgICBCb29sZWFuKHN0YXRlLmFjdGl2ZUV2ZW50KSB8fFxuICAgICAgc3RhdGUuc2NyZWVuICE9PSAncGxheWluZyc7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck5hdGlvblBvcG92ZXIoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IHBhcnRuZXIgPSBnYW1lU3RvcmUuZ2V0UGFydG5lcihzdGF0ZS5zZWxlY3RlZFBhcnRuZXJJZCk7XG4gICAgaWYgKCFwYXJ0bmVyIHx8IHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHN0YXRlLmFjdGl2ZUV2ZW50KSB7XG4gICAgICB0aGlzLm5hdGlvblBvcG92ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5uYXRpb25Qb3BvdmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMucG9wUmVnaW9uLnRleHRDb250ZW50ID0gcGFydG5lci5yZWdpb247XG4gICAgdGhpcy5wb3BOYW1lLnRleHRDb250ZW50ID0gcGFydG5lci5uYW1lO1xuICAgIHRoaXMucG9wRGVzYy50ZXh0Q29udGVudCA9IGAke3BhcnRuZXIuZmxhdm9yfSBTcGVjaWFsdHk6ICR7cGFydG5lci5zcGVjaWFsdHl9LmA7XG5cbiAgICBpZiAocGFydG5lci50aWVyID09PSAwKSB7XG4gICAgICB0aGlzLnBvcFRpZXIudGV4dENvbnRlbnQgPSAnT2JzZXJ2aW5nIERlbGVnYXRlJztcbiAgICAgIGNvbnN0IGNhbkFmZm9yZCA9IHN0YXRlLnRyZWFzdXJ5ID49IHBhcnRuZXIudGllcjFDb3N0ICYmIHN0YXRlLmFjdGlvbnNMZWZ0ID4gMDtcbiAgICAgIHRoaXMucG9wQWN0aW9uQnRuLmRpc2FibGVkID0gIWNhbkFmZm9yZDtcbiAgICAgIHRoaXMucG9wQWN0aW9uQnRuLnRleHRDb250ZW50ID0gYEZvcmdlIFRyYWRlIEFjY29yZCAoJHtwYXJ0bmVyLnRpZXIxQ29zdH0gVHIpYDtcbiAgICB9IGVsc2UgaWYgKHBhcnRuZXIudGllciA9PT0gMSkge1xuICAgICAgdGhpcy5wb3BUaWVyLnRleHRDb250ZW50ID0gJ1x1MjYwNSBUcmFkZSBBY2NvcmQgQWN0aXZlICgrNCBUci95ciknO1xuICAgICAgY29uc3QgY2FuQWZmb3JkID0gc3RhdGUudHJlYXN1cnkgPj0gcGFydG5lci50aWVyMkNvc3QgJiYgc3RhdGUuYWN0aW9uc0xlZnQgPiAwO1xuICAgICAgdGhpcy5wb3BBY3Rpb25CdG4uZGlzYWJsZWQgPSAhY2FuQWZmb3JkO1xuICAgICAgdGhpcy5wb3BBY3Rpb25CdG4udGV4dENvbnRlbnQgPSBgUmF0aWZ5IFNvbGlkYXJpdHkgUGFjdCAoJHtwYXJ0bmVyLnRpZXIyQ29zdH0gVHIpYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wb3BUaWVyLnRleHRDb250ZW50ID0gJ1x1MjYwNVx1MjYwNSBCYW5kdW5nIFNvbGlkYXJpdHkgUGFjdCAoKzEwIFRyL3lyKSc7XG4gICAgICB0aGlzLnBvcEFjdGlvbkJ0bi5kaXNhYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLnBvcEFjdGlvbkJ0bi50ZXh0Q29udGVudCA9ICdGdWxsIFNvbGlkYXJpdHkgQWNoaWV2ZWQnO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRXZlbnRNb2RhbChzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgZXYgPSBzdGF0ZS5hY3RpdmVFdmVudDtcbiAgICBpZiAoIWV2IHx8IHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmV2ZW50T3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMubGFzdEV2ZW50SWQgPSBudWxsO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZXZlbnRPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLmxhc3RFdmVudElkID09PSBldi5pZCkgcmV0dXJuO1xuICAgIHRoaXMubGFzdEV2ZW50SWQgPSBldi5pZDtcblxuICAgIHRoaXMuZXZlbnRCYWRnZS50ZXh0Q29udGVudCA9IGV2LmtpY2tlcjtcbiAgICB0aGlzLmV2ZW50QmFkZ2UuY2xhc3NOYW1lID1cbiAgICAgICdldmVudC1iYWRnZSAnICtcbiAgICAgIChldi5raW5kID09PSAnc3VwZXJwb3dlcidcbiAgICAgICAgPyAnYmFkZ2Utc3VwZXJwb3dlcidcbiAgICAgICAgOiBldi5raW5kID09PSAnc3VtbWl0J1xuICAgICAgICAgID8gJ2JhZGdlLXN1bW1pdCdcbiAgICAgICAgICA6ICdiYWRnZS1jcmlzaXMnKTtcblxuICAgIHRoaXMuZXZlbnRUaXRsZS50ZXh0Q29udGVudCA9IGV2LnRpdGxlO1xuICAgIHRoaXMuZXZlbnREZXNjLnRleHRDb250ZW50ID0gZXYuZGVzY3JpcHRpb247XG5cbiAgICB0aGlzLmV2ZW50Q2hvaWNlcy5pbm5lckhUTUwgPSAnJztcbiAgICBjb25zdCBwYWN0cyA9IGdhbWVTdG9yZS5nZXRBY3RpdmVQYWN0Q291bnQoKTtcblxuICAgIGZvciAoY29uc3QgY2hvaWNlIG9mIGV2LmNob2ljZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnY2hvaWNlLWJ0bic7XG5cbiAgICAgIGNvbnN0IGNvc3QgPSBnYW1lU3RvcmUuZ2V0RWZmZWN0aXZlQ2hvaWNlQ29zdChjaG9pY2UpO1xuICAgICAgY29uc3QgbmVlZHNQYWN0cyA9IGNob2ljZS5taW5QYWN0cyA/IHBhY3RzIDwgY2hvaWNlLm1pblBhY3RzIDogZmFsc2U7XG4gICAgICBjb25zdCBsYWNrc0Z1bmRzID0gY29zdCA+IHN0YXRlLnRyZWFzdXJ5O1xuICAgICAgYnRuLmRpc2FibGVkID0gbmVlZHNQYWN0cyB8fCBsYWNrc0Z1bmRzO1xuXG4gICAgICBjb25zdCBsYWJlbEVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBsYWJlbEVsLmNsYXNzTmFtZSA9ICdjaG9pY2UtbGFiZWwnO1xuICAgICAgbGFiZWxFbC50ZXh0Q29udGVudCA9IGNob2ljZS5sYWJlbDtcblxuICAgICAgY29uc3QgZGV0YWlsRWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGRldGFpbEVsLmNsYXNzTmFtZSA9ICdjaG9pY2UtZGV0YWlsJztcbiAgICAgIGRldGFpbEVsLnRleHRDb250ZW50ID0gbmVlZHNQYWN0c1xuICAgICAgICA/IGBSZXF1aXJlcyBhdCBsZWFzdCAke2Nob2ljZS5taW5QYWN0c30gYWN0aXZlIEJhbmR1bmcgUGFjdChzKS5gXG4gICAgICAgIDogY2hvaWNlLmRldGFpbDtcblxuICAgICAgY29uc3QgZWZmZWN0c0VsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBlZmZlY3RzRWwuY2xhc3NOYW1lID0gJ2Nob2ljZS1lZmZlY3RzJztcbiAgICAgIHRoaXMuYXBwZW5kRWZmZWN0UGlsbHMoZWZmZWN0c0VsLCBjaG9pY2UsIGNvc3QpO1xuXG4gICAgICBidG4uYXBwZW5kQ2hpbGQobGFiZWxFbCk7XG4gICAgICBidG4uYXBwZW5kQ2hpbGQoZGV0YWlsRWwpO1xuICAgICAgYnRuLmFwcGVuZENoaWxkKGVmZmVjdHNFbCk7XG5cbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgZ2FtZVN0b3JlLnJlc29sdmVFdmVudENob2ljZShjaG9pY2UuaWQpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuZXZlbnRDaG9pY2VzLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhcHBlbmRFZmZlY3RQaWxscyhjb250YWluZXI6IEhUTUxFbGVtZW50LCBjaG9pY2U6IEV2ZW50Q2hvaWNlLCBjb3N0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBhZGRQaWxsID0gKHRleHQ6IHN0cmluZywgY2xzOiAnZWZmLXBvcycgfCAnZWZmLW5lZycgfCAnZWZmLW5ldScpID0+IHtcbiAgICAgIGNvbnN0IHMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBzLmNsYXNzTmFtZSA9IGBlZmYtcGlsbCAke2Nsc31gO1xuICAgICAgcy50ZXh0Q29udGVudCA9IHRleHQ7XG4gICAgICBjb250YWluZXIuYXBwZW5kQ2hpbGQocyk7XG4gICAgfTtcblxuICAgIGlmIChjb3N0ID4gMCkge1xuICAgICAgYWRkUGlsbChgLSR7Y29zdH0gVHJlYXN1cnlgLCAnZWZmLW5ldScpO1xuICAgIH1cbiAgICBjb25zdCBkID0gY2hvaWNlLmRlbHRhO1xuICAgIGlmIChkLnRyZWFzdXJ5KSBhZGRQaWxsKGAke2QudHJlYXN1cnkgPiAwID8gJysnIDogJyd9JHtkLnRyZWFzdXJ5fSBUcmVhc3VyeWAsIGQudHJlYXN1cnkgPiAwID8gJ2VmZi1wb3MnIDogJ2VmZi1uZWcnKTtcbiAgICBpZiAoZC5zb3ZlcmVpZ250eSkgYWRkUGlsbChgJHtkLnNvdmVyZWlnbnR5ID4gMCA/ICcrJyA6ICcnfSR7ZC5zb3ZlcmVpZ250eX0lIFNvdmVyZWlnbnR5YCwgZC5zb3ZlcmVpZ250eSA+IDAgPyAnZWZmLXBvcycgOiAnZWZmLW5lZycpO1xuICAgIGlmIChkLmNpdmljVHJ1c3QpIGFkZFBpbGwoYCR7ZC5jaXZpY1RydXN0ID4gMCA/ICcrJyA6ICcnfSR7ZC5jaXZpY1RydXN0fSUgQ2l2aWMgVHJ1c3RgLCBkLmNpdmljVHJ1c3QgPiAwID8gJ2VmZi1wb3MnIDogJ2VmZi1uZWcnKTtcbiAgICBpZiAoZC50cmFkZVJlc2lsaWVuY2UpIGFkZFBpbGwoYCR7ZC50cmFkZVJlc2lsaWVuY2UgPiAwID8gJysnIDogJyd9JHtkLnRyYWRlUmVzaWxpZW5jZX0gVHJhZGVgLCBkLnRyYWRlUmVzaWxpZW5jZSA+IDAgPyAnZWZmLXBvcycgOiAnZWZmLW5lZycpO1xuICAgIGlmIChkLmluZHVzdHJ5KSBhZGRQaWxsKGArJHtkLmluZHVzdHJ5fSBJbmR1c3RyeSBMdmAsICdlZmYtcG9zJyk7XG4gICAgaWYgKGQuc2Nob29scykgYWRkUGlsbChgKyR7ZC5zY2hvb2xzfSBTY2hvb2xzIEx2YCwgJ2VmZi1wb3MnKTtcbiAgICBpZiAoZC5ub25BbGlnbmVkUG9pbnRzKSBhZGRQaWxsKGArJHtkLm5vbkFsaWduZWRQb2ludHN9IE5vbi1BbGlnbmVkYCwgJ2VmZi1wb3MnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IHBhY3RzID0gZ2FtZVN0b3JlLmdldEFjdGl2ZVBhY3RDb3VudCgpO1xuICAgIGlmIChzdGF0ZS52aWN0b3J5KSB7XG4gICAgICB0aGlzLmVuZEtpY2tlci50ZXh0Q29udGVudCA9ICcxOTY1IFx1MDBCNyBWaWN0b3J5ICYgRGlwbG9tYXRpYyBMZWdhY3knO1xuICAgICAgaWYgKHN0YXRlLnNvdmVyZWlnbnR5ID49IDc1ICYmIHN0YXRlLmNpdmljVHJ1c3QgPj0gNzUgJiYgcGFjdHMgPj0gMykge1xuICAgICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ0FyY2hpdGVjdCBvZiBOb24tQWxpZ25tZW50JztcbiAgICAgICAgdGhpcy5lbmRSYW5rTm90ZS50ZXh0Q29udGVudCA9ICdSYW5rIFMgXHUwMEI3IEJhbmR1bmcgUGlvbmVlcic7XG4gICAgICB9IGVsc2UgaWYgKHN0YXRlLnNvdmVyZWlnbnR5ID49IDU1ICYmIHN0YXRlLmNpdmljVHJ1c3QgPj0gNTUpIHtcbiAgICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdTb3ZlcmVpZ24gQmVhY29uJztcbiAgICAgICAgdGhpcy5lbmRSYW5rTm90ZS50ZXh0Q29udGVudCA9ICdSYW5rIEEgXHUwMEI3IEluZGVwZW5kZW50IFJlcHVibGljJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnUmVzaWxpZW50IFJlcHVibGljJztcbiAgICAgICAgdGhpcy5lbmRSYW5rTm90ZS50ZXh0Q29udGVudCA9ICdSYW5rIEIgXHUwMEI3IEhhcmQtV29uIEF1dG9ub215JztcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbmRLaWNrZXIudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS55ZWFyfSBcdTAwQjcgRGlwbG9tYXRpYyBEZWJyaWVmYDtcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPVxuICAgICAgICBzdGF0ZS5zb3ZlcmVpZ250eSA8PSAwID8gJ1NvdmVyZWlnbnR5IENvbXByb21pc2VkJyA6ICdDb25zdGl0dXRpb25hbCBDb2xsYXBzZSc7XG4gICAgICB0aGlzLmVuZFJhbmtOb3RlLnRleHRDb250ZW50ID0gJ0hpc3RvcnkgaW52aXRlcyBhbm90aGVyIHBhdGgnO1xuICAgIH1cblxuICAgIHRoaXMuZW5kRGVzYy50ZXh0Q29udGVudCA9IHN0YXRlLmVuZFJlYXNvbjtcblxuICAgIGNvbnN0IGJveGVzID0gW1xuICAgICAgeyBsYWJlbDogJ1NvdmVyZWlnbnR5JywgdmFsOiBgJHtzdGF0ZS5zb3ZlcmVpZ250eX0lYCB9LFxuICAgICAgeyBsYWJlbDogJ0NpdmljIFRydXN0JywgdmFsOiBgJHtzdGF0ZS5jaXZpY1RydXN0fSVgIH0sXG4gICAgICB7IGxhYmVsOiAnVHJhZGUgUmVzaWwuJywgdmFsOiBgJHtzdGF0ZS50cmFkZVJlc2lsaWVuY2V9YCB9LFxuICAgICAgeyBsYWJlbDogJ0JhbmR1bmcgUGFjdHMnLCB2YWw6IGAke3BhY3RzfS81YCB9LFxuICAgICAgeyBsYWJlbDogJ0FpZCBEZWNsaW5lZCcsIHZhbDogYCR7c3RhdGUub2ZmZXJzRGVjbGluZWR9YCB9LFxuICAgICAgeyBsYWJlbDogJ0xlZ2FjeSBTY29yZScsIHZhbDogYCR7c3RhdGUuc2NvcmV9YCB9LFxuICAgIF07XG5cbiAgICB0aGlzLmVuZFN1bW1hcnkuaW5uZXJIVE1MID0gYm94ZXNcbiAgICAgIC5tYXAoXG4gICAgICAgIChiKSA9PlxuICAgICAgICAgIGA8ZGl2IGNsYXNzPVwic3VtbWFyeS1ib3hcIj48ZGl2IGNsYXNzPVwicy1sYWJlbFwiPiR7Yi5sYWJlbH08L2Rpdj48ZGl2IGNsYXNzPVwicy12YWxcIj4ke2IudmFsfTwvZGl2PjwvZGl2PmAsXG4gICAgICApXG4gICAgICAuam9pbignJyk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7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
