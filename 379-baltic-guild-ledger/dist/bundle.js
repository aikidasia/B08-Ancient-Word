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

  // ../tmp/pf-build-phaser-shim-pPJOQ9/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-pPJOQ9/phaser-global-shim.cjs"(exports, module) {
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
  var SoundController = class {
    audio;
    loaded = false;
    unlocked = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "baltic_guild_ledger_mute",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/baltic_bgm.mp3",
        quill: "assets/audio/quill.wav",
        wax_seal: "assets/audio/wax_seal.wav",
        coin_clink: "assets/audio/coin_clink.wav",
        harbor_bell: "assets/audio/harbor_bell.wav",
        storm_waves: "assets/audio/storm_waves.wav",
        reject_thud: "assets/audio/reject_thud.wav",
        victory_chime: "assets/audio/victory_chime.wav"
      });
    }
    unlockAndStartMusic() {
      this.audio.unlock();
      if (!this.unlocked) {
        this.unlocked = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    play(key, volume = 0.75) {
      if (!this.unlocked) return;
      this.audio.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      const next = !this.audio.isMuted();
      this.audio.setMuted(next);
      return next;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/scenes/HarborScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data.ts
  var GOODS = {
    timber: {
      id: "timber",
      name: "Baltic Timber",
      unit: "lasts",
      baseValue: 45,
      sprite: "assets/sprites/goods_timber.png",
      textureKey: "goods_timber"
    },
    amber: {
      id: "amber",
      name: "Baltic Amber",
      unit: "crates",
      baseValue: 65,
      sprite: "assets/sprites/goods_amber.png",
      textureKey: "goods_amber"
    },
    herring: {
      id: "herring",
      name: "Salted Herring",
      unit: "barrels",
      baseValue: 40,
      sprite: "assets/sprites/goods_herring.png",
      textureKey: "goods_herring"
    },
    wool: {
      id: "wool",
      name: "Woven Wool",
      unit: "bales",
      baseValue: 55,
      sprite: "assets/sprites/goods_wool.png",
      textureKey: "goods_wool"
    }
  };
  var GOOD_ORDER = ["timber", "amber", "herring", "wool"];
  var PORTS = {
    bruges: {
      id: "bruges",
      name: "Bruges Kontor",
      region: "Flanders \xB7 North Sea",
      preferredGoods: ["amber", "wool"],
      basePayoutMult: 1.75,
      stormRisk: 0.38,
      pirateRisk: 0.28,
      mapX: 0.89,
      mapY: 0.72
    },
    bergen: {
      id: "bergen",
      name: "Bergen Wharf",
      region: "Norway \xB7 North Sea",
      preferredGoods: ["herring", "timber"],
      basePayoutMult: 1.65,
      stormRisk: 0.44,
      pirateRisk: 0.22,
      mapX: 0.86,
      mapY: 0.22
    },
    novgorod: {
      id: "novgorod",
      name: "Novgorod Yard",
      region: "East Baltic",
      preferredGoods: ["wool", "amber"],
      basePayoutMult: 1.7,
      stormRisk: 0.28,
      pirateRisk: 0.34,
      mapX: 0.91,
      mapY: 0.42
    },
    london: {
      id: "london",
      name: "London Steelyard",
      region: "Thames \xB7 North Sea",
      preferredGoods: ["timber", "herring"],
      basePayoutMult: 1.85,
      stormRisk: 0.48,
      pirateRisk: 0.32,
      mapX: 0.84,
      mapY: 0.86
    }
  };
  var APPRENTICE_NAMES = [
    "Hans of Wismar",
    "Greta von Rostock",
    "Dietrich the Cooper",
    "Klara of Stralsund",
    "Matthias the Weaver",
    "Lukas of Danzig"
  ];
  var QUALITY_NOTES = {
    timber: {
      good: [
        "Kiln-seasoned oak heartwood; straight grain and true L\xFCbeck ell measure.",
        "Tight-ringed Baltic pine spars; clean adze work and dry bark-free cuts."
      ],
      flawed: [
        "Green damp sapwood with hairline splits; beams warp under guild straightedge.",
        "Short-cut logs mixed with knotty softwood; fails Hanseatic mast standard."
      ]
    },
    amber: {
      good: [
        "Clear honey-gold Baltic amber; warm static charge and uniform grading.",
        "Polished translucent nodules weighed cleanly on the guild balance."
      ],
      flawed: [
        "Cloudy resin chunks with brittle surface cracks and uncleaned sea grit.",
        "Light underweight crate padded with dull pebble fragments."
      ]
    },
    herring: {
      good: [
        "Tight oak staves, crisp L\xFCneburg salt brine, bright silver Scanian catch.",
        "Properly gutted and layered barrels bearing the fresh cooperage brand."
      ],
      flawed: [
        "Weak brine seeping from loose barrel hoops; sour odor near the lid.",
        "Crowded undersized fish packed unevenly with coarse damp salt."
      ]
    },
    wool: {
      good: [
        "Long-staple combed fleece, even weave, clean crimson guild cordage.",
        "Dry full-weight cloth bales dyed evenly with zero moth blemishes."
      ],
      flawed: [
        "Matted short-staple wool with damp corners and frayed selvage edges.",
        "Uneven thread count and greasy unwashed fleece hidden inside the bale."
      ]
    }
  };
  var SEASON_EVENTS = [
    {
      title: "Spring Thaw in L\xFCbeck",
      description: "Ice clears from the Trave estuary. Inspect apprentice goods and dispatch your first cogs.",
      isDevaluation: false,
      stormBonus: 0,
      payoutBonus: 0
    },
    {
      title: "Scanian Herring Fair",
      description: "Brisk northern trade winds lift foreign demand across the Baltic and North Sea.",
      isDevaluation: false,
      stormBonus: 0.04,
      payoutBonus: 0.1
    },
    {
      title: "Silver Coin Devaluation!",
      description: "Debased foreign coinage triggers a bullion shortage! Gold Bullion voyages cost +35% more\u2014use Bills of Exchange and Guild Credit.",
      isDevaluation: true,
      stormBonus: 0.06,
      payoutBonus: 0.05
    },
    {
      title: "Autumn North Sea Gales",
      description: "Fierce squalls sweep the Kattegat and North Sea. Uninsured single-cog cargoes face grave peril!",
      isDevaluation: false,
      stormBonus: 0.16,
      payoutBonus: 0.12
    },
    {
      title: "Hanseatic Diet Charter",
      description: "L\xFCbeck aldermen reward respected guilds with lower underwriting fees and rich Kontor contracts.",
      isDevaluation: false,
      stormBonus: 0.05,
      payoutBonus: 0.15
    },
    {
      title: "Royal Mint Shortage (Devaluation!)",
      description: "Silver bullion hoarding freezes coin markets! Rely on paper Bills of Exchange and manage your red-ink credit line carefully.",
      isDevaluation: true,
      stormBonus: 0.1,
      payoutBonus: 0.12
    },
    {
      title: "Winter Storm Front",
      description: "Heavy North Sea swells and bold sea rovers test every merchant house. Pool ships and insure cargo!",
      isDevaluation: false,
      stormBonus: 0.18,
      payoutBonus: 0.18
    },
    {
      title: "Grand Hansa Reckoning",
      description: "Final trading season! Settle your bills of exchange, clear debts, and secure Hanseatic Kontor Master standing.",
      isDevaluation: false,
      stormBonus: 0.1,
      payoutBonus: 0.2
    }
  ];

  // src/scenes/HarborScene.ts
  var PIER_ANCHORS = [
    { nx: 0.44, ny: 0.19 },
    { nx: 0.41, ny: 0.46 },
    { nx: 0.45, ny: 0.87 }
  ];
  var HarborScene = class extends import_phaser.default.Scene {
    economy;
    onOpenTab;
    bg;
    merchant;
    idleCogs = [];
    stockIcons = {};
    portLabels = {};
    hotspotBadges = {};
    waveGraphics;
    voyageVisuals = /* @__PURE__ */ new Map();
    elapsed = 0;
    bgRect = { x: 0, y: 0, w: 1280, h: 720 };
    constructor() {
      super({ key: "HarborScene" });
    }
    init(data) {
      this.economy = data.economy;
      this.onOpenTab = data.onOpenTab;
      this.idleCogs = [];
      this.stockIcons = {};
      this.portLabels = {};
      this.hotspotBadges = {};
      this.voyageVisuals.clear();
      this.elapsed = 0;
    }
    preload() {
      this.load.image("lubeck_harbor", "assets/backgrounds/lubeck_harbor.png");
      this.load.image("cog_ship", "assets/sprites/cog_ship.png");
      this.load.image("merchant", "assets/sprites/merchant.png");
      this.load.image("goods_timber", "assets/sprites/goods_timber.png");
      this.load.image("goods_amber", "assets/sprites/goods_amber.png");
      this.load.image("goods_herring", "assets/sprites/goods_herring.png");
      this.load.image("goods_wool", "assets/sprites/goods_wool.png");
      this.load.image("storm_cloud", "assets/sprites/storm_cloud.png");
    }
    create() {
      this.bg = this.add.image(0, 0, "lubeck_harbor").setOrigin(0.5, 0.5).setDepth(0);
      this.waveGraphics = this.add.graphics().setDepth(2);
      for (let i = 0; i < 3; i++) {
        const cog = this.add.image(0, 0, "cog_ship").setOrigin(0.5, 0.5).setDepth(5).setInteractive({ useHandCursor: true });
        cog.on("pointerdown", () => this.onOpenTab("voyages"));
        this.idleCogs.push(cog);
      }
      this.merchant = this.add.image(0, 0, "merchant").setOrigin(0.5, 0.85).setDepth(8).setInteractive({ useHandCursor: true });
      this.merchant.on("pointerdown", () => this.onOpenTab("inspect"));
      const goods = ["timber", "amber", "herring", "wool"];
      for (const g of goods) {
        const icon = this.add.image(0, 0, GOODS[g].textureKey).setOrigin(0.5, 0.5).setDepth(7).setInteractive({ useHandCursor: true });
        icon.on("pointerdown", () => this.onOpenTab("inspect"));
        this.stockIcons[g] = icon;
      }
      Object.keys(PORTS).forEach((portId) => {
        const port = PORTS[portId];
        const container = this.add.container(0, 0).setDepth(6);
        const plate = this.add.graphics();
        plate.fillStyle(16116694, 0.92);
        plate.lineStyle(1.5, 2825490, 0.95);
        plate.fillRoundedRect(-64, -14, 128, 28, 5);
        plate.strokeRoundedRect(-64, -14, 128, 28, 5);
        const label = this.add.text(0, 0, port.name, {
          fontFamily: "MedievalSharp, Georgia, serif",
          fontSize: "13px",
          color: "#2b1d12"
        }).setOrigin(0.5, 0.5);
        container.add([plate, label]);
        container.setSize(128, 28);
        container.setInteractive({ useHandCursor: true });
        container.on("pointerdown", () => this.onOpenTab("voyages"));
        this.portLabels[portId] = container;
      });
      this.createWorldHotspots();
      const onStateChange = (snap) => this.syncFromState(snap);
      const onVoyageDispatched = (v) => this.spawnVoyageVisual(v);
      const onVoyageStorm = (v) => this.triggerStormVisual(v);
      const onFeedback = (fb) => {
        if (fb.worldText) {
          const pt = this.normToWorld(0.24, 0.44);
          this.spawnFloatingText(pt.x, pt.y - 26, fb.worldText, fb.type === "bad" ? "#9e241b" : "#2f543a");
        }
      };
      this.economy.on("change", onStateChange);
      this.economy.on("voyage_dispatched", onVoyageDispatched);
      this.economy.on("voyage_storm", onVoyageStorm);
      this.economy.on("feedback", onFeedback);
      const onResize = () => this.layoutWorld();
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.economy.off("change", onStateChange);
        this.economy.off("voyage_dispatched", onVoyageDispatched);
        this.economy.off("voyage_storm", onVoyageStorm);
        this.economy.off("feedback", onFeedback);
        this.scale.off("resize", onResize);
      });
      this.layoutWorld();
      this.syncFromState(this.economy.getSnapshot());
    }
    createWorldHotspots() {
      const inspectContainer = this.add.container(0, 0).setDepth(12);
      const bg = this.add.graphics();
      bg.fillStyle(16182486, 0.96);
      bg.lineStyle(2, 2825490, 1);
      bg.fillRoundedRect(-70, -16, 140, 32, 6);
      bg.strokeRoundedRect(-70, -16, 140, 32, 6);
      const txt = this.add.text(-8, 0, "Inspect Goods", {
        fontFamily: "MedievalSharp, Georgia, serif",
        fontSize: "13px",
        color: "#2b1d12"
      }).setOrigin(0.5, 0.5);
      const badgeCircle = this.add.circle(54, 0, 10, 9183001);
      const countTxt = this.add.text(54, 0, "3", {
        fontFamily: "Spectral, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#fff6e8"
      }).setOrigin(0.5, 0.5);
      inspectContainer.add([bg, txt, badgeCircle, countTxt]);
      inspectContainer.setSize(140, 32);
      inspectContainer.setInteractive({ useHandCursor: true });
      inspectContainer.on("pointerdown", () => this.onOpenTab("inspect"));
      this.hotspotBadges.inspect = inspectContainer;
      this.hotspotBadges.inspectCountText = countTxt;
      const ledgerContainer = this.add.container(0, 0).setDepth(12);
      const lbg = this.add.graphics();
      lbg.fillStyle(16182486, 0.96);
      lbg.lineStyle(2, 2825490, 1);
      lbg.fillRoundedRect(-64, -15, 128, 30, 6);
      lbg.strokeRoundedRect(-64, -15, 128, 30, 6);
      const ltxt = this.add.text(0, 0, "Guild Ledger", {
        fontFamily: "MedievalSharp, Georgia, serif",
        fontSize: "13px",
        color: "#2b1d12"
      }).setOrigin(0.5, 0.5);
      ledgerContainer.add([lbg, ltxt]);
      ledgerContainer.setSize(128, 30);
      ledgerContainer.setInteractive({ useHandCursor: true });
      ledgerContainer.on("pointerdown", () => this.onOpenTab("ledger"));
      this.hotspotBadges.ledger = ledgerContainer;
      this.hotspotBadges.ledgerBg = lbg;
    }
    normToWorld(nx, ny) {
      return {
        x: this.bgRect.x + nx * this.bgRect.w,
        y: this.bgRect.y + ny * this.bgRect.h
      };
    }
    layoutWorld() {
      const vw = this.scale.width;
      const vh = this.scale.height;
      const texW = 2048;
      const texH = 1024;
      const scale = Math.max(vw / texW, vh / texH);
      const drawW = texW * scale;
      const drawH = texH * scale;
      const leftX = Math.min(0, (vw - drawW) * 0.2);
      const topY = (vh - drawH) * 0.5;
      this.bgRect = { x: leftX, y: topY, w: drawW, h: drawH };
      this.bg.setPosition(leftX + drawW * 0.5, topY + drawH * 0.5).setDisplaySize(drawW, drawH);
      const spriteScale = Math.max(0.24, Math.min(0.42, drawH / 2200));
      const mPos = this.normToWorld(0.215, 0.56);
      this.merchant.setPosition(mPos.x, mPos.y).setScale(spriteScale * 1.18);
      const goods = ["timber", "amber", "herring", "wool"];
      goods.forEach((g, idx) => {
        const icon = this.stockIcons[g];
        if (!icon) return;
        const p = this.normToWorld(0.185 + idx % 2 * 0.045, 0.65 + Math.floor(idx / 2) * 0.075);
        icon.setPosition(p.x, p.y).setScale(spriteScale * 0.72);
      });
      this.idleCogs.forEach((cog, idx) => {
        const anchor = PIER_ANCHORS[idx];
        const p = this.normToWorld(anchor.nx, anchor.ny);
        cog.setPosition(p.x, p.y).setScale(spriteScale * 0.92);
      });
      Object.keys(PORTS).forEach((portId) => {
        const container = this.portLabels[portId];
        if (!container) return;
        const port = PORTS[portId];
        const p = this.normToWorld(port.mapX, port.mapY);
        const clampedX = import_phaser.default.Math.Clamp(p.x, vw * 0.52, vw - 76);
        const clampedY = import_phaser.default.Math.Clamp(p.y, 84, vh - 40);
        container.setPosition(clampedX, clampedY);
      });
      if (this.hotspotBadges.inspect) {
        const p = this.normToWorld(0.215, 0.42);
        this.hotspotBadges.inspect.setPosition(Math.max(82, p.x), Math.max(90, p.y));
      }
      if (this.hotspotBadges.ledger) {
        const p = this.normToWorld(0.15, 0.25);
        this.hotspotBadges.ledger.setPosition(Math.max(76, p.x), Math.max(90, p.y));
      }
    }
    syncFromState(snap) {
      const goods = ["timber", "amber", "herring", "wool"];
      for (const g of goods) {
        const icon = this.stockIcons[g];
        if (!icon) continue;
        const qty = snap.inventory[g];
        icon.setAlpha(qty > 0 ? 1 : 0.28);
      }
      const pendingCount = snap.pendingBatches.filter((b) => b.status === "pending").length;
      if (this.hotspotBadges.inspectCountText) {
        this.hotspotBadges.inspectCountText.setText(String(pendingCount));
      }
      if (this.hotspotBadges.inspect) {
        this.hotspotBadges.inspect.setVisible(snap.screen === "playing");
      }
      if (this.hotspotBadges.ledger) {
        this.hotspotBadges.ledger.setVisible(snap.screen === "playing");
      }
      if (snap.phase === "planning" && snap.activeVoyages.length === 0) {
        this.clearVoyageVisuals();
      }
      const busyPiers = new Set(snap.activeVoyages.map((v) => v.pierIndex));
      this.idleCogs.forEach((cog, idx) => {
        cog.setVisible(!busyPiers.has(idx));
      });
    }
    clearVoyageVisuals() {
      for (const vis of this.voyageVisuals.values()) {
        vis.ships.forEach((s) => s.destroy());
        vis.routeLine.destroy();
        vis.stormSprite?.destroy();
      }
      this.voyageVisuals.clear();
    }
    spawnVoyageVisual(v) {
      if (this.voyageVisuals.has(v.id)) return;
      const anchor = PIER_ANCHORS[v.pierIndex % PIER_ANCHORS.length];
      const start = this.normToWorld(anchor.nx, anchor.ny);
      const portContainer = this.portLabels[v.portId];
      const end = portContainer ? { x: portContainer.x - 40, y: portContainer.y } : this.normToWorld(PORTS[v.portId].mapX, PORTS[v.portId].mapY);
      const routeLine = this.add.graphics().setDepth(4);
      routeLine.lineStyle(2, 2825490, 0.45);
      const steps = 16;
      for (let i = 0; i < steps; i += 2) {
        const t0 = i / steps;
        const t1 = Math.min(1, (i + 1) / steps);
        routeLine.lineBetween(
          import_phaser.default.Math.Linear(start.x, end.x, t0),
          import_phaser.default.Math.Linear(start.y, end.y, t0),
          import_phaser.default.Math.Linear(start.x, end.x, t1),
          import_phaser.default.Math.Linear(start.y, end.y, t1)
        );
      }
      const shipScale = Math.max(0.22, Math.min(0.36, this.bgRect.h / 2450));
      const ships = [];
      for (let i = 0; i < v.ships; i++) {
        const ship = this.add.image(start.x, start.y, "cog_ship").setOrigin(0.5, 0.5).setScale(shipScale).setDepth(9);
        ships.push(ship);
      }
      this.voyageVisuals.set(v.id, { voyageId: v.id, ships, routeLine });
    }
    triggerStormVisual(v) {
      const vis = this.voyageVisuals.get(v.id);
      if (!vis || vis.stormSprite) return;
      const lead = vis.ships[0];
      if (!lead) return;
      const storm = this.add.image(lead.x + 12, lead.y - 6, "storm_cloud").setOrigin(0.5, 0.5).setScale(0.1).setAlpha(0).setDepth(14);
      vis.stormSprite = storm;
      this.tweens.add({
        targets: storm,
        scale: 0.44,
        alpha: 0.92,
        angle: 140,
        duration: 900,
        ease: "Sine.easeOut",
        onComplete: () => {
          this.tweens.add({
            targets: storm,
            alpha: 0,
            angle: 260,
            duration: 1200,
            delay: 600,
            onComplete: () => storm.destroy()
          });
        }
      });
      this.cameras.main.shake(260, 4e-3);
      this.spawnFloatingText(lead.x, lead.y - 30, "North Sea Storm!", "#9e241b");
    }
    spawnFloatingText(x, y, message, color) {
      const text = this.add.text(x, y, message, {
        fontFamily: "MedievalSharp, Georgia, serif",
        fontSize: "16px",
        color,
        backgroundColor: "#f5ebd6",
        padding: { x: 6, y: 3 }
      }).setOrigin(0.5, 0.5).setDepth(20);
      this.tweens.add({
        targets: text,
        y: y - 34,
        alpha: 0,
        duration: 1700,
        ease: "Cubic.easeOut",
        onComplete: () => text.destroy()
      });
    }
    update(_time, deltaMs) {
      const dt = Math.min(0.05, deltaMs / 1e3);
      this.elapsed += dt;
      this.economy.step(dt);
      this.waveGraphics.clear();
      this.waveGraphics.lineStyle(1.4, 16116694, 0.24);
      for (let i = 0; i < 10; i++) {
        const nx = 0.48 + (i * 0.053 + this.elapsed * 8e-3) % 0.46;
        const ny = 0.14 + i * 0.091 % 0.76;
        const p = this.normToWorld(nx, ny);
        const waveLen = 18 + Math.sin(this.elapsed * 2 + i) * 5;
        this.waveGraphics.lineBetween(p.x - waveLen, p.y, p.x + waveLen, p.y);
      }
      this.idleCogs.forEach((cog, idx) => {
        const anchor = PIER_ANCHORS[idx];
        const base = this.normToWorld(anchor.nx, anchor.ny);
        cog.y = base.y + Math.sin(this.elapsed * 2.1 + idx * 1.4) * 3;
        cog.rotation = Math.sin(this.elapsed * 1.5 + idx) * 0.04;
      });
      if (this.hotspotBadges.ledgerBg) {
        const hasDebt = this.economy.creditDebt > 0;
        const pulse = hasDebt ? 0.5 + 0.5 * Math.sin(this.elapsed * 5.2) : 0;
        this.hotspotBadges.ledgerBg.clear();
        this.hotspotBadges.ledgerBg.fillStyle(hasDebt ? 16508383 : 16182486, 0.96);
        this.hotspotBadges.ledgerBg.lineStyle(
          hasDebt ? 2.5 : 2,
          hasDebt ? 11871258 : 2825490,
          hasDebt ? 0.6 + pulse * 0.4 : 1
        );
        this.hotspotBadges.ledgerBg.fillRoundedRect(-64, -15, 128, 30, 6);
        this.hotspotBadges.ledgerBg.strokeRoundedRect(-64, -15, 128, 30, 6);
      }
      for (const v of this.economy.activeVoyages) {
        const vis = this.voyageVisuals.get(v.id);
        if (!vis) continue;
        const anchor = PIER_ANCHORS[v.pierIndex % PIER_ANCHORS.length];
        const start = this.normToWorld(anchor.nx, anchor.ny);
        const portContainer = this.portLabels[v.portId];
        const end = portContainer ? { x: portContainer.x - 40, y: portContainer.y } : this.normToWorld(PORTS[v.portId].mapX, PORTS[v.portId].mapY);
        const outbound = v.progress <= 0.5;
        const legT = outbound ? v.progress * 2 : (1 - v.progress) * 2;
        const baseX = import_phaser.default.Math.Linear(start.x, end.x, legT);
        const baseY = import_phaser.default.Math.Linear(start.y, end.y, legT);
        const offsets = v.ships === 1 ? [{ dx: 0, dy: 0 }] : v.ships === 2 ? [
          { dx: 0, dy: -16 },
          { dx: -16, dy: 16 }
        ] : [
          { dx: 8, dy: 0 },
          { dx: -16, dy: -22 },
          { dx: -16, dy: 22 }
        ];
        vis.ships.forEach((ship, idx) => {
          const off = offsets[idx] || { dx: 0, dy: 0 };
          ship.setPosition(
            baseX + off.dx,
            baseY + off.dy + Math.sin(this.elapsed * 5 + idx) * 2.5
          );
          ship.setFlipX(!outbound);
          if (v.stormTriggered && v.ships === 1 && !v.insured) {
            ship.setAlpha(0.35);
            ship.setTint(7020569);
          }
        });
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim.ts
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var GuildEconomy = class extends eventemitter3_default {
    rng = mulberry32(1379);
    nextLedgerId = 1;
    batchCounter = 1;
    contractCounter = 1;
    voyageCounter = 1;
    screen = "title";
    phase = "planning";
    season = 1;
    maxSeasons = 8;
    targetEquity = 950;
    targetReputation = 75;
    cash = 180;
    creditDebt = 0;
    reputation = 55;
    fleetValue = 120;
    inventory = {
      timber: 1,
      amber: 1,
      herring: 1,
      wool: 1
    };
    pendingBatches = [];
    contracts = [];
    activeVoyages = [];
    ledger = [];
    endReason = "";
    paused = false;
    constructor() {
      super();
      this.reset(false);
    }
    reset(startPlaying) {
      this.rng = mulberry32(1379 + Math.floor(Math.random() * 1e3));
      this.nextLedgerId = 1;
      this.batchCounter = 1;
      this.contractCounter = 1;
      this.voyageCounter = 1;
      this.screen = startPlaying ? "playing" : "title";
      this.phase = "planning";
      this.season = 1;
      this.cash = 180;
      this.creditDebt = 0;
      this.reputation = 55;
      this.fleetValue = 120;
      this.inventory = { timber: 1, amber: 1, herring: 1, wool: 1 };
      this.pendingBatches = [];
      this.contracts = [];
      this.activeVoyages = [];
      this.ledger = [];
      this.endReason = "";
      this.paused = false;
      this.recordLedger(
        "Opening L\xFCbeck Warehouse Capital",
        "Silver Coin & Fleet",
        "Merchant Equity",
        this.cash + this.fleetValue + this.getInventoryValue()
      );
      this.generateSeasonContent();
      this.emit("change", this.getSnapshot());
    }
    startGame() {
      if (this.screen === "title") {
        this.screen = "playing";
        this.emit("change", this.getSnapshot());
      }
    }
    getCurrentEvent() {
      const idx = Math.min(this.season - 1, SEASON_EVENTS.length - 1);
      return SEASON_EVENTS[idx];
    }
    getCreditLimit() {
      return Math.max(80, Math.round(90 + this.reputation * 2.2));
    }
    getInventoryValue() {
      let total = 0;
      for (const g of GOOD_ORDER) {
        total += this.inventory[g] * GOODS[g].baseValue;
      }
      return total;
    }
    getBillsReceivable() {
      let total = 0;
      for (const v of this.activeVoyages) {
        if (!v.resolved && v.payment === "bill_of_exchange") {
          total += v.grossPayout;
        }
      }
      return total;
    }
    getNetEquity() {
      return Math.round(
        this.cash + this.getInventoryValue() + this.getBillsReceivable() + this.fleetValue - this.creditDebt
      );
    }
    getSnapshot() {
      const evt = this.getCurrentEvent();
      const equity = this.getNetEquity();
      const creditLimit = this.getCreditLimit();
      return {
        screen: this.screen,
        phase: this.phase,
        season: this.season,
        maxSeasons: this.maxSeasons,
        cash: Math.round(this.cash),
        creditDebt: Math.round(this.creditDebt),
        creditLimit,
        reputation: Math.round(this.reputation),
        netEquity: equity,
        targetEquity: this.targetEquity,
        targetReputation: this.targetReputation,
        inventoryValue: this.getInventoryValue(),
        billsReceivable: this.getBillsReceivable(),
        fleetValue: this.fleetValue,
        devaluationActive: evt.isDevaluation,
        currentEvent: evt,
        inventory: { ...this.inventory },
        pendingBatches: this.pendingBatches.map((b) => ({ ...b })),
        contracts: this.contracts.map((c) => ({ ...c })),
        activeVoyages: this.activeVoyages.map((v) => ({ ...v })),
        ledger: this.ledger.slice(0, 24),
        endReason: this.endReason,
        score: equity,
        lives: this.phase === "bankruptcy" ? 0 : Math.max(1, Math.ceil((creditLimit - this.creditDebt) / 60)),
        player: { x: 260, y: 360 }
      };
    }
    recordLedger(description, debitAccount, creditAccount, amount, isWarning = false) {
      this.ledger.unshift({
        id: this.nextLedgerId++,
        season: this.season,
        description,
        debitAccount,
        creditAccount,
        amount: Math.round(amount),
        isWarning
      });
      if (this.ledger.length > 40) {
        this.ledger.length = 40;
      }
    }
    generateSeasonContent() {
      const evt = this.getCurrentEvent();
      this.pendingBatches = [];
      const qualities = [true, false, this.rng() > 0.45];
      for (let i = qualities.length - 1; i > 0; i--) {
        const j = Math.floor(this.rng() * (i + 1));
        [qualities[i], qualities[j]] = [qualities[j], qualities[i]];
      }
      for (let i = 0; i < 3; i++) {
        const good = GOOD_ORDER[(this.season + i) % GOOD_ORDER.length];
        const isHighQuality = qualities[i];
        const notes = isHighQuality ? QUALITY_NOTES[good].good : QUALITY_NOTES[good].flawed;
        const note = notes[Math.floor(this.rng() * notes.length)];
        const apprentice = APPRENTICE_NAMES[Math.floor(this.rng() * APPRENTICE_NAMES.length)];
        this.pendingBatches.push({
          id: `batch_${this.batchCounter++}`,
          good,
          apprenticeName: apprentice,
          units: isHighQuality ? this.rng() > 0.55 ? 2 : 1 : 1,
          isHighQuality,
          inspectionNote: note,
          status: "pending"
        });
      }
      const portIds = ["bruges", "bergen", "novgorod", "london"];
      this.contracts = [];
      for (let i = 0; i < 3; i++) {
        const portId = portIds[(this.season + i - 1) % portIds.length];
        const port = PORTS[portId];
        const good = port.preferredGoods[i % port.preferredGoods.length];
        const unitsRequired = this.season >= 4 && i === 0 ? 2 : 1;
        const repBonus = 1 + Math.max(0, this.reputation - 50) * 5e-3;
        const grossPayout = Math.round(
          GOODS[good].baseValue * unitsRequired * port.basePayoutMult * (1 + evt.payoutBonus) * repBonus
        );
        this.contracts.push({
          id: `contract_${this.contractCounter++}`,
          portId,
          good,
          unitsRequired,
          grossPayout,
          stormRisk: Math.min(0.75, +(port.stormRisk + evt.stormBonus).toFixed(2)),
          pirateRisk: port.pirateRisk,
          dispatched: false
        });
      }
    }
    inspectBatch(batchId, decision) {
      if (this.screen !== "playing" || this.phase !== "planning") return;
      const batch = this.pendingBatches.find((b) => b.id === batchId && b.status === "pending");
      if (!batch) return;
      const goodMeta = GOODS[batch.good];
      if (decision === "approve") {
        batch.status = "approved";
        this.inventory[batch.good] += batch.units;
        if (batch.isHighQuality) {
          this.reputation = Math.min(100, this.reputation + 6);
          this.recordLedger(
            `Guild Seal: ${batch.units} ${goodMeta.name}`,
            "Export Inventory",
            "Apprentice Guild Intake",
            batch.units * goodMeta.baseValue
          );
          this.emit("feedback", {
            type: "good",
            sfx: "wax_seal",
            worldText: `+6 Rep \xB7 ${goodMeta.name} Sealed`,
            toast: `Approved fine ${goodMeta.name} (+${batch.units} stock, +6 Guild Rep).`
          });
        } else {
          this.reputation = Math.max(0, this.reputation - 9);
          const fine = 15;
          this.spendMarks(fine, "Guild Quality Fine (Flawed Export)", "Quality Penalty", true);
          this.emit("feedback", {
            type: "bad",
            sfx: "reject_thud",
            worldText: `-9 Rep \xB7 Flawed Batch!`,
            toast: `Flawed ${goodMeta.name} slipped past! Foreign buyers fined you 15 Mk (-9 Guild Rep).`
          });
        }
      } else {
        batch.status = "reworked";
        const reworkFee = 12;
        this.spendMarks(reworkFee, `Rework ${goodMeta.name} to Guild Standard`, "Craft Rework Expense", false);
        this.inventory[batch.good] += batch.units;
        if (!batch.isHighQuality) {
          this.reputation = Math.min(100, this.reputation + 7);
          this.emit("feedback", {
            type: "good",
            sfx: "quill",
            worldText: `+7 Rep \xB7 Standards Enforced`,
            toast: `Caught flawed ${goodMeta.name}! Reworked to Hansa grade (-12 Mk, +7 Guild Rep).`
          });
        } else {
          this.reputation = Math.max(0, this.reputation - 2);
          this.emit("feedback", {
            type: "bad",
            sfx: "reject_thud",
            worldText: `-2 Rep \xB7 Already Prime`,
            toast: `${goodMeta.name} was already prime grade; rework cost 12 Mk (-2 Guild Rep).`
          });
        }
      }
      this.checkBankruptcy();
      this.emit("change", this.getSnapshot());
    }
    quoteVoyage(contractId, payment, ships, insured) {
      const contract = this.contracts.find((c) => c.id === contractId);
      if (!contract) return null;
      const evt = this.getCurrentEvent();
      const cargoBookValue = GOODS[contract.good].baseValue * contract.unitsRequired;
      const charterCost = ships === 1 ? 15 : ships === 2 ? 28 : 40;
      const canUseBill = this.reputation >= 40;
      const bullionSurcharge = payment === "bullion" && evt.isDevaluation ? Math.round(cargoBookValue * 0.35) : 0;
      const billFee = payment === "bill_of_exchange" ? Math.max(5, Math.round(contract.grossPayout * 0.04)) : 0;
      const insuranceRate = this.reputation >= 70 ? 0.11 : 0.14;
      const insurancePremium = insured ? Math.max(8, Math.round(cargoBookValue * insuranceRate)) : 0;
      const totalUpfront = charterCost + bullionSurcharge + billFee + insurancePremium;
      const availableCredit = Math.max(0, this.getCreditLimit() - this.creditDebt);
      const needsCreditDraw = Math.max(0, totalUpfront - this.cash);
      const canAffordWithCredit = needsCreditDraw <= availableCredit;
      let stormLossPreview = "Catastrophic (100% loss + salvage)";
      if (ships === 1 && insured) stormLossPreview = "Protected (85% cargo insured)";
      if (ships === 2 && !insured) stormLossPreview = "Pooled (55% cargo survives)";
      if (ships === 3 && !insured) stormLossPreview = "Convoy (72% cargo survives)";
      if (ships >= 2 && insured) stormLossPreview = "Well-Protected (~92% recovered)";
      return {
        charterCost,
        bullionSurcharge,
        billFee,
        insurancePremium,
        totalUpfront,
        canUseBill,
        canAffordWithCredit,
        needsCreditDraw,
        cargoBookValue,
        effectivePirateRisk: payment === "bill_of_exchange" ? 0 : contract.pirateRisk,
        stormLossPreview
      };
    }
    dispatchVoyage(contractId, payment, ships, insured) {
      if (this.screen !== "playing" || this.phase !== "planning") return false;
      const contract = this.contracts.find((c) => c.id === contractId && !c.dispatched);
      if (!contract) return false;
      if (this.inventory[contract.good] < contract.unitsRequired) {
        this.emit("feedback", {
          type: "bad",
          sfx: "reject_thud",
          toast: `Not enough inspected ${GOODS[contract.good].name} in warehouse!`
        });
        return false;
      }
      const quote = this.quoteVoyage(contractId, payment, ships, insured);
      if (!quote) return false;
      if (payment === "bill_of_exchange" && !quote.canUseBill) {
        this.emit("feedback", {
          type: "bad",
          sfx: "reject_thud",
          toast: "Guild Reputation must be at least 40 to issue Bills of Exchange."
        });
        return false;
      }
      if (!quote.canAffordWithCredit) {
        this.emit("feedback", {
          type: "bad",
          sfx: "reject_thud",
          toast: "Insufficient silver marks and guild credit for this charter."
        });
        return false;
      }
      this.inventory[contract.good] -= contract.unitsRequired;
      contract.dispatched = true;
      const port = PORTS[contract.portId];
      this.spendMarks(
        quote.totalUpfront,
        `Dispatch ${ships} Cog${ships > 1 ? "s" : ""} to ${port.name} (${payment === "bill_of_exchange" ? "Bill of Exchange" : "Gold Bullion"})`,
        insured ? "Charter & Marine Insurance" : "Voyage Charter Expense",
        quote.needsCreditDraw > 0
      );
      if (payment === "bill_of_exchange") {
        this.recordLedger(
          `Bill of Exchange Drawn on ${port.name}`,
          "Bills Receivable",
          "Export Sales Pending",
          contract.grossPayout
        );
      }
      const pierIndex = this.activeVoyages.length % 3;
      const stormHit = this.rng() < contract.stormRisk;
      const pirateHit = payment === "bullion" && this.rng() < contract.pirateRisk;
      const voyage = {
        id: `voyage_${this.voyageCounter++}`,
        contractId: contract.id,
        portId: contract.portId,
        good: contract.good,
        units: contract.unitsRequired,
        grossPayout: contract.grossPayout,
        cargoBookValue: quote.cargoBookValue,
        payment,
        ships,
        insured,
        insurancePremium: quote.insurancePremium,
        charterCost: quote.charterCost,
        stormRisk: contract.stormRisk,
        pirateRisk: quote.effectivePirateRisk,
        progress: 0,
        stormHit,
        stormTriggered: false,
        pirateHit,
        pirateTriggered: false,
        resolved: false,
        payoutReceived: 0,
        insuranceClaimPaid: 0,
        outcomeSummary: "",
        pierIndex
      };
      this.activeVoyages.push(voyage);
      this.emit("voyage_dispatched", voyage);
      this.emit("feedback", {
        type: "good",
        sfx: "harbor_bell",
        worldText: `${ships} Cog${ships > 1 ? "s" : ""} -> ${port.name}`,
        toast: `Dispatched ${ships} cog${ships > 1 ? "s" : ""} to ${port.name}${insured ? " (Insured)" : " (Uninsured)"}.`
      });
      this.emit("change", this.getSnapshot());
      return true;
    }
    borrowCredit(amount) {
      if (this.screen !== "playing" || this.phase !== "planning") return false;
      const headroom = this.getCreditLimit() - this.creditDebt;
      const draw = Math.min(Math.max(0, Math.round(amount)), headroom);
      if (draw <= 0) return false;
      this.creditDebt += draw;
      this.cash += draw;
      this.recordLedger(
        "Credit Line Drawn (L\xFCbeck Bank)",
        "Silver Coin",
        "Bank Credit Payable",
        draw,
        true
      );
      this.emit("feedback", {
        type: "bad",
        sfx: "quill",
        toast: `Drew ${draw} Mk from L\xFCbeck Banking House (red-ink debt).`
      });
      this.emit("change", this.getSnapshot());
      return true;
    }
    repayCredit(amount) {
      if (this.screen !== "playing" || this.phase !== "planning") return false;
      const pay = Math.min(Math.max(0, Math.round(amount)), this.creditDebt, this.cash);
      if (pay <= 0) return false;
      this.creditDebt -= pay;
      this.cash -= pay;
      this.recordLedger(
        "Bank Credit Repaid",
        "Bank Credit Payable",
        "Silver Coin",
        pay,
        false
      );
      this.emit("feedback", {
        type: "good",
        sfx: "coin_clink",
        toast: `Repaid ${pay} Mk of bank debt!`
      });
      this.emit("change", this.getSnapshot());
      return true;
    }
    spendMarks(amount, description, debitAccount, warnIfCredit) {
      const cost = Math.round(amount);
      if (cost <= 0) return;
      if (this.cash >= cost) {
        this.cash -= cost;
        this.recordLedger(description, debitAccount, "Silver Coin", cost, warnIfCredit && this.creditDebt > 0);
      } else {
        const shortfall = cost - this.cash;
        this.cash = 0;
        this.creditDebt += shortfall;
        this.recordLedger(
          `${description} (Credit Draw ${shortfall} Mk)`,
          debitAccount,
          "Bank Credit Payable",
          cost,
          true
        );
      }
    }
    startSailingSeason() {
      if (this.screen !== "playing" || this.phase !== "planning") return;
      this.phase = "sailing";
      this.emit("feedback", {
        type: "good",
        sfx: "harbor_bell",
        toast: this.activeVoyages.length > 0 ? `Season ${this.season} fleet sets sail across the Baltic & North Sea!` : `Season ${this.season} closes without outbound voyages.`
      });
      this.emit("change", this.getSnapshot());
      if (this.activeVoyages.length === 0) {
        this.finishSailingSeason();
      }
    }
    step(dtSeconds) {
      if (this.paused || this.screen !== "playing" || this.phase !== "sailing") return;
      const voyageDuration = 4;
      let allResolved = true;
      for (const v of this.activeVoyages) {
        if (v.resolved) continue;
        v.progress = Math.min(1, v.progress + dtSeconds / voyageDuration);
        if (v.stormHit && !v.stormTriggered && v.progress >= 0.38) {
          v.stormTriggered = true;
          this.emit("voyage_storm", v);
        }
        if (v.pirateHit && !v.pirateTriggered && v.progress >= 0.66) {
          v.pirateTriggered = true;
          this.emit("voyage_pirates", v);
        }
        if (v.progress >= 1) {
          this.resolveVoyage(v);
        } else {
          allResolved = false;
        }
      }
      if (allResolved) {
        this.finishSailingSeason();
      }
    }
    resolveVoyage(v) {
      v.resolved = true;
      const port = PORTS[v.portId];
      let payout = v.grossPayout;
      let insurancePaid = 0;
      let salvagePenalty = 0;
      const notes = [];
      if (v.stormHit) {
        if (v.ships === 1) {
          if (v.insured) {
            payout = 0;
            insurancePaid = Math.round(v.cargoBookValue * 0.85);
            notes.push(`North Sea storm wrecked cog; underwriters paid ${insurancePaid} Mk`);
          } else {
            payout = 0;
            salvagePenalty = 35;
            notes.push("Uninsured single cog lost in North Sea storm! (-35 Mk salvage)");
          }
        } else if (v.ships === 2) {
          payout = Math.round(v.grossPayout * 0.55);
          if (v.insured) {
            insurancePaid = Math.round(v.cargoBookValue * 0.42);
            notes.push(`Storm damaged 1 of 2 cogs; convoy & insurance saved ${payout + insurancePaid} Mk`);
          } else {
            notes.push(`Storm damaged 1 of 2 cogs; pooled vessel delivered ${payout} Mk`);
          }
        } else {
          payout = Math.round(v.grossPayout * 0.72);
          if (v.insured) {
            insurancePaid = Math.round(v.cargoBookValue * 0.3);
            notes.push(`3-cog convoy weathered storm; insurance & fleet saved ${payout + insurancePaid} Mk`);
          } else {
            notes.push(`3-cog convoy absorbed storm; delivered ${payout} Mk`);
          }
        }
      }
      if (v.pirateHit && payout > 0) {
        const stolen = Math.round(payout * 0.62);
        payout -= stolen;
        notes.push(`Baltic pirates seized ${stolen} Mk of Gold Bullion!`);
      }
      const totalInflow = payout + insurancePaid;
      v.payoutReceived = payout;
      v.insuranceClaimPaid = insurancePaid;
      if (totalInflow > 0) {
        this.cash += totalInflow;
        this.reputation = Math.min(100, this.reputation + (v.payment === "bill_of_exchange" ? 4 : 2));
        this.recordLedger(
          `${port.name} ${v.payment === "bill_of_exchange" ? "Bill Settled" : "Voyage Return"}`,
          "Silver Coin",
          v.payment === "bill_of_exchange" ? "Bills Receivable" : "Voyage Revenue",
          totalInflow,
          false
        );
      }
      if (salvagePenalty > 0) {
        this.reputation = Math.max(0, this.reputation - 5);
        this.spendMarks(
          salvagePenalty,
          `Uninsured Shipwreck Salvage (${port.name})`,
          "Storm Loss Expense",
          true
        );
      }
      v.outcomeSummary = notes.length > 0 ? notes.join(" ") : `Smooth voyage to ${port.name}! Settled +${totalInflow} Mk.`;
      this.emit("voyage_resolved", v);
      this.emit("feedback", {
        type: totalInflow > 0 && salvagePenalty === 0 ? "good" : "bad",
        sfx: totalInflow > 0 && salvagePenalty === 0 ? "coin_clink" : "storm_waves",
        worldText: salvagePenalty > 0 ? `WRECKED! -${salvagePenalty} Mk` : `+${totalInflow} Mk Settled`,
        toast: v.outcomeSummary
      });
    }
    finishSailingSeason() {
      if (this.creditDebt > 0) {
        const interest = Math.max(5, Math.round(this.creditDebt * 0.1));
        this.creditDebt += interest;
        this.recordLedger(
          `Bank Credit Interest (10%)`,
          "Interest Expense",
          "Bank Credit Payable",
          interest,
          true
        );
      }
      const upkeep = 18;
      this.spendMarks(upkeep, "L\xFCbeck Warehouse & Wharf Upkeep", "Harbor Upkeep Expense", this.creditDebt > 0);
      if (this.checkBankruptcy()) {
        this.emit("change", this.getSnapshot());
        return;
      }
      const equity = this.getNetEquity();
      if (equity >= this.targetEquity && this.reputation >= this.targetReputation) {
        this.phase = "victory";
        this.screen = "gameover";
        this.endReason = `Your L\xFCbeck merchant house reached ${equity} Marks Net Equity and ${Math.round(this.reputation)} Guild Standing, earning a seat on the Hanseatic Kontor Council!`;
        this.emit("feedback", { type: "good", sfx: "victory_chime" });
        this.emit("change", this.getSnapshot());
        return;
      }
      if (this.season >= this.maxSeasons) {
        if (equity >= 800 && this.creditDebt <= this.getCreditLimit()) {
          this.phase = "victory";
          this.screen = "gameover";
          this.endReason = `After 8 seasons of Baltic trade, your house stands solvent with ${equity} Marks Net Equity and ${Math.round(this.reputation)} Guild Standing!`;
          this.emit("feedback", { type: "good", sfx: "victory_chime" });
        } else {
          this.phase = "bankruptcy";
          this.screen = "gameover";
          this.endReason = `Season 8 ended with ${equity} Marks Net Equity (short of the 800 Mk Hanseatic charter threshold). Balance guild quality, bills of exchange, and insurance to prosper!`;
          this.emit("feedback", { type: "bad", sfx: "reject_thud" });
        }
        this.emit("change", this.getSnapshot());
        return;
      }
      this.season += 1;
      this.activeVoyages = [];
      this.phase = "planning";
      this.generateSeasonContent();
      const nextEvt = this.getCurrentEvent();
      if (nextEvt.isDevaluation) {
        this.emit("feedback", {
          type: "bad",
          sfx: "harbor_bell",
          toast: `${nextEvt.title} Rely on Bills of Exchange & Guild Credit!`
        });
      }
      this.emit("change", this.getSnapshot());
    }
    checkBankruptcy() {
      if (this.creditDebt > this.getCreditLimit()) {
        this.phase = "bankruptcy";
        this.screen = "gameover";
        this.endReason = `Red-ink debt (${Math.round(this.creditDebt)} Mk) exceeded your L\xFCbeck Guild credit limit (${this.getCreditLimit()} Mk). Creditors sealed the warehouse\u2014pool multi-ship risk and buy marine insurance to stay solvent!`;
        this.emit("feedback", { type: "bad", sfx: "storm_waves" });
        return true;
      }
      return false;
    }
  };

  // src/ui.ts
  var ParchmentUI = class {
    economy;
    sound;
    activeTab = "inspect";
    collapsed = false;
    lastPhase = "planning";
    voyageDrafts = /* @__PURE__ */ new Map();
    topHud = document.getElementById("top-hud");
    eventRibbon = document.getElementById("event-ribbon");
    workspaceRow = document.getElementById("workspace-row");
    stockStrip = document.getElementById("stock-strip");
    folioPanel = document.getElementById("folio-panel");
    folioBody = document.getElementById("folio-body");
    footerStatus = document.getElementById("footer-status");
    btnSailSeason = document.getElementById("btn-sail-season");
    btnMute = document.getElementById("btn-mute");
    btnCollapse = document.getElementById("btn-collapse");
    titleModal = document.getElementById("title-modal");
    btnStart = document.getElementById("btn-start-game");
    endModal = document.getElementById("end-modal");
    endModalContent = document.getElementById("end-modal-content");
    toastArea = document.getElementById("toast-area");
    hudSeason = document.getElementById("hud-season");
    hudCash = document.getElementById("hud-cash");
    hudDebtBox = document.getElementById("hud-debt-box");
    hudDebt = document.getElementById("hud-debt");
    hudRep = document.getElementById("hud-rep");
    hudEquity = document.getElementById("hud-equity");
    badgeInspect = document.getElementById("badge-inspect");
    badgeVoyages = document.getElementById("badge-voyages");
    constructor(economy, sound) {
      this.economy = economy;
      this.sound = sound;
      this.bindStaticEvents();
      this.economy.on("change", (snap) => this.render(snap));
      this.economy.on("feedback", (fb) => {
        if (fb.sfx) this.sound.play(fb.sfx);
        if (fb.toast) this.showToast(fb.toast, fb.type === "bad");
      });
      this.render(this.economy.getSnapshot());
    }
    bindStaticEvents() {
      this.btnStart.addEventListener("click", () => {
        this.sound.unlockAndStartMusic();
        this.sound.play("wax_seal");
        this.economy.startGame();
      });
      this.btnMute.addEventListener("click", () => {
        this.sound.unlockAndStartMusic();
        const muted = this.sound.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.btnCollapse.addEventListener("click", () => {
        this.collapsed = !this.collapsed;
        this.folioPanel.classList.toggle("collapsed", this.collapsed);
        this.btnCollapse.textContent = this.collapsed ? "\u25B4" : "\u25BE";
      });
      this.btnSailSeason.addEventListener("click", () => {
        this.sound.unlockAndStartMusic();
        this.economy.startSailingSeason();
      });
      document.querySelectorAll(".folio-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tab = btn.dataset.tab;
          if (tab) this.openTab(tab);
        });
      });
    }
    openTab(tab) {
      this.activeTab = tab;
      this.collapsed = false;
      this.folioPanel.classList.remove("collapsed");
      this.btnCollapse.textContent = "\u25BE";
      this.sound.play("quill", 0.45);
      this.render(this.economy.getSnapshot());
    }
    getDraft(contractId, snap) {
      let draft = this.voyageDrafts.get(contractId);
      if (!draft) {
        draft = {
          payment: snap.reputation >= 40 ? "bill_of_exchange" : "bullion",
          ships: 2,
          insured: true
        };
        this.voyageDrafts.set(contractId, draft);
      }
      if (draft.payment === "bill_of_exchange" && snap.reputation < 40) {
        draft.payment = "bullion";
      }
      return draft;
    }
    showToast(message, isBad) {
      const el = document.createElement("div");
      el.className = `toast${isBad ? " bad" : ""}`;
      el.textContent = message;
      this.toastArea.appendChild(el);
      while (this.toastArea.children.length > 3) {
        this.toastArea.firstChild?.remove();
      }
      window.setTimeout(() => {
        el.remove();
      }, 4200);
    }
    render(snap) {
      const isPlaying = snap.screen === "playing";
      if (snap.phase !== this.lastPhase) {
        if (snap.phase === "sailing") {
          this.collapsed = true;
          this.folioPanel.classList.add("collapsed");
          this.btnCollapse.textContent = "\u25B4";
        } else if (snap.phase === "planning") {
          this.collapsed = false;
          this.folioPanel.classList.remove("collapsed");
          this.btnCollapse.textContent = "\u25BE";
          this.activeTab = "inspect";
        }
        this.lastPhase = snap.phase;
      }
      this.titleModal.classList.toggle("hidden", snap.screen !== "title");
      this.topHud.style.display = isPlaying ? "flex" : "none";
      this.eventRibbon.style.display = isPlaying ? "block" : "none";
      this.workspaceRow.style.display = isPlaying ? "flex" : "none";
      this.hudSeason.textContent = `${snap.season} / ${snap.maxSeasons}`;
      this.hudCash.textContent = `${snap.cash} Mk`;
      this.hudDebt.textContent = `${snap.creditDebt} / ${snap.creditLimit}`;
      this.hudRep.textContent = `${snap.reputation} / ${snap.targetReputation}`;
      this.hudEquity.textContent = `${snap.netEquity} / ${snap.targetEquity}`;
      const hasDebt = snap.creditDebt > 0;
      this.hudDebtBox.classList.toggle("debt-pulse", hasDebt);
      this.folioPanel.classList.toggle("debt-alert", snap.creditDebt >= snap.creditLimit * 0.65);
      this.eventRibbon.classList.toggle("alert", snap.devaluationActive);
      this.eventRibbon.innerHTML = `<strong>${snap.currentEvent.title}:</strong> ${snap.currentEvent.description}`;
      this.stockStrip.innerHTML = GOOD_ORDER.map((g) => {
        const m = GOODS[g];
        return `<div class="stock-item"><img src="${m.sprite}" alt="${m.name}" /><span>${m.name.split(" ")[1] || m.name}: ${snap.inventory[g]}</span></div>`;
      }).join("");
      const pendingInspections = snap.pendingBatches.filter((b) => b.status === "pending").length;
      const openContracts = snap.contracts.filter((c) => !c.dispatched).length;
      this.badgeInspect.textContent = String(pendingInspections);
      this.badgeInspect.style.display = pendingInspections > 0 ? "inline-flex" : "none";
      this.badgeVoyages.textContent = String(openContracts);
      this.badgeVoyages.style.display = openContracts > 0 ? "inline-flex" : "none";
      document.querySelectorAll(".folio-tab").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tab === this.activeTab);
      });
      if (snap.phase === "sailing") {
        this.footerStatus.textContent = `Cogs at sea (${snap.activeVoyages.length} active voyage${snap.activeVoyages.length === 1 ? "" : "s"})...`;
        this.btnSailSeason.disabled = true;
        this.btnSailSeason.textContent = "Sailing...";
      } else {
        const dispatched = snap.activeVoyages.length;
        this.footerStatus.textContent = dispatched > 0 ? `${dispatched} voyage${dispatched > 1 ? "s" : ""} ready at the piers.` : pendingInspections > 0 ? `${pendingInspections} apprentice batch${pendingInspections > 1 ? "es" : ""} awaiting seal.` : "Dispatch cogs or advance season.";
        this.btnSailSeason.disabled = false;
        this.btnSailSeason.textContent = dispatched > 0 ? `Sail Season (${dispatched})` : "End Season";
      }
      if (this.activeTab === "inspect") {
        this.renderInspectTab(snap);
      } else if (this.activeTab === "voyages") {
        this.renderVoyagesTab(snap);
      } else {
        this.renderLedgerTab(snap);
      }
      if (snap.screen === "gameover") {
        this.renderEndModal(snap);
        this.endModal.classList.remove("hidden");
      } else {
        this.endModal.classList.add("hidden");
      }
    }
    renderInspectTab(snap) {
      const pending = snap.pendingBatches.filter((b) => b.status === "pending");
      if (pending.length === 0) {
        this.folioBody.innerHTML = `
        <div class="card">
          <h3 class="card-title">All Season ${snap.season} Goods Inspected</h3>
          <p class="card-sub">Your L\xFCbeck guild seal has been applied to every apprentice delivery. Open the <strong>Voyages</strong> tab to charter cogs for Bruges, Bergen, Novgorod, or London.</p>
          <div class="card-actions">
            <button class="btn-sage" id="btn-go-voyages">Open Voyages</button>
          </div>
        </div>
      `;
        this.folioBody.querySelector("#btn-go-voyages")?.addEventListener("click", () => this.openTab("voyages"));
        return;
      }
      this.folioBody.innerHTML = pending.map((b) => {
        const meta = GOODS[b.good];
        return `
        <div class="card">
          <div class="card-head">
            <img class="card-icon" src="${meta.sprite}" alt="${meta.name}" />
            <div>
              <h3 class="card-title">${b.units} ${meta.name} (${meta.baseValue * b.units} Mk)</h3>
              <p class="card-sub">Apprentice: ${b.apprenticeName}</p>
            </div>
          </div>
          <div class="inspect-note">\u201C${b.inspectionNote}\u201D</div>
          <div class="card-actions">
            <button class="btn-sage" data-inspect="approve" data-id="${b.id}" ${snap.phase !== "planning" ? "disabled" : ""}>Approve Seal</button>
            <button class="btn-ink" data-inspect="rework" data-id="${b.id}" ${snap.phase !== "planning" ? "disabled" : ""}>Rework (-12 Mk)</button>
          </div>
        </div>
      `;
      }).join("");
      this.folioBody.querySelectorAll("[data-inspect]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          const decision = btn.dataset.inspect;
          this.economy.inspectBatch(id, decision);
        });
      });
    }
    renderVoyagesTab(snap) {
      const html = snap.contracts.map((c) => {
        const port = PORTS[c.portId];
        const meta = GOODS[c.good];
        const stock = snap.inventory[c.good];
        const hasStock = stock >= c.unitsRequired;
        const draft = this.getDraft(c.id, snap);
        const quote = this.economy.quoteVoyage(c.id, draft.payment, draft.ships, draft.insured);
        if (c.dispatched) {
          return `
            <div class="card" style="opacity:0.78;">
              <div class="card-head">
                <img class="card-icon" src="${meta.sprite}" alt="${meta.name}" />
                <div>
                  <h3 class="card-title">${port.name} \xB7 Dispatched</h3>
                  <p class="card-sub">${c.unitsRequired} ${meta.name} loaded at the pier. Click <strong>Sail Season</strong> to depart!</p>
                </div>
              </div>
            </div>
          `;
        }
        const stormPct = Math.round(c.stormRisk * 100);
        const piratePct = Math.round(quote.effectivePirateRisk * 100);
        const isDangerSingle = draft.ships === 1 && !draft.insured;
        return `
          <div class="card">
            <div class="card-head">
              <img class="card-icon" src="${meta.sprite}" alt="${meta.name}" />
              <div>
                <h3 class="card-title">${port.name} \xB7 +${c.grossPayout} Mk</h3>
                <p class="card-sub">Needs ${c.unitsRequired} ${meta.name} (In stock: ${stock}) \xB7 ${port.region}</p>
              </div>
            </div>
            <div class="risk-row">
              <span class="pill ${stormPct >= 40 ? "danger" : ""}">Storm: ${stormPct}%</span>
              <span class="pill ${piratePct > 0 ? "danger" : "safe"}">Piracy: ${piratePct}%</span>
              <span class="pill ${isDangerSingle ? "danger" : "safe"}">${quote.stormLossPreview}</span>
            </div>

            <div class="option-group">
              <span class="option-label">Settlement Method</span>
              <div class="segmented">
                <button class="seg-btn ${draft.payment === "bill_of_exchange" ? "selected" : ""}" data-draft-pay="bill_of_exchange" data-id="${c.id}" ${!quote.canUseBill ? "disabled" : ""}>
                  Bill of Exchange${quote.canUseBill ? ` (${quote.billFee} Mk)` : " (40+ Rep)"}
                </button>
                <button class="seg-btn ${draft.payment === "bullion" ? snap.devaluationActive ? "warn-selected" : "selected" : ""}" data-draft-pay="bullion" data-id="${c.id}">
                  Gold Bullion${snap.devaluationActive ? ` (+${quote.bullionSurcharge} Deval!)` : " (Pirate Risk)"}
                </button>
              </div>
            </div>

            <div class="option-group">
              <span class="option-label">Fleet Risk Pooling &amp; Marine Insurance</span>
              <div class="segmented">
                <button class="seg-btn ${draft.ships === 1 ? isDangerSingle ? "warn-selected" : "selected" : ""}" data-draft-ships="1" data-id="${c.id}">1 Cog (15)</button>
                <button class="seg-btn ${draft.ships === 2 ? "selected" : ""}" data-draft-ships="2" data-id="${c.id}">2 Cogs (28)</button>
                <button class="seg-btn ${draft.ships === 3 ? "selected" : ""}" data-draft-ships="3" data-id="${c.id}">3 Cogs (40)</button>
                <button class="seg-btn ${draft.insured ? "selected" : ""}" data-draft-ins="toggle" data-id="${c.id}">
                  ${draft.insured ? `Insured (${quote.insurancePremium})` : "Uninsured"}
                </button>
              </div>
            </div>

            <div class="card-actions">
              <button class="btn-wax" data-dispatch="${c.id}" ${!hasStock || !quote.canAffordWithCredit || snap.phase !== "planning" ? "disabled" : ""}>
                ${!hasStock ? `Need ${meta.name}` : `Dispatch (${quote.totalUpfront} Mk${quote.needsCreditDraw > 0 ? ` \xB7 ${quote.needsCreditDraw} Credit` : ""})`}
              </button>
            </div>
          </div>
        `;
      }).join("");
      this.folioBody.innerHTML = html;
      this.folioBody.querySelectorAll("[data-draft-pay]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const d = this.getDraft(btn.dataset.id, snap);
          d.payment = btn.dataset.draftPay;
          this.sound.play("quill", 0.4);
          this.render(this.economy.getSnapshot());
        });
      });
      this.folioBody.querySelectorAll("[data-draft-ships]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const d = this.getDraft(btn.dataset.id, snap);
          d.ships = Number(btn.dataset.draftShips);
          this.sound.play("quill", 0.4);
          this.render(this.economy.getSnapshot());
        });
      });
      this.folioBody.querySelectorAll("[data-draft-ins]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const d = this.getDraft(btn.dataset.id, snap);
          d.insured = !d.insured;
          this.sound.play("quill", 0.4);
          this.render(this.economy.getSnapshot());
        });
      });
      this.folioBody.querySelectorAll("[data-dispatch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.dispatch;
          const d = this.getDraft(id, snap);
          this.economy.dispatchVoyage(id, d.payment, d.ships, d.insured);
        });
      });
    }
    renderLedgerTab(snap) {
      const totalAssets = snap.cash + snap.inventoryValue + snap.billsReceivable + snap.fleetValue;
      const headroom = Math.max(0, snap.creditLimit - snap.creditDebt);
      this.folioBody.innerHTML = `
      <div class="ledger-grid">
        <div class="ledger-col">
          <h4>Assets (Dr.)</h4>
          <div class="ledger-line"><span>Silver Coin</span><span>${snap.cash} Mk</span></div>
          <div class="ledger-line"><span>Warehouse Goods</span><span>${snap.inventoryValue} Mk</span></div>
          <div class="ledger-line"><span>Bills Receivable</span><span>${snap.billsReceivable} Mk</span></div>
          <div class="ledger-line"><span>Wharf &amp; Cogs</span><span>${snap.fleetValue} Mk</span></div>
          <div class="ledger-line total"><span>Total Assets</span><span>${totalAssets} Mk</span></div>
        </div>
        <div class="ledger-col">
          <h4>Liabilities &amp; Equity (Cr.)</h4>
          <div class="ledger-line ${snap.creditDebt > 0 ? "debt-pulse" : ""}" style="padding:2px 4px;">
            <span>Bank Debt</span><span>${snap.creditDebt} Mk</span>
          </div>
          <div class="ledger-line"><span>Credit Limit</span><span>${snap.creditLimit} Mk</span></div>
          <div class="ledger-line"><span>Interest Rate</span><span>10% / season</span></div>
          <div class="ledger-line"><span>Net Equity</span><span>${snap.netEquity} Mk</span></div>
          <div class="ledger-line total"><span>Balanced Total</span><span>${snap.creditDebt + snap.netEquity} Mk</span></div>
        </div>
      </div>

      <div class="card">
        <div class="option-label">L\xFCbeck Banking House Credit Line (Headroom: ${headroom} Mk)</div>
        <div class="card-actions">
          <button class="btn-ink" id="btn-borrow-50" ${headroom < 10 || snap.phase !== "planning" ? "disabled" : ""}>Borrow 50 Mk</button>
          <button class="btn-sage" id="btn-repay-50" ${snap.creditDebt <= 0 || snap.cash <= 0 || snap.phase !== "planning" ? "disabled" : ""}>Repay 50 Mk</button>
        </div>
      </div>

      <div class="card">
        <div class="option-label">Double-Entry Journal (Latest Entries)</div>
        <div class="journal-list">
          ${snap.ledger.slice(0, 10).map(
        (e) => `
            <div class="journal-entry ${e.isWarning ? "red-ink" : ""}">
              <span><strong>S${e.season}</strong> ${e.description}<br/><small>Dr. ${e.debitAccount} / Cr. ${e.creditAccount}</small></span>
              <span style="white-space:nowrap;">${e.amount} Mk</span>
            </div>
          `
      ).join("")}
        </div>
      </div>
    `;
      this.folioBody.querySelector("#btn-borrow-50")?.addEventListener("click", () => this.economy.borrowCredit(50));
      this.folioBody.querySelector("#btn-repay-50")?.addEventListener("click", () => this.economy.repayCredit(50));
    }
    renderEndModal(snap) {
      const isWin = snap.phase === "victory";
      this.endModalContent.innerHTML = `
      <img src="assets/sprites/merchant.png" alt="Lubeck Merchant" class="title-crest" />
      <h2 class="scroll-title" style="color:${isWin ? "var(--sage)" : "var(--crimson)"};">
        ${isWin ? "Hanseatic Kontor Master!" : "Counting House Bankrupt"}
      </h2>
      <p class="scroll-subtitle">${snap.endReason}</p>
      <div class="ledger-grid" style="text-align:left; margin-bottom:16px;">
        <div class="ledger-col">
          <h4>Final Standing</h4>
          <div class="ledger-line"><span>Seasons Completed</span><span>${snap.season} / ${snap.maxSeasons}</span></div>
          <div class="ledger-line"><span>Guild Reputation</span><span>${snap.reputation}</span></div>
        </div>
        <div class="ledger-col">
          <h4>Final Balance</h4>
          <div class="ledger-line"><span>Net Equity</span><span>${snap.netEquity} Mk</span></div>
          <div class="ledger-line ${snap.creditDebt > 0 ? "debt-pulse" : ""}"><span>Bank Debt</span><span>${snap.creditDebt} Mk</span></div>
        </div>
      </div>
      <button class="btn-wax start-cta" id="btn-restart-game">Open New Ledger</button>
    `;
      this.endModalContent.querySelector("#btn-restart-game")?.addEventListener("click", () => {
        this.voyageDrafts.clear();
        this.activeTab = "inspect";
        this.sound.play("wax_seal");
        this.economy.reset(true);
      });
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const economy = new GuildEconomy();
    const sound = new SoundController();
    void sound.preload();
    const ui = new ParchmentUI(economy, sound);
    const unlockOnce = () => {
      sound.unlockAndStartMusic();
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
    };
    window.addEventListener("pointerdown", unlockOnce, { passive: true });
    window.addEventListener("keydown", unlockOnce, { passive: true });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#23333d",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: []
    };
    const game = new import_phaser2.default.Game(config);
    game.scene.add("HarborScene", HarborScene, true, {
      economy,
      onOpenTab: (tab) => ui.openTab(tab)
    });
    game.events.once("ready", () => {
      game.canvas?.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
      });
    });
    window.game = {
      get state() {
        return economy.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          economy.step(dt);
        }
      },
      pause() {
        economy.paused = true;
      },
      resume() {
        economy.paused = false;
      },
      startGame() {
        economy.startGame();
      },
      restartGame() {
        economy.reset(true);
      },
      inspectBatch(batchId, decision) {
        economy.inspectBatch(batchId, decision);
      },
      dispatchVoyage(contractId, payment, ships, insured) {
        return economy.dispatchVoyage(contractId, payment, ships, insured);
      },
      sailSeason() {
        economy.startSailingSeason();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXBQSk9ROS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvSGFyYm9yU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBIYXJib3JTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0hhcmJvclNjZW5lJztcbmltcG9ydCB7IEd1aWxkRWNvbm9teSB9IGZyb20gJy4vc2ltJztcbmltcG9ydCB7IEZsZWV0U2l6ZSwgUGF5bWVudE1ldGhvZCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgUGFyY2htZW50VUkgfSBmcm9tICcuL3VpJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgfVxuXG4gIGNvbnN0IGVjb25vbXkgPSBuZXcgR3VpbGRFY29ub215KCk7XG4gIGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kQ29udHJvbGxlcigpO1xuICB2b2lkIHNvdW5kLnByZWxvYWQoKTtcblxuICBjb25zdCB1aSA9IG5ldyBQYXJjaG1lbnRVSShlY29ub215LCBzb3VuZCk7XG5cbiAgLy8gVW5sb2NrIFdlYkF1ZGlvIG9uIGZpcnN0IGdlc3R1cmUgYW55d2hlcmVcbiAgY29uc3QgdW5sb2NrT25jZSA9ICgpID0+IHtcbiAgICBzb3VuZC51bmxvY2tBbmRTdGFydE11c2ljKCk7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgdW5sb2NrT25jZSk7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB1bmxvY2tPbmNlKTtcbiAgfTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgdW5sb2NrT25jZSwgeyBwYXNzaXZlOiB0cnVlIH0pO1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHVubG9ja09uY2UsIHsgcGFzc2l2ZTogdHJ1ZSB9KTtcblxuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMjMzMzNkJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbXSxcbiAgfTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG4gIGdhbWUuc2NlbmUuYWRkKCdIYXJib3JTY2VuZScsIEhhcmJvclNjZW5lLCB0cnVlLCB7XG4gICAgZWNvbm9teSxcbiAgICBvbk9wZW5UYWI6ICh0YWI6ICdpbnNwZWN0JyB8ICd2b3lhZ2VzJyB8ICdsZWRnZXInKSA9PiB1aS5vcGVuVGFiKHRhYiksXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGRlYnVnL3BsYXl0ZXN0IGhhbmRsZVxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gZWNvbm9teS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIGVjb25vbXkuc3RlcChkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIGVjb25vbXkucGF1c2VkID0gdHJ1ZTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIGVjb25vbXkucGF1c2VkID0gZmFsc2U7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBlY29ub215LnN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgcmVzdGFydEdhbWUoKSB7XG4gICAgICBlY29ub215LnJlc2V0KHRydWUpO1xuICAgIH0sXG4gICAgaW5zcGVjdEJhdGNoKGJhdGNoSWQ6IHN0cmluZywgZGVjaXNpb246ICdhcHByb3ZlJyB8ICdyZXdvcmsnKSB7XG4gICAgICBlY29ub215Lmluc3BlY3RCYXRjaChiYXRjaElkLCBkZWNpc2lvbik7XG4gICAgfSxcbiAgICBkaXNwYXRjaFZveWFnZShcbiAgICAgIGNvbnRyYWN0SWQ6IHN0cmluZyxcbiAgICAgIHBheW1lbnQ6IFBheW1lbnRNZXRob2QsXG4gICAgICBzaGlwczogRmxlZXRTaXplLFxuICAgICAgaW5zdXJlZDogYm9vbGVhblxuICAgICkge1xuICAgICAgcmV0dXJuIGVjb25vbXkuZGlzcGF0Y2hWb3lhZ2UoY29udHJhY3RJZCwgcGF5bWVudCwgc2hpcHMsIGluc3VyZWQpO1xuICAgIH0sXG4gICAgc2FpbFNlYXNvbigpIHtcbiAgICAgIGVjb25vbXkuc3RhcnRTYWlsaW5nU2Vhc29uKCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ3F1aWxsJ1xuICB8ICd3YXhfc2VhbCdcbiAgfCAnY29pbl9jbGluaydcbiAgfCAnaGFyYm9yX2JlbGwnXG4gIHwgJ3N0b3JtX3dhdmVzJ1xuICB8ICdyZWplY3RfdGh1ZCdcbiAgfCAndmljdG9yeV9jaGltZSc7XG5cbmV4cG9ydCBjbGFzcyBTb3VuZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdiYWx0aWNfZ3VpbGRfbGVkZ2VyX211dGUnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JhbHRpY19iZ20ubXAzJyxcbiAgICAgIHF1aWxsOiAnYXNzZXRzL2F1ZGlvL3F1aWxsLndhdicsXG4gICAgICB3YXhfc2VhbDogJ2Fzc2V0cy9hdWRpby93YXhfc2VhbC53YXYnLFxuICAgICAgY29pbl9jbGluazogJ2Fzc2V0cy9hdWRpby9jb2luX2NsaW5rLndhdicsXG4gICAgICBoYXJib3JfYmVsbDogJ2Fzc2V0cy9hdWRpby9oYXJib3JfYmVsbC53YXYnLFxuICAgICAgc3Rvcm1fd2F2ZXM6ICdhc3NldHMvYXVkaW8vc3Rvcm1fd2F2ZXMud2F2JyxcbiAgICAgIHJlamVjdF90aHVkOiAnYXNzZXRzL2F1ZGlvL3JlamVjdF90aHVkLndhdicsXG4gICAgICB2aWN0b3J5X2NoaW1lOiAnYXNzZXRzL2F1ZGlvL3ZpY3RvcnlfY2hpbWUud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydE11c2ljKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSB7XG4gICAgICB0aGlzLnVubG9ja2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjc1KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5leHQgPSAhdGhpcy5hdWRpby5pc011dGVkKCk7XG4gICAgdGhpcy5hdWRpby5zZXRNdXRlZChuZXh0KTtcbiAgICByZXR1cm4gbmV4dDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdPT0RTLCBQT1JUUyB9IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IHsgR3VpbGRFY29ub215IH0gZnJvbSAnLi4vc2ltJztcbmltcG9ydCB7IEFjdGl2ZVZveWFnZSwgRm9saW9UYWIsIEdvb2RUeXBlLCBQb3J0SWQsIFNpbVNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgUGllckFuY2hvciB7XG4gIG54OiBudW1iZXI7XG4gIG55OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBWb3lhZ2VWaXN1YWwge1xuICB2b3lhZ2VJZDogc3RyaW5nO1xuICBzaGlwczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW107XG4gIHJvdXRlTGluZTogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBzdG9ybVNwcml0ZT86IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbn1cblxuY29uc3QgUElFUl9BTkNIT1JTOiBQaWVyQW5jaG9yW10gPSBbXG4gIHsgbng6IDAuNDQsIG55OiAwLjE5IH0sXG4gIHsgbng6IDAuNDEsIG55OiAwLjQ2IH0sXG4gIHsgbng6IDAuNDUsIG55OiAwLjg3IH0sXG5dO1xuXG5leHBvcnQgY2xhc3MgSGFyYm9yU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGVjb25vbXkhOiBHdWlsZEVjb25vbXk7XG4gIHByaXZhdGUgb25PcGVuVGFiITogKHRhYjogRm9saW9UYWIpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBiZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBtZXJjaGFudCE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBpZGxlQ29nczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBzdG9ja0ljb25zOiBQYXJ0aWFsPFJlY29yZDxHb29kVHlwZSwgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPj4gPSB7fTtcbiAgcHJpdmF0ZSBwb3J0TGFiZWxzOiBQYXJ0aWFsPFJlY29yZDxQb3J0SWQsIFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI+PiA9IHt9O1xuICBwcml2YXRlIGhvdHNwb3RCYWRnZXM6IHtcbiAgICBpbnNwZWN0PzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgICBpbnNwZWN0Q291bnRUZXh0PzogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gICAgbGVkZ2VyPzogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgICBsZWRnZXJCZz86IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgfSA9IHt9O1xuICBwcml2YXRlIHdhdmVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB2b3lhZ2VWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIFZveWFnZVZpc3VhbD4oKTtcblxuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIGJnUmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNzIwIH07XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdIYXJib3JTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdChkYXRhOiB7IGVjb25vbXk6IEd1aWxkRWNvbm9teTsgb25PcGVuVGFiOiAodGFiOiBGb2xpb1RhYikgPT4gdm9pZCB9KTogdm9pZCB7XG4gICAgdGhpcy5lY29ub215ID0gZGF0YS5lY29ub215O1xuICAgIHRoaXMub25PcGVuVGFiID0gZGF0YS5vbk9wZW5UYWI7XG4gICAgdGhpcy5pZGxlQ29ncyA9IFtdO1xuICAgIHRoaXMuc3RvY2tJY29ucyA9IHt9O1xuICAgIHRoaXMucG9ydExhYmVscyA9IHt9O1xuICAgIHRoaXMuaG90c3BvdEJhZGdlcyA9IHt9O1xuICAgIHRoaXMudm95YWdlVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2x1YmVja19oYXJib3InLCAnYXNzZXRzL2JhY2tncm91bmRzL2x1YmVja19oYXJib3IucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb2dfc2hpcCcsICdhc3NldHMvc3ByaXRlcy9jb2dfc2hpcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21lcmNoYW50JywgJ2Fzc2V0cy9zcHJpdGVzL21lcmNoYW50LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ29vZHNfdGltYmVyJywgJ2Fzc2V0cy9zcHJpdGVzL2dvb2RzX3RpbWJlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dvb2RzX2FtYmVyJywgJ2Fzc2V0cy9zcHJpdGVzL2dvb2RzX2FtYmVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ29vZHNfaGVycmluZycsICdhc3NldHMvc3ByaXRlcy9nb29kc19oZXJyaW5nLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ29vZHNfd29vbCcsICdhc3NldHMvc3ByaXRlcy9nb29kc193b29sLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3Rvcm1fY2xvdWQnLCAnYXNzZXRzL3Nwcml0ZXMvc3Rvcm1fY2xvdWQucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIEJhY2tncm91bmQgaGFyYm9yIHdhdGVyY29sb3JcbiAgICB0aGlzLmJnID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2x1YmVja19oYXJib3InKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gU3VidGxlIGFuaW1hdGVkIEJhbHRpYyB3YXZlIHNoaW1tZXIgbGF5ZXJcbiAgICB0aGlzLndhdmVHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG5cbiAgICAvLyBEb2NrZWQgSGFuc2VhdGljIGNvZ3Mgd2FpdGluZyBhdCB0aGUgMyB3b29kZW4gcGllcnNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgY29uc3QgY29nID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsICdjb2dfc2hpcCcpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCg1KVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgY29nLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMub25PcGVuVGFiKCd2b3lhZ2VzJykpO1xuICAgICAgdGhpcy5pZGxlQ29ncy5wdXNoKGNvZyk7XG4gICAgfVxuXG4gICAgLy8gR3VpbGQgTWVyY2hhbnQgaW5zcGVjdGluZyBsZWRnZXJzIGF0IHRoZSB0aW1iZXJlZCBMXHUwMEZDYmVjayBxdWF5XG4gICAgdGhpcy5tZXJjaGFudCA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ21lcmNoYW50JylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjg1KVxuICAgICAgLnNldERlcHRoKDgpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMubWVyY2hhbnQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5vbk9wZW5UYWIoJ2luc3BlY3QnKSk7XG5cbiAgICAvLyBXYXJlaG91c2UgcXVheSBjb21tb2RpdHkgY3JhdGVzIChzY2FsZWQgYnkgaW52ZW50b3J5IGNvdW50KVxuICAgIGNvbnN0IGdvb2RzOiBHb29kVHlwZVtdID0gWyd0aW1iZXInLCAnYW1iZXInLCAnaGVycmluZycsICd3b29sJ107XG4gICAgZm9yIChjb25zdCBnIG9mIGdvb2RzKSB7XG4gICAgICBjb25zdCBpY29uID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsIEdPT0RTW2ddLnRleHR1cmVLZXkpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCg3KVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgaWNvbi5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLm9uT3BlblRhYignaW5zcGVjdCcpKTtcbiAgICAgIHRoaXMuc3RvY2tJY29uc1tnXSA9IGljb247XG4gICAgfVxuXG4gICAgLy8gRWFzdGVybiBzZWEgZGVzdGluYXRpb24gcG9ydCBtYXJrZXJzXG4gICAgKE9iamVjdC5rZXlzKFBPUlRTKSBhcyBQb3J0SWRbXSkuZm9yRWFjaCgocG9ydElkKSA9PiB7XG4gICAgICBjb25zdCBwb3J0ID0gUE9SVFNbcG9ydElkXTtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg2KTtcbiAgICAgIGNvbnN0IHBsYXRlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIHBsYXRlLmZpbGxTdHlsZSgweGY1ZWJkNiwgMC45Mik7XG4gICAgICBwbGF0ZS5saW5lU3R5bGUoMS41LCAweDJiMWQxMiwgMC45NSk7XG4gICAgICBwbGF0ZS5maWxsUm91bmRlZFJlY3QoLTY0LCAtMTQsIDEyOCwgMjgsIDUpO1xuICAgICAgcGxhdGUuc3Ryb2tlUm91bmRlZFJlY3QoLTY0LCAtMTQsIDEyOCwgMjgsIDUpO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBwb3J0Lm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnTWVkaWV2YWxTaGFycCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgY29sb3I6ICcjMmIxZDEyJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICBjb250YWluZXIuYWRkKFtwbGF0ZSwgbGFiZWxdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTaXplKDEyOCwgMjgpO1xuICAgICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLm9uT3BlblRhYigndm95YWdlcycpKTtcbiAgICAgIHRoaXMucG9ydExhYmVsc1twb3J0SWRdID0gY29udGFpbmVyO1xuICAgIH0pO1xuXG4gICAgLy8gSW50ZXJhY3RpdmUgd29ybGQgYmFkZ2VzIG9uIExcdTAwRkNiZWNrIHF1YXkgKFdhcmVob3VzZSBJbnNwZWN0ICYgQ291bnRpbmcgSG91c2UgTGVkZ2VyKVxuICAgIHRoaXMuY3JlYXRlV29ybGRIb3RzcG90cygpO1xuXG4gICAgLy8gV2lyZSBlY29ub215IGV2ZW50c1xuICAgIGNvbnN0IG9uU3RhdGVDaGFuZ2UgPSAoc25hcDogU2ltU25hcHNob3QpID0+IHRoaXMuc3luY0Zyb21TdGF0ZShzbmFwKTtcbiAgICBjb25zdCBvblZveWFnZURpc3BhdGNoZWQgPSAodjogQWN0aXZlVm95YWdlKSA9PiB0aGlzLnNwYXduVm95YWdlVmlzdWFsKHYpO1xuICAgIGNvbnN0IG9uVm95YWdlU3Rvcm0gPSAodjogQWN0aXZlVm95YWdlKSA9PiB0aGlzLnRyaWdnZXJTdG9ybVZpc3VhbCh2KTtcbiAgICBjb25zdCBvbkZlZWRiYWNrID0gKGZiOiB7IHR5cGU6IHN0cmluZzsgd29ybGRUZXh0Pzogc3RyaW5nIH0pID0+IHtcbiAgICAgIGlmIChmYi53b3JsZFRleHQpIHtcbiAgICAgICAgY29uc3QgcHQgPSB0aGlzLm5vcm1Ub1dvcmxkKDAuMjQsIDAuNDQpO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHB0LngsIHB0LnkgLSAyNiwgZmIud29ybGRUZXh0LCBmYi50eXBlID09PSAnYmFkJyA/ICcjOWUyNDFiJyA6ICcjMmY1NDNhJyk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIHRoaXMuZWNvbm9teS5vbignY2hhbmdlJywgb25TdGF0ZUNoYW5nZSk7XG4gICAgdGhpcy5lY29ub215Lm9uKCd2b3lhZ2VfZGlzcGF0Y2hlZCcsIG9uVm95YWdlRGlzcGF0Y2hlZCk7XG4gICAgdGhpcy5lY29ub215Lm9uKCd2b3lhZ2Vfc3Rvcm0nLCBvblZveWFnZVN0b3JtKTtcbiAgICB0aGlzLmVjb25vbXkub24oJ2ZlZWRiYWNrJywgb25GZWVkYmFjayk7XG5cbiAgICAvLyBSZXNwb25zaXZlIGxheW91dFxuICAgIGNvbnN0IG9uUmVzaXplID0gKCkgPT4gdGhpcy5sYXlvdXRXb3JsZCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5lY29ub215Lm9mZignY2hhbmdlJywgb25TdGF0ZUNoYW5nZSk7XG4gICAgICB0aGlzLmVjb25vbXkub2ZmKCd2b3lhZ2VfZGlzcGF0Y2hlZCcsIG9uVm95YWdlRGlzcGF0Y2hlZCk7XG4gICAgICB0aGlzLmVjb25vbXkub2ZmKCd2b3lhZ2Vfc3Rvcm0nLCBvblZveWFnZVN0b3JtKTtcbiAgICAgIHRoaXMuZWNvbm9teS5vZmYoJ2ZlZWRiYWNrJywgb25GZWVkYmFjayk7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5sYXlvdXRXb3JsZCgpO1xuICAgIHRoaXMuc3luY0Zyb21TdGF0ZSh0aGlzLmVjb25vbXkuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVdvcmxkSG90c3BvdHMoKTogdm9pZCB7XG4gICAgLy8gMS4gV2FyZWhvdXNlIEluc3BlY3Rpb24gYmFkZ2VcbiAgICBjb25zdCBpbnNwZWN0Q29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEyKTtcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgYmcuZmlsbFN0eWxlKDB4ZjZlY2Q2LCAwLjk2KTtcbiAgICBiZy5saW5lU3R5bGUoMiwgMHgyYjFkMTIsIDEpO1xuICAgIGJnLmZpbGxSb3VuZGVkUmVjdCgtNzAsIC0xNiwgMTQwLCAzMiwgNik7XG4gICAgYmcuc3Ryb2tlUm91bmRlZFJlY3QoLTcwLCAtMTYsIDE0MCwgMzIsIDYpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgtOCwgMCwgJ0luc3BlY3QgR29vZHMnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdNZWRpZXZhbFNoYXJwLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnIzJiMWQxMicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgY29uc3QgYmFkZ2VDaXJjbGUgPSB0aGlzLmFkZC5jaXJjbGUoNTQsIDAsIDEwLCAweDhjMWYxOSk7XG4gICAgY29uc3QgY291bnRUeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoNTQsIDAsICczJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjZlOCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgaW5zcGVjdENvbnRhaW5lci5hZGQoW2JnLCB0eHQsIGJhZGdlQ2lyY2xlLCBjb3VudFR4dF0pO1xuICAgIGluc3BlY3RDb250YWluZXIuc2V0U2l6ZSgxNDAsIDMyKTtcbiAgICBpbnNwZWN0Q29udGFpbmVyLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBpbnNwZWN0Q29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMub25PcGVuVGFiKCdpbnNwZWN0JykpO1xuICAgIHRoaXMuaG90c3BvdEJhZGdlcy5pbnNwZWN0ID0gaW5zcGVjdENvbnRhaW5lcjtcbiAgICB0aGlzLmhvdHNwb3RCYWRnZXMuaW5zcGVjdENvdW50VGV4dCA9IGNvdW50VHh0O1xuXG4gICAgLy8gMi4gQ291bnRpbmcgSG91c2UgTGVkZ2VyIGJhZGdlXG4gICAgY29uc3QgbGVkZ2VyQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEyKTtcbiAgICBjb25zdCBsYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGxiZy5maWxsU3R5bGUoMHhmNmVjZDYsIDAuOTYpO1xuICAgIGxiZy5saW5lU3R5bGUoMiwgMHgyYjFkMTIsIDEpO1xuICAgIGxiZy5maWxsUm91bmRlZFJlY3QoLTY0LCAtMTUsIDEyOCwgMzAsIDYpO1xuICAgIGxiZy5zdHJva2VSb3VuZGVkUmVjdCgtNjQsIC0xNSwgMTI4LCAzMCwgNik7XG4gICAgY29uc3QgbHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnR3VpbGQgTGVkZ2VyJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTWVkaWV2YWxTaGFycCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBjb2xvcjogJyMyYjFkMTInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIGxlZGdlckNvbnRhaW5lci5hZGQoW2xiZywgbHR4dF0pO1xuICAgIGxlZGdlckNvbnRhaW5lci5zZXRTaXplKDEyOCwgMzApO1xuICAgIGxlZGdlckNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgbGVkZ2VyQ29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMub25PcGVuVGFiKCdsZWRnZXInKSk7XG4gICAgdGhpcy5ob3RzcG90QmFkZ2VzLmxlZGdlciA9IGxlZGdlckNvbnRhaW5lcjtcbiAgICB0aGlzLmhvdHNwb3RCYWRnZXMubGVkZ2VyQmcgPSBsYmc7XG4gIH1cblxuICBwcml2YXRlIG5vcm1Ub1dvcmxkKG54OiBudW1iZXIsIG55OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLmJnUmVjdC54ICsgbnggKiB0aGlzLmJnUmVjdC53LFxuICAgICAgeTogdGhpcy5iZ1JlY3QueSArIG55ICogdGhpcy5iZ1JlY3QuaCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRXb3JsZCgpOiB2b2lkIHtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIENvdmVyIHZpZXdwb3J0IGNsZWFubHkgd2hpbGUga2VlcGluZyBMXHUwMEZDYmVjayBxdWF5IHZpc2libGUgb24gdGhlIGxlZnRcbiAgICBjb25zdCB0ZXhXID0gMjA0ODtcbiAgICBjb25zdCB0ZXhIID0gMTAyNDtcbiAgICBjb25zdCBzY2FsZSA9IE1hdGgubWF4KHZ3IC8gdGV4VywgdmggLyB0ZXhIKTtcbiAgICBjb25zdCBkcmF3VyA9IHRleFcgKiBzY2FsZTtcbiAgICBjb25zdCBkcmF3SCA9IHRleEggKiBzY2FsZTtcbiAgICAvLyBBbmNob3Igc2xpZ2h0bHkgdG93YXJkIHRoZSBsZWZ0IHNvIHRoZSBzdGVwcGVkLWdhYmxlIHdhcmVob3VzZXMgJiBwaWVycyBuZXZlciBjcm9wIG9mZlxuICAgIGNvbnN0IGxlZnRYID0gTWF0aC5taW4oMCwgKHZ3IC0gZHJhd1cpICogMC4yKTtcbiAgICBjb25zdCB0b3BZID0gKHZoIC0gZHJhd0gpICogMC41O1xuXG4gICAgdGhpcy5iZ1JlY3QgPSB7IHg6IGxlZnRYLCB5OiB0b3BZLCB3OiBkcmF3VywgaDogZHJhd0ggfTtcbiAgICB0aGlzLmJnLnNldFBvc2l0aW9uKGxlZnRYICsgZHJhd1cgKiAwLjUsIHRvcFkgKyBkcmF3SCAqIDAuNSkuc2V0RGlzcGxheVNpemUoZHJhd1csIGRyYXdIKTtcblxuICAgIGNvbnN0IHNwcml0ZVNjYWxlID0gTWF0aC5tYXgoMC4yNCwgTWF0aC5taW4oMC40MiwgZHJhd0ggLyAyMjAwKSk7XG5cbiAgICAvLyBNZXJjaGFudCBzdGFuZGluZyBvbiB0aGUgc3RvbmUgcXVheSBuZWFyIHRoZSBjZW50cmFsIHN0ZXBwZWQtZ2FibGUgd2FyZWhvdXNlXG4gICAgY29uc3QgbVBvcyA9IHRoaXMubm9ybVRvV29ybGQoMC4yMTUsIDAuNTYpO1xuICAgIHRoaXMubWVyY2hhbnQuc2V0UG9zaXRpb24obVBvcy54LCBtUG9zLnkpLnNldFNjYWxlKHNwcml0ZVNjYWxlICogMS4xOCk7XG5cbiAgICAvLyBXYXJlaG91c2UgY3JhdGVzIGxpbmVkIGFsb25nIHRoZSBjb2JibGVzdG9uZSB3aGFyZlxuICAgIGNvbnN0IGdvb2RzOiBHb29kVHlwZVtdID0gWyd0aW1iZXInLCAnYW1iZXInLCAnaGVycmluZycsICd3b29sJ107XG4gICAgZ29vZHMuZm9yRWFjaCgoZywgaWR4KSA9PiB7XG4gICAgICBjb25zdCBpY29uID0gdGhpcy5zdG9ja0ljb25zW2ddO1xuICAgICAgaWYgKCFpY29uKSByZXR1cm47XG4gICAgICBjb25zdCBwID0gdGhpcy5ub3JtVG9Xb3JsZCgwLjE4NSArIChpZHggJSAyKSAqIDAuMDQ1LCAwLjY1ICsgTWF0aC5mbG9vcihpZHggLyAyKSAqIDAuMDc1KTtcbiAgICAgIGljb24uc2V0UG9zaXRpb24ocC54LCBwLnkpLnNldFNjYWxlKHNwcml0ZVNjYWxlICogMC43Mik7XG4gICAgfSk7XG5cbiAgICAvLyBEb2NrZWQgY29ncyBhdCB0aGUgMyB3b29kZW4gcGllcnNcbiAgICB0aGlzLmlkbGVDb2dzLmZvckVhY2goKGNvZywgaWR4KSA9PiB7XG4gICAgICBjb25zdCBhbmNob3IgPSBQSUVSX0FOQ0hPUlNbaWR4XTtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLm5vcm1Ub1dvcmxkKGFuY2hvci5ueCwgYW5jaG9yLm55KTtcbiAgICAgIGNvZy5zZXRQb3NpdGlvbihwLngsIHAueSkuc2V0U2NhbGUoc3ByaXRlU2NhbGUgKiAwLjkyKTtcbiAgICB9KTtcblxuICAgIC8vIFBvcnQgbWFya2VycyBhbG9uZyB0aGUgZWFzdGVybiBCYWx0aWMvTm9ydGggU2VhIGVkZ2UgKHN0YXkgY2xlYXIgb2YgdG9wIEhVRCAmIHJpZ2h0IGZvbGlvKVxuICAgIChPYmplY3Qua2V5cyhQT1JUUykgYXMgUG9ydElkW10pLmZvckVhY2goKHBvcnRJZCkgPT4ge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5wb3J0TGFiZWxzW3BvcnRJZF07XG4gICAgICBpZiAoIWNvbnRhaW5lcikgcmV0dXJuO1xuICAgICAgY29uc3QgcG9ydCA9IFBPUlRTW3BvcnRJZF07XG4gICAgICBjb25zdCBwID0gdGhpcy5ub3JtVG9Xb3JsZChwb3J0Lm1hcFgsIHBvcnQubWFwWSk7XG4gICAgICAvLyBDbGFtcCBpbnNpZGUgdmlzaWJsZSBzY3JlZW4gY29tZm9ydGFibHlcbiAgICAgIGNvbnN0IGNsYW1wZWRYID0gUGhhc2VyLk1hdGguQ2xhbXAocC54LCB2dyAqIDAuNTIsIHZ3IC0gNzYpO1xuICAgICAgY29uc3QgY2xhbXBlZFkgPSBQaGFzZXIuTWF0aC5DbGFtcChwLnksIDg0LCB2aCAtIDQwKTtcbiAgICAgIGNvbnRhaW5lci5zZXRQb3NpdGlvbihjbGFtcGVkWCwgY2xhbXBlZFkpO1xuICAgIH0pO1xuXG4gICAgLy8gUXVheSBiYWRnZXNcbiAgICBpZiAodGhpcy5ob3RzcG90QmFkZ2VzLmluc3BlY3QpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLm5vcm1Ub1dvcmxkKDAuMjE1LCAwLjQyKTtcbiAgICAgIHRoaXMuaG90c3BvdEJhZGdlcy5pbnNwZWN0LnNldFBvc2l0aW9uKE1hdGgubWF4KDgyLCBwLngpLCBNYXRoLm1heCg5MCwgcC55KSk7XG4gICAgfVxuICAgIGlmICh0aGlzLmhvdHNwb3RCYWRnZXMubGVkZ2VyKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5ub3JtVG9Xb3JsZCgwLjE1LCAwLjI1KTtcbiAgICAgIHRoaXMuaG90c3BvdEJhZGdlcy5sZWRnZXIuc2V0UG9zaXRpb24oTWF0aC5tYXgoNzYsIHAueCksIE1hdGgubWF4KDkwLCBwLnkpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNGcm9tU3RhdGUoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICAvLyBVcGRhdGUgc3RvY2sgY3JhdGUgdmlzaWJpbGl0eS9vcGFjaXR5XG4gICAgY29uc3QgZ29vZHM6IEdvb2RUeXBlW10gPSBbJ3RpbWJlcicsICdhbWJlcicsICdoZXJyaW5nJywgJ3dvb2wnXTtcbiAgICBmb3IgKGNvbnN0IGcgb2YgZ29vZHMpIHtcbiAgICAgIGNvbnN0IGljb24gPSB0aGlzLnN0b2NrSWNvbnNbZ107XG4gICAgICBpZiAoIWljb24pIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcXR5ID0gc25hcC5pbnZlbnRvcnlbZ107XG4gICAgICBpY29uLnNldEFscGhhKHF0eSA+IDAgPyAxIDogMC4yOCk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHBlbmRpbmcgaW5zcGVjdGlvbiBiYWRnZVxuICAgIGNvbnN0IHBlbmRpbmdDb3VudCA9IHNuYXAucGVuZGluZ0JhdGNoZXMuZmlsdGVyKChiKSA9PiBiLnN0YXR1cyA9PT0gJ3BlbmRpbmcnKS5sZW5ndGg7XG4gICAgaWYgKHRoaXMuaG90c3BvdEJhZGdlcy5pbnNwZWN0Q291bnRUZXh0KSB7XG4gICAgICB0aGlzLmhvdHNwb3RCYWRnZXMuaW5zcGVjdENvdW50VGV4dC5zZXRUZXh0KFN0cmluZyhwZW5kaW5nQ291bnQpKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuaG90c3BvdEJhZGdlcy5pbnNwZWN0KSB7XG4gICAgICB0aGlzLmhvdHNwb3RCYWRnZXMuaW5zcGVjdC5zZXRWaXNpYmxlKHNuYXAuc2NyZWVuID09PSAncGxheWluZycpO1xuICAgIH1cbiAgICBpZiAodGhpcy5ob3RzcG90QmFkZ2VzLmxlZGdlcikge1xuICAgICAgdGhpcy5ob3RzcG90QmFkZ2VzLmxlZGdlci5zZXRWaXNpYmxlKHNuYXAuc2NyZWVuID09PSAncGxheWluZycpO1xuICAgIH1cblxuICAgIC8vIENsZWFyIG9sZCB2b3lhZ2UgdmlzdWFscyB3aGVuIGEgbmV3IHBsYW5uaW5nIHNlYXNvbiBiZWdpbnNcbiAgICBpZiAoc25hcC5waGFzZSA9PT0gJ3BsYW5uaW5nJyAmJiBzbmFwLmFjdGl2ZVZveWFnZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLmNsZWFyVm95YWdlVmlzdWFscygpO1xuICAgIH1cblxuICAgIC8vIEhpZGUgZG9ja2VkIGNvZ3Mgd2hvc2UgcGllciBjdXJyZW50bHkgaGFzIGFuIGFjdGl2ZSBvdXRib3VuZCB2b3lhZ2VcbiAgICBjb25zdCBidXN5UGllcnMgPSBuZXcgU2V0KHNuYXAuYWN0aXZlVm95YWdlcy5tYXAoKHYpID0+IHYucGllckluZGV4KSk7XG4gICAgdGhpcy5pZGxlQ29ncy5mb3JFYWNoKChjb2csIGlkeCkgPT4ge1xuICAgICAgY29nLnNldFZpc2libGUoIWJ1c3lQaWVycy5oYXMoaWR4KSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNsZWFyVm95YWdlVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHZpcyBvZiB0aGlzLnZveWFnZVZpc3VhbHMudmFsdWVzKCkpIHtcbiAgICAgIHZpcy5zaGlwcy5mb3JFYWNoKChzKSA9PiBzLmRlc3Ryb3koKSk7XG4gICAgICB2aXMucm91dGVMaW5lLmRlc3Ryb3koKTtcbiAgICAgIHZpcy5zdG9ybVNwcml0ZT8uZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLnZveWFnZVZpc3VhbHMuY2xlYXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Wb3lhZ2VWaXN1YWwodjogQWN0aXZlVm95YWdlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudm95YWdlVmlzdWFscy5oYXModi5pZCkpIHJldHVybjtcbiAgICBjb25zdCBhbmNob3IgPSBQSUVSX0FOQ0hPUlNbdi5waWVySW5kZXggJSBQSUVSX0FOQ0hPUlMubGVuZ3RoXTtcbiAgICBjb25zdCBzdGFydCA9IHRoaXMubm9ybVRvV29ybGQoYW5jaG9yLm54LCBhbmNob3IubnkpO1xuICAgIGNvbnN0IHBvcnRDb250YWluZXIgPSB0aGlzLnBvcnRMYWJlbHNbdi5wb3J0SWRdO1xuICAgIGNvbnN0IGVuZCA9IHBvcnRDb250YWluZXJcbiAgICAgID8geyB4OiBwb3J0Q29udGFpbmVyLnggLSA0MCwgeTogcG9ydENvbnRhaW5lci55IH1cbiAgICAgIDogdGhpcy5ub3JtVG9Xb3JsZChQT1JUU1t2LnBvcnRJZF0ubWFwWCwgUE9SVFNbdi5wb3J0SWRdLm1hcFkpO1xuXG4gICAgLy8gRG90dGVkIGFudGlxdWUgaW5rIHNlYSByb3V0ZVxuICAgIGNvbnN0IHJvdXRlTGluZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgcm91dGVMaW5lLmxpbmVTdHlsZSgyLCAweDJiMWQxMiwgMC40NSk7XG4gICAgY29uc3Qgc3RlcHMgPSAxNjtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpICs9IDIpIHtcbiAgICAgIGNvbnN0IHQwID0gaSAvIHN0ZXBzO1xuICAgICAgY29uc3QgdDEgPSBNYXRoLm1pbigxLCAoaSArIDEpIC8gc3RlcHMpO1xuICAgICAgcm91dGVMaW5lLmxpbmVCZXR3ZWVuKFxuICAgICAgICBQaGFzZXIuTWF0aC5MaW5lYXIoc3RhcnQueCwgZW5kLngsIHQwKSxcbiAgICAgICAgUGhhc2VyLk1hdGguTGluZWFyKHN0YXJ0LnksIGVuZC55LCB0MCksXG4gICAgICAgIFBoYXNlci5NYXRoLkxpbmVhcihzdGFydC54LCBlbmQueCwgdDEpLFxuICAgICAgICBQaGFzZXIuTWF0aC5MaW5lYXIoc3RhcnQueSwgZW5kLnksIHQxKVxuICAgICAgKTtcbiAgICB9XG5cbiAgICBjb25zdCBzaGlwU2NhbGUgPSBNYXRoLm1heCgwLjIyLCBNYXRoLm1pbigwLjM2LCB0aGlzLmJnUmVjdC5oIC8gMjQ1MCkpO1xuICAgIGNvbnN0IHNoaXBzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdi5zaGlwczsgaSsrKSB7XG4gICAgICBjb25zdCBzaGlwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHN0YXJ0LngsIHN0YXJ0LnksICdjb2dfc2hpcCcpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXRTY2FsZShzaGlwU2NhbGUpXG4gICAgICAgIC5zZXREZXB0aCg5KTtcbiAgICAgIHNoaXBzLnB1c2goc2hpcCk7XG4gICAgfVxuXG4gICAgdGhpcy52b3lhZ2VWaXN1YWxzLnNldCh2LmlkLCB7IHZveWFnZUlkOiB2LmlkLCBzaGlwcywgcm91dGVMaW5lIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyU3Rvcm1WaXN1YWwodjogQWN0aXZlVm95YWdlKTogdm9pZCB7XG4gICAgY29uc3QgdmlzID0gdGhpcy52b3lhZ2VWaXN1YWxzLmdldCh2LmlkKTtcbiAgICBpZiAoIXZpcyB8fCB2aXMuc3Rvcm1TcHJpdGUpIHJldHVybjtcblxuICAgIGNvbnN0IGxlYWQgPSB2aXMuc2hpcHNbMF07XG4gICAgaWYgKCFsZWFkKSByZXR1cm47XG5cbiAgICBjb25zdCBzdG9ybSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UobGVhZC54ICsgMTIsIGxlYWQueSAtIDYsICdzdG9ybV9jbG91ZCcpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldFNjYWxlKDAuMSlcbiAgICAgIC5zZXRBbHBoYSgwKVxuICAgICAgLnNldERlcHRoKDE0KTtcbiAgICB2aXMuc3Rvcm1TcHJpdGUgPSBzdG9ybTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBzdG9ybSxcbiAgICAgIHNjYWxlOiAwLjQ0LFxuICAgICAgYWxwaGE6IDAuOTIsXG4gICAgICBhbmdsZTogMTQwLFxuICAgICAgZHVyYXRpb246IDkwMCxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHN0b3JtLFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIGFuZ2xlOiAyNjAsXG4gICAgICAgICAgZHVyYXRpb246IDEyMDAsXG4gICAgICAgICAgZGVsYXk6IDYwMCxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBzdG9ybS5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcblxuICAgIC8vIEJyaWVmIGNhbWVyYSBzaGFrZSArIGZsb2F0aW5nIHN0b3JtIGFsZXJ0XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjYwLCAwLjAwNCk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChsZWFkLngsIGxlYWQueSAtIDMwLCAnTm9ydGggU2VhIFN0b3JtIScsICcjOWUyNDFiJyk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtZXNzYWdlOiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0ZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ01lZGlldmFsU2hhcnAsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNmNWViZDYnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDIwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0ZXh0LFxuICAgICAgeTogeSAtIDM0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTcwMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHRleHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIGRlbHRhTXMgLyAxMDAwKTtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG5cbiAgICAvLyBTdGVwIHNpbXVsYXRpb24gZHVyaW5nIHNhaWxpbmcgcGhhc2VcbiAgICB0aGlzLmVjb25vbXkuc3RlcChkdCk7XG5cbiAgICAvLyBHZW50bGUgQmFsdGljIHdhdmUgZ2xpbnRzIG9uIHdhdGVyXG4gICAgdGhpcy53YXZlR3JhcGhpY3MuY2xlYXIoKTtcbiAgICB0aGlzLndhdmVHcmFwaGljcy5saW5lU3R5bGUoMS40LCAweGY1ZWJkNiwgMC4yNCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxMDsgaSsrKSB7XG4gICAgICBjb25zdCBueCA9IDAuNDggKyAoKGkgKiAwLjA1MyArIHRoaXMuZWxhcHNlZCAqIDAuMDA4KSAlIDAuNDYpO1xuICAgICAgY29uc3QgbnkgPSAwLjE0ICsgKChpICogMC4wOTEpICUgMC43Nik7XG4gICAgICBjb25zdCBwID0gdGhpcy5ub3JtVG9Xb3JsZChueCwgbnkpO1xuICAgICAgY29uc3Qgd2F2ZUxlbiA9IDE4ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMiArIGkpICogNTtcbiAgICAgIHRoaXMud2F2ZUdyYXBoaWNzLmxpbmVCZXR3ZWVuKHAueCAtIHdhdmVMZW4sIHAueSwgcC54ICsgd2F2ZUxlbiwgcC55KTtcbiAgICB9XG5cbiAgICAvLyBHZW50bGUgYm9iYmluZyBmb3IgZG9ja2VkIGNvZ3MgJiBtZXJjaGFudCBicmVhdGhpbmdcbiAgICB0aGlzLmlkbGVDb2dzLmZvckVhY2goKGNvZywgaWR4KSA9PiB7XG4gICAgICBjb25zdCBhbmNob3IgPSBQSUVSX0FOQ0hPUlNbaWR4XTtcbiAgICAgIGNvbnN0IGJhc2UgPSB0aGlzLm5vcm1Ub1dvcmxkKGFuY2hvci5ueCwgYW5jaG9yLm55KTtcbiAgICAgIGNvZy55ID0gYmFzZS55ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMi4xICsgaWR4ICogMS40KSAqIDM7XG4gICAgICBjb2cucm90YXRpb24gPSBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxLjUgKyBpZHgpICogMC4wNDtcbiAgICB9KTtcblxuICAgIC8vIFB1bHNlIENvdW50aW5nIEhvdXNlIGJhZGdlIHJlZCB3aGVuIGNhcnJ5aW5nIGRlYnRcbiAgICBpZiAodGhpcy5ob3RzcG90QmFkZ2VzLmxlZGdlckJnKSB7XG4gICAgICBjb25zdCBoYXNEZWJ0ID0gdGhpcy5lY29ub215LmNyZWRpdERlYnQgPiAwO1xuICAgICAgY29uc3QgcHVsc2UgPSBoYXNEZWJ0ID8gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNS4yKSA6IDA7XG4gICAgICB0aGlzLmhvdHNwb3RCYWRnZXMubGVkZ2VyQmcuY2xlYXIoKTtcbiAgICAgIHRoaXMuaG90c3BvdEJhZGdlcy5sZWRnZXJCZy5maWxsU3R5bGUoaGFzRGVidCA/IDB4ZmJlNWRmIDogMHhmNmVjZDYsIDAuOTYpO1xuICAgICAgdGhpcy5ob3RzcG90QmFkZ2VzLmxlZGdlckJnLmxpbmVTdHlsZShcbiAgICAgICAgaGFzRGVidCA/IDIuNSA6IDIsXG4gICAgICAgIGhhc0RlYnQgPyAweGI1MjQxYSA6IDB4MmIxZDEyLFxuICAgICAgICBoYXNEZWJ0ID8gMC42ICsgcHVsc2UgKiAwLjQgOiAxXG4gICAgICApO1xuICAgICAgdGhpcy5ob3RzcG90QmFkZ2VzLmxlZGdlckJnLmZpbGxSb3VuZGVkUmVjdCgtNjQsIC0xNSwgMTI4LCAzMCwgNik7XG4gICAgICB0aGlzLmhvdHNwb3RCYWRnZXMubGVkZ2VyQmcuc3Ryb2tlUm91bmRlZFJlY3QoLTY0LCAtMTUsIDEyOCwgMzAsIDYpO1xuICAgIH1cblxuICAgIC8vIEFuaW1hdGUgYWN0aXZlIHNhaWxpbmcgdm95YWdlcyBhbG9uZyB0aGVpciByb3V0ZXNcbiAgICBmb3IgKGNvbnN0IHYgb2YgdGhpcy5lY29ub215LmFjdGl2ZVZveWFnZXMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMudm95YWdlVmlzdWFscy5nZXQodi5pZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGFuY2hvciA9IFBJRVJfQU5DSE9SU1t2LnBpZXJJbmRleCAlIFBJRVJfQU5DSE9SUy5sZW5ndGhdO1xuICAgICAgY29uc3Qgc3RhcnQgPSB0aGlzLm5vcm1Ub1dvcmxkKGFuY2hvci5ueCwgYW5jaG9yLm55KTtcbiAgICAgIGNvbnN0IHBvcnRDb250YWluZXIgPSB0aGlzLnBvcnRMYWJlbHNbdi5wb3J0SWRdO1xuICAgICAgY29uc3QgZW5kID0gcG9ydENvbnRhaW5lclxuICAgICAgICA/IHsgeDogcG9ydENvbnRhaW5lci54IC0gNDAsIHk6IHBvcnRDb250YWluZXIueSB9XG4gICAgICAgIDogdGhpcy5ub3JtVG9Xb3JsZChQT1JUU1t2LnBvcnRJZF0ubWFwWCwgUE9SVFNbdi5wb3J0SWRdLm1hcFkpO1xuXG4gICAgICBjb25zdCBvdXRib3VuZCA9IHYucHJvZ3Jlc3MgPD0gMC41O1xuICAgICAgY29uc3QgbGVnVCA9IG91dGJvdW5kID8gdi5wcm9ncmVzcyAqIDIgOiAoMSAtIHYucHJvZ3Jlc3MpICogMjtcbiAgICAgIGNvbnN0IGJhc2VYID0gUGhhc2VyLk1hdGguTGluZWFyKHN0YXJ0LngsIGVuZC54LCBsZWdUKTtcbiAgICAgIGNvbnN0IGJhc2VZID0gUGhhc2VyLk1hdGguTGluZWFyKHN0YXJ0LnksIGVuZC55LCBsZWdUKTtcblxuICAgICAgLy8gVi1mb3JtYXRpb24gb2Zmc2V0cyBmb3IgbXVsdGktc2hpcCBwb29sZWQgY29udm95c1xuICAgICAgY29uc3Qgb2Zmc2V0cyA9XG4gICAgICAgIHYuc2hpcHMgPT09IDFcbiAgICAgICAgICA/IFt7IGR4OiAwLCBkeTogMCB9XVxuICAgICAgICAgIDogdi5zaGlwcyA9PT0gMlxuICAgICAgICAgICAgPyBbXG4gICAgICAgICAgICAgICAgeyBkeDogMCwgZHk6IC0xNiB9LFxuICAgICAgICAgICAgICAgIHsgZHg6IC0xNiwgZHk6IDE2IH0sXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIDogW1xuICAgICAgICAgICAgICAgIHsgZHg6IDgsIGR5OiAwIH0sXG4gICAgICAgICAgICAgICAgeyBkeDogLTE2LCBkeTogLTIyIH0sXG4gICAgICAgICAgICAgICAgeyBkeDogLTE2LCBkeTogMjIgfSxcbiAgICAgICAgICAgICAgXTtcblxuICAgICAgdmlzLnNoaXBzLmZvckVhY2goKHNoaXAsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBvZmYgPSBvZmZzZXRzW2lkeF0gfHwgeyBkeDogMCwgZHk6IDAgfTtcbiAgICAgICAgc2hpcC5zZXRQb3NpdGlvbihcbiAgICAgICAgICBiYXNlWCArIG9mZi5keCxcbiAgICAgICAgICBiYXNlWSArIG9mZi5keSArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDUgKyBpZHgpICogMi41XG4gICAgICAgICk7XG4gICAgICAgIHNoaXAuc2V0RmxpcFgoIW91dGJvdW5kKTtcbiAgICAgICAgLy8gSGlkZSB3cmVja2VkIHNpbmdsZS1jb2cgaWYgdW5pbnN1cmVkIHN0b3JtIGhpdFxuICAgICAgICBpZiAodi5zdG9ybVRyaWdnZXJlZCAmJiB2LnNoaXBzID09PSAxICYmICF2Lmluc3VyZWQpIHtcbiAgICAgICAgICBzaGlwLnNldEFscGhhKDAuMzUpO1xuICAgICAgICAgIHNoaXAuc2V0VGludCgweDZiMjAxOSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IEdvb2RNZXRhLCBHb29kVHlwZSwgUG9ydElkLCBQb3J0TWV0YSwgU2Vhc29uRXZlbnQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEdPT0RTOiBSZWNvcmQ8R29vZFR5cGUsIEdvb2RNZXRhPiA9IHtcbiAgdGltYmVyOiB7XG4gICAgaWQ6ICd0aW1iZXInLFxuICAgIG5hbWU6ICdCYWx0aWMgVGltYmVyJyxcbiAgICB1bml0OiAnbGFzdHMnLFxuICAgIGJhc2VWYWx1ZTogNDUsXG4gICAgc3ByaXRlOiAnYXNzZXRzL3Nwcml0ZXMvZ29vZHNfdGltYmVyLnBuZycsXG4gICAgdGV4dHVyZUtleTogJ2dvb2RzX3RpbWJlcicsXG4gIH0sXG4gIGFtYmVyOiB7XG4gICAgaWQ6ICdhbWJlcicsXG4gICAgbmFtZTogJ0JhbHRpYyBBbWJlcicsXG4gICAgdW5pdDogJ2NyYXRlcycsXG4gICAgYmFzZVZhbHVlOiA2NSxcbiAgICBzcHJpdGU6ICdhc3NldHMvc3ByaXRlcy9nb29kc19hbWJlci5wbmcnLFxuICAgIHRleHR1cmVLZXk6ICdnb29kc19hbWJlcicsXG4gIH0sXG4gIGhlcnJpbmc6IHtcbiAgICBpZDogJ2hlcnJpbmcnLFxuICAgIG5hbWU6ICdTYWx0ZWQgSGVycmluZycsXG4gICAgdW5pdDogJ2JhcnJlbHMnLFxuICAgIGJhc2VWYWx1ZTogNDAsXG4gICAgc3ByaXRlOiAnYXNzZXRzL3Nwcml0ZXMvZ29vZHNfaGVycmluZy5wbmcnLFxuICAgIHRleHR1cmVLZXk6ICdnb29kc19oZXJyaW5nJyxcbiAgfSxcbiAgd29vbDoge1xuICAgIGlkOiAnd29vbCcsXG4gICAgbmFtZTogJ1dvdmVuIFdvb2wnLFxuICAgIHVuaXQ6ICdiYWxlcycsXG4gICAgYmFzZVZhbHVlOiA1NSxcbiAgICBzcHJpdGU6ICdhc3NldHMvc3ByaXRlcy9nb29kc193b29sLnBuZycsXG4gICAgdGV4dHVyZUtleTogJ2dvb2RzX3dvb2wnLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IEdPT0RfT1JERVI6IEdvb2RUeXBlW10gPSBbJ3RpbWJlcicsICdhbWJlcicsICdoZXJyaW5nJywgJ3dvb2wnXTtcblxuZXhwb3J0IGNvbnN0IFBPUlRTOiBSZWNvcmQ8UG9ydElkLCBQb3J0TWV0YT4gPSB7XG4gIGJydWdlczoge1xuICAgIGlkOiAnYnJ1Z2VzJyxcbiAgICBuYW1lOiAnQnJ1Z2VzIEtvbnRvcicsXG4gICAgcmVnaW9uOiAnRmxhbmRlcnMgXHUwMEI3IE5vcnRoIFNlYScsXG4gICAgcHJlZmVycmVkR29vZHM6IFsnYW1iZXInLCAnd29vbCddLFxuICAgIGJhc2VQYXlvdXRNdWx0OiAxLjc1LFxuICAgIHN0b3JtUmlzazogMC4zOCxcbiAgICBwaXJhdGVSaXNrOiAwLjI4LFxuICAgIG1hcFg6IDAuODksXG4gICAgbWFwWTogMC43MixcbiAgfSxcbiAgYmVyZ2VuOiB7XG4gICAgaWQ6ICdiZXJnZW4nLFxuICAgIG5hbWU6ICdCZXJnZW4gV2hhcmYnLFxuICAgIHJlZ2lvbjogJ05vcndheSBcdTAwQjcgTm9ydGggU2VhJyxcbiAgICBwcmVmZXJyZWRHb29kczogWydoZXJyaW5nJywgJ3RpbWJlciddLFxuICAgIGJhc2VQYXlvdXRNdWx0OiAxLjY1LFxuICAgIHN0b3JtUmlzazogMC40NCxcbiAgICBwaXJhdGVSaXNrOiAwLjIyLFxuICAgIG1hcFg6IDAuODYsXG4gICAgbWFwWTogMC4yMixcbiAgfSxcbiAgbm92Z29yb2Q6IHtcbiAgICBpZDogJ25vdmdvcm9kJyxcbiAgICBuYW1lOiAnTm92Z29yb2QgWWFyZCcsXG4gICAgcmVnaW9uOiAnRWFzdCBCYWx0aWMnLFxuICAgIHByZWZlcnJlZEdvb2RzOiBbJ3dvb2wnLCAnYW1iZXInXSxcbiAgICBiYXNlUGF5b3V0TXVsdDogMS43LFxuICAgIHN0b3JtUmlzazogMC4yOCxcbiAgICBwaXJhdGVSaXNrOiAwLjM0LFxuICAgIG1hcFg6IDAuOTEsXG4gICAgbWFwWTogMC40MixcbiAgfSxcbiAgbG9uZG9uOiB7XG4gICAgaWQ6ICdsb25kb24nLFxuICAgIG5hbWU6ICdMb25kb24gU3RlZWx5YXJkJyxcbiAgICByZWdpb246ICdUaGFtZXMgXHUwMEI3IE5vcnRoIFNlYScsXG4gICAgcHJlZmVycmVkR29vZHM6IFsndGltYmVyJywgJ2hlcnJpbmcnXSxcbiAgICBiYXNlUGF5b3V0TXVsdDogMS44NSxcbiAgICBzdG9ybVJpc2s6IDAuNDgsXG4gICAgcGlyYXRlUmlzazogMC4zMixcbiAgICBtYXBYOiAwLjg0LFxuICAgIG1hcFk6IDAuODYsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgQVBQUkVOVElDRV9OQU1FUyA9IFtcbiAgJ0hhbnMgb2YgV2lzbWFyJyxcbiAgJ0dyZXRhIHZvbiBSb3N0b2NrJyxcbiAgJ0RpZXRyaWNoIHRoZSBDb29wZXInLFxuICAnS2xhcmEgb2YgU3RyYWxzdW5kJyxcbiAgJ01hdHRoaWFzIHRoZSBXZWF2ZXInLFxuICAnTHVrYXMgb2YgRGFuemlnJyxcbl07XG5cbmV4cG9ydCBjb25zdCBRVUFMSVRZX05PVEVTOiBSZWNvcmQ8R29vZFR5cGUsIHsgZ29vZDogc3RyaW5nW107IGZsYXdlZDogc3RyaW5nW10gfT4gPSB7XG4gIHRpbWJlcjoge1xuICAgIGdvb2Q6IFtcbiAgICAgICdLaWxuLXNlYXNvbmVkIG9hayBoZWFydHdvb2Q7IHN0cmFpZ2h0IGdyYWluIGFuZCB0cnVlIExcdTAwRkNiZWNrIGVsbCBtZWFzdXJlLicsXG4gICAgICAnVGlnaHQtcmluZ2VkIEJhbHRpYyBwaW5lIHNwYXJzOyBjbGVhbiBhZHplIHdvcmsgYW5kIGRyeSBiYXJrLWZyZWUgY3V0cy4nLFxuICAgIF0sXG4gICAgZmxhd2VkOiBbXG4gICAgICAnR3JlZW4gZGFtcCBzYXB3b29kIHdpdGggaGFpcmxpbmUgc3BsaXRzOyBiZWFtcyB3YXJwIHVuZGVyIGd1aWxkIHN0cmFpZ2h0ZWRnZS4nLFxuICAgICAgJ1Nob3J0LWN1dCBsb2dzIG1peGVkIHdpdGgga25vdHR5IHNvZnR3b29kOyBmYWlscyBIYW5zZWF0aWMgbWFzdCBzdGFuZGFyZC4nLFxuICAgIF0sXG4gIH0sXG4gIGFtYmVyOiB7XG4gICAgZ29vZDogW1xuICAgICAgJ0NsZWFyIGhvbmV5LWdvbGQgQmFsdGljIGFtYmVyOyB3YXJtIHN0YXRpYyBjaGFyZ2UgYW5kIHVuaWZvcm0gZ3JhZGluZy4nLFxuICAgICAgJ1BvbGlzaGVkIHRyYW5zbHVjZW50IG5vZHVsZXMgd2VpZ2hlZCBjbGVhbmx5IG9uIHRoZSBndWlsZCBiYWxhbmNlLicsXG4gICAgXSxcbiAgICBmbGF3ZWQ6IFtcbiAgICAgICdDbG91ZHkgcmVzaW4gY2h1bmtzIHdpdGggYnJpdHRsZSBzdXJmYWNlIGNyYWNrcyBhbmQgdW5jbGVhbmVkIHNlYSBncml0LicsXG4gICAgICAnTGlnaHQgdW5kZXJ3ZWlnaHQgY3JhdGUgcGFkZGVkIHdpdGggZHVsbCBwZWJibGUgZnJhZ21lbnRzLicsXG4gICAgXSxcbiAgfSxcbiAgaGVycmluZzoge1xuICAgIGdvb2Q6IFtcbiAgICAgICdUaWdodCBvYWsgc3RhdmVzLCBjcmlzcCBMXHUwMEZDbmVidXJnIHNhbHQgYnJpbmUsIGJyaWdodCBzaWx2ZXIgU2NhbmlhbiBjYXRjaC4nLFxuICAgICAgJ1Byb3Blcmx5IGd1dHRlZCBhbmQgbGF5ZXJlZCBiYXJyZWxzIGJlYXJpbmcgdGhlIGZyZXNoIGNvb3BlcmFnZSBicmFuZC4nLFxuICAgIF0sXG4gICAgZmxhd2VkOiBbXG4gICAgICAnV2VhayBicmluZSBzZWVwaW5nIGZyb20gbG9vc2UgYmFycmVsIGhvb3BzOyBzb3VyIG9kb3IgbmVhciB0aGUgbGlkLicsXG4gICAgICAnQ3Jvd2RlZCB1bmRlcnNpemVkIGZpc2ggcGFja2VkIHVuZXZlbmx5IHdpdGggY29hcnNlIGRhbXAgc2FsdC4nLFxuICAgIF0sXG4gIH0sXG4gIHdvb2w6IHtcbiAgICBnb29kOiBbXG4gICAgICAnTG9uZy1zdGFwbGUgY29tYmVkIGZsZWVjZSwgZXZlbiB3ZWF2ZSwgY2xlYW4gY3JpbXNvbiBndWlsZCBjb3JkYWdlLicsXG4gICAgICAnRHJ5IGZ1bGwtd2VpZ2h0IGNsb3RoIGJhbGVzIGR5ZWQgZXZlbmx5IHdpdGggemVybyBtb3RoIGJsZW1pc2hlcy4nLFxuICAgIF0sXG4gICAgZmxhd2VkOiBbXG4gICAgICAnTWF0dGVkIHNob3J0LXN0YXBsZSB3b29sIHdpdGggZGFtcCBjb3JuZXJzIGFuZCBmcmF5ZWQgc2VsdmFnZSBlZGdlcy4nLFxuICAgICAgJ1VuZXZlbiB0aHJlYWQgY291bnQgYW5kIGdyZWFzeSB1bndhc2hlZCBmbGVlY2UgaGlkZGVuIGluc2lkZSB0aGUgYmFsZS4nLFxuICAgIF0sXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgU0VBU09OX0VWRU5UUzogU2Vhc29uRXZlbnRbXSA9IFtcbiAge1xuICAgIHRpdGxlOiAnU3ByaW5nIFRoYXcgaW4gTFx1MDBGQ2JlY2snLFxuICAgIGRlc2NyaXB0aW9uOiAnSWNlIGNsZWFycyBmcm9tIHRoZSBUcmF2ZSBlc3R1YXJ5LiBJbnNwZWN0IGFwcHJlbnRpY2UgZ29vZHMgYW5kIGRpc3BhdGNoIHlvdXIgZmlyc3QgY29ncy4nLFxuICAgIGlzRGV2YWx1YXRpb246IGZhbHNlLFxuICAgIHN0b3JtQm9udXM6IDAsXG4gICAgcGF5b3V0Qm9udXM6IDAsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1NjYW5pYW4gSGVycmluZyBGYWlyJyxcbiAgICBkZXNjcmlwdGlvbjogJ0JyaXNrIG5vcnRoZXJuIHRyYWRlIHdpbmRzIGxpZnQgZm9yZWlnbiBkZW1hbmQgYWNyb3NzIHRoZSBCYWx0aWMgYW5kIE5vcnRoIFNlYS4nLFxuICAgIGlzRGV2YWx1YXRpb246IGZhbHNlLFxuICAgIHN0b3JtQm9udXM6IDAuMDQsXG4gICAgcGF5b3V0Qm9udXM6IDAuMSxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnU2lsdmVyIENvaW4gRGV2YWx1YXRpb24hJyxcbiAgICBkZXNjcmlwdGlvbjogJ0RlYmFzZWQgZm9yZWlnbiBjb2luYWdlIHRyaWdnZXJzIGEgYnVsbGlvbiBzaG9ydGFnZSEgR29sZCBCdWxsaW9uIHZveWFnZXMgY29zdCArMzUlIG1vcmVcdTIwMTR1c2UgQmlsbHMgb2YgRXhjaGFuZ2UgYW5kIEd1aWxkIENyZWRpdC4nLFxuICAgIGlzRGV2YWx1YXRpb246IHRydWUsXG4gICAgc3Rvcm1Cb251czogMC4wNixcbiAgICBwYXlvdXRCb251czogMC4wNSxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQXV0dW1uIE5vcnRoIFNlYSBHYWxlcycsXG4gICAgZGVzY3JpcHRpb246ICdGaWVyY2Ugc3F1YWxscyBzd2VlcCB0aGUgS2F0dGVnYXQgYW5kIE5vcnRoIFNlYS4gVW5pbnN1cmVkIHNpbmdsZS1jb2cgY2FyZ29lcyBmYWNlIGdyYXZlIHBlcmlsIScsXG4gICAgaXNEZXZhbHVhdGlvbjogZmFsc2UsXG4gICAgc3Rvcm1Cb251czogMC4xNixcbiAgICBwYXlvdXRCb251czogMC4xMixcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnSGFuc2VhdGljIERpZXQgQ2hhcnRlcicsXG4gICAgZGVzY3JpcHRpb246ICdMXHUwMEZDYmVjayBhbGRlcm1lbiByZXdhcmQgcmVzcGVjdGVkIGd1aWxkcyB3aXRoIGxvd2VyIHVuZGVyd3JpdGluZyBmZWVzIGFuZCByaWNoIEtvbnRvciBjb250cmFjdHMuJyxcbiAgICBpc0RldmFsdWF0aW9uOiBmYWxzZSxcbiAgICBzdG9ybUJvbnVzOiAwLjA1LFxuICAgIHBheW91dEJvbnVzOiAwLjE1LFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdSb3lhbCBNaW50IFNob3J0YWdlIChEZXZhbHVhdGlvbiEpJyxcbiAgICBkZXNjcmlwdGlvbjogJ1NpbHZlciBidWxsaW9uIGhvYXJkaW5nIGZyZWV6ZXMgY29pbiBtYXJrZXRzISBSZWx5IG9uIHBhcGVyIEJpbGxzIG9mIEV4Y2hhbmdlIGFuZCBtYW5hZ2UgeW91ciByZWQtaW5rIGNyZWRpdCBsaW5lIGNhcmVmdWxseS4nLFxuICAgIGlzRGV2YWx1YXRpb246IHRydWUsXG4gICAgc3Rvcm1Cb251czogMC4xLFxuICAgIHBheW91dEJvbnVzOiAwLjEyLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdXaW50ZXIgU3Rvcm0gRnJvbnQnLFxuICAgIGRlc2NyaXB0aW9uOiAnSGVhdnkgTm9ydGggU2VhIHN3ZWxscyBhbmQgYm9sZCBzZWEgcm92ZXJzIHRlc3QgZXZlcnkgbWVyY2hhbnQgaG91c2UuIFBvb2wgc2hpcHMgYW5kIGluc3VyZSBjYXJnbyEnLFxuICAgIGlzRGV2YWx1YXRpb246IGZhbHNlLFxuICAgIHN0b3JtQm9udXM6IDAuMTgsXG4gICAgcGF5b3V0Qm9udXM6IDAuMTgsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ0dyYW5kIEhhbnNhIFJlY2tvbmluZycsXG4gICAgZGVzY3JpcHRpb246ICdGaW5hbCB0cmFkaW5nIHNlYXNvbiEgU2V0dGxlIHlvdXIgYmlsbHMgb2YgZXhjaGFuZ2UsIGNsZWFyIGRlYnRzLCBhbmQgc2VjdXJlIEhhbnNlYXRpYyBLb250b3IgTWFzdGVyIHN0YW5kaW5nLicsXG4gICAgaXNEZXZhbHVhdGlvbjogZmFsc2UsXG4gICAgc3Rvcm1Cb251czogMC4xLFxuICAgIHBheW91dEJvbnVzOiAwLjIsXG4gIH0sXG5dO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBBUFBSRU5USUNFX05BTUVTLCBHT09EX09SREVSLCBHT09EUywgUE9SVFMsIFFVQUxJVFlfTk9URVMsIFNFQVNPTl9FVkVOVFMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHtcbiAgQWN0aXZlVm95YWdlLFxuICBBcHByZW50aWNlQmF0Y2gsXG4gIEZsZWV0U2l6ZSxcbiAgR2FtZVNjcmVlbixcbiAgR29vZFR5cGUsXG4gIExlZGdlckVudHJ5LFxuICBQYXltZW50TWV0aG9kLFxuICBQb3J0Q29udHJhY3QsXG4gIFBvcnRJZCxcbiAgU2ltUGhhc2UsXG4gIFNpbVNuYXBzaG90LFxufSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gbXVsYmVycnkzMihzZWVkOiBudW1iZXIpOiAoKSA9PiBudW1iZXIge1xuICBsZXQgYSA9IHNlZWQgPj4+IDA7XG4gIHJldHVybiAoKSA9PiB7XG4gICAgYSB8PSAwO1xuICAgIGEgPSAoYSArIDB4NmQyYjc5ZjUpIHwgMDtcbiAgICBsZXQgdCA9IE1hdGguaW11bChhIF4gKGEgPj4+IDE1KSwgMSB8IGEpO1xuICAgIHQgPSAodCArIE1hdGguaW11bCh0IF4gKHQgPj4+IDcpLCA2MSB8IHQpKSBeIHQ7XG4gICAgcmV0dXJuICgodCBeICh0ID4+PiAxNCkpID4+PiAwKSAvIDQyOTQ5NjcyOTY7XG4gIH07XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgVm95YWdlUXVvdGUge1xuICBjaGFydGVyQ29zdDogbnVtYmVyO1xuICBidWxsaW9uU3VyY2hhcmdlOiBudW1iZXI7XG4gIGJpbGxGZWU6IG51bWJlcjtcbiAgaW5zdXJhbmNlUHJlbWl1bTogbnVtYmVyO1xuICB0b3RhbFVwZnJvbnQ6IG51bWJlcjtcbiAgY2FuVXNlQmlsbDogYm9vbGVhbjtcbiAgY2FuQWZmb3JkV2l0aENyZWRpdDogYm9vbGVhbjtcbiAgbmVlZHNDcmVkaXREcmF3OiBudW1iZXI7XG4gIGNhcmdvQm9va1ZhbHVlOiBudW1iZXI7XG4gIGVmZmVjdGl2ZVBpcmF0ZVJpc2s6IG51bWJlcjtcbiAgc3Rvcm1Mb3NzUHJldmlldzogc3RyaW5nO1xufVxuXG5leHBvcnQgY2xhc3MgR3VpbGRFY29ub215IGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHJpdmF0ZSBybmcgPSBtdWxiZXJyeTMyKDEzNzkpO1xuICBwcml2YXRlIG5leHRMZWRnZXJJZCA9IDE7XG4gIHByaXZhdGUgYmF0Y2hDb3VudGVyID0gMTtcbiAgcHJpdmF0ZSBjb250cmFjdENvdW50ZXIgPSAxO1xuICBwcml2YXRlIHZveWFnZUNvdW50ZXIgPSAxO1xuXG4gIHB1YmxpYyBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwdWJsaWMgcGhhc2U6IFNpbVBoYXNlID0gJ3BsYW5uaW5nJztcbiAgcHVibGljIHNlYXNvbiA9IDE7XG4gIHB1YmxpYyByZWFkb25seSBtYXhTZWFzb25zID0gODtcbiAgcHVibGljIHJlYWRvbmx5IHRhcmdldEVxdWl0eSA9IDk1MDtcbiAgcHVibGljIHJlYWRvbmx5IHRhcmdldFJlcHV0YXRpb24gPSA3NTtcblxuICBwdWJsaWMgY2FzaCA9IDE4MDtcbiAgcHVibGljIGNyZWRpdERlYnQgPSAwO1xuICBwdWJsaWMgcmVwdXRhdGlvbiA9IDU1O1xuICBwdWJsaWMgZmxlZXRWYWx1ZSA9IDEyMDtcbiAgcHVibGljIGludmVudG9yeTogUmVjb3JkPEdvb2RUeXBlLCBudW1iZXI+ID0ge1xuICAgIHRpbWJlcjogMSxcbiAgICBhbWJlcjogMSxcbiAgICBoZXJyaW5nOiAxLFxuICAgIHdvb2w6IDEsXG4gIH07XG5cbiAgcHVibGljIHBlbmRpbmdCYXRjaGVzOiBBcHByZW50aWNlQmF0Y2hbXSA9IFtdO1xuICBwdWJsaWMgY29udHJhY3RzOiBQb3J0Q29udHJhY3RbXSA9IFtdO1xuICBwdWJsaWMgYWN0aXZlVm95YWdlczogQWN0aXZlVm95YWdlW10gPSBbXTtcbiAgcHVibGljIGxlZGdlcjogTGVkZ2VyRW50cnlbXSA9IFtdO1xuICBwdWJsaWMgZW5kUmVhc29uID0gJyc7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMucmVzZXQoZmFsc2UpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0KHN0YXJ0UGxheWluZzogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucm5nID0gbXVsYmVycnkzMigxMzc5ICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMTAwMCkpO1xuICAgIHRoaXMubmV4dExlZGdlcklkID0gMTtcbiAgICB0aGlzLmJhdGNoQ291bnRlciA9IDE7XG4gICAgdGhpcy5jb250cmFjdENvdW50ZXIgPSAxO1xuICAgIHRoaXMudm95YWdlQ291bnRlciA9IDE7XG5cbiAgICB0aGlzLnNjcmVlbiA9IHN0YXJ0UGxheWluZyA/ICdwbGF5aW5nJyA6ICd0aXRsZSc7XG4gICAgdGhpcy5waGFzZSA9ICdwbGFubmluZyc7XG4gICAgdGhpcy5zZWFzb24gPSAxO1xuICAgIHRoaXMuY2FzaCA9IDE4MDtcbiAgICB0aGlzLmNyZWRpdERlYnQgPSAwO1xuICAgIHRoaXMucmVwdXRhdGlvbiA9IDU1O1xuICAgIHRoaXMuZmxlZXRWYWx1ZSA9IDEyMDtcbiAgICB0aGlzLmludmVudG9yeSA9IHsgdGltYmVyOiAxLCBhbWJlcjogMSwgaGVycmluZzogMSwgd29vbDogMSB9O1xuICAgIHRoaXMucGVuZGluZ0JhdGNoZXMgPSBbXTtcbiAgICB0aGlzLmNvbnRyYWN0cyA9IFtdO1xuICAgIHRoaXMuYWN0aXZlVm95YWdlcyA9IFtdO1xuICAgIHRoaXMubGVkZ2VyID0gW107XG4gICAgdGhpcy5lbmRSZWFzb24gPSAnJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuXG4gICAgdGhpcy5yZWNvcmRMZWRnZXIoXG4gICAgICAnT3BlbmluZyBMXHUwMEZDYmVjayBXYXJlaG91c2UgQ2FwaXRhbCcsXG4gICAgICAnU2lsdmVyIENvaW4gJiBGbGVldCcsXG4gICAgICAnTWVyY2hhbnQgRXF1aXR5JyxcbiAgICAgIHRoaXMuY2FzaCArIHRoaXMuZmxlZXRWYWx1ZSArIHRoaXMuZ2V0SW52ZW50b3J5VmFsdWUoKVxuICAgICk7XG5cbiAgICB0aGlzLmdlbmVyYXRlU2Vhc29uQ29udGVudCgpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0Q3VycmVudEV2ZW50KCkge1xuICAgIGNvbnN0IGlkeCA9IE1hdGgubWluKHRoaXMuc2Vhc29uIC0gMSwgU0VBU09OX0VWRU5UUy5sZW5ndGggLSAxKTtcbiAgICByZXR1cm4gU0VBU09OX0VWRU5UU1tpZHhdO1xuICB9XG5cbiAgcHVibGljIGdldENyZWRpdExpbWl0KCk6IG51bWJlciB7XG4gICAgLy8gQ3JlZGl0IGxpbmUgZXhwYW5kcyB3aXRoIEd1aWxkIFJlcHV0YXRpb25cbiAgICByZXR1cm4gTWF0aC5tYXgoODAsIE1hdGgucm91bmQoOTAgKyB0aGlzLnJlcHV0YXRpb24gKiAyLjIpKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRJbnZlbnRvcnlWYWx1ZSgpOiBudW1iZXIge1xuICAgIGxldCB0b3RhbCA9IDA7XG4gICAgZm9yIChjb25zdCBnIG9mIEdPT0RfT1JERVIpIHtcbiAgICAgIHRvdGFsICs9IHRoaXMuaW52ZW50b3J5W2ddICogR09PRFNbZ10uYmFzZVZhbHVlO1xuICAgIH1cbiAgICByZXR1cm4gdG90YWw7XG4gIH1cblxuICBwdWJsaWMgZ2V0QmlsbHNSZWNlaXZhYmxlKCk6IG51bWJlciB7XG4gICAgbGV0IHRvdGFsID0gMDtcbiAgICBmb3IgKGNvbnN0IHYgb2YgdGhpcy5hY3RpdmVWb3lhZ2VzKSB7XG4gICAgICBpZiAoIXYucmVzb2x2ZWQgJiYgdi5wYXltZW50ID09PSAnYmlsbF9vZl9leGNoYW5nZScpIHtcbiAgICAgICAgdG90YWwgKz0gdi5ncm9zc1BheW91dDtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHRvdGFsO1xuICB9XG5cbiAgcHVibGljIGdldE5ldEVxdWl0eSgpOiBudW1iZXIge1xuICAgIHJldHVybiBNYXRoLnJvdW5kKFxuICAgICAgdGhpcy5jYXNoICtcbiAgICAgICAgdGhpcy5nZXRJbnZlbnRvcnlWYWx1ZSgpICtcbiAgICAgICAgdGhpcy5nZXRCaWxsc1JlY2VpdmFibGUoKSArXG4gICAgICAgIHRoaXMuZmxlZXRWYWx1ZSAtXG4gICAgICAgIHRoaXMuY3JlZGl0RGVidFxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogU2ltU25hcHNob3Qge1xuICAgIGNvbnN0IGV2dCA9IHRoaXMuZ2V0Q3VycmVudEV2ZW50KCk7XG4gICAgY29uc3QgZXF1aXR5ID0gdGhpcy5nZXROZXRFcXVpdHkoKTtcbiAgICBjb25zdCBjcmVkaXRMaW1pdCA9IHRoaXMuZ2V0Q3JlZGl0TGltaXQoKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHBoYXNlOiB0aGlzLnBoYXNlLFxuICAgICAgc2Vhc29uOiB0aGlzLnNlYXNvbixcbiAgICAgIG1heFNlYXNvbnM6IHRoaXMubWF4U2Vhc29ucyxcbiAgICAgIGNhc2g6IE1hdGgucm91bmQodGhpcy5jYXNoKSxcbiAgICAgIGNyZWRpdERlYnQ6IE1hdGgucm91bmQodGhpcy5jcmVkaXREZWJ0KSxcbiAgICAgIGNyZWRpdExpbWl0LFxuICAgICAgcmVwdXRhdGlvbjogTWF0aC5yb3VuZCh0aGlzLnJlcHV0YXRpb24pLFxuICAgICAgbmV0RXF1aXR5OiBlcXVpdHksXG4gICAgICB0YXJnZXRFcXVpdHk6IHRoaXMudGFyZ2V0RXF1aXR5LFxuICAgICAgdGFyZ2V0UmVwdXRhdGlvbjogdGhpcy50YXJnZXRSZXB1dGF0aW9uLFxuICAgICAgaW52ZW50b3J5VmFsdWU6IHRoaXMuZ2V0SW52ZW50b3J5VmFsdWUoKSxcbiAgICAgIGJpbGxzUmVjZWl2YWJsZTogdGhpcy5nZXRCaWxsc1JlY2VpdmFibGUoKSxcbiAgICAgIGZsZWV0VmFsdWU6IHRoaXMuZmxlZXRWYWx1ZSxcbiAgICAgIGRldmFsdWF0aW9uQWN0aXZlOiBldnQuaXNEZXZhbHVhdGlvbixcbiAgICAgIGN1cnJlbnRFdmVudDogZXZ0LFxuICAgICAgaW52ZW50b3J5OiB7IC4uLnRoaXMuaW52ZW50b3J5IH0sXG4gICAgICBwZW5kaW5nQmF0Y2hlczogdGhpcy5wZW5kaW5nQmF0Y2hlcy5tYXAoKGIpID0+ICh7IC4uLmIgfSkpLFxuICAgICAgY29udHJhY3RzOiB0aGlzLmNvbnRyYWN0cy5tYXAoKGMpID0+ICh7IC4uLmMgfSkpLFxuICAgICAgYWN0aXZlVm95YWdlczogdGhpcy5hY3RpdmVWb3lhZ2VzLm1hcCgodikgPT4gKHsgLi4udiB9KSksXG4gICAgICBsZWRnZXI6IHRoaXMubGVkZ2VyLnNsaWNlKDAsIDI0KSxcbiAgICAgIGVuZFJlYXNvbjogdGhpcy5lbmRSZWFzb24sXG4gICAgICBzY29yZTogZXF1aXR5LFxuICAgICAgbGl2ZXM6IHRoaXMucGhhc2UgPT09ICdiYW5rcnVwdGN5JyA/IDAgOiBNYXRoLm1heCgxLCBNYXRoLmNlaWwoKGNyZWRpdExpbWl0IC0gdGhpcy5jcmVkaXREZWJ0KSAvIDYwKSksXG4gICAgICBwbGF5ZXI6IHsgeDogMjYwLCB5OiAzNjAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSByZWNvcmRMZWRnZXIoXG4gICAgZGVzY3JpcHRpb246IHN0cmluZyxcbiAgICBkZWJpdEFjY291bnQ6IHN0cmluZyxcbiAgICBjcmVkaXRBY2NvdW50OiBzdHJpbmcsXG4gICAgYW1vdW50OiBudW1iZXIsXG4gICAgaXNXYXJuaW5nID0gZmFsc2VcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5sZWRnZXIudW5zaGlmdCh7XG4gICAgICBpZDogdGhpcy5uZXh0TGVkZ2VySWQrKyxcbiAgICAgIHNlYXNvbjogdGhpcy5zZWFzb24sXG4gICAgICBkZXNjcmlwdGlvbixcbiAgICAgIGRlYml0QWNjb3VudCxcbiAgICAgIGNyZWRpdEFjY291bnQsXG4gICAgICBhbW91bnQ6IE1hdGgucm91bmQoYW1vdW50KSxcbiAgICAgIGlzV2FybmluZyxcbiAgICB9KTtcbiAgICBpZiAodGhpcy5sZWRnZXIubGVuZ3RoID4gNDApIHtcbiAgICAgIHRoaXMubGVkZ2VyLmxlbmd0aCA9IDQwO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2VuZXJhdGVTZWFzb25Db250ZW50KCk6IHZvaWQge1xuICAgIGNvbnN0IGV2dCA9IHRoaXMuZ2V0Q3VycmVudEV2ZW50KCk7XG5cbiAgICAvLyAzIEFwcHJlbnRpY2UgYmF0Y2hlcyBwZXIgc2Vhc29uIChhbHdheXMgYXQgbGVhc3QgMSBoaWdoIHF1YWxpdHkgYW5kIDEgZmxhd2VkKVxuICAgIHRoaXMucGVuZGluZ0JhdGNoZXMgPSBbXTtcbiAgICBjb25zdCBxdWFsaXRpZXMgPSBbdHJ1ZSwgZmFsc2UsIHRoaXMucm5nKCkgPiAwLjQ1XTtcbiAgICAvLyBTaHVmZmxlIHF1YWxpdGllcyBkZXRlcm1pbmlzdGljYWxseVxuICAgIGZvciAobGV0IGkgPSBxdWFsaXRpZXMubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgICAgY29uc3QgaiA9IE1hdGguZmxvb3IodGhpcy5ybmcoKSAqIChpICsgMSkpO1xuICAgICAgW3F1YWxpdGllc1tpXSwgcXVhbGl0aWVzW2pdXSA9IFtxdWFsaXRpZXNbal0sIHF1YWxpdGllc1tpXV07XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIGNvbnN0IGdvb2QgPSBHT09EX09SREVSWyh0aGlzLnNlYXNvbiArIGkpICUgR09PRF9PUkRFUi5sZW5ndGhdO1xuICAgICAgY29uc3QgaXNIaWdoUXVhbGl0eSA9IHF1YWxpdGllc1tpXTtcbiAgICAgIGNvbnN0IG5vdGVzID0gaXNIaWdoUXVhbGl0eSA/IFFVQUxJVFlfTk9URVNbZ29vZF0uZ29vZCA6IFFVQUxJVFlfTk9URVNbZ29vZF0uZmxhd2VkO1xuICAgICAgY29uc3Qgbm90ZSA9IG5vdGVzW01hdGguZmxvb3IodGhpcy5ybmcoKSAqIG5vdGVzLmxlbmd0aCldO1xuICAgICAgY29uc3QgYXBwcmVudGljZSA9IEFQUFJFTlRJQ0VfTkFNRVNbTWF0aC5mbG9vcih0aGlzLnJuZygpICogQVBQUkVOVElDRV9OQU1FUy5sZW5ndGgpXTtcbiAgICAgIHRoaXMucGVuZGluZ0JhdGNoZXMucHVzaCh7XG4gICAgICAgIGlkOiBgYmF0Y2hfJHt0aGlzLmJhdGNoQ291bnRlcisrfWAsXG4gICAgICAgIGdvb2QsXG4gICAgICAgIGFwcHJlbnRpY2VOYW1lOiBhcHByZW50aWNlLFxuICAgICAgICB1bml0czogaXNIaWdoUXVhbGl0eSA/ICh0aGlzLnJuZygpID4gMC41NSA/IDIgOiAxKSA6IDEsXG4gICAgICAgIGlzSGlnaFF1YWxpdHksXG4gICAgICAgIGluc3BlY3Rpb25Ob3RlOiBub3RlLFxuICAgICAgICBzdGF0dXM6ICdwZW5kaW5nJyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDMgUG9ydCBjb250cmFjdHMgcGVyIHNlYXNvblxuICAgIGNvbnN0IHBvcnRJZHM6IFBvcnRJZFtdID0gWydicnVnZXMnLCAnYmVyZ2VuJywgJ25vdmdvcm9kJywgJ2xvbmRvbiddO1xuICAgIHRoaXMuY29udHJhY3RzID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIGNvbnN0IHBvcnRJZCA9IHBvcnRJZHNbKHRoaXMuc2Vhc29uICsgaSAtIDEpICUgcG9ydElkcy5sZW5ndGhdO1xuICAgICAgY29uc3QgcG9ydCA9IFBPUlRTW3BvcnRJZF07XG4gICAgICBjb25zdCBnb29kID0gcG9ydC5wcmVmZXJyZWRHb29kc1tpICUgcG9ydC5wcmVmZXJyZWRHb29kcy5sZW5ndGhdO1xuICAgICAgY29uc3QgdW5pdHNSZXF1aXJlZCA9IHRoaXMuc2Vhc29uID49IDQgJiYgaSA9PT0gMCA/IDIgOiAxO1xuICAgICAgY29uc3QgcmVwQm9udXMgPSAxICsgTWF0aC5tYXgoMCwgdGhpcy5yZXB1dGF0aW9uIC0gNTApICogMC4wMDU7XG4gICAgICBjb25zdCBncm9zc1BheW91dCA9IE1hdGgucm91bmQoXG4gICAgICAgIEdPT0RTW2dvb2RdLmJhc2VWYWx1ZSAqIHVuaXRzUmVxdWlyZWQgKiBwb3J0LmJhc2VQYXlvdXRNdWx0ICogKDEgKyBldnQucGF5b3V0Qm9udXMpICogcmVwQm9udXNcbiAgICAgICk7XG4gICAgICB0aGlzLmNvbnRyYWN0cy5wdXNoKHtcbiAgICAgICAgaWQ6IGBjb250cmFjdF8ke3RoaXMuY29udHJhY3RDb3VudGVyKyt9YCxcbiAgICAgICAgcG9ydElkLFxuICAgICAgICBnb29kLFxuICAgICAgICB1bml0c1JlcXVpcmVkLFxuICAgICAgICBncm9zc1BheW91dCxcbiAgICAgICAgc3Rvcm1SaXNrOiBNYXRoLm1pbigwLjc1LCArKHBvcnQuc3Rvcm1SaXNrICsgZXZ0LnN0b3JtQm9udXMpLnRvRml4ZWQoMikpLFxuICAgICAgICBwaXJhdGVSaXNrOiBwb3J0LnBpcmF0ZVJpc2ssXG4gICAgICAgIGRpc3BhdGNoZWQ6IGZhbHNlLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGluc3BlY3RCYXRjaChiYXRjaElkOiBzdHJpbmcsIGRlY2lzaW9uOiAnYXBwcm92ZScgfCAncmV3b3JrJyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdwbGFubmluZycpIHJldHVybjtcbiAgICBjb25zdCBiYXRjaCA9IHRoaXMucGVuZGluZ0JhdGNoZXMuZmluZCgoYikgPT4gYi5pZCA9PT0gYmF0Y2hJZCAmJiBiLnN0YXR1cyA9PT0gJ3BlbmRpbmcnKTtcbiAgICBpZiAoIWJhdGNoKSByZXR1cm47XG5cbiAgICBjb25zdCBnb29kTWV0YSA9IEdPT0RTW2JhdGNoLmdvb2RdO1xuXG4gICAgaWYgKGRlY2lzaW9uID09PSAnYXBwcm92ZScpIHtcbiAgICAgIGJhdGNoLnN0YXR1cyA9ICdhcHByb3ZlZCc7XG4gICAgICB0aGlzLmludmVudG9yeVtiYXRjaC5nb29kXSArPSBiYXRjaC51bml0cztcbiAgICAgIGlmIChiYXRjaC5pc0hpZ2hRdWFsaXR5KSB7XG4gICAgICAgIHRoaXMucmVwdXRhdGlvbiA9IE1hdGgubWluKDEwMCwgdGhpcy5yZXB1dGF0aW9uICsgNik7XG4gICAgICAgIHRoaXMucmVjb3JkTGVkZ2VyKFxuICAgICAgICAgIGBHdWlsZCBTZWFsOiAke2JhdGNoLnVuaXRzfSAke2dvb2RNZXRhLm5hbWV9YCxcbiAgICAgICAgICAnRXhwb3J0IEludmVudG9yeScsXG4gICAgICAgICAgJ0FwcHJlbnRpY2UgR3VpbGQgSW50YWtlJyxcbiAgICAgICAgICBiYXRjaC51bml0cyAqIGdvb2RNZXRhLmJhc2VWYWx1ZVxuICAgICAgICApO1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgICAgIHR5cGU6ICdnb29kJyxcbiAgICAgICAgICBzZng6ICd3YXhfc2VhbCcsXG4gICAgICAgICAgd29ybGRUZXh0OiBgKzYgUmVwIFx1MDBCNyAke2dvb2RNZXRhLm5hbWV9IFNlYWxlZGAsXG4gICAgICAgICAgdG9hc3Q6IGBBcHByb3ZlZCBmaW5lICR7Z29vZE1ldGEubmFtZX0gKCske2JhdGNoLnVuaXRzfSBzdG9jaywgKzYgR3VpbGQgUmVwKS5gLFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMucmVwdXRhdGlvbiA9IE1hdGgubWF4KDAsIHRoaXMucmVwdXRhdGlvbiAtIDkpO1xuICAgICAgICBjb25zdCBmaW5lID0gMTU7XG4gICAgICAgIHRoaXMuc3BlbmRNYXJrcyhmaW5lLCAnR3VpbGQgUXVhbGl0eSBGaW5lIChGbGF3ZWQgRXhwb3J0KScsICdRdWFsaXR5IFBlbmFsdHknLCB0cnVlKTtcbiAgICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgICAgICB0eXBlOiAnYmFkJyxcbiAgICAgICAgICBzZng6ICdyZWplY3RfdGh1ZCcsXG4gICAgICAgICAgd29ybGRUZXh0OiBgLTkgUmVwIFx1MDBCNyBGbGF3ZWQgQmF0Y2ghYCxcbiAgICAgICAgICB0b2FzdDogYEZsYXdlZCAke2dvb2RNZXRhLm5hbWV9IHNsaXBwZWQgcGFzdCEgRm9yZWlnbiBidXllcnMgZmluZWQgeW91IDE1IE1rICgtOSBHdWlsZCBSZXApLmAsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBiYXRjaC5zdGF0dXMgPSAncmV3b3JrZWQnO1xuICAgICAgY29uc3QgcmV3b3JrRmVlID0gMTI7XG4gICAgICB0aGlzLnNwZW5kTWFya3MocmV3b3JrRmVlLCBgUmV3b3JrICR7Z29vZE1ldGEubmFtZX0gdG8gR3VpbGQgU3RhbmRhcmRgLCAnQ3JhZnQgUmV3b3JrIEV4cGVuc2UnLCBmYWxzZSk7XG4gICAgICB0aGlzLmludmVudG9yeVtiYXRjaC5nb29kXSArPSBiYXRjaC51bml0cztcbiAgICAgIGlmICghYmF0Y2guaXNIaWdoUXVhbGl0eSkge1xuICAgICAgICB0aGlzLnJlcHV0YXRpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMucmVwdXRhdGlvbiArIDcpO1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgICAgIHR5cGU6ICdnb29kJyxcbiAgICAgICAgICBzZng6ICdxdWlsbCcsXG4gICAgICAgICAgd29ybGRUZXh0OiBgKzcgUmVwIFx1MDBCNyBTdGFuZGFyZHMgRW5mb3JjZWRgLFxuICAgICAgICAgIHRvYXN0OiBgQ2F1Z2h0IGZsYXdlZCAke2dvb2RNZXRhLm5hbWV9ISBSZXdvcmtlZCB0byBIYW5zYSBncmFkZSAoLTEyIE1rLCArNyBHdWlsZCBSZXApLmAsXG4gICAgICAgIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5yZXB1dGF0aW9uID0gTWF0aC5tYXgoMCwgdGhpcy5yZXB1dGF0aW9uIC0gMik7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICAgICAgdHlwZTogJ2JhZCcsXG4gICAgICAgICAgc2Z4OiAncmVqZWN0X3RodWQnLFxuICAgICAgICAgIHdvcmxkVGV4dDogYC0yIFJlcCBcdTAwQjcgQWxyZWFkeSBQcmltZWAsXG4gICAgICAgICAgdG9hc3Q6IGAke2dvb2RNZXRhLm5hbWV9IHdhcyBhbHJlYWR5IHByaW1lIGdyYWRlOyByZXdvcmsgY29zdCAxMiBNayAoLTIgR3VpbGQgUmVwKS5gLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmNoZWNrQmFua3J1cHRjeSgpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBxdW90ZVZveWFnZShcbiAgICBjb250cmFjdElkOiBzdHJpbmcsXG4gICAgcGF5bWVudDogUGF5bWVudE1ldGhvZCxcbiAgICBzaGlwczogRmxlZXRTaXplLFxuICAgIGluc3VyZWQ6IGJvb2xlYW5cbiAgKTogVm95YWdlUXVvdGUgfCBudWxsIHtcbiAgICBjb25zdCBjb250cmFjdCA9IHRoaXMuY29udHJhY3RzLmZpbmQoKGMpID0+IGMuaWQgPT09IGNvbnRyYWN0SWQpO1xuICAgIGlmICghY29udHJhY3QpIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgZXZ0ID0gdGhpcy5nZXRDdXJyZW50RXZlbnQoKTtcbiAgICBjb25zdCBjYXJnb0Jvb2tWYWx1ZSA9IEdPT0RTW2NvbnRyYWN0Lmdvb2RdLmJhc2VWYWx1ZSAqIGNvbnRyYWN0LnVuaXRzUmVxdWlyZWQ7XG4gICAgY29uc3QgY2hhcnRlckNvc3QgPSBzaGlwcyA9PT0gMSA/IDE1IDogc2hpcHMgPT09IDIgPyAyOCA6IDQwO1xuICAgIGNvbnN0IGNhblVzZUJpbGwgPSB0aGlzLnJlcHV0YXRpb24gPj0gNDA7XG4gICAgY29uc3QgYnVsbGlvblN1cmNoYXJnZSA9XG4gICAgICBwYXltZW50ID09PSAnYnVsbGlvbicgJiYgZXZ0LmlzRGV2YWx1YXRpb24gPyBNYXRoLnJvdW5kKGNhcmdvQm9va1ZhbHVlICogMC4zNSkgOiAwO1xuICAgIGNvbnN0IGJpbGxGZWUgPSBwYXltZW50ID09PSAnYmlsbF9vZl9leGNoYW5nZScgPyBNYXRoLm1heCg1LCBNYXRoLnJvdW5kKGNvbnRyYWN0Lmdyb3NzUGF5b3V0ICogMC4wNCkpIDogMDtcbiAgICBjb25zdCBpbnN1cmFuY2VSYXRlID0gdGhpcy5yZXB1dGF0aW9uID49IDcwID8gMC4xMSA6IDAuMTQ7XG4gICAgY29uc3QgaW5zdXJhbmNlUHJlbWl1bSA9IGluc3VyZWQgPyBNYXRoLm1heCg4LCBNYXRoLnJvdW5kKGNhcmdvQm9va1ZhbHVlICogaW5zdXJhbmNlUmF0ZSkpIDogMDtcbiAgICBjb25zdCB0b3RhbFVwZnJvbnQgPSBjaGFydGVyQ29zdCArIGJ1bGxpb25TdXJjaGFyZ2UgKyBiaWxsRmVlICsgaW5zdXJhbmNlUHJlbWl1bTtcbiAgICBjb25zdCBhdmFpbGFibGVDcmVkaXQgPSBNYXRoLm1heCgwLCB0aGlzLmdldENyZWRpdExpbWl0KCkgLSB0aGlzLmNyZWRpdERlYnQpO1xuICAgIGNvbnN0IG5lZWRzQ3JlZGl0RHJhdyA9IE1hdGgubWF4KDAsIHRvdGFsVXBmcm9udCAtIHRoaXMuY2FzaCk7XG4gICAgY29uc3QgY2FuQWZmb3JkV2l0aENyZWRpdCA9IG5lZWRzQ3JlZGl0RHJhdyA8PSBhdmFpbGFibGVDcmVkaXQ7XG5cbiAgICBsZXQgc3Rvcm1Mb3NzUHJldmlldyA9ICdDYXRhc3Ryb3BoaWMgKDEwMCUgbG9zcyArIHNhbHZhZ2UpJztcbiAgICBpZiAoc2hpcHMgPT09IDEgJiYgaW5zdXJlZCkgc3Rvcm1Mb3NzUHJldmlldyA9ICdQcm90ZWN0ZWQgKDg1JSBjYXJnbyBpbnN1cmVkKSc7XG4gICAgaWYgKHNoaXBzID09PSAyICYmICFpbnN1cmVkKSBzdG9ybUxvc3NQcmV2aWV3ID0gJ1Bvb2xlZCAoNTUlIGNhcmdvIHN1cnZpdmVzKSc7XG4gICAgaWYgKHNoaXBzID09PSAzICYmICFpbnN1cmVkKSBzdG9ybUxvc3NQcmV2aWV3ID0gJ0NvbnZveSAoNzIlIGNhcmdvIHN1cnZpdmVzKSc7XG4gICAgaWYgKHNoaXBzID49IDIgJiYgaW5zdXJlZCkgc3Rvcm1Mb3NzUHJldmlldyA9ICdXZWxsLVByb3RlY3RlZCAofjkyJSByZWNvdmVyZWQpJztcblxuICAgIHJldHVybiB7XG4gICAgICBjaGFydGVyQ29zdCxcbiAgICAgIGJ1bGxpb25TdXJjaGFyZ2UsXG4gICAgICBiaWxsRmVlLFxuICAgICAgaW5zdXJhbmNlUHJlbWl1bSxcbiAgICAgIHRvdGFsVXBmcm9udCxcbiAgICAgIGNhblVzZUJpbGwsXG4gICAgICBjYW5BZmZvcmRXaXRoQ3JlZGl0LFxuICAgICAgbmVlZHNDcmVkaXREcmF3LFxuICAgICAgY2FyZ29Cb29rVmFsdWUsXG4gICAgICBlZmZlY3RpdmVQaXJhdGVSaXNrOiBwYXltZW50ID09PSAnYmlsbF9vZl9leGNoYW5nZScgPyAwIDogY29udHJhY3QucGlyYXRlUmlzayxcbiAgICAgIHN0b3JtTG9zc1ByZXZpZXcsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaFZveWFnZShcbiAgICBjb250cmFjdElkOiBzdHJpbmcsXG4gICAgcGF5bWVudDogUGF5bWVudE1ldGhvZCxcbiAgICBzaGlwczogRmxlZXRTaXplLFxuICAgIGluc3VyZWQ6IGJvb2xlYW5cbiAgKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5waGFzZSAhPT0gJ3BsYW5uaW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNvbnRyYWN0ID0gdGhpcy5jb250cmFjdHMuZmluZCgoYykgPT4gYy5pZCA9PT0gY29udHJhY3RJZCAmJiAhYy5kaXNwYXRjaGVkKTtcbiAgICBpZiAoIWNvbnRyYWN0KSByZXR1cm4gZmFsc2U7XG5cbiAgICBpZiAodGhpcy5pbnZlbnRvcnlbY29udHJhY3QuZ29vZF0gPCBjb250cmFjdC51bml0c1JlcXVpcmVkKSB7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgICB0eXBlOiAnYmFkJyxcbiAgICAgICAgc2Z4OiAncmVqZWN0X3RodWQnLFxuICAgICAgICB0b2FzdDogYE5vdCBlbm91Z2ggaW5zcGVjdGVkICR7R09PRFNbY29udHJhY3QuZ29vZF0ubmFtZX0gaW4gd2FyZWhvdXNlIWAsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBjb25zdCBxdW90ZSA9IHRoaXMucXVvdGVWb3lhZ2UoY29udHJhY3RJZCwgcGF5bWVudCwgc2hpcHMsIGluc3VyZWQpO1xuICAgIGlmICghcXVvdGUpIHJldHVybiBmYWxzZTtcblxuICAgIGlmIChwYXltZW50ID09PSAnYmlsbF9vZl9leGNoYW5nZScgJiYgIXF1b3RlLmNhblVzZUJpbGwpIHtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICAgIHR5cGU6ICdiYWQnLFxuICAgICAgICBzZng6ICdyZWplY3RfdGh1ZCcsXG4gICAgICAgIHRvYXN0OiAnR3VpbGQgUmVwdXRhdGlvbiBtdXN0IGJlIGF0IGxlYXN0IDQwIHRvIGlzc3VlIEJpbGxzIG9mIEV4Y2hhbmdlLicsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBpZiAoIXF1b3RlLmNhbkFmZm9yZFdpdGhDcmVkaXQpIHtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICAgIHR5cGU6ICdiYWQnLFxuICAgICAgICBzZng6ICdyZWplY3RfdGh1ZCcsXG4gICAgICAgIHRvYXN0OiAnSW5zdWZmaWNpZW50IHNpbHZlciBtYXJrcyBhbmQgZ3VpbGQgY3JlZGl0IGZvciB0aGlzIGNoYXJ0ZXIuJyxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIC8vIERlZHVjdCBzdG9jayAmIHVwZnJvbnQgZmVlc1xuICAgIHRoaXMuaW52ZW50b3J5W2NvbnRyYWN0Lmdvb2RdIC09IGNvbnRyYWN0LnVuaXRzUmVxdWlyZWQ7XG4gICAgY29udHJhY3QuZGlzcGF0Y2hlZCA9IHRydWU7XG5cbiAgICBjb25zdCBwb3J0ID0gUE9SVFNbY29udHJhY3QucG9ydElkXTtcbiAgICB0aGlzLnNwZW5kTWFya3MoXG4gICAgICBxdW90ZS50b3RhbFVwZnJvbnQsXG4gICAgICBgRGlzcGF0Y2ggJHtzaGlwc30gQ29nJHtzaGlwcyA+IDEgPyAncycgOiAnJ30gdG8gJHtwb3J0Lm5hbWV9ICgke3BheW1lbnQgPT09ICdiaWxsX29mX2V4Y2hhbmdlJyA/ICdCaWxsIG9mIEV4Y2hhbmdlJyA6ICdHb2xkIEJ1bGxpb24nfSlgLFxuICAgICAgaW5zdXJlZCA/ICdDaGFydGVyICYgTWFyaW5lIEluc3VyYW5jZScgOiAnVm95YWdlIENoYXJ0ZXIgRXhwZW5zZScsXG4gICAgICBxdW90ZS5uZWVkc0NyZWRpdERyYXcgPiAwXG4gICAgKTtcblxuICAgIGlmIChwYXltZW50ID09PSAnYmlsbF9vZl9leGNoYW5nZScpIHtcbiAgICAgIHRoaXMucmVjb3JkTGVkZ2VyKFxuICAgICAgICBgQmlsbCBvZiBFeGNoYW5nZSBEcmF3biBvbiAke3BvcnQubmFtZX1gLFxuICAgICAgICAnQmlsbHMgUmVjZWl2YWJsZScsXG4gICAgICAgICdFeHBvcnQgU2FsZXMgUGVuZGluZycsXG4gICAgICAgIGNvbnRyYWN0Lmdyb3NzUGF5b3V0XG4gICAgICApO1xuICAgIH1cblxuICAgIGNvbnN0IHBpZXJJbmRleCA9IHRoaXMuYWN0aXZlVm95YWdlcy5sZW5ndGggJSAzO1xuICAgIGNvbnN0IHN0b3JtSGl0ID0gdGhpcy5ybmcoKSA8IGNvbnRyYWN0LnN0b3JtUmlzaztcbiAgICBjb25zdCBwaXJhdGVIaXQgPSBwYXltZW50ID09PSAnYnVsbGlvbicgJiYgdGhpcy5ybmcoKSA8IGNvbnRyYWN0LnBpcmF0ZVJpc2s7XG5cbiAgICBjb25zdCB2b3lhZ2U6IEFjdGl2ZVZveWFnZSA9IHtcbiAgICAgIGlkOiBgdm95YWdlXyR7dGhpcy52b3lhZ2VDb3VudGVyKyt9YCxcbiAgICAgIGNvbnRyYWN0SWQ6IGNvbnRyYWN0LmlkLFxuICAgICAgcG9ydElkOiBjb250cmFjdC5wb3J0SWQsXG4gICAgICBnb29kOiBjb250cmFjdC5nb29kLFxuICAgICAgdW5pdHM6IGNvbnRyYWN0LnVuaXRzUmVxdWlyZWQsXG4gICAgICBncm9zc1BheW91dDogY29udHJhY3QuZ3Jvc3NQYXlvdXQsXG4gICAgICBjYXJnb0Jvb2tWYWx1ZTogcXVvdGUuY2FyZ29Cb29rVmFsdWUsXG4gICAgICBwYXltZW50LFxuICAgICAgc2hpcHMsXG4gICAgICBpbnN1cmVkLFxuICAgICAgaW5zdXJhbmNlUHJlbWl1bTogcXVvdGUuaW5zdXJhbmNlUHJlbWl1bSxcbiAgICAgIGNoYXJ0ZXJDb3N0OiBxdW90ZS5jaGFydGVyQ29zdCxcbiAgICAgIHN0b3JtUmlzazogY29udHJhY3Quc3Rvcm1SaXNrLFxuICAgICAgcGlyYXRlUmlzazogcXVvdGUuZWZmZWN0aXZlUGlyYXRlUmlzayxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgc3Rvcm1IaXQsXG4gICAgICBzdG9ybVRyaWdnZXJlZDogZmFsc2UsXG4gICAgICBwaXJhdGVIaXQsXG4gICAgICBwaXJhdGVUcmlnZ2VyZWQ6IGZhbHNlLFxuICAgICAgcmVzb2x2ZWQ6IGZhbHNlLFxuICAgICAgcGF5b3V0UmVjZWl2ZWQ6IDAsXG4gICAgICBpbnN1cmFuY2VDbGFpbVBhaWQ6IDAsXG4gICAgICBvdXRjb21lU3VtbWFyeTogJycsXG4gICAgICBwaWVySW5kZXgsXG4gICAgfTtcblxuICAgIHRoaXMuYWN0aXZlVm95YWdlcy5wdXNoKHZveWFnZSk7XG4gICAgdGhpcy5lbWl0KCd2b3lhZ2VfZGlzcGF0Y2hlZCcsIHZveWFnZSk7XG4gICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgIHR5cGU6ICdnb29kJyxcbiAgICAgIHNmeDogJ2hhcmJvcl9iZWxsJyxcbiAgICAgIHdvcmxkVGV4dDogYCR7c2hpcHN9IENvZyR7c2hpcHMgPiAxID8gJ3MnIDogJyd9IC0+ICR7cG9ydC5uYW1lfWAsXG4gICAgICB0b2FzdDogYERpc3BhdGNoZWQgJHtzaGlwc30gY29nJHtzaGlwcyA+IDEgPyAncycgOiAnJ30gdG8gJHtwb3J0Lm5hbWV9JHtpbnN1cmVkID8gJyAoSW5zdXJlZCknIDogJyAoVW5pbnN1cmVkKSd9LmAsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGJvcnJvd0NyZWRpdChhbW91bnQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdwbGFubmluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBoZWFkcm9vbSA9IHRoaXMuZ2V0Q3JlZGl0TGltaXQoKSAtIHRoaXMuY3JlZGl0RGVidDtcbiAgICBjb25zdCBkcmF3ID0gTWF0aC5taW4oTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChhbW91bnQpKSwgaGVhZHJvb20pO1xuICAgIGlmIChkcmF3IDw9IDApIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLmNyZWRpdERlYnQgKz0gZHJhdztcbiAgICB0aGlzLmNhc2ggKz0gZHJhdztcbiAgICB0aGlzLnJlY29yZExlZGdlcihcbiAgICAgICdDcmVkaXQgTGluZSBEcmF3biAoTFx1MDBGQ2JlY2sgQmFuayknLFxuICAgICAgJ1NpbHZlciBDb2luJyxcbiAgICAgICdCYW5rIENyZWRpdCBQYXlhYmxlJyxcbiAgICAgIGRyYXcsXG4gICAgICB0cnVlXG4gICAgKTtcbiAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgdHlwZTogJ2JhZCcsXG4gICAgICBzZng6ICdxdWlsbCcsXG4gICAgICB0b2FzdDogYERyZXcgJHtkcmF3fSBNayBmcm9tIExcdTAwRkNiZWNrIEJhbmtpbmcgSG91c2UgKHJlZC1pbmsgZGVidCkuYCxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVwYXlDcmVkaXQoYW1vdW50OiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBoYXNlICE9PSAncGxhbm5pbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcGF5ID0gTWF0aC5taW4oTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChhbW91bnQpKSwgdGhpcy5jcmVkaXREZWJ0LCB0aGlzLmNhc2gpO1xuICAgIGlmIChwYXkgPD0gMCkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuY3JlZGl0RGVidCAtPSBwYXk7XG4gICAgdGhpcy5jYXNoIC09IHBheTtcbiAgICB0aGlzLnJlY29yZExlZGdlcihcbiAgICAgICdCYW5rIENyZWRpdCBSZXBhaWQnLFxuICAgICAgJ0JhbmsgQ3JlZGl0IFBheWFibGUnLFxuICAgICAgJ1NpbHZlciBDb2luJyxcbiAgICAgIHBheSxcbiAgICAgIGZhbHNlXG4gICAgKTtcbiAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgdHlwZTogJ2dvb2QnLFxuICAgICAgc2Z4OiAnY29pbl9jbGluaycsXG4gICAgICB0b2FzdDogYFJlcGFpZCAke3BheX0gTWsgb2YgYmFuayBkZWJ0IWAsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGVuZE1hcmtzKFxuICAgIGFtb3VudDogbnVtYmVyLFxuICAgIGRlc2NyaXB0aW9uOiBzdHJpbmcsXG4gICAgZGViaXRBY2NvdW50OiBzdHJpbmcsXG4gICAgd2FybklmQ3JlZGl0OiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGNvc3QgPSBNYXRoLnJvdW5kKGFtb3VudCk7XG4gICAgaWYgKGNvc3QgPD0gMCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmNhc2ggPj0gY29zdCkge1xuICAgICAgdGhpcy5jYXNoIC09IGNvc3Q7XG4gICAgICB0aGlzLnJlY29yZExlZGdlcihkZXNjcmlwdGlvbiwgZGViaXRBY2NvdW50LCAnU2lsdmVyIENvaW4nLCBjb3N0LCB3YXJuSWZDcmVkaXQgJiYgdGhpcy5jcmVkaXREZWJ0ID4gMCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHNob3J0ZmFsbCA9IGNvc3QgLSB0aGlzLmNhc2g7XG4gICAgICB0aGlzLmNhc2ggPSAwO1xuICAgICAgdGhpcy5jcmVkaXREZWJ0ICs9IHNob3J0ZmFsbDtcbiAgICAgIHRoaXMucmVjb3JkTGVkZ2VyKFxuICAgICAgICBgJHtkZXNjcmlwdGlvbn0gKENyZWRpdCBEcmF3ICR7c2hvcnRmYWxsfSBNaylgLFxuICAgICAgICBkZWJpdEFjY291bnQsXG4gICAgICAgICdCYW5rIENyZWRpdCBQYXlhYmxlJyxcbiAgICAgICAgY29zdCxcbiAgICAgICAgdHJ1ZVxuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RhcnRTYWlsaW5nU2Vhc29uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdwbGFubmluZycpIHJldHVybjtcbiAgICB0aGlzLnBoYXNlID0gJ3NhaWxpbmcnO1xuICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICB0eXBlOiAnZ29vZCcsXG4gICAgICBzZng6ICdoYXJib3JfYmVsbCcsXG4gICAgICB0b2FzdDpcbiAgICAgICAgdGhpcy5hY3RpdmVWb3lhZ2VzLmxlbmd0aCA+IDBcbiAgICAgICAgICA/IGBTZWFzb24gJHt0aGlzLnNlYXNvbn0gZmxlZXQgc2V0cyBzYWlsIGFjcm9zcyB0aGUgQmFsdGljICYgTm9ydGggU2VhIWBcbiAgICAgICAgICA6IGBTZWFzb24gJHt0aGlzLnNlYXNvbn0gY2xvc2VzIHdpdGhvdXQgb3V0Ym91bmQgdm95YWdlcy5gLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcblxuICAgIGlmICh0aGlzLmFjdGl2ZVZveWFnZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaFNhaWxpbmdTZWFzb24oKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RlcChkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZCB8fCB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdzYWlsaW5nJykgcmV0dXJuO1xuXG4gICAgY29uc3Qgdm95YWdlRHVyYXRpb24gPSA0LjA7IC8vIHNlY29uZHMgZm9yIGZ1bGwgcm91bmQtdHJpcCBhbmltYXRpb25cbiAgICBsZXQgYWxsUmVzb2x2ZWQgPSB0cnVlO1xuXG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMuYWN0aXZlVm95YWdlcykge1xuICAgICAgaWYgKHYucmVzb2x2ZWQpIGNvbnRpbnVlO1xuICAgICAgdi5wcm9ncmVzcyA9IE1hdGgubWluKDEsIHYucHJvZ3Jlc3MgKyBkdFNlY29uZHMgLyB2b3lhZ2VEdXJhdGlvbik7XG5cbiAgICAgIC8vIE1pZC12b3lhZ2Ugc3Rvcm0gdHJpZ2dlclxuICAgICAgaWYgKHYuc3Rvcm1IaXQgJiYgIXYuc3Rvcm1UcmlnZ2VyZWQgJiYgdi5wcm9ncmVzcyA+PSAwLjM4KSB7XG4gICAgICAgIHYuc3Rvcm1UcmlnZ2VyZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmVtaXQoJ3ZveWFnZV9zdG9ybScsIHYpO1xuICAgICAgfVxuXG4gICAgICAvLyBSZXR1cm4tbGVnIHBpcmF0ZSB0cmlnZ2VyIChvbmx5IGlmIEdvbGQgQnVsbGlvbiEpXG4gICAgICBpZiAodi5waXJhdGVIaXQgJiYgIXYucGlyYXRlVHJpZ2dlcmVkICYmIHYucHJvZ3Jlc3MgPj0gMC42Nikge1xuICAgICAgICB2LnBpcmF0ZVRyaWdnZXJlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuZW1pdCgndm95YWdlX3BpcmF0ZXMnLCB2KTtcbiAgICAgIH1cblxuICAgICAgaWYgKHYucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICB0aGlzLnJlc29sdmVWb3lhZ2Uodik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhbGxSZXNvbHZlZCA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChhbGxSZXNvbHZlZCkge1xuICAgICAgdGhpcy5maW5pc2hTYWlsaW5nU2Vhc29uKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZXNvbHZlVm95YWdlKHY6IEFjdGl2ZVZveWFnZSk6IHZvaWQge1xuICAgIHYucmVzb2x2ZWQgPSB0cnVlO1xuICAgIGNvbnN0IHBvcnQgPSBQT1JUU1t2LnBvcnRJZF07XG4gICAgbGV0IHBheW91dCA9IHYuZ3Jvc3NQYXlvdXQ7XG4gICAgbGV0IGluc3VyYW5jZVBhaWQgPSAwO1xuICAgIGxldCBzYWx2YWdlUGVuYWx0eSA9IDA7XG4gICAgY29uc3Qgbm90ZXM6IHN0cmluZ1tdID0gW107XG5cbiAgICBpZiAodi5zdG9ybUhpdCkge1xuICAgICAgaWYgKHYuc2hpcHMgPT09IDEpIHtcbiAgICAgICAgaWYgKHYuaW5zdXJlZCkge1xuICAgICAgICAgIHBheW91dCA9IDA7XG4gICAgICAgICAgaW5zdXJhbmNlUGFpZCA9IE1hdGgucm91bmQodi5jYXJnb0Jvb2tWYWx1ZSAqIDAuODUpO1xuICAgICAgICAgIG5vdGVzLnB1c2goYE5vcnRoIFNlYSBzdG9ybSB3cmVja2VkIGNvZzsgdW5kZXJ3cml0ZXJzIHBhaWQgJHtpbnN1cmFuY2VQYWlkfSBNa2ApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHBheW91dCA9IDA7XG4gICAgICAgICAgc2FsdmFnZVBlbmFsdHkgPSAzNTtcbiAgICAgICAgICBub3Rlcy5wdXNoKCdVbmluc3VyZWQgc2luZ2xlIGNvZyBsb3N0IGluIE5vcnRoIFNlYSBzdG9ybSEgKC0zNSBNayBzYWx2YWdlKScpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHYuc2hpcHMgPT09IDIpIHtcbiAgICAgICAgcGF5b3V0ID0gTWF0aC5yb3VuZCh2Lmdyb3NzUGF5b3V0ICogMC41NSk7XG4gICAgICAgIGlmICh2Lmluc3VyZWQpIHtcbiAgICAgICAgICBpbnN1cmFuY2VQYWlkID0gTWF0aC5yb3VuZCh2LmNhcmdvQm9va1ZhbHVlICogMC40Mik7XG4gICAgICAgICAgbm90ZXMucHVzaChgU3Rvcm0gZGFtYWdlZCAxIG9mIDIgY29nczsgY29udm95ICYgaW5zdXJhbmNlIHNhdmVkICR7cGF5b3V0ICsgaW5zdXJhbmNlUGFpZH0gTWtgKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBub3Rlcy5wdXNoKGBTdG9ybSBkYW1hZ2VkIDEgb2YgMiBjb2dzOyBwb29sZWQgdmVzc2VsIGRlbGl2ZXJlZCAke3BheW91dH0gTWtgKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcGF5b3V0ID0gTWF0aC5yb3VuZCh2Lmdyb3NzUGF5b3V0ICogMC43Mik7XG4gICAgICAgIGlmICh2Lmluc3VyZWQpIHtcbiAgICAgICAgICBpbnN1cmFuY2VQYWlkID0gTWF0aC5yb3VuZCh2LmNhcmdvQm9va1ZhbHVlICogMC4zKTtcbiAgICAgICAgICBub3Rlcy5wdXNoKGAzLWNvZyBjb252b3kgd2VhdGhlcmVkIHN0b3JtOyBpbnN1cmFuY2UgJiBmbGVldCBzYXZlZCAke3BheW91dCArIGluc3VyYW5jZVBhaWR9IE1rYCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgbm90ZXMucHVzaChgMy1jb2cgY29udm95IGFic29yYmVkIHN0b3JtOyBkZWxpdmVyZWQgJHtwYXlvdXR9IE1rYCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodi5waXJhdGVIaXQgJiYgcGF5b3V0ID4gMCkge1xuICAgICAgY29uc3Qgc3RvbGVuID0gTWF0aC5yb3VuZChwYXlvdXQgKiAwLjYyKTtcbiAgICAgIHBheW91dCAtPSBzdG9sZW47XG4gICAgICBub3Rlcy5wdXNoKGBCYWx0aWMgcGlyYXRlcyBzZWl6ZWQgJHtzdG9sZW59IE1rIG9mIEdvbGQgQnVsbGlvbiFgKTtcbiAgICB9XG5cbiAgICBjb25zdCB0b3RhbEluZmxvdyA9IHBheW91dCArIGluc3VyYW5jZVBhaWQ7XG4gICAgdi5wYXlvdXRSZWNlaXZlZCA9IHBheW91dDtcbiAgICB2Lmluc3VyYW5jZUNsYWltUGFpZCA9IGluc3VyYW5jZVBhaWQ7XG5cbiAgICBpZiAodG90YWxJbmZsb3cgPiAwKSB7XG4gICAgICB0aGlzLmNhc2ggKz0gdG90YWxJbmZsb3c7XG4gICAgICB0aGlzLnJlcHV0YXRpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMucmVwdXRhdGlvbiArICh2LnBheW1lbnQgPT09ICdiaWxsX29mX2V4Y2hhbmdlJyA/IDQgOiAyKSk7XG4gICAgICB0aGlzLnJlY29yZExlZGdlcihcbiAgICAgICAgYCR7cG9ydC5uYW1lfSAke3YucGF5bWVudCA9PT0gJ2JpbGxfb2ZfZXhjaGFuZ2UnID8gJ0JpbGwgU2V0dGxlZCcgOiAnVm95YWdlIFJldHVybid9YCxcbiAgICAgICAgJ1NpbHZlciBDb2luJyxcbiAgICAgICAgdi5wYXltZW50ID09PSAnYmlsbF9vZl9leGNoYW5nZScgPyAnQmlsbHMgUmVjZWl2YWJsZScgOiAnVm95YWdlIFJldmVudWUnLFxuICAgICAgICB0b3RhbEluZmxvdyxcbiAgICAgICAgZmFsc2VcbiAgICAgICk7XG4gICAgfVxuXG4gICAgaWYgKHNhbHZhZ2VQZW5hbHR5ID4gMCkge1xuICAgICAgdGhpcy5yZXB1dGF0aW9uID0gTWF0aC5tYXgoMCwgdGhpcy5yZXB1dGF0aW9uIC0gNSk7XG4gICAgICB0aGlzLnNwZW5kTWFya3MoXG4gICAgICAgIHNhbHZhZ2VQZW5hbHR5LFxuICAgICAgICBgVW5pbnN1cmVkIFNoaXB3cmVjayBTYWx2YWdlICgke3BvcnQubmFtZX0pYCxcbiAgICAgICAgJ1N0b3JtIExvc3MgRXhwZW5zZScsXG4gICAgICAgIHRydWVcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdi5vdXRjb21lU3VtbWFyeSA9XG4gICAgICBub3Rlcy5sZW5ndGggPiAwXG4gICAgICAgID8gbm90ZXMuam9pbignICcpXG4gICAgICAgIDogYFNtb290aCB2b3lhZ2UgdG8gJHtwb3J0Lm5hbWV9ISBTZXR0bGVkICske3RvdGFsSW5mbG93fSBNay5gO1xuXG4gICAgdGhpcy5lbWl0KCd2b3lhZ2VfcmVzb2x2ZWQnLCB2KTtcbiAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgdHlwZTogdG90YWxJbmZsb3cgPiAwICYmIHNhbHZhZ2VQZW5hbHR5ID09PSAwID8gJ2dvb2QnIDogJ2JhZCcsXG4gICAgICBzZng6IHRvdGFsSW5mbG93ID4gMCAmJiBzYWx2YWdlUGVuYWx0eSA9PT0gMCA/ICdjb2luX2NsaW5rJyA6ICdzdG9ybV93YXZlcycsXG4gICAgICB3b3JsZFRleHQ6XG4gICAgICAgIHNhbHZhZ2VQZW5hbHR5ID4gMFxuICAgICAgICAgID8gYFdSRUNLRUQhIC0ke3NhbHZhZ2VQZW5hbHR5fSBNa2BcbiAgICAgICAgICA6IGArJHt0b3RhbEluZmxvd30gTWsgU2V0dGxlZGAsXG4gICAgICB0b2FzdDogdi5vdXRjb21lU3VtbWFyeSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoU2FpbGluZ1NlYXNvbigpOiB2b2lkIHtcbiAgICAvLyBTZWFzb25hbCBiYW5rIGludGVyZXN0IG9uIHJlZC1pbmsgZGVidCArIExcdTAwRkNiZWNrIHdhcmVob3VzZSB1cGtlZXBcbiAgICBpZiAodGhpcy5jcmVkaXREZWJ0ID4gMCkge1xuICAgICAgY29uc3QgaW50ZXJlc3QgPSBNYXRoLm1heCg1LCBNYXRoLnJvdW5kKHRoaXMuY3JlZGl0RGVidCAqIDAuMSkpO1xuICAgICAgdGhpcy5jcmVkaXREZWJ0ICs9IGludGVyZXN0O1xuICAgICAgdGhpcy5yZWNvcmRMZWRnZXIoXG4gICAgICAgIGBCYW5rIENyZWRpdCBJbnRlcmVzdCAoMTAlKWAsXG4gICAgICAgICdJbnRlcmVzdCBFeHBlbnNlJyxcbiAgICAgICAgJ0JhbmsgQ3JlZGl0IFBheWFibGUnLFxuICAgICAgICBpbnRlcmVzdCxcbiAgICAgICAgdHJ1ZVxuICAgICAgKTtcbiAgICB9XG5cbiAgICBjb25zdCB1cGtlZXAgPSAxODtcbiAgICB0aGlzLnNwZW5kTWFya3ModXBrZWVwLCAnTFx1MDBGQ2JlY2sgV2FyZWhvdXNlICYgV2hhcmYgVXBrZWVwJywgJ0hhcmJvciBVcGtlZXAgRXhwZW5zZScsIHRoaXMuY3JlZGl0RGVidCA+IDApO1xuXG4gICAgLy8gQ2hlY2sgQmFua3J1cHRjeSBmaXJzdFxuICAgIGlmICh0aGlzLmNoZWNrQmFua3J1cHRjeSgpKSB7XG4gICAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgRWFybHkgVmljdG9yeVxuICAgIGNvbnN0IGVxdWl0eSA9IHRoaXMuZ2V0TmV0RXF1aXR5KCk7XG4gICAgaWYgKGVxdWl0eSA+PSB0aGlzLnRhcmdldEVxdWl0eSAmJiB0aGlzLnJlcHV0YXRpb24gPj0gdGhpcy50YXJnZXRSZXB1dGF0aW9uKSB7XG4gICAgICB0aGlzLnBoYXNlID0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5lbmRSZWFzb24gPSBgWW91ciBMXHUwMEZDYmVjayBtZXJjaGFudCBob3VzZSByZWFjaGVkICR7ZXF1aXR5fSBNYXJrcyBOZXQgRXF1aXR5IGFuZCAke01hdGgucm91bmQodGhpcy5yZXB1dGF0aW9uKX0gR3VpbGQgU3RhbmRpbmcsIGVhcm5pbmcgYSBzZWF0IG9uIHRoZSBIYW5zZWF0aWMgS29udG9yIENvdW5jaWwhYDtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IHR5cGU6ICdnb29kJywgc2Z4OiAndmljdG9yeV9jaGltZScgfSk7XG4gICAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgRmluYWwgU2Vhc29uIGNvbXBsZXRpb25cbiAgICBpZiAodGhpcy5zZWFzb24gPj0gdGhpcy5tYXhTZWFzb25zKSB7XG4gICAgICBpZiAoZXF1aXR5ID49IDgwMCAmJiB0aGlzLmNyZWRpdERlYnQgPD0gdGhpcy5nZXRDcmVkaXRMaW1pdCgpKSB7XG4gICAgICAgIHRoaXMucGhhc2UgPSAndmljdG9yeSc7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdGhpcy5lbmRSZWFzb24gPSBgQWZ0ZXIgOCBzZWFzb25zIG9mIEJhbHRpYyB0cmFkZSwgeW91ciBob3VzZSBzdGFuZHMgc29sdmVudCB3aXRoICR7ZXF1aXR5fSBNYXJrcyBOZXQgRXF1aXR5IGFuZCAke01hdGgucm91bmQodGhpcy5yZXB1dGF0aW9uKX0gR3VpbGQgU3RhbmRpbmchYDtcbiAgICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHsgdHlwZTogJ2dvb2QnLCBzZng6ICd2aWN0b3J5X2NoaW1lJyB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMucGhhc2UgPSAnYmFua3J1cHRjeSc7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdGhpcy5lbmRSZWFzb24gPSBgU2Vhc29uIDggZW5kZWQgd2l0aCAke2VxdWl0eX0gTWFya3MgTmV0IEVxdWl0eSAoc2hvcnQgb2YgdGhlIDgwMCBNayBIYW5zZWF0aWMgY2hhcnRlciB0aHJlc2hvbGQpLiBCYWxhbmNlIGd1aWxkIHF1YWxpdHksIGJpbGxzIG9mIGV4Y2hhbmdlLCBhbmQgaW5zdXJhbmNlIHRvIHByb3NwZXIhYDtcbiAgICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHsgdHlwZTogJ2JhZCcsIHNmeDogJ3JlamVjdF90aHVkJyB9KTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIHRvIG5leHQgc2Vhc29uXG4gICAgdGhpcy5zZWFzb24gKz0gMTtcbiAgICB0aGlzLmFjdGl2ZVZveWFnZXMgPSBbXTtcbiAgICB0aGlzLnBoYXNlID0gJ3BsYW5uaW5nJztcbiAgICB0aGlzLmdlbmVyYXRlU2Vhc29uQ29udGVudCgpO1xuXG4gICAgY29uc3QgbmV4dEV2dCA9IHRoaXMuZ2V0Q3VycmVudEV2ZW50KCk7XG4gICAgaWYgKG5leHRFdnQuaXNEZXZhbHVhdGlvbikge1xuICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgICAgdHlwZTogJ2JhZCcsXG4gICAgICAgIHNmeDogJ2hhcmJvcl9iZWxsJyxcbiAgICAgICAgdG9hc3Q6IGAke25leHRFdnQudGl0bGV9IFJlbHkgb24gQmlsbHMgb2YgRXhjaGFuZ2UgJiBHdWlsZCBDcmVkaXQhYCxcbiAgICAgIH0pO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrQmFua3J1cHRjeSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5jcmVkaXREZWJ0ID4gdGhpcy5nZXRDcmVkaXRMaW1pdCgpKSB7XG4gICAgICB0aGlzLnBoYXNlID0gJ2JhbmtydXB0Y3knO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5lbmRSZWFzb24gPSBgUmVkLWluayBkZWJ0ICgke01hdGgucm91bmQodGhpcy5jcmVkaXREZWJ0KX0gTWspIGV4Y2VlZGVkIHlvdXIgTFx1MDBGQ2JlY2sgR3VpbGQgY3JlZGl0IGxpbWl0ICgke3RoaXMuZ2V0Q3JlZGl0TGltaXQoKX0gTWspLiBDcmVkaXRvcnMgc2VhbGVkIHRoZSB3YXJlaG91c2VcdTIwMTRwb29sIG11bHRpLXNoaXAgcmlzayBhbmQgYnV5IG1hcmluZSBpbnN1cmFuY2UgdG8gc3RheSBzb2x2ZW50IWA7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgeyB0eXBlOiAnYmFkJywgc2Z4OiAnc3Rvcm1fd2F2ZXMnIH0pO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEdPT0RfT1JERVIsIEdPT0RTLCBQT1JUUyB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgeyBTb3VuZENvbnRyb2xsZXIsIHR5cGUgU2Z4S2V5IH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBHdWlsZEVjb25vbXkgfSBmcm9tICcuL3NpbSc7XG5pbXBvcnQgeyBGbGVldFNpemUsIEZvbGlvVGFiLCBQYXltZW50TWV0aG9kLCBTaW1TbmFwc2hvdCB9IGZyb20gJy4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgRHJhZnRDb25maWcge1xuICBwYXltZW50OiBQYXltZW50TWV0aG9kO1xuICBzaGlwczogRmxlZXRTaXplO1xuICBpbnN1cmVkOiBib29sZWFuO1xufVxuXG5leHBvcnQgY2xhc3MgUGFyY2htZW50VUkge1xuICBwcml2YXRlIGVjb25vbXk6IEd1aWxkRWNvbm9teTtcbiAgcHJpdmF0ZSBzb3VuZDogU291bmRDb250cm9sbGVyO1xuICBwcml2YXRlIGFjdGl2ZVRhYjogRm9saW9UYWIgPSAnaW5zcGVjdCc7XG4gIHByaXZhdGUgY29sbGFwc2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdFBoYXNlID0gJ3BsYW5uaW5nJztcbiAgcHJpdmF0ZSB2b3lhZ2VEcmFmdHMgPSBuZXcgTWFwPHN0cmluZywgRHJhZnRDb25maWc+KCk7XG5cbiAgcHJpdmF0ZSB0b3BIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWh1ZCcpITtcbiAgcHJpdmF0ZSBldmVudFJpYmJvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1yaWJib24nKSE7XG4gIHByaXZhdGUgd29ya3NwYWNlUm93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dvcmtzcGFjZS1yb3cnKSE7XG4gIHByaXZhdGUgc3RvY2tTdHJpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdG9jay1zdHJpcCcpITtcbiAgcHJpdmF0ZSBmb2xpb1BhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZvbGlvLXBhbmVsJykhO1xuICBwcml2YXRlIGZvbGlvQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmb2xpby1ib2R5JykhO1xuICBwcml2YXRlIGZvb3RlclN0YXR1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmb290ZXItc3RhdHVzJykhO1xuICBwcml2YXRlIGJ0blNhaWxTZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNhaWwtc2Vhc29uJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNvbGxhcHNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb2xsYXBzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRpdGxlTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtbW9kYWwnKSE7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgZW5kTW9kYWxDb250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbC1jb250ZW50JykhO1xuICBwcml2YXRlIHRvYXN0QXJlYSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1hcmVhJykhO1xuXG4gIHByaXZhdGUgaHVkU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZWFzb24nKSE7XG4gIHByaXZhdGUgaHVkQ2FzaCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY2FzaCcpITtcbiAgcHJpdmF0ZSBodWREZWJ0Qm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kZWJ0LWJveCcpITtcbiAgcHJpdmF0ZSBodWREZWJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kZWJ0JykhO1xuICBwcml2YXRlIGh1ZFJlcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcmVwJykhO1xuICBwcml2YXRlIGh1ZEVxdWl0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZXF1aXR5JykhO1xuICBwcml2YXRlIGJhZGdlSW5zcGVjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYWRnZS1pbnNwZWN0JykhO1xuICBwcml2YXRlIGJhZGdlVm95YWdlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYWRnZS12b3lhZ2VzJykhO1xuXG4gIGNvbnN0cnVjdG9yKGVjb25vbXk6IEd1aWxkRWNvbm9teSwgc291bmQ6IFNvdW5kQ29udHJvbGxlcikge1xuICAgIHRoaXMuZWNvbm9teSA9IGVjb25vbXk7XG4gICAgdGhpcy5zb3VuZCA9IHNvdW5kO1xuICAgIHRoaXMuYmluZFN0YXRpY0V2ZW50cygpO1xuICAgIHRoaXMuZWNvbm9teS5vbignY2hhbmdlJywgKHNuYXA6IFNpbVNuYXBzaG90KSA9PiB0aGlzLnJlbmRlcihzbmFwKSk7XG4gICAgdGhpcy5lY29ub215Lm9uKCdmZWVkYmFjaycsIChmYjogeyB0eXBlOiBzdHJpbmc7IHNmeD86IFNmeEtleTsgdG9hc3Q/OiBzdHJpbmcgfSkgPT4ge1xuICAgICAgaWYgKGZiLnNmeCkgdGhpcy5zb3VuZC5wbGF5KGZiLnNmeCk7XG4gICAgICBpZiAoZmIudG9hc3QpIHRoaXMuc2hvd1RvYXN0KGZiLnRvYXN0LCBmYi50eXBlID09PSAnYmFkJyk7XG4gICAgfSk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5lY29ub215LmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU3RhdGljRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0TXVzaWMoKTtcbiAgICAgIHRoaXMuc291bmQucGxheSgnd2F4X3NlYWwnKTtcbiAgICAgIHRoaXMuZWNvbm9teS5zdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRNdXNpYygpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbGxhcHNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jb2xsYXBzZWQgPSAhdGhpcy5jb2xsYXBzZWQ7XG4gICAgICB0aGlzLmZvbGlvUGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgnY29sbGFwc2VkJywgdGhpcy5jb2xsYXBzZWQpO1xuICAgICAgdGhpcy5idG5Db2xsYXBzZS50ZXh0Q29udGVudCA9IHRoaXMuY29sbGFwc2VkID8gJ1x1MjVCNCcgOiAnXHUyNUJFJztcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU2FpbFNlYXNvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRNdXNpYygpO1xuICAgICAgdGhpcy5lY29ub215LnN0YXJ0U2FpbGluZ1NlYXNvbigpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5mb2xpby10YWInKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgdGFiID0gYnRuLmRhdGFzZXQudGFiIGFzIEZvbGlvVGFiO1xuICAgICAgICBpZiAodGFiKSB0aGlzLm9wZW5UYWIodGFiKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIG9wZW5UYWIodGFiOiBGb2xpb1RhYik6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlVGFiID0gdGFiO1xuICAgIHRoaXMuY29sbGFwc2VkID0gZmFsc2U7XG4gICAgdGhpcy5mb2xpb1BhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ2NvbGxhcHNlZCcpO1xuICAgIHRoaXMuYnRuQ29sbGFwc2UudGV4dENvbnRlbnQgPSAnXHUyNUJFJztcbiAgICB0aGlzLnNvdW5kLnBsYXkoJ3F1aWxsJywgMC40NSk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5lY29ub215LmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXREcmFmdChjb250cmFjdElkOiBzdHJpbmcsIHNuYXA6IFNpbVNuYXBzaG90KTogRHJhZnRDb25maWcge1xuICAgIGxldCBkcmFmdCA9IHRoaXMudm95YWdlRHJhZnRzLmdldChjb250cmFjdElkKTtcbiAgICBpZiAoIWRyYWZ0KSB7XG4gICAgICBkcmFmdCA9IHtcbiAgICAgICAgcGF5bWVudDogc25hcC5yZXB1dGF0aW9uID49IDQwID8gJ2JpbGxfb2ZfZXhjaGFuZ2UnIDogJ2J1bGxpb24nLFxuICAgICAgICBzaGlwczogMixcbiAgICAgICAgaW5zdXJlZDogdHJ1ZSxcbiAgICAgIH07XG4gICAgICB0aGlzLnZveWFnZURyYWZ0cy5zZXQoY29udHJhY3RJZCwgZHJhZnQpO1xuICAgIH1cbiAgICBpZiAoZHJhZnQucGF5bWVudCA9PT0gJ2JpbGxfb2ZfZXhjaGFuZ2UnICYmIHNuYXAucmVwdXRhdGlvbiA8IDQwKSB7XG4gICAgICBkcmFmdC5wYXltZW50ID0gJ2J1bGxpb24nO1xuICAgIH1cbiAgICByZXR1cm4gZHJhZnQ7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcsIGlzQmFkOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBlbC5jbGFzc05hbWUgPSBgdG9hc3Qke2lzQmFkID8gJyBiYWQnIDogJyd9YDtcbiAgICBlbC50ZXh0Q29udGVudCA9IG1lc3NhZ2U7XG4gICAgdGhpcy50b2FzdEFyZWEuYXBwZW5kQ2hpbGQoZWwpO1xuICAgIHdoaWxlICh0aGlzLnRvYXN0QXJlYS5jaGlsZHJlbi5sZW5ndGggPiAzKSB7XG4gICAgICB0aGlzLnRvYXN0QXJlYS5maXJzdENoaWxkPy5yZW1vdmUoKTtcbiAgICB9XG4gICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgZWwucmVtb3ZlKCk7XG4gICAgfSwgNDIwMCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBpZiAoc25hcC5waGFzZSAhPT0gdGhpcy5sYXN0UGhhc2UpIHtcbiAgICAgIGlmIChzbmFwLnBoYXNlID09PSAnc2FpbGluZycpIHtcbiAgICAgICAgdGhpcy5jb2xsYXBzZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmZvbGlvUGFuZWwuY2xhc3NMaXN0LmFkZCgnY29sbGFwc2VkJyk7XG4gICAgICAgIHRoaXMuYnRuQ29sbGFwc2UudGV4dENvbnRlbnQgPSAnXHUyNUI0JztcbiAgICAgIH0gZWxzZSBpZiAoc25hcC5waGFzZSA9PT0gJ3BsYW5uaW5nJykge1xuICAgICAgICB0aGlzLmNvbGxhcHNlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmZvbGlvUGFuZWwuY2xhc3NMaXN0LnJlbW92ZSgnY29sbGFwc2VkJyk7XG4gICAgICAgIHRoaXMuYnRuQ29sbGFwc2UudGV4dENvbnRlbnQgPSAnXHUyNUJFJztcbiAgICAgICAgdGhpcy5hY3RpdmVUYWIgPSAnaW5zcGVjdCc7XG4gICAgICB9XG4gICAgICB0aGlzLmxhc3RQaGFzZSA9IHNuYXAucGhhc2U7XG4gICAgfVxuXG4gICAgdGhpcy50aXRsZU1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLnRvcEh1ZC5zdHlsZS5kaXNwbGF5ID0gaXNQbGF5aW5nID8gJ2ZsZXgnIDogJ25vbmUnO1xuICAgIHRoaXMuZXZlbnRSaWJib24uc3R5bGUuZGlzcGxheSA9IGlzUGxheWluZyA/ICdibG9jaycgOiAnbm9uZSc7XG4gICAgdGhpcy53b3Jrc3BhY2VSb3cuc3R5bGUuZGlzcGxheSA9IGlzUGxheWluZyA/ICdmbGV4JyA6ICdub25lJztcblxuICAgIC8vIFRvcCBIVUQgc3RhdHNcbiAgICB0aGlzLmh1ZFNlYXNvbi50ZXh0Q29udGVudCA9IGAke3NuYXAuc2Vhc29ufSAvICR7c25hcC5tYXhTZWFzb25zfWA7XG4gICAgdGhpcy5odWRDYXNoLnRleHRDb250ZW50ID0gYCR7c25hcC5jYXNofSBNa2A7XG4gICAgdGhpcy5odWREZWJ0LnRleHRDb250ZW50ID0gYCR7c25hcC5jcmVkaXREZWJ0fSAvICR7c25hcC5jcmVkaXRMaW1pdH1gO1xuICAgIHRoaXMuaHVkUmVwLnRleHRDb250ZW50ID0gYCR7c25hcC5yZXB1dGF0aW9ufSAvICR7c25hcC50YXJnZXRSZXB1dGF0aW9ufWA7XG4gICAgdGhpcy5odWRFcXVpdHkudGV4dENvbnRlbnQgPSBgJHtzbmFwLm5ldEVxdWl0eX0gLyAke3NuYXAudGFyZ2V0RXF1aXR5fWA7XG5cbiAgICAvLyBQdWxzZSBvdXRzdGFuZGluZyBkZWJ0cyBpbiBjcmltc29uIHJlZCBpbmshXG4gICAgY29uc3QgaGFzRGVidCA9IHNuYXAuY3JlZGl0RGVidCA+IDA7XG4gICAgdGhpcy5odWREZWJ0Qm94LmNsYXNzTGlzdC50b2dnbGUoJ2RlYnQtcHVsc2UnLCBoYXNEZWJ0KTtcbiAgICB0aGlzLmZvbGlvUGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgnZGVidC1hbGVydCcsIHNuYXAuY3JlZGl0RGVidCA+PSBzbmFwLmNyZWRpdExpbWl0ICogMC42NSk7XG5cbiAgICAvLyBFdmVudCAvIEN1cnJlbmN5IERldmFsdWF0aW9uIFJpYmJvblxuICAgIHRoaXMuZXZlbnRSaWJib24uY2xhc3NMaXN0LnRvZ2dsZSgnYWxlcnQnLCBzbmFwLmRldmFsdWF0aW9uQWN0aXZlKTtcbiAgICB0aGlzLmV2ZW50UmliYm9uLmlubmVySFRNTCA9IGA8c3Ryb25nPiR7c25hcC5jdXJyZW50RXZlbnQudGl0bGV9Ojwvc3Ryb25nPiAke3NuYXAuY3VycmVudEV2ZW50LmRlc2NyaXB0aW9ufWA7XG5cbiAgICAvLyBXYXJlaG91c2UgU3RvY2sgU3RyaXBcbiAgICB0aGlzLnN0b2NrU3RyaXAuaW5uZXJIVE1MID0gR09PRF9PUkRFUi5tYXAoKGcpID0+IHtcbiAgICAgIGNvbnN0IG0gPSBHT09EU1tnXTtcbiAgICAgIHJldHVybiBgPGRpdiBjbGFzcz1cInN0b2NrLWl0ZW1cIj48aW1nIHNyYz1cIiR7bS5zcHJpdGV9XCIgYWx0PVwiJHttLm5hbWV9XCIgLz48c3Bhbj4ke20ubmFtZS5zcGxpdCgnICcpWzFdIHx8IG0ubmFtZX06ICR7c25hcC5pbnZlbnRvcnlbZ119PC9zcGFuPjwvZGl2PmA7XG4gICAgfSkuam9pbignJyk7XG5cbiAgICAvLyBUYWIgYmFkZ2VzICYgYWN0aXZlIHN0YXRlXG4gICAgY29uc3QgcGVuZGluZ0luc3BlY3Rpb25zID0gc25hcC5wZW5kaW5nQmF0Y2hlcy5maWx0ZXIoKGIpID0+IGIuc3RhdHVzID09PSAncGVuZGluZycpLmxlbmd0aDtcbiAgICBjb25zdCBvcGVuQ29udHJhY3RzID0gc25hcC5jb250cmFjdHMuZmlsdGVyKChjKSA9PiAhYy5kaXNwYXRjaGVkKS5sZW5ndGg7XG4gICAgdGhpcy5iYWRnZUluc3BlY3QudGV4dENvbnRlbnQgPSBTdHJpbmcocGVuZGluZ0luc3BlY3Rpb25zKTtcbiAgICB0aGlzLmJhZGdlSW5zcGVjdC5zdHlsZS5kaXNwbGF5ID0gcGVuZGluZ0luc3BlY3Rpb25zID4gMCA/ICdpbmxpbmUtZmxleCcgOiAnbm9uZSc7XG4gICAgdGhpcy5iYWRnZVZveWFnZXMudGV4dENvbnRlbnQgPSBTdHJpbmcob3BlbkNvbnRyYWN0cyk7XG4gICAgdGhpcy5iYWRnZVZveWFnZXMuc3R5bGUuZGlzcGxheSA9IG9wZW5Db250cmFjdHMgPiAwID8gJ2lubGluZS1mbGV4JyA6ICdub25lJztcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuZm9saW8tdGFiJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYnRuLmRhdGFzZXQudGFiID09PSB0aGlzLmFjdGl2ZVRhYik7XG4gICAgfSk7XG5cbiAgICAvLyBGb290ZXIgc3RhdHVzICYgU2FpbCBTZWFzb24gQ1RBXG4gICAgaWYgKHNuYXAucGhhc2UgPT09ICdzYWlsaW5nJykge1xuICAgICAgdGhpcy5mb290ZXJTdGF0dXMudGV4dENvbnRlbnQgPSBgQ29ncyBhdCBzZWEgKCR7c25hcC5hY3RpdmVWb3lhZ2VzLmxlbmd0aH0gYWN0aXZlIHZveWFnZSR7c25hcC5hY3RpdmVWb3lhZ2VzLmxlbmd0aCA9PT0gMSA/ICcnIDogJ3MnfSkuLi5gO1xuICAgICAgdGhpcy5idG5TYWlsU2Vhc29uLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYnRuU2FpbFNlYXNvbi50ZXh0Q29udGVudCA9ICdTYWlsaW5nLi4uJztcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgZGlzcGF0Y2hlZCA9IHNuYXAuYWN0aXZlVm95YWdlcy5sZW5ndGg7XG4gICAgICB0aGlzLmZvb3RlclN0YXR1cy50ZXh0Q29udGVudCA9XG4gICAgICAgIGRpc3BhdGNoZWQgPiAwXG4gICAgICAgICAgPyBgJHtkaXNwYXRjaGVkfSB2b3lhZ2Uke2Rpc3BhdGNoZWQgPiAxID8gJ3MnIDogJyd9IHJlYWR5IGF0IHRoZSBwaWVycy5gXG4gICAgICAgICAgOiBwZW5kaW5nSW5zcGVjdGlvbnMgPiAwXG4gICAgICAgICAgICA/IGAke3BlbmRpbmdJbnNwZWN0aW9uc30gYXBwcmVudGljZSBiYXRjaCR7cGVuZGluZ0luc3BlY3Rpb25zID4gMSA/ICdlcycgOiAnJ30gYXdhaXRpbmcgc2VhbC5gXG4gICAgICAgICAgICA6ICdEaXNwYXRjaCBjb2dzIG9yIGFkdmFuY2Ugc2Vhc29uLic7XG4gICAgICB0aGlzLmJ0blNhaWxTZWFzb24uZGlzYWJsZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuYnRuU2FpbFNlYXNvbi50ZXh0Q29udGVudCA9IGRpc3BhdGNoZWQgPiAwID8gYFNhaWwgU2Vhc29uICgke2Rpc3BhdGNoZWR9KWAgOiAnRW5kIFNlYXNvbic7XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIHRhYiBib2R5XG4gICAgaWYgKHRoaXMuYWN0aXZlVGFiID09PSAnaW5zcGVjdCcpIHtcbiAgICAgIHRoaXMucmVuZGVySW5zcGVjdFRhYihzbmFwKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlVGFiID09PSAndm95YWdlcycpIHtcbiAgICAgIHRoaXMucmVuZGVyVm95YWdlc1RhYihzbmFwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5yZW5kZXJMZWRnZXJUYWIoc25hcCk7XG4gICAgfVxuXG4gICAgLy8gVmljdG9yeSAvIEJhbmtydXB0Y3kgTW9kYWxcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVuZGVyRW5kTW9kYWwoc25hcCk7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySW5zcGVjdFRhYihzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IHBlbmRpbmcgPSBzbmFwLnBlbmRpbmdCYXRjaGVzLmZpbHRlcigoYikgPT4gYi5zdGF0dXMgPT09ICdwZW5kaW5nJyk7XG4gICAgaWYgKHBlbmRpbmcubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLmZvbGlvQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkXCI+XG4gICAgICAgICAgPGgzIGNsYXNzPVwiY2FyZC10aXRsZVwiPkFsbCBTZWFzb24gJHtzbmFwLnNlYXNvbn0gR29vZHMgSW5zcGVjdGVkPC9oMz5cbiAgICAgICAgICA8cCBjbGFzcz1cImNhcmQtc3ViXCI+WW91ciBMXHUwMEZDYmVjayBndWlsZCBzZWFsIGhhcyBiZWVuIGFwcGxpZWQgdG8gZXZlcnkgYXBwcmVudGljZSBkZWxpdmVyeS4gT3BlbiB0aGUgPHN0cm9uZz5Wb3lhZ2VzPC9zdHJvbmc+IHRhYiB0byBjaGFydGVyIGNvZ3MgZm9yIEJydWdlcywgQmVyZ2VuLCBOb3Znb3JvZCwgb3IgTG9uZG9uLjwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLXNhZ2VcIiBpZD1cImJ0bi1nby12b3lhZ2VzXCI+T3BlbiBWb3lhZ2VzPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuZm9saW9Cb2R5LnF1ZXJ5U2VsZWN0b3IoJyNidG4tZ28tdm95YWdlcycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMub3BlblRhYigndm95YWdlcycpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmZvbGlvQm9keS5pbm5lckhUTUwgPSBwZW5kaW5nXG4gICAgICAubWFwKChiKSA9PiB7XG4gICAgICAgIGNvbnN0IG1ldGEgPSBHT09EU1tiLmdvb2RdO1xuICAgICAgICByZXR1cm4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWhlYWRcIj5cbiAgICAgICAgICAgIDxpbWcgY2xhc3M9XCJjYXJkLWljb25cIiBzcmM9XCIke21ldGEuc3ByaXRlfVwiIGFsdD1cIiR7bWV0YS5uYW1lfVwiIC8+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8aDMgY2xhc3M9XCJjYXJkLXRpdGxlXCI+JHtiLnVuaXRzfSAke21ldGEubmFtZX0gKCR7bWV0YS5iYXNlVmFsdWUgKiBiLnVuaXRzfSBNayk8L2gzPlxuICAgICAgICAgICAgICA8cCBjbGFzcz1cImNhcmQtc3ViXCI+QXBwcmVudGljZTogJHtiLmFwcHJlbnRpY2VOYW1lfTwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJpbnNwZWN0LW5vdGVcIj5cdTIwMUMke2IuaW5zcGVjdGlvbk5vdGV9XHUyMDFEPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtYWN0aW9uc1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1zYWdlXCIgZGF0YS1pbnNwZWN0PVwiYXBwcm92ZVwiIGRhdGEtaWQ9XCIke2IuaWR9XCIgJHtzbmFwLnBoYXNlICE9PSAncGxhbm5pbmcnID8gJ2Rpc2FibGVkJyA6ICcnfT5BcHByb3ZlIFNlYWw8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4taW5rXCIgZGF0YS1pbnNwZWN0PVwicmV3b3JrXCIgZGF0YS1pZD1cIiR7Yi5pZH1cIiAke3NuYXAucGhhc2UgIT09ICdwbGFubmluZycgPyAnZGlzYWJsZWQnIDogJyd9PlJld29yayAoLTEyIE1rKTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgdGhpcy5mb2xpb0JvZHkucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWluc3BlY3RdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGlkID0gYnRuLmRhdGFzZXQuaWQhO1xuICAgICAgICBjb25zdCBkZWNpc2lvbiA9IGJ0bi5kYXRhc2V0Lmluc3BlY3QgYXMgJ2FwcHJvdmUnIHwgJ3Jld29yayc7XG4gICAgICAgIHRoaXMuZWNvbm9teS5pbnNwZWN0QmF0Y2goaWQsIGRlY2lzaW9uKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJWb3lhZ2VzVGFiKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgaHRtbCA9IHNuYXAuY29udHJhY3RzXG4gICAgICAubWFwKChjKSA9PiB7XG4gICAgICAgIGNvbnN0IHBvcnQgPSBQT1JUU1tjLnBvcnRJZF07XG4gICAgICAgIGNvbnN0IG1ldGEgPSBHT09EU1tjLmdvb2RdO1xuICAgICAgICBjb25zdCBzdG9jayA9IHNuYXAuaW52ZW50b3J5W2MuZ29vZF07XG4gICAgICAgIGNvbnN0IGhhc1N0b2NrID0gc3RvY2sgPj0gYy51bml0c1JlcXVpcmVkO1xuICAgICAgICBjb25zdCBkcmFmdCA9IHRoaXMuZ2V0RHJhZnQoYy5pZCwgc25hcCk7XG4gICAgICAgIGNvbnN0IHF1b3RlID0gdGhpcy5lY29ub215LnF1b3RlVm95YWdlKGMuaWQsIGRyYWZ0LnBheW1lbnQsIGRyYWZ0LnNoaXBzLCBkcmFmdC5pbnN1cmVkKSE7XG5cbiAgICAgICAgaWYgKGMuZGlzcGF0Y2hlZCkge1xuICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZFwiIHN0eWxlPVwib3BhY2l0eTowLjc4O1wiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1oZWFkXCI+XG4gICAgICAgICAgICAgICAgPGltZyBjbGFzcz1cImNhcmQtaWNvblwiIHNyYz1cIiR7bWV0YS5zcHJpdGV9XCIgYWx0PVwiJHttZXRhLm5hbWV9XCIgLz5cbiAgICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgICAgPGgzIGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7cG9ydC5uYW1lfSBcdTAwQjcgRGlzcGF0Y2hlZDwvaDM+XG4gICAgICAgICAgICAgICAgICA8cCBjbGFzcz1cImNhcmQtc3ViXCI+JHtjLnVuaXRzUmVxdWlyZWR9ICR7bWV0YS5uYW1lfSBsb2FkZWQgYXQgdGhlIHBpZXIuIENsaWNrIDxzdHJvbmc+U2FpbCBTZWFzb248L3N0cm9uZz4gdG8gZGVwYXJ0ITwvcD5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICBgO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc3Rvcm1QY3QgPSBNYXRoLnJvdW5kKGMuc3Rvcm1SaXNrICogMTAwKTtcbiAgICAgICAgY29uc3QgcGlyYXRlUGN0ID0gTWF0aC5yb3VuZChxdW90ZS5lZmZlY3RpdmVQaXJhdGVSaXNrICogMTAwKTtcbiAgICAgICAgY29uc3QgaXNEYW5nZXJTaW5nbGUgPSBkcmFmdC5zaGlwcyA9PT0gMSAmJiAhZHJhZnQuaW5zdXJlZDtcblxuICAgICAgICByZXR1cm4gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1oZWFkXCI+XG4gICAgICAgICAgICAgIDxpbWcgY2xhc3M9XCJjYXJkLWljb25cIiBzcmM9XCIke21ldGEuc3ByaXRlfVwiIGFsdD1cIiR7bWV0YS5uYW1lfVwiIC8+XG4gICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgPGgzIGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7cG9ydC5uYW1lfSBcdTAwQjcgKyR7Yy5ncm9zc1BheW91dH0gTWs8L2gzPlxuICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiY2FyZC1zdWJcIj5OZWVkcyAke2MudW5pdHNSZXF1aXJlZH0gJHttZXRhLm5hbWV9IChJbiBzdG9jazogJHtzdG9ja30pIFx1MDBCNyAke3BvcnQucmVnaW9ufTwvcD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyaXNrLXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInBpbGwgJHtzdG9ybVBjdCA+PSA0MCA/ICdkYW5nZXInIDogJyd9XCI+U3Rvcm06ICR7c3Rvcm1QY3R9JTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJwaWxsICR7cGlyYXRlUGN0ID4gMCA/ICdkYW5nZXInIDogJ3NhZmUnfVwiPlBpcmFjeTogJHtwaXJhdGVQY3R9JTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJwaWxsICR7aXNEYW5nZXJTaW5nbGUgPyAnZGFuZ2VyJyA6ICdzYWZlJ31cIj4ke3F1b3RlLnN0b3JtTG9zc1ByZXZpZXd9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJvcHRpb24tZ3JvdXBcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJvcHRpb24tbGFiZWxcIj5TZXR0bGVtZW50IE1ldGhvZDwvc3Bhbj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNlZ21lbnRlZFwiPlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7ZHJhZnQucGF5bWVudCA9PT0gJ2JpbGxfb2ZfZXhjaGFuZ2UnID8gJ3NlbGVjdGVkJyA6ICcnfVwiIGRhdGEtZHJhZnQtcGF5PVwiYmlsbF9vZl9leGNoYW5nZVwiIGRhdGEtaWQ9XCIke2MuaWR9XCIgJHshcXVvdGUuY2FuVXNlQmlsbCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgICAgICBCaWxsIG9mIEV4Y2hhbmdlJHtxdW90ZS5jYW5Vc2VCaWxsID8gYCAoJHtxdW90ZS5iaWxsRmVlfSBNaylgIDogJyAoNDArIFJlcCknfVxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7ZHJhZnQucGF5bWVudCA9PT0gJ2J1bGxpb24nID8gKHNuYXAuZGV2YWx1YXRpb25BY3RpdmUgPyAnd2Fybi1zZWxlY3RlZCcgOiAnc2VsZWN0ZWQnKSA6ICcnfVwiIGRhdGEtZHJhZnQtcGF5PVwiYnVsbGlvblwiIGRhdGEtaWQ9XCIke2MuaWR9XCI+XG4gICAgICAgICAgICAgICAgICBHb2xkIEJ1bGxpb24ke3NuYXAuZGV2YWx1YXRpb25BY3RpdmUgPyBgICgrJHtxdW90ZS5idWxsaW9uU3VyY2hhcmdlfSBEZXZhbCEpYCA6ICcgKFBpcmF0ZSBSaXNrKSd9XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJvcHRpb24tZ3JvdXBcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJvcHRpb24tbGFiZWxcIj5GbGVldCBSaXNrIFBvb2xpbmcgJmFtcDsgTWFyaW5lIEluc3VyYW5jZTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNlZ21lbnRlZFwiPlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7ZHJhZnQuc2hpcHMgPT09IDEgPyAoaXNEYW5nZXJTaW5nbGUgPyAnd2Fybi1zZWxlY3RlZCcgOiAnc2VsZWN0ZWQnKSA6ICcnfVwiIGRhdGEtZHJhZnQtc2hpcHM9XCIxXCIgZGF0YS1pZD1cIiR7Yy5pZH1cIj4xIENvZyAoMTUpPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNlZy1idG4gJHtkcmFmdC5zaGlwcyA9PT0gMiA/ICdzZWxlY3RlZCcgOiAnJ31cIiBkYXRhLWRyYWZ0LXNoaXBzPVwiMlwiIGRhdGEtaWQ9XCIke2MuaWR9XCI+MiBDb2dzICgyOCk8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2VnLWJ0biAke2RyYWZ0LnNoaXBzID09PSAzID8gJ3NlbGVjdGVkJyA6ICcnfVwiIGRhdGEtZHJhZnQtc2hpcHM9XCIzXCIgZGF0YS1pZD1cIiR7Yy5pZH1cIj4zIENvZ3MgKDQwKTwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7ZHJhZnQuaW5zdXJlZCA/ICdzZWxlY3RlZCcgOiAnJ31cIiBkYXRhLWRyYWZ0LWlucz1cInRvZ2dsZVwiIGRhdGEtaWQ9XCIke2MuaWR9XCI+XG4gICAgICAgICAgICAgICAgICAke2RyYWZ0Lmluc3VyZWQgPyBgSW5zdXJlZCAoJHtxdW90ZS5pbnN1cmFuY2VQcmVtaXVtfSlgIDogJ1VuaW5zdXJlZCd9XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi13YXhcIiBkYXRhLWRpc3BhdGNoPVwiJHtjLmlkfVwiICR7IWhhc1N0b2NrIHx8ICFxdW90ZS5jYW5BZmZvcmRXaXRoQ3JlZGl0IHx8IHNuYXAucGhhc2UgIT09ICdwbGFubmluZycgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgICAgICAhaGFzU3RvY2tcbiAgICAgICAgICAgICAgICAgICAgPyBgTmVlZCAke21ldGEubmFtZX1gXG4gICAgICAgICAgICAgICAgICAgIDogYERpc3BhdGNoICgke3F1b3RlLnRvdGFsVXBmcm9udH0gTWske3F1b3RlLm5lZWRzQ3JlZGl0RHJhdyA+IDAgPyBgIFx1MDBCNyAke3F1b3RlLm5lZWRzQ3JlZGl0RHJhd30gQ3JlZGl0YCA6ICcnfSlgXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIHRoaXMuZm9saW9Cb2R5LmlubmVySFRNTCA9IGh0bWw7XG5cbiAgICB0aGlzLmZvbGlvQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtZHJhZnQtcGF5XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBkID0gdGhpcy5nZXREcmFmdChidG4uZGF0YXNldC5pZCEsIHNuYXApO1xuICAgICAgICBkLnBheW1lbnQgPSBidG4uZGF0YXNldC5kcmFmdFBheSBhcyBQYXltZW50TWV0aG9kO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3F1aWxsJywgMC40KTtcbiAgICAgICAgdGhpcy5yZW5kZXIodGhpcy5lY29ub215LmdldFNuYXBzaG90KCkpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmZvbGlvQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtZHJhZnQtc2hpcHNdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGQgPSB0aGlzLmdldERyYWZ0KGJ0bi5kYXRhc2V0LmlkISwgc25hcCk7XG4gICAgICAgIGQuc2hpcHMgPSBOdW1iZXIoYnRuLmRhdGFzZXQuZHJhZnRTaGlwcykgYXMgRmxlZXRTaXplO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3F1aWxsJywgMC40KTtcbiAgICAgICAgdGhpcy5yZW5kZXIodGhpcy5lY29ub215LmdldFNuYXBzaG90KCkpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmZvbGlvQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtZHJhZnQtaW5zXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBkID0gdGhpcy5nZXREcmFmdChidG4uZGF0YXNldC5pZCEsIHNuYXApO1xuICAgICAgICBkLmluc3VyZWQgPSAhZC5pbnN1cmVkO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3F1aWxsJywgMC40KTtcbiAgICAgICAgdGhpcy5yZW5kZXIodGhpcy5lY29ub215LmdldFNuYXBzaG90KCkpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmZvbGlvQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtZGlzcGF0Y2hdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGlkID0gYnRuLmRhdGFzZXQuZGlzcGF0Y2ghO1xuICAgICAgICBjb25zdCBkID0gdGhpcy5nZXREcmFmdChpZCwgc25hcCk7XG4gICAgICAgIHRoaXMuZWNvbm9teS5kaXNwYXRjaFZveWFnZShpZCwgZC5wYXltZW50LCBkLnNoaXBzLCBkLmluc3VyZWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckxlZGdlclRhYihzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IHRvdGFsQXNzZXRzID0gc25hcC5jYXNoICsgc25hcC5pbnZlbnRvcnlWYWx1ZSArIHNuYXAuYmlsbHNSZWNlaXZhYmxlICsgc25hcC5mbGVldFZhbHVlO1xuICAgIGNvbnN0IGhlYWRyb29tID0gTWF0aC5tYXgoMCwgc25hcC5jcmVkaXRMaW1pdCAtIHNuYXAuY3JlZGl0RGVidCk7XG5cbiAgICB0aGlzLmZvbGlvQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWdyaWRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1jb2xcIj5cbiAgICAgICAgICA8aDQ+QXNzZXRzIChEci4pPC9oND5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWxpbmVcIj48c3Bhbj5TaWx2ZXIgQ29pbjwvc3Bhbj48c3Bhbj4ke3NuYXAuY2FzaH0gTWs8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1saW5lXCI+PHNwYW4+V2FyZWhvdXNlIEdvb2RzPC9zcGFuPjxzcGFuPiR7c25hcC5pbnZlbnRvcnlWYWx1ZX0gTWs8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1saW5lXCI+PHNwYW4+QmlsbHMgUmVjZWl2YWJsZTwvc3Bhbj48c3Bhbj4ke3NuYXAuYmlsbHNSZWNlaXZhYmxlfSBNazwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWxpbmVcIj48c3Bhbj5XaGFyZiAmYW1wOyBDb2dzPC9zcGFuPjxzcGFuPiR7c25hcC5mbGVldFZhbHVlfSBNazwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWxpbmUgdG90YWxcIj48c3Bhbj5Ub3RhbCBBc3NldHM8L3NwYW4+PHNwYW4+JHt0b3RhbEFzc2V0c30gTWs8L3NwYW4+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWNvbFwiPlxuICAgICAgICAgIDxoND5MaWFiaWxpdGllcyAmYW1wOyBFcXVpdHkgKENyLik8L2g0PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZWRnZXItbGluZSAke3NuYXAuY3JlZGl0RGVidCA+IDAgPyAnZGVidC1wdWxzZScgOiAnJ31cIiBzdHlsZT1cInBhZGRpbmc6MnB4IDRweDtcIj5cbiAgICAgICAgICAgIDxzcGFuPkJhbmsgRGVidDwvc3Bhbj48c3Bhbj4ke3NuYXAuY3JlZGl0RGVidH0gTWs8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1saW5lXCI+PHNwYW4+Q3JlZGl0IExpbWl0PC9zcGFuPjxzcGFuPiR7c25hcC5jcmVkaXRMaW1pdH0gTWs8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1saW5lXCI+PHNwYW4+SW50ZXJlc3QgUmF0ZTwvc3Bhbj48c3Bhbj4xMCUgLyBzZWFzb248L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1saW5lXCI+PHNwYW4+TmV0IEVxdWl0eTwvc3Bhbj48c3Bhbj4ke3NuYXAubmV0RXF1aXR5fSBNazwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWxpbmUgdG90YWxcIj48c3Bhbj5CYWxhbmNlZCBUb3RhbDwvc3Bhbj48c3Bhbj4ke3NuYXAuY3JlZGl0RGVidCArIHNuYXAubmV0RXF1aXR5fSBNazwvc3Bhbj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cImNhcmRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm9wdGlvbi1sYWJlbFwiPkxcdTAwRkNiZWNrIEJhbmtpbmcgSG91c2UgQ3JlZGl0IExpbmUgKEhlYWRyb29tOiAke2hlYWRyb29tfSBNayk8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4taW5rXCIgaWQ9XCJidG4tYm9ycm93LTUwXCIgJHtoZWFkcm9vbSA8IDEwIHx8IHNuYXAucGhhc2UgIT09ICdwbGFubmluZycgPyAnZGlzYWJsZWQnIDogJyd9PkJvcnJvdyA1MCBNazwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4tc2FnZVwiIGlkPVwiYnRuLXJlcGF5LTUwXCIgJHtzbmFwLmNyZWRpdERlYnQgPD0gMCB8fCBzbmFwLmNhc2ggPD0gMCB8fCBzbmFwLnBoYXNlICE9PSAncGxhbm5pbmcnID8gJ2Rpc2FibGVkJyA6ICcnfT5SZXBheSA1MCBNazwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwib3B0aW9uLWxhYmVsXCI+RG91YmxlLUVudHJ5IEpvdXJuYWwgKExhdGVzdCBFbnRyaWVzKTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiam91cm5hbC1saXN0XCI+XG4gICAgICAgICAgJHtzbmFwLmxlZGdlclxuICAgICAgICAgICAgLnNsaWNlKDAsIDEwKVxuICAgICAgICAgICAgLm1hcChcbiAgICAgICAgICAgICAgKGUpID0+IGBcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJqb3VybmFsLWVudHJ5ICR7ZS5pc1dhcm5pbmcgPyAncmVkLWluaycgOiAnJ31cIj5cbiAgICAgICAgICAgICAgPHNwYW4+PHN0cm9uZz5TJHtlLnNlYXNvbn08L3N0cm9uZz4gJHtlLmRlc2NyaXB0aW9ufTxici8+PHNtYWxsPkRyLiAke2UuZGViaXRBY2NvdW50fSAvIENyLiAke2UuY3JlZGl0QWNjb3VudH08L3NtYWxsPjwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gc3R5bGU9XCJ3aGl0ZS1zcGFjZTpub3dyYXA7XCI+JHtlLmFtb3VudH0gTWs8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICBgXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMuZm9saW9Cb2R5LnF1ZXJ5U2VsZWN0b3IoJyNidG4tYm9ycm93LTUwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5lY29ub215LmJvcnJvd0NyZWRpdCg1MCkpO1xuICAgIHRoaXMuZm9saW9Cb2R5LnF1ZXJ5U2VsZWN0b3IoJyNidG4tcmVwYXktNTAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVjb25vbXkucmVwYXlDcmVkaXQoNTApKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1dpbiA9IHNuYXAucGhhc2UgPT09ICd2aWN0b3J5JztcbiAgICB0aGlzLmVuZE1vZGFsQ29udGVudC5pbm5lckhUTUwgPSBgXG4gICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL21lcmNoYW50LnBuZ1wiIGFsdD1cIkx1YmVjayBNZXJjaGFudFwiIGNsYXNzPVwidGl0bGUtY3Jlc3RcIiAvPlxuICAgICAgPGgyIGNsYXNzPVwic2Nyb2xsLXRpdGxlXCIgc3R5bGU9XCJjb2xvcjoke2lzV2luID8gJ3ZhcigtLXNhZ2UpJyA6ICd2YXIoLS1jcmltc29uKSd9O1wiPlxuICAgICAgICAke2lzV2luID8gJ0hhbnNlYXRpYyBLb250b3IgTWFzdGVyIScgOiAnQ291bnRpbmcgSG91c2UgQmFua3J1cHQnfVxuICAgICAgPC9oMj5cbiAgICAgIDxwIGNsYXNzPVwic2Nyb2xsLXN1YnRpdGxlXCI+JHtzbmFwLmVuZFJlYXNvbn08L3A+XG4gICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWdyaWRcIiBzdHlsZT1cInRleHQtYWxpZ246bGVmdDsgbWFyZ2luLWJvdHRvbToxNnB4O1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWNvbFwiPlxuICAgICAgICAgIDxoND5GaW5hbCBTdGFuZGluZzwvaDQ+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1saW5lXCI+PHNwYW4+U2Vhc29ucyBDb21wbGV0ZWQ8L3NwYW4+PHNwYW4+JHtzbmFwLnNlYXNvbn0gLyAke3NuYXAubWF4U2Vhc29uc308L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1saW5lXCI+PHNwYW4+R3VpbGQgUmVwdXRhdGlvbjwvc3Bhbj48c3Bhbj4ke3NuYXAucmVwdXRhdGlvbn08L3NwYW4+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWNvbFwiPlxuICAgICAgICAgIDxoND5GaW5hbCBCYWxhbmNlPC9oND5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWxpbmVcIj48c3Bhbj5OZXQgRXF1aXR5PC9zcGFuPjxzcGFuPiR7c25hcC5uZXRFcXVpdHl9IE1rPC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZWRnZXItbGluZSAke3NuYXAuY3JlZGl0RGVidCA+IDAgPyAnZGVidC1wdWxzZScgOiAnJ31cIj48c3Bhbj5CYW5rIERlYnQ8L3NwYW4+PHNwYW4+JHtzbmFwLmNyZWRpdERlYnR9IE1rPC9zcGFuPjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi13YXggc3RhcnQtY3RhXCIgaWQ9XCJidG4tcmVzdGFydC1nYW1lXCI+T3BlbiBOZXcgTGVkZ2VyPC9idXR0b24+XG4gICAgYDtcblxuICAgIHRoaXMuZW5kTW9kYWxDb250ZW50LnF1ZXJ5U2VsZWN0b3IoJyNidG4tcmVzdGFydC1nYW1lJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy52b3lhZ2VEcmFmdHMuY2xlYXIoKTtcbiAgICAgIHRoaXMuYWN0aXZlVGFiID0gJ2luc3BlY3QnO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCd3YXhfc2VhbCcpO1xuICAgICAgdGhpcy5lY29ub215LnJlc2V0KHRydWUpO1xuICAgIH0pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMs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QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGtCQUFRLEtBQUssRUFBRTtBQUFBLFFBQ2pCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGdCQUFRLFNBQVM7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsU0FBUztBQUNQLGdCQUFRLFNBQVM7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsWUFBWTtBQUNWLGdCQUFRLFVBQVU7QUFBQSxNQUNwQjtBQUFBLE1BQ0EsY0FBYztBQUNaLGdCQUFRLE1BQU0sSUFBSTtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxhQUFhLFNBQWlCLFVBQWdDO0FBQzVELGdCQUFRLGFBQWEsU0FBUyxRQUFRO0FBQUEsTUFDeEM7QUFBQSxNQUNBLGVBQ0UsWUFDQSxTQUNBLE9BQ0EsU0FDQTtBQUNBLGVBQU8sUUFBUSxlQUFlLFlBQVksU0FBUyxPQUFPLE9BQU87QUFBQSxNQUNuRTtBQUFBLE1BQ0EsYUFBYTtBQUNYLGdCQUFRLG1CQUFtQjtBQUFBLE1BQzdCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
