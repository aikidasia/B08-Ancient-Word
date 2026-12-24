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

  // ../tmp/pf-build-phaser-shim-4ittsU/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-4ittsU/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/SoundController.ts
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "edicts_realm_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_realm.mp3",
        click: "assets/audio/sfx_click.wav",
        chisel: "assets/audio/sfx_chisel.wav",
        tribute: "assets/audio/sfx_tribute.wav",
        build: "assets/audio/sfx_build.wav",
        academy: "assets/audio/sfx_academy.wav",
        monsoon_good: "assets/audio/sfx_monsoon_good.wav",
        monsoon_harsh: "assets/audio/sfx_monsoon_harsh.wav",
        victory: "assets/audio/sfx_victory.wav",
        defeat: "assets/audio/sfx_defeat.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(key, opts) {
      this.audio.unlock();
      this.audio.playSfx(key, {
        volume: opts?.volume ?? 0.65,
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
    dispose() {
      this.audio.dispose();
    }
  };

  // src/data/realmData.ts
  var SEASONS = ["Spring", "Monsoon", "Harvest", "Winter"];
  var ERA_INFO = {
    1: {
      title: "Era I \xB7 Post-Kalinga Pivot",
      subtitle: "Healing the Realm after Conquest",
      unlockText: "Carve 3 Pillar Edicts & reach 62% Avg Stability for Era II"
    },
    2: {
      title: "Era II \xB7 Dhamma & Welfare",
      subtitle: "Shaded Roads & Tolerance Decrees",
      unlockText: "Reach 68% Avg Stability & 4 Edicts to unlock Gupta Academies"
    },
    3: {
      title: "Era III \xB7 Gupta Renaissance",
      subtitle: "Astronomy & Zero-Math Golden Age",
      unlockText: "Build 3 Gupta Academies & hold all 5 provinces at 75%+ Stability"
    }
  };
  var VICTORY_MIN_STABILITY = 75;
  var VICTORY_ACADEMIES_REQUIRED = 3;
  var MONSOON_GAMBLE_COST = 35;
  var PROVINCES = [
    {
      id: "magadha",
      name: "Magadha (Pataliputra)",
      shortName: "Magadha",
      region: "Imperial Heartland",
      lore: "Emperor Ashoka\u2019s river-girt capital on the Ganges, anchor of the Grand Trunk Road and Mauryan treasury.",
      nx: 0.65,
      ny: 0.36,
      baseTribute: 24,
      initialStability: 72,
      baseDecay: 3,
      initialLevels: { roads: 1, clinics: 0, edicts: 0, academy: 0 }
    },
    {
      id: "kalinga",
      name: "Kalinga",
      shortName: "Kalinga",
      region: "Eastern Coast",
      lore: "Deeply scarred by the recent Kalinga campaign. Urgent clinics and sandstone Pillar Edicts are needed to restore trust.",
      nx: 0.67,
      ny: 0.66,
      baseTribute: 16,
      initialStability: 26,
      baseDecay: 6,
      initialLevels: { roads: 0, clinics: 0, edicts: 0, academy: 0 }
    },
    {
      id: "taxila",
      name: "Taxila",
      shortName: "Taxila",
      region: "Northwestern Frontier",
      lore: "Famed gateway of learning and caravan trade at the western terminus of the Grand Trunk Road.",
      nx: 0.28,
      ny: 0.25,
      baseTribute: 20,
      initialStability: 58,
      baseDecay: 4,
      initialLevels: { roads: 1, clinics: 0, edicts: 0, academy: 0 }
    },
    {
      id: "ujjain",
      name: "Ujjain",
      shortName: "Ujjain",
      region: "Western Crossroads",
      lore: "Prosperous trade crossroads of Malwa and future meridian of Gupta astronomy and zero-math scholarship.",
      nx: 0.37,
      ny: 0.55,
      baseTribute: 20,
      initialStability: 60,
      baseDecay: 4,
      initialLevels: { roads: 0, clinics: 0, edicts: 0, academy: 0 }
    },
    {
      id: "suvarnagiri",
      name: "Suvarnagiri",
      shortName: "Suvarnagiri",
      region: "Southern Deccan",
      lore: "Distant gold-bearing southern viceroyalty. Relies on multilingual Pillar Edicts and steady highways to stay united.",
      nx: 0.45,
      ny: 0.8,
      baseTribute: 18,
      initialStability: 46,
      baseDecay: 5,
      initialLevels: { roads: 0, clinics: 0, edicts: 0, academy: 0 }
    }
  ];
  var PROVINCE_BY_ID = PROVINCES.reduce(
    (acc, p) => {
      acc[p.id] = p;
      return acc;
    },
    {}
  );
  var ROAD_EDGES = [
    { from: "taxila", to: "magadha", cx: 0.47, cy: 0.28, isGrandTrunk: true },
    { from: "taxila", to: "ujjain", cx: 0.31, cy: 0.4, isGrandTrunk: true },
    { from: "ujjain", to: "magadha", cx: 0.51, cy: 0.46, isGrandTrunk: true },
    { from: "magadha", to: "kalinga", cx: 0.69, cy: 0.51, isGrandTrunk: true },
    { from: "ujjain", to: "suvarnagiri", cx: 0.39, cy: 0.69, isGrandTrunk: false },
    { from: "kalinga", to: "suvarnagiri", cx: 0.57, cy: 0.76, isGrandTrunk: false }
  ];
  var INVESTMENTS = {
    roads: {
      key: "roads",
      name: "Shaded Trade Roads & Wells",
      shortName: "Roads & Wells",
      maxLevel: 3,
      costs: [30, 45, 65],
      tributeBonus: [14, 24, 36],
      stabilityInstant: [4, 5, 6],
      effectSummary: "+Tribute/season \xB7 +Monsoon Odds",
      description: "Plant banyan shade trees, rest houses, and stepwells along the Grand Trunk Road to attract voluntary caravan trade.",
      actionVerb: "Build"
    },
    clinics: {
      key: "clinics",
      name: "Veterinary & Human Clinics",
      shortName: "Healing Clinics",
      maxLevel: 3,
      costs: [35, 50, 65],
      tributeBonus: [4, 8, 12],
      stabilityInstant: [16, 18, 20],
      effectSummary: "+Stability \xB7 Halts Unrest & Flood Loss",
      description: "Establish herbal hospitals for travelers and livestock, stabilizing provinces and shielding harvests from harsh monsoons.",
      actionVerb: "Build"
    },
    edicts: {
      key: "edicts",
      name: "Multilingual Pillar Edicts",
      shortName: "Pillar Edicts",
      maxLevel: 3,
      costs: [40, 55, 75],
      tributeBonus: [6, 12, 18],
      stabilityInstant: [14, 15, 16],
      effectSummary: "+14% Local \xB7 +6% All Other Provinces",
      description: "Carve sandstone Ashokan pillars in Brahmi, Kharosthi, Greek & Aramaic proclaiming religious tolerance (Dhamma) and peace.",
      actionVerb: "Carve"
    },
    academy: {
      key: "academy",
      name: "Gupta Astronomy & Zero-Math Academy",
      shortName: "Gupta Academy",
      maxLevel: 2,
      costs: [75, 105],
      tributeBonus: [32, 50],
      stabilityInstant: [10, 12],
      effectSummary: "+32\u201350 Tribute \xB7 Golden Age Goal",
      description: "Found a luminous observatory advancing the numeral Zero (0), decimal arithmetic, and planetary astronomy.",
      actionVerb: "Found"
    }
  };
  var INVESTMENT_ORDER = ["roads", "clinics", "edicts", "academy"];
  var HISTORICAL_DISPATCHES = [
    "Travelers rest beneath newly planted banyan groves along the Grand Trunk Road.",
    "Caravans from Taxila bring lapis and parchment to Pataliputra\u2019s river markets.",
    "Veterinary physicians tend draft oxen free of charge at provincial clinics.",
    "Merchants praise the carved sandstone Pillar Edicts honoring all faiths in peace.",
    "Pilgrims and artisans journey safely between Ujjain and Suvarnagiri.",
    "Gupta astronomers chart lunar eclipses and formalize the decimal numeral Zero (0)."
  ];

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onProvinceClick;
    onReadyCallback;
    mapImage;
    roadGraphics;
    rainGraphics;
    ambientParticlesGraphics;
    provinceVisuals = /* @__PURE__ */ new Map();
    emissarySprite;
    emissaryPos = { x: 0, y: 0 };
    emissaryTarget = { x: 0, y: 0 };
    caravans = [];
    raindrops = [];
    goldMotes = [];
    mapRect = { x: 0, y: 0, w: 1280, h: 720, scale: 1 };
    elapsed = 0;
    isPaused = false;
    resizeHandler;
    constructor() {
      super("MapScene");
    }
    configure(sim, onProvinceClick, onReady) {
      this.sim = sim;
      this.onProvinceClick = onProvinceClick;
      this.onReadyCallback = onReady;
    }
    preload() {
      this.load.image("subcontinent_map", "assets/backgrounds/subcontinent_map.png");
      this.load.image("province_capital", "assets/sprites/province_capital.png");
      this.load.image("pillar_edict", "assets/sprites/pillar_edict.png");
      this.load.image("clinic_pavilion", "assets/sprites/clinic_pavilion.png");
      this.load.image("gupta_academy", "assets/sprites/gupta_academy.png");
      this.load.image("emissary_rider", "assets/sprites/emissary_rider.png");
      this.load.image("trade_caravan", "assets/sprites/trade_caravan.png");
    }
    create() {
      this.elapsed = 0;
      this.isPaused = false;
      this.provinceVisuals.clear();
      this.caravans = [];
      this.raindrops = [];
      this.goldMotes = [];
      this.mapImage = this.add.image(0, 0, "subcontinent_map").setOrigin(0, 0).setDepth(0);
      this.roadGraphics = this.add.graphics().setDepth(2);
      for (let i = 0; i < ROAD_EDGES.length; i++) {
        const sprite = this.add.image(0, 0, "trade_caravan").setOrigin(0.5, 0.72).setDepth(6);
        this.caravans.push({
          sprite,
          edgeIndex: i,
          t: i * 0.23 % 1,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 0.055 + i % 3 * 0.012
        });
      }
      for (const cfg of PROVINCES) {
        const container = this.add.container(0, 0).setDepth(10);
        const auraRing = this.add.circle(0, 4, 42, 16757560, 0.14);
        auraRing.setStrokeStyle(2, 16765818, 0.5);
        const selectRing = this.add.circle(0, 4, 48, 2399393, 0.18);
        selectRing.setStrokeStyle(3.5, 16761933, 0.95);
        selectRing.setVisible(false);
        const capitalSprite = this.add.image(0, -4, "province_capital").setOrigin(0.5, 0.58);
        const pillarSprite = this.add.image(-36, -12, "pillar_edict").setOrigin(0.5, 0.78).setVisible(false);
        const clinicSprite = this.add.image(38, -2, "clinic_pavilion").setOrigin(0.5, 0.62).setVisible(false);
        const academySprite = this.add.image(0, -42, "gupta_academy").setOrigin(0.5, 0.62).setVisible(false);
        const namePlateBg = this.add.graphics();
        const nameText = this.add.text(0, 31, cfg.shortName, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "14px",
          fontStyle: "bold",
          color: "#fff6e2",
          stroke: "#261508",
          strokeThickness: 2
        }).setOrigin(0.5, 0.5);
        const stabBarBg = this.add.rectangle(-16, 44, 54, 6, 2364681, 0.9);
        const stabBarFill = this.add.rectangle(-42, 44, 34, 4, 2399393, 1).setOrigin(0, 0.5);
        const stabLabel = this.add.text(16, 44, "60%", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#ffdf96",
          stroke: "#201105",
          strokeThickness: 2
        }).setOrigin(0, 0.5);
        const hitZone = this.add.circle(0, 0, 52, 16777215, 1e-3).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          this.onProvinceClick(cfg.id);
        });
        hitZone.on("pointerover", () => {
          if (this.sim.selectedProvince !== cfg.id) {
            this.tweens.add({ targets: capitalSprite, scale: capitalSprite.scale * 1.07, duration: 110 });
          }
        });
        hitZone.on("pointerout", () => {
          this.updateProvinceScales();
        });
        container.add([
          auraRing,
          selectRing,
          academySprite,
          capitalSprite,
          pillarSprite,
          clinicSprite,
          namePlateBg,
          nameText,
          stabBarBg,
          stabBarFill,
          stabLabel,
          hitZone
        ]);
        this.provinceVisuals.set(cfg.id, {
          id: cfg.id,
          container,
          hitZone,
          selectRing,
          auraRing,
          capitalSprite,
          pillarSprite,
          clinicSprite,
          academySprite,
          namePlateBg,
          nameText,
          stabBarBg,
          stabBarFill,
          stabLabel
        });
      }
      this.emissarySprite = this.add.image(0, 0, "emissary_rider").setOrigin(0.5, 0.72).setDepth(18);
      this.rainGraphics = this.add.graphics().setDepth(25);
      this.ambientParticlesGraphics = this.add.graphics().setDepth(24);
      for (let i = 0; i < 65; i++) {
        this.raindrops.push({
          x: Math.random() * 1400,
          y: Math.random() * 900,
          len: 14 + Math.random() * 14,
          speed: 380 + Math.random() * 200
        });
      }
      for (let i = 0; i < 28; i++) {
        this.goldMotes.push({
          x: Math.random() * 1400,
          y: Math.random() * 900,
          vx: (Math.random() - 0.5) * 18,
          vy: -10 - Math.random() * 18,
          alpha: 0.25 + Math.random() * 0.45,
          r: 1.5 + Math.random() * 2.2
        });
      }
      this.layoutScene(this.scale.width, this.scale.height);
      const startPt = this.normToWorld(PROVINCE_BY_ID[this.sim.emissaryProvince].nx, PROVINCE_BY_ID[this.sim.emissaryProvince].ny);
      this.emissaryPos.x = startPt.x + 28;
      this.emissaryPos.y = startPt.y + 12;
      this.emissaryTarget.x = this.emissaryPos.x;
      this.emissaryTarget.y = this.emissaryPos.y;
      this.emissarySprite.setPosition(this.emissaryPos.x, this.emissaryPos.y);
      this.resizeHandler = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      const onStateChanged = () => this.syncFromSim();
      const onInvested = (payload) => {
        this.playInvestmentEffect(payload.provinceId, payload.key);
      };
      const onSeasonAdvanced = (payload) => {
        this.playSeasonTributePopups(payload.tributeCollected);
      };
      this.sim.on("stateChanged", onStateChanged);
      this.sim.on("invested", onInvested);
      this.sim.on("seasonAdvanced", onSeasonAdvanced);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        this.sim.off("stateChanged", onStateChanged);
        this.sim.off("invested", onInvested);
        this.sim.off("seasonAdvanced", onSeasonAdvanced);
      });
      this.syncFromSim();
      if (this.onReadyCallback) {
        this.onReadyCallback();
      }
    }
    setPaused(paused) {
      this.isPaused = paused;
    }
    stepSimulation(dtSeconds) {
      if (this.isPaused) return;
      this.elapsed += dtSeconds;
      const dx = this.emissaryTarget.x - this.emissaryPos.x;
      const dy = this.emissaryTarget.y - this.emissaryPos.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 1.5) {
        const step = Math.min(dist, Math.max(140, dist * 4.5) * dtSeconds);
        this.emissaryPos.x += dx / dist * step;
        this.emissaryPos.y += dy / dist * step;
        this.emissarySprite.setFlipX(dx < -2);
      }
      const bob = Math.sin(this.elapsed * 4.2) * 2.2;
      this.emissarySprite.setPosition(this.emissaryPos.x, this.emissaryPos.y + bob);
      for (const [id, vis] of this.provinceVisuals) {
        const p = this.sim.provinces[id];
        const pulse = 1 + Math.sin(this.elapsed * 3.2 + id.charCodeAt(0) % 5) * 0.06;
        if (vis.selectRing.visible) {
          vis.selectRing.setScale(pulse);
        }
        if (p.levels.edicts > 0) {
          vis.auraRing.setAlpha(0.18 + Math.sin(this.elapsed * 2.4) * 0.08);
        }
      }
      const roadLevelSum = this.sim.getTotalLevel("roads");
      for (let i = 0; i < this.caravans.length; i++) {
        const c = this.caravans[i];
        const edge = ROAD_EDGES[c.edgeIndex];
        const fromLvl = this.sim.provinces[edge.from].levels.roads;
        const toLvl = this.sim.provinces[edge.to].levels.roads;
        const active = edge.isGrandTrunk || fromLvl > 0 || toLvl > 0 || roadLevelSum >= 4;
        c.sprite.setVisible(active);
        if (!active) continue;
        const speedMult = 1 + (fromLvl + toLvl) * 0.14;
        c.t += c.dir * c.speed * speedMult * dtSeconds;
        if (c.t >= 1) {
          c.t = 1;
          c.dir = -1;
        } else if (c.t <= 0) {
          c.t = 0;
          c.dir = 1;
        }
        const prevPt = this.evalEdgePoint(edge, Math.max(0, Math.min(1, c.t - c.dir * 0.02)));
        const pt = this.evalEdgePoint(edge, c.t);
        c.sprite.setPosition(pt.x, pt.y);
        c.sprite.setFlipX(pt.x < prevPt.x);
      }
      this.renderWeatherAndMotes(dtSeconds);
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.stepSimulation(dt);
    }
    getEmissaryWorldPos() {
      return { x: Math.round(this.emissaryPos.x), y: Math.round(this.emissaryPos.y) };
    }
    normToWorld(nx, ny) {
      return {
        x: this.mapRect.x + nx * this.mapRect.w,
        y: this.mapRect.y + ny * this.mapRect.h
      };
    }
    evalEdgePoint(edge, t) {
      const p0 = this.normToWorld(PROVINCE_BY_ID[edge.from].nx, PROVINCE_BY_ID[edge.from].ny);
      const p1 = this.normToWorld(edge.cx, edge.cy);
      const p2 = this.normToWorld(PROVINCE_BY_ID[edge.to].nx, PROVINCE_BY_ID[edge.to].ny);
      const u = 1 - t;
      return {
        x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
        y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
      };
    }
    layoutScene(viewW, viewH) {
      const texW = 2048;
      const texH = 1024;
      const isCompact = viewW < 900 || viewH < 460;
      const coverScale = Math.max(viewW / texW, viewH / texH);
      const safeH = Math.max(240, viewH - (isCompact ? 92 : 126));
      const safeW = Math.max(300, viewW - (isCompact ? 40 : 80));
      const provSpanW = 0.58 * texW;
      const provSpanH = 0.72 * texH;
      const fitProvScale = Math.min(safeW / provSpanW, safeH / provSpanH);
      const scale = Math.max(coverScale * 0.92, Math.min(coverScale, fitProvScale));
      const w = texW * scale;
      const h = texH * scale;
      let x = viewW * 0.48 - 0.49 * w;
      let y = (viewH + (isCompact ? 20 : 24)) * 0.5 - 0.51 * h;
      if (w >= viewW) {
        x = Math.min(0, Math.max(viewW - w, x));
      } else {
        x = (viewW - w) * 0.5;
      }
      if (h >= viewH) {
        y = Math.min(0, Math.max(viewH - h, y));
      } else {
        y = (viewH - h) * 0.5;
      }
      this.mapRect = { x, y, w, h, scale };
      this.mapImage.setPosition(x, y).setDisplaySize(w, h);
      for (const cfg of PROVINCES) {
        const vis = this.provinceVisuals.get(cfg.id);
        if (!vis) continue;
        const pt = this.normToWorld(cfg.nx, cfg.ny);
        vis.container.setPosition(pt.x, pt.y);
      }
      this.updateProvinceScales();
      this.drawRoads();
      const emCfg = PROVINCE_BY_ID[this.sim.emissaryProvince];
      const emPt = this.normToWorld(emCfg.nx, emCfg.ny);
      this.emissaryTarget.x = emPt.x + 30 * this.getNodeScale();
      this.emissaryTarget.y = emPt.y + 16 * this.getNodeScale();
      if (this.emissaryPos.x === 0 && this.emissaryPos.y === 0) {
        this.emissaryPos.x = this.emissaryTarget.x;
        this.emissaryPos.y = this.emissaryTarget.y;
      }
    }
    getNodeScale() {
      return import_phaser.default.Math.Clamp(this.mapRect.scale * 1.45, 0.62, 1.12);
    }
    updateProvinceScales() {
      const ns = this.getNodeScale();
      for (const [, vis] of this.provinceVisuals) {
        vis.capitalSprite.setScale(0.28 * ns);
        vis.pillarSprite.setScale(0.24 * ns).setPosition(-34 * ns, -10 * ns);
        vis.clinicSprite.setScale(0.22 * ns).setPosition(36 * ns, 2 * ns);
        vis.academySprite.setScale(0.23 * ns).setPosition(2 * ns, -38 * ns);
        vis.selectRing.setRadius(48 * ns);
        vis.auraRing.setRadius(42 * ns);
        vis.hitZone.setRadius(Math.max(46, 54 * ns));
      }
      this.emissarySprite.setScale(0.22 * ns);
      for (const c of this.caravans) {
        c.sprite.setScale(0.17 * ns);
      }
    }
    drawRoads() {
      this.roadGraphics.clear();
      const ns = this.getNodeScale();
      for (const edge of ROAD_EDGES) {
        const fromLvl = this.sim.provinces[edge.from].levels.roads;
        const toLvl = this.sim.provinces[edge.to].levels.roads;
        const roadTier = Math.min(3, Math.floor((fromLvl + toLvl + 1) / 2));
        this.roadGraphics.lineStyle((edge.isGrandTrunk ? 6.5 : 4.5) * ns + roadTier * 1.3, 6043156, 0.45);
        this.strokeQuadratic(edge);
        const roadColor = roadTier >= 2 ? 16763750 : edge.isGrandTrunk ? 15049798 : 13077838;
        this.roadGraphics.lineStyle((edge.isGrandTrunk ? 3.5 : 2.3) * ns + roadTier * 0.8, roadColor, 0.9);
        this.strokeQuadratic(edge);
        if (roadTier >= 1) {
          const steps = 6 + roadTier * 2;
          for (let i = 1; i < steps; i++) {
            const t = i / steps;
            const pt = this.evalEdgePoint(edge, t);
            const offset = (i % 2 === 0 ? 1 : -1) * (8.5 * ns);
            this.roadGraphics.fillStyle(3107644, 0.82);
            this.roadGraphics.fillCircle(pt.x + offset * 0.5, pt.y + offset, (3.2 + roadTier * 0.5) * ns);
          }
        }
      }
    }
    strokeQuadratic(edge) {
      this.roadGraphics.beginPath();
      const steps = 22;
      for (let i = 0; i <= steps; i++) {
        const pt = this.evalEdgePoint(edge, i / steps);
        if (i === 0) this.roadGraphics.moveTo(pt.x, pt.y);
        else this.roadGraphics.lineTo(pt.x, pt.y);
      }
      this.roadGraphics.strokePath();
    }
    syncFromSim() {
      const ns = this.getNodeScale();
      this.drawRoads();
      for (const cfg of PROVINCES) {
        const vis = this.provinceVisuals.get(cfg.id);
        if (!vis) continue;
        const p = this.sim.provinces[cfg.id];
        const isSelected = this.sim.selectedProvince === cfg.id;
        vis.selectRing.setVisible(isSelected);
        vis.pillarSprite.setVisible(p.levels.edicts > 0);
        vis.clinicSprite.setVisible(p.levels.clinics > 0);
        vis.academySprite.setVisible(p.levels.academy > 0);
        if (p.levels.academy > 0) {
          vis.auraRing.setFillStyle(2399393, 0.22);
          vis.auraRing.setStrokeStyle(2.5, 7987942, 0.8);
        } else if (p.stability < 35) {
          vis.auraRing.setFillStyle(11876394, 0.22);
          vis.auraRing.setStrokeStyle(2, 15230036, 0.75);
        } else if (p.levels.edicts > 0) {
          vis.auraRing.setFillStyle(16757560, 0.16);
          vis.auraRing.setStrokeStyle(2, 16765818, 0.65);
        } else {
          vis.auraRing.setFillStyle(12946226, 0.1);
          vis.auraRing.setStrokeStyle(1.5, 14862233, 0.35);
        }
        vis.namePlateBg.clear();
        const plateW = Math.max(110, vis.nameText.width + 26);
        vis.namePlateBg.fillStyle(2496011, 0.86);
        vis.namePlateBg.fillRoundedRect(-plateW * 0.5, 22, plateW, 31, 7);
        vis.namePlateBg.lineStyle(1.4, isSelected ? 16763996 : 12946226, 0.9);
        vis.namePlateBg.strokeRoundedRect(-plateW * 0.5, 22, plateW, 31, 7);
        const ratio = import_phaser.default.Math.Clamp(p.stability / 100, 0, 1);
        const barColor = p.stability >= 75 ? 2399393 : p.stability >= 45 ? 15108638 : 13124403;
        vis.stabBarFill.setFillStyle(barColor, 1);
        vis.stabBarFill.width = Math.max(2, 52 * ratio);
        vis.stabLabel.setText(`${p.stability}%`);
        vis.stabLabel.setColor(p.stability < 35 ? "#ff9688" : p.stability >= 75 ? "#8ff2f2" : "#ffdf96");
      }
      const emCfg = PROVINCE_BY_ID[this.sim.emissaryProvince];
      const emPt = this.normToWorld(emCfg.nx, emCfg.ny);
      this.emissaryTarget.x = emPt.x + 30 * ns;
      this.emissaryTarget.y = emPt.y + 16 * ns;
    }
    playInvestmentEffect(id, key) {
      const cfg = PROVINCE_BY_ID[id];
      const pt = this.normToWorld(cfg.nx, cfg.ny);
      const color = key === "academy" ? 4576988 : key === "edicts" ? 16762957 : 16098872;
      const ripple = this.add.circle(pt.x, pt.y, 18, color, 0.28).setDepth(22);
      ripple.setStrokeStyle(3, color, 0.95);
      this.tweens.add({
        targets: ripple,
        radius: key === "edicts" ? 130 : 75,
        alpha: 0,
        duration: key === "edicts" ? 750 : 480,
        ease: "Cubic.easeOut",
        onComplete: () => ripple.destroy()
      });
      const label = key === "edicts" ? "Pillar Edict Carved!" : key === "academy" ? "Gupta Academy Founded!" : key === "clinics" ? "+Clinic Stability" : "+Shaded Highway";
      this.spawnFloatingText(pt.x, pt.y - 38, label, key === "academy" ? "#8ff6fa" : "#ffe394");
    }
    playSeasonTributePopups(totalTribute) {
      for (const cfg of PROVINCES) {
        const pt = this.normToWorld(cfg.nx, cfg.ny);
        const trib = this.sim.getProvinceTribute(cfg.id);
        this.spawnFloatingText(pt.x, pt.y - 26, `+${trib}g`, "#ffd86b");
      }
      if (totalTribute > 0) {
        const mag = this.normToWorld(PROVINCE_BY_ID.magadha.nx, PROVINCE_BY_ID.magadha.ny);
        this.spawnFloatingText(mag.x, mag.y - 54, `Realm +${totalTribute} Gold`, "#fff2c2");
      }
    }
    spawnFloatingText(x, y, text, color) {
      const t = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        stroke: "#261406",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5).setDepth(28);
      this.tweens.add({
        targets: t,
        y: y - 34,
        alpha: 0,
        duration: 1150,
        ease: "Cubic.easeOut",
        onComplete: () => t.destroy()
      });
    }
    renderWeatherAndMotes(dt) {
      this.rainGraphics.clear();
      this.ambientParticlesGraphics.clear();
      const viewW = this.scale.width;
      const viewH = this.scale.height;
      if (this.sim.getSeason() === "Monsoon") {
        this.rainGraphics.fillStyle(1066061, 0.16);
        this.rainGraphics.fillRect(0, 0, viewW, viewH);
        this.rainGraphics.lineStyle(1.4, 10283246, 0.52);
        for (const drop of this.raindrops) {
          drop.x -= drop.speed * 0.25 * dt;
          drop.y += drop.speed * dt;
          if (drop.y > viewH + 20) {
            drop.y = -20;
            drop.x = Math.random() * (viewW + 160);
          }
          if (drop.x < -20) {
            drop.x = viewW + 20;
          }
          this.rainGraphics.lineBetween(drop.x, drop.y, drop.x - drop.len * 0.25, drop.y + drop.len);
        }
      }
      const moteCount = this.sim.era === 3 ? this.goldMotes.length : 12;
      for (let i = 0; i < moteCount; i++) {
        const m = this.goldMotes[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -10) {
          m.y = viewH + 10;
          m.x = Math.random() * viewW;
        }
        if (m.x < -10) m.x = viewW + 10;
        if (m.x > viewW + 10) m.x = -10;
        const color = this.sim.era === 3 && i % 3 === 0 ? 8319221 : 16766586;
        this.ambientParticlesGraphics.fillStyle(color, m.alpha);
        this.ambientParticlesGraphics.fillCircle(m.x, m.y, m.r);
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/RealmSimulation.ts
  var RealmSimulation = class extends eventemitter3_default {
    screen = "title";
    turn = 1;
    year = 1;
    seasonIndex = 0;
    // 0: Spring, 1: Monsoon, 2: Harvest, 3: Winter
    revenue = 135;
    totalTribute = 0;
    era = 1;
    provinces;
    selectedProvince = null;
    monsoonPending = false;
    lastChronicle = "Emperor Ashoka sends you forth along the Grand Trunk Road. Select Kalinga or any province to begin welfare works.";
    emissaryProvince = "magadha";
    rngState = 1337;
    constructor() {
      super();
      this.provinces = this.createInitialProvinces();
    }
    createInitialProvinces() {
      const map = {};
      for (const cfg of PROVINCES) {
        map[cfg.id] = {
          id: cfg.id,
          stability: cfg.initialStability,
          levels: { ...cfg.initialLevels }
        };
      }
      return map;
    }
    nextRandom() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967295;
    }
    startNewGame() {
      this.screen = "playing";
      this.turn = 1;
      this.year = 1;
      this.seasonIndex = 0;
      this.revenue = 135;
      this.totalTribute = 0;
      this.era = 1;
      this.provinces = this.createInitialProvinces();
      this.selectedProvince = "kalinga";
      this.emissaryProvince = "kalinga";
      this.monsoonPending = false;
      this.rngState = Date.now() & 16777215 || 4242;
      this.lastChronicle = "Post-Kalinga Pivot: Kalinga suffers from war\u2019s aftermath. Build Clinics & carve Sandstone Pillar Edicts to heal the realm.";
      this.emit("provinceSelected", this.selectedProvince);
      this.emit("chronicle", this.lastChronicle);
      this.emit("stateChanged");
    }
    hydrateFromSave(raw) {
      const fresh = this.createInitialProvinces();
      for (const cfg of PROVINCES) {
        const savedProv = raw.provinces?.[cfg.id];
        if (savedProv && typeof savedProv === "object") {
          fresh[cfg.id] = {
            id: cfg.id,
            stability: Number.isFinite(savedProv.stability) ? Math.max(0, Math.min(100, Math.round(savedProv.stability))) : cfg.initialStability,
            levels: {
              roads: Number.isFinite(savedProv.levels?.roads) ? Math.max(0, Math.min(3, savedProv.levels.roads)) : cfg.initialLevels.roads,
              clinics: Number.isFinite(savedProv.levels?.clinics) ? Math.max(0, Math.min(3, savedProv.levels.clinics)) : cfg.initialLevels.clinics,
              edicts: Number.isFinite(savedProv.levels?.edicts) ? Math.max(0, Math.min(3, savedProv.levels.edicts)) : cfg.initialLevels.edicts,
              academy: Number.isFinite(savedProv.levels?.academy) ? Math.max(0, Math.min(2, savedProv.levels.academy)) : cfg.initialLevels.academy
            }
          };
        }
      }
      this.provinces = fresh;
      this.turn = Number.isFinite(raw.turn) && raw.turn >= 1 ? raw.turn : 1;
      this.year = Number.isFinite(raw.year) && raw.year >= 1 ? raw.year : 1;
      this.seasonIndex = Number.isFinite(raw.seasonIndex) ? (raw.seasonIndex % 4 + 4) % 4 : 0;
      this.revenue = Number.isFinite(raw.revenue) ? Math.max(0, Math.round(raw.revenue)) : 135;
      this.totalTribute = Number.isFinite(raw.totalTribute) ? Math.max(0, Math.round(raw.totalTribute)) : 0;
      this.era = raw.era === 1 || raw.era === 2 || raw.era === 3 ? raw.era : 1;
      this.selectedProvince = raw.selectedProvince && PROVINCE_BY_ID[raw.selectedProvince] ? raw.selectedProvince : "magadha";
      this.emissaryProvince = this.selectedProvince;
      this.monsoonPending = Boolean(raw.monsoonPending);
      this.lastChronicle = typeof raw.lastChronicle === "string" && raw.lastChronicle.length > 0 ? raw.lastChronicle : "Your emissary resumes governance along the Grand Trunk Road.";
      this.screen = "playing";
      this.emit("provinceSelected", this.selectedProvince);
      this.emit("chronicle", this.lastChronicle);
      this.emit("stateChanged");
      if (this.monsoonPending) {
        this.emit("monsoonPrompt", this.getMonsoonSuccessOddsPercent());
      }
    }
    toSavePayload() {
      const provCopy = {};
      for (const cfg of PROVINCES) {
        const p = this.provinces[cfg.id];
        provCopy[cfg.id] = {
          id: p.id,
          stability: p.stability,
          levels: { ...p.levels }
        };
      }
      return {
        schemaVersion: 1,
        turn: this.turn,
        year: this.year,
        seasonIndex: this.seasonIndex,
        revenue: this.revenue,
        totalTribute: this.totalTribute,
        era: this.era,
        provinces: provCopy,
        selectedProvince: this.selectedProvince,
        monsoonPending: this.monsoonPending,
        lastChronicle: this.lastChronicle
      };
    }
    getSeason() {
      return SEASONS[this.seasonIndex];
    }
    getAverageStability() {
      let sum = 0;
      for (const cfg of PROVINCES) {
        sum += this.provinces[cfg.id].stability;
      }
      return Math.round(sum / PROVINCES.length);
    }
    getTotalLevel(key) {
      let total = 0;
      for (const cfg of PROVINCES) {
        total += this.provinces[cfg.id].levels[key];
      }
      return total;
    }
    getStableProvinceCount() {
      let count = 0;
      for (const cfg of PROVINCES) {
        if (this.provinces[cfg.id].stability >= VICTORY_MIN_STABILITY) {
          count++;
        }
      }
      return count;
    }
    getScore() {
      const avgStab = this.getAverageStability();
      const academies = this.getTotalLevel("academy");
      const edicts = this.getTotalLevel("edicts");
      const roads = this.getTotalLevel("roads");
      const clinics = this.getTotalLevel("clinics");
      return Math.round(
        this.totalTribute + avgStab * 8 + academies * 250 + edicts * 90 + (roads + clinics) * 55
      );
    }
    getProvinceTribute(id) {
      const cfg = PROVINCE_BY_ID[id];
      const p = this.provinces[id];
      let raw = cfg.baseTribute;
      for (const key of ["roads", "clinics", "edicts", "academy"]) {
        const lvl = p.levels[key];
        if (lvl > 0) {
          raw += INVESTMENTS[key].tributeBonus[lvl - 1];
        }
      }
      let connectedRoadBonus = 0;
      for (const edge of ROAD_EDGES) {
        if (edge.from === id || edge.to === id) {
          const otherId = edge.from === id ? edge.to : edge.from;
          const otherRoads = this.provinces[otherId].levels.roads;
          if (p.levels.roads > 0 && otherRoads > 0) {
            connectedRoadBonus += 4;
          }
        }
      }
      raw += connectedRoadBonus;
      const mult = 0.45 + p.stability / 100 * 0.85;
      return Math.max(4, Math.round(raw * mult));
    }
    getProjectedSeasonalIncome() {
      let sum = 0;
      for (const cfg of PROVINCES) {
        sum += this.getProvinceTribute(cfg.id);
      }
      return sum;
    }
    getProvinceStabilityDelta(id) {
      const cfg = PROVINCE_BY_ID[id];
      const p = this.provinces[id];
      const totalEdicts = this.getTotalLevel("edicts");
      const clinicMitigation = p.levels.clinics * 2.5;
      const localEdictAura = p.levels.edicts * 2;
      const realmEdictHarmony = Math.floor(totalEdicts * 0.8);
      const academyCalm = p.levels.academy * 2;
      const rawDelta = -cfg.baseDecay + clinicMitigation + localEdictAura + realmEdictHarmony + academyCalm;
      return Math.round(rawDelta);
    }
    getMonsoonSuccessOddsPercent() {
      const roads = this.getTotalLevel("roads");
      const clinics = this.getTotalLevel("clinics");
      const odds = Math.min(88, 60 + roads * 3 + clinics * 3);
      return odds;
    }
    isAcademyUnlocked() {
      return this.era >= 3;
    }
    getNextCost(id, key) {
      const def = INVESTMENTS[key];
      const current = this.provinces[id].levels[key];
      if (current >= def.maxLevel) return null;
      return def.costs[current];
    }
    canInvest(id, key) {
      if (this.screen !== "playing") return { ok: false, reason: "Not playing" };
      if (this.monsoonPending) return { ok: false, reason: "Decide Monsoon Council first" };
      const def = INVESTMENTS[key];
      const p = this.provinces[id];
      if (p.levels[key] >= def.maxLevel) {
        return { ok: false, reason: "Max Level" };
      }
      if (key === "academy" && !this.isAcademyUnlocked()) {
        return { ok: false, reason: "Unlocks in Era III (68% Stab & 4 Edicts)" };
      }
      const cost = def.costs[p.levels[key]];
      if (this.revenue < cost) {
        return { ok: false, reason: `Need ${cost} Gold`, cost };
      }
      return { ok: true, cost };
    }
    selectProvince(id) {
      this.selectedProvince = id;
      if (id) {
        this.emissaryProvince = id;
      }
      this.emit("provinceSelected", id);
      this.emit("stateChanged");
    }
    invest(id, key) {
      const check = this.canInvest(id, key);
      if (!check.ok || check.cost === void 0) return false;
      const p = this.provinces[id];
      const def = INVESTMENTS[key];
      const nextLevel = p.levels[key] + 1;
      this.revenue -= check.cost;
      p.levels[key] = nextLevel;
      this.emissaryProvince = id;
      const stabGain = def.stabilityInstant[nextLevel - 1];
      p.stability = Math.min(100, p.stability + stabGain);
      if (key === "edicts") {
        for (const other of PROVINCES) {
          if (other.id !== id) {
            this.provinces[other.id].stability = Math.min(100, this.provinces[other.id].stability + 6);
          }
        }
        this.lastChronicle = `Sandstone Pillar Edict carved in ${PROVINCE_BY_ID[id].shortName}! Religious tolerance radiates +6% harmony across distant provinces.`;
      } else if (key === "roads") {
        this.lastChronicle = `Shaded banyan road & stepwells built in ${PROVINCE_BY_ID[id].shortName}. Voluntary caravan tribute increases!`;
      } else if (key === "clinics") {
        this.lastChronicle = `Veterinary & human clinic opened in ${PROVINCE_BY_ID[id].shortName}, lifting stability and flood resilience.`;
      } else {
        this.lastChronicle = `Gupta Astronomy & Zero-Math Academy founded in ${PROVINCE_BY_ID[id].shortName}! Scholars chart the heavens and the numeral Zero.`;
      }
      this.checkEraProgression();
      this.emit("invested", { provinceId: id, key, level: nextLevel, cost: check.cost });
      this.emit("chronicle", this.lastChronicle);
      this.checkWinOrLoss();
      this.emit("stateChanged");
      return true;
    }
    nextSeason() {
      if (this.screen !== "playing" || this.monsoonPending) return;
      const income = this.getProjectedSeasonalIncome();
      this.revenue += income;
      this.totalTribute += income;
      for (const cfg of PROVINCES) {
        const p = this.provinces[cfg.id];
        const delta = this.getProvinceStabilityDelta(cfg.id);
        p.stability = Math.max(0, Math.min(100, p.stability + delta));
      }
      this.turn += 1;
      this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
      if (this.seasonIndex === 0) {
        this.year += 1;
      }
      const season = this.getSeason();
      const dispatch = HISTORICAL_DISPATCHES[(this.turn - 1) % HISTORICAL_DISPATCHES.length];
      this.lastChronicle = `${season}, Year ${this.year}: Collected +${income} Gold voluntary trade tribute. ${dispatch}`;
      this.checkEraProgression();
      this.emit("seasonAdvanced", { season, year: this.year, tributeCollected: income });
      this.emit("chronicle", this.lastChronicle);
      if (this.checkWinOrLoss()) {
        this.emit("stateChanged");
        return;
      }
      if (season === "Monsoon") {
        this.monsoonPending = true;
        this.emit("monsoonPrompt", this.getMonsoonSuccessOddsPercent());
      }
      this.emit("stateChanged");
    }
    resolveMonsoon(gamble) {
      if (!this.monsoonPending || this.screen !== "playing") return null;
      this.monsoonPending = false;
      let outcome;
      if (!gamble || this.revenue < MONSOON_GAMBLE_COST) {
        const minorDip = this.getTotalLevel("clinics") >= 3 ? 0 : -2;
        if (minorDip < 0) {
          for (const cfg of PROVINCES) {
            const p = this.provinces[cfg.id];
            if (p.levels.clinics === 0) {
              p.stability = Math.max(0, p.stability + minorDip);
            }
          }
        }
        outcome = {
          gambled: false,
          succeeded: true,
          goldDelta: 0,
          stabilityDelta: minorDip,
          message: minorDip === 0 ? "Granaries held steady through the monsoon rains. Provincial clinics kept every highway safe." : "Granaries weathered the monsoon safely, with only slight road wear in provinces lacking clinics."
        };
      } else {
        this.revenue -= MONSOON_GAMBLE_COST;
        const odds = this.getMonsoonSuccessOddsPercent() / 100;
        const roll = this.nextRandom();
        const succeeded = roll <= odds;
        if (succeeded) {
          const bonusGold = 105 + this.getTotalLevel("roads") * 8;
          this.revenue += bonusGold;
          this.totalTribute += bonusGold;
          for (const cfg of PROVINCES) {
            this.provinces[cfg.id].stability = Math.min(100, this.provinces[cfg.id].stability + 8);
          }
          outcome = {
            gambled: true,
            succeeded: true,
            goldDelta: bonusGold - MONSOON_GAMBLE_COST,
            stabilityDelta: 8,
            message: `Bountiful Monsoon! Irrigated plains yield a bumper harvest (+${bonusGold} Gold & +8% Stability across the realm)!`
          };
        } else {
          const reliefLoss = Math.min(this.revenue, 20);
          this.revenue -= reliefLoss;
          for (const cfg of PROVINCES) {
            const p = this.provinces[cfg.id];
            const penalty = p.levels.clinics >= 2 ? -2 : p.levels.clinics === 1 ? -5 : -10;
            p.stability = Math.max(0, p.stability + penalty);
          }
          outcome = {
            gambled: true,
            succeeded: false,
            goldDelta: -(MONSOON_GAMBLE_COST + reliefLoss),
            stabilityDelta: -8,
            message: `Harsh Monsoon Floods! Temporary supply shortage (-${reliefLoss} Gold relief). Provinces with Clinics were shielded from severe unrest.`
          };
        }
      }
      this.lastChronicle = outcome.message;
      this.checkEraProgression();
      this.emit("monsoonResolved", outcome);
      this.emit("chronicle", outcome.message);
      this.checkWinOrLoss();
      this.emit("stateChanged");
      return outcome;
    }
    checkEraProgression() {
      const avg = this.getAverageStability();
      const edicts = this.getTotalLevel("edicts");
      if (this.era === 1 && avg >= 62 && edicts >= 3) {
        this.era = 2;
        this.lastChronicle = `${ERA_INFO[2].title} begins! Welfare roads and tolerance decrees unite the subcontinent.`;
        this.emit("eraUnlocked", 2);
        this.emit("chronicle", this.lastChronicle);
      }
      if (this.era === 2 && avg >= 68 && edicts >= 4) {
        this.era = 3;
        this.lastChronicle = `${ERA_INFO[3].title} unlocked! You may now found Gupta Astronomy & Zero-Math Academies!`;
        this.emit("eraUnlocked", 3);
        this.emit("chronicle", this.lastChronicle);
      }
    }
    checkWinOrLoss() {
      if (this.screen !== "playing") return false;
      const avg = this.getAverageStability();
      if (avg <= 0) {
        this.screen = "gameover";
        this.lastChronicle = "Realm stability collapsed to 0%. The empire fractures into rival kingdoms.";
        this.emit("gameEnded", "gameover");
        return true;
      }
      const academies = this.getTotalLevel("academy");
      const stableAll = this.getStableProvinceCount() === PROVINCES.length;
      if (stableAll && academies >= VICTORY_ACADEMIES_REQUIRED) {
        this.screen = "victory";
        this.lastChronicle = "Golden Age of Welfare & Science achieved! Shaded highways, Pillar Edicts, and Gupta Academies illuminate the subcontinent.";
        this.emit("gameEnded", "victory");
        return true;
      }
      return false;
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    sound;
    onStartNew;
    onContinueSaved;
    getRecords;
    // DOM elements
    topHud = document.getElementById("top-hud");
    bottomBar = document.getElementById("bottom-bar");
    titleModal = document.getElementById("title-modal");
    monsoonModal = document.getElementById("monsoon-modal");
    helpModal = document.getElementById("help-modal");
    endModal = document.getElementById("end-modal");
    provincePanel = document.getElementById("province-panel");
    hudRevenue = document.getElementById("hud-revenue");
    hudIncome = document.getElementById("hud-income");
    hudStability = document.getElementById("hud-stability");
    hudStabilityBar = document.getElementById("hud-stability-bar");
    hudEraName = document.getElementById("hud-era-name");
    hudGoalText = document.getElementById("hud-goal-text");
    hudSeasonLabel = document.getElementById("hud-season-label");
    hudSeasonName = document.getElementById("hud-season-name");
    btnNextSeason = document.getElementById("btn-next-season");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    btnStartGame = document.getElementById("btn-start-game");
    btnContinueGame = document.getElementById("btn-continue-game");
    btnClosePanel = document.getElementById("btn-close-panel");
    btnMonsoonSafe = document.getElementById("btn-monsoon-safe");
    btnMonsoonGamble = document.getElementById("btn-monsoon-gamble");
    btnCloseHelp = document.getElementById("btn-close-help");
    btnRestartGame = document.getElementById("btn-restart-game");
    provRegion = document.getElementById("prov-region");
    provName = document.getElementById("prov-name");
    provLore = document.getElementById("prov-lore");
    provStability = document.getElementById("prov-stability");
    provStabDelta = document.getElementById("prov-stab-delta");
    provTribute = document.getElementById("prov-tribute");
    investList = document.getElementById("invest-list");
    chronicleToast = document.getElementById("chronicle-toast");
    mapHint = document.getElementById("map-hint");
    monsoonOddsText = document.getElementById("monsoon-odds-text");
    endEyebrow = document.getElementById("end-eyebrow");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endStatYears = document.getElementById("end-stat-years");
    endStatStability = document.getElementById("end-stat-stability");
    endStatTribute = document.getElementById("end-stat-tribute");
    constructor(sim, sound, opts) {
      this.sim = sim;
      this.sound = sound;
      this.onStartNew = opts.onStartNew;
      this.onContinueSaved = opts.onContinueSaved;
      this.getRecords = opts.getRecords;
      this.bindDomEvents();
      this.bindSimEvents();
      this.updateDeviceHint();
      this.syncMuteIcon();
    }
    setHasSavedRun(hasSave) {
      this.btnContinueGame.classList.toggle("hidden", !hasSave);
    }
    setStartEnabled(ready) {
      this.btnStartGame.disabled = !ready;
      this.btnContinueGame.disabled = !ready;
    }
    updateDeviceHint() {
      const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
      this.mapHint.textContent = isCoarse ? "Tap a province to govern \xB7 Tap Next Season" : "Click a province to govern \xB7 Keys 1\u20135 \xB7 Space: Next Season";
    }
    bindDomEvents() {
      this.btnStartGame.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.play("click");
        this.onStartNew();
      });
      this.btnContinueGame.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.play("click");
        this.onContinueSaved();
      });
      this.btnNextSeason.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sim.nextSeason();
      });
      this.btnMute.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.toggleMute();
        this.syncMuteIcon();
      });
      this.btnHelp.addEventListener("click", () => {
        this.sound.play("click");
        this.helpModal.classList.remove("hidden");
      });
      this.btnCloseHelp.addEventListener("click", () => {
        this.sound.play("click");
        this.helpModal.classList.add("hidden");
      });
      this.btnClosePanel.addEventListener("click", () => {
        this.sound.play("click");
        this.sim.selectProvince(null);
      });
      this.btnMonsoonSafe.addEventListener("click", () => {
        this.sound.play("click");
        this.sim.resolveMonsoon(false);
      });
      this.btnMonsoonGamble.addEventListener("click", () => {
        this.sound.play("click");
        this.sim.resolveMonsoon(true);
      });
      this.btnRestartGame.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.play("click");
        this.endModal.classList.add("hidden");
        this.onStartNew();
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("invested", ({ key }) => {
        if (key === "edicts") this.sound.play("chisel");
        else if (key === "academy") this.sound.play("academy");
        else this.sound.play("build");
      });
      this.sim.on("seasonAdvanced", () => {
        this.sound.play("tribute");
      });
      this.sim.on("monsoonPrompt", (oddsPercent) => {
        this.renderMonsoonModal(oddsPercent);
      });
      this.sim.on("monsoonResolved", (outcome) => {
        this.monsoonModal.classList.add("hidden");
        this.sound.play(outcome.succeeded ? "monsoon_good" : "monsoon_harsh");
      });
      this.sim.on("chronicle", (text) => {
        this.chronicleToast.textContent = text;
      });
      this.sim.on("gameEnded", (result) => {
        this.sound.play(result === "victory" ? "victory" : "defeat");
        this.renderEndModal(result);
      });
    }
    syncMuteIcon() {
      const muted = this.sound.isMuted();
      this.btnMute.innerHTML = muted ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>` : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
    }
    render() {
      const isPlaying = this.sim.screen === "playing";
      const isHelpOpen = !this.helpModal.classList.contains("hidden");
      const isBlockingModal = this.sim.screen !== "playing" || this.sim.monsoonPending || isHelpOpen;
      this.titleModal.classList.toggle("hidden", this.sim.screen !== "title");
      this.topHud.classList.toggle("hidden", isBlockingModal);
      this.bottomBar.classList.toggle("hidden", isBlockingModal);
      if (this.sim.screen === "title") {
        this.provincePanel.classList.add("hidden");
        this.monsoonModal.classList.add("hidden");
        this.endModal.classList.add("hidden");
        return;
      }
      const income = this.sim.getProjectedSeasonalIncome();
      this.hudRevenue.textContent = `${this.sim.revenue}`;
      this.hudIncome.textContent = `+${income}/szn`;
      const avgStab = this.sim.getAverageStability();
      this.hudStability.textContent = `${avgStab}%`;
      this.hudStabilityBar.style.width = `${avgStab}%`;
      this.hudStabilityBar.style.background = avgStab >= 75 ? "linear-gradient(90deg, #1f8a90, #5de4e8)" : avgStab >= 40 ? "linear-gradient(90deg, #e68a1e, #ffb338)" : "linear-gradient(90deg, #b5382a, #e86454)";
      const eraInfo = ERA_INFO[this.sim.era];
      this.hudEraName.textContent = eraInfo.title;
      const edicts = this.sim.getTotalLevel("edicts");
      const academies = this.sim.getTotalLevel("academy");
      const stableCount = this.sim.getStableProvinceCount();
      if (this.sim.era === 1) {
        this.hudGoalText.textContent = `Goal: Edicts ${edicts}/3 \xB7 Avg Stability ${avgStab}%/62%`;
      } else if (this.sim.era === 2) {
        this.hudGoalText.textContent = `Era III Unlock: Edicts ${edicts}/4 \xB7 Avg Stability ${avgStab}%/68%`;
      } else {
        this.hudGoalText.textContent = `Golden Age: Academies ${academies}/${VICTORY_ACADEMIES_REQUIRED} \xB7 75%+ Provinces ${stableCount}/${PROVINCES.length}`;
      }
      this.hudSeasonLabel.textContent = `Year ${this.sim.year} \xB7 Turn ${this.sim.turn}`;
      this.hudSeasonName.textContent = this.sim.getSeason();
      this.btnNextSeason.disabled = !isPlaying || this.sim.monsoonPending;
      this.chronicleToast.textContent = this.sim.lastChronicle;
      if (!isBlockingModal && this.sim.selectedProvince) {
        this.renderProvincePanel(this.sim.selectedProvince);
        this.provincePanel.classList.remove("hidden");
      } else {
        this.provincePanel.classList.add("hidden");
      }
      if (isPlaying && this.sim.monsoonPending) {
        this.renderMonsoonModal(this.sim.getMonsoonSuccessOddsPercent());
      } else {
        this.monsoonModal.classList.add("hidden");
      }
    }
    renderProvincePanel(id) {
      const cfg = PROVINCE_BY_ID[id];
      const p = this.sim.provinces[id];
      const stabDelta = this.sim.getProvinceStabilityDelta(id);
      const tribute = this.sim.getProvinceTribute(id);
      this.provRegion.textContent = cfg.region;
      this.provName.textContent = cfg.name;
      this.provLore.textContent = cfg.lore;
      this.provStability.textContent = `${p.stability}%`;
      this.provStabDelta.textContent = `${stabDelta >= 0 ? "+" : ""}${stabDelta}/szn`;
      this.provStabDelta.className = stabDelta >= 0 ? "delta-pos" : "delta-neg";
      this.provTribute.textContent = `+${tribute}`;
      this.investList.innerHTML = "";
      for (const key of INVESTMENT_ORDER) {
        const def = INVESTMENTS[key];
        const lvl = p.levels[key];
        const check = this.sim.canInvest(id, key);
        const isMax = lvl >= def.maxLevel;
        const isLocked = key === "academy" && !this.sim.isAcademyUnlocked();
        const card = document.createElement("div");
        card.className = `invest-card${key === "academy" ? " academy-card" : ""}${isLocked ? " locked-card" : ""}`;
        const btnLabel = isMax ? "Mastered" : isLocked ? "Era III" : `${def.actionVerb} (${check.cost}g)`;
        card.innerHTML = `
        <div class="invest-top">
          <span class="invest-name">${def.name}</span>
          <span class="invest-lvl">Lv ${lvl}/${def.maxLevel}</span>
        </div>
        <div class="invest-desc">${def.description}</div>
        <div class="invest-footer">
          <span class="invest-effect">${isLocked ? "Unlocks at Era III" : def.effectSummary}</span>
          <button type="button" class="btn ${key === "academy" ? "btn-teal" : "btn-primary"} invest-btn" data-key="${key}" ${!check.ok ? "disabled" : ""}>${btnLabel}</button>
        </div>
      `;
        const btn = card.querySelector("button");
        btn.addEventListener("click", () => {
          this.sound.unlockAndStartBgm();
          this.sim.invest(id, key);
        });
        this.investList.appendChild(card);
      }
    }
    renderMonsoonModal(oddsPercent) {
      const canAfford = this.sim.revenue >= MONSOON_GAMBLE_COST;
      const estBonus = 105 + this.sim.getTotalLevel("roads") * 8;
      this.monsoonOddsText.innerHTML = `Spend <strong>${MONSOON_GAMBLE_COST} Gold</strong>. Current odds: <strong>${oddsPercent}%</strong> (boosted by Roads &amp; Clinics) for a <strong>+${estBonus} Gold</strong> bumper harvest &amp; +8% Stability\u2014or risk a flood shortage!`;
      this.btnMonsoonGamble.disabled = !canAfford;
      this.btnMonsoonGamble.textContent = canAfford ? `Invest ${MONSOON_GAMBLE_COST} Gold` : `Need ${MONSOON_GAMBLE_COST} Gold`;
      this.monsoonModal.classList.remove("hidden");
    }
    renderEndModal(result) {
      const records = this.getRecords();
      const avgStab = this.sim.getAverageStability();
      this.endStatYears.textContent = `${this.sim.year}`;
      this.endStatStability.textContent = `${avgStab}%`;
      this.endStatTribute.textContent = `${this.sim.totalTribute}`;
      if (result === "victory") {
        this.endEyebrow.textContent = `Victory \xB7 Golden Age Achieved${records.victories > 1 ? ` (${records.victories}\xD7)` : ""}`;
        this.endTitle.textContent = "Golden Age of Welfare & Science";
        this.endDesc.textContent = "From Emperor Ashoka\u2019s sandstone Pillar Edicts and banyan-shaded highways to Gupta astronomy and the numeral Zero, your realm flourishes in peace, tolerance, and discovery!";
        this.btnRestartGame.textContent = "Play Again";
      } else {
        this.endEyebrow.textContent = "Imperial Fracture";
        this.endTitle.textContent = "The Empire Fractures";
        this.endDesc.textContent = "Unrest overcame the provinces before clinics and tolerance decrees could unite them. Return along the Grand Trunk Road and heal Kalinga early!";
        this.btnRestartGame.textContent = "Restart Reign";
      }
      this.endModal.classList.remove("hidden");
    }
  };

  // src/main.ts
  var SAVE_KEY = "edicts_realm_save_v1";
  var RECORDS_KEY = "edicts_realm_records_v1";
  var DEFAULT_RECORDS = {
    bestScore: 0,
    victories: 0,
    fastestYears: null
  };
  async function bootstrap() {
    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => {
      });
    }
    const sim = new RealmSimulation();
    const sound = new SoundController();
    void sound.preload();
    let savedRun = null;
    let records = { ...DEFAULT_RECORDS };
    const mapScene = new MapScene();
    let hud;
    const startNewGame = () => {
      void deleteState(SAVE_KEY);
      savedRun = null;
      hud.setHasSavedRun(false);
      sim.startNewGame();
    };
    const continueSavedGame = () => {
      if (savedRun) {
        sim.hydrateFromSave(savedRun);
      } else {
        startNewGame();
      }
    };
    hud = new HudController(sim, sound, {
      onStartNew: startNewGame,
      onContinueSaved: continueSavedGame,
      getRecords: () => records
    });
    hud.setStartEnabled(false);
    mapScene.configure(
      sim,
      (id) => {
        if (sim.screen !== "playing") return;
        sound.unlockAndStartBgm();
        sound.play("click");
        sim.selectProvince(id);
      },
      () => {
        hud.setStartEnabled(true);
      }
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1b4e57",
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
    const [loadedRecords, loadedSave] = await Promise.all([
      loadState(RECORDS_KEY, DEFAULT_RECORDS),
      loadState(SAVE_KEY, null)
    ]);
    if (loadedRecords && typeof loadedRecords === "object") {
      records = {
        bestScore: Number.isFinite(loadedRecords.bestScore) ? loadedRecords.bestScore : 0,
        victories: Number.isFinite(loadedRecords.victories) ? loadedRecords.victories : 0,
        fastestYears: loadedRecords.fastestYears !== null && Number.isFinite(loadedRecords.fastestYears) ? loadedRecords.fastestYears : null
      };
    }
    if (loadedSave && typeof loadedSave === "object" && loadedSave.schemaVersion === 1) {
      savedRun = loadedSave;
      hud.setHasSavedRun(true);
    }
    const persistCheckpoint = () => {
      if (sim.screen === "playing") {
        void saveState(SAVE_KEY, sim.toSavePayload());
      }
    };
    sim.on("invested", persistCheckpoint);
    sim.on("seasonAdvanced", persistCheckpoint);
    sim.on("monsoonResolved", persistCheckpoint);
    sim.on("gameEnded", (result) => {
      const score = sim.getScore();
      records.bestScore = Math.max(records.bestScore, score);
      if (result === "victory") {
        records.victories += 1;
        if (records.fastestYears === null || sim.year < records.fastestYears) {
          records.fastestYears = sim.year;
        }
      }
      void saveState(RECORDS_KEY, records);
      void deleteState(SAVE_KEY);
      savedRun = null;
      hud.setHasSavedRun(false);
    });
    registerAutoSave(
      () => {
        if (sim.screen !== "playing") return void 0;
        return {
          [SAVE_KEY]: sim.toSavePayload(),
          [RECORDS_KEY]: records
        };
      },
      { intervalMs: 12e3 }
    );
    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      if (sim.screen === "title" && (e.code === "Space" || e.code === "Enter")) {
        e.preventDefault();
        sound.unlockAndStartBgm();
        sound.play("click");
        startNewGame();
        return;
      }
      if (e.code === "KeyM") {
        sound.unlockAndStartBgm();
        sound.toggleMute();
        hud.syncMuteIcon();
        return;
      }
      if (sim.screen !== "playing") return;
      if (e.code === "Escape") {
        sim.selectProvince(null);
        return;
      }
      if (e.code === "Space" && !sim.monsoonPending) {
        e.preventDefault();
        sound.unlockAndStartBgm();
        sim.nextSeason();
        return;
      }
      const digitMatch = /^Digit([1-5])$/.exec(e.code);
      if (digitMatch) {
        const idx = Number(digitMatch[1]) - 1;
        if (PROVINCES[idx]) {
          sound.unlockAndStartBgm();
          sound.play("click");
          sim.selectProvince(PROVINCES[idx].id);
        }
      }
    });
    const syncGameHandle = () => {
      const emPos = mapScene.getEmissaryWorldPos();
      const avgStab = sim.getAverageStability();
      window.game = {
        state: {
          screen: sim.screen,
          score: sim.getScore(),
          lives: avgStab <= 0 ? 0 : Math.max(1, Math.ceil(avgStab / 20)),
          revenue: sim.revenue,
          avgStability: avgStab,
          era: sim.era,
          turn: sim.turn,
          year: sim.year,
          season: sim.getSeason(),
          academiesBuilt: sim.getTotalLevel("academy"),
          edictsBuilt: sim.getTotalLevel("edicts"),
          monsoonPending: sim.monsoonPending,
          selectedProvince: sim.selectedProvince,
          player: { x: emPos.x, y: emPos.y, province: sim.emissaryProvince }
        },
        sim(seconds) {
          const steps = Math.max(1, Math.round(seconds * 60));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            mapScene.stepSimulation(dt);
          }
          syncGameHandle();
        },
        pause() {
          mapScene.setPaused(true);
        },
        resume() {
          mapScene.setPaused(false);
        },
        selectProvince(id) {
          sim.selectProvince(id);
        },
        invest(id, key) {
          return sim.invest(id, key);
        },
        nextSeason() {
          sim.nextSeason();
        },
        resolveMonsoon(gamble) {
          sim.resolveMonsoon(gamble);
        },
        startNewGame() {
          startNewGame();
        }
      };
    };
    sim.on("stateChanged", syncGameHandle);
    syncGameHandle();
    hud.render();
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTRpdHRzVS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL1NvdW5kQ29udHJvbGxlci50cyIsICIuLi9zcmMvZGF0YS9yZWFsbURhdGEudHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW0vUmVhbG1TaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBkZWxldGVTdGF0ZSwgbG9hZFN0YXRlLCByZWdpc3RlckF1dG9TYXZlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IFNvdW5kQ29udHJvbGxlciB9IGZyb20gJy4vYXVkaW8vU291bmRDb250cm9sbGVyJztcbmltcG9ydCB7IFBST1ZJTkNFUyB9IGZyb20gJy4vZGF0YS9yZWFsbURhdGEnO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBSZWFsbVNpbXVsYXRpb24gfSBmcm9tICcuL3NpbS9SZWFsbVNpbXVsYXRpb24nO1xuaW1wb3J0IHsgSW52ZXN0bWVudEtleSwgTGlmZXRpbWVSZWNvcmRzLCBQcm92aW5jZUlkLCBTYXZlUGF5bG9hZCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvSHVkQ29udHJvbGxlcic7XG5cbmNvbnN0IFNBVkVfS0VZID0gJ2VkaWN0c19yZWFsbV9zYXZlX3YxJztcbmNvbnN0IFJFQ09SRFNfS0VZID0gJ2VkaWN0c19yZWFsbV9yZWNvcmRzX3YxJztcblxuY29uc3QgREVGQVVMVF9SRUNPUkRTOiBMaWZldGltZVJlY29yZHMgPSB7XG4gIGJlc3RTY29yZTogMCxcbiAgdmljdG9yaWVzOiAwLFxuICBmYXN0ZXN0WWVhcnM6IG51bGwsXG59O1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cz8ucmVhZHkpIHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeS5jYXRjaCgoKSA9PiB7fSk7XG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgUmVhbG1TaW11bGF0aW9uKCk7XG4gIGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kQ29udHJvbGxlcigpO1xuICB2b2lkIHNvdW5kLnByZWxvYWQoKTtcblxuICBsZXQgc2F2ZWRSdW46IFNhdmVQYXlsb2FkIHwgbnVsbCA9IG51bGw7XG4gIGxldCByZWNvcmRzOiBMaWZldGltZVJlY29yZHMgPSB7IC4uLkRFRkFVTFRfUkVDT1JEUyB9O1xuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIGxldCBodWQhOiBIdWRDb250cm9sbGVyO1xuXG4gIGNvbnN0IHN0YXJ0TmV3R2FtZSA9ICgpID0+IHtcbiAgICB2b2lkIGRlbGV0ZVN0YXRlKFNBVkVfS0VZKTtcbiAgICBzYXZlZFJ1biA9IG51bGw7XG4gICAgaHVkLnNldEhhc1NhdmVkUnVuKGZhbHNlKTtcbiAgICBzaW0uc3RhcnROZXdHYW1lKCk7XG4gIH07XG5cbiAgY29uc3QgY29udGludWVTYXZlZEdhbWUgPSAoKSA9PiB7XG4gICAgaWYgKHNhdmVkUnVuKSB7XG4gICAgICBzaW0uaHlkcmF0ZUZyb21TYXZlKHNhdmVkUnVuKTtcbiAgICB9IGVsc2Uge1xuICAgICAgc3RhcnROZXdHYW1lKCk7XG4gICAgfVxuICB9O1xuXG4gIGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHNpbSwgc291bmQsIHtcbiAgICBvblN0YXJ0TmV3OiBzdGFydE5ld0dhbWUsXG4gICAgb25Db250aW51ZVNhdmVkOiBjb250aW51ZVNhdmVkR2FtZSxcbiAgICBnZXRSZWNvcmRzOiAoKSA9PiByZWNvcmRzLFxuICB9KTtcbiAgaHVkLnNldFN0YXJ0RW5hYmxlZChmYWxzZSk7XG5cbiAgbWFwU2NlbmUuY29uZmlndXJlKFxuICAgIHNpbSxcbiAgICAoaWQ6IFByb3ZpbmNlSWQpID0+IHtcbiAgICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgc2ltLnNlbGVjdFByb3ZpbmNlKGlkKTtcbiAgICB9LFxuICAgICgpID0+IHtcbiAgICAgIGh1ZC5zZXRTdGFydEVuYWJsZWQodHJ1ZSk7XG4gICAgfSxcbiAgKTtcblxuICAvLyBQaGFzZXIgNCByZXNwb25zaXZlIGZ1bGwtdmlld3BvcnQgY29uZmlnXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFiNGU1NycsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW21hcFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gV2ViR0wgY29udGV4dCBsb3NzIHNhZmVndWFyZFxuICBnYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gTG9hZCBwZXJzaXN0ZWQgcmVjb3JkcyAmIGFjdGl2ZSBzYXZlXG4gIGNvbnN0IFtsb2FkZWRSZWNvcmRzLCBsb2FkZWRTYXZlXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICBsb2FkU3RhdGU8TGlmZXRpbWVSZWNvcmRzPihSRUNPUkRTX0tFWSwgREVGQVVMVF9SRUNPUkRTKSxcbiAgICBsb2FkU3RhdGU8U2F2ZVBheWxvYWQgfCBudWxsPihTQVZFX0tFWSwgbnVsbCksXG4gIF0pO1xuICBpZiAobG9hZGVkUmVjb3JkcyAmJiB0eXBlb2YgbG9hZGVkUmVjb3JkcyA9PT0gJ29iamVjdCcpIHtcbiAgICByZWNvcmRzID0ge1xuICAgICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkUmVjb3Jkcy5iZXN0U2NvcmUpID8gbG9hZGVkUmVjb3Jkcy5iZXN0U2NvcmUgOiAwLFxuICAgICAgdmljdG9yaWVzOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkUmVjb3Jkcy52aWN0b3JpZXMpID8gbG9hZGVkUmVjb3Jkcy52aWN0b3JpZXMgOiAwLFxuICAgICAgZmFzdGVzdFllYXJzOlxuICAgICAgICBsb2FkZWRSZWNvcmRzLmZhc3Rlc3RZZWFycyAhPT0gbnVsbCAmJiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkUmVjb3Jkcy5mYXN0ZXN0WWVhcnMpXG4gICAgICAgICAgPyBsb2FkZWRSZWNvcmRzLmZhc3Rlc3RZZWFyc1xuICAgICAgICAgIDogbnVsbCxcbiAgICB9O1xuICB9XG4gIGlmIChsb2FkZWRTYXZlICYmIHR5cGVvZiBsb2FkZWRTYXZlID09PSAnb2JqZWN0JyAmJiBsb2FkZWRTYXZlLnNjaGVtYVZlcnNpb24gPT09IDEpIHtcbiAgICBzYXZlZFJ1biA9IGxvYWRlZFNhdmU7XG4gICAgaHVkLnNldEhhc1NhdmVkUnVuKHRydWUpO1xuICB9XG5cbiAgLy8gRXZlbnQtZHJpdmVuIGNoZWNrcG9pbnRzICsgcGVyaW9kaWMvdGFiLWNsb3NlIGF1dG8tc2F2ZVxuICBjb25zdCBwZXJzaXN0Q2hlY2twb2ludCA9ICgpID0+IHtcbiAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB2b2lkIHNhdmVTdGF0ZShTQVZFX0tFWSwgc2ltLnRvU2F2ZVBheWxvYWQoKSk7XG4gICAgfVxuICB9O1xuICBzaW0ub24oJ2ludmVzdGVkJywgcGVyc2lzdENoZWNrcG9pbnQpO1xuICBzaW0ub24oJ3NlYXNvbkFkdmFuY2VkJywgcGVyc2lzdENoZWNrcG9pbnQpO1xuICBzaW0ub24oJ21vbnNvb25SZXNvbHZlZCcsIHBlcnNpc3RDaGVja3BvaW50KTtcbiAgc2ltLm9uKCdnYW1lRW5kZWQnLCAocmVzdWx0KSA9PiB7XG4gICAgY29uc3Qgc2NvcmUgPSBzaW0uZ2V0U2NvcmUoKTtcbiAgICByZWNvcmRzLmJlc3RTY29yZSA9IE1hdGgubWF4KHJlY29yZHMuYmVzdFNjb3JlLCBzY29yZSk7XG4gICAgaWYgKHJlc3VsdCA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICByZWNvcmRzLnZpY3RvcmllcyArPSAxO1xuICAgICAgaWYgKHJlY29yZHMuZmFzdGVzdFllYXJzID09PSBudWxsIHx8IHNpbS55ZWFyIDwgcmVjb3Jkcy5mYXN0ZXN0WWVhcnMpIHtcbiAgICAgICAgcmVjb3Jkcy5mYXN0ZXN0WWVhcnMgPSBzaW0ueWVhcjtcbiAgICAgIH1cbiAgICB9XG4gICAgdm9pZCBzYXZlU3RhdGUoUkVDT1JEU19LRVksIHJlY29yZHMpO1xuICAgIHZvaWQgZGVsZXRlU3RhdGUoU0FWRV9LRVkpO1xuICAgIHNhdmVkUnVuID0gbnVsbDtcbiAgICBodWQuc2V0SGFzU2F2ZWRSdW4oZmFsc2UpO1xuICB9KTtcblxuICByZWdpc3RlckF1dG9TYXZlKFxuICAgICgpID0+IHtcbiAgICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBbU0FWRV9LRVldOiBzaW0udG9TYXZlUGF5bG9hZCgpLFxuICAgICAgICBbUkVDT1JEU19LRVldOiByZWNvcmRzLFxuICAgICAgfTtcbiAgICB9LFxuICAgIHsgaW50ZXJ2YWxNczogMTIwMDAgfSxcbiAgKTtcblxuICAvLyBLZXlib2FyZCBzaG9ydGN1dHNcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgIGlmIChlLnJlcGVhdCkgcmV0dXJuO1xuICAgIGlmIChzaW0uc2NyZWVuID09PSAndGl0bGUnICYmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICBzdGFydE5ld0dhbWUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGUuY29kZSA9PT0gJ0tleU0nKSB7XG4gICAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgaHVkLnN5bmNNdXRlSWNvbigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBpZiAoZS5jb2RlID09PSAnRXNjYXBlJykge1xuICAgICAgc2ltLnNlbGVjdFByb3ZpbmNlKG51bGwpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnICYmICFzaW0ubW9uc29vblBlbmRpbmcpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzaW0ubmV4dFNlYXNvbigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBkaWdpdE1hdGNoID0gL15EaWdpdChbMS01XSkkLy5leGVjKGUuY29kZSk7XG4gICAgaWYgKGRpZ2l0TWF0Y2gpIHtcbiAgICAgIGNvbnN0IGlkeCA9IE51bWJlcihkaWdpdE1hdGNoWzFdKSAtIDE7XG4gICAgICBpZiAoUFJPVklOQ0VTW2lkeF0pIHtcbiAgICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgc2ltLnNlbGVjdFByb3ZpbmNlKFBST1ZJTkNFU1tpZHhdLmlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIGNvbnN0IHN5bmNHYW1lSGFuZGxlID0gKCkgPT4ge1xuICAgIGNvbnN0IGVtUG9zID0gbWFwU2NlbmUuZ2V0RW1pc3NhcnlXb3JsZFBvcygpO1xuICAgIGNvbnN0IGF2Z1N0YWIgPSBzaW0uZ2V0QXZlcmFnZVN0YWJpbGl0eSgpO1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiBzaW0uc2NyZWVuLFxuICAgICAgICBzY29yZTogc2ltLmdldFNjb3JlKCksXG4gICAgICAgIGxpdmVzOiBhdmdTdGFiIDw9IDAgPyAwIDogTWF0aC5tYXgoMSwgTWF0aC5jZWlsKGF2Z1N0YWIgLyAyMCkpLFxuICAgICAgICByZXZlbnVlOiBzaW0ucmV2ZW51ZSxcbiAgICAgICAgYXZnU3RhYmlsaXR5OiBhdmdTdGFiLFxuICAgICAgICBlcmE6IHNpbS5lcmEsXG4gICAgICAgIHR1cm46IHNpbS50dXJuLFxuICAgICAgICB5ZWFyOiBzaW0ueWVhcixcbiAgICAgICAgc2Vhc29uOiBzaW0uZ2V0U2Vhc29uKCksXG4gICAgICAgIGFjYWRlbWllc0J1aWx0OiBzaW0uZ2V0VG90YWxMZXZlbCgnYWNhZGVteScpLFxuICAgICAgICBlZGljdHNCdWlsdDogc2ltLmdldFRvdGFsTGV2ZWwoJ2VkaWN0cycpLFxuICAgICAgICBtb25zb29uUGVuZGluZzogc2ltLm1vbnNvb25QZW5kaW5nLFxuICAgICAgICBzZWxlY3RlZFByb3ZpbmNlOiBzaW0uc2VsZWN0ZWRQcm92aW5jZSxcbiAgICAgICAgcGxheWVyOiB7IHg6IGVtUG9zLngsIHk6IGVtUG9zLnksIHByb3ZpbmNlOiBzaW0uZW1pc3NhcnlQcm92aW5jZSB9LFxuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgbWFwU2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgICB9XG4gICAgICAgIHN5bmNHYW1lSGFuZGxlKCk7XG4gICAgICB9LFxuICAgICAgcGF1c2UoKSB7XG4gICAgICAgIG1hcFNjZW5lLnNldFBhdXNlZCh0cnVlKTtcbiAgICAgIH0sXG4gICAgICByZXN1bWUoKSB7XG4gICAgICAgIG1hcFNjZW5lLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICB9LFxuICAgICAgc2VsZWN0UHJvdmluY2UoaWQ6IFByb3ZpbmNlSWQpIHtcbiAgICAgICAgc2ltLnNlbGVjdFByb3ZpbmNlKGlkKTtcbiAgICAgIH0sXG4gICAgICBpbnZlc3QoaWQ6IFByb3ZpbmNlSWQsIGtleTogSW52ZXN0bWVudEtleSkge1xuICAgICAgICByZXR1cm4gc2ltLmludmVzdChpZCwga2V5KTtcbiAgICAgIH0sXG4gICAgICBuZXh0U2Vhc29uKCkge1xuICAgICAgICBzaW0ubmV4dFNlYXNvbigpO1xuICAgICAgfSxcbiAgICAgIHJlc29sdmVNb25zb29uKGdhbWJsZTogYm9vbGVhbikge1xuICAgICAgICBzaW0ucmVzb2x2ZU1vbnNvb24oZ2FtYmxlKTtcbiAgICAgIH0sXG4gICAgICBzdGFydE5ld0dhbWUoKSB7XG4gICAgICAgIHN0YXJ0TmV3R2FtZSgpO1xuICAgICAgfSxcbiAgICB9O1xuICB9O1xuXG4gIHNpbS5vbignc3RhdGVDaGFuZ2VkJywgc3luY0dhbWVIYW5kbGUpO1xuICBzeW5jR2FtZUhhbmRsZSgpO1xuICBodWQucmVuZGVyKCk7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjbGljaydcbiAgfCAnY2hpc2VsJ1xuICB8ICd0cmlidXRlJ1xuICB8ICdidWlsZCdcbiAgfCAnYWNhZGVteSdcbiAgfCAnbW9uc29vbl9nb29kJ1xuICB8ICdtb25zb29uX2hhcnNoJ1xuICB8ICd2aWN0b3J5J1xuICB8ICdkZWZlYXQnO1xuXG5leHBvcnQgY2xhc3MgU291bmRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdlZGljdHNfcmVhbG1fbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9yZWFsbS5tcDMnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICBjaGlzZWw6ICdhc3NldHMvYXVkaW8vc2Z4X2NoaXNlbC53YXYnLFxuICAgICAgdHJpYnV0ZTogJ2Fzc2V0cy9hdWRpby9zZnhfdHJpYnV0ZS53YXYnLFxuICAgICAgYnVpbGQ6ICdhc3NldHMvYXVkaW8vc2Z4X2J1aWxkLndhdicsXG4gICAgICBhY2FkZW15OiAnYXNzZXRzL2F1ZGlvL3NmeF9hY2FkZW15LndhdicsXG4gICAgICBtb25zb29uX2dvb2Q6ICdhc3NldHMvYXVkaW8vc2Z4X21vbnNvb25fZ29vZC53YXYnLFxuICAgICAgbW9uc29vbl9oYXJzaDogJ2Fzc2V0cy9hdWRpby9zZnhfbW9uc29vbl9oYXJzaC53YXYnLFxuICAgICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxuICAgICAgZGVmZWF0OiAnYXNzZXRzL2F1ZGlvL3NmeF9kZWZlYXQud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkoa2V5OiBTZnhLZXksIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIHtcbiAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuNjUsXG4gICAgICBqaXR0ZXI6IG9wdHM/LmppdHRlciA/PyAwLjA0LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEVyYUlkLCBJbnZlc3RtZW50RGVmLCBJbnZlc3RtZW50S2V5LCBQcm92aW5jZUNvbmZpZywgUHJvdmluY2VJZCwgUm9hZEVkZ2UsIFNlYXNvbiB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFNFQVNPTlM6IFNlYXNvbltdID0gWydTcHJpbmcnLCAnTW9uc29vbicsICdIYXJ2ZXN0JywgJ1dpbnRlciddO1xuXG5leHBvcnQgY29uc3QgRVJBX0lORk86IFJlY29yZDxFcmFJZCwgeyB0aXRsZTogc3RyaW5nOyBzdWJ0aXRsZTogc3RyaW5nOyB1bmxvY2tUZXh0OiBzdHJpbmcgfT4gPSB7XG4gIDE6IHtcbiAgICB0aXRsZTogJ0VyYSBJIFx1MDBCNyBQb3N0LUthbGluZ2EgUGl2b3QnLFxuICAgIHN1YnRpdGxlOiAnSGVhbGluZyB0aGUgUmVhbG0gYWZ0ZXIgQ29ucXVlc3QnLFxuICAgIHVubG9ja1RleHQ6ICdDYXJ2ZSAzIFBpbGxhciBFZGljdHMgJiByZWFjaCA2MiUgQXZnIFN0YWJpbGl0eSBmb3IgRXJhIElJJyxcbiAgfSxcbiAgMjoge1xuICAgIHRpdGxlOiAnRXJhIElJIFx1MDBCNyBEaGFtbWEgJiBXZWxmYXJlJyxcbiAgICBzdWJ0aXRsZTogJ1NoYWRlZCBSb2FkcyAmIFRvbGVyYW5jZSBEZWNyZWVzJyxcbiAgICB1bmxvY2tUZXh0OiAnUmVhY2ggNjglIEF2ZyBTdGFiaWxpdHkgJiA0IEVkaWN0cyB0byB1bmxvY2sgR3VwdGEgQWNhZGVtaWVzJyxcbiAgfSxcbiAgMzoge1xuICAgIHRpdGxlOiAnRXJhIElJSSBcdTAwQjcgR3VwdGEgUmVuYWlzc2FuY2UnLFxuICAgIHN1YnRpdGxlOiAnQXN0cm9ub215ICYgWmVyby1NYXRoIEdvbGRlbiBBZ2UnLFxuICAgIHVubG9ja1RleHQ6ICdCdWlsZCAzIEd1cHRhIEFjYWRlbWllcyAmIGhvbGQgYWxsIDUgcHJvdmluY2VzIGF0IDc1JSsgU3RhYmlsaXR5JyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBWSUNUT1JZX01JTl9TVEFCSUxJVFkgPSA3NTtcbmV4cG9ydCBjb25zdCBWSUNUT1JZX0FDQURFTUlFU19SRVFVSVJFRCA9IDM7XG5leHBvcnQgY29uc3QgTU9OU09PTl9HQU1CTEVfQ09TVCA9IDM1O1xuXG5leHBvcnQgY29uc3QgUFJPVklOQ0VTOiBQcm92aW5jZUNvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6ICdtYWdhZGhhJyxcbiAgICBuYW1lOiAnTWFnYWRoYSAoUGF0YWxpcHV0cmEpJyxcbiAgICBzaG9ydE5hbWU6ICdNYWdhZGhhJyxcbiAgICByZWdpb246ICdJbXBlcmlhbCBIZWFydGxhbmQnLFxuICAgIGxvcmU6ICdFbXBlcm9yIEFzaG9rYVx1MjAxOXMgcml2ZXItZ2lydCBjYXBpdGFsIG9uIHRoZSBHYW5nZXMsIGFuY2hvciBvZiB0aGUgR3JhbmQgVHJ1bmsgUm9hZCBhbmQgTWF1cnlhbiB0cmVhc3VyeS4nLFxuICAgIG54OiAwLjY1LFxuICAgIG55OiAwLjM2LFxuICAgIGJhc2VUcmlidXRlOiAyNCxcbiAgICBpbml0aWFsU3RhYmlsaXR5OiA3MixcbiAgICBiYXNlRGVjYXk6IDMsXG4gICAgaW5pdGlhbExldmVsczogeyByb2FkczogMSwgY2xpbmljczogMCwgZWRpY3RzOiAwLCBhY2FkZW15OiAwIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2thbGluZ2EnLFxuICAgIG5hbWU6ICdLYWxpbmdhJyxcbiAgICBzaG9ydE5hbWU6ICdLYWxpbmdhJyxcbiAgICByZWdpb246ICdFYXN0ZXJuIENvYXN0JyxcbiAgICBsb3JlOiAnRGVlcGx5IHNjYXJyZWQgYnkgdGhlIHJlY2VudCBLYWxpbmdhIGNhbXBhaWduLiBVcmdlbnQgY2xpbmljcyBhbmQgc2FuZHN0b25lIFBpbGxhciBFZGljdHMgYXJlIG5lZWRlZCB0byByZXN0b3JlIHRydXN0LicsXG4gICAgbng6IDAuNjcsXG4gICAgbnk6IDAuNjYsXG4gICAgYmFzZVRyaWJ1dGU6IDE2LFxuICAgIGluaXRpYWxTdGFiaWxpdHk6IDI2LFxuICAgIGJhc2VEZWNheTogNixcbiAgICBpbml0aWFsTGV2ZWxzOiB7IHJvYWRzOiAwLCBjbGluaWNzOiAwLCBlZGljdHM6IDAsIGFjYWRlbXk6IDAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAndGF4aWxhJyxcbiAgICBuYW1lOiAnVGF4aWxhJyxcbiAgICBzaG9ydE5hbWU6ICdUYXhpbGEnLFxuICAgIHJlZ2lvbjogJ05vcnRod2VzdGVybiBGcm9udGllcicsXG4gICAgbG9yZTogJ0ZhbWVkIGdhdGV3YXkgb2YgbGVhcm5pbmcgYW5kIGNhcmF2YW4gdHJhZGUgYXQgdGhlIHdlc3Rlcm4gdGVybWludXMgb2YgdGhlIEdyYW5kIFRydW5rIFJvYWQuJyxcbiAgICBueDogMC4yOCxcbiAgICBueTogMC4yNSxcbiAgICBiYXNlVHJpYnV0ZTogMjAsXG4gICAgaW5pdGlhbFN0YWJpbGl0eTogNTgsXG4gICAgYmFzZURlY2F5OiA0LFxuICAgIGluaXRpYWxMZXZlbHM6IHsgcm9hZHM6IDEsIGNsaW5pY3M6IDAsIGVkaWN0czogMCwgYWNhZGVteTogMCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICd1amphaW4nLFxuICAgIG5hbWU6ICdVamphaW4nLFxuICAgIHNob3J0TmFtZTogJ1VqamFpbicsXG4gICAgcmVnaW9uOiAnV2VzdGVybiBDcm9zc3JvYWRzJyxcbiAgICBsb3JlOiAnUHJvc3Blcm91cyB0cmFkZSBjcm9zc3JvYWRzIG9mIE1hbHdhIGFuZCBmdXR1cmUgbWVyaWRpYW4gb2YgR3VwdGEgYXN0cm9ub215IGFuZCB6ZXJvLW1hdGggc2Nob2xhcnNoaXAuJyxcbiAgICBueDogMC4zNyxcbiAgICBueTogMC41NSxcbiAgICBiYXNlVHJpYnV0ZTogMjAsXG4gICAgaW5pdGlhbFN0YWJpbGl0eTogNjAsXG4gICAgYmFzZURlY2F5OiA0LFxuICAgIGluaXRpYWxMZXZlbHM6IHsgcm9hZHM6IDAsIGNsaW5pY3M6IDAsIGVkaWN0czogMCwgYWNhZGVteTogMCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdzdXZhcm5hZ2lyaScsXG4gICAgbmFtZTogJ1N1dmFybmFnaXJpJyxcbiAgICBzaG9ydE5hbWU6ICdTdXZhcm5hZ2lyaScsXG4gICAgcmVnaW9uOiAnU291dGhlcm4gRGVjY2FuJyxcbiAgICBsb3JlOiAnRGlzdGFudCBnb2xkLWJlYXJpbmcgc291dGhlcm4gdmljZXJveWFsdHkuIFJlbGllcyBvbiBtdWx0aWxpbmd1YWwgUGlsbGFyIEVkaWN0cyBhbmQgc3RlYWR5IGhpZ2h3YXlzIHRvIHN0YXkgdW5pdGVkLicsXG4gICAgbng6IDAuNDUsXG4gICAgbnk6IDAuODAsXG4gICAgYmFzZVRyaWJ1dGU6IDE4LFxuICAgIGluaXRpYWxTdGFiaWxpdHk6IDQ2LFxuICAgIGJhc2VEZWNheTogNSxcbiAgICBpbml0aWFsTGV2ZWxzOiB7IHJvYWRzOiAwLCBjbGluaWNzOiAwLCBlZGljdHM6IDAsIGFjYWRlbXk6IDAgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBQUk9WSU5DRV9CWV9JRDogUmVjb3JkPFByb3ZpbmNlSWQsIFByb3ZpbmNlQ29uZmlnPiA9IFBST1ZJTkNFUy5yZWR1Y2UoXG4gIChhY2MsIHApID0+IHtcbiAgICBhY2NbcC5pZF0gPSBwO1xuICAgIHJldHVybiBhY2M7XG4gIH0sXG4gIHt9IGFzIFJlY29yZDxQcm92aW5jZUlkLCBQcm92aW5jZUNvbmZpZz4sXG4pO1xuXG5leHBvcnQgY29uc3QgUk9BRF9FREdFUzogUm9hZEVkZ2VbXSA9IFtcbiAgeyBmcm9tOiAndGF4aWxhJywgdG86ICdtYWdhZGhhJywgY3g6IDAuNDcsIGN5OiAwLjI4LCBpc0dyYW5kVHJ1bms6IHRydWUgfSxcbiAgeyBmcm9tOiAndGF4aWxhJywgdG86ICd1amphaW4nLCBjeDogMC4zMSwgY3k6IDAuNDAsIGlzR3JhbmRUcnVuazogdHJ1ZSB9LFxuICB7IGZyb206ICd1amphaW4nLCB0bzogJ21hZ2FkaGEnLCBjeDogMC41MSwgY3k6IDAuNDYsIGlzR3JhbmRUcnVuazogdHJ1ZSB9LFxuICB7IGZyb206ICdtYWdhZGhhJywgdG86ICdrYWxpbmdhJywgY3g6IDAuNjksIGN5OiAwLjUxLCBpc0dyYW5kVHJ1bms6IHRydWUgfSxcbiAgeyBmcm9tOiAndWpqYWluJywgdG86ICdzdXZhcm5hZ2lyaScsIGN4OiAwLjM5LCBjeTogMC42OSwgaXNHcmFuZFRydW5rOiBmYWxzZSB9LFxuICB7IGZyb206ICdrYWxpbmdhJywgdG86ICdzdXZhcm5hZ2lyaScsIGN4OiAwLjU3LCBjeTogMC43NiwgaXNHcmFuZFRydW5rOiBmYWxzZSB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IElOVkVTVE1FTlRTOiBSZWNvcmQ8SW52ZXN0bWVudEtleSwgSW52ZXN0bWVudERlZj4gPSB7XG4gIHJvYWRzOiB7XG4gICAga2V5OiAncm9hZHMnLFxuICAgIG5hbWU6ICdTaGFkZWQgVHJhZGUgUm9hZHMgJiBXZWxscycsXG4gICAgc2hvcnROYW1lOiAnUm9hZHMgJiBXZWxscycsXG4gICAgbWF4TGV2ZWw6IDMsXG4gICAgY29zdHM6IFszMCwgNDUsIDY1XSxcbiAgICB0cmlidXRlQm9udXM6IFsxNCwgMjQsIDM2XSxcbiAgICBzdGFiaWxpdHlJbnN0YW50OiBbNCwgNSwgNl0sXG4gICAgZWZmZWN0U3VtbWFyeTogJytUcmlidXRlL3NlYXNvbiBcdTAwQjcgK01vbnNvb24gT2RkcycsXG4gICAgZGVzY3JpcHRpb246ICdQbGFudCBiYW55YW4gc2hhZGUgdHJlZXMsIHJlc3QgaG91c2VzLCBhbmQgc3RlcHdlbGxzIGFsb25nIHRoZSBHcmFuZCBUcnVuayBSb2FkIHRvIGF0dHJhY3Qgdm9sdW50YXJ5IGNhcmF2YW4gdHJhZGUuJyxcbiAgICBhY3Rpb25WZXJiOiAnQnVpbGQnLFxuICB9LFxuICBjbGluaWNzOiB7XG4gICAga2V5OiAnY2xpbmljcycsXG4gICAgbmFtZTogJ1ZldGVyaW5hcnkgJiBIdW1hbiBDbGluaWNzJyxcbiAgICBzaG9ydE5hbWU6ICdIZWFsaW5nIENsaW5pY3MnLFxuICAgIG1heExldmVsOiAzLFxuICAgIGNvc3RzOiBbMzUsIDUwLCA2NV0sXG4gICAgdHJpYnV0ZUJvbnVzOiBbNCwgOCwgMTJdLFxuICAgIHN0YWJpbGl0eUluc3RhbnQ6IFsxNiwgMTgsIDIwXSxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnK1N0YWJpbGl0eSBcdTAwQjcgSGFsdHMgVW5yZXN0ICYgRmxvb2QgTG9zcycsXG4gICAgZGVzY3JpcHRpb246ICdFc3RhYmxpc2ggaGVyYmFsIGhvc3BpdGFscyBmb3IgdHJhdmVsZXJzIGFuZCBsaXZlc3RvY2ssIHN0YWJpbGl6aW5nIHByb3ZpbmNlcyBhbmQgc2hpZWxkaW5nIGhhcnZlc3RzIGZyb20gaGFyc2ggbW9uc29vbnMuJyxcbiAgICBhY3Rpb25WZXJiOiAnQnVpbGQnLFxuICB9LFxuICBlZGljdHM6IHtcbiAgICBrZXk6ICdlZGljdHMnLFxuICAgIG5hbWU6ICdNdWx0aWxpbmd1YWwgUGlsbGFyIEVkaWN0cycsXG4gICAgc2hvcnROYW1lOiAnUGlsbGFyIEVkaWN0cycsXG4gICAgbWF4TGV2ZWw6IDMsXG4gICAgY29zdHM6IFs0MCwgNTUsIDc1XSxcbiAgICB0cmlidXRlQm9udXM6IFs2LCAxMiwgMThdLFxuICAgIHN0YWJpbGl0eUluc3RhbnQ6IFsxNCwgMTUsIDE2XSxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnKzE0JSBMb2NhbCBcdTAwQjcgKzYlIEFsbCBPdGhlciBQcm92aW5jZXMnLFxuICAgIGRlc2NyaXB0aW9uOiAnQ2FydmUgc2FuZHN0b25lIEFzaG9rYW4gcGlsbGFycyBpbiBCcmFobWksIEtoYXJvc3RoaSwgR3JlZWsgJiBBcmFtYWljIHByb2NsYWltaW5nIHJlbGlnaW91cyB0b2xlcmFuY2UgKERoYW1tYSkgYW5kIHBlYWNlLicsXG4gICAgYWN0aW9uVmVyYjogJ0NhcnZlJyxcbiAgfSxcbiAgYWNhZGVteToge1xuICAgIGtleTogJ2FjYWRlbXknLFxuICAgIG5hbWU6ICdHdXB0YSBBc3Ryb25vbXkgJiBaZXJvLU1hdGggQWNhZGVteScsXG4gICAgc2hvcnROYW1lOiAnR3VwdGEgQWNhZGVteScsXG4gICAgbWF4TGV2ZWw6IDIsXG4gICAgY29zdHM6IFs3NSwgMTA1XSxcbiAgICB0cmlidXRlQm9udXM6IFszMiwgNTBdLFxuICAgIHN0YWJpbGl0eUluc3RhbnQ6IFsxMCwgMTJdLFxuICAgIGVmZmVjdFN1bW1hcnk6ICcrMzJcdTIwMTM1MCBUcmlidXRlIFx1MDBCNyBHb2xkZW4gQWdlIEdvYWwnLFxuICAgIGRlc2NyaXB0aW9uOiAnRm91bmQgYSBsdW1pbm91cyBvYnNlcnZhdG9yeSBhZHZhbmNpbmcgdGhlIG51bWVyYWwgWmVybyAoMCksIGRlY2ltYWwgYXJpdGhtZXRpYywgYW5kIHBsYW5ldGFyeSBhc3Ryb25vbXkuJyxcbiAgICBhY3Rpb25WZXJiOiAnRm91bmQnLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IElOVkVTVE1FTlRfT1JERVI6IEludmVzdG1lbnRLZXlbXSA9IFsncm9hZHMnLCAnY2xpbmljcycsICdlZGljdHMnLCAnYWNhZGVteSddO1xuXG5leHBvcnQgY29uc3QgSElTVE9SSUNBTF9ESVNQQVRDSEVTOiBzdHJpbmdbXSA9IFtcbiAgJ1RyYXZlbGVycyByZXN0IGJlbmVhdGggbmV3bHkgcGxhbnRlZCBiYW55YW4gZ3JvdmVzIGFsb25nIHRoZSBHcmFuZCBUcnVuayBSb2FkLicsXG4gICdDYXJhdmFucyBmcm9tIFRheGlsYSBicmluZyBsYXBpcyBhbmQgcGFyY2htZW50IHRvIFBhdGFsaXB1dHJhXHUyMDE5cyByaXZlciBtYXJrZXRzLicsXG4gICdWZXRlcmluYXJ5IHBoeXNpY2lhbnMgdGVuZCBkcmFmdCBveGVuIGZyZWUgb2YgY2hhcmdlIGF0IHByb3ZpbmNpYWwgY2xpbmljcy4nLFxuICAnTWVyY2hhbnRzIHByYWlzZSB0aGUgY2FydmVkIHNhbmRzdG9uZSBQaWxsYXIgRWRpY3RzIGhvbm9yaW5nIGFsbCBmYWl0aHMgaW4gcGVhY2UuJyxcbiAgJ1BpbGdyaW1zIGFuZCBhcnRpc2FucyBqb3VybmV5IHNhZmVseSBiZXR3ZWVuIFVqamFpbiBhbmQgU3V2YXJuYWdpcmkuJyxcbiAgJ0d1cHRhIGFzdHJvbm9tZXJzIGNoYXJ0IGx1bmFyIGVjbGlwc2VzIGFuZCBmb3JtYWxpemUgdGhlIGRlY2ltYWwgbnVtZXJhbCBaZXJvICgwKS4nLFxuXTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBQUk9WSU5DRV9CWV9JRCwgUFJPVklOQ0VTLCBST0FEX0VER0VTIH0gZnJvbSAnLi4vZGF0YS9yZWFsbURhdGEnO1xuaW1wb3J0IHsgUmVhbG1TaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltL1JlYWxtU2ltdWxhdGlvbic7XG5pbXBvcnQgeyBJbnZlc3RtZW50S2V5LCBQcm92aW5jZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgUHJvdmluY2VWaXN1YWwge1xuICBpZDogUHJvdmluY2VJZDtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBoaXRab25lOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBzZWxlY3RSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBhdXJhUmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgY2FwaXRhbFNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwaWxsYXJTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgY2xpbmljU3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGFjYWRlbXlTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbmFtZVBsYXRlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbmFtZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGFiQmFyQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHN0YWJCYXJGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBzdGFiTGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgQ2FyYXZhbkFnZW50IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGVkZ2VJbmRleDogbnVtYmVyO1xuICB0OiBudW1iZXI7XG4gIGRpcjogMSB8IC0xO1xuICBzcGVlZDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUmFpbkRyb3Age1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgbGVuOiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogUmVhbG1TaW11bGF0aW9uO1xuICBwcml2YXRlIG9uUHJvdmluY2VDbGljayE6IChpZDogUHJvdmluY2VJZCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlYWR5Q2FsbGJhY2s/OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgbWFwSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcm9hZEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHJhaW5HcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBhbWJpZW50UGFydGljbGVzR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBwcm92aW5jZVZpc3VhbHMgPSBuZXcgTWFwPFByb3ZpbmNlSWQsIFByb3ZpbmNlVmlzdWFsPigpO1xuICBwcml2YXRlIGVtaXNzYXJ5U3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGVtaXNzYXJ5UG9zID0geyB4OiAwLCB5OiAwIH07XG4gIHByaXZhdGUgZW1pc3NhcnlUYXJnZXQgPSB7IHg6IDAsIHk6IDAgfTtcblxuICBwcml2YXRlIGNhcmF2YW5zOiBDYXJhdmFuQWdlbnRbXSA9IFtdO1xuICBwcml2YXRlIHJhaW5kcm9wczogUmFpbkRyb3BbXSA9IFtdO1xuICBwcml2YXRlIGdvbGRNb3RlczogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgdng6IG51bWJlcjsgdnk6IG51bWJlcjsgYWxwaGE6IG51bWJlcjsgcjogbnVtYmVyIH1bXSA9IFtdO1xuXG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNzIwLCBzY2FsZTogMSB9O1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIGlzUGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignTWFwU2NlbmUnKTtcbiAgfVxuXG4gIHB1YmxpYyBjb25maWd1cmUoXG4gICAgc2ltOiBSZWFsbVNpbXVsYXRpb24sXG4gICAgb25Qcm92aW5jZUNsaWNrOiAoaWQ6IFByb3ZpbmNlSWQpID0+IHZvaWQsXG4gICAgb25SZWFkeT86ICgpID0+IHZvaWQsXG4gICk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25Qcm92aW5jZUNsaWNrID0gb25Qcm92aW5jZUNsaWNrO1xuICAgIHRoaXMub25SZWFkeUNhbGxiYWNrID0gb25SZWFkeTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3ViY29udGluZW50X21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvc3ViY29udGluZW50X21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Byb3ZpbmNlX2NhcGl0YWwnLCAnYXNzZXRzL3Nwcml0ZXMvcHJvdmluY2VfY2FwaXRhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BpbGxhcl9lZGljdCcsICdhc3NldHMvc3ByaXRlcy9waWxsYXJfZWRpY3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjbGluaWNfcGF2aWxpb24nLCAnYXNzZXRzL3Nwcml0ZXMvY2xpbmljX3BhdmlsaW9uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ3VwdGFfYWNhZGVteScsICdhc3NldHMvc3ByaXRlcy9ndXB0YV9hY2FkZW15LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZW1pc3NhcnlfcmlkZXInLCAnYXNzZXRzL3Nwcml0ZXMvZW1pc3NhcnlfcmlkZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0cmFkZV9jYXJhdmFuJywgJ2Fzc2V0cy9zcHJpdGVzL3RyYWRlX2NhcmF2YW4ucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG4gICAgdGhpcy5pc1BhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMucHJvdmluY2VWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5jYXJhdmFucyA9IFtdO1xuICAgIHRoaXMucmFpbmRyb3BzID0gW107XG4gICAgdGhpcy5nb2xkTW90ZXMgPSBbXTtcblxuICAgIC8vIDEuIFN1YmNvbnRpbmVudCBwYXJjaG1lbnQgbWFwIGJhY2tncm91bmRcbiAgICB0aGlzLm1hcEltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3N1YmNvbnRpbmVudF9tYXAnKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBSb2FkIG5ldHdvcmsgZ3JhcGhpY3MgKGRyYXduIGFib3ZlIG1hcCwgYmVsb3cgbGFuZG1hcmtzKVxuICAgIHRoaXMucm9hZEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIC8vIDMuIFRyYWRlIGNhcmF2YW5zIHRyYXZlbGluZyBhbG9uZyBHcmFuZCBUcnVuayBSb2FkICYgYXJ0ZXJpZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IFJPQURfRURHRVMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICd0cmFkZV9jYXJhdmFuJykuc2V0T3JpZ2luKDAuNSwgMC43Mikuc2V0RGVwdGgoNik7XG4gICAgICB0aGlzLmNhcmF2YW5zLnB1c2goe1xuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGVkZ2VJbmRleDogaSxcbiAgICAgICAgdDogKGkgKiAwLjIzKSAlIDEsXG4gICAgICAgIGRpcjogaSAlIDIgPT09IDAgPyAxIDogLTEsXG4gICAgICAgIHNwZWVkOiAwLjA1NSArIChpICUgMykgKiAwLjAxMixcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDQuIFByb3ZpbmNlIGxhbmRtYXJrIG5vZGVzXG4gICAgZm9yIChjb25zdCBjZmcgb2YgUFJPVklOQ0VTKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTApO1xuXG4gICAgICBjb25zdCBhdXJhUmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCA0LCA0MiwgMHhmZmIzMzgsIDAuMTQpO1xuICAgICAgYXVyYVJpbmcuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmZmQzN2EsIDAuNSk7XG5cbiAgICAgIGNvbnN0IHNlbGVjdFJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoMCwgNCwgNDgsIDB4MjQ5Y2ExLCAwLjE4KTtcbiAgICAgIHNlbGVjdFJpbmcuc2V0U3Ryb2tlU3R5bGUoMy41LCAweGZmYzQ0ZCwgMC45NSk7XG4gICAgICBzZWxlY3RSaW5nLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb25zdCBjYXBpdGFsU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTQsICdwcm92aW5jZV9jYXBpdGFsJykuc2V0T3JpZ2luKDAuNSwgMC41OCk7XG4gICAgICBjb25zdCBwaWxsYXJTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgtMzYsIC0xMiwgJ3BpbGxhcl9lZGljdCcpLnNldE9yaWdpbigwLjUsIDAuNzgpLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgY29uc3QgY2xpbmljU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMzgsIC0yLCAnY2xpbmljX3BhdmlsaW9uJykuc2V0T3JpZ2luKDAuNSwgMC42Mikuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICBjb25zdCBhY2FkZW15U3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTQyLCAnZ3VwdGFfYWNhZGVteScpLnNldE9yaWdpbigwLjUsIDAuNjIpLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICAvLyBEaWVnZXRpYyBuYW1lcGxhdGUgdW5kZXIgdGhlIGNpdHlcbiAgICAgIGNvbnN0IG5hbWVQbGF0ZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IG5hbWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMzEsIGNmZy5zaG9ydE5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjZlMicsXG4gICAgICAgICAgc3Ryb2tlOiAnIzI2MTUwOCcsXG4gICAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAyLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29uc3Qgc3RhYkJhckJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKC0xNiwgNDQsIDU0LCA2LCAweDI0MTUwOSwgMC45KTtcbiAgICAgIGNvbnN0IHN0YWJCYXJGaWxsID0gdGhpcy5hZGQucmVjdGFuZ2xlKC00MiwgNDQsIDM0LCA0LCAweDI0OWNhMSwgMSkuc2V0T3JpZ2luKDAsIDAuNSk7XG4gICAgICBjb25zdCBzdGFiTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgxNiwgNDQsICc2MCUnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmRmOTYnLFxuICAgICAgICAgIHN0cm9rZTogJyMyMDExMDUnLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogMixcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgICBjb25zdCBoaXRab25lID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDUyLCAweGZmZmZmZiwgMC4wMDEpLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLm9uUHJvdmluY2VDbGljayhjZmcuaWQpO1xuICAgICAgfSk7XG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnNlbGVjdGVkUHJvdmluY2UgIT09IGNmZy5pZCkge1xuICAgICAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IGNhcGl0YWxTcHJpdGUsIHNjYWxlOiBjYXBpdGFsU3ByaXRlLnNjYWxlICogMS4wNywgZHVyYXRpb246IDExMCB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgICB0aGlzLnVwZGF0ZVByb3ZpbmNlU2NhbGVzKCk7XG4gICAgICB9KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbXG4gICAgICAgIGF1cmFSaW5nLFxuICAgICAgICBzZWxlY3RSaW5nLFxuICAgICAgICBhY2FkZW15U3ByaXRlLFxuICAgICAgICBjYXBpdGFsU3ByaXRlLFxuICAgICAgICBwaWxsYXJTcHJpdGUsXG4gICAgICAgIGNsaW5pY1Nwcml0ZSxcbiAgICAgICAgbmFtZVBsYXRlQmcsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgICBzdGFiQmFyQmcsXG4gICAgICAgIHN0YWJCYXJGaWxsLFxuICAgICAgICBzdGFiTGFiZWwsXG4gICAgICAgIGhpdFpvbmUsXG4gICAgICBdKTtcblxuICAgICAgdGhpcy5wcm92aW5jZVZpc3VhbHMuc2V0KGNmZy5pZCwge1xuICAgICAgICBpZDogY2ZnLmlkLFxuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIGhpdFpvbmUsXG4gICAgICAgIHNlbGVjdFJpbmcsXG4gICAgICAgIGF1cmFSaW5nLFxuICAgICAgICBjYXBpdGFsU3ByaXRlLFxuICAgICAgICBwaWxsYXJTcHJpdGUsXG4gICAgICAgIGNsaW5pY1Nwcml0ZSxcbiAgICAgICAgYWNhZGVteVNwcml0ZSxcbiAgICAgICAgbmFtZVBsYXRlQmcsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgICBzdGFiQmFyQmcsXG4gICAgICAgIHN0YWJCYXJGaWxsLFxuICAgICAgICBzdGFiTGFiZWwsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyA1LiBSb3lhbCBFbWlzc2FyeSByaWRlciB0b2tlblxuICAgIHRoaXMuZW1pc3NhcnlTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZW1pc3NhcnlfcmlkZXInKS5zZXRPcmlnaW4oMC41LCAwLjcyKS5zZXREZXB0aCgxOCk7XG5cbiAgICAvLyA2LiBXZWF0aGVyICYgR29sZGVuIEFnZSBhbWJpZW50IG92ZXJsYXkgZ3JhcGhpY3NcbiAgICB0aGlzLnJhaW5HcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjUpO1xuICAgIHRoaXMuYW1iaWVudFBhcnRpY2xlc0dyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyNCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2NTsgaSsrKSB7XG4gICAgICB0aGlzLnJhaW5kcm9wcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIDE0MDAsXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiA5MDAsXG4gICAgICAgIGxlbjogMTQgKyBNYXRoLnJhbmRvbSgpICogMTQsXG4gICAgICAgIHNwZWVkOiAzODAgKyBNYXRoLnJhbmRvbSgpICogMjAwLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjg7IGkrKykge1xuICAgICAgdGhpcy5nb2xkTW90ZXMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiAxNDAwLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogOTAwLFxuICAgICAgICB2eDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTgsXG4gICAgICAgIHZ5OiAtMTAgLSBNYXRoLnJhbmRvbSgpICogMTgsXG4gICAgICAgIGFscGhhOiAwLjI1ICsgTWF0aC5yYW5kb20oKSAqIDAuNDUsXG4gICAgICAgIHI6IDEuNSArIE1hdGgucmFuZG9tKCkgKiAyLjIsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyA3LiBJbml0aWFsIHJlc3BvbnNpdmUgbGF5b3V0ICsgcmVzaXplIGxpc3RlbmVyXG4gICAgdGhpcy5sYXlvdXRTY2VuZSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgY29uc3Qgc3RhcnRQdCA9IHRoaXMubm9ybVRvV29ybGQoUFJPVklOQ0VfQllfSURbdGhpcy5zaW0uZW1pc3NhcnlQcm92aW5jZV0ubngsIFBST1ZJTkNFX0JZX0lEW3RoaXMuc2ltLmVtaXNzYXJ5UHJvdmluY2VdLm55KTtcbiAgICB0aGlzLmVtaXNzYXJ5UG9zLnggPSBzdGFydFB0LnggKyAyODtcbiAgICB0aGlzLmVtaXNzYXJ5UG9zLnkgPSBzdGFydFB0LnkgKyAxMjtcbiAgICB0aGlzLmVtaXNzYXJ5VGFyZ2V0LnggPSB0aGlzLmVtaXNzYXJ5UG9zLng7XG4gICAgdGhpcy5lbWlzc2FyeVRhcmdldC55ID0gdGhpcy5lbWlzc2FyeVBvcy55O1xuICAgIHRoaXMuZW1pc3NhcnlTcHJpdGUuc2V0UG9zaXRpb24odGhpcy5lbWlzc2FyeVBvcy54LCB0aGlzLmVtaXNzYXJ5UG9zLnkpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcblxuICAgIC8vIDguIFdpcmUgc2ltdWxhdGlvbiBldmVudHNcbiAgICBjb25zdCBvblN0YXRlQ2hhbmdlZCA9ICgpID0+IHRoaXMuc3luY0Zyb21TaW0oKTtcbiAgICBjb25zdCBvbkludmVzdGVkID0gKHBheWxvYWQ6IHsgcHJvdmluY2VJZDogUHJvdmluY2VJZDsga2V5OiBJbnZlc3RtZW50S2V5OyBsZXZlbDogbnVtYmVyIH0pID0+IHtcbiAgICAgIHRoaXMucGxheUludmVzdG1lbnRFZmZlY3QocGF5bG9hZC5wcm92aW5jZUlkLCBwYXlsb2FkLmtleSk7XG4gICAgfTtcbiAgICBjb25zdCBvblNlYXNvbkFkdmFuY2VkID0gKHBheWxvYWQ6IHsgdHJpYnV0ZUNvbGxlY3RlZDogbnVtYmVyIH0pID0+IHtcbiAgICAgIHRoaXMucGxheVNlYXNvblRyaWJ1dGVQb3B1cHMocGF5bG9hZC50cmlidXRlQ29sbGVjdGVkKTtcbiAgICB9O1xuXG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIG9uU3RhdGVDaGFuZ2VkKTtcbiAgICB0aGlzLnNpbS5vbignaW52ZXN0ZWQnLCBvbkludmVzdGVkKTtcbiAgICB0aGlzLnNpbS5vbignc2Vhc29uQWR2YW5jZWQnLCBvblNlYXNvbkFkdmFuY2VkKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2ltLm9mZignc3RhdGVDaGFuZ2VkJywgb25TdGF0ZUNoYW5nZWQpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCdpbnZlc3RlZCcsIG9uSW52ZXN0ZWQpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCdzZWFzb25BZHZhbmNlZCcsIG9uU2Vhc29uQWR2YW5jZWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zeW5jRnJvbVNpbSgpO1xuICAgIGlmICh0aGlzLm9uUmVhZHlDYWxsYmFjaykge1xuICAgICAgdGhpcy5vblJlYWR5Q2FsbGJhY2soKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0UGF1c2VkKHBhdXNlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuaXNQYXVzZWQgPSBwYXVzZWQ7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5pc1BhdXNlZCkgcmV0dXJuO1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdFNlY29uZHM7XG5cbiAgICAvLyBTbW9vdGggZW1pc3NhcnkgZ2xpZGUgdG93YXJkIHRhcmdldCBwcm92aW5jZVxuICAgIGNvbnN0IGR4ID0gdGhpcy5lbWlzc2FyeVRhcmdldC54IC0gdGhpcy5lbWlzc2FyeVBvcy54O1xuICAgIGNvbnN0IGR5ID0gdGhpcy5lbWlzc2FyeVRhcmdldC55IC0gdGhpcy5lbWlzc2FyeVBvcy55O1xuICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgaWYgKGRpc3QgPiAxLjUpIHtcbiAgICAgIGNvbnN0IHN0ZXAgPSBNYXRoLm1pbihkaXN0LCBNYXRoLm1heCgxNDAsIGRpc3QgKiA0LjUpICogZHRTZWNvbmRzKTtcbiAgICAgIHRoaXMuZW1pc3NhcnlQb3MueCArPSAoZHggLyBkaXN0KSAqIHN0ZXA7XG4gICAgICB0aGlzLmVtaXNzYXJ5UG9zLnkgKz0gKGR5IC8gZGlzdCkgKiBzdGVwO1xuICAgICAgdGhpcy5lbWlzc2FyeVNwcml0ZS5zZXRGbGlwWChkeCA8IC0yKTtcbiAgICB9XG4gICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNC4yKSAqIDIuMjtcbiAgICB0aGlzLmVtaXNzYXJ5U3ByaXRlLnNldFBvc2l0aW9uKHRoaXMuZW1pc3NhcnlQb3MueCwgdGhpcy5lbWlzc2FyeVBvcy55ICsgYm9iKTtcblxuICAgIC8vIFB1bHNlIHNlbGVjdGlvbiByaW5nICYgcGlsbGFyIGF1cmFcbiAgICBmb3IgKGNvbnN0IFtpZCwgdmlzXSBvZiB0aGlzLnByb3ZpbmNlVmlzdWFscykge1xuICAgICAgY29uc3QgcCA9IHRoaXMuc2ltLnByb3ZpbmNlc1tpZF07XG4gICAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAzLjIgKyAoaWQuY2hhckNvZGVBdCgwKSAlIDUpKSAqIDAuMDY7XG4gICAgICBpZiAodmlzLnNlbGVjdFJpbmcudmlzaWJsZSkge1xuICAgICAgICB2aXMuc2VsZWN0UmluZy5zZXRTY2FsZShwdWxzZSk7XG4gICAgICB9XG4gICAgICBpZiAocC5sZXZlbHMuZWRpY3RzID4gMCkge1xuICAgICAgICB2aXMuYXVyYVJpbmcuc2V0QWxwaGEoMC4xOCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDIuNCkgKiAwLjA4KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBNb3ZlIHRyYWRlIGNhcmF2YW5zIGFsb25nIHJvYWRzXG4gICAgY29uc3Qgcm9hZExldmVsU3VtID0gdGhpcy5zaW0uZ2V0VG90YWxMZXZlbCgncm9hZHMnKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuY2FyYXZhbnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLmNhcmF2YW5zW2ldO1xuICAgICAgY29uc3QgZWRnZSA9IFJPQURfRURHRVNbYy5lZGdlSW5kZXhdO1xuICAgICAgY29uc3QgZnJvbUx2bCA9IHRoaXMuc2ltLnByb3ZpbmNlc1tlZGdlLmZyb21dLmxldmVscy5yb2FkcztcbiAgICAgIGNvbnN0IHRvTHZsID0gdGhpcy5zaW0ucHJvdmluY2VzW2VkZ2UudG9dLmxldmVscy5yb2FkcztcbiAgICAgIGNvbnN0IGFjdGl2ZSA9IGVkZ2UuaXNHcmFuZFRydW5rIHx8IGZyb21MdmwgPiAwIHx8IHRvTHZsID4gMCB8fCByb2FkTGV2ZWxTdW0gPj0gNDtcbiAgICAgIGMuc3ByaXRlLnNldFZpc2libGUoYWN0aXZlKTtcbiAgICAgIGlmICghYWN0aXZlKSBjb250aW51ZTtcblxuICAgICAgY29uc3Qgc3BlZWRNdWx0ID0gMSArIChmcm9tTHZsICsgdG9MdmwpICogMC4xNDtcbiAgICAgIGMudCArPSBjLmRpciAqIGMuc3BlZWQgKiBzcGVlZE11bHQgKiBkdFNlY29uZHM7XG4gICAgICBpZiAoYy50ID49IDEpIHtcbiAgICAgICAgYy50ID0gMTtcbiAgICAgICAgYy5kaXIgPSAtMTtcbiAgICAgIH0gZWxzZSBpZiAoYy50IDw9IDApIHtcbiAgICAgICAgYy50ID0gMDtcbiAgICAgICAgYy5kaXIgPSAxO1xuICAgICAgfVxuICAgICAgY29uc3QgcHJldlB0ID0gdGhpcy5ldmFsRWRnZVBvaW50KGVkZ2UsIE1hdGgubWF4KDAsIE1hdGgubWluKDEsIGMudCAtIGMuZGlyICogMC4wMikpKTtcbiAgICAgIGNvbnN0IHB0ID0gdGhpcy5ldmFsRWRnZVBvaW50KGVkZ2UsIGMudCk7XG4gICAgICBjLnNwcml0ZS5zZXRQb3NpdGlvbihwdC54LCBwdC55KTtcbiAgICAgIGMuc3ByaXRlLnNldEZsaXBYKHB0LnggPCBwcmV2UHQueCk7XG4gICAgfVxuXG4gICAgLy8gV2VhdGhlciAmIEdvbGRlbiBBZ2UgYW1iaWVudCBlZmZlY3RzXG4gICAgdGhpcy5yZW5kZXJXZWF0aGVyQW5kTW90ZXMoZHRTZWNvbmRzKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgZGVsdGEgLyAxMDAwKTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRFbWlzc2FyeVdvcmxkUG9zKCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHsgeDogTWF0aC5yb3VuZCh0aGlzLmVtaXNzYXJ5UG9zLngpLCB5OiBNYXRoLnJvdW5kKHRoaXMuZW1pc3NhcnlQb3MueSkgfTtcbiAgfVxuXG4gIHByaXZhdGUgbm9ybVRvV29ybGQobng6IG51bWJlciwgbnk6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwUmVjdC54ICsgbnggKiB0aGlzLm1hcFJlY3QudyxcbiAgICAgIHk6IHRoaXMubWFwUmVjdC55ICsgbnkgKiB0aGlzLm1hcFJlY3QuaCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBldmFsRWRnZVBvaW50KGVkZ2U6ICh0eXBlb2YgUk9BRF9FREdFUylbbnVtYmVyXSwgdDogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICBjb25zdCBwMCA9IHRoaXMubm9ybVRvV29ybGQoUFJPVklOQ0VfQllfSURbZWRnZS5mcm9tXS5ueCwgUFJPVklOQ0VfQllfSURbZWRnZS5mcm9tXS5ueSk7XG4gICAgY29uc3QgcDEgPSB0aGlzLm5vcm1Ub1dvcmxkKGVkZ2UuY3gsIGVkZ2UuY3kpO1xuICAgIGNvbnN0IHAyID0gdGhpcy5ub3JtVG9Xb3JsZChQUk9WSU5DRV9CWV9JRFtlZGdlLnRvXS5ueCwgUFJPVklOQ0VfQllfSURbZWRnZS50b10ubnkpO1xuICAgIGNvbnN0IHUgPSAxIC0gdDtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdSAqIHUgKiBwMC54ICsgMiAqIHUgKiB0ICogcDEueCArIHQgKiB0ICogcDIueCxcbiAgICAgIHk6IHUgKiB1ICogcDAueSArIDIgKiB1ICogdCAqIHAxLnkgKyB0ICogdCAqIHAyLnksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0U2NlbmUodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHRleFcgPSAyMDQ4O1xuICAgIGNvbnN0IHRleEggPSAxMDI0O1xuICAgIGNvbnN0IGlzQ29tcGFjdCA9IHZpZXdXIDwgOTAwIHx8IHZpZXdIIDwgNDYwO1xuXG4gICAgLy8gQ292ZXIgdmlld3BvcnQgd2hpbGUgZ3VhcmFudGVlaW5nIHRoZSBwcm92aW5jZSByZWdpb24gKG54IDAuMjIuLjAuNzgsIG55IDAuMTguLjAuODgpIHN0YXlzIGluc2lkZSBzYWZlIGJvdW5kc1xuICAgIGNvbnN0IGNvdmVyU2NhbGUgPSBNYXRoLm1heCh2aWV3VyAvIHRleFcsIHZpZXdIIC8gdGV4SCk7XG4gICAgY29uc3Qgc2FmZUggPSBNYXRoLm1heCgyNDAsIHZpZXdIIC0gKGlzQ29tcGFjdCA/IDkyIDogMTI2KSk7XG4gICAgY29uc3Qgc2FmZVcgPSBNYXRoLm1heCgzMDAsIHZpZXdXIC0gKGlzQ29tcGFjdCA/IDQwIDogODApKTtcbiAgICBjb25zdCBwcm92U3BhblcgPSAwLjU4ICogdGV4VztcbiAgICBjb25zdCBwcm92U3BhbkggPSAwLjcyICogdGV4SDtcbiAgICBjb25zdCBmaXRQcm92U2NhbGUgPSBNYXRoLm1pbihzYWZlVyAvIHByb3ZTcGFuVywgc2FmZUggLyBwcm92U3BhbkgpO1xuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5tYXgoY292ZXJTY2FsZSAqIDAuOTIsIE1hdGgubWluKGNvdmVyU2NhbGUsIGZpdFByb3ZTY2FsZSkpO1xuXG4gICAgY29uc3QgdyA9IHRleFcgKiBzY2FsZTtcbiAgICBjb25zdCBoID0gdGV4SCAqIHNjYWxlO1xuICAgIC8vIENlbnRlciBhcm91bmQgdGhlIHN1YmNvbnRpbmVudCBjZW50ZXIgKG54PTAuNDksIG55PTAuNTEpXG4gICAgbGV0IHggPSB2aWV3VyAqIDAuNDggLSAwLjQ5ICogdztcbiAgICBsZXQgeSA9ICh2aWV3SCArIChpc0NvbXBhY3QgPyAyMCA6IDI0KSkgKiAwLjUgLSAwLjUxICogaDtcblxuICAgIC8vIENsYW1wIHNvIG1hcCBlZGdlcyBkb24ndCBsZWF2ZSBlbXB0eSBvY2VhbiBzdHJpcHMgaWYgYXZvaWRhYmxlXG4gICAgaWYgKHcgPj0gdmlld1cpIHtcbiAgICAgIHggPSBNYXRoLm1pbigwLCBNYXRoLm1heCh2aWV3VyAtIHcsIHgpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgeCA9ICh2aWV3VyAtIHcpICogMC41O1xuICAgIH1cbiAgICBpZiAoaCA+PSB2aWV3SCkge1xuICAgICAgeSA9IE1hdGgubWluKDAsIE1hdGgubWF4KHZpZXdIIC0gaCwgeSkpO1xuICAgIH0gZWxzZSB7XG4gICAgICB5ID0gKHZpZXdIIC0gaCkgKiAwLjU7XG4gICAgfVxuXG4gICAgdGhpcy5tYXBSZWN0ID0geyB4LCB5LCB3LCBoLCBzY2FsZSB9O1xuICAgIHRoaXMubWFwSW1hZ2Uuc2V0UG9zaXRpb24oeCwgeSkuc2V0RGlzcGxheVNpemUodywgaCk7XG5cbiAgICAvLyBSZXBvc2l0aW9uIHByb3ZpbmNlc1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIFBST1ZJTkNFUykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5wcm92aW5jZVZpc3VhbHMuZ2V0KGNmZy5pZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG4gICAgICBjb25zdCBwdCA9IHRoaXMubm9ybVRvV29ybGQoY2ZnLm54LCBjZmcubnkpO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwdC54LCBwdC55KTtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZVByb3ZpbmNlU2NhbGVzKCk7XG4gICAgdGhpcy5kcmF3Um9hZHMoKTtcblxuICAgIC8vIFVwZGF0ZSBlbWlzc2FyeSB0YXJnZXRcbiAgICBjb25zdCBlbUNmZyA9IFBST1ZJTkNFX0JZX0lEW3RoaXMuc2ltLmVtaXNzYXJ5UHJvdmluY2VdO1xuICAgIGNvbnN0IGVtUHQgPSB0aGlzLm5vcm1Ub1dvcmxkKGVtQ2ZnLm54LCBlbUNmZy5ueSk7XG4gICAgdGhpcy5lbWlzc2FyeVRhcmdldC54ID0gZW1QdC54ICsgMzAgKiB0aGlzLmdldE5vZGVTY2FsZSgpO1xuICAgIHRoaXMuZW1pc3NhcnlUYXJnZXQueSA9IGVtUHQueSArIDE2ICogdGhpcy5nZXROb2RlU2NhbGUoKTtcbiAgICBpZiAodGhpcy5lbWlzc2FyeVBvcy54ID09PSAwICYmIHRoaXMuZW1pc3NhcnlQb3MueSA9PT0gMCkge1xuICAgICAgdGhpcy5lbWlzc2FyeVBvcy54ID0gdGhpcy5lbWlzc2FyeVRhcmdldC54O1xuICAgICAgdGhpcy5lbWlzc2FyeVBvcy55ID0gdGhpcy5lbWlzc2FyeVRhcmdldC55O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0Tm9kZVNjYWxlKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIFBoYXNlci5NYXRoLkNsYW1wKHRoaXMubWFwUmVjdC5zY2FsZSAqIDEuNDUsIDAuNjIsIDEuMTIpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQcm92aW5jZVNjYWxlcygpOiB2b2lkIHtcbiAgICBjb25zdCBucyA9IHRoaXMuZ2V0Tm9kZVNjYWxlKCk7XG4gICAgZm9yIChjb25zdCBbLCB2aXNdIG9mIHRoaXMucHJvdmluY2VWaXN1YWxzKSB7XG4gICAgICB2aXMuY2FwaXRhbFNwcml0ZS5zZXRTY2FsZSgwLjI4ICogbnMpO1xuICAgICAgdmlzLnBpbGxhclNwcml0ZS5zZXRTY2FsZSgwLjI0ICogbnMpLnNldFBvc2l0aW9uKC0zNCAqIG5zLCAtMTAgKiBucyk7XG4gICAgICB2aXMuY2xpbmljU3ByaXRlLnNldFNjYWxlKDAuMjIgKiBucykuc2V0UG9zaXRpb24oMzYgKiBucywgMiAqIG5zKTtcbiAgICAgIHZpcy5hY2FkZW15U3ByaXRlLnNldFNjYWxlKDAuMjMgKiBucykuc2V0UG9zaXRpb24oMiAqIG5zLCAtMzggKiBucyk7XG4gICAgICB2aXMuc2VsZWN0UmluZy5zZXRSYWRpdXMoNDggKiBucyk7XG4gICAgICB2aXMuYXVyYVJpbmcuc2V0UmFkaXVzKDQyICogbnMpO1xuICAgICAgdmlzLmhpdFpvbmUuc2V0UmFkaXVzKE1hdGgubWF4KDQ2LCA1NCAqIG5zKSk7XG4gICAgfVxuICAgIHRoaXMuZW1pc3NhcnlTcHJpdGUuc2V0U2NhbGUoMC4yMiAqIG5zKTtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jYXJhdmFucykge1xuICAgICAgYy5zcHJpdGUuc2V0U2NhbGUoMC4xNyAqIG5zKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdSb2FkcygpOiB2b2lkIHtcbiAgICB0aGlzLnJvYWRHcmFwaGljcy5jbGVhcigpO1xuICAgIGNvbnN0IG5zID0gdGhpcy5nZXROb2RlU2NhbGUoKTtcblxuICAgIGZvciAoY29uc3QgZWRnZSBvZiBST0FEX0VER0VTKSB7XG4gICAgICBjb25zdCBmcm9tTHZsID0gdGhpcy5zaW0ucHJvdmluY2VzW2VkZ2UuZnJvbV0ubGV2ZWxzLnJvYWRzO1xuICAgICAgY29uc3QgdG9MdmwgPSB0aGlzLnNpbS5wcm92aW5jZXNbZWRnZS50b10ubGV2ZWxzLnJvYWRzO1xuICAgICAgY29uc3Qgcm9hZFRpZXIgPSBNYXRoLm1pbigzLCBNYXRoLmZsb29yKChmcm9tTHZsICsgdG9MdmwgKyAxKSAvIDIpKTtcblxuICAgICAgLy8gT3V0ZXIgd2FybSBzaGFkb3dcbiAgICAgIHRoaXMucm9hZEdyYXBoaWNzLmxpbmVTdHlsZSgoZWRnZS5pc0dyYW5kVHJ1bmsgPyA2LjUgOiA0LjUpICogbnMgKyByb2FkVGllciAqIDEuMywgMHg1YzM2MTQsIDAuNDUpO1xuICAgICAgdGhpcy5zdHJva2VRdWFkcmF0aWMoZWRnZSk7XG5cbiAgICAgIC8vIElubmVyIG9jaHJlL2dvbGQgaGlnaHdheVxuICAgICAgY29uc3Qgcm9hZENvbG9yID0gcm9hZFRpZXIgPj0gMiA/IDB4ZmZjYjY2IDogZWRnZS5pc0dyYW5kVHJ1bmsgPyAweGU1YTQ0NiA6IDB4Yzc4ZDRlO1xuICAgICAgdGhpcy5yb2FkR3JhcGhpY3MubGluZVN0eWxlKChlZGdlLmlzR3JhbmRUcnVuayA/IDMuNSA6IDIuMykgKiBucyArIHJvYWRUaWVyICogMC44LCByb2FkQ29sb3IsIDAuOSk7XG4gICAgICB0aGlzLnN0cm9rZVF1YWRyYXRpYyhlZGdlKTtcblxuICAgICAgLy8gU2hhZGVkIGJhbnlhbiB0cmVlIGRvdHMgYWxvbmcgdXBncmFkZWQgcm9hZHNcbiAgICAgIGlmIChyb2FkVGllciA+PSAxKSB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gNiArIHJvYWRUaWVyICogMjtcbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgY29uc3QgdCA9IGkgLyBzdGVwcztcbiAgICAgICAgICBjb25zdCBwdCA9IHRoaXMuZXZhbEVkZ2VQb2ludChlZGdlLCB0KTtcbiAgICAgICAgICBjb25zdCBvZmZzZXQgPSAoaSAlIDIgPT09IDAgPyAxIDogLTEpICogKDguNSAqIG5zKTtcbiAgICAgICAgICB0aGlzLnJvYWRHcmFwaGljcy5maWxsU3R5bGUoMHgyZjZiM2MsIDAuODIpO1xuICAgICAgICAgIHRoaXMucm9hZEdyYXBoaWNzLmZpbGxDaXJjbGUocHQueCArIG9mZnNldCAqIDAuNSwgcHQueSArIG9mZnNldCwgKDMuMiArIHJvYWRUaWVyICogMC41KSAqIG5zKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Ryb2tlUXVhZHJhdGljKGVkZ2U6ICh0eXBlb2YgUk9BRF9FREdFUylbbnVtYmVyXSk6IHZvaWQge1xuICAgIHRoaXMucm9hZEdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgIGNvbnN0IHN0ZXBzID0gMjI7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLmV2YWxFZGdlUG9pbnQoZWRnZSwgaSAvIHN0ZXBzKTtcbiAgICAgIGlmIChpID09PSAwKSB0aGlzLnJvYWRHcmFwaGljcy5tb3ZlVG8ocHQueCwgcHQueSk7XG4gICAgICBlbHNlIHRoaXMucm9hZEdyYXBoaWNzLmxpbmVUbyhwdC54LCBwdC55KTtcbiAgICB9XG4gICAgdGhpcy5yb2FkR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICB9XG5cbiAgcHVibGljIHN5bmNGcm9tU2ltKCk6IHZvaWQge1xuICAgIGNvbnN0IG5zID0gdGhpcy5nZXROb2RlU2NhbGUoKTtcbiAgICB0aGlzLmRyYXdSb2FkcygpO1xuXG4gICAgZm9yIChjb25zdCBjZmcgb2YgUFJPVklOQ0VTKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnByb3ZpbmNlVmlzdWFscy5nZXQoY2ZnLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnNpbS5wcm92aW5jZXNbY2ZnLmlkXTtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSB0aGlzLnNpbS5zZWxlY3RlZFByb3ZpbmNlID09PSBjZmcuaWQ7XG5cbiAgICAgIHZpcy5zZWxlY3RSaW5nLnNldFZpc2libGUoaXNTZWxlY3RlZCk7XG4gICAgICB2aXMucGlsbGFyU3ByaXRlLnNldFZpc2libGUocC5sZXZlbHMuZWRpY3RzID4gMCk7XG4gICAgICB2aXMuY2xpbmljU3ByaXRlLnNldFZpc2libGUocC5sZXZlbHMuY2xpbmljcyA+IDApO1xuICAgICAgdmlzLmFjYWRlbXlTcHJpdGUuc2V0VmlzaWJsZShwLmxldmVscy5hY2FkZW15ID4gMCk7XG5cbiAgICAgIC8vIEF1cmEgY29sb3IgcmVmbGVjdHMgc3RhYmlsaXR5IG9yIEd1cHRhIGFjYWRlbXkgc2hpbW1lclxuICAgICAgaWYgKHAubGV2ZWxzLmFjYWRlbXkgPiAwKSB7XG4gICAgICAgIHZpcy5hdXJhUmluZy5zZXRGaWxsU3R5bGUoMHgyNDljYTEsIDAuMjIpO1xuICAgICAgICB2aXMuYXVyYVJpbmcuc2V0U3Ryb2tlU3R5bGUoMi41LCAweDc5ZTJlNiwgMC44KTtcbiAgICAgIH0gZWxzZSBpZiAocC5zdGFiaWxpdHkgPCAzNSkge1xuICAgICAgICB2aXMuYXVyYVJpbmcuc2V0RmlsbFN0eWxlKDB4YjUzODJhLCAwLjIyKTtcbiAgICAgICAgdmlzLmF1cmFSaW5nLnNldFN0cm9rZVN0eWxlKDIsIDB4ZTg2NDU0LCAwLjc1KTtcbiAgICAgIH0gZWxzZSBpZiAocC5sZXZlbHMuZWRpY3RzID4gMCkge1xuICAgICAgICB2aXMuYXVyYVJpbmcuc2V0RmlsbFN0eWxlKDB4ZmZiMzM4LCAwLjE2KTtcbiAgICAgICAgdmlzLmF1cmFSaW5nLnNldFN0cm9rZVN0eWxlKDIsIDB4ZmZkMzdhLCAwLjY1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5hdXJhUmluZy5zZXRGaWxsU3R5bGUoMHhjNThiMzIsIDAuMSk7XG4gICAgICAgIHZpcy5hdXJhUmluZy5zZXRTdHJva2VTdHlsZSgxLjUsIDB4ZTJjNzk5LCAwLjM1KTtcbiAgICAgIH1cblxuICAgICAgLy8gTmFtZXBsYXRlIGJhY2tncm91bmRcbiAgICAgIHZpcy5uYW1lUGxhdGVCZy5jbGVhcigpO1xuICAgICAgY29uc3QgcGxhdGVXID0gTWF0aC5tYXgoMTEwLCB2aXMubmFtZVRleHQud2lkdGggKyAyNik7XG4gICAgICB2aXMubmFtZVBsYXRlQmcuZmlsbFN0eWxlKDB4MjYxNjBiLCAwLjg2KTtcbiAgICAgIHZpcy5uYW1lUGxhdGVCZy5maWxsUm91bmRlZFJlY3QoLXBsYXRlVyAqIDAuNSwgMjIsIHBsYXRlVywgMzEsIDcpO1xuICAgICAgdmlzLm5hbWVQbGF0ZUJnLmxpbmVTdHlsZSgxLjQsIGlzU2VsZWN0ZWQgPyAweGZmY2M1YyA6IDB4YzU4YjMyLCAwLjkpO1xuICAgICAgdmlzLm5hbWVQbGF0ZUJnLnN0cm9rZVJvdW5kZWRSZWN0KC1wbGF0ZVcgKiAwLjUsIDIyLCBwbGF0ZVcsIDMxLCA3KTtcblxuICAgICAgLy8gU3RhYmlsaXR5IG1pbmktYmFyXG4gICAgICBjb25zdCByYXRpbyA9IFBoYXNlci5NYXRoLkNsYW1wKHAuc3RhYmlsaXR5IC8gMTAwLCAwLCAxKTtcbiAgICAgIGNvbnN0IGJhckNvbG9yID0gcC5zdGFiaWxpdHkgPj0gNzUgPyAweDI0OWNhMSA6IHAuc3RhYmlsaXR5ID49IDQ1ID8gMHhlNjhhMWUgOiAweGM4NDMzMztcbiAgICAgIHZpcy5zdGFiQmFyRmlsbC5zZXRGaWxsU3R5bGUoYmFyQ29sb3IsIDEpO1xuICAgICAgdmlzLnN0YWJCYXJGaWxsLndpZHRoID0gTWF0aC5tYXgoMiwgNTIgKiByYXRpbyk7XG4gICAgICB2aXMuc3RhYkxhYmVsLnNldFRleHQoYCR7cC5zdGFiaWxpdHl9JWApO1xuICAgICAgdmlzLnN0YWJMYWJlbC5zZXRDb2xvcihwLnN0YWJpbGl0eSA8IDM1ID8gJyNmZjk2ODgnIDogcC5zdGFiaWxpdHkgPj0gNzUgPyAnIzhmZjJmMicgOiAnI2ZmZGY5NicpO1xuICAgIH1cblxuICAgIC8vIE1vdmUgZW1pc3NhcnkgdGFyZ2V0IHRvIGFjdGl2ZSBwcm92aW5jZVxuICAgIGNvbnN0IGVtQ2ZnID0gUFJPVklOQ0VfQllfSURbdGhpcy5zaW0uZW1pc3NhcnlQcm92aW5jZV07XG4gICAgY29uc3QgZW1QdCA9IHRoaXMubm9ybVRvV29ybGQoZW1DZmcubngsIGVtQ2ZnLm55KTtcbiAgICB0aGlzLmVtaXNzYXJ5VGFyZ2V0LnggPSBlbVB0LnggKyAzMCAqIG5zO1xuICAgIHRoaXMuZW1pc3NhcnlUYXJnZXQueSA9IGVtUHQueSArIDE2ICogbnM7XG4gIH1cblxuICBwcml2YXRlIHBsYXlJbnZlc3RtZW50RWZmZWN0KGlkOiBQcm92aW5jZUlkLCBrZXk6IEludmVzdG1lbnRLZXkpOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBQUk9WSU5DRV9CWV9JRFtpZF07XG4gICAgY29uc3QgcHQgPSB0aGlzLm5vcm1Ub1dvcmxkKGNmZy5ueCwgY2ZnLm55KTtcblxuICAgIGNvbnN0IGNvbG9yID0ga2V5ID09PSAnYWNhZGVteScgPyAweDQ1ZDZkYyA6IGtleSA9PT0gJ2VkaWN0cycgPyAweGZmYzg0ZCA6IDB4ZjVhNjM4O1xuICAgIGNvbnN0IHJpcHBsZSA9IHRoaXMuYWRkLmNpcmNsZShwdC54LCBwdC55LCAxOCwgY29sb3IsIDAuMjgpLnNldERlcHRoKDIyKTtcbiAgICByaXBwbGUuc2V0U3Ryb2tlU3R5bGUoMywgY29sb3IsIDAuOTUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiByaXBwbGUsXG4gICAgICByYWRpdXM6IGtleSA9PT0gJ2VkaWN0cycgPyAxMzAgOiA3NSxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IGtleSA9PT0gJ2VkaWN0cycgPyA3NTAgOiA0ODAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaXBwbGUuZGVzdHJveSgpLFxuICAgIH0pO1xuXG4gICAgY29uc3QgbGFiZWwgPVxuICAgICAga2V5ID09PSAnZWRpY3RzJ1xuICAgICAgICA/ICdQaWxsYXIgRWRpY3QgQ2FydmVkISdcbiAgICAgICAgOiBrZXkgPT09ICdhY2FkZW15J1xuICAgICAgICAgID8gJ0d1cHRhIEFjYWRlbXkgRm91bmRlZCEnXG4gICAgICAgICAgOiBrZXkgPT09ICdjbGluaWNzJ1xuICAgICAgICAgICAgPyAnK0NsaW5pYyBTdGFiaWxpdHknXG4gICAgICAgICAgICA6ICcrU2hhZGVkIEhpZ2h3YXknO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQocHQueCwgcHQueSAtIDM4LCBsYWJlbCwga2V5ID09PSAnYWNhZGVteScgPyAnIzhmZjZmYScgOiAnI2ZmZTM5NCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5U2Vhc29uVHJpYnV0ZVBvcHVwcyh0b3RhbFRyaWJ1dGU6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIFBST1ZJTkNFUykge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLm5vcm1Ub1dvcmxkKGNmZy5ueCwgY2ZnLm55KTtcbiAgICAgIGNvbnN0IHRyaWIgPSB0aGlzLnNpbS5nZXRQcm92aW5jZVRyaWJ1dGUoY2ZnLmlkKTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQocHQueCwgcHQueSAtIDI2LCBgKyR7dHJpYn1nYCwgJyNmZmQ4NmInKTtcbiAgICB9XG4gICAgaWYgKHRvdGFsVHJpYnV0ZSA+IDApIHtcbiAgICAgIGNvbnN0IG1hZyA9IHRoaXMubm9ybVRvV29ybGQoUFJPVklOQ0VfQllfSUQubWFnYWRoYS5ueCwgUFJPVklOQ0VfQllfSUQubWFnYWRoYS5ueSk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KG1hZy54LCBtYWcueSAtIDU0LCBgUmVhbG0gKyR7dG90YWxUcmlidXRlfSBHb2xkYCwgJyNmZmYyYzInKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzI2MTQwNicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDI4KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0LFxuICAgICAgeTogeSAtIDM0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTE1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJXZWF0aGVyQW5kTW90ZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMucmFpbkdyYXBoaWNzLmNsZWFyKCk7XG4gICAgdGhpcy5hbWJpZW50UGFydGljbGVzR3JhcGhpY3MuY2xlYXIoKTtcblxuICAgIGNvbnN0IHZpZXdXID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aWV3SCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgaWYgKHRoaXMuc2ltLmdldFNlYXNvbigpID09PSAnTW9uc29vbicpIHtcbiAgICAgIHRoaXMucmFpbkdyYXBoaWNzLmZpbGxTdHlsZSgweDEwNDQ0ZCwgMC4xNik7XG4gICAgICB0aGlzLnJhaW5HcmFwaGljcy5maWxsUmVjdCgwLCAwLCB2aWV3Vywgdmlld0gpO1xuICAgICAgdGhpcy5yYWluR3JhcGhpY3MubGluZVN0eWxlKDEuNCwgMHg5Y2U4ZWUsIDAuNTIpO1xuICAgICAgZm9yIChjb25zdCBkcm9wIG9mIHRoaXMucmFpbmRyb3BzKSB7XG4gICAgICAgIGRyb3AueCAtPSBkcm9wLnNwZWVkICogMC4yNSAqIGR0O1xuICAgICAgICBkcm9wLnkgKz0gZHJvcC5zcGVlZCAqIGR0O1xuICAgICAgICBpZiAoZHJvcC55ID4gdmlld0ggKyAyMCkge1xuICAgICAgICAgIGRyb3AueSA9IC0yMDtcbiAgICAgICAgICBkcm9wLnggPSBNYXRoLnJhbmRvbSgpICogKHZpZXdXICsgMTYwKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZHJvcC54IDwgLTIwKSB7XG4gICAgICAgICAgZHJvcC54ID0gdmlld1cgKyAyMDtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJhaW5HcmFwaGljcy5saW5lQmV0d2Vlbihkcm9wLngsIGRyb3AueSwgZHJvcC54IC0gZHJvcC5sZW4gKiAwLjI1LCBkcm9wLnkgKyBkcm9wLmxlbik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gR2VudGxlIHN1bmxpdCBnb2xkZW4gZHVzdCBtb3RlcyAocmljaGVyIGluIEVyYSBJSUkgR29sZGVuIEFnZSlcbiAgICBjb25zdCBtb3RlQ291bnQgPSB0aGlzLnNpbS5lcmEgPT09IDMgPyB0aGlzLmdvbGRNb3Rlcy5sZW5ndGggOiAxMjtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG1vdGVDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBtID0gdGhpcy5nb2xkTW90ZXNbaV07XG4gICAgICBtLnggKz0gbS52eCAqIGR0O1xuICAgICAgbS55ICs9IG0udnkgKiBkdDtcbiAgICAgIGlmIChtLnkgPCAtMTApIHtcbiAgICAgICAgbS55ID0gdmlld0ggKyAxMDtcbiAgICAgICAgbS54ID0gTWF0aC5yYW5kb20oKSAqIHZpZXdXO1xuICAgICAgfVxuICAgICAgaWYgKG0ueCA8IC0xMCkgbS54ID0gdmlld1cgKyAxMDtcbiAgICAgIGlmIChtLnggPiB2aWV3VyArIDEwKSBtLnggPSAtMTA7XG4gICAgICBjb25zdCBjb2xvciA9IHRoaXMuc2ltLmVyYSA9PT0gMyAmJiBpICUgMyA9PT0gMCA/IDB4N2VmMGY1IDogMHhmZmQ2N2E7XG4gICAgICB0aGlzLmFtYmllbnRQYXJ0aWNsZXNHcmFwaGljcy5maWxsU3R5bGUoY29sb3IsIG0uYWxwaGEpO1xuICAgICAgdGhpcy5hbWJpZW50UGFydGljbGVzR3JhcGhpY3MuZmlsbENpcmNsZShtLngsIG0ueSwgbS5yKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgRVJBX0lORk8sXG4gIEhJU1RPUklDQUxfRElTUEFUQ0hFUyxcbiAgSU5WRVNUTUVOVFMsXG4gIE1PTlNPT05fR0FNQkxFX0NPU1QsXG4gIFBST1ZJTkNFX0JZX0lELFxuICBQUk9WSU5DRVMsXG4gIFJPQURfRURHRVMsXG4gIFNFQVNPTlMsXG4gIFZJQ1RPUllfQUNBREVNSUVTX1JFUVVJUkVELFxuICBWSUNUT1JZX01JTl9TVEFCSUxJVFksXG59IGZyb20gJy4uL2RhdGEvcmVhbG1EYXRhJztcbmltcG9ydCB7XG4gIEVyYUlkLFxuICBHYW1lU2NyZWVuLFxuICBJbnZlc3RtZW50S2V5LFxuICBNb25zb29uT3V0Y29tZSxcbiAgUHJvdmluY2VJZCxcbiAgUHJvdmluY2VTdGF0ZSxcbiAgU2F2ZVBheWxvYWQsXG4gIFNlYXNvbixcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlZDogW107XG4gIHByb3ZpbmNlU2VsZWN0ZWQ6IFtpZDogUHJvdmluY2VJZCB8IG51bGxdO1xuICBpbnZlc3RlZDogW3BheWxvYWQ6IHsgcHJvdmluY2VJZDogUHJvdmluY2VJZDsga2V5OiBJbnZlc3RtZW50S2V5OyBsZXZlbDogbnVtYmVyOyBjb3N0OiBudW1iZXIgfV07XG4gIHNlYXNvbkFkdmFuY2VkOiBbcGF5bG9hZDogeyBzZWFzb246IFNlYXNvbjsgeWVhcjogbnVtYmVyOyB0cmlidXRlQ29sbGVjdGVkOiBudW1iZXIgfV07XG4gIG1vbnNvb25Qcm9tcHQ6IFtvZGRzUGVyY2VudDogbnVtYmVyXTtcbiAgbW9uc29vblJlc29sdmVkOiBbb3V0Y29tZTogTW9uc29vbk91dGNvbWVdO1xuICBlcmFVbmxvY2tlZDogW2VyYTogRXJhSWRdO1xuICBjaHJvbmljbGU6IFt0ZXh0OiBzdHJpbmddO1xuICBnYW1lRW5kZWQ6IFtyZXN1bHQ6ICd2aWN0b3J5JyB8ICdnYW1lb3ZlciddO1xufVxuXG5leHBvcnQgY2xhc3MgUmVhbG1TaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwdWJsaWMgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcHVibGljIHR1cm4gPSAxO1xuICBwdWJsaWMgeWVhciA9IDE7XG4gIHB1YmxpYyBzZWFzb25JbmRleCA9IDA7IC8vIDA6IFNwcmluZywgMTogTW9uc29vbiwgMjogSGFydmVzdCwgMzogV2ludGVyXG4gIHB1YmxpYyByZXZlbnVlID0gMTM1O1xuICBwdWJsaWMgdG90YWxUcmlidXRlID0gMDtcbiAgcHVibGljIGVyYTogRXJhSWQgPSAxO1xuICBwdWJsaWMgcHJvdmluY2VzOiBSZWNvcmQ8UHJvdmluY2VJZCwgUHJvdmluY2VTdGF0ZT47XG4gIHB1YmxpYyBzZWxlY3RlZFByb3ZpbmNlOiBQcm92aW5jZUlkIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBtb25zb29uUGVuZGluZyA9IGZhbHNlO1xuICBwdWJsaWMgbGFzdENocm9uaWNsZSA9XG4gICAgJ0VtcGVyb3IgQXNob2thIHNlbmRzIHlvdSBmb3J0aCBhbG9uZyB0aGUgR3JhbmQgVHJ1bmsgUm9hZC4gU2VsZWN0IEthbGluZ2Egb3IgYW55IHByb3ZpbmNlIHRvIGJlZ2luIHdlbGZhcmUgd29ya3MuJztcbiAgcHVibGljIGVtaXNzYXJ5UHJvdmluY2U6IFByb3ZpbmNlSWQgPSAnbWFnYWRoYSc7XG5cbiAgcHJpdmF0ZSBybmdTdGF0ZSA9IDEzMzc7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnByb3ZpbmNlcyA9IHRoaXMuY3JlYXRlSW5pdGlhbFByb3ZpbmNlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsUHJvdmluY2VzKCk6IFJlY29yZDxQcm92aW5jZUlkLCBQcm92aW5jZVN0YXRlPiB7XG4gICAgY29uc3QgbWFwID0ge30gYXMgUmVjb3JkPFByb3ZpbmNlSWQsIFByb3ZpbmNlU3RhdGU+O1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIFBST1ZJTkNFUykge1xuICAgICAgbWFwW2NmZy5pZF0gPSB7XG4gICAgICAgIGlkOiBjZmcuaWQsXG4gICAgICAgIHN0YWJpbGl0eTogY2ZnLmluaXRpYWxTdGFiaWxpdHksXG4gICAgICAgIGxldmVsczogeyAuLi5jZmcuaW5pdGlhbExldmVscyB9LFxuICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIG1hcDtcbiAgfVxuXG4gIHByaXZhdGUgbmV4dFJhbmRvbSgpOiBudW1iZXIge1xuICAgIC8vIERldGVybWluaXN0aWMgTENHIG1peGVkIHdpdGggdHVybiAmIHJldmVudWUgZm9yIGZhaXIgdmFyaWV0eVxuICAgIHRoaXMucm5nU3RhdGUgPSAodGhpcy5ybmdTdGF0ZSAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ybmdTdGF0ZSAvIDB4ZmZmZmZmZmY7XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudHVybiA9IDE7XG4gICAgdGhpcy55ZWFyID0gMTtcbiAgICB0aGlzLnNlYXNvbkluZGV4ID0gMDtcbiAgICB0aGlzLnJldmVudWUgPSAxMzU7XG4gICAgdGhpcy50b3RhbFRyaWJ1dGUgPSAwO1xuICAgIHRoaXMuZXJhID0gMTtcbiAgICB0aGlzLnByb3ZpbmNlcyA9IHRoaXMuY3JlYXRlSW5pdGlhbFByb3ZpbmNlcygpO1xuICAgIHRoaXMuc2VsZWN0ZWRQcm92aW5jZSA9ICdrYWxpbmdhJztcbiAgICB0aGlzLmVtaXNzYXJ5UHJvdmluY2UgPSAna2FsaW5nYSc7XG4gICAgdGhpcy5tb25zb29uUGVuZGluZyA9IGZhbHNlO1xuICAgIHRoaXMucm5nU3RhdGUgPSAoRGF0ZS5ub3coKSAmIDB4ZmZmZmZmKSB8fCA0MjQyO1xuICAgIHRoaXMubGFzdENocm9uaWNsZSA9XG4gICAgICAnUG9zdC1LYWxpbmdhIFBpdm90OiBLYWxpbmdhIHN1ZmZlcnMgZnJvbSB3YXJcdTIwMTlzIGFmdGVybWF0aC4gQnVpbGQgQ2xpbmljcyAmIGNhcnZlIFNhbmRzdG9uZSBQaWxsYXIgRWRpY3RzIHRvIGhlYWwgdGhlIHJlYWxtLic7XG4gICAgdGhpcy5lbWl0KCdwcm92aW5jZVNlbGVjdGVkJywgdGhpcy5zZWxlY3RlZFByb3ZpbmNlKTtcbiAgICB0aGlzLmVtaXQoJ2Nocm9uaWNsZScsIHRoaXMubGFzdENocm9uaWNsZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBoeWRyYXRlRnJvbVNhdmUocmF3OiBTYXZlUGF5bG9hZCk6IHZvaWQge1xuICAgIGNvbnN0IGZyZXNoID0gdGhpcy5jcmVhdGVJbml0aWFsUHJvdmluY2VzKCk7XG4gICAgZm9yIChjb25zdCBjZmcgb2YgUFJPVklOQ0VTKSB7XG4gICAgICBjb25zdCBzYXZlZFByb3YgPSByYXcucHJvdmluY2VzPy5bY2ZnLmlkXTtcbiAgICAgIGlmIChzYXZlZFByb3YgJiYgdHlwZW9mIHNhdmVkUHJvdiA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgZnJlc2hbY2ZnLmlkXSA9IHtcbiAgICAgICAgICBpZDogY2ZnLmlkLFxuICAgICAgICAgIHN0YWJpbGl0eTogTnVtYmVyLmlzRmluaXRlKHNhdmVkUHJvdi5zdGFiaWxpdHkpXG4gICAgICAgICAgICA/IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZChzYXZlZFByb3Yuc3RhYmlsaXR5KSkpXG4gICAgICAgICAgICA6IGNmZy5pbml0aWFsU3RhYmlsaXR5LFxuICAgICAgICAgIGxldmVsczoge1xuICAgICAgICAgICAgcm9hZHM6IE51bWJlci5pc0Zpbml0ZShzYXZlZFByb3YubGV2ZWxzPy5yb2FkcykgPyBNYXRoLm1heCgwLCBNYXRoLm1pbigzLCBzYXZlZFByb3YubGV2ZWxzLnJvYWRzKSkgOiBjZmcuaW5pdGlhbExldmVscy5yb2FkcyxcbiAgICAgICAgICAgIGNsaW5pY3M6IE51bWJlci5pc0Zpbml0ZShzYXZlZFByb3YubGV2ZWxzPy5jbGluaWNzKSA/IE1hdGgubWF4KDAsIE1hdGgubWluKDMsIHNhdmVkUHJvdi5sZXZlbHMuY2xpbmljcykpIDogY2ZnLmluaXRpYWxMZXZlbHMuY2xpbmljcyxcbiAgICAgICAgICAgIGVkaWN0czogTnVtYmVyLmlzRmluaXRlKHNhdmVkUHJvdi5sZXZlbHM/LmVkaWN0cykgPyBNYXRoLm1heCgwLCBNYXRoLm1pbigzLCBzYXZlZFByb3YubGV2ZWxzLmVkaWN0cykpIDogY2ZnLmluaXRpYWxMZXZlbHMuZWRpY3RzLFxuICAgICAgICAgICAgYWNhZGVteTogTnVtYmVyLmlzRmluaXRlKHNhdmVkUHJvdi5sZXZlbHM/LmFjYWRlbXkpID8gTWF0aC5tYXgoMCwgTWF0aC5taW4oMiwgc2F2ZWRQcm92LmxldmVscy5hY2FkZW15KSkgOiBjZmcuaW5pdGlhbExldmVscy5hY2FkZW15LFxuICAgICAgICAgIH0sXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMucHJvdmluY2VzID0gZnJlc2g7XG4gICAgdGhpcy50dXJuID0gTnVtYmVyLmlzRmluaXRlKHJhdy50dXJuKSAmJiByYXcudHVybiA+PSAxID8gcmF3LnR1cm4gOiAxO1xuICAgIHRoaXMueWVhciA9IE51bWJlci5pc0Zpbml0ZShyYXcueWVhcikgJiYgcmF3LnllYXIgPj0gMSA/IHJhdy55ZWFyIDogMTtcbiAgICB0aGlzLnNlYXNvbkluZGV4ID0gTnVtYmVyLmlzRmluaXRlKHJhdy5zZWFzb25JbmRleCkgPyAoKHJhdy5zZWFzb25JbmRleCAlIDQpICsgNCkgJSA0IDogMDtcbiAgICB0aGlzLnJldmVudWUgPSBOdW1iZXIuaXNGaW5pdGUocmF3LnJldmVudWUpID8gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChyYXcucmV2ZW51ZSkpIDogMTM1O1xuICAgIHRoaXMudG90YWxUcmlidXRlID0gTnVtYmVyLmlzRmluaXRlKHJhdy50b3RhbFRyaWJ1dGUpID8gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChyYXcudG90YWxUcmlidXRlKSkgOiAwO1xuICAgIHRoaXMuZXJhID0gcmF3LmVyYSA9PT0gMSB8fCByYXcuZXJhID09PSAyIHx8IHJhdy5lcmEgPT09IDMgPyByYXcuZXJhIDogMTtcbiAgICB0aGlzLnNlbGVjdGVkUHJvdmluY2UgPSByYXcuc2VsZWN0ZWRQcm92aW5jZSAmJiBQUk9WSU5DRV9CWV9JRFtyYXcuc2VsZWN0ZWRQcm92aW5jZV0gPyByYXcuc2VsZWN0ZWRQcm92aW5jZSA6ICdtYWdhZGhhJztcbiAgICB0aGlzLmVtaXNzYXJ5UHJvdmluY2UgPSB0aGlzLnNlbGVjdGVkUHJvdmluY2U7XG4gICAgdGhpcy5tb25zb29uUGVuZGluZyA9IEJvb2xlYW4ocmF3Lm1vbnNvb25QZW5kaW5nKTtcbiAgICB0aGlzLmxhc3RDaHJvbmljbGUgPSB0eXBlb2YgcmF3Lmxhc3RDaHJvbmljbGUgPT09ICdzdHJpbmcnICYmIHJhdy5sYXN0Q2hyb25pY2xlLmxlbmd0aCA+IDBcbiAgICAgID8gcmF3Lmxhc3RDaHJvbmljbGVcbiAgICAgIDogJ1lvdXIgZW1pc3NhcnkgcmVzdW1lcyBnb3Zlcm5hbmNlIGFsb25nIHRoZSBHcmFuZCBUcnVuayBSb2FkLic7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5lbWl0KCdwcm92aW5jZVNlbGVjdGVkJywgdGhpcy5zZWxlY3RlZFByb3ZpbmNlKTtcbiAgICB0aGlzLmVtaXQoJ2Nocm9uaWNsZScsIHRoaXMubGFzdENocm9uaWNsZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICBpZiAodGhpcy5tb25zb29uUGVuZGluZykge1xuICAgICAgdGhpcy5lbWl0KCdtb25zb29uUHJvbXB0JywgdGhpcy5nZXRNb25zb29uU3VjY2Vzc09kZHNQZXJjZW50KCkpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0b1NhdmVQYXlsb2FkKCk6IFNhdmVQYXlsb2FkIHtcbiAgICBjb25zdCBwcm92Q29weSA9IHt9IGFzIFJlY29yZDxQcm92aW5jZUlkLCBQcm92aW5jZVN0YXRlPjtcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBQUk9WSU5DRVMpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnByb3ZpbmNlc1tjZmcuaWRdO1xuICAgICAgcHJvdkNvcHlbY2ZnLmlkXSA9IHtcbiAgICAgICAgaWQ6IHAuaWQsXG4gICAgICAgIHN0YWJpbGl0eTogcC5zdGFiaWxpdHksXG4gICAgICAgIGxldmVsczogeyAuLi5wLmxldmVscyB9LFxuICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgICB0dXJuOiB0aGlzLnR1cm4sXG4gICAgICB5ZWFyOiB0aGlzLnllYXIsXG4gICAgICBzZWFzb25JbmRleDogdGhpcy5zZWFzb25JbmRleCxcbiAgICAgIHJldmVudWU6IHRoaXMucmV2ZW51ZSxcbiAgICAgIHRvdGFsVHJpYnV0ZTogdGhpcy50b3RhbFRyaWJ1dGUsXG4gICAgICBlcmE6IHRoaXMuZXJhLFxuICAgICAgcHJvdmluY2VzOiBwcm92Q29weSxcbiAgICAgIHNlbGVjdGVkUHJvdmluY2U6IHRoaXMuc2VsZWN0ZWRQcm92aW5jZSxcbiAgICAgIG1vbnNvb25QZW5kaW5nOiB0aGlzLm1vbnNvb25QZW5kaW5nLFxuICAgICAgbGFzdENocm9uaWNsZTogdGhpcy5sYXN0Q2hyb25pY2xlLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0U2Vhc29uKCk6IFNlYXNvbiB7XG4gICAgcmV0dXJuIFNFQVNPTlNbdGhpcy5zZWFzb25JbmRleF07XG4gIH1cblxuICBwdWJsaWMgZ2V0QXZlcmFnZVN0YWJpbGl0eSgpOiBudW1iZXIge1xuICAgIGxldCBzdW0gPSAwO1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIFBST1ZJTkNFUykge1xuICAgICAgc3VtICs9IHRoaXMucHJvdmluY2VzW2NmZy5pZF0uc3RhYmlsaXR5O1xuICAgIH1cbiAgICByZXR1cm4gTWF0aC5yb3VuZChzdW0gLyBQUk9WSU5DRVMubGVuZ3RoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRUb3RhbExldmVsKGtleTogSW52ZXN0bWVudEtleSk6IG51bWJlciB7XG4gICAgbGV0IHRvdGFsID0gMDtcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBQUk9WSU5DRVMpIHtcbiAgICAgIHRvdGFsICs9IHRoaXMucHJvdmluY2VzW2NmZy5pZF0ubGV2ZWxzW2tleV07XG4gICAgfVxuICAgIHJldHVybiB0b3RhbDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTdGFibGVQcm92aW5jZUNvdW50KCk6IG51bWJlciB7XG4gICAgbGV0IGNvdW50ID0gMDtcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBQUk9WSU5DRVMpIHtcbiAgICAgIGlmICh0aGlzLnByb3ZpbmNlc1tjZmcuaWRdLnN0YWJpbGl0eSA+PSBWSUNUT1JZX01JTl9TVEFCSUxJVFkpIHtcbiAgICAgICAgY291bnQrKztcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGNvdW50O1xuICB9XG5cbiAgcHVibGljIGdldFNjb3JlKCk6IG51bWJlciB7XG4gICAgY29uc3QgYXZnU3RhYiA9IHRoaXMuZ2V0QXZlcmFnZVN0YWJpbGl0eSgpO1xuICAgIGNvbnN0IGFjYWRlbWllcyA9IHRoaXMuZ2V0VG90YWxMZXZlbCgnYWNhZGVteScpO1xuICAgIGNvbnN0IGVkaWN0cyA9IHRoaXMuZ2V0VG90YWxMZXZlbCgnZWRpY3RzJyk7XG4gICAgY29uc3Qgcm9hZHMgPSB0aGlzLmdldFRvdGFsTGV2ZWwoJ3JvYWRzJyk7XG4gICAgY29uc3QgY2xpbmljcyA9IHRoaXMuZ2V0VG90YWxMZXZlbCgnY2xpbmljcycpO1xuICAgIHJldHVybiBNYXRoLnJvdW5kKFxuICAgICAgdGhpcy50b3RhbFRyaWJ1dGUgKyBhdmdTdGFiICogOCArIGFjYWRlbWllcyAqIDI1MCArIGVkaWN0cyAqIDkwICsgKHJvYWRzICsgY2xpbmljcykgKiA1NSxcbiAgICApO1xuICB9XG5cbiAgcHVibGljIGdldFByb3ZpbmNlVHJpYnV0ZShpZDogUHJvdmluY2VJZCk6IG51bWJlciB7XG4gICAgY29uc3QgY2ZnID0gUFJPVklOQ0VfQllfSURbaWRdO1xuICAgIGNvbnN0IHAgPSB0aGlzLnByb3ZpbmNlc1tpZF07XG4gICAgbGV0IHJhdyA9IGNmZy5iYXNlVHJpYnV0ZTtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBbJ3JvYWRzJywgJ2NsaW5pY3MnLCAnZWRpY3RzJywgJ2FjYWRlbXknXSBhcyBJbnZlc3RtZW50S2V5W10pIHtcbiAgICAgIGNvbnN0IGx2bCA9IHAubGV2ZWxzW2tleV07XG4gICAgICBpZiAobHZsID4gMCkge1xuICAgICAgICByYXcgKz0gSU5WRVNUTUVOVFNba2V5XS50cmlidXRlQm9udXNbbHZsIC0gMV07XG4gICAgICB9XG4gICAgfVxuICAgIC8vIFJvYWQgbmV0d29yayBib251cyBmcm9tIGNvbm5lY3RlZCBuZWlnaGJvcnMgdGhhdCBhbHNvIGhhdmUgcm9hZHNcbiAgICBsZXQgY29ubmVjdGVkUm9hZEJvbnVzID0gMDtcbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgUk9BRF9FREdFUykge1xuICAgICAgaWYgKGVkZ2UuZnJvbSA9PT0gaWQgfHwgZWRnZS50byA9PT0gaWQpIHtcbiAgICAgICAgY29uc3Qgb3RoZXJJZCA9IGVkZ2UuZnJvbSA9PT0gaWQgPyBlZGdlLnRvIDogZWRnZS5mcm9tO1xuICAgICAgICBjb25zdCBvdGhlclJvYWRzID0gdGhpcy5wcm92aW5jZXNbb3RoZXJJZF0ubGV2ZWxzLnJvYWRzO1xuICAgICAgICBpZiAocC5sZXZlbHMucm9hZHMgPiAwICYmIG90aGVyUm9hZHMgPiAwKSB7XG4gICAgICAgICAgY29ubmVjdGVkUm9hZEJvbnVzICs9IDQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmF3ICs9IGNvbm5lY3RlZFJvYWRCb251cztcbiAgICAvLyBTdGFiaWxpdHkgbXVsdGlwbGllcjogcHJvc3Blcm91cyB2b2x1bnRhcnkgdHJhZGUgc2NhbGVzIGZyb20gMC40NXggKHVucmVzdCkgdG8gMS4zMHggKGhhcm1vbnkpXG4gICAgY29uc3QgbXVsdCA9IDAuNDUgKyAocC5zdGFiaWxpdHkgLyAxMDApICogMC44NTtcbiAgICByZXR1cm4gTWF0aC5tYXgoNCwgTWF0aC5yb3VuZChyYXcgKiBtdWx0KSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UHJvamVjdGVkU2Vhc29uYWxJbmNvbWUoKTogbnVtYmVyIHtcbiAgICBsZXQgc3VtID0gMDtcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBQUk9WSU5DRVMpIHtcbiAgICAgIHN1bSArPSB0aGlzLmdldFByb3ZpbmNlVHJpYnV0ZShjZmcuaWQpO1xuICAgIH1cbiAgICByZXR1cm4gc3VtO1xuICB9XG5cbiAgcHVibGljIGdldFByb3ZpbmNlU3RhYmlsaXR5RGVsdGEoaWQ6IFByb3ZpbmNlSWQpOiBudW1iZXIge1xuICAgIGNvbnN0IGNmZyA9IFBST1ZJTkNFX0JZX0lEW2lkXTtcbiAgICBjb25zdCBwID0gdGhpcy5wcm92aW5jZXNbaWRdO1xuICAgIGNvbnN0IHRvdGFsRWRpY3RzID0gdGhpcy5nZXRUb3RhbExldmVsKCdlZGljdHMnKTtcbiAgICBjb25zdCBjbGluaWNNaXRpZ2F0aW9uID0gcC5sZXZlbHMuY2xpbmljcyAqIDIuNTtcbiAgICBjb25zdCBsb2NhbEVkaWN0QXVyYSA9IHAubGV2ZWxzLmVkaWN0cyAqIDI7XG4gICAgY29uc3QgcmVhbG1FZGljdEhhcm1vbnkgPSBNYXRoLmZsb29yKHRvdGFsRWRpY3RzICogMC44KTtcbiAgICBjb25zdCBhY2FkZW15Q2FsbSA9IHAubGV2ZWxzLmFjYWRlbXkgKiAyO1xuICAgIGNvbnN0IHJhd0RlbHRhID0gLWNmZy5iYXNlRGVjYXkgKyBjbGluaWNNaXRpZ2F0aW9uICsgbG9jYWxFZGljdEF1cmEgKyByZWFsbUVkaWN0SGFybW9ueSArIGFjYWRlbXlDYWxtO1xuICAgIHJldHVybiBNYXRoLnJvdW5kKHJhd0RlbHRhKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRNb25zb29uU3VjY2Vzc09kZHNQZXJjZW50KCk6IG51bWJlciB7XG4gICAgY29uc3Qgcm9hZHMgPSB0aGlzLmdldFRvdGFsTGV2ZWwoJ3JvYWRzJyk7XG4gICAgY29uc3QgY2xpbmljcyA9IHRoaXMuZ2V0VG90YWxMZXZlbCgnY2xpbmljcycpO1xuICAgIGNvbnN0IG9kZHMgPSBNYXRoLm1pbig4OCwgNjAgKyByb2FkcyAqIDMgKyBjbGluaWNzICogMyk7XG4gICAgcmV0dXJuIG9kZHM7XG4gIH1cblxuICBwdWJsaWMgaXNBY2FkZW15VW5sb2NrZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuZXJhID49IDM7XG4gIH1cblxuICBwdWJsaWMgZ2V0TmV4dENvc3QoaWQ6IFByb3ZpbmNlSWQsIGtleTogSW52ZXN0bWVudEtleSk6IG51bWJlciB8IG51bGwge1xuICAgIGNvbnN0IGRlZiA9IElOVkVTVE1FTlRTW2tleV07XG4gICAgY29uc3QgY3VycmVudCA9IHRoaXMucHJvdmluY2VzW2lkXS5sZXZlbHNba2V5XTtcbiAgICBpZiAoY3VycmVudCA+PSBkZWYubWF4TGV2ZWwpIHJldHVybiBudWxsO1xuICAgIHJldHVybiBkZWYuY29zdHNbY3VycmVudF07XG4gIH1cblxuICBwdWJsaWMgY2FuSW52ZXN0KGlkOiBQcm92aW5jZUlkLCBrZXk6IEludmVzdG1lbnRLZXkpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmc7IGNvc3Q/OiBudW1iZXIgfSB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTm90IHBsYXlpbmcnIH07XG4gICAgaWYgKHRoaXMubW9uc29vblBlbmRpbmcpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnRGVjaWRlIE1vbnNvb24gQ291bmNpbCBmaXJzdCcgfTtcbiAgICBjb25zdCBkZWYgPSBJTlZFU1RNRU5UU1trZXldO1xuICAgIGNvbnN0IHAgPSB0aGlzLnByb3ZpbmNlc1tpZF07XG4gICAgaWYgKHAubGV2ZWxzW2tleV0gPj0gZGVmLm1heExldmVsKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ01heCBMZXZlbCcgfTtcbiAgICB9XG4gICAgaWYgKGtleSA9PT0gJ2FjYWRlbXknICYmICF0aGlzLmlzQWNhZGVteVVubG9ja2VkKCkpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnVW5sb2NrcyBpbiBFcmEgSUlJICg2OCUgU3RhYiAmIDQgRWRpY3RzKScgfTtcbiAgICB9XG4gICAgY29uc3QgY29zdCA9IGRlZi5jb3N0c1twLmxldmVsc1trZXldXTtcbiAgICBpZiAodGhpcy5yZXZlbnVlIDwgY29zdCkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246IGBOZWVkICR7Y29zdH0gR29sZGAsIGNvc3QgfTtcbiAgICB9XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIGNvc3QgfTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RQcm92aW5jZShpZDogUHJvdmluY2VJZCB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkUHJvdmluY2UgPSBpZDtcbiAgICBpZiAoaWQpIHtcbiAgICAgIHRoaXMuZW1pc3NhcnlQcm92aW5jZSA9IGlkO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3Byb3ZpbmNlU2VsZWN0ZWQnLCBpZCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBpbnZlc3QoaWQ6IFByb3ZpbmNlSWQsIGtleTogSW52ZXN0bWVudEtleSk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGNoZWNrID0gdGhpcy5jYW5JbnZlc3QoaWQsIGtleSk7XG4gICAgaWYgKCFjaGVjay5vayB8fCBjaGVjay5jb3N0ID09PSB1bmRlZmluZWQpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IHAgPSB0aGlzLnByb3ZpbmNlc1tpZF07XG4gICAgY29uc3QgZGVmID0gSU5WRVNUTUVOVFNba2V5XTtcbiAgICBjb25zdCBuZXh0TGV2ZWwgPSBwLmxldmVsc1trZXldICsgMTtcblxuICAgIHRoaXMucmV2ZW51ZSAtPSBjaGVjay5jb3N0O1xuICAgIHAubGV2ZWxzW2tleV0gPSBuZXh0TGV2ZWw7XG4gICAgdGhpcy5lbWlzc2FyeVByb3ZpbmNlID0gaWQ7XG5cbiAgICAvLyBJbnN0YW50IHN0YWJpbGl0eSBib29zdFxuICAgIGNvbnN0IHN0YWJHYWluID0gZGVmLnN0YWJpbGl0eUluc3RhbnRbbmV4dExldmVsIC0gMV07XG4gICAgcC5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHAuc3RhYmlsaXR5ICsgc3RhYkdhaW4pO1xuXG4gICAgLy8gTXVsdGlsaW5ndWFsIFBpbGxhciBFZGljdHMgcmFkaWF0ZSByZWxpZ2lvdXMtdG9sZXJhbmNlIGhhcm1vbnkgdG8gYWxsIGRpc3RhbnQgcHJvdmluY2VzIVxuICAgIGlmIChrZXkgPT09ICdlZGljdHMnKSB7XG4gICAgICBmb3IgKGNvbnN0IG90aGVyIG9mIFBST1ZJTkNFUykge1xuICAgICAgICBpZiAob3RoZXIuaWQgIT09IGlkKSB7XG4gICAgICAgICAgdGhpcy5wcm92aW5jZXNbb3RoZXIuaWRdLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgdGhpcy5wcm92aW5jZXNbb3RoZXIuaWRdLnN0YWJpbGl0eSArIDYpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLmxhc3RDaHJvbmljbGUgPSBgU2FuZHN0b25lIFBpbGxhciBFZGljdCBjYXJ2ZWQgaW4gJHtQUk9WSU5DRV9CWV9JRFtpZF0uc2hvcnROYW1lfSEgUmVsaWdpb3VzIHRvbGVyYW5jZSByYWRpYXRlcyArNiUgaGFybW9ueSBhY3Jvc3MgZGlzdGFudCBwcm92aW5jZXMuYDtcbiAgICB9IGVsc2UgaWYgKGtleSA9PT0gJ3JvYWRzJykge1xuICAgICAgdGhpcy5sYXN0Q2hyb25pY2xlID0gYFNoYWRlZCBiYW55YW4gcm9hZCAmIHN0ZXB3ZWxscyBidWlsdCBpbiAke1BST1ZJTkNFX0JZX0lEW2lkXS5zaG9ydE5hbWV9LiBWb2x1bnRhcnkgY2FyYXZhbiB0cmlidXRlIGluY3JlYXNlcyFgO1xuICAgIH0gZWxzZSBpZiAoa2V5ID09PSAnY2xpbmljcycpIHtcbiAgICAgIHRoaXMubGFzdENocm9uaWNsZSA9IGBWZXRlcmluYXJ5ICYgaHVtYW4gY2xpbmljIG9wZW5lZCBpbiAke1BST1ZJTkNFX0JZX0lEW2lkXS5zaG9ydE5hbWV9LCBsaWZ0aW5nIHN0YWJpbGl0eSBhbmQgZmxvb2QgcmVzaWxpZW5jZS5gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmxhc3RDaHJvbmljbGUgPSBgR3VwdGEgQXN0cm9ub215ICYgWmVyby1NYXRoIEFjYWRlbXkgZm91bmRlZCBpbiAke1BST1ZJTkNFX0JZX0lEW2lkXS5zaG9ydE5hbWV9ISBTY2hvbGFycyBjaGFydCB0aGUgaGVhdmVucyBhbmQgdGhlIG51bWVyYWwgWmVyby5gO1xuICAgIH1cblxuICAgIHRoaXMuY2hlY2tFcmFQcm9ncmVzc2lvbigpO1xuICAgIHRoaXMuZW1pdCgnaW52ZXN0ZWQnLCB7IHByb3ZpbmNlSWQ6IGlkLCBrZXksIGxldmVsOiBuZXh0TGV2ZWwsIGNvc3Q6IGNoZWNrLmNvc3QgfSk7XG4gICAgdGhpcy5lbWl0KCdjaHJvbmljbGUnLCB0aGlzLmxhc3RDaHJvbmljbGUpO1xuICAgIHRoaXMuY2hlY2tXaW5Pckxvc3MoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIG5leHRTZWFzb24oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5tb25zb29uUGVuZGluZykgcmV0dXJuO1xuXG4gICAgLy8gMS4gQ29sbGVjdCB2b2x1bnRhcnkgdHJhZGUgdHJpYnV0ZVxuICAgIGNvbnN0IGluY29tZSA9IHRoaXMuZ2V0UHJvamVjdGVkU2Vhc29uYWxJbmNvbWUoKTtcbiAgICB0aGlzLnJldmVudWUgKz0gaW5jb21lO1xuICAgIHRoaXMudG90YWxUcmlidXRlICs9IGluY29tZTtcblxuICAgIC8vIDIuIEFwcGx5IHNlYXNvbmFsIHN0YWJpbGl0eSBkcmlmdCBhY3Jvc3MgYWxsIHByb3ZpbmNlc1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIFBST1ZJTkNFUykge1xuICAgICAgY29uc3QgcCA9IHRoaXMucHJvdmluY2VzW2NmZy5pZF07XG4gICAgICBjb25zdCBkZWx0YSA9IHRoaXMuZ2V0UHJvdmluY2VTdGFiaWxpdHlEZWx0YShjZmcuaWQpO1xuICAgICAgcC5zdGFiaWxpdHkgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHAuc3RhYmlsaXR5ICsgZGVsdGEpKTtcbiAgICB9XG5cbiAgICAvLyAzLiBBZHZhbmNlIGNhbGVuZGFyXG4gICAgdGhpcy50dXJuICs9IDE7XG4gICAgdGhpcy5zZWFzb25JbmRleCA9ICh0aGlzLnNlYXNvbkluZGV4ICsgMSkgJSBTRUFTT05TLmxlbmd0aDtcbiAgICBpZiAodGhpcy5zZWFzb25JbmRleCA9PT0gMCkge1xuICAgICAgdGhpcy55ZWFyICs9IDE7XG4gICAgfVxuXG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5nZXRTZWFzb24oKTtcbiAgICBjb25zdCBkaXNwYXRjaCA9IEhJU1RPUklDQUxfRElTUEFUQ0hFU1sodGhpcy50dXJuIC0gMSkgJSBISVNUT1JJQ0FMX0RJU1BBVENIRVMubGVuZ3RoXTtcbiAgICB0aGlzLmxhc3RDaHJvbmljbGUgPSBgJHtzZWFzb259LCBZZWFyICR7dGhpcy55ZWFyfTogQ29sbGVjdGVkICske2luY29tZX0gR29sZCB2b2x1bnRhcnkgdHJhZGUgdHJpYnV0ZS4gJHtkaXNwYXRjaH1gO1xuXG4gICAgdGhpcy5jaGVja0VyYVByb2dyZXNzaW9uKCk7XG4gICAgdGhpcy5lbWl0KCdzZWFzb25BZHZhbmNlZCcsIHsgc2Vhc29uLCB5ZWFyOiB0aGlzLnllYXIsIHRyaWJ1dGVDb2xsZWN0ZWQ6IGluY29tZSB9KTtcbiAgICB0aGlzLmVtaXQoJ2Nocm9uaWNsZScsIHRoaXMubGFzdENocm9uaWNsZSk7XG5cbiAgICAvLyBDaGVjayBsb3NzL3dpbiBiZWZvcmUgdHJpZ2dlcmluZyBtb25zb29uIHByb21wdFxuICAgIGlmICh0aGlzLmNoZWNrV2luT3JMb3NzKCkpIHtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gNC4gTW9uc29vbiBIYXJ2ZXN0IEdhbWJsZSB0cmlnZ2VycyBldmVyeSBNb25zb29uIHNlYXNvblxuICAgIGlmIChzZWFzb24gPT09ICdNb25zb29uJykge1xuICAgICAgdGhpcy5tb25zb29uUGVuZGluZyA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ21vbnNvb25Qcm9tcHQnLCB0aGlzLmdldE1vbnNvb25TdWNjZXNzT2Rkc1BlcmNlbnQoKSk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlTW9uc29vbihnYW1ibGU6IGJvb2xlYW4pOiBNb25zb29uT3V0Y29tZSB8IG51bGwge1xuICAgIGlmICghdGhpcy5tb25zb29uUGVuZGluZyB8fCB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gbnVsbDtcblxuICAgIHRoaXMubW9uc29vblBlbmRpbmcgPSBmYWxzZTtcbiAgICBsZXQgb3V0Y29tZTogTW9uc29vbk91dGNvbWU7XG5cbiAgICBpZiAoIWdhbWJsZSB8fCB0aGlzLnJldmVudWUgPCBNT05TT09OX0dBTUJMRV9DT1NUKSB7XG4gICAgICAvLyBTYWZlIGdyYW5hcnkgY2hvaWNlXG4gICAgICBjb25zdCBtaW5vckRpcCA9IHRoaXMuZ2V0VG90YWxMZXZlbCgnY2xpbmljcycpID49IDMgPyAwIDogLTI7XG4gICAgICBpZiAobWlub3JEaXAgPCAwKSB7XG4gICAgICAgIGZvciAoY29uc3QgY2ZnIG9mIFBST1ZJTkNFUykge1xuICAgICAgICAgIGNvbnN0IHAgPSB0aGlzLnByb3ZpbmNlc1tjZmcuaWRdO1xuICAgICAgICAgIGlmIChwLmxldmVscy5jbGluaWNzID09PSAwKSB7XG4gICAgICAgICAgICBwLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIHAuc3RhYmlsaXR5ICsgbWlub3JEaXApO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgb3V0Y29tZSA9IHtcbiAgICAgICAgZ2FtYmxlZDogZmFsc2UsXG4gICAgICAgIHN1Y2NlZWRlZDogdHJ1ZSxcbiAgICAgICAgZ29sZERlbHRhOiAwLFxuICAgICAgICBzdGFiaWxpdHlEZWx0YTogbWlub3JEaXAsXG4gICAgICAgIG1lc3NhZ2U6XG4gICAgICAgICAgbWlub3JEaXAgPT09IDBcbiAgICAgICAgICAgID8gJ0dyYW5hcmllcyBoZWxkIHN0ZWFkeSB0aHJvdWdoIHRoZSBtb25zb29uIHJhaW5zLiBQcm92aW5jaWFsIGNsaW5pY3Mga2VwdCBldmVyeSBoaWdod2F5IHNhZmUuJ1xuICAgICAgICAgICAgOiAnR3JhbmFyaWVzIHdlYXRoZXJlZCB0aGUgbW9uc29vbiBzYWZlbHksIHdpdGggb25seSBzbGlnaHQgcm9hZCB3ZWFyIGluIHByb3ZpbmNlcyBsYWNraW5nIGNsaW5pY3MuJyxcbiAgICAgIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmV2ZW51ZSAtPSBNT05TT09OX0dBTUJMRV9DT1NUO1xuICAgICAgY29uc3Qgb2RkcyA9IHRoaXMuZ2V0TW9uc29vblN1Y2Nlc3NPZGRzUGVyY2VudCgpIC8gMTAwO1xuICAgICAgY29uc3Qgcm9sbCA9IHRoaXMubmV4dFJhbmRvbSgpO1xuICAgICAgY29uc3Qgc3VjY2VlZGVkID0gcm9sbCA8PSBvZGRzO1xuXG4gICAgICBpZiAoc3VjY2VlZGVkKSB7XG4gICAgICAgIGNvbnN0IGJvbnVzR29sZCA9IDEwNSArIHRoaXMuZ2V0VG90YWxMZXZlbCgncm9hZHMnKSAqIDg7XG4gICAgICAgIHRoaXMucmV2ZW51ZSArPSBib251c0dvbGQ7XG4gICAgICAgIHRoaXMudG90YWxUcmlidXRlICs9IGJvbnVzR29sZDtcbiAgICAgICAgZm9yIChjb25zdCBjZmcgb2YgUFJPVklOQ0VTKSB7XG4gICAgICAgICAgdGhpcy5wcm92aW5jZXNbY2ZnLmlkXS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMucHJvdmluY2VzW2NmZy5pZF0uc3RhYmlsaXR5ICsgOCk7XG4gICAgICAgIH1cbiAgICAgICAgb3V0Y29tZSA9IHtcbiAgICAgICAgICBnYW1ibGVkOiB0cnVlLFxuICAgICAgICAgIHN1Y2NlZWRlZDogdHJ1ZSxcbiAgICAgICAgICBnb2xkRGVsdGE6IGJvbnVzR29sZCAtIE1PTlNPT05fR0FNQkxFX0NPU1QsXG4gICAgICAgICAgc3RhYmlsaXR5RGVsdGE6IDgsXG4gICAgICAgICAgbWVzc2FnZTogYEJvdW50aWZ1bCBNb25zb29uISBJcnJpZ2F0ZWQgcGxhaW5zIHlpZWxkIGEgYnVtcGVyIGhhcnZlc3QgKCske2JvbnVzR29sZH0gR29sZCAmICs4JSBTdGFiaWxpdHkgYWNyb3NzIHRoZSByZWFsbSkhYCxcbiAgICAgICAgfTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHJlbGllZkxvc3MgPSBNYXRoLm1pbih0aGlzLnJldmVudWUsIDIwKTtcbiAgICAgICAgdGhpcy5yZXZlbnVlIC09IHJlbGllZkxvc3M7XG4gICAgICAgIGZvciAoY29uc3QgY2ZnIG9mIFBST1ZJTkNFUykge1xuICAgICAgICAgIGNvbnN0IHAgPSB0aGlzLnByb3ZpbmNlc1tjZmcuaWRdO1xuICAgICAgICAgIGNvbnN0IHBlbmFsdHkgPSBwLmxldmVscy5jbGluaWNzID49IDIgPyAtMiA6IHAubGV2ZWxzLmNsaW5pY3MgPT09IDEgPyAtNSA6IC0xMDtcbiAgICAgICAgICBwLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIHAuc3RhYmlsaXR5ICsgcGVuYWx0eSk7XG4gICAgICAgIH1cbiAgICAgICAgb3V0Y29tZSA9IHtcbiAgICAgICAgICBnYW1ibGVkOiB0cnVlLFxuICAgICAgICAgIHN1Y2NlZWRlZDogZmFsc2UsXG4gICAgICAgICAgZ29sZERlbHRhOiAtKE1PTlNPT05fR0FNQkxFX0NPU1QgKyByZWxpZWZMb3NzKSxcbiAgICAgICAgICBzdGFiaWxpdHlEZWx0YTogLTgsXG4gICAgICAgICAgbWVzc2FnZTogYEhhcnNoIE1vbnNvb24gRmxvb2RzISBUZW1wb3Jhcnkgc3VwcGx5IHNob3J0YWdlICgtJHtyZWxpZWZMb3NzfSBHb2xkIHJlbGllZikuIFByb3ZpbmNlcyB3aXRoIENsaW5pY3Mgd2VyZSBzaGllbGRlZCBmcm9tIHNldmVyZSB1bnJlc3QuYCxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmxhc3RDaHJvbmljbGUgPSBvdXRjb21lLm1lc3NhZ2U7XG4gICAgdGhpcy5jaGVja0VyYVByb2dyZXNzaW9uKCk7XG4gICAgdGhpcy5lbWl0KCdtb25zb29uUmVzb2x2ZWQnLCBvdXRjb21lKTtcbiAgICB0aGlzLmVtaXQoJ2Nocm9uaWNsZScsIG91dGNvbWUubWVzc2FnZSk7XG4gICAgdGhpcy5jaGVja1dpbk9yTG9zcygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIG91dGNvbWU7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrRXJhUHJvZ3Jlc3Npb24oKTogdm9pZCB7XG4gICAgY29uc3QgYXZnID0gdGhpcy5nZXRBdmVyYWdlU3RhYmlsaXR5KCk7XG4gICAgY29uc3QgZWRpY3RzID0gdGhpcy5nZXRUb3RhbExldmVsKCdlZGljdHMnKTtcbiAgICBpZiAodGhpcy5lcmEgPT09IDEgJiYgYXZnID49IDYyICYmIGVkaWN0cyA+PSAzKSB7XG4gICAgICB0aGlzLmVyYSA9IDI7XG4gICAgICB0aGlzLmxhc3RDaHJvbmljbGUgPSBgJHtFUkFfSU5GT1syXS50aXRsZX0gYmVnaW5zISBXZWxmYXJlIHJvYWRzIGFuZCB0b2xlcmFuY2UgZGVjcmVlcyB1bml0ZSB0aGUgc3ViY29udGluZW50LmA7XG4gICAgICB0aGlzLmVtaXQoJ2VyYVVubG9ja2VkJywgMik7XG4gICAgICB0aGlzLmVtaXQoJ2Nocm9uaWNsZScsIHRoaXMubGFzdENocm9uaWNsZSk7XG4gICAgfVxuICAgIGlmICh0aGlzLmVyYSA9PT0gMiAmJiBhdmcgPj0gNjggJiYgZWRpY3RzID49IDQpIHtcbiAgICAgIHRoaXMuZXJhID0gMztcbiAgICAgIHRoaXMubGFzdENocm9uaWNsZSA9IGAke0VSQV9JTkZPWzNdLnRpdGxlfSB1bmxvY2tlZCEgWW91IG1heSBub3cgZm91bmQgR3VwdGEgQXN0cm9ub215ICYgWmVyby1NYXRoIEFjYWRlbWllcyFgO1xuICAgICAgdGhpcy5lbWl0KCdlcmFVbmxvY2tlZCcsIDMpO1xuICAgICAgdGhpcy5lbWl0KCdjaHJvbmljbGUnLCB0aGlzLmxhc3RDaHJvbmljbGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tXaW5Pckxvc3MoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGF2ZyA9IHRoaXMuZ2V0QXZlcmFnZVN0YWJpbGl0eSgpO1xuICAgIGlmIChhdmcgPD0gMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5sYXN0Q2hyb25pY2xlID0gJ1JlYWxtIHN0YWJpbGl0eSBjb2xsYXBzZWQgdG8gMCUuIFRoZSBlbXBpcmUgZnJhY3R1cmVzIGludG8gcml2YWwga2luZ2RvbXMuJztcbiAgICAgIHRoaXMuZW1pdCgnZ2FtZUVuZGVkJywgJ2dhbWVvdmVyJyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBjb25zdCBhY2FkZW1pZXMgPSB0aGlzLmdldFRvdGFsTGV2ZWwoJ2FjYWRlbXknKTtcbiAgICBjb25zdCBzdGFibGVBbGwgPSB0aGlzLmdldFN0YWJsZVByb3ZpbmNlQ291bnQoKSA9PT0gUFJPVklOQ0VTLmxlbmd0aDtcbiAgICBpZiAoc3RhYmxlQWxsICYmIGFjYWRlbWllcyA+PSBWSUNUT1JZX0FDQURFTUlFU19SRVFVSVJFRCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICB0aGlzLmxhc3RDaHJvbmljbGUgPVxuICAgICAgICAnR29sZGVuIEFnZSBvZiBXZWxmYXJlICYgU2NpZW5jZSBhY2hpZXZlZCEgU2hhZGVkIGhpZ2h3YXlzLCBQaWxsYXIgRWRpY3RzLCBhbmQgR3VwdGEgQWNhZGVtaWVzIGlsbHVtaW5hdGUgdGhlIHN1YmNvbnRpbmVudC4nO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lRW5kZWQnLCAndmljdG9yeScpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi4vYXVkaW8vU291bmRDb250cm9sbGVyJztcbmltcG9ydCB7XG4gIEVSQV9JTkZPLFxuICBJTlZFU1RNRU5UX09SREVSLFxuICBJTlZFU1RNRU5UUyxcbiAgTU9OU09PTl9HQU1CTEVfQ09TVCxcbiAgUFJPVklOQ0VfQllfSUQsXG4gIFBST1ZJTkNFUyxcbiAgVklDVE9SWV9BQ0FERU1JRVNfUkVRVUlSRUQsXG59IGZyb20gJy4uL2RhdGEvcmVhbG1EYXRhJztcbmltcG9ydCB7IFJlYWxtU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9SZWFsbVNpbXVsYXRpb24nO1xuaW1wb3J0IHsgSW52ZXN0bWVudEtleSwgTGlmZXRpbWVSZWNvcmRzLCBQcm92aW5jZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBSZWFsbVNpbXVsYXRpb247XG4gIHByaXZhdGUgc291bmQ6IFNvdW5kQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSBvblN0YXJ0TmV3OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQ29udGludWVTYXZlZDogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBnZXRSZWNvcmRzOiAoKSA9PiBMaWZldGltZVJlY29yZHM7XG5cbiAgLy8gRE9NIGVsZW1lbnRzXG4gIHByaXZhdGUgdG9wSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1odWQnKSE7XG4gIHByaXZhdGUgYm90dG9tQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1iYXInKSE7XG4gIHByaXZhdGUgdGl0bGVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBtb25zb29uTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9uc29vbi1tb2RhbCcpITtcbiAgcHJpdmF0ZSBoZWxwTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgcHJvdmluY2VQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcm92aW5jZS1wYW5lbCcpITtcblxuICBwcml2YXRlIGh1ZFJldmVudWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJldmVudWUnKSE7XG4gIHByaXZhdGUgaHVkSW5jb21lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1pbmNvbWUnKSE7XG4gIHByaXZhdGUgaHVkU3RhYmlsaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdGFiaWxpdHknKSE7XG4gIHByaXZhdGUgaHVkU3RhYmlsaXR5QmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdGFiaWxpdHktYmFyJykhO1xuICBwcml2YXRlIGh1ZEVyYU5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWVyYS1uYW1lJykhO1xuICBwcml2YXRlIGh1ZEdvYWxUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1nb2FsLXRleHQnKSE7XG4gIHByaXZhdGUgaHVkU2Vhc29uTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbi1sYWJlbCcpITtcbiAgcHJpdmF0ZSBodWRTZWFzb25OYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZWFzb24tbmFtZScpITtcblxuICBwcml2YXRlIGJ0bk5leHRTZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW5leHQtc2Vhc29uJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TdGFydEdhbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Db250aW51ZUdhbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlLWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5DbG9zZVBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1wYW5lbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk1vbnNvb25TYWZlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tb25zb29uLXNhZmUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Nb25zb29uR2FtYmxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tb25zb29uLWdhbWJsZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNsb3NlSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtaGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnRHYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0LWdhbWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHByb3ZSZWdpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJvdi1yZWdpb24nKSE7XG4gIHByaXZhdGUgcHJvdk5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJvdi1uYW1lJykhO1xuICBwcml2YXRlIHByb3ZMb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Byb3YtbG9yZScpITtcbiAgcHJpdmF0ZSBwcm92U3RhYmlsaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Byb3Ytc3RhYmlsaXR5JykhO1xuICBwcml2YXRlIHByb3ZTdGFiRGVsdGEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJvdi1zdGFiLWRlbHRhJykhO1xuICBwcml2YXRlIHByb3ZUcmlidXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Byb3YtdHJpYnV0ZScpITtcbiAgcHJpdmF0ZSBpbnZlc3RMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ludmVzdC1saXN0JykhO1xuICBwcml2YXRlIGNocm9uaWNsZVRvYXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nocm9uaWNsZS10b2FzdCcpITtcbiAgcHJpdmF0ZSBtYXBIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcC1oaW50JykhO1xuICBwcml2YXRlIG1vbnNvb25PZGRzVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb25zb29uLW9kZHMtdGV4dCcpITtcblxuICBwcml2YXRlIGVuZEV5ZWJyb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWV5ZWJyb3cnKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRlc2MnKSE7XG4gIHByaXZhdGUgZW5kU3RhdFllYXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0LXllYXJzJykhO1xuICBwcml2YXRlIGVuZFN0YXRTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXQtc3RhYmlsaXR5JykhO1xuICBwcml2YXRlIGVuZFN0YXRUcmlidXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0LXRyaWJ1dGUnKSE7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgc2ltOiBSZWFsbVNpbXVsYXRpb24sXG4gICAgc291bmQ6IFNvdW5kQ29udHJvbGxlcixcbiAgICBvcHRzOiB7XG4gICAgICBvblN0YXJ0TmV3OiAoKSA9PiB2b2lkO1xuICAgICAgb25Db250aW51ZVNhdmVkOiAoKSA9PiB2b2lkO1xuICAgICAgZ2V0UmVjb3JkczogKCkgPT4gTGlmZXRpbWVSZWNvcmRzO1xuICAgIH0sXG4gICkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcbiAgICB0aGlzLm9uU3RhcnROZXcgPSBvcHRzLm9uU3RhcnROZXc7XG4gICAgdGhpcy5vbkNvbnRpbnVlU2F2ZWQgPSBvcHRzLm9uQ29udGludWVTYXZlZDtcbiAgICB0aGlzLmdldFJlY29yZHMgPSBvcHRzLmdldFJlY29yZHM7XG5cbiAgICB0aGlzLmJpbmREb21FdmVudHMoKTtcbiAgICB0aGlzLmJpbmRTaW1FdmVudHMoKTtcbiAgICB0aGlzLnVwZGF0ZURldmljZUhpbnQoKTtcbiAgICB0aGlzLnN5bmNNdXRlSWNvbigpO1xuICB9XG5cbiAgcHVibGljIHNldEhhc1NhdmVkUnVuKGhhc1NhdmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0bkNvbnRpbnVlR2FtZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaGFzU2F2ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U3RhcnRFbmFibGVkKHJlYWR5OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydEdhbWUuZGlzYWJsZWQgPSAhcmVhZHk7XG4gICAgdGhpcy5idG5Db250aW51ZUdhbWUuZGlzYWJsZWQgPSAhcmVhZHk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZURldmljZUhpbnQoKTogdm9pZCB7XG4gICAgY29uc3QgaXNDb2Fyc2UgPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgdGhpcy5tYXBIaW50LnRleHRDb250ZW50ID0gaXNDb2Fyc2VcbiAgICAgID8gJ1RhcCBhIHByb3ZpbmNlIHRvIGdvdmVybiBcdTAwQjcgVGFwIE5leHQgU2Vhc29uJ1xuICAgICAgOiAnQ2xpY2sgYSBwcm92aW5jZSB0byBnb3Zlcm4gXHUwMEI3IEtleXMgMVx1MjAxMzUgXHUwMEI3IFNwYWNlOiBOZXh0IFNlYXNvbic7XG4gIH1cblxuICBwcml2YXRlIGJpbmREb21FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydEdhbWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9uU3RhcnROZXcoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ29udGludWVHYW1lLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5vbkNvbnRpbnVlU2F2ZWQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTmV4dFNlYXNvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLm5leHRTZWFzb24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5zeW5jTXV0ZUljb24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZUhlbHAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ2xvc2VQYW5lbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNlbGVjdFByb3ZpbmNlKG51bGwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Nb25zb29uU2FmZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnJlc29sdmVNb25zb29uKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTW9uc29vbkdhbWJsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnJlc29sdmVNb25zb29uKHRydWUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0R2FtZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLm9uU3RhcnROZXcoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKCkgPT4gdGhpcy5yZW5kZXIoKSk7XG5cbiAgICB0aGlzLnNpbS5vbignaW52ZXN0ZWQnLCAoeyBrZXkgfSkgPT4ge1xuICAgICAgaWYgKGtleSA9PT0gJ2VkaWN0cycpIHRoaXMuc291bmQucGxheSgnY2hpc2VsJyk7XG4gICAgICBlbHNlIGlmIChrZXkgPT09ICdhY2FkZW15JykgdGhpcy5zb3VuZC5wbGF5KCdhY2FkZW15Jyk7XG4gICAgICBlbHNlIHRoaXMuc291bmQucGxheSgnYnVpbGQnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzZWFzb25BZHZhbmNlZCcsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheSgndHJpYnV0ZScpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ21vbnNvb25Qcm9tcHQnLCAob2Rkc1BlcmNlbnQpID0+IHtcbiAgICAgIHRoaXMucmVuZGVyTW9uc29vbk1vZGFsKG9kZHNQZXJjZW50KTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdtb25zb29uUmVzb2x2ZWQnLCAob3V0Y29tZSkgPT4ge1xuICAgICAgdGhpcy5tb25zb29uTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkob3V0Y29tZS5zdWNjZWVkZWQgPyAnbW9uc29vbl9nb29kJyA6ICdtb25zb29uX2hhcnNoJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignY2hyb25pY2xlJywgKHRleHQpID0+IHtcbiAgICAgIHRoaXMuY2hyb25pY2xlVG9hc3QudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2dhbWVFbmRlZCcsIChyZXN1bHQpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheShyZXN1bHQgPT09ICd2aWN0b3J5JyA/ICd2aWN0b3J5JyA6ICdkZWZlYXQnKTtcbiAgICAgIHRoaXMucmVuZGVyRW5kTW9kYWwocmVzdWx0KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jTXV0ZUljb24oKTogdm9pZCB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNvdW5kLmlzTXV0ZWQoKTtcbiAgICB0aGlzLmJ0bk11dGUuaW5uZXJIVE1MID0gbXV0ZWRcbiAgICAgID8gYDxzdmcgd2lkdGg9XCIxOFwiIGhlaWdodD1cIjE4XCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBvbHlnb24gcG9pbnRzPVwiMTEgNSA2IDkgMiA5IDIgMTUgNiAxNSAxMSAxOSAxMSA1XCI+PC9wb2x5Z29uPjxsaW5lIHgxPVwiMjNcIiB5MT1cIjlcIiB4Mj1cIjE3XCIgeTI9XCIxNVwiPjwvbGluZT48bGluZSB4MT1cIjE3XCIgeTE9XCI5XCIgeDI9XCIyM1wiIHkyPVwiMTVcIj48L2xpbmU+PC9zdmc+YFxuICAgICAgOiBgPHN2ZyB3aWR0aD1cIjE4XCIgaGVpZ2h0PVwiMThcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cG9seWdvbiBwb2ludHM9XCIxMSA1IDYgOSAyIDkgMiAxNSA2IDE1IDExIDE5IDExIDVcIj48L3BvbHlnb24+PHBhdGggZD1cIk0xNS41NCA4LjQ2YTUgNSAwIDAgMSAwIDcuMDdcIj48L3BhdGg+PHBhdGggZD1cIk0xOS4wNyA0LjkzYTEwIDEwIDAgMCAxIDAgMTQuMTRcIj48L3BhdGg+PC9zdmc+YDtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgaXNIZWxwT3BlbiA9ICF0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpO1xuICAgIGNvbnN0IGlzQmxvY2tpbmdNb2RhbCA9XG4gICAgICB0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5tb25zb29uUGVuZGluZyB8fCBpc0hlbHBPcGVuO1xuXG4gICAgdGhpcy50aXRsZU1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy50b3BIdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNCbG9ja2luZ01vZGFsKTtcbiAgICB0aGlzLmJvdHRvbUJhci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc0Jsb2NraW5nTW9kYWwpO1xuXG4gICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5wcm92aW5jZVBhbmVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5tb25zb29uTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRvcCBIVUQgc3RhdHNcbiAgICBjb25zdCBpbmNvbWUgPSB0aGlzLnNpbS5nZXRQcm9qZWN0ZWRTZWFzb25hbEluY29tZSgpO1xuICAgIHRoaXMuaHVkUmV2ZW51ZS50ZXh0Q29udGVudCA9IGAke3RoaXMuc2ltLnJldmVudWV9YDtcbiAgICB0aGlzLmh1ZEluY29tZS50ZXh0Q29udGVudCA9IGArJHtpbmNvbWV9L3N6bmA7XG5cbiAgICBjb25zdCBhdmdTdGFiID0gdGhpcy5zaW0uZ2V0QXZlcmFnZVN0YWJpbGl0eSgpO1xuICAgIHRoaXMuaHVkU3RhYmlsaXR5LnRleHRDb250ZW50ID0gYCR7YXZnU3RhYn0lYDtcbiAgICB0aGlzLmh1ZFN0YWJpbGl0eUJhci5zdHlsZS53aWR0aCA9IGAke2F2Z1N0YWJ9JWA7XG4gICAgdGhpcy5odWRTdGFiaWxpdHlCYXIuc3R5bGUuYmFja2dyb3VuZCA9XG4gICAgICBhdmdTdGFiID49IDc1XG4gICAgICAgID8gJ2xpbmVhci1ncmFkaWVudCg5MGRlZywgIzFmOGE5MCwgIzVkZTRlOCknXG4gICAgICAgIDogYXZnU3RhYiA+PSA0MFxuICAgICAgICAgID8gJ2xpbmVhci1ncmFkaWVudCg5MGRlZywgI2U2OGExZSwgI2ZmYjMzOCknXG4gICAgICAgICAgOiAnbGluZWFyLWdyYWRpZW50KDkwZGVnLCAjYjUzODJhLCAjZTg2NDU0KSc7XG5cbiAgICAvLyBFcmEgJiBPYmplY3RpdmUgdHJhY2tlclxuICAgIGNvbnN0IGVyYUluZm8gPSBFUkFfSU5GT1t0aGlzLnNpbS5lcmFdO1xuICAgIHRoaXMuaHVkRXJhTmFtZS50ZXh0Q29udGVudCA9IGVyYUluZm8udGl0bGU7XG4gICAgY29uc3QgZWRpY3RzID0gdGhpcy5zaW0uZ2V0VG90YWxMZXZlbCgnZWRpY3RzJyk7XG4gICAgY29uc3QgYWNhZGVtaWVzID0gdGhpcy5zaW0uZ2V0VG90YWxMZXZlbCgnYWNhZGVteScpO1xuICAgIGNvbnN0IHN0YWJsZUNvdW50ID0gdGhpcy5zaW0uZ2V0U3RhYmxlUHJvdmluY2VDb3VudCgpO1xuICAgIGlmICh0aGlzLnNpbS5lcmEgPT09IDEpIHtcbiAgICAgIHRoaXMuaHVkR29hbFRleHQudGV4dENvbnRlbnQgPSBgR29hbDogRWRpY3RzICR7ZWRpY3RzfS8zIFx1MDBCNyBBdmcgU3RhYmlsaXR5ICR7YXZnU3RhYn0lLzYyJWA7XG4gICAgfSBlbHNlIGlmICh0aGlzLnNpbS5lcmEgPT09IDIpIHtcbiAgICAgIHRoaXMuaHVkR29hbFRleHQudGV4dENvbnRlbnQgPSBgRXJhIElJSSBVbmxvY2s6IEVkaWN0cyAke2VkaWN0c30vNCBcdTAwQjcgQXZnIFN0YWJpbGl0eSAke2F2Z1N0YWJ9JS82OCVgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmh1ZEdvYWxUZXh0LnRleHRDb250ZW50ID0gYEdvbGRlbiBBZ2U6IEFjYWRlbWllcyAke2FjYWRlbWllc30vJHtWSUNUT1JZX0FDQURFTUlFU19SRVFVSVJFRH0gXHUwMEI3IDc1JSsgUHJvdmluY2VzICR7c3RhYmxlQ291bnR9LyR7UFJPVklOQ0VTLmxlbmd0aH1gO1xuICAgIH1cblxuICAgIHRoaXMuaHVkU2Vhc29uTGFiZWwudGV4dENvbnRlbnQgPSBgWWVhciAke3RoaXMuc2ltLnllYXJ9IFx1MDBCNyBUdXJuICR7dGhpcy5zaW0udHVybn1gO1xuICAgIHRoaXMuaHVkU2Vhc29uTmFtZS50ZXh0Q29udGVudCA9IHRoaXMuc2ltLmdldFNlYXNvbigpO1xuICAgIHRoaXMuYnRuTmV4dFNlYXNvbi5kaXNhYmxlZCA9ICFpc1BsYXlpbmcgfHwgdGhpcy5zaW0ubW9uc29vblBlbmRpbmc7XG5cbiAgICB0aGlzLmNocm9uaWNsZVRvYXN0LnRleHRDb250ZW50ID0gdGhpcy5zaW0ubGFzdENocm9uaWNsZTtcblxuICAgIC8vIFByb3ZpbmNpYWwgcGFuZWwgKGhpZGRlbiBkdXJpbmcgYmxvY2tpbmcgbW9kYWxzIHNvIHRleHQgbmV2ZXIgb3ZlcmxhcHMpXG4gICAgaWYgKCFpc0Jsb2NraW5nTW9kYWwgJiYgdGhpcy5zaW0uc2VsZWN0ZWRQcm92aW5jZSkge1xuICAgICAgdGhpcy5yZW5kZXJQcm92aW5jZVBhbmVsKHRoaXMuc2ltLnNlbGVjdGVkUHJvdmluY2UpO1xuICAgICAgdGhpcy5wcm92aW5jZVBhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnByb3ZpbmNlUGFuZWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gTW9uc29vbiBtb2RhbCB2aXNpYmlsaXR5XG4gICAgaWYgKGlzUGxheWluZyAmJiB0aGlzLnNpbS5tb25zb29uUGVuZGluZykge1xuICAgICAgdGhpcy5yZW5kZXJNb25zb29uTW9kYWwodGhpcy5zaW0uZ2V0TW9uc29vblN1Y2Nlc3NPZGRzUGVyY2VudCgpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5tb25zb29uTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQcm92aW5jZVBhbmVsKGlkOiBQcm92aW5jZUlkKTogdm9pZCB7XG4gICAgY29uc3QgY2ZnID0gUFJPVklOQ0VfQllfSURbaWRdO1xuICAgIGNvbnN0IHAgPSB0aGlzLnNpbS5wcm92aW5jZXNbaWRdO1xuICAgIGNvbnN0IHN0YWJEZWx0YSA9IHRoaXMuc2ltLmdldFByb3ZpbmNlU3RhYmlsaXR5RGVsdGEoaWQpO1xuICAgIGNvbnN0IHRyaWJ1dGUgPSB0aGlzLnNpbS5nZXRQcm92aW5jZVRyaWJ1dGUoaWQpO1xuXG4gICAgdGhpcy5wcm92UmVnaW9uLnRleHRDb250ZW50ID0gY2ZnLnJlZ2lvbjtcbiAgICB0aGlzLnByb3ZOYW1lLnRleHRDb250ZW50ID0gY2ZnLm5hbWU7XG4gICAgdGhpcy5wcm92TG9yZS50ZXh0Q29udGVudCA9IGNmZy5sb3JlO1xuICAgIHRoaXMucHJvdlN0YWJpbGl0eS50ZXh0Q29udGVudCA9IGAke3Auc3RhYmlsaXR5fSVgO1xuICAgIHRoaXMucHJvdlN0YWJEZWx0YS50ZXh0Q29udGVudCA9IGAke3N0YWJEZWx0YSA+PSAwID8gJysnIDogJyd9JHtzdGFiRGVsdGF9L3N6bmA7XG4gICAgdGhpcy5wcm92U3RhYkRlbHRhLmNsYXNzTmFtZSA9IHN0YWJEZWx0YSA+PSAwID8gJ2RlbHRhLXBvcycgOiAnZGVsdGEtbmVnJztcbiAgICB0aGlzLnByb3ZUcmlidXRlLnRleHRDb250ZW50ID0gYCske3RyaWJ1dGV9YDtcblxuICAgIHRoaXMuaW52ZXN0TGlzdC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBJTlZFU1RNRU5UX09SREVSKSB7XG4gICAgICBjb25zdCBkZWYgPSBJTlZFU1RNRU5UU1trZXldO1xuICAgICAgY29uc3QgbHZsID0gcC5sZXZlbHNba2V5XTtcbiAgICAgIGNvbnN0IGNoZWNrID0gdGhpcy5zaW0uY2FuSW52ZXN0KGlkLCBrZXkpO1xuICAgICAgY29uc3QgaXNNYXggPSBsdmwgPj0gZGVmLm1heExldmVsO1xuICAgICAgY29uc3QgaXNMb2NrZWQgPSBrZXkgPT09ICdhY2FkZW15JyAmJiAhdGhpcy5zaW0uaXNBY2FkZW15VW5sb2NrZWQoKTtcblxuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgaW52ZXN0LWNhcmQke2tleSA9PT0gJ2FjYWRlbXknID8gJyBhY2FkZW15LWNhcmQnIDogJyd9JHtpc0xvY2tlZCA/ICcgbG9ja2VkLWNhcmQnIDogJyd9YDtcblxuICAgICAgY29uc3QgYnRuTGFiZWwgPSBpc01heFxuICAgICAgICA/ICdNYXN0ZXJlZCdcbiAgICAgICAgOiBpc0xvY2tlZFxuICAgICAgICAgID8gJ0VyYSBJSUknXG4gICAgICAgICAgOiBgJHtkZWYuYWN0aW9uVmVyYn0gKCR7Y2hlY2suY29zdH1nKWA7XG5cbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiaW52ZXN0LXRvcFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaW52ZXN0LW5hbWVcIj4ke2RlZi5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImludmVzdC1sdmxcIj5MdiAke2x2bH0vJHtkZWYubWF4TGV2ZWx9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImludmVzdC1kZXNjXCI+JHtkZWYuZGVzY3JpcHRpb259PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJpbnZlc3QtZm9vdGVyXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJpbnZlc3QtZWZmZWN0XCI+JHtpc0xvY2tlZCA/ICdVbmxvY2tzIGF0IEVyYSBJSUknIDogZGVmLmVmZmVjdFN1bW1hcnl9PC9zcGFuPlxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiYnRuICR7a2V5ID09PSAnYWNhZGVteScgPyAnYnRuLXRlYWwnIDogJ2J0bi1wcmltYXJ5J30gaW52ZXN0LWJ0blwiIGRhdGEta2V5PVwiJHtrZXl9XCIgJHshY2hlY2sub2sgPyAnZGlzYWJsZWQnIDogJyd9PiR7YnRuTGFiZWx9PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY29uc3QgYnRuID0gY2FyZC5xdWVyeVNlbGVjdG9yKCdidXR0b24nKSE7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zaW0uaW52ZXN0KGlkLCBrZXkgYXMgSW52ZXN0bWVudEtleSk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5pbnZlc3RMaXN0LmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTW9uc29vbk1vZGFsKG9kZHNQZXJjZW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW5BZmZvcmQgPSB0aGlzLnNpbS5yZXZlbnVlID49IE1PTlNPT05fR0FNQkxFX0NPU1Q7XG4gICAgY29uc3QgZXN0Qm9udXMgPSAxMDUgKyB0aGlzLnNpbS5nZXRUb3RhbExldmVsKCdyb2FkcycpICogODtcbiAgICB0aGlzLm1vbnNvb25PZGRzVGV4dC5pbm5lckhUTUwgPSBgU3BlbmQgPHN0cm9uZz4ke01PTlNPT05fR0FNQkxFX0NPU1R9IEdvbGQ8L3N0cm9uZz4uIEN1cnJlbnQgb2RkczogPHN0cm9uZz4ke29kZHNQZXJjZW50fSU8L3N0cm9uZz4gKGJvb3N0ZWQgYnkgUm9hZHMgJmFtcDsgQ2xpbmljcykgZm9yIGEgPHN0cm9uZz4rJHtlc3RCb251c30gR29sZDwvc3Ryb25nPiBidW1wZXIgaGFydmVzdCAmYW1wOyArOCUgU3RhYmlsaXR5XHUyMDE0b3IgcmlzayBhIGZsb29kIHNob3J0YWdlIWA7XG4gICAgdGhpcy5idG5Nb25zb29uR2FtYmxlLmRpc2FibGVkID0gIWNhbkFmZm9yZDtcbiAgICB0aGlzLmJ0bk1vbnNvb25HYW1ibGUudGV4dENvbnRlbnQgPSBjYW5BZmZvcmRcbiAgICAgID8gYEludmVzdCAke01PTlNPT05fR0FNQkxFX0NPU1R9IEdvbGRgXG4gICAgICA6IGBOZWVkICR7TU9OU09PTl9HQU1CTEVfQ09TVH0gR29sZGA7XG4gICAgdGhpcy5tb25zb29uTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZE1vZGFsKHJlc3VsdDogJ3ZpY3RvcnknIHwgJ2dhbWVvdmVyJyk6IHZvaWQge1xuICAgIGNvbnN0IHJlY29yZHMgPSB0aGlzLmdldFJlY29yZHMoKTtcbiAgICBjb25zdCBhdmdTdGFiID0gdGhpcy5zaW0uZ2V0QXZlcmFnZVN0YWJpbGl0eSgpO1xuICAgIHRoaXMuZW5kU3RhdFllYXJzLnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0ueWVhcn1gO1xuICAgIHRoaXMuZW5kU3RhdFN0YWJpbGl0eS50ZXh0Q29udGVudCA9IGAke2F2Z1N0YWJ9JWA7XG4gICAgdGhpcy5lbmRTdGF0VHJpYnV0ZS50ZXh0Q29udGVudCA9IGAke3RoaXMuc2ltLnRvdGFsVHJpYnV0ZX1gO1xuXG4gICAgaWYgKHJlc3VsdCA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICB0aGlzLmVuZEV5ZWJyb3cudGV4dENvbnRlbnQgPSBgVmljdG9yeSBcdTAwQjcgR29sZGVuIEFnZSBBY2hpZXZlZCR7cmVjb3Jkcy52aWN0b3JpZXMgPiAxID8gYCAoJHtyZWNvcmRzLnZpY3Rvcmllc31cdTAwRDcpYCA6ICcnfWA7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ0dvbGRlbiBBZ2Ugb2YgV2VsZmFyZSAmIFNjaWVuY2UnO1xuICAgICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgJ0Zyb20gRW1wZXJvciBBc2hva2FcdTIwMTlzIHNhbmRzdG9uZSBQaWxsYXIgRWRpY3RzIGFuZCBiYW55YW4tc2hhZGVkIGhpZ2h3YXlzIHRvIEd1cHRhIGFzdHJvbm9teSBhbmQgdGhlIG51bWVyYWwgWmVybywgeW91ciByZWFsbSBmbG91cmlzaGVzIGluIHBlYWNlLCB0b2xlcmFuY2UsIGFuZCBkaXNjb3ZlcnkhJztcbiAgICAgIHRoaXMuYnRuUmVzdGFydEdhbWUudGV4dENvbnRlbnQgPSAnUGxheSBBZ2Fpbic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5kRXllYnJvdy50ZXh0Q29udGVudCA9ICdJbXBlcmlhbCBGcmFjdHVyZSc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ1RoZSBFbXBpcmUgRnJhY3R1cmVzJztcbiAgICAgIHRoaXMuZW5kRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICdVbnJlc3Qgb3ZlcmNhbWUgdGhlIHByb3ZpbmNlcyBiZWZvcmUgY2xpbmljcyBhbmQgdG9sZXJhbmNlIGRlY3JlZXMgY291bGQgdW5pdGUgdGhlbS4gUmV0dXJuIGFsb25nIHRoZSBHcmFuZCBUcnVuayBSb2FkIGFuZCBoZWFsIEthbGluZ2EgZWFybHkhJztcbiAgICAgIHRoaXMuYnRuUmVzdGFydEdhbWUudGV4dENvbnRlbnQgPSAnUmVzdGFydCBSZWlnbic7XG4gICAgfVxuXG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVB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SUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLHFCQUFTLGVBQWUsRUFBRTtBQUFBLFVBQzVCO0FBQ0EseUJBQWU7QUFBQSxRQUNqQjtBQUFBLFFBQ0EsUUFBUTtBQUNOLG1CQUFTLFVBQVUsSUFBSTtBQUFBLFFBQ3pCO0FBQUEsUUFDQSxTQUFTO0FBQ1AsbUJBQVMsVUFBVSxLQUFLO0FBQUEsUUFDMUI7QUFBQSxRQUNBLGVBQWUsSUFBZ0I7QUFDN0IsY0FBSSxlQUFlLEVBQUU7QUFBQSxRQUN2QjtBQUFBLFFBQ0EsT0FBTyxJQUFnQixLQUFvQjtBQUN6QyxpQkFBTyxJQUFJLE9BQU8sSUFBSSxHQUFHO0FBQUEsUUFDM0I7QUFBQSxRQUNBLGFBQWE7QUFDWCxjQUFJLFdBQVc7QUFBQSxRQUNqQjtBQUFBLFFBQ0EsZUFBZSxRQUFpQjtBQUM5QixjQUFJLGVBQWUsTUFBTTtBQUFBLFFBQzNCO0FBQUEsUUFDQSxlQUFlO0FBQ2IsdUJBQWE7QUFBQSxRQUNmO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxRQUFJLEdBQUcsZ0JBQWdCLGNBQWM7QUFDckMsbUJBQWU7QUFDZixRQUFJLE9BQU87QUFBQSxFQUNiO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
