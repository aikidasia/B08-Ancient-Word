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

  // ../tmp/pf-build-phaser-shim-4ZTMIC/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-4ZTMIC/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio.ts
  var DivanAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "grand_vizier_divan_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async initAndUnlock() {
      this.manager.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.manager.load({
          bgm: "assets/audio/divan_bgm.mp3",
          seal: "assets/audio/sfx_seal.wav",
          coin: "assets/audio/sfx_coin.wav",
          cannon: "assets/audio/sfx_cannon.wav",
          scroll: "assets/audio/sfx_scroll.wav",
          alert: "assets/audio/sfx_alert.wav",
          chime: "assets/audio/sfx_chime.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, fadeMs: 900 });
      }
    }
    play(key) {
      if (!this.loaded) return;
      this.manager.playSfx(key, { jitter: 0.04 });
    }
    toggleMute() {
      const muted = this.manager.toggleMute();
      return muted;
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var divanAudio = new DivanAudio();

  // src/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data.ts
  var MAX_TURNS = 12;
  var START_YEAR = 1540;
  var YEARS_PER_TURN = 5;
  var COSTS = {
    modernizePort: 85,
    modernizeArtillery: 80,
    covertIntrigue: 55,
    sendEnvoys: 65,
    marchArtilleryCost: 25,
    marchArtilleryReq: 30,
    economicBlockade: 20
  };
  var TAX_FARM_LABELS = {
    0: "Light Tithe",
    1: "Standard",
    2: "Heavy Lease",
    3: "Extortionate"
  };
  var TAX_FARM_MULTIPLIER = {
    0: 0.72,
    1: 1,
    2: 1.38,
    3: 1.78
  };
  var TAX_FARM_LOYALTY_DELTA = {
    0: 4,
    1: 0,
    2: -6,
    3: -14
  };
  var INITIAL_PROVINCES = [
    {
      id: "rumelia",
      name: "Rumelia",
      title: "Danube & Balkan March",
      continent: "Europe",
      mapX: 0.35,
      mapY: 0.23,
      coastal: true,
      frontier: true,
      baseTax: 36,
      baseOverlandTrade: 24,
      baseMaritimeTrade: 18,
      initialLoyalty: 66,
      initialProsperity: 72,
      initialTaxFarm: 1,
      initialCharter: "tolerant",
      initialPortModernized: false,
      initialArtilleryBattery: true,
      initialMeddling: false,
      lore: "European heartland of Balkan guilds, Orthodox & Jewish millets, and Danubian artillery fortresses."
    },
    {
      id: "anatolia",
      name: "Anatolia",
      title: "Imperial Heartland",
      continent: "Asia",
      mapX: 0.57,
      mapY: 0.3,
      coastal: true,
      frontier: false,
      baseTax: 42,
      baseOverlandTrade: 30,
      baseMaritimeTrade: 16,
      initialLoyalty: 78,
      initialProsperity: 78,
      initialTaxFarm: 1,
      initialCharter: "tolerant",
      initialPortModernized: false,
      initialArtilleryBattery: false,
      initialMeddling: false,
      lore: "Silk-road caravanserais, imperial foundries, and loyal provincial cavalry estates anchoring the realm."
    },
    {
      id: "levant",
      name: "Levant",
      title: "Crossroads of Spice & Silk",
      continent: "Asia",
      mapX: 0.71,
      mapY: 0.54,
      coastal: true,
      frontier: false,
      baseTax: 32,
      baseOverlandTrade: 36,
      baseMaritimeTrade: 26,
      initialLoyalty: 62,
      initialProsperity: 74,
      initialTaxFarm: 1,
      initialCharter: "tolerant",
      initialPortModernized: false,
      initialArtilleryBattery: false,
      initialMeddling: false,
      lore: "Bustling entrep\xF4t linking Damascus caravans with Mediterranean galleys; deeply exposed to Atlantic trade shifts."
    },
    {
      id: "mesopotamia",
      name: "Mesopotamia",
      title: "Tigris-Euphrates Frontier",
      continent: "Asia",
      mapX: 0.86,
      mapY: 0.44,
      coastal: false,
      frontier: true,
      baseTax: 30,
      baseOverlandTrade: 38,
      baseMaritimeTrade: 8,
      initialLoyalty: 54,
      initialProsperity: 66,
      initialTaxFarm: 2,
      initialCharter: "centralized",
      initialPortModernized: false,
      initialArtilleryBattery: false,
      initialMeddling: true,
      lore: "Rich riverine trade cities along the eastern frontier where rival gunpowder empires contest influence."
    },
    {
      id: "egypt",
      name: "Egypt",
      title: "Nile Granary & Red Sea",
      continent: "Africa",
      mapX: 0.59,
      mapY: 0.78,
      coastal: true,
      frontier: false,
      baseTax: 44,
      baseOverlandTrade: 22,
      baseMaritimeTrade: 32,
      initialLoyalty: 64,
      initialProsperity: 82,
      initialTaxFarm: 1,
      initialCharter: "tolerant",
      initialPortModernized: false,
      initialArtilleryBattery: false,
      initialMeddling: false,
      lore: "Wealthy Nile treasury and Alexandria-Red Sea port network vital to imperial grain and maritime customs."
    },
    {
      id: "maghreb",
      name: "Maghreb Frontier",
      title: "Western Sea Corsair Coast",
      continent: "Africa",
      mapX: 0.21,
      mapY: 0.7,
      coastal: true,
      frontier: true,
      baseTax: 24,
      baseOverlandTrade: 14,
      baseMaritimeTrade: 28,
      initialLoyalty: 56,
      initialProsperity: 60,
      initialTaxFarm: 1,
      initialCharter: "tolerant",
      initialPortModernized: false,
      initialArtilleryBattery: false,
      initialMeddling: false,
      lore: "Autonomous naval regencies guarding western Mediterranean shipping lanes against rival armadas."
    }
  ];
  var TRADE_ROUTES = [
    { from: "mesopotamia", to: "levant", kind: "overland", curveOffset: -22 },
    { from: "levant", to: "anatolia", kind: "overland", curveOffset: 20 },
    { from: "anatolia", to: "rumelia", kind: "overland", curveOffset: -18 },
    { from: "egypt", to: "levant", kind: "maritime", curveOffset: -26 },
    { from: "egypt", to: "maghreb", kind: "maritime", curveOffset: -42 },
    { from: "maghreb", to: "rumelia", kind: "maritime", curveOffset: -36 },
    { from: "rumelia", to: "egypt", kind: "maritime", curveOffset: 24 }
  ];
  var COURT_EVENTS = [
    {
      id: "palace_intrigue",
      title: "Whispers in the Divan Corridor",
      category: "Palace Intrigue",
      description: "Your palace scribes uncover coded correspondence linking a clique of provincial tax-farmers to foreign envoys plotting to undermine your authority.",
      choices: [
        {
          id: "purge_conspirators",
          label: "Root Out the Conspirators",
          summary: "Dispatch imperial guards to seize their ledgers and estates.",
          effectsText: "-30 Gold \xB7 +10 Stability \xB7 Clears Corruption",
          apply: (state) => {
            state.treasury -= 30;
            state.stability = Math.min(100, state.stability + 10);
            for (const p of state.provinces) {
              p.corruptTaxFarm = false;
              if (p.foreignMeddling) {
                p.loyalty = Math.min(100, p.loyalty + 6);
              }
            }
            return "Conspirators arrested; tax-farm ledgers audited and court stability restored.";
          }
        },
        {
          id: "double_agents",
          label: "Turn Them as Double Agents",
          summary: "Feed false troop dispositions to rival courts through the cabal.",
          effectsText: "-45 Gold \xB7 Clears 1 Foreign Meddling \xB7 +6 Artillery",
          apply: (state) => {
            state.treasury -= 45;
            state.artilleryStrength = Math.min(100, state.artilleryStrength + 6);
            const meddled = state.provinces.find((p) => p.foreignMeddling);
            if (meddled) {
              meddled.foreignMeddling = false;
              meddled.loyalty = Math.min(100, meddled.loyalty + 8);
            }
            return "False intelligence baffled rival courts and neutralized foreign intrigue.";
          }
        },
        {
          id: "quiet_fine",
          label: "Levy a Quiet Fine",
          summary: "Extract gold in silence to avoid alarming the court.",
          effectsText: "+65 Gold \xB7 -6 Stability",
          apply: (state) => {
            state.treasury += 65;
            state.stability = Math.max(0, state.stability - 6);
            return "Quiet fines filled the coffers, though whispers linger in the divan.";
          }
        }
      ]
    },
    {
      id: "scholarly_debate",
      title: "Assembly of Visiting Philosophers",
      category: "Scholarly Debate",
      description: "Astronomers, jurists, and cartographers from Samarkand, Venice, and Cairo gather at the palace seeking patronage for a grand academy of governance and navigation.",
      choices: [
        {
          id: "patronize_academy",
          label: "Patronize the Grand Academy",
          summary: "Fund maritime charts, legal treatises, and tolerant discourse.",
          effectsText: "-50 Gold \xB7 +8 Stability \xB7 +6 Loyalty (All)",
          apply: (state) => {
            state.treasury -= 50;
            state.stability = Math.min(100, state.stability + 8);
            for (const p of state.provinces) {
              p.loyalty = Math.min(100, p.loyalty + 6);
            }
            return "Scholars praised the Divan\u2019s wisdom across all three continents.";
          }
        },
        {
          id: "fund_ballistics",
          label: "Commission Ballistics Treatises",
          summary: "Direct mathematicians to refine bronze casting and siege tables.",
          effectsText: "-40 Gold \xB7 +14 Artillery Strength",
          apply: (state) => {
            state.treasury -= 40;
            state.artilleryStrength = Math.min(100, state.artilleryStrength + 14);
            return "Foundry masters adopted new ballistic calculations, boosting imperial artillery.";
          }
        },
        {
          id: "decline_patronage",
          label: "Conserve the Treasury",
          summary: "Offer polite hospitality without imperial grants.",
          effectsText: "+20 Gold \xB7 -3 Stability",
          apply: (state) => {
            state.treasury += 20;
            state.stability = Math.max(0, state.stability - 3);
            return "The scholars departed respectfully for rival courts.";
          }
        }
      ]
    },
    {
      id: "millet_petition",
      title: "Petition of the Millet Elders",
      category: "Provincial Petition",
      description: "Patriarchs, rabbis, and merchant elders from Rumelia and the Levant request formal confirmation of their autonomous courts and guild protections.",
      choices: [
        {
          id: "confirm_charters",
          label: "Seal Tolerant Charters",
          summary: "Reaffirm communal autonomy and tax fairness across the provinces.",
          effectsText: "-25 Gold \xB7 +10 Loyalty (Rumelia & Levant) \xB7 +6 Stability",
          apply: (state) => {
            state.treasury -= 25;
            state.stability = Math.min(100, state.stability + 6);
            for (const p of state.provinces) {
              if (p.id === "rumelia" || p.id === "levant") {
                p.charter = "tolerant";
                p.loyalty = Math.min(100, p.loyalty + 10);
              }
            }
            return "Imperial seals confirmed millet autonomy, cementing provincial harmony.";
          }
        },
        {
          id: "demand_contribution",
          label: "Tie Charters to a War Contribution",
          summary: "Grant protections in exchange for an immediate guild levy.",
          effectsText: "+75 Gold \xB7 -7 Loyalty (All)",
          apply: (state) => {
            state.treasury += 75;
            for (const p of state.provinces) {
              p.loyalty = Math.max(0, p.loyalty - 7);
            }
            return "Guilds paid the levy reluctantly, straining communal goodwill.";
          }
        }
      ]
    },
    {
      id: "atlantic_caravels",
      title: "Cape Route Spices Flood Western Ports",
      category: "Trade & Diplomacy",
      description: "Envoys report that Atlantic carracks rounding Africa are undercutting overland silk and spice caravans. Caravan masters beg for relief while coastal admirals seek dockyard funds.",
      choices: [
        {
          id: "subsidize_dockyards",
          label: "Invest in Maritime Customs",
          summary: "Upgrade a coastal port immediately to capture sea trade.",
          effectsText: "-55 Gold \xB7 Modernizes 1 Trade Port \xB7 +5 Prosperity (Coastal)",
          apply: (state) => {
            state.treasury -= 55;
            const unmod = state.provinces.find((p) => p.coastal && !p.portModernized);
            if (unmod) {
              unmod.portModernized = true;
            }
            for (const p of state.provinces) {
              if (p.coastal) p.prosperity = Math.min(100, p.prosperity + 5);
            }
            return unmod ? `Modernized the port of ${unmod.name} to counter Atlantic ocean routes.` : "Coastal customs houses expanded their maritime fleets.";
          }
        },
        {
          id: "caravan_rebates",
          label: "Grant Overland Toll Rebates",
          summary: "Keep inland merchants loyal during the trade contraction.",
          effectsText: "-30 Gold \xB7 +9 Loyalty (Anatolia & Mesopotamia)",
          apply: (state) => {
            state.treasury -= 30;
            for (const p of state.provinces) {
              if (p.id === "anatolia" || p.id === "mesopotamia") {
                p.loyalty = Math.min(100, p.loyalty + 9);
              }
            }
            return "Caravanserai guilds praised your relief measures along the inland roads.";
          }
        }
      ]
    },
    {
      id: "devshirme_reform",
      title: "Meritocratic Bureaucracy Audit",
      category: "Palace Intrigue",
      description: "Senior palace tutors propose expanding merit-based administrative training for provincial governors to curb hereditary tax-farm abuses.",
      choices: [
        {
          id: "expand_meritocracy",
          label: "Expand Meritocratic Appointments",
          summary: "Replace corrupt local collectors with palace-trained scribes.",
          effectsText: "-40 Gold \xB7 +8 Stability \xB7 +6 Prosperity (All)",
          apply: (state) => {
            state.treasury -= 40;
            state.stability = Math.min(100, state.stability + 8);
            for (const p of state.provinces) {
              p.corruptTaxFarm = false;
              p.prosperity = Math.min(100, p.prosperity + 6);
            }
            return "Palace-trained administrators modernized provincial ledgers and curbed graft.";
          }
        },
        {
          id: "auction_offices",
          label: "Auction Senior Tax Leases",
          summary: "Raise rapid cash from wealthy provincial notables.",
          effectsText: "+95 Gold \xB7 -8 Stability \xB7 -5 Loyalty (All)",
          apply: (state) => {
            state.treasury += 95;
            state.stability = Math.max(0, state.stability - 8);
            for (const p of state.provinces) {
              p.loyalty = Math.max(0, p.loyalty - 5);
            }
            return "The auction swelled the treasury at the cost of rising provincial cynicism.";
          }
        }
      ]
    },
    {
      id: "artillery_foundry",
      title: "Great Cannon Foundry Demonstration",
      category: "Trade & Diplomacy",
      description: "Master gunsmiths unveil lighter bronze field culverins capable of rapid deployment across mountain passes and coastal bastions.",
      choices: [
        {
          id: "cast_culverins",
          label: "Cast New Imperial Batteries",
          summary: "Equip frontier regiments with modernized bronze ordnance.",
          effectsText: "-50 Gold \xB7 +15 Artillery Strength \xB7 +4 Stability",
          apply: (state) => {
            state.treasury -= 50;
            state.artilleryStrength = Math.min(100, state.artilleryStrength + 15);
            state.stability = Math.min(100, state.stability + 4);
            return "Rival ambassadors watched the thunderous foundry trials with alarm.";
          }
        },
        {
          id: "sell_surplus",
          label: "License Foundry Iron to Guilds",
          summary: "Channel bronze and ironwork into commercial shipbuilding.",
          effectsText: "+60 Gold \xB7 +5 Prosperity (All)",
          apply: (state) => {
            state.treasury += 60;
            for (const p of state.provinces) {
              p.prosperity = Math.min(100, p.prosperity + 5);
            }
            return "Commercial workshops thrived on imperial iron contracts.";
          }
        }
      ]
    }
  ];

  // src/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    bus;
    getState;
    mapImage;
    vignetteGfx;
    routeGfx;
    fxGfx;
    sealNodes = /* @__PURE__ */ new Map();
    travelers = [];
    ripples = [];
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    elapsed = 0;
    resizeHandler;
    stateHandler;
    pulseHandler;
    constructor() {
      super({ key: "MapScene" });
    }
    init(data) {
      this.bus = data.bus;
      this.getState = data.getState;
      this.sealNodes.clear();
      this.travelers = [];
      this.ripples = [];
      this.elapsed = 0;
    }
    preload() {
      this.load.image("empire_map", "assets/backgrounds/empire_map.png");
      this.load.image("seal_medallion", "assets/sprites/seal_medallion.png");
      this.load.image("icon_cannon", "assets/sprites/icon_cannon.png");
      this.load.image("icon_port", "assets/sprites/icon_port.png");
      this.load.image("icon_uprising", "assets/sprites/icon_uprising.png");
      this.load.image("icon_intrigue", "assets/sprites/icon_intrigue.png");
    }
    create() {
      this.cameras.main.setBackgroundColor("#112647");
      this.mapImage = this.add.image(0, 0, "empire_map").setOrigin(0.5, 0.5).setDepth(0);
      this.vignetteGfx = this.add.graphics().setDepth(2);
      this.routeGfx = this.add.graphics().setDepth(5);
      this.fxGfx = this.add.graphics().setDepth(18);
      for (let i = 0; i < TRADE_ROUTES.length; i++) {
        const r = TRADE_ROUTES[i];
        this.travelers.push({
          fromId: r.from,
          toId: r.to,
          kind: r.kind,
          curveOffset: r.curveOffset,
          t: i * 0.17 % 1,
          speed: r.kind === "maritime" ? 0.085 : 0.065
        });
      }
      const state = this.getState();
      for (const p of state.provinces) {
        this.createSealNode(p);
      }
      this.input.on("pointerdown", (_pointer, currentlyOver) => {
        if (currentlyOver.length === 0) {
          const st = this.getState();
          if (st.screen === "playing" && st.selectedProvinceId && !st.activeEvent) {
            this.bus.emit("selectProvince", null);
          }
        }
      });
      this.layoutScene(this.scale.width, this.scale.height);
      this.syncProvinces();
      this.resizeHandler = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
        this.syncProvinces();
      };
      this.scale.on("resize", this.resizeHandler);
      this.stateHandler = () => {
        this.syncProvinces();
      };
      this.bus.on("stateChanged", this.stateHandler);
      this.pulseHandler = ({ provinceId, color }) => {
        const node = this.sealNodes.get(provinceId);
        if (!node) return;
        this.ripples.push({
          x: node.container.x,
          y: node.container.y,
          radius: 20,
          maxRadius: 96,
          color,
          alpha: 0.92
        });
        this.tweens.add({
          targets: node.sealSprite,
          scaleX: node.baseScale * 1.24,
          scaleY: node.baseScale * 1.24,
          duration: 120,
          yoyo: true,
          ease: "Quad.easeOut"
        });
      };
      this.bus.on("provincePulse", this.pulseHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        if (this.stateHandler) this.bus.off("stateChanged", this.stateHandler);
        if (this.pulseHandler) this.bus.off("provincePulse", this.pulseHandler);
      });
      this.bus.emit("sceneReady");
    }
    createSealNode(p) {
      const container = this.add.container(0, 0).setDepth(10);
      const halo = this.add.graphics();
      const ringGfx = this.add.graphics();
      const sealSprite = this.add.image(0, 0, "seal_medallion").setOrigin(0.5, 0.5);
      sealSprite.setInteractive({ useHandCursor: true });
      const portBadge = this.add.image(-30, -24, "icon_port").setOrigin(0.5, 0.5);
      const cannonBadge = this.add.image(30, -24, "icon_cannon").setOrigin(0.5, 0.5);
      const uprisingBadge = this.add.image(0, -38, "icon_uprising").setOrigin(0.5, 0.5);
      const intrigueBadge = this.add.image(34, 16, "icon_intrigue").setOrigin(0.5, 0.5);
      const namePlate = this.add.graphics();
      const nameText = this.add.text(0, 35, p.name, {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: "15px",
        fontStyle: "bold",
        color: "#F4ECD8",
        stroke: "#0F2240",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5);
      const subText = this.add.text(0, 52, "", {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: "12px",
        fontStyle: "bold",
        color: "#EBD38E"
      }).setOrigin(0.5, 0.5);
      container.add([
        halo,
        ringGfx,
        sealSprite,
        portBadge,
        cannonBadge,
        uprisingBadge,
        intrigueBadge,
        namePlate,
        nameText,
        subText
      ]);
      const node = {
        id: p.id,
        container,
        halo,
        sealSprite,
        ringGfx,
        portBadge,
        cannonBadge,
        uprisingBadge,
        intrigueBadge,
        namePlate,
        nameText,
        subText,
        baseScale: 0.24
      };
      sealSprite.on("pointerover", () => {
        if (this.getState().screen !== "playing") return;
        this.tweens.add({
          targets: sealSprite,
          scaleX: node.baseScale * 1.12,
          scaleY: node.baseScale * 1.12,
          duration: 110,
          ease: "Quad.easeOut"
        });
      });
      sealSprite.on("pointerout", () => {
        this.tweens.add({
          targets: sealSprite,
          scaleX: node.baseScale,
          scaleY: node.baseScale,
          duration: 130,
          ease: "Quad.easeOut"
        });
      });
      sealSprite.on("pointerdown", () => {
        const st = this.getState();
        if (st.screen !== "playing" || st.activeEvent) return;
        this.bus.emit("selectProvince", p.id);
      });
      this.sealNodes.set(p.id, node);
    }
    layoutScene(width, height) {
      if (!this.mapImage) return;
      const topSafe = width < 720 ? 58 : 74;
      const bottomSafe = width < 720 ? 54 : 64;
      const availW = Math.max(320, width);
      const availH = Math.max(240, height - topSafe - bottomSafe);
      const imgAspect = 2048 / 1024;
      let drawW = availW;
      let drawH = drawW / imgAspect;
      if (drawH < height) {
        drawH = height;
        drawW = drawH * imgAspect;
      }
      const maxMapWForPins = (availW - 90) / 0.72;
      if (drawW > maxMapWForPins && width < 960) {
        drawW = Math.max(availW, maxMapWForPins);
        drawH = drawW / imgAspect;
      }
      const cx = width * 0.5;
      const cy = topSafe + availH * 0.5;
      this.mapImage.setPosition(cx, cy);
      this.mapImage.setDisplaySize(drawW, drawH);
      this.mapRect = {
        x: cx - drawW * 0.5,
        y: cy - drawH * 0.5,
        w: drawW,
        h: drawH
      };
      this.vignetteGfx.clear();
      this.vignetteGfx.lineStyle(4, 13938487, 0.45);
      this.vignetteGfx.strokeRect(8, 8, width - 16, height - 16);
      const compact = width < 820 || height < 500;
      const sealScale = compact ? 0.18 : 0.23;
      const badgeScale = compact ? 0.11 : 0.135;
      const state = this.getState();
      for (const p of state.provinces) {
        const node = this.sealNodes.get(p.id);
        if (!node) continue;
        const px = import_phaser.default.Math.Clamp(this.mapRect.x + p.mapX * this.mapRect.w, 64, width - 64);
        const py = import_phaser.default.Math.Clamp(
          this.mapRect.y + p.mapY * this.mapRect.h,
          topSafe + 42,
          height - bottomSafe - 46
        );
        node.container.setPosition(px, py);
        node.baseScale = sealScale;
        node.sealSprite.setScale(sealScale);
        node.portBadge.setScale(badgeScale).setPosition(compact ? -22 : -30, compact ? -18 : -24);
        node.cannonBadge.setScale(badgeScale).setPosition(compact ? 22 : 30, compact ? -18 : -24);
        node.uprisingBadge.setScale(badgeScale * 1.18).setPosition(0, compact ? -28 : -36);
        node.intrigueBadge.setScale(badgeScale * 1.08).setPosition(compact ? 26 : 34, compact ? 12 : 16);
        node.nameText.setFontSize(compact ? "13px" : "15px").setY(compact ? 28 : 36);
        node.subText.setFontSize(compact ? "11px" : "12px").setY(compact ? 43 : 53);
      }
    }
    syncProvinces() {
      const state = this.getState();
      const compact = this.scale.width < 820 || this.scale.height < 500;
      for (const p of state.provinces) {
        const node = this.sealNodes.get(p.id);
        if (!node) continue;
        node.portBadge.setVisible(p.portModernized);
        node.cannonBadge.setVisible(p.artilleryBattery);
        node.uprisingBadge.setVisible(p.uprising);
        node.intrigueBadge.setVisible(p.foreignMeddling);
        const charterShort = p.charter === "tolerant" ? "Millet" : "Decree";
        const statusSuffix = p.uprising ? "REBELLION" : p.blockadeTurns > 0 ? `Blockade (${p.blockadeTurns}t)` : `${p.loyalty}% \xB7 ${charterShort}`;
        node.subText.setText(statusSuffix);
        node.subText.setColor(
          p.uprising ? "#FF8B8B" : p.loyalty < 40 ? "#F7C97E" : "#EBD38E"
        );
        const plateW = Math.max(node.nameText.width, node.subText.width) + 22;
        const plateH = compact ? 34 : 38;
        const plateY = compact ? 19 : 26;
        node.namePlate.clear();
        node.namePlate.fillStyle(p.uprising ? 6034456 : 1189964, 0.9);
        node.namePlate.lineStyle(
          state.selectedProvinceId === p.id ? 2 : 1.2,
          state.selectedProvinceId === p.id ? 16177272 : 13938487,
          0.95
        );
        node.namePlate.fillRoundedRect(-plateW / 2, plateY, plateW, plateH, 7);
        node.namePlate.strokeRoundedRect(-plateW / 2, plateY, plateW, plateH, 7);
        const ringRadius = compact ? 25 : 32;
        const loyaltyColor = p.uprising || p.loyalty < 25 ? 14236475 : p.loyalty < 50 ? 15247416 : 4109449;
        node.ringGfx.clear();
        node.ringGfx.lineStyle(4, 925240, 0.78);
        node.ringGfx.strokeCircle(0, 0, ringRadius);
        const startAngle = -Math.PI / 2;
        const endAngle = startAngle + Math.PI * 2 * Math.max(4, p.loyalty) / 100;
        node.ringGfx.lineStyle(4, loyaltyColor, 0.96);
        node.ringGfx.beginPath();
        node.ringGfx.arc(0, 0, ringRadius, startAngle, endAngle, false);
        node.ringGfx.strokePath();
      }
    }
    stepSimulation(dtSeconds) {
      this.elapsed += dtSeconds;
      const state = this.getState();
      this.routeGfx.clear();
      const overlandAlpha = import_phaser.default.Math.Clamp(0.68 - state.atlanticShiftPct * 7e-3, 0.16, 0.68);
      for (const tr of this.travelers) {
        const a = this.sealNodes.get(tr.fromId);
        const b = this.sealNodes.get(tr.toId);
        if (!a || !b) continue;
        const pA = state.provinces.find((p) => p.id === tr.fromId);
        const pB = state.provinces.find((p) => p.id === tr.toId);
        const boostedMaritime = tr.kind === "maritime" && Boolean(pA?.portModernized || pB?.portModernized);
        const ax = a.container.x;
        const ay = a.container.y;
        const bx = b.container.x;
        const by = b.container.y;
        const mx = (ax + bx) * 0.5;
        const my = (ay + by) * 0.5 + tr.curveOffset;
        const lineColor = tr.kind === "maritime" ? boostedMaritime ? 16177272 : 8110824 : 13935701;
        const lineAlpha = tr.kind === "maritime" ? boostedMaritime ? 0.72 : 0.34 : overlandAlpha;
        const segments = 18;
        this.routeGfx.lineStyle(boostedMaritime ? 2.6 : 1.7, lineColor, lineAlpha);
        for (let s = 0; s < segments; s++) {
          if (tr.kind === "overland" && s % 2 === 1) continue;
          const t0 = s / segments;
          const t1 = (s + 1) / segments;
          const x0 = (1 - t0) * (1 - t0) * ax + 2 * (1 - t0) * t0 * mx + t0 * t0 * bx;
          const y0 = (1 - t0) * (1 - t0) * ay + 2 * (1 - t0) * t0 * my + t0 * t0 * by;
          const x1 = (1 - t1) * (1 - t1) * ax + 2 * (1 - t1) * t1 * mx + t1 * t1 * bx;
          const y1 = (1 - t1) * (1 - t1) * ay + 2 * (1 - t1) * t1 * my + t1 * t1 * by;
          this.routeGfx.lineBetween(x0, y0, x1, y1);
        }
        if (!state.paused) {
          const speedMult = boostedMaritime ? 1.45 : 1;
          tr.t = (tr.t + tr.speed * speedMult * dtSeconds) % 1;
        }
        const t = tr.t;
        const tx = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * mx + t * t * bx;
        const ty = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * my + t * t * by;
        this.routeGfx.fillStyle(boostedMaritime ? 16773299 : lineColor, Math.min(1, lineAlpha + 0.28));
        this.routeGfx.fillCircle(tx, ty, boostedMaritime ? 4.2 : 3);
      }
      const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 4.5);
      const compact = this.scale.width < 820 || this.scale.height < 500;
      const baseR = compact ? 30 : 38;
      for (const p of state.provinces) {
        const node = this.sealNodes.get(p.id);
        if (!node) continue;
        node.halo.clear();
        if (state.selectedProvinceId === p.id) {
          node.halo.fillStyle(13938487, 0.22 + pulse * 0.14);
          node.halo.fillCircle(0, 0, baseR + 7 + pulse * 4);
          node.halo.lineStyle(2.5, 16310146, 0.9);
          node.halo.strokeCircle(0, 0, baseR + 5 + pulse * 3);
        } else if (p.uprising) {
          node.halo.fillStyle(13117480, 0.22 + pulse * 0.22);
          node.halo.fillCircle(0, 0, baseR + 6 + pulse * 6);
          node.halo.lineStyle(2.2, 16739179, 0.85);
          node.halo.strokeCircle(0, 0, baseR + 4 + pulse * 5);
        } else if (p.foreignMeddling) {
          node.halo.lineStyle(2, 10187506, 0.55 + pulse * 0.35);
          node.halo.strokeCircle(0, 0, baseR + 3 + pulse * 4);
        }
      }
      this.fxGfx.clear();
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const r = this.ripples[i];
        r.radius += dtSeconds * 165;
        r.alpha = Math.max(0, 1 - r.radius / r.maxRadius);
        if (r.alpha <= 0.02) {
          this.ripples.splice(i, 1);
        } else {
          this.fxGfx.lineStyle(3.2, r.color, r.alpha);
          this.fxGfx.strokeCircle(r.x, r.y, r.radius);
        }
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
  };

  // src/simulation.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function createInitialState() {
    const provinces = INITIAL_PROVINCES.map((cfg) => ({
      ...cfg,
      loyalty: cfg.initialLoyalty,
      prosperity: cfg.initialProsperity,
      taxFarm: cfg.initialTaxFarm,
      charter: cfg.initialCharter,
      portModernized: cfg.initialPortModernized,
      artilleryBattery: cfg.initialArtilleryBattery,
      uprising: false,
      blockadeTurns: 0,
      foreignMeddling: cfg.initialMeddling,
      corruptTaxFarm: false,
      actedThisTurn: false
    }));
    return {
      screen: "title",
      turn: 1,
      maxTurns: MAX_TURNS,
      year: START_YEAR,
      treasury: 220,
      stability: 76,
      artilleryStrength: 42,
      atlanticShiftPct: 5,
      score: 0,
      selectedProvinceId: null,
      provinces,
      activeEvent: null,
      usedEventIds: [],
      lastTurnSummary: null,
      victory: null,
      paused: false
    };
  }
  function calcProvinceIncome(p, atlanticShiftPct) {
    if (p.uprising) {
      return { tax: 0, overland: 0, maritime: 0, total: 0 };
    }
    const prosperityFactor = 0.55 + p.prosperity / 100 * 0.65;
    const charterTaxBonus = p.charter === "centralized" ? 1.2 : 0.96;
    const corruptionPenalty = p.corruptTaxFarm ? 0.72 : 1;
    const tax = Math.round(
      p.baseTax * TAX_FARM_MULTIPLIER[p.taxFarm] * prosperityFactor * charterTaxBonus * corruptionPenalty
    );
    const overlandFactor = 1 - atlanticShiftPct / 100;
    const blockadeFactor = p.blockadeTurns > 0 ? 0.3 : 1;
    const overland = Math.round(p.baseOverlandTrade * overlandFactor * prosperityFactor * blockadeFactor);
    const portBonus = p.portModernized ? 1.9 : 1;
    const maritime = Math.round(p.baseMaritimeTrade * portBonus * prosperityFactor * blockadeFactor);
    return { tax, overland, maritime, total: tax + overland + maritime };
  }
  function calcProjectedEconomy(state) {
    let taxIncome = 0;
    let overlandIncome = 0;
    let maritimeIncome = 0;
    let batteries = 0;
    let ports = 0;
    for (const p of state.provinces) {
      const inc = calcProvinceIncome(p, state.atlanticShiftPct);
      taxIncome += inc.tax;
      overlandIncome += inc.overland;
      maritimeIncome += inc.maritime;
      if (p.artilleryBattery) batteries += 1;
      if (p.portModernized) ports += 1;
    }
    const upkeep = 395 + batteries * 10 + ports * 6 + Math.round(state.artilleryStrength * 0.65);
    const tradeIncome = overlandIncome + maritimeIncome;
    const netGold = taxIncome + tradeIncome - upkeep;
    return { taxIncome, overlandIncome, maritimeIncome, tradeIncome, upkeep, netGold };
  }
  function getProvince(state, id) {
    if (!id) return null;
    return state.provinces.find((p) => p.id === id) ?? null;
  }
  function setTaxFarm(state, provinceId, level) {
    const p = getProvince(state, provinceId);
    if (!p) return { ok: false, message: "Province not found." };
    if (p.taxFarm === level) return { ok: false, message: "Tax farm already at this level." };
    const prev = p.taxFarm;
    p.taxFarm = level;
    if (level > prev) {
      p.loyalty = clamp(p.loyalty - 3, 0, 100);
    } else {
      p.loyalty = clamp(p.loyalty + 3, 0, 100);
      if (level <= 1) p.corruptTaxFarm = false;
    }
    return { ok: true, message: `Updated ${p.name} tax farm.` };
  }
  function setCharter(state, provinceId, charter) {
    const p = getProvince(state, provinceId);
    if (!p) return { ok: false, message: "Province not found." };
    if (p.charter === charter) return { ok: false, message: "Charter already active." };
    p.charter = charter;
    if (charter === "tolerant") {
      p.loyalty = clamp(p.loyalty + 6, 0, 100);
      state.stability = clamp(state.stability + 2, 0, 100);
      return { ok: true, message: `Sealed Tolerant Millet Charter in ${p.name}.` };
    } else {
      p.loyalty = clamp(p.loyalty - 6, 0, 100);
      return { ok: true, message: `Imposed Centralized Decree in ${p.name}.` };
    }
  }
  function modernizePort(state, provinceId) {
    const p = getProvince(state, provinceId);
    if (!p) return { ok: false, message: "Province not found." };
    if (!p.coastal) return { ok: false, message: `${p.name} is landlocked.` };
    if (p.portModernized) return { ok: false, message: "Trade port already modernized." };
    if (p.uprising) return { ok: false, message: "Pacify uprising before modernizing." };
    if (state.treasury < COSTS.modernizePort) {
      return { ok: false, message: `Requires ${COSTS.modernizePort} Gold.` };
    }
    state.treasury -= COSTS.modernizePort;
    p.portModernized = true;
    p.prosperity = clamp(p.prosperity + 8, 0, 100);
    p.loyalty = clamp(p.loyalty + 5, 0, 100);
    state.score += 120;
    return { ok: true, message: `Modernized maritime trade port in ${p.name}!` };
  }
  function modernizeArtillery(state, provinceId) {
    const p = getProvince(state, provinceId);
    if (!p) return { ok: false, message: "Province not found." };
    if (p.artilleryBattery) return { ok: false, message: "Frontier artillery battery already stationed." };
    if (p.uprising) return { ok: false, message: "Pacify uprising before fortifying." };
    if (state.treasury < COSTS.modernizeArtillery) {
      return { ok: false, message: `Requires ${COSTS.modernizeArtillery} Gold.` };
    }
    state.treasury -= COSTS.modernizeArtillery;
    p.artilleryBattery = true;
    state.artilleryStrength = clamp(state.artilleryStrength + 15, 0, 100);
    if (p.foreignMeddling) {
      p.foreignMeddling = false;
    }
    state.score += 120;
    return { ok: true, message: `Established Imperial Artillery Battery in ${p.name}!` };
  }
  function deployCovertIntrigue(state, provinceId) {
    const p = getProvince(state, provinceId);
    if (!p) return { ok: false, message: "Province not found." };
    if (!p.foreignMeddling) return { ok: false, message: "No foreign meddling detected here." };
    if (state.treasury < COSTS.covertIntrigue) {
      return { ok: false, message: `Requires ${COSTS.covertIntrigue} Gold.` };
    }
    state.treasury -= COSTS.covertIntrigue;
    p.foreignMeddling = false;
    p.loyalty = clamp(p.loyalty + 10, 0, 100);
    state.stability = clamp(state.stability + 4, 0, 100);
    state.score += 90;
    return { ok: true, message: `Regional proxies expelled foreign agents from ${p.name}!` };
  }
  function resolveUprising(state, provinceId, action) {
    const p = getProvince(state, provinceId);
    if (!p) return { ok: false, message: "Province not found.", sfx: "seal" };
    if (!p.uprising) return { ok: false, message: "Province is not in uprising.", sfx: "seal" };
    if (action === "envoys") {
      if (state.treasury < COSTS.sendEnvoys) {
        return { ok: false, message: `Requires ${COSTS.sendEnvoys} Gold.`, sfx: "seal" };
      }
      state.treasury -= COSTS.sendEnvoys;
      p.uprising = false;
      p.blockadeTurns = 0;
      p.loyalty = clamp(p.loyalty + 35, 0, 100);
      p.charter = "tolerant";
      state.stability = clamp(state.stability + 5, 0, 100);
      state.score += 100;
      return {
        ok: true,
        message: `Diplomatic envoys restored peaceful harmony in ${p.name}.`,
        sfx: "seal"
      };
    }
    if (action === "artillery") {
      if (state.artilleryStrength < COSTS.marchArtilleryReq) {
        return {
          ok: false,
          message: `Requires Artillery Strength \u2265 ${COSTS.marchArtilleryReq}.`,
          sfx: "seal"
        };
      }
      if (state.treasury < COSTS.marchArtilleryCost) {
        return { ok: false, message: `Requires ${COSTS.marchArtilleryCost} Gold.`, sfx: "seal" };
      }
      state.treasury -= COSTS.marchArtilleryCost;
      state.artilleryStrength = clamp(state.artilleryStrength - 8, 0, 100);
      p.uprising = false;
      p.blockadeTurns = 0;
      p.loyalty = clamp(p.loyalty + 24, 0, 100);
      p.prosperity = clamp(p.prosperity - 14, 20, 100);
      state.score += 75;
      return {
        ok: true,
        message: `Imperial artillery crushed the rebellion in ${p.name}, scarring local prosperity.`,
        sfx: "cannon"
      };
    }
    if (state.treasury < COSTS.economicBlockade) {
      return { ok: false, message: `Requires ${COSTS.economicBlockade} Gold.`, sfx: "seal" };
    }
    if (p.blockadeTurns > 0) {
      return { ok: false, message: `${p.name} is already under economic blockade.`, sfx: "scroll" };
    }
    state.treasury -= COSTS.economicBlockade;
    p.blockadeTurns = 2;
    p.loyalty = clamp(p.loyalty + 10, 0, 100);
    return {
      ok: true,
      message: `Enforced economic blockade on ${p.name}; rebellion will starve out over 2 turns.`,
      sfx: "scroll"
    };
  }
  function evaluateEndgame(state, won, reason) {
    const modernizedPorts = state.provinces.filter((p) => p.portModernized).length;
    const artilleryBatteries = state.provinces.filter((p) => p.artilleryBattery).length;
    const tolerantProvinces = state.provinces.filter((p) => p.charter === "tolerant").length;
    const avgLoyalty = state.provinces.reduce((sum, p) => sum + p.loyalty, 0) / state.provinces.length;
    const legitimacyScore = Math.round(
      state.stability * 8 + avgLoyalty * 6 + modernizedPorts * 160 + artilleryBatteries * 120 + tolerantProvinces * 55 + Math.max(0, state.treasury) * 1.5
    );
    let grade = "F";
    if (won) {
      if (legitimacyScore >= 1850) grade = "S";
      else if (legitimacyScore >= 1500) grade = "A";
      else if (legitimacyScore >= 1150) grade = "B";
      else grade = "C";
    }
    state.score = Math.max(state.score, legitimacyScore);
    return {
      won,
      reason,
      grade,
      legitimacyScore,
      modernizedPorts,
      artilleryBatteries,
      tolerantProvinces
    };
  }
  function advanceTurn(state) {
    const econ = calcProjectedEconomy(state);
    const headlines = [];
    state.treasury += econ.netGold;
    let stabilityDelta = 0;
    let activeUprisings = 0;
    for (const p of state.provinces) {
      p.actedThisTurn = false;
      let loyaltyDelta = TAX_FARM_LOYALTY_DELTA[p.taxFarm];
      if (p.charter === "tolerant") {
        loyaltyDelta += 4;
      } else {
        loyaltyDelta -= 5;
      }
      if (p.foreignMeddling) {
        loyaltyDelta -= 7;
        stabilityDelta -= 2;
      }
      if (p.taxFarm >= 2 && !p.corruptTaxFarm) {
        const chance = p.taxFarm === 3 ? 0.55 : 0.25;
        if (Math.random() < chance) {
          p.corruptTaxFarm = true;
          headlines.push(`Tax-farm corruption erupted in ${p.name}, siphoning revenue and angering locals.`);
        }
      }
      if (p.corruptTaxFarm) {
        loyaltyDelta -= 5;
      }
      if (p.blockadeTurns > 0) {
        p.blockadeTurns -= 1;
        loyaltyDelta += 16;
        p.prosperity = clamp(p.prosperity - 4, 20, 100);
        if (p.blockadeTurns === 0 && p.uprising) {
          p.uprising = false;
          p.loyalty = clamp(Math.max(p.loyalty + 18, 38), 0, 100);
          headlines.push(`Economic blockade pacified the uprising in ${p.name}.`);
        }
      }
      p.loyalty = clamp(p.loyalty + loyaltyDelta, 0, 100);
      if (!p.uprising && p.charter === "tolerant" && p.taxFarm <= 1) {
        p.prosperity = clamp(p.prosperity + 2, 20, 100);
      } else if (p.taxFarm === 3) {
        p.prosperity = clamp(p.prosperity - 3, 20, 100);
      }
      if (!p.uprising && p.loyalty < 25) {
        p.uprising = true;
        headlines.push(`UPRISING! ${p.name} has risen in rebellion over plummeting loyalty!`);
      }
      if (p.uprising) {
        activeUprisings += 1;
        stabilityDelta -= 7;
      }
    }
    const avgLoyalty = state.provinces.reduce((sum, p) => sum + p.loyalty, 0) / state.provinces.length;
    if (avgLoyalty >= 68 && activeUprisings === 0) {
      stabilityDelta += 3;
    } else if (avgLoyalty < 45) {
      stabilityDelta -= 4;
    }
    if (state.treasury < 0) {
      stabilityDelta -= 6;
      headlines.push("Imperial treasury is in deficit! Creditors and regiments grow restless.");
    }
    state.stability = clamp(state.stability + stabilityDelta, 0, 100);
    state.turn += 1;
    state.year = START_YEAR + (state.turn - 1) * YEARS_PER_TURN;
    state.atlanticShiftPct = clamp(5 + (state.turn - 1) * 5 + (state.turn > 5 ? 5 : 0), 5, 65);
    const candidates = state.provinces.filter(
      (p) => !p.foreignMeddling && !p.uprising && !p.artilleryBattery && (p.frontier || state.turn >= 5)
    );
    if (candidates.length > 0 && state.turn % 2 === 1 && state.artilleryStrength < 80) {
      const target = candidates[Math.floor(Math.random() * candidates.length)];
      target.foreignMeddling = true;
      headlines.push(`Foreign envoys are sowing covert meddling in ${target.name}!`);
    }
    state.score += Math.max(0, Math.round(state.stability * 2 + econ.tradeIncome * 0.5));
    if (state.stability <= 0) {
      state.screen = "gameover";
      state.victory = evaluateEndgame(
        state,
        false,
        "Imperial Stability collapsed to zero as provincial unrest overwhelmed the Divan."
      );
    } else if (state.treasury < -100) {
      state.screen = "gameover";
      state.victory = evaluateEndgame(
        state,
        false,
        "The Imperial Treasury fell into ruinous bankruptcy (-100 Gold), halting state governance."
      );
    } else if (state.turn > state.maxTurns) {
      state.turn = state.maxTurns;
      state.screen = "gameover";
      state.victory = evaluateEndgame(
        state,
        true,
        "You steered the three-continent empire through a century of shifting trade routes and frontier rivalries!"
      );
    } else {
      const eventTurns = /* @__PURE__ */ new Set([2, 4, 6, 8, 10, 11]);
      if (eventTurns.has(state.turn)) {
        const unused = COURT_EVENTS.filter((e) => !state.usedEventIds.includes(e.id));
        if (unused.length > 0) {
          const picked = unused[Math.floor(Math.random() * unused.length)];
          state.activeEvent = picked;
          state.usedEventIds.push(picked.id);
        }
      }
    }
    if (headlines.length === 0) {
      headlines.push(
        `Year ${state.year} CE: Imperial seals held steady across all three continents.`
      );
    }
    const summary = {
      turn: state.turn,
      year: state.year,
      taxIncome: econ.taxIncome,
      overlandIncome: econ.overlandIncome,
      maritimeIncome: econ.maritimeIncome,
      upkeep: econ.upkeep,
      netGold: econ.netGold,
      headlines
    };
    state.lastTurnSummary = summary;
    return summary;
  }

  // src/ui.ts
  var DivanUI = class {
    bus;
    getState;
    cb;
    toastTimer = null;
    rulesOpen = false;
    sceneReady = false;
    // DOM refs
    hudBar = document.getElementById("hud-bar");
    bottomBar = document.getElementById("bottom-bar");
    valTreasury = document.getElementById("val-treasury");
    valTreasuryDelta = document.getElementById("val-treasury-delta");
    valStability = document.getElementById("val-stability");
    stabilityFill = document.getElementById("stability-fill");
    valArtillery = document.getElementById("val-artillery");
    valTrade = document.getElementById("val-trade");
    valAtlantic = document.getElementById("val-atlantic");
    valTurn = document.getElementById("val-turn");
    btnRules = document.getElementById("btn-rules");
    btnMute = document.getElementById("btn-mute");
    btnEndTurn = document.getElementById("btn-end-turn");
    endTurnSub = document.getElementById("end-turn-sub");
    crisisSummary = document.getElementById("crisis-summary");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    provinceDrawer = document.getElementById("province-drawer");
    provinceBody = document.getElementById("province-body");
    btnCloseDrawer = document.getElementById("btn-close-drawer");
    eventModal = document.getElementById("event-modal");
    eventCategory = document.getElementById("event-category");
    eventTitle = document.getElementById("event-title");
    eventDesc = document.getElementById("event-desc");
    eventChoices = document.getElementById("event-choices");
    rulesModal = document.getElementById("rules-modal");
    btnCloseRules = document.getElementById("btn-close-rules");
    gameoverModal = document.getElementById("gameover-modal");
    gameoverBadge = document.getElementById("gameover-badge");
    gameoverTitle = document.getElementById("gameover-title");
    gameoverReason = document.getElementById("gameover-reason");
    gameoverStats = document.getElementById("gameover-stats");
    btnRestart = document.getElementById("btn-restart");
    toastEl = document.getElementById("divan-toast");
    constructor(bus, getState, cb) {
      this.bus = bus;
      this.getState = getState;
      this.cb = cb;
      this.bindStaticEvents();
      this.bus.on("sceneReady", () => {
        this.sceneReady = true;
        this.btnStart.disabled = false;
      });
      this.bus.on("stateChanged", () => this.render());
      this.bus.on("toast", (msg) => this.showToast(msg));
      this.render();
    }
    bindStaticEvents() {
      this.btnStart.addEventListener("click", () => {
        if (!this.sceneReady) return;
        this.cb.onStart();
      });
      this.btnRestart.addEventListener("click", () => {
        this.cb.onRestart();
      });
      this.btnEndTurn.addEventListener("click", () => {
        this.cb.onEndTurn();
      });
      this.btnCloseDrawer.addEventListener("click", () => {
        this.cb.onSelectProvince(null);
      });
      this.btnRules.addEventListener("click", () => {
        this.rulesOpen = !this.rulesOpen;
        this.render();
      });
      this.btnCloseRules.addEventListener("click", () => {
        this.rulesOpen = false;
        this.render();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.cb.onToggleMute();
        this.updateMuteButton(muted);
      });
      window.addEventListener("keydown", (e) => {
        const st = this.getState();
        if (e.key === "Escape") {
          if (this.rulesOpen) {
            this.rulesOpen = false;
            this.render();
          } else if (st.selectedProvinceId) {
            this.cb.onSelectProvince(null);
          }
        } else if ((e.key === "Enter" || e.key === " ") && st.screen === "title" && this.sceneReady) {
          e.preventDefault();
          this.cb.onStart();
        } else if (e.key.toLowerCase() === "m") {
          const muted = this.cb.onToggleMute();
          this.updateMuteButton(muted);
        } else if (st.screen === "playing" && !st.activeEvent && !this.rulesOpen) {
          const idx = Number(e.key) - 1;
          if (idx >= 0 && idx < st.provinces.length) {
            this.cb.onSelectProvince(st.provinces[idx].id);
          }
        }
      });
    }
    updateMuteButton(muted) {
      this.btnMute.textContent = muted ? "\xD7 Muted" : "\u266A Sound";
      this.btnMute.setAttribute("aria-pressed", String(muted));
    }
    showToast(msg) {
      this.toastEl.textContent = msg;
      this.toastEl.classList.add("visible");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastEl.classList.remove("visible");
      }, 3400);
    }
    render() {
      const st = this.getState();
      const econ = calcProjectedEconomy(st);
      const playing = st.screen === "playing";
      this.titleOverlay.classList.toggle("hidden", st.screen !== "title");
      this.hudBar.classList.toggle("hidden", !playing);
      this.bottomBar.classList.toggle("hidden", !playing);
      this.rulesModal.classList.toggle("hidden", !this.rulesOpen);
      this.gameoverModal.classList.toggle("hidden", st.screen !== "gameover");
      this.valTreasury.textContent = `${st.treasury}g`;
      this.valTreasury.classList.toggle("danger-text", st.treasury < 0);
      const sign = econ.netGold >= 0 ? "+" : "";
      this.valTreasuryDelta.textContent = `${sign}${econ.netGold}g/turn`;
      this.valTreasuryDelta.className = `hud-sub ${econ.netGold >= 0 ? "good-text" : "danger-text"}`;
      this.valStability.textContent = `${st.stability}%`;
      this.stabilityFill.style.width = `${st.stability}%`;
      this.stabilityFill.style.background = st.stability < 30 ? "#d93b3b" : st.stability < 55 ? "#e8a838" : "#3eb489";
      this.valArtillery.textContent = `${st.artilleryStrength}`;
      this.valTrade.textContent = `+${econ.tradeIncome}g`;
      this.valAtlantic.textContent = `Atlantic -${st.atlanticShiftPct}%`;
      this.valTurn.textContent = `Turn ${st.turn}/${st.maxTurns} \xB7 ${st.year} CE`;
      const uprisings = st.provinces.filter((p) => p.uprising);
      const meddling = st.provinces.filter((p) => p.foreignMeddling);
      if (uprisings.length > 0) {
        this.crisisSummary.textContent = `\u26A0 Uprising in ${uprisings.map((p) => p.name).join(", ")} \u2014 Tap seal to respond`;
        this.crisisSummary.className = "crisis-pill alert";
      } else if (meddling.length > 0) {
        this.crisisSummary.textContent = `\u{1F575} Foreign Meddling in ${meddling.map((p) => p.name).join(", ")}`;
        this.crisisSummary.className = "crisis-pill warn";
      } else {
        this.crisisSummary.textContent = "Select any provincial seal on the map to issue imperial decrees";
        this.crisisSummary.className = "crisis-pill calm";
      }
      this.btnEndTurn.disabled = Boolean(st.activeEvent) || !playing;
      this.endTurnSub.textContent = `${sign}${econ.netGold}g net`;
      const selected = playing && !st.activeEvent ? getProvince(st, st.selectedProvinceId) : null;
      this.provinceDrawer.classList.toggle("hidden", !selected);
      if (selected) {
        this.renderProvinceDrawer(st, selected);
      }
      const ev = playing ? st.activeEvent : null;
      this.eventModal.classList.toggle("hidden", !ev);
      if (ev) {
        this.eventCategory.textContent = ev.category;
        this.eventTitle.textContent = ev.title;
        this.eventDesc.textContent = ev.description;
        this.eventChoices.innerHTML = "";
        for (const ch of ev.choices) {
          const btn = document.createElement("button");
          btn.className = "event-choice-btn";
          btn.innerHTML = `
          <div class="choice-title">${ch.label}</div>
          <div class="choice-summary">${ch.summary}</div>
          <div class="choice-effects">${ch.effectsText}</div>
        `;
          btn.addEventListener("click", () => this.cb.onChooseEvent(ch.id));
          this.eventChoices.appendChild(btn);
        }
      }
      if (st.screen === "gameover" && st.victory) {
        const v = st.victory;
        this.gameoverBadge.textContent = v.won ? `Imperial Grade: ${v.grade}` : "Divan Dissolved";
        this.gameoverBadge.className = `chronicle-badge ${v.won ? "won" : "lost"}`;
        this.gameoverTitle.textContent = v.won ? "A Century of Imperial Harmony" : "The Empire Fractures";
        this.gameoverReason.textContent = v.reason;
        this.gameoverStats.innerHTML = `
        <div class="stat-box"><span>Legitimacy Score</span><strong>${v.legitimacyScore}</strong></div>
        <div class="stat-box"><span>Final Stability</span><strong>${st.stability}%</strong></div>
        <div class="stat-box"><span>Treasury</span><strong>${st.treasury}g</strong></div>
        <div class="stat-box"><span>Modernized Ports</span><strong>${v.modernizedPorts} / 5</strong></div>
        <div class="stat-box"><span>Artillery Batteries</span><strong>${v.artilleryBatteries} / 6</strong></div>
        <div class="stat-box"><span>Tolerant Millets</span><strong>${v.tolerantProvinces} / 6</strong></div>
      `;
      }
    }
    renderProvinceDrawer(st, p) {
      const inc = calcProvinceIncome(p, st.atlanticShiftPct);
      const loyaltyColor = p.uprising || p.loyalty < 25 ? "#d93b3b" : p.loyalty < 50 ? "#e8a838" : "#3eb489";
      let html = `
      <div class="prov-header">
        <div>
          <div class="prov-continent">${p.continent} \xB7 ${p.title}</div>
          <h2 class="prov-name">${p.name}</h2>
        </div>
        <div class="prov-income-chip">+${inc.total}g/turn</div>
      </div>
      <p class="prov-lore">${p.lore}</p>

      <div class="prov-metrics">
        <div class="metric-row">
          <span>Provincial Loyalty</span>
          <strong style="color:${loyaltyColor}">${p.loyalty}%</strong>
        </div>
        <div class="meter-track"><div class="meter-fill" style="width:${p.loyalty}%;background:${loyaltyColor}"></div></div>
        <div class="metric-mini-grid">
          <span>Prosperity: <b>${p.prosperity}%</b></span>
          <span>Tax: <b>+${inc.tax}g</b></span>
          <span>Overland: <b>+${inc.overland}g</b></span>
          <span>Maritime: <b>+${inc.maritime}g</b></span>
        </div>
      </div>
    `;
      if (p.corruptTaxFarm) {
        html += `<div class="alert-strip warn">\u26A0 Corrupt Tax-Farmers siphoning 28% tax & eroding loyalty. Lower Tax Farm to Standard or Light to purge.</div>`;
      }
      if (p.foreignMeddling) {
        html += `<div class="alert-strip intrigue">\u{1F575} Foreign Meddling active (-7 Loyalty/turn). Deploy Covert Intrigue or build an Artillery Battery!</div>`;
      }
      if (p.uprising) {
        const canEnvoys = st.treasury >= COSTS.sendEnvoys;
        const canArtillery = st.artilleryStrength >= COSTS.marchArtilleryReq && st.treasury >= COSTS.marchArtilleryCost;
        const canBlockade = st.treasury >= COSTS.economicBlockade && p.blockadeTurns === 0;
        html += `
        <div class="crisis-box">
          <div class="section-label danger-text">\u{1F525} Active Uprising \u2014 Choose Resolution</div>
          <button class="action-btn" data-uprising="envoys" ${canEnvoys ? "" : "disabled"}>
            <span>\u{1F54A} Send Diplomatic Envoys</span>
            <small>-${COSTS.sendEnvoys}g \xB7 +35 Loyalty \xB7 Peaceful</small>
          </button>
          <button class="action-btn danger" data-uprising="artillery" ${canArtillery ? "" : "disabled"}>
            <span>\u{1F4A3} March Imperial Artillery</span>
            <small>-${COSTS.marchArtilleryCost}g \xB7 Req ${COSTS.marchArtilleryReq} Art. \xB7 Fast, -14 Prosperity</small>
          </button>
          <button class="action-btn" data-uprising="blockade" ${canBlockade ? "" : "disabled"}>
            <span>\u2693 Enforce Economic Blockade</span>
            <small>${p.blockadeTurns > 0 ? `Active (${p.blockadeTurns} turns left)` : `-${COSTS.economicBlockade}g \xB7 Resolves in 2 turns, cuts trade`}</small>
          </button>
        </div>
      `;
      }
      html += `
      <div class="control-group">
        <div class="section-label">Imperial Tax Farm (${TAX_FARM_LABELS[p.taxFarm]})</div>
        <div class="seg-row">
          ${[0, 1, 2, 3].map(
        (lvl) => `
            <button class="seg-btn ${p.taxFarm === lvl ? "active" : ""}" data-tax="${lvl}">
              ${lvl === 0 ? "Light" : lvl === 1 ? "Std" : lvl === 2 ? "Heavy" : "Max"}
            </button>`
      ).join("")}
        </div>
      </div>
    `;
      html += `
      <div class="control-group">
        <div class="section-label">Administrative Charter (Millet)</div>
        <div class="seg-row two">
          <button class="seg-btn ${p.charter === "tolerant" ? "active" : ""}" data-charter="tolerant">
            Tolerant Millet<br><small>+Loyalty & Harmony</small>
          </button>
          <button class="seg-btn ${p.charter === "centralized" ? "active" : ""}" data-charter="centralized">
            Centralized Decree<br><small>+20% Tax \xB7 -Loyalty</small>
          </button>
        </div>
      </div>
    `;
      const canPort = p.coastal && !p.portModernized && !p.uprising && st.treasury >= COSTS.modernizePort;
      const canArt = !p.artilleryBattery && !p.uprising && st.treasury >= COSTS.modernizeArtillery;
      const canIntrigue = p.foreignMeddling && st.treasury >= COSTS.covertIntrigue;
      html += `
      <div class="control-group">
        <div class="section-label">Imperial Investments & Intrigue</div>
        <button class="action-btn" id="btn-mod-port" ${canPort ? "" : "disabled"}>
          <span>\u26F5 ${p.portModernized ? "Trade Port Modernized" : p.coastal ? "Modernize Trade Port" : "Inland Province"}</span>
          <small>${p.portModernized ? "+90% Maritime Trade active" : p.coastal ? `-${COSTS.modernizePort}g \xB7 Counters Atlantic Shift` : "No coastal harbor"}</small>
        </button>
        <button class="action-btn" id="btn-mod-art" ${canArt ? "" : "disabled"}>
          <span>\u{1F6E1} ${p.artilleryBattery ? "Artillery Battery Stationed" : "Modernize Frontier Artillery"}</span>
          <small>${p.artilleryBattery ? "Deters foreign meddling" : `-${COSTS.modernizeArtillery}g \xB7 +15 Artillery \xB7 Deters spies`}</small>
        </button>
        ${p.foreignMeddling ? `<button class="action-btn intrigue" id="btn-intrigue" ${canIntrigue ? "" : "disabled"}>
                <span>\u{1F5E1} Deploy Covert Intrigue</span>
                <small>-${COSTS.covertIntrigue}g \xB7 Sponsor proxies, expel meddling</small>
              </button>` : ""}
      </div>
    `;
      this.provinceBody.innerHTML = html;
      this.provinceBody.querySelectorAll("[data-tax]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const lvl = Number(btn.dataset.tax);
          this.cb.onSetTaxFarm(p.id, lvl);
        });
      });
      this.provinceBody.querySelectorAll("[data-charter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ch = btn.dataset.charter;
          this.cb.onSetCharter(p.id, ch);
        });
      });
      this.provinceBody.querySelectorAll("[data-uprising]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.uprising;
          this.cb.onResolveUprising(p.id, act);
        });
      });
      this.provinceBody.querySelector("#btn-mod-port")?.addEventListener("click", () => {
        this.cb.onModernizePort(p.id);
      });
      this.provinceBody.querySelector("#btn-mod-art")?.addEventListener("click", () => {
        this.cb.onModernizeArtillery(p.id);
      });
      this.provinceBody.querySelector("#btn-intrigue")?.addEventListener("click", () => {
        this.cb.onDeployIntrigue(p.id);
      });
    }
  };

  // src/main.ts
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const bus = new eventemitter3_default();
    let state = createInitialState();
    const getState = () => state;
    const emitChange = () => {
      syncWindowHandle();
      bus.emit("stateChanged");
    };
    const handleStart = () => {
      void divanAudio.initAndUnlock().then(() => {
        divanAudio.play("chime");
      });
      state.screen = "playing";
      state.selectedProvinceId = null;
      emitChange();
      bus.emit("toast", "The Divan convenes. Tap any provincial seal to inspect and issue decrees.");
    };
    const handleRestart = () => {
      divanAudio.play("seal");
      state = createInitialState();
      state.screen = "playing";
      emitChange();
      bus.emit("toast", "A new reign begins in 1540 CE.");
    };
    const handleSelectProvince = (id) => {
      if (state.screen !== "playing" || state.activeEvent) return;
      state.selectedProvinceId = id;
      if (id) {
        divanAudio.play("scroll");
        bus.emit("provincePulse", { provinceId: id, color: 13938487 });
      }
      emitChange();
    };
    const handleSetTaxFarm = (provinceId, level) => {
      const res = setTaxFarm(state, provinceId, level);
      if (res.ok) {
        divanAudio.play("coin");
        bus.emit("provincePulse", { provinceId, color: 15122778 });
        bus.emit("toast", res.message);
        emitChange();
      }
    };
    const handleSetCharter = (provinceId, charter) => {
      const res = setCharter(state, provinceId, charter);
      if (res.ok) {
        divanAudio.play("seal");
        bus.emit("provincePulse", {
          provinceId,
          color: charter === "tolerant" ? 4109449 : 10365483
        });
        bus.emit("toast", res.message);
        emitChange();
      }
    };
    const handleModernizePort = (provinceId) => {
      const res = modernizePort(state, provinceId);
      if (res.ok) {
        divanAudio.play("chime");
        bus.emit("provincePulse", { provinceId, color: 6342129 });
        bus.emit("toast", res.message);
        emitChange();
      } else {
        bus.emit("toast", res.message);
      }
    };
    const handleModernizeArtillery = (provinceId) => {
      const res = modernizeArtillery(state, provinceId);
      if (res.ok) {
        divanAudio.play("cannon");
        bus.emit("provincePulse", { provinceId, color: 13938487 });
        bus.emit("toast", res.message);
        emitChange();
      } else {
        bus.emit("toast", res.message);
      }
    };
    const handleDeployIntrigue = (provinceId) => {
      const res = deployCovertIntrigue(state, provinceId);
      if (res.ok) {
        divanAudio.play("scroll");
        bus.emit("provincePulse", { provinceId, color: 10187506 });
        bus.emit("toast", res.message);
        emitChange();
      } else {
        bus.emit("toast", res.message);
      }
    };
    const handleResolveUprising = (provinceId, action) => {
      const res = resolveUprising(state, provinceId, action);
      if (res.ok) {
        divanAudio.play(res.sfx);
        bus.emit("provincePulse", {
          provinceId,
          color: action === "artillery" ? 14236475 : 4109449
        });
        bus.emit("toast", res.message);
        emitChange();
      } else {
        bus.emit("toast", res.message);
      }
    };
    const handleEndTurn = () => {
      if (state.screen !== "playing" || state.activeEvent) return;
      const summary = advanceTurn(state);
      const hasCrisis = state.provinces.some((p) => p.uprising || p.foreignMeddling);
      if (state.victory) {
        divanAudio.play(state.victory.won ? "chime" : "alert");
      } else if (state.activeEvent) {
        divanAudio.play("scroll");
      } else if (hasCrisis) {
        divanAudio.play("alert");
      } else {
        divanAudio.play("seal");
      }
      state.selectedProvinceId = null;
      emitChange();
      if (summary.headlines.length > 0 && !state.victory) {
        bus.emit("toast", summary.headlines[0]);
      }
    };
    const handleChooseEvent = (choiceId) => {
      if (!state.activeEvent) return;
      const choice = state.activeEvent.choices.find((c) => c.id === choiceId);
      if (!choice) return;
      const outcome = choice.apply(state);
      state.activeEvent = null;
      divanAudio.play("seal");
      emitChange();
      bus.emit("toast", outcome);
    };
    bus.on("selectProvince", (id) => handleSelectProvince(id));
    const ui = new DivanUI(bus, getState, {
      onStart: handleStart,
      onRestart: handleRestart,
      onSelectProvince: handleSelectProvince,
      onSetTaxFarm: handleSetTaxFarm,
      onSetCharter: handleSetCharter,
      onModernizePort: handleModernizePort,
      onModernizeArtillery: handleModernizeArtillery,
      onDeployIntrigue: handleDeployIntrigue,
      onResolveUprising: handleResolveUprising,
      onEndTurn: handleEndTurn,
      onChooseEvent: handleChooseEvent,
      onToggleMute: () => divanAudio.toggleMute()
    });
    ui.updateMuteButton(divanAudio.isMuted());
    const container = document.getElementById("game-container");
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#112647",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [MapScene]
    });
    phaserGame.scene.start("MapScene", { bus, getState });
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const handle = {
      state: {
        screen: state.screen,
        score: state.score,
        lives: state.stability,
        turn: state.turn,
        treasury: state.treasury,
        stability: state.stability,
        artilleryStrength: state.artilleryStrength,
        selectedProvinceId: state.selectedProvinceId,
        activeEventId: state.activeEvent?.id ?? null,
        player: { x: 0.5, y: 0.5 }
      },
      sim(seconds) {
        const scene = phaserGame.scene.getScene("MapScene");
        if (!scene) return;
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
        syncWindowHandle();
      },
      pause() {
        state.paused = true;
        emitChange();
      },
      resume() {
        state.paused = false;
        emitChange();
      },
      startGame() {
        handleStart();
      },
      restart() {
        handleRestart();
      },
      selectProvince(id) {
        handleSelectProvince(id);
      },
      endTurn() {
        handleEndTurn();
      }
    };
    function syncWindowHandle() {
      handle.state.screen = state.screen;
      handle.state.score = state.score;
      handle.state.lives = state.stability;
      handle.state.turn = state.turn;
      handle.state.treasury = state.treasury;
      handle.state.stability = state.stability;
      handle.state.artilleryStrength = state.artilleryStrength;
      handle.state.selectedProvinceId = state.selectedProvinceId;
      handle.state.activeEventId = state.activeEvent?.id ?? null;
    }
    window.game = handle;
    syncWindowHandle();
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTRaVE1JQy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL01hcFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IGRpdmFuQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9NYXBTY2VuZSc7XG5pbXBvcnQge1xuICBhZHZhbmNlVHVybixcbiAgY3JlYXRlSW5pdGlhbFN0YXRlLFxuICBkZXBsb3lDb3ZlcnRJbnRyaWd1ZSxcbiAgbW9kZXJuaXplQXJ0aWxsZXJ5LFxuICBtb2Rlcm5pemVQb3J0LFxuICByZXNvbHZlVXByaXNpbmcsXG4gIHNldENoYXJ0ZXIsXG4gIHNldFRheEZhcm0sXG59IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IENoYXJ0ZXJUeXBlLCBFbXBpcmVHYW1lU3RhdGUsIFRheEZhcm1MZXZlbCwgVXByaXNpbmdBY3Rpb24gfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IERpdmFuVUkgfSBmcm9tICcuL3VpJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgdHJ5IHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gRmFsbGJhY2sgaWYgZm9udHMgQVBJIHVuYXZhaWxhYmxlXG4gIH1cblxuICBjb25zdCBidXMgPSBuZXcgRXZlbnRFbWl0dGVyKCk7XG4gIGxldCBzdGF0ZTogRW1waXJlR2FtZVN0YXRlID0gY3JlYXRlSW5pdGlhbFN0YXRlKCk7XG5cbiAgY29uc3QgZ2V0U3RhdGUgPSAoKTogRW1waXJlR2FtZVN0YXRlID0+IHN0YXRlO1xuXG4gIGNvbnN0IGVtaXRDaGFuZ2UgPSAoKTogdm9pZCA9PiB7XG4gICAgc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgIGJ1cy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGVTdGFydCA9ICgpOiB2b2lkID0+IHtcbiAgICB2b2lkIGRpdmFuQXVkaW8uaW5pdEFuZFVubG9jaygpLnRoZW4oKCkgPT4ge1xuICAgICAgZGl2YW5BdWRpby5wbGF5KCdjaGltZScpO1xuICAgIH0pO1xuICAgIHN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBzdGF0ZS5zZWxlY3RlZFByb3ZpbmNlSWQgPSBudWxsO1xuICAgIGVtaXRDaGFuZ2UoKTtcbiAgICBidXMuZW1pdCgndG9hc3QnLCAnVGhlIERpdmFuIGNvbnZlbmVzLiBUYXAgYW55IHByb3ZpbmNpYWwgc2VhbCB0byBpbnNwZWN0IGFuZCBpc3N1ZSBkZWNyZWVzLicpO1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZVJlc3RhcnQgPSAoKTogdm9pZCA9PiB7XG4gICAgZGl2YW5BdWRpby5wbGF5KCdzZWFsJyk7XG4gICAgc3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgICBzdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgZW1pdENoYW5nZSgpO1xuICAgIGJ1cy5lbWl0KCd0b2FzdCcsICdBIG5ldyByZWlnbiBiZWdpbnMgaW4gMTU0MCBDRS4nKTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGVTZWxlY3RQcm92aW5jZSA9IChpZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQgPT4ge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBzdGF0ZS5hY3RpdmVFdmVudCkgcmV0dXJuO1xuICAgIHN0YXRlLnNlbGVjdGVkUHJvdmluY2VJZCA9IGlkO1xuICAgIGlmIChpZCkge1xuICAgICAgZGl2YW5BdWRpby5wbGF5KCdzY3JvbGwnKTtcbiAgICAgIGJ1cy5lbWl0KCdwcm92aW5jZVB1bHNlJywgeyBwcm92aW5jZUlkOiBpZCwgY29sb3I6IDB4ZDRhZjM3IH0pO1xuICAgIH1cbiAgICBlbWl0Q2hhbmdlKCk7XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlU2V0VGF4RmFybSA9IChwcm92aW5jZUlkOiBzdHJpbmcsIGxldmVsOiBUYXhGYXJtTGV2ZWwpOiB2b2lkID0+IHtcbiAgICBjb25zdCByZXMgPSBzZXRUYXhGYXJtKHN0YXRlLCBwcm92aW5jZUlkLCBsZXZlbCk7XG4gICAgaWYgKHJlcy5vaykge1xuICAgICAgZGl2YW5BdWRpby5wbGF5KCdjb2luJyk7XG4gICAgICBidXMuZW1pdCgncHJvdmluY2VQdWxzZScsIHsgcHJvdmluY2VJZCwgY29sb3I6IDB4ZTZjMTVhIH0pO1xuICAgICAgYnVzLmVtaXQoJ3RvYXN0JywgcmVzLm1lc3NhZ2UpO1xuICAgICAgZW1pdENoYW5nZSgpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBoYW5kbGVTZXRDaGFydGVyID0gKHByb3ZpbmNlSWQ6IHN0cmluZywgY2hhcnRlcjogQ2hhcnRlclR5cGUpOiB2b2lkID0+IHtcbiAgICBjb25zdCByZXMgPSBzZXRDaGFydGVyKHN0YXRlLCBwcm92aW5jZUlkLCBjaGFydGVyKTtcbiAgICBpZiAocmVzLm9rKSB7XG4gICAgICBkaXZhbkF1ZGlvLnBsYXkoJ3NlYWwnKTtcbiAgICAgIGJ1cy5lbWl0KCdwcm92aW5jZVB1bHNlJywge1xuICAgICAgICBwcm92aW5jZUlkLFxuICAgICAgICBjb2xvcjogY2hhcnRlciA9PT0gJ3RvbGVyYW50JyA/IDB4M2ViNDg5IDogMHg5ZTJhMmIsXG4gICAgICB9KTtcbiAgICAgIGJ1cy5lbWl0KCd0b2FzdCcsIHJlcy5tZXNzYWdlKTtcbiAgICAgIGVtaXRDaGFuZ2UoKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlTW9kZXJuaXplUG9ydCA9IChwcm92aW5jZUlkOiBzdHJpbmcpOiB2b2lkID0+IHtcbiAgICBjb25zdCByZXMgPSBtb2Rlcm5pemVQb3J0KHN0YXRlLCBwcm92aW5jZUlkKTtcbiAgICBpZiAocmVzLm9rKSB7XG4gICAgICBkaXZhbkF1ZGlvLnBsYXkoJ2NoaW1lJyk7XG4gICAgICBidXMuZW1pdCgncHJvdmluY2VQdWxzZScsIHsgcHJvdmluY2VJZCwgY29sb3I6IDB4NjBjNWYxIH0pO1xuICAgICAgYnVzLmVtaXQoJ3RvYXN0JywgcmVzLm1lc3NhZ2UpO1xuICAgICAgZW1pdENoYW5nZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBidXMuZW1pdCgndG9hc3QnLCByZXMubWVzc2FnZSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGhhbmRsZU1vZGVybml6ZUFydGlsbGVyeSA9IChwcm92aW5jZUlkOiBzdHJpbmcpOiB2b2lkID0+IHtcbiAgICBjb25zdCByZXMgPSBtb2Rlcm5pemVBcnRpbGxlcnkoc3RhdGUsIHByb3ZpbmNlSWQpO1xuICAgIGlmIChyZXMub2spIHtcbiAgICAgIGRpdmFuQXVkaW8ucGxheSgnY2Fubm9uJyk7XG4gICAgICBidXMuZW1pdCgncHJvdmluY2VQdWxzZScsIHsgcHJvdmluY2VJZCwgY29sb3I6IDB4ZDRhZjM3IH0pO1xuICAgICAgYnVzLmVtaXQoJ3RvYXN0JywgcmVzLm1lc3NhZ2UpO1xuICAgICAgZW1pdENoYW5nZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBidXMuZW1pdCgndG9hc3QnLCByZXMubWVzc2FnZSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGhhbmRsZURlcGxveUludHJpZ3VlID0gKHByb3ZpbmNlSWQ6IHN0cmluZyk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IHJlcyA9IGRlcGxveUNvdmVydEludHJpZ3VlKHN0YXRlLCBwcm92aW5jZUlkKTtcbiAgICBpZiAocmVzLm9rKSB7XG4gICAgICBkaXZhbkF1ZGlvLnBsYXkoJ3Njcm9sbCcpO1xuICAgICAgYnVzLmVtaXQoJ3Byb3ZpbmNlUHVsc2UnLCB7IHByb3ZpbmNlSWQsIGNvbG9yOiAweDliNzJmMiB9KTtcbiAgICAgIGJ1cy5lbWl0KCd0b2FzdCcsIHJlcy5tZXNzYWdlKTtcbiAgICAgIGVtaXRDaGFuZ2UoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYnVzLmVtaXQoJ3RvYXN0JywgcmVzLm1lc3NhZ2UpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBoYW5kbGVSZXNvbHZlVXByaXNpbmcgPSAocHJvdmluY2VJZDogc3RyaW5nLCBhY3Rpb246IFVwcmlzaW5nQWN0aW9uKTogdm9pZCA9PiB7XG4gICAgY29uc3QgcmVzID0gcmVzb2x2ZVVwcmlzaW5nKHN0YXRlLCBwcm92aW5jZUlkLCBhY3Rpb24pO1xuICAgIGlmIChyZXMub2spIHtcbiAgICAgIGRpdmFuQXVkaW8ucGxheShyZXMuc2Z4KTtcbiAgICAgIGJ1cy5lbWl0KCdwcm92aW5jZVB1bHNlJywge1xuICAgICAgICBwcm92aW5jZUlkLFxuICAgICAgICBjb2xvcjogYWN0aW9uID09PSAnYXJ0aWxsZXJ5JyA/IDB4ZDkzYjNiIDogMHgzZWI0ODksXG4gICAgICB9KTtcbiAgICAgIGJ1cy5lbWl0KCd0b2FzdCcsIHJlcy5tZXNzYWdlKTtcbiAgICAgIGVtaXRDaGFuZ2UoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYnVzLmVtaXQoJ3RvYXN0JywgcmVzLm1lc3NhZ2UpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBoYW5kbGVFbmRUdXJuID0gKCk6IHZvaWQgPT4ge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBzdGF0ZS5hY3RpdmVFdmVudCkgcmV0dXJuO1xuICAgIGNvbnN0IHN1bW1hcnkgPSBhZHZhbmNlVHVybihzdGF0ZSk7XG4gICAgY29uc3QgaGFzQ3Jpc2lzID0gc3RhdGUucHJvdmluY2VzLnNvbWUoKHApID0+IHAudXByaXNpbmcgfHwgcC5mb3JlaWduTWVkZGxpbmcpO1xuXG4gICAgaWYgKHN0YXRlLnZpY3RvcnkpIHtcbiAgICAgIGRpdmFuQXVkaW8ucGxheShzdGF0ZS52aWN0b3J5LndvbiA/ICdjaGltZScgOiAnYWxlcnQnKTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLmFjdGl2ZUV2ZW50KSB7XG4gICAgICBkaXZhbkF1ZGlvLnBsYXkoJ3Njcm9sbCcpO1xuICAgIH0gZWxzZSBpZiAoaGFzQ3Jpc2lzKSB7XG4gICAgICBkaXZhbkF1ZGlvLnBsYXkoJ2FsZXJ0Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGRpdmFuQXVkaW8ucGxheSgnc2VhbCcpO1xuICAgIH1cblxuICAgIHN0YXRlLnNlbGVjdGVkUHJvdmluY2VJZCA9IG51bGw7XG4gICAgZW1pdENoYW5nZSgpO1xuICAgIGlmIChzdW1tYXJ5LmhlYWRsaW5lcy5sZW5ndGggPiAwICYmICFzdGF0ZS52aWN0b3J5KSB7XG4gICAgICBidXMuZW1pdCgndG9hc3QnLCBzdW1tYXJ5LmhlYWRsaW5lc1swXSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGhhbmRsZUNob29zZUV2ZW50ID0gKGNob2ljZUlkOiBzdHJpbmcpOiB2b2lkID0+IHtcbiAgICBpZiAoIXN0YXRlLmFjdGl2ZUV2ZW50KSByZXR1cm47XG4gICAgY29uc3QgY2hvaWNlID0gc3RhdGUuYWN0aXZlRXZlbnQuY2hvaWNlcy5maW5kKChjKSA9PiBjLmlkID09PSBjaG9pY2VJZCk7XG4gICAgaWYgKCFjaG9pY2UpIHJldHVybjtcbiAgICBjb25zdCBvdXRjb21lID0gY2hvaWNlLmFwcGx5KHN0YXRlKTtcbiAgICBzdGF0ZS5hY3RpdmVFdmVudCA9IG51bGw7XG4gICAgZGl2YW5BdWRpby5wbGF5KCdzZWFsJyk7XG4gICAgZW1pdENoYW5nZSgpO1xuICAgIGJ1cy5lbWl0KCd0b2FzdCcsIG91dGNvbWUpO1xuICB9O1xuXG4gIGJ1cy5vbignc2VsZWN0UHJvdmluY2UnLCAoaWQ6IHN0cmluZyB8IG51bGwpID0+IGhhbmRsZVNlbGVjdFByb3ZpbmNlKGlkKSk7XG5cbiAgY29uc3QgdWkgPSBuZXcgRGl2YW5VSShidXMsIGdldFN0YXRlLCB7XG4gICAgb25TdGFydDogaGFuZGxlU3RhcnQsXG4gICAgb25SZXN0YXJ0OiBoYW5kbGVSZXN0YXJ0LFxuICAgIG9uU2VsZWN0UHJvdmluY2U6IGhhbmRsZVNlbGVjdFByb3ZpbmNlLFxuICAgIG9uU2V0VGF4RmFybTogaGFuZGxlU2V0VGF4RmFybSxcbiAgICBvblNldENoYXJ0ZXI6IGhhbmRsZVNldENoYXJ0ZXIsXG4gICAgb25Nb2Rlcm5pemVQb3J0OiBoYW5kbGVNb2Rlcm5pemVQb3J0LFxuICAgIG9uTW9kZXJuaXplQXJ0aWxsZXJ5OiBoYW5kbGVNb2Rlcm5pemVBcnRpbGxlcnksXG4gICAgb25EZXBsb3lJbnRyaWd1ZTogaGFuZGxlRGVwbG95SW50cmlndWUsXG4gICAgb25SZXNvbHZlVXByaXNpbmc6IGhhbmRsZVJlc29sdmVVcHJpc2luZyxcbiAgICBvbkVuZFR1cm46IGhhbmRsZUVuZFR1cm4sXG4gICAgb25DaG9vc2VFdmVudDogaGFuZGxlQ2hvb3NlRXZlbnQsXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiBkaXZhbkF1ZGlvLnRvZ2dsZU11dGUoKSxcbiAgfSk7XG4gIHVpLnVwZGF0ZU11dGVCdXR0b24oZGl2YW5BdWRpby5pc011dGVkKCkpO1xuXG4gIGNvbnN0IGNvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNvbnRhaW5lcicpITtcbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxMTI2NDcnLFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgc2NlbmU6IFtNYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIFBhc3MgYnVzICYgc3RhdGUgZ2V0dGVyIHdoZW4gc3RhcnRpbmcgTWFwU2NlbmVcbiAgcGhhc2VyR2FtZS5zY2VuZS5zdGFydCgnTWFwU2NlbmUnLCB7IGJ1cywgZ2V0U3RhdGUgfSk7XG5cbiAgLy8gV2ViR0wgY29udGV4dCBsb3NzIGd1YXJkXG4gIHBoYXNlckdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIGNvbnN0IGhhbmRsZSA9IHtcbiAgICBzdGF0ZToge1xuICAgICAgc2NyZWVuOiBzdGF0ZS5zY3JlZW4sXG4gICAgICBzY29yZTogc3RhdGUuc2NvcmUsXG4gICAgICBsaXZlczogc3RhdGUuc3RhYmlsaXR5LFxuICAgICAgdHVybjogc3RhdGUudHVybixcbiAgICAgIHRyZWFzdXJ5OiBzdGF0ZS50cmVhc3VyeSxcbiAgICAgIHN0YWJpbGl0eTogc3RhdGUuc3RhYmlsaXR5LFxuICAgICAgYXJ0aWxsZXJ5U3RyZW5ndGg6IHN0YXRlLmFydGlsbGVyeVN0cmVuZ3RoLFxuICAgICAgc2VsZWN0ZWRQcm92aW5jZUlkOiBzdGF0ZS5zZWxlY3RlZFByb3ZpbmNlSWQsXG4gICAgICBhY3RpdmVFdmVudElkOiBzdGF0ZS5hY3RpdmVFdmVudD8uaWQgPz8gbnVsbCxcbiAgICAgIHBsYXllcjogeyB4OiAwLjUsIHk6IDAuNSB9LFxuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgICAgY29uc3Qgc2NlbmUgPSBwaGFzZXJHYW1lLnNjZW5lLmdldFNjZW5lKCdNYXBTY2VuZScpIGFzIE1hcFNjZW5lIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKCFzY2VuZSkgcmV0dXJuO1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgICAgc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgIH0sXG4gICAgcGF1c2UoKTogdm9pZCB7XG4gICAgICBzdGF0ZS5wYXVzZWQgPSB0cnVlO1xuICAgICAgZW1pdENoYW5nZSgpO1xuICAgIH0sXG4gICAgcmVzdW1lKCk6IHZvaWQge1xuICAgICAgc3RhdGUucGF1c2VkID0gZmFsc2U7XG4gICAgICBlbWl0Q2hhbmdlKCk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgICBoYW5kbGVTdGFydCgpO1xuICAgIH0sXG4gICAgcmVzdGFydCgpOiB2b2lkIHtcbiAgICAgIGhhbmRsZVJlc3RhcnQoKTtcbiAgICB9LFxuICAgIHNlbGVjdFByb3ZpbmNlKGlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgICBoYW5kbGVTZWxlY3RQcm92aW5jZShpZCk7XG4gICAgfSxcbiAgICBlbmRUdXJuKCk6IHZvaWQge1xuICAgICAgaGFuZGxlRW5kVHVybigpO1xuICAgIH0sXG4gIH07XG5cbiAgZnVuY3Rpb24gc3luY1dpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgICBoYW5kbGUuc3RhdGUuc2NyZWVuID0gc3RhdGUuc2NyZWVuO1xuICAgIGhhbmRsZS5zdGF0ZS5zY29yZSA9IHN0YXRlLnNjb3JlO1xuICAgIGhhbmRsZS5zdGF0ZS5saXZlcyA9IHN0YXRlLnN0YWJpbGl0eTtcbiAgICBoYW5kbGUuc3RhdGUudHVybiA9IHN0YXRlLnR1cm47XG4gICAgaGFuZGxlLnN0YXRlLnRyZWFzdXJ5ID0gc3RhdGUudHJlYXN1cnk7XG4gICAgaGFuZGxlLnN0YXRlLnN0YWJpbGl0eSA9IHN0YXRlLnN0YWJpbGl0eTtcbiAgICBoYW5kbGUuc3RhdGUuYXJ0aWxsZXJ5U3RyZW5ndGggPSBzdGF0ZS5hcnRpbGxlcnlTdHJlbmd0aDtcbiAgICBoYW5kbGUuc3RhdGUuc2VsZWN0ZWRQcm92aW5jZUlkID0gc3RhdGUuc2VsZWN0ZWRQcm92aW5jZUlkO1xuICAgIGhhbmRsZS5zdGF0ZS5hY3RpdmVFdmVudElkID0gc3RhdGUuYWN0aXZlRXZlbnQ/LmlkID8/IG51bGw7XG4gIH1cblxuICB3aW5kb3cuZ2FtZSA9IGhhbmRsZTtcbiAgc3luY1dpbmRvd0hhbmRsZSgpO1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9ICdzZWFsJyB8ICdjb2luJyB8ICdjYW5ub24nIHwgJ3Njcm9sbCcgfCAnYWxlcnQnIHwgJ2NoaW1lJztcblxuY2xhc3MgRGl2YW5BdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzYsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2dyYW5kX3Zpemllcl9kaXZhbl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdEFuZFVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vZGl2YW5fYmdtLm1wMycsXG4gICAgICAgIHNlYWw6ICdhc3NldHMvYXVkaW8vc2Z4X3NlYWwud2F2JyxcbiAgICAgICAgY29pbjogJ2Fzc2V0cy9hdWRpby9zZnhfY29pbi53YXYnLFxuICAgICAgICBjYW5ub246ICdhc3NldHMvYXVkaW8vc2Z4X2Nhbm5vbi53YXYnLFxuICAgICAgICBzY3JvbGw6ICdhc3NldHMvYXVkaW8vc2Z4X3Njcm9sbC53YXYnLFxuICAgICAgICBhbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnQud2F2JyxcbiAgICAgICAgY2hpbWU6ICdhc3NldHMvYXVkaW8vc2Z4X2NoaW1lLndhdicsXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwgeyBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBkaXZhbkF1ZGlvID0gbmV3IERpdmFuQXVkaW8oKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgVFJBREVfUk9VVEVTIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB0eXBlIHsgRW1waXJlR2FtZVN0YXRlLCBQcm92aW5jZVN0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmludGVyZmFjZSBTZWFsTm9kZSB7XG4gIGlkOiBzdHJpbmc7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgaGFsbzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBzZWFsU3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJpbmdHZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcG9ydEJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGNhbm5vbkJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHVwcmlzaW5nQmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaW50cmlndWVCYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBuYW1lUGxhdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbmFtZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdWJUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYmFzZVNjYWxlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBSb3V0ZVRyYXZlbGVyIHtcbiAgZnJvbUlkOiBzdHJpbmc7XG4gIHRvSWQ6IHN0cmluZztcbiAga2luZDogJ292ZXJsYW5kJyB8ICdtYXJpdGltZSc7XG4gIGN1cnZlT2Zmc2V0OiBudW1iZXI7XG4gIHQ6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBidXMhOiBFdmVudEVtaXR0ZXI7XG4gIHByaXZhdGUgZ2V0U3RhdGUhOiAoKSA9PiBFbXBpcmVHYW1lU3RhdGU7XG5cbiAgcHJpdmF0ZSBtYXBJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB2aWduZXR0ZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByb3V0ZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmeEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzZWFsTm9kZXMgPSBuZXcgTWFwPHN0cmluZywgU2VhbE5vZGU+KCk7XG4gIHByaXZhdGUgdHJhdmVsZXJzOiBSb3V0ZVRyYXZlbGVyW10gPSBbXTtcbiAgcHJpdmF0ZSByaXBwbGVzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyOyByYWRpdXM6IG51bWJlcjsgbWF4UmFkaXVzOiBudW1iZXI7IGNvbG9yOiBudW1iZXI7IGFscGhhOiBudW1iZXIgfT4gPSBbXTtcblxuICBwcml2YXRlIG1hcFJlY3QgPSB7IHg6IDAsIHk6IDAsIHc6IDEyODAsIGg6IDcyMCB9O1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG4gIHByaXZhdGUgc3RhdGVIYW5kbGVyPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBwdWxzZUhhbmRsZXI/OiAocGF5bG9hZDogeyBwcm92aW5jZUlkOiBzdHJpbmc7IGNvbG9yOiBudW1iZXIgfSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIGluaXQoZGF0YTogeyBidXM6IEV2ZW50RW1pdHRlcjsgZ2V0U3RhdGU6ICgpID0+IEVtcGlyZUdhbWVTdGF0ZSB9KTogdm9pZCB7XG4gICAgdGhpcy5idXMgPSBkYXRhLmJ1cztcbiAgICB0aGlzLmdldFN0YXRlID0gZGF0YS5nZXRTdGF0ZTtcbiAgICB0aGlzLnNlYWxOb2Rlcy5jbGVhcigpO1xuICAgIHRoaXMudHJhdmVsZXJzID0gW107XG4gICAgdGhpcy5yaXBwbGVzID0gW107XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdlbXBpcmVfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9lbXBpcmVfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2VhbF9tZWRhbGxpb24nLCAnYXNzZXRzL3Nwcml0ZXMvc2VhbF9tZWRhbGxpb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpY29uX2Nhbm5vbicsICdhc3NldHMvc3ByaXRlcy9pY29uX2Nhbm5vbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ljb25fcG9ydCcsICdhc3NldHMvc3ByaXRlcy9pY29uX3BvcnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpY29uX3VwcmlzaW5nJywgJ2Fzc2V0cy9zcHJpdGVzL2ljb25fdXByaXNpbmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpY29uX2ludHJpZ3VlJywgJ2Fzc2V0cy9zcHJpdGVzL2ljb25faW50cmlndWUucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjMTEyNjQ3Jyk7XG5cbiAgICAvLyBCYWNrZ3JvdW5kIG1hcCBpbWFnZVxuICAgIHRoaXMubWFwSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZW1waXJlX21hcCcpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgd2FybSBjYXJ0b2dyYXBoeSB2aWduZXR0ZSAmIGZyYW1lXG4gICAgdGhpcy52aWduZXR0ZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG5cbiAgICAvLyBUcmFkZSByb3V0ZXMgbGF5ZXJcbiAgICB0aGlzLnJvdXRlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcblxuICAgIC8vIFJpcHBsZSAvIGFjdGlvbiBGWCBsYXllclxuICAgIHRoaXMuZnhHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE4KTtcblxuICAgIC8vIEluaXRpYWxpemUgdHJhdmVsZXJzIGFsb25nIGVhY2ggdHJhZGUgcm91dGVcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IFRSQURFX1JPVVRFUy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgciA9IFRSQURFX1JPVVRFU1tpXTtcbiAgICAgIHRoaXMudHJhdmVsZXJzLnB1c2goe1xuICAgICAgICBmcm9tSWQ6IHIuZnJvbSxcbiAgICAgICAgdG9JZDogci50byxcbiAgICAgICAga2luZDogci5raW5kLFxuICAgICAgICBjdXJ2ZU9mZnNldDogci5jdXJ2ZU9mZnNldCxcbiAgICAgICAgdDogKGkgKiAwLjE3KSAlIDEsXG4gICAgICAgIHNwZWVkOiByLmtpbmQgPT09ICdtYXJpdGltZScgPyAwLjA4NSA6IDAuMDY1LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gQnVpbGQgaW50ZXJhY3RpdmUgcHJvdmluY2lhbCBzZWFsc1xuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5nZXRTdGF0ZSgpO1xuICAgIGZvciAoY29uc3QgcCBvZiBzdGF0ZS5wcm92aW5jZXMpIHtcbiAgICAgIHRoaXMuY3JlYXRlU2VhbE5vZGUocCk7XG4gICAgfVxuXG4gICAgLy8gQ2xpY2sgZW1wdHkgbWFwIHRvIGRlc2VsZWN0IHByb3ZpbmNlXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAoX3BvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyLCBjdXJyZW50bHlPdmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuR2FtZU9iamVjdFtdKSA9PiB7XG4gICAgICBpZiAoY3VycmVudGx5T3Zlci5sZW5ndGggPT09IDApIHtcbiAgICAgICAgY29uc3Qgc3QgPSB0aGlzLmdldFN0YXRlKCk7XG4gICAgICAgIGlmIChzdC5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiBzdC5zZWxlY3RlZFByb3ZpbmNlSWQgJiYgIXN0LmFjdGl2ZUV2ZW50KSB7XG4gICAgICAgICAgdGhpcy5idXMuZW1pdCgnc2VsZWN0UHJvdmluY2UnLCBudWxsKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gTGF5b3V0ICYgc3RhdGUgc3luY1xuICAgIHRoaXMubGF5b3V0U2NlbmUodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMuc3luY1Byb3ZpbmNlcygpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgICAgdGhpcy5zeW5jUHJvdmluY2VzKCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5zdGF0ZUhhbmRsZXIgPSAoKSA9PiB7XG4gICAgICB0aGlzLnN5bmNQcm92aW5jZXMoKTtcbiAgICB9O1xuICAgIHRoaXMuYnVzLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlSGFuZGxlcik7XG5cbiAgICB0aGlzLnB1bHNlSGFuZGxlciA9ICh7IHByb3ZpbmNlSWQsIGNvbG9yIH0pID0+IHtcbiAgICAgIGNvbnN0IG5vZGUgPSB0aGlzLnNlYWxOb2Rlcy5nZXQocHJvdmluY2VJZCk7XG4gICAgICBpZiAoIW5vZGUpIHJldHVybjtcbiAgICAgIHRoaXMucmlwcGxlcy5wdXNoKHtcbiAgICAgICAgeDogbm9kZS5jb250YWluZXIueCxcbiAgICAgICAgeTogbm9kZS5jb250YWluZXIueSxcbiAgICAgICAgcmFkaXVzOiAyMCxcbiAgICAgICAgbWF4UmFkaXVzOiA5NixcbiAgICAgICAgY29sb3IsXG4gICAgICAgIGFscGhhOiAwLjkyLFxuICAgICAgfSk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBub2RlLnNlYWxTcHJpdGUsXG4gICAgICAgIHNjYWxlWDogbm9kZS5iYXNlU2NhbGUgKiAxLjI0LFxuICAgICAgICBzY2FsZVk6IG5vZGUuYmFzZVNjYWxlICogMS4yNCxcbiAgICAgICAgZHVyYXRpb246IDEyMCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICB9KTtcbiAgICB9O1xuICAgIHRoaXMuYnVzLm9uKCdwcm92aW5jZVB1bHNlJywgdGhpcy5wdWxzZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIGlmICh0aGlzLnN0YXRlSGFuZGxlcikgdGhpcy5idXMub2ZmKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlSGFuZGxlcik7XG4gICAgICBpZiAodGhpcy5wdWxzZUhhbmRsZXIpIHRoaXMuYnVzLm9mZigncHJvdmluY2VQdWxzZScsIHRoaXMucHVsc2VIYW5kbGVyKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnVzLmVtaXQoJ3NjZW5lUmVhZHknKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlU2VhbE5vZGUocDogUHJvdmluY2VTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxMCk7XG5cbiAgICBjb25zdCBoYWxvID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCByaW5nR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcblxuICAgIGNvbnN0IHNlYWxTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnc2VhbF9tZWRhbGxpb24nKS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIHNlYWxTcHJpdGUuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgY29uc3QgcG9ydEJhZGdlID0gdGhpcy5hZGQuaW1hZ2UoLTMwLCAtMjQsICdpY29uX3BvcnQnKS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIGNvbnN0IGNhbm5vbkJhZGdlID0gdGhpcy5hZGQuaW1hZ2UoMzAsIC0yNCwgJ2ljb25fY2Fubm9uJykuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICBjb25zdCB1cHJpc2luZ0JhZGdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTM4LCAnaWNvbl91cHJpc2luZycpLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgY29uc3QgaW50cmlndWVCYWRnZSA9IHRoaXMuYWRkLmltYWdlKDM0LCAxNiwgJ2ljb25faW50cmlndWUnKS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3QgbmFtZVBsYXRlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCBuYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAzNSwgcC5uYW1lLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwZWN0cmFsXCIsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI0Y0RUNEOCcsXG4gICAgICAgIHN0cm9rZTogJyMwRjIyNDAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICBjb25zdCBzdWJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDUyLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnXCJTcGVjdHJhbFwiLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNFQkQzOEUnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29udGFpbmVyLmFkZChbXG4gICAgICBoYWxvLFxuICAgICAgcmluZ0dmeCxcbiAgICAgIHNlYWxTcHJpdGUsXG4gICAgICBwb3J0QmFkZ2UsXG4gICAgICBjYW5ub25CYWRnZSxcbiAgICAgIHVwcmlzaW5nQmFkZ2UsXG4gICAgICBpbnRyaWd1ZUJhZGdlLFxuICAgICAgbmFtZVBsYXRlLFxuICAgICAgbmFtZVRleHQsXG4gICAgICBzdWJUZXh0LFxuICAgIF0pO1xuXG4gICAgY29uc3Qgbm9kZTogU2VhbE5vZGUgPSB7XG4gICAgICBpZDogcC5pZCxcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIGhhbG8sXG4gICAgICBzZWFsU3ByaXRlLFxuICAgICAgcmluZ0dmeCxcbiAgICAgIHBvcnRCYWRnZSxcbiAgICAgIGNhbm5vbkJhZGdlLFxuICAgICAgdXByaXNpbmdCYWRnZSxcbiAgICAgIGludHJpZ3VlQmFkZ2UsXG4gICAgICBuYW1lUGxhdGUsXG4gICAgICBuYW1lVGV4dCxcbiAgICAgIHN1YlRleHQsXG4gICAgICBiYXNlU2NhbGU6IDAuMjQsXG4gICAgfTtcblxuICAgIHNlYWxTcHJpdGUub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuZ2V0U3RhdGUoKS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogc2VhbFNwcml0ZSxcbiAgICAgICAgc2NhbGVYOiBub2RlLmJhc2VTY2FsZSAqIDEuMTIsXG4gICAgICAgIHNjYWxlWTogbm9kZS5iYXNlU2NhbGUgKiAxLjEyLFxuICAgICAgICBkdXJhdGlvbjogMTEwLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgc2VhbFNwcml0ZS5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNlYWxTcHJpdGUsXG4gICAgICAgIHNjYWxlWDogbm9kZS5iYXNlU2NhbGUsXG4gICAgICAgIHNjYWxlWTogbm9kZS5iYXNlU2NhbGUsXG4gICAgICAgIGR1cmF0aW9uOiAxMzAsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBzZWFsU3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGNvbnN0IHN0ID0gdGhpcy5nZXRTdGF0ZSgpO1xuICAgICAgaWYgKHN0LnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHN0LmFjdGl2ZUV2ZW50KSByZXR1cm47XG4gICAgICB0aGlzLmJ1cy5lbWl0KCdzZWxlY3RQcm92aW5jZScsIHAuaWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zZWFsTm9kZXMuc2V0KHAuaWQsIG5vZGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5tYXBJbWFnZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgdG9wU2FmZSA9IHdpZHRoIDwgNzIwID8gNTggOiA3NDtcbiAgICBjb25zdCBib3R0b21TYWZlID0gd2lkdGggPCA3MjAgPyA1NCA6IDY0O1xuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDMyMCwgd2lkdGgpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDI0MCwgaGVpZ2h0IC0gdG9wU2FmZSAtIGJvdHRvbVNhZmUpO1xuXG4gICAgLy8gQ292ZXIgdmlld3BvcnQgd2l0aCAyOjEgbWFwIHdoaWxlIGtlZXBpbmcgYWxsIDYgcHJvdmluY2VzIHdlbGwgaW5zaWRlIHNhZmUgYm91bmRzXG4gICAgY29uc3QgaW1nQXNwZWN0ID0gMjA0OCAvIDEwMjQ7XG4gICAgbGV0IGRyYXdXID0gYXZhaWxXO1xuICAgIGxldCBkcmF3SCA9IGRyYXdXIC8gaW1nQXNwZWN0O1xuICAgIGlmIChkcmF3SCA8IGhlaWdodCkge1xuICAgICAgZHJhd0ggPSBoZWlnaHQ7XG4gICAgICBkcmF3VyA9IGRyYXdIICogaW1nQXNwZWN0O1xuICAgIH1cblxuICAgIC8vIEVuc3VyZSBob3Jpem9udGFsIHNwYW4gb2YgcHJvdmluY2VzICgwLjIxLi4wLjg2KSBmaXRzIHdpdGhpbiB2aXNpYmxlIHdpZHRoIHdpdGggbWFyZ2luXG4gICAgY29uc3QgbWF4TWFwV0ZvclBpbnMgPSAoYXZhaWxXIC0gOTApIC8gMC43MjtcbiAgICBpZiAoZHJhd1cgPiBtYXhNYXBXRm9yUGlucyAmJiB3aWR0aCA8IDk2MCkge1xuICAgICAgZHJhd1cgPSBNYXRoLm1heChhdmFpbFcsIG1heE1hcFdGb3JQaW5zKTtcbiAgICAgIGRyYXdIID0gZHJhd1cgLyBpbWdBc3BlY3Q7XG4gICAgfVxuXG4gICAgY29uc3QgY3ggPSB3aWR0aCAqIDAuNTtcbiAgICBjb25zdCBjeSA9IHRvcFNhZmUgKyBhdmFpbEggKiAwLjU7XG5cbiAgICB0aGlzLm1hcEltYWdlLnNldFBvc2l0aW9uKGN4LCBjeSk7XG4gICAgdGhpcy5tYXBJbWFnZS5zZXREaXNwbGF5U2l6ZShkcmF3VywgZHJhd0gpO1xuXG4gICAgdGhpcy5tYXBSZWN0ID0ge1xuICAgICAgeDogY3ggLSBkcmF3VyAqIDAuNSxcbiAgICAgIHk6IGN5IC0gZHJhd0ggKiAwLjUsXG4gICAgICB3OiBkcmF3VyxcbiAgICAgIGg6IGRyYXdILFxuICAgIH07XG5cbiAgICAvLyBTdWJ0bGUgZGFyayBjb2JhbHQgYm9yZGVyIHZpZ25ldHRlXG4gICAgdGhpcy52aWduZXR0ZUdmeC5jbGVhcigpO1xuICAgIHRoaXMudmlnbmV0dGVHZngubGluZVN0eWxlKDQsIDB4ZDRhZjM3LCAwLjQ1KTtcbiAgICB0aGlzLnZpZ25ldHRlR2Z4LnN0cm9rZVJlY3QoOCwgOCwgd2lkdGggLSAxNiwgaGVpZ2h0IC0gMTYpO1xuXG4gICAgY29uc3QgY29tcGFjdCA9IHdpZHRoIDwgODIwIHx8IGhlaWdodCA8IDUwMDtcbiAgICBjb25zdCBzZWFsU2NhbGUgPSBjb21wYWN0ID8gMC4xOCA6IDAuMjM7XG4gICAgY29uc3QgYmFkZ2VTY2FsZSA9IGNvbXBhY3QgPyAwLjExIDogMC4xMzU7XG5cbiAgICBjb25zdCBzdGF0ZSA9IHRoaXMuZ2V0U3RhdGUoKTtcbiAgICBmb3IgKGNvbnN0IHAgb2Ygc3RhdGUucHJvdmluY2VzKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5zZWFsTm9kZXMuZ2V0KHAuaWQpO1xuICAgICAgaWYgKCFub2RlKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgcHggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1hcFJlY3QueCArIHAubWFwWCAqIHRoaXMubWFwUmVjdC53LCA2NCwgd2lkdGggLSA2NCk7XG4gICAgICBjb25zdCBweSA9IFBoYXNlci5NYXRoLkNsYW1wKFxuICAgICAgICB0aGlzLm1hcFJlY3QueSArIHAubWFwWSAqIHRoaXMubWFwUmVjdC5oLFxuICAgICAgICB0b3BTYWZlICsgNDIsXG4gICAgICAgIGhlaWdodCAtIGJvdHRvbVNhZmUgLSA0NlxuICAgICAgKTtcblxuICAgICAgbm9kZS5jb250YWluZXIuc2V0UG9zaXRpb24ocHgsIHB5KTtcbiAgICAgIG5vZGUuYmFzZVNjYWxlID0gc2VhbFNjYWxlO1xuICAgICAgbm9kZS5zZWFsU3ByaXRlLnNldFNjYWxlKHNlYWxTY2FsZSk7XG4gICAgICBub2RlLnBvcnRCYWRnZS5zZXRTY2FsZShiYWRnZVNjYWxlKS5zZXRQb3NpdGlvbihjb21wYWN0ID8gLTIyIDogLTMwLCBjb21wYWN0ID8gLTE4IDogLTI0KTtcbiAgICAgIG5vZGUuY2Fubm9uQmFkZ2Uuc2V0U2NhbGUoYmFkZ2VTY2FsZSkuc2V0UG9zaXRpb24oY29tcGFjdCA/IDIyIDogMzAsIGNvbXBhY3QgPyAtMTggOiAtMjQpO1xuICAgICAgbm9kZS51cHJpc2luZ0JhZGdlLnNldFNjYWxlKGJhZGdlU2NhbGUgKiAxLjE4KS5zZXRQb3NpdGlvbigwLCBjb21wYWN0ID8gLTI4IDogLTM2KTtcbiAgICAgIG5vZGUuaW50cmlndWVCYWRnZS5zZXRTY2FsZShiYWRnZVNjYWxlICogMS4wOCkuc2V0UG9zaXRpb24oY29tcGFjdCA/IDI2IDogMzQsIGNvbXBhY3QgPyAxMiA6IDE2KTtcblxuICAgICAgbm9kZS5uYW1lVGV4dC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzEzcHgnIDogJzE1cHgnKS5zZXRZKGNvbXBhY3QgPyAyOCA6IDM2KTtcbiAgICAgIG5vZGUuc3ViVGV4dC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzExcHgnIDogJzEycHgnKS5zZXRZKGNvbXBhY3QgPyA0MyA6IDUzKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNQcm92aW5jZXMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLmdldFN0YXRlKCk7XG4gICAgY29uc3QgY29tcGFjdCA9IHRoaXMuc2NhbGUud2lkdGggPCA4MjAgfHwgdGhpcy5zY2FsZS5oZWlnaHQgPCA1MDA7XG5cbiAgICBmb3IgKGNvbnN0IHAgb2Ygc3RhdGUucHJvdmluY2VzKSB7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5zZWFsTm9kZXMuZ2V0KHAuaWQpO1xuICAgICAgaWYgKCFub2RlKSBjb250aW51ZTtcblxuICAgICAgbm9kZS5wb3J0QmFkZ2Uuc2V0VmlzaWJsZShwLnBvcnRNb2Rlcm5pemVkKTtcbiAgICAgIG5vZGUuY2Fubm9uQmFkZ2Uuc2V0VmlzaWJsZShwLmFydGlsbGVyeUJhdHRlcnkpO1xuICAgICAgbm9kZS51cHJpc2luZ0JhZGdlLnNldFZpc2libGUocC51cHJpc2luZyk7XG4gICAgICBub2RlLmludHJpZ3VlQmFkZ2Uuc2V0VmlzaWJsZShwLmZvcmVpZ25NZWRkbGluZyk7XG5cbiAgICAgIGNvbnN0IGNoYXJ0ZXJTaG9ydCA9IHAuY2hhcnRlciA9PT0gJ3RvbGVyYW50JyA/ICdNaWxsZXQnIDogJ0RlY3JlZSc7XG4gICAgICBjb25zdCBzdGF0dXNTdWZmaXggPSBwLnVwcmlzaW5nXG4gICAgICAgID8gJ1JFQkVMTElPTidcbiAgICAgICAgOiBwLmJsb2NrYWRlVHVybnMgPiAwXG4gICAgICAgICAgPyBgQmxvY2thZGUgKCR7cC5ibG9ja2FkZVR1cm5zfXQpYFxuICAgICAgICAgIDogYCR7cC5sb3lhbHR5fSUgXHUwMEI3ICR7Y2hhcnRlclNob3J0fWA7XG5cbiAgICAgIG5vZGUuc3ViVGV4dC5zZXRUZXh0KHN0YXR1c1N1ZmZpeCk7XG4gICAgICBub2RlLnN1YlRleHQuc2V0Q29sb3IoXG4gICAgICAgIHAudXByaXNpbmcgPyAnI0ZGOEI4QicgOiBwLmxveWFsdHkgPCA0MCA/ICcjRjdDOTdFJyA6ICcjRUJEMzhFJ1xuICAgICAgKTtcblxuICAgICAgLy8gTmFtZXBsYXRlIGJhY2tkcm9wXG4gICAgICBjb25zdCBwbGF0ZVcgPSBNYXRoLm1heChub2RlLm5hbWVUZXh0LndpZHRoLCBub2RlLnN1YlRleHQud2lkdGgpICsgMjI7XG4gICAgICBjb25zdCBwbGF0ZUggPSBjb21wYWN0ID8gMzQgOiAzODtcbiAgICAgIGNvbnN0IHBsYXRlWSA9IGNvbXBhY3QgPyAxOSA6IDI2O1xuICAgICAgbm9kZS5uYW1lUGxhdGUuY2xlYXIoKTtcbiAgICAgIG5vZGUubmFtZVBsYXRlLmZpbGxTdHlsZShwLnVwcmlzaW5nID8gMHg1YzE0MTggOiAweDEyMjg0YywgMC45KTtcbiAgICAgIG5vZGUubmFtZVBsYXRlLmxpbmVTdHlsZShcbiAgICAgICAgc3RhdGUuc2VsZWN0ZWRQcm92aW5jZUlkID09PSBwLmlkID8gMiA6IDEuMixcbiAgICAgICAgc3RhdGUuc2VsZWN0ZWRQcm92aW5jZUlkID09PSBwLmlkID8gMHhmNmQ4NzggOiAweGQ0YWYzNyxcbiAgICAgICAgMC45NVxuICAgICAgKTtcbiAgICAgIG5vZGUubmFtZVBsYXRlLmZpbGxSb3VuZGVkUmVjdCgtcGxhdGVXIC8gMiwgcGxhdGVZLCBwbGF0ZVcsIHBsYXRlSCwgNyk7XG4gICAgICBub2RlLm5hbWVQbGF0ZS5zdHJva2VSb3VuZGVkUmVjdCgtcGxhdGVXIC8gMiwgcGxhdGVZLCBwbGF0ZVcsIHBsYXRlSCwgNyk7XG5cbiAgICAgIC8vIExveWFsdHkgY2lyY3VsYXIgZ2F1Z2UgYXJvdW5kIHNlYWxcbiAgICAgIGNvbnN0IHJpbmdSYWRpdXMgPSBjb21wYWN0ID8gMjUgOiAzMjtcbiAgICAgIGNvbnN0IGxveWFsdHlDb2xvciA9XG4gICAgICAgIHAudXByaXNpbmcgfHwgcC5sb3lhbHR5IDwgMjVcbiAgICAgICAgICA/IDB4ZDkzYjNiXG4gICAgICAgICAgOiBwLmxveWFsdHkgPCA1MFxuICAgICAgICAgICAgPyAweGU4YTgzOFxuICAgICAgICAgICAgOiAweDNlYjQ4OTtcblxuICAgICAgbm9kZS5yaW5nR2Z4LmNsZWFyKCk7XG4gICAgICBub2RlLnJpbmdHZngubGluZVN0eWxlKDQsIDB4MGUxZTM4LCAwLjc4KTtcbiAgICAgIG5vZGUucmluZ0dmeC5zdHJva2VDaXJjbGUoMCwgMCwgcmluZ1JhZGl1cyk7XG5cbiAgICAgIGNvbnN0IHN0YXJ0QW5nbGUgPSAtTWF0aC5QSSAvIDI7XG4gICAgICBjb25zdCBlbmRBbmdsZSA9IHN0YXJ0QW5nbGUgKyAoTWF0aC5QSSAqIDIgKiBNYXRoLm1heCg0LCBwLmxveWFsdHkpKSAvIDEwMDtcbiAgICAgIG5vZGUucmluZ0dmeC5saW5lU3R5bGUoNCwgbG95YWx0eUNvbG9yLCAwLjk2KTtcbiAgICAgIG5vZGUucmluZ0dmeC5iZWdpblBhdGgoKTtcbiAgICAgIG5vZGUucmluZ0dmeC5hcmMoMCwgMCwgcmluZ1JhZGl1cywgc3RhcnRBbmdsZSwgZW5kQW5nbGUsIGZhbHNlKTtcbiAgICAgIG5vZGUucmluZ0dmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkICs9IGR0U2Vjb25kcztcbiAgICBjb25zdCBzdGF0ZSA9IHRoaXMuZ2V0U3RhdGUoKTtcblxuICAgIC8vIERyYXcgdHJhZGUgcm91dGVzIGFuZCBtb3ZpbmcgdHJhdmVsZXJzXG4gICAgdGhpcy5yb3V0ZUdmeC5jbGVhcigpO1xuICAgIGNvbnN0IG92ZXJsYW5kQWxwaGEgPSBQaGFzZXIuTWF0aC5DbGFtcCgwLjY4IC0gc3RhdGUuYXRsYW50aWNTaGlmdFBjdCAqIDAuMDA3LCAwLjE2LCAwLjY4KTtcblxuICAgIGZvciAoY29uc3QgdHIgb2YgdGhpcy50cmF2ZWxlcnMpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnNlYWxOb2Rlcy5nZXQodHIuZnJvbUlkKTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLnNlYWxOb2Rlcy5nZXQodHIudG9JZCk7XG4gICAgICBpZiAoIWEgfHwgIWIpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBwQSA9IHN0YXRlLnByb3ZpbmNlcy5maW5kKChwKSA9PiBwLmlkID09PSB0ci5mcm9tSWQpO1xuICAgICAgY29uc3QgcEIgPSBzdGF0ZS5wcm92aW5jZXMuZmluZCgocCkgPT4gcC5pZCA9PT0gdHIudG9JZCk7XG4gICAgICBjb25zdCBib29zdGVkTWFyaXRpbWUgPVxuICAgICAgICB0ci5raW5kID09PSAnbWFyaXRpbWUnICYmIEJvb2xlYW4ocEE/LnBvcnRNb2Rlcm5pemVkIHx8IHBCPy5wb3J0TW9kZXJuaXplZCk7XG5cbiAgICAgIGNvbnN0IGF4ID0gYS5jb250YWluZXIueDtcbiAgICAgIGNvbnN0IGF5ID0gYS5jb250YWluZXIueTtcbiAgICAgIGNvbnN0IGJ4ID0gYi5jb250YWluZXIueDtcbiAgICAgIGNvbnN0IGJ5ID0gYi5jb250YWluZXIueTtcbiAgICAgIGNvbnN0IG14ID0gKGF4ICsgYngpICogMC41O1xuICAgICAgY29uc3QgbXkgPSAoYXkgKyBieSkgKiAwLjUgKyB0ci5jdXJ2ZU9mZnNldDtcblxuICAgICAgY29uc3QgbGluZUNvbG9yID0gdHIua2luZCA9PT0gJ21hcml0aW1lJyA/IChib29zdGVkTWFyaXRpbWUgPyAweGY2ZDg3OCA6IDB4N2JjMmU4KSA6IDB4ZDRhNDU1O1xuICAgICAgY29uc3QgbGluZUFscGhhID1cbiAgICAgICAgdHIua2luZCA9PT0gJ21hcml0aW1lJyA/IChib29zdGVkTWFyaXRpbWUgPyAwLjcyIDogMC4zNCkgOiBvdmVybGFuZEFscGhhO1xuXG4gICAgICAvLyBRdWFkcmF0aWMgY3VydmUgc2FtcGxlZCBpbnRvIGNyaXNwIHNlZ21lbnRzXG4gICAgICBjb25zdCBzZWdtZW50cyA9IDE4O1xuICAgICAgdGhpcy5yb3V0ZUdmeC5saW5lU3R5bGUoYm9vc3RlZE1hcml0aW1lID8gMi42IDogMS43LCBsaW5lQ29sb3IsIGxpbmVBbHBoYSk7XG4gICAgICBmb3IgKGxldCBzID0gMDsgcyA8IHNlZ21lbnRzOyBzKyspIHtcbiAgICAgICAgaWYgKHRyLmtpbmQgPT09ICdvdmVybGFuZCcgJiYgcyAlIDIgPT09IDEpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCB0MCA9IHMgLyBzZWdtZW50cztcbiAgICAgICAgY29uc3QgdDEgPSAocyArIDEpIC8gc2VnbWVudHM7XG4gICAgICAgIGNvbnN0IHgwID0gKDEgLSB0MCkgKiAoMSAtIHQwKSAqIGF4ICsgMiAqICgxIC0gdDApICogdDAgKiBteCArIHQwICogdDAgKiBieDtcbiAgICAgICAgY29uc3QgeTAgPSAoMSAtIHQwKSAqICgxIC0gdDApICogYXkgKyAyICogKDEgLSB0MCkgKiB0MCAqIG15ICsgdDAgKiB0MCAqIGJ5O1xuICAgICAgICBjb25zdCB4MSA9ICgxIC0gdDEpICogKDEgLSB0MSkgKiBheCArIDIgKiAoMSAtIHQxKSAqIHQxICogbXggKyB0MSAqIHQxICogYng7XG4gICAgICAgIGNvbnN0IHkxID0gKDEgLSB0MSkgKiAoMSAtIHQxKSAqIGF5ICsgMiAqICgxIC0gdDEpICogdDEgKiBteSArIHQxICogdDEgKiBieTtcbiAgICAgICAgdGhpcy5yb3V0ZUdmeC5saW5lQmV0d2Vlbih4MCwgeTAsIHgxLCB5MSk7XG4gICAgICB9XG5cbiAgICAgIC8vIEFkdmFuY2UgbW92aW5nIGNhcmF2YW4vZ2FsbGV5IGRvdFxuICAgICAgaWYgKCFzdGF0ZS5wYXVzZWQpIHtcbiAgICAgICAgY29uc3Qgc3BlZWRNdWx0ID0gYm9vc3RlZE1hcml0aW1lID8gMS40NSA6IDEuMDtcbiAgICAgICAgdHIudCA9ICh0ci50ICsgdHIuc3BlZWQgKiBzcGVlZE11bHQgKiBkdFNlY29uZHMpICUgMTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHQgPSB0ci50O1xuICAgICAgY29uc3QgdHggPSAoMSAtIHQpICogKDEgLSB0KSAqIGF4ICsgMiAqICgxIC0gdCkgKiB0ICogbXggKyB0ICogdCAqIGJ4O1xuICAgICAgY29uc3QgdHkgPSAoMSAtIHQpICogKDEgLSB0KSAqIGF5ICsgMiAqICgxIC0gdCkgKiB0ICogbXkgKyB0ICogdCAqIGJ5O1xuICAgICAgdGhpcy5yb3V0ZUdmeC5maWxsU3R5bGUoYm9vc3RlZE1hcml0aW1lID8gMHhmZmYwYjMgOiBsaW5lQ29sb3IsIE1hdGgubWluKDEsIGxpbmVBbHBoYSArIDAuMjgpKTtcbiAgICAgIHRoaXMucm91dGVHZnguZmlsbENpcmNsZSh0eCwgdHksIGJvb3N0ZWRNYXJpdGltZSA/IDQuMiA6IDMuMCk7XG4gICAgfVxuXG4gICAgLy8gQW5pbWF0ZSBzZWxlY3Rpb24gLyBhbGVydCBoYWxvcyBvbiBwcm92aW5jZSBzZWFsc1xuICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNC41KTtcbiAgICBjb25zdCBjb21wYWN0ID0gdGhpcy5zY2FsZS53aWR0aCA8IDgyMCB8fCB0aGlzLnNjYWxlLmhlaWdodCA8IDUwMDtcbiAgICBjb25zdCBiYXNlUiA9IGNvbXBhY3QgPyAzMCA6IDM4O1xuXG4gICAgZm9yIChjb25zdCBwIG9mIHN0YXRlLnByb3ZpbmNlcykge1xuICAgICAgY29uc3Qgbm9kZSA9IHRoaXMuc2VhbE5vZGVzLmdldChwLmlkKTtcbiAgICAgIGlmICghbm9kZSkgY29udGludWU7XG4gICAgICBub2RlLmhhbG8uY2xlYXIoKTtcblxuICAgICAgaWYgKHN0YXRlLnNlbGVjdGVkUHJvdmluY2VJZCA9PT0gcC5pZCkge1xuICAgICAgICBub2RlLmhhbG8uZmlsbFN0eWxlKDB4ZDRhZjM3LCAwLjIyICsgcHVsc2UgKiAwLjE0KTtcbiAgICAgICAgbm9kZS5oYWxvLmZpbGxDaXJjbGUoMCwgMCwgYmFzZVIgKyA3ICsgcHVsc2UgKiA0KTtcbiAgICAgICAgbm9kZS5oYWxvLmxpbmVTdHlsZSgyLjUsIDB4ZjhkZjgyLCAwLjkpO1xuICAgICAgICBub2RlLmhhbG8uc3Ryb2tlQ2lyY2xlKDAsIDAsIGJhc2VSICsgNSArIHB1bHNlICogMyk7XG4gICAgICB9IGVsc2UgaWYgKHAudXByaXNpbmcpIHtcbiAgICAgICAgbm9kZS5oYWxvLmZpbGxTdHlsZSgweGM4MjgyOCwgMC4yMiArIHB1bHNlICogMC4yMik7XG4gICAgICAgIG5vZGUuaGFsby5maWxsQ2lyY2xlKDAsIDAsIGJhc2VSICsgNiArIHB1bHNlICogNik7XG4gICAgICAgIG5vZGUuaGFsby5saW5lU3R5bGUoMi4yLCAweGZmNmI2YiwgMC44NSk7XG4gICAgICAgIG5vZGUuaGFsby5zdHJva2VDaXJjbGUoMCwgMCwgYmFzZVIgKyA0ICsgcHVsc2UgKiA1KTtcbiAgICAgIH0gZWxzZSBpZiAocC5mb3JlaWduTWVkZGxpbmcpIHtcbiAgICAgICAgbm9kZS5oYWxvLmxpbmVTdHlsZSgyLCAweDliNzJmMiwgMC41NSArIHB1bHNlICogMC4zNSk7XG4gICAgICAgIG5vZGUuaGFsby5zdHJva2VDaXJjbGUoMCwgMCwgYmFzZVIgKyAzICsgcHVsc2UgKiA0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgcmlwcGxlIEZYXG4gICAgdGhpcy5meEdmeC5jbGVhcigpO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnJpcHBsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLnJpcHBsZXNbaV07XG4gICAgICByLnJhZGl1cyArPSBkdFNlY29uZHMgKiAxNjU7XG4gICAgICByLmFscGhhID0gTWF0aC5tYXgoMCwgMSAtIHIucmFkaXVzIC8gci5tYXhSYWRpdXMpO1xuICAgICAgaWYgKHIuYWxwaGEgPD0gMC4wMikge1xuICAgICAgICB0aGlzLnJpcHBsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5meEdmeC5saW5lU3R5bGUoMy4yLCByLmNvbG9yLCByLmFscGhhKTtcbiAgICAgICAgdGhpcy5meEdmeC5zdHJva2VDaXJjbGUoci54LCByLnksIHIucmFkaXVzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgQ291cnRFdmVudCwgUHJvdmluY2VDb25maWcsIFRheEZhcm1MZXZlbCwgVHJhZGVSb3V0ZURlZiB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFYX1RVUk5TID0gMTI7XG5leHBvcnQgY29uc3QgU1RBUlRfWUVBUiA9IDE1NDA7XG5leHBvcnQgY29uc3QgWUVBUlNfUEVSX1RVUk4gPSA1O1xuXG5leHBvcnQgY29uc3QgQ09TVFMgPSB7XG4gIG1vZGVybml6ZVBvcnQ6IDg1LFxuICBtb2Rlcm5pemVBcnRpbGxlcnk6IDgwLFxuICBjb3ZlcnRJbnRyaWd1ZTogNTUsXG4gIHNlbmRFbnZveXM6IDY1LFxuICBtYXJjaEFydGlsbGVyeUNvc3Q6IDI1LFxuICBtYXJjaEFydGlsbGVyeVJlcTogMzAsXG4gIGVjb25vbWljQmxvY2thZGU6IDIwLFxufSBhcyBjb25zdDtcblxuZXhwb3J0IGNvbnN0IFRBWF9GQVJNX0xBQkVMUzogUmVjb3JkPFRheEZhcm1MZXZlbCwgc3RyaW5nPiA9IHtcbiAgMDogJ0xpZ2h0IFRpdGhlJyxcbiAgMTogJ1N0YW5kYXJkJyxcbiAgMjogJ0hlYXZ5IExlYXNlJyxcbiAgMzogJ0V4dG9ydGlvbmF0ZScsXG59O1xuXG5leHBvcnQgY29uc3QgVEFYX0ZBUk1fTVVMVElQTElFUjogUmVjb3JkPFRheEZhcm1MZXZlbCwgbnVtYmVyPiA9IHtcbiAgMDogMC43MixcbiAgMTogMS4wLFxuICAyOiAxLjM4LFxuICAzOiAxLjc4LFxufTtcblxuZXhwb3J0IGNvbnN0IFRBWF9GQVJNX0xPWUFMVFlfREVMVEE6IFJlY29yZDxUYXhGYXJtTGV2ZWwsIG51bWJlcj4gPSB7XG4gIDA6IDQsXG4gIDE6IDAsXG4gIDI6IC02LFxuICAzOiAtMTQsXG59O1xuXG5leHBvcnQgY29uc3QgSU5JVElBTF9QUk9WSU5DRVM6IFByb3ZpbmNlQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ3J1bWVsaWEnLFxuICAgIG5hbWU6ICdSdW1lbGlhJyxcbiAgICB0aXRsZTogJ0RhbnViZSAmIEJhbGthbiBNYXJjaCcsXG4gICAgY29udGluZW50OiAnRXVyb3BlJyxcbiAgICBtYXBYOiAwLjM1LFxuICAgIG1hcFk6IDAuMjMsXG4gICAgY29hc3RhbDogdHJ1ZSxcbiAgICBmcm9udGllcjogdHJ1ZSxcbiAgICBiYXNlVGF4OiAzNixcbiAgICBiYXNlT3ZlcmxhbmRUcmFkZTogMjQsXG4gICAgYmFzZU1hcml0aW1lVHJhZGU6IDE4LFxuICAgIGluaXRpYWxMb3lhbHR5OiA2NixcbiAgICBpbml0aWFsUHJvc3Blcml0eTogNzIsXG4gICAgaW5pdGlhbFRheEZhcm06IDEsXG4gICAgaW5pdGlhbENoYXJ0ZXI6ICd0b2xlcmFudCcsXG4gICAgaW5pdGlhbFBvcnRNb2Rlcm5pemVkOiBmYWxzZSxcbiAgICBpbml0aWFsQXJ0aWxsZXJ5QmF0dGVyeTogdHJ1ZSxcbiAgICBpbml0aWFsTWVkZGxpbmc6IGZhbHNlLFxuICAgIGxvcmU6ICdFdXJvcGVhbiBoZWFydGxhbmQgb2YgQmFsa2FuIGd1aWxkcywgT3J0aG9kb3ggJiBKZXdpc2ggbWlsbGV0cywgYW5kIERhbnViaWFuIGFydGlsbGVyeSBmb3J0cmVzc2VzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FuYXRvbGlhJyxcbiAgICBuYW1lOiAnQW5hdG9saWEnLFxuICAgIHRpdGxlOiAnSW1wZXJpYWwgSGVhcnRsYW5kJyxcbiAgICBjb250aW5lbnQ6ICdBc2lhJyxcbiAgICBtYXBYOiAwLjU3LFxuICAgIG1hcFk6IDAuMzAsXG4gICAgY29hc3RhbDogdHJ1ZSxcbiAgICBmcm9udGllcjogZmFsc2UsXG4gICAgYmFzZVRheDogNDIsXG4gICAgYmFzZU92ZXJsYW5kVHJhZGU6IDMwLFxuICAgIGJhc2VNYXJpdGltZVRyYWRlOiAxNixcbiAgICBpbml0aWFsTG95YWx0eTogNzgsXG4gICAgaW5pdGlhbFByb3NwZXJpdHk6IDc4LFxuICAgIGluaXRpYWxUYXhGYXJtOiAxLFxuICAgIGluaXRpYWxDaGFydGVyOiAndG9sZXJhbnQnLFxuICAgIGluaXRpYWxQb3J0TW9kZXJuaXplZDogZmFsc2UsXG4gICAgaW5pdGlhbEFydGlsbGVyeUJhdHRlcnk6IGZhbHNlLFxuICAgIGluaXRpYWxNZWRkbGluZzogZmFsc2UsXG4gICAgbG9yZTogJ1NpbGstcm9hZCBjYXJhdmFuc2VyYWlzLCBpbXBlcmlhbCBmb3VuZHJpZXMsIGFuZCBsb3lhbCBwcm92aW5jaWFsIGNhdmFscnkgZXN0YXRlcyBhbmNob3JpbmcgdGhlIHJlYWxtLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xldmFudCcsXG4gICAgbmFtZTogJ0xldmFudCcsXG4gICAgdGl0bGU6ICdDcm9zc3JvYWRzIG9mIFNwaWNlICYgU2lsaycsXG4gICAgY29udGluZW50OiAnQXNpYScsXG4gICAgbWFwWDogMC43MSxcbiAgICBtYXBZOiAwLjU0LFxuICAgIGNvYXN0YWw6IHRydWUsXG4gICAgZnJvbnRpZXI6IGZhbHNlLFxuICAgIGJhc2VUYXg6IDMyLFxuICAgIGJhc2VPdmVybGFuZFRyYWRlOiAzNixcbiAgICBiYXNlTWFyaXRpbWVUcmFkZTogMjYsXG4gICAgaW5pdGlhbExveWFsdHk6IDYyLFxuICAgIGluaXRpYWxQcm9zcGVyaXR5OiA3NCxcbiAgICBpbml0aWFsVGF4RmFybTogMSxcbiAgICBpbml0aWFsQ2hhcnRlcjogJ3RvbGVyYW50JyxcbiAgICBpbml0aWFsUG9ydE1vZGVybml6ZWQ6IGZhbHNlLFxuICAgIGluaXRpYWxBcnRpbGxlcnlCYXR0ZXJ5OiBmYWxzZSxcbiAgICBpbml0aWFsTWVkZGxpbmc6IGZhbHNlLFxuICAgIGxvcmU6ICdCdXN0bGluZyBlbnRyZXBcdTAwRjR0IGxpbmtpbmcgRGFtYXNjdXMgY2FyYXZhbnMgd2l0aCBNZWRpdGVycmFuZWFuIGdhbGxleXM7IGRlZXBseSBleHBvc2VkIHRvIEF0bGFudGljIHRyYWRlIHNoaWZ0cy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtZXNvcG90YW1pYScsXG4gICAgbmFtZTogJ01lc29wb3RhbWlhJyxcbiAgICB0aXRsZTogJ1RpZ3Jpcy1FdXBocmF0ZXMgRnJvbnRpZXInLFxuICAgIGNvbnRpbmVudDogJ0FzaWEnLFxuICAgIG1hcFg6IDAuODYsXG4gICAgbWFwWTogMC40NCxcbiAgICBjb2FzdGFsOiBmYWxzZSxcbiAgICBmcm9udGllcjogdHJ1ZSxcbiAgICBiYXNlVGF4OiAzMCxcbiAgICBiYXNlT3ZlcmxhbmRUcmFkZTogMzgsXG4gICAgYmFzZU1hcml0aW1lVHJhZGU6IDgsXG4gICAgaW5pdGlhbExveWFsdHk6IDU0LFxuICAgIGluaXRpYWxQcm9zcGVyaXR5OiA2NixcbiAgICBpbml0aWFsVGF4RmFybTogMixcbiAgICBpbml0aWFsQ2hhcnRlcjogJ2NlbnRyYWxpemVkJyxcbiAgICBpbml0aWFsUG9ydE1vZGVybml6ZWQ6IGZhbHNlLFxuICAgIGluaXRpYWxBcnRpbGxlcnlCYXR0ZXJ5OiBmYWxzZSxcbiAgICBpbml0aWFsTWVkZGxpbmc6IHRydWUsXG4gICAgbG9yZTogJ1JpY2ggcml2ZXJpbmUgdHJhZGUgY2l0aWVzIGFsb25nIHRoZSBlYXN0ZXJuIGZyb250aWVyIHdoZXJlIHJpdmFsIGd1bnBvd2RlciBlbXBpcmVzIGNvbnRlc3QgaW5mbHVlbmNlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2VneXB0JyxcbiAgICBuYW1lOiAnRWd5cHQnLFxuICAgIHRpdGxlOiAnTmlsZSBHcmFuYXJ5ICYgUmVkIFNlYScsXG4gICAgY29udGluZW50OiAnQWZyaWNhJyxcbiAgICBtYXBYOiAwLjU5LFxuICAgIG1hcFk6IDAuNzgsXG4gICAgY29hc3RhbDogdHJ1ZSxcbiAgICBmcm9udGllcjogZmFsc2UsXG4gICAgYmFzZVRheDogNDQsXG4gICAgYmFzZU92ZXJsYW5kVHJhZGU6IDIyLFxuICAgIGJhc2VNYXJpdGltZVRyYWRlOiAzMixcbiAgICBpbml0aWFsTG95YWx0eTogNjQsXG4gICAgaW5pdGlhbFByb3NwZXJpdHk6IDgyLFxuICAgIGluaXRpYWxUYXhGYXJtOiAxLFxuICAgIGluaXRpYWxDaGFydGVyOiAndG9sZXJhbnQnLFxuICAgIGluaXRpYWxQb3J0TW9kZXJuaXplZDogZmFsc2UsXG4gICAgaW5pdGlhbEFydGlsbGVyeUJhdHRlcnk6IGZhbHNlLFxuICAgIGluaXRpYWxNZWRkbGluZzogZmFsc2UsXG4gICAgbG9yZTogJ1dlYWx0aHkgTmlsZSB0cmVhc3VyeSBhbmQgQWxleGFuZHJpYS1SZWQgU2VhIHBvcnQgbmV0d29yayB2aXRhbCB0byBpbXBlcmlhbCBncmFpbiBhbmQgbWFyaXRpbWUgY3VzdG9tcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtYWdocmViJyxcbiAgICBuYW1lOiAnTWFnaHJlYiBGcm9udGllcicsXG4gICAgdGl0bGU6ICdXZXN0ZXJuIFNlYSBDb3JzYWlyIENvYXN0JyxcbiAgICBjb250aW5lbnQ6ICdBZnJpY2EnLFxuICAgIG1hcFg6IDAuMjEsXG4gICAgbWFwWTogMC43MCxcbiAgICBjb2FzdGFsOiB0cnVlLFxuICAgIGZyb250aWVyOiB0cnVlLFxuICAgIGJhc2VUYXg6IDI0LFxuICAgIGJhc2VPdmVybGFuZFRyYWRlOiAxNCxcbiAgICBiYXNlTWFyaXRpbWVUcmFkZTogMjgsXG4gICAgaW5pdGlhbExveWFsdHk6IDU2LFxuICAgIGluaXRpYWxQcm9zcGVyaXR5OiA2MCxcbiAgICBpbml0aWFsVGF4RmFybTogMSxcbiAgICBpbml0aWFsQ2hhcnRlcjogJ3RvbGVyYW50JyxcbiAgICBpbml0aWFsUG9ydE1vZGVybml6ZWQ6IGZhbHNlLFxuICAgIGluaXRpYWxBcnRpbGxlcnlCYXR0ZXJ5OiBmYWxzZSxcbiAgICBpbml0aWFsTWVkZGxpbmc6IGZhbHNlLFxuICAgIGxvcmU6ICdBdXRvbm9tb3VzIG5hdmFsIHJlZ2VuY2llcyBndWFyZGluZyB3ZXN0ZXJuIE1lZGl0ZXJyYW5lYW4gc2hpcHBpbmcgbGFuZXMgYWdhaW5zdCByaXZhbCBhcm1hZGFzLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgVFJBREVfUk9VVEVTOiBUcmFkZVJvdXRlRGVmW10gPSBbXG4gIHsgZnJvbTogJ21lc29wb3RhbWlhJywgdG86ICdsZXZhbnQnLCBraW5kOiAnb3ZlcmxhbmQnLCBjdXJ2ZU9mZnNldDogLTIyIH0sXG4gIHsgZnJvbTogJ2xldmFudCcsIHRvOiAnYW5hdG9saWEnLCBraW5kOiAnb3ZlcmxhbmQnLCBjdXJ2ZU9mZnNldDogMjAgfSxcbiAgeyBmcm9tOiAnYW5hdG9saWEnLCB0bzogJ3J1bWVsaWEnLCBraW5kOiAnb3ZlcmxhbmQnLCBjdXJ2ZU9mZnNldDogLTE4IH0sXG4gIHsgZnJvbTogJ2VneXB0JywgdG86ICdsZXZhbnQnLCBraW5kOiAnbWFyaXRpbWUnLCBjdXJ2ZU9mZnNldDogLTI2IH0sXG4gIHsgZnJvbTogJ2VneXB0JywgdG86ICdtYWdocmViJywga2luZDogJ21hcml0aW1lJywgY3VydmVPZmZzZXQ6IC00MiB9LFxuICB7IGZyb206ICdtYWdocmViJywgdG86ICdydW1lbGlhJywga2luZDogJ21hcml0aW1lJywgY3VydmVPZmZzZXQ6IC0zNiB9LFxuICB7IGZyb206ICdydW1lbGlhJywgdG86ICdlZ3lwdCcsIGtpbmQ6ICdtYXJpdGltZScsIGN1cnZlT2Zmc2V0OiAyNCB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPVVJUX0VWRU5UUzogQ291cnRFdmVudFtdID0gW1xuICB7XG4gICAgaWQ6ICdwYWxhY2VfaW50cmlndWUnLFxuICAgIHRpdGxlOiAnV2hpc3BlcnMgaW4gdGhlIERpdmFuIENvcnJpZG9yJyxcbiAgICBjYXRlZ29yeTogJ1BhbGFjZSBJbnRyaWd1ZScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnWW91ciBwYWxhY2Ugc2NyaWJlcyB1bmNvdmVyIGNvZGVkIGNvcnJlc3BvbmRlbmNlIGxpbmtpbmcgYSBjbGlxdWUgb2YgcHJvdmluY2lhbCB0YXgtZmFybWVycyB0byBmb3JlaWduIGVudm95cyBwbG90dGluZyB0byB1bmRlcm1pbmUgeW91ciBhdXRob3JpdHkuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncHVyZ2VfY29uc3BpcmF0b3JzJyxcbiAgICAgICAgbGFiZWw6ICdSb290IE91dCB0aGUgQ29uc3BpcmF0b3JzJyxcbiAgICAgICAgc3VtbWFyeTogJ0Rpc3BhdGNoIGltcGVyaWFsIGd1YXJkcyB0byBzZWl6ZSB0aGVpciBsZWRnZXJzIGFuZCBlc3RhdGVzLicsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnLTMwIEdvbGQgXHUwMEI3ICsxMCBTdGFiaWxpdHkgXHUwMEI3IENsZWFycyBDb3JydXB0aW9uJyxcbiAgICAgICAgYXBwbHk6IChzdGF0ZSkgPT4ge1xuICAgICAgICAgIHN0YXRlLnRyZWFzdXJ5IC09IDMwO1xuICAgICAgICAgIHN0YXRlLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgc3RhdGUuc3RhYmlsaXR5ICsgMTApO1xuICAgICAgICAgIGZvciAoY29uc3QgcCBvZiBzdGF0ZS5wcm92aW5jZXMpIHtcbiAgICAgICAgICAgIHAuY29ycnVwdFRheEZhcm0gPSBmYWxzZTtcbiAgICAgICAgICAgIGlmIChwLmZvcmVpZ25NZWRkbGluZykge1xuICAgICAgICAgICAgICBwLmxveWFsdHkgPSBNYXRoLm1pbigxMDAsIHAubG95YWx0eSArIDYpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gJ0NvbnNwaXJhdG9ycyBhcnJlc3RlZDsgdGF4LWZhcm0gbGVkZ2VycyBhdWRpdGVkIGFuZCBjb3VydCBzdGFiaWxpdHkgcmVzdG9yZWQuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZG91YmxlX2FnZW50cycsXG4gICAgICAgIGxhYmVsOiAnVHVybiBUaGVtIGFzIERvdWJsZSBBZ2VudHMnLFxuICAgICAgICBzdW1tYXJ5OiAnRmVlZCBmYWxzZSB0cm9vcCBkaXNwb3NpdGlvbnMgdG8gcml2YWwgY291cnRzIHRocm91Z2ggdGhlIGNhYmFsLicsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnLTQ1IEdvbGQgXHUwMEI3IENsZWFycyAxIEZvcmVpZ24gTWVkZGxpbmcgXHUwMEI3ICs2IEFydGlsbGVyeScsXG4gICAgICAgIGFwcGx5OiAoc3RhdGUpID0+IHtcbiAgICAgICAgICBzdGF0ZS50cmVhc3VyeSAtPSA0NTtcbiAgICAgICAgICBzdGF0ZS5hcnRpbGxlcnlTdHJlbmd0aCA9IE1hdGgubWluKDEwMCwgc3RhdGUuYXJ0aWxsZXJ5U3RyZW5ndGggKyA2KTtcbiAgICAgICAgICBjb25zdCBtZWRkbGVkID0gc3RhdGUucHJvdmluY2VzLmZpbmQoKHApID0+IHAuZm9yZWlnbk1lZGRsaW5nKTtcbiAgICAgICAgICBpZiAobWVkZGxlZCkge1xuICAgICAgICAgICAgbWVkZGxlZC5mb3JlaWduTWVkZGxpbmcgPSBmYWxzZTtcbiAgICAgICAgICAgIG1lZGRsZWQubG95YWx0eSA9IE1hdGgubWluKDEwMCwgbWVkZGxlZC5sb3lhbHR5ICsgOCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiAnRmFsc2UgaW50ZWxsaWdlbmNlIGJhZmZsZWQgcml2YWwgY291cnRzIGFuZCBuZXV0cmFsaXplZCBmb3JlaWduIGludHJpZ3VlLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3F1aWV0X2ZpbmUnLFxuICAgICAgICBsYWJlbDogJ0xldnkgYSBRdWlldCBGaW5lJyxcbiAgICAgICAgc3VtbWFyeTogJ0V4dHJhY3QgZ29sZCBpbiBzaWxlbmNlIHRvIGF2b2lkIGFsYXJtaW5nIHRoZSBjb3VydC4nLFxuICAgICAgICBlZmZlY3RzVGV4dDogJys2NSBHb2xkIFx1MDBCNyAtNiBTdGFiaWxpdHknLFxuICAgICAgICBhcHBseTogKHN0YXRlKSA9PiB7XG4gICAgICAgICAgc3RhdGUudHJlYXN1cnkgKz0gNjU7XG4gICAgICAgICAgc3RhdGUuc3RhYmlsaXR5ID0gTWF0aC5tYXgoMCwgc3RhdGUuc3RhYmlsaXR5IC0gNik7XG4gICAgICAgICAgcmV0dXJuICdRdWlldCBmaW5lcyBmaWxsZWQgdGhlIGNvZmZlcnMsIHRob3VnaCB3aGlzcGVycyBsaW5nZXIgaW4gdGhlIGRpdmFuLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NjaG9sYXJseV9kZWJhdGUnLFxuICAgIHRpdGxlOiAnQXNzZW1ibHkgb2YgVmlzaXRpbmcgUGhpbG9zb3BoZXJzJyxcbiAgICBjYXRlZ29yeTogJ1NjaG9sYXJseSBEZWJhdGUnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0FzdHJvbm9tZXJzLCBqdXJpc3RzLCBhbmQgY2FydG9ncmFwaGVycyBmcm9tIFNhbWFya2FuZCwgVmVuaWNlLCBhbmQgQ2Fpcm8gZ2F0aGVyIGF0IHRoZSBwYWxhY2Ugc2Vla2luZyBwYXRyb25hZ2UgZm9yIGEgZ3JhbmQgYWNhZGVteSBvZiBnb3Zlcm5hbmNlIGFuZCBuYXZpZ2F0aW9uLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3BhdHJvbml6ZV9hY2FkZW15JyxcbiAgICAgICAgbGFiZWw6ICdQYXRyb25pemUgdGhlIEdyYW5kIEFjYWRlbXknLFxuICAgICAgICBzdW1tYXJ5OiAnRnVuZCBtYXJpdGltZSBjaGFydHMsIGxlZ2FsIHRyZWF0aXNlcywgYW5kIHRvbGVyYW50IGRpc2NvdXJzZS4nLFxuICAgICAgICBlZmZlY3RzVGV4dDogJy01MCBHb2xkIFx1MDBCNyArOCBTdGFiaWxpdHkgXHUwMEI3ICs2IExveWFsdHkgKEFsbCknLFxuICAgICAgICBhcHBseTogKHN0YXRlKSA9PiB7XG4gICAgICAgICAgc3RhdGUudHJlYXN1cnkgLT0gNTA7XG4gICAgICAgICAgc3RhdGUuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCBzdGF0ZS5zdGFiaWxpdHkgKyA4KTtcbiAgICAgICAgICBmb3IgKGNvbnN0IHAgb2Ygc3RhdGUucHJvdmluY2VzKSB7XG4gICAgICAgICAgICBwLmxveWFsdHkgPSBNYXRoLm1pbigxMDAsIHAubG95YWx0eSArIDYpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gJ1NjaG9sYXJzIHByYWlzZWQgdGhlIERpdmFuXHUyMDE5cyB3aXNkb20gYWNyb3NzIGFsbCB0aHJlZSBjb250aW5lbnRzLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Z1bmRfYmFsbGlzdGljcycsXG4gICAgICAgIGxhYmVsOiAnQ29tbWlzc2lvbiBCYWxsaXN0aWNzIFRyZWF0aXNlcycsXG4gICAgICAgIHN1bW1hcnk6ICdEaXJlY3QgbWF0aGVtYXRpY2lhbnMgdG8gcmVmaW5lIGJyb256ZSBjYXN0aW5nIGFuZCBzaWVnZSB0YWJsZXMuJyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICctNDAgR29sZCBcdTAwQjcgKzE0IEFydGlsbGVyeSBTdHJlbmd0aCcsXG4gICAgICAgIGFwcGx5OiAoc3RhdGUpID0+IHtcbiAgICAgICAgICBzdGF0ZS50cmVhc3VyeSAtPSA0MDtcbiAgICAgICAgICBzdGF0ZS5hcnRpbGxlcnlTdHJlbmd0aCA9IE1hdGgubWluKDEwMCwgc3RhdGUuYXJ0aWxsZXJ5U3RyZW5ndGggKyAxNCk7XG4gICAgICAgICAgcmV0dXJuICdGb3VuZHJ5IG1hc3RlcnMgYWRvcHRlZCBuZXcgYmFsbGlzdGljIGNhbGN1bGF0aW9ucywgYm9vc3RpbmcgaW1wZXJpYWwgYXJ0aWxsZXJ5Lic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RlY2xpbmVfcGF0cm9uYWdlJyxcbiAgICAgICAgbGFiZWw6ICdDb25zZXJ2ZSB0aGUgVHJlYXN1cnknLFxuICAgICAgICBzdW1tYXJ5OiAnT2ZmZXIgcG9saXRlIGhvc3BpdGFsaXR5IHdpdGhvdXQgaW1wZXJpYWwgZ3JhbnRzLicsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnKzIwIEdvbGQgXHUwMEI3IC0zIFN0YWJpbGl0eScsXG4gICAgICAgIGFwcGx5OiAoc3RhdGUpID0+IHtcbiAgICAgICAgICBzdGF0ZS50cmVhc3VyeSArPSAyMDtcbiAgICAgICAgICBzdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1heCgwLCBzdGF0ZS5zdGFiaWxpdHkgLSAzKTtcbiAgICAgICAgICByZXR1cm4gJ1RoZSBzY2hvbGFycyBkZXBhcnRlZCByZXNwZWN0ZnVsbHkgZm9yIHJpdmFsIGNvdXJ0cy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtaWxsZXRfcGV0aXRpb24nLFxuICAgIHRpdGxlOiAnUGV0aXRpb24gb2YgdGhlIE1pbGxldCBFbGRlcnMnLFxuICAgIGNhdGVnb3J5OiAnUHJvdmluY2lhbCBQZXRpdGlvbicsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnUGF0cmlhcmNocywgcmFiYmlzLCBhbmQgbWVyY2hhbnQgZWxkZXJzIGZyb20gUnVtZWxpYSBhbmQgdGhlIExldmFudCByZXF1ZXN0IGZvcm1hbCBjb25maXJtYXRpb24gb2YgdGhlaXIgYXV0b25vbW91cyBjb3VydHMgYW5kIGd1aWxkIHByb3RlY3Rpb25zLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2NvbmZpcm1fY2hhcnRlcnMnLFxuICAgICAgICBsYWJlbDogJ1NlYWwgVG9sZXJhbnQgQ2hhcnRlcnMnLFxuICAgICAgICBzdW1tYXJ5OiAnUmVhZmZpcm0gY29tbXVuYWwgYXV0b25vbXkgYW5kIHRheCBmYWlybmVzcyBhY3Jvc3MgdGhlIHByb3ZpbmNlcy4nLFxuICAgICAgICBlZmZlY3RzVGV4dDogJy0yNSBHb2xkIFx1MDBCNyArMTAgTG95YWx0eSAoUnVtZWxpYSAmIExldmFudCkgXHUwMEI3ICs2IFN0YWJpbGl0eScsXG4gICAgICAgIGFwcGx5OiAoc3RhdGUpID0+IHtcbiAgICAgICAgICBzdGF0ZS50cmVhc3VyeSAtPSAyNTtcbiAgICAgICAgICBzdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHN0YXRlLnN0YWJpbGl0eSArIDYpO1xuICAgICAgICAgIGZvciAoY29uc3QgcCBvZiBzdGF0ZS5wcm92aW5jZXMpIHtcbiAgICAgICAgICAgIGlmIChwLmlkID09PSAncnVtZWxpYScgfHwgcC5pZCA9PT0gJ2xldmFudCcpIHtcbiAgICAgICAgICAgICAgcC5jaGFydGVyID0gJ3RvbGVyYW50JztcbiAgICAgICAgICAgICAgcC5sb3lhbHR5ID0gTWF0aC5taW4oMTAwLCBwLmxveWFsdHkgKyAxMCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiAnSW1wZXJpYWwgc2VhbHMgY29uZmlybWVkIG1pbGxldCBhdXRvbm9teSwgY2VtZW50aW5nIHByb3ZpbmNpYWwgaGFybW9ueS4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkZW1hbmRfY29udHJpYnV0aW9uJyxcbiAgICAgICAgbGFiZWw6ICdUaWUgQ2hhcnRlcnMgdG8gYSBXYXIgQ29udHJpYnV0aW9uJyxcbiAgICAgICAgc3VtbWFyeTogJ0dyYW50IHByb3RlY3Rpb25zIGluIGV4Y2hhbmdlIGZvciBhbiBpbW1lZGlhdGUgZ3VpbGQgbGV2eS4nLFxuICAgICAgICBlZmZlY3RzVGV4dDogJys3NSBHb2xkIFx1MDBCNyAtNyBMb3lhbHR5IChBbGwpJyxcbiAgICAgICAgYXBwbHk6IChzdGF0ZSkgPT4ge1xuICAgICAgICAgIHN0YXRlLnRyZWFzdXJ5ICs9IDc1O1xuICAgICAgICAgIGZvciAoY29uc3QgcCBvZiBzdGF0ZS5wcm92aW5jZXMpIHtcbiAgICAgICAgICAgIHAubG95YWx0eSA9IE1hdGgubWF4KDAsIHAubG95YWx0eSAtIDcpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gJ0d1aWxkcyBwYWlkIHRoZSBsZXZ5IHJlbHVjdGFudGx5LCBzdHJhaW5pbmcgY29tbXVuYWwgZ29vZHdpbGwuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXRsYW50aWNfY2FyYXZlbHMnLFxuICAgIHRpdGxlOiAnQ2FwZSBSb3V0ZSBTcGljZXMgRmxvb2QgV2VzdGVybiBQb3J0cycsXG4gICAgY2F0ZWdvcnk6ICdUcmFkZSAmIERpcGxvbWFjeScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRW52b3lzIHJlcG9ydCB0aGF0IEF0bGFudGljIGNhcnJhY2tzIHJvdW5kaW5nIEFmcmljYSBhcmUgdW5kZXJjdXR0aW5nIG92ZXJsYW5kIHNpbGsgYW5kIHNwaWNlIGNhcmF2YW5zLiBDYXJhdmFuIG1hc3RlcnMgYmVnIGZvciByZWxpZWYgd2hpbGUgY29hc3RhbCBhZG1pcmFscyBzZWVrIGRvY2t5YXJkIGZ1bmRzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3N1YnNpZGl6ZV9kb2NreWFyZHMnLFxuICAgICAgICBsYWJlbDogJ0ludmVzdCBpbiBNYXJpdGltZSBDdXN0b21zJyxcbiAgICAgICAgc3VtbWFyeTogJ1VwZ3JhZGUgYSBjb2FzdGFsIHBvcnQgaW1tZWRpYXRlbHkgdG8gY2FwdHVyZSBzZWEgdHJhZGUuJyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICctNTUgR29sZCBcdTAwQjcgTW9kZXJuaXplcyAxIFRyYWRlIFBvcnQgXHUwMEI3ICs1IFByb3NwZXJpdHkgKENvYXN0YWwpJyxcbiAgICAgICAgYXBwbHk6IChzdGF0ZSkgPT4ge1xuICAgICAgICAgIHN0YXRlLnRyZWFzdXJ5IC09IDU1O1xuICAgICAgICAgIGNvbnN0IHVubW9kID0gc3RhdGUucHJvdmluY2VzLmZpbmQoKHApID0+IHAuY29hc3RhbCAmJiAhcC5wb3J0TW9kZXJuaXplZCk7XG4gICAgICAgICAgaWYgKHVubW9kKSB7XG4gICAgICAgICAgICB1bm1vZC5wb3J0TW9kZXJuaXplZCA9IHRydWU7XG4gICAgICAgICAgfVxuICAgICAgICAgIGZvciAoY29uc3QgcCBvZiBzdGF0ZS5wcm92aW5jZXMpIHtcbiAgICAgICAgICAgIGlmIChwLmNvYXN0YWwpIHAucHJvc3Blcml0eSA9IE1hdGgubWluKDEwMCwgcC5wcm9zcGVyaXR5ICsgNSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiB1bm1vZFxuICAgICAgICAgICAgPyBgTW9kZXJuaXplZCB0aGUgcG9ydCBvZiAke3VubW9kLm5hbWV9IHRvIGNvdW50ZXIgQXRsYW50aWMgb2NlYW4gcm91dGVzLmBcbiAgICAgICAgICAgIDogJ0NvYXN0YWwgY3VzdG9tcyBob3VzZXMgZXhwYW5kZWQgdGhlaXIgbWFyaXRpbWUgZmxlZXRzLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NhcmF2YW5fcmViYXRlcycsXG4gICAgICAgIGxhYmVsOiAnR3JhbnQgT3ZlcmxhbmQgVG9sbCBSZWJhdGVzJyxcbiAgICAgICAgc3VtbWFyeTogJ0tlZXAgaW5sYW5kIG1lcmNoYW50cyBsb3lhbCBkdXJpbmcgdGhlIHRyYWRlIGNvbnRyYWN0aW9uLicsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnLTMwIEdvbGQgXHUwMEI3ICs5IExveWFsdHkgKEFuYXRvbGlhICYgTWVzb3BvdGFtaWEpJyxcbiAgICAgICAgYXBwbHk6IChzdGF0ZSkgPT4ge1xuICAgICAgICAgIHN0YXRlLnRyZWFzdXJ5IC09IDMwO1xuICAgICAgICAgIGZvciAoY29uc3QgcCBvZiBzdGF0ZS5wcm92aW5jZXMpIHtcbiAgICAgICAgICAgIGlmIChwLmlkID09PSAnYW5hdG9saWEnIHx8IHAuaWQgPT09ICdtZXNvcG90YW1pYScpIHtcbiAgICAgICAgICAgICAgcC5sb3lhbHR5ID0gTWF0aC5taW4oMTAwLCBwLmxveWFsdHkgKyA5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuICdDYXJhdmFuc2VyYWkgZ3VpbGRzIHByYWlzZWQgeW91ciByZWxpZWYgbWVhc3VyZXMgYWxvbmcgdGhlIGlubGFuZCByb2Fkcy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkZXZzaGlybWVfcmVmb3JtJyxcbiAgICB0aXRsZTogJ01lcml0b2NyYXRpYyBCdXJlYXVjcmFjeSBBdWRpdCcsXG4gICAgY2F0ZWdvcnk6ICdQYWxhY2UgSW50cmlndWUnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1NlbmlvciBwYWxhY2UgdHV0b3JzIHByb3Bvc2UgZXhwYW5kaW5nIG1lcml0LWJhc2VkIGFkbWluaXN0cmF0aXZlIHRyYWluaW5nIGZvciBwcm92aW5jaWFsIGdvdmVybm9ycyB0byBjdXJiIGhlcmVkaXRhcnkgdGF4LWZhcm0gYWJ1c2VzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2V4cGFuZF9tZXJpdG9jcmFjeScsXG4gICAgICAgIGxhYmVsOiAnRXhwYW5kIE1lcml0b2NyYXRpYyBBcHBvaW50bWVudHMnLFxuICAgICAgICBzdW1tYXJ5OiAnUmVwbGFjZSBjb3JydXB0IGxvY2FsIGNvbGxlY3RvcnMgd2l0aCBwYWxhY2UtdHJhaW5lZCBzY3JpYmVzLicsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnLTQwIEdvbGQgXHUwMEI3ICs4IFN0YWJpbGl0eSBcdTAwQjcgKzYgUHJvc3Blcml0eSAoQWxsKScsXG4gICAgICAgIGFwcGx5OiAoc3RhdGUpID0+IHtcbiAgICAgICAgICBzdGF0ZS50cmVhc3VyeSAtPSA0MDtcbiAgICAgICAgICBzdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHN0YXRlLnN0YWJpbGl0eSArIDgpO1xuICAgICAgICAgIGZvciAoY29uc3QgcCBvZiBzdGF0ZS5wcm92aW5jZXMpIHtcbiAgICAgICAgICAgIHAuY29ycnVwdFRheEZhcm0gPSBmYWxzZTtcbiAgICAgICAgICAgIHAucHJvc3Blcml0eSA9IE1hdGgubWluKDEwMCwgcC5wcm9zcGVyaXR5ICsgNik7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiAnUGFsYWNlLXRyYWluZWQgYWRtaW5pc3RyYXRvcnMgbW9kZXJuaXplZCBwcm92aW5jaWFsIGxlZGdlcnMgYW5kIGN1cmJlZCBncmFmdC4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhdWN0aW9uX29mZmljZXMnLFxuICAgICAgICBsYWJlbDogJ0F1Y3Rpb24gU2VuaW9yIFRheCBMZWFzZXMnLFxuICAgICAgICBzdW1tYXJ5OiAnUmFpc2UgcmFwaWQgY2FzaCBmcm9tIHdlYWx0aHkgcHJvdmluY2lhbCBub3RhYmxlcy4nLFxuICAgICAgICBlZmZlY3RzVGV4dDogJys5NSBHb2xkIFx1MDBCNyAtOCBTdGFiaWxpdHkgXHUwMEI3IC01IExveWFsdHkgKEFsbCknLFxuICAgICAgICBhcHBseTogKHN0YXRlKSA9PiB7XG4gICAgICAgICAgc3RhdGUudHJlYXN1cnkgKz0gOTU7XG4gICAgICAgICAgc3RhdGUuc3RhYmlsaXR5ID0gTWF0aC5tYXgoMCwgc3RhdGUuc3RhYmlsaXR5IC0gOCk7XG4gICAgICAgICAgZm9yIChjb25zdCBwIG9mIHN0YXRlLnByb3ZpbmNlcykge1xuICAgICAgICAgICAgcC5sb3lhbHR5ID0gTWF0aC5tYXgoMCwgcC5sb3lhbHR5IC0gNSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiAnVGhlIGF1Y3Rpb24gc3dlbGxlZCB0aGUgdHJlYXN1cnkgYXQgdGhlIGNvc3Qgb2YgcmlzaW5nIHByb3ZpbmNpYWwgY3luaWNpc20uJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXJ0aWxsZXJ5X2ZvdW5kcnknLFxuICAgIHRpdGxlOiAnR3JlYXQgQ2Fubm9uIEZvdW5kcnkgRGVtb25zdHJhdGlvbicsXG4gICAgY2F0ZWdvcnk6ICdUcmFkZSAmIERpcGxvbWFjeScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnTWFzdGVyIGd1bnNtaXRocyB1bnZlaWwgbGlnaHRlciBicm9uemUgZmllbGQgY3VsdmVyaW5zIGNhcGFibGUgb2YgcmFwaWQgZGVwbG95bWVudCBhY3Jvc3MgbW91bnRhaW4gcGFzc2VzIGFuZCBjb2FzdGFsIGJhc3Rpb25zLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2Nhc3RfY3VsdmVyaW5zJyxcbiAgICAgICAgbGFiZWw6ICdDYXN0IE5ldyBJbXBlcmlhbCBCYXR0ZXJpZXMnLFxuICAgICAgICBzdW1tYXJ5OiAnRXF1aXAgZnJvbnRpZXIgcmVnaW1lbnRzIHdpdGggbW9kZXJuaXplZCBicm9uemUgb3JkbmFuY2UuJyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICctNTAgR29sZCBcdTAwQjcgKzE1IEFydGlsbGVyeSBTdHJlbmd0aCBcdTAwQjcgKzQgU3RhYmlsaXR5JyxcbiAgICAgICAgYXBwbHk6IChzdGF0ZSkgPT4ge1xuICAgICAgICAgIHN0YXRlLnRyZWFzdXJ5IC09IDUwO1xuICAgICAgICAgIHN0YXRlLmFydGlsbGVyeVN0cmVuZ3RoID0gTWF0aC5taW4oMTAwLCBzdGF0ZS5hcnRpbGxlcnlTdHJlbmd0aCArIDE1KTtcbiAgICAgICAgICBzdGF0ZS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHN0YXRlLnN0YWJpbGl0eSArIDQpO1xuICAgICAgICAgIHJldHVybiAnUml2YWwgYW1iYXNzYWRvcnMgd2F0Y2hlZCB0aGUgdGh1bmRlcm91cyBmb3VuZHJ5IHRyaWFscyB3aXRoIGFsYXJtLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3NlbGxfc3VycGx1cycsXG4gICAgICAgIGxhYmVsOiAnTGljZW5zZSBGb3VuZHJ5IElyb24gdG8gR3VpbGRzJyxcbiAgICAgICAgc3VtbWFyeTogJ0NoYW5uZWwgYnJvbnplIGFuZCBpcm9ud29yayBpbnRvIGNvbW1lcmNpYWwgc2hpcGJ1aWxkaW5nLicsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnKzYwIEdvbGQgXHUwMEI3ICs1IFByb3NwZXJpdHkgKEFsbCknLFxuICAgICAgICBhcHBseTogKHN0YXRlKSA9PiB7XG4gICAgICAgICAgc3RhdGUudHJlYXN1cnkgKz0gNjA7XG4gICAgICAgICAgZm9yIChjb25zdCBwIG9mIHN0YXRlLnByb3ZpbmNlcykge1xuICAgICAgICAgICAgcC5wcm9zcGVyaXR5ID0gTWF0aC5taW4oMTAwLCBwLnByb3NwZXJpdHkgKyA1KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuICdDb21tZXJjaWFsIHdvcmtzaG9wcyB0aHJpdmVkIG9uIGltcGVyaWFsIGlyb24gY29udHJhY3RzLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuIiwgImltcG9ydCB7XG4gIENPU1RTLFxuICBDT1VSVF9FVkVOVFMsXG4gIElOSVRJQUxfUFJPVklOQ0VTLFxuICBNQVhfVFVSTlMsXG4gIFNUQVJUX1lFQVIsXG4gIFRBWF9GQVJNX0xPWUFMVFlfREVMVEEsXG4gIFRBWF9GQVJNX01VTFRJUExJRVIsXG4gIFlFQVJTX1BFUl9UVVJOLFxufSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHR5cGUge1xuICBDaGFydGVyVHlwZSxcbiAgRW1waXJlR2FtZVN0YXRlLFxuICBQcm92aW5jZVN0YXRlLFxuICBUYXhGYXJtTGV2ZWwsXG4gIFR1cm5TdW1tYXJ5LFxuICBVcHJpc2luZ0FjdGlvbixcbiAgVmljdG9yeUV2YWx1YXRpb24sXG59IGZyb20gJy4vdHlwZXMnO1xuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgdikpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFN0YXRlKCk6IEVtcGlyZUdhbWVTdGF0ZSB7XG4gIGNvbnN0IHByb3ZpbmNlczogUHJvdmluY2VTdGF0ZVtdID0gSU5JVElBTF9QUk9WSU5DRVMubWFwKChjZmcpID0+ICh7XG4gICAgLi4uY2ZnLFxuICAgIGxveWFsdHk6IGNmZy5pbml0aWFsTG95YWx0eSxcbiAgICBwcm9zcGVyaXR5OiBjZmcuaW5pdGlhbFByb3NwZXJpdHksXG4gICAgdGF4RmFybTogY2ZnLmluaXRpYWxUYXhGYXJtLFxuICAgIGNoYXJ0ZXI6IGNmZy5pbml0aWFsQ2hhcnRlcixcbiAgICBwb3J0TW9kZXJuaXplZDogY2ZnLmluaXRpYWxQb3J0TW9kZXJuaXplZCxcbiAgICBhcnRpbGxlcnlCYXR0ZXJ5OiBjZmcuaW5pdGlhbEFydGlsbGVyeUJhdHRlcnksXG4gICAgdXByaXNpbmc6IGZhbHNlLFxuICAgIGJsb2NrYWRlVHVybnM6IDAsXG4gICAgZm9yZWlnbk1lZGRsaW5nOiBjZmcuaW5pdGlhbE1lZGRsaW5nLFxuICAgIGNvcnJ1cHRUYXhGYXJtOiBmYWxzZSxcbiAgICBhY3RlZFRoaXNUdXJuOiBmYWxzZSxcbiAgfSkpO1xuXG4gIHJldHVybiB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHR1cm46IDEsXG4gICAgbWF4VHVybnM6IE1BWF9UVVJOUyxcbiAgICB5ZWFyOiBTVEFSVF9ZRUFSLFxuICAgIHRyZWFzdXJ5OiAyMjAsXG4gICAgc3RhYmlsaXR5OiA3NixcbiAgICBhcnRpbGxlcnlTdHJlbmd0aDogNDIsXG4gICAgYXRsYW50aWNTaGlmdFBjdDogNSxcbiAgICBzY29yZTogMCxcbiAgICBzZWxlY3RlZFByb3ZpbmNlSWQ6IG51bGwsXG4gICAgcHJvdmluY2VzLFxuICAgIGFjdGl2ZUV2ZW50OiBudWxsLFxuICAgIHVzZWRFdmVudElkczogW10sXG4gICAgbGFzdFR1cm5TdW1tYXJ5OiBudWxsLFxuICAgIHZpY3Rvcnk6IG51bGwsXG4gICAgcGF1c2VkOiBmYWxzZSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGNQcm92aW5jZUluY29tZShcbiAgcDogUHJvdmluY2VTdGF0ZSxcbiAgYXRsYW50aWNTaGlmdFBjdDogbnVtYmVyXG4pOiB7IHRheDogbnVtYmVyOyBvdmVybGFuZDogbnVtYmVyOyBtYXJpdGltZTogbnVtYmVyOyB0b3RhbDogbnVtYmVyIH0ge1xuICBpZiAocC51cHJpc2luZykge1xuICAgIHJldHVybiB7IHRheDogMCwgb3ZlcmxhbmQ6IDAsIG1hcml0aW1lOiAwLCB0b3RhbDogMCB9O1xuICB9XG4gIGNvbnN0IHByb3NwZXJpdHlGYWN0b3IgPSAwLjU1ICsgKHAucHJvc3Blcml0eSAvIDEwMCkgKiAwLjY1O1xuICBjb25zdCBjaGFydGVyVGF4Qm9udXMgPSBwLmNoYXJ0ZXIgPT09ICdjZW50cmFsaXplZCcgPyAxLjIgOiAwLjk2O1xuICBjb25zdCBjb3JydXB0aW9uUGVuYWx0eSA9IHAuY29ycnVwdFRheEZhcm0gPyAwLjcyIDogMS4wO1xuICBjb25zdCB0YXggPSBNYXRoLnJvdW5kKFxuICAgIHAuYmFzZVRheCAqIFRBWF9GQVJNX01VTFRJUExJRVJbcC50YXhGYXJtXSAqIHByb3NwZXJpdHlGYWN0b3IgKiBjaGFydGVyVGF4Qm9udXMgKiBjb3JydXB0aW9uUGVuYWx0eVxuICApO1xuXG4gIGNvbnN0IG92ZXJsYW5kRmFjdG9yID0gMSAtIGF0bGFudGljU2hpZnRQY3QgLyAxMDA7XG4gIGNvbnN0IGJsb2NrYWRlRmFjdG9yID0gcC5ibG9ja2FkZVR1cm5zID4gMCA/IDAuMyA6IDEuMDtcbiAgY29uc3Qgb3ZlcmxhbmQgPSBNYXRoLnJvdW5kKHAuYmFzZU92ZXJsYW5kVHJhZGUgKiBvdmVybGFuZEZhY3RvciAqIHByb3NwZXJpdHlGYWN0b3IgKiBibG9ja2FkZUZhY3Rvcik7XG5cbiAgY29uc3QgcG9ydEJvbnVzID0gcC5wb3J0TW9kZXJuaXplZCA/IDEuOSA6IDEuMDtcbiAgY29uc3QgbWFyaXRpbWUgPSBNYXRoLnJvdW5kKHAuYmFzZU1hcml0aW1lVHJhZGUgKiBwb3J0Qm9udXMgKiBwcm9zcGVyaXR5RmFjdG9yICogYmxvY2thZGVGYWN0b3IpO1xuXG4gIHJldHVybiB7IHRheCwgb3ZlcmxhbmQsIG1hcml0aW1lLCB0b3RhbDogdGF4ICsgb3ZlcmxhbmQgKyBtYXJpdGltZSB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY1Byb2plY3RlZEVjb25vbXkoc3RhdGU6IEVtcGlyZUdhbWVTdGF0ZSk6IHtcbiAgdGF4SW5jb21lOiBudW1iZXI7XG4gIG92ZXJsYW5kSW5jb21lOiBudW1iZXI7XG4gIG1hcml0aW1lSW5jb21lOiBudW1iZXI7XG4gIHRyYWRlSW5jb21lOiBudW1iZXI7XG4gIHVwa2VlcDogbnVtYmVyO1xuICBuZXRHb2xkOiBudW1iZXI7XG59IHtcbiAgbGV0IHRheEluY29tZSA9IDA7XG4gIGxldCBvdmVybGFuZEluY29tZSA9IDA7XG4gIGxldCBtYXJpdGltZUluY29tZSA9IDA7XG4gIGxldCBiYXR0ZXJpZXMgPSAwO1xuICBsZXQgcG9ydHMgPSAwO1xuXG4gIGZvciAoY29uc3QgcCBvZiBzdGF0ZS5wcm92aW5jZXMpIHtcbiAgICBjb25zdCBpbmMgPSBjYWxjUHJvdmluY2VJbmNvbWUocCwgc3RhdGUuYXRsYW50aWNTaGlmdFBjdCk7XG4gICAgdGF4SW5jb21lICs9IGluYy50YXg7XG4gICAgb3ZlcmxhbmRJbmNvbWUgKz0gaW5jLm92ZXJsYW5kO1xuICAgIG1hcml0aW1lSW5jb21lICs9IGluYy5tYXJpdGltZTtcbiAgICBpZiAocC5hcnRpbGxlcnlCYXR0ZXJ5KSBiYXR0ZXJpZXMgKz0gMTtcbiAgICBpZiAocC5wb3J0TW9kZXJuaXplZCkgcG9ydHMgKz0gMTtcbiAgfVxuXG4gIGNvbnN0IHVwa2VlcCA9IDM5NSArIGJhdHRlcmllcyAqIDEwICsgcG9ydHMgKiA2ICsgTWF0aC5yb3VuZChzdGF0ZS5hcnRpbGxlcnlTdHJlbmd0aCAqIDAuNjUpO1xuICBjb25zdCB0cmFkZUluY29tZSA9IG92ZXJsYW5kSW5jb21lICsgbWFyaXRpbWVJbmNvbWU7XG4gIGNvbnN0IG5ldEdvbGQgPSB0YXhJbmNvbWUgKyB0cmFkZUluY29tZSAtIHVwa2VlcDtcblxuICByZXR1cm4geyB0YXhJbmNvbWUsIG92ZXJsYW5kSW5jb21lLCBtYXJpdGltZUluY29tZSwgdHJhZGVJbmNvbWUsIHVwa2VlcCwgbmV0R29sZCB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0UHJvdmluY2Uoc3RhdGU6IEVtcGlyZUdhbWVTdGF0ZSwgaWQ6IHN0cmluZyB8IG51bGwpOiBQcm92aW5jZVN0YXRlIHwgbnVsbCB7XG4gIGlmICghaWQpIHJldHVybiBudWxsO1xuICByZXR1cm4gc3RhdGUucHJvdmluY2VzLmZpbmQoKHApID0+IHAuaWQgPT09IGlkKSA/PyBudWxsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0VGF4RmFybShcbiAgc3RhdGU6IEVtcGlyZUdhbWVTdGF0ZSxcbiAgcHJvdmluY2VJZDogc3RyaW5nLFxuICBsZXZlbDogVGF4RmFybUxldmVsXG4pOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gIGNvbnN0IHAgPSBnZXRQcm92aW5jZShzdGF0ZSwgcHJvdmluY2VJZCk7XG4gIGlmICghcCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnUHJvdmluY2Ugbm90IGZvdW5kLicgfTtcbiAgaWYgKHAudGF4RmFybSA9PT0gbGV2ZWwpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ1RheCBmYXJtIGFscmVhZHkgYXQgdGhpcyBsZXZlbC4nIH07XG4gIGNvbnN0IHByZXYgPSBwLnRheEZhcm07XG4gIHAudGF4RmFybSA9IGxldmVsO1xuICBpZiAobGV2ZWwgPiBwcmV2KSB7XG4gICAgcC5sb3lhbHR5ID0gY2xhbXAocC5sb3lhbHR5IC0gMywgMCwgMTAwKTtcbiAgfSBlbHNlIHtcbiAgICBwLmxveWFsdHkgPSBjbGFtcChwLmxveWFsdHkgKyAzLCAwLCAxMDApO1xuICAgIGlmIChsZXZlbCA8PSAxKSBwLmNvcnJ1cHRUYXhGYXJtID0gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBVcGRhdGVkICR7cC5uYW1lfSB0YXggZmFybS5gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRDaGFydGVyKFxuICBzdGF0ZTogRW1waXJlR2FtZVN0YXRlLFxuICBwcm92aW5jZUlkOiBzdHJpbmcsXG4gIGNoYXJ0ZXI6IENoYXJ0ZXJUeXBlXG4pOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gIGNvbnN0IHAgPSBnZXRQcm92aW5jZShzdGF0ZSwgcHJvdmluY2VJZCk7XG4gIGlmICghcCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnUHJvdmluY2Ugbm90IGZvdW5kLicgfTtcbiAgaWYgKHAuY2hhcnRlciA9PT0gY2hhcnRlcikgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnQ2hhcnRlciBhbHJlYWR5IGFjdGl2ZS4nIH07XG4gIHAuY2hhcnRlciA9IGNoYXJ0ZXI7XG4gIGlmIChjaGFydGVyID09PSAndG9sZXJhbnQnKSB7XG4gICAgcC5sb3lhbHR5ID0gY2xhbXAocC5sb3lhbHR5ICsgNiwgMCwgMTAwKTtcbiAgICBzdGF0ZS5zdGFiaWxpdHkgPSBjbGFtcChzdGF0ZS5zdGFiaWxpdHkgKyAyLCAwLCAxMDApO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBgU2VhbGVkIFRvbGVyYW50IE1pbGxldCBDaGFydGVyIGluICR7cC5uYW1lfS5gIH07XG4gIH0gZWxzZSB7XG4gICAgcC5sb3lhbHR5ID0gY2xhbXAocC5sb3lhbHR5IC0gNiwgMCwgMTAwKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogYEltcG9zZWQgQ2VudHJhbGl6ZWQgRGVjcmVlIGluICR7cC5uYW1lfS5gIH07XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1vZGVybml6ZVBvcnQoXG4gIHN0YXRlOiBFbXBpcmVHYW1lU3RhdGUsXG4gIHByb3ZpbmNlSWQ6IHN0cmluZ1xuKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICBjb25zdCBwID0gZ2V0UHJvdmluY2Uoc3RhdGUsIHByb3ZpbmNlSWQpO1xuICBpZiAoIXApIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ1Byb3ZpbmNlIG5vdCBmb3VuZC4nIH07XG4gIGlmICghcC5jb2FzdGFsKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGAke3AubmFtZX0gaXMgbGFuZGxvY2tlZC5gIH07XG4gIGlmIChwLnBvcnRNb2Rlcm5pemVkKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdUcmFkZSBwb3J0IGFscmVhZHkgbW9kZXJuaXplZC4nIH07XG4gIGlmIChwLnVwcmlzaW5nKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdQYWNpZnkgdXByaXNpbmcgYmVmb3JlIG1vZGVybml6aW5nLicgfTtcbiAgaWYgKHN0YXRlLnRyZWFzdXJ5IDwgQ09TVFMubW9kZXJuaXplUG9ydCkge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYFJlcXVpcmVzICR7Q09TVFMubW9kZXJuaXplUG9ydH0gR29sZC5gIH07XG4gIH1cbiAgc3RhdGUudHJlYXN1cnkgLT0gQ09TVFMubW9kZXJuaXplUG9ydDtcbiAgcC5wb3J0TW9kZXJuaXplZCA9IHRydWU7XG4gIHAucHJvc3Blcml0eSA9IGNsYW1wKHAucHJvc3Blcml0eSArIDgsIDAsIDEwMCk7XG4gIHAubG95YWx0eSA9IGNsYW1wKHAubG95YWx0eSArIDUsIDAsIDEwMCk7XG4gIHN0YXRlLnNjb3JlICs9IDEyMDtcbiAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBNb2Rlcm5pemVkIG1hcml0aW1lIHRyYWRlIHBvcnQgaW4gJHtwLm5hbWV9IWAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1vZGVybml6ZUFydGlsbGVyeShcbiAgc3RhdGU6IEVtcGlyZUdhbWVTdGF0ZSxcbiAgcHJvdmluY2VJZDogc3RyaW5nXG4pOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gIGNvbnN0IHAgPSBnZXRQcm92aW5jZShzdGF0ZSwgcHJvdmluY2VJZCk7XG4gIGlmICghcCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnUHJvdmluY2Ugbm90IGZvdW5kLicgfTtcbiAgaWYgKHAuYXJ0aWxsZXJ5QmF0dGVyeSkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnRnJvbnRpZXIgYXJ0aWxsZXJ5IGJhdHRlcnkgYWxyZWFkeSBzdGF0aW9uZWQuJyB9O1xuICBpZiAocC51cHJpc2luZykgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnUGFjaWZ5IHVwcmlzaW5nIGJlZm9yZSBmb3J0aWZ5aW5nLicgfTtcbiAgaWYgKHN0YXRlLnRyZWFzdXJ5IDwgQ09TVFMubW9kZXJuaXplQXJ0aWxsZXJ5KSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgUmVxdWlyZXMgJHtDT1NUUy5tb2Rlcm5pemVBcnRpbGxlcnl9IEdvbGQuYCB9O1xuICB9XG4gIHN0YXRlLnRyZWFzdXJ5IC09IENPU1RTLm1vZGVybml6ZUFydGlsbGVyeTtcbiAgcC5hcnRpbGxlcnlCYXR0ZXJ5ID0gdHJ1ZTtcbiAgc3RhdGUuYXJ0aWxsZXJ5U3RyZW5ndGggPSBjbGFtcChzdGF0ZS5hcnRpbGxlcnlTdHJlbmd0aCArIDE1LCAwLCAxMDApO1xuICBpZiAocC5mb3JlaWduTWVkZGxpbmcpIHtcbiAgICBwLmZvcmVpZ25NZWRkbGluZyA9IGZhbHNlO1xuICB9XG4gIHN0YXRlLnNjb3JlICs9IDEyMDtcbiAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBFc3RhYmxpc2hlZCBJbXBlcmlhbCBBcnRpbGxlcnkgQmF0dGVyeSBpbiAke3AubmFtZX0hYCB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGVwbG95Q292ZXJ0SW50cmlndWUoXG4gIHN0YXRlOiBFbXBpcmVHYW1lU3RhdGUsXG4gIHByb3ZpbmNlSWQ6IHN0cmluZ1xuKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICBjb25zdCBwID0gZ2V0UHJvdmluY2Uoc3RhdGUsIHByb3ZpbmNlSWQpO1xuICBpZiAoIXApIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ1Byb3ZpbmNlIG5vdCBmb3VuZC4nIH07XG4gIGlmICghcC5mb3JlaWduTWVkZGxpbmcpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ05vIGZvcmVpZ24gbWVkZGxpbmcgZGV0ZWN0ZWQgaGVyZS4nIH07XG4gIGlmIChzdGF0ZS50cmVhc3VyeSA8IENPU1RTLmNvdmVydEludHJpZ3VlKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgUmVxdWlyZXMgJHtDT1NUUy5jb3ZlcnRJbnRyaWd1ZX0gR29sZC5gIH07XG4gIH1cbiAgc3RhdGUudHJlYXN1cnkgLT0gQ09TVFMuY292ZXJ0SW50cmlndWU7XG4gIHAuZm9yZWlnbk1lZGRsaW5nID0gZmFsc2U7XG4gIHAubG95YWx0eSA9IGNsYW1wKHAubG95YWx0eSArIDEwLCAwLCAxMDApO1xuICBzdGF0ZS5zdGFiaWxpdHkgPSBjbGFtcChzdGF0ZS5zdGFiaWxpdHkgKyA0LCAwLCAxMDApO1xuICBzdGF0ZS5zY29yZSArPSA5MDtcbiAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBSZWdpb25hbCBwcm94aWVzIGV4cGVsbGVkIGZvcmVpZ24gYWdlbnRzIGZyb20gJHtwLm5hbWV9IWAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVVcHJpc2luZyhcbiAgc3RhdGU6IEVtcGlyZUdhbWVTdGF0ZSxcbiAgcHJvdmluY2VJZDogc3RyaW5nLFxuICBhY3Rpb246IFVwcmlzaW5nQWN0aW9uXG4pOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmc7IHNmeDogJ3NlYWwnIHwgJ2Nhbm5vbicgfCAnc2Nyb2xsJyB9IHtcbiAgY29uc3QgcCA9IGdldFByb3ZpbmNlKHN0YXRlLCBwcm92aW5jZUlkKTtcbiAgaWYgKCFwKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdQcm92aW5jZSBub3QgZm91bmQuJywgc2Z4OiAnc2VhbCcgfTtcbiAgaWYgKCFwLnVwcmlzaW5nKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdQcm92aW5jZSBpcyBub3QgaW4gdXByaXNpbmcuJywgc2Z4OiAnc2VhbCcgfTtcblxuICBpZiAoYWN0aW9uID09PSAnZW52b3lzJykge1xuICAgIGlmIChzdGF0ZS50cmVhc3VyeSA8IENPU1RTLnNlbmRFbnZveXMpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYFJlcXVpcmVzICR7Q09TVFMuc2VuZEVudm95c30gR29sZC5gLCBzZng6ICdzZWFsJyB9O1xuICAgIH1cbiAgICBzdGF0ZS50cmVhc3VyeSAtPSBDT1NUUy5zZW5kRW52b3lzO1xuICAgIHAudXByaXNpbmcgPSBmYWxzZTtcbiAgICBwLmJsb2NrYWRlVHVybnMgPSAwO1xuICAgIHAubG95YWx0eSA9IGNsYW1wKHAubG95YWx0eSArIDM1LCAwLCAxMDApO1xuICAgIHAuY2hhcnRlciA9ICd0b2xlcmFudCc7XG4gICAgc3RhdGUuc3RhYmlsaXR5ID0gY2xhbXAoc3RhdGUuc3RhYmlsaXR5ICsgNSwgMCwgMTAwKTtcbiAgICBzdGF0ZS5zY29yZSArPSAxMDA7XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiB0cnVlLFxuICAgICAgbWVzc2FnZTogYERpcGxvbWF0aWMgZW52b3lzIHJlc3RvcmVkIHBlYWNlZnVsIGhhcm1vbnkgaW4gJHtwLm5hbWV9LmAsXG4gICAgICBzZng6ICdzZWFsJyxcbiAgICB9O1xuICB9XG5cbiAgaWYgKGFjdGlvbiA9PT0gJ2FydGlsbGVyeScpIHtcbiAgICBpZiAoc3RhdGUuYXJ0aWxsZXJ5U3RyZW5ndGggPCBDT1NUUy5tYXJjaEFydGlsbGVyeVJlcSkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgb2s6IGZhbHNlLFxuICAgICAgICBtZXNzYWdlOiBgUmVxdWlyZXMgQXJ0aWxsZXJ5IFN0cmVuZ3RoIFx1MjI2NSAke0NPU1RTLm1hcmNoQXJ0aWxsZXJ5UmVxfS5gLFxuICAgICAgICBzZng6ICdzZWFsJyxcbiAgICAgIH07XG4gICAgfVxuICAgIGlmIChzdGF0ZS50cmVhc3VyeSA8IENPU1RTLm1hcmNoQXJ0aWxsZXJ5Q29zdCkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgUmVxdWlyZXMgJHtDT1NUUy5tYXJjaEFydGlsbGVyeUNvc3R9IEdvbGQuYCwgc2Z4OiAnc2VhbCcgfTtcbiAgICB9XG4gICAgc3RhdGUudHJlYXN1cnkgLT0gQ09TVFMubWFyY2hBcnRpbGxlcnlDb3N0O1xuICAgIHN0YXRlLmFydGlsbGVyeVN0cmVuZ3RoID0gY2xhbXAoc3RhdGUuYXJ0aWxsZXJ5U3RyZW5ndGggLSA4LCAwLCAxMDApO1xuICAgIHAudXByaXNpbmcgPSBmYWxzZTtcbiAgICBwLmJsb2NrYWRlVHVybnMgPSAwO1xuICAgIHAubG95YWx0eSA9IGNsYW1wKHAubG95YWx0eSArIDI0LCAwLCAxMDApO1xuICAgIHAucHJvc3Blcml0eSA9IGNsYW1wKHAucHJvc3Blcml0eSAtIDE0LCAyMCwgMTAwKTtcbiAgICBzdGF0ZS5zY29yZSArPSA3NTtcbiAgICByZXR1cm4ge1xuICAgICAgb2s6IHRydWUsXG4gICAgICBtZXNzYWdlOiBgSW1wZXJpYWwgYXJ0aWxsZXJ5IGNydXNoZWQgdGhlIHJlYmVsbGlvbiBpbiAke3AubmFtZX0sIHNjYXJyaW5nIGxvY2FsIHByb3NwZXJpdHkuYCxcbiAgICAgIHNmeDogJ2Nhbm5vbicsXG4gICAgfTtcbiAgfVxuXG4gIC8vIEVjb25vbWljIGJsb2NrYWRlXG4gIGlmIChzdGF0ZS50cmVhc3VyeSA8IENPU1RTLmVjb25vbWljQmxvY2thZGUpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBSZXF1aXJlcyAke0NPU1RTLmVjb25vbWljQmxvY2thZGV9IEdvbGQuYCwgc2Z4OiAnc2VhbCcgfTtcbiAgfVxuICBpZiAocC5ibG9ja2FkZVR1cm5zID4gMCkge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYCR7cC5uYW1lfSBpcyBhbHJlYWR5IHVuZGVyIGVjb25vbWljIGJsb2NrYWRlLmAsIHNmeDogJ3Njcm9sbCcgfTtcbiAgfVxuICBzdGF0ZS50cmVhc3VyeSAtPSBDT1NUUy5lY29ub21pY0Jsb2NrYWRlO1xuICBwLmJsb2NrYWRlVHVybnMgPSAyO1xuICBwLmxveWFsdHkgPSBjbGFtcChwLmxveWFsdHkgKyAxMCwgMCwgMTAwKTtcbiAgcmV0dXJuIHtcbiAgICBvazogdHJ1ZSxcbiAgICBtZXNzYWdlOiBgRW5mb3JjZWQgZWNvbm9taWMgYmxvY2thZGUgb24gJHtwLm5hbWV9OyByZWJlbGxpb24gd2lsbCBzdGFydmUgb3V0IG92ZXIgMiB0dXJucy5gLFxuICAgIHNmeDogJ3Njcm9sbCcsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBldmFsdWF0ZUVuZGdhbWUoc3RhdGU6IEVtcGlyZUdhbWVTdGF0ZSwgd29uOiBib29sZWFuLCByZWFzb246IHN0cmluZyk6IFZpY3RvcnlFdmFsdWF0aW9uIHtcbiAgY29uc3QgbW9kZXJuaXplZFBvcnRzID0gc3RhdGUucHJvdmluY2VzLmZpbHRlcigocCkgPT4gcC5wb3J0TW9kZXJuaXplZCkubGVuZ3RoO1xuICBjb25zdCBhcnRpbGxlcnlCYXR0ZXJpZXMgPSBzdGF0ZS5wcm92aW5jZXMuZmlsdGVyKChwKSA9PiBwLmFydGlsbGVyeUJhdHRlcnkpLmxlbmd0aDtcbiAgY29uc3QgdG9sZXJhbnRQcm92aW5jZXMgPSBzdGF0ZS5wcm92aW5jZXMuZmlsdGVyKChwKSA9PiBwLmNoYXJ0ZXIgPT09ICd0b2xlcmFudCcpLmxlbmd0aDtcbiAgY29uc3QgYXZnTG95YWx0eSA9XG4gICAgc3RhdGUucHJvdmluY2VzLnJlZHVjZSgoc3VtLCBwKSA9PiBzdW0gKyBwLmxveWFsdHksIDApIC8gc3RhdGUucHJvdmluY2VzLmxlbmd0aDtcblxuICBjb25zdCBsZWdpdGltYWN5U2NvcmUgPSBNYXRoLnJvdW5kKFxuICAgIHN0YXRlLnN0YWJpbGl0eSAqIDggK1xuICAgICAgYXZnTG95YWx0eSAqIDYgK1xuICAgICAgbW9kZXJuaXplZFBvcnRzICogMTYwICtcbiAgICAgIGFydGlsbGVyeUJhdHRlcmllcyAqIDEyMCArXG4gICAgICB0b2xlcmFudFByb3ZpbmNlcyAqIDU1ICtcbiAgICAgIE1hdGgubWF4KDAsIHN0YXRlLnRyZWFzdXJ5KSAqIDEuNVxuICApO1xuXG4gIGxldCBncmFkZTogVmljdG9yeUV2YWx1YXRpb25bJ2dyYWRlJ10gPSAnRic7XG4gIGlmICh3b24pIHtcbiAgICBpZiAobGVnaXRpbWFjeVNjb3JlID49IDE4NTApIGdyYWRlID0gJ1MnO1xuICAgIGVsc2UgaWYgKGxlZ2l0aW1hY3lTY29yZSA+PSAxNTAwKSBncmFkZSA9ICdBJztcbiAgICBlbHNlIGlmIChsZWdpdGltYWN5U2NvcmUgPj0gMTE1MCkgZ3JhZGUgPSAnQic7XG4gICAgZWxzZSBncmFkZSA9ICdDJztcbiAgfVxuXG4gIHN0YXRlLnNjb3JlID0gTWF0aC5tYXgoc3RhdGUuc2NvcmUsIGxlZ2l0aW1hY3lTY29yZSk7XG4gIHJldHVybiB7XG4gICAgd29uLFxuICAgIHJlYXNvbixcbiAgICBncmFkZSxcbiAgICBsZWdpdGltYWN5U2NvcmUsXG4gICAgbW9kZXJuaXplZFBvcnRzLFxuICAgIGFydGlsbGVyeUJhdHRlcmllcyxcbiAgICB0b2xlcmFudFByb3ZpbmNlcyxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkdmFuY2VUdXJuKHN0YXRlOiBFbXBpcmVHYW1lU3RhdGUpOiBUdXJuU3VtbWFyeSB7XG4gIGNvbnN0IGVjb24gPSBjYWxjUHJvamVjdGVkRWNvbm9teShzdGF0ZSk7XG4gIGNvbnN0IGhlYWRsaW5lczogc3RyaW5nW10gPSBbXTtcblxuICBzdGF0ZS50cmVhc3VyeSArPSBlY29uLm5ldEdvbGQ7XG5cbiAgbGV0IHN0YWJpbGl0eURlbHRhID0gMDtcbiAgbGV0IGFjdGl2ZVVwcmlzaW5ncyA9IDA7XG5cbiAgZm9yIChjb25zdCBwIG9mIHN0YXRlLnByb3ZpbmNlcykge1xuICAgIHAuYWN0ZWRUaGlzVHVybiA9IGZhbHNlO1xuICAgIGxldCBsb3lhbHR5RGVsdGEgPSBUQVhfRkFSTV9MT1lBTFRZX0RFTFRBW3AudGF4RmFybV07XG5cbiAgICAvLyBDaGFydGVyIGVmZmVjdHNcbiAgICBpZiAocC5jaGFydGVyID09PSAndG9sZXJhbnQnKSB7XG4gICAgICBsb3lhbHR5RGVsdGEgKz0gNDtcbiAgICB9IGVsc2Uge1xuICAgICAgbG95YWx0eURlbHRhIC09IDU7XG4gICAgfVxuXG4gICAgLy8gRm9yZWlnbiBtZWRkbGluZyBlcm9zaW9uXG4gICAgaWYgKHAuZm9yZWlnbk1lZGRsaW5nKSB7XG4gICAgICBsb3lhbHR5RGVsdGEgLT0gNztcbiAgICAgIHN0YWJpbGl0eURlbHRhIC09IDI7XG4gICAgfVxuXG4gICAgLy8gQ29ycnVwdGlvbiBjaGVjayBmb3IgaGlnaCB0YXggZmFybXNcbiAgICBpZiAocC50YXhGYXJtID49IDIgJiYgIXAuY29ycnVwdFRheEZhcm0pIHtcbiAgICAgIGNvbnN0IGNoYW5jZSA9IHAudGF4RmFybSA9PT0gMyA/IDAuNTUgOiAwLjI1O1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCBjaGFuY2UpIHtcbiAgICAgICAgcC5jb3JydXB0VGF4RmFybSA9IHRydWU7XG4gICAgICAgIGhlYWRsaW5lcy5wdXNoKGBUYXgtZmFybSBjb3JydXB0aW9uIGVydXB0ZWQgaW4gJHtwLm5hbWV9LCBzaXBob25pbmcgcmV2ZW51ZSBhbmQgYW5nZXJpbmcgbG9jYWxzLmApO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAocC5jb3JydXB0VGF4RmFybSkge1xuICAgICAgbG95YWx0eURlbHRhIC09IDU7XG4gICAgfVxuXG4gICAgLy8gQmxvY2thZGUgcmVzb2x1dGlvblxuICAgIGlmIChwLmJsb2NrYWRlVHVybnMgPiAwKSB7XG4gICAgICBwLmJsb2NrYWRlVHVybnMgLT0gMTtcbiAgICAgIGxveWFsdHlEZWx0YSArPSAxNjtcbiAgICAgIHAucHJvc3Blcml0eSA9IGNsYW1wKHAucHJvc3Blcml0eSAtIDQsIDIwLCAxMDApO1xuICAgICAgaWYgKHAuYmxvY2thZGVUdXJucyA9PT0gMCAmJiBwLnVwcmlzaW5nKSB7XG4gICAgICAgIHAudXByaXNpbmcgPSBmYWxzZTtcbiAgICAgICAgcC5sb3lhbHR5ID0gY2xhbXAoTWF0aC5tYXgocC5sb3lhbHR5ICsgMTgsIDM4KSwgMCwgMTAwKTtcbiAgICAgICAgaGVhZGxpbmVzLnB1c2goYEVjb25vbWljIGJsb2NrYWRlIHBhY2lmaWVkIHRoZSB1cHJpc2luZyBpbiAke3AubmFtZX0uYCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcC5sb3lhbHR5ID0gY2xhbXAocC5sb3lhbHR5ICsgbG95YWx0eURlbHRhLCAwLCAxMDApO1xuXG4gICAgLy8gUHJvc3Blcml0eSBkcmlmdFxuICAgIGlmICghcC51cHJpc2luZyAmJiBwLmNoYXJ0ZXIgPT09ICd0b2xlcmFudCcgJiYgcC50YXhGYXJtIDw9IDEpIHtcbiAgICAgIHAucHJvc3Blcml0eSA9IGNsYW1wKHAucHJvc3Blcml0eSArIDIsIDIwLCAxMDApO1xuICAgIH0gZWxzZSBpZiAocC50YXhGYXJtID09PSAzKSB7XG4gICAgICBwLnByb3NwZXJpdHkgPSBjbGFtcChwLnByb3NwZXJpdHkgLSAzLCAyMCwgMTAwKTtcbiAgICB9XG5cbiAgICAvLyBVcHJpc2luZyBjaGVja1xuICAgIGlmICghcC51cHJpc2luZyAmJiBwLmxveWFsdHkgPCAyNSkge1xuICAgICAgcC51cHJpc2luZyA9IHRydWU7XG4gICAgICBoZWFkbGluZXMucHVzaChgVVBSSVNJTkchICR7cC5uYW1lfSBoYXMgcmlzZW4gaW4gcmViZWxsaW9uIG92ZXIgcGx1bW1ldGluZyBsb3lhbHR5IWApO1xuICAgIH1cblxuICAgIGlmIChwLnVwcmlzaW5nKSB7XG4gICAgICBhY3RpdmVVcHJpc2luZ3MgKz0gMTtcbiAgICAgIHN0YWJpbGl0eURlbHRhIC09IDc7XG4gICAgfVxuICB9XG5cbiAgLy8gU3RhYmlsaXR5IGFkanVzdG1lbnQgZnJvbSBoYXJtb255ICYgdHJlYXN1cnlcbiAgY29uc3QgYXZnTG95YWx0eSA9XG4gICAgc3RhdGUucHJvdmluY2VzLnJlZHVjZSgoc3VtLCBwKSA9PiBzdW0gKyBwLmxveWFsdHksIDApIC8gc3RhdGUucHJvdmluY2VzLmxlbmd0aDtcbiAgaWYgKGF2Z0xveWFsdHkgPj0gNjggJiYgYWN0aXZlVXByaXNpbmdzID09PSAwKSB7XG4gICAgc3RhYmlsaXR5RGVsdGEgKz0gMztcbiAgfSBlbHNlIGlmIChhdmdMb3lhbHR5IDwgNDUpIHtcbiAgICBzdGFiaWxpdHlEZWx0YSAtPSA0O1xuICB9XG4gIGlmIChzdGF0ZS50cmVhc3VyeSA8IDApIHtcbiAgICBzdGFiaWxpdHlEZWx0YSAtPSA2O1xuICAgIGhlYWRsaW5lcy5wdXNoKCdJbXBlcmlhbCB0cmVhc3VyeSBpcyBpbiBkZWZpY2l0ISBDcmVkaXRvcnMgYW5kIHJlZ2ltZW50cyBncm93IHJlc3RsZXNzLicpO1xuICB9XG5cbiAgc3RhdGUuc3RhYmlsaXR5ID0gY2xhbXAoc3RhdGUuc3RhYmlsaXR5ICsgc3RhYmlsaXR5RGVsdGEsIDAsIDEwMCk7XG5cbiAgLy8gQWR2YW5jZSB0dXJuICYgeWVhclxuICBzdGF0ZS50dXJuICs9IDE7XG4gIHN0YXRlLnllYXIgPSBTVEFSVF9ZRUFSICsgKHN0YXRlLnR1cm4gLSAxKSAqIFlFQVJTX1BFUl9UVVJOO1xuXG4gIC8vIEVzY2FsYXRlIEF0bGFudGljIG9jZWFuIHRyYWRlIHNoaWZ0ICg1JSAtPiA2NSUpXG4gIHN0YXRlLmF0bGFudGljU2hpZnRQY3QgPSBjbGFtcCg1ICsgKHN0YXRlLnR1cm4gLSAxKSAqIDUgKyAoc3RhdGUudHVybiA+IDUgPyA1IDogMCksIDUsIDY1KTtcblxuICAvLyBTcGF3biBvY2Nhc2lvbmFsIGZvcmVpZ24gbWVkZGxpbmcgb24gdW5kZWZlbmRlZCBmcm9udGllcnNcbiAgY29uc3QgY2FuZGlkYXRlcyA9IHN0YXRlLnByb3ZpbmNlcy5maWx0ZXIoXG4gICAgKHApID0+ICFwLmZvcmVpZ25NZWRkbGluZyAmJiAhcC51cHJpc2luZyAmJiAhcC5hcnRpbGxlcnlCYXR0ZXJ5ICYmIChwLmZyb250aWVyIHx8IHN0YXRlLnR1cm4gPj0gNSlcbiAgKTtcbiAgaWYgKGNhbmRpZGF0ZXMubGVuZ3RoID4gMCAmJiBzdGF0ZS50dXJuICUgMiA9PT0gMSAmJiBzdGF0ZS5hcnRpbGxlcnlTdHJlbmd0aCA8IDgwKSB7XG4gICAgY29uc3QgdGFyZ2V0ID0gY2FuZGlkYXRlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBjYW5kaWRhdGVzLmxlbmd0aCldO1xuICAgIHRhcmdldC5mb3JlaWduTWVkZGxpbmcgPSB0cnVlO1xuICAgIGhlYWRsaW5lcy5wdXNoKGBGb3JlaWduIGVudm95cyBhcmUgc293aW5nIGNvdmVydCBtZWRkbGluZyBpbiAke3RhcmdldC5uYW1lfSFgKTtcbiAgfVxuXG4gIC8vIFNjb3JlIGFjY3VtdWxhdGlvblxuICBzdGF0ZS5zY29yZSArPSBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKHN0YXRlLnN0YWJpbGl0eSAqIDIgKyBlY29uLnRyYWRlSW5jb21lICogMC41KSk7XG5cbiAgLy8gQ2hlY2sgZGVmZWF0IGNvbmRpdGlvbnNcbiAgaWYgKHN0YXRlLnN0YWJpbGl0eSA8PSAwKSB7XG4gICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICBzdGF0ZS52aWN0b3J5ID0gZXZhbHVhdGVFbmRnYW1lKFxuICAgICAgc3RhdGUsXG4gICAgICBmYWxzZSxcbiAgICAgICdJbXBlcmlhbCBTdGFiaWxpdHkgY29sbGFwc2VkIHRvIHplcm8gYXMgcHJvdmluY2lhbCB1bnJlc3Qgb3ZlcndoZWxtZWQgdGhlIERpdmFuLidcbiAgICApO1xuICB9IGVsc2UgaWYgKHN0YXRlLnRyZWFzdXJ5IDwgLTEwMCkge1xuICAgIHN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgc3RhdGUudmljdG9yeSA9IGV2YWx1YXRlRW5kZ2FtZShcbiAgICAgIHN0YXRlLFxuICAgICAgZmFsc2UsXG4gICAgICAnVGhlIEltcGVyaWFsIFRyZWFzdXJ5IGZlbGwgaW50byBydWlub3VzIGJhbmtydXB0Y3kgKC0xMDAgR29sZCksIGhhbHRpbmcgc3RhdGUgZ292ZXJuYW5jZS4nXG4gICAgKTtcbiAgfSBlbHNlIGlmIChzdGF0ZS50dXJuID4gc3RhdGUubWF4VHVybnMpIHtcbiAgICBzdGF0ZS50dXJuID0gc3RhdGUubWF4VHVybnM7XG4gICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICBzdGF0ZS52aWN0b3J5ID0gZXZhbHVhdGVFbmRnYW1lKFxuICAgICAgc3RhdGUsXG4gICAgICB0cnVlLFxuICAgICAgJ1lvdSBzdGVlcmVkIHRoZSB0aHJlZS1jb250aW5lbnQgZW1waXJlIHRocm91Z2ggYSBjZW50dXJ5IG9mIHNoaWZ0aW5nIHRyYWRlIHJvdXRlcyBhbmQgZnJvbnRpZXIgcml2YWxyaWVzISdcbiAgICApO1xuICB9IGVsc2Uge1xuICAgIC8vIFRyaWdnZXIgUGFsYWNlIERpdmFuIENvdXJ0IEV2ZW50IG9uIHR1cm5zIDIsIDQsIDYsIDgsIDEwLCAxMVxuICAgIGNvbnN0IGV2ZW50VHVybnMgPSBuZXcgU2V0KFsyLCA0LCA2LCA4LCAxMCwgMTFdKTtcbiAgICBpZiAoZXZlbnRUdXJucy5oYXMoc3RhdGUudHVybikpIHtcbiAgICAgIGNvbnN0IHVudXNlZCA9IENPVVJUX0VWRU5UUy5maWx0ZXIoKGUpID0+ICFzdGF0ZS51c2VkRXZlbnRJZHMuaW5jbHVkZXMoZS5pZCkpO1xuICAgICAgaWYgKHVudXNlZC5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IHBpY2tlZCA9IHVudXNlZFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiB1bnVzZWQubGVuZ3RoKV07XG4gICAgICAgIHN0YXRlLmFjdGl2ZUV2ZW50ID0gcGlja2VkO1xuICAgICAgICBzdGF0ZS51c2VkRXZlbnRJZHMucHVzaChwaWNrZWQuaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGlmIChoZWFkbGluZXMubGVuZ3RoID09PSAwKSB7XG4gICAgaGVhZGxpbmVzLnB1c2goXG4gICAgICBgWWVhciAke3N0YXRlLnllYXJ9IENFOiBJbXBlcmlhbCBzZWFscyBoZWxkIHN0ZWFkeSBhY3Jvc3MgYWxsIHRocmVlIGNvbnRpbmVudHMuYFxuICAgICk7XG4gIH1cblxuICBjb25zdCBzdW1tYXJ5OiBUdXJuU3VtbWFyeSA9IHtcbiAgICB0dXJuOiBzdGF0ZS50dXJuLFxuICAgIHllYXI6IHN0YXRlLnllYXIsXG4gICAgdGF4SW5jb21lOiBlY29uLnRheEluY29tZSxcbiAgICBvdmVybGFuZEluY29tZTogZWNvbi5vdmVybGFuZEluY29tZSxcbiAgICBtYXJpdGltZUluY29tZTogZWNvbi5tYXJpdGltZUluY29tZSxcbiAgICB1cGtlZXA6IGVjb24udXBrZWVwLFxuICAgIG5ldEdvbGQ6IGVjb24ubmV0R29sZCxcbiAgICBoZWFkbGluZXMsXG4gIH07XG4gIHN0YXRlLmxhc3RUdXJuU3VtbWFyeSA9IHN1bW1hcnk7XG4gIHJldHVybiBzdW1tYXJ5O1xufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBDT1NUUywgVEFYX0ZBUk1fTEFCRUxTIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IGNhbGNQcm9qZWN0ZWRFY29ub215LCBjYWxjUHJvdmluY2VJbmNvbWUsIGdldFByb3ZpbmNlIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgQ2hhcnRlclR5cGUsIEVtcGlyZUdhbWVTdGF0ZSwgVGF4RmFybUxldmVsLCBVcHJpc2luZ0FjdGlvbiB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFVpQ2FsbGJhY2tzIHtcbiAgb25TdGFydDogKCkgPT4gdm9pZDtcbiAgb25SZXN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblNlbGVjdFByb3ZpbmNlOiAoaWQ6IHN0cmluZyB8IG51bGwpID0+IHZvaWQ7XG4gIG9uU2V0VGF4RmFybTogKHByb3ZpbmNlSWQ6IHN0cmluZywgbGV2ZWw6IFRheEZhcm1MZXZlbCkgPT4gdm9pZDtcbiAgb25TZXRDaGFydGVyOiAocHJvdmluY2VJZDogc3RyaW5nLCBjaGFydGVyOiBDaGFydGVyVHlwZSkgPT4gdm9pZDtcbiAgb25Nb2Rlcm5pemVQb3J0OiAocHJvdmluY2VJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvbk1vZGVybml6ZUFydGlsbGVyeTogKHByb3ZpbmNlSWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgb25EZXBsb3lJbnRyaWd1ZTogKHByb3ZpbmNlSWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgb25SZXNvbHZlVXByaXNpbmc6IChwcm92aW5jZUlkOiBzdHJpbmcsIGFjdGlvbjogVXByaXNpbmdBY3Rpb24pID0+IHZvaWQ7XG4gIG9uRW5kVHVybjogKCkgPT4gdm9pZDtcbiAgb25DaG9vc2VFdmVudDogKGNob2ljZUlkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIERpdmFuVUkge1xuICBwcml2YXRlIGJ1czogRXZlbnRFbWl0dGVyO1xuICBwcml2YXRlIGdldFN0YXRlOiAoKSA9PiBFbXBpcmVHYW1lU3RhdGU7XG4gIHByaXZhdGUgY2I6IFVpQ2FsbGJhY2tzO1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJ1bGVzT3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIHNjZW5lUmVhZHkgPSBmYWxzZTtcblxuICAvLyBET00gcmVmc1xuICBwcml2YXRlIGh1ZEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYmFyJykhO1xuICBwcml2YXRlIGJvdHRvbUJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3R0b20tYmFyJykhO1xuICBwcml2YXRlIHZhbFRyZWFzdXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC10cmVhc3VyeScpITtcbiAgcHJpdmF0ZSB2YWxUcmVhc3VyeURlbHRhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC10cmVhc3VyeS1kZWx0YScpITtcbiAgcHJpdmF0ZSB2YWxTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXN0YWJpbGl0eScpITtcbiAgcHJpdmF0ZSBzdGFiaWxpdHlGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YWJpbGl0eS1maWxsJykhO1xuICBwcml2YXRlIHZhbEFydGlsbGVyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtYXJ0aWxsZXJ5JykhO1xuICBwcml2YXRlIHZhbFRyYWRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC10cmFkZScpITtcbiAgcHJpdmF0ZSB2YWxBdGxhbnRpYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtYXRsYW50aWMnKSE7XG4gIHByaXZhdGUgdmFsVHVybiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtdHVybicpITtcblxuICBwcml2YXRlIGJ0blJ1bGVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1ydWxlcycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5FbmRUdXJuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmQtdHVybicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGVuZFR1cm5TdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXR1cm4tc3ViJykhO1xuICBwcml2YXRlIGNyaXNpc1N1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLXN1bW1hcnknKSE7XG5cbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHByb3ZpbmNlRHJhd2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Byb3ZpbmNlLWRyYXdlcicpITtcbiAgcHJpdmF0ZSBwcm92aW5jZUJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJvdmluY2UtYm9keScpITtcbiAgcHJpdmF0ZSBidG5DbG9zZURyYXdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZHJhd2VyJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBldmVudE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LW1vZGFsJykhO1xuICBwcml2YXRlIGV2ZW50Q2F0ZWdvcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtY2F0ZWdvcnknKSE7XG4gIHByaXZhdGUgZXZlbnRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC10aXRsZScpITtcbiAgcHJpdmF0ZSBldmVudERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtZGVzYycpITtcbiAgcHJpdmF0ZSBldmVudENob2ljZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtY2hvaWNlcycpITtcblxuICBwcml2YXRlIHJ1bGVzTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncnVsZXMtbW9kYWwnKSE7XG4gIHByaXZhdGUgYnRuQ2xvc2VSdWxlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtcnVsZXMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGdhbWVvdmVyTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItbW9kYWwnKSE7XG4gIHByaXZhdGUgZ2FtZW92ZXJCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1iYWRnZScpITtcbiAgcHJpdmF0ZSBnYW1lb3ZlclRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLXRpdGxlJykhO1xuICBwcml2YXRlIGdhbWVvdmVyUmVhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLXJlYXNvbicpITtcbiAgcHJpdmF0ZSBnYW1lb3ZlclN0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLXN0YXRzJykhO1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRvYXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGl2YW4tdG9hc3QnKSE7XG5cbiAgY29uc3RydWN0b3IoYnVzOiBFdmVudEVtaXR0ZXIsIGdldFN0YXRlOiAoKSA9PiBFbXBpcmVHYW1lU3RhdGUsIGNiOiBVaUNhbGxiYWNrcykge1xuICAgIHRoaXMuYnVzID0gYnVzO1xuICAgIHRoaXMuZ2V0U3RhdGUgPSBnZXRTdGF0ZTtcbiAgICB0aGlzLmNiID0gY2I7XG5cbiAgICB0aGlzLmJpbmRTdGF0aWNFdmVudHMoKTtcbiAgICB0aGlzLmJ1cy5vbignc2NlbmVSZWFkeScsICgpID0+IHtcbiAgICAgIHRoaXMuc2NlbmVSZWFkeSA9IHRydWU7XG4gICAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgfSk7XG4gICAgdGhpcy5idXMub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyKCkpO1xuICAgIHRoaXMuYnVzLm9uKCd0b2FzdCcsIChtc2c6IHN0cmluZykgPT4gdGhpcy5zaG93VG9hc3QobXNnKSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU3RhdGljRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuc2NlbmVSZWFkeSkgcmV0dXJuO1xuICAgICAgdGhpcy5jYi5vblN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uUmVzdGFydCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5FbmRUdXJuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vbkVuZFR1cm4oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ2xvc2VEcmF3ZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uU2VsZWN0UHJvdmluY2UobnVsbCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJ1bGVzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5ydWxlc09wZW4gPSAhdGhpcy5ydWxlc09wZW47XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZVJ1bGVzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5ydWxlc09wZW4gPSBmYWxzZTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuY2Iub25Ub2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b24obXV0ZWQpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgY29uc3Qgc3QgPSB0aGlzLmdldFN0YXRlKCk7XG4gICAgICBpZiAoZS5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgIGlmICh0aGlzLnJ1bGVzT3Blbikge1xuICAgICAgICAgIHRoaXMucnVsZXNPcGVuID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgfSBlbHNlIGlmIChzdC5zZWxlY3RlZFByb3ZpbmNlSWQpIHtcbiAgICAgICAgICB0aGlzLmNiLm9uU2VsZWN0UHJvdmluY2UobnVsbCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpICYmIHN0LnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiB0aGlzLnNjZW5lUmVhZHkpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmNiLm9uU3RhcnQoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ20nKSB7XG4gICAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5jYi5vblRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKG11dGVkKTtcbiAgICAgIH0gZWxzZSBpZiAoc3Quc2NyZWVuID09PSAncGxheWluZycgJiYgIXN0LmFjdGl2ZUV2ZW50ICYmICF0aGlzLnJ1bGVzT3Blbikge1xuICAgICAgICBjb25zdCBpZHggPSBOdW1iZXIoZS5rZXkpIC0gMTtcbiAgICAgICAgaWYgKGlkeCA+PSAwICYmIGlkeCA8IHN0LnByb3ZpbmNlcy5sZW5ndGgpIHtcbiAgICAgICAgICB0aGlzLmNiLm9uU2VsZWN0UHJvdmluY2Uoc3QucHJvdmluY2VzW2lkeF0uaWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlTXV0ZUJ1dHRvbihtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1x1MDBENyBNdXRlZCcgOiAnXHUyNjZBIFNvdW5kJztcbiAgICB0aGlzLmJ0bk11dGUuc2V0QXR0cmlidXRlKCdhcmlhLXByZXNzZWQnLCBTdHJpbmcobXV0ZWQpKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0RWwudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9LCAzNDAwKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSB0aGlzLmdldFN0YXRlKCk7XG4gICAgY29uc3QgZWNvbiA9IGNhbGNQcm9qZWN0ZWRFY29ub215KHN0KTtcblxuICAgIC8vIFZpc2liaWxpdHkgb2YgbWFpbiBsYXllcnNcbiAgICBjb25zdCBwbGF5aW5nID0gc3Quc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3Quc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmh1ZEJhci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhcGxheWluZyk7XG4gICAgdGhpcy5ib3R0b21CYXIuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXBsYXlpbmcpO1xuICAgIHRoaXMucnVsZXNNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhdGhpcy5ydWxlc09wZW4pO1xuICAgIHRoaXMuZ2FtZW92ZXJNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdC5zY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuXG4gICAgLy8gVG9wIEhVRCB2YWx1ZXNcbiAgICB0aGlzLnZhbFRyZWFzdXJ5LnRleHRDb250ZW50ID0gYCR7c3QudHJlYXN1cnl9Z2A7XG4gICAgdGhpcy52YWxUcmVhc3VyeS5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXItdGV4dCcsIHN0LnRyZWFzdXJ5IDwgMCk7XG4gICAgY29uc3Qgc2lnbiA9IGVjb24ubmV0R29sZCA+PSAwID8gJysnIDogJyc7XG4gICAgdGhpcy52YWxUcmVhc3VyeURlbHRhLnRleHRDb250ZW50ID0gYCR7c2lnbn0ke2Vjb24ubmV0R29sZH1nL3R1cm5gO1xuICAgIHRoaXMudmFsVHJlYXN1cnlEZWx0YS5jbGFzc05hbWUgPSBgaHVkLXN1YiAke2Vjb24ubmV0R29sZCA+PSAwID8gJ2dvb2QtdGV4dCcgOiAnZGFuZ2VyLXRleHQnfWA7XG5cbiAgICB0aGlzLnZhbFN0YWJpbGl0eS50ZXh0Q29udGVudCA9IGAke3N0LnN0YWJpbGl0eX0lYDtcbiAgICB0aGlzLnN0YWJpbGl0eUZpbGwuc3R5bGUud2lkdGggPSBgJHtzdC5zdGFiaWxpdHl9JWA7XG4gICAgdGhpcy5zdGFiaWxpdHlGaWxsLnN0eWxlLmJhY2tncm91bmQgPVxuICAgICAgc3Quc3RhYmlsaXR5IDwgMzAgPyAnI2Q5M2IzYicgOiBzdC5zdGFiaWxpdHkgPCA1NSA/ICcjZThhODM4JyA6ICcjM2ViNDg5JztcblxuICAgIHRoaXMudmFsQXJ0aWxsZXJ5LnRleHRDb250ZW50ID0gYCR7c3QuYXJ0aWxsZXJ5U3RyZW5ndGh9YDtcbiAgICB0aGlzLnZhbFRyYWRlLnRleHRDb250ZW50ID0gYCske2Vjb24udHJhZGVJbmNvbWV9Z2A7XG4gICAgdGhpcy52YWxBdGxhbnRpYy50ZXh0Q29udGVudCA9IGBBdGxhbnRpYyAtJHtzdC5hdGxhbnRpY1NoaWZ0UGN0fSVgO1xuICAgIHRoaXMudmFsVHVybi50ZXh0Q29udGVudCA9IGBUdXJuICR7c3QudHVybn0vJHtzdC5tYXhUdXJuc30gXHUwMEI3ICR7c3QueWVhcn0gQ0VgO1xuXG4gICAgLy8gQm90dG9tIGJhciBhbGVydHMgJiBFbmQgVHVybiBDVEFcbiAgICBjb25zdCB1cHJpc2luZ3MgPSBzdC5wcm92aW5jZXMuZmlsdGVyKChwKSA9PiBwLnVwcmlzaW5nKTtcbiAgICBjb25zdCBtZWRkbGluZyA9IHN0LnByb3ZpbmNlcy5maWx0ZXIoKHApID0+IHAuZm9yZWlnbk1lZGRsaW5nKTtcbiAgICBpZiAodXByaXNpbmdzLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuY3Jpc2lzU3VtbWFyeS50ZXh0Q29udGVudCA9IGBcdTI2QTAgVXByaXNpbmcgaW4gJHt1cHJpc2luZ3MubWFwKChwKSA9PiBwLm5hbWUpLmpvaW4oJywgJyl9IFx1MjAxNCBUYXAgc2VhbCB0byByZXNwb25kYDtcbiAgICAgIHRoaXMuY3Jpc2lzU3VtbWFyeS5jbGFzc05hbWUgPSAnY3Jpc2lzLXBpbGwgYWxlcnQnO1xuICAgIH0gZWxzZSBpZiAobWVkZGxpbmcubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy5jcmlzaXNTdW1tYXJ5LnRleHRDb250ZW50ID0gYFx1RDgzRFx1REQ3NSBGb3JlaWduIE1lZGRsaW5nIGluICR7bWVkZGxpbmcubWFwKChwKSA9PiBwLm5hbWUpLmpvaW4oJywgJyl9YDtcbiAgICAgIHRoaXMuY3Jpc2lzU3VtbWFyeS5jbGFzc05hbWUgPSAnY3Jpc2lzLXBpbGwgd2Fybic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY3Jpc2lzU3VtbWFyeS50ZXh0Q29udGVudCA9ICdTZWxlY3QgYW55IHByb3ZpbmNpYWwgc2VhbCBvbiB0aGUgbWFwIHRvIGlzc3VlIGltcGVyaWFsIGRlY3JlZXMnO1xuICAgICAgdGhpcy5jcmlzaXNTdW1tYXJ5LmNsYXNzTmFtZSA9ICdjcmlzaXMtcGlsbCBjYWxtJztcbiAgICB9XG5cbiAgICB0aGlzLmJ0bkVuZFR1cm4uZGlzYWJsZWQgPSBCb29sZWFuKHN0LmFjdGl2ZUV2ZW50KSB8fCAhcGxheWluZztcbiAgICB0aGlzLmVuZFR1cm5TdWIudGV4dENvbnRlbnQgPSBgJHtzaWdufSR7ZWNvbi5uZXRHb2xkfWcgbmV0YDtcblxuICAgIC8vIFByb3ZpbmNlIERvc3NpZXIgRHJhd2VyXG4gICAgY29uc3Qgc2VsZWN0ZWQgPSBwbGF5aW5nICYmICFzdC5hY3RpdmVFdmVudCA/IGdldFByb3ZpbmNlKHN0LCBzdC5zZWxlY3RlZFByb3ZpbmNlSWQpIDogbnVsbDtcbiAgICB0aGlzLnByb3ZpbmNlRHJhd2VyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzZWxlY3RlZCk7XG4gICAgaWYgKHNlbGVjdGVkKSB7XG4gICAgICB0aGlzLnJlbmRlclByb3ZpbmNlRHJhd2VyKHN0LCBzZWxlY3RlZCk7XG4gICAgfVxuXG4gICAgLy8gQ291cnQgRXZlbnQgTW9kYWxcbiAgICBjb25zdCBldiA9IHBsYXlpbmcgPyBzdC5hY3RpdmVFdmVudCA6IG51bGw7XG4gICAgdGhpcy5ldmVudE1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFldik7XG4gICAgaWYgKGV2KSB7XG4gICAgICB0aGlzLmV2ZW50Q2F0ZWdvcnkudGV4dENvbnRlbnQgPSBldi5jYXRlZ29yeTtcbiAgICAgIHRoaXMuZXZlbnRUaXRsZS50ZXh0Q29udGVudCA9IGV2LnRpdGxlO1xuICAgICAgdGhpcy5ldmVudERlc2MudGV4dENvbnRlbnQgPSBldi5kZXNjcmlwdGlvbjtcbiAgICAgIHRoaXMuZXZlbnRDaG9pY2VzLmlubmVySFRNTCA9ICcnO1xuICAgICAgZm9yIChjb25zdCBjaCBvZiBldi5jaG9pY2VzKSB7XG4gICAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBidG4uY2xhc3NOYW1lID0gJ2V2ZW50LWNob2ljZS1idG4nO1xuICAgICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtdGl0bGVcIj4ke2NoLmxhYmVsfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2Utc3VtbWFyeVwiPiR7Y2guc3VtbWFyeX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLWVmZmVjdHNcIj4ke2NoLmVmZmVjdHNUZXh0fTwvZGl2PlxuICAgICAgICBgO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uQ2hvb3NlRXZlbnQoY2guaWQpKTtcbiAgICAgICAgdGhpcy5ldmVudENob2ljZXMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWaWN0b3J5IC8gRGVmZWF0IENocm9uaWNsZVxuICAgIGlmIChzdC5zY3JlZW4gPT09ICdnYW1lb3ZlcicgJiYgc3QudmljdG9yeSkge1xuICAgICAgY29uc3QgdiA9IHN0LnZpY3Rvcnk7XG4gICAgICB0aGlzLmdhbWVvdmVyQmFkZ2UudGV4dENvbnRlbnQgPSB2LndvbiA/IGBJbXBlcmlhbCBHcmFkZTogJHt2LmdyYWRlfWAgOiAnRGl2YW4gRGlzc29sdmVkJztcbiAgICAgIHRoaXMuZ2FtZW92ZXJCYWRnZS5jbGFzc05hbWUgPSBgY2hyb25pY2xlLWJhZGdlICR7di53b24gPyAnd29uJyA6ICdsb3N0J31gO1xuICAgICAgdGhpcy5nYW1lb3ZlclRpdGxlLnRleHRDb250ZW50ID0gdi53b25cbiAgICAgICAgPyAnQSBDZW50dXJ5IG9mIEltcGVyaWFsIEhhcm1vbnknXG4gICAgICAgIDogJ1RoZSBFbXBpcmUgRnJhY3R1cmVzJztcbiAgICAgIHRoaXMuZ2FtZW92ZXJSZWFzb24udGV4dENvbnRlbnQgPSB2LnJlYXNvbjtcbiAgICAgIHRoaXMuZ2FtZW92ZXJTdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPkxlZ2l0aW1hY3kgU2NvcmU8L3NwYW4+PHN0cm9uZz4ke3YubGVnaXRpbWFjeVNjb3JlfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3Bhbj5GaW5hbCBTdGFiaWxpdHk8L3NwYW4+PHN0cm9uZz4ke3N0LnN0YWJpbGl0eX0lPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPlRyZWFzdXJ5PC9zcGFuPjxzdHJvbmc+JHtzdC50cmVhc3VyeX1nPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPk1vZGVybml6ZWQgUG9ydHM8L3NwYW4+PHN0cm9uZz4ke3YubW9kZXJuaXplZFBvcnRzfSAvIDU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4+QXJ0aWxsZXJ5IEJhdHRlcmllczwvc3Bhbj48c3Ryb25nPiR7di5hcnRpbGxlcnlCYXR0ZXJpZXN9IC8gNjwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3Bhbj5Ub2xlcmFudCBNaWxsZXRzPC9zcGFuPjxzdHJvbmc+JHt2LnRvbGVyYW50UHJvdmluY2VzfSAvIDY8L3N0cm9uZz48L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQcm92aW5jZURyYXdlcihzdDogRW1waXJlR2FtZVN0YXRlLCBwOiBSZXR1cm5UeXBlPHR5cGVvZiBnZXRQcm92aW5jZT4gJiB7fSk6IHZvaWQge1xuICAgIGNvbnN0IGluYyA9IGNhbGNQcm92aW5jZUluY29tZShwLCBzdC5hdGxhbnRpY1NoaWZ0UGN0KTtcbiAgICBjb25zdCBsb3lhbHR5Q29sb3IgPVxuICAgICAgcC51cHJpc2luZyB8fCBwLmxveWFsdHkgPCAyNSA/ICcjZDkzYjNiJyA6IHAubG95YWx0eSA8IDUwID8gJyNlOGE4MzgnIDogJyMzZWI0ODknO1xuXG4gICAgbGV0IGh0bWwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwicHJvdi1oZWFkZXJcIj5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvdi1jb250aW5lbnRcIj4ke3AuY29udGluZW50fSBcdTAwQjcgJHtwLnRpdGxlfTwvZGl2PlxuICAgICAgICAgIDxoMiBjbGFzcz1cInByb3YtbmFtZVwiPiR7cC5uYW1lfTwvaDI+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicHJvdi1pbmNvbWUtY2hpcFwiPiske2luYy50b3RhbH1nL3R1cm48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPHAgY2xhc3M9XCJwcm92LWxvcmVcIj4ke3AubG9yZX08L3A+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJwcm92LW1ldHJpY3NcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldHJpYy1yb3dcIj5cbiAgICAgICAgICA8c3Bhbj5Qcm92aW5jaWFsIExveWFsdHk8L3NwYW4+XG4gICAgICAgICAgPHN0cm9uZyBzdHlsZT1cImNvbG9yOiR7bG95YWx0eUNvbG9yfVwiPiR7cC5sb3lhbHR5fSU8L3N0cm9uZz5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci10cmFja1wiPjxkaXYgY2xhc3M9XCJtZXRlci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3AubG95YWx0eX0lO2JhY2tncm91bmQ6JHtsb3lhbHR5Q29sb3J9XCI+PC9kaXY+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRyaWMtbWluaS1ncmlkXCI+XG4gICAgICAgICAgPHNwYW4+UHJvc3Blcml0eTogPGI+JHtwLnByb3NwZXJpdHl9JTwvYj48L3NwYW4+XG4gICAgICAgICAgPHNwYW4+VGF4OiA8Yj4rJHtpbmMudGF4fWc8L2I+PC9zcGFuPlxuICAgICAgICAgIDxzcGFuPk92ZXJsYW5kOiA8Yj4rJHtpbmMub3ZlcmxhbmR9ZzwvYj48L3NwYW4+XG4gICAgICAgICAgPHNwYW4+TWFyaXRpbWU6IDxiPiske2luYy5tYXJpdGltZX1nPC9iPjwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgLy8gQWN0aXZlIHN0YXR1cyBiYW5uZXJzXG4gICAgaWYgKHAuY29ycnVwdFRheEZhcm0pIHtcbiAgICAgIGh0bWwgKz0gYDxkaXYgY2xhc3M9XCJhbGVydC1zdHJpcCB3YXJuXCI+XHUyNkEwIENvcnJ1cHQgVGF4LUZhcm1lcnMgc2lwaG9uaW5nIDI4JSB0YXggJiBlcm9kaW5nIGxveWFsdHkuIExvd2VyIFRheCBGYXJtIHRvIFN0YW5kYXJkIG9yIExpZ2h0IHRvIHB1cmdlLjwvZGl2PmA7XG4gICAgfVxuICAgIGlmIChwLmZvcmVpZ25NZWRkbGluZykge1xuICAgICAgaHRtbCArPSBgPGRpdiBjbGFzcz1cImFsZXJ0LXN0cmlwIGludHJpZ3VlXCI+XHVEODNEXHVERDc1IEZvcmVpZ24gTWVkZGxpbmcgYWN0aXZlICgtNyBMb3lhbHR5L3R1cm4pLiBEZXBsb3kgQ292ZXJ0IEludHJpZ3VlIG9yIGJ1aWxkIGFuIEFydGlsbGVyeSBCYXR0ZXJ5ITwvZGl2PmA7XG4gICAgfVxuXG4gICAgLy8gVXByaXNpbmcgQ3Jpc2lzIFJlc29sdXRpb25cbiAgICBpZiAocC51cHJpc2luZykge1xuICAgICAgY29uc3QgY2FuRW52b3lzID0gc3QudHJlYXN1cnkgPj0gQ09TVFMuc2VuZEVudm95cztcbiAgICAgIGNvbnN0IGNhbkFydGlsbGVyeSA9XG4gICAgICAgIHN0LmFydGlsbGVyeVN0cmVuZ3RoID49IENPU1RTLm1hcmNoQXJ0aWxsZXJ5UmVxICYmIHN0LnRyZWFzdXJ5ID49IENPU1RTLm1hcmNoQXJ0aWxsZXJ5Q29zdDtcbiAgICAgIGNvbnN0IGNhbkJsb2NrYWRlID0gc3QudHJlYXN1cnkgPj0gQ09TVFMuZWNvbm9taWNCbG9ja2FkZSAmJiBwLmJsb2NrYWRlVHVybnMgPT09IDA7XG4gICAgICBodG1sICs9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy1ib3hcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1sYWJlbCBkYW5nZXItdGV4dFwiPlx1RDgzRFx1REQyNSBBY3RpdmUgVXByaXNpbmcgXHUyMDE0IENob29zZSBSZXNvbHV0aW9uPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImFjdGlvbi1idG5cIiBkYXRhLXVwcmlzaW5nPVwiZW52b3lzXCIgJHtjYW5FbnZveXMgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgPHNwYW4+XHVEODNEXHVERDRBIFNlbmQgRGlwbG9tYXRpYyBFbnZveXM8L3NwYW4+XG4gICAgICAgICAgICA8c21hbGw+LSR7Q09TVFMuc2VuZEVudm95c31nIFx1MDBCNyArMzUgTG95YWx0eSBcdTAwQjcgUGVhY2VmdWw8L3NtYWxsPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJhY3Rpb24tYnRuIGRhbmdlclwiIGRhdGEtdXByaXNpbmc9XCJhcnRpbGxlcnlcIiAke2NhbkFydGlsbGVyeSA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICA8c3Bhbj5cdUQ4M0RcdURDQTMgTWFyY2ggSW1wZXJpYWwgQXJ0aWxsZXJ5PC9zcGFuPlxuICAgICAgICAgICAgPHNtYWxsPi0ke0NPU1RTLm1hcmNoQXJ0aWxsZXJ5Q29zdH1nIFx1MDBCNyBSZXEgJHtDT1NUUy5tYXJjaEFydGlsbGVyeVJlcX0gQXJ0LiBcdTAwQjcgRmFzdCwgLTE0IFByb3NwZXJpdHk8L3NtYWxsPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJhY3Rpb24tYnRuXCIgZGF0YS11cHJpc2luZz1cImJsb2NrYWRlXCIgJHtjYW5CbG9ja2FkZSA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICA8c3Bhbj5cdTI2OTMgRW5mb3JjZSBFY29ub21pYyBCbG9ja2FkZTwvc3Bhbj5cbiAgICAgICAgICAgIDxzbWFsbD4ke3AuYmxvY2thZGVUdXJucyA+IDAgPyBgQWN0aXZlICgke3AuYmxvY2thZGVUdXJuc30gdHVybnMgbGVmdClgIDogYC0ke0NPU1RTLmVjb25vbWljQmxvY2thZGV9ZyBcdTAwQjcgUmVzb2x2ZXMgaW4gMiB0dXJucywgY3V0cyB0cmFkZWB9PC9zbWFsbD5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIC8vIFRheCBGYXJtIEFsbG9jYXRpb25cbiAgICBodG1sICs9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWdyb3VwXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+SW1wZXJpYWwgVGF4IEZhcm0gKCR7VEFYX0ZBUk1fTEFCRUxTW3AudGF4RmFybV19KTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VnLXJvd1wiPlxuICAgICAgICAgICR7KFswLCAxLCAyLCAzXSBhcyBUYXhGYXJtTGV2ZWxbXSlcbiAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgIChsdmwpID0+IGBcbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7cC50YXhGYXJtID09PSBsdmwgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtdGF4PVwiJHtsdmx9XCI+XG4gICAgICAgICAgICAgICR7bHZsID09PSAwID8gJ0xpZ2h0JyA6IGx2bCA9PT0gMSA/ICdTdGQnIDogbHZsID09PSAyID8gJ0hlYXZ5JyA6ICdNYXgnfVxuICAgICAgICAgICAgPC9idXR0b24+YFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICAvLyBBZG1pbmlzdHJhdGl2ZSBDaGFydGVyIChNaWxsZXQgQXV0b25vbXkpXG4gICAgaHRtbCArPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1ncm91cFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1sYWJlbFwiPkFkbWluaXN0cmF0aXZlIENoYXJ0ZXIgKE1pbGxldCk8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlZy1yb3cgdHdvXCI+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNlZy1idG4gJHtwLmNoYXJ0ZXIgPT09ICd0b2xlcmFudCcgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtY2hhcnRlcj1cInRvbGVyYW50XCI+XG4gICAgICAgICAgICBUb2xlcmFudCBNaWxsZXQ8YnI+PHNtYWxsPitMb3lhbHR5ICYgSGFybW9ueTwvc21hbGw+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNlZy1idG4gJHtwLmNoYXJ0ZXIgPT09ICdjZW50cmFsaXplZCcgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtY2hhcnRlcj1cImNlbnRyYWxpemVkXCI+XG4gICAgICAgICAgICBDZW50cmFsaXplZCBEZWNyZWU8YnI+PHNtYWxsPisyMCUgVGF4IFx1MDBCNyAtTG95YWx0eTwvc21hbGw+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIC8vIE1vZGVybml6YXRpb24gJiBDb3ZlcnQgQWN0aW9uc1xuICAgIGNvbnN0IGNhblBvcnQgPSBwLmNvYXN0YWwgJiYgIXAucG9ydE1vZGVybml6ZWQgJiYgIXAudXByaXNpbmcgJiYgc3QudHJlYXN1cnkgPj0gQ09TVFMubW9kZXJuaXplUG9ydDtcbiAgICBjb25zdCBjYW5BcnQgPSAhcC5hcnRpbGxlcnlCYXR0ZXJ5ICYmICFwLnVwcmlzaW5nICYmIHN0LnRyZWFzdXJ5ID49IENPU1RTLm1vZGVybml6ZUFydGlsbGVyeTtcbiAgICBjb25zdCBjYW5JbnRyaWd1ZSA9IHAuZm9yZWlnbk1lZGRsaW5nICYmIHN0LnRyZWFzdXJ5ID49IENPU1RTLmNvdmVydEludHJpZ3VlO1xuXG4gICAgaHRtbCArPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1ncm91cFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1sYWJlbFwiPkltcGVyaWFsIEludmVzdG1lbnRzICYgSW50cmlndWU8L2Rpdj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImFjdGlvbi1idG5cIiBpZD1cImJ0bi1tb2QtcG9ydFwiICR7Y2FuUG9ydCA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgPHNwYW4+XHUyNkY1ICR7cC5wb3J0TW9kZXJuaXplZCA/ICdUcmFkZSBQb3J0IE1vZGVybml6ZWQnIDogcC5jb2FzdGFsID8gJ01vZGVybml6ZSBUcmFkZSBQb3J0JyA6ICdJbmxhbmQgUHJvdmluY2UnfTwvc3Bhbj5cbiAgICAgICAgICA8c21hbGw+JHtwLnBvcnRNb2Rlcm5pemVkID8gJys5MCUgTWFyaXRpbWUgVHJhZGUgYWN0aXZlJyA6IHAuY29hc3RhbCA/IGAtJHtDT1NUUy5tb2Rlcm5pemVQb3J0fWcgXHUwMEI3IENvdW50ZXJzIEF0bGFudGljIFNoaWZ0YCA6ICdObyBjb2FzdGFsIGhhcmJvcid9PC9zbWFsbD5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJhY3Rpb24tYnRuXCIgaWQ9XCJidG4tbW9kLWFydFwiICR7Y2FuQXJ0ID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICA8c3Bhbj5cdUQ4M0RcdURFRTEgJHtwLmFydGlsbGVyeUJhdHRlcnkgPyAnQXJ0aWxsZXJ5IEJhdHRlcnkgU3RhdGlvbmVkJyA6ICdNb2Rlcm5pemUgRnJvbnRpZXIgQXJ0aWxsZXJ5J308L3NwYW4+XG4gICAgICAgICAgPHNtYWxsPiR7cC5hcnRpbGxlcnlCYXR0ZXJ5ID8gJ0RldGVycyBmb3JlaWduIG1lZGRsaW5nJyA6IGAtJHtDT1NUUy5tb2Rlcm5pemVBcnRpbGxlcnl9ZyBcdTAwQjcgKzE1IEFydGlsbGVyeSBcdTAwQjcgRGV0ZXJzIHNwaWVzYH08L3NtYWxsPlxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgJHtcbiAgICAgICAgICBwLmZvcmVpZ25NZWRkbGluZ1xuICAgICAgICAgICAgPyBgPGJ1dHRvbiBjbGFzcz1cImFjdGlvbi1idG4gaW50cmlndWVcIiBpZD1cImJ0bi1pbnRyaWd1ZVwiICR7Y2FuSW50cmlndWUgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgICAgIDxzcGFuPlx1RDgzRFx1RERFMSBEZXBsb3kgQ292ZXJ0IEludHJpZ3VlPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzbWFsbD4tJHtDT1NUUy5jb3ZlcnRJbnRyaWd1ZX1nIFx1MDBCNyBTcG9uc29yIHByb3hpZXMsIGV4cGVsIG1lZGRsaW5nPC9zbWFsbD5cbiAgICAgICAgICAgICAgPC9idXR0b24+YFxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICB9XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5wcm92aW5jZUJvZHkuaW5uZXJIVE1MID0gaHRtbDtcblxuICAgIC8vIEJpbmQgZHluYW1pYyBidXR0b25zXG4gICAgdGhpcy5wcm92aW5jZUJvZHkucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXRheF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgbHZsID0gTnVtYmVyKGJ0bi5kYXRhc2V0LnRheCkgYXMgVGF4RmFybUxldmVsO1xuICAgICAgICB0aGlzLmNiLm9uU2V0VGF4RmFybShwLmlkLCBsdmwpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnByb3ZpbmNlQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtY2hhcnRlcl0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgY2ggPSBidG4uZGF0YXNldC5jaGFydGVyIGFzIENoYXJ0ZXJUeXBlO1xuICAgICAgICB0aGlzLmNiLm9uU2V0Q2hhcnRlcihwLmlkLCBjaCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucHJvdmluY2VCb2R5LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS11cHJpc2luZ10nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgYWN0ID0gYnRuLmRhdGFzZXQudXByaXNpbmcgYXMgVXByaXNpbmdBY3Rpb247XG4gICAgICAgIHRoaXMuY2Iub25SZXNvbHZlVXByaXNpbmcocC5pZCwgYWN0KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5wcm92aW5jZUJvZHkucXVlcnlTZWxlY3RvcignI2J0bi1tb2QtcG9ydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25Nb2Rlcm5pemVQb3J0KHAuaWQpO1xuICAgIH0pO1xuICAgIHRoaXMucHJvdmluY2VCb2R5LnF1ZXJ5U2VsZWN0b3IoJyNidG4tbW9kLWFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25Nb2Rlcm5pemVBcnRpbGxlcnkocC5pZCk7XG4gICAgfSk7XG4gICAgdGhpcy5wcm92aW5jZUJvZHkucXVlcnlTZWxlY3RvcignI2J0bi1pbnRyaWd1ZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25EZXBsb3lJbnRyaWd1ZShwLmlkKTtcbiAgICB9KTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FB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QUFBLE1BQ0EsU0FBZTtBQUNiLGNBQU0sU0FBUztBQUNmLG1CQUFXO0FBQUEsTUFDYjtBQUFBLE1BQ0EsWUFBa0I7QUFDaEIsb0JBQVk7QUFBQSxNQUNkO0FBQUEsTUFDQSxVQUFnQjtBQUNkLHNCQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLGVBQWUsSUFBeUI7QUFDdEMsNkJBQXFCLEVBQUU7QUFBQSxNQUN6QjtBQUFBLE1BQ0EsVUFBZ0I7QUFDZCxzQkFBYztBQUFBLE1BQ2hCO0FBQUEsSUFDRjtBQUVBLGFBQVMsbUJBQXlCO0FBQ2hDLGFBQU8sTUFBTSxTQUFTLE1BQU07QUFDNUIsYUFBTyxNQUFNLFFBQVEsTUFBTTtBQUMzQixhQUFPLE1BQU0sUUFBUSxNQUFNO0FBQzNCLGFBQU8sTUFBTSxPQUFPLE1BQU07QUFDMUIsYUFBTyxNQUFNLFdBQVcsTUFBTTtBQUM5QixhQUFPLE1BQU0sWUFBWSxNQUFNO0FBQy9CLGFBQU8sTUFBTSxvQkFBb0IsTUFBTTtBQUN2QyxhQUFPLE1BQU0scUJBQXFCLE1BQU07QUFDeEMsYUFBTyxNQUFNLGdCQUFnQixNQUFNLGFBQWEsTUFBTTtBQUFBLElBQ3hEO0FBRUEsV0FBTyxPQUFPO0FBQ2QscUJBQWlCO0FBQUEsRUFDbkI7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
