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

  // ../tmp/pf-build-phaser-shim-2GVHXr/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-2GVHXr/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var ATLAS_W = 1200;
  var ATLAS_H = 760;
  var ICON_KEY_BY_KIND = {
    mine_copper: "icon_mine_copper",
    rubber: "icon_rubber",
    palm_oil: "icon_palm_oil",
    port: "icon_port",
    city: "icon_city",
    fort: "icon_fort"
  };
  var RESOURCE_COLORS = {
    rubber: 5206070,
    copper: 11754798,
    palm_oil: 13208356,
    none: 2385506
  };
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    backdrop;
    oceanGfx;
    terrainGfx;
    indigenousGfx;
    colonialGfx;
    railGfx;
    flowGfx;
    compass;
    mapLabels = [];
    indigenousLabels = [];
    colonialLabels = [];
    nodeVisuals = /* @__PURE__ */ new Map();
    flowPhase = 0;
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    dragMoved = false;
    baseZoom = 1;
    userZoomFactor = 1;
    onStateChangedBound = () => this.refreshVisuals();
    onScenarioChangedBound = () => this.rebuildScenarioLayers();
    onResizeBound = () => this.applyCameraLayout();
    constructor() {
      super({ key: "MapScene" });
    }
    bindSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("parchment_atlas", "assets/backgrounds/parchment_atlas.png");
      this.load.image("icon_mine_copper", "assets/sprites/icon_mine_copper.png");
      this.load.image("icon_rubber", "assets/sprites/icon_rubber.png");
      this.load.image("icon_palm_oil", "assets/sprites/icon_palm_oil.png");
      this.load.image("icon_port", "assets/sprites/icon_port.png");
      this.load.image("icon_city", "assets/sprites/icon_city.png");
      this.load.image("icon_fort", "assets/sprites/icon_fort.png");
      this.load.image("compass_rose", "assets/sprites/compass_rose.png");
    }
    create() {
      this.flowPhase = 0;
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      this.userZoomFactor = 1;
      this.nodeVisuals.clear();
      this.mapLabels = [];
      this.indigenousLabels = [];
      this.colonialLabels = [];
      this.backdrop = this.add.tileSprite(ATLAS_W / 2, ATLAS_H / 2, 3200, 2200, "parchment_atlas");
      this.backdrop.setDepth(0);
      this.oceanGfx = this.add.graphics().setDepth(2);
      this.terrainGfx = this.add.graphics().setDepth(4);
      this.indigenousGfx = this.add.graphics().setDepth(6);
      this.colonialGfx = this.add.graphics().setDepth(8);
      this.railGfx = this.add.graphics().setDepth(10);
      this.flowGfx = this.add.graphics().setDepth(12);
      this.compass = this.add.image(118, ATLAS_H - 110, "compass_rose");
      this.compass.setScale(0.46);
      this.compass.setAlpha(0.84);
      this.compass.setDepth(14);
      this.setupCameraControls();
      this.rebuildScenarioLayers();
      this.applyCameraLayout();
      if (this.sim) {
        this.sim.on("stateChanged", this.onStateChangedBound);
        this.sim.on("scenarioChanged", this.onScenarioChangedBound);
      }
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.sim) {
          this.sim.off("stateChanged", this.onStateChangedBound);
          this.sim.off("scenarioChanged", this.onScenarioChangedBound);
        }
        this.scale.off("resize", this.onResizeBound);
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.flowPhase = (this.flowPhase + dt * 0.42) % 1;
      this.drawAnimatedFlows();
      this.updateNodePulse();
    }
    zoomBy(factor) {
      this.userZoomFactor = import_phaser.default.Math.Clamp(this.userZoomFactor * factor, 0.75, 2.1);
      this.cameras.main.setZoom(this.baseZoom * this.userZoomFactor);
    }
    resetView() {
      this.userZoomFactor = 1;
      this.applyCameraLayout();
    }
    setupCameraControls() {
      const cam = this.cameras.main;
      cam.setBounds(-300, -200, ATLAS_W + 600, ATLAS_H + 400);
      this.input.on("pointerdown", (pointer) => {
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartX = cam.scrollX;
        this.camStartY = cam.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 7) {
          this.dragMoved = true;
        }
        if (this.dragMoved) {
          cam.scrollX = this.camStartX - dx / cam.zoom;
          cam.scrollY = this.camStartY - dy / cam.zoom;
        }
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      this.input.on("wheel", (_pointer, _gos, _dx, dy) => {
        const factor = dy > 0 ? 0.92 : 1.09;
        this.zoomBy(factor);
      });
    }
    applyCameraLayout() {
      if (!this.cameras || !this.cameras.main) return;
      const w = this.scale.width;
      const h = this.scale.height;
      const usableW = w > 900 ? Math.max(460, w - 440) : Math.max(320, w - 120);
      const usableH = Math.max(260, h - 115);
      this.baseZoom = Math.min(usableW / ATLAS_W, usableH / ATLAS_H) * 1.04;
      this.baseZoom = import_phaser.default.Math.Clamp(this.baseZoom, 0.36, 1.35);
      const cam = this.cameras.main;
      cam.setZoom(this.baseZoom * this.userZoomFactor);
      const offsetX = w > 900 ? 45 : 0;
      cam.centerOn(ATLAS_W / 2 + offsetX, ATLAS_H / 2 + 8);
    }
    clearDynamicLabels() {
      for (const t of this.mapLabels) t.destroy();
      for (const t of this.indigenousLabels) t.destroy();
      for (const t of this.colonialLabels) t.destroy();
      this.mapLabels = [];
      this.indigenousLabels = [];
      this.colonialLabels = [];
      for (const nv of this.nodeVisuals.values()) {
        nv.container.destroy();
      }
      this.nodeVisuals.clear();
    }
    rebuildScenarioLayers() {
      if (!this.sim) return;
      this.clearDynamicLabels();
      const sc = this.sim.scenario;
      this.drawBaseGeography(sc);
      this.buildNodeSprites(this.sim.state);
      this.refreshVisuals();
    }
    drawBaseGeography(sc) {
      this.oceanGfx.clear();
      this.terrainGfx.clear();
      this.oceanGfx.fillStyle(12175300, 0.44);
      this.oceanGfx.fillRect(-300, -200, ATLAS_W + 600, ATLAS_H + 400);
      for (const feat of sc.topography) {
        if (feat.kind === "landmass") {
          const pts = feat.points.map(([x, y]) => new import_phaser.default.Math.Vector2(x, y));
          this.oceanGfx.lineStyle(14, 9348002, 0.32);
          this.strokePolygon(this.oceanGfx, pts);
          this.oceanGfx.lineStyle(6, 7243142, 0.35);
          this.strokePolygon(this.oceanGfx, pts);
          this.oceanGfx.fillStyle(15392710, 0.94);
          this.oceanGfx.fillPoints(pts, true);
          this.oceanGfx.lineStyle(2.5, 5390382, 0.85);
          this.strokePolygon(this.oceanGfx, pts);
        }
      }
      for (const feat of sc.topography) {
        const pts = feat.points.map(([x, y]) => new import_phaser.default.Math.Vector2(x, y));
        if (feat.kind === "jungle") {
          this.terrainGfx.fillStyle(7242837, 0.24);
          this.terrainGfx.fillPoints(pts, true);
          this.terrainGfx.lineStyle(1.5, 5202745, 0.4);
          this.strokePolygon(this.terrainGfx, pts);
          this.drawCanopyHatch(feat.points);
        } else if (feat.kind === "mountain") {
          this.terrainGfx.fillStyle(10125923, 0.25);
          this.terrainGfx.fillPoints(pts, true);
          this.drawMountainPeaks(feat.points);
        } else if (feat.kind === "lake") {
          this.terrainGfx.fillStyle(8955304, 0.65);
          this.terrainGfx.fillPoints(pts, true);
          this.terrainGfx.lineStyle(1.5, 4940902, 0.7);
          this.strokePolygon(this.terrainGfx, pts);
        } else if (feat.kind === "river") {
          this.terrainGfx.lineStyle(5, 7312538, 0.72);
          this.terrainGfx.beginPath();
          feat.points.forEach(([x, y], idx) => {
            if (idx === 0) this.terrainGfx.moveTo(x, y);
            else this.terrainGfx.lineTo(x, y);
          });
          this.terrainGfx.strokePath();
          this.terrainGfx.lineStyle(1.8, 12112340, 0.55);
          this.terrainGfx.beginPath();
          feat.points.forEach(([x, y], idx) => {
            if (idx === 0) this.terrainGfx.moveTo(x, y);
            else this.terrainGfx.lineTo(x, y);
          });
          this.terrainGfx.strokePath();
        }
        if (feat.label && feat.points.length > 0) {
          const cx = feat.points.reduce((s, p) => s + p[0], 0) / feat.points.length;
          const cy = feat.points.reduce((s, p) => s + p[1], 0) / feat.points.length;
          const lbl = this.add.text(cx, cy, feat.label.toUpperCase(), {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "12px",
            fontStyle: "italic",
            color: "#5a4a38",
            letterSpacing: 2
          });
          lbl.setOrigin(0.5);
          lbl.setAlpha(0.75);
          lbl.setDepth(5);
          this.mapLabels.push(lbl);
        }
      }
      this.oceanGfx.lineStyle(3, 7230777, 0.65);
      this.oceanGfx.strokeRect(26, 26, ATLAS_W - 52, ATLAS_H - 52);
      this.oceanGfx.lineStyle(1, 7230777, 0.45);
      this.oceanGfx.strokeRect(34, 34, ATLAS_W - 68, ATLAS_H - 68);
    }
    drawMountainPeaks(points) {
      const minX = Math.min(...points.map((p) => p[0]));
      const maxX = Math.max(...points.map((p) => p[0]));
      const minY = Math.min(...points.map((p) => p[1]));
      const maxY = Math.max(...points.map((p) => p[1]));
      this.terrainGfx.lineStyle(1.6, 6047282, 0.6);
      for (let y = minY + 26; y < maxY - 18; y += 34) {
        for (let x = minX + 26; x < maxX - 24; x += 42) {
          const jitterX = (x * 13 + y * 7) % 15 - 7;
          const px = x + jitterX;
          this.terrainGfx.beginPath();
          this.terrainGfx.moveTo(px - 13, y + 8);
          this.terrainGfx.lineTo(px, y - 9);
          this.terrainGfx.lineTo(px + 13, y + 8);
          this.terrainGfx.strokePath();
          this.terrainGfx.lineStyle(1, 6047282, 0.35);
          this.terrainGfx.lineBetween(px, y - 9, px + 5, y + 7);
          this.terrainGfx.lineStyle(1.6, 6047282, 0.6);
        }
      }
    }
    drawCanopyHatch(points) {
      const minX = Math.min(...points.map((p) => p[0]));
      const maxX = Math.max(...points.map((p) => p[0]));
      const minY = Math.min(...points.map((p) => p[1]));
      const maxY = Math.max(...points.map((p) => p[1]));
      this.terrainGfx.lineStyle(1.2, 4545587, 0.42);
      for (let y = minY + 22; y < maxY - 18; y += 30) {
        for (let x = minX + 24; x < maxX - 20; x += 36) {
          const ox = (x * 11 + y * 5) % 14 - 7;
          this.terrainGfx.strokeCircle(x + ox, y, 6);
        }
      }
    }
    strokePolygon(gfx, pts) {
      if (pts.length < 2) return;
      gfx.beginPath();
      gfx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        gfx.lineTo(pts[i].x, pts[i].y);
      }
      gfx.closePath();
      gfx.strokePath();
    }
    buildNodeSprites(state) {
      for (const node of state.nodes) {
        const container = this.add.container(node.x, node.y);
        container.setDepth(16);
        const ring = this.add.graphics();
        const sprite = this.add.image(0, 0, ICON_KEY_BY_KIND[node.kind]);
        sprite.setScale(0.24);
        sprite.setInteractive({ useHandCursor: true });
        sprite.on("pointerup", () => {
          if (this.dragMoved) return;
          this.sim.selectNode(node.id);
        });
        const labelText = this.add.text(0, 38, node.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#271e15"
        });
        labelText.setOrigin(0.5, 0.5);
        const padX = 7;
        const bw = labelText.width + padX * 2;
        const bh = 19;
        const labelBg = this.add.graphics();
        labelBg.fillStyle(16183262, 0.9);
        labelBg.fillRoundedRect(-bw / 2, 38 - bh / 2, bw, bh, 3);
        labelBg.lineStyle(1, 9203784, 0.7);
        labelBg.strokeRoundedRect(-bw / 2, 38 - bh / 2, bw, bh, 3);
        container.add([ring, sprite, labelBg, labelText]);
        this.nodeVisuals.set(node.id, {
          id: node.id,
          container,
          sprite,
          ring,
          labelBg,
          labelText
        });
      }
    }
    refreshVisuals() {
      if (!this.sim || !this.indigenousGfx) return;
      const state = this.sim.state;
      const sc = this.sim.scenario;
      this.terrainGfx.setVisible(state.layers.terrain);
      for (const lbl of this.mapLabels) lbl.setVisible(state.layers.terrain);
      this.indigenousGfx.clear();
      for (const t of this.indigenousLabels) t.destroy();
      this.indigenousLabels = [];
      if (state.layers.indigenous) {
        for (const reg of sc.indigenousRegions) {
          const pts = reg.points.map(([x, y]) => new import_phaser.default.Math.Vector2(x, y));
          this.indigenousGfx.fillStyle(reg.color, 0.16);
          this.indigenousGfx.fillPoints(pts, true);
          this.drawDashedPolyline(this.indigenousGfx, reg.points, true, reg.color, 2.5, 0.78, 10, 7);
          const lbl = this.add.text(reg.labelX, reg.labelY, reg.name, {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "14px",
            fontStyle: "bold italic",
            color: "#4c3825"
          });
          lbl.setOrigin(0.5);
          lbl.setAlpha(0.75);
          lbl.setDepth(7);
          this.indigenousLabels.push(lbl);
        }
      }
      this.colonialGfx.clear();
      for (const t of this.colonialLabels) t.destroy();
      this.colonialLabels = [];
      if (state.layers.colonial) {
        for (const line of state.colonialBorders) {
          const strokeColor = line.treatyLocked ? 2385506 : line.color;
          this.colonialGfx.lineStyle(3.2, strokeColor, 0.88);
          this.colonialGfx.beginPath();
          line.points.forEach(([x, y], idx) => {
            if (idx === 0) this.colonialGfx.moveTo(x, y);
            else this.colonialGfx.lineTo(x, y);
          });
          this.colonialGfx.strokePath();
          for (let i = 0; i < line.points.length - 1; i++) {
            const [x1, y1] = line.points[i];
            const [x2, y2] = line.points[i + 1];
            const dist = Math.hypot(x2 - x1, y2 - y1);
            const steps = Math.max(2, Math.floor(dist / 26));
            const nx = -(y2 - y1) / dist;
            const ny = (x2 - x1) / dist;
            this.colonialGfx.lineStyle(1.6, strokeColor, 0.75);
            for (let s = 1; s < steps; s++) {
              const t = s / steps;
              const px = x1 + (x2 - x1) * t;
              const py = y1 + (y2 - y1) * t;
              this.colonialGfx.lineBetween(px - nx * 5, py - ny * 5, px + nx * 5, py + ny * 5);
            }
          }
          const mid = line.points[Math.floor(line.points.length / 2)];
          const tag = line.treatyLocked ? `${line.label} [TREATY]` : line.label;
          const lbl = this.add.text(mid[0], mid[1] - 14, tag.toUpperCase(), {
            fontFamily: "SpaceMono, monospace",
            fontSize: "10.5px",
            color: line.treatyLocked ? "#194c49" : "#781f1a",
            backgroundColor: "rgba(246, 239, 222, 0.84)",
            padding: { x: 4, y: 2 }
          });
          lbl.setOrigin(0.5);
          lbl.setDepth(9);
          this.colonialLabels.push(lbl);
        }
      }
      this.drawCorridors(state);
      this.drawNodeRings(state);
      this.drawAnimatedFlows();
    }
    drawCorridors(state) {
      this.railGfx.clear();
      for (const edge of state.edges) {
        const a = this.sim.getNode(edge.from);
        const b = this.sim.getNode(edge.to);
        if (!a || !b) continue;
        const isAdjacentToSelected = state.selectedNodeId === edge.from || state.selectedNodeId === edge.to;
        if (edge.network === "none") {
          const alpha = state.buildMode !== "inspect" && isAdjacentToSelected ? 0.78 : 0.28;
          const color = state.buildMode === "extractive" && isAdjacentToSelected ? 10366760 : state.buildMode === "local" && isAdjacentToSelected ? 2385506 : 7034432;
          this.drawDashedPolyline(
            this.railGfx,
            [[a.x, a.y], [b.x, b.y]],
            false,
            color,
            state.buildMode !== "inspect" && isAdjacentToSelected ? 3 : 1.6,
            alpha,
            7,
            7
          );
        } else if (edge.network === "extractive") {
          this.drawRailTrack(a.x, a.y, b.x, b.y, 9381664, true);
        } else {
          this.railGfx.lineStyle(9, 2385506, 0.16);
          this.railGfx.lineBetween(a.x, a.y, b.x, b.y);
          this.drawRailTrack(a.x, a.y, b.x, b.y, 2059110, false);
        }
      }
    }
    drawRailTrack(x1, y1, x2, y2, color, sleepers) {
      const dist = Math.hypot(x2 - x1, y2 - y1);
      if (dist < 1) return;
      const nx = -(y2 - y1) / dist;
      const ny = (x2 - x1) / dist;
      this.railGfx.lineStyle(2.4, color, 0.94);
      this.railGfx.lineBetween(x1 + nx * 2.5, y1 + ny * 2.5, x2 + nx * 2.5, y2 + ny * 2.5);
      this.railGfx.lineBetween(x1 - nx * 2.5, y1 - ny * 2.5, x2 - nx * 2.5, y2 - ny * 2.5);
      if (sleepers) {
        const steps = Math.max(3, Math.floor(dist / 12));
        this.railGfx.lineStyle(1.6, 3876381, 0.72);
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const px = x1 + (x2 - x1) * t;
          const py = y1 + (y2 - y1) * t;
          this.railGfx.lineBetween(px - nx * 5.2, py - ny * 5.2, px + nx * 5.2, py + ny * 5.2);
        }
      }
    }
    drawAnimatedFlows() {
      if (!this.flowGfx || !this.sim) return;
      this.flowGfx.clear();
      const state = this.sim.state;
      if (!state.layers.flows) return;
      const portConnected = this.sim.computePortConnectedNodes();
      for (const edge of state.edges) {
        if (edge.network === "none") continue;
        const a = this.sim.getNode(edge.from);
        const b = this.sim.getNode(edge.to);
        if (!a || !b) continue;
        const blocked = a.unrestStrike || b.unrestStrike;
        if (blocked) continue;
        let start = a;
        let end = b;
        if (a.kind === "port" && b.kind !== "port") {
          start = b;
          end = a;
        }
        const activeExport = edge.network === "extractive" && (portConnected.has(a.id) || portConnected.has(b.id));
        const color = edge.network === "local" ? 13933365 : activeExport ? RESOURCE_COLORS[edge.flowResource] : 10366760;
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const angle = Math.atan2(dy, dx);
        const count = 3;
        for (let i = 0; i < count; i++) {
          const t = (this.flowPhase + i / count) % 1;
          const px = start.x + dx * t;
          const py = start.y + dy * t;
          this.drawChevron(px, py, angle, color);
        }
      }
    }
    drawChevron(x, y, angle, color) {
      const size = 7;
      const tipX = x + Math.cos(angle) * size;
      const tipY = y + Math.sin(angle) * size;
      const leftX = x + Math.cos(angle + 2.45) * size;
      const leftY = y + Math.sin(angle + 2.45) * size;
      const rightX = x + Math.cos(angle - 2.45) * size;
      const rightY = y + Math.sin(angle - 2.45) * size;
      this.flowGfx.fillStyle(color, 0.95);
      this.flowGfx.fillTriangle(tipX, tipY, leftX, leftY, rightX, rightY);
      this.flowGfx.lineStyle(1, 16644334, 0.85);
      this.flowGfx.strokeTriangle(tipX, tipY, leftX, leftY, rightX, rightY);
    }
    drawNodeRings(state) {
      for (const node of state.nodes) {
        const nv = this.nodeVisuals.get(node.id);
        if (!nv) continue;
        const g = nv.ring;
        g.clear();
        const isSelected = state.selectedNodeId === node.id;
        const isPending = state.pendingFromNodeId === node.id && state.buildMode !== "inspect";
        if (isSelected || isPending) {
          g.lineStyle(3.5, isPending ? 10366760 : 12090920, 0.95);
          g.strokeCircle(0, 0, 36);
          g.fillStyle(14264398, 0.18);
          g.fillCircle(0, 0, 36);
        }
        if (node.fortified) {
          g.lineStyle(2.5, 2385506, 0.9);
          g.strokeCircle(0, 0, 32);
        }
        if (node.resource !== "none") {
          const frac = node.reserves / 100;
          const arcColor = node.reserves <= 20 ? 10366760 : RESOURCE_COLORS[node.resource];
          g.lineStyle(4, 3878175, 0.25);
          g.beginPath();
          g.arc(0, 0, 32, -Math.PI / 2, Math.PI * 1.5, false);
          g.strokePath();
          if (frac > 0) {
            g.lineStyle(4, arcColor, 0.92);
            g.beginPath();
            g.arc(0, 0, 32, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac, false);
            g.strokePath();
          }
        }
        if (node.unrestStrike) {
          g.lineStyle(3.5, 13183522, 0.95);
          g.strokeCircle(0, 0, 40);
        }
      }
    }
    updateNodePulse() {
      if (!this.sim) return;
      const pulse = 1 + Math.sin(this.flowPhase * Math.PI * 2) * 0.06;
      for (const node of this.sim.state.nodes) {
        const nv = this.nodeVisuals.get(node.id);
        if (!nv) continue;
        if (node.unrestStrike) {
          nv.sprite.setScale(0.24 * pulse);
          nv.sprite.setTint(16757677);
        } else if (this.sim.state.selectedNodeId === node.id) {
          nv.sprite.setScale(0.26);
          nv.sprite.clearTint();
        } else {
          nv.sprite.setScale(0.24);
          nv.sprite.clearTint();
        }
      }
    }
    drawDashedPolyline(gfx, points, closed, color, width, alpha, dashLen, gapLen) {
      gfx.lineStyle(width, color, alpha);
      const total = closed ? points.length : points.length - 1;
      for (let i = 0; i < total; i++) {
        const [x1, y1] = points[i];
        const [x2, y2] = points[(i + 1) % points.length];
        const dist = Math.hypot(x2 - x1, y2 - y1);
        if (dist < 1) continue;
        const ux = (x2 - x1) / dist;
        const uy = (y2 - y1) / dist;
        let d = 0;
        while (d < dist) {
          const segEnd = Math.min(d + dashLen, dist);
          gfx.lineBetween(x1 + ux * d, y1 + uy * d, x1 + ux * segEnd, y1 + uy * segEnd);
          d += dashLen + gapLen;
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/scenarios.ts
  var SCENARIOS = {
    congo: {
      id: "congo",
      name: "Congo & Katanga Basin",
      subtitle: "Central Africa \u2022 Extractive Rail vs. Indigenous Polities",
      startYear: 1885,
      endYear: 1909,
      maxEpochs: 12,
      initialTreasury: 145,
      initialDiplomacy: 4,
      initialSovereignty: 62,
      initialUnrest: 22,
      demandTargets: { rubber: 40, copper: 35, palm_oil: 30 },
      historicalContext: "Following the 1884\u201385 Berlin Conference, straight-line colonial borders bisected the Kongo, Kuba, and Luba polities while railways were engineered strictly to funnel rubber, copper, and palm oil to Atlantic export ports.",
      topography: [
        {
          kind: "landmass",
          points: [
            [190, 40],
            [1140, 40],
            [1160, 720],
            [270, 720],
            [240, 560],
            [210, 430],
            [165, 340],
            [185, 220],
            [160, 110]
          ]
        },
        {
          kind: "river",
          label: "Congo River",
          points: [[205, 375], [320, 345], [470, 260], [640, 210], [820, 250], [890, 410], [925, 575]]
        },
        {
          kind: "river",
          label: "Kasai River",
          points: [[360, 360], [510, 420], [665, 470], [740, 585]]
        },
        {
          kind: "jungle",
          label: "Equatorial Basin",
          points: [[410, 160], [760, 145], [820, 320], [640, 375], [420, 315]]
        },
        {
          kind: "mountain",
          label: "Katanga Plateau",
          points: [[790, 470], [980, 455], [1035, 625], [835, 650]]
        },
        {
          kind: "lake",
          label: "Lake Tanganyika",
          points: [[1020, 290], [1062, 340], [1072, 485], [1035, 515], [1008, 415]]
        }
      ],
      indigenousRegions: [
        {
          id: "kongo",
          name: "Kongo Kingdom",
          color: 13211212,
          points: [[195, 330], [385, 325], [420, 465], [310, 540], [215, 470]],
          labelX: 295,
          labelY: 432
        },
        {
          id: "kuba",
          name: "Kuba Federation",
          color: 7573850,
          points: [[430, 335], [665, 325], [705, 455], [520, 485], [425, 425]],
          labelX: 505,
          labelY: 360
        },
        {
          id: "luba",
          name: "Luba & Lunda Polities",
          color: 12088139,
          points: [[670, 440], [970, 430], [1010, 645], [725, 655], [655, 540]],
          labelX: 830,
          labelY: 472
        },
        {
          id: "mangbetu",
          name: "Upper Basin Chiefdoms",
          color: 6063490,
          points: [[465, 115], [860, 120], [895, 295], [645, 305], [440, 260]],
          labelX: 685,
          labelY: 162
        }
      ],
      colonialBorders: [
        {
          id: "berlin_north",
          label: "Berlin Meridian 4\xB0N",
          powers: "Free State / French Congo",
          color: 10366760,
          points: [[195, 265], [470, 145], [960, 145]],
          contested: true,
          treatyLocked: false
        },
        {
          id: "berlin_south",
          label: "Katanga Partition Line",
          powers: "Free State / British Rhodesia",
          color: 3886458,
          points: [[245, 520], [740, 520], [820, 650], [1050, 650]],
          contested: true,
          treatyLocked: false
        }
      ],
      rivals: [
        {
          id: "freestate",
          name: "Congo Free State",
          sphere: "Central Basin Concession",
          pressure: 55,
          rivalryWith: "British Rhodesia",
          treatySigned: false,
          color: "#9e2f28"
        },
        {
          id: "france_congo",
          name: "French Equatorial",
          sphere: "Northern Ubangi Frontier",
          pressure: 35,
          rivalryWith: "Congo Free State",
          treatySigned: false,
          color: "#3b5c8c"
        },
        {
          id: "britain_rhodesia",
          name: "British South Africa Co.",
          sphere: "Southern Katanga Copperbelt",
          pressure: 42,
          rivalryWith: "Congo Free State",
          treatySigned: false,
          color: "#8c5328"
        }
      ],
      nodes: [
        {
          id: "matadi",
          name: "Matadi Port",
          polity: "Atlantic Estuary",
          kind: "port",
          resource: "none",
          terrain: "coast",
          x: 225,
          y: 380,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 10,
          description: "Primary Atlantic export port receiving rail freight from the interior basin."
        },
        {
          id: "brazza",
          name: "Loango Port",
          polity: "Northern Coast",
          kind: "port",
          resource: "none",
          terrain: "coast",
          x: 205,
          y: 235,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 10,
          description: "Rival coastal outlet competing for northern forest rubber and palm exports."
        },
        {
          id: "mayombe",
          name: "Mayombe Groves",
          polity: "Kongo Kingdom",
          kind: "palm_oil",
          resource: "palm_oil",
          terrain: "river",
          x: 345,
          y: 345,
          reserves: 100,
          baseOutput: 24,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 15,
          description: "Rich lower-basin palm oil groves vital for European industrial lubricants."
        },
        {
          id: "mbanza",
          name: "Mbanza Kongo",
          polity: "Kongo Kingdom",
          kind: "city",
          resource: "none",
          terrain: "plains",
          x: 335,
          y: 485,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 20,
          description: "Historic regional capital divided by artificial colonial border lines."
        },
        {
          id: "equateur",
          name: "Equateur Forest",
          polity: "Upper Basin Chiefdoms",
          kind: "rubber",
          resource: "rubber",
          terrain: "jungle",
          x: 565,
          y: 215,
          reserves: 100,
          baseOutput: 28,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 20,
          description: "Dense wild rubber vines targeted by high European industrial quotas."
        },
        {
          id: "mushenge",
          name: "Mushenge",
          polity: "Kuba Federation",
          kind: "city",
          resource: "none",
          terrain: "river",
          x: 565,
          y: 410,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 25,
          description: "Centralized Kuba capital renowned for trade guilds and political resilience."
        },
        {
          id: "stanleyville",
          name: "Upper Lualaba",
          polity: "Upper Basin Chiefdoms",
          kind: "rubber",
          resource: "rubber",
          terrain: "jungle",
          x: 800,
          y: 235,
          reserves: 100,
          baseOutput: 26,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 25,
          description: "Deep interior rubber frontier costly to connect yet abundant in reserves."
        },
        {
          id: "katanga",
          name: "Katanga Mines",
          polity: "Luba & Lunda Polities",
          kind: "mine_copper",
          resource: "copper",
          terrain: "highlands",
          x: 910,
          y: 555,
          reserves: 100,
          baseOutput: 34,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 35,
          description: "Highland copper deposits coveted by rival European industrial syndicates."
        },
        {
          id: "bunkeya",
          name: "Bunkeya Bastion",
          polity: "Luba & Lunda Polities",
          kind: "fort",
          resource: "none",
          terrain: "highlands",
          x: 755,
          y: 565,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: true,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 45,
          description: "Fortified highland stronghold guarding the southern copper trade routes."
        }
      ],
      edges: [
        { id: "e1", from: "mayombe", to: "matadi", terrain: "river", network: "extractive", flowResource: "palm_oil", costExtractive: 25, costLocal: 25 },
        { id: "e2", from: "equateur", to: "brazza", terrain: "jungle", network: "none", flowResource: "rubber", costExtractive: 42, costLocal: 38 },
        { id: "e3", from: "equateur", to: "mayombe", terrain: "jungle", network: "none", flowResource: "rubber", costExtractive: 36, costLocal: 34 },
        { id: "e4", from: "mbanza", to: "mayombe", terrain: "plains", network: "local", flowResource: "none", costExtractive: 24, costLocal: 22 },
        { id: "e5", from: "mbanza", to: "mushenge", terrain: "river", network: "none", flowResource: "none", costExtractive: 32, costLocal: 28 },
        { id: "e6", from: "mushenge", to: "equateur", terrain: "jungle", network: "none", flowResource: "rubber", costExtractive: 34, costLocal: 30 },
        { id: "e7", from: "stanleyville", to: "equateur", terrain: "jungle", network: "none", flowResource: "rubber", costExtractive: 38, costLocal: 34 },
        { id: "e8", from: "katanga", to: "bunkeya", terrain: "highlands", network: "none", flowResource: "copper", costExtractive: 34, costLocal: 30 },
        { id: "e9", from: "bunkeya", to: "mushenge", terrain: "plains", network: "none", flowResource: "copper", costExtractive: 35, costLocal: 30 },
        { id: "e10", from: "katanga", to: "stanleyville", terrain: "highlands", network: "none", flowResource: "copper", costExtractive: 44, costLocal: 40 }
      ]
    },
    ethiopia: {
      id: "ethiopia",
      name: "Ethiopia & Adwa Highlands",
      subtitle: "Horn of Africa \u2022 Highland Military Resistance & Arms Diplomacy",
      startYear: 1885,
      endYear: 1909,
      maxEpochs: 12,
      initialTreasury: 135,
      initialDiplomacy: 5,
      initialSovereignty: 74,
      initialUnrest: 14,
      demandTargets: { rubber: 20, copper: 28, palm_oil: 26 },
      historicalContext: "Encircled by Italian, British, and French coastal enclaves along the Red Sea, Ethiopia combined highland topography, unified domestic networks, and arms diplomacy via Djibouti to win the decisive Battle of Adwa (1896).",
      topography: [
        {
          kind: "landmass",
          points: [
            [110, 60],
            [660, 60],
            [740, 175],
            [885, 290],
            [1085, 315],
            [1060, 560],
            [875, 695],
            [140, 700]
          ]
        },
        {
          kind: "mountain",
          label: "Abyssinian Highlands",
          points: [[320, 165], [645, 175], [685, 480], [345, 520], [285, 320]]
        },
        {
          kind: "river",
          label: "Blue Nile (Abay)",
          points: [[415, 290], [360, 355], [270, 310], [175, 230]]
        },
        {
          kind: "river",
          label: "Awash River",
          points: [[515, 425], [625, 380], [725, 310]]
        },
        {
          kind: "jungle",
          label: "Kaffa Forest",
          points: [[245, 470], [440, 485], [420, 625], [225, 600]]
        }
      ],
      indigenousRegions: [
        {
          id: "tigray",
          name: "Tigray Highlands",
          color: 12088139,
          points: [[410, 140], [640, 145], [655, 275], [435, 285]],
          labelX: 530,
          labelY: 215
        },
        {
          id: "shewa",
          name: "Shewa Imperial Core",
          color: 13211212,
          points: [[370, 300], [635, 295], [655, 475], [385, 485]],
          labelX: 510,
          labelY: 390
        },
        {
          id: "harar_reg",
          name: "Harar & Somali Trade",
          color: 6063490,
          points: [[655, 325], [965, 345], [930, 565], [660, 520]],
          labelX: 800,
          labelY: 440
        },
        {
          id: "kaffa_reg",
          name: "Kaffa & Southern Polities",
          color: 7573850,
          points: [[210, 445], [450, 465], [445, 650], [205, 635]],
          labelX: 325,
          labelY: 555
        }
      ],
      colonialBorders: [
        {
          id: "eritrea_line",
          label: "Treaty of Wuchale Frontier",
          powers: "Italian Eritrea / Ethiopia",
          color: 10366760,
          points: [[485, 115], [655, 175], [785, 240]],
          contested: true,
          treatyLocked: false
        },
        {
          id: "somali_line",
          label: "Coastal Partition Line",
          powers: "British & Italian Somaliland",
          color: 3886458,
          points: [[790, 315], [965, 385], [885, 610]],
          contested: true,
          treatyLocked: false
        }
      ],
      rivals: [
        {
          id: "italy",
          name: "Kingdom of Italy",
          sphere: "Red Sea & Eritrean Coast",
          pressure: 62,
          rivalryWith: "French Djibouti",
          treatySigned: false,
          color: "#9e2f28"
        },
        {
          id: "france_djibouti",
          name: "French Somaliland",
          sphere: "Djibouti Rail & Arms Trade",
          pressure: 28,
          rivalryWith: "Kingdom of Italy",
          treatySigned: false,
          color: "#3b5c8c"
        },
        {
          id: "britain_aden",
          name: "British Empire",
          sphere: "Nile & Zeila Corridor",
          pressure: 38,
          rivalryWith: "French Somaliland",
          treatySigned: false,
          color: "#8c5328"
        }
      ],
      nodes: [
        {
          id: "massawa",
          name: "Massawa Port",
          polity: "Italian Enclave",
          kind: "port",
          resource: "none",
          terrain: "coast",
          x: 685,
          y: 145,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 15,
          description: "Red Sea colonial port serving as the staging ground for northern pressure."
        },
        {
          id: "djibouti",
          name: "Djibouti Port",
          polity: "French Enclave",
          kind: "port",
          resource: "none",
          terrain: "coast",
          x: 825,
          y: 285,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 15,
          description: "French Red Sea outlet enabling arms imports and diplomatic counterweight."
        },
        {
          id: "adwa",
          name: "Adwa Bastion",
          polity: "Tigray Highlands",
          kind: "fort",
          resource: "none",
          terrain: "highlands",
          x: 540,
          y: 205,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: true,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 55,
          description: "Steep highland ridges ideal for repelling invading colonial columns."
        },
        {
          id: "addis",
          name: "Addis Ababa",
          polity: "Shewa Imperial Core",
          kind: "city",
          resource: "none",
          terrain: "highlands",
          x: 515,
          y: 410,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: true,
          unrestStrike: false,
          defenseBonus: 40,
          description: "Modernizing imperial capital coordinating highland defense and diplomacy."
        },
        {
          id: "harar",
          name: "Harar Crossroads",
          polity: "Harar & Somali Trade",
          kind: "city",
          resource: "none",
          terrain: "highlands",
          x: 720,
          y: 410,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 30,
          description: "Historic caravan hub linking the Ethiopian plateau to Red Sea ports."
        },
        {
          id: "kaffa",
          name: "Kaffa Groves",
          polity: "Kaffa & Southern Polities",
          kind: "palm_oil",
          resource: "palm_oil",
          terrain: "jungle",
          x: 335,
          y: 555,
          reserves: 100,
          baseOutput: 26,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 25,
          description: "Fertile southern highland agricultural & oil-crop estates."
        },
        {
          id: "wollega",
          name: "Wollega Mines",
          polity: "Shewa Imperial Core",
          kind: "mine_copper",
          resource: "copper",
          terrain: "highlands",
          x: 325,
          y: 350,
          reserves: 100,
          baseOutput: 28,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 30,
          description: "Western plateau mineral deposits funding modernized arms purchases."
        },
        {
          id: "ogaden",
          name: "Gondar Forest",
          polity: "Tigray Highlands",
          kind: "rubber",
          resource: "rubber",
          terrain: "river",
          x: 380,
          y: 225,
          reserves: 100,
          baseOutput: 22,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 25,
          description: "Resin and gum-rubber woodlands along the upper Blue Nile tributaries."
        }
      ],
      edges: [
        { id: "et1", from: "adwa", to: "massawa", terrain: "highlands", network: "none", flowResource: "none", costExtractive: 36, costLocal: 34 },
        { id: "et2", from: "addis", to: "adwa", terrain: "highlands", network: "local", flowResource: "none", costExtractive: 34, costLocal: 28 },
        { id: "et3", from: "addis", to: "harar", terrain: "highlands", network: "local", flowResource: "none", costExtractive: 32, costLocal: 26 },
        { id: "et4", from: "harar", to: "djibouti", terrain: "plains", network: "none", flowResource: "palm_oil", costExtractive: 28, costLocal: 26 },
        { id: "et5", from: "wollega", to: "addis", terrain: "highlands", network: "none", flowResource: "copper", costExtractive: 34, costLocal: 30 },
        { id: "et6", from: "kaffa", to: "addis", terrain: "jungle", network: "none", flowResource: "palm_oil", costExtractive: 32, costLocal: 28 },
        { id: "et7", from: "ogaden", to: "adwa", terrain: "river", network: "none", flowResource: "rubber", costExtractive: 28, costLocal: 26 },
        { id: "et8", from: "ogaden", to: "wollega", terrain: "river", network: "none", flowResource: "rubber", costExtractive: 28, costLocal: 24 }
      ]
    },
    siam: {
      id: "siam",
      name: "Siam & Mekong Basin",
      subtitle: "Southeast Asia \u2022 Diplomatic Modernization & Buffer-Statecraft",
      startYear: 1885,
      endYear: 1909,
      maxEpochs: 12,
      initialTreasury: 155,
      initialDiplomacy: 6,
      initialSovereignty: 72,
      initialUnrest: 15,
      demandTargets: { rubber: 32, copper: 30, palm_oil: 34 },
      historicalContext: "Wedged between British Burma/Malaya and French Indochina, Siam preserved its independence by modernizing its ministries, building integrated domestic railways from Bangkok, and negotiating buffer-state treaties.",
      topography: [
        {
          kind: "landmass",
          points: [
            [140, 50],
            [1040, 50],
            [1085, 360],
            [935, 540],
            [720, 480],
            [560, 445],
            [515, 695],
            [400, 695],
            [380, 470],
            [190, 390]
          ]
        },
        {
          kind: "river",
          label: "Chao Phraya",
          points: [[470, 150], [495, 275], [515, 420]]
        },
        {
          kind: "river",
          label: "Mekong River",
          points: [[630, 80], [760, 185], [840, 325], [895, 475]]
        },
        {
          kind: "mountain",
          label: "Tenasserim & Lanna Range",
          points: [[320, 110], [440, 130], [420, 375], [305, 345]]
        },
        {
          kind: "jungle",
          label: "Malay Isthmus",
          points: [[415, 495], [505, 505], [495, 670], [410, 660]]
        }
      ],
      indigenousRegions: [
        {
          id: "lanna",
          name: "Lanna Kingdom",
          color: 7573850,
          points: [[355, 100], [580, 105], [585, 250], [360, 255]],
          labelX: 470,
          labelY: 175
        },
        {
          id: "chao_phraya",
          name: "Siam Royal Core",
          color: 13211212,
          points: [[385, 265], [645, 265], [640, 445], [395, 435]],
          labelX: 515,
          labelY: 350
        },
        {
          id: "isan",
          name: "Isan & Lao Tributaries",
          color: 12088139,
          points: [[640, 165], [865, 175], [870, 375], [645, 365]],
          labelX: 750,
          labelY: 265
        },
        {
          id: "malay",
          name: "Southern Malay States",
          color: 6063490,
          points: [[395, 465], [530, 475], [515, 680], [395, 675]],
          labelX: 460,
          labelY: 575
        }
      ],
      colonialBorders: [
        {
          id: "burma_line",
          label: "British Burma Sphere",
          powers: "Britain / Siam",
          color: 9196328,
          points: [[315, 95], [365, 260], [395, 455]],
          contested: true,
          treatyLocked: false
        },
        {
          id: "mekong_line",
          label: "Mekong River Sphere",
          powers: "France / Siam",
          color: 3890316,
          points: [[755, 110], [835, 275], [895, 465]],
          contested: true,
          treatyLocked: false
        }
      ],
      rivals: [
        {
          id: "britain_burma",
          name: "British Empire",
          sphere: "Burma & Malay Straits",
          pressure: 48,
          rivalryWith: "French Indochina",
          treatySigned: false,
          color: "#8c5328"
        },
        {
          id: "france_indo",
          name: "French Indochina",
          sphere: "Mekong & Saigon Delta",
          pressure: 52,
          rivalryWith: "British Empire",
          treatySigned: false,
          color: "#3b5c8c"
        }
      ],
      nodes: [
        {
          id: "bangkok",
          name: "Bangkok Capital",
          polity: "Siam Royal Core",
          kind: "city",
          resource: "none",
          terrain: "river",
          x: 520,
          y: 405,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: true,
          unrestStrike: false,
          defenseBonus: 35,
          description: "Royal capital spearheading rail integration and treaty diplomacy."
        },
        {
          id: "rangoon",
          name: "Rangoon Port",
          polity: "British Burma",
          kind: "port",
          resource: "none",
          terrain: "coast",
          x: 245,
          y: 325,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 15,
          description: "British Indian Ocean port pulling timber and minerals westward."
        },
        {
          id: "saigon",
          name: "Saigon Port",
          polity: "French Indochina",
          kind: "port",
          resource: "none",
          terrain: "coast",
          x: 920,
          y: 470,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 15,
          description: "French colonial export hub at the mouth of the Mekong Delta."
        },
        {
          id: "chiangmai",
          name: "Chiang Mai",
          polity: "Lanna Kingdom",
          kind: "palm_oil",
          resource: "palm_oil",
          terrain: "highlands",
          x: 470,
          y: 170,
          reserves: 100,
          baseOutput: 28,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 30,
          description: "Northern teak, rice, and oil-crop center linked by river and mountain passes."
        },
        {
          id: "korat",
          name: "Korat Bastion",
          polity: "Isan & Lao Tributaries",
          kind: "fort",
          resource: "none",
          terrain: "plains",
          x: 685,
          y: 315,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: true,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 40,
          description: "Strategic eastern plateau garrison anchoring the Mekong frontier."
        },
        {
          id: "luang",
          name: "Mekong Mines",
          polity: "Isan & Lao Tributaries",
          kind: "mine_copper",
          resource: "copper",
          terrain: "river",
          x: 775,
          y: 205,
          reserves: 100,
          baseOutput: 30,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 20,
          description: "Tin and copper ore fields along the contested Mekong watershed."
        },
        {
          id: "phuket",
          name: "Isthmus Rubber",
          polity: "Southern Malay States",
          kind: "rubber",
          resource: "rubber",
          terrain: "jungle",
          x: 455,
          y: 590,
          reserves: 100,
          baseOutput: 32,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 20,
          description: "Southern tropical rubber and tin estates prized by British Malaya."
        },
        {
          id: "singapore_port",
          name: "Penang Port",
          polity: "British Straits",
          kind: "port",
          resource: "none",
          terrain: "coast",
          x: 455,
          y: 685,
          reserves: 100,
          baseOutput: 0,
          quota: "standard",
          fortified: false,
          modernized: false,
          unrestStrike: false,
          defenseBonus: 15,
          description: "Straits export port shipping southern rubber and tin to Europe."
        }
      ],
      edges: [
        { id: "s1", from: "chiangmai", to: "bangkok", terrain: "river", network: "local", flowResource: "palm_oil", costExtractive: 30, costLocal: 26 },
        { id: "s2", from: "chiangmai", to: "rangoon", terrain: "highlands", network: "none", flowResource: "palm_oil", costExtractive: 36, costLocal: 34 },
        { id: "s3", from: "bangkok", to: "korat", terrain: "plains", network: "none", flowResource: "none", costExtractive: 26, costLocal: 24 },
        { id: "s4", from: "luang", to: "korat", terrain: "river", network: "none", flowResource: "copper", costExtractive: 30, costLocal: 28 },
        { id: "s5", from: "luang", to: "saigon", terrain: "river", network: "none", flowResource: "copper", costExtractive: 38, costLocal: 36 },
        { id: "s6", from: "korat", to: "saigon", terrain: "plains", network: "none", flowResource: "none", costExtractive: 32, costLocal: 30 },
        { id: "s7", from: "phuket", to: "singapore_port", terrain: "jungle", network: "extractive", flowResource: "rubber", costExtractive: 24, costLocal: 24 },
        { id: "s8", from: "phuket", to: "bangkok", terrain: "jungle", network: "none", flowResource: "rubber", costExtractive: 34, costLocal: 30 }
      ]
    }
  };

  // src/simulation.ts
  function cloneScenario(id) {
    return JSON.parse(JSON.stringify(SCENARIOS[id]));
  }
  var SimulationEngine = class extends eventemitter3_default {
    state;
    scenario;
    constructor(initialScenario = "congo") {
      super();
      this.scenario = cloneScenario(initialScenario);
      this.state = this.createInitialState(this.scenario, "title");
    }
    createInitialState(sc, screen) {
      const state = {
        screen,
        scenarioId: sc.id,
        year: sc.startYear,
        epoch: 1,
        maxEpochs: sc.maxEpochs,
        treasury: sc.initialTreasury,
        diplomacy: sc.initialDiplomacy,
        sovereignty: sc.initialSovereignty,
        unrest: sc.initialUnrest,
        score: 0,
        demandMet: { rubber: 0, copper: 0, palm_oil: 0 },
        layers: {
          indigenous: true,
          colonial: true,
          flows: true,
          terrain: true
        },
        buildMode: "inspect",
        selectedNodeId: sc.nodes[0]?.id ?? null,
        pendingFromNodeId: null,
        nodes: sc.nodes,
        edges: sc.edges,
        colonialBorders: sc.colonialBorders,
        rivals: sc.rivals,
        latestEvent: {
          year: sc.startYear,
          tag: "Dispatch",
          message: sc.historicalContext
        },
        report: null
      };
      this.recomputeDemand(state, sc);
      this.recomputeScore(state);
      return state;
    }
    loadScenario(id, startPlaying = false) {
      this.scenario = cloneScenario(id);
      this.state = this.createInitialState(this.scenario, startPlaying ? "playing" : "title");
      this.emit("scenarioChanged", this.scenario, this.state);
      this.emit("stateChanged", this.state);
    }
    startGame() {
      if (this.state.screen === "playing") return;
      this.state.screen = "playing";
      this.emit("sfx", "stamp");
      this.emit("stateChanged", this.state);
    }
    returnToTitle() {
      this.loadScenario(this.state.scenarioId, false);
    }
    toggleLayer(layer) {
      this.state.layers[layer] = !this.state.layers[layer];
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    setBuildMode(mode) {
      this.state.buildMode = mode;
      this.state.pendingFromNodeId = mode === "inspect" ? null : this.state.selectedNodeId;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    selectNode(nodeId) {
      if (!nodeId) {
        this.state.selectedNodeId = null;
        this.state.pendingFromNodeId = null;
        this.emit("stateChanged", this.state);
        return;
      }
      if (this.state.buildMode !== "inspect" && this.state.pendingFromNodeId && this.state.pendingFromNodeId !== nodeId) {
        const edge = this.findEdgeBetween(this.state.pendingFromNodeId, nodeId);
        if (edge) {
          const built = this.buildCorridor(edge.id, this.state.buildMode);
          if (built) {
            this.state.selectedNodeId = nodeId;
            this.state.pendingFromNodeId = nodeId;
            this.emit("stateChanged", this.state);
            return;
          }
        }
      }
      this.state.selectedNodeId = nodeId;
      if (this.state.buildMode !== "inspect") {
        this.state.pendingFromNodeId = nodeId;
      }
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    findEdgeBetween(a, b) {
      return this.state.edges.find(
        (e) => e.from === a && e.to === b || e.from === b && e.to === a
      );
    }
    getNode(id) {
      return this.state.nodes.find((n) => n.id === id);
    }
    getConnectedEdges(nodeId) {
      return this.state.edges.filter((e) => e.from === nodeId || e.to === nodeId);
    }
    buildCorridor(edgeId, kind) {
      if (this.state.screen !== "playing") return false;
      const edge = this.state.edges.find((e) => e.id === edgeId);
      if (!edge || edge.network === kind) return false;
      const cost = kind === "extractive" ? edge.costExtractive : edge.costLocal;
      if (this.state.treasury < cost) {
        this.pushEvent("Dispatch", `Insufficient funds (\xA3${cost} required) to construct corridor.`);
        this.emit("sfx", "unrest");
        this.emit("stateChanged", this.state);
        return false;
      }
      this.state.treasury -= cost;
      edge.network = kind;
      if (kind === "extractive") {
        this.state.unrest = this.clamp(this.state.unrest + 6, 0, 100);
        this.state.sovereignty = this.clamp(this.state.sovereignty - 3, 0, 100);
        this.pushEvent("Dispatch", `Extractive rail corridor laid (\xA3${cost}). Export capacity rises, but local unrest climbs.`);
        this.emit("sfx", "rail");
      } else {
        this.state.sovereignty = this.clamp(this.state.sovereignty + 5, 0, 100);
        this.state.unrest = this.clamp(this.state.unrest - 4, 0, 100);
        this.pushEvent("Dispatch", `Integrated local network completed (\xA3${cost}). Regional resilience & sovereignty strengthened.`);
        this.emit("sfx", "local");
      }
      this.recomputeDemand(this.state, this.scenario);
      this.recomputeScore(this.state);
      this.emit("stateChanged", this.state);
      return true;
    }
    setNodeQuota(nodeId, quota) {
      if (this.state.screen !== "playing") return;
      const node = this.getNode(nodeId);
      if (!node || node.resource === "none") return;
      node.quota = quota;
      if (quota === "forced") {
        this.state.unrest = this.clamp(this.state.unrest + 5, 0, 100);
        this.pushEvent("Unrest", `Forced extraction quota imposed at ${node.name}. Output surges while unrest escalates.`);
        this.emit("sfx", "unrest");
      } else if (quota === "low") {
        this.state.unrest = this.clamp(this.state.unrest - 3, 0, 100);
        this.pushEvent("Dispatch", `Sustainable low quota adopted at ${node.name}, preserving reserves.`);
        this.emit("sfx", "click");
      } else {
        this.pushEvent("Dispatch", `Standard extraction quota set at ${node.name}.`);
        this.emit("sfx", "click");
      }
      this.recomputeDemand(this.state, this.scenario);
      this.recomputeScore(this.state);
      this.emit("stateChanged", this.state);
    }
    resolveStrike(nodeId, method) {
      if (this.state.screen !== "playing") return;
      const node = this.getNode(nodeId);
      if (!node || !node.unrestStrike) return;
      if (method === "reform") {
        const cost = 22;
        if (this.state.treasury < cost) {
          this.pushEvent("Unrest", `Need \xA3${cost} to grant labor reforms at ${node.name}.`);
          this.emit("sfx", "unrest");
          this.emit("stateChanged", this.state);
          return;
        }
        this.state.treasury -= cost;
        node.unrestStrike = false;
        if (node.quota === "forced") node.quota = "standard";
        this.state.unrest = this.clamp(this.state.unrest - 12, 0, 100);
        this.state.sovereignty = this.clamp(this.state.sovereignty + 4, 0, 100);
        this.pushEvent("Dispatch", `Labor reforms & fair wages end the strike at ${node.name}.`);
        this.emit("sfx", "local");
      } else {
        const cost = 15;
        if (this.state.treasury < cost) return;
        this.state.treasury -= cost;
        node.unrestStrike = false;
        this.state.unrest = this.clamp(this.state.unrest + 8, 0, 100);
        this.state.sovereignty = this.clamp(this.state.sovereignty - 6, 0, 100);
        this.pushEvent("Unrest", `Coercive suppression reopens ${node.name}, but deepens resentment across the basin.`);
        this.emit("sfx", "unrest");
      }
      this.recomputeDemand(this.state, this.scenario);
      this.recomputeScore(this.state);
      this.emit("stateChanged", this.state);
    }
    fortifyNode(nodeId) {
      if (this.state.screen !== "playing") return;
      const node = this.getNode(nodeId);
      if (!node || node.fortified) return;
      const cost = node.terrain === "highlands" ? 28 : 36;
      if (this.state.treasury < cost) {
        this.pushEvent("Defense", `Need \xA3${cost} to fortify ${node.name} with modernized arms.`);
        this.emit("sfx", "unrest");
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.treasury -= cost;
      node.fortified = true;
      node.defenseBonus += node.terrain === "highlands" ? 25 : 15;
      this.state.sovereignty = this.clamp(this.state.sovereignty + 6, 0, 100);
      this.pushEvent(
        "Defense",
        `${node.name} fortified with modernized artillery (${node.terrain === "highlands" ? "Highland advantage!" : "Garrison ready"}).`
      );
      this.emit("sfx", "stamp");
      this.recomputeScore(this.state);
      this.emit("stateChanged", this.state);
    }
    modernizeCapital(nodeId) {
      if (this.state.screen !== "playing") return;
      const node = this.getNode(nodeId);
      if (!node || node.modernized || node.kind !== "city") return;
      const cost = 35;
      if (this.state.treasury < cost) {
        this.pushEvent("Dispatch", `Need \xA3${cost} to fund administrative modernization at ${node.name}.`);
        this.emit("sfx", "unrest");
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.treasury -= cost;
      node.modernized = true;
      this.state.diplomacy += 2;
      this.state.sovereignty = this.clamp(this.state.sovereignty + 8, 0, 100);
      this.state.unrest = this.clamp(this.state.unrest - 5, 0, 100);
      this.pushEvent("Treaty", `Diplomatic & administrative modernization completed in ${node.name} (+2 Seals, +8% Sovereignty).`);
      this.emit("sfx", "local");
      this.recomputeScore(this.state);
      this.emit("stateChanged", this.state);
    }
    exploitRivalry(rivalId) {
      if (this.state.screen !== "playing") return;
      const rival = this.state.rivals.find((r) => r.id === rivalId);
      if (!rival) return;
      if (this.state.diplomacy < 1) {
        this.pushEvent("Treaty", "Need at least 1 Diplomatic Seal (\u26B7) to exploit inter-imperial rivalry.");
        this.emit("sfx", "unrest");
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.diplomacy -= 1;
      rival.pressure = this.clamp(rival.pressure - 22, 5, 100);
      this.state.sovereignty = this.clamp(this.state.sovereignty + 5, 0, 100);
      this.pushEvent("Treaty", `Envoys play ${rival.rivalryWith} against ${rival.name}, easing imperial pressure by 22%.`);
      this.emit("sfx", "stamp");
      this.recomputeScore(this.state);
      this.emit("stateChanged", this.state);
    }
    signBufferTreaty(rivalId) {
      if (this.state.screen !== "playing") return;
      const rival = this.state.rivals.find((r) => r.id === rivalId);
      if (!rival || rival.treatySigned) return;
      if (this.state.diplomacy < 2 || this.state.treasury < 20) {
        this.pushEvent("Treaty", "Buffer-state treaty requires 2 Diplomatic Seals (\u26B7) and \xA320.");
        this.emit("sfx", "unrest");
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.diplomacy -= 2;
      this.state.treasury -= 20;
      rival.treatySigned = true;
      rival.pressure = this.clamp(rival.pressure - 30, 0, 100);
      this.state.sovereignty = this.clamp(this.state.sovereignty + 10, 0, 100);
      const border = this.state.colonialBorders.find((b) => !b.treatyLocked);
      if (border) {
        border.treatyLocked = true;
        border.contested = false;
      }
      this.pushEvent("Treaty", `Buffer-state border treaty ratified with ${rival.name}! Contested frontier stabilized.`);
      this.emit("sfx", "stamp");
      this.recomputeScore(this.state);
      this.emit("stateChanged", this.state);
    }
    advanceEpoch() {
      if (this.state.screen !== "playing") return;
      this.state.epoch += 1;
      this.state.year += 2;
      const portConnected = this.computePortConnectedNodes();
      let epochRevenue = 18;
      let unrestDelta = 0;
      let sovereigntyDelta = 0;
      let newlyDepleted = null;
      let newStrikeNode = null;
      const extractiveCount = this.state.edges.filter((e) => e.network === "extractive").length;
      const localCount = this.state.edges.filter((e) => e.network === "local").length;
      for (const node of this.state.nodes) {
        if (node.resource !== "none") {
          const isExporting = portConnected.has(node.id) && !node.unrestStrike && node.reserves > 0;
          const quotaMult = node.quota === "forced" ? 1.55 : node.quota === "low" ? 0.6 : 1;
          if (isExporting) {
            const out = Math.round(node.baseOutput * quotaMult * (node.reserves > 15 ? 1 : 0.45));
            epochRevenue += Math.round(out * 0.95);
            const drain = node.quota === "forced" ? 22 : node.quota === "low" ? 7 : 13;
            const prevRes = node.reserves;
            node.reserves = this.clamp(node.reserves - drain, 0, 100);
            if (prevRes > 0 && node.reserves === 0) {
              newlyDepleted = node.name;
            }
            if (node.quota === "forced") {
              unrestDelta += 8;
              if (!node.unrestStrike && (this.state.unrest + unrestDelta >= 42 || this.state.epoch % 2 === 0)) {
                node.unrestStrike = true;
                newStrikeNode = node.name;
              }
            } else if (node.quota === "standard") {
              unrestDelta += 2;
            }
          }
        }
        if (node.modernized) {
          sovereigntyDelta += 2;
          epochRevenue += 6;
        }
      }
      unrestDelta += extractiveCount * 2 - localCount * 2;
      sovereigntyDelta += localCount * 2 - extractiveCount * 2;
      let maxPressure = 0;
      let aggressiveRival = this.state.rivals[0];
      for (const r of this.state.rivals) {
        if (!r.treatySigned) {
          r.pressure = this.clamp(r.pressure + 6, 0, 100);
        } else {
          r.pressure = this.clamp(r.pressure - 2, 0, 100);
        }
        if (r.pressure > maxPressure) {
          maxPressure = r.pressure;
          aggressiveRival = r;
        }
      }
      const totalDefense = this.state.nodes.reduce(
        (sum, n) => sum + (n.fortified ? n.defenseBonus : Math.round(n.defenseBonus * 0.25)),
        0
      );
      let eventHandled = false;
      if (maxPressure >= 68 && aggressiveRival && !aggressiveRival.treatySigned) {
        if (totalDefense >= 85) {
          aggressiveRival.pressure = this.clamp(aggressiveRival.pressure - 28, 10, 100);
          sovereigntyDelta += 8;
          this.state.diplomacy += 1;
          this.pushEvent(
            "Defense",
            `${this.state.year}: Fortified highlands repel ${aggressiveRival.name}'s advance! (+8% Sovereignty, +1 Seal)`
          );
          this.emit("sfx", "stamp");
          eventHandled = true;
        } else {
          sovereigntyDelta -= 11;
          unrestDelta += 5;
          this.pushEvent(
            "Unrest",
            `${this.state.year}: ${aggressiveRival.name} pushes an artificial border incursion! Fortify highlands or sign a treaty.`
          );
          this.emit("sfx", "unrest");
          eventHandled = true;
        }
      }
      this.state.treasury += epochRevenue;
      if (this.state.epoch % 2 === 1) {
        this.state.diplomacy += 1;
      }
      this.state.unrest = this.clamp(this.state.unrest + unrestDelta, 0, 100);
      this.state.sovereignty = this.clamp(this.state.sovereignty + sovereigntyDelta, 0, 100);
      if (!eventHandled) {
        if (newStrikeNode) {
          this.pushEvent(
            "Unrest",
            `${this.state.year}: Labor uprising & rail strike erupts at ${newStrikeNode}! Exports halted until resolved.`
          );
          this.emit("sfx", "unrest");
        } else if (newlyDepleted) {
          this.pushEvent(
            "Depletion",
            `${this.state.year}: Reserves at ${newlyDepleted} are exhausted! Reroute rail corridors to interior deposits.`
          );
          this.emit("sfx", "unrest");
        } else {
          this.pushEvent(
            "Dispatch",
            `${this.state.year}: Epoch closed. Customs & rail revenue +\xA3${epochRevenue}.`
          );
          this.emit("sfx", "turn");
        }
      }
      this.recomputeDemand(this.state, this.scenario);
      this.recomputeScore(this.state);
      if (this.state.sovereignty <= 0 || this.state.unrest >= 100 || this.state.epoch >= this.state.maxEpochs) {
        this.finishSimulation();
      }
      this.emit("stateChanged", this.state);
    }
    computePortConnectedNodes() {
      const visited = /* @__PURE__ */ new Set();
      const queue = [];
      for (const n of this.state.nodes) {
        if (n.kind === "port") {
          visited.add(n.id);
          queue.push(n.id);
        }
      }
      while (queue.length > 0) {
        const cur = queue.shift();
        for (const e of this.state.edges) {
          if (e.network === "none") continue;
          const next = e.from === cur ? e.to : e.to === cur ? e.from : null;
          if (next && !visited.has(next)) {
            visited.add(next);
            queue.push(next);
          }
        }
      }
      return visited;
    }
    recomputeDemand(state, sc) {
      const portConnected = /* @__PURE__ */ new Set();
      const queue = [];
      for (const n of state.nodes) {
        if (n.kind === "port") {
          portConnected.add(n.id);
          queue.push(n.id);
        }
      }
      while (queue.length > 0) {
        const cur = queue.shift();
        for (const e of state.edges) {
          if (e.network === "none") continue;
          const next = e.from === cur ? e.to : e.to === cur ? e.from : null;
          if (next && !portConnected.has(next)) {
            portConnected.add(next);
            queue.push(next);
          }
        }
      }
      const totals = { rubber: 0, copper: 0, palm_oil: 0 };
      for (const n of state.nodes) {
        if (n.resource === "none" || n.reserves <= 0 || n.unrestStrike) continue;
        if (!portConnected.has(n.id)) continue;
        const quotaMult = n.quota === "forced" ? 1.55 : n.quota === "low" ? 0.6 : 1;
        totals[n.resource] += Math.round(n.baseOutput * quotaMult);
      }
      state.demandMet = {
        rubber: Math.min(100, Math.round(totals.rubber / Math.max(1, sc.demandTargets.rubber) * 100)),
        copper: Math.min(100, Math.round(totals.copper / Math.max(1, sc.demandTargets.copper) * 100)),
        palm_oil: Math.min(100, Math.round(totals.palm_oil / Math.max(1, sc.demandTargets.palm_oil) * 100))
      };
    }
    recomputeScore(state) {
      const avgDem = Math.round((state.demandMet.rubber + state.demandMet.copper + state.demandMet.palm_oil) / 3);
      const localCount = state.edges.filter((e) => e.network === "local").length;
      const treaties = state.rivals.filter((r) => r.treatySigned).length;
      state.score = Math.max(
        0,
        Math.round(state.sovereignty * 10 + avgDem * 4 + localCount * 45 + treaties * 80 - state.unrest * 4)
      );
    }
    finishSimulation() {
      this.state.screen = "gameover";
      const extractiveCount = this.state.edges.filter((e) => e.network === "extractive").length;
      const localCount = this.state.edges.filter((e) => e.network === "local").length;
      const avgDemandMet = Math.round(
        (this.state.demandMet.rubber + this.state.demandMet.copper + this.state.demandMet.palm_oil) / 3
      );
      const depletedNodes = this.state.nodes.filter((n) => n.resource !== "none" && n.reserves <= 0).length;
      let grade = "Contested Frontier";
      let summary = "";
      let victory = true;
      if (this.state.sovereignty <= 0) {
        grade = "Partitioned Colony";
        summary = `By ${this.state.year}, artificial imperial borders absorbed the region's autonomous polities as unchecked extraction eroded local authority.`;
        victory = false;
      } else if (this.state.unrest >= 100) {
        grade = "Basin-Wide Uprising";
        summary = `In ${this.state.year}, coercive extraction quotas ignited a general labor uprising, severing export corridors across ${this.scenario.name}.`;
        victory = false;
      } else if (this.state.sovereignty >= 70 && localCount >= extractiveCount) {
        grade = "Sovereign Modernization";
        summary = `Through 1909, your integrated local networks, highland defenses, and deft treaty diplomacy preserved regional sovereignty\u2014mirroring Ethiopia's victory at Adwa and Siam's buffer-statecraft.`;
        victory = true;
      } else if (avgDemandMet >= 60 && this.state.sovereignty >= 45) {
        grade = "Negotiated Buffer Economy";
        summary = `You balanced European industrial resource demand with targeted local infrastructure and diplomacy, avoiding total partition while weathering imperial pressure.`;
        victory = true;
      } else {
        grade = "Extractive Enclave";
        summary = `Rail corridors funneled raw materials directly to export ports while leaving interior polities fragmented across artificial colonial lines.`;
        victory = this.state.sovereignty >= 35;
      }
      const takeaway = extractiveCount > localCount ? `Historical Geography Note: Your map leaned toward extractive spoke-railways (${extractiveCount} extractive vs. ${localCount} local), which historically maximized European port exports while leaving inland regions disconnected and vulnerable to labor unrest.` : `Historical Geography Note: Your map prioritized integrated regional networks (${localCount} local vs. ${extractiveCount} extractive), which historically strengthened internal cohesion, administrative modernization, and diplomatic leverage.`;
      this.state.report = {
        title: `Historical Geographer's Report (${this.state.year})`,
        grade,
        summary,
        takeaway,
        sovereignty: this.state.sovereignty,
        unrest: this.state.unrest,
        extractiveCount,
        localCount,
        avgDemandMet,
        depletedNodes,
        victory
      };
      this.emit("sfx", victory ? "victory" : "unrest");
    }
    pushEvent(tag, message) {
      this.state.latestEvent = {
        year: this.state.year,
        tag,
        message
      };
    }
    clamp(v, min, max) {
      return Math.max(min, Math.min(max, Math.round(v)));
    }
  };

  // src/ui.ts
  var UIController = class {
    sim;
    audio;
    getScene;
    activeTab = "node";
    audioStarted = false;
    // Cached DOM references
    titleOverlay = document.getElementById("title-overlay");
    topBar = document.getElementById("top-bar");
    midRow = document.getElementById("mid-row");
    bottomBar = document.getElementById("bottom-bar");
    rightPanel = document.getElementById("right-panel");
    inspectorBody = document.getElementById("inspector-body");
    legendModal = document.getElementById("legend-modal");
    reportModal = document.getElementById("report-modal");
    hudYear = document.getElementById("hud-year");
    hudTheater = document.getElementById("hud-theater");
    hudEpoch = document.getElementById("hud-epoch");
    hudSov = document.getElementById("hud-sovereignty");
    barSov = document.getElementById("bar-sovereignty");
    hudUnrest = document.getElementById("hud-unrest");
    barUnrest = document.getElementById("bar-unrest");
    hudTreasury = document.getElementById("hud-treasury");
    hudDiplomacy = document.getElementById("hud-diplomacy");
    demRubber = document.getElementById("dem-rubber");
    demCopper = document.getElementById("dem-copper");
    demPalm = document.getElementById("dem-palm");
    dispatchTag = document.getElementById("dispatch-tag");
    dispatchText = document.getElementById("dispatch-text");
    muteBtn = document.getElementById("btn-mute");
    constructor(sim, audio, getScene) {
      this.sim = sim;
      this.audio = audio;
      this.getScene = getScene;
      this.bindEvents();
      this.sim.on("stateChanged", (st) => this.render(st));
      this.render(this.sim.state);
    }
    unlockAudioOnce() {
      if (this.audioStarted) return;
      this.audioStarted = true;
      this.audio.unlock();
      this.audio.playBgm("bgm", { loop: true, volume: 0.38, fadeMs: 600 });
    }
    bindEvents() {
      document.querySelectorAll(".scenario-card").forEach((card) => {
        card.addEventListener("click", () => {
          const id = card.dataset.scenario;
          if (!id) return;
          document.querySelectorAll(".scenario-card").forEach((c) => c.classList.remove("selected"));
          card.classList.add("selected");
          this.sim.loadScenario(id, false);
        });
      });
      document.getElementById("start-btn")?.addEventListener("click", () => {
        this.unlockAudioOnce();
        this.sim.startGame();
      });
      const openLegend = () => {
        this.legendModal.classList.add("open");
        this.audio.playSfx("click");
      };
      const closeLegend = () => {
        this.legendModal.classList.remove("open");
        this.audio.playSfx("click");
      };
      document.getElementById("title-legend-btn")?.addEventListener("click", openLegend);
      document.getElementById("btn-legend")?.addEventListener("click", openLegend);
      document.getElementById("close-legend-btn")?.addEventListener("click", closeLegend);
      document.getElementById("legend-ok-btn")?.addEventListener("click", closeLegend);
      this.muteBtn.addEventListener("click", () => {
        this.unlockAudioOnce();
        this.audio.toggleMute();
        this.muteBtn.textContent = this.audio.isMuted() ? "\u2715" : "\u266A";
      });
      document.getElementById("btn-next-turn")?.addEventListener("click", () => {
        this.unlockAudioOnce();
        this.sim.advanceEpoch();
      });
      document.querySelectorAll(".layer-toggle").forEach((btn) => {
        btn.addEventListener("click", () => {
          const layer = btn.dataset.layer;
          if (layer) this.sim.toggleLayer(layer);
        });
      });
      document.querySelectorAll(".mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.mode;
          if (mode) this.sim.setBuildMode(mode);
        });
      });
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.activeTab = btn.dataset.tab || "node";
          document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          this.renderInspector(this.sim.state);
        });
      });
      document.getElementById("mobile-drawer-toggle")?.addEventListener("click", () => {
        this.rightPanel.classList.toggle("mobile-open");
      });
      document.getElementById("btn-zoom-in")?.addEventListener("click", () => this.getScene()?.zoomBy(1.18));
      document.getElementById("btn-zoom-out")?.addEventListener("click", () => this.getScene()?.zoomBy(0.84));
      document.getElementById("btn-zoom-reset")?.addEventListener("click", () => this.getScene()?.resetView());
      document.getElementById("btn-theater-switch")?.addEventListener("click", () => this.sim.returnToTitle());
      document.getElementById("btn-replay")?.addEventListener("click", () => {
        this.reportModal.classList.remove("open");
        this.sim.loadScenario(this.sim.state.scenarioId, true);
      });
      document.getElementById("btn-change-theater")?.addEventListener("click", () => {
        this.reportModal.classList.remove("open");
        this.sim.returnToTitle();
      });
    }
    render(state) {
      const playing = state.screen === "playing";
      this.titleOverlay.classList.toggle("hidden", state.screen !== "title");
      this.topBar.classList.toggle("visible", state.screen !== "title");
      this.midRow.classList.toggle("visible", state.screen !== "title");
      this.bottomBar.classList.toggle("visible", state.screen !== "title");
      document.querySelectorAll(".scenario-card").forEach((c) => {
        c.classList.toggle("selected", c.dataset.scenario === state.scenarioId);
      });
      this.hudYear.textContent = String(state.year);
      this.hudTheater.textContent = this.sim.scenario.name;
      this.hudEpoch.textContent = `Epoch ${state.epoch} / ${state.maxEpochs}`;
      this.hudSov.textContent = String(state.sovereignty);
      this.barSov.style.width = `${state.sovereignty}%`;
      this.barSov.style.background = state.sovereignty < 30 ? "#9e2f28" : "#246662";
      this.hudUnrest.textContent = String(state.unrest);
      this.barUnrest.style.width = `${state.unrest}%`;
      this.barUnrest.style.background = state.unrest >= 60 ? "#c92a22" : "#b87e28";
      this.hudTreasury.textContent = String(state.treasury);
      this.hudDiplomacy.textContent = String(state.diplomacy);
      this.demRubber.textContent = `${state.demandMet.rubber}%`;
      this.demCopper.textContent = `${state.demandMet.copper}%`;
      this.demPalm.textContent = `${state.demandMet.palm_oil}%`;
      document.querySelectorAll(".layer-toggle").forEach((btn) => {
        const layer = btn.dataset.layer;
        const on = state.layers[layer];
        btn.classList.toggle("active", on);
        const st = btn.querySelector(".layer-status");
        if (st) st.textContent = on ? "ON" : "OFF";
      });
      const mInsp = document.getElementById("mode-inspect");
      const mExt = document.getElementById("mode-extractive");
      const mLoc = document.getElementById("mode-local");
      mInsp.classList.toggle("active-inspect", state.buildMode === "inspect");
      mExt.classList.toggle("active-extractive", state.buildMode === "extractive");
      mLoc.classList.toggle("active-local", state.buildMode === "local");
      this.dispatchTag.textContent = state.latestEvent.tag;
      this.dispatchText.textContent = state.latestEvent.message;
      this.dispatchTag.style.background = state.latestEvent.tag === "Unrest" || state.latestEvent.tag === "Depletion" ? "#9e2f28" : state.latestEvent.tag === "Treaty" || state.latestEvent.tag === "Defense" ? "#246662" : "#b87e28";
      if (playing) {
        this.renderInspector(state);
      }
      if (state.screen === "gameover" && state.report) {
        this.renderReport(state);
        this.reportModal.classList.add("open");
      } else {
        this.reportModal.classList.remove("open");
      }
    }
    renderInspector(state) {
      if (this.activeTab === "diplomacy") {
        this.renderDiplomacyTab(state);
        return;
      }
      const node = state.selectedNodeId ? this.sim.getNode(state.selectedNodeId) : void 0;
      if (!node) {
        this.inspectorBody.innerHTML = `<p style="color:var(--ink-secondary)">Click any map medallion to inspect reserves, labor stability, fortifications, or rail links.</p>`;
        return;
      }
      const edges = this.sim.getConnectedEdges(node.id);
      const kindLabel = node.kind.replace("_", " ").toUpperCase();
      let html = `
      <div class="insp-heading">
        <span>${node.name}</span>
        <span class="stat-mono" style="font-size:10px;color:var(--ink-secondary)">${kindLabel}</span>
      </div>
      <div class="insp-sub">${node.polity} \u2022 Terrain: <b>${node.terrain}</b></div>
      <p style="margin:0 0 8px 0;font-size:12.5px;color:var(--ink-secondary)">${node.description}</p>
      <div class="stat-row"><span>Defense Rating</span><span class="stat-mono">${node.defenseBonus}${node.fortified ? " (Fortified)" : ""}</span></div>
    `;
      if (node.resource !== "none") {
        html += `
        <div class="stat-row"><span>Commodity</span><span class="stat-mono">${node.resource.replace("_", " ").toUpperCase()}</span></div>
        <div class="stat-row"><span>Remaining Reserves</span><span class="stat-mono" style="color:${node.reserves <= 20 ? "#9e2f28" : "#246662"}">${node.reserves}%</span></div>
      `;
      }
      html += `<div class="action-stack">`;
      if (node.unrestStrike) {
        html += `
        <div class="action-card" style="border-color:#9e2f28;background:rgba(158,47,40,0.09)">
          <div class="action-card-head" style="color:#9e2f28"><span>\u26A0 Labor Strike Active</span></div>
          <div class="action-card-desc">Extractive rail output is halted until resolved.</div>
          <div style="display:flex;gap:5px">
            <button class="btn btn-teal" style="flex:1;font-size:11.5px" data-act="reform" data-id="${node.id}">Reform (\xA322)</button>
            <button class="btn btn-primary" style="flex:1;font-size:11.5px" data-act="suppress" data-id="${node.id}">Suppress (\xA315)</button>
          </div>
        </div>
      `;
      }
      if (node.resource !== "none") {
        const q = node.quota;
        html += `
        <div class="action-card">
          <div class="action-card-head"><span>Extraction Quota</span><span class="stat-mono">${q.toUpperCase()}</span></div>
          <div class="action-card-desc">Forced quotas boost European export &amp; \xA3 but rapidly deplete reserves and spark strikes.</div>
          <div class="quota-group">
            <button class="btn quota-btn ${q === "low" ? "active" : ""}" data-quota="low" data-id="${node.id}">Low</button>
            <button class="btn quota-btn ${q === "standard" ? "active" : ""}" data-quota="standard" data-id="${node.id}">Std</button>
            <button class="btn quota-btn ${q === "forced" ? "active" : ""}" data-quota="forced" data-id="${node.id}">Forced</button>
          </div>
        </div>
      `;
      }
      if (!node.fortified && node.kind !== "port") {
        const cost = node.terrain === "highlands" ? 28 : 36;
        html += `
        <div class="action-card">
          <div class="action-card-head"><span>Highland / Military Defense</span><span class="stat-mono">\xA3${cost}</span></div>
          <div class="action-card-desc">Deploy modernized arms &amp; bastion works to repel colonial incursions (+${node.terrain === "highlands" ? 25 : 15} Def).</div>
          <button class="btn btn-teal" style="width:100%" data-act="fortify" data-id="${node.id}">Fortify Position (\xA3${cost})</button>
        </div>
      `;
      }
      if (node.kind === "city" && !node.modernized) {
        html += `
        <div class="action-card">
          <div class="action-card-head"><span>Diplomatic Modernization</span><span class="stat-mono">\xA335</span></div>
          <div class="action-card-desc">Modernize ministries &amp; envoys (+2 Seals \u26B7, +8% Sovereignty, \u22125% Unrest).</div>
          <button class="btn btn-teal" style="width:100%" data-act="modernize" data-id="${node.id}">Modernize Capital (\xA335)</button>
        </div>
      `;
      }
      html += `<div class="dock-title" style="margin-top:6px"><span>Connected Corridors</span><span>${edges.length}</span></div>`;
      for (const edge of edges) {
        const otherId = edge.from === node.id ? edge.to : edge.from;
        const other = this.sim.getNode(otherId);
        if (!other) continue;
        const statusText = edge.network === "extractive" ? "Extractive Rail" : edge.network === "local" ? "Local Network" : "Unbuilt";
        html += `
        <div class="action-card">
          <div class="action-card-head">
            <span>\u2194 ${other.name}</span>
            <span class="stat-mono" style="font-size:10.5px">${statusText}</span>
          </div>
          <div style="display:flex;gap:5px;margin-top:4px">
            <button class="btn btn-primary" style="flex:1;font-size:11px;min-height:30px;padding:4px"
              data-edge="${edge.id}" data-kind="extractive" ${edge.network === "extractive" ? "disabled" : ""}>
              \u2550 Rail \xA3${edge.costExtractive}
            </button>
            <button class="btn btn-teal" style="flex:1;font-size:11px;min-height:30px;padding:4px"
              data-edge="${edge.id}" data-kind="local" ${edge.network === "local" ? "disabled" : ""}>
              \u223F Local \xA3${edge.costLocal}
            </button>
          </div>
        </div>
      `;
      }
      html += `</div>`;
      this.inspectorBody.innerHTML = html;
      this.inspectorBody.querySelectorAll("[data-quota]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sim.setNodeQuota(btn.dataset.id, btn.dataset.quota);
        });
      });
      this.inspectorBody.querySelectorAll("[data-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.act;
          const id = btn.dataset.id;
          if (act === "reform") this.sim.resolveStrike(id, "reform");
          else if (act === "suppress") this.sim.resolveStrike(id, "suppress");
          else if (act === "fortify") this.sim.fortifyNode(id);
          else if (act === "modernize") this.sim.modernizeCapital(id);
        });
      });
      this.inspectorBody.querySelectorAll("[data-edge]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sim.buildCorridor(btn.dataset.edge, btn.dataset.kind);
        });
      });
    }
    renderDiplomacyTab(state) {
      let html = `
      <div class="insp-heading"><span>Imperial Powers &amp; Treaties</span><span class="stat-mono">${state.diplomacy} \u26B7</span></div>
      <div class="insp-sub">Exploit inter-imperial rivalries or sign buffer-state treaties to lock contested borders.</div>
      <div class="action-stack">
    `;
      for (const rival of state.rivals) {
        html += `
        <div class="action-card">
          <div class="action-card-head">
            <span style="color:${rival.color}">${rival.name}</span>
            <span class="stat-mono">${rival.treatySigned ? "TREATY" : `Pressure ${rival.pressure}%`}</span>
          </div>
          <div class="action-card-desc">
            Sphere: ${rival.sphere}<br>
            Rival: <b>${rival.rivalryWith}</b>
          </div>
          <div style="display:flex;gap:5px">
            <button class="btn" style="flex:1;font-size:11px;min-height:30px;padding:4px"
              data-rival-act="exploit" data-rival-id="${rival.id}" ${state.diplomacy < 1 ? "disabled" : ""}>
              Exploit Rivalry (1\u26B7)
            </button>
            <button class="btn btn-teal" style="flex:1;font-size:11px;min-height:30px;padding:4px"
              data-rival-act="treaty" data-rival-id="${rival.id}" ${rival.treatySigned || state.diplomacy < 2 || state.treasury < 20 ? "disabled" : ""}>
              ${rival.treatySigned ? "Ratified \u2713" : "Buffer Treaty (2\u26B7 \xA320)"}
            </button>
          </div>
        </div>
      `;
      }
      html += `</div>`;
      this.inspectorBody.innerHTML = html;
      this.inspectorBody.querySelectorAll("[data-rival-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.rivalAct;
          const id = btn.dataset.rivalId;
          if (act === "exploit") this.sim.exploitRivalry(id);
          else if (act === "treaty") this.sim.signBufferTreaty(id);
        });
      });
    }
    renderReport(state) {
      const r = state.report;
      if (!r) return;
      document.getElementById("report-title").textContent = r.title;
      document.getElementById("report-grade").textContent = r.grade;
      document.getElementById("report-summary").textContent = r.summary;
      document.getElementById("report-takeaway").textContent = r.takeaway;
      document.getElementById("report-stats").innerHTML = `
      <div class="report-stat-box">
        <div class="report-stat-label">Final Sovereignty</div>
        <div class="report-stat-val" style="color:#246662">${r.sovereignty}%</div>
      </div>
      <div class="report-stat-box">
        <div class="report-stat-label">Labor Unrest</div>
        <div class="report-stat-val" style="color:#9e2f28">${r.unrest}%</div>
      </div>
      <div class="report-stat-box">
        <div class="report-stat-label">Rail Topology</div>
        <div class="report-stat-val">${r.extractiveCount} Ext / ${r.localCount} Loc</div>
      </div>
      <div class="report-stat-box">
        <div class="report-stat-label">Industrial Demand Met</div>
        <div class="report-stat-val">${r.avgDemandMet}%</div>
      </div>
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
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready.catch(() => void 0);
    }
    const sim = new SimulationEngine("congo");
    const audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.65,
      muteStorageKey: "borders_of_extraction_muted"
    });
    audio.load({
      bgm: "assets/audio/atlas_theme.mp3",
      click: "assets/audio/sfx_click.wav",
      rail: "assets/audio/sfx_rail.wav",
      local: "assets/audio/sfx_local.wav",
      stamp: "assets/audio/sfx_stamp.wav",
      unrest: "assets/audio/sfx_unrest.wav",
      turn: "assets/audio/sfx_turn.wav",
      victory: "assets/audio/sfx_victory.wav"
    }).catch(() => void 0);
    sim.on("sfx", (key) => {
      audio.playSfx(key);
    });
    const mapScene = new MapScene();
    mapScene.bindSimulation(sim);
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#dfd2b6",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [mapScene]
    });
    phaserGame.events.once("ready", () => {
      const canvas = phaserGame.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    new UIController(sim, audio, () => mapScene);
    window.game = {
      get state() {
        const s = sim.state;
        const selected = s.selectedNodeId ? sim.getNode(s.selectedNodeId) : s.nodes[0];
        return {
          screen: s.screen,
          score: s.score,
          lives: Math.max(0, Math.ceil(s.sovereignty / 25)),
          player: { x: selected?.x ?? 600, y: selected?.y ?? 380 },
          year: s.year,
          epoch: s.epoch,
          scenarioId: s.scenarioId,
          sovereignty: s.sovereignty,
          unrest: s.unrest,
          treasury: s.treasury,
          diplomacy: s.diplomacy,
          extractiveLines: s.edges.filter((e) => e.network === "extractive").length,
          localLines: s.edges.filter((e) => e.network === "local").length,
          layers: { ...s.layers }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapScene.update(i * 16.67, 16.67);
        }
      },
      pause() {
        phaserGame.scene.pause("MapScene");
      },
      resume() {
        phaserGame.scene.resume("MapScene");
      },
      startScenario(id) {
        sim.loadScenario(id, true);
      },
      advanceTurn() {
        sim.advanceEpoch();
      }
    };
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTJHVkhYci9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zY2VuYXJpb3MudHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBjcmVhdGVBdWRpbyB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBTaW11bGF0aW9uRW5naW5lIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFNjZW5hcmlvSWQgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyB1bmtub3duIGFzIHsgcmVuZGVyTm9kZXM/OiB7IGdldE5vZGU/OiAoazogc3RyaW5nKSA9PiBhbnkgfSB9KT8ucmVuZGVyTm9kZXM7XG4gIGNvbnN0IHN1Ym1pdHRlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1N1Ym1pdHRlclRpbGVTcHJpdGUnKTtcbiAgY29uc3QgdGV4dHVyZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdUZXh0dXJlclRpbGVTcHJpdGUnKTtcbiAgaWYgKCFzdWJtaXR0ZXIgfHwgIXRleHR1cmVyIHx8IHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQpIHJldHVybjtcbiAgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCA9IHRydWU7XG4gIGNvbnN0IG9yaWdSdW4gPSB0ZXh0dXJlci5ydW47XG4gIHRleHR1cmVyLnJ1biA9IGZ1bmN0aW9uICh0aGlzOiBhbnksIGN0eDogYW55LCBnbzogYW55LCBlbDogYW55KSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmLnUwID09PSAwICYmXG4gICAgICBmLnYwID09PSAxICYmXG4gICAgICBmLnUxID09PSAxICYmXG4gICAgICBmLnYxID09PSAwO1xuICAgIHN1Ym1pdHRlci5fcmVuZGVyT3B0aW9ucy53cmFwRnJhbWUgPSAhaHdSZXBlYXQ7XG4gICAgaWYgKGh3UmVwZWF0KSB7XG4gICAgICBjb25zdCBxID0gdGhpcy51dk1hdHJpeC5xdWFkO1xuICAgICAgcVsxXSA9IDEgLSBxWzFdO1xuICAgICAgcVszXSA9IDEgLSBxWzNdO1xuICAgICAgcVs1XSA9IDEgLSBxWzVdO1xuICAgICAgcVs3XSA9IDEgLSBxWzddO1xuICAgIH1cbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFNpbXVsYXRpb25FbmdpbmUoJ2NvbmdvJyk7XG5cbiAgY29uc3QgYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgYmdtVm9sdW1lOiAwLjM2LFxuICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICBtdXRlU3RvcmFnZUtleTogJ2JvcmRlcnNfb2ZfZXh0cmFjdGlvbl9tdXRlZCdcbiAgfSk7XG5cbiAgYXVkaW8ubG9hZCh7XG4gICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2F0bGFzX3RoZW1lLm1wMycsXG4gICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgcmFpbDogJ2Fzc2V0cy9hdWRpby9zZnhfcmFpbC53YXYnLFxuICAgIGxvY2FsOiAnYXNzZXRzL2F1ZGlvL3NmeF9sb2NhbC53YXYnLFxuICAgIHN0YW1wOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGFtcC53YXYnLFxuICAgIHVucmVzdDogJ2Fzc2V0cy9hdWRpby9zZnhfdW5yZXN0LndhdicsXG4gICAgdHVybjogJ2Fzc2V0cy9hdWRpby9zZnhfdHVybi53YXYnLFxuICAgIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2J1xuICB9KS5jYXRjaCgoKSA9PiB1bmRlZmluZWQpO1xuXG4gIHNpbS5vbignc2Z4JywgKGtleTogc3RyaW5nKSA9PiB7XG4gICAgYXVkaW8ucGxheVNmeChrZXkpO1xuICB9KTtcblxuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuICBtYXBTY2VuZS5iaW5kU2ltdWxhdGlvbihzaW0pO1xuXG4gIGNvbnN0IHBoYXNlckdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZGZkMmI2JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0XG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJ1xuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0XG4gICAgfSxcbiAgICBzY2VuZTogW21hcFNjZW5lXVxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgcGhhc2VyR2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gcGhhc2VyR2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIG5ldyBVSUNvbnRyb2xsZXIoc2ltLCBhdWRpbywgKCkgPT4gbWFwU2NlbmUpO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHMgPSBzaW0uc3RhdGU7XG4gICAgICBjb25zdCBzZWxlY3RlZCA9IHMuc2VsZWN0ZWROb2RlSWQgPyBzaW0uZ2V0Tm9kZShzLnNlbGVjdGVkTm9kZUlkKSA6IHMubm9kZXNbMF07XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IHMuc2NyZWVuLFxuICAgICAgICBzY29yZTogcy5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbChzLnNvdmVyZWlnbnR5IC8gMjUpKSxcbiAgICAgICAgcGxheWVyOiB7IHg6IHNlbGVjdGVkPy54ID8/IDYwMCwgeTogc2VsZWN0ZWQ/LnkgPz8gMzgwIH0sXG4gICAgICAgIHllYXI6IHMueWVhcixcbiAgICAgICAgZXBvY2g6IHMuZXBvY2gsXG4gICAgICAgIHNjZW5hcmlvSWQ6IHMuc2NlbmFyaW9JZCxcbiAgICAgICAgc292ZXJlaWdudHk6IHMuc292ZXJlaWdudHksXG4gICAgICAgIHVucmVzdDogcy51bnJlc3QsXG4gICAgICAgIHRyZWFzdXJ5OiBzLnRyZWFzdXJ5LFxuICAgICAgICBkaXBsb21hY3k6IHMuZGlwbG9tYWN5LFxuICAgICAgICBleHRyYWN0aXZlTGluZXM6IHMuZWRnZXMuZmlsdGVyKChlKSA9PiBlLm5ldHdvcmsgPT09ICdleHRyYWN0aXZlJykubGVuZ3RoLFxuICAgICAgICBsb2NhbExpbmVzOiBzLmVkZ2VzLmZpbHRlcigoZSkgPT4gZS5uZXR3b3JrID09PSAnbG9jYWwnKS5sZW5ndGgsXG4gICAgICAgIGxheWVyczogeyAuLi5zLmxheWVycyB9XG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIG1hcFNjZW5lLnVwZGF0ZShpICogMTYuNjcsIDE2LjY3KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5wYXVzZSgnTWFwU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHBoYXNlckdhbWUuc2NlbmUucmVzdW1lKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRTY2VuYXJpbyhpZDogU2NlbmFyaW9JZCkge1xuICAgICAgc2ltLmxvYWRTY2VuYXJpbyhpZCwgdHJ1ZSk7XG4gICAgfSxcbiAgICBhZHZhbmNlVHVybigpIHtcbiAgICAgIHNpbS5hZHZhbmNlRXBvY2goKTtcbiAgICB9XG4gIH07XG59XG5cbmJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBTaW11bGF0aW9uRW5naW5lIH0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBDb3JyaWRvckVkZ2UsIE1hcE5vZGUsIFJlc291cmNlVHlwZSwgU2NlbmFyaW9EYXRhLCBTaW11bGF0aW9uU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IEFUTEFTX1cgPSAxMjAwO1xuY29uc3QgQVRMQVNfSCA9IDc2MDtcblxuY29uc3QgSUNPTl9LRVlfQllfS0lORDogUmVjb3JkPE1hcE5vZGVbJ2tpbmQnXSwgc3RyaW5nPiA9IHtcbiAgbWluZV9jb3BwZXI6ICdpY29uX21pbmVfY29wcGVyJyxcbiAgcnViYmVyOiAnaWNvbl9ydWJiZXInLFxuICBwYWxtX29pbDogJ2ljb25fcGFsbV9vaWwnLFxuICBwb3J0OiAnaWNvbl9wb3J0JyxcbiAgY2l0eTogJ2ljb25fY2l0eScsXG4gIGZvcnQ6ICdpY29uX2ZvcnQnXG59O1xuXG5jb25zdCBSRVNPVVJDRV9DT0xPUlM6IFJlY29yZDxSZXNvdXJjZVR5cGUsIG51bWJlcj4gPSB7XG4gIHJ1YmJlcjogMHg0ZjcwMzYsXG4gIGNvcHBlcjogMHhiMzVkMmUsXG4gIHBhbG1fb2lsOiAweGM5OGIyNCxcbiAgbm9uZTogMHgyNDY2NjJcbn07XG5cbmludGVyZmFjZSBOb2RlVmlzdWFsIHtcbiAgaWQ6IHN0cmluZztcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBsYWJlbEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGxhYmVsVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogU2ltdWxhdGlvbkVuZ2luZTtcbiAgcHJpdmF0ZSBiYWNrZHJvcCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIG9jZWFuR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHRlcnJhaW5HZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaW5kaWdlbm91c0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjb2xvbmlhbEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByYWlsR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZsb3dHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY29tcGFzcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcblxuICBwcml2YXRlIG1hcExhYmVsczogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXSA9IFtdO1xuICBwcml2YXRlIGluZGlnZW5vdXNMYWJlbHM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcbiAgcHJpdmF0ZSBjb2xvbmlhbExhYmVsczogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXSA9IFtdO1xuICBwcml2YXRlIG5vZGVWaXN1YWxzOiBNYXA8c3RyaW5nLCBOb2RlVmlzdWFsPiA9IG5ldyBNYXAoKTtcblxuICBwcml2YXRlIGZsb3dQaGFzZSA9IDA7XG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdTdGFydFggPSAwO1xuICBwcml2YXRlIGRyYWdTdGFydFkgPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0WCA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRZID0gMDtcbiAgcHJpdmF0ZSBkcmFnTW92ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiYXNlWm9vbSA9IDE7XG4gIHByaXZhdGUgdXNlclpvb21GYWN0b3IgPSAxO1xuXG4gIHByaXZhdGUgb25TdGF0ZUNoYW5nZWRCb3VuZCA9ICgpID0+IHRoaXMucmVmcmVzaFZpc3VhbHMoKTtcbiAgcHJpdmF0ZSBvblNjZW5hcmlvQ2hhbmdlZEJvdW5kID0gKCkgPT4gdGhpcy5yZWJ1aWxkU2NlbmFyaW9MYXllcnMoKTtcbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kID0gKCkgPT4gdGhpcy5hcHBseUNhbWVyYUxheW91dCgpO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRTaW11bGF0aW9uKHNpbTogU2ltdWxhdGlvbkVuZ2luZSk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwYXJjaG1lbnRfYXRsYXMnLCAnYXNzZXRzL2JhY2tncm91bmRzL3BhcmNobWVudF9hdGxhcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ljb25fbWluZV9jb3BwZXInLCAnYXNzZXRzL3Nwcml0ZXMvaWNvbl9taW5lX2NvcHBlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ljb25fcnViYmVyJywgJ2Fzc2V0cy9zcHJpdGVzL2ljb25fcnViYmVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaWNvbl9wYWxtX29pbCcsICdhc3NldHMvc3ByaXRlcy9pY29uX3BhbG1fb2lsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaWNvbl9wb3J0JywgJ2Fzc2V0cy9zcHJpdGVzL2ljb25fcG9ydC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ljb25fY2l0eScsICdhc3NldHMvc3ByaXRlcy9pY29uX2NpdHkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpY29uX2ZvcnQnLCAnYXNzZXRzL3Nwcml0ZXMvaWNvbl9mb3J0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY29tcGFzc19yb3NlJywgJ2Fzc2V0cy9zcHJpdGVzL2NvbXBhc3Nfcm9zZS5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5mbG93UGhhc2UgPSAwO1xuICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgIHRoaXMuZHJhZ01vdmVkID0gZmFsc2U7XG4gICAgdGhpcy5kcmFnU3RhcnRYID0gMDtcbiAgICB0aGlzLmRyYWdTdGFydFkgPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRYID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0WSA9IDA7XG4gICAgdGhpcy51c2VyWm9vbUZhY3RvciA9IDE7XG4gICAgdGhpcy5ub2RlVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMubWFwTGFiZWxzID0gW107XG4gICAgdGhpcy5pbmRpZ2Vub3VzTGFiZWxzID0gW107XG4gICAgdGhpcy5jb2xvbmlhbExhYmVscyA9IFtdO1xuXG4gICAgLy8gU2VhbWxlc3MgcGFyY2htZW50IGJhY2tkcm9wIGNvdmVyaW5nIHdpZGUgcGFuIGJvdW5kc1xuICAgIHRoaXMuYmFja2Ryb3AgPSB0aGlzLmFkZC50aWxlU3ByaXRlKEFUTEFTX1cgLyAyLCBBVExBU19IIC8gMiwgMzIwMCwgMjIwMCwgJ3BhcmNobWVudF9hdGxhcycpO1xuICAgIHRoaXMuYmFja2Ryb3Auc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBMYXllcmVkIGdyYXBoaWNzIHN0YWNrXG4gICAgdGhpcy5vY2VhbkdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy50ZXJyYWluR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcbiAgICB0aGlzLmluZGlnZW5vdXNHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDYpO1xuICAgIHRoaXMuY29sb25pYWxHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDgpO1xuICAgIHRoaXMucmFpbEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTApO1xuICAgIHRoaXMuZmxvd0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTIpO1xuXG4gICAgdGhpcy5jb21wYXNzID0gdGhpcy5hZGQuaW1hZ2UoMTE4LCBBVExBU19IIC0gMTEwLCAnY29tcGFzc19yb3NlJyk7XG4gICAgdGhpcy5jb21wYXNzLnNldFNjYWxlKDAuNDYpO1xuICAgIHRoaXMuY29tcGFzcy5zZXRBbHBoYSgwLjg0KTtcbiAgICB0aGlzLmNvbXBhc3Muc2V0RGVwdGgoMTQpO1xuXG4gICAgdGhpcy5zZXR1cENhbWVyYUNvbnRyb2xzKCk7XG4gICAgdGhpcy5yZWJ1aWxkU2NlbmFyaW9MYXllcnMoKTtcbiAgICB0aGlzLmFwcGx5Q2FtZXJhTGF5b3V0KCk7XG5cbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLm9uU3RhdGVDaGFuZ2VkQm91bmQpO1xuICAgICAgdGhpcy5zaW0ub24oJ3NjZW5hcmlvQ2hhbmdlZCcsIHRoaXMub25TY2VuYXJpb0NoYW5nZWRCb3VuZCk7XG4gICAgfVxuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgICB0aGlzLnNpbS5vZmYoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCk7XG4gICAgICAgIHRoaXMuc2ltLm9mZignc2NlbmFyaW9DaGFuZ2VkJywgdGhpcy5vblNjZW5hcmlvQ2hhbmdlZEJvdW5kKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSwgNTApIC8gMTAwMDtcbiAgICB0aGlzLmZsb3dQaGFzZSA9ICh0aGlzLmZsb3dQaGFzZSArIGR0ICogMC40MikgJSAxO1xuICAgIHRoaXMuZHJhd0FuaW1hdGVkRmxvd3MoKTtcbiAgICB0aGlzLnVwZGF0ZU5vZGVQdWxzZSgpO1xuICB9XG5cbiAgcHVibGljIHpvb21CeShmYWN0b3I6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudXNlclpvb21GYWN0b3IgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnVzZXJab29tRmFjdG9yICogZmFjdG9yLCAwLjc1LCAyLjEpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFpvb20odGhpcy5iYXNlWm9vbSAqIHRoaXMudXNlclpvb21GYWN0b3IpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0VmlldygpOiB2b2lkIHtcbiAgICB0aGlzLnVzZXJab29tRmFjdG9yID0gMTtcbiAgICB0aGlzLmFwcGx5Q2FtZXJhTGF5b3V0KCk7XG4gIH1cblxuICBwcml2YXRlIHNldHVwQ2FtZXJhQ29udHJvbHMoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgY2FtLnNldEJvdW5kcygtMzAwLCAtMjAwLCBBVExBU19XICsgNjAwLCBBVExBU19IICsgNDAwKTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IHBvaW50ZXIueTtcbiAgICAgIHRoaXMuY2FtU3RhcnRYID0gY2FtLnNjcm9sbFg7XG4gICAgICB0aGlzLmNhbVN0YXJ0WSA9IGNhbS5zY3JvbGxZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8ICFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICBjb25zdCBkeSA9IHBvaW50ZXIueSAtIHRoaXMuZHJhZ1N0YXJ0WTtcbiAgICAgIGlmIChNYXRoLmh5cG90KGR4LCBkeSkgPiA3KSB7XG4gICAgICAgIHRoaXMuZHJhZ01vdmVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmRyYWdNb3ZlZCkge1xuICAgICAgICBjYW0uc2Nyb2xsWCA9IHRoaXMuY2FtU3RhcnRYIC0gZHggLyBjYW0uem9vbTtcbiAgICAgICAgY2FtLnNjcm9sbFkgPSB0aGlzLmNhbVN0YXJ0WSAtIGR5IC8gY2FtLnpvb207XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3doZWVsJywgKF9wb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlciwgX2dvczogdW5rbm93bltdLCBfZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4ge1xuICAgICAgY29uc3QgZmFjdG9yID0gZHkgPiAwID8gMC45MiA6IDEuMDk7XG4gICAgICB0aGlzLnpvb21CeShmYWN0b3IpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseUNhbWVyYUxheW91dCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY2FtZXJhcyB8fCAhdGhpcy5jYW1lcmFzLm1haW4pIHJldHVybjtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgLy8gQWNjb3VudCBmb3IgdG9wL2JvdHRvbSBiYXJzIGFuZCBzaWRlIGRvY2tzIG9uIHdpZGUgc2NyZWVuc1xuICAgIGNvbnN0IHVzYWJsZVcgPSB3ID4gOTAwID8gTWF0aC5tYXgoNDYwLCB3IC0gNDQwKSA6IE1hdGgubWF4KDMyMCwgdyAtIDEyMCk7XG4gICAgY29uc3QgdXNhYmxlSCA9IE1hdGgubWF4KDI2MCwgaCAtIDExNSk7XG5cbiAgICB0aGlzLmJhc2Vab29tID0gTWF0aC5taW4odXNhYmxlVyAvIEFUTEFTX1csIHVzYWJsZUggLyBBVExBU19IKSAqIDEuMDQ7XG4gICAgdGhpcy5iYXNlWm9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuYmFzZVpvb20sIDAuMzYsIDEuMzUpO1xuXG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgY2FtLnNldFpvb20odGhpcy5iYXNlWm9vbSAqIHRoaXMudXNlclpvb21GYWN0b3IpO1xuICAgIC8vIFNsaWdodGx5IG9mZnNldCBjZW50ZXIgaG9yaXpvbnRhbGx5IG9uIHdpZGUgc2NyZWVucyBzbyB0aGUgbWFwIHNpdHMgY2VudGVyZWQgYmV0d2VlbiBsZWZ0IGRvY2sgJiByaWdodCBpbnNwZWN0b3JcbiAgICBjb25zdCBvZmZzZXRYID0gdyA+IDkwMCA/IDQ1IDogMDtcbiAgICBjYW0uY2VudGVyT24oQVRMQVNfVyAvIDIgKyBvZmZzZXRYLCBBVExBU19IIC8gMiArIDgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckR5bmFtaWNMYWJlbHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCB0IG9mIHRoaXMubWFwTGFiZWxzKSB0LmRlc3Ryb3koKTtcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy5pbmRpZ2Vub3VzTGFiZWxzKSB0LmRlc3Ryb3koKTtcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy5jb2xvbmlhbExhYmVscykgdC5kZXN0cm95KCk7XG4gICAgdGhpcy5tYXBMYWJlbHMgPSBbXTtcbiAgICB0aGlzLmluZGlnZW5vdXNMYWJlbHMgPSBbXTtcbiAgICB0aGlzLmNvbG9uaWFsTGFiZWxzID0gW107XG5cbiAgICBmb3IgKGNvbnN0IG52IG9mIHRoaXMubm9kZVZpc3VhbHMudmFsdWVzKCkpIHtcbiAgICAgIG52LmNvbnRhaW5lci5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMubm9kZVZpc3VhbHMuY2xlYXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVidWlsZFNjZW5hcmlvTGF5ZXJzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zaW0pIHJldHVybjtcbiAgICB0aGlzLmNsZWFyRHluYW1pY0xhYmVscygpO1xuXG4gICAgY29uc3Qgc2MgPSB0aGlzLnNpbS5zY2VuYXJpbztcbiAgICB0aGlzLmRyYXdCYXNlR2VvZ3JhcGh5KHNjKTtcbiAgICB0aGlzLmJ1aWxkTm9kZVNwcml0ZXModGhpcy5zaW0uc3RhdGUpO1xuICAgIHRoaXMucmVmcmVzaFZpc3VhbHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Jhc2VHZW9ncmFwaHkoc2M6IFNjZW5hcmlvRGF0YSk6IHZvaWQge1xuICAgIHRoaXMub2NlYW5HZnguY2xlYXIoKTtcbiAgICB0aGlzLnRlcnJhaW5HZnguY2xlYXIoKTtcblxuICAgIC8vIFN1YnRsZSBvY2VhbiB3YXRlcmNvbG9yIHdhc2ggb3ZlciB0aGUgcGFyY2htZW50XG4gICAgdGhpcy5vY2VhbkdmeC5maWxsU3R5bGUoMHhiOWM3YzQsIDAuNDQpO1xuICAgIHRoaXMub2NlYW5HZnguZmlsbFJlY3QoLTMwMCwgLTIwMCwgQVRMQVNfVyArIDYwMCwgQVRMQVNfSCArIDQwMCk7XG5cbiAgICAvLyBEcmF3IGxhbmRtYXNzIHBhcmNobWVudCBzaGFwZXMgd2l0aCBhbnRpcXVlIGRvdWJsZSBjb2FzdGFsIGluayBvdXRsaW5lXG4gICAgZm9yIChjb25zdCBmZWF0IG9mIHNjLnRvcG9ncmFwaHkpIHtcbiAgICAgIGlmIChmZWF0LmtpbmQgPT09ICdsYW5kbWFzcycpIHtcbiAgICAgICAgY29uc3QgcHRzID0gZmVhdC5wb2ludHMubWFwKChbeCwgeV0pID0+IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHgsIHkpKTtcbiAgICAgICAgLy8gQ29hc3RhbCBiYXRoeW1ldHJ5IGhhbG9cbiAgICAgICAgdGhpcy5vY2VhbkdmeC5saW5lU3R5bGUoMTQsIDB4OGVhM2EyLCAwLjMyKTtcbiAgICAgICAgdGhpcy5zdHJva2VQb2x5Z29uKHRoaXMub2NlYW5HZngsIHB0cyk7XG4gICAgICAgIHRoaXMub2NlYW5HZngubGluZVN0eWxlKDYsIDB4NmU4NTg2LCAwLjM1KTtcbiAgICAgICAgdGhpcy5zdHJva2VQb2x5Z29uKHRoaXMub2NlYW5HZngsIHB0cyk7XG5cbiAgICAgICAgLy8gV2FybSBwYXJjaG1lbnQgbGFuZCBmaWxsXG4gICAgICAgIHRoaXMub2NlYW5HZnguZmlsbFN0eWxlKDB4ZWFkZmM2LCAwLjk0KTtcbiAgICAgICAgdGhpcy5vY2VhbkdmeC5maWxsUG9pbnRzKHB0cywgdHJ1ZSk7XG5cbiAgICAgICAgLy8gQ3Jpc3AgZW5ncmF2ZWQgY29hc3RsaW5lXG4gICAgICAgIHRoaXMub2NlYW5HZngubGluZVN0eWxlKDIuNSwgMHg1MjQwMmUsIDAuODUpO1xuICAgICAgICB0aGlzLnN0cm9rZVBvbHlnb24odGhpcy5vY2VhbkdmeCwgcHRzKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUZXJyYWluIGZlYXR1cmVzIChkcmF3biBvbnRvIHRlcnJhaW5HZnggc28gVGVycmFpbiB0b2dnbGUgY29udHJvbHMgdmlzaWJpbGl0eSlcbiAgICBmb3IgKGNvbnN0IGZlYXQgb2Ygc2MudG9wb2dyYXBoeSkge1xuICAgICAgY29uc3QgcHRzID0gZmVhdC5wb2ludHMubWFwKChbeCwgeV0pID0+IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHgsIHkpKTtcbiAgICAgIGlmIChmZWF0LmtpbmQgPT09ICdqdW5nbGUnKSB7XG4gICAgICAgIHRoaXMudGVycmFpbkdmeC5maWxsU3R5bGUoMHg2ZTg0NTUsIDAuMjQpO1xuICAgICAgICB0aGlzLnRlcnJhaW5HZnguZmlsbFBvaW50cyhwdHMsIHRydWUpO1xuICAgICAgICB0aGlzLnRlcnJhaW5HZngubGluZVN0eWxlKDEuNSwgMHg0ZjYzMzksIDAuNCk7XG4gICAgICAgIHRoaXMuc3Ryb2tlUG9seWdvbih0aGlzLnRlcnJhaW5HZngsIHB0cyk7XG4gICAgICAgIHRoaXMuZHJhd0Nhbm9weUhhdGNoKGZlYXQucG9pbnRzKTtcbiAgICAgIH0gZWxzZSBpZiAoZmVhdC5raW5kID09PSAnbW91bnRhaW4nKSB7XG4gICAgICAgIHRoaXMudGVycmFpbkdmeC5maWxsU3R5bGUoMHg5YTgyNjMsIDAuMjUpO1xuICAgICAgICB0aGlzLnRlcnJhaW5HZnguZmlsbFBvaW50cyhwdHMsIHRydWUpO1xuICAgICAgICB0aGlzLmRyYXdNb3VudGFpblBlYWtzKGZlYXQucG9pbnRzKTtcbiAgICAgIH0gZWxzZSBpZiAoZmVhdC5raW5kID09PSAnbGFrZScpIHtcbiAgICAgICAgdGhpcy50ZXJyYWluR2Z4LmZpbGxTdHlsZSgweDg4YTVhOCwgMC42NSk7XG4gICAgICAgIHRoaXMudGVycmFpbkdmeC5maWxsUG9pbnRzKHB0cywgdHJ1ZSk7XG4gICAgICAgIHRoaXMudGVycmFpbkdmeC5saW5lU3R5bGUoMS41LCAweDRiNjQ2NiwgMC43KTtcbiAgICAgICAgdGhpcy5zdHJva2VQb2x5Z29uKHRoaXMudGVycmFpbkdmeCwgcHRzKTtcbiAgICAgIH0gZWxzZSBpZiAoZmVhdC5raW5kID09PSAncml2ZXInKSB7XG4gICAgICAgIHRoaXMudGVycmFpbkdmeC5saW5lU3R5bGUoNSwgMHg2Zjk0OWEsIDAuNzIpO1xuICAgICAgICB0aGlzLnRlcnJhaW5HZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIGZlYXQucG9pbnRzLmZvckVhY2goKFt4LCB5XSwgaWR4KSA9PiB7XG4gICAgICAgICAgaWYgKGlkeCA9PT0gMCkgdGhpcy50ZXJyYWluR2Z4Lm1vdmVUbyh4LCB5KTtcbiAgICAgICAgICBlbHNlIHRoaXMudGVycmFpbkdmeC5saW5lVG8oeCwgeSk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnRlcnJhaW5HZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgICB0aGlzLnRlcnJhaW5HZngubGluZVN0eWxlKDEuOCwgMHhiOGQxZDQsIDAuNTUpO1xuICAgICAgICB0aGlzLnRlcnJhaW5HZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIGZlYXQucG9pbnRzLmZvckVhY2goKFt4LCB5XSwgaWR4KSA9PiB7XG4gICAgICAgICAgaWYgKGlkeCA9PT0gMCkgdGhpcy50ZXJyYWluR2Z4Lm1vdmVUbyh4LCB5KTtcbiAgICAgICAgICBlbHNlIHRoaXMudGVycmFpbkdmeC5saW5lVG8oeCwgeSk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnRlcnJhaW5HZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuXG4gICAgICBpZiAoZmVhdC5sYWJlbCAmJiBmZWF0LnBvaW50cy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IGN4ID0gZmVhdC5wb2ludHMucmVkdWNlKChzLCBwKSA9PiBzICsgcFswXSwgMCkgLyBmZWF0LnBvaW50cy5sZW5ndGg7XG4gICAgICAgIGNvbnN0IGN5ID0gZmVhdC5wb2ludHMucmVkdWNlKChzLCBwKSA9PiBzICsgcFsxXSwgMCkgLyBmZWF0LnBvaW50cy5sZW5ndGg7XG4gICAgICAgIGNvbnN0IGxibCA9IHRoaXMuYWRkLnRleHQoY3gsIGN5LCBmZWF0LmxhYmVsLnRvVXBwZXJDYXNlKCksIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2l0YWxpYycsXG4gICAgICAgICAgY29sb3I6ICcjNWE0YTM4JyxcbiAgICAgICAgICBsZXR0ZXJTcGFjaW5nOiAyXG4gICAgICAgIH0pO1xuICAgICAgICBsYmwuc2V0T3JpZ2luKDAuNSk7XG4gICAgICAgIGxibC5zZXRBbHBoYSgwLjc1KTtcbiAgICAgICAgbGJsLnNldERlcHRoKDUpO1xuICAgICAgICB0aGlzLm1hcExhYmVscy5wdXNoKGxibCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRW5ncmF2ZWQgYXRsYXMgZnJhbWUgYm9yZGVyXG4gICAgdGhpcy5vY2VhbkdmeC5saW5lU3R5bGUoMywgMHg2ZTU1MzksIDAuNjUpO1xuICAgIHRoaXMub2NlYW5HZnguc3Ryb2tlUmVjdCgyNiwgMjYsIEFUTEFTX1cgLSA1MiwgQVRMQVNfSCAtIDUyKTtcbiAgICB0aGlzLm9jZWFuR2Z4LmxpbmVTdHlsZSgxLCAweDZlNTUzOSwgMC40NSk7XG4gICAgdGhpcy5vY2VhbkdmeC5zdHJva2VSZWN0KDM0LCAzNCwgQVRMQVNfVyAtIDY4LCBBVExBU19IIC0gNjgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3TW91bnRhaW5QZWFrcyhwb2ludHM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+KTogdm9pZCB7XG4gICAgY29uc3QgbWluWCA9IE1hdGgubWluKC4uLnBvaW50cy5tYXAoKHApID0+IHBbMF0pKTtcbiAgICBjb25zdCBtYXhYID0gTWF0aC5tYXgoLi4ucG9pbnRzLm1hcCgocCkgPT4gcFswXSkpO1xuICAgIGNvbnN0IG1pblkgPSBNYXRoLm1pbiguLi5wb2ludHMubWFwKChwKSA9PiBwWzFdKSk7XG4gICAgY29uc3QgbWF4WSA9IE1hdGgubWF4KC4uLnBvaW50cy5tYXAoKHApID0+IHBbMV0pKTtcblxuICAgIHRoaXMudGVycmFpbkdmeC5saW5lU3R5bGUoMS42LCAweDVjNDYzMiwgMC42KTtcbiAgICBmb3IgKGxldCB5ID0gbWluWSArIDI2OyB5IDwgbWF4WSAtIDE4OyB5ICs9IDM0KSB7XG4gICAgICBmb3IgKGxldCB4ID0gbWluWCArIDI2OyB4IDwgbWF4WCAtIDI0OyB4ICs9IDQyKSB7XG4gICAgICAgIGNvbnN0IGppdHRlclggPSAoKHggKiAxMyArIHkgKiA3KSAlIDE1KSAtIDc7XG4gICAgICAgIGNvbnN0IHB4ID0geCArIGppdHRlclg7XG4gICAgICAgIHRoaXMudGVycmFpbkdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy50ZXJyYWluR2Z4Lm1vdmVUbyhweCAtIDEzLCB5ICsgOCk7XG4gICAgICAgIHRoaXMudGVycmFpbkdmeC5saW5lVG8ocHgsIHkgLSA5KTtcbiAgICAgICAgdGhpcy50ZXJyYWluR2Z4LmxpbmVUbyhweCArIDEzLCB5ICsgOCk7XG4gICAgICAgIHRoaXMudGVycmFpbkdmeC5zdHJva2VQYXRoKCk7XG4gICAgICAgIC8vIFJpZ2h0IHNsb3BlIHNoYWRvdyBoYXRjaGluZ1xuICAgICAgICB0aGlzLnRlcnJhaW5HZngubGluZVN0eWxlKDEsIDB4NWM0NjMyLCAwLjM1KTtcbiAgICAgICAgdGhpcy50ZXJyYWluR2Z4LmxpbmVCZXR3ZWVuKHB4LCB5IC0gOSwgcHggKyA1LCB5ICsgNyk7XG4gICAgICAgIHRoaXMudGVycmFpbkdmeC5saW5lU3R5bGUoMS42LCAweDVjNDYzMiwgMC42KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdDYW5vcHlIYXRjaChwb2ludHM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+KTogdm9pZCB7XG4gICAgY29uc3QgbWluWCA9IE1hdGgubWluKC4uLnBvaW50cy5tYXAoKHApID0+IHBbMF0pKTtcbiAgICBjb25zdCBtYXhYID0gTWF0aC5tYXgoLi4ucG9pbnRzLm1hcCgocCkgPT4gcFswXSkpO1xuICAgIGNvbnN0IG1pblkgPSBNYXRoLm1pbiguLi5wb2ludHMubWFwKChwKSA9PiBwWzFdKSk7XG4gICAgY29uc3QgbWF4WSA9IE1hdGgubWF4KC4uLnBvaW50cy5tYXAoKHApID0+IHBbMV0pKTtcblxuICAgIHRoaXMudGVycmFpbkdmeC5saW5lU3R5bGUoMS4yLCAweDQ1NWMzMywgMC40Mik7XG4gICAgZm9yIChsZXQgeSA9IG1pblkgKyAyMjsgeSA8IG1heFkgLSAxODsgeSArPSAzMCkge1xuICAgICAgZm9yIChsZXQgeCA9IG1pblggKyAyNDsgeCA8IG1heFggLSAyMDsgeCArPSAzNikge1xuICAgICAgICBjb25zdCBveCA9ICgoeCAqIDExICsgeSAqIDUpICUgMTQpIC0gNztcbiAgICAgICAgdGhpcy50ZXJyYWluR2Z4LnN0cm9rZUNpcmNsZSh4ICsgb3gsIHksIDYpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Ryb2tlUG9seWdvbihnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgcHRzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0+KTogdm9pZCB7XG4gICAgaWYgKHB0cy5sZW5ndGggPCAyKSByZXR1cm47XG4gICAgZ2Z4LmJlZ2luUGF0aCgpO1xuICAgIGdmeC5tb3ZlVG8ocHRzWzBdLngsIHB0c1swXS55KTtcbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IHB0cy5sZW5ndGg7IGkrKykge1xuICAgICAgZ2Z4LmxpbmVUbyhwdHNbaV0ueCwgcHRzW2ldLnkpO1xuICAgIH1cbiAgICBnZnguY2xvc2VQYXRoKCk7XG4gICAgZ2Z4LnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGROb2RlU3ByaXRlcyhzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHN0YXRlLm5vZGVzKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIobm9kZS54LCBub2RlLnkpO1xuICAgICAgY29udGFpbmVyLnNldERlcHRoKDE2KTtcblxuICAgICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCBJQ09OX0tFWV9CWV9LSU5EW25vZGUua2luZF0pO1xuICAgICAgc3ByaXRlLnNldFNjYWxlKDAuMjQpOyAvLyAyNTYgKiAwLjI0IFx1MjI0OCA2MXB4IGNyaXNwIG1pcG1hcHBlZCBtZWRhbGxpb25cbiAgICAgIHNwcml0ZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5kcmFnTW92ZWQpIHJldHVybjtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0Tm9kZShub2RlLmlkKTtcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBsYWJlbFRleHQgPSB0aGlzLmFkZC50ZXh0KDAsIDM4LCBub2RlLm5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMyNzFlMTUnXG4gICAgICB9KTtcbiAgICAgIGxhYmVsVGV4dC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb25zdCBwYWRYID0gNztcbiAgICAgIGNvbnN0IGJ3ID0gbGFiZWxUZXh0LndpZHRoICsgcGFkWCAqIDI7XG4gICAgICBjb25zdCBiaCA9IDE5O1xuICAgICAgY29uc3QgbGFiZWxCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBsYWJlbEJnLmZpbGxTdHlsZSgweGY2ZWZkZSwgMC45KTtcbiAgICAgIGxhYmVsQmcuZmlsbFJvdW5kZWRSZWN0KC1idyAvIDIsIDM4IC0gYmggLyAyLCBidywgYmgsIDMpO1xuICAgICAgbGFiZWxCZy5saW5lU3R5bGUoMSwgMHg4YzcwNDgsIDAuNyk7XG4gICAgICBsYWJlbEJnLnN0cm9rZVJvdW5kZWRSZWN0KC1idyAvIDIsIDM4IC0gYmggLyAyLCBidywgYmgsIDMpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtyaW5nLCBzcHJpdGUsIGxhYmVsQmcsIGxhYmVsVGV4dF0pO1xuICAgICAgdGhpcy5ub2RlVmlzdWFscy5zZXQobm9kZS5pZCwge1xuICAgICAgICBpZDogbm9kZS5pZCxcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIHJpbmcsXG4gICAgICAgIGxhYmVsQmcsXG4gICAgICAgIGxhYmVsVGV4dFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoVmlzdWFscygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltIHx8ICF0aGlzLmluZGlnZW5vdXNHZngpIHJldHVybjtcbiAgICBjb25zdCBzdGF0ZSA9IHRoaXMuc2ltLnN0YXRlO1xuICAgIGNvbnN0IHNjID0gdGhpcy5zaW0uc2NlbmFyaW87XG5cbiAgICAvLyAxLiBUZXJyYWluIHZpc2liaWxpdHlcbiAgICB0aGlzLnRlcnJhaW5HZnguc2V0VmlzaWJsZShzdGF0ZS5sYXllcnMudGVycmFpbik7XG4gICAgZm9yIChjb25zdCBsYmwgb2YgdGhpcy5tYXBMYWJlbHMpIGxibC5zZXRWaXNpYmxlKHN0YXRlLmxheWVycy50ZXJyYWluKTtcblxuICAgIC8vIDIuIEluZGlnZW5vdXMgYm9yZGVyc1xuICAgIHRoaXMuaW5kaWdlbm91c0dmeC5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgdCBvZiB0aGlzLmluZGlnZW5vdXNMYWJlbHMpIHQuZGVzdHJveSgpO1xuICAgIHRoaXMuaW5kaWdlbm91c0xhYmVscyA9IFtdO1xuXG4gICAgaWYgKHN0YXRlLmxheWVycy5pbmRpZ2Vub3VzKSB7XG4gICAgICBmb3IgKGNvbnN0IHJlZyBvZiBzYy5pbmRpZ2Vub3VzUmVnaW9ucykge1xuICAgICAgICBjb25zdCBwdHMgPSByZWcucG9pbnRzLm1hcCgoW3gsIHldKSA9PiBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMih4LCB5KSk7XG4gICAgICAgIHRoaXMuaW5kaWdlbm91c0dmeC5maWxsU3R5bGUocmVnLmNvbG9yLCAwLjE2KTtcbiAgICAgICAgdGhpcy5pbmRpZ2Vub3VzR2Z4LmZpbGxQb2ludHMocHRzLCB0cnVlKTtcblxuICAgICAgICAvLyBPcmdhbmljIGRhc2hlZCBwb2xpdHkgYm91bmRhcnlcbiAgICAgICAgdGhpcy5kcmF3RGFzaGVkUG9seWxpbmUodGhpcy5pbmRpZ2Vub3VzR2Z4LCByZWcucG9pbnRzLCB0cnVlLCByZWcuY29sb3IsIDIuNSwgMC43OCwgMTAsIDcpO1xuXG4gICAgICAgIGNvbnN0IGxibCA9IHRoaXMuYWRkLnRleHQocmVnLmxhYmVsWCwgcmVnLmxhYmVsWSwgcmVnLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQgaXRhbGljJyxcbiAgICAgICAgICBjb2xvcjogJyM0YzM4MjUnXG4gICAgICAgIH0pO1xuICAgICAgICBsYmwuc2V0T3JpZ2luKDAuNSk7XG4gICAgICAgIGxibC5zZXRBbHBoYSgwLjc1KTtcbiAgICAgICAgbGJsLnNldERlcHRoKDcpO1xuICAgICAgICB0aGlzLmluZGlnZW5vdXNMYWJlbHMucHVzaChsYmwpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIEFydGlmaWNpYWwgY29sb25pYWwgYm9yZGVyc1xuICAgIHRoaXMuY29sb25pYWxHZnguY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy5jb2xvbmlhbExhYmVscykgdC5kZXN0cm95KCk7XG4gICAgdGhpcy5jb2xvbmlhbExhYmVscyA9IFtdO1xuXG4gICAgaWYgKHN0YXRlLmxheWVycy5jb2xvbmlhbCkge1xuICAgICAgZm9yIChjb25zdCBsaW5lIG9mIHN0YXRlLmNvbG9uaWFsQm9yZGVycykge1xuICAgICAgICBjb25zdCBzdHJva2VDb2xvciA9IGxpbmUudHJlYXR5TG9ja2VkID8gMHgyNDY2NjIgOiBsaW5lLmNvbG9yO1xuICAgICAgICB0aGlzLmNvbG9uaWFsR2Z4LmxpbmVTdHlsZSgzLjIsIHN0cm9rZUNvbG9yLCAwLjg4KTtcbiAgICAgICAgdGhpcy5jb2xvbmlhbEdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgbGluZS5wb2ludHMuZm9yRWFjaCgoW3gsIHldLCBpZHgpID0+IHtcbiAgICAgICAgICBpZiAoaWR4ID09PSAwKSB0aGlzLmNvbG9uaWFsR2Z4Lm1vdmVUbyh4LCB5KTtcbiAgICAgICAgICBlbHNlIHRoaXMuY29sb25pYWxHZngubGluZVRvKHgsIHkpO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5jb2xvbmlhbEdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgLy8gUmlnaWQgc3VydmV5b3IgY3Jvc3MtdGlja3MgZW1waGFzaXppbmcgYXJ0aWZpY2lhbCBzdHJhaWdodC1saW5lIGJvcmRlcnNcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsaW5lLnBvaW50cy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgICAgICBjb25zdCBbeDEsIHkxXSA9IGxpbmUucG9pbnRzW2ldO1xuICAgICAgICAgIGNvbnN0IFt4MiwgeTJdID0gbGluZS5wb2ludHNbaSArIDFdO1xuICAgICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KHgyIC0geDEsIHkyIC0geTEpO1xuICAgICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMiwgTWF0aC5mbG9vcihkaXN0IC8gMjYpKTtcbiAgICAgICAgICBjb25zdCBueCA9IC0oeTIgLSB5MSkgLyBkaXN0O1xuICAgICAgICAgIGNvbnN0IG55ID0gKHgyIC0geDEpIC8gZGlzdDtcbiAgICAgICAgICB0aGlzLmNvbG9uaWFsR2Z4LmxpbmVTdHlsZSgxLjYsIHN0cm9rZUNvbG9yLCAwLjc1KTtcbiAgICAgICAgICBmb3IgKGxldCBzID0gMTsgcyA8IHN0ZXBzOyBzKyspIHtcbiAgICAgICAgICAgIGNvbnN0IHQgPSBzIC8gc3RlcHM7XG4gICAgICAgICAgICBjb25zdCBweCA9IHgxICsgKHgyIC0geDEpICogdDtcbiAgICAgICAgICAgIGNvbnN0IHB5ID0geTEgKyAoeTIgLSB5MSkgKiB0O1xuICAgICAgICAgICAgdGhpcy5jb2xvbmlhbEdmeC5saW5lQmV0d2VlbihweCAtIG54ICogNSwgcHkgLSBueSAqIDUsIHB4ICsgbnggKiA1LCBweSArIG55ICogNSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgbWlkID0gbGluZS5wb2ludHNbTWF0aC5mbG9vcihsaW5lLnBvaW50cy5sZW5ndGggLyAyKV07XG4gICAgICAgIGNvbnN0IHRhZyA9IGxpbmUudHJlYXR5TG9ja2VkID8gYCR7bGluZS5sYWJlbH0gW1RSRUFUWV1gIDogbGluZS5sYWJlbDtcbiAgICAgICAgY29uc3QgbGJsID0gdGhpcy5hZGQudGV4dChtaWRbMF0sIG1pZFsxXSAtIDE0LCB0YWcudG9VcHBlckNhc2UoKSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMC41cHgnLFxuICAgICAgICAgIGNvbG9yOiBsaW5lLnRyZWF0eUxvY2tlZCA/ICcjMTk0YzQ5JyA6ICcjNzgxZjFhJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI0NiwgMjM5LCAyMjIsIDAuODQpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDIgfVxuICAgICAgICB9KTtcbiAgICAgICAgbGJsLnNldE9yaWdpbigwLjUpO1xuICAgICAgICBsYmwuc2V0RGVwdGgoOSk7XG4gICAgICAgIHRoaXMuY29sb25pYWxMYWJlbHMucHVzaChsYmwpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIFJhaWwgQ29ycmlkb3JzICYgTG9jYWwgTmV0d29ya3NcbiAgICB0aGlzLmRyYXdDb3JyaWRvcnMoc3RhdGUpO1xuICAgIHRoaXMuZHJhd05vZGVSaW5ncyhzdGF0ZSk7XG4gICAgdGhpcy5kcmF3QW5pbWF0ZWRGbG93cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q29ycmlkb3JzKHN0YXRlOiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnJhaWxHZnguY2xlYXIoKTtcblxuICAgIGZvciAoY29uc3QgZWRnZSBvZiBzdGF0ZS5lZGdlcykge1xuICAgICAgY29uc3QgYSA9IHRoaXMuc2ltLmdldE5vZGUoZWRnZS5mcm9tKTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLnNpbS5nZXROb2RlKGVkZ2UudG8pO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgaXNBZGphY2VudFRvU2VsZWN0ZWQgPVxuICAgICAgICBzdGF0ZS5zZWxlY3RlZE5vZGVJZCA9PT0gZWRnZS5mcm9tIHx8IHN0YXRlLnNlbGVjdGVkTm9kZUlkID09PSBlZGdlLnRvO1xuXG4gICAgICBpZiAoZWRnZS5uZXR3b3JrID09PSAnbm9uZScpIHtcbiAgICAgICAgY29uc3QgYWxwaGEgPSBzdGF0ZS5idWlsZE1vZGUgIT09ICdpbnNwZWN0JyAmJiBpc0FkamFjZW50VG9TZWxlY3RlZCA/IDAuNzggOiAwLjI4O1xuICAgICAgICBjb25zdCBjb2xvciA9XG4gICAgICAgICAgc3RhdGUuYnVpbGRNb2RlID09PSAnZXh0cmFjdGl2ZScgJiYgaXNBZGphY2VudFRvU2VsZWN0ZWRcbiAgICAgICAgICAgID8gMHg5ZTJmMjhcbiAgICAgICAgICAgIDogc3RhdGUuYnVpbGRNb2RlID09PSAnbG9jYWwnICYmIGlzQWRqYWNlbnRUb1NlbGVjdGVkXG4gICAgICAgICAgICAgID8gMHgyNDY2NjJcbiAgICAgICAgICAgICAgOiAweDZiNTY0MDtcbiAgICAgICAgdGhpcy5kcmF3RGFzaGVkUG9seWxpbmUoXG4gICAgICAgICAgdGhpcy5yYWlsR2Z4LFxuICAgICAgICAgIFtbYS54LCBhLnldLCBbYi54LCBiLnldXSxcbiAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICBjb2xvcixcbiAgICAgICAgICBzdGF0ZS5idWlsZE1vZGUgIT09ICdpbnNwZWN0JyAmJiBpc0FkamFjZW50VG9TZWxlY3RlZCA/IDMgOiAxLjYsXG4gICAgICAgICAgYWxwaGEsXG4gICAgICAgICAgNyxcbiAgICAgICAgICA3XG4gICAgICAgICk7XG4gICAgICB9IGVsc2UgaWYgKGVkZ2UubmV0d29yayA9PT0gJ2V4dHJhY3RpdmUnKSB7XG4gICAgICAgIC8vIElyb24tcmVkIGRvdWJsZSBleHRyYWN0aXZlIHJhaWwgd2l0aCBjcm9zcy10aWVzXG4gICAgICAgIHRoaXMuZHJhd1JhaWxUcmFjayhhLngsIGEueSwgYi54LCBiLnksIDB4OGYyNzIwLCB0cnVlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEludGVncmF0ZWQgbG9jYWwgbmV0d29yayAod2FybSB0ZWFsIGRvdWJsZSBsaW5lIHdpdGggc29mdCBnb2xkZW4gYXVyYSlcbiAgICAgICAgdGhpcy5yYWlsR2Z4LmxpbmVTdHlsZSg5LCAweDI0NjY2MiwgMC4xNik7XG4gICAgICAgIHRoaXMucmFpbEdmeC5saW5lQmV0d2VlbihhLngsIGEueSwgYi54LCBiLnkpO1xuICAgICAgICB0aGlzLmRyYXdSYWlsVHJhY2soYS54LCBhLnksIGIueCwgYi55LCAweDFmNmI2NiwgZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JhaWxUcmFjayh4MTogbnVtYmVyLCB5MTogbnVtYmVyLCB4MjogbnVtYmVyLCB5MjogbnVtYmVyLCBjb2xvcjogbnVtYmVyLCBzbGVlcGVyczogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KHgyIC0geDEsIHkyIC0geTEpO1xuICAgIGlmIChkaXN0IDwgMSkgcmV0dXJuO1xuICAgIGNvbnN0IG54ID0gLSh5MiAtIHkxKSAvIGRpc3Q7XG4gICAgY29uc3QgbnkgPSAoeDIgLSB4MSkgLyBkaXN0O1xuXG4gICAgLy8gVHdpbiByYWlsc1xuICAgIHRoaXMucmFpbEdmeC5saW5lU3R5bGUoMi40LCBjb2xvciwgMC45NCk7XG4gICAgdGhpcy5yYWlsR2Z4LmxpbmVCZXR3ZWVuKHgxICsgbnggKiAyLjUsIHkxICsgbnkgKiAyLjUsIHgyICsgbnggKiAyLjUsIHkyICsgbnkgKiAyLjUpO1xuICAgIHRoaXMucmFpbEdmeC5saW5lQmV0d2Vlbih4MSAtIG54ICogMi41LCB5MSAtIG55ICogMi41LCB4MiAtIG54ICogMi41LCB5MiAtIG55ICogMi41KTtcblxuICAgIGlmIChzbGVlcGVycykge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgzLCBNYXRoLmZsb29yKGRpc3QgLyAxMikpO1xuICAgICAgdGhpcy5yYWlsR2Z4LmxpbmVTdHlsZSgxLjYsIDB4M2IyNjFkLCAwLjcyKTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBjb25zdCB0ID0gaSAvIHN0ZXBzO1xuICAgICAgICBjb25zdCBweCA9IHgxICsgKHgyIC0geDEpICogdDtcbiAgICAgICAgY29uc3QgcHkgPSB5MSArICh5MiAtIHkxKSAqIHQ7XG4gICAgICAgIHRoaXMucmFpbEdmeC5saW5lQmV0d2VlbihweCAtIG54ICogNS4yLCBweSAtIG55ICogNS4yLCBweCArIG54ICogNS4yLCBweSArIG55ICogNS4yKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdBbmltYXRlZEZsb3dzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5mbG93R2Z4IHx8ICF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIHRoaXMuZmxvd0dmeC5jbGVhcigpO1xuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgaWYgKCFzdGF0ZS5sYXllcnMuZmxvd3MpIHJldHVybjtcblxuICAgIGNvbnN0IHBvcnRDb25uZWN0ZWQgPSB0aGlzLnNpbS5jb21wdXRlUG9ydENvbm5lY3RlZE5vZGVzKCk7XG5cbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2Ygc3RhdGUuZWRnZXMpIHtcbiAgICAgIGlmIChlZGdlLm5ldHdvcmsgPT09ICdub25lJykgY29udGludWU7XG4gICAgICBjb25zdCBhID0gdGhpcy5zaW0uZ2V0Tm9kZShlZGdlLmZyb20pO1xuICAgICAgY29uc3QgYiA9IHRoaXMuc2ltLmdldE5vZGUoZWRnZS50byk7XG4gICAgICBpZiAoIWEgfHwgIWIpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBibG9ja2VkID0gYS51bnJlc3RTdHJpa2UgfHwgYi51bnJlc3RTdHJpa2U7XG4gICAgICBpZiAoYmxvY2tlZCkgY29udGludWU7XG5cbiAgICAgIC8vIERldGVybWluZSBmbG93IGRpcmVjdGlvbiAocmVzb3VyY2UgLT4gcG9ydCBpZiBleHRyYWN0aXZlKVxuICAgICAgbGV0IHN0YXJ0ID0gYTtcbiAgICAgIGxldCBlbmQgPSBiO1xuICAgICAgaWYgKGEua2luZCA9PT0gJ3BvcnQnICYmIGIua2luZCAhPT0gJ3BvcnQnKSB7XG4gICAgICAgIHN0YXJ0ID0gYjtcbiAgICAgICAgZW5kID0gYTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWN0aXZlRXhwb3J0ID0gZWRnZS5uZXR3b3JrID09PSAnZXh0cmFjdGl2ZScgJiYgKHBvcnRDb25uZWN0ZWQuaGFzKGEuaWQpIHx8IHBvcnRDb25uZWN0ZWQuaGFzKGIuaWQpKTtcbiAgICAgIGNvbnN0IGNvbG9yID1cbiAgICAgICAgZWRnZS5uZXR3b3JrID09PSAnbG9jYWwnXG4gICAgICAgICAgPyAweGQ0OWIzNVxuICAgICAgICAgIDogYWN0aXZlRXhwb3J0XG4gICAgICAgICAgICA/IFJFU09VUkNFX0NPTE9SU1tlZGdlLmZsb3dSZXNvdXJjZV1cbiAgICAgICAgICAgIDogMHg5ZTJmMjg7XG5cbiAgICAgIGNvbnN0IGR4ID0gZW5kLnggLSBzdGFydC54O1xuICAgICAgY29uc3QgZHkgPSBlbmQueSAtIHN0YXJ0Lnk7XG4gICAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIoZHksIGR4KTtcbiAgICAgIGNvbnN0IGNvdW50ID0gMztcblxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHQgPSAodGhpcy5mbG93UGhhc2UgKyBpIC8gY291bnQpICUgMTtcbiAgICAgICAgY29uc3QgcHggPSBzdGFydC54ICsgZHggKiB0O1xuICAgICAgICBjb25zdCBweSA9IHN0YXJ0LnkgKyBkeSAqIHQ7XG4gICAgICAgIHRoaXMuZHJhd0NoZXZyb24ocHgsIHB5LCBhbmdsZSwgY29sb3IpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NoZXZyb24oeDogbnVtYmVyLCB5OiBudW1iZXIsIGFuZ2xlOiBudW1iZXIsIGNvbG9yOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzaXplID0gNztcbiAgICBjb25zdCB0aXBYID0geCArIE1hdGguY29zKGFuZ2xlKSAqIHNpemU7XG4gICAgY29uc3QgdGlwWSA9IHkgKyBNYXRoLnNpbihhbmdsZSkgKiBzaXplO1xuICAgIGNvbnN0IGxlZnRYID0geCArIE1hdGguY29zKGFuZ2xlICsgMi40NSkgKiBzaXplO1xuICAgIGNvbnN0IGxlZnRZID0geSArIE1hdGguc2luKGFuZ2xlICsgMi40NSkgKiBzaXplO1xuICAgIGNvbnN0IHJpZ2h0WCA9IHggKyBNYXRoLmNvcyhhbmdsZSAtIDIuNDUpICogc2l6ZTtcbiAgICBjb25zdCByaWdodFkgPSB5ICsgTWF0aC5zaW4oYW5nbGUgLSAyLjQ1KSAqIHNpemU7XG5cbiAgICB0aGlzLmZsb3dHZnguZmlsbFN0eWxlKGNvbG9yLCAwLjk1KTtcbiAgICB0aGlzLmZsb3dHZnguZmlsbFRyaWFuZ2xlKHRpcFgsIHRpcFksIGxlZnRYLCBsZWZ0WSwgcmlnaHRYLCByaWdodFkpO1xuICAgIHRoaXMuZmxvd0dmeC5saW5lU3R5bGUoMSwgMHhmZGY4ZWUsIDAuODUpO1xuICAgIHRoaXMuZmxvd0dmeC5zdHJva2VUcmlhbmdsZSh0aXBYLCB0aXBZLCBsZWZ0WCwgbGVmdFksIHJpZ2h0WCwgcmlnaHRZKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd05vZGVSaW5ncyhzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHN0YXRlLm5vZGVzKSB7XG4gICAgICBjb25zdCBudiA9IHRoaXMubm9kZVZpc3VhbHMuZ2V0KG5vZGUuaWQpO1xuICAgICAgaWYgKCFudikgY29udGludWU7XG4gICAgICBjb25zdCBnID0gbnYucmluZztcbiAgICAgIGcuY2xlYXIoKTtcblxuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHN0YXRlLnNlbGVjdGVkTm9kZUlkID09PSBub2RlLmlkO1xuICAgICAgY29uc3QgaXNQZW5kaW5nID0gc3RhdGUucGVuZGluZ0Zyb21Ob2RlSWQgPT09IG5vZGUuaWQgJiYgc3RhdGUuYnVpbGRNb2RlICE9PSAnaW5zcGVjdCc7XG5cbiAgICAgIC8vIFNlbGVjdGlvbiBicmFzcyBoYWxvXG4gICAgICBpZiAoaXNTZWxlY3RlZCB8fCBpc1BlbmRpbmcpIHtcbiAgICAgICAgZy5saW5lU3R5bGUoMy41LCBpc1BlbmRpbmcgPyAweDllMmYyOCA6IDB4Yjg3ZTI4LCAwLjk1KTtcbiAgICAgICAgZy5zdHJva2VDaXJjbGUoMCwgMCwgMzYpO1xuICAgICAgICBnLmZpbGxTdHlsZSgweGQ5YTg0ZSwgMC4xOCk7XG4gICAgICAgIGcuZmlsbENpcmNsZSgwLCAwLCAzNik7XG4gICAgICB9XG5cbiAgICAgIC8vIEZvcnRpZmljYXRpb24gc2hpZWxkIHJpbmcgKHdoZW4gVGVycmFpbiAmIERlZmVuc2UgbGF5ZXIgaXMgYWN0aXZlIG9yIG5vZGUgZm9ydGlmaWVkKVxuICAgICAgaWYgKG5vZGUuZm9ydGlmaWVkKSB7XG4gICAgICAgIGcubGluZVN0eWxlKDIuNSwgMHgyNDY2NjIsIDAuOSk7XG4gICAgICAgIGcuc3Ryb2tlQ2lyY2xlKDAsIDAsIDMyKTtcbiAgICAgIH1cblxuICAgICAgLy8gUmVzb3VyY2UgcmVzZXJ2ZSBhcmMgb24gcmVzb3VyY2Ugbm9kZXNcbiAgICAgIGlmIChub2RlLnJlc291cmNlICE9PSAnbm9uZScpIHtcbiAgICAgICAgY29uc3QgZnJhYyA9IG5vZGUucmVzZXJ2ZXMgLyAxMDA7XG4gICAgICAgIGNvbnN0IGFyY0NvbG9yID0gbm9kZS5yZXNlcnZlcyA8PSAyMCA/IDB4OWUyZjI4IDogUkVTT1VSQ0VfQ09MT1JTW25vZGUucmVzb3VyY2VdO1xuICAgICAgICBnLmxpbmVTdHlsZSg0LCAweDNiMmQxZiwgMC4yNSk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcuYXJjKDAsIDAsIDMyLCAtTWF0aC5QSSAvIDIsIE1hdGguUEkgKiAxLjUsIGZhbHNlKTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgaWYgKGZyYWMgPiAwKSB7XG4gICAgICAgICAgZy5saW5lU3R5bGUoNCwgYXJjQ29sb3IsIDAuOTIpO1xuICAgICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgZy5hcmMoMCwgMCwgMzIsIC1NYXRoLlBJIC8gMiwgLU1hdGguUEkgLyAyICsgTWF0aC5QSSAqIDIgKiBmcmFjLCBmYWxzZSk7XG4gICAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gTGFib3Igc3RyaWtlIHdhcm5pbmcgcmluZ1xuICAgICAgaWYgKG5vZGUudW5yZXN0U3RyaWtlKSB7XG4gICAgICAgIGcubGluZVN0eWxlKDMuNSwgMHhjOTJhMjIsIDAuOTUpO1xuICAgICAgICBnLnN0cm9rZUNpcmNsZSgwLCAwLCA0MCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVOb2RlUHVsc2UoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHRoaXMuZmxvd1BoYXNlICogTWF0aC5QSSAqIDIpICogMC4wNjtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zaW0uc3RhdGUubm9kZXMpIHtcbiAgICAgIGNvbnN0IG52ID0gdGhpcy5ub2RlVmlzdWFscy5nZXQobm9kZS5pZCk7XG4gICAgICBpZiAoIW52KSBjb250aW51ZTtcbiAgICAgIGlmIChub2RlLnVucmVzdFN0cmlrZSkge1xuICAgICAgICBudi5zcHJpdGUuc2V0U2NhbGUoMC4yNCAqIHB1bHNlKTtcbiAgICAgICAgbnYuc3ByaXRlLnNldFRpbnQoMHhmZmIzYWQpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZE5vZGVJZCA9PT0gbm9kZS5pZCkge1xuICAgICAgICBudi5zcHJpdGUuc2V0U2NhbGUoMC4yNik7XG4gICAgICAgIG52LnNwcml0ZS5jbGVhclRpbnQoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG52LnNwcml0ZS5zZXRTY2FsZSgwLjI0KTtcbiAgICAgICAgbnYuc3ByaXRlLmNsZWFyVGludCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Rhc2hlZFBvbHlsaW5lKFxuICAgIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHBvaW50czogQXJyYXk8W251bWJlciwgbnVtYmVyXT4sXG4gICAgY2xvc2VkOiBib29sZWFuLFxuICAgIGNvbG9yOiBudW1iZXIsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBhbHBoYTogbnVtYmVyLFxuICAgIGRhc2hMZW46IG51bWJlcixcbiAgICBnYXBMZW46IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBnZngubGluZVN0eWxlKHdpZHRoLCBjb2xvciwgYWxwaGEpO1xuICAgIGNvbnN0IHRvdGFsID0gY2xvc2VkID8gcG9pbnRzLmxlbmd0aCA6IHBvaW50cy5sZW5ndGggLSAxO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdG90YWw7IGkrKykge1xuICAgICAgY29uc3QgW3gxLCB5MV0gPSBwb2ludHNbaV07XG4gICAgICBjb25zdCBbeDIsIHkyXSA9IHBvaW50c1soaSArIDEpICUgcG9pbnRzLmxlbmd0aF07XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdCh4MiAtIHgxLCB5MiAtIHkxKTtcbiAgICAgIGlmIChkaXN0IDwgMSkgY29udGludWU7XG4gICAgICBjb25zdCB1eCA9ICh4MiAtIHgxKSAvIGRpc3Q7XG4gICAgICBjb25zdCB1eSA9ICh5MiAtIHkxKSAvIGRpc3Q7XG4gICAgICBsZXQgZCA9IDA7XG4gICAgICB3aGlsZSAoZCA8IGRpc3QpIHtcbiAgICAgICAgY29uc3Qgc2VnRW5kID0gTWF0aC5taW4oZCArIGRhc2hMZW4sIGRpc3QpO1xuICAgICAgICBnZngubGluZUJldHdlZW4oeDEgKyB1eCAqIGQsIHkxICsgdXkgKiBkLCB4MSArIHV4ICogc2VnRW5kLCB5MSArIHV5ICogc2VnRW5kKTtcbiAgICAgICAgZCArPSBkYXNoTGVuICsgZ2FwTGVuO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IFNjZW5hcmlvRGF0YSwgU2NlbmFyaW9JZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU0NFTkFSSU9TOiBSZWNvcmQ8U2NlbmFyaW9JZCwgU2NlbmFyaW9EYXRhPiA9IHtcbiAgY29uZ286IHtcbiAgICBpZDogJ2NvbmdvJyxcbiAgICBuYW1lOiAnQ29uZ28gJiBLYXRhbmdhIEJhc2luJyxcbiAgICBzdWJ0aXRsZTogJ0NlbnRyYWwgQWZyaWNhIFx1MjAyMiBFeHRyYWN0aXZlIFJhaWwgdnMuIEluZGlnZW5vdXMgUG9saXRpZXMnLFxuICAgIHN0YXJ0WWVhcjogMTg4NSxcbiAgICBlbmRZZWFyOiAxOTA5LFxuICAgIG1heEVwb2NoczogMTIsXG4gICAgaW5pdGlhbFRyZWFzdXJ5OiAxNDUsXG4gICAgaW5pdGlhbERpcGxvbWFjeTogNCxcbiAgICBpbml0aWFsU292ZXJlaWdudHk6IDYyLFxuICAgIGluaXRpYWxVbnJlc3Q6IDIyLFxuICAgIGRlbWFuZFRhcmdldHM6IHsgcnViYmVyOiA0MCwgY29wcGVyOiAzNSwgcGFsbV9vaWw6IDMwIH0sXG4gICAgaGlzdG9yaWNhbENvbnRleHQ6XG4gICAgICAnRm9sbG93aW5nIHRoZSAxODg0XHUyMDEzODUgQmVybGluIENvbmZlcmVuY2UsIHN0cmFpZ2h0LWxpbmUgY29sb25pYWwgYm9yZGVycyBiaXNlY3RlZCB0aGUgS29uZ28sIEt1YmEsIGFuZCBMdWJhIHBvbGl0aWVzIHdoaWxlIHJhaWx3YXlzIHdlcmUgZW5naW5lZXJlZCBzdHJpY3RseSB0byBmdW5uZWwgcnViYmVyLCBjb3BwZXIsIGFuZCBwYWxtIG9pbCB0byBBdGxhbnRpYyBleHBvcnQgcG9ydHMuJyxcbiAgICB0b3BvZ3JhcGh5OiBbXG4gICAgICB7XG4gICAgICAgIGtpbmQ6ICdsYW5kbWFzcycsXG4gICAgICAgIHBvaW50czogW1xuICAgICAgICAgIFsxOTAsIDQwXSwgWzExNDAsIDQwXSwgWzExNjAsIDcyMF0sIFsyNzAsIDcyMF0sIFsyNDAsIDU2MF0sXG4gICAgICAgICAgWzIxMCwgNDMwXSwgWzE2NSwgMzQwXSwgWzE4NSwgMjIwXSwgWzE2MCwgMTEwXVxuICAgICAgICBdXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBraW5kOiAncml2ZXInLFxuICAgICAgICBsYWJlbDogJ0NvbmdvIFJpdmVyJyxcbiAgICAgICAgcG9pbnRzOiBbWzIwNSwgMzc1XSwgWzMyMCwgMzQ1XSwgWzQ3MCwgMjYwXSwgWzY0MCwgMjEwXSwgWzgyMCwgMjUwXSwgWzg5MCwgNDEwXSwgWzkyNSwgNTc1XV1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGtpbmQ6ICdyaXZlcicsXG4gICAgICAgIGxhYmVsOiAnS2FzYWkgUml2ZXInLFxuICAgICAgICBwb2ludHM6IFtbMzYwLCAzNjBdLCBbNTEwLCA0MjBdLCBbNjY1LCA0NzBdLCBbNzQwLCA1ODVdXVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2luZDogJ2p1bmdsZScsXG4gICAgICAgIGxhYmVsOiAnRXF1YXRvcmlhbCBCYXNpbicsXG4gICAgICAgIHBvaW50czogW1s0MTAsIDE2MF0sIFs3NjAsIDE0NV0sIFs4MjAsIDMyMF0sIFs2NDAsIDM3NV0sIFs0MjAsIDMxNV1dXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBraW5kOiAnbW91bnRhaW4nLFxuICAgICAgICBsYWJlbDogJ0thdGFuZ2EgUGxhdGVhdScsXG4gICAgICAgIHBvaW50czogW1s3OTAsIDQ3MF0sIFs5ODAsIDQ1NV0sIFsxMDM1LCA2MjVdLCBbODM1LCA2NTBdXVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2luZDogJ2xha2UnLFxuICAgICAgICBsYWJlbDogJ0xha2UgVGFuZ2FueWlrYScsXG4gICAgICAgIHBvaW50czogW1sxMDIwLCAyOTBdLCBbMTA2MiwgMzQwXSwgWzEwNzIsIDQ4NV0sIFsxMDM1LCA1MTVdLCBbMTAwOCwgNDE1XV1cbiAgICAgIH1cbiAgICBdLFxuICAgIGluZGlnZW5vdXNSZWdpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAna29uZ28nLFxuICAgICAgICBuYW1lOiAnS29uZ28gS2luZ2RvbScsXG4gICAgICAgIGNvbG9yOiAweGM5OTY0YyxcbiAgICAgICAgcG9pbnRzOiBbWzE5NSwgMzMwXSwgWzM4NSwgMzI1XSwgWzQyMCwgNDY1XSwgWzMxMCwgNTQwXSwgWzIxNSwgNDcwXV0sXG4gICAgICAgIGxhYmVsWDogMjk1LFxuICAgICAgICBsYWJlbFk6IDQzMlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdrdWJhJyxcbiAgICAgICAgbmFtZTogJ0t1YmEgRmVkZXJhdGlvbicsXG4gICAgICAgIGNvbG9yOiAweDczOTE1YSxcbiAgICAgICAgcG9pbnRzOiBbWzQzMCwgMzM1XSwgWzY2NSwgMzI1XSwgWzcwNSwgNDU1XSwgWzUyMCwgNDg1XSwgWzQyNSwgNDI1XV0sXG4gICAgICAgIGxhYmVsWDogNTA1LFxuICAgICAgICBsYWJlbFk6IDM2MFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsdWJhJyxcbiAgICAgICAgbmFtZTogJ0x1YmEgJiBMdW5kYSBQb2xpdGllcycsXG4gICAgICAgIGNvbG9yOiAweGI4NzM0YixcbiAgICAgICAgcG9pbnRzOiBbWzY3MCwgNDQwXSwgWzk3MCwgNDMwXSwgWzEwMTAsIDY0NV0sIFs3MjUsIDY1NV0sIFs2NTUsIDU0MF1dLFxuICAgICAgICBsYWJlbFg6IDgzMCxcbiAgICAgICAgbGFiZWxZOiA0NzJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWFuZ2JldHUnLFxuICAgICAgICBuYW1lOiAnVXBwZXIgQmFzaW4gQ2hpZWZkb21zJyxcbiAgICAgICAgY29sb3I6IDB4NWM4NTgyLFxuICAgICAgICBwb2ludHM6IFtbNDY1LCAxMTVdLCBbODYwLCAxMjBdLCBbODk1LCAyOTVdLCBbNjQ1LCAzMDVdLCBbNDQwLCAyNjBdXSxcbiAgICAgICAgbGFiZWxYOiA2ODUsXG4gICAgICAgIGxhYmVsWTogMTYyXG4gICAgICB9XG4gICAgXSxcbiAgICBjb2xvbmlhbEJvcmRlcnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdiZXJsaW5fbm9ydGgnLFxuICAgICAgICBsYWJlbDogJ0JlcmxpbiBNZXJpZGlhbiA0XHUwMEIwTicsXG4gICAgICAgIHBvd2VyczogJ0ZyZWUgU3RhdGUgLyBGcmVuY2ggQ29uZ28nLFxuICAgICAgICBjb2xvcjogMHg5ZTJmMjgsXG4gICAgICAgIHBvaW50czogW1sxOTUsIDI2NV0sIFs0NzAsIDE0NV0sIFs5NjAsIDE0NV1dLFxuICAgICAgICBjb250ZXN0ZWQ6IHRydWUsXG4gICAgICAgIHRyZWF0eUxvY2tlZDogZmFsc2VcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYmVybGluX3NvdXRoJyxcbiAgICAgICAgbGFiZWw6ICdLYXRhbmdhIFBhcnRpdGlvbiBMaW5lJyxcbiAgICAgICAgcG93ZXJzOiAnRnJlZSBTdGF0ZSAvIEJyaXRpc2ggUmhvZGVzaWEnLFxuICAgICAgICBjb2xvcjogMHgzYjRkN2EsXG4gICAgICAgIHBvaW50czogW1syNDUsIDUyMF0sIFs3NDAsIDUyMF0sIFs4MjAsIDY1MF0sIFsxMDUwLCA2NTBdXSxcbiAgICAgICAgY29udGVzdGVkOiB0cnVlLFxuICAgICAgICB0cmVhdHlMb2NrZWQ6IGZhbHNlXG4gICAgICB9XG4gICAgXSxcbiAgICByaXZhbHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmcmVlc3RhdGUnLFxuICAgICAgICBuYW1lOiAnQ29uZ28gRnJlZSBTdGF0ZScsXG4gICAgICAgIHNwaGVyZTogJ0NlbnRyYWwgQmFzaW4gQ29uY2Vzc2lvbicsXG4gICAgICAgIHByZXNzdXJlOiA1NSxcbiAgICAgICAgcml2YWxyeVdpdGg6ICdCcml0aXNoIFJob2Rlc2lhJyxcbiAgICAgICAgdHJlYXR5U2lnbmVkOiBmYWxzZSxcbiAgICAgICAgY29sb3I6ICcjOWUyZjI4J1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmcmFuY2VfY29uZ28nLFxuICAgICAgICBuYW1lOiAnRnJlbmNoIEVxdWF0b3JpYWwnLFxuICAgICAgICBzcGhlcmU6ICdOb3J0aGVybiBVYmFuZ2kgRnJvbnRpZXInLFxuICAgICAgICBwcmVzc3VyZTogMzUsXG4gICAgICAgIHJpdmFscnlXaXRoOiAnQ29uZ28gRnJlZSBTdGF0ZScsXG4gICAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICAgIGNvbG9yOiAnIzNiNWM4YydcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYnJpdGFpbl9yaG9kZXNpYScsXG4gICAgICAgIG5hbWU6ICdCcml0aXNoIFNvdXRoIEFmcmljYSBDby4nLFxuICAgICAgICBzcGhlcmU6ICdTb3V0aGVybiBLYXRhbmdhIENvcHBlcmJlbHQnLFxuICAgICAgICBwcmVzc3VyZTogNDIsXG4gICAgICAgIHJpdmFscnlXaXRoOiAnQ29uZ28gRnJlZSBTdGF0ZScsXG4gICAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICAgIGNvbG9yOiAnIzhjNTMyOCdcbiAgICAgIH1cbiAgICBdLFxuICAgIG5vZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWF0YWRpJyxcbiAgICAgICAgbmFtZTogJ01hdGFkaSBQb3J0JyxcbiAgICAgICAgcG9saXR5OiAnQXRsYW50aWMgRXN0dWFyeScsXG4gICAgICAgIGtpbmQ6ICdwb3J0JyxcbiAgICAgICAgcmVzb3VyY2U6ICdub25lJyxcbiAgICAgICAgdGVycmFpbjogJ2NvYXN0JyxcbiAgICAgICAgeDogMjI1LFxuICAgICAgICB5OiAzODAsXG4gICAgICAgIHJlc2VydmVzOiAxMDAsXG4gICAgICAgIGJhc2VPdXRwdXQ6IDAsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAxMCxcbiAgICAgICAgZGVzY3JpcHRpb246ICdQcmltYXJ5IEF0bGFudGljIGV4cG9ydCBwb3J0IHJlY2VpdmluZyByYWlsIGZyZWlnaHQgZnJvbSB0aGUgaW50ZXJpb3IgYmFzaW4uJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdicmF6emEnLFxuICAgICAgICBuYW1lOiAnTG9hbmdvIFBvcnQnLFxuICAgICAgICBwb2xpdHk6ICdOb3J0aGVybiBDb2FzdCcsXG4gICAgICAgIGtpbmQ6ICdwb3J0JyxcbiAgICAgICAgcmVzb3VyY2U6ICdub25lJyxcbiAgICAgICAgdGVycmFpbjogJ2NvYXN0JyxcbiAgICAgICAgeDogMjA1LFxuICAgICAgICB5OiAyMzUsXG4gICAgICAgIHJlc2VydmVzOiAxMDAsXG4gICAgICAgIGJhc2VPdXRwdXQ6IDAsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAxMCxcbiAgICAgICAgZGVzY3JpcHRpb246ICdSaXZhbCBjb2FzdGFsIG91dGxldCBjb21wZXRpbmcgZm9yIG5vcnRoZXJuIGZvcmVzdCBydWJiZXIgYW5kIHBhbG0gZXhwb3J0cy4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21heW9tYmUnLFxuICAgICAgICBuYW1lOiAnTWF5b21iZSBHcm92ZXMnLFxuICAgICAgICBwb2xpdHk6ICdLb25nbyBLaW5nZG9tJyxcbiAgICAgICAga2luZDogJ3BhbG1fb2lsJyxcbiAgICAgICAgcmVzb3VyY2U6ICdwYWxtX29pbCcsXG4gICAgICAgIHRlcnJhaW46ICdyaXZlcicsXG4gICAgICAgIHg6IDM0NSxcbiAgICAgICAgeTogMzQ1LFxuICAgICAgICByZXNlcnZlczogMTAwLFxuICAgICAgICBiYXNlT3V0cHV0OiAyNCxcbiAgICAgICAgcXVvdGE6ICdzdGFuZGFyZCcsXG4gICAgICAgIGZvcnRpZmllZDogZmFsc2UsXG4gICAgICAgIG1vZGVybml6ZWQ6IGZhbHNlLFxuICAgICAgICB1bnJlc3RTdHJpa2U6IGZhbHNlLFxuICAgICAgICBkZWZlbnNlQm9udXM6IDE1LFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1JpY2ggbG93ZXItYmFzaW4gcGFsbSBvaWwgZ3JvdmVzIHZpdGFsIGZvciBFdXJvcGVhbiBpbmR1c3RyaWFsIGx1YnJpY2FudHMuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtYmFuemEnLFxuICAgICAgICBuYW1lOiAnTWJhbnphIEtvbmdvJyxcbiAgICAgICAgcG9saXR5OiAnS29uZ28gS2luZ2RvbScsXG4gICAgICAgIGtpbmQ6ICdjaXR5JyxcbiAgICAgICAgcmVzb3VyY2U6ICdub25lJyxcbiAgICAgICAgdGVycmFpbjogJ3BsYWlucycsXG4gICAgICAgIHg6IDMzNSxcbiAgICAgICAgeTogNDg1LFxuICAgICAgICByZXNlcnZlczogMTAwLFxuICAgICAgICBiYXNlT3V0cHV0OiAwLFxuICAgICAgICBxdW90YTogJ3N0YW5kYXJkJyxcbiAgICAgICAgZm9ydGlmaWVkOiBmYWxzZSxcbiAgICAgICAgbW9kZXJuaXplZDogZmFsc2UsXG4gICAgICAgIHVucmVzdFN0cmlrZTogZmFsc2UsXG4gICAgICAgIGRlZmVuc2VCb251czogMjAsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnSGlzdG9yaWMgcmVnaW9uYWwgY2FwaXRhbCBkaXZpZGVkIGJ5IGFydGlmaWNpYWwgY29sb25pYWwgYm9yZGVyIGxpbmVzLidcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZXF1YXRldXInLFxuICAgICAgICBuYW1lOiAnRXF1YXRldXIgRm9yZXN0JyxcbiAgICAgICAgcG9saXR5OiAnVXBwZXIgQmFzaW4gQ2hpZWZkb21zJyxcbiAgICAgICAga2luZDogJ3J1YmJlcicsXG4gICAgICAgIHJlc291cmNlOiAncnViYmVyJyxcbiAgICAgICAgdGVycmFpbjogJ2p1bmdsZScsXG4gICAgICAgIHg6IDU2NSxcbiAgICAgICAgeTogMjE1LFxuICAgICAgICByZXNlcnZlczogMTAwLFxuICAgICAgICBiYXNlT3V0cHV0OiAyOCxcbiAgICAgICAgcXVvdGE6ICdzdGFuZGFyZCcsXG4gICAgICAgIGZvcnRpZmllZDogZmFsc2UsXG4gICAgICAgIG1vZGVybml6ZWQ6IGZhbHNlLFxuICAgICAgICB1bnJlc3RTdHJpa2U6IGZhbHNlLFxuICAgICAgICBkZWZlbnNlQm9udXM6IDIwLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0RlbnNlIHdpbGQgcnViYmVyIHZpbmVzIHRhcmdldGVkIGJ5IGhpZ2ggRXVyb3BlYW4gaW5kdXN0cmlhbCBxdW90YXMuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtdXNoZW5nZScsXG4gICAgICAgIG5hbWU6ICdNdXNoZW5nZScsXG4gICAgICAgIHBvbGl0eTogJ0t1YmEgRmVkZXJhdGlvbicsXG4gICAgICAgIGtpbmQ6ICdjaXR5JyxcbiAgICAgICAgcmVzb3VyY2U6ICdub25lJyxcbiAgICAgICAgdGVycmFpbjogJ3JpdmVyJyxcbiAgICAgICAgeDogNTY1LFxuICAgICAgICB5OiA0MTAsXG4gICAgICAgIHJlc2VydmVzOiAxMDAsXG4gICAgICAgIGJhc2VPdXRwdXQ6IDAsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAyNSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdDZW50cmFsaXplZCBLdWJhIGNhcGl0YWwgcmVub3duZWQgZm9yIHRyYWRlIGd1aWxkcyBhbmQgcG9saXRpY2FsIHJlc2lsaWVuY2UuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzdGFubGV5dmlsbGUnLFxuICAgICAgICBuYW1lOiAnVXBwZXIgTHVhbGFiYScsXG4gICAgICAgIHBvbGl0eTogJ1VwcGVyIEJhc2luIENoaWVmZG9tcycsXG4gICAgICAgIGtpbmQ6ICdydWJiZXInLFxuICAgICAgICByZXNvdXJjZTogJ3J1YmJlcicsXG4gICAgICAgIHRlcnJhaW46ICdqdW5nbGUnLFxuICAgICAgICB4OiA4MDAsXG4gICAgICAgIHk6IDIzNSxcbiAgICAgICAgcmVzZXJ2ZXM6IDEwMCxcbiAgICAgICAgYmFzZU91dHB1dDogMjYsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAyNSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdEZWVwIGludGVyaW9yIHJ1YmJlciBmcm9udGllciBjb3N0bHkgdG8gY29ubmVjdCB5ZXQgYWJ1bmRhbnQgaW4gcmVzZXJ2ZXMuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdrYXRhbmdhJyxcbiAgICAgICAgbmFtZTogJ0thdGFuZ2EgTWluZXMnLFxuICAgICAgICBwb2xpdHk6ICdMdWJhICYgTHVuZGEgUG9saXRpZXMnLFxuICAgICAgICBraW5kOiAnbWluZV9jb3BwZXInLFxuICAgICAgICByZXNvdXJjZTogJ2NvcHBlcicsXG4gICAgICAgIHRlcnJhaW46ICdoaWdobGFuZHMnLFxuICAgICAgICB4OiA5MTAsXG4gICAgICAgIHk6IDU1NSxcbiAgICAgICAgcmVzZXJ2ZXM6IDEwMCxcbiAgICAgICAgYmFzZU91dHB1dDogMzQsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAzNSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdIaWdobGFuZCBjb3BwZXIgZGVwb3NpdHMgY292ZXRlZCBieSByaXZhbCBFdXJvcGVhbiBpbmR1c3RyaWFsIHN5bmRpY2F0ZXMuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdidW5rZXlhJyxcbiAgICAgICAgbmFtZTogJ0J1bmtleWEgQmFzdGlvbicsXG4gICAgICAgIHBvbGl0eTogJ0x1YmEgJiBMdW5kYSBQb2xpdGllcycsXG4gICAgICAgIGtpbmQ6ICdmb3J0JyxcbiAgICAgICAgcmVzb3VyY2U6ICdub25lJyxcbiAgICAgICAgdGVycmFpbjogJ2hpZ2hsYW5kcycsXG4gICAgICAgIHg6IDc1NSxcbiAgICAgICAgeTogNTY1LFxuICAgICAgICByZXNlcnZlczogMTAwLFxuICAgICAgICBiYXNlT3V0cHV0OiAwLFxuICAgICAgICBxdW90YTogJ3N0YW5kYXJkJyxcbiAgICAgICAgZm9ydGlmaWVkOiB0cnVlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiA0NSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdGb3J0aWZpZWQgaGlnaGxhbmQgc3Ryb25naG9sZCBndWFyZGluZyB0aGUgc291dGhlcm4gY29wcGVyIHRyYWRlIHJvdXRlcy4nXG4gICAgICB9XG4gICAgXSxcbiAgICBlZGdlczogW1xuICAgICAgeyBpZDogJ2UxJywgZnJvbTogJ21heW9tYmUnLCB0bzogJ21hdGFkaScsIHRlcnJhaW46ICdyaXZlcicsIG5ldHdvcms6ICdleHRyYWN0aXZlJywgZmxvd1Jlc291cmNlOiAncGFsbV9vaWwnLCBjb3N0RXh0cmFjdGl2ZTogMjUsIGNvc3RMb2NhbDogMjUgfSxcbiAgICAgIHsgaWQ6ICdlMicsIGZyb206ICdlcXVhdGV1cicsIHRvOiAnYnJhenphJywgdGVycmFpbjogJ2p1bmdsZScsIG5ldHdvcms6ICdub25lJywgZmxvd1Jlc291cmNlOiAncnViYmVyJywgY29zdEV4dHJhY3RpdmU6IDQyLCBjb3N0TG9jYWw6IDM4IH0sXG4gICAgICB7IGlkOiAnZTMnLCBmcm9tOiAnZXF1YXRldXInLCB0bzogJ21heW9tYmUnLCB0ZXJyYWluOiAnanVuZ2xlJywgbmV0d29yazogJ25vbmUnLCBmbG93UmVzb3VyY2U6ICdydWJiZXInLCBjb3N0RXh0cmFjdGl2ZTogMzYsIGNvc3RMb2NhbDogMzQgfSxcbiAgICAgIHsgaWQ6ICdlNCcsIGZyb206ICdtYmFuemEnLCB0bzogJ21heW9tYmUnLCB0ZXJyYWluOiAncGxhaW5zJywgbmV0d29yazogJ2xvY2FsJywgZmxvd1Jlc291cmNlOiAnbm9uZScsIGNvc3RFeHRyYWN0aXZlOiAyNCwgY29zdExvY2FsOiAyMiB9LFxuICAgICAgeyBpZDogJ2U1JywgZnJvbTogJ21iYW56YScsIHRvOiAnbXVzaGVuZ2UnLCB0ZXJyYWluOiAncml2ZXInLCBuZXR3b3JrOiAnbm9uZScsIGZsb3dSZXNvdXJjZTogJ25vbmUnLCBjb3N0RXh0cmFjdGl2ZTogMzIsIGNvc3RMb2NhbDogMjggfSxcbiAgICAgIHsgaWQ6ICdlNicsIGZyb206ICdtdXNoZW5nZScsIHRvOiAnZXF1YXRldXInLCB0ZXJyYWluOiAnanVuZ2xlJywgbmV0d29yazogJ25vbmUnLCBmbG93UmVzb3VyY2U6ICdydWJiZXInLCBjb3N0RXh0cmFjdGl2ZTogMzQsIGNvc3RMb2NhbDogMzAgfSxcbiAgICAgIHsgaWQ6ICdlNycsIGZyb206ICdzdGFubGV5dmlsbGUnLCB0bzogJ2VxdWF0ZXVyJywgdGVycmFpbjogJ2p1bmdsZScsIG5ldHdvcms6ICdub25lJywgZmxvd1Jlc291cmNlOiAncnViYmVyJywgY29zdEV4dHJhY3RpdmU6IDM4LCBjb3N0TG9jYWw6IDM0IH0sXG4gICAgICB7IGlkOiAnZTgnLCBmcm9tOiAna2F0YW5nYScsIHRvOiAnYnVua2V5YScsIHRlcnJhaW46ICdoaWdobGFuZHMnLCBuZXR3b3JrOiAnbm9uZScsIGZsb3dSZXNvdXJjZTogJ2NvcHBlcicsIGNvc3RFeHRyYWN0aXZlOiAzNCwgY29zdExvY2FsOiAzMCB9LFxuICAgICAgeyBpZDogJ2U5JywgZnJvbTogJ2J1bmtleWEnLCB0bzogJ211c2hlbmdlJywgdGVycmFpbjogJ3BsYWlucycsIG5ldHdvcms6ICdub25lJywgZmxvd1Jlc291cmNlOiAnY29wcGVyJywgY29zdEV4dHJhY3RpdmU6IDM1LCBjb3N0TG9jYWw6IDMwIH0sXG4gICAgICB7IGlkOiAnZTEwJywgZnJvbTogJ2thdGFuZ2EnLCB0bzogJ3N0YW5sZXl2aWxsZScsIHRlcnJhaW46ICdoaWdobGFuZHMnLCBuZXR3b3JrOiAnbm9uZScsIGZsb3dSZXNvdXJjZTogJ2NvcHBlcicsIGNvc3RFeHRyYWN0aXZlOiA0NCwgY29zdExvY2FsOiA0MCB9XG4gICAgXVxuICB9LFxuXG4gIGV0aGlvcGlhOiB7XG4gICAgaWQ6ICdldGhpb3BpYScsXG4gICAgbmFtZTogJ0V0aGlvcGlhICYgQWR3YSBIaWdobGFuZHMnLFxuICAgIHN1YnRpdGxlOiAnSG9ybiBvZiBBZnJpY2EgXHUyMDIyIEhpZ2hsYW5kIE1pbGl0YXJ5IFJlc2lzdGFuY2UgJiBBcm1zIERpcGxvbWFjeScsXG4gICAgc3RhcnRZZWFyOiAxODg1LFxuICAgIGVuZFllYXI6IDE5MDksXG4gICAgbWF4RXBvY2hzOiAxMixcbiAgICBpbml0aWFsVHJlYXN1cnk6IDEzNSxcbiAgICBpbml0aWFsRGlwbG9tYWN5OiA1LFxuICAgIGluaXRpYWxTb3ZlcmVpZ250eTogNzQsXG4gICAgaW5pdGlhbFVucmVzdDogMTQsXG4gICAgZGVtYW5kVGFyZ2V0czogeyBydWJiZXI6IDIwLCBjb3BwZXI6IDI4LCBwYWxtX29pbDogMjYgfSxcbiAgICBoaXN0b3JpY2FsQ29udGV4dDpcbiAgICAgICdFbmNpcmNsZWQgYnkgSXRhbGlhbiwgQnJpdGlzaCwgYW5kIEZyZW5jaCBjb2FzdGFsIGVuY2xhdmVzIGFsb25nIHRoZSBSZWQgU2VhLCBFdGhpb3BpYSBjb21iaW5lZCBoaWdobGFuZCB0b3BvZ3JhcGh5LCB1bmlmaWVkIGRvbWVzdGljIG5ldHdvcmtzLCBhbmQgYXJtcyBkaXBsb21hY3kgdmlhIERqaWJvdXRpIHRvIHdpbiB0aGUgZGVjaXNpdmUgQmF0dGxlIG9mIEFkd2EgKDE4OTYpLicsXG4gICAgdG9wb2dyYXBoeTogW1xuICAgICAge1xuICAgICAgICBraW5kOiAnbGFuZG1hc3MnLFxuICAgICAgICBwb2ludHM6IFtcbiAgICAgICAgICBbMTEwLCA2MF0sIFs2NjAsIDYwXSwgWzc0MCwgMTc1XSwgWzg4NSwgMjkwXSwgWzEwODUsIDMxNV0sXG4gICAgICAgICAgWzEwNjAsIDU2MF0sIFs4NzUsIDY5NV0sIFsxNDAsIDcwMF1cbiAgICAgICAgXVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2luZDogJ21vdW50YWluJyxcbiAgICAgICAgbGFiZWw6ICdBYnlzc2luaWFuIEhpZ2hsYW5kcycsXG4gICAgICAgIHBvaW50czogW1szMjAsIDE2NV0sIFs2NDUsIDE3NV0sIFs2ODUsIDQ4MF0sIFszNDUsIDUyMF0sIFsyODUsIDMyMF1dXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBraW5kOiAncml2ZXInLFxuICAgICAgICBsYWJlbDogJ0JsdWUgTmlsZSAoQWJheSknLFxuICAgICAgICBwb2ludHM6IFtbNDE1LCAyOTBdLCBbMzYwLCAzNTVdLCBbMjcwLCAzMTBdLCBbMTc1LCAyMzBdXVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2luZDogJ3JpdmVyJyxcbiAgICAgICAgbGFiZWw6ICdBd2FzaCBSaXZlcicsXG4gICAgICAgIHBvaW50czogW1s1MTUsIDQyNV0sIFs2MjUsIDM4MF0sIFs3MjUsIDMxMF1dXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBraW5kOiAnanVuZ2xlJyxcbiAgICAgICAgbGFiZWw6ICdLYWZmYSBGb3Jlc3QnLFxuICAgICAgICBwb2ludHM6IFtbMjQ1LCA0NzBdLCBbNDQwLCA0ODVdLCBbNDIwLCA2MjVdLCBbMjI1LCA2MDBdXVxuICAgICAgfVxuICAgIF0sXG4gICAgaW5kaWdlbm91c1JlZ2lvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0aWdyYXknLFxuICAgICAgICBuYW1lOiAnVGlncmF5IEhpZ2hsYW5kcycsXG4gICAgICAgIGNvbG9yOiAweGI4NzM0YixcbiAgICAgICAgcG9pbnRzOiBbWzQxMCwgMTQwXSwgWzY0MCwgMTQ1XSwgWzY1NSwgMjc1XSwgWzQzNSwgMjg1XV0sXG4gICAgICAgIGxhYmVsWDogNTMwLFxuICAgICAgICBsYWJlbFk6IDIxNVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzaGV3YScsXG4gICAgICAgIG5hbWU6ICdTaGV3YSBJbXBlcmlhbCBDb3JlJyxcbiAgICAgICAgY29sb3I6IDB4Yzk5NjRjLFxuICAgICAgICBwb2ludHM6IFtbMzcwLCAzMDBdLCBbNjM1LCAyOTVdLCBbNjU1LCA0NzVdLCBbMzg1LCA0ODVdXSxcbiAgICAgICAgbGFiZWxYOiA1MTAsXG4gICAgICAgIGxhYmVsWTogMzkwXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2hhcmFyX3JlZycsXG4gICAgICAgIG5hbWU6ICdIYXJhciAmIFNvbWFsaSBUcmFkZScsXG4gICAgICAgIGNvbG9yOiAweDVjODU4MixcbiAgICAgICAgcG9pbnRzOiBbWzY1NSwgMzI1XSwgWzk2NSwgMzQ1XSwgWzkzMCwgNTY1XSwgWzY2MCwgNTIwXV0sXG4gICAgICAgIGxhYmVsWDogODAwLFxuICAgICAgICBsYWJlbFk6IDQ0MFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdrYWZmYV9yZWcnLFxuICAgICAgICBuYW1lOiAnS2FmZmEgJiBTb3V0aGVybiBQb2xpdGllcycsXG4gICAgICAgIGNvbG9yOiAweDczOTE1YSxcbiAgICAgICAgcG9pbnRzOiBbWzIxMCwgNDQ1XSwgWzQ1MCwgNDY1XSwgWzQ0NSwgNjUwXSwgWzIwNSwgNjM1XV0sXG4gICAgICAgIGxhYmVsWDogMzI1LFxuICAgICAgICBsYWJlbFk6IDU1NVxuICAgICAgfVxuICAgIF0sXG4gICAgY29sb25pYWxCb3JkZXJzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZXJpdHJlYV9saW5lJyxcbiAgICAgICAgbGFiZWw6ICdUcmVhdHkgb2YgV3VjaGFsZSBGcm9udGllcicsXG4gICAgICAgIHBvd2VyczogJ0l0YWxpYW4gRXJpdHJlYSAvIEV0aGlvcGlhJyxcbiAgICAgICAgY29sb3I6IDB4OWUyZjI4LFxuICAgICAgICBwb2ludHM6IFtbNDg1LCAxMTVdLCBbNjU1LCAxNzVdLCBbNzg1LCAyNDBdXSxcbiAgICAgICAgY29udGVzdGVkOiB0cnVlLFxuICAgICAgICB0cmVhdHlMb2NrZWQ6IGZhbHNlXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3NvbWFsaV9saW5lJyxcbiAgICAgICAgbGFiZWw6ICdDb2FzdGFsIFBhcnRpdGlvbiBMaW5lJyxcbiAgICAgICAgcG93ZXJzOiAnQnJpdGlzaCAmIEl0YWxpYW4gU29tYWxpbGFuZCcsXG4gICAgICAgIGNvbG9yOiAweDNiNGQ3YSxcbiAgICAgICAgcG9pbnRzOiBbWzc5MCwgMzE1XSwgWzk2NSwgMzg1XSwgWzg4NSwgNjEwXV0sXG4gICAgICAgIGNvbnRlc3RlZDogdHJ1ZSxcbiAgICAgICAgdHJlYXR5TG9ja2VkOiBmYWxzZVxuICAgICAgfVxuICAgIF0sXG4gICAgcml2YWxzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnaXRhbHknLFxuICAgICAgICBuYW1lOiAnS2luZ2RvbSBvZiBJdGFseScsXG4gICAgICAgIHNwaGVyZTogJ1JlZCBTZWEgJiBFcml0cmVhbiBDb2FzdCcsXG4gICAgICAgIHByZXNzdXJlOiA2MixcbiAgICAgICAgcml2YWxyeVdpdGg6ICdGcmVuY2ggRGppYm91dGknLFxuICAgICAgICB0cmVhdHlTaWduZWQ6IGZhbHNlLFxuICAgICAgICBjb2xvcjogJyM5ZTJmMjgnXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2ZyYW5jZV9kamlib3V0aScsXG4gICAgICAgIG5hbWU6ICdGcmVuY2ggU29tYWxpbGFuZCcsXG4gICAgICAgIHNwaGVyZTogJ0RqaWJvdXRpIFJhaWwgJiBBcm1zIFRyYWRlJyxcbiAgICAgICAgcHJlc3N1cmU6IDI4LFxuICAgICAgICByaXZhbHJ5V2l0aDogJ0tpbmdkb20gb2YgSXRhbHknLFxuICAgICAgICB0cmVhdHlTaWduZWQ6IGZhbHNlLFxuICAgICAgICBjb2xvcjogJyMzYjVjOGMnXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2JyaXRhaW5fYWRlbicsXG4gICAgICAgIG5hbWU6ICdCcml0aXNoIEVtcGlyZScsXG4gICAgICAgIHNwaGVyZTogJ05pbGUgJiBaZWlsYSBDb3JyaWRvcicsXG4gICAgICAgIHByZXNzdXJlOiAzOCxcbiAgICAgICAgcml2YWxyeVdpdGg6ICdGcmVuY2ggU29tYWxpbGFuZCcsXG4gICAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICAgIGNvbG9yOiAnIzhjNTMyOCdcbiAgICAgIH1cbiAgICBdLFxuICAgIG5vZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWFzc2F3YScsXG4gICAgICAgIG5hbWU6ICdNYXNzYXdhIFBvcnQnLFxuICAgICAgICBwb2xpdHk6ICdJdGFsaWFuIEVuY2xhdmUnLFxuICAgICAgICBraW5kOiAncG9ydCcsXG4gICAgICAgIHJlc291cmNlOiAnbm9uZScsXG4gICAgICAgIHRlcnJhaW46ICdjb2FzdCcsXG4gICAgICAgIHg6IDY4NSxcbiAgICAgICAgeTogMTQ1LFxuICAgICAgICByZXNlcnZlczogMTAwLFxuICAgICAgICBiYXNlT3V0cHV0OiAwLFxuICAgICAgICBxdW90YTogJ3N0YW5kYXJkJyxcbiAgICAgICAgZm9ydGlmaWVkOiBmYWxzZSxcbiAgICAgICAgbW9kZXJuaXplZDogZmFsc2UsXG4gICAgICAgIHVucmVzdFN0cmlrZTogZmFsc2UsXG4gICAgICAgIGRlZmVuc2VCb251czogMTUsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnUmVkIFNlYSBjb2xvbmlhbCBwb3J0IHNlcnZpbmcgYXMgdGhlIHN0YWdpbmcgZ3JvdW5kIGZvciBub3J0aGVybiBwcmVzc3VyZS4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RqaWJvdXRpJyxcbiAgICAgICAgbmFtZTogJ0RqaWJvdXRpIFBvcnQnLFxuICAgICAgICBwb2xpdHk6ICdGcmVuY2ggRW5jbGF2ZScsXG4gICAgICAgIGtpbmQ6ICdwb3J0JyxcbiAgICAgICAgcmVzb3VyY2U6ICdub25lJyxcbiAgICAgICAgdGVycmFpbjogJ2NvYXN0JyxcbiAgICAgICAgeDogODI1LFxuICAgICAgICB5OiAyODUsXG4gICAgICAgIHJlc2VydmVzOiAxMDAsXG4gICAgICAgIGJhc2VPdXRwdXQ6IDAsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAxNSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdGcmVuY2ggUmVkIFNlYSBvdXRsZXQgZW5hYmxpbmcgYXJtcyBpbXBvcnRzIGFuZCBkaXBsb21hdGljIGNvdW50ZXJ3ZWlnaHQuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhZHdhJyxcbiAgICAgICAgbmFtZTogJ0Fkd2EgQmFzdGlvbicsXG4gICAgICAgIHBvbGl0eTogJ1RpZ3JheSBIaWdobGFuZHMnLFxuICAgICAgICBraW5kOiAnZm9ydCcsXG4gICAgICAgIHJlc291cmNlOiAnbm9uZScsXG4gICAgICAgIHRlcnJhaW46ICdoaWdobGFuZHMnLFxuICAgICAgICB4OiA1NDAsXG4gICAgICAgIHk6IDIwNSxcbiAgICAgICAgcmVzZXJ2ZXM6IDEwMCxcbiAgICAgICAgYmFzZU91dHB1dDogMCxcbiAgICAgICAgcXVvdGE6ICdzdGFuZGFyZCcsXG4gICAgICAgIGZvcnRpZmllZDogdHJ1ZSxcbiAgICAgICAgbW9kZXJuaXplZDogZmFsc2UsXG4gICAgICAgIHVucmVzdFN0cmlrZTogZmFsc2UsXG4gICAgICAgIGRlZmVuc2VCb251czogNTUsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU3RlZXAgaGlnaGxhbmQgcmlkZ2VzIGlkZWFsIGZvciByZXBlbGxpbmcgaW52YWRpbmcgY29sb25pYWwgY29sdW1ucy4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2FkZGlzJyxcbiAgICAgICAgbmFtZTogJ0FkZGlzIEFiYWJhJyxcbiAgICAgICAgcG9saXR5OiAnU2hld2EgSW1wZXJpYWwgQ29yZScsXG4gICAgICAgIGtpbmQ6ICdjaXR5JyxcbiAgICAgICAgcmVzb3VyY2U6ICdub25lJyxcbiAgICAgICAgdGVycmFpbjogJ2hpZ2hsYW5kcycsXG4gICAgICAgIHg6IDUxNSxcbiAgICAgICAgeTogNDEwLFxuICAgICAgICByZXNlcnZlczogMTAwLFxuICAgICAgICBiYXNlT3V0cHV0OiAwLFxuICAgICAgICBxdW90YTogJ3N0YW5kYXJkJyxcbiAgICAgICAgZm9ydGlmaWVkOiBmYWxzZSxcbiAgICAgICAgbW9kZXJuaXplZDogdHJ1ZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiA0MCxcbiAgICAgICAgZGVzY3JpcHRpb246ICdNb2Rlcm5pemluZyBpbXBlcmlhbCBjYXBpdGFsIGNvb3JkaW5hdGluZyBoaWdobGFuZCBkZWZlbnNlIGFuZCBkaXBsb21hY3kuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdoYXJhcicsXG4gICAgICAgIG5hbWU6ICdIYXJhciBDcm9zc3JvYWRzJyxcbiAgICAgICAgcG9saXR5OiAnSGFyYXIgJiBTb21hbGkgVHJhZGUnLFxuICAgICAgICBraW5kOiAnY2l0eScsXG4gICAgICAgIHJlc291cmNlOiAnbm9uZScsXG4gICAgICAgIHRlcnJhaW46ICdoaWdobGFuZHMnLFxuICAgICAgICB4OiA3MjAsXG4gICAgICAgIHk6IDQxMCxcbiAgICAgICAgcmVzZXJ2ZXM6IDEwMCxcbiAgICAgICAgYmFzZU91dHB1dDogMCxcbiAgICAgICAgcXVvdGE6ICdzdGFuZGFyZCcsXG4gICAgICAgIGZvcnRpZmllZDogZmFsc2UsXG4gICAgICAgIG1vZGVybml6ZWQ6IGZhbHNlLFxuICAgICAgICB1bnJlc3RTdHJpa2U6IGZhbHNlLFxuICAgICAgICBkZWZlbnNlQm9udXM6IDMwLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0hpc3RvcmljIGNhcmF2YW4gaHViIGxpbmtpbmcgdGhlIEV0aGlvcGlhbiBwbGF0ZWF1IHRvIFJlZCBTZWEgcG9ydHMuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdrYWZmYScsXG4gICAgICAgIG5hbWU6ICdLYWZmYSBHcm92ZXMnLFxuICAgICAgICBwb2xpdHk6ICdLYWZmYSAmIFNvdXRoZXJuIFBvbGl0aWVzJyxcbiAgICAgICAga2luZDogJ3BhbG1fb2lsJyxcbiAgICAgICAgcmVzb3VyY2U6ICdwYWxtX29pbCcsXG4gICAgICAgIHRlcnJhaW46ICdqdW5nbGUnLFxuICAgICAgICB4OiAzMzUsXG4gICAgICAgIHk6IDU1NSxcbiAgICAgICAgcmVzZXJ2ZXM6IDEwMCxcbiAgICAgICAgYmFzZU91dHB1dDogMjYsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAyNSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdGZXJ0aWxlIHNvdXRoZXJuIGhpZ2hsYW5kIGFncmljdWx0dXJhbCAmIG9pbC1jcm9wIGVzdGF0ZXMuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3b2xsZWdhJyxcbiAgICAgICAgbmFtZTogJ1dvbGxlZ2EgTWluZXMnLFxuICAgICAgICBwb2xpdHk6ICdTaGV3YSBJbXBlcmlhbCBDb3JlJyxcbiAgICAgICAga2luZDogJ21pbmVfY29wcGVyJyxcbiAgICAgICAgcmVzb3VyY2U6ICdjb3BwZXInLFxuICAgICAgICB0ZXJyYWluOiAnaGlnaGxhbmRzJyxcbiAgICAgICAgeDogMzI1LFxuICAgICAgICB5OiAzNTAsXG4gICAgICAgIHJlc2VydmVzOiAxMDAsXG4gICAgICAgIGJhc2VPdXRwdXQ6IDI4LFxuICAgICAgICBxdW90YTogJ3N0YW5kYXJkJyxcbiAgICAgICAgZm9ydGlmaWVkOiBmYWxzZSxcbiAgICAgICAgbW9kZXJuaXplZDogZmFsc2UsXG4gICAgICAgIHVucmVzdFN0cmlrZTogZmFsc2UsXG4gICAgICAgIGRlZmVuc2VCb251czogMzAsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnV2VzdGVybiBwbGF0ZWF1IG1pbmVyYWwgZGVwb3NpdHMgZnVuZGluZyBtb2Rlcm5pemVkIGFybXMgcHVyY2hhc2VzLidcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnb2dhZGVuJyxcbiAgICAgICAgbmFtZTogJ0dvbmRhciBGb3Jlc3QnLFxuICAgICAgICBwb2xpdHk6ICdUaWdyYXkgSGlnaGxhbmRzJyxcbiAgICAgICAga2luZDogJ3J1YmJlcicsXG4gICAgICAgIHJlc291cmNlOiAncnViYmVyJyxcbiAgICAgICAgdGVycmFpbjogJ3JpdmVyJyxcbiAgICAgICAgeDogMzgwLFxuICAgICAgICB5OiAyMjUsXG4gICAgICAgIHJlc2VydmVzOiAxMDAsXG4gICAgICAgIGJhc2VPdXRwdXQ6IDIyLFxuICAgICAgICBxdW90YTogJ3N0YW5kYXJkJyxcbiAgICAgICAgZm9ydGlmaWVkOiBmYWxzZSxcbiAgICAgICAgbW9kZXJuaXplZDogZmFsc2UsXG4gICAgICAgIHVucmVzdFN0cmlrZTogZmFsc2UsXG4gICAgICAgIGRlZmVuc2VCb251czogMjUsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnUmVzaW4gYW5kIGd1bS1ydWJiZXIgd29vZGxhbmRzIGFsb25nIHRoZSB1cHBlciBCbHVlIE5pbGUgdHJpYnV0YXJpZXMuJ1xuICAgICAgfVxuICAgIF0sXG4gICAgZWRnZXM6IFtcbiAgICAgIHsgaWQ6ICdldDEnLCBmcm9tOiAnYWR3YScsIHRvOiAnbWFzc2F3YScsIHRlcnJhaW46ICdoaWdobGFuZHMnLCBuZXR3b3JrOiAnbm9uZScsIGZsb3dSZXNvdXJjZTogJ25vbmUnLCBjb3N0RXh0cmFjdGl2ZTogMzYsIGNvc3RMb2NhbDogMzQgfSxcbiAgICAgIHsgaWQ6ICdldDInLCBmcm9tOiAnYWRkaXMnLCB0bzogJ2Fkd2EnLCB0ZXJyYWluOiAnaGlnaGxhbmRzJywgbmV0d29yazogJ2xvY2FsJywgZmxvd1Jlc291cmNlOiAnbm9uZScsIGNvc3RFeHRyYWN0aXZlOiAzNCwgY29zdExvY2FsOiAyOCB9LFxuICAgICAgeyBpZDogJ2V0MycsIGZyb206ICdhZGRpcycsIHRvOiAnaGFyYXInLCB0ZXJyYWluOiAnaGlnaGxhbmRzJywgbmV0d29yazogJ2xvY2FsJywgZmxvd1Jlc291cmNlOiAnbm9uZScsIGNvc3RFeHRyYWN0aXZlOiAzMiwgY29zdExvY2FsOiAyNiB9LFxuICAgICAgeyBpZDogJ2V0NCcsIGZyb206ICdoYXJhcicsIHRvOiAnZGppYm91dGknLCB0ZXJyYWluOiAncGxhaW5zJywgbmV0d29yazogJ25vbmUnLCBmbG93UmVzb3VyY2U6ICdwYWxtX29pbCcsIGNvc3RFeHRyYWN0aXZlOiAyOCwgY29zdExvY2FsOiAyNiB9LFxuICAgICAgeyBpZDogJ2V0NScsIGZyb206ICd3b2xsZWdhJywgdG86ICdhZGRpcycsIHRlcnJhaW46ICdoaWdobGFuZHMnLCBuZXR3b3JrOiAnbm9uZScsIGZsb3dSZXNvdXJjZTogJ2NvcHBlcicsIGNvc3RFeHRyYWN0aXZlOiAzNCwgY29zdExvY2FsOiAzMCB9LFxuICAgICAgeyBpZDogJ2V0NicsIGZyb206ICdrYWZmYScsIHRvOiAnYWRkaXMnLCB0ZXJyYWluOiAnanVuZ2xlJywgbmV0d29yazogJ25vbmUnLCBmbG93UmVzb3VyY2U6ICdwYWxtX29pbCcsIGNvc3RFeHRyYWN0aXZlOiAzMiwgY29zdExvY2FsOiAyOCB9LFxuICAgICAgeyBpZDogJ2V0NycsIGZyb206ICdvZ2FkZW4nLCB0bzogJ2Fkd2EnLCB0ZXJyYWluOiAncml2ZXInLCBuZXR3b3JrOiAnbm9uZScsIGZsb3dSZXNvdXJjZTogJ3J1YmJlcicsIGNvc3RFeHRyYWN0aXZlOiAyOCwgY29zdExvY2FsOiAyNiB9LFxuICAgICAgeyBpZDogJ2V0OCcsIGZyb206ICdvZ2FkZW4nLCB0bzogJ3dvbGxlZ2EnLCB0ZXJyYWluOiAncml2ZXInLCBuZXR3b3JrOiAnbm9uZScsIGZsb3dSZXNvdXJjZTogJ3J1YmJlcicsIGNvc3RFeHRyYWN0aXZlOiAyOCwgY29zdExvY2FsOiAyNCB9XG4gICAgXVxuICB9LFxuXG4gIHNpYW06IHtcbiAgICBpZDogJ3NpYW0nLFxuICAgIG5hbWU6ICdTaWFtICYgTWVrb25nIEJhc2luJyxcbiAgICBzdWJ0aXRsZTogJ1NvdXRoZWFzdCBBc2lhIFx1MjAyMiBEaXBsb21hdGljIE1vZGVybml6YXRpb24gJiBCdWZmZXItU3RhdGVjcmFmdCcsXG4gICAgc3RhcnRZZWFyOiAxODg1LFxuICAgIGVuZFllYXI6IDE5MDksXG4gICAgbWF4RXBvY2hzOiAxMixcbiAgICBpbml0aWFsVHJlYXN1cnk6IDE1NSxcbiAgICBpbml0aWFsRGlwbG9tYWN5OiA2LFxuICAgIGluaXRpYWxTb3ZlcmVpZ250eTogNzIsXG4gICAgaW5pdGlhbFVucmVzdDogMTUsXG4gICAgZGVtYW5kVGFyZ2V0czogeyBydWJiZXI6IDMyLCBjb3BwZXI6IDMwLCBwYWxtX29pbDogMzQgfSxcbiAgICBoaXN0b3JpY2FsQ29udGV4dDpcbiAgICAgICdXZWRnZWQgYmV0d2VlbiBCcml0aXNoIEJ1cm1hL01hbGF5YSBhbmQgRnJlbmNoIEluZG9jaGluYSwgU2lhbSBwcmVzZXJ2ZWQgaXRzIGluZGVwZW5kZW5jZSBieSBtb2Rlcm5pemluZyBpdHMgbWluaXN0cmllcywgYnVpbGRpbmcgaW50ZWdyYXRlZCBkb21lc3RpYyByYWlsd2F5cyBmcm9tIEJhbmdrb2ssIGFuZCBuZWdvdGlhdGluZyBidWZmZXItc3RhdGUgdHJlYXRpZXMuJyxcbiAgICB0b3BvZ3JhcGh5OiBbXG4gICAgICB7XG4gICAgICAgIGtpbmQ6ICdsYW5kbWFzcycsXG4gICAgICAgIHBvaW50czogW1xuICAgICAgICAgIFsxNDAsIDUwXSwgWzEwNDAsIDUwXSwgWzEwODUsIDM2MF0sIFs5MzUsIDU0MF0sIFs3MjAsIDQ4MF0sXG4gICAgICAgICAgWzU2MCwgNDQ1XSwgWzUxNSwgNjk1XSwgWzQwMCwgNjk1XSwgWzM4MCwgNDcwXSwgWzE5MCwgMzkwXVxuICAgICAgICBdXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBraW5kOiAncml2ZXInLFxuICAgICAgICBsYWJlbDogJ0NoYW8gUGhyYXlhJyxcbiAgICAgICAgcG9pbnRzOiBbWzQ3MCwgMTUwXSwgWzQ5NSwgMjc1XSwgWzUxNSwgNDIwXV1cbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGtpbmQ6ICdyaXZlcicsXG4gICAgICAgIGxhYmVsOiAnTWVrb25nIFJpdmVyJyxcbiAgICAgICAgcG9pbnRzOiBbWzYzMCwgODBdLCBbNzYwLCAxODVdLCBbODQwLCAzMjVdLCBbODk1LCA0NzVdXVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2luZDogJ21vdW50YWluJyxcbiAgICAgICAgbGFiZWw6ICdUZW5hc3NlcmltICYgTGFubmEgUmFuZ2UnLFxuICAgICAgICBwb2ludHM6IFtbMzIwLCAxMTBdLCBbNDQwLCAxMzBdLCBbNDIwLCAzNzVdLCBbMzA1LCAzNDVdXVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2luZDogJ2p1bmdsZScsXG4gICAgICAgIGxhYmVsOiAnTWFsYXkgSXN0aG11cycsXG4gICAgICAgIHBvaW50czogW1s0MTUsIDQ5NV0sIFs1MDUsIDUwNV0sIFs0OTUsIDY3MF0sIFs0MTAsIDY2MF1dXG4gICAgICB9XG4gICAgXSxcbiAgICBpbmRpZ2Vub3VzUmVnaW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2xhbm5hJyxcbiAgICAgICAgbmFtZTogJ0xhbm5hIEtpbmdkb20nLFxuICAgICAgICBjb2xvcjogMHg3MzkxNWEsXG4gICAgICAgIHBvaW50czogW1szNTUsIDEwMF0sIFs1ODAsIDEwNV0sIFs1ODUsIDI1MF0sIFszNjAsIDI1NV1dLFxuICAgICAgICBsYWJlbFg6IDQ3MCxcbiAgICAgICAgbGFiZWxZOiAxNzVcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2hhb19waHJheWEnLFxuICAgICAgICBuYW1lOiAnU2lhbSBSb3lhbCBDb3JlJyxcbiAgICAgICAgY29sb3I6IDB4Yzk5NjRjLFxuICAgICAgICBwb2ludHM6IFtbMzg1LCAyNjVdLCBbNjQ1LCAyNjVdLCBbNjQwLCA0NDVdLCBbMzk1LCA0MzVdXSxcbiAgICAgICAgbGFiZWxYOiA1MTUsXG4gICAgICAgIGxhYmVsWTogMzUwXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2lzYW4nLFxuICAgICAgICBuYW1lOiAnSXNhbiAmIExhbyBUcmlidXRhcmllcycsXG4gICAgICAgIGNvbG9yOiAweGI4NzM0YixcbiAgICAgICAgcG9pbnRzOiBbWzY0MCwgMTY1XSwgWzg2NSwgMTc1XSwgWzg3MCwgMzc1XSwgWzY0NSwgMzY1XV0sXG4gICAgICAgIGxhYmVsWDogNzUwLFxuICAgICAgICBsYWJlbFk6IDI2NVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtYWxheScsXG4gICAgICAgIG5hbWU6ICdTb3V0aGVybiBNYWxheSBTdGF0ZXMnLFxuICAgICAgICBjb2xvcjogMHg1Yzg1ODIsXG4gICAgICAgIHBvaW50czogW1szOTUsIDQ2NV0sIFs1MzAsIDQ3NV0sIFs1MTUsIDY4MF0sIFszOTUsIDY3NV1dLFxuICAgICAgICBsYWJlbFg6IDQ2MCxcbiAgICAgICAgbGFiZWxZOiA1NzVcbiAgICAgIH1cbiAgICBdLFxuICAgIGNvbG9uaWFsQm9yZGVyczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2J1cm1hX2xpbmUnLFxuICAgICAgICBsYWJlbDogJ0JyaXRpc2ggQnVybWEgU3BoZXJlJyxcbiAgICAgICAgcG93ZXJzOiAnQnJpdGFpbiAvIFNpYW0nLFxuICAgICAgICBjb2xvcjogMHg4YzUzMjgsXG4gICAgICAgIHBvaW50czogW1szMTUsIDk1XSwgWzM2NSwgMjYwXSwgWzM5NSwgNDU1XV0sXG4gICAgICAgIGNvbnRlc3RlZDogdHJ1ZSxcbiAgICAgICAgdHJlYXR5TG9ja2VkOiBmYWxzZVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtZWtvbmdfbGluZScsXG4gICAgICAgIGxhYmVsOiAnTWVrb25nIFJpdmVyIFNwaGVyZScsXG4gICAgICAgIHBvd2VyczogJ0ZyYW5jZSAvIFNpYW0nLFxuICAgICAgICBjb2xvcjogMHgzYjVjOGMsXG4gICAgICAgIHBvaW50czogW1s3NTUsIDExMF0sIFs4MzUsIDI3NV0sIFs4OTUsIDQ2NV1dLFxuICAgICAgICBjb250ZXN0ZWQ6IHRydWUsXG4gICAgICAgIHRyZWF0eUxvY2tlZDogZmFsc2VcbiAgICAgIH1cbiAgICBdLFxuICAgIHJpdmFsczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2JyaXRhaW5fYnVybWEnLFxuICAgICAgICBuYW1lOiAnQnJpdGlzaCBFbXBpcmUnLFxuICAgICAgICBzcGhlcmU6ICdCdXJtYSAmIE1hbGF5IFN0cmFpdHMnLFxuICAgICAgICBwcmVzc3VyZTogNDgsXG4gICAgICAgIHJpdmFscnlXaXRoOiAnRnJlbmNoIEluZG9jaGluYScsXG4gICAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICAgIGNvbG9yOiAnIzhjNTMyOCdcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZnJhbmNlX2luZG8nLFxuICAgICAgICBuYW1lOiAnRnJlbmNoIEluZG9jaGluYScsXG4gICAgICAgIHNwaGVyZTogJ01la29uZyAmIFNhaWdvbiBEZWx0YScsXG4gICAgICAgIHByZXNzdXJlOiA1MixcbiAgICAgICAgcml2YWxyeVdpdGg6ICdCcml0aXNoIEVtcGlyZScsXG4gICAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICAgIGNvbG9yOiAnIzNiNWM4YydcbiAgICAgIH1cbiAgICBdLFxuICAgIG5vZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYmFuZ2tvaycsXG4gICAgICAgIG5hbWU6ICdCYW5na29rIENhcGl0YWwnLFxuICAgICAgICBwb2xpdHk6ICdTaWFtIFJveWFsIENvcmUnLFxuICAgICAgICBraW5kOiAnY2l0eScsXG4gICAgICAgIHJlc291cmNlOiAnbm9uZScsXG4gICAgICAgIHRlcnJhaW46ICdyaXZlcicsXG4gICAgICAgIHg6IDUyMCxcbiAgICAgICAgeTogNDA1LFxuICAgICAgICByZXNlcnZlczogMTAwLFxuICAgICAgICBiYXNlT3V0cHV0OiAwLFxuICAgICAgICBxdW90YTogJ3N0YW5kYXJkJyxcbiAgICAgICAgZm9ydGlmaWVkOiBmYWxzZSxcbiAgICAgICAgbW9kZXJuaXplZDogdHJ1ZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAzNSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdSb3lhbCBjYXBpdGFsIHNwZWFyaGVhZGluZyByYWlsIGludGVncmF0aW9uIGFuZCB0cmVhdHkgZGlwbG9tYWN5LidcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncmFuZ29vbicsXG4gICAgICAgIG5hbWU6ICdSYW5nb29uIFBvcnQnLFxuICAgICAgICBwb2xpdHk6ICdCcml0aXNoIEJ1cm1hJyxcbiAgICAgICAga2luZDogJ3BvcnQnLFxuICAgICAgICByZXNvdXJjZTogJ25vbmUnLFxuICAgICAgICB0ZXJyYWluOiAnY29hc3QnLFxuICAgICAgICB4OiAyNDUsXG4gICAgICAgIHk6IDMyNSxcbiAgICAgICAgcmVzZXJ2ZXM6IDEwMCxcbiAgICAgICAgYmFzZU91dHB1dDogMCxcbiAgICAgICAgcXVvdGE6ICdzdGFuZGFyZCcsXG4gICAgICAgIGZvcnRpZmllZDogZmFsc2UsXG4gICAgICAgIG1vZGVybml6ZWQ6IGZhbHNlLFxuICAgICAgICB1bnJlc3RTdHJpa2U6IGZhbHNlLFxuICAgICAgICBkZWZlbnNlQm9udXM6IDE1LFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0JyaXRpc2ggSW5kaWFuIE9jZWFuIHBvcnQgcHVsbGluZyB0aW1iZXIgYW5kIG1pbmVyYWxzIHdlc3R3YXJkLidcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2FpZ29uJyxcbiAgICAgICAgbmFtZTogJ1NhaWdvbiBQb3J0JyxcbiAgICAgICAgcG9saXR5OiAnRnJlbmNoIEluZG9jaGluYScsXG4gICAgICAgIGtpbmQ6ICdwb3J0JyxcbiAgICAgICAgcmVzb3VyY2U6ICdub25lJyxcbiAgICAgICAgdGVycmFpbjogJ2NvYXN0JyxcbiAgICAgICAgeDogOTIwLFxuICAgICAgICB5OiA0NzAsXG4gICAgICAgIHJlc2VydmVzOiAxMDAsXG4gICAgICAgIGJhc2VPdXRwdXQ6IDAsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAxNSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdGcmVuY2ggY29sb25pYWwgZXhwb3J0IGh1YiBhdCB0aGUgbW91dGggb2YgdGhlIE1la29uZyBEZWx0YS4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NoaWFuZ21haScsXG4gICAgICAgIG5hbWU6ICdDaGlhbmcgTWFpJyxcbiAgICAgICAgcG9saXR5OiAnTGFubmEgS2luZ2RvbScsXG4gICAgICAgIGtpbmQ6ICdwYWxtX29pbCcsXG4gICAgICAgIHJlc291cmNlOiAncGFsbV9vaWwnLFxuICAgICAgICB0ZXJyYWluOiAnaGlnaGxhbmRzJyxcbiAgICAgICAgeDogNDcwLFxuICAgICAgICB5OiAxNzAsXG4gICAgICAgIHJlc2VydmVzOiAxMDAsXG4gICAgICAgIGJhc2VPdXRwdXQ6IDI4LFxuICAgICAgICBxdW90YTogJ3N0YW5kYXJkJyxcbiAgICAgICAgZm9ydGlmaWVkOiBmYWxzZSxcbiAgICAgICAgbW9kZXJuaXplZDogZmFsc2UsXG4gICAgICAgIHVucmVzdFN0cmlrZTogZmFsc2UsXG4gICAgICAgIGRlZmVuc2VCb251czogMzAsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnTm9ydGhlcm4gdGVhaywgcmljZSwgYW5kIG9pbC1jcm9wIGNlbnRlciBsaW5rZWQgYnkgcml2ZXIgYW5kIG1vdW50YWluIHBhc3Nlcy4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2tvcmF0JyxcbiAgICAgICAgbmFtZTogJ0tvcmF0IEJhc3Rpb24nLFxuICAgICAgICBwb2xpdHk6ICdJc2FuICYgTGFvIFRyaWJ1dGFyaWVzJyxcbiAgICAgICAga2luZDogJ2ZvcnQnLFxuICAgICAgICByZXNvdXJjZTogJ25vbmUnLFxuICAgICAgICB0ZXJyYWluOiAncGxhaW5zJyxcbiAgICAgICAgeDogNjg1LFxuICAgICAgICB5OiAzMTUsXG4gICAgICAgIHJlc2VydmVzOiAxMDAsXG4gICAgICAgIGJhc2VPdXRwdXQ6IDAsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IHRydWUsXG4gICAgICAgIG1vZGVybml6ZWQ6IGZhbHNlLFxuICAgICAgICB1bnJlc3RTdHJpa2U6IGZhbHNlLFxuICAgICAgICBkZWZlbnNlQm9udXM6IDQwLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1N0cmF0ZWdpYyBlYXN0ZXJuIHBsYXRlYXUgZ2Fycmlzb24gYW5jaG9yaW5nIHRoZSBNZWtvbmcgZnJvbnRpZXIuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsdWFuZycsXG4gICAgICAgIG5hbWU6ICdNZWtvbmcgTWluZXMnLFxuICAgICAgICBwb2xpdHk6ICdJc2FuICYgTGFvIFRyaWJ1dGFyaWVzJyxcbiAgICAgICAga2luZDogJ21pbmVfY29wcGVyJyxcbiAgICAgICAgcmVzb3VyY2U6ICdjb3BwZXInLFxuICAgICAgICB0ZXJyYWluOiAncml2ZXInLFxuICAgICAgICB4OiA3NzUsXG4gICAgICAgIHk6IDIwNSxcbiAgICAgICAgcmVzZXJ2ZXM6IDEwMCxcbiAgICAgICAgYmFzZU91dHB1dDogMzAsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAyMCxcbiAgICAgICAgZGVzY3JpcHRpb246ICdUaW4gYW5kIGNvcHBlciBvcmUgZmllbGRzIGFsb25nIHRoZSBjb250ZXN0ZWQgTWVrb25nIHdhdGVyc2hlZC4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3BodWtldCcsXG4gICAgICAgIG5hbWU6ICdJc3RobXVzIFJ1YmJlcicsXG4gICAgICAgIHBvbGl0eTogJ1NvdXRoZXJuIE1hbGF5IFN0YXRlcycsXG4gICAgICAgIGtpbmQ6ICdydWJiZXInLFxuICAgICAgICByZXNvdXJjZTogJ3J1YmJlcicsXG4gICAgICAgIHRlcnJhaW46ICdqdW5nbGUnLFxuICAgICAgICB4OiA0NTUsXG4gICAgICAgIHk6IDU5MCxcbiAgICAgICAgcmVzZXJ2ZXM6IDEwMCxcbiAgICAgICAgYmFzZU91dHB1dDogMzIsXG4gICAgICAgIHF1b3RhOiAnc3RhbmRhcmQnLFxuICAgICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgICBtb2Rlcm5pemVkOiBmYWxzZSxcbiAgICAgICAgdW5yZXN0U3RyaWtlOiBmYWxzZSxcbiAgICAgICAgZGVmZW5zZUJvbnVzOiAyMCxcbiAgICAgICAgZGVzY3JpcHRpb246ICdTb3V0aGVybiB0cm9waWNhbCBydWJiZXIgYW5kIHRpbiBlc3RhdGVzIHByaXplZCBieSBCcml0aXNoIE1hbGF5YS4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3NpbmdhcG9yZV9wb3J0JyxcbiAgICAgICAgbmFtZTogJ1BlbmFuZyBQb3J0JyxcbiAgICAgICAgcG9saXR5OiAnQnJpdGlzaCBTdHJhaXRzJyxcbiAgICAgICAga2luZDogJ3BvcnQnLFxuICAgICAgICByZXNvdXJjZTogJ25vbmUnLFxuICAgICAgICB0ZXJyYWluOiAnY29hc3QnLFxuICAgICAgICB4OiA0NTUsXG4gICAgICAgIHk6IDY4NSxcbiAgICAgICAgcmVzZXJ2ZXM6IDEwMCxcbiAgICAgICAgYmFzZU91dHB1dDogMCxcbiAgICAgICAgcXVvdGE6ICdzdGFuZGFyZCcsXG4gICAgICAgIGZvcnRpZmllZDogZmFsc2UsXG4gICAgICAgIG1vZGVybml6ZWQ6IGZhbHNlLFxuICAgICAgICB1bnJlc3RTdHJpa2U6IGZhbHNlLFxuICAgICAgICBkZWZlbnNlQm9udXM6IDE1LFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1N0cmFpdHMgZXhwb3J0IHBvcnQgc2hpcHBpbmcgc291dGhlcm4gcnViYmVyIGFuZCB0aW4gdG8gRXVyb3BlLidcbiAgICAgIH1cbiAgICBdLFxuICAgIGVkZ2VzOiBbXG4gICAgICB7IGlkOiAnczEnLCBmcm9tOiAnY2hpYW5nbWFpJywgdG86ICdiYW5na29rJywgdGVycmFpbjogJ3JpdmVyJywgbmV0d29yazogJ2xvY2FsJywgZmxvd1Jlc291cmNlOiAncGFsbV9vaWwnLCBjb3N0RXh0cmFjdGl2ZTogMzAsIGNvc3RMb2NhbDogMjYgfSxcbiAgICAgIHsgaWQ6ICdzMicsIGZyb206ICdjaGlhbmdtYWknLCB0bzogJ3Jhbmdvb24nLCB0ZXJyYWluOiAnaGlnaGxhbmRzJywgbmV0d29yazogJ25vbmUnLCBmbG93UmVzb3VyY2U6ICdwYWxtX29pbCcsIGNvc3RFeHRyYWN0aXZlOiAzNiwgY29zdExvY2FsOiAzNCB9LFxuICAgICAgeyBpZDogJ3MzJywgZnJvbTogJ2Jhbmdrb2snLCB0bzogJ2tvcmF0JywgdGVycmFpbjogJ3BsYWlucycsIG5ldHdvcms6ICdub25lJywgZmxvd1Jlc291cmNlOiAnbm9uZScsIGNvc3RFeHRyYWN0aXZlOiAyNiwgY29zdExvY2FsOiAyNCB9LFxuICAgICAgeyBpZDogJ3M0JywgZnJvbTogJ2x1YW5nJywgdG86ICdrb3JhdCcsIHRlcnJhaW46ICdyaXZlcicsIG5ldHdvcms6ICdub25lJywgZmxvd1Jlc291cmNlOiAnY29wcGVyJywgY29zdEV4dHJhY3RpdmU6IDMwLCBjb3N0TG9jYWw6IDI4IH0sXG4gICAgICB7IGlkOiAnczUnLCBmcm9tOiAnbHVhbmcnLCB0bzogJ3NhaWdvbicsIHRlcnJhaW46ICdyaXZlcicsIG5ldHdvcms6ICdub25lJywgZmxvd1Jlc291cmNlOiAnY29wcGVyJywgY29zdEV4dHJhY3RpdmU6IDM4LCBjb3N0TG9jYWw6IDM2IH0sXG4gICAgICB7IGlkOiAnczYnLCBmcm9tOiAna29yYXQnLCB0bzogJ3NhaWdvbicsIHRlcnJhaW46ICdwbGFpbnMnLCBuZXR3b3JrOiAnbm9uZScsIGZsb3dSZXNvdXJjZTogJ25vbmUnLCBjb3N0RXh0cmFjdGl2ZTogMzIsIGNvc3RMb2NhbDogMzAgfSxcbiAgICAgIHsgaWQ6ICdzNycsIGZyb206ICdwaHVrZXQnLCB0bzogJ3NpbmdhcG9yZV9wb3J0JywgdGVycmFpbjogJ2p1bmdsZScsIG5ldHdvcms6ICdleHRyYWN0aXZlJywgZmxvd1Jlc291cmNlOiAncnViYmVyJywgY29zdEV4dHJhY3RpdmU6IDI0LCBjb3N0TG9jYWw6IDI0IH0sXG4gICAgICB7IGlkOiAnczgnLCBmcm9tOiAncGh1a2V0JywgdG86ICdiYW5na29rJywgdGVycmFpbjogJ2p1bmdsZScsIG5ldHdvcms6ICdub25lJywgZmxvd1Jlc291cmNlOiAncnViYmVyJywgY29zdEV4dHJhY3RpdmU6IDM0LCBjb3N0TG9jYWw6IDMwIH1cbiAgICBdXG4gIH1cbn07XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IFNDRU5BUklPUyB9IGZyb20gJy4vc2NlbmFyaW9zJztcbmltcG9ydCB7XG4gIEJ1aWxkTW9kZSxcbiAgQ29ycmlkb3JFZGdlLFxuICBHYW1lUmVwb3J0LFxuICBMYXllclN0YXRlLFxuICBNYXBOb2RlLFxuICBOZXR3b3JrS2luZCxcbiAgUXVvdGFMZXZlbCxcbiAgU2NlbmFyaW9EYXRhLFxuICBTY2VuYXJpb0lkLFxuICBTaW1FdmVudExvZyxcbiAgU2ltdWxhdGlvblN0YXRlXG59IGZyb20gJy4vdHlwZXMnO1xuXG5mdW5jdGlvbiBjbG9uZVNjZW5hcmlvKGlkOiBTY2VuYXJpb0lkKTogU2NlbmFyaW9EYXRhIHtcbiAgcmV0dXJuIEpTT04ucGFyc2UoSlNPTi5zdHJpbmdpZnkoU0NFTkFSSU9TW2lkXSkpIGFzIFNjZW5hcmlvRGF0YTtcbn1cblxuZXhwb3J0IGNsYXNzIFNpbXVsYXRpb25FbmdpbmUgZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwdWJsaWMgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZTtcbiAgcHVibGljIHNjZW5hcmlvOiBTY2VuYXJpb0RhdGE7XG5cbiAgY29uc3RydWN0b3IoaW5pdGlhbFNjZW5hcmlvOiBTY2VuYXJpb0lkID0gJ2NvbmdvJykge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zY2VuYXJpbyA9IGNsb25lU2NlbmFyaW8oaW5pdGlhbFNjZW5hcmlvKTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUodGhpcy5zY2VuYXJpbywgJ3RpdGxlJyk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUluaXRpYWxTdGF0ZShzYzogU2NlbmFyaW9EYXRhLCBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycpOiBTaW11bGF0aW9uU3RhdGUge1xuICAgIGNvbnN0IHN0YXRlOiBTaW11bGF0aW9uU3RhdGUgPSB7XG4gICAgICBzY3JlZW4sXG4gICAgICBzY2VuYXJpb0lkOiBzYy5pZCxcbiAgICAgIHllYXI6IHNjLnN0YXJ0WWVhcixcbiAgICAgIGVwb2NoOiAxLFxuICAgICAgbWF4RXBvY2hzOiBzYy5tYXhFcG9jaHMsXG4gICAgICB0cmVhc3VyeTogc2MuaW5pdGlhbFRyZWFzdXJ5LFxuICAgICAgZGlwbG9tYWN5OiBzYy5pbml0aWFsRGlwbG9tYWN5LFxuICAgICAgc292ZXJlaWdudHk6IHNjLmluaXRpYWxTb3ZlcmVpZ250eSxcbiAgICAgIHVucmVzdDogc2MuaW5pdGlhbFVucmVzdCxcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgZGVtYW5kTWV0OiB7IHJ1YmJlcjogMCwgY29wcGVyOiAwLCBwYWxtX29pbDogMCB9LFxuICAgICAgbGF5ZXJzOiB7XG4gICAgICAgIGluZGlnZW5vdXM6IHRydWUsXG4gICAgICAgIGNvbG9uaWFsOiB0cnVlLFxuICAgICAgICBmbG93czogdHJ1ZSxcbiAgICAgICAgdGVycmFpbjogdHJ1ZVxuICAgICAgfSxcbiAgICAgIGJ1aWxkTW9kZTogJ2luc3BlY3QnLFxuICAgICAgc2VsZWN0ZWROb2RlSWQ6IHNjLm5vZGVzWzBdPy5pZCA/PyBudWxsLFxuICAgICAgcGVuZGluZ0Zyb21Ob2RlSWQ6IG51bGwsXG4gICAgICBub2Rlczogc2Mubm9kZXMsXG4gICAgICBlZGdlczogc2MuZWRnZXMsXG4gICAgICBjb2xvbmlhbEJvcmRlcnM6IHNjLmNvbG9uaWFsQm9yZGVycyxcbiAgICAgIHJpdmFsczogc2Mucml2YWxzLFxuICAgICAgbGF0ZXN0RXZlbnQ6IHtcbiAgICAgICAgeWVhcjogc2Muc3RhcnRZZWFyLFxuICAgICAgICB0YWc6ICdEaXNwYXRjaCcsXG4gICAgICAgIG1lc3NhZ2U6IHNjLmhpc3RvcmljYWxDb250ZXh0XG4gICAgICB9LFxuICAgICAgcmVwb3J0OiBudWxsXG4gICAgfTtcbiAgICB0aGlzLnJlY29tcHV0ZURlbWFuZChzdGF0ZSwgc2MpO1xuICAgIHRoaXMucmVjb21wdXRlU2NvcmUoc3RhdGUpO1xuICAgIHJldHVybiBzdGF0ZTtcbiAgfVxuXG4gIHB1YmxpYyBsb2FkU2NlbmFyaW8oaWQ6IFNjZW5hcmlvSWQsIHN0YXJ0UGxheWluZyA9IGZhbHNlKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuYXJpbyA9IGNsb25lU2NlbmFyaW8oaWQpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSh0aGlzLnNjZW5hcmlvLCBzdGFydFBsYXlpbmcgPyAncGxheWluZycgOiAndGl0bGUnKTtcbiAgICB0aGlzLmVtaXQoJ3NjZW5hcmlvQ2hhbmdlZCcsIHRoaXMuc2NlbmFyaW8sIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc3RhbXAnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHJldHVyblRvVGl0bGUoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkU2NlbmFyaW8odGhpcy5zdGF0ZS5zY2VuYXJpb0lkLCBmYWxzZSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTGF5ZXIobGF5ZXI6IGtleW9mIExheWVyU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmxheWVyc1tsYXllcl0gPSAhdGhpcy5zdGF0ZS5sYXllcnNbbGF5ZXJdO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRCdWlsZE1vZGUobW9kZTogQnVpbGRNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5idWlsZE1vZGUgPSBtb2RlO1xuICAgIHRoaXMuc3RhdGUucGVuZGluZ0Zyb21Ob2RlSWQgPSBtb2RlID09PSAnaW5zcGVjdCcgPyBudWxsIDogdGhpcy5zdGF0ZS5zZWxlY3RlZE5vZGVJZDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Tm9kZShub2RlSWQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoIW5vZGVJZCkge1xuICAgICAgdGhpcy5zdGF0ZS5zZWxlY3RlZE5vZGVJZCA9IG51bGw7XG4gICAgICB0aGlzLnN0YXRlLnBlbmRpbmdGcm9tTm9kZUlkID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGUuYnVpbGRNb2RlICE9PSAnaW5zcGVjdCcgJiYgdGhpcy5zdGF0ZS5wZW5kaW5nRnJvbU5vZGVJZCAmJiB0aGlzLnN0YXRlLnBlbmRpbmdGcm9tTm9kZUlkICE9PSBub2RlSWQpIHtcbiAgICAgIGNvbnN0IGVkZ2UgPSB0aGlzLmZpbmRFZGdlQmV0d2Vlbih0aGlzLnN0YXRlLnBlbmRpbmdGcm9tTm9kZUlkLCBub2RlSWQpO1xuICAgICAgaWYgKGVkZ2UpIHtcbiAgICAgICAgY29uc3QgYnVpbHQgPSB0aGlzLmJ1aWxkQ29ycmlkb3IoZWRnZS5pZCwgdGhpcy5zdGF0ZS5idWlsZE1vZGUpO1xuICAgICAgICBpZiAoYnVpbHQpIHtcbiAgICAgICAgICB0aGlzLnN0YXRlLnNlbGVjdGVkTm9kZUlkID0gbm9kZUlkO1xuICAgICAgICAgIHRoaXMuc3RhdGUucGVuZGluZ0Zyb21Ob2RlSWQgPSBub2RlSWQ7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkTm9kZUlkID0gbm9kZUlkO1xuICAgIGlmICh0aGlzLnN0YXRlLmJ1aWxkTW9kZSAhPT0gJ2luc3BlY3QnKSB7XG4gICAgICB0aGlzLnN0YXRlLnBlbmRpbmdGcm9tTm9kZUlkID0gbm9kZUlkO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgZmluZEVkZ2VCZXR3ZWVuKGE6IHN0cmluZywgYjogc3RyaW5nKTogQ29ycmlkb3JFZGdlIHwgdW5kZWZpbmVkIHtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZS5lZGdlcy5maW5kKFxuICAgICAgKGUpID0+IChlLmZyb20gPT09IGEgJiYgZS50byA9PT0gYikgfHwgKGUuZnJvbSA9PT0gYiAmJiBlLnRvID09PSBhKVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Tm9kZShpZDogc3RyaW5nKTogTWFwTm9kZSB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIHRoaXMuc3RhdGUubm9kZXMuZmluZCgobikgPT4gbi5pZCA9PT0gaWQpO1xuICB9XG5cbiAgcHVibGljIGdldENvbm5lY3RlZEVkZ2VzKG5vZGVJZDogc3RyaW5nKTogQ29ycmlkb3JFZGdlW10ge1xuICAgIHJldHVybiB0aGlzLnN0YXRlLmVkZ2VzLmZpbHRlcigoZSkgPT4gZS5mcm9tID09PSBub2RlSWQgfHwgZS50byA9PT0gbm9kZUlkKTtcbiAgfVxuXG4gIHB1YmxpYyBidWlsZENvcnJpZG9yKGVkZ2VJZDogc3RyaW5nLCBraW5kOiAnZXh0cmFjdGl2ZScgfCAnbG9jYWwnKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBlZGdlID0gdGhpcy5zdGF0ZS5lZGdlcy5maW5kKChlKSA9PiBlLmlkID09PSBlZGdlSWQpO1xuICAgIGlmICghZWRnZSB8fCBlZGdlLm5ldHdvcmsgPT09IGtpbmQpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGNvc3QgPSBraW5kID09PSAnZXh0cmFjdGl2ZScgPyBlZGdlLmNvc3RFeHRyYWN0aXZlIDogZWRnZS5jb3N0TG9jYWw7XG4gICAgaWYgKHRoaXMuc3RhdGUudHJlYXN1cnkgPCBjb3N0KSB7XG4gICAgICB0aGlzLnB1c2hFdmVudCgnRGlzcGF0Y2gnLCBgSW5zdWZmaWNpZW50IGZ1bmRzIChcdTAwQTMke2Nvc3R9IHJlcXVpcmVkKSB0byBjb25zdHJ1Y3QgY29ycmlkb3IuYCk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd1bnJlc3QnKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBjb3N0O1xuICAgIGVkZ2UubmV0d29yayA9IGtpbmQ7XG5cbiAgICBpZiAoa2luZCA9PT0gJ2V4dHJhY3RpdmUnKSB7XG4gICAgICB0aGlzLnN0YXRlLnVucmVzdCA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS51bnJlc3QgKyA2LCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSAtIDMsIDAsIDEwMCk7XG4gICAgICB0aGlzLnB1c2hFdmVudCgnRGlzcGF0Y2gnLCBgRXh0cmFjdGl2ZSByYWlsIGNvcnJpZG9yIGxhaWQgKFx1MDBBMyR7Y29zdH0pLiBFeHBvcnQgY2FwYWNpdHkgcmlzZXMsIGJ1dCBsb2NhbCB1bnJlc3QgY2xpbWJzLmApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAncmFpbCcpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXRlLnNvdmVyZWlnbnR5ID0gdGhpcy5jbGFtcCh0aGlzLnN0YXRlLnNvdmVyZWlnbnR5ICsgNSwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUudW5yZXN0ID0gdGhpcy5jbGFtcCh0aGlzLnN0YXRlLnVucmVzdCAtIDQsIDAsIDEwMCk7XG4gICAgICB0aGlzLnB1c2hFdmVudCgnRGlzcGF0Y2gnLCBgSW50ZWdyYXRlZCBsb2NhbCBuZXR3b3JrIGNvbXBsZXRlZCAoXHUwMEEzJHtjb3N0fSkuIFJlZ2lvbmFsIHJlc2lsaWVuY2UgJiBzb3ZlcmVpZ250eSBzdHJlbmd0aGVuZWQuYCk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdsb2NhbCcpO1xuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlRGVtYW5kKHRoaXMuc3RhdGUsIHRoaXMuc2NlbmFyaW8pO1xuICAgIHRoaXMucmVjb21wdXRlU2NvcmUodGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzZXROb2RlUXVvdGEobm9kZUlkOiBzdHJpbmcsIHF1b3RhOiBRdW90YUxldmVsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBub2RlID0gdGhpcy5nZXROb2RlKG5vZGVJZCk7XG4gICAgaWYgKCFub2RlIHx8IG5vZGUucmVzb3VyY2UgPT09ICdub25lJykgcmV0dXJuO1xuICAgIG5vZGUucXVvdGEgPSBxdW90YTtcbiAgICBpZiAocXVvdGEgPT09ICdmb3JjZWQnKSB7XG4gICAgICB0aGlzLnN0YXRlLnVucmVzdCA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS51bnJlc3QgKyA1LCAwLCAxMDApO1xuICAgICAgdGhpcy5wdXNoRXZlbnQoJ1VucmVzdCcsIGBGb3JjZWQgZXh0cmFjdGlvbiBxdW90YSBpbXBvc2VkIGF0ICR7bm9kZS5uYW1lfS4gT3V0cHV0IHN1cmdlcyB3aGlsZSB1bnJlc3QgZXNjYWxhdGVzLmApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndW5yZXN0Jyk7XG4gICAgfSBlbHNlIGlmIChxdW90YSA9PT0gJ2xvdycpIHtcbiAgICAgIHRoaXMuc3RhdGUudW5yZXN0ID0gdGhpcy5jbGFtcCh0aGlzLnN0YXRlLnVucmVzdCAtIDMsIDAsIDEwMCk7XG4gICAgICB0aGlzLnB1c2hFdmVudCgnRGlzcGF0Y2gnLCBgU3VzdGFpbmFibGUgbG93IHF1b3RhIGFkb3B0ZWQgYXQgJHtub2RlLm5hbWV9LCBwcmVzZXJ2aW5nIHJlc2VydmVzLmApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wdXNoRXZlbnQoJ0Rpc3BhdGNoJywgYFN0YW5kYXJkIGV4dHJhY3Rpb24gcXVvdGEgc2V0IGF0ICR7bm9kZS5uYW1lfS5gKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgfVxuICAgIHRoaXMucmVjb21wdXRlRGVtYW5kKHRoaXMuc3RhdGUsIHRoaXMuc2NlbmFyaW8pO1xuICAgIHRoaXMucmVjb21wdXRlU2NvcmUodGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlU3RyaWtlKG5vZGVJZDogc3RyaW5nLCBtZXRob2Q6ICdyZWZvcm0nIHwgJ3N1cHByZXNzJyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3Qgbm9kZSA9IHRoaXMuZ2V0Tm9kZShub2RlSWQpO1xuICAgIGlmICghbm9kZSB8fCAhbm9kZS51bnJlc3RTdHJpa2UpIHJldHVybjtcblxuICAgIGlmIChtZXRob2QgPT09ICdyZWZvcm0nKSB7XG4gICAgICBjb25zdCBjb3N0ID0gMjI7XG4gICAgICBpZiAodGhpcy5zdGF0ZS50cmVhc3VyeSA8IGNvc3QpIHtcbiAgICAgICAgdGhpcy5wdXNoRXZlbnQoJ1VucmVzdCcsIGBOZWVkIFx1MDBBMyR7Y29zdH0gdG8gZ3JhbnQgbGFib3IgcmVmb3JtcyBhdCAke25vZGUubmFtZX0uYCk7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VucmVzdCcpO1xuICAgICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgICBub2RlLnVucmVzdFN0cmlrZSA9IGZhbHNlO1xuICAgICAgaWYgKG5vZGUucXVvdGEgPT09ICdmb3JjZWQnKSBub2RlLnF1b3RhID0gJ3N0YW5kYXJkJztcbiAgICAgIHRoaXMuc3RhdGUudW5yZXN0ID0gdGhpcy5jbGFtcCh0aGlzLnN0YXRlLnVucmVzdCAtIDEyLCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSArIDQsIDAsIDEwMCk7XG4gICAgICB0aGlzLnB1c2hFdmVudCgnRGlzcGF0Y2gnLCBgTGFib3IgcmVmb3JtcyAmIGZhaXIgd2FnZXMgZW5kIHRoZSBzdHJpa2UgYXQgJHtub2RlLm5hbWV9LmApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnbG9jYWwnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY29zdCA9IDE1O1xuICAgICAgaWYgKHRoaXMuc3RhdGUudHJlYXN1cnkgPCBjb3N0KSByZXR1cm47XG4gICAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgICBub2RlLnVucmVzdFN0cmlrZSA9IGZhbHNlO1xuICAgICAgdGhpcy5zdGF0ZS51bnJlc3QgPSB0aGlzLmNsYW1wKHRoaXMuc3RhdGUudW5yZXN0ICsgOCwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUuc292ZXJlaWdudHkgPSB0aGlzLmNsYW1wKHRoaXMuc3RhdGUuc292ZXJlaWdudHkgLSA2LCAwLCAxMDApO1xuICAgICAgdGhpcy5wdXNoRXZlbnQoJ1VucmVzdCcsIGBDb2VyY2l2ZSBzdXBwcmVzc2lvbiByZW9wZW5zICR7bm9kZS5uYW1lfSwgYnV0IGRlZXBlbnMgcmVzZW50bWVudCBhY3Jvc3MgdGhlIGJhc2luLmApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndW5yZXN0Jyk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWNvbXB1dGVEZW1hbmQodGhpcy5zdGF0ZSwgdGhpcy5zY2VuYXJpbyk7XG4gICAgdGhpcy5yZWNvbXB1dGVTY29yZSh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGZvcnRpZnlOb2RlKG5vZGVJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBub2RlID0gdGhpcy5nZXROb2RlKG5vZGVJZCk7XG4gICAgaWYgKCFub2RlIHx8IG5vZGUuZm9ydGlmaWVkKSByZXR1cm47XG4gICAgY29uc3QgY29zdCA9IG5vZGUudGVycmFpbiA9PT0gJ2hpZ2hsYW5kcycgPyAyOCA6IDM2O1xuICAgIGlmICh0aGlzLnN0YXRlLnRyZWFzdXJ5IDwgY29zdCkge1xuICAgICAgdGhpcy5wdXNoRXZlbnQoJ0RlZmVuc2UnLCBgTmVlZCBcdTAwQTMke2Nvc3R9IHRvIGZvcnRpZnkgJHtub2RlLm5hbWV9IHdpdGggbW9kZXJuaXplZCBhcm1zLmApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndW5yZXN0Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgbm9kZS5mb3J0aWZpZWQgPSB0cnVlO1xuICAgIG5vZGUuZGVmZW5zZUJvbnVzICs9IG5vZGUudGVycmFpbiA9PT0gJ2hpZ2hsYW5kcycgPyAyNSA6IDE1O1xuICAgIHRoaXMuc3RhdGUuc292ZXJlaWdudHkgPSB0aGlzLmNsYW1wKHRoaXMuc3RhdGUuc292ZXJlaWdudHkgKyA2LCAwLCAxMDApO1xuICAgIHRoaXMucHVzaEV2ZW50KFxuICAgICAgJ0RlZmVuc2UnLFxuICAgICAgYCR7bm9kZS5uYW1lfSBmb3J0aWZpZWQgd2l0aCBtb2Rlcm5pemVkIGFydGlsbGVyeSAoJHtub2RlLnRlcnJhaW4gPT09ICdoaWdobGFuZHMnID8gJ0hpZ2hsYW5kIGFkdmFudGFnZSEnIDogJ0dhcnJpc29uIHJlYWR5J30pLmBcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0YW1wJyk7XG4gICAgdGhpcy5yZWNvbXB1dGVTY29yZSh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIG1vZGVybml6ZUNhcGl0YWwobm9kZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLmdldE5vZGUobm9kZUlkKTtcbiAgICBpZiAoIW5vZGUgfHwgbm9kZS5tb2Rlcm5pemVkIHx8IG5vZGUua2luZCAhPT0gJ2NpdHknKSByZXR1cm47XG4gICAgY29uc3QgY29zdCA9IDM1O1xuICAgIGlmICh0aGlzLnN0YXRlLnRyZWFzdXJ5IDwgY29zdCkge1xuICAgICAgdGhpcy5wdXNoRXZlbnQoJ0Rpc3BhdGNoJywgYE5lZWQgXHUwMEEzJHtjb3N0fSB0byBmdW5kIGFkbWluaXN0cmF0aXZlIG1vZGVybml6YXRpb24gYXQgJHtub2RlLm5hbWV9LmApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndW5yZXN0Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgbm9kZS5tb2Rlcm5pemVkID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLmRpcGxvbWFjeSArPSAyO1xuICAgIHRoaXMuc3RhdGUuc292ZXJlaWdudHkgPSB0aGlzLmNsYW1wKHRoaXMuc3RhdGUuc292ZXJlaWdudHkgKyA4LCAwLCAxMDApO1xuICAgIHRoaXMuc3RhdGUudW5yZXN0ID0gdGhpcy5jbGFtcCh0aGlzLnN0YXRlLnVucmVzdCAtIDUsIDAsIDEwMCk7XG4gICAgdGhpcy5wdXNoRXZlbnQoJ1RyZWF0eScsIGBEaXBsb21hdGljICYgYWRtaW5pc3RyYXRpdmUgbW9kZXJuaXphdGlvbiBjb21wbGV0ZWQgaW4gJHtub2RlLm5hbWV9ICgrMiBTZWFscywgKzglIFNvdmVyZWlnbnR5KS5gKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdsb2NhbCcpO1xuICAgIHRoaXMucmVjb21wdXRlU2NvcmUodGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBleHBsb2l0Uml2YWxyeShyaXZhbElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IHJpdmFsID0gdGhpcy5zdGF0ZS5yaXZhbHMuZmluZCgocikgPT4gci5pZCA9PT0gcml2YWxJZCk7XG4gICAgaWYgKCFyaXZhbCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLmRpcGxvbWFjeSA8IDEpIHtcbiAgICAgIHRoaXMucHVzaEV2ZW50KCdUcmVhdHknLCAnTmVlZCBhdCBsZWFzdCAxIERpcGxvbWF0aWMgU2VhbCAoXHUyNkI3KSB0byBleHBsb2l0IGludGVyLWltcGVyaWFsIHJpdmFscnkuJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd1bnJlc3QnKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuZGlwbG9tYWN5IC09IDE7XG4gICAgcml2YWwucHJlc3N1cmUgPSB0aGlzLmNsYW1wKHJpdmFsLnByZXNzdXJlIC0gMjIsIDUsIDEwMCk7XG4gICAgdGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSArIDUsIDAsIDEwMCk7XG4gICAgdGhpcy5wdXNoRXZlbnQoJ1RyZWF0eScsIGBFbnZveXMgcGxheSAke3JpdmFsLnJpdmFscnlXaXRofSBhZ2FpbnN0ICR7cml2YWwubmFtZX0sIGVhc2luZyBpbXBlcmlhbCBwcmVzc3VyZSBieSAyMiUuYCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc3RhbXAnKTtcbiAgICB0aGlzLnJlY29tcHV0ZVNjb3JlKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2lnbkJ1ZmZlclRyZWF0eShyaXZhbElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IHJpdmFsID0gdGhpcy5zdGF0ZS5yaXZhbHMuZmluZCgocikgPT4gci5pZCA9PT0gcml2YWxJZCk7XG4gICAgaWYgKCFyaXZhbCB8fCByaXZhbC50cmVhdHlTaWduZWQpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5kaXBsb21hY3kgPCAyIHx8IHRoaXMuc3RhdGUudHJlYXN1cnkgPCAyMCkge1xuICAgICAgdGhpcy5wdXNoRXZlbnQoJ1RyZWF0eScsICdCdWZmZXItc3RhdGUgdHJlYXR5IHJlcXVpcmVzIDIgRGlwbG9tYXRpYyBTZWFscyAoXHUyNkI3KSBhbmQgXHUwMEEzMjAuJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd1bnJlc3QnKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuZGlwbG9tYWN5IC09IDI7XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSAyMDtcbiAgICByaXZhbC50cmVhdHlTaWduZWQgPSB0cnVlO1xuICAgIHJpdmFsLnByZXNzdXJlID0gdGhpcy5jbGFtcChyaXZhbC5wcmVzc3VyZSAtIDMwLCAwLCAxMDApO1xuICAgIHRoaXMuc3RhdGUuc292ZXJlaWdudHkgPSB0aGlzLmNsYW1wKHRoaXMuc3RhdGUuc292ZXJlaWdudHkgKyAxMCwgMCwgMTAwKTtcblxuICAgIC8vIExvY2sgZmlyc3QgdW5sb2NrZWQgY29sb25pYWwgYm9yZGVyXG4gICAgY29uc3QgYm9yZGVyID0gdGhpcy5zdGF0ZS5jb2xvbmlhbEJvcmRlcnMuZmluZCgoYikgPT4gIWIudHJlYXR5TG9ja2VkKTtcbiAgICBpZiAoYm9yZGVyKSB7XG4gICAgICBib3JkZXIudHJlYXR5TG9ja2VkID0gdHJ1ZTtcbiAgICAgIGJvcmRlci5jb250ZXN0ZWQgPSBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnB1c2hFdmVudCgnVHJlYXR5JywgYEJ1ZmZlci1zdGF0ZSBib3JkZXIgdHJlYXR5IHJhdGlmaWVkIHdpdGggJHtyaXZhbC5uYW1lfSEgQ29udGVzdGVkIGZyb250aWVyIHN0YWJpbGl6ZWQuYCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc3RhbXAnKTtcbiAgICB0aGlzLnJlY29tcHV0ZVNjb3JlKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZUVwb2NoKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICB0aGlzLnN0YXRlLmVwb2NoICs9IDE7XG4gICAgdGhpcy5zdGF0ZS55ZWFyICs9IDI7XG5cbiAgICAvLyAxLiBDYWxjdWxhdGUgY29ubmVjdGVkIGV4cG9ydCBmbG93cywgdHJlYXN1cnkgcmV2ZW51ZSwgZGVwbGV0aW9uLCBhbmQgdW5yZXN0XG4gICAgY29uc3QgcG9ydENvbm5lY3RlZCA9IHRoaXMuY29tcHV0ZVBvcnRDb25uZWN0ZWROb2RlcygpO1xuICAgIGxldCBlcG9jaFJldmVudWUgPSAxODsgLy8gYmFzZSByZWdpb25hbCBjdXN0b21zXG4gICAgbGV0IHVucmVzdERlbHRhID0gMDtcbiAgICBsZXQgc292ZXJlaWdudHlEZWx0YSA9IDA7XG4gICAgbGV0IG5ld2x5RGVwbGV0ZWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICAgIGxldCBuZXdTdHJpa2VOb2RlOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcblxuICAgIGNvbnN0IGV4dHJhY3RpdmVDb3VudCA9IHRoaXMuc3RhdGUuZWRnZXMuZmlsdGVyKChlKSA9PiBlLm5ldHdvcmsgPT09ICdleHRyYWN0aXZlJykubGVuZ3RoO1xuICAgIGNvbnN0IGxvY2FsQ291bnQgPSB0aGlzLnN0YXRlLmVkZ2VzLmZpbHRlcigoZSkgPT4gZS5uZXR3b3JrID09PSAnbG9jYWwnKS5sZW5ndGg7XG5cbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zdGF0ZS5ub2Rlcykge1xuICAgICAgaWYgKG5vZGUucmVzb3VyY2UgIT09ICdub25lJykge1xuICAgICAgICBjb25zdCBpc0V4cG9ydGluZyA9IHBvcnRDb25uZWN0ZWQuaGFzKG5vZGUuaWQpICYmICFub2RlLnVucmVzdFN0cmlrZSAmJiBub2RlLnJlc2VydmVzID4gMDtcbiAgICAgICAgY29uc3QgcXVvdGFNdWx0ID0gbm9kZS5xdW90YSA9PT0gJ2ZvcmNlZCcgPyAxLjU1IDogbm9kZS5xdW90YSA9PT0gJ2xvdycgPyAwLjYgOiAxLjA7XG5cbiAgICAgICAgaWYgKGlzRXhwb3J0aW5nKSB7XG4gICAgICAgICAgY29uc3Qgb3V0ID0gTWF0aC5yb3VuZChub2RlLmJhc2VPdXRwdXQgKiBxdW90YU11bHQgKiAobm9kZS5yZXNlcnZlcyA+IDE1ID8gMSA6IDAuNDUpKTtcbiAgICAgICAgICBlcG9jaFJldmVudWUgKz0gTWF0aC5yb3VuZChvdXQgKiAwLjk1KTtcblxuICAgICAgICAgIC8vIFJlc291cmNlIGRlcGxldGlvblxuICAgICAgICAgIGNvbnN0IGRyYWluID0gbm9kZS5xdW90YSA9PT0gJ2ZvcmNlZCcgPyAyMiA6IG5vZGUucXVvdGEgPT09ICdsb3cnID8gNyA6IDEzO1xuICAgICAgICAgIGNvbnN0IHByZXZSZXMgPSBub2RlLnJlc2VydmVzO1xuICAgICAgICAgIG5vZGUucmVzZXJ2ZXMgPSB0aGlzLmNsYW1wKG5vZGUucmVzZXJ2ZXMgLSBkcmFpbiwgMCwgMTAwKTtcbiAgICAgICAgICBpZiAocHJldlJlcyA+IDAgJiYgbm9kZS5yZXNlcnZlcyA9PT0gMCkge1xuICAgICAgICAgICAgbmV3bHlEZXBsZXRlZCA9IG5vZGUubmFtZTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAobm9kZS5xdW90YSA9PT0gJ2ZvcmNlZCcpIHtcbiAgICAgICAgICAgIHVucmVzdERlbHRhICs9IDg7XG4gICAgICAgICAgICBpZiAoIW5vZGUudW5yZXN0U3RyaWtlICYmICh0aGlzLnN0YXRlLnVucmVzdCArIHVucmVzdERlbHRhID49IDQyIHx8IHRoaXMuc3RhdGUuZXBvY2ggJSAyID09PSAwKSkge1xuICAgICAgICAgICAgICBub2RlLnVucmVzdFN0cmlrZSA9IHRydWU7XG4gICAgICAgICAgICAgIG5ld1N0cmlrZU5vZGUgPSBub2RlLm5hbWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIGlmIChub2RlLnF1b3RhID09PSAnc3RhbmRhcmQnKSB7XG4gICAgICAgICAgICB1bnJlc3REZWx0YSArPSAyO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKG5vZGUubW9kZXJuaXplZCkge1xuICAgICAgICBzb3ZlcmVpZ250eURlbHRhICs9IDI7XG4gICAgICAgIGVwb2NoUmV2ZW51ZSArPSA2O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEV4dHJhY3RpdmUgdnMgbG9jYWwgbmV0d29yayBzdHJ1Y3R1cmFsIGVmZmVjdFxuICAgIHVucmVzdERlbHRhICs9IGV4dHJhY3RpdmVDb3VudCAqIDIgLSBsb2NhbENvdW50ICogMjtcbiAgICBzb3ZlcmVpZ250eURlbHRhICs9IGxvY2FsQ291bnQgKiAyIC0gZXh0cmFjdGl2ZUNvdW50ICogMjtcblxuICAgIC8vIDIuIEltcGVyaWFsIHJpdmFscnkgcHJlc3N1cmUgJiBtaWxpdGFyeSBpbmN1cnNpb24gY2hlY2tcbiAgICBsZXQgbWF4UHJlc3N1cmUgPSAwO1xuICAgIGxldCBhZ2dyZXNzaXZlUml2YWwgPSB0aGlzLnN0YXRlLnJpdmFsc1swXTtcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5zdGF0ZS5yaXZhbHMpIHtcbiAgICAgIGlmICghci50cmVhdHlTaWduZWQpIHtcbiAgICAgICAgci5wcmVzc3VyZSA9IHRoaXMuY2xhbXAoci5wcmVzc3VyZSArIDYsIDAsIDEwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICByLnByZXNzdXJlID0gdGhpcy5jbGFtcChyLnByZXNzdXJlIC0gMiwgMCwgMTAwKTtcbiAgICAgIH1cbiAgICAgIGlmIChyLnByZXNzdXJlID4gbWF4UHJlc3N1cmUpIHtcbiAgICAgICAgbWF4UHJlc3N1cmUgPSByLnByZXNzdXJlO1xuICAgICAgICBhZ2dyZXNzaXZlUml2YWwgPSByO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHRvdGFsRGVmZW5zZSA9IHRoaXMuc3RhdGUubm9kZXMucmVkdWNlKFxuICAgICAgKHN1bSwgbikgPT4gc3VtICsgKG4uZm9ydGlmaWVkID8gbi5kZWZlbnNlQm9udXMgOiBNYXRoLnJvdW5kKG4uZGVmZW5zZUJvbnVzICogMC4yNSkpLFxuICAgICAgMFxuICAgICk7XG5cbiAgICBsZXQgZXZlbnRIYW5kbGVkID0gZmFsc2U7XG4gICAgaWYgKG1heFByZXNzdXJlID49IDY4ICYmIGFnZ3Jlc3NpdmVSaXZhbCAmJiAhYWdncmVzc2l2ZVJpdmFsLnRyZWF0eVNpZ25lZCkge1xuICAgICAgaWYgKHRvdGFsRGVmZW5zZSA+PSA4NSkge1xuICAgICAgICAvLyBIaWdobGFuZCAvIG1pbGl0YXJ5IHZpY3RvcnkgKGxpa2UgQWR3YSEpXG4gICAgICAgIGFnZ3Jlc3NpdmVSaXZhbC5wcmVzc3VyZSA9IHRoaXMuY2xhbXAoYWdncmVzc2l2ZVJpdmFsLnByZXNzdXJlIC0gMjgsIDEwLCAxMDApO1xuICAgICAgICBzb3ZlcmVpZ250eURlbHRhICs9IDg7XG4gICAgICAgIHRoaXMuc3RhdGUuZGlwbG9tYWN5ICs9IDE7XG4gICAgICAgIHRoaXMucHVzaEV2ZW50KFxuICAgICAgICAgICdEZWZlbnNlJyxcbiAgICAgICAgICBgJHt0aGlzLnN0YXRlLnllYXJ9OiBGb3J0aWZpZWQgaGlnaGxhbmRzIHJlcGVsICR7YWdncmVzc2l2ZVJpdmFsLm5hbWV9J3MgYWR2YW5jZSEgKCs4JSBTb3ZlcmVpZ250eSwgKzEgU2VhbClgXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0YW1wJyk7XG4gICAgICAgIGV2ZW50SGFuZGxlZCA9IHRydWU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3ZlcmVpZ250eURlbHRhIC09IDExO1xuICAgICAgICB1bnJlc3REZWx0YSArPSA1O1xuICAgICAgICB0aGlzLnB1c2hFdmVudChcbiAgICAgICAgICAnVW5yZXN0JyxcbiAgICAgICAgICBgJHt0aGlzLnN0YXRlLnllYXJ9OiAke2FnZ3Jlc3NpdmVSaXZhbC5uYW1lfSBwdXNoZXMgYW4gYXJ0aWZpY2lhbCBib3JkZXIgaW5jdXJzaW9uISBGb3J0aWZ5IGhpZ2hsYW5kcyBvciBzaWduIGEgdHJlYXR5LmBcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndW5yZXN0Jyk7XG4gICAgICAgIGV2ZW50SGFuZGxlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQXBwbHkgZGVsdGFzXG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSArPSBlcG9jaFJldmVudWU7XG4gICAgaWYgKHRoaXMuc3RhdGUuZXBvY2ggJSAyID09PSAxKSB7XG4gICAgICB0aGlzLnN0YXRlLmRpcGxvbWFjeSArPSAxO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnVucmVzdCA9IHRoaXMuY2xhbXAodGhpcy5zdGF0ZS51bnJlc3QgKyB1bnJlc3REZWx0YSwgMCwgMTAwKTtcbiAgICB0aGlzLnN0YXRlLnNvdmVyZWlnbnR5ID0gdGhpcy5jbGFtcCh0aGlzLnN0YXRlLnNvdmVyZWlnbnR5ICsgc292ZXJlaWdudHlEZWx0YSwgMCwgMTAwKTtcblxuICAgIC8vIFNlY29uZGFyeSBldmVudCBub3RpZmljYXRpb25zXG4gICAgaWYgKCFldmVudEhhbmRsZWQpIHtcbiAgICAgIGlmIChuZXdTdHJpa2VOb2RlKSB7XG4gICAgICAgIHRoaXMucHVzaEV2ZW50KFxuICAgICAgICAgICdVbnJlc3QnLFxuICAgICAgICAgIGAke3RoaXMuc3RhdGUueWVhcn06IExhYm9yIHVwcmlzaW5nICYgcmFpbCBzdHJpa2UgZXJ1cHRzIGF0ICR7bmV3U3RyaWtlTm9kZX0hIEV4cG9ydHMgaGFsdGVkIHVudGlsIHJlc29sdmVkLmBcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndW5yZXN0Jyk7XG4gICAgICB9IGVsc2UgaWYgKG5ld2x5RGVwbGV0ZWQpIHtcbiAgICAgICAgdGhpcy5wdXNoRXZlbnQoXG4gICAgICAgICAgJ0RlcGxldGlvbicsXG4gICAgICAgICAgYCR7dGhpcy5zdGF0ZS55ZWFyfTogUmVzZXJ2ZXMgYXQgJHtuZXdseURlcGxldGVkfSBhcmUgZXhoYXVzdGVkISBSZXJvdXRlIHJhaWwgY29ycmlkb3JzIHRvIGludGVyaW9yIGRlcG9zaXRzLmBcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndW5yZXN0Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnB1c2hFdmVudChcbiAgICAgICAgICAnRGlzcGF0Y2gnLFxuICAgICAgICAgIGAke3RoaXMuc3RhdGUueWVhcn06IEVwb2NoIGNsb3NlZC4gQ3VzdG9tcyAmIHJhaWwgcmV2ZW51ZSArXHUwMEEzJHtlcG9jaFJldmVudWV9LmBcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndHVybicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlRGVtYW5kKHRoaXMuc3RhdGUsIHRoaXMuc2NlbmFyaW8pO1xuICAgIHRoaXMucmVjb21wdXRlU2NvcmUodGhpcy5zdGF0ZSk7XG5cbiAgICAvLyAzLiBDaGVjayBlbmQgY29uZGl0aW9uc1xuICAgIGlmICh0aGlzLnN0YXRlLnNvdmVyZWlnbnR5IDw9IDAgfHwgdGhpcy5zdGF0ZS51bnJlc3QgPj0gMTAwIHx8IHRoaXMuc3RhdGUuZXBvY2ggPj0gdGhpcy5zdGF0ZS5tYXhFcG9jaHMpIHtcbiAgICAgIHRoaXMuZmluaXNoU2ltdWxhdGlvbigpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgY29tcHV0ZVBvcnRDb25uZWN0ZWROb2RlcygpOiBTZXQ8c3RyaW5nPiB7XG4gICAgY29uc3QgdmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIGNvbnN0IHF1ZXVlOiBzdHJpbmdbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgbiBvZiB0aGlzLnN0YXRlLm5vZGVzKSB7XG4gICAgICBpZiAobi5raW5kID09PSAncG9ydCcpIHtcbiAgICAgICAgdmlzaXRlZC5hZGQobi5pZCk7XG4gICAgICAgIHF1ZXVlLnB1c2gobi5pZCk7XG4gICAgICB9XG4gICAgfVxuICAgIHdoaWxlIChxdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBjdXIgPSBxdWV1ZS5zaGlmdCgpITtcbiAgICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLnN0YXRlLmVkZ2VzKSB7XG4gICAgICAgIGlmIChlLm5ldHdvcmsgPT09ICdub25lJykgY29udGludWU7XG4gICAgICAgIGNvbnN0IG5leHQgPSBlLmZyb20gPT09IGN1ciA/IGUudG8gOiBlLnRvID09PSBjdXIgPyBlLmZyb20gOiBudWxsO1xuICAgICAgICBpZiAobmV4dCAmJiAhdmlzaXRlZC5oYXMobmV4dCkpIHtcbiAgICAgICAgICB2aXNpdGVkLmFkZChuZXh0KTtcbiAgICAgICAgICBxdWV1ZS5wdXNoKG5leHQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB2aXNpdGVkO1xuICB9XG5cbiAgcHJpdmF0ZSByZWNvbXB1dGVEZW1hbmQoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSwgc2M6IFNjZW5hcmlvRGF0YSk6IHZvaWQge1xuICAgIGNvbnN0IHBvcnRDb25uZWN0ZWQgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBjb25zdCBxdWV1ZTogc3RyaW5nW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IG4gb2Ygc3RhdGUubm9kZXMpIHtcbiAgICAgIGlmIChuLmtpbmQgPT09ICdwb3J0Jykge1xuICAgICAgICBwb3J0Q29ubmVjdGVkLmFkZChuLmlkKTtcbiAgICAgICAgcXVldWUucHVzaChuLmlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgd2hpbGUgKHF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGN1ciA9IHF1ZXVlLnNoaWZ0KCkhO1xuICAgICAgZm9yIChjb25zdCBlIG9mIHN0YXRlLmVkZ2VzKSB7XG4gICAgICAgIGlmIChlLm5ldHdvcmsgPT09ICdub25lJykgY29udGludWU7XG4gICAgICAgIGNvbnN0IG5leHQgPSBlLmZyb20gPT09IGN1ciA/IGUudG8gOiBlLnRvID09PSBjdXIgPyBlLmZyb20gOiBudWxsO1xuICAgICAgICBpZiAobmV4dCAmJiAhcG9ydENvbm5lY3RlZC5oYXMobmV4dCkpIHtcbiAgICAgICAgICBwb3J0Q29ubmVjdGVkLmFkZChuZXh0KTtcbiAgICAgICAgICBxdWV1ZS5wdXNoKG5leHQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgdG90YWxzID0geyBydWJiZXI6IDAsIGNvcHBlcjogMCwgcGFsbV9vaWw6IDAgfTtcbiAgICBmb3IgKGNvbnN0IG4gb2Ygc3RhdGUubm9kZXMpIHtcbiAgICAgIGlmIChuLnJlc291cmNlID09PSAnbm9uZScgfHwgbi5yZXNlcnZlcyA8PSAwIHx8IG4udW5yZXN0U3RyaWtlKSBjb250aW51ZTtcbiAgICAgIGlmICghcG9ydENvbm5lY3RlZC5oYXMobi5pZCkpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcXVvdGFNdWx0ID0gbi5xdW90YSA9PT0gJ2ZvcmNlZCcgPyAxLjU1IDogbi5xdW90YSA9PT0gJ2xvdycgPyAwLjYgOiAxLjA7XG4gICAgICB0b3RhbHNbbi5yZXNvdXJjZV0gKz0gTWF0aC5yb3VuZChuLmJhc2VPdXRwdXQgKiBxdW90YU11bHQpO1xuICAgIH1cblxuICAgIHN0YXRlLmRlbWFuZE1ldCA9IHtcbiAgICAgIHJ1YmJlcjogTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKCh0b3RhbHMucnViYmVyIC8gTWF0aC5tYXgoMSwgc2MuZGVtYW5kVGFyZ2V0cy5ydWJiZXIpKSAqIDEwMCkpLFxuICAgICAgY29wcGVyOiBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoKHRvdGFscy5jb3BwZXIgLyBNYXRoLm1heCgxLCBzYy5kZW1hbmRUYXJnZXRzLmNvcHBlcikpICogMTAwKSksXG4gICAgICBwYWxtX29pbDogTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKCh0b3RhbHMucGFsbV9vaWwgLyBNYXRoLm1heCgxLCBzYy5kZW1hbmRUYXJnZXRzLnBhbG1fb2lsKSkgKiAxMDApKVxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHJlY29tcHV0ZVNjb3JlKHN0YXRlOiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBhdmdEZW0gPSBNYXRoLnJvdW5kKChzdGF0ZS5kZW1hbmRNZXQucnViYmVyICsgc3RhdGUuZGVtYW5kTWV0LmNvcHBlciArIHN0YXRlLmRlbWFuZE1ldC5wYWxtX29pbCkgLyAzKTtcbiAgICBjb25zdCBsb2NhbENvdW50ID0gc3RhdGUuZWRnZXMuZmlsdGVyKChlKSA9PiBlLm5ldHdvcmsgPT09ICdsb2NhbCcpLmxlbmd0aDtcbiAgICBjb25zdCB0cmVhdGllcyA9IHN0YXRlLnJpdmFscy5maWx0ZXIoKHIpID0+IHIudHJlYXR5U2lnbmVkKS5sZW5ndGg7XG4gICAgc3RhdGUuc2NvcmUgPSBNYXRoLm1heChcbiAgICAgIDAsXG4gICAgICBNYXRoLnJvdW5kKHN0YXRlLnNvdmVyZWlnbnR5ICogMTAgKyBhdmdEZW0gKiA0ICsgbG9jYWxDb3VudCAqIDQ1ICsgdHJlYXRpZXMgKiA4MCAtIHN0YXRlLnVucmVzdCAqIDQpXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoU2ltdWxhdGlvbigpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgY29uc3QgZXh0cmFjdGl2ZUNvdW50ID0gdGhpcy5zdGF0ZS5lZGdlcy5maWx0ZXIoKGUpID0+IGUubmV0d29yayA9PT0gJ2V4dHJhY3RpdmUnKS5sZW5ndGg7XG4gICAgY29uc3QgbG9jYWxDb3VudCA9IHRoaXMuc3RhdGUuZWRnZXMuZmlsdGVyKChlKSA9PiBlLm5ldHdvcmsgPT09ICdsb2NhbCcpLmxlbmd0aDtcbiAgICBjb25zdCBhdmdEZW1hbmRNZXQgPSBNYXRoLnJvdW5kKFxuICAgICAgKHRoaXMuc3RhdGUuZGVtYW5kTWV0LnJ1YmJlciArIHRoaXMuc3RhdGUuZGVtYW5kTWV0LmNvcHBlciArIHRoaXMuc3RhdGUuZGVtYW5kTWV0LnBhbG1fb2lsKSAvIDNcbiAgICApO1xuICAgIGNvbnN0IGRlcGxldGVkTm9kZXMgPSB0aGlzLnN0YXRlLm5vZGVzLmZpbHRlcigobikgPT4gbi5yZXNvdXJjZSAhPT0gJ25vbmUnICYmIG4ucmVzZXJ2ZXMgPD0gMCkubGVuZ3RoO1xuXG4gICAgbGV0IGdyYWRlID0gJ0NvbnRlc3RlZCBGcm9udGllcic7XG4gICAgbGV0IHN1bW1hcnkgPSAnJztcbiAgICBsZXQgdmljdG9yeSA9IHRydWU7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSA8PSAwKSB7XG4gICAgICBncmFkZSA9ICdQYXJ0aXRpb25lZCBDb2xvbnknO1xuICAgICAgc3VtbWFyeSA9IGBCeSAke3RoaXMuc3RhdGUueWVhcn0sIGFydGlmaWNpYWwgaW1wZXJpYWwgYm9yZGVycyBhYnNvcmJlZCB0aGUgcmVnaW9uJ3MgYXV0b25vbW91cyBwb2xpdGllcyBhcyB1bmNoZWNrZWQgZXh0cmFjdGlvbiBlcm9kZWQgbG9jYWwgYXV0aG9yaXR5LmA7XG4gICAgICB2aWN0b3J5ID0gZmFsc2U7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnVucmVzdCA+PSAxMDApIHtcbiAgICAgIGdyYWRlID0gJ0Jhc2luLVdpZGUgVXByaXNpbmcnO1xuICAgICAgc3VtbWFyeSA9IGBJbiAke3RoaXMuc3RhdGUueWVhcn0sIGNvZXJjaXZlIGV4dHJhY3Rpb24gcXVvdGFzIGlnbml0ZWQgYSBnZW5lcmFsIGxhYm9yIHVwcmlzaW5nLCBzZXZlcmluZyBleHBvcnQgY29ycmlkb3JzIGFjcm9zcyAke3RoaXMuc2NlbmFyaW8ubmFtZX0uYDtcbiAgICAgIHZpY3RvcnkgPSBmYWxzZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuc292ZXJlaWdudHkgPj0gNzAgJiYgbG9jYWxDb3VudCA+PSBleHRyYWN0aXZlQ291bnQpIHtcbiAgICAgIGdyYWRlID0gJ1NvdmVyZWlnbiBNb2Rlcm5pemF0aW9uJztcbiAgICAgIHN1bW1hcnkgPSBgVGhyb3VnaCAxOTA5LCB5b3VyIGludGVncmF0ZWQgbG9jYWwgbmV0d29ya3MsIGhpZ2hsYW5kIGRlZmVuc2VzLCBhbmQgZGVmdCB0cmVhdHkgZGlwbG9tYWN5IHByZXNlcnZlZCByZWdpb25hbCBzb3ZlcmVpZ250eVx1MjAxNG1pcnJvcmluZyBFdGhpb3BpYSdzIHZpY3RvcnkgYXQgQWR3YSBhbmQgU2lhbSdzIGJ1ZmZlci1zdGF0ZWNyYWZ0LmA7XG4gICAgICB2aWN0b3J5ID0gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKGF2Z0RlbWFuZE1ldCA+PSA2MCAmJiB0aGlzLnN0YXRlLnNvdmVyZWlnbnR5ID49IDQ1KSB7XG4gICAgICBncmFkZSA9ICdOZWdvdGlhdGVkIEJ1ZmZlciBFY29ub215JztcbiAgICAgIHN1bW1hcnkgPSBgWW91IGJhbGFuY2VkIEV1cm9wZWFuIGluZHVzdHJpYWwgcmVzb3VyY2UgZGVtYW5kIHdpdGggdGFyZ2V0ZWQgbG9jYWwgaW5mcmFzdHJ1Y3R1cmUgYW5kIGRpcGxvbWFjeSwgYXZvaWRpbmcgdG90YWwgcGFydGl0aW9uIHdoaWxlIHdlYXRoZXJpbmcgaW1wZXJpYWwgcHJlc3N1cmUuYDtcbiAgICAgIHZpY3RvcnkgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICBncmFkZSA9ICdFeHRyYWN0aXZlIEVuY2xhdmUnO1xuICAgICAgc3VtbWFyeSA9IGBSYWlsIGNvcnJpZG9ycyBmdW5uZWxlZCByYXcgbWF0ZXJpYWxzIGRpcmVjdGx5IHRvIGV4cG9ydCBwb3J0cyB3aGlsZSBsZWF2aW5nIGludGVyaW9yIHBvbGl0aWVzIGZyYWdtZW50ZWQgYWNyb3NzIGFydGlmaWNpYWwgY29sb25pYWwgbGluZXMuYDtcbiAgICAgIHZpY3RvcnkgPSB0aGlzLnN0YXRlLnNvdmVyZWlnbnR5ID49IDM1O1xuICAgIH1cblxuICAgIGNvbnN0IHRha2Vhd2F5ID1cbiAgICAgIGV4dHJhY3RpdmVDb3VudCA+IGxvY2FsQ291bnRcbiAgICAgICAgPyBgSGlzdG9yaWNhbCBHZW9ncmFwaHkgTm90ZTogWW91ciBtYXAgbGVhbmVkIHRvd2FyZCBleHRyYWN0aXZlIHNwb2tlLXJhaWx3YXlzICgke2V4dHJhY3RpdmVDb3VudH0gZXh0cmFjdGl2ZSB2cy4gJHtsb2NhbENvdW50fSBsb2NhbCksIHdoaWNoIGhpc3RvcmljYWxseSBtYXhpbWl6ZWQgRXVyb3BlYW4gcG9ydCBleHBvcnRzIHdoaWxlIGxlYXZpbmcgaW5sYW5kIHJlZ2lvbnMgZGlzY29ubmVjdGVkIGFuZCB2dWxuZXJhYmxlIHRvIGxhYm9yIHVucmVzdC5gXG4gICAgICAgIDogYEhpc3RvcmljYWwgR2VvZ3JhcGh5IE5vdGU6IFlvdXIgbWFwIHByaW9yaXRpemVkIGludGVncmF0ZWQgcmVnaW9uYWwgbmV0d29ya3MgKCR7bG9jYWxDb3VudH0gbG9jYWwgdnMuICR7ZXh0cmFjdGl2ZUNvdW50fSBleHRyYWN0aXZlKSwgd2hpY2ggaGlzdG9yaWNhbGx5IHN0cmVuZ3RoZW5lZCBpbnRlcm5hbCBjb2hlc2lvbiwgYWRtaW5pc3RyYXRpdmUgbW9kZXJuaXphdGlvbiwgYW5kIGRpcGxvbWF0aWMgbGV2ZXJhZ2UuYDtcblxuICAgIHRoaXMuc3RhdGUucmVwb3J0ID0ge1xuICAgICAgdGl0bGU6IGBIaXN0b3JpY2FsIEdlb2dyYXBoZXIncyBSZXBvcnQgKCR7dGhpcy5zdGF0ZS55ZWFyfSlgLFxuICAgICAgZ3JhZGUsXG4gICAgICBzdW1tYXJ5LFxuICAgICAgdGFrZWF3YXksXG4gICAgICBzb3ZlcmVpZ250eTogdGhpcy5zdGF0ZS5zb3ZlcmVpZ250eSxcbiAgICAgIHVucmVzdDogdGhpcy5zdGF0ZS51bnJlc3QsXG4gICAgICBleHRyYWN0aXZlQ291bnQsXG4gICAgICBsb2NhbENvdW50LFxuICAgICAgYXZnRGVtYW5kTWV0LFxuICAgICAgZGVwbGV0ZWROb2RlcyxcbiAgICAgIHZpY3RvcnlcbiAgICB9O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgdmljdG9yeSA/ICd2aWN0b3J5JyA6ICd1bnJlc3QnKTtcbiAgfVxuXG4gIHByaXZhdGUgcHVzaEV2ZW50KHRhZzogU2ltRXZlbnRMb2dbJ3RhZyddLCBtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmxhdGVzdEV2ZW50ID0ge1xuICAgICAgeWVhcjogdGhpcy5zdGF0ZS55ZWFyLFxuICAgICAgdGFnLFxuICAgICAgbWVzc2FnZVxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGNsYW1wKHY6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIE1hdGgucm91bmQodikpKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuaW1wb3J0IHsgU2ltdWxhdGlvbkVuZ2luZSB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IExheWVyU3RhdGUsIFF1b3RhTGV2ZWwsIFNjZW5hcmlvSWQsIFNpbXVsYXRpb25TdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgVUlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IFNpbXVsYXRpb25FbmdpbmU7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBnZXRTY2VuZTogKCkgPT4gTWFwU2NlbmUgfCBudWxsO1xuICBwcml2YXRlIGFjdGl2ZVRhYjogJ25vZGUnIHwgJ2RpcGxvbWFjeScgPSAnbm9kZSc7XG4gIHByaXZhdGUgYXVkaW9TdGFydGVkID0gZmFsc2U7XG5cbiAgLy8gQ2FjaGVkIERPTSByZWZlcmVuY2VzXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgdG9wQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1iYXInKSE7XG4gIHByaXZhdGUgbWlkUm93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21pZC1yb3cnKSE7XG4gIHByaXZhdGUgYm90dG9tQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1iYXInKSE7XG4gIHByaXZhdGUgcmlnaHRQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyaWdodC1wYW5lbCcpITtcbiAgcHJpdmF0ZSBpbnNwZWN0b3JCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3BlY3Rvci1ib2R5JykhO1xuICBwcml2YXRlIGxlZ2VuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZ2VuZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSByZXBvcnRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBvcnQtbW9kYWwnKSE7XG5cbiAgcHJpdmF0ZSBodWRZZWFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC15ZWFyJykhO1xuICBwcml2YXRlIGh1ZFRoZWF0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRoZWF0ZXInKSE7XG4gIHByaXZhdGUgaHVkRXBvY2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWVwb2NoJykhO1xuICBwcml2YXRlIGh1ZFNvdiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc292ZXJlaWdudHknKSE7XG4gIHByaXZhdGUgYmFyU292ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1zb3ZlcmVpZ250eScpITtcbiAgcHJpdmF0ZSBodWRVbnJlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXVucmVzdCcpITtcbiAgcHJpdmF0ZSBiYXJVbnJlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLXVucmVzdCcpITtcbiAgcHJpdmF0ZSBodWRUcmVhc3VyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdHJlYXN1cnknKSE7XG4gIHByaXZhdGUgaHVkRGlwbG9tYWN5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kaXBsb21hY3knKSE7XG4gIHByaXZhdGUgZGVtUnViYmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlbS1ydWJiZXInKSE7XG4gIHByaXZhdGUgZGVtQ29wcGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlbS1jb3BwZXInKSE7XG4gIHByaXZhdGUgZGVtUGFsbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZW0tcGFsbScpITtcbiAgcHJpdmF0ZSBkaXNwYXRjaFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNwYXRjaC10YWcnKSE7XG4gIHByaXZhdGUgZGlzcGF0Y2hUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLXRleHQnKSE7XG4gIHByaXZhdGUgbXV0ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpITtcblxuICBjb25zdHJ1Y3RvcihzaW06IFNpbXVsYXRpb25FbmdpbmUsIGF1ZGlvOiBBdWRpb01hbmFnZXIsIGdldFNjZW5lOiAoKSA9PiBNYXBTY2VuZSB8IG51bGwpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5nZXRTY2VuZSA9IGdldFNjZW5lO1xuXG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIChzdDogU2ltdWxhdGlvblN0YXRlKSA9PiB0aGlzLnJlbmRlcihzdCkpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgdW5sb2NrQXVkaW9PbmNlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmF1ZGlvU3RhcnRlZCkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW9TdGFydGVkID0gdHJ1ZTtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzgsIGZhZGVNczogNjAwIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIC8vIFNjZW5hcmlvIHNlbGVjdG9yIGNhcmRzIG9uIFRpdGxlXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJy5zY2VuYXJpby1jYXJkJykuZm9yRWFjaCgoY2FyZCkgPT4ge1xuICAgICAgY2FyZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgaWQgPSBjYXJkLmRhdGFzZXQuc2NlbmFyaW8gYXMgU2NlbmFyaW9JZDtcbiAgICAgICAgaWYgKCFpZCkgcmV0dXJuO1xuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuc2NlbmFyaW8tY2FyZCcpLmZvckVhY2goKGMpID0+IGMuY2xhc3NMaXN0LnJlbW92ZSgnc2VsZWN0ZWQnKSk7XG4gICAgICAgIGNhcmQuY2xhc3NMaXN0LmFkZCgnc2VsZWN0ZWQnKTtcbiAgICAgICAgdGhpcy5zaW0ubG9hZFNjZW5hcmlvKGlkLCBmYWxzZSk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIEJlZ2luIFN1cnZleSBDVEFcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhcnQtYnRuJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy51bmxvY2tBdWRpb09uY2UoKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgLy8gTGVnZW5kIC8gR3VpZGUgbW9kYWxcbiAgICBjb25zdCBvcGVuTGVnZW5kID0gKCkgPT4ge1xuICAgICAgdGhpcy5sZWdlbmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdvcGVuJyk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgfTtcbiAgICBjb25zdCBjbG9zZUxlZ2VuZCA9ICgpID0+IHtcbiAgICAgIHRoaXMubGVnZW5kTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIH07XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWxlZ2VuZC1idG4nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvcGVuTGVnZW5kKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxlZ2VuZCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIG9wZW5MZWdlbmQpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjbG9zZS1sZWdlbmQtYnRuJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgY2xvc2VMZWdlbmQpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWdlbmQtb2stYnRuJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgY2xvc2VMZWdlbmQpO1xuXG4gICAgLy8gTXV0ZSB0b2dnbGVcbiAgICB0aGlzLm11dGVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnVubG9ja0F1ZGlvT25jZSgpO1xuICAgICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLm11dGVCdG4udGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdcdTI3MTUnIDogJ1x1MjY2QSc7XG4gICAgfSk7XG5cbiAgICAvLyBBZHZhbmNlIEVwb2NoXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXh0LXR1cm4nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnVubG9ja0F1ZGlvT25jZSgpO1xuICAgICAgdGhpcy5zaW0uYWR2YW5jZUVwb2NoKCk7XG4gICAgfSk7XG5cbiAgICAvLyBMYXllciB0b2dnbGVzXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5sYXllci10b2dnbGUnKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgbGF5ZXIgPSBidG4uZGF0YXNldC5sYXllciBhcyBrZXlvZiBMYXllclN0YXRlO1xuICAgICAgICBpZiAobGF5ZXIpIHRoaXMuc2ltLnRvZ2dsZUxheWVyKGxheWVyKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gQnVpbGQgbW9kZSBidXR0b25zXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5tb2RlLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBtb2RlID0gYnRuLmRhdGFzZXQubW9kZSBhcyAnaW5zcGVjdCcgfCAnZXh0cmFjdGl2ZScgfCAnbG9jYWwnO1xuICAgICAgICBpZiAobW9kZSkgdGhpcy5zaW0uc2V0QnVpbGRNb2RlKG1vZGUpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBJbnNwZWN0b3IgdGFic1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcudGFiLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmFjdGl2ZVRhYiA9IChidG4uZGF0YXNldC50YWIgYXMgJ25vZGUnIHwgJ2RpcGxvbWFjeScpIHx8ICdub2RlJztcbiAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLnRhYi1idG4nKS5mb3JFYWNoKChiKSA9PiBiLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpKTtcbiAgICAgICAgYnRuLmNsYXNzTGlzdC5hZGQoJ2FjdGl2ZScpO1xuICAgICAgICB0aGlzLnJlbmRlckluc3BlY3Rvcih0aGlzLnNpbS5zdGF0ZSk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIE1vYmlsZSBkcmF3ZXIgdG9nZ2xlXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vYmlsZS1kcmF3ZXItdG9nZ2xlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5yaWdodFBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ21vYmlsZS1vcGVuJyk7XG4gICAgfSk7XG5cbiAgICAvLyBab29tICYgVGhlYXRlciBTd2l0Y2hcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXpvb20taW4nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmdldFNjZW5lKCk/Lnpvb21CeSgxLjE4KSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi16b29tLW91dCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZ2V0U2NlbmUoKT8uem9vbUJ5KDAuODQpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXpvb20tcmVzZXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmdldFNjZW5lKCk/LnJlc2V0VmlldygpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRoZWF0ZXItc3dpdGNoJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0ucmV0dXJuVG9UaXRsZSgpKTtcblxuICAgIC8vIFJlcG9ydCBhY3Rpb25zXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXBsYXknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnJlcG9ydE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICAgIHRoaXMuc2ltLmxvYWRTY2VuYXJpbyh0aGlzLnNpbS5zdGF0ZS5zY2VuYXJpb0lkLCB0cnVlKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNoYW5nZS10aGVhdGVyJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5yZXBvcnRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgICB0aGlzLnNpbS5yZXR1cm5Ub1RpdGxlKCk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBwbGF5aW5nID0gc3RhdGUuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3RhdGUuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLnRvcEJhci5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc3RhdGUuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLm1pZFJvdy5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc3RhdGUuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmJvdHRvbUJhci5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc3RhdGUuc2NyZWVuICE9PSAndGl0bGUnKTtcblxuICAgIC8vIFN5bmMgc2NlbmFyaW8gY2FyZCBoaWdobGlnaHRcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignLnNjZW5hcmlvLWNhcmQnKS5mb3JFYWNoKChjKSA9PiB7XG4gICAgICBjLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgYy5kYXRhc2V0LnNjZW5hcmlvID09PSBzdGF0ZS5zY2VuYXJpb0lkKTtcbiAgICB9KTtcblxuICAgIC8vIFRvcCBIVUQgdGVsZW1ldHJ5XG4gICAgdGhpcy5odWRZZWFyLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnllYXIpO1xuICAgIHRoaXMuaHVkVGhlYXRlci50ZXh0Q29udGVudCA9IHRoaXMuc2ltLnNjZW5hcmlvLm5hbWU7XG4gICAgdGhpcy5odWRFcG9jaC50ZXh0Q29udGVudCA9IGBFcG9jaCAke3N0YXRlLmVwb2NofSAvICR7c3RhdGUubWF4RXBvY2hzfWA7XG4gICAgdGhpcy5odWRTb3YudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuc292ZXJlaWdudHkpO1xuICAgIHRoaXMuYmFyU292LnN0eWxlLndpZHRoID0gYCR7c3RhdGUuc292ZXJlaWdudHl9JWA7XG4gICAgdGhpcy5iYXJTb3Yuc3R5bGUuYmFja2dyb3VuZCA9IHN0YXRlLnNvdmVyZWlnbnR5IDwgMzAgPyAnIzllMmYyOCcgOiAnIzI0NjY2Mic7XG5cbiAgICB0aGlzLmh1ZFVucmVzdC50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS51bnJlc3QpO1xuICAgIHRoaXMuYmFyVW5yZXN0LnN0eWxlLndpZHRoID0gYCR7c3RhdGUudW5yZXN0fSVgO1xuICAgIHRoaXMuYmFyVW5yZXN0LnN0eWxlLmJhY2tncm91bmQgPSBzdGF0ZS51bnJlc3QgPj0gNjAgPyAnI2M5MmEyMicgOiAnI2I4N2UyOCc7XG5cbiAgICB0aGlzLmh1ZFRyZWFzdXJ5LnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnRyZWFzdXJ5KTtcbiAgICB0aGlzLmh1ZERpcGxvbWFjeS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5kaXBsb21hY3kpO1xuXG4gICAgdGhpcy5kZW1SdWJiZXIudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5kZW1hbmRNZXQucnViYmVyfSVgO1xuICAgIHRoaXMuZGVtQ29wcGVyLnRleHRDb250ZW50ID0gYCR7c3RhdGUuZGVtYW5kTWV0LmNvcHBlcn0lYDtcbiAgICB0aGlzLmRlbVBhbG0udGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5kZW1hbmRNZXQucGFsbV9vaWx9JWA7XG5cbiAgICAvLyBMYXllciB0b2dnbGUgc3RhdGVzXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5sYXllci10b2dnbGUnKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGNvbnN0IGxheWVyID0gYnRuLmRhdGFzZXQubGF5ZXIgYXMga2V5b2YgTGF5ZXJTdGF0ZTtcbiAgICAgIGNvbnN0IG9uID0gc3RhdGUubGF5ZXJzW2xheWVyXTtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBvbik7XG4gICAgICBjb25zdCBzdCA9IGJ0bi5xdWVyeVNlbGVjdG9yKCcubGF5ZXItc3RhdHVzJyk7XG4gICAgICBpZiAoc3QpIHN0LnRleHRDb250ZW50ID0gb24gPyAnT04nIDogJ09GRic7XG4gICAgfSk7XG5cbiAgICAvLyBCdWlsZCBtb2RlIHN0YXRlc1xuICAgIGNvbnN0IG1JbnNwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGUtaW5zcGVjdCcpITtcbiAgICBjb25zdCBtRXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGUtZXh0cmFjdGl2ZScpITtcbiAgICBjb25zdCBtTG9jID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGUtbG9jYWwnKSE7XG4gICAgbUluc3AuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlLWluc3BlY3QnLCBzdGF0ZS5idWlsZE1vZGUgPT09ICdpbnNwZWN0Jyk7XG4gICAgbUV4dC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUtZXh0cmFjdGl2ZScsIHN0YXRlLmJ1aWxkTW9kZSA9PT0gJ2V4dHJhY3RpdmUnKTtcbiAgICBtTG9jLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZS1sb2NhbCcsIHN0YXRlLmJ1aWxkTW9kZSA9PT0gJ2xvY2FsJyk7XG5cbiAgICAvLyBCb3R0b20gZGlzcGF0Y2hcbiAgICB0aGlzLmRpc3BhdGNoVGFnLnRleHRDb250ZW50ID0gc3RhdGUubGF0ZXN0RXZlbnQudGFnO1xuICAgIHRoaXMuZGlzcGF0Y2hUZXh0LnRleHRDb250ZW50ID0gc3RhdGUubGF0ZXN0RXZlbnQubWVzc2FnZTtcbiAgICB0aGlzLmRpc3BhdGNoVGFnLnN0eWxlLmJhY2tncm91bmQgPVxuICAgICAgc3RhdGUubGF0ZXN0RXZlbnQudGFnID09PSAnVW5yZXN0JyB8fCBzdGF0ZS5sYXRlc3RFdmVudC50YWcgPT09ICdEZXBsZXRpb24nXG4gICAgICAgID8gJyM5ZTJmMjgnXG4gICAgICAgIDogc3RhdGUubGF0ZXN0RXZlbnQudGFnID09PSAnVHJlYXR5JyB8fCBzdGF0ZS5sYXRlc3RFdmVudC50YWcgPT09ICdEZWZlbnNlJ1xuICAgICAgICAgID8gJyMyNDY2NjInXG4gICAgICAgICAgOiAnI2I4N2UyOCc7XG5cbiAgICBpZiAocGxheWluZykge1xuICAgICAgdGhpcy5yZW5kZXJJbnNwZWN0b3Ioc3RhdGUpO1xuICAgIH1cblxuICAgIC8vIEhpc3RvcmljYWwgUmVwb3J0IG1vZGFsXG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyAmJiBzdGF0ZS5yZXBvcnQpIHtcbiAgICAgIHRoaXMucmVuZGVyUmVwb3J0KHN0YXRlKTtcbiAgICAgIHRoaXMucmVwb3J0TW9kYWwuY2xhc3NMaXN0LmFkZCgnb3BlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnJlcG9ydE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckluc3BlY3RvcihzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYWN0aXZlVGFiID09PSAnZGlwbG9tYWN5Jykge1xuICAgICAgdGhpcy5yZW5kZXJEaXBsb21hY3lUYWIoc3RhdGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG5vZGUgPSBzdGF0ZS5zZWxlY3RlZE5vZGVJZCA/IHRoaXMuc2ltLmdldE5vZGUoc3RhdGUuc2VsZWN0ZWROb2RlSWQpIDogdW5kZWZpbmVkO1xuICAgIGlmICghbm9kZSkge1xuICAgICAgdGhpcy5pbnNwZWN0b3JCb2R5LmlubmVySFRNTCA9IGA8cCBzdHlsZT1cImNvbG9yOnZhcigtLWluay1zZWNvbmRhcnkpXCI+Q2xpY2sgYW55IG1hcCBtZWRhbGxpb24gdG8gaW5zcGVjdCByZXNlcnZlcywgbGFib3Igc3RhYmlsaXR5LCBmb3J0aWZpY2F0aW9ucywgb3IgcmFpbCBsaW5rcy48L3A+YDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBlZGdlcyA9IHRoaXMuc2ltLmdldENvbm5lY3RlZEVkZ2VzKG5vZGUuaWQpO1xuICAgIGNvbnN0IGtpbmRMYWJlbCA9IG5vZGUua2luZC5yZXBsYWNlKCdfJywgJyAnKS50b1VwcGVyQ2FzZSgpO1xuXG4gICAgbGV0IGh0bWwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiaW5zcC1oZWFkaW5nXCI+XG4gICAgICAgIDxzcGFuPiR7bm9kZS5uYW1lfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LW1vbm9cIiBzdHlsZT1cImZvbnQtc2l6ZToxMHB4O2NvbG9yOnZhcigtLWluay1zZWNvbmRhcnkpXCI+JHtraW5kTGFiZWx9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiaW5zcC1zdWJcIj4ke25vZGUucG9saXR5fSBcdTIwMjIgVGVycmFpbjogPGI+JHtub2RlLnRlcnJhaW59PC9iPjwvZGl2PlxuICAgICAgPHAgc3R5bGU9XCJtYXJnaW46MCAwIDhweCAwO2ZvbnQtc2l6ZToxMi41cHg7Y29sb3I6dmFyKC0taW5rLXNlY29uZGFyeSlcIj4ke25vZGUuZGVzY3JpcHRpb259PC9wPlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtcm93XCI+PHNwYW4+RGVmZW5zZSBSYXRpbmc8L3NwYW4+PHNwYW4gY2xhc3M9XCJzdGF0LW1vbm9cIj4ke25vZGUuZGVmZW5zZUJvbnVzfSR7bm9kZS5mb3J0aWZpZWQgPyAnIChGb3J0aWZpZWQpJyA6ICcnfTwvc3Bhbj48L2Rpdj5cbiAgICBgO1xuXG4gICAgaWYgKG5vZGUucmVzb3VyY2UgIT09ICdub25lJykge1xuICAgICAgaHRtbCArPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXJvd1wiPjxzcGFuPkNvbW1vZGl0eTwvc3Bhbj48c3BhbiBjbGFzcz1cInN0YXQtbW9ub1wiPiR7bm9kZS5yZXNvdXJjZS5yZXBsYWNlKCdfJywgJyAnKS50b1VwcGVyQ2FzZSgpfTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtcm93XCI+PHNwYW4+UmVtYWluaW5nIFJlc2VydmVzPC9zcGFuPjxzcGFuIGNsYXNzPVwic3RhdC1tb25vXCIgc3R5bGU9XCJjb2xvcjoke25vZGUucmVzZXJ2ZXMgPD0gMjAgPyAnIzllMmYyOCcgOiAnIzI0NjY2Mid9XCI+JHtub2RlLnJlc2VydmVzfSU8L3NwYW4+PC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIGh0bWwgKz0gYDxkaXYgY2xhc3M9XCJhY3Rpb24tc3RhY2tcIj5gO1xuXG4gICAgLy8gU3RyaWtlIGFsZXJ0IGFjdGlvbnNcbiAgICBpZiAobm9kZS51bnJlc3RTdHJpa2UpIHtcbiAgICAgIGh0bWwgKz0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmRcIiBzdHlsZT1cImJvcmRlci1jb2xvcjojOWUyZjI4O2JhY2tncm91bmQ6cmdiYSgxNTgsNDcsNDAsMC4wOSlcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmQtaGVhZFwiIHN0eWxlPVwiY29sb3I6IzllMmYyOFwiPjxzcGFuPlx1MjZBMCBMYWJvciBTdHJpa2UgQWN0aXZlPC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tY2FyZC1kZXNjXCI+RXh0cmFjdGl2ZSByYWlsIG91dHB1dCBpcyBoYWx0ZWQgdW50aWwgcmVzb2x2ZWQuPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtnYXA6NXB4XCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi10ZWFsXCIgc3R5bGU9XCJmbGV4OjE7Zm9udC1zaXplOjExLjVweFwiIGRhdGEtYWN0PVwicmVmb3JtXCIgZGF0YS1pZD1cIiR7bm9kZS5pZH1cIj5SZWZvcm0gKFx1MDBBMzIyKTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIHN0eWxlPVwiZmxleDoxO2ZvbnQtc2l6ZToxMS41cHhcIiBkYXRhLWFjdD1cInN1cHByZXNzXCIgZGF0YS1pZD1cIiR7bm9kZS5pZH1cIj5TdXBwcmVzcyAoXHUwMEEzMTUpPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICAvLyBFeHRyYWN0aW9uIFF1b3RhIGNvbnRyb2xcbiAgICBpZiAobm9kZS5yZXNvdXJjZSAhPT0gJ25vbmUnKSB7XG4gICAgICBjb25zdCBxID0gbm9kZS5xdW90YTtcbiAgICAgIGh0bWwgKz0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmQtaGVhZFwiPjxzcGFuPkV4dHJhY3Rpb24gUXVvdGE8L3NwYW4+PHNwYW4gY2xhc3M9XCJzdGF0LW1vbm9cIj4ke3EudG9VcHBlckNhc2UoKX08L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1jYXJkLWRlc2NcIj5Gb3JjZWQgcXVvdGFzIGJvb3N0IEV1cm9wZWFuIGV4cG9ydCAmYW1wOyBcdTAwQTMgYnV0IHJhcGlkbHkgZGVwbGV0ZSByZXNlcnZlcyBhbmQgc3Bhcmsgc3RyaWtlcy48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicXVvdGEtZ3JvdXBcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gcXVvdGEtYnRuICR7cSA9PT0gJ2xvdycgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtcXVvdGE9XCJsb3dcIiBkYXRhLWlkPVwiJHtub2RlLmlkfVwiPkxvdzwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBxdW90YS1idG4gJHtxID09PSAnc3RhbmRhcmQnID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXF1b3RhPVwic3RhbmRhcmRcIiBkYXRhLWlkPVwiJHtub2RlLmlkfVwiPlN0ZDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBxdW90YS1idG4gJHtxID09PSAnZm9yY2VkJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1xdW90YT1cImZvcmNlZFwiIGRhdGEtaWQ9XCIke25vZGUuaWR9XCI+Rm9yY2VkPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICAvLyBGb3J0aWZ5IC8gTWlsaXRhcnkgUmVzaXN0YW5jZVxuICAgIGlmICghbm9kZS5mb3J0aWZpZWQgJiYgbm9kZS5raW5kICE9PSAncG9ydCcpIHtcbiAgICAgIGNvbnN0IGNvc3QgPSBub2RlLnRlcnJhaW4gPT09ICdoaWdobGFuZHMnID8gMjggOiAzNjtcbiAgICAgIGh0bWwgKz0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmQtaGVhZFwiPjxzcGFuPkhpZ2hsYW5kIC8gTWlsaXRhcnkgRGVmZW5zZTwvc3Bhbj48c3BhbiBjbGFzcz1cInN0YXQtbW9ub1wiPlx1MDBBMyR7Y29zdH08L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1jYXJkLWRlc2NcIj5EZXBsb3kgbW9kZXJuaXplZCBhcm1zICZhbXA7IGJhc3Rpb24gd29ya3MgdG8gcmVwZWwgY29sb25pYWwgaW5jdXJzaW9ucyAoKyR7bm9kZS50ZXJyYWluID09PSAnaGlnaGxhbmRzJyA/IDI1IDogMTV9IERlZikuPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tdGVhbFwiIHN0eWxlPVwid2lkdGg6MTAwJVwiIGRhdGEtYWN0PVwiZm9ydGlmeVwiIGRhdGEtaWQ9XCIke25vZGUuaWR9XCI+Rm9ydGlmeSBQb3NpdGlvbiAoXHUwMEEzJHtjb3N0fSk8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIC8vIERpcGxvbWF0aWMgTW9kZXJuaXphdGlvbiBvbiBDYXBpdGFsc1xuICAgIGlmIChub2RlLmtpbmQgPT09ICdjaXR5JyAmJiAhbm9kZS5tb2Rlcm5pemVkKSB7XG4gICAgICBodG1sICs9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1jYXJkLWhlYWRcIj48c3Bhbj5EaXBsb21hdGljIE1vZGVybml6YXRpb248L3NwYW4+PHNwYW4gY2xhc3M9XCJzdGF0LW1vbm9cIj5cdTAwQTMzNTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmQtZGVzY1wiPk1vZGVybml6ZSBtaW5pc3RyaWVzICZhbXA7IGVudm95cyAoKzIgU2VhbHMgXHUyNkI3LCArOCUgU292ZXJlaWdudHksIFx1MjIxMjUlIFVucmVzdCkuPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tdGVhbFwiIHN0eWxlPVwid2lkdGg6MTAwJVwiIGRhdGEtYWN0PVwibW9kZXJuaXplXCIgZGF0YS1pZD1cIiR7bm9kZS5pZH1cIj5Nb2Rlcm5pemUgQ2FwaXRhbCAoXHUwMEEzMzUpPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICAvLyBDb3JyaWRvciBjb25uZWN0aW9ucyBmcm9tIHRoaXMgbm9kZVxuICAgIGh0bWwgKz0gYDxkaXYgY2xhc3M9XCJkb2NrLXRpdGxlXCIgc3R5bGU9XCJtYXJnaW4tdG9wOjZweFwiPjxzcGFuPkNvbm5lY3RlZCBDb3JyaWRvcnM8L3NwYW4+PHNwYW4+JHtlZGdlcy5sZW5ndGh9PC9zcGFuPjwvZGl2PmA7XG4gICAgZm9yIChjb25zdCBlZGdlIG9mIGVkZ2VzKSB7XG4gICAgICBjb25zdCBvdGhlcklkID0gZWRnZS5mcm9tID09PSBub2RlLmlkID8gZWRnZS50byA6IGVkZ2UuZnJvbTtcbiAgICAgIGNvbnN0IG90aGVyID0gdGhpcy5zaW0uZ2V0Tm9kZShvdGhlcklkKTtcbiAgICAgIGlmICghb3RoZXIpIGNvbnRpbnVlO1xuICAgICAgY29uc3Qgc3RhdHVzVGV4dCA9XG4gICAgICAgIGVkZ2UubmV0d29yayA9PT0gJ2V4dHJhY3RpdmUnXG4gICAgICAgICAgPyAnRXh0cmFjdGl2ZSBSYWlsJ1xuICAgICAgICAgIDogZWRnZS5uZXR3b3JrID09PSAnbG9jYWwnXG4gICAgICAgICAgICA/ICdMb2NhbCBOZXR3b3JrJ1xuICAgICAgICAgICAgOiAnVW5idWlsdCc7XG5cbiAgICAgIGh0bWwgKz0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWNhcmQtaGVhZFwiPlxuICAgICAgICAgICAgPHNwYW4+XHUyMTk0ICR7b3RoZXIubmFtZX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtbW9ub1wiIHN0eWxlPVwiZm9udC1zaXplOjEwLjVweFwiPiR7c3RhdHVzVGV4dH08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtnYXA6NXB4O21hcmdpbi10b3A6NHB4XCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgc3R5bGU9XCJmbGV4OjE7Zm9udC1zaXplOjExcHg7bWluLWhlaWdodDozMHB4O3BhZGRpbmc6NHB4XCJcbiAgICAgICAgICAgICAgZGF0YS1lZGdlPVwiJHtlZGdlLmlkfVwiIGRhdGEta2luZD1cImV4dHJhY3RpdmVcIiAke2VkZ2UubmV0d29yayA9PT0gJ2V4dHJhY3RpdmUnID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgXHUyNTUwIFJhaWwgXHUwMEEzJHtlZGdlLmNvc3RFeHRyYWN0aXZlfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi10ZWFsXCIgc3R5bGU9XCJmbGV4OjE7Zm9udC1zaXplOjExcHg7bWluLWhlaWdodDozMHB4O3BhZGRpbmc6NHB4XCJcbiAgICAgICAgICAgICAgZGF0YS1lZGdlPVwiJHtlZGdlLmlkfVwiIGRhdGEta2luZD1cImxvY2FsXCIgJHtlZGdlLm5ldHdvcmsgPT09ICdsb2NhbCcgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgICBcdTIyM0YgTG9jYWwgXHUwMEEzJHtlZGdlLmNvc3RMb2NhbH1cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgaHRtbCArPSBgPC9kaXY+YDtcbiAgICB0aGlzLmluc3BlY3RvckJvZHkuaW5uZXJIVE1MID0gaHRtbDtcblxuICAgIC8vIEJpbmQgZHluYW1pYyBpbnNwZWN0b3IgYnV0dG9uc1xuICAgIHRoaXMuaW5zcGVjdG9yQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtcXVvdGFdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLnNldE5vZGVRdW90YShidG4uZGF0YXNldC5pZCEsIGJ0bi5kYXRhc2V0LnF1b3RhIGFzIFF1b3RhTGV2ZWwpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gICAgdGhpcy5pbnNwZWN0b3JCb2R5LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1hY3RdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGFjdCA9IGJ0bi5kYXRhc2V0LmFjdDtcbiAgICAgICAgY29uc3QgaWQgPSBidG4uZGF0YXNldC5pZCE7XG4gICAgICAgIGlmIChhY3QgPT09ICdyZWZvcm0nKSB0aGlzLnNpbS5yZXNvbHZlU3RyaWtlKGlkLCAncmVmb3JtJyk7XG4gICAgICAgIGVsc2UgaWYgKGFjdCA9PT0gJ3N1cHByZXNzJykgdGhpcy5zaW0ucmVzb2x2ZVN0cmlrZShpZCwgJ3N1cHByZXNzJyk7XG4gICAgICAgIGVsc2UgaWYgKGFjdCA9PT0gJ2ZvcnRpZnknKSB0aGlzLnNpbS5mb3J0aWZ5Tm9kZShpZCk7XG4gICAgICAgIGVsc2UgaWYgKGFjdCA9PT0gJ21vZGVybml6ZScpIHRoaXMuc2ltLm1vZGVybml6ZUNhcGl0YWwoaWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gICAgdGhpcy5pbnNwZWN0b3JCb2R5LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1lZGdlXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5idWlsZENvcnJpZG9yKGJ0bi5kYXRhc2V0LmVkZ2UhLCBidG4uZGF0YXNldC5raW5kIGFzICdleHRyYWN0aXZlJyB8ICdsb2NhbCcpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRpcGxvbWFjeVRhYihzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgbGV0IGh0bWwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiaW5zcC1oZWFkaW5nXCI+PHNwYW4+SW1wZXJpYWwgUG93ZXJzICZhbXA7IFRyZWF0aWVzPC9zcGFuPjxzcGFuIGNsYXNzPVwic3RhdC1tb25vXCI+JHtzdGF0ZS5kaXBsb21hY3l9IFx1MjZCNzwvc3Bhbj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJpbnNwLXN1YlwiPkV4cGxvaXQgaW50ZXItaW1wZXJpYWwgcml2YWxyaWVzIG9yIHNpZ24gYnVmZmVyLXN0YXRlIHRyZWF0aWVzIHRvIGxvY2sgY29udGVzdGVkIGJvcmRlcnMuPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLXN0YWNrXCI+XG4gICAgYDtcblxuICAgIGZvciAoY29uc3Qgcml2YWwgb2Ygc3RhdGUucml2YWxzKSB7XG4gICAgICBodG1sICs9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1jYXJkLWhlYWRcIj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPVwiY29sb3I6JHtyaXZhbC5jb2xvcn1cIj4ke3JpdmFsLm5hbWV9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LW1vbm9cIj4ke3JpdmFsLnRyZWF0eVNpZ25lZCA/ICdUUkVBVFknIDogYFByZXNzdXJlICR7cml2YWwucHJlc3N1cmV9JWB9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tY2FyZC1kZXNjXCI+XG4gICAgICAgICAgICBTcGhlcmU6ICR7cml2YWwuc3BoZXJlfTxicj5cbiAgICAgICAgICAgIFJpdmFsOiA8Yj4ke3JpdmFsLnJpdmFscnlXaXRofTwvYj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2dhcDo1cHhcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG5cIiBzdHlsZT1cImZsZXg6MTtmb250LXNpemU6MTFweDttaW4taGVpZ2h0OjMwcHg7cGFkZGluZzo0cHhcIlxuICAgICAgICAgICAgICBkYXRhLXJpdmFsLWFjdD1cImV4cGxvaXRcIiBkYXRhLXJpdmFsLWlkPVwiJHtyaXZhbC5pZH1cIiAke3N0YXRlLmRpcGxvbWFjeSA8IDEgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgICBFeHBsb2l0IFJpdmFscnkgKDFcdTI2QjcpXG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXRlYWxcIiBzdHlsZT1cImZsZXg6MTtmb250LXNpemU6MTFweDttaW4taGVpZ2h0OjMwcHg7cGFkZGluZzo0cHhcIlxuICAgICAgICAgICAgICBkYXRhLXJpdmFsLWFjdD1cInRyZWF0eVwiIGRhdGEtcml2YWwtaWQ9XCIke3JpdmFsLmlkfVwiICR7cml2YWwudHJlYXR5U2lnbmVkIHx8IHN0YXRlLmRpcGxvbWFjeSA8IDIgfHwgc3RhdGUudHJlYXN1cnkgPCAyMCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgICR7cml2YWwudHJlYXR5U2lnbmVkID8gJ1JhdGlmaWVkIFx1MjcxMycgOiAnQnVmZmVyIFRyZWF0eSAoMlx1MjZCNyBcdTAwQTMyMCknfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICBodG1sICs9IGA8L2Rpdj5gO1xuICAgIHRoaXMuaW5zcGVjdG9yQm9keS5pbm5lckhUTUwgPSBodG1sO1xuXG4gICAgdGhpcy5pbnNwZWN0b3JCb2R5LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1yaXZhbC1hY3RdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGFjdCA9IGJ0bi5kYXRhc2V0LnJpdmFsQWN0O1xuICAgICAgICBjb25zdCBpZCA9IGJ0bi5kYXRhc2V0LnJpdmFsSWQhO1xuICAgICAgICBpZiAoYWN0ID09PSAnZXhwbG9pdCcpIHRoaXMuc2ltLmV4cGxvaXRSaXZhbHJ5KGlkKTtcbiAgICAgICAgZWxzZSBpZiAoYWN0ID09PSAndHJlYXR5JykgdGhpcy5zaW0uc2lnbkJ1ZmZlclRyZWF0eShpZCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUmVwb3J0KHN0YXRlOiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCByID0gc3RhdGUucmVwb3J0O1xuICAgIGlmICghcikgcmV0dXJuO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBvcnQtdGl0bGUnKSEudGV4dENvbnRlbnQgPSByLnRpdGxlO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBvcnQtZ3JhZGUnKSEudGV4dENvbnRlbnQgPSByLmdyYWRlO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBvcnQtc3VtbWFyeScpIS50ZXh0Q29udGVudCA9IHIuc3VtbWFyeTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwb3J0LXRha2Vhd2F5JykhLnRleHRDb250ZW50ID0gci50YWtlYXdheTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBvcnQtc3RhdHMnKSEuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInJlcG9ydC1zdGF0LWJveFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicmVwb3J0LXN0YXQtbGFiZWxcIj5GaW5hbCBTb3ZlcmVpZ250eTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicmVwb3J0LXN0YXQtdmFsXCIgc3R5bGU9XCJjb2xvcjojMjQ2NjYyXCI+JHtyLnNvdmVyZWlnbnR5fSU8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInJlcG9ydC1zdGF0LWJveFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicmVwb3J0LXN0YXQtbGFiZWxcIj5MYWJvciBVbnJlc3Q8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJlcG9ydC1zdGF0LXZhbFwiIHN0eWxlPVwiY29sb3I6IzllMmYyOFwiPiR7ci51bnJlc3R9JTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicmVwb3J0LXN0YXQtYm94XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZXBvcnQtc3RhdC1sYWJlbFwiPlJhaWwgVG9wb2xvZ3k8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJlcG9ydC1zdGF0LXZhbFwiPiR7ci5leHRyYWN0aXZlQ291bnR9IEV4dCAvICR7ci5sb2NhbENvdW50fSBMb2M8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInJlcG9ydC1zdGF0LWJveFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicmVwb3J0LXN0YXQtbGFiZWxcIj5JbmR1c3RyaWFsIERlbWFuZCBNZXQ8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJlcG9ydC1zdGF0LXZhbFwiPiR7ci5hdmdEZW1hbmRNZXR9JTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFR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QUFHLEdBQUcsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLE1BQU0sR0FBRyxHQUFHLENBQUMsS0FBSyxHQUFHLENBQUM7QUFBQSxRQUMxRDtBQUFBLFFBQ0E7QUFBQSxVQUNFLE1BQU07QUFBQSxVQUNOLE9BQU87QUFBQSxVQUNQLFFBQVEsQ0FBQyxDQUFDLE1BQU0sR0FBRyxHQUFHLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQyxNQUFNLEdBQUcsR0FBRyxDQUFDLE1BQU0sR0FBRyxHQUFHLENBQUMsTUFBTSxHQUFHLENBQUM7QUFBQSxRQUMxRTtBQUFBLE1BQ0Y7QUFBQSxNQUNBLG1CQUFtQjtBQUFBLFFBQ2pCO0FBQUEsVUFDRSxJQUFJO0FBQUEsVUFDSixNQUFNO0FBQUEsVUFDTixPQUFPO0FBQUEsVUFDUCxRQUFRLENBQUMsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUMsS0FBSyxHQUFHLEdBQUcsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxDQUFDO0FBQUEsVUFDbkUsUUFBUTtBQUFBLFVBQ1IsUUFBUTtBQUFBLFFBQ1Y7QUFBQSxRQUNBO0FBQUEsVUFDRSxJQUFJO0FBQUEsVUFDSixNQUFNO0FBQUEsVUFDTixPQUFPO0FBQUEsVUFDUCxRQUFRLENBQUMsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUMsS0FBSyxHQUFHLEdBQUcsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxDQUFDO0FBQUEsVUFDbkUsUUFBUTtBQUFBLFVBQ1IsUUFBUTtBQUFBLFFBQ1Y7QUFBQSxRQUNBO0FBQUEsVUFDRSxJQUFJO0FBQUEsVUFDSixNQUFNO0FBQUEsVUFDTixPQUFPO0FBQUEsVUFDUCxRQUFRLENBQUMsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxDQUFDO0FBQUEsVUFDcEUsUUFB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
