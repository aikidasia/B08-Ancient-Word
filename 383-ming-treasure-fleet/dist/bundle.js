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

  // ../tmp/pf-build-phaser-shim-V1qODm/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-V1qODm/phaser-global-shim.cjs"(exports, module) {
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
  var FleetAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.38,
        sfxVolume: 0.65,
        muteStorageKey: "ming_treasure_fleet_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/ming_voyage_bgm.mp3",
        gong: "assets/audio/sfx_gong.wav",
        chime: "assets/audio/sfx_chime.wav",
        click: "assets/audio/sfx_click.wav",
        sail: "assets/audio/sfx_sail.wav",
        trade: "assets/audio/sfx_trade.wav",
        hazard: "assets/audio/sfx_hazard.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 900 });
      }
    }
    playSfx(key, opts) {
      this.audio.unlock();
      this.audio.playSfx(key, {
        volume: opts?.volume ?? 0.72,
        jitter: opts?.jitter ?? 0.04
      });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/scenes/FleetScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data.ts
  var PORT_ORDER = ["nanjing", "malacca", "calicut", "hormuz", "malindi"];
  var PORTS = {
    nanjing: {
      id: "nanjing",
      name: "Nanjing",
      region: "Longjiang Imperial Shipyard",
      title: "Imperial Capital & Grand Drydocks",
      bgKey: "port_nanjing",
      nx: 0.875,
      ny: 0.165,
      unlockVoyage: 1,
      rulerName: "Imperial Court",
      greeting: "The Longjiang drydocks await your manifest. Equip the treasure junks wisely before the northeast monsoon peaks.",
      waterRefillCost: 0,
      trades: []
    },
    malacca: {
      id: "malacca",
      name: "Malacca",
      region: "Strait of Malacca",
      title: "Crossroads of the Spice Straits",
      bgKey: "port_malacca",
      nx: 0.742,
      ny: 0.545,
      unlockVoyage: 1,
      rulerName: "Sultanate of Malacca",
      greeting: "Your towering sails bring peace to the straits. Our warehouses overflow with fragrant resins, camphor, and royal envoys.",
      waterRefillCost: 25,
      trades: [
        {
          id: "malacca_aromatics",
          label: "Rare Aromatics & Camphor",
          description: "Trade fine celadon porcelain for fragrant frankincense, benzoin, and medicinal roots.",
          costPorcelain: 2,
          costSilk: 0,
          rewardType: "aromatics",
          rewardAmount: 2,
          prestigeBonus: 6
        },
        {
          id: "malacca_envoys",
          label: "Malacca Tributary Envoy",
          description: "Present imperial silk bolts to escort a Malaccan royal embassy back to Nanjing.",
          costPorcelain: 1,
          costSilk: 2,
          rewardType: "envoys",
          rewardAmount: 1,
          prestigeBonus: 10
        }
      ]
    },
    calicut: {
      id: "calicut",
      name: "Calicut",
      region: "Malabar Coast, India",
      title: "Emporium of Pepper & Gems",
      bgKey: "port_calicut",
      nx: 0.458,
      ny: 0.375,
      unlockVoyage: 1,
      rulerName: "Zamorin of Calicut",
      greeting: "Honored Quartermaster, the Malabar Guilds welcome the Ming fleet with black pepper, medicinal roots, and sapphires.",
      waterRefillCost: 30,
      trades: [
        {
          id: "calicut_aromatics",
          label: "Malabar Spices & Roots",
          description: "Acquire rare cardamom, cinnamon bark, and healing roots prized by imperial physicians.",
          costPorcelain: 2,
          costSilk: 1,
          rewardType: "aromatics",
          rewardAmount: 3,
          prestigeBonus: 8
        },
        {
          id: "calicut_gems",
          label: "Sapphires & Polished Gems",
          description: "Exchange imperial silk and porcelain for glittering Malabar gemstones.",
          costPorcelain: 2,
          costSilk: 2,
          rewardType: "gemstones",
          rewardAmount: 2,
          prestigeBonus: 12
        },
        {
          id: "calicut_envoys",
          label: "Malabar Court Delegation",
          description: "Seal a formal treaty of friendship and carry the Zamorin\u2019s envoys to the Dragon Throne.",
          costPorcelain: 1,
          costSilk: 2,
          rewardType: "envoys",
          rewardAmount: 1,
          prestigeBonus: 12
        }
      ]
    },
    hormuz: {
      id: "hormuz",
      name: "Hormuz",
      region: "Persian Gulf Citadel",
      title: "Citadel of Pearls & Cobalt",
      bgKey: "port_hormuz",
      nx: 0.242,
      ny: 0.155,
      unlockVoyage: 3,
      rulerName: "Prince of Hormuz",
      greeting: "Welcome to the jewel of the gulf. Bring forth your blue-and-white porcelain and fine silk for our finest pearls and envoys.",
      waterRefillCost: 35,
      trades: [
        {
          id: "hormuz_pearls",
          label: "Gulf Pearls & Rubies",
          description: "Trade blue-and-white porcelain and silk for lustrous Persian Gulf pearls and rubies.",
          costPorcelain: 2,
          costSilk: 2,
          rewardType: "gemstones",
          rewardAmount: 3,
          prestigeBonus: 16
        },
        {
          id: "hormuz_envoys",
          label: "Hormuz Royal Embassy",
          description: "Host Persian astronomers and ambassadors bearing tribute for the Ming court.",
          costPorcelain: 2,
          costSilk: 2,
          rewardType: "envoys",
          rewardAmount: 2,
          prestigeBonus: 16
        },
        {
          id: "hormuz_aromatics",
          label: "Myrrh & Ambergris",
          description: "Procure rare gulf aromatics and desert medicinal resins.",
          costPorcelain: 2,
          costSilk: 0,
          rewardType: "aromatics",
          rewardAmount: 2,
          prestigeBonus: 9
        }
      ]
    },
    malindi: {
      id: "malindi",
      name: "Malindi",
      region: "East African Swahili Coast",
      title: "Coral Palaces of the Western Ocean",
      bgKey: "port_malindi",
      nx: 0.115,
      ny: 0.565,
      unlockVoyage: 5,
      rulerName: "Sultan of Malindi",
      greeting: "Your colossal treasure junks have crossed the whole Western Ocean! Behold the auspicious Qilin\u2014the gentle giraffe\u2014for your Emperor.",
      waterRefillCost: 30,
      trades: [
        {
          id: "malindi_giraffe",
          label: "Majestic Giraffe (Qilin)",
          description: "Present lavish silk and porcelain to bring a live giraffe aboard the treasure fleet\u2014an omen of heavenly Mandate!",
          costPorcelain: 3,
          costSilk: 3,
          rewardType: "giraffes",
          rewardAmount: 1,
          prestigeBonus: 26,
          featured: true,
          spritePath: "assets/sprites/giraffe_tribute.png"
        },
        {
          id: "malindi_envoys",
          label: "Swahili Coast Envoys",
          description: "Escort East African dignitaries bearing ivory carvings and diplomatic letters to Nanjing.",
          costPorcelain: 2,
          costSilk: 2,
          rewardType: "envoys",
          rewardAmount: 2,
          prestigeBonus: 18
        },
        {
          id: "malindi_gems",
          label: "Coral Pearls & Gold",
          description: "Exchange imperial silk for East African coastal gems and rare amber.",
          costPorcelain: 1,
          costSilk: 2,
          rewardType: "gemstones",
          rewardAmount: 2,
          prestigeBonus: 14
        }
      ]
    }
  };
  var SEA_LANES = {
    "nanjing->malacca": [
      { nx: 0.875, ny: 0.165 },
      { nx: 0.855, ny: 0.305 },
      { nx: 0.805, ny: 0.445 },
      { nx: 0.742, ny: 0.545 }
    ],
    "malacca->calicut": [
      { nx: 0.742, ny: 0.545 },
      { nx: 0.655, ny: 0.495 },
      { nx: 0.545, ny: 0.545 },
      { nx: 0.458, ny: 0.375 }
    ],
    "calicut->hormuz": [
      { nx: 0.458, ny: 0.375 },
      { nx: 0.365, ny: 0.255 },
      { nx: 0.295, ny: 0.175 },
      { nx: 0.242, ny: 0.155 }
    ],
    "hormuz->malindi": [
      { nx: 0.242, ny: 0.155 },
      { nx: 0.295, ny: 0.245 },
      { nx: 0.235, ny: 0.435 },
      { nx: 0.115, ny: 0.565 }
    ]
  };
  var UPGRADES = {
    compass: {
      id: "compass",
      name: "Magnetic Compass (Luopan)",
      cost: 120,
      shortBenefit: "-20% Water Use & Evade Raiders",
      description: "Water-floated magnetized needles keep true bearings through overcast skies and narrow straits."
    },
    starboard: {
      id: "starboard",
      name: "Star-Altitude Boards (Qianxingban)",
      cost: 140,
      shortBenefit: "Wider Squall Safe-Zone & Fast Sight",
      description: "Twelve ebony plates measure Polaris altitude over the horizon for precise open-ocean latitude."
    },
    bulkheads: {
      id: "bulkheads",
      name: "Watertight Bulkheads",
      cost: 160,
      shortBenefit: "-50% Squall & Raider Hull Damage",
      description: "Compartmentalized teak hulls keep treasure junks afloat even when tempest waves breach a chamber."
    }
  };
  var COURT_DEBATES = [
    {
      voyage: 1,
      year: 1405,
      ministerTitle: "Minister of Revenue",
      quote: "\u201CQuartermaster! Outfitting colossal treasure junks drains the silver vaults while the northern frontier garrisons clamor for grain. How do you justify this first grand voyage?\u201D",
      baseSilverGrant: 240,
      silkBribeCost: 2,
      favorInvokeCost: 12,
      frontierConcedeSilverLoss: 60
    },
    {
      voyage: 2,
      year: 1407,
      ministerTitle: "Censor of the Northern Passes",
      quote: "\u201COur envoys returned from Calicut, yet border watchtowers still need masonry. Shall we trim the fleet\u2019s silver stipend for frontier defense?\u201D",
      baseSilverGrant: 260,
      silkBribeCost: 2,
      favorInvokeCost: 14,
      frontierConcedeSilverLoss: 70
    },
    {
      voyage: 3,
      year: 1409,
      ministerTitle: "Grand Secretary of Rites",
      quote: "\u201CSailing onward to the Gulf of Hormuz requires deeper water reserves and richer gifts. The Court of Rites questions whether distant kingdoms merit such expense.\u201D",
      baseSilverGrant: 280,
      silkBribeCost: 3,
      favorInvokeCost: 15,
      frontierConcedeSilverLoss: 75
    },
    {
      voyage: 4,
      year: 1413,
      ministerTitle: "Minister of War",
      quote: "\u201CCavalry patrols along the northern steppe cost mountains of silver. Prove that the Persian Gulf route brings unmatched glory\u2014or yield part of your budget!\u201D",
      baseSilverGrant: 300,
      silkBribeCost: 3,
      favorInvokeCost: 16,
      frontierConcedeSilverLoss: 80
    },
    {
      voyage: 5,
      year: 1417,
      ministerTitle: "Chief Imperial Censor",
      quote: "\u201CYou propose reaching East Africa\u2019s Malindi coast! Skeptics whisper that only an auspicious beast like the legendary giraffe could silence the court\u2019s fiscal doubts.\u201D",
      baseSilverGrant: 320,
      silkBribeCost: 3,
      favorInvokeCost: 16,
      frontierConcedeSilverLoss: 85
    },
    {
      voyage: 6,
      year: 1421,
      ministerTitle: "Minister of Public Works",
      quote: "\u201CMoving the capital northward strains every granary and shipyard. Many officials demand we halt the voyages unless you appease the ministries.\u201D",
      baseSilverGrant: 330,
      silkBribeCost: 4,
      favorInvokeCost: 18,
      frontierConcedeSilverLoss: 90
    },
    {
      voyage: 7,
      year: 1431,
      ministerTitle: "Senior Grand Councilor",
      quote: "\u201CThis seventh and final expedition will echo through the dynastic annals. Secure the treasury one last time and crown the Ming maritime legacy!\u201D",
      baseSilverGrant: 360,
      silkBribeCost: 4,
      favorInvokeCost: 18,
      frontierConcedeSilverLoss: 95
    }
  ];
  var SUPPLY_PRICES = {
    porcelain: 35,
    silk: 45,
    water: 20,
    // +25 fresh water
    hullRepair: 30
    // +25 hull
  };
  function getPortIndex(portId) {
    return PORT_ORDER.indexOf(portId);
  }
  function getLaneWaypoints(from, to) {
    const forwardKey = `${from}->${to}`;
    if (SEA_LANES[forwardKey]) {
      return SEA_LANES[forwardKey];
    }
    const reverseKey = `${to}->${from}`;
    if (SEA_LANES[reverseKey]) {
      return [...SEA_LANES[reverseKey]].reverse();
    }
    const a = PORTS[from];
    const b = PORTS[to];
    return [
      { nx: a.nx, ny: a.ny },
      { nx: (a.nx + b.nx) * 0.5, ny: (a.ny + b.ny) * 0.5 + 0.04 },
      { nx: b.nx, ny: b.ny }
    ];
  }

  // src/scenes/FleetScene.ts
  var FleetScene = class extends import_phaser.default.Scene {
    controller;
    chartBg;
    dioramaBg;
    laneGfx;
    windGfx;
    wakeGfx;
    stormGfx;
    shipSprite;
    raiderSprite;
    portMarkers = /* @__PURE__ */ new Map();
    windRibbons = [];
    wakePoints = [];
    simTime = 0;
    viewRect = { x: 0, y: 0, w: 1280, h: 720 };
    currentBgKey = "port_nanjing";
    isChartVisible = true;
    resizeHandler;
    stateChangeHandler;
    constructor() {
      super({ key: "FleetScene" });
    }
    setController(controller) {
      this.controller = controller;
    }
    preload() {
      this.load.image("maritime_chart", "assets/backgrounds/maritime_chart.png");
      this.load.image("port_nanjing", "assets/backgrounds/port_nanjing.png");
      this.load.image("port_malacca", "assets/backgrounds/port_malacca.png");
      this.load.image("port_calicut", "assets/backgrounds/port_calicut.png");
      this.load.image("port_hormuz", "assets/backgrounds/port_hormuz.png");
      this.load.image("port_malindi", "assets/backgrounds/port_malindi.png");
      this.load.image("treasure_junk", "assets/sprites/treasure_junk.png");
      this.load.image("raider_junk", "assets/sprites/raider_junk.png");
    }
    create() {
      this.simTime = 0;
      this.wakePoints = [];
      this.portMarkers.clear();
      this.windRibbons = [];
      for (let i = 0; i < 26; i++) {
        this.windRibbons.push({
          nx: (i * 0.043 + 0.07) % 1,
          ny: 0.14 + i * 0.19 % 0.74,
          speed: 0.035 + i % 5 * 8e-3,
          length: 0.045 + i % 3 * 0.018,
          alpha: 0.18 + i % 4 * 0.06
        });
      }
      this.chartBg = this.add.image(0, 0, "maritime_chart").setOrigin(0.5, 0.5).setDepth(1);
      this.laneGfx = this.add.graphics().setDepth(3);
      this.windGfx = this.add.graphics().setDepth(4);
      this.wakeGfx = this.add.graphics().setDepth(5);
      for (const pid of PORT_ORDER) {
        const cfg = PORTS[pid];
        const container = this.add.container(0, 0).setDepth(8);
        const ring = this.add.circle(0, 0, 16, 3963762, 0.25).setStrokeStyle(2.5, 15319403, 0.95);
        const dot = this.add.circle(0, 0, 7, 11021860, 1).setStrokeStyle(2, 16643041, 1);
        const labelText = this.add.text(0, 22, cfg.name, {
          fontFamily: "MingSerif, Georgia, serif",
          fontSize: "14px",
          fontStyle: "bold",
          color: "#fdf3e1",
          stroke: "#1d140c",
          strokeThickness: 3
        }).setOrigin(0.5, 0.5);
        const labelBg = this.add.rectangle(0, 22, labelText.width + 14, 22, 1912372, 0.84).setStrokeStyle(1, 13079604, 0.85);
        const hitZone = this.add.zone(0, 4, 58, 58).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          if (this.controller.state.phase === "chart") {
            this.controller.sailToPort(pid);
          }
        });
        container.add([ring, dot, labelBg, labelText, hitZone]);
        this.portMarkers.set(pid, { id: pid, container, ring, dot, labelBg, labelText, hitZone });
      }
      this.shipSprite = this.add.image(0, 0, "treasure_junk").setOrigin(0.5, 0.62).setDepth(12);
      this.raiderSprite = this.add.image(0, 0, "raider_junk").setOrigin(0.5, 0.62).setDepth(11).setVisible(false);
      this.stormGfx = this.add.graphics().setDepth(14);
      this.dioramaBg = this.add.image(0, 0, "port_nanjing").setOrigin(0.5, 0.5).setDepth(20).setAlpha(0);
      this.layoutScene(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.stateChangeHandler = (state) => {
        this.syncFromState(state);
      };
      this.controller.on("change", this.stateChangeHandler);
      this.syncFromState(this.controller.state);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        if (this.stateChangeHandler) this.controller.off("change", this.stateChangeHandler);
      });
    }
    layoutScene(width, height) {
      const w = Math.max(width, 320);
      const h = Math.max(height, 240);
      const texW = 2048;
      const texH = 1024;
      const scale = Math.max(w / texW, h / texH);
      const drawW = texW * scale;
      const drawH = texH * scale;
      this.chartBg.setPosition(w * 0.5, h * 0.5).setDisplaySize(drawW, drawH);
      this.dioramaBg.setPosition(w * 0.5, h * 0.5).setDisplaySize(drawW * 1.04, drawH * 1.04);
      this.viewRect = {
        x: (w - drawW) * 0.5,
        y: (h - drawH) * 0.5,
        w: drawW,
        h: drawH
      };
      const shipScale = import_phaser.default.Math.Clamp(Math.min(w, h) / 2600, 0.14, 0.24);
      this.shipSprite.setScale(shipScale);
      this.raiderSprite.setScale(shipScale * 1.15);
      this.redrawSeaLanes();
      this.positionPortMarkers();
    }
    normToWorld(nx, ny) {
      return {
        x: this.viewRect.x + nx * this.viewRect.w,
        y: this.viewRect.y + ny * this.viewRect.h
      };
    }
    redrawSeaLanes() {
      this.laneGfx.clear();
      const state = this.controller.state;
      for (const [key, pts] of Object.entries(SEA_LANES)) {
        const [, toId] = key.split("->");
        const unlocked = PORTS[toId].unlockVoyage <= state.voyage;
        const color = unlocked ? 15319403 : 8227978;
        const alpha = unlocked ? 0.65 : 0.25;
        this.laneGfx.lineStyle(unlocked ? 2.5 : 1.5, color, alpha);
        const worldPts = pts.map((p) => this.normToWorld(p.nx, p.ny));
        for (let i = 0; i < worldPts.length - 1; i++) {
          const a = worldPts[i];
          const b = worldPts[i + 1];
          const dist = import_phaser.default.Math.Distance.Between(a.x, a.y, b.x, b.y);
          const steps = Math.max(4, Math.floor(dist / 14));
          for (let s = 0; s < steps; s += 2) {
            const t0 = s / steps;
            const t1 = Math.min(1, (s + 1) / steps);
            this.laneGfx.beginPath();
            this.laneGfx.moveTo(import_phaser.default.Math.Linear(a.x, b.x, t0), import_phaser.default.Math.Linear(a.y, b.y, t0));
            this.laneGfx.lineTo(import_phaser.default.Math.Linear(a.x, b.x, t1), import_phaser.default.Math.Linear(a.y, b.y, t1));
            this.laneGfx.strokePath();
          }
        }
      }
    }
    positionPortMarkers() {
      const state = this.controller.state;
      const reachable = state.phase === "chart" ? this.controller.getReachablePorts() : [];
      for (const pid of PORT_ORDER) {
        const marker = this.portMarkers.get(pid);
        if (!marker) continue;
        const cfg = PORTS[pid];
        const pos = this.normToWorld(cfg.nx, cfg.ny);
        marker.container.setPosition(pos.x, pos.y);
        const unlocked = cfg.unlockVoyage <= state.voyage;
        const isCurrent = state.currentPort === pid;
        const isReachable = reachable.includes(pid);
        marker.container.setAlpha(unlocked ? 1 : 0.42);
        marker.dot.setFillStyle(isCurrent ? 15319403 : isReachable ? 6530201 : 11021860, 1);
        marker.ring.setStrokeStyle(isReachable ? 3 : 2, isReachable ? 9098439 : 15319403, isReachable ? 1 : 0.7);
        marker.ring.setScale(isReachable ? 1.15 : 1);
      }
    }
    syncFromState(state) {
      const showChart = state.phase === "title" || state.phase === "chart" || state.phase === "sailing" || state.phase === "encounter";
      this.isChartVisible = showChart;
      const targetBg = PORTS[state.currentPort].bgKey;
      if (this.currentBgKey !== targetBg) {
        this.currentBgKey = targetBg;
        this.dioramaBg.setTexture(targetBg);
        this.layoutScene(this.scale.width, this.scale.height);
      }
      this.tweens.killTweensOf(this.dioramaBg);
      this.tweens.add({
        targets: this.dioramaBg,
        alpha: showChart ? 0 : 1,
        duration: 380,
        ease: "Sine.easeInOut"
      });
      this.redrawSeaLanes();
      this.positionPortMarkers();
      const isRaider = state.phase === "encounter" && state.encounter?.kind === "raiders";
      this.raiderSprite.setVisible(isRaider);
    }
    samplePolyline(pts, t) {
      if (pts.length < 2) return { nx: pts[0].nx, ny: pts[0].ny, dx: -1 };
      const clamped = import_phaser.default.Math.Clamp(t, 0, 1);
      const segCount = pts.length - 1;
      const scaled = clamped * segCount;
      const idx = Math.min(segCount - 1, Math.floor(scaled));
      const localT = scaled - idx;
      const a = pts[idx];
      const b = pts[idx + 1];
      return {
        nx: import_phaser.default.Math.Linear(a.nx, b.nx, localT),
        ny: import_phaser.default.Math.Linear(a.ny, b.ny, localT),
        dx: b.nx - a.nx
      };
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.simTime += dt;
      this.controller.step(dt);
      const state = this.controller.state;
      if (!this.isChartVisible && this.dioramaBg.alpha > 0.05) {
        this.dioramaBg.x = this.scale.width * 0.5 + Math.sin(this.simTime * 0.25) * 10;
        this.dioramaBg.y = this.scale.height * 0.5 + Math.cos(this.simTime * 0.2) * 5;
      }
      if (this.isChartVisible) {
        const reachable = state.phase === "chart" ? this.controller.getReachablePorts() : [];
        for (const pid of reachable) {
          const m = this.portMarkers.get(pid);
          if (m) {
            m.ring.setScale(1.12 + Math.sin(this.simTime * 4.2) * 0.16);
          }
        }
      }
      let shipPos;
      let facingRight = false;
      if (state.phase === "title") {
        const loopT = this.simTime * 0.055 % 1;
        const pts = SEA_LANES["malacca->calicut"];
        const sample = this.samplePolyline(pts, loopT);
        shipPos = this.normToWorld(sample.nx, sample.ny);
        facingRight = sample.dx > 0;
      } else if ((state.phase === "sailing" || state.phase === "encounter") && state.sailing) {
        const pts = getLaneWaypoints(state.sailing.fromPort, state.sailing.toPort);
        const sample = this.samplePolyline(pts, state.sailing.progress);
        shipPos = this.normToWorld(sample.nx, sample.ny);
        facingRight = sample.dx > 0;
        state.player.x = sample.nx;
        state.player.y = sample.ny;
      } else {
        const port = PORTS[state.currentPort];
        shipPos = this.normToWorld(port.nx, port.ny);
        shipPos.y -= 26;
        facingRight = state.monsoon === "SW";
      }
      const bob = Math.sin(this.simTime * 2.8) * 3.5;
      const rock = Math.sin(this.simTime * 2.1) * 0.04;
      this.shipSprite.setPosition(shipPos.x, shipPos.y + bob);
      this.shipSprite.setRotation(rock);
      this.shipSprite.setFlipX(facingRight);
      if (this.raiderSprite.visible) {
        this.raiderSprite.setPosition(
          shipPos.x + (facingRight ? 68 : -68),
          shipPos.y + 8 + Math.cos(this.simTime * 3.4) * 4
        );
        this.raiderSprite.setFlipX(!facingRight);
      }
      if (state.phase === "sailing" || state.phase === "title") {
        if (Math.floor(this.simTime * 18) !== Math.floor((this.simTime - dt) * 18)) {
          this.wakePoints.push({ x: shipPos.x, y: shipPos.y + 16, alpha: 0.65 });
          if (this.wakePoints.length > 22) this.wakePoints.shift();
        }
      }
      this.wakeGfx.clear();
      for (let i = this.wakePoints.length - 1; i >= 0; i--) {
        const wp = this.wakePoints[i];
        wp.alpha -= dt * 0.45;
        if (wp.alpha <= 0) {
          this.wakePoints.splice(i, 1);
        } else {
          this.wakeGfx.lineStyle(2, 15660524, wp.alpha);
          this.wakeGfx.strokeCircle(wp.x, wp.y, (1 - wp.alpha) * 16 + 4);
        }
      }
      this.windGfx.clear();
      if (this.isChartVisible) {
        const dirX = state.monsoon === "NE" ? -1 : 1;
        const dirY = state.monsoon === "NE" ? 0.35 : -0.35;
        const color = state.monsoon === "NE" ? 10868979 : 10281939;
        for (const r of this.windRibbons) {
          r.nx = (r.nx + dirX * r.speed * dt + 1) % 1;
          r.ny = 0.12 + (r.ny - 0.12 + dirY * r.speed * dt + 0.78) % 0.78;
          const p0 = this.normToWorld(r.nx, r.ny);
          const p1 = this.normToWorld(r.nx + dirX * r.length, r.ny + dirY * r.length);
          this.windGfx.lineStyle(1.8, color, r.alpha);
          this.windGfx.beginPath();
          this.windGfx.moveTo(p0.x, p0.y);
          this.windGfx.lineTo(p1.x, p1.y);
          this.windGfx.strokePath();
        }
      }
      this.stormGfx.clear();
      if (state.phase === "encounter" && state.encounter?.kind === "squall") {
        this.stormGfx.fillStyle(1253934, 0.34);
        this.stormGfx.fillRect(0, 0, this.scale.width, this.scale.height);
        this.stormGfx.lineStyle(1.5, 13362421, 0.45);
        for (let i = 0; i < 42; i++) {
          const rx = (i * 97 + this.simTime * 420) % (this.scale.width + 120) - 60;
          const ry = (i * 63 + this.simTime * 680) % (this.scale.height + 120) - 60;
          this.stormGfx.beginPath();
          this.stormGfx.moveTo(rx, ry);
          this.stormGfx.lineTo(rx - 14, ry + 26);
          this.stormGfx.strokePath();
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/state.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  var FleetController = class extends eventemitter3_default {
    state;
    paused = false;
    toastTimer = 0;
    constructor() {
      super();
      this.state = this.createInitialState();
    }
    createInitialState() {
      const startPort = PORTS.nanjing;
      return {
        screen: "title",
        phase: "title",
        voyage: 1,
        maxVoyages: 7,
        year: 1405,
        score: 0,
        silver: 220,
        favor: 65,
        maritimePrestige: 25,
        frontierDefense: 55,
        porcelain: 3,
        silk: 3,
        water: 70,
        maxWater: 100,
        hull: 100,
        upgrades: {
          compass: false,
          starboard: false,
          bulkheads: false
        },
        monsoon: "NE",
        currentPort: "nanjing",
        visitedPortsThisVoyage: ["nanjing"],
        completedTradesThisVoyage: [],
        cargoTributes: { envoys: 0, giraffes: 0, aromatics: 0, gemstones: 0 },
        totalTributes: { envoys: 0, giraffes: 0, aromatics: 0, gemstones: 0 },
        sailing: null,
        encounter: null,
        lastSummary: null,
        toast: null,
        gameoverReason: null,
        muted: false,
        player: {
          x: startPort.nx,
          y: startPort.ny,
          port: "nanjing"
        }
      };
    }
    emitChange() {
      this.emit("change", this.state);
    }
    setMuted(muted) {
      this.state.muted = muted;
      this.emitChange();
    }
    setPaused(paused) {
      this.paused = paused;
    }
    showToast(msg, duration = 3.2) {
      this.state.toast = msg;
      this.toastTimer = duration;
      this.emitChange();
    }
    getCurrentDebate() {
      const idx = clamp(this.state.voyage - 1, 0, COURT_DEBATES.length - 1);
      return COURT_DEBATES[idx];
    }
    startNewCampaign() {
      const muted = this.state.muted;
      this.state = this.createInitialState();
      this.state.muted = muted;
      this.state.screen = "playing";
      this.state.phase = "court_debate";
      this.emit("sfx", "gong");
      this.showToast("Voyage 1 (1405): Present your budget before the Imperial Court.");
    }
    resolveCourtDebate(choice) {
      if (this.state.phase !== "court_debate") return;
      const debate = this.getCurrentDebate();
      if (choice === "silk") {
        if (this.state.silk < debate.silkBribeCost) {
          this.showToast("Not enough Fine Silk to appease the ministers!");
          return;
        }
        this.state.silk -= debate.silkBribeCost;
        this.state.silver += debate.baseSilverGrant;
        this.state.favor = clamp(this.state.favor + 6, 0, 100);
        this.state.frontierDefense = clamp(this.state.frontierDefense - 4, 0, 100);
        this.emit("sfx", "trade");
        this.showToast(`Fine silk gifts pacified the ministry! +${debate.baseSilverGrant} Silver, +6 Favor.`);
      } else if (choice === "favor") {
        if (this.state.favor < debate.favorInvokeCost + 5) {
          this.showToast("Imperial Favor is too low to override the court!");
          return;
        }
        this.state.favor = clamp(this.state.favor - debate.favorInvokeCost, 0, 100);
        this.state.silver += debate.baseSilverGrant + 40;
        this.state.maritimePrestige = clamp(this.state.maritimePrestige + 6, 0, 100);
        this.state.frontierDefense = clamp(this.state.frontierDefense - 8, 0, 100);
        this.emit("sfx", "gong");
        this.showToast(`Imperial decree invoked! +${debate.baseSilverGrant + 40} Silver, +6 Prestige.`);
      } else {
        const reducedGrant = Math.max(80, debate.baseSilverGrant - debate.frontierConcedeSilverLoss);
        this.state.silver += reducedGrant;
        this.state.frontierDefense = clamp(this.state.frontierDefense + 14, 0, 100);
        this.state.favor = clamp(this.state.favor + 4, 0, 100);
        this.emit("sfx", "click");
        this.showToast(`Northern garrisons funded (+14 Frontier). Fleet receives +${reducedGrant} Silver.`);
      }
      if (!this.checkCourtCollapse()) {
        this.state.phase = "outfitting";
        this.emitChange();
      }
    }
    buySupply(item) {
      if (this.state.phase !== "outfitting") return;
      const price = item === "porcelain" ? SUPPLY_PRICES.porcelain : item === "silk" ? SUPPLY_PRICES.silk : item === "water" ? SUPPLY_PRICES.water : SUPPLY_PRICES.hullRepair;
      if (this.state.silver < price) {
        this.showToast("Insufficient Treasury Silver.");
        return;
      }
      if (item === "water" && this.state.water >= this.state.maxWater) {
        this.showToast("Fresh-water ships are already at full capacity.");
        return;
      }
      if (item === "hull" && this.state.hull >= 100) {
        this.showToast("Treasure junk hulls are already fully caulked.");
        return;
      }
      this.state.silver -= price;
      if (item === "porcelain") {
        this.state.porcelain += 1;
      } else if (item === "silk") {
        this.state.silk += 1;
      } else if (item === "water") {
        this.state.water = clamp(this.state.water + 25, 0, this.state.maxWater);
      } else {
        this.state.hull = clamp(this.state.hull + 25, 0, 100);
      }
      this.emit("sfx", "trade");
      this.emitChange();
    }
    buyUpgrade(upgradeId) {
      if (this.state.phase !== "outfitting") return;
      if (this.state.upgrades[upgradeId]) return;
      const cfg = UPGRADES[upgradeId];
      if (this.state.silver < cfg.cost) {
        this.showToast(`Need ${cfg.cost} Silver for ${cfg.name}.`);
        return;
      }
      this.state.silver -= cfg.cost;
      this.state.upgrades[upgradeId] = true;
      this.state.maritimePrestige = clamp(this.state.maritimePrestige + 5, 0, 100);
      this.emit("sfx", "chime");
      this.showToast(`Equipped ${cfg.name}! (+5 Maritime Prestige)`);
      this.emitChange();
    }
    departShipyard() {
      if (this.state.phase !== "outfitting") return;
      this.state.phase = "chart";
      this.emit("sfx", "sail");
      this.showToast("Chart your course! Sail westward with the Northeast Monsoon.");
      this.emitChange();
    }
    getReachablePorts() {
      const idx = getPortIndex(this.state.currentPort);
      const result = [];
      if (idx + 1 < PORT_ORDER.length) {
        const nextWest = PORT_ORDER[idx + 1];
        if (PORTS[nextWest].unlockVoyage <= this.state.voyage) {
          result.push(nextWest);
        }
      }
      if (idx - 1 >= 0) {
        result.push(PORT_ORDER[idx - 1]);
      }
      return result;
    }
    computeLegStats(from, to) {
      const fromIdx = getPortIndex(from);
      const toIdx = getPortIndex(to);
      const sailingWest = toIdx > fromIdx;
      const favorableWind = sailingWest && this.state.monsoon === "NE" || !sailingWest && this.state.monsoon === "SW";
      let waterCost = favorableWind ? 18 : 32;
      if (this.state.upgrades.compass) {
        waterCost = Math.round(waterCost * 0.8);
      }
      const durationSec = favorableWind ? 2.4 : 3.2;
      return { sailingWest, favorableWind, waterCost, durationSec };
    }
    waitForMonsoonShift() {
      if (this.state.phase !== "chart") return;
      this.state.monsoon = this.state.monsoon === "NE" ? "SW" : "NE";
      this.state.water = clamp(this.state.water - 5, 0, this.state.maxWater);
      this.state.frontierDefense = clamp(this.state.frontierDefense - 2, 0, 100);
      this.emit("sfx", "chime");
      const dirLabel = this.state.monsoon === "NE" ? "Northeast Monsoon (favors sailing West -> Africa)" : "Southwest Monsoon (favors returning East -> Nanjing)";
      this.showToast(`Seasons turn: ${dirLabel}.`);
      this.checkCourtCollapse();
    }
    sailToPort(targetPort) {
      if (this.state.phase !== "chart") return;
      const reachable = this.getReachablePorts();
      if (!reachable.includes(targetPort)) {
        this.showToast("Select an adjacent unlocked port along the maritime route.");
        return;
      }
      const fromPort = this.state.currentPort;
      const leg = this.computeLegStats(fromPort, targetPort);
      const involvesMalaccaOrHormuz = fromPort === "malacca" || toPortEquals(targetPort, "malacca") || fromPort === "hormuz" || toPortEquals(targetPort, "hormuz");
      let pendingEncounterKind = null;
      if (!leg.favorableWind) {
        pendingEncounterKind = "squall";
      } else if (involvesMalaccaOrHormuz && (this.state.voyage + getPortIndex(targetPort)) % 2 === 0) {
        pendingEncounterKind = "raiders";
      } else if ((this.state.voyage + this.state.visitedPortsThisVoyage.length) % 2 === 1) {
        pendingEncounterKind = "squall";
      }
      this.state.sailing = {
        fromPort,
        toPort: targetPort,
        progress: 0,
        durationSec: leg.durationSec,
        favorableWind: leg.favorableWind,
        waterCost: leg.waterCost,
        encounterTriggered: false,
        encounterPoint: 0.52,
        pendingEncounterKind
      };
      this.state.phase = "sailing";
      this.emit("sfx", "sail");
      this.showToast(
        `Setting sail for ${PORTS[targetPort].name} (${leg.favorableWind ? "Favorable Monsoon" : "Headwind!"})`
      );
      this.emitChange();
    }
    step(dtSeconds) {
      if (this.paused) return;
      const dt = Math.min(Math.max(dtSeconds, 0), 0.1);
      if (this.toastTimer > 0) {
        this.toastTimer -= dt;
        if (this.toastTimer <= 0) {
          this.toastTimer = 0;
          this.state.toast = null;
          this.emitChange();
        }
      }
      if (this.state.phase === "encounter" && this.state.encounter && this.state.encounter.kind === "squall" && !this.state.encounter.resolved) {
        const enc = this.state.encounter;
        const speed = this.state.upgrades.starboard ? 0.95 : 1.25;
        enc.needlePos += enc.needleDir * speed * dt;
        if (enc.needlePos >= 1) {
          enc.needlePos = 1;
          enc.needleDir = -1;
        } else if (enc.needlePos <= 0) {
          enc.needlePos = 0;
          enc.needleDir = 1;
        }
      }
      if (this.state.phase === "sailing" && this.state.sailing) {
        const s = this.state.sailing;
        s.progress += dt / s.durationSec;
        if (s.pendingEncounterKind && !s.encounterTriggered && s.progress >= s.encounterPoint) {
          s.encounterTriggered = true;
          this.triggerEncounter(s.pendingEncounterKind, s.fromPort, s.toPort);
          return;
        }
        if (s.progress >= 1) {
          s.progress = 1;
          this.arriveAtPort(s.toPort, s.waterCost, s.favorableWind);
        }
      }
    }
    triggerEncounter(kind, fromPort, toPort) {
      const sweetHalf = this.state.upgrades.starboard ? 0.18 : 0.12;
      const encounter = kind === "squall" ? {
        kind: "squall",
        title: "Fierce Monsoon Squall!",
        description: "Towering indigo swells and sudden gusts strain the main bamboo-batten sails! Trim the sails when the helm needle enters the celadon zone, or seal the watertight bulkheads.",
        fromPort,
        toPort,
        needlePos: 0.1,
        needleDir: 1,
        sweetMin: 0.5 - sweetHalf,
        sweetMax: 0.5 + sweetHalf,
        resolved: false
      } : {
        kind: "raiders",
        title: "Hostile Coastal Raiders!",
        description: "Dark-sailed raider junks dart out from the strait reefs, eyeing your porcelain and silk holds! Choose your fleet maneuver.",
        fromPort,
        toPort,
        needlePos: 0.5,
        needleDir: 1,
        sweetMin: 0.4,
        sweetMax: 0.6,
        resolved: false
      };
      this.state.encounter = encounter;
      this.state.phase = "encounter";
      this.emit("sfx", "hazard");
      this.emitChange();
    }
    resolveSquallAction(mode) {
      const enc = this.state.encounter;
      if (this.state.phase !== "encounter" || !enc || enc.kind !== "squall" || enc.resolved) return;
      const bulkheadMult = this.state.upgrades.bulkheads ? 0.5 : 1;
      if (mode === "trim") {
        const inSweet = enc.needlePos >= enc.sweetMin && enc.needlePos <= enc.sweetMax;
        if (inSweet) {
          enc.outcomeText = "Masterful seamanship! Your crew reefed the ribbed sails cleanly. Zero hull damage and +4 Maritime Prestige!";
          this.state.maritimePrestige = clamp(this.state.maritimePrestige + 4, 0, 100);
          this.state.score += 60;
          this.emit("sfx", "chime");
        } else {
          const dmg = Math.round(18 * bulkheadMult);
          this.state.hull = clamp(this.state.hull - dmg, 0, 100);
          enc.outcomeText = `A fierce gust snapped a spar! Hull took -${dmg} damage${this.state.upgrades.bulkheads ? " (halved by Watertight Bulkheads)" : ""}.`;
          this.emit("sfx", "hazard");
        }
      } else {
        const dmg = Math.round(10 * bulkheadMult);
        this.state.hull = clamp(this.state.hull - dmg, 0, 100);
        this.state.water = clamp(this.state.water - 4, 0, this.state.maxWater);
        enc.outcomeText = `Crew battened the hatches and rode out the storm. Hull -${dmg}, Water -4.`;
        this.emit("sfx", "click");
      }
      enc.resolved = true;
      this.emitChange();
    }
    resolveRaiderAction(choice) {
      const enc = this.state.encounter;
      if (this.state.phase !== "encounter" || !enc || enc.kind !== "raiders" || enc.resolved) return;
      const bulkheadMult = this.state.upgrades.bulkheads ? 0.5 : 1;
      if (choice === "evade") {
        if (this.state.upgrades.compass || this.state.upgrades.starboard) {
          enc.outcomeText = "Using your Ming navigation instruments, the fleet slipped cleanly through the outer shoals! +5 Maritime Prestige.";
          this.state.maritimePrestige = clamp(this.state.maritimePrestige + 5, 0, 100);
          this.state.score += 75;
          this.emit("sfx", "chime");
        } else {
          const dmg = Math.round(16 * bulkheadMult);
          this.state.hull = clamp(this.state.hull - dmg, 0, 100);
          enc.outcomeText = `Without a Luopan compass, raiders grazed your stern during escape. Hull -${dmg}.`;
          this.emit("sfx", "hazard");
        }
      } else if (choice === "deter") {
        if (this.state.maritimePrestige >= 35) {
          enc.outcomeText = "Your towering imperial dragon banners and bronze gongs awed the raiders into retreat! +6 Maritime Prestige, +4 Favor.";
          this.state.maritimePrestige = clamp(this.state.maritimePrestige + 6, 0, 100);
          this.state.favor = clamp(this.state.favor + 4, 0, 100);
          this.state.score += 90;
          this.emit("sfx", "gong");
        } else {
          const dmg = Math.round(20 * bulkheadMult);
          this.state.hull = clamp(this.state.hull - dmg, 0, 100);
          enc.outcomeText = `Fleet prestige was too modest to intimidate the corsairs! Hull -${dmg} in the skirmish.`;
          this.emit("sfx", "hazard");
        }
      } else {
        if (this.state.silk >= 1) {
          this.state.silk -= 1;
          enc.outcomeText = "You tossed a bolt of silk to buy safe passage through the narrow strait. (-1 Silk, Hull intact)";
          this.emit("sfx", "trade");
        } else {
          const silverLost = Math.min(this.state.silver, 40);
          this.state.silver -= silverLost;
          enc.outcomeText = `With no silk to spare, you paid ${silverLost} Silver in ransom to avoid combat.`;
          this.emit("sfx", "click");
        }
      }
      enc.resolved = true;
      this.emitChange();
    }
    continueAfterEncounter() {
      if (this.state.phase !== "encounter") return;
      this.state.encounter = null;
      if (this.checkCourtCollapse()) return;
      this.state.phase = "sailing";
      this.emitChange();
    }
    arriveAtPort(portId, waterCost, favorableWind) {
      this.state.sailing = null;
      this.state.currentPort = portId;
      this.state.player = {
        x: PORTS[portId].nx,
        y: PORTS[portId].ny,
        port: portId
      };
      if (!this.state.visitedPortsThisVoyage.includes(portId)) {
        this.state.visitedPortsThisVoyage.push(portId);
      }
      if (this.state.water >= waterCost) {
        this.state.water -= waterCost;
      } else {
        const deficit = waterCost - this.state.water;
        this.state.water = 0;
        const thirstPenalty = Math.min(24, Math.ceil(deficit * 0.8));
        this.state.hull = clamp(this.state.hull - thirstPenalty, 0, 100);
        this.state.favor = clamp(this.state.favor - 8, 0, 100);
        this.showToast(`Fresh-water shortage! Crew morale & hull suffered (-${thirstPenalty} Hull, -8 Favor).`);
      }
      const maxUnlockedIdx = PORT_ORDER.reduce((acc, pid, i) => PORTS[pid].unlockVoyage <= this.state.voyage ? i : acc, 0);
      if (getPortIndex(portId) === maxUnlockedIdx && this.state.monsoon === "NE") {
        this.state.monsoon = "SW";
      }
      if (this.checkCourtCollapse()) return;
      if (portId === "nanjing") {
        if (this.state.visitedPortsThisVoyage.length > 1) {
          this.completeVoyageAtNanjing();
        } else {
          this.state.phase = "outfitting";
          this.emit("sfx", "chime");
          this.emitChange();
        }
      } else {
        this.state.phase = "port";
        this.emit("sfx", "chime");
        if (favorableWind) {
          this.showToast(`Arrived at ${PORTS[portId].name} with swift monsoon winds!`);
        } else {
          this.showToast(`Arrived at ${PORTS[portId].name} after battling headwinds.`);
        }
        this.emitChange();
      }
    }
    executePortTrade(tradeId) {
      if (this.state.phase !== "port") return;
      const port = PORTS[this.state.currentPort];
      const offer = port.trades.find((t) => t.id === tradeId);
      if (!offer) return;
      if (this.state.completedTradesThisVoyage.includes(tradeId)) return;
      if (this.state.porcelain < offer.costPorcelain || this.state.silk < offer.costSilk) {
        this.showToast("Not enough Porcelain or Fine Silk for this diplomatic exchange.");
        return;
      }
      this.state.porcelain -= offer.costPorcelain;
      this.state.silk -= offer.costSilk;
      this.state.cargoTributes[offer.rewardType] += offer.rewardAmount;
      this.state.maritimePrestige = clamp(this.state.maritimePrestige + offer.prestigeBonus, 0, 100);
      this.state.score += offer.prestigeBonus * 15;
      this.state.completedTradesThisVoyage.push(tradeId);
      this.emit("sfx", offer.featured ? "gong" : "trade");
      this.showToast(`Secured ${offer.label}! (+${offer.prestigeBonus} Maritime Prestige)`);
      this.emitChange();
    }
    refillWaterAtPort() {
      if (this.state.phase !== "port") return;
      const port = PORTS[this.state.currentPort];
      if (this.state.water >= this.state.maxWater) {
        this.showToast("Fresh-water casks are already brimming.");
        return;
      }
      if (this.state.silver < port.waterRefillCost) {
        this.showToast(`Need ${port.waterRefillCost} Silver to replenish fresh water.`);
        return;
      }
      this.state.silver -= port.waterRefillCost;
      this.state.water = clamp(this.state.water + 40, 0, this.state.maxWater);
      this.emit("sfx", "trade");
      this.showToast(`Replenished +40 Fresh Water at ${port.name}.`);
      this.emitChange();
    }
    leavePortToChart() {
      if (this.state.phase !== "port") return;
      this.state.phase = "chart";
      this.emit("sfx", "click");
      this.emitChange();
    }
    completeVoyageAtNanjing() {
      const c = this.state.cargoTributes;
      const prestigeEarned = c.envoys * 10 + c.giraffes * 24 + c.aromatics * 4 + c.gemstones * 7;
      const favorEarned = c.envoys * 6 + c.giraffes * 16 + c.aromatics * 2 + c.gemstones * 4 - 4;
      const scoreEarned = 200 + c.envoys * 180 + c.giraffes * 500 + c.aromatics * 80 + c.gemstones * 140;
      this.state.maritimePrestige = clamp(this.state.maritimePrestige + prestigeEarned, 0, 100);
      this.state.favor = clamp(this.state.favor + favorEarned, 0, 100);
      this.state.score += scoreEarned;
      ["envoys", "giraffes", "aromatics", "gemstones"].forEach((k) => {
        this.state.totalTributes[k] += c[k];
      });
      const summaryNote = c.giraffes > 0 ? "The entire court marvels at the auspicious Giraffe (Qilin)! Imperial chroniclers hail your voyage as a heavenly triumph." : c.envoys > 0 ? "Foreign tributary envoys bow before the Dragon Throne, silencing skeptical ministers for now." : prestigeEarned > 0 ? "Exotic aromatics and gleaming gems enrich the imperial treasury, bolstering maritime ambitions." : "The fleet returned safely, though empty holds embolden conservative court officials.";
      const summary = {
        voyage: this.state.voyage,
        year: this.state.year,
        envoysReturned: c.envoys,
        giraffesReturned: c.giraffes,
        aromaticsReturned: c.aromatics,
        gemstonesReturned: c.gemstones,
        prestigeEarned,
        favorEarned,
        scoreEarned,
        summaryNote
      };
      this.state.lastSummary = summary;
      this.state.cargoTributes = { envoys: 0, giraffes: 0, aromatics: 0, gemstones: 0 };
      this.emit("sfx", "gong");
      if (this.state.voyage >= this.state.maxVoyages) {
        this.state.phase = "victory";
        this.state.screen = "gameover";
      } else {
        this.state.phase = "voyage_summary";
      }
      this.emitChange();
    }
    advanceToNextVoyage() {
      if (this.state.phase !== "voyage_summary") return;
      this.state.voyage += 1;
      const debate = this.getCurrentDebate();
      this.state.year = debate.year;
      this.state.monsoon = "NE";
      this.state.visitedPortsThisVoyage = ["nanjing"];
      this.state.completedTradesThisVoyage = [];
      this.state.hull = clamp(this.state.hull + 15, 0, 100);
      this.state.water = clamp(Math.max(this.state.water, 50), 0, this.state.maxWater);
      this.state.phase = "court_debate";
      this.emit("sfx", "gong");
      this.showToast(`Voyage ${this.state.voyage} (${this.state.year}): New ports & court debates await!`);
      this.emitChange();
    }
    checkCourtCollapse() {
      if (this.state.hull <= 0) {
        this.state.phase = "gameover";
        this.state.screen = "gameover";
        this.state.gameoverReason = "The flagship treasure junk foundered at sea. The Ming maritime expeditions have been halted.";
        this.emit("sfx", "hazard");
        this.emitChange();
        return true;
      }
      if (this.state.favor <= 0) {
        this.state.phase = "gameover";
        this.state.screen = "gameover";
        this.state.gameoverReason = "Imperial Favor collapsed! Skeptical court officials persuaded the throne to recall the fleet and burn the sailing logs.";
        this.emit("sfx", "hazard");
        this.emitChange();
        return true;
      }
      if (this.state.frontierDefense <= 0) {
        this.state.phase = "gameover";
        this.state.screen = "gameover";
        this.state.gameoverReason = "Northern Frontier Defense crumbled! Emergency war decrees diverted all shipyard timber and silver northward.";
        this.emit("sfx", "hazard");
        this.emitChange();
        return true;
      }
      return false;
    }
  };
  function toPortEquals(a, b) {
    return a === b;
  }

  // src/ui/ScrollUI.ts
  var ScrollUI = class {
    root;
    controller;
    onUserGesture;
    onToggleMute;
    needleEl = null;
    lastRenderSignature = "";
    constructor(root, controller, opts) {
      this.root = root;
      this.controller = controller;
      this.onUserGesture = opts.onUserGesture;
      this.onToggleMute = opts.onToggleMute;
      this.controller.on("change", (state) => this.render(state));
      this.render(this.controller.state);
    }
    syncNeedle() {
      const enc = this.controller.state.encounter;
      if (this.needleEl && enc && enc.kind === "squall" && !enc.resolved) {
        this.needleEl.style.left = `${(enc.needlePos * 100).toFixed(1)}%`;
      }
    }
    render(state) {
      const sig = JSON.stringify({
        phase: state.phase,
        voyage: state.voyage,
        silver: state.silver,
        favor: state.favor,
        prestige: state.maritimePrestige,
        frontier: state.frontierDefense,
        porcelain: state.porcelain,
        silk: state.silk,
        water: state.water,
        hull: state.hull,
        upgrades: state.upgrades,
        monsoon: state.monsoon,
        port: state.currentPort,
        trades: state.completedTradesThisVoyage,
        cargo: state.cargoTributes,
        encResolved: state.encounter?.resolved,
        encKind: state.encounter?.kind,
        toast: state.toast,
        muted: state.muted
      });
      if (sig === this.lastRenderSignature) return;
      this.lastRenderSignature = sig;
      this.needleEl = null;
      const hudHtml = state.phase === "title" ? "" : this.renderHudBar(state);
      const toastHtml = state.toast ? `<div class="toast-banner">${escapeHtml(state.toast)}</div>` : "";
      let bodyHtml = "";
      switch (state.phase) {
        case "title":
          bodyHtml = this.renderTitle(state);
          break;
        case "court_debate":
          bodyHtml = this.renderCourtDebate(state);
          break;
        case "outfitting":
          bodyHtml = this.renderOutfitting(state);
          break;
        case "chart":
          bodyHtml = this.renderChartDock(state);
          break;
        case "sailing":
          bodyHtml = this.renderSailingBanner(state);
          break;
        case "encounter":
          bodyHtml = this.renderEncounter(state);
          break;
        case "port":
          bodyHtml = this.renderPortDioramaPanel(state);
          break;
        case "voyage_summary":
          bodyHtml = this.renderVoyageSummary(state);
          break;
        case "victory":
          bodyHtml = this.renderVictory(state);
          break;
        case "gameover":
          bodyHtml = this.renderGameOver(state);
          break;
      }
      this.root.innerHTML = `${hudHtml}${toastHtml}${bodyHtml}`;
      this.bindEvents(state);
    }
    renderHudBar(state) {
      const monsoonLabel = state.monsoon === "NE" ? "NE Monsoon \u2199 (West)" : "SW Monsoon \u2197 (East)";
      const monsoonClass = state.monsoon === "NE" ? "monsoon-ne" : "monsoon-sw";
      return `
      <header class="hud-bar" role="status">
        <div class="hud-group">
          <span class="hud-voyage-badge">Voyage ${state.voyage}/${state.maxVoyages} \xB7 ${state.year}</span>
          <span class="hud-pill ${monsoonClass}" title="Northeast Monsoon aids sailing West to Africa; Southwest Monsoon aids returning East to Nanjing.">${monsoonLabel}</span>
          <span class="hud-pill" title="Treasury Silver for supplies & upgrades">Silver <strong>${state.silver}</strong></span>
          <span class="hud-pill" title="Diplomatic Gifts: Porcelain & Fine Silk">Porcelain <strong>${state.porcelain}</strong> \xB7 Silk <strong>${state.silk}</strong></span>
          <span class="hud-pill ${state.water <= 20 ? "warn" : ""}" title="Fresh-Water Ships supply">Water <strong>${state.water}/${state.maxWater}</strong></span>
        </div>
        <div class="hud-group">
          <div class="hud-gauges">
            ${this.renderGauge("Favor", state.favor, "fill-favor")}
            ${this.renderGauge("Prestige", state.maritimePrestige, "fill-prestige")}
            ${this.renderGauge("Frontier", state.frontierDefense, "fill-frontier")}
            ${this.renderGauge("Hull", state.hull, "fill-hull")}
          </div>
          <button class="icon-btn" data-action="mute" aria-label="Toggle Sound" title="Toggle Music & SFX">
            ${state.muted ? "Muted" : "Sound"}
          </button>
        </div>
      </header>
    `;
    }
    renderGauge(label, val, fillClass) {
      return `
      <div class="mini-gauge" title="${label}: ${val}/100">
        <div class="mini-gauge-label"><span>${label}</span><span>${val}</span></div>
        <div class="mini-gauge-track">
          <div class="mini-gauge-fill ${fillClass}" style="width:${Math.max(0, Math.min(100, val))}%"></div>
        </div>
      </div>
    `;
    }
    renderTitle(state) {
      return `
      <div class="title-screen">
        <section class="scroll-panel title-card">
          <span class="cinnabar-seal">Imperial Maritime Scroll \xB7 1405\u20131433</span>
          <h1>Ming Treasure Fleet</h1>
          <div class="title-subtitle">Seven Voyages Across the Western Ocean</div>
          <p class="title-desc">
            Command the Nanjing shipyard as Imperial Quartermaster. Balance court budgets against
            northern frontier defense, time the Indian Ocean monsoons, weather fierce squalls and
            raiders, and return with envoys, rare aromatics, pearls, and the auspicious giraffe.
          </p>
          <div class="title-pillars">
            <span class="pillar-tag">Court Debates</span>
            <span class="pillar-tag">Monsoon Charting</span>
            <span class="pillar-tag">Port Diplomacy</span>
          </div>
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; justify-content:center;">
            <button class="ming-btn" data-action="start-campaign">Begin First Voyage</button>
            <button class="ming-btn parchment compact" data-action="mute">${state.muted ? "Sound: Off" : "Sound: On"}</button>
          </div>
        </section>
      </div>
    `;
    }
    renderCourtDebate(state) {
      const d = this.controller.getCurrentDebate();
      const canSilk = state.silk >= d.silkBribeCost;
      const canFavor = state.favor >= d.favorInvokeCost + 5;
      return `
      <main class="stage-center">
        <section class="scroll-panel panel-wide">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">Nanjing Imperial Audience \xB7 Voyage ${d.voyage} (${d.year})</span>
              <h2 style="margin-top:4px;">Court Budget Debate</h2>
            </div>
            <div class="tribute-strip">
              <span class="tribute-pill">Score: ${state.score}</span>
            </div>
          </div>

          <div class="debate-layout">
            <div class="portrait-frame">
              <img src="assets/sprites/court_minister.png" alt="Ming Court Minister" />
            </div>
            <div class="speech-box">
              <strong>${escapeHtml(d.ministerTitle)}:</strong><br />
              ${escapeHtml(d.quote)}
            </div>
          </div>

          <div class="choice-grid">
            <button class="choice-card" data-debate="silk" ${canSilk ? "" : "disabled"}>
              <div>
                <div class="choice-title">Appease with Fine Silk</div>
                <p class="choice-desc">Discreetly gift embroidered silk bolts to key ministry officials to secure full funding.</p>
              </div>
              <div class="choice-effect">Cost: ${d.silkBribeCost} Silk \xB7 Gain: +${d.baseSilverGrant} Silver, +6 Favor</div>
            </button>

            <button class="choice-card" data-debate="favor" ${canFavor ? "" : "disabled"}>
              <div>
                <div class="choice-title">Invoke Imperial Favor</div>
                <p class="choice-desc">Call upon the Dragon Throne\u2019s direct mandate to push an expanded fleet budget through.</p>
              </div>
              <div class="choice-effect">Cost: -${d.favorInvokeCost} Favor, -8 Frontier \xB7 Gain: +${d.baseSilverGrant + 40} Silver, +6 Prestige</div>
            </button>

            <button class="choice-card" data-debate="concede">
              <div>
                <div class="choice-title">Concede Frontier Funds</div>
                <p class="choice-desc">Yield part of your stipend to northern frontier garrisons to preserve court stability.</p>
              </div>
              <div class="choice-effect">Gain: +${Math.max(80, d.baseSilverGrant - d.frontierConcedeSilverLoss)} Silver, +14 Frontier, +4 Favor</div>
            </button>
          </div>
        </section>
      </main>
    `;
    }
    renderOutfitting(state) {
      const upgradeKeys = ["compass", "starboard", "bulkheads"];
      return `
      <main class="stage-center">
        <section class="scroll-panel panel-wide">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">Longjiang Imperial Shipyard</span>
              <h2 style="margin-top:4px;">Outfit the Treasure Fleet</h2>
            </div>
            <div class="tribute-strip">
              <span class="tribute-pill">Treasury: ${state.silver} Silver</span>
              <span class="tribute-pill">Ports Unlocked: ${this.getUnlockedPortNames(state)}</span>
            </div>
          </div>

          <div class="outfit-grid">
            <div class="outfit-section">
              <h3>Diplomatic Cargo & Fleet Supplies</h3>
              <div class="supply-row">
                <div class="supply-info">
                  <span class="supply-name">Blue-and-White Porcelain (${state.porcelain})</span>
                  <span class="supply-hint">Prized diplomatic gift for aromatics & gems</span>
                </div>
                <button class="ming-btn parchment compact" data-buy="porcelain" ${state.silver < SUPPLY_PRICES.porcelain ? "disabled" : ""}>
                  +1 (${SUPPLY_PRICES.porcelain} Ag)
                </button>
              </div>

              <div class="supply-row">
                <div class="supply-info">
                  <span class="supply-name">Imperial Fine Silk (${state.silk})</span>
                  <span class="supply-hint">Secures envoys, giraffes & court appeasement</span>
                </div>
                <button class="ming-btn parchment compact" data-buy="silk" ${state.silver < SUPPLY_PRICES.silk ? "disabled" : ""}>
                  +1 (${SUPPLY_PRICES.silk} Ag)
                </button>
              </div>

              <div class="supply-row">
                <div class="supply-info">
                  <span class="supply-name">Fresh-Water Ships (${state.water}/${state.maxWater})</span>
                  <span class="supply-hint">Essential to cross open Indian Ocean legs</span>
                </div>
                <button class="ming-btn secondary compact" data-buy="water" ${state.silver < SUPPLY_PRICES.water || state.water >= state.maxWater ? "disabled" : ""}>
                  +25 (${SUPPLY_PRICES.water} Ag)
                </button>
              </div>

              <div class="supply-row">
                <div class="supply-info">
                  <span class="supply-name">Caulk & Repair Hull (${state.hull}/100)</span>
                  <span class="supply-hint">Restore teak planking and bamboo-batten masts</span>
                </div>
                <button class="ming-btn cobalt compact" data-buy="hull" ${state.silver < SUPPLY_PRICES.hullRepair || state.hull >= 100 ? "disabled" : ""}>
                  +25 (${SUPPLY_PRICES.hullRepair} Ag)
                </button>
              </div>
            </div>

            <div class="outfit-section">
              <h3>Ming Navigation & Ship Engineering</h3>
              ${upgradeKeys.map((uid) => {
        const cfg = UPGRADES[uid];
        const owned = state.upgrades[uid];
        return `
                    <div class="supply-row">
                      <div class="supply-info">
                        <span class="supply-name">${cfg.name}</span>
                        <span class="supply-hint">${cfg.shortBenefit}</span>
                      </div>
                      ${owned ? `<span class="upgrade-badge">Equipped</span>` : `<button class="ming-btn compact" data-upgrade="${uid}" ${state.silver < cfg.cost ? "disabled" : ""}>${cfg.cost} Ag</button>`}
                    </div>
                  `;
      }).join("")}
            </div>
          </div>

          <div class="panel-footer">
            <span class="panel-lead">Tip: Pack at least 50+ Fresh Water and mixed Porcelain & Silk before sailing westward.</span>
            <button class="ming-btn" data-action="depart">Set Sail to Maritime Chart \u2192</button>
          </div>
        </section>
      </main>
    `;
    }
    renderChartDock(state) {
      const current = PORTS[state.currentPort];
      const reachable = this.controller.getReachablePorts();
      const cargoCount = state.cargoTributes.envoys + state.cargoTributes.giraffes + state.cargoTributes.aromatics + state.cargoTributes.gemstones;
      return `
      <div style="flex:1; pointer-events:none;"></div>
      <footer class="scroll-panel chart-dock">
        <div class="dock-status">
          <div class="dock-title">Anchored: ${current.name} (${current.region})</div>
          <div class="dock-sub">
            Tribute Hold: ${cargoCount} items \xB7 Tap a port pin on the chart or choose below.
          </div>
        </div>

        <div class="route-buttons">
          ${reachable.map((pid) => {
        const p = PORTS[pid];
        const leg = this.controller.computeLegStats(state.currentPort, pid);
        const isHome = pid === "nanjing";
        return `
                <button class="route-chip ${isHome ? "return-home" : ""}" data-sail="${pid}">
                  <span class="route-chip-name">${isHome ? "Return to " : "Sail to "}${p.name}</span>
                  <span class="route-chip-meta ${leg.favorableWind ? "" : "headwind"}">
                    ${leg.favorableWind ? "With Monsoon" : "Headwind!"} \xB7 -${leg.waterCost} Water
                  </span>
                </button>
              `;
      }).join("")}
          <button class="ming-btn parchment compact" data-action="wait-monsoon" title="Wait for the monsoon wind to reverse (-5 Water, -2 Frontier)">
            Shift Monsoon
          </button>
        </div>
      </footer>
    `;
    }
    renderSailingBanner(state) {
      const dest = state.sailing ? PORTS[state.sailing.toPort].name : "Port";
      return `
      <div style="flex:1; pointer-events:none;"></div>
      <footer class="scroll-panel chart-dock" style="justify-content:center;">
        <div class="dock-title">Sailing toward ${dest}\u2026 ${state.sailing?.favorableWind ? "Ribbed sails catch the monsoon wind!" : "Tacking hard against headwinds!"}</div>
      </footer>
    `;
    }
    renderEncounter(state) {
      const enc = state.encounter;
      if (!enc) return "";
      if (enc.resolved) {
        return `
        <main class="stage-center">
          <section class="scroll-panel panel-medium">
            <div class="panel-header">
              <h2>${escapeHtml(enc.title)} \u2014 Outcome</h2>
            </div>
            <p class="panel-lead" style="font-size:15px; color:var(--ink);">${escapeHtml(enc.outcomeText ?? "")}</p>
            <div class="panel-footer" style="justify-content:flex-end;">
              <button class="ming-btn" data-action="continue-sail">Resume Voyage \u2192</button>
            </div>
          </section>
        </main>
      `;
      }
      if (enc.kind === "squall") {
        const leftPct = (enc.sweetMin * 100).toFixed(1);
        const widthPct = ((enc.sweetMax - enc.sweetMin) * 100).toFixed(1);
        return `
        <main class="stage-center">
          <section class="scroll-panel panel-medium">
            <div class="panel-header">
              <div>
                <span class="cinnabar-seal">At-Sea Hazard</span>
                <h2 style="margin-top:4px;">${escapeHtml(enc.title)}</h2>
              </div>
            </div>
            <p class="panel-lead">${escapeHtml(enc.description)}</p>
            <div class="squall-meter-wrap">
              <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700;">
                <span>Helm Trim Timing</span>
                <span>${state.upgrades.starboard ? "Star-Altitude Board: Wide Safe Zone" : "Hit the Celadon Zone!"}</span>
              </div>
              <div class="squall-track">
                <div class="squall-sweetspot" style="left:${leftPct}%; width:${widthPct}%;"></div>
                <div class="squall-needle" id="squall-needle" style="left:${(enc.needlePos * 100).toFixed(1)}%;"></div>
              </div>
            </div>
            <div class="panel-footer">
              <button class="ming-btn" data-squall="trim">Trim Sails Now! (Space)</button>
              <button class="ming-btn cobalt compact" data-squall="bulkheads">
                Seal Bulkheads (${state.upgrades.bulkheads ? "-5 Hull" : "-10 Hull"}, -4 Water)
              </button>
            </div>
          </section>
        </main>
      `;
      }
      return `
      <main class="stage-center">
        <section class="scroll-panel panel-wide">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">Strait Ambush</span>
              <h2 style="margin-top:4px;">${escapeHtml(enc.title)}</h2>
            </div>
          </div>
          <div class="debate-layout">
            <div class="portrait-frame">
              <img src="assets/sprites/raider_junk.png" alt="Hostile Coastal Raider Junk" />
            </div>
            <p class="panel-lead" style="font-size:15px;">${escapeHtml(enc.description)}</p>
          </div>
          <div class="choice-grid">
            <button class="choice-card" data-raider="evade">
              <div>
                <div class="choice-title">Evade via Navigation</div>
                <p class="choice-desc">Thread the outer shoals to shake off the lighter raider craft.</p>
              </div>
              <div class="choice-effect">${state.upgrades.compass || state.upgrades.starboard ? "Guaranteed Clean Escape (+5 Prestige)" : "Risky without Compass (-16 Hull)"}</div>
            </button>
            <button class="choice-card" data-raider="deter">
              <div>
                <div class="choice-title">Deter with Fleet Prestige</div>
                <p class="choice-desc">Sound the war gongs and unfurl imperial dragon banners.</p>
              </div>
              <div class="choice-effect">${state.maritimePrestige >= 35 ? "Prestige \u2265 35: Raiders Flee! (+6 Prestige)" : "Need 35 Prestige (Otherwise -20 Hull)"}</div>
            </button>
            <button class="choice-card" data-raider="parley">
              <div>
                <div class="choice-title">Bribe Safe Passage</div>
                <p class="choice-desc">Toss silk or silver to clear the strait without risking the hulls.</p>
              </div>
              <div class="choice-effect">${state.silk >= 1 ? "Cost: 1 Fine Silk \xB7 Zero Hull Damage" : "Cost: up to 40 Silver \xB7 Zero Hull Damage"}</div>
            </button>
          </div>
        </section>
      </main>
    `;
    }
    renderPortDioramaPanel(state) {
      const port = PORTS[state.currentPort];
      return `
      <main class="stage-center">
        <section class="scroll-panel panel-wide">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">${escapeHtml(port.region)}</span>
              <h2 style="margin-top:4px;">${escapeHtml(port.name)} \u2014 ${escapeHtml(port.title)}</h2>
            </div>
            <div class="tribute-strip">
              <span class="tribute-pill">Envoys: ${state.cargoTributes.envoys}</span>
              <span class="tribute-pill">Giraffes: ${state.cargoTributes.giraffes}</span>
              <span class="tribute-pill">Aromatics: ${state.cargoTributes.aromatics}</span>
              <span class="tribute-pill">Gems: ${state.cargoTributes.gemstones}</span>
            </div>
          </div>

          <p class="panel-lead"><strong>${escapeHtml(port.rulerName)}:</strong> \u201C${escapeHtml(port.greeting)}\u201D</p>

          <div class="trade-grid">
            ${port.trades.map((t) => {
        const done = state.completedTradesThisVoyage.includes(t.id);
        const canAfford = state.porcelain >= t.costPorcelain && state.silk >= t.costSilk;
        const costParts = [];
        if (t.costPorcelain > 0) costParts.push(`${t.costPorcelain} Porcelain`);
        if (t.costSilk > 0) costParts.push(`${t.costSilk} Silk`);
        return `
                  <div class="trade-card ${t.featured ? "featured" : ""}">
                    <div class="trade-top">
                      ${t.spritePath ? `<img class="trade-thumb" src="${t.spritePath}" alt="${escapeHtml(t.label)}" />` : ""}
                      <div>
                        <div class="choice-title">${escapeHtml(t.label)}</div>
                        <div class="supply-hint">+${t.rewardAmount} ${t.rewardType} \xB7 +${t.prestigeBonus} Prestige</div>
                      </div>
                    </div>
                    <p class="choice-desc">${escapeHtml(t.description)}</p>
                    <button class="ming-btn ${t.featured ? "" : "secondary"} compact" data-trade="${t.id}" ${done || !canAfford ? "disabled" : ""}>
                      ${done ? "Secured Aboard" : `Exchange (${costParts.join(" + ")})`}
                    </button>
                  </div>
                `;
      }).join("")}
          </div>

          <div class="panel-footer">
            <button class="ming-btn cobalt compact" data-action="refill-water" ${state.silver < port.waterRefillCost || state.water >= state.maxWater ? "disabled" : ""}>
              Refill +40 Fresh Water (${port.waterRefillCost} Ag)
            </button>
            <button class="ming-btn" data-action="leave-port">Return to Maritime Chart \u2192</button>
          </div>
        </section>
      </main>
    `;
    }
    renderVoyageSummary(state) {
      const s = state.lastSummary;
      if (!s) return "";
      return `
      <main class="stage-center">
        <section class="scroll-panel panel-medium">
          <div class="panel-header">
            <div>
              <span class="cinnabar-seal">Return to Nanjing</span>
              <h2 style="margin-top:4px;">Voyage ${s.voyage} (${s.year}) Complete!</h2>
            </div>
            <span class="tribute-pill">+${s.scoreEarned} Score</span>
          </div>
          <p class="panel-lead" style="font-size:15px; color:var(--ink);">${escapeHtml(s.summaryNote)}</p>
          <div class="tribute-strip">
            <span class="tribute-pill">Envoys: ${s.envoysReturned}</span>
            <span class="tribute-pill">Giraffes: ${s.giraffesReturned}</span>
            <span class="tribute-pill">Aromatics: ${s.aromaticsReturned}</span>
            <span class="tribute-pill">Gems & Pearls: ${s.gemstonesReturned}</span>
          </div>
          <div class="panel-lead">
            Court Impact: <strong>+${s.prestigeEarned} Maritime Prestige</strong> \xB7
            <strong>${s.favorEarned >= 0 ? "+" : ""}${s.favorEarned} Imperial Favor</strong>
          </div>
          <div class="panel-footer" style="justify-content:flex-end;">
            <button class="ming-btn" data-action="next-voyage">Prepare Voyage ${s.voyage + 1} \u2192</button>
          </div>
        </section>
      </main>
    `;
    }
    renderVictory(state) {
      return `
      <main class="stage-center">
        <section class="scroll-panel panel-medium" style="text-align:center; align-items:center;">
          <span class="cinnabar-seal">Dynastic Triumph \xB7 1405\u20131433</span>
          <h2>Seven Grand Voyages Completed!</h2>
          <p class="panel-lead" style="font-size:15px; color:var(--ink);">
            Your colossal treasure fleet linked Nanjing with Malacca, Calicut, Hormuz, and East Africa,
            leaving an immortal scroll of maritime diplomacy and navigation.
          </p>
          <div class="tribute-strip" style="justify-content:center;">
            <span class="tribute-pill">Final Score: ${state.score}</span>
            <span class="tribute-pill">Envoys: ${state.totalTributes.envoys}</span>
            <span class="tribute-pill">Giraffes: ${state.totalTributes.giraffes}</span>
            <span class="tribute-pill">Aromatics: ${state.totalTributes.aromatics}</span>
            <span class="tribute-pill">Gems: ${state.totalTributes.gemstones}</span>
          </div>
          <button class="ming-btn" data-action="start-campaign">Sail a New Campaign</button>
        </section>
      </main>
    `;
    }
    renderGameOver(state) {
      return `
      <main class="stage-center">
        <section class="scroll-panel panel-medium" style="text-align:center; align-items:center;">
          <span class="cinnabar-seal">Imperial Recall Decree</span>
          <h2>Expedition Halted (Voyage ${state.voyage})</h2>
          <p class="panel-lead" style="font-size:15px; color:var(--ink);">
            ${escapeHtml(state.gameoverReason ?? "The Ming court has suspended the maritime expeditions.")}
          </p>
          <div class="tribute-strip" style="justify-content:center;">
            <span class="tribute-pill">Expedition Score: ${state.score}</span>
            <span class="tribute-pill">Prestige: ${state.maritimePrestige}</span>
          </div>
          <button class="ming-btn" data-action="start-campaign">Begin New Expedition</button>
        </section>
      </main>
    `;
    }
    getUnlockedPortNames(state) {
      return Object.values(PORTS).filter((p) => p.id !== "nanjing" && p.unlockVoyage <= state.voyage).map((p) => p.name).join(", ");
    }
    bindEvents(state) {
      this.needleEl = this.root.querySelector("#squall-needle");
      this.root.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.onUserGesture();
          const action = btn.dataset.action;
          if (action === "start-campaign") {
            this.controller.startNewCampaign();
          } else if (action === "mute") {
            this.onToggleMute();
          } else if (action === "depart") {
            this.controller.departShipyard();
          } else if (action === "wait-monsoon") {
            this.controller.waitForMonsoonShift();
          } else if (action === "continue-sail") {
            this.controller.continueAfterEncounter();
          } else if (action === "refill-water") {
            this.controller.refillWaterAtPort();
          } else if (action === "leave-port") {
            this.controller.leavePortToChart();
          } else if (action === "next-voyage") {
            this.controller.advanceToNextVoyage();
          }
          if (btn.dataset.debate) {
            this.controller.resolveCourtDebate(btn.dataset.debate);
          }
          if (btn.dataset.buy) {
            this.controller.buySupply(btn.dataset.buy);
          }
          if (btn.dataset.upgrade) {
            this.controller.buyUpgrade(btn.dataset.upgrade);
          }
          if (btn.dataset.sail) {
            this.controller.sailToPort(btn.dataset.sail);
          }
          if (btn.dataset.squall) {
            this.controller.resolveSquallAction(btn.dataset.squall);
          }
          if (btn.dataset.raider) {
            this.controller.resolveRaiderAction(btn.dataset.raider);
          }
          if (btn.dataset.trade) {
            this.controller.executePortTrade(btn.dataset.trade);
          }
        });
      });
      void state;
    }
  };
  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const controller = new FleetController();
    const audio = new FleetAudio();
    controller.setMuted(audio.isMuted());
    void audio.preload();
    controller.on("sfx", (key) => {
      audio.playSfx(key);
    });
    const fleetScene = new FleetScene();
    fleetScene.setController(controller);
    const gameRoot = document.getElementById("game-root");
    const uiRoot = document.getElementById("ui-overlay");
    if (!gameRoot || !uiRoot) {
      throw new Error("Missing #game-root or #ui-overlay in index.html");
    }
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: gameRoot,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#173438",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [fleetScene]
    });
    game.events.once(import_phaser2.default.Core.Events.READY, () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
        });
      }
    });
    const unlockAudio = () => {
      audio.unlockAndStartBgm();
    };
    const toggleMute = () => {
      const muted = audio.toggleMute();
      controller.setMuted(muted);
    };
    const ui = new ScrollUI(uiRoot, controller, {
      onUserGesture: unlockAudio,
      onToggleMute: toggleMute
    });
    const syncLoop = () => {
      ui.syncNeedle();
      requestAnimationFrame(syncLoop);
    };
    requestAnimationFrame(syncLoop);
    window.addEventListener("keydown", (e) => {
      if (e.key === "m" || e.key === "M") {
        toggleMute();
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        unlockAudio();
        const s = controller.state;
        if (s.phase === "title") {
          e.preventDefault();
          controller.startNewCampaign();
        } else if (s.phase === "encounter" && s.encounter?.kind === "squall" && !s.encounter.resolved) {
          e.preventDefault();
          controller.resolveSquallAction("trim");
        } else if (s.phase === "encounter" && s.encounter?.resolved) {
          e.preventDefault();
          controller.continueAfterEncounter();
        }
      }
    });
    window.game = {
      get state() {
        return controller.state;
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          controller.step(dt);
        }
        ui.syncNeedle();
      },
      pause() {
        controller.setPaused(true);
        game.scene.pause("FleetScene");
      },
      resume() {
        controller.setPaused(false);
        game.scene.resume("FleetScene");
      },
      startVoyage() {
        controller.startNewCampaign();
      },
      selectPort(portId) {
        controller.sailToPort(portId);
      },
      toggleMute
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVYxcU9EbS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvRmxlZXRTY2VuZS50cyIsICIuLi9zcmMvZGF0YS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zdGF0ZS50cyIsICIuLi9zcmMvdWkvU2Nyb2xsVUkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEZsZWV0QXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEZsZWV0U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9GbGVldFNjZW5lJztcbmltcG9ydCB7IEZsZWV0Q29udHJvbGxlciB9IGZyb20gJy4vc3RhdGUnO1xuaW1wb3J0IHsgU2Nyb2xsVUkgfSBmcm9tICcuL3VpL1Njcm9sbFVJJztcbmltcG9ydCB0eXBlIHsgUG9ydElkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbGJhY2sgZm9udCByZW5kZXJzIGdyYWNlZnVsbHkgaWYgZm9udHMucmVhZHkgcmVqZWN0c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgRmxlZXRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEZsZWV0QXVkaW8oKTtcbiAgY29udHJvbGxlci5zZXRNdXRlZChhdWRpby5pc011dGVkKCkpO1xuXG4gIHZvaWQgYXVkaW8ucHJlbG9hZCgpO1xuXG4gIGNvbnRyb2xsZXIub24oJ3NmeCcsIChrZXkpID0+IHtcbiAgICBhdWRpby5wbGF5U2Z4KGtleSk7XG4gIH0pO1xuXG4gIGNvbnN0IGZsZWV0U2NlbmUgPSBuZXcgRmxlZXRTY2VuZSgpO1xuICBmbGVldFNjZW5lLnNldENvbnRyb2xsZXIoY29udHJvbGxlcik7XG5cbiAgY29uc3QgZ2FtZVJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1yb290Jyk7XG4gIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1vdmVybGF5Jyk7XG4gIGlmICghZ2FtZVJvb3QgfHwgIXVpUm9vdCkge1xuICAgIHRocm93IG5ldyBFcnJvcignTWlzc2luZyAjZ2FtZS1yb290IG9yICN1aS1vdmVybGF5IGluIGluZGV4Lmh0bWwnKTtcbiAgfVxuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogZ2FtZVJvb3QsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxNzM0MzgnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtmbGVldFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoUGhhc2VyLkNvcmUuRXZlbnRzLlJFQURZLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgdW5sb2NrQXVkaW8gPSAoKTogdm9pZCA9PiB7XG4gICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgfTtcblxuICBjb25zdCB0b2dnbGVNdXRlID0gKCk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IG11dGVkID0gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIGNvbnRyb2xsZXIuc2V0TXV0ZWQobXV0ZWQpO1xuICB9O1xuXG4gIGNvbnN0IHVpID0gbmV3IFNjcm9sbFVJKHVpUm9vdCwgY29udHJvbGxlciwge1xuICAgIG9uVXNlckdlc3R1cmU6IHVubG9ja0F1ZGlvLFxuICAgIG9uVG9nZ2xlTXV0ZTogdG9nZ2xlTXV0ZSxcbiAgfSk7XG5cbiAgLy8gU21vb3RobHkgc3luYyBzcXVhbGwgbmVlZGxlIGF0IDYwIEh6IHdpdGhvdXQgcmUtcmVuZGVyaW5nIGZ1bGwgRE9NXG4gIGNvbnN0IHN5bmNMb29wID0gKCk6IHZvaWQgPT4ge1xuICAgIHVpLnN5bmNOZWVkbGUoKTtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoc3luY0xvb3ApO1xuICB9O1xuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoc3luY0xvb3ApO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBhY2Nlc3NpYmlsaXR5XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAoZS5rZXkgPT09ICdtJyB8fCBlLmtleSA9PT0gJ00nKSB7XG4gICAgICB0b2dnbGVNdXRlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChlLmtleSA9PT0gJyAnIHx8IGUua2V5ID09PSAnRW50ZXInKSB7XG4gICAgICB1bmxvY2tBdWRpbygpO1xuICAgICAgY29uc3QgcyA9IGNvbnRyb2xsZXIuc3RhdGU7XG4gICAgICBpZiAocy5waGFzZSA9PT0gJ3RpdGxlJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGNvbnRyb2xsZXIuc3RhcnROZXdDYW1wYWlnbigpO1xuICAgICAgfSBlbHNlIGlmIChzLnBoYXNlID09PSAnZW5jb3VudGVyJyAmJiBzLmVuY291bnRlcj8ua2luZCA9PT0gJ3NxdWFsbCcgJiYgIXMuZW5jb3VudGVyLnJlc29sdmVkKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgY29udHJvbGxlci5yZXNvbHZlU3F1YWxsQWN0aW9uKCd0cmltJyk7XG4gICAgICB9IGVsc2UgaWYgKHMucGhhc2UgPT09ICdlbmNvdW50ZXInICYmIHMuZW5jb3VudGVyPy5yZXNvbHZlZCkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGNvbnRyb2xsZXIuY29udGludWVBZnRlckVuY291bnRlcigpO1xuICAgICAgfVxuICAgIH1cbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIGNvbnRyb2xsZXIuc3RhdGU7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4wNSkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgY29udHJvbGxlci5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIHVpLnN5bmNOZWVkbGUoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgY29udHJvbGxlci5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdGbGVldFNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBjb250cm9sbGVyLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICBnYW1lLnNjZW5lLnJlc3VtZSgnRmxlZXRTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRWb3lhZ2UoKSB7XG4gICAgICBjb250cm9sbGVyLnN0YXJ0TmV3Q2FtcGFpZ24oKTtcbiAgICB9LFxuICAgIHNlbGVjdFBvcnQocG9ydElkOiBQb3J0SWQpIHtcbiAgICAgIGNvbnRyb2xsZXIuc2FpbFRvUG9ydChwb3J0SWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9ICdnb25nJyB8ICdjaGltZScgfCAnY2xpY2snIHwgJ3NhaWwnIHwgJ3RyYWRlJyB8ICdoYXphcmQnO1xuXG5leHBvcnQgY2xhc3MgRmxlZXRBdWRpbyB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zOCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnbWluZ190cmVhc3VyZV9mbGVldF9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDcwLFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9taW5nX3ZveWFnZV9iZ20ubXAzJyxcbiAgICAgIGdvbmc6ICdhc3NldHMvYXVkaW8vc2Z4X2dvbmcud2F2JyxcbiAgICAgIGNoaW1lOiAnYXNzZXRzL2F1ZGlvL3NmeF9jaGltZS53YXYnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICBzYWlsOiAnYXNzZXRzL2F1ZGlvL3NmeF9zYWlsLndhdicsXG4gICAgICB0cmFkZTogJ2Fzc2V0cy9hdWRpby9zZnhfdHJhZGUud2F2JyxcbiAgICAgIGhhemFyZDogJ2Fzc2V0cy9hdWRpby9zZnhfaGF6YXJkLndhdicsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheVNmeChrZXk6IFNmeEtleSwgb3B0cz86IHsgdm9sdW1lPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwge1xuICAgICAgdm9sdW1lOiBvcHRzPy52b2x1bWUgPz8gMC43MixcbiAgICAgIGppdHRlcjogb3B0cz8uaml0dGVyID8/IDAuMDQsXG4gICAgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBQT1JUUywgUE9SVF9PUkRFUiwgU0VBX0xBTkVTLCBnZXRMYW5lV2F5cG9pbnRzIH0gZnJvbSAnLi4vZGF0YSc7XG5pbXBvcnQgdHlwZSB7IEZsZWV0Q29udHJvbGxlciB9IGZyb20gJy4uL3N0YXRlJztcbmltcG9ydCB0eXBlIHsgRmxlZXRTdGF0ZSwgUG9ydElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgV2luZFJpYmJvbiB7XG4gIG54OiBudW1iZXI7XG4gIG55OiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIGxlbmd0aDogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUG9ydE1hcmtlciB7XG4gIGlkOiBQb3J0SWQ7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgZG90OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBsYWJlbEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBsYWJlbFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBoaXRab25lOiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcbn1cblxuZXhwb3J0IGNsYXNzIEZsZWV0U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGNvbnRyb2xsZXIhOiBGbGVldENvbnRyb2xsZXI7XG4gIHByaXZhdGUgY2hhcnRCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBkaW9yYW1hQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgbGFuZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3aW5kR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdha2VHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc3Rvcm1HZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc2hpcFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByYWlkZXJTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcG9ydE1hcmtlcnM6IE1hcDxQb3J0SWQsIFBvcnRNYXJrZXI+ID0gbmV3IE1hcCgpO1xuXG4gIHByaXZhdGUgd2luZFJpYmJvbnM6IFdpbmRSaWJib25bXSA9IFtdO1xuICBwcml2YXRlIHdha2VQb2ludHM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IGFscGhhOiBudW1iZXIgfT4gPSBbXTtcbiAgcHJpdmF0ZSBzaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSB2aWV3UmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNzIwIH07XG4gIHByaXZhdGUgY3VycmVudEJnS2V5ID0gJ3BvcnRfbmFuamluZyc7XG4gIHByaXZhdGUgaXNDaGFydFZpc2libGUgPSB0cnVlO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG4gIHByaXZhdGUgc3RhdGVDaGFuZ2VIYW5kbGVyPzogKHN0YXRlOiBGbGVldFN0YXRlKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnRmxlZXRTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0Q29udHJvbGxlcihjb250cm9sbGVyOiBGbGVldENvbnRyb2xsZXIpOiB2b2lkIHtcbiAgICB0aGlzLmNvbnRyb2xsZXIgPSBjb250cm9sbGVyO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21hcml0aW1lX2NoYXJ0JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9tYXJpdGltZV9jaGFydC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BvcnRfbmFuamluZycsICdhc3NldHMvYmFja2dyb3VuZHMvcG9ydF9uYW5qaW5nLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG9ydF9tYWxhY2NhJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9wb3J0X21hbGFjY2EucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwb3J0X2NhbGljdXQnLCAnYXNzZXRzL2JhY2tncm91bmRzL3BvcnRfY2FsaWN1dC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BvcnRfaG9ybXV6JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9wb3J0X2hvcm11ei5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BvcnRfbWFsaW5kaScsICdhc3NldHMvYmFja2dyb3VuZHMvcG9ydF9tYWxpbmRpLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndHJlYXN1cmVfanVuaycsICdhc3NldHMvc3ByaXRlcy90cmVhc3VyZV9qdW5rLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncmFpZGVyX2p1bmsnLCAnYXNzZXRzL3Nwcml0ZXMvcmFpZGVyX2p1bmsucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5zaW1UaW1lID0gMDtcbiAgICB0aGlzLndha2VQb2ludHMgPSBbXTtcbiAgICB0aGlzLnBvcnRNYXJrZXJzLmNsZWFyKCk7XG4gICAgdGhpcy53aW5kUmliYm9ucyA9IFtdO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyNjsgaSsrKSB7XG4gICAgICB0aGlzLndpbmRSaWJib25zLnB1c2goe1xuICAgICAgICBueDogKGkgKiAwLjA0MyArIDAuMDcpICUgMSxcbiAgICAgICAgbnk6IDAuMTQgKyAoKGkgKiAwLjE5KSAlIDAuNzQpLFxuICAgICAgICBzcGVlZDogMC4wMzUgKyAoaSAlIDUpICogMC4wMDgsXG4gICAgICAgIGxlbmd0aDogMC4wNDUgKyAoaSAlIDMpICogMC4wMTgsXG4gICAgICAgIGFscGhhOiAwLjE4ICsgKGkgJSA0KSAqIDAuMDYsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyAxLiBNYXJpdGltZSBDaGFydCBiYWNrZ3JvdW5kIChhbHdheXMgcmVuZGVyZWQgYmVuZWF0aClcbiAgICB0aGlzLmNoYXJ0QmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbWFyaXRpbWVfY2hhcnQnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDEpO1xuXG4gICAgLy8gMi4gU2VhIGxhbmVzLCBtb25zb29uIHdpbmQgcmliYm9ucywgYW5kIHdha2UgZ3JhcGhpY3NcbiAgICB0aGlzLmxhbmVHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMpO1xuICAgIHRoaXMud2luZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy53YWtlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcblxuICAgIC8vIDMuIFBvcnQgbWFya2VycyBvbiB0aGUgY2hhcnRcbiAgICBmb3IgKGNvbnN0IHBpZCBvZiBQT1JUX09SREVSKSB7XG4gICAgICBjb25zdCBjZmcgPSBQT1JUU1twaWRdO1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDgpO1xuICAgICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxNiwgMHgzYzdiNzIsIDAuMjUpLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhlOWMxNmIsIDAuOTUpO1xuICAgICAgY29uc3QgZG90ID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDcsIDB4YTgyZTI0LCAxKS5zZXRTdHJva2VTdHlsZSgyLCAweGZkZjNlMSwgMSk7XG4gICAgICBjb25zdCBsYWJlbFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAyMiwgY2ZnLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnTWluZ1NlcmlmLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZGYzZTEnLFxuICAgICAgICAgIHN0cm9rZTogJyMxZDE0MGMnLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCAyMiwgbGFiZWxUZXh0LndpZHRoICsgMTQsIDIyLCAweDFkMmUzNCwgMC44NClcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEsIDB4Yzc5NDM0LCAwLjg1KTtcblxuICAgICAgY29uc3QgaGl0Wm9uZSA9IHRoaXMuYWRkLnpvbmUoMCwgNCwgNTgsIDU4KS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuY29udHJvbGxlci5zdGF0ZS5waGFzZSA9PT0gJ2NoYXJ0Jykge1xuICAgICAgICAgIHRoaXMuY29udHJvbGxlci5zYWlsVG9Qb3J0KHBpZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtyaW5nLCBkb3QsIGxhYmVsQmcsIGxhYmVsVGV4dCwgaGl0Wm9uZV0pO1xuICAgICAgdGhpcy5wb3J0TWFya2Vycy5zZXQocGlkLCB7IGlkOiBwaWQsIGNvbnRhaW5lciwgcmluZywgZG90LCBsYWJlbEJnLCBsYWJlbFRleHQsIGhpdFpvbmUgfSk7XG4gICAgfVxuXG4gICAgLy8gNC4gVHJlYXN1cmUgSnVuayAmIFJhaWRlciBzcHJpdGVzIG9uIHRoZSBjaGFydFxuICAgIHRoaXMuc2hpcFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICd0cmVhc3VyZV9qdW5rJykuc2V0T3JpZ2luKDAuNSwgMC42Mikuc2V0RGVwdGgoMTIpO1xuICAgIHRoaXMucmFpZGVyU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAncmFpZGVyX2p1bmsnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNjIpXG4gICAgICAuc2V0RGVwdGgoMTEpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyA1LiBTdG9ybSBzcXVhbGwgb3ZlcmxheSBncmFwaGljc1xuICAgIHRoaXMuc3Rvcm1HZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE0KTtcblxuICAgIC8vIDYuIFBvcnQgRGlvcmFtYSBiYWNrZHJvcCAoc2hvd24gc21vb3RobHkgd2hlbiBpbiBwb3J0L3NoaXB5YXJkL2NvdXJ0L3N1bW1hcnkpXG4gICAgdGhpcy5kaW9yYW1hQmcgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdwb3J0X25hbmppbmcnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgyMClcbiAgICAgIC5zZXRBbHBoYSgwKTtcblxuICAgIC8vIExheW91dCBvbmNlIGltbWVkaWF0ZWx5IGFuZCBzdWJzY3JpYmUgdG8gcmVzaXplXG4gICAgdGhpcy5sYXlvdXRTY2VuZSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcblxuICAgIHRoaXMuc3RhdGVDaGFuZ2VIYW5kbGVyID0gKHN0YXRlOiBGbGVldFN0YXRlKSA9PiB7XG4gICAgICB0aGlzLnN5bmNGcm9tU3RhdGUoc3RhdGUpO1xuICAgIH07XG4gICAgdGhpcy5jb250cm9sbGVyLm9uKCdjaGFuZ2UnLCB0aGlzLnN0YXRlQ2hhbmdlSGFuZGxlcik7XG4gICAgdGhpcy5zeW5jRnJvbVN0YXRlKHRoaXMuY29udHJvbGxlci5zdGF0ZSk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgaWYgKHRoaXMuc3RhdGVDaGFuZ2VIYW5kbGVyKSB0aGlzLmNvbnRyb2xsZXIub2ZmKCdjaGFuZ2UnLCB0aGlzLnN0YXRlQ2hhbmdlSGFuZGxlcik7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dFNjZW5lKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IE1hdGgubWF4KHdpZHRoLCAzMjApO1xuICAgIGNvbnN0IGggPSBNYXRoLm1heChoZWlnaHQsIDI0MCk7XG5cbiAgICAvLyBDb3Zlci1zY2FsZSAyMDQ4eDEwMjQgYmFja2dyb3VuZHMgY2xlYW5seSB3aXRob3V0IGRpc3RvcnRpb25cbiAgICBjb25zdCB0ZXhXID0gMjA0ODtcbiAgICBjb25zdCB0ZXhIID0gMTAyNDtcbiAgICBjb25zdCBzY2FsZSA9IE1hdGgubWF4KHcgLyB0ZXhXLCBoIC8gdGV4SCk7XG4gICAgY29uc3QgZHJhd1cgPSB0ZXhXICogc2NhbGU7XG4gICAgY29uc3QgZHJhd0ggPSB0ZXhIICogc2NhbGU7XG5cbiAgICB0aGlzLmNoYXJ0Qmcuc2V0UG9zaXRpb24odyAqIDAuNSwgaCAqIDAuNSkuc2V0RGlzcGxheVNpemUoZHJhd1csIGRyYXdIKTtcbiAgICB0aGlzLmRpb3JhbWFCZy5zZXRQb3NpdGlvbih3ICogMC41LCBoICogMC41KS5zZXREaXNwbGF5U2l6ZShkcmF3VyAqIDEuMDQsIGRyYXdIICogMS4wNCk7XG5cbiAgICAvLyBDb21wdXRlIHZpc2libGUgY2hhcnQgcmVjdGFuZ2xlIHNvIG5vcm1hbGl6ZWQgKG54LCBueSkgbWFwIGNsZWFubHkgb250byB0aGUgcmVuZGVyZWQgY2hhcnRcbiAgICB0aGlzLnZpZXdSZWN0ID0ge1xuICAgICAgeDogKHcgLSBkcmF3VykgKiAwLjUsXG4gICAgICB5OiAoaCAtIGRyYXdIKSAqIDAuNSxcbiAgICAgIHc6IGRyYXdXLFxuICAgICAgaDogZHJhd0gsXG4gICAgfTtcblxuICAgIGNvbnN0IHNoaXBTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgubWluKHcsIGgpIC8gMjYwMCwgMC4xNCwgMC4yNCk7XG4gICAgdGhpcy5zaGlwU3ByaXRlLnNldFNjYWxlKHNoaXBTY2FsZSk7XG4gICAgdGhpcy5yYWlkZXJTcHJpdGUuc2V0U2NhbGUoc2hpcFNjYWxlICogMS4xNSk7XG5cbiAgICB0aGlzLnJlZHJhd1NlYUxhbmVzKCk7XG4gICAgdGhpcy5wb3NpdGlvblBvcnRNYXJrZXJzKCk7XG4gIH1cblxuICBwcml2YXRlIG5vcm1Ub1dvcmxkKG54OiBudW1iZXIsIG55OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLnZpZXdSZWN0LnggKyBueCAqIHRoaXMudmlld1JlY3QudyxcbiAgICAgIHk6IHRoaXMudmlld1JlY3QueSArIG55ICogdGhpcy52aWV3UmVjdC5oLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd1NlYUxhbmVzKCk6IHZvaWQge1xuICAgIHRoaXMubGFuZUdmeC5jbGVhcigpO1xuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5jb250cm9sbGVyLnN0YXRlO1xuXG4gICAgZm9yIChjb25zdCBba2V5LCBwdHNdIG9mIE9iamVjdC5lbnRyaWVzKFNFQV9MQU5FUykpIHtcbiAgICAgIGNvbnN0IFssIHRvSWRdID0ga2V5LnNwbGl0KCctPicpIGFzIFtQb3J0SWQsIFBvcnRJZF07XG4gICAgICBjb25zdCB1bmxvY2tlZCA9IFBPUlRTW3RvSWRdLnVubG9ja1ZveWFnZSA8PSBzdGF0ZS52b3lhZ2U7XG4gICAgICBjb25zdCBjb2xvciA9IHVubG9ja2VkID8gMHhlOWMxNmIgOiAweDdkOGM4YTtcbiAgICAgIGNvbnN0IGFscGhhID0gdW5sb2NrZWQgPyAwLjY1IDogMC4yNTtcblxuICAgICAgdGhpcy5sYW5lR2Z4LmxpbmVTdHlsZSh1bmxvY2tlZCA/IDIuNSA6IDEuNSwgY29sb3IsIGFscGhhKTtcbiAgICAgIGNvbnN0IHdvcmxkUHRzID0gcHRzLm1hcCgocCkgPT4gdGhpcy5ub3JtVG9Xb3JsZChwLm54LCBwLm55KSk7XG5cbiAgICAgIC8vIERyYXcgZGFzaGVkIE1pbmcgY2hhcnQgaW5rLWFuZC1nb2xkIHJvdXRlIGN1cnZlXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHdvcmxkUHRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgICBjb25zdCBhID0gd29ybGRQdHNbaV07XG4gICAgICAgIGNvbnN0IGIgPSB3b3JsZFB0c1tpICsgMV07XG4gICAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKGEueCwgYS55LCBiLngsIGIueSk7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoNCwgTWF0aC5mbG9vcihkaXN0IC8gMTQpKTtcbiAgICAgICAgZm9yIChsZXQgcyA9IDA7IHMgPCBzdGVwczsgcyArPSAyKSB7XG4gICAgICAgICAgY29uc3QgdDAgPSBzIC8gc3RlcHM7XG4gICAgICAgICAgY29uc3QgdDEgPSBNYXRoLm1pbigxLCAocyArIDEpIC8gc3RlcHMpO1xuICAgICAgICAgIHRoaXMubGFuZUdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgICB0aGlzLmxhbmVHZngubW92ZVRvKFBoYXNlci5NYXRoLkxpbmVhcihhLngsIGIueCwgdDApLCBQaGFzZXIuTWF0aC5MaW5lYXIoYS55LCBiLnksIHQwKSk7XG4gICAgICAgICAgdGhpcy5sYW5lR2Z4LmxpbmVUbyhQaGFzZXIuTWF0aC5MaW5lYXIoYS54LCBiLngsIHQxKSwgUGhhc2VyLk1hdGguTGluZWFyKGEueSwgYi55LCB0MSkpO1xuICAgICAgICAgIHRoaXMubGFuZUdmeC5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBvc2l0aW9uUG9ydE1hcmtlcnMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLmNvbnRyb2xsZXIuc3RhdGU7XG4gICAgY29uc3QgcmVhY2hhYmxlID0gc3RhdGUucGhhc2UgPT09ICdjaGFydCcgPyB0aGlzLmNvbnRyb2xsZXIuZ2V0UmVhY2hhYmxlUG9ydHMoKSA6IFtdO1xuXG4gICAgZm9yIChjb25zdCBwaWQgb2YgUE9SVF9PUkRFUikge1xuICAgICAgY29uc3QgbWFya2VyID0gdGhpcy5wb3J0TWFya2Vycy5nZXQocGlkKTtcbiAgICAgIGlmICghbWFya2VyKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGNmZyA9IFBPUlRTW3BpZF07XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLm5vcm1Ub1dvcmxkKGNmZy5ueCwgY2ZnLm55KTtcbiAgICAgIG1hcmtlci5jb250YWluZXIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KTtcblxuICAgICAgY29uc3QgdW5sb2NrZWQgPSBjZmcudW5sb2NrVm95YWdlIDw9IHN0YXRlLnZveWFnZTtcbiAgICAgIGNvbnN0IGlzQ3VycmVudCA9IHN0YXRlLmN1cnJlbnRQb3J0ID09PSBwaWQ7XG4gICAgICBjb25zdCBpc1JlYWNoYWJsZSA9IHJlYWNoYWJsZS5pbmNsdWRlcyhwaWQpO1xuXG4gICAgICBtYXJrZXIuY29udGFpbmVyLnNldEFscGhhKHVubG9ja2VkID8gMSA6IDAuNDIpO1xuICAgICAgbWFya2VyLmRvdC5zZXRGaWxsU3R5bGUoaXNDdXJyZW50ID8gMHhlOWMxNmIgOiBpc1JlYWNoYWJsZSA/IDB4NjNhNDk5IDogMHhhODJlMjQsIDEpO1xuICAgICAgbWFya2VyLnJpbmcuc2V0U3Ryb2tlU3R5bGUoaXNSZWFjaGFibGUgPyAzIDogMiwgaXNSZWFjaGFibGUgPyAweDhhZDRjNyA6IDB4ZTljMTZiLCBpc1JlYWNoYWJsZSA/IDEgOiAwLjcpO1xuICAgICAgbWFya2VyLnJpbmcuc2V0U2NhbGUoaXNSZWFjaGFibGUgPyAxLjE1IDogMSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRnJvbVN0YXRlKHN0YXRlOiBGbGVldFN0YXRlKTogdm9pZCB7XG4gICAgY29uc3Qgc2hvd0NoYXJ0ID1cbiAgICAgIHN0YXRlLnBoYXNlID09PSAndGl0bGUnIHx8XG4gICAgICBzdGF0ZS5waGFzZSA9PT0gJ2NoYXJ0JyB8fFxuICAgICAgc3RhdGUucGhhc2UgPT09ICdzYWlsaW5nJyB8fFxuICAgICAgc3RhdGUucGhhc2UgPT09ICdlbmNvdW50ZXInO1xuXG4gICAgdGhpcy5pc0NoYXJ0VmlzaWJsZSA9IHNob3dDaGFydDtcblxuICAgIGNvbnN0IHRhcmdldEJnID0gUE9SVFNbc3RhdGUuY3VycmVudFBvcnRdLmJnS2V5O1xuICAgIGlmICh0aGlzLmN1cnJlbnRCZ0tleSAhPT0gdGFyZ2V0QmcpIHtcbiAgICAgIHRoaXMuY3VycmVudEJnS2V5ID0gdGFyZ2V0Qmc7XG4gICAgICB0aGlzLmRpb3JhbWFCZy5zZXRUZXh0dXJlKHRhcmdldEJnKTtcbiAgICAgIHRoaXMubGF5b3V0U2NlbmUodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIH1cblxuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLmRpb3JhbWFCZyk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuZGlvcmFtYUJnLFxuICAgICAgYWxwaGE6IHNob3dDaGFydCA/IDAgOiAxLFxuICAgICAgZHVyYXRpb246IDM4MCxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlZHJhd1NlYUxhbmVzKCk7XG4gICAgdGhpcy5wb3NpdGlvblBvcnRNYXJrZXJzKCk7XG5cbiAgICAvLyBTaG93IHJhaWRlciBzcHJpdGUgZHVyaW5nIHJhaWRlciBlbmNvdW50ZXJcbiAgICBjb25zdCBpc1JhaWRlciA9IHN0YXRlLnBoYXNlID09PSAnZW5jb3VudGVyJyAmJiBzdGF0ZS5lbmNvdW50ZXI/LmtpbmQgPT09ICdyYWlkZXJzJztcbiAgICB0aGlzLnJhaWRlclNwcml0ZS5zZXRWaXNpYmxlKGlzUmFpZGVyKTtcbiAgfVxuXG4gIHByaXZhdGUgc2FtcGxlUG9seWxpbmUocHRzOiBBcnJheTx7IG54OiBudW1iZXI7IG55OiBudW1iZXIgfT4sIHQ6IG51bWJlcik6IHsgbng6IG51bWJlcjsgbnk6IG51bWJlcjsgZHg6IG51bWJlciB9IHtcbiAgICBpZiAocHRzLmxlbmd0aCA8IDIpIHJldHVybiB7IG54OiBwdHNbMF0ubngsIG55OiBwdHNbMF0ubnksIGR4OiAtMSB9O1xuICAgIGNvbnN0IGNsYW1wZWQgPSBQaGFzZXIuTWF0aC5DbGFtcCh0LCAwLCAxKTtcbiAgICBjb25zdCBzZWdDb3VudCA9IHB0cy5sZW5ndGggLSAxO1xuICAgIGNvbnN0IHNjYWxlZCA9IGNsYW1wZWQgKiBzZWdDb3VudDtcbiAgICBjb25zdCBpZHggPSBNYXRoLm1pbihzZWdDb3VudCAtIDEsIE1hdGguZmxvb3Ioc2NhbGVkKSk7XG4gICAgY29uc3QgbG9jYWxUID0gc2NhbGVkIC0gaWR4O1xuICAgIGNvbnN0IGEgPSBwdHNbaWR4XTtcbiAgICBjb25zdCBiID0gcHRzW2lkeCArIDFdO1xuICAgIHJldHVybiB7XG4gICAgICBueDogUGhhc2VyLk1hdGguTGluZWFyKGEubngsIGIubngsIGxvY2FsVCksXG4gICAgICBueTogUGhhc2VyLk1hdGguTGluZWFyKGEubnksIGIubnksIGxvY2FsVCksXG4gICAgICBkeDogYi5ueCAtIGEubngsXG4gICAgfTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgdGhpcy5zaW1UaW1lICs9IGR0O1xuICAgIHRoaXMuY29udHJvbGxlci5zdGVwKGR0KTtcblxuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5jb250cm9sbGVyLnN0YXRlO1xuXG4gICAgLy8gR2VudGxlIGFtYmllbnQgcGFyYWxsYXggb24gZGlvcmFtYSB3aGVuIHZpc2libGVcbiAgICBpZiAoIXRoaXMuaXNDaGFydFZpc2libGUgJiYgdGhpcy5kaW9yYW1hQmcuYWxwaGEgPiAwLjA1KSB7XG4gICAgICB0aGlzLmRpb3JhbWFCZy54ID0gdGhpcy5zY2FsZS53aWR0aCAqIDAuNSArIE1hdGguc2luKHRoaXMuc2ltVGltZSAqIDAuMjUpICogMTA7XG4gICAgICB0aGlzLmRpb3JhbWFCZy55ID0gdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjUgKyBNYXRoLmNvcyh0aGlzLnNpbVRpbWUgKiAwLjIpICogNTtcbiAgICB9XG5cbiAgICAvLyBQdWxzZSByZWFjaGFibGUgcG9ydCByaW5nc1xuICAgIGlmICh0aGlzLmlzQ2hhcnRWaXNpYmxlKSB7XG4gICAgICBjb25zdCByZWFjaGFibGUgPSBzdGF0ZS5waGFzZSA9PT0gJ2NoYXJ0JyA/IHRoaXMuY29udHJvbGxlci5nZXRSZWFjaGFibGVQb3J0cygpIDogW107XG4gICAgICBmb3IgKGNvbnN0IHBpZCBvZiByZWFjaGFibGUpIHtcbiAgICAgICAgY29uc3QgbSA9IHRoaXMucG9ydE1hcmtlcnMuZ2V0KHBpZCk7XG4gICAgICAgIGlmIChtKSB7XG4gICAgICAgICAgbS5yaW5nLnNldFNjYWxlKDEuMTIgKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiA0LjIpICogMC4xNik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgc2hpcCBwb3NpdGlvblxuICAgIGxldCBzaGlwUG9zOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgbGV0IGZhY2luZ1JpZ2h0ID0gZmFsc2U7XG5cbiAgICBpZiAoc3RhdGUucGhhc2UgPT09ICd0aXRsZScpIHtcbiAgICAgIC8vIExpdmUgYW5pbWF0ZWQgdm95YWdlIHByZXZpZXcgbG9vcCBvbiB0aXRsZSBzY3JlZW5cbiAgICAgIGNvbnN0IGxvb3BUID0gKHRoaXMuc2ltVGltZSAqIDAuMDU1KSAlIDE7XG4gICAgICBjb25zdCBwdHMgPSBTRUFfTEFORVNbJ21hbGFjY2EtPmNhbGljdXQnXTtcbiAgICAgIGNvbnN0IHNhbXBsZSA9IHRoaXMuc2FtcGxlUG9seWxpbmUocHRzLCBsb29wVCk7XG4gICAgICBzaGlwUG9zID0gdGhpcy5ub3JtVG9Xb3JsZChzYW1wbGUubngsIHNhbXBsZS5ueSk7XG4gICAgICBmYWNpbmdSaWdodCA9IHNhbXBsZS5keCA+IDA7XG4gICAgfSBlbHNlIGlmICgoc3RhdGUucGhhc2UgPT09ICdzYWlsaW5nJyB8fCBzdGF0ZS5waGFzZSA9PT0gJ2VuY291bnRlcicpICYmIHN0YXRlLnNhaWxpbmcpIHtcbiAgICAgIGNvbnN0IHB0cyA9IGdldExhbmVXYXlwb2ludHMoc3RhdGUuc2FpbGluZy5mcm9tUG9ydCwgc3RhdGUuc2FpbGluZy50b1BvcnQpO1xuICAgICAgY29uc3Qgc2FtcGxlID0gdGhpcy5zYW1wbGVQb2x5bGluZShwdHMsIHN0YXRlLnNhaWxpbmcucHJvZ3Jlc3MpO1xuICAgICAgc2hpcFBvcyA9IHRoaXMubm9ybVRvV29ybGQoc2FtcGxlLm54LCBzYW1wbGUubnkpO1xuICAgICAgZmFjaW5nUmlnaHQgPSBzYW1wbGUuZHggPiAwO1xuICAgICAgc3RhdGUucGxheWVyLnggPSBzYW1wbGUubng7XG4gICAgICBzdGF0ZS5wbGF5ZXIueSA9IHNhbXBsZS5ueTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgcG9ydCA9IFBPUlRTW3N0YXRlLmN1cnJlbnRQb3J0XTtcbiAgICAgIHNoaXBQb3MgPSB0aGlzLm5vcm1Ub1dvcmxkKHBvcnQubngsIHBvcnQubnkpO1xuICAgICAgc2hpcFBvcy55IC09IDI2O1xuICAgICAgZmFjaW5nUmlnaHQgPSBzdGF0ZS5tb25zb29uID09PSAnU1cnO1xuICAgIH1cblxuICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuc2ltVGltZSAqIDIuOCkgKiAzLjU7XG4gICAgY29uc3Qgcm9jayA9IE1hdGguc2luKHRoaXMuc2ltVGltZSAqIDIuMSkgKiAwLjA0O1xuICAgIHRoaXMuc2hpcFNwcml0ZS5zZXRQb3NpdGlvbihzaGlwUG9zLngsIHNoaXBQb3MueSArIGJvYik7XG4gICAgdGhpcy5zaGlwU3ByaXRlLnNldFJvdGF0aW9uKHJvY2spO1xuICAgIHRoaXMuc2hpcFNwcml0ZS5zZXRGbGlwWChmYWNpbmdSaWdodCk7IC8vIHRyZWFzdXJlX2p1bmsgZmFjZXMgbGVmdCBuYXRpdmVseVxuXG4gICAgLy8gUG9zaXRpb24gcmFpZGVyIG5leHQgdG8gc2hpcCBkdXJpbmcgcmFpZGVyIGVuY291bnRlclxuICAgIGlmICh0aGlzLnJhaWRlclNwcml0ZS52aXNpYmxlKSB7XG4gICAgICB0aGlzLnJhaWRlclNwcml0ZS5zZXRQb3NpdGlvbihcbiAgICAgICAgc2hpcFBvcy54ICsgKGZhY2luZ1JpZ2h0ID8gNjggOiAtNjgpLFxuICAgICAgICBzaGlwUG9zLnkgKyA4ICsgTWF0aC5jb3ModGhpcy5zaW1UaW1lICogMy40KSAqIDRcbiAgICAgICk7XG4gICAgICB0aGlzLnJhaWRlclNwcml0ZS5zZXRGbGlwWCghZmFjaW5nUmlnaHQpOyAvLyByYWlkZXJfanVuayBmYWNlcyByaWdodCBuYXRpdmVseVxuICAgIH1cblxuICAgIC8vIEVtaXQgd2FrZSByaXBwbGVzIHdoaWxlIHNhaWxpbmcgb3Igb24gdGl0bGUgc2NyZWVuXG4gICAgaWYgKHN0YXRlLnBoYXNlID09PSAnc2FpbGluZycgfHwgc3RhdGUucGhhc2UgPT09ICd0aXRsZScpIHtcbiAgICAgIGlmIChNYXRoLmZsb29yKHRoaXMuc2ltVGltZSAqIDE4KSAhPT0gTWF0aC5mbG9vcigodGhpcy5zaW1UaW1lIC0gZHQpICogMTgpKSB7XG4gICAgICAgIHRoaXMud2FrZVBvaW50cy5wdXNoKHsgeDogc2hpcFBvcy54LCB5OiBzaGlwUG9zLnkgKyAxNiwgYWxwaGE6IDAuNjUgfSk7XG4gICAgICAgIGlmICh0aGlzLndha2VQb2ludHMubGVuZ3RoID4gMjIpIHRoaXMud2FrZVBvaW50cy5zaGlmdCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMud2FrZUdmeC5jbGVhcigpO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLndha2VQb2ludHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHdwID0gdGhpcy53YWtlUG9pbnRzW2ldO1xuICAgICAgd3AuYWxwaGEgLT0gZHQgKiAwLjQ1O1xuICAgICAgaWYgKHdwLmFscGhhIDw9IDApIHtcbiAgICAgICAgdGhpcy53YWtlUG9pbnRzLnNwbGljZShpLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMud2FrZUdmeC5saW5lU3R5bGUoMiwgMHhlZWY1ZWMsIHdwLmFscGhhKTtcbiAgICAgICAgdGhpcy53YWtlR2Z4LnN0cm9rZUNpcmNsZSh3cC54LCB3cC55LCAoMSAtIHdwLmFscGhhKSAqIDE2ICsgNCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRHJhdyBNb25zb29uIFdpbmQgUmliYm9ucyBhY3Jvc3MgdGhlIG9jZWFuXG4gICAgdGhpcy53aW5kR2Z4LmNsZWFyKCk7XG4gICAgaWYgKHRoaXMuaXNDaGFydFZpc2libGUpIHtcbiAgICAgIGNvbnN0IGRpclggPSBzdGF0ZS5tb25zb29uID09PSAnTkUnID8gLTEgOiAxO1xuICAgICAgY29uc3QgZGlyWSA9IHN0YXRlLm1vbnNvb24gPT09ICdORScgPyAwLjM1IDogLTAuMzU7XG4gICAgICBjb25zdCBjb2xvciA9IHN0YXRlLm1vbnNvb24gPT09ICdORScgPyAweGE1ZDhmMyA6IDB4OWNlM2QzO1xuXG4gICAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy53aW5kUmliYm9ucykge1xuICAgICAgICByLm54ID0gKHIubnggKyBkaXJYICogci5zcGVlZCAqIGR0ICsgMSkgJSAxO1xuICAgICAgICByLm55ID0gMC4xMiArICgoci5ueSAtIDAuMTIgKyBkaXJZICogci5zcGVlZCAqIGR0ICsgMC43OCkgJSAwLjc4KTtcbiAgICAgICAgY29uc3QgcDAgPSB0aGlzLm5vcm1Ub1dvcmxkKHIubngsIHIubnkpO1xuICAgICAgICBjb25zdCBwMSA9IHRoaXMubm9ybVRvV29ybGQoci5ueCArIGRpclggKiByLmxlbmd0aCwgci5ueSArIGRpclkgKiByLmxlbmd0aCk7XG4gICAgICAgIHRoaXMud2luZEdmeC5saW5lU3R5bGUoMS44LCBjb2xvciwgci5hbHBoYSk7XG4gICAgICAgIHRoaXMud2luZEdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy53aW5kR2Z4Lm1vdmVUbyhwMC54LCBwMC55KTtcbiAgICAgICAgdGhpcy53aW5kR2Z4LmxpbmVUbyhwMS54LCBwMS55KTtcbiAgICAgICAgdGhpcy53aW5kR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEcmF3IE1vbnNvb24gU3F1YWxsIHJhaW4vY2xvdWQgdmlzdWFsIGVmZmVjdCBkdXJpbmcgc3F1YWxsIGVuY291bnRlclxuICAgIHRoaXMuc3Rvcm1HZnguY2xlYXIoKTtcbiAgICBpZiAoc3RhdGUucGhhc2UgPT09ICdlbmNvdW50ZXInICYmIHN0YXRlLmVuY291bnRlcj8ua2luZCA9PT0gJ3NxdWFsbCcpIHtcbiAgICAgIHRoaXMuc3Rvcm1HZnguZmlsbFN0eWxlKDB4MTMyMjJlLCAwLjM0KTtcbiAgICAgIHRoaXMuc3Rvcm1HZnguZmlsbFJlY3QoMCwgMCwgdGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgICAgdGhpcy5zdG9ybUdmeC5saW5lU3R5bGUoMS41LCAweGNiZTRmNSwgMC40NSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQyOyBpKyspIHtcbiAgICAgICAgY29uc3QgcnggPSAoKGkgKiA5NyArIHRoaXMuc2ltVGltZSAqIDQyMCkgJSAodGhpcy5zY2FsZS53aWR0aCArIDEyMCkpIC0gNjA7XG4gICAgICAgIGNvbnN0IHJ5ID0gKChpICogNjMgKyB0aGlzLnNpbVRpbWUgKiA2ODApICUgKHRoaXMuc2NhbGUuaGVpZ2h0ICsgMTIwKSkgLSA2MDtcbiAgICAgICAgdGhpcy5zdG9ybUdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5zdG9ybUdmeC5tb3ZlVG8ocngsIHJ5KTtcbiAgICAgICAgdGhpcy5zdG9ybUdmeC5saW5lVG8ocnggLSAxNCwgcnkgKyAyNik7XG4gICAgICAgIHRoaXMuc3Rvcm1HZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IENvdXJ0RGViYXRlQ29uZmlnLCBQb3J0Q29uZmlnLCBQb3J0SWQsIFVwZ3JhZGVJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgUE9SVF9PUkRFUjogUG9ydElkW10gPSBbJ25hbmppbmcnLCAnbWFsYWNjYScsICdjYWxpY3V0JywgJ2hvcm11eicsICdtYWxpbmRpJ107XG5cbmV4cG9ydCBjb25zdCBQT1JUUzogUmVjb3JkPFBvcnRJZCwgUG9ydENvbmZpZz4gPSB7XG4gIG5hbmppbmc6IHtcbiAgICBpZDogJ25hbmppbmcnLFxuICAgIG5hbWU6ICdOYW5qaW5nJyxcbiAgICByZWdpb246ICdMb25namlhbmcgSW1wZXJpYWwgU2hpcHlhcmQnLFxuICAgIHRpdGxlOiAnSW1wZXJpYWwgQ2FwaXRhbCAmIEdyYW5kIERyeWRvY2tzJyxcbiAgICBiZ0tleTogJ3BvcnRfbmFuamluZycsXG4gICAgbng6IDAuODc1LFxuICAgIG55OiAwLjE2NSxcbiAgICB1bmxvY2tWb3lhZ2U6IDEsXG4gICAgcnVsZXJOYW1lOiAnSW1wZXJpYWwgQ291cnQnLFxuICAgIGdyZWV0aW5nOiAnVGhlIExvbmdqaWFuZyBkcnlkb2NrcyBhd2FpdCB5b3VyIG1hbmlmZXN0LiBFcXVpcCB0aGUgdHJlYXN1cmUganVua3Mgd2lzZWx5IGJlZm9yZSB0aGUgbm9ydGhlYXN0IG1vbnNvb24gcGVha3MuJyxcbiAgICB3YXRlclJlZmlsbENvc3Q6IDAsXG4gICAgdHJhZGVzOiBbXSxcbiAgfSxcbiAgbWFsYWNjYToge1xuICAgIGlkOiAnbWFsYWNjYScsXG4gICAgbmFtZTogJ01hbGFjY2EnLFxuICAgIHJlZ2lvbjogJ1N0cmFpdCBvZiBNYWxhY2NhJyxcbiAgICB0aXRsZTogJ0Nyb3Nzcm9hZHMgb2YgdGhlIFNwaWNlIFN0cmFpdHMnLFxuICAgIGJnS2V5OiAncG9ydF9tYWxhY2NhJyxcbiAgICBueDogMC43NDIsXG4gICAgbnk6IDAuNTQ1LFxuICAgIHVubG9ja1ZveWFnZTogMSxcbiAgICBydWxlck5hbWU6ICdTdWx0YW5hdGUgb2YgTWFsYWNjYScsXG4gICAgZ3JlZXRpbmc6ICdZb3VyIHRvd2VyaW5nIHNhaWxzIGJyaW5nIHBlYWNlIHRvIHRoZSBzdHJhaXRzLiBPdXIgd2FyZWhvdXNlcyBvdmVyZmxvdyB3aXRoIGZyYWdyYW50IHJlc2lucywgY2FtcGhvciwgYW5kIHJveWFsIGVudm95cy4nLFxuICAgIHdhdGVyUmVmaWxsQ29zdDogMjUsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWFsYWNjYV9hcm9tYXRpY3MnLFxuICAgICAgICBsYWJlbDogJ1JhcmUgQXJvbWF0aWNzICYgQ2FtcGhvcicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnVHJhZGUgZmluZSBjZWxhZG9uIHBvcmNlbGFpbiBmb3IgZnJhZ3JhbnQgZnJhbmtpbmNlbnNlLCBiZW56b2luLCBhbmQgbWVkaWNpbmFsIHJvb3RzLicsXG4gICAgICAgIGNvc3RQb3JjZWxhaW46IDIsXG4gICAgICAgIGNvc3RTaWxrOiAwLFxuICAgICAgICByZXdhcmRUeXBlOiAnYXJvbWF0aWNzJyxcbiAgICAgICAgcmV3YXJkQW1vdW50OiAyLFxuICAgICAgICBwcmVzdGlnZUJvbnVzOiA2LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtYWxhY2NhX2Vudm95cycsXG4gICAgICAgIGxhYmVsOiAnTWFsYWNjYSBUcmlidXRhcnkgRW52b3knLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1ByZXNlbnQgaW1wZXJpYWwgc2lsayBib2x0cyB0byBlc2NvcnQgYSBNYWxhY2NhbiByb3lhbCBlbWJhc3N5IGJhY2sgdG8gTmFuamluZy4nLFxuICAgICAgICBjb3N0UG9yY2VsYWluOiAxLFxuICAgICAgICBjb3N0U2lsazogMixcbiAgICAgICAgcmV3YXJkVHlwZTogJ2Vudm95cycsXG4gICAgICAgIHJld2FyZEFtb3VudDogMSxcbiAgICAgICAgcHJlc3RpZ2VCb251czogMTAsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIGNhbGljdXQ6IHtcbiAgICBpZDogJ2NhbGljdXQnLFxuICAgIG5hbWU6ICdDYWxpY3V0JyxcbiAgICByZWdpb246ICdNYWxhYmFyIENvYXN0LCBJbmRpYScsXG4gICAgdGl0bGU6ICdFbXBvcml1bSBvZiBQZXBwZXIgJiBHZW1zJyxcbiAgICBiZ0tleTogJ3BvcnRfY2FsaWN1dCcsXG4gICAgbng6IDAuNDU4LFxuICAgIG55OiAwLjM3NSxcbiAgICB1bmxvY2tWb3lhZ2U6IDEsXG4gICAgcnVsZXJOYW1lOiAnWmFtb3JpbiBvZiBDYWxpY3V0JyxcbiAgICBncmVldGluZzogJ0hvbm9yZWQgUXVhcnRlcm1hc3RlciwgdGhlIE1hbGFiYXIgR3VpbGRzIHdlbGNvbWUgdGhlIE1pbmcgZmxlZXQgd2l0aCBibGFjayBwZXBwZXIsIG1lZGljaW5hbCByb290cywgYW5kIHNhcHBoaXJlcy4nLFxuICAgIHdhdGVyUmVmaWxsQ29zdDogMzAsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2FsaWN1dF9hcm9tYXRpY3MnLFxuICAgICAgICBsYWJlbDogJ01hbGFiYXIgU3BpY2VzICYgUm9vdHMnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0FjcXVpcmUgcmFyZSBjYXJkYW1vbSwgY2lubmFtb24gYmFyaywgYW5kIGhlYWxpbmcgcm9vdHMgcHJpemVkIGJ5IGltcGVyaWFsIHBoeXNpY2lhbnMuJyxcbiAgICAgICAgY29zdFBvcmNlbGFpbjogMixcbiAgICAgICAgY29zdFNpbGs6IDEsXG4gICAgICAgIHJld2FyZFR5cGU6ICdhcm9tYXRpY3MnLFxuICAgICAgICByZXdhcmRBbW91bnQ6IDMsXG4gICAgICAgIHByZXN0aWdlQm9udXM6IDgsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NhbGljdXRfZ2VtcycsXG4gICAgICAgIGxhYmVsOiAnU2FwcGhpcmVzICYgUG9saXNoZWQgR2VtcycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRXhjaGFuZ2UgaW1wZXJpYWwgc2lsayBhbmQgcG9yY2VsYWluIGZvciBnbGl0dGVyaW5nIE1hbGFiYXIgZ2Vtc3RvbmVzLicsXG4gICAgICAgIGNvc3RQb3JjZWxhaW46IDIsXG4gICAgICAgIGNvc3RTaWxrOiAyLFxuICAgICAgICByZXdhcmRUeXBlOiAnZ2Vtc3RvbmVzJyxcbiAgICAgICAgcmV3YXJkQW1vdW50OiAyLFxuICAgICAgICBwcmVzdGlnZUJvbnVzOiAxMixcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2FsaWN1dF9lbnZveXMnLFxuICAgICAgICBsYWJlbDogJ01hbGFiYXIgQ291cnQgRGVsZWdhdGlvbicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU2VhbCBhIGZvcm1hbCB0cmVhdHkgb2YgZnJpZW5kc2hpcCBhbmQgY2FycnkgdGhlIFphbW9yaW5cdTIwMTlzIGVudm95cyB0byB0aGUgRHJhZ29uIFRocm9uZS4nLFxuICAgICAgICBjb3N0UG9yY2VsYWluOiAxLFxuICAgICAgICBjb3N0U2lsazogMixcbiAgICAgICAgcmV3YXJkVHlwZTogJ2Vudm95cycsXG4gICAgICAgIHJld2FyZEFtb3VudDogMSxcbiAgICAgICAgcHJlc3RpZ2VCb251czogMTIsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIGhvcm11ejoge1xuICAgIGlkOiAnaG9ybXV6JyxcbiAgICBuYW1lOiAnSG9ybXV6JyxcbiAgICByZWdpb246ICdQZXJzaWFuIEd1bGYgQ2l0YWRlbCcsXG4gICAgdGl0bGU6ICdDaXRhZGVsIG9mIFBlYXJscyAmIENvYmFsdCcsXG4gICAgYmdLZXk6ICdwb3J0X2hvcm11eicsXG4gICAgbng6IDAuMjQyLFxuICAgIG55OiAwLjE1NSxcbiAgICB1bmxvY2tWb3lhZ2U6IDMsXG4gICAgcnVsZXJOYW1lOiAnUHJpbmNlIG9mIEhvcm11eicsXG4gICAgZ3JlZXRpbmc6ICdXZWxjb21lIHRvIHRoZSBqZXdlbCBvZiB0aGUgZ3VsZi4gQnJpbmcgZm9ydGggeW91ciBibHVlLWFuZC13aGl0ZSBwb3JjZWxhaW4gYW5kIGZpbmUgc2lsayBmb3Igb3VyIGZpbmVzdCBwZWFybHMgYW5kIGVudm95cy4nLFxuICAgIHdhdGVyUmVmaWxsQ29zdDogMzUsXG4gICAgdHJhZGVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnaG9ybXV6X3BlYXJscycsXG4gICAgICAgIGxhYmVsOiAnR3VsZiBQZWFybHMgJiBSdWJpZXMnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1RyYWRlIGJsdWUtYW5kLXdoaXRlIHBvcmNlbGFpbiBhbmQgc2lsayBmb3IgbHVzdHJvdXMgUGVyc2lhbiBHdWxmIHBlYXJscyBhbmQgcnViaWVzLicsXG4gICAgICAgIGNvc3RQb3JjZWxhaW46IDIsXG4gICAgICAgIGNvc3RTaWxrOiAyLFxuICAgICAgICByZXdhcmRUeXBlOiAnZ2Vtc3RvbmVzJyxcbiAgICAgICAgcmV3YXJkQW1vdW50OiAzLFxuICAgICAgICBwcmVzdGlnZUJvbnVzOiAxNixcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnaG9ybXV6X2Vudm95cycsXG4gICAgICAgIGxhYmVsOiAnSG9ybXV6IFJveWFsIEVtYmFzc3knLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0hvc3QgUGVyc2lhbiBhc3Ryb25vbWVycyBhbmQgYW1iYXNzYWRvcnMgYmVhcmluZyB0cmlidXRlIGZvciB0aGUgTWluZyBjb3VydC4nLFxuICAgICAgICBjb3N0UG9yY2VsYWluOiAyLFxuICAgICAgICBjb3N0U2lsazogMixcbiAgICAgICAgcmV3YXJkVHlwZTogJ2Vudm95cycsXG4gICAgICAgIHJld2FyZEFtb3VudDogMixcbiAgICAgICAgcHJlc3RpZ2VCb251czogMTYsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2hvcm11el9hcm9tYXRpY3MnLFxuICAgICAgICBsYWJlbDogJ015cnJoICYgQW1iZXJncmlzJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdQcm9jdXJlIHJhcmUgZ3VsZiBhcm9tYXRpY3MgYW5kIGRlc2VydCBtZWRpY2luYWwgcmVzaW5zLicsXG4gICAgICAgIGNvc3RQb3JjZWxhaW46IDIsXG4gICAgICAgIGNvc3RTaWxrOiAwLFxuICAgICAgICByZXdhcmRUeXBlOiAnYXJvbWF0aWNzJyxcbiAgICAgICAgcmV3YXJkQW1vdW50OiAyLFxuICAgICAgICBwcmVzdGlnZUJvbnVzOiA5LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICBtYWxpbmRpOiB7XG4gICAgaWQ6ICdtYWxpbmRpJyxcbiAgICBuYW1lOiAnTWFsaW5kaScsXG4gICAgcmVnaW9uOiAnRWFzdCBBZnJpY2FuIFN3YWhpbGkgQ29hc3QnLFxuICAgIHRpdGxlOiAnQ29yYWwgUGFsYWNlcyBvZiB0aGUgV2VzdGVybiBPY2VhbicsXG4gICAgYmdLZXk6ICdwb3J0X21hbGluZGknLFxuICAgIG54OiAwLjExNSxcbiAgICBueTogMC41NjUsXG4gICAgdW5sb2NrVm95YWdlOiA1LFxuICAgIHJ1bGVyTmFtZTogJ1N1bHRhbiBvZiBNYWxpbmRpJyxcbiAgICBncmVldGluZzogJ1lvdXIgY29sb3NzYWwgdHJlYXN1cmUganVua3MgaGF2ZSBjcm9zc2VkIHRoZSB3aG9sZSBXZXN0ZXJuIE9jZWFuISBCZWhvbGQgdGhlIGF1c3BpY2lvdXMgUWlsaW5cdTIwMTR0aGUgZ2VudGxlIGdpcmFmZmVcdTIwMTRmb3IgeW91ciBFbXBlcm9yLicsXG4gICAgd2F0ZXJSZWZpbGxDb3N0OiAzMCxcbiAgICB0cmFkZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtYWxpbmRpX2dpcmFmZmUnLFxuICAgICAgICBsYWJlbDogJ01hamVzdGljIEdpcmFmZmUgKFFpbGluKScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnUHJlc2VudCBsYXZpc2ggc2lsayBhbmQgcG9yY2VsYWluIHRvIGJyaW5nIGEgbGl2ZSBnaXJhZmZlIGFib2FyZCB0aGUgdHJlYXN1cmUgZmxlZXRcdTIwMTRhbiBvbWVuIG9mIGhlYXZlbmx5IE1hbmRhdGUhJyxcbiAgICAgICAgY29zdFBvcmNlbGFpbjogMyxcbiAgICAgICAgY29zdFNpbGs6IDMsXG4gICAgICAgIHJld2FyZFR5cGU6ICdnaXJhZmZlcycsXG4gICAgICAgIHJld2FyZEFtb3VudDogMSxcbiAgICAgICAgcHJlc3RpZ2VCb251czogMjYsXG4gICAgICAgIGZlYXR1cmVkOiB0cnVlLFxuICAgICAgICBzcHJpdGVQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZ2lyYWZmZV90cmlidXRlLnBuZycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21hbGluZGlfZW52b3lzJyxcbiAgICAgICAgbGFiZWw6ICdTd2FoaWxpIENvYXN0IEVudm95cycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRXNjb3J0IEVhc3QgQWZyaWNhbiBkaWduaXRhcmllcyBiZWFyaW5nIGl2b3J5IGNhcnZpbmdzIGFuZCBkaXBsb21hdGljIGxldHRlcnMgdG8gTmFuamluZy4nLFxuICAgICAgICBjb3N0UG9yY2VsYWluOiAyLFxuICAgICAgICBjb3N0U2lsazogMixcbiAgICAgICAgcmV3YXJkVHlwZTogJ2Vudm95cycsXG4gICAgICAgIHJld2FyZEFtb3VudDogMixcbiAgICAgICAgcHJlc3RpZ2VCb251czogMTgsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21hbGluZGlfZ2VtcycsXG4gICAgICAgIGxhYmVsOiAnQ29yYWwgUGVhcmxzICYgR29sZCcsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRXhjaGFuZ2UgaW1wZXJpYWwgc2lsayBmb3IgRWFzdCBBZnJpY2FuIGNvYXN0YWwgZ2VtcyBhbmQgcmFyZSBhbWJlci4nLFxuICAgICAgICBjb3N0UG9yY2VsYWluOiAxLFxuICAgICAgICBjb3N0U2lsazogMixcbiAgICAgICAgcmV3YXJkVHlwZTogJ2dlbXN0b25lcycsXG4gICAgICAgIHJld2FyZEFtb3VudDogMixcbiAgICAgICAgcHJlc3RpZ2VCb251czogMTQsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG59O1xuXG4vKipcbiAqIEN1cnZlZCBzZWEtbGFuZSB3YXlwb2ludHMgKG5vcm1hbGl6ZWQgMC4uMSBvbiBtYXJpdGltZV9jaGFydC5wbmcpIGJldHdlZW4gYWRqYWNlbnQgcG9ydHMuXG4gKiBPcmRlcmVkIEVhc3QgLT4gV2VzdDsgcmV2ZXJzZWQgYXV0b21hdGljYWxseSB3aGVuIHNhaWxpbmcgRWFzdHdhcmQuXG4gKi9cbmV4cG9ydCBjb25zdCBTRUFfTEFORVM6IFJlY29yZDxzdHJpbmcsIEFycmF5PHsgbng6IG51bWJlcjsgbnk6IG51bWJlciB9Pj4gPSB7XG4gICduYW5qaW5nLT5tYWxhY2NhJzogW1xuICAgIHsgbng6IDAuODc1LCBueTogMC4xNjUgfSxcbiAgICB7IG54OiAwLjg1NSwgbnk6IDAuMzA1IH0sXG4gICAgeyBueDogMC44MDUsIG55OiAwLjQ0NSB9LFxuICAgIHsgbng6IDAuNzQyLCBueTogMC41NDUgfSxcbiAgXSxcbiAgJ21hbGFjY2EtPmNhbGljdXQnOiBbXG4gICAgeyBueDogMC43NDIsIG55OiAwLjU0NSB9LFxuICAgIHsgbng6IDAuNjU1LCBueTogMC40OTUgfSxcbiAgICB7IG54OiAwLjU0NSwgbnk6IDAuNTQ1IH0sXG4gICAgeyBueDogMC40NTgsIG55OiAwLjM3NSB9LFxuICBdLFxuICAnY2FsaWN1dC0+aG9ybXV6JzogW1xuICAgIHsgbng6IDAuNDU4LCBueTogMC4zNzUgfSxcbiAgICB7IG54OiAwLjM2NSwgbnk6IDAuMjU1IH0sXG4gICAgeyBueDogMC4yOTUsIG55OiAwLjE3NSB9LFxuICAgIHsgbng6IDAuMjQyLCBueTogMC4xNTUgfSxcbiAgXSxcbiAgJ2hvcm11ei0+bWFsaW5kaSc6IFtcbiAgICB7IG54OiAwLjI0Miwgbnk6IDAuMTU1IH0sXG4gICAgeyBueDogMC4yOTUsIG55OiAwLjI0NSB9LFxuICAgIHsgbng6IDAuMjM1LCBueTogMC40MzUgfSxcbiAgICB7IG54OiAwLjExNSwgbnk6IDAuNTY1IH0sXG4gIF0sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIFVwZ3JhZGVDb25maWcge1xuICBpZDogVXBncmFkZUlkO1xuICBuYW1lOiBzdHJpbmc7XG4gIGNvc3Q6IG51bWJlcjtcbiAgc2hvcnRCZW5lZml0OiBzdHJpbmc7XG4gIGRlc2NyaXB0aW9uOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBVUEdSQURFUzogUmVjb3JkPFVwZ3JhZGVJZCwgVXBncmFkZUNvbmZpZz4gPSB7XG4gIGNvbXBhc3M6IHtcbiAgICBpZDogJ2NvbXBhc3MnLFxuICAgIG5hbWU6ICdNYWduZXRpYyBDb21wYXNzIChMdW9wYW4pJyxcbiAgICBjb3N0OiAxMjAsXG4gICAgc2hvcnRCZW5lZml0OiAnLTIwJSBXYXRlciBVc2UgJiBFdmFkZSBSYWlkZXJzJyxcbiAgICBkZXNjcmlwdGlvbjogJ1dhdGVyLWZsb2F0ZWQgbWFnbmV0aXplZCBuZWVkbGVzIGtlZXAgdHJ1ZSBiZWFyaW5ncyB0aHJvdWdoIG92ZXJjYXN0IHNraWVzIGFuZCBuYXJyb3cgc3RyYWl0cy4nLFxuICB9LFxuICBzdGFyYm9hcmQ6IHtcbiAgICBpZDogJ3N0YXJib2FyZCcsXG4gICAgbmFtZTogJ1N0YXItQWx0aXR1ZGUgQm9hcmRzIChRaWFueGluZ2JhbiknLFxuICAgIGNvc3Q6IDE0MCxcbiAgICBzaG9ydEJlbmVmaXQ6ICdXaWRlciBTcXVhbGwgU2FmZS1ab25lICYgRmFzdCBTaWdodCcsXG4gICAgZGVzY3JpcHRpb246ICdUd2VsdmUgZWJvbnkgcGxhdGVzIG1lYXN1cmUgUG9sYXJpcyBhbHRpdHVkZSBvdmVyIHRoZSBob3Jpem9uIGZvciBwcmVjaXNlIG9wZW4tb2NlYW4gbGF0aXR1ZGUuJyxcbiAgfSxcbiAgYnVsa2hlYWRzOiB7XG4gICAgaWQ6ICdidWxraGVhZHMnLFxuICAgIG5hbWU6ICdXYXRlcnRpZ2h0IEJ1bGtoZWFkcycsXG4gICAgY29zdDogMTYwLFxuICAgIHNob3J0QmVuZWZpdDogJy01MCUgU3F1YWxsICYgUmFpZGVyIEh1bGwgRGFtYWdlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0NvbXBhcnRtZW50YWxpemVkIHRlYWsgaHVsbHMga2VlcCB0cmVhc3VyZSBqdW5rcyBhZmxvYXQgZXZlbiB3aGVuIHRlbXBlc3Qgd2F2ZXMgYnJlYWNoIGEgY2hhbWJlci4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IENPVVJUX0RFQkFURVM6IENvdXJ0RGViYXRlQ29uZmlnW10gPSBbXG4gIHtcbiAgICB2b3lhZ2U6IDEsXG4gICAgeWVhcjogMTQwNSxcbiAgICBtaW5pc3RlclRpdGxlOiAnTWluaXN0ZXIgb2YgUmV2ZW51ZScsXG4gICAgcXVvdGU6ICdcdTIwMUNRdWFydGVybWFzdGVyISBPdXRmaXR0aW5nIGNvbG9zc2FsIHRyZWFzdXJlIGp1bmtzIGRyYWlucyB0aGUgc2lsdmVyIHZhdWx0cyB3aGlsZSB0aGUgbm9ydGhlcm4gZnJvbnRpZXIgZ2Fycmlzb25zIGNsYW1vciBmb3IgZ3JhaW4uIEhvdyBkbyB5b3UganVzdGlmeSB0aGlzIGZpcnN0IGdyYW5kIHZveWFnZT9cdTIwMUQnLFxuICAgIGJhc2VTaWx2ZXJHcmFudDogMjQwLFxuICAgIHNpbGtCcmliZUNvc3Q6IDIsXG4gICAgZmF2b3JJbnZva2VDb3N0OiAxMixcbiAgICBmcm9udGllckNvbmNlZGVTaWx2ZXJMb3NzOiA2MCxcbiAgfSxcbiAge1xuICAgIHZveWFnZTogMixcbiAgICB5ZWFyOiAxNDA3LFxuICAgIG1pbmlzdGVyVGl0bGU6ICdDZW5zb3Igb2YgdGhlIE5vcnRoZXJuIFBhc3NlcycsXG4gICAgcXVvdGU6ICdcdTIwMUNPdXIgZW52b3lzIHJldHVybmVkIGZyb20gQ2FsaWN1dCwgeWV0IGJvcmRlciB3YXRjaHRvd2VycyBzdGlsbCBuZWVkIG1hc29ucnkuIFNoYWxsIHdlIHRyaW0gdGhlIGZsZWV0XHUyMDE5cyBzaWx2ZXIgc3RpcGVuZCBmb3IgZnJvbnRpZXIgZGVmZW5zZT9cdTIwMUQnLFxuICAgIGJhc2VTaWx2ZXJHcmFudDogMjYwLFxuICAgIHNpbGtCcmliZUNvc3Q6IDIsXG4gICAgZmF2b3JJbnZva2VDb3N0OiAxNCxcbiAgICBmcm9udGllckNvbmNlZGVTaWx2ZXJMb3NzOiA3MCxcbiAgfSxcbiAge1xuICAgIHZveWFnZTogMyxcbiAgICB5ZWFyOiAxNDA5LFxuICAgIG1pbmlzdGVyVGl0bGU6ICdHcmFuZCBTZWNyZXRhcnkgb2YgUml0ZXMnLFxuICAgIHF1b3RlOiAnXHUyMDFDU2FpbGluZyBvbndhcmQgdG8gdGhlIEd1bGYgb2YgSG9ybXV6IHJlcXVpcmVzIGRlZXBlciB3YXRlciByZXNlcnZlcyBhbmQgcmljaGVyIGdpZnRzLiBUaGUgQ291cnQgb2YgUml0ZXMgcXVlc3Rpb25zIHdoZXRoZXIgZGlzdGFudCBraW5nZG9tcyBtZXJpdCBzdWNoIGV4cGVuc2UuXHUyMDFEJyxcbiAgICBiYXNlU2lsdmVyR3JhbnQ6IDI4MCxcbiAgICBzaWxrQnJpYmVDb3N0OiAzLFxuICAgIGZhdm9ySW52b2tlQ29zdDogMTUsXG4gICAgZnJvbnRpZXJDb25jZWRlU2lsdmVyTG9zczogNzUsXG4gIH0sXG4gIHtcbiAgICB2b3lhZ2U6IDQsXG4gICAgeWVhcjogMTQxMyxcbiAgICBtaW5pc3RlclRpdGxlOiAnTWluaXN0ZXIgb2YgV2FyJyxcbiAgICBxdW90ZTogJ1x1MjAxQ0NhdmFscnkgcGF0cm9scyBhbG9uZyB0aGUgbm9ydGhlcm4gc3RlcHBlIGNvc3QgbW91bnRhaW5zIG9mIHNpbHZlci4gUHJvdmUgdGhhdCB0aGUgUGVyc2lhbiBHdWxmIHJvdXRlIGJyaW5ncyB1bm1hdGNoZWQgZ2xvcnlcdTIwMTRvciB5aWVsZCBwYXJ0IG9mIHlvdXIgYnVkZ2V0IVx1MjAxRCcsXG4gICAgYmFzZVNpbHZlckdyYW50OiAzMDAsXG4gICAgc2lsa0JyaWJlQ29zdDogMyxcbiAgICBmYXZvckludm9rZUNvc3Q6IDE2LFxuICAgIGZyb250aWVyQ29uY2VkZVNpbHZlckxvc3M6IDgwLFxuICB9LFxuICB7XG4gICAgdm95YWdlOiA1LFxuICAgIHllYXI6IDE0MTcsXG4gICAgbWluaXN0ZXJUaXRsZTogJ0NoaWVmIEltcGVyaWFsIENlbnNvcicsXG4gICAgcXVvdGU6ICdcdTIwMUNZb3UgcHJvcG9zZSByZWFjaGluZyBFYXN0IEFmcmljYVx1MjAxOXMgTWFsaW5kaSBjb2FzdCEgU2tlcHRpY3Mgd2hpc3BlciB0aGF0IG9ubHkgYW4gYXVzcGljaW91cyBiZWFzdCBsaWtlIHRoZSBsZWdlbmRhcnkgZ2lyYWZmZSBjb3VsZCBzaWxlbmNlIHRoZSBjb3VydFx1MjAxOXMgZmlzY2FsIGRvdWJ0cy5cdTIwMUQnLFxuICAgIGJhc2VTaWx2ZXJHcmFudDogMzIwLFxuICAgIHNpbGtCcmliZUNvc3Q6IDMsXG4gICAgZmF2b3JJbnZva2VDb3N0OiAxNixcbiAgICBmcm9udGllckNvbmNlZGVTaWx2ZXJMb3NzOiA4NSxcbiAgfSxcbiAge1xuICAgIHZveWFnZTogNixcbiAgICB5ZWFyOiAxNDIxLFxuICAgIG1pbmlzdGVyVGl0bGU6ICdNaW5pc3RlciBvZiBQdWJsaWMgV29ya3MnLFxuICAgIHF1b3RlOiAnXHUyMDFDTW92aW5nIHRoZSBjYXBpdGFsIG5vcnRod2FyZCBzdHJhaW5zIGV2ZXJ5IGdyYW5hcnkgYW5kIHNoaXB5YXJkLiBNYW55IG9mZmljaWFscyBkZW1hbmQgd2UgaGFsdCB0aGUgdm95YWdlcyB1bmxlc3MgeW91IGFwcGVhc2UgdGhlIG1pbmlzdHJpZXMuXHUyMDFEJyxcbiAgICBiYXNlU2lsdmVyR3JhbnQ6IDMzMCxcbiAgICBzaWxrQnJpYmVDb3N0OiA0LFxuICAgIGZhdm9ySW52b2tlQ29zdDogMTgsXG4gICAgZnJvbnRpZXJDb25jZWRlU2lsdmVyTG9zczogOTAsXG4gIH0sXG4gIHtcbiAgICB2b3lhZ2U6IDcsXG4gICAgeWVhcjogMTQzMSxcbiAgICBtaW5pc3RlclRpdGxlOiAnU2VuaW9yIEdyYW5kIENvdW5jaWxvcicsXG4gICAgcXVvdGU6ICdcdTIwMUNUaGlzIHNldmVudGggYW5kIGZpbmFsIGV4cGVkaXRpb24gd2lsbCBlY2hvIHRocm91Z2ggdGhlIGR5bmFzdGljIGFubmFscy4gU2VjdXJlIHRoZSB0cmVhc3VyeSBvbmUgbGFzdCB0aW1lIGFuZCBjcm93biB0aGUgTWluZyBtYXJpdGltZSBsZWdhY3khXHUyMDFEJyxcbiAgICBiYXNlU2lsdmVyR3JhbnQ6IDM2MCxcbiAgICBzaWxrQnJpYmVDb3N0OiA0LFxuICAgIGZhdm9ySW52b2tlQ29zdDogMTgsXG4gICAgZnJvbnRpZXJDb25jZWRlU2lsdmVyTG9zczogOTUsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgU1VQUExZX1BSSUNFUyA9IHtcbiAgcG9yY2VsYWluOiAzNSxcbiAgc2lsazogNDUsXG4gIHdhdGVyOiAyMCwgLy8gKzI1IGZyZXNoIHdhdGVyXG4gIGh1bGxSZXBhaXI6IDMwLCAvLyArMjUgaHVsbFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldFBvcnRJbmRleChwb3J0SWQ6IFBvcnRJZCk6IG51bWJlciB7XG4gIHJldHVybiBQT1JUX09SREVSLmluZGV4T2YocG9ydElkKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldExhbmVXYXlwb2ludHMoZnJvbTogUG9ydElkLCB0bzogUG9ydElkKTogQXJyYXk8eyBueDogbnVtYmVyOyBueTogbnVtYmVyIH0+IHtcbiAgY29uc3QgZm9yd2FyZEtleSA9IGAke2Zyb219LT4ke3RvfWA7XG4gIGlmIChTRUFfTEFORVNbZm9yd2FyZEtleV0pIHtcbiAgICByZXR1cm4gU0VBX0xBTkVTW2ZvcndhcmRLZXldO1xuICB9XG4gIGNvbnN0IHJldmVyc2VLZXkgPSBgJHt0b30tPiR7ZnJvbX1gO1xuICBpZiAoU0VBX0xBTkVTW3JldmVyc2VLZXldKSB7XG4gICAgcmV0dXJuIFsuLi5TRUFfTEFORVNbcmV2ZXJzZUtleV1dLnJldmVyc2UoKTtcbiAgfVxuICBjb25zdCBhID0gUE9SVFNbZnJvbV07XG4gIGNvbnN0IGIgPSBQT1JUU1t0b107XG4gIHJldHVybiBbXG4gICAgeyBueDogYS5ueCwgbnk6IGEubnkgfSxcbiAgICB7IG54OiAoYS5ueCArIGIubngpICogMC41LCBueTogKGEubnkgKyBiLm55KSAqIDAuNSArIDAuMDQgfSxcbiAgICB7IG54OiBiLm54LCBueTogYi5ueSB9LFxuICBdO1xufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBDT1VSVF9ERUJBVEVTLFxuICBQT1JUUyxcbiAgUE9SVF9PUkRFUixcbiAgU1VQUExZX1BSSUNFUyxcbiAgVVBHUkFERVMsXG4gIGdldFBvcnRJbmRleCxcbn0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB0eXBlIHsgU2Z4S2V5IH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7XG4gIEFjdGl2ZUVuY291bnRlcixcbiAgQ291cnREZWJhdGVDb25maWcsXG4gIEZsZWV0U3RhdGUsXG4gIFBvcnRJZCxcbiAgVHJpYnV0ZUlkLFxuICBVcGdyYWRlSWQsXG4gIFZveWFnZVN1bW1hcnlEYXRhLFxufSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gY2xhbXAodjogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIHYpKTtcbn1cblxuZXhwb3J0IGNsYXNzIEZsZWV0Q29udHJvbGxlciBleHRlbmRzIEV2ZW50RW1pdHRlcjx7XG4gIGNoYW5nZTogW0ZsZWV0U3RhdGVdO1xuICBzZng6IFtTZnhLZXldO1xufT4ge1xuICBwdWJsaWMgc3RhdGU6IEZsZWV0U3RhdGU7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgdG9hc3RUaW1lciA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKCk6IEZsZWV0U3RhdGUge1xuICAgIGNvbnN0IHN0YXJ0UG9ydCA9IFBPUlRTLm5hbmppbmc7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICAgIHBoYXNlOiAndGl0bGUnLFxuICAgICAgdm95YWdlOiAxLFxuICAgICAgbWF4Vm95YWdlczogNyxcbiAgICAgIHllYXI6IDE0MDUsXG4gICAgICBzY29yZTogMCxcbiAgICAgIHNpbHZlcjogMjIwLFxuICAgICAgZmF2b3I6IDY1LFxuICAgICAgbWFyaXRpbWVQcmVzdGlnZTogMjUsXG4gICAgICBmcm9udGllckRlZmVuc2U6IDU1LFxuICAgICAgcG9yY2VsYWluOiAzLFxuICAgICAgc2lsazogMyxcbiAgICAgIHdhdGVyOiA3MCxcbiAgICAgIG1heFdhdGVyOiAxMDAsXG4gICAgICBodWxsOiAxMDAsXG4gICAgICB1cGdyYWRlczoge1xuICAgICAgICBjb21wYXNzOiBmYWxzZSxcbiAgICAgICAgc3RhcmJvYXJkOiBmYWxzZSxcbiAgICAgICAgYnVsa2hlYWRzOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICBtb25zb29uOiAnTkUnLFxuICAgICAgY3VycmVudFBvcnQ6ICduYW5qaW5nJyxcbiAgICAgIHZpc2l0ZWRQb3J0c1RoaXNWb3lhZ2U6IFsnbmFuamluZyddLFxuICAgICAgY29tcGxldGVkVHJhZGVzVGhpc1ZveWFnZTogW10sXG4gICAgICBjYXJnb1RyaWJ1dGVzOiB7IGVudm95czogMCwgZ2lyYWZmZXM6IDAsIGFyb21hdGljczogMCwgZ2Vtc3RvbmVzOiAwIH0sXG4gICAgICB0b3RhbFRyaWJ1dGVzOiB7IGVudm95czogMCwgZ2lyYWZmZXM6IDAsIGFyb21hdGljczogMCwgZ2Vtc3RvbmVzOiAwIH0sXG4gICAgICBzYWlsaW5nOiBudWxsLFxuICAgICAgZW5jb3VudGVyOiBudWxsLFxuICAgICAgbGFzdFN1bW1hcnk6IG51bGwsXG4gICAgICB0b2FzdDogbnVsbCxcbiAgICAgIGdhbWVvdmVyUmVhc29uOiBudWxsLFxuICAgICAgbXV0ZWQ6IGZhbHNlLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IHN0YXJ0UG9ydC5ueCxcbiAgICAgICAgeTogc3RhcnRQb3J0Lm55LFxuICAgICAgICBwb3J0OiAnbmFuamluZycsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZW1pdENoYW5nZSgpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5tdXRlZCA9IG11dGVkO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwYXVzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHBhdXNlZDtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VG9hc3QobXNnOiBzdHJpbmcsIGR1cmF0aW9uID0gMy4yKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS50b2FzdCA9IG1zZztcbiAgICB0aGlzLnRvYXN0VGltZXIgPSBkdXJhdGlvbjtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDdXJyZW50RGViYXRlKCk6IENvdXJ0RGViYXRlQ29uZmlnIHtcbiAgICBjb25zdCBpZHggPSBjbGFtcCh0aGlzLnN0YXRlLnZveWFnZSAtIDEsIDAsIENPVVJUX0RFQkFURVMubGVuZ3RoIC0gMSk7XG4gICAgcmV0dXJuIENPVVJUX0RFQkFURVNbaWR4XTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0NhbXBhaWduKCk6IHZvaWQge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5zdGF0ZS5tdXRlZDtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgICB0aGlzLnN0YXRlLm11dGVkID0gbXV0ZWQ7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdjb3VydF9kZWJhdGUnO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2dvbmcnKTtcbiAgICB0aGlzLnNob3dUb2FzdCgnVm95YWdlIDEgKDE0MDUpOiBQcmVzZW50IHlvdXIgYnVkZ2V0IGJlZm9yZSB0aGUgSW1wZXJpYWwgQ291cnQuJyk7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUNvdXJ0RGViYXRlKGNob2ljZTogJ3NpbGsnIHwgJ2Zhdm9yJyB8ICdjb25jZWRlJyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnBoYXNlICE9PSAnY291cnRfZGViYXRlJykgcmV0dXJuO1xuICAgIGNvbnN0IGRlYmF0ZSA9IHRoaXMuZ2V0Q3VycmVudERlYmF0ZSgpO1xuXG4gICAgaWYgKGNob2ljZSA9PT0gJ3NpbGsnKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zaWxrIDwgZGViYXRlLnNpbGtCcmliZUNvc3QpIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoJ05vdCBlbm91Z2ggRmluZSBTaWxrIHRvIGFwcGVhc2UgdGhlIG1pbmlzdGVycyEnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5zdGF0ZS5zaWxrIC09IGRlYmF0ZS5zaWxrQnJpYmVDb3N0O1xuICAgICAgdGhpcy5zdGF0ZS5zaWx2ZXIgKz0gZGViYXRlLmJhc2VTaWx2ZXJHcmFudDtcbiAgICAgIHRoaXMuc3RhdGUuZmF2b3IgPSBjbGFtcCh0aGlzLnN0YXRlLmZhdm9yICsgNiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUuZnJvbnRpZXJEZWZlbnNlID0gY2xhbXAodGhpcy5zdGF0ZS5mcm9udGllckRlZmVuc2UgLSA0LCAwLCAxMDApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndHJhZGUnKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KGBGaW5lIHNpbGsgZ2lmdHMgcGFjaWZpZWQgdGhlIG1pbmlzdHJ5ISArJHtkZWJhdGUuYmFzZVNpbHZlckdyYW50fSBTaWx2ZXIsICs2IEZhdm9yLmApO1xuICAgIH0gZWxzZSBpZiAoY2hvaWNlID09PSAnZmF2b3InKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5mYXZvciA8IGRlYmF0ZS5mYXZvckludm9rZUNvc3QgKyA1KSB7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KCdJbXBlcmlhbCBGYXZvciBpcyB0b28gbG93IHRvIG92ZXJyaWRlIHRoZSBjb3VydCEnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5zdGF0ZS5mYXZvciA9IGNsYW1wKHRoaXMuc3RhdGUuZmF2b3IgLSBkZWJhdGUuZmF2b3JJbnZva2VDb3N0LCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5zaWx2ZXIgKz0gZGViYXRlLmJhc2VTaWx2ZXJHcmFudCArIDQwO1xuICAgICAgdGhpcy5zdGF0ZS5tYXJpdGltZVByZXN0aWdlID0gY2xhbXAodGhpcy5zdGF0ZS5tYXJpdGltZVByZXN0aWdlICsgNiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUuZnJvbnRpZXJEZWZlbnNlID0gY2xhbXAodGhpcy5zdGF0ZS5mcm9udGllckRlZmVuc2UgLSA4LCAwLCAxMDApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZ29uZycpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoYEltcGVyaWFsIGRlY3JlZSBpbnZva2VkISArJHtkZWJhdGUuYmFzZVNpbHZlckdyYW50ICsgNDB9IFNpbHZlciwgKzYgUHJlc3RpZ2UuYCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHJlZHVjZWRHcmFudCA9IE1hdGgubWF4KDgwLCBkZWJhdGUuYmFzZVNpbHZlckdyYW50IC0gZGViYXRlLmZyb250aWVyQ29uY2VkZVNpbHZlckxvc3MpO1xuICAgICAgdGhpcy5zdGF0ZS5zaWx2ZXIgKz0gcmVkdWNlZEdyYW50O1xuICAgICAgdGhpcy5zdGF0ZS5mcm9udGllckRlZmVuc2UgPSBjbGFtcCh0aGlzLnN0YXRlLmZyb250aWVyRGVmZW5zZSArIDE0LCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5mYXZvciA9IGNsYW1wKHRoaXMuc3RhdGUuZmF2b3IgKyA0LCAwLCAxMDApO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KGBOb3J0aGVybiBnYXJyaXNvbnMgZnVuZGVkICgrMTQgRnJvbnRpZXIpLiBGbGVldCByZWNlaXZlcyArJHtyZWR1Y2VkR3JhbnR9IFNpbHZlci5gKTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMuY2hlY2tDb3VydENvbGxhcHNlKCkpIHtcbiAgICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnb3V0Zml0dGluZyc7XG4gICAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYnV5U3VwcGx5KGl0ZW06ICdwb3JjZWxhaW4nIHwgJ3NpbGsnIHwgJ3dhdGVyJyB8ICdodWxsJyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnBoYXNlICE9PSAnb3V0Zml0dGluZycpIHJldHVybjtcbiAgICBjb25zdCBwcmljZSA9XG4gICAgICBpdGVtID09PSAncG9yY2VsYWluJ1xuICAgICAgICA/IFNVUFBMWV9QUklDRVMucG9yY2VsYWluXG4gICAgICAgIDogaXRlbSA9PT0gJ3NpbGsnXG4gICAgICAgICAgPyBTVVBQTFlfUFJJQ0VTLnNpbGtcbiAgICAgICAgICA6IGl0ZW0gPT09ICd3YXRlcidcbiAgICAgICAgICAgID8gU1VQUExZX1BSSUNFUy53YXRlclxuICAgICAgICAgICAgOiBTVVBQTFlfUFJJQ0VTLmh1bGxSZXBhaXI7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5zaWx2ZXIgPCBwcmljZSkge1xuICAgICAgdGhpcy5zaG93VG9hc3QoJ0luc3VmZmljaWVudCBUcmVhc3VyeSBTaWx2ZXIuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGl0ZW0gPT09ICd3YXRlcicgJiYgdGhpcy5zdGF0ZS53YXRlciA+PSB0aGlzLnN0YXRlLm1heFdhdGVyKSB7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnRnJlc2gtd2F0ZXIgc2hpcHMgYXJlIGFscmVhZHkgYXQgZnVsbCBjYXBhY2l0eS4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGl0ZW0gPT09ICdodWxsJyAmJiB0aGlzLnN0YXRlLmh1bGwgPj0gMTAwKSB7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnVHJlYXN1cmUganVuayBodWxscyBhcmUgYWxyZWFkeSBmdWxseSBjYXVsa2VkLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc2lsdmVyIC09IHByaWNlO1xuICAgIGlmIChpdGVtID09PSAncG9yY2VsYWluJykge1xuICAgICAgdGhpcy5zdGF0ZS5wb3JjZWxhaW4gKz0gMTtcbiAgICB9IGVsc2UgaWYgKGl0ZW0gPT09ICdzaWxrJykge1xuICAgICAgdGhpcy5zdGF0ZS5zaWxrICs9IDE7XG4gICAgfSBlbHNlIGlmIChpdGVtID09PSAnd2F0ZXInKSB7XG4gICAgICB0aGlzLnN0YXRlLndhdGVyID0gY2xhbXAodGhpcy5zdGF0ZS53YXRlciArIDI1LCAwLCB0aGlzLnN0YXRlLm1heFdhdGVyKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5odWxsID0gY2xhbXAodGhpcy5zdGF0ZS5odWxsICsgMjUsIDAsIDEwMCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3RyYWRlJyk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgYnV5VXBncmFkZSh1cGdyYWRlSWQ6IFVwZ3JhZGVJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnBoYXNlICE9PSAnb3V0Zml0dGluZycpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS51cGdyYWRlc1t1cGdyYWRlSWRdKSByZXR1cm47XG4gICAgY29uc3QgY2ZnID0gVVBHUkFERVNbdXBncmFkZUlkXTtcbiAgICBpZiAodGhpcy5zdGF0ZS5zaWx2ZXIgPCBjZmcuY29zdCkge1xuICAgICAgdGhpcy5zaG93VG9hc3QoYE5lZWQgJHtjZmcuY29zdH0gU2lsdmVyIGZvciAke2NmZy5uYW1lfS5gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zaWx2ZXIgLT0gY2ZnLmNvc3Q7XG4gICAgdGhpcy5zdGF0ZS51cGdyYWRlc1t1cGdyYWRlSWRdID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLm1hcml0aW1lUHJlc3RpZ2UgPSBjbGFtcCh0aGlzLnN0YXRlLm1hcml0aW1lUHJlc3RpZ2UgKyA1LCAwLCAxMDApO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NoaW1lJyk7XG4gICAgdGhpcy5zaG93VG9hc3QoYEVxdWlwcGVkICR7Y2ZnLm5hbWV9ISAoKzUgTWFyaXRpbWUgUHJlc3RpZ2UpYCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgZGVwYXJ0U2hpcHlhcmQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUucGhhc2UgIT09ICdvdXRmaXR0aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnY2hhcnQnO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NhaWwnKTtcbiAgICB0aGlzLnNob3dUb2FzdCgnQ2hhcnQgeW91ciBjb3Vyc2UhIFNhaWwgd2VzdHdhcmQgd2l0aCB0aGUgTm9ydGhlYXN0IE1vbnNvb24uJyk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UmVhY2hhYmxlUG9ydHMoKTogUG9ydElkW10ge1xuICAgIGNvbnN0IGlkeCA9IGdldFBvcnRJbmRleCh0aGlzLnN0YXRlLmN1cnJlbnRQb3J0KTtcbiAgICBjb25zdCByZXN1bHQ6IFBvcnRJZFtdID0gW107XG4gICAgLy8gQWRqYWNlbnQgV2VzdHdhcmQgcG9ydCAoaWYgdW5sb2NrZWQgZm9yIHRoaXMgdm95YWdlKVxuICAgIGlmIChpZHggKyAxIDwgUE9SVF9PUkRFUi5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IG5leHRXZXN0ID0gUE9SVF9PUkRFUltpZHggKyAxXTtcbiAgICAgIGlmIChQT1JUU1tuZXh0V2VzdF0udW5sb2NrVm95YWdlIDw9IHRoaXMuc3RhdGUudm95YWdlKSB7XG4gICAgICAgIHJlc3VsdC5wdXNoKG5leHRXZXN0KTtcbiAgICAgIH1cbiAgICB9XG4gICAgLy8gQWRqYWNlbnQgRWFzdHdhcmQgcG9ydCAocmV0dXJuIGxlZylcbiAgICBpZiAoaWR4IC0gMSA+PSAwKSB7XG4gICAgICByZXN1bHQucHVzaChQT1JUX09SREVSW2lkeCAtIDFdKTtcbiAgICB9XG4gICAgcmV0dXJuIHJlc3VsdDtcbiAgfVxuXG4gIHB1YmxpYyBjb21wdXRlTGVnU3RhdHMoZnJvbTogUG9ydElkLCB0bzogUG9ydElkKToge1xuICAgIHNhaWxpbmdXZXN0OiBib29sZWFuO1xuICAgIGZhdm9yYWJsZVdpbmQ6IGJvb2xlYW47XG4gICAgd2F0ZXJDb3N0OiBudW1iZXI7XG4gICAgZHVyYXRpb25TZWM6IG51bWJlcjtcbiAgfSB7XG4gICAgY29uc3QgZnJvbUlkeCA9IGdldFBvcnRJbmRleChmcm9tKTtcbiAgICBjb25zdCB0b0lkeCA9IGdldFBvcnRJbmRleCh0byk7XG4gICAgY29uc3Qgc2FpbGluZ1dlc3QgPSB0b0lkeCA+IGZyb21JZHg7XG4gICAgY29uc3QgZmF2b3JhYmxlV2luZCA9XG4gICAgICAoc2FpbGluZ1dlc3QgJiYgdGhpcy5zdGF0ZS5tb25zb29uID09PSAnTkUnKSB8fFxuICAgICAgKCFzYWlsaW5nV2VzdCAmJiB0aGlzLnN0YXRlLm1vbnNvb24gPT09ICdTVycpO1xuXG4gICAgbGV0IHdhdGVyQ29zdCA9IGZhdm9yYWJsZVdpbmQgPyAxOCA6IDMyO1xuICAgIGlmICh0aGlzLnN0YXRlLnVwZ3JhZGVzLmNvbXBhc3MpIHtcbiAgICAgIHdhdGVyQ29zdCA9IE1hdGgucm91bmQod2F0ZXJDb3N0ICogMC44KTtcbiAgICB9XG4gICAgY29uc3QgZHVyYXRpb25TZWMgPSBmYXZvcmFibGVXaW5kID8gMi40IDogMy4yO1xuICAgIHJldHVybiB7IHNhaWxpbmdXZXN0LCBmYXZvcmFibGVXaW5kLCB3YXRlckNvc3QsIGR1cmF0aW9uU2VjIH07XG4gIH1cblxuICBwdWJsaWMgd2FpdEZvck1vbnNvb25TaGlmdCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5waGFzZSAhPT0gJ2NoYXJ0JykgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUubW9uc29vbiA9IHRoaXMuc3RhdGUubW9uc29vbiA9PT0gJ05FJyA/ICdTVycgOiAnTkUnO1xuICAgIHRoaXMuc3RhdGUud2F0ZXIgPSBjbGFtcCh0aGlzLnN0YXRlLndhdGVyIC0gNSwgMCwgdGhpcy5zdGF0ZS5tYXhXYXRlcik7XG4gICAgdGhpcy5zdGF0ZS5mcm9udGllckRlZmVuc2UgPSBjbGFtcCh0aGlzLnN0YXRlLmZyb250aWVyRGVmZW5zZSAtIDIsIDAsIDEwMCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2hpbWUnKTtcbiAgICBjb25zdCBkaXJMYWJlbCA9XG4gICAgICB0aGlzLnN0YXRlLm1vbnNvb24gPT09ICdORSdcbiAgICAgICAgPyAnTm9ydGhlYXN0IE1vbnNvb24gKGZhdm9ycyBzYWlsaW5nIFdlc3QgLT4gQWZyaWNhKSdcbiAgICAgICAgOiAnU291dGh3ZXN0IE1vbnNvb24gKGZhdm9ycyByZXR1cm5pbmcgRWFzdCAtPiBOYW5qaW5nKSc7XG4gICAgdGhpcy5zaG93VG9hc3QoYFNlYXNvbnMgdHVybjogJHtkaXJMYWJlbH0uYCk7XG4gICAgdGhpcy5jaGVja0NvdXJ0Q29sbGFwc2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBzYWlsVG9Qb3J0KHRhcmdldFBvcnQ6IFBvcnRJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnBoYXNlICE9PSAnY2hhcnQnKSByZXR1cm47XG4gICAgY29uc3QgcmVhY2hhYmxlID0gdGhpcy5nZXRSZWFjaGFibGVQb3J0cygpO1xuICAgIGlmICghcmVhY2hhYmxlLmluY2x1ZGVzKHRhcmdldFBvcnQpKSB7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnU2VsZWN0IGFuIGFkamFjZW50IHVubG9ja2VkIHBvcnQgYWxvbmcgdGhlIG1hcml0aW1lIHJvdXRlLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGZyb21Qb3J0ID0gdGhpcy5zdGF0ZS5jdXJyZW50UG9ydDtcbiAgICBjb25zdCBsZWcgPSB0aGlzLmNvbXB1dGVMZWdTdGF0cyhmcm9tUG9ydCwgdGFyZ2V0UG9ydCk7XG5cbiAgICAvLyBEZXRlcm1pbmUgd2hldGhlciBhbiBhdC1zZWEgaGF6YXJkIHRyaWdnZXJzIG9uIHRoaXMgbGVnXG4gICAgY29uc3QgaW52b2x2ZXNNYWxhY2NhT3JIb3JtdXogPVxuICAgICAgZnJvbVBvcnQgPT09ICdtYWxhY2NhJyB8fCB0b1BvcnRFcXVhbHModGFyZ2V0UG9ydCwgJ21hbGFjY2EnKSB8fFxuICAgICAgZnJvbVBvcnQgPT09ICdob3JtdXonIHx8IHRvUG9ydEVxdWFscyh0YXJnZXRQb3J0LCAnaG9ybXV6Jyk7XG5cbiAgICBsZXQgcGVuZGluZ0VuY291bnRlcktpbmQ6ICdzcXVhbGwnIHwgJ3JhaWRlcnMnIHwgbnVsbCA9IG51bGw7XG4gICAgaWYgKCFsZWcuZmF2b3JhYmxlV2luZCkge1xuICAgICAgcGVuZGluZ0VuY291bnRlcktpbmQgPSAnc3F1YWxsJztcbiAgICB9IGVsc2UgaWYgKGludm9sdmVzTWFsYWNjYU9ySG9ybXV6ICYmICh0aGlzLnN0YXRlLnZveWFnZSArIGdldFBvcnRJbmRleCh0YXJnZXRQb3J0KSkgJSAyID09PSAwKSB7XG4gICAgICBwZW5kaW5nRW5jb3VudGVyS2luZCA9ICdyYWlkZXJzJztcbiAgICB9IGVsc2UgaWYgKCh0aGlzLnN0YXRlLnZveWFnZSArIHRoaXMuc3RhdGUudmlzaXRlZFBvcnRzVGhpc1ZveWFnZS5sZW5ndGgpICUgMiA9PT0gMSkge1xuICAgICAgcGVuZGluZ0VuY291bnRlcktpbmQgPSAnc3F1YWxsJztcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLnNhaWxpbmcgPSB7XG4gICAgICBmcm9tUG9ydCxcbiAgICAgIHRvUG9ydDogdGFyZ2V0UG9ydCxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgZHVyYXRpb25TZWM6IGxlZy5kdXJhdGlvblNlYyxcbiAgICAgIGZhdm9yYWJsZVdpbmQ6IGxlZy5mYXZvcmFibGVXaW5kLFxuICAgICAgd2F0ZXJDb3N0OiBsZWcud2F0ZXJDb3N0LFxuICAgICAgZW5jb3VudGVyVHJpZ2dlcmVkOiBmYWxzZSxcbiAgICAgIGVuY291bnRlclBvaW50OiAwLjUyLFxuICAgICAgcGVuZGluZ0VuY291bnRlcktpbmQsXG4gICAgfTtcbiAgICB0aGlzLnN0YXRlLnBoYXNlID0gJ3NhaWxpbmcnO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NhaWwnKTtcbiAgICB0aGlzLnNob3dUb2FzdChcbiAgICAgIGBTZXR0aW5nIHNhaWwgZm9yICR7UE9SVFNbdGFyZ2V0UG9ydF0ubmFtZX0gKCR7bGVnLmZhdm9yYWJsZVdpbmQgPyAnRmF2b3JhYmxlIE1vbnNvb24nIDogJ0hlYWR3aW5kISd9KWBcbiAgICApO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wYXVzZWQpIHJldHVybjtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKE1hdGgubWF4KGR0U2Vjb25kcywgMCksIDAuMSk7XG5cbiAgICBpZiAodGhpcy50b2FzdFRpbWVyID4gMCkge1xuICAgICAgdGhpcy50b2FzdFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMudG9hc3RUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMudG9hc3RUaW1lciA9IDA7XG4gICAgICAgIHRoaXMuc3RhdGUudG9hc3QgPSBudWxsO1xuICAgICAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBbmltYXRlIHNxdWFsbCB0aW1pbmcgbmVlZGxlXG4gICAgaWYgKHRoaXMuc3RhdGUucGhhc2UgPT09ICdlbmNvdW50ZXInICYmIHRoaXMuc3RhdGUuZW5jb3VudGVyICYmIHRoaXMuc3RhdGUuZW5jb3VudGVyLmtpbmQgPT09ICdzcXVhbGwnICYmICF0aGlzLnN0YXRlLmVuY291bnRlci5yZXNvbHZlZCkge1xuICAgICAgY29uc3QgZW5jID0gdGhpcy5zdGF0ZS5lbmNvdW50ZXI7XG4gICAgICBjb25zdCBzcGVlZCA9IHRoaXMuc3RhdGUudXBncmFkZXMuc3RhcmJvYXJkID8gMC45NSA6IDEuMjU7XG4gICAgICBlbmMubmVlZGxlUG9zICs9IGVuYy5uZWVkbGVEaXIgKiBzcGVlZCAqIGR0O1xuICAgICAgaWYgKGVuYy5uZWVkbGVQb3MgPj0gMSkge1xuICAgICAgICBlbmMubmVlZGxlUG9zID0gMTtcbiAgICAgICAgZW5jLm5lZWRsZURpciA9IC0xO1xuICAgICAgfSBlbHNlIGlmIChlbmMubmVlZGxlUG9zIDw9IDApIHtcbiAgICAgICAgZW5jLm5lZWRsZVBvcyA9IDA7XG4gICAgICAgIGVuYy5uZWVkbGVEaXIgPSAxO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFkdmFuY2Ugc2FpbGluZyBsZWdcbiAgICBpZiAodGhpcy5zdGF0ZS5waGFzZSA9PT0gJ3NhaWxpbmcnICYmIHRoaXMuc3RhdGUuc2FpbGluZykge1xuICAgICAgY29uc3QgcyA9IHRoaXMuc3RhdGUuc2FpbGluZztcbiAgICAgIHMucHJvZ3Jlc3MgKz0gZHQgLyBzLmR1cmF0aW9uU2VjO1xuXG4gICAgICBpZiAocy5wZW5kaW5nRW5jb3VudGVyS2luZCAmJiAhcy5lbmNvdW50ZXJUcmlnZ2VyZWQgJiYgcy5wcm9ncmVzcyA+PSBzLmVuY291bnRlclBvaW50KSB7XG4gICAgICAgIHMuZW5jb3VudGVyVHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy50cmlnZ2VyRW5jb3VudGVyKHMucGVuZGluZ0VuY291bnRlcktpbmQsIHMuZnJvbVBvcnQsIHMudG9Qb3J0KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAocy5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIHMucHJvZ3Jlc3MgPSAxO1xuICAgICAgICB0aGlzLmFycml2ZUF0UG9ydChzLnRvUG9ydCwgcy53YXRlckNvc3QsIHMuZmF2b3JhYmxlV2luZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyRW5jb3VudGVyKGtpbmQ6ICdzcXVhbGwnIHwgJ3JhaWRlcnMnLCBmcm9tUG9ydDogUG9ydElkLCB0b1BvcnQ6IFBvcnRJZCk6IHZvaWQge1xuICAgIGNvbnN0IHN3ZWV0SGFsZiA9IHRoaXMuc3RhdGUudXBncmFkZXMuc3RhcmJvYXJkID8gMC4xOCA6IDAuMTI7XG4gICAgY29uc3QgZW5jb3VudGVyOiBBY3RpdmVFbmNvdW50ZXIgPVxuICAgICAga2luZCA9PT0gJ3NxdWFsbCdcbiAgICAgICAgPyB7XG4gICAgICAgICAgICBraW5kOiAnc3F1YWxsJyxcbiAgICAgICAgICAgIHRpdGxlOiAnRmllcmNlIE1vbnNvb24gU3F1YWxsIScsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAgICAgJ1Rvd2VyaW5nIGluZGlnbyBzd2VsbHMgYW5kIHN1ZGRlbiBndXN0cyBzdHJhaW4gdGhlIG1haW4gYmFtYm9vLWJhdHRlbiBzYWlscyEgVHJpbSB0aGUgc2FpbHMgd2hlbiB0aGUgaGVsbSBuZWVkbGUgZW50ZXJzIHRoZSBjZWxhZG9uIHpvbmUsIG9yIHNlYWwgdGhlIHdhdGVydGlnaHQgYnVsa2hlYWRzLicsXG4gICAgICAgICAgICBmcm9tUG9ydCxcbiAgICAgICAgICAgIHRvUG9ydCxcbiAgICAgICAgICAgIG5lZWRsZVBvczogMC4xLFxuICAgICAgICAgICAgbmVlZGxlRGlyOiAxLFxuICAgICAgICAgICAgc3dlZXRNaW46IDAuNSAtIHN3ZWV0SGFsZixcbiAgICAgICAgICAgIHN3ZWV0TWF4OiAwLjUgKyBzd2VldEhhbGYsXG4gICAgICAgICAgICByZXNvbHZlZDogZmFsc2UsXG4gICAgICAgICAgfVxuICAgICAgICA6IHtcbiAgICAgICAgICAgIGtpbmQ6ICdyYWlkZXJzJyxcbiAgICAgICAgICAgIHRpdGxlOiAnSG9zdGlsZSBDb2FzdGFsIFJhaWRlcnMhJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICAgICAnRGFyay1zYWlsZWQgcmFpZGVyIGp1bmtzIGRhcnQgb3V0IGZyb20gdGhlIHN0cmFpdCByZWVmcywgZXllaW5nIHlvdXIgcG9yY2VsYWluIGFuZCBzaWxrIGhvbGRzISBDaG9vc2UgeW91ciBmbGVldCBtYW5ldXZlci4nLFxuICAgICAgICAgICAgZnJvbVBvcnQsXG4gICAgICAgICAgICB0b1BvcnQsXG4gICAgICAgICAgICBuZWVkbGVQb3M6IDAuNSxcbiAgICAgICAgICAgIG5lZWRsZURpcjogMSxcbiAgICAgICAgICAgIHN3ZWV0TWluOiAwLjQsXG4gICAgICAgICAgICBzd2VldE1heDogMC42LFxuICAgICAgICAgICAgcmVzb2x2ZWQ6IGZhbHNlLFxuICAgICAgICAgIH07XG5cbiAgICB0aGlzLnN0YXRlLmVuY291bnRlciA9IGVuY291bnRlcjtcbiAgICB0aGlzLnN0YXRlLnBoYXNlID0gJ2VuY291bnRlcic7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnaGF6YXJkJyk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZVNxdWFsbEFjdGlvbihtb2RlOiAndHJpbScgfCAnYnVsa2hlYWRzJyk6IHZvaWQge1xuICAgIGNvbnN0IGVuYyA9IHRoaXMuc3RhdGUuZW5jb3VudGVyO1xuICAgIGlmICh0aGlzLnN0YXRlLnBoYXNlICE9PSAnZW5jb3VudGVyJyB8fCAhZW5jIHx8IGVuYy5raW5kICE9PSAnc3F1YWxsJyB8fCBlbmMucmVzb2x2ZWQpIHJldHVybjtcblxuICAgIGNvbnN0IGJ1bGtoZWFkTXVsdCA9IHRoaXMuc3RhdGUudXBncmFkZXMuYnVsa2hlYWRzID8gMC41IDogMS4wO1xuXG4gICAgaWYgKG1vZGUgPT09ICd0cmltJykge1xuICAgICAgY29uc3QgaW5Td2VldCA9IGVuYy5uZWVkbGVQb3MgPj0gZW5jLnN3ZWV0TWluICYmIGVuYy5uZWVkbGVQb3MgPD0gZW5jLnN3ZWV0TWF4O1xuICAgICAgaWYgKGluU3dlZXQpIHtcbiAgICAgICAgZW5jLm91dGNvbWVUZXh0ID0gJ01hc3RlcmZ1bCBzZWFtYW5zaGlwISBZb3VyIGNyZXcgcmVlZmVkIHRoZSByaWJiZWQgc2FpbHMgY2xlYW5seS4gWmVybyBodWxsIGRhbWFnZSBhbmQgKzQgTWFyaXRpbWUgUHJlc3RpZ2UhJztcbiAgICAgICAgdGhpcy5zdGF0ZS5tYXJpdGltZVByZXN0aWdlID0gY2xhbXAodGhpcy5zdGF0ZS5tYXJpdGltZVByZXN0aWdlICsgNCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSA2MDtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2hpbWUnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGRtZyA9IE1hdGgucm91bmQoMTggKiBidWxraGVhZE11bHQpO1xuICAgICAgICB0aGlzLnN0YXRlLmh1bGwgPSBjbGFtcCh0aGlzLnN0YXRlLmh1bGwgLSBkbWcsIDAsIDEwMCk7XG4gICAgICAgIGVuYy5vdXRjb21lVGV4dCA9IGBBIGZpZXJjZSBndXN0IHNuYXBwZWQgYSBzcGFyISBIdWxsIHRvb2sgLSR7ZG1nfSBkYW1hZ2Uke3RoaXMuc3RhdGUudXBncmFkZXMuYnVsa2hlYWRzID8gJyAoaGFsdmVkIGJ5IFdhdGVydGlnaHQgQnVsa2hlYWRzKScgOiAnJ30uYDtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnaGF6YXJkJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGRtZyA9IE1hdGgucm91bmQoMTAgKiBidWxraGVhZE11bHQpO1xuICAgICAgdGhpcy5zdGF0ZS5odWxsID0gY2xhbXAodGhpcy5zdGF0ZS5odWxsIC0gZG1nLCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS53YXRlciA9IGNsYW1wKHRoaXMuc3RhdGUud2F0ZXIgLSA0LCAwLCB0aGlzLnN0YXRlLm1heFdhdGVyKTtcbiAgICAgIGVuYy5vdXRjb21lVGV4dCA9IGBDcmV3IGJhdHRlbmVkIHRoZSBoYXRjaGVzIGFuZCByb2RlIG91dCB0aGUgc3Rvcm0uIEh1bGwgLSR7ZG1nfSwgV2F0ZXIgLTQuYDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgfVxuXG4gICAgZW5jLnJlc29sdmVkID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlUmFpZGVyQWN0aW9uKGNob2ljZTogJ2V2YWRlJyB8ICdkZXRlcicgfCAncGFybGV5Jyk6IHZvaWQge1xuICAgIGNvbnN0IGVuYyA9IHRoaXMuc3RhdGUuZW5jb3VudGVyO1xuICAgIGlmICh0aGlzLnN0YXRlLnBoYXNlICE9PSAnZW5jb3VudGVyJyB8fCAhZW5jIHx8IGVuYy5raW5kICE9PSAncmFpZGVycycgfHwgZW5jLnJlc29sdmVkKSByZXR1cm47XG5cbiAgICBjb25zdCBidWxraGVhZE11bHQgPSB0aGlzLnN0YXRlLnVwZ3JhZGVzLmJ1bGtoZWFkcyA/IDAuNSA6IDEuMDtcblxuICAgIGlmIChjaG9pY2UgPT09ICdldmFkZScpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnVwZ3JhZGVzLmNvbXBhc3MgfHwgdGhpcy5zdGF0ZS51cGdyYWRlcy5zdGFyYm9hcmQpIHtcbiAgICAgICAgZW5jLm91dGNvbWVUZXh0ID0gJ1VzaW5nIHlvdXIgTWluZyBuYXZpZ2F0aW9uIGluc3RydW1lbnRzLCB0aGUgZmxlZXQgc2xpcHBlZCBjbGVhbmx5IHRocm91Z2ggdGhlIG91dGVyIHNob2FscyEgKzUgTWFyaXRpbWUgUHJlc3RpZ2UuJztcbiAgICAgICAgdGhpcy5zdGF0ZS5tYXJpdGltZVByZXN0aWdlID0gY2xhbXAodGhpcy5zdGF0ZS5tYXJpdGltZVByZXN0aWdlICsgNSwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSA3NTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2hpbWUnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGRtZyA9IE1hdGgucm91bmQoMTYgKiBidWxraGVhZE11bHQpO1xuICAgICAgICB0aGlzLnN0YXRlLmh1bGwgPSBjbGFtcCh0aGlzLnN0YXRlLmh1bGwgLSBkbWcsIDAsIDEwMCk7XG4gICAgICAgIGVuYy5vdXRjb21lVGV4dCA9IGBXaXRob3V0IGEgTHVvcGFuIGNvbXBhc3MsIHJhaWRlcnMgZ3JhemVkIHlvdXIgc3Rlcm4gZHVyaW5nIGVzY2FwZS4gSHVsbCAtJHtkbWd9LmA7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2hhemFyZCcpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoY2hvaWNlID09PSAnZGV0ZXInKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5tYXJpdGltZVByZXN0aWdlID49IDM1KSB7XG4gICAgICAgIGVuYy5vdXRjb21lVGV4dCA9ICdZb3VyIHRvd2VyaW5nIGltcGVyaWFsIGRyYWdvbiBiYW5uZXJzIGFuZCBicm9uemUgZ29uZ3MgYXdlZCB0aGUgcmFpZGVycyBpbnRvIHJldHJlYXQhICs2IE1hcml0aW1lIFByZXN0aWdlLCArNCBGYXZvci4nO1xuICAgICAgICB0aGlzLnN0YXRlLm1hcml0aW1lUHJlc3RpZ2UgPSBjbGFtcCh0aGlzLnN0YXRlLm1hcml0aW1lUHJlc3RpZ2UgKyA2LCAwLCAxMDApO1xuICAgICAgICB0aGlzLnN0YXRlLmZhdm9yID0gY2xhbXAodGhpcy5zdGF0ZS5mYXZvciArIDQsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gOTA7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2dvbmcnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGRtZyA9IE1hdGgucm91bmQoMjAgKiBidWxraGVhZE11bHQpO1xuICAgICAgICB0aGlzLnN0YXRlLmh1bGwgPSBjbGFtcCh0aGlzLnN0YXRlLmh1bGwgLSBkbWcsIDAsIDEwMCk7XG4gICAgICAgIGVuYy5vdXRjb21lVGV4dCA9IGBGbGVldCBwcmVzdGlnZSB3YXMgdG9vIG1vZGVzdCB0byBpbnRpbWlkYXRlIHRoZSBjb3JzYWlycyEgSHVsbCAtJHtkbWd9IGluIHRoZSBza2lybWlzaC5gO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdoYXphcmQnKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHRoaXMuc3RhdGUuc2lsayA+PSAxKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuc2lsayAtPSAxO1xuICAgICAgICBlbmMub3V0Y29tZVRleHQgPSAnWW91IHRvc3NlZCBhIGJvbHQgb2Ygc2lsayB0byBidXkgc2FmZSBwYXNzYWdlIHRocm91Z2ggdGhlIG5hcnJvdyBzdHJhaXQuICgtMSBTaWxrLCBIdWxsIGludGFjdCknO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICd0cmFkZScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3Qgc2lsdmVyTG9zdCA9IE1hdGgubWluKHRoaXMuc3RhdGUuc2lsdmVyLCA0MCk7XG4gICAgICAgIHRoaXMuc3RhdGUuc2lsdmVyIC09IHNpbHZlckxvc3Q7XG4gICAgICAgIGVuYy5vdXRjb21lVGV4dCA9IGBXaXRoIG5vIHNpbGsgdG8gc3BhcmUsIHlvdSBwYWlkICR7c2lsdmVyTG9zdH0gU2lsdmVyIGluIHJhbnNvbSB0byBhdm9pZCBjb21iYXQuYDtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBlbmMucmVzb2x2ZWQgPSB0cnVlO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIGNvbnRpbnVlQWZ0ZXJFbmNvdW50ZXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUucGhhc2UgIT09ICdlbmNvdW50ZXInKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5lbmNvdW50ZXIgPSBudWxsO1xuICAgIGlmICh0aGlzLmNoZWNrQ291cnRDb2xsYXBzZSgpKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdzYWlsaW5nJztcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXJyaXZlQXRQb3J0KHBvcnRJZDogUG9ydElkLCB3YXRlckNvc3Q6IG51bWJlciwgZmF2b3JhYmxlV2luZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc2FpbGluZyA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5jdXJyZW50UG9ydCA9IHBvcnRJZDtcbiAgICB0aGlzLnN0YXRlLnBsYXllciA9IHtcbiAgICAgIHg6IFBPUlRTW3BvcnRJZF0ubngsXG4gICAgICB5OiBQT1JUU1twb3J0SWRdLm55LFxuICAgICAgcG9ydDogcG9ydElkLFxuICAgIH07XG5cbiAgICBpZiAoIXRoaXMuc3RhdGUudmlzaXRlZFBvcnRzVGhpc1ZveWFnZS5pbmNsdWRlcyhwb3J0SWQpKSB7XG4gICAgICB0aGlzLnN0YXRlLnZpc2l0ZWRQb3J0c1RoaXNWb3lhZ2UucHVzaChwb3J0SWQpO1xuICAgIH1cblxuICAgIC8vIERlZHVjdCBmcmVzaCB3YXRlclxuICAgIGlmICh0aGlzLnN0YXRlLndhdGVyID49IHdhdGVyQ29zdCkge1xuICAgICAgdGhpcy5zdGF0ZS53YXRlciAtPSB3YXRlckNvc3Q7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGRlZmljaXQgPSB3YXRlckNvc3QgLSB0aGlzLnN0YXRlLndhdGVyO1xuICAgICAgdGhpcy5zdGF0ZS53YXRlciA9IDA7XG4gICAgICBjb25zdCB0aGlyc3RQZW5hbHR5ID0gTWF0aC5taW4oMjQsIE1hdGguY2VpbChkZWZpY2l0ICogMC44KSk7XG4gICAgICB0aGlzLnN0YXRlLmh1bGwgPSBjbGFtcCh0aGlzLnN0YXRlLmh1bGwgLSB0aGlyc3RQZW5hbHR5LCAwLCAxMDApO1xuICAgICAgdGhpcy5zdGF0ZS5mYXZvciA9IGNsYW1wKHRoaXMuc3RhdGUuZmF2b3IgLSA4LCAwLCAxMDApO1xuICAgICAgdGhpcy5zaG93VG9hc3QoYEZyZXNoLXdhdGVyIHNob3J0YWdlISBDcmV3IG1vcmFsZSAmIGh1bGwgc3VmZmVyZWQgKC0ke3RoaXJzdFBlbmFsdHl9IEh1bGwsIC04IEZhdm9yKS5gKTtcbiAgICB9XG5cbiAgICAvLyBOYXR1cmFsIG1vbnNvb24gaGludCB3aGVuIHJlYWNoaW5nIHRoZSBmYXJ0aGVzdCB1bmxvY2tlZCBwb3J0XG4gICAgY29uc3QgbWF4VW5sb2NrZWRJZHggPSBQT1JUX09SREVSLnJlZHVjZSgoYWNjLCBwaWQsIGkpID0+IChQT1JUU1twaWRdLnVubG9ja1ZveWFnZSA8PSB0aGlzLnN0YXRlLnZveWFnZSA/IGkgOiBhY2MpLCAwKTtcbiAgICBpZiAoZ2V0UG9ydEluZGV4KHBvcnRJZCkgPT09IG1heFVubG9ja2VkSWR4ICYmIHRoaXMuc3RhdGUubW9uc29vbiA9PT0gJ05FJykge1xuICAgICAgdGhpcy5zdGF0ZS5tb25zb29uID0gJ1NXJztcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jaGVja0NvdXJ0Q29sbGFwc2UoKSkgcmV0dXJuO1xuXG4gICAgaWYgKHBvcnRJZCA9PT0gJ25hbmppbmcnKSB7XG4gICAgICAvLyBDaGVjayBpZiB3ZSBhY3R1YWxseSBzYWlsZWQgb3V0IHRvIGF0IGxlYXN0IG9uZSBmb3JlaWduIHBvcnRcbiAgICAgIGlmICh0aGlzLnN0YXRlLnZpc2l0ZWRQb3J0c1RoaXNWb3lhZ2UubGVuZ3RoID4gMSkge1xuICAgICAgICB0aGlzLmNvbXBsZXRlVm95YWdlQXROYW5qaW5nKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnN0YXRlLnBoYXNlID0gJ291dGZpdHRpbmcnO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjaGltZScpO1xuICAgICAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdwb3J0JztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NoaW1lJyk7XG4gICAgICBpZiAoZmF2b3JhYmxlV2luZCkge1xuICAgICAgICB0aGlzLnNob3dUb2FzdChgQXJyaXZlZCBhdCAke1BPUlRTW3BvcnRJZF0ubmFtZX0gd2l0aCBzd2lmdCBtb25zb29uIHdpbmRzIWApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoYEFycml2ZWQgYXQgJHtQT1JUU1twb3J0SWRdLm5hbWV9IGFmdGVyIGJhdHRsaW5nIGhlYWR3aW5kcy5gKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBleGVjdXRlUG9ydFRyYWRlKHRyYWRlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnBoYXNlICE9PSAncG9ydCcpIHJldHVybjtcbiAgICBjb25zdCBwb3J0ID0gUE9SVFNbdGhpcy5zdGF0ZS5jdXJyZW50UG9ydF07XG4gICAgY29uc3Qgb2ZmZXIgPSBwb3J0LnRyYWRlcy5maW5kKCh0KSA9PiB0LmlkID09PSB0cmFkZUlkKTtcbiAgICBpZiAoIW9mZmVyKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUuY29tcGxldGVkVHJhZGVzVGhpc1ZveWFnZS5pbmNsdWRlcyh0cmFkZUlkKSkgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUucG9yY2VsYWluIDwgb2ZmZXIuY29zdFBvcmNlbGFpbiB8fCB0aGlzLnN0YXRlLnNpbGsgPCBvZmZlci5jb3N0U2lsaykge1xuICAgICAgdGhpcy5zaG93VG9hc3QoJ05vdCBlbm91Z2ggUG9yY2VsYWluIG9yIEZpbmUgU2lsayBmb3IgdGhpcyBkaXBsb21hdGljIGV4Y2hhbmdlLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUucG9yY2VsYWluIC09IG9mZmVyLmNvc3RQb3JjZWxhaW47XG4gICAgdGhpcy5zdGF0ZS5zaWxrIC09IG9mZmVyLmNvc3RTaWxrO1xuICAgIHRoaXMuc3RhdGUuY2FyZ29UcmlidXRlc1tvZmZlci5yZXdhcmRUeXBlXSArPSBvZmZlci5yZXdhcmRBbW91bnQ7XG4gICAgdGhpcy5zdGF0ZS5tYXJpdGltZVByZXN0aWdlID0gY2xhbXAodGhpcy5zdGF0ZS5tYXJpdGltZVByZXN0aWdlICsgb2ZmZXIucHJlc3RpZ2VCb251cywgMCwgMTAwKTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IG9mZmVyLnByZXN0aWdlQm9udXMgKiAxNTtcbiAgICB0aGlzLnN0YXRlLmNvbXBsZXRlZFRyYWRlc1RoaXNWb3lhZ2UucHVzaCh0cmFkZUlkKTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4Jywgb2ZmZXIuZmVhdHVyZWQgPyAnZ29uZycgOiAndHJhZGUnKTtcbiAgICB0aGlzLnNob3dUb2FzdChgU2VjdXJlZCAke29mZmVyLmxhYmVsfSEgKCske29mZmVyLnByZXN0aWdlQm9udXN9IE1hcml0aW1lIFByZXN0aWdlKWApO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHJlZmlsbFdhdGVyQXRQb3J0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnBoYXNlICE9PSAncG9ydCcpIHJldHVybjtcbiAgICBjb25zdCBwb3J0ID0gUE9SVFNbdGhpcy5zdGF0ZS5jdXJyZW50UG9ydF07XG4gICAgaWYgKHRoaXMuc3RhdGUud2F0ZXIgPj0gdGhpcy5zdGF0ZS5tYXhXYXRlcikge1xuICAgICAgdGhpcy5zaG93VG9hc3QoJ0ZyZXNoLXdhdGVyIGNhc2tzIGFyZSBhbHJlYWR5IGJyaW1taW5nLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0ZS5zaWx2ZXIgPCBwb3J0LndhdGVyUmVmaWxsQ29zdCkge1xuICAgICAgdGhpcy5zaG93VG9hc3QoYE5lZWQgJHtwb3J0LndhdGVyUmVmaWxsQ29zdH0gU2lsdmVyIHRvIHJlcGxlbmlzaCBmcmVzaCB3YXRlci5gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zaWx2ZXIgLT0gcG9ydC53YXRlclJlZmlsbENvc3Q7XG4gICAgdGhpcy5zdGF0ZS53YXRlciA9IGNsYW1wKHRoaXMuc3RhdGUud2F0ZXIgKyA0MCwgMCwgdGhpcy5zdGF0ZS5tYXhXYXRlcik7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndHJhZGUnKTtcbiAgICB0aGlzLnNob3dUb2FzdChgUmVwbGVuaXNoZWQgKzQwIEZyZXNoIFdhdGVyIGF0ICR7cG9ydC5uYW1lfS5gKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBsZWF2ZVBvcnRUb0NoYXJ0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnBoYXNlICE9PSAncG9ydCcpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnBoYXNlID0gJ2NoYXJ0JztcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wbGV0ZVZveWFnZUF0TmFuamluZygpOiB2b2lkIHtcbiAgICBjb25zdCBjID0gdGhpcy5zdGF0ZS5jYXJnb1RyaWJ1dGVzO1xuICAgIGNvbnN0IHByZXN0aWdlRWFybmVkID1cbiAgICAgIGMuZW52b3lzICogMTAgKyBjLmdpcmFmZmVzICogMjQgKyBjLmFyb21hdGljcyAqIDQgKyBjLmdlbXN0b25lcyAqIDc7XG4gICAgY29uc3QgZmF2b3JFYXJuZWQgPVxuICAgICAgYy5lbnZveXMgKiA2ICsgYy5naXJhZmZlcyAqIDE2ICsgYy5hcm9tYXRpY3MgKiAyICsgYy5nZW1zdG9uZXMgKiA0IC0gNDtcbiAgICBjb25zdCBzY29yZUVhcm5lZCA9XG4gICAgICAyMDAgKyBjLmVudm95cyAqIDE4MCArIGMuZ2lyYWZmZXMgKiA1MDAgKyBjLmFyb21hdGljcyAqIDgwICsgYy5nZW1zdG9uZXMgKiAxNDA7XG5cbiAgICB0aGlzLnN0YXRlLm1hcml0aW1lUHJlc3RpZ2UgPSBjbGFtcCh0aGlzLnN0YXRlLm1hcml0aW1lUHJlc3RpZ2UgKyBwcmVzdGlnZUVhcm5lZCwgMCwgMTAwKTtcbiAgICB0aGlzLnN0YXRlLmZhdm9yID0gY2xhbXAodGhpcy5zdGF0ZS5mYXZvciArIGZhdm9yRWFybmVkLCAwLCAxMDApO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gc2NvcmVFYXJuZWQ7XG5cbiAgICAvLyBBY2N1bXVsYXRlIGxpZmV0aW1lIHRvdGFsc1xuICAgIChbJ2Vudm95cycsICdnaXJhZmZlcycsICdhcm9tYXRpY3MnLCAnZ2Vtc3RvbmVzJ10gYXMgVHJpYnV0ZUlkW10pLmZvckVhY2goKGspID0+IHtcbiAgICAgIHRoaXMuc3RhdGUudG90YWxUcmlidXRlc1trXSArPSBjW2tdO1xuICAgIH0pO1xuXG4gICAgY29uc3Qgc3VtbWFyeU5vdGUgPVxuICAgICAgYy5naXJhZmZlcyA+IDBcbiAgICAgICAgPyAnVGhlIGVudGlyZSBjb3VydCBtYXJ2ZWxzIGF0IHRoZSBhdXNwaWNpb3VzIEdpcmFmZmUgKFFpbGluKSEgSW1wZXJpYWwgY2hyb25pY2xlcnMgaGFpbCB5b3VyIHZveWFnZSBhcyBhIGhlYXZlbmx5IHRyaXVtcGguJ1xuICAgICAgICA6IGMuZW52b3lzID4gMFxuICAgICAgICAgID8gJ0ZvcmVpZ24gdHJpYnV0YXJ5IGVudm95cyBib3cgYmVmb3JlIHRoZSBEcmFnb24gVGhyb25lLCBzaWxlbmNpbmcgc2tlcHRpY2FsIG1pbmlzdGVycyBmb3Igbm93LidcbiAgICAgICAgICA6IHByZXN0aWdlRWFybmVkID4gMFxuICAgICAgICAgICAgPyAnRXhvdGljIGFyb21hdGljcyBhbmQgZ2xlYW1pbmcgZ2VtcyBlbnJpY2ggdGhlIGltcGVyaWFsIHRyZWFzdXJ5LCBib2xzdGVyaW5nIG1hcml0aW1lIGFtYml0aW9ucy4nXG4gICAgICAgICAgICA6ICdUaGUgZmxlZXQgcmV0dXJuZWQgc2FmZWx5LCB0aG91Z2ggZW1wdHkgaG9sZHMgZW1ib2xkZW4gY29uc2VydmF0aXZlIGNvdXJ0IG9mZmljaWFscy4nO1xuXG4gICAgY29uc3Qgc3VtbWFyeTogVm95YWdlU3VtbWFyeURhdGEgPSB7XG4gICAgICB2b3lhZ2U6IHRoaXMuc3RhdGUudm95YWdlLFxuICAgICAgeWVhcjogdGhpcy5zdGF0ZS55ZWFyLFxuICAgICAgZW52b3lzUmV0dXJuZWQ6IGMuZW52b3lzLFxuICAgICAgZ2lyYWZmZXNSZXR1cm5lZDogYy5naXJhZmZlcyxcbiAgICAgIGFyb21hdGljc1JldHVybmVkOiBjLmFyb21hdGljcyxcbiAgICAgIGdlbXN0b25lc1JldHVybmVkOiBjLmdlbXN0b25lcyxcbiAgICAgIHByZXN0aWdlRWFybmVkLFxuICAgICAgZmF2b3JFYXJuZWQsXG4gICAgICBzY29yZUVhcm5lZCxcbiAgICAgIHN1bW1hcnlOb3RlLFxuICAgIH07XG5cbiAgICB0aGlzLnN0YXRlLmxhc3RTdW1tYXJ5ID0gc3VtbWFyeTtcbiAgICB0aGlzLnN0YXRlLmNhcmdvVHJpYnV0ZXMgPSB7IGVudm95czogMCwgZ2lyYWZmZXM6IDAsIGFyb21hdGljczogMCwgZ2Vtc3RvbmVzOiAwIH07XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZ29uZycpO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUudm95YWdlID49IHRoaXMuc3RhdGUubWF4Vm95YWdlcykge1xuICAgICAgdGhpcy5zdGF0ZS5waGFzZSA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5waGFzZSA9ICd2b3lhZ2Vfc3VtbWFyeSc7XG4gICAgfVxuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VUb05leHRWb3lhZ2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUucGhhc2UgIT09ICd2b3lhZ2Vfc3VtbWFyeScpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnZveWFnZSArPSAxO1xuICAgIGNvbnN0IGRlYmF0ZSA9IHRoaXMuZ2V0Q3VycmVudERlYmF0ZSgpO1xuICAgIHRoaXMuc3RhdGUueWVhciA9IGRlYmF0ZS55ZWFyO1xuICAgIHRoaXMuc3RhdGUubW9uc29vbiA9ICdORSc7XG4gICAgdGhpcy5zdGF0ZS52aXNpdGVkUG9ydHNUaGlzVm95YWdlID0gWyduYW5qaW5nJ107XG4gICAgdGhpcy5zdGF0ZS5jb21wbGV0ZWRUcmFkZXNUaGlzVm95YWdlID0gW107XG4gICAgLy8gU2xpZ2h0IGh1bGwgdXBrZWVwIGJldHdlZW4gdm95YWdlc1xuICAgIHRoaXMuc3RhdGUuaHVsbCA9IGNsYW1wKHRoaXMuc3RhdGUuaHVsbCArIDE1LCAwLCAxMDApO1xuICAgIHRoaXMuc3RhdGUud2F0ZXIgPSBjbGFtcChNYXRoLm1heCh0aGlzLnN0YXRlLndhdGVyLCA1MCksIDAsIHRoaXMuc3RhdGUubWF4V2F0ZXIpO1xuICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnY291cnRfZGViYXRlJztcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdnb25nJyk7XG4gICAgdGhpcy5zaG93VG9hc3QoYFZveWFnZSAke3RoaXMuc3RhdGUudm95YWdlfSAoJHt0aGlzLnN0YXRlLnllYXJ9KTogTmV3IHBvcnRzICYgY291cnQgZGViYXRlcyBhd2FpdCFgKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tDb3VydENvbGxhcHNlKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLmh1bGwgPD0gMCkge1xuICAgICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLmdhbWVvdmVyUmVhc29uID0gJ1RoZSBmbGFnc2hpcCB0cmVhc3VyZSBqdW5rIGZvdW5kZXJlZCBhdCBzZWEuIFRoZSBNaW5nIG1hcml0aW1lIGV4cGVkaXRpb25zIGhhdmUgYmVlbiBoYWx0ZWQuJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2hhemFyZCcpO1xuICAgICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuZmF2b3IgPD0gMCkge1xuICAgICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLmdhbWVvdmVyUmVhc29uID0gJ0ltcGVyaWFsIEZhdm9yIGNvbGxhcHNlZCEgU2tlcHRpY2FsIGNvdXJ0IG9mZmljaWFscyBwZXJzdWFkZWQgdGhlIHRocm9uZSB0byByZWNhbGwgdGhlIGZsZWV0IGFuZCBidXJuIHRoZSBzYWlsaW5nIGxvZ3MuJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2hhemFyZCcpO1xuICAgICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuZnJvbnRpZXJEZWZlbnNlIDw9IDApIHtcbiAgICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS5nYW1lb3ZlclJlYXNvbiA9ICdOb3J0aGVybiBGcm9udGllciBEZWZlbnNlIGNydW1ibGVkISBFbWVyZ2VuY3kgd2FyIGRlY3JlZXMgZGl2ZXJ0ZWQgYWxsIHNoaXB5YXJkIHRpbWJlciBhbmQgc2lsdmVyIG5vcnRod2FyZC4nO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnaGF6YXJkJyk7XG4gICAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZnVuY3Rpb24gdG9Qb3J0RXF1YWxzKGE6IFBvcnRJZCwgYjogUG9ydElkKTogYm9vbGVhbiB7XG4gIHJldHVybiBhID09PSBiO1xufVxuIiwgImltcG9ydCB7IFBPUlRTLCBTVVBQTFlfUFJJQ0VTLCBVUEdSQURFUyB9IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IHR5cGUgeyBGbGVldENvbnRyb2xsZXIgfSBmcm9tICcuLi9zdGF0ZSc7XG5pbXBvcnQgdHlwZSB7IEZsZWV0U3RhdGUsIFBvcnRJZCwgVXBncmFkZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgU2Nyb2xsVUkge1xuICBwcml2YXRlIHJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNvbnRyb2xsZXI6IEZsZWV0Q29udHJvbGxlcjtcbiAgcHJpdmF0ZSBvblVzZXJHZXN0dXJlOiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBuZWVkbGVFbDogSFRNTEVsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0UmVuZGVyU2lnbmF0dXJlID0gJyc7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgcm9vdDogSFRNTEVsZW1lbnQsXG4gICAgY29udHJvbGxlcjogRmxlZXRDb250cm9sbGVyLFxuICAgIG9wdHM6IHsgb25Vc2VyR2VzdHVyZTogKCkgPT4gdm9pZDsgb25Ub2dnbGVNdXRlOiAoKSA9PiB2b2lkIH1cbiAgKSB7XG4gICAgdGhpcy5yb290ID0gcm9vdDtcbiAgICB0aGlzLmNvbnRyb2xsZXIgPSBjb250cm9sbGVyO1xuICAgIHRoaXMub25Vc2VyR2VzdHVyZSA9IG9wdHMub25Vc2VyR2VzdHVyZTtcbiAgICB0aGlzLm9uVG9nZ2xlTXV0ZSA9IG9wdHMub25Ub2dnbGVNdXRlO1xuXG4gICAgdGhpcy5jb250cm9sbGVyLm9uKCdjaGFuZ2UnLCAoc3RhdGUpID0+IHRoaXMucmVuZGVyKHN0YXRlKSk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5jb250cm9sbGVyLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jTmVlZGxlKCk6IHZvaWQge1xuICAgIGNvbnN0IGVuYyA9IHRoaXMuY29udHJvbGxlci5zdGF0ZS5lbmNvdW50ZXI7XG4gICAgaWYgKHRoaXMubmVlZGxlRWwgJiYgZW5jICYmIGVuYy5raW5kID09PSAnc3F1YWxsJyAmJiAhZW5jLnJlc29sdmVkKSB7XG4gICAgICB0aGlzLm5lZWRsZUVsLnN0eWxlLmxlZnQgPSBgJHsoZW5jLm5lZWRsZVBvcyAqIDEwMCkudG9GaXhlZCgxKX0lYDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzdGF0ZTogRmxlZXRTdGF0ZSk6IHZvaWQge1xuICAgIC8vIEF2b2lkIG5lZWRsZXNzIERPTSBjaHVybiBpZiBub24tdmlzdWFsIGZpZWxkcyBvbmx5IGNoYW5nZWRcbiAgICBjb25zdCBzaWcgPSBKU09OLnN0cmluZ2lmeSh7XG4gICAgICBwaGFzZTogc3RhdGUucGhhc2UsXG4gICAgICB2b3lhZ2U6IHN0YXRlLnZveWFnZSxcbiAgICAgIHNpbHZlcjogc3RhdGUuc2lsdmVyLFxuICAgICAgZmF2b3I6IHN0YXRlLmZhdm9yLFxuICAgICAgcHJlc3RpZ2U6IHN0YXRlLm1hcml0aW1lUHJlc3RpZ2UsXG4gICAgICBmcm9udGllcjogc3RhdGUuZnJvbnRpZXJEZWZlbnNlLFxuICAgICAgcG9yY2VsYWluOiBzdGF0ZS5wb3JjZWxhaW4sXG4gICAgICBzaWxrOiBzdGF0ZS5zaWxrLFxuICAgICAgd2F0ZXI6IHN0YXRlLndhdGVyLFxuICAgICAgaHVsbDogc3RhdGUuaHVsbCxcbiAgICAgIHVwZ3JhZGVzOiBzdGF0ZS51cGdyYWRlcyxcbiAgICAgIG1vbnNvb246IHN0YXRlLm1vbnNvb24sXG4gICAgICBwb3J0OiBzdGF0ZS5jdXJyZW50UG9ydCxcbiAgICAgIHRyYWRlczogc3RhdGUuY29tcGxldGVkVHJhZGVzVGhpc1ZveWFnZSxcbiAgICAgIGNhcmdvOiBzdGF0ZS5jYXJnb1RyaWJ1dGVzLFxuICAgICAgZW5jUmVzb2x2ZWQ6IHN0YXRlLmVuY291bnRlcj8ucmVzb2x2ZWQsXG4gICAgICBlbmNLaW5kOiBzdGF0ZS5lbmNvdW50ZXI/LmtpbmQsXG4gICAgICB0b2FzdDogc3RhdGUudG9hc3QsXG4gICAgICBtdXRlZDogc3RhdGUubXV0ZWQsXG4gICAgfSk7XG4gICAgaWYgKHNpZyA9PT0gdGhpcy5sYXN0UmVuZGVyU2lnbmF0dXJlKSByZXR1cm47XG4gICAgdGhpcy5sYXN0UmVuZGVyU2lnbmF0dXJlID0gc2lnO1xuXG4gICAgdGhpcy5uZWVkbGVFbCA9IG51bGw7XG5cbiAgICBjb25zdCBodWRIdG1sID0gc3RhdGUucGhhc2UgPT09ICd0aXRsZScgPyAnJyA6IHRoaXMucmVuZGVySHVkQmFyKHN0YXRlKTtcbiAgICBjb25zdCB0b2FzdEh0bWwgPSBzdGF0ZS50b2FzdCA/IGA8ZGl2IGNsYXNzPVwidG9hc3QtYmFubmVyXCI+JHtlc2NhcGVIdG1sKHN0YXRlLnRvYXN0KX08L2Rpdj5gIDogJyc7XG4gICAgbGV0IGJvZHlIdG1sID0gJyc7XG5cbiAgICBzd2l0Y2ggKHN0YXRlLnBoYXNlKSB7XG4gICAgICBjYXNlICd0aXRsZSc6XG4gICAgICAgIGJvZHlIdG1sID0gdGhpcy5yZW5kZXJUaXRsZShzdGF0ZSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnY291cnRfZGViYXRlJzpcbiAgICAgICAgYm9keUh0bWwgPSB0aGlzLnJlbmRlckNvdXJ0RGViYXRlKHN0YXRlKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdvdXRmaXR0aW5nJzpcbiAgICAgICAgYm9keUh0bWwgPSB0aGlzLnJlbmRlck91dGZpdHRpbmcoc3RhdGUpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2NoYXJ0JzpcbiAgICAgICAgYm9keUh0bWwgPSB0aGlzLnJlbmRlckNoYXJ0RG9jayhzdGF0ZSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc2FpbGluZyc6XG4gICAgICAgIGJvZHlIdG1sID0gdGhpcy5yZW5kZXJTYWlsaW5nQmFubmVyKHN0YXRlKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdlbmNvdW50ZXInOlxuICAgICAgICBib2R5SHRtbCA9IHRoaXMucmVuZGVyRW5jb3VudGVyKHN0YXRlKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdwb3J0JzpcbiAgICAgICAgYm9keUh0bWwgPSB0aGlzLnJlbmRlclBvcnREaW9yYW1hUGFuZWwoc3RhdGUpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3ZveWFnZV9zdW1tYXJ5JzpcbiAgICAgICAgYm9keUh0bWwgPSB0aGlzLnJlbmRlclZveWFnZVN1bW1hcnkoc3RhdGUpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3ZpY3RvcnknOlxuICAgICAgICBib2R5SHRtbCA9IHRoaXMucmVuZGVyVmljdG9yeShzdGF0ZSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZ2FtZW92ZXInOlxuICAgICAgICBib2R5SHRtbCA9IHRoaXMucmVuZGVyR2FtZU92ZXIoc3RhdGUpO1xuICAgICAgICBicmVhaztcbiAgICB9XG5cbiAgICB0aGlzLnJvb3QuaW5uZXJIVE1MID0gYCR7aHVkSHRtbH0ke3RvYXN0SHRtbH0ke2JvZHlIdG1sfWA7XG4gICAgdGhpcy5iaW5kRXZlbnRzKHN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySHVkQmFyKHN0YXRlOiBGbGVldFN0YXRlKTogc3RyaW5nIHtcbiAgICBjb25zdCBtb25zb29uTGFiZWwgPVxuICAgICAgc3RhdGUubW9uc29vbiA9PT0gJ05FJyA/ICdORSBNb25zb29uIFx1MjE5OSAoV2VzdCknIDogJ1NXIE1vbnNvb24gXHUyMTk3IChFYXN0KSc7XG4gICAgY29uc3QgbW9uc29vbkNsYXNzID0gc3RhdGUubW9uc29vbiA9PT0gJ05FJyA/ICdtb25zb29uLW5lJyA6ICdtb25zb29uLXN3JztcblxuICAgIHJldHVybiBgXG4gICAgICA8aGVhZGVyIGNsYXNzPVwiaHVkLWJhclwiIHJvbGU9XCJzdGF0dXNcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1ncm91cFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaHVkLXZveWFnZS1iYWRnZVwiPlZveWFnZSAke3N0YXRlLnZveWFnZX0vJHtzdGF0ZS5tYXhWb3lhZ2VzfSBcdTAwQjcgJHtzdGF0ZS55ZWFyfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC1waWxsICR7bW9uc29vbkNsYXNzfVwiIHRpdGxlPVwiTm9ydGhlYXN0IE1vbnNvb24gYWlkcyBzYWlsaW5nIFdlc3QgdG8gQWZyaWNhOyBTb3V0aHdlc3QgTW9uc29vbiBhaWRzIHJldHVybmluZyBFYXN0IHRvIE5hbmppbmcuXCI+JHttb25zb29uTGFiZWx9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaHVkLXBpbGxcIiB0aXRsZT1cIlRyZWFzdXJ5IFNpbHZlciBmb3Igc3VwcGxpZXMgJiB1cGdyYWRlc1wiPlNpbHZlciA8c3Ryb25nPiR7c3RhdGUuc2lsdmVyfTwvc3Ryb25nPjwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImh1ZC1waWxsXCIgdGl0bGU9XCJEaXBsb21hdGljIEdpZnRzOiBQb3JjZWxhaW4gJiBGaW5lIFNpbGtcIj5Qb3JjZWxhaW4gPHN0cm9uZz4ke3N0YXRlLnBvcmNlbGFpbn08L3N0cm9uZz4gXHUwMEI3IFNpbGsgPHN0cm9uZz4ke3N0YXRlLnNpbGt9PC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaHVkLXBpbGwgJHtzdGF0ZS53YXRlciA8PSAyMCA/ICd3YXJuJyA6ICcnfVwiIHRpdGxlPVwiRnJlc2gtV2F0ZXIgU2hpcHMgc3VwcGx5XCI+V2F0ZXIgPHN0cm9uZz4ke3N0YXRlLndhdGVyfS8ke3N0YXRlLm1heFdhdGVyfTwvc3Ryb25nPjwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJodWQtZ3JvdXBcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWdhdWdlc1wiPlxuICAgICAgICAgICAgJHt0aGlzLnJlbmRlckdhdWdlKCdGYXZvcicsIHN0YXRlLmZhdm9yLCAnZmlsbC1mYXZvcicpfVxuICAgICAgICAgICAgJHt0aGlzLnJlbmRlckdhdWdlKCdQcmVzdGlnZScsIHN0YXRlLm1hcml0aW1lUHJlc3RpZ2UsICdmaWxsLXByZXN0aWdlJyl9XG4gICAgICAgICAgICAke3RoaXMucmVuZGVyR2F1Z2UoJ0Zyb250aWVyJywgc3RhdGUuZnJvbnRpZXJEZWZlbnNlLCAnZmlsbC1mcm9udGllcicpfVxuICAgICAgICAgICAgJHt0aGlzLnJlbmRlckdhdWdlKCdIdWxsJywgc3RhdGUuaHVsbCwgJ2ZpbGwtaHVsbCcpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJpY29uLWJ0blwiIGRhdGEtYWN0aW9uPVwibXV0ZVwiIGFyaWEtbGFiZWw9XCJUb2dnbGUgU291bmRcIiB0aXRsZT1cIlRvZ2dsZSBNdXNpYyAmIFNGWFwiPlxuICAgICAgICAgICAgJHtzdGF0ZS5tdXRlZCA/ICdNdXRlZCcgOiAnU291bmQnfVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvaGVhZGVyPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckdhdWdlKGxhYmVsOiBzdHJpbmcsIHZhbDogbnVtYmVyLCBmaWxsQ2xhc3M6IHN0cmluZyk6IHN0cmluZyB7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtaW5pLWdhdWdlXCIgdGl0bGU9XCIke2xhYmVsfTogJHt2YWx9LzEwMFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWluaS1nYXVnZS1sYWJlbFwiPjxzcGFuPiR7bGFiZWx9PC9zcGFuPjxzcGFuPiR7dmFsfTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1pbmktZ2F1Z2UtdHJhY2tcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWluaS1nYXVnZS1maWxsICR7ZmlsbENsYXNzfVwiIHN0eWxlPVwid2lkdGg6JHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHZhbCkpfSVcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUaXRsZShzdGF0ZTogRmxlZXRTdGF0ZSk6IHN0cmluZyB7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1zY3JlZW5cIj5cbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJzY3JvbGwtcGFuZWwgdGl0bGUtY2FyZFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2lubmFiYXItc2VhbFwiPkltcGVyaWFsIE1hcml0aW1lIFNjcm9sbCBcdTAwQjcgMTQwNVx1MjAxMzE0MzM8L3NwYW4+XG4gICAgICAgICAgPGgxPk1pbmcgVHJlYXN1cmUgRmxlZXQ8L2gxPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1zdWJ0aXRsZVwiPlNldmVuIFZveWFnZXMgQWNyb3NzIHRoZSBXZXN0ZXJuIE9jZWFuPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJ0aXRsZS1kZXNjXCI+XG4gICAgICAgICAgICBDb21tYW5kIHRoZSBOYW5qaW5nIHNoaXB5YXJkIGFzIEltcGVyaWFsIFF1YXJ0ZXJtYXN0ZXIuIEJhbGFuY2UgY291cnQgYnVkZ2V0cyBhZ2FpbnN0XG4gICAgICAgICAgICBub3J0aGVybiBmcm9udGllciBkZWZlbnNlLCB0aW1lIHRoZSBJbmRpYW4gT2NlYW4gbW9uc29vbnMsIHdlYXRoZXIgZmllcmNlIHNxdWFsbHMgYW5kXG4gICAgICAgICAgICByYWlkZXJzLCBhbmQgcmV0dXJuIHdpdGggZW52b3lzLCByYXJlIGFyb21hdGljcywgcGVhcmxzLCBhbmQgdGhlIGF1c3BpY2lvdXMgZ2lyYWZmZS5cbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLXBpbGxhcnNcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicGlsbGFyLXRhZ1wiPkNvdXJ0IERlYmF0ZXM8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInBpbGxhci10YWdcIj5Nb25zb29uIENoYXJ0aW5nPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJwaWxsYXItdGFnXCI+UG9ydCBEaXBsb21hY3k8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDsgZ2FwOjEwcHg7IGFsaWduLWl0ZW1zOmNlbnRlcjsgZmxleC13cmFwOndyYXA7IGp1c3RpZnktY29udGVudDpjZW50ZXI7XCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibWluZy1idG5cIiBkYXRhLWFjdGlvbj1cInN0YXJ0LWNhbXBhaWduXCI+QmVnaW4gRmlyc3QgVm95YWdlPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibWluZy1idG4gcGFyY2htZW50IGNvbXBhY3RcIiBkYXRhLWFjdGlvbj1cIm11dGVcIj4ke3N0YXRlLm11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbid9PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNvdXJ0RGViYXRlKHN0YXRlOiBGbGVldFN0YXRlKTogc3RyaW5nIHtcbiAgICBjb25zdCBkID0gdGhpcy5jb250cm9sbGVyLmdldEN1cnJlbnREZWJhdGUoKTtcbiAgICBjb25zdCBjYW5TaWxrID0gc3RhdGUuc2lsayA+PSBkLnNpbGtCcmliZUNvc3Q7XG4gICAgY29uc3QgY2FuRmF2b3IgPSBzdGF0ZS5mYXZvciA+PSBkLmZhdm9ySW52b2tlQ29zdCArIDU7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPG1haW4gY2xhc3M9XCJzdGFnZS1jZW50ZXJcIj5cbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJzY3JvbGwtcGFuZWwgcGFuZWwtd2lkZVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2lubmFiYXItc2VhbFwiPk5hbmppbmcgSW1wZXJpYWwgQXVkaWVuY2UgXHUwMEI3IFZveWFnZSAke2Qudm95YWdlfSAoJHtkLnllYXJ9KTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGgyIHN0eWxlPVwibWFyZ2luLXRvcDo0cHg7XCI+Q291cnQgQnVkZ2V0IERlYmF0ZTwvaDI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmlidXRlLXN0cmlwXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJpYnV0ZS1waWxsXCI+U2NvcmU6ICR7c3RhdGUuc2NvcmV9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGViYXRlLWxheW91dFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvcnRyYWl0LWZyYW1lXCI+XG4gICAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvY291cnRfbWluaXN0ZXIucG5nXCIgYWx0PVwiTWluZyBDb3VydCBNaW5pc3RlclwiIC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzcGVlY2gtYm94XCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+JHtlc2NhcGVIdG1sKGQubWluaXN0ZXJUaXRsZSl9Ojwvc3Ryb25nPjxiciAvPlxuICAgICAgICAgICAgICAke2VzY2FwZUh0bWwoZC5xdW90ZSl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtZ3JpZFwiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNob2ljZS1jYXJkXCIgZGF0YS1kZWJhdGU9XCJzaWxrXCIgJHtjYW5TaWxrID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLXRpdGxlXCI+QXBwZWFzZSB3aXRoIEZpbmUgU2lsazwvZGl2PlxuICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiY2hvaWNlLWRlc2NcIj5EaXNjcmVldGx5IGdpZnQgZW1icm9pZGVyZWQgc2lsayBib2x0cyB0byBrZXkgbWluaXN0cnkgb2ZmaWNpYWxzIHRvIHNlY3VyZSBmdWxsIGZ1bmRpbmcuPC9wPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1lZmZlY3RcIj5Db3N0OiAke2Quc2lsa0JyaWJlQ29zdH0gU2lsayBcdTAwQjcgR2FpbjogKyR7ZC5iYXNlU2lsdmVyR3JhbnR9IFNpbHZlciwgKzYgRmF2b3I8L2Rpdj5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuXG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hvaWNlLWNhcmRcIiBkYXRhLWRlYmF0ZT1cImZhdm9yXCIgJHtjYW5GYXZvciA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS10aXRsZVwiPkludm9rZSBJbXBlcmlhbCBGYXZvcjwvZGl2PlxuICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiY2hvaWNlLWRlc2NcIj5DYWxsIHVwb24gdGhlIERyYWdvbiBUaHJvbmVcdTIwMTlzIGRpcmVjdCBtYW5kYXRlIHRvIHB1c2ggYW4gZXhwYW5kZWQgZmxlZXQgYnVkZ2V0IHRocm91Z2guPC9wPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1lZmZlY3RcIj5Db3N0OiAtJHtkLmZhdm9ySW52b2tlQ29zdH0gRmF2b3IsIC04IEZyb250aWVyIFx1MDBCNyBHYWluOiArJHtkLmJhc2VTaWx2ZXJHcmFudCArIDQwfSBTaWx2ZXIsICs2IFByZXN0aWdlPC9kaXY+XG4gICAgICAgICAgICA8L2J1dHRvbj5cblxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNob2ljZS1jYXJkXCIgZGF0YS1kZWJhdGU9XCJjb25jZWRlXCI+XG4gICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS10aXRsZVwiPkNvbmNlZGUgRnJvbnRpZXIgRnVuZHM8L2Rpdj5cbiAgICAgICAgICAgICAgICA8cCBjbGFzcz1cImNob2ljZS1kZXNjXCI+WWllbGQgcGFydCBvZiB5b3VyIHN0aXBlbmQgdG8gbm9ydGhlcm4gZnJvbnRpZXIgZ2Fycmlzb25zIHRvIHByZXNlcnZlIGNvdXJ0IHN0YWJpbGl0eS48L3A+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLWVmZmVjdFwiPkdhaW46ICske01hdGgubWF4KDgwLCBkLmJhc2VTaWx2ZXJHcmFudCAtIGQuZnJvbnRpZXJDb25jZWRlU2lsdmVyTG9zcyl9IFNpbHZlciwgKzE0IEZyb250aWVyLCArNCBGYXZvcjwvZGl2PlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIDwvbWFpbj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJPdXRmaXR0aW5nKHN0YXRlOiBGbGVldFN0YXRlKTogc3RyaW5nIHtcbiAgICBjb25zdCB1cGdyYWRlS2V5czogVXBncmFkZUlkW10gPSBbJ2NvbXBhc3MnLCAnc3RhcmJvYXJkJywgJ2J1bGtoZWFkcyddO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxtYWluIGNsYXNzPVwic3RhZ2UtY2VudGVyXCI+XG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwic2Nyb2xsLXBhbmVsIHBhbmVsLXdpZGVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFuZWwtaGVhZGVyXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNpbm5hYmFyLXNlYWxcIj5Mb25namlhbmcgSW1wZXJpYWwgU2hpcHlhcmQ8L3NwYW4+XG4gICAgICAgICAgICAgIDxoMiBzdHlsZT1cIm1hcmdpbi10b3A6NHB4O1wiPk91dGZpdCB0aGUgVHJlYXN1cmUgRmxlZXQ8L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJpYnV0ZS1zdHJpcFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyaWJ1dGUtcGlsbFwiPlRyZWFzdXJ5OiAke3N0YXRlLnNpbHZlcn0gU2lsdmVyPC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyaWJ1dGUtcGlsbFwiPlBvcnRzIFVubG9ja2VkOiAke3RoaXMuZ2V0VW5sb2NrZWRQb3J0TmFtZXMoc3RhdGUpfTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm91dGZpdC1ncmlkXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwib3V0Zml0LXNlY3Rpb25cIj5cbiAgICAgICAgICAgICAgPGgzPkRpcGxvbWF0aWMgQ2FyZ28gJiBGbGVldCBTdXBwbGllczwvaDM+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdXBwbHktcm93XCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1cHBseS1pbmZvXCI+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN1cHBseS1uYW1lXCI+Qmx1ZS1hbmQtV2hpdGUgUG9yY2VsYWluICgke3N0YXRlLnBvcmNlbGFpbn0pPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdXBwbHktaGludFwiPlByaXplZCBkaXBsb21hdGljIGdpZnQgZm9yIGFyb21hdGljcyAmIGdlbXM8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1pbmctYnRuIHBhcmNobWVudCBjb21wYWN0XCIgZGF0YS1idXk9XCJwb3JjZWxhaW5cIiAke3N0YXRlLnNpbHZlciA8IFNVUFBMWV9QUklDRVMucG9yY2VsYWluID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgICAgICsxICgke1NVUFBMWV9QUklDRVMucG9yY2VsYWlufSBBZylcbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1cHBseS1yb3dcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VwcGx5LWluZm9cIj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3VwcGx5LW5hbWVcIj5JbXBlcmlhbCBGaW5lIFNpbGsgKCR7c3RhdGUuc2lsa30pPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdXBwbHktaGludFwiPlNlY3VyZXMgZW52b3lzLCBnaXJhZmZlcyAmIGNvdXJ0IGFwcGVhc2VtZW50PC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtaW5nLWJ0biBwYXJjaG1lbnQgY29tcGFjdFwiIGRhdGEtYnV5PVwic2lsa1wiICR7c3RhdGUuc2lsdmVyIDwgU1VQUExZX1BSSUNFUy5zaWxrID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgICAgICsxICgke1NVUFBMWV9QUklDRVMuc2lsa30gQWcpXG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdXBwbHktcm93XCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1cHBseS1pbmZvXCI+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN1cHBseS1uYW1lXCI+RnJlc2gtV2F0ZXIgU2hpcHMgKCR7c3RhdGUud2F0ZXJ9LyR7c3RhdGUubWF4V2F0ZXJ9KTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3VwcGx5LWhpbnRcIj5Fc3NlbnRpYWwgdG8gY3Jvc3Mgb3BlbiBJbmRpYW4gT2NlYW4gbGVnczwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibWluZy1idG4gc2Vjb25kYXJ5IGNvbXBhY3RcIiBkYXRhLWJ1eT1cIndhdGVyXCIgJHtzdGF0ZS5zaWx2ZXIgPCBTVVBQTFlfUFJJQ0VTLndhdGVyIHx8IHN0YXRlLndhdGVyID49IHN0YXRlLm1heFdhdGVyID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgICAgICsyNSAoJHtTVVBQTFlfUFJJQ0VTLndhdGVyfSBBZylcbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1cHBseS1yb3dcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VwcGx5LWluZm9cIj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3VwcGx5LW5hbWVcIj5DYXVsayAmIFJlcGFpciBIdWxsICgke3N0YXRlLmh1bGx9LzEwMCk8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN1cHBseS1oaW50XCI+UmVzdG9yZSB0ZWFrIHBsYW5raW5nIGFuZCBiYW1ib28tYmF0dGVuIG1hc3RzPC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtaW5nLWJ0biBjb2JhbHQgY29tcGFjdFwiIGRhdGEtYnV5PVwiaHVsbFwiICR7c3RhdGUuc2lsdmVyIDwgU1VQUExZX1BSSUNFUy5odWxsUmVwYWlyIHx8IHN0YXRlLmh1bGwgPj0gMTAwID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgICAgICsyNSAoJHtTVVBQTFlfUFJJQ0VTLmh1bGxSZXBhaXJ9IEFnKVxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwib3V0Zml0LXNlY3Rpb25cIj5cbiAgICAgICAgICAgICAgPGgzPk1pbmcgTmF2aWdhdGlvbiAmIFNoaXAgRW5naW5lZXJpbmc8L2gzPlxuICAgICAgICAgICAgICAke3VwZ3JhZGVLZXlzXG4gICAgICAgICAgICAgICAgLm1hcCgodWlkKSA9PiB7XG4gICAgICAgICAgICAgICAgICBjb25zdCBjZmcgPSBVUEdSQURFU1t1aWRdO1xuICAgICAgICAgICAgICAgICAgY29uc3Qgb3duZWQgPSBzdGF0ZS51cGdyYWRlc1t1aWRdO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1cHBseS1yb3dcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VwcGx5LWluZm9cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3VwcGx5LW5hbWVcIj4ke2NmZy5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic3VwcGx5LWhpbnRcIj4ke2NmZy5zaG9ydEJlbmVmaXR9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgICAgICAgICAgICBvd25lZFxuICAgICAgICAgICAgICAgICAgICAgICAgICA/IGA8c3BhbiBjbGFzcz1cInVwZ3JhZGUtYmFkZ2VcIj5FcXVpcHBlZDwvc3Bhbj5gXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDogYDxidXR0b24gY2xhc3M9XCJtaW5nLWJ0biBjb21wYWN0XCIgZGF0YS11cGdyYWRlPVwiJHt1aWR9XCIgJHtzdGF0ZS5zaWx2ZXIgPCBjZmcuY29zdCA/ICdkaXNhYmxlZCcgOiAnJ30+JHtjZmcuY29zdH0gQWc8L2J1dHRvbj5gXG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIGA7XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1mb290ZXJcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicGFuZWwtbGVhZFwiPlRpcDogUGFjayBhdCBsZWFzdCA1MCsgRnJlc2ggV2F0ZXIgYW5kIG1peGVkIFBvcmNlbGFpbiAmIFNpbGsgYmVmb3JlIHNhaWxpbmcgd2VzdHdhcmQuPC9zcGFuPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1pbmctYnRuXCIgZGF0YS1hY3Rpb249XCJkZXBhcnRcIj5TZXQgU2FpbCB0byBNYXJpdGltZSBDaGFydCBcdTIxOTI8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgPC9tYWluPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNoYXJ0RG9jayhzdGF0ZTogRmxlZXRTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgY3VycmVudCA9IFBPUlRTW3N0YXRlLmN1cnJlbnRQb3J0XTtcbiAgICBjb25zdCByZWFjaGFibGUgPSB0aGlzLmNvbnRyb2xsZXIuZ2V0UmVhY2hhYmxlUG9ydHMoKTtcbiAgICBjb25zdCBjYXJnb0NvdW50ID1cbiAgICAgIHN0YXRlLmNhcmdvVHJpYnV0ZXMuZW52b3lzICtcbiAgICAgIHN0YXRlLmNhcmdvVHJpYnV0ZXMuZ2lyYWZmZXMgK1xuICAgICAgc3RhdGUuY2FyZ29UcmlidXRlcy5hcm9tYXRpY3MgK1xuICAgICAgc3RhdGUuY2FyZ29UcmlidXRlcy5nZW1zdG9uZXM7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBzdHlsZT1cImZsZXg6MTsgcG9pbnRlci1ldmVudHM6bm9uZTtcIj48L2Rpdj5cbiAgICAgIDxmb290ZXIgY2xhc3M9XCJzY3JvbGwtcGFuZWwgY2hhcnQtZG9ja1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9jay1zdGF0dXNcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZG9jay10aXRsZVwiPkFuY2hvcmVkOiAke2N1cnJlbnQubmFtZX0gKCR7Y3VycmVudC5yZWdpb259KTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkb2NrLXN1YlwiPlxuICAgICAgICAgICAgVHJpYnV0ZSBIb2xkOiAke2NhcmdvQ291bnR9IGl0ZW1zIFx1MDBCNyBUYXAgYSBwb3J0IHBpbiBvbiB0aGUgY2hhcnQgb3IgY2hvb3NlIGJlbG93LlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwicm91dGUtYnV0dG9uc1wiPlxuICAgICAgICAgICR7cmVhY2hhYmxlXG4gICAgICAgICAgICAubWFwKChwaWQpID0+IHtcbiAgICAgICAgICAgICAgY29uc3QgcCA9IFBPUlRTW3BpZF07XG4gICAgICAgICAgICAgIGNvbnN0IGxlZyA9IHRoaXMuY29udHJvbGxlci5jb21wdXRlTGVnU3RhdHMoc3RhdGUuY3VycmVudFBvcnQsIHBpZCk7XG4gICAgICAgICAgICAgIGNvbnN0IGlzSG9tZSA9IHBpZCA9PT0gJ25hbmppbmcnO1xuICAgICAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJyb3V0ZS1jaGlwICR7aXNIb21lID8gJ3JldHVybi1ob21lJyA6ICcnfVwiIGRhdGEtc2FpbD1cIiR7cGlkfVwiPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJyb3V0ZS1jaGlwLW5hbWVcIj4ke2lzSG9tZSA/ICdSZXR1cm4gdG8gJyA6ICdTYWlsIHRvICd9JHtwLm5hbWV9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJyb3V0ZS1jaGlwLW1ldGEgJHtsZWcuZmF2b3JhYmxlV2luZCA/ICcnIDogJ2hlYWR3aW5kJ31cIj5cbiAgICAgICAgICAgICAgICAgICAgJHtsZWcuZmF2b3JhYmxlV2luZCA/ICdXaXRoIE1vbnNvb24nIDogJ0hlYWR3aW5kISd9IFx1MDBCNyAtJHtsZWcud2F0ZXJDb3N0fSBXYXRlclxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICBgO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibWluZy1idG4gcGFyY2htZW50IGNvbXBhY3RcIiBkYXRhLWFjdGlvbj1cIndhaXQtbW9uc29vblwiIHRpdGxlPVwiV2FpdCBmb3IgdGhlIG1vbnNvb24gd2luZCB0byByZXZlcnNlICgtNSBXYXRlciwgLTIgRnJvbnRpZXIpXCI+XG4gICAgICAgICAgICBTaGlmdCBNb25zb29uXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9mb290ZXI+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU2FpbGluZ0Jhbm5lcihzdGF0ZTogRmxlZXRTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgZGVzdCA9IHN0YXRlLnNhaWxpbmcgPyBQT1JUU1tzdGF0ZS5zYWlsaW5nLnRvUG9ydF0ubmFtZSA6ICdQb3J0JztcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBzdHlsZT1cImZsZXg6MTsgcG9pbnRlci1ldmVudHM6bm9uZTtcIj48L2Rpdj5cbiAgICAgIDxmb290ZXIgY2xhc3M9XCJzY3JvbGwtcGFuZWwgY2hhcnQtZG9ja1wiIHN0eWxlPVwianVzdGlmeS1jb250ZW50OmNlbnRlcjtcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRvY2stdGl0bGVcIj5TYWlsaW5nIHRvd2FyZCAke2Rlc3R9XHUyMDI2ICR7c3RhdGUuc2FpbGluZz8uZmF2b3JhYmxlV2luZCA/ICdSaWJiZWQgc2FpbHMgY2F0Y2ggdGhlIG1vbnNvb24gd2luZCEnIDogJ1RhY2tpbmcgaGFyZCBhZ2FpbnN0IGhlYWR3aW5kcyEnfTwvZGl2PlxuICAgICAgPC9mb290ZXI+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5jb3VudGVyKHN0YXRlOiBGbGVldFN0YXRlKTogc3RyaW5nIHtcbiAgICBjb25zdCBlbmMgPSBzdGF0ZS5lbmNvdW50ZXI7XG4gICAgaWYgKCFlbmMpIHJldHVybiAnJztcblxuICAgIGlmIChlbmMucmVzb2x2ZWQpIHtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxtYWluIGNsYXNzPVwic3RhZ2UtY2VudGVyXCI+XG4gICAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJzY3JvbGwtcGFuZWwgcGFuZWwtbWVkaXVtXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFuZWwtaGVhZGVyXCI+XG4gICAgICAgICAgICAgIDxoMj4ke2VzY2FwZUh0bWwoZW5jLnRpdGxlKX0gXHUyMDE0IE91dGNvbWU8L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzcz1cInBhbmVsLWxlYWRcIiBzdHlsZT1cImZvbnQtc2l6ZToxNXB4OyBjb2xvcjp2YXIoLS1pbmspO1wiPiR7ZXNjYXBlSHRtbChlbmMub3V0Y29tZVRleHQgPz8gJycpfTwvcD5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1mb290ZXJcIiBzdHlsZT1cImp1c3RpZnktY29udGVudDpmbGV4LWVuZDtcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1pbmctYnRuXCIgZGF0YS1hY3Rpb249XCJjb250aW51ZS1zYWlsXCI+UmVzdW1lIFZveWFnZSBcdTIxOTI8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvc2VjdGlvbj5cbiAgICAgICAgPC9tYWluPlxuICAgICAgYDtcbiAgICB9XG5cbiAgICBpZiAoZW5jLmtpbmQgPT09ICdzcXVhbGwnKSB7XG4gICAgICBjb25zdCBsZWZ0UGN0ID0gKGVuYy5zd2VldE1pbiAqIDEwMCkudG9GaXhlZCgxKTtcbiAgICAgIGNvbnN0IHdpZHRoUGN0ID0gKChlbmMuc3dlZXRNYXggLSBlbmMuc3dlZXRNaW4pICogMTAwKS50b0ZpeGVkKDEpO1xuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPG1haW4gY2xhc3M9XCJzdGFnZS1jZW50ZXJcIj5cbiAgICAgICAgICA8c2VjdGlvbiBjbGFzcz1cInNjcm9sbC1wYW5lbCBwYW5lbC1tZWRpdW1cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1oZWFkZXJcIj5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNpbm5hYmFyLXNlYWxcIj5BdC1TZWEgSGF6YXJkPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxoMiBzdHlsZT1cIm1hcmdpbi10b3A6NHB4O1wiPiR7ZXNjYXBlSHRtbChlbmMudGl0bGUpfTwvaDI+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzcz1cInBhbmVsLWxlYWRcIj4ke2VzY2FwZUh0bWwoZW5jLmRlc2NyaXB0aW9uKX08L3A+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3F1YWxsLW1ldGVyLXdyYXBcIj5cbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDsganVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47IGZvbnQtc2l6ZToxM3B4OyBmb250LXdlaWdodDo3MDA7XCI+XG4gICAgICAgICAgICAgICAgPHNwYW4+SGVsbSBUcmltIFRpbWluZzwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3Bhbj4ke3N0YXRlLnVwZ3JhZGVzLnN0YXJib2FyZCA/ICdTdGFyLUFsdGl0dWRlIEJvYXJkOiBXaWRlIFNhZmUgWm9uZScgOiAnSGl0IHRoZSBDZWxhZG9uIFpvbmUhJ308L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3F1YWxsLXRyYWNrXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNxdWFsbC1zd2VldHNwb3RcIiBzdHlsZT1cImxlZnQ6JHtsZWZ0UGN0fSU7IHdpZHRoOiR7d2lkdGhQY3R9JTtcIj48L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3F1YWxsLW5lZWRsZVwiIGlkPVwic3F1YWxsLW5lZWRsZVwiIHN0eWxlPVwibGVmdDokeyhlbmMubmVlZGxlUG9zICogMTAwKS50b0ZpeGVkKDEpfSU7XCI+PC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFuZWwtZm9vdGVyXCI+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtaW5nLWJ0blwiIGRhdGEtc3F1YWxsPVwidHJpbVwiPlRyaW0gU2FpbHMgTm93ISAoU3BhY2UpPC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtaW5nLWJ0biBjb2JhbHQgY29tcGFjdFwiIGRhdGEtc3F1YWxsPVwiYnVsa2hlYWRzXCI+XG4gICAgICAgICAgICAgICAgU2VhbCBCdWxraGVhZHMgKCR7c3RhdGUudXBncmFkZXMuYnVsa2hlYWRzID8gJy01IEh1bGwnIDogJy0xMCBIdWxsJ30sIC00IFdhdGVyKVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvc2VjdGlvbj5cbiAgICAgICAgPC9tYWluPlxuICAgICAgYDtcbiAgICB9XG5cbiAgICAvLyBDb2FzdGFsIFJhaWRlcnMgZW5jb3VudGVyXG4gICAgcmV0dXJuIGBcbiAgICAgIDxtYWluIGNsYXNzPVwic3RhZ2UtY2VudGVyXCI+XG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwic2Nyb2xsLXBhbmVsIHBhbmVsLXdpZGVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFuZWwtaGVhZGVyXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNpbm5hYmFyLXNlYWxcIj5TdHJhaXQgQW1idXNoPC9zcGFuPlxuICAgICAgICAgICAgICA8aDIgc3R5bGU9XCJtYXJnaW4tdG9wOjRweDtcIj4ke2VzY2FwZUh0bWwoZW5jLnRpdGxlKX08L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRlYmF0ZS1sYXlvdXRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb3J0cmFpdC1mcmFtZVwiPlxuICAgICAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL3JhaWRlcl9qdW5rLnBuZ1wiIGFsdD1cIkhvc3RpbGUgQ29hc3RhbCBSYWlkZXIgSnVua1wiIC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwicGFuZWwtbGVhZFwiIHN0eWxlPVwiZm9udC1zaXplOjE1cHg7XCI+JHtlc2NhcGVIdG1sKGVuYy5kZXNjcmlwdGlvbil9PC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtZ3JpZFwiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNob2ljZS1jYXJkXCIgZGF0YS1yYWlkZXI9XCJldmFkZVwiPlxuICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtdGl0bGVcIj5FdmFkZSB2aWEgTmF2aWdhdGlvbjwvZGl2PlxuICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiY2hvaWNlLWRlc2NcIj5UaHJlYWQgdGhlIG91dGVyIHNob2FscyB0byBzaGFrZSBvZmYgdGhlIGxpZ2h0ZXIgcmFpZGVyIGNyYWZ0LjwvcD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtZWZmZWN0XCI+JHtzdGF0ZS51cGdyYWRlcy5jb21wYXNzIHx8IHN0YXRlLnVwZ3JhZGVzLnN0YXJib2FyZCA/ICdHdWFyYW50ZWVkIENsZWFuIEVzY2FwZSAoKzUgUHJlc3RpZ2UpJyA6ICdSaXNreSB3aXRob3V0IENvbXBhc3MgKC0xNiBIdWxsKSd9PC9kaXY+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjaG9pY2UtY2FyZFwiIGRhdGEtcmFpZGVyPVwiZGV0ZXJcIj5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2hvaWNlLXRpdGxlXCI+RGV0ZXIgd2l0aCBGbGVldCBQcmVzdGlnZTwvZGl2PlxuICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiY2hvaWNlLWRlc2NcIj5Tb3VuZCB0aGUgd2FyIGdvbmdzIGFuZCB1bmZ1cmwgaW1wZXJpYWwgZHJhZ29uIGJhbm5lcnMuPC9wPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1lZmZlY3RcIj4ke3N0YXRlLm1hcml0aW1lUHJlc3RpZ2UgPj0gMzUgPyAnUHJlc3RpZ2UgXHUyMjY1IDM1OiBSYWlkZXJzIEZsZWUhICgrNiBQcmVzdGlnZSknIDogJ05lZWQgMzUgUHJlc3RpZ2UgKE90aGVyd2lzZSAtMjAgSHVsbCknfTwvZGl2PlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hvaWNlLWNhcmRcIiBkYXRhLXJhaWRlcj1cInBhcmxleVwiPlxuICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtdGl0bGVcIj5CcmliZSBTYWZlIFBhc3NhZ2U8L2Rpdj5cbiAgICAgICAgICAgICAgICA8cCBjbGFzcz1cImNob2ljZS1kZXNjXCI+VG9zcyBzaWxrIG9yIHNpbHZlciB0byBjbGVhciB0aGUgc3RyYWl0IHdpdGhvdXQgcmlza2luZyB0aGUgaHVsbHMuPC9wPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1lZmZlY3RcIj4ke3N0YXRlLnNpbGsgPj0gMSA/ICdDb3N0OiAxIEZpbmUgU2lsayBcdTAwQjcgWmVybyBIdWxsIERhbWFnZScgOiAnQ29zdDogdXAgdG8gNDAgU2lsdmVyIFx1MDBCNyBaZXJvIEh1bGwgRGFtYWdlJ308L2Rpdj5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L3NlY3Rpb24+XG4gICAgICA8L21haW4+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUG9ydERpb3JhbWFQYW5lbChzdGF0ZTogRmxlZXRTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgcG9ydCA9IFBPUlRTW3N0YXRlLmN1cnJlbnRQb3J0XTtcbiAgICByZXR1cm4gYFxuICAgICAgPG1haW4gY2xhc3M9XCJzdGFnZS1jZW50ZXJcIj5cbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJzY3JvbGwtcGFuZWwgcGFuZWwtd2lkZVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2lubmFiYXItc2VhbFwiPiR7ZXNjYXBlSHRtbChwb3J0LnJlZ2lvbil9PC9zcGFuPlxuICAgICAgICAgICAgICA8aDIgc3R5bGU9XCJtYXJnaW4tdG9wOjRweDtcIj4ke2VzY2FwZUh0bWwocG9ydC5uYW1lKX0gXHUyMDE0ICR7ZXNjYXBlSHRtbChwb3J0LnRpdGxlKX08L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJpYnV0ZS1zdHJpcFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyaWJ1dGUtcGlsbFwiPkVudm95czogJHtzdGF0ZS5jYXJnb1RyaWJ1dGVzLmVudm95c308L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJpYnV0ZS1waWxsXCI+R2lyYWZmZXM6ICR7c3RhdGUuY2FyZ29UcmlidXRlcy5naXJhZmZlc308L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJpYnV0ZS1waWxsXCI+QXJvbWF0aWNzOiAke3N0YXRlLmNhcmdvVHJpYnV0ZXMuYXJvbWF0aWNzfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0cmlidXRlLXBpbGxcIj5HZW1zOiAke3N0YXRlLmNhcmdvVHJpYnV0ZXMuZ2Vtc3RvbmVzfTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPHAgY2xhc3M9XCJwYW5lbC1sZWFkXCI+PHN0cm9uZz4ke2VzY2FwZUh0bWwocG9ydC5ydWxlck5hbWUpfTo8L3N0cm9uZz4gXHUyMDFDJHtlc2NhcGVIdG1sKHBvcnQuZ3JlZXRpbmcpfVx1MjAxRDwvcD5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmFkZS1ncmlkXCI+XG4gICAgICAgICAgICAke3BvcnQudHJhZGVzXG4gICAgICAgICAgICAgIC5tYXAoKHQpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCBkb25lID0gc3RhdGUuY29tcGxldGVkVHJhZGVzVGhpc1ZveWFnZS5pbmNsdWRlcyh0LmlkKTtcbiAgICAgICAgICAgICAgICBjb25zdCBjYW5BZmZvcmQgPVxuICAgICAgICAgICAgICAgICAgc3RhdGUucG9yY2VsYWluID49IHQuY29zdFBvcmNlbGFpbiAmJiBzdGF0ZS5zaWxrID49IHQuY29zdFNpbGs7XG4gICAgICAgICAgICAgICAgY29uc3QgY29zdFBhcnRzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgICAgICAgICAgIGlmICh0LmNvc3RQb3JjZWxhaW4gPiAwKSBjb3N0UGFydHMucHVzaChgJHt0LmNvc3RQb3JjZWxhaW59IFBvcmNlbGFpbmApO1xuICAgICAgICAgICAgICAgIGlmICh0LmNvc3RTaWxrID4gMCkgY29zdFBhcnRzLnB1c2goYCR7dC5jb3N0U2lsa30gU2lsa2ApO1xuXG4gICAgICAgICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmFkZS1jYXJkICR7dC5mZWF0dXJlZCA/ICdmZWF0dXJlZCcgOiAnJ31cIj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRyYWRlLXRvcFwiPlxuICAgICAgICAgICAgICAgICAgICAgICR7dC5zcHJpdGVQYXRoID8gYDxpbWcgY2xhc3M9XCJ0cmFkZS10aHVtYlwiIHNyYz1cIiR7dC5zcHJpdGVQYXRofVwiIGFsdD1cIiR7ZXNjYXBlSHRtbCh0LmxhYmVsKX1cIiAvPmAgOiAnJ31cbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS10aXRsZVwiPiR7ZXNjYXBlSHRtbCh0LmxhYmVsKX08L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdXBwbHktaGludFwiPiske3QucmV3YXJkQW1vdW50fSAke3QucmV3YXJkVHlwZX0gXHUwMEI3ICske3QucHJlc3RpZ2VCb251c30gUHJlc3RpZ2U8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiY2hvaWNlLWRlc2NcIj4ke2VzY2FwZUh0bWwodC5kZXNjcmlwdGlvbil9PC9wPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibWluZy1idG4gJHt0LmZlYXR1cmVkID8gJycgOiAnc2Vjb25kYXJ5J30gY29tcGFjdFwiIGRhdGEtdHJhZGU9XCIke3QuaWR9XCIgJHtkb25lIHx8ICFjYW5BZmZvcmQgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgICAgICAgICAgICR7ZG9uZSA/ICdTZWN1cmVkIEFib2FyZCcgOiBgRXhjaGFuZ2UgKCR7Y29zdFBhcnRzLmpvaW4oJyArICcpfSlgfVxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIGA7XG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1mb290ZXJcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtaW5nLWJ0biBjb2JhbHQgY29tcGFjdFwiIGRhdGEtYWN0aW9uPVwicmVmaWxsLXdhdGVyXCIgJHtzdGF0ZS5zaWx2ZXIgPCBwb3J0LndhdGVyUmVmaWxsQ29zdCB8fCBzdGF0ZS53YXRlciA+PSBzdGF0ZS5tYXhXYXRlciA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgIFJlZmlsbCArNDAgRnJlc2ggV2F0ZXIgKCR7cG9ydC53YXRlclJlZmlsbENvc3R9IEFnKVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibWluZy1idG5cIiBkYXRhLWFjdGlvbj1cImxlYXZlLXBvcnRcIj5SZXR1cm4gdG8gTWFyaXRpbWUgQ2hhcnQgXHUyMTkyPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIDwvbWFpbj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJWb3lhZ2VTdW1tYXJ5KHN0YXRlOiBGbGVldFN0YXRlKTogc3RyaW5nIHtcbiAgICBjb25zdCBzID0gc3RhdGUubGFzdFN1bW1hcnk7XG4gICAgaWYgKCFzKSByZXR1cm4gJyc7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxtYWluIGNsYXNzPVwic3RhZ2UtY2VudGVyXCI+XG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwic2Nyb2xsLXBhbmVsIHBhbmVsLW1lZGl1bVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2lubmFiYXItc2VhbFwiPlJldHVybiB0byBOYW5qaW5nPC9zcGFuPlxuICAgICAgICAgICAgICA8aDIgc3R5bGU9XCJtYXJnaW4tdG9wOjRweDtcIj5Wb3lhZ2UgJHtzLnZveWFnZX0gKCR7cy55ZWFyfSkgQ29tcGxldGUhPC9oMj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0cmlidXRlLXBpbGxcIj4rJHtzLnNjb3JlRWFybmVkfSBTY29yZTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBjbGFzcz1cInBhbmVsLWxlYWRcIiBzdHlsZT1cImZvbnQtc2l6ZToxNXB4OyBjb2xvcjp2YXIoLS1pbmspO1wiPiR7ZXNjYXBlSHRtbChzLnN1bW1hcnlOb3RlKX08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRyaWJ1dGUtc3RyaXBcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJpYnV0ZS1waWxsXCI+RW52b3lzOiAke3MuZW52b3lzUmV0dXJuZWR9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0cmlidXRlLXBpbGxcIj5HaXJhZmZlczogJHtzLmdpcmFmZmVzUmV0dXJuZWR9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0cmlidXRlLXBpbGxcIj5Bcm9tYXRpY3M6ICR7cy5hcm9tYXRpY3NSZXR1cm5lZH08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyaWJ1dGUtcGlsbFwiPkdlbXMgJiBQZWFybHM6ICR7cy5nZW1zdG9uZXNSZXR1cm5lZH08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLWxlYWRcIj5cbiAgICAgICAgICAgIENvdXJ0IEltcGFjdDogPHN0cm9uZz4rJHtzLnByZXN0aWdlRWFybmVkfSBNYXJpdGltZSBQcmVzdGlnZTwvc3Ryb25nPiBcdTAwQjdcbiAgICAgICAgICAgIDxzdHJvbmc+JHtzLmZhdm9yRWFybmVkID49IDAgPyAnKycgOiAnJ30ke3MuZmF2b3JFYXJuZWR9IEltcGVyaWFsIEZhdm9yPC9zdHJvbmc+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLWZvb3RlclwiIHN0eWxlPVwianVzdGlmeS1jb250ZW50OmZsZXgtZW5kO1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1pbmctYnRuXCIgZGF0YS1hY3Rpb249XCJuZXh0LXZveWFnZVwiPlByZXBhcmUgVm95YWdlICR7cy52b3lhZ2UgKyAxfSBcdTIxOTI8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgPC9tYWluPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclZpY3Rvcnkoc3RhdGU6IEZsZWV0U3RhdGUpOiBzdHJpbmcge1xuICAgIHJldHVybiBgXG4gICAgICA8bWFpbiBjbGFzcz1cInN0YWdlLWNlbnRlclwiPlxuICAgICAgICA8c2VjdGlvbiBjbGFzcz1cInNjcm9sbC1wYW5lbCBwYW5lbC1tZWRpdW1cIiBzdHlsZT1cInRleHQtYWxpZ246Y2VudGVyOyBhbGlnbi1pdGVtczpjZW50ZXI7XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjaW5uYWJhci1zZWFsXCI+RHluYXN0aWMgVHJpdW1waCBcdTAwQjcgMTQwNVx1MjAxMzE0MzM8L3NwYW4+XG4gICAgICAgICAgPGgyPlNldmVuIEdyYW5kIFZveWFnZXMgQ29tcGxldGVkITwvaDI+XG4gICAgICAgICAgPHAgY2xhc3M9XCJwYW5lbC1sZWFkXCIgc3R5bGU9XCJmb250LXNpemU6MTVweDsgY29sb3I6dmFyKC0taW5rKTtcIj5cbiAgICAgICAgICAgIFlvdXIgY29sb3NzYWwgdHJlYXN1cmUgZmxlZXQgbGlua2VkIE5hbmppbmcgd2l0aCBNYWxhY2NhLCBDYWxpY3V0LCBIb3JtdXosIGFuZCBFYXN0IEFmcmljYSxcbiAgICAgICAgICAgIGxlYXZpbmcgYW4gaW1tb3J0YWwgc2Nyb2xsIG9mIG1hcml0aW1lIGRpcGxvbWFjeSBhbmQgbmF2aWdhdGlvbi5cbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRyaWJ1dGUtc3RyaXBcIiBzdHlsZT1cImp1c3RpZnktY29udGVudDpjZW50ZXI7XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyaWJ1dGUtcGlsbFwiPkZpbmFsIFNjb3JlOiAke3N0YXRlLnNjb3JlfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJpYnV0ZS1waWxsXCI+RW52b3lzOiAke3N0YXRlLnRvdGFsVHJpYnV0ZXMuZW52b3lzfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJpYnV0ZS1waWxsXCI+R2lyYWZmZXM6ICR7c3RhdGUudG90YWxUcmlidXRlcy5naXJhZmZlc308L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyaWJ1dGUtcGlsbFwiPkFyb21hdGljczogJHtzdGF0ZS50b3RhbFRyaWJ1dGVzLmFyb21hdGljc308L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyaWJ1dGUtcGlsbFwiPkdlbXM6ICR7c3RhdGUudG90YWxUcmlidXRlcy5nZW1zdG9uZXN9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtaW5nLWJ0blwiIGRhdGEtYWN0aW9uPVwic3RhcnQtY2FtcGFpZ25cIj5TYWlsIGEgTmV3IENhbXBhaWduPC9idXR0b24+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIDwvbWFpbj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHYW1lT3ZlcihzdGF0ZTogRmxlZXRTdGF0ZSk6IHN0cmluZyB7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxtYWluIGNsYXNzPVwic3RhZ2UtY2VudGVyXCI+XG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwic2Nyb2xsLXBhbmVsIHBhbmVsLW1lZGl1bVwiIHN0eWxlPVwidGV4dC1hbGlnbjpjZW50ZXI7IGFsaWduLWl0ZW1zOmNlbnRlcjtcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNpbm5hYmFyLXNlYWxcIj5JbXBlcmlhbCBSZWNhbGwgRGVjcmVlPC9zcGFuPlxuICAgICAgICAgIDxoMj5FeHBlZGl0aW9uIEhhbHRlZCAoVm95YWdlICR7c3RhdGUudm95YWdlfSk8L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwicGFuZWwtbGVhZFwiIHN0eWxlPVwiZm9udC1zaXplOjE1cHg7IGNvbG9yOnZhcigtLWluayk7XCI+XG4gICAgICAgICAgICAke2VzY2FwZUh0bWwoc3RhdGUuZ2FtZW92ZXJSZWFzb24gPz8gJ1RoZSBNaW5nIGNvdXJ0IGhhcyBzdXNwZW5kZWQgdGhlIG1hcml0aW1lIGV4cGVkaXRpb25zLicpfVxuICAgICAgICAgIDwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJpYnV0ZS1zdHJpcFwiIHN0eWxlPVwianVzdGlmeS1jb250ZW50OmNlbnRlcjtcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJpYnV0ZS1waWxsXCI+RXhwZWRpdGlvbiBTY29yZTogJHtzdGF0ZS5zY29yZX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyaWJ1dGUtcGlsbFwiPlByZXN0aWdlOiAke3N0YXRlLm1hcml0aW1lUHJlc3RpZ2V9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtaW5nLWJ0blwiIGRhdGEtYWN0aW9uPVwic3RhcnQtY2FtcGFpZ25cIj5CZWdpbiBOZXcgRXhwZWRpdGlvbjwvYnV0dG9uPlxuICAgICAgICA8L3NlY3Rpb24+XG4gICAgICA8L21haW4+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0VW5sb2NrZWRQb3J0TmFtZXMoc3RhdGU6IEZsZWV0U3RhdGUpOiBzdHJpbmcge1xuICAgIHJldHVybiBPYmplY3QudmFsdWVzKFBPUlRTKVxuICAgICAgLmZpbHRlcigocCkgPT4gcC5pZCAhPT0gJ25hbmppbmcnICYmIHAudW5sb2NrVm95YWdlIDw9IHN0YXRlLnZveWFnZSlcbiAgICAgIC5tYXAoKHApID0+IHAubmFtZSlcbiAgICAgIC5qb2luKCcsICcpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKHN0YXRlOiBGbGVldFN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5uZWVkbGVFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjc3F1YWxsLW5lZWRsZScpO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidXR0b24nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5vblVzZXJHZXN0dXJlKCk7XG4gICAgICAgIGNvbnN0IGFjdGlvbiA9IGJ0bi5kYXRhc2V0LmFjdGlvbjtcbiAgICAgICAgaWYgKGFjdGlvbiA9PT0gJ3N0YXJ0LWNhbXBhaWduJykge1xuICAgICAgICAgIHRoaXMuY29udHJvbGxlci5zdGFydE5ld0NhbXBhaWduKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAnbXV0ZScpIHtcbiAgICAgICAgICB0aGlzLm9uVG9nZ2xlTXV0ZSgpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ2RlcGFydCcpIHtcbiAgICAgICAgICB0aGlzLmNvbnRyb2xsZXIuZGVwYXJ0U2hpcHlhcmQoKTtcbiAgICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICd3YWl0LW1vbnNvb24nKSB7XG4gICAgICAgICAgdGhpcy5jb250cm9sbGVyLndhaXRGb3JNb25zb29uU2hpZnQoKTtcbiAgICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdjb250aW51ZS1zYWlsJykge1xuICAgICAgICAgIHRoaXMuY29udHJvbGxlci5jb250aW51ZUFmdGVyRW5jb3VudGVyKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAncmVmaWxsLXdhdGVyJykge1xuICAgICAgICAgIHRoaXMuY29udHJvbGxlci5yZWZpbGxXYXRlckF0UG9ydCgpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ2xlYXZlLXBvcnQnKSB7XG4gICAgICAgICAgdGhpcy5jb250cm9sbGVyLmxlYXZlUG9ydFRvQ2hhcnQoKTtcbiAgICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICduZXh0LXZveWFnZScpIHtcbiAgICAgICAgICB0aGlzLmNvbnRyb2xsZXIuYWR2YW5jZVRvTmV4dFZveWFnZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJ0bi5kYXRhc2V0LmRlYmF0ZSkge1xuICAgICAgICAgIHRoaXMuY29udHJvbGxlci5yZXNvbHZlQ291cnREZWJhdGUoYnRuLmRhdGFzZXQuZGViYXRlIGFzICdzaWxrJyB8ICdmYXZvcicgfCAnY29uY2VkZScpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChidG4uZGF0YXNldC5idXkpIHtcbiAgICAgICAgICB0aGlzLmNvbnRyb2xsZXIuYnV5U3VwcGx5KGJ0bi5kYXRhc2V0LmJ1eSBhcyAncG9yY2VsYWluJyB8ICdzaWxrJyB8ICd3YXRlcicgfCAnaHVsbCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChidG4uZGF0YXNldC51cGdyYWRlKSB7XG4gICAgICAgICAgdGhpcy5jb250cm9sbGVyLmJ1eVVwZ3JhZGUoYnRuLmRhdGFzZXQudXBncmFkZSBhcyBVcGdyYWRlSWQpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChidG4uZGF0YXNldC5zYWlsKSB7XG4gICAgICAgICAgdGhpcy5jb250cm9sbGVyLnNhaWxUb1BvcnQoYnRuLmRhdGFzZXQuc2FpbCBhcyBQb3J0SWQpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChidG4uZGF0YXNldC5zcXVhbGwpIHtcbiAgICAgICAgICB0aGlzLmNvbnRyb2xsZXIucmVzb2x2ZVNxdWFsbEFjdGlvbihidG4uZGF0YXNldC5zcXVhbGwgYXMgJ3RyaW0nIHwgJ2J1bGtoZWFkcycpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChidG4uZGF0YXNldC5yYWlkZXIpIHtcbiAgICAgICAgICB0aGlzLmNvbnRyb2xsZXIucmVzb2x2ZVJhaWRlckFjdGlvbihidG4uZGF0YXNldC5yYWlkZXIgYXMgJ2V2YWRlJyB8ICdkZXRlcicgfCAncGFybGV5Jyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJ0bi5kYXRhc2V0LnRyYWRlKSB7XG4gICAgICAgICAgdGhpcy5jb250cm9sbGVyLmV4ZWN1dGVQb3J0VHJhZGUoYnRuLmRhdGFzZXQudHJhZGUpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIEtlZXAgc3RhdGUgcmVmZXJlbmNlIGxpdmVcbiAgICB2b2lkIHN0YXRlO1xuICB9XG59XG5cbmZ1bmN0aW9uIGVzY2FwZUh0bWwoc3RyOiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gc3RyXG4gICAgLnJlcGxhY2UoLyYvZywgJyZhbXA7JylcbiAgICAucmVwbGFjZSgvPC9nLCAnJmx0OycpXG4gICAgLnJlcGxhY2UoLz4vZywgJyZndDsnKVxuICAgIC5yZXBsYWNlKC9cIi9nLCAnJnF1b3Q7Jyk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFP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QkFBVyxpQkFBaUI7QUFBQSxRQUM5QixXQUFXLEVBQUUsVUFBVSxlQUFlLEVBQUUsV0FBVyxTQUFTLFlBQVksQ0FBQyxFQUFFLFVBQVUsVUFBVTtBQUM3RixZQUFFLGVBQWU7QUFDakIscUJBQVcsb0JBQW9CLE1BQU07QUFBQSxRQUN2QyxXQUFXLEVBQUUsVUFBVSxlQUFlLEVBQUUsV0FBVyxVQUFVO0FBQzNELFlBQUUsZUFBZTtBQUNqQixxQkFBVyx1QkFBdUI7QUFBQSxRQUNwQztBQUFBLE1BQ0Y7QUFBQSxJQUNGLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sV0FBVztBQUFBLE1BQ3BCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxJQUFJLENBQUM7QUFDbkQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLHFCQUFXLEtBQUssRUFBRTtBQUFBLFFBQ3BCO0FBQ0EsV0FBRyxXQUFXO0FBQUEsTUFDaEI7QUFBQSxNQUNBLFFBQVE7QUFDTixtQkFBVyxVQUFVLElBQUk7QUFDekIsYUFBSyxNQUFNLE1BQU0sWUFBWTtBQUFBLE1BQy9CO0FBQUEsTUFDQSxTQUFTO0FBQ1AsbUJBQVcsVUFBVSxLQUFLO0FBQzFCLGFBQUssTUFBTSxPQUFPLFlBQVk7QUFBQSxNQUNoQztBQUFBLE1BQ0EsY0FBYztBQUNaLG1CQUFXLGlCQUFpQjtBQUFBLE1BQzlCO0FBQUEsTUFDQSxXQUFXLFFBQWdCO0FBQ3pCLG1CQUFXLFdBQVcsTUFBTTtBQUFBLE1BQzlCO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
