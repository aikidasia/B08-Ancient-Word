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

  // ../tmp/pf-build-phaser-shim-G3aPJo/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-G3aPJo/phaser-global-shim.cjs"(exports, module) {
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
  async function deleteState(key) {
    const storage = getPillowfort()?.storage;
    if (storage?.delete) {
      try {
        await callHostStorage(storage, () => storage.delete(key));
        return;
      } catch {
      }
    }
    try {
      globalThis.localStorage?.removeItem(key);
    } catch {
    }
  }
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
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
        muteStorageKey: "meiji_blueprint_mute",
        defaultSfxMinGapMs: 60
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm: "assets/audio/bgm_meiji.mp3",
        stamp: "assets/audio/sfx_stamp.wav",
        rail: "assets/audio/sfx_rail.wav",
        school: "assets/audio/sfx_school.wav",
        industry: "assets/audio/sfx_industry.wav",
        turn: "assets/audio/sfx_turn.wav",
        alert: "assets/audio/sfx_alert.wav",
        victory: "assets/audio/sfx_victory.wav"
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 700 });
      }
    }
    play(key) {
      this.mgr.unlock();
      this.mgr.playSfx(key, { jitter: 0.04 });
    }
    toggleMute() {
      const muted = this.mgr.toggleMute();
      if (!muted && !this.bgmStarted) {
        this.unlockAndStartBgm();
      }
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/data.ts
  var START_YEAR = 1868;
  var END_YEAR = 1912;
  var YEARS_PER_TURN = 2;
  var PREFECTURES = [
    {
      id: "nagasaki",
      name: "Nagasaki",
      region: "Kyushu",
      nx: 0.168,
      ny: 0.625,
      traitTitle: "Treaty Port & Drydocks",
      traitDesc: "-20% Shipyard cost, +25% maritime export revenue.",
      industryKind: "shipyard",
      railCostMult: 1,
      schoolCostMult: 1,
      industryCostMult: 0.8,
      exportMult: 1.25,
      unrestPressure: 1.5
    },
    {
      id: "kansai",
      name: "Osaka\u2013Kyoto",
      region: "Kansai",
      nx: 0.405,
      ny: 0.655,
      traitTitle: "Merchant & Silk Heartland",
      traitDesc: "+20% textile export revenue, strong banking heritage.",
      industryKind: "mill",
      railCostMult: 0.95,
      schoolCostMult: 0.95,
      industryCostMult: 0.95,
      exportMult: 1.2,
      unrestPressure: 0.6
    },
    {
      id: "nagoya",
      name: "Nagoya",
      region: "Chubu",
      nx: 0.492,
      ny: 0.695,
      traitTitle: "Central Rail & Silk Nexus",
      traitDesc: "-15% Rail cost; bridges Kanto and Kansai trade.",
      industryKind: "mill",
      railCostMult: 0.85,
      schoolCostMult: 1,
      industryCostMult: 1,
      exportMult: 1.1,
      unrestPressure: 0.5
    },
    {
      id: "tokyo",
      name: "Tokyo\u2013Yokohama",
      region: "Kanto",
      nx: 0.585,
      ny: 0.68,
      traitTitle: "Imperial Capital",
      traitDesc: "Cabinet seat; starts with Japan\u2019s first rail & school.",
      industryKind: "shipyard",
      railCostMult: 0.9,
      schoolCostMult: 0.9,
      industryCostMult: 1,
      exportMult: 1.15,
      unrestPressure: 0.4
    },
    {
      id: "sendai",
      name: "Sendai",
      region: "Tohoku",
      nx: 0.672,
      ny: 0.505,
      traitTitle: "Northern Samurai Domain",
      traitDesc: "Higher samurai unrest unless calmed by schools & reform.",
      industryKind: "mill",
      railCostMult: 1.05,
      schoolCostMult: 0.9,
      industryCostMult: 1,
      exportMult: 1,
      unrestPressure: 2
    },
    {
      id: "sapporo",
      name: "Sapporo",
      region: "Hokkaido",
      nx: 0.775,
      ny: 0.275,
      traitTitle: "Northern Development Frontier",
      traitDesc: "Frontier coal & rail hub; +20% export once linked by rail.",
      industryKind: "shipyard",
      railCostMult: 1.1,
      schoolCostMult: 1,
      industryCostMult: 0.9,
      exportMult: 1.2,
      unrestPressure: 0.3
    }
  ];
  var PREFECTURE_MAP = PREFECTURES.reduce((acc, p) => {
    acc[p.id] = p;
    return acc;
  }, {});
  var RAIL_LINKS = [
    { from: "nagasaki", to: "kansai", name: "Western Sea & Sanyo Line" },
    { from: "kansai", to: "nagoya", name: "Tokaido West Line" },
    { from: "nagoya", to: "tokyo", name: "Tokaido Trunk Line" },
    { from: "tokyo", to: "sendai", name: "Tohoku Main Line" },
    { from: "sendai", to: "sapporo", name: "Tsugaru Ferry & Rail" }
  ];
  var BUILD_BASE_COSTS = {
    rail: [190, 270, 360],
    school: [160, 230, 310],
    industry: [200, 280, 380]
  };
  var BUILD_META = {
    rail: {
      name: "Rail & Telegraph",
      icon: "assets/sprites/icon_rail.png",
      levels: ["Telegraph & Track", "Double Trunk Line", "Express Network"],
      desc: "Connects adjacent hubs, boosts tax efficiency & trade exports."
    },
    school: {
      name: "Public Schools",
      icon: "assets/sprites/icon_school.png",
      levels: ["Primary Academies", "Normal Colleges", "Imperial Institute"],
      desc: "Raises literacy, unlocks Constitutional Reform, calms unrest."
    },
    industry: {
      name: "Silk Mill / Shipyard",
      icon: "assets/sprites/icon_industry.png",
      levels: ["Steam Workshop", "Export Complex", "Heavy Industrial Hub"],
      desc: "Generates foreign export Yen and expands safe debt capacity."
    }
  };
  var TAX_CONFIG = {
    low: {
      label: "Low (2%)",
      mult: 0.78,
      stabilityDelta: 3,
      hint: "Eases rural & samurai burden (+3 Stability/turn)"
    },
    balanced: {
      label: "Balanced (3%)",
      mult: 1,
      stabilityDelta: 0,
      hint: "Standard Meiji Land Tax Reform (0 Stability)"
    },
    heavy: {
      label: "Heavy (4.5%)",
      mult: 1.28,
      stabilityDelta: -6,
      hint: "High revenue but sparks unrest (-6 Stability/turn)"
    }
  };
  var SAMURAI_POLICIES = {
    pensions: {
      name: "Pension Stipends",
      upkeep: 65,
      stabilityBonus: 4,
      integrationRate: 5,
      desc: "Converts hereditary rice stipends into government bonds."
    },
    police: {
      name: "Modern Police Corps",
      upkeep: 55,
      stabilityBonus: 3,
      integrationRate: 6,
      desc: "Recruits former samurai as salaried municipal officers."
    },
    vocational: {
      name: "Vocational Retraining",
      upkeep: 70,
      stabilityBonus: 2,
      integrationRate: 9,
      desc: "Trains samurai in banking, engineering, and civil administration."
    }
  };
  var MISSIONS = [
    {
      id: "iwakura",
      name: "Iwakura Study Mission",
      subtitle: "US & Europe Diplomatic Tour",
      cost: 220,
      turns: 2,
      description: "Dispatch senior statesmen abroad to study schools, law, and treaty revision.",
      effectText: "-20% School costs, +10 Sovereignty, +8 Education."
    },
    {
      id: "british_shipyards",
      name: "British Shipyard & Rail Team",
      subtitle: "Glasgow & London Engineers",
      cost: 260,
      turns: 2,
      description: "Send industrial engineers to British shipyards and rail workshops.",
      effectText: "-25% Rail & Industry costs, +15% export revenue, +8 Sovereignty."
    },
    {
      id: "prussian_banking",
      name: "Central Banking Reform",
      subtitle: "Bank of Japan & Fiscal Audit",
      cost: 240,
      turns: 2,
      description: "Establish a central yen bank to stabilize credit and reduce foreign loan risk.",
      effectText: "Loan interest drops 8%\u21925%, +\xA5350 debt capacity, +8 Sovereignty."
    },
    {
      id: "constitution",
      name: "Enact Meiji Constitution",
      subtitle: "Imperial Diet & Rule of Law",
      cost: 300,
      turns: 1,
      description: "Promulgate a modern constitution to end unequal treaties and secure sovereignty.",
      effectText: "+20 Sovereignty, +10 Stability. Required for early Victory.",
      requiresEducation: 50,
      requiresStability: 50,
      requiresMission: "iwakura"
    }
  ];
  var MISSION_MAP = MISSIONS.reduce(
    (acc, m) => {
      acc[m.id] = m;
      return acc;
    },
    {}
  );
  var HISTORICAL_EVENTS = [
    {
      id: "treaty_port_tariff",
      title: "Treaty Port Tariff Pressure",
      description: "Foreign consuls in Yokohama demand lower import duties on textiles, threatening domestic silk workshops unless the Cabinet responds.",
      minYear: 1872,
      maxYear: 1882,
      choices: [
        {
          label: "Subsidize Domestic Silk Reels (-\xA5120)",
          effectHint: "-\xA5120 Treasury, +6 Sovereignty, +5 Industry",
          apply: (s) => {
            s.treasury = Math.max(0, s.treasury - 120);
            s.sovereignty = Math.min(100, s.sovereignty + 6);
            s.industry = Math.min(100, s.industry + 5);
            return "Domestic silk mills expanded with Cabinet backing.";
          }
        },
        {
          label: "Accept Temporary Concession (+\xA5140)",
          effectHint: "+\xA5140 Treasury, -5 Sovereignty",
          apply: (s) => {
            s.treasury += 140;
            s.sovereignty = Math.max(0, s.sovereignty - 5);
            return "Trade revenue rose, though treaty revision is delayed.";
          }
        }
      ]
    },
    {
      id: "samurai_discontent",
      title: "Samurai Stipend Protest in Kyushu",
      description: "Displaced retainers in western domains protest the abolition of hereditary sword privileges and rice stipends.",
      minYear: 1874,
      maxYear: 1886,
      condition: (s) => s.samuraiIntegrated < 65,
      choices: [
        {
          label: "Issue Emergency Transition Bonds (-\xA5140)",
          effectHint: "-\xA5140 Treasury, +10 Stability, +8% Samurai Integration",
          apply: (s) => {
            s.treasury = Math.max(0, s.treasury - 140);
            s.stability = Math.min(100, s.stability + 10);
            s.samuraiIntegrated = Math.min(100, s.samuraiIntegrated + 8);
            return "Retainers accepted salaried posts and bond stipends.";
          }
        },
        {
          label: "Deploy Modern Garrison",
          effectHint: "-9 Stability, +4 Sovereignty",
          apply: (s) => {
            s.stability = Math.max(0, s.stability - 9);
            s.sovereignty = Math.min(100, s.sovereignty + 4);
            return "Order was restored, but resentment lingers in the domains.";
          }
        }
      ]
    },
    {
      id: "european_silk_boom",
      title: "European Raw Silk Boom",
      description: "Blight in European silkworm farms spikes demand in Lyon and London for high-grade Japanese reeled silk.",
      minYear: 1878,
      maxYear: 1898,
      choices: [
        {
          label: "Export Surplus for Hard Currency",
          effectHint: "+\xA5240 Treasury, +4 Sovereignty",
          apply: (s) => {
            s.treasury += 240;
            s.sovereignty = Math.min(100, s.sovereignty + 4);
            return "Silk exports poured \xA5240 of gold-backed currency into the Treasury!";
          }
        },
        {
          label: "Reinvest Profits into Debt Reduction",
          effectHint: "-\xA5220 Foreign Debt (or +\xA5160 if debt-free)",
          apply: (s) => {
            if (s.debt > 0) {
              const paid = Math.min(s.debt, 220);
              s.debt -= paid;
              return `Silk profits retired \xA5${paid} of foreign debt.`;
            }
            s.treasury += 160;
            return "Debt-free surplus added \xA5160 to the Treasury.";
          }
        }
      ]
    },
    {
      id: "foreign_advisors_offer",
      title: "Foreign Technical Advisors (Oyatoi Gaikokujin)",
      description: "A cohort of British rail engineers and American educators offers to train Japanese apprentices on fixed 3-year contracts.",
      minYear: 1876,
      maxYear: 1894,
      choices: [
        {
          label: "Hire Advisors to Train Local Engineers (-\xA5150)",
          effectHint: "-\xA5150 Treasury, +8 Education, +6 Industry, +4 Sovereignty",
          apply: (s) => {
            s.treasury = Math.max(0, s.treasury - 150);
            s.education = Math.min(100, s.education + 8);
            s.industry = Math.min(100, s.industry + 6);
            s.sovereignty = Math.min(100, s.sovereignty + 4);
            return "Japanese apprentices rapidly mastered rail and steam engineering.";
          }
        },
        {
          label: "Rely on Domestic Graduates Only",
          effectHint: "+4 Stability, +\xA560 saved",
          apply: (s) => {
            s.stability = Math.min(100, s.stability + 4);
            s.treasury += 60;
            return "Domestic pride rose, keeping Treasury reserves intact.";
          }
        }
      ]
    },
    {
      id: "telegraph_expansion",
      title: "Archipelago Telegraph Charter",
      description: "Merchants in Osaka and Tokyo petition to open public telegraph lines alongside the railway right-of-way.",
      minYear: 1882,
      maxYear: 1902,
      choices: [
        {
          label: "Charter Public Telegraph Network (-\xA5100)",
          effectHint: "-\xA5100 Treasury, +6 Sovereignty, +5 Stability",
          apply: (s) => {
            s.treasury = Math.max(0, s.treasury - 100);
            s.sovereignty = Math.min(100, s.sovereignty + 6);
            s.stability = Math.min(100, s.stability + 5);
            return "Instant dispatches now link ports, banks, and prefectural offices.";
          }
        },
        {
          label: "Reserve Lines for Cabinet Only",
          effectHint: "+\xA580 Treasury",
          apply: (s) => {
            s.treasury += 80;
            return "State telegraph maintenance costs stayed low.";
          }
        }
      ]
    },
    {
      id: "constitutional_petition",
      title: "Freedom & People\u2019s Rights Petition",
      description: "Educated citizens and former samurai submit a nationwide petition calling for a representative Diet and constitutional law.",
      minYear: 1886,
      maxYear: 1906,
      condition: (s) => !s.completedMissions.includes("constitution"),
      choices: [
        {
          label: "Promise Constitutional Assembly",
          effectHint: "+8 Stability, +5 Sovereignty",
          apply: (s) => {
            s.stability = Math.min(100, s.stability + 8);
            s.sovereignty = Math.min(100, s.sovereignty + 5);
            return "Public confidence surged in anticipation of the Meiji Constitution.";
          }
        },
        {
          label: "Delay Assembly Until Industry Matures",
          effectHint: "+\xA5130 Treasury, -7 Stability",
          apply: (s) => {
            s.treasury += 130;
            s.stability = Math.max(0, s.stability - 7);
            return "Funds stayed focused on infrastructure, though reformers grew restless.";
          }
        }
      ]
    }
  ];

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    bgImage;
    gridGraphics;
    railGraphics;
    telegraphGraphics;
    nodes = /* @__PURE__ */ new Map();
    trains = [];
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    elapsedSec = 0;
    onStateBound;
    onEffectBound;
    onResizeBound;
    constructor() {
      super({ key: "MapScene" });
    }
    setSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("archipelago_map", "assets/backgrounds/archipelago_map.png");
      this.load.image("icon_rail", "assets/sprites/icon_rail.png");
      this.load.image("icon_school", "assets/sprites/icon_school.png");
      this.load.image("icon_industry", "assets/sprites/icon_industry.png");
      this.load.image("icon_shipyard", "assets/sprites/icon_shipyard.png");
      this.load.image("seal_crest", "assets/sprites/seal_crest.png");
    }
    create() {
      this.nodes.clear();
      this.trains = [];
      this.elapsedSec = 0;
      this.cameras.main.setBackgroundColor("#173756");
      this.bgImage = this.add.image(0, 0, "archipelago_map").setOrigin(0.5, 0.5).setDepth(0);
      this.gridGraphics = this.add.graphics().setDepth(2);
      this.railGraphics = this.add.graphics().setDepth(4);
      this.telegraphGraphics = this.add.graphics().setDepth(5);
      this.createPrefectureNodes();
      this.createTrainTokens();
      this.layout(this.scale.width, this.scale.height);
      this.onResizeBound = (size) => {
        this.layout(size.width, size.height);
      };
      this.scale.on("resize", this.onResizeBound);
      if (this.sim) {
        this.onStateBound = (state) => this.syncFromState(state);
        this.onEffectBound = (ev) => this.spawnFloatingEffect(ev);
        this.sim.on("stateChange", this.onStateBound);
        this.sim.on("mapEffect", this.onEffectBound);
        this.syncFromState(this.sim.state);
      }
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
        if (this.sim && this.onStateBound) {
          this.sim.off("stateChange", this.onStateBound);
        }
        if (this.sim && this.onEffectBound) {
          this.sim.off("mapEffect", this.onEffectBound);
        }
      });
    }
    createPrefectureNodes() {
      for (const cfg of PREFECTURES) {
        const container = this.add.container(0, 0).setDepth(10);
        const pulseRing = this.add.circle(0, 0, 26, 13936707, 0.22).setStrokeStyle(2, 13936707, 0.85);
        const ring = this.add.circle(0, 0, 17, 1454671, 0.95).setStrokeStyle(2.5, 16051416, 1);
        const core = this.add.circle(0, 0, 8, 13123127, 1);
        const railIcon = this.add.image(-26, -20, "icon_rail").setDisplaySize(26, 26).setVisible(false);
        const schoolIcon = this.add.image(26, -20, "icon_school").setDisplaySize(26, 26).setVisible(false);
        const indKey = cfg.industryKind === "shipyard" ? "icon_shipyard" : "icon_industry";
        const indIcon = this.add.image(0, -34, indKey).setDisplaySize(26, 26).setVisible(false);
        const labelBg = this.add.rectangle(0, 27, 108, 22, 926264, 0.9).setStrokeStyle(1, 13936707, 0.75);
        const labelText = this.add.text(0, 26, cfg.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#F4ECD8"
        }).setOrigin(0.5, 0.5);
        const pipsText = this.add.text(0, 44, "", {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          color: "#E8CA7A",
          backgroundColor: "rgba(14,34,56,0.82)",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5, 0.5);
        container.add([
          pulseRing,
          ring,
          core,
          railIcon,
          schoolIcon,
          indIcon,
          labelBg,
          labelText,
          pipsText
        ]);
        const hitZone = this.add.zone(0, 0, 68, 68).setInteractive({ useHandCursor: true });
        container.add(hitZone);
        hitZone.on("pointerdown", () => {
          if (this.sim && this.sim.state.screen === "playing") {
            this.sim.selectPrefecture(cfg.id);
          }
        });
        hitZone.on("pointerover", () => {
          this.tweens.add({
            targets: ring,
            scale: 1.15,
            duration: 120,
            ease: "Sine.easeOut"
          });
        });
        hitZone.on("pointerout", () => {
          this.tweens.add({
            targets: ring,
            scale: 1,
            duration: 120,
            ease: "Sine.easeOut"
          });
        });
        this.nodes.set(cfg.id, {
          id: cfg.id,
          container,
          ring,
          core,
          pulseRing,
          labelBg,
          labelText,
          pipsText,
          railIcon,
          schoolIcon,
          indIcon
        });
      }
    }
    createTrainTokens() {
      RAIL_LINKS.forEach((_, idx) => {
        const sprite = this.add.image(0, 0, "icon_rail").setDisplaySize(24, 24).setDepth(8).setVisible(false);
        this.trains.push({
          linkIndex: idx,
          t: idx * 0.23 % 1,
          dir: idx % 2 === 0 ? 1 : -1,
          speed: 0.16 + idx % 3 * 0.03,
          sprite,
          steamTimer: 0
        });
      });
    }
    layout(width, height) {
      if (!this.bgImage) return;
      const imgW = 2048;
      const imgH = 1024;
      const topSafe = 60;
      const bottomSafe = 46;
      const drawersOpenDesktop = width > 900;
      const leftSafe = drawersOpenDesktop ? 278 : 20;
      const rightSafe = drawersOpenDesktop ? 296 : 20;
      const availW = Math.max(260, width - leftSafe - rightSafe);
      const availH = Math.max(220, height - topSafe - bottomSafe);
      const spanX = 0.7;
      const spanY = 0.62;
      const scaleByW = availW / (imgW * spanX);
      const scaleByH = availH / (imgH * spanY);
      const useScale = Math.min(scaleByW, scaleByH);
      const dispW = imgW * useScale;
      const dispH = imgH * useScale;
      const targetCx = leftSafe + availW * 0.5;
      const targetCy = topSafe + availH * 0.5;
      const imgCx = targetCx + (0.5 - 0.475) * dispW;
      const imgCy = targetCy + (0.5 - 0.49) * dispH;
      this.bgImage.setPosition(imgCx, imgCy).setDisplaySize(dispW, dispH);
      this.mapRect = {
        x: imgCx - dispW / 2,
        y: imgCy - dispH / 2,
        w: dispW,
        h: dispH
      };
      const compactNodes = width <= 900 || availW < 620;
      for (const cfg of PREFECTURES) {
        const vis = this.nodes.get(cfg.id);
        if (!vis) continue;
        const pt = this.normToScreen(cfg.nx, cfg.ny);
        vis.container.setPosition(pt.x, pt.y);
        vis.container.setScale(compactNodes ? 0.86 : 1);
        const widthNeeded = Math.max(84, vis.labelText.width + 14);
        vis.labelBg.setSize(widthNeeded, 21);
      }
      this.drawBlueprintGrid(width, height);
      if (this.sim) {
        this.drawRailNetwork(this.sim.state);
      }
    }
    normToScreen(nx, ny) {
      return {
        x: this.mapRect.x + nx * this.mapRect.w,
        y: this.mapRect.y + ny * this.mapRect.h
      };
    }
    drawBlueprintGrid(width, height) {
      const g = this.gridGraphics;
      g.clear();
      g.lineStyle(1, 13936707, 0.09);
      const step = 64;
      for (let x = step; x < width; x += step) {
        g.lineBetween(x, 0, x, height);
      }
      for (let y = step; y < height; y += step) {
        g.lineBetween(0, y, width, y);
      }
    }
    syncFromState(state) {
      for (const cfg of PREFECTURES) {
        const vis = this.nodes.get(cfg.id);
        const ps = state.prefectures[cfg.id];
        if (!vis || !ps) continue;
        const selected = state.selectedPrefecture === cfg.id && state.screen === "playing";
        vis.pulseRing.setVisible(selected);
        vis.ring.setStrokeStyle(
          selected ? 3.5 : 2,
          selected ? 13936707 : 16051416,
          1
        );
        vis.core.setFillStyle(selected ? 13936707 : 13123127, 1);
        vis.railIcon.setVisible(ps.rail > 0);
        vis.schoolIcon.setVisible(ps.school > 0);
        vis.indIcon.setVisible(ps.industry > 0);
        vis.pipsText.setText(`R${ps.rail} S${ps.school} I${ps.industry}`);
      }
      this.drawRailNetwork(state);
    }
    drawRailNetwork(state) {
      const g = this.railGraphics;
      g.clear();
      for (const link of RAIL_LINKS) {
        const aCfg = PREFECTURE_MAP[link.from];
        const bCfg = PREFECTURE_MAP[link.to];
        const aPt = this.normToScreen(aCfg.nx, aCfg.ny);
        const bPt = this.normToScreen(bCfg.nx, bCfg.ny);
        const aState = state.prefectures[link.from];
        const bState = state.prefectures[link.to];
        const built = aState.rail >= 1 && bState.rail >= 1;
        const express = aState.rail >= 2 && bState.rail >= 2;
        if (!built) {
          this.drawDashedLine(g, aPt.x, aPt.y, bPt.x, bPt.y, 8, 8, 16051416, 0.28, 1.5);
        } else {
          g.lineStyle(express ? 7 : 5, 926264, 0.9);
          g.lineBetween(aPt.x, aPt.y, bPt.x, bPt.y);
          g.lineStyle(express ? 3.5 : 2.5, express ? 13936707 : 13123127, 1);
          g.lineBetween(aPt.x, aPt.y, bPt.x, bPt.y);
        }
      }
    }
    drawDashedLine(g, x1, y1, x2, y2, dashLen, gapLen, color, alpha, width) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;
      const ux = dx / dist;
      const uy = dy / dist;
      g.lineStyle(width, color, alpha);
      let pos = 0;
      while (pos < dist) {
        const end = Math.min(dist, pos + dashLen);
        g.lineBetween(x1 + ux * pos, y1 + uy * pos, x1 + ux * end, y1 + uy * end);
        pos += dashLen + gapLen;
      }
    }
    spawnFloatingEffect(ev) {
      const cfg = PREFECTURE_MAP[ev.prefectureId];
      if (!cfg) return;
      const pt = this.normToScreen(cfg.nx, cfg.ny);
      const txt = this.add.text(pt.x, pt.y - 24, ev.text, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#F4ECD8",
        backgroundColor: ev.color,
        padding: { x: 6, y: 3 }
      }).setOrigin(0.5, 0.5).setDepth(30);
      this.tweens.add({
        targets: txt,
        y: pt.y - 74,
        alpha: 0,
        duration: 1400,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    stepVisuals(dtSec) {
      this.elapsedSec += dtSec;
      if (!this.sim) return;
      const state = this.sim.state;
      const sel = this.nodes.get(state.selectedPrefecture);
      if (sel && sel.pulseRing.visible) {
        const s = 1 + Math.sin(this.elapsedSec * 4.2) * 0.14;
        sel.pulseRing.setScale(s);
      }
      const tg = this.telegraphGraphics;
      tg.clear();
      for (const token of this.trains) {
        const link = RAIL_LINKS[token.linkIndex];
        const aState = state.prefectures[link.from];
        const bState = state.prefectures[link.to];
        const built = aState.rail >= 1 && bState.rail >= 1;
        if (!built) {
          token.sprite.setVisible(false);
          continue;
        }
        token.sprite.setVisible(true);
        token.t += token.speed * dtSec * token.dir;
        if (token.t >= 1) {
          token.t = 1;
          token.dir = -1;
        } else if (token.t <= 0) {
          token.t = 0;
          token.dir = 1;
        }
        const aCfg = PREFECTURE_MAP[link.from];
        const bCfg = PREFECTURE_MAP[link.to];
        const aPt = this.normToScreen(aCfg.nx, aCfg.ny);
        const bPt = this.normToScreen(bCfg.nx, bCfg.ny);
        const tx = import_phaser.default.Math.Linear(aPt.x, bPt.x, token.t);
        const ty = import_phaser.default.Math.Linear(aPt.y, bPt.y, token.t);
        token.sprite.setPosition(tx, ty - 6);
        token.sprite.setFlipX(token.dir < 0);
        const pulseT = (this.elapsedSec * 0.65 + token.linkIndex * 0.31) % 1;
        const px = import_phaser.default.Math.Linear(aPt.x, bPt.x, pulseT);
        const py = import_phaser.default.Math.Linear(aPt.y, bPt.y, pulseT);
        tg.fillStyle(15913864, 0.95);
        tg.fillCircle(px, py, 3.5);
      }
    }
    update(_time, delta) {
      this.stepVisuals(Math.min(delta / 1e3, 0.1));
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var MeijiSimulation = class extends eventemitter3_default {
    state;
    constructor() {
      super();
      this.state = this.createInitialState();
      this.recomputeDerived();
    }
    createInitialState() {
      const prefectures = {};
      for (const p of PREFECTURES) {
        prefectures[p.id] = {
          id: p.id,
          rail: p.id === "tokyo" ? 1 : 0,
          school: p.id === "tokyo" ? 1 : 0,
          industry: p.id === "kansai" ? 1 : 0
        };
      }
      return {
        screen: "title",
        year: START_YEAR,
        turn: 1,
        treasury: 680,
        debt: 0,
        debtCapacity: 800,
        debtRatio: 0,
        stability: 64,
        samuraiIntegrated: 15,
        education: 12,
        industry: 10,
        sovereignty: 16,
        taxLevel: "balanced",
        samuraiPolicies: {
          pensions: true,
          police: false,
          vocational: false
        },
        prefectures,
        selectedPrefecture: "tokyo",
        activeMission: null,
        completedMissions: [],
        triggeredEvents: [],
        pendingEventId: null,
        peakDebtRatio: 0,
        totalProjectsBuilt: 0,
        victory: false,
        endReason: "",
        score: 0,
        lastDelta: {
          netIncome: 0,
          taxIncome: 0,
          exportIncome: 0,
          policyUpkeep: 0,
          debtInterest: 0,
          stabilityChange: 0
        }
      };
    }
    hydrateState(saved) {
      if (!saved || typeof saved !== "object" || saved.screen !== "playing") {
        return false;
      }
      const base = this.createInitialState();
      const mergedPrefectures = { ...base.prefectures };
      if (saved.prefectures && typeof saved.prefectures === "object") {
        for (const p of PREFECTURES) {
          const sp = saved.prefectures[p.id];
          if (sp) {
            mergedPrefectures[p.id] = {
              id: p.id,
              rail: this.clampInt(sp.rail, 0, 3, base.prefectures[p.id].rail),
              school: this.clampInt(sp.school, 0, 3, base.prefectures[p.id].school),
              industry: this.clampInt(
                sp.industry,
                0,
                3,
                base.prefectures[p.id].industry
              )
            };
          }
        }
      }
      this.state = {
        ...base,
        ...saved,
        screen: "playing",
        year: this.clampInt(saved.year, START_YEAR, END_YEAR, START_YEAR),
        turn: this.clampInt(saved.turn, 1, 50, 1),
        treasury: Number.isFinite(saved.treasury) ? Math.max(0, Math.round(saved.treasury)) : base.treasury,
        debt: Number.isFinite(saved.debt) ? Math.max(0, Math.round(saved.debt)) : 0,
        stability: this.clampInt(saved.stability, 0, 100, base.stability),
        samuraiIntegrated: this.clampInt(saved.samuraiIntegrated, 0, 100, base.samuraiIntegrated),
        prefectures: mergedPrefectures,
        samuraiPolicies: {
          ...base.samuraiPolicies,
          ...saved.samuraiPolicies || {}
        },
        completedMissions: Array.isArray(saved.completedMissions) ? saved.completedMissions.filter((m) => Boolean(MISSION_MAP[m])) : [],
        triggeredEvents: Array.isArray(saved.triggeredEvents) ? saved.triggeredEvents : [],
        selectedPrefecture: saved.selectedPrefecture && PREFECTURE_MAP[saved.selectedPrefecture] ? saved.selectedPrefecture : "tokyo",
        pendingEventId: saved.pendingEventId || null
      };
      this.recomputeDerived();
      this.emit("stateChange", this.state);
      return true;
    }
    startNewGame() {
      this.state = this.createInitialState();
      this.state.screen = "playing";
      this.recomputeDerived();
      this.emit("sfx", "stamp");
      this.emit("stateChange", this.state);
      this.emit("toast", "Meiji Year 1 (1868): The Reform Cabinet convenes in Tokyo.");
    }
    selectPrefecture(id) {
      if (!PREFECTURE_MAP[id]) return;
      this.state.selectedPrefecture = id;
      this.emit("sfx", "stamp");
      this.emit("stateChange", this.state);
    }
    getUpgradeCost(prefId, type) {
      const pref = this.state.prefectures[prefId];
      const cfg = PREFECTURE_MAP[prefId];
      const currentLv = pref[type];
      if (currentLv >= 3) return 0;
      let cost = BUILD_BASE_COSTS[type][currentLv];
      if (type === "rail") {
        cost *= cfg.railCostMult;
        if (this.state.completedMissions.includes("british_shipyards")) {
          cost *= 0.75;
        }
      } else if (type === "school") {
        cost *= cfg.schoolCostMult;
        if (this.state.completedMissions.includes("iwakura")) {
          cost *= 0.8;
        }
      } else if (type === "industry") {
        cost *= cfg.industryCostMult;
        if (this.state.completedMissions.includes("british_shipyards")) {
          cost *= 0.75;
        }
      }
      return Math.round(cost / 5) * 5;
    }
    upgradePrefecture(prefId, type) {
      if (this.state.screen !== "playing" || this.state.pendingEventId) return false;
      const pref = this.state.prefectures[prefId];
      if (!pref || pref[type] >= 3) return false;
      const cost = this.getUpgradeCost(prefId, type);
      if (this.state.treasury < cost) {
        this.emit("sfx", "alert");
        this.emit("toast", `Insufficient Treasury (need \xA5${cost}).`);
        return false;
      }
      this.state.treasury -= cost;
      pref[type] += 1;
      this.state.totalProjectsBuilt += 1;
      if (type === "school") {
        this.state.stability = Math.min(100, this.state.stability + 2);
      }
      this.recomputeDerived();
      const sfxKey = type === "rail" ? "rail" : type === "school" ? "school" : "industry";
      this.emit("sfx", sfxKey);
      const label = type === "rail" ? `Rail Lv${pref.rail}` : type === "school" ? `Schools Lv${pref.school}` : `${PREFECTURE_MAP[prefId].industryKind === "shipyard" ? "Shipyard" : "Silk Mill"} Lv${pref.industry}`;
      this.emit("mapEffect", {
        prefectureId: prefId,
        text: `+${label}`,
        color: type === "rail" ? "#C83E37" : type === "school" ? "#4A7C59" : "#D4A843"
      });
      this.checkEndConditions();
      this.emit("stateChange", this.state);
      return true;
    }
    setTaxLevel(level) {
      if (this.state.screen !== "playing") return;
      this.state.taxLevel = level;
      this.recomputeDerived();
      this.emit("sfx", "stamp");
      this.emit("stateChange", this.state);
    }
    toggleSamuraiPolicy(id) {
      if (this.state.screen !== "playing") return;
      this.state.samuraiPolicies[id] = !this.state.samuraiPolicies[id];
      this.recomputeDerived();
      this.emit("sfx", "stamp");
      this.emit("stateChange", this.state);
    }
    borrowForeignLoan() {
      if (this.state.screen !== "playing" || this.state.pendingEventId) return;
      const amount = 400;
      this.state.treasury += amount;
      this.state.debt += amount;
      this.recomputeDerived();
      this.emit("sfx", this.state.debtRatio >= 75 ? "alert" : "stamp");
      this.emit(
        "toast",
        this.state.debtRatio >= 75 ? `Warning: Foreign debt at ${this.state.debtRatio}% \u2014 customs seizure imminent!` : `Borrowed \xA5${amount} from London syndicate.`
      );
      this.checkEndConditions();
      this.emit("stateChange", this.state);
    }
    repayForeignLoan() {
      if (this.state.screen !== "playing" || this.state.pendingEventId) return;
      if (this.state.debt <= 0) return;
      const repay = Math.min(250, this.state.debt, this.state.treasury);
      if (repay <= 0) {
        this.emit("sfx", "alert");
        this.emit("toast", "Treasury too low to repay debt.");
        return;
      }
      this.state.treasury -= repay;
      this.state.debt -= repay;
      this.recomputeDerived();
      this.emit("sfx", "stamp");
      this.emit("toast", `Repaid \xA5${repay} of foreign debt.`);
      this.emit("stateChange", this.state);
    }
    canStartMission(id) {
      const m = MISSION_MAP[id];
      if (!m) return { ok: false, reason: "Unknown mission" };
      if (this.state.completedMissions.includes(id)) {
        return { ok: false, reason: "Completed" };
      }
      if (this.state.activeMission) {
        return { ok: false, reason: "Another mission is underway" };
      }
      if (m.requiresMission && !this.state.completedMissions.includes(m.requiresMission)) {
        return { ok: false, reason: `Requires ${MISSION_MAP[m.requiresMission].name}` };
      }
      if (m.requiresEducation && this.state.education < m.requiresEducation) {
        return { ok: false, reason: `Requires Education ${m.requiresEducation}+` };
      }
      if (m.requiresStability && this.state.stability < m.requiresStability) {
        return { ok: false, reason: `Requires Stability ${m.requiresStability}%+` };
      }
      if (this.state.treasury < m.cost) {
        return { ok: false, reason: `Needs \xA5${m.cost}` };
      }
      return { ok: true };
    }
    startMission(id) {
      if (this.state.screen !== "playing" || this.state.pendingEventId) return false;
      const check = this.canStartMission(id);
      if (!check.ok) {
        this.emit("sfx", "alert");
        if (check.reason) this.emit("toast", check.reason);
        return false;
      }
      const m = MISSION_MAP[id];
      this.state.treasury -= m.cost;
      this.state.activeMission = { id, turnsRemaining: m.turns };
      this.recomputeDerived();
      this.emit("sfx", "stamp");
      this.emit("toast", `Dispatched: ${m.name} (${m.turns * YEARS_PER_TURN} yrs).`);
      this.emit("stateChange", this.state);
      return true;
    }
    resolveEventChoice(choiceIdx) {
      if (!this.state.pendingEventId) return;
      const ev = HISTORICAL_EVENTS.find((e) => e.id === this.state.pendingEventId);
      if (!ev || !ev.choices[choiceIdx]) {
        this.state.pendingEventId = null;
        this.emit("stateChange", this.state);
        return;
      }
      const msg = ev.choices[choiceIdx].apply(this.state);
      this.state.pendingEventId = null;
      this.recomputeDerived();
      this.emit("sfx", "stamp");
      this.emit("toast", msg);
      this.checkEndConditions();
      this.emit("stateChange", this.state);
    }
    getPendingEvent() {
      if (!this.state.pendingEventId) return null;
      return HISTORICAL_EVENTS.find((e) => e.id === this.state.pendingEventId) || null;
    }
    getActiveRailCount() {
      let active = 0;
      for (const link of RAIL_LINKS) {
        const a = this.state.prefectures[link.from];
        const b = this.state.prefectures[link.to];
        if (a.rail >= 1 && b.rail >= 1) active += 1;
      }
      return active;
    }
    calculateProjectedDelta() {
      const s = this.state;
      let totalRail = 0;
      let totalSchool = 0;
      let exportIncome = 0;
      for (const cfg of PREFECTURES) {
        const p = s.prefectures[cfg.id];
        totalRail += p.rail;
        totalSchool += p.school;
        const connected = this.isPrefectureRailConnected(cfg.id);
        const railBonus = connected ? 1.25 : 1;
        exportIncome += p.industry * 58 * cfg.exportMult * railBonus;
      }
      if (s.completedMissions.includes("british_shipyards")) {
        exportIncome *= 1.15;
      }
      const activeLinks = this.getActiveRailCount();
      const baseTax = 155 + totalRail * 14 + totalSchool * 10 + activeLinks * 18;
      const integrationBonus = 1 + s.samuraiIntegrated / 100 * 0.25;
      const taxIncome = Math.round(
        baseTax * TAX_CONFIG[s.taxLevel].mult * integrationBonus
      );
      const roundedExport = Math.round(exportIncome);
      let policyUpkeep = 0;
      let policyStability = 0;
      for (const key of Object.keys(SAMURAI_POLICIES)) {
        if (s.samuraiPolicies[key]) {
          policyUpkeep += SAMURAI_POLICIES[key].upkeep;
          policyStability += SAMURAI_POLICIES[key].stabilityBonus;
        }
      }
      const interestRate = s.completedMissions.includes("prussian_banking") ? 0.05 : 0.08;
      const debtInterest = Math.round(s.debt * interestRate);
      const unrestDrag = Math.max(
        0,
        Math.round((100 - s.samuraiIntegrated) * 0.06 - totalSchool * 0.35)
      );
      const stabilityChange = TAX_CONFIG[s.taxLevel].stabilityDelta + policyStability - unrestDrag;
      const netIncome = taxIncome + roundedExport - policyUpkeep - debtInterest;
      return {
        netIncome,
        taxIncome,
        exportIncome: roundedExport,
        policyUpkeep,
        debtInterest,
        stabilityChange
      };
    }
    isPrefectureRailConnected(id) {
      for (const link of RAIL_LINKS) {
        if (link.from === id || link.to === id) {
          const a = this.state.prefectures[link.from];
          const b = this.state.prefectures[link.to];
          if (a.rail >= 1 && b.rail >= 1) return true;
        }
      }
      return false;
    }
    advanceTurn() {
      if (this.state.screen !== "playing" || this.state.pendingEventId) return;
      const delta = this.calculateProjectedDelta();
      this.state.lastDelta = delta;
      this.state.year = Math.min(END_YEAR, this.state.year + YEARS_PER_TURN);
      this.state.turn += 1;
      this.state.treasury += delta.netIncome;
      if (this.state.treasury < 0) {
        const shortfall = Math.abs(this.state.treasury);
        this.state.debt += shortfall;
        this.state.treasury = 0;
        this.emit(
          "toast",
          `Budget deficit! \xA5${shortfall} added to Foreign Debt automatically.`
        );
      }
      this.state.stability = this.clampInt(
        this.state.stability + delta.stabilityChange,
        0,
        100,
        this.state.stability
      );
      let integrationGain = 1;
      for (const key of Object.keys(SAMURAI_POLICIES)) {
        if (this.state.samuraiPolicies[key]) {
          integrationGain += SAMURAI_POLICIES[key].integrationRate;
        }
      }
      this.state.samuraiIntegrated = Math.min(
        100,
        this.state.samuraiIntegrated + integrationGain
      );
      if (this.state.activeMission) {
        this.state.activeMission.turnsRemaining -= 1;
        if (this.state.activeMission.turnsRemaining <= 0) {
          const doneId = this.state.activeMission.id;
          this.state.activeMission = null;
          if (!this.state.completedMissions.includes(doneId)) {
            this.state.completedMissions.push(doneId);
            if (doneId === "constitution") {
              this.state.stability = Math.min(100, this.state.stability + 10);
            }
            this.emit("sfx", "victory");
            this.emit(
              "toast",
              `Completed: ${MISSION_MAP[doneId].name}! Permanent reforms enacted.`
            );
          }
        }
      }
      this.recomputeDerived();
      this.emit("sfx", "turn");
      this.emit("mapEffect", {
        prefectureId: "tokyo",
        text: delta.netIncome >= 0 ? `+\xA5${delta.netIncome}` : `-\xA5${Math.abs(delta.netIncome)}`,
        color: delta.netIncome >= 0 ? "#4A7C59" : "#C83E37"
      });
      if (this.state.debtRatio >= 75 && this.state.debtRatio < 100) {
        this.emit("sfx", "alert");
        this.emit("toast", `Tariff Warning: Foreign Debt at ${this.state.debtRatio}%!`);
      } else if (this.state.stability <= 25 && this.state.stability > 0) {
        this.emit("sfx", "alert");
        this.emit("toast", `Samurai Unrest Critical: Stability at ${this.state.stability}%!`);
      }
      if (this.checkEndConditions()) {
        this.emit("stateChange", this.state);
        return;
      }
      if (this.state.turn % 2 === 1) {
        const candidate = HISTORICAL_EVENTS.find(
          (ev) => !this.state.triggeredEvents.includes(ev.id) && this.state.year >= ev.minYear && this.state.year <= ev.maxYear && (!ev.condition || ev.condition(this.state))
        );
        if (candidate) {
          this.state.triggeredEvents.push(candidate.id);
          this.state.pendingEventId = candidate.id;
        }
      }
      this.emit("stateChange", this.state);
    }
    recomputeDerived() {
      const s = this.state;
      let totalRail = 0;
      let totalSchool = 0;
      let totalIndustry = 0;
      for (const p of PREFECTURES) {
        const ps = s.prefectures[p.id];
        totalRail += ps.rail;
        totalSchool += ps.school;
        totalIndustry += ps.industry;
      }
      const activeLinks = this.getActiveRailCount();
      const iwakuraEdu = s.completedMissions.includes("iwakura") ? 8 : 0;
      s.education = Math.min(100, Math.round(6 + totalSchool * 5.2 + iwakuraEdu));
      const shipBonus = s.completedMissions.includes("british_shipyards") ? 6 : 0;
      s.industry = Math.min(
        100,
        Math.round(5 + totalIndustry * 4.8 + activeLinks * 2.5 + shipBonus)
      );
      const bankingBonus = s.completedMissions.includes("prussian_banking") ? 350 : 0;
      s.debtCapacity = Math.round(800 + totalIndustry * 65 + bankingBonus);
      s.debtRatio = Math.round(s.debt / Math.max(1, s.debtCapacity) * 100);
      s.peakDebtRatio = Math.max(s.peakDebtRatio, s.debtRatio);
      const railScore = totalRail / 18 * 24 + activeLinks / RAIL_LINKS.length * 10;
      const eduScore = s.education / 100 * 20;
      const indScore = s.industry / 100 * 20;
      const samScore = s.samuraiIntegrated / 100 * 10;
      let missionScore = 0;
      if (s.completedMissions.includes("iwakura")) missionScore += 10;
      if (s.completedMissions.includes("british_shipyards")) missionScore += 8;
      if (s.completedMissions.includes("prussian_banking")) missionScore += 8;
      if (s.completedMissions.includes("constitution")) missionScore += 20;
      const debtPenalty = s.debtRatio > 60 ? Math.round((s.debtRatio - 60) * 0.45) : 0;
      s.sovereignty = this.clampInt(
        Math.round(6 + railScore + eduScore + indScore + samScore + missionScore - debtPenalty),
        0,
        100,
        16
      );
      s.lastDelta = this.calculateProjectedDelta();
      s.score = Math.round(
        s.sovereignty * 10 + s.education * 3 + s.industry * 3 + s.stability * 2 - s.debtRatio * 2
      );
    }
    checkEndConditions() {
      const s = this.state;
      if (s.screen !== "playing") return false;
      if (s.debtRatio >= 100) {
        s.screen = "gameover";
        s.victory = false;
        s.endReason = "Foreign bondholders seized Japan\u2019s treaty-port customs houses after debt exceeded safe capacity. Tariff autonomy was lost.";
        this.emit("sfx", "alert");
        return true;
      }
      if (s.stability <= 0) {
        s.screen = "gameover";
        s.victory = false;
        s.endReason = "Widespread samurai and agrarian rebellions fractured the Meiji Cabinet before modernization could be completed.";
        this.emit("sfx", "alert");
        return true;
      }
      if (s.sovereignty >= 85 && s.completedMissions.includes("constitution") && s.debtRatio < 75) {
        s.screen = "gameover";
        s.victory = true;
        s.endReason = `In ${s.year}, Japan promulgated its Constitution, linked the archipelago by rail and telegraph, and ended the unequal treaties as a sovereign industrial state!`;
        this.emit("sfx", "victory");
        return true;
      }
      if (s.year >= END_YEAR) {
        s.screen = "gameover";
        if (s.sovereignty >= 80 && s.debtRatio < 75) {
          s.victory = true;
          s.endReason = "By 1912, the Meiji Blueprint succeeded: Japan achieved universal schooling, industrial exports, and full tariff sovereignty.";
          this.emit("sfx", "victory");
        } else {
          s.victory = false;
          s.endReason = "By 1912, modernization remained incomplete. Unequal treaty pressures persisted as the Meiji era closed.";
          this.emit("sfx", "alert");
        }
        return true;
      }
      return false;
    }
    clampInt(val, min, max, fallback) {
      if (typeof val !== "number" || !Number.isFinite(val)) return fallback;
      return Math.max(min, Math.min(max, Math.round(val)));
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    audio;
    activeTab = "fiscal";
    onRestartCallback;
    onContinueCallback;
    // Cached DOM references
    elYear = document.getElementById("hud-year");
    elEra = document.getElementById("hud-era");
    elTreasury = document.getElementById("hud-treasury");
    elIncome = document.getElementById("hud-income");
    elDebt = document.getElementById("hud-debt");
    elSovereignty = document.getElementById("hud-sovereignty");
    elStability = document.getElementById("hud-stability");
    elEdu = document.getElementById("hud-edu");
    elInd = document.getElementById("hud-ind");
    elPillDebt = document.getElementById("pill-debt");
    elPillStability = document.getElementById("pill-stability");
    elMissionStatus = document.getElementById("hud-mission-status");
    elPrefDrawer = document.getElementById("prefecture-drawer");
    elPrefName = document.getElementById("pref-name");
    elPrefTrait = document.getElementById("pref-trait");
    elPrefBody = document.getElementById("pref-body");
    elCabDrawer = document.getElementById("cabinet-drawer");
    elCabBody = document.getElementById("cab-body");
    elTitleOverlay = document.getElementById("title-overlay");
    elBtnStart = document.getElementById("btn-start");
    elBtnContinue = document.getElementById("btn-continue");
    elBtnMute = document.getElementById("btn-mute");
    elBtnNext = document.getElementById("btn-next-turn");
    elEventModal = document.getElementById("event-modal");
    elEventBadge = document.getElementById("event-year-badge");
    elEventTitle = document.getElementById("event-title");
    elEventDesc = document.getElementById("event-desc");
    elEventChoices = document.getElementById("event-choices");
    elEndModal = document.getElementById("end-modal");
    elEndBadge = document.getElementById("end-badge");
    elEndTitle = document.getElementById("end-title");
    elEndDesc = document.getElementById("end-desc");
    elEndStats = document.getElementById("end-stats");
    elBtnRestart = document.getElementById("btn-restart");
    elToastStack = document.getElementById("toast-stack");
    constructor(sim, audio, callbacks) {
      this.sim = sim;
      this.audio = audio;
      this.onRestartCallback = callbacks.onRestart;
      this.onContinueCallback = callbacks.onContinue;
      this.bindStaticControls();
      if (window.innerWidth <= 900) {
        this.elPrefDrawer.classList.add("drawer-collapsed");
        this.elCabDrawer.classList.add("drawer-collapsed");
      }
      this.sim.on("stateChange", (s) => this.render(s));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.render(this.sim.state);
    }
    setContinueAvailable(available) {
      this.elBtnContinue.classList.toggle("hidden", !available);
    }
    bindStaticControls() {
      this.elBtnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.startNewGame();
      });
      this.elBtnContinue.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.onContinueCallback();
      });
      this.elBtnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.onRestartCallback();
      });
      this.elBtnNext.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.advanceTurn();
      });
      this.elBtnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.elBtnMute.textContent = muted ? "Muted" : "SFX On";
      });
      document.getElementById("btn-close-pref")?.addEventListener("click", () => {
        this.elPrefDrawer.classList.add("drawer-collapsed");
      });
      document.getElementById("btn-close-cab")?.addEventListener("click", () => {
        this.elCabDrawer.classList.add("drawer-collapsed");
      });
      document.getElementById("btn-toggle-pref")?.addEventListener("click", () => {
        const wasHidden = this.elPrefDrawer.classList.contains("drawer-collapsed");
        this.elPrefDrawer.classList.toggle("drawer-collapsed", !wasHidden);
        if (wasHidden && window.innerWidth <= 900) {
          this.elCabDrawer.classList.add("drawer-collapsed");
        }
      });
      document.getElementById("btn-toggle-cab")?.addEventListener("click", () => {
        const wasHidden = this.elCabDrawer.classList.contains("drawer-collapsed");
        this.elCabDrawer.classList.toggle("drawer-collapsed", !wasHidden);
        if (wasHidden && window.innerWidth <= 900) {
          this.elPrefDrawer.classList.add("drawer-collapsed");
        }
      });
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tab = btn.dataset.tab;
          if (!tab) return;
          this.activeTab = tab;
          document.querySelectorAll(".tab-btn").forEach(
            (b) => b.classList.toggle("active", b === btn)
          );
          this.renderCabinetPanel(this.sim.state);
        });
      });
      this.sim.on("stateChange", () => {
      });
    }
    showPrefectureDrawer() {
      this.elPrefDrawer.classList.remove("drawer-collapsed");
      if (window.innerWidth <= 900) {
        this.elCabDrawer.classList.add("drawer-collapsed");
      }
    }
    showToast(message) {
      const div = document.createElement("div");
      div.className = "toast";
      div.textContent = message;
      this.elToastStack.appendChild(div);
      setTimeout(() => {
        div.style.opacity = "0";
        div.style.transition = "opacity 0.25s";
        setTimeout(() => div.remove(), 260);
      }, 2800);
    }
    render(state) {
      const isTitle = state.screen === "title";
      this.elTitleOverlay.classList.toggle("hidden", !isTitle);
      document.getElementById("ui-root")?.classList.toggle("ui-hidden-on-title", isTitle);
      if (isTitle || state.pendingEventId || state.screen === "gameover") {
        this.elToastStack.innerHTML = "";
      }
      this.elBtnMute.textContent = this.audio.isMuted() ? "Muted" : "SFX On";
      const meijiYear = state.year - START_YEAR + 1;
      this.elYear.textContent = String(state.year);
      this.elEra.textContent = `Meiji Year ${meijiYear}`;
      this.elTreasury.textContent = `\xA5${state.treasury}`;
      const net = state.lastDelta.netIncome;
      this.elIncome.textContent = net >= 0 ? `+${net}` : `${net}`;
      this.elIncome.className = `stat-delta ${net >= 0 ? "delta-pos" : "delta-neg"}`;
      this.elDebt.textContent = `${state.debtRatio}%`;
      this.elPillDebt.classList.toggle("warn", state.debtRatio >= 55 && state.debtRatio < 75);
      this.elPillDebt.classList.toggle("danger", state.debtRatio >= 75);
      this.elSovereignty.textContent = String(state.sovereignty);
      this.elStability.textContent = `${state.stability}%`;
      this.elPillStability.classList.toggle("warn", state.stability <= 40 && state.stability > 25);
      this.elPillStability.classList.toggle("danger", state.stability <= 25);
      this.elEdu.textContent = String(state.education);
      this.elInd.textContent = String(state.industry);
      this.elBtnNext.disabled = state.screen !== "playing" || Boolean(state.pendingEventId);
      if (state.activeMission) {
        const m = MISSION_MAP[state.activeMission.id];
        const yrsLeft = state.activeMission.turnsRemaining * YEARS_PER_TURN;
        this.elMissionStatus.textContent = `Mission Abroad: ${m.name} (${yrsLeft} yrs left)`;
      } else if (state.completedMissions.includes("constitution")) {
        this.elMissionStatus.textContent = "Meiji Constitution Enacted \u2022 Aim for 85+ Sovereignty";
      } else {
        this.elMissionStatus.textContent = `Active Rails: ${this.sim.getActiveRailCount()}/${RAIL_LINKS.length} \u2022 Samurai Integrated: ${state.samuraiIntegrated}%`;
      }
      this.renderPrefecturePanel(state);
      this.renderCabinetPanel(state);
      this.renderEventModal(state);
      this.renderEndModal(state);
    }
    renderPrefecturePanel(state) {
      const cfg = PREFECTURE_MAP[state.selectedPrefecture];
      const ps = state.prefectures[state.selectedPrefecture];
      this.elPrefName.textContent = `${cfg.name} (${cfg.region})`;
      this.elPrefTrait.textContent = cfg.traitTitle;
      this.elPrefBody.innerHTML = "";
      const traitBox = document.createElement("div");
      traitBox.className = "card-desc";
      traitBox.style.padding = "2px 2px 4px";
      traitBox.textContent = cfg.traitDesc;
      this.elPrefBody.appendChild(traitBox);
      const buildTypes = ["rail", "school", "industry"];
      for (const type of buildTypes) {
        const lv = ps[type];
        const meta = BUILD_META[type];
        const cost = this.sim.getUpgradeCost(cfg.id, type);
        const isShipyard = type === "industry" && cfg.industryKind === "shipyard";
        const iconPath = isShipyard ? "assets/sprites/icon_shipyard.png" : meta.icon;
        const title = isShipyard ? "Naval Shipyard" : meta.name;
        const card = document.createElement("div");
        card.className = "card";
        const top = document.createElement("div");
        top.className = "card-top";
        top.innerHTML = `
        <img class="card-icon" src="${iconPath}" alt="${title}" />
        <div class="card-title-row">
          <span class="card-title">${title}</span>
          <span class="level-tag">Lv ${lv}/3</span>
        </div>
      `;
        const desc = document.createElement("div");
        desc.className = "card-desc";
        desc.textContent = lv < 3 ? `Next: ${meta.levels[lv]} \u2014 ${meta.desc}` : "Fully modernized in this prefecture.";
        const footer = document.createElement("div");
        footer.className = "card-footer";
        const costEl = document.createElement("span");
        costEl.className = "cost-tag";
        costEl.textContent = lv < 3 ? `\xA5${cost}` : "MAXED";
        const btn = document.createElement("button");
        btn.className = lv < 3 ? "btn btn-ink" : "btn btn-parchment";
        btn.textContent = lv < 3 ? lv === 0 ? "Build" : "Upgrade" : "Complete";
        btn.disabled = lv >= 3 || state.treasury < cost || state.screen !== "playing" || Boolean(state.pendingEventId);
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.sim.upgradePrefecture(cfg.id, type);
        });
        footer.append(costEl, btn);
        card.append(top, desc, footer);
        this.elPrefBody.appendChild(card);
      }
    }
    renderCabinetPanel(state) {
      this.elCabBody.innerHTML = "";
      if (this.activeTab === "fiscal") {
        const d = state.lastDelta;
        const taxCard = document.createElement("div");
        taxCard.className = "card";
        taxCard.innerHTML = `
        <div class="card-title-row">
          <span class="card-title">Land-Tax Reform Rate</span>
          <span class="level-tag">+\xA5${d.taxIncome}/turn</span>
        </div>
        <div class="card-desc">${TAX_CONFIG[state.taxLevel].hint}</div>
      `;
        const taxRow = document.createElement("div");
        taxRow.className = "tax-group";
        ["low", "balanced", "heavy"].forEach((lvl) => {
          const b = document.createElement("button");
          b.className = `tax-btn ${state.taxLevel === lvl ? "active" : ""}`;
          b.textContent = TAX_CONFIG[lvl].label;
          b.addEventListener("click", () => this.sim.setTaxLevel(lvl));
          taxRow.appendChild(b);
        });
        taxCard.appendChild(taxRow);
        this.elCabBody.appendChild(taxCard);
        const debtCard = document.createElement("div");
        debtCard.className = "card";
        const fillColor = state.debtRatio >= 75 ? "#C83E37" : state.debtRatio >= 50 ? "#D4A843" : "#4A7C59";
        debtCard.innerHTML = `
        <div class="card-title-row">
          <span class="card-title">Foreign Loans &amp; Tariff Risk</span>
          <span class="level-tag">\xA5${state.debt} / \xA5${state.debtCapacity}</span>
        </div>
        <div class="meter-bar">
          <div class="meter-fill" style="width:${Math.min(100, state.debtRatio)}%; background:${fillColor};"></div>
          <div class="meter-threshold" title="75% Danger Threshold"></div>
        </div>
        <div class="card-desc">
          Interest: <strong>-\xA5${d.debtInterest}/turn</strong>. Exceeding 100% triggers foreign customs seizure!
        </div>
      `;
        const loanActions = document.createElement("div");
        loanActions.className = "card-footer";
        const btnBorrow = document.createElement("button");
        btnBorrow.className = "btn btn-parchment";
        btnBorrow.textContent = "Borrow +\xA5400";
        btnBorrow.disabled = state.screen !== "playing" || Boolean(state.pendingEventId);
        btnBorrow.addEventListener("click", () => this.sim.borrowForeignLoan());
        const btnRepay = document.createElement("button");
        btnRepay.className = "btn btn-ink";
        btnRepay.textContent = "Repay \xA5250";
        btnRepay.disabled = state.debt <= 0 || state.treasury <= 0 || state.screen !== "playing" || Boolean(state.pendingEventId);
        btnRepay.addEventListener("click", () => this.sim.repayForeignLoan());
        loanActions.append(btnBorrow, btnRepay);
        debtCard.appendChild(loanActions);
        this.elCabBody.appendChild(debtCard);
        const budgetCard = document.createElement("div");
        budgetCard.className = "card";
        budgetCard.innerHTML = `
        <div class="card-title">Projected Turn Ledger</div>
        <div class="card-desc">
          Land Tax: <strong>+\xA5${d.taxIncome}</strong> \u2022 Exports: <strong>+\xA5${d.exportIncome}</strong><br/>
          Samurai Programs: <strong>-\xA5${d.policyUpkeep}</strong> \u2022 Interest: <strong>-\xA5${d.debtInterest}</strong><br/>
          Net Balance: <strong>${d.netIncome >= 0 ? "+" : ""}\xA5${d.netIncome}</strong> \u2022 Stability: <strong>${d.stabilityChange >= 0 ? "+" : ""}${d.stabilityChange}%</strong>
        </div>
      `;
        this.elCabBody.appendChild(budgetCard);
      } else if (this.activeTab === "samurai") {
        const progCard = document.createElement("div");
        progCard.className = "card";
        progCard.innerHTML = `
        <div class="card-title-row">
          <span class="card-title">Samurai Civil Integration</span>
          <span class="level-tag">${state.samuraiIntegrated}%</span>
        </div>
        <div class="meter-bar">
          <div class="meter-fill" style="width:${state.samuraiIntegrated}%; background:#4A7C59;"></div>
        </div>
        <div class="card-desc">
          Transitioning feudal retainers into salaried civil servants reduces unrest and raises tax efficiency.
        </div>
      `;
        this.elCabBody.appendChild(progCard);
        Object.keys(SAMURAI_POLICIES).forEach((pid) => {
          const pol = SAMURAI_POLICIES[pid];
          const active = state.samuraiPolicies[pid];
          const card = document.createElement("div");
          card.className = "card";
          card.innerHTML = `
          <div class="card-title-row">
            <span class="card-title">${pol.name}</span>
            <span class="cost-tag">-\xA5${pol.upkeep}/turn</span>
          </div>
          <div class="card-desc">${pol.desc} (+${pol.stabilityBonus} Stability, +${pol.integrationRate}% Integration)</div>
        `;
          const footer = document.createElement("div");
          footer.className = "policy-toggle";
          const status = document.createElement("span");
          status.className = "level-tag";
          status.textContent = active ? "FUNDED" : "INACTIVE";
          const btn = document.createElement("button");
          btn.className = active ? "btn btn-primary" : "btn btn-ink";
          btn.textContent = active ? "Suspend" : "Fund Program";
          btn.addEventListener("click", () => this.sim.toggleSamuraiPolicy(pid));
          footer.append(status, btn);
          card.appendChild(footer);
          this.elCabBody.appendChild(card);
        });
      } else {
        for (const m of MISSIONS) {
          const completed = state.completedMissions.includes(m.id);
          const active = state.activeMission?.id === m.id;
          const check = this.sim.canStartMission(m.id);
          const card = document.createElement("div");
          card.className = "card";
          card.innerHTML = `
          <div class="card-title-row">
            <span class="card-title">${m.name}</span>
            <span class="level-tag">${completed ? "ENACTED" : active ? `${state.activeMission.turnsRemaining * YEARS_PER_TURN} yrs` : `\xA5${m.cost}`}</span>
          </div>
          <div class="card-desc"><strong>${m.subtitle}</strong> \u2014 ${m.description}</div>
          <div class="card-desc" style="color:#355C41; font-weight:700;">${m.effectText}</div>
        `;
          const footer = document.createElement("div");
          footer.className = "card-footer";
          const reqText = document.createElement("span");
          reqText.className = "card-desc";
          reqText.textContent = completed ? "Permanent reform active" : active ? "Delegation currently abroad" : check.ok ? `Duration: ${m.turns * YEARS_PER_TURN} yrs` : check.reason || "";
          const btn = document.createElement("button");
          btn.className = m.id === "constitution" ? "btn btn-gold" : "btn btn-ink";
          btn.textContent = completed ? "Done" : active ? "In Progress" : m.id === "constitution" ? "Promulgate" : "Dispatch";
          btn.disabled = completed || active || !check.ok || Boolean(state.pendingEventId);
          btn.addEventListener("click", () => this.sim.startMission(m.id));
          footer.append(reqText, btn);
          card.appendChild(footer);
          this.elCabBody.appendChild(card);
        }
      }
    }
    renderEventModal(state) {
      const ev = this.sim.getPendingEvent();
      if (!ev || state.screen !== "playing") {
        this.elEventModal.classList.add("hidden");
        return;
      }
      this.elEventModal.classList.remove("hidden");
      this.elEventBadge.textContent = `CABINET DISPATCH \u2022 ${state.year}`;
      this.elEventTitle.textContent = ev.title;
      this.elEventDesc.textContent = ev.description;
      this.elEventChoices.innerHTML = "";
      ev.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.className = "btn choice-btn";
        btn.innerHTML = `
        <span>${choice.label}</span>
        <span class="choice-effect">${choice.effectHint}</span>
      `;
        btn.addEventListener("click", () => this.sim.resolveEventChoice(idx));
        this.elEventChoices.appendChild(btn);
      });
    }
    renderEndModal(state) {
      if (state.screen !== "gameover") {
        this.elEndModal.classList.add("hidden");
        return;
      }
      this.elEndModal.classList.remove("hidden");
      this.elEndBadge.textContent = state.victory ? "SOVEREIGNTY SECURED" : "CABINET DISSOLVED";
      this.elEndBadge.style.background = state.victory ? "#4A7C59" : "#C83E37";
      this.elEndTitle.textContent = state.victory ? "The Meiji Blueprint Succeeded" : "Modernization Halted";
      this.elEndDesc.textContent = state.endReason;
      const activeRails = this.sim.getActiveRailCount();
      const constStatus = state.completedMissions.includes("constitution") ? "Enacted" : "Not Enacted";
      this.elEndStats.innerHTML = `
      <div class="summary-box"><div class="k">Final Year</div><div class="v">${state.year}</div></div>
      <div class="summary-box"><div class="k">Sovereignty Index</div><div class="v">${state.sovereignty}/100</div></div>
      <div class="summary-box"><div class="k">Rail Network</div><div class="v">${activeRails}/${RAIL_LINKS.length} Lines</div></div>
      <div class="summary-box"><div class="k">Education / Industry</div><div class="v">${state.education} / ${state.industry}</div></div>
      <div class="summary-box"><div class="k">Peak Foreign Debt</div><div class="v">${state.peakDebtRatio}%</div></div>
      <div class="summary-box"><div class="k">Constitution</div><div class="v">${constStatus}</div></div>
    `;
    }
  };

  // src/main.ts
  var SAVE_KEY = "meiji_blueprint_save_v1";
  var HIGH_SCORE_KEY = "meiji_blueprint_best_score";
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const audio = new GameAudio();
    void audio.init();
    const sim = new MeijiSimulation();
    const mapScene = new MapScene();
    mapScene.setSimulation(sim);
    sim.on("sfx", (key) => audio.play(key));
    let savedRun = null;
    let bestScore = 0;
    const hud = new HudController(sim, audio, {
      onRestart: () => {
        void deleteState(SAVE_KEY);
        sim.startNewGame();
      },
      onContinue: () => {
        if (savedRun && sim.hydrateState(savedRun)) {
          hud.showToast(`Resumed Meiji Cabinet in ${sim.state.year}.`);
        } else {
          sim.startNewGame();
        }
      }
    });
    let lastSelected = sim.state.selectedPrefecture;
    sim.on("stateChange", (st) => {
      if (st.screen === "playing" && st.selectedPrefecture !== lastSelected) {
        lastSelected = st.selectedPrefecture;
        hud.showPrefectureDrawer();
      }
      if (st.screen === "gameover") {
        bestScore = Math.max(bestScore, st.score);
        void saveState(HIGH_SCORE_KEY, bestScore);
        void deleteState(SAVE_KEY);
      }
    });
    loadState(SAVE_KEY, null).then((loaded) => {
      if (loaded && loaded.screen === "playing") {
        savedRun = loaded;
        hud.setContinueAvailable(true);
      }
    });
    loadState(HIGH_SCORE_KEY, 0).then((score) => {
      if (typeof score === "number" && Number.isFinite(score)) {
        bestScore = score;
      }
    });
    registerAutoSave(
      () => {
        if (sim.state.screen === "playing") {
          return {
            [SAVE_KEY]: sim.state,
            [HIGH_SCORE_KEY]: Math.max(bestScore, sim.state.score)
          };
        }
        return {
          [HIGH_SCORE_KEY]: Math.max(bestScore, sim.state.score)
        };
      },
      { intervalMs: 12e3 }
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#0E2238",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    window.addEventListener("keydown", (e) => {
      if (sim.state.screen !== "playing") return;
      if (sim.state.pendingEventId) {
        if (e.key === "1") {
          sim.resolveEventChoice(0);
        } else if (e.key === "2") {
          sim.resolveEventChoice(1);
        }
        return;
      }
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        audio.unlockAndStartBgm();
        sim.advanceTurn();
      } else if (e.key.toLowerCase() === "m") {
        audio.toggleMute();
        hud.render(sim.state);
      } else if (e.code === "ArrowRight" || e.code === "KeyD") {
        const idx = PREFECTURES.findIndex((p) => p.id === sim.state.selectedPrefecture);
        const next = PREFECTURES[(idx + 1) % PREFECTURES.length];
        sim.selectPrefecture(next.id);
      } else if (e.code === "ArrowLeft" || e.code === "KeyA") {
        const idx = PREFECTURES.findIndex((p) => p.id === sim.state.selectedPrefecture);
        const prev = PREFECTURES[(idx - 1 + PREFECTURES.length) % PREFECTURES.length];
        sim.selectPrefecture(prev.id);
      } else if (e.key >= "1" && e.key <= "6") {
        const idx = parseInt(e.key, 10) - 1;
        if (PREFECTURES[idx]) {
          sim.selectPrefecture(PREFECTURES[idx].id);
        }
      }
    });
    const syncWindowState = () => {
      if (!window.game) return;
      window.game.state = {
        screen: sim.state.screen,
        score: sim.state.score,
        lives: sim.state.stability,
        year: sim.state.year,
        treasury: sim.state.treasury,
        debtRatio: sim.state.debtRatio,
        sovereignty: sim.state.sovereignty,
        stability: sim.state.stability,
        player: { selectedPrefecture: sim.state.selectedPrefecture }
      };
    };
    window.game = {
      state: {
        screen: sim.state.screen,
        score: sim.state.score,
        lives: sim.state.stability,
        year: sim.state.year,
        treasury: sim.state.treasury,
        debtRatio: sim.state.debtRatio,
        sovereignty: sim.state.sovereignty,
        stability: sim.state.stability,
        player: { selectedPrefecture: sim.state.selectedPrefecture }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 30));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          mapScene.stepVisuals(dt);
        }
        syncWindowState();
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      startNewGame() {
        sim.startNewGame();
      },
      advanceTurn() {
        sim.advanceTurn();
      },
      selectPrefecture(id) {
        sim.selectPrefecture(id);
      },
      upgradePrefecture(id, type) {
        return sim.upgradePrefecture(id, type);
      },
      borrowForeignLoan() {
        sim.borrowForeignLoan();
      },
      repayForeignLoan() {
        sim.repayForeignLoan();
      }
    };
    sim.on("stateChange", syncWindowState);
    syncWindowState();
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUczYVBKby9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9kYXRhLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgZGVsZXRlU3RhdGUsXG4gIGxvYWRTdGF0ZSxcbiAgcmVnaXN0ZXJBdXRvU2F2ZSxcbiAgc2F2ZVN0YXRlLFxufSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgUFJFRkVDVFVSRVMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBNZWlqaVNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBHYW1lU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdtZWlqaV9ibHVlcHJpbnRfc2F2ZV92MSc7XG5jb25zdCBISUdIX1NDT1JFX0tFWSA9ICdtZWlqaV9ibHVlcHJpbnRfYmVzdF9zY29yZSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gRW5zdXJlIG9mZmxpbmUgT0ZMIGZvbnRzIGFyZSByZWFkeSBiZWZvcmUgUGhhc2VyIHJlbmRlcnMgbWFwIGxhYmVsc1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGdyYWNlZnVsbHkgaWYgZm9udCBBUEkgaXMgdW5hdmFpbGFibGVcbiAgICB9XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5pbml0KCk7XG5cbiAgY29uc3Qgc2ltID0gbmV3IE1laWppU2ltdWxhdGlvbigpO1xuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuICBtYXBTY2VuZS5zZXRTaW11bGF0aW9uKHNpbSk7XG5cbiAgLy8gV2lyZSBhdWRpbyBldmVudHMgZnJvbSBzaW11bGF0aW9uXG4gIHNpbS5vbignc2Z4JywgKGtleSkgPT4gYXVkaW8ucGxheShrZXkpKTtcblxuICAvLyBMb2FkIHNhdmVkIGdhbWUgKGlmIGFueSkgd2l0aG91dCBibG9ja2luZyBib290XG4gIGxldCBzYXZlZFJ1bjogUGFydGlhbDxHYW1lU3RhdGU+IHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZXN0U2NvcmUgPSAwO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHNpbSwgYXVkaW8sIHtcbiAgICBvblJlc3RhcnQ6ICgpID0+IHtcbiAgICAgIHZvaWQgZGVsZXRlU3RhdGUoU0FWRV9LRVkpO1xuICAgICAgc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0sXG4gICAgb25Db250aW51ZTogKCkgPT4ge1xuICAgICAgaWYgKHNhdmVkUnVuICYmIHNpbS5oeWRyYXRlU3RhdGUoc2F2ZWRSdW4pKSB7XG4gICAgICAgIGh1ZC5zaG93VG9hc3QoYFJlc3VtZWQgTWVpamkgQ2FiaW5ldCBpbiAke3NpbS5zdGF0ZS55ZWFyfS5gKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIH1cbiAgICB9LFxuICB9KTtcblxuICAvLyBXaGVuIGEgcHJlZmVjdHVyZSBpcyBzZWxlY3RlZCBieSBjbGlja2luZyB0aGUgbWFwLCByZXZlYWwgaXRzIGRyYXdlciBjbGVhbmx5XG4gIGxldCBsYXN0U2VsZWN0ZWQgPSBzaW0uc3RhdGUuc2VsZWN0ZWRQcmVmZWN0dXJlO1xuICBzaW0ub24oJ3N0YXRlQ2hhbmdlJywgKHN0KSA9PiB7XG4gICAgaWYgKHN0LnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHN0LnNlbGVjdGVkUHJlZmVjdHVyZSAhPT0gbGFzdFNlbGVjdGVkKSB7XG4gICAgICBsYXN0U2VsZWN0ZWQgPSBzdC5zZWxlY3RlZFByZWZlY3R1cmU7XG4gICAgICBodWQuc2hvd1ByZWZlY3R1cmVEcmF3ZXIoKTtcbiAgICB9XG4gICAgaWYgKHN0LnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgYmVzdFNjb3JlID0gTWF0aC5tYXgoYmVzdFNjb3JlLCBzdC5zY29yZSk7XG4gICAgICB2b2lkIHNhdmVTdGF0ZShISUdIX1NDT1JFX0tFWSwgYmVzdFNjb3JlKTtcbiAgICAgIHZvaWQgZGVsZXRlU3RhdGUoU0FWRV9LRVkpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gSHlkcmF0ZSBzdG9yYWdlIGFzeW5jaHJvbm91c2x5XG4gIGxvYWRTdGF0ZTxQYXJ0aWFsPEdhbWVTdGF0ZT4gfCBudWxsPihTQVZFX0tFWSwgbnVsbCkudGhlbigobG9hZGVkKSA9PiB7XG4gICAgaWYgKGxvYWRlZCAmJiBsb2FkZWQuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHNhdmVkUnVuID0gbG9hZGVkO1xuICAgICAgaHVkLnNldENvbnRpbnVlQXZhaWxhYmxlKHRydWUpO1xuICAgIH1cbiAgfSk7XG4gIGxvYWRTdGF0ZTxudW1iZXI+KEhJR0hfU0NPUkVfS0VZLCAwKS50aGVuKChzY29yZSkgPT4ge1xuICAgIGlmICh0eXBlb2Ygc2NvcmUgPT09ICdudW1iZXInICYmIE51bWJlci5pc0Zpbml0ZShzY29yZSkpIHtcbiAgICAgIGJlc3RTY29yZSA9IHNjb3JlO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gQXV0by1zYXZlIGFjdGl2ZSBydW4gcGVyaW9kaWNhbGx5ICYgb24gdGFiIGNsb3NlXG4gIHJlZ2lzdGVyQXV0b1NhdmUoXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKHNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIFtTQVZFX0tFWV06IHNpbS5zdGF0ZSxcbiAgICAgICAgICBbSElHSF9TQ09SRV9LRVldOiBNYXRoLm1heChiZXN0U2NvcmUsIHNpbS5zdGF0ZS5zY29yZSksXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgICByZXR1cm4ge1xuICAgICAgICBbSElHSF9TQ09SRV9LRVldOiBNYXRoLm1heChiZXN0U2NvcmUsIHNpbS5zdGF0ZS5zY29yZSksXG4gICAgICB9O1xuICAgIH0sXG4gICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9XG4gICk7XG5cbiAgLy8gSW5pdGlhbGl6ZSBQaGFzZXIgNFxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwRTIyMzgnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIHBsYXllcnNcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGlmIChzaW0uc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAoc2ltLnN0YXRlLnBlbmRpbmdFdmVudElkKSB7XG4gICAgICBpZiAoZS5rZXkgPT09ICcxJykge1xuICAgICAgICBzaW0ucmVzb2x2ZUV2ZW50Q2hvaWNlKDApO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzInKSB7XG4gICAgICAgIHNpbS5yZXNvbHZlRXZlbnRDaG9pY2UoMSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLmFkdmFuY2VUdXJuKCk7XG4gICAgfSBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnbScpIHtcbiAgICAgIGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIGh1ZC5yZW5kZXIoc2ltLnN0YXRlKTtcbiAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0Fycm93UmlnaHQnIHx8IGUuY29kZSA9PT0gJ0tleUQnKSB7XG4gICAgICBjb25zdCBpZHggPSBQUkVGRUNUVVJFUy5maW5kSW5kZXgoKHApID0+IHAuaWQgPT09IHNpbS5zdGF0ZS5zZWxlY3RlZFByZWZlY3R1cmUpO1xuICAgICAgY29uc3QgbmV4dCA9IFBSRUZFQ1RVUkVTWyhpZHggKyAxKSAlIFBSRUZFQ1RVUkVTLmxlbmd0aF07XG4gICAgICBzaW0uc2VsZWN0UHJlZmVjdHVyZShuZXh0LmlkKTtcbiAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0Fycm93TGVmdCcgfHwgZS5jb2RlID09PSAnS2V5QScpIHtcbiAgICAgIGNvbnN0IGlkeCA9IFBSRUZFQ1RVUkVTLmZpbmRJbmRleCgocCkgPT4gcC5pZCA9PT0gc2ltLnN0YXRlLnNlbGVjdGVkUHJlZmVjdHVyZSk7XG4gICAgICBjb25zdCBwcmV2ID0gUFJFRkVDVFVSRVNbKGlkeCAtIDEgKyBQUkVGRUNUVVJFUy5sZW5ndGgpICUgUFJFRkVDVFVSRVMubGVuZ3RoXTtcbiAgICAgIHNpbS5zZWxlY3RQcmVmZWN0dXJlKHByZXYuaWQpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkgPj0gJzEnICYmIGUua2V5IDw9ICc2Jykge1xuICAgICAgY29uc3QgaWR4ID0gcGFyc2VJbnQoZS5rZXksIDEwKSAtIDE7XG4gICAgICBpZiAoUFJFRkVDVFVSRVNbaWR4XSkge1xuICAgICAgICBzaW0uc2VsZWN0UHJlZmVjdHVyZShQUkVGRUNUVVJFU1tpZHhdLmlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSB0eXBlZCB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGRldGVybWluaXN0aWMgaW5zcGVjdGlvbiBhbmQgcGxheXRlc3RpbmdcbiAgY29uc3Qgc3luY1dpbmRvd1N0YXRlID0gKCkgPT4ge1xuICAgIGlmICghd2luZG93LmdhbWUpIHJldHVybjtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZSA9IHtcbiAgICAgIHNjcmVlbjogc2ltLnN0YXRlLnNjcmVlbixcbiAgICAgIHNjb3JlOiBzaW0uc3RhdGUuc2NvcmUsXG4gICAgICBsaXZlczogc2ltLnN0YXRlLnN0YWJpbGl0eSxcbiAgICAgIHllYXI6IHNpbS5zdGF0ZS55ZWFyLFxuICAgICAgdHJlYXN1cnk6IHNpbS5zdGF0ZS50cmVhc3VyeSxcbiAgICAgIGRlYnRSYXRpbzogc2ltLnN0YXRlLmRlYnRSYXRpbyxcbiAgICAgIHNvdmVyZWlnbnR5OiBzaW0uc3RhdGUuc292ZXJlaWdudHksXG4gICAgICBzdGFiaWxpdHk6IHNpbS5zdGF0ZS5zdGFiaWxpdHksXG4gICAgICBwbGF5ZXI6IHsgc2VsZWN0ZWRQcmVmZWN0dXJlOiBzaW0uc3RhdGUuc2VsZWN0ZWRQcmVmZWN0dXJlIH0sXG4gICAgfTtcbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBzdGF0ZToge1xuICAgICAgc2NyZWVuOiBzaW0uc3RhdGUuc2NyZWVuLFxuICAgICAgc2NvcmU6IHNpbS5zdGF0ZS5zY29yZSxcbiAgICAgIGxpdmVzOiBzaW0uc3RhdGUuc3RhYmlsaXR5LFxuICAgICAgeWVhcjogc2ltLnN0YXRlLnllYXIsXG4gICAgICB0cmVhc3VyeTogc2ltLnN0YXRlLnRyZWFzdXJ5LFxuICAgICAgZGVidFJhdGlvOiBzaW0uc3RhdGUuZGVidFJhdGlvLFxuICAgICAgc292ZXJlaWdudHk6IHNpbS5zdGF0ZS5zb3ZlcmVpZ250eSxcbiAgICAgIHN0YWJpbGl0eTogc2ltLnN0YXRlLnN0YWJpbGl0eSxcbiAgICAgIHBsYXllcjogeyBzZWxlY3RlZFByZWZlY3R1cmU6IHNpbS5zdGF0ZS5zZWxlY3RlZFByZWZlY3R1cmUgfSxcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogMzApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIG1hcFNjZW5lLnN0ZXBWaXN1YWxzKGR0KTtcbiAgICAgIH1cbiAgICAgIHN5bmNXaW5kb3dTdGF0ZSgpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ01hcFNjZW5lJyk7XG4gICAgfSxcbiAgICBzdGFydE5ld0dhbWUoKSB7XG4gICAgICBzaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSxcbiAgICBhZHZhbmNlVHVybigpIHtcbiAgICAgIHNpbS5hZHZhbmNlVHVybigpO1xuICAgIH0sXG4gICAgc2VsZWN0UHJlZmVjdHVyZShpZCkge1xuICAgICAgc2ltLnNlbGVjdFByZWZlY3R1cmUoaWQpO1xuICAgIH0sXG4gICAgdXBncmFkZVByZWZlY3R1cmUoaWQsIHR5cGUpIHtcbiAgICAgIHJldHVybiBzaW0udXBncmFkZVByZWZlY3R1cmUoaWQsIHR5cGUpO1xuICAgIH0sXG4gICAgYm9ycm93Rm9yZWlnbkxvYW4oKSB7XG4gICAgICBzaW0uYm9ycm93Rm9yZWlnbkxvYW4oKTtcbiAgICB9LFxuICAgIHJlcGF5Rm9yZWlnbkxvYW4oKSB7XG4gICAgICBzaW0ucmVwYXlGb3JlaWduTG9hbigpO1xuICAgIH0sXG4gIH07XG5cbiAgc2ltLm9uKCdzdGF0ZUNoYW5nZScsIHN5bmNXaW5kb3dTdGF0ZSk7XG4gIHN5bmNXaW5kb3dTdGF0ZSgpO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnc3RhbXAnXG4gIHwgJ3JhaWwnXG4gIHwgJ3NjaG9vbCdcbiAgfCAnaW5kdXN0cnknXG4gIHwgJ3R1cm4nXG4gIHwgJ2FsZXJ0J1xuICB8ICd2aWN0b3J5JztcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgbWdyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdtZWlqaV9ibHVlcHJpbnRfbXV0ZScsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDYwLFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tZ3IubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX21laWppLm1wMycsXG4gICAgICBzdGFtcDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhbXAud2F2JyxcbiAgICAgIHJhaWw6ICdhc3NldHMvYXVkaW8vc2Z4X3JhaWwud2F2JyxcbiAgICAgIHNjaG9vbDogJ2Fzc2V0cy9hdWRpby9zZnhfc2Nob29sLndhdicsXG4gICAgICBpbmR1c3RyeTogJ2Fzc2V0cy9hdWRpby9zZnhfaW5kdXN0cnkud2F2JyxcbiAgICAgIHR1cm46ICdhc3NldHMvYXVkaW8vc2Z4X3R1cm4ud2F2JyxcbiAgICAgIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGVydC53YXYnLFxuICAgICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA3MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheShrZXk6IFNmeEtleSk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIHRoaXMubWdyLnBsYXlTZngoa2V5LCB7IGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gICAgaWYgKCFtdXRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgfVxuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHtcbiAgQnVpbGRUeXBlLFxuICBHYW1lRXZlbnQsXG4gIE1pc3Npb25Db25maWcsXG4gIE1pc3Npb25JZCxcbiAgUHJlZmVjdHVyZUNvbmZpZyxcbiAgUHJlZmVjdHVyZUlkLFxuICBSYWlsTGluayxcbiAgU2FtdXJhaVBvbGljeUlkLFxuICBUYXhMZXZlbCxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTVEFSVF9ZRUFSID0gMTg2ODtcbmV4cG9ydCBjb25zdCBFTkRfWUVBUiA9IDE5MTI7XG5leHBvcnQgY29uc3QgWUVBUlNfUEVSX1RVUk4gPSAyO1xuXG5leHBvcnQgY29uc3QgUFJFRkVDVFVSRVM6IFByZWZlY3R1cmVDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnbmFnYXNha2knLFxuICAgIG5hbWU6ICdOYWdhc2FraScsXG4gICAgcmVnaW9uOiAnS3l1c2h1JyxcbiAgICBueDogMC4xNjgsXG4gICAgbnk6IDAuNjI1LFxuICAgIHRyYWl0VGl0bGU6ICdUcmVhdHkgUG9ydCAmIERyeWRvY2tzJyxcbiAgICB0cmFpdERlc2M6ICctMjAlIFNoaXB5YXJkIGNvc3QsICsyNSUgbWFyaXRpbWUgZXhwb3J0IHJldmVudWUuJyxcbiAgICBpbmR1c3RyeUtpbmQ6ICdzaGlweWFyZCcsXG4gICAgcmFpbENvc3RNdWx0OiAxLjAsXG4gICAgc2Nob29sQ29zdE11bHQ6IDEuMCxcbiAgICBpbmR1c3RyeUNvc3RNdWx0OiAwLjgsXG4gICAgZXhwb3J0TXVsdDogMS4yNSxcbiAgICB1bnJlc3RQcmVzc3VyZTogMS41LFxuICB9LFxuICB7XG4gICAgaWQ6ICdrYW5zYWknLFxuICAgIG5hbWU6ICdPc2FrYVx1MjAxM0t5b3RvJyxcbiAgICByZWdpb246ICdLYW5zYWknLFxuICAgIG54OiAwLjQwNSxcbiAgICBueTogMC42NTUsXG4gICAgdHJhaXRUaXRsZTogJ01lcmNoYW50ICYgU2lsayBIZWFydGxhbmQnLFxuICAgIHRyYWl0RGVzYzogJysyMCUgdGV4dGlsZSBleHBvcnQgcmV2ZW51ZSwgc3Ryb25nIGJhbmtpbmcgaGVyaXRhZ2UuJyxcbiAgICBpbmR1c3RyeUtpbmQ6ICdtaWxsJyxcbiAgICByYWlsQ29zdE11bHQ6IDAuOTUsXG4gICAgc2Nob29sQ29zdE11bHQ6IDAuOTUsXG4gICAgaW5kdXN0cnlDb3N0TXVsdDogMC45NSxcbiAgICBleHBvcnRNdWx0OiAxLjIsXG4gICAgdW5yZXN0UHJlc3N1cmU6IDAuNixcbiAgfSxcbiAge1xuICAgIGlkOiAnbmFnb3lhJyxcbiAgICBuYW1lOiAnTmFnb3lhJyxcbiAgICByZWdpb246ICdDaHVidScsXG4gICAgbng6IDAuNDkyLFxuICAgIG55OiAwLjY5NSxcbiAgICB0cmFpdFRpdGxlOiAnQ2VudHJhbCBSYWlsICYgU2lsayBOZXh1cycsXG4gICAgdHJhaXREZXNjOiAnLTE1JSBSYWlsIGNvc3Q7IGJyaWRnZXMgS2FudG8gYW5kIEthbnNhaSB0cmFkZS4nLFxuICAgIGluZHVzdHJ5S2luZDogJ21pbGwnLFxuICAgIHJhaWxDb3N0TXVsdDogMC44NSxcbiAgICBzY2hvb2xDb3N0TXVsdDogMS4wLFxuICAgIGluZHVzdHJ5Q29zdE11bHQ6IDEuMCxcbiAgICBleHBvcnRNdWx0OiAxLjEsXG4gICAgdW5yZXN0UHJlc3N1cmU6IDAuNSxcbiAgfSxcbiAge1xuICAgIGlkOiAndG9reW8nLFxuICAgIG5hbWU6ICdUb2t5b1x1MjAxM1lva29oYW1hJyxcbiAgICByZWdpb246ICdLYW50bycsXG4gICAgbng6IDAuNTg1LFxuICAgIG55OiAwLjY4MCxcbiAgICB0cmFpdFRpdGxlOiAnSW1wZXJpYWwgQ2FwaXRhbCcsXG4gICAgdHJhaXREZXNjOiAnQ2FiaW5ldCBzZWF0OyBzdGFydHMgd2l0aCBKYXBhblx1MjAxOXMgZmlyc3QgcmFpbCAmIHNjaG9vbC4nLFxuICAgIGluZHVzdHJ5S2luZDogJ3NoaXB5YXJkJyxcbiAgICByYWlsQ29zdE11bHQ6IDAuOSxcbiAgICBzY2hvb2xDb3N0TXVsdDogMC45LFxuICAgIGluZHVzdHJ5Q29zdE11bHQ6IDEuMCxcbiAgICBleHBvcnRNdWx0OiAxLjE1LFxuICAgIHVucmVzdFByZXNzdXJlOiAwLjQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NlbmRhaScsXG4gICAgbmFtZTogJ1NlbmRhaScsXG4gICAgcmVnaW9uOiAnVG9ob2t1JyxcbiAgICBueDogMC42NzIsXG4gICAgbnk6IDAuNTA1LFxuICAgIHRyYWl0VGl0bGU6ICdOb3J0aGVybiBTYW11cmFpIERvbWFpbicsXG4gICAgdHJhaXREZXNjOiAnSGlnaGVyIHNhbXVyYWkgdW5yZXN0IHVubGVzcyBjYWxtZWQgYnkgc2Nob29scyAmIHJlZm9ybS4nLFxuICAgIGluZHVzdHJ5S2luZDogJ21pbGwnLFxuICAgIHJhaWxDb3N0TXVsdDogMS4wNSxcbiAgICBzY2hvb2xDb3N0TXVsdDogMC45LFxuICAgIGluZHVzdHJ5Q29zdE11bHQ6IDEuMCxcbiAgICBleHBvcnRNdWx0OiAxLjAsXG4gICAgdW5yZXN0UHJlc3N1cmU6IDIuMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FwcG9ybycsXG4gICAgbmFtZTogJ1NhcHBvcm8nLFxuICAgIHJlZ2lvbjogJ0hva2thaWRvJyxcbiAgICBueDogMC43NzUsXG4gICAgbnk6IDAuMjc1LFxuICAgIHRyYWl0VGl0bGU6ICdOb3J0aGVybiBEZXZlbG9wbWVudCBGcm9udGllcicsXG4gICAgdHJhaXREZXNjOiAnRnJvbnRpZXIgY29hbCAmIHJhaWwgaHViOyArMjAlIGV4cG9ydCBvbmNlIGxpbmtlZCBieSByYWlsLicsXG4gICAgaW5kdXN0cnlLaW5kOiAnc2hpcHlhcmQnLFxuICAgIHJhaWxDb3N0TXVsdDogMS4xLFxuICAgIHNjaG9vbENvc3RNdWx0OiAxLjAsXG4gICAgaW5kdXN0cnlDb3N0TXVsdDogMC45LFxuICAgIGV4cG9ydE11bHQ6IDEuMixcbiAgICB1bnJlc3RQcmVzc3VyZTogMC4zLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFBSRUZFQ1RVUkVfTUFQOiBSZWNvcmQ8UHJlZmVjdHVyZUlkLCBQcmVmZWN0dXJlQ29uZmlnPiA9XG4gIFBSRUZFQ1RVUkVTLnJlZHVjZSgoYWNjLCBwKSA9PiB7XG4gICAgYWNjW3AuaWRdID0gcDtcbiAgICByZXR1cm4gYWNjO1xuICB9LCB7fSBhcyBSZWNvcmQ8UHJlZmVjdHVyZUlkLCBQcmVmZWN0dXJlQ29uZmlnPik7XG5cbmV4cG9ydCBjb25zdCBSQUlMX0xJTktTOiBSYWlsTGlua1tdID0gW1xuICB7IGZyb206ICduYWdhc2FraScsIHRvOiAna2Fuc2FpJywgbmFtZTogJ1dlc3Rlcm4gU2VhICYgU2FueW8gTGluZScgfSxcbiAgeyBmcm9tOiAna2Fuc2FpJywgdG86ICduYWdveWEnLCBuYW1lOiAnVG9rYWlkbyBXZXN0IExpbmUnIH0sXG4gIHsgZnJvbTogJ25hZ295YScsIHRvOiAndG9reW8nLCBuYW1lOiAnVG9rYWlkbyBUcnVuayBMaW5lJyB9LFxuICB7IGZyb206ICd0b2t5bycsIHRvOiAnc2VuZGFpJywgbmFtZTogJ1RvaG9rdSBNYWluIExpbmUnIH0sXG4gIHsgZnJvbTogJ3NlbmRhaScsIHRvOiAnc2FwcG9ybycsIG5hbWU6ICdUc3VnYXJ1IEZlcnJ5ICYgUmFpbCcgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBCVUlMRF9CQVNFX0NPU1RTOiBSZWNvcmQ8QnVpbGRUeXBlLCBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl0+ID0ge1xuICByYWlsOiBbMTkwLCAyNzAsIDM2MF0sXG4gIHNjaG9vbDogWzE2MCwgMjMwLCAzMTBdLFxuICBpbmR1c3RyeTogWzIwMCwgMjgwLCAzODBdLFxufTtcblxuZXhwb3J0IGNvbnN0IEJVSUxEX01FVEE6IFJlY29yZDxcbiAgQnVpbGRUeXBlLFxuICB7XG4gICAgbmFtZTogc3RyaW5nO1xuICAgIGljb246IHN0cmluZztcbiAgICBsZXZlbHM6IFtzdHJpbmcsIHN0cmluZywgc3RyaW5nXTtcbiAgICBkZXNjOiBzdHJpbmc7XG4gIH1cbj4gPSB7XG4gIHJhaWw6IHtcbiAgICBuYW1lOiAnUmFpbCAmIFRlbGVncmFwaCcsXG4gICAgaWNvbjogJ2Fzc2V0cy9zcHJpdGVzL2ljb25fcmFpbC5wbmcnLFxuICAgIGxldmVsczogWydUZWxlZ3JhcGggJiBUcmFjaycsICdEb3VibGUgVHJ1bmsgTGluZScsICdFeHByZXNzIE5ldHdvcmsnXSxcbiAgICBkZXNjOiAnQ29ubmVjdHMgYWRqYWNlbnQgaHVicywgYm9vc3RzIHRheCBlZmZpY2llbmN5ICYgdHJhZGUgZXhwb3J0cy4nLFxuICB9LFxuICBzY2hvb2w6IHtcbiAgICBuYW1lOiAnUHVibGljIFNjaG9vbHMnLFxuICAgIGljb246ICdhc3NldHMvc3ByaXRlcy9pY29uX3NjaG9vbC5wbmcnLFxuICAgIGxldmVsczogWydQcmltYXJ5IEFjYWRlbWllcycsICdOb3JtYWwgQ29sbGVnZXMnLCAnSW1wZXJpYWwgSW5zdGl0dXRlJ10sXG4gICAgZGVzYzogJ1JhaXNlcyBsaXRlcmFjeSwgdW5sb2NrcyBDb25zdGl0dXRpb25hbCBSZWZvcm0sIGNhbG1zIHVucmVzdC4nLFxuICB9LFxuICBpbmR1c3RyeToge1xuICAgIG5hbWU6ICdTaWxrIE1pbGwgLyBTaGlweWFyZCcsXG4gICAgaWNvbjogJ2Fzc2V0cy9zcHJpdGVzL2ljb25faW5kdXN0cnkucG5nJyxcbiAgICBsZXZlbHM6IFsnU3RlYW0gV29ya3Nob3AnLCAnRXhwb3J0IENvbXBsZXgnLCAnSGVhdnkgSW5kdXN0cmlhbCBIdWInXSxcbiAgICBkZXNjOiAnR2VuZXJhdGVzIGZvcmVpZ24gZXhwb3J0IFllbiBhbmQgZXhwYW5kcyBzYWZlIGRlYnQgY2FwYWNpdHkuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBUQVhfQ09ORklHOiBSZWNvcmQ8XG4gIFRheExldmVsLFxuICB7IGxhYmVsOiBzdHJpbmc7IG11bHQ6IG51bWJlcjsgc3RhYmlsaXR5RGVsdGE6IG51bWJlcjsgaGludDogc3RyaW5nIH1cbj4gPSB7XG4gIGxvdzoge1xuICAgIGxhYmVsOiAnTG93ICgyJSknLFxuICAgIG11bHQ6IDAuNzgsXG4gICAgc3RhYmlsaXR5RGVsdGE6IDMsXG4gICAgaGludDogJ0Vhc2VzIHJ1cmFsICYgc2FtdXJhaSBidXJkZW4gKCszIFN0YWJpbGl0eS90dXJuKScsXG4gIH0sXG4gIGJhbGFuY2VkOiB7XG4gICAgbGFiZWw6ICdCYWxhbmNlZCAoMyUpJyxcbiAgICBtdWx0OiAxLjAsXG4gICAgc3RhYmlsaXR5RGVsdGE6IDAsXG4gICAgaGludDogJ1N0YW5kYXJkIE1laWppIExhbmQgVGF4IFJlZm9ybSAoMCBTdGFiaWxpdHkpJyxcbiAgfSxcbiAgaGVhdnk6IHtcbiAgICBsYWJlbDogJ0hlYXZ5ICg0LjUlKScsXG4gICAgbXVsdDogMS4yOCxcbiAgICBzdGFiaWxpdHlEZWx0YTogLTYsXG4gICAgaGludDogJ0hpZ2ggcmV2ZW51ZSBidXQgc3BhcmtzIHVucmVzdCAoLTYgU3RhYmlsaXR5L3R1cm4pJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBTQU1VUkFJX1BPTElDSUVTOiBSZWNvcmQ8XG4gIFNhbXVyYWlQb2xpY3lJZCxcbiAge1xuICAgIG5hbWU6IHN0cmluZztcbiAgICB1cGtlZXA6IG51bWJlcjtcbiAgICBzdGFiaWxpdHlCb251czogbnVtYmVyO1xuICAgIGludGVncmF0aW9uUmF0ZTogbnVtYmVyO1xuICAgIGRlc2M6IHN0cmluZztcbiAgfVxuPiA9IHtcbiAgcGVuc2lvbnM6IHtcbiAgICBuYW1lOiAnUGVuc2lvbiBTdGlwZW5kcycsXG4gICAgdXBrZWVwOiA2NSxcbiAgICBzdGFiaWxpdHlCb251czogNCxcbiAgICBpbnRlZ3JhdGlvblJhdGU6IDUsXG4gICAgZGVzYzogJ0NvbnZlcnRzIGhlcmVkaXRhcnkgcmljZSBzdGlwZW5kcyBpbnRvIGdvdmVybm1lbnQgYm9uZHMuJyxcbiAgfSxcbiAgcG9saWNlOiB7XG4gICAgbmFtZTogJ01vZGVybiBQb2xpY2UgQ29ycHMnLFxuICAgIHVwa2VlcDogNTUsXG4gICAgc3RhYmlsaXR5Qm9udXM6IDMsXG4gICAgaW50ZWdyYXRpb25SYXRlOiA2LFxuICAgIGRlc2M6ICdSZWNydWl0cyBmb3JtZXIgc2FtdXJhaSBhcyBzYWxhcmllZCBtdW5pY2lwYWwgb2ZmaWNlcnMuJyxcbiAgfSxcbiAgdm9jYXRpb25hbDoge1xuICAgIG5hbWU6ICdWb2NhdGlvbmFsIFJldHJhaW5pbmcnLFxuICAgIHVwa2VlcDogNzAsXG4gICAgc3RhYmlsaXR5Qm9udXM6IDIsXG4gICAgaW50ZWdyYXRpb25SYXRlOiA5LFxuICAgIGRlc2M6ICdUcmFpbnMgc2FtdXJhaSBpbiBiYW5raW5nLCBlbmdpbmVlcmluZywgYW5kIGNpdmlsIGFkbWluaXN0cmF0aW9uLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgTUlTU0lPTlM6IE1pc3Npb25Db25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnaXdha3VyYScsXG4gICAgbmFtZTogJ0l3YWt1cmEgU3R1ZHkgTWlzc2lvbicsXG4gICAgc3VidGl0bGU6ICdVUyAmIEV1cm9wZSBEaXBsb21hdGljIFRvdXInLFxuICAgIGNvc3Q6IDIyMCxcbiAgICB0dXJuczogMixcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdEaXNwYXRjaCBzZW5pb3Igc3RhdGVzbWVuIGFicm9hZCB0byBzdHVkeSBzY2hvb2xzLCBsYXcsIGFuZCB0cmVhdHkgcmV2aXNpb24uJyxcbiAgICBlZmZlY3RUZXh0OiAnLTIwJSBTY2hvb2wgY29zdHMsICsxMCBTb3ZlcmVpZ250eSwgKzggRWR1Y2F0aW9uLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JyaXRpc2hfc2hpcHlhcmRzJyxcbiAgICBuYW1lOiAnQnJpdGlzaCBTaGlweWFyZCAmIFJhaWwgVGVhbScsXG4gICAgc3VidGl0bGU6ICdHbGFzZ293ICYgTG9uZG9uIEVuZ2luZWVycycsXG4gICAgY29zdDogMjYwLFxuICAgIHR1cm5zOiAyLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1NlbmQgaW5kdXN0cmlhbCBlbmdpbmVlcnMgdG8gQnJpdGlzaCBzaGlweWFyZHMgYW5kIHJhaWwgd29ya3Nob3BzLicsXG4gICAgZWZmZWN0VGV4dDogJy0yNSUgUmFpbCAmIEluZHVzdHJ5IGNvc3RzLCArMTUlIGV4cG9ydCByZXZlbnVlLCArOCBTb3ZlcmVpZ250eS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwcnVzc2lhbl9iYW5raW5nJyxcbiAgICBuYW1lOiAnQ2VudHJhbCBCYW5raW5nIFJlZm9ybScsXG4gICAgc3VidGl0bGU6ICdCYW5rIG9mIEphcGFuICYgRmlzY2FsIEF1ZGl0JyxcbiAgICBjb3N0OiAyNDAsXG4gICAgdHVybnM6IDIsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRXN0YWJsaXNoIGEgY2VudHJhbCB5ZW4gYmFuayB0byBzdGFiaWxpemUgY3JlZGl0IGFuZCByZWR1Y2UgZm9yZWlnbiBsb2FuIHJpc2suJyxcbiAgICBlZmZlY3RUZXh0OiAnTG9hbiBpbnRlcmVzdCBkcm9wcyA4JVx1MjE5MjUlLCArXHUwMEE1MzUwIGRlYnQgY2FwYWNpdHksICs4IFNvdmVyZWlnbnR5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvbnN0aXR1dGlvbicsXG4gICAgbmFtZTogJ0VuYWN0IE1laWppIENvbnN0aXR1dGlvbicsXG4gICAgc3VidGl0bGU6ICdJbXBlcmlhbCBEaWV0ICYgUnVsZSBvZiBMYXcnLFxuICAgIGNvc3Q6IDMwMCxcbiAgICB0dXJuczogMSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdQcm9tdWxnYXRlIGEgbW9kZXJuIGNvbnN0aXR1dGlvbiB0byBlbmQgdW5lcXVhbCB0cmVhdGllcyBhbmQgc2VjdXJlIHNvdmVyZWlnbnR5LicsXG4gICAgZWZmZWN0VGV4dDogJysyMCBTb3ZlcmVpZ250eSwgKzEwIFN0YWJpbGl0eS4gUmVxdWlyZWQgZm9yIGVhcmx5IFZpY3RvcnkuJyxcbiAgICByZXF1aXJlc0VkdWNhdGlvbjogNTAsXG4gICAgcmVxdWlyZXNTdGFiaWxpdHk6IDUwLFxuICAgIHJlcXVpcmVzTWlzc2lvbjogJ2l3YWt1cmEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IE1JU1NJT05fTUFQOiBSZWNvcmQ8TWlzc2lvbklkLCBNaXNzaW9uQ29uZmlnPiA9IE1JU1NJT05TLnJlZHVjZShcbiAgKGFjYywgbSkgPT4ge1xuICAgIGFjY1ttLmlkXSA9IG07XG4gICAgcmV0dXJuIGFjYztcbiAgfSxcbiAge30gYXMgUmVjb3JkPE1pc3Npb25JZCwgTWlzc2lvbkNvbmZpZz5cbik7XG5cbmV4cG9ydCBjb25zdCBISVNUT1JJQ0FMX0VWRU5UUzogR2FtZUV2ZW50W10gPSBbXG4gIHtcbiAgICBpZDogJ3RyZWF0eV9wb3J0X3RhcmlmZicsXG4gICAgdGl0bGU6ICdUcmVhdHkgUG9ydCBUYXJpZmYgUHJlc3N1cmUnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0ZvcmVpZ24gY29uc3VscyBpbiBZb2tvaGFtYSBkZW1hbmQgbG93ZXIgaW1wb3J0IGR1dGllcyBvbiB0ZXh0aWxlcywgdGhyZWF0ZW5pbmcgZG9tZXN0aWMgc2lsayB3b3Jrc2hvcHMgdW5sZXNzIHRoZSBDYWJpbmV0IHJlc3BvbmRzLicsXG4gICAgbWluWWVhcjogMTg3MixcbiAgICBtYXhZZWFyOiAxODgyLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdTdWJzaWRpemUgRG9tZXN0aWMgU2lsayBSZWVscyAoLVx1MDBBNTEyMCknLFxuICAgICAgICBlZmZlY3RIaW50OiAnLVx1MDBBNTEyMCBUcmVhc3VyeSwgKzYgU292ZXJlaWdudHksICs1IEluZHVzdHJ5JyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSA9IE1hdGgubWF4KDAsIHMudHJlYXN1cnkgLSAxMjApO1xuICAgICAgICAgIHMuc292ZXJlaWdudHkgPSBNYXRoLm1pbigxMDAsIHMuc292ZXJlaWdudHkgKyA2KTtcbiAgICAgICAgICBzLmluZHVzdHJ5ID0gTWF0aC5taW4oMTAwLCBzLmluZHVzdHJ5ICsgNSk7XG4gICAgICAgICAgcmV0dXJuICdEb21lc3RpYyBzaWxrIG1pbGxzIGV4cGFuZGVkIHdpdGggQ2FiaW5ldCBiYWNraW5nLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0FjY2VwdCBUZW1wb3JhcnkgQ29uY2Vzc2lvbiAoK1x1MDBBNTE0MCknLFxuICAgICAgICBlZmZlY3RIaW50OiAnK1x1MDBBNTE0MCBUcmVhc3VyeSwgLTUgU292ZXJlaWdudHknLFxuICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5ICs9IDE0MDtcbiAgICAgICAgICBzLnNvdmVyZWlnbnR5ID0gTWF0aC5tYXgoMCwgcy5zb3ZlcmVpZ250eSAtIDUpO1xuICAgICAgICAgIHJldHVybiAnVHJhZGUgcmV2ZW51ZSByb3NlLCB0aG91Z2ggdHJlYXR5IHJldmlzaW9uIGlzIGRlbGF5ZWQuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FtdXJhaV9kaXNjb250ZW50JyxcbiAgICB0aXRsZTogJ1NhbXVyYWkgU3RpcGVuZCBQcm90ZXN0IGluIEt5dXNodScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRGlzcGxhY2VkIHJldGFpbmVycyBpbiB3ZXN0ZXJuIGRvbWFpbnMgcHJvdGVzdCB0aGUgYWJvbGl0aW9uIG9mIGhlcmVkaXRhcnkgc3dvcmQgcHJpdmlsZWdlcyBhbmQgcmljZSBzdGlwZW5kcy4nLFxuICAgIG1pblllYXI6IDE4NzQsXG4gICAgbWF4WWVhcjogMTg4NixcbiAgICBjb25kaXRpb246IChzKSA9PiBzLnNhbXVyYWlJbnRlZ3JhdGVkIDwgNjUsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ0lzc3VlIEVtZXJnZW5jeSBUcmFuc2l0aW9uIEJvbmRzICgtXHUwMEE1MTQwKScsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICctXHUwMEE1MTQwIFRyZWFzdXJ5LCArMTAgU3RhYmlsaXR5LCArOCUgU2FtdXJhaSBJbnRlZ3JhdGlvbicsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgPSBNYXRoLm1heCgwLCBzLnRyZWFzdXJ5IC0gMTQwKTtcbiAgICAgICAgICBzLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgcy5zdGFiaWxpdHkgKyAxMCk7XG4gICAgICAgICAgcy5zYW11cmFpSW50ZWdyYXRlZCA9IE1hdGgubWluKDEwMCwgcy5zYW11cmFpSW50ZWdyYXRlZCArIDgpO1xuICAgICAgICAgIHJldHVybiAnUmV0YWluZXJzIGFjY2VwdGVkIHNhbGFyaWVkIHBvc3RzIGFuZCBib25kIHN0aXBlbmRzLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0RlcGxveSBNb2Rlcm4gR2Fycmlzb24nLFxuICAgICAgICBlZmZlY3RIaW50OiAnLTkgU3RhYmlsaXR5LCArNCBTb3ZlcmVpZ250eScsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMuc3RhYmlsaXR5ID0gTWF0aC5tYXgoMCwgcy5zdGFiaWxpdHkgLSA5KTtcbiAgICAgICAgICBzLnNvdmVyZWlnbnR5ID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbnR5ICsgNCk7XG4gICAgICAgICAgcmV0dXJuICdPcmRlciB3YXMgcmVzdG9yZWQsIGJ1dCByZXNlbnRtZW50IGxpbmdlcnMgaW4gdGhlIGRvbWFpbnMuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZXVyb3BlYW5fc2lsa19ib29tJyxcbiAgICB0aXRsZTogJ0V1cm9wZWFuIFJhdyBTaWxrIEJvb20nLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0JsaWdodCBpbiBFdXJvcGVhbiBzaWxrd29ybSBmYXJtcyBzcGlrZXMgZGVtYW5kIGluIEx5b24gYW5kIExvbmRvbiBmb3IgaGlnaC1ncmFkZSBKYXBhbmVzZSByZWVsZWQgc2lsay4nLFxuICAgIG1pblllYXI6IDE4NzgsXG4gICAgbWF4WWVhcjogMTg5OCxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRXhwb3J0IFN1cnBsdXMgZm9yIEhhcmQgQ3VycmVuY3knLFxuICAgICAgICBlZmZlY3RIaW50OiAnK1x1MDBBNTI0MCBUcmVhc3VyeSwgKzQgU292ZXJlaWdudHknLFxuICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5ICs9IDI0MDtcbiAgICAgICAgICBzLnNvdmVyZWlnbnR5ID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbnR5ICsgNCk7XG4gICAgICAgICAgcmV0dXJuICdTaWxrIGV4cG9ydHMgcG91cmVkIFx1MDBBNTI0MCBvZiBnb2xkLWJhY2tlZCBjdXJyZW5jeSBpbnRvIHRoZSBUcmVhc3VyeSEnO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdSZWludmVzdCBQcm9maXRzIGludG8gRGVidCBSZWR1Y3Rpb24nLFxuICAgICAgICBlZmZlY3RIaW50OiAnLVx1MDBBNTIyMCBGb3JlaWduIERlYnQgKG9yICtcdTAwQTUxNjAgaWYgZGVidC1mcmVlKScsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIGlmIChzLmRlYnQgPiAwKSB7XG4gICAgICAgICAgICBjb25zdCBwYWlkID0gTWF0aC5taW4ocy5kZWJ0LCAyMjApO1xuICAgICAgICAgICAgcy5kZWJ0IC09IHBhaWQ7XG4gICAgICAgICAgICByZXR1cm4gYFNpbGsgcHJvZml0cyByZXRpcmVkIFx1MDBBNSR7cGFpZH0gb2YgZm9yZWlnbiBkZWJ0LmA7XG4gICAgICAgICAgfVxuICAgICAgICAgIHMudHJlYXN1cnkgKz0gMTYwO1xuICAgICAgICAgIHJldHVybiAnRGVidC1mcmVlIHN1cnBsdXMgYWRkZWQgXHUwMEE1MTYwIHRvIHRoZSBUcmVhc3VyeS4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmb3JlaWduX2Fkdmlzb3JzX29mZmVyJyxcbiAgICB0aXRsZTogJ0ZvcmVpZ24gVGVjaG5pY2FsIEFkdmlzb3JzIChPeWF0b2kgR2Fpa29rdWppbiknLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0EgY29ob3J0IG9mIEJyaXRpc2ggcmFpbCBlbmdpbmVlcnMgYW5kIEFtZXJpY2FuIGVkdWNhdG9ycyBvZmZlcnMgdG8gdHJhaW4gSmFwYW5lc2UgYXBwcmVudGljZXMgb24gZml4ZWQgMy15ZWFyIGNvbnRyYWN0cy4nLFxuICAgIG1pblllYXI6IDE4NzYsXG4gICAgbWF4WWVhcjogMTg5NCxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnSGlyZSBBZHZpc29ycyB0byBUcmFpbiBMb2NhbCBFbmdpbmVlcnMgKC1cdTAwQTUxNTApJyxcbiAgICAgICAgZWZmZWN0SGludDogJy1cdTAwQTUxNTAgVHJlYXN1cnksICs4IEVkdWNhdGlvbiwgKzYgSW5kdXN0cnksICs0IFNvdmVyZWlnbnR5JyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSA9IE1hdGgubWF4KDAsIHMudHJlYXN1cnkgLSAxNTApO1xuICAgICAgICAgIHMuZWR1Y2F0aW9uID0gTWF0aC5taW4oMTAwLCBzLmVkdWNhdGlvbiArIDgpO1xuICAgICAgICAgIHMuaW5kdXN0cnkgPSBNYXRoLm1pbigxMDAsIHMuaW5kdXN0cnkgKyA2KTtcbiAgICAgICAgICBzLnNvdmVyZWlnbnR5ID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbnR5ICsgNCk7XG4gICAgICAgICAgcmV0dXJuICdKYXBhbmVzZSBhcHByZW50aWNlcyByYXBpZGx5IG1hc3RlcmVkIHJhaWwgYW5kIHN0ZWFtIGVuZ2luZWVyaW5nLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1JlbHkgb24gRG9tZXN0aWMgR3JhZHVhdGVzIE9ubHknLFxuICAgICAgICBlZmZlY3RIaW50OiAnKzQgU3RhYmlsaXR5LCArXHUwMEE1NjAgc2F2ZWQnLFxuICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICBzLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgcy5zdGFiaWxpdHkgKyA0KTtcbiAgICAgICAgICBzLnRyZWFzdXJ5ICs9IDYwO1xuICAgICAgICAgIHJldHVybiAnRG9tZXN0aWMgcHJpZGUgcm9zZSwga2VlcGluZyBUcmVhc3VyeSByZXNlcnZlcyBpbnRhY3QuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAndGVsZWdyYXBoX2V4cGFuc2lvbicsXG4gICAgdGl0bGU6ICdBcmNoaXBlbGFnbyBUZWxlZ3JhcGggQ2hhcnRlcicsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnTWVyY2hhbnRzIGluIE9zYWthIGFuZCBUb2t5byBwZXRpdGlvbiB0byBvcGVuIHB1YmxpYyB0ZWxlZ3JhcGggbGluZXMgYWxvbmdzaWRlIHRoZSByYWlsd2F5IHJpZ2h0LW9mLXdheS4nLFxuICAgIG1pblllYXI6IDE4ODIsXG4gICAgbWF4WWVhcjogMTkwMixcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnQ2hhcnRlciBQdWJsaWMgVGVsZWdyYXBoIE5ldHdvcmsgKC1cdTAwQTUxMDApJyxcbiAgICAgICAgZWZmZWN0SGludDogJy1cdTAwQTUxMDAgVHJlYXN1cnksICs2IFNvdmVyZWlnbnR5LCArNSBTdGFiaWxpdHknLFxuICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5ID0gTWF0aC5tYXgoMCwgcy50cmVhc3VyeSAtIDEwMCk7XG4gICAgICAgICAgcy5zb3ZlcmVpZ250eSA9IE1hdGgubWluKDEwMCwgcy5zb3ZlcmVpZ250eSArIDYpO1xuICAgICAgICAgIHMuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCBzLnN0YWJpbGl0eSArIDUpO1xuICAgICAgICAgIHJldHVybiAnSW5zdGFudCBkaXNwYXRjaGVzIG5vdyBsaW5rIHBvcnRzLCBiYW5rcywgYW5kIHByZWZlY3R1cmFsIG9mZmljZXMuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUmVzZXJ2ZSBMaW5lcyBmb3IgQ2FiaW5ldCBPbmx5JyxcbiAgICAgICAgZWZmZWN0SGludDogJytcdTAwQTU4MCBUcmVhc3VyeScsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgKz0gODA7XG4gICAgICAgICAgcmV0dXJuICdTdGF0ZSB0ZWxlZ3JhcGggbWFpbnRlbmFuY2UgY29zdHMgc3RheWVkIGxvdy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjb25zdGl0dXRpb25hbF9wZXRpdGlvbicsXG4gICAgdGl0bGU6ICdGcmVlZG9tICYgUGVvcGxlXHUyMDE5cyBSaWdodHMgUGV0aXRpb24nLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0VkdWNhdGVkIGNpdGl6ZW5zIGFuZCBmb3JtZXIgc2FtdXJhaSBzdWJtaXQgYSBuYXRpb253aWRlIHBldGl0aW9uIGNhbGxpbmcgZm9yIGEgcmVwcmVzZW50YXRpdmUgRGlldCBhbmQgY29uc3RpdHV0aW9uYWwgbGF3LicsXG4gICAgbWluWWVhcjogMTg4NixcbiAgICBtYXhZZWFyOiAxOTA2LFxuICAgIGNvbmRpdGlvbjogKHMpID0+ICFzLmNvbXBsZXRlZE1pc3Npb25zLmluY2x1ZGVzKCdjb25zdGl0dXRpb24nKSxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUHJvbWlzZSBDb25zdGl0dXRpb25hbCBBc3NlbWJseScsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICcrOCBTdGFiaWxpdHksICs1IFNvdmVyZWlnbnR5JyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHMuc3RhYmlsaXR5ICsgOCk7XG4gICAgICAgICAgcy5zb3ZlcmVpZ250eSA9IE1hdGgubWluKDEwMCwgcy5zb3ZlcmVpZ250eSArIDUpO1xuICAgICAgICAgIHJldHVybiAnUHVibGljIGNvbmZpZGVuY2Ugc3VyZ2VkIGluIGFudGljaXBhdGlvbiBvZiB0aGUgTWVpamkgQ29uc3RpdHV0aW9uLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0RlbGF5IEFzc2VtYmx5IFVudGlsIEluZHVzdHJ5IE1hdHVyZXMnLFxuICAgICAgICBlZmZlY3RIaW50OiAnK1x1MDBBNTEzMCBUcmVhc3VyeSwgLTcgU3RhYmlsaXR5JyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSArPSAxMzA7XG4gICAgICAgICAgcy5zdGFiaWxpdHkgPSBNYXRoLm1heCgwLCBzLnN0YWJpbGl0eSAtIDcpO1xuICAgICAgICAgIHJldHVybiAnRnVuZHMgc3RheWVkIGZvY3VzZWQgb24gaW5mcmFzdHJ1Y3R1cmUsIHRob3VnaCByZWZvcm1lcnMgZ3JldyByZXN0bGVzcy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBQUkVGRUNUVVJFUywgUFJFRkVDVFVSRV9NQVAsIFJBSUxfTElOS1MgfSBmcm9tICcuLi9kYXRhJztcbmltcG9ydCB0eXBlIHsgTWVpamlTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEdhbWVTdGF0ZSwgTWFwRWZmZWN0RXZlbnQsIFByZWZlY3R1cmVJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIE5vZGVWaXN1YWwge1xuICBpZDogUHJlZmVjdHVyZUlkO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGNvcmU6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHB1bHNlUmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbGFiZWxCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbGFiZWxUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcGlwc1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICByYWlsSWNvbjogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBzY2hvb2xJY29uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGluZEljb246IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbn1cblxuaW50ZXJmYWNlIFRyYWluVG9rZW4ge1xuICBsaW5rSW5kZXg6IG51bWJlcjtcbiAgdDogbnVtYmVyO1xuICBkaXI6IDEgfCAtMTtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHN0ZWFtVGltZXI6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBNZWlqaVNpbXVsYXRpb247XG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBncmlkR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcmFpbEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHRlbGVncmFwaEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG5vZGVzID0gbmV3IE1hcDxQcmVmZWN0dXJlSWQsIE5vZGVWaXN1YWw+KCk7XG4gIHByaXZhdGUgdHJhaW5zOiBUcmFpblRva2VuW10gPSBbXTtcbiAgcHJpdmF0ZSBtYXBSZWN0ID0geyB4OiAwLCB5OiAwLCB3OiAxMjgwLCBoOiA3MjAgfTtcbiAgcHJpdmF0ZSBlbGFwc2VkU2VjID0gMDtcblxuICBwcml2YXRlIG9uU3RhdGVCb3VuZD86IChzOiBHYW1lU3RhdGUpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25FZmZlY3RCb3VuZD86IChlOiBNYXBFZmZlY3RFdmVudCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHNldFNpbXVsYXRpb24oc2ltOiBNZWlqaVNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdhcmNoaXBlbGFnb19tYXAnLCAnYXNzZXRzL2JhY2tncm91bmRzL2FyY2hpcGVsYWdvX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ljb25fcmFpbCcsICdhc3NldHMvc3ByaXRlcy9pY29uX3JhaWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpY29uX3NjaG9vbCcsICdhc3NldHMvc3ByaXRlcy9pY29uX3NjaG9vbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ljb25faW5kdXN0cnknLCAnYXNzZXRzL3Nwcml0ZXMvaWNvbl9pbmR1c3RyeS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ljb25fc2hpcHlhcmQnLCAnYXNzZXRzL3Nwcml0ZXMvaWNvbl9zaGlweWFyZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NlYWxfY3Jlc3QnLCAnYXNzZXRzL3Nwcml0ZXMvc2VhbF9jcmVzdC5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLm5vZGVzLmNsZWFyKCk7XG4gICAgdGhpcy50cmFpbnMgPSBbXTtcbiAgICB0aGlzLmVsYXBzZWRTZWMgPSAwO1xuXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjMTczNzU2Jyk7XG5cbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYXJjaGlwZWxhZ29fbWFwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmdyaWRHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5yYWlsR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuICAgIHRoaXMudGVsZWdyYXBoR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuXG4gICAgdGhpcy5jcmVhdGVQcmVmZWN0dXJlTm9kZXMoKTtcbiAgICB0aGlzLmNyZWF0ZVRyYWluVG9rZW5zKCk7XG5cbiAgICB0aGlzLmxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG5cbiAgICB0aGlzLm9uUmVzaXplQm91bmQgPSAoc2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXQoc2l6ZS53aWR0aCwgc2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcblxuICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgdGhpcy5vblN0YXRlQm91bmQgPSAoc3RhdGU6IEdhbWVTdGF0ZSkgPT4gdGhpcy5zeW5jRnJvbVN0YXRlKHN0YXRlKTtcbiAgICAgIHRoaXMub25FZmZlY3RCb3VuZCA9IChldjogTWFwRWZmZWN0RXZlbnQpID0+IHRoaXMuc3Bhd25GbG9hdGluZ0VmZmVjdChldik7XG4gICAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2UnLCB0aGlzLm9uU3RhdGVCb3VuZCk7XG4gICAgICB0aGlzLnNpbS5vbignbWFwRWZmZWN0JywgdGhpcy5vbkVmZmVjdEJvdW5kKTtcbiAgICAgIHRoaXMuc3luY0Zyb21TdGF0ZSh0aGlzLnNpbS5zdGF0ZSk7XG4gICAgfVxuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5vblJlc2l6ZUJvdW5kKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc2ltICYmIHRoaXMub25TdGF0ZUJvdW5kKSB7XG4gICAgICAgIHRoaXMuc2ltLm9mZignc3RhdGVDaGFuZ2UnLCB0aGlzLm9uU3RhdGVCb3VuZCk7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zaW0gJiYgdGhpcy5vbkVmZmVjdEJvdW5kKSB7XG4gICAgICAgIHRoaXMuc2ltLm9mZignbWFwRWZmZWN0JywgdGhpcy5vbkVmZmVjdEJvdW5kKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUHJlZmVjdHVyZU5vZGVzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIFBSRUZFQ1RVUkVTKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTApO1xuXG4gICAgICBjb25zdCBwdWxzZVJpbmcgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIDI2LCAweGQ0YTg0MywgMC4yMilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4ZDRhODQzLCAwLjg1KTtcbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIDE3LCAweDE2MzI0ZiwgMC45NSlcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhmNGVjZDgsIDEpO1xuICAgICAgY29uc3QgY29yZSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCA4LCAweGM4M2UzNywgMSk7XG5cbiAgICAgIC8vIE9yYml0aW5nIG1pbmlhdHVyZSBpY29ucyBmb3IgdXBncmFkZXMgYnVpbHQgYXQgdGhpcyBodWJcbiAgICAgIGNvbnN0IHJhaWxJY29uID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKC0yNiwgLTIwLCAnaWNvbl9yYWlsJylcbiAgICAgICAgLnNldERpc3BsYXlTaXplKDI2LCAyNilcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgY29uc3Qgc2Nob29sSWNvbiA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgyNiwgLTIwLCAnaWNvbl9zY2hvb2wnKVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoMjYsIDI2KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICBjb25zdCBpbmRLZXkgPSBjZmcuaW5kdXN0cnlLaW5kID09PSAnc2hpcHlhcmQnID8gJ2ljb25fc2hpcHlhcmQnIDogJ2ljb25faW5kdXN0cnknO1xuICAgICAgY29uc3QgaW5kSWNvbiA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAtMzQsIGluZEtleSlcbiAgICAgICAgLnNldERpc3BsYXlTaXplKDI2LCAyNilcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCAyNywgMTA4LCAyMiwgMHgwZTIyMzgsIDAuOSlcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEsIDB4ZDRhODQzLCAwLjc1KTtcblxuICAgICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMjYsIGNmZy5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNGNEVDRDgnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29uc3QgcGlwc1RleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCA0NCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgY29sb3I6ICcjRThDQTdBJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDE0LDM0LDU2LDAuODIpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW1xuICAgICAgICBwdWxzZVJpbmcsXG4gICAgICAgIHJpbmcsXG4gICAgICAgIGNvcmUsXG4gICAgICAgIHJhaWxJY29uLFxuICAgICAgICBzY2hvb2xJY29uLFxuICAgICAgICBpbmRJY29uLFxuICAgICAgICBsYWJlbEJnLFxuICAgICAgICBsYWJlbFRleHQsXG4gICAgICAgIHBpcHNUZXh0LFxuICAgICAgXSk7XG5cbiAgICAgIC8vIEdlbmVyb3VzIGhpdCBhcmVhIGZvciBjb21mb3J0YWJsZSBtb3VzZSBhbmQgbW9iaWxlIHRvdWNoIHRhcHBpbmdcbiAgICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAwLCA2OCwgNjgpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBjb250YWluZXIuYWRkKGhpdFpvbmUpO1xuXG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2ltICYmIHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgdGhpcy5zaW0uc2VsZWN0UHJlZmVjdHVyZShjZmcuaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgaGl0Wm9uZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogcmluZyxcbiAgICAgICAgICBzY2FsZTogMS4xNSxcbiAgICAgICAgICBkdXJhdGlvbjogMTIwLFxuICAgICAgICAgIGVhc2U6ICdTaW5lLmVhc2VPdXQnLFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuXG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHJpbmcsXG4gICAgICAgICAgc2NhbGU6IDEuMCxcbiAgICAgICAgICBkdXJhdGlvbjogMTIwLFxuICAgICAgICAgIGVhc2U6ICdTaW5lLmVhc2VPdXQnLFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLm5vZGVzLnNldChjZmcuaWQsIHtcbiAgICAgICAgaWQ6IGNmZy5pZCxcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICByaW5nLFxuICAgICAgICBjb3JlLFxuICAgICAgICBwdWxzZVJpbmcsXG4gICAgICAgIGxhYmVsQmcsXG4gICAgICAgIGxhYmVsVGV4dCxcbiAgICAgICAgcGlwc1RleHQsXG4gICAgICAgIHJhaWxJY29uLFxuICAgICAgICBzY2hvb2xJY29uLFxuICAgICAgICBpbmRJY29uLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVUcmFpblRva2VucygpOiB2b2lkIHtcbiAgICBSQUlMX0xJTktTLmZvckVhY2goKF8sIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsICdpY29uX3JhaWwnKVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoMjQsIDI0KVxuICAgICAgICAuc2V0RGVwdGgoOClcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy50cmFpbnMucHVzaCh7XG4gICAgICAgIGxpbmtJbmRleDogaWR4LFxuICAgICAgICB0OiAoaWR4ICogMC4yMykgJSAxLFxuICAgICAgICBkaXI6IGlkeCAlIDIgPT09IDAgPyAxIDogLTEsXG4gICAgICAgIHNwZWVkOiAwLjE2ICsgKGlkeCAlIDMpICogMC4wMyxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBzdGVhbVRpbWVyOiAwLFxuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dCh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5iZ0ltYWdlKSByZXR1cm47XG4gICAgY29uc3QgaW1nVyA9IDIwNDg7XG4gICAgY29uc3QgaW1nSCA9IDEwMjQ7XG5cbiAgICBjb25zdCB0b3BTYWZlID0gNjA7XG4gICAgY29uc3QgYm90dG9tU2FmZSA9IDQ2O1xuICAgIGNvbnN0IGRyYXdlcnNPcGVuRGVza3RvcCA9IHdpZHRoID4gOTAwO1xuICAgIGNvbnN0IGxlZnRTYWZlID0gZHJhd2Vyc09wZW5EZXNrdG9wID8gMjc4IDogMjA7XG4gICAgY29uc3QgcmlnaHRTYWZlID0gZHJhd2Vyc09wZW5EZXNrdG9wID8gMjk2IDogMjA7XG5cbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgyNjAsIHdpZHRoIC0gbGVmdFNhZmUgLSByaWdodFNhZmUpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDIyMCwgaGVpZ2h0IC0gdG9wU2FmZSAtIGJvdHRvbVNhZmUpO1xuXG4gICAgLy8gQWN0aXZlIGFyY2hpcGVsYWdvIHNwYW4gaW4gbm9ybWFsaXplZCBpbWFnZSBjb29yZHM6IHggaW4gWzAuMTMsIDAuODNdLCB5IGluIFswLjIwLCAwLjc4XVxuICAgIGNvbnN0IHNwYW5YID0gMC43MDtcbiAgICBjb25zdCBzcGFuWSA9IDAuNjI7XG4gICAgY29uc3Qgc2NhbGVCeVcgPSBhdmFpbFcgLyAoaW1nVyAqIHNwYW5YKTtcbiAgICBjb25zdCBzY2FsZUJ5SCA9IGF2YWlsSCAvIChpbWdIICogc3BhblkpO1xuICAgIGNvbnN0IHVzZVNjYWxlID0gTWF0aC5taW4oc2NhbGVCeVcsIHNjYWxlQnlIKTtcblxuICAgIGNvbnN0IGRpc3BXID0gaW1nVyAqIHVzZVNjYWxlO1xuICAgIGNvbnN0IGRpc3BIID0gaW1nSCAqIHVzZVNjYWxlO1xuXG4gICAgLy8gQ2VudGVyIHRoZSBhcmNoaXBlbGFnbyBtaWRwb2ludCAobng9MC40NzUsIG55PTAuNDkpIGluc2lkZSB0aGUgYXZhaWxhYmxlIGNlbnRyYWwgcmVnaW9uXG4gICAgY29uc3QgdGFyZ2V0Q3ggPSBsZWZ0U2FmZSArIGF2YWlsVyAqIDAuNTtcbiAgICBjb25zdCB0YXJnZXRDeSA9IHRvcFNhZmUgKyBhdmFpbEggKiAwLjU7XG4gICAgY29uc3QgaW1nQ3ggPSB0YXJnZXRDeCArICgwLjUgLSAwLjQ3NSkgKiBkaXNwVztcbiAgICBjb25zdCBpbWdDeSA9IHRhcmdldEN5ICsgKDAuNSAtIDAuNDkpICogZGlzcEg7XG5cbiAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24oaW1nQ3gsIGltZ0N5KS5zZXREaXNwbGF5U2l6ZShkaXNwVywgZGlzcEgpO1xuICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgIHg6IGltZ0N4IC0gZGlzcFcgLyAyLFxuICAgICAgeTogaW1nQ3kgLSBkaXNwSCAvIDIsXG4gICAgICB3OiBkaXNwVyxcbiAgICAgIGg6IGRpc3BILFxuICAgIH07XG5cbiAgICBjb25zdCBjb21wYWN0Tm9kZXMgPSB3aWR0aCA8PSA5MDAgfHwgYXZhaWxXIDwgNjIwO1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIFBSRUZFQ1RVUkVTKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLm5vZGVzLmdldChjZmcuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcHQgPSB0aGlzLm5vcm1Ub1NjcmVlbihjZmcubngsIGNmZy5ueSk7XG4gICAgICB2aXMuY29udGFpbmVyLnNldFBvc2l0aW9uKHB0LngsIHB0LnkpO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRTY2FsZShjb21wYWN0Tm9kZXMgPyAwLjg2IDogMS4wKTtcbiAgICAgIGNvbnN0IHdpZHRoTmVlZGVkID0gTWF0aC5tYXgoODQsIHZpcy5sYWJlbFRleHQud2lkdGggKyAxNCk7XG4gICAgICB2aXMubGFiZWxCZy5zZXRTaXplKHdpZHRoTmVlZGVkLCAyMSk7XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3Qmx1ZXByaW50R3JpZCh3aWR0aCwgaGVpZ2h0KTtcbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuZHJhd1JhaWxOZXR3b3JrKHRoaXMuc2ltLnN0YXRlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG5vcm1Ub1NjcmVlbihueDogbnVtYmVyLCBueTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5tYXBSZWN0LnggKyBueCAqIHRoaXMubWFwUmVjdC53LFxuICAgICAgeTogdGhpcy5tYXBSZWN0LnkgKyBueSAqIHRoaXMubWFwUmVjdC5oLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGRyYXdCbHVlcHJpbnRHcmlkKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuZ3JpZEdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcbiAgICBnLmxpbmVTdHlsZSgxLCAweGQ0YTg0MywgMC4wOSk7XG4gICAgY29uc3Qgc3RlcCA9IDY0O1xuICAgIGZvciAobGV0IHggPSBzdGVwOyB4IDwgd2lkdGg7IHggKz0gc3RlcCkge1xuICAgICAgZy5saW5lQmV0d2Vlbih4LCAwLCB4LCBoZWlnaHQpO1xuICAgIH1cbiAgICBmb3IgKGxldCB5ID0gc3RlcDsgeSA8IGhlaWdodDsgeSArPSBzdGVwKSB7XG4gICAgICBnLmxpbmVCZXR3ZWVuKDAsIHksIHdpZHRoLCB5KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNGcm9tU3RhdGUoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIFBSRUZFQ1RVUkVTKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLm5vZGVzLmdldChjZmcuaWQpO1xuICAgICAgY29uc3QgcHMgPSBzdGF0ZS5wcmVmZWN0dXJlc1tjZmcuaWRdO1xuICAgICAgaWYgKCF2aXMgfHwgIXBzKSBjb250aW51ZTtcblxuICAgICAgY29uc3Qgc2VsZWN0ZWQgPSBzdGF0ZS5zZWxlY3RlZFByZWZlY3R1cmUgPT09IGNmZy5pZCAmJiBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICAgIHZpcy5wdWxzZVJpbmcuc2V0VmlzaWJsZShzZWxlY3RlZCk7XG4gICAgICB2aXMucmluZy5zZXRTdHJva2VTdHlsZShcbiAgICAgICAgc2VsZWN0ZWQgPyAzLjUgOiAyLFxuICAgICAgICBzZWxlY3RlZCA/IDB4ZDRhODQzIDogMHhmNGVjZDgsXG4gICAgICAgIDFcbiAgICAgICk7XG4gICAgICB2aXMuY29yZS5zZXRGaWxsU3R5bGUoc2VsZWN0ZWQgPyAweGQ0YTg0MyA6IDB4YzgzZTM3LCAxKTtcblxuICAgICAgdmlzLnJhaWxJY29uLnNldFZpc2libGUocHMucmFpbCA+IDApO1xuICAgICAgdmlzLnNjaG9vbEljb24uc2V0VmlzaWJsZShwcy5zY2hvb2wgPiAwKTtcbiAgICAgIHZpcy5pbmRJY29uLnNldFZpc2libGUocHMuaW5kdXN0cnkgPiAwKTtcblxuICAgICAgdmlzLnBpcHNUZXh0LnNldFRleHQoYFIke3BzLnJhaWx9IFMke3BzLnNjaG9vbH0gSSR7cHMuaW5kdXN0cnl9YCk7XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3UmFpbE5ldHdvcmsoc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3UmFpbE5ldHdvcmsoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnJhaWxHcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBmb3IgKGNvbnN0IGxpbmsgb2YgUkFJTF9MSU5LUykge1xuICAgICAgY29uc3QgYUNmZyA9IFBSRUZFQ1RVUkVfTUFQW2xpbmsuZnJvbV07XG4gICAgICBjb25zdCBiQ2ZnID0gUFJFRkVDVFVSRV9NQVBbbGluay50b107XG4gICAgICBjb25zdCBhUHQgPSB0aGlzLm5vcm1Ub1NjcmVlbihhQ2ZnLm54LCBhQ2ZnLm55KTtcbiAgICAgIGNvbnN0IGJQdCA9IHRoaXMubm9ybVRvU2NyZWVuKGJDZmcubngsIGJDZmcubnkpO1xuXG4gICAgICBjb25zdCBhU3RhdGUgPSBzdGF0ZS5wcmVmZWN0dXJlc1tsaW5rLmZyb21dO1xuICAgICAgY29uc3QgYlN0YXRlID0gc3RhdGUucHJlZmVjdHVyZXNbbGluay50b107XG4gICAgICBjb25zdCBidWlsdCA9IGFTdGF0ZS5yYWlsID49IDEgJiYgYlN0YXRlLnJhaWwgPj0gMTtcbiAgICAgIGNvbnN0IGV4cHJlc3MgPSBhU3RhdGUucmFpbCA+PSAyICYmIGJTdGF0ZS5yYWlsID49IDI7XG5cbiAgICAgIGlmICghYnVpbHQpIHtcbiAgICAgICAgLy8gRGFzaGVkIGJsdWVwcmludCByb3V0ZSBwcmV2aWV3XG4gICAgICAgIHRoaXMuZHJhd0Rhc2hlZExpbmUoZywgYVB0LngsIGFQdC55LCBiUHQueCwgYlB0LnksIDgsIDgsIDB4ZjRlY2Q4LCAwLjI4LCAxLjUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gSW5rIHNsZWVwZXIgdW5kZXJsYXlcbiAgICAgICAgZy5saW5lU3R5bGUoZXhwcmVzcyA/IDcgOiA1LCAweDBlMjIzOCwgMC45KTtcbiAgICAgICAgZy5saW5lQmV0d2VlbihhUHQueCwgYVB0LnksIGJQdC54LCBiUHQueSk7XG4gICAgICAgIC8vIFZlcm1pbGlvbiBvciBnb2xkIHJhaWwgbGluZVxuICAgICAgICBnLmxpbmVTdHlsZShleHByZXNzID8gMy41IDogMi41LCBleHByZXNzID8gMHhkNGE4NDMgOiAweGM4M2UzNywgMSk7XG4gICAgICAgIGcubGluZUJldHdlZW4oYVB0LngsIGFQdC55LCBiUHQueCwgYlB0LnkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0Rhc2hlZExpbmUoXG4gICAgZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHgxOiBudW1iZXIsXG4gICAgeTE6IG51bWJlcixcbiAgICB4MjogbnVtYmVyLFxuICAgIHkyOiBudW1iZXIsXG4gICAgZGFzaExlbjogbnVtYmVyLFxuICAgIGdhcExlbjogbnVtYmVyLFxuICAgIGNvbG9yOiBudW1iZXIsXG4gICAgYWxwaGE6IG51bWJlcixcbiAgICB3aWR0aDogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGR4ID0geDIgLSB4MTtcbiAgICBjb25zdCBkeSA9IHkyIC0geTE7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBpZiAoZGlzdCA8IDEpIHJldHVybjtcbiAgICBjb25zdCB1eCA9IGR4IC8gZGlzdDtcbiAgICBjb25zdCB1eSA9IGR5IC8gZGlzdDtcbiAgICBnLmxpbmVTdHlsZSh3aWR0aCwgY29sb3IsIGFscGhhKTtcbiAgICBsZXQgcG9zID0gMDtcbiAgICB3aGlsZSAocG9zIDwgZGlzdCkge1xuICAgICAgY29uc3QgZW5kID0gTWF0aC5taW4oZGlzdCwgcG9zICsgZGFzaExlbik7XG4gICAgICBnLmxpbmVCZXR3ZWVuKHgxICsgdXggKiBwb3MsIHkxICsgdXkgKiBwb3MsIHgxICsgdXggKiBlbmQsIHkxICsgdXkgKiBlbmQpO1xuICAgICAgcG9zICs9IGRhc2hMZW4gKyBnYXBMZW47XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nRWZmZWN0KGV2OiBNYXBFZmZlY3RFdmVudCk6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IFBSRUZFQ1RVUkVfTUFQW2V2LnByZWZlY3R1cmVJZF07XG4gICAgaWYgKCFjZmcpIHJldHVybjtcbiAgICBjb25zdCBwdCA9IHRoaXMubm9ybVRvU2NyZWVuKGNmZy5ueCwgY2ZnLm55KTtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQocHQueCwgcHQueSAtIDI0LCBldi50ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNGNEVDRDgnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IGV2LmNvbG9yLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDMwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiBwdC55IC0gNzQsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxNDAwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwVmlzdWFscyhkdFNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkU2VjICs9IGR0U2VjO1xuICAgIGlmICghdGhpcy5zaW0pIHJldHVybjtcblxuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5zaW0uc3RhdGU7XG5cbiAgICAvLyBQdWxzZSBzZWxlY3RlZCBwcmVmZWN0dXJlIHJpbmdcbiAgICBjb25zdCBzZWwgPSB0aGlzLm5vZGVzLmdldChzdGF0ZS5zZWxlY3RlZFByZWZlY3R1cmUpO1xuICAgIGlmIChzZWwgJiYgc2VsLnB1bHNlUmluZy52aXNpYmxlKSB7XG4gICAgICBjb25zdCBzID0gMSArIE1hdGguc2luKHRoaXMuZWxhcHNlZFNlYyAqIDQuMikgKiAwLjE0O1xuICAgICAgc2VsLnB1bHNlUmluZy5zZXRTY2FsZShzKTtcbiAgICB9XG5cbiAgICAvLyBBbmltYXRlIG1pbmlhdHVyZSBzdGVhbSB0cmFpbnMgJiBnb2xkZW4gdGVsZWdyYXBoIHB1bHNlcyBvbiBhY3RpdmUgcmFpbCBsaW5lc1xuICAgIGNvbnN0IHRnID0gdGhpcy50ZWxlZ3JhcGhHcmFwaGljcztcbiAgICB0Zy5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCB0b2tlbiBvZiB0aGlzLnRyYWlucykge1xuICAgICAgY29uc3QgbGluayA9IFJBSUxfTElOS1NbdG9rZW4ubGlua0luZGV4XTtcbiAgICAgIGNvbnN0IGFTdGF0ZSA9IHN0YXRlLnByZWZlY3R1cmVzW2xpbmsuZnJvbV07XG4gICAgICBjb25zdCBiU3RhdGUgPSBzdGF0ZS5wcmVmZWN0dXJlc1tsaW5rLnRvXTtcbiAgICAgIGNvbnN0IGJ1aWx0ID0gYVN0YXRlLnJhaWwgPj0gMSAmJiBiU3RhdGUucmFpbCA+PSAxO1xuXG4gICAgICBpZiAoIWJ1aWx0KSB7XG4gICAgICAgIHRva2VuLnNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIHRva2VuLnNwcml0ZS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdG9rZW4udCArPSB0b2tlbi5zcGVlZCAqIGR0U2VjICogdG9rZW4uZGlyO1xuICAgICAgaWYgKHRva2VuLnQgPj0gMSkge1xuICAgICAgICB0b2tlbi50ID0gMTtcbiAgICAgICAgdG9rZW4uZGlyID0gLTE7XG4gICAgICB9IGVsc2UgaWYgKHRva2VuLnQgPD0gMCkge1xuICAgICAgICB0b2tlbi50ID0gMDtcbiAgICAgICAgdG9rZW4uZGlyID0gMTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYUNmZyA9IFBSRUZFQ1RVUkVfTUFQW2xpbmsuZnJvbV07XG4gICAgICBjb25zdCBiQ2ZnID0gUFJFRkVDVFVSRV9NQVBbbGluay50b107XG4gICAgICBjb25zdCBhUHQgPSB0aGlzLm5vcm1Ub1NjcmVlbihhQ2ZnLm54LCBhQ2ZnLm55KTtcbiAgICAgIGNvbnN0IGJQdCA9IHRoaXMubm9ybVRvU2NyZWVuKGJDZmcubngsIGJDZmcubnkpO1xuXG4gICAgICBjb25zdCB0eCA9IFBoYXNlci5NYXRoLkxpbmVhcihhUHQueCwgYlB0LngsIHRva2VuLnQpO1xuICAgICAgY29uc3QgdHkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYVB0LnksIGJQdC55LCB0b2tlbi50KTtcbiAgICAgIHRva2VuLnNwcml0ZS5zZXRQb3NpdGlvbih0eCwgdHkgLSA2KTtcbiAgICAgIHRva2VuLnNwcml0ZS5zZXRGbGlwWCh0b2tlbi5kaXIgPCAwKTtcblxuICAgICAgLy8gVGVsZWdyYXBoIHB1bHNlIGRvdCBtb3ZpbmcgYnJpc2tseSBhbG9uZyB0aGUgd2lyZVxuICAgICAgY29uc3QgcHVsc2VUID0gKHRoaXMuZWxhcHNlZFNlYyAqIDAuNjUgKyB0b2tlbi5saW5rSW5kZXggKiAwLjMxKSAlIDE7XG4gICAgICBjb25zdCBweCA9IFBoYXNlci5NYXRoLkxpbmVhcihhUHQueCwgYlB0LngsIHB1bHNlVCk7XG4gICAgICBjb25zdCBweSA9IFBoYXNlci5NYXRoLkxpbmVhcihhUHQueSwgYlB0LnksIHB1bHNlVCk7XG4gICAgICB0Zy5maWxsU3R5bGUoMHhmMmQzODgsIDAuOTUpO1xuICAgICAgdGcuZmlsbENpcmNsZShweCwgcHksIDMuNSk7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnN0ZXBWaXN1YWxzKE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQlVJTERfQkFTRV9DT1NUUyxcbiAgRU5EX1lFQVIsXG4gIEhJU1RPUklDQUxfRVZFTlRTLFxuICBNSVNTSU9OX01BUCxcbiAgUFJFRkVDVFVSRVMsXG4gIFBSRUZFQ1RVUkVfTUFQLFxuICBSQUlMX0xJTktTLFxuICBTQU1VUkFJX1BPTElDSUVTLFxuICBTVEFSVF9ZRUFSLFxuICBUQVhfQ09ORklHLFxuICBZRUFSU19QRVJfVFVSTixcbn0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB0eXBlIHsgU2Z4S2V5IH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7XG4gIEJ1aWxkVHlwZSxcbiAgR2FtZUV2ZW50LFxuICBHYW1lU3RhdGUsXG4gIE1hcEVmZmVjdEV2ZW50LFxuICBNaXNzaW9uSWQsXG4gIFByZWZlY3R1cmVJZCxcbiAgUHJlZmVjdHVyZVN0YXRlLFxuICBTYW11cmFpUG9saWN5SWQsXG4gIFRheExldmVsLFxuICBUdXJuRGVsdGEsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlOiAoc3RhdGU6IEdhbWVTdGF0ZSkgPT4gdm9pZDtcbiAgdG9hc3Q6IChtZXNzYWdlOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG1hcEVmZmVjdDogKGVmZmVjdDogTWFwRWZmZWN0RXZlbnQpID0+IHZvaWQ7XG4gIHNmeDogKGtleTogU2Z4S2V5KSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgTWVpamlTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwdWJsaWMgc3RhdGU6IEdhbWVTdGF0ZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCgpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZUluaXRpYWxTdGF0ZSgpOiBHYW1lU3RhdGUge1xuICAgIGNvbnN0IHByZWZlY3R1cmVzID0ge30gYXMgUmVjb3JkPFByZWZlY3R1cmVJZCwgUHJlZmVjdHVyZVN0YXRlPjtcbiAgICBmb3IgKGNvbnN0IHAgb2YgUFJFRkVDVFVSRVMpIHtcbiAgICAgIHByZWZlY3R1cmVzW3AuaWRdID0ge1xuICAgICAgICBpZDogcC5pZCxcbiAgICAgICAgcmFpbDogcC5pZCA9PT0gJ3Rva3lvJyA/IDEgOiAwLFxuICAgICAgICBzY2hvb2w6IHAuaWQgPT09ICd0b2t5bycgPyAxIDogMCxcbiAgICAgICAgaW5kdXN0cnk6IHAuaWQgPT09ICdrYW5zYWknID8gMSA6IDAsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICB5ZWFyOiBTVEFSVF9ZRUFSLFxuICAgICAgdHVybjogMSxcbiAgICAgIHRyZWFzdXJ5OiA2ODAsXG4gICAgICBkZWJ0OiAwLFxuICAgICAgZGVidENhcGFjaXR5OiA4MDAsXG4gICAgICBkZWJ0UmF0aW86IDAsXG4gICAgICBzdGFiaWxpdHk6IDY0LFxuICAgICAgc2FtdXJhaUludGVncmF0ZWQ6IDE1LFxuICAgICAgZWR1Y2F0aW9uOiAxMixcbiAgICAgIGluZHVzdHJ5OiAxMCxcbiAgICAgIHNvdmVyZWlnbnR5OiAxNixcbiAgICAgIHRheExldmVsOiAnYmFsYW5jZWQnLFxuICAgICAgc2FtdXJhaVBvbGljaWVzOiB7XG4gICAgICAgIHBlbnNpb25zOiB0cnVlLFxuICAgICAgICBwb2xpY2U6IGZhbHNlLFxuICAgICAgICB2b2NhdGlvbmFsOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICBwcmVmZWN0dXJlcyxcbiAgICAgIHNlbGVjdGVkUHJlZmVjdHVyZTogJ3Rva3lvJyxcbiAgICAgIGFjdGl2ZU1pc3Npb246IG51bGwsXG4gICAgICBjb21wbGV0ZWRNaXNzaW9uczogW10sXG4gICAgICB0cmlnZ2VyZWRFdmVudHM6IFtdLFxuICAgICAgcGVuZGluZ0V2ZW50SWQ6IG51bGwsXG4gICAgICBwZWFrRGVidFJhdGlvOiAwLFxuICAgICAgdG90YWxQcm9qZWN0c0J1aWx0OiAwLFxuICAgICAgdmljdG9yeTogZmFsc2UsXG4gICAgICBlbmRSZWFzb246ICcnLFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBsYXN0RGVsdGE6IHtcbiAgICAgICAgbmV0SW5jb21lOiAwLFxuICAgICAgICB0YXhJbmNvbWU6IDAsXG4gICAgICAgIGV4cG9ydEluY29tZTogMCxcbiAgICAgICAgcG9saWN5VXBrZWVwOiAwLFxuICAgICAgICBkZWJ0SW50ZXJlc3Q6IDAsXG4gICAgICAgIHN0YWJpbGl0eUNoYW5nZTogMCxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBoeWRyYXRlU3RhdGUoc2F2ZWQ6IFBhcnRpYWw8R2FtZVN0YXRlPiB8IG51bGwpOiBib29sZWFuIHtcbiAgICBpZiAoIXNhdmVkIHx8IHR5cGVvZiBzYXZlZCAhPT0gJ29iamVjdCcgfHwgc2F2ZWQuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgYmFzZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCk7XG4gICAgY29uc3QgbWVyZ2VkUHJlZmVjdHVyZXMgPSB7IC4uLmJhc2UucHJlZmVjdHVyZXMgfTtcbiAgICBpZiAoc2F2ZWQucHJlZmVjdHVyZXMgJiYgdHlwZW9mIHNhdmVkLnByZWZlY3R1cmVzID09PSAnb2JqZWN0Jykge1xuICAgICAgZm9yIChjb25zdCBwIG9mIFBSRUZFQ1RVUkVTKSB7XG4gICAgICAgIGNvbnN0IHNwID0gc2F2ZWQucHJlZmVjdHVyZXNbcC5pZF07XG4gICAgICAgIGlmIChzcCkge1xuICAgICAgICAgIG1lcmdlZFByZWZlY3R1cmVzW3AuaWRdID0ge1xuICAgICAgICAgICAgaWQ6IHAuaWQsXG4gICAgICAgICAgICByYWlsOiB0aGlzLmNsYW1wSW50KHNwLnJhaWwsIDAsIDMsIGJhc2UucHJlZmVjdHVyZXNbcC5pZF0ucmFpbCksXG4gICAgICAgICAgICBzY2hvb2w6IHRoaXMuY2xhbXBJbnQoc3Auc2Nob29sLCAwLCAzLCBiYXNlLnByZWZlY3R1cmVzW3AuaWRdLnNjaG9vbCksXG4gICAgICAgICAgICBpbmR1c3RyeTogdGhpcy5jbGFtcEludChcbiAgICAgICAgICAgICAgc3AuaW5kdXN0cnksXG4gICAgICAgICAgICAgIDAsXG4gICAgICAgICAgICAgIDMsXG4gICAgICAgICAgICAgIGJhc2UucHJlZmVjdHVyZXNbcC5pZF0uaW5kdXN0cnlcbiAgICAgICAgICAgICksXG4gICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3RhdGUgPSB7XG4gICAgICAuLi5iYXNlLFxuICAgICAgLi4uc2F2ZWQsXG4gICAgICBzY3JlZW46ICdwbGF5aW5nJyxcbiAgICAgIHllYXI6IHRoaXMuY2xhbXBJbnQoc2F2ZWQueWVhciwgU1RBUlRfWUVBUiwgRU5EX1lFQVIsIFNUQVJUX1lFQVIpLFxuICAgICAgdHVybjogdGhpcy5jbGFtcEludChzYXZlZC50dXJuLCAxLCA1MCwgMSksXG4gICAgICB0cmVhc3VyeTogTnVtYmVyLmlzRmluaXRlKHNhdmVkLnRyZWFzdXJ5KSA/IE1hdGgubWF4KDAsIE1hdGgucm91bmQoc2F2ZWQudHJlYXN1cnkhKSkgOiBiYXNlLnRyZWFzdXJ5LFxuICAgICAgZGVidDogTnVtYmVyLmlzRmluaXRlKHNhdmVkLmRlYnQpID8gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChzYXZlZC5kZWJ0ISkpIDogMCxcbiAgICAgIHN0YWJpbGl0eTogdGhpcy5jbGFtcEludChzYXZlZC5zdGFiaWxpdHksIDAsIDEwMCwgYmFzZS5zdGFiaWxpdHkpLFxuICAgICAgc2FtdXJhaUludGVncmF0ZWQ6IHRoaXMuY2xhbXBJbnQoc2F2ZWQuc2FtdXJhaUludGVncmF0ZWQsIDAsIDEwMCwgYmFzZS5zYW11cmFpSW50ZWdyYXRlZCksXG4gICAgICBwcmVmZWN0dXJlczogbWVyZ2VkUHJlZmVjdHVyZXMsXG4gICAgICBzYW11cmFpUG9saWNpZXM6IHtcbiAgICAgICAgLi4uYmFzZS5zYW11cmFpUG9saWNpZXMsXG4gICAgICAgIC4uLihzYXZlZC5zYW11cmFpUG9saWNpZXMgfHwge30pLFxuICAgICAgfSxcbiAgICAgIGNvbXBsZXRlZE1pc3Npb25zOiBBcnJheS5pc0FycmF5KHNhdmVkLmNvbXBsZXRlZE1pc3Npb25zKVxuICAgICAgICA/IHNhdmVkLmNvbXBsZXRlZE1pc3Npb25zLmZpbHRlcigobSkgPT4gQm9vbGVhbihNSVNTSU9OX01BUFttXSkpXG4gICAgICAgIDogW10sXG4gICAgICB0cmlnZ2VyZWRFdmVudHM6IEFycmF5LmlzQXJyYXkoc2F2ZWQudHJpZ2dlcmVkRXZlbnRzKVxuICAgICAgICA/IHNhdmVkLnRyaWdnZXJlZEV2ZW50c1xuICAgICAgICA6IFtdLFxuICAgICAgc2VsZWN0ZWRQcmVmZWN0dXJlOlxuICAgICAgICBzYXZlZC5zZWxlY3RlZFByZWZlY3R1cmUgJiYgUFJFRkVDVFVSRV9NQVBbc2F2ZWQuc2VsZWN0ZWRQcmVmZWN0dXJlXVxuICAgICAgICAgID8gc2F2ZWQuc2VsZWN0ZWRQcmVmZWN0dXJlXG4gICAgICAgICAgOiAndG9reW8nLFxuICAgICAgcGVuZGluZ0V2ZW50SWQ6IHNhdmVkLnBlbmRpbmdFdmVudElkIHx8IG51bGwsXG4gICAgfTtcbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCgpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0YW1wJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScsIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTWVpamkgWWVhciAxICgxODY4KTogVGhlIFJlZm9ybSBDYWJpbmV0IGNvbnZlbmVzIGluIFRva3lvLicpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFByZWZlY3R1cmUoaWQ6IFByZWZlY3R1cmVJZCk6IHZvaWQge1xuICAgIGlmICghUFJFRkVDVFVSRV9NQVBbaWRdKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZFByZWZlY3R1cmUgPSBpZDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdGFtcCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRVcGdyYWRlQ29zdChwcmVmSWQ6IFByZWZlY3R1cmVJZCwgdHlwZTogQnVpbGRUeXBlKTogbnVtYmVyIHtcbiAgICBjb25zdCBwcmVmID0gdGhpcy5zdGF0ZS5wcmVmZWN0dXJlc1twcmVmSWRdO1xuICAgIGNvbnN0IGNmZyA9IFBSRUZFQ1RVUkVfTUFQW3ByZWZJZF07XG4gICAgY29uc3QgY3VycmVudEx2ID0gcHJlZlt0eXBlXTtcbiAgICBpZiAoY3VycmVudEx2ID49IDMpIHJldHVybiAwO1xuXG4gICAgbGV0IGNvc3QgPSBCVUlMRF9CQVNFX0NPU1RTW3R5cGVdW2N1cnJlbnRMdl07XG4gICAgaWYgKHR5cGUgPT09ICdyYWlsJykge1xuICAgICAgY29zdCAqPSBjZmcucmFpbENvc3RNdWx0O1xuICAgICAgaWYgKHRoaXMuc3RhdGUuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMoJ2JyaXRpc2hfc2hpcHlhcmRzJykpIHtcbiAgICAgICAgY29zdCAqPSAwLjc1O1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ3NjaG9vbCcpIHtcbiAgICAgIGNvc3QgKj0gY2ZnLnNjaG9vbENvc3RNdWx0O1xuICAgICAgaWYgKHRoaXMuc3RhdGUuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMoJ2l3YWt1cmEnKSkge1xuICAgICAgICBjb3N0ICo9IDAuODtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdpbmR1c3RyeScpIHtcbiAgICAgIGNvc3QgKj0gY2ZnLmluZHVzdHJ5Q29zdE11bHQ7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5jb21wbGV0ZWRNaXNzaW9ucy5pbmNsdWRlcygnYnJpdGlzaF9zaGlweWFyZHMnKSkge1xuICAgICAgICBjb3N0ICo9IDAuNzU7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBNYXRoLnJvdW5kKGNvc3QgLyA1KSAqIDU7XG4gIH1cblxuICBwdWJsaWMgdXBncmFkZVByZWZlY3R1cmUocHJlZklkOiBQcmVmZWN0dXJlSWQsIHR5cGU6IEJ1aWxkVHlwZSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGVuZGluZ0V2ZW50SWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBwcmVmID0gdGhpcy5zdGF0ZS5wcmVmZWN0dXJlc1twcmVmSWRdO1xuICAgIGlmICghcHJlZiB8fCBwcmVmW3R5cGVdID49IDMpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGNvc3QgPSB0aGlzLmdldFVwZ3JhZGVDb3N0KHByZWZJZCwgdHlwZSk7XG4gICAgaWYgKHRoaXMuc3RhdGUudHJlYXN1cnkgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBJbnN1ZmZpY2llbnQgVHJlYXN1cnkgKG5lZWQgXHUwMEE1JHtjb3N0fSkuYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBjb3N0O1xuICAgIHByZWZbdHlwZV0gKz0gMTtcbiAgICB0aGlzLnN0YXRlLnRvdGFsUHJvamVjdHNCdWlsdCArPSAxO1xuXG4gICAgaWYgKHR5cGUgPT09ICdzY2hvb2wnKSB7XG4gICAgICB0aGlzLnN0YXRlLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgKyAyKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQoKTtcblxuICAgIGNvbnN0IHNmeEtleTogU2Z4S2V5ID1cbiAgICAgIHR5cGUgPT09ICdyYWlsJyA/ICdyYWlsJyA6IHR5cGUgPT09ICdzY2hvb2wnID8gJ3NjaG9vbCcgOiAnaW5kdXN0cnknO1xuICAgIHRoaXMuZW1pdCgnc2Z4Jywgc2Z4S2V5KTtcblxuICAgIGNvbnN0IGxhYmVsID1cbiAgICAgIHR5cGUgPT09ICdyYWlsJ1xuICAgICAgICA/IGBSYWlsIEx2JHtwcmVmLnJhaWx9YFxuICAgICAgICA6IHR5cGUgPT09ICdzY2hvb2wnXG4gICAgICAgID8gYFNjaG9vbHMgTHYke3ByZWYuc2Nob29sfWBcbiAgICAgICAgOiBgJHtQUkVGRUNUVVJFX01BUFtwcmVmSWRdLmluZHVzdHJ5S2luZCA9PT0gJ3NoaXB5YXJkJyA/ICdTaGlweWFyZCcgOiAnU2lsayBNaWxsJ30gTHYke3ByZWYuaW5kdXN0cnl9YDtcblxuICAgIHRoaXMuZW1pdCgnbWFwRWZmZWN0Jywge1xuICAgICAgcHJlZmVjdHVyZUlkOiBwcmVmSWQsXG4gICAgICB0ZXh0OiBgKyR7bGFiZWx9YCxcbiAgICAgIGNvbG9yOiB0eXBlID09PSAncmFpbCcgPyAnI0M4M0UzNycgOiB0eXBlID09PSAnc2Nob29sJyA/ICcjNEE3QzU5JyA6ICcjRDRBODQzJyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHNldFRheExldmVsKGxldmVsOiBUYXhMZXZlbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS50YXhMZXZlbCA9IGxldmVsO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCgpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0YW1wJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVNhbXVyYWlQb2xpY3koaWQ6IFNhbXVyYWlQb2xpY3lJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5zYW11cmFpUG9saWNpZXNbaWRdID0gIXRoaXMuc3RhdGUuc2FtdXJhaVBvbGljaWVzW2lkXTtcbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdGFtcCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBib3Jyb3dGb3JlaWduTG9hbigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBlbmRpbmdFdmVudElkKSByZXR1cm47XG4gICAgY29uc3QgYW1vdW50ID0gNDAwO1xuICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgKz0gYW1vdW50O1xuICAgIHRoaXMuc3RhdGUuZGVidCArPSBhbW91bnQ7XG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCB0aGlzLnN0YXRlLmRlYnRSYXRpbyA+PSA3NSA/ICdhbGVydCcgOiAnc3RhbXAnKTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAndG9hc3QnLFxuICAgICAgdGhpcy5zdGF0ZS5kZWJ0UmF0aW8gPj0gNzVcbiAgICAgICAgPyBgV2FybmluZzogRm9yZWlnbiBkZWJ0IGF0ICR7dGhpcy5zdGF0ZS5kZWJ0UmF0aW99JSBcdTIwMTQgY3VzdG9tcyBzZWl6dXJlIGltbWluZW50IWBcbiAgICAgICAgOiBgQm9ycm93ZWQgXHUwMEE1JHthbW91bnR9IGZyb20gTG9uZG9uIHN5bmRpY2F0ZS5gXG4gICAgKTtcbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyByZXBheUZvcmVpZ25Mb2FuKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGVuZGluZ0V2ZW50SWQpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5kZWJ0IDw9IDApIHJldHVybjtcbiAgICBjb25zdCByZXBheSA9IE1hdGgubWluKDI1MCwgdGhpcy5zdGF0ZS5kZWJ0LCB0aGlzLnN0YXRlLnRyZWFzdXJ5KTtcbiAgICBpZiAocmVwYXkgPD0gMCkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnVHJlYXN1cnkgdG9vIGxvdyB0byByZXBheSBkZWJ0LicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5IC09IHJlcGF5O1xuICAgIHRoaXMuc3RhdGUuZGVidCAtPSByZXBheTtcbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdGFtcCcpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgUmVwYWlkIFx1MDBBNSR7cmVwYXl9IG9mIGZvcmVpZ24gZGVidC5gKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgY2FuU3RhcnRNaXNzaW9uKGlkOiBNaXNzaW9uSWQpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgY29uc3QgbSA9IE1JU1NJT05fTUFQW2lkXTtcbiAgICBpZiAoIW0pIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnVW5rbm93biBtaXNzaW9uJyB9O1xuICAgIGlmICh0aGlzLnN0YXRlLmNvbXBsZXRlZE1pc3Npb25zLmluY2x1ZGVzKGlkKSkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdDb21wbGV0ZWQnIH07XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZU1pc3Npb24pIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnQW5vdGhlciBtaXNzaW9uIGlzIHVuZGVyd2F5JyB9O1xuICAgIH1cbiAgICBpZiAobS5yZXF1aXJlc01pc3Npb24gJiYgIXRoaXMuc3RhdGUuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMobS5yZXF1aXJlc01pc3Npb24pKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogYFJlcXVpcmVzICR7TUlTU0lPTl9NQVBbbS5yZXF1aXJlc01pc3Npb25dLm5hbWV9YCB9O1xuICAgIH1cbiAgICBpZiAobS5yZXF1aXJlc0VkdWNhdGlvbiAmJiB0aGlzLnN0YXRlLmVkdWNhdGlvbiA8IG0ucmVxdWlyZXNFZHVjYXRpb24pIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBgUmVxdWlyZXMgRWR1Y2F0aW9uICR7bS5yZXF1aXJlc0VkdWNhdGlvbn0rYCB9O1xuICAgIH1cbiAgICBpZiAobS5yZXF1aXJlc1N0YWJpbGl0eSAmJiB0aGlzLnN0YXRlLnN0YWJpbGl0eSA8IG0ucmVxdWlyZXNTdGFiaWxpdHkpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBgUmVxdWlyZXMgU3RhYmlsaXR5ICR7bS5yZXF1aXJlc1N0YWJpbGl0eX0lK2AgfTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUudHJlYXN1cnkgPCBtLmNvc3QpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBgTmVlZHMgXHUwMEE1JHttLmNvc3R9YCB9O1xuICAgIH1cbiAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TWlzc2lvbihpZDogTWlzc2lvbklkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5wZW5kaW5nRXZlbnRJZCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNoZWNrID0gdGhpcy5jYW5TdGFydE1pc3Npb24oaWQpO1xuICAgIGlmICghY2hlY2sub2spIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICBpZiAoY2hlY2sucmVhc29uKSB0aGlzLmVtaXQoJ3RvYXN0JywgY2hlY2sucmVhc29uKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgbSA9IE1JU1NJT05fTUFQW2lkXTtcbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5IC09IG0uY29zdDtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZU1pc3Npb24gPSB7IGlkLCB0dXJuc1JlbWFpbmluZzogbS50dXJucyB9O1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCgpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0YW1wJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBEaXNwYXRjaGVkOiAke20ubmFtZX0gKCR7bS50dXJucyAqIFlFQVJTX1BFUl9UVVJOfSB5cnMpLmApO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlRXZlbnRDaG9pY2UoY2hvaWNlSWR4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc3RhdGUucGVuZGluZ0V2ZW50SWQpIHJldHVybjtcbiAgICBjb25zdCBldiA9IEhJU1RPUklDQUxfRVZFTlRTLmZpbmQoKGUpID0+IGUuaWQgPT09IHRoaXMuc3RhdGUucGVuZGluZ0V2ZW50SWQpO1xuICAgIGlmICghZXYgfHwgIWV2LmNob2ljZXNbY2hvaWNlSWR4XSkge1xuICAgICAgdGhpcy5zdGF0ZS5wZW5kaW5nRXZlbnRJZCA9IG51bGw7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgbXNnID0gZXYuY2hvaWNlc1tjaG9pY2VJZHhdLmFwcGx5KHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuc3RhdGUucGVuZGluZ0V2ZW50SWQgPSBudWxsO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCgpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0YW1wJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIG1zZyk7XG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UGVuZGluZ0V2ZW50KCk6IEdhbWVFdmVudCB8IG51bGwge1xuICAgIGlmICghdGhpcy5zdGF0ZS5wZW5kaW5nRXZlbnRJZCkgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIEhJU1RPUklDQUxfRVZFTlRTLmZpbmQoKGUpID0+IGUuaWQgPT09IHRoaXMuc3RhdGUucGVuZGluZ0V2ZW50SWQpIHx8IG51bGw7XG4gIH1cblxuICBwdWJsaWMgZ2V0QWN0aXZlUmFpbENvdW50KCk6IG51bWJlciB7XG4gICAgbGV0IGFjdGl2ZSA9IDA7XG4gICAgZm9yIChjb25zdCBsaW5rIG9mIFJBSUxfTElOS1MpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnN0YXRlLnByZWZlY3R1cmVzW2xpbmsuZnJvbV07XG4gICAgICBjb25zdCBiID0gdGhpcy5zdGF0ZS5wcmVmZWN0dXJlc1tsaW5rLnRvXTtcbiAgICAgIGlmIChhLnJhaWwgPj0gMSAmJiBiLnJhaWwgPj0gMSkgYWN0aXZlICs9IDE7XG4gICAgfVxuICAgIHJldHVybiBhY3RpdmU7XG4gIH1cblxuICBwdWJsaWMgY2FsY3VsYXRlUHJvamVjdGVkRGVsdGEoKTogVHVybkRlbHRhIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBsZXQgdG90YWxSYWlsID0gMDtcbiAgICBsZXQgdG90YWxTY2hvb2wgPSAwO1xuICAgIGxldCBleHBvcnRJbmNvbWUgPSAwO1xuXG4gICAgZm9yIChjb25zdCBjZmcgb2YgUFJFRkVDVFVSRVMpIHtcbiAgICAgIGNvbnN0IHAgPSBzLnByZWZlY3R1cmVzW2NmZy5pZF07XG4gICAgICB0b3RhbFJhaWwgKz0gcC5yYWlsO1xuICAgICAgdG90YWxTY2hvb2wgKz0gcC5zY2hvb2w7XG4gICAgICBjb25zdCBjb25uZWN0ZWQgPSB0aGlzLmlzUHJlZmVjdHVyZVJhaWxDb25uZWN0ZWQoY2ZnLmlkKTtcbiAgICAgIGNvbnN0IHJhaWxCb251cyA9IGNvbm5lY3RlZCA/IDEuMjUgOiAxLjA7XG4gICAgICBleHBvcnRJbmNvbWUgKz0gcC5pbmR1c3RyeSAqIDU4ICogY2ZnLmV4cG9ydE11bHQgKiByYWlsQm9udXM7XG4gICAgfVxuXG4gICAgaWYgKHMuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMoJ2JyaXRpc2hfc2hpcHlhcmRzJykpIHtcbiAgICAgIGV4cG9ydEluY29tZSAqPSAxLjE1O1xuICAgIH1cblxuICAgIGNvbnN0IGFjdGl2ZUxpbmtzID0gdGhpcy5nZXRBY3RpdmVSYWlsQ291bnQoKTtcbiAgICBjb25zdCBiYXNlVGF4ID0gMTU1ICsgdG90YWxSYWlsICogMTQgKyB0b3RhbFNjaG9vbCAqIDEwICsgYWN0aXZlTGlua3MgKiAxODtcbiAgICBjb25zdCBpbnRlZ3JhdGlvbkJvbnVzID0gMSArIChzLnNhbXVyYWlJbnRlZ3JhdGVkIC8gMTAwKSAqIDAuMjU7XG4gICAgY29uc3QgdGF4SW5jb21lID0gTWF0aC5yb3VuZChcbiAgICAgIGJhc2VUYXggKiBUQVhfQ09ORklHW3MudGF4TGV2ZWxdLm11bHQgKiBpbnRlZ3JhdGlvbkJvbnVzXG4gICAgKTtcbiAgICBjb25zdCByb3VuZGVkRXhwb3J0ID0gTWF0aC5yb3VuZChleHBvcnRJbmNvbWUpO1xuXG4gICAgbGV0IHBvbGljeVVwa2VlcCA9IDA7XG4gICAgbGV0IHBvbGljeVN0YWJpbGl0eSA9IDA7XG4gICAgZm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMoU0FNVVJBSV9QT0xJQ0lFUykgYXMgU2FtdXJhaVBvbGljeUlkW10pIHtcbiAgICAgIGlmIChzLnNhbXVyYWlQb2xpY2llc1trZXldKSB7XG4gICAgICAgIHBvbGljeVVwa2VlcCArPSBTQU1VUkFJX1BPTElDSUVTW2tleV0udXBrZWVwO1xuICAgICAgICBwb2xpY3lTdGFiaWxpdHkgKz0gU0FNVVJBSV9QT0xJQ0lFU1trZXldLnN0YWJpbGl0eUJvbnVzO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGludGVyZXN0UmF0ZSA9IHMuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMoJ3BydXNzaWFuX2JhbmtpbmcnKVxuICAgICAgPyAwLjA1XG4gICAgICA6IDAuMDg7XG4gICAgY29uc3QgZGVidEludGVyZXN0ID0gTWF0aC5yb3VuZChzLmRlYnQgKiBpbnRlcmVzdFJhdGUpO1xuXG4gICAgLy8gVW5yZXN0IHByZXNzdXJlIGZhZGVzIGFzIHNhbXVyYWkgaW50ZWdyYXRlIGFuZCBzY2hvb2xzIGV4cGFuZFxuICAgIGNvbnN0IHVucmVzdERyYWcgPSBNYXRoLm1heChcbiAgICAgIDAsXG4gICAgICBNYXRoLnJvdW5kKCgxMDAgLSBzLnNhbXVyYWlJbnRlZ3JhdGVkKSAqIDAuMDYgLSB0b3RhbFNjaG9vbCAqIDAuMzUpXG4gICAgKTtcbiAgICBjb25zdCBzdGFiaWxpdHlDaGFuZ2UgPVxuICAgICAgVEFYX0NPTkZJR1tzLnRheExldmVsXS5zdGFiaWxpdHlEZWx0YSArIHBvbGljeVN0YWJpbGl0eSAtIHVucmVzdERyYWc7XG5cbiAgICBjb25zdCBuZXRJbmNvbWUgPSB0YXhJbmNvbWUgKyByb3VuZGVkRXhwb3J0IC0gcG9saWN5VXBrZWVwIC0gZGVidEludGVyZXN0O1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIG5ldEluY29tZSxcbiAgICAgIHRheEluY29tZSxcbiAgICAgIGV4cG9ydEluY29tZTogcm91bmRlZEV4cG9ydCxcbiAgICAgIHBvbGljeVVwa2VlcCxcbiAgICAgIGRlYnRJbnRlcmVzdCxcbiAgICAgIHN0YWJpbGl0eUNoYW5nZSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGlzUHJlZmVjdHVyZVJhaWxDb25uZWN0ZWQoaWQ6IFByZWZlY3R1cmVJZCk6IGJvb2xlYW4ge1xuICAgIGZvciAoY29uc3QgbGluayBvZiBSQUlMX0xJTktTKSB7XG4gICAgICBpZiAobGluay5mcm9tID09PSBpZCB8fCBsaW5rLnRvID09PSBpZCkge1xuICAgICAgICBjb25zdCBhID0gdGhpcy5zdGF0ZS5wcmVmZWN0dXJlc1tsaW5rLmZyb21dO1xuICAgICAgICBjb25zdCBiID0gdGhpcy5zdGF0ZS5wcmVmZWN0dXJlc1tsaW5rLnRvXTtcbiAgICAgICAgaWYgKGEucmFpbCA+PSAxICYmIGIucmFpbCA+PSAxKSByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VUdXJuKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGVuZGluZ0V2ZW50SWQpIHJldHVybjtcblxuICAgIGNvbnN0IGRlbHRhID0gdGhpcy5jYWxjdWxhdGVQcm9qZWN0ZWREZWx0YSgpO1xuICAgIHRoaXMuc3RhdGUubGFzdERlbHRhID0gZGVsdGE7XG5cbiAgICB0aGlzLnN0YXRlLnllYXIgPSBNYXRoLm1pbihFTkRfWUVBUiwgdGhpcy5zdGF0ZS55ZWFyICsgWUVBUlNfUEVSX1RVUk4pO1xuICAgIHRoaXMuc3RhdGUudHVybiArPSAxO1xuXG4gICAgLy8gQXBwbHkgZmluYW5jZXMgKGlmIHRyZWFzdXJ5IHdvdWxkIGdvIG5lZ2F0aXZlLCBkZWZpY2l0IGJlY29tZXMgZW1lcmdlbmN5IGZvcmVpZ24gZGVidClcbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5ICs9IGRlbHRhLm5ldEluY29tZTtcbiAgICBpZiAodGhpcy5zdGF0ZS50cmVhc3VyeSA8IDApIHtcbiAgICAgIGNvbnN0IHNob3J0ZmFsbCA9IE1hdGguYWJzKHRoaXMuc3RhdGUudHJlYXN1cnkpO1xuICAgICAgdGhpcy5zdGF0ZS5kZWJ0ICs9IHNob3J0ZmFsbDtcbiAgICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgPSAwO1xuICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAndG9hc3QnLFxuICAgICAgICBgQnVkZ2V0IGRlZmljaXQhIFx1MDBBNSR7c2hvcnRmYWxsfSBhZGRlZCB0byBGb3JlaWduIERlYnQgYXV0b21hdGljYWxseS5gXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIEFwcGx5IHN0YWJpbGl0eSBhbmQgc2FtdXJhaSBpbnRlZ3JhdGlvblxuICAgIHRoaXMuc3RhdGUuc3RhYmlsaXR5ID0gdGhpcy5jbGFtcEludChcbiAgICAgIHRoaXMuc3RhdGUuc3RhYmlsaXR5ICsgZGVsdGEuc3RhYmlsaXR5Q2hhbmdlLFxuICAgICAgMCxcbiAgICAgIDEwMCxcbiAgICAgIHRoaXMuc3RhdGUuc3RhYmlsaXR5XG4gICAgKTtcblxuICAgIGxldCBpbnRlZ3JhdGlvbkdhaW4gPSAxO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKFNBTVVSQUlfUE9MSUNJRVMpIGFzIFNhbXVyYWlQb2xpY3lJZFtdKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zYW11cmFpUG9saWNpZXNba2V5XSkge1xuICAgICAgICBpbnRlZ3JhdGlvbkdhaW4gKz0gU0FNVVJBSV9QT0xJQ0lFU1trZXldLmludGVncmF0aW9uUmF0ZTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zYW11cmFpSW50ZWdyYXRlZCA9IE1hdGgubWluKFxuICAgICAgMTAwLFxuICAgICAgdGhpcy5zdGF0ZS5zYW11cmFpSW50ZWdyYXRlZCArIGludGVncmF0aW9uR2FpblxuICAgICk7XG5cbiAgICAvLyBBZHZhbmNlIG92ZXJzZWFzIHN0dWR5IG1pc3Npb25cbiAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVNaXNzaW9uKSB7XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZU1pc3Npb24udHVybnNSZW1haW5pbmcgLT0gMTtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZU1pc3Npb24udHVybnNSZW1haW5pbmcgPD0gMCkge1xuICAgICAgICBjb25zdCBkb25lSWQgPSB0aGlzLnN0YXRlLmFjdGl2ZU1pc3Npb24uaWQ7XG4gICAgICAgIHRoaXMuc3RhdGUuYWN0aXZlTWlzc2lvbiA9IG51bGw7XG4gICAgICAgIGlmICghdGhpcy5zdGF0ZS5jb21wbGV0ZWRNaXNzaW9ucy5pbmNsdWRlcyhkb25lSWQpKSB7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5jb21wbGV0ZWRNaXNzaW9ucy5wdXNoKGRvbmVJZCk7XG4gICAgICAgICAgaWYgKGRvbmVJZCA9PT0gJ2NvbnN0aXR1dGlvbicpIHtcbiAgICAgICAgICAgIHRoaXMuc3RhdGUuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnN0YWJpbGl0eSArIDEwKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndmljdG9yeScpO1xuICAgICAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgICAgICd0b2FzdCcsXG4gICAgICAgICAgICBgQ29tcGxldGVkOiAke01JU1NJT05fTUFQW2RvbmVJZF0ubmFtZX0hIFBlcm1hbmVudCByZWZvcm1zIGVuYWN0ZWQuYFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQoKTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3R1cm4nKTtcbiAgICB0aGlzLmVtaXQoJ21hcEVmZmVjdCcsIHtcbiAgICAgIHByZWZlY3R1cmVJZDogJ3Rva3lvJyxcbiAgICAgIHRleHQ6IGRlbHRhLm5ldEluY29tZSA+PSAwID8gYCtcdTAwQTUke2RlbHRhLm5ldEluY29tZX1gIDogYC1cdTAwQTUke01hdGguYWJzKGRlbHRhLm5ldEluY29tZSl9YCxcbiAgICAgIGNvbG9yOiBkZWx0YS5uZXRJbmNvbWUgPj0gMCA/ICcjNEE3QzU5JyA6ICcjQzgzRTM3JyxcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLnN0YXRlLmRlYnRSYXRpbyA+PSA3NSAmJiB0aGlzLnN0YXRlLmRlYnRSYXRpbyA8IDEwMCkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgVGFyaWZmIFdhcm5pbmc6IEZvcmVpZ24gRGVidCBhdCAke3RoaXMuc3RhdGUuZGVidFJhdGlvfSUhYCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnN0YWJpbGl0eSA8PSAyNSAmJiB0aGlzLnN0YXRlLnN0YWJpbGl0eSA+IDApIHtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYFNhbXVyYWkgVW5yZXN0IENyaXRpY2FsOiBTdGFiaWxpdHkgYXQgJHt0aGlzLnN0YXRlLnN0YWJpbGl0eX0lIWApO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpKSB7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVHJpZ2dlciBhdCBtb3N0IG9uZSBoaXN0b3JpY2FsIGRpc3BhdGNoIGV2ZXJ5IH4yIHR1cm5zXG4gICAgaWYgKHRoaXMuc3RhdGUudHVybiAlIDIgPT09IDEpIHtcbiAgICAgIGNvbnN0IGNhbmRpZGF0ZSA9IEhJU1RPUklDQUxfRVZFTlRTLmZpbmQoXG4gICAgICAgIChldikgPT5cbiAgICAgICAgICAhdGhpcy5zdGF0ZS50cmlnZ2VyZWRFdmVudHMuaW5jbHVkZXMoZXYuaWQpICYmXG4gICAgICAgICAgdGhpcy5zdGF0ZS55ZWFyID49IGV2Lm1pblllYXIgJiZcbiAgICAgICAgICB0aGlzLnN0YXRlLnllYXIgPD0gZXYubWF4WWVhciAmJlxuICAgICAgICAgICghZXYuY29uZGl0aW9uIHx8IGV2LmNvbmRpdGlvbih0aGlzLnN0YXRlKSlcbiAgICAgICk7XG4gICAgICBpZiAoY2FuZGlkYXRlKSB7XG4gICAgICAgIHRoaXMuc3RhdGUudHJpZ2dlcmVkRXZlbnRzLnB1c2goY2FuZGlkYXRlLmlkKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5wZW5kaW5nRXZlbnRJZCA9IGNhbmRpZGF0ZS5pZDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgcmVjb21wdXRlRGVyaXZlZCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBsZXQgdG90YWxSYWlsID0gMDtcbiAgICBsZXQgdG90YWxTY2hvb2wgPSAwO1xuICAgIGxldCB0b3RhbEluZHVzdHJ5ID0gMDtcblxuICAgIGZvciAoY29uc3QgcCBvZiBQUkVGRUNUVVJFUykge1xuICAgICAgY29uc3QgcHMgPSBzLnByZWZlY3R1cmVzW3AuaWRdO1xuICAgICAgdG90YWxSYWlsICs9IHBzLnJhaWw7XG4gICAgICB0b3RhbFNjaG9vbCArPSBwcy5zY2hvb2w7XG4gICAgICB0b3RhbEluZHVzdHJ5ICs9IHBzLmluZHVzdHJ5O1xuICAgIH1cblxuICAgIGNvbnN0IGFjdGl2ZUxpbmtzID0gdGhpcy5nZXRBY3RpdmVSYWlsQ291bnQoKTtcblxuICAgIC8vIEVkdWNhdGlvbiAoMC4uMTAwKVxuICAgIGNvbnN0IGl3YWt1cmFFZHUgPSBzLmNvbXBsZXRlZE1pc3Npb25zLmluY2x1ZGVzKCdpd2FrdXJhJykgPyA4IDogMDtcbiAgICBzLmVkdWNhdGlvbiA9IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCg2ICsgdG90YWxTY2hvb2wgKiA1LjIgKyBpd2FrdXJhRWR1KSk7XG5cbiAgICAvLyBJbmR1c3RyeSAoMC4uMTAwKVxuICAgIGNvbnN0IHNoaXBCb251cyA9IHMuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMoJ2JyaXRpc2hfc2hpcHlhcmRzJykgPyA2IDogMDtcbiAgICBzLmluZHVzdHJ5ID0gTWF0aC5taW4oXG4gICAgICAxMDAsXG4gICAgICBNYXRoLnJvdW5kKDUgKyB0b3RhbEluZHVzdHJ5ICogNC44ICsgYWN0aXZlTGlua3MgKiAyLjUgKyBzaGlwQm9udXMpXG4gICAgKTtcblxuICAgIC8vIERlYnQgY2FwYWNpdHkgZ3Jvd3Mgd2l0aCBpbmR1c3RyeSBhbmQgY2VudHJhbCBiYW5raW5nXG4gICAgY29uc3QgYmFua2luZ0JvbnVzID0gcy5jb21wbGV0ZWRNaXNzaW9ucy5pbmNsdWRlcygncHJ1c3NpYW5fYmFua2luZycpID8gMzUwIDogMDtcbiAgICBzLmRlYnRDYXBhY2l0eSA9IE1hdGgucm91bmQoODAwICsgdG90YWxJbmR1c3RyeSAqIDY1ICsgYmFua2luZ0JvbnVzKTtcbiAgICBzLmRlYnRSYXRpbyA9IE1hdGgucm91bmQoKHMuZGVidCAvIE1hdGgubWF4KDEsIHMuZGVidENhcGFjaXR5KSkgKiAxMDApO1xuICAgIHMucGVha0RlYnRSYXRpbyA9IE1hdGgubWF4KHMucGVha0RlYnRSYXRpbywgcy5kZWJ0UmF0aW8pO1xuXG4gICAgLy8gU292ZXJlaWdudHkgLyBNb2Rlcm5pemF0aW9uIEluZGV4ICgwLi4xMDApXG4gICAgY29uc3QgcmFpbFNjb3JlID0gKHRvdGFsUmFpbCAvIDE4KSAqIDI0ICsgKGFjdGl2ZUxpbmtzIC8gUkFJTF9MSU5LUy5sZW5ndGgpICogMTA7XG4gICAgY29uc3QgZWR1U2NvcmUgPSAocy5lZHVjYXRpb24gLyAxMDApICogMjA7XG4gICAgY29uc3QgaW5kU2NvcmUgPSAocy5pbmR1c3RyeSAvIDEwMCkgKiAyMDtcbiAgICBjb25zdCBzYW1TY29yZSA9IChzLnNhbXVyYWlJbnRlZ3JhdGVkIC8gMTAwKSAqIDEwO1xuICAgIGxldCBtaXNzaW9uU2NvcmUgPSAwO1xuICAgIGlmIChzLmNvbXBsZXRlZE1pc3Npb25zLmluY2x1ZGVzKCdpd2FrdXJhJykpIG1pc3Npb25TY29yZSArPSAxMDtcbiAgICBpZiAocy5jb21wbGV0ZWRNaXNzaW9ucy5pbmNsdWRlcygnYnJpdGlzaF9zaGlweWFyZHMnKSkgbWlzc2lvblNjb3JlICs9IDg7XG4gICAgaWYgKHMuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMoJ3BydXNzaWFuX2JhbmtpbmcnKSkgbWlzc2lvblNjb3JlICs9IDg7XG4gICAgaWYgKHMuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMoJ2NvbnN0aXR1dGlvbicpKSBtaXNzaW9uU2NvcmUgKz0gMjA7XG5cbiAgICBjb25zdCBkZWJ0UGVuYWx0eSA9IHMuZGVidFJhdGlvID4gNjAgPyBNYXRoLnJvdW5kKChzLmRlYnRSYXRpbyAtIDYwKSAqIDAuNDUpIDogMDtcbiAgICBzLnNvdmVyZWlnbnR5ID0gdGhpcy5jbGFtcEludChcbiAgICAgIE1hdGgucm91bmQoNiArIHJhaWxTY29yZSArIGVkdVNjb3JlICsgaW5kU2NvcmUgKyBzYW1TY29yZSArIG1pc3Npb25TY29yZSAtIGRlYnRQZW5hbHR5KSxcbiAgICAgIDAsXG4gICAgICAxMDAsXG4gICAgICAxNlxuICAgICk7XG5cbiAgICBzLmxhc3REZWx0YSA9IHRoaXMuY2FsY3VsYXRlUHJvamVjdGVkRGVsdGEoKTtcbiAgICBzLnNjb3JlID0gTWF0aC5yb3VuZChcbiAgICAgIHMuc292ZXJlaWdudHkgKiAxMCArXG4gICAgICAgIHMuZWR1Y2F0aW9uICogMyArXG4gICAgICAgIHMuaW5kdXN0cnkgKiAzICtcbiAgICAgICAgcy5zdGFiaWxpdHkgKiAyIC1cbiAgICAgICAgcy5kZWJ0UmF0aW8gKiAyXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tFbmRDb25kaXRpb25zKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGlmIChzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG5cbiAgICAvLyBEZWZlYXQgMTogQ3VzdG9tcyBTZWl6dXJlXG4gICAgaWYgKHMuZGVidFJhdGlvID49IDEwMCkge1xuICAgICAgcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgICBzLmVuZFJlYXNvbiA9XG4gICAgICAgICdGb3JlaWduIGJvbmRob2xkZXJzIHNlaXplZCBKYXBhblx1MjAxOXMgdHJlYXR5LXBvcnQgY3VzdG9tcyBob3VzZXMgYWZ0ZXIgZGVidCBleGNlZWRlZCBzYWZlIGNhcGFjaXR5LiBUYXJpZmYgYXV0b25vbXkgd2FzIGxvc3QuJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBEZWZlYXQgMjogU2FtdXJhaSBSZWJlbGxpb25cbiAgICBpZiAocy5zdGFiaWxpdHkgPD0gMCkge1xuICAgICAgcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgICBzLmVuZFJlYXNvbiA9XG4gICAgICAgICdXaWRlc3ByZWFkIHNhbXVyYWkgYW5kIGFncmFyaWFuIHJlYmVsbGlvbnMgZnJhY3R1cmVkIHRoZSBNZWlqaSBDYWJpbmV0IGJlZm9yZSBtb2Rlcm5pemF0aW9uIGNvdWxkIGJlIGNvbXBsZXRlZC4nO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIEVhcmx5IFZpY3Rvcnk6IFNvdmVyZWlnbnR5ID49IDg1IEFORCBDb25zdGl0dXRpb24gZW5hY3RlZFxuICAgIGlmIChcbiAgICAgIHMuc292ZXJlaWdudHkgPj0gODUgJiZcbiAgICAgIHMuY29tcGxldGVkTWlzc2lvbnMuaW5jbHVkZXMoJ2NvbnN0aXR1dGlvbicpICYmXG4gICAgICBzLmRlYnRSYXRpbyA8IDc1XG4gICAgKSB7XG4gICAgICBzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICBzLnZpY3RvcnkgPSB0cnVlO1xuICAgICAgcy5lbmRSZWFzb24gPSBgSW4gJHtzLnllYXJ9LCBKYXBhbiBwcm9tdWxnYXRlZCBpdHMgQ29uc3RpdHV0aW9uLCBsaW5rZWQgdGhlIGFyY2hpcGVsYWdvIGJ5IHJhaWwgYW5kIHRlbGVncmFwaCwgYW5kIGVuZGVkIHRoZSB1bmVxdWFsIHRyZWF0aWVzIGFzIGEgc292ZXJlaWduIGluZHVzdHJpYWwgc3RhdGUhYDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3ZpY3RvcnknKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIEVuZCBvZiBNZWlqaSBFcmEgKDE5MTIpXG4gICAgaWYgKHMueWVhciA+PSBFTkRfWUVBUikge1xuICAgICAgcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgaWYgKHMuc292ZXJlaWdudHkgPj0gODAgJiYgcy5kZWJ0UmF0aW8gPCA3NSkge1xuICAgICAgICBzLnZpY3RvcnkgPSB0cnVlO1xuICAgICAgICBzLmVuZFJlYXNvbiA9XG4gICAgICAgICAgJ0J5IDE5MTIsIHRoZSBNZWlqaSBCbHVlcHJpbnQgc3VjY2VlZGVkOiBKYXBhbiBhY2hpZXZlZCB1bml2ZXJzYWwgc2Nob29saW5nLCBpbmR1c3RyaWFsIGV4cG9ydHMsIGFuZCBmdWxsIHRhcmlmZiBzb3ZlcmVpZ250eS4nO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICd2aWN0b3J5Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgICAgcy5lbmRSZWFzb24gPVxuICAgICAgICAgICdCeSAxOTEyLCBtb2Rlcm5pemF0aW9uIHJlbWFpbmVkIGluY29tcGxldGUuIFVuZXF1YWwgdHJlYXR5IHByZXNzdXJlcyBwZXJzaXN0ZWQgYXMgdGhlIE1laWppIGVyYSBjbG9zZWQuJztcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgY2xhbXBJbnQodmFsOiB1bmtub3duLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIsIGZhbGxiYWNrOiBudW1iZXIpOiBudW1iZXIge1xuICAgIGlmICh0eXBlb2YgdmFsICE9PSAnbnVtYmVyJyB8fCAhTnVtYmVyLmlzRmluaXRlKHZhbCkpIHJldHVybiBmYWxsYmFjaztcbiAgICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIE1hdGgucm91bmQodmFsKSkpO1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgQlVJTERfTUVUQSxcbiAgTUlTU0lPTlMsXG4gIE1JU1NJT05fTUFQLFxuICBQUkVGRUNUVVJFX01BUCxcbiAgUkFJTF9MSU5LUyxcbiAgU0FNVVJBSV9QT0xJQ0lFUyxcbiAgU1RBUlRfWUVBUixcbiAgVEFYX0NPTkZJRyxcbiAgWUVBUlNfUEVSX1RVUk4sXG59IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IHR5cGUgeyBHYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IE1laWppU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUge1xuICBCdWlsZFR5cGUsXG4gIEdhbWVTdGF0ZSxcbiAgU2FtdXJhaVBvbGljeUlkLFxuICBUYXhMZXZlbCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG50eXBlIENhYmluZXRUYWIgPSAnZmlzY2FsJyB8ICdzYW11cmFpJyB8ICdtaXNzaW9ucyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IE1laWppU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBhdWRpbzogR2FtZUF1ZGlvO1xuICBwcml2YXRlIGFjdGl2ZVRhYjogQ2FiaW5ldFRhYiA9ICdmaXNjYWwnO1xuICBwcml2YXRlIG9uUmVzdGFydENhbGxiYWNrOiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQ29udGludWVDYWxsYmFjazogKCkgPT4gdm9pZDtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSBlbFllYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXllYXInKSE7XG4gIHByaXZhdGUgZWxFcmEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWVyYScpITtcbiAgcHJpdmF0ZSBlbFRyZWFzdXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10cmVhc3VyeScpITtcbiAgcHJpdmF0ZSBlbEluY29tZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtaW5jb21lJykhO1xuICBwcml2YXRlIGVsRGVidCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGVidCcpITtcbiAgcHJpdmF0ZSBlbFNvdmVyZWlnbnR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zb3ZlcmVpZ250eScpITtcbiAgcHJpdmF0ZSBlbFN0YWJpbGl0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RhYmlsaXR5JykhO1xuICBwcml2YXRlIGVsRWR1ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1lZHUnKSE7XG4gIHByaXZhdGUgZWxJbmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWluZCcpITtcbiAgcHJpdmF0ZSBlbFBpbGxEZWJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BpbGwtZGVidCcpITtcbiAgcHJpdmF0ZSBlbFBpbGxTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGlsbC1zdGFiaWxpdHknKSE7XG4gIHByaXZhdGUgZWxNaXNzaW9uU3RhdHVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1taXNzaW9uLXN0YXR1cycpITtcblxuICBwcml2YXRlIGVsUHJlZkRyYXdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcmVmZWN0dXJlLWRyYXdlcicpITtcbiAgcHJpdmF0ZSBlbFByZWZOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ByZWYtbmFtZScpITtcbiAgcHJpdmF0ZSBlbFByZWZUcmFpdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcmVmLXRyYWl0JykhO1xuICBwcml2YXRlIGVsUHJlZkJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJlZi1ib2R5JykhO1xuXG4gIHByaXZhdGUgZWxDYWJEcmF3ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FiaW5ldC1kcmF3ZXInKSE7XG4gIHByaXZhdGUgZWxDYWJCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhYi1ib2R5JykhO1xuXG4gIHByaXZhdGUgZWxUaXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbEJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGVsQnRuQ29udGludWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZWxCdG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZWxCdG5OZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXh0LXR1cm4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVsRXZlbnRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbEV2ZW50QmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQteWVhci1iYWRnZScpITtcbiAgcHJpdmF0ZSBlbEV2ZW50VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZWxFdmVudERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtZGVzYycpITtcbiAgcHJpdmF0ZSBlbEV2ZW50Q2hvaWNlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1jaG9pY2VzJykhO1xuXG4gIHByaXZhdGUgZWxFbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgZWxFbmRCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtYmFkZ2UnKSE7XG4gIHByaXZhdGUgZWxFbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZWxFbmREZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1kZXNjJykhO1xuICBwcml2YXRlIGVsRW5kU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXRzJykhO1xuICBwcml2YXRlIGVsQnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZWxUb2FzdFN0YWNrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LXN0YWNrJykhO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIHNpbTogTWVpamlTaW11bGF0aW9uLFxuICAgIGF1ZGlvOiBHYW1lQXVkaW8sXG4gICAgY2FsbGJhY2tzOiB7IG9uUmVzdGFydDogKCkgPT4gdm9pZDsgb25Db250aW51ZTogKCkgPT4gdm9pZCB9XG4gICkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLm9uUmVzdGFydENhbGxiYWNrID0gY2FsbGJhY2tzLm9uUmVzdGFydDtcbiAgICB0aGlzLm9uQ29udGludWVDYWxsYmFjayA9IGNhbGxiYWNrcy5vbkNvbnRpbnVlO1xuXG4gICAgdGhpcy5iaW5kU3RhdGljQ29udHJvbHMoKTtcblxuICAgIC8vIENvbGxhcHNlIHNpZGUgZHJhd2VycyBpbml0aWFsbHkgb24gY29tcGFjdC9waG9uZSB3aWR0aHMgc28gdGhlIGFyY2hpcGVsYWdvIG1hcCBzaGluZXNcbiAgICBpZiAod2luZG93LmlubmVyV2lkdGggPD0gOTAwKSB7XG4gICAgICB0aGlzLmVsUHJlZkRyYXdlci5jbGFzc0xpc3QuYWRkKCdkcmF3ZXItY29sbGFwc2VkJyk7XG4gICAgICB0aGlzLmVsQ2FiRHJhd2VyLmNsYXNzTGlzdC5hZGQoJ2RyYXdlci1jb2xsYXBzZWQnKTtcbiAgICB9XG5cbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2UnLCAocykgPT4gdGhpcy5yZW5kZXIocykpO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2cpID0+IHRoaXMuc2hvd1RvYXN0KG1zZykpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRDb250aW51ZUF2YWlsYWJsZShhdmFpbGFibGU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmVsQnRuQ29udGludWUuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWF2YWlsYWJsZSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTdGF0aWNDb250cm9scygpOiB2b2lkIHtcbiAgICB0aGlzLmVsQnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxCdG5Db250aW51ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMub25Db250aW51ZUNhbGxiYWNrKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVsQnRuUmVzdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMub25SZXN0YXJ0Q2FsbGJhY2soKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxCdG5OZXh0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uYWR2YW5jZVR1cm4oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxCdG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuZWxCdG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NGWCBPbic7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLXByZWYnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVsUHJlZkRyYXdlci5jbGFzc0xpc3QuYWRkKCdkcmF3ZXItY29sbGFwc2VkJyk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWNhYicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZWxDYWJEcmF3ZXIuY2xhc3NMaXN0LmFkZCgnZHJhd2VyLWNvbGxhcHNlZCcpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10b2dnbGUtcHJlZicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IHdhc0hpZGRlbiA9IHRoaXMuZWxQcmVmRHJhd2VyLmNsYXNzTGlzdC5jb250YWlucygnZHJhd2VyLWNvbGxhcHNlZCcpO1xuICAgICAgdGhpcy5lbFByZWZEcmF3ZXIuY2xhc3NMaXN0LnRvZ2dsZSgnZHJhd2VyLWNvbGxhcHNlZCcsICF3YXNIaWRkZW4pO1xuICAgICAgaWYgKHdhc0hpZGRlbiAmJiB3aW5kb3cuaW5uZXJXaWR0aCA8PSA5MDApIHtcbiAgICAgICAgdGhpcy5lbENhYkRyYXdlci5jbGFzc0xpc3QuYWRkKCdkcmF3ZXItY29sbGFwc2VkJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS1jYWInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCB3YXNIaWRkZW4gPSB0aGlzLmVsQ2FiRHJhd2VyLmNsYXNzTGlzdC5jb250YWlucygnZHJhd2VyLWNvbGxhcHNlZCcpO1xuICAgICAgdGhpcy5lbENhYkRyYXdlci5jbGFzc0xpc3QudG9nZ2xlKCdkcmF3ZXItY29sbGFwc2VkJywgIXdhc0hpZGRlbik7XG4gICAgICBpZiAod2FzSGlkZGVuICYmIHdpbmRvdy5pbm5lcldpZHRoIDw9IDkwMCkge1xuICAgICAgICB0aGlzLmVsUHJlZkRyYXdlci5jbGFzc0xpc3QuYWRkKCdkcmF3ZXItY29sbGFwc2VkJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRhYi1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgdGFiID0gYnRuLmRhdGFzZXQudGFiIGFzIENhYmluZXRUYWI7XG4gICAgICAgIGlmICghdGFiKSByZXR1cm47XG4gICAgICAgIHRoaXMuYWN0aXZlVGFiID0gdGFiO1xuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcudGFiLWJ0bicpLmZvckVhY2goKGIpID0+XG4gICAgICAgICAgYi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBiID09PSBidG4pXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMucmVuZGVyQ2FiaW5ldFBhbmVsKHRoaXMuc2ltLnN0YXRlKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gT3BlbiBQcmVmZWN0dXJlIHBhbmVsIGF1dG9tYXRpY2FsbHkgd2hlbiB1c2VyIGNsaWNrcyBhIG1hcCBodWIgb24gbmFycm93IHNjcmVlbnNcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2UnLCAoKSA9PiB7XG4gICAgICAvLyBIYW5kbGVkIHNtb290aGx5IGluc2lkZSByZW5kZXJcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93UHJlZmVjdHVyZURyYXdlcigpOiB2b2lkIHtcbiAgICB0aGlzLmVsUHJlZkRyYXdlci5jbGFzc0xpc3QucmVtb3ZlKCdkcmF3ZXItY29sbGFwc2VkJyk7XG4gICAgaWYgKHdpbmRvdy5pbm5lcldpZHRoIDw9IDkwMCkge1xuICAgICAgdGhpcy5lbENhYkRyYXdlci5jbGFzc0xpc3QuYWRkKCdkcmF3ZXItY29sbGFwc2VkJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBkaXYuY2xhc3NOYW1lID0gJ3RvYXN0JztcbiAgICBkaXYudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMuZWxUb2FzdFN0YWNrLmFwcGVuZENoaWxkKGRpdik7XG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBkaXYuc3R5bGUub3BhY2l0eSA9ICcwJztcbiAgICAgIGRpdi5zdHlsZS50cmFuc2l0aW9uID0gJ29wYWNpdHkgMC4yNXMnO1xuICAgICAgc2V0VGltZW91dCgoKSA9PiBkaXYucmVtb3ZlKCksIDI2MCk7XG4gICAgfSwgMjgwMCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICAvLyBUaXRsZSBvdmVybGF5IHZpc2liaWxpdHkgJiBjbGVhbiB0aXRsZSBiYWNrZHJvcFxuICAgIGNvbnN0IGlzVGl0bGUgPSBzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgdGhpcy5lbFRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLXJvb3QnKT8uY2xhc3NMaXN0LnRvZ2dsZSgndWktaGlkZGVuLW9uLXRpdGxlJywgaXNUaXRsZSk7XG4gICAgaWYgKGlzVGl0bGUgfHwgc3RhdGUucGVuZGluZ0V2ZW50SWQgfHwgc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLmVsVG9hc3RTdGFjay5pbm5lckhUTUwgPSAnJztcbiAgICB9XG5cbiAgICAvLyBNdXRlIGJ1dHRvbiBzeW5jXG4gICAgdGhpcy5lbEJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdNdXRlZCcgOiAnU0ZYIE9uJztcblxuICAgIC8vIFRvcCBIVUQgdmFsdWVzXG4gICAgY29uc3QgbWVpamlZZWFyID0gc3RhdGUueWVhciAtIFNUQVJUX1lFQVIgKyAxO1xuICAgIHRoaXMuZWxZZWFyLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnllYXIpO1xuICAgIHRoaXMuZWxFcmEudGV4dENvbnRlbnQgPSBgTWVpamkgWWVhciAke21laWppWWVhcn1gO1xuICAgIHRoaXMuZWxUcmVhc3VyeS50ZXh0Q29udGVudCA9IGBcdTAwQTUke3N0YXRlLnRyZWFzdXJ5fWA7XG5cbiAgICBjb25zdCBuZXQgPSBzdGF0ZS5sYXN0RGVsdGEubmV0SW5jb21lO1xuICAgIHRoaXMuZWxJbmNvbWUudGV4dENvbnRlbnQgPSBuZXQgPj0gMCA/IGArJHtuZXR9YCA6IGAke25ldH1gO1xuICAgIHRoaXMuZWxJbmNvbWUuY2xhc3NOYW1lID0gYHN0YXQtZGVsdGEgJHtuZXQgPj0gMCA/ICdkZWx0YS1wb3MnIDogJ2RlbHRhLW5lZyd9YDtcblxuICAgIHRoaXMuZWxEZWJ0LnRleHRDb250ZW50ID0gYCR7c3RhdGUuZGVidFJhdGlvfSVgO1xuICAgIHRoaXMuZWxQaWxsRGVidC5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuJywgc3RhdGUuZGVidFJhdGlvID49IDU1ICYmIHN0YXRlLmRlYnRSYXRpbyA8IDc1KTtcbiAgICB0aGlzLmVsUGlsbERlYnQuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgc3RhdGUuZGVidFJhdGlvID49IDc1KTtcblxuICAgIHRoaXMuZWxTb3ZlcmVpZ250eS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5zb3ZlcmVpZ250eSk7XG4gICAgdGhpcy5lbFN0YWJpbGl0eS50ZXh0Q29udGVudCA9IGAke3N0YXRlLnN0YWJpbGl0eX0lYDtcbiAgICB0aGlzLmVsUGlsbFN0YWJpbGl0eS5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuJywgc3RhdGUuc3RhYmlsaXR5IDw9IDQwICYmIHN0YXRlLnN0YWJpbGl0eSA+IDI1KTtcbiAgICB0aGlzLmVsUGlsbFN0YWJpbGl0eS5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBzdGF0ZS5zdGFiaWxpdHkgPD0gMjUpO1xuXG4gICAgdGhpcy5lbEVkdS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5lZHVjYXRpb24pO1xuICAgIHRoaXMuZWxJbmQudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuaW5kdXN0cnkpO1xuXG4gICAgdGhpcy5lbEJ0bk5leHQuZGlzYWJsZWQgPSBzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCBCb29sZWFuKHN0YXRlLnBlbmRpbmdFdmVudElkKTtcblxuICAgIC8vIEJvdHRvbSBtaXNzaW9uIHN0YXR1cyBjaGlwXG4gICAgaWYgKHN0YXRlLmFjdGl2ZU1pc3Npb24pIHtcbiAgICAgIGNvbnN0IG0gPSBNSVNTSU9OX01BUFtzdGF0ZS5hY3RpdmVNaXNzaW9uLmlkXTtcbiAgICAgIGNvbnN0IHlyc0xlZnQgPSBzdGF0ZS5hY3RpdmVNaXNzaW9uLnR1cm5zUmVtYWluaW5nICogWUVBUlNfUEVSX1RVUk47XG4gICAgICB0aGlzLmVsTWlzc2lvblN0YXR1cy50ZXh0Q29udGVudCA9IGBNaXNzaW9uIEFicm9hZDogJHttLm5hbWV9ICgke3lyc0xlZnR9IHlycyBsZWZ0KWA7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS5jb21wbGV0ZWRNaXNzaW9ucy5pbmNsdWRlcygnY29uc3RpdHV0aW9uJykpIHtcbiAgICAgIHRoaXMuZWxNaXNzaW9uU3RhdHVzLnRleHRDb250ZW50ID0gJ01laWppIENvbnN0aXR1dGlvbiBFbmFjdGVkIFx1MjAyMiBBaW0gZm9yIDg1KyBTb3ZlcmVpZ250eSc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxNaXNzaW9uU3RhdHVzLnRleHRDb250ZW50ID0gYEFjdGl2ZSBSYWlsczogJHt0aGlzLnNpbS5nZXRBY3RpdmVSYWlsQ291bnQoKX0vJHtSQUlMX0xJTktTLmxlbmd0aH0gXHUyMDIyIFNhbXVyYWkgSW50ZWdyYXRlZDogJHtzdGF0ZS5zYW11cmFpSW50ZWdyYXRlZH0lYDtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlclByZWZlY3R1cmVQYW5lbChzdGF0ZSk7XG4gICAgdGhpcy5yZW5kZXJDYWJpbmV0UGFuZWwoc3RhdGUpO1xuICAgIHRoaXMucmVuZGVyRXZlbnRNb2RhbChzdGF0ZSk7XG4gICAgdGhpcy5yZW5kZXJFbmRNb2RhbChzdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclByZWZlY3R1cmVQYW5lbChzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgY2ZnID0gUFJFRkVDVFVSRV9NQVBbc3RhdGUuc2VsZWN0ZWRQcmVmZWN0dXJlXTtcbiAgICBjb25zdCBwcyA9IHN0YXRlLnByZWZlY3R1cmVzW3N0YXRlLnNlbGVjdGVkUHJlZmVjdHVyZV07XG4gICAgdGhpcy5lbFByZWZOYW1lLnRleHRDb250ZW50ID0gYCR7Y2ZnLm5hbWV9ICgke2NmZy5yZWdpb259KWA7XG4gICAgdGhpcy5lbFByZWZUcmFpdC50ZXh0Q29udGVudCA9IGNmZy50cmFpdFRpdGxlO1xuXG4gICAgdGhpcy5lbFByZWZCb2R5LmlubmVySFRNTCA9ICcnO1xuXG4gICAgY29uc3QgdHJhaXRCb3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0cmFpdEJveC5jbGFzc05hbWUgPSAnY2FyZC1kZXNjJztcbiAgICB0cmFpdEJveC5zdHlsZS5wYWRkaW5nID0gJzJweCAycHggNHB4JztcbiAgICB0cmFpdEJveC50ZXh0Q29udGVudCA9IGNmZy50cmFpdERlc2M7XG4gICAgdGhpcy5lbFByZWZCb2R5LmFwcGVuZENoaWxkKHRyYWl0Qm94KTtcblxuICAgIGNvbnN0IGJ1aWxkVHlwZXM6IEJ1aWxkVHlwZVtdID0gWydyYWlsJywgJ3NjaG9vbCcsICdpbmR1c3RyeSddO1xuICAgIGZvciAoY29uc3QgdHlwZSBvZiBidWlsZFR5cGVzKSB7XG4gICAgICBjb25zdCBsdiA9IHBzW3R5cGVdO1xuICAgICAgY29uc3QgbWV0YSA9IEJVSUxEX01FVEFbdHlwZV07XG4gICAgICBjb25zdCBjb3N0ID0gdGhpcy5zaW0uZ2V0VXBncmFkZUNvc3QoY2ZnLmlkLCB0eXBlKTtcbiAgICAgIGNvbnN0IGlzU2hpcHlhcmQgPSB0eXBlID09PSAnaW5kdXN0cnknICYmIGNmZy5pbmR1c3RyeUtpbmQgPT09ICdzaGlweWFyZCc7XG4gICAgICBjb25zdCBpY29uUGF0aCA9IGlzU2hpcHlhcmQgPyAnYXNzZXRzL3Nwcml0ZXMvaWNvbl9zaGlweWFyZC5wbmcnIDogbWV0YS5pY29uO1xuICAgICAgY29uc3QgdGl0bGUgPSBpc1NoaXB5YXJkID8gJ05hdmFsIFNoaXB5YXJkJyA6IG1ldGEubmFtZTtcblxuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSAnY2FyZCc7XG5cbiAgICAgIGNvbnN0IHRvcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgdG9wLmNsYXNzTmFtZSA9ICdjYXJkLXRvcCc7XG4gICAgICB0b3AuaW5uZXJIVE1MID0gYFxuICAgICAgICA8aW1nIGNsYXNzPVwiY2FyZC1pY29uXCIgc3JjPVwiJHtpY29uUGF0aH1cIiBhbHQ9XCIke3RpdGxlfVwiIC8+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXRpdGxlLXJvd1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7dGl0bGV9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGV2ZWwtdGFnXCI+THYgJHtsdn0vMzwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuXG4gICAgICBjb25zdCBkZXNjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkZXNjLmNsYXNzTmFtZSA9ICdjYXJkLWRlc2MnO1xuICAgICAgZGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgIGx2IDwgMyA/IGBOZXh0OiAke21ldGEubGV2ZWxzW2x2XX0gXHUyMDE0ICR7bWV0YS5kZXNjfWAgOiAnRnVsbHkgbW9kZXJuaXplZCBpbiB0aGlzIHByZWZlY3R1cmUuJztcblxuICAgICAgY29uc3QgZm9vdGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBmb290ZXIuY2xhc3NOYW1lID0gJ2NhcmQtZm9vdGVyJztcblxuICAgICAgY29uc3QgY29zdEVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgY29zdEVsLmNsYXNzTmFtZSA9ICdjb3N0LXRhZyc7XG4gICAgICBjb3N0RWwudGV4dENvbnRlbnQgPSBsdiA8IDMgPyBgXHUwMEE1JHtjb3N0fWAgOiAnTUFYRUQnO1xuXG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBsdiA8IDMgPyAnYnRuIGJ0bi1pbmsnIDogJ2J0biBidG4tcGFyY2htZW50JztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9IGx2IDwgMyA/IChsdiA9PT0gMCA/ICdCdWlsZCcgOiAnVXBncmFkZScpIDogJ0NvbXBsZXRlJztcbiAgICAgIGJ0bi5kaXNhYmxlZCA9XG4gICAgICAgIGx2ID49IDMgfHxcbiAgICAgICAgc3RhdGUudHJlYXN1cnkgPCBjb3N0IHx8XG4gICAgICAgIHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8XG4gICAgICAgIEJvb2xlYW4oc3RhdGUucGVuZGluZ0V2ZW50SWQpO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLnVwZ3JhZGVQcmVmZWN0dXJlKGNmZy5pZCwgdHlwZSk7XG4gICAgICB9KTtcblxuICAgICAgZm9vdGVyLmFwcGVuZChjb3N0RWwsIGJ0bik7XG4gICAgICBjYXJkLmFwcGVuZCh0b3AsIGRlc2MsIGZvb3Rlcik7XG4gICAgICB0aGlzLmVsUHJlZkJvZHkuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDYWJpbmV0UGFuZWwoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuZWxDYWJCb2R5LmlubmVySFRNTCA9ICcnO1xuXG4gICAgaWYgKHRoaXMuYWN0aXZlVGFiID09PSAnZmlzY2FsJykge1xuICAgICAgY29uc3QgZCA9IHN0YXRlLmxhc3REZWx0YTtcblxuICAgICAgLy8gVGF4IGNhcmRcbiAgICAgIGNvbnN0IHRheENhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIHRheENhcmQuY2xhc3NOYW1lID0gJ2NhcmQnO1xuICAgICAgdGF4Q2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXRpdGxlLXJvd1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2FyZC10aXRsZVwiPkxhbmQtVGF4IFJlZm9ybSBSYXRlPC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGV2ZWwtdGFnXCI+K1x1MDBBNSR7ZC50YXhJbmNvbWV9L3R1cm48L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1kZXNjXCI+JHtUQVhfQ09ORklHW3N0YXRlLnRheExldmVsXS5oaW50fTwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY29uc3QgdGF4Um93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICB0YXhSb3cuY2xhc3NOYW1lID0gJ3RheC1ncm91cCc7XG4gICAgICAoWydsb3cnLCAnYmFsYW5jZWQnLCAnaGVhdnknXSBhcyBUYXhMZXZlbFtdKS5mb3JFYWNoKChsdmwpID0+IHtcbiAgICAgICAgY29uc3QgYiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBiLmNsYXNzTmFtZSA9IGB0YXgtYnRuICR7c3RhdGUudGF4TGV2ZWwgPT09IGx2bCA/ICdhY3RpdmUnIDogJyd9YDtcbiAgICAgICAgYi50ZXh0Q29udGVudCA9IFRBWF9DT05GSUdbbHZsXS5sYWJlbDtcbiAgICAgICAgYi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNldFRheExldmVsKGx2bCkpO1xuICAgICAgICB0YXhSb3cuYXBwZW5kQ2hpbGQoYik7XG4gICAgICB9KTtcbiAgICAgIHRheENhcmQuYXBwZW5kQ2hpbGQodGF4Um93KTtcbiAgICAgIHRoaXMuZWxDYWJCb2R5LmFwcGVuZENoaWxkKHRheENhcmQpO1xuXG4gICAgICAvLyBGb3JlaWduIERlYnQgY2FyZFxuICAgICAgY29uc3QgZGVidENhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGRlYnRDYXJkLmNsYXNzTmFtZSA9ICdjYXJkJztcbiAgICAgIGNvbnN0IGZpbGxDb2xvciA9XG4gICAgICAgIHN0YXRlLmRlYnRSYXRpbyA+PSA3NVxuICAgICAgICAgID8gJyNDODNFMzcnXG4gICAgICAgICAgOiBzdGF0ZS5kZWJ0UmF0aW8gPj0gNTBcbiAgICAgICAgICA/ICcjRDRBODQzJ1xuICAgICAgICAgIDogJyM0QTdDNTknO1xuICAgICAgZGVidENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10aXRsZS1yb3dcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNhcmQtdGl0bGVcIj5Gb3JlaWduIExvYW5zICZhbXA7IFRhcmlmZiBSaXNrPC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGV2ZWwtdGFnXCI+XHUwMEE1JHtzdGF0ZS5kZWJ0fSAvIFx1MDBBNSR7c3RhdGUuZGVidENhcGFjaXR5fTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1iYXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHtNYXRoLm1pbigxMDAsIHN0YXRlLmRlYnRSYXRpbyl9JTsgYmFja2dyb3VuZDoke2ZpbGxDb2xvcn07XCI+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRocmVzaG9sZFwiIHRpdGxlPVwiNzUlIERhbmdlciBUaHJlc2hvbGRcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWRlc2NcIj5cbiAgICAgICAgICBJbnRlcmVzdDogPHN0cm9uZz4tXHUwMEE1JHtkLmRlYnRJbnRlcmVzdH0vdHVybjwvc3Ryb25nPi4gRXhjZWVkaW5nIDEwMCUgdHJpZ2dlcnMgZm9yZWlnbiBjdXN0b21zIHNlaXp1cmUhXG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY29uc3QgbG9hbkFjdGlvbnMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGxvYW5BY3Rpb25zLmNsYXNzTmFtZSA9ICdjYXJkLWZvb3Rlcic7XG5cbiAgICAgIGNvbnN0IGJ0bkJvcnJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuQm9ycm93LmNsYXNzTmFtZSA9ICdidG4gYnRuLXBhcmNobWVudCc7XG4gICAgICBidG5Cb3Jyb3cudGV4dENvbnRlbnQgPSAnQm9ycm93ICtcdTAwQTU0MDAnO1xuICAgICAgYnRuQm9ycm93LmRpc2FibGVkID0gc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgQm9vbGVhbihzdGF0ZS5wZW5kaW5nRXZlbnRJZCk7XG4gICAgICBidG5Cb3Jyb3cuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5ib3Jyb3dGb3JlaWduTG9hbigpKTtcblxuICAgICAgY29uc3QgYnRuUmVwYXkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0blJlcGF5LmNsYXNzTmFtZSA9ICdidG4gYnRuLWluayc7XG4gICAgICBidG5SZXBheS50ZXh0Q29udGVudCA9ICdSZXBheSBcdTAwQTUyNTAnO1xuICAgICAgYnRuUmVwYXkuZGlzYWJsZWQgPVxuICAgICAgICBzdGF0ZS5kZWJ0IDw9IDAgfHxcbiAgICAgICAgc3RhdGUudHJlYXN1cnkgPD0gMCB8fFxuICAgICAgICBzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fFxuICAgICAgICBCb29sZWFuKHN0YXRlLnBlbmRpbmdFdmVudElkKTtcbiAgICAgIGJ0blJlcGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0ucmVwYXlGb3JlaWduTG9hbigpKTtcblxuICAgICAgbG9hbkFjdGlvbnMuYXBwZW5kKGJ0bkJvcnJvdywgYnRuUmVwYXkpO1xuICAgICAgZGVidENhcmQuYXBwZW5kQ2hpbGQobG9hbkFjdGlvbnMpO1xuICAgICAgdGhpcy5lbENhYkJvZHkuYXBwZW5kQ2hpbGQoZGVidENhcmQpO1xuXG4gICAgICAvLyBCdWRnZXQgc3VtbWFyeSBjYXJkXG4gICAgICBjb25zdCBidWRnZXRDYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBidWRnZXRDYXJkLmNsYXNzTmFtZSA9ICdjYXJkJztcbiAgICAgIGJ1ZGdldENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10aXRsZVwiPlByb2plY3RlZCBUdXJuIExlZGdlcjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1kZXNjXCI+XG4gICAgICAgICAgTGFuZCBUYXg6IDxzdHJvbmc+K1x1MDBBNSR7ZC50YXhJbmNvbWV9PC9zdHJvbmc+IFx1MjAyMiBFeHBvcnRzOiA8c3Ryb25nPitcdTAwQTUke2QuZXhwb3J0SW5jb21lfTwvc3Ryb25nPjxici8+XG4gICAgICAgICAgU2FtdXJhaSBQcm9ncmFtczogPHN0cm9uZz4tXHUwMEE1JHtkLnBvbGljeVVwa2VlcH08L3N0cm9uZz4gXHUyMDIyIEludGVyZXN0OiA8c3Ryb25nPi1cdTAwQTUke2QuZGVidEludGVyZXN0fTwvc3Ryb25nPjxici8+XG4gICAgICAgICAgTmV0IEJhbGFuY2U6IDxzdHJvbmc+JHtkLm5ldEluY29tZSA+PSAwID8gJysnIDogJyd9XHUwMEE1JHtkLm5ldEluY29tZX08L3N0cm9uZz4gXHUyMDIyIFN0YWJpbGl0eTogPHN0cm9uZz4ke2Quc3RhYmlsaXR5Q2hhbmdlID49IDAgPyAnKycgOiAnJ30ke2Quc3RhYmlsaXR5Q2hhbmdlfSU8L3N0cm9uZz5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5lbENhYkJvZHkuYXBwZW5kQ2hpbGQoYnVkZ2V0Q2FyZCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZVRhYiA9PT0gJ3NhbXVyYWknKSB7XG4gICAgICBjb25zdCBwcm9nQ2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgcHJvZ0NhcmQuY2xhc3NOYW1lID0gJ2NhcmQnO1xuICAgICAgcHJvZ0NhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10aXRsZS1yb3dcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNhcmQtdGl0bGVcIj5TYW11cmFpIENpdmlsIEludGVncmF0aW9uPC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGV2ZWwtdGFnXCI+JHtzdGF0ZS5zYW11cmFpSW50ZWdyYXRlZH0lPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWJhclwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3N0YXRlLnNhbXVyYWlJbnRlZ3JhdGVkfSU7IGJhY2tncm91bmQ6IzRBN0M1OTtcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWRlc2NcIj5cbiAgICAgICAgICBUcmFuc2l0aW9uaW5nIGZldWRhbCByZXRhaW5lcnMgaW50byBzYWxhcmllZCBjaXZpbCBzZXJ2YW50cyByZWR1Y2VzIHVucmVzdCBhbmQgcmFpc2VzIHRheCBlZmZpY2llbmN5LlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICB0aGlzLmVsQ2FiQm9keS5hcHBlbmRDaGlsZChwcm9nQ2FyZCk7XG5cbiAgICAgIChPYmplY3Qua2V5cyhTQU1VUkFJX1BPTElDSUVTKSBhcyBTYW11cmFpUG9saWN5SWRbXSkuZm9yRWFjaCgocGlkKSA9PiB7XG4gICAgICAgIGNvbnN0IHBvbCA9IFNBTVVSQUlfUE9MSUNJRVNbcGlkXTtcbiAgICAgICAgY29uc3QgYWN0aXZlID0gc3RhdGUuc2FtdXJhaVBvbGljaWVzW3BpZF07XG4gICAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgY2FyZC5jbGFzc05hbWUgPSAnY2FyZCc7XG4gICAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXRpdGxlLXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjYXJkLXRpdGxlXCI+JHtwb2wubmFtZX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvc3QtdGFnXCI+LVx1MDBBNSR7cG9sLnVwa2VlcH0vdHVybjwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1kZXNjXCI+JHtwb2wuZGVzY30gKCske3BvbC5zdGFiaWxpdHlCb251c30gU3RhYmlsaXR5LCArJHtwb2wuaW50ZWdyYXRpb25SYXRlfSUgSW50ZWdyYXRpb24pPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICAgIGNvbnN0IGZvb3RlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICBmb290ZXIuY2xhc3NOYW1lID0gJ3BvbGljeS10b2dnbGUnO1xuICAgICAgICBjb25zdCBzdGF0dXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIHN0YXR1cy5jbGFzc05hbWUgPSAnbGV2ZWwtdGFnJztcbiAgICAgICAgc3RhdHVzLnRleHRDb250ZW50ID0gYWN0aXZlID8gJ0ZVTkRFRCcgOiAnSU5BQ1RJVkUnO1xuXG4gICAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBidG4uY2xhc3NOYW1lID0gYWN0aXZlID8gJ2J0biBidG4tcHJpbWFyeScgOiAnYnRuIGJ0bi1pbmsnO1xuICAgICAgICBidG4udGV4dENvbnRlbnQgPSBhY3RpdmUgPyAnU3VzcGVuZCcgOiAnRnVuZCBQcm9ncmFtJztcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0udG9nZ2xlU2FtdXJhaVBvbGljeShwaWQpKTtcblxuICAgICAgICBmb290ZXIuYXBwZW5kKHN0YXR1cywgYnRuKTtcbiAgICAgICAgY2FyZC5hcHBlbmRDaGlsZChmb290ZXIpO1xuICAgICAgICB0aGlzLmVsQ2FiQm9keS5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBPdmVyc2VhcyBTdHVkeSBNaXNzaW9ucyAmIENvbnN0aXR1dGlvbmFsIFJlZm9ybVxuICAgICAgZm9yIChjb25zdCBtIG9mIE1JU1NJT05TKSB7XG4gICAgICAgIGNvbnN0IGNvbXBsZXRlZCA9IHN0YXRlLmNvbXBsZXRlZE1pc3Npb25zLmluY2x1ZGVzKG0uaWQpO1xuICAgICAgICBjb25zdCBhY3RpdmUgPSBzdGF0ZS5hY3RpdmVNaXNzaW9uPy5pZCA9PT0gbS5pZDtcbiAgICAgICAgY29uc3QgY2hlY2sgPSB0aGlzLnNpbS5jYW5TdGFydE1pc3Npb24obS5pZCk7XG5cbiAgICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICBjYXJkLmNsYXNzTmFtZSA9ICdjYXJkJztcbiAgICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtdGl0bGUtcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNhcmQtdGl0bGVcIj4ke20ubmFtZX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxldmVsLXRhZ1wiPiR7Y29tcGxldGVkID8gJ0VOQUNURUQnIDogYWN0aXZlID8gYCR7c3RhdGUuYWN0aXZlTWlzc2lvbiEudHVybnNSZW1haW5pbmcgKiBZRUFSU19QRVJfVFVSTn0geXJzYCA6IGBcdTAwQTUke20uY29zdH1gfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1kZXNjXCI+PHN0cm9uZz4ke20uc3VidGl0bGV9PC9zdHJvbmc+IFx1MjAxNCAke20uZGVzY3JpcHRpb259PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtZGVzY1wiIHN0eWxlPVwiY29sb3I6IzM1NUM0MTsgZm9udC13ZWlnaHQ6NzAwO1wiPiR7bS5lZmZlY3RUZXh0fTwvZGl2PlxuICAgICAgICBgO1xuXG4gICAgICAgIGNvbnN0IGZvb3RlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICBmb290ZXIuY2xhc3NOYW1lID0gJ2NhcmQtZm9vdGVyJztcbiAgICAgICAgY29uc3QgcmVxVGV4dCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgcmVxVGV4dC5jbGFzc05hbWUgPSAnY2FyZC1kZXNjJztcbiAgICAgICAgcmVxVGV4dC50ZXh0Q29udGVudCA9IGNvbXBsZXRlZFxuICAgICAgICAgID8gJ1Blcm1hbmVudCByZWZvcm0gYWN0aXZlJ1xuICAgICAgICAgIDogYWN0aXZlXG4gICAgICAgICAgPyAnRGVsZWdhdGlvbiBjdXJyZW50bHkgYWJyb2FkJ1xuICAgICAgICAgIDogY2hlY2sub2tcbiAgICAgICAgICA/IGBEdXJhdGlvbjogJHttLnR1cm5zICogWUVBUlNfUEVSX1RVUk59IHlyc2BcbiAgICAgICAgICA6IGNoZWNrLnJlYXNvbiB8fCAnJztcblxuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9XG4gICAgICAgICAgbS5pZCA9PT0gJ2NvbnN0aXR1dGlvbicgPyAnYnRuIGJ0bi1nb2xkJyA6ICdidG4gYnRuLWluayc7XG4gICAgICAgIGJ0bi50ZXh0Q29udGVudCA9IGNvbXBsZXRlZFxuICAgICAgICAgID8gJ0RvbmUnXG4gICAgICAgICAgOiBhY3RpdmVcbiAgICAgICAgICA/ICdJbiBQcm9ncmVzcydcbiAgICAgICAgICA6IG0uaWQgPT09ICdjb25zdGl0dXRpb24nXG4gICAgICAgICAgPyAnUHJvbXVsZ2F0ZSdcbiAgICAgICAgICA6ICdEaXNwYXRjaCc7XG4gICAgICAgIGJ0bi5kaXNhYmxlZCA9IGNvbXBsZXRlZCB8fCBhY3RpdmUgfHwgIWNoZWNrLm9rIHx8IEJvb2xlYW4oc3RhdGUucGVuZGluZ0V2ZW50SWQpO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zdGFydE1pc3Npb24obS5pZCkpO1xuXG4gICAgICAgIGZvb3Rlci5hcHBlbmQocmVxVGV4dCwgYnRuKTtcbiAgICAgICAgY2FyZC5hcHBlbmRDaGlsZChmb290ZXIpO1xuICAgICAgICB0aGlzLmVsQ2FiQm9keS5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckV2ZW50TW9kYWwoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGV2ID0gdGhpcy5zaW0uZ2V0UGVuZGluZ0V2ZW50KCk7XG4gICAgaWYgKCFldiB8fCBzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5lbEV2ZW50TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbEV2ZW50TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5lbEV2ZW50QmFkZ2UudGV4dENvbnRlbnQgPSBgQ0FCSU5FVCBESVNQQVRDSCBcdTIwMjIgJHtzdGF0ZS55ZWFyfWA7XG4gICAgdGhpcy5lbEV2ZW50VGl0bGUudGV4dENvbnRlbnQgPSBldi50aXRsZTtcbiAgICB0aGlzLmVsRXZlbnREZXNjLnRleHRDb250ZW50ID0gZXYuZGVzY3JpcHRpb247XG5cbiAgICB0aGlzLmVsRXZlbnRDaG9pY2VzLmlubmVySFRNTCA9ICcnO1xuICAgIGV2LmNob2ljZXMuZm9yRWFjaCgoY2hvaWNlLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdidG4gY2hvaWNlLWJ0bic7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3Bhbj4ke2Nob2ljZS5sYWJlbH08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLWVmZmVjdFwiPiR7Y2hvaWNlLmVmZmVjdEhpbnR9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnJlc29sdmVFdmVudENob2ljZShpZHgpKTtcbiAgICAgIHRoaXMuZWxFdmVudENob2ljZXMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMuZWxFbmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5lbEVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxFbmRCYWRnZS50ZXh0Q29udGVudCA9IHN0YXRlLnZpY3RvcnlcbiAgICAgID8gJ1NPVkVSRUlHTlRZIFNFQ1VSRUQnXG4gICAgICA6ICdDQUJJTkVUIERJU1NPTFZFRCc7XG4gICAgdGhpcy5lbEVuZEJhZGdlLnN0eWxlLmJhY2tncm91bmQgPSBzdGF0ZS52aWN0b3J5ID8gJyM0QTdDNTknIDogJyNDODNFMzcnO1xuICAgIHRoaXMuZWxFbmRUaXRsZS50ZXh0Q29udGVudCA9IHN0YXRlLnZpY3RvcnlcbiAgICAgID8gJ1RoZSBNZWlqaSBCbHVlcHJpbnQgU3VjY2VlZGVkJ1xuICAgICAgOiAnTW9kZXJuaXphdGlvbiBIYWx0ZWQnO1xuICAgIHRoaXMuZWxFbmREZXNjLnRleHRDb250ZW50ID0gc3RhdGUuZW5kUmVhc29uO1xuXG4gICAgY29uc3QgYWN0aXZlUmFpbHMgPSB0aGlzLnNpbS5nZXRBY3RpdmVSYWlsQ291bnQoKTtcbiAgICBjb25zdCBjb25zdFN0YXR1cyA9IHN0YXRlLmNvbXBsZXRlZE1pc3Npb25zLmluY2x1ZGVzKCdjb25zdGl0dXRpb24nKVxuICAgICAgPyAnRW5hY3RlZCdcbiAgICAgIDogJ05vdCBFbmFjdGVkJztcblxuICAgIHRoaXMuZWxFbmRTdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1ib3hcIj48ZGl2IGNsYXNzPVwia1wiPkZpbmFsIFllYXI8L2Rpdj48ZGl2IGNsYXNzPVwidlwiPiR7c3RhdGUueWVhcn08L2Rpdj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWJveFwiPjxkaXYgY2xhc3M9XCJrXCI+U292ZXJlaWdudHkgSW5kZXg8L2Rpdj48ZGl2IGNsYXNzPVwidlwiPiR7c3RhdGUuc292ZXJlaWdudHl9LzEwMDwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktYm94XCI+PGRpdiBjbGFzcz1cImtcIj5SYWlsIE5ldHdvcms8L2Rpdj48ZGl2IGNsYXNzPVwidlwiPiR7YWN0aXZlUmFpbHN9LyR7UkFJTF9MSU5LUy5sZW5ndGh9IExpbmVzPC9kaXY+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1ib3hcIj48ZGl2IGNsYXNzPVwia1wiPkVkdWNhdGlvbiAvIEluZHVzdHJ5PC9kaXY+PGRpdiBjbGFzcz1cInZcIj4ke3N0YXRlLmVkdWNhdGlvbn0gLyAke3N0YXRlLmluZHVzdHJ5fTwvZGl2PjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktYm94XCI+PGRpdiBjbGFzcz1cImtcIj5QZWFrIEZvcmVpZ24gRGVidDwvZGl2PjxkaXYgY2xhc3M9XCJ2XCI+JHtzdGF0ZS5wZWFrRGVidFJhdGlvfSU8L2Rpdj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWJveFwiPjxkaXYgY2xhc3M9XCJrXCI+Q29uc3RpdHV0aW9uPC9kaXY+PGRpdiBjbGFzcz1cInZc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
