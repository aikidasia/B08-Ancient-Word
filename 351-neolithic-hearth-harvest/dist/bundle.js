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

  // ../tmp/pf-build-phaser-shim-fTNIUC/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-fTNIUC/phaser-global-shim.cjs"(exports, module) {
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
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.6,
        muteStorageKey: "neolithic_hearth_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/bgm_valley.mp3",
        assign: "assets/audio/sfx_assign.wav",
        harvest: "assets/audio/sfx_harvest.wav",
        unlock: "assets/audio/sfx_unlock.wav",
        season: "assets/audio/sfx_season.wav",
        winter_alert: "assets/audio/sfx_winter_alert.wav",
        fallow: "assets/audio/sfx_fallow.wav",
        gameover: "assets/audio/sfx_gameover.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, fadeMs: 900 });
      }
    }
    play(key, opts) {
      this.manager.playSfx(key, {
        volume: opts?.volume ?? 0.65,
        jitter: opts?.jitter ?? 0.06
      });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // src/hud.ts
  var SEASON_COLORS = {
    Spring: "#77b85a",
    Summer: "#e3ac34",
    Autumn: "#c96a2b",
    "Dry Winter": "#5b8fb8"
  };
  var HudController = class {
    sim;
    audio;
    toastTimeout = null;
    guideDismissed = false;
    // Cached DOM references
    topBar = document.getElementById("top-bar");
    bottomDock = document.getElementById("bottom-dock");
    titleOverlay = document.getElementById("title-overlay");
    endOverlay = document.getElementById("end-overlay");
    guideBanner = document.getElementById("guide-banner");
    toastBanner = document.getElementById("toast-banner");
    seasonDot = document.getElementById("season-dot");
    seasonName = document.getElementById("season-name");
    yearLabel = document.getElementById("year-label");
    seasonProgFill = document.getElementById("season-prog-fill");
    foodVal = document.getElementById("food-val");
    foodFill = document.getElementById("food-fill");
    winterMarker = document.getElementById("winter-marker");
    soilVal = document.getElementById("soil-val");
    scoreVal = document.getElementById("score-val");
    popVal = document.getElementById("pop-val");
    idleVal = document.getElementById("idle-val");
    laborVal = document.getElementById("labor-val");
    btnPause = document.getElementById("btn-pause");
    btnSpeed = document.getElementById("btn-speed");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    btnStart = document.getElementById("btn-start");
    btnRestart = document.getElementById("btn-restart");
    btnContinue = document.getElementById("btn-continue");
    btnRotateFallow = document.getElementById("btn-rotate-fallow");
    guideClose = document.getElementById("guide-close");
    roleCounts = {
      foraging: document.getElementById("count-foraging"),
      farming: document.getElementById("count-farming"),
      herding: document.getElementById("count-herding"),
      toolmaking: document.getElementById("count-toolmaking")
    };
    chipPotters = document.getElementById("chip-potters");
    chipWeavers = document.getElementById("chip-weavers");
    chipSickles = document.getElementById("chip-sickles");
    chipAxes = document.getElementById("chip-axes");
    chipIrrigation = document.getElementById("chip-irrigation");
    endTitle = document.getElementById("end-title");
    endSubtitle = document.getElementById("end-subtitle");
    endYears = document.getElementById("end-years");
    endScore = document.getElementById("end-score");
    endPop = document.getElementById("end-pop");
    endUnlocks = document.getElementById("end-unlocks");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindControls();
      this.bindSimEvents();
      this.render(this.sim.state);
    }
    bindControls() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("unlock", { volume: 0.55 });
        this.startPlaying();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("assign");
        this.endOverlay.classList.add("hud-hidden");
        this.sim.startNewGame();
      });
      this.btnContinue.addEventListener("click", () => {
        this.audio.play("assign");
        this.endOverlay.classList.add("hud-hidden");
        this.sim.setPaused(false);
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("assign", { volume: 0.45 });
        this.sim.togglePause();
      });
      this.btnSpeed.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("assign", { volume: 0.45 });
        this.sim.toggleSpeed();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Sound";
        this.btnMute.classList.toggle("active", muted);
      });
      this.btnHelp.addEventListener("click", () => {
        this.audio.play("assign", { volume: 0.4 });
        this.guideDismissed = false;
        this.guideBanner.classList.remove("hud-hidden");
      });
      this.guideClose.addEventListener("click", () => {
        this.guideDismissed = true;
        this.guideBanner.classList.add("hud-hidden");
      });
      this.btnRotateFallow.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("fallow");
        this.sim.rotateFallow();
        this.showToast({
          id: Date.now(),
          text: "Rotated Fallow plot \u2014 resting soil recovers fertility while healthy plots grow wheat.",
          kind: "info"
        });
      });
      document.querySelectorAll(".role-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          const role = btn.dataset.role;
          const delta = Number(btn.dataset.delta);
          if (this.sim.assignRole(role, delta)) {
            this.audio.play("assign");
          }
        });
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.state.screen === "title" && (e.code === "Enter" || e.code === "Space")) {
          e.preventDefault();
          this.audio.unlockAndStartBgm();
          this.startPlaying();
          return;
        }
        if (this.sim.state.screen !== "playing") return;
        if (e.code === "Space") {
          e.preventDefault();
          this.sim.togglePause();
        } else if (e.key === "f" || e.key === "F") {
          this.audio.play("fallow");
          this.sim.rotateFallow();
        } else if (e.key === "1") {
          if (this.sim.assignRole("foraging", 1)) this.audio.play("assign");
        } else if (e.key === "2") {
          if (this.sim.assignRole("farming", 1)) this.audio.play("assign");
        } else if (e.key === "3") {
          if (this.sim.assignRole("herding", 1)) this.audio.play("assign");
        } else if (e.key === "4") {
          if (this.sim.assignRole("toolmaking", 1)) this.audio.play("assign");
        } else if (e.key === "m" || e.key === "M") {
          const muted = this.audio.toggleMute();
          this.btnMute.textContent = muted ? "Muted" : "Sound";
        }
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", (state) => this.render(state));
      this.sim.on("alert", (alert) => this.showToast(alert));
      this.sim.on("seasonChanged", (season) => {
        if (season === "Dry Winter") {
          this.audio.play("winter_alert", { volume: 0.72 });
        } else if (season === "Autumn") {
          this.audio.play("harvest", { volume: 0.65 });
        } else {
          this.audio.play("season", { volume: 0.6 });
        }
      });
      this.sim.on("unlock", () => {
        this.audio.play("unlock", { volume: 0.75 });
      });
      this.sim.on("milestone", (year) => {
        this.audio.play("unlock", { volume: 0.85 });
        this.sim.setPaused(true);
        this.showEndModal(true, year);
      });
      this.sim.on("gameover", () => {
        this.audio.play("gameover", { volume: 0.8 });
        this.showEndModal(false, this.sim.state.year);
      });
    }
    startPlaying() {
      this.titleOverlay.classList.add("hud-hidden");
      this.endOverlay.classList.add("hud-hidden");
      this.topBar.classList.remove("hud-hidden");
      this.bottomDock.classList.remove("hud-hidden");
      if (!this.guideDismissed) {
        this.guideBanner.classList.remove("hud-hidden");
      }
      this.sim.startNewGame();
    }
    showEndModal(isMilestone, year) {
      const s = this.sim.state;
      const unlockedCount = Object.values(s.unlocks).filter(Boolean).length;
      if (isMilestone) {
        this.endTitle.textContent = "A Thriving Neolithic Decade!";
        this.endSubtitle.textContent = "Your nomadic band has flourished into a permanent river-valley settlement with granaries, domesticated herds, and skilled artisans.";
        this.btnContinue.classList.remove("hud-hidden");
      } else {
        this.endTitle.textContent = "The Hearth Grew Cold";
        this.endSubtitle.textContent = "Dry Winter claimed the last of the settlement. Rotate fallow farm plots and build grain surplus above the Winter line before the cold arrives.";
        this.btnContinue.classList.add("hud-hidden");
      }
      this.endYears.textContent = `Year ${year}`;
      this.endScore.textContent = `${Math.floor(s.score)}`;
      this.endPop.textContent = `${s.peakPopulation} Clan`;
      this.endUnlocks.textContent = `${unlockedCount} / 5`;
      this.endOverlay.classList.remove("hud-hidden");
    }
    showToast(alert) {
      this.toastBanner.textContent = alert.text;
      this.toastBanner.classList.remove("hud-hidden", "warn", "unlock");
      if (alert.kind === "warn") this.toastBanner.classList.add("warn");
      if (alert.kind === "unlock") this.toastBanner.classList.add("unlock");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.toastBanner.classList.add("hud-hidden");
        this.toastTimeout = null;
      }, 5200);
    }
    render(s) {
      const playing = s.screen === "playing";
      this.topBar.classList.toggle("hud-hidden", !playing);
      this.bottomDock.classList.toggle("hud-hidden", !playing);
      if (s.screen === "title") {
        this.titleOverlay.classList.remove("hud-hidden");
      } else {
        this.titleOverlay.classList.add("hud-hidden");
      }
      this.seasonName.textContent = s.season;
      this.seasonDot.style.background = SEASON_COLORS[s.season];
      this.yearLabel.textContent = `Year ${s.year} \xB7 Decade ${s.decade}`;
      this.seasonProgFill.style.width = `${Math.round(s.seasonProgress * 100)}%`;
      this.seasonProgFill.style.background = SEASON_COLORS[s.season];
      const foodInt = Math.floor(s.food);
      this.foodVal.textContent = `${foodInt} / ${s.winterNeed} win`;
      const pct = Math.min(100, s.food / s.maxFood * 100);
      const winterPct = Math.min(96, s.winterNeed / s.maxFood * 100);
      this.foodFill.style.width = `${pct.toFixed(1)}%`;
      this.winterMarker.style.left = `${winterPct.toFixed(1)}%`;
      this.foodFill.classList.toggle("safe", s.food >= s.winterNeed);
      this.foodFill.classList.toggle("danger", s.food < s.winterNeed * 0.45);
      this.soilVal.textContent = `${s.avgSoilHealth}%`;
      this.soilVal.style.color = s.famineWarning ? "#b53a2a" : s.avgSoilHealth >= 70 ? "#3f6e3b" : "#9e621c";
      this.scoreVal.textContent = `${Math.floor(s.score)}`;
      this.btnPause.textContent = s.paused ? "Resume" : "Pause";
      this.btnPause.classList.toggle("active", s.paused);
      this.btnSpeed.textContent = `${s.speed}x`;
      this.btnSpeed.classList.toggle("active", s.speed === 2);
      this.popVal.textContent = `${s.population} / ${s.maxPopulation}`;
      const idle = this.sim.getIdleCount();
      this.idleVal.textContent = idle > 0 ? `${idle} idle` : "All working";
      ["foraging", "farming", "herding", "toolmaking"].forEach((r) => {
        this.roleCounts[r].textContent = `${s.roles[r]}`;
      });
      this.chipPotters.classList.toggle("unlocked", s.unlocks.potters);
      this.chipWeavers.classList.toggle("unlocked", s.unlocks.weavers);
      this.chipSickles.classList.toggle("unlocked", s.unlocks.sickles);
      this.chipAxes.classList.toggle("unlocked", s.unlocks.axes);
      this.chipIrrigation.classList.toggle("unlocked", s.unlocks.irrigation);
      if (s.nextToolThreshold !== null) {
        this.laborVal.textContent = `${Math.floor(s.laborTime)}/${s.nextToolThreshold}`;
      } else {
        this.laborVal.textContent = "Maxed";
      }
    }
  };

  // src/scenes/VillageScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var WORLD_W = 1600;
  var WORLD_H = 900;
  var PLOT_POSITIONS = [
    { x: 985, y: 565 },
    { x: 1110, y: 625 },
    { x: 890, y: 632 },
    { x: 1015, y: 692 }
  ];
  var HUT_POSITIONS = [
    { x: 455, y: 558, scale: 0.38 },
    { x: 625, y: 515, scale: 0.36 },
    { x: 335, y: 635, scale: 0.37 },
    { x: 525, y: 690, scale: 0.39 }
  ];
  var STATION_POSITIONS = {
    hearth: { x: 780, y: 615 },
    granary: { x: 810, y: 505 },
    foraging: { x: 255, y: 530 },
    herding: { x: 1275, y: 545 },
    toolmaking: { x: 660, y: 725 },
    potters: { x: 725, y: 452 },
    weavers: { x: 1155, y: 492 }
  };
  var SEASON_THEMES = {
    Spring: { overlayColor: 10346640, overlayAlpha: 0.06, particleColor: 16773877, windX: 18, fallY: 22 },
    Summer: { overlayColor: 16765545, overlayAlpha: 0.08, particleColor: 16771205, windX: 12, fallY: 8 },
    Autumn: { overlayColor: 14253362, overlayAlpha: 0.13, particleColor: 14248743, windX: 28, fallY: 32 },
    "Dry Winter": { overlayColor: 6459320, overlayAlpha: 0.22, particleColor: 14478327, windX: 55, fallY: 28 }
  };
  var VillageScene = class extends import_phaser.default.Scene {
    sim;
    onPlotClick;
    onReady;
    worldContainer;
    seasonOverlay;
    hearthGlow;
    irrigationGfx;
    riverRippleGfx;
    hutSprites = [];
    plotSprites = [];
    plotLabels = [];
    potterSprite;
    weaverSprite;
    granarySprite;
    hearthSprite;
    villagers = [];
    popups = [];
    particles = [];
    emberParticles = [];
    elapsed = 0;
    lastUnlockedPotters = false;
    lastUnlockedWeavers = false;
    lastHutsCount = 2;
    constructor() {
      super({ key: "VillageScene" });
    }
    bindController(sim, onPlotClick, onReady) {
      this.sim = sim;
      this.onPlotClick = onPlotClick;
      this.onReady = onReady;
    }
    preload() {
      this.load.image("valley_bg", "assets/backgrounds/valley_diorama.png");
      this.load.image("mudbrick_hut", "assets/sprites/mudbrick_hut.png");
      this.load.image("hearth_fire", "assets/sprites/hearth_fire.png");
      this.load.image("granary", "assets/sprites/granary.png");
      this.load.image("animal_pen", "assets/sprites/animal_pen.png");
      this.load.image("forage_grove", "assets/sprites/forage_grove.png");
      this.load.image("tool_camp", "assets/sprites/tool_camp.png");
      this.load.image("villager", "assets/sprites/villager.png");
      this.load.spritesheet("wheat_plots", "assets/sprites/wheat_plot_states_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("artisan_workshops", "assets/sprites/artisan_workshops_2x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
    }
    create() {
      this.hutSprites = [];
      this.plotSprites = [];
      this.plotLabels = [];
      this.villagers = [];
      this.popups = [];
      this.particles = [];
      this.emberParticles = [];
      this.lastUnlockedPotters = false;
      this.lastUnlockedWeavers = false;
      this.lastHutsCount = 2;
      this.worldContainer = this.add.container(0, 0);
      const bg = this.add.image(WORLD_W / 2, WORLD_H / 2, "valley_bg");
      bg.setDisplaySize(WORLD_W, WORLD_H);
      this.worldContainer.add(bg);
      this.riverRippleGfx = this.add.graphics();
      this.worldContainer.add(this.riverRippleGfx);
      this.irrigationGfx = this.add.graphics();
      this.worldContainer.add(this.irrigationGfx);
      this.potterSprite = this.add.sprite(STATION_POSITIONS.potters.x, STATION_POSITIONS.potters.y, "artisan_workshops", 0).setScale(0.32).setOrigin(0.5, 0.72).setVisible(false);
      this.worldContainer.add(this.potterSprite);
      this.weaverSprite = this.add.sprite(STATION_POSITIONS.weavers.x, STATION_POSITIONS.weavers.y, "artisan_workshops", 1).setScale(0.32).setOrigin(0.5, 0.72).setVisible(false);
      this.worldContainer.add(this.weaverSprite);
      this.granarySprite = this.add.image(STATION_POSITIONS.granary.x, STATION_POSITIONS.granary.y, "granary").setScale(0.35).setOrigin(0.5, 0.75);
      this.worldContainer.add(this.granarySprite);
      const grove = this.add.image(STATION_POSITIONS.foraging.x, STATION_POSITIONS.foraging.y, "forage_grove").setScale(0.45).setOrigin(0.5, 0.72);
      this.worldContainer.add(grove);
      const pen = this.add.image(STATION_POSITIONS.herding.x, STATION_POSITIONS.herding.y, "animal_pen").setScale(0.46).setOrigin(0.5, 0.65);
      this.worldContainer.add(pen);
      HUT_POSITIONS.forEach((pos, idx) => {
        const hut = this.add.image(pos.x, pos.y, "mudbrick_hut").setScale(pos.scale).setOrigin(0.5, 0.75).setVisible(idx < 2);
        this.hutSprites.push(hut);
        this.worldContainer.add(hut);
      });
      PLOT_POSITIONS.forEach((pos, idx) => {
        const plot = this.add.sprite(pos.x, pos.y, "wheat_plots", idx === 3 ? 0 : 1).setScale(0.38).setOrigin(0.5, 0.68).setInteractive({ useHandCursor: true });
        plot.on("pointerover", () => {
          plot.setScale(0.41);
        });
        plot.on("pointerout", () => {
          plot.setScale(0.38);
        });
        plot.on("pointerdown", () => {
          this.onPlotClick?.(idx);
        });
        const label = this.add.text(pos.x, pos.y + 38, "95%", {
          fontFamily: "VarelaUI, sans-serif",
          fontSize: "14px",
          fontStyle: "bold",
          color: "#fff8e7",
          backgroundColor: "rgba(54, 32, 16, 0.76)",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5, 0.5);
        this.plotSprites.push(plot);
        this.plotLabels.push(label);
        this.worldContainer.add([plot, label]);
      });
      this.hearthGlow = this.add.circle(STATION_POSITIONS.hearth.x, STATION_POSITIONS.hearth.y - 6, 78, 16751411, 0.22).setBlendMode(import_phaser.default.BlendModes.ADD);
      this.hearthSprite = this.add.image(STATION_POSITIONS.hearth.x, STATION_POSITIONS.hearth.y, "hearth_fire").setScale(0.34).setOrigin(0.5, 0.66);
      this.worldContainer.add([this.hearthGlow, this.hearthSprite]);
      const toolCamp = this.add.image(STATION_POSITIONS.toolmaking.x, STATION_POSITIONS.toolmaking.y, "tool_camp").setScale(0.37).setOrigin(0.5, 0.72);
      this.worldContainer.add(toolCamp);
      this.seasonOverlay = this.add.rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 10346640, 0.06).setDepth(50);
      this.worldContainer.add(this.seasonOverlay);
      for (let i = 0; i < 24; i++) {
        const p = this.add.circle(
          import_phaser.default.Math.Between(0, WORLD_W),
          import_phaser.default.Math.Between(0, WORLD_H),
          import_phaser.default.Math.FloatBetween(2.2, 4.2),
          16773877,
          0.55
        );
        this.worldContainer.add(p);
        this.particles.push({
          gfx: p,
          vx: 16,
          vy: 20,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: import_phaser.default.Math.FloatBetween(10, 24)
        });
      }
      for (let i = 0; i < 8; i++) {
        const ember = this.add.circle(
          STATION_POSITIONS.hearth.x + import_phaser.default.Math.Between(-12, 12),
          STATION_POSITIONS.hearth.y - import_phaser.default.Math.Between(8, 42),
          import_phaser.default.Math.FloatBetween(1.8, 3),
          16761165,
          0.75
        );
        this.worldContainer.add(ember);
        this.emberParticles.push({
          gfx: ember,
          vx: import_phaser.default.Math.FloatBetween(-6, 6),
          vy: import_phaser.default.Math.FloatBetween(-26, -16),
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 8
        });
      }
      if (this.sim) {
        this.syncFromState(this.sim.state);
        this.sim.on("stateChanged", this.handleStateChanged, this);
        this.sim.on("yieldPopup", this.handleYieldPopup, this);
      }
      this.layoutViewport(this.scale.width, this.scale.height);
      this.scale.off("resize", this.handleResize, this);
      this.scale.on("resize", this.handleResize, this);
      this.events.once("shutdown", () => {
        if (this.sim) {
          this.sim.off("stateChanged", this.handleStateChanged, this);
          this.sim.off("yieldPopup", this.handleYieldPopup, this);
        }
        this.scale.off("resize", this.handleResize, this);
      });
      this.onReady?.();
    }
    handleResize(gameSize) {
      this.layoutViewport(gameSize.width, gameSize.height);
    }
    layoutViewport(viewW, viewH) {
      if (!this.worldContainer || viewW <= 0 || viewH <= 0) return;
      const scaleX = viewW / WORLD_W;
      const scaleY = viewH / WORLD_H;
      const scale = Math.max(scaleX, scaleY);
      this.worldContainer.setScale(scale);
      const worldScaledW = WORLD_W * scale;
      const worldScaledH = WORLD_H * scale;
      const offsetX = (viewW - worldScaledW) * 0.5;
      const offsetY = Math.min(0, Math.max(viewH - worldScaledH, (viewH - worldScaledH) * 0.58));
      this.worldContainer.setPosition(offsetX, offsetY);
    }
    handleStateChanged(state) {
      this.syncFromState(state);
    }
    syncFromState(state) {
      if (!this.plotSprites.length) return;
      state.plots.forEach((p, idx) => {
        const sprite = this.plotSprites[idx];
        const label = this.plotLabels[idx];
        if (!sprite || !label) return;
        sprite.setFrame(p.visualFrame);
        const fert = Math.round(p.fertility);
        if (p.isFallow) {
          label.setText(`FALLOW ${fert}%`);
          label.setColor("#b6f29c");
        } else if (fert < 30) {
          label.setText(`DRY ${fert}%`);
          label.setColor("#ff9d87");
        } else {
          label.setText(`SOIL ${fert}%`);
          label.setColor("#fff5d6");
        }
      });
      if (state.hutsCount !== this.lastHutsCount) {
        for (let i = 0; i < this.hutSprites.length; i++) {
          const shouldShow = i < state.hutsCount;
          if (shouldShow && !this.hutSprites[i].visible) {
            this.popInStructure(this.hutSprites[i], HUT_POSITIONS[i].scale);
          } else if (!shouldShow) {
            this.hutSprites[i].setVisible(false);
          }
        }
        this.lastHutsCount = state.hutsCount;
      }
      if (state.unlocks.potters && !this.lastUnlockedPotters) {
        this.lastUnlockedPotters = true;
        this.popInStructure(this.potterSprite, 0.32);
      } else if (!state.unlocks.potters) {
        this.lastUnlockedPotters = false;
        this.potterSprite.setVisible(false);
      }
      if (state.unlocks.weavers && !this.lastUnlockedWeavers) {
        this.lastUnlockedWeavers = true;
        this.popInStructure(this.weaverSprite, 0.32);
      } else if (!state.unlocks.weavers) {
        this.lastUnlockedWeavers = false;
        this.weaverSprite.setVisible(false);
      }
      this.irrigationGfx.clear();
      if (state.unlocks.irrigation) {
        this.irrigationGfx.lineStyle(5, 6071480, 0.72);
        this.irrigationGfx.beginPath();
        this.irrigationGfx.moveTo(930, 420);
        this.irrigationGfx.lineTo(955, 555);
        this.irrigationGfx.lineTo(1080, 618);
        this.irrigationGfx.moveTo(955, 555);
        this.irrigationGfx.lineTo(860, 622);
        this.irrigationGfx.strokePath();
      }
      this.syncVillagers(state);
    }
    popInStructure(obj, targetScale) {
      obj.setVisible(true);
      obj.setScale(targetScale * 0.2);
      this.tweens.add({
        targets: obj,
        scaleX: targetScale,
        scaleY: targetScale,
        duration: 520,
        ease: "Back.Out"
      });
    }
    syncVillagers(state) {
      const desiredRoles = [];
      for (let i = 0; i < state.roles.foraging; i++) desiredRoles.push("foraging");
      for (let i = 0; i < state.roles.farming; i++) desiredRoles.push("farming");
      for (let i = 0; i < state.roles.herding; i++) desiredRoles.push("herding");
      for (let i = 0; i < state.roles.toolmaking; i++) desiredRoles.push("toolmaking");
      while (desiredRoles.length < state.population) desiredRoles.push("idle");
      while (this.villagers.length < desiredRoles.length) {
        const idx = this.villagers.length;
        const hx = STATION_POSITIONS.hearth.x + import_phaser.default.Math.Between(-45, 45);
        const hy = STATION_POSITIONS.hearth.y + import_phaser.default.Math.Between(-25, 35);
        const shadow = this.add.ellipse(hx, hy + 4, 24, 10, 2496010, 0.35);
        const sprite = this.add.image(hx, hy, "villager").setScale(0.24).setOrigin(0.5, 0.92);
        this.worldContainer.add([shadow, sprite]);
        const role = desiredRoles[idx];
        const dest = this.getDestinationForRole(role, idx);
        this.villagers.push({
          sprite,
          shadow,
          role,
          homeX: hx,
          homeY: hy,
          targetX: dest.x,
          targetY: dest.y,
          goingToWork: true,
          waitTimer: import_phaser.default.Math.FloatBetween(0.2, 1.5),
          bobPhase: Math.random() * Math.PI * 2,
          speed: import_phaser.default.Math.FloatBetween(54, 72)
        });
      }
      while (this.villagers.length > desiredRoles.length) {
        const v = this.villagers.pop();
        if (v) {
          v.sprite.destroy();
          v.shadow.destroy();
        }
      }
      for (let i = 0; i < this.villagers.length; i++) {
        const v = this.villagers[i];
        const newRole = desiredRoles[i];
        if (v.role !== newRole) {
          v.role = newRole;
          const dest = this.getDestinationForRole(newRole, i);
          v.targetX = dest.x;
          v.targetY = dest.y;
          v.goingToWork = true;
          v.waitTimer = 0;
        }
      }
    }
    getDestinationForRole(role, seed) {
      const jitterX = seed * 37 % 44 - 22;
      const jitterY = seed * 29 % 30 - 15;
      if (role === "foraging") {
        return { x: STATION_POSITIONS.foraging.x + 25 + jitterX, y: STATION_POSITIONS.foraging.y + 18 + jitterY };
      }
      if (role === "farming") {
        const activePlots = this.sim?.state.plots.filter((p) => !p.isFallow) ?? [];
        const chosen = activePlots.length > 0 ? activePlots[seed % activePlots.length].id : seed % 4;
        const pos = PLOT_POSITIONS[chosen] ?? PLOT_POSITIONS[0];
        return { x: pos.x + jitterX * 0.7, y: pos.y + 8 + jitterY * 0.6 };
      }
      if (role === "herding") {
        return { x: STATION_POSITIONS.herding.x - 15 + jitterX, y: STATION_POSITIONS.herding.y + 24 + jitterY };
      }
      if (role === "toolmaking") {
        return { x: STATION_POSITIONS.toolmaking.x + jitterX, y: STATION_POSITIONS.toolmaking.y + 10 + jitterY };
      }
      return { x: STATION_POSITIONS.hearth.x + jitterX * 1.4, y: STATION_POSITIONS.hearth.y + 16 + jitterY };
    }
    handleYieldPopup(ev) {
      for (let i = this.popups.length - 1; i >= 0; i--) {
        const existing = this.popups[i];
        if (existing.life < 0.7 && existing.text.getData("source") === ev.source) {
          existing.text.destroy();
          this.popups.splice(i, 1);
        }
      }
      let x = STATION_POSITIONS.hearth.x;
      let y = STATION_POSITIONS.hearth.y - 30;
      if (ev.source === "foraging") {
        x = STATION_POSITIONS.foraging.x;
        y = STATION_POSITIONS.foraging.y - 45;
      } else if (ev.source === "farming" || ev.source === "fallow") {
        x = 1005;
        y = 595;
      } else if (ev.source === "herding") {
        x = STATION_POSITIONS.herding.x;
        y = STATION_POSITIONS.herding.y - 40;
      } else if (ev.source === "winter") {
        x = STATION_POSITIONS.granary.x;
        y = STATION_POSITIONS.granary.y - 55;
      }
      const txt = this.add.text(x + import_phaser.default.Math.Between(-18, 18), y, ev.label, {
        fontFamily: "VarelaUI, sans-serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: ev.color,
        stroke: "#2e1a0d",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(60).setData("source", ev.source);
      this.worldContainer.add(txt);
      this.popups.push({ text: txt, vy: -34, life: 0, maxLife: 1.75 });
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.1);
      this.elapsed += dt;
      if (this.sim) {
        this.sim.step(dt);
      }
      const season = this.sim?.state.season ?? "Spring";
      const theme = SEASON_THEMES[season];
      this.seasonOverlay.setFillStyle(theme.overlayColor, theme.overlayAlpha);
      const winterBoost = season === "Dry Winter" ? 1.35 : 1;
      const pulse = 0.2 + Math.sin(this.elapsed * 7.2) * 0.045 + Math.cos(this.elapsed * 13.1) * 0.025;
      this.hearthGlow.setAlpha(pulse * winterBoost);
      this.hearthGlow.setScale(0.95 + Math.sin(this.elapsed * 5.4) * 0.06);
      this.riverRippleGfx.clear();
      this.riverRippleGfx.lineStyle(2, 14218231, 0.38);
      for (let i = 0; i < 6; i++) {
        const prog = (this.elapsed * 0.18 + i * 0.17) % 1;
        const rx = 280 + prog * 960;
        const ry = 230 + Math.sin(prog * 3.1 + i) * 32 + prog * 140;
        this.riverRippleGfx.beginPath();
        this.riverRippleGfx.moveTo(rx - 18, ry);
        this.riverRippleGfx.lineTo(rx + 18, ry + 4);
        this.riverRippleGfx.strokePath();
      }
      const animMult = this.sim?.state.paused ? 0 : this.sim?.state.speed ?? 1;
      const vdt = dt * animMult;
      for (let i = 0; i < this.villagers.length; i++) {
        const v = this.villagers[i];
        if (v.waitTimer > 0) {
          v.waitTimer -= vdt;
          continue;
        }
        const dx = v.targetX - v.sprite.x;
        const dy = v.targetY - v.sprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 6) {
          v.waitTimer = import_phaser.default.Math.FloatBetween(1.1, 2.6);
          v.goingToWork = !v.goingToWork;
          if (v.goingToWork) {
            const dest = this.getDestinationForRole(v.role, i);
            v.targetX = dest.x;
            v.targetY = dest.y;
          } else {
            v.targetX = v.homeX;
            v.targetY = v.homeY;
          }
        } else if (vdt > 0) {
          const step = Math.min(dist, v.speed * vdt);
          v.sprite.x += dx / dist * step;
          v.sprite.y += dy / dist * step;
          v.sprite.setFlipX(dx < -1);
          v.bobPhase += vdt * 11;
          const bob = Math.abs(Math.sin(v.bobPhase)) * 4.5;
          v.shadow.setPosition(v.sprite.x, v.sprite.y + 2);
          v.sprite.setOrigin(0.5, 0.92 + bob * 8e-3);
        }
      }
      for (const p of this.particles) {
        p.gfx.setFillStyle(theme.particleColor, season === "Dry Winter" ? 0.65 : 0.48);
        p.swayPhase += dt * 1.8;
        p.gfx.x += (theme.windX + Math.sin(p.swayPhase) * p.swayAmp) * dt;
        p.gfx.y += theme.fallY * dt;
        if (p.gfx.x > WORLD_W + 20) p.gfx.x = -20;
        if (p.gfx.y > WORLD_H + 20) {
          p.gfx.y = -15;
          p.gfx.x = import_phaser.default.Math.Between(0, WORLD_W);
        }
      }
      for (const e of this.emberParticles) {
        e.swayPhase += dt * 4.5;
        e.gfx.x += (e.vx + Math.sin(e.swayPhase) * 8) * dt;
        e.gfx.y += e.vy * dt;
        if (e.gfx.y < STATION_POSITIONS.hearth.y - 58) {
          e.gfx.x = STATION_POSITIONS.hearth.x + import_phaser.default.Math.Between(-14, 14);
          e.gfx.y = STATION_POSITIONS.hearth.y - 6;
        }
      }
      for (let i = this.popups.length - 1; i >= 0; i--) {
        const pop = this.popups[i];
        pop.life += dt;
        pop.text.y += pop.vy * dt;
        const alpha = Math.max(0, 1 - pop.life / pop.maxLife);
        pop.text.setAlpha(alpha);
        if (pop.life >= pop.maxLife) {
          pop.text.destroy();
          this.popups.splice(i, 1);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var SEASONS = ["Spring", "Summer", "Autumn", "Dry Winter"];
  var SEASON_DURATION_SEC = 16;
  var TOOL_THRESHOLDS = {
    sickles: 60,
    axes: 160,
    irrigation: 300
  };
  var SettlementSim = class extends eventemitter3_default {
    state;
    seasonElapsed = 0;
    yieldTickAccum = 0;
    alertSeq = 1;
    fallowWarningCooldown = 0;
    winterAlertFiredThisYear = false;
    constructor() {
      super();
      this.state = this.createInitialState("title");
    }
    createInitialState(screen) {
      const plots = [
        { id: 0, fertility: 95, isFallow: false, visualFrame: 1 },
        { id: 1, fertility: 92, isFallow: false, visualFrame: 1 },
        { id: 2, fertility: 90, isFallow: false, visualFrame: 1 },
        { id: 3, fertility: 100, isFallow: true, visualFrame: 0 }
      ];
      const pop = 6;
      const winterNeed = this.computeWinterNeed(pop, false);
      return {
        screen,
        paused: false,
        speed: 1,
        year: 1,
        decade: 1,
        seasonIndex: 0,
        season: "Spring",
        seasonProgress: 0,
        population: pop,
        maxPopulation: 16,
        peakPopulation: pop,
        roles: {
          foraging: 2,
          farming: 2,
          herding: 1,
          toolmaking: 1
        },
        food: 68,
        maxFood: 140,
        winterNeed,
        laborTime: 0,
        nextToolThreshold: TOOL_THRESHOLDS.sickles,
        nextToolName: "Stone Sickles",
        plots,
        avgSoilHealth: this.computeAvgSoil(plots),
        famineWarning: false,
        starvationTimer: 0,
        unlocks: {
          potters: false,
          weavers: false,
          sickles: false,
          axes: false,
          irrigation: false
        },
        score: 0,
        decadeMilestoneShown: false,
        hutsCount: 2
      };
    }
    startNewGame() {
      this.seasonElapsed = 0;
      this.yieldTickAccum = 0;
      this.fallowWarningCooldown = 0;
      this.winterAlertFiredThisYear = false;
      this.state = this.createInitialState("playing");
      this.updatePlotVisuals();
      this.emit("stateChanged", this.state);
    }
    setPaused(paused) {
      if (this.state.screen !== "playing") return;
      this.state.paused = paused;
      this.emit("stateChanged", this.state);
    }
    togglePause() {
      this.setPaused(!this.state.paused);
    }
    toggleSpeed() {
      if (this.state.screen !== "playing") return;
      this.state.speed = this.state.speed === 1 ? 2 : 1;
      this.emit("stateChanged", this.state);
    }
    getAssignedCount() {
      const r = this.state.roles;
      return r.foraging + r.farming + r.herding + r.toolmaking;
    }
    getIdleCount() {
      return Math.max(0, this.state.population - this.getAssignedCount());
    }
    assignRole(role, delta) {
      if (this.state.screen !== "playing") return false;
      const current = this.state.roles[role];
      if (delta > 0) {
        if (this.getIdleCount() > 0) {
          this.state.roles[role] = current + 1;
        } else {
          const others = ["foraging", "farming", "herding", "toolmaking"].filter(
            (r) => r !== role && this.state.roles[r] > 0
          );
          if (others.length === 0) return false;
          others.sort((a, b) => this.state.roles[b] - this.state.roles[a]);
          this.state.roles[others[0]] -= 1;
          this.state.roles[role] = current + 1;
        }
        this.emit("stateChanged", this.state);
        return true;
      } else if (delta < 0 && current > 0) {
        this.state.roles[role] = current - 1;
        this.emit("stateChanged", this.state);
        return true;
      }
      return false;
    }
    togglePlotFallow(plotId) {
      if (this.state.screen !== "playing") return false;
      const plot = this.state.plots[plotId];
      if (!plot) return false;
      plot.isFallow = !plot.isFallow;
      this.updatePlotVisuals();
      this.emit("yieldPopup", {
        source: "fallow",
        amount: 0,
        label: plot.isFallow ? "Resting Fallow" : "Plot Planted",
        color: plot.isFallow ? "#8fd47e" : "#f7d06b"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    rotateFallow() {
      if (this.state.screen !== "playing") return;
      const active = this.state.plots.filter((p) => !p.isFallow);
      const fallow = this.state.plots.filter((p) => p.isFallow);
      if (active.length > 0) {
        active.sort((a, b) => a.fertility - b.fertility);
        active[0].isFallow = true;
      }
      if (fallow.length > 0) {
        fallow.sort((a, b) => b.fertility - a.fertility);
        if (fallow[0].fertility >= 60) {
          fallow[0].isFallow = false;
        }
      }
      this.updatePlotVisuals();
      this.emit("stateChanged", this.state);
    }
    step(rawDt) {
      if (this.state.screen !== "playing" || this.state.paused) return;
      const dt = Math.min(rawDt, 0.25) * this.state.speed;
      if (dt <= 0) return;
      this.seasonElapsed += dt;
      this.yieldTickAccum += dt;
      if (this.fallowWarningCooldown > 0) {
        this.fallowWarningCooldown = Math.max(0, this.fallowWarningCooldown - dt);
      }
      this.updateResources(dt);
      if (this.yieldTickAccum >= 2.8) {
        this.yieldTickAccum -= 2.8;
        this.emitPeriodicYieldPopups();
      }
      while (this.seasonElapsed >= SEASON_DURATION_SEC) {
        this.seasonElapsed -= SEASON_DURATION_SEC;
        this.advanceSeason();
        if (this.state.screen !== "playing") break;
      }
      this.state.seasonProgress = Math.min(1, this.seasonElapsed / SEASON_DURATION_SEC);
      this.state.avgSoilHealth = this.computeAvgSoil(this.state.plots);
      this.updatePlotVisuals();
      this.checkUnlocks();
      this.emit("stateChanged", this.state);
    }
    updateResources(dt) {
      const s = this.state;
      const season = s.season;
      const r = s.roles;
      const sickleMult = s.unlocks.sickles ? 1.35 : 1;
      const axeMult = s.unlocks.axes ? 1.3 : 1;
      const irrigateMult = s.unlocks.irrigation ? 1.35 : 1;
      const forageSeasonMult = season === "Spring" ? 1 : season === "Summer" ? 1.15 : season === "Autumn" ? 0.9 : 0.22;
      const forageRate = r.foraging * 0.62 * forageSeasonMult * axeMult;
      const activePlots = s.plots.filter((p) => !p.isFallow);
      const farmSeasonMult = season === "Spring" ? 0.35 : season === "Summer" ? 0.95 : season === "Autumn" ? 1.85 : 0;
      let soilEfficiency = 0;
      if (activePlots.length > 0) {
        let sum = 0;
        for (const p of activePlots) {
          sum += p.fertility < 30 ? 0.3 : 0.55 + p.fertility / 100 * 0.6;
        }
        const plotCoverage = Math.min(1, activePlots.length / Math.max(1, r.farming * 0.5));
        soilEfficiency = sum / activePlots.length * plotCoverage;
      }
      const farmRate = r.farming * 1.15 * farmSeasonMult * soilEfficiency * sickleMult * irrigateMult;
      const herdSeasonMult = season === "Dry Winter" ? 0.68 : 1;
      const herdRate = r.herding * 0.72 * herdSeasonMult * axeMult;
      const laborRate = r.toolmaking * 2.4 + this.getAssignedCount() * 0.22 + this.getIdleCount() * 0.15;
      s.laborTime += laborRate * dt;
      const depleteBase = s.unlocks.irrigation ? 0.85 : 1.45;
      const farmerPressure = r.farming > 0 ? Math.min(1.6, 0.75 + r.farming * 0.18) : 0.35;
      for (const plot of s.plots) {
        if (plot.isFallow) {
          const recoverRate = season === "Spring" ? 2.8 : season === "Dry Winter" ? 1.6 : 2.3;
          plot.fertility = Math.min(100, plot.fertility + recoverRate * dt);
        } else if (season !== "Dry Winter") {
          plot.fertility = Math.max(5, plot.fertility - depleteBase * farmerPressure * dt);
        }
      }
      const depletedCount = activePlots.filter((p) => p.fertility < 30).length;
      s.famineWarning = depletedCount > 0;
      if (depletedCount > 0 && this.fallowWarningCooldown <= 0) {
        this.fallowWarningCooldown = 14;
        this.pushAlert(
          "Soil Exhausted! Over-planted fields yield poorly. Tap cracked plots or press Rotate Fallow to rest soil.",
          "warn"
        );
      }
      const weaverWarmth = s.unlocks.weavers ? 0.85 : 1;
      const consumePerVillager = season === "Dry Winter" ? 0.76 * weaverWarmth : 0.36;
      const consumptionRate = s.population * consumePerVillager;
      const netFood = (forageRate + farmRate + herdRate - consumptionRate) * dt;
      s.food = Math.max(0, Math.min(s.maxFood, s.food + netFood));
      s.winterNeed = this.computeWinterNeed(s.population, s.unlocks.weavers);
      if (s.food <= 0.05) {
        s.starvationTimer += dt;
        if (s.starvationTimer >= 4.2) {
          s.starvationTimer = 0;
          this.loseVillager();
        }
      } else {
        s.starvationTimer = Math.max(0, s.starvationTimer - dt * 1.5);
      }
      const artisanBonus = (s.unlocks.potters ? 1.2 : 0) + (s.unlocks.weavers ? 1.8 : 0);
      s.score += (s.population * 0.12 + artisanBonus) * dt;
    }
    advanceSeason() {
      const s = this.state;
      const prevSeason = s.season;
      s.seasonIndex = (s.seasonIndex + 1) % 4;
      s.season = SEASONS[s.seasonIndex];
      if (prevSeason === "Autumn" && s.roles.farming > 0) {
        const activePlots = s.plots.filter((p) => !p.isFallow);
        if (activePlots.length > 0) {
          const avgActiveFert = activePlots.reduce((acc, p) => acc + p.fertility, 0) / activePlots.length;
          const sickleMult = s.unlocks.sickles ? 1.35 : 1;
          const irrigateMult = s.unlocks.irrigation ? 1.35 : 1;
          const harvestBonus = Math.round(
            s.roles.farming * (avgActiveFert < 30 ? 3 : 8.5) * sickleMult * irrigateMult
          );
          s.food = Math.min(s.maxFood, s.food + harvestBonus);
          s.score += harvestBonus * 1.5;
          this.emit("yieldPopup", {
            source: "farming",
            amount: harvestBonus,
            label: `+${harvestBonus} Autumn Harvest!`,
            color: "#ffd659"
          });
        }
      }
      if (s.season === "Dry Winter") {
        this.winterAlertFiredThisYear = true;
        if (s.food < s.winterNeed) {
          this.pushAlert(
            `Dry Winter arrives! Stored grain (${Math.floor(s.food)}) is below winter need (${s.winterNeed}). Assign Herders to survive!`,
            "warn"
          );
        } else {
          this.pushAlert(
            `Dry Winter begins. Granaries hold ${Math.floor(s.food)} grain \u2014 enough to keep every villager fed.`,
            "info"
          );
        }
      }
      if (s.seasonIndex === 0) {
        s.year += 1;
        s.decade = Math.floor((s.year - 1) / 10) + 1;
        this.winterAlertFiredThisYear = false;
        s.score += 50 + s.population * 10;
        if (s.food >= s.winterNeed * 0.45 && s.population < s.maxPopulation) {
          const growth = s.unlocks.axes && s.food >= s.winterNeed ? 2 : 1;
          const added = Math.min(growth, s.maxPopulation - s.population);
          if (added > 0) {
            s.population += added;
            s.peakPopulation = Math.max(s.peakPopulation, s.population);
            s.hutsCount = Math.min(4, 2 + Math.floor((s.population - 6) / 3));
            s.roles.farming += added;
            this.pushAlert(
              `Spring of Year ${s.year}! Winter survived \u2014 ${added} new clan ${added > 1 ? "members" : "member"} joined the settlement.`,
              "unlock"
            );
          }
        } else {
          this.pushAlert(`Spring of Year ${s.year} dawns over the valley. Time to sow the fields!`, "info");
        }
        if (s.year === 10 && !s.decadeMilestoneShown) {
          s.decadeMilestoneShown = true;
          this.emit("milestone", s.year);
        }
      }
      this.emit("seasonChanged", s.season, s.year);
    }
    emitPeriodicYieldPopups() {
      const s = this.state;
      if (s.season === "Dry Winter") {
        const drain = Math.round(s.population * (s.unlocks.weavers ? 1.8 : 2.1));
        this.emit("yieldPopup", {
          source: "winter",
          amount: -drain,
          label: `-${drain} Winter Ration`,
          color: "#a8d5f0"
        });
        if (s.roles.herding > 0) {
          const herdAmt = Math.max(1, Math.round(s.roles.herding * 1.4));
          this.emit("yieldPopup", {
            source: "herding",
            amount: herdAmt,
            label: `+${herdAmt} Herd Milk`,
            color: "#f5e6c4"
          });
        }
        return;
      }
      if (s.roles.farming > 0 && s.plots.some((p) => !p.isFallow)) {
        const amt = Math.max(2, Math.round(s.roles.farming * (s.season === "Autumn" ? 4.5 : 2.2)));
        this.emit("yieldPopup", {
          source: "farming",
          amount: amt,
          label: `+${amt} Grain`,
          color: "#ffdb6e"
        });
      }
      if (s.roles.foraging > 0) {
        const amt = Math.max(1, Math.round(s.roles.foraging * 1.6));
        this.emit("yieldPopup", {
          source: "foraging",
          amount: amt,
          label: `+${amt} Berries`,
          color: "#a9e38a"
        });
      }
      if (s.roles.herding > 0) {
        const amt = Math.max(1, Math.round(s.roles.herding * 1.8));
        this.emit("yieldPopup", {
          source: "herding",
          amount: amt,
          label: `+${amt} Flock`,
          color: "#f7ead2"
        });
      }
    }
    checkUnlocks() {
      const s = this.state;
      if (!s.unlocks.potters && s.food >= s.winterNeed * 1.12) {
        s.unlocks.potters = true;
        s.maxFood += 120;
        s.score += 120;
        this.emit(
          "unlock",
          "potters",
          "Potters Unlocked!",
          "Grain surplus exceeds winter need \u2014 clay storage jars add +120 Granary capacity."
        );
        this.pushAlert("Potters Unlocked! Clay jars expand Granary capacity by +120.", "unlock");
      }
      if (!s.unlocks.weavers && s.unlocks.potters && s.food >= s.winterNeed * 1.42) {
        s.unlocks.weavers = true;
        s.score += 160;
        this.emit(
          "unlock",
          "weavers",
          "Weavers Unlocked!",
          "Abundant surplus supports textile looms \u2014 warm woven cloaks cut Winter food need by 15%."
        );
        this.pushAlert("Weavers Unlocked! Woven wool reduces Winter food consumption by 15%.", "unlock");
      }
      if (!s.unlocks.sickles && s.laborTime >= TOOL_THRESHOLDS.sickles) {
        s.unlocks.sickles = true;
        s.score += 100;
        this.emit("unlock", "sickles", "Stone Sickles Crafted!", "Flint-bladed sickles boost Farming grain yield by +35%.");
        this.pushAlert("Stone Sickles Unlocked! Farming grain harvest +35%.", "unlock");
      }
      if (!s.unlocks.axes && s.laborTime >= TOOL_THRESHOLDS.axes) {
        s.unlocks.axes = true;
        s.score += 140;
        this.emit("unlock", "axes", "Polished Stone Axes!", "Ground stone axes boost Foraging & Herding by +30% and expand huts.");
        this.pushAlert("Polished Stone Axes Unlocked! Foraging & Herding +30%.", "unlock");
      }
      if (!s.unlocks.irrigation && s.laborTime >= TOOL_THRESHOLDS.irrigation) {
        s.unlocks.irrigation = true;
        s.score += 200;
        this.emit(
          "unlock",
          "irrigation",
          "Irrigation Channels!",
          "River channels boost Farming +35% and slow soil fertility depletion by 40%."
        );
        this.pushAlert("Irrigation Channels Unlocked! Farming +35% & soil lasts 40% longer.", "unlock");
      }
      if (!s.unlocks.sickles) {
        s.nextToolThreshold = TOOL_THRESHOLDS.sickles;
        s.nextToolName = "Stone Sickles";
      } else if (!s.unlocks.axes) {
        s.nextToolThreshold = TOOL_THRESHOLDS.axes;
        s.nextToolName = "Polished Axes";
      } else if (!s.unlocks.irrigation) {
        s.nextToolThreshold = TOOL_THRESHOLDS.irrigation;
        s.nextToolName = "Irrigation";
      } else {
        s.nextToolThreshold = null;
        s.nextToolName = null;
      }
    }
    loseVillager() {
      const s = this.state;
      s.population = Math.max(0, s.population - 1);
      while (this.getAssignedCount() > s.population) {
        const roles = ["toolmaking", "farming", "foraging", "herding"];
        roles.sort((a, b) => s.roles[b] - s.roles[a]);
        if (s.roles[roles[0]] > 0) {
          s.roles[roles[0]] -= 1;
        } else {
          break;
        }
      }
      if (s.population <= 0) {
        s.screen = "gameover";
        this.emit("gameover", s);
        return;
      }
      this.pushAlert(
        `Starvation! A villager perished during ${s.season}. Reassign clan to Herding or Foraging!`,
        "warn"
      );
    }
    updatePlotVisuals() {
      const s = this.state;
      for (const p of s.plots) {
        if (p.isFallow) {
          p.visualFrame = 0;
        } else if (p.fertility < 30) {
          p.visualFrame = 3;
        } else if (s.season === "Autumn" || s.season === "Summer" && s.seasonProgress > 0.55) {
          p.visualFrame = 2;
        } else if (s.season === "Dry Winter") {
          p.visualFrame = 0;
        } else {
          p.visualFrame = 1;
        }
      }
    }
    computeWinterNeed(pop, hasWeavers) {
      const perPop = hasWeavers ? 10.2 : 12;
      return Math.ceil(pop * perPop);
    }
    computeAvgSoil(plots) {
      const sum = plots.reduce((acc, p) => acc + p.fertility, 0);
      return Math.round(sum / plots.length);
    }
    pushAlert(text, kind) {
      this.emit("alert", { id: this.alertSeq++, text, kind });
    }
    getWinterAlertFired() {
      return this.winterAlertFiredThisYear;
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new SettlementSim();
    const audio = new GameAudio();
    void audio.init();
    const hud = new HudController(sim, audio);
    const villageScene = new VillageScene();
    villageScene.bindController(
      sim,
      (plotId) => {
        audio.unlockAndStartBgm();
        if (sim.togglePlotFallow(plotId)) {
          audio.play("fallow");
        }
      },
      () => {
      }
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#2b2118",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [villageScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        const s = sim.state;
        return {
          screen: s.screen,
          score: Math.floor(s.score),
          lives: s.population,
          year: s.year,
          season: s.season,
          food: Math.round(s.food * 10) / 10,
          winterNeed: s.winterNeed,
          avgSoilHealth: s.avgSoilHealth,
          population: s.population,
          roles: { ...s.roles },
          unlocks: { ...s.unlocks },
          player: { x: 780, y: 615, population: s.population }
        };
      },
      sim(seconds) {
        const stepSize = 0.1;
        let remaining = Math.max(0, seconds);
        while (remaining > 0) {
          const dt = Math.min(stepSize, remaining);
          sim.step(dt);
          remaining -= dt;
        }
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      start() {
        hud.startPlaying();
      },
      restart() {
        hud.startPlaying();
      },
      assignRole(role, delta) {
        sim.assignRole(role, delta);
      },
      togglePlotFallow(plotId) {
        sim.togglePlotFallow(plotId);
      },
      rotateFallow() {
        sim.rotateFallow();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWZUTklVQy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9odWQudHMiLCAiLi4vc3JjL3NjZW5lcy9WaWxsYWdlU2NlbmUudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi9odWQnO1xuaW1wb3J0IHsgVmlsbGFnZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvVmlsbGFnZVNjZW5lJztcbmltcG9ydCB7IFNldHRsZW1lbnRTaW0gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBSb2xlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBmb250IGxvYWQgZXJyb3JzIGluIGhlYWRsZXNzIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBTZXR0bGVtZW50U2ltKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICB2b2lkIGF1ZGlvLmluaXQoKTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcbiAgY29uc3QgdmlsbGFnZVNjZW5lID0gbmV3IFZpbGxhZ2VTY2VuZSgpO1xuXG4gIHZpbGxhZ2VTY2VuZS5iaW5kQ29udHJvbGxlcihcbiAgICBzaW0sXG4gICAgKHBsb3RJZDogbnVtYmVyKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgaWYgKHNpbS50b2dnbGVQbG90RmFsbG93KHBsb3RJZCkpIHtcbiAgICAgICAgYXVkaW8ucGxheSgnZmFsbG93Jyk7XG4gICAgICB9XG4gICAgfSxcbiAgICAoKSA9PiB7XG4gICAgICAvLyBTY2VuZSByZWFkeVxuICAgIH1cbiAgKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzJiMjExOCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFt2aWxsYWdlU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBhdXRvbWF0ZWQgcGxheXRlc3RpbmcgYW5kIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3QgcyA9IHNpbS5zdGF0ZTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBNYXRoLmZsb29yKHMuc2NvcmUpLFxuICAgICAgICBsaXZlczogcy5wb3B1bGF0aW9uLFxuICAgICAgICB5ZWFyOiBzLnllYXIsXG4gICAgICAgIHNlYXNvbjogcy5zZWFzb24sXG4gICAgICAgIGZvb2Q6IE1hdGgucm91bmQocy5mb29kICogMTApIC8gMTAsXG4gICAgICAgIHdpbnRlck5lZWQ6IHMud2ludGVyTmVlZCxcbiAgICAgICAgYXZnU29pbEhlYWx0aDogcy5hdmdTb2lsSGVhbHRoLFxuICAgICAgICBwb3B1bGF0aW9uOiBzLnBvcHVsYXRpb24sXG4gICAgICAgIHJvbGVzOiB7IC4uLnMucm9sZXMgfSxcbiAgICAgICAgdW5sb2NrczogeyAuLi5zLnVubG9ja3MgfSxcbiAgICAgICAgcGxheWVyOiB7IHg6IDc4MCwgeTogNjE1LCBwb3B1bGF0aW9uOiBzLnBvcHVsYXRpb24gfSxcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwU2l6ZSA9IDAuMTtcbiAgICAgIGxldCByZW1haW5pbmcgPSBNYXRoLm1heCgwLCBzZWNvbmRzKTtcbiAgICAgIHdoaWxlIChyZW1haW5pbmcgPiAwKSB7XG4gICAgICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oc3RlcFNpemUsIHJlbWFpbmluZyk7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgICAgcmVtYWluaW5nIC09IGR0O1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBzdGFydCgpIHtcbiAgICAgIGh1ZC5zdGFydFBsYXlpbmcoKTtcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBodWQuc3RhcnRQbGF5aW5nKCk7XG4gICAgfSxcbiAgICBhc3NpZ25Sb2xlKHJvbGU6IFJvbGUsIGRlbHRhOiBudW1iZXIpIHtcbiAgICAgIHNpbS5hc3NpZ25Sb2xlKHJvbGUsIGRlbHRhKTtcbiAgICB9LFxuICAgIHRvZ2dsZVBsb3RGYWxsb3cocGxvdElkOiBudW1iZXIpIHtcbiAgICAgIHNpbS50b2dnbGVQbG90RmFsbG93KHBsb3RJZCk7XG4gICAgfSxcbiAgICByb3RhdGVGYWxsb3coKSB7XG4gICAgICBzaW0ucm90YXRlRmFsbG93KCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdhc3NpZ24nXG4gIHwgJ2hhcnZlc3QnXG4gIHwgJ3VubG9jaydcbiAgfCAnc2Vhc29uJ1xuICB8ICd3aW50ZXJfYWxlcnQnXG4gIHwgJ2ZhbGxvdydcbiAgfCAnZ2FtZW92ZXInO1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICduZW9saXRoaWNfaGVhcnRoX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBpbml0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3ZhbGxleS5tcDMnLFxuICAgICAgYXNzaWduOiAnYXNzZXRzL2F1ZGlvL3NmeF9hc3NpZ24ud2F2JyxcbiAgICAgIGhhcnZlc3Q6ICdhc3NldHMvYXVkaW8vc2Z4X2hhcnZlc3Qud2F2JyxcbiAgICAgIHVubG9jazogJ2Fzc2V0cy9hdWRpby9zZnhfdW5sb2NrLndhdicsXG4gICAgICBzZWFzb246ICdhc3NldHMvYXVkaW8vc2Z4X3NlYXNvbi53YXYnLFxuICAgICAgd2ludGVyX2FsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF93aW50ZXJfYWxlcnQud2F2JyxcbiAgICAgIGZhbGxvdzogJ2Fzc2V0cy9hdWRpby9zZnhfZmFsbG93LndhdicsXG4gICAgICBnYW1lb3ZlcjogJ2Fzc2V0cy9hdWRpby9zZnhfZ2FtZW92ZXIud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXkoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeChrZXksIHtcbiAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuNjUsXG4gICAgICBqaXR0ZXI6IG9wdHM/LmppdHRlciA/PyAwLjA2LFxuICAgIH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IFNldHRsZW1lbnRTaW0gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBBbGVydE1lc3NhZ2UsIFJvbGUsIFNlYXNvbiwgU2ltdWxhdGlvblN0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFNFQVNPTl9DT0xPUlM6IFJlY29yZDxTZWFzb24sIHN0cmluZz4gPSB7XG4gIFNwcmluZzogJyM3N2I4NWEnLFxuICBTdW1tZXI6ICcjZTNhYzM0JyxcbiAgQXV0dW1uOiAnI2M5NmEyYicsXG4gICdEcnkgV2ludGVyJzogJyM1YjhmYjgnLFxufTtcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogU2V0dGxlbWVudFNpbTtcbiAgcHJpdmF0ZSBhdWRpbzogR2FtZUF1ZGlvO1xuICBwcml2YXRlIHRvYXN0VGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZ3VpZGVEaXNtaXNzZWQgPSBmYWxzZTtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSB0b3BCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWJhcicpITtcbiAgcHJpdmF0ZSBib3R0b21Eb2NrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1kb2NrJykhO1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgZ3VpZGVCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ3VpZGUtYmFubmVyJykhO1xuICBwcml2YXRlIHRvYXN0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LWJhbm5lcicpITtcblxuICBwcml2YXRlIHNlYXNvbkRvdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFzb24tZG90JykhO1xuICBwcml2YXRlIHNlYXNvbk5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLW5hbWUnKSE7XG4gIHByaXZhdGUgeWVhckxhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3llYXItbGFiZWwnKSE7XG4gIHByaXZhdGUgc2Vhc29uUHJvZ0ZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLXByb2ctZmlsbCcpITtcblxuICBwcml2YXRlIGZvb2RWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZm9vZC12YWwnKSE7XG4gIHByaXZhdGUgZm9vZEZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZm9vZC1maWxsJykhO1xuICBwcml2YXRlIHdpbnRlck1hcmtlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aW50ZXItbWFya2VyJykhO1xuICBwcml2YXRlIHNvaWxWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc29pbC12YWwnKSE7XG4gIHByaXZhdGUgc2NvcmVWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NvcmUtdmFsJykhO1xuXG4gIHByaXZhdGUgcG9wVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BvcC12YWwnKSE7XG4gIHByaXZhdGUgaWRsZVZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpZGxlLXZhbCcpITtcbiAgcHJpdmF0ZSBsYWJvclZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYWJvci12YWwnKSE7XG5cbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Db250aW51ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29udGludWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Sb3RhdGVGYWxsb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJvdGF0ZS1mYWxsb3cnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBndWlkZUNsb3NlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2d1aWRlLWNsb3NlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSByb2xlQ291bnRzOiBSZWNvcmQ8Um9sZSwgSFRNTEVsZW1lbnQ+ID0ge1xuICAgIGZvcmFnaW5nOiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY291bnQtZm9yYWdpbmcnKSEsXG4gICAgZmFybWluZzogZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvdW50LWZhcm1pbmcnKSEsXG4gICAgaGVyZGluZzogZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvdW50LWhlcmRpbmcnKSEsXG4gICAgdG9vbG1ha2luZzogZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvdW50LXRvb2xtYWtpbmcnKSEsXG4gIH07XG5cbiAgcHJpdmF0ZSBjaGlwUG90dGVycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGlwLXBvdHRlcnMnKSE7XG4gIHByaXZhdGUgY2hpcFdlYXZlcnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hpcC13ZWF2ZXJzJykhO1xuICBwcml2YXRlIGNoaXBTaWNrbGVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoaXAtc2lja2xlcycpITtcbiAgcHJpdmF0ZSBjaGlwQXhlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGlwLWF4ZXMnKSE7XG4gIHByaXZhdGUgY2hpcElycmlnYXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hpcC1pcnJpZ2F0aW9uJykhO1xuXG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZFN1YnRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdWJ0aXRsZScpITtcbiAgcHJpdmF0ZSBlbmRZZWFycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQteWVhcnMnKSE7XG4gIHByaXZhdGUgZW5kU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXNjb3JlJykhO1xuICBwcml2YXRlIGVuZFBvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtcG9wJykhO1xuICBwcml2YXRlIGVuZFVubG9ja3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXVubG9ja3MnKSE7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBTZXR0bGVtZW50U2ltLCBhdWRpbzogR2FtZUF1ZGlvKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMuYmluZENvbnRyb2xzKCk7XG4gICAgdGhpcy5iaW5kU2ltRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kQ29udHJvbHMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgndW5sb2NrJywgeyB2b2x1bWU6IDAuNTUgfSk7XG4gICAgICB0aGlzLnN0YXJ0UGxheWluZygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdhc3NpZ24nKTtcbiAgICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ29udGludWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2Fzc2lnbicpO1xuICAgICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2h1ZC1oaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdhc3NpZ24nLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdhc3NpZ24nLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVNwZWVkKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NvdW5kJztcbiAgICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBtdXRlZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkhlbHAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2Fzc2lnbicsIHsgdm9sdW1lOiAwLjQgfSk7XG4gICAgICB0aGlzLmd1aWRlRGlzbWlzc2VkID0gZmFsc2U7XG4gICAgICB0aGlzLmd1aWRlQmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZ3VpZGVDbG9zZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZ3VpZGVEaXNtaXNzZWQgPSB0cnVlO1xuICAgICAgdGhpcy5ndWlkZUJhbm5lci5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJvdGF0ZUZhbGxvdy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnZmFsbG93Jyk7XG4gICAgICB0aGlzLnNpbS5yb3RhdGVGYWxsb3coKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KHtcbiAgICAgICAgaWQ6IERhdGUubm93KCksXG4gICAgICAgIHRleHQ6ICdSb3RhdGVkIEZhbGxvdyBwbG90IFx1MjAxNCByZXN0aW5nIHNvaWwgcmVjb3ZlcnMgZmVydGlsaXR5IHdoaWxlIGhlYWx0aHkgcGxvdHMgZ3JvdyB3aGVhdC4nLFxuICAgICAgICBraW5kOiAnaW5mbycsXG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIFJvbGUgKy8tIGJ1dHRvbnNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnJvbGUtYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgY29uc3Qgcm9sZSA9IGJ0bi5kYXRhc2V0LnJvbGUgYXMgUm9sZTtcbiAgICAgICAgY29uc3QgZGVsdGEgPSBOdW1iZXIoYnRuLmRhdGFzZXQuZGVsdGEpO1xuICAgICAgICBpZiAodGhpcy5zaW0uYXNzaWduUm9sZShyb2xlLCBkZWx0YSkpIHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2Fzc2lnbicpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUuY29kZSA9PT0gJ0VudGVyJyB8fCBlLmNvZGUgPT09ICdTcGFjZScpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnN0YXJ0UGxheWluZygpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zaW0uc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ2YnIHx8IGUua2V5ID09PSAnRicpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdmYWxsb3cnKTtcbiAgICAgICAgdGhpcy5zaW0ucm90YXRlRmFsbG93KCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMScpIHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLmFzc2lnblJvbGUoJ2ZvcmFnaW5nJywgMSkpIHRoaXMuYXVkaW8ucGxheSgnYXNzaWduJyk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMicpIHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLmFzc2lnblJvbGUoJ2Zhcm1pbmcnLCAxKSkgdGhpcy5hdWRpby5wbGF5KCdhc3NpZ24nKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICczJykge1xuICAgICAgICBpZiAodGhpcy5zaW0uYXNzaWduUm9sZSgnaGVyZGluZycsIDEpKSB0aGlzLmF1ZGlvLnBsYXkoJ2Fzc2lnbicpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzQnKSB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5hc3NpZ25Sb2xlKCd0b29sbWFraW5nJywgMSkpIHRoaXMuYXVkaW8ucGxheSgnYXNzaWduJyk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnbScgfHwgZS5rZXkgPT09ICdNJykge1xuICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNdXRlZCcgOiAnU291bmQnO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU2ltRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc3RhdGUpID0+IHRoaXMucmVuZGVyKHN0YXRlKSk7XG4gICAgdGhpcy5zaW0ub24oJ2FsZXJ0JywgKGFsZXJ0KSA9PiB0aGlzLnNob3dUb2FzdChhbGVydCkpO1xuICAgIHRoaXMuc2ltLm9uKCdzZWFzb25DaGFuZ2VkJywgKHNlYXNvbikgPT4ge1xuICAgICAgaWYgKHNlYXNvbiA9PT0gJ0RyeSBXaW50ZXInKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnd2ludGVyX2FsZXJ0JywgeyB2b2x1bWU6IDAuNzIgfSk7XG4gICAgICB9IGVsc2UgaWYgKHNlYXNvbiA9PT0gJ0F1dHVtbicpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdoYXJ2ZXN0JywgeyB2b2x1bWU6IDAuNjUgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NlYXNvbicsIHsgdm9sdW1lOiAwLjYgfSk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ3VubG9jaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgndW5sb2NrJywgeyB2b2x1bWU6IDAuNzUgfSk7XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ21pbGVzdG9uZScsICh5ZWFyKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3VubG9jaycsIHsgdm9sdW1lOiAwLjg1IH0pO1xuICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgICAgdGhpcy5zaG93RW5kTW9kYWwodHJ1ZSwgeWVhcik7XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ2dhbWVvdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdnYW1lb3ZlcicsIHsgdm9sdW1lOiAwLjggfSk7XG4gICAgICB0aGlzLnNob3dFbmRNb2RhbChmYWxzZSwgdGhpcy5zaW0uc3RhdGUueWVhcik7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRQbGF5aW5nKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2h1ZC1oaWRkZW4nKTtcbiAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgIHRoaXMudG9wQmFyLmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcbiAgICB0aGlzLmJvdHRvbURvY2suY2xhc3NMaXN0LnJlbW92ZSgnaHVkLWhpZGRlbicpO1xuICAgIGlmICghdGhpcy5ndWlkZURpc21pc3NlZCkge1xuICAgICAgdGhpcy5ndWlkZUJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdodWQtaGlkZGVuJyk7XG4gICAgfVxuICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93RW5kTW9kYWwoaXNNaWxlc3RvbmU6IGJvb2xlYW4sIHllYXI6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICBjb25zdCB1bmxvY2tlZENvdW50ID0gT2JqZWN0LnZhbHVlcyhzLnVubG9ja3MpLmZpbHRlcihCb29sZWFuKS5sZW5ndGg7XG4gICAgaWYgKGlzTWlsZXN0b25lKSB7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ0EgVGhyaXZpbmcgTmVvbGl0aGljIERlY2FkZSEnO1xuICAgICAgdGhpcy5lbmRTdWJ0aXRsZS50ZXh0Q29udGVudCA9XG4gICAgICAgICdZb3VyIG5vbWFkaWMgYmFuZCBoYXMgZmxvdXJpc2hlZCBpbnRvIGEgcGVybWFuZW50IHJpdmVyLXZhbGxleSBzZXR0bGVtZW50IHdpdGggZ3JhbmFyaWVzLCBkb21lc3RpY2F0ZWQgaGVyZHMsIGFuZCBza2lsbGVkIGFydGlzYW5zLic7XG4gICAgICB0aGlzLmJ0bkNvbnRpbnVlLmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdUaGUgSGVhcnRoIEdyZXcgQ29sZCc7XG4gICAgICB0aGlzLmVuZFN1YnRpdGxlLnRleHRDb250ZW50ID1cbiAgICAgICAgJ0RyeSBXaW50ZXIgY2xhaW1lZCB0aGUgbGFzdCBvZiB0aGUgc2V0dGxlbWVudC4gUm90YXRlIGZhbGxvdyBmYXJtIHBsb3RzIGFuZCBidWlsZCBncmFpbiBzdXJwbHVzIGFib3ZlIHRoZSBXaW50ZXIgbGluZSBiZWZvcmUgdGhlIGNvbGQgYXJyaXZlcy4nO1xuICAgICAgdGhpcy5idG5Db250aW51ZS5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgfVxuICAgIHRoaXMuZW5kWWVhcnMudGV4dENvbnRlbnQgPSBgWWVhciAke3llYXJ9YDtcbiAgICB0aGlzLmVuZFNjb3JlLnRleHRDb250ZW50ID0gYCR7TWF0aC5mbG9vcihzLnNjb3JlKX1gO1xuICAgIHRoaXMuZW5kUG9wLnRleHRDb250ZW50ID0gYCR7cy5wZWFrUG9wdWxhdGlvbn0gQ2xhbmA7XG4gICAgdGhpcy5lbmRVbmxvY2tzLnRleHRDb250ZW50ID0gYCR7dW5sb2NrZWRDb3VudH0gLyA1YDtcbiAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaHVkLWhpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QoYWxlcnQ6IEFsZXJ0TWVzc2FnZSk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RCYW5uZXIudGV4dENvbnRlbnQgPSBhbGVydC50ZXh0O1xuICAgIHRoaXMudG9hc3RCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaHVkLWhpZGRlbicsICd3YXJuJywgJ3VubG9jaycpO1xuICAgIGlmIChhbGVydC5raW5kID09PSAnd2FybicpIHRoaXMudG9hc3RCYW5uZXIuY2xhc3NMaXN0LmFkZCgnd2FybicpO1xuICAgIGlmIChhbGVydC5raW5kID09PSAndW5sb2NrJykgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QuYWRkKCd1bmxvY2snKTtcblxuICAgIGlmICh0aGlzLnRvYXN0VGltZW91dCAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZW91dCk7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgICB0aGlzLnRvYXN0VGltZW91dCA9IG51bGw7XG4gICAgfSwgNTIwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzOiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICAvLyBWaXNpYmlsaXR5IHN5bmNcbiAgICBjb25zdCBwbGF5aW5nID0gcy5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICB0aGlzLnRvcEJhci5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgIXBsYXlpbmcpO1xuICAgIHRoaXMuYm90dG9tRG9jay5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgIXBsYXlpbmcpO1xuICAgIGlmIChzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaHVkLWhpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gU2Vhc29uICYgWWVhclxuICAgIHRoaXMuc2Vhc29uTmFtZS50ZXh0Q29udGVudCA9IHMuc2Vhc29uO1xuICAgIHRoaXMuc2Vhc29uRG90LnN0eWxlLmJhY2tncm91bmQgPSBTRUFTT05fQ09MT1JTW3Muc2Vhc29uXTtcbiAgICB0aGlzLnllYXJMYWJlbC50ZXh0Q29udGVudCA9IGBZZWFyICR7cy55ZWFyfSBcdTAwQjcgRGVjYWRlICR7cy5kZWNhZGV9YDtcbiAgICB0aGlzLnNlYXNvblByb2dGaWxsLnN0eWxlLndpZHRoID0gYCR7TWF0aC5yb3VuZChzLnNlYXNvblByb2dyZXNzICogMTAwKX0lYDtcbiAgICB0aGlzLnNlYXNvblByb2dGaWxsLnN0eWxlLmJhY2tncm91bmQgPSBTRUFTT05fQ09MT1JTW3Muc2Vhc29uXTtcblxuICAgIC8vIEdyYW5hcnkgJiBXaW50ZXIgTmVlZCBtZXRlclxuICAgIGNvbnN0IGZvb2RJbnQgPSBNYXRoLmZsb29yKHMuZm9vZCk7XG4gICAgdGhpcy5mb29kVmFsLnRleHRDb250ZW50ID0gYCR7Zm9vZEludH0gLyAke3Mud2ludGVyTmVlZH0gd2luYDtcbiAgICBjb25zdCBwY3QgPSBNYXRoLm1pbigxMDAsIChzLmZvb2QgLyBzLm1heEZvb2QpICogMTAwKTtcbiAgICBjb25zdCB3aW50ZXJQY3QgPSBNYXRoLm1pbig5NiwgKHMud2ludGVyTmVlZCAvIHMubWF4Rm9vZCkgKiAxMDApO1xuICAgIHRoaXMuZm9vZEZpbGwuc3R5bGUud2lkdGggPSBgJHtwY3QudG9GaXhlZCgxKX0lYDtcbiAgICB0aGlzLndpbnRlck1hcmtlci5zdHlsZS5sZWZ0ID0gYCR7d2ludGVyUGN0LnRvRml4ZWQoMSl9JWA7XG4gICAgdGhpcy5mb29kRmlsbC5jbGFzc0xpc3QudG9nZ2xlKCdzYWZlJywgcy5mb29kID49IHMud2ludGVyTmVlZCk7XG4gICAgdGhpcy5mb29kRmlsbC5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBzLmZvb2QgPCBzLndpbnRlck5lZWQgKiAwLjQ1KTtcblxuICAgIC8vIFNvaWwgSGVhbHRoICYgU2NvcmVcbiAgICB0aGlzLnNvaWxWYWwudGV4dENvbnRlbnQgPSBgJHtzLmF2Z1NvaWxIZWFsdGh9JWA7XG4gICAgdGhpcy5zb2lsVmFsLnN0eWxlLmNvbG9yID0gcy5mYW1pbmVXYXJuaW5nXG4gICAgICA/ICcjYjUzYTJhJ1xuICAgICAgOiBzLmF2Z1NvaWxIZWFsdGggPj0gNzBcbiAgICAgID8gJyMzZjZlM2InXG4gICAgICA6ICcjOWU2MjFjJztcbiAgICB0aGlzLnNjb3JlVmFsLnRleHRDb250ZW50ID0gYCR7TWF0aC5mbG9vcihzLnNjb3JlKX1gO1xuXG4gICAgLy8gQ29udHJvbHNcbiAgICB0aGlzLmJ0blBhdXNlLnRleHRDb250ZW50ID0gcy5wYXVzZWQgPyAnUmVzdW1lJyA6ICdQYXVzZSc7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzLnBhdXNlZCk7XG4gICAgdGhpcy5idG5TcGVlZC50ZXh0Q29udGVudCA9IGAke3Muc3BlZWR9eGA7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzLnNwZWVkID09PSAyKTtcblxuICAgIC8vIFBvcHVsYXRpb24gJiBSb2xlc1xuICAgIHRoaXMucG9wVmFsLnRleHRDb250ZW50ID0gYCR7cy5wb3B1bGF0aW9ufSAvICR7cy5tYXhQb3B1bGF0aW9ufWA7XG4gICAgY29uc3QgaWRsZSA9IHRoaXMuc2ltLmdldElkbGVDb3VudCgpO1xuICAgIHRoaXMuaWRsZVZhbC50ZXh0Q29udGVudCA9IGlkbGUgPiAwID8gYCR7aWRsZX0gaWRsZWAgOiAnQWxsIHdvcmtpbmcnO1xuXG4gICAgKFsnZm9yYWdpbmcnLCAnZmFybWluZycsICdoZXJkaW5nJywgJ3Rvb2xtYWtpbmcnXSBhcyBSb2xlW10pLmZvckVhY2goKHIpID0+IHtcbiAgICAgIHRoaXMucm9sZUNvdW50c1tyXS50ZXh0Q29udGVudCA9IGAke3Mucm9sZXNbcl19YDtcbiAgICB9KTtcblxuICAgIC8vIFVubG9ja3MgJiBMYWJvciBwcm9ncmVzc1xuICAgIHRoaXMuY2hpcFBvdHRlcnMuY2xhc3NMaXN0LnRvZ2dsZSgndW5sb2NrZWQnLCBzLnVubG9ja3MucG90dGVycyk7XG4gICAgdGhpcy5jaGlwV2VhdmVycy5jbGFzc0xpc3QudG9nZ2xlKCd1bmxvY2tlZCcsIHMudW5sb2Nrcy53ZWF2ZXJzKTtcbiAgICB0aGlzLmNoaXBTaWNrbGVzLmNsYXNzTGlzdC50b2dnbGUoJ3VubG9ja2VkJywgcy51bmxvY2tzLnNpY2tsZXMpO1xuICAgIHRoaXMuY2hpcEF4ZXMuY2xhc3NMaXN0LnRvZ2dsZSgndW5sb2NrZWQnLCBzLnVubG9ja3MuYXhlcyk7XG4gICAgdGhpcy5jaGlwSXJyaWdhdGlvbi5jbGFzc0xpc3QudG9nZ2xlKCd1bmxvY2tlZCcsIHMudW5sb2Nrcy5pcnJpZ2F0aW9uKTtcblxuICAgIGlmIChzLm5leHRUb29sVGhyZXNob2xkICE9PSBudWxsKSB7XG4gICAgICB0aGlzLmxhYm9yVmFsLnRleHRDb250ZW50ID0gYCR7TWF0aC5mbG9vcihzLmxhYm9yVGltZSl9LyR7cy5uZXh0VG9vbFRocmVzaG9sZH1gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmxhYm9yVmFsLnRleHRDb250ZW50ID0gJ01heGVkJztcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgdHlwZSB7IFNldHRsZW1lbnRTaW0gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgUm9sZSwgU2Vhc29uLCBTaW11bGF0aW9uU3RhdGUsIFlpZWxkRXZlbnQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IFdPUkxEX1cgPSAxNjAwO1xuY29uc3QgV09STERfSCA9IDkwMDtcblxuaW50ZXJmYWNlIFZpbGxhZ2VyQWdlbnQge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgcm9sZTogUm9sZSB8ICdpZGxlJztcbiAgaG9tZVg6IG51bWJlcjtcbiAgaG9tZVk6IG51bWJlcjtcbiAgdGFyZ2V0WDogbnVtYmVyO1xuICB0YXJnZXRZOiBudW1iZXI7XG4gIGdvaW5nVG9Xb3JrOiBib29sZWFuO1xuICB3YWl0VGltZXI6IG51bWJlcjtcbiAgYm9iUGhhc2U6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEZsb2F0aW5nUG9wdXAge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgdnk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBBbWJpZW50UGFydGljbGUge1xuICBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHN3YXlQaGFzZTogbnVtYmVyO1xuICBzd2F5QW1wOiBudW1iZXI7XG59XG5cbmNvbnN0IFBMT1RfUE9TSVRJT05TOiBSZWFkb25seUFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4gPSBbXG4gIHsgeDogOTg1LCB5OiA1NjUgfSxcbiAgeyB4OiAxMTEwLCB5OiA2MjUgfSxcbiAgeyB4OiA4OTAsIHk6IDYzMiB9LFxuICB7IHg6IDEwMTUsIHk6IDY5MiB9LFxuXTtcblxuY29uc3QgSFVUX1BPU0lUSU9OUzogUmVhZG9ubHlBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBzY2FsZTogbnVtYmVyIH0+ID0gW1xuICB7IHg6IDQ1NSwgeTogNTU4LCBzY2FsZTogMC4zOCB9LFxuICB7IHg6IDYyNSwgeTogNTE1LCBzY2FsZTogMC4zNiB9LFxuICB7IHg6IDMzNSwgeTogNjM1LCBzY2FsZTogMC4zNyB9LFxuICB7IHg6IDUyNSwgeTogNjkwLCBzY2FsZTogMC4zOSB9LFxuXTtcblxuY29uc3QgU1RBVElPTl9QT1NJVElPTlMgPSB7XG4gIGhlYXJ0aDogeyB4OiA3ODAsIHk6IDYxNSB9LFxuICBncmFuYXJ5OiB7IHg6IDgxMCwgeTogNTA1IH0sXG4gIGZvcmFnaW5nOiB7IHg6IDI1NSwgeTogNTMwIH0sXG4gIGhlcmRpbmc6IHsgeDogMTI3NSwgeTogNTQ1IH0sXG4gIHRvb2xtYWtpbmc6IHsgeDogNjYwLCB5OiA3MjUgfSxcbiAgcG90dGVyczogeyB4OiA3MjUsIHk6IDQ1MiB9LFxuICB3ZWF2ZXJzOiB7IHg6IDExNTUsIHk6IDQ5MiB9LFxufTtcblxuY29uc3QgU0VBU09OX1RIRU1FUzogUmVjb3JkPFxuICBTZWFzb24sXG4gIHsgb3ZlcmxheUNvbG9yOiBudW1iZXI7IG92ZXJsYXlBbHBoYTogbnVtYmVyOyBwYXJ0aWNsZUNvbG9yOiBudW1iZXI7IHdpbmRYOiBudW1iZXI7IGZhbGxZOiBudW1iZXIgfVxuPiA9IHtcbiAgU3ByaW5nOiB7IG92ZXJsYXlDb2xvcjogMHg5ZGUwOTAsIG92ZXJsYXlBbHBoYTogMC4wNiwgcGFydGljbGVDb2xvcjogMHhmZmYyZjUsIHdpbmRYOiAxOCwgZmFsbFk6IDIyIH0sXG4gIFN1bW1lcjogeyBvdmVybGF5Q29sb3I6IDB4ZmZkMjY5LCBvdmVybGF5QWxwaGE6IDAuMDgsIHBhcnRpY2xlQ29sb3I6IDB4ZmZlODg1LCB3aW5kWDogMTIsIGZhbGxZOiA4IH0sXG4gIEF1dHVtbjogeyBvdmVybGF5Q29sb3I6IDB4ZDk3ZDMyLCBvdmVybGF5QWxwaGE6IDAuMTMsIHBhcnRpY2xlQ29sb3I6IDB4ZDk2YjI3LCB3aW5kWDogMjgsIGZhbGxZOiAzMiB9LFxuICAnRHJ5IFdpbnRlcic6IHsgb3ZlcmxheUNvbG9yOiAweDYyOGZiOCwgb3ZlcmxheUFscGhhOiAwLjIyLCBwYXJ0aWNsZUNvbG9yOiAweGRjZWJmNywgd2luZFg6IDU1LCBmYWxsWTogMjggfSxcbn07XG5cbmV4cG9ydCBjbGFzcyBWaWxsYWdlU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFNldHRsZW1lbnRTaW07XG4gIHByaXZhdGUgb25QbG90Q2xpY2s/OiAocGxvdElkOiBudW1iZXIpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25SZWFkeT86ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSB3b3JsZENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgc2Vhc29uT3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgaGVhcnRoR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgaXJyaWdhdGlvbkdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByaXZlclJpcHBsZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIGh1dFNwcml0ZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gIHByaXZhdGUgcGxvdFNwcml0ZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGVbXSA9IFtdO1xuICBwcml2YXRlIHBsb3RMYWJlbHM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcbiAgcHJpdmF0ZSBwb3R0ZXJTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIHdlYXZlclNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgZ3JhbmFyeVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBoZWFydGhTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG5cbiAgcHJpdmF0ZSB2aWxsYWdlcnM6IFZpbGxhZ2VyQWdlbnRbXSA9IFtdO1xuICBwcml2YXRlIHBvcHVwczogRmxvYXRpbmdQb3B1cFtdID0gW107XG4gIHByaXZhdGUgcGFydGljbGVzOiBBbWJpZW50UGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIGVtYmVyUGFydGljbGVzOiBBbWJpZW50UGFydGljbGVbXSA9IFtdO1xuXG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgbGFzdFVubG9ja2VkUG90dGVycyA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RVbmxvY2tlZFdlYXZlcnMgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0SHV0c0NvdW50ID0gMjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1ZpbGxhZ2VTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZENvbnRyb2xsZXIoXG4gICAgc2ltOiBTZXR0bGVtZW50U2ltLFxuICAgIG9uUGxvdENsaWNrOiAocGxvdElkOiBudW1iZXIpID0+IHZvaWQsXG4gICAgb25SZWFkeTogKCkgPT4gdm9pZFxuICApOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uUGxvdENsaWNrID0gb25QbG90Q2xpY2s7XG4gICAgdGhpcy5vblJlYWR5ID0gb25SZWFkeTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd2YWxsZXlfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL3ZhbGxleV9kaW9yYW1hLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbXVkYnJpY2tfaHV0JywgJ2Fzc2V0cy9zcHJpdGVzL211ZGJyaWNrX2h1dC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hlYXJ0aF9maXJlJywgJ2Fzc2V0cy9zcHJpdGVzL2hlYXJ0aF9maXJlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ3JhbmFyeScsICdhc3NldHMvc3ByaXRlcy9ncmFuYXJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYW5pbWFsX3BlbicsICdhc3NldHMvc3ByaXRlcy9hbmltYWxfcGVuLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZm9yYWdlX2dyb3ZlJywgJ2Fzc2V0cy9zcHJpdGVzL2ZvcmFnZV9ncm92ZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Rvb2xfY2FtcCcsICdhc3NldHMvc3ByaXRlcy90b29sX2NhbXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd2aWxsYWdlcicsICdhc3NldHMvc3ByaXRlcy92aWxsYWdlci5wbmcnKTtcblxuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnd2hlYXRfcGxvdHMnLCAnYXNzZXRzL3Nwcml0ZXMvd2hlYXRfcGxvdF9zdGF0ZXNfNHgxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdhcnRpc2FuX3dvcmtzaG9wcycsICdhc3NldHMvc3ByaXRlcy9hcnRpc2FuX3dvcmtzaG9wc18yeDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmh1dFNwcml0ZXMgPSBbXTtcbiAgICB0aGlzLnBsb3RTcHJpdGVzID0gW107XG4gICAgdGhpcy5wbG90TGFiZWxzID0gW107XG4gICAgdGhpcy52aWxsYWdlcnMgPSBbXTtcbiAgICB0aGlzLnBvcHVwcyA9IFtdO1xuICAgIHRoaXMucGFydGljbGVzID0gW107XG4gICAgdGhpcy5lbWJlclBhcnRpY2xlcyA9IFtdO1xuICAgIHRoaXMubGFzdFVubG9ja2VkUG90dGVycyA9IGZhbHNlO1xuICAgIHRoaXMubGFzdFVubG9ja2VkV2VhdmVycyA9IGZhbHNlO1xuICAgIHRoaXMubGFzdEh1dHNDb3VudCA9IDI7XG5cbiAgICB0aGlzLndvcmxkQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCBWYWxsZXkgRGlvcmFtYVxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2UoV09STERfVyAvIDIsIFdPUkxEX0ggLyAyLCAndmFsbGV5X2JnJyk7XG4gICAgYmcuc2V0RGlzcGxheVNpemUoV09STERfVywgV09STERfSCk7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoYmcpO1xuXG4gICAgLy8gU3VidGxlIGFuaW1hdGVkIHJpdmVyIHJpcHBsZXMgbGF5ZXJcbiAgICB0aGlzLnJpdmVyUmlwcGxlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZCh0aGlzLnJpdmVyUmlwcGxlR2Z4KTtcblxuICAgIC8vIElycmlnYXRpb24gY2hhbm5lbHMgZ3JhcGhpYyAoZHJhd24gb25jZSB1bmxvY2tlZClcbiAgICB0aGlzLmlycmlnYXRpb25HZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKHRoaXMuaXJyaWdhdGlvbkdmeCk7XG5cbiAgICAvLyAyLiBTdGF0aWMgJiBVbmxvY2thYmxlIERpb3JhbWEgU3RydWN0dXJlcyAoc29ydGVkIGJhY2stdG8tZnJvbnQgYnkgWSlcbiAgICAvLyBBcnRpc2FuIHdvcmtzaG9wcyAoaGlkZGVuIHVudGlsIHVubG9ja2VkKVxuICAgIHRoaXMucG90dGVyU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUoU1RBVElPTl9QT1NJVElPTlMucG90dGVycy54LCBTVEFUSU9OX1BPU0lUSU9OUy5wb3R0ZXJzLnksICdhcnRpc2FuX3dvcmtzaG9wcycsIDApXG4gICAgICAuc2V0U2NhbGUoMC4zMilcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjcyKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKHRoaXMucG90dGVyU3ByaXRlKTtcblxuICAgIHRoaXMud2VhdmVyU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUoU1RBVElPTl9QT1NJVElPTlMud2VhdmVycy54LCBTVEFUSU9OX1BPU0lUSU9OUy53ZWF2ZXJzLnksICdhcnRpc2FuX3dvcmtzaG9wcycsIDEpXG4gICAgICAuc2V0U2NhbGUoMC4zMilcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjcyKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKHRoaXMud2VhdmVyU3ByaXRlKTtcblxuICAgIC8vIEdyYW5hcnlcbiAgICB0aGlzLmdyYW5hcnlTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKFNUQVRJT05fUE9TSVRJT05TLmdyYW5hcnkueCwgU1RBVElPTl9QT1NJVElPTlMuZ3JhbmFyeS55LCAnZ3JhbmFyeScpXG4gICAgICAuc2V0U2NhbGUoMC4zNSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjc1KTtcbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZCh0aGlzLmdyYW5hcnlTcHJpdGUpO1xuXG4gICAgLy8gRm9yYWdlIEdyb3ZlXG4gICAgY29uc3QgZ3JvdmUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKFNUQVRJT05fUE9TSVRJT05TLmZvcmFnaW5nLngsIFNUQVRJT05fUE9TSVRJT05TLmZvcmFnaW5nLnksICdmb3JhZ2VfZ3JvdmUnKVxuICAgICAgLnNldFNjYWxlKDAuNDUpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC43Mik7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoZ3JvdmUpO1xuXG4gICAgLy8gQW5pbWFsIFBlblxuICAgIGNvbnN0IHBlbiA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoU1RBVElPTl9QT1NJVElPTlMuaGVyZGluZy54LCBTVEFUSU9OX1BPU0lUSU9OUy5oZXJkaW5nLnksICdhbmltYWxfcGVuJylcbiAgICAgIC5zZXRTY2FsZSgwLjQ2KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNjUpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKHBlbik7XG5cbiAgICAvLyBNdWRicmljayBIdXRzICgyIHZpc2libGUgaW5pdGlhbGx5LCB1cCB0byA0IGFzIGNsYW4gZ3Jvd3MpXG4gICAgSFVUX1BPU0lUSU9OUy5mb3JFYWNoKChwb3MsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgaHV0ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHBvcy54LCBwb3MueSwgJ211ZGJyaWNrX2h1dCcpXG4gICAgICAgIC5zZXRTY2FsZShwb3Muc2NhbGUpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjc1KVxuICAgICAgICAuc2V0VmlzaWJsZShpZHggPCAyKTtcbiAgICAgIHRoaXMuaHV0U3ByaXRlcy5wdXNoKGh1dCk7XG4gICAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZChodXQpO1xuICAgIH0pO1xuXG4gICAgLy8gNCBJbnRlcmFjdGl2ZSBXaGVhdCBGYXJtIFBsb3RzXG4gICAgUExPVF9QT1NJVElPTlMuZm9yRWFjaCgocG9zLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHBsb3QgPSB0aGlzLmFkZFxuICAgICAgICAuc3ByaXRlKHBvcy54LCBwb3MueSwgJ3doZWF0X3Bsb3RzJywgaWR4ID09PSAzID8gMCA6IDEpXG4gICAgICAgIC5zZXRTY2FsZSgwLjM4KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC42OClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgcGxvdC5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIHBsb3Quc2V0U2NhbGUoMC40MSk7XG4gICAgICB9KTtcbiAgICAgIHBsb3Qub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIHBsb3Quc2V0U2NhbGUoMC4zOCk7XG4gICAgICB9KTtcbiAgICAgIHBsb3Qub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLm9uUGxvdENsaWNrPy4oaWR4KTtcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KHBvcy54LCBwb3MueSArIDM4LCAnOTUlJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFVSSwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmY4ZTcnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoNTQsIDMyLCAxNiwgMC43NiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgdGhpcy5wbG90U3ByaXRlcy5wdXNoKHBsb3QpO1xuICAgICAgdGhpcy5wbG90TGFiZWxzLnB1c2gobGFiZWwpO1xuICAgICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoW3Bsb3QsIGxhYmVsXSk7XG4gICAgfSk7XG5cbiAgICAvLyBIZWFydGhmaXJlIGdsb3cgKyBzcHJpdGVcbiAgICB0aGlzLmhlYXJ0aEdsb3cgPSB0aGlzLmFkZFxuICAgICAgLmNpcmNsZShTVEFUSU9OX1BPU0lUSU9OUy5oZWFydGgueCwgU1RBVElPTl9QT1NJVElPTlMuaGVhcnRoLnkgLSA2LCA3OCwgMHhmZjliMzMsIDAuMjIpXG4gICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERCk7XG4gICAgdGhpcy5oZWFydGhTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKFNUQVRJT05fUE9TSVRJT05TLmhlYXJ0aC54LCBTVEFUSU9OX1BPU0lUSU9OUy5oZWFydGgueSwgJ2hlYXJ0aF9maXJlJylcbiAgICAgIC5zZXRTY2FsZSgwLjM0KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNjYpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKFt0aGlzLmhlYXJ0aEdsb3csIHRoaXMuaGVhcnRoU3ByaXRlXSk7XG5cbiAgICAvLyBUb29sbWFraW5nIENhbXBcbiAgICBjb25zdCB0b29sQ2FtcCA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoU1RBVElPTl9QT1NJVElPTlMudG9vbG1ha2luZy54LCBTVEFUSU9OX1BPU0lUSU9OUy50b29sbWFraW5nLnksICd0b29sX2NhbXAnKVxuICAgICAgLnNldFNjYWxlKDAuMzcpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC43Mik7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQodG9vbENhbXApO1xuXG4gICAgLy8gMy4gU2Vhc29uYWwgQXRtb3NwaGVyaWMgT3ZlcmxheSAmIEFtYmllbnQgUGFydGljbGVzXG4gICAgdGhpcy5zZWFzb25PdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoV09STERfVyAvIDIsIFdPUkxEX0ggLyAyLCBXT1JMRF9XLCBXT1JMRF9ILCAweDlkZTA5MCwgMC4wNilcbiAgICAgIC5zZXREZXB0aCg1MCk7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQodGhpcy5zZWFzb25PdmVybGF5KTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjQ7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHRoaXMuYWRkLmNpcmNsZShcbiAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCBXT1JMRF9XKSxcbiAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCBXT1JMRF9IKSxcbiAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDIuMiwgNC4yKSxcbiAgICAgICAgMHhmZmYyZjUsXG4gICAgICAgIDAuNTVcbiAgICAgICk7XG4gICAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZChwKTtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICBnZng6IHAsXG4gICAgICAgIHZ4OiAxNixcbiAgICAgICAgdnk6IDIwLFxuICAgICAgICBzd2F5UGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgICAgc3dheUFtcDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEwLCAyNCksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBIZWFydGggcmlzaW5nIHNwYXJrc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgODsgaSsrKSB7XG4gICAgICBjb25zdCBlbWJlciA9IHRoaXMuYWRkLmNpcmNsZShcbiAgICAgICAgU1RBVElPTl9QT1NJVElPTlMuaGVhcnRoLnggKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0xMiwgMTIpLFxuICAgICAgICBTVEFUSU9OX1BPU0lUSU9OUy5oZWFydGgueSAtIFBoYXNlci5NYXRoLkJldHdlZW4oOCwgNDIpLFxuICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS44LCAzLjApLFxuICAgICAgICAweGZmYzE0ZCxcbiAgICAgICAgMC43NVxuICAgICAgKTtcbiAgICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKGVtYmVyKTtcbiAgICAgIHRoaXMuZW1iZXJQYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIGdmeDogZW1iZXIsXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTYsIDYpLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0yNiwgLTE2KSxcbiAgICAgICAgc3dheVBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICAgIHN3YXlBbXA6IDgsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBCaW5kIHNpbXVsYXRpb24gZXZlbnRzXG4gICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICB0aGlzLnN5bmNGcm9tU3RhdGUodGhpcy5zaW0uc3RhdGUpO1xuICAgICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuaGFuZGxlU3RhdGVDaGFuZ2VkLCB0aGlzKTtcbiAgICAgIHRoaXMuc2ltLm9uKCd5aWVsZFBvcHVwJywgdGhpcy5oYW5kbGVZaWVsZFBvcHVwLCB0aGlzKTtcbiAgICB9XG5cbiAgICAvLyBSZXNwb25zaXZlIGxheW91dFxuICAgIHRoaXMubGF5b3V0Vmlld3BvcnQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZSwgdGhpcyk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5oYW5kbGVSZXNpemUsIHRoaXMpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgICAgdGhpcy5zaW0ub2ZmKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmhhbmRsZVN0YXRlQ2hhbmdlZCwgdGhpcyk7XG4gICAgICAgIHRoaXMuc2ltLm9mZigneWllbGRQb3B1cCcsIHRoaXMuaGFuZGxlWWllbGRQb3B1cCwgdGhpcyk7XG4gICAgICB9XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5oYW5kbGVSZXNpemUsIHRoaXMpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5vblJlYWR5Py4oKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUmVzaXplKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKTogdm9pZCB7XG4gICAgdGhpcy5sYXlvdXRWaWV3cG9ydChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0Vmlld3BvcnQodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy53b3JsZENvbnRhaW5lciB8fCB2aWV3VyA8PSAwIHx8IHZpZXdIIDw9IDApIHJldHVybjtcbiAgICAvLyBDb3ZlciB0aGUgdmlld3BvcnQgY2xlYW5seSB3aGlsZSBjZW50ZXJpbmcgb24gdGhlIHZpbGxhZ2UgY2xlYXJpbmcgKHg9NzgwLCB5PTU2NSlcbiAgICBjb25zdCBzY2FsZVggPSB2aWV3VyAvIFdPUkxEX1c7XG4gICAgY29uc3Qgc2NhbGVZID0gdmlld0ggLyBXT1JMRF9IO1xuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuc2V0U2NhbGUoc2NhbGUpO1xuXG4gICAgY29uc3Qgd29ybGRTY2FsZWRXID0gV09STERfVyAqIHNjYWxlO1xuICAgIGNvbnN0IHdvcmxkU2NhbGVkSCA9IFdPUkxEX0ggKiBzY2FsZTtcbiAgICAvLyBCaWFzIHNsaWdodGx5IHVwd2FyZCBzbyBib3R0b20gSFVEIGRvY2sgbGVhdmVzIHRoZSBlbnRpcmUgdmlsbGFnZSBjbGVhcmluZyBjcmlzcCBhbmQgdW5vYnN0cnVjdGVkXG4gICAgY29uc3Qgb2Zmc2V0WCA9ICh2aWV3VyAtIHdvcmxkU2NhbGVkVykgKiAwLjU7XG4gICAgY29uc3Qgb2Zmc2V0WSA9IE1hdGgubWluKDAsIE1hdGgubWF4KHZpZXdIIC0gd29ybGRTY2FsZWRILCAodmlld0ggLSB3b3JsZFNjYWxlZEgpICogMC41OCkpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuc2V0UG9zaXRpb24ob2Zmc2V0WCwgb2Zmc2V0WSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVN0YXRlQ2hhbmdlZChzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5zeW5jRnJvbVN0YXRlKHN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0Zyb21TdGF0ZShzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnBsb3RTcHJpdGVzLmxlbmd0aCkgcmV0dXJuO1xuXG4gICAgLy8gMS4gVXBkYXRlIGZhcm0gcGxvdHNcbiAgICBzdGF0ZS5wbG90cy5mb3JFYWNoKChwLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMucGxvdFNwcml0ZXNbaWR4XTtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5wbG90TGFiZWxzW2lkeF07XG4gICAgICBpZiAoIXNwcml0ZSB8fCAhbGFiZWwpIHJldHVybjtcbiAgICAgIHNwcml0ZS5zZXRGcmFtZShwLnZpc3VhbEZyYW1lKTtcbiAgICAgIGNvbnN0IGZlcnQgPSBNYXRoLnJvdW5kKHAuZmVydGlsaXR5KTtcbiAgICAgIGlmIChwLmlzRmFsbG93KSB7XG4gICAgICAgIGxhYmVsLnNldFRleHQoYEZBTExPVyAke2ZlcnR9JWApO1xuICAgICAgICBsYWJlbC5zZXRDb2xvcignI2I2ZjI5YycpO1xuICAgICAgfSBlbHNlIGlmIChmZXJ0IDwgMzApIHtcbiAgICAgICAgbGFiZWwuc2V0VGV4dChgRFJZICR7ZmVydH0lYCk7XG4gICAgICAgIGxhYmVsLnNldENvbG9yKCcjZmY5ZDg3Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsYWJlbC5zZXRUZXh0KGBTT0lMICR7ZmVydH0lYCk7XG4gICAgICAgIGxhYmVsLnNldENvbG9yKCcjZmZmNWQ2Jyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyAyLiBVcGRhdGUgaHV0c1xuICAgIGlmIChzdGF0ZS5odXRzQ291bnQgIT09IHRoaXMubGFzdEh1dHNDb3VudCkge1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmh1dFNwcml0ZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3Qgc2hvdWxkU2hvdyA9IGkgPCBzdGF0ZS5odXRzQ291bnQ7XG4gICAgICAgIGlmIChzaG91bGRTaG93ICYmICF0aGlzLmh1dFNwcml0ZXNbaV0udmlzaWJsZSkge1xuICAgICAgICAgIHRoaXMucG9wSW5TdHJ1Y3R1cmUodGhpcy5odXRTcHJpdGVzW2ldLCBIVVRfUE9TSVRJT05TW2ldLnNjYWxlKTtcbiAgICAgICAgfSBlbHNlIGlmICghc2hvdWxkU2hvdykge1xuICAgICAgICAgIHRoaXMuaHV0U3ByaXRlc1tpXS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5sYXN0SHV0c0NvdW50ID0gc3RhdGUuaHV0c0NvdW50O1xuICAgIH1cblxuICAgIC8vIDMuIFVwZGF0ZSB1bmxvY2tlZCBhcnRpc2Fuc1xuICAgIGlmIChzdGF0ZS51bmxvY2tzLnBvdHRlcnMgJiYgIXRoaXMubGFzdFVubG9ja2VkUG90dGVycykge1xuICAgICAgdGhpcy5sYXN0VW5sb2NrZWRQb3R0ZXJzID0gdHJ1ZTtcbiAgICAgIHRoaXMucG9wSW5TdHJ1Y3R1cmUodGhpcy5wb3R0ZXJTcHJpdGUsIDAuMzIpO1xuICAgIH0gZWxzZSBpZiAoIXN0YXRlLnVubG9ja3MucG90dGVycykge1xuICAgICAgdGhpcy5sYXN0VW5sb2NrZWRQb3R0ZXJzID0gZmFsc2U7XG4gICAgICB0aGlzLnBvdHRlclNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG5cbiAgICBpZiAoc3RhdGUudW5sb2Nrcy53ZWF2ZXJzICYmICF0aGlzLmxhc3RVbmxvY2tlZFdlYXZlcnMpIHtcbiAgICAgIHRoaXMubGFzdFVubG9ja2VkV2VhdmVycyA9IHRydWU7XG4gICAgICB0aGlzLnBvcEluU3RydWN0dXJlKHRoaXMud2VhdmVyU3ByaXRlLCAwLjMyKTtcbiAgICB9IGVsc2UgaWYgKCFzdGF0ZS51bmxvY2tzLndlYXZlcnMpIHtcbiAgICAgIHRoaXMubGFzdFVubG9ja2VkV2VhdmVycyA9IGZhbHNlO1xuICAgICAgdGhpcy53ZWF2ZXJTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuXG4gICAgLy8gNC4gRHJhdyBpcnJpZ2F0aW9uIGNoYW5uZWxzIGlmIHVubG9ja2VkXG4gICAgdGhpcy5pcnJpZ2F0aW9uR2Z4LmNsZWFyKCk7XG4gICAgaWYgKHN0YXRlLnVubG9ja3MuaXJyaWdhdGlvbikge1xuICAgICAgdGhpcy5pcnJpZ2F0aW9uR2Z4LmxpbmVTdHlsZSg1LCAweDVjYTRiOCwgMC43Mik7XG4gICAgICB0aGlzLmlycmlnYXRpb25HZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLmlycmlnYXRpb25HZngubW92ZVRvKDkzMCwgNDIwKTtcbiAgICAgIHRoaXMuaXJyaWdhdGlvbkdmeC5saW5lVG8oOTU1LCA1NTUpO1xuICAgICAgdGhpcy5pcnJpZ2F0aW9uR2Z4LmxpbmVUbygxMDgwLCA2MTgpO1xuICAgICAgdGhpcy5pcnJpZ2F0aW9uR2Z4Lm1vdmVUbyg5NTUsIDU1NSk7XG4gICAgICB0aGlzLmlycmlnYXRpb25HZngubGluZVRvKDg2MCwgNjIyKTtcbiAgICAgIHRoaXMuaXJyaWdhdGlvbkdmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gNS4gU3luYyB2aWxsYWdlciBhZ2VudHMgY291bnQgJiByb2xlc1xuICAgIHRoaXMuc3luY1ZpbGxhZ2VycyhzdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHBvcEluU3RydWN0dXJlKG9iajogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlIHwgUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSwgdGFyZ2V0U2NhbGU6IG51bWJlcik6IHZvaWQge1xuICAgIG9iai5zZXRWaXNpYmxlKHRydWUpO1xuICAgIG9iai5zZXRTY2FsZSh0YXJnZXRTY2FsZSAqIDAuMik7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IG9iaixcbiAgICAgIHNjYWxlWDogdGFyZ2V0U2NhbGUsXG4gICAgICBzY2FsZVk6IHRhcmdldFNjYWxlLFxuICAgICAgZHVyYXRpb246IDUyMCxcbiAgICAgIGVhc2U6ICdCYWNrLk91dCcsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNWaWxsYWdlcnMoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGRlc2lyZWRSb2xlczogQXJyYXk8Um9sZSB8ICdpZGxlJz4gPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0YXRlLnJvbGVzLmZvcmFnaW5nOyBpKyspIGRlc2lyZWRSb2xlcy5wdXNoKCdmb3JhZ2luZycpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RhdGUucm9sZXMuZmFybWluZzsgaSsrKSBkZXNpcmVkUm9sZXMucHVzaCgnZmFybWluZycpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RhdGUucm9sZXMuaGVyZGluZzsgaSsrKSBkZXNpcmVkUm9sZXMucHVzaCgnaGVyZGluZycpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RhdGUucm9sZXMudG9vbG1ha2luZzsgaSsrKSBkZXNpcmVkUm9sZXMucHVzaCgndG9vbG1ha2luZycpO1xuICAgIHdoaWxlIChkZXNpcmVkUm9sZXMubGVuZ3RoIDwgc3RhdGUucG9wdWxhdGlvbikgZGVzaXJlZFJvbGVzLnB1c2goJ2lkbGUnKTtcblxuICAgIC8vIEFkZCBtaXNzaW5nIHZpbGxhZ2Vyc1xuICAgIHdoaWxlICh0aGlzLnZpbGxhZ2Vycy5sZW5ndGggPCBkZXNpcmVkUm9sZXMubGVuZ3RoKSB7XG4gICAgICBjb25zdCBpZHggPSB0aGlzLnZpbGxhZ2Vycy5sZW5ndGg7XG4gICAgICBjb25zdCBoeCA9IFNUQVRJT05fUE9TSVRJT05TLmhlYXJ0aC54ICsgUGhhc2VyLk1hdGguQmV0d2VlbigtNDUsIDQ1KTtcbiAgICAgIGNvbnN0IGh5ID0gU1RBVElPTl9QT1NJVElPTlMuaGVhcnRoLnkgKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0yNSwgMzUpO1xuICAgICAgY29uc3Qgc2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZShoeCwgaHkgKyA0LCAyNCwgMTAsIDB4MjYxNjBhLCAwLjM1KTtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShoeCwgaHksICd2aWxsYWdlcicpXG4gICAgICAgIC5zZXRTY2FsZSgwLjI0KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC45Mik7XG4gICAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZChbc2hhZG93LCBzcHJpdGVdKTtcbiAgICAgIGNvbnN0IHJvbGUgPSBkZXNpcmVkUm9sZXNbaWR4XTtcbiAgICAgIGNvbnN0IGRlc3QgPSB0aGlzLmdldERlc3RpbmF0aW9uRm9yUm9sZShyb2xlLCBpZHgpO1xuICAgICAgdGhpcy52aWxsYWdlcnMucHVzaCh7XG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgc2hhZG93LFxuICAgICAgICByb2xlLFxuICAgICAgICBob21lWDogaHgsXG4gICAgICAgIGhvbWVZOiBoeSxcbiAgICAgICAgdGFyZ2V0WDogZGVzdC54LFxuICAgICAgICB0YXJnZXRZOiBkZXN0LnksXG4gICAgICAgIGdvaW5nVG9Xb3JrOiB0cnVlLFxuICAgICAgICB3YWl0VGltZXI6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjIsIDEuNSksXG4gICAgICAgIGJvYlBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICAgIHNwZWVkOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oNTQsIDcyKSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFJlbW92ZSBleHRyYSB2aWxsYWdlcnMgaWYgcG9wdWxhdGlvbiBkcm9wcGVkXG4gICAgd2hpbGUgKHRoaXMudmlsbGFnZXJzLmxlbmd0aCA+IGRlc2lyZWRSb2xlcy5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IHYgPSB0aGlzLnZpbGxhZ2Vycy5wb3AoKTtcbiAgICAgIGlmICh2KSB7XG4gICAgICAgIHYuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdi5zaGFkb3cuZGVzdHJveSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSByb2xlIGFzc2lnbm1lbnRzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnZpbGxhZ2Vycy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgdiA9IHRoaXMudmlsbGFnZXJzW2ldO1xuICAgICAgY29uc3QgbmV3Um9sZSA9IGRlc2lyZWRSb2xlc1tpXTtcbiAgICAgIGlmICh2LnJvbGUgIT09IG5ld1JvbGUpIHtcbiAgICAgICAgdi5yb2xlID0gbmV3Um9sZTtcbiAgICAgICAgY29uc3QgZGVzdCA9IHRoaXMuZ2V0RGVzdGluYXRpb25Gb3JSb2xlKG5ld1JvbGUsIGkpO1xuICAgICAgICB2LnRhcmdldFggPSBkZXN0Lng7XG4gICAgICAgIHYudGFyZ2V0WSA9IGRlc3QueTtcbiAgICAgICAgdi5nb2luZ1RvV29yayA9IHRydWU7XG4gICAgICAgIHYud2FpdFRpbWVyID0gMDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGdldERlc3RpbmF0aW9uRm9yUm9sZShyb2xlOiBSb2xlIHwgJ2lkbGUnLCBzZWVkOiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGppdHRlclggPSAoKHNlZWQgKiAzNykgJSA0NCkgLSAyMjtcbiAgICBjb25zdCBqaXR0ZXJZID0gKChzZWVkICogMjkpICUgMzApIC0gMTU7XG4gICAgaWYgKHJvbGUgPT09ICdmb3JhZ2luZycpIHtcbiAgICAgIHJldHVybiB7IHg6IFNUQVRJT05fUE9TSVRJT05TLmZvcmFnaW5nLnggKyAyNSArIGppdHRlclgsIHk6IFNUQVRJT05fUE9TSVRJT05TLmZvcmFnaW5nLnkgKyAxOCArIGppdHRlclkgfTtcbiAgICB9XG4gICAgaWYgKHJvbGUgPT09ICdmYXJtaW5nJykge1xuICAgICAgY29uc3QgYWN0aXZlUGxvdHMgPSB0aGlzLnNpbT8uc3RhdGUucGxvdHMuZmlsdGVyKChwKSA9PiAhcC5pc0ZhbGxvdykgPz8gW107XG4gICAgICBjb25zdCBjaG9zZW4gPSBhY3RpdmVQbG90cy5sZW5ndGggPiAwID8gYWN0aXZlUGxvdHNbc2VlZCAlIGFjdGl2ZVBsb3RzLmxlbmd0aF0uaWQgOiBzZWVkICUgNDtcbiAgICAgIGNvbnN0IHBvcyA9IFBMT1RfUE9TSVRJT05TW2Nob3Nlbl0gPz8gUExPVF9QT1NJVElPTlNbMF07XG4gICAgICByZXR1cm4geyB4OiBwb3MueCArIGppdHRlclggKiAwLjcsIHk6IHBvcy55ICsgOCArIGppdHRlclkgKiAwLjYgfTtcbiAgICB9XG4gICAgaWYgKHJvbGUgPT09ICdoZXJkaW5nJykge1xuICAgICAgcmV0dXJuIHsgeDogU1RBVElPTl9QT1NJVElPTlMuaGVyZGluZy54IC0gMTUgKyBqaXR0ZXJYLCB5OiBTVEFUSU9OX1BPU0lUSU9OUy5oZXJkaW5nLnkgKyAyNCArIGppdHRlclkgfTtcbiAgICB9XG4gICAgaWYgKHJvbGUgPT09ICd0b29sbWFraW5nJykge1xuICAgICAgcmV0dXJuIHsgeDogU1RBVElPTl9QT1NJVElPTlMudG9vbG1ha2luZy54ICsgaml0dGVyWCwgeTogU1RBVElPTl9QT1NJVElPTlMudG9vbG1ha2luZy55ICsgMTAgKyBqaXR0ZXJZIH07XG4gICAgfVxuICAgIHJldHVybiB7IHg6IFNUQVRJT05fUE9TSVRJT05TLmhlYXJ0aC54ICsgaml0dGVyWCAqIDEuNCwgeTogU1RBVElPTl9QT1NJVElPTlMuaGVhcnRoLnkgKyAxNiArIGppdHRlclkgfTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlWWllbGRQb3B1cChldjogWWllbGRFdmVudCk6IHZvaWQge1xuICAgIC8vIFByZXZlbnQgc3RhY2tlZCBvdmVybGFwcGluZyB0ZXh0IGZyb20gdGhlIHNhbWUgc3RhdGlvbiBkdXJpbmcgZmFzdCBzaW0gb3IgYnVyc3RzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMucG9wdXBzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBleGlzdGluZyA9IHRoaXMucG9wdXBzW2ldO1xuICAgICAgaWYgKGV4aXN0aW5nLmxpZmUgPCAwLjcgJiYgZXhpc3RpbmcudGV4dC5nZXREYXRhKCdzb3VyY2UnKSA9PT0gZXYuc291cmNlKSB7XG4gICAgICAgIGV4aXN0aW5nLnRleHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnBvcHVwcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgbGV0IHggPSBTVEFUSU9OX1BPU0lUSU9OUy5oZWFydGgueDtcbiAgICBsZXQgeSA9IFNUQVRJT05fUE9TSVRJT05TLmhlYXJ0aC55IC0gMzA7XG4gICAgaWYgKGV2LnNvdXJjZSA9PT0gJ2ZvcmFnaW5nJykge1xuICAgICAgeCA9IFNUQVRJT05fUE9TSVRJT05TLmZvcmFnaW5nLng7XG4gICAgICB5ID0gU1RBVElPTl9QT1NJVElPTlMuZm9yYWdpbmcueSAtIDQ1O1xuICAgIH0gZWxzZSBpZiAoZXYuc291cmNlID09PSAnZmFybWluZycgfHwgZXYuc291cmNlID09PSAnZmFsbG93Jykge1xuICAgICAgeCA9IDEwMDU7XG4gICAgICB5ID0gNTk1O1xuICAgIH0gZWxzZSBpZiAoZXYuc291cmNlID09PSAnaGVyZGluZycpIHtcbiAgICAgIHggPSBTVEFUSU9OX1BPU0lUSU9OUy5oZXJkaW5nLng7XG4gICAgICB5ID0gU1RBVElPTl9QT1NJVElPTlMuaGVyZGluZy55IC0gNDA7XG4gICAgfSBlbHNlIGlmIChldi5zb3VyY2UgPT09ICd3aW50ZXInKSB7XG4gICAgICB4ID0gU1RBVElPTl9QT1NJVElPTlMuZ3JhbmFyeS54O1xuICAgICAgeSA9IFNUQVRJT05fUE9TSVRJT05TLmdyYW5hcnkueSAtIDU1O1xuICAgIH1cblxuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4ICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMTgsIDE4KSwgeSwgZXYubGFiZWwsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVVJLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBldi5jb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzJlMWEwZCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDYwKVxuICAgICAgLnNldERhdGEoJ3NvdXJjZScsIGV2LnNvdXJjZSk7XG5cbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZCh0eHQpO1xuICAgIHRoaXMucG9wdXBzLnB1c2goeyB0ZXh0OiB0eHQsIHZ5OiAtMzQsIGxpZmU6IDAsIG1heExpZmU6IDEuNzUgfSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YU1zIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG5cbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIH1cblxuICAgIGNvbnN0IHNlYXNvbjogU2Vhc29uID0gdGhpcy5zaW0/LnN0YXRlLnNlYXNvbiA/PyAnU3ByaW5nJztcbiAgICBjb25zdCB0aGVtZSA9IFNFQVNPTl9USEVNRVNbc2Vhc29uXTtcblxuICAgIC8vIDEuIFNlYXNvbmFsIGxpZ2h0IHNoaWZ0IG92ZXJsYXlcbiAgICB0aGlzLnNlYXNvbk92ZXJsYXkuc2V0RmlsbFN0eWxlKHRoZW1lLm92ZXJsYXlDb2xvciwgdGhlbWUub3ZlcmxheUFscGhhKTtcblxuICAgIC8vIDIuIFdhcm0gaGVhcnRoZmlyZSBmbGlja2VyIChzdHJvbmdlciBpbiBEcnkgV2ludGVyISlcbiAgICBjb25zdCB3aW50ZXJCb29zdCA9IHNlYXNvbiA9PT0gJ0RyeSBXaW50ZXInID8gMS4zNSA6IDEuMDtcbiAgICBjb25zdCBwdWxzZSA9IDAuMiArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDcuMikgKiAwLjA0NSArIE1hdGguY29zKHRoaXMuZWxhcHNlZCAqIDEzLjEpICogMC4wMjU7XG4gICAgdGhpcy5oZWFydGhHbG93LnNldEFscGhhKHB1bHNlICogd2ludGVyQm9vc3QpO1xuICAgIHRoaXMuaGVhcnRoR2xvdy5zZXRTY2FsZSgwLjk1ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNS40KSAqIDAuMDYpO1xuXG4gICAgLy8gMy4gU3VidGxlIHJpdmVyIHNoaW1tZXJcbiAgICB0aGlzLnJpdmVyUmlwcGxlR2Z4LmNsZWFyKCk7XG4gICAgdGhpcy5yaXZlclJpcHBsZUdmeC5saW5lU3R5bGUoMiwgMHhkOGYzZjcsIDAuMzgpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgICBjb25zdCBwcm9nID0gKHRoaXMuZWxhcHNlZCAqIDAuMTggKyBpICogMC4xNykgJSAxO1xuICAgICAgY29uc3QgcnggPSAyODAgKyBwcm9nICogOTYwO1xuICAgICAgY29uc3QgcnkgPSAyMzAgKyBNYXRoLnNpbihwcm9nICogMy4xICsgaSkgKiAzMiArIHByb2cgKiAxNDA7XG4gICAgICB0aGlzLnJpdmVyUmlwcGxlR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5yaXZlclJpcHBsZUdmeC5tb3ZlVG8ocnggLSAxOCwgcnkpO1xuICAgICAgdGhpcy5yaXZlclJpcHBsZUdmeC5saW5lVG8ocnggKyAxOCwgcnkgKyA0KTtcbiAgICAgIHRoaXMucml2ZXJSaXBwbGVHZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIDQuIFVwZGF0ZSB2aWxsYWdlcnMgd2Fsa2luZyBiZXR3ZWVuIGhlYXJ0aCBhbmQgd29yayBzdGF0aW9uc1xuICAgIGNvbnN0IGFuaW1NdWx0ID0gdGhpcy5zaW0/LnN0YXRlLnBhdXNlZCA/IDAgOiAodGhpcy5zaW0/LnN0YXRlLnNwZWVkID8/IDEpO1xuICAgIGNvbnN0IHZkdCA9IGR0ICogYW5pbU11bHQ7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnZpbGxhZ2Vycy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgdiA9IHRoaXMudmlsbGFnZXJzW2ldO1xuICAgICAgaWYgKHYud2FpdFRpbWVyID4gMCkge1xuICAgICAgICB2LndhaXRUaW1lciAtPSB2ZHQ7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgZHggPSB2LnRhcmdldFggLSB2LnNwcml0ZS54O1xuICAgICAgY29uc3QgZHkgPSB2LnRhcmdldFkgLSB2LnNwcml0ZS55O1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgIGlmIChkaXN0IDwgNikge1xuICAgICAgICB2LndhaXRUaW1lciA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxLjEsIDIuNik7XG4gICAgICAgIHYuZ29pbmdUb1dvcmsgPSAhdi5nb2luZ1RvV29yaztcbiAgICAgICAgaWYgKHYuZ29pbmdUb1dvcmspIHtcbiAgICAgICAgICBjb25zdCBkZXN0ID0gdGhpcy5nZXREZXN0aW5hdGlvbkZvclJvbGUodi5yb2xlLCBpKTtcbiAgICAgICAgICB2LnRhcmdldFggPSBkZXN0Lng7XG4gICAgICAgICAgdi50YXJnZXRZID0gZGVzdC55O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHYudGFyZ2V0WCA9IHYuaG9tZVg7XG4gICAgICAgICAgdi50YXJnZXRZID0gdi5ob21lWTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh2ZHQgPiAwKSB7XG4gICAgICAgIGNvbnN0IHN0ZXAgPSBNYXRoLm1pbihkaXN0LCB2LnNwZWVkICogdmR0KTtcbiAgICAgICAgdi5zcHJpdGUueCArPSAoZHggLyBkaXN0KSAqIHN0ZXA7XG4gICAgICAgIHYuc3ByaXRlLnkgKz0gKGR5IC8gZGlzdCkgKiBzdGVwO1xuICAgICAgICB2LnNwcml0ZS5zZXRGbGlwWChkeCA8IC0xKTtcbiAgICAgICAgdi5ib2JQaGFzZSArPSB2ZHQgKiAxMTtcbiAgICAgICAgY29uc3QgYm9iID0gTWF0aC5hYnMoTWF0aC5zaW4odi5ib2JQaGFzZSkpICogNC41O1xuICAgICAgICB2LnNoYWRvdy5zZXRQb3NpdGlvbih2LnNwcml0ZS54LCB2LnNwcml0ZS55ICsgMik7XG4gICAgICAgIHYuc3ByaXRlLnNldE9yaWdpbigwLjUsIDAuOTIgKyBib2IgKiAwLjAwOCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gVXBkYXRlIGFtYmllbnQgc2Vhc29uYWwgcGFydGljbGVzXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGFydGljbGVzKSB7XG4gICAgICBwLmdmeC5zZXRGaWxsU3R5bGUodGhlbWUucGFydGljbGVDb2xvciwgc2Vhc29uID09PSAnRHJ5IFdpbnRlcicgPyAwLjY1IDogMC40OCk7XG4gICAgICBwLnN3YXlQaGFzZSArPSBkdCAqIDEuODtcbiAgICAgIHAuZ2Z4LnggKz0gKHRoZW1lLndpbmRYICsgTWF0aC5zaW4ocC5zd2F5UGhhc2UpICogcC5zd2F5QW1wKSAqIGR0O1xuICAgICAgcC5nZngueSArPSB0aGVtZS5mYWxsWSAqIGR0O1xuICAgICAgaWYgKHAuZ2Z4LnggPiBXT1JMRF9XICsgMjApIHAuZ2Z4LnggPSAtMjA7XG4gICAgICBpZiAocC5nZngueSA+IFdPUkxEX0ggKyAyMCkge1xuICAgICAgICBwLmdmeC55ID0gLTE1O1xuICAgICAgICBwLmdmeC54ID0gUGhhc2VyLk1hdGguQmV0d2VlbigwLCBXT1JMRF9XKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA2LiBVcGRhdGUgaGVhcnRoIHNwYXJrc1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVtYmVyUGFydGljbGVzKSB7XG4gICAgICBlLnN3YXlQaGFzZSArPSBkdCAqIDQuNTtcbiAgICAgIGUuZ2Z4LnggKz0gKGUudnggKyBNYXRoLnNpbihlLnN3YXlQaGFzZSkgKiA4KSAqIGR0O1xuICAgICAgZS5nZngueSArPSBlLnZ5ICogZHQ7XG4gICAgICBpZiAoZS5nZngueSA8IFNUQVRJT05fUE9TSVRJT05TLmhlYXJ0aC55IC0gNTgpIHtcbiAgICAgICAgZS5nZngueCA9IFNUQVRJT05fUE9TSVRJT05TLmhlYXJ0aC54ICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMTQsIDE0KTtcbiAgICAgICAgZS5nZngueSA9IFNUQVRJT05fUE9TSVRJT05TLmhlYXJ0aC55IC0gNjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiBVcGRhdGUgZmxvYXRpbmcgeWllbGQgcG9wdXBzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMucG9wdXBzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwb3AgPSB0aGlzLnBvcHVwc1tpXTtcbiAgICAgIHBvcC5saWZlICs9IGR0O1xuICAgICAgcG9wLnRleHQueSArPSBwb3AudnkgKiBkdDtcbiAgICAgIGNvbnN0IGFscGhhID0gTWF0aC5tYXgoMCwgMSAtIHBvcC5saWZlIC8gcG9wLm1heExpZmUpO1xuICAgICAgcG9wLnRleHQuc2V0QWxwaGEoYWxwaGEpO1xuICAgICAgaWYgKHBvcC5saWZlID49IHBvcC5tYXhMaWZlKSB7XG4gICAgICAgIHBvcC50ZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5wb3B1cHMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgdHlwZSB7XG4gIEFsZXJ0TWVzc2FnZSxcbiAgRmFybVBsb3RTdGF0ZSxcbiAgUm9sZSxcbiAgU2Vhc29uLFxuICBTaW11bGF0aW9uU3RhdGUsXG4gIFlpZWxkRXZlbnQsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU0VBU09OUzogU2Vhc29uW10gPSBbJ1NwcmluZycsICdTdW1tZXInLCAnQXV0dW1uJywgJ0RyeSBXaW50ZXInXTtcbmV4cG9ydCBjb25zdCBTRUFTT05fRFVSQVRJT05fU0VDID0gMTY7XG5cbmNvbnN0IFRPT0xfVEhSRVNIT0xEUyA9IHtcbiAgc2lja2xlczogNjAsXG4gIGF4ZXM6IDE2MCxcbiAgaXJyaWdhdGlvbjogMzAwLFxufSBhcyBjb25zdDtcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICBzdGF0ZUNoYW5nZWQ6IChzdGF0ZTogU2ltdWxhdGlvblN0YXRlKSA9PiB2b2lkO1xuICBzZWFzb25DaGFuZ2VkOiAoc2Vhc29uOiBTZWFzb24sIHllYXI6IG51bWJlcikgPT4gdm9pZDtcbiAgeWllbGRQb3B1cDogKGV2ZW50OiBZaWVsZEV2ZW50KSA9PiB2b2lkO1xuICBhbGVydDogKGFsZXJ0OiBBbGVydE1lc3NhZ2UpID0+IHZvaWQ7XG4gIHVubG9jazogKGlkOiBzdHJpbmcsIHRpdGxlOiBzdHJpbmcsIGRldGFpbDogc3RyaW5nKSA9PiB2b2lkO1xuICBtaWxlc3RvbmU6ICh5ZWFyOiBudW1iZXIpID0+IHZvaWQ7XG4gIGdhbWVvdmVyOiAoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIFNldHRsZW1lbnRTaW0gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzdGF0ZTogU2ltdWxhdGlvblN0YXRlO1xuICBwcml2YXRlIHNlYXNvbkVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHlpZWxkVGlja0FjY3VtID0gMDtcbiAgcHJpdmF0ZSBhbGVydFNlcSA9IDE7XG4gIHByaXZhdGUgZmFsbG93V2FybmluZ0Nvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSB3aW50ZXJBbGVydEZpcmVkVGhpc1llYXIgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKHNjcmVlbjogU2ltdWxhdGlvblN0YXRlWydzY3JlZW4nXSk6IFNpbXVsYXRpb25TdGF0ZSB7XG4gICAgY29uc3QgcGxvdHM6IEZhcm1QbG90U3RhdGVbXSA9IFtcbiAgICAgIHsgaWQ6IDAsIGZlcnRpbGl0eTogOTUsIGlzRmFsbG93OiBmYWxzZSwgdmlzdWFsRnJhbWU6IDEgfSxcbiAgICAgIHsgaWQ6IDEsIGZlcnRpbGl0eTogOTIsIGlzRmFsbG93OiBmYWxzZSwgdmlzdWFsRnJhbWU6IDEgfSxcbiAgICAgIHsgaWQ6IDIsIGZlcnRpbGl0eTogOTAsIGlzRmFsbG93OiBmYWxzZSwgdmlzdWFsRnJhbWU6IDEgfSxcbiAgICAgIHsgaWQ6IDMsIGZlcnRpbGl0eTogMTAwLCBpc0ZhbGxvdzogdHJ1ZSwgdmlzdWFsRnJhbWU6IDAgfSxcbiAgICBdO1xuICAgIGNvbnN0IHBvcCA9IDY7XG4gICAgY29uc3Qgd2ludGVyTmVlZCA9IHRoaXMuY29tcHV0ZVdpbnRlck5lZWQocG9wLCBmYWxzZSk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHBhdXNlZDogZmFsc2UsXG4gICAgICBzcGVlZDogMSxcbiAgICAgIHllYXI6IDEsXG4gICAgICBkZWNhZGU6IDEsXG4gICAgICBzZWFzb25JbmRleDogMCxcbiAgICAgIHNlYXNvbjogJ1NwcmluZycsXG4gICAgICBzZWFzb25Qcm9ncmVzczogMCxcbiAgICAgIHBvcHVsYXRpb246IHBvcCxcbiAgICAgIG1heFBvcHVsYXRpb246IDE2LFxuICAgICAgcGVha1BvcHVsYXRpb246IHBvcCxcbiAgICAgIHJvbGVzOiB7XG4gICAgICAgIGZvcmFnaW5nOiAyLFxuICAgICAgICBmYXJtaW5nOiAyLFxuICAgICAgICBoZXJkaW5nOiAxLFxuICAgICAgICB0b29sbWFraW5nOiAxLFxuICAgICAgfSxcbiAgICAgIGZvb2Q6IDY4LFxuICAgICAgbWF4Rm9vZDogMTQwLFxuICAgICAgd2ludGVyTmVlZCxcbiAgICAgIGxhYm9yVGltZTogMCxcbiAgICAgIG5leHRUb29sVGhyZXNob2xkOiBUT09MX1RIUkVTSE9MRFMuc2lja2xlcyxcbiAgICAgIG5leHRUb29sTmFtZTogJ1N0b25lIFNpY2tsZXMnLFxuICAgICAgcGxvdHMsXG4gICAgICBhdmdTb2lsSGVhbHRoOiB0aGlzLmNvbXB1dGVBdmdTb2lsKHBsb3RzKSxcbiAgICAgIGZhbWluZVdhcm5pbmc6IGZhbHNlLFxuICAgICAgc3RhcnZhdGlvblRpbWVyOiAwLFxuICAgICAgdW5sb2Nrczoge1xuICAgICAgICBwb3R0ZXJzOiBmYWxzZSxcbiAgICAgICAgd2VhdmVyczogZmFsc2UsXG4gICAgICAgIHNpY2tsZXM6IGZhbHNlLFxuICAgICAgICBheGVzOiBmYWxzZSxcbiAgICAgICAgaXJyaWdhdGlvbjogZmFsc2UsXG4gICAgICB9LFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBkZWNhZGVNaWxlc3RvbmVTaG93bjogZmFsc2UsXG4gICAgICBodXRzQ291bnQ6IDIsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5zZWFzb25FbGFwc2VkID0gMDtcbiAgICB0aGlzLnlpZWxkVGlja0FjY3VtID0gMDtcbiAgICB0aGlzLmZhbGxvd1dhcm5pbmdDb29sZG93biA9IDA7XG4gICAgdGhpcy53aW50ZXJBbGVydEZpcmVkVGhpc1llYXIgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoJ3BsYXlpbmcnKTtcbiAgICB0aGlzLnVwZGF0ZVBsb3RWaXN1YWxzKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocGF1c2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnBhdXNlZCA9IHBhdXNlZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVBhdXNlKCk6IHZvaWQge1xuICAgIHRoaXMuc2V0UGF1c2VkKCF0aGlzLnN0YXRlLnBhdXNlZCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlU3BlZWQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnNwZWVkID0gdGhpcy5zdGF0ZS5zcGVlZCA9PT0gMSA/IDIgOiAxO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0QXNzaWduZWRDb3VudCgpOiBudW1iZXIge1xuICAgIGNvbnN0IHIgPSB0aGlzLnN0YXRlLnJvbGVzO1xuICAgIHJldHVybiByLmZvcmFnaW5nICsgci5mYXJtaW5nICsgci5oZXJkaW5nICsgci50b29sbWFraW5nO1xuICB9XG5cbiAgcHVibGljIGdldElkbGVDb3VudCgpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnBvcHVsYXRpb24gLSB0aGlzLmdldEFzc2lnbmVkQ291bnQoKSk7XG4gIH1cblxuICBwdWJsaWMgYXNzaWduUm9sZShyb2xlOiBSb2xlLCBkZWx0YTogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjdXJyZW50ID0gdGhpcy5zdGF0ZS5yb2xlc1tyb2xlXTtcbiAgICBpZiAoZGVsdGEgPiAwKSB7XG4gICAgICBpZiAodGhpcy5nZXRJZGxlQ291bnQoKSA+IDApIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5yb2xlc1tyb2xlXSA9IGN1cnJlbnQgKyAxO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gU21hcnQgYm9ycm93OiBwdWxsIDEgd29ya2VyIGZyb20gdGhlIGxhcmdlc3Qgb3RoZXIgcm9sZSBzbyArLy0gYWx3YXlzIGZlZWxzIHJlc3BvbnNpdmVcbiAgICAgICAgY29uc3Qgb3RoZXJzOiBSb2xlW10gPSAoWydmb3JhZ2luZycsICdmYXJtaW5nJywgJ2hlcmRpbmcnLCAndG9vbG1ha2luZyddIGFzIFJvbGVbXSkuZmlsdGVyKFxuICAgICAgICAgIChyKSA9PiByICE9PSByb2xlICYmIHRoaXMuc3RhdGUucm9sZXNbcl0gPiAwXG4gICAgICAgICk7XG4gICAgICAgIGlmIChvdGhlcnMubGVuZ3RoID09PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIG90aGVycy5zb3J0KChhLCBiKSA9PiB0aGlzLnN0YXRlLnJvbGVzW2JdIC0gdGhpcy5zdGF0ZS5yb2xlc1thXSk7XG4gICAgICAgIHRoaXMuc3RhdGUucm9sZXNbb3RoZXJzWzBdXSAtPSAxO1xuICAgICAgICB0aGlzLnN0YXRlLnJvbGVzW3JvbGVdID0gY3VycmVudCArIDE7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfSBlbHNlIGlmIChkZWx0YSA8IDAgJiYgY3VycmVudCA+IDApIHtcbiAgICAgIHRoaXMuc3RhdGUucm9sZXNbcm9sZV0gPSBjdXJyZW50IC0gMTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVBsb3RGYWxsb3cocGxvdElkOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHBsb3QgPSB0aGlzLnN0YXRlLnBsb3RzW3Bsb3RJZF07XG4gICAgaWYgKCFwbG90KSByZXR1cm4gZmFsc2U7XG4gICAgcGxvdC5pc0ZhbGxvdyA9ICFwbG90LmlzRmFsbG93O1xuICAgIHRoaXMudXBkYXRlUGxvdFZpc3VhbHMoKTtcbiAgICB0aGlzLmVtaXQoJ3lpZWxkUG9wdXAnLCB7XG4gICAgICBzb3VyY2U6ICdmYWxsb3cnLFxuICAgICAgYW1vdW50OiAwLFxuICAgICAgbGFiZWw6IHBsb3QuaXNGYWxsb3cgPyAnUmVzdGluZyBGYWxsb3cnIDogJ1Bsb3QgUGxhbnRlZCcsXG4gICAgICBjb2xvcjogcGxvdC5pc0ZhbGxvdyA/ICcjOGZkNDdlJyA6ICcjZjdkMDZiJyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJvdGF0ZUZhbGxvdygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIC8vIEZpbmQgdGhlIGxvd2VzdC1mZXJ0aWxpdHkgYWN0aXZlIHBsb3QgYW5kIHJlc3QgaXQsIHdoaWxlIGFjdGl2YXRpbmcgdGhlIGhlYWx0aGllc3QgZmFsbG93IHBsb3RcbiAgICBjb25zdCBhY3RpdmUgPSB0aGlzLnN0YXRlLnBsb3RzLmZpbHRlcigocCkgPT4gIXAuaXNGYWxsb3cpO1xuICAgIGNvbnN0IGZhbGxvdyA9IHRoaXMuc3RhdGUucGxvdHMuZmlsdGVyKChwKSA9PiBwLmlzRmFsbG93KTtcbiAgICBpZiAoYWN0aXZlLmxlbmd0aCA+IDApIHtcbiAgICAgIGFjdGl2ZS5zb3J0KChhLCBiKSA9PiBhLmZlcnRpbGl0eSAtIGIuZmVydGlsaXR5KTtcbiAgICAgIGFjdGl2ZVswXS5pc0ZhbGxvdyA9IHRydWU7XG4gICAgfVxuICAgIGlmIChmYWxsb3cubGVuZ3RoID4gMCkge1xuICAgICAgZmFsbG93LnNvcnQoKGEsIGIpID0+IGIuZmVydGlsaXR5IC0gYS5mZXJ0aWxpdHkpO1xuICAgICAgaWYgKGZhbGxvd1swXS5mZXJ0aWxpdHkgPj0gNjApIHtcbiAgICAgICAgZmFsbG93WzBdLmlzRmFsbG93ID0gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMudXBkYXRlUGxvdFZpc3VhbHMoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHN0ZXAocmF3RHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGF1c2VkKSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihyYXdEdCwgMC4yNSkgKiB0aGlzLnN0YXRlLnNwZWVkO1xuICAgIGlmIChkdCA8PSAwKSByZXR1cm47XG5cbiAgICB0aGlzLnNlYXNvbkVsYXBzZWQgKz0gZHQ7XG4gICAgdGhpcy55aWVsZFRpY2tBY2N1bSArPSBkdDtcbiAgICBpZiAodGhpcy5mYWxsb3dXYXJuaW5nQ29vbGRvd24gPiAwKSB7XG4gICAgICB0aGlzLmZhbGxvd1dhcm5pbmdDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuZmFsbG93V2FybmluZ0Nvb2xkb3duIC0gZHQpO1xuICAgIH1cblxuICAgIC8vIENvbnRpbnVvdXMgZm9vZCwgbGFib3IsIGFuZCBzb2lsIHNpbXVsYXRpb25cbiAgICB0aGlzLnVwZGF0ZVJlc291cmNlcyhkdCk7XG5cbiAgICAvLyBQZXJpb2RpYyBmbG9hdGluZyB5aWVsZCBwb3B1cHMgZXZlcnkgMi44cyBvZiBnYW1lIHRpbWVcbiAgICBpZiAodGhpcy55aWVsZFRpY2tBY2N1bSA+PSAyLjgpIHtcbiAgICAgIHRoaXMueWllbGRUaWNrQWNjdW0gLT0gMi44O1xuICAgICAgdGhpcy5lbWl0UGVyaW9kaWNZaWVsZFBvcHVwcygpO1xuICAgIH1cblxuICAgIC8vIEFkdmFuY2Ugc2Vhc29uIHdoZW4gZWxhcHNlZCA+PSBTRUFTT05fRFVSQVRJT05fU0VDXG4gICAgd2hpbGUgKHRoaXMuc2Vhc29uRWxhcHNlZCA+PSBTRUFTT05fRFVSQVRJT05fU0VDKSB7XG4gICAgICB0aGlzLnNlYXNvbkVsYXBzZWQgLT0gU0VBU09OX0RVUkFUSU9OX1NFQztcbiAgICAgIHRoaXMuYWR2YW5jZVNlYXNvbigpO1xuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIGJyZWFrO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc2Vhc29uUHJvZ3Jlc3MgPSBNYXRoLm1pbigxLCB0aGlzLnNlYXNvbkVsYXBzZWQgLyBTRUFTT05fRFVSQVRJT05fU0VDKTtcbiAgICB0aGlzLnN0YXRlLmF2Z1NvaWxIZWFsdGggPSB0aGlzLmNvbXB1dGVBdmdTb2lsKHRoaXMuc3RhdGUucGxvdHMpO1xuICAgIHRoaXMudXBkYXRlUGxvdFZpc3VhbHMoKTtcbiAgICB0aGlzLmNoZWNrVW5sb2NrcygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVJlc291cmNlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgY29uc3Qgc2Vhc29uID0gcy5zZWFzb247XG4gICAgY29uc3QgciA9IHMucm9sZXM7XG5cbiAgICBjb25zdCBzaWNrbGVNdWx0ID0gcy51bmxvY2tzLnNpY2tsZXMgPyAxLjM1IDogMS4wO1xuICAgIGNvbnN0IGF4ZU11bHQgPSBzLnVubG9ja3MuYXhlcyA/IDEuMyA6IDEuMDtcbiAgICBjb25zdCBpcnJpZ2F0ZU11bHQgPSBzLnVubG9ja3MuaXJyaWdhdGlvbiA/IDEuMzUgOiAxLjA7XG5cbiAgICAvLyAxLiBGb3JhZ2luZyBvdXRwdXQgKHBlciBzZWNvbmQpXG4gICAgY29uc3QgZm9yYWdlU2Vhc29uTXVsdCA9XG4gICAgICBzZWFzb24gPT09ICdTcHJpbmcnID8gMS4wIDogc2Vhc29uID09PSAnU3VtbWVyJyA/IDEuMTUgOiBzZWFzb24gPT09ICdBdXR1bW4nID8gMC45IDogMC4yMjtcbiAgICBjb25zdCBmb3JhZ2VSYXRlID0gci5mb3JhZ2luZyAqIDAuNjIgKiBmb3JhZ2VTZWFzb25NdWx0ICogYXhlTXVsdDtcblxuICAgIC8vIDIuIEZhcm1pbmcgb3V0cHV0IChkZXBlbmRzIG9uIGFjdGl2ZSBwbG90cyAmIHRoZWlyIHNvaWwgZmVydGlsaXR5KVxuICAgIGNvbnN0IGFjdGl2ZVBsb3RzID0gcy5wbG90cy5maWx0ZXIoKHApID0+ICFwLmlzRmFsbG93KTtcbiAgICBjb25zdCBmYXJtU2Vhc29uTXVsdCA9XG4gICAgICBzZWFzb24gPT09ICdTcHJpbmcnID8gMC4zNSA6IHNlYXNvbiA9PT0gJ1N1bW1lcicgPyAwLjk1IDogc2Vhc29uID09PSAnQXV0dW1uJyA/IDEuODUgOiAwLjA7XG5cbiAgICBsZXQgc29pbEVmZmljaWVuY3kgPSAwO1xuICAgIGlmIChhY3RpdmVQbG90cy5sZW5ndGggPiAwKSB7XG4gICAgICBsZXQgc3VtID0gMDtcbiAgICAgIGZvciAoY29uc3QgcCBvZiBhY3RpdmVQbG90cykge1xuICAgICAgICBzdW0gKz0gcC5mZXJ0aWxpdHkgPCAzMCA/IDAuMyA6IDAuNTUgKyAocC5mZXJ0aWxpdHkgLyAxMDApICogMC42O1xuICAgICAgfVxuICAgICAgLy8gRGltaW5pc2hpbmcgcmV0dXJuIGNhcCBpZiB0b28gZmV3IHBsb3RzIGZvciBmYXJtZXJzXG4gICAgICBjb25zdCBwbG90Q292ZXJhZ2UgPSBNYXRoLm1pbigxLCBhY3RpdmVQbG90cy5sZW5ndGggLyBNYXRoLm1heCgxLCByLmZhcm1pbmcgKiAwLjUpKTtcbiAgICAgIHNvaWxFZmZpY2llbmN5ID0gKHN1bSAvIGFjdGl2ZVBsb3RzLmxlbmd0aCkgKiBwbG90Q292ZXJhZ2U7XG4gICAgfVxuICAgIGNvbnN0IGZhcm1SYXRlID0gci5mYXJtaW5nICogMS4xNSAqIGZhcm1TZWFzb25NdWx0ICogc29pbEVmZmljaWVuY3kgKiBzaWNrbGVNdWx0ICogaXJyaWdhdGVNdWx0O1xuXG4gICAgLy8gMy4gSGVyZGluZyBvdXRwdXQgKHJlbGlhYmxlIGV2ZW4gaW4gRHJ5IFdpbnRlciEpXG4gICAgY29uc3QgaGVyZFNlYXNvbk11bHQgPSBzZWFzb24gPT09ICdEcnkgV2ludGVyJyA/IDAuNjggOiAxLjA7XG4gICAgY29uc3QgaGVyZFJhdGUgPSByLmhlcmRpbmcgKiAwLjcyICogaGVyZFNlYXNvbk11bHQgKiBheGVNdWx0O1xuXG4gICAgLy8gNC4gQ29tbXVuaXR5IGxhYm9yIHRpbWUgYWNjdW11bGF0aW9uIChUb29sbWFrZXJzICsgc21hbGwgdmlsbGFnZSBiYXNlKVxuICAgIGNvbnN0IGxhYm9yUmF0ZSA9IHIudG9vbG1ha2luZyAqIDIuNCArIHRoaXMuZ2V0QXNzaWduZWRDb3VudCgpICogMC4yMiArIHRoaXMuZ2V0SWRsZUNvdW50KCkgKiAwLjE1O1xuICAgIHMubGFib3JUaW1lICs9IGxhYm9yUmF0ZSAqIGR0O1xuXG4gICAgLy8gNS4gU29pbCBmZXJ0aWxpdHkgY2hhbmdlcyBkdXJpbmcgZ3Jvd2luZyBzZWFzb25zXG4gICAgY29uc3QgZGVwbGV0ZUJhc2UgPSBzLnVubG9ja3MuaXJyaWdhdGlvbiA/IDAuODUgOiAxLjQ1O1xuICAgIGNvbnN0IGZhcm1lclByZXNzdXJlID0gci5mYXJtaW5nID4gMCA/IE1hdGgubWluKDEuNiwgMC43NSArIHIuZmFybWluZyAqIDAuMTgpIDogMC4zNTtcbiAgICBmb3IgKGNvbnN0IHBsb3Qgb2Ygcy5wbG90cykge1xuICAgICAgaWYgKHBsb3QuaXNGYWxsb3cpIHtcbiAgICAgICAgY29uc3QgcmVjb3ZlclJhdGUgPSBzZWFzb24gPT09ICdTcHJpbmcnID8gMi44IDogc2Vhc29uID09PSAnRHJ5IFdpbnRlcicgPyAxLjYgOiAyLjM7XG4gICAgICAgIHBsb3QuZmVydGlsaXR5ID0gTWF0aC5taW4oMTAwLCBwbG90LmZlcnRpbGl0eSArIHJlY292ZXJSYXRlICogZHQpO1xuICAgICAgfSBlbHNlIGlmIChzZWFzb24gIT09ICdEcnkgV2ludGVyJykge1xuICAgICAgICBwbG90LmZlcnRpbGl0eSA9IE1hdGgubWF4KDUsIHBsb3QuZmVydGlsaXR5IC0gZGVwbGV0ZUJhc2UgKiBmYXJtZXJQcmVzc3VyZSAqIGR0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGVjayBmYW1pbmUgLyBzb2lsIGRlcGxldGlvbiB3YXJuaW5nXG4gICAgY29uc3QgZGVwbGV0ZWRDb3VudCA9IGFjdGl2ZVBsb3RzLmZpbHRlcigocCkgPT4gcC5mZXJ0aWxpdHkgPCAzMCkubGVuZ3RoO1xuICAgIHMuZmFtaW5lV2FybmluZyA9IGRlcGxldGVkQ291bnQgPiAwO1xuICAgIGlmIChkZXBsZXRlZENvdW50ID4gMCAmJiB0aGlzLmZhbGxvd1dhcm5pbmdDb29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLmZhbGxvd1dhcm5pbmdDb29sZG93biA9IDE0O1xuICAgICAgdGhpcy5wdXNoQWxlcnQoXG4gICAgICAgICdTb2lsIEV4aGF1c3RlZCEgT3Zlci1wbGFudGVkIGZpZWxkcyB5aWVsZCBwb29ybHkuIFRhcCBjcmFja2VkIHBsb3RzIG9yIHByZXNzIFJvdGF0ZSBGYWxsb3cgdG8gcmVzdCBzb2lsLicsXG4gICAgICAgICd3YXJuJ1xuICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyA2LiBGb29kIGNvbnN1bXB0aW9uXG4gICAgY29uc3Qgd2VhdmVyV2FybXRoID0gcy51bmxvY2tzLndlYXZlcnMgPyAwLjg1IDogMS4wO1xuICAgIGNvbnN0IGNvbnN1bWVQZXJWaWxsYWdlciA9IHNlYXNvbiA9PT0gJ0RyeSBXaW50ZXInID8gMC43NiAqIHdlYXZlcldhcm10aCA6IDAuMzY7XG4gICAgY29uc3QgY29uc3VtcHRpb25SYXRlID0gcy5wb3B1bGF0aW9uICogY29uc3VtZVBlclZpbGxhZ2VyO1xuXG4gICAgY29uc3QgbmV0Rm9vZCA9IChmb3JhZ2VSYXRlICsgZmFybVJhdGUgKyBoZXJkUmF0ZSAtIGNvbnN1bXB0aW9uUmF0ZSkgKiBkdDtcbiAgICBzLmZvb2QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbihzLm1heEZvb2QsIHMuZm9vZCArIG5ldEZvb2QpKTtcbiAgICBzLndpbnRlck5lZWQgPSB0aGlzLmNvbXB1dGVXaW50ZXJOZWVkKHMucG9wdWxhdGlvbiwgcy51bmxvY2tzLndlYXZlcnMpO1xuXG4gICAgLy8gNy4gU3RhcnZhdGlvbiBoYW5kbGluZyB3aGVuIGZvb2QgaGl0cyAwXG4gICAgaWYgKHMuZm9vZCA8PSAwLjA1KSB7XG4gICAgICBzLnN0YXJ2YXRpb25UaW1lciArPSBkdDtcbiAgICAgIGlmIChzLnN0YXJ2YXRpb25UaW1lciA+PSA0LjIpIHtcbiAgICAgICAgcy5zdGFydmF0aW9uVGltZXIgPSAwO1xuICAgICAgICB0aGlzLmxvc2VWaWxsYWdlcigpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBzLnN0YXJ2YXRpb25UaW1lciA9IE1hdGgubWF4KDAsIHMuc3RhcnZhdGlvblRpbWVyIC0gZHQgKiAxLjUpO1xuICAgIH1cblxuICAgIC8vIFNjb3JlIHRpY2tzIHVwIHdpdGggcG9wdWxhdGlvbiwgc3VycGx1cywgYW5kIGFydGlzYW5zXG4gICAgY29uc3QgYXJ0aXNhbkJvbnVzID0gKHMudW5sb2Nrcy5wb3R0ZXJzID8gMS4yIDogMCkgKyAocy51bmxvY2tzLndlYXZlcnMgPyAxLjggOiAwKTtcbiAgICBzLnNjb3JlICs9IChzLnBvcHVsYXRpb24gKiAwLjEyICsgYXJ0aXNhbkJvbnVzKSAqIGR0O1xuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlU2Vhc29uKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IHByZXZTZWFzb24gPSBzLnNlYXNvbjtcbiAgICBzLnNlYXNvbkluZGV4ID0gKHMuc2Vhc29uSW5kZXggKyAxKSAlIDQ7XG4gICAgcy5zZWFzb24gPSBTRUFTT05TW3Muc2Vhc29uSW5kZXhdO1xuXG4gICAgLy8gRW5kIG9mIEF1dHVtbiBoYXJ2ZXN0IGJvbnVzXG4gICAgaWYgKHByZXZTZWFzb24gPT09ICdBdXR1bW4nICYmIHMucm9sZXMuZmFybWluZyA+IDApIHtcbiAgICAgIGNvbnN0IGFjdGl2ZVBsb3RzID0gcy5wbG90cy5maWx0ZXIoKHApID0+ICFwLmlzRmFsbG93KTtcbiAgICAgIGlmIChhY3RpdmVQbG90cy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IGF2Z0FjdGl2ZUZlcnQgPVxuICAgICAgICAgIGFjdGl2ZVBsb3RzLnJlZHVjZSgoYWNjLCBwKSA9PiBhY2MgKyBwLmZlcnRpbGl0eSwgMCkgLyBhY3RpdmVQbG90cy5sZW5ndGg7XG4gICAgICAgIGNvbnN0IHNpY2tsZU11bHQgPSBzLnVubG9ja3Muc2lja2xlcyA/IDEuMzUgOiAxLjA7XG4gICAgICAgIGNvbnN0IGlycmlnYXRlTXVsdCA9IHMudW5sb2Nrcy5pcnJpZ2F0aW9uID8gMS4zNSA6IDEuMDtcbiAgICAgICAgY29uc3QgaGFydmVzdEJvbnVzID0gTWF0aC5yb3VuZChcbiAgICAgICAgICBzLnJvbGVzLmZhcm1pbmcgKiAoYXZnQWN0aXZlRmVydCA8IDMwID8gMyA6IDguNSkgKiBzaWNrbGVNdWx0ICogaXJyaWdhdGVNdWx0XG4gICAgICAgICk7XG4gICAgICAgIHMuZm9vZCA9IE1hdGgubWluKHMubWF4Rm9vZCwgcy5mb29kICsgaGFydmVzdEJvbnVzKTtcbiAgICAgICAgcy5zY29yZSArPSBoYXJ2ZXN0Qm9udXMgKiAxLjU7XG4gICAgICAgIHRoaXMuZW1pdCgneWllbGRQb3B1cCcsIHtcbiAgICAgICAgICBzb3VyY2U6ICdmYXJtaW5nJyxcbiAgICAgICAgICBhbW91bnQ6IGhhcnZlc3RCb251cyxcbiAgICAgICAgICBsYWJlbDogYCske2hhcnZlc3RCb251c30gQXV0dW1uIEhhcnZlc3QhYCxcbiAgICAgICAgICBjb2xvcjogJyNmZmQ2NTknLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBFbnRlcmluZyBEcnkgV2ludGVyXG4gICAgaWYgKHMuc2Vhc29uID09PSAnRHJ5IFdpbnRlcicpIHtcbiAgICAgIHRoaXMud2ludGVyQWxlcnRGaXJlZFRoaXNZZWFyID0gdHJ1ZTtcbiAgICAgIGlmIChzLmZvb2QgPCBzLndpbnRlck5lZWQpIHtcbiAgICAgICAgdGhpcy5wdXNoQWxlcnQoXG4gICAgICAgICAgYERyeSBXaW50ZXIgYXJyaXZlcyEgU3RvcmVkIGdyYWluICgke01hdGguZmxvb3Iocy5mb29kKX0pIGlzIGJlbG93IHdpbnRlciBuZWVkICgke3Mud2ludGVyTmVlZH0pLiBBc3NpZ24gSGVyZGVycyB0byBzdXJ2aXZlIWAsXG4gICAgICAgICAgJ3dhcm4nXG4gICAgICAgICk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnB1c2hBbGVydChcbiAgICAgICAgICBgRHJ5IFdpbnRlciBiZWdpbnMuIEdyYW5hcmllcyBob2xkICR7TWF0aC5mbG9vcihzLmZvb2QpfSBncmFpbiBcdTIwMTQgZW5vdWdoIHRvIGtlZXAgZXZlcnkgdmlsbGFnZXIgZmVkLmAsXG4gICAgICAgICAgJ2luZm8nXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTmV3IFllYXIgb24gU3ByaW5nIVxuICAgIGlmIChzLnNlYXNvbkluZGV4ID09PSAwKSB7XG4gICAgICBzLnllYXIgKz0gMTtcbiAgICAgIHMuZGVjYWRlID0gTWF0aC5mbG9vcigocy55ZWFyIC0gMSkgLyAxMCkgKyAxO1xuICAgICAgdGhpcy53aW50ZXJBbGVydEZpcmVkVGhpc1llYXIgPSBmYWxzZTtcbiAgICAgIHMuc2NvcmUgKz0gNTAgKyBzLnBvcHVsYXRpb24gKiAxMDtcblxuICAgICAgLy8gUG9wdWxhdGlvbiBncm93dGggaWYgdmlsbGFnZSBzdXJ2aXZlZCB3aW50ZXIgd2l0aCBzdXJwbHVzXG4gICAgICBpZiAocy5mb29kID49IHMud2ludGVyTmVlZCAqIDAuNDUgJiYgcy5wb3B1bGF0aW9uIDwgcy5tYXhQb3B1bGF0aW9uKSB7XG4gICAgICAgIGNvbnN0IGdyb3d0aCA9IHMudW5sb2Nrcy5heGVzICYmIHMuZm9vZCA+PSBzLndpbnRlck5lZWQgPyAyIDogMTtcbiAgICAgICAgY29uc3QgYWRkZWQgPSBNYXRoLm1pbihncm93dGgsIHMubWF4UG9wdWxhdGlvbiAtIHMucG9wdWxhdGlvbik7XG4gICAgICAgIGlmIChhZGRlZCA+IDApIHtcbiAgICAgICAgICBzLnBvcHVsYXRpb24gKz0gYWRkZWQ7XG4gICAgICAgICAgcy5wZWFrUG9wdWxhdGlvbiA9IE1hdGgubWF4KHMucGVha1BvcHVsYXRpb24sIHMucG9wdWxhdGlvbik7XG4gICAgICAgICAgcy5odXRzQ291bnQgPSBNYXRoLm1pbig0LCAyICsgTWF0aC5mbG9vcigocy5wb3B1bGF0aW9uIC0gNikgLyAzKSk7XG4gICAgICAgICAgLy8gQXV0by1hc3NpZ24gbmV3IGFycml2YWwgdG8gZmFybWluZyBvciBmb3JhZ2luZyBzbyB0aGV5IGhlbHAgaW1tZWRpYXRlbHlcbiAgICAgICAgICBzLnJvbGVzLmZhcm1pbmcgKz0gYWRkZWQ7XG4gICAgICAgICAgdGhpcy5wdXNoQWxlcnQoXG4gICAgICAgICAgICBgU3ByaW5nIG9mIFllYXIgJHtzLnllYXJ9ISBXaW50ZXIgc3Vydml2ZWQgXHUyMDE0ICR7YWRkZWR9IG5ldyBjbGFuICR7YWRkZWQgPiAxID8gJ21lbWJlcnMnIDogJ21lbWJlcid9IGpvaW5lZCB0aGUgc2V0dGxlbWVudC5gLFxuICAgICAgICAgICAgJ3VubG9jaydcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnB1c2hBbGVydChgU3ByaW5nIG9mIFllYXIgJHtzLnllYXJ9IGRhd25zIG92ZXIgdGhlIHZhbGxleS4gVGltZSB0byBzb3cgdGhlIGZpZWxkcyFgLCAnaW5mbycpO1xuICAgICAgfVxuXG4gICAgICAvLyBEZWNhZGUgbWlsZXN0b25lXG4gICAgICBpZiAocy55ZWFyID09PSAxMCAmJiAhcy5kZWNhZGVNaWxlc3RvbmVTaG93bikge1xuICAgICAgICBzLmRlY2FkZU1pbGVzdG9uZVNob3duID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5lbWl0KCdtaWxlc3RvbmUnLCBzLnllYXIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc2Vhc29uQ2hhbmdlZCcsIHMuc2Vhc29uLCBzLnllYXIpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0UGVyaW9kaWNZaWVsZFBvcHVwcygpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBpZiAocy5zZWFzb24gPT09ICdEcnkgV2ludGVyJykge1xuICAgICAgY29uc3QgZHJhaW4gPSBNYXRoLnJvdW5kKHMucG9wdWxhdGlvbiAqIChzLnVubG9ja3Mud2VhdmVycyA/IDEuOCA6IDIuMSkpO1xuICAgICAgdGhpcy5lbWl0KCd5aWVsZFBvcHVwJywge1xuICAgICAgICBzb3VyY2U6ICd3aW50ZXInLFxuICAgICAgICBhbW91bnQ6IC1kcmFpbixcbiAgICAgICAgbGFiZWw6IGAtJHtkcmFpbn0gV2ludGVyIFJhdGlvbmAsXG4gICAgICAgIGNvbG9yOiAnI2E4ZDVmMCcsXG4gICAgICB9KTtcbiAgICAgIGlmIChzLnJvbGVzLmhlcmRpbmcgPiAwKSB7XG4gICAgICAgIGNvbnN0IGhlcmRBbXQgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHMucm9sZXMuaGVyZGluZyAqIDEuNCkpO1xuICAgICAgICB0aGlzLmVtaXQoJ3lpZWxkUG9wdXAnLCB7XG4gICAgICAgICAgc291cmNlOiAnaGVyZGluZycsXG4gICAgICAgICAgYW1vdW50OiBoZXJkQW10LFxuICAgICAgICAgIGxhYmVsOiBgKyR7aGVyZEFtdH0gSGVyZCBNaWxrYCxcbiAgICAgICAgICBjb2xvcjogJyNmNWU2YzQnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocy5yb2xlcy5mYXJtaW5nID4gMCAmJiBzLnBsb3RzLnNvbWUoKHApID0+ICFwLmlzRmFsbG93KSkge1xuICAgICAgY29uc3QgYW10ID0gTWF0aC5tYXgoMiwgTWF0aC5yb3VuZChzLnJvbGVzLmZhcm1pbmcgKiAocy5zZWFzb24gPT09ICdBdXR1bW4nID8gNC41IDogMi4yKSkpO1xuICAgICAgdGhpcy5lbWl0KCd5aWVsZFBvcHVwJywge1xuICAgICAgICBzb3VyY2U6ICdmYXJtaW5nJyxcbiAgICAgICAgYW1vdW50OiBhbXQsXG4gICAgICAgIGxhYmVsOiBgKyR7YW10fSBHcmFpbmAsXG4gICAgICAgIGNvbG9yOiAnI2ZmZGI2ZScsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKHMucm9sZXMuZm9yYWdpbmcgPiAwKSB7XG4gICAgICBjb25zdCBhbXQgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHMucm9sZXMuZm9yYWdpbmcgKiAxLjYpKTtcbiAgICAgIHRoaXMuZW1pdCgneWllbGRQb3B1cCcsIHtcbiAgICAgICAgc291cmNlOiAnZm9yYWdpbmcnLFxuICAgICAgICBhbW91bnQ6IGFtdCxcbiAgICAgICAgbGFiZWw6IGArJHthbXR9IEJlcnJpZXNgLFxuICAgICAgICBjb2xvcjogJyNhOWUzOGEnLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmIChzLnJvbGVzLmhlcmRpbmcgPiAwKSB7XG4gICAgICBjb25zdCBhbXQgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHMucm9sZXMuaGVyZGluZyAqIDEuOCkpO1xuICAgICAgdGhpcy5lbWl0KCd5aWVsZFBvcHVwJywge1xuICAgICAgICBzb3VyY2U6ICdoZXJkaW5nJyxcbiAgICAgICAgYW1vdW50OiBhbXQsXG4gICAgICAgIGxhYmVsOiBgKyR7YW10fSBGbG9ja2AsXG4gICAgICAgIGNvbG9yOiAnI2Y3ZWFkMicsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNoZWNrVW5sb2NrcygpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcblxuICAgIC8vIDEuIFBvdHRlcnM6IHVubG9jayBhdXRvbWF0aWNhbGx5IHdoZW4gc3RvcmVkIGdyYWluIHN1cnBsdXMgZXhjZWVkcyB3aW50ZXIgY29uc3VtcHRpb25cbiAgICBpZiAoIXMudW5sb2Nrcy5wb3R0ZXJzICYmIHMuZm9vZCA+PSBzLndpbnRlck5lZWQgKiAxLjEyKSB7XG4gICAgICBzLnVubG9ja3MucG90dGVycyA9IHRydWU7XG4gICAgICBzLm1heEZvb2QgKz0gMTIwO1xuICAgICAgcy5zY29yZSArPSAxMjA7XG4gICAgICB0aGlzLmVtaXQoXG4gICAgICAgICd1bmxvY2snLFxuICAgICAgICAncG90dGVycycsXG4gICAgICAgICdQb3R0ZXJzIFVubG9ja2VkIScsXG4gICAgICAgICdHcmFpbiBzdXJwbHVzIGV4Y2VlZHMgd2ludGVyIG5lZWQgXHUyMDE0IGNsYXkgc3RvcmFnZSBqYXJzIGFkZCArMTIwIEdyYW5hcnkgY2FwYWNpdHkuJ1xuICAgICAgKTtcbiAgICAgIHRoaXMucHVzaEFsZXJ0KCdQb3R0ZXJzIFVubG9ja2VkISBDbGF5IGphcnMgZXhwYW5kIEdyYW5hcnkgY2FwYWNpdHkgYnkgKzEyMC4nLCAndW5sb2NrJyk7XG4gICAgfVxuXG4gICAgLy8gMi4gV2VhdmVyczogdW5sb2NrIGF1dG9tYXRpY2FsbHkgb25jZSBQb3R0ZXJzIGV4aXN0IGFuZCBzdXJwbHVzIGlzIHN0cm9uZ1xuICAgIGlmICghcy51bmxvY2tzLndlYXZlcnMgJiYgcy51bmxvY2tzLnBvdHRlcnMgJiYgcy5mb29kID49IHMud2ludGVyTmVlZCAqIDEuNDIpIHtcbiAgICAgIHMudW5sb2Nrcy53ZWF2ZXJzID0gdHJ1ZTtcbiAgICAgIHMuc2NvcmUgKz0gMTYwO1xuICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAndW5sb2NrJyxcbiAgICAgICAgJ3dlYXZlcnMnLFxuICAgICAgICAnV2VhdmVycyBVbmxvY2tlZCEnLFxuICAgICAgICAnQWJ1bmRhbnQgc3VycGx1cyBzdXBwb3J0cyB0ZXh0aWxlIGxvb21zIFx1MjAxNCB3YXJtIHdvdmVuIGNsb2FrcyBjdXQgV2ludGVyIGZvb2QgbmVlZCBieSAxNSUuJ1xuICAgICAgKTtcbiAgICAgIHRoaXMucHVzaEFsZXJ0KCdXZWF2ZXJzIFVubG9ja2VkISBXb3ZlbiB3b29sIHJlZHVjZXMgV2ludGVyIGZvb2QgY29uc3VtcHRpb24gYnkgMTUlLicsICd1bmxvY2snKTtcbiAgICB9XG5cbiAgICAvLyAzLiBBZHZhbmNlZCBUb29scyBmcm9tIGFjY3VtdWxhdGVkIGNvbW11bml0eSBsYWJvciB0aW1lXG4gICAgaWYgKCFzLnVubG9ja3Muc2lja2xlcyAmJiBzLmxhYm9yVGltZSA+PSBUT09MX1RIUkVTSE9MRFMuc2lja2xlcykge1xuICAgICAgcy51bmxvY2tzLnNpY2tsZXMgPSB0cnVlO1xuICAgICAgcy5zY29yZSArPSAxMDA7XG4gICAgICB0aGlzLmVtaXQoJ3VubG9jaycsICdzaWNrbGVzJywgJ1N0b25lIFNpY2tsZXMgQ3JhZnRlZCEnLCAnRmxpbnQtYmxhZGVkIHNpY2tsZXMgYm9vc3QgRmFybWluZyBncmFpbiB5aWVsZCBieSArMzUlLicpO1xuICAgICAgdGhpcy5wdXNoQWxlcnQoJ1N0b25lIFNpY2tsZXMgVW5sb2NrZWQhIEZhcm1pbmcgZ3JhaW4gaGFydmVzdCArMzUlLicsICd1bmxvY2snKTtcbiAgICB9XG5cbiAgICBpZiAoIXMudW5sb2Nrcy5heGVzICYmIHMubGFib3JUaW1lID49IFRPT0xfVEhSRVNIT0xEUy5heGVzKSB7XG4gICAgICBzLnVubG9ja3MuYXhlcyA9IHRydWU7XG4gICAgICBzLnNjb3JlICs9IDE0MDtcbiAgICAgIHRoaXMuZW1pdCgndW5sb2NrJywgJ2F4ZXMnLCAnUG9saXNoZWQgU3RvbmUgQXhlcyEnLCAnR3JvdW5kIHN0b25lIGF4ZXMgYm9vc3QgRm9yYWdpbmcgJiBIZXJkaW5nIGJ5ICszMCUgYW5kIGV4cGFuZCBodXRzLicpO1xuICAgICAgdGhpcy5wdXNoQWxlcnQoJ1BvbGlzaGVkIFN0b25lIEF4ZXMgVW5sb2NrZWQhIEZvcmFnaW5nICYgSGVyZGluZyArMzAlLicsICd1bmxvY2snKTtcbiAgICB9XG5cbiAgICBpZiAoIXMudW5sb2Nrcy5pcnJpZ2F0aW9uICYmIHMubGFib3JUaW1lID49IFRPT0xfVEhSRVNIT0xEUy5pcnJpZ2F0aW9uKSB7XG4gICAgICBzLnVubG9ja3MuaXJyaWdhdGlvbiA9IHRydWU7XG4gICAgICBzLnNjb3JlICs9IDIwMDtcbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ3VubG9jaycsXG4gICAgICAgICdpcnJpZ2F0aW9uJyxcbiAgICAgICAgJ0lycmlnYXRpb24gQ2hhbm5lbHMhJyxcbiAgICAgICAgJ1JpdmVyIGNoYW5uZWxzIGJvb3N0IEZhcm1pbmcgKzM1JSBhbmQgc2xvdyBzb2lsIGZlcnRpbGl0eSBkZXBsZXRpb24gYnkgNDAlLidcbiAgICAgICk7XG4gICAgICB0aGlzLnB1c2hBbGVydCgnSXJyaWdhdGlvbiBDaGFubmVscyBVbmxvY2tlZCEgRmFybWluZyArMzUlICYgc29pbCBsYXN0cyA0MCUgbG9uZ2VyLicsICd1bmxvY2snKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgbmV4dCB0b29sIHRhcmdldFxuICAgIGlmICghcy51bmxvY2tzLnNpY2tsZXMpIHtcbiAgICAgIHMubmV4dFRvb2xUaHJlc2hvbGQgPSBUT09MX1RIUkVTSE9MRFMuc2lja2xlcztcbiAgICAgIHMubmV4dFRvb2xOYW1lID0gJ1N0b25lIFNpY2tsZXMnO1xuICAgIH0gZWxzZSBpZiAoIXMudW5sb2Nrcy5heGVzKSB7XG4gICAgICBzLm5leHRUb29sVGhyZXNob2xkID0gVE9PTF9USFJFU0hPTERTLmF4ZXM7XG4gICAgICBzLm5leHRUb29sTmFtZSA9ICdQb2xpc2hlZCBBeGVzJztcbiAgICB9IGVsc2UgaWYgKCFzLnVubG9ja3MuaXJyaWdhdGlvbikge1xuICAgICAgcy5uZXh0VG9vbFRocmVzaG9sZCA9IFRPT0xfVEhSRVNIT0xEUy5pcnJpZ2F0aW9uO1xuICAgICAgcy5uZXh0VG9vbE5hbWUgPSAnSXJyaWdhdGlvbic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHMubmV4dFRvb2xUaHJlc2hvbGQgPSBudWxsO1xuICAgICAgcy5uZXh0VG9vbE5hbWUgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbG9zZVZpbGxhZ2VyKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIHMucG9wdWxhdGlvbiA9IE1hdGgubWF4KDAsIHMucG9wdWxhdGlvbiAtIDEpO1xuICAgIC8vIFJlbW92ZSAxIHdvcmtlciBmcm9tIHRoZSBsYXJnZXN0IGFzc2lnbmVkIHJvbGUgaWYgYXNzaWduZWQgPiBwb3B1bGF0aW9uXG4gICAgd2hpbGUgKHRoaXMuZ2V0QXNzaWduZWRDb3VudCgpID4gcy5wb3B1bGF0aW9uKSB7XG4gICAgICBjb25zdCByb2xlczogUm9sZVtdID0gWyd0b29sbWFraW5nJywgJ2Zhcm1pbmcnLCAnZm9yYWdpbmcnLCAnaGVyZGluZyddO1xuICAgICAgcm9sZXMuc29ydCgoYSwgYikgPT4gcy5yb2xlc1tiXSAtIHMucm9sZXNbYV0pO1xuICAgICAgaWYgKHMucm9sZXNbcm9sZXNbMF1dID4gMCkge1xuICAgICAgICBzLnJvbGVzW3JvbGVzWzBdXSAtPSAxO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHMucG9wdWxhdGlvbiA8PSAwKSB7XG4gICAgICBzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLmVtaXQoJ2dhbWVvdmVyJywgcyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5wdXNoQWxlcnQoXG4gICAgICBgU3RhcnZhdGlvbiEgQSB2aWxsYWdlciBwZXJpc2hlZCBkdXJpbmcgJHtzLnNlYXNvbn0uIFJlYXNzaWduIGNsYW4gdG8gSGVyZGluZyBvciBGb3JhZ2luZyFgLFxuICAgICAgJ3dhcm4nXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGxvdFZpc3VhbHMoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgZm9yIChjb25zdCBwIG9mIHMucGxvdHMpIHtcbiAgICAgIGlmIChwLmlzRmFsbG93KSB7XG4gICAgICAgIHAudmlzdWFsRnJhbWUgPSAwOyAvLyBkYXJrIHRpbGxlZCByZXN0aW5nIGxvYW1cbiAgICAgIH0gZWxzZSBpZiAocC5mZXJ0aWxpdHkgPCAzMCkge1xuICAgICAgICBwLnZpc3VhbEZyYW1lID0gMzsgLy8gcGFyY2hlZCBjcmFja2VkIGRlcGxldGVkIHNvaWxcbiAgICAgIH0gZWxzZSBpZiAocy5zZWFzb24gPT09ICdBdXR1bW4nIHx8IChzLnNlYXNvbiA9PT0gJ1N1bW1lcicgJiYgcy5zZWFzb25Qcm9ncmVzcyA+IDAuNTUpKSB7XG4gICAgICAgIHAudmlzdWFsRnJhbWUgPSAyOyAvLyBnb2xkZW4gcmlwZSB3aGVhdFxuICAgICAgfSBlbHNlIGlmIChzLnNlYXNvbiA9PT0gJ0RyeSBXaW50ZXInKSB7XG4gICAgICAgIHAudmlzdWFsRnJhbWUgPSAwOyAvLyBkb3JtYW50IHdpbnRlciBlYXJ0aFxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcC52aXN1YWxGcmFtZSA9IDE7IC8vIHNwcm91dGluZyBncmVlbiB3aGVhdFxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZVdpbnRlck5lZWQocG9wOiBudW1iZXIsIGhhc1dlYXZlcnM6IGJvb2xlYW4pOiBudW1iZXIge1xuICAgIGNvbnN0IHBlclBvcCA9IGhhc1dlYXZlcnMgPyAxMC4yIDogMTI7XG4gICAgcmV0dXJuIE1hdGguY2VpbChwb3AgKiBwZXJQb3ApO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlQXZnU29pbChwbG90czogRmFybVBsb3RTdGF0ZVtdKTogbnVtYmVyIHtcbiAgICBjb25zdCBzdW0gPSBwbG90cy5yZWR1Y2UoKGFjYywgcCkgPT4gYWNjICsgcC5mZXJ0aWxpdHksIDApO1xuICAgIHJldHVybiBNYXRoLnJvdW5kKHN1bSAvIHBsb3RzLmxlbmd0aCk7XG4gIH1cblxuICBwcml2YXRlIHB1c2hBbGVydCh0ZXh0OiBzdHJpbmcsIGtpbmQ6IEFsZXJ0TWVzc2FnZVsna2luZCddKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdhbGVydCcsIHsgaWQ6IHRoaXMuYWxlcnRTZXErKywgdGV4dCwga2luZCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRXaW50ZXJBbGVydEZpcmVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLndpbnRlckFsZXJ0RmlyZWRUaGlzWWVhcjtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxNQUNUO0FBU0EsZUFBUyxXQUFXLFNBQVMsS0FBSztBQUNoQyxZQUFJLEVBQUUsUUFBUSxpQkFBaUIsRUFBRyxTQUFRLFVBQVUsSUFBSSxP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QUFFO0FBQ1gsdUJBQWE7QUFBQSxRQUNmO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksVUFBVSxJQUFJO0FBQUEsTUFDcEI7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFVBQVUsS0FBSztBQUFBLE1BQ3JCO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxNQUNBLFVBQVU7QUFDUixZQUFJLGFBQWE7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsV0FBVyxNQUFZLE9BQWU7QUFDcEMsWUFBSSxXQUFXLE1BQU0sS0FBSztBQUFBLE1BQzVCO0FBQUEsTUFDQSxpQkFBaUIsUUFBZ0I7QUFDL0IsWUFBSSxpQkFBaUIsTUFBTTtBQUFBLE1BQzdCO0FBQUEsTUFDQSxlQUFlO0FBQ2IsWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
