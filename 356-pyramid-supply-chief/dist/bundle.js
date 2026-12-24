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

  // ../tmp/pf-build-phaser-shim-stj7fe/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-stj7fe/phaser-global-shim.cjs"(exports, module) {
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
        muteStorageKey: "pyramid_supply_chief_muted",
        defaultSfxMinGapMs: 80
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm_nile: "assets/audio/bgm_nile.mp3",
        chisel: "assets/audio/sfx_chisel.wav",
        splash: "assets/audio/sfx_splash.wav",
        sandstorm: "assets/audio/sfx_sandstorm.wav",
        fanfare: "assets/audio/sfx_fanfare.wav",
        click: "assets/audio/sfx_click.wav",
        warning: "assets/audio/sfx_warning.wav",
        tier: "assets/audio/sfx_tier.wav"
      });
    }
    unlockAndStartBgm() {
      void this.mgr.unlock().then(() => {
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.mgr.playBgm("bgm_nile", { loop: true, volume: 0.34, fadeMs: 900 });
        }
      });
    }
    play(key, opts) {
      this.mgr.playSfx(key, {
        volume: opts?.volume ?? 0.65,
        jitter: opts?.jitter ?? 0.06,
        minGapMs: opts?.minGapMs ?? 90
      });
    }
    toggleMute() {
      return this.mgr.toggleMute();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    dispose() {
      this.mgr.dispose();
    }
  };

  // src/scene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var WORLD_W = 2048;
  var WORLD_H = 1024;
  var GizaScene = class extends import_phaser.default.Scene {
    sim;
    onReadyCallback;
    onSiteClicked;
    sites = /* @__PURE__ */ new Map();
    pyramidSprite;
    architectSprite;
    campSprite;
    campBadgeBg;
    campBadgeText;
    haulers = [];
    bargeVisuals = /* @__PURE__ */ new Map();
    floodOverlay;
    sandstormOverlay;
    sandStreaks = [];
    dustParticles = [];
    lastSnap = null;
    animTime = 0;
    dustTimer = 0;
    constructor() {
      super({ key: "GizaScene" });
    }
    configure(sim, opts) {
      this.sim = sim;
      this.onReadyCallback = opts.onReady;
      this.onSiteClicked = opts.onSiteClicked;
    }
    preload() {
      this.load.image("bg_giza", "assets/backgrounds/giza_plateau.png");
      this.load.spritesheet("pyramid_stepped", "assets/sprites/pyramid_stepped_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("pyramid_smooth", "assets/sprites/pyramid_smooth.png");
      this.load.image("quarry", "assets/sprites/quarry.png");
      this.load.image("bakery", "assets/sprites/bakery.png");
      this.load.image("harbor", "assets/sprites/harbor.png");
      this.load.image("camp", "assets/sprites/camp.png");
      this.load.image("barge", "assets/sprites/barge.png");
      this.load.image("architect", "assets/sprites/architect.png");
      this.load.image("worker_team", "assets/sprites/worker_team.png");
    }
    create() {
      this.sites.clear();
      this.haulers = [];
      this.bargeVisuals.clear();
      this.sandStreaks = [];
      this.dustParticles = [];
      this.animTime = 0;
      this.dustTimer = 0;
      const bg = this.add.image(WORLD_W / 2, WORLD_H / 2, "bg_giza");
      bg.setDisplaySize(WORLD_W, WORLD_H);
      bg.setDepth(0);
      const trails = this.add.graphics();
      trails.setDepth(2);
      trails.lineStyle(18, 13213789, 0.34);
      trails.beginPath();
      trails.moveTo(500, 355);
      trails.lineTo(940, 470);
      trails.moveTo(1430, 640);
      trails.lineTo(1030, 485);
      trails.moveTo(580, 650);
      trails.lineTo(880, 760);
      trails.lineTo(950, 520);
      trails.strokePath();
      this.floodOverlay = this.add.graphics();
      this.floodOverlay.setDepth(3);
      this.floodOverlay.setAlpha(0);
      this.createSiteBuilding("quarry", 460, 325, "quarry", 0.92, "Quarry");
      this.createSiteBuilding("bakery", 515, 655, "bakery", 0.9, "Bakery");
      this.createSiteBuilding("harbor", 1465, 635, "harbor", 0.9, "Nile Harbor");
      const pyrHalo = this.add.ellipse(965, 495, 360, 180, 16767352, 0.16).setStrokeStyle(3, 16767352, 0.75).setDepth(4);
      this.pyramidSprite = this.add.image(965, 435, "pyramid_stepped", 0).setScale(1.02).setDepth(10).setInteractive({ useHandCursor: true });
      this.pyramidSprite.on("pointerdown", () => this.onSiteClicked?.("pyramid"));
      const pyrBadgeBg = this.add.rectangle(965, 295, 168, 30, 2234383, 0.88).setStrokeStyle(1.5, 15382857, 0.8).setDepth(40);
      const pyrBadgeText = this.add.text(965, 295, "Pyramid \u2022 0%", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "15px",
        color: "#ffd978"
      }).setOrigin(0.5).setDepth(41);
      this.sites.set("pyramid", {
        id: "pyramid",
        x: 965,
        y: 435,
        sprite: this.pyramidSprite,
        halo: pyrHalo,
        badgeBg: pyrBadgeBg,
        badgeText: pyrBadgeText
      });
      this.campSprite = this.add.image(895, 775, "camp").setScale(0.86).setDepth(14);
      this.campBadgeBg = this.add.rectangle(895, 682, 150, 26, 2234383, 0.84).setStrokeStyle(1, 15382857, 0.65).setDepth(38);
      this.campBadgeText = this.add.text(895, 682, "Camp \u2022 2 Resting", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "14px",
        color: "#f7ead1"
      }).setOrigin(0.5).setDepth(39);
      this.architectSprite = this.add.image(1245, 565, "architect").setScale(0.52).setDepth(22);
      this.createHauler("quarry", 540, 365, 835, 465, 0.14, 0);
      this.createHauler("harbor", 1375, 625, 1085, 495, 0.15, 0.45);
      this.createHauler("bakery", 605, 665, 830, 745, 0.12, 0.25);
      this.sandstormOverlay = this.add.rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W + 200, WORLD_H + 200, 14193212, 0).setDepth(55);
      for (let i = 0; i < 18; i++) {
        const streak = this.add.rectangle(
          import_phaser.default.Math.Between(0, WORLD_W),
          import_phaser.default.Math.Between(0, WORLD_H),
          import_phaser.default.Math.Between(140, 340),
          import_phaser.default.Math.Between(4, 10),
          16241300,
          0
        ).setAngle(-14).setDepth(56);
        this.sandStreaks.push(streak);
      }
      this.updateCameraLayout(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        this.updateCameraLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      const onBargeArrived = (cargo) => {
        this.spawnFloatText(1465, 565, `+${cargo} Stone`, "#7ae596");
      };
      const onTierCompleted = (tier) => {
        this.spawnFloatText(965, 345, `Tier ${tier + 1} Raised!`, "#ffd978");
        this.cameras.main.shake(180, 25e-4);
      };
      const onInspection = (passed) => {
        this.spawnFloatText(
          1245,
          475,
          passed ? "Royal Approval!" : "Vizier Warning!",
          passed ? "#7ae596" : "#ff6b57"
        );
      };
      this.sim.on("bargeArrived", onBargeArrived);
      this.sim.on("tierCompleted", onTierCompleted);
      this.sim.on("inspectionResult", onInspection);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        this.sim.off("bargeArrived", onBargeArrived);
        this.sim.off("tierCompleted", onTierCompleted);
        this.sim.off("inspectionResult", onInspection);
      });
      this.applySnapshot(this.sim.getSnapshot());
      this.onReadyCallback?.();
    }
    createSiteBuilding(id, x, y, texture, scale, label) {
      const halo = this.add.ellipse(x, y + 36, 230, 118, 16767352, 0.12).setStrokeStyle(3, 16767352, 0.65).setDepth(4);
      const sprite = this.add.image(x, y, texture).setScale(scale).setDepth(12).setInteractive({ useHandCursor: true });
      sprite.on("pointerdown", () => this.onSiteClicked?.(id));
      const badgeBg = this.add.rectangle(x, y - 92, 154, 28, 2234383, 0.86).setStrokeStyle(1.2, 15382857, 0.7).setDepth(38);
      const badgeText = this.add.text(x, y - 92, label, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "14px",
        color: "#f7ead1"
      }).setOrigin(0.5).setDepth(39);
      this.sites.set(id, { id, x, y, sprite, halo, badgeBg, badgeText });
    }
    createHauler(route, ax, ay, bx, by, speed, startT) {
      const x = import_phaser.default.Math.Linear(ax, bx, startT);
      const y = import_phaser.default.Math.Linear(ay, by, startT);
      const sprite = this.add.image(x, y, "worker_team").setScale(0.36).setDepth(18);
      this.haulers.push({
        route,
        sprite,
        ax,
        ay,
        bx,
        by,
        t: startT,
        dir: 1,
        speed,
        phase: startT * Math.PI * 2
      });
    }
    updateCameraLayout(width, height) {
      const cam = this.cameras?.main;
      if (!cam || width <= 0 || height <= 0) return;
      const fitW = width / 1720;
      const fitH = height / 940;
      const coverW = width / WORLD_W;
      const coverH = height / WORLD_H;
      const zoom = Math.max(Math.min(fitW, fitH), Math.max(coverW, coverH) * 0.96);
      cam.setZoom(zoom);
      cam.centerOn(1015, 530);
    }
    spawnFloatText(x, y, msg, color) {
      const txt = this.add.text(x, y, msg, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "22px",
        color,
        stroke: "#1c1208",
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(65);
      this.tweens.add({
        targets: txt,
        y: y - 54,
        alpha: 0,
        duration: 1500,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    applySnapshot(snap) {
      this.lastSnap = snap;
      if (!this.pyramidSprite || !this.pyramidSprite.active) return;
      if (snap.style === "smooth" && snap.completionPct >= 95) {
        if (this.pyramidSprite.texture.key !== "pyramid_smooth") {
          this.pyramidSprite.setTexture("pyramid_smooth");
        }
      } else {
        if (this.pyramidSprite.texture.key !== "pyramid_stepped") {
          this.pyramidSprite.setTexture("pyramid_stepped", 0);
        }
        const frame = snap.completionPct >= 95 ? 3 : snap.completionPct >= 62 ? 2 : snap.completionPct >= 26 ? 1 : 0;
        if (this.pyramidSprite.frame.name !== String(frame)) {
          this.pyramidSprite.setFrame(frame);
        }
      }
      const isFlood = snap.season === "akhet" || snap.activeEvent.type === "flood";
      const isSandstorm = snap.activeEvent.type === "sandstorm";
      const showBadges = snap.screen === "playing";
      for (const [id, vis] of this.sites.entries()) {
        const selected = snap.selectedSite === id && showBadges;
        vis.halo.setAlpha(selected ? 0.34 : 0.08);
        vis.halo.setStrokeStyle(selected ? 4 : 2, selected ? 16767352 : 15382857, selected ? 0.95 : 0.4);
        vis.badgeBg.setVisible(showBadges);
        vis.badgeText.setVisible(showBadges);
        if (id === "quarry") {
          const tag = isSandstorm ? "STORM HALT" : isFlood ? "FLOODED" : `${snap.crews.quarry} Crews`;
          vis.badgeText.setText(`Quarry \u2022 ${tag}`);
          vis.badgeText.setColor(isSandstorm || isFlood ? "#ffad42" : "#f7ead1");
        } else if (id === "harbor") {
          const tag = isSandstorm ? "STORM HALT" : isFlood ? `${snap.crews.harbor} Crews (+Fast)` : `${snap.crews.harbor} Crews`;
          vis.badgeText.setText(`Harbor \u2022 ${tag}`);
          vis.badgeText.setColor(isFlood ? "#7ae5ff" : isSandstorm ? "#ffad42" : "#f7ead1");
        } else if (id === "bakery") {
          const tag = snap.emergencyRations ? "SEED RATION" : `${snap.crews.bakery} Crews`;
          vis.badgeText.setText(`Bakery \u2022 ${tag}`);
          vis.badgeText.setColor(snap.emergencyRations ? "#ffad42" : "#f7ead1");
        } else if (id === "pyramid") {
          const tag = snap.haulersHalted ? "HALTED!" : `${snap.completionPct}%`;
          vis.badgeText.setText(`Pyramid \u2022 ${tag}`);
          vis.badgeText.setColor(snap.haulersHalted ? "#ff6b57" : "#ffd978");
          const badgeY = snap.completionPct >= 62 ? 270 : snap.completionPct >= 26 ? 300 : 335;
          vis.badgeBg.setY(badgeY);
          vis.badgeText.setY(badgeY);
        }
        const fittedW = Math.max(146, Math.ceil(vis.badgeText.width) + 24);
        vis.badgeBg.setSize(fittedW, 28);
      }
      if (this.campBadgeText) {
        this.campBadgeBg.setVisible(showBadges);
        this.campBadgeText.setVisible(showBadges);
        this.campBadgeText.setText(`Camp \u2022 ${snap.restingCrews} Resting`);
      }
      const activeIds = /* @__PURE__ */ new Set();
      for (const b of snap.barges) {
        activeIds.add(b.id);
        let vis = this.bargeVisuals.get(b.id);
        if (!vis) {
          const wake = this.add.ellipse(0, 0, 128, 42, 16777215, 0.25).setAngle(-28).setDepth(15);
          const sprite = this.add.image(0, 0, "barge").setScale(0.46).setDepth(16).setInteractive({ useHandCursor: true });
          sprite.on("pointerdown", () => this.onSiteClicked?.("harbor"));
          const cargoText = this.add.text(0, 0, `+${b.cargo}`, {
            fontFamily: "VarelaRound, sans-serif",
            fontSize: "13px",
            color: "#fff4d2",
            stroke: "#1b140d",
            strokeThickness: 3
          }).setOrigin(0.5).setDepth(26);
          vis = { id: b.id, sprite, wake, cargoText };
          this.bargeVisuals.set(b.id, vis);
        }
        const p = b.progress;
        let bx;
        let by;
        if (p <= 1) {
          bx = import_phaser.default.Math.Linear(2050, 1570, p);
          by = import_phaser.default.Math.Linear(445, 735, p);
        } else {
          bx = import_phaser.default.Math.Linear(1570, 980, p - 1);
          by = import_phaser.default.Math.Linear(735, 1055, p - 1);
        }
        const bob = Math.sin(this.animTime * 3.4 + b.id * 1.7) * 4;
        vis.sprite.setPosition(bx, by + bob);
        vis.wake.setPosition(bx + 18, by + 22 + bob * 0.5);
        vis.cargoText.setPosition(bx, by - 46 + bob);
        vis.cargoText.setVisible(!b.delivered && snap.screen === "playing");
      }
      for (const [id, vis] of this.bargeVisuals.entries()) {
        if (!activeIds.has(id)) {
          vis.sprite.destroy();
          vis.wake.destroy();
          vis.cargoText.destroy();
          this.bargeVisuals.delete(id);
        }
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      this.sim.step(dt);
      const snap = this.sim.getSnapshot();
      this.applySnapshot(snap);
      if (this.architectSprite) {
        this.architectSprite.y = 565 + Math.sin(this.animTime * 2.1) * 1.5;
      }
      const isSandstorm = snap.activeEvent.type === "sandstorm";
      const isFlood = snap.season === "akhet" || snap.activeEvent.type === "flood";
      const simRunning = snap.screen === "playing" && !snap.paused;
      const speedMult = simRunning ? snap.speedMultiplier : 0.45;
      for (const h of this.haulers) {
        const crewCount = h.route === "quarry" ? snap.crews.quarry : h.route === "harbor" ? snap.crews.harbor : snap.crews.bakery;
        const outdoorHalted = h.route !== "bakery" && (isSandstorm || snap.rations <= 0.2);
        const active = snap.screen === "title" || simRunning && crewCount > 0 && !outdoorHalted;
        h.sprite.setVisible(crewCount > 0 || snap.screen === "title");
        if (active) {
          h.t += dt * h.speed * speedMult * h.dir;
          if (h.t >= 1) {
            h.t = 1;
            h.dir = -1;
          } else if (h.t <= 0) {
            h.t = 0;
            h.dir = 1;
          }
          const x = import_phaser.default.Math.Linear(h.ax, h.bx, h.t);
          const y = import_phaser.default.Math.Linear(h.ay, h.by, h.t);
          const stepBob = Math.abs(Math.sin(this.animTime * 8.5 + h.phase)) * 4.5;
          h.sprite.setPosition(x, y - stepBob);
          const movingRight = (h.bx - h.ax) * h.dir > 0;
          h.sprite.setFlipX(movingRight);
          this.dustTimer += dt;
          if (this.dustTimer > 0.35 && this.dustParticles.length < 18) {
            this.dustTimer = 0;
            const puff = this.add.circle(x, y + 14, import_phaser.default.Math.Between(3, 6), 15124364, 0.55).setDepth(17);
            this.dustParticles.push({
              obj: puff,
              vx: import_phaser.default.Math.FloatBetween(-14, 14),
              vy: import_phaser.default.Math.FloatBetween(-16, -6),
              life: 0,
              maxLife: 0.7
            });
          }
        }
      }
      for (let i = this.dustParticles.length - 1; i >= 0; i--) {
        const p = this.dustParticles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.obj.destroy();
          this.dustParticles.splice(i, 1);
        } else {
          p.obj.x += p.vx * dt;
          p.obj.y += p.vy * dt;
          p.obj.setAlpha(0.55 * (1 - p.life / p.maxLife));
        }
      }
      this.floodOverlay.clear();
      if (isFlood) {
        const pulse = 0.22 + Math.sin(this.animTime * 3) * 0.06;
        this.floodOverlay.fillStyle(3126747, pulse);
        this.floodOverlay.fillEllipse(460, 355, 190, 92);
        this.floodOverlay.lineStyle(18, 7135487, pulse * 0.85);
        this.floodOverlay.beginPath();
        this.floodOverlay.moveTo(2040, 410);
        this.floodOverlay.lineTo(940, 1020);
        this.floodOverlay.strokePath();
        this.floodOverlay.setAlpha(1);
      } else {
        this.floodOverlay.setAlpha(0);
      }
      if (isSandstorm) {
        this.sandstormOverlay.setAlpha(0.32 + Math.sin(this.animTime * 7) * 0.05);
        for (const s of this.sandStreaks) {
          s.setAlpha(0.45);
          s.x -= dt * 980;
          s.y += dt * 240;
          if (s.x < -220 || s.y > WORLD_H + 120) {
            s.x = import_phaser.default.Math.Between(WORLD_W - 100, WORLD_W + 300);
            s.y = import_phaser.default.Math.Between(-150, WORLD_H - 120);
          }
        }
      } else {
        this.sandstormOverlay.setAlpha(0);
        for (const s of this.sandStreaks) {
          s.setAlpha(0);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim.ts
  var SECONDS_PER_DAY = 2;
  var MAX_DAYS = 90;
  var TOTAL_CREWS = 12;
  var INSPECTION_DAYS = [25, 50, 75];
  var PyramidSim = class extends eventemitter3_default {
    screen = "title";
    style = "stepped";
    paused = false;
    speedMultiplier = 1;
    elapsedDays = 0;
    stone = 45;
    rations = 65;
    morale = 86;
    crews = { quarry: 3, harbor: 2, bakery: 3, pyramid: 2 };
    blocksPlaced = 0;
    blocksRequired = 320;
    lastTier = 0;
    emergencyRations = false;
    bargeCooldown = 0;
    autoBargeTimer = 3.5;
    nextBargeId = 1;
    barges = [];
    activeEvent = {
      type: "none",
      title: "",
      detail: "",
      remainingSeconds: 0
    };
    nextWeatherTimer = 18;
    weatherCycleIndex = 0;
    triggeredInspections = /* @__PURE__ */ new Set();
    inspectionsPassed = 0;
    inspectionsTotal = 0;
    score = 0;
    bestScore = 0;
    victory = false;
    endReason = "";
    selectedSite = "pyramid";
    blockSfxAccum = 0;
    lastHaltState = false;
    constructor() {
      super();
      this.seedAmbientBarges();
    }
    seedAmbientBarges() {
      this.barges = [
        { id: this.nextBargeId++, progress: 0.35, cargo: 12, delivered: false, express: false }
      ];
    }
    setBestScore(val) {
      if (Number.isFinite(val) && val > this.bestScore) {
        this.bestScore = Math.floor(val);
      }
    }
    setStyle(style) {
      this.style = style;
      this.blocksRequired = style === "smooth" ? 400 : 320;
      this.emit("stateChanged", this.getSnapshot());
    }
    startNewRun(style) {
      if (style) this.style = style;
      this.screen = "playing";
      this.paused = false;
      this.speedMultiplier = 1;
      this.elapsedDays = 0;
      this.stone = 45;
      this.rations = 65;
      this.morale = 86;
      this.crews = { quarry: 3, harbor: 2, bakery: 3, pyramid: 2 };
      this.blocksPlaced = 0;
      this.blocksRequired = this.style === "smooth" ? 400 : 320;
      this.lastTier = 0;
      this.emergencyRations = false;
      this.bargeCooldown = 0;
      this.autoBargeTimer = 2.5;
      this.barges = [
        { id: this.nextBargeId++, progress: 0.25, cargo: 14, delivered: false, express: false }
      ];
      this.activeEvent = { type: "none", title: "", detail: "", remainingSeconds: 0 };
      this.nextWeatherTimer = 16;
      this.weatherCycleIndex = 0;
      this.triggeredInspections.clear();
      this.inspectionsPassed = 0;
      this.inspectionsTotal = 0;
      this.score = 0;
      this.victory = false;
      this.endReason = "";
      this.selectedSite = "pyramid";
      this.blockSfxAccum = 0;
      this.lastHaltState = false;
      this.emit("stateChanged", this.getSnapshot());
    }
    setPaused(p) {
      if (this.screen !== "playing") return;
      this.paused = p;
      this.emit("stateChanged", this.getSnapshot());
    }
    togglePause() {
      if (this.screen !== "playing") return false;
      this.paused = !this.paused;
      this.emit("stateChanged", this.getSnapshot());
      return this.paused;
    }
    toggleSpeed() {
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.emit("stateChanged", this.getSnapshot());
      return this.speedMultiplier;
    }
    selectSite(site) {
      this.selectedSite = site;
      this.emit("stateChanged", this.getSnapshot());
    }
    getRestingCrews() {
      const used = this.crews.quarry + this.crews.harbor + this.crews.bakery + this.crews.pyramid;
      return Math.max(0, TOTAL_CREWS - used);
    }
    assignCrew(site, delta) {
      if (this.screen !== "playing") return false;
      if (delta > 0) {
        if (this.getRestingCrews() < delta) return false;
        this.crews[site] += delta;
      } else if (delta < 0) {
        if (this.crews[site] + delta < 0) return false;
        this.crews[site] += delta;
      } else {
        return false;
      }
      this.selectedSite = site;
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    dispatchBarge() {
      if (this.screen !== "playing") return false;
      if (this.bargeCooldown > 0) return false;
      if (this.activeEvent.type === "sandstorm") return false;
      const season = this.getSeason();
      const isFlood = season === "akhet" || this.activeEvent.type === "flood";
      const cargo = Math.round((14 + this.crews.harbor * 4) * (isFlood ? 1.4 : 1));
      this.barges.push({
        id: this.nextBargeId++,
        progress: 0,
        cargo,
        delivered: false,
        express: true
      });
      this.bargeCooldown = isFlood ? 7.5 : 10.5;
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    toggleEmergencyRations() {
      if (this.screen !== "playing") return false;
      this.emergencyRations = !this.emergencyRations;
      if (this.emergencyRations) {
        this.rations = Math.min(140, this.rations + 22);
        this.morale = Math.max(5, this.morale - 4);
      }
      this.emit("stateChanged", this.getSnapshot());
      return this.emergencyRations;
    }
    getSeason() {
      const cycleDay = this.elapsedDays % 45;
      if (cycleDay < 15) return "akhet";
      if (cycleDay < 30) return "peret";
      return "shemu";
    }
    getSeasonMeta(season) {
      if (season === "akhet") {
        return { label: "Akhet (Flood)", effect: "Barges +40% \u2022 Quarry Flooded" };
      }
      if (season === "peret") {
        return { label: "Peret (Growing)", effect: "Balanced Quarry & River" };
      }
      return { label: "Shemu (Harvest)", effect: "Bakery +30% \u2022 Low River" };
    }
    computeRates() {
      const season = this.getSeason();
      const isSandstorm = this.activeEvent.type === "sandstorm";
      const isFloodSurge = this.activeEvent.type === "flood";
      const isFlood = season === "akhet" || isFloodSurge;
      const moraleFactor = this.morale >= 60 ? 1 : this.morale >= 35 ? 0.78 : 0.55;
      const quarryMult = isSandstorm ? 0 : isFlood ? 0.55 : 1;
      const bakeryMult = season === "shemu" ? 1.3 : 1;
      const harborMult = isSandstorm ? 0 : isFlood ? 1.45 : season === "shemu" ? 0.75 : 1;
      const activeCrews = TOTAL_CREWS - this.getRestingCrews();
      const rationDrainBase = activeCrews * 1.15 + this.getRestingCrews() * 0.45;
      const rationDrainPerDay = this.emergencyRations ? rationDrainBase * 0.52 : rationDrainBase;
      const bakeryRationsPerDay = this.crews.bakery * 4.4 * bakeryMult * moraleFactor;
      const quarryStonePerDay = this.crews.quarry * 2.5 * quarryMult * moraleFactor;
      const harborStonePerDay = this.crews.harbor * 2.3 * harborMult * moraleFactor;
      let haltReason = "";
      if (isSandstorm) {
        haltReason = "Sandstorm halts outdoor labor";
      } else if (this.rations <= 0.2) {
        haltReason = "Food shortage halts stone haulers";
      } else if (this.stone <= 0.5 && this.crews.pyramid > 0) {
        haltReason = "Quarry & barge bottleneck (no stone)";
      }
      const haulersHalted = isSandstorm || this.rations <= 0.2 || this.stone <= 0.5 && this.crews.pyramid > 0;
      const pyramidBlocksPerDay = haulersHalted ? 0 : this.crews.pyramid * 2.65 * moraleFactor;
      return {
        quarryStonePerDay,
        harborStonePerDay,
        bakeryRationsPerDay,
        rationDrainPerDay,
        pyramidBlocksPerDay,
        haulersHalted,
        haltReason,
        isSandstorm,
        isFlood
      };
    }
    step(realDtSeconds) {
      const clampedDt = Math.min(Math.max(realDtSeconds, 0), 0.25);
      if (this.screen === "title") {
        for (const b of this.barges) {
          b.progress += clampedDt * 0.08;
        }
        this.barges = this.barges.filter((b) => b.progress < 2);
        if (this.barges.length === 0) {
          this.barges.push({
            id: this.nextBargeId++,
            progress: 0,
            cargo: 12,
            delivered: false,
            express: false
          });
        }
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      const dt = clampedDt * this.speedMultiplier;
      const dayDt = dt / SECONDS_PER_DAY;
      this.elapsedDays = Math.min(MAX_DAYS, this.elapsedDays + dayDt);
      if (this.bargeCooldown > 0) {
        this.bargeCooldown = Math.max(0, this.bargeCooldown - dt);
      }
      if (this.activeEvent.type !== "none") {
        this.activeEvent.remainingSeconds -= dt;
        if (this.activeEvent.remainingSeconds <= 0) {
          this.activeEvent = { type: "none", title: "", detail: "", remainingSeconds: 0 };
        }
      }
      this.nextWeatherTimer -= dt;
      if (this.nextWeatherTimer <= 0 && this.activeEvent.type === "none") {
        this.triggerWeatherEvent();
      }
      const currentDayInt = Math.floor(this.elapsedDays);
      for (const inspDay of INSPECTION_DAYS) {
        if (currentDayInt >= inspDay && !this.triggeredInspections.has(inspDay)) {
          this.triggeredInspections.add(inspDay);
          this.runRoyalInspection(inspDay);
        }
      }
      const rates = this.computeRates();
      this.rations = Math.max(
        0,
        Math.min(160, this.rations + (rates.bakeryRationsPerDay - rates.rationDrainPerDay) * dayDt)
      );
      this.stone = Math.min(260, this.stone + rates.quarryStonePerDay * dayDt);
      if (this.crews.harbor > 0 && !rates.isSandstorm) {
        const bargeInterval = rates.isFlood ? 5.2 : this.getSeason() === "shemu" ? 8.5 : 6.8;
        this.autoBargeTimer -= dt;
        if (this.autoBargeTimer <= 0) {
          this.autoBargeTimer = bargeInterval;
          const cargo = Math.round(
            (6 + this.crews.harbor * 3.4) * (rates.isFlood ? 1.35 : 1)
          );
          this.barges.push({
            id: this.nextBargeId++,
            progress: 0,
            cargo,
            delivered: false,
            express: false
          });
        }
      }
      const bargeSpeed = rates.isSandstorm ? 0.04 : rates.isFlood ? 0.24 : this.getSeason() === "shemu" ? 0.12 : 0.17;
      for (const b of this.barges) {
        b.progress += dt * bargeSpeed * (b.express ? 1.25 : 1);
        if (!b.delivered && b.progress >= 1) {
          b.delivered = true;
          this.stone = Math.min(260, this.stone + b.cargo);
          this.emit("bargeArrived", b.cargo);
        }
      }
      this.barges = this.barges.filter((b) => b.progress < 2);
      if (!rates.haulersHalted && rates.pyramidBlocksPerDay > 0) {
        const possibleBlocks = Math.min(this.stone, rates.pyramidBlocksPerDay * dayDt);
        this.stone = Math.max(0, this.stone - possibleBlocks);
        this.blocksPlaced = Math.min(this.blocksRequired, this.blocksPlaced + possibleBlocks);
        this.score += possibleBlocks * 2.2;
        this.blockSfxAccum += possibleBlocks;
        if (this.blockSfxAccum >= 6) {
          this.blockSfxAccum -= 6;
          this.emit("blockPlaced");
        }
      }
      const currentTier = Math.min(
        4,
        Math.floor(this.blocksPlaced / this.blocksRequired * 4.999)
      );
      if (currentTier > this.lastTier) {
        this.lastTier = currentTier;
        this.morale = Math.min(100, this.morale + 5);
        this.score += 75;
        this.emit("tierCompleted", currentTier);
      }
      let moraleDeltaPerDay = 0;
      const resting = this.getRestingCrews();
      moraleDeltaPerDay += resting * 1.15;
      if (resting === 0) moraleDeltaPerDay -= 1.6;
      if (this.rations <= 0.2) moraleDeltaPerDay -= 8.5;
      else if (this.rations >= 35) moraleDeltaPerDay += 0.9;
      if (this.emergencyRations) moraleDeltaPerDay -= 3.2;
      if (rates.isSandstorm) moraleDeltaPerDay -= 1.2;
      this.morale = Math.max(0, Math.min(100, this.morale + moraleDeltaPerDay * dayDt));
      if (rates.haulersHalted && !this.lastHaltState && !rates.isSandstorm) {
        this.emit("warning", rates.haltReason);
      }
      this.lastHaltState = rates.haulersHalted;
      if (this.blocksPlaced >= this.blocksRequired - 0.01) {
        this.blocksPlaced = this.blocksRequired;
        const daysRemaining = Math.max(0, Math.ceil(MAX_DAYS - this.elapsedDays));
        const styleBonus = this.style === "smooth" ? 350 : 120;
        this.score = Math.round(
          this.score + daysRemaining * 22 + this.morale * 4 + styleBonus
        );
        this.bestScore = Math.max(this.bestScore, this.score);
        this.screen = "gameover";
        this.victory = true;
        this.endReason = this.style === "smooth" ? `The gleaming smooth-cased pyramid rises over Giza with ${daysRemaining} days to spare before the Pharaoh's Jubilee!` : `The majestic stepped pyramid stands complete with ${daysRemaining} days to spare before the Pharaoh's Jubilee!`;
        const snap = this.getSnapshot();
        this.emit("gameOver", true, snap);
        this.emit("stateChanged", snap);
        return;
      }
      if (this.morale <= 0.05) {
        this.morale = 0;
        this.score = Math.round(this.score);
        this.bestScore = Math.max(this.bestScore, this.score);
        this.screen = "gameover";
        this.victory = false;
        this.endReason = "Worker morale collapsed after prolonged shortages and fatigue. The crews laid down their ropes and halted construction.";
        const snap = this.getSnapshot();
        this.emit("gameOver", false, snap);
        this.emit("stateChanged", snap);
        return;
      }
      if (this.elapsedDays >= MAX_DAYS) {
        this.score = Math.round(this.score);
        this.bestScore = Math.max(this.bestScore, this.score);
        this.screen = "gameover";
        this.victory = false;
        this.endReason = `The Pharaoh's Jubilee arrived with the pyramid at ${Math.floor(
          this.blocksPlaced / this.blocksRequired * 100
        )}% completion. Tighter barge and quarry scheduling is needed!`;
        const snap = this.getSnapshot();
        this.emit("gameOver", false, snap);
        this.emit("stateChanged", snap);
        return;
      }
      this.emit("stateChanged", this.getSnapshot());
    }
    triggerWeatherEvent() {
      const season = this.getSeason();
      const wantSandstorm = season === "shemu" || this.weatherCycleIndex % 2 === 0;
      this.weatherCycleIndex++;
      this.nextWeatherTimer = 24;
      if (wantSandstorm) {
        this.activeEvent = {
          type: "sandstorm",
          title: "Sandstorm Surge!",
          detail: "Blinding desert winds halt outdoor quarry, barge & ramp labor.",
          remainingSeconds: 6.5
        };
        this.emit("sandstormStarted");
      } else {
        this.activeEvent = {
          type: "flood",
          title: "Rising Nile Flood!",
          detail: "High water accelerates barges (+45%) but floods low limestone quarries.",
          remainingSeconds: 10
        };
        this.emit("floodStarted");
      }
    }
    runRoyalInspection(day) {
      this.inspectionsTotal++;
      const expectedPct = day / MAX_DAYS * 78;
      const actualPct = this.blocksPlaced / this.blocksRequired * 100;
      const onSchedule = actualPct >= expectedPct - 6;
      const moraleOk = this.morale >= 55;
      const foodOk = this.rations >= 12 && !this.emergencyRations;
      const checksPassed = (onSchedule ? 1 : 0) + (moraleOk ? 1 : 0) + (foodOk ? 1 : 0);
      const passed = checksPassed >= 2;
      if (passed) {
        this.inspectionsPassed++;
        this.morale = Math.min(100, this.morale + 10);
        this.stone = Math.min(260, this.stone + 24);
        this.score += 180;
        const summary = `Day ${day} Royal Inspection PASSED! (+24 Stone, +10% Morale)`;
        this.activeEvent = {
          type: "inspection",
          title: "Royal Inspection Passed",
          detail: summary,
          remainingSeconds: 5.5
        };
        this.emit("inspectionResult", true, summary);
      } else {
        this.morale = Math.max(5, this.morale - 10);
        const issues = [];
        if (!onSchedule) issues.push("behind schedule");
        if (!moraleOk) issues.push("low morale");
        if (!foodOk) issues.push(this.emergencyRations ? "seed rationing" : "low rations");
        const summary = `Day ${day} Royal Inspection FAILED (${issues.join(", ")}). -10% Morale.`;
        this.activeEvent = {
          type: "inspection",
          title: "Vizier Warning",
          detail: summary,
          remainingSeconds: 5.5
        };
        this.emit("inspectionResult", false, summary);
      }
    }
    getSnapshot() {
      const season = this.getSeason();
      const meta = this.getSeasonMeta(season);
      const rates = this.computeRates();
      const completionPct = Math.min(
        100,
        Math.round(this.blocksPlaced / this.blocksRequired * 100)
      );
      const pyramidTier = Math.min(
        4,
        Math.floor(this.blocksPlaced / this.blocksRequired * 4.999)
      );
      return {
        screen: this.screen,
        style: this.style,
        paused: this.paused,
        speedMultiplier: this.speedMultiplier,
        day: Math.min(MAX_DAYS, Math.floor(this.elapsedDays) + 1),
        maxDays: MAX_DAYS,
        daysLeft: Math.max(0, Math.ceil(MAX_DAYS - this.elapsedDays)),
        season,
        seasonLabel: meta.label,
        seasonEffect: meta.effect,
        stone: Math.floor(this.stone),
        rations: Math.floor(this.rations),
        morale: Math.round(this.morale),
        totalCrews: TOTAL_CREWS,
        crews: { ...this.crews },
        restingCrews: this.getRestingCrews(),
        blocksPlaced: Math.floor(this.blocksPlaced),
        blocksRequired: this.blocksRequired,
        completionPct,
        pyramidTier,
        emergencyRations: this.emergencyRations,
        bargeCooldown: Math.ceil(this.bargeCooldown),
        haulersHalted: rates.haulersHalted,
        haltReason: rates.haltReason,
        activeEvent: { ...this.activeEvent },
        inspectionsPassed: this.inspectionsPassed,
        inspectionsTotal: this.inspectionsTotal,
        score: Math.round(this.score),
        bestScore: this.bestScore,
        victory: this.victory,
        endReason: this.endReason,
        barges: this.barges.map((b) => ({ ...b })),
        selectedSite: this.selectedSite,
        rates: {
          quarryStonePerDay: Math.round(rates.quarryStonePerDay * 10) / 10,
          harborStonePerDay: Math.round(rates.harborStonePerDay * 10) / 10,
          bakeryRationsPerDay: Math.round(rates.bakeryRationsPerDay * 10) / 10,
          rationDrainPerDay: Math.round(rates.rationDrainPerDay * 10) / 10,
          pyramidBlocksPerDay: Math.round(rates.pyramidBlocksPerDay * 10) / 10
        }
      };
    }
  };

  // src/ui.ts
  var UiController = class {
    sim;
    audio;
    selectedStyle = "stepped";
    sceneReady = false;
    // Cached DOM nodes
    topHud = document.getElementById("top-hud");
    bottomArea = document.getElementById("bottom-area");
    titleOverlay = document.getElementById("title-overlay");
    helpOverlay = document.getElementById("help-overlay");
    endOverlay = document.getElementById("end-overlay");
    btnStart = document.getElementById("btn-start");
    optStepped = document.getElementById("opt-stepped");
    optSmooth = document.getElementById("opt-smooth");
    controlHint = document.getElementById("control-hint");
    seasonDot = document.getElementById("season-dot");
    seasonName = document.getElementById("season-name");
    seasonEffect = document.getElementById("season-effect");
    statDays = document.getElementById("stat-days");
    statProgress = document.getElementById("stat-progress");
    progressFill = document.getElementById("progress-fill");
    statStone = document.getElementById("stat-stone");
    statRations = document.getElementById("stat-rations");
    statMorale = document.getElementById("stat-morale");
    statIdle = document.getElementById("stat-idle");
    eventBanner = document.getElementById("event-banner");
    btnSpeed = document.getElementById("btn-speed");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    btnCloseHelp = document.getElementById("btn-close-help");
    btnBarge = document.getElementById("btn-barge");
    bargeSub = document.getElementById("barge-sub");
    btnRation = document.getElementById("btn-ration");
    rationSub = document.getElementById("ration-sub");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    sumScore = document.getElementById("sum-score");
    sumBest = document.getElementById("sum-best");
    sumDays = document.getElementById("sum-days");
    sumInsp = document.getElementById("sum-insp");
    btnRestart = document.getElementById("btn-restart");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.adaptControlHint();
      this.bindEvents();
    }
    adaptControlHint() {
      const isTouch = window.matchMedia?.("(pointer: coarse)").matches;
      if (isTouch) {
        this.controlHint.textContent = "Tap buildings or dock buttons to assign crews, send barges, and manage rations";
      }
    }
    markSceneReady() {
      this.sceneReady = true;
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin Construction";
    }
    bindEvents() {
      const selectStyle = (style) => {
        this.selectedStyle = style;
        this.optStepped.classList.toggle("selected", style === "stepped");
        this.optSmooth.classList.toggle("selected", style === "smooth");
        this.sim.setStyle(style);
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
      };
      this.optStepped.addEventListener("click", () => selectStyle("stepped"));
      this.optSmooth.addEventListener("click", () => selectStyle("smooth"));
      this.btnStart.addEventListener("click", () => {
        if (!this.sceneReady) return;
        this.audio.unlockAndStartBgm();
        this.audio.play("fanfare", { volume: 0.55 });
        this.sim.startNewRun(this.selectedStyle);
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.sim.startNewRun(this.selectedStyle);
      });
      this.btnSpeed.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.sim.toggleSpeed();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("click");
        this.sim.togglePause();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "SFX";
        this.btnMute.classList.toggle("active", muted);
      });
      this.btnHelp.addEventListener("click", () => {
        this.audio.play("click");
        this.sim.setPaused(true);
        this.helpOverlay.classList.remove("hidden");
      });
      this.btnCloseHelp.addEventListener("click", () => {
        this.audio.play("click");
        this.helpOverlay.classList.add("hidden");
        this.sim.setPaused(false);
      });
      document.querySelectorAll(".site-card").forEach((card) => {
        card.addEventListener("click", (e) => {
          const target = e.target;
          if (target.closest(".step-btn")) return;
          const site = card.dataset.site;
          if (site) {
            this.audio.play("click");
            this.sim.selectSite(site);
          }
        });
      });
      document.querySelectorAll(".step-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.audio.unlockAndStartBgm();
          const site = btn.dataset.site;
          const action = btn.dataset.action;
          if (!site || !action) return;
          const ok = this.sim.assignCrew(site, action === "inc" ? 1 : -1);
          if (ok) this.audio.play("click");
        });
      });
      this.btnBarge.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        if (this.sim.dispatchBarge()) {
          this.audio.play("splash");
        }
      });
      this.btnRation.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const on = this.sim.toggleEmergencyRations();
        this.audio.play(on ? "warning" : "click");
      });
      window.addEventListener("keydown", (e) => {
        const snap = this.sim.getSnapshot();
        if (snap.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          if (this.sceneReady) {
            e.preventDefault();
            this.btnStart.click();
          }
          return;
        }
        if (snap.screen !== "playing") return;
        if (e.key === " ") {
          e.preventDefault();
          this.sim.togglePause();
        } else if (e.key === "1") {
          this.sim.selectSite("quarry");
        } else if (e.key === "2") {
          this.sim.selectSite("harbor");
        } else if (e.key === "3") {
          this.sim.selectSite("bakery");
        } else if (e.key === "4") {
          this.sim.selectSite("pyramid");
        } else if (e.key === "+" || e.key === "=" || e.key === "ArrowUp") {
          if (this.sim.assignCrew(snap.selectedSite, 1)) this.audio.play("click");
        } else if (e.key === "-" || e.key === "_" || e.key === "ArrowDown") {
          if (this.sim.assignCrew(snap.selectedSite, -1)) this.audio.play("click");
        } else if (e.key.toLowerCase() === "b") {
          if (this.sim.dispatchBarge()) this.audio.play("splash");
        } else if (e.key.toLowerCase() === "e") {
          const on = this.sim.toggleEmergencyRations();
          this.audio.play(on ? "warning" : "click");
        }
      });
    }
    render(snap) {
      const isPlaying = snap.screen === "playing";
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.topHud.classList.toggle("hidden", !isPlaying);
      this.bottomArea.classList.toggle("hidden", !isPlaying);
      this.endOverlay.classList.toggle("hidden", snap.screen !== "gameover");
      if (snap.screen === "gameover") {
        this.endKicker.textContent = snap.victory ? "Pharaoh\u2019s Jubilee Triumph" : "Project Halted";
        this.endTitle.textContent = snap.victory ? "Monument Complete!" : "Jubilee Missed";
        this.endDesc.textContent = snap.endReason;
        this.sumScore.textContent = String(snap.score);
        this.sumBest.textContent = String(snap.bestScore);
        this.sumDays.textContent = `${snap.daysLeft}d`;
        this.sumInsp.textContent = `${snap.inspectionsPassed}/${snap.inspectionsTotal}`;
        return;
      }
      if (!isPlaying) return;
      this.seasonName.textContent = snap.seasonLabel;
      this.seasonEffect.textContent = snap.seasonEffect;
      this.seasonDot.style.background = snap.season === "akhet" ? "#34a8c7" : snap.season === "peret" ? "#4da866" : "#eab949";
      this.statDays.textContent = `${snap.daysLeft}d`;
      this.statDays.className = `stat-val ${snap.daysLeft <= 15 ? "danger" : ""}`;
      this.statProgress.textContent = `${snap.completionPct}%`;
      this.progressFill.style.width = `${snap.completionPct}%`;
      this.statStone.textContent = String(snap.stone);
      this.statStone.className = `stat-val ${snap.stone < 10 ? "warn" : ""}`;
      this.statRations.textContent = String(snap.rations);
      this.statRations.className = `stat-val ${snap.rations <= 5 ? "danger" : snap.rations < 20 ? "warn" : ""}`;
      this.statMorale.textContent = `${snap.morale}%`;
      this.statMorale.className = `stat-val ${snap.morale < 35 ? "danger" : snap.morale < 60 ? "warn" : "good"}`;
      this.statIdle.textContent = `${snap.restingCrews}/${snap.totalCrews}`;
      this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
      this.btnSpeed.classList.toggle("active", snap.speedMultiplier === 2);
      this.btnPause.textContent = snap.paused ? "Resume" : "Pause";
      this.btnPause.classList.toggle("active", snap.paused);
      const muted = this.audio.isMuted();
      this.btnMute.textContent = muted ? "Muted" : "SFX";
      this.btnMute.classList.toggle("active", muted);
      if (snap.activeEvent.type !== "none") {
        this.eventBanner.className = snap.activeEvent.type;
        this.eventBanner.textContent = `${snap.activeEvent.title} \u2014 ${snap.activeEvent.detail}`;
        this.eventBanner.classList.remove("hidden");
      } else if (snap.haulersHalted) {
        this.eventBanner.className = "alert";
        this.eventBanner.textContent = `ALERT: ${snap.haltReason}!`;
        this.eventBanner.classList.remove("hidden");
      } else {
        this.eventBanner.classList.add("hidden");
      }
      const sites = ["quarry", "harbor", "bakery", "pyramid"];
      for (const s of sites) {
        const card = document.querySelector(`.site-card[data-site="${s}"]`);
        if (card) {
          card.classList.toggle("selected", snap.selectedSite === s);
          const halted = s === "pyramid" && snap.haulersHalted || s !== "bakery" && snap.activeEvent.type === "sandstorm";
          card.classList.toggle("halted", halted);
        }
        const countEl = document.getElementById(`crew-${s}`);
        if (countEl) countEl.textContent = String(snap.crews[s]);
        const statusEl = document.getElementById(`status-${s}`);
        if (statusEl) {
          if (s === "quarry") statusEl.textContent = `+${snap.rates.quarryStonePerDay}/d`;
          else if (s === "harbor") statusEl.textContent = `+${snap.rates.harborStonePerDay}/d`;
          else if (s === "bakery") {
            const net = Math.round((snap.rates.bakeryRationsPerDay - snap.rates.rationDrainPerDay) * 10) / 10;
            statusEl.textContent = `${net >= 0 ? "+" : ""}${net}/d`;
          } else {
            statusEl.textContent = `Tier ${snap.pyramidTier + 1}/5`;
          }
        }
        const incBtn = document.querySelector(
          `.step-btn[data-site="${s}"][data-action="inc"]`
        );
        const decBtn = document.querySelector(
          `.step-btn[data-site="${s}"][data-action="dec"]`
        );
        if (incBtn) incBtn.disabled = snap.restingCrews <= 0;
        if (decBtn) decBtn.disabled = snap.crews[s] <= 0;
      }
      const isSandstorm = snap.activeEvent.type === "sandstorm";
      const bargeReady = snap.bargeCooldown <= 0 && !isSandstorm;
      this.btnBarge.disabled = !bargeReady;
      this.btnBarge.classList.toggle("barge-ready", bargeReady);
      this.bargeSub.textContent = isSandstorm ? "Storm Halt" : bargeReady ? "Ready (+Stone)" : `Wait ${snap.bargeCooldown}s`;
      this.btnRation.classList.toggle("ration-on", snap.emergencyRations);
      this.rationSub.textContent = snap.emergencyRations ? "ACTIVE (-Morale)" : "OFF (Emergency)";
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new PyramidSim();
    const audio = new GameAudio();
    void audio.preload();
    const savedBest = await loadState("pyramid_best_score", 0);
    sim.setBestScore(savedBest);
    const ui = new UiController(sim, audio);
    const scene = new GizaScene();
    scene.configure(sim, {
      onReady: () => {
        ui.markSceneReady();
        ui.render(sim.getSnapshot());
      },
      onSiteClicked: (site) => {
        audio.unlockAndStartBgm();
        const snap = sim.getSnapshot();
        if (snap.screen !== "playing") return;
        audio.play("click");
        sim.selectSite(site);
      }
    });
    sim.on("stateChanged", (snap) => {
      ui.render(snap);
      syncWindowGameHandle();
    });
    sim.on("bargeArrived", () => audio.play("splash", { volume: 0.6 }));
    sim.on("blockPlaced", () => audio.play("chisel", { volume: 0.42, minGapMs: 320 }));
    sim.on("tierCompleted", () => audio.play("tier", { volume: 0.72 }));
    sim.on("sandstormStarted", () => audio.play("sandstorm", { volume: 0.7 }));
    sim.on("floodStarted", () => audio.play("splash", { volume: 0.75 }));
    sim.on("warning", () => audio.play("warning", { volume: 0.55, minGapMs: 1800 }));
    sim.on("inspectionResult", (passed) => {
      audio.play(passed ? "fanfare" : "warning", { volume: 0.75 });
    });
    sim.on("gameOver", (_victory, snap) => {
      audio.play(snap.victory ? "fanfare" : "warning", { volume: 0.8 });
      void saveState("pyramid_best_score", snap.bestScore);
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#d8b577",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      sim.setPaused(true);
    });
    function syncWindowGameHandle() {
      const snap = sim.getSnapshot();
      window.game = {
        state: {
          screen: snap.screen,
          score: snap.score,
          lives: snap.morale,
          player: {
            x: 1245,
            y: 565,
            selectedSite: snap.selectedSite
          },
          sim: snap
        },
        sim(seconds) {
          const steps = Math.max(1, Math.ceil(seconds / 0.1));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            sim.step(dt);
          }
          syncWindowGameHandle();
        },
        pause() {
          sim.setPaused(true);
        },
        resume() {
          sim.setPaused(false);
        },
        startGame(style) {
          sim.startNewRun(style ?? snap.style);
        },
        assignCrew(site, delta) {
          return sim.assignCrew(site, delta);
        },
        dispatchBarge() {
          return sim.dispatchBarge();
        },
        toggleEmergencyRations() {
          return sim.toggleEmergencyRations();
        }
      };
    }
    syncWindowGameHandle();
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXN0ajdmZS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW0udHMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBHaXphU2NlbmUgfSBmcm9tICcuL3NjZW5lJztcbmltcG9ydCB7IFB5cmFtaWRTaW0gfSBmcm9tICcuL3NpbSc7XG5pbXBvcnQgeyBVaUNvbnRyb2xsZXIgfSBmcm9tICcuL3VpJztcbmltcG9ydCB0eXBlIHsgUHlyYW1pZFN0eWxlLCBTaXRlSWQgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgbG9jYWwgb2ZmbGluZSBmb250cyBiZWZvcmUgaW5pdGlhbGl6aW5nIGNhbnZhcyB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cz8ucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsYmFjayB0byBzeXN0ZW0gZm9udHMgaWYgdW5hdmFpbGFibGVcbiAgICB9XG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgUHlyYW1pZFNpbSgpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgLy8gSHlkcmF0ZSBwZXJzaXN0ZW50IGJlc3Qgc2NvcmUgc2FmZWx5XG4gIGNvbnN0IHNhdmVkQmVzdCA9IGF3YWl0IGxvYWRTdGF0ZTxudW1iZXI+KCdweXJhbWlkX2Jlc3Rfc2NvcmUnLCAwKTtcbiAgc2ltLnNldEJlc3RTY29yZShzYXZlZEJlc3QpO1xuXG4gIGNvbnN0IHVpID0gbmV3IFVpQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcbiAgY29uc3Qgc2NlbmUgPSBuZXcgR2l6YVNjZW5lKCk7XG5cbiAgc2NlbmUuY29uZmlndXJlKHNpbSwge1xuICAgIG9uUmVhZHk6ICgpID0+IHtcbiAgICAgIHVpLm1hcmtTY2VuZVJlYWR5KCk7XG4gICAgICB1aS5yZW5kZXIoc2ltLmdldFNuYXBzaG90KCkpO1xuICAgIH0sXG4gICAgb25TaXRlQ2xpY2tlZDogKHNpdGU6IFNpdGVJZCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBhdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgc2ltLnNlbGVjdFNpdGUoc2l0ZSk7XG4gICAgfSxcbiAgfSk7XG5cbiAgLy8gV2lyZSBhdWRpbyBmZWVkYmFjayB0byBzaW11bGF0aW9uIGV2ZW50c1xuICBzaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIChzbmFwKSA9PiB7XG4gICAgdWkucmVuZGVyKHNuYXApO1xuICAgIHN5bmNXaW5kb3dHYW1lSGFuZGxlKCk7XG4gIH0pO1xuICBzaW0ub24oJ2JhcmdlQXJyaXZlZCcsICgpID0+IGF1ZGlvLnBsYXkoJ3NwbGFzaCcsIHsgdm9sdW1lOiAwLjYgfSkpO1xuICBzaW0ub24oJ2Jsb2NrUGxhY2VkJywgKCkgPT4gYXVkaW8ucGxheSgnY2hpc2VsJywgeyB2b2x1bWU6IDAuNDIsIG1pbkdhcE1zOiAzMjAgfSkpO1xuICBzaW0ub24oJ3RpZXJDb21wbGV0ZWQnLCAoKSA9PiBhdWRpby5wbGF5KCd0aWVyJywgeyB2b2x1bWU6IDAuNzIgfSkpO1xuICBzaW0ub24oJ3NhbmRzdG9ybVN0YXJ0ZWQnLCAoKSA9PiBhdWRpby5wbGF5KCdzYW5kc3Rvcm0nLCB7IHZvbHVtZTogMC43IH0pKTtcbiAgc2ltLm9uKCdmbG9vZFN0YXJ0ZWQnLCAoKSA9PiBhdWRpby5wbGF5KCdzcGxhc2gnLCB7IHZvbHVtZTogMC43NSB9KSk7XG4gIHNpbS5vbignd2FybmluZycsICgpID0+IGF1ZGlvLnBsYXkoJ3dhcm5pbmcnLCB7IHZvbHVtZTogMC41NSwgbWluR2FwTXM6IDE4MDAgfSkpO1xuICBzaW0ub24oJ2luc3BlY3Rpb25SZXN1bHQnLCAocGFzc2VkKSA9PiB7XG4gICAgYXVkaW8ucGxheShwYXNzZWQgPyAnZmFuZmFyZScgOiAnd2FybmluZycsIHsgdm9sdW1lOiAwLjc1IH0pO1xuICB9KTtcbiAgc2ltLm9uKCdnYW1lT3ZlcicsIChfdmljdG9yeSwgc25hcCkgPT4ge1xuICAgIGF1ZGlvLnBsYXkoc25hcC52aWN0b3J5ID8gJ2ZhbmZhcmUnIDogJ3dhcm5pbmcnLCB7IHZvbHVtZTogMC44IH0pO1xuICAgIHZvaWQgc2F2ZVN0YXRlKCdweXJhbWlkX2Jlc3Rfc2NvcmUnLCBzbmFwLmJlc3RTY29yZSk7XG4gIH0pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2Q4YjU3NycsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW3NjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgfSk7XG5cbiAgZnVuY3Rpb24gc3luY1dpbmRvd0dhbWVIYW5kbGUoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiBzbmFwLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHNuYXAuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBzbmFwLm1vcmFsZSxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgeDogMTI0NSxcbiAgICAgICAgICB5OiA1NjUsXG4gICAgICAgICAgc2VsZWN0ZWRTaXRlOiBzbmFwLnNlbGVjdGVkU2l0ZSxcbiAgICAgICAgfSxcbiAgICAgICAgc2ltOiBzbmFwLFxuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMSkpO1xuICAgICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgICB9XG4gICAgICAgIHN5bmNXaW5kb3dHYW1lSGFuZGxlKCk7XG4gICAgICB9LFxuICAgICAgcGF1c2UoKSB7XG4gICAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICB9LFxuICAgICAgcmVzdW1lKCkge1xuICAgICAgICBzaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICAgIH0sXG4gICAgICBzdGFydEdhbWUoc3R5bGU/OiBQeXJhbWlkU3R5bGUpIHtcbiAgICAgICAgc2ltLnN0YXJ0TmV3UnVuKHN0eWxlID8/IHNuYXAuc3R5bGUpO1xuICAgICAgfSxcbiAgICAgIGFzc2lnbkNyZXcoc2l0ZTogU2l0ZUlkLCBkZWx0YTogbnVtYmVyKSB7XG4gICAgICAgIHJldHVybiBzaW0uYXNzaWduQ3JldyhzaXRlLCBkZWx0YSk7XG4gICAgICB9LFxuICAgICAgZGlzcGF0Y2hCYXJnZSgpIHtcbiAgICAgICAgcmV0dXJuIHNpbS5kaXNwYXRjaEJhcmdlKCk7XG4gICAgICB9LFxuICAgICAgdG9nZ2xlRW1lcmdlbmN5UmF0aW9ucygpIHtcbiAgICAgICAgcmV0dXJuIHNpbS50b2dnbGVFbWVyZ2VuY3lSYXRpb25zKCk7XG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBzeW5jV2luZG93R2FtZUhhbmRsZSgpO1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ2NoaXNlbCdcbiAgfCAnc3BsYXNoJ1xuICB8ICdzYW5kc3Rvcm0nXG4gIHwgJ2ZhbmZhcmUnXG4gIHwgJ2NsaWNrJ1xuICB8ICd3YXJuaW5nJ1xuICB8ICd0aWVyJztcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgbWdyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdweXJhbWlkX3N1cHBseV9jaGllZl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDgwLFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tZ3IubG9hZCh7XG4gICAgICBiZ21fbmlsZTogJ2Fzc2V0cy9hdWRpby9iZ21fbmlsZS5tcDMnLFxuICAgICAgY2hpc2VsOiAnYXNzZXRzL2F1ZGlvL3NmeF9jaGlzZWwud2F2JyxcbiAgICAgIHNwbGFzaDogJ2Fzc2V0cy9hdWRpby9zZnhfc3BsYXNoLndhdicsXG4gICAgICBzYW5kc3Rvcm06ICdhc3NldHMvYXVkaW8vc2Z4X3NhbmRzdG9ybS53YXYnLFxuICAgICAgZmFuZmFyZTogJ2Fzc2V0cy9hdWRpby9zZnhfZmFuZmFyZS53YXYnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICB3YXJuaW5nOiAnYXNzZXRzL2F1ZGlvL3NmeF93YXJuaW5nLndhdicsXG4gICAgICB0aWVyOiAnYXNzZXRzL2F1ZGlvL3NmeF90aWVyLndhdicsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB2b2lkIHRoaXMubWdyLnVubG9jaygpLnRoZW4oKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtX25pbGUnLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlcjsgbWluR2FwTXM/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoa2V5LCB7XG4gICAgICB2b2x1bWU6IG9wdHM/LnZvbHVtZSA/PyAwLjY1LFxuICAgICAgaml0dGVyOiBvcHRzPy5qaXR0ZXIgPz8gMC4wNixcbiAgICAgIG1pbkdhcE1zOiBvcHRzPy5taW5HYXBNcyA/PyA5MCxcbiAgICB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IuZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHR5cGUgeyBQeXJhbWlkU2ltIH0gZnJvbSAnLi9zaW0nO1xuaW1wb3J0IHR5cGUgeyBTaW1TbmFwc2hvdCwgU2l0ZUlkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFdPUkxEX1cgPSAyMDQ4O1xuY29uc3QgV09STERfSCA9IDEwMjQ7XG5cbmludGVyZmFjZSBTaXRlVmlzdWFsIHtcbiAgaWQ6IFNpdGVJZDtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBoYWxvOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgYmFkZ2VUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuaW50ZXJmYWNlIFdvcmtlckhhdWxlciB7XG4gIHJvdXRlOiAncXVhcnJ5JyB8ICdoYXJib3InIHwgJ2Jha2VyeSc7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBheDogbnVtYmVyO1xuICBheTogbnVtYmVyO1xuICBieDogbnVtYmVyO1xuICBieTogbnVtYmVyO1xuICB0OiBudW1iZXI7XG4gIGRpcjogMSB8IC0xO1xuICBzcGVlZDogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQmFyZ2VWaXN1YWwge1xuICBpZDogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgd2FrZTogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG4gIGNhcmdvVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBHaXphU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFB5cmFtaWRTaW07XG4gIHByaXZhdGUgb25SZWFkeUNhbGxiYWNrPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblNpdGVDbGlja2VkPzogKHNpdGU6IFNpdGVJZCkgPT4gdm9pZDtcblxuICBwcml2YXRlIHNpdGVzOiBNYXA8U2l0ZUlkLCBTaXRlVmlzdWFsPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBweXJhbWlkU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGFyY2hpdGVjdFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBjYW1wU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNhbXBCYWRnZUJnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBjYW1wQmFkZ2VUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgcHJpdmF0ZSBoYXVsZXJzOiBXb3JrZXJIYXVsZXJbXSA9IFtdO1xuICBwcml2YXRlIGJhcmdlVmlzdWFsczogTWFwPG51bWJlciwgQmFyZ2VWaXN1YWw+ID0gbmV3IE1hcCgpO1xuXG4gIHByaXZhdGUgZmxvb2RPdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNhbmRzdG9ybU92ZXJsYXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHNhbmRTdHJlYWtzOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlW10gPSBbXTtcbiAgcHJpdmF0ZSBkdXN0UGFydGljbGVzOiBBcnJheTx7XG4gICAgb2JqOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICAgIHZ4OiBudW1iZXI7XG4gICAgdnk6IG51bWJlcjtcbiAgICBsaWZlOiBudW1iZXI7XG4gICAgbWF4TGlmZTogbnVtYmVyO1xuICB9PiA9IFtdO1xuXG4gIHByaXZhdGUgbGFzdFNuYXA6IFNpbVNuYXBzaG90IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIGR1c3RUaW1lciA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdHaXphU2NlbmUnIH0pO1xuICB9XG5cbiAgY29uZmlndXJlKFxuICAgIHNpbTogUHlyYW1pZFNpbSxcbiAgICBvcHRzOiB7IG9uUmVhZHk/OiAoKSA9PiB2b2lkOyBvblNpdGVDbGlja2VkPzogKHNpdGU6IFNpdGVJZCkgPT4gdm9pZCB9XG4gICk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25SZWFkeUNhbGxiYWNrID0gb3B0cy5vblJlYWR5O1xuICAgIHRoaXMub25TaXRlQ2xpY2tlZCA9IG9wdHMub25TaXRlQ2xpY2tlZDtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19naXphJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9naXphX3BsYXRlYXUucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdweXJhbWlkX3N0ZXBwZWQnLCAnYXNzZXRzL3Nwcml0ZXMvcHlyYW1pZF9zdGVwcGVkXzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncHlyYW1pZF9zbW9vdGgnLCAnYXNzZXRzL3Nwcml0ZXMvcHlyYW1pZF9zbW9vdGgucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdxdWFycnknLCAnYXNzZXRzL3Nwcml0ZXMvcXVhcnJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmFrZXJ5JywgJ2Fzc2V0cy9zcHJpdGVzL2Jha2VyeS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hhcmJvcicsICdhc3NldHMvc3ByaXRlcy9oYXJib3IucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYW1wJywgJ2Fzc2V0cy9zcHJpdGVzL2NhbXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYXJnZScsICdhc3NldHMvc3ByaXRlcy9iYXJnZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2FyY2hpdGVjdCcsICdhc3NldHMvc3ByaXRlcy9hcmNoaXRlY3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3b3JrZXJfdGVhbScsICdhc3NldHMvc3ByaXRlcy93b3JrZXJfdGVhbS5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5oYXVsZXJzID0gW107XG4gICAgdGhpcy5iYXJnZVZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLnNhbmRTdHJlYWtzID0gW107XG4gICAgdGhpcy5kdXN0UGFydGljbGVzID0gW107XG4gICAgdGhpcy5hbmltVGltZSA9IDA7XG4gICAgdGhpcy5kdXN0VGltZXIgPSAwO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCB0ZXJyYWluXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5pbWFnZShXT1JMRF9XIC8gMiwgV09STERfSCAvIDIsICdiZ19naXphJyk7XG4gICAgYmcuc2V0RGlzcGxheVNpemUoV09STERfVywgV09STERfSCk7XG4gICAgYmcuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgZHVzdHkgaGF1bGluZyB0cmFpbHMgZHJhd24gZGlyZWN0bHkgb250byB0aGUgcGxhdGVhdVxuICAgIGNvbnN0IHRyYWlscyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdHJhaWxzLnNldERlcHRoKDIpO1xuICAgIHRyYWlscy5saW5lU3R5bGUoMTgsIDB4YzlhMDVkLCAwLjM0KTtcbiAgICB0cmFpbHMuYmVnaW5QYXRoKCk7XG4gICAgdHJhaWxzLm1vdmVUbyg1MDAsIDM1NSk7XG4gICAgdHJhaWxzLmxpbmVUbyg5NDAsIDQ3MCk7XG4gICAgdHJhaWxzLm1vdmVUbygxNDMwLCA2NDApO1xuICAgIHRyYWlscy5saW5lVG8oMTAzMCwgNDg1KTtcbiAgICB0cmFpbHMubW92ZVRvKDU4MCwgNjUwKTtcbiAgICB0cmFpbHMubGluZVRvKDg4MCwgNzYwKTtcbiAgICB0cmFpbHMubGluZVRvKDk1MCwgNTIwKTtcbiAgICB0cmFpbHMuc3Ryb2tlUGF0aCgpO1xuXG4gICAgLy8gMi4gRmxvb2Qgd2F0ZXIgc2hpbW1lciBsYXllciBvdmVyIHRoZSBOaWxlICYgbG93IHF1YXJyeVxuICAgIHRoaXMuZmxvb2RPdmVybGF5ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmZsb29kT3ZlcmxheS5zZXREZXB0aCgzKTtcbiAgICB0aGlzLmZsb29kT3ZlcmxheS5zZXRBbHBoYSgwKTtcblxuICAgIC8vIDMuIEludGVyYWN0aXZlIElzb21ldHJpYyBCdWlsZGluZ3NcbiAgICB0aGlzLmNyZWF0ZVNpdGVCdWlsZGluZygncXVhcnJ5JywgNDYwLCAzMjUsICdxdWFycnknLCAwLjkyLCAnUXVhcnJ5Jyk7XG4gICAgdGhpcy5jcmVhdGVTaXRlQnVpbGRpbmcoJ2Jha2VyeScsIDUxNSwgNjU1LCAnYmFrZXJ5JywgMC45MCwgJ0Jha2VyeScpO1xuICAgIHRoaXMuY3JlYXRlU2l0ZUJ1aWxkaW5nKCdoYXJib3InLCAxNDY1LCA2MzUsICdoYXJib3InLCAwLjkwLCAnTmlsZSBIYXJib3InKTtcblxuICAgIC8vIFB5cmFtaWQgQ29uc3RydWN0aW9uIFNpdGUgKGNlbnRlciBwbGF0ZWF1KVxuICAgIGNvbnN0IHB5ckhhbG8gPSB0aGlzLmFkZFxuICAgICAgLmVsbGlwc2UoOTY1LCA0OTUsIDM2MCwgMTgwLCAweGZmZDk3OCwgMC4xNilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGZmZDk3OCwgMC43NSlcbiAgICAgIC5zZXREZXB0aCg0KTtcbiAgICB0aGlzLnB5cmFtaWRTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDk2NSwgNDM1LCAncHlyYW1pZF9zdGVwcGVkJywgMClcbiAgICAgIC5zZXRTY2FsZSgxLjAyKVxuICAgICAgLnNldERlcHRoKDEwKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLnB5cmFtaWRTcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5vblNpdGVDbGlja2VkPy4oJ3B5cmFtaWQnKSk7XG5cbiAgICBjb25zdCBweXJCYWRnZUJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoOTY1LCAyOTUsIDE2OCwgMzAsIDB4MjIxODBmLCAwLjg4KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhlYWI5NDksIDAuOClcbiAgICAgIC5zZXREZXB0aCg0MCk7XG4gICAgY29uc3QgcHlyQmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDk2NSwgMjk1LCAnUHlyYW1pZCBcdTIwMjIgMCUnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDk3OCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNDEpO1xuXG4gICAgdGhpcy5zaXRlcy5zZXQoJ3B5cmFtaWQnLCB7XG4gICAgICBpZDogJ3B5cmFtaWQnLFxuICAgICAgeDogOTY1LFxuICAgICAgeTogNDM1LFxuICAgICAgc3ByaXRlOiB0aGlzLnB5cmFtaWRTcHJpdGUsXG4gICAgICBoYWxvOiBweXJIYWxvLFxuICAgICAgYmFkZ2VCZzogcHlyQmFkZ2VCZyxcbiAgICAgIGJhZGdlVGV4dDogcHlyQmFkZ2VUZXh0LFxuICAgIH0pO1xuXG4gICAgLy8gV29ya2VyIENhbXAgKHJlc3RpbmcgY3Jld3MpXG4gICAgdGhpcy5jYW1wU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoODk1LCA3NzUsICdjYW1wJykuc2V0U2NhbGUoMC44Nikuc2V0RGVwdGgoMTQpO1xuICAgIHRoaXMuY2FtcEJhZGdlQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSg4OTUsIDY4MiwgMTUwLCAyNiwgMHgyMjE4MGYsIDAuODQpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMSwgMHhlYWI5NDksIDAuNjUpXG4gICAgICAuc2V0RGVwdGgoMzgpO1xuICAgIHRoaXMuY2FtcEJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCg4OTUsIDY4MiwgJ0NhbXAgXHUyMDIyIDIgUmVzdGluZycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgY29sb3I6ICcjZjdlYWQxJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgzOSk7XG5cbiAgICAvLyBNYXN0ZXIgQ2hpZWYgQXJjaGl0ZWN0IG9uIFdvb2RlbiBTY2FmZm9sZCBvdmVybG9va2luZyBOaWxlICYgUHlyYW1pZFxuICAgIHRoaXMuYXJjaGl0ZWN0U3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgxMjQ1LCA1NjUsICdhcmNoaXRlY3QnKVxuICAgICAgLnNldFNjYWxlKDAuNTIpXG4gICAgICAuc2V0RGVwdGgoMjIpO1xuXG4gICAgLy8gNC4gQW5pbWF0ZWQgV29ya2VyIFRlYW1zIGhhdWxpbmcgbGltZXN0b25lIGJsb2Nrc1xuICAgIHRoaXMuY3JlYXRlSGF1bGVyKCdxdWFycnknLCA1NDAsIDM2NSwgODM1LCA0NjUsIDAuMTQsIDAuMCk7XG4gICAgdGhpcy5jcmVhdGVIYXVsZXIoJ2hhcmJvcicsIDEzNzUsIDYyNSwgMTA4NSwgNDk1LCAwLjE1LCAwLjQ1KTtcbiAgICB0aGlzLmNyZWF0ZUhhdWxlcignYmFrZXJ5JywgNjA1LCA2NjUsIDgzMCwgNzQ1LCAwLjEyLCAwLjI1KTtcblxuICAgIC8vIDUuIFNhbmRzdG9ybSBTdXJnZSB2aXN1YWwgbGF5ZXIgKHNjcmVlbi1jb3ZlcmluZyBkdXN0ICYgd2luZCBzdHJlYWtzKVxuICAgIHRoaXMuc2FuZHN0b3JtT3ZlcmxheSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKFdPUkxEX1cgLyAyLCBXT1JMRF9IIC8gMiwgV09STERfVyArIDIwMCwgV09STERfSCArIDIwMCwgMHhkODkyM2MsIDApXG4gICAgICAuc2V0RGVwdGgoNTUpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTg7IGkrKykge1xuICAgICAgY29uc3Qgc3RyZWFrID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZShcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIFdPUkxEX1cpLFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMCwgV09STERfSCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigxNDAsIDM0MCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2Vlbig0LCAxMCksXG4gICAgICAgICAgMHhmN2QyOTQsXG4gICAgICAgICAgMFxuICAgICAgICApXG4gICAgICAgIC5zZXRBbmdsZSgtMTQpXG4gICAgICAgIC5zZXREZXB0aCg1Nik7XG4gICAgICB0aGlzLnNhbmRTdHJlYWtzLnB1c2goc3RyZWFrKTtcbiAgICB9XG5cbiAgICAvLyA2LiBSZXNwb25zaXZlIENhbWVyYSBGcmFtaW5nXG4gICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIGNvbnN0IG9uUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcblxuICAgIC8vIFdpcmUgc2ltIGV2ZW50cyBmb3IgZmxvYXRpbmcgZmVlZGJhY2sgcG9wc1xuICAgIGNvbnN0IG9uQmFyZ2VBcnJpdmVkID0gKGNhcmdvOiBudW1iZXIpID0+IHtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdFRleHQoMTQ2NSwgNTY1LCBgKyR7Y2FyZ299IFN0b25lYCwgJyM3YWU1OTYnKTtcbiAgICB9O1xuICAgIGNvbnN0IG9uVGllckNvbXBsZXRlZCA9ICh0aWVyOiBudW1iZXIpID0+IHtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdFRleHQoOTY1LCAzNDUsIGBUaWVyICR7dGllciArIDF9IFJhaXNlZCFgLCAnI2ZmZDk3OCcpO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTgwLCAwLjAwMjUpO1xuICAgIH07XG4gICAgY29uc3Qgb25JbnNwZWN0aW9uID0gKHBhc3NlZDogYm9vbGVhbikgPT4ge1xuICAgICAgdGhpcy5zcGF3bkZsb2F0VGV4dChcbiAgICAgICAgMTI0NSxcbiAgICAgICAgNDc1LFxuICAgICAgICBwYXNzZWQgPyAnUm95YWwgQXBwcm92YWwhJyA6ICdWaXppZXIgV2FybmluZyEnLFxuICAgICAgICBwYXNzZWQgPyAnIzdhZTU5NicgOiAnI2ZmNmI1NydcbiAgICAgICk7XG4gICAgfTtcblxuICAgIHRoaXMuc2ltLm9uKCdiYXJnZUFycml2ZWQnLCBvbkJhcmdlQXJyaXZlZCk7XG4gICAgdGhpcy5zaW0ub24oJ3RpZXJDb21wbGV0ZWQnLCBvblRpZXJDb21wbGV0ZWQpO1xuICAgIHRoaXMuc2ltLm9uKCdpbnNwZWN0aW9uUmVzdWx0Jywgb25JbnNwZWN0aW9uKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICAgIHRoaXMuc2ltLm9mZignYmFyZ2VBcnJpdmVkJywgb25CYXJnZUFycml2ZWQpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCd0aWVyQ29tcGxldGVkJywgb25UaWVyQ29tcGxldGVkKTtcbiAgICAgIHRoaXMuc2ltLm9mZignaW5zcGVjdGlvblJlc3VsdCcsIG9uSW5zcGVjdGlvbik7XG4gICAgfSk7XG5cbiAgICB0aGlzLmFwcGx5U25hcHNob3QodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgdGhpcy5vblJlYWR5Q2FsbGJhY2s/LigpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVTaXRlQnVpbGRpbmcoXG4gICAgaWQ6IFNpdGVJZCxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHRleHR1cmU6IHN0cmluZyxcbiAgICBzY2FsZTogbnVtYmVyLFxuICAgIGxhYmVsOiBzdHJpbmdcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgaGFsbyA9IHRoaXMuYWRkXG4gICAgICAuZWxsaXBzZSh4LCB5ICsgMzYsIDIzMCwgMTE4LCAweGZmZDk3OCwgMC4xMilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGZmZDk3OCwgMC42NSlcbiAgICAgIC5zZXREZXB0aCg0KTtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHgsIHksIHRleHR1cmUpXG4gICAgICAuc2V0U2NhbGUoc2NhbGUpXG4gICAgICAuc2V0RGVwdGgoMTIpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMub25TaXRlQ2xpY2tlZD8uKGlkKSk7XG5cbiAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoeCwgeSAtIDkyLCAxNTQsIDI4LCAweDIyMTgwZiwgMC44NilcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjIsIDB4ZWFiOTQ5LCAwLjcpXG4gICAgICAuc2V0RGVwdGgoMzgpO1xuICAgIGNvbnN0IGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5IC0gOTIsIGxhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGNvbG9yOiAnI2Y3ZWFkMScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMzkpO1xuXG4gICAgdGhpcy5zaXRlcy5zZXQoaWQsIHsgaWQsIHgsIHksIHNwcml0ZSwgaGFsbywgYmFkZ2VCZywgYmFkZ2VUZXh0IH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVIYXVsZXIoXG4gICAgcm91dGU6ICdxdWFycnknIHwgJ2hhcmJvcicgfCAnYmFrZXJ5JyxcbiAgICBheDogbnVtYmVyLFxuICAgIGF5OiBudW1iZXIsXG4gICAgYng6IG51bWJlcixcbiAgICBieTogbnVtYmVyLFxuICAgIHNwZWVkOiBudW1iZXIsXG4gICAgc3RhcnRUOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkxpbmVhcihheCwgYngsIHN0YXJ0VCk7XG4gICAgY29uc3QgeSA9IFBoYXNlci5NYXRoLkxpbmVhcihheSwgYnksIHN0YXJ0VCk7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh4LCB5LCAnd29ya2VyX3RlYW0nKVxuICAgICAgLnNldFNjYWxlKDAuMzYpXG4gICAgICAuc2V0RGVwdGgoMTgpO1xuICAgIHRoaXMuaGF1bGVycy5wdXNoKHtcbiAgICAgIHJvdXRlLFxuICAgICAgc3ByaXRlLFxuICAgICAgYXgsXG4gICAgICBheSxcbiAgICAgIGJ4LFxuICAgICAgYnksXG4gICAgICB0OiBzdGFydFQsXG4gICAgICBkaXI6IDEsXG4gICAgICBzcGVlZCxcbiAgICAgIHBoYXNlOiBzdGFydFQgKiBNYXRoLlBJICogMixcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FtZXJhTGF5b3V0KHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzPy5tYWluO1xuICAgIGlmICghY2FtIHx8IHdpZHRoIDw9IDAgfHwgaGVpZ2h0IDw9IDApIHJldHVybjtcbiAgICAvLyBDb3ZlciB2aWV3cG9ydCBjbGVhbmx5IHdoaWxlIGtlZXBpbmcgYWxsIDUga2V5IHdvcmtzaXRlcyBjb21mb3J0YWJseSBpbnNpZGUgdGhlIGZyYW1lXG4gICAgY29uc3QgZml0VyA9IHdpZHRoIC8gMTcyMDtcbiAgICBjb25zdCBmaXRIID0gaGVpZ2h0IC8gOTQwO1xuICAgIGNvbnN0IGNvdmVyVyA9IHdpZHRoIC8gV09STERfVztcbiAgICBjb25zdCBjb3ZlckggPSBoZWlnaHQgLyBXT1JMRF9IO1xuICAgIGNvbnN0IHpvb20gPSBNYXRoLm1heChNYXRoLm1pbihmaXRXLCBmaXRIKSwgTWF0aC5tYXgoY292ZXJXLCBjb3ZlckgpICogMC45Nik7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKDEwMTUsIDUzMCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtc2c6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBtc2csIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjJweCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMWMxMjA4JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDY1KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIDU0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTUwMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBhcHBseVNuYXBzaG90KHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5sYXN0U25hcCA9IHNuYXA7XG4gICAgaWYgKCF0aGlzLnB5cmFtaWRTcHJpdGUgfHwgIXRoaXMucHlyYW1pZFNwcml0ZS5hY3RpdmUpIHJldHVybjtcblxuICAgIC8vIFVwZGF0ZSBQeXJhbWlkIFZpc3VhbCAoU3RlcHBlZCA0IHN0YWdlcyBvciBTbW9vdGgtQ2FzZWQgZmluYWxlKVxuICAgIGlmIChzbmFwLnN0eWxlID09PSAnc21vb3RoJyAmJiBzbmFwLmNvbXBsZXRpb25QY3QgPj0gOTUpIHtcbiAgICAgIGlmICh0aGlzLnB5cmFtaWRTcHJpdGUudGV4dHVyZS5rZXkgIT09ICdweXJhbWlkX3Ntb290aCcpIHtcbiAgICAgICAgdGhpcy5weXJhbWlkU3ByaXRlLnNldFRleHR1cmUoJ3B5cmFtaWRfc21vb3RoJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLnB5cmFtaWRTcHJpdGUudGV4dHVyZS5rZXkgIT09ICdweXJhbWlkX3N0ZXBwZWQnKSB7XG4gICAgICAgIHRoaXMucHlyYW1pZFNwcml0ZS5zZXRUZXh0dXJlKCdweXJhbWlkX3N0ZXBwZWQnLCAwKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGZyYW1lID1cbiAgICAgICAgc25hcC5jb21wbGV0aW9uUGN0ID49IDk1XG4gICAgICAgICAgPyAzXG4gICAgICAgICAgOiBzbmFwLmNvbXBsZXRpb25QY3QgPj0gNjJcbiAgICAgICAgICA/IDJcbiAgICAgICAgICA6IHNuYXAuY29tcGxldGlvblBjdCA+PSAyNlxuICAgICAgICAgID8gMVxuICAgICAgICAgIDogMDtcbiAgICAgIGlmICh0aGlzLnB5cmFtaWRTcHJpdGUuZnJhbWUubmFtZSAhPT0gU3RyaW5nKGZyYW1lKSkge1xuICAgICAgICB0aGlzLnB5cmFtaWRTcHJpdGUuc2V0RnJhbWUoZnJhbWUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBTaXRlIEJhZGdlcyAmIFNlbGVjdGlvbiBIYWxvc1xuICAgIGNvbnN0IGlzRmxvb2QgPSBzbmFwLnNlYXNvbiA9PT0gJ2FraGV0JyB8fCBzbmFwLmFjdGl2ZUV2ZW50LnR5cGUgPT09ICdmbG9vZCc7XG4gICAgY29uc3QgaXNTYW5kc3Rvcm0gPSBzbmFwLmFjdGl2ZUV2ZW50LnR5cGUgPT09ICdzYW5kc3Rvcm0nO1xuICAgIGNvbnN0IHNob3dCYWRnZXMgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuXG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy5zaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IHNlbGVjdGVkID0gc25hcC5zZWxlY3RlZFNpdGUgPT09IGlkICYmIHNob3dCYWRnZXM7XG4gICAgICB2aXMuaGFsby5zZXRBbHBoYShzZWxlY3RlZCA/IDAuMzQgOiAwLjA4KTtcbiAgICAgIHZpcy5oYWxvLnNldFN0cm9rZVN0eWxlKHNlbGVjdGVkID8gNCA6IDIsIHNlbGVjdGVkID8gMHhmZmQ5NzggOiAweGVhYjk0OSwgc2VsZWN0ZWQgPyAwLjk1IDogMC40KTtcbiAgICAgIHZpcy5iYWRnZUJnLnNldFZpc2libGUoc2hvd0JhZGdlcyk7XG4gICAgICB2aXMuYmFkZ2VUZXh0LnNldFZpc2libGUoc2hvd0JhZGdlcyk7XG5cbiAgICAgIGlmIChpZCA9PT0gJ3F1YXJyeScpIHtcbiAgICAgICAgY29uc3QgdGFnID0gaXNTYW5kc3Rvcm1cbiAgICAgICAgICA/ICdTVE9STSBIQUxUJ1xuICAgICAgICAgIDogaXNGbG9vZFxuICAgICAgICAgID8gJ0ZMT09ERUQnXG4gICAgICAgICAgOiBgJHtzbmFwLmNyZXdzLnF1YXJyeX0gQ3Jld3NgO1xuICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoYFF1YXJyeSBcdTIwMjIgJHt0YWd9YCk7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0Q29sb3IoaXNTYW5kc3Rvcm0gfHwgaXNGbG9vZCA/ICcjZmZhZDQyJyA6ICcjZjdlYWQxJyk7XG4gICAgICB9IGVsc2UgaWYgKGlkID09PSAnaGFyYm9yJykge1xuICAgICAgICBjb25zdCB0YWcgPSBpc1NhbmRzdG9ybVxuICAgICAgICAgID8gJ1NUT1JNIEhBTFQnXG4gICAgICAgICAgOiBpc0Zsb29kXG4gICAgICAgICAgPyBgJHtzbmFwLmNyZXdzLmhhcmJvcn0gQ3Jld3MgKCtGYXN0KWBcbiAgICAgICAgICA6IGAke3NuYXAuY3Jld3MuaGFyYm9yfSBDcmV3c2A7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dChgSGFyYm9yIFx1MjAyMiAke3RhZ31gKTtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRDb2xvcihpc0Zsb29kID8gJyM3YWU1ZmYnIDogaXNTYW5kc3Rvcm0gPyAnI2ZmYWQ0MicgOiAnI2Y3ZWFkMScpO1xuICAgICAgfSBlbHNlIGlmIChpZCA9PT0gJ2Jha2VyeScpIHtcbiAgICAgICAgY29uc3QgdGFnID0gc25hcC5lbWVyZ2VuY3lSYXRpb25zID8gJ1NFRUQgUkFUSU9OJyA6IGAke3NuYXAuY3Jld3MuYmFrZXJ5fSBDcmV3c2A7XG4gICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dChgQmFrZXJ5IFx1MjAyMiAke3RhZ31gKTtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRDb2xvcihzbmFwLmVtZXJnZW5jeVJhdGlvbnMgPyAnI2ZmYWQ0MicgOiAnI2Y3ZWFkMScpO1xuICAgICAgfSBlbHNlIGlmIChpZCA9PT0gJ3B5cmFtaWQnKSB7XG4gICAgICAgIGNvbnN0IHRhZyA9IHNuYXAuaGF1bGVyc0hhbHRlZCA/ICdIQUxURUQhJyA6IGAke3NuYXAuY29tcGxldGlvblBjdH0lYDtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KGBQeXJhbWlkIFx1MjAyMiAke3RhZ31gKTtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRDb2xvcihzbmFwLmhhdWxlcnNIYWx0ZWQgPyAnI2ZmNmI1NycgOiAnI2ZmZDk3OCcpO1xuICAgICAgICBjb25zdCBiYWRnZVkgPSBzbmFwLmNvbXBsZXRpb25QY3QgPj0gNjIgPyAyNzAgOiBzbmFwLmNvbXBsZXRpb25QY3QgPj0gMjYgPyAzMDAgOiAzMzU7XG4gICAgICAgIHZpcy5iYWRnZUJnLnNldFkoYmFkZ2VZKTtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRZKGJhZGdlWSk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGZpdHRlZFcgPSBNYXRoLm1heCgxNDYsIE1hdGguY2VpbCh2aXMuYmFkZ2VUZXh0LndpZHRoKSArIDI0KTtcbiAgICAgIHZpcy5iYWRnZUJnLnNldFNpemUoZml0dGVkVywgMjgpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmNhbXBCYWRnZVRleHQpIHtcbiAgICAgIHRoaXMuY2FtcEJhZGdlQmcuc2V0VmlzaWJsZShzaG93QmFkZ2VzKTtcbiAgICAgIHRoaXMuY2FtcEJhZGdlVGV4dC5zZXRWaXNpYmxlKHNob3dCYWRnZXMpO1xuICAgICAgdGhpcy5jYW1wQmFkZ2VUZXh0LnNldFRleHQoYENhbXAgXHUyMDIyICR7c25hcC5yZXN0aW5nQ3Jld3N9IFJlc3RpbmdgKTtcbiAgICB9XG5cbiAgICAvLyBTeW5jIE5pbGUgQmFyZ2VzXG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgZm9yIChjb25zdCBiIG9mIHNuYXAuYmFyZ2VzKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKGIuaWQpO1xuICAgICAgbGV0IHZpcyA9IHRoaXMuYmFyZ2VWaXN1YWxzLmdldChiLmlkKTtcbiAgICAgIGlmICghdmlzKSB7XG4gICAgICAgIGNvbnN0IHdha2UgPSB0aGlzLmFkZFxuICAgICAgICAgIC5lbGxpcHNlKDAsIDAsIDEyOCwgNDIsIDB4ZmZmZmZmLCAwLjI1KVxuICAgICAgICAgIC5zZXRBbmdsZSgtMjgpXG4gICAgICAgICAgLnNldERlcHRoKDE1KTtcbiAgICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UoMCwgMCwgJ2JhcmdlJylcbiAgICAgICAgICAuc2V0U2NhbGUoMC40NilcbiAgICAgICAgICAuc2V0RGVwdGgoMTYpXG4gICAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMub25TaXRlQ2xpY2tlZD8uKCdoYXJib3InKSk7XG4gICAgICAgIGNvbnN0IGNhcmdvVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQoMCwgMCwgYCske2IuY2FyZ299YCwge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgICBjb2xvcjogJyNmZmY0ZDInLFxuICAgICAgICAgICAgc3Ryb2tlOiAnIzFiMTQwZCcsXG4gICAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMjYpO1xuICAgICAgICB2aXMgPSB7IGlkOiBiLmlkLCBzcHJpdGUsIHdha2UsIGNhcmdvVGV4dCB9O1xuICAgICAgICB0aGlzLmJhcmdlVmlzdWFscy5zZXQoYi5pZCwgdmlzKTtcbiAgICAgIH1cblxuICAgICAgLy8gUml2ZXIgcGF0aCBjZW50ZXJlZCBpbiB0dXJxdW9pc2UgTmlsZSBjaGFubmVsOiAoMjA1MCwgNDQ1KSAtPiBoYXJib3IgKDE1NzAsIDczNSkgLT4gZXhpdCAoOTgwLCAxMDU1KVxuICAgICAgY29uc3QgcCA9IGIucHJvZ3Jlc3M7XG4gICAgICBsZXQgYng6IG51bWJlcjtcbiAgICAgIGxldCBieTogbnVtYmVyO1xuICAgICAgaWYgKHAgPD0gMS4wKSB7XG4gICAgICAgIGJ4ID0gUGhhc2VyLk1hdGguTGluZWFyKDIwNTAsIDE1NzAsIHApO1xuICAgICAgICBieSA9IFBoYXNlci5NYXRoLkxpbmVhcig0NDUsIDczNSwgcCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBieCA9IFBoYXNlci5NYXRoLkxpbmVhcigxNTcwLCA5ODAsIHAgLSAxLjApO1xuICAgICAgICBieSA9IFBoYXNlci5NYXRoLkxpbmVhcig3MzUsIDEwNTUsIHAgLSAxLjApO1xuICAgICAgfVxuICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDMuNCArIGIuaWQgKiAxLjcpICogNDtcbiAgICAgIHZpcy5zcHJpdGUuc2V0UG9zaXRpb24oYngsIGJ5ICsgYm9iKTtcbiAgICAgIHZpcy53YWtlLnNldFBvc2l0aW9uKGJ4ICsgMTgsIGJ5ICsgMjIgKyBib2IgKiAwLjUpO1xuICAgICAgdmlzLmNhcmdvVGV4dC5zZXRQb3NpdGlvbihieCwgYnkgLSA0NiArIGJvYik7XG4gICAgICB2aXMuY2FyZ29UZXh0LnNldFZpc2libGUoIWIuZGVsaXZlcmVkICYmIHNuYXAuc2NyZWVuID09PSAncGxheWluZycpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCB2aXNdIG9mIHRoaXMuYmFyZ2VWaXN1YWxzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICB2aXMuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdmlzLndha2UuZGVzdHJveSgpO1xuICAgICAgICB2aXMuY2FyZ29UZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5iYXJnZVZpc3VhbHMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBTdGVwIHNpbXVsYXRpb25cbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICB0aGlzLmFwcGx5U25hcHNob3Qoc25hcCk7XG5cbiAgICAvLyBTdWJ0bGUgYnJlYXRoaW5nIC8gaW5zcGVjdGlvbiBib2IgZm9yIENoaWVmIEFyY2hpdGVjdCBvbiBzY2FmZm9sZFxuICAgIGlmICh0aGlzLmFyY2hpdGVjdFNwcml0ZSkge1xuICAgICAgdGhpcy5hcmNoaXRlY3RTcHJpdGUueSA9IDU2NSArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyLjEpICogMS41O1xuICAgIH1cblxuICAgIC8vIEFuaW1hdGUgV29ya2VyIEhhdWxlciBUZWFtc1xuICAgIGNvbnN0IGlzU2FuZHN0b3JtID0gc25hcC5hY3RpdmVFdmVudC50eXBlID09PSAnc2FuZHN0b3JtJztcbiAgICBjb25zdCBpc0Zsb29kID0gc25hcC5zZWFzb24gPT09ICdha2hldCcgfHwgc25hcC5hY3RpdmVFdmVudC50eXBlID09PSAnZmxvb2QnO1xuICAgIGNvbnN0IHNpbVJ1bm5pbmcgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICFzbmFwLnBhdXNlZDtcbiAgICBjb25zdCBzcGVlZE11bHQgPSBzaW1SdW5uaW5nID8gc25hcC5zcGVlZE11bHRpcGxpZXIgOiAwLjQ1O1xuXG4gICAgZm9yIChjb25zdCBoIG9mIHRoaXMuaGF1bGVycykge1xuICAgICAgY29uc3QgY3Jld0NvdW50ID1cbiAgICAgICAgaC5yb3V0ZSA9PT0gJ3F1YXJyeSdcbiAgICAgICAgICA/IHNuYXAuY3Jld3MucXVhcnJ5XG4gICAgICAgICAgOiBoLnJvdXRlID09PSAnaGFyYm9yJ1xuICAgICAgICAgID8gc25hcC5jcmV3cy5oYXJib3JcbiAgICAgICAgICA6IHNuYXAuY3Jld3MuYmFrZXJ5O1xuICAgICAgY29uc3Qgb3V0ZG9vckhhbHRlZCA9IGgucm91dGUgIT09ICdiYWtlcnknICYmIChpc1NhbmRzdG9ybSB8fCBzbmFwLnJhdGlvbnMgPD0gMC4yKTtcbiAgICAgIGNvbnN0IGFjdGl2ZSA9XG4gICAgICAgIHNuYXAuc2NyZWVuID09PSAndGl0bGUnIHx8IChzaW1SdW5uaW5nICYmIGNyZXdDb3VudCA+IDAgJiYgIW91dGRvb3JIYWx0ZWQpO1xuXG4gICAgICBoLnNwcml0ZS5zZXRWaXNpYmxlKGNyZXdDb3VudCA+IDAgfHwgc25hcC5zY3JlZW4gPT09ICd0aXRsZScpO1xuXG4gICAgICBpZiAoYWN0aXZlKSB7XG4gICAgICAgIGgudCArPSBkdCAqIGguc3BlZWQgKiBzcGVlZE11bHQgKiBoLmRpcjtcbiAgICAgICAgaWYgKGgudCA+PSAxKSB7XG4gICAgICAgICAgaC50ID0gMTtcbiAgICAgICAgICBoLmRpciA9IC0xO1xuICAgICAgICB9IGVsc2UgaWYgKGgudCA8PSAwKSB7XG4gICAgICAgICAgaC50ID0gMDtcbiAgICAgICAgICBoLmRpciA9IDE7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkxpbmVhcihoLmF4LCBoLmJ4LCBoLnQpO1xuICAgICAgICBjb25zdCB5ID0gUGhhc2VyLk1hdGguTGluZWFyKGguYXksIGguYnksIGgudCk7XG4gICAgICAgIGNvbnN0IHN0ZXBCb2IgPSBNYXRoLmFicyhNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogOC41ICsgaC5waGFzZSkpICogNC41O1xuICAgICAgICBoLnNwcml0ZS5zZXRQb3NpdGlvbih4LCB5IC0gc3RlcEJvYik7XG5cbiAgICAgICAgLy8gV29ya2VyIHNwcml0ZSBmYWNlcyBsZWZ0LWRvd24gbmF0dXJhbGx5OyBmbGlwIGhvcml6b250YWxseSB3aGVuIG1vdmluZyByaWdodFxuICAgICAgICBjb25zdCBtb3ZpbmdSaWdodCA9IChoLmJ4IC0gaC5heCkgKiBoLmRpciA+IDA7XG4gICAgICAgIGguc3ByaXRlLnNldEZsaXBYKG1vdmluZ1JpZ2h0KTtcblxuICAgICAgICAvLyBTcGF3biB0aW55IGdvbGRlbiBkdXN0IHB1ZmZzIGJlaGluZCBhY3RpdmUgaGF1bGVyc1xuICAgICAgICB0aGlzLmR1c3RUaW1lciArPSBkdDtcbiAgICAgICAgaWYgKHRoaXMuZHVzdFRpbWVyID4gMC4zNSAmJiB0aGlzLmR1c3RQYXJ0aWNsZXMubGVuZ3RoIDwgMTgpIHtcbiAgICAgICAgICB0aGlzLmR1c3RUaW1lciA9IDA7XG4gICAgICAgICAgY29uc3QgcHVmZiA9IHRoaXMuYWRkXG4gICAgICAgICAgICAuY2lyY2xlKHgsIHkgKyAxNCwgUGhhc2VyLk1hdGguQmV0d2VlbigzLCA2KSwgMHhlNmM3OGMsIDAuNTUpXG4gICAgICAgICAgICAuc2V0RGVwdGgoMTcpO1xuICAgICAgICAgIHRoaXMuZHVzdFBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICAgIG9iajogcHVmZixcbiAgICAgICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTE0LCAxNCksXG4gICAgICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0xNiwgLTYpLFxuICAgICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICAgIG1heExpZmU6IDAuNyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBkdXN0IHBhcnRpY2xlc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmR1c3RQYXJ0aWNsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmR1c3RQYXJ0aWNsZXNbaV07XG4gICAgICBwLmxpZmUgKz0gZHQ7XG4gICAgICBpZiAocC5saWZlID49IHAubWF4TGlmZSkge1xuICAgICAgICBwLm9iai5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZHVzdFBhcnRpY2xlcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwLm9iai54ICs9IHAudnggKiBkdDtcbiAgICAgICAgcC5vYmoueSArPSBwLnZ5ICogZHQ7XG4gICAgICAgIHAub2JqLnNldEFscGhhKDAuNTUgKiAoMSAtIHAubGlmZSAvIHAubWF4TGlmZSkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE5pbGUgRmxvb2QgVmlzdWFsIE92ZXJsYXkgKHNoaW1tZXJpbmcgYmx1ZSB3YXRlciBlZGdlICYgcXVhcnJ5IGZsb29kIHB1ZGRsZSlcbiAgICB0aGlzLmZsb29kT3ZlcmxheS5jbGVhcigpO1xuICAgIGlmIChpc0Zsb29kKSB7XG4gICAgICBjb25zdCBwdWxzZSA9IDAuMjIgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMy4wKSAqIDAuMDY7XG4gICAgICB0aGlzLmZsb29kT3ZlcmxheS5maWxsU3R5bGUoMHgyZmI1ZGIsIHB1bHNlKTtcbiAgICAgIHRoaXMuZmxvb2RPdmVybGF5LmZpbGxFbGxpcHNlKDQ2MCwgMzU1LCAxOTAsIDkyKTsgLy8gTG93IHF1YXJyeSBmbG9vZGVkIHBvb2xcbiAgICAgIHRoaXMuZmxvb2RPdmVybGF5LmxpbmVTdHlsZSgxOCwgMHg2Y2UwZmYsIHB1bHNlICogMC44NSk7XG4gICAgICB0aGlzLmZsb29kT3ZlcmxheS5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMuZmxvb2RPdmVybGF5Lm1vdmVUbygyMDQwLCA0MTApO1xuICAgICAgdGhpcy5mbG9vZE92ZXJsYXkubGluZVRvKDk0MCwgMTAyMCk7XG4gICAgICB0aGlzLmZsb29kT3ZlcmxheS5zdHJva2VQYXRoKCk7XG4gICAgICB0aGlzLmZsb29kT3ZlcmxheS5zZXRBbHBoYSgxKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5mbG9vZE92ZXJsYXkuc2V0QWxwaGEoMCk7XG4gICAgfVxuXG4gICAgLy8gU2FuZHN0b3JtIFN1cmdlIFZpc3VhbCBPdmVybGF5XG4gICAgaWYgKGlzU2FuZHN0b3JtKSB7XG4gICAgICB0aGlzLnNhbmRzdG9ybU92ZXJsYXkuc2V0QWxwaGEoMC4zMiArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA3KSAqIDAuMDUpO1xuICAgICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc2FuZFN0cmVha3MpIHtcbiAgICAgICAgcy5zZXRBbHBoYSgwLjQ1KTtcbiAgICAgICAgcy54IC09IGR0ICogOTgwO1xuICAgICAgICBzLnkgKz0gZHQgKiAyNDA7XG4gICAgICAgIGlmIChzLnggPCAtMjIwIHx8IHMueSA+IFdPUkxEX0ggKyAxMjApIHtcbiAgICAgICAgICBzLnggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKFdPUkxEX1cgLSAxMDAsIFdPUkxEX1cgKyAzMDApO1xuICAgICAgICAgIHMueSA9IFBoYXNlci5NYXRoLkJldHdlZW4oLTE1MCwgV09STERfSCAtIDEyMCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zYW5kc3Rvcm1PdmVybGF5LnNldEFscGhhKDApO1xuICAgICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc2FuZFN0cmVha3MpIHtcbiAgICAgICAgcy5zZXRBbHBoYSgwKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHR5cGUge1xuICBBY3RpdmVFdmVudCxcbiAgQmFyZ2VFbnRpdHksXG4gIENyZXdBbGxvY2F0aW9uLFxuICBQeXJhbWlkU3R5bGUsXG4gIFNjcmVlblN0YXRlLFxuICBTZWFzb25JZCxcbiAgU2ltU25hcHNob3QsXG4gIFNpdGVJZCxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc25hcDogU2ltU25hcHNob3QpID0+IHZvaWQ7XG4gIGJhcmdlQXJyaXZlZDogKGNhcmdvOiBudW1iZXIpID0+IHZvaWQ7XG4gIHRpZXJDb21wbGV0ZWQ6ICh0aWVyOiBudW1iZXIpID0+IHZvaWQ7XG4gIHNhbmRzdG9ybVN0YXJ0ZWQ6ICgpID0+IHZvaWQ7XG4gIGZsb29kU3RhcnRlZDogKCkgPT4gdm9pZDtcbiAgaW5zcGVjdGlvblJlc3VsdDogKHBhc3NlZDogYm9vbGVhbiwgc3VtbWFyeTogc3RyaW5nKSA9PiB2b2lkO1xuICBibG9ja1BsYWNlZDogKCkgPT4gdm9pZDtcbiAgd2FybmluZzogKHJlYXNvbjogc3RyaW5nKSA9PiB2b2lkO1xuICBnYW1lT3ZlcjogKHZpY3Rvcnk6IGJvb2xlYW4sIHNuYXA6IFNpbVNuYXBzaG90KSA9PiB2b2lkO1xufVxuXG5jb25zdCBTRUNPTkRTX1BFUl9EQVkgPSAyLjA7XG5jb25zdCBNQVhfREFZUyA9IDkwO1xuY29uc3QgVE9UQUxfQ1JFV1MgPSAxMjtcbmNvbnN0IElOU1BFQ1RJT05fREFZUyA9IFsyNSwgNTAsIDc1XTtcblxuZXhwb3J0IGNsYXNzIFB5cmFtaWRTaW0gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHByaXZhdGUgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgc3R5bGU6IFB5cmFtaWRTdHlsZSA9ICdzdGVwcGVkJztcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzcGVlZE11bHRpcGxpZXI6IDEgfCAyID0gMTtcblxuICBwcml2YXRlIGVsYXBzZWREYXlzID0gMDtcbiAgcHJpdmF0ZSBzdG9uZSA9IDQ1O1xuICBwcml2YXRlIHJhdGlvbnMgPSA2NTtcbiAgcHJpdmF0ZSBtb3JhbGUgPSA4NjtcbiAgcHJpdmF0ZSBjcmV3czogQ3Jld0FsbG9jYXRpb24gPSB7IHF1YXJyeTogMywgaGFyYm9yOiAyLCBiYWtlcnk6IDMsIHB5cmFtaWQ6IDIgfTtcbiAgcHJpdmF0ZSBibG9ja3NQbGFjZWQgPSAwO1xuICBwcml2YXRlIGJsb2Nrc1JlcXVpcmVkID0gMzIwO1xuICBwcml2YXRlIGxhc3RUaWVyID0gMDtcblxuICBwcml2YXRlIGVtZXJnZW5jeVJhdGlvbnMgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiYXJnZUNvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBhdXRvQmFyZ2VUaW1lciA9IDMuNTtcbiAgcHJpdmF0ZSBuZXh0QmFyZ2VJZCA9IDE7XG4gIHByaXZhdGUgYmFyZ2VzOiBCYXJnZUVudGl0eVtdID0gW107XG5cbiAgcHJpdmF0ZSBhY3RpdmVFdmVudDogQWN0aXZlRXZlbnQgPSB7XG4gICAgdHlwZTogJ25vbmUnLFxuICAgIHRpdGxlOiAnJyxcbiAgICBkZXRhaWw6ICcnLFxuICAgIHJlbWFpbmluZ1NlY29uZHM6IDAsXG4gIH07XG4gIHByaXZhdGUgbmV4dFdlYXRoZXJUaW1lciA9IDE4O1xuICBwcml2YXRlIHdlYXRoZXJDeWNsZUluZGV4ID0gMDtcbiAgcHJpdmF0ZSB0cmlnZ2VyZWRJbnNwZWN0aW9ucyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICBwcml2YXRlIGluc3BlY3Rpb25zUGFzc2VkID0gMDtcbiAgcHJpdmF0ZSBpbnNwZWN0aW9uc1RvdGFsID0gMDtcblxuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSBiZXN0U2NvcmUgPSAwO1xuICBwcml2YXRlIHZpY3RvcnkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBlbmRSZWFzb24gPSAnJztcbiAgcHJpdmF0ZSBzZWxlY3RlZFNpdGU6IFNpdGVJZCA9ICdweXJhbWlkJztcblxuICBwcml2YXRlIGJsb2NrU2Z4QWNjdW0gPSAwO1xuICBwcml2YXRlIGxhc3RIYWx0U3RhdGUgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc2VlZEFtYmllbnRCYXJnZXMoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2VlZEFtYmllbnRCYXJnZXMoKTogdm9pZCB7XG4gICAgdGhpcy5iYXJnZXMgPSBbXG4gICAgICB7IGlkOiB0aGlzLm5leHRCYXJnZUlkKyssIHByb2dyZXNzOiAwLjM1LCBjYXJnbzogMTIsIGRlbGl2ZXJlZDogZmFsc2UsIGV4cHJlc3M6IGZhbHNlIH0sXG4gICAgXTtcbiAgfVxuXG4gIHNldEJlc3RTY29yZSh2YWw6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUodmFsKSAmJiB2YWwgPiB0aGlzLmJlc3RTY29yZSkge1xuICAgICAgdGhpcy5iZXN0U2NvcmUgPSBNYXRoLmZsb29yKHZhbCk7XG4gICAgfVxuICB9XG5cbiAgc2V0U3R5bGUoc3R5bGU6IFB5cmFtaWRTdHlsZSk6IHZvaWQge1xuICAgIHRoaXMuc3R5bGUgPSBzdHlsZTtcbiAgICB0aGlzLmJsb2Nrc1JlcXVpcmVkID0gc3R5bGUgPT09ICdzbW9vdGgnID8gNDAwIDogMzIwO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHN0YXJ0TmV3UnVuKHN0eWxlPzogUHlyYW1pZFN0eWxlKTogdm9pZCB7XG4gICAgaWYgKHN0eWxlKSB0aGlzLnN0eWxlID0gc3R5bGU7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IDE7XG4gICAgdGhpcy5lbGFwc2VkRGF5cyA9IDA7XG4gICAgdGhpcy5zdG9uZSA9IDQ1O1xuICAgIHRoaXMucmF0aW9ucyA9IDY1O1xuICAgIHRoaXMubW9yYWxlID0gODY7XG4gICAgdGhpcy5jcmV3cyA9IHsgcXVhcnJ5OiAzLCBoYXJib3I6IDIsIGJha2VyeTogMywgcHlyYW1pZDogMiB9O1xuICAgIHRoaXMuYmxvY2tzUGxhY2VkID0gMDtcbiAgICB0aGlzLmJsb2Nrc1JlcXVpcmVkID0gdGhpcy5zdHlsZSA9PT0gJ3Ntb290aCcgPyA0MDAgOiAzMjA7XG4gICAgdGhpcy5sYXN0VGllciA9IDA7XG4gICAgdGhpcy5lbWVyZ2VuY3lSYXRpb25zID0gZmFsc2U7XG4gICAgdGhpcy5iYXJnZUNvb2xkb3duID0gMDtcbiAgICB0aGlzLmF1dG9CYXJnZVRpbWVyID0gMi41O1xuICAgIHRoaXMuYmFyZ2VzID0gW1xuICAgICAgeyBpZDogdGhpcy5uZXh0QmFyZ2VJZCsrLCBwcm9ncmVzczogMC4yNSwgY2FyZ286IDE0LCBkZWxpdmVyZWQ6IGZhbHNlLCBleHByZXNzOiBmYWxzZSB9LFxuICAgIF07XG4gICAgdGhpcy5hY3RpdmVFdmVudCA9IHsgdHlwZTogJ25vbmUnLCB0aXRsZTogJycsIGRldGFpbDogJycsIHJlbWFpbmluZ1NlY29uZHM6IDAgfTtcbiAgICB0aGlzLm5leHRXZWF0aGVyVGltZXIgPSAxNjtcbiAgICB0aGlzLndlYXRoZXJDeWNsZUluZGV4ID0gMDtcbiAgICB0aGlzLnRyaWdnZXJlZEluc3BlY3Rpb25zLmNsZWFyKCk7XG4gICAgdGhpcy5pbnNwZWN0aW9uc1Bhc3NlZCA9IDA7XG4gICAgdGhpcy5pbnNwZWN0aW9uc1RvdGFsID0gMDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLmVuZFJlYXNvbiA9ICcnO1xuICAgIHRoaXMuc2VsZWN0ZWRTaXRlID0gJ3B5cmFtaWQnO1xuICAgIHRoaXMuYmxvY2tTZnhBY2N1bSA9IDA7XG4gICAgdGhpcy5sYXN0SGFsdFN0YXRlID0gZmFsc2U7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgc2V0UGF1c2VkKHA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICB0b2dnbGVQYXVzZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMucGF1c2VkID0gIXRoaXMucGF1c2VkO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4gdGhpcy5wYXVzZWQ7XG4gIH1cblxuICB0b2dnbGVTcGVlZCgpOiAxIHwgMiB7XG4gICAgdGhpcy5zcGVlZE11bHRpcGxpZXIgPSB0aGlzLnNwZWVkTXVsdGlwbGllciA9PT0gMSA/IDIgOiAxO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4gdGhpcy5zcGVlZE11bHRpcGxpZXI7XG4gIH1cblxuICBzZWxlY3RTaXRlKHNpdGU6IFNpdGVJZCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRTaXRlID0gc2l0ZTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBnZXRSZXN0aW5nQ3Jld3MoKTogbnVtYmVyIHtcbiAgICBjb25zdCB1c2VkID1cbiAgICAgIHRoaXMuY3Jld3MucXVhcnJ5ICsgdGhpcy5jcmV3cy5oYXJib3IgKyB0aGlzLmNyZXdzLmJha2VyeSArIHRoaXMuY3Jld3MucHlyYW1pZDtcbiAgICByZXR1cm4gTWF0aC5tYXgoMCwgVE9UQUxfQ1JFV1MgLSB1c2VkKTtcbiAgfVxuXG4gIGFzc2lnbkNyZXcoc2l0ZTogU2l0ZUlkLCBkZWx0YTogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAoZGVsdGEgPiAwKSB7XG4gICAgICBpZiAodGhpcy5nZXRSZXN0aW5nQ3Jld3MoKSA8IGRlbHRhKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLmNyZXdzW3NpdGVdICs9IGRlbHRhO1xuICAgIH0gZWxzZSBpZiAoZGVsdGEgPCAwKSB7XG4gICAgICBpZiAodGhpcy5jcmV3c1tzaXRlXSArIGRlbHRhIDwgMCkgcmV0dXJuIGZhbHNlO1xuICAgICAgdGhpcy5jcmV3c1tzaXRlXSArPSBkZWx0YTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnNlbGVjdGVkU2l0ZSA9IHNpdGU7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgZGlzcGF0Y2hCYXJnZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmJhcmdlQ29vbGRvd24gPiAwKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuYWN0aXZlRXZlbnQudHlwZSA9PT0gJ3NhbmRzdG9ybScpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLmdldFNlYXNvbigpO1xuICAgIGNvbnN0IGlzRmxvb2QgPSBzZWFzb24gPT09ICdha2hldCcgfHwgdGhpcy5hY3RpdmVFdmVudC50eXBlID09PSAnZmxvb2QnO1xuICAgIGNvbnN0IGNhcmdvID0gTWF0aC5yb3VuZCgoMTQgKyB0aGlzLmNyZXdzLmhhcmJvciAqIDQpICogKGlzRmxvb2QgPyAxLjQgOiAxLjApKTtcbiAgICB0aGlzLmJhcmdlcy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRCYXJnZUlkKyssXG4gICAgICBwcm9ncmVzczogMC4wLFxuICAgICAgY2FyZ28sXG4gICAgICBkZWxpdmVyZWQ6IGZhbHNlLFxuICAgICAgZXhwcmVzczogdHJ1ZSxcbiAgICB9KTtcbiAgICB0aGlzLmJhcmdlQ29vbGRvd24gPSBpc0Zsb29kID8gNy41IDogMTAuNTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICB0b2dnbGVFbWVyZ2VuY3lSYXRpb25zKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5lbWVyZ2VuY3lSYXRpb25zID0gIXRoaXMuZW1lcmdlbmN5UmF0aW9ucztcbiAgICBpZiAodGhpcy5lbWVyZ2VuY3lSYXRpb25zKSB7XG4gICAgICB0aGlzLnJhdGlvbnMgPSBNYXRoLm1pbigxNDAsIHRoaXMucmF0aW9ucyArIDIyKTtcbiAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5tYXgoNSwgdGhpcy5tb3JhbGUgLSA0KTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB0aGlzLmVtZXJnZW5jeVJhdGlvbnM7XG4gIH1cblxuICBnZXRTZWFzb24oKTogU2Vhc29uSWQge1xuICAgIGNvbnN0IGN5Y2xlRGF5ID0gdGhpcy5lbGFwc2VkRGF5cyAlIDQ1O1xuICAgIGlmIChjeWNsZURheSA8IDE1KSByZXR1cm4gJ2FraGV0JztcbiAgICBpZiAoY3ljbGVEYXkgPCAzMCkgcmV0dXJuICdwZXJldCc7XG4gICAgcmV0dXJuICdzaGVtdSc7XG4gIH1cblxuICBwcml2YXRlIGdldFNlYXNvbk1ldGEoc2Vhc29uOiBTZWFzb25JZCk6IHsgbGFiZWw6IHN0cmluZzsgZWZmZWN0OiBzdHJpbmcgfSB7XG4gICAgaWYgKHNlYXNvbiA9PT0gJ2FraGV0Jykge1xuICAgICAgcmV0dXJuIHsgbGFiZWw6ICdBa2hldCAoRmxvb2QpJywgZWZmZWN0OiAnQmFyZ2VzICs0MCUgXHUyMDIyIFF1YXJyeSBGbG9vZGVkJyB9O1xuICAgIH1cbiAgICBpZiAoc2Vhc29uID09PSAncGVyZXQnKSB7XG4gICAgICByZXR1cm4geyBsYWJlbDogJ1BlcmV0IChHcm93aW5nKScsIGVmZmVjdDogJ0JhbGFuY2VkIFF1YXJyeSAmIFJpdmVyJyB9O1xuICAgIH1cbiAgICByZXR1cm4geyBsYWJlbDogJ1NoZW11IChIYXJ2ZXN0KScsIGVmZmVjdDogJ0Jha2VyeSArMzAlIFx1MjAyMiBMb3cgUml2ZXInIH07XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVSYXRlcygpIHtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLmdldFNlYXNvbigpO1xuICAgIGNvbnN0IGlzU2FuZHN0b3JtID0gdGhpcy5hY3RpdmVFdmVudC50eXBlID09PSAnc2FuZHN0b3JtJztcbiAgICBjb25zdCBpc0Zsb29kU3VyZ2UgPSB0aGlzLmFjdGl2ZUV2ZW50LnR5cGUgPT09ICdmbG9vZCc7XG4gICAgY29uc3QgaXNGbG9vZCA9IHNlYXNvbiA9PT0gJ2FraGV0JyB8fCBpc0Zsb29kU3VyZ2U7XG5cbiAgICBjb25zdCBtb3JhbGVGYWN0b3IgPSB0aGlzLm1vcmFsZSA+PSA2MCA/IDEuMCA6IHRoaXMubW9yYWxlID49IDM1ID8gMC43OCA6IDAuNTU7XG4gICAgY29uc3QgcXVhcnJ5TXVsdCA9IGlzU2FuZHN0b3JtID8gMCA6IGlzRmxvb2QgPyAwLjU1IDogMS4wO1xuICAgIGNvbnN0IGJha2VyeU11bHQgPSBzZWFzb24gPT09ICdzaGVtdScgPyAxLjMgOiAxLjA7XG4gICAgY29uc3QgaGFyYm9yTXVsdCA9IGlzU2FuZHN0b3JtID8gMCA6IGlzRmxvb2QgPyAxLjQ1IDogc2Vhc29uID09PSAnc2hlbXUnID8gMC43NSA6IDEuMDtcblxuICAgIGNvbnN0IGFjdGl2ZUNyZXdzID0gVE9UQUxfQ1JFV1MgLSB0aGlzLmdldFJlc3RpbmdDcmV3cygpO1xuICAgIGNvbnN0IHJhdGlvbkRyYWluQmFzZSA9IGFjdGl2ZUNyZXdzICogMS4xNSArIHRoaXMuZ2V0UmVzdGluZ0NyZXdzKCkgKiAwLjQ1O1xuICAgIGNvbnN0IHJhdGlvbkRyYWluUGVyRGF5ID0gdGhpcy5lbWVyZ2VuY3lSYXRpb25zXG4gICAgICA/IHJhdGlvbkRyYWluQmFzZSAqIDAuNTJcbiAgICAgIDogcmF0aW9uRHJhaW5CYXNlO1xuXG4gICAgY29uc3QgYmFrZXJ5UmF0aW9uc1BlckRheSA9IHRoaXMuY3Jld3MuYmFrZXJ5ICogNC40ICogYmFrZXJ5TXVsdCAqIG1vcmFsZUZhY3RvcjtcbiAgICBjb25zdCBxdWFycnlTdG9uZVBlckRheSA9IHRoaXMuY3Jld3MucXVhcnJ5ICogMi41ICogcXVhcnJ5TXVsdCAqIG1vcmFsZUZhY3RvcjtcbiAgICBjb25zdCBoYXJib3JTdG9uZVBlckRheSA9IHRoaXMuY3Jld3MuaGFyYm9yICogMi4zICogaGFyYm9yTXVsdCAqIG1vcmFsZUZhY3RvcjtcblxuICAgIGxldCBoYWx0UmVhc29uID0gJyc7XG4gICAgaWYgKGlzU2FuZHN0b3JtKSB7XG4gICAgICBoYWx0UmVhc29uID0gJ1NhbmRzdG9ybSBoYWx0cyBvdXRkb29yIGxhYm9yJztcbiAgICB9IGVsc2UgaWYgKHRoaXMucmF0aW9ucyA8PSAwLjIpIHtcbiAgICAgIGhhbHRSZWFzb24gPSAnRm9vZCBzaG9ydGFnZSBoYWx0cyBzdG9uZSBoYXVsZXJzJztcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RvbmUgPD0gMC41ICYmIHRoaXMuY3Jld3MucHlyYW1pZCA+IDApIHtcbiAgICAgIGhhbHRSZWFzb24gPSAnUXVhcnJ5ICYgYmFyZ2UgYm90dGxlbmVjayAobm8gc3RvbmUpJztcbiAgICB9XG5cbiAgICBjb25zdCBoYXVsZXJzSGFsdGVkID1cbiAgICAgIGlzU2FuZHN0b3JtIHx8IHRoaXMucmF0aW9ucyA8PSAwLjIgfHwgKHRoaXMuc3RvbmUgPD0gMC41ICYmIHRoaXMuY3Jld3MucHlyYW1pZCA+IDApO1xuXG4gICAgY29uc3QgcHlyYW1pZEJsb2Nrc1BlckRheSA9IGhhdWxlcnNIYWx0ZWRcbiAgICAgID8gMFxuICAgICAgOiB0aGlzLmNyZXdzLnB5cmFtaWQgKiAyLjY1ICogbW9yYWxlRmFjdG9yO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHF1YXJyeVN0b25lUGVyRGF5LFxuICAgICAgaGFyYm9yU3RvbmVQZXJEYXksXG4gICAgICBiYWtlcnlSYXRpb25zUGVyRGF5LFxuICAgICAgcmF0aW9uRHJhaW5QZXJEYXksXG4gICAgICBweXJhbWlkQmxvY2tzUGVyRGF5LFxuICAgICAgaGF1bGVyc0hhbHRlZCxcbiAgICAgIGhhbHRSZWFzb24sXG4gICAgICBpc1NhbmRzdG9ybSxcbiAgICAgIGlzRmxvb2QsXG4gICAgfTtcbiAgfVxuXG4gIHN0ZXAocmVhbER0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2xhbXBlZER0ID0gTWF0aC5taW4oTWF0aC5tYXgocmVhbER0U2Vjb25kcywgMCksIDAuMjUpO1xuXG4gICAgLy8gR2VudGxlIGFtYmllbnQgYmFyZ2UgbW90aW9uIG9uIHRpdGxlIHNjcmVlbiBzbyB0aGUgbGl2ZSB3b3JsZCBmZWVscyBhbGl2ZVxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgZm9yIChjb25zdCBiIG9mIHRoaXMuYmFyZ2VzKSB7XG4gICAgICAgIGIucHJvZ3Jlc3MgKz0gY2xhbXBlZER0ICogMC4wODtcbiAgICAgIH1cbiAgICAgIHRoaXMuYmFyZ2VzID0gdGhpcy5iYXJnZXMuZmlsdGVyKChiKSA9PiBiLnByb2dyZXNzIDwgMi4wKTtcbiAgICAgIGlmICh0aGlzLmJhcmdlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgdGhpcy5iYXJnZXMucHVzaCh7XG4gICAgICAgICAgaWQ6IHRoaXMubmV4dEJhcmdlSWQrKyxcbiAgICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgICBjYXJnbzogMTIsXG4gICAgICAgICAgZGVsaXZlcmVkOiBmYWxzZSxcbiAgICAgICAgICBleHByZXNzOiBmYWxzZSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIGNvbnN0IGR0ID0gY2xhbXBlZER0ICogdGhpcy5zcGVlZE11bHRpcGxpZXI7XG4gICAgY29uc3QgZGF5RHQgPSBkdCAvIFNFQ09ORFNfUEVSX0RBWTtcbiAgICB0aGlzLmVsYXBzZWREYXlzID0gTWF0aC5taW4oTUFYX0RBWVMsIHRoaXMuZWxhcHNlZERheXMgKyBkYXlEdCk7XG5cbiAgICBpZiAodGhpcy5iYXJnZUNvb2xkb3duID4gMCkge1xuICAgICAgdGhpcy5iYXJnZUNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5iYXJnZUNvb2xkb3duIC0gZHQpO1xuICAgIH1cblxuICAgIC8vIEFjdGl2ZSBldmVudCBjb3VudGRvd25cbiAgICBpZiAodGhpcy5hY3RpdmVFdmVudC50eXBlICE9PSAnbm9uZScpIHtcbiAgICAgIHRoaXMuYWN0aXZlRXZlbnQucmVtYWluaW5nU2Vjb25kcyAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZUV2ZW50LnJlbWFpbmluZ1NlY29uZHMgPD0gMCkge1xuICAgICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0geyB0eXBlOiAnbm9uZScsIHRpdGxlOiAnJywgZGV0YWlsOiAnJywgcmVtYWluaW5nU2Vjb25kczogMCB9O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNjaGVkdWxlZCB3ZWF0aGVyIGV2ZW50cyAoRmxvb2QgU3VyZ2UgJiBTYW5kc3Rvcm0gU3VyZ2UpXG4gICAgdGhpcy5uZXh0V2VhdGhlclRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLm5leHRXZWF0aGVyVGltZXIgPD0gMCAmJiB0aGlzLmFjdGl2ZUV2ZW50LnR5cGUgPT09ICdub25lJykge1xuICAgICAgdGhpcy50cmlnZ2VyV2VhdGhlckV2ZW50KCk7XG4gICAgfVxuXG4gICAgLy8gUGVyaW9kaWMgUm95YWwgSW5zcGVjdGlvbnMgKERheXMgMjUsIDUwLCA3NSlcbiAgICBjb25zdCBjdXJyZW50RGF5SW50ID0gTWF0aC5mbG9vcih0aGlzLmVsYXBzZWREYXlzKTtcbiAgICBmb3IgKGNvbnN0IGluc3BEYXkgb2YgSU5TUEVDVElPTl9EQVlTKSB7XG4gICAgICBpZiAoY3VycmVudERheUludCA+PSBpbnNwRGF5ICYmICF0aGlzLnRyaWdnZXJlZEluc3BlY3Rpb25zLmhhcyhpbnNwRGF5KSkge1xuICAgICAgICB0aGlzLnRyaWdnZXJlZEluc3BlY3Rpb25zLmFkZChpbnNwRGF5KTtcbiAgICAgICAgdGhpcy5ydW5Sb3lhbEluc3BlY3Rpb24oaW5zcERheSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgcmF0ZXMgPSB0aGlzLmNvbXB1dGVSYXRlcygpO1xuXG4gICAgLy8gVXBkYXRlIHJhdGlvbnNcbiAgICB0aGlzLnJhdGlvbnMgPSBNYXRoLm1heChcbiAgICAgIDAsXG4gICAgICBNYXRoLm1pbigxNjAsIHRoaXMucmF0aW9ucyArIChyYXRlcy5iYWtlcnlSYXRpb25zUGVyRGF5IC0gcmF0ZXMucmF0aW9uRHJhaW5QZXJEYXkpICogZGF5RHQpXG4gICAgKTtcblxuICAgIC8vIFVwZGF0ZSBxdWFycnkgc3RvbmUgcHJvZHVjdGlvblxuICAgIHRoaXMuc3RvbmUgPSBNYXRoLm1pbigyNjAsIHRoaXMuc3RvbmUgKyByYXRlcy5xdWFycnlTdG9uZVBlckRheSAqIGRheUR0KTtcblxuICAgIC8vIEF1dG8tZGlzcGF0Y2ggc2NoZWR1bGVkIGJhcmdlcyB3aGVuIGhhcmJvciBjcmV3cyBhcmUgYXNzaWduZWRcbiAgICBpZiAodGhpcy5jcmV3cy5oYXJib3IgPiAwICYmICFyYXRlcy5pc1NhbmRzdG9ybSkge1xuICAgICAgY29uc3QgYmFyZ2VJbnRlcnZhbCA9IHJhdGVzLmlzRmxvb2QgPyA1LjIgOiB0aGlzLmdldFNlYXNvbigpID09PSAnc2hlbXUnID8gOC41IDogNi44O1xuICAgICAgdGhpcy5hdXRvQmFyZ2VUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmF1dG9CYXJnZVRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5hdXRvQmFyZ2VUaW1lciA9IGJhcmdlSW50ZXJ2YWw7XG4gICAgICAgIGNvbnN0IGNhcmdvID0gTWF0aC5yb3VuZChcbiAgICAgICAgICAoNiArIHRoaXMuY3Jld3MuaGFyYm9yICogMy40KSAqIChyYXRlcy5pc0Zsb29kID8gMS4zNSA6IDEuMClcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5iYXJnZXMucHVzaCh7XG4gICAgICAgICAgaWQ6IHRoaXMubmV4dEJhcmdlSWQrKyxcbiAgICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgICBjYXJnbyxcbiAgICAgICAgICBkZWxpdmVyZWQ6IGZhbHNlLFxuICAgICAgICAgIGV4cHJlc3M6IGZhbHNlLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBNb3ZlIGJhcmdlcyBhbG9uZyB0aGUgTmlsZVxuICAgIGNvbnN0IGJhcmdlU3BlZWQgPSByYXRlcy5pc1NhbmRzdG9ybVxuICAgICAgPyAwLjA0XG4gICAgICA6IHJhdGVzLmlzRmxvb2RcbiAgICAgID8gMC4yNFxuICAgICAgOiB0aGlzLmdldFNlYXNvbigpID09PSAnc2hlbXUnXG4gICAgICA/IDAuMTJcbiAgICAgIDogMC4xNztcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5iYXJnZXMpIHtcbiAgICAgIGIucHJvZ3Jlc3MgKz0gZHQgKiBiYXJnZVNwZWVkICogKGIuZXhwcmVzcyA/IDEuMjUgOiAxLjApO1xuICAgICAgaWYgKCFiLmRlbGl2ZXJlZCAmJiBiLnByb2dyZXNzID49IDEuMCkge1xuICAgICAgICBiLmRlbGl2ZXJlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuc3RvbmUgPSBNYXRoLm1pbigyNjAsIHRoaXMuc3RvbmUgKyBiLmNhcmdvKTtcbiAgICAgICAgdGhpcy5lbWl0KCdiYXJnZUFycml2ZWQnLCBiLmNhcmdvKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5iYXJnZXMgPSB0aGlzLmJhcmdlcy5maWx0ZXIoKGIpID0+IGIucHJvZ3Jlc3MgPCAyLjApO1xuXG4gICAgLy8gUHlyYW1pZCBjb25zdHJ1Y3Rpb25cbiAgICBpZiAoIXJhdGVzLmhhdWxlcnNIYWx0ZWQgJiYgcmF0ZXMucHlyYW1pZEJsb2Nrc1BlckRheSA+IDApIHtcbiAgICAgIGNvbnN0IHBvc3NpYmxlQmxvY2tzID0gTWF0aC5taW4odGhpcy5zdG9uZSwgcmF0ZXMucHlyYW1pZEJsb2Nrc1BlckRheSAqIGRheUR0KTtcbiAgICAgIHRoaXMuc3RvbmUgPSBNYXRoLm1heCgwLCB0aGlzLnN0b25lIC0gcG9zc2libGVCbG9ja3MpO1xuICAgICAgdGhpcy5ibG9ja3NQbGFjZWQgPSBNYXRoLm1pbih0aGlzLmJsb2Nrc1JlcXVpcmVkLCB0aGlzLmJsb2Nrc1BsYWNlZCArIHBvc3NpYmxlQmxvY2tzKTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gcG9zc2libGVCbG9ja3MgKiAyLjI7XG4gICAgICB0aGlzLmJsb2NrU2Z4QWNjdW0gKz0gcG9zc2libGVCbG9ja3M7XG4gICAgICBpZiAodGhpcy5ibG9ja1NmeEFjY3VtID49IDYpIHtcbiAgICAgICAgdGhpcy5ibG9ja1NmeEFjY3VtIC09IDY7XG4gICAgICAgIHRoaXMuZW1pdCgnYmxvY2tQbGFjZWQnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUaWVyIGNvbXBsZXRpb24gY2hlY2sgKDUgdGllcnM6IDIwJSwgNDAlLCA2MCUsIDgwJSwgMTAwJSlcbiAgICBjb25zdCBjdXJyZW50VGllciA9IE1hdGgubWluKFxuICAgICAgNCxcbiAgICAgIE1hdGguZmxvb3IoKHRoaXMuYmxvY2tzUGxhY2VkIC8gdGhpcy5ibG9ja3NSZXF1aXJlZCkgKiA0Ljk5OSlcbiAgICApO1xuICAgIGlmIChjdXJyZW50VGllciA+IHRoaXMubGFzdFRpZXIpIHtcbiAgICAgIHRoaXMubGFzdFRpZXIgPSBjdXJyZW50VGllcjtcbiAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDUpO1xuICAgICAgdGhpcy5zY29yZSArPSA3NTtcbiAgICAgIHRoaXMuZW1pdCgndGllckNvbXBsZXRlZCcsIGN1cnJlbnRUaWVyKTtcbiAgICB9XG5cbiAgICAvLyBNb3JhbGUgZHluYW1pY3NcbiAgICBsZXQgbW9yYWxlRGVsdGFQZXJEYXkgPSAwO1xuICAgIGNvbnN0IHJlc3RpbmcgPSB0aGlzLmdldFJlc3RpbmdDcmV3cygpO1xuICAgIG1vcmFsZURlbHRhUGVyRGF5ICs9IHJlc3RpbmcgKiAxLjE1OyAvLyBSZXN0aW5nIGNyZXdzIGJvb3N0IG1vcmFsZVxuICAgIGlmIChyZXN0aW5nID09PSAwKSBtb3JhbGVEZWx0YVBlckRheSAtPSAxLjY7IC8vIE92ZXJ3b3JrZWQgd29ya2ZvcmNlIVxuICAgIGlmICh0aGlzLnJhdGlvbnMgPD0gMC4yKSBtb3JhbGVEZWx0YVBlckRheSAtPSA4LjU7IC8vIFN0YXJ2YXRpb24gZHJhaW5zIG1vcmFsZSBmYXN0XG4gICAgZWxzZSBpZiAodGhpcy5yYXRpb25zID49IDM1KSBtb3JhbGVEZWx0YVBlckRheSArPSAwLjk7XG4gICAgaWYgKHRoaXMuZW1lcmdlbmN5UmF0aW9ucykgbW9yYWxlRGVsdGFQZXJEYXkgLT0gMy4yO1xuICAgIGlmIChyYXRlcy5pc1NhbmRzdG9ybSkgbW9yYWxlRGVsdGFQZXJEYXkgLT0gMS4yO1xuXG4gICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHRoaXMubW9yYWxlICsgbW9yYWxlRGVsdGFQZXJEYXkgKiBkYXlEdCkpO1xuXG4gICAgaWYgKHJhdGVzLmhhdWxlcnNIYWx0ZWQgJiYgIXRoaXMubGFzdEhhbHRTdGF0ZSAmJiAhcmF0ZXMuaXNTYW5kc3Rvcm0pIHtcbiAgICAgIHRoaXMuZW1pdCgnd2FybmluZycsIHJhdGVzLmhhbHRSZWFzb24pO1xuICAgIH1cbiAgICB0aGlzLmxhc3RIYWx0U3RhdGUgPSByYXRlcy5oYXVsZXJzSGFsdGVkO1xuXG4gICAgLy8gQ2hlY2sgdmljdG9yeSAvIGRlZmVhdFxuICAgIGlmICh0aGlzLmJsb2Nrc1BsYWNlZCA+PSB0aGlzLmJsb2Nrc1JlcXVpcmVkIC0gMC4wMSkge1xuICAgICAgdGhpcy5ibG9ja3NQbGFjZWQgPSB0aGlzLmJsb2Nrc1JlcXVpcmVkO1xuICAgICAgY29uc3QgZGF5c1JlbWFpbmluZyA9IE1hdGgubWF4KDAsIE1hdGguY2VpbChNQVhfREFZUyAtIHRoaXMuZWxhcHNlZERheXMpKTtcbiAgICAgIGNvbnN0IHN0eWxlQm9udXMgPSB0aGlzLnN0eWxlID09PSAnc21vb3RoJyA/IDM1MCA6IDEyMDtcbiAgICAgIHRoaXMuc2NvcmUgPSBNYXRoLnJvdW5kKFxuICAgICAgICB0aGlzLnNjb3JlICsgZGF5c1JlbWFpbmluZyAqIDIyICsgdGhpcy5tb3JhbGUgKiA0ICsgc3R5bGVCb251c1xuICAgICAgKTtcbiAgICAgIHRoaXMuYmVzdFNjb3JlID0gTWF0aC5tYXgodGhpcy5iZXN0U2NvcmUsIHRoaXMuc2NvcmUpO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy52aWN0b3J5ID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW5kUmVhc29uID1cbiAgICAgICAgdGhpcy5zdHlsZSA9PT0gJ3Ntb290aCdcbiAgICAgICAgICA/IGBUaGUgZ2xlYW1pbmcgc21vb3RoLWNhc2VkIHB5cmFtaWQgcmlzZXMgb3ZlciBHaXphIHdpdGggJHtkYXlzUmVtYWluaW5nfSBkYXlzIHRvIHNwYXJlIGJlZm9yZSB0aGUgUGhhcmFvaCdzIEp1YmlsZWUhYFxuICAgICAgICAgIDogYFRoZSBtYWplc3RpYyBzdGVwcGVkIHB5cmFtaWQgc3RhbmRzIGNvbXBsZXRlIHdpdGggJHtkYXlzUmVtYWluaW5nfSBkYXlzIHRvIHNwYXJlIGJlZm9yZSB0aGUgUGhhcmFvaCdzIEp1YmlsZWUhYDtcbiAgICAgIGNvbnN0IHNuYXAgPSB0aGlzLmdldFNuYXBzaG90KCk7XG4gICAgICB0aGlzLmVtaXQoJ2dhbWVPdmVyJywgdHJ1ZSwgc25hcCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHNuYXApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm1vcmFsZSA8PSAwLjA1KSB7XG4gICAgICB0aGlzLm1vcmFsZSA9IDA7XG4gICAgICB0aGlzLnNjb3JlID0gTWF0aC5yb3VuZCh0aGlzLnNjb3JlKTtcbiAgICAgIHRoaXMuYmVzdFNjb3JlID0gTWF0aC5tYXgodGhpcy5iZXN0U2NvcmUsIHRoaXMuc2NvcmUpO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9XG4gICAgICAgICdXb3JrZXIgbW9yYWxlIGNvbGxhcHNlZCBhZnRlciBwcm9sb25nZWQgc2hvcnRhZ2VzIGFuZCBmYXRpZ3VlLiBUaGUgY3Jld3MgbGFpZCBkb3duIHRoZWlyIHJvcGVzIGFuZCBoYWx0ZWQgY29uc3RydWN0aW9uLic7XG4gICAgICBjb25zdCBzbmFwID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lT3ZlcicsIGZhbHNlLCBzbmFwKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgc25hcCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZWxhcHNlZERheXMgPj0gTUFYX0RBWVMpIHtcbiAgICAgIHRoaXMuc2NvcmUgPSBNYXRoLnJvdW5kKHRoaXMuc2NvcmUpO1xuICAgICAgdGhpcy5iZXN0U2NvcmUgPSBNYXRoLm1heCh0aGlzLmJlc3RTY29yZSwgdGhpcy5zY29yZSk7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuZW5kUmVhc29uID0gYFRoZSBQaGFyYW9oJ3MgSnViaWxlZSBhcnJpdmVkIHdpdGggdGhlIHB5cmFtaWQgYXQgJHtNYXRoLmZsb29yKFxuICAgICAgICAodGhpcy5ibG9ja3NQbGFjZWQgLyB0aGlzLmJsb2Nrc1JlcXVpcmVkKSAqIDEwMFxuICAgICAgKX0lIGNvbXBsZXRpb24uIFRpZ2h0ZXIgYmFyZ2UgYW5kIHF1YXJyeSBzY2hlZHVsaW5nIGlzIG5lZWRlZCFgO1xuICAgICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICAgIHRoaXMuZW1pdCgnZ2FtZU92ZXInLCBmYWxzZSwgc25hcCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHNuYXApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlcldlYXRoZXJFdmVudCgpOiB2b2lkIHtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLmdldFNlYXNvbigpO1xuICAgIC8vIEFsdGVybmF0ZSBtZWFuaW5nZnVsbHkgYmV0d2VlbiBTYW5kc3Rvcm0gU3VyZ2UgYW5kIFJpc2luZyBOaWxlIEZsb29kXG4gICAgY29uc3Qgd2FudFNhbmRzdG9ybSA9IHNlYXNvbiA9PT0gJ3NoZW11JyB8fCB0aGlzLndlYXRoZXJDeWNsZUluZGV4ICUgMiA9PT0gMDtcbiAgICB0aGlzLndlYXRoZXJDeWNsZUluZGV4Kys7XG4gICAgdGhpcy5uZXh0V2VhdGhlclRpbWVyID0gMjQ7XG5cbiAgICBpZiAod2FudFNhbmRzdG9ybSkge1xuICAgICAgdGhpcy5hY3RpdmVFdmVudCA9IHtcbiAgICAgICAgdHlwZTogJ3NhbmRzdG9ybScsXG4gICAgICAgIHRpdGxlOiAnU2FuZHN0b3JtIFN1cmdlIScsXG4gICAgICAgIGRldGFpbDogJ0JsaW5kaW5nIGRlc2VydCB3aW5kcyBoYWx0IG91dGRvb3IgcXVhcnJ5LCBiYXJnZSAmIHJhbXAgbGFib3IuJyxcbiAgICAgICAgcmVtYWluaW5nU2Vjb25kczogNi41LFxuICAgICAgfTtcbiAgICAgIHRoaXMuZW1pdCgnc2FuZHN0b3JtU3RhcnRlZCcpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0ge1xuICAgICAgICB0eXBlOiAnZmxvb2QnLFxuICAgICAgICB0aXRsZTogJ1Jpc2luZyBOaWxlIEZsb29kIScsXG4gICAgICAgIGRldGFpbDogJ0hpZ2ggd2F0ZXIgYWNjZWxlcmF0ZXMgYmFyZ2VzICgrNDUlKSBidXQgZmxvb2RzIGxvdyBsaW1lc3RvbmUgcXVhcnJpZXMuJyxcbiAgICAgICAgcmVtYWluaW5nU2Vjb25kczogMTAuMCxcbiAgICAgIH07XG4gICAgICB0aGlzLmVtaXQoJ2Zsb29kU3RhcnRlZCcpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcnVuUm95YWxJbnNwZWN0aW9uKGRheTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5pbnNwZWN0aW9uc1RvdGFsKys7XG4gICAgY29uc3QgZXhwZWN0ZWRQY3QgPSAoZGF5IC8gTUFYX0RBWVMpICogNzg7IC8vIEZhaXIgc2NoZWR1bGUgYmVuY2htYXJrXG4gICAgY29uc3QgYWN0dWFsUGN0ID0gKHRoaXMuYmxvY2tzUGxhY2VkIC8gdGhpcy5ibG9ja3NSZXF1aXJlZCkgKiAxMDA7XG4gICAgY29uc3Qgb25TY2hlZHVsZSA9IGFjdHVhbFBjdCA+PSBleHBlY3RlZFBjdCAtIDY7XG4gICAgY29uc3QgbW9yYWxlT2sgPSB0aGlzLm1vcmFsZSA+PSA1NTtcbiAgICBjb25zdCBmb29kT2sgPSB0aGlzLnJhdGlvbnMgPj0gMTIgJiYgIXRoaXMuZW1lcmdlbmN5UmF0aW9ucztcblxuICAgIGNvbnN0IGNoZWNrc1Bhc3NlZCA9IChvblNjaGVkdWxlID8gMSA6IDApICsgKG1vcmFsZU9rID8gMSA6IDApICsgKGZvb2RPayA/IDEgOiAwKTtcbiAgICBjb25zdCBwYXNzZWQgPSBjaGVja3NQYXNzZWQgPj0gMjtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHRoaXMuaW5zcGVjdGlvbnNQYXNzZWQrKztcbiAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDEwKTtcbiAgICAgIHRoaXMuc3RvbmUgPSBNYXRoLm1pbigyNjAsIHRoaXMuc3RvbmUgKyAyNCk7XG4gICAgICB0aGlzLnNjb3JlICs9IDE4MDtcbiAgICAgIGNvbnN0IHN1bW1hcnkgPSBgRGF5ICR7ZGF5fSBSb3lhbCBJbnNwZWN0aW9uIFBBU1NFRCEgKCsyNCBTdG9uZSwgKzEwJSBNb3JhbGUpYDtcbiAgICAgIHRoaXMuYWN0aXZlRXZlbnQgPSB7XG4gICAgICAgIHR5cGU6ICdpbnNwZWN0aW9uJyxcbiAgICAgICAgdGl0bGU6ICdSb3lhbCBJbnNwZWN0aW9uIFBhc3NlZCcsXG4gICAgICAgIGRldGFpbDogc3VtbWFyeSxcbiAgICAgICAgcmVtYWluaW5nU2Vjb25kczogNS41LFxuICAgICAgfTtcbiAgICAgIHRoaXMuZW1pdCgnaW5zcGVjdGlvblJlc3VsdCcsIHRydWUsIHN1bW1hcnkpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWF4KDUsIHRoaXMubW9yYWxlIC0gMTApO1xuICAgICAgY29uc3QgaXNzdWVzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgaWYgKCFvblNjaGVkdWxlKSBpc3N1ZXMucHVzaCgnYmVoaW5kIHNjaGVkdWxlJyk7XG4gICAgICBpZiAoIW1vcmFsZU9rKSBpc3N1ZXMucHVzaCgnbG93IG1vcmFsZScpO1xuICAgICAgaWYgKCFmb29kT2spIGlzc3Vlcy5wdXNoKHRoaXMuZW1lcmdlbmN5UmF0aW9ucyA/ICdzZWVkIHJhdGlvbmluZycgOiAnbG93IHJhdGlvbnMnKTtcbiAgICAgIGNvbnN0IHN1bW1hcnkgPSBgRGF5ICR7ZGF5fSBSb3lhbCBJbnNwZWN0aW9uIEZBSUxFRCAoJHtpc3N1ZXMuam9pbignLCAnKX0pLiAtMTAlIE1vcmFsZS5gO1xuICAgICAgdGhpcy5hY3RpdmVFdmVudCA9IHtcbiAgICAgICAgdHlwZTogJ2luc3BlY3Rpb24nLFxuICAgICAgICB0aXRsZTogJ1ZpemllciBXYXJuaW5nJyxcbiAgICAgICAgZGV0YWlsOiBzdW1tYXJ5LFxuICAgICAgICByZW1haW5pbmdTZWNvbmRzOiA1LjUsXG4gICAgICB9O1xuICAgICAgdGhpcy5lbWl0KCdpbnNwZWN0aW9uUmVzdWx0JywgZmFsc2UsIHN1bW1hcnkpO1xuICAgIH1cbiAgfVxuXG4gIGdldFNuYXBzaG90KCk6IFNpbVNuYXBzaG90IHtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLmdldFNlYXNvbigpO1xuICAgIGNvbnN0IG1ldGEgPSB0aGlzLmdldFNlYXNvbk1ldGEoc2Vhc29uKTtcbiAgICBjb25zdCByYXRlcyA9IHRoaXMuY29tcHV0ZVJhdGVzKCk7XG4gICAgY29uc3QgY29tcGxldGlvblBjdCA9IE1hdGgubWluKFxuICAgICAgMTAwLFxuICAgICAgTWF0aC5yb3VuZCgodGhpcy5ibG9ja3NQbGFjZWQgLyB0aGlzLmJsb2Nrc1JlcXVpcmVkKSAqIDEwMClcbiAgICApO1xuICAgIGNvbnN0IHB5cmFtaWRUaWVyID0gTWF0aC5taW4oXG4gICAgICA0LFxuICAgICAgTWF0aC5mbG9vcigodGhpcy5ibG9ja3NQbGFjZWQgLyB0aGlzLmJsb2Nrc1JlcXVpcmVkKSAqIDQuOTk5KVxuICAgICk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHN0eWxlOiB0aGlzLnN0eWxlLFxuICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCxcbiAgICAgIHNwZWVkTXVsdGlwbGllcjogdGhpcy5zcGVlZE11bHRpcGxpZXIsXG4gICAgICBkYXk6IE1hdGgubWluKE1BWF9EQVlTLCBNYXRoLmZsb29yKHRoaXMuZWxhcHNlZERheXMpICsgMSksXG4gICAgICBtYXhEYXlzOiBNQVhfREFZUyxcbiAgICAgIGRheXNMZWZ0OiBNYXRoLm1heCgwLCBNYXRoLmNlaWwoTUFYX0RBWVMgLSB0aGlzLmVsYXBzZWREYXlzKSksXG4gICAgICBzZWFzb24sXG4gICAgICBzZWFzb25MYWJlbDogbWV0YS5sYWJlbCxcbiAgICAgIHNlYXNvbkVmZmVjdDogbWV0YS5lZmZlY3QsXG4gICAgICBzdG9uZTogTWF0aC5mbG9vcih0aGlzLnN0b25lKSxcbiAgICAgIHJhdGlvbnM6IE1hdGguZmxvb3IodGhpcy5yYXRpb25zKSxcbiAgICAgIG1vcmFsZTogTWF0aC5yb3VuZCh0aGlzLm1vcmFsZSksXG4gICAgICB0b3RhbENyZXdzOiBUT1RBTF9DUkVXUyxcbiAgICAgIGNyZXdzOiB7IC4uLnRoaXMuY3Jld3MgfSxcbiAgICAgIHJlc3RpbmdDcmV3czogdGhpcy5nZXRSZXN0aW5nQ3Jld3MoKSxcbiAgICAgIGJsb2Nrc1BsYWNlZDogTWF0aC5mbG9vcih0aGlzLmJsb2Nrc1BsYWNlZCksXG4gICAgICBibG9ja3NSZXF1aXJlZDogdGhpcy5ibG9ja3NSZXF1aXJlZCxcbiAgICAgIGNvbXBsZXRpb25QY3QsXG4gICAgICBweXJhbWlkVGllcixcbiAgICAgIGVtZXJnZW5jeVJhdGlvbnM6IHRoaXMuZW1lcmdlbmN5UmF0aW9ucyxcbiAgICAgIGJhcmdlQ29vbGRvd246IE1hdGguY2VpbCh0aGlzLmJhcmdlQ29vbGRvd24pLFxuICAgICAgaGF1bGVyc0hhbHRlZDogcmF0ZXMuaGF1bGVyc0hhbHRlZCxcbiAgICAgIGhhbHRSZWFzb246IHJhdGVzLmhhbHRSZWFzb24sXG4gICAgICBhY3RpdmVFdmVudDogeyAuLi50aGlzLmFjdGl2ZUV2ZW50IH0sXG4gICAgICBpbnNwZWN0aW9uc1Bhc3NlZDogdGhpcy5pbnNwZWN0aW9uc1Bhc3NlZCxcbiAgICAgIGluc3BlY3Rpb25zVG90YWw6IHRoaXMuaW5zcGVjdGlvbnNUb3RhbCxcbiAgICAgIHNjb3JlOiBNYXRoLnJvdW5kKHRoaXMuc2NvcmUpLFxuICAgICAgYmVzdFNjb3JlOiB0aGlzLmJlc3RTY29yZSxcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICAgIGVuZFJlYXNvbjogdGhpcy5lbmRSZWFzb24sXG4gICAgICBiYXJnZXM6IHRoaXMuYmFyZ2VzLm1hcCgoYikgPT4gKHsgLi4uYiB9KSksXG4gICAgICBzZWxlY3RlZFNpdGU6IHRoaXMuc2VsZWN0ZWRTaXRlLFxuICAgICAgcmF0ZXM6IHtcbiAgICAgICAgcXVhcnJ5U3RvbmVQZXJEYXk6IE1hdGgucm91bmQocmF0ZXMucXVhcnJ5U3RvbmVQZXJEYXkgKiAxMCkgLyAxMCxcbiAgICAgICAgaGFyYm9yU3RvbmVQZXJEYXk6IE1hdGgucm91bmQocmF0ZXMuaGFyYm9yU3RvbmVQZXJEYXkgKiAxMCkgLyAxMCxcbiAgICAgICAgYmFrZXJ5UmF0aW9uc1BlckRheTogTWF0aC5yb3VuZChyYXRlcy5iYWtlcnlSYXRpb25zUGVyRGF5ICogMTApIC8gMTAsXG4gICAgICAgIHJhdGlvbkRyYWluUGVyRGF5OiBNYXRoLnJvdW5kKHJhdGVzLnJhdGlvbkRyYWluUGVyRGF5ICogMTApIC8gMTAsXG4gICAgICAgIHB5cmFtaWRCbG9ja3NQZXJEYXk6IE1hdGgucm91bmQocmF0ZXMucHlyYW1pZEJsb2Nrc1BlckRheSAqIDEwKSAvIDEwLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBHYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgUHlyYW1pZFNpbSB9IGZyb20gJy4vc2ltJztcbmltcG9ydCB0eXBlIHsgUHlyYW1pZFN0eWxlLCBTaW1TbmFwc2hvdCwgU2l0ZUlkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBVaUNvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogUHlyYW1pZFNpbTtcbiAgcHJpdmF0ZSBhdWRpbzogR2FtZUF1ZGlvO1xuICBwcml2YXRlIHNlbGVjdGVkU3R5bGU6IFB5cmFtaWRTdHlsZSA9ICdzdGVwcGVkJztcbiAgcHJpdmF0ZSBzY2VuZVJlYWR5ID0gZmFsc2U7XG5cbiAgLy8gQ2FjaGVkIERPTSBub2Rlc1xuICBwcml2YXRlIHRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICBwcml2YXRlIGJvdHRvbUFyZWEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWFyZWEnKSE7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgaGVscE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW92ZXJsYXknKSE7XG5cbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBvcHRTdGVwcGVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29wdC1zdGVwcGVkJykhO1xuICBwcml2YXRlIG9wdFNtb290aCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvcHQtc21vb3RoJykhO1xuICBwcml2YXRlIGNvbnRyb2xIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRyb2wtaGludCcpITtcblxuICBwcml2YXRlIHNlYXNvbkRvdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFzb24tZG90JykhO1xuICBwcml2YXRlIHNlYXNvbk5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLW5hbWUnKSE7XG4gIHByaXZhdGUgc2Vhc29uRWZmZWN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYXNvbi1lZmZlY3QnKSE7XG4gIHByaXZhdGUgc3RhdERheXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1kYXlzJykhO1xuICBwcml2YXRlIHN0YXRQcm9ncmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXByb2dyZXNzJykhO1xuICBwcml2YXRlIHByb2dyZXNzRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcm9ncmVzcy1maWxsJykhO1xuICBwcml2YXRlIHN0YXRTdG9uZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXN0b25lJykhO1xuICBwcml2YXRlIHN0YXRSYXRpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtcmF0aW9ucycpITtcbiAgcHJpdmF0ZSBzdGF0TW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtbW9yYWxlJykhO1xuICBwcml2YXRlIHN0YXRJZGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtaWRsZScpITtcblxuICBwcml2YXRlIGV2ZW50QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lcicpITtcbiAgcHJpdmF0ZSBidG5TcGVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNsb3NlSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtaGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYnRuQmFyZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWJhcmdlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYmFyZ2VTdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyZ2Utc3ViJykhO1xuICBwcml2YXRlIGJ0blJhdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmF0aW9uJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmF0aW9uU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JhdGlvbi1zdWInKSE7XG5cbiAgcHJpdmF0ZSBlbmRLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWtpY2tlcicpITtcbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVzYycpITtcbiAgcHJpdmF0ZSBzdW1TY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tc2NvcmUnKSE7XG4gIHByaXZhdGUgc3VtQmVzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tYmVzdCcpITtcbiAgcHJpdmF0ZSBzdW1EYXlzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1kYXlzJykhO1xuICBwcml2YXRlIHN1bUluc3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLWluc3AnKSE7XG4gIHByaXZhdGUgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogUHlyYW1pZFNpbSwgYXVkaW86IEdhbWVBdWRpbykge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLmFkYXB0Q29udHJvbEhpbnQoKTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYWRhcHRDb250cm9sSGludCgpOiB2b2lkIHtcbiAgICBjb25zdCBpc1RvdWNoID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgIGlmIChpc1RvdWNoKSB7XG4gICAgICB0aGlzLmNvbnRyb2xIaW50LnRleHRDb250ZW50ID1cbiAgICAgICAgJ1RhcCBidWlsZGluZ3Mgb3IgZG9jayBidXR0b25zIHRvIGFzc2lnbiBjcmV3cywgc2VuZCBiYXJnZXMsIGFuZCBtYW5hZ2UgcmF0aW9ucyc7XG4gICAgfVxuICB9XG5cbiAgbWFya1NjZW5lUmVhZHkoKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZVJlYWR5ID0gdHJ1ZTtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdCZWdpbiBDb25zdHJ1Y3Rpb24nO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIC8vIFN0eWxlIHNlbGVjdG9yIG9uIHRpdGxlIHNjcmVlblxuICAgIGNvbnN0IHNlbGVjdFN0eWxlID0gKHN0eWxlOiBQeXJhbWlkU3R5bGUpID0+IHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRTdHlsZSA9IHN0eWxlO1xuICAgICAgdGhpcy5vcHRTdGVwcGVkLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgc3R5bGUgPT09ICdzdGVwcGVkJyk7XG4gICAgICB0aGlzLm9wdFNtb290aC5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIHN0eWxlID09PSAnc21vb3RoJyk7XG4gICAgICB0aGlzLnNpbS5zZXRTdHlsZShzdHlsZSk7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgfTtcbiAgICB0aGlzLm9wdFN0ZXBwZWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiBzZWxlY3RTdHlsZSgnc3RlcHBlZCcpKTtcbiAgICB0aGlzLm9wdFNtb290aC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHNlbGVjdFN0eWxlKCdzbW9vdGgnKSk7XG5cbiAgICAvLyBTdGFydCBDVEFcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLnNjZW5lUmVhZHkpIHJldHVybjtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnZmFuZmFyZScsIHsgdm9sdW1lOiAwLjU1IH0pO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdSdW4odGhpcy5zZWxlY3RlZFN0eWxlKTtcbiAgICB9KTtcblxuICAgIC8vIFJlc3RhcnQgQ1RBXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdSdW4odGhpcy5zZWxlY3RlZFN0eWxlKTtcbiAgICB9KTtcblxuICAgIC8vIFRvcCBIVUQgY29udHJvbHNcbiAgICB0aGlzLmJ0blNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0udG9nZ2xlU3BlZWQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTRlgnO1xuICAgICAgdGhpcy5idG5NdXRlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIG11dGVkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNsb3NlSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgLy8gU2l0ZSBkb2NrIGNhcmRzICYgKy8tIGJ1dHRvbnNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignLnNpdGUtY2FyZCcpLmZvckVhY2goKGNhcmQpID0+IHtcbiAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgICBjb25zdCB0YXJnZXQgPSBlLnRhcmdldCBhcyBIVE1MRWxlbWVudDtcbiAgICAgICAgaWYgKHRhcmdldC5jbG9zZXN0KCcuc3RlcC1idG4nKSkgcmV0dXJuO1xuICAgICAgICBjb25zdCBzaXRlID0gY2FyZC5kYXRhc2V0LnNpdGUgYXMgU2l0ZUlkIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAoc2l0ZSkge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLnNpbS5zZWxlY3RTaXRlKHNpdGUpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuc3RlcC1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgY29uc3Qgc2l0ZSA9IGJ0bi5kYXRhc2V0LnNpdGUgYXMgU2l0ZUlkIHwgdW5kZWZpbmVkO1xuICAgICAgICBjb25zdCBhY3Rpb24gPSBidG4uZGF0YXNldC5hY3Rpb247XG4gICAgICAgIGlmICghc2l0ZSB8fCAhYWN0aW9uKSByZXR1cm47XG4gICAgICAgIGNvbnN0IG9rID0gdGhpcy5zaW0uYXNzaWduQ3JldyhzaXRlLCBhY3Rpb24gPT09ICdpbmMnID8gMSA6IC0xKTtcbiAgICAgICAgaWYgKG9rKSB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIFF1aWNrIEFjdGlvbnNcbiAgICB0aGlzLmJ0bkJhcmdlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgaWYgKHRoaXMuc2ltLmRpc3BhdGNoQmFyZ2UoKSkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NwbGFzaCcpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SYXRpb24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBvbiA9IHRoaXMuc2ltLnRvZ2dsZUVtZXJnZW5jeVJhdGlvbnMoKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheShvbiA/ICd3YXJuaW5nJyA6ICdjbGljaycpO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICAgIGlmICh0aGlzLnNjZW5lUmVhZHkpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5idG5TdGFydC5jbGljaygpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICAgIGlmIChlLmtleSA9PT0gJyAnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlUGF1c2UoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcxJykge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RTaXRlKCdxdWFycnknKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcyJykge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RTaXRlKCdoYXJib3InKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICczJykge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RTaXRlKCdiYWtlcnknKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICc0Jykge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RTaXRlKCdweXJhbWlkJyk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnKycgfHwgZS5rZXkgPT09ICc9JyB8fCBlLmtleSA9PT0gJ0Fycm93VXAnKSB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5hc3NpZ25DcmV3KHNuYXAuc2VsZWN0ZWRTaXRlLCAxKSkgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJy0nIHx8IGUua2V5ID09PSAnXycgfHwgZS5rZXkgPT09ICdBcnJvd0Rvd24nKSB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5hc3NpZ25DcmV3KHNuYXAuc2VsZWN0ZWRTaXRlLCAtMSkpIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ2InKSB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5kaXNwYXRjaEJhcmdlKCkpIHRoaXMuYXVkaW8ucGxheSgnc3BsYXNoJyk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdlJykge1xuICAgICAgICBjb25zdCBvbiA9IHRoaXMuc2ltLnRvZ2dsZUVtZXJnZW5jeVJhdGlvbnMoKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KG9uID8gJ3dhcm5pbmcnIDogJ2NsaWNrJyk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICByZW5kZXIoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLnRvcEh1ZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcbiAgICB0aGlzLmJvdHRvbUFyZWEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAnZ2FtZW92ZXInKTtcblxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5lbmRLaWNrZXIudGV4dENvbnRlbnQgPSBzbmFwLnZpY3RvcnkgPyAnUGhhcmFvaFx1MjAxOXMgSnViaWxlZSBUcml1bXBoJyA6ICdQcm9qZWN0IEhhbHRlZCc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gc25hcC52aWN0b3J5ID8gJ01vbnVtZW50IENvbXBsZXRlIScgOiAnSnViaWxlZSBNaXNzZWQnO1xuICAgICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID0gc25hcC5lbmRSZWFzb247XG4gICAgICB0aGlzLnN1bVNjb3JlLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuc2NvcmUpO1xuICAgICAgdGhpcy5zdW1CZXN0LnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuYmVzdFNjb3JlKTtcbiAgICAgIHRoaXMuc3VtRGF5cy50ZXh0Q29udGVudCA9IGAke3NuYXAuZGF5c0xlZnR9ZGA7XG4gICAgICB0aGlzLnN1bUluc3AudGV4dENvbnRlbnQgPSBgJHtzbmFwLmluc3BlY3Rpb25zUGFzc2VkfS8ke3NuYXAuaW5zcGVjdGlvbnNUb3RhbH1gO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICghaXNQbGF5aW5nKSByZXR1cm47XG5cbiAgICAvLyBTZWFzb24gJiBKdWJpbGVlXG4gICAgdGhpcy5zZWFzb25OYW1lLnRleHRDb250ZW50ID0gc25hcC5zZWFzb25MYWJlbDtcbiAgICB0aGlzLnNlYXNvbkVmZmVjdC50ZXh0Q29udGVudCA9IHNuYXAuc2Vhc29uRWZmZWN0O1xuICAgIHRoaXMuc2Vhc29uRG90LnN0eWxlLmJhY2tncm91bmQgPVxuICAgICAgc25hcC5zZWFzb24gPT09ICdha2hldCdcbiAgICAgICAgPyAnIzM0YThjNydcbiAgICAgICAgOiBzbmFwLnNlYXNvbiA9PT0gJ3BlcmV0J1xuICAgICAgICA/ICcjNGRhODY2J1xuICAgICAgICA6ICcjZWFiOTQ5JztcbiAgICB0aGlzLnN0YXREYXlzLnRleHRDb250ZW50ID0gYCR7c25hcC5kYXlzTGVmdH1kYDtcbiAgICB0aGlzLnN0YXREYXlzLmNsYXNzTmFtZSA9IGBzdGF0LXZhbCAke3NuYXAuZGF5c0xlZnQgPD0gMTUgPyAnZGFuZ2VyJyA6ICcnfWA7XG5cbiAgICAvLyBQcm9ncmVzc1xuICAgIHRoaXMuc3RhdFByb2dyZXNzLnRleHRDb250ZW50ID0gYCR7c25hcC5jb21wbGV0aW9uUGN0fSVgO1xuICAgIHRoaXMucHJvZ3Jlc3NGaWxsLnN0eWxlLndpZHRoID0gYCR7c25hcC5jb21wbGV0aW9uUGN0fSVgO1xuXG4gICAgLy8gUmVzb3VyY2VzXG4gICAgdGhpcy5zdGF0U3RvbmUudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5zdG9uZSk7XG4gICAgdGhpcy5zdGF0U3RvbmUuY2xhc3NOYW1lID0gYHN0YXQtdmFsICR7c25hcC5zdG9uZSA8IDEwID8gJ3dhcm4nIDogJyd9YDtcblxuICAgIHRoaXMuc3RhdFJhdGlvbnMudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5yYXRpb25zKTtcbiAgICB0aGlzLnN0YXRSYXRpb25zLmNsYXNzTmFtZSA9IGBzdGF0LXZhbCAke1xuICAgICAgc25hcC5yYXRpb25zIDw9IDUgPyAnZGFuZ2VyJyA6IHNuYXAucmF0aW9ucyA8IDIwID8gJ3dhcm4nIDogJydcbiAgICB9YDtcblxuICAgIHRoaXMuc3RhdE1vcmFsZS50ZXh0Q29udGVudCA9IGAke3NuYXAubW9yYWxlfSVgO1xuICAgIHRoaXMuc3RhdE1vcmFsZS5jbGFzc05hbWUgPSBgc3RhdC12YWwgJHtcbiAgICAgIHNuYXAubW9yYWxlIDwgMzUgPyAnZGFuZ2VyJyA6IHNuYXAubW9yYWxlIDwgNjAgPyAnd2FybicgOiAnZ29vZCdcbiAgICB9YDtcblxuICAgIHRoaXMuc3RhdElkbGUudGV4dENvbnRlbnQgPSBgJHtzbmFwLnJlc3RpbmdDcmV3c30vJHtzbmFwLnRvdGFsQ3Jld3N9YDtcblxuICAgIC8vIENvbnRyb2xzXG4gICAgdGhpcy5idG5TcGVlZC50ZXh0Q29udGVudCA9IGAke3NuYXAuc3BlZWRNdWx0aXBsaWVyfXhgO1xuICAgIHRoaXMuYnRuU3BlZWQuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5zcGVlZE11bHRpcGxpZXIgPT09IDIpO1xuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzbmFwLnBhdXNlZCA/ICdSZXN1bWUnIDogJ1BhdXNlJztcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAucGF1c2VkKTtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTRlgnO1xuICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBtdXRlZCk7XG5cbiAgICAvLyBFdmVudCAvIFdhcm5pbmcgQmFubmVyXG4gICAgaWYgKHNuYXAuYWN0aXZlRXZlbnQudHlwZSAhPT0gJ25vbmUnKSB7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTmFtZSA9IHNuYXAuYWN0aXZlRXZlbnQudHlwZTtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIudGV4dENvbnRlbnQgPSBgJHtzbmFwLmFjdGl2ZUV2ZW50LnRpdGxlfSBcdTIwMTQgJHtzbmFwLmFjdGl2ZUV2ZW50LmRldGFpbH1gO1xuICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2UgaWYgKHNuYXAuaGF1bGVyc0hhbHRlZCkge1xuICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc05hbWUgPSAnYWxlcnQnO1xuICAgICAgdGhpcy5ldmVudEJhbm5lci50ZXh0Q29udGVudCA9IGBBTEVSVDogJHtzbmFwLmhhbHRSZWFzb259IWA7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIFNpdGUgQ2FyZHNcbiAgICBjb25zdCBzaXRlczogU2l0ZUlkW10gPSBbJ3F1YXJyeScsICdoYXJib3InLCAnYmFrZXJ5JywgJ3B5cmFtaWQnXTtcbiAgICBmb3IgKGNvbnN0IHMgb2Ygc2l0ZXMpIHtcbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PihgLnNpdGUtY2FyZFtkYXRhLXNpdGU9XCIke3N9XCJdYCk7XG4gICAgICBpZiAoY2FyZCkge1xuICAgICAgICBjYXJkLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgc25hcC5zZWxlY3RlZFNpdGUgPT09IHMpO1xuICAgICAgICBjb25zdCBoYWx0ZWQgPVxuICAgICAgICAgIChzID09PSAncHlyYW1pZCcgJiYgc25hcC5oYXVsZXJzSGFsdGVkKSB8fFxuICAgICAgICAgIChzICE9PSAnYmFrZXJ5JyAmJiBzbmFwLmFjdGl2ZUV2ZW50LnR5cGUgPT09ICdzYW5kc3Rvcm0nKTtcbiAgICAgICAgY2FyZC5jbGFzc0xpc3QudG9nZ2xlKCdoYWx0ZWQnLCBoYWx0ZWQpO1xuICAgICAgfVxuICAgICAgY29uc3QgY291bnRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBjcmV3LSR7c31gKTtcbiAgICAgIGlmIChjb3VudEVsKSBjb3VudEVsLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuY3Jld3Nbc10pO1xuXG4gICAgICBjb25zdCBzdGF0dXNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBzdGF0dXMtJHtzfWApO1xuICAgICAgaWYgKHN0YXR1c0VsKSB7XG4gICAgICAgIGlmIChzID09PSAncXVhcnJ5Jykgc3RhdHVzRWwudGV4dENvbnRlbnQgPSBgKyR7c25hcC5yYXRlcy5xdWFycnlTdG9uZVBlckRheX0vZGA7XG4gICAgICAgIGVsc2UgaWYgKHMgPT09ICdoYXJib3InKSBzdGF0dXNFbC50ZXh0Q29udGVudCA9IGArJHtzbmFwLnJhdGVzLmhhcmJvclN0b25lUGVyRGF5fS9kYDtcbiAgICAgICAgZWxzZSBpZiAocyA9PT0gJ2Jha2VyeScpIHtcbiAgICAgICAgICBjb25zdCBuZXQgPVxuICAgICAgICAgICAgTWF0aC5yb3VuZCgoc25hcC5yYXRlcy5iYWtlcnlSYXRpb25zUGVyRGF5IC0gc25hcC5yYXRlcy5yYXRpb25EcmFpblBlckRheSkgKiAxMCkgL1xuICAgICAgICAgICAgMTA7XG4gICAgICAgICAgc3RhdHVzRWwudGV4dENvbnRlbnQgPSBgJHtuZXQgPj0gMCA/ICcrJyA6ICcnfSR7bmV0fS9kYDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzdGF0dXNFbC50ZXh0Q29udGVudCA9IGBUaWVyICR7c25hcC5weXJhbWlkVGllciArIDF9LzVgO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGluY0J0biA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3I8SFRNTEJ1dHRvbkVsZW1lbnQ+KFxuICAgICAgICBgLnN0ZXAtYnRuW2RhdGEtc2l0ZT1cIiR7c31cIl1bZGF0YS1hY3Rpb249XCJpbmNcIl1gXG4gICAgICApO1xuICAgICAgY29uc3QgZGVjQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oXG4gICAgICAgIGAuc3RlcC1idG5bZGF0YS1zaXRlPVwiJHtzfVwiXVtkYXRhLWFjdGlvbj1cImRlY1wiXWBcbiAgICAgICk7XG4gICAgICBpZiAoaW5jQnRuKSBpbmNCdG4uZGlzYWJsZWQgPSBzbmFwLnJlc3RpbmdDcmV3cyA8PSAwO1xuICAgICAgaWYgKGRlY0J0bikgZGVjQnRuLmRpc2FibGVkID0gc25hcC5jcmV3c1tzXSA8PSAwO1xuICAgIH1cblxuICAgIC8vIEFjdGlvbiBidXR0b25zXG4gICAgY29uc3QgaXNTYW5kc3Rvcm0gPSBzbmFwLmFjdGl2ZUV2ZW50LnR5cGUgPT09ICdzYW5kc3Rvcm0nO1xuICAgIGNvbnN0IGJhcmdlUmVhZHkgPSBzbmFwLmJhcmdlQ29vbGRvd24gPD0gMCAmJiAhaXNTYW5kc3Rvcm07XG4gICAgdGhpcy5idG5CYXJnZS5kaXNhYmxlZCA9ICFiYXJnZVJlYWR5O1xuICAgIHRoaXMuYnRuQmFyZ2UuY2xhc3NMaXN0LnRvZ2dsZSgnYmFyZ2UtcmVhZHknLCBiYXJnZVJlYWR5KTtcbiAgICB0aGlzLmJhcmdlU3ViLnRleHRDb250ZW50ID0gaXNTYW5kc3Rvcm1cbiAgICAgID8gJ1N0b3JtIEhhbHQnXG4gICAgICA6IGJhcmdlUmVhZHlcbiAgICAgID8gJ1JlYWR5ICgrU3RvbmUpJ1xuICAgICAgOiBgV2FpdCAke3NuYXAuYmFyZ2VDb29sZG93bn1zYDtcblxuICAgIHRoaXMuYnRuUmF0aW9uLmNsYXNzTGlzdC50b2dnbGUoJ3JhdGlvbi1vbicsIHNuYXAuZW1lcmdlbmN5UmF0aW9ucyk7XG4gICAgdGhpcy5yYXRpb25TdWIudGV4dENvbnRlbnQgPSBzbmFwLmVtZXJnZW5jeVJhdGlvbnMgPyAnQUNUSVZFICgtTW9yYWxlKScgOiAnT0ZGIChFbWVyZ2VuY3kpJztcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxNQUNUO0FBU0EsZUFBUyxXQUFXLFNBQVMsS0FBSztBQUNoQyxZQUFJLEVBQUUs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QUs7QUFBQSxVQUNyQjtBQUFBLFVBQ0EsS0FBSztBQUFBLFFBQ1A7QUFBQSxRQUNBLElBQUksU0FBaUI7QUFDbkIsZ0JBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxHQUFHLENBQUM7QUFDbEQsZ0JBQU0sS0FBSyxVQUFVO0FBQ3JCLG1CQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixnQkFBSSxLQUFLLEVBQUU7QUFBQSxVQUNiO0FBQ0EsK0JBQXFCO0FBQUEsUUFDdkI7QUFBQSxRQUNBLFFBQVE7QUFDTixjQUFJLFVBQVUsSUFBSTtBQUFBLFFBQ3BCO0FBQUEsUUFDQSxTQUFTO0FBQ1AsY0FBSSxVQUFVLEtBQUs7QUFBQSxRQUNyQjtBQUFBLFFBQ0EsVUFBVSxPQUFzQjtBQUM5QixjQUFJLFlBQVksU0FBUyxLQUFLLEtBQUs7QUFBQSxRQUNyQztBQUFBLFFBQ0EsV0FBVyxNQUFjLE9BQWU7QUFDdEMsaUJBQU8sSUFBSSxXQUFXLE1BQU0sS0FBSztBQUFBLFFBQ25DO0FBQUEsUUFDQSxnQkFBZ0I7QUFDZCxpQkFBTyxJQUFJLGNBQWM7QUFBQSxRQUMzQjtBQUFBLFFBQ0EseUJBQXlCO0FBQ3ZCLGlCQUFPLElBQUksdUJBQXVCO0FBQUEsUUFDcEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLHlCQUFxQjtBQUFBLEVBQ3ZCO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
