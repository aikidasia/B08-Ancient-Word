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

  // ../tmp/pf-build-phaser-shim-Av2bsj/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-Av2bsj/phaser-global-shim.cjs"(exports, module) {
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
        sfxVolume: 0.72,
        muteStorageKey: "uruk_scribe_ledger_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/uruk_ambience.mp3",
        stylus: "assets/audio/stylus_press.wav",
        stamp: "assets/audio/stamp_thud.wav",
        bell: "assets/audio/caravan_bell.wav",
        success: "assets/audio/chime_success.wav",
        buzz: "assets/audio/dispute_buzz.wav",
        clear: "assets/audio/tablet_clear.wav",
        decree: "assets/audio/decree_carve.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, fadeMs: 600 });
      }
    }
    playSfx(key, jitter = 0.06) {
      this.manager.unlock();
      this.manager.playSfx(key, { jitter });
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var gameAudio = new GameAudio();

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data.ts
  var SEASONS = [
    {
      season: 1,
      title: "Season I: Harvest Dawn",
      subtitle: "Era I \xB7 Early Pictographs",
      era: 1,
      eraLabel: "Pictographs",
      evolutionNote: "Uruk\u2019s temple granaries have outgrown spoken memory and loose clay tokens. Press pictographs and reed quantity wedges (+10, +5, +1) into damp clay before each caravan departs.",
      isDrought: false,
      caravans: [
        {
          id: "s1_c1",
          caravanName: "Euphrates Grain Barge",
          merchantName: "En-merkar of the Reed Marshes",
          flavor: "Freshly threshed winter barley from the lower canal.",
          items: [
            { commodity: "barley", amount: 16 },
            { commodity: "wool", amount: 7 }
          ],
          baseTimeSec: 48,
          taxReward: { barley: 22, wool: 8, silver: 2, temple: 8 }
        },
        {
          id: "s1_c2",
          caravanName: "Steppe Fleece Drovers",
          merchantName: "Nin-banda the Weaver",
          flavor: "Washed highland fleeces and temple silver tithe.",
          items: [
            { commodity: "wool", amount: 15 },
            { commodity: "silver", amount: 6 }
          ],
          baseTimeSec: 46,
          taxReward: { barley: 10, wool: 18, silver: 8, temple: 9 }
        },
        {
          id: "s1_c3",
          caravanName: "Canal Gate Levy",
          merchantName: "Ur-Nammu\u2019s Factor",
          flavor: "Full three-commodity tribute for the Eanna warehouse.",
          items: [
            { commodity: "barley", amount: 21 },
            { commodity: "wool", amount: 12 },
            { commodity: "silver", amount: 5 }
          ],
          baseTimeSec: 50,
          taxReward: { barley: 24, wool: 14, silver: 8, temple: 10 }
        }
      ]
    },
    {
      season: 2,
      title: "Season II: Loom & Granary",
      subtitle: "Era II \xB7 Proto-Cuneiform",
      era: 2,
      eraLabel: "Proto-Cuneiform",
      evolutionNote: "Curved pictographs drag in wet clay! Scribes now press straight angular strokes to record faster. Watch for merchant disputes\u2014audit their claims against the old warehouse clay tokens!",
      isDrought: false,
      caravans: [
        {
          id: "s2_c1",
          caravanName: "Kish Textile Caravan",
          merchantName: "Lugal-zage of the Looms",
          flavor: "Dyed temple cloth and barley tribute from the northern road.",
          items: [
            { commodity: "wool", amount: 23 },
            { commodity: "barley", amount: 18 }
          ],
          baseTimeSec: 44,
          taxReward: { barley: 20, wool: 22, silver: 4, temple: 9 }
        },
        {
          id: "s2_c2",
          caravanName: "Dilmun Silver Skiff",
          merchantName: "Ea-nasir the Copper & Silver Trader",
          flavor: "Merchant disputes the weighing stones\u2014audit flagged!",
          items: [
            { commodity: "silver", amount: 14 },
            { commodity: "barley", amount: 17 },
            { commodity: "wool", amount: 9 }
          ],
          triggersDispute: true,
          baseTimeSec: 46,
          taxReward: { barley: 18, wool: 10, silver: 16, temple: 10 }
        },
        {
          id: "s2_c3",
          caravanName: "South Gate Granary Train",
          merchantName: "Shulgi\u2019s Steward",
          flavor: "Heavy harvest tithe to stock the brickmakers\u2019 quarters.",
          items: [
            { commodity: "barley", amount: 27 },
            { commodity: "wool", amount: 16 },
            { commodity: "silver", amount: 11 }
          ],
          baseTimeSec: 46,
          taxReward: { barley: 28, wool: 16, silver: 12, temple: 10 }
        }
      ]
    },
    {
      season: 3,
      title: "Season III: River Low (Drought)",
      subtitle: "Era III \xB7 Streamlined Cuneiform",
      era: 3,
      eraLabel: "Cuneiform",
      evolutionNote: "A sudden drought parches the Euphrates! Writing has evolved into crisp wedge-shaped cuneiform. First balance household barley rations to unlock the Royal Drought Decree Stamp!",
      isDrought: true,
      rationingChallenge: {
        households: 12,
        daysRemaining: 4,
        minSafeRation: 2,
        maxSafeRation: 3,
        narrative: "River canals have dried and harvest yields fell by half. Set daily barley rations per household so Uruk\u2019s 12 temple households survive 4 days without emptying the granary."
      },
      caravans: [
        {
          id: "s3_c1",
          caravanName: "Emergency Grain Relief",
          merchantName: "High Priestess Enheduanna\u2019s Envoy",
          flavor: "Requires the Royal Drought Decree Stamp alongside tallies!",
          items: [
            { commodity: "barley", amount: 13 },
            { commodity: "wool", amount: 19 }
          ],
          requiresDecree: true,
          baseTimeSec: 45,
          taxReward: { barley: 16, wool: 18, silver: 6, temple: 9 }
        },
        {
          id: "s3_c2",
          caravanName: "Upland Silver & Wool",
          merchantName: "Puzur-Ishtar of Mari",
          flavor: "Merchant challenges the drought surcharge\u2014audit flagged!",
          items: [
            { commodity: "silver", amount: 18 },
            { commodity: "wool", amount: 14 },
            { commodity: "barley", amount: 11 }
          ],
          requiresDecree: true,
          triggersDispute: true,
          baseTimeSec: 46,
          taxReward: { barley: 14, wool: 14, silver: 20, temple: 10 }
        },
        {
          id: "s3_c3",
          caravanName: "Rationed Granary Convoy",
          merchantName: "Overseer Ur-Lamma",
          flavor: "Strict drought decree accounting for the temple workforce.",
          items: [
            { commodity: "barley", amount: 19 },
            { commodity: "silver", amount: 16 },
            { commodity: "wool", amount: 12 }
          ],
          requiresDecree: true,
          baseTimeSec: 45,
          taxReward: { barley: 18, wool: 12, silver: 16, temple: 10 }
        }
      ]
    },
    {
      season: 4,
      title: "Season IV: Ziggurat Dedication",
      subtitle: "Era III \xB7 Master Cuneiform Ledger",
      era: 3,
      eraLabel: "Master Cuneiform",
      evolutionNote: "The waters return and the great Ziggurat nears completion! Seal the final tribute ledgers accurately to dedicate the temple of Uruk.",
      isDrought: false,
      caravans: [
        {
          id: "s4_c1",
          caravanName: "Cedar & Silver Barge",
          merchantName: "Gilgamesh\u2019s River Captain",
          flavor: "Final silver and fleece levy for the sanctuary doors.",
          items: [
            { commodity: "silver", amount: 22 },
            { commodity: "wool", amount: 17 },
            { commodity: "barley", amount: 24 }
          ],
          triggersDispute: true,
          baseTimeSec: 44,
          taxReward: { barley: 24, wool: 16, silver: 22, temple: 12 }
        },
        {
          id: "s4_c2",
          caravanName: "Grand Festival Tribute",
          merchantName: "Council of Uruk Elders",
          flavor: "Seal with the Royal Stamp to dedicate the Ziggurat!",
          items: [
            { commodity: "barley", amount: 28 },
            { commodity: "wool", amount: 21 },
            { commodity: "silver", amount: 19 }
          ],
          requiresDecree: true,
          baseTimeSec: 46,
          taxReward: { barley: 30, wool: 20, silver: 20, temple: 15 }
        }
      ]
    }
  ];
  var ARBITRATION_CASES = [
    {
      merchantName: "Ea-nasir the Silver Trader",
      caravanName: "Dilmun Silver Skiff",
      prompt: "Compare the sealed warehouse clay tokens against the merchant\u2019s claimed tally. Spot any shortfall!",
      warehouseTokens: { barley: 17, wool: 9, silver: 14 },
      merchantClaim: { barley: 17, wool: 9, silver: 10 },
      discrepancy: "silver",
      timeLimitSec: 22,
      timeRemainingSec: 22
    },
    {
      merchantName: "Puzur-Ishtar of Mari",
      caravanName: "Upland Silver & Wool",
      prompt: "Drought surcharge audit! Verify every commodity count against the clay token pouch.",
      warehouseTokens: { barley: 11, wool: 14, silver: 18 },
      merchantClaim: { barley: 7, wool: 14, silver: 18 },
      discrepancy: "barley",
      timeLimitSec: 20,
      timeRemainingSec: 20
    },
    {
      merchantName: "River Captain of Uruk",
      caravanName: "Cedar & Silver Barge",
      prompt: "Final Ziggurat audit! Is the merchant\u2019s ledger honest, or is a commodity short?",
      warehouseTokens: { barley: 24, wool: 17, silver: 22 },
      merchantClaim: { barley: 24, wool: 17, silver: 22 },
      discrepancy: "none",
      timeLimitSec: 20,
      timeRemainingSec: 20
    },
    {
      merchantName: "Disputed Caravan Factor",
      caravanName: "Tax Shortfall Review",
      prompt: "A ledger discrepancy triggered a temple hearing! Compare the clay tokens and identify the mismatch.",
      warehouseTokens: { barley: 15, wool: 12, silver: 8 },
      merchantClaim: { barley: 15, wool: 8, silver: 8 },
      discrepancy: "wool",
      timeLimitSec: 20,
      timeRemainingSec: 20
    }
  ];

  // src/gameController.ts
  function makeEmptyRows() {
    return [
      { commodity: null, tens: 0, fives: 0, ones: 0 },
      { commodity: null, tens: 0, fives: 0, ones: 0 },
      { commodity: null, tens: 0, fives: 0, ones: 0 }
    ];
  }
  var GameController = class extends eventemitter3_default {
    state;
    arbitrationPoolIndex = 0;
    constructor() {
      super();
      this.state = this.createInitialState();
    }
    createInitialState() {
      const reserves = { barley: 80, wool: 35, silver: 20 };
      return {
        screen: "title",
        phase: "evolution",
        score: 0,
        lives: 5,
        victory: false,
        endReason: "",
        seasonIndex: 0,
        seasonNumber: 1,
        caravanIndex: 0,
        caravansInSeason: SEASONS[0].caravans.length,
        era: 1,
        reserves,
        reputation: 70,
        templeProgress: 10,
        decreeUnlocked: false,
        decreeStamped: false,
        activeRowIndex: 0,
        rows: makeEmptyRows(),
        caravanTimeRemaining: SEASONS[0].caravans[0].baseTimeSec,
        caravanTimeTotal: SEASONS[0].caravans[0].baseTimeSec,
        currentManifest: null,
        arbitration: null,
        rationing: null,
        stats: {
          manifestsPerfect: 0,
          manifestsTotal: 0,
          disputesWon: 0,
          disputesTotal: 0,
          decreesCarved: 0
        },
        paused: false,
        player: {
          season: 1,
          era: 1,
          reputation: 70,
          templeProgress: 10,
          reserves: { ...reserves }
        }
      };
    }
    getState() {
      return this.state;
    }
    startNewGame() {
      this.arbitrationPoolIndex = 0;
      this.state = this.createInitialState();
      this.state.screen = "playing";
      this.beginSeason(0);
      this.emit("sfx", "bell");
    }
    pause() {
      this.state.paused = true;
      this.syncAndEmit();
    }
    resume() {
      this.state.paused = false;
      this.syncAndEmit();
    }
    sim(seconds) {
      if (this.state.screen !== "playing" || this.state.paused) return;
      const step = 0.05;
      let remaining = Math.max(0, seconds);
      while (remaining > 1e-4) {
        const dt = Math.min(step, remaining);
        this.tick(dt);
        remaining -= dt;
        if (this.state.screen !== "playing") break;
      }
    }
    tick(dt) {
      if (this.state.screen !== "playing" || this.state.paused) return;
      if (this.state.phase === "ledger" && this.state.currentManifest) {
        this.state.caravanTimeRemaining = Math.max(0, this.state.caravanTimeRemaining - dt);
        if (this.state.caravanTimeRemaining <= 0) {
          this.handleCaravanTimeout();
        } else {
          this.syncAndEmit();
        }
      } else if (this.state.phase === "arbitration" && this.state.arbitration) {
        this.state.arbitration.timeRemainingSec = Math.max(0, this.state.arbitration.timeRemainingSec - dt);
        if (this.state.arbitration.timeRemainingSec <= 0) {
          this.resolveArbitrationTimeout();
        } else {
          this.syncAndEmit();
        }
      }
    }
    acknowledgeEvolution() {
      if (this.state.screen !== "playing" || this.state.phase !== "evolution") return;
      const season = SEASONS[this.state.seasonIndex];
      if (season.isDrought && season.rationingChallenge && !this.state.decreeUnlocked) {
        this.openRationingPhase();
      } else {
        this.loadCaravan(0);
      }
    }
    selectRow(rowIndex) {
      if (this.state.screen !== "playing" || this.state.phase !== "ledger") return;
      if (rowIndex < 0 || rowIndex >= this.state.rows.length) return;
      this.state.activeRowIndex = rowIndex;
      this.emit("sfx", "stylus");
      this.syncAndEmit();
    }
    stampCommodity(commodity) {
      if (this.state.screen !== "playing" || this.state.phase !== "ledger") return;
      const current = this.state.rows[this.state.activeRowIndex];
      if (current.commodity && current.commodity !== commodity && current.tens + current.fives + current.ones > 0) {
        const emptyIdx = this.state.rows.findIndex((r) => r.commodity === null);
        if (emptyIdx !== -1) {
          this.state.activeRowIndex = emptyIdx;
        }
      }
      const row = this.state.rows[this.state.activeRowIndex];
      row.commodity = commodity;
      this.emit("sfx", "stylus");
      this.emit("stylusPress", this.state.activeRowIndex, 0.08);
      this.syncAndEmit();
    }
    stampWedge(value) {
      if (this.state.screen !== "playing" || this.state.phase !== "ledger") return;
      const row = this.state.rows[this.state.activeRowIndex];
      const totalWedges = row.tens + row.fives + row.ones;
      if (totalWedges >= 12) {
        this.emit("toast", { message: "Row full\u2014smooth clay or switch rows.", tone: "warn" });
        return;
      }
      if (value === 10) row.tens += 1;
      else if (value === 5) row.fives += 1;
      else row.ones += 1;
      this.emit("sfx", "stylus");
      this.emit("stylusPress", this.state.activeRowIndex, Math.min(0.92, 0.24 + (totalWedges + 1) * 0.07));
      this.syncAndEmit();
    }
    clearActiveRow() {
      if (this.state.screen !== "playing" || this.state.phase !== "ledger") return;
      this.state.rows[this.state.activeRowIndex] = { commodity: null, tens: 0, fives: 0, ones: 0 };
      this.emit("sfx", "clear");
      this.syncAndEmit();
    }
    stampDecree() {
      if (this.state.screen !== "playing" || this.state.phase !== "ledger") return;
      if (!this.state.decreeUnlocked) {
        this.emit("toast", { message: "Royal Decree Stamp unlocks during the Season III Drought.", tone: "info" });
        return;
      }
      this.state.decreeStamped = !this.state.decreeStamped;
      if (this.state.decreeStamped) {
        this.emit("sfx", "decree");
        this.emit("sealStamp", true);
        this.emit("toast", { message: "Royal Drought Decree stamped onto the clay!", tone: "good" });
      } else {
        this.emit("sfx", "clear");
      }
      this.syncAndEmit();
    }
    sealAndDispatch() {
      if (this.state.screen !== "playing" || this.state.phase !== "ledger" || !this.state.currentManifest) return;
      const manifest = this.state.currentManifest;
      this.state.stats.manifestsTotal += 1;
      const recorded = { barley: 0, wool: 0, silver: 0 };
      let hasAmbiguousRow = false;
      for (const r of this.state.rows) {
        const sum = r.tens * 10 + r.fives * 5 + r.ones;
        if (r.commodity === null && sum > 0) {
          hasAmbiguousRow = true;
        } else if (r.commodity !== null && sum > 0) {
          recorded[r.commodity] += sum;
        }
      }
      const expected = { barley: 0, wool: 0, silver: 0 };
      for (const item of manifest.items) {
        expected[item.commodity] += item.amount;
      }
      const countsMatch = !hasAmbiguousRow && recorded.barley === expected.barley && recorded.wool === expected.wool && recorded.silver === expected.silver;
      const decreeOk = !manifest.requiresDecree || this.state.decreeStamped;
      const isPerfect = countsMatch && decreeOk;
      this.emit("sealStamp", false);
      if (isPerfect) {
        this.state.stats.manifestsPerfect += 1;
        const timeBonus = Math.round(this.state.caravanTimeRemaining * 4);
        this.state.score += 150 + timeBonus;
        this.state.reserves.barley += manifest.taxReward.barley;
        this.state.reserves.wool += manifest.taxReward.wool;
        this.state.reserves.silver += manifest.taxReward.silver;
        this.state.templeProgress = Math.min(100, this.state.templeProgress + manifest.taxReward.temple);
        this.state.reputation = Math.min(100, this.state.reputation + 5);
        this.emit("sfx", "success");
        this.emit("toast", {
          message: `Sealed accurately! +${150 + timeBonus} pts \xB7 Temple +${manifest.taxReward.temple}%`,
          tone: "good"
        });
        if (manifest.triggersDispute) {
          this.openArbitration(manifest.caravanName, manifest.merchantName);
          return;
        }
      } else {
        const reason = !decreeOk ? "Missing Royal Decree Stamp!" : hasAmbiguousRow ? "Ambiguous tally (missing commodity sign)!" : "Tally mismatch caused a tax shortfall!";
        this.state.reputation = Math.max(0, this.state.reputation - 18);
        this.state.reserves.barley = Math.max(0, this.state.reserves.barley - 10);
        this.state.score = Math.max(0, this.state.score - 40);
        this.emit("sfx", "buzz");
        this.emit("toast", { message: `${reason} Reputation -18`, tone: "bad" });
        if (this.checkDefeat()) return;
        if (manifest.triggersDispute || this.state.seasonNumber >= 2) {
          this.openArbitration(manifest.caravanName, manifest.merchantName);
          return;
        }
      }
      this.advanceAfterCaravan();
    }
    submitArbitrationVerdict(choice) {
      if (this.state.screen !== "playing" || this.state.phase !== "arbitration" || !this.state.arbitration) return;
      const arb = this.state.arbitration;
      this.state.stats.disputesTotal += 1;
      if (choice === arb.discrepancy) {
        this.state.stats.disputesWon += 1;
        const bonus = 120 + Math.round(arb.timeRemainingSec * 5);
        this.state.score += bonus;
        this.state.reputation = Math.min(100, this.state.reputation + 14);
        this.state.templeProgress = Math.min(100, this.state.templeProgress + 5);
        this.emit("sfx", "success");
        this.emit("toast", {
          message: `Dispute resolved! Merchant Reputation +14 \xB7 +${bonus} pts`,
          tone: "good"
        });
      } else {
        this.state.reputation = Math.max(0, this.state.reputation - 16);
        this.state.reserves.silver = Math.max(0, this.state.reserves.silver - 4);
        this.emit("sfx", "buzz");
        this.emit("toast", {
          message: arb.discrepancy === "none" ? "Wrong call\u2014the merchant\u2019s ledger was actually accurate! Rep -16" : `Missed shortfall in ${arb.discrepancy.toUpperCase()}! Rep -16`,
          tone: "bad"
        });
        if (this.checkDefeat()) return;
      }
      this.state.arbitration = null;
      this.advanceAfterCaravan();
    }
    adjustRation(delta) {
      if (this.state.screen !== "playing" || this.state.phase !== "rationing" || !this.state.rationing) return;
      const next = Math.max(1, Math.min(6, this.state.rationing.rationPerHousehold + delta));
      this.state.rationing.rationPerHousehold = next;
      this.emit("sfx", "stylus");
      this.syncAndEmit();
    }
    carveDroughtDecree() {
      if (this.state.screen !== "playing" || this.state.phase !== "rationing" || !this.state.rationing) return;
      const rat = this.state.rationing;
      const totalNeeded = rat.rationPerHousehold * rat.households * rat.daysRemaining;
      if (totalNeeded > rat.barleyAvailable) {
        this.emit("sfx", "buzz");
        this.emit("toast", {
          message: `Granary shortfall! ${totalNeeded} barley needed exceeds ${rat.barleyAvailable} in reserve. Lower rations!`,
          tone: "bad"
        });
        return;
      }
      if (rat.rationPerHousehold < rat.minSafeRation) {
        this.emit("sfx", "buzz");
        this.emit("toast", {
          message: "Too meager! Households will starve at 1 ration/day. Raise daily rations.",
          tone: "warn"
        });
        return;
      }
      this.state.reserves.barley = Math.max(10, this.state.reserves.barley - totalNeeded);
      this.state.decreeUnlocked = true;
      this.state.stats.decreesCarved += 1;
      this.state.score += 200;
      this.state.reputation = Math.min(100, this.state.reputation + 10);
      this.state.templeProgress = Math.min(100, this.state.templeProgress + 8);
      this.state.rationing = null;
      this.emit("sfx", "decree");
      this.emit("sealStamp", true);
      this.emit("toast", {
        message: "Drought Decree carved! Royal Stamp unlocked for Season III\u2013IV tablets.",
        tone: "good"
      });
      this.loadCaravan(0);
    }
    continueNextSeason() {
      if (this.state.screen !== "playing" || this.state.phase !== "season_end") return;
      const nextIdx = this.state.seasonIndex + 1;
      if (nextIdx >= SEASONS.length) {
        this.triggerEndGame(true, "Uruk\u2019s Great Ziggurat stands complete, funded by your flawless cuneiform ledgers!");
        return;
      }
      this.beginSeason(nextIdx);
    }
    beginSeason(seasonIndex) {
      const season = SEASONS[seasonIndex];
      this.state.seasonIndex = seasonIndex;
      this.state.seasonNumber = season.season;
      this.state.era = season.era;
      this.state.caravanIndex = 0;
      this.state.caravansInSeason = season.caravans.length;
      this.state.rows = makeEmptyRows();
      this.state.decreeStamped = false;
      this.state.activeRowIndex = 0;
      this.state.currentManifest = null;
      if (seasonIndex === 0) {
        this.loadCaravan(0);
        this.emit("toast", {
          message: "Era I Pictographs: Stamp Barley & Wool wedges, then Seal!",
          tone: "info"
        });
      } else {
        this.state.phase = "evolution";
        this.syncAndEmit();
      }
    }
    openRationingPhase() {
      const season = SEASONS[this.state.seasonIndex];
      const cfg = season.rationingChallenge;
      const minNeededForTwo = cfg.households * cfg.daysRemaining * cfg.minSafeRation;
      const capForThree = cfg.households * cfg.daysRemaining * cfg.maxSafeRation + 18;
      const barleyAvailable = Math.max(minNeededForTwo + 16, Math.min(this.state.reserves.barley, capForThree));
      this.state.reserves.barley = barleyAvailable;
      const rationing = {
        households: cfg.households,
        daysRemaining: cfg.daysRemaining,
        barleyAvailable,
        rationPerHousehold: 4,
        // Starts too high so player actively balances it!
        minSafeRation: cfg.minSafeRation,
        maxSafeRation: cfg.maxSafeRation,
        narrative: cfg.narrative,
        decreeCarved: false
      };
      this.state.rationing = rationing;
      this.state.phase = "rationing";
      this.emit("sfx", "bell");
      this.syncAndEmit();
    }
    loadCaravan(caravanIdx) {
      const season = SEASONS[this.state.seasonIndex];
      const manifest = season.caravans[caravanIdx];
      const repBonusSec = this.state.reputation >= 80 ? 8 : this.state.reputation >= 60 ? 4 : 0;
      const totalTime = manifest.baseTimeSec + repBonusSec;
      this.state.caravanIndex = caravanIdx;
      this.state.currentManifest = manifest;
      this.state.caravanTimeTotal = totalTime;
      this.state.caravanTimeRemaining = totalTime;
      this.state.rows = makeEmptyRows();
      this.state.activeRowIndex = 0;
      this.state.decreeStamped = false;
      this.state.phase = "ledger";
      this.emit("sfx", "bell");
      this.emit("tabletSwap");
      this.syncAndEmit();
    }
    handleCaravanTimeout() {
      this.state.stats.manifestsTotal += 1;
      this.state.reputation = Math.max(0, this.state.reputation - 20);
      this.state.reserves.barley = Math.max(0, this.state.reserves.barley - 12);
      this.emit("sfx", "buzz");
      this.emit("toast", { message: "Caravan departed before the tablet was sealed! Reputation -20", tone: "bad" });
      if (this.checkDefeat()) return;
      this.advanceAfterCaravan();
    }
    openArbitration(caravanName, merchantName) {
      const template = ARBITRATION_CASES[this.arbitrationPoolIndex % ARBITRATION_CASES.length];
      this.arbitrationPoolIndex += 1;
      const arb = {
        ...template,
        caravanName: caravanName || template.caravanName,
        merchantName: merchantName || template.merchantName,
        warehouseTokens: { ...template.warehouseTokens },
        merchantClaim: { ...template.merchantClaim },
        timeRemainingSec: template.timeLimitSec
      };
      this.state.arbitration = arb;
      this.state.phase = "arbitration";
      this.emit("sfx", "bell");
      this.syncAndEmit();
    }
    resolveArbitrationTimeout() {
      this.state.stats.disputesTotal += 1;
      this.state.reputation = Math.max(0, this.state.reputation - 16);
      this.state.arbitration = null;
      this.emit("sfx", "buzz");
      this.emit("toast", { message: "Arbitration timer expired! Merchant walked out. Rep -16", tone: "bad" });
      if (this.checkDefeat()) return;
      this.advanceAfterCaravan();
    }
    advanceAfterCaravan() {
      const season = SEASONS[this.state.seasonIndex];
      const nextCaravan = this.state.caravanIndex + 1;
      if (nextCaravan < season.caravans.length) {
        this.loadCaravan(nextCaravan);
      } else {
        if (this.state.seasonIndex === SEASONS.length - 1) {
          this.state.templeProgress = Math.max(this.state.templeProgress, 100);
          this.triggerEndGame(true, "Uruk\u2019s Great Ziggurat stands complete, funded by your master cuneiform ledgers!");
        } else {
          this.state.phase = "season_end";
          this.state.currentManifest = null;
          this.emit("sfx", "success");
          this.syncAndEmit();
        }
      }
    }
    checkDefeat() {
      if (this.state.reputation <= 0) {
        this.triggerEndGame(false, "Merchant trust collapsed after repeated tax shortfalls, stalling temple construction.");
        return true;
      }
      if (this.state.reserves.barley <= 0) {
        this.triggerEndGame(false, "The temple barley granary ran dry before harvest could arrive.");
        return true;
      }
      return false;
    }
    triggerEndGame(victory, reason) {
      this.state.screen = "gameover";
      this.state.victory = victory;
      this.state.endReason = reason;
      this.state.currentManifest = null;
      this.state.arbitration = null;
      this.state.rationing = null;
      this.emit("sfx", victory ? "decree" : "buzz");
      this.syncAndEmit();
    }
    syncAndEmit() {
      this.state.lives = this.state.screen === "gameover" && !this.state.victory ? 0 : Math.max(1, Math.ceil(this.state.reputation / 20));
      this.state.player = {
        season: this.state.seasonNumber,
        era: this.state.era,
        reputation: this.state.reputation,
        templeProgress: this.state.templeProgress,
        reserves: { ...this.state.reserves }
      };
      this.emit("stateChanged", this.state);
    }
  };

  // src/tabletScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/glyphs.ts
  var COMMODITIES = {
    barley: {
      id: "barley",
      label: "Barley",
      sumerianName: "\u0160E",
      tokenPath: "assets/sprites/token_barley.png",
      accentColor: "#d49a3a",
      eraDescriptions: {
        1: "Curved stalk of bearded barley grain",
        2: "Straightened stalk with 3 angled grain strokes",
        3: "Streamlined 3-wedge horizontal cuneiform sign"
      }
    },
    wool: {
      id: "wool",
      label: "Wool",
      sumerianName: "S\xCDG",
      tokenPath: "assets/sprites/token_wool.png",
      accentColor: "#c9a678",
      eraDescriptions: {
        1: "Looped fleece tuft tied with cross-strands",
        2: "Boxed diamond grid with twin cross-cuts",
        3: "Crisp crossed-wedge comb impression"
      }
    },
    silver: {
      id: "silver",
      label: "Silver",
      sumerianName: "K\xD9.BABBAR",
      tokenPath: "assets/sprites/token_silver.png",
      accentColor: "#9eb2bf",
      eraDescriptions: {
        1: "Hammered temple silver ring with radiant notch",
        2: "Faceted hexagonal ring with twin glint lines",
        3: "Twin opposing arrowheads flanking a central wedge"
      }
    }
  };
  var COMMODITY_ORDER = ["barley", "wool", "silver"];
  function getCommoditySvg(commodity, era, size = 36) {
    const s = size;
    if (commodity === "barley") {
      if (era === 1) {
        return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 41 C24 30, 24 18, 24 8" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M24 16 C17 15, 14 11, 15 7 C19 8, 23 11, 24 16Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 16 C31 15, 34 11, 33 7 C29 8, 25 11, 24 16Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 25 C16 24, 13 20, 14 16 C18 17, 22 20, 24 25Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 25 C32 24, 35 20, 34 16 C30 17, 26 20, 24 25Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 34 C17 33, 14 29, 15 25 C19 26, 22 29, 24 34Z" fill="currentColor" opacity="0.88"/>
        <path d="M24 34 C31 33, 34 29, 33 25 C29 26, 26 29, 24 34Z" fill="currentColor" opacity="0.88"/>
      </svg>`;
      }
      if (era === 2) {
        return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M8 24 L40 24" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M14 24 L20 13 M23 24 L29 13 M32 24 L38 13" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M14 24 L20 35 M23 24 L29 35 M32 24 L38 35" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`;
      }
      return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="7,24 14,19 42,24 14,29" fill="currentColor"/>
      <polygon points="15,10 21,11 19,22" fill="currentColor"/>
      <polygon points="25,10 31,11 29,22" fill="currentColor"/>
      <polygon points="15,38 21,37 19,26" fill="currentColor"/>
      <polygon points="25,38 31,37 29,26" fill="currentColor"/>
    </svg>`;
    }
    if (commodity === "wool") {
      if (era === 1) {
        return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M15 31 C10 31, 9 23, 14 20 C13 14, 20 10, 25 13 C30 9, 38 14, 36 21 C40 24, 38 32, 32 32 Z" stroke="currentColor" stroke-width="2.6" fill="none"/>
        <path d="M16 14 L32 35 M32 14 L16 35" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
      }
      if (era === 2) {
        return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="24,8 40,24 24,40 8,24" stroke="currentColor" stroke-width="2.8" fill="none"/>
        <path d="M15 15 L33 33 M33 15 L15 33" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
      }
      return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="8,14 14,10 14,38 8,34" fill="currentColor"/>
      <polygon points="15,17 40,14 15,21" fill="currentColor"/>
      <polygon points="15,24 41,24 15,28" fill="currentColor"/>
      <polygon points="15,31 40,34 15,35" fill="currentColor"/>
      <polygon points="27,10 33,10 30,38" fill="currentColor" opacity="0.9"/>
    </svg>`;
    }
    if (era === 1) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="25" r="13" stroke="currentColor" stroke-width="3.4"/>
      <circle cx="24" cy="25" r="5" stroke="currentColor" stroke-width="2.2"/>
      <path d="M24 6 L24 11 M16 8 L19 12 M32 8 L29 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
    }
    if (era === 2) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="24,10 37,18 37,32 24,40 11,32 11,18" stroke="currentColor" stroke-width="3" fill="none"/>
      <path d="M18 25 L30 25 M24 19 L24 31" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;
    }
    return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="8,24 19,12 16,24 19,36" fill="currentColor"/>
    <polygon points="40,24 29,12 32,24 29,36" fill="currentColor"/>
    <polygon points="21,11 27,11 24,38" fill="currentColor"/>
  </svg>`;
  }
  function getWedgeSvg(value, size = 28) {
    const s = size;
    if (value === 10) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="7,18 26,6 20,18 26,30" fill="currentColor"/>
    </svg>`;
    }
    if (value === 5) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="6,6 12,6 9,17" fill="currentColor"/>
      <polygon points="15,6 21,6 18,17" fill="currentColor"/>
      <polygon points="24,6 30,6 27,17" fill="currentColor"/>
      <polygon points="10,20 16,20 13,31" fill="currentColor"/>
      <polygon points="20,20 26,20 23,31" fill="currentColor"/>
    </svg>`;
    }
    return `<svg width="${s}" height="${s}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="12,6 24,6 18,31" fill="currentColor"/>
  </svg>`;
  }
  function drawCarvedCommodity(g, commodity, era, cx, cy, radius, color = 3874574) {
    const r = radius;
    g.lineStyle(Math.max(2, r * 0.14), color, 0.92);
    g.fillStyle(color, 0.9);
    if (commodity === "barley") {
      if (era === 1) {
        g.beginPath();
        g.moveTo(cx, cy + r * 0.85);
        g.lineTo(cx, cy - r * 0.85);
        g.strokePath();
        for (const dy of [-0.45, 0, 0.45]) {
          const y = cy + dy * r;
          g.fillTriangle(cx, y, cx - r * 0.6, y - r * 0.35, cx - r * 0.25, y - r * 0.45);
          g.fillTriangle(cx, y, cx + r * 0.6, y - r * 0.35, cx + r * 0.25, y - r * 0.45);
        }
      } else if (era === 2) {
        g.beginPath();
        g.moveTo(cx - r * 0.85, cy);
        g.lineTo(cx + r * 0.85, cy);
        for (const dx of [-0.4, 0.05, 0.5]) {
          const x = cx + dx * r;
          g.moveTo(x, cy);
          g.lineTo(x + r * 0.25, cy - r * 0.55);
          g.moveTo(x, cy);
          g.lineTo(x + r * 0.25, cy + r * 0.55);
        }
        g.strokePath();
      } else {
        g.fillTriangle(cx - r * 0.85, cy, cx - r * 0.4, cy - r * 0.26, cx + r * 0.9, cy);
        g.fillTriangle(cx - r * 0.85, cy, cx - r * 0.4, cy + r * 0.26, cx + r * 0.9, cy);
        for (const dx of [-0.28, 0.22]) {
          g.fillTriangle(cx + dx * r - r * 0.16, cy - r * 0.72, cx + dx * r + r * 0.16, cy - r * 0.72, cx + dx * r, cy - r * 0.14);
          g.fillTriangle(cx + dx * r - r * 0.16, cy + r * 0.72, cx + dx * r + r * 0.16, cy + r * 0.72, cx + dx * r, cy + r * 0.14);
        }
      }
      return;
    }
    if (commodity === "wool") {
      if (era === 1) {
        g.strokeCircle(cx, cy, r * 0.66);
        g.beginPath();
        g.moveTo(cx - r * 0.58, cy - r * 0.58);
        g.lineTo(cx + r * 0.58, cy + r * 0.58);
        g.moveTo(cx + r * 0.58, cy - r * 0.58);
        g.lineTo(cx - r * 0.58, cy + r * 0.58);
        g.strokePath();
      } else if (era === 2) {
        g.beginPath();
        g.moveTo(cx, cy - r * 0.82);
        g.lineTo(cx + r * 0.82, cy);
        g.lineTo(cx, cy + r * 0.82);
        g.lineTo(cx - r * 0.82, cy);
        g.closePath();
        g.strokePath();
        g.beginPath();
        g.moveTo(cx - r * 0.45, cy - r * 0.45);
        g.lineTo(cx + r * 0.45, cy + r * 0.45);
        g.moveTo(cx + r * 0.45, cy - r * 0.45);
        g.lineTo(cx - r * 0.45, cy + r * 0.45);
        g.strokePath();
      } else {
        g.fillRect(cx - r * 0.75, cy - r * 0.65, r * 0.26, r * 1.3);
        for (const dy of [-0.45, 0, 0.45]) {
          g.fillTriangle(cx - r * 0.42, cy + dy * r - r * 0.14, cx - r * 0.42, cy + dy * r + r * 0.14, cx + r * 0.85, cy + dy * r);
        }
        g.fillTriangle(cx + r * 0.12, cy - r * 0.75, cx + r * 0.44, cy - r * 0.75, cx + r * 0.28, cy + r * 0.75);
      }
      return;
    }
    if (era === 1) {
      g.strokeCircle(cx, cy + r * 0.08, r * 0.62);
      g.strokeCircle(cx, cy + r * 0.08, r * 0.24);
      g.beginPath();
      g.moveTo(cx, cy - r * 0.85);
      g.lineTo(cx, cy - r * 0.58);
      g.strokePath();
    } else if (era === 2) {
      g.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 3 * i - Math.PI / 2;
        const px = cx + Math.cos(a) * r * 0.75;
        const py = cy + Math.sin(a) * r * 0.75;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.closePath();
      g.strokePath();
      g.beginPath();
      g.moveTo(cx - r * 0.35, cy);
      g.lineTo(cx + r * 0.35, cy);
      g.moveTo(cx, cy - r * 0.35);
      g.lineTo(cx, cy + r * 0.35);
      g.strokePath();
    } else {
      g.fillTriangle(cx - r * 0.85, cy, cx - r * 0.26, cy - r * 0.62, cx - r * 0.4, cy);
      g.fillTriangle(cx - r * 0.85, cy, cx - r * 0.26, cy + r * 0.62, cx - r * 0.4, cy);
      g.fillTriangle(cx + r * 0.85, cy, cx + r * 0.26, cy - r * 0.62, cx + r * 0.4, cy);
      g.fillTriangle(cx + r * 0.85, cy, cx + r * 0.26, cy + r * 0.62, cx + r * 0.4, cy);
      g.fillTriangle(cx - r * 0.18, cy - r * 0.7, cx + r * 0.18, cy - r * 0.7, cx, cy + r * 0.78);
    }
  }
  function drawCarvedWedge(g, value, cx, cy, size, color = 3874574) {
    const s = size;
    g.fillStyle(color, 0.92);
    if (value === 10) {
      g.fillTriangle(cx - s * 0.52, cy, cx + s * 0.42, cy - s * 0.56, cx + s * 0.08, cy);
      g.fillTriangle(cx - s * 0.52, cy, cx + s * 0.42, cy + s * 0.56, cx + s * 0.08, cy);
    } else if (value === 5) {
      const w = s * 0.26;
      const h = s * 0.42;
      for (const dx of [-0.34, 0, 0.34]) {
        g.fillTriangle(cx + dx * s - w / 2, cy - h, cx + dx * s + w / 2, cy - h, cx + dx * s, cy - 1);
      }
      for (const dx of [-0.18, 0.18]) {
        g.fillTriangle(cx + dx * s - w / 2, cy + 2, cx + dx * s + w / 2, cy + 2, cx + dx * s, cy + h + 1);
      }
    } else {
      g.fillTriangle(cx - s * 0.26, cy - s * 0.54, cx + s * 0.26, cy - s * 0.54, cx, cy + s * 0.56);
    }
  }

  // src/tabletScene.ts
  var TabletScene = class extends import_phaser.default.Scene {
    bg;
    tablet;
    tabletShadow;
    impressionsGfx;
    rowHighlightsGfx;
    fxGfx;
    stylus;
    seal;
    decreeBadgeGfx;
    rowTexts = [];
    rowZones = [];
    dustMotes = [];
    crumbs = [];
    latestState = null;
    callbacks;
    // Computed tablet rectangle in screen pixels
    tabletCx = 640;
    tabletCy = 360;
    tabletDispW = 500;
    tabletDispH = 360;
    stylusRestX = 950;
    stylusRestY = 480;
    sealRestX = 1020;
    sealRestY = 230;
    boundResize;
    isReady = false;
    constructor(callbacks) {
      super({ key: "TabletScene" });
      this.callbacks = callbacks;
    }
    preload() {
      this.load.image("desk_bg", "assets/backgrounds/scribe_desk_bg.png");
      this.load.image("clay_tablet", "assets/sprites/clay_tablet.png");
      this.load.image("reed_stylus", "assets/sprites/reed_stylus.png");
      this.load.image("cylinder_seal", "assets/sprites/cylinder_seal.png");
    }
    create() {
      this.isReady = false;
      this.crumbs = [];
      this.rowTexts = [];
      this.rowZones = [];
      this.bg = this.add.image(0, 0, "desk_bg").setOrigin(0.5, 0.5).setDepth(0);
      this.tabletShadow = this.add.graphics().setDepth(2);
      this.tablet = this.add.image(0, 0, "clay_tablet").setOrigin(0.5, 0.5).setDepth(3);
      this.rowHighlightsGfx = this.add.graphics().setDepth(4);
      this.impressionsGfx = this.add.graphics().setDepth(5);
      this.decreeBadgeGfx = this.add.graphics().setDepth(6);
      for (let i = 0; i < 3; i++) {
        const txt = this.add.text(0, 0, "", {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: "15px",
          fontStyle: "bold",
          color: "#3f200e"
        }).setOrigin(1, 0.5).setDepth(6).setAlpha(0.72);
        this.rowTexts.push(txt);
        const zone = this.add.zone(0, 0, 100, 50).setOrigin(0.5, 0.5).setInteractive({ useHandCursor: true }).setDepth(7);
        const rowIdx = i;
        zone.on("pointerdown", () => {
          this.callbacks.onSelectRow(rowIdx);
        });
        this.rowZones.push(zone);
      }
      this.fxGfx = this.add.graphics().setDepth(8);
      this.stylus = this.add.image(0, 0, "reed_stylus").setOrigin(0.08, 0.9).setDepth(10);
      this.seal = this.add.image(0, 0, "cylinder_seal").setOrigin(0.5, 0.5).setDepth(9).setAlpha(0.95);
      this.dustMotes = [];
      for (let i = 0; i < 24; i++) {
        this.dustMotes.push({
          x: Math.random() * this.scale.width,
          y: Math.random() * this.scale.height,
          r: 1.2 + Math.random() * 2.2,
          vx: 4 + Math.random() * 8,
          vy: -2 + Math.random() * 4,
          alpha: 0.14 + Math.random() * 0.24
        });
      }
      this.layoutScene(this.scale.width, this.scale.height);
      this.boundResize = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
        this.redrawImpressions();
      };
      this.scale.on("resize", this.boundResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.boundResize);
        this.isReady = false;
      });
      this.isReady = true;
      if (this.latestState) {
        this.redrawImpressions();
      }
      this.callbacks.onReady();
    }
    syncState(state) {
      const prevScreen = this.latestState?.screen;
      this.latestState = state;
      if (!this.isReady) return;
      if (prevScreen !== state.screen) {
        this.layoutScene(this.scale.width, this.scale.height);
      }
      this.redrawImpressions();
    }
    playStylusPress(rowIndex, wedgeProgress = 0.45) {
      if (!this.isReady) return;
      const rowY = this.getRowCenterY(rowIndex);
      const targetX = this.tabletCx - this.tabletDispW * 0.28 + wedgeProgress * this.tabletDispW * 0.58;
      const targetY = rowY;
      this.tweens.killTweensOf(this.stylus);
      this.stylus.setPosition(targetX + 34, targetY - 44).setAngle(-10).setScale(this.getStylusScale() * 1.06);
      this.tweens.add({
        targets: this.stylus,
        x: targetX,
        y: targetY,
        angle: 0,
        scale: this.getStylusScale() * 0.96,
        duration: 75,
        ease: "Cubic.easeIn",
        onComplete: () => {
          this.spawnClayCrumbs(targetX, targetY, 8);
          this.cameras.main.shake(55, 22e-4);
          this.tweens.add({
            targets: this.stylus,
            x: this.stylusRestX,
            y: this.stylusRestY,
            angle: 8,
            scale: this.getStylusScale(),
            duration: 240,
            delay: 55,
            ease: "Cubic.easeOut"
          });
        }
      });
    }
    playSealStamp(isDecree) {
      if (!this.isReady) return;
      const targetX = isDecree ? this.tabletCx + this.tabletDispW * 0.34 : this.tabletCx;
      const targetY = isDecree ? this.tabletCy - this.tabletDispH * 0.32 : this.tabletCy;
      this.tweens.killTweensOf(this.seal);
      const baseScale = this.getSealScale();
      this.seal.setPosition(targetX, targetY - 58).setScale(baseScale * 1.24).setAlpha(1);
      this.tweens.add({
        targets: this.seal,
        y: targetY,
        scale: baseScale * 0.92,
        duration: 110,
        ease: "Back.easeIn",
        onComplete: () => {
          this.spawnClayCrumbs(targetX, targetY, 16, isDecree ? 2777e3 : 9062178);
          this.cameras.main.shake(120, 5e-3);
          this.tweens.add({
            targets: this.seal,
            x: this.sealRestX,
            y: this.sealRestY,
            scale: baseScale,
            duration: 320,
            delay: 140,
            ease: "Cubic.easeOut"
          });
        }
      });
    }
    playTabletSwap() {
      if (!this.isReady) return;
      this.tweens.killTweensOf(this.tablet);
      const targetY = this.tabletCy;
      this.tablet.setY(targetY + 30).setAlpha(0.65);
      this.tweens.add({
        targets: this.tablet,
        y: targetY,
        alpha: 1,
        duration: 260,
        ease: "Cubic.easeOut"
      });
    }
    update(_time, delta) {
      if (!this.isReady) return;
      const dt = Math.min(delta / 1e3, 0.05);
      const w = this.scale.width;
      const h = this.scale.height;
      this.fxGfx.clear();
      for (const m of this.dustMotes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.x > w + 10) m.x = -10;
        if (m.y < -10) m.y = h + 10;
        if (m.y > h + 10) m.y = -10;
        this.fxGfx.fillStyle(16771512, m.alpha);
        this.fxGfx.fillCircle(m.x, m.y, m.r);
      }
      for (let i = this.crumbs.length - 1; i >= 0; i--) {
        const c = this.crumbs[i];
        c.life -= dt;
        if (c.life <= 0) {
          this.crumbs.splice(i, 1);
          continue;
        }
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vy += 260 * dt;
        const a = Math.max(0, c.life / c.maxLife);
        this.fxGfx.fillStyle(c.color, a * 0.9);
        this.fxGfx.fillCircle(c.x, c.y, c.size);
      }
    }
    getStylusScale() {
      return import_phaser.default.Math.Clamp(this.tabletDispW / 560, 0.48, 0.92);
    }
    getSealScale() {
      return import_phaser.default.Math.Clamp(this.tabletDispW / 760, 0.36, 0.66);
    }
    getRowCenterY(rowIndex) {
      const topBand = this.tabletCy - this.tabletDispH * 0.25;
      const bandStep = this.tabletDispH * 0.255;
      return topBand + rowIndex * bandStep;
    }
    spawnClayCrumbs(x, y, count, color = 7025172) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 35 + Math.random() * 95;
        this.crumbs.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 40,
          life: 0.25 + Math.random() * 0.22,
          maxLife: 0.45,
          size: 1.8 + Math.random() * 2.5,
          color
        });
      }
    }
    layoutScene(width, height) {
      const bgScale = Math.max(width / 2048, height / 1024);
      this.bg.setPosition(width * 0.5, height * 0.5).setScale(bgScale);
      const isTitle = !this.latestState || this.latestState.screen === "title";
      const isCompact = height < 480 || width < 900;
      const topSafe = isCompact ? 50 : 62;
      const bottomSafe = isCompact ? 68 : 88;
      const leftManifestW = isTitle ? 0 : Math.min(350, Math.max(245, width * 0.34));
      const rightMargin = isCompact ? 18 : 34;
      const availW = Math.max(240, width - leftManifestW - rightMargin * 2);
      const availH = Math.max(180, height - topSafe - bottomSafe);
      const maxW = availW * (isTitle ? 0.62 : 0.88);
      const maxH = availH * (isTitle ? 0.72 : 0.92);
      const scaleFromW = maxW / 504;
      const scaleFromH = maxH / 364;
      const tabletScale = import_phaser.default.Math.Clamp(Math.min(scaleFromW, scaleFromH), 0.42, 1.32);
      this.tabletCx = isTitle ? width * 0.5 : leftManifestW + rightMargin + availW * 0.5;
      this.tabletCy = topSafe + availH * 0.5;
      this.tabletDispW = 504 * tabletScale;
      this.tabletDispH = 364 * tabletScale;
      this.tablet.setPosition(this.tabletCx, this.tabletCy).setScale(tabletScale);
      this.tabletShadow.clear();
      this.tabletShadow.fillStyle(2035206, 0.34);
      this.tabletShadow.fillRoundedRect(
        this.tabletCx - this.tabletDispW * 0.49 + 8,
        this.tabletCy - this.tabletDispH * 0.48 + 12,
        this.tabletDispW * 0.98,
        this.tabletDispH * 0.96,
        24 * tabletScale
      );
      this.stylusRestX = Math.min(width - 36, this.tabletCx + this.tabletDispW * 0.55);
      this.stylusRestY = Math.min(height - bottomSafe - 14, this.tabletCy + this.tabletDispH * 0.42);
      this.stylus.setPosition(this.stylusRestX, this.stylusRestY).setScale(this.getStylusScale()).setAngle(8);
      this.sealRestX = Math.min(width - 48, this.tabletCx + this.tabletDispW * 0.58);
      this.sealRestY = Math.max(topSafe + 48, this.tabletCy - this.tabletDispH * 0.14);
      this.seal.setPosition(this.sealRestX, this.sealRestY).setScale(this.getSealScale());
      const rowH = this.tabletDispH * 0.24;
      const rowW = this.tabletDispW * 0.84;
      const fontSize = Math.max(12, Math.round(16 * tabletScale));
      for (let i = 0; i < 3; i++) {
        const cy = this.getRowCenterY(i);
        this.rowZones[i].setPosition(this.tabletCx, cy).setSize(rowW, rowH);
        this.rowTexts[i].setPosition(this.tabletCx + this.tabletDispW * 0.41, cy).setFontSize(fontSize);
      }
    }
    redrawImpressions() {
      this.rowHighlightsGfx.clear();
      this.impressionsGfx.clear();
      this.decreeBadgeGfx.clear();
      const state = this.latestState;
      if (!state || state.screen === "title") {
        for (const txt of this.rowTexts) txt.setText("");
        this.seal.setVisible(true).setAlpha(0.85);
        return;
      }
      this.seal.setVisible(true).setAlpha(state.decreeUnlocked ? 1 : 0.45);
      const era = state.era;
      const rowW = this.tabletDispW * 0.84;
      const rowH = this.tabletDispH * 0.22;
      const leftX = this.tabletCx - rowW * 0.5;
      const glyphR = Math.max(14, this.tabletDispH * 0.072);
      const wedgeSize = Math.max(14, this.tabletDispH * 0.068);
      state.rows.forEach((row, idx) => {
        const cy = this.getRowCenterY(idx);
        const isActive = state.phase === "ledger" && idx === state.activeRowIndex;
        if (isActive) {
          this.rowHighlightsGfx.fillStyle(4924173, 0.14);
          this.rowHighlightsGfx.fillRoundedRect(leftX, cy - rowH * 0.5, rowW, rowH, 10);
          this.rowHighlightsGfx.lineStyle(2, 15911293, 0.72);
          this.rowHighlightsGfx.strokeRoundedRect(leftX, cy - rowH * 0.5, rowW, rowH, 10);
        } else {
          this.rowHighlightsGfx.lineStyle(1, 6041108, 0.26);
          this.rowHighlightsGfx.strokeRoundedRect(leftX, cy - rowH * 0.5, rowW, rowH, 8);
        }
        const glyphCx = leftX + glyphR * 1.45;
        if (row.commodity) {
          drawCarvedCommodity(this.impressionsGfx, row.commodity, era, glyphCx + 1.5, cy + 1.5, glyphR, 15181676);
          drawCarvedCommodity(this.impressionsGfx, row.commodity, era, glyphCx, cy, glyphR, 3873546);
        } else if (isActive) {
          this.impressionsGfx.lineStyle(1.5, 6106644, 0.35);
          this.impressionsGfx.strokeCircle(glyphCx, cy, glyphR * 0.7);
        }
        const divX = leftX + glyphR * 2.85;
        this.impressionsGfx.lineStyle(1.5, 5975316, 0.35);
        this.impressionsGfx.beginPath();
        this.impressionsGfx.moveTo(divX, cy - rowH * 0.34);
        this.impressionsGfx.lineTo(divX, cy + rowH * 0.34);
        this.impressionsGfx.strokePath();
        let cursorX = divX + wedgeSize * 0.9;
        const maxX = leftX + rowW - wedgeSize * 2.2;
        const step10 = wedgeSize * 1.05;
        const step5 = wedgeSize * 1.08;
        const step1 = wedgeSize * 0.66;
        const drawWithRim = (val, x) => {
          if (x > maxX) return;
          drawCarvedWedge(this.impressionsGfx, val, x + 1.3, cy + 1.3, wedgeSize, 15181676);
          drawCarvedWedge(this.impressionsGfx, val, x, cy, wedgeSize, 3873546);
        };
        for (let t = 0; t < row.tens; t++) {
          drawWithRim(10, cursorX);
          cursorX += step10;
        }
        for (let f = 0; f < row.fives; f++) {
          drawWithRim(5, cursorX);
          cursorX += step5;
        }
        for (let o = 0; o < row.ones; o++) {
          drawWithRim(1, cursorX);
          cursorX += step1;
        }
        const total = row.tens * 10 + row.fives * 5 + row.ones;
        if (row.commodity || total > 0) {
          this.rowTexts[idx].setText(total > 0 ? `= ${total}` : "\u2014");
        } else {
          this.rowTexts[idx].setText(isActive ? "Row " + (idx + 1) : "");
        }
      });
      if (state.decreeStamped) {
        const sx = this.tabletCx + this.tabletDispW * 0.36;
        const sy = this.tabletCy - this.tabletDispH * 0.34;
        const sr = Math.max(16, this.tabletDispH * 0.085);
        this.decreeBadgeGfx.fillStyle(2050429, 0.85);
        this.decreeBadgeGfx.fillCircle(sx, sy, sr);
        this.decreeBadgeGfx.lineStyle(2.5, 15911293, 0.95);
        this.decreeBadgeGfx.strokeCircle(sx, sy, sr);
        this.decreeBadgeGfx.lineStyle(1.5, 15911293, 0.85);
        this.decreeBadgeGfx.strokeCircle(sx, sy, sr * 0.62);
        for (let i = 0; i < 8; i++) {
          const a = Math.PI * 2 * i / 8;
          this.decreeBadgeGfx.beginPath();
          this.decreeBadgeGfx.moveTo(sx + Math.cos(a) * sr * 0.25, sy + Math.sin(a) * sr * 0.25);
          this.decreeBadgeGfx.lineTo(sx + Math.cos(a) * sr * 0.56, sy + Math.sin(a) * sr * 0.56);
          this.decreeBadgeGfx.strokePath();
        }
      }
    }
  };

  // src/ui.ts
  var GameUI = class {
    controller;
    isTouchDevice;
    glyphKeyOpen = false;
    toastTimeout = null;
    // Cached DOM nodes
    titleOverlay;
    startBtn;
    hudBar;
    manifestPanel;
    toolbar;
    modalBackdrop;
    modalContent;
    toastEl;
    glyphDrawer;
    // HUD elements
    hudSeason;
    hudBarley;
    hudWool;
    hudSilver;
    hudRepVal;
    hudRepFill;
    hudTempleVal;
    hudTempleFill;
    muteBtn;
    keyBtn;
    // Manifest elements
    manifestCaravan;
    manifestMerchant;
    manifestTimerText;
    manifestTimerFill;
    manifestList;
    manifestDecreeTag;
    manifestHint;
    // Toolbar buttons
    commodityBtns;
    wedgeBtns;
    smoothBtn;
    decreeBtn;
    sealBtn;
    lastPhaseKey = "";
    constructor(controller) {
      this.controller = controller;
      this.isTouchDevice = window.matchMedia?.("(pointer: coarse)").matches ?? false;
      this.titleOverlay = this.req("#title-overlay");
      this.startBtn = this.req("#start-btn");
      this.hudBar = this.req("#hud-bar");
      this.manifestPanel = this.req("#manifest-panel");
      this.toolbar = this.req("#stylus-toolbar");
      this.modalBackdrop = this.req("#modal-backdrop");
      this.modalContent = this.req("#modal-content");
      this.toastEl = this.req("#toast-banner");
      this.glyphDrawer = this.req("#glyph-drawer");
      this.hudSeason = this.req("#hud-season");
      this.hudBarley = this.req("#hud-barley");
      this.hudWool = this.req("#hud-wool");
      this.hudSilver = this.req("#hud-silver");
      this.hudRepVal = this.req("#hud-rep-val");
      this.hudRepFill = this.req("#hud-rep-fill");
      this.hudTempleVal = this.req("#hud-temple-val");
      this.hudTempleFill = this.req("#hud-temple-fill");
      this.muteBtn = this.req("#btn-mute");
      this.keyBtn = this.req("#btn-glyph-key");
      this.manifestCaravan = this.req("#manifest-caravan");
      this.manifestMerchant = this.req("#manifest-merchant");
      this.manifestTimerText = this.req("#manifest-timer-text");
      this.manifestTimerFill = this.req("#manifest-timer-fill");
      this.manifestList = this.req("#manifest-list");
      this.manifestDecreeTag = this.req("#manifest-decree-tag");
      this.manifestHint = this.req("#manifest-hint");
      this.commodityBtns = {
        barley: this.req("#btn-comm-barley"),
        wool: this.req("#btn-comm-wool"),
        silver: this.req("#btn-comm-silver")
      };
      this.wedgeBtns = {
        10: this.req("#btn-wedge-10"),
        5: this.req("#btn-wedge-5"),
        1: this.req("#btn-wedge-1")
      };
      this.smoothBtn = this.req("#btn-smooth");
      this.decreeBtn = this.req("#btn-decree");
      this.sealBtn = this.req("#btn-seal");
      this.bindEvents();
      this.renderWedgeIcons();
      this.renderGlyphDrawer();
    }
    setReady(ready) {
      this.startBtn.disabled = !ready;
      this.startBtn.textContent = ready ? "BEGIN SCRIBING" : "PREPARING CLAY...";
    }
    req(selector) {
      const el = document.querySelector(selector);
      if (!el) throw new Error(`Missing required UI element: ${selector}`);
      return el;
    }
    bindEvents() {
      const startAction = () => {
        if (this.startBtn.disabled) return;
        gameAudio.unlockAndStartBgm();
        this.controller.startNewGame();
      };
      this.startBtn.addEventListener("click", startAction);
      this.titleOverlay.addEventListener("click", (e) => {
        if (e.target === this.titleOverlay) startAction();
      });
      this.muteBtn.addEventListener("click", () => {
        gameAudio.unlockAndStartBgm();
        const muted = gameAudio.toggleMute();
        this.muteBtn.textContent = muted ? "Muted" : "Audio";
        this.muteBtn.setAttribute("aria-pressed", String(muted));
      });
      this.keyBtn.addEventListener("click", () => {
        this.glyphKeyOpen = !this.glyphKeyOpen;
        this.glyphDrawer.classList.toggle("hidden", !this.glyphKeyOpen);
        this.keyBtn.setAttribute("aria-expanded", String(this.glyphKeyOpen));
      });
      const closeDrawerBtn = document.querySelector("#btn-close-drawer");
      closeDrawerBtn?.addEventListener("click", () => {
        this.glyphKeyOpen = false;
        this.glyphDrawer.classList.add("hidden");
        this.keyBtn.setAttribute("aria-expanded", "false");
      });
      for (const comm of COMMODITY_ORDER) {
        this.commodityBtns[comm].addEventListener("click", () => {
          gameAudio.unlockAndStartBgm();
          this.controller.stampCommodity(comm);
        });
      }
      for (const val of [10, 5, 1]) {
        this.wedgeBtns[val].addEventListener("click", () => {
          gameAudio.unlockAndStartBgm();
          this.controller.stampWedge(val);
        });
      }
      this.smoothBtn.addEventListener("click", () => {
        this.controller.clearActiveRow();
      });
      this.decreeBtn.addEventListener("click", () => {
        this.controller.stampDecree();
      });
      this.sealBtn.addEventListener("click", () => {
        this.controller.sealAndDispatch();
      });
      window.addEventListener("keydown", (e) => {
        const st = this.controller.getState();
        if (st.screen === "title") {
          if (e.code === "Enter" || e.code === "Space") {
            e.preventDefault();
            startAction();
          }
          return;
        }
        if (st.screen === "playing" && st.phase === "ledger") {
          if (e.key === "1") this.controller.stampCommodity("barley");
          else if (e.key === "2") this.controller.stampCommodity("wool");
          else if (e.key === "3") this.controller.stampCommodity("silver");
          else if (e.key === "q" || e.key === "Q") this.controller.stampWedge(10);
          else if (e.key === "w" || e.key === "W") this.controller.stampWedge(5);
          else if (e.key === "e" || e.key === "E") this.controller.stampWedge(1);
          else if (e.key === "Backspace" || e.key === "Delete") {
            e.preventDefault();
            this.controller.clearActiveRow();
          } else if (e.key === "d" || e.key === "D") {
            this.controller.stampDecree();
          } else if (e.key === "Tab") {
            e.preventDefault();
            this.controller.selectRow((st.activeRowIndex + 1) % 3);
          } else if (e.key === "Enter") {
            e.preventDefault();
            this.controller.sealAndDispatch();
          }
        }
      });
    }
    renderWedgeIcons() {
      for (const val of [10, 5, 1]) {
        const iconHost = this.wedgeBtns[val].querySelector(".btn-glyph");
        if (iconHost) {
          iconHost.innerHTML = getWedgeSvg(val, 24);
        }
      }
    }
    renderGlyphDrawer() {
      const body = document.querySelector("#glyph-drawer-body");
      if (!body) return;
      const rowsHtml = COMMODITY_ORDER.map((comm) => {
        const meta = COMMODITIES[comm];
        return `
        <div class="glyph-key-row">
          <div class="glyph-key-name">
            <img src="${meta.tokenPath}" alt="${meta.label}" class="mini-token"/>
            <span>${meta.label} <small>(${meta.sumerianName})</small></span>
          </div>
          <div class="glyph-key-eras">
            <div class="era-chip"><span class="era-tag">I</span>${getCommoditySvg(comm, 1, 28)}</div>
            <span class="era-arrow">\u2192</span>
            <div class="era-chip"><span class="era-tag">II</span>${getCommoditySvg(comm, 2, 28)}</div>
            <span class="era-arrow">\u2192</span>
            <div class="era-chip"><span class="era-tag">III</span>${getCommoditySvg(comm, 3, 28)}</div>
          </div>
        </div>
      `;
      }).join("");
      body.innerHTML = `
      ${rowsHtml}
      <div class="glyph-key-wedges">
        <span><strong>Quantity Wedges:</strong></span>
        <span class="wedge-legend">${getWedgeSvg(10, 20)} = 10</span>
        <span class="wedge-legend">${getWedgeSvg(5, 20)} = 5</span>
        <span class="wedge-legend">${getWedgeSvg(1, 20)} = 1</span>
      </div>
    `;
    }
    showToast(payload) {
      this.toastEl.textContent = payload.message;
      this.toastEl.className = `toast-banner toast-${payload.tone}`;
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.toastEl.classList.add("hidden");
      }, 3200);
    }
    render(state) {
      const isTitle = state.screen === "title";
      const isPlaying = state.screen === "playing";
      const isLedger = isPlaying && state.phase === "ledger";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudBar.classList.toggle("hidden", isTitle);
      this.manifestPanel.classList.toggle("hidden", !isLedger);
      this.toolbar.classList.toggle("hidden", !isLedger);
      if (!isTitle) {
        const season = SEASONS[state.seasonIndex];
        const droughtTag = season?.isDrought ? " \xB7 DROUGHT" : "";
        this.hudSeason.textContent = `S${state.seasonNumber} \xB7 ${Math.min(state.caravanIndex + 1, state.caravansInSeason)}/${state.caravansInSeason}${droughtTag}`;
        this.hudBarley.textContent = String(state.reserves.barley);
        this.hudWool.textContent = String(state.reserves.wool);
        this.hudSilver.textContent = String(state.reserves.silver);
        this.hudRepVal.textContent = `${state.reputation}%`;
        this.hudRepFill.style.width = `${state.reputation}%`;
        this.hudRepFill.dataset.level = state.reputation < 35 ? "low" : state.reputation >= 75 ? "high" : "mid";
        this.hudTempleVal.textContent = `${state.templeProgress}%`;
        this.hudTempleFill.style.width = `${state.templeProgress}%`;
        this.muteBtn.textContent = gameAudio.isMuted() ? "Muted" : "Audio";
      }
      if (isLedger && state.currentManifest) {
        const m = state.currentManifest;
        this.manifestCaravan.textContent = m.caravanName;
        this.manifestMerchant.textContent = m.merchantName;
        const secs = Math.ceil(state.caravanTimeRemaining);
        const pct = Math.max(0, Math.min(100, state.caravanTimeRemaining / state.caravanTimeTotal * 100));
        this.manifestTimerText.textContent = `${secs}s`;
        this.manifestTimerFill.style.width = `${pct}%`;
        this.manifestTimerFill.dataset.urgency = secs <= 8 ? "critical" : secs <= 16 ? "warn" : "ok";
        this.manifestDecreeTag.classList.toggle("hidden", !m.requiresDecree);
        this.manifestDecreeTag.classList.toggle("stamped", Boolean(m.requiresDecree && state.decreeStamped));
        this.manifestDecreeTag.textContent = state.decreeStamped ? "\u2713 Royal Drought Decree Stamped" : "\u2605 Requires Royal Decree Stamp";
        const recorded = { barley: 0, wool: 0, silver: 0 };
        for (const r of state.rows) {
          if (r.commodity) {
            recorded[r.commodity] += r.tens * 10 + r.fives * 5 + r.ones;
          }
        }
        this.manifestList.innerHTML = m.items.map((item) => {
          const meta = COMMODITIES[item.commodity];
          const matched = recorded[item.commodity] === item.amount;
          return `
            <div class="manifest-item ${matched ? "is-matched" : ""}">
              <img src="${meta.tokenPath}" alt="${meta.label}" class="manifest-token"/>
              <div class="manifest-item-info">
                <span class="manifest-item-name">${meta.label}</span>
                <span class="manifest-item-sub">${meta.sumerianName}</span>
              </div>
              <div class="manifest-item-qty">${item.amount}</div>
            </div>
          `;
        }).join("");
        this.manifestHint.textContent = this.isTouchDevice ? "Tap clay row \xB7 Stamp sign + wedges \xB7 Seal" : "Click clay row (Tab) \xB7 Keys 1-3, Q/W/E \xB7 Enter to Seal";
        const activeRow = state.rows[state.activeRowIndex];
        for (const comm of COMMODITY_ORDER) {
          const btn = this.commodityBtns[comm];
          const glyphHost = btn.querySelector(".btn-glyph");
          if (glyphHost && glyphHost.getAttribute("data-era") !== String(state.era)) {
            glyphHost.innerHTML = getCommoditySvg(comm, state.era, 26);
            glyphHost.setAttribute("data-era", String(state.era));
          }
          btn.classList.toggle("active-stamp", activeRow?.commodity === comm);
        }
        this.decreeBtn.classList.toggle("locked", !state.decreeUnlocked);
        this.decreeBtn.classList.toggle("active-decree", state.decreeStamped);
        this.decreeBtn.querySelector(".btn-label").textContent = state.decreeUnlocked ? state.decreeStamped ? "Stamped" : "Decree" : "Locked";
      }
      const modalKey = this.computeModalKey(state);
      if (modalKey !== this.lastPhaseKey) {
        this.lastPhaseKey = modalKey;
        this.renderModal(state);
      } else if (state.screen === "playing" && state.phase === "arbitration" && state.arbitration) {
        const fill = this.modalContent.querySelector("#arb-timer-fill");
        const txt = this.modalContent.querySelector("#arb-timer-text");
        if (fill && txt) {
          const pct = Math.max(0, state.arbitration.timeRemainingSec / state.arbitration.timeLimitSec * 100);
          fill.style.width = `${pct}%`;
          txt.textContent = `${Math.ceil(state.arbitration.timeRemainingSec)}s`;
        }
      } else if (state.screen === "playing" && state.phase === "rationing" && state.rationing) {
        this.updateRationingModalValues(state);
      }
    }
    computeModalKey(state) {
      if (state.screen === "title") return "none";
      if (state.screen === "gameover") return `gameover_${state.victory}_${state.score}`;
      if (state.phase === "ledger") return "none";
      if (state.phase === "evolution") return `evo_${state.seasonIndex}`;
      if (state.phase === "arbitration") return `arb_${state.arbitration?.merchantName}_${state.stats.disputesTotal}`;
      if (state.phase === "rationing") return `rat_${state.seasonIndex}`;
      if (state.phase === "season_end") return `end_${state.seasonIndex}`;
      return "none";
    }
    renderModal(state) {
      if (state.screen === "title" || state.screen === "playing" && state.phase === "ledger") {
        this.modalBackdrop.classList.add("hidden");
        this.modalContent.innerHTML = "";
        return;
      }
      this.modalBackdrop.classList.remove("hidden");
      if (state.screen === "gameover") {
        const accuracy = state.stats.manifestsTotal > 0 ? Math.round(state.stats.manifestsPerfect / state.stats.manifestsTotal * 100) : 100;
        this.modalContent.innerHTML = `
        <div class="modal-card ${state.victory ? "modal-victory" : "modal-defeat"}">
          <div class="modal-eyebrow">${state.victory ? "ZIGGURAT DEDICATED" : "TEMPLE LEDGER CLOSED"}</div>
          <h2 class="modal-title">${state.victory ? "Master Scribe of Uruk!" : "Construction Stalled"}</h2>
          <p class="modal-desc">${state.endReason}</p>
          <div class="summary-grid">
            <div class="summary-stat"><span>Final Score</span><strong>${state.score}</strong></div>
            <div class="summary-stat"><span>Ledger Accuracy</span><strong>${accuracy}%</strong></div>
            <div class="summary-stat"><span>Disputes Resolved</span><strong>${state.stats.disputesWon}/${state.stats.disputesTotal}</strong></div>
            <div class="summary-stat"><span>Temple Progress</span><strong>${state.templeProgress}%</strong></div>
          </div>
          <button id="modal-play-again" class="btn-primary-clay">PLAY AGAIN</button>
        </div>
      `;
        this.modalContent.querySelector("#modal-play-again")?.addEventListener("click", () => {
          gameAudio.unlockAndStartBgm();
          this.controller.startNewGame();
        });
        return;
      }
      if (state.phase === "evolution") {
        const season = SEASONS[state.seasonIndex];
        const era = season.era;
        const cards = COMMODITY_ORDER.map((comm) => {
          const meta = COMMODITIES[comm];
          const prevEra = Math.max(1, era - 1);
          const showMorph = era > 1;
          return `
          <div class="evo-glyph-card">
            <div class="evo-glyph-title">${meta.label} <small>(${meta.sumerianName})</small></div>
            <div class="evo-glyph-visual">
              ${showMorph ? `<span class="evo-old">${getCommoditySvg(comm, prevEra, 32)}</span><span class="evo-arrow">\u2192</span>` : ""}
              <span class="evo-new">${getCommoditySvg(comm, era, 40)}</span>
            </div>
            <div class="evo-glyph-caption">${meta.eraDescriptions[era]}</div>
          </div>
        `;
        }).join("");
        this.modalContent.innerHTML = `
        <div class="modal-card ${season.isDrought ? "modal-drought" : ""}">
          <div class="modal-eyebrow">${season.subtitle}${season.isDrought ? " \xB7 EMERGENCY" : ""}</div>
          <h2 class="modal-title">${season.title}</h2>
          <p class="modal-desc">${season.evolutionNote}</p>
          <div class="evo-grid">${cards}</div>
          <button id="modal-evo-continue" class="btn-primary-clay">
            ${season.isDrought && !state.decreeUnlocked ? "OPEN RATION CALCULATOR" : "OPEN TABLET LEDGER"}
          </button>
        </div>
      `;
        this.modalContent.querySelector("#modal-evo-continue")?.addEventListener("click", () => {
          this.controller.acknowledgeEvolution();
        });
        return;
      }
      if (state.phase === "arbitration" && state.arbitration) {
        const arb = state.arbitration;
        const makeRows = (record) => COMMODITY_ORDER.map((c) => {
          const meta = COMMODITIES[c];
          return `
            <div class="arb-row">
              <img src="${meta.tokenPath}" alt="${meta.label}" class="mini-token"/>
              <span>${meta.label}</span>
              <strong>${record[c]}</strong>
            </div>
          `;
        }).join("");
        this.modalContent.innerHTML = `
        <div class="modal-card modal-arbitration">
          <div class="modal-header-row">
            <div>
              <div class="modal-eyebrow">MERCHANT DISPUTE ARBITRATION</div>
              <h2 class="modal-title">${arb.merchantName}</h2>
            </div>
            <div class="arb-timer-box">
              <span id="arb-timer-text">${Math.ceil(arb.timeRemainingSec)}s</span>
              <div class="timer-track"><div id="arb-timer-fill" class="timer-fill" style="width:100%"></div></div>
            </div>
          </div>
          <p class="modal-desc">${arb.prompt}</p>
          <div class="arb-compare">
            <div class="arb-col">
              <div class="arb-col-title">Warehouse Clay Tokens</div>
              ${makeRows(arb.warehouseTokens)}
            </div>
            <div class="arb-col">
              <div class="arb-col-title">Merchant\u2019s Claimed Ledger</div>
              ${makeRows(arb.merchantClaim)}
            </div>
          </div>
          <div class="arb-actions">
            <button class="btn-arb btn-arb-ok" data-choice="none">\u2713 Accurate Ledger</button>
            <button class="btn-arb btn-arb-warn" data-choice="barley">Shortfall: Barley</button>
            <button class="btn-arb btn-arb-warn" data-choice="wool">Shortfall: Wool</button>
            <button class="btn-arb btn-arb-warn" data-choice="silver">Shortfall: Silver</button>
          </div>
        </div>
      `;
        this.modalContent.querySelectorAll(".btn-arb").forEach((btn) => {
          btn.addEventListener("click", () => {
            const choice = btn.dataset.choice;
            this.controller.submitArbitrationVerdict(choice);
          });
        });
        return;
      }
      if (state.phase === "rationing" && state.rationing) {
        const rat = state.rationing;
        this.modalContent.innerHTML = `
        <div class="modal-card modal-drought">
          <div class="modal-eyebrow">DROUGHT EMERGENCY RATIONING</div>
          <h2 class="modal-title">Clay Portion Calculator</h2>
          <p class="modal-desc">${rat.narrative}</p>
          <div class="ration-calc-box">
            <div class="ration-equation">
              <div class="eq-item"><span>Households</span><strong>${rat.households}</strong></div>
              <span class="eq-op">\xD7</span>
              <div class="eq-item"><span>Days</span><strong>${rat.daysRemaining}</strong></div>
              <span class="eq-op">\xD7</span>
              <div class="eq-item eq-control">
                <span>Daily Ration</span>
                <div class="ration-stepper">
                  <button id="btn-rat-minus" class="btn-step" aria-label="Decrease ration">\u2212</button>
                  <strong id="rat-val">${rat.rationPerHousehold}</strong>
                  <button id="btn-rat-plus" class="btn-step" aria-label="Increase ration">+</button>
                </div>
              </div>
              <span class="eq-op">=</span>
              <div class="eq-item"><span>Total Barley</span><strong id="rat-total">0</strong></div>
            </div>
            <div class="ration-meter-wrap">
              <div class="ration-meter-labels">
                <span id="rat-status-label">Checking granary...</span>
                <span>Granary Reserve: <strong>${rat.barleyAvailable}</strong></span>
              </div>
              <div class="ration-track"><div id="rat-meter-fill" class="ration-fill"></div></div>
            </div>
          </div>
          <button id="btn-carve-decree" class="btn-primary-clay btn-lapis">
            CARVE ROYAL DROUGHT DECREE
          </button>
        </div>
      `;
        this.modalContent.querySelector("#btn-rat-minus")?.addEventListener("click", () => {
          this.controller.adjustRation(-1);
        });
        this.modalContent.querySelector("#btn-rat-plus")?.addEventListener("click", () => {
          this.controller.adjustRation(1);
        });
        this.modalContent.querySelector("#btn-carve-decree")?.addEventListener("click", () => {
          this.controller.carveDroughtDecree();
        });
        this.updateRationingModalValues(state);
        return;
      }
      if (state.phase === "season_end") {
        const season = SEASONS[state.seasonIndex];
        this.modalContent.innerHTML = `
        <div class="modal-card">
          <div class="modal-eyebrow">SEASON COMPLETE</div>
          <h2 class="modal-title">${season.title} Cleared!</h2>
          <p class="modal-desc">Your clay tablets have been baked and archived in the Eanna Temple vault. The Ziggurat rises higher.</p>
          <div class="summary-grid">
            <div class="summary-stat"><span>Score</span><strong>${state.score}</strong></div>
            <div class="summary-stat"><span>Temple Built</span><strong>${state.templeProgress}%</strong></div>
            <div class="summary-stat"><span>Reputation</span><strong>${state.reputation}%</strong></div>
            <div class="summary-stat"><span>Barley Reserve</span><strong>${state.reserves.barley}</strong></div>
          </div>
          <button id="modal-next-season" class="btn-primary-clay">ADVANCE TO NEXT SEASON</button>
        </div>
      `;
        this.modalContent.querySelector("#modal-next-season")?.addEventListener("click", () => {
          this.controller.continueNextSeason();
        });
      }
    }
    updateRationingModalValues(state) {
      const rat = state.rationing;
      if (!rat) return;
      const total = rat.households * rat.daysRemaining * rat.rationPerHousehold;
      const valEl = this.modalContent.querySelector("#rat-val");
      const totEl = this.modalContent.querySelector("#rat-total");
      const statusEl = this.modalContent.querySelector("#rat-status-label");
      const fillEl = this.modalContent.querySelector("#rat-meter-fill");
      if (valEl) valEl.textContent = String(rat.rationPerHousehold);
      if (totEl) totEl.textContent = String(total);
      if (fillEl) {
        const pct = Math.min(100, Math.round(total / Math.max(1, rat.barleyAvailable) * 100));
        fillEl.style.width = `${pct}%`;
        if (total > rat.barleyAvailable) {
          fillEl.dataset.state = "over";
          if (statusEl) statusEl.textContent = `Granary Depleted! (${total - rat.barleyAvailable} short)`;
        } else if (rat.rationPerHousehold < rat.minSafeRation) {
          fillEl.dataset.state = "low";
          if (statusEl) statusEl.textContent = "Too low \u2014 households risk famine unrest!";
        } else {
          fillEl.dataset.state = "ok";
          if (statusEl) statusEl.textContent = `Balanced! ${rat.barleyAvailable - total} barley remains in reserve.`;
        }
      }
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
    gameAudio.preload().catch(() => {
    });
    const controller = new GameController();
    const ui = new GameUI(controller);
    ui.setReady(false);
    let sceneReady = false;
    const tabletScene = new TabletScene({
      onSelectRow: (rowIndex) => controller.selectRow(rowIndex),
      onReady: () => {
        sceneReady = true;
        ui.setReady(true);
        tabletScene.syncState(controller.getState());
      }
    });
    const gameContainer = document.getElementById("phaser-root");
    if (!gameContainer) throw new Error("Missing #phaser-root container");
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: gameContainer,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#2c180e",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scene: [tabletScene]
    });
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    controller.on("stateChanged", (state) => {
      ui.render(state);
      if (sceneReady) {
        tabletScene.syncState(state);
      }
      if (window.game) {
        window.game.state = state;
      }
    });
    controller.on("toast", (payload) => {
      ui.showToast(payload);
    });
    controller.on("stylusPress", (rowIndex, progress) => {
      tabletScene.playStylusPress(rowIndex, progress);
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(12);
      }
    });
    controller.on("sealStamp", (isDecree) => {
      tabletScene.playSealStamp(isDecree);
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(25);
      }
    });
    controller.on("tabletSwap", () => {
      tabletScene.playTabletSwap();
    });
    controller.on("sfx", (key) => {
      gameAudio.playSfx(key);
    });
    ui.render(controller.getState());
    let lastTime = performance.now();
    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 1e3, 0.1);
      lastTime = now;
      controller.tick(dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    window.game = {
      state: controller.getState(),
      sim(seconds) {
        controller.sim(seconds);
      },
      pause() {
        controller.pause();
      },
      resume() {
        controller.resume();
      },
      startNewGame() {
        gameAudio.unlockAndStartBgm();
        controller.startNewGame();
      }
    };
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUF2MmJzai9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vc3JjL2dhbWVDb250cm9sbGVyLnRzIiwgIi4uL3NyYy90YWJsZXRTY2VuZS50cyIsICIuLi9zcmMvZ2x5cGhzLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBHYW1lQ29udHJvbGxlciB9IGZyb20gJy4vZ2FtZUNvbnRyb2xsZXInO1xuaW1wb3J0IHsgVGFibGV0U2NlbmUgfSBmcm9tICcuL3RhYmxldFNjZW5lJztcbmltcG9ydCB7IEdhbWVVSSB9IGZyb20gJy4vdWknO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBsb2NhbCBPRkwgU3BlY3RyYWwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBDYW52YXMvVUkgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBOb24tZmF0YWwgZmFsbGJhY2tcbiAgICB9XG4gIH1cblxuICAvLyBLaWNrIG9mZiBhdWRpbyBwcmVsb2FkIGFzeW5jaHJvbm91c2x5XG4gIGdhbWVBdWRpby5wcmVsb2FkKCkuY2F0Y2goKCkgPT4ge30pO1xuXG4gIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgR2FtZUNvbnRyb2xsZXIoKTtcbiAgY29uc3QgdWkgPSBuZXcgR2FtZVVJKGNvbnRyb2xsZXIpO1xuICB1aS5zZXRSZWFkeShmYWxzZSk7XG5cbiAgbGV0IHNjZW5lUmVhZHkgPSBmYWxzZTtcbiAgY29uc3QgdGFibGV0U2NlbmUgPSBuZXcgVGFibGV0U2NlbmUoe1xuICAgIG9uU2VsZWN0Um93OiAocm93SW5kZXgpID0+IGNvbnRyb2xsZXIuc2VsZWN0Um93KHJvd0luZGV4KSxcbiAgICBvblJlYWR5OiAoKSA9PiB7XG4gICAgICBzY2VuZVJlYWR5ID0gdHJ1ZTtcbiAgICAgIHVpLnNldFJlYWR5KHRydWUpO1xuICAgICAgdGFibGV0U2NlbmUuc3luY1N0YXRlKGNvbnRyb2xsZXIuZ2V0U3RhdGUoKSk7XG4gICAgfSxcbiAgfSk7XG5cbiAgY29uc3QgZ2FtZUNvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaGFzZXItcm9vdCcpO1xuICBpZiAoIWdhbWVDb250YWluZXIpIHRocm93IG5ldyBFcnJvcignTWlzc2luZyAjcGhhc2VyLXJvb3QgY29udGFpbmVyJyk7XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiBnYW1lQ29udGFpbmVyLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMmMxODBlJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICB9LFxuICAgIHNjZW5lOiBbdGFibGV0U2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgcGhhc2VyR2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gV2lyZSBjb250cm9sbGVyIGV2ZW50cyB0byBQaGFzZXIgc2NlbmUsIFVJLCBhbmQgQXVkaW9cbiAgY29udHJvbGxlci5vbignc3RhdGVDaGFuZ2VkJywgKHN0YXRlKSA9PiB7XG4gICAgdWkucmVuZGVyKHN0YXRlKTtcbiAgICBpZiAoc2NlbmVSZWFkeSkge1xuICAgICAgdGFibGV0U2NlbmUuc3luY1N0YXRlKHN0YXRlKTtcbiAgICB9XG4gICAgaWYgKHdpbmRvdy5nYW1lKSB7XG4gICAgICB3aW5kb3cuZ2FtZS5zdGF0ZSA9IHN0YXRlO1xuICAgIH1cbiAgfSk7XG5cbiAgY29udHJvbGxlci5vbigndG9hc3QnLCAocGF5bG9hZCkgPT4ge1xuICAgIHVpLnNob3dUb2FzdChwYXlsb2FkKTtcbiAgfSk7XG5cbiAgY29udHJvbGxlci5vbignc3R5bHVzUHJlc3MnLCAocm93SW5kZXgsIHByb2dyZXNzKSA9PiB7XG4gICAgdGFibGV0U2NlbmUucGxheVN0eWx1c1ByZXNzKHJvd0luZGV4LCBwcm9ncmVzcyk7XG4gICAgaWYgKHR5cGVvZiBuYXZpZ2F0b3IgIT09ICd1bmRlZmluZWQnICYmIG5hdmlnYXRvci52aWJyYXRlKSB7XG4gICAgICBuYXZpZ2F0b3IudmlicmF0ZSgxMik7XG4gICAgfVxuICB9KTtcblxuICBjb250cm9sbGVyLm9uKCdzZWFsU3RhbXAnLCAoaXNEZWNyZWUpID0+IHtcbiAgICB0YWJsZXRTY2VuZS5wbGF5U2VhbFN0YW1wKGlzRGVjcmVlKTtcbiAgICBpZiAodHlwZW9mIG5hdmlnYXRvciAhPT0gJ3VuZGVmaW5lZCcgJiYgbmF2aWdhdG9yLnZpYnJhdGUpIHtcbiAgICAgIG5hdmlnYXRvci52aWJyYXRlKDI1KTtcbiAgICB9XG4gIH0pO1xuXG4gIGNvbnRyb2xsZXIub24oJ3RhYmxldFN3YXAnLCAoKSA9PiB7XG4gICAgdGFibGV0U2NlbmUucGxheVRhYmxldFN3YXAoKTtcbiAgfSk7XG5cbiAgY29udHJvbGxlci5vbignc2Z4JywgKGtleSkgPT4ge1xuICAgIGdhbWVBdWRpby5wbGF5U2Z4KGtleSk7XG4gIH0pO1xuXG4gIC8vIEluaXRpYWwgVUkgc3luY1xuICB1aS5yZW5kZXIoY29udHJvbGxlci5nZXRTdGF0ZSgpKTtcblxuICAvLyBNYWluIHJlcXVlc3RBbmltYXRpb25GcmFtZSBsb29wIGRyaXZpbmcgc2ltdWxhdGlvbiB0aW1lcnNcbiAgbGV0IGxhc3RUaW1lID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gIGNvbnN0IGxvb3AgPSAobm93OiBudW1iZXIpID0+IHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKChub3cgLSBsYXN0VGltZSkgLyAxMDAwLCAwLjEpO1xuICAgIGxhc3RUaW1lID0gbm93O1xuICAgIGNvbnRyb2xsZXIudGljayhkdCk7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKGxvb3ApO1xuICB9O1xuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUobG9vcCk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyBhbmQgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBzdGF0ZTogY29udHJvbGxlci5nZXRTdGF0ZSgpLFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnRyb2xsZXIuc2ltKHNlY29uZHMpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBjb250cm9sbGVyLnBhdXNlKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBjb250cm9sbGVyLnJlc3VtZSgpO1xuICAgIH0sXG4gICAgc3RhcnROZXdHYW1lKCkge1xuICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb250cm9sbGVyLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0sXG4gIH07XG59XG5cbmJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ3N0eWx1cydcbiAgfCAnc3RhbXAnXG4gIHwgJ2JlbGwnXG4gIHwgJ3N1Y2Nlc3MnXG4gIHwgJ2J1enonXG4gIHwgJ2NsZWFyJ1xuICB8ICdkZWNyZWUnO1xuXG5jbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICd1cnVrX3NjcmliZV9sZWRnZXJfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vdXJ1a19hbWJpZW5jZS5tcDMnLFxuICAgICAgc3R5bHVzOiAnYXNzZXRzL2F1ZGlvL3N0eWx1c19wcmVzcy53YXYnLFxuICAgICAgc3RhbXA6ICdhc3NldHMvYXVkaW8vc3RhbXBfdGh1ZC53YXYnLFxuICAgICAgYmVsbDogJ2Fzc2V0cy9hdWRpby9jYXJhdmFuX2JlbGwud2F2JyxcbiAgICAgIHN1Y2Nlc3M6ICdhc3NldHMvYXVkaW8vY2hpbWVfc3VjY2Vzcy53YXYnLFxuICAgICAgYnV6ejogJ2Fzc2V0cy9hdWRpby9kaXNwdXRlX2J1enoud2F2JyxcbiAgICAgIGNsZWFyOiAnYXNzZXRzL2F1ZGlvL3RhYmxldF9jbGVhci53YXYnLFxuICAgICAgZGVjcmVlOiAnYXNzZXRzL2F1ZGlvL2RlY3JlZV9jYXJ2ZS53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KGtleTogU2Z4S2V5LCBqaXR0ZXIgPSAwLjA2KTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwgeyBqaXR0ZXIgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lQXVkaW8gPSBuZXcgR2FtZUF1ZGlvKCk7XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHR5cGUgeyBBcmJpdHJhdGlvbkNhc2UsIFNlYXNvbkNvbmZpZyB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU0VBU09OUzogU2Vhc29uQ29uZmlnW10gPSBbXG4gIHtcbiAgICBzZWFzb246IDEsXG4gICAgdGl0bGU6ICdTZWFzb24gSTogSGFydmVzdCBEYXduJyxcbiAgICBzdWJ0aXRsZTogJ0VyYSBJIFx1MDBCNyBFYXJseSBQaWN0b2dyYXBocycsXG4gICAgZXJhOiAxLFxuICAgIGVyYUxhYmVsOiAnUGljdG9ncmFwaHMnLFxuICAgIGV2b2x1dGlvbk5vdGU6XG4gICAgICAnVXJ1a1x1MjAxOXMgdGVtcGxlIGdyYW5hcmllcyBoYXZlIG91dGdyb3duIHNwb2tlbiBtZW1vcnkgYW5kIGxvb3NlIGNsYXkgdG9rZW5zLiBQcmVzcyBwaWN0b2dyYXBocyBhbmQgcmVlZCBxdWFudGl0eSB3ZWRnZXMgKCsxMCwgKzUsICsxKSBpbnRvIGRhbXAgY2xheSBiZWZvcmUgZWFjaCBjYXJhdmFuIGRlcGFydHMuJyxcbiAgICBpc0Ryb3VnaHQ6IGZhbHNlLFxuICAgIGNhcmF2YW5zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnczFfYzEnLFxuICAgICAgICBjYXJhdmFuTmFtZTogJ0V1cGhyYXRlcyBHcmFpbiBCYXJnZScsXG4gICAgICAgIG1lcmNoYW50TmFtZTogJ0VuLW1lcmthciBvZiB0aGUgUmVlZCBNYXJzaGVzJyxcbiAgICAgICAgZmxhdm9yOiAnRnJlc2hseSB0aHJlc2hlZCB3aW50ZXIgYmFybGV5IGZyb20gdGhlIGxvd2VyIGNhbmFsLicsXG4gICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICdiYXJsZXknLCBhbW91bnQ6IDE2IH0sXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICd3b29sJywgYW1vdW50OiA3IH0sXG4gICAgICAgIF0sXG4gICAgICAgIGJhc2VUaW1lU2VjOiA0OCxcbiAgICAgICAgdGF4UmV3YXJkOiB7IGJhcmxleTogMjIsIHdvb2w6IDgsIHNpbHZlcjogMiwgdGVtcGxlOiA4IH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3MxX2MyJyxcbiAgICAgICAgY2FyYXZhbk5hbWU6ICdTdGVwcGUgRmxlZWNlIERyb3ZlcnMnLFxuICAgICAgICBtZXJjaGFudE5hbWU6ICdOaW4tYmFuZGEgdGhlIFdlYXZlcicsXG4gICAgICAgIGZsYXZvcjogJ1dhc2hlZCBoaWdobGFuZCBmbGVlY2VzIGFuZCB0ZW1wbGUgc2lsdmVyIHRpdGhlLicsXG4gICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICd3b29sJywgYW1vdW50OiAxNSB9LFxuICAgICAgICAgIHsgY29tbW9kaXR5OiAnc2lsdmVyJywgYW1vdW50OiA2IH0sXG4gICAgICAgIF0sXG4gICAgICAgIGJhc2VUaW1lU2VjOiA0NixcbiAgICAgICAgdGF4UmV3YXJkOiB7IGJhcmxleTogMTAsIHdvb2w6IDE4LCBzaWx2ZXI6IDgsIHRlbXBsZTogOSB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzMV9jMycsXG4gICAgICAgIGNhcmF2YW5OYW1lOiAnQ2FuYWwgR2F0ZSBMZXZ5JyxcbiAgICAgICAgbWVyY2hhbnROYW1lOiAnVXItTmFtbXVcdTIwMTlzIEZhY3RvcicsXG4gICAgICAgIGZsYXZvcjogJ0Z1bGwgdGhyZWUtY29tbW9kaXR5IHRyaWJ1dGUgZm9yIHRoZSBFYW5uYSB3YXJlaG91c2UuJyxcbiAgICAgICAgaXRlbXM6IFtcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ2JhcmxleScsIGFtb3VudDogMjEgfSxcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ3dvb2wnLCBhbW91bnQ6IDEyIH0sXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICdzaWx2ZXInLCBhbW91bnQ6IDUgfSxcbiAgICAgICAgXSxcbiAgICAgICAgYmFzZVRpbWVTZWM6IDUwLFxuICAgICAgICB0YXhSZXdhcmQ6IHsgYmFybGV5OiAyNCwgd29vbDogMTQsIHNpbHZlcjogOCwgdGVtcGxlOiAxMCB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgc2Vhc29uOiAyLFxuICAgIHRpdGxlOiAnU2Vhc29uIElJOiBMb29tICYgR3JhbmFyeScsXG4gICAgc3VidGl0bGU6ICdFcmEgSUkgXHUwMEI3IFByb3RvLUN1bmVpZm9ybScsXG4gICAgZXJhOiAyLFxuICAgIGVyYUxhYmVsOiAnUHJvdG8tQ3VuZWlmb3JtJyxcbiAgICBldm9sdXRpb25Ob3RlOlxuICAgICAgJ0N1cnZlZCBwaWN0b2dyYXBocyBkcmFnIGluIHdldCBjbGF5ISBTY3JpYmVzIG5vdyBwcmVzcyBzdHJhaWdodCBhbmd1bGFyIHN0cm9rZXMgdG8gcmVjb3JkIGZhc3Rlci4gV2F0Y2ggZm9yIG1lcmNoYW50IGRpc3B1dGVzXHUyMDE0YXVkaXQgdGhlaXIgY2xhaW1zIGFnYWluc3QgdGhlIG9sZCB3YXJlaG91c2UgY2xheSB0b2tlbnMhJyxcbiAgICBpc0Ryb3VnaHQ6IGZhbHNlLFxuICAgIGNhcmF2YW5zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnczJfYzEnLFxuICAgICAgICBjYXJhdmFuTmFtZTogJ0tpc2ggVGV4dGlsZSBDYXJhdmFuJyxcbiAgICAgICAgbWVyY2hhbnROYW1lOiAnTHVnYWwtemFnZSBvZiB0aGUgTG9vbXMnLFxuICAgICAgICBmbGF2b3I6ICdEeWVkIHRlbXBsZSBjbG90aCBhbmQgYmFybGV5IHRyaWJ1dGUgZnJvbSB0aGUgbm9ydGhlcm4gcm9hZC4nLFxuICAgICAgICBpdGVtczogW1xuICAgICAgICAgIHsgY29tbW9kaXR5OiAnd29vbCcsIGFtb3VudDogMjMgfSxcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ2JhcmxleScsIGFtb3VudDogMTggfSxcbiAgICAgICAgXSxcbiAgICAgICAgYmFzZVRpbWVTZWM6IDQ0LFxuICAgICAgICB0YXhSZXdhcmQ6IHsgYmFybGV5OiAyMCwgd29vbDogMjIsIHNpbHZlcjogNCwgdGVtcGxlOiA5IH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3MyX2MyJyxcbiAgICAgICAgY2FyYXZhbk5hbWU6ICdEaWxtdW4gU2lsdmVyIFNraWZmJyxcbiAgICAgICAgbWVyY2hhbnROYW1lOiAnRWEtbmFzaXIgdGhlIENvcHBlciAmIFNpbHZlciBUcmFkZXInLFxuICAgICAgICBmbGF2b3I6ICdNZXJjaGFudCBkaXNwdXRlcyB0aGUgd2VpZ2hpbmcgc3RvbmVzXHUyMDE0YXVkaXQgZmxhZ2dlZCEnLFxuICAgICAgICBpdGVtczogW1xuICAgICAgICAgIHsgY29tbW9kaXR5OiAnc2lsdmVyJywgYW1vdW50OiAxNCB9LFxuICAgICAgICAgIHsgY29tbW9kaXR5OiAnYmFybGV5JywgYW1vdW50OiAxNyB9LFxuICAgICAgICAgIHsgY29tbW9kaXR5OiAnd29vbCcsIGFtb3VudDogOSB9LFxuICAgICAgICBdLFxuICAgICAgICB0cmlnZ2Vyc0Rpc3B1dGU6IHRydWUsXG4gICAgICAgIGJhc2VUaW1lU2VjOiA0NixcbiAgICAgICAgdGF4UmV3YXJkOiB7IGJhcmxleTogMTgsIHdvb2w6IDEwLCBzaWx2ZXI6IDE2LCB0ZW1wbGU6IDEwIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3MyX2MzJyxcbiAgICAgICAgY2FyYXZhbk5hbWU6ICdTb3V0aCBHYXRlIEdyYW5hcnkgVHJhaW4nLFxuICAgICAgICBtZXJjaGFudE5hbWU6ICdTaHVsZ2lcdTIwMTlzIFN0ZXdhcmQnLFxuICAgICAgICBmbGF2b3I6ICdIZWF2eSBoYXJ2ZXN0IHRpdGhlIHRvIHN0b2NrIHRoZSBicmlja21ha2Vyc1x1MjAxOSBxdWFydGVycy4nLFxuICAgICAgICBpdGVtczogW1xuICAgICAgICAgIHsgY29tbW9kaXR5OiAnYmFybGV5JywgYW1vdW50OiAyNyB9LFxuICAgICAgICAgIHsgY29tbW9kaXR5OiAnd29vbCcsIGFtb3VudDogMTYgfSxcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ3NpbHZlcicsIGFtb3VudDogMTEgfSxcbiAgICAgICAgXSxcbiAgICAgICAgYmFzZVRpbWVTZWM6IDQ2LFxuICAgICAgICB0YXhSZXdhcmQ6IHsgYmFybGV5OiAyOCwgd29vbDogMTYsIHNpbHZlcjogMTIsIHRlbXBsZTogMTAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHNlYXNvbjogMyxcbiAgICB0aXRsZTogJ1NlYXNvbiBJSUk6IFJpdmVyIExvdyAoRHJvdWdodCknLFxuICAgIHN1YnRpdGxlOiAnRXJhIElJSSBcdTAwQjcgU3RyZWFtbGluZWQgQ3VuZWlmb3JtJyxcbiAgICBlcmE6IDMsXG4gICAgZXJhTGFiZWw6ICdDdW5laWZvcm0nLFxuICAgIGV2b2x1dGlvbk5vdGU6XG4gICAgICAnQSBzdWRkZW4gZHJvdWdodCBwYXJjaGVzIHRoZSBFdXBocmF0ZXMhIFdyaXRpbmcgaGFzIGV2b2x2ZWQgaW50byBjcmlzcCB3ZWRnZS1zaGFwZWQgY3VuZWlmb3JtLiBGaXJzdCBiYWxhbmNlIGhvdXNlaG9sZCBiYXJsZXkgcmF0aW9ucyB0byB1bmxvY2sgdGhlIFJveWFsIERyb3VnaHQgRGVjcmVlIFN0YW1wIScsXG4gICAgaXNEcm91Z2h0OiB0cnVlLFxuICAgIHJhdGlvbmluZ0NoYWxsZW5nZToge1xuICAgICAgaG91c2Vob2xkczogMTIsXG4gICAgICBkYXlzUmVtYWluaW5nOiA0LFxuICAgICAgbWluU2FmZVJhdGlvbjogMixcbiAgICAgIG1heFNhZmVSYXRpb246IDMsXG4gICAgICBuYXJyYXRpdmU6XG4gICAgICAgICdSaXZlciBjYW5hbHMgaGF2ZSBkcmllZCBhbmQgaGFydmVzdCB5aWVsZHMgZmVsbCBieSBoYWxmLiBTZXQgZGFpbHkgYmFybGV5IHJhdGlvbnMgcGVyIGhvdXNlaG9sZCBzbyBVcnVrXHUyMDE5cyAxMiB0ZW1wbGUgaG91c2Vob2xkcyBzdXJ2aXZlIDQgZGF5cyB3aXRob3V0IGVtcHR5aW5nIHRoZSBncmFuYXJ5LicsXG4gICAgfSxcbiAgICBjYXJhdmFuczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3MzX2MxJyxcbiAgICAgICAgY2FyYXZhbk5hbWU6ICdFbWVyZ2VuY3kgR3JhaW4gUmVsaWVmJyxcbiAgICAgICAgbWVyY2hhbnROYW1lOiAnSGlnaCBQcmllc3Rlc3MgRW5oZWR1YW5uYVx1MjAxOXMgRW52b3knLFxuICAgICAgICBmbGF2b3I6ICdSZXF1aXJlcyB0aGUgUm95YWwgRHJvdWdodCBEZWNyZWUgU3RhbXAgYWxvbmdzaWRlIHRhbGxpZXMhJyxcbiAgICAgICAgaXRlbXM6IFtcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ2JhcmxleScsIGFtb3VudDogMTMgfSxcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ3dvb2wnLCBhbW91bnQ6IDE5IH0sXG4gICAgICAgIF0sXG4gICAgICAgIHJlcXVpcmVzRGVjcmVlOiB0cnVlLFxuICAgICAgICBiYXNlVGltZVNlYzogNDUsXG4gICAgICAgIHRheFJld2FyZDogeyBiYXJsZXk6IDE2LCB3b29sOiAxOCwgc2lsdmVyOiA2LCB0ZW1wbGU6IDkgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnczNfYzInLFxuICAgICAgICBjYXJhdmFuTmFtZTogJ1VwbGFuZCBTaWx2ZXIgJiBXb29sJyxcbiAgICAgICAgbWVyY2hhbnROYW1lOiAnUHV6dXItSXNodGFyIG9mIE1hcmknLFxuICAgICAgICBmbGF2b3I6ICdNZXJjaGFudCBjaGFsbGVuZ2VzIHRoZSBkcm91Z2h0IHN1cmNoYXJnZVx1MjAxNGF1ZGl0IGZsYWdnZWQhJyxcbiAgICAgICAgaXRlbXM6IFtcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ3NpbHZlcicsIGFtb3VudDogMTggfSxcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ3dvb2wnLCBhbW91bnQ6IDE0IH0sXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICdiYXJsZXknLCBhbW91bnQ6IDExIH0sXG4gICAgICAgIF0sXG4gICAgICAgIHJlcXVpcmVzRGVjcmVlOiB0cnVlLFxuICAgICAgICB0cmlnZ2Vyc0Rpc3B1dGU6IHRydWUsXG4gICAgICAgIGJhc2VUaW1lU2VjOiA0NixcbiAgICAgICAgdGF4UmV3YXJkOiB7IGJhcmxleTogMTQsIHdvb2w6IDE0LCBzaWx2ZXI6IDIwLCB0ZW1wbGU6IDEwIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3MzX2MzJyxcbiAgICAgICAgY2FyYXZhbk5hbWU6ICdSYXRpb25lZCBHcmFuYXJ5IENvbnZveScsXG4gICAgICAgIG1lcmNoYW50TmFtZTogJ092ZXJzZWVyIFVyLUxhbW1hJyxcbiAgICAgICAgZmxhdm9yOiAnU3RyaWN0IGRyb3VnaHQgZGVjcmVlIGFjY291bnRpbmcgZm9yIHRoZSB0ZW1wbGUgd29ya2ZvcmNlLicsXG4gICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICdiYXJsZXknLCBhbW91bnQ6IDE5IH0sXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICdzaWx2ZXInLCBhbW91bnQ6IDE2IH0sXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICd3b29sJywgYW1vdW50OiAxMiB9LFxuICAgICAgICBdLFxuICAgICAgICByZXF1aXJlc0RlY3JlZTogdHJ1ZSxcbiAgICAgICAgYmFzZVRpbWVTZWM6IDQ1LFxuICAgICAgICB0YXhSZXdhcmQ6IHsgYmFybGV5OiAxOCwgd29vbDogMTIsIHNpbHZlcjogMTYsIHRlbXBsZTogMTAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHNlYXNvbjogNCxcbiAgICB0aXRsZTogJ1NlYXNvbiBJVjogWmlnZ3VyYXQgRGVkaWNhdGlvbicsXG4gICAgc3VidGl0bGU6ICdFcmEgSUlJIFx1MDBCNyBNYXN0ZXIgQ3VuZWlmb3JtIExlZGdlcicsXG4gICAgZXJhOiAzLFxuICAgIGVyYUxhYmVsOiAnTWFzdGVyIEN1bmVpZm9ybScsXG4gICAgZXZvbHV0aW9uTm90ZTpcbiAgICAgICdUaGUgd2F0ZXJzIHJldHVybiBhbmQgdGhlIGdyZWF0IFppZ2d1cmF0IG5lYXJzIGNvbXBsZXRpb24hIFNlYWwgdGhlIGZpbmFsIHRyaWJ1dGUgbGVkZ2VycyBhY2N1cmF0ZWx5IHRvIGRlZGljYXRlIHRoZSB0ZW1wbGUgb2YgVXJ1ay4nLFxuICAgIGlzRHJvdWdodDogZmFsc2UsXG4gICAgY2FyYXZhbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzNF9jMScsXG4gICAgICAgIGNhcmF2YW5OYW1lOiAnQ2VkYXIgJiBTaWx2ZXIgQmFyZ2UnLFxuICAgICAgICBtZXJjaGFudE5hbWU6ICdHaWxnYW1lc2hcdTIwMTlzIFJpdmVyIENhcHRhaW4nLFxuICAgICAgICBmbGF2b3I6ICdGaW5hbCBzaWx2ZXIgYW5kIGZsZWVjZSBsZXZ5IGZvciB0aGUgc2FuY3R1YXJ5IGRvb3JzLicsXG4gICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICdzaWx2ZXInLCBhbW91bnQ6IDIyIH0sXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICd3b29sJywgYW1vdW50OiAxNyB9LFxuICAgICAgICAgIHsgY29tbW9kaXR5OiAnYmFybGV5JywgYW1vdW50OiAyNCB9LFxuICAgICAgICBdLFxuICAgICAgICB0cmlnZ2Vyc0Rpc3B1dGU6IHRydWUsXG4gICAgICAgIGJhc2VUaW1lU2VjOiA0NCxcbiAgICAgICAgdGF4UmV3YXJkOiB7IGJhcmxleTogMjQsIHdvb2w6IDE2LCBzaWx2ZXI6IDIyLCB0ZW1wbGU6IDEyIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3M0X2MyJyxcbiAgICAgICAgY2FyYXZhbk5hbWU6ICdHcmFuZCBGZXN0aXZhbCBUcmlidXRlJyxcbiAgICAgICAgbWVyY2hhbnROYW1lOiAnQ291bmNpbCBvZiBVcnVrIEVsZGVycycsXG4gICAgICAgIGZsYXZvcjogJ1NlYWwgd2l0aCB0aGUgUm95YWwgU3RhbXAgdG8gZGVkaWNhdGUgdGhlIFppZ2d1cmF0IScsXG4gICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICdiYXJsZXknLCBhbW91bnQ6IDI4IH0sXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICd3b29sJywgYW1vdW50OiAyMSB9LFxuICAgICAgICAgIHsgY29tbW9kaXR5OiAnc2lsdmVyJywgYW1vdW50OiAxOSB9LFxuICAgICAgICBdLFxuICAgICAgICByZXF1aXJlc0RlY3JlZTogdHJ1ZSxcbiAgICAgICAgYmFzZVRpbWVTZWM6IDQ2LFxuICAgICAgICB0YXhSZXdhcmQ6IHsgYmFybGV5OiAzMCwgd29vbDogMjAsIHNpbHZlcjogMjAsIHRlbXBsZTogMTUgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBBUkJJVFJBVElPTl9DQVNFUzogQXJiaXRyYXRpb25DYXNlW10gPSBbXG4gIHtcbiAgICBtZXJjaGFudE5hbWU6ICdFYS1uYXNpciB0aGUgU2lsdmVyIFRyYWRlcicsXG4gICAgY2FyYXZhbk5hbWU6ICdEaWxtdW4gU2lsdmVyIFNraWZmJyxcbiAgICBwcm9tcHQ6ICdDb21wYXJlIHRoZSBzZWFsZWQgd2FyZWhvdXNlIGNsYXkgdG9rZW5zIGFnYWluc3QgdGhlIG1lcmNoYW50XHUyMDE5cyBjbGFpbWVkIHRhbGx5LiBTcG90IGFueSBzaG9ydGZhbGwhJyxcbiAgICB3YXJlaG91c2VUb2tlbnM6IHsgYmFybGV5OiAxNywgd29vbDogOSwgc2lsdmVyOiAxNCB9LFxuICAgIG1lcmNoYW50Q2xhaW06IHsgYmFybGV5OiAxNywgd29vbDogOSwgc2lsdmVyOiAxMCB9LFxuICAgIGRpc2NyZXBhbmN5OiAnc2lsdmVyJyxcbiAgICB0aW1lTGltaXRTZWM6IDIyLFxuICAgIHRpbWVSZW1haW5pbmdTZWM6IDIyLFxuICB9LFxuICB7XG4gICAgbWVyY2hhbnROYW1lOiAnUHV6dXItSXNodGFyIG9mIE1hcmknLFxuICAgIGNhcmF2YW5OYW1lOiAnVXBsYW5kIFNpbHZlciAmIFdvb2wnLFxuICAgIHByb21wdDogJ0Ryb3VnaHQgc3VyY2hhcmdlIGF1ZGl0ISBWZXJpZnkgZXZlcnkgY29tbW9kaXR5IGNvdW50IGFnYWluc3QgdGhlIGNsYXkgdG9rZW4gcG91Y2guJyxcbiAgICB3YXJlaG91c2VUb2tlbnM6IHsgYmFybGV5OiAxMSwgd29vbDogMTQsIHNpbHZlcjogMTggfSxcbiAgICBtZXJjaGFudENsYWltOiB7IGJhcmxleTogNywgd29vbDogMTQsIHNpbHZlcjogMTggfSxcbiAgICBkaXNjcmVwYW5jeTogJ2JhcmxleScsXG4gICAgdGltZUxpbWl0U2VjOiAyMCxcbiAgICB0aW1lUmVtYWluaW5nU2VjOiAyMCxcbiAgfSxcbiAge1xuICAgIG1lcmNoYW50TmFtZTogJ1JpdmVyIENhcHRhaW4gb2YgVXJ1aycsXG4gICAgY2FyYXZhbk5hbWU6ICdDZWRhciAmIFNpbHZlciBCYXJnZScsXG4gICAgcHJvbXB0OiAnRmluYWwgWmlnZ3VyYXQgYXVkaXQhIElzIHRoZSBtZXJjaGFudFx1MjAxOXMgbGVkZ2VyIGhvbmVzdCwgb3IgaXMgYSBjb21tb2RpdHkgc2hvcnQ/JyxcbiAgICB3YXJlaG91c2VUb2tlbnM6IHsgYmFybGV5OiAyNCwgd29vbDogMTcsIHNpbHZlcjogMjIgfSxcbiAgICBtZXJjaGFudENsYWltOiB7IGJhcmxleTogMjQsIHdvb2w6IDE3LCBzaWx2ZXI6IDIyIH0sXG4gICAgZGlzY3JlcGFuY3k6ICdub25lJyxcbiAgICB0aW1lTGltaXRTZWM6IDIwLFxuICAgIHRpbWVSZW1haW5pbmdTZWM6IDIwLFxuICB9LFxuICB7XG4gICAgbWVyY2hhbnROYW1lOiAnRGlzcHV0ZWQgQ2FyYXZhbiBGYWN0b3InLFxuICAgIGNhcmF2YW5OYW1lOiAnVGF4IFNob3J0ZmFsbCBSZXZpZXcnLFxuICAgIHByb21wdDogJ0EgbGVkZ2VyIGRpc2NyZXBhbmN5IHRyaWdnZXJlZCBhIHRlbXBsZSBoZWFyaW5nISBDb21wYXJlIHRoZSBjbGF5IHRva2VucyBhbmQgaWRlbnRpZnkgdGhlIG1pc21hdGNoLicsXG4gICAgd2FyZWhvdXNlVG9rZW5zOiB7IGJhcmxleTogMTUsIHdvb2w6IDEyLCBzaWx2ZXI6IDggfSxcbiAgICBtZXJjaGFudENsYWltOiB7IGJhcmxleTogMTUsIHdvb2w6IDgsIHNpbHZlcjogOCB9LFxuICAgIGRpc2NyZXBhbmN5OiAnd29vbCcsXG4gICAgdGltZUxpbWl0U2VjOiAyMCxcbiAgICB0aW1lUmVtYWluaW5nU2VjOiAyMCxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IEFSQklUUkFUSU9OX0NBU0VTLCBTRUFTT05TIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB0eXBlIHtcbiAgQXJiaXRyYXRpb25DYXNlLFxuICBDb21tb2RpdHlJZCxcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIExlZGdlclJvdyxcbiAgUGxheVBoYXNlLFxuICBSYXRpb25pbmdTdGF0ZSxcbiAgUmVzZXJ2ZXMsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFRvYXN0UGF5bG9hZCB7XG4gIG1lc3NhZ2U6IHN0cmluZztcbiAgdG9uZTogJ2dvb2QnIHwgJ3dhcm4nIHwgJ2JhZCcgfCAnaW5mbyc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ29udHJvbGxlckV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlZDogKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgdG9hc3Q6IChwYXlsb2FkOiBUb2FzdFBheWxvYWQpID0+IHZvaWQ7XG4gIHN0eWx1c1ByZXNzOiAocm93SW5kZXg6IG51bWJlciwgcHJvZ3Jlc3M6IG51bWJlcikgPT4gdm9pZDtcbiAgc2VhbFN0YW1wOiAoaXNEZWNyZWU6IGJvb2xlYW4pID0+IHZvaWQ7XG4gIHRhYmxldFN3YXA6ICgpID0+IHZvaWQ7XG4gIHNmeDogKGtleTogJ3N0eWx1cycgfCAnc3RhbXAnIHwgJ2JlbGwnIHwgJ3N1Y2Nlc3MnIHwgJ2J1enonIHwgJ2NsZWFyJyB8ICdkZWNyZWUnKSA9PiB2b2lkO1xufVxuXG5mdW5jdGlvbiBtYWtlRW1wdHlSb3dzKCk6IExlZGdlclJvd1tdIHtcbiAgcmV0dXJuIFtcbiAgICB7IGNvbW1vZGl0eTogbnVsbCwgdGVuczogMCwgZml2ZXM6IDAsIG9uZXM6IDAgfSxcbiAgICB7IGNvbW1vZGl0eTogbnVsbCwgdGVuczogMCwgZml2ZXM6IDAsIG9uZXM6IDAgfSxcbiAgICB7IGNvbW1vZGl0eTogbnVsbCwgdGVuczogMCwgZml2ZXM6IDAsIG9uZXM6IDAgfSxcbiAgXTtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVDb250cm9sbGVyIGV4dGVuZHMgRXZlbnRFbWl0dGVyPENvbnRyb2xsZXJFdmVudHM+IHtcbiAgcHJpdmF0ZSBzdGF0ZTogR2FtZVN0YXRlU25hcHNob3Q7XG4gIHByaXZhdGUgYXJiaXRyYXRpb25Qb29sSW5kZXggPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUluaXRpYWxTdGF0ZSgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgY29uc3QgcmVzZXJ2ZXM6IFJlc2VydmVzID0geyBiYXJsZXk6IDgwLCB3b29sOiAzNSwgc2lsdmVyOiAyMCB9O1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICBwaGFzZTogJ2V2b2x1dGlvbicsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGxpdmVzOiA1LFxuICAgICAgdmljdG9yeTogZmFsc2UsXG4gICAgICBlbmRSZWFzb246ICcnLFxuICAgICAgc2Vhc29uSW5kZXg6IDAsXG4gICAgICBzZWFzb25OdW1iZXI6IDEsXG4gICAgICBjYXJhdmFuSW5kZXg6IDAsXG4gICAgICBjYXJhdmFuc0luU2Vhc29uOiBTRUFTT05TWzBdLmNhcmF2YW5zLmxlbmd0aCxcbiAgICAgIGVyYTogMSxcbiAgICAgIHJlc2VydmVzLFxuICAgICAgcmVwdXRhdGlvbjogNzAsXG4gICAgICB0ZW1wbGVQcm9ncmVzczogMTAsXG4gICAgICBkZWNyZWVVbmxvY2tlZDogZmFsc2UsXG4gICAgICBkZWNyZWVTdGFtcGVkOiBmYWxzZSxcbiAgICAgIGFjdGl2ZVJvd0luZGV4OiAwLFxuICAgICAgcm93czogbWFrZUVtcHR5Um93cygpLFxuICAgICAgY2FyYXZhblRpbWVSZW1haW5pbmc6IFNFQVNPTlNbMF0uY2FyYXZhbnNbMF0uYmFzZVRpbWVTZWMsXG4gICAgICBjYXJhdmFuVGltZVRvdGFsOiBTRUFTT05TWzBdLmNhcmF2YW5zWzBdLmJhc2VUaW1lU2VjLFxuICAgICAgY3VycmVudE1hbmlmZXN0OiBudWxsLFxuICAgICAgYXJiaXRyYXRpb246IG51bGwsXG4gICAgICByYXRpb25pbmc6IG51bGwsXG4gICAgICBzdGF0czoge1xuICAgICAgICBtYW5pZmVzdHNQZXJmZWN0OiAwLFxuICAgICAgICBtYW5pZmVzdHNUb3RhbDogMCxcbiAgICAgICAgZGlzcHV0ZXNXb246IDAsXG4gICAgICAgIGRpc3B1dGVzVG90YWw6IDAsXG4gICAgICAgIGRlY3JlZXNDYXJ2ZWQ6IDAsXG4gICAgICB9LFxuICAgICAgcGF1c2VkOiBmYWxzZSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBzZWFzb246IDEsXG4gICAgICAgIGVyYTogMSxcbiAgICAgICAgcmVwdXRhdGlvbjogNzAsXG4gICAgICAgIHRlbXBsZVByb2dyZXNzOiAxMCxcbiAgICAgICAgcmVzZXJ2ZXM6IHsgLi4ucmVzZXJ2ZXMgfSxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTdGF0ZSgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgcmV0dXJuIHRoaXMuc3RhdGU7XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuYXJiaXRyYXRpb25Qb29sSW5kZXggPSAwO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuYmVnaW5TZWFzb24oMCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICB9XG5cbiAgcHVibGljIHBhdXNlKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUucGF1c2VkID0gdHJ1ZTtcbiAgICB0aGlzLnN5bmNBbmRFbWl0KCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5zeW5jQW5kRW1pdCgpO1xuICB9XG5cbiAgcHVibGljIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBhdXNlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHN0ZXAgPSAwLjA1O1xuICAgIGxldCByZW1haW5pbmcgPSBNYXRoLm1heCgwLCBzZWNvbmRzKTtcbiAgICB3aGlsZSAocmVtYWluaW5nID4gMC4wMDAxKSB7XG4gICAgICBjb25zdCBkdCA9IE1hdGgubWluKHN0ZXAsIHJlbWFpbmluZyk7XG4gICAgICB0aGlzLnRpY2soZHQpO1xuICAgICAgcmVtYWluaW5nIC09IGR0O1xuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0aWNrKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBhdXNlZCkgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUucGhhc2UgPT09ICdsZWRnZXInICYmIHRoaXMuc3RhdGUuY3VycmVudE1hbmlmZXN0KSB7XG4gICAgICB0aGlzLnN0YXRlLmNhcmF2YW5UaW1lUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5jYXJhdmFuVGltZVJlbWFpbmluZyAtIGR0KTtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmNhcmF2YW5UaW1lUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgdGhpcy5oYW5kbGVDYXJhdmFuVGltZW91dCgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zeW5jQW5kRW1pdCgpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5waGFzZSA9PT0gJ2FyYml0cmF0aW9uJyAmJiB0aGlzLnN0YXRlLmFyYml0cmF0aW9uKSB7XG4gICAgICB0aGlzLnN0YXRlLmFyYml0cmF0aW9uLnRpbWVSZW1haW5pbmdTZWMgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmFyYml0cmF0aW9uLnRpbWVSZW1haW5pbmdTZWMgLSBkdCk7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5hcmJpdHJhdGlvbi50aW1lUmVtYWluaW5nU2VjIDw9IDApIHtcbiAgICAgICAgdGhpcy5yZXNvbHZlQXJiaXRyYXRpb25UaW1lb3V0KCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnN5bmNBbmRFbWl0KCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGFja25vd2xlZGdlRXZvbHV0aW9uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGhhc2UgIT09ICdldm9sdXRpb24nKSByZXR1cm47XG4gICAgY29uc3Qgc2Vhc29uID0gU0VBU09OU1t0aGlzLnN0YXRlLnNlYXNvbkluZGV4XTtcbiAgICBpZiAoc2Vhc29uLmlzRHJvdWdodCAmJiBzZWFzb24ucmF0aW9uaW5nQ2hhbGxlbmdlICYmICF0aGlzLnN0YXRlLmRlY3JlZVVubG9ja2VkKSB7XG4gICAgICB0aGlzLm9wZW5SYXRpb25pbmdQaGFzZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmxvYWRDYXJhdmFuKDApO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RSb3cocm93SW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGhhc2UgIT09ICdsZWRnZXInKSByZXR1cm47XG4gICAgaWYgKHJvd0luZGV4IDwgMCB8fCByb3dJbmRleCA+PSB0aGlzLnN0YXRlLnJvd3MubGVuZ3RoKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVSb3dJbmRleCA9IHJvd0luZGV4O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0eWx1cycpO1xuICAgIHRoaXMuc3luY0FuZEVtaXQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFtcENvbW1vZGl0eShjb21tb2RpdHk6IENvbW1vZGl0eUlkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5waGFzZSAhPT0gJ2xlZGdlcicpIHJldHVybjtcblxuICAgIC8vIElmIGFjdGl2ZSByb3cgYWxyZWFkeSBoYXMgYSBESUZGRVJFTlQgY29tbW9kaXR5IGFuZCBoYXMgd2VkZ2VzLCBhdXRvLWFkdmFuY2UgdG8gZmlyc3QgZW1wdHkgcm93IGlmIGF2YWlsYWJsZVxuICAgIGNvbnN0IGN1cnJlbnQgPSB0aGlzLnN0YXRlLnJvd3NbdGhpcy5zdGF0ZS5hY3RpdmVSb3dJbmRleF07XG4gICAgaWYgKGN1cnJlbnQuY29tbW9kaXR5ICYmIGN1cnJlbnQuY29tbW9kaXR5ICE9PSBjb21tb2RpdHkgJiYgKGN1cnJlbnQudGVucyArIGN1cnJlbnQuZml2ZXMgKyBjdXJyZW50Lm9uZXMpID4gMCkge1xuICAgICAgY29uc3QgZW1wdHlJZHggPSB0aGlzLnN0YXRlLnJvd3MuZmluZEluZGV4KChyKSA9PiByLmNvbW1vZGl0eSA9PT0gbnVsbCk7XG4gICAgICBpZiAoZW1wdHlJZHggIT09IC0xKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuYWN0aXZlUm93SW5kZXggPSBlbXB0eUlkeDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByb3cgPSB0aGlzLnN0YXRlLnJvd3NbdGhpcy5zdGF0ZS5hY3RpdmVSb3dJbmRleF07XG4gICAgcm93LmNvbW1vZGl0eSA9IGNvbW1vZGl0eTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdHlsdXMnKTtcbiAgICB0aGlzLmVtaXQoJ3N0eWx1c1ByZXNzJywgdGhpcy5zdGF0ZS5hY3RpdmVSb3dJbmRleCwgMC4wOCk7XG4gICAgdGhpcy5zeW5jQW5kRW1pdCgpO1xuICB9XG5cbiAgcHVibGljIHN0YW1wV2VkZ2UodmFsdWU6IDEwIHwgNSB8IDEpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBoYXNlICE9PSAnbGVkZ2VyJykgcmV0dXJuO1xuICAgIGNvbnN0IHJvdyA9IHRoaXMuc3RhdGUucm93c1t0aGlzLnN0YXRlLmFjdGl2ZVJvd0luZGV4XTtcbiAgICBjb25zdCB0b3RhbFdlZGdlcyA9IHJvdy50ZW5zICsgcm93LmZpdmVzICsgcm93Lm9uZXM7XG4gICAgaWYgKHRvdGFsV2VkZ2VzID49IDEyKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyBtZXNzYWdlOiAnUm93IGZ1bGxcdTIwMTRzbW9vdGggY2xheSBvciBzd2l0Y2ggcm93cy4nLCB0b25lOiAnd2FybicgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHZhbHVlID09PSAxMCkgcm93LnRlbnMgKz0gMTtcbiAgICBlbHNlIGlmICh2YWx1ZSA9PT0gNSkgcm93LmZpdmVzICs9IDE7XG4gICAgZWxzZSByb3cub25lcyArPSAxO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc3R5bHVzJyk7XG4gICAgdGhpcy5lbWl0KCdzdHlsdXNQcmVzcycsIHRoaXMuc3RhdGUuYWN0aXZlUm93SW5kZXgsIE1hdGgubWluKDAuOTIsIDAuMjQgKyAodG90YWxXZWRnZXMgKyAxKSAqIDAuMDcpKTtcbiAgICB0aGlzLnN5bmNBbmRFbWl0KCk7XG4gIH1cblxuICBwdWJsaWMgY2xlYXJBY3RpdmVSb3coKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5waGFzZSAhPT0gJ2xlZGdlcicpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnJvd3NbdGhpcy5zdGF0ZS5hY3RpdmVSb3dJbmRleF0gPSB7IGNvbW1vZGl0eTogbnVsbCwgdGVuczogMCwgZml2ZXM6IDAsIG9uZXM6IDAgfTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGVhcicpO1xuICAgIHRoaXMuc3luY0FuZEVtaXQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFtcERlY3JlZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBoYXNlICE9PSAnbGVkZ2VyJykgcmV0dXJuO1xuICAgIGlmICghdGhpcy5zdGF0ZS5kZWNyZWVVbmxvY2tlZCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHsgbWVzc2FnZTogJ1JveWFsIERlY3JlZSBTdGFtcCB1bmxvY2tzIGR1cmluZyB0aGUgU2Vhc29uIElJSSBEcm91Z2h0LicsIHRvbmU6ICdpbmZvJyB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5kZWNyZWVTdGFtcGVkID0gIXRoaXMuc3RhdGUuZGVjcmVlU3RhbXBlZDtcbiAgICBpZiAodGhpcy5zdGF0ZS5kZWNyZWVTdGFtcGVkKSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdkZWNyZWUnKTtcbiAgICAgIHRoaXMuZW1pdCgnc2VhbFN0YW1wJywgdHJ1ZSk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyBtZXNzYWdlOiAnUm95YWwgRHJvdWdodCBEZWNyZWUgc3RhbXBlZCBvbnRvIHRoZSBjbGF5IScsIHRvbmU6ICdnb29kJyB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2xlYXInKTtcbiAgICB9XG4gICAgdGhpcy5zeW5jQW5kRW1pdCgpO1xuICB9XG5cbiAgcHVibGljIHNlYWxBbmREaXNwYXRjaCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBoYXNlICE9PSAnbGVkZ2VyJyB8fCAhdGhpcy5zdGF0ZS5jdXJyZW50TWFuaWZlc3QpIHJldHVybjtcblxuICAgIGNvbnN0IG1hbmlmZXN0ID0gdGhpcy5zdGF0ZS5jdXJyZW50TWFuaWZlc3Q7XG4gICAgdGhpcy5zdGF0ZS5zdGF0cy5tYW5pZmVzdHNUb3RhbCArPSAxO1xuXG4gICAgLy8gQWdncmVnYXRlIHJlY29yZGVkIGFtb3VudHMgYnkgY29tbW9kaXR5IGZyb20gdGhlIDMgY2xheSByb3dzXG4gICAgY29uc3QgcmVjb3JkZWQ6IFJlY29yZDxDb21tb2RpdHlJZCwgbnVtYmVyPiA9IHsgYmFybGV5OiAwLCB3b29sOiAwLCBzaWx2ZXI6IDAgfTtcbiAgICBsZXQgaGFzQW1iaWd1b3VzUm93ID0gZmFsc2U7XG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMuc3RhdGUucm93cykge1xuICAgICAgY29uc3Qgc3VtID0gci50ZW5zICogMTAgKyByLmZpdmVzICogNSArIHIub25lcztcbiAgICAgIGlmIChyLmNvbW1vZGl0eSA9PT0gbnVsbCAmJiBzdW0gPiAwKSB7XG4gICAgICAgIGhhc0FtYmlndW91c1JvdyA9IHRydWU7XG4gICAgICB9IGVsc2UgaWYgKHIuY29tbW9kaXR5ICE9PSBudWxsICYmIHN1bSA+IDApIHtcbiAgICAgICAgcmVjb3JkZWRbci5jb21tb2RpdHldICs9IHN1bTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBFeHBlY3RlZCBhbW91bnRzIGZyb20gbWFuaWZlc3RcbiAgICBjb25zdCBleHBlY3RlZDogUmVjb3JkPENvbW1vZGl0eUlkLCBudW1iZXI+ID0geyBiYXJsZXk6IDAsIHdvb2w6IDAsIHNpbHZlcjogMCB9O1xuICAgIGZvciAoY29uc3QgaXRlbSBvZiBtYW5pZmVzdC5pdGVtcykge1xuICAgICAgZXhwZWN0ZWRbaXRlbS5jb21tb2RpdHldICs9IGl0ZW0uYW1vdW50O1xuICAgIH1cblxuICAgIGNvbnN0IGNvdW50c01hdGNoID1cbiAgICAgICFoYXNBbWJpZ3VvdXNSb3cgJiZcbiAgICAgIHJlY29yZGVkLmJhcmxleSA9PT0gZXhwZWN0ZWQuYmFybGV5ICYmXG4gICAgICByZWNvcmRlZC53b29sID09PSBleHBlY3RlZC53b29sICYmXG4gICAgICByZWNvcmRlZC5zaWx2ZXIgPT09IGV4cGVjdGVkLnNpbHZlcjtcblxuICAgIGNvbnN0IGRlY3JlZU9rID0gIW1hbmlmZXN0LnJlcXVpcmVzRGVjcmVlIHx8IHRoaXMuc3RhdGUuZGVjcmVlU3RhbXBlZDtcbiAgICBjb25zdCBpc1BlcmZlY3QgPSBjb3VudHNNYXRjaCAmJiBkZWNyZWVPaztcblxuICAgIHRoaXMuZW1pdCgnc2VhbFN0YW1wJywgZmFsc2UpO1xuXG4gICAgaWYgKGlzUGVyZmVjdCkge1xuICAgICAgdGhpcy5zdGF0ZS5zdGF0cy5tYW5pZmVzdHNQZXJmZWN0ICs9IDE7XG4gICAgICBjb25zdCB0aW1lQm9udXMgPSBNYXRoLnJvdW5kKHRoaXMuc3RhdGUuY2FyYXZhblRpbWVSZW1haW5pbmcgKiA0KTtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMTUwICsgdGltZUJvbnVzO1xuICAgICAgdGhpcy5zdGF0ZS5yZXNlcnZlcy5iYXJsZXkgKz0gbWFuaWZlc3QudGF4UmV3YXJkLmJhcmxleTtcbiAgICAgIHRoaXMuc3RhdGUucmVzZXJ2ZXMud29vbCArPSBtYW5pZmVzdC50YXhSZXdhcmQud29vbDtcbiAgICAgIHRoaXMuc3RhdGUucmVzZXJ2ZXMuc2lsdmVyICs9IG1hbmlmZXN0LnRheFJld2FyZC5zaWx2ZXI7XG4gICAgICB0aGlzLnN0YXRlLnRlbXBsZVByb2dyZXNzID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnRlbXBsZVByb2dyZXNzICsgbWFuaWZlc3QudGF4UmV3YXJkLnRlbXBsZSk7XG4gICAgICB0aGlzLnN0YXRlLnJlcHV0YXRpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUucmVwdXRhdGlvbiArIDUpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3VjY2VzcycpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgbWVzc2FnZTogYFNlYWxlZCBhY2N1cmF0ZWx5ISArJHsxNTAgKyB0aW1lQm9udXN9IHB0cyBcdTAwQjcgVGVtcGxlICske21hbmlmZXN0LnRheFJld2FyZC50ZW1wbGV9JWAsXG4gICAgICAgIHRvbmU6ICdnb29kJyxcbiAgICAgIH0pO1xuXG4gICAgICBpZiAobWFuaWZlc3QudHJpZ2dlcnNEaXNwdXRlKSB7XG4gICAgICAgIHRoaXMub3BlbkFyYml0cmF0aW9uKG1hbmlmZXN0LmNhcmF2YW5OYW1lLCBtYW5pZmVzdC5tZXJjaGFudE5hbWUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFNob3J0ZmFsbCBvciBtaXNzaW5nIGRlY3JlZVxuICAgICAgY29uc3QgcmVhc29uID0gIWRlY3JlZU9rXG4gICAgICAgID8gJ01pc3NpbmcgUm95YWwgRGVjcmVlIFN0YW1wISdcbiAgICAgICAgOiBoYXNBbWJpZ3VvdXNSb3dcbiAgICAgICAgPyAnQW1iaWd1b3VzIHRhbGx5IChtaXNzaW5nIGNvbW1vZGl0eSBzaWduKSEnXG4gICAgICAgIDogJ1RhbGx5IG1pc21hdGNoIGNhdXNlZCBhIHRheCBzaG9ydGZhbGwhJztcbiAgICAgIHRoaXMuc3RhdGUucmVwdXRhdGlvbiA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUucmVwdXRhdGlvbiAtIDE4KTtcbiAgICAgIHRoaXMuc3RhdGUucmVzZXJ2ZXMuYmFybGV5ID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5yZXNlcnZlcy5iYXJsZXkgLSAxMCk7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5zY29yZSAtIDQwKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2J1enonKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB7IG1lc3NhZ2U6IGAke3JlYXNvbn0gUmVwdXRhdGlvbiAtMThgLCB0b25lOiAnYmFkJyB9KTtcblxuICAgICAgaWYgKHRoaXMuY2hlY2tEZWZlYXQoKSkgcmV0dXJuO1xuXG4gICAgICAvLyBUcmlnZ2VyIG1lcmNoYW50IGRpc3B1dGUgYXJiaXRyYXRpb24gb24gbWlzbWF0Y2ggb3IgZmxhZ2dlZCBtYW5pZmVzdFxuICAgICAgaWYgKG1hbmlmZXN0LnRyaWdnZXJzRGlzcHV0ZSB8fCB0aGlzLnN0YXRlLnNlYXNvbk51bWJlciA+PSAyKSB7XG4gICAgICAgIHRoaXMub3BlbkFyYml0cmF0aW9uKG1hbmlmZXN0LmNhcmF2YW5OYW1lLCBtYW5pZmVzdC5tZXJjaGFudE5hbWUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5hZHZhbmNlQWZ0ZXJDYXJhdmFuKCk7XG4gIH1cblxuICBwdWJsaWMgc3VibWl0QXJiaXRyYXRpb25WZXJkaWN0KGNob2ljZTogQ29tbW9kaXR5SWQgfCAnbm9uZScpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBoYXNlICE9PSAnYXJiaXRyYXRpb24nIHx8ICF0aGlzLnN0YXRlLmFyYml0cmF0aW9uKSByZXR1cm47XG4gICAgY29uc3QgYXJiID0gdGhpcy5zdGF0ZS5hcmJpdHJhdGlvbjtcbiAgICB0aGlzLnN0YXRlLnN0YXRzLmRpc3B1dGVzVG90YWwgKz0gMTtcblxuICAgIGlmIChjaG9pY2UgPT09IGFyYi5kaXNjcmVwYW5jeSkge1xuICAgICAgdGhpcy5zdGF0ZS5zdGF0cy5kaXNwdXRlc1dvbiArPSAxO1xuICAgICAgY29uc3QgYm9udXMgPSAxMjAgKyBNYXRoLnJvdW5kKGFyYi50aW1lUmVtYWluaW5nU2VjICogNSk7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IGJvbnVzO1xuICAgICAgdGhpcy5zdGF0ZS5yZXB1dGF0aW9uID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnJlcHV0YXRpb24gKyAxNCk7XG4gICAgICB0aGlzLnN0YXRlLnRlbXBsZVByb2dyZXNzID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnRlbXBsZVByb2dyZXNzICsgNSk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdWNjZXNzJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICBtZXNzYWdlOiBgRGlzcHV0ZSByZXNvbHZlZCEgTWVyY2hhbnQgUmVwdXRhdGlvbiArMTQgXHUwMEI3ICske2JvbnVzfSBwdHNgLFxuICAgICAgICB0b25lOiAnZ29vZCcsXG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5yZXB1dGF0aW9uID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5yZXB1dGF0aW9uIC0gMTYpO1xuICAgICAgdGhpcy5zdGF0ZS5yZXNlcnZlcy5zaWx2ZXIgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnJlc2VydmVzLnNpbHZlciAtIDQpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYnV6eicpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHtcbiAgICAgICAgbWVzc2FnZTpcbiAgICAgICAgICBhcmIuZGlzY3JlcGFuY3kgPT09ICdub25lJ1xuICAgICAgICAgICAgPyAnV3JvbmcgY2FsbFx1MjAxNHRoZSBtZXJjaGFudFx1MjAxOXMgbGVkZ2VyIHdhcyBhY3R1YWxseSBhY2N1cmF0ZSEgUmVwIC0xNidcbiAgICAgICAgICAgIDogYE1pc3NlZCBzaG9ydGZhbGwgaW4gJHthcmIuZGlzY3JlcGFuY3kudG9VcHBlckNhc2UoKX0hIFJlcCAtMTZgLFxuICAgICAgICB0b25lOiAnYmFkJyxcbiAgICAgIH0pO1xuICAgICAgaWYgKHRoaXMuY2hlY2tEZWZlYXQoKSkgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuYXJiaXRyYXRpb24gPSBudWxsO1xuICAgIHRoaXMuYWR2YW5jZUFmdGVyQ2FyYXZhbigpO1xuICB9XG5cbiAgcHVibGljIGFkanVzdFJhdGlvbihkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5waGFzZSAhPT0gJ3JhdGlvbmluZycgfHwgIXRoaXMuc3RhdGUucmF0aW9uaW5nKSByZXR1cm47XG4gICAgY29uc3QgbmV4dCA9IE1hdGgubWF4KDEsIE1hdGgubWluKDYsIHRoaXMuc3RhdGUucmF0aW9uaW5nLnJhdGlvblBlckhvdXNlaG9sZCArIGRlbHRhKSk7XG4gICAgdGhpcy5zdGF0ZS5yYXRpb25pbmcucmF0aW9uUGVySG91c2Vob2xkID0gbmV4dDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdHlsdXMnKTtcbiAgICB0aGlzLnN5bmNBbmRFbWl0KCk7XG4gIH1cblxuICBwdWJsaWMgY2FydmVEcm91Z2h0RGVjcmVlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGhhc2UgIT09ICdyYXRpb25pbmcnIHx8ICF0aGlzLnN0YXRlLnJhdGlvbmluZykgcmV0dXJuO1xuICAgIGNvbnN0IHJhdCA9IHRoaXMuc3RhdGUucmF0aW9uaW5nO1xuICAgIGNvbnN0IHRvdGFsTmVlZGVkID0gcmF0LnJhdGlvblBlckhvdXNlaG9sZCAqIHJhdC5ob3VzZWhvbGRzICogcmF0LmRheXNSZW1haW5pbmc7XG5cbiAgICBpZiAodG90YWxOZWVkZWQgPiByYXQuYmFybGV5QXZhaWxhYmxlKSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdidXp6Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICBtZXNzYWdlOiBgR3JhbmFyeSBzaG9ydGZhbGwhICR7dG90YWxOZWVkZWR9IGJhcmxleSBuZWVkZWQgZXhjZWVkcyAke3JhdC5iYXJsZXlBdmFpbGFibGV9IGluIHJlc2VydmUuIExvd2VyIHJhdGlvbnMhYCxcbiAgICAgICAgdG9uZTogJ2JhZCcsXG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocmF0LnJhdGlvblBlckhvdXNlaG9sZCA8IHJhdC5taW5TYWZlUmF0aW9uKSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdidXp6Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICBtZXNzYWdlOiAnVG9vIG1lYWdlciEgSG91c2Vob2xkcyB3aWxsIHN0YXJ2ZSBhdCAxIHJhdGlvbi9kYXkuIFJhaXNlIGRhaWx5IHJhdGlvbnMuJyxcbiAgICAgICAgdG9uZTogJ3dhcm4nLFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQmFsYW5jZWQgZGVjcmVlISBEZWR1Y3QgZW1lcmdlbmN5IHJhdGlvbnMsIHVubG9jayBSb3lhbCBEZWNyZWUgU3RhbXAsIHJld2FyZCBwbGF5ZXJcbiAgICB0aGlzLnN0YXRlLnJlc2VydmVzLmJhcmxleSA9IE1hdGgubWF4KDEwLCB0aGlzLnN0YXRlLnJlc2VydmVzLmJhcmxleSAtIHRvdGFsTmVlZGVkKTtcbiAgICB0aGlzLnN0YXRlLmRlY3JlZVVubG9ja2VkID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLnN0YXRzLmRlY3JlZXNDYXJ2ZWQgKz0gMTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDIwMDtcbiAgICB0aGlzLnN0YXRlLnJlcHV0YXRpb24gPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUucmVwdXRhdGlvbiArIDEwKTtcbiAgICB0aGlzLnN0YXRlLnRlbXBsZVByb2dyZXNzID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnRlbXBsZVByb2dyZXNzICsgOCk7XG4gICAgdGhpcy5zdGF0ZS5yYXRpb25pbmcgPSBudWxsO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZGVjcmVlJyk7XG4gICAgdGhpcy5lbWl0KCdzZWFsU3RhbXAnLCB0cnVlKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgbWVzc2FnZTogJ0Ryb3VnaHQgRGVjcmVlIGNhcnZlZCEgUm95YWwgU3RhbXAgdW5sb2NrZWQgZm9yIFNlYXNvbiBJSUlcdTIwMTNJViB0YWJsZXRzLicsXG4gICAgICB0b25lOiAnZ29vZCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLmxvYWRDYXJhdmFuKDApO1xuICB9XG5cbiAgcHVibGljIGNvbnRpbnVlTmV4dFNlYXNvbigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBoYXNlICE9PSAnc2Vhc29uX2VuZCcpIHJldHVybjtcbiAgICBjb25zdCBuZXh0SWR4ID0gdGhpcy5zdGF0ZS5zZWFzb25JbmRleCArIDE7XG4gICAgaWYgKG5leHRJZHggPj0gU0VBU09OUy5sZW5ndGgpIHtcbiAgICAgIHRoaXMudHJpZ2dlckVuZEdhbWUodHJ1ZSwgJ1VydWtcdTIwMTlzIEdyZWF0IFppZ2d1cmF0IHN0YW5kcyBjb21wbGV0ZSwgZnVuZGVkIGJ5IHlvdXIgZmxhd2xlc3MgY3VuZWlmb3JtIGxlZGdlcnMhJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuYmVnaW5TZWFzb24obmV4dElkeCk7XG4gIH1cblxuICBwcml2YXRlIGJlZ2luU2Vhc29uKHNlYXNvbkluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzZWFzb24gPSBTRUFTT05TW3NlYXNvbkluZGV4XTtcbiAgICB0aGlzLnN0YXRlLnNlYXNvbkluZGV4ID0gc2Vhc29uSW5kZXg7XG4gICAgdGhpcy5zdGF0ZS5zZWFzb25OdW1iZXIgPSBzZWFzb24uc2Vhc29uO1xuICAgIHRoaXMuc3RhdGUuZXJhID0gc2Vhc29uLmVyYTtcbiAgICB0aGlzLnN0YXRlLmNhcmF2YW5JbmRleCA9IDA7XG4gICAgdGhpcy5zdGF0ZS5jYXJhdmFuc0luU2Vhc29uID0gc2Vhc29uLmNhcmF2YW5zLmxlbmd0aDtcbiAgICB0aGlzLnN0YXRlLnJvd3MgPSBtYWtlRW1wdHlSb3dzKCk7XG4gICAgdGhpcy5zdGF0ZS5kZWNyZWVTdGFtcGVkID0gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVSb3dJbmRleCA9IDA7XG4gICAgdGhpcy5zdGF0ZS5jdXJyZW50TWFuaWZlc3QgPSBudWxsO1xuXG4gICAgaWYgKHNlYXNvbkluZGV4ID09PSAwKSB7XG4gICAgICAvLyBJbW1lZGlhdGVseSBwbGF5YWJsZSBvbiBmaXJzdCBjbGljazoganVtcCBzdHJhaWdodCBpbnRvIENhcmF2YW4gMSBsZWRnZXJcbiAgICAgIHRoaXMubG9hZENhcmF2YW4oMCk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0Jywge1xuICAgICAgICBtZXNzYWdlOiAnRXJhIEkgUGljdG9ncmFwaHM6IFN0YW1wIEJhcmxleSAmIFdvb2wgd2VkZ2VzLCB0aGVuIFNlYWwhJyxcbiAgICAgICAgdG9uZTogJ2luZm8nLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnZXZvbHV0aW9uJztcbiAgICAgIHRoaXMuc3luY0FuZEVtaXQoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9wZW5SYXRpb25pbmdQaGFzZSgpOiB2b2lkIHtcbiAgICBjb25zdCBzZWFzb24gPSBTRUFTT05TW3RoaXMuc3RhdGUuc2Vhc29uSW5kZXhdO1xuICAgIGNvbnN0IGNmZyA9IHNlYXNvbi5yYXRpb25pbmdDaGFsbGVuZ2UhO1xuICAgIC8vIEVuc3VyZSBncmFuYXJ5IGhhcyBhIHJlYWxpc3RpYyBkcm91Z2h0IHJlc2VydmUgdGhhdCBtYWtlcyAyLi4zIHJhdGlvbnMgc29sdmFibGVcbiAgICBjb25zdCBtaW5OZWVkZWRGb3JUd28gPSBjZmcuaG91c2Vob2xkcyAqIGNmZy5kYXlzUmVtYWluaW5nICogY2ZnLm1pblNhZmVSYXRpb247XG4gICAgY29uc3QgY2FwRm9yVGhyZWUgPSBjZmcuaG91c2Vob2xkcyAqIGNmZy5kYXlzUmVtYWluaW5nICogY2ZnLm1heFNhZmVSYXRpb24gKyAxODtcbiAgICBjb25zdCBiYXJsZXlBdmFpbGFibGUgPSBNYXRoLm1heChtaW5OZWVkZWRGb3JUd28gKyAxNiwgTWF0aC5taW4odGhpcy5zdGF0ZS5yZXNlcnZlcy5iYXJsZXksIGNhcEZvclRocmVlKSk7XG4gICAgdGhpcy5zdGF0ZS5yZXNlcnZlcy5iYXJsZXkgPSBiYXJsZXlBdmFpbGFibGU7XG5cbiAgICBjb25zdCByYXRpb25pbmc6IFJhdGlvbmluZ1N0YXRlID0ge1xuICAgICAgaG91c2Vob2xkczogY2ZnLmhvdXNlaG9sZHMsXG4gICAgICBkYXlzUmVtYWluaW5nOiBjZmcuZGF5c1JlbWFpbmluZyxcbiAgICAgIGJhcmxleUF2YWlsYWJsZSxcbiAgICAgIHJhdGlvblBlckhvdXNlaG9sZDogNCwgLy8gU3RhcnRzIHRvbyBoaWdoIHNvIHBsYXllciBhY3RpdmVseSBiYWxhbmNlcyBpdCFcbiAgICAgIG1pblNhZmVSYXRpb246IGNmZy5taW5TYWZlUmF0aW9uLFxuICAgICAgbWF4U2FmZVJhdGlvbjogY2ZnLm1heFNhZmVSYXRpb24sXG4gICAgICBuYXJyYXRpdmU6IGNmZy5uYXJyYXRpdmUsXG4gICAgICBkZWNyZWVDYXJ2ZWQ6IGZhbHNlLFxuICAgIH07XG4gICAgdGhpcy5zdGF0ZS5yYXRpb25pbmcgPSByYXRpb25pbmc7XG4gICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdyYXRpb25pbmcnO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICB0aGlzLnN5bmNBbmRFbWl0KCk7XG4gIH1cblxuICBwcml2YXRlIGxvYWRDYXJhdmFuKGNhcmF2YW5JZHg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNlYXNvbiA9IFNFQVNPTlNbdGhpcy5zdGF0ZS5zZWFzb25JbmRleF07XG4gICAgY29uc3QgbWFuaWZlc3QgPSBzZWFzb24uY2FyYXZhbnNbY2FyYXZhbklkeF07XG4gICAgLy8gSGlnaCByZXB1dGF0aW9uIGdyYW50cyBtZXJjaGFudHMgcHVuY3R1YWxpdHkgYm9udXMgdGltZVxuICAgIGNvbnN0IHJlcEJvbnVzU2VjID0gdGhpcy5zdGF0ZS5yZXB1dGF0aW9uID49IDgwID8gOCA6IHRoaXMuc3RhdGUucmVwdXRhdGlvbiA+PSA2MCA/IDQgOiAwO1xuICAgIGNvbnN0IHRvdGFsVGltZSA9IG1hbmlmZXN0LmJhc2VUaW1lU2VjICsgcmVwQm9udXNTZWM7XG5cbiAgICB0aGlzLnN0YXRlLmNhcmF2YW5JbmRleCA9IGNhcmF2YW5JZHg7XG4gICAgdGhpcy5zdGF0ZS5jdXJyZW50TWFuaWZlc3QgPSBtYW5pZmVzdDtcbiAgICB0aGlzLnN0YXRlLmNhcmF2YW5UaW1lVG90YWwgPSB0b3RhbFRpbWU7XG4gICAgdGhpcy5zdGF0ZS5jYXJhdmFuVGltZVJlbWFpbmluZyA9IHRvdGFsVGltZTtcbiAgICB0aGlzLnN0YXRlLnJvd3MgPSBtYWtlRW1wdHlSb3dzKCk7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVSb3dJbmRleCA9IDA7XG4gICAgdGhpcy5zdGF0ZS5kZWNyZWVTdGFtcGVkID0gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdsZWRnZXInO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgIHRoaXMuZW1pdCgndGFibGV0U3dhcCcpO1xuICAgIHRoaXMuc3luY0FuZEVtaXQoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlQ2FyYXZhblRpbWVvdXQoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5zdGF0cy5tYW5pZmVzdHNUb3RhbCArPSAxO1xuICAgIHRoaXMuc3RhdGUucmVwdXRhdGlvbiA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUucmVwdXRhdGlvbiAtIDIwKTtcbiAgICB0aGlzLnN0YXRlLnJlc2VydmVzLmJhcmxleSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUucmVzZXJ2ZXMuYmFybGV5IC0gMTIpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2J1enonKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyBtZXNzYWdlOiAnQ2FyYXZhbiBkZXBhcnRlZCBiZWZvcmUgdGhlIHRhYmxldCB3YXMgc2VhbGVkISBSZXB1dGF0aW9uIC0yMCcsIHRvbmU6ICdiYWQnIH0pO1xuXG4gICAgaWYgKHRoaXMuY2hlY2tEZWZlYXQoKSkgcmV0dXJuO1xuICAgIHRoaXMuYWR2YW5jZUFmdGVyQ2FyYXZhbigpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuQXJiaXRyYXRpb24oY2FyYXZhbk5hbWU6IHN0cmluZywgbWVyY2hhbnROYW1lOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0ZW1wbGF0ZSA9IEFSQklUUkFUSU9OX0NBU0VTW3RoaXMuYXJiaXRyYXRpb25Qb29sSW5kZXggJSBBUkJJVFJBVElPTl9DQVNFUy5sZW5ndGhdO1xuICAgIHRoaXMuYXJiaXRyYXRpb25Qb29sSW5kZXggKz0gMTtcbiAgICBjb25zdCBhcmI6IEFyYml0cmF0aW9uQ2FzZSA9IHtcbiAgICAgIC4uLnRlbXBsYXRlLFxuICAgICAgY2FyYXZhbk5hbWU6IGNhcmF2YW5OYW1lIHx8IHRlbXBsYXRlLmNhcmF2YW5OYW1lLFxuICAgICAgbWVyY2hhbnROYW1lOiBtZXJjaGFudE5hbWUgfHwgdGVtcGxhdGUubWVyY2hhbnROYW1lLFxuICAgICAgd2FyZWhvdXNlVG9rZW5zOiB7IC4uLnRlbXBsYXRlLndhcmVob3VzZVRva2VucyB9LFxuICAgICAgbWVyY2hhbnRDbGFpbTogeyAuLi50ZW1wbGF0ZS5tZXJjaGFudENsYWltIH0sXG4gICAgICB0aW1lUmVtYWluaW5nU2VjOiB0ZW1wbGF0ZS50aW1lTGltaXRTZWMsXG4gICAgfTtcbiAgICB0aGlzLnN0YXRlLmFyYml0cmF0aW9uID0gYXJiO1xuICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnYXJiaXRyYXRpb24nO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICB0aGlzLnN5bmNBbmRFbWl0KCk7XG4gIH1cblxuICBwcml2YXRlIHJlc29sdmVBcmJpdHJhdGlvblRpbWVvdXQoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5zdGF0cy5kaXNwdXRlc1RvdGFsICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5yZXB1dGF0aW9uID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5yZXB1dGF0aW9uIC0gMTYpO1xuICAgIHRoaXMuc3RhdGUuYXJiaXRyYXRpb24gPSBudWxsO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2J1enonKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgeyBtZXNzYWdlOiAnQXJiaXRyYXRpb24gdGltZXIgZXhwaXJlZCEgTWVyY2hhbnQgd2Fsa2VkIG91dC4gUmVwIC0xNicsIHRvbmU6ICdiYWQnIH0pO1xuICAgIGlmICh0aGlzLmNoZWNrRGVmZWF0KCkpIHJldHVybjtcbiAgICB0aGlzLmFkdmFuY2VBZnRlckNhcmF2YW4oKTtcbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZUFmdGVyQ2FyYXZhbigpOiB2b2lkIHtcbiAgICBjb25zdCBzZWFzb24gPSBTRUFTT05TW3RoaXMuc3RhdGUuc2Vhc29uSW5kZXhdO1xuICAgIGNvbnN0IG5leHRDYXJhdmFuID0gdGhpcy5zdGF0ZS5jYXJhdmFuSW5kZXggKyAxO1xuICAgIGlmIChuZXh0Q2FyYXZhbiA8IHNlYXNvbi5jYXJhdmFucy5sZW5ndGgpIHtcbiAgICAgIHRoaXMubG9hZENhcmF2YW4obmV4dENhcmF2YW4pO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBFbmQgb2Ygc2Vhc29uIVxuICAgICAgaWYgKHRoaXMuc3RhdGUuc2Vhc29uSW5kZXggPT09IFNFQVNPTlMubGVuZ3RoIC0gMSkge1xuICAgICAgICAvLyBGaW5hbCBzZWFzb24gY29tcGxldGUhXG4gICAgICAgIHRoaXMuc3RhdGUudGVtcGxlUHJvZ3Jlc3MgPSBNYXRoLm1heCh0aGlzLnN0YXRlLnRlbXBsZVByb2dyZXNzLCAxMDApO1xuICAgICAgICB0aGlzLnRyaWdnZXJFbmRHYW1lKHRydWUsICdVcnVrXHUyMDE5cyBHcmVhdCBaaWdndXJhdCBzdGFuZHMgY29tcGxldGUsIGZ1bmRlZCBieSB5b3VyIG1hc3RlciBjdW5laWZvcm0gbGVkZ2VycyEnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnc2Vhc29uX2VuZCc7XG4gICAgICAgIHRoaXMuc3RhdGUuY3VycmVudE1hbmlmZXN0ID0gbnVsbDtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3VjY2VzcycpO1xuICAgICAgICB0aGlzLnN5bmNBbmRFbWl0KCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0RlZmVhdCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5yZXB1dGF0aW9uIDw9IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckVuZEdhbWUoZmFsc2UsICdNZXJjaGFudCB0cnVzdCBjb2xsYXBzZWQgYWZ0ZXIgcmVwZWF0ZWQgdGF4IHNob3J0ZmFsbHMsIHN0YWxsaW5nIHRlbXBsZSBjb25zdHJ1Y3Rpb24uJyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUucmVzZXJ2ZXMuYmFybGV5IDw9IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckVuZEdhbWUoZmFsc2UsICdUaGUgdGVtcGxlIGJhcmxleSBncmFuYXJ5IHJhbiBkcnkgYmVmb3JlIGhhcnZlc3QgY291bGQgYXJyaXZlLicpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckVuZEdhbWUodmljdG9yeTogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5zdGF0ZS52aWN0b3J5ID0gdmljdG9yeTtcbiAgICB0aGlzLnN0YXRlLmVuZFJlYXNvbiA9IHJlYXNvbjtcbiAgICB0aGlzLnN0YXRlLmN1cnJlbnRNYW5pZmVzdCA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5hcmJpdHJhdGlvbiA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5yYXRpb25pbmcgPSBudWxsO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgdmljdG9yeSA/ICdkZWNyZWUnIDogJ2J1enonKTtcbiAgICB0aGlzLnN5bmNBbmRFbWl0KCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNBbmRFbWl0KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUubGl2ZXMgPSB0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyAmJiAhdGhpcy5zdGF0ZS52aWN0b3J5XG4gICAgICA/IDBcbiAgICAgIDogTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHRoaXMuc3RhdGUucmVwdXRhdGlvbiAvIDIwKSk7XG4gICAgdGhpcy5zdGF0ZS5wbGF5ZXIgPSB7XG4gICAgICBzZWFzb246IHRoaXMuc3RhdGUuc2Vhc29uTnVtYmVyLFxuICAgICAgZXJhOiB0aGlzLnN0YXRlLmVyYSxcbiAgICAgIHJlcHV0YXRpb246IHRoaXMuc3RhdGUucmVwdXRhdGlvbixcbiAgICAgIHRlbXBsZVByb2dyZXNzOiB0aGlzLnN0YXRlLnRlbXBsZVByb2dyZXNzLFxuICAgICAgcmVzZXJ2ZXM6IHsgLi4udGhpcy5zdGF0ZS5yZXNlcnZlcyB9LFxuICAgIH07XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGRyYXdDYXJ2ZWRDb21tb2RpdHksIGRyYXdDYXJ2ZWRXZWRnZSB9IGZyb20gJy4vZ2x5cGhzJztcbmltcG9ydCB0eXBlIHsgR2FtZVN0YXRlU25hcHNob3QsIExlZGdlclJvdywgV3JpdGluZ0VyYSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFRhYmxldFNjZW5lQ2FsbGJhY2tzIHtcbiAgb25TZWxlY3RSb3c6IChyb3dJbmRleDogbnVtYmVyKSA9PiB2b2lkO1xuICBvblJlYWR5OiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgRHVzdE1vdGUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgcjogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQ2xheUNydW1iIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBzaXplOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBUYWJsZXRTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgYmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgdGFibGV0ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHRhYmxldFNoYWRvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBpbXByZXNzaW9uc0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByb3dIaWdobGlnaHRzR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHN0eWx1cyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBzZWFsITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGRlY3JlZUJhZGdlR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHJvd1RleHRzOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dFtdID0gW107XG4gIHByaXZhdGUgcm93Wm9uZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5ab25lW10gPSBbXTtcblxuICBwcml2YXRlIGR1c3RNb3RlczogRHVzdE1vdGVbXSA9IFtdO1xuICBwcml2YXRlIGNydW1iczogQ2xheUNydW1iW10gPSBbXTtcblxuICBwcml2YXRlIGxhdGVzdFN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGNhbGxiYWNrczogVGFibGV0U2NlbmVDYWxsYmFja3M7XG5cbiAgLy8gQ29tcHV0ZWQgdGFibGV0IHJlY3RhbmdsZSBpbiBzY3JlZW4gcGl4ZWxzXG4gIHByaXZhdGUgdGFibGV0Q3ggPSA2NDA7XG4gIHByaXZhdGUgdGFibGV0Q3kgPSAzNjA7XG4gIHByaXZhdGUgdGFibGV0RGlzcFcgPSA1MDA7XG4gIHByaXZhdGUgdGFibGV0RGlzcEggPSAzNjA7XG4gIHByaXZhdGUgc3R5bHVzUmVzdFggPSA5NTA7XG4gIHByaXZhdGUgc3R5bHVzUmVzdFkgPSA0ODA7XG4gIHByaXZhdGUgc2VhbFJlc3RYID0gMTAyMDtcbiAgcHJpdmF0ZSBzZWFsUmVzdFkgPSAyMzA7XG5cbiAgcHJpdmF0ZSBib3VuZFJlc2l6ZSE6IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBpc1JlYWR5ID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBUYWJsZXRTY2VuZUNhbGxiYWNrcykge1xuICAgIHN1cGVyKHsga2V5OiAnVGFibGV0U2NlbmUnIH0pO1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Rlc2tfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL3NjcmliZV9kZXNrX2JnLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2xheV90YWJsZXQnLCAnYXNzZXRzL3Nwcml0ZXMvY2xheV90YWJsZXQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyZWVkX3N0eWx1cycsICdhc3NldHMvc3ByaXRlcy9yZWVkX3N0eWx1cy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2N5bGluZGVyX3NlYWwnLCAnYXNzZXRzL3Nwcml0ZXMvY3lsaW5kZXJfc2VhbC5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmlzUmVhZHkgPSBmYWxzZTtcbiAgICB0aGlzLmNydW1icyA9IFtdO1xuICAgIHRoaXMucm93VGV4dHMgPSBbXTtcbiAgICB0aGlzLnJvd1pvbmVzID0gW107XG5cbiAgICAvLyAxLiBCYWNrZ3JvdW5kIGRlc2tcbiAgICB0aGlzLmJnID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2Rlc2tfYmcnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gU29mdCBkcm9wIHNoYWRvdyBiZW5lYXRoIGNsYXkgdGFibGV0XG4gICAgdGhpcy50YWJsZXRTaGFkb3cgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuXG4gICAgLy8gMy4gRGFtcCB0ZXJyYWNvdHRhIGNsYXkgdGFibGV0XG4gICAgdGhpcy50YWJsZXQgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY2xheV90YWJsZXQnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDMpO1xuXG4gICAgLy8gNC4gUm93IHNlbGVjdGlvbiBoaWdobGlnaHQgJiBjYXJ2ZWQgaW1wcmVzc2lvbnMgbGF5ZXJzXG4gICAgdGhpcy5yb3dIaWdobGlnaHRzR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcbiAgICB0aGlzLmltcHJlc3Npb25zR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcbiAgICB0aGlzLmRlY3JlZUJhZGdlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg2KTtcblxuICAgIC8vIDUuIFN1YnRsZSByb3cgbGFiZWxzICYgaW50ZXJhY3RpdmUgaGl0IHpvbmVzICgzIGxlZGdlciByb3dzKVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIlNwZWN0cmFsXCIsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzNmMjAwZScsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMSwgMC41KVxuICAgICAgICAuc2V0RGVwdGgoNilcbiAgICAgICAgLnNldEFscGhhKDAuNzIpO1xuICAgICAgdGhpcy5yb3dUZXh0cy5wdXNoKHR4dCk7XG5cbiAgICAgIGNvbnN0IHpvbmUgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAwLCAxMDAsIDUwKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pXG4gICAgICAgIC5zZXREZXB0aCg3KTtcbiAgICAgIGNvbnN0IHJvd0lkeCA9IGk7XG4gICAgICB6b25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWxlY3RSb3cocm93SWR4KTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5yb3dab25lcy5wdXNoKHpvbmUpO1xuICAgIH1cblxuICAgIC8vIDYuIFBhcnRpY2xlcyAvIGR1c3QgbW90ZXMgbGF5ZXJcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg4KTtcblxuICAgIC8vIDcuIFJlZWQgc3R5bHVzICYgcm95YWwgbGFwaXMtbGF6dWxpIHN0YW1wIHNlYWxcbiAgICAvLyBSZWVkIHN0eWx1cyB0aXAgaXMgYXQgYm90dG9tLWxlZnQgKH4wLjA4LCAwLjkwIG9mIDI1NngyNTYpXG4gICAgdGhpcy5zdHlsdXMgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdyZWVkX3N0eWx1cycpXG4gICAgICAuc2V0T3JpZ2luKDAuMDgsIDAuOSlcbiAgICAgIC5zZXREZXB0aCgxMCk7XG5cbiAgICB0aGlzLnNlYWwgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdjeWxpbmRlcl9zZWFsJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoOSlcbiAgICAgIC5zZXRBbHBoYSgwLjk1KTtcblxuICAgIC8vIEluaXRpYWxpemUgYW1iaWVudCBzdW5iZWFtIGR1c3QgbW90ZXNcbiAgICB0aGlzLmR1c3RNb3RlcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjQ7IGkrKykge1xuICAgICAgdGhpcy5kdXN0TW90ZXMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiB0aGlzLnNjYWxlLndpZHRoLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogdGhpcy5zY2FsZS5oZWlnaHQsXG4gICAgICAgIHI6IDEuMiArIE1hdGgucmFuZG9tKCkgKiAyLjIsXG4gICAgICAgIHZ4OiA0ICsgTWF0aC5yYW5kb20oKSAqIDgsXG4gICAgICAgIHZ5OiAtMiArIE1hdGgucmFuZG9tKCkgKiA0LFxuICAgICAgICBhbHBoYTogMC4xNCArIE1hdGgucmFuZG9tKCkgKiAwLjI0LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gTGF5b3V0IGltbWVkaWF0ZWx5IGFuZCBzdWJzY3JpYmUgdG8gcmVzaXplIGNsZWFubHlcbiAgICB0aGlzLmxheW91dFNjZW5lKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLmJvdW5kUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgICAgdGhpcy5yZWRyYXdJbXByZXNzaW9ucygpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5ib3VuZFJlc2l6ZSk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplKTtcbiAgICAgIHRoaXMuaXNSZWFkeSA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pc1JlYWR5ID0gdHJ1ZTtcbiAgICBpZiAodGhpcy5sYXRlc3RTdGF0ZSkge1xuICAgICAgdGhpcy5yZWRyYXdJbXByZXNzaW9ucygpO1xuICAgIH1cbiAgICB0aGlzLmNhbGxiYWNrcy5vblJlYWR5KCk7XG4gIH1cblxuICBwdWJsaWMgc3luY1N0YXRlKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IHByZXZTY3JlZW4gPSB0aGlzLmxhdGVzdFN0YXRlPy5zY3JlZW47XG4gICAgdGhpcy5sYXRlc3RTdGF0ZSA9IHN0YXRlO1xuICAgIGlmICghdGhpcy5pc1JlYWR5KSByZXR1cm47XG4gICAgaWYgKHByZXZTY3JlZW4gIT09IHN0YXRlLnNjcmVlbikge1xuICAgICAgdGhpcy5sYXlvdXRTY2VuZSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgfVxuICAgIHRoaXMucmVkcmF3SW1wcmVzc2lvbnMoKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U3R5bHVzUHJlc3Mocm93SW5kZXg6IG51bWJlciwgd2VkZ2VQcm9ncmVzcyA9IDAuNDUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaXNSZWFkeSkgcmV0dXJuO1xuICAgIGNvbnN0IHJvd1kgPSB0aGlzLmdldFJvd0NlbnRlclkocm93SW5kZXgpO1xuICAgIGNvbnN0IHRhcmdldFggPSB0aGlzLnRhYmxldEN4IC0gdGhpcy50YWJsZXREaXNwVyAqIDAuMjggKyB3ZWRnZVByb2dyZXNzICogdGhpcy50YWJsZXREaXNwVyAqIDAuNTg7XG4gICAgY29uc3QgdGFyZ2V0WSA9IHJvd1k7XG5cbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5zdHlsdXMpO1xuICAgIHRoaXMuc3R5bHVzLnNldFBvc2l0aW9uKHRhcmdldFggKyAzNCwgdGFyZ2V0WSAtIDQ0KS5zZXRBbmdsZSgtMTApLnNldFNjYWxlKHRoaXMuZ2V0U3R5bHVzU2NhbGUoKSAqIDEuMDYpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuc3R5bHVzLFxuICAgICAgeDogdGFyZ2V0WCxcbiAgICAgIHk6IHRhcmdldFksXG4gICAgICBhbmdsZTogMCxcbiAgICAgIHNjYWxlOiB0aGlzLmdldFN0eWx1c1NjYWxlKCkgKiAwLjk2LFxuICAgICAgZHVyYXRpb246IDc1LFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbicsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMuc3Bhd25DbGF5Q3J1bWJzKHRhcmdldFgsIHRhcmdldFksIDgpO1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSg1NSwgMC4wMDIyKTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiB0aGlzLnN0eWx1cyxcbiAgICAgICAgICB4OiB0aGlzLnN0eWx1c1Jlc3RYLFxuICAgICAgICAgIHk6IHRoaXMuc3R5bHVzUmVzdFksXG4gICAgICAgICAgYW5nbGU6IDgsXG4gICAgICAgICAgc2NhbGU6IHRoaXMuZ2V0U3R5bHVzU2NhbGUoKSxcbiAgICAgICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgICAgIGRlbGF5OiA1NSxcbiAgICAgICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2VhbFN0YW1wKGlzRGVjcmVlOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmlzUmVhZHkpIHJldHVybjtcbiAgICBjb25zdCB0YXJnZXRYID0gaXNEZWNyZWVcbiAgICAgID8gdGhpcy50YWJsZXRDeCArIHRoaXMudGFibGV0RGlzcFcgKiAwLjM0XG4gICAgICA6IHRoaXMudGFibGV0Q3g7XG4gICAgY29uc3QgdGFyZ2V0WSA9IGlzRGVjcmVlXG4gICAgICA/IHRoaXMudGFibGV0Q3kgLSB0aGlzLnRhYmxldERpc3BIICogMC4zMlxuICAgICAgOiB0aGlzLnRhYmxldEN5O1xuXG4gICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHRoaXMuc2VhbCk7XG4gICAgY29uc3QgYmFzZVNjYWxlID0gdGhpcy5nZXRTZWFsU2NhbGUoKTtcbiAgICB0aGlzLnNlYWwuc2V0UG9zaXRpb24odGFyZ2V0WCwgdGFyZ2V0WSAtIDU4KS5zZXRTY2FsZShiYXNlU2NhbGUgKiAxLjI0KS5zZXRBbHBoYSgxKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnNlYWwsXG4gICAgICB5OiB0YXJnZXRZLFxuICAgICAgc2NhbGU6IGJhc2VTY2FsZSAqIDAuOTIsXG4gICAgICBkdXJhdGlvbjogMTEwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZUluJyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zcGF3bkNsYXlDcnVtYnModGFyZ2V0WCwgdGFyZ2V0WSwgMTYsIGlzRGVjcmVlID8gMHgyYTVmYTggOiAweDhhNDcyMik7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDEyMCwgMC4wMDUpO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHRoaXMuc2VhbCxcbiAgICAgICAgICB4OiB0aGlzLnNlYWxSZXN0WCxcbiAgICAgICAgICB5OiB0aGlzLnNlYWxSZXN0WSxcbiAgICAgICAgICBzY2FsZTogYmFzZVNjYWxlLFxuICAgICAgICAgIGR1cmF0aW9uOiAzMjAsXG4gICAgICAgICAgZGVsYXk6IDE0MCxcbiAgICAgICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VGFibGV0U3dhcCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaXNSZWFkeSkgcmV0dXJuO1xuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLnRhYmxldCk7XG4gICAgY29uc3QgdGFyZ2V0WSA9IHRoaXMudGFibGV0Q3k7XG4gICAgdGhpcy50YWJsZXQuc2V0WSh0YXJnZXRZICsgMzApLnNldEFscGhhKDAuNjUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnRhYmxldCxcbiAgICAgIHk6IHRhcmdldFksXG4gICAgICBhbHBoYTogMSxcbiAgICAgIGR1cmF0aW9uOiAyNjAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgfSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5pc1JlYWR5KSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMDUpO1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIHRoaXMuZnhHZnguY2xlYXIoKTtcblxuICAgIC8vIEdlbnRsZSBzdW5saXQgZHVzdCBtb3RlcyBkcmlmdGluZyBhY3Jvc3MgdGhlIHRlbXBsZSBkZXNrXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdE1vdGVzKSB7XG4gICAgICBtLnggKz0gbS52eCAqIGR0O1xuICAgICAgbS55ICs9IG0udnkgKiBkdDtcbiAgICAgIGlmIChtLnggPiB3ICsgMTApIG0ueCA9IC0xMDtcbiAgICAgIGlmIChtLnkgPCAtMTApIG0ueSA9IGggKyAxMDtcbiAgICAgIGlmIChtLnkgPiBoICsgMTApIG0ueSA9IC0xMDtcbiAgICAgIHRoaXMuZnhHZnguZmlsbFN0eWxlKDB4ZmZlOWI4LCBtLmFscGhhKTtcbiAgICAgIHRoaXMuZnhHZnguZmlsbENpcmNsZShtLngsIG0ueSwgbS5yKTtcbiAgICB9XG5cbiAgICAvLyBUZXJyYWNvdHRhIGNsYXkgY3J1bWIgcGFydGljbGVzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuY3J1bWJzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5jcnVtYnNbaV07XG4gICAgICBjLmxpZmUgLT0gZHQ7XG4gICAgICBpZiAoYy5saWZlIDw9IDApIHtcbiAgICAgICAgdGhpcy5jcnVtYnMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGMueCArPSBjLnZ4ICogZHQ7XG4gICAgICBjLnkgKz0gYy52eSAqIGR0O1xuICAgICAgYy52eSArPSAyNjAgKiBkdDtcbiAgICAgIGNvbnN0IGEgPSBNYXRoLm1heCgwLCBjLmxpZmUgLyBjLm1heExpZmUpO1xuICAgICAgdGhpcy5meEdmeC5maWxsU3R5bGUoYy5jb2xvciwgYSAqIDAuOSk7XG4gICAgICB0aGlzLmZ4R2Z4LmZpbGxDaXJjbGUoYy54LCBjLnksIGMuc2l6ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnZXRTdHlsdXNTY2FsZSgpOiBudW1iZXIge1xuICAgIHJldHVybiBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnRhYmxldERpc3BXIC8gNTYwLCAwLjQ4LCAwLjkyKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0U2VhbFNjYWxlKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIFBoYXNlci5NYXRoLkNsYW1wKHRoaXMudGFibGV0RGlzcFcgLyA3NjAsIDAuMzYsIDAuNjYpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRSb3dDZW50ZXJZKHJvd0luZGV4OiBudW1iZXIpOiBudW1iZXIge1xuICAgIC8vIFRocmVlIHJ1bGVkIGxlZGdlciBiYW5kcyBpbnNpZGUgdGhlIGRhbXAgY2xheSB0YWJsZXQgYm9keVxuICAgIGNvbnN0IHRvcEJhbmQgPSB0aGlzLnRhYmxldEN5IC0gdGhpcy50YWJsZXREaXNwSCAqIDAuMjU7XG4gICAgY29uc3QgYmFuZFN0ZXAgPSB0aGlzLnRhYmxldERpc3BIICogMC4yNTU7XG4gICAgcmV0dXJuIHRvcEJhbmQgKyByb3dJbmRleCAqIGJhbmRTdGVwO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkNsYXlDcnVtYnMoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvdW50OiBudW1iZXIsIGNvbG9yID0gMHg2YjMyMTQpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3Qgc3BlZWQgPSAzNSArIE1hdGgucmFuZG9tKCkgKiA5NTtcbiAgICAgIHRoaXMuY3J1bWJzLnB1c2goe1xuICAgICAgICB4LFxuICAgICAgICB5LFxuICAgICAgICB2eDogTWF0aC5jb3MoYW5nbGUpICogc3BlZWQsXG4gICAgICAgIHZ5OiBNYXRoLnNpbihhbmdsZSkgKiBzcGVlZCAtIDQwLFxuICAgICAgICBsaWZlOiAwLjI1ICsgTWF0aC5yYW5kb20oKSAqIDAuMjIsXG4gICAgICAgIG1heExpZmU6IDAuNDUsXG4gICAgICAgIHNpemU6IDEuOCArIE1hdGgucmFuZG9tKCkgKiAyLjUsXG4gICAgICAgIGNvbG9yLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIENvdmVyLXNjYWxlIGRlc2sgYmFja2dyb3VuZFxuICAgIGNvbnN0IGJnU2NhbGUgPSBNYXRoLm1heCh3aWR0aCAvIDIwNDgsIGhlaWdodCAvIDEwMjQpO1xuICAgIHRoaXMuYmcuc2V0UG9zaXRpb24od2lkdGggKiAwLjUsIGhlaWdodCAqIDAuNSkuc2V0U2NhbGUoYmdTY2FsZSk7XG5cbiAgICBjb25zdCBpc1RpdGxlID0gIXRoaXMubGF0ZXN0U3RhdGUgfHwgdGhpcy5sYXRlc3RTdGF0ZS5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNDb21wYWN0ID0gaGVpZ2h0IDwgNDgwIHx8IHdpZHRoIDwgOTAwO1xuXG4gICAgLy8gUmVzZXJ2ZSBzcGFjZSBmb3IgVG9wIEhVRCwgQm90dG9tIFRvb2xiYXIsIGFuZCBMZWZ0IE1hbmlmZXN0IHBhbmVsIGR1cmluZyBnYW1lcGxheVxuICAgIGNvbnN0IHRvcFNhZmUgPSBpc0NvbXBhY3QgPyA1MCA6IDYyO1xuICAgIGNvbnN0IGJvdHRvbVNhZmUgPSBpc0NvbXBhY3QgPyA2OCA6IDg4O1xuICAgIGNvbnN0IGxlZnRNYW5pZmVzdFcgPSBpc1RpdGxlID8gMCA6IE1hdGgubWluKDM1MCwgTWF0aC5tYXgoMjQ1LCB3aWR0aCAqIDAuMzQpKTtcbiAgICBjb25zdCByaWdodE1hcmdpbiA9IGlzQ29tcGFjdCA/IDE4IDogMzQ7XG5cbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgyNDAsIHdpZHRoIC0gbGVmdE1hbmlmZXN0VyAtIHJpZ2h0TWFyZ2luICogMik7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMTgwLCBoZWlnaHQgLSB0b3BTYWZlIC0gYm90dG9tU2FmZSk7XG5cbiAgICAvLyBDbGF5IHRhYmxldCBzcHJpdGUgaXMgNTEyeDUxMiB3aXRoIG9wYXF1ZSBib2R5IDUwNHgzNjQgKH4xLjM4IGFzcGVjdClcbiAgICBjb25zdCBtYXhXID0gYXZhaWxXICogKGlzVGl0bGUgPyAwLjYyIDogMC44OCk7XG4gICAgY29uc3QgbWF4SCA9IGF2YWlsSCAqIChpc1RpdGxlID8gMC43MiA6IDAuOTIpO1xuICAgIGNvbnN0IHNjYWxlRnJvbVcgPSBtYXhXIC8gNTA0O1xuICAgIGNvbnN0IHNjYWxlRnJvbUggPSBtYXhIIC8gMzY0O1xuICAgIGNvbnN0IHRhYmxldFNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4oc2NhbGVGcm9tVywgc2NhbGVGcm9tSCksIDAuNDIsIDEuMzIpO1xuXG4gICAgdGhpcy50YWJsZXRDeCA9IGlzVGl0bGVcbiAgICAgID8gd2lkdGggKiAwLjVcbiAgICAgIDogbGVmdE1hbmlmZXN0VyArIHJpZ2h0TWFyZ2luICsgYXZhaWxXICogMC41O1xuICAgIHRoaXMudGFibGV0Q3kgPSB0b3BTYWZlICsgYXZhaWxIICogMC41O1xuICAgIHRoaXMudGFibGV0RGlzcFcgPSA1MDQgKiB0YWJsZXRTY2FsZTtcbiAgICB0aGlzLnRhYmxldERpc3BIID0gMzY0ICogdGFibGV0U2NhbGU7XG5cbiAgICB0aGlzLnRhYmxldC5zZXRQb3NpdGlvbih0aGlzLnRhYmxldEN4LCB0aGlzLnRhYmxldEN5KS5zZXRTY2FsZSh0YWJsZXRTY2FsZSk7XG5cbiAgICAvLyBEcmF3IHNvZnQgZ3JvdW5kZWQgc2hhZG93IHVuZGVyIHRhYmxldFxuICAgIHRoaXMudGFibGV0U2hhZG93LmNsZWFyKCk7XG4gICAgdGhpcy50YWJsZXRTaGFkb3cuZmlsbFN0eWxlKDB4MWYwZTA2LCAwLjM0KTtcbiAgICB0aGlzLnRhYmxldFNoYWRvdy5maWxsUm91bmRlZFJlY3QoXG4gICAgICB0aGlzLnRhYmxldEN4IC0gdGhpcy50YWJsZXREaXNwVyAqIDAuNDkgKyA4LFxuICAgICAgdGhpcy50YWJsZXRDeSAtIHRoaXMudGFibGV0RGlzcEggKiAwLjQ4ICsgMTIsXG4gICAgICB0aGlzLnRhYmxldERpc3BXICogMC45OCxcbiAgICAgIHRoaXMudGFibGV0RGlzcEggKiAwLjk2LFxuICAgICAgMjQgKiB0YWJsZXRTY2FsZVxuICAgICk7XG5cbiAgICAvLyBSZXN0aW5nIHBvc2l0aW9ucyBmb3IgcmVlZCBzdHlsdXMgYW5kIHJveWFsIHN0YW1wIHNlYWwgb24gZGVzayBtYXJnaW4gb3V0c2lkZSB0YWJsZXQgYmV2ZWxcbiAgICB0aGlzLnN0eWx1c1Jlc3RYID0gTWF0aC5taW4od2lkdGggLSAzNiwgdGhpcy50YWJsZXRDeCArIHRoaXMudGFibGV0RGlzcFcgKiAwLjU1KTtcbiAgICB0aGlzLnN0eWx1c1Jlc3RZID0gTWF0aC5taW4oaGVpZ2h0IC0gYm90dG9tU2FmZSAtIDE0LCB0aGlzLnRhYmxldEN5ICsgdGhpcy50YWJsZXREaXNwSCAqIDAuNDIpO1xuICAgIHRoaXMuc3R5bHVzLnNldFBvc2l0aW9uKHRoaXMuc3R5bHVzUmVzdFgsIHRoaXMuc3R5bHVzUmVzdFkpLnNldFNjYWxlKHRoaXMuZ2V0U3R5bHVzU2NhbGUoKSkuc2V0QW5nbGUoOCk7XG5cbiAgICB0aGlzLnNlYWxSZXN0WCA9IE1hdGgubWluKHdpZHRoIC0gNDgsIHRoaXMudGFibGV0Q3ggKyB0aGlzLnRhYmxldERpc3BXICogMC41OCk7XG4gICAgdGhpcy5zZWFsUmVzdFkgPSBNYXRoLm1heCh0b3BTYWZlICsgNDgsIHRoaXMudGFibGV0Q3kgLSB0aGlzLnRhYmxldERpc3BIICogMC4xNCk7XG4gICAgdGhpcy5zZWFsLnNldFBvc2l0aW9uKHRoaXMuc2VhbFJlc3RYLCB0aGlzLnNlYWxSZXN0WSkuc2V0U2NhbGUodGhpcy5nZXRTZWFsU2NhbGUoKSk7XG5cbiAgICAvLyBQb3NpdGlvbiByb3cgaGl0IHpvbmVzIGFuZCBzdWJ0bGUgc3VtIGxhYmVsc1xuICAgIGNvbnN0IHJvd0ggPSB0aGlzLnRhYmxldERpc3BIICogMC4yNDtcbiAgICBjb25zdCByb3dXID0gdGhpcy50YWJsZXREaXNwVyAqIDAuODQ7XG4gICAgY29uc3QgZm9udFNpemUgPSBNYXRoLm1heCgxMiwgTWF0aC5yb3VuZCgxNiAqIHRhYmxldFNjYWxlKSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIGNvbnN0IGN5ID0gdGhpcy5nZXRSb3dDZW50ZXJZKGkpO1xuICAgICAgdGhpcy5yb3dab25lc1tpXS5zZXRQb3NpdGlvbih0aGlzLnRhYmxldEN4LCBjeSkuc2V0U2l6ZShyb3dXLCByb3dIKTtcbiAgICAgIHRoaXMucm93VGV4dHNbaV1cbiAgICAgICAgLnNldFBvc2l0aW9uKHRoaXMudGFibGV0Q3ggKyB0aGlzLnRhYmxldERpc3BXICogMC40MSwgY3kpXG4gICAgICAgIC5zZXRGb250U2l6ZShmb250U2l6ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdJbXByZXNzaW9ucygpOiB2b2lkIHtcbiAgICB0aGlzLnJvd0hpZ2hsaWdodHNHZnguY2xlYXIoKTtcbiAgICB0aGlzLmltcHJlc3Npb25zR2Z4LmNsZWFyKCk7XG4gICAgdGhpcy5kZWNyZWVCYWRnZUdmeC5jbGVhcigpO1xuXG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLmxhdGVzdFN0YXRlO1xuICAgIGlmICghc3RhdGUgfHwgc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICBmb3IgKGNvbnN0IHR4dCBvZiB0aGlzLnJvd1RleHRzKSB0eHQuc2V0VGV4dCgnJyk7XG4gICAgICB0aGlzLnNlYWwuc2V0VmlzaWJsZSh0cnVlKS5zZXRBbHBoYSgwLjg1KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnNlYWwuc2V0VmlzaWJsZSh0cnVlKS5zZXRBbHBoYShzdGF0ZS5kZWNyZWVVbmxvY2tlZCA/IDEgOiAwLjQ1KTtcblxuICAgIGNvbnN0IGVyYTogV3JpdGluZ0VyYSA9IHN0YXRlLmVyYTtcbiAgICBjb25zdCByb3dXID0gdGhpcy50YWJsZXREaXNwVyAqIDAuODQ7XG4gICAgY29uc3Qgcm93SCA9IHRoaXMudGFibGV0RGlzcEggKiAwLjIyO1xuICAgIGNvbnN0IGxlZnRYID0gdGhpcy50YWJsZXRDeCAtIHJvd1cgKiAwLjU7XG4gICAgY29uc3QgZ2x5cGhSID0gTWF0aC5tYXgoMTQsIHRoaXMudGFibGV0RGlzcEggKiAwLjA3Mik7XG4gICAgY29uc3Qgd2VkZ2VTaXplID0gTWF0aC5tYXgoMTQsIHRoaXMudGFibGV0RGlzcEggKiAwLjA2OCk7XG5cbiAgICAvLyBEcmF3IGVhY2ggb2YgdGhlIDMgbGVkZ2VyIHJvd3Mgb24gdGhlIGNsYXkgdGFibGV0XG4gICAgc3RhdGUucm93cy5mb3JFYWNoKChyb3c6IExlZGdlclJvdywgaWR4OiBudW1iZXIpID0+IHtcbiAgICAgIGNvbnN0IGN5ID0gdGhpcy5nZXRSb3dDZW50ZXJZKGlkeCk7XG4gICAgICBjb25zdCBpc0FjdGl2ZSA9IHN0YXRlLnBoYXNlID09PSAnbGVkZ2VyJyAmJiBpZHggPT09IHN0YXRlLmFjdGl2ZVJvd0luZGV4O1xuXG4gICAgICAvLyBTdWJ0bGUgcmVjZXNzZWQgYm9yZGVyIGZvciBhY3RpdmUgcm93XG4gICAgICBpZiAoaXNBY3RpdmUpIHtcbiAgICAgICAgdGhpcy5yb3dIaWdobGlnaHRzR2Z4LmZpbGxTdHlsZSgweDRiMjMwZCwgMC4xNCk7XG4gICAgICAgIHRoaXMucm93SGlnaGxpZ2h0c0dmeC5maWxsUm91bmRlZFJlY3QobGVmdFgsIGN5IC0gcm93SCAqIDAuNSwgcm93Vywgcm93SCwgMTApO1xuICAgICAgICB0aGlzLnJvd0hpZ2hsaWdodHNHZngubGluZVN0eWxlKDIsIDB4ZjJjOTdkLCAwLjcyKTtcbiAgICAgICAgdGhpcy5yb3dIaWdobGlnaHRzR2Z4LnN0cm9rZVJvdW5kZWRSZWN0KGxlZnRYLCBjeSAtIHJvd0ggKiAwLjUsIHJvd1csIHJvd0gsIDEwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMucm93SGlnaGxpZ2h0c0dmeC5saW5lU3R5bGUoMSwgMHg1YzJlMTQsIDAuMjYpO1xuICAgICAgICB0aGlzLnJvd0hpZ2hsaWdodHNHZnguc3Ryb2tlUm91bmRlZFJlY3QobGVmdFgsIGN5IC0gcm93SCAqIDAuNSwgcm93Vywgcm93SCwgOCk7XG4gICAgICB9XG5cbiAgICAgIC8vIERyYXcgY2FydmVkIGNvbW1vZGl0eSBzaWduIG9uIHRoZSBsZWZ0IG9mIHRoZSByb3dcbiAgICAgIGNvbnN0IGdseXBoQ3ggPSBsZWZ0WCArIGdseXBoUiAqIDEuNDU7XG4gICAgICBpZiAocm93LmNvbW1vZGl0eSkge1xuICAgICAgICAvLyBXYXJtIGhpZ2hsaWdodCByaW0gKG9mZnNldCArMS41cHggZG93bi1yaWdodCBmb3IgaW5jaXNlZCBkZXB0aClcbiAgICAgICAgZHJhd0NhcnZlZENvbW1vZGl0eSh0aGlzLmltcHJlc3Npb25zR2Z4LCByb3cuY29tbW9kaXR5LCBlcmEsIGdseXBoQ3ggKyAxLjUsIGN5ICsgMS41LCBnbHlwaFIsIDB4ZTdhNzZjKTtcbiAgICAgICAgLy8gRGVlcCBkYXJrLXVtYmVyIGNsYXkgZGVwcmVzc2lvblxuICAgICAgICBkcmF3Q2FydmVkQ29tbW9kaXR5KHRoaXMuaW1wcmVzc2lvbnNHZngsIHJvdy5jb21tb2RpdHksIGVyYSwgZ2x5cGhDeCwgY3ksIGdseXBoUiwgMHgzYjFiMGEpO1xuICAgICAgfSBlbHNlIGlmIChpc0FjdGl2ZSkge1xuICAgICAgICB0aGlzLmltcHJlc3Npb25zR2Z4LmxpbmVTdHlsZSgxLjUsIDB4NWQyZTE0LCAwLjM1KTtcbiAgICAgICAgdGhpcy5pbXByZXNzaW9uc0dmeC5zdHJva2VDaXJjbGUoZ2x5cGhDeCwgY3ksIGdseXBoUiAqIDAuNyk7XG4gICAgICB9XG5cbiAgICAgIC8vIERyYXcgdmVydGljYWwgZGl2aWRlciB0aWNrIGJldHdlZW4gY29tbW9kaXR5ICYgcXVhbnRpdHkgd2VkZ2VzXG4gICAgICBjb25zdCBkaXZYID0gbGVmdFggKyBnbHlwaFIgKiAyLjg1O1xuICAgICAgdGhpcy5pbXByZXNzaW9uc0dmeC5saW5lU3R5bGUoMS41LCAweDViMmQxNCwgMC4zNSk7XG4gICAgICB0aGlzLmltcHJlc3Npb25zR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5pbXByZXNzaW9uc0dmeC5tb3ZlVG8oZGl2WCwgY3kgLSByb3dIICogMC4zNCk7XG4gICAgICB0aGlzLmltcHJlc3Npb25zR2Z4LmxpbmVUbyhkaXZYLCBjeSArIHJvd0ggKiAwLjM0KTtcbiAgICAgIHRoaXMuaW1wcmVzc2lvbnNHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBEcmF3IGNhcnZlZCBxdWFudGl0eSB3ZWRnZXMgbGVmdC10by1yaWdodDogMTBzLCB0aGVuIDVzLCB0aGVuIDFzXG4gICAgICBsZXQgY3Vyc29yWCA9IGRpdlggKyB3ZWRnZVNpemUgKiAwLjk7XG4gICAgICBjb25zdCBtYXhYID0gbGVmdFggKyByb3dXIC0gd2VkZ2VTaXplICogMi4yO1xuICAgICAgY29uc3Qgc3RlcDEwID0gd2VkZ2VTaXplICogMS4wNTtcbiAgICAgIGNvbnN0IHN0ZXA1ID0gd2VkZ2VTaXplICogMS4wODtcbiAgICAgIGNvbnN0IHN0ZXAxID0gd2VkZ2VTaXplICogMC42NjtcblxuICAgICAgY29uc3QgZHJhd1dpdGhSaW0gPSAodmFsOiAxMCB8IDUgfCAxLCB4OiBudW1iZXIpID0+IHtcbiAgICAgICAgaWYgKHggPiBtYXhYKSByZXR1cm47XG4gICAgICAgIGRyYXdDYXJ2ZWRXZWRnZSh0aGlzLmltcHJlc3Npb25zR2Z4LCB2YWwsIHggKyAxLjMsIGN5ICsgMS4zLCB3ZWRnZVNpemUsIDB4ZTdhNzZjKTtcbiAgICAgICAgZHJhd0NhcnZlZFdlZGdlKHRoaXMuaW1wcmVzc2lvbnNHZngsIHZhbCwgeCwgY3ksIHdlZGdlU2l6ZSwgMHgzYjFiMGEpO1xuICAgICAgfTtcblxuICAgICAgZm9yIChsZXQgdCA9IDA7IHQgPCByb3cudGVuczsgdCsrKSB7XG4gICAgICAgIGRyYXdXaXRoUmltKDEwLCBjdXJzb3JYKTtcbiAgICAgICAgY3Vyc29yWCArPSBzdGVwMTA7XG4gICAgICB9XG4gICAgICBmb3IgKGxldCBmID0gMDsgZiA8IHJvdy5maXZlczsgZisrKSB7XG4gICAgICAgIGRyYXdXaXRoUmltKDUsIGN1cnNvclgpO1xuICAgICAgICBjdXJzb3JYICs9IHN0ZXA1O1xuICAgICAgfVxuICAgICAgZm9yIChsZXQgbyA9IDA7IG8gPCByb3cub25lczsgbysrKSB7XG4gICAgICAgIGRyYXdXaXRoUmltKDEsIGN1cnNvclgpO1xuICAgICAgICBjdXJzb3JYICs9IHN0ZXAxO1xuICAgICAgfVxuXG4gICAgICAvLyBEaXNwbGF5IGNyaXNwIHRvdGFsIHRhbGx5IG9uIHRoZSByaWdodCBlZGdlIG9mIGVhY2ggc3RhbXBlZCByb3dcbiAgICAgIGNvbnN0IHRvdGFsID0gcm93LnRlbnMgKiAxMCArIHJvdy5maXZlcyAqIDUgKyByb3cub25lcztcbiAgICAgIGlmIChyb3cuY29tbW9kaXR5IHx8IHRvdGFsID4gMCkge1xuICAgICAgICB0aGlzLnJvd1RleHRzW2lkeF0uc2V0VGV4dCh0b3RhbCA+IDAgPyBgPSAke3RvdGFsfWAgOiAnXHUyMDE0Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnJvd1RleHRzW2lkeF0uc2V0VGV4dChpc0FjdGl2ZSA/ICdSb3cgJyArIChpZHggKyAxKSA6ICcnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIElmIFJveWFsIERyb3VnaHQgRGVjcmVlIGlzIHN0YW1wZWQgb24gdGhpcyB0YWJsZXQsIGRyYXcgYSBjYXJ2ZWQgbGFwaXMtZ29sZCBzZWFsIGltcHJlc3Npb24gaW4gdGhlIHRvcC1yaWdodCBjb3JuZXIhXG4gICAgaWYgKHN0YXRlLmRlY3JlZVN0YW1wZWQpIHtcbiAgICAgIGNvbnN0IHN4ID0gdGhpcy50YWJsZXRDeCArIHRoaXMudGFibGV0RGlzcFcgKiAwLjM2O1xuICAgICAgY29uc3Qgc3kgPSB0aGlzLnRhYmxldEN5IC0gdGhpcy50YWJsZXREaXNwSCAqIDAuMzQ7XG4gICAgICBjb25zdCBzciA9IE1hdGgubWF4KDE2LCB0aGlzLnRhYmxldERpc3BIICogMC4wODUpO1xuICAgICAgdGhpcy5kZWNyZWVCYWRnZUdmeC5maWxsU3R5bGUoMHgxZjQ5N2QsIDAuODUpO1xuICAgICAgdGhpcy5kZWNyZWVCYWRnZUdmeC5maWxsQ2lyY2xlKHN4LCBzeSwgc3IpO1xuICAgICAgdGhpcy5kZWNyZWVCYWRnZUdmeC5saW5lU3R5bGUoMi41LCAweGYyYzk3ZCwgMC45NSk7XG4gICAgICB0aGlzLmRlY3JlZUJhZGdlR2Z4LnN0cm9rZUNpcmNsZShzeCwgc3ksIHNyKTtcbiAgICAgIHRoaXMuZGVjcmVlQmFkZ2VHZngubGluZVN0eWxlKDEuNSwgMHhmMmM5N2QsIDAuODUpO1xuICAgICAgdGhpcy5kZWNyZWVCYWRnZUdmeC5zdHJva2VDaXJjbGUoc3gsIHN5LCBzciAqIDAuNjIpO1xuICAgICAgLy8gU3VuIHJheXMgaW5zaWRlIGRlY3JlZSBzdGFtcFxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA4OyBpKyspIHtcbiAgICAgICAgY29uc3QgYSA9IChNYXRoLlBJICogMiAqIGkpIC8gODtcbiAgICAgICAgdGhpcy5kZWNyZWVCYWRnZUdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5kZWNyZWVCYWRnZUdmeC5tb3ZlVG8oc3ggKyBNYXRoLmNvcyhhKSAqIHNyICogMC4yNSwgc3kgKyBNYXRoLnNpbihhKSAqIHNyICogMC4yNSk7XG4gICAgICAgIHRoaXMuZGVjcmVlQmFkZ2VHZngubGluZVRvKHN4ICsgTWF0aC5jb3MoYSkgKiBzciAqIDAuNTYsIHN5ICsgTWF0aC5zaW4oYSkgKiBzciAqIDAuNTYpO1xuICAgICAgICB0aGlzLmRlY3JlZUJhZGdlR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IENvbW1vZGl0eUlkLCBXcml0aW5nRXJhIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ29tbW9kaXR5TWV0YSB7XG4gIGlkOiBDb21tb2RpdHlJZDtcbiAgbGFiZWw6IHN0cmluZztcbiAgc3VtZXJpYW5OYW1lOiBzdHJpbmc7XG4gIHRva2VuUGF0aDogc3RyaW5nO1xuICBhY2NlbnRDb2xvcjogc3RyaW5nO1xuICBlcmFEZXNjcmlwdGlvbnM6IFJlY29yZDxXcml0aW5nRXJhLCBzdHJpbmc+O1xufVxuXG5leHBvcnQgY29uc3QgQ09NTU9ESVRJRVM6IFJlY29yZDxDb21tb2RpdHlJZCwgQ29tbW9kaXR5TWV0YT4gPSB7XG4gIGJhcmxleToge1xuICAgIGlkOiAnYmFybGV5JyxcbiAgICBsYWJlbDogJ0JhcmxleScsXG4gICAgc3VtZXJpYW5OYW1lOiAnXHUwMTYwRScsXG4gICAgdG9rZW5QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG9rZW5fYmFybGV5LnBuZycsXG4gICAgYWNjZW50Q29sb3I6ICcjZDQ5YTNhJyxcbiAgICBlcmFEZXNjcmlwdGlvbnM6IHtcbiAgICAgIDE6ICdDdXJ2ZWQgc3RhbGsgb2YgYmVhcmRlZCBiYXJsZXkgZ3JhaW4nLFxuICAgICAgMjogJ1N0cmFpZ2h0ZW5lZCBzdGFsayB3aXRoIDMgYW5nbGVkIGdyYWluIHN0cm9rZXMnLFxuICAgICAgMzogJ1N0cmVhbWxpbmVkIDMtd2VkZ2UgaG9yaXpvbnRhbCBjdW5laWZvcm0gc2lnbicsXG4gICAgfSxcbiAgfSxcbiAgd29vbDoge1xuICAgIGlkOiAnd29vbCcsXG4gICAgbGFiZWw6ICdXb29sJyxcbiAgICBzdW1lcmlhbk5hbWU6ICdTXHUwMENERycsXG4gICAgdG9rZW5QYXRoOiAnYXNzZXRzL3Nwcml0ZXMvdG9rZW5fd29vbC5wbmcnLFxuICAgIGFjY2VudENvbG9yOiAnI2M5YTY3OCcsXG4gICAgZXJhRGVzY3JpcHRpb25zOiB7XG4gICAgICAxOiAnTG9vcGVkIGZsZWVjZSB0dWZ0IHRpZWQgd2l0aCBjcm9zcy1zdHJhbmRzJyxcbiAgICAgIDI6ICdCb3hlZCBkaWFtb25kIGdyaWQgd2l0aCB0d2luIGNyb3NzLWN1dHMnLFxuICAgICAgMzogJ0NyaXNwIGNyb3NzZWQtd2VkZ2UgY29tYiBpbXByZXNzaW9uJyxcbiAgICB9LFxuICB9LFxuICBzaWx2ZXI6IHtcbiAgICBpZDogJ3NpbHZlcicsXG4gICAgbGFiZWw6ICdTaWx2ZXInLFxuICAgIHN1bWVyaWFuTmFtZTogJ0tcdTAwRDkuQkFCQkFSJyxcbiAgICB0b2tlblBhdGg6ICdhc3NldHMvc3ByaXRlcy90b2tlbl9zaWx2ZXIucG5nJyxcbiAgICBhY2NlbnRDb2xvcjogJyM5ZWIyYmYnLFxuICAgIGVyYURlc2NyaXB0aW9uczoge1xuICAgICAgMTogJ0hhbW1lcmVkIHRlbXBsZSBzaWx2ZXIgcmluZyB3aXRoIHJhZGlhbnQgbm90Y2gnLFxuICAgICAgMjogJ0ZhY2V0ZWQgaGV4YWdvbmFsIHJpbmcgd2l0aCB0d2luIGdsaW50IGxpbmVzJyxcbiAgICAgIDM6ICdUd2luIG9wcG9zaW5nIGFycm93aGVhZHMgZmxhbmtpbmcgYSBjZW50cmFsIHdlZGdlJyxcbiAgICB9LFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IENPTU1PRElUWV9PUkRFUjogQ29tbW9kaXR5SWRbXSA9IFsnYmFybGV5JywgJ3dvb2wnLCAnc2lsdmVyJ107XG5cbi8qKlxuICogUmV0dXJucyBjcmlzcCBpbmxpbmUgU1ZHIG1hcmt1cCBmb3IgYSBjb21tb2RpdHkgc2lnbiBhdCBhIGdpdmVuIHdyaXRpbmcgZXJhLlxuICogVXNlcyB3YXJtIGNhcnZlZC1jbGF5IHN0cm9rZSBzdHlsaW5nIHRoYXQgaW5oZXJpdHMgYGN1cnJlbnRDb2xvcmAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRDb21tb2RpdHlTdmcoY29tbW9kaXR5OiBDb21tb2RpdHlJZCwgZXJhOiBXcml0aW5nRXJhLCBzaXplID0gMzYpOiBzdHJpbmcge1xuICBjb25zdCBzID0gc2l6ZTtcbiAgaWYgKGNvbW1vZGl0eSA9PT0gJ2JhcmxleScpIHtcbiAgICBpZiAoZXJhID09PSAxKSB7XG4gICAgICAvLyBFcmEgMTogT3JnYW5pYyBwaWN0b2dyYXBoIG9mIGEgY3VydmVkIGJhcmxleSBzdGFsayB3aXRoIGdyYWluc1xuICAgICAgcmV0dXJuIGA8c3ZnIHdpZHRoPVwiJHtzfVwiIGhlaWdodD1cIiR7c31cIiB2aWV3Qm94PVwiMCAwIDQ4IDQ4XCIgZmlsbD1cIm5vbmVcIiB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgICAgIDxwYXRoIGQ9XCJNMjQgNDEgQzI0IDMwLCAyNCAxOCwgMjQgOFwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuOFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+XG4gICAgICAgIDxwYXRoIGQ9XCJNMjQgMTYgQzE3IDE1LCAxNCAxMSwgMTUgNyBDMTkgOCwgMjMgMTEsIDI0IDE2WlwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBvcGFjaXR5PVwiMC44OFwiLz5cbiAgICAgICAgPHBhdGggZD1cIk0yNCAxNiBDMzEgMTUsIDM0IDExLCAzMyA3IEMyOSA4LCAyNSAxMSwgMjQgMTZaXCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIG9wYWNpdHk9XCIwLjg4XCIvPlxuICAgICAgICA8cGF0aCBkPVwiTTI0IDI1IEMxNiAyNCwgMTMgMjAsIDE0IDE2IEMxOCAxNywgMjIgMjAsIDI0IDI1WlwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBvcGFjaXR5PVwiMC44OFwiLz5cbiAgICAgICAgPHBhdGggZD1cIk0yNCAyNSBDMzIgMjQsIDM1IDIwLCAzNCAxNiBDMzAgMTcsIDI2IDIwLCAyNCAyNVpcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgb3BhY2l0eT1cIjAuODhcIi8+XG4gICAgICAgIDxwYXRoIGQ9XCJNMjQgMzQgQzE3IDMzLCAxNCAyOSwgMTUgMjUgQzE5IDI2LCAyMiAyOSwgMjQgMzRaXCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIG9wYWNpdHk9XCIwLjg4XCIvPlxuICAgICAgICA8cGF0aCBkPVwiTTI0IDM0IEMzMSAzMywgMzQgMjksIDMzIDI1IEMyOSAyNiwgMjYgMjksIDI0IDM0WlwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBvcGFjaXR5PVwiMC44OFwiLz5cbiAgICAgIDwvc3ZnPmA7XG4gICAgfVxuICAgIGlmIChlcmEgPT09IDIpIHtcbiAgICAgIC8vIEVyYSAyOiBQcm90by1jdW5laWZvcm0gc2ltcGxpZmllZCBzdHJhaWdodCBzdHJva2VzIHJvdGF0ZWQgc2xpZ2h0bHlcbiAgICAgIHJldHVybiBgPHN2ZyB3aWR0aD1cIiR7c31cIiBoZWlnaHQ9XCIke3N9XCIgdmlld0JveD1cIjAgMCA0OCA0OFwiIGZpbGw9XCJub25lXCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgICA8cGF0aCBkPVwiTTggMjQgTDQwIDI0XCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMy4yXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbiAgICAgICAgPHBhdGggZD1cIk0xNCAyNCBMMjAgMTMgTTIzIDI0IEwyOSAxMyBNMzIgMjQgTDM4IDEzXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbiAgICAgICAgPHBhdGggZD1cIk0xNCAyNCBMMjAgMzUgTTIzIDI0IEwyOSAzNSBNMzIgMjQgTDM4IDM1XCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi44XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbiAgICAgIDwvc3ZnPmA7XG4gICAgfVxuICAgIC8vIEVyYSAzOiBTdHJlYW1saW5lZCB3ZWRnZS1zaGFwZWQgY3VuZWlmb3JtIFx1MDE2MEVcbiAgICByZXR1cm4gYDxzdmcgd2lkdGg9XCIke3N9XCIgaGVpZ2h0PVwiJHtzfVwiIHZpZXdCb3g9XCIwIDAgNDggNDhcIiBmaWxsPVwibm9uZVwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiBhcmlhLWhpZGRlbj1cInRydWVcIj5cbiAgICAgIDxwb2x5Z29uIHBvaW50cz1cIjcsMjQgMTQsMTkgNDIsMjQgMTQsMjlcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMTUsMTAgMjEsMTEgMTksMjJcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMjUsMTAgMzEsMTEgMjksMjJcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMTUsMzggMjEsMzcgMTksMjZcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMjUsMzggMzEsMzcgMjksMjZcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgIDwvc3ZnPmA7XG4gIH1cblxuICBpZiAoY29tbW9kaXR5ID09PSAnd29vbCcpIHtcbiAgICBpZiAoZXJhID09PSAxKSB7XG4gICAgICAvLyBFcmEgMTogRmxlZWNlIHR1ZnQgcGljdG9ncmFwaFxuICAgICAgcmV0dXJuIGA8c3ZnIHdpZHRoPVwiJHtzfVwiIGhlaWdodD1cIiR7c31cIiB2aWV3Qm94PVwiMCAwIDQ4IDQ4XCIgZmlsbD1cIm5vbmVcIiB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgICAgIDxwYXRoIGQ9XCJNMTUgMzEgQzEwIDMxLCA5IDIzLCAxNCAyMCBDMTMgMTQsIDIwIDEwLCAyNSAxMyBDMzAgOSwgMzggMTQsIDM2IDIxIEM0MCAyNCwgMzggMzIsIDMyIDMyIFpcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjZcIiBmaWxsPVwibm9uZVwiLz5cbiAgICAgICAgPHBhdGggZD1cIk0xNiAxNCBMMzIgMzUgTTMyIDE0IEwxNiAzNVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuNVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+XG4gICAgICA8L3N2Zz5gO1xuICAgIH1cbiAgICBpZiAoZXJhID09PSAyKSB7XG4gICAgICAvLyBFcmEgMjogQW5ndWxhciBkaWFtb25kIGxvb20gZnJhbWVcbiAgICAgIHJldHVybiBgPHN2ZyB3aWR0aD1cIiR7c31cIiBoZWlnaHQ9XCIke3N9XCIgdmlld0JveD1cIjAgMCA0OCA0OFwiIGZpbGw9XCJub25lXCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgICA8cG9seWdvbiBwb2ludHM9XCIyNCw4IDQwLDI0IDI0LDQwIDgsMjRcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjhcIiBmaWxsPVwibm9uZVwiLz5cbiAgICAgICAgPHBhdGggZD1cIk0xNSAxNSBMMzMgMzMgTTMzIDE1IEwxNSAzM1wiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuNlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIi8+XG4gICAgICA8L3N2Zz5gO1xuICAgIH1cbiAgICAvLyBFcmEgMzogQ3Jpc3AgY3VuZWlmb3JtIHdlZGdlLWNvbWIgU1x1MDBDREdcbiAgICByZXR1cm4gYDxzdmcgd2lkdGg9XCIke3N9XCIgaGVpZ2h0PVwiJHtzfVwiIHZpZXdCb3g9XCIwIDAgNDggNDhcIiBmaWxsPVwibm9uZVwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiBhcmlhLWhpZGRlbj1cInRydWVcIj5cbiAgICAgIDxwb2x5Z29uIHBvaW50cz1cIjgsMTQgMTQsMTAgMTQsMzggOCwzNFwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+XG4gICAgICA8cG9seWdvbiBwb2ludHM9XCIxNSwxNyA0MCwxNCAxNSwyMVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+XG4gICAgICA8cG9seWdvbiBwb2ludHM9XCIxNSwyNCA0MSwyNCAxNSwyOFwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+XG4gICAgICA8cG9seWdvbiBwb2ludHM9XCIxNSwzMSA0MCwzNCAxNSwzNVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+XG4gICAgICA8cG9seWdvbiBwb2ludHM9XCIyNywxMCAzMywxMCAzMCwzOFwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBvcGFjaXR5PVwiMC45XCIvPlxuICAgIDwvc3ZnPmA7XG4gIH1cblxuICAvLyBTaWx2ZXJcbiAgaWYgKGVyYSA9PT0gMSkge1xuICAgIC8vIEVyYSAxOiBIYW1tZXJlZCBzaWx2ZXIgcmluZyB3aXRoIHJhZGlhbnQgbm90Y2hcbiAgICByZXR1cm4gYDxzdmcgd2lkdGg9XCIke3N9XCIgaGVpZ2h0PVwiJHtzfVwiIHZpZXdCb3g9XCIwIDAgNDggNDhcIiBmaWxsPVwibm9uZVwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiBhcmlhLWhpZGRlbj1cInRydWVcIj5cbiAgICAgIDxjaXJjbGUgY3g9XCIyNFwiIGN5PVwiMjVcIiByPVwiMTNcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIzLjRcIi8+XG4gICAgICA8Y2lyY2xlIGN4PVwiMjRcIiBjeT1cIjI1XCIgcj1cIjVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjJcIi8+XG4gICAgICA8cGF0aCBkPVwiTTI0IDYgTDI0IDExIE0xNiA4IEwxOSAxMiBNMzIgOCBMMjkgMTJcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjVcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuICAgIDwvc3ZnPmA7XG4gIH1cbiAgaWYgKGVyYSA9PT0gMikge1xuICAgIC8vIEVyYSAyOiBBbmd1bGFyIGZhY2V0ZWQgaW5nb3QgcmluZ1xuICAgIHJldHVybiBgPHN2ZyB3aWR0aD1cIiR7c31cIiBoZWlnaHQ9XCIke3N9XCIgdmlld0JveD1cIjAgMCA0OCA0OFwiIGZpbGw9XCJub25lXCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMjQsMTAgMzcsMTggMzcsMzIgMjQsNDAgMTEsMzIgMTEsMThcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIzXCIgZmlsbD1cIm5vbmVcIi8+XG4gICAgICA8cGF0aCBkPVwiTTE4IDI1IEwzMCAyNSBNMjQgMTkgTDI0IDMxXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiLz5cbiAgICA8L3N2Zz5gO1xuICB9XG4gIC8vIEVyYSAzOiBTdHJlYW1saW5lZCBjdW5laWZvcm0gS1x1MDBEOS5CQUJCQVIgKG9wcG9zaW5nIGNoZXZyb25zICsgY2VudHJhbCB3ZWRnZSlcbiAgcmV0dXJuIGA8c3ZnIHdpZHRoPVwiJHtzfVwiIGhlaWdodD1cIiR7c31cIiB2aWV3Qm94PVwiMCAwIDQ4IDQ4XCIgZmlsbD1cIm5vbmVcIiB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgPHBvbHlnb24gcG9pbnRzPVwiOCwyNCAxOSwxMiAxNiwyNCAxOSwzNlwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+XG4gICAgPHBvbHlnb24gcG9pbnRzPVwiNDAsMjQgMjksMTIgMzIsMjQgMjksMzZcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgIDxwb2x5Z29uIHBvaW50cz1cIjIxLDExIDI3LDExIDI0LDM4XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiLz5cbiAgPC9zdmc+YDtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIGNyaXNwIFNWRyBtYXJrdXAgZm9yIGN1bmVpZm9ybSBxdWFudGl0eSB3ZWRnZXM6IDEwIChjaGV2cm9uKSwgNSAoaGFuZC1jbHVzdGVyKSwgMSAodmVydGljYWwgd2VkZ2UpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0V2VkZ2VTdmcodmFsdWU6IDEwIHwgNSB8IDEsIHNpemUgPSAyOCk6IHN0cmluZyB7XG4gIGNvbnN0IHMgPSBzaXplO1xuICBpZiAodmFsdWUgPT09IDEwKSB7XG4gICAgLy8gQ2xhc3NpYyBTdW1lcmlhbiBcIlVcIiAvIFdpbmtlbGhha2VuIGNvcm5lciB3ZWRnZSAoMTApXG4gICAgcmV0dXJuIGA8c3ZnIHdpZHRoPVwiJHtzfVwiIGhlaWdodD1cIiR7c31cIiB2aWV3Qm94PVwiMCAwIDM2IDM2XCIgZmlsbD1cIm5vbmVcIiB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgICA8cG9seWdvbiBwb2ludHM9XCI3LDE4IDI2LDYgMjAsMTggMjYsMzBcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgIDwvc3ZnPmA7XG4gIH1cbiAgaWYgKHZhbHVlID09PSA1KSB7XG4gICAgLy8gQ2x1c3RlciBvZiA1IGNyaXNwIG1pbmktd2VkZ2VzICgzIHRvcCwgMiBib3R0b20pXG4gICAgcmV0dXJuIGA8c3ZnIHdpZHRoPVwiJHtzfVwiIGhlaWdodD1cIiR7c31cIiB2aWV3Qm94PVwiMCAwIDM2IDM2XCIgZmlsbD1cIm5vbmVcIiB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgICA8cG9seWdvbiBwb2ludHM9XCI2LDYgMTIsNiA5LDE3XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiLz5cbiAgICAgIDxwb2x5Z29uIHBvaW50cz1cIjE1LDYgMjEsNiAxOCwxN1wiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+XG4gICAgICA8cG9seWdvbiBwb2ludHM9XCIyNCw2IDMwLDYgMjcsMTdcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMTAsMjAgMTYsMjAgMTMsMzFcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMjAsMjAgMjYsMjAgMjMsMzFcIiBmaWxsPVwiY3VycmVudENvbG9yXCIvPlxuICAgIDwvc3ZnPmA7XG4gIH1cbiAgLy8gU2luZ2xlIHZlcnRpY2FsIHJlZWQgd2VkZ2UgKDEpXG4gIHJldHVybiBgPHN2ZyB3aWR0aD1cIiR7c31cIiBoZWlnaHQ9XCIke3N9XCIgdmlld0JveD1cIjAgMCAzNiAzNlwiIGZpbGw9XCJub25lXCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgIDxwb2x5Z29uIHBvaW50cz1cIjEyLDYgMjQsNiAxOCwzMVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+XG4gIDwvc3ZnPmA7XG59XG5cbi8qKlxuICogRHJhd3MgYSBjYXJ2ZWQgY29tbW9kaXR5IGdseXBoIGRpcmVjdGx5IG9udG8gYSBQaGFzZXIgR3JhcGhpY3Mgb2JqZWN0XG4gKiBpbiBkYW1wLWNsYXkgcmVjZXNzZWQgc3R5bGUgKGRhcmsgdW1iZXIgaW50ZXJpb3IgKyB3YXJtIGhpZ2hsaWdodCByaW0pLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZHJhd0NhcnZlZENvbW1vZGl0eShcbiAgZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICBjb21tb2RpdHk6IENvbW1vZGl0eUlkLFxuICBlcmE6IFdyaXRpbmdFcmEsXG4gIGN4OiBudW1iZXIsXG4gIGN5OiBudW1iZXIsXG4gIHJhZGl1czogbnVtYmVyLFxuICBjb2xvciA9IDB4M2IxZjBlXG4pOiB2b2lkIHtcbiAgY29uc3QgciA9IHJhZGl1cztcbiAgZy5saW5lU3R5bGUoTWF0aC5tYXgoMiwgciAqIDAuMTQpLCBjb2xvciwgMC45Mik7XG4gIGcuZmlsbFN0eWxlKGNvbG9yLCAwLjkpO1xuXG4gIGlmIChjb21tb2RpdHkgPT09ICdiYXJsZXknKSB7XG4gICAgaWYgKGVyYSA9PT0gMSkge1xuICAgICAgLy8gU3RhbGsgKyAzIHBhaXJzIG9mIGFuZ2xlZCBncmFpbiBwb2RzXG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oY3gsIGN5ICsgciAqIDAuODUpO1xuICAgICAgZy5saW5lVG8oY3gsIGN5IC0gciAqIDAuODUpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICBmb3IgKGNvbnN0IGR5IG9mIFstMC40NSwgMC4wLCAwLjQ1XSkge1xuICAgICAgICBjb25zdCB5ID0gY3kgKyBkeSAqIHI7XG4gICAgICAgIGcuZmlsbFRyaWFuZ2xlKGN4LCB5LCBjeCAtIHIgKiAwLjYsIHkgLSByICogMC4zNSwgY3ggLSByICogMC4yNSwgeSAtIHIgKiAwLjQ1KTtcbiAgICAgICAgZy5maWxsVHJpYW5nbGUoY3gsIHksIGN4ICsgciAqIDAuNiwgeSAtIHIgKiAwLjM1LCBjeCArIHIgKiAwLjI1LCB5IC0gciAqIDAuNDUpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZXJhID09PSAyKSB7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oY3ggLSByICogMC44NSwgY3kpO1xuICAgICAgZy5saW5lVG8oY3ggKyByICogMC44NSwgY3kpO1xuICAgICAgZm9yIChjb25zdCBkeCBvZiBbLTAuNCwgMC4wNSwgMC41XSkge1xuICAgICAgICBjb25zdCB4ID0gY3ggKyBkeCAqIHI7XG4gICAgICAgIGcubW92ZVRvKHgsIGN5KTtcbiAgICAgICAgZy5saW5lVG8oeCArIHIgKiAwLjI1LCBjeSAtIHIgKiAwLjU1KTtcbiAgICAgICAgZy5tb3ZlVG8oeCwgY3kpO1xuICAgICAgICBnLmxpbmVUbyh4ICsgciAqIDAuMjUsIGN5ICsgciAqIDAuNTUpO1xuICAgICAgfVxuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFN0cmVhbWxpbmVkIGN1bmVpZm9ybSBob3Jpem9udGFsIHdlZGdlICsgNCBzbWFsbCB3ZWRnZXNcbiAgICAgIGcuZmlsbFRyaWFuZ2xlKGN4IC0gciAqIDAuODUsIGN5LCBjeCAtIHIgKiAwLjQsIGN5IC0gciAqIDAuMjYsIGN4ICsgciAqIDAuOSwgY3kpO1xuICAgICAgZy5maWxsVHJpYW5nbGUoY3ggLSByICogMC44NSwgY3ksIGN4IC0gciAqIDAuNCwgY3kgKyByICogMC4yNiwgY3ggKyByICogMC45LCBjeSk7XG4gICAgICBmb3IgKGNvbnN0IGR4IG9mIFstMC4yOCwgMC4yMl0pIHtcbiAgICAgICAgZy5maWxsVHJpYW5nbGUoY3ggKyBkeCAqIHIgLSByICogMC4xNiwgY3kgLSByICogMC43MiwgY3ggKyBkeCAqIHIgKyByICogMC4xNiwgY3kgLSByICogMC43MiwgY3ggKyBkeCAqIHIsIGN5IC0gciAqIDAuMTQpO1xuICAgICAgICBnLmZpbGxUcmlhbmdsZShjeCArIGR4ICogciAtIHIgKiAwLjE2LCBjeSArIHIgKiAwLjcyLCBjeCArIGR4ICogciArIHIgKiAwLjE2LCBjeSArIHIgKiAwLjcyLCBjeCArIGR4ICogciwgY3kgKyByICogMC4xNCk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuXG4gIGlmIChjb21tb2RpdHkgPT09ICd3b29sJykge1xuICAgIGlmIChlcmEgPT09IDEpIHtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgciAqIDAuNjYpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKGN4IC0gciAqIDAuNTgsIGN5IC0gciAqIDAuNTgpO1xuICAgICAgZy5saW5lVG8oY3ggKyByICogMC41OCwgY3kgKyByICogMC41OCk7XG4gICAgICBnLm1vdmVUbyhjeCArIHIgKiAwLjU4LCBjeSAtIHIgKiAwLjU4KTtcbiAgICAgIGcubGluZVRvKGN4IC0gciAqIDAuNTgsIGN5ICsgciAqIDAuNTgpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfSBlbHNlIGlmIChlcmEgPT09IDIpIHtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhjeCwgY3kgLSByICogMC44Mik7XG4gICAgICBnLmxpbmVUbyhjeCArIHIgKiAwLjgyLCBjeSk7XG4gICAgICBnLmxpbmVUbyhjeCwgY3kgKyByICogMC44Mik7XG4gICAgICBnLmxpbmVUbyhjeCAtIHIgKiAwLjgyLCBjeSk7XG4gICAgICBnLmNsb3NlUGF0aCgpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oY3ggLSByICogMC40NSwgY3kgLSByICogMC40NSk7XG4gICAgICBnLmxpbmVUbyhjeCArIHIgKiAwLjQ1LCBjeSArIHIgKiAwLjQ1KTtcbiAgICAgIGcubW92ZVRvKGN4ICsgciAqIDAuNDUsIGN5IC0gciAqIDAuNDUpO1xuICAgICAgZy5saW5lVG8oY3ggLSByICogMC40NSwgY3kgKyByICogMC40NSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gQ3VuZWlmb3JtIGNvbWIgd2VkZ2VzXG4gICAgICBnLmZpbGxSZWN0KGN4IC0gciAqIDAuNzUsIGN5IC0gciAqIDAuNjUsIHIgKiAwLjI2LCByICogMS4zKTtcbiAgICAgIGZvciAoY29uc3QgZHkgb2YgWy0wLjQ1LCAwLCAwLjQ1XSkge1xuICAgICAgICBnLmZpbGxUcmlhbmdsZShjeCAtIHIgKiAwLjQyLCBjeSArIGR5ICogciAtIHIgKiAwLjE0LCBjeCAtIHIgKiAwLjQyLCBjeSArIGR5ICogciArIHIgKiAwLjE0LCBjeCArIHIgKiAwLjg1LCBjeSArIGR5ICogcik7XG4gICAgICB9XG4gICAgICBnLmZpbGxUcmlhbmdsZShjeCArIHIgKiAwLjEyLCBjeSAtIHIgKiAwLjc1LCBjeCArIHIgKiAwLjQ0LCBjeSAtIHIgKiAwLjc1LCBjeCArIHIgKiAwLjI4LCBjeSArIHIgKiAwLjc1KTtcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgLy8gU2lsdmVyXG4gIGlmIChlcmEgPT09IDEpIHtcbiAgICBnLnN0cm9rZUNpcmNsZShjeCwgY3kgKyByICogMC4wOCwgciAqIDAuNjIpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKGN4LCBjeSArIHIgKiAwLjA4LCByICogMC4yNCk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyhjeCwgY3kgLSByICogMC44NSk7XG4gICAgZy5saW5lVG8oY3gsIGN5IC0gciAqIDAuNTgpO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuICB9IGVsc2UgaWYgKGVyYSA9PT0gMikge1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSAoTWF0aC5QSSAvIDMpICogaSAtIE1hdGguUEkgLyAyO1xuICAgICAgY29uc3QgcHggPSBjeCArIE1hdGguY29zKGEpICogciAqIDAuNzU7XG4gICAgICBjb25zdCBweSA9IGN5ICsgTWF0aC5zaW4oYSkgKiByICogMC43NTtcbiAgICAgIGlmIChpID09PSAwKSBnLm1vdmVUbyhweCwgcHkpO1xuICAgICAgZWxzZSBnLmxpbmVUbyhweCwgcHkpO1xuICAgIH1cbiAgICBnLmNsb3NlUGF0aCgpO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oY3ggLSByICogMC4zNSwgY3kpO1xuICAgIGcubGluZVRvKGN4ICsgciAqIDAuMzUsIGN5KTtcbiAgICBnLm1vdmVUbyhjeCwgY3kgLSByICogMC4zNSk7XG4gICAgZy5saW5lVG8oY3gsIGN5ICsgciAqIDAuMzUpO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuICB9IGVsc2Uge1xuICAgIC8vIE9wcG9zaW5nIGNoZXZyb25zICsgY2VudHJhbCB2ZXJ0aWNhbCB3ZWRnZVxuICAgIGcuZmlsbFRyaWFuZ2xlKGN4IC0gciAqIDAuODUsIGN5LCBjeCAtIHIgKiAwLjI2LCBjeSAtIHIgKiAwLjYyLCBjeCAtIHIgKiAwLjQsIGN5KTtcbiAgICBnLmZpbGxUcmlhbmdsZShjeCAtIHIgKiAwLjg1LCBjeSwgY3ggLSByICogMC4yNiwgY3kgKyByICogMC42MiwgY3ggLSByICogMC40LCBjeSk7XG4gICAgZy5maWxsVHJpYW5nbGUoY3ggKyByICogMC44NSwgY3ksIGN4ICsgciAqIDAuMjYsIGN5IC0gciAqIDAuNjIsIGN4ICsgciAqIDAuNCwgY3kpO1xuICAgIGcuZmlsbFRyaWFuZ2xlKGN4ICsgciAqIDAuODUsIGN5LCBjeCArIHIgKiAwLjI2LCBjeSArIHIgKiAwLjYyLCBjeCArIHIgKiAwLjQsIGN5KTtcbiAgICBnLmZpbGxUcmlhbmdsZShjeCAtIHIgKiAwLjE4LCBjeSAtIHIgKiAwLjcsIGN4ICsgciAqIDAuMTgsIGN5IC0gciAqIDAuNywgY3gsIGN5ICsgciAqIDAuNzgpO1xuICB9XG59XG5cbi8qKlxuICogRHJhd3MgYSBzaW5nbGUgY2FydmVkIHF1YW50aXR5IHdlZGdlICgxMCwgNSwgb3IgMSkgb250byBhIFBoYXNlciBHcmFwaGljcyBvYmplY3QuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBkcmF3Q2FydmVkV2VkZ2UoXG4gIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgdmFsdWU6IDEwIHwgNSB8IDEsXG4gIGN4OiBudW1iZXIsXG4gIGN5OiBudW1iZXIsXG4gIHNpemU6IG51bWJlcixcbiAgY29sb3IgPSAweDNiMWYwZVxuKTogdm9pZCB7XG4gIGNvbnN0IHMgPSBzaXplO1xuICBnLmZpbGxTdHlsZShjb2xvciwgMC45Mik7XG4gIGlmICh2YWx1ZSA9PT0gMTApIHtcbiAgICAvLyBDb3JuZXIgY2hldnJvbiB3ZWRnZSAoV2lua2VsaGFrZW4pXG4gICAgZy5maWxsVHJpYW5nbGUoY3ggLSBzICogMC41MiwgY3ksIGN4ICsgcyAqIDAuNDIsIGN5IC0gcyAqIDAuNTYsIGN4ICsgcyAqIDAuMDgsIGN5KTtcbiAgICBnLmZpbGxUcmlhbmdsZShjeCAtIHMgKiAwLjUyLCBjeSwgY3ggKyBzICogMC40MiwgY3kgKyBzICogMC41NiwgY3ggKyBzICogMC4wOCwgY3kpO1xuICB9IGVsc2UgaWYgKHZhbHVlID09PSA1KSB7XG4gICAgLy8gMyBvdmVyIDIgbWluaS13ZWRnZXNcbiAgICBjb25zdCB3ID0gcyAqIDAuMjY7XG4gICAgY29uc3QgaCA9IHMgKiAwLjQyO1xuICAgIGZvciAoY29uc3QgZHggb2YgWy0wLjM0LCAwLCAwLjM0XSkge1xuICAgICAgZy5maWxsVHJpYW5nbGUoY3ggKyBkeCAqIHMgLSB3IC8gMiwgY3kgLSBoLCBjeCArIGR4ICogcyArIHcgLyAyLCBjeSAtIGgsIGN4ICsgZHggKiBzLCBjeSAtIDEpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGR4IG9mIFstMC4xOCwgMC4xOF0pIHtcbiAgICAgIGcuZmlsbFRyaWFuZ2xlKGN4ICsgZHggKiBzIC0gdyAvIDIsIGN5ICsgMiwgY3ggKyBkeCAqIHMgKyB3IC8gMiwgY3kgKyAyLCBjeCArIGR4ICogcywgY3kgKyBoICsgMSk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIC8vIFZlcnRpY2FsIHJlZWQgd2VkZ2VcbiAgICBnLmZpbGxUcmlhbmdsZShjeCAtIHMgKiAwLjI2LCBjeSAtIHMgKiAwLjU0LCBjeCArIHMgKiAwLjI2LCBjeSAtIHMgKiAwLjU0LCBjeCwgY3kgKyBzICogMC41Nik7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFNFQVNPTlMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHR5cGUgeyBHYW1lQ29udHJvbGxlciwgVG9hc3RQYXlsb2FkIH0gZnJvbSAnLi9nYW1lQ29udHJvbGxlcic7XG5pbXBvcnQgeyBDT01NT0RJVElFUywgQ09NTU9ESVRZX09SREVSLCBnZXRDb21tb2RpdHlTdmcsIGdldFdlZGdlU3ZnIH0gZnJvbSAnLi9nbHlwaHMnO1xuaW1wb3J0IHR5cGUgeyBDb21tb2RpdHlJZCwgR2FtZVN0YXRlU25hcHNob3QsIFdyaXRpbmdFcmEgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEdhbWVVSSB7XG4gIHByaXZhdGUgY29udHJvbGxlcjogR2FtZUNvbnRyb2xsZXI7XG4gIHByaXZhdGUgaXNUb3VjaERldmljZTogYm9vbGVhbjtcbiAgcHJpdmF0ZSBnbHlwaEtleU9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIC8vIENhY2hlZCBET00gbm9kZXNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXJ0QnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRCYXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1hbmlmZXN0UGFuZWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRvb2xiYXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsQmFja2Ryb3A6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsQ29udGVudDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdG9hc3RFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ2x5cGhEcmF3ZXI6IEhUTUxFbGVtZW50O1xuXG4gIC8vIEhVRCBlbGVtZW50c1xuICBwcml2YXRlIGh1ZFNlYXNvbjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkQmFybGV5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRXb29sOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRTaWx2ZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZFJlcFZhbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkUmVwRmlsbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkVGVtcGxlVmFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRUZW1wbGVGaWxsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtdXRlQnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBrZXlCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIC8vIE1hbmlmZXN0IGVsZW1lbnRzXG4gIHByaXZhdGUgbWFuaWZlc3RDYXJhdmFuOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtYW5pZmVzdE1lcmNoYW50OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBtYW5pZmVzdFRpbWVyVGV4dDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbWFuaWZlc3RUaW1lckZpbGw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1hbmlmZXN0TGlzdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbWFuaWZlc3REZWNyZWVUYWc6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1hbmlmZXN0SGludDogSFRNTEVsZW1lbnQ7XG5cbiAgLy8gVG9vbGJhciBidXR0b25zXG4gIHByaXZhdGUgY29tbW9kaXR5QnRuczogUmVjb3JkPENvbW1vZGl0eUlkLCBIVE1MQnV0dG9uRWxlbWVudD47XG4gIHByaXZhdGUgd2VkZ2VCdG5zOiBSZWNvcmQ8MTAgfCA1IHwgMSwgSFRNTEJ1dHRvbkVsZW1lbnQ+O1xuICBwcml2YXRlIHNtb290aEJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZGVjcmVlQnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzZWFsQnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGxhc3RQaGFzZUtleSA9ICcnO1xuXG4gIGNvbnN0cnVjdG9yKGNvbnRyb2xsZXI6IEdhbWVDb250cm9sbGVyKSB7XG4gICAgdGhpcy5jb250cm9sbGVyID0gY29udHJvbGxlcjtcbiAgICB0aGlzLmlzVG91Y2hEZXZpY2UgPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMgPz8gZmFsc2U7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IHRoaXMucmVxKCcjdGl0bGUtb3ZlcmxheScpO1xuICAgIHRoaXMuc3RhcnRCdG4gPSB0aGlzLnJlcSgnI3N0YXJ0LWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuaHVkQmFyID0gdGhpcy5yZXEoJyNodWQtYmFyJyk7XG4gICAgdGhpcy5tYW5pZmVzdFBhbmVsID0gdGhpcy5yZXEoJyNtYW5pZmVzdC1wYW5lbCcpO1xuICAgIHRoaXMudG9vbGJhciA9IHRoaXMucmVxKCcjc3R5bHVzLXRvb2xiYXInKTtcbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AgPSB0aGlzLnJlcSgnI21vZGFsLWJhY2tkcm9wJyk7XG4gICAgdGhpcy5tb2RhbENvbnRlbnQgPSB0aGlzLnJlcSgnI21vZGFsLWNvbnRlbnQnKTtcbiAgICB0aGlzLnRvYXN0RWwgPSB0aGlzLnJlcSgnI3RvYXN0LWJhbm5lcicpO1xuICAgIHRoaXMuZ2x5cGhEcmF3ZXIgPSB0aGlzLnJlcSgnI2dseXBoLWRyYXdlcicpO1xuXG4gICAgdGhpcy5odWRTZWFzb24gPSB0aGlzLnJlcSgnI2h1ZC1zZWFzb24nKTtcbiAgICB0aGlzLmh1ZEJhcmxleSA9IHRoaXMucmVxKCcjaHVkLWJhcmxleScpO1xuICAgIHRoaXMuaHVkV29vbCA9IHRoaXMucmVxKCcjaHVkLXdvb2wnKTtcbiAgICB0aGlzLmh1ZFNpbHZlciA9IHRoaXMucmVxKCcjaHVkLXNpbHZlcicpO1xuICAgIHRoaXMuaHVkUmVwVmFsID0gdGhpcy5yZXEoJyNodWQtcmVwLXZhbCcpO1xuICAgIHRoaXMuaHVkUmVwRmlsbCA9IHRoaXMucmVxKCcjaHVkLXJlcC1maWxsJyk7XG4gICAgdGhpcy5odWRUZW1wbGVWYWwgPSB0aGlzLnJlcSgnI2h1ZC10ZW1wbGUtdmFsJyk7XG4gICAgdGhpcy5odWRUZW1wbGVGaWxsID0gdGhpcy5yZXEoJyNodWQtdGVtcGxlLWZpbGwnKTtcbiAgICB0aGlzLm11dGVCdG4gPSB0aGlzLnJlcSgnI2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5rZXlCdG4gPSB0aGlzLnJlcSgnI2J0bi1nbHlwaC1rZXknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMubWFuaWZlc3RDYXJhdmFuID0gdGhpcy5yZXEoJyNtYW5pZmVzdC1jYXJhdmFuJyk7XG4gICAgdGhpcy5tYW5pZmVzdE1lcmNoYW50ID0gdGhpcy5yZXEoJyNtYW5pZmVzdC1tZXJjaGFudCcpO1xuICAgIHRoaXMubWFuaWZlc3RUaW1lclRleHQgPSB0aGlzLnJlcSgnI21hbmlmZXN0LXRpbWVyLXRleHQnKTtcbiAgICB0aGlzLm1hbmlmZXN0VGltZXJGaWxsID0gdGhpcy5yZXEoJyNtYW5pZmVzdC10aW1lci1maWxsJyk7XG4gICAgdGhpcy5tYW5pZmVzdExpc3QgPSB0aGlzLnJlcSgnI21hbmlmZXN0LWxpc3QnKTtcbiAgICB0aGlzLm1hbmlmZXN0RGVjcmVlVGFnID0gdGhpcy5yZXEoJyNtYW5pZmVzdC1kZWNyZWUtdGFnJyk7XG4gICAgdGhpcy5tYW5pZmVzdEhpbnQgPSB0aGlzLnJlcSgnI21hbmlmZXN0LWhpbnQnKTtcblxuICAgIHRoaXMuY29tbW9kaXR5QnRucyA9IHtcbiAgICAgIGJhcmxleTogdGhpcy5yZXEoJyNidG4tY29tbS1iYXJsZXknKSBhcyBIVE1MQnV0dG9uRWxlbWVudCxcbiAgICAgIHdvb2w6IHRoaXMucmVxKCcjYnRuLWNvbW0td29vbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50LFxuICAgICAgc2lsdmVyOiB0aGlzLnJlcSgnI2J0bi1jb21tLXNpbHZlcicpIGFzIEhUTUxCdXR0b25FbGVtZW50LFxuICAgIH07XG4gICAgdGhpcy53ZWRnZUJ0bnMgPSB7XG4gICAgICAxMDogdGhpcy5yZXEoJyNidG4td2VkZ2UtMTAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudCxcbiAgICAgIDU6IHRoaXMucmVxKCcjYnRuLXdlZGdlLTUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudCxcbiAgICAgIDE6IHRoaXMucmVxKCcjYnRuLXdlZGdlLTEnKSBhcyBIVE1MQnV0dG9uRWxlbWVudCxcbiAgICB9O1xuICAgIHRoaXMuc21vb3RoQnRuID0gdGhpcy5yZXEoJyNidG4tc21vb3RoJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5kZWNyZWVCdG4gPSB0aGlzLnJlcSgnI2J0bi1kZWNyZWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLnNlYWxCdG4gPSB0aGlzLnJlcSgnI2J0bi1zZWFsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnJlbmRlcldlZGdlSWNvbnMoKTtcbiAgICB0aGlzLnJlbmRlckdseXBoRHJhd2VyKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0UmVhZHkocmVhZHk6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnN0YXJ0QnRuLmRpc2FibGVkID0gIXJlYWR5O1xuICAgIHRoaXMuc3RhcnRCdG4udGV4dENvbnRlbnQgPSByZWFkeSA/ICdCRUdJTiBTQ1JJQklORycgOiAnUFJFUEFSSU5HIENMQVkuLi4nO1xuICB9XG5cbiAgcHJpdmF0ZSByZXEoc2VsZWN0b3I6IHN0cmluZyk6IEhUTUxFbGVtZW50IHtcbiAgICBjb25zdCBlbCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3Ioc2VsZWN0b3IpO1xuICAgIGlmICghZWwpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyByZXF1aXJlZCBVSSBlbGVtZW50OiAke3NlbGVjdG9yfWApO1xuICAgIHJldHVybiBlbCBhcyBIVE1MRWxlbWVudDtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEFjdGlvbiA9ICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnN0YXJ0QnRuLmRpc2FibGVkKSByZXR1cm47XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuY29udHJvbGxlci5zdGFydE5ld0dhbWUoKTtcbiAgICB9O1xuXG4gICAgdGhpcy5zdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHN0YXJ0QWN0aW9uKTtcblxuICAgIC8vIEFsbG93IHRhcHBpbmcgYW55d2hlcmUgb24gdGl0bGUgYmFja2Ryb3AgdG8gc3RhcnQgY2xlYW5seVxuICAgIHRoaXMudGl0bGVPdmVybGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gdGhpcy50aXRsZU92ZXJsYXkpIHN0YXJ0QWN0aW9uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLm11dGVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG11dGVkID0gZ2FtZUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMubXV0ZUJ0bi50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdBdWRpbyc7XG4gICAgICB0aGlzLm11dGVCdG4uc2V0QXR0cmlidXRlKCdhcmlhLXByZXNzZWQnLCBTdHJpbmcobXV0ZWQpKTtcbiAgICB9KTtcblxuICAgIHRoaXMua2V5QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5nbHlwaEtleU9wZW4gPSAhdGhpcy5nbHlwaEtleU9wZW47XG4gICAgICB0aGlzLmdseXBoRHJhd2VyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICF0aGlzLmdseXBoS2V5T3Blbik7XG4gICAgICB0aGlzLmtleUJ0bi5zZXRBdHRyaWJ1dGUoJ2FyaWEtZXhwYW5kZWQnLCBTdHJpbmcodGhpcy5nbHlwaEtleU9wZW4pKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGNsb3NlRHJhd2VyQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI2J0bi1jbG9zZS1kcmF3ZXInKTtcbiAgICBjbG9zZURyYXdlckJ0bj8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmdseXBoS2V5T3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5nbHlwaERyYXdlci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMua2V5QnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1leHBhbmRlZCcsICdmYWxzZScpO1xuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCBjb21tIG9mIENPTU1PRElUWV9PUkRFUikge1xuICAgICAgdGhpcy5jb21tb2RpdHlCdG5zW2NvbW1dLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBnYW1lQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5jb250cm9sbGVyLnN0YW1wQ29tbW9kaXR5KGNvbW0pO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCB2YWwgb2YgWzEwLCA1LCAxXSBhcyBjb25zdCkge1xuICAgICAgdGhpcy53ZWRnZUJ0bnNbdmFsXS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgZ2FtZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuY29udHJvbGxlci5zdGFtcFdlZGdlKHZhbCk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLnNtb290aEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY29udHJvbGxlci5jbGVhckFjdGl2ZVJvdygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5kZWNyZWVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNvbnRyb2xsZXIuc3RhbXBEZWNyZWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2VhbEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY29udHJvbGxlci5zZWFsQW5kRGlzcGF0Y2goKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3Igc25hcHB5IGRlc2t0b3AgcGxheVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGNvbnN0IHN0ID0gdGhpcy5jb250cm9sbGVyLmdldFN0YXRlKCk7XG4gICAgICBpZiAoc3Quc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIGlmIChlLmNvZGUgPT09ICdFbnRlcicgfHwgZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHN0YXJ0QWN0aW9uKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAoc3Quc2NyZWVuID09PSAncGxheWluZycgJiYgc3QucGhhc2UgPT09ICdsZWRnZXInKSB7XG4gICAgICAgIGlmIChlLmtleSA9PT0gJzEnKSB0aGlzLmNvbnRyb2xsZXIuc3RhbXBDb21tb2RpdHkoJ2JhcmxleScpO1xuICAgICAgICBlbHNlIGlmIChlLmtleSA9PT0gJzInKSB0aGlzLmNvbnRyb2xsZXIuc3RhbXBDb21tb2RpdHkoJ3dvb2wnKTtcbiAgICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICczJykgdGhpcy5jb250cm9sbGVyLnN0YW1wQ29tbW9kaXR5KCdzaWx2ZXInKTtcbiAgICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICdxJyB8fCBlLmtleSA9PT0gJ1EnKSB0aGlzLmNvbnRyb2xsZXIuc3RhbXBXZWRnZSgxMCk7XG4gICAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAndycgfHwgZS5rZXkgPT09ICdXJykgdGhpcy5jb250cm9sbGVyLnN0YW1wV2VkZ2UoNSk7XG4gICAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnZScgfHwgZS5rZXkgPT09ICdFJykgdGhpcy5jb250cm9sbGVyLnN0YW1wV2VkZ2UoMSk7XG4gICAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnQmFja3NwYWNlJyB8fCBlLmtleSA9PT0gJ0RlbGV0ZScpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5jb250cm9sbGVyLmNsZWFyQWN0aXZlUm93KCk7XG4gICAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdkJyB8fCBlLmtleSA9PT0gJ0QnKSB7XG4gICAgICAgICAgdGhpcy5jb250cm9sbGVyLnN0YW1wRGVjcmVlKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdUYWInKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHRoaXMuY29udHJvbGxlci5zZWxlY3RSb3coKHN0LmFjdGl2ZVJvd0luZGV4ICsgMSkgJSAzKTtcbiAgICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VudGVyJykge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLmNvbnRyb2xsZXIuc2VhbEFuZERpc3BhdGNoKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyV2VkZ2VJY29ucygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHZhbCBvZiBbMTAsIDUsIDFdIGFzIGNvbnN0KSB7XG4gICAgICBjb25zdCBpY29uSG9zdCA9IHRoaXMud2VkZ2VCdG5zW3ZhbF0ucXVlcnlTZWxlY3RvcignLmJ0bi1nbHlwaCcpO1xuICAgICAgaWYgKGljb25Ib3N0KSB7XG4gICAgICAgIGljb25Ib3N0LmlubmVySFRNTCA9IGdldFdlZGdlU3ZnKHZhbCwgMjQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyR2x5cGhEcmF3ZXIoKTogdm9pZCB7XG4gICAgY29uc3QgYm9keSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNnbHlwaC1kcmF3ZXItYm9keScpO1xuICAgIGlmICghYm9keSkgcmV0dXJuO1xuICAgIGNvbnN0IHJvd3NIdG1sID0gQ09NTU9ESVRZX09SREVSLm1hcCgoY29tbSkgPT4ge1xuICAgICAgY29uc3QgbWV0YSA9IENPTU1PRElUSUVTW2NvbW1dO1xuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImdseXBoLWtleS1yb3dcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2x5cGgta2V5LW5hbWVcIj5cbiAgICAgICAgICAgIDxpbWcgc3JjPVwiJHttZXRhLnRva2VuUGF0aH1cIiBhbHQ9XCIke21ldGEubGFiZWx9XCIgY2xhc3M9XCJtaW5pLXRva2VuXCIvPlxuICAgICAgICAgICAgPHNwYW4+JHttZXRhLmxhYmVsfSA8c21hbGw+KCR7bWV0YS5zdW1lcmlhbk5hbWV9KTwvc21hbGw+PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJnbHlwaC1rZXktZXJhc1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImVyYS1jaGlwXCI+PHNwYW4gY2xhc3M9XCJlcmEtdGFnXCI+STwvc3Bhbj4ke2dldENvbW1vZGl0eVN2Zyhjb21tLCAxLCAyOCl9PC9kaXY+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImVyYS1hcnJvd1wiPlx1MjE5Mjwvc3Bhbj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJlcmEtY2hpcFwiPjxzcGFuIGNsYXNzPVwiZXJhLXRhZ1wiPklJPC9zcGFuPiR7Z2V0Q29tbW9kaXR5U3ZnKGNvbW0sIDIsIDI4KX08L2Rpdj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXJhLWFycm93XCI+XHUyMTkyPC9zcGFuPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImVyYS1jaGlwXCI+PHNwYW4gY2xhc3M9XCJlcmEtdGFnXCI+SUlJPC9zcGFuPiR7Z2V0Q29tbW9kaXR5U3ZnKGNvbW0sIDMsIDI4KX08L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH0pLmpvaW4oJycpO1xuXG4gICAgYm9keS5pbm5lckhUTUwgPSBgXG4gICAgICAke3Jvd3NIdG1sfVxuICAgICAgPGRpdiBjbGFzcz1cImdseXBoLWtleS13ZWRnZXNcIj5cbiAgICAgICAgPHNwYW4+PHN0cm9uZz5RdWFudGl0eSBXZWRnZXM6PC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cIndlZGdlLWxlZ2VuZFwiPiR7Z2V0V2VkZ2VTdmcoMTAsIDIwKX0gPSAxMDwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ3ZWRnZS1sZWdlbmRcIj4ke2dldFdlZGdlU3ZnKDUsIDIwKX0gPSA1PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cIndlZGdlLWxlZ2VuZFwiPiR7Z2V0V2VkZ2VTdmcoMSwgMjApfSA9IDE8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHVibGljIHNob3dUb2FzdChwYXlsb2FkOiBUb2FzdFBheWxvYWQpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0RWwudGV4dENvbnRlbnQgPSBwYXlsb2FkLm1lc3NhZ2U7XG4gICAgdGhpcy50b2FzdEVsLmNsYXNzTmFtZSA9IGB0b2FzdC1iYW5uZXIgdG9hc3QtJHtwYXlsb2FkLnRvbmV9YDtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVvdXQpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZW91dCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9LCAzMjAwKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc3RhdGU6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gMS4gVG9nZ2xlIHByaW1hcnkgc2NyZWVuIGxheWVyc1xuICAgIGNvbnN0IGlzVGl0bGUgPSBzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc3RhdGUuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgaXNMZWRnZXIgPSBpc1BsYXlpbmcgJiYgc3RhdGUucGhhc2UgPT09ICdsZWRnZXInO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMuaHVkQmFyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuICAgIHRoaXMubWFuaWZlc3RQYW5lbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNMZWRnZXIpO1xuICAgIHRoaXMudG9vbGJhci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNMZWRnZXIpO1xuXG4gICAgLy8gMi4gVXBkYXRlIEhVRCBjb3VudGVyc1xuICAgIGlmICghaXNUaXRsZSkge1xuICAgICAgY29uc3Qgc2Vhc29uID0gU0VBU09OU1tzdGF0ZS5zZWFzb25JbmRleF07XG4gICAgICBjb25zdCBkcm91Z2h0VGFnID0gc2Vhc29uPy5pc0Ryb3VnaHQgPyAnIFx1MDBCNyBEUk9VR0hUJyA6ICcnO1xuICAgICAgdGhpcy5odWRTZWFzb24udGV4dENvbnRlbnQgPSBgUyR7c3RhdGUuc2Vhc29uTnVtYmVyfSBcdTAwQjcgJHtNYXRoLm1pbihzdGF0ZS5jYXJhdmFuSW5kZXggKyAxLCBzdGF0ZS5jYXJhdmFuc0luU2Vhc29uKX0vJHtzdGF0ZS5jYXJhdmFuc0luU2Vhc29ufSR7ZHJvdWdodFRhZ31gO1xuICAgICAgdGhpcy5odWRCYXJsZXkudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUucmVzZXJ2ZXMuYmFybGV5KTtcbiAgICAgIHRoaXMuaHVkV29vbC50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5yZXNlcnZlcy53b29sKTtcbiAgICAgIHRoaXMuaHVkU2lsdmVyLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnJlc2VydmVzLnNpbHZlcik7XG5cbiAgICAgIHRoaXMuaHVkUmVwVmFsLnRleHRDb250ZW50ID0gYCR7c3RhdGUucmVwdXRhdGlvbn0lYDtcbiAgICAgIHRoaXMuaHVkUmVwRmlsbC5zdHlsZS53aWR0aCA9IGAke3N0YXRlLnJlcHV0YXRpb259JWA7XG4gICAgICB0aGlzLmh1ZFJlcEZpbGwuZGF0YXNldC5sZXZlbCA9IHN0YXRlLnJlcHV0YXRpb24gPCAzNSA/ICdsb3cnIDogc3RhdGUucmVwdXRhdGlvbiA+PSA3NSA/ICdoaWdoJyA6ICdtaWQnO1xuXG4gICAgICB0aGlzLmh1ZFRlbXBsZVZhbC50ZXh0Q29udGVudCA9IGAke3N0YXRlLnRlbXBsZVByb2dyZXNzfSVgO1xuICAgICAgdGhpcy5odWRUZW1wbGVGaWxsLnN0eWxlLndpZHRoID0gYCR7c3RhdGUudGVtcGxlUHJvZ3Jlc3N9JWA7XG5cbiAgICAgIHRoaXMubXV0ZUJ0bi50ZXh0Q29udGVudCA9IGdhbWVBdWRpby5pc011dGVkKCkgPyAnTXV0ZWQnIDogJ0F1ZGlvJztcbiAgICB9XG5cbiAgICAvLyAzLiBVcGRhdGUgTWFuaWZlc3QgU2xpcCAmIFN0eWx1cyBUb29sYmFyIHdoZW4gaW4gbWFpbiBsZWRnZXIgcGhhc2VcbiAgICBpZiAoaXNMZWRnZXIgJiYgc3RhdGUuY3VycmVudE1hbmlmZXN0KSB7XG4gICAgICBjb25zdCBtID0gc3RhdGUuY3VycmVudE1hbmlmZXN0O1xuICAgICAgdGhpcy5tYW5pZmVzdENhcmF2YW4udGV4dENvbnRlbnQgPSBtLmNhcmF2YW5OYW1lO1xuICAgICAgdGhpcy5tYW5pZmVzdE1lcmNoYW50LnRleHRDb250ZW50ID0gbS5tZXJjaGFudE5hbWU7XG5cbiAgICAgIGNvbnN0IHNlY3MgPSBNYXRoLmNlaWwoc3RhdGUuY2FyYXZhblRpbWVSZW1haW5pbmcpO1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCAoc3RhdGUuY2FyYXZhblRpbWVSZW1haW5pbmcgLyBzdGF0ZS5jYXJhdmFuVGltZVRvdGFsKSAqIDEwMCkpO1xuICAgICAgdGhpcy5tYW5pZmVzdFRpbWVyVGV4dC50ZXh0Q29udGVudCA9IGAke3NlY3N9c2A7XG4gICAgICB0aGlzLm1hbmlmZXN0VGltZXJGaWxsLnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuICAgICAgdGhpcy5tYW5pZmVzdFRpbWVyRmlsbC5kYXRhc2V0LnVyZ2VuY3kgPSBzZWNzIDw9IDggPyAnY3JpdGljYWwnIDogc2VjcyA8PSAxNiA/ICd3YXJuJyA6ICdvayc7XG5cbiAgICAgIHRoaXMubWFuaWZlc3REZWNyZWVUYWcuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIW0ucmVxdWlyZXNEZWNyZWUpO1xuICAgICAgdGhpcy5tYW5pZmVzdERlY3JlZVRhZy5jbGFzc0xpc3QudG9nZ2xlKCdzdGFtcGVkJywgQm9vbGVhbihtLnJlcXVpcmVzRGVjcmVlICYmIHN0YXRlLmRlY3JlZVN0YW1wZWQpKTtcbiAgICAgIHRoaXMubWFuaWZlc3REZWNyZWVUYWcudGV4dENvbnRlbnQgPSBzdGF0ZS5kZWNyZWVTdGFtcGVkXG4gICAgICAgID8gJ1x1MjcxMyBSb3lhbCBEcm91Z2h0IERlY3JlZSBTdGFtcGVkJ1xuICAgICAgICA6ICdcdTI2MDUgUmVxdWlyZXMgUm95YWwgRGVjcmVlIFN0YW1wJztcblxuICAgICAgLy8gQnVpbGQgbWFuaWZlc3Qgcm93cyB3aXRoIGxpdmUgbWF0Y2ggaW5kaWNhdG9yXG4gICAgICBjb25zdCByZWNvcmRlZDogUmVjb3JkPENvbW1vZGl0eUlkLCBudW1iZXI+ID0geyBiYXJsZXk6IDAsIHdvb2w6IDAsIHNpbHZlcjogMCB9O1xuICAgICAgZm9yIChjb25zdCByIG9mIHN0YXRlLnJvd3MpIHtcbiAgICAgICAgaWYgKHIuY29tbW9kaXR5KSB7XG4gICAgICAgICAgcmVjb3JkZWRbci5jb21tb2RpdHldICs9IHIudGVucyAqIDEwICsgci5maXZlcyAqIDUgKyByLm9uZXM7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgdGhpcy5tYW5pZmVzdExpc3QuaW5uZXJIVE1MID0gbS5pdGVtc1xuICAgICAgICAubWFwKChpdGVtKSA9PiB7XG4gICAgICAgICAgY29uc3QgbWV0YSA9IENPTU1PRElUSUVTW2l0ZW0uY29tbW9kaXR5XTtcbiAgICAgICAgICBjb25zdCBtYXRjaGVkID0gcmVjb3JkZWRbaXRlbS5jb21tb2RpdHldID09PSBpdGVtLmFtb3VudDtcbiAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1hbmlmZXN0LWl0ZW0gJHttYXRjaGVkID8gJ2lzLW1hdGNoZWQnIDogJyd9XCI+XG4gICAgICAgICAgICAgIDxpbWcgc3JjPVwiJHttZXRhLnRva2VuUGF0aH1cIiBhbHQ9XCIke21ldGEubGFiZWx9XCIgY2xhc3M9XCJtYW5pZmVzdC10b2tlblwiLz5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1hbmlmZXN0LWl0ZW0taW5mb1wiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWFuaWZlc3QtaXRlbS1uYW1lXCI+JHttZXRhLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1hbmlmZXN0LWl0ZW0tc3ViXCI+JHttZXRhLnN1bWVyaWFuTmFtZX08L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWFuaWZlc3QtaXRlbS1xdHlcIj4ke2l0ZW0uYW1vdW50fTwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgYDtcbiAgICAgICAgfSlcbiAgICAgICAgLmpvaW4oJycpO1xuXG4gICAgICB0aGlzLm1hbmlmZXN0SGludC50ZXh0Q29udGVudCA9IHRoaXMuaXNUb3VjaERldmljZVxuICAgICAgICA/ICdUYXAgY2xheSByb3cgXHUwMEI3IFN0YW1wIHNpZ24gKyB3ZWRnZXMgXHUwMEI3IFNlYWwnXG4gICAgICAgIDogJ0NsaWNrIGNsYXkgcm93IChUYWIpIFx1MDBCNyBLZXlzIDEtMywgUS9XL0UgXHUwMEI3IEVudGVyIHRvIFNlYWwnO1xuXG4gICAgICAvLyBVcGRhdGUgY29tbW9kaXR5IGJ1dHRvbiBnbHlwaHMgZm9yIGN1cnJlbnQgd3JpdGluZyBlcmFcbiAgICAgIGNvbnN0IGFjdGl2ZVJvdyA9IHN0YXRlLnJvd3Nbc3RhdGUuYWN0aXZlUm93SW5kZXhdO1xuICAgICAgZm9yIChjb25zdCBjb21tIG9mIENPTU1PRElUWV9PUkRFUikge1xuICAgICAgICBjb25zdCBidG4gPSB0aGlzLmNvbW1vZGl0eUJ0bnNbY29tbV07XG4gICAgICAgIGNvbnN0IGdseXBoSG9zdCA9IGJ0bi5xdWVyeVNlbGVjdG9yKCcuYnRuLWdseXBoJyk7XG4gICAgICAgIGlmIChnbHlwaEhvc3QgJiYgZ2x5cGhIb3N0LmdldEF0dHJpYnV0ZSgnZGF0YS1lcmEnKSAhPT0gU3RyaW5nKHN0YXRlLmVyYSkpIHtcbiAgICAgICAgICBnbHlwaEhvc3QuaW5uZXJIVE1MID0gZ2V0Q29tbW9kaXR5U3ZnKGNvbW0sIHN0YXRlLmVyYSwgMjYpO1xuICAgICAgICAgIGdseXBoSG9zdC5zZXRBdHRyaWJ1dGUoJ2RhdGEtZXJhJywgU3RyaW5nKHN0YXRlLmVyYSkpO1xuICAgICAgICB9XG4gICAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUtc3RhbXAnLCBhY3RpdmVSb3c/LmNvbW1vZGl0eSA9PT0gY29tbSk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuZGVjcmVlQnRuLmNsYXNzTGlzdC50b2dnbGUoJ2xvY2tlZCcsICFzdGF0ZS5kZWNyZWVVbmxvY2tlZCk7XG4gICAgICB0aGlzLmRlY3JlZUJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUtZGVjcmVlJywgc3RhdGUuZGVjcmVlU3RhbXBlZCk7XG4gICAgICB0aGlzLmRlY3JlZUJ0bi5xdWVyeVNlbGVjdG9yKCcuYnRuLWxhYmVsJykhLnRleHRDb250ZW50ID0gc3RhdGUuZGVjcmVlVW5sb2NrZWRcbiAgICAgICAgPyBzdGF0ZS5kZWNyZWVTdGFtcGVkXG4gICAgICAgICAgPyAnU3RhbXBlZCdcbiAgICAgICAgICA6ICdEZWNyZWUnXG4gICAgICAgIDogJ0xvY2tlZCc7XG4gICAgfVxuXG4gICAgLy8gNC4gUmVuZGVyIGNvbnRleHR1YWwgbW9kYWxzIChFdm9sdXRpb24sIEFyYml0cmF0aW9uLCBSYXRpb25pbmcsIFNlYXNvbiBFbmQsIEdhbWUgT3ZlcilcbiAgICBjb25zdCBtb2RhbEtleSA9IHRoaXMuY29tcHV0ZU1vZGFsS2V5KHN0YXRlKTtcbiAgICBpZiAobW9kYWxLZXkgIT09IHRoaXMubGFzdFBoYXNlS2V5KSB7XG4gICAgICB0aGlzLmxhc3RQaGFzZUtleSA9IG1vZGFsS2V5O1xuICAgICAgdGhpcy5yZW5kZXJNb2RhbChzdGF0ZSk7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiBzdGF0ZS5waGFzZSA9PT0gJ2FyYml0cmF0aW9uJyAmJiBzdGF0ZS5hcmJpdHJhdGlvbikge1xuICAgICAgLy8gTGlnaHR3ZWlnaHQgdGltZXIgYmFyIHVwZGF0ZSBpbnNpZGUgYXJiaXRyYXRpb24gbW9kYWxcbiAgICAgIGNvbnN0IGZpbGwgPSB0aGlzLm1vZGFsQ29udGVudC5xdWVyeVNlbGVjdG9yKCcjYXJiLXRpbWVyLWZpbGwnKSBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG4gICAgICBjb25zdCB0eHQgPSB0aGlzLm1vZGFsQ29udGVudC5xdWVyeVNlbGVjdG9yKCcjYXJiLXRpbWVyLXRleHQnKSBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG4gICAgICBpZiAoZmlsbCAmJiB0eHQpIHtcbiAgICAgICAgY29uc3QgcGN0ID0gTWF0aC5tYXgoMCwgKHN0YXRlLmFyYml0cmF0aW9uLnRpbWVSZW1haW5pbmdTZWMgLyBzdGF0ZS5hcmJpdHJhdGlvbi50aW1lTGltaXRTZWMpICogMTAwKTtcbiAgICAgICAgZmlsbC5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcbiAgICAgICAgdHh0LnRleHRDb250ZW50ID0gYCR7TWF0aC5jZWlsKHN0YXRlLmFyYml0cmF0aW9uLnRpbWVSZW1haW5pbmdTZWMpfXNgO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgc3RhdGUucGhhc2UgPT09ICdyYXRpb25pbmcnICYmIHN0YXRlLnJhdGlvbmluZykge1xuICAgICAgdGhpcy51cGRhdGVSYXRpb25pbmdNb2RhbFZhbHVlcyhzdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlTW9kYWxLZXkoc3RhdGU6IEdhbWVTdGF0ZVNuYXBzaG90KTogc3RyaW5nIHtcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSByZXR1cm4gJ25vbmUnO1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHJldHVybiBgZ2FtZW92ZXJfJHtzdGF0ZS52aWN0b3J5fV8ke3N0YXRlLnNjb3JlfWA7XG4gICAgaWYgKHN0YXRlLnBoYXNlID09PSAnbGVkZ2VyJykgcmV0dXJuICdub25lJztcbiAgICBpZiAoc3RhdGUucGhhc2UgPT09ICdldm9sdXRpb24nKSByZXR1cm4gYGV2b18ke3N0YXRlLnNlYXNvbkluZGV4fWA7XG4gICAgaWYgKHN0YXRlLnBoYXNlID09PSAnYXJiaXRyYXRpb24nKSByZXR1cm4gYGFyYl8ke3N0YXRlLmFyYml0cmF0aW9uPy5tZXJjaGFudE5hbWV9XyR7c3RhdGUuc3RhdHMuZGlzcHV0ZXNUb3RhbH1gO1xuICAgIGlmIChzdGF0ZS5waGFzZSA9PT0gJ3JhdGlvbmluZycpIHJldHVybiBgcmF0XyR7c3RhdGUuc2Vhc29uSW5kZXh9YDtcbiAgICBpZiAoc3RhdGUucGhhc2UgPT09ICdzZWFzb25fZW5kJykgcmV0dXJuIGBlbmRfJHtzdGF0ZS5zZWFzb25JbmRleH1gO1xuICAgIHJldHVybiAnbm9uZSc7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck1vZGFsKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgfHwgKHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHN0YXRlLnBoYXNlID09PSAnbGVkZ2VyJykpIHtcbiAgICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMubW9kYWxDb250ZW50LmlubmVySFRNTCA9ICcnO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIGNvbnN0IGFjY3VyYWN5ID1cbiAgICAgICAgc3RhdGUuc3RhdHMubWFuaWZlc3RzVG90YWwgPiAwXG4gICAgICAgICAgPyBNYXRoLnJvdW5kKChzdGF0ZS5zdGF0cy5tYW5pZmVzdHNQZXJmZWN0IC8gc3RhdGUuc3RhdHMubWFuaWZlc3RzVG90YWwpICogMTAwKVxuICAgICAgICAgIDogMTAwO1xuICAgICAgdGhpcy5tb2RhbENvbnRlbnQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZCAke3N0YXRlLnZpY3RvcnkgPyAnbW9kYWwtdmljdG9yeScgOiAnbW9kYWwtZGVmZWF0J31cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZXllYnJvd1wiPiR7c3RhdGUudmljdG9yeSA/ICdaSUdHVVJBVCBERURJQ0FURUQnIDogJ1RFTVBMRSBMRURHRVIgQ0xPU0VEJ308L2Rpdj5cbiAgICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7c3RhdGUudmljdG9yeSA/ICdNYXN0ZXIgU2NyaWJlIG9mIFVydWshJyA6ICdDb25zdHJ1Y3Rpb24gU3RhbGxlZCd9PC9oMj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWRlc2NcIj4ke3N0YXRlLmVuZFJlYXNvbn08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktZ3JpZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPkZpbmFsIFNjb3JlPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5zY29yZX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5MZWRnZXIgQWNjdXJhY3k8L3NwYW4+PHN0cm9uZz4ke2FjY3VyYWN5fSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5EaXNwdXRlcyBSZXNvbHZlZDwvc3Bhbj48c3Ryb25nPiR7c3RhdGUuc3RhdHMuZGlzcHV0ZXNXb259LyR7c3RhdGUuc3RhdHMuZGlzcHV0ZXNUb3RhbH08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5UZW1wbGUgUHJvZ3Jlc3M8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLnRlbXBsZVByb2dyZXNzfSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwibW9kYWwtcGxheS1hZ2FpblwiIGNsYXNzPVwiYnRuLXByaW1hcnktY2xheVwiPlBMQVkgQUdBSU48L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5tb2RhbENvbnRlbnQucXVlcnlTZWxlY3RvcignI21vZGFsLXBsYXktYWdhaW4nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLmNvbnRyb2xsZXIuc3RhcnROZXdHYW1lKCk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc3RhdGUucGhhc2UgPT09ICdldm9sdXRpb24nKSB7XG4gICAgICBjb25zdCBzZWFzb24gPSBTRUFTT05TW3N0YXRlLnNlYXNvbkluZGV4XTtcbiAgICAgIGNvbnN0IGVyYTogV3JpdGluZ0VyYSA9IHNlYXNvbi5lcmE7XG4gICAgICBjb25zdCBjYXJkcyA9IENPTU1PRElUWV9PUkRFUi5tYXAoKGNvbW0pID0+IHtcbiAgICAgICAgY29uc3QgbWV0YSA9IENPTU1PRElUSUVTW2NvbW1dO1xuICAgICAgICBjb25zdCBwcmV2RXJhID0gTWF0aC5tYXgoMSwgZXJhIC0gMSkgYXMgV3JpdGluZ0VyYTtcbiAgICAgICAgY29uc3Qgc2hvd01vcnBoID0gZXJhID4gMTtcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXZvLWdseXBoLWNhcmRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJldm8tZ2x5cGgtdGl0bGVcIj4ke21ldGEubGFiZWx9IDxzbWFsbD4oJHttZXRhLnN1bWVyaWFuTmFtZX0pPC9zbWFsbD48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJldm8tZ2x5cGgtdmlzdWFsXCI+XG4gICAgICAgICAgICAgICR7c2hvd01vcnBoID8gYDxzcGFuIGNsYXNzPVwiZXZvLW9sZFwiPiR7Z2V0Q29tbW9kaXR5U3ZnKGNvbW0sIHByZXZFcmEsIDMyKX08L3NwYW4+PHNwYW4gY2xhc3M9XCJldm8tYXJyb3dcIj5cdTIxOTI8L3NwYW4+YCA6ICcnfVxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImV2by1uZXdcIj4ke2dldENvbW1vZGl0eVN2Zyhjb21tLCBlcmEsIDQwKX08L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJldm8tZ2x5cGgtY2FwdGlvblwiPiR7bWV0YS5lcmFEZXNjcmlwdGlvbnNbZXJhXX08L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0pLmpvaW4oJycpO1xuXG4gICAgICB0aGlzLm1vZGFsQ29udGVudC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jYXJkICR7c2Vhc29uLmlzRHJvdWdodCA/ICdtb2RhbC1kcm91Z2h0JyA6ICcnfVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1leWVicm93XCI+JHtzZWFzb24uc3VidGl0bGV9JHtzZWFzb24uaXNEcm91Z2h0ID8gJyBcdTAwQjcgRU1FUkdFTkNZJyA6ICcnfTwvZGl2PlxuICAgICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtzZWFzb24udGl0bGV9PC9oMj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWRlc2NcIj4ke3NlYXNvbi5ldm9sdXRpb25Ob3RlfTwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXZvLWdyaWRcIj4ke2NhcmRzfTwvZGl2PlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJtb2RhbC1ldm8tY29udGludWVcIiBjbGFzcz1cImJ0bi1wcmltYXJ5LWNsYXlcIj5cbiAgICAgICAgICAgICR7c2Vhc29uLmlzRHJvdWdodCAmJiAhc3RhdGUuZGVjcmVlVW5sb2NrZWQgPyAnT1BFTiBSQVRJT04gQ0FMQ1VMQVRPUicgOiAnT1BFTiBUQUJMRVQgTEVER0VSJ31cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5tb2RhbENvbnRlbnQucXVlcnlTZWxlY3RvcignI21vZGFsLWV2by1jb250aW51ZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5jb250cm9sbGVyLmFja25vd2xlZGdlRXZvbHV0aW9uKCk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc3RhdGUucGhhc2UgPT09ICdhcmJpdHJhdGlvbicgJiYgc3RhdGUuYXJiaXRyYXRpb24pIHtcbiAgICAgIGNvbnN0IGFyYiA9IHN0YXRlLmFyYml0cmF0aW9uO1xuICAgICAgY29uc3QgbWFrZVJvd3MgPSAocmVjb3JkOiBSZWNvcmQ8Q29tbW9kaXR5SWQsIG51bWJlcj4pID0+XG4gICAgICAgIENPTU1PRElUWV9PUkRFUi5tYXAoKGMpID0+IHtcbiAgICAgICAgICBjb25zdCBtZXRhID0gQ09NTU9ESVRJRVNbY107XG4gICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhcmItcm93XCI+XG4gICAgICAgICAgICAgIDxpbWcgc3JjPVwiJHttZXRhLnRva2VuUGF0aH1cIiBhbHQ9XCIke21ldGEubGFiZWx9XCIgY2xhc3M9XCJtaW5pLXRva2VuXCIvPlxuICAgICAgICAgICAgICA8c3Bhbj4ke21ldGEubGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3Ryb25nPiR7cmVjb3JkW2NdfTwvc3Ryb25nPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgYDtcbiAgICAgICAgfSkuam9pbignJyk7XG5cbiAgICAgIHRoaXMubW9kYWxDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmQgbW9kYWwtYXJiaXRyYXRpb25cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyLXJvd1wiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWV5ZWJyb3dcIj5NRVJDSEFOVCBESVNQVVRFIEFSQklUUkFUSU9OPC9kaXY+XG4gICAgICAgICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHthcmIubWVyY2hhbnROYW1lfTwvaDI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhcmItdGltZXItYm94XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGlkPVwiYXJiLXRpbWVyLXRleHRcIj4ke01hdGguY2VpbChhcmIudGltZVJlbWFpbmluZ1NlYyl9czwvc3Bhbj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRpbWVyLXRyYWNrXCI+PGRpdiBpZD1cImFyYi10aW1lci1maWxsXCIgY2xhc3M9XCJ0aW1lci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoxMDAlXCI+PC9kaXY+PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLWRlc2NcIj4ke2FyYi5wcm9tcHR9PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhcmItY29tcGFyZVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFyYi1jb2xcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFyYi1jb2wtdGl0bGVcIj5XYXJlaG91c2UgQ2xheSBUb2tlbnM8L2Rpdj5cbiAgICAgICAgICAgICAgJHttYWtlUm93cyhhcmIud2FyZWhvdXNlVG9rZW5zKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFyYi1jb2xcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFyYi1jb2wtdGl0bGVcIj5NZXJjaGFudFx1MjAxOXMgQ2xhaW1lZCBMZWRnZXI8L2Rpdj5cbiAgICAgICAgICAgICAgJHttYWtlUm93cyhhcmIubWVyY2hhbnRDbGFpbSl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYXJiLWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4tYXJiIGJ0bi1hcmItb2tcIiBkYXRhLWNob2ljZT1cIm5vbmVcIj5cdTI3MTMgQWNjdXJhdGUgTGVkZ2VyPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLWFyYiBidG4tYXJiLXdhcm5cIiBkYXRhLWNob2ljZT1cImJhcmxleVwiPlNob3J0ZmFsbDogQmFybGV5PC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLWFyYiBidG4tYXJiLXdhcm5cIiBkYXRhLWNob2ljZT1cIndvb2xcIj5TaG9ydGZhbGw6IFdvb2w8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4tYXJiIGJ0bi1hcmItd2FyblwiIGRhdGEtY2hvaWNlPVwic2lsdmVyXCI+U2hvcnRmYWxsOiBTaWx2ZXI8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuXG4gICAgICB0aGlzLm1vZGFsQ29udGVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLmJ0bi1hcmInKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIGNvbnN0IGNob2ljZSA9IGJ0bi5kYXRhc2V0LmNob2ljZSBhcyBDb21tb2RpdHlJZCB8ICdub25lJztcbiAgICAgICAgICB0aGlzLmNvbnRyb2xsZXIuc3VibWl0QXJiaXRyYXRpb25WZXJkaWN0KGNob2ljZSk7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHN0YXRlLnBoYXNlID09PSAncmF0aW9uaW5nJyAmJiBzdGF0ZS5yYXRpb25pbmcpIHtcbiAgICAgIGNvbnN0IHJhdCA9IHN0YXRlLnJhdGlvbmluZztcbiAgICAgIHRoaXMubW9kYWxDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmQgbW9kYWwtZHJvdWdodFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1leWVicm93XCI+RFJPVUdIVCBFTUVSR0VOQ1kgUkFUSU9OSU5HPC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5DbGF5IFBvcnRpb24gQ2FsY3VsYXRvcjwvaDI+XG4gICAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1kZXNjXCI+JHtyYXQubmFycmF0aXZlfTwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicmF0aW9uLWNhbGMtYm94XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicmF0aW9uLWVxdWF0aW9uXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJlcS1pdGVtXCI+PHNwYW4+SG91c2Vob2xkczwvc3Bhbj48c3Ryb25nPiR7cmF0LmhvdXNlaG9sZHN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXEtb3BcIj5cdTAwRDc8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJlcS1pdGVtXCI+PHNwYW4+RGF5czwvc3Bhbj48c3Ryb25nPiR7cmF0LmRheXNSZW1haW5pbmd9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXEtb3BcIj5cdTAwRDc8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJlcS1pdGVtIGVxLWNvbnRyb2xcIj5cbiAgICAgICAgICAgICAgICA8c3Bhbj5EYWlseSBSYXRpb248L3NwYW4+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJhdGlvbi1zdGVwcGVyXCI+XG4gICAgICAgICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXJhdC1taW51c1wiIGNsYXNzPVwiYnRuLXN0ZXBcIiBhcmlhLWxhYmVsPVwiRGVjcmVhc2UgcmF0aW9uXCI+XHUyMjEyPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICA8c3Ryb25nIGlkPVwicmF0LXZhbFwiPiR7cmF0LnJhdGlvblBlckhvdXNlaG9sZH08L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcmF0LXBsdXNcIiBjbGFzcz1cImJ0bi1zdGVwXCIgYXJpYS1sYWJlbD1cIkluY3JlYXNlIHJhdGlvblwiPis8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXEtb3BcIj49PC9zcGFuPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXEtaXRlbVwiPjxzcGFuPlRvdGFsIEJhcmxleTwvc3Bhbj48c3Ryb25nIGlkPVwicmF0LXRvdGFsXCI+MDwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicmF0aW9uLW1ldGVyLXdyYXBcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJhdGlvbi1tZXRlci1sYWJlbHNcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBpZD1cInJhdC1zdGF0dXMtbGFiZWxcIj5DaGVja2luZyBncmFuYXJ5Li4uPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuPkdyYW5hcnkgUmVzZXJ2ZTogPHN0cm9uZz4ke3JhdC5iYXJsZXlBdmFpbGFibGV9PC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJhdGlvbi10cmFja1wiPjxkaXYgaWQ9XCJyYXQtbWV0ZXItZmlsbFwiIGNsYXNzPVwicmF0aW9uLWZpbGxcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tY2FydmUtZGVjcmVlXCIgY2xhc3M9XCJidG4tcHJpbWFyeS1jbGF5IGJ0bi1sYXBpc1wiPlxuICAgICAgICAgICAgQ0FSVkUgUk9ZQUwgRFJPVUdIVCBERUNSRUVcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuXG4gICAgICB0aGlzLm1vZGFsQ29udGVudC5xdWVyeVNlbGVjdG9yKCcjYnRuLXJhdC1taW51cycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5jb250cm9sbGVyLmFkanVzdFJhdGlvbigtMSk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMubW9kYWxDb250ZW50LnF1ZXJ5U2VsZWN0b3IoJyNidG4tcmF0LXBsdXMnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuY29udHJvbGxlci5hZGp1c3RSYXRpb24oMSk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMubW9kYWxDb250ZW50LnF1ZXJ5U2VsZWN0b3IoJyNidG4tY2FydmUtZGVjcmVlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNvbnRyb2xsZXIuY2FydmVEcm91Z2h0RGVjcmVlKCk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy51cGRhdGVSYXRpb25pbmdNb2RhbFZhbHVlcyhzdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHN0YXRlLnBoYXNlID09PSAnc2Vhc29uX2VuZCcpIHtcbiAgICAgIGNvbnN0IHNlYXNvbiA9IFNFQVNPTlNbc3RhdGUuc2Vhc29uSW5kZXhdO1xuICAgICAgdGhpcy5tb2RhbENvbnRlbnQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1leWVicm93XCI+U0VBU09OIENPTVBMRVRFPC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke3NlYXNvbi50aXRsZX0gQ2xlYXJlZCE8L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwibW9kYWwtZGVzY1wiPllvdXIgY2xheSB0YWJsZXRzIGhhdmUgYmVlbiBiYWtlZCBhbmQgYXJjaGl2ZWQgaW4gdGhlIEVhbm5hIFRlbXBsZSB2YXVsdC4gVGhlIFppZ2d1cmF0IHJpc2VzIGhpZ2hlci48L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktZ3JpZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPlNjb3JlPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5zY29yZX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5UZW1wbGUgQnVpbHQ8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLnRlbXBsZVByb2dyZXNzfSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5SZXB1dGF0aW9uPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5yZXB1dGF0aW9ufSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5CYXJsZXkgUmVzZXJ2ZTwvc3Bhbj48c3Ryb25nPiR7c3RhdGUucmVzZXJ2ZXMuYmFybGV5fTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJtb2RhbC1uZXh0LXNlYXNvblwiIGNsYXNzPVwiYnRuLXByaW1hcnktY2xheVwiPkFEVkFOQ0UgVE8gTkVYVCBTRUFTT048L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5tb2RhbENvbnRlbnQucXVlcnlTZWxlY3RvcignI21vZGFsLW5leHQtc2Vhc29uJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNvbnRyb2xsZXIuY29udGludWVOZXh0U2Vhc29uKCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVJhdGlvbmluZ01vZGFsVmFsdWVzKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IHJhdCA9IHN0YXRlLnJhdGlvbmluZztcbiAgICBpZiAoIXJhdCkgcmV0dXJuO1xuICAgIGNvbnN0IHRvdGFsID0gcmF0LmhvdXNlaG9sZHMgKiByYXQuZGF5c1JlbWFpbmluZyAqIHJhdC5yYXRpb25QZXJIb3VzZWhvbGQ7XG4gICAgY29uc3QgdmFsRWwgPSB0aGlzLm1vZGFsQ29udGVudC5xdWVyeVNlbGVjdG9yKCcjcmF0LXZhbCcpO1xuICAgIGNvbnN0IHRvdEVsID0gdGhpcy5tb2RhbENvbnRlbnQucXVlcnlTZWxlY3RvcignI3JhdC10b3RhbCcpO1xuICAgIGNvbnN0IHN0YXR1c0VsID0gdGhpcy5tb2RhbENvbnRlbnQucXVlcnlTZWxlY3RvcignI3JhdC1zdGF0dXMtbGFiZWwnKTtcbiAgICBjb25zdCBmaWxsRWwgPSB0aGlzLm1vZGFsQ29udGVudC5xdWVyeVNlbGVjdG9yKCcjcmF0LW1ldGVyLWZpbGwnKSBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG5cbiAgICBpZiAodmFsRWwpIHZhbEVsLnRleHRDb250ZW50ID0gU3RyaW5nKHJhdC5yYXRpb25QZXJIb3VzZWhvbGQpO1xuICAgIGlmICh0b3RFbCkgdG90RWwudGV4dENvbnRlbnQgPSBTdHJpbmcodG90YWwpO1xuICAgIGlmIChmaWxsRWwpIHtcbiAgICAgIGNvbnN0IHBjdCA9IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCgodG90YWwgLyBNYXRoLm1heCgxLCByYXQuYmFybGV5QXZhaWxhYmxlKSkgKiAxMDApKTtcbiAgICAgIGZpbGxFbC5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcbiAgICAgIGlmICh0b3RhbCA+IHJhdC5iYXJsZXlBdmFpbGFibGUpIHtcbiAgICAgICAgZmlsbEVsLmRhdGFzZXQuc3RhdGUgPSAnb3Zlcic7XG4gICAgICAgIGlmIChzdGF0dXNFbCkgc3RhdHVzRWwudGV4dENvbnRlbnQgPSBgR3JhbmFyeSBEZXBsZXRlZCEgKCR7dG90YWwgLSByYXQuYmFybGV5QXZhaWxhYmxlfSBzaG9ydClgO1xuICAgICAgfSBlbHNlIGlmIChyYXQucmF0aW9uUGVySG91c2Vob2xkIDwgcmF0Lm1pblNhZmVSYXRpb24pIHtcbiAgICAgICAgZmlsbEVsLmRhdGFzZXQuc3RhdGUgPSAnbG93JztcbiAgICAgICAgaWYgKHN0YXR1c0VsKSBzdGF0dXNFbC50ZXh0Q29udGVudCA9ICdUb28gbG93IFx1MjAxNCBob3VzZWhvbGRzIHJpc2sgZmFtaW5lIHVucmVzdCEnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZmlsbEVsLmRhdGFzZXQuc3RhdGUgPSAnb2snO1xuICAgICAgICBpZiAoc3RhdHVzRWwpIHN0YXR1c0VsLnRleHRDb250ZW50ID0gYEJhbGFuY2VkISAke3JhdC5iYXJsZXlBdmFpbGFibGUgLSB0b3RhbH0gYmFybGV5IHJlbWFpbnMgaW4gcmVzZXJ2ZS5gO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFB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QixDQUFDO0FBRUQsZUFBVyxHQUFHLE9BQU8sQ0FBQyxRQUFRO0FBQzVCLGdCQUFVLFFBQVEsR0FBRztBQUFBLElBQ3ZCLENBQUM7QUFHRCxPQUFHLE9BQU8sV0FBVyxTQUFTLENBQUM7QUFHL0IsUUFBSSxXQUFXLFlBQVksSUFBSTtBQUMvQixVQUFNLE9BQU8sQ0FBQyxRQUFnQjtBQUM1QixZQUFNLEtBQUssS0FBSyxLQUFLLE1BQU0sWUFBWSxLQUFNLEdBQUc7QUFDaEQsaUJBQVc7QUFDWCxpQkFBVyxLQUFLLEVBQUU7QUFDbEIsNEJBQXNCLElBQUk7QUFBQSxJQUM1QjtBQUNBLDBCQUFzQixJQUFJO0FBRzFCLFdBQU8sT0FBTztBQUFBLE1BQ1osT0FBTyxXQUFXLFNBQVM7QUFBQSxNQUMzQixJQUFJLFNBQWlCO0FBQ25CLG1CQUFXLElBQUksT0FBTztBQUFBLE1BQ3hCO0FBQUEsTUFDQSxRQUFRO0FBQ04sbUJBQVcsTUFBTTtBQUFBLE1BQ25CO0FBQUEsTUFDQSxTQUFTO0FBQ1AsbUJBQVcsT0FBTztBQUFBLE1BQ3BCO0FBQUEsTUFDQSxlQUFlO0FBQ2Isa0JBQVUsa0JBQWtCO0FBQzVCLG1CQUFXLGFBQWE7QUFBQSxNQUMxQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
