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

  // ../tmp/pf-build-phaser-shim-9X2d73/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-9X2d73/phaser-global-shim.cjs"(exports, module) {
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
  var OpsAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "brinkmanship_orbit_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/ops_room_bgm.mp3",
        click: "assets/audio/sfx_click.wav",
        radar: "assets/audio/sfx_radar_ping.wav",
        chime: "assets/audio/sfx_chime.wav",
        spike: "assets/audio/sfx_defcon_spike.wav",
        alarm: "assets/audio/sfx_alarm.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 900 });
      }
    }
    playClick() {
      this.manager.playSfx("click", { volume: 0.55, jitter: 0.05 });
    }
    playRadarPing() {
      this.manager.playSfx("radar", { volume: 0.5, jitter: 0.04 });
    }
    playChime() {
      this.manager.playSfx("chime", { volume: 0.68 });
    }
    playDefconSpike() {
      this.manager.playSfx("spike", { volume: 0.75 });
    }
    playAlarmKlaxon() {
      this.manager.playSfx("alarm", { volume: 0.78, minGapMs: 750 });
    }
    toggleMute() {
      const muted = this.manager.toggleMute();
      if (!muted) {
        this.unlockAndStartBgm();
        this.playClick();
      }
      return muted;
    }
    isMuted() {
      return this.manager.isMuted();
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // src/data/crises.ts
  var HOTSPOTS = {
    berlin: {
      id: "berlin",
      name: "BERLIN SECTOR",
      coordsLabel: "52.5\xB0N 13.4\xB0E",
      u: 0.522,
      v: 0.265,
      summary: "Divided air & rail corridor; frontline of European containment."
    },
    cuba: {
      id: "cuba",
      name: "CUBA / ATLANTIC",
      coordsLabel: "22.8\xB0N 82.4\xB0W",
      u: 0.268,
      v: 0.435,
      summary: "Caribbean naval quarantine zone & medium-range launch sites."
    },
    cape_canaveral: {
      id: "cape_canaveral",
      name: "CAPE CANAVERAL",
      coordsLabel: "28.5\xB0N 80.6\xB0W",
      u: 0.272,
      v: 0.395,
      summary: "Primary orbital launch complex & lunar telemetry tracking hub."
    },
    baikonur: {
      id: "baikonur",
      name: "BAIKONUR COSMODROME",
      coordsLabel: "45.9\xB0N 63.3\xB0E",
      u: 0.655,
      v: 0.305,
      summary: "Heavy-lift orbital launch site & deep-space tracking station."
    },
    geneva: {
      id: "geneva",
      name: "GENEVA SUMMIT",
      coordsLabel: "46.2\xB0N 06.1\xB0E",
      u: 0.506,
      v: 0.295,
      summary: "Neutral diplomatic venue for strategic arms-control negotiations."
    },
    moscow: {
      id: "moscow",
      name: "MOSCOW COMMAND",
      coordsLabel: "55.7\xB0N 37.6\xB0E",
      u: 0.578,
      v: 0.235,
      summary: "Direct hotline terminal & strategic deterrence headquarters."
    }
  };
  var DEFCON_LABELS = {
    5: { name: "DETENTE", color: "#10b981" },
    4: { name: "GUARDED", color: "#38bdf8" },
    3: { name: "ELEVATED", color: "#f59e0b" },
    2: { name: "HIGH ALERT", color: "#f97316" },
    1: { name: "BRINK", color: "#ef4444" }
  };
  var CRISIS_SCENARIOS = [
    {
      id: "berlin_airlift",
      year: 1948,
      eraLabel: "1948 \u2022 CONTAINMENT",
      title: "BERLIN BLOCKADE & AIRLIFT",
      hotspot: "berlin",
      secondaryHotspot: "moscow",
      briefing: "All rail, road, and canal access into West Berlin has been sealed. Two million civilians face winter shortages within weeks.",
      redLineClue: "INTERCEPT: Armed ground convoys forcing the highway checkpoint will be treated as an act of war.",
      options: [
        {
          id: "airlift",
          category: "LOGISTICS",
          title: "Round-the-Clock Airlift",
          description: "Sustain the city via treaty-protected air corridors without crossing ground checkpoints.",
          defconDelta: 0,
          scienceDelta: 10,
          trustDelta: 15,
          scoreDelta: 350,
          outcomeHeadline: "OPERATION VITTLES SUCCEEDS",
          outcomeText: "Cargo flights land every 90 seconds using precision radar approach control. The blockade fails peacefully without a shot fired.",
          milestoneUnlocked: "Berlin Airlift Radar Logistics",
          arcTarget: "geneva"
        },
        {
          id: "armored_convoy",
          category: "ESCALATION",
          title: "Armored Highway Convoy",
          description: "Send tanks down the Autobahn to smash through the roadblocks by force.",
          defconDelta: -2,
          scienceDelta: 0,
          trustDelta: -15,
          scoreDelta: 50,
          outcomeHeadline: "CHECKPOINT CLASH \u2014 DEFCON SPIKE",
          outcomeText: "Crossing the ground red line triggers mobilized artillery on both sides. Emergency mediators narrowly halt an open battle.",
          arcTarget: "moscow"
        },
        {
          id: "concede_sector",
          category: "DIPLOMACY",
          title: "Evacuate West Berlin",
          description: "Withdraw garrison forces immediately to avoid any confrontation.",
          defconDelta: 1,
          scienceDelta: 0,
          trustDelta: -20,
          scoreDelta: 100,
          outcomeHeadline: "CREDIBILITY ERODED",
          outcomeText: "Immediate tension drops, but allies lose faith in collective deterrence commitments across Europe."
        }
      ]
    },
    {
      id: "sputnik_shock",
      year: 1957,
      eraLabel: "1957 \u2022 ORBITAL DAWN",
      title: "SPUTNIK & THE SPACE RACE",
      hotspot: "baikonur",
      secondaryHotspot: "cape_canaveral",
      briefing: "An artificial satellite launched from Baikonur is transmitting radio pulses overhead every 96 minutes. Public anxiety over orbital vulnerability is soaring.",
      redLineClue: "INTERCEPT: Deploying anti-satellite interceptors or orbital weapons will trigger a militarized space race.",
      options: [
        {
          id: "civilian_space",
          category: "SCIENCE",
          title: "Civilian Aerospace & IGY Data",
          description: "Fund an open civilian space agency and launch scientific Earth-observation satellites.",
          defconDelta: 1,
          scienceDelta: 25,
          trustDelta: 12,
          scoreDelta: 400,
          outcomeHeadline: "PEACEFUL ORBITAL COMPETITION",
          outcomeText: "Explorer telemetry discovers Earth\u2019s radiation belts while keeping outer space framed around science rather than orbital bombardment.",
          milestoneUnlocked: "Civilian Space Agency & Explorer I",
          arcTarget: "cape_canaveral"
        },
        {
          id: "orbital_weapons",
          category: "ESCALATION",
          title: "Orbital Interceptor Program",
          description: "Fast-track armed anti-satellite missiles to shoot down rival spacecraft.",
          defconDelta: -2,
          scienceDelta: 10,
          trustDelta: -18,
          scoreDelta: 75,
          outcomeHeadline: "ORBITAL ARMS RACE IGNITED",
          outcomeText: "Weaponizing orbit crosses a critical strategic threshold, prompting retaliatory bomber alerts.",
          arcTarget: "baikonur"
        },
        {
          id: "dismiss_orbit",
          category: "DIPLOMACY",
          title: "Downplay Orbital Capability",
          description: "Dismiss the satellite as a propaganda stunt and freeze aerospace budgets.",
          defconDelta: 0,
          scienceDelta: -5,
          trustDelta: -10,
          scoreDelta: 120,
          outcomeHeadline: "TECHNOLOGICAL GAP WIDENS",
          outcomeText: "Tension stays flat, but allied scientific leadership falls years behind in telemetry and propulsion."
        }
      ]
    },
    {
      id: "cuban_quarantine",
      year: 1962,
      eraLabel: "1962 \u2022 OCTOBER CRISIS I",
      title: "CUBAN MISSILE CRISIS: DETECTION",
      hotspot: "cuba",
      secondaryHotspot: "cape_canaveral",
      briefing: "High-altitude U-2 reconnaissance photographs confirm medium-range nuclear missile batteries under construction 90 miles offshore.",
      redLineClue: "INTERCEPT: Direct airstrikes on missile sites will trigger automatic battlefield nuclear authorization.",
      options: [
        {
          id: "naval_quarantine",
          category: "DETERRENCE",
          title: "Naval Quarantine & UN Proof",
          description: "Establish a strict maritime quarantine line and present recon photos at the UN.",
          defconDelta: -1,
          scienceDelta: 8,
          trustDelta: 12,
          scoreDelta: 420,
          outcomeHeadline: "CALIBRATED QUARANTINE HOLDS",
          outcomeText: "The naval perimeter halts missile shipments while preserving time and face-saving room for high-level diplomacy.",
          milestoneUnlocked: "Calibrated Naval Quarantine",
          arcTarget: "cape_canaveral"
        },
        {
          id: "surprise_airstrike",
          category: "ESCALATION",
          title: "Immediate Surgical Airstrike",
          description: "Bomb the launch sites at dawn before warheads become operational.",
          defconDelta: -3,
          scienceDelta: 0,
          trustDelta: -25,
          scoreDelta: 0,
          outcomeHeadline: "RED LINE CROSSED \u2014 BRINKMANSHIP",
          outcomeText: "Airstrikes hit active coastal batteries, triggering full strategic bomber launch protocols!",
          arcTarget: "moscow"
        },
        {
          id: "un_wait",
          category: "DIPLOMACY",
          title: "Unconditional Diplomatic Wait",
          description: "Issue a protest memo and allow incoming freighters to unload unimpeded.",
          defconDelta: -1,
          scienceDelta: 0,
          trustDelta: -18,
          scoreDelta: 100,
          outcomeHeadline: "BATTERIES NEAR COMPLETION",
          outcomeText: "Without deterrence pressure, launch pads become operational, sharply raising strategic vulnerability."
        }
      ]
    },
    {
      id: "black_saturday",
      year: 1962,
      eraLabel: "1962 \u2022 OCTOBER CRISIS II",
      title: "BLACK SATURDAY: BACK-CHANNEL",
      hotspot: "cuba",
      secondaryHotspot: "moscow",
      briefing: "A recon plane is downed over Cuba while two conflicting cables arrive from Moscow: one conciliatory, one demanding missile parity in Turkey.",
      redLineClue: "INTERCEPT: Moscow seeks a dignified exit \u2014 a secret reciprocal pullback avoids public humiliation.",
      options: [
        {
          id: "back_channel",
          category: "DIPLOMACY",
          title: "Back-Channel Hotline Deal",
          description: "Pledge non-invasion publicly and commit privately to withdraw obsolete Jupiter missiles.",
          defconDelta: 2,
          scienceDelta: 5,
          trustDelta: 22,
          scoreDelta: 500,
          outcomeHeadline: "THE BRINK IS AVERTED",
          outcomeText: "Freighters reverse course, Cuban sites are dismantled under verification, and a direct Moscow\u2013Washington Hotline is established.",
          milestoneUnlocked: "Moscow\u2013Washington Hotline",
          arcTarget: "moscow"
        },
        {
          id: "hardline_ultimatum",
          category: "ESCALATION",
          title: "24-Hour Invasion Ultimatum",
          description: "Reject both cables and order amphibious assault forces to launch.",
          defconDelta: -3,
          scienceDelta: 0,
          trustDelta: -30,
          scoreDelta: 0,
          outcomeHeadline: "ESCALATION SPIRAL",
          outcomeText: "Refusing a diplomatic off-ramp locks both superpowers onto an irreversible collision course.",
          arcTarget: "cuba"
        },
        {
          id: "tighten_blockade",
          category: "DETERRENCE",
          title: "Fire Warning Shots at Subs",
          description: "Drop signaling depth charges near patrolling submarines to force surfacing.",
          defconDelta: -1,
          scienceDelta: 0,
          trustDelta: -8,
          scoreDelta: 150,
          outcomeHeadline: "NEAR-MISS IN THE ATLANTIC",
          outcomeText: "A submarine flotilla officer barely vetoes a nuclear torpedo launch. Tension spikes dangerously before talks resume.",
          arcTarget: "cuba"
        }
      ]
    },
    {
      id: "salt_talks",
      year: 1972,
      eraLabel: "1972 \u2022 ARMS CONTROL",
      title: "SALT I VERIFICATION TALKS",
      hotspot: "geneva",
      secondaryHotspot: "moscow",
      briefing: "Strategic arsenals have reached rough parity. Negotiators in Geneva can freeze ICBM launchers, but deadlock over how to verify compliance.",
      redLineClue: "INTERCEPT: On-site military inspections inside missile fields will be rejected as espionage.",
      options: [
        {
          id: "satellite_verification",
          category: "SCIENCE",
          title: "Orbital Satellite Verification",
          description: 'Ratify "National Technical Means" \u2014 mutual non-interference with reconnaissance satellites.',
          defconDelta: 1,
          scienceDelta: 22,
          trustDelta: 18,
          scoreDelta: 450,
          outcomeHeadline: "SALT I & ABM TREATY SIGNED",
          outcomeText: "Space-based orbital telemetry becomes the trusted eye of arms control, capping strategic launchers and enshrining detente.",
          milestoneUnlocked: "SALT I Satellite Verification",
          arcTarget: "moscow"
        },
        {
          id: "onsite_demand",
          category: "ESCALATION",
          title: "Demand On-Site Inspections",
          description: "Insist on unrestricted military inspectors inside rival silos or walk out.",
          defconDelta: -1,
          scienceDelta: 0,
          trustDelta: -14,
          scoreDelta: 110,
          outcomeHeadline: "GENEVA TALKS COLLAPSE",
          outcomeText: "Talks stall over sovereignty red lines, triggering a costly wave of multi-warhead MIRV deployments."
        },
        {
          id: "unverified_pledge",
          category: "DIPLOMACY",
          title: "Unverified Goodwill Freeze",
          description: "Sign an informal handshake freeze with no verification mechanism.",
          defconDelta: 0,
          scienceDelta: 5,
          trustDelta: -6,
          scoreDelta: 200,
          outcomeHeadline: "MUTUAL SUSPICION LINGERS",
          outcomeText: "Without telemetry verification, domestic hawks question compliance on both sides."
        }
      ]
    },
    {
      id: "apollo_soyuz",
      year: 1975,
      eraLabel: "1975\u20131991 \u2022 DETENTE SUMMIT",
      title: "APOLLO\u2013SOYUZ & DETENTE ACCORD",
      hotspot: "cape_canaveral",
      secondaryHotspot: "baikonur",
      briefing: "Following lunar triumphs and arms-control frameworks, engineers propose an international docking adapter to link rival capsules in Earth orbit.",
      redLineClue: "INTERCEPT: Shared technical standards and public cooperation build lasting trust for deep nuclear reductions.",
      options: [
        {
          id: "joint_docking",
          category: "SCIENCE",
          title: "Joint Orbital Docking & START",
          description: "Approve the Apollo\u2013Soyuz orbital handshake and anchor a long-term arms-reduction summit.",
          defconDelta: 1,
          scienceDelta: 28,
          trustDelta: 22,
          scoreDelta: 550,
          outcomeHeadline: "HANDSHAKE IN EARTH ORBIT",
          outcomeText: "Crews dock 140 miles above Europe, proving rival space programs can collaborate peacefully and paving the road to strategic reductions.",
          milestoneUnlocked: "Apollo\u2013Soyuz Orbital Handshake",
          arcTarget: "baikonur"
        },
        {
          id: "solo_station",
          category: "DETERRENCE",
          title: "Closed Military Space Station",
          description: "Cancel joint docking and fund a classified reconnaissance orbital platform instead.",
          defconDelta: -1,
          scienceDelta: 12,
          trustDelta: -15,
          scoreDelta: 140,
          outcomeHeadline: "DETENTE CHILLS",
          outcomeText: "Suspicion returns to orbital operations, delaying strategic arms reductions by a decade.",
          arcTarget: "moscow"
        },
        {
          id: "symbolic_flyby",
          category: "DIPLOMACY",
          title: "Radio Greeting Flyby Only",
          description: "Exchange ceremonial radio greetings from separate orbits without docking hardware.",
          defconDelta: 0,
          scienceDelta: 12,
          trustDelta: 8,
          scoreDelta: 300,
          outcomeHeadline: "CAUTIOUS COEXISTENCE",
          outcomeText: "A cordial signal in orbit keeps channels open, though deeper scientific integration waits.",
          arcTarget: "geneva"
        }
      ]
    }
  ];
  var FALSE_ALARM_EVENTS = [
    {
      id: "equinox_glint",
      station: "EARLY-WARNING SATELLITE OKO-4",
      hotspot: "moscow",
      clue: "TELEMETRY SIGNATURE: 5 high-altitude IR flashes over Montana. Ground over-the-horizon radar shows ZERO ballistic tracks; matches spring equinox sunlight glinting off high-altitude cirrus clouds.",
      durationSec: 9.5,
      verifiedReport: "ALARM CLEARED: Confirmed solar glint false positive. Calm telemetry verification prevented accidental retaliation."
    },
    {
      id: "training_tape",
      station: "NORAD CHEYENNE TELEMETRY",
      hotspot: "cape_canaveral",
      clue: "TELEMETRY SIGNATURE: 220 incoming tracks on console display, but PAVE PAWS coastal radars and BMEWS polar arrays report 0 live returns. Checksum matches Test Scenario Tape #46.",
      durationSec: 9,
      verifiedReport: "ALARM CLEARED: Faulty training tape isolated from live command bus. Deterrence discipline held."
    },
    {
      id: "moonrise_radar",
      station: "THULE POLAR RADAR ARRAY",
      hotspot: "berlin",
      clue: "TELEMETRY SIGNATURE: Massive metallic return rising over Norway at 2,500 miles range. Angular velocity matches lunar rise above the horizon, not an ICBM arc.",
      durationSec: 9,
      verifiedReport: "ALARM CLEARED: Confirmed moonrise radar echo. Command composure prevented false escalation."
    }
  ];
  function computeStrategicRank(victory, defcon, science, trust) {
    if (!victory || defcon <= 1) return "NUCLEAR BRINK \u2014 DEFCON 1";
    if (defcon >= 5 && science >= 70 && trust >= 75) return "ARCHITECT OF DETENTE";
    if (defcon >= 4 && science >= 55 && trust >= 60) return "MASTER OF BRINKMANSHIP";
    if (defcon >= 3) return "STRATEGIC STABILIZER";
    return "SURVIVOR ON THE EDGE";
  }

  // src/scenes/TelemetryMapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var TelemetryMapScene = class extends import_phaser.default.Scene {
    bus;
    mapImage;
    orbitGraphics;
    arcGraphics;
    reticleGraphics;
    satelliteSprite;
    capsuleSprite;
    hotspots = /* @__PURE__ */ new Map();
    mapRect = { x: 0, y: 0, width: 1280, height: 640 };
    elapsed = 0;
    pulsePhase = 0;
    visualState = {
      activeHotspot: "berlin",
      secondaryHotspot: "moscow",
      defcon: 4,
      science: 10,
      alarmActive: false
    };
    resizeHandler;
    syncHandler;
    pingHandler;
    activePings = [];
    constructor() {
      super({ key: "TelemetryMapScene" });
    }
    init(data) {
      if (data?.bus) {
        this.bus = data.bus;
      }
      if (data?.initialState) {
        this.visualState = { ...data.initialState };
      }
      this.elapsed = 0;
      this.pulsePhase = 0;
      this.activePings = [];
      this.hotspots.clear();
    }
    preload() {
      this.load.image("world_map", "assets/backgrounds/world_telemetry_map.png");
      this.load.image("satellite_blip", "assets/sprites/satellite_blip.png");
      this.load.image("orbital_capsule", "assets/sprites/orbital_capsule.png");
    }
    create() {
      this.cameras.main.setBackgroundColor("#0b1117");
      this.mapImage = this.add.image(0, 0, "world_map").setOrigin(0.5, 0.5).setDepth(1);
      this.orbitGraphics = this.add.graphics().setDepth(3);
      this.arcGraphics = this.add.graphics().setDepth(4);
      this.reticleGraphics = this.add.graphics().setDepth(6);
      this.satelliteSprite = this.add.image(0, 0, "satellite_blip").setDepth(5).setScale(0.14);
      this.capsuleSprite = this.add.image(0, 0, "orbital_capsule").setDepth(5).setScale(0.15);
      Object.keys(HOTSPOTS).forEach((id) => {
        const def = HOTSPOTS[id];
        const container = this.add.container(0, 0).setDepth(7);
        const pulseRing = this.add.circle(0, 0, 14, 3718648, 0.14).setStrokeStyle(1.5, 3718648, 0.75);
        const coreDot = this.add.circle(0, 0, 5, 3718648, 1).setStrokeStyle(1.5, 16777215, 0.9);
        const label = this.add.text(10, -14, def.name, {
          fontFamily: '"SpaceMono", monospace',
          fontSize: "11px",
          color: "#cbd5e1",
          backgroundColor: "rgba(11, 17, 23, 0.78)",
          padding: { x: 4, y: 2 }
        }).setOrigin(0, 0.5);
        const hitZone = this.add.zone(0, 0, 44, 44).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          this.activePings.push({ id, age: 0, color: 3718648 });
          this.bus?.emit("hotspot-selected", id);
        });
        container.add([pulseRing, coreDot, label, hitZone]);
        this.hotspots.set(id, { id, container, coreDot, pulseRing, label, hitZone });
      });
      this.layoutBoard(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layoutBoard(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.syncHandler = (next) => {
        this.visualState = { ...next };
        this.updateHotspotStyles();
      };
      this.pingHandler = (hotspotId, color) => {
        this.activePings.push({ id: hotspotId, age: 0, color });
      };
      this.bus?.on("telemetry-sync", this.syncHandler);
      this.bus?.on("telemetry-ping", this.pingHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        if (this.syncHandler) {
          this.bus?.off("telemetry-sync", this.syncHandler);
        }
        if (this.pingHandler) {
          this.bus?.off("telemetry-ping", this.pingHandler);
        }
      });
      this.updateHotspotStyles();
      this.bus?.emit("scene-ready");
    }
    advanceSim(seconds) {
      this.stepVisuals(seconds);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.stepVisuals(dt);
    }
    stepVisuals(dt) {
      this.elapsed += dt;
      this.pulsePhase = (this.pulsePhase + dt * 1.6) % (Math.PI * 2);
      for (let i = this.activePings.length - 1; i >= 0; i--) {
        this.activePings[i].age += dt;
        if (this.activePings[i].age > 1.4) {
          this.activePings.splice(i, 1);
        }
      }
      this.drawOrbitsAndSpacecraft();
      this.drawTacticalArcsAndReticle();
      this.animateHotspots();
    }
    layoutBoard(width, height) {
      if (!this.mapImage) return;
      const safeW = Math.max(width, 320);
      const safeH = Math.max(height, 240);
      const mapAspect = 2048 / 1024;
      const viewAspect = safeW / safeH;
      let drawW;
      let drawH;
      if (viewAspect > mapAspect) {
        drawW = safeW;
        drawH = safeW / mapAspect;
      } else {
        drawH = safeH;
        drawW = safeH * mapAspect;
      }
      const centerY = safeH * 0.48;
      const centerX = safeW * 0.5;
      this.mapImage.setPosition(centerX, centerY);
      this.mapImage.setDisplaySize(drawW, drawH);
      this.mapRect = {
        x: centerX - drawW * 0.5,
        y: centerY - drawH * 0.5,
        width: drawW,
        height: drawH
      };
      const compact = safeW < 900 || safeH < 480;
      const spriteScale = compact ? 0.1 : 0.14;
      this.satelliteSprite?.setScale(spriteScale);
      this.capsuleSprite?.setScale(spriteScale * 1.08);
      this.hotspots.forEach((node, id) => {
        const pos = this.uvToScreen(HOTSPOTS[id].u, HOTSPOTS[id].v);
        node.container.setPosition(pos.x, pos.y);
        node.label.setFontSize(compact ? "10px" : "11px");
        if (id === "cuba") {
          node.label.setOrigin(0, 0).setPosition(10, 6);
        } else if (id === "geneva") {
          node.label.setOrigin(1, 0).setPosition(-10, 8);
        } else {
          node.label.setOrigin(0, 0.5).setPosition(10, -12);
        }
      });
    }
    uvToScreen(u, v) {
      return {
        x: this.mapRect.x + u * this.mapRect.width,
        y: this.mapRect.y + v * this.mapRect.height
      };
    }
    updateHotspotStyles() {
      this.hotspots.forEach((node, id) => {
        const isPrimary = id === this.visualState.activeHotspot;
        const isSecondary = id === this.visualState.secondaryHotspot;
        const accent = this.visualState.alarmActive ? 15680580 : isPrimary ? 16096779 : isSecondary ? 1096065 : 3718648;
        node.coreDot.setFillStyle(accent, 1);
        node.pulseRing.setFillStyle(accent, isPrimary ? 0.22 : 0.1);
        node.pulseRing.setStrokeStyle(isPrimary ? 2 : 1.2, accent, isPrimary ? 0.9 : 0.55);
        node.label.setColor(isPrimary ? "#fef08a" : isSecondary ? "#a7f3d0" : "#94a3b8");
      });
    }
    animateHotspots() {
      const pulse = 0.5 + 0.5 * Math.sin(this.pulsePhase);
      this.hotspots.forEach((node, id) => {
        const isPrimary = id === this.visualState.activeHotspot;
        const scale = isPrimary ? 1.05 + pulse * 0.45 : 0.85 + pulse * 0.18;
        node.pulseRing.setScale(scale);
        node.pulseRing.setAlpha(isPrimary ? 0.9 - pulse * 0.45 : 0.5 - pulse * 0.2);
      });
    }
    drawOrbitsAndSpacecraft() {
      this.orbitGraphics.clear();
      const t1 = this.elapsed * 0.045 % 1;
      const satPos = this.drawSinusoidalOrbit(0.37, 0.17, 0.18, 16096779, 0.42, t1);
      this.satelliteSprite.setPosition(satPos.x, satPos.y);
      this.satelliteSprite.setRotation(this.elapsed * 0.5);
      const t2 = (this.elapsed * 0.036 + 0.52) % 1;
      const cyanAlpha = 0.28 + this.visualState.science / 100 * 0.42;
      const capPos = this.drawSinusoidalOrbit(0.41, 0.14, 0.65, 3718648, cyanAlpha, t2);
      this.capsuleSprite.setPosition(capPos.x, capPos.y);
      this.capsuleSprite.setRotation(capPos.angle + Math.PI / 2);
      this.capsuleSprite.setAlpha(0.65 + this.visualState.science / 100 * 0.35);
    }
    drawSinusoidalOrbit(centerV, ampV, phaseOffset, color, alpha, craftT) {
      const steps = 64;
      this.orbitGraphics.lineStyle(1.4, color, alpha);
      for (let i = 0; i < steps; i += 2) {
        const u0 = i / steps;
        const u1 = (i + 1) / steps;
        const v0 = centerV + Math.sin((u0 + phaseOffset) * Math.PI * 2) * ampV;
        const v1 = centerV + Math.sin((u1 + phaseOffset) * Math.PI * 2) * ampV;
        const p0 = this.uvToScreen(u0, v0);
        const p1 = this.uvToScreen(u1, v1);
        this.orbitGraphics.lineBetween(p0.x, p0.y, p1.x, p1.y);
      }
      const vNow = centerV + Math.sin((craftT + phaseOffset) * Math.PI * 2) * ampV;
      const vNext = centerV + Math.sin((craftT + 0.01 + phaseOffset) * Math.PI * 2) * ampV;
      const pNow = this.uvToScreen(craftT, vNow);
      const pNext = this.uvToScreen(craftT + 0.01, vNext);
      return {
        x: pNow.x,
        y: pNow.y,
        angle: Math.atan2(pNext.y - pNow.y, pNext.x - pNow.x)
      };
    }
    drawTacticalArcsAndReticle() {
      this.arcGraphics.clear();
      this.reticleGraphics.clear();
      const primaryDef = HOTSPOTS[this.visualState.activeHotspot];
      const p1 = this.uvToScreen(primaryDef.u, primaryDef.v);
      if (this.visualState.secondaryHotspot) {
        const secDef = HOTSPOTS[this.visualState.secondaryHotspot];
        const p2 = this.uvToScreen(secDef.u, secDef.v);
        const midX = (p1.x + p2.x) * 0.5;
        const midY = Math.min(p1.y, p2.y) - Math.max(36, Math.abs(p2.x - p1.x) * 0.18);
        const arcColor = this.visualState.alarmActive ? 15680580 : this.visualState.defcon <= 2 ? 16347926 : 1096065;
        const curve = new import_phaser.default.Curves.QuadraticBezier(
          new import_phaser.default.Math.Vector2(p1.x, p1.y),
          new import_phaser.default.Math.Vector2(midX, midY),
          new import_phaser.default.Math.Vector2(p2.x, p2.y)
        );
        this.arcGraphics.lineStyle(2, arcColor, 0.55);
        curve.draw(this.arcGraphics, 28);
        const sigT = this.elapsed * 0.45 % 1;
        const sigPt = curve.getPoint(sigT);
        this.arcGraphics.fillStyle(arcColor, 0.95);
        this.arcGraphics.fillCircle(sigPt.x, sigPt.y, 3.5);
      }
      const reticleColor = this.visualState.alarmActive ? 15680580 : this.visualState.defcon <= 2 ? 16347926 : 16096779;
      const radius = 24 + Math.sin(this.elapsed * 3.2) * 3;
      const rot = this.elapsed * 0.65;
      this.reticleGraphics.lineStyle(1.8, reticleColor, 0.85);
      for (let k = 0; k < 4; k++) {
        const a0 = rot + k * Math.PI / 2 - 0.28;
        const a1 = rot + k * Math.PI / 2 + 0.28;
        this.reticleGraphics.beginPath();
        this.reticleGraphics.arc(p1.x, p1.y, radius, a0, a1);
        this.reticleGraphics.strokePath();
      }
      const sweepAngle = this.elapsed * 1.4;
      const sweepLen = 58;
      this.reticleGraphics.lineStyle(1.4, reticleColor, 0.42);
      this.reticleGraphics.lineBetween(
        p1.x,
        p1.y,
        p1.x + Math.cos(sweepAngle) * sweepLen,
        p1.y + Math.sin(sweepAngle) * sweepLen
      );
      for (const ping of this.activePings) {
        const def = HOTSPOTS[ping.id];
        const pos = this.uvToScreen(def.u, def.v);
        const t = ping.age / 1.4;
        const r = 10 + t * 64;
        this.reticleGraphics.lineStyle(2, ping.color, Math.max(0, 1 - t));
        this.reticleGraphics.strokeCircle(pos.x, pos.y, r);
      }
    }
  };

  // src/ui/HudController.ts
  function categoryTagClass(cat) {
    switch (cat) {
      case "ESCALATION":
        return "tag-escalate";
      case "DIPLOMACY":
        return "tag-diplomacy";
      case "SCIENCE":
        return "tag-science";
      case "LOGISTICS":
        return "tag-logistics";
      default:
        return "";
    }
  }
  var HudController = class {
    bus;
    topHud = document.getElementById("top-hud");
    hudEra = document.getElementById("hud-era");
    hudDefconPips = document.getElementById("hud-defcon-pips");
    hudDefconTag = document.getElementById("hud-defcon-tag");
    hudScienceVal = document.getElementById("hud-science-val");
    hudScienceBar = document.getElementById("hud-science-bar");
    hudTrustVal = document.getElementById("hud-trust-val");
    hudTrustBar = document.getElementById("hud-trust-bar");
    hudScore = document.getElementById("hud-score");
    btnMute = document.getElementById("btn-mute");
    mapIntelChip = document.getElementById("map-intel-chip");
    crisisDock = document.getElementById("crisis-dock");
    alarmStrobe = document.getElementById("alarm-strobe");
    titleModal = document.getElementById("title-modal");
    titleBestRecord = document.getElementById("title-best-record");
    btnStart = document.getElementById("btn-start");
    alarmModal = document.getElementById("alarm-modal");
    alarmCountdown = document.getElementById("alarm-countdown");
    alarmTimerFill = document.getElementById("alarm-timer-fill");
    alarmClue = document.getElementById("alarm-clue");
    btnAlarmHold = document.getElementById("btn-alarm-hold");
    btnAlarmLaunch = document.getElementById("btn-alarm-launch");
    endModal = document.getElementById("end-modal");
    endCard = document.getElementById("end-card");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endCopy = document.getElementById("end-copy");
    endDefcon = document.getElementById("end-defcon");
    endScience = document.getElementById("end-science");
    endScore = document.getElementById("end-score");
    endMilestones = document.getElementById("end-milestones");
    btnRestart = document.getElementById("btn-restart");
    intelTimeoutId = null;
    lastRenderedKey = "";
    constructor(bus) {
      this.bus = bus;
      this.btnStart.disabled = true;
      this.btnStart.addEventListener("click", () => this.bus.emit("ui-start"));
      this.btnRestart.addEventListener("click", () => this.bus.emit("ui-restart"));
      this.btnMute.addEventListener("click", () => this.bus.emit("ui-toggle-mute"));
      this.btnAlarmHold.addEventListener("click", () => this.bus.emit("ui-alarm-decision", true));
      this.btnAlarmLaunch.addEventListener("click", () => this.bus.emit("ui-alarm-decision", false));
    }
    setSceneReady() {
      this.btnStart.disabled = false;
    }
    setBestRecord(record) {
      if (record.bestScore > 0 && record.bestRank) {
        this.titleBestRecord.textContent = `BEST RECORD: ${record.bestRank} \u2022 ${record.bestScore} PTS`;
        this.titleBestRecord.classList.remove("hidden");
      }
    }
    updateMuteButton(muted) {
      this.btnMute.textContent = muted ? "SFX OFF" : "SFX ON";
    }
    showHotspotIntel(id) {
      const def = HOTSPOTS[id];
      this.mapIntelChip.innerHTML = `<strong>${def.name}</strong> (${def.coordsLabel})<br/>${def.summary}`;
      this.mapIntelChip.classList.remove("hidden");
      if (this.intelTimeoutId !== null) {
        window.clearTimeout(this.intelTimeoutId);
      }
      this.intelTimeoutId = window.setTimeout(() => {
        this.mapIntelChip.classList.add("hidden");
      }, 4500);
    }
    render(state) {
      this.alarmStrobe.classList.remove("defcon-high", "alarm-critical");
      if (state.alarmActive || state.defcon === 1) {
        this.alarmStrobe.classList.add("alarm-critical");
      } else if (state.defcon === 2) {
        this.alarmStrobe.classList.add("defcon-high");
      }
      const isTitle = state.screen === "title";
      const isPlaying = state.screen === "playing";
      const isEnd = state.screen === "gameover";
      this.titleModal.classList.toggle("hidden", !isTitle);
      this.topHud.classList.toggle("hidden", !isPlaying);
      this.crisisDock.classList.toggle("hidden", !isPlaying || state.alarmActive);
      this.alarmModal.classList.toggle("hidden", !(isPlaying && state.alarmActive));
      this.endModal.classList.toggle("hidden", !isEnd);
      if (!isPlaying) {
        this.mapIntelChip.classList.add("hidden");
      }
      if (isPlaying) {
        this.hudEra.textContent = `${state.year} \u2022 ${Math.min(state.crisisIndex + 1, state.totalCrises)}/${state.totalCrises}`;
        const pips = this.hudDefconPips.querySelectorAll(".defcon-pip");
        pips.forEach((pip) => {
          const lvl = Number(pip.dataset.level);
          pip.className = "defcon-pip";
          if (lvl === state.defcon) {
            pip.classList.add(`active-${lvl}`);
          }
        });
        const defInfo = DEFCON_LABELS[state.defcon];
        this.hudDefconTag.textContent = defInfo.name;
        this.hudDefconTag.style.color = defInfo.color;
        this.hudScienceVal.textContent = `${state.science}%`;
        this.hudScienceBar.style.width = `${state.science}%`;
        this.hudTrustVal.textContent = `${state.trust}%`;
        this.hudTrustBar.style.width = `${state.trust}%`;
        this.hudScore.textContent = `${state.score}`;
      }
      if (isPlaying && state.alarmActive && state.currentAlarm) {
        const rem = Math.max(0, state.alarmRemainingSec);
        const pct = state.alarmTotalSec > 0 ? rem / state.alarmTotalSec * 100 : 0;
        this.alarmCountdown.textContent = `${rem.toFixed(1)}s`;
        this.alarmTimerFill.style.width = `${pct.toFixed(1)}%`;
        this.alarmClue.innerHTML = `<strong>${state.currentAlarm.station}</strong><br/>${state.currentAlarm.clue}`;
      }
      const renderKey = `${state.screen}:${state.phase}:${state.crisisIndex}:${state.lastOutcome?.headline ?? ""}`;
      if (renderKey !== this.lastRenderedKey) {
        this.lastRenderedKey = renderKey;
        if (isPlaying && !state.alarmActive) {
          if (state.phase === "briefing") {
            this.renderBriefing(state);
          } else if (state.phase === "outcome" && state.lastOutcome) {
            this.renderOutcome(state);
          }
        } else if (isEnd) {
          this.renderEndScreen(state);
        }
      }
    }
    renderBriefing(state) {
      const crisis = CRISIS_SCENARIOS[state.crisisIndex];
      if (!crisis) return;
      const hotspotName = HOTSPOTS[crisis.hotspot].name;
      const optionsHtml = crisis.options.map((opt, idx) => {
        const escalateClass = opt.category === "ESCALATION" ? "posture-escalate" : "";
        return `
          <button type="button" class="option-card ${escalateClass}" data-option-index="${idx}">
            <div class="opt-top">
              <span class="opt-tag ${categoryTagClass(opt.category)}">${opt.category}</span>
              <span class="opt-key">${idx + 1}</span>
            </div>
            <div class="opt-title">${opt.title}</div>
            <div class="opt-desc">${opt.description}</div>
          </button>
        `;
      }).join("");
      this.crisisDock.innerHTML = `
      <div class="crisis-header">
        <div class="crisis-title-wrap">
          <span class="crisis-badge">${crisis.eraLabel}</span>
          <h2 class="crisis-title">${crisis.title}</h2>
        </div>
        <span class="crisis-badge" style="color:#fcd34d;border-color:rgba(245,158,11,0.45);background:rgba(245,158,11,0.14);">${hotspotName}</span>
      </div>
      <p class="crisis-brief">${crisis.briefing}</p>
      <div class="redline-strip">
        <span class="redline-tag">RED LINE</span>
        <span>${crisis.redLineClue}</span>
      </div>
      <div class="options-grid">${optionsHtml}</div>
    `;
      this.crisisDock.querySelectorAll("[data-option-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.optionIndex);
          this.bus.emit("ui-choose-option", idx);
        });
      });
    }
    renderOutcome(state) {
      const out = state.lastOutcome;
      if (!out) return;
      const defDeltaText = out.defconDelta > 0 ? `DEFCON SAFER (+${out.defconDelta})` : out.defconDelta < 0 ? `DEFCON SPIKE (${out.defconDelta})` : "DEFCON STEADY";
      const defClass = out.defconDelta > 0 ? "good" : out.defconDelta < 0 ? "bad" : "neutral";
      const sciClass = out.scienceDelta > 0 ? "good" : out.scienceDelta < 0 ? "bad" : "neutral";
      const trustClass = out.trustDelta > 0 ? "good" : out.trustDelta < 0 ? "bad" : "neutral";
      const milestoneHtml = out.milestoneUnlocked ? `<div class="milestone-banner">MILESTONE UNLOCKED: ${out.milestoneUnlocked}</div>` : "";
      const isLast = state.crisisIndex >= state.totalCrises - 1 && !out.isAlarmResult;
      const btnLabel = isLast ? "VIEW FINAL DEBRIEF" : "NEXT TELEMETRY BRIEFING";
      this.crisisDock.innerHTML = `
      <div class="outcome-box">
        <div class="crisis-header">
          <div class="crisis-title-wrap">
            <span class="crisis-badge">TELEMETRY DISPATCH</span>
            <h2 class="crisis-title">${out.headline}</h2>
          </div>
        </div>
        <p class="crisis-brief">${out.text}</p>
        <div class="outcome-deltas">
          <span class="delta-pill ${defClass}">${defDeltaText}</span>
          <span class="delta-pill ${sciClass}">SPACE ${out.scienceDelta >= 0 ? "+" : ""}${out.scienceDelta}%</span>
          <span class="delta-pill ${trustClass}">TRUST ${out.trustDelta >= 0 ? "+" : ""}${out.trustDelta}%</span>
        </div>
        ${milestoneHtml}
        <button id="btn-continue" type="button" class="primary-btn">${btnLabel}</button>
      </div>
    `;
      const btn = document.getElementById("btn-continue");
      btn?.addEventListener("click", () => this.bus.emit("ui-continue"));
    }
    renderEndScreen(state) {
      this.endCard.classList.toggle("alarm-card", !state.victory);
      this.endKicker.textContent = state.victory ? "COLD WAR DETENTE ACHIEVED \u2022 1947\u20131991" : "DEFCON 1 \u2014 CATASTROPHIC ESCALATION";
      this.endKicker.style.color = state.victory ? "#10b981" : "#fca5a5";
      this.endTitle.textContent = state.rankTitle;
      if (state.victory) {
        this.endCopy.textContent = `You guided global deterrence through six historic Cold War crises and verified ${state.alarmsResolved} early-warning radar anomalies without crossing the nuclear brink.`;
      } else {
        this.endCopy.textContent = "Escalation crossed the nuclear threshold at DEFCON 1. Re-examine opponent red lines and verify early-warning telemetry before authorizing force.";
      }
      this.endDefcon.textContent = `DEFCON ${state.defcon}`;
      this.endDefcon.style.color = DEFCON_LABELS[state.defcon].color;
      this.endScience.textContent = `${state.science}%`;
      this.endScore.textContent = `${state.trust}% / ${state.score}`;
      if (state.milestones.length > 0) {
        this.endMilestones.innerHTML = state.milestones.map((m) => `<span class="milestone-chip">${m}</span>`).join("");
      } else {
        this.endMilestones.innerHTML = '<span class="milestone-chip" style="color:#94a3b8;border-color:rgba(148,163,184,0.35);">No Detente Milestones Unlocked</span>';
      }
    }
  };

  // src/main.ts
  var STORAGE_KEY_LIFETIME = "brinkmanship_orbit_lifetime_v1";
  var DEFAULT_LIFETIME = {
    bestScore: 0,
    bestRank: "",
    runsCompleted: 0
  };
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }
  function clampDefcon(val) {
    return clamp(Math.round(val), 1, 5);
  }
  function createInitialState() {
    return {
      screen: "title",
      phase: "briefing",
      crisisIndex: 0,
      totalCrises: CRISIS_SCENARIOS.length,
      year: CRISIS_SCENARIOS[0].year,
      defcon: 4,
      science: 10,
      trust: 45,
      score: 0,
      lives: 4,
      milestones: [],
      activeHotspot: CRISIS_SCENARIOS[0].hotspot,
      alarmActive: false,
      alarmRemainingSec: 0,
      alarmTotalSec: 0,
      currentAlarm: null,
      lastOutcome: null,
      victory: false,
      rankTitle: "",
      alarmsResolved: 0,
      player: {
        role: "Senior Diplomatic & Aerospace Advisor",
        activeHotspot: CRISIS_SCENARIOS[0].hotspot
      }
    };
  }
  var BrinkmanshipApp = class {
    state = createInitialState();
    bus = new eventemitter3_default();
    audio = new OpsAudio();
    hud = new HudController(this.bus);
    phaserGame;
    mapScene = null;
    lifetime = { ...DEFAULT_LIFETIME };
    paused = false;
    alarmQueueIndices = /* @__PURE__ */ new Set([1, 3]);
    // Trigger false radar alarms after Crisis 2 & Crisis 4
    nextAlarmCursor = 0;
    alarmKlaxonAccum = 0;
    lastGamepadButtons = [];
    rafId = 0;
    lastTickMs = 0;
    async boot() {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 600))
        ]);
      } catch {
      }
      const rawLifetime = await loadState(STORAGE_KEY_LIFETIME, DEFAULT_LIFETIME);
      this.lifetime = {
        bestScore: Number.isFinite(rawLifetime?.bestScore) ? Number(rawLifetime.bestScore) : 0,
        bestRank: typeof rawLifetime?.bestRank === "string" ? rawLifetime.bestRank : "",
        runsCompleted: Number.isFinite(rawLifetime?.runsCompleted) ? Number(rawLifetime.runsCompleted) : 0
      };
      this.hud.setBestRecord(this.lifetime);
      this.hud.updateMuteButton(this.audio.isMuted());
      void this.audio.preload();
      this.bindEvents();
      const scene = new TelemetryMapScene();
      this.mapScene = scene;
      this.phaserGame = new import_phaser2.default.Game({
        type: import_phaser2.default.AUTO,
        parent: "game-container",
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: "#0b1117",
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
      this.phaserGame.scene.start("TelemetryMapScene", {
        bus: this.bus,
        initialState: this.buildVisualState()
      });
      this.phaserGame.events.once("ready", () => {
        const canvas = this.phaserGame.canvas;
        if (canvas) {
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }
      });
      registerAutoSave(() => ({ [STORAGE_KEY_LIFETIME]: this.lifetime }), {
        intervalMs: 15e3
      });
      window.game = {
        state: this.state,
        sim: (seconds) => this.stepSimulation(seconds),
        pause: () => {
          this.paused = true;
        },
        resume: () => {
          this.paused = false;
        },
        startGame: () => this.startGame(),
        chooseOption: (idx) => this.chooseOption(idx),
        continueNext: () => this.continueNext(),
        resolveAlarm: (holdFire) => this.resolveAlarm(holdFire),
        restart: () => this.restartGame()
      };
      this.hud.render(this.state);
      this.lastTickMs = performance.now();
      this.rafId = requestAnimationFrame((now) => this.tickLoop(now));
    }
    bindEvents() {
      this.bus.on("scene-ready", () => {
        this.hud.setSceneReady();
        this.syncTelemetryScene();
      });
      this.bus.on("hotspot-selected", (id) => {
        this.audio.unlockAndStartBgm();
        this.audio.playRadarPing();
        this.hud.showHotspotIntel(id);
      });
      this.bus.on("ui-start", () => this.startGame());
      this.bus.on("ui-restart", () => this.restartGame());
      this.bus.on("ui-choose-option", (idx) => this.chooseOption(idx));
      this.bus.on("ui-continue", () => this.continueNext());
      this.bus.on("ui-alarm-decision", (holdFire) => this.resolveAlarm(holdFire));
      this.bus.on("ui-toggle-mute", () => {
        const muted = this.audio.toggleMute();
        this.hud.updateMuteButton(muted);
      });
      window.addEventListener("keydown", (e) => {
        if (e.repeat) return;
        if (e.key === "m" || e.key === "M") {
          const muted = this.audio.toggleMute();
          this.hud.updateMuteButton(muted);
          return;
        }
        if (this.state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.startGame();
          return;
        }
        if (this.state.screen === "gameover" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.restartGame();
          return;
        }
        if (this.state.screen === "playing") {
          if (this.state.alarmActive) {
            if (e.key === "1" || e.key === "Enter" || e.key === "h" || e.key === "H") {
              this.resolveAlarm(true);
            } else if (e.key === "2" || e.key === "l" || e.key === "L") {
              this.resolveAlarm(false);
            }
            return;
          }
          if (this.state.phase === "briefing") {
            const num = Number(e.key);
            if (num >= 1 && num <= 4) {
              this.chooseOption(num - 1);
            }
          } else if (this.state.phase === "outcome" && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            this.continueNext();
          }
        }
      });
    }
    tickLoop(now) {
      const dt = Math.min((now - this.lastTickMs) / 1e3, 0.1);
      this.lastTickMs = now;
      if (!this.paused) {
        this.updateLogic(dt);
        this.pollGamepad();
      }
      this.rafId = requestAnimationFrame((t) => this.tickLoop(t));
    }
    stepSimulation(seconds) {
      const total = Math.max(0, seconds);
      const step = 1 / 60;
      let remaining = total;
      while (remaining > 1e-4) {
        const dt = Math.min(step, remaining);
        this.updateLogic(dt);
        this.mapScene?.advanceSim(dt);
        remaining -= dt;
      }
      this.hud.render(this.state);
    }
    updateLogic(dt) {
      if (this.state.screen === "playing" && this.state.alarmActive) {
        this.state.alarmRemainingSec = Math.max(0, this.state.alarmRemainingSec - dt);
        this.alarmKlaxonAccum += dt;
        if (this.alarmKlaxonAccum >= 1.35) {
          this.alarmKlaxonAccum = 0;
          this.audio.playAlarmKlaxon();
        }
        if (this.state.alarmRemainingSec <= 0) {
          this.handleAlarmTimeout();
        } else {
          this.hud.render(this.state);
        }
      }
    }
    pollGamepad() {
      const pads = navigator.getGamepads?.();
      if (!pads) return;
      const pad = pads.find((p) => p && p.connected);
      if (!pad) return;
      const pressed = (idx) => {
        const cur = Boolean(pad.buttons[idx]?.pressed);
        const prev = Boolean(this.lastGamepadButtons[idx]);
        this.lastGamepadButtons[idx] = cur;
        return cur && !prev;
      };
      if (this.state.screen === "title" && (pressed(0) || pressed(9))) {
        this.startGame();
      } else if (this.state.screen === "gameover" && (pressed(0) || pressed(9))) {
        this.restartGame();
      } else if (this.state.screen === "playing") {
        if (this.state.alarmActive) {
          if (pressed(0)) this.resolveAlarm(true);
          else if (pressed(1)) this.resolveAlarm(false);
        } else if (this.state.phase === "briefing") {
          if (pressed(0)) this.chooseOption(0);
          else if (pressed(1)) this.chooseOption(1);
          else if (pressed(2)) this.chooseOption(2);
        } else if (this.state.phase === "outcome" && pressed(0)) {
          this.continueNext();
        }
      }
    }
    startGame() {
      this.audio.unlockAndStartBgm();
      this.audio.playRadarPing();
      this.resetRunState("playing");
      this.bus.emit("telemetry-ping", this.state.activeHotspot, 16096779);
    }
    restartGame() {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.resetRunState("playing");
      this.bus.emit("telemetry-ping", this.state.activeHotspot, 3718648);
    }
    resetRunState(screen) {
      const fresh = createInitialState();
      Object.assign(this.state, fresh, { screen });
      this.nextAlarmCursor = 0;
      this.alarmKlaxonAccum = 0;
      this.syncTelemetryScene();
      this.hud.render(this.state);
    }
    chooseOption(index) {
      if (this.state.screen !== "playing" || this.state.phase !== "briefing" || this.state.alarmActive) {
        return;
      }
      const crisis = CRISIS_SCENARIOS[this.state.crisisIndex];
      const opt = crisis?.options[index];
      if (!opt) return;
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      const nextDefcon = clampDefcon(this.state.defcon + opt.defconDelta);
      this.state.defcon = nextDefcon;
      this.state.lives = Math.max(0, nextDefcon - 1);
      this.state.science = clamp(this.state.science + opt.scienceDelta, 0, 100);
      this.state.trust = clamp(this.state.trust + opt.trustDelta, 0, 100);
      this.state.score = Math.max(0, this.state.score + opt.scoreDelta);
      if (opt.milestoneUnlocked && !this.state.milestones.includes(opt.milestoneUnlocked)) {
        this.state.milestones.push(opt.milestoneUnlocked);
      }
      if (this.state.defcon <= 1) {
        this.audio.playDefconSpike();
        this.finishGame(false);
        return;
      }
      if (opt.defconDelta < 0) {
        this.audio.playDefconSpike();
        this.bus.emit("telemetry-ping", crisis.hotspot, 15680580);
      } else if (opt.milestoneUnlocked || opt.defconDelta > 0) {
        this.audio.playChime();
        this.bus.emit("telemetry-ping", opt.arcTarget ?? crisis.hotspot, 1096065);
      } else {
        this.audio.playRadarPing();
        this.bus.emit("telemetry-ping", crisis.hotspot, 3718648);
      }
      this.state.lastOutcome = {
        headline: opt.outcomeHeadline,
        text: opt.outcomeText,
        defconDelta: opt.defconDelta,
        scienceDelta: opt.scienceDelta,
        trustDelta: opt.trustDelta,
        milestoneUnlocked: opt.milestoneUnlocked
      };
      this.state.phase = "outcome";
      this.syncTelemetryScene(opt.arcTarget);
      this.hud.render(this.state);
    }
    continueNext() {
      if (this.state.screen !== "playing" || this.state.phase !== "outcome" || this.state.alarmActive) {
        return;
      }
      this.audio.playClick();
      const wasAlarmOutcome = Boolean(this.state.lastOutcome?.isAlarmResult);
      if (!wasAlarmOutcome && this.alarmQueueIndices.has(this.state.crisisIndex)) {
        const alarm = FALSE_ALARM_EVENTS[this.nextAlarmCursor % FALSE_ALARM_EVENTS.length];
        this.nextAlarmCursor += 1;
        this.triggerFalseAlarm(alarm);
        return;
      }
      const nextIdx = this.state.crisisIndex + 1;
      if (nextIdx >= CRISIS_SCENARIOS.length) {
        this.finishGame(true);
        return;
      }
      const nextCrisis = CRISIS_SCENARIOS[nextIdx];
      this.state.crisisIndex = nextIdx;
      this.state.year = nextCrisis.year;
      this.state.activeHotspot = nextCrisis.hotspot;
      this.state.player.activeHotspot = nextCrisis.hotspot;
      this.state.phase = "briefing";
      this.state.lastOutcome = null;
      this.audio.playRadarPing();
      this.bus.emit("telemetry-ping", nextCrisis.hotspot, 16096779);
      this.syncTelemetryScene();
      this.hud.render(this.state);
    }
    triggerFalseAlarm(alarm) {
      this.state.alarmActive = true;
      this.state.phase = "alarm";
      this.state.currentAlarm = alarm;
      this.state.alarmTotalSec = alarm.durationSec;
      this.state.alarmRemainingSec = alarm.durationSec;
      this.state.activeHotspot = alarm.hotspot;
      this.state.player.activeHotspot = alarm.hotspot;
      this.alarmKlaxonAccum = 0;
      this.audio.playAlarmKlaxon();
      this.bus.emit("telemetry-ping", alarm.hotspot, 15680580);
      this.syncTelemetryScene();
      this.hud.render(this.state);
    }
    resolveAlarm(holdFire) {
      if (this.state.screen !== "playing" || !this.state.alarmActive || !this.state.currentAlarm) {
        return;
      }
      const alarm = this.state.currentAlarm;
      this.state.alarmActive = false;
      this.state.currentAlarm = null;
      if (!holdFire) {
        this.state.defcon = 1;
        this.state.lives = 0;
        this.audio.playDefconSpike();
        this.finishGame(false);
        return;
      }
      this.state.alarmsResolved += 1;
      this.state.trust = clamp(this.state.trust + 10, 0, 100);
      this.state.science = clamp(this.state.science + 5, 0, 100);
      this.state.score += 300;
      this.audio.playChime();
      this.bus.emit("telemetry-ping", alarm.hotspot, 1096065);
      this.state.lastOutcome = {
        headline: "FALSE RADAR ALARM VERIFIED",
        text: alarm.verifiedReport,
        defconDelta: 0,
        scienceDelta: 5,
        trustDelta: 10,
        milestoneUnlocked: "Early-Warning Nerve Discipline",
        isAlarmResult: true
      };
      if (!this.state.milestones.includes("Early-Warning Nerve Discipline")) {
        this.state.milestones.push("Early-Warning Nerve Discipline");
      }
      this.state.phase = "outcome";
      this.syncTelemetryScene();
      this.hud.render(this.state);
    }
    handleAlarmTimeout() {
      const alarm = this.state.currentAlarm;
      this.state.alarmActive = false;
      this.state.currentAlarm = null;
      const nextDefcon = clampDefcon(this.state.defcon - 1);
      this.state.defcon = nextDefcon;
      this.state.lives = Math.max(0, nextDefcon - 1);
      this.state.trust = clamp(this.state.trust - 10, 0, 100);
      this.audio.playDefconSpike();
      if (this.state.defcon <= 1) {
        this.finishGame(false);
        return;
      }
      this.state.lastOutcome = {
        headline: "COMMAND HESITATION \u2014 ALERT ELEVATED",
        text: `Countdown expired before ${alarm?.station ?? "radar"} telemetry was verified. Strategic forces escalated one DEFCON step before engineers confirmed a false positive.`,
        defconDelta: -1,
        scienceDelta: 0,
        trustDelta: -10,
        isAlarmResult: true
      };
      this.state.phase = "outcome";
      this.syncTelemetryScene();
      this.hud.render(this.state);
    }
    finishGame(victory) {
      this.state.screen = "gameover";
      this.state.victory = victory;
      this.state.alarmActive = false;
      if (victory) {
        const bonus = this.state.defcon * 150 + this.state.science * 5 + this.state.trust * 5;
        this.state.score += bonus;
        this.audio.playChime();
      }
      this.state.rankTitle = computeStrategicRank(
        victory,
        this.state.defcon,
        this.state.science,
        this.state.trust
      );
      this.lifetime.runsCompleted += 1;
      if (this.state.score > this.lifetime.bestScore) {
        this.lifetime.bestScore = this.state.score;
        this.lifetime.bestRank = this.state.rankTitle;
      }
      this.hud.setBestRecord(this.lifetime);
      void saveState(STORAGE_KEY_LIFETIME, this.lifetime);
      this.syncTelemetryScene();
      this.hud.render(this.state);
    }
    buildVisualState(arcOverride) {
      const crisis = CRISIS_SCENARIOS[this.state.crisisIndex] ?? CRISIS_SCENARIOS[0];
      return {
        activeHotspot: this.state.activeHotspot,
        secondaryHotspot: arcOverride ?? crisis.secondaryHotspot,
        defcon: this.state.defcon,
        science: this.state.science,
        alarmActive: this.state.alarmActive
      };
    }
    syncTelemetryScene(arcOverride) {
      this.bus.emit("telemetry-sync", this.buildVisualState(arcOverride));
    }
  };
  var app = new BrinkmanshipApp();
  void app.boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTlYMmQ3My9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL2RhdGEvY3Jpc2VzLnRzIiwgIi4uL3NyYy9zY2VuZXMvVGVsZW1ldHJ5TWFwU2NlbmUudHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgT3BzQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7XG4gIENSSVNJU19TQ0VOQVJJT1MsXG4gIEZBTFNFX0FMQVJNX0VWRU5UUyxcbiAgY29tcHV0ZVN0cmF0ZWdpY1JhbmssXG59IGZyb20gJy4vZGF0YS9jcmlzZXMnO1xuaW1wb3J0IHsgVGVsZW1ldHJ5TWFwU2NlbmUsIFRlbGVtZXRyeVZpc3VhbFN0YXRlIH0gZnJvbSAnLi9zY2VuZXMvVGVsZW1ldHJ5TWFwU2NlbmUnO1xuaW1wb3J0IHsgRGVmY29uTGV2ZWwsIEdhbWVTdGF0ZSwgSG90c3BvdElkLCBMaWZldGltZVNhdmUgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5jb25zdCBTVE9SQUdFX0tFWV9MSUZFVElNRSA9ICdicmlua21hbnNoaXBfb3JiaXRfbGlmZXRpbWVfdjEnO1xuY29uc3QgREVGQVVMVF9MSUZFVElNRTogTGlmZXRpbWVTYXZlID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIGJlc3RSYW5rOiAnJyxcbiAgcnVuc0NvbXBsZXRlZDogMCxcbn07XG5cbmZ1bmN0aW9uIGNsYW1wKHZhbDogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIHZhbCkpO1xufVxuXG5mdW5jdGlvbiBjbGFtcERlZmNvbih2YWw6IG51bWJlcik6IERlZmNvbkxldmVsIHtcbiAgcmV0dXJuIGNsYW1wKE1hdGgucm91bmQodmFsKSwgMSwgNSkgYXMgRGVmY29uTGV2ZWw7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxTdGF0ZSgpOiBHYW1lU3RhdGUge1xuICByZXR1cm4ge1xuICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICBwaGFzZTogJ2JyaWVmaW5nJyxcbiAgICBjcmlzaXNJbmRleDogMCxcbiAgICB0b3RhbENyaXNlczogQ1JJU0lTX1NDRU5BUklPUy5sZW5ndGgsXG4gICAgeWVhcjogQ1JJU0lTX1NDRU5BUklPU1swXS55ZWFyLFxuICAgIGRlZmNvbjogNCxcbiAgICBzY2llbmNlOiAxMCxcbiAgICB0cnVzdDogNDUsXG4gICAgc2NvcmU6IDAsXG4gICAgbGl2ZXM6IDQsXG4gICAgbWlsZXN0b25lczogW10sXG4gICAgYWN0aXZlSG90c3BvdDogQ1JJU0lTX1NDRU5BUklPU1swXS5ob3RzcG90LFxuICAgIGFsYXJtQWN0aXZlOiBmYWxzZSxcbiAgICBhbGFybVJlbWFpbmluZ1NlYzogMCxcbiAgICBhbGFybVRvdGFsU2VjOiAwLFxuICAgIGN1cnJlbnRBbGFybTogbnVsbCxcbiAgICBsYXN0T3V0Y29tZTogbnVsbCxcbiAgICB2aWN0b3J5OiBmYWxzZSxcbiAgICByYW5rVGl0bGU6ICcnLFxuICAgIGFsYXJtc1Jlc29sdmVkOiAwLFxuICAgIHBsYXllcjoge1xuICAgICAgcm9sZTogJ1NlbmlvciBEaXBsb21hdGljICYgQWVyb3NwYWNlIEFkdmlzb3InLFxuICAgICAgYWN0aXZlSG90c3BvdDogQ1JJU0lTX1NDRU5BUklPU1swXS5ob3RzcG90LFxuICAgIH0sXG4gIH07XG59XG5cbmNsYXNzIEJyaW5rbWFuc2hpcEFwcCB7XG4gIHB1YmxpYyBzdGF0ZTogR2FtZVN0YXRlID0gY3JlYXRlSW5pdGlhbFN0YXRlKCk7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBidXMgPSBuZXcgRXZlbnRFbWl0dGVyKCk7XG4gIHByaXZhdGUgcmVhZG9ubHkgYXVkaW8gPSBuZXcgT3BzQXVkaW8oKTtcbiAgcHJpdmF0ZSByZWFkb25seSBodWQgPSBuZXcgSHVkQ29udHJvbGxlcih0aGlzLmJ1cyk7XG5cbiAgcHJpdmF0ZSBwaGFzZXJHYW1lITogUGhhc2VyLkdhbWU7XG4gIHByaXZhdGUgbWFwU2NlbmU6IFRlbGVtZXRyeU1hcFNjZW5lIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGlmZXRpbWU6IExpZmV0aW1lU2F2ZSA9IHsgLi4uREVGQVVMVF9MSUZFVElNRSB9O1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIGFsYXJtUXVldWVJbmRpY2VzID0gbmV3IFNldDxudW1iZXI+KFsxLCAzXSk7IC8vIFRyaWdnZXIgZmFsc2UgcmFkYXIgYWxhcm1zIGFmdGVyIENyaXNpcyAyICYgQ3Jpc2lzIDRcbiAgcHJpdmF0ZSBuZXh0QWxhcm1DdXJzb3IgPSAwO1xuICBwcml2YXRlIGFsYXJtS2xheG9uQWNjdW0gPSAwO1xuICBwcml2YXRlIGxhc3RHYW1lcGFkQnV0dG9uczogYm9vbGVhbltdID0gW107XG4gIHByaXZhdGUgcmFmSWQgPSAwO1xuICBwcml2YXRlIGxhc3RUaWNrTXMgPSAwO1xuXG4gIHB1YmxpYyBhc3luYyBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIC8vIFdhaXQgYnJpZWZseSBmb3Igb2ZmbGluZSBPRkwgZm9udHMgc28gY2FudmFzIGxhYmVscyByZW5kZXIgY2xlYW5seVxuICAgIHRyeSB7XG4gICAgICBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgICBkb2N1bWVudC5mb250cy5yZWFkeSxcbiAgICAgICAgbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHNldFRpbWVvdXQocmVzb2x2ZSwgNjAwKSksXG4gICAgICBdKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cblxuICAgIC8vIEh5ZHJhdGUgbGlmZXRpbWUgcmVjb3JkcyBzYWZlbHlcbiAgICBjb25zdCByYXdMaWZldGltZSA9IGF3YWl0IGxvYWRTdGF0ZTxQYXJ0aWFsPExpZmV0aW1lU2F2ZT4+KFNUT1JBR0VfS0VZX0xJRkVUSU1FLCBERUZBVUxUX0xJRkVUSU1FKTtcbiAgICB0aGlzLmxpZmV0aW1lID0ge1xuICAgICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUocmF3TGlmZXRpbWU/LmJlc3RTY29yZSkgPyBOdW1iZXIocmF3TGlmZXRpbWUuYmVzdFNjb3JlKSA6IDAsXG4gICAgICBiZXN0UmFuazogdHlwZW9mIHJhd0xpZmV0aW1lPy5iZXN0UmFuayA9PT0gJ3N0cmluZycgPyByYXdMaWZldGltZS5iZXN0UmFuayA6ICcnLFxuICAgICAgcnVuc0NvbXBsZXRlZDogTnVtYmVyLmlzRmluaXRlKHJhd0xpZmV0aW1lPy5ydW5zQ29tcGxldGVkKSA/IE51bWJlcihyYXdMaWZldGltZS5ydW5zQ29tcGxldGVkKSA6IDAsXG4gICAgfTtcbiAgICB0aGlzLmh1ZC5zZXRCZXN0UmVjb3JkKHRoaXMubGlmZXRpbWUpO1xuICAgIHRoaXMuaHVkLnVwZGF0ZU11dGVCdXR0b24odGhpcy5hdWRpby5pc011dGVkKCkpO1xuXG4gICAgLy8gUHJlbG9hZCBhdWRpbyBidWZmZXJzXG4gICAgdm9pZCB0aGlzLmF1ZGlvLnByZWxvYWQoKTtcblxuICAgIC8vIFdpcmUgVUkgJiBzY2VuZSBldmVudHNcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcblxuICAgIC8vIEJvb3QgUGhhc2VyIDQgd29ybGQgdGVsZW1ldHJ5IHNjZW5lXG4gICAgY29uc3Qgc2NlbmUgPSBuZXcgVGVsZW1ldHJ5TWFwU2NlbmUoKTtcbiAgICB0aGlzLm1hcFNjZW5lID0gc2NlbmU7XG5cbiAgICB0aGlzLnBoYXNlckdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJyMwYjExMTcnLFxuICAgICAgc2NhbGU6IHtcbiAgICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICAgIH0sXG4gICAgICByZW5kZXI6IHtcbiAgICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICB9LFxuICAgICAgc2NlbmU6IFtzY2VuZV0sXG4gICAgfSk7XG5cbiAgICB0aGlzLnBoYXNlckdhbWUuc2NlbmUuc3RhcnQoJ1RlbGVtZXRyeU1hcFNjZW5lJywge1xuICAgICAgYnVzOiB0aGlzLmJ1cyxcbiAgICAgIGluaXRpYWxTdGF0ZTogdGhpcy5idWlsZFZpc3VhbFN0YXRlKCksXG4gICAgfSk7XG5cbiAgICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgICB0aGlzLnBoYXNlckdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgICAgY29uc3QgY2FudmFzID0gdGhpcy5waGFzZXJHYW1lLmNhbnZhcztcbiAgICAgIGlmIChjYW52YXMpIHtcbiAgICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBSZWdpc3RlciBhdXRvLXNhdmUgZm9yIGxpZmV0aW1lIHJlY29yZHNcbiAgICByZWdpc3RlckF1dG9TYXZlKCgpID0+ICh7IFtTVE9SQUdFX0tFWV9MSUZFVElNRV06IHRoaXMubGlmZXRpbWUgfSksIHtcbiAgICAgIGludGVydmFsTXM6IDE1MDAwLFxuICAgIH0pO1xuXG4gICAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlXG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZTogdGhpcy5zdGF0ZSxcbiAgICAgIHNpbTogKHNlY29uZHM6IG51bWJlcikgPT4gdGhpcy5zdGVwU2ltdWxhdGlvbihzZWNvbmRzKSxcbiAgICAgIHBhdXNlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICAgIH0sXG4gICAgICByZXN1bWU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0sXG4gICAgICBzdGFydEdhbWU6ICgpID0+IHRoaXMuc3RhcnRHYW1lKCksXG4gICAgICBjaG9vc2VPcHRpb246IChpZHg6IG51bWJlcikgPT4gdGhpcy5jaG9vc2VPcHRpb24oaWR4KSxcbiAgICAgIGNvbnRpbnVlTmV4dDogKCkgPT4gdGhpcy5jb250aW51ZU5leHQoKSxcbiAgICAgIHJlc29sdmVBbGFybTogKGhvbGRGaXJlOiBib29sZWFuKSA9PiB0aGlzLnJlc29sdmVBbGFybShob2xkRmlyZSksXG4gICAgICByZXN0YXJ0OiAoKSA9PiB0aGlzLnJlc3RhcnRHYW1lKCksXG4gICAgfTtcblxuICAgIHRoaXMuaHVkLnJlbmRlcih0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmxhc3RUaWNrTXMgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICB0aGlzLnJhZklkID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKChub3cpID0+IHRoaXMudGlja0xvb3Aobm93KSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5idXMub24oJ3NjZW5lLXJlYWR5JywgKCkgPT4ge1xuICAgICAgdGhpcy5odWQuc2V0U2NlbmVSZWFkeSgpO1xuICAgICAgdGhpcy5zeW5jVGVsZW1ldHJ5U2NlbmUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnVzLm9uKCdob3RzcG90LXNlbGVjdGVkJywgKGlkOiBIb3RzcG90SWQpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVJhZGFyUGluZygpO1xuICAgICAgdGhpcy5odWQuc2hvd0hvdHNwb3RJbnRlbChpZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ1cy5vbigndWktc3RhcnQnLCAoKSA9PiB0aGlzLnN0YXJ0R2FtZSgpKTtcbiAgICB0aGlzLmJ1cy5vbigndWktcmVzdGFydCcsICgpID0+IHRoaXMucmVzdGFydEdhbWUoKSk7XG4gICAgdGhpcy5idXMub24oJ3VpLWNob29zZS1vcHRpb24nLCAoaWR4OiBudW1iZXIpID0+IHRoaXMuY2hvb3NlT3B0aW9uKGlkeCkpO1xuICAgIHRoaXMuYnVzLm9uKCd1aS1jb250aW51ZScsICgpID0+IHRoaXMuY29udGludWVOZXh0KCkpO1xuICAgIHRoaXMuYnVzLm9uKCd1aS1hbGFybS1kZWNpc2lvbicsIChob2xkRmlyZTogYm9vbGVhbikgPT4gdGhpcy5yZXNvbHZlQWxhcm0oaG9sZEZpcmUpKTtcbiAgICB0aGlzLmJ1cy5vbigndWktdG9nZ2xlLW11dGUnLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5odWQudXBkYXRlTXV0ZUJ1dHRvbihtdXRlZCk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHNcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoZS5yZXBlYXQpIHJldHVybjtcbiAgICAgIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5odWQudXBkYXRlTXV0ZUJ1dHRvbihtdXRlZCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5yZXN0YXJ0R2FtZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICBpZiAodGhpcy5zdGF0ZS5hbGFybUFjdGl2ZSkge1xuICAgICAgICAgIGlmIChlLmtleSA9PT0gJzEnIHx8IGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnaCcgfHwgZS5rZXkgPT09ICdIJykge1xuICAgICAgICAgICAgdGhpcy5yZXNvbHZlQWxhcm0odHJ1ZSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzInIHx8IGUua2V5ID09PSAnbCcgfHwgZS5rZXkgPT09ICdMJykge1xuICAgICAgICAgICAgdGhpcy5yZXNvbHZlQWxhcm0oZmFsc2UpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuc3RhdGUucGhhc2UgPT09ICdicmllZmluZycpIHtcbiAgICAgICAgICBjb25zdCBudW0gPSBOdW1iZXIoZS5rZXkpO1xuICAgICAgICAgIGlmIChudW0gPj0gMSAmJiBudW0gPD0gNCkge1xuICAgICAgICAgICAgdGhpcy5jaG9vc2VPcHRpb24obnVtIC0gMSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUucGhhc2UgPT09ICdvdXRjb21lJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5jb250aW51ZU5leHQoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB0aWNrTG9vcChub3c6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oKG5vdyAtIHRoaXMubGFzdFRpY2tNcykgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMubGFzdFRpY2tNcyA9IG5vdztcblxuICAgIGlmICghdGhpcy5wYXVzZWQpIHtcbiAgICAgIHRoaXMudXBkYXRlTG9naWMoZHQpO1xuICAgICAgdGhpcy5wb2xsR2FtZXBhZCgpO1xuICAgIH1cblxuICAgIHRoaXMucmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKHQpID0+IHRoaXMudGlja0xvb3AodCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwU2ltdWxhdGlvbihzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB0b3RhbCA9IE1hdGgubWF4KDAsIHNlY29uZHMpO1xuICAgIGNvbnN0IHN0ZXAgPSAxIC8gNjA7XG4gICAgbGV0IHJlbWFpbmluZyA9IHRvdGFsO1xuICAgIHdoaWxlIChyZW1haW5pbmcgPiAwLjAwMDEpIHtcbiAgICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oc3RlcCwgcmVtYWluaW5nKTtcbiAgICAgIHRoaXMudXBkYXRlTG9naWMoZHQpO1xuICAgICAgdGhpcy5tYXBTY2VuZT8uYWR2YW5jZVNpbShkdCk7XG4gICAgICByZW1haW5pbmcgLT0gZHQ7XG4gICAgfVxuICAgIHRoaXMuaHVkLnJlbmRlcih0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTG9naWMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMuc3RhdGUuYWxhcm1BY3RpdmUpIHtcbiAgICAgIHRoaXMuc3RhdGUuYWxhcm1SZW1haW5pbmdTZWMgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmFsYXJtUmVtYWluaW5nU2VjIC0gZHQpO1xuICAgICAgdGhpcy5hbGFybUtsYXhvbkFjY3VtICs9IGR0O1xuICAgICAgaWYgKHRoaXMuYWxhcm1LbGF4b25BY2N1bSA+PSAxLjM1KSB7XG4gICAgICAgIHRoaXMuYWxhcm1LbGF4b25BY2N1bSA9IDA7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUFsYXJtS2xheG9uKCk7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zdGF0ZS5hbGFybVJlbWFpbmluZ1NlYyA8PSAwKSB7XG4gICAgICAgIHRoaXMuaGFuZGxlQWxhcm1UaW1lb3V0KCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmh1ZC5yZW5kZXIodGhpcy5zdGF0ZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwb2xsR2FtZXBhZCgpOiB2b2lkIHtcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzPy4oKTtcbiAgICBpZiAoIXBhZHMpIHJldHVybjtcbiAgICBjb25zdCBwYWQgPSBwYWRzLmZpbmQoKHApID0+IHAgJiYgcC5jb25uZWN0ZWQpO1xuICAgIGlmICghcGFkKSByZXR1cm47XG5cbiAgICBjb25zdCBwcmVzc2VkID0gKGlkeDogbnVtYmVyKTogYm9vbGVhbiA9PiB7XG4gICAgICBjb25zdCBjdXIgPSBCb29sZWFuKHBhZC5idXR0b25zW2lkeF0/LnByZXNzZWQpO1xuICAgICAgY29uc3QgcHJldiA9IEJvb2xlYW4odGhpcy5sYXN0R2FtZXBhZEJ1dHRvbnNbaWR4XSk7XG4gICAgICB0aGlzLmxhc3RHYW1lcGFkQnV0dG9uc1tpZHhdID0gY3VyO1xuICAgICAgcmV0dXJuIGN1ciAmJiAhcHJldjtcbiAgICB9O1xuXG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAndGl0bGUnICYmIChwcmVzc2VkKDApIHx8IHByZXNzZWQoOSkpKSB7XG4gICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicgJiYgKHByZXNzZWQoMCkgfHwgcHJlc3NlZCg5KSkpIHtcbiAgICAgIHRoaXMucmVzdGFydEdhbWUoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmFsYXJtQWN0aXZlKSB7XG4gICAgICAgIGlmIChwcmVzc2VkKDApKSB0aGlzLnJlc29sdmVBbGFybSh0cnVlKTtcbiAgICAgICAgZWxzZSBpZiAocHJlc3NlZCgxKSkgdGhpcy5yZXNvbHZlQWxhcm0oZmFsc2UpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnBoYXNlID09PSAnYnJpZWZpbmcnKSB7XG4gICAgICAgIGlmIChwcmVzc2VkKDApKSB0aGlzLmNob29zZU9wdGlvbigwKTtcbiAgICAgICAgZWxzZSBpZiAocHJlc3NlZCgxKSkgdGhpcy5jaG9vc2VPcHRpb24oMSk7XG4gICAgICAgIGVsc2UgaWYgKHByZXNzZWQoMikpIHRoaXMuY2hvb3NlT3B0aW9uKDIpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnBoYXNlID09PSAnb3V0Y29tZScgJiYgcHJlc3NlZCgwKSkge1xuICAgICAgICB0aGlzLmNvbnRpbnVlTmV4dCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheVJhZGFyUGluZygpO1xuICAgIHRoaXMucmVzZXRSdW5TdGF0ZSgncGxheWluZycpO1xuICAgIHRoaXMuYnVzLmVtaXQoJ3RlbGVtZXRyeS1waW5nJywgdGhpcy5zdGF0ZS5hY3RpdmVIb3RzcG90LCAweGY1OWUwYik7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgdGhpcy5yZXNldFJ1blN0YXRlKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5idXMuZW1pdCgndGVsZW1ldHJ5LXBpbmcnLCB0aGlzLnN0YXRlLmFjdGl2ZUhvdHNwb3QsIDB4MzhiZGY4KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVzZXRSdW5TdGF0ZShzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycpOiB2b2lkIHtcbiAgICBjb25zdCBmcmVzaCA9IGNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICAgIE9iamVjdC5hc3NpZ24odGhpcy5zdGF0ZSwgZnJlc2gsIHsgc2NyZWVuIH0pO1xuICAgIHRoaXMubmV4dEFsYXJtQ3Vyc29yID0gMDtcbiAgICB0aGlzLmFsYXJtS2xheG9uQWNjdW0gPSAwO1xuICAgIHRoaXMuc3luY1RlbGVtZXRyeVNjZW5lKCk7XG4gICAgdGhpcy5odWQucmVuZGVyKHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGNob29zZU9wdGlvbihpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5waGFzZSAhPT0gJ2JyaWVmaW5nJyB8fCB0aGlzLnN0YXRlLmFsYXJtQWN0aXZlKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGNyaXNpcyA9IENSSVNJU19TQ0VOQVJJT1NbdGhpcy5zdGF0ZS5jcmlzaXNJbmRleF07XG4gICAgY29uc3Qgb3B0ID0gY3Jpc2lzPy5vcHRpb25zW2luZGV4XTtcbiAgICBpZiAoIW9wdCkgcmV0dXJuO1xuXG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG5cbiAgICBjb25zdCBuZXh0RGVmY29uID0gY2xhbXBEZWZjb24odGhpcy5zdGF0ZS5kZWZjb24gKyBvcHQuZGVmY29uRGVsdGEpO1xuICAgIHRoaXMuc3RhdGUuZGVmY29uID0gbmV4dERlZmNvbjtcbiAgICB0aGlzLnN0YXRlLmxpdmVzID0gTWF0aC5tYXgoMCwgbmV4dERlZmNvbiAtIDEpO1xuICAgIHRoaXMuc3RhdGUuc2NpZW5jZSA9IGNsYW1wKHRoaXMuc3RhdGUuc2NpZW5jZSArIG9wdC5zY2llbmNlRGVsdGEsIDAsIDEwMCk7XG4gICAgdGhpcy5zdGF0ZS50cnVzdCA9IGNsYW1wKHRoaXMuc3RhdGUudHJ1c3QgKyBvcHQudHJ1c3REZWx0YSwgMCwgMTAwKTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5zY29yZSArIG9wdC5zY29yZURlbHRhKTtcblxuICAgIGlmIChvcHQubWlsZXN0b25lVW5sb2NrZWQgJiYgIXRoaXMuc3RhdGUubWlsZXN0b25lcy5pbmNsdWRlcyhvcHQubWlsZXN0b25lVW5sb2NrZWQpKSB7XG4gICAgICB0aGlzLnN0YXRlLm1pbGVzdG9uZXMucHVzaChvcHQubWlsZXN0b25lVW5sb2NrZWQpO1xuICAgIH1cblxuICAgIC8vIEltbWVkaWF0ZSBERUZDT04gMSBudWNsZWFyIGJyaW5rIGNhdGFzdHJvcGhlXG4gICAgaWYgKHRoaXMuc3RhdGUuZGVmY29uIDw9IDEpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheURlZmNvblNwaWtlKCk7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoZmFsc2UpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChvcHQuZGVmY29uRGVsdGEgPCAwKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlEZWZjb25TcGlrZSgpO1xuICAgICAgdGhpcy5idXMuZW1pdCgndGVsZW1ldHJ5LXBpbmcnLCBjcmlzaXMuaG90c3BvdCwgMHhlZjQ0NDQpO1xuICAgIH0gZWxzZSBpZiAob3B0Lm1pbGVzdG9uZVVubG9ja2VkIHx8IG9wdC5kZWZjb25EZWx0YSA+IDApIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNoaW1lKCk7XG4gICAgICB0aGlzLmJ1cy5lbWl0KCd0ZWxlbWV0cnktcGluZycsIG9wdC5hcmNUYXJnZXQgPz8gY3Jpc2lzLmhvdHNwb3QsIDB4MTBiOTgxKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hdWRpby5wbGF5UmFkYXJQaW5nKCk7XG4gICAgICB0aGlzLmJ1cy5lbWl0KCd0ZWxlbWV0cnktcGluZycsIGNyaXNpcy5ob3RzcG90LCAweDM4YmRmOCk7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5sYXN0T3V0Y29tZSA9IHtcbiAgICAgIGhlYWRsaW5lOiBvcHQub3V0Y29tZUhlYWRsaW5lLFxuICAgICAgdGV4dDogb3B0Lm91dGNvbWVUZXh0LFxuICAgICAgZGVmY29uRGVsdGE6IG9wdC5kZWZjb25EZWx0YSxcbiAgICAgIHNjaWVuY2VEZWx0YTogb3B0LnNjaWVuY2VEZWx0YSxcbiAgICAgIHRydXN0RGVsdGE6IG9wdC50cnVzdERlbHRhLFxuICAgICAgbWlsZXN0b25lVW5sb2NrZWQ6IG9wdC5taWxlc3RvbmVVbmxvY2tlZCxcbiAgICB9O1xuICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnb3V0Y29tZSc7XG4gICAgdGhpcy5zeW5jVGVsZW1ldHJ5U2NlbmUob3B0LmFyY1RhcmdldCk7XG4gICAgdGhpcy5odWQucmVuZGVyKHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGNvbnRpbnVlTmV4dCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBoYXNlICE9PSAnb3V0Y29tZScgfHwgdGhpcy5zdGF0ZS5hbGFybUFjdGl2ZSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuXG4gICAgLy8gSWYgdGhpcyB3YXMgYSBjcmlzaXMgb3V0Y29tZSAobm90IGFuIGFsYXJtIG91dGNvbWUpLCBjaGVjayBpZiBhIEZhbHNlIFJhZGFyIEFsYXJtIGludGVycnVwdHMgYmVmb3JlIHRoZSBuZXh0IGNyaXNpc1xuICAgIGNvbnN0IHdhc0FsYXJtT3V0Y29tZSA9IEJvb2xlYW4odGhpcy5zdGF0ZS5sYXN0T3V0Y29tZT8uaXNBbGFybVJlc3VsdCk7XG4gICAgaWYgKCF3YXNBbGFybU91dGNvbWUgJiYgdGhpcy5hbGFybVF1ZXVlSW5kaWNlcy5oYXModGhpcy5zdGF0ZS5jcmlzaXNJbmRleCkpIHtcbiAgICAgIGNvbnN0IGFsYXJtID0gRkFMU0VfQUxBUk1fRVZFTlRTW3RoaXMubmV4dEFsYXJtQ3Vyc29yICUgRkFMU0VfQUxBUk1fRVZFTlRTLmxlbmd0aF07XG4gICAgICB0aGlzLm5leHRBbGFybUN1cnNvciArPSAxO1xuICAgICAgdGhpcy50cmlnZ2VyRmFsc2VBbGFybShhbGFybSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSB0byBuZXh0IGNyaXNpcyBvciB2aWN0b3J5XG4gICAgY29uc3QgbmV4dElkeCA9IHRoaXMuc3RhdGUuY3Jpc2lzSW5kZXggKyAxO1xuICAgIGlmIChuZXh0SWR4ID49IENSSVNJU19TQ0VOQVJJT1MubGVuZ3RoKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUodHJ1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgbmV4dENyaXNpcyA9IENSSVNJU19TQ0VOQVJJT1NbbmV4dElkeF07XG4gICAgdGhpcy5zdGF0ZS5jcmlzaXNJbmRleCA9IG5leHRJZHg7XG4gICAgdGhpcy5zdGF0ZS55ZWFyID0gbmV4dENyaXNpcy55ZWFyO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlSG90c3BvdCA9IG5leHRDcmlzaXMuaG90c3BvdDtcbiAgICB0aGlzLnN0YXRlLnBsYXllci5hY3RpdmVIb3RzcG90ID0gbmV4dENyaXNpcy5ob3RzcG90O1xuICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnYnJpZWZpbmcnO1xuICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWUgPSBudWxsO1xuXG4gICAgdGhpcy5hdWRpby5wbGF5UmFkYXJQaW5nKCk7XG4gICAgdGhpcy5idXMuZW1pdCgndGVsZW1ldHJ5LXBpbmcnLCBuZXh0Q3Jpc2lzLmhvdHNwb3QsIDB4ZjU5ZTBiKTtcbiAgICB0aGlzLnN5bmNUZWxlbWV0cnlTY2VuZSgpO1xuICAgIHRoaXMuaHVkLnJlbmRlcih0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckZhbHNlQWxhcm0oYWxhcm06ICh0eXBlb2YgRkFMU0VfQUxBUk1fRVZFTlRTKVtudW1iZXJdKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5hbGFybUFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdhbGFybSc7XG4gICAgdGhpcy5zdGF0ZS5jdXJyZW50QWxhcm0gPSBhbGFybTtcbiAgICB0aGlzLnN0YXRlLmFsYXJtVG90YWxTZWMgPSBhbGFybS5kdXJhdGlvblNlYztcbiAgICB0aGlzLnN0YXRlLmFsYXJtUmVtYWluaW5nU2VjID0gYWxhcm0uZHVyYXRpb25TZWM7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVIb3RzcG90ID0gYWxhcm0uaG90c3BvdDtcbiAgICB0aGlzLnN0YXRlLnBsYXllci5hY3RpdmVIb3RzcG90ID0gYWxhcm0uaG90c3BvdDtcbiAgICB0aGlzLmFsYXJtS2xheG9uQWNjdW0gPSAwO1xuXG4gICAgdGhpcy5hdWRpby5wbGF5QWxhcm1LbGF4b24oKTtcbiAgICB0aGlzLmJ1cy5lbWl0KCd0ZWxlbWV0cnktcGluZycsIGFsYXJtLmhvdHNwb3QsIDB4ZWY0NDQ0KTtcbiAgICB0aGlzLnN5bmNUZWxlbWV0cnlTY2VuZSgpO1xuICAgIHRoaXMuaHVkLnJlbmRlcih0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlQWxhcm0oaG9sZEZpcmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAhdGhpcy5zdGF0ZS5hbGFybUFjdGl2ZSB8fCAhdGhpcy5zdGF0ZS5jdXJyZW50QWxhcm0pIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgYWxhcm0gPSB0aGlzLnN0YXRlLmN1cnJlbnRBbGFybTtcbiAgICB0aGlzLnN0YXRlLmFsYXJtQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZS5jdXJyZW50QWxhcm0gPSBudWxsO1xuXG4gICAgaWYgKCFob2xkRmlyZSkge1xuICAgICAgLy8gUGFuaWNrZWQgcmV0YWxpYXRpb24gLT4gaW1tZWRpYXRlIERFRkNPTiAxIGNhdGFzdHJvcGhlXG4gICAgICB0aGlzLnN0YXRlLmRlZmNvbiA9IDE7XG4gICAgICB0aGlzLnN0YXRlLmxpdmVzID0gMDtcbiAgICAgIHRoaXMuYXVkaW8ucGxheURlZmNvblNwaWtlKCk7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoZmFsc2UpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEhlbGQgZmlyZSBvbiBmYWxzZSBhbGFybSAtPiByZXdhcmQgbmVydmUgJiB2ZXJpZmljYXRpb25cbiAgICB0aGlzLnN0YXRlLmFsYXJtc1Jlc29sdmVkICs9IDE7XG4gICAgdGhpcy5zdGF0ZS50cnVzdCA9IGNsYW1wKHRoaXMuc3RhdGUudHJ1c3QgKyAxMCwgMCwgMTAwKTtcbiAgICB0aGlzLnN0YXRlLnNjaWVuY2UgPSBjbGFtcCh0aGlzLnN0YXRlLnNjaWVuY2UgKyA1LCAwLCAxMDApO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMzAwO1xuICAgIHRoaXMuYXVkaW8ucGxheUNoaW1lKCk7XG4gICAgdGhpcy5idXMuZW1pdCgndGVsZW1ldHJ5LXBpbmcnLCBhbGFybS5ob3RzcG90LCAweDEwYjk4MSk7XG5cbiAgICB0aGlzLnN0YXRlLmxhc3RPdXRjb21lID0ge1xuICAgICAgaGVhZGxpbmU6ICdGQUxTRSBSQURBUiBBTEFSTSBWRVJJRklFRCcsXG4gICAgICB0ZXh0OiBhbGFybS52ZXJpZmllZFJlcG9ydCxcbiAgICAgIGRlZmNvbkRlbHRhOiAwLFxuICAgICAgc2NpZW5jZURlbHRhOiA1LFxuICAgICAgdHJ1c3REZWx0YTogMTAsXG4gICAgICBtaWxlc3RvbmVVbmxvY2tlZDogJ0Vhcmx5LVdhcm5pbmcgTmVydmUgRGlzY2lwbGluZScsXG4gICAgICBpc0FsYXJtUmVzdWx0OiB0cnVlLFxuICAgIH07XG4gICAgaWYgKCF0aGlzLnN0YXRlLm1pbGVzdG9uZXMuaW5jbHVkZXMoJ0Vhcmx5LVdhcm5pbmcgTmVydmUgRGlzY2lwbGluZScpKSB7XG4gICAgICB0aGlzLnN0YXRlLm1pbGVzdG9uZXMucHVzaCgnRWFybHktV2FybmluZyBOZXJ2ZSBEaXNjaXBsaW5lJyk7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnb3V0Y29tZSc7XG4gICAgdGhpcy5zeW5jVGVsZW1ldHJ5U2NlbmUoKTtcbiAgICB0aGlzLmh1ZC5yZW5kZXIodGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUFsYXJtVGltZW91dCgpOiB2b2lkIHtcbiAgICBjb25zdCBhbGFybSA9IHRoaXMuc3RhdGUuY3VycmVudEFsYXJtO1xuICAgIHRoaXMuc3RhdGUuYWxhcm1BY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLmN1cnJlbnRBbGFybSA9IG51bGw7XG5cbiAgICBjb25zdCBuZXh0RGVmY29uID0gY2xhbXBEZWZjb24odGhpcy5zdGF0ZS5kZWZjb24gLSAxKTtcbiAgICB0aGlzLnN0YXRlLmRlZmNvbiA9IG5leHREZWZjb247XG4gICAgdGhpcy5zdGF0ZS5saXZlcyA9IE1hdGgubWF4KDAsIG5leHREZWZjb24gLSAxKTtcbiAgICB0aGlzLnN0YXRlLnRydXN0ID0gY2xhbXAodGhpcy5zdGF0ZS50cnVzdCAtIDEwLCAwLCAxMDApO1xuICAgIHRoaXMuYXVkaW8ucGxheURlZmNvblNwaWtlKCk7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5kZWZjb24gPD0gMSkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLmxhc3RPdXRjb21lID0ge1xuICAgICAgaGVhZGxpbmU6ICdDT01NQU5EIEhFU0lUQVRJT04gXHUyMDE0IEFMRVJUIEVMRVZBVEVEJyxcbiAgICAgIHRleHQ6IGBDb3VudGRvd24gZXhwaXJlZCBiZWZvcmUgJHthbGFybT8uc3RhdGlvbiA/PyAncmFkYXInfSB0ZWxlbWV0cnkgd2FzIHZlcmlmaWVkLiBTdHJhdGVnaWMgZm9yY2VzIGVzY2FsYXRlZCBvbmUgREVGQ09OIHN0ZXAgYmVmb3JlIGVuZ2luZWVycyBjb25maXJtZWQgYSBmYWxzZSBwb3NpdGl2ZS5gLFxuICAgICAgZGVmY29uRGVsdGE6IC0xLFxuICAgICAgc2NpZW5jZURlbHRhOiAwLFxuICAgICAgdHJ1c3REZWx0YTogLTEwLFxuICAgICAgaXNBbGFybVJlc3VsdDogdHJ1ZSxcbiAgICB9O1xuICAgIHRoaXMuc3RhdGUucGhhc2UgPSAnb3V0Y29tZSc7XG4gICAgdGhpcy5zeW5jVGVsZW1ldHJ5U2NlbmUoKTtcbiAgICB0aGlzLmh1ZC5yZW5kZXIodGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaEdhbWUodmljdG9yeTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSB2aWN0b3J5O1xuICAgIHRoaXMuc3RhdGUuYWxhcm1BY3RpdmUgPSBmYWxzZTtcblxuICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICAvLyBGaW5hbCBib251cyBmb3IgbG93IHRlbnNpb24sIHNjaWVuY2UsIGFuZCBkaXBsb21hdGljIHRydXN0XG4gICAgICBjb25zdCBib251cyA9IHRoaXMuc3RhdGUuZGVmY29uICogMTUwICsgdGhpcy5zdGF0ZS5zY2llbmNlICogNSArIHRoaXMuc3RhdGUudHJ1c3QgKiA1O1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSBib251cztcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNoaW1lKCk7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5yYW5rVGl0bGUgPSBjb21wdXRlU3RyYXRlZ2ljUmFuayhcbiAgICAgIHZpY3RvcnksXG4gICAgICB0aGlzLnN0YXRlLmRlZmNvbixcbiAgICAgIHRoaXMuc3RhdGUuc2NpZW5jZSxcbiAgICAgIHRoaXMuc3RhdGUudHJ1c3RcbiAgICApO1xuXG4gICAgLy8gU2F2ZSBsaWZldGltZSBoaWdoIHNjb3JlICYgYmVzdCByYW5rXG4gICAgdGhpcy5saWZldGltZS5ydW5zQ29tcGxldGVkICs9IDE7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NvcmUgPiB0aGlzLmxpZmV0aW1lLmJlc3RTY29yZSkge1xuICAgICAgdGhpcy5saWZldGltZS5iZXN0U2NvcmUgPSB0aGlzLnN0YXRlLnNjb3JlO1xuICAgICAgdGhpcy5saWZldGltZS5iZXN0UmFuayA9IHRoaXMuc3RhdGUucmFua1RpdGxlO1xuICAgIH1cbiAgICB0aGlzLmh1ZC5zZXRCZXN0UmVjb3JkKHRoaXMubGlmZXRpbWUpO1xuICAgIHZvaWQgc2F2ZVN0YXRlKFNUT1JBR0VfS0VZX0xJRkVUSU1FLCB0aGlzLmxpZmV0aW1lKTtcblxuICAgIHRoaXMuc3luY1RlbGVtZXRyeVNjZW5lKCk7XG4gICAgdGhpcy5odWQucmVuZGVyKHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFZpc3VhbFN0YXRlKGFyY092ZXJyaWRlPzogSG90c3BvdElkKTogVGVsZW1ldHJ5VmlzdWFsU3RhdGUge1xuICAgIGNvbnN0IGNyaXNpcyA9IENSSVNJU19TQ0VOQVJJT1NbdGhpcy5zdGF0ZS5jcmlzaXNJbmRleF0gPz8gQ1JJU0lTX1NDRU5BUklPU1swXTtcbiAgICByZXR1cm4ge1xuICAgICAgYWN0aXZlSG90c3BvdDogdGhpcy5zdGF0ZS5hY3RpdmVIb3RzcG90LFxuICAgICAgc2Vjb25kYXJ5SG90c3BvdDogYXJjT3ZlcnJpZGUgPz8gY3Jpc2lzLnNlY29uZGFyeUhvdHNwb3QsXG4gICAgICBkZWZjb246IHRoaXMuc3RhdGUuZGVmY29uLFxuICAgICAgc2NpZW5jZTogdGhpcy5zdGF0ZS5zY2llbmNlLFxuICAgICAgYWxhcm1BY3RpdmU6IHRoaXMuc3RhdGUuYWxhcm1BY3RpdmUsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1RlbGVtZXRyeVNjZW5lKGFyY092ZXJyaWRlPzogSG90c3BvdElkKTogdm9pZCB7XG4gICAgdGhpcy5idXMuZW1pdCgndGVsZW1ldHJ5LXN5bmMnLCB0aGlzLmJ1aWxkVmlzdWFsU3RhdGUoYXJjT3ZlcnJpZGUpKTtcbiAgfVxufVxuXG5jb25zdCBhcHAgPSBuZXcgQnJpbmttYW5zaGlwQXBwKCk7XG52b2lkIGFwcC5ib290KCk7XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIE9wc0F1ZGlvIHtcbiAgcHJpdmF0ZSByZWFkb25seSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNixcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYnJpbmttYW5zaGlwX29yYml0X211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL29wc19yb29tX2JnbS5tcDMnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICByYWRhcjogJ2Fzc2V0cy9hdWRpby9zZnhfcmFkYXJfcGluZy53YXYnLFxuICAgICAgY2hpbWU6ICdhc3NldHMvYXVkaW8vc2Z4X2NoaW1lLndhdicsXG4gICAgICBzcGlrZTogJ2Fzc2V0cy9hdWRpby9zZnhfZGVmY29uX3NwaWtlLndhdicsXG4gICAgICBhbGFybTogJ2Fzc2V0cy9hdWRpby9zZnhfYWxhcm0ud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q2xpY2soKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNTUsIGppdHRlcjogMC4wNSB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5UmFkYXJQaW5nKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdyYWRhcicsIHsgdm9sdW1lOiAwLjUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q2hpbWUoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ2NoaW1lJywgeyB2b2x1bWU6IDAuNjggfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheURlZmNvblNwaWtlKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdzcGlrZScsIHsgdm9sdW1lOiAwLjc1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlBbGFybUtsYXhvbigpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnYWxhcm0nLCB7IHZvbHVtZTogMC43OCwgbWluR2FwTXM6IDc1MCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICBpZiAoIW11dGVkKSB7XG4gICAgICB0aGlzLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnBsYXlDbGljaygpO1xuICAgIH1cbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDcmlzaXNTY2VuYXJpbywgRGVmY29uTGV2ZWwsIEZhbHNlQWxhcm1FdmVudCwgSG90c3BvdERlZiwgSG90c3BvdElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgSE9UU1BPVFM6IFJlY29yZDxIb3RzcG90SWQsIEhvdHNwb3REZWY+ID0ge1xuICBiZXJsaW46IHtcbiAgICBpZDogJ2JlcmxpbicsXG4gICAgbmFtZTogJ0JFUkxJTiBTRUNUT1InLFxuICAgIGNvb3Jkc0xhYmVsOiAnNTIuNVx1MDBCME4gMTMuNFx1MDBCMEUnLFxuICAgIHU6IDAuNTIyLFxuICAgIHY6IDAuMjY1LFxuICAgIHN1bW1hcnk6ICdEaXZpZGVkIGFpciAmIHJhaWwgY29ycmlkb3I7IGZyb250bGluZSBvZiBFdXJvcGVhbiBjb250YWlubWVudC4nLFxuICB9LFxuICBjdWJhOiB7XG4gICAgaWQ6ICdjdWJhJyxcbiAgICBuYW1lOiAnQ1VCQSAvIEFUTEFOVElDJyxcbiAgICBjb29yZHNMYWJlbDogJzIyLjhcdTAwQjBOIDgyLjRcdTAwQjBXJyxcbiAgICB1OiAwLjI2OCxcbiAgICB2OiAwLjQzNSxcbiAgICBzdW1tYXJ5OiAnQ2FyaWJiZWFuIG5hdmFsIHF1YXJhbnRpbmUgem9uZSAmIG1lZGl1bS1yYW5nZSBsYXVuY2ggc2l0ZXMuJyxcbiAgfSxcbiAgY2FwZV9jYW5hdmVyYWw6IHtcbiAgICBpZDogJ2NhcGVfY2FuYXZlcmFsJyxcbiAgICBuYW1lOiAnQ0FQRSBDQU5BVkVSQUwnLFxuICAgIGNvb3Jkc0xhYmVsOiAnMjguNVx1MDBCME4gODAuNlx1MDBCMFcnLFxuICAgIHU6IDAuMjcyLFxuICAgIHY6IDAuMzk1LFxuICAgIHN1bW1hcnk6ICdQcmltYXJ5IG9yYml0YWwgbGF1bmNoIGNvbXBsZXggJiBsdW5hciB0ZWxlbWV0cnkgdHJhY2tpbmcgaHViLicsXG4gIH0sXG4gIGJhaWtvbnVyOiB7XG4gICAgaWQ6ICdiYWlrb251cicsXG4gICAgbmFtZTogJ0JBSUtPTlVSIENPU01PRFJPTUUnLFxuICAgIGNvb3Jkc0xhYmVsOiAnNDUuOVx1MDBCME4gNjMuM1x1MDBCMEUnLFxuICAgIHU6IDAuNjU1LFxuICAgIHY6IDAuMzA1LFxuICAgIHN1bW1hcnk6ICdIZWF2eS1saWZ0IG9yYml0YWwgbGF1bmNoIHNpdGUgJiBkZWVwLXNwYWNlIHRyYWNraW5nIHN0YXRpb24uJyxcbiAgfSxcbiAgZ2VuZXZhOiB7XG4gICAgaWQ6ICdnZW5ldmEnLFxuICAgIG5hbWU6ICdHRU5FVkEgU1VNTUlUJyxcbiAgICBjb29yZHNMYWJlbDogJzQ2LjJcdTAwQjBOIDA2LjFcdTAwQjBFJyxcbiAgICB1OiAwLjUwNixcbiAgICB2OiAwLjI5NSxcbiAgICBzdW1tYXJ5OiAnTmV1dHJhbCBkaXBsb21hdGljIHZlbnVlIGZvciBzdHJhdGVnaWMgYXJtcy1jb250cm9sIG5lZ290aWF0aW9ucy4nLFxuICB9LFxuICBtb3Njb3c6IHtcbiAgICBpZDogJ21vc2NvdycsXG4gICAgbmFtZTogJ01PU0NPVyBDT01NQU5EJyxcbiAgICBjb29yZHNMYWJlbDogJzU1LjdcdTAwQjBOIDM3LjZcdTAwQjBFJyxcbiAgICB1OiAwLjU3OCxcbiAgICB2OiAwLjIzNSxcbiAgICBzdW1tYXJ5OiAnRGlyZWN0IGhvdGxpbmUgdGVybWluYWwgJiBzdHJhdGVnaWMgZGV0ZXJyZW5jZSBoZWFkcXVhcnRlcnMuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBERUZDT05fTEFCRUxTOiBSZWNvcmQ8RGVmY29uTGV2ZWwsIHsgbmFtZTogc3RyaW5nOyBjb2xvcjogc3RyaW5nIH0+ID0ge1xuICA1OiB7IG5hbWU6ICdERVRFTlRFJywgY29sb3I6ICcjMTBiOTgxJyB9LFxuICA0OiB7IG5hbWU6ICdHVUFSREVEJywgY29sb3I6ICcjMzhiZGY4JyB9LFxuICAzOiB7IG5hbWU6ICdFTEVWQVRFRCcsIGNvbG9yOiAnI2Y1OWUwYicgfSxcbiAgMjogeyBuYW1lOiAnSElHSCBBTEVSVCcsIGNvbG9yOiAnI2Y5NzMxNicgfSxcbiAgMTogeyBuYW1lOiAnQlJJTksnLCBjb2xvcjogJyNlZjQ0NDQnIH0sXG59O1xuXG5leHBvcnQgY29uc3QgQ1JJU0lTX1NDRU5BUklPUzogQ3Jpc2lzU2NlbmFyaW9bXSA9IFtcbiAge1xuICAgIGlkOiAnYmVybGluX2FpcmxpZnQnLFxuICAgIHllYXI6IDE5NDgsXG4gICAgZXJhTGFiZWw6ICcxOTQ4IFx1MjAyMiBDT05UQUlOTUVOVCcsXG4gICAgdGl0bGU6ICdCRVJMSU4gQkxPQ0tBREUgJiBBSVJMSUZUJyxcbiAgICBob3RzcG90OiAnYmVybGluJyxcbiAgICBzZWNvbmRhcnlIb3RzcG90OiAnbW9zY293JyxcbiAgICBicmllZmluZzpcbiAgICAgICdBbGwgcmFpbCwgcm9hZCwgYW5kIGNhbmFsIGFjY2VzcyBpbnRvIFdlc3QgQmVybGluIGhhcyBiZWVuIHNlYWxlZC4gVHdvIG1pbGxpb24gY2l2aWxpYW5zIGZhY2Ugd2ludGVyIHNob3J0YWdlcyB3aXRoaW4gd2Vla3MuJyxcbiAgICByZWRMaW5lQ2x1ZTpcbiAgICAgICdJTlRFUkNFUFQ6IEFybWVkIGdyb3VuZCBjb252b3lzIGZvcmNpbmcgdGhlIGhpZ2h3YXkgY2hlY2twb2ludCB3aWxsIGJlIHRyZWF0ZWQgYXMgYW4gYWN0IG9mIHdhci4nLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhaXJsaWZ0JyxcbiAgICAgICAgY2F0ZWdvcnk6ICdMT0dJU1RJQ1MnLFxuICAgICAgICB0aXRsZTogJ1JvdW5kLXRoZS1DbG9jayBBaXJsaWZ0JyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdTdXN0YWluIHRoZSBjaXR5IHZpYSB0cmVhdHktcHJvdGVjdGVkIGFpciBjb3JyaWRvcnMgd2l0aG91dCBjcm9zc2luZyBncm91bmQgY2hlY2twb2ludHMuJyxcbiAgICAgICAgZGVmY29uRGVsdGE6IDAsXG4gICAgICAgIHNjaWVuY2VEZWx0YTogMTAsXG4gICAgICAgIHRydXN0RGVsdGE6IDE1LFxuICAgICAgICBzY29yZURlbHRhOiAzNTAsXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ09QRVJBVElPTiBWSVRUTEVTIFNVQ0NFRURTJyxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0NhcmdvIGZsaWdodHMgbGFuZCBldmVyeSA5MCBzZWNvbmRzIHVzaW5nIHByZWNpc2lvbiByYWRhciBhcHByb2FjaCBjb250cm9sLiBUaGUgYmxvY2thZGUgZmFpbHMgcGVhY2VmdWxseSB3aXRob3V0IGEgc2hvdCBmaXJlZC4nLFxuICAgICAgICBtaWxlc3RvbmVVbmxvY2tlZDogJ0JlcmxpbiBBaXJsaWZ0IFJhZGFyIExvZ2lzdGljcycsXG4gICAgICAgIGFyY1RhcmdldDogJ2dlbmV2YScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2FybW9yZWRfY29udm95JyxcbiAgICAgICAgY2F0ZWdvcnk6ICdFU0NBTEFUSU9OJyxcbiAgICAgICAgdGl0bGU6ICdBcm1vcmVkIEhpZ2h3YXkgQ29udm95JyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdTZW5kIHRhbmtzIGRvd24gdGhlIEF1dG9iYWhuIHRvIHNtYXNoIHRocm91Z2ggdGhlIHJvYWRibG9ja3MgYnkgZm9yY2UuJyxcbiAgICAgICAgZGVmY29uRGVsdGE6IC0yLFxuICAgICAgICBzY2llbmNlRGVsdGE6IDAsXG4gICAgICAgIHRydXN0RGVsdGE6IC0xNSxcbiAgICAgICAgc2NvcmVEZWx0YTogNTAsXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ0NIRUNLUE9JTlQgQ0xBU0ggXHUyMDE0IERFRkNPTiBTUElLRScsXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdDcm9zc2luZyB0aGUgZ3JvdW5kIHJlZCBsaW5lIHRyaWdnZXJzIG1vYmlsaXplZCBhcnRpbGxlcnkgb24gYm90aCBzaWRlcy4gRW1lcmdlbmN5IG1lZGlhdG9ycyBuYXJyb3dseSBoYWx0IGFuIG9wZW4gYmF0dGxlLicsXG4gICAgICAgIGFyY1RhcmdldDogJ21vc2NvdycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NvbmNlZGVfc2VjdG9yJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdESVBMT01BQ1knLFxuICAgICAgICB0aXRsZTogJ0V2YWN1YXRlIFdlc3QgQmVybGluJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdXaXRoZHJhdyBnYXJyaXNvbiBmb3JjZXMgaW1tZWRpYXRlbHkgdG8gYXZvaWQgYW55IGNvbmZyb250YXRpb24uJyxcbiAgICAgICAgZGVmY29uRGVsdGE6IDEsXG4gICAgICAgIHNjaWVuY2VEZWx0YTogMCxcbiAgICAgICAgdHJ1c3REZWx0YTogLTIwLFxuICAgICAgICBzY29yZURlbHRhOiAxMDAsXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ0NSRURJQklMSVRZIEVST0RFRCcsXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdJbW1lZGlhdGUgdGVuc2lvbiBkcm9wcywgYnV0IGFsbGllcyBsb3NlIGZhaXRoIGluIGNvbGxlY3RpdmUgZGV0ZXJyZW5jZSBjb21taXRtZW50cyBhY3Jvc3MgRXVyb3BlLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NwdXRuaWtfc2hvY2snLFxuICAgIHllYXI6IDE5NTcsXG4gICAgZXJhTGFiZWw6ICcxOTU3IFx1MjAyMiBPUkJJVEFMIERBV04nLFxuICAgIHRpdGxlOiAnU1BVVE5JSyAmIFRIRSBTUEFDRSBSQUNFJyxcbiAgICBob3RzcG90OiAnYmFpa29udXInLFxuICAgIHNlY29uZGFyeUhvdHNwb3Q6ICdjYXBlX2NhbmF2ZXJhbCcsXG4gICAgYnJpZWZpbmc6XG4gICAgICAnQW4gYXJ0aWZpY2lhbCBzYXRlbGxpdGUgbGF1bmNoZWQgZnJvbSBCYWlrb251ciBpcyB0cmFuc21pdHRpbmcgcmFkaW8gcHVsc2VzIG92ZXJoZWFkIGV2ZXJ5IDk2IG1pbnV0ZXMuIFB1YmxpYyBhbnhpZXR5IG92ZXIgb3JiaXRhbCB2dWxuZXJhYmlsaXR5IGlzIHNvYXJpbmcuJyxcbiAgICByZWRMaW5lQ2x1ZTpcbiAgICAgICdJTlRFUkNFUFQ6IERlcGxveWluZyBhbnRpLXNhdGVsbGl0ZSBpbnRlcmNlcHRvcnMgb3Igb3JiaXRhbCB3ZWFwb25zIHdpbGwgdHJpZ2dlciBhIG1pbGl0YXJpemVkIHNwYWNlIHJhY2UuJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2l2aWxpYW5fc3BhY2UnLFxuICAgICAgICBjYXRlZ29yeTogJ1NDSUVOQ0UnLFxuICAgICAgICB0aXRsZTogJ0NpdmlsaWFuIEFlcm9zcGFjZSAmIElHWSBEYXRhJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdGdW5kIGFuIG9wZW4gY2l2aWxpYW4gc3BhY2UgYWdlbmN5IGFuZCBsYXVuY2ggc2NpZW50aWZpYyBFYXJ0aC1vYnNlcnZhdGlvbiBzYXRlbGxpdGVzLicsXG4gICAgICAgIGRlZmNvbkRlbHRhOiAxLFxuICAgICAgICBzY2llbmNlRGVsdGE6IDI1LFxuICAgICAgICB0cnVzdERlbHRhOiAxMixcbiAgICAgICAgc2NvcmVEZWx0YTogNDAwLFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdQRUFDRUZVTCBPUkJJVEFMIENPTVBFVElUSU9OJyxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0V4cGxvcmVyIHRlbGVtZXRyeSBkaXNjb3ZlcnMgRWFydGhcdTIwMTlzIHJhZGlhdGlvbiBiZWx0cyB3aGlsZSBrZWVwaW5nIG91dGVyIHNwYWNlIGZyYW1lZCBhcm91bmQgc2NpZW5jZSByYXRoZXIgdGhhbiBvcmJpdGFsIGJvbWJhcmRtZW50LicsXG4gICAgICAgIG1pbGVzdG9uZVVubG9ja2VkOiAnQ2l2aWxpYW4gU3BhY2UgQWdlbmN5ICYgRXhwbG9yZXIgSScsXG4gICAgICAgIGFyY1RhcmdldDogJ2NhcGVfY2FuYXZlcmFsJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnb3JiaXRhbF93ZWFwb25zJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdFU0NBTEFUSU9OJyxcbiAgICAgICAgdGl0bGU6ICdPcmJpdGFsIEludGVyY2VwdG9yIFByb2dyYW0nLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0Zhc3QtdHJhY2sgYXJtZWQgYW50aS1zYXRlbGxpdGUgbWlzc2lsZXMgdG8gc2hvb3QgZG93biByaXZhbCBzcGFjZWNyYWZ0LicsXG4gICAgICAgIGRlZmNvbkRlbHRhOiAtMixcbiAgICAgICAgc2NpZW5jZURlbHRhOiAxMCxcbiAgICAgICAgdHJ1c3REZWx0YTogLTE4LFxuICAgICAgICBzY29yZURlbHRhOiA3NSxcbiAgICAgICAgb3V0Y29tZUhlYWRsaW5lOiAnT1JCSVRBTCBBUk1TIFJBQ0UgSUdOSVRFRCcsXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdXZWFwb25pemluZyBvcmJpdCBjcm9zc2VzIGEgY3JpdGljYWwgc3RyYXRlZ2ljIHRocmVzaG9sZCwgcHJvbXB0aW5nIHJldGFsaWF0b3J5IGJvbWJlciBhbGVydHMuJyxcbiAgICAgICAgYXJjVGFyZ2V0OiAnYmFpa29udXInLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkaXNtaXNzX29yYml0JyxcbiAgICAgICAgY2F0ZWdvcnk6ICdESVBMT01BQ1knLFxuICAgICAgICB0aXRsZTogJ0Rvd25wbGF5IE9yYml0YWwgQ2FwYWJpbGl0eScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRGlzbWlzcyB0aGUgc2F0ZWxsaXRlIGFzIGEgcHJvcGFnYW5kYSBzdHVudCBhbmQgZnJlZXplIGFlcm9zcGFjZSBidWRnZXRzLicsXG4gICAgICAgIGRlZmNvbkRlbHRhOiAwLFxuICAgICAgICBzY2llbmNlRGVsdGE6IC01LFxuICAgICAgICB0cnVzdERlbHRhOiAtMTAsXG4gICAgICAgIHNjb3JlRGVsdGE6IDEyMCxcbiAgICAgICAgb3V0Y29tZUhlYWRsaW5lOiAnVEVDSE5PTE9HSUNBTCBHQVAgV0lERU5TJyxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ1RlbnNpb24gc3RheXMgZmxhdCwgYnV0IGFsbGllZCBzY2llbnRpZmljIGxlYWRlcnNoaXAgZmFsbHMgeWVhcnMgYmVoaW5kIGluIHRlbGVtZXRyeSBhbmQgcHJvcHVsc2lvbi4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjdWJhbl9xdWFyYW50aW5lJyxcbiAgICB5ZWFyOiAxOTYyLFxuICAgIGVyYUxhYmVsOiAnMTk2MiBcdTIwMjIgT0NUT0JFUiBDUklTSVMgSScsXG4gICAgdGl0bGU6ICdDVUJBTiBNSVNTSUxFIENSSVNJUzogREVURUNUSU9OJyxcbiAgICBob3RzcG90OiAnY3ViYScsXG4gICAgc2Vjb25kYXJ5SG90c3BvdDogJ2NhcGVfY2FuYXZlcmFsJyxcbiAgICBicmllZmluZzpcbiAgICAgICdIaWdoLWFsdGl0dWRlIFUtMiByZWNvbm5haXNzYW5jZSBwaG90b2dyYXBocyBjb25maXJtIG1lZGl1bS1yYW5nZSBudWNsZWFyIG1pc3NpbGUgYmF0dGVyaWVzIHVuZGVyIGNvbnN0cnVjdGlvbiA5MCBtaWxlcyBvZmZzaG9yZS4nLFxuICAgIHJlZExpbmVDbHVlOlxuICAgICAgJ0lOVEVSQ0VQVDogRGlyZWN0IGFpcnN0cmlrZXMgb24gbWlzc2lsZSBzaXRlcyB3aWxsIHRyaWdnZXIgYXV0b21hdGljIGJhdHRsZWZpZWxkIG51Y2xlYXIgYXV0aG9yaXphdGlvbi4nLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICduYXZhbF9xdWFyYW50aW5lJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdERVRFUlJFTkNFJyxcbiAgICAgICAgdGl0bGU6ICdOYXZhbCBRdWFyYW50aW5lICYgVU4gUHJvb2YnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0VzdGFibGlzaCBhIHN0cmljdCBtYXJpdGltZSBxdWFyYW50aW5lIGxpbmUgYW5kIHByZXNlbnQgcmVjb24gcGhvdG9zIGF0IHRoZSBVTi4nLFxuICAgICAgICBkZWZjb25EZWx0YTogLTEsXG4gICAgICAgIHNjaWVuY2VEZWx0YTogOCxcbiAgICAgICAgdHJ1c3REZWx0YTogMTIsXG4gICAgICAgIHNjb3JlRGVsdGE6IDQyMCxcbiAgICAgICAgb3V0Y29tZUhlYWRsaW5lOiAnQ0FMSUJSQVRFRCBRVUFSQU5USU5FIEhPTERTJyxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ1RoZSBuYXZhbCBwZXJpbWV0ZXIgaGFsdHMgbWlzc2lsZSBzaGlwbWVudHMgd2hpbGUgcHJlc2VydmluZyB0aW1lIGFuZCBmYWNlLXNhdmluZyByb29tIGZvciBoaWdoLWxldmVsIGRpcGxvbWFjeS4nLFxuICAgICAgICBtaWxlc3RvbmVVbmxvY2tlZDogJ0NhbGlicmF0ZWQgTmF2YWwgUXVhcmFudGluZScsXG4gICAgICAgIGFyY1RhcmdldDogJ2NhcGVfY2FuYXZlcmFsJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnc3VycHJpc2VfYWlyc3RyaWtlJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdFU0NBTEFUSU9OJyxcbiAgICAgICAgdGl0bGU6ICdJbW1lZGlhdGUgU3VyZ2ljYWwgQWlyc3RyaWtlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdCb21iIHRoZSBsYXVuY2ggc2l0ZXMgYXQgZGF3biBiZWZvcmUgd2FyaGVhZHMgYmVjb21lIG9wZXJhdGlvbmFsLicsXG4gICAgICAgIGRlZmNvbkRlbHRhOiAtMyxcbiAgICAgICAgc2NpZW5jZURlbHRhOiAwLFxuICAgICAgICB0cnVzdERlbHRhOiAtMjUsXG4gICAgICAgIHNjb3JlRGVsdGE6IDAsXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ1JFRCBMSU5FIENST1NTRUQgXHUyMDE0IEJSSU5LTUFOU0hJUCcsXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdBaXJzdHJpa2VzIGhpdCBhY3RpdmUgY29hc3RhbCBiYXR0ZXJpZXMsIHRyaWdnZXJpbmcgZnVsbCBzdHJhdGVnaWMgYm9tYmVyIGxhdW5jaCBwcm90b2NvbHMhJyxcbiAgICAgICAgYXJjVGFyZ2V0OiAnbW9zY293JyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndW5fd2FpdCcsXG4gICAgICAgIGNhdGVnb3J5OiAnRElQTE9NQUNZJyxcbiAgICAgICAgdGl0bGU6ICdVbmNvbmRpdGlvbmFsIERpcGxvbWF0aWMgV2FpdCcsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnSXNzdWUgYSBwcm90ZXN0IG1lbW8gYW5kIGFsbG93IGluY29taW5nIGZyZWlnaHRlcnMgdG8gdW5sb2FkIHVuaW1wZWRlZC4nLFxuICAgICAgICBkZWZjb25EZWx0YTogLTEsXG4gICAgICAgIHNjaWVuY2VEZWx0YTogMCxcbiAgICAgICAgdHJ1c3REZWx0YTogLTE4LFxuICAgICAgICBzY29yZURlbHRhOiAxMDAsXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ0JBVFRFUklFUyBORUFSIENPTVBMRVRJT04nLFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnV2l0aG91dCBkZXRlcnJlbmNlIHByZXNzdXJlLCBsYXVuY2ggcGFkcyBiZWNvbWUgb3BlcmF0aW9uYWwsIHNoYXJwbHkgcmFpc2luZyBzdHJhdGVnaWMgdnVsbmVyYWJpbGl0eS4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdibGFja19zYXR1cmRheScsXG4gICAgeWVhcjogMTk2MixcbiAgICBlcmFMYWJlbDogJzE5NjIgXHUyMDIyIE9DVE9CRVIgQ1JJU0lTIElJJyxcbiAgICB0aXRsZTogJ0JMQUNLIFNBVFVSREFZOiBCQUNLLUNIQU5ORUwnLFxuICAgIGhvdHNwb3Q6ICdjdWJhJyxcbiAgICBzZWNvbmRhcnlIb3RzcG90OiAnbW9zY293JyxcbiAgICBicmllZmluZzpcbiAgICAgICdBIHJlY29uIHBsYW5lIGlzIGRvd25lZCBvdmVyIEN1YmEgd2hpbGUgdHdvIGNvbmZsaWN0aW5nIGNhYmxlcyBhcnJpdmUgZnJvbSBNb3Njb3c6IG9uZSBjb25jaWxpYXRvcnksIG9uZSBkZW1hbmRpbmcgbWlzc2lsZSBwYXJpdHkgaW4gVHVya2V5LicsXG4gICAgcmVkTGluZUNsdWU6XG4gICAgICAnSU5URVJDRVBUOiBNb3Njb3cgc2Vla3MgYSBkaWduaWZpZWQgZXhpdCBcdTIwMTQgYSBzZWNyZXQgcmVjaXByb2NhbCBwdWxsYmFjayBhdm9pZHMgcHVibGljIGh1bWlsaWF0aW9uLicsXG4gICAgb3B0aW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2JhY2tfY2hhbm5lbCcsXG4gICAgICAgIGNhdGVnb3J5OiAnRElQTE9NQUNZJyxcbiAgICAgICAgdGl0bGU6ICdCYWNrLUNoYW5uZWwgSG90bGluZSBEZWFsJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdQbGVkZ2Ugbm9uLWludmFzaW9uIHB1YmxpY2x5IGFuZCBjb21taXQgcHJpdmF0ZWx5IHRvIHdpdGhkcmF3IG9ic29sZXRlIEp1cGl0ZXIgbWlzc2lsZXMuJyxcbiAgICAgICAgZGVmY29uRGVsdGE6IDIsXG4gICAgICAgIHNjaWVuY2VEZWx0YTogNSxcbiAgICAgICAgdHJ1c3REZWx0YTogMjIsXG4gICAgICAgIHNjb3JlRGVsdGE6IDUwMCxcbiAgICAgICAgb3V0Y29tZUhlYWRsaW5lOiAnVEhFIEJSSU5LIElTIEFWRVJURUQnLFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnRnJlaWdodGVycyByZXZlcnNlIGNvdXJzZSwgQ3ViYW4gc2l0ZXMgYXJlIGRpc21hbnRsZWQgdW5kZXIgdmVyaWZpY2F0aW9uLCBhbmQgYSBkaXJlY3QgTW9zY293XHUyMDEzV2FzaGluZ3RvbiBIb3RsaW5lIGlzIGVzdGFibGlzaGVkLicsXG4gICAgICAgIG1pbGVzdG9uZVVubG9ja2VkOiAnTW9zY293XHUyMDEzV2FzaGluZ3RvbiBIb3RsaW5lJyxcbiAgICAgICAgYXJjVGFyZ2V0OiAnbW9zY293JyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnaGFyZGxpbmVfdWx0aW1hdHVtJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdFU0NBTEFUSU9OJyxcbiAgICAgICAgdGl0bGU6ICcyNC1Ib3VyIEludmFzaW9uIFVsdGltYXR1bScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnUmVqZWN0IGJvdGggY2FibGVzIGFuZCBvcmRlciBhbXBoaWJpb3VzIGFzc2F1bHQgZm9yY2VzIHRvIGxhdW5jaC4nLFxuICAgICAgICBkZWZjb25EZWx0YTogLTMsXG4gICAgICAgIHNjaWVuY2VEZWx0YTogMCxcbiAgICAgICAgdHJ1c3REZWx0YTogLTMwLFxuICAgICAgICBzY29yZURlbHRhOiAwLFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdFU0NBTEFUSU9OIFNQSVJBTCcsXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdSZWZ1c2luZyBhIGRpcGxvbWF0aWMgb2ZmLXJhbXAgbG9ja3MgYm90aCBzdXBlcnBvd2VycyBvbnRvIGFuIGlycmV2ZXJzaWJsZSBjb2xsaXNpb24gY291cnNlLicsXG4gICAgICAgIGFyY1RhcmdldDogJ2N1YmEnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0aWdodGVuX2Jsb2NrYWRlJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdERVRFUlJFTkNFJyxcbiAgICAgICAgdGl0bGU6ICdGaXJlIFdhcm5pbmcgU2hvdHMgYXQgU3VicycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRHJvcCBzaWduYWxpbmcgZGVwdGggY2hhcmdlcyBuZWFyIHBhdHJvbGxpbmcgc3VibWFyaW5lcyB0byBmb3JjZSBzdXJmYWNpbmcuJyxcbiAgICAgICAgZGVmY29uRGVsdGE6IC0xLFxuICAgICAgICBzY2llbmNlRGVsdGE6IDAsXG4gICAgICAgIHRydXN0RGVsdGE6IC04LFxuICAgICAgICBzY29yZURlbHRhOiAxNTAsXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ05FQVItTUlTUyBJTiBUSEUgQVRMQU5USUMnLFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnQSBzdWJtYXJpbmUgZmxvdGlsbGEgb2ZmaWNlciBiYXJlbHkgdmV0b2VzIGEgbnVjbGVhciB0b3JwZWRvIGxhdW5jaC4gVGVuc2lvbiBzcGlrZXMgZGFuZ2Vyb3VzbHkgYmVmb3JlIHRhbGtzIHJlc3VtZS4nLFxuICAgICAgICBhcmNUYXJnZXQ6ICdjdWJhJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FsdF90YWxrcycsXG4gICAgeWVhcjogMTk3MixcbiAgICBlcmFMYWJlbDogJzE5NzIgXHUyMDIyIEFSTVMgQ09OVFJPTCcsXG4gICAgdGl0bGU6ICdTQUxUIEkgVkVSSUZJQ0FUSU9OIFRBTEtTJyxcbiAgICBob3RzcG90OiAnZ2VuZXZhJyxcbiAgICBzZWNvbmRhcnlIb3RzcG90OiAnbW9zY293JyxcbiAgICBicmllZmluZzpcbiAgICAgICdTdHJhdGVnaWMgYXJzZW5hbHMgaGF2ZSByZWFjaGVkIHJvdWdoIHBhcml0eS4gTmVnb3RpYXRvcnMgaW4gR2VuZXZhIGNhbiBmcmVlemUgSUNCTSBsYXVuY2hlcnMsIGJ1dCBkZWFkbG9jayBvdmVyIGhvdyB0byB2ZXJpZnkgY29tcGxpYW5jZS4nLFxuICAgIHJlZExpbmVDbHVlOlxuICAgICAgJ0lOVEVSQ0VQVDogT24tc2l0ZSBtaWxpdGFyeSBpbnNwZWN0aW9ucyBpbnNpZGUgbWlzc2lsZSBmaWVsZHMgd2lsbCBiZSByZWplY3RlZCBhcyBlc3Bpb25hZ2UuJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2F0ZWxsaXRlX3ZlcmlmaWNhdGlvbicsXG4gICAgICAgIGNhdGVnb3J5OiAnU0NJRU5DRScsXG4gICAgICAgIHRpdGxlOiAnT3JiaXRhbCBTYXRlbGxpdGUgVmVyaWZpY2F0aW9uJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdSYXRpZnkgXCJOYXRpb25hbCBUZWNobmljYWwgTWVhbnNcIiBcdTIwMTQgbXV0dWFsIG5vbi1pbnRlcmZlcmVuY2Ugd2l0aCByZWNvbm5haXNzYW5jZSBzYXRlbGxpdGVzLicsXG4gICAgICAgIGRlZmNvbkRlbHRhOiAxLFxuICAgICAgICBzY2llbmNlRGVsdGE6IDIyLFxuICAgICAgICB0cnVzdERlbHRhOiAxOCxcbiAgICAgICAgc2NvcmVEZWx0YTogNDUwLFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdTQUxUIEkgJiBBQk0gVFJFQVRZIFNJR05FRCcsXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdTcGFjZS1iYXNlZCBvcmJpdGFsIHRlbGVtZXRyeSBiZWNvbWVzIHRoZSB0cnVzdGVkIGV5ZSBvZiBhcm1zIGNvbnRyb2wsIGNhcHBpbmcgc3RyYXRlZ2ljIGxhdW5jaGVycyBhbmQgZW5zaHJpbmluZyBkZXRlbnRlLicsXG4gICAgICAgIG1pbGVzdG9uZVVubG9ja2VkOiAnU0FMVCBJIFNhdGVsbGl0ZSBWZXJpZmljYXRpb24nLFxuICAgICAgICBhcmNUYXJnZXQ6ICdtb3Njb3cnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvbnNpdGVfZGVtYW5kJyxcbiAgICAgICAgY2F0ZWdvcnk6ICdFU0NBTEFUSU9OJyxcbiAgICAgICAgdGl0bGU6ICdEZW1hbmQgT24tU2l0ZSBJbnNwZWN0aW9ucycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnSW5zaXN0IG9uIHVucmVzdHJpY3RlZCBtaWxpdGFyeSBpbnNwZWN0b3JzIGluc2lkZSByaXZhbCBzaWxvcyBvciB3YWxrIG91dC4nLFxuICAgICAgICBkZWZjb25EZWx0YTogLTEsXG4gICAgICAgIHNjaWVuY2VEZWx0YTogMCxcbiAgICAgICAgdHJ1c3REZWx0YTogLTE0LFxuICAgICAgICBzY29yZURlbHRhOiAxMTAsXG4gICAgICAgIG91dGNvbWVIZWFkbGluZTogJ0dFTkVWQSBUQUxLUyBDT0xMQVBTRScsXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdUYWxrcyBzdGFsbCBvdmVyIHNvdmVyZWlnbnR5IHJlZCBsaW5lcywgdHJpZ2dlcmluZyBhIGNvc3RseSB3YXZlIG9mIG11bHRpLXdhcmhlYWQgTUlSViBkZXBsb3ltZW50cy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd1bnZlcmlmaWVkX3BsZWRnZScsXG4gICAgICAgIGNhdGVnb3J5OiAnRElQTE9NQUNZJyxcbiAgICAgICAgdGl0bGU6ICdVbnZlcmlmaWVkIEdvb2R3aWxsIEZyZWV6ZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU2lnbiBhbiBpbmZvcm1hbCBoYW5kc2hha2UgZnJlZXplIHdpdGggbm8gdmVyaWZpY2F0aW9uIG1lY2hhbmlzbS4nLFxuICAgICAgICBkZWZjb25EZWx0YTogMCxcbiAgICAgICAgc2NpZW5jZURlbHRhOiA1LFxuICAgICAgICB0cnVzdERlbHRhOiAtNixcbiAgICAgICAgc2NvcmVEZWx0YTogMjAwLFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdNVVRVQUwgU1VTUElDSU9OIExJTkdFUlMnLFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnV2l0aG91dCB0ZWxlbWV0cnkgdmVyaWZpY2F0aW9uLCBkb21lc3RpYyBoYXdrcyBxdWVzdGlvbiBjb21wbGlhbmNlIG9uIGJvdGggc2lkZXMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXBvbGxvX3NveXV6JyxcbiAgICB5ZWFyOiAxOTc1LFxuICAgIGVyYUxhYmVsOiAnMTk3NVx1MjAxMzE5OTEgXHUyMDIyIERFVEVOVEUgU1VNTUlUJyxcbiAgICB0aXRsZTogJ0FQT0xMT1x1MjAxM1NPWVVaICYgREVURU5URSBBQ0NPUkQnLFxuICAgIGhvdHNwb3Q6ICdjYXBlX2NhbmF2ZXJhbCcsXG4gICAgc2Vjb25kYXJ5SG90c3BvdDogJ2JhaWtvbnVyJyxcbiAgICBicmllZmluZzpcbiAgICAgICdGb2xsb3dpbmcgbHVuYXIgdHJpdW1waHMgYW5kIGFybXMtY29udHJvbCBmcmFtZXdvcmtzLCBlbmdpbmVlcnMgcHJvcG9zZSBhbiBpbnRlcm5hdGlvbmFsIGRvY2tpbmcgYWRhcHRlciB0byBsaW5rIHJpdmFsIGNhcHN1bGVzIGluIEVhcnRoIG9yYml0LicsXG4gICAgcmVkTGluZUNsdWU6XG4gICAgICAnSU5URVJDRVBUOiBTaGFyZWQgdGVjaG5pY2FsIHN0YW5kYXJkcyBhbmQgcHVibGljIGNvb3BlcmF0aW9uIGJ1aWxkIGxhc3RpbmcgdHJ1c3QgZm9yIGRlZXAgbnVjbGVhciByZWR1Y3Rpb25zLicsXG4gICAgb3B0aW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2pvaW50X2RvY2tpbmcnLFxuICAgICAgICBjYXRlZ29yeTogJ1NDSUVOQ0UnLFxuICAgICAgICB0aXRsZTogJ0pvaW50IE9yYml0YWwgRG9ja2luZyAmIFNUQVJUJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdBcHByb3ZlIHRoZSBBcG9sbG9cdTIwMTNTb3l1eiBvcmJpdGFsIGhhbmRzaGFrZSBhbmQgYW5jaG9yIGEgbG9uZy10ZXJtIGFybXMtcmVkdWN0aW9uIHN1bW1pdC4nLFxuICAgICAgICBkZWZjb25EZWx0YTogMSxcbiAgICAgICAgc2NpZW5jZURlbHRhOiAyOCxcbiAgICAgICAgdHJ1c3REZWx0YTogMjIsXG4gICAgICAgIHNjb3JlRGVsdGE6IDU1MCxcbiAgICAgICAgb3V0Y29tZUhlYWRsaW5lOiAnSEFORFNIQUtFIElOIEVBUlRIIE9SQklUJyxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0NyZXdzIGRvY2sgMTQwIG1pbGVzIGFib3ZlIEV1cm9wZSwgcHJvdmluZyByaXZhbCBzcGFjZSBwcm9ncmFtcyBjYW4gY29sbGFib3JhdGUgcGVhY2VmdWxseSBhbmQgcGF2aW5nIHRoZSByb2FkIHRvIHN0cmF0ZWdpYyByZWR1Y3Rpb25zLicsXG4gICAgICAgIG1pbGVzdG9uZVVubG9ja2VkOiAnQXBvbGxvXHUyMDEzU295dXogT3JiaXRhbCBIYW5kc2hha2UnLFxuICAgICAgICBhcmNUYXJnZXQ6ICdiYWlrb251cicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3NvbG9fc3RhdGlvbicsXG4gICAgICAgIGNhdGVnb3J5OiAnREVURVJSRU5DRScsXG4gICAgICAgIHRpdGxlOiAnQ2xvc2VkIE1pbGl0YXJ5IFNwYWNlIFN0YXRpb24nLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0NhbmNlbCBqb2ludCBkb2NraW5nIGFuZCBmdW5kIGEgY2xhc3NpZmllZCByZWNvbm5haXNzYW5jZSBvcmJpdGFsIHBsYXRmb3JtIGluc3RlYWQuJyxcbiAgICAgICAgZGVmY29uRGVsdGE6IC0xLFxuICAgICAgICBzY2llbmNlRGVsdGE6IDEyLFxuICAgICAgICB0cnVzdERlbHRhOiAtMTUsXG4gICAgICAgIHNjb3JlRGVsdGE6IDE0MCxcbiAgICAgICAgb3V0Y29tZUhlYWRsaW5lOiAnREVURU5URSBDSElMTFMnLFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnU3VzcGljaW9uIHJldHVybnMgdG8gb3JiaXRhbCBvcGVyYXRpb25zLCBkZWxheWluZyBzdHJhdGVnaWMgYXJtcyByZWR1Y3Rpb25zIGJ5IGEgZGVjYWRlLicsXG4gICAgICAgIGFyY1RhcmdldDogJ21vc2NvdycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3N5bWJvbGljX2ZseWJ5JyxcbiAgICAgICAgY2F0ZWdvcnk6ICdESVBMT01BQ1knLFxuICAgICAgICB0aXRsZTogJ1JhZGlvIEdyZWV0aW5nIEZseWJ5IE9ubHknLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0V4Y2hhbmdlIGNlcmVtb25pYWwgcmFkaW8gZ3JlZXRpbmdzIGZyb20gc2VwYXJhdGUgb3JiaXRzIHdpdGhvdXQgZG9ja2luZyBoYXJkd2FyZS4nLFxuICAgICAgICBkZWZjb25EZWx0YTogMCxcbiAgICAgICAgc2NpZW5jZURlbHRhOiAxMixcbiAgICAgICAgdHJ1c3REZWx0YTogOCxcbiAgICAgICAgc2NvcmVEZWx0YTogMzAwLFxuICAgICAgICBvdXRjb21lSGVhZGxpbmU6ICdDQVVUSU9VUyBDT0VYSVNURU5DRScsXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdBIGNvcmRpYWwgc2lnbmFsIGluIG9yYml0IGtlZXBzIGNoYW5uZWxzIG9wZW4sIHRob3VnaCBkZWVwZXIgc2NpZW50aWZpYyBpbnRlZ3JhdGlvbiB3YWl0cy4nLFxuICAgICAgICBhcmNUYXJnZXQ6ICdnZW5ldmEnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEZBTFNFX0FMQVJNX0VWRU5UUzogRmFsc2VBbGFybUV2ZW50W10gPSBbXG4gIHtcbiAgICBpZDogJ2VxdWlub3hfZ2xpbnQnLFxuICAgIHN0YXRpb246ICdFQVJMWS1XQVJOSU5HIFNBVEVMTElURSBPS08tNCcsXG4gICAgaG90c3BvdDogJ21vc2NvdycsXG4gICAgY2x1ZTogJ1RFTEVNRVRSWSBTSUdOQVRVUkU6IDUgaGlnaC1hbHRpdHVkZSBJUiBmbGFzaGVzIG92ZXIgTW9udGFuYS4gR3JvdW5kIG92ZXItdGhlLWhvcml6b24gcmFkYXIgc2hvd3MgWkVSTyBiYWxsaXN0aWMgdHJhY2tzOyBtYXRjaGVzIHNwcmluZyBlcXVpbm94IHN1bmxpZ2h0IGdsaW50aW5nIG9mZiBoaWdoLWFsdGl0dWRlIGNpcnJ1cyBjbG91ZHMuJyxcbiAgICBkdXJhdGlvblNlYzogOS41LFxuICAgIHZlcmlmaWVkUmVwb3J0OlxuICAgICAgJ0FMQVJNIENMRUFSRUQ6IENvbmZpcm1lZCBzb2xhciBnbGludCBmYWxzZSBwb3NpdGl2ZS4gQ2FsbSB0ZWxlbWV0cnkgdmVyaWZpY2F0aW9uIHByZXZlbnRlZCBhY2NpZGVudGFsIHJldGFsaWF0aW9uLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RyYWluaW5nX3RhcGUnLFxuICAgIHN0YXRpb246ICdOT1JBRCBDSEVZRU5ORSBURUxFTUVUUlknLFxuICAgIGhvdHNwb3Q6ICdjYXBlX2NhbmF2ZXJhbCcsXG4gICAgY2x1ZTogJ1RFTEVNRVRSWSBTSUdOQVRVUkU6IDIyMCBpbmNvbWluZyB0cmFja3Mgb24gY29uc29sZSBkaXNwbGF5LCBidXQgUEFWRSBQQVdTIGNvYXN0YWwgcmFkYXJzIGFuZCBCTUVXUyBwb2xhciBhcnJheXMgcmVwb3J0IDAgbGl2ZSByZXR1cm5zLiBDaGVja3N1bSBtYXRjaGVzIFRlc3QgU2NlbmFyaW8gVGFwZSAjNDYuJyxcbiAgICBkdXJhdGlvblNlYzogOS4wLFxuICAgIHZlcmlmaWVkUmVwb3J0OlxuICAgICAgJ0FMQVJNIENMRUFSRUQ6IEZhdWx0eSB0cmFpbmluZyB0YXBlIGlzb2xhdGVkIGZyb20gbGl2ZSBjb21tYW5kIGJ1cy4gRGV0ZXJyZW5jZSBkaXNjaXBsaW5lIGhlbGQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbW9vbnJpc2VfcmFkYXInLFxuICAgIHN0YXRpb246ICdUSFVMRSBQT0xBUiBSQURBUiBBUlJBWScsXG4gICAgaG90c3BvdDogJ2JlcmxpbicsXG4gICAgY2x1ZTogJ1RFTEVNRVRSWSBTSUdOQVRVUkU6IE1hc3NpdmUgbWV0YWxsaWMgcmV0dXJuIHJpc2luZyBvdmVyIE5vcndheSBhdCAyLDUwMCBtaWxlcyByYW5nZS4gQW5ndWxhciB2ZWxvY2l0eSBtYXRjaGVzIGx1bmFyIHJpc2UgYWJvdmUgdGhlIGhvcml6b24sIG5vdCBhbiBJQ0JNIGFyYy4nLFxuICAgIGR1cmF0aW9uU2VjOiA5LjAsXG4gICAgdmVyaWZpZWRSZXBvcnQ6XG4gICAgICAnQUxBUk0gQ0xFQVJFRDogQ29uZmlybWVkIG1vb25yaXNlIHJhZGFyIGVjaG8uIENvbW1hbmQgY29tcG9zdXJlIHByZXZlbnRlZCBmYWxzZSBlc2NhbGF0aW9uLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZVN0cmF0ZWdpY1JhbmsoXG4gIHZpY3Rvcnk6IGJvb2xlYW4sXG4gIGRlZmNvbjogRGVmY29uTGV2ZWwsXG4gIHNjaWVuY2U6IG51bWJlcixcbiAgdHJ1c3Q6IG51bWJlclxuKTogc3RyaW5nIHtcbiAgaWYgKCF2aWN0b3J5IHx8IGRlZmNvbiA8PSAxKSByZXR1cm4gJ05VQ0xFQVIgQlJJTksgXHUyMDE0IERFRkNPTiAxJztcbiAgaWYgKGRlZmNvbiA+PSA1ICYmIHNjaWVuY2UgPj0gNzAgJiYgdHJ1c3QgPj0gNzUpIHJldHVybiAnQVJDSElURUNUIE9GIERFVEVOVEUnO1xuICBpZiAoZGVmY29uID49IDQgJiYgc2NpZW5jZSA+PSA1NSAmJiB0cnVzdCA+PSA2MCkgcmV0dXJuICdNQVNURVIgT0YgQlJJTktNQU5TSElQJztcbiAgaWYgKGRlZmNvbiA+PSAzKSByZXR1cm4gJ1NUUkFURUdJQyBTVEFCSUxJWkVSJztcbiAgcmV0dXJuICdTVVJWSVZPUiBPTiBUSEUgRURHRSc7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IEhPVFNQT1RTIH0gZnJvbSAnLi4vZGF0YS9jcmlzZXMnO1xuaW1wb3J0IHsgRGVmY29uTGV2ZWwsIEhvdHNwb3RJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBUZWxlbWV0cnlWaXN1YWxTdGF0ZSB7XG4gIGFjdGl2ZUhvdHNwb3Q6IEhvdHNwb3RJZDtcbiAgc2Vjb25kYXJ5SG90c3BvdD86IEhvdHNwb3RJZDtcbiAgZGVmY29uOiBEZWZjb25MZXZlbDtcbiAgc2NpZW5jZTogbnVtYmVyO1xuICBhbGFybUFjdGl2ZTogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIEhvdHNwb3ROb2RlIHtcbiAgaWQ6IEhvdHNwb3RJZDtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBjb3JlRG90OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBwdWxzZVJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgaGl0Wm9uZTogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmU7XG59XG5cbmV4cG9ydCBjbGFzcyBUZWxlbWV0cnlNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgYnVzITogRXZlbnRFbWl0dGVyO1xuICBwcml2YXRlIG1hcEltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIG9yYml0R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYXJjR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcmV0aWNsZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNhdGVsbGl0ZVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBjYXBzdWxlU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGhvdHNwb3RzID0gbmV3IE1hcDxIb3RzcG90SWQsIEhvdHNwb3ROb2RlPigpO1xuXG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogMCwgd2lkdGg6IDEyODAsIGhlaWdodDogNjQwIH07XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgcHVsc2VQaGFzZSA9IDA7XG4gIHByaXZhdGUgdmlzdWFsU3RhdGU6IFRlbGVtZXRyeVZpc3VhbFN0YXRlID0ge1xuICAgIGFjdGl2ZUhvdHNwb3Q6ICdiZXJsaW4nLFxuICAgIHNlY29uZGFyeUhvdHNwb3Q6ICdtb3Njb3cnLFxuICAgIGRlZmNvbjogNCxcbiAgICBzY2llbmNlOiAxMCxcbiAgICBhbGFybUFjdGl2ZTogZmFsc2UsXG4gIH07XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuICBwcml2YXRlIHN5bmNIYW5kbGVyPzogKG5leHQ6IFRlbGVtZXRyeVZpc3VhbFN0YXRlKSA9PiB2b2lkO1xuICBwcml2YXRlIHBpbmdIYW5kbGVyPzogKGhvdHNwb3RJZDogSG90c3BvdElkLCBjb2xvcjogbnVtYmVyKSA9PiB2b2lkO1xuICBwcml2YXRlIGFjdGl2ZVBpbmdzOiBBcnJheTx7IGlkOiBIb3RzcG90SWQ7IGFnZTogbnVtYmVyOyBjb2xvcjogbnVtYmVyIH0+ID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdUZWxlbWV0cnlNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdChkYXRhPzogeyBidXM/OiBFdmVudEVtaXR0ZXI7IGluaXRpYWxTdGF0ZT86IFRlbGVtZXRyeVZpc3VhbFN0YXRlIH0pOiB2b2lkIHtcbiAgICBpZiAoZGF0YT8uYnVzKSB7XG4gICAgICB0aGlzLmJ1cyA9IGRhdGEuYnVzO1xuICAgIH1cbiAgICBpZiAoZGF0YT8uaW5pdGlhbFN0YXRlKSB7XG4gICAgICB0aGlzLnZpc3VhbFN0YXRlID0geyAuLi5kYXRhLmluaXRpYWxTdGF0ZSB9O1xuICAgIH1cbiAgICB0aGlzLmVsYXBzZWQgPSAwO1xuICAgIHRoaXMucHVsc2VQaGFzZSA9IDA7XG4gICAgdGhpcy5hY3RpdmVQaW5ncyA9IFtdO1xuICAgIHRoaXMuaG90c3BvdHMuY2xlYXIoKTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd29ybGRfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy93b3JsZF90ZWxlbWV0cnlfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2F0ZWxsaXRlX2JsaXAnLCAnYXNzZXRzL3Nwcml0ZXMvc2F0ZWxsaXRlX2JsaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdvcmJpdGFsX2NhcHN1bGUnLCAnYXNzZXRzL3Nwcml0ZXMvb3JiaXRhbF9jYXBzdWxlLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyMwYjExMTcnKTtcblxuICAgIC8vIEJhY2tncm91bmQgd29ybGQgdGVsZW1ldHJ5IG1hcFxuICAgIHRoaXMubWFwSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnd29ybGRfbWFwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgxKTtcblxuICAgIC8vIER5bmFtaWMgdmVjdG9yIGxheWVyc1xuICAgIHRoaXMub3JiaXRHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG4gICAgdGhpcy5hcmNHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5yZXRpY2xlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDYpO1xuXG4gICAgLy8gTW92aW5nIG9yYml0YWwgc3BhY2VjcmFmdCBzcHJpdGVzXG4gICAgdGhpcy5zYXRlbGxpdGVTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdzYXRlbGxpdGVfYmxpcCcpXG4gICAgICAuc2V0RGVwdGgoNSlcbiAgICAgIC5zZXRTY2FsZSgwLjE0KTtcblxuICAgIHRoaXMuY2Fwc3VsZVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ29yYml0YWxfY2Fwc3VsZScpXG4gICAgICAuc2V0RGVwdGgoNSlcbiAgICAgIC5zZXRTY2FsZSgwLjE1KTtcblxuICAgIC8vIEJ1aWxkIGludGVyYWN0aXZlIGhvdHNwb3Qgbm9kZXNcbiAgICAoT2JqZWN0LmtleXMoSE9UU1BPVFMpIGFzIEhvdHNwb3RJZFtdKS5mb3JFYWNoKChpZCkgPT4ge1xuICAgICAgY29uc3QgZGVmID0gSE9UU1BPVFNbaWRdO1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDcpO1xuXG4gICAgICBjb25zdCBwdWxzZVJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMTQsIDB4MzhiZGY4LCAwLjE0KS5zZXRTdHJva2VTdHlsZSgxLjUsIDB4MzhiZGY4LCAwLjc1KTtcbiAgICAgIGNvbnN0IGNvcmVEb3QgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgNSwgMHgzOGJkZjgsIDEpLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhmZmZmZmYsIDAuOSk7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDEwLCAtMTQsIGRlZi5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiU3BhY2VNb25vXCIsIG1vbm9zcGFjZScsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBjb2xvcjogJyNjYmQ1ZTEnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTEsIDE3LCAyMywgMC43OCknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAwLCA0NCwgNDQpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmFjdGl2ZVBpbmdzLnB1c2goeyBpZCwgYWdlOiAwLCBjb2xvcjogMHgzOGJkZjggfSk7XG4gICAgICAgIHRoaXMuYnVzPy5lbWl0KCdob3RzcG90LXNlbGVjdGVkJywgaWQpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW3B1bHNlUmluZywgY29yZURvdCwgbGFiZWwsIGhpdFpvbmVdKTtcbiAgICAgIHRoaXMuaG90c3BvdHMuc2V0KGlkLCB7IGlkLCBjb250YWluZXIsIGNvcmVEb3QsIHB1bHNlUmluZywgbGFiZWwsIGhpdFpvbmUgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBMYXlvdXQgb25jZSBpbW1lZGlhdGVseSBhbmQgc3Vic2NyaWJlIHRvIFBoYXNlciByZXNpemVcbiAgICB0aGlzLmxheW91dEJvYXJkKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0Qm9hcmQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgLy8gU3Vic2NyaWJlIHRvIGdhbWUgYnVzIHVwZGF0ZXNcbiAgICB0aGlzLnN5bmNIYW5kbGVyID0gKG5leHQ6IFRlbGVtZXRyeVZpc3VhbFN0YXRlKSA9PiB7XG4gICAgICB0aGlzLnZpc3VhbFN0YXRlID0geyAuLi5uZXh0IH07XG4gICAgICB0aGlzLnVwZGF0ZUhvdHNwb3RTdHlsZXMoKTtcbiAgICB9O1xuICAgIHRoaXMucGluZ0hhbmRsZXIgPSAoaG90c3BvdElkOiBIb3RzcG90SWQsIGNvbG9yOiBudW1iZXIpID0+IHtcbiAgICAgIHRoaXMuYWN0aXZlUGluZ3MucHVzaCh7IGlkOiBob3RzcG90SWQsIGFnZTogMCwgY29sb3IgfSk7XG4gICAgfTtcbiAgICB0aGlzLmJ1cz8ub24oJ3RlbGVtZXRyeS1zeW5jJywgdGhpcy5zeW5jSGFuZGxlcik7XG4gICAgdGhpcy5idXM/Lm9uKCd0ZWxlbWV0cnktcGluZycsIHRoaXMucGluZ0hhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc3luY0hhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5idXM/Lm9mZigndGVsZW1ldHJ5LXN5bmMnLCB0aGlzLnN5bmNIYW5kbGVyKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnBpbmdIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuYnVzPy5vZmYoJ3RlbGVtZXRyeS1waW5nJywgdGhpcy5waW5nSGFuZGxlcik7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnVwZGF0ZUhvdHNwb3RTdHlsZXMoKTtcbiAgICB0aGlzLmJ1cz8uZW1pdCgnc2NlbmUtcmVhZHknKTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlU2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3RlcFZpc3VhbHMoc2Vjb25kcyk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLnN0ZXBWaXN1YWxzKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcFZpc3VhbHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdDtcbiAgICB0aGlzLnB1bHNlUGhhc2UgPSAodGhpcy5wdWxzZVBoYXNlICsgZHQgKiAxLjYpICUgKE1hdGguUEkgKiAyKTtcblxuICAgIC8vIFVwZGF0ZSBwaW5nc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmFjdGl2ZVBpbmdzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICB0aGlzLmFjdGl2ZVBpbmdzW2ldLmFnZSArPSBkdDtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZVBpbmdzW2ldLmFnZSA+IDEuNCkge1xuICAgICAgICB0aGlzLmFjdGl2ZVBpbmdzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmRyYXdPcmJpdHNBbmRTcGFjZWNyYWZ0KCk7XG4gICAgdGhpcy5kcmF3VGFjdGljYWxBcmNzQW5kUmV0aWNsZSgpO1xuICAgIHRoaXMuYW5pbWF0ZUhvdHNwb3RzKCk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dEJvYXJkKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLm1hcEltYWdlKSByZXR1cm47XG4gICAgY29uc3Qgc2FmZVcgPSBNYXRoLm1heCh3aWR0aCwgMzIwKTtcbiAgICBjb25zdCBzYWZlSCA9IE1hdGgubWF4KGhlaWdodCwgMjQwKTtcblxuICAgIC8vIEZyYW1lIHRoZSAyOjEgd29ybGQgbWFwIHNvIGl0IGZpbGxzIHRoZSB1cHBlci9mdWxsIHZpZXdwb3J0IGNsZWFubHkgd2hpbGUga2VlcGluZyBob3RzcG90cyB2aXNpYmxlXG4gICAgY29uc3QgbWFwQXNwZWN0ID0gMjA0OCAvIDEwMjQ7XG4gICAgY29uc3Qgdmlld0FzcGVjdCA9IHNhZmVXIC8gc2FmZUg7XG5cbiAgICBsZXQgZHJhd1c6IG51bWJlcjtcbiAgICBsZXQgZHJhd0g6IG51bWJlcjtcbiAgICBpZiAodmlld0FzcGVjdCA+IG1hcEFzcGVjdCkge1xuICAgICAgZHJhd1cgPSBzYWZlVztcbiAgICAgIGRyYXdIID0gc2FmZVcgLyBtYXBBc3BlY3Q7XG4gICAgfSBlbHNlIHtcbiAgICAgIGRyYXdIID0gc2FmZUg7XG4gICAgICBkcmF3VyA9IHNhZmVIICogbWFwQXNwZWN0O1xuICAgIH1cblxuICAgIC8vIFNsaWdodCB1cHdhcmQgb2Zmc2V0IG9uIGRlc2t0b3Agc28gdGhlIGxvd2VyIGNyaXNpcyBkb2NrIGRvZXMgbm90IGhpZGUga2V5IG5vcnRoZXJuLWhlbWlzcGhlcmUgaG90c3BvdHNcbiAgICBjb25zdCBjZW50ZXJZID0gc2FmZUggKiAwLjQ4O1xuICAgIGNvbnN0IGNlbnRlclggPSBzYWZlVyAqIDAuNTtcblxuICAgIHRoaXMubWFwSW1hZ2Uuc2V0UG9zaXRpb24oY2VudGVyWCwgY2VudGVyWSk7XG4gICAgdGhpcy5tYXBJbWFnZS5zZXREaXNwbGF5U2l6ZShkcmF3VywgZHJhd0gpO1xuXG4gICAgdGhpcy5tYXBSZWN0ID0ge1xuICAgICAgeDogY2VudGVyWCAtIGRyYXdXICogMC41LFxuICAgICAgeTogY2VudGVyWSAtIGRyYXdIICogMC41LFxuICAgICAgd2lkdGg6IGRyYXdXLFxuICAgICAgaGVpZ2h0OiBkcmF3SCxcbiAgICB9O1xuXG4gICAgY29uc3QgY29tcGFjdCA9IHNhZmVXIDwgOTAwIHx8IHNhZmVIIDwgNDgwO1xuICAgIGNvbnN0IHNwcml0ZVNjYWxlID0gY29tcGFjdCA/IDAuMSA6IDAuMTQ7XG4gICAgdGhpcy5zYXRlbGxpdGVTcHJpdGU/LnNldFNjYWxlKHNwcml0ZVNjYWxlKTtcbiAgICB0aGlzLmNhcHN1bGVTcHJpdGU/LnNldFNjYWxlKHNwcml0ZVNjYWxlICogMS4wOCk7XG5cbiAgICB0aGlzLmhvdHNwb3RzLmZvckVhY2goKG5vZGUsIGlkKSA9PiB7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLnV2VG9TY3JlZW4oSE9UU1BPVFNbaWRdLnUsIEhPVFNQT1RTW2lkXS52KTtcbiAgICAgIG5vZGUuY29udGFpbmVyLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSk7XG4gICAgICBub2RlLmxhYmVsLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTBweCcgOiAnMTFweCcpO1xuICAgICAgLy8gUGxhY2Ugd2VzdGVybiBoZW1pc3BoZXJlIGxhYmVscyBuZWF0bHkgdG8gdGhlIGxlZnQgaWYgY2xvc2UgdG8gYW5vdGhlciBtYXJrZXJcbiAgICAgIGlmIChpZCA9PT0gJ2N1YmEnKSB7XG4gICAgICAgIG5vZGUubGFiZWwuc2V0T3JpZ2luKDAsIDApLnNldFBvc2l0aW9uKDEwLCA2KTtcbiAgICAgIH0gZWxzZSBpZiAoaWQgPT09ICdnZW5ldmEnKSB7XG4gICAgICAgIG5vZGUubGFiZWwuc2V0T3JpZ2luKDEsIDApLnNldFBvc2l0aW9uKC0xMCwgOCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBub2RlLmxhYmVsLnNldE9yaWdpbigwLCAwLjUpLnNldFBvc2l0aW9uKDEwLCAtMTIpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1dlRvU2NyZWVuKHU6IG51bWJlciwgdjogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5tYXBSZWN0LnggKyB1ICogdGhpcy5tYXBSZWN0LndpZHRoLFxuICAgICAgeTogdGhpcy5tYXBSZWN0LnkgKyB2ICogdGhpcy5tYXBSZWN0LmhlaWdodCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVIb3RzcG90U3R5bGVzKCk6IHZvaWQge1xuICAgIHRoaXMuaG90c3BvdHMuZm9yRWFjaCgobm9kZSwgaWQpID0+IHtcbiAgICAgIGNvbnN0IGlzUHJpbWFyeSA9IGlkID09PSB0aGlzLnZpc3VhbFN0YXRlLmFjdGl2ZUhvdHNwb3Q7XG4gICAgICBjb25zdCBpc1NlY29uZGFyeSA9IGlkID09PSB0aGlzLnZpc3VhbFN0YXRlLnNlY29uZGFyeUhvdHNwb3Q7XG4gICAgICBjb25zdCBhY2NlbnQgPSB0aGlzLnZpc3VhbFN0YXRlLmFsYXJtQWN0aXZlXG4gICAgICAgID8gMHhlZjQ0NDRcbiAgICAgICAgOiBpc1ByaW1hcnlcbiAgICAgICAgICA/IDB4ZjU5ZTBiXG4gICAgICAgICAgOiBpc1NlY29uZGFyeVxuICAgICAgICAgICAgPyAweDEwYjk4MVxuICAgICAgICAgICAgOiAweDM4YmRmODtcblxuICAgICAgbm9kZS5jb3JlRG90LnNldEZpbGxTdHlsZShhY2NlbnQsIDEpO1xuICAgICAgbm9kZS5wdWxzZVJpbmcuc2V0RmlsbFN0eWxlKGFjY2VudCwgaXNQcmltYXJ5ID8gMC4yMiA6IDAuMSk7XG4gICAgICBub2RlLnB1bHNlUmluZy5zZXRTdHJva2VTdHlsZShpc1ByaW1hcnkgPyAyIDogMS4yLCBhY2NlbnQsIGlzUHJpbWFyeSA/IDAuOSA6IDAuNTUpO1xuICAgICAgbm9kZS5sYWJlbC5zZXRDb2xvcihpc1ByaW1hcnkgPyAnI2ZlZjA4YScgOiBpc1NlY29uZGFyeSA/ICcjYTdmM2QwJyA6ICcjOTRhM2I4Jyk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVIb3RzcG90cygpOiB2b2lkIHtcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMucHVsc2VQaGFzZSk7XG4gICAgdGhpcy5ob3RzcG90cy5mb3JFYWNoKChub2RlLCBpZCkgPT4ge1xuICAgICAgY29uc3QgaXNQcmltYXJ5ID0gaWQgPT09IHRoaXMudmlzdWFsU3RhdGUuYWN0aXZlSG90c3BvdDtcbiAgICAgIGNvbnN0IHNjYWxlID0gaXNQcmltYXJ5ID8gMS4wNSArIHB1bHNlICogMC40NSA6IDAuODUgKyBwdWxzZSAqIDAuMTg7XG4gICAgICBub2RlLnB1bHNlUmluZy5zZXRTY2FsZShzY2FsZSk7XG4gICAgICBub2RlLnB1bHNlUmluZy5zZXRBbHBoYShpc1ByaW1hcnkgPyAwLjkgLSBwdWxzZSAqIDAuNDUgOiAwLjUgLSBwdWxzZSAqIDAuMik7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdPcmJpdHNBbmRTcGFjZWNyYWZ0KCk6IHZvaWQge1xuICAgIHRoaXMub3JiaXRHcmFwaGljcy5jbGVhcigpO1xuXG4gICAgLy8gUHJpbWFyeSBTcHV0bmlrIC8gQW1iZXIgb3JiaXRhbCBncm91bmQgdHJhY2tcbiAgICBjb25zdCB0MSA9ICh0aGlzLmVsYXBzZWQgKiAwLjA0NSkgJSAxO1xuICAgIGNvbnN0IHNhdFBvcyA9IHRoaXMuZHJhd1NpbnVzb2lkYWxPcmJpdCgwLjM3LCAwLjE3LCAwLjE4LCAweGY1OWUwYiwgMC40MiwgdDEpO1xuICAgIHRoaXMuc2F0ZWxsaXRlU3ByaXRlLnNldFBvc2l0aW9uKHNhdFBvcy54LCBzYXRQb3MueSk7XG4gICAgdGhpcy5zYXRlbGxpdGVTcHJpdGUuc2V0Um90YXRpb24odGhpcy5lbGFwc2VkICogMC41KTtcblxuICAgIC8vIFNlY29uZGFyeSBBcG9sbG8gLyBDeWFuIG9yYml0YWwgZ3JvdW5kIHRyYWNrIChicmlnaHRlciBhcyBzY2llbmNlIHJpc2VzKVxuICAgIGNvbnN0IHQyID0gKHRoaXMuZWxhcHNlZCAqIDAuMDM2ICsgMC41MikgJSAxO1xuICAgIGNvbnN0IGN5YW5BbHBoYSA9IDAuMjggKyAodGhpcy52aXN1YWxTdGF0ZS5zY2llbmNlIC8gMTAwKSAqIDAuNDI7XG4gICAgY29uc3QgY2FwUG9zID0gdGhpcy5kcmF3U2ludXNvaWRhbE9yYml0KDAuNDEsIDAuMTQsIDAuNjUsIDB4MzhiZGY4LCBjeWFuQWxwaGEsIHQyKTtcbiAgICB0aGlzLmNhcHN1bGVTcHJpdGUuc2V0UG9zaXRpb24oY2FwUG9zLngsIGNhcFBvcy55KTtcbiAgICB0aGlzLmNhcHN1bGVTcHJpdGUuc2V0Um90YXRpb24oY2FwUG9zLmFuZ2xlICsgTWF0aC5QSSAvIDIpO1xuICAgIHRoaXMuY2Fwc3VsZVNwcml0ZS5zZXRBbHBoYSgwLjY1ICsgKHRoaXMudmlzdWFsU3RhdGUuc2NpZW5jZSAvIDEwMCkgKiAwLjM1KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NpbnVzb2lkYWxPcmJpdChcbiAgICBjZW50ZXJWOiBudW1iZXIsXG4gICAgYW1wVjogbnVtYmVyLFxuICAgIHBoYXNlT2Zmc2V0OiBudW1iZXIsXG4gICAgY29sb3I6IG51bWJlcixcbiAgICBhbHBoYTogbnVtYmVyLFxuICAgIGNyYWZ0VDogbnVtYmVyXG4gICk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IGFuZ2xlOiBudW1iZXIgfSB7XG4gICAgY29uc3Qgc3RlcHMgPSA2NDtcbiAgICB0aGlzLm9yYml0R3JhcGhpY3MubGluZVN0eWxlKDEuNCwgY29sb3IsIGFscGhhKTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkgKz0gMikge1xuICAgICAgY29uc3QgdTAgPSBpIC8gc3RlcHM7XG4gICAgICBjb25zdCB1MSA9IChpICsgMSkgLyBzdGVwcztcbiAgICAgIGNvbnN0IHYwID0gY2VudGVyViArIE1hdGguc2luKCh1MCArIHBoYXNlT2Zmc2V0KSAqIE1hdGguUEkgKiAyKSAqIGFtcFY7XG4gICAgICBjb25zdCB2MSA9IGNlbnRlclYgKyBNYXRoLnNpbigodTEgKyBwaGFzZU9mZnNldCkgKiBNYXRoLlBJICogMikgKiBhbXBWO1xuICAgICAgY29uc3QgcDAgPSB0aGlzLnV2VG9TY3JlZW4odTAsIHYwKTtcbiAgICAgIGNvbnN0IHAxID0gdGhpcy51dlRvU2NyZWVuKHUxLCB2MSk7XG4gICAgICB0aGlzLm9yYml0R3JhcGhpY3MubGluZUJldHdlZW4ocDAueCwgcDAueSwgcDEueCwgcDEueSk7XG4gICAgfVxuXG4gICAgY29uc3Qgdk5vdyA9IGNlbnRlclYgKyBNYXRoLnNpbigoY3JhZnRUICsgcGhhc2VPZmZzZXQpICogTWF0aC5QSSAqIDIpICogYW1wVjtcbiAgICBjb25zdCB2TmV4dCA9IGNlbnRlclYgKyBNYXRoLnNpbigoY3JhZnRUICsgMC4wMSArIHBoYXNlT2Zmc2V0KSAqIE1hdGguUEkgKiAyKSAqIGFtcFY7XG4gICAgY29uc3QgcE5vdyA9IHRoaXMudXZUb1NjcmVlbihjcmFmdFQsIHZOb3cpO1xuICAgIGNvbnN0IHBOZXh0ID0gdGhpcy51dlRvU2NyZWVuKGNyYWZ0VCArIDAuMDEsIHZOZXh0KTtcbiAgICByZXR1cm4ge1xuICAgICAgeDogcE5vdy54LFxuICAgICAgeTogcE5vdy55LFxuICAgICAgYW5nbGU6IE1hdGguYXRhbjIocE5leHQueSAtIHBOb3cueSwgcE5leHQueCAtIHBOb3cueCksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1RhY3RpY2FsQXJjc0FuZFJldGljbGUoKTogdm9pZCB7XG4gICAgdGhpcy5hcmNHcmFwaGljcy5jbGVhcigpO1xuICAgIHRoaXMucmV0aWNsZUdyYXBoaWNzLmNsZWFyKCk7XG5cbiAgICBjb25zdCBwcmltYXJ5RGVmID0gSE9UU1BPVFNbdGhpcy52aXN1YWxTdGF0ZS5hY3RpdmVIb3RzcG90XTtcbiAgICBjb25zdCBwMSA9IHRoaXMudXZUb1NjcmVlbihwcmltYXJ5RGVmLnUsIHByaW1hcnlEZWYudik7XG5cbiAgICAvLyBEcmF3IGN1cnZlZCB0ZWxlbWV0cnkgbGluayB0byBzZWNvbmRhcnkgaG90c3BvdCBpZiBwcmVzZW50XG4gICAgaWYgKHRoaXMudmlzdWFsU3RhdGUuc2Vjb25kYXJ5SG90c3BvdCkge1xuICAgICAgY29uc3Qgc2VjRGVmID0gSE9UU1BPVFNbdGhpcy52aXN1YWxTdGF0ZS5zZWNvbmRhcnlIb3RzcG90XTtcbiAgICAgIGNvbnN0IHAyID0gdGhpcy51dlRvU2NyZWVuKHNlY0RlZi51LCBzZWNEZWYudik7XG4gICAgICBjb25zdCBtaWRYID0gKHAxLnggKyBwMi54KSAqIDAuNTtcbiAgICAgIGNvbnN0IG1pZFkgPSBNYXRoLm1pbihwMS55LCBwMi55KSAtIE1hdGgubWF4KDM2LCBNYXRoLmFicyhwMi54IC0gcDEueCkgKiAwLjE4KTtcblxuICAgICAgY29uc3QgYXJjQ29sb3IgPSB0aGlzLnZpc3VhbFN0YXRlLmFsYXJtQWN0aXZlXG4gICAgICAgID8gMHhlZjQ0NDRcbiAgICAgICAgOiB0aGlzLnZpc3VhbFN0YXRlLmRlZmNvbiA8PSAyXG4gICAgICAgICAgPyAweGY5NzMxNlxuICAgICAgICAgIDogMHgxMGI5ODE7XG5cbiAgICAgIGNvbnN0IGN1cnZlID0gbmV3IFBoYXNlci5DdXJ2ZXMuUXVhZHJhdGljQmV6aWVyKFxuICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwMS54LCBwMS55KSxcbiAgICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIobWlkWCwgbWlkWSksXG4gICAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHAyLngsIHAyLnkpXG4gICAgICApO1xuXG4gICAgICB0aGlzLmFyY0dyYXBoaWNzLmxpbmVTdHlsZSgyLCBhcmNDb2xvciwgMC41NSk7XG4gICAgICBjdXJ2ZS5kcmF3KHRoaXMuYXJjR3JhcGhpY3MsIDI4KTtcblxuICAgICAgLy8gQW5pbWF0ZWQgc2lnbmFsIHB1bHNlIHRyYXZlbGluZyBhbG9uZyB0aGUgbGluayBhcmNcbiAgICAgIGNvbnN0IHNpZ1QgPSAodGhpcy5lbGFwc2VkICogMC40NSkgJSAxO1xuICAgICAgY29uc3Qgc2lnUHQgPSBjdXJ2ZS5nZXRQb2ludChzaWdUKTtcbiAgICAgIHRoaXMuYXJjR3JhcGhpY3MuZmlsbFN0eWxlKGFyY0NvbG9yLCAwLjk1KTtcbiAgICAgIHRoaXMuYXJjR3JhcGhpY3MuZmlsbENpcmNsZShzaWdQdC54LCBzaWdQdC55LCAzLjUpO1xuICAgIH1cblxuICAgIC8vIEFjdGl2ZSB0YXJnZXRpbmcgcmV0aWNsZSBhcm91bmQgdGhlIHByaW1hcnkgY3Jpc2lzIGhvdHNwb3RcbiAgICBjb25zdCByZXRpY2xlQ29sb3IgPSB0aGlzLnZpc3VhbFN0YXRlLmFsYXJtQWN0aXZlXG4gICAgICA/IDB4ZWY0NDQ0XG4gICAgICA6IHRoaXMudmlzdWFsU3RhdGUuZGVmY29uIDw9IDJcbiAgICAgICAgPyAweGY5NzMxNlxuICAgICAgICA6IDB4ZjU5ZTBiO1xuICAgIGNvbnN0IHJhZGl1cyA9IDI0ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMy4yKSAqIDM7XG4gICAgY29uc3Qgcm90ID0gdGhpcy5lbGFwc2VkICogMC42NTtcblxuICAgIHRoaXMucmV0aWNsZUdyYXBoaWNzLmxpbmVTdHlsZSgxLjgsIHJldGljbGVDb2xvciwgMC44NSk7XG4gICAgZm9yIChsZXQgayA9IDA7IGsgPCA0OyBrKyspIHtcbiAgICAgIGNvbnN0IGEwID0gcm90ICsgKGsgKiBNYXRoLlBJKSAvIDIgLSAwLjI4O1xuICAgICAgY29uc3QgYTEgPSByb3QgKyAoayAqIE1hdGguUEkpIC8gMiArIDAuMjg7XG4gICAgICB0aGlzLnJldGljbGVHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMucmV0aWNsZUdyYXBoaWNzLmFyYyhwMS54LCBwMS55LCByYWRpdXMsIGEwLCBhMSk7XG4gICAgICB0aGlzLnJldGljbGVHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIHJhZGFyIHN3ZWVwIGJlYW0gYXJvdW5kIHByaW1hcnkgaG90c3BvdFxuICAgIGNvbnN0IHN3ZWVwQW5nbGUgPSB0aGlzLmVsYXBzZWQgKiAxLjQ7XG4gICAgY29uc3Qgc3dlZXBMZW4gPSA1ODtcbiAgICB0aGlzLnJldGljbGVHcmFwaGljcy5saW5lU3R5bGUoMS40LCByZXRpY2xlQ29sb3IsIDAuNDIpO1xuICAgIHRoaXMucmV0aWNsZUdyYXBoaWNzLmxpbmVCZXR3ZWVuKFxuICAgICAgcDEueCxcbiAgICAgIHAxLnksXG4gICAgICBwMS54ICsgTWF0aC5jb3Moc3dlZXBBbmdsZSkgKiBzd2VlcExlbixcbiAgICAgIHAxLnkgKyBNYXRoLnNpbihzd2VlcEFuZ2xlKSAqIHN3ZWVwTGVuXG4gICAgKTtcblxuICAgIC8vIEV4cGFuZGluZyB0ZWxlbWV0cnkgcGluZyByaW5nc1xuICAgIGZvciAoY29uc3QgcGluZyBvZiB0aGlzLmFjdGl2ZVBpbmdzKSB7XG4gICAgICBjb25zdCBkZWYgPSBIT1RTUE9UU1twaW5nLmlkXTtcbiAgICAgIGNvbnN0IHBvcyA9IHRoaXMudXZUb1NjcmVlbihkZWYudSwgZGVmLnYpO1xuICAgICAgY29uc3QgdCA9IHBpbmcuYWdlIC8gMS40O1xuICAgICAgY29uc3QgciA9IDEwICsgdCAqIDY0O1xuICAgICAgdGhpcy5yZXRpY2xlR3JhcGhpY3MubGluZVN0eWxlKDIsIHBpbmcuY29sb3IsIE1hdGgubWF4KDAsIDEgLSB0KSk7XG4gICAgICB0aGlzLnJldGljbGVHcmFwaGljcy5zdHJva2VDaXJjbGUocG9zLngsIHBvcy55LCByKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgQ1JJU0lTX1NDRU5BUklPUywgREVGQ09OX0xBQkVMUywgSE9UU1BPVFMgfSBmcm9tICcuLi9kYXRhL2NyaXNlcyc7XG5pbXBvcnQgeyBHYW1lU3RhdGUsIEhvdHNwb3RJZCwgTGlmZXRpbWVTYXZlLCBPcHRpb25DYXRlZ29yeSB9IGZyb20gJy4uL3R5cGVzJztcblxuZnVuY3Rpb24gY2F0ZWdvcnlUYWdDbGFzcyhjYXQ6IE9wdGlvbkNhdGVnb3J5KTogc3RyaW5nIHtcbiAgc3dpdGNoIChjYXQpIHtcbiAgICBjYXNlICdFU0NBTEFUSU9OJzpcbiAgICAgIHJldHVybiAndGFnLWVzY2FsYXRlJztcbiAgICBjYXNlICdESVBMT01BQ1knOlxuICAgICAgcmV0dXJuICd0YWctZGlwbG9tYWN5JztcbiAgICBjYXNlICdTQ0lFTkNFJzpcbiAgICAgIHJldHVybiAndGFnLXNjaWVuY2UnO1xuICAgIGNhc2UgJ0xPR0lTVElDUyc6XG4gICAgICByZXR1cm4gJ3RhZy1sb2dpc3RpY3MnO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gJyc7XG4gIH1cbn1cblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHJlYWRvbmx5IGJ1czogRXZlbnRFbWl0dGVyO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgdG9wSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1odWQnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkRXJhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1lcmEnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkRGVmY29uUGlwcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGVmY29uLXBpcHMnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkRGVmY29uVGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kZWZjb24tdGFnJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFNjaWVuY2VWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjaWVuY2UtdmFsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFNjaWVuY2VCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjaWVuY2UtYmFyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFRydXN0VmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10cnVzdC12YWwnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkVHJ1c3RCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRydXN0LWJhcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2NvcmUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgbWFwSW50ZWxDaGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcC1pbnRlbC1jaGlwJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGNyaXNpc0RvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLWRvY2snKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgYWxhcm1TdHJvYmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWxhcm0tc3Ryb2JlJykhO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgdGl0bGVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1tb2RhbCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSB0aXRsZUJlc3RSZWNvcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtYmVzdC1yZWNvcmQnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBhbGFybU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsYXJtLW1vZGFsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGFsYXJtQ291bnRkb3duID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsYXJtLWNvdW50ZG93bicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBhbGFybVRpbWVyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGFybS10aW1lci1maWxsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGFsYXJtQ2x1ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGFybS1jbHVlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0bkFsYXJtSG9sZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWxhcm0taG9sZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0bkFsYXJtTGF1bmNoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hbGFybS1sYXVuY2gnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHJlYWRvbmx5IGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbmRDYXJkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1jYXJkJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGVuZEtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQta2lja2VyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbmRDb3B5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1jb3B5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGVuZERlZmNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVmY29uJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGVuZFNjaWVuY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXNjaWVuY2UnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZW5kU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXNjb3JlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGVuZE1pbGVzdG9uZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW1pbGVzdG9uZXMnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgaW50ZWxUaW1lb3V0SWQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RSZW5kZXJlZEtleSA9ICcnO1xuXG4gIGNvbnN0cnVjdG9yKGJ1czogRXZlbnRFbWl0dGVyKSB7XG4gICAgdGhpcy5idXMgPSBidXM7XG4gICAgdGhpcy5idG5TdGFydC5kaXNhYmxlZCA9IHRydWU7XG5cbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5idXMuZW1pdCgndWktc3RhcnQnKSk7XG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5idXMuZW1pdCgndWktcmVzdGFydCcpKTtcbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmJ1cy5lbWl0KCd1aS10b2dnbGUtbXV0ZScpKTtcbiAgICB0aGlzLmJ0bkFsYXJtSG9sZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYnVzLmVtaXQoJ3VpLWFsYXJtLWRlY2lzaW9uJywgdHJ1ZSkpO1xuICAgIHRoaXMuYnRuQWxhcm1MYXVuY2guYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmJ1cy5lbWl0KCd1aS1hbGFybS1kZWNpc2lvbicsIGZhbHNlKSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NlbmVSZWFkeSgpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgc2V0QmVzdFJlY29yZChyZWNvcmQ6IExpZmV0aW1lU2F2ZSk6IHZvaWQge1xuICAgIGlmIChyZWNvcmQuYmVzdFNjb3JlID4gMCAmJiByZWNvcmQuYmVzdFJhbmspIHtcbiAgICAgIHRoaXMudGl0bGVCZXN0UmVjb3JkLnRleHRDb250ZW50ID0gYEJFU1QgUkVDT1JEOiAke3JlY29yZC5iZXN0UmFua30gXHUyMDIyICR7cmVjb3JkLmJlc3RTY29yZX0gUFRTYDtcbiAgICAgIHRoaXMudGl0bGVCZXN0UmVjb3JkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVNdXRlQnV0dG9uKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnU0ZYIE9GRicgOiAnU0ZYIE9OJztcbiAgfVxuXG4gIHB1YmxpYyBzaG93SG90c3BvdEludGVsKGlkOiBIb3RzcG90SWQpOiB2b2lkIHtcbiAgICBjb25zdCBkZWYgPSBIT1RTUE9UU1tpZF07XG4gICAgdGhpcy5tYXBJbnRlbENoaXAuaW5uZXJIVE1MID0gYDxzdHJvbmc+JHtkZWYubmFtZX08L3N0cm9uZz4gKCR7ZGVmLmNvb3Jkc0xhYmVsfSk8YnIvPiR7ZGVmLnN1bW1hcnl9YDtcbiAgICB0aGlzLm1hcEludGVsQ2hpcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy5pbnRlbFRpbWVvdXRJZCAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmludGVsVGltZW91dElkKTtcbiAgICB9XG4gICAgdGhpcy5pbnRlbFRpbWVvdXRJZCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMubWFwSW50ZWxDaGlwLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0sIDQ1MDApO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcihzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgLy8gMS4gU3Ryb2JlIGVmZmVjdCBmb3IgREVGQ09OIDw9IDIgb3IgYWN0aXZlIGZhbHNlIHJhZGFyIGFsYXJtXG4gICAgdGhpcy5hbGFybVN0cm9iZS5jbGFzc0xpc3QucmVtb3ZlKCdkZWZjb24taGlnaCcsICdhbGFybS1jcml0aWNhbCcpO1xuICAgIGlmIChzdGF0ZS5hbGFybUFjdGl2ZSB8fCBzdGF0ZS5kZWZjb24gPT09IDEpIHtcbiAgICAgIHRoaXMuYWxhcm1TdHJvYmUuY2xhc3NMaXN0LmFkZCgnYWxhcm0tY3JpdGljYWwnKTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLmRlZmNvbiA9PT0gMikge1xuICAgICAgdGhpcy5hbGFybVN0cm9iZS5jbGFzc0xpc3QuYWRkKCdkZWZjb24taGlnaCcpO1xuICAgIH1cblxuICAgIC8vIDIuIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgY29uc3QgaXNUaXRsZSA9IHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBjb25zdCBpc0VuZCA9IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgIHRoaXMudGl0bGVNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy50b3BIdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5jcmlzaXNEb2NrLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcgfHwgc3RhdGUuYWxhcm1BY3RpdmUpO1xuICAgIHRoaXMuYWxhcm1Nb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhKGlzUGxheWluZyAmJiBzdGF0ZS5hbGFybUFjdGl2ZSkpO1xuICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzRW5kKTtcblxuICAgIGlmICghaXNQbGF5aW5nKSB7XG4gICAgICB0aGlzLm1hcEludGVsQ2hpcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyAzLiBUb3AgdGVsZW1ldHJ5IGJhclxuICAgIGlmIChpc1BsYXlpbmcpIHtcbiAgICAgIHRoaXMuaHVkRXJhLnRleHRDb250ZW50ID0gYCR7c3RhdGUueWVhcn0gXHUyMDIyICR7TWF0aC5taW4oc3RhdGUuY3Jpc2lzSW5kZXggKyAxLCBzdGF0ZS50b3RhbENyaXNlcyl9LyR7c3RhdGUudG90YWxDcmlzZXN9YDtcblxuICAgICAgY29uc3QgcGlwcyA9IHRoaXMuaHVkRGVmY29uUGlwcy5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignLmRlZmNvbi1waXAnKTtcbiAgICAgIHBpcHMuZm9yRWFjaCgocGlwKSA9PiB7XG4gICAgICAgIGNvbnN0IGx2bCA9IE51bWJlcihwaXAuZGF0YXNldC5sZXZlbCk7XG4gICAgICAgIHBpcC5jbGFzc05hbWUgPSAnZGVmY29uLXBpcCc7XG4gICAgICAgIGlmIChsdmwgPT09IHN0YXRlLmRlZmNvbikge1xuICAgICAgICAgIHBpcC5jbGFzc0xpc3QuYWRkKGBhY3RpdmUtJHtsdmx9YCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBkZWZJbmZvID0gREVGQ09OX0xBQkVMU1tzdGF0ZS5kZWZjb25dO1xuICAgICAgdGhpcy5odWREZWZjb25UYWcudGV4dENvbnRlbnQgPSBkZWZJbmZvLm5hbWU7XG4gICAgICB0aGlzLmh1ZERlZmNvblRhZy5zdHlsZS5jb2xvciA9IGRlZkluZm8uY29sb3I7XG5cbiAgICAgIHRoaXMuaHVkU2NpZW5jZVZhbC50ZXh0Q29udGVudCA9IGAke3N0YXRlLnNjaWVuY2V9JWA7XG4gICAgICB0aGlzLmh1ZFNjaWVuY2VCYXIuc3R5bGUud2lkdGggPSBgJHtzdGF0ZS5zY2llbmNlfSVgO1xuXG4gICAgICB0aGlzLmh1ZFRydXN0VmFsLnRleHRDb250ZW50ID0gYCR7c3RhdGUudHJ1c3R9JWA7XG4gICAgICB0aGlzLmh1ZFRydXN0QmFyLnN0eWxlLndpZHRoID0gYCR7c3RhdGUudHJ1c3R9JWA7XG5cbiAgICAgIHRoaXMuaHVkU2NvcmUudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5zY29yZX1gO1xuICAgIH1cblxuICAgIC8vIDQuIEZhbHNlIFJhZGFyIEFsYXJtIGxpdmUgY291bnRkb3duXG4gICAgaWYgKGlzUGxheWluZyAmJiBzdGF0ZS5hbGFybUFjdGl2ZSAmJiBzdGF0ZS5jdXJyZW50QWxhcm0pIHtcbiAgICAgIGNvbnN0IHJlbSA9IE1hdGgubWF4KDAsIHN0YXRlLmFsYXJtUmVtYWluaW5nU2VjKTtcbiAgICAgIGNvbnN0IHBjdCA9IHN0YXRlLmFsYXJtVG90YWxTZWMgPiAwID8gKHJlbSAvIHN0YXRlLmFsYXJtVG90YWxTZWMpICogMTAwIDogMDtcbiAgICAgIHRoaXMuYWxhcm1Db3VudGRvd24udGV4dENvbnRlbnQgPSBgJHtyZW0udG9GaXhlZCgxKX1zYDtcbiAgICAgIHRoaXMuYWxhcm1UaW1lckZpbGwuc3R5bGUud2lkdGggPSBgJHtwY3QudG9GaXhlZCgxKX0lYDtcbiAgICAgIHRoaXMuYWxhcm1DbHVlLmlubmVySFRNTCA9IGA8c3Ryb25nPiR7c3RhdGUuY3VycmVudEFsYXJtLnN0YXRpb259PC9zdHJvbmc+PGJyLz4ke3N0YXRlLmN1cnJlbnRBbGFybS5jbHVlfWA7XG4gICAgfVxuXG4gICAgLy8gNS4gQ3Jpc2lzIGRvY2sgY29udGVudCAocmUtcmVuZGVyIG9ubHkgd2hlbiBwaGFzZS9jcmlzaXMgY2hhbmdlcylcbiAgICBjb25zdCByZW5kZXJLZXkgPSBgJHtzdGF0ZS5zY3JlZW59OiR7c3RhdGUucGhhc2V9OiR7c3RhdGUuY3Jpc2lzSW5kZXh9OiR7c3RhdGUubGFzdE91dGNvbWU/LmhlYWRsaW5lID8/ICcnfWA7XG4gICAgaWYgKHJlbmRlcktleSAhPT0gdGhpcy5sYXN0UmVuZGVyZWRLZXkpIHtcbiAgICAgIHRoaXMubGFzdFJlbmRlcmVkS2V5ID0gcmVuZGVyS2V5O1xuICAgICAgaWYgKGlzUGxheWluZyAmJiAhc3RhdGUuYWxhcm1BY3RpdmUpIHtcbiAgICAgICAgaWYgKHN0YXRlLnBoYXNlID09PSAnYnJpZWZpbmcnKSB7XG4gICAgICAgICAgdGhpcy5yZW5kZXJCcmllZmluZyhzdGF0ZSk7XG4gICAgICAgIH0gZWxzZSBpZiAoc3RhdGUucGhhc2UgPT09ICdvdXRjb21lJyAmJiBzdGF0ZS5sYXN0T3V0Y29tZSkge1xuICAgICAgICAgIHRoaXMucmVuZGVyT3V0Y29tZShzdGF0ZSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoaXNFbmQpIHtcbiAgICAgICAgdGhpcy5yZW5kZXJFbmRTY3JlZW4oc3RhdGUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQnJpZWZpbmcoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGNyaXNpcyA9IENSSVNJU19TQ0VOQVJJT1Nbc3RhdGUuY3Jpc2lzSW5kZXhdO1xuICAgIGlmICghY3Jpc2lzKSByZXR1cm47XG4gICAgY29uc3QgaG90c3BvdE5hbWUgPSBIT1RTUE9UU1tjcmlzaXMuaG90c3BvdF0ubmFtZTtcblxuICAgIGNvbnN0IG9wdGlvbnNIdG1sID0gY3Jpc2lzLm9wdGlvbnNcbiAgICAgIC5tYXAoKG9wdCwgaWR4KSA9PiB7XG4gICAgICAgIGNvbnN0IGVzY2FsYXRlQ2xhc3MgPSBvcHQuY2F0ZWdvcnkgPT09ICdFU0NBTEFUSU9OJyA/ICdwb3N0dXJlLWVzY2FsYXRlJyA6ICcnO1xuICAgICAgICByZXR1cm4gYFxuICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwib3B0aW9uLWNhcmQgJHtlc2NhbGF0ZUNsYXNzfVwiIGRhdGEtb3B0aW9uLWluZGV4PVwiJHtpZHh9XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwib3B0LXRvcFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm9wdC10YWcgJHtjYXRlZ29yeVRhZ0NsYXNzKG9wdC5jYXRlZ29yeSl9XCI+JHtvcHQuY2F0ZWdvcnl9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm9wdC1rZXlcIj4ke2lkeCArIDF9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwib3B0LXRpdGxlXCI+JHtvcHQudGl0bGV9PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwib3B0LWRlc2NcIj4ke29wdC5kZXNjcmlwdGlvbn08L2Rpdj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLmNyaXNpc0RvY2suaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy1oZWFkZXJcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy10aXRsZS13cmFwXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjcmlzaXMtYmFkZ2VcIj4ke2NyaXNpcy5lcmFMYWJlbH08L3NwYW4+XG4gICAgICAgICAgPGgyIGNsYXNzPVwiY3Jpc2lzLXRpdGxlXCI+JHtjcmlzaXMudGl0bGV9PC9oMj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY3Jpc2lzLWJhZGdlXCIgc3R5bGU9XCJjb2xvcjojZmNkMzRkO2JvcmRlci1jb2xvcjpyZ2JhKDI0NSwxNTgsMTEsMC40NSk7YmFja2dyb3VuZDpyZ2JhKDI0NSwxNTgsMTEsMC4xNCk7XCI+JHtob3RzcG90TmFtZX08L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxwIGNsYXNzPVwiY3Jpc2lzLWJyaWVmXCI+JHtjcmlzaXMuYnJpZWZpbmd9PC9wPlxuICAgICAgPGRpdiBjbGFzcz1cInJlZGxpbmUtc3RyaXBcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJyZWRsaW5lLXRhZ1wiPlJFRCBMSU5FPC9zcGFuPlxuICAgICAgICA8c3Bhbj4ke2NyaXNpcy5yZWRMaW5lQ2x1ZX08L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJvcHRpb25zLWdyaWRcIj4ke29wdGlvbnNIdG1sfTwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmNyaXNpc0RvY2sucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLW9wdGlvbi1pbmRleF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKGJ0bi5kYXRhc2V0Lm9wdGlvbkluZGV4KTtcbiAgICAgICAgdGhpcy5idXMuZW1pdCgndWktY2hvb3NlLW9wdGlvbicsIGlkeCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyT3V0Y29tZShzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3Qgb3V0ID0gc3RhdGUubGFzdE91dGNvbWU7XG4gICAgaWYgKCFvdXQpIHJldHVybjtcblxuICAgIGNvbnN0IGRlZkRlbHRhVGV4dCA9XG4gICAgICBvdXQuZGVmY29uRGVsdGEgPiAwXG4gICAgICAgID8gYERFRkNPTiBTQUZFUiAoKyR7b3V0LmRlZmNvbkRlbHRhfSlgXG4gICAgICAgIDogb3V0LmRlZmNvbkRlbHRhIDwgMFxuICAgICAgICAgID8gYERFRkNPTiBTUElLRSAoJHtvdXQuZGVmY29uRGVsdGF9KWBcbiAgICAgICAgICA6ICdERUZDT04gU1RFQURZJztcbiAgICBjb25zdCBkZWZDbGFzcyA9IG91dC5kZWZjb25EZWx0YSA+IDAgPyAnZ29vZCcgOiBvdXQuZGVmY29uRGVsdGEgPCAwID8gJ2JhZCcgOiAnbmV1dHJhbCc7XG5cbiAgICBjb25zdCBzY2lDbGFzcyA9IG91dC5zY2llbmNlRGVsdGEgPiAwID8gJ2dvb2QnIDogb3V0LnNjaWVuY2VEZWx0YSA8IDAgPyAnYmFkJyA6ICduZXV0cmFsJztcbiAgICBjb25zdCB0cnVzdENsYXNzID0gb3V0LnRydXN0RGVsdGEgPiAwID8gJ2dvb2QnIDogb3V0LnRydXN0RGVsdGEgPCAwID8gJ2JhZCcgOiAnbmV1dHJhbCc7XG5cbiAgICBjb25zdCBtaWxlc3RvbmVIdG1sID0gb3V0Lm1pbGVzdG9uZVVubG9ja2VkXG4gICAgICA/IGA8ZGl2IGNsYXNzPVwibWlsZXN0b25lLWJhbm5lclwiPk1JTEVTVE9ORSBVTkxPQ0tFRDogJHtvdXQubWlsZXN0b25lVW5sb2NrZWR9PC9kaXY+YFxuICAgICAgOiAnJztcblxuICAgIGNvbnN0IGlzTGFzdCA9IHN0YXRlLmNyaXNpc0luZGV4ID49IHN0YXRlLnRvdGFsQ3Jpc2VzIC0gMSAmJiAhb3V0LmlzQWxhcm1SZXN1bHQ7XG4gICAgY29uc3QgYnRuTGFiZWwgPSBpc0xhc3QgPyAnVklFVyBGSU5BTCBERUJSSUVGJyA6ICdORVhUIFRFTEVNRVRSWSBCUklFRklORyc7XG5cbiAgICB0aGlzLmNyaXNpc0RvY2suaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm91dGNvbWUtYm94XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMtaGVhZGVyXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy10aXRsZS13cmFwXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNyaXNpcy1iYWRnZVwiPlRFTEVNRVRSWSBESVNQQVRDSDwvc3Bhbj5cbiAgICAgICAgICAgIDxoMiBjbGFzcz1cImNyaXNpcy10aXRsZVwiPiR7b3V0LmhlYWRsaW5lfTwvaDI+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8cCBjbGFzcz1cImNyaXNpcy1icmllZlwiPiR7b3V0LnRleHR9PC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwib3V0Y29tZS1kZWx0YXNcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImRlbHRhLXBpbGwgJHtkZWZDbGFzc31cIj4ke2RlZkRlbHRhVGV4dH08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJkZWx0YS1waWxsICR7c2NpQ2xhc3N9XCI+U1BBQ0UgJHtvdXQuc2NpZW5jZURlbHRhID49IDAgPyAnKycgOiAnJ30ke291dC5zY2llbmNlRGVsdGF9JTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImRlbHRhLXBpbGwgJHt0cnVzdENsYXNzfVwiPlRSVVNUICR7b3V0LnRydXN0RGVsdGEgPj0gMCA/ICcrJyA6ICcnfSR7b3V0LnRydXN0RGVsdGF9JTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgICR7bWlsZXN0b25lSHRtbH1cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jb250aW51ZVwiIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInByaW1hcnktYnRuXCI+JHtidG5MYWJlbH08L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBidG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlJyk7XG4gICAgYnRuPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYnVzLmVtaXQoJ3VpLWNvbnRpbnVlJykpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFbmRTY3JlZW4oc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuZW5kQ2FyZC5jbGFzc0xpc3QudG9nZ2xlKCdhbGFybS1jYXJkJywgIXN0YXRlLnZpY3RvcnkpO1xuICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gc3RhdGUudmljdG9yeSA/ICdDT0xEIFdBUiBERVRFTlRFIEFDSElFVkVEIFx1MjAyMiAxOTQ3XHUyMDEzMTk5MScgOiAnREVGQ09OIDEgXHUyMDE0IENBVEFTVFJPUEhJQyBFU0NBTEFUSU9OJztcbiAgICB0aGlzLmVuZEtpY2tlci5zdHlsZS5jb2xvciA9IHN0YXRlLnZpY3RvcnkgPyAnIzEwYjk4MScgOiAnI2ZjYTVhNSc7XG4gICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9IHN0YXRlLnJhbmtUaXRsZTtcblxuICAgIGlmIChzdGF0ZS52aWN0b3J5KSB7XG4gICAgICB0aGlzLmVuZENvcHkudGV4dENvbnRlbnQgPSBgWW91IGd1aWRlZCBnbG9iYWwgZGV0ZXJyZW5jZSB0aHJvdWdoIHNpeCBoaXN0b3JpYyBDb2xkIFdhciBjcmlzZXMgYW5kIHZlcmlmaWVkICR7c3RhdGUuYWxhcm1zUmVzb2x2ZWR9IGVhcmx5LXdhcm5pbmcgcmFkYXIgYW5vbWFsaWVzIHdpdGhvdXQgY3Jvc3NpbmcgdGhlIG51Y2xlYXIgYnJpbmsuYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbmRDb3B5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ0VzY2FsYXRpb24gY3Jvc3NlZCB0aGUgbnVjbGVhciB0aHJlc2hvbGQgYXQgREVGQ09OIDEuIFJlLWV4YW1pbmUgb3Bwb25lbnQgcmVkIGxpbmVzIGFuZCB2ZXJpZnkgZWFybHktd2FybmluZyB0ZWxlbWV0cnkgYmVmb3JlIGF1dGhvcml6aW5nIGZvcmNlLic7XG4gICAgfVxuXG4gICAgdGhpcy5lbmREZWZjb24udGV4dENvbnRlbnQgPSBgREVGQ09OICR7c3RhdGUuZGVmY29ufWA7XG4gICAgdGhpcy5lbmREZWZjb24uc3R5bGUuY29sb3IgPSBERUZDT05fTEFCRUxTW3N0YXRlLmRlZmNvbl0uY29sb3I7XG4gICAgdGhpcy5lbmRTY2llbmNlLnRleHRDb250ZW50ID0gYCR7c3RhdGUuc2NpZW5jZX0lYDtcbiAgICB0aGlzLmVuZFNjb3JlLnRleHRDb250ZW50ID0gYCR7c3RhdGUudHJ1c3R9JSAvICR7c3RhdGUuc2NvcmV9YDtcblxuICAgIGlmIChzdGF0ZS5taWxlc3RvbmVzLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuZW5kTWlsZXN0b25lcy5pbm5lckhUTUwgPSBzdGF0ZS5taWxlc3RvbmVzXG4gICAgICAgIC5tYXAoKG0pID0+IGA8c3BhbiBjbGFzcz1cIm1pbGVzdG9uZS1jaGlwXCI+JHttfTwvc3Bhbj5gKVxuICAgICAgICAuam9pbignJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5kTWlsZXN0b25lcy5pbm5lckhUTUwgPSAnPHNwYW4gY2xhc3M9XCJtaWxlc3RvbmUtY2hpcFwiIHN0eWxlPVwiY29sb3I6Izk0YTNiODtib3JkZXItY29sb3I6cmdiYSgxNDgsMTYzLDE4NCwwLjM1KTtcIj5ObyBEZXRlbnRlIE1pbGVzdG9uZXMgVW5sb2NrZWQ8L3NwYW4+JztcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsaUJBQzNELENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRSxHQUFJLFNBQVEsUUFBUSxHQUFHLEVBQUUsS0FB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LFNBQVMsV0FBVyxLQUFLLE1BQU07QUFBQSxNQUN0QztBQUNBLFdBQUssSUFBSSxjQUFjLEtBQUssUUFBUTtBQUNwQyxXQUFLLFVBQVUsc0JBQXNCLEtBQUssUUFBUTtBQUVsRCxXQUFLLG1CQUFtQjtBQUN4QixXQUFLLElBQUksT0FBTyxLQUFLLEtBQUs7QUFBQSxJQUM1QjtBQUFBLElBRVEsaUJBQWlCLGFBQStDO0FBQ3RFLFlBQU0sU0FBUyxpQkFBaUIsS0FBSyxNQUFNLFdBQVcsS0FBSyxpQkFBaUIsQ0FBQztBQUM3RSxhQUFPO0FBQUEsUUFDTCxlQUFlLEtBQUssTUFBTTtBQUFBLFFBQzFCLGtCQUFrQixlQUFlLE9BQU87QUFBQSxRQUN4QyxRQUFRLEtBQUssTUFBTTtBQUFBLFFBQ25CLFNBQVMsS0FBSyxNQUFNO0FBQUEsUUFDcEIsYUFBYSxLQUFLLE1BQU07QUFBQSxNQUMxQjtBQUFBLElBQ0Y7QUFBQSxJQUVRLG1CQUFtQixhQUErQjtBQUN4RCxXQUFLLElBQUksS0FBSyxrQkFBa0IsS0FBSyxpQkFBaUIsV0FBVyxDQUFDO0FBQUEsSUFDcEU7QUFBQSxFQUNGO0FBRUEsTUFBTSxNQUFNLElBQUksZ0JBQWdCO0FBQ2hDLE9BQUssSUFBSSxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
